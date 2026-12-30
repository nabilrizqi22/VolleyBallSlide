import * as THREE from 'three'

export function createVolleyball(R) {
  const g = new THREE.Group(),
    cols = [0xf2b81b, 0x00827c, 0xf7f4ea]
  // enam sisi kubus yang dikembungkan jadi bola, tiap sisi tiga panel seperti bola voli
  const F = [
    [
      [1, 0, 0],
      [0, 1, 0],
    ],
    [
      [-1, 0, 0],
      [0, 1, 0],
    ],
    [
      [0, 1, 0],
      [0, 0, 1],
    ],
    [
      [0, -1, 0],
      [0, 0, 1],
    ],
    [
      [0, 0, 1],
      [1, 0, 0],
    ],
    [
      [0, 0, -1],
      [1, 0, 0],
    ],
  ]
  F.forEach(([n, a], fi) => {
    const N = new THREE.Vector3(...n),
      A = new THREE.Vector3(...a),
      B = new THREE.Vector3().crossVectors(N, A)
    for (let k = 0; k < 3; k++) {
      const su = 40,
        sv = 16,
        pos = [],
        idx = []
      for (let j = 0; j <= sv; j++)
        for (let i = 0; i <= su; i++) {
          const x = i / su,
            y = j / sv
          const u = (-1 + 2 * x) * 0.985,
            v = -1 + (2 / 3) * k + 0.014 + (2 / 3 - 0.028) * y
          const edge = Math.min(1, Math.min(x, 1 - x) * 14, Math.min(y, 1 - y) * 6)
          const p = N.clone()
            .addScaledVector(A, Math.tan((u * Math.PI) / 4))
            .addScaledVector(B, Math.tan((v * Math.PI) / 4))
            .normalize()
            .multiplyScalar(R * (0.975 + 0.025 * Math.sqrt(edge)))
          pos.push(p.x, p.y, p.z)
        }
      for (let j = 0; j < sv; j++)
        for (let i = 0; i < su; i++) {
          const q = j * (su + 1) + i
          idx.push(q, q + 1, q + su + 2, q, q + su + 2, q + su + 1)
        }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
      geo.setIndex(idx)
      geo.computeVertexNormals()
      g.add(
        new THREE.Mesh(
          geo,
          new THREE.MeshStandardMaterial({
            color: cols[(k + (fi >> 1)) % 3],
            roughness: 0.48,
            side: THREE.DoubleSide,
          }),
        ),
      )
    }
  })
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.955, 48, 32),
      new THREE.MeshStandardMaterial({ color: 0x06333b, roughness: 1 }),
    ),
  )
  return g
}
