import type { Article } from '../types'

export const kahf: Article = {
  slug: 'how-to-verify-korean-hospital-for-foreign-patients-kahf',
  title: 'How to Verify a Korean Hospital Before Treatment: KAHF Accreditation and Registration Checks',
  description:
    'Before booking treatment in Korea, check that the hospital is accredited. Learn what the KAHF certification for hospitals serving foreign patients covers and a practical verification checklist.',
  date: '2026-12-01',
  updated: '2026-12-01',
  category: 'Safety & Hospitals',
  readMins: 5,
  cover: { src: '/static/articles/how-to-verify-korean-hospital-for-foreign-patients-kahf.webp', alt: 'Illustration of a hospital building next to a shield with a check mark' },
  keywords: ['KAHF Korea', 'verify Korean hospital', 'Korea medical tourism safety', 'Medical Korea accredited hospitals', 'KOIHA accreditation'],
  takeaways: [
    'KAHF (Korean Accreditation Program for Hospitals Serving Foreign Patients) is a certification run through Medical Korea (KHIDI) that evaluates service quality and patient safety at institutions that attract foreign patients.',
    'The evaluation uses 44 criteria for foreign patient management (including interpretation) and 92 criteria for patient safety (including medication, infection control and facilities).',
    'The program is in its 4th cycle (2023 to 2026). Hospital-level institutions and above must hold Korea Institute for Healthcare Accreditation (KOIHA) certification to apply.',
    'Medical Korea publishes a list of accredited hospitals that you can search by specialty.',
    'Certification is one signal, not a guarantee. Combine it with a written quote, direct communication with the hospital, and a clear aftercare plan.',
  ],
  body: `
<h2>Why verification matters</h2>
<p>Korea treated more than two million foreign patients in 2025, and the market includes many clinics, agencies and intermediaries. Industry groups themselves have raised concerns about medical accidents, patient complaints and illegal brokers charging foreign patients several times the real medical cost. Checking who will actually treat you, and who is only selling you a package, is the most useful step you can take before paying a deposit.</p>

<h2>What KAHF is</h2>
<p>KAHF stands for Korean Accreditation Program for Hospitals Serving Foreign Patients. According to Medical Korea, which is operated by the Korea Health Industry Development Institute (KHIDI), it certifies medical institutions that attract foreign patients by evaluating service quality and patient safety. The program started as a pilot in 2016, and the 4th cycle of the evaluation and certification system runs from 2023 to 2026. Following a revision of the Medical Overseas Expansion Act, it has been called the "evaluation and certification system" since December 2022.</p>

<h2>What is evaluated</h2>
<table>
<thead><tr><th>Area</th><th>Number of criteria</th><th>Examples from Medical Korea</th></tr></thead>
<tbody>
<tr><td>Foreign patient profiling system</td><td>44</td><td>Activities and management related to attracting and managing foreign patients, interpretation</td></tr>
<tr><td>Patient safety system</td><td>92</td><td>Ensuring patient safety, medication management, infection control, facilities</td></tr>
</tbody>
</table>
<p>The process includes an application, schedule confirmation, an on-site investigation, review by an accreditation committee, and announcement of results. Hospital-level institutions and above must hold KOIHA certification under Article 58 of the Medical Act to be eligible to apply.</p>

<h2>A practical verification checklist</h2>
<ol>
<li><strong>Search the accredited list.</strong> Medical Korea publishes accredited hospitals and lets you filter by specialty, such as dermatology or obstetrics and gynecology. If your hospital is not listed, ask why.</li>
<li><strong>Ask who treats you and where.</strong> Request the hospital's name, address and the doctor's name and specialty in writing. Confirm that procedures happen at that institution, not at an unnamed partner.</li>
<li><strong>Understand the intermediary's role.</strong> If an agency is involved, ask what it charges, who pays it, and whether the hospital is aware of the arrangement. Korea has a registration framework for institutions and agencies that attract foreign patients; ask for the registration details and check them with the relevant authority.</li>
<li><strong>Get an itemized written quote.</strong> It should list the procedure, anesthesia, facility fees, medication, follow-up, and tax treatment.</li>
<li><strong>Confirm language support.</strong> Ask whether qualified interpretation is provided for consent, consultation and aftercare, and whether you will get a copy of your records in a language you can read.</li>
<li><strong>Plan aftercare before you go.</strong> Ask what follow-up is included, how long you must stay, and who handles complications after you return home.</li>
<li><strong>Use official help channels.</strong> Medical Korea runs an information center to help overseas patients resolve problems when using Korean healthcare.</li>
</ol>

<h2>What accreditation does not tell you</h2>
<p>Accreditation reflects an institution's systems at the time of evaluation. It does not guarantee a particular outcome, and it does not replace your own due diligence on the surgeon, the procedure and the total cost. A hospital without KAHF can still be a good choice, but you then have more to verify yourself.</p>
`,
  faq: [
    {
      q: 'What does KAHF stand for?',
      a: 'Korean Accreditation Program for Hospitals Serving Foreign Patients. It certifies medical institutions that attract foreign patients by evaluating service quality and patient safety.',
    },
    {
      q: 'How many criteria does KAHF use?',
      a: 'According to Medical Korea, 44 criteria for the foreign patient management system, including interpretation, and 92 criteria for the patient safety system, including medication, infection control and facilities.',
    },
    {
      q: 'Where can I find a list of KAHF-accredited hospitals?',
      a: 'Medical Korea, operated by KHIDI, publishes a list of accredited hospitals that can be browsed by medical specialty.',
    },
    {
      q: 'Is a hospital without KAHF unsafe?',
      a: 'Not necessarily. KAHF is one quality signal. If a hospital is not accredited, verify the institution, the doctor and the quote more carefully yourself.',
    },
  ],
  sources: [
    { name: 'Medical Korea (KHIDI) - Korean Accreditation Program for Hospitals Serving Foreign Patients', url: 'https://www.medicalkorea.or.kr/en/kahf' },
    { name: 'Medical Korea - KAHF Accredited Hospitals', url: 'https://www.medicalkorea.or.kr/en/kahfAccreditedHospitals' },
    { name: 'Korea JoongAng Daily - Cosmetic surgery sector seeks return of VAT refunds for foreign patients', url: 'https://www.koreajoongangdaily.com/korea/koreas-cosmetic-surgery-sector-seeks-return-of-vat-refunds-for-foreign-patients/12988573' },
  ],
}
