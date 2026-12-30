// PDF bergaya PPT: halaman diambil dari public/pdf, halaman bagan digambar ulang kalau sudah ada undian
import { makePdf } from './makePdf.js'
import { buildBracket, TREE } from './bracket.js'
import { TEAM_BY_ID } from '../data/teams.js'

const PAGE_COUNT = 32 // 1-14 technical meeting, 15-32 peraturan detail
const BRACKET_PAGE = 7 // indeks mulai dari 0
const FONT = 'Carlito, Calibri, Arial, sans-serif'
const pageUrl = (i) => `${import.meta.env.BASE_URL}pdf/page-${String(i + 1).padStart(2, '0')}.jpg`

async function loadPage(i) {
  const response = await fetch(pageUrl(i))
  if (!response.ok) throw new Error(`Halaman ${i + 1} tidak ditemukan`)
  const blob = await response.blob()
  const bitmap = await createImageBitmap(blob)
  return { data: new Uint8Array(await blob.arrayBuffer()), w: bitmap.width, h: bitmap.height, bitmap }
}

const truncate = (g, text, width) => {
  if (g.measureText(text).width <= width) return text
  while (text && g.measureText(`${text}...`).width > width) text = text.slice(0, -1)
  return `${text}...`
}

async function drawBracketPage(base, ids) {
  const { w: W, h: H, bitmap } = base
  const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H })
  const g = canvas.getContext('2d')
  const footer = Math.round(H * 0.89)
  g.fillStyle = '#fff'
  g.fillRect(0, 0, W, H)
  g.drawImage(bitmap, 0, footer, W, H - footer, 0, footer, W, H - footer)
  g.fillStyle = '#0B4F5C'
  g.font = `bold ${W * 0.028}px ${FONT}`
  g.fillText(`Hasil undian ${ids.length} tim`, W * 0.05, H * 0.1)

  const { boxes, paths } = buildBracket(ids.length, (k) => TEAM_BY_ID[ids[k]])
  const { boxWidth: BW, boxHeight: BH } = TREE
  const scale = (W * 0.94) / TREE.width
  g.translate(W * 0.03, H * 0.2)
  g.scale(scale, scale)
  g.strokeStyle = '#0E7C86'
  g.lineWidth = 1.6
  paths.forEach((d) => g.stroke(new Path2D(d)))
  g.textBaseline = 'middle'
  for (const box of boxes) {
    const { left, top, rows, tag, gold } = box
    g.fillStyle = gold ? '#FFC933' : '#fff'
    g.fillRect(left, top, BW, BH)
    g.strokeRect(left, top, BW, BH)
    g.beginPath()
    g.moveTo(left, top + BH / 2)
    g.lineTo(left + BW, top + BH / 2)
    g.stroke()
    g.fillStyle = '#0E7C86'
    g.font = `bold 11px ${FONT}`
    g.fillText(tag, left, top - 8)
    rows.forEach((row, i) => {
      const y = top + BH / 4 + (i * BH) / 2
      g.fillStyle = row.isTeam ? '#0F2A33' : '#4d6b73'
      g.font = `${row.isTeam ? 'bold ' : ''}11.5px ${FONT}`
      g.fillText(row.name, left + 6, y)
      if (!row.isTeam) return
      const used = g.measureText(row.name).width
      g.font = `10px ${FONT}`
      g.fillText(truncate(g, row.detail, BW - 14 - used), left + 11 + used, y)
    })
  }
  g.fillStyle = '#0E7C86'
  g.font = `bold 24px ${FONT}`
  g.textAlign = 'center'
  g.fillText('Juara 1', TREE.width / 2, 138)
  const data = Uint8Array.from(atob(canvas.toDataURL('image/jpeg', 0.9).split(',')[1]), (c) => c.charCodeAt(0))
  return { data, w: W, h: H }
}

export async function exportPdf(drawIds) {
  const pages = await Promise.all(Array.from({ length: PAGE_COUNT }, (_, i) => loadPage(i)))
  if (drawIds) pages[BRACKET_PAGE] = await drawBracketPage(pages[BRACKET_PAGE], drawIds)
  const name = `Volleyball_Tournament_K3_2027${drawIds ? '_hasil_undian' : ''}.pdf`
  const url = URL.createObjectURL(makePdf(pages))
  const link = Object.assign(document.createElement('a'), { href: url, download: name })
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
  return name
}
