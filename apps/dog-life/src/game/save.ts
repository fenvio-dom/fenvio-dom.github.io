import { cloud } from '@memories/shared/cloud'
import type { Action, Status } from './play'

// A guest save never enters the member queue. The server orders simultaneous
// actions; a failed request is not replayed because it might have committed.
export function sharedSave(apply: (next: Status) => void, report: (failed: boolean) => void) {
  let active = true
  let revision = -1
  let queue = Promise.resolve()
  function receive(row: Status & { revision: number }) {
    if (active && row.revision > revision) {
      revision = row.revision
      apply({ food: row.food, energy: row.energy, joy: row.joy })
    }
  }
  const channel = cloud
    ?.channel('shared-puppy')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'puppy',
      },
      (payload) => receive(payload.new as Status & { revision: number }),
    )
    .subscribe()
  function push(action?: Action | 'tick') {
    queue = queue
      .then(async () => {
        if (!active || !cloud) return
        const result = action
          ? await cloud.rpc('care', { action }).single()
          : await cloud.from('puppy').select('food,energy,joy,revision').single()
        if (!active) return
        if (result.error || !result.data) throw new Error('Save unavailable')
        receive(result.data as Status & { revision: number })
        report(false)
      })
      .catch(() => {
        if (active) report(true)
      })
  }
  push()
  const timer = setInterval(() => {
    if (!document.hidden && !document.querySelector('dialog[open]')) push('tick')
  }, 15000)
  return {
    push,
    close() {
      active = false
      clearInterval(timer)
      if (channel) void cloud?.removeChannel(channel)
    },
  }
}
