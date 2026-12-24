import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

type Parent = T.Object3D
export function group(parent: Parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  parent.add(g)
  g.position.set(x, y, z)
  return g
}

export function createKit() {
  const shapes = new Map<string, T.BufferGeometry>()
  const paints = new Map<string, T.MeshStandardMaterial>()
  function geometry(id: string, make: () => T.BufferGeometry) {
    if (!shapes.has(id)) shapes.set(id, make())
    return shapes.get(id)!
  }
  function put(parent: Parent, geo: T.BufferGeometry, color: string, x: number, y: number, z: number) {
    if (!paints.has(color)) paints.set(color, new T.MeshStandardMaterial({ color, roughness: 0.85 }))
    const m = new T.Mesh(geo, paints.get(color)!)
    m.position.set(x, y, z)
    m.castShadow = m.receiveShadow = true
    parent.add(m)
    return m
  }
  function oval(p: Parent, c: string, x: number, y: number, z: number, w: number, h = w, d = w, detail = 16) {
    const m = put(
      p,
      geometry('sphere' + detail, () => new T.SphereGeometry(1, detail, Math.round(detail * 0.7))),
      c,
      x,
      y,
      z,
    )
    m.scale.set(w, h, d)
    return m
  }
  function box(
    p: Parent,
    c: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.05,
  ) {
    const shape = geometry([w, h, d, r].join(','), () => new RoundedBoxGeometry(w, h, d, 2, r))
    return put(p, shape, c, x, y, z)
  }
  function cylinder(
    p: Parent,
    c: string,
    x: number,
    y: number,
    z: number,
    top: number,
    base: number,
    h: number,
    n = 20,
  ) {
    return put(
      p,
      geometry('c' + [top, base, h, n].join(','), () => new T.CylinderGeometry(top, base, h, n)),
      c,
      x,
      y,
      z,
    )
  }
  function line(p: Parent, c: string, pts: number[][], r: number) {
    const curve = new T.CatmullRomCurve3(pts.map(([x, y, z]) => new T.Vector3(x, y, z)))
    return put(p, new T.TubeGeometry(curve, 16, r, 7, false), c, 0, 0, 0)
  }
  // Combine repeated foliage and props into instanced draws.
  function batch(parent: Parent) {
    parent.updateWorldMatrix(true, true)
    const inverse = parent.matrixWorld.clone().invert()
    const batches = new Map<T.BufferGeometry, T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[]>()
    parent.traverse((m) => {
      if (m instanceof T.Mesh) {
        if (!batches.has(m.geometry)) batches.set(m.geometry, [])
        batches.get(m.geometry)!.push(m)
      }
    })
    parent.clear()
    const mat = new T.MeshStandardMaterial({ roughness: 1 })
    for (const [shape, meshes] of batches) {
      const instance = new T.InstancedMesh(shape, mat, meshes.length)
      meshes.forEach((m, i) => {
        instance.setMatrixAt(i, new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld))
        instance.setColorAt(i, m.material.color)
      })
      instance.receiveShadow = instance.castShadow = true
      parent.add(instance)
    }
  }
  return { oval, box, cylinder, line, batch, put }
}
export type Kit = ReturnType<typeof createKit>

export function puppy(scene: Parent, { oval, cylinder, line }: Kit) {
  const root = group(scene),
    body = group(root),
    head = group(body, 0, 1.37, 0.31)
  const black = '#31303b',
    ear = '#201f29',
    cream = '#ffebca',
    tan = '#e99c58',
    nose = '#17131c'
  oval(body, black, 0, 0.73, -0.1, 0.54, 0.54, 0.81, 28)
  oval(body, cream, 0, 0.7, 0.41, 0.37, 0.404, 0.24, 24)
  const legs = [],
    ears = [],
    eyes = []
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      const leg = group(body, side * 0.322, 0.63, end * 0.408 - 0.08)
      legs.push(leg)
      oval(leg, black, 0, -0.17, 0, 0.165, 0.32, 0.18)
      oval(leg, cream, 0, -0.465, 0.05, 0.17, 0.148, 0.21)
    }
    const flap = group(head, side * 0.52, 0.3, -0.03)
    ears.push(flap)
    oval(flap, ear, side * 0.133, -0.266, 0.01, 0.253, 0.46, 0.246, 24).rotation.z = side * 0.31
    oval(head, tan, side * 0.308, 0.223, 0.545, 0.111, 0.059, 0.055, 20).rotation.z = -side * 0.19
    const eye = group(head, side * 0.303, 0.012, 0.56)
    eyes.push(eye)
    oval(eye, nose, 0, 0, 0, 0.101, 0.132, 0.078, 24)
    oval(eye, '#fffdf2', -0.022, 0.052, 0.072, 0.031)
    oval(eye, '#785749', 0.025, -0.064, 0.055, 0.022)
    oval(head, '#e68b77', side * 0.45, -0.14, 0.472, 0.076, 0.04, 0.04).rotation.y = side * 0.6
  }
  oval(head, black, 0, 0, 0, 0.714, 0.637, 0.618, 36)
  oval(head, cream, 0, -0.25, 0.477, 0.422, 0.275, 0.216, 30)
  oval(head, nose, 0, -0.308, 0.682, 0.151, 0.123, 0.046, 24)
  const tongue = oval(head, '#ff777c', 0, -0.395, 0.719, 0.094, 0.114, 0.051, 20)
  for (const side of [-1, 1]) {
    oval(head, cream, side * 0.128, -0.223, 0.622, 0.185, 0.129, 0.134, 24)
    oval(head, black, side * 0.081, 0.586, -0.04, 0.066, 0.144, 0.095).rotation.z = side * -0.74
  }
  oval(head, nose, 0, -0.153, 0.731, 0.14, 0.095, 0.081, 24)
  oval(head, '#756875', -0.04, -0.117, 0.795, 0.035, 0.014, 0.012)
  line(
    head,
    '#bf4352',
    [
      [0, -0.371, 0.768],
      [0, -0.415, 0.769],
    ],
    0.007,
  )
  cylinder(body, '#e64a39', 0, 0.933, 0.225, 0.524, 0.454, 0.242).rotation.x = 0.17
  const scarf = group(body, 0, 0.929, 0.23)
  for (const side of [-1, 1])
    oval(scarf, '#ff553b', side * 0.22, -0.085, 0.387, 0.31, 0.103, 0.117).rotation.z = side * 0.39
  cylinder(body, '#ffbf3d', 0, 0.664, 0.708, 0.113, 0.113, 0.058).rotation.x = Math.PI / 2
  oval(body, '#fff399', -0.03, 0.702, 0.738, 0.035, 0.03, 0.01)
  const tail = group(body, 0, 0.78, -0.705)
  line(
    tail,
    black,
    [
      [0, 0, 0],
      [0, 0.13, -0.35],
      [0, 0.42, -0.6],
      [0, 0.64, -0.57],
    ],
    0.105,
  )
  oval(tail, cream, 0, 0.667, -0.563, 0.106, 0.15, 0.106).rotation.x = 0.23
  return { root, body, head, tail, legs, ears, eyes, tongue }
}
