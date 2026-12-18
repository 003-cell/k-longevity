import type { Article } from '../types'

export const visa: Article = {
  slug: 'korea-medical-visa-c-3-3-g-1-10-guide',
  title: 'Korea Medical Visa Guide: C-3-3 vs G-1-10 and How to Apply',
  description:
    'Do you need a medical visa for treatment in Korea? Compare the C-3-3 (90 days or less) and G-1-10 (up to 1 year) visas, required documents, and the two ways to apply.',
  date: '2026-11-30',
  updated: '2026-11-30',
  category: 'Visa & Travel',
  readMins: 6,
  cover: { src: '/static/articles/korea-medical-visa-c-3-3-g-1-10-guide.webp', alt: 'Illustration of a passport, an approval stamp and a plane' },
  keywords: ['Korea medical visa', 'C-3-3 visa', 'G-1-10 visa', 'medical tourism Korea visa', 'Korea visa for treatment'],
  takeaways: [
    'Korea has two medical-tourism visas: C-3-3 for treatment and travel of 90 days or less, and G-1-10 for long-term treatment or recuperation of up to one year.',
    'Many nationalities can enter Korea visa-free for short stays (30 to 90 days depending on the country), so a medical visa matters mainly if your country requires a visa or your treatment will run longer.',
    'A patient\'s spouse and children can accompany the patient; for the long-term visa the stay is one year with a multiple-entry visa valid for one year.',
    'You can apply yourself at a Korean embassy or consulate, or have the Korean hospital or an agency obtain a visa issuance confirmation online and then collect your visa at the consulate.',
  ],
  body: `
<h2>Do you need a medical visa for Korea?</h2>
<p>It depends on your passport and how long you will stay. According to Medical Korea (run by the Korea Health Industry Development Institute, KHIDI), 114 countries have visa-waiver arrangements with Korea, with permitted stays that range from 30 days to 90 days or more depending on the country. If you are from one of those countries and your treatment is short, you may not need a separate medical visa.</p>
<p>A medical visa is the right route if your nationality requires a visa, if you need treatment or recuperation lasting 91 days or longer, or if you want family members to stay with you through a long course of care. Rules differ by nationality and can change, so confirm with the Korean embassy or consulate in your country and with the hospital's international patient team before booking flights.</p>

<h2>C-3-3 vs G-1-10: which one fits your plan?</h2>
<table>
<thead><tr><th></th><th>C-3-3 (short-term)</th><th>G-1-10 (long-term)</th></tr></thead>
<tbody>
<tr><td>Purpose</td><td>Treatment and travel of 90 days or less, such as simple procedures including cosmetic and plastic surgery</td><td>Long-term treatment, hospitalization or rehabilitation, and recuperation</td></tr>
<tr><td>Length of stay</td><td>Up to 90 days</td><td>Up to 1 year</td></tr>
<tr><td>Family</td><td>Accompanying family can apply</td><td>Spouse (as caregiver) and children can accompany; one-year stay, multiple-entry visa valid for one year</td></tr>
</tbody>
</table>
<p>If your doctor expects treatment to stretch beyond 90 days, plan for G-1-10 from the start rather than trying to extend a short-term stay.</p>

<h2>Documents you will typically need</h2>
<p>Medical Korea lists these documents for a direct application at a consulate. The consulate may ask for more, so check its own list.</p>
<ul>
<li>Visa application form</li>
<li>Copy of your passport</li>
<li>A diagnosis document</li>
<li>A document from a Korean medical institution confirming your appointment for treatment or recuperation</li>
<li>An affidavit of financial support showing you can cover treatment and living costs</li>
<li>Proof of family relationship, if family members are applying with you</li>
</ul>

<h2>Two ways to apply</h2>
<h3>1. Apply directly at the consulate</h3>
<p>Book your treatment, receive the reservation documents from the Korean hospital, visit the Korean embassy or consulate to apply, and then receive your visa.</p>
<h3>2. Apply through the hospital or an agency</h3>
<p>A medical institution or agency can apply online, through the immigration system called HUNET, for a visa issuance confirmation. You then take that confirmation to the consulate to receive your visa. For this route the documents include the confirmation application, a copy of your passport, one photo, and a document from the hospital confirming the medical purpose of your visit (plus proof of family relationship if relevant).</p>

<h2>Common mistakes to avoid</h2>
<ul>
<li><strong>Booking flights before the visa is confirmed.</strong> Wait for the visa or a clear confirmation that you can enter visa-free.</li>
<li><strong>Underestimating the length of care.</strong> Staged treatments and follow-up checks can push a short plan past 90 days.</li>
<li><strong>Using an unverified agency.</strong> A medical institution or agency can request the issuance confirmation on your behalf; ask who submits it, confirm the agency is legitimate, and request the confirmation in writing.</li>
<li><strong>Skipping entry authorization checks.</strong> Separately from visas, check whether your nationality needs an electronic travel authorization for Korea before you travel.</li>
</ul>

<h2>Next steps</h2>
<p>Choose your hospital first, ask its international patient team to confirm which visa route applies to you, and request the appointment confirmation letter. Then check the latest requirements on the official Korea Visa Portal and with your nearest Korean embassy or consulate.</p>
`,
  faq: [
    {
      q: 'What is the difference between the C-3-3 and G-1-10 visas?',
      a: 'C-3-3 is for treatment and travel of 90 days or less. G-1-10 is for long-term treatment, rehabilitation or recuperation and allows a stay of up to one year.',
    },
    {
      q: 'Can my family travel with me for treatment in Korea?',
      a: 'Yes. According to Medical Korea, the patient\'s immediate family, including a spouse who provides care and the patient\'s children, can accompany the patient. For the long-term visa the stay is one year with a multiple-entry visa valid for one year.',
    },
    {
      q: 'Where do I apply for a Korean medical visa?',
      a: 'At a Korean embassy or consulate. You can apply directly, or a Korean medical institution or agency can first obtain a visa issuance confirmation online and you then present it at the consulate.',
    },
    {
      q: 'Do I need a medical visa for a short cosmetic procedure?',
      a: 'Not always. If your country has a visa-waiver arrangement with Korea, short stays may be possible without a visa. Whether a medical procedure is covered within a visa-free stay should be confirmed with the Korean embassy or consulate and the hospital before you travel.',
    },
  ],
  sources: [
    { name: 'Medical Korea (KHIDI) - Medical Visa', url: 'https://www.medicalkorea.or.kr/en/medicalvisa' },
    { name: 'Korea Immigration Service - E-Visa Center', url: 'https://www.immigration.go.kr/immigration_eng/2098/subview.do' },
    { name: 'Korea Visa Portal', url: 'https://visa.go.kr/' },
    { name: 'HiKorea - e-Government for Foreigners', url: 'https://www.hikorea.go.kr/' },
  ],
}
