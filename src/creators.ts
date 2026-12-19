// "Seoul for Creators" — /creators 허브와 /model 하단 블록의 문구 (8개 언어).
// 원칙: 케이컬쳐는 "서울에 오는 이유"로만 다룹니다. 아이돌·소속사 이름과 사진, 특정 공연 일정,
// "아이돌처럼" 식의 시술 표현, 연예 뉴스 전재는 넣지 않습니다. 시술 시기는 일반 원칙만 적고 판단은 의사에게 둡니다.
import type { Lang } from './i18n'

/** 크리에이터 묶음 글의 영어 category 값 (docs/ARTICLE_PLAYBOOK.md 1-1) */
export const CREATOR_CATEGORY = 'Creators'
/** 허브의 "서울 여행 준비"에 함께 보여 줄 기존 글 slug 앞부분(파일 이름 기준이 아니라 slug 에 포함된 낱말) */
export const PLAN_SLUG_HINTS = ['visa', 'fly', 'vat', 'tax-refund', 'dispute', 'medication']

export type CreatorCopy = {
  title: string
  desc: string
  h1: string
  lead: string
  secNew: string
  secPlan: string
  empty: string
  ctaH: string
  ctaP: string
  cta: string
  nav: string
  // /model 하단
  mH: string
  mP: string
  b1: [string, string, string]
  b2: [string, string, string]
  b3: [string, string, string]
}

const en: CreatorCopy = {
  title: 'Seoul for Creators | Guides for sponsored treatment and K-culture trips to Korea',
  desc: 'Plain guides for creators visiting Seoul: how to time a clinic visit around a concert or festival trip, how to disclose sponsored treatment, and what Korean law allows.',
  h1: 'Seoul for Creators',
  lead: 'Many creators come to Seoul for a concert, a festival or a shoot, and add a clinic visit to the same trip. These guides cover the parts that are easy to get wrong: timing, disclosure and the rules.',
  secNew: 'Creator guides',
  secPlan: 'Planning the trip',
  empty: 'New creator guides are published every week.',
  ctaH: 'Want Seoul to be your next series?',
  ctaP: 'K-LONGEVITY Model Casting is open to creators. Selected models receive a sponsored programme and a contracted fee.',
  cta: 'See Model Casting',
  nav: 'Creator Guides',
  mH: 'Seoul for creators',
  mP: 'Coming for a concert, a festival or a shoot? Plan the clinic around the trip, not the other way round.',
  b1: ['Time it around your trip', 'Some treatments leave redness or swelling for days. Put the consultation at the start of your stay, and ask the doctor how long you need before you are on camera or in a crowd.', 'Open the visit planner'],
  b2: ['Creator guides', 'How to disclose sponsored treatment, what Korean clinics may and may not advertise, and what a written offer should contain.', 'Read the guides'],
  b3: ['Know the neighbourhood', 'Partner clinics are concentrated in Gangnam. See where they are, with the main hotels nearby, before you book where to stay.', 'Open the Seoul map'],
}

const ko: CreatorCopy = {
  title: 'Seoul for Creators | 협찬 시술과 K-컬처 여행을 위한 크리에이터 가이드',
  desc: '서울을 찾는 크리에이터를 위한 가이드: 콘서트·페스티벌 여행과 병원 방문 시기 맞추기, 협찬 시술 표시 방법, 한국 법이 허용하는 범위.',
  h1: 'Seoul for Creators',
  lead: '많은 크리에이터가 콘서트, 페스티벌, 촬영 때문에 서울에 오고 같은 일정에 병원 방문을 넣습니다. 틀리기 쉬운 세 가지, 시기와 표시와 규정을 다룹니다.',
  secNew: '크리에이터 가이드',
  secPlan: '여행 준비',
  empty: '크리에이터 가이드는 매주 새로 올라옵니다.',
  ctaH: '다음 시리즈를 서울에서 만들고 싶다면',
  ctaP: '케이롱제비티 모델 선발은 크리에이터에게 열려 있습니다. 선발된 모델은 후원 프로그램과 계약으로 정한 모델비를 받습니다.',
  cta: '모델 선발 보기',
  nav: '크리에이터 가이드',
  mH: '크리에이터를 위한 서울',
  mP: '콘서트, 페스티벌, 촬영 때문에 오시나요? 병원 일정을 여행에 맞추세요. 반대로 하지 마세요.',
  b1: ['여행 일정에 맞추기', '일부 시술은 며칠간 붉은기나 붓기가 남습니다. 상담은 체류 초반에 넣고, 카메라 앞이나 사람 많은 곳에 서기까지 얼마나 필요한지 의사에게 물어보세요.', '방문 일정 계산기 열기'],
  b2: ['크리에이터 가이드', '협찬 시술을 표시하는 방법, 한국 병원이 광고할 수 있는 것과 없는 것, 서면 제안서에 들어가야 할 내용.', '가이드 읽기'],
  b3: ['동네 파악하기', '제휴 병원은 강남에 모여 있습니다. 숙소를 정하기 전에 병원 위치와 주변 주요 호텔을 확인하세요.', '서울 지도 열기'],
}

const ja: CreatorCopy = {
  title: 'Seoul for Creators | 協賛施術とK-カルチャー旅行のためのクリエイターガイド',
  desc: 'ソウルを訪れるクリエイター向けガイド：コンサートやフェスの旅行とクリニック訪問の時期の合わせ方、協賛施術の表示方法、韓国の法律で認められる範囲。',
  h1: 'Seoul for Creators',
  lead: '多くのクリエイターがコンサート、フェス、撮影のためにソウルを訪れ、同じ旅程にクリニック訪問を組み込みます。間違えやすい三つ、時期・表示・ルールを解説します。',
  secNew: 'クリエイターガイド',
  secPlan: '旅行の準備',
  empty: 'クリエイターガイドは毎週更新されます。',
  ctaH: '次のシリーズをソウルで作りませんか',
  ctaP: 'K-LONGEVITYモデルキャスティングはクリエイターに開かれています。選ばれたモデルは協賛プログラムと契約で定めたモデル料を受け取ります。',
  cta: 'モデルキャスティングを見る',
  nav: 'クリエイターガイド',
  mH: 'クリエイターのためのソウル',
  mP: 'コンサート、フェス、撮影で来られますか？クリニックの予定を旅行に合わせましょう。その逆ではなく。',
  b1: ['旅程に合わせる', '施術によっては数日間、赤みや腫れが残ります。カウンセリングは滞在の初めに入れ、カメラの前や人混みに出られるまでの期間を医師に確認してください。', '訪問日程プランナーを開く'],
  b2: ['クリエイターガイド', '協賛施術の表示方法、韓国のクリニックが広告できること・できないこと、書面のオファーに含めるべき内容。', 'ガイドを読む'],
  b3: ['エリアを知る', '提携クリニックは江南に集まっています。宿泊先を決める前に、クリニックの場所と周辺の主なホテルを確認してください。', 'ソウルマップを開く'],
}

const zh: CreatorCopy = {
  title: 'Seoul for Creators｜赞助项目与韩流之旅的创作者指南',
  desc: '写给来首尔的创作者：如何把诊所行程安排在演唱会或音乐节行程之中、如何标注赞助项目，以及韩国法律允许的范围。',
  h1: 'Seoul for Creators',
  lead: '很多创作者因为演唱会、音乐节或拍摄来到首尔，并在同一趟行程中安排诊所。这些指南讲的是最容易出错的三件事：时间、标注和规定。',
  secNew: '创作者指南',
  secPlan: '行程准备',
  empty: '创作者指南每周更新。',
  ctaH: '想把首尔做成你的下一个系列吗？',
  ctaP: 'K-LONGEVITY 模特甄选面向创作者开放。入选模特可获得赞助项目和合同约定的模特费。',
  cta: '查看模特甄选',
  nav: '创作者指南',
  mH: '写给创作者的首尔',
  mP: '为演唱会、音乐节或拍摄而来？请让诊所行程配合旅行，而不是反过来。',
  b1: ['配合你的行程', '有些项目会留下数天的泛红或肿胀。请把面诊安排在行程开始时，并向医生确认需要多久才能出镜或进入人群。', '打开行程规划器'],
  b2: ['创作者指南', '如何标注赞助项目、韩国诊所可以和不可以宣传什么，以及书面邀约应包含哪些内容。', '阅读指南'],
  b3: ['了解所在区域', '合作诊所集中在江南。在决定住处之前，先看看诊所位置和周边主要酒店。', '打开首尔地图'],
}

const vi: CreatorCopy = {
  title: 'Seoul for Creators | Hướng dẫn cho nhà sáng tạo về điều trị được tài trợ và chuyến đi K-culture',
  desc: 'Hướng dẫn cho nhà sáng tạo đến Seoul: sắp xếp lịch phòng khám quanh chuyến đi xem concert hay lễ hội, cách ghi rõ nội dung được tài trợ và những gì luật Hàn Quốc cho phép.',
  h1: 'Seoul for Creators',
  lead: 'Nhiều nhà sáng tạo đến Seoul vì concert, lễ hội hoặc buổi quay và kết hợp ghé phòng khám trong cùng chuyến đi. Các hướng dẫn này nói về ba điều dễ sai: thời điểm, cách ghi tài trợ và quy định.',
  secNew: 'Hướng dẫn cho nhà sáng tạo',
  secPlan: 'Chuẩn bị chuyến đi',
  empty: 'Hướng dẫn mới được đăng hằng tuần.',
  ctaH: 'Muốn Seoul là series tiếp theo của bạn?',
  ctaP: 'Tuyển chọn Người mẫu K-LONGEVITY mở cho các nhà sáng tạo. Người mẫu được chọn nhận chương trình được tài trợ và phí theo hợp đồng.',
  cta: 'Xem Tuyển chọn Người mẫu',
  nav: 'Hướng dẫn cho nhà sáng tạo',
  mH: 'Seoul dành cho nhà sáng tạo',
  mP: 'Bạn đến vì concert, lễ hội hay buổi quay? Hãy xếp lịch phòng khám theo chuyến đi, đừng làm ngược lại.',
  b1: ['Xếp theo lịch trình của bạn', 'Một số liệu trình để lại đỏ hoặc sưng trong vài ngày. Hãy đặt buổi tư vấn vào đầu chuyến đi và hỏi bác sĩ cần bao lâu trước khi bạn lên hình hoặc vào chỗ đông người.', 'Mở công cụ lập lịch'],
  b2: ['Hướng dẫn cho nhà sáng tạo', 'Cách ghi rõ điều trị được tài trợ, phòng khám Hàn Quốc được và không được quảng cáo gì, và thư đề nghị bằng văn bản cần có những gì.', 'Đọc hướng dẫn'],
  b3: ['Nắm rõ khu vực', 'Các phòng khám đối tác tập trung ở Gangnam. Hãy xem vị trí và các khách sạn chính gần đó trước khi đặt chỗ ở.', 'Mở bản đồ Seoul'],
}

const th: CreatorCopy = {
  title: 'Seoul for Creators | คู่มือครีเอเตอร์สำหรับหัตถการที่มีผู้สนับสนุนและทริป K-culture',
  desc: 'คู่มือสำหรับครีเอเตอร์ที่มาโซล: การจัดเวลานัดคลินิกให้เข้ากับทริปคอนเสิร์ตหรือเทศกาล วิธีระบุว่าได้รับการสนับสนุน และสิ่งที่กฎหมายเกาหลีอนุญาต',
  h1: 'Seoul for Creators',
  lead: 'ครีเอเตอร์จำนวนมากมาโซลเพื่อคอนเสิร์ต เทศกาล หรือการถ่ายทำ และแวะคลินิกในทริปเดียวกัน คู่มือเหล่านี้พูดถึงสามเรื่องที่พลาดง่าย: จังหวะเวลา การระบุการสนับสนุน และกฎระเบียบ',
  secNew: 'คู่มือครีเอเตอร์',
  secPlan: 'เตรียมตัวเดินทาง',
  empty: 'คู่มือครีเอเตอร์ใหม่เผยแพร่ทุกสัปดาห์',
  ctaH: 'อยากให้โซลเป็นซีรีส์ถัดไปของคุณไหม?',
  ctaP: 'K-LONGEVITY Model Casting เปิดรับครีเอเตอร์ โมเดลผู้ได้รับเลือกจะได้รับโปรแกรมที่มีผู้สนับสนุนและค่าตัวตามสัญญา',
  cta: 'ดู Model Casting',
  nav: 'คู่มือครีเอเตอร์',
  mH: 'โซลสำหรับครีเอเตอร์',
  mP: 'มาเพื่อคอนเสิร์ต เทศกาล หรือถ่ายทำ? จัดนัดคลินิกให้เข้ากับทริป ไม่ใช่กลับกัน',
  b1: ['จัดให้เข้ากับทริป', 'หัตถการบางอย่างทำให้มีรอยแดงหรือบวมหลายวัน ควรนัดปรึกษาช่วงต้นของการเดินทาง และถามแพทย์ว่าต้องใช้เวลานานเท่าไรก่อนออกกล้องหรือเข้าไปในที่คนเยอะ', 'เปิดตัวช่วยวางแผน'],
  b2: ['คู่มือครีเอเตอร์', 'วิธีระบุหัตถการที่ได้รับการสนับสนุน สิ่งที่คลินิกเกาหลีโฆษณาได้และไม่ได้ และสิ่งที่ข้อเสนอเป็นลายลักษณ์อักษรควรมี', 'อ่านคู่มือ'],
  b3: ['รู้จักย่าน', 'คลินิกพันธมิตรกระจุกตัวอยู่ในย่านกังนัม ดูตำแหน่งและโรงแรมหลักใกล้เคียงก่อนจองที่พัก', 'เปิดแผนที่โซล'],
}

const mn: CreatorCopy = {
  title: 'Seoul for Creators | Ивээн тэтгэлэгтэй эмчилгээ, K-culture аяллын гарын авлага',
  desc: 'Сөүлд ирэх контент бүтээгчдэд зориулсан гарын авлага: тоглолт, наадмын аялалтай эмнэлгийн цагийг хэрхэн тааруулах, ивээн тэтгэлгийг хэрхэн тэмдэглэх, Солонгосын хууль юуг зөвшөөрдөг.',
  h1: 'Seoul for Creators',
  lead: 'Олон контент бүтээгч тоглолт, наадам, зураг авалтын улмаас Сөүлд ирж, нэг аялалдаа эмнэлгийн үзлэгийг багтаадаг. Эдгээр гарын авлага алдахад амархан гурван зүйлийг тайлбарлана: цаг хугацаа, тэмдэглэгээ, дүрэм.',
  secNew: 'Контент бүтээгчийн гарын авлага',
  secPlan: 'Аяллын бэлтгэл',
  empty: 'Шинэ гарын авлага долоо хоног бүр нийтлэгдэнэ.',
  ctaH: 'Дараагийн цувралаа Сөүлд хийх үү?',
  ctaP: 'K-LONGEVITY Model Casting контент бүтээгчдэд нээлттэй. Сонгогдсон загвар өмсөгчид ивээн тэтгэлэгтэй хөтөлбөр, гэрээний хөлс авна.',
  cta: 'Model Casting үзэх',
  nav: 'Бүтээгчийн гарын авлага',
  mH: 'Контент бүтээгчдэд зориулсан Сөүл',
  mP: 'Тоглолт, наадам, зураг авалтаар ирж байна уу? Эмнэлгийн цагаа аялалдаа тааруулаарай, эсрэгээр нь биш.',
  b1: ['Аялалдаа тааруулах', 'Зарим ажилбарын дараа хэдэн өдөр улайлт, хаван үлддэг. Зөвлөгөөг аяллын эхэнд товлож, камерын өмнө эсвэл олны дунд гарах хүртэл хэр хугацаа хэрэгтэйг эмчээс асуугаарай.', 'Аяллын төлөвлөгч нээх'],
  b2: ['Бүтээгчийн гарын авлага', 'Ивээн тэтгэлэгтэй эмчилгээг хэрхэн тэмдэглэх, Солонгосын эмнэлэг юуг сурталчилж болох, болохгүй, бичгэн саналд юу байх ёстой.', 'Гарын авлага унших'],
  b3: ['Орчноо мэдэх', 'Түнш эмнэлгүүд Каннам дүүрэгт төвлөрсөн. Байраа захиалахаас өмнө эмнэлгийн байршил, ойролцоох гол зочид буудлыг хараарай.', 'Сөүлийн газрын зураг нээх'],
}

const ar: CreatorCopy = {
  title: 'Seoul for Creators | أدلة لصنّاع المحتوى حول العلاج برعاية ورحلات الثقافة الكورية',
  desc: 'أدلة لصنّاع المحتوى القادمين إلى سيول: كيف توفّق بين موعد العيادة ورحلة حفل أو مهرجان، وكيف توضّح أن العلاج برعاية، وما الذي يسمح به القانون الكوري.',
  h1: 'Seoul for Creators',
  lead: 'يأتي كثير من صنّاع المحتوى إلى سيول من أجل حفل أو مهرجان أو تصوير، ويضيفون زيارة عيادة في الرحلة نفسها. تتناول هذه الأدلة ثلاثة أمور يسهل الخطأ فيها: التوقيت والإفصاح والقواعد.',
  secNew: 'أدلة صنّاع المحتوى',
  secPlan: 'التحضير للرحلة',
  empty: 'تُنشر أدلة جديدة كل أسبوع.',
  ctaH: 'هل تريد أن تكون سيول سلسلتك القادمة؟',
  ctaP: 'اختيار عارضي K-LONGEVITY مفتوح لصنّاع المحتوى. يحصل المختارون على برنامج برعاية وأجر محدد في العقد.',
  cta: 'عرض اختيار العارضين',
  nav: 'أدلة صنّاع المحتوى',
  mH: 'سيول لصنّاع المحتوى',
  mP: 'قادم من أجل حفل أو مهرجان أو تصوير؟ اجعل موعد العيادة يناسب رحلتك، لا العكس.',
  b1: ['وفّق بينه وبين رحلتك', 'بعض الإجراءات تترك احمرارًا أو تورمًا لأيام. اجعل الاستشارة في بداية إقامتك، واسأل الطبيب كم تحتاج قبل الظهور أمام الكاميرا أو بين الحشود.', 'افتح مخطِّط الزيارة'],
  b2: ['أدلة صنّاع المحتوى', 'كيف توضّح أن العلاج برعاية، وما الذي يجوز للعيادات الكورية الإعلان عنه وما لا يجوز، وما الذي يجب أن يتضمنه العرض المكتوب.', 'اقرأ الأدلة'],
  b3: ['تعرّف على المنطقة', 'تتركز العيادات الشريكة في غانغنام. اطّلع على مواقعها والفنادق الرئيسية القريبة قبل أن تحجز مكان إقامتك.', 'افتح خريطة سيول'],
}

const COPY: Record<Lang, CreatorCopy> = { en, ko, ja, zh, mn, vi, ar, th }
export const creatorCopy = (l: Lang): CreatorCopy => COPY[l] || en
