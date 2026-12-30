// Tata letak bagan dua sisi (final di tengah). Dipakai oleh tampilan web dan export PDF.
export const TREE = { width: 1176, height: 420, boxWidth: 150, boxHeight: 46 }

export function buildBracket(count, teamAt = () => null) {
  const { width: W, height: H, boxWidth: BW, boxHeight: BH } = TREE
  const x = (col) => (col * (W - BW)) / 6
  // slot perempat final yang diisi pemenang babak 1; sisanya tim bye
  const order = [0, 7, 3, 4, 1, 6, 2, 5]
  const fed = new Set(order.slice(8 - (count - 8)))
  const boxes = []
  const paths = []
  let slot = 0
  let match = 0

  const label = (text) => ({ name: text })
  const entrant = () => {
    const team = teamAt(slot++)
    return team
      ? { name: `Tim ${team.id}`, detail: team.companies.join(', ') || 'Belum terisi', isTeam: true }
      : label('Slot undian')
  }
  const box = (left, centerY, rows, tag, gold = false) => boxes.push({ left, top: centerY - BH / 2, rows, tag, gold })
  const link = (x1, y1, x2, y2) => paths.push(`M${x1} ${y1}H${(x1 + x2) / 2}V${y2}H${x2}`)

  for (const side of [0, 1]) {
    const left = (c) => x(side ? 6 - c : c)
    const outer = (c) => (side ? left(c) : left(c) + BW)
    const inner = (c) => (side ? left(c) + BW : left(c))

    for (const q of [0, 1]) {
      const cy = q ? H * 0.76 : H * 0.24
      const rows = [0, 1].map((r) => {
        const s = side * 4 + q * 2 + r
        if (!fed.has(s)) return entrant()
        const by = cy + (r ? 58 : -58)
        const m = ++match
        box(left(0), by, [entrant(), entrant()], `B${m}`)
        link(outer(0), by, inner(1), cy + (r ? BH / 4 : -BH / 4))
        return label(`Pemenang B${m}`)
      })
      box(left(1), cy, rows, `QF${side * 2 + q + 1}`)
      link(outer(1), cy, inner(2), H / 2 + (q ? BH / 4 : -BH / 4))
    }
    box(left(2), H / 2, [label(`Pemenang QF${side * 2 + 1}`), label(`Pemenang QF${side * 2 + 2}`)], `SF${side + 1}`)
    link(outer(2), H / 2, inner(3), H / 2 + (side ? BH / 4 : -BH / 4))
  }
  box(x(3), H / 2, [label('Pemenang SF1'), label('Pemenang SF2')], 'Final', true)
  box(x(3), H - 42, [label('Kalah SF1'), label('Kalah SF2')], 'Juara 3')
  return { boxes, paths, championLeft: x(3) }
}
