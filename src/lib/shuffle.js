// Fisher-Yates dengan angka acak kriptografis, tanpa bias
function randomInt(n) {
  const buf = new Uint32Array(1)
  const max = Math.floor(2 ** 32 / n) * n
  do crypto.getRandomValues(buf)
  while (buf[0] >= max)
  return buf[0] % n
}

export function shuffle(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const pick = (list) => list[randomInt(list.length)]
