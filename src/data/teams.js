// companies kosong = slot belum terisi. Ubah di sini kalau ada tim yang menyusul.
export const TEAMS = [
  { id: '1', companies: ['PAMA', 'KPP'] },
  { id: '2', companies: ['Petrosea'] },
  { id: '3', companies: ['LCI'] },
  { id: '4', companies: [] },
  { id: '5', companies: ['PT GES'] },
  { id: '6', companies: ['PT GAH', 'PT NT'] },
  { id: '7', companies: ['PT LAM', 'PT FJU', 'PT CPM', 'PT NKP', 'PT DHI', 'PT TPT'] },
  { id: '8A', companies: ['PT GGM', 'PT POM', 'PT DJ', 'PT RBM'] },
  { id: '8B', companies: ['PT CARSURIN', 'PT APN'] },
  { id: '9A', companies: ['PT MOBILKOM', 'PT NTT', 'PT GDI', 'PT LKS', 'PT CSRI', 'PT RUSWIN', 'PT NPN'] },
  { id: '9B', companies: [] },
  { id: '10', companies: [] },
  { id: '11', companies: ['PTVI', 'Worley'] },
  { id: '12', companies: ['PT RIM'] },
]

export const REGISTERED = TEAMS.filter((t) => t.companies.length)
export const TEAM_BY_ID = Object.fromEntries(TEAMS.map((t) => [t.id, t]))

// Hasil undian resmi. null = pakai hasil "Kocok tim" di browser.
// Contoh isi: ['1', '8A', '2', ...] berurutan sesuai slot bagan.
export const OFFICIAL_DRAW = null
