import type { Clinic, Doctor, TreatmentKey } from './types'
import { t } from './i18n'
import cylData from './data/cyl.json'

// 데이터 기준일: 각 클리닉 공식 홈페이지에서 직접 확인한 날짜
const V = '2026-12-14'

export const TREATMENT_LABELS: Record<TreatmentKey, string> = {
  contouring: 'Facial contouring',
  eyes: 'Eye surgery',
  nose: 'Nose surgery',
  lifting: 'Lifting & anti-aging',
  skin: 'Skin & laser',
  injectables: 'Fillers, Botox & boosters',
  body: 'Body & breast',
  regen: 'Regenerative & wellness',
  'eye-care': 'Vision correction',
}

const CURATED: Clinic[] = [
  {
    slug: 'sinsang-plastic-surgery',
    name: 'Sinsang Plastic Surgery',
    nameKo: '신상성형외과',
    type: 'Plastic surgery & dermatology',
    schemaSpecialty: 'PlasticSurgery',
    area: 'Sinsa / Gangnam, Seoul',
    address: '150 Dosan-daero (G, 5-6F), Gangnam-gu, Seoul',
    addressKo: '서울 강남구 도산대로 150 G, 5-6층',
    phone: '02-546-0560',
    phoneIntl: '+82-2-546-0560',
    officialUrl: 'https://www.shinsangps.com/',
    doctorsUrl: 'https://www.shinsangps.com/intro/per.php',
    summary:
      'A Sinsa-station clinic that combines plastic surgery and skin care. Its website highlights double-chin and neck contouring, facial and neck lifting, eye and nose surgery, facial contouring, and breast and body procedures, and it describes an anti-aging program that includes stem cell and hyperbaric oxygen care.',
    mainTreatments: [
      'Double-chin liposuction and neck ("toad neck") contouring',
      'Face lift, neck lift and thread lifting',
      'Eye and nose surgery, including revision cases',
      'Facial contouring (cheekbone, jaw)',
      'Breast and body procedures (breast augmentation, abdominal lift, fat grafting)',
      'Skin treatments (Ulthera, Thermage, Rejuran) and scar care',
      'Slow-aging program (stem cell, hyperbaric oxygen, wellness)',
    ],
    tags: ['contouring', 'eyes', 'nose', 'lifting', 'skin', 'body', 'regen'],
    doctors: [
      {
        name: 'Dr. Lee Young-jae',
        nameKo: '이영재',
        role: 'Representative director',
        specialty: 'Plastic surgery (board-certified specialist, per public profile)',
        credentials: [
          'Currently representative director at Sinsang Plastic Surgery',
          'Former director, Faceline Plastic Surgery',
          'Plastic surgery residency completed at Samsung Medical Center',
          'Adjunct professor, Sungkyunkwan University School of Medicine',
          'Regular member, Korean Society of Plastic and Reconstructive Surgeons',
        ],
        source: 'public',
      },
      {
        name: 'Dr. Kim Seung-beom',
        nameKo: '김승범',
        role: 'Doctor',
        credentials: [
          'Currently doctor at Sinsang Plastic Surgery',
          'Former director, Yan Clinic and L\'atelier du Med Cinq clinic',
          'Former doctor, Istar Plastic Surgery & Dermatology',
        ],
        source: 'public',
      },
    ],
    highlights: ['Neck and double-chin focus', 'Plastic surgery plus skin care under one roof', 'Describes itself as an advanced regenerative medicine institution'],
    note: 'The clinic\'s own doctor page could not be read automatically, so the doctor profiles above come from public profile pages. Please confirm the current medical team on the official site.',
    verified: V,
  },
  {
    slug: 'nana-plastic-surgery',
    name: 'Nana Plastic Surgery',
    nameKo: '나나성형외과',
    type: 'Plastic surgery (multi-specialty hospital)',
    schemaSpecialty: 'PlasticSurgery',
    area: 'Apgujeong / Gangnam, Seoul',
    address: '406 Apgujeong-ro, Gangnam-gu, Seoul',
    addressKo: '서울 강남구 압구정로 406',
    phone: '02-544-0601',
    phoneIntl: '+82-2-544-0601',
    hours: 'Mon-Sat 09:30-19:00',
    officialUrl: 'https://www.nanaprs.com/',
    doctorsUrl: 'https://www.nanaprs.com/myboard/sub01_02/',
    summary:
      'A large Apgujeong hospital whose official site lists roughly 30 doctors across plastic surgery, breast surgery, ENT, anesthesiology and pain medicine, dermatology, family medicine and surgery. It is one of the broadest teams among the clinics in this directory.',
    mainTreatments: [
      'Facial contouring',
      'Breast surgery',
      'Eye and nose surgery',
      'Body contouring and liposuction',
      'Dermatology and skin care',
    ],
    tags: ['contouring', 'eyes', 'nose', 'body', 'skin'],
    doctors: [
      {
        name: 'Dr. Kim Hyung-jun',
        nameKo: '김형준',
        role: 'Plastic surgeon (facial contouring)',
        specialty: 'Plastic surgery',
        credentials: [
          'Catholic University of Korea; plastic surgery specialist at Seoul St. Mary\'s Hospital',
          'Adjunct faculty member',
          'Member of international plastic surgery societies (e.g. IPRS, ISAPS)',
        ],
        source: 'official',
        profileUrl: 'https://www.nanaprs.com/myboard/sub01_02/',
      },
      {
        name: 'Dr. Hwang Dong-yeon',
        nameKo: '황동연',
        role: 'Plastic surgeon (breast surgery)',
        specialty: 'Plastic surgery',
        credentials: [
          'Catholic University of Korea; plastic surgery specialist at Seoul St. Mary\'s Hospital',
          'Steering committee member, breast plastic surgery research society',
        ],
        source: 'official',
        profileUrl: 'https://www.nanaprs.com/myboard/sub01_02/',
      },
      {
        name: 'Dr. Lee Yeon-ji',
        nameKo: '이연지',
        role: 'Plastic surgeon',
        specialty: 'Plastic surgery',
        credentials: ['Kangwon National University medical school; trained at Seoul St. Mary\'s Hospital'],
        source: 'official',
        profileUrl: 'https://www.nanaprs.com/myboard/sub01_02/',
      },
      {
        name: 'Dr. Kim Hak-su',
        nameKo: '김학수',
        role: 'Plastic surgeon',
        specialty: 'Plastic surgery',
        credentials: ['Catholic University of Korea; Seoul St. Mary\'s Hospital'],
        source: 'official',
        profileUrl: 'https://www.nanaprs.com/myboard/sub01_02/',
      },
    ],
    highlights: ['About 30 doctors in multiple departments', 'Anesthesiology and pain medicine on site', 'Facial contouring and breast surgery teams'],
    note: 'Only four of the doctors listed on the official site are summarised here. See the official doctor page for the full team.',
    verified: V,
  },
  {
    slug: 'onlymi-clinic',
    name: 'Onlymi Clinic',
    nameKo: '올리미성형외과 (올리미의원)',
    type: 'Plastic surgery & wellness',
    schemaSpecialty: 'PlasticSurgery',
    area: 'Apgujeong / Gangnam, Seoul',
    address: '2F Cheong Building, 28 Apgujeong-ro 28-gil, Gangnam-gu, Seoul',
    addressKo: '서울 강남구 압구정로28길 28 청빌딩 2층',
    phone: '02-548-2299',
    phoneIntl: '+82-2-548-2299',
    hours: 'Mon, Tue, Thu, Fri, Sat (closed Wed and Sun); check the official site for exact hours',
    officialUrl: 'https://onlymi.co.kr/',
    summary:
      'A single-director clinic in Apgujeong led by plastic surgeon Dr. Lee An. Its website emphasises vertical face lifting, low-pain "petite" procedures, and a wellness menu that includes IV drips and hyperbaric oxygen.',
    mainTreatments: [
      'Vertical face lifting (more than 20 years of experience, per the clinic)',
      'Low-pain petite procedures (fillers, Botox, boosters)',
      'Plastic surgery consultations',
      'Wellness care (cell-based programs, IV drips, hyperbaric oxygen)',
    ],
    tags: ['lifting', 'injectables', 'regen'],
    doctors: [
      {
        name: 'Dr. Lee An',
        nameKo: '이안',
        role: 'Representative director',
        specialty: 'Plastic surgery (specialist)',
        credentials: [
          'Chonnam National University medical school',
          'Dispatched to Yonsei University medical school and National Medical Center',
          'Former head of plastic surgery, Armed Forces Capital Hospital',
          'Former director, Yesus Plastic Surgery',
          'Lifetime member, Korean Society of Plastic and Reconstructive Surgeons',
        ],
        source: 'official',
        profileUrl: 'https://onlymi.co.kr/',
      },
    ],
    highlights: ['Vertical face lift specialist clinic', 'Director-led consultations', 'Wellness add-ons'],
    verified: V,
  },
  {
    slug: 'easy-dongan-clinic',
    name: 'Easy Dongan Clinic (Gangnam Main)',
    nameKo: '이지동안의원 강남본점',
    type: 'Aesthetic clinic (fillers, Botox, lifting)',
    schemaSpecialty: 'Dermatology',
    area: 'Apgujeong / Gangnam, Seoul',
    address: '2F Jerim Building, 168 Apgujeong-ro, Gangnam-gu, Seoul',
    addressKo: '서울 강남구 압구정로 168 제림빌딩 2층',
    phone: '1544-7533',
    phoneIntl: '+82-1544-7533',
    hours: 'Mon, Tue, Thu, Fri 10:00-19:00; Sat 10:00-17:00; closed Wed and Sun',
    officialUrl: 'https://egsns.com/',
    doctorsUrl: 'https://egsns.com/en/pages/eg02.php',
    summary:
      'An Apgujeong aesthetic clinic known for injectables. Its director, Dr. Do Jae-un, is described on the official site as a surgeon accredited by the Ministry of Health and Welfare and a former president of Korean filler societies. An English page is available.',
    mainTreatments: [
      'Fillers and Botox',
      'Lifting (Ulthera Prime, Thermage FLX)',
      'Skin boosters',
      'Thread lifting',
      'Eye, nose and breast surgery, and body care',
    ],
    tags: ['injectables', 'lifting', 'skin', 'eyes', 'nose', 'body'],
    doctors: [
      {
        name: 'Dr. Do Jae-un',
        nameKo: '도재운',
        role: 'Representative director',
        specialty: 'Surgery (Ministry of Health and Welfare-accredited specialist)',
        credentials: [
          'Former doctor at Cohen Clinic and La Bella Clinic',
          'President of Korean filler societies (as stated on the official site)',
          'Editorial board member of an aesthetic medicine journal',
          'Key Doctor designation for several filler and Botox brands (as stated by the clinic)',
        ],
        source: 'official',
        profileUrl: 'https://egsns.com/en/pages/eg02.php',
      },
    ],
    highlights: ['Injectables focus', 'English information page', 'Apgujeong station, exit 5'],
    note: 'Brand "Key Doctor" status is a manufacturer designation reported by the clinic, not an independent ranking.',
    verified: V,
  },
  {
    slug: 'goodline-plastic-surgery',
    name: 'Goodline Plastic Surgery',
    nameKo: '굿라인성형외과',
    type: 'Plastic surgery',
    schemaSpecialty: 'PlasticSurgery',
    area: 'Apgujeong / Gangnam, Seoul',
    address: '2F, 25 Apgujeong-ro 28-gil, Gangnam-gu, Seoul',
    addressKo: '서울 강남구 압구정로28길 25 2층',
    phone: '',
    phoneIntl: '',
    officialUrl: 'http://www.good-line.co.kr/',
    doctorsUrl: 'http://eng.good-line.co.kr/',
    summary:
      'An Apgujeong plastic surgery clinic. The official English site lists laser facial contouring, eye, nose and breast surgery, fat grafting, lip surgery, liposuction and calf procedures, a stem cell center, lifting, and skin lasers such as Thermage and 3D Ulthera.',
    mainTreatments: [
      'Eye and nose surgery',
      'Laser facial contouring; chin and forehead surgery',
      'Breast surgery and stem cell fat grafting',
      'Body (liposuction, calf reduction)',
      'Lifting and petite procedures',
      'Skin lasers (Thermage, Ulthera, Fraxel)',
    ],
    tags: ['eyes', 'nose', 'contouring', 'body', 'lifting', 'skin', 'regen'],
    doctors: [
      {
        name: 'Dr. Choi Deok-ho',
        nameKo: '최덕호',
        role: 'Representative director (eye revision)',
        specialty: 'Plastic surgery',
        credentials: ['Listed as representative director in public profiles; the official doctor page is image-only'],
        source: 'public',
      },
    ],
    highlights: ['English website available', 'Wide menu from facial to body procedures'],
    note: 'The official medical-team page is published as images, so the doctor details could not be verified in text. Please confirm the team and hours with the clinic.',
    verified: V,
  },
  {
    slug: 'delight-dermatology',
    name: 'Delight Dermatology',
    nameKo: '딜라이트피부과',
    type: 'Dermatology',
    schemaSpecialty: 'Dermatology',
    area: 'Nonhyeon / Gangnam, Seoul',
    address: '4F Haneul Medical Building B, 723-23 Banpo-dong, Seocho-gu, Seoul',
    addressKo: '서울 서초구 반포동 723-23 하늘메디컬빌딩 B동 4층',
    phone: '02-517-9991',
    phoneIntl: '+82-2-517-9991',
    officialUrl: 'https://hifuseoul.com/ko/',
    doctorsUrl: 'https://hifuseoul.com/ko/about/',
    summary:
      'A dermatology clinic registered with the Ministry of Health and Welfare as a medical institution that may attract foreign patients (registration M-2024-01-08-8248, as shown on its website). The team includes two board-certified dermatologists and a general practitioner.',
    mainTreatments: ['HIFU and Ulthera lifting', 'Thermage', 'Rejuran and skin boosters', 'Acne and pigmentation care', 'Laser skin treatments'],
    tags: ['skin', 'lifting', 'injectables'],
    doctors: [
      {
        name: 'Dr. Yoon Sang-yeol',
        nameKo: '윤상열',
        role: 'Representative director',
        specialty: 'Dermatology (specialist)',
        credentials: ['Former doctor at Banobagi Dermatology', 'AAD International Fellow', 'ASLMS member'],
        source: 'official',
        profileUrl: 'https://hifuseoul.com/ko/about/',
      },
      {
        name: 'Dr. Park Yoon-seo',
        nameKo: '박윤서',
        role: 'Doctor',
        specialty: 'General practitioner',
        credentials: ['Residency training at Seoul Medical Center and Seoul National University Hospital'],
        source: 'official',
        profileUrl: 'https://hifuseoul.com/ko/about/',
      },
      {
        name: 'Dr. So Byung-woo',
        nameKo: '소병우',
        role: 'Doctor',
        specialty: 'Dermatology (specialist)',
        credentials: ['Resident and fellow at Ajou University Hospital'],
        source: 'official',
        profileUrl: 'https://hifuseoul.com/ko/about/',
      },
    ],
    highlights: ['Registered to treat foreign patients', 'Two dermatology specialists', 'Lifting-device focus (HIFU, Ulthera, Thermage)'],
    verified: V,
  },
  {
    slug: 'dr-petit-hongdae',
    name: 'Dr. Petit Clinic Hongdae',
    nameKo: '홍대 닥터쁘띠의원',
    type: 'Non-surgical aesthetic clinic',
    schemaSpecialty: 'Dermatology',
    area: 'Hongdae / Mapo, Seoul',
    address: '8F Ukdo Building, 151 Yanghwa-ro, Mapo-gu, Seoul',
    addressKo: '서울 마포구 양화로 151 욱도빌딩 8층',
    phone: '02-3144-7885',
    phoneIntl: '+82-2-3144-7885',
    officialUrl: 'https://drpetithongdae.com/ko/',
    doctorsUrl: 'https://hongdae.doctorpetit.com/intro/team',
    summary:
      'A non-surgical aesthetic clinic near Hongik Univ. station (exit 1). The website stresses genuine products, measured doses and free one-on-one consultations, and its director holds memberships in five Korean aesthetic and laser societies.',
    mainTreatments: ['Botox and fillers', 'Skin boosters', 'Laser and lifting', 'Body contouring (non-surgical)'],
    tags: ['injectables', 'skin', 'lifting', 'body'],
    doctors: [
      {
        name: 'Dr. Lee Chae-ho',
        nameKo: '이채호',
        role: 'Representative director',
        credentials: [
          'Former doctor at Lienjang Hongdae and Dr. Petit Gangnam',
          'Member of five Korean societies, including clinical aesthetic medicine, laser dermatology and filler societies',
          'Has served as a judge for beauty pageants (career note only, not an endorsement)',
        ],
        source: 'official',
        profileUrl: 'https://hongdae.doctorpetit.com/intro/team',
      },
    ],
    highlights: ['Non-surgical focus', 'Free one-on-one consultation', 'Hongdae location'],
    verified: V,
  },
  {
    slug: 'renewme-dermatology-hongje',
    name: 'Renewme Dermatology (Hongje)',
    nameKo: '리뉴미피부과의원 홍제점',
    type: 'Dermatology',
    schemaSpecialty: 'Dermatology',
    area: 'Hongje / Seodaemun, Seoul',
    address: '7-8F Joy Building, 433 Tongil-ro, Seodaemun-gu, Seoul',
    addressKo: '서울 서대문구 통일로 433 조이빌딩 7-8층',
    phone: '',
    phoneIntl: '',
    hours: 'Mon, Fri 10:00-20:00; Tue-Thu 10:00-19:00; Sat 09:30-16:00; closed Sun and holidays',
    officialUrl: 'https://rnmeskin.com/',
    doctorsUrl: 'https://rnmeskin.com/about/doctor/',
    summary:
      'A dermatology clinic near Hongje station (exit 3) that treats both cosmetic concerns and medical skin conditions such as atopic dermatitis, psoriasis, vitiligo and warts, under dermatologist Dr. Song Byung-han.',
    mainTreatments: ['Medical dermatology (atopic dermatitis, psoriasis, vitiligo, warts)', 'Cosmetic dermatology', 'Laser and lifting', 'Skin boosters'],
    tags: ['skin', 'lifting', 'injectables'],
    doctors: [
      {
        name: 'Dr. Song Byung-han',
        nameKo: '송병한',
        role: 'Representative director',
        specialty: 'Dermatology (specialist)',
        credentials: ['Provides both cosmetic and medical dermatology care', 'Interviewed by a Korean medical news outlet in November 2026'],
        source: 'official',
        profileUrl: 'https://rnmeskin.com/about/doctor/',
      },
    ],
    highlights: ['Medical and cosmetic dermatology', 'Saturday hours', 'Near Hongje station'],
    note: 'You asked for "Hongje-dong Renewme Clinic". The official name found is Renewme Dermatology, Hongje branch.',
    verified: V,
  },
  {
    slug: 'cheongdam-cell-clinic',
    name: 'Cheongdam Cell Clinic',
    nameKo: '청담셀의원',
    type: 'Regenerative & anti-aging medicine',
    schemaSpecialty: 'Surgical',
    area: 'Cheongdam / Gangnam, Seoul',
    address: '5F Diana Building, 445 Apgujeong-ro, Gangnam-gu, Seoul',
    addressKo: '서울 강남구 압구정로 445 다이아나빌딩 5층',
    phone: '02-514-2225',
    phoneIntl: '+82-2-514-2225',
    officialUrl: 'http://cheongdamcell.com/',
    summary:
      'A Gangnam clinic centred on anti-aging stem cell programs. Its official site lists whole-body regeneration, skin regeneration, hair loss, pain and sexual-function care. For the legal framework around stem cell treatment in Korea, read our guide.',
    mainTreatments: ['Anti-aging stem cell programs', 'Whole-body regeneration', 'Skin regeneration', 'Hair loss care', 'Pain management', 'Sexual-function care'],
    tags: ['regen', 'skin'],
    doctors: [
      {
        name: 'Dr. Jo Chan-ho',
        nameKo: '조찬호',
        role: 'Representative director',
        credentials: [
          'Hanyang University College of Medicine (MD, MS, PhD) and Hanyang Graduate School of Business',
          'Research training at Brigham and Women\'s Hospital, Harvard',
          'Adjunct professor, Hanyang University',
          'Director / vice president, Korean society for stem cell therapy',
          'Author of a book on the future of Korean medical tourism',
        ],
        source: 'official',
        profileUrl: 'http://cheongdamcell.com/',
      },
      {
        name: 'Dr. Lee Si-hyung',
        nameKo: '이시형',
        role: 'Honorary director',
        specialty: 'Psychiatry',
        credentials: [
          'Kyungpook National University medical school; postdoctoral research in psychiatry at Yale',
          'President, Korean Society of Meaning Therapy',
          'Author of a well-known book on serotonin',
        ],
        source: 'official',
        profileUrl: 'http://cheongdamcell.com/',
      },
    ],
    highlights: ['Stem cell and regeneration focus', 'Official doctor page available'],
    note: 'Stem cell and regenerative treatments are regulated in Korea. Ask the clinic which program is covered by which legal pathway before booking. A third senior director appears on the official site; his profile is not reproduced here because it could not be verified.',
    relatedArticle: { title: 'Korea\'s regenerative medicine law (ARMT): what patients need to know', url: '/articles/korea-stem-cell-law-regenerative-medicine-treatment-2025' },
    verified: V,
  },
  {
    slug: 'seoul-bright-world-eye-clinic',
    name: 'Seoul Bright World Eye Clinic',
    nameKo: '서울밝은세상안과',
    type: 'Ophthalmology (vision correction)',
    schemaSpecialty: 'Optometric',
    area: 'Samseong / Gangnam, Seoul',
    address: '823 Seolleung-ro, Gangnam-gu, Seoul (please confirm the floors on the official site)',
    addressKo: '서울 강남구 선릉로 823 (층수는 공식 홈페이지에서 확인)',
    phone: '+82-2-3443-0880',
    phoneIntl: '+82-2-3443-0880',
    hours: 'Mon-Fri 09:30-18:30; Sat 09:00-18:00; closed Sundays and public holidays',
    officialUrl: 'http://www.iloveeye.com/',
    doctorsUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
    summary:
      'An ophthalmology clinic in Gangnam focused on vision correction, with a Busan branch under the same brand. Its services include laser vision correction, implantable lens (ICL) surgery, and presbyopia and cataract care with multifocal lenses. The Gangnam-gu medical tourism portal lists it as a registered foreign-patient institution and shows consultation languages of Korean, English, Chinese and Arabic.',
    mainTreatments: [
      'Laser vision correction (SMILE-type, LASIK, LASEK)',
      'Implantable lens surgery (ICL, including astigmatism-correcting types)',
      'Presbyopia correction and "40s LASIK"',
      'Cataract surgery with multifocal lenses',
      'Retina, glaucoma and cornea consultations by subspecialty doctors',
    ],
    tags: ['eye-care'],
    doctors: [
      {
        name: 'Dr. Lee Jong-ho',
        nameKo: '이종호',
        role: 'Founder and representative director',
        specialty: 'Ophthalmology (specialist, MD, PhD)',
        credentials: [
          'Pusan National University College of Medicine; fellowship at the UCLA Jules Stein Eye Institute',
          'Member of Korean and American ophthalmology and cataract-refractive societies',
          'Named by the clinic as research lead of a regenerative medicine institution designated by the Ministry of Health and Welfare',
          'Director, Gangnam-gu Medical Tourism Association (as listed by Gangnam-gu)',
          'Author of books for general readers on LASIK and eye health',
        ],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
      {
        name: 'Dr. Lee Je-myeong',
        nameKo: '이제명',
        role: 'Director (Seoul)',
        specialty: 'Ophthalmology (specialist, MD, PhD)',
        credentials: ['Adjunct professor, Dong-A University College of Medicine', 'Member of Korean, American, European and world refractive-surgery societies'],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
      {
        name: 'Dr. An Sang-il',
        nameKo: '안상일',
        role: 'Director (Seoul)',
        specialty: 'Ophthalmology (specialist, MS)',
        credentials: ['Former glaucoma specialist at Kim\'s Eye Hospital', 'Former glaucoma and cataract professor at Soonchunhyang University Hospital'],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
      {
        name: 'Dr. Park Dae-hyun',
        nameKo: '박대현',
        role: 'Director (Seoul)',
        specialty: 'Ophthalmology (specialist, MS)',
        credentials: ['Ophthalmologist at Soonchunhyang University Seoul Hospital', 'Member of Korean ophthalmology and cataract-refractive societies'],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
      {
        name: 'Dr. Kim Geun-hye',
        nameKo: '김근혜',
        role: 'Director (Seoul)',
        specialty: 'Ophthalmology (specialist, retina)',
        credentials: ['Residency and retina fellowship at Kim\'s Eye Hospital', 'Former head of ophthalmology at Bundang Jesaeng Hospital'],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
      {
        name: 'Dr. Jeong Il-young',
        nameKo: '정일영',
        role: 'Director (Seoul)',
        specialty: 'Ophthalmology (specialist)',
        credentials: ['Retina fellow at Eunpyeong St. Mary\'s Hospital', 'Adjunct professor, Catholic University of Korea'],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
      {
        name: 'Dr. Kim Hyun-ah',
        nameKo: '김현아',
        role: 'Director (Seoul)',
        specialty: 'Ophthalmology (specialist, retina)',
        credentials: ['Retina fellow at Asan Medical Center', 'Adjunct faculty at Catholic University of Korea and University of Ulsan'],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
      {
        name: 'Dr. Son Yeong-woo',
        nameKo: '손영우',
        role: 'Director (Seoul)',
        specialty: 'Ophthalmology (specialist, cornea)',
        credentials: ['Former cornea clinical faculty at major university hospitals in Seoul', 'Member of Korean cornea, myopia and contact lens societies'],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
      {
        name: 'Dr. Jeong Jin-hwa',
        nameKo: '정진화',
        role: 'Director (BG CELL stem cell care)',
        credentials: ['Listed by the clinic for BG CELL stem cell therapy and customised care', 'Member of Korean anti-aging and aesthetic regenerative medicine societies'],
        source: 'official',
        profileUrl: 'https://www.iloveeye.com/info/medicalTeam.do',
      },
    ],
    highlights: ['Registered foreign-patient institution (per Gangnam-gu)', 'Seoul and Busan branches', 'Consultation languages listed: Korean, English, Chinese, Arabic'],
    note: 'The clinic states that it received JCI accreditation in 2011. Only the Seoul-branch doctors are listed here; the Busan branch doctors are on the official page. Some floors and details in public listings differ, so please confirm the address with the clinic.',
    extraFaq: [
      {
        q: 'How can international patients contact the clinic?',
        a: 'The Gangnam-gu medical tourism portal lists +82-2-3443-0880 and bgssoverseas@gmail.com for overseas inquiries. You can also send a request through K-LONGEVITY.',
      },
    ],
    extraSources: [{ name: 'Gangnam-gu Medical Tourism: Seoul Bright World Eye Clinic', url: 'https://medicaltour.gangnam.go.kr/medical/clinic/view.do?medical_seq=141' }],
    verified: '2026-12-15',
  },
]

// ───────── CYL directory (cyl.co.kr) 522 clinics, merged with the hand-checked clinics above ─────────
// 큐레이션(공식 홈페이지 확인) 클리닉과 겹치는 3곳(신상/나나/이지동안)은 큐레이션 데이터를 우선 사용
const CY_TAG: Record<string, TreatmentKey> = { eyes: 'eyes', nose: 'nose', contour: 'contouring', lifting: 'lifting', skin: 'skin', injectables: 'injectables', lipo: 'body', breast: 'body', stemcell: 'regen' }
type CyRec = { s: string; u: string; cur: boolean; n: string; k: string; r: string; a: string; ae: string; c: 'plastic' | 'derm'; m: string[]; d: [string, string, string, string, string[]][]; b: number }
const CY_DATE = '2026-12-15'

const fromCyl = (x: CyRec): Clinic => ({
  slug: x.s,
  name: x.n,
  nameKo: x.k,
  type: t('en', 'cy_c_' + x.c),
  schemaSpecialty: x.c === 'derm' ? 'Dermatology' : 'PlasticSurgery',
  area: x.r ? t('en', 'cy_area', { r: t('en', 'r_' + x.r) }) : 'Seoul',
  address: x.ae || x.a,
  addressKo: x.a,
  phone: '',
  phoneIntl: '',
  officialUrl: '',
  summary: '',
  mainTreatments: [],
  tags: [...new Set(x.m.map((k) => CY_TAG[k]).filter(Boolean))] as TreatmentKey[],
  doctors: x.d.map(([name, nameKo, pos, spec, f]): Doctor => ({ name, nameKo, role: t('en', 'cy_p_' + pos), credentials: [], source: 'cyl', cy: { pos, spec, f } })),
  highlights: [],
  verified: CY_DATE,
  rk: x.r,
  cyl: { u: x.u, r: x.r, c: x.c, m: x.m, best: x.b },
})

const REC = cylData as unknown as CyRec[]
const curBySlug = new Map(CURATED.map((c) => [c.slug, c]))
// 큐레이션 클리닉에 CYL 메타(BEST 순서 등)를 연결
for (const x of REC) {
  if (x.cur) {
    const c = curBySlug.get(x.s)
    if (c) c.cyl = { u: x.u, r: x.r, c: x.c, m: x.m, best: x.b }
  }
}
const CUR_RK: Record<string, string> = { 'onlymi-clinic': '압구정', 'goodline-plastic-surgery': '압구정', 'delight-dermatology': '논현', 'dr-petit-hongdae': '홍대', 'renewme-dermatology-hongje': '', 'cheongdam-cell-clinic': '청담', 'seoul-bright-world-eye-clinic': '삼성' }
for (const c of CURATED) c.rk = c.cyl ? c.cyl.r : CUR_RK[c.slug] ?? ''
const cylOnly = REC.filter((x) => !x.cur).map(fromCyl)

const bestKey = (c: Clinic) => (c.cyl && c.cyl.best >= 0 ? c.cyl.best : -1)
const everyone = [...CURATED, ...cylOnly]

void bestKey
void everyone
/** BEST 클리닉 = K-LONGEVITY 공식 제휴(계약) 병원. CYL 사이트의 BEST 고정 순서는 더 이상 사용하지 않습니다. */
export const BEST: Clinic[] = CURATED
/** (구) 공식 홈페이지 확인 클리닉 구분 — 제휴 병원이 모두 BEST 로 통합되어 비어 있습니다. */
export const CHECKED: Clinic[] = []
const rest = cylOnly
/** 전체 클리닉: BEST(공식 제휴) → 나머지 디렉터리(CYL 순서) */
export const CLINICS: Clinic[] = [...BEST, ...rest]
export const isCurated = (c: Clinic) => curBySlug.has(c.slug)

const BY_SLUG = new Map(CLINICS.map((c) => [c.slug, c]))
export const getClinic = (slug: string) => BY_SLUG.get(slug)
