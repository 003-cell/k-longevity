import { CLINICS } from '../src/clinics.ts'
const out = {}
for (const c of CLINICS) out[c.slug] = {
  type: c.type, area: c.area, hours: c.hours || '', summary: c.summary,
  mainTreatments: c.mainTreatments, highlights: c.highlights, note: c.note || '',
  doctors: c.doctors.map(d => ({ role: d.role, specialty: d.specialty || '', credentials: d.credentials })),
  extraFaq: c.extraFaq || [],
  relatedTitle: c.relatedArticle?.title || '',
}
console.log(JSON.stringify(out, null, 1))
