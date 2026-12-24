import { sharedSave } from './save'
import * as T from 'three'
import { createKit, group, puppy } from './models'
import { makeMeadow } from './gardenScene'

export type Action = 'feed' | 'play' | 'pet' | 'sleep'
type Activity = Action | 'idle' | 'walk' | 'chase' | 'home'
export interface Status {
  food: number
  joy: number
  energy: number
}
export const initial: Status = { food: 78, joy: 90, energy: 84 }
const key = 'puppy-yard-v1'
function readStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null')
    if (
      saved &&
      Object.keys(initial).every((k) => Number.isFinite(saved[k]) && saved[k] >= 0 && saved[k] <= 100)
    )
      return saved as Status
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  return { ...initial }
}

export function play(
  canvas: HTMLCanvasElement,
  bubble: HTMLElement,
  stats: (s: Status) => void,
  speak: (s: string) => void,
  letter: () => void,
  member: boolean,
  syncError: (failed: boolean) => void,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene()
  scene.fog = new T.FogExp2(0xe1f8ff, 0.023)
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 80)
  const sun = new T.DirectionalLight(0xffeed3, 2.05)
  sun.position.set(-5, 9, 5)
  sun.castShadow = true
  sun.shadow.mapSize.set(1536, 1536)
  Object.assign(sun.shadow.camera, { left: -9, right: 9, bottom: -8, top: 8, near: 0.1, far: 27 })
  sun.shadow.normalBias = 0.025
  sun.shadow.bias = -0.00028
  sun.shadow.radius = 3
  scene.add(sun, new T.HemisphereLight(0xfffaff, 0xffedde, 1.55))
  const rim = new T.DirectionalLight(0xffebc2, 1.15)
  rim.position.set(4, 5, -6)
  scene.add(rim)
  const kit = createKit()
  const { house, mail, ball, bowl, steps } = makeMeadow(scene, kit)
  // The camera stays fixed. Re-render the static meadow only after a resize.
  const meadow = new T.Scene()
  meadow.fog = scene.fog
  for (const obj of [...scene.children]) {
    if (obj instanceof T.Light) meadow.add(obj.clone())
    else if (obj !== ball && obj !== bowl) meadow.add(obj)
  }
  const backdrop = new T.WebGLRenderTarget(1, 1, { samples: 4 })
  scene.background = backdrop.texture
  sun.shadow.mapSize.set(768, 768)
  Object.assign(sun.shadow.camera, { left: -6, right: 6, bottom: -5, top: 5 })
  const surface = new T.Mesh(
    new T.PlaneGeometry(13, 9),
    new T.ShadowMaterial({ opacity: 0.23, color: 0x422d14 }),
  )
  surface.receiveShadow = true
  surface.rotation.x = -Math.PI / 2
  scene.add(surface)
  const dog = puppy(scene, kit)
  const pos = dog.root.position
  pos.set(0, 0, 1.22)
  const dest = pos.clone()
  const ray = new T.Raycaster()
  const floor = new T.Plane(new T.Vector3(0, 1, 0), 0)
  const point = new T.Vector3()
  const projection = new T.Vector3()

  const shade = new T.PlaneGeometry(2, 2)
  const shadeMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader:
      'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'varying vec2 v;void main(){gl_FragColor=vec4(.16,.22,.04,.4*(1.-smoothstep(.0,.5,length(v-.5))));}',
  })
  function shadow(w: number, d: number) {
    const blot = new T.Mesh(shade, shadeMat)
    blot.rotation.x = -Math.PI / 2
    blot.scale.set(w, d, 1)
    scene.add(blot)
    return blot
  }
  const dogShadow = shadow(0.96, 1.07),
    ballShadow = shadow(0.48, 0.48),
    bowlShadow = shadow(0.69, 0.68)
  const ring = new T.Mesh(
    new T.RingGeometry(0.28, 0.33, 36),
    new T.MeshBasicMaterial({ color: 0xfff8df, transparent: true }),
  )
  ring.rotation.x = -Math.PI / 2
  ring.visible = false
  scene.add(ring)
  const hearts = Array.from({ length: 5 }, (_, i) => {
    const g = group(scene)
    for (const side of [-1, 1])
      kit.oval(g, i % 2 ? '#ff4161' : '#ff7e85', side * 0.038, 0, 0, 0.07, 0.117, 0.05).rotation.z =
        -side * 0.63
    g.visible = false
    return g
  })
  const butterflies = Array.from({ length: 5 }, (_, i) => {
    const root = group(scene)
    const wings = [-1, 1].map((s) => {
      const wing = group(root)
      kit.oval(wing, i % 2 ? '#ffd531' : '#fff8ea', s * 0.09, 0, 0, 0.1, 0.068, 0.024, 8).rotation.z =
        s * 0.45
      kit.oval(wing, '#ffbe48', s * 0.05, -0.068, 0, 0.06, 0.044, 0.017, 8)
      return wing
    })
    return { root, wings }
  })
  let activity: Activity = 'idle',
    clock = 0,
    elapsed = 0,
    phase = 0,
    yaw = -0.24,
    notice = 0
  let xLimit = 5.5,
    back = -2.75,
    front = 2.4,
    compact = false
  const keys = new Set<string>()
  const player = member ? { ...initial } : readStats()
  const shared = member
    ? sharedSave((next) => {
        Object.assign(player, next)
        stats({ ...player })
      }, syncError)
    : null
  let previous = 0,
    lastUpdate = 0,
    held = false
  publish()
  function publish() {
    stats({ ...player })
    if (shared) return
    try {
      localStorage.setItem(key, JSON.stringify(player))
    } catch {
      /* Preview without persistence. */
    }
  }
  function change(food: number, joy: number, energy: number) {
    const clamp = (n: number) => T.MathUtils.clamp(n, 0, 100)
    player.food = clamp(player.food + food)
    player.joy = clamp(player.joy + joy)
    player.energy = clamp(player.energy + energy)
    publish()
  }
  function say(text: string, seconds = 2.6) {
    notice = clock + seconds
    speak(text)
  }
  function begin(next: Activity) {
    activity = next
    elapsed = 0
    ring.visible = next === 'walk'
  }
  function limits(v: T.Vector3) {
    v.x = T.MathUtils.clamp(v.x, -xLimit, xLimit)
    v.z = T.MathUtils.clamp(v.z, back, front)
    // Keep the puppy in front of the cottage and the post.
    if (v.x < house.position.x + 1.63 * house.scale.x)
      v.z = Math.max(v.z, house.position.z + house.scale.x * 1.74)
    if (v.x > mail.position.x - 0.95 * mail.scale.x) v.z = Math.max(v.z, mail.position.z + mail.scale.x * 1.1)
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(1.8, devicePixelRatio, Math.sqrt(3200000 / (w * h))))
    renderer.setSize(w, h, false)
    const aspect = w / h
    compact = aspect < 0.95
    const half = Math.min(5.6, Math.max(2.05, aspect * 3.52))
    const factor = Math.min(1, half / 4.9)
    camera.aspect = aspect
    camera.fov = compact ? 40 : 37.5
    camera.position.set(0, compact ? 4.3 : 3.23, compact ? 12.3 : 10.1)
    camera.lookAt(0, compact ? 1.38 : 1.105, 0)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    house.scale.setScalar(0.39 + 0.555 * factor)
    mail.scale.setScalar(0.45 + 0.55 * factor)
    house.position.set(-half * 0.709, 0, compact ? -2.89 : -2.12)
    mail.position.set(half * 0.772, 0, compact ? -2.1 : -1.34)
    steps.scale.setScalar(factor)
    steps.position.set(house.position.x + 0.55 * factor, 0, house.position.z + 1.65 * house.scale.x)
    bowl.position.set(-half * (compact ? 0.575 : 0.416), 0, 1.07)
    ball.position.set(half * (compact ? 0.592 : 0.455), 0.33, 1.54)
    bowl.scale.setScalar(0.65 + 0.35 * factor)
    ball.scale.setScalar(0.68 + 0.32 * factor)
    dog.root.scale.setScalar(compact ? 0.82 : 1)
    xLimit = compact ? Math.min(half * 0.76, Math.max(1.04, aspect * 3.18)) : half * 0.76
    front = compact ? 2.85 : 2.28
    back = compact ? -2.6 : -2.9
    limits(pos)
    limits(dest)
    if (activity === 'chase' || activity === 'home' || activity === 'feed') begin('idle')
    backdrop.setSize(canvas.width, canvas.height)
    renderer.setRenderTarget(backdrop)
    renderer.render(meadow, camera)
    renderer.setRenderTarget(null)
  }
  const observer = new ResizeObserver(() => {
    if (
      canvas.width !== Math.floor(canvas.clientWidth * renderer.getPixelRatio()) ||
      canvas.height !== Math.floor(canvas.clientHeight * renderer.getPixelRatio())
    )
      resize()
  })
  observer.observe(canvas)
  resize()
  const fromBall = new T.Vector3(),
    endBall = new T.Vector3()
  function act(action: Action) {
    held = false
    if (activity === 'sleep' && action === 'sleep') {
      begin('idle')
      say('睡醒啦，出门玩！')
      return
    }
    if (action === 'play') {
      if (player.energy < 8) return say('有点困了，先睡一会儿吧')
      if (player.food < 8) return say('肚子咕咕叫了，先吃饭吧')
      begin('chase')
      fromBall.copy(ball.position)
      endBall.set((pos.x > 0 ? -1 : 1) * xLimit * 0.76, 0.32 * ball.scale.x, 0.41 + Math.random() * 0.52)
      if (Math.abs(endBall.x - fromBall.x) < 0.6) endBall.x *= -1
      if (endBall.x < 0) endBall.z = -0.05
      dest.copy(endBall)
      dest.x -= Math.sign(endBall.x) * 0.57 * dog.root.scale.x
      dest.z -= 0.4
      dest.y = 0
      limits(dest)
      say('我去捡！')
    } else if (action === 'sleep') {
      begin('home')
      dest.set(house.position.x + 0.44 * house.scale.x, 0, house.position.z + house.scale.x * 1.96)
      limits(dest)
      say('回小窝打个盹…')
    } else if (action === 'feed') {
      begin('feed')
      dest.set(bowl.position.x, 0, bowl.position.z - 0.85 * dog.root.scale.x)
      limits(dest)
      say('开饭啦！')
    } else {
      begin('pet')
      say('好喜欢你呀 ♥')
    }
  }
  function click(e: PointerEvent) {
    held = false
    const rect = canvas.getBoundingClientRect()
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        1 - ((e.clientY - rect.top) / rect.height) * 2,
      ),
      camera,
    )
    const hit = ray.intersectObjects([dog.root, mail, house, bowl, ball], true)[0]
    if (hit) {
      let target = hit.object
      while (target.parent && target.parent !== scene && target.parent !== meadow) target = target.parent
      if (target === mail) return letter()
      if (target === bowl) return act('feed')
      if (target === ball) return act('play')
      if (target === dog.root) return act('pet')
      if (target === house) return act('sleep')
    }
    if (ray.ray.intersectPlane(floor, point)) {
      begin('walk')
      dest.copy(point)
      limits(dest)
      ring.position.set(dest.x, 0.023, dest.z)
      say('', 0)
    }
  }
  const keyboard = (e: KeyboardEvent) => {
    if (e.type === 'keyup') {
      keys.delete(e.code)
      return
    }
    if (e.altKey || e.metaKey || e.ctrlKey || document.querySelector('dialog[open]')) return
    if (!['KeyA', 'KeyD', 'KeyW', 'KeyS', 'ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp'].includes(e.code))
      return
    e.preventDefault()
    keys.add(e.code)
  }
  function resetKeys() {
    keys.clear()
  }
  canvas.addEventListener('pointerup', click)
  window.addEventListener('keydown', keyboard)
  window.addEventListener('keyup', keyboard)
  window.addEventListener('blur', resetKeys)
  const axis = (a: string, b: string) => Number(keys.has(a) || keys.has(b))
  function tick(ms: number) {
    const dt = Math.min(0.22, Math.max(0, (ms - previous) * 0.001))
    previous = ms
    if (document.hidden || document.querySelector('dialog[open]')) {
      keys.clear()
      return
    }
    clock += dt
    elapsed += dt
    if (clock - lastUpdate >= 5) {
      lastUpdate = clock
      change(-0.46, -0.32, activity === 'sleep' ? 0 : -0.22)
    }
    if (notice > 0 && clock > notice) {
      speak('')
      notice = 0
    }
    if (activity === 'idle' && elapsed > 12 && notice === 0) {
      elapsed = 0
      if (player.food < 22) say('肚子咕咕叫了…')
      else if (player.energy < 22) say('想睡个午觉…')
      else if (player.joy < 35) say('陪我玩一会儿吧！')
    }
    if (!keys.size && held && activity === 'walk') {
      dest.copy(pos)
      held = false
    }
    if (keys.size) {
      held = true
      dest.set(
        pos.x + axis('ArrowRight', 'KeyD') - axis('ArrowLeft', 'KeyA'),
        0,
        pos.z + axis('ArrowDown', 'KeyS') - axis('ArrowUp', 'KeyW'),
      )
      limits(dest)
      begin('walk')
      ring.visible = false
    }
    if (activity === 'chase') {
      const u = Math.min(1, elapsed / 0.78)
      ball.position.lerpVectors(fromBall, endBall, u)
      ball.position.y = endBall.y + Math.abs(Math.sin(u * Math.PI * 2)) * (1 - u) * 2.12
      ball.rotation.x = elapsed * 7
    } else ball.position.y = 0.32 * ball.scale.x
    const delta = point.subVectors(dest, pos)
    const dist = delta.length()
    const walk = ['walk', 'chase', 'home', 'feed'].includes(activity) && dist > 0.045
    if (walk) {
      const speed = (activity === 'chase' ? 4.64 : 3.06) * (player.energy < 8 ? 0.52 : 1)
      const step = Math.min(dt * speed, dist)
      pos.addScaledVector(delta, step / dist)
      limits(pos)
      yaw = Math.atan2(delta.x, delta.z)
      phase += step * 4.6
      player.energy = Math.max(0, player.energy - step * 0.17)
      if (activity === 'feed') elapsed = 0
    } else {
      if (activity === 'walk') begin('idle')
      if (activity === 'home') {
        begin('sleep')
        say('Z z z …', 7)
      }
      if (activity === 'chase' && elapsed > 0.81) {
        begin('play')
        say('捡到了！再来一次？')
        change(-7, 22, -12)
        shared?.push('play')
      }
      if (activity === 'feed' && elapsed > 2.3) {
        change(32, 4, 3)
        shared?.push('feed')
        begin('idle')
        say('吃饱啦！')
      }
      if (activity === 'pet' && elapsed > 1.57) {
        change(0, 14, 0)
        shared?.push('pet')
        begin('idle')
      }
      if (activity === 'play' && elapsed > 1.06) begin('idle')
      if (activity === 'sleep') {
        player.energy = Math.min(100, player.energy + dt * 13)
        if (elapsed > 7.8) {
          begin('idle')
          say('睡醒啦！')
          publish()
          shared?.push('sleep')
        } else if (Math.floor(elapsed * 3) !== Math.floor((elapsed - dt) * 3)) stats({ ...player })
      }
      yaw = activity === 'feed' ? 0 : activity === 'sleep' ? 0.08 : -0.255 + Math.sin(clock * 0.72) * 0.15
    }
    const root = dog.root
    root.rotation.y +=
      Math.atan2(Math.sin(yaw - root.rotation.y), Math.cos(yaw - root.rotation.y)) * (1 - Math.exp(-dt * 12))
    const sleep = activity === 'sleep',
      pet = activity === 'pet',
      eat = activity === 'feed' && !walk
    const bounce = activity === 'play' ? Math.abs(Math.sin(elapsed * 6)) * 0.42 : 0
    const smooth = 1 - Math.exp(-dt * 9)
    dog.body.position.y +=
      ((sleep ? -0.34 : walk ? 0.082 * Math.abs(Math.sin(phase)) : bounce) - dog.body.position.y) * smooth
    dog.head.position.y +=
      ((sleep ? 0.968 : eat ? 0.91 + 0.073 * Math.sin(clock * 14) : 1.42 + 0.021 * Math.sin(clock * 2.9)) -
        dog.head.position.y) *
      smooth
    dog.head.rotation.x += ((eat ? 0.784 : sleep ? 0.21 : -0.116) - dog.head.rotation.x) * smooth
    dog.head.rotation.z = pet ? 0.25 * Math.sin(elapsed * 6) : sleep ? 0.25 : 0.064 * Math.sin(clock * 1.64)
    dog.tail.rotation.z = Math.sin(clock * (pet ? 17 : 9)) * 0.95
    dog.tail.rotation.y = 0.66 * Math.sin(clock * 7)
    dog.legs.forEach((m, i) => {
      m.rotation.x = walk ? Math.sin(phase) * (i === 0 || i === 3 ? 0.61 : -0.61) : sleep ? 1.35 : 0
    })
    dog.eyes.forEach((m) => {
      const shut = pet || sleep || clock % 4.1 < 0.135
      m.scale.y = shut ? 0.068 : 1
      m.children[1].visible = m.children[2].visible = !shut
    })
    dog.ears.forEach(
      (m, i) => (m.rotation.x = walk ? 0.35 * Math.sin(phase * 2 + i) : 0.057 * Math.sin(clock * 2.5)),
    )
    dog.tongue.scale.y = sleep ? 0.035 : 0.107 + Math.sin(clock * 7) * 0.016
    for (const [blot, obj] of [
      [dogShadow, root],
      [ballShadow, ball],
      [bowlShadow, bowl],
    ] as const)
      blot.position.set(obj.position.x, 0.018, obj.position.z)
    hearts.forEach((heart, i) => {
      const t = elapsed - i * 0.145
      heart.visible = (pet || activity === 'play') && t > 0 && t < 1.08
      if (!heart.visible) return
      heart.position.copy(pos)
      heart.position.x += (i % 2 ? 1 : -1) * (0.63 + 0.28 * Math.sin(t * 2 + i))
      heart.position.y += (1.49 + t * 0.99) * root.scale.x
      heart.scale.setScalar(Math.sin(t * 2.9) * 1.27)
    })
    butterflies.forEach(({ root, wings }, i) => {
      root.position.set(
        Math.sin(i * 2.45 + clock * 0.4) * 4.9,
        1.35 + Math.sin(clock * 1.79 + i) * 0.33,
        Math.cos(i * 2 + clock * 0.32) * 1.45 - 2.26,
      )
      wings.forEach((w, j) => (w.rotation.y = (j === 0 ? -1 : 1) * Math.sin(clock * 14) * 1.2))
    })
    if (notice > 0) {
      projection.copy(pos)
      projection.y = (sleep ? 1.5 : 2.27) * root.scale.x + bounce
      projection.project(camera)
      bubble.style.left =
        Math.max(88, Math.min(canvas.clientWidth - 88, ((projection.x + 1) * canvas.clientWidth) / 2)) + 'px'
      bubble.style.top = ((1 - projection.y) * canvas.clientHeight) / 2 + 'px'
    }
    renderer.render(scene, camera)
  }
  renderer.setAnimationLoop(tick)
  return {
    act,
    dispose() {
      shared?.close()
      renderer.setAnimationLoop(null)
      observer.disconnect()
      window.removeEventListener('keydown', keyboard)
      window.removeEventListener('keyup', keyboard)
      window.removeEventListener('blur', resetKeys)
      canvas.removeEventListener('pointerup', click)
      backdrop.dispose()
      meadow.traverse((m) => {
        if (m instanceof T.DirectionalLight) m.shadow.dispose()
      })
      for (const layer of [meadow, scene])
        layer.traverse((m) => {
          if (m instanceof T.Mesh) {
            m.geometry.dispose()
            m.material.dispose()
            if (m instanceof T.InstancedMesh) m.dispose()
          }
        })
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
