import * as T from 'three'
import { group, type Kit } from './models'

function cottage(p: T.Group, { box, oval, cylinder, put }: Kit) {
  const wood = '#ffba65',
    edge = '#ffe7ad',
    red = '#e84931'
  box(p, wood, 0, 0.96, 0, 2.72, 1.88, 2.48, 0.09)
  box(p, '#b76637', 0, 0.14, 0, 2.92, 0.26, 2.65)
  const triangle = new T.Shape()
  triangle.moveTo(-1.36, 1.8)
  triangle.lineTo(0, 2.92)
  triangle.lineTo(1.36, 1.8)
  put(p, new T.ExtrudeGeometry(triangle, { depth: 2.48, bevelEnabled: false }), wood, 0, 0, -1.24)
  for (const s of [-1, 1]) {
    box(p, '#a23124', s * 0.82, 2.31, 0, 2.16, 0.22, 3.14, 0.086).rotation.z = -s * 0.64
    for (let i = 0; i < 9; i++) {
      box(
        p,
        i % 2 ? '#ef5635' : red,
        s * 0.83,
        2.425,
        1.46 - i * 0.36,
        2.19,
        0.227,
        0.425,
        0.103,
      ).rotation.z = -s * 0.64
    }
    box(p, '#ff7950', s * 0.844, 2.4, 1.622, 2.25, 0.24, 0.165, 0.07).rotation.z = -s * 0.64
    for (let i = 0; i < 5; i++) box(p, '#e29549', s * 1.07, 0.4 + i * 0.338, 1.241, 0.55, 0.02, 0.012)
    box(p, edge, s * 1.29, 0.92, 1.25, 0.166, 1.59, 0.14)
  }
  cylinder(p, '#ea472c', 0, 3.028, 0, 0.137, 0.137, 3.36).rotation.x = Math.PI / 2
  for (const [r, c, z] of [
    [0.835, edge, 1.3],
    [0.67, '#502c2b', 1.394],
  ] as const) {
    box(p, c, 0, 0.484, z, 2 * r, 0.965, 0.13, 0.036)
    cylinder(p, c, 0, 0.924, z, r, r, 0.127, 40).rotation.x = Math.PI / 2
  }
  box(p, '#cc7442', 0, 0.12, 1.57, 1.87, 0.16, 0.68)
  box(p, '#ff8268', 0, 0.22, 1.55, 1.32, 0.146, 0.56)
  box(p, edge, 0, 2.04, 1.34, 0.89, 0.2, 0.13)
  for (const side of [-1, 1])
    for (const y of [1.96, 2.12]) oval(p, edge, side * 0.42, y, 1.34, 0.122, 0.13, 0.088)
}

function mailbox(p: T.Group, { box, cylinder, oval }: Kit) {
  box(p, '#ae6639', 0, 0.81, 0, 0.232, 1.62, 0.24)
  box(p, '#e39650', 0, 1.39, 0, 1.35, 0.13, 1.24)
  box(p, '#f14937', 0, 1.785, 0, 1.12, 0.72, 1.14, 0.11)
  cylinder(p, '#f14937', 0, 2, 0, 0.56, 0.56, 1.135, 40).rotation.x = Math.PI / 2
  box(p, '#692e2c', 0, 2.222, 0.565, 0.69, 0.081, 0.06)
  box(p, '#fff0cd', 0, 1.849, 0.59, 0.74, 0.441, 0.08)
  for (const side of [-1, 1]) {
    box(p, '#ebab6b', side * 0.171, 1.93, 0.642, 0.42, 0.03, 0.02).rotation.z = side * 0.57
    oval(p, '#f04930', side * 0.039, 1.838, 0.664, 0.066, 0.103, 0.031).rotation.z = -side * 0.57
  }
  box(p, '#ffcf40', 0.592, 2.375, 0, 0.066, 0.846, 0.076)
  box(p, '#ffbe26', 0.592, 2.705, -0.179, 0.083, 0.247, 0.395)
  oval(p, '#ffcd57', 0.605, 1.971, 0, 0.068, 0.105, 0.1)
}

export function makeMeadow(scene: T.Scene, k: Kit) {
  const { box, oval, cylinder, batch } = k
  const land = group(scene)
  let seed = 37
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const pick = (a: string[]) => a[Math.floor(rand() * a.length)]
  const foliage = ['#6cb952', '#83c951', '#4faf65', '#a1d65a']
  const ground = new T.Mesh(new T.PlaneGeometry(95, 95), new T.MeshStandardMaterial({ color: '#a7d962' }))
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)
  const house = group(scene),
    mail = group(scene)
  cottage(house, k)
  mailbox(mail, k)
  house.rotation.y = 0.32
  mail.rotation.y = -0.32
  batch(house)
  batch(mail)
  const background = group(scene)
  for (let i = -4; i <= 4; i++) {
    oval(
      background,
      pick(['#60c29a', '#73c498', '#75cda8']),
      i * 6,
      -0.8,
      -19 - rand() * 5,
      5 + rand() * 4,
      2.2 + rand() * 2.3,
      6,
      20,
    )
    const cloud = group(background, i * 9 + 2, 4.8 + rand() * 1.67, -28 - rand() * 7)
    for (let j = -2; j <= 2; j++) oval(cloud, '#fffdf3', j * 1.18, 0, 0, 1.83, 1.98 - Math.abs(j) * 0.6, 1.74)
  }
  batch(background)
  background.children.forEach((m) => (m.castShadow = m.receiveShadow = false))
  function tree(x: number, z: number, s: number) {
    const g = group(land, x, 0, z)
    g.scale.setScalar(s)
    cylinder(g, '#9f6036', 0, 1.42, 0, 0.196, 0.41, 3.18, 10)
    for (const j of [-1, 1]) {
      cylinder(g, '#9f6036', 0.425 * j, 1.98, 0, 0.106, 0.166, 1.55, 9).rotation.z = -j * 0.68
      oval(g, pick(foliage), j * 0.83, 3.08, 0.13, 1.28, 1.25, 1.32, 13)
    }
    oval(g, pick(['#95ce42', '#68bd48', '#ffb244']), 0, 3.99, -0.31, 1.69, 1.64, 1.52, 14)
    for (let i = 0; i < 10; i++) {
      const a = rand() * 6.28
      oval(
        g,
        pick(['#ffc330', '#ff8146', '#ffd74b']),
        1.45 * Math.cos(a),
        2.91 + rand() * 0.95,
        1.3 * Math.sin(a),
        0.151,
      )
    }
  }
  for (let i = -6; i <= 6; i++) {
    if (i !== 0) tree(i * 4.47, -9 - rand() * 4, 0.58 + rand() * 0.46)
    if (Math.abs(i) > 1) tree(i * 3.54, -4 - rand() * 2, 0.89 + rand() * 0.38)
  }
  tree(-7.63, 0.5, 1.38)
  tree(7.85, 0.25, 1.31)
  for (let i = 0; i < 74; i++) {
    oval(
      land,
      pick(foliage),
      rand() * 31 - 15.5,
      0.22,
      -5.95 - rand() * 1.1,
      0.7 + rand(),
      0.6 + rand(),
      1,
      10,
    )
  }
  for (let i = -19; i <= 19; i++) {
    const x = i * 0.646
    box(land, '#fff2ca', x, 0.655, -5.06, 0.473, 1.3, 0.158, 0.062)
    box(land, '#fff2ca', x, 1.254, -5.06, 0.363, 0.36, 0.151, 0.057).rotation.z = 0.7854
  }
  for (const y of [0.371, 0.975]) box(land, '#e2b67e', 0, y, -5.185, 26, 0.188, 0.11)
  function flower(x: number, z: number, h: number) {
    const c = pick(['#fffbea', '#fffbea', '#ff7886', '#ffc339', '#ff9261', '#fffbea'])
    const stem = group(land, x, 0, z)
    stem.scale.setScalar(h)
    cylinder(stem, '#519838', 0, 0.13, 0, 0.014, 0.014, 0.26, 5)
    const bloom = group(stem, 0, 0.26, 0)
    bloom.rotation.set(-rand() * 0.91, rand() * 1.5 - 0.75, rand())
    for (let j = 0; j < 5; j++)
      oval(bloom, c, 0.091 * Math.cos(j * 1.257), 0.091 * Math.sin(j * 1.257), 0, 0.078, 0.076, 0.047, 7)
    oval(bloom, '#ffb32a', 0, 0, 0.039, 0.076, 0.076, 0.05, 8)
    oval(stem, '#509839', 0.062, 0.116, 0, 0.088, 0.031, 0.036, 6).rotation.z = 0.52
  }
  for (let i = 0; i < 1400; i++) {
    const x = rand() * 21 - 10.5,
      z = rand() * 11 - 5
    const edge = Math.abs(x) > 5.55 || z > 3.97 || z < -3.44
    if (edge && rand() < 0.215) flower(x, z, 0.44 + rand() * 0.93)
    else if (rand() < 0.4) {
      const h = 0.041 + rand() * (edge ? 0.197 : 0.085)
      for (let j = -1; j <= 1; j++)
        oval(
          land,
          pick(['#73ba43', '#86c748', '#cae96a']),
          x + j * h * 0.51,
          h * 0.4,
          z,
          h * 0.227,
          h,
          0.028,
          5,
        ).rotation.z = -j * 0.52
    } else {
      oval(
        land,
        pick(['#b5e26b', '#99d054', '#bce070']),
        x,
        -0.008,
        z,
        0.034 + rand() * 0.11,
        0.016,
        0.021 + rand() * 0.073,
        6,
      )
    }
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 19; j++) {
      const x = s * (6.05 + rand() * 1.35)
      const z = rand() * 6 - 3
      oval(land, pick(foliage), x, 0.135, z, 0.67, 0.4 + rand() * 0.51, 0.77, 10)
      flower(x - s * 1.05, z, 1.27)
    }
    for (let j = 0; j < 4; j++) {
      const x = s * (3.83 + rand() * 1.55),
        z = rand() * 2.05 + 1.23
      for (let n = 0; n < 4; n++) flower(x + rand() * 0.6, z + rand() * 0.37, 0.56 + rand() * 0.63)
    }
    for (let j = 0; j < 3; j++) {
      const x = s * (4.5 + j * 0.39),
        z = 1.16 + rand() * 0.6
      const s1 = rand() * 0.55 + 0.62
      const g = group(land, x, 0, z)
      g.scale.setScalar(s1)
      cylinder(g, '#ffe2b3', 0, 0.157, 0, 0.09, 0.12, 0.31)
      oval(g, '#fa5d34', 0, 0.317, 0, 0.226, 0.169, 0.226)
      for (let a = 0; a < 6; a++)
        oval(g, '#ffeac4', Math.sin(a * 1.1) * 0.169, 0.402, Math.cos(a * 1.1) * 0.169, 0.045)
    }
  }
  batch(land)
  const steps = group(scene)
  for (let i = 0; i < 5; i++)
    oval(steps, i % 2 ? '#ffdb93' : '#f2cc85', i * 0.51, 0.016, i * 0.458, 0.467, 0.049, 0.354, 10)
  batch(steps)
  const bowl = group(scene)
  cylinder(bowl, '#ea4f3a', 0, 0.136, 0, 0.406, 0.515, 0.272, 32)
  cylinder(bowl, '#ff8055', 0, 0.268, 0, 0.436, 0.436, 0.088, 32)
  cylinder(bowl, '#6c3020', 0, 0.316, 0, 0.39, 0.39, 0.01, 32)
  box(bowl, '#fff3cb', 0, 0.16, 0.471, 0.221, 0.05, 0.048)
  for (const s of [-1, 1]) for (const y of [0.135, 0.179]) oval(bowl, '#fff3cb', s * 0.112, y, 0.468, 0.037)
  for (let i = 0; i < 36; i++) {
    const a = rand() * 6.28,
      r = Math.sqrt(rand()) * 0.31
    oval(
      bowl,
      pick(['#b76022', '#c87e39', '#873915']),
      Math.cos(a) * r,
      0.37 - r * 0.109,
      Math.sin(a) * r,
      0.068,
      0.063,
      0.07,
      8,
    )
  }
  batch(bowl)
  const ball = group(scene)
  oval(ball, '#18a8cc', 0, 0, 0, 0.32, 0.32, 0.32, 32)
  for (const s of [-1, 1]) {
    const ring = new T.Mesh(
      new T.TorusGeometry(0.286, 0.037, 8, 40),
      new T.MeshStandardMaterial({ color: '#fff2bc' }),
    )
    ring.position.y = s * 0.135
    ring.rotation.x = Math.PI / 2
    ball.add(ring)
  }
  batch(ball)
  ball.rotation.z = 0.52
  return { house, mail, bowl, ball, steps }
}
