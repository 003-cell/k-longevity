// K-LONGEVITY Crew (파트너 모집) 페이지 문구.
// 원칙
// - 수수료율·수익 금액·환자 수를 약속하지 않습니다. 조건은 서면 계약으로만 정합니다.
// - 환자 상담·병원 연결·계약은 등록 유치사업자인 IDEAFIRST 가 수행한다고 명시합니다.
// - 번역이 있는 언어만 해당 언어 주소(/ko/partners 등)가 생기고, 나머지는 영어(/partners)로 연결됩니다(2026-12-31 부터 8개 언어 모두 있음).
import type { Lang } from './i18n'

export type PartnerCopy = {
  title: string
  desc: string
  kicker: string
  h1: string
  lead: string
  whoH: string
  who: [string, string][]
  doH: string
  doL: string[]
  weH: string
  weL: string[]
  stepH: string
  steps: string[]
  ruleH: string
  rules: string[]
  formH: string
  formP: string
  fName: string
  fEmail: string
  fCountry: string
  fType: string
  types: string[]
  fChannel: string
  fChannelPh: string
  fMarket: string
  fMsg: string
  agree: string
  submit: string
  ok: string
  fail: string
  nav: string
}

/** 폼의 유형 값(서버 저장용, 언어와 무관) — types 배열과 같은 순서 */
export const PARTNER_TYPES = ['creator', 'agency', 'travel', 'interpreter', 'clinic', 'community', 'other'] as const

export const PARTNER_LANGS: Lang[] = ['en', 'ko', 'zh', 'ja', 'vi', 'mn', 'ar', 'th']
// 원어민 검수를 거치지 않은 AI 번역(2026-12-31 추가). 페이지 상단에 "영어 원문이 우선" 안내를 붙입니다.
export const PARTNER_AI_LANGS: Lang[] = ['mn', 'ar', 'th']
export const hasPartnerTr = (l: Lang) => PARTNER_LANGS.includes(l)

const en: PartnerCopy = {
  title: 'K-LONGEVITY Crew | Partner with a registered Korea medical travel agency',
  desc: 'Apply to join the K-LONGEVITY Crew: creators, agencies, travel companies, interpreters and overseas clinics who introduce people to care in Korea through a registered agency in Seoul.',
  kicker: 'K-LONGEVITY CREW',
  h1: 'Introduce Korea’s clinics. We handle the rest.',
  lead: 'Your audience already asks you about Korean dermatology, plastic surgery and longevity care. The K-LONGEVITY Crew gives you one registered partner in Seoul that answers them: clinic matching, interpretation, scheduling and aftercare follow-up.',
  whoH: 'Who we are looking for',
  who: [
    ['Creators & influencers', 'Beauty, wellness, travel or Korea-focused channels in any language.'],
    ['Medical travel agencies', 'Agencies outside Korea that need a licensed counterpart in Seoul.'],
    ['Travel companies & guides', 'Tour operators, land agencies and guides with guests who ask about clinics.'],
    ['Interpreters & coordinators', 'People in Korea who already help international visitors.'],
    ['Overseas clinics & salons', 'Clinics that send patients to Korea and manage them again at home.'],
    ['Community leaders', 'Student, expat and online community organisers.'],
  ],
  doH: 'What you do',
  doL: [
    'Share accurate information about treatment in Korea with your audience.',
    'Pass enquiries to the K-LONGEVITY coordination team through your own link or contact.',
    'Stay in touch with the people you introduced, before and after their trip.',
  ],
  weH: 'What K-LONGEVITY does',
  weL: [
    'Consultation, clinic matching and written estimates from licensed Korean clinics.',
    'Interpretation, scheduling, airport and stay support, and follow-up after return.',
    'Training on Korean medical advertising rules, so your content stays within them.',
    'A named contact in Seoul and a record of every enquiry you pass on.',
  ],
  stepH: 'How it works',
  steps: ['Apply with the form below.', 'A 20-minute video call to check fit.', 'A written agreement that sets your role and terms.', 'Onboarding and your first introduction.'],
  ruleH: 'Read before you apply',
  rules: [
    'Patient consultation, clinic referral and contracts with clinics are carried out by IDEAFIRST Co., Ltd., a Foreign Patient Attraction Agency registered with the Seoul Metropolitan Government (No. {no}).',
    'Roles and compensation are set only in a written agreement, in line with Korean law and the law of your country. This page does not promise any income.',
    'Crew members do not give medical advice, promise results, or publish before-and-after photos or patient testimonials.',
    'Paid or sponsored content must be labelled as such under the rules of your platform and country.',
  ],
  formH: 'Apply to join the Crew',
  formP: 'We reply within 2 business days (Seoul time).',
  fName: 'Name',
  fEmail: 'Email',
  fCountry: 'Country / city',
  fType: 'I am a…',
  types: ['Creator / influencer', 'Medical travel agency', 'Travel company / guide', 'Interpreter / coordinator', 'Overseas clinic / salon', 'Community organiser', 'Other'],
  fChannel: 'Channel or website',
  fChannelPh: 'Link to your main channel, site or profile',
  fMarket: 'Countries and languages you reach',
  fMsg: 'Tell us briefly how you would like to work together',
  agree: 'I agree that K-LONGEVITY may contact me about this application.',
  submit: 'Send application',
  ok: 'Thank you. Your application has been received. We will reply within 2 business days.',
  fail: 'Sorry, the application could not be sent. Please email us at {email}.',
  nav: 'Crew · Partners',
}

const ko: PartnerCopy = {
  title: '케이롱제비티 크루 모집 | 등록 외국인환자 유치사업자와 함께하는 파트너',
  desc: '케이롱제비티 크루 지원 안내. 크리에이터, 해외 에이전시, 여행사, 통역 코디네이터, 해외 클리닉이 서울의 등록 유치사업자와 함께 한국 의료를 소개합니다.',
  kicker: 'K-LONGEVITY CREW',
  h1: '한국의 병원을 소개해 주세요. 나머지는 저희가 합니다.',
  lead: '당신의 팔로워와 고객은 이미 한국 피부과, 성형외과, 롱제비티 케어를 묻고 있습니다. 케이롱제비티 크루는 그 질문에 답할 서울의 등록 파트너 한 곳을 드립니다. 병원 매칭, 통역, 일정, 귀국 후 관리까지 맡습니다.',
  whoH: '이런 분을 찾습니다',
  who: [
    ['크리에이터 · 인플루언서', '뷰티, 웰니스, 여행, 한국 관련 채널. 언어는 무관합니다.'],
    ['해외 의료관광 에이전시', '서울에 등록된 상대 기관이 필요한 해외 에이전시.'],
    ['여행사 · 랜드사 · 가이드', '병원을 묻는 고객이 있는 여행 사업자.'],
    ['통역 · 코디네이터', '한국에서 이미 외국인 방문객을 돕고 있는 분.'],
    ['해외 클리닉 · 살롱', '환자를 한국에 보내고 귀국 후 다시 관리하는 클리닉.'],
    ['커뮤니티 운영자', '유학생, 교민, 온라인 커뮤니티 운영자.'],
  ],
  doH: '크루가 하는 일',
  doL: ['한국 의료에 대한 정확한 정보를 자신의 채널에서 전합니다.', '문의를 자신의 링크나 연락처로 케이롱제비티 상담팀에 전달합니다.', '소개한 분과 방문 전후로 계속 연락합니다.'],
  weH: '케이롱제비티가 하는 일',
  weL: ['상담, 병원 매칭, 병원이 발행하는 서면 견적.', '통역, 일정, 공항·숙소 지원, 귀국 후 확인.', '한국 의료광고 규정 교육. 콘텐츠가 규정 안에 머물도록 돕습니다.', '서울의 전담 담당자와, 전달한 문의의 기록.'],
  stepH: '진행 순서',
  steps: ['아래 양식으로 지원합니다.', '20분 화상 미팅으로 서로 확인합니다.', '역할과 조건을 서면 계약으로 정합니다.', '교육 후 첫 소개를 시작합니다.'],
  ruleH: '지원 전에 읽어 주세요',
  rules: [
    '환자 상담, 병원 소개, 병원과의 계약은 서울특별시 등록 외국인환자 유치사업자인 (주)아이디어퍼스트(등록번호 {no})가 수행합니다.',
    '역할과 보상은 한국 법령과 거주 국가의 법령에 맞춰 서면 계약으로만 정합니다. 이 페이지는 어떤 수익도 약속하지 않습니다.',
    '크루는 의료 상담을 하지 않고, 결과를 약속하지 않으며, 시술 전후 사진이나 환자 후기를 게시하지 않습니다.',
    '대가를 받은 콘텐츠는 해당 플랫폼과 국가의 규정에 따라 광고임을 표시합니다.',
  ],
  formH: '크루 지원하기',
  formP: '영업일 2일 안에 답변드립니다(서울 시간).',
  fName: '이름',
  fEmail: '이메일',
  fCountry: '국가 / 도시',
  fType: '유형',
  types: ['크리에이터 / 인플루언서', '해외 의료관광 에이전시', '여행사 / 가이드', '통역 / 코디네이터', '해외 클리닉 / 살롱', '커뮤니티 운영자', '기타'],
  fChannel: '채널 또는 웹사이트',
  fChannelPh: '대표 채널, 사이트, 프로필 주소',
  fMarket: '주로 닿는 국가와 언어',
  fMsg: '어떻게 함께하고 싶은지 간단히 적어 주세요',
  agree: '이 지원과 관련해 케이롱제비티가 연락하는 것에 동의합니다.',
  submit: '지원서 보내기',
  ok: '감사합니다. 지원서가 접수되었습니다. 영업일 2일 안에 답변드립니다.',
  fail: '전송하지 못했습니다. {email} 로 메일을 보내 주세요.',
  nav: '크루 · 파트너',
}

const zh: PartnerCopy = {
  title: 'K-LONGEVITY Crew 招募 | 与首尔注册的外国患者招揽机构合作',
  desc: '申请加入 K-LONGEVITY Crew：博主、海外机构、旅行社、翻译协调员和海外诊所，通过首尔的注册机构介绍韩国医疗。',
  kicker: 'K-LONGEVITY CREW',
  h1: '您来介绍韩国的医院，其余交给我们。',
  lead: '您的粉丝和客户已经在询问韩国皮肤科、整形外科和抗衰老护理。K-LONGEVITY Crew 为您提供一家在首尔注册的合作方来回答这些问题：医院匹配、翻译、行程安排和回国后的跟进。',
  whoH: '我们在寻找',
  who: [
    ['博主与达人', '美容、健康、旅行或韩国相关频道，语言不限。'],
    ['海外医疗旅游机构', '需要首尔持牌合作方的海外机构。'],
    ['旅行社与导游', '客人会咨询医院的旅游从业者。'],
    ['翻译与协调员', '已在韩国帮助外国访客的人士。'],
    ['海外诊所与美容院', '把患者送到韩国、回国后继续管理的诊所。'],
    ['社群负责人', '留学生、侨民和线上社群的组织者。'],
  ],
  doH: '您做什么',
  doL: ['向您的受众分享关于韩国医疗的准确信息。', '通过您的专属链接或联系方式，把咨询转给 K-LONGEVITY 协调团队。', '在出行前后与您介绍的人保持联系。'],
  weH: 'K-LONGEVITY 做什么',
  weL: ['咨询、医院匹配，以及由韩国持牌医院出具的书面报价。', '翻译、行程、机场与住宿支持，以及回国后的跟进。', '韩国医疗广告规定培训，帮助您的内容合规。', '首尔的专属联系人，以及您转介咨询的记录。'],
  stepH: '合作流程',
  steps: ['通过下方表格申请。', '20 分钟视频沟通，确认是否合适。', '签署书面协议，明确角色与条件。', '培训后开始第一次介绍。'],
  ruleH: '申请前请阅读',
  rules: [
    '患者咨询、医院介绍以及与医院的合同，由在首尔特别市注册的外国患者招揽机构 IDEAFIRST Co., Ltd.（注册号 {no}）执行。',
    '角色与报酬仅通过书面协议确定，并符合韩国法律和您所在国家的法律。本页面不承诺任何收入。',
    'Crew 成员不提供医疗建议，不承诺效果，不发布术前术后对比照片或患者评价。',
    '有偿或赞助内容须按所在平台和国家的规定标明。',
  ],
  formH: '申请加入 Crew',
  formP: '我们将在 2 个工作日内回复（首尔时间）。',
  fName: '姓名',
  fEmail: '邮箱',
  fCountry: '国家 / 城市',
  fType: '我是…',
  types: ['博主 / 达人', '海外医疗旅游机构', '旅行社 / 导游', '翻译 / 协调员', '海外诊所 / 美容院', '社群负责人', '其他'],
  fChannel: '频道或网站',
  fChannelPh: '主要频道、网站或主页链接',
  fMarket: '您覆盖的国家和语言',
  fMsg: '请简单说明您希望如何合作',
  agree: '我同意 K-LONGEVITY 就本申请与我联系。',
  submit: '提交申请',
  ok: '谢谢。我们已收到您的申请，将在 2 个工作日内回复。',
  fail: '抱歉，申请未能发送。请发邮件至 {email}。',
  nav: 'Crew · 合作伙伴',
}

const ja: PartnerCopy = {
  title: 'K-LONGEVITY クルー募集 | ソウル登録の外国人患者誘致機関と組むパートナー',
  desc: 'K-LONGEVITY クルーへの応募案内。クリエイター、海外エージェンシー、旅行会社、通訳コーディネーター、海外クリニックが、ソウルの登録機関を通じて韓国の医療を紹介します。',
  kicker: 'K-LONGEVITY CREW',
  h1: '韓国のクリニックを紹介してください。あとは私たちが担います。',
  lead: 'あなたのフォロワーやお客様は、すでに韓国の皮膚科、美容外科、ロンジェビティケアについて尋ねています。K-LONGEVITY クルーは、その質問に答えるソウルの登録パートナーを一つ用意します。クリニックのマッチング、通訳、日程調整、帰国後のフォローまで行います。',
  whoH: '募集している方',
  who: [
    ['クリエイター・インフルエンサー', '美容、ウェルネス、旅行、韓国関連のチャンネル。言語は問いません。'],
    ['海外の医療ツーリズム会社', 'ソウルに登録された提携先を必要とする海外エージェンシー。'],
    ['旅行会社・ガイド', 'お客様からクリニックについて聞かれる旅行事業者。'],
    ['通訳・コーディネーター', '韓国ですでに海外からの訪問者を支援している方。'],
    ['海外のクリニック・サロン', '患者を韓国に送り、帰国後に再びケアするクリニック。'],
    ['コミュニティ運営者', '留学生、在外コミュニティ、オンラインコミュニティの運営者。'],
  ],
  doH: 'クルーの役割',
  doL: ['韓国の医療について正確な情報を自分のチャンネルで伝える。', '問い合わせを自分のリンクや連絡先から K-LONGEVITY の相談チームへつなぐ。', '紹介した方と渡航の前後に連絡を保つ。'],
  weH: 'K-LONGEVITY の役割',
  weL: ['相談、クリニックのマッチング、韓国の認可クリニックによる書面見積り。', '通訳、日程、空港・宿泊のサポート、帰国後のフォロー。', '韓国の医療広告ルールの研修。コンテンツがルール内に収まるよう支援します。', 'ソウルの専任担当者と、つないだ問い合わせの記録。'],
  stepH: '進め方',
  steps: ['下のフォームから応募します。', '20分のビデオ通話で相互に確認します。', '役割と条件を書面契約で定めます。', '研修のあと、最初の紹介を始めます。'],
  ruleH: '応募前にお読みください',
  rules: [
    '患者相談、クリニックの紹介、クリニックとの契約は、ソウル特別市に登録された外国人患者誘致機関 IDEAFIRST Co., Ltd.（登録番号 {no}）が行います。',
    '役割と報酬は、韓国の法令とお住まいの国の法令に沿って、書面契約でのみ定めます。このページは収入を約束するものではありません。',
    'クルーは医療上の助言を行わず、結果を約束せず、施術前後の写真や患者の体験談を掲載しません。',
    '対価を受けたコンテンツは、各プラットフォームと国のルールに従って広告である旨を表示します。',
  ],
  formH: 'クルーに応募する',
  formP: '2営業日以内に返信します（ソウル時間）。',
  fName: 'お名前',
  fEmail: 'メールアドレス',
  fCountry: '国 / 都市',
  fType: '種別',
  types: ['クリエイター / インフルエンサー', '海外の医療ツーリズム会社', '旅行会社 / ガイド', '通訳 / コーディネーター', '海外のクリニック / サロン', 'コミュニティ運営者', 'その他'],
  fChannel: 'チャンネルまたはウェブサイト',
  fChannelPh: '主なチャンネル、サイト、プロフィールのURL',
  fMarket: '届いている国と言語',
  fMsg: 'どのように協力したいかを簡単にお書きください',
  agree: 'この応募について K-LONGEVITY から連絡を受けることに同意します。',
  submit: '応募を送信',
  ok: 'ありがとうございます。応募を受け付けました。2営業日以内に返信します。',
  fail: '送信できませんでした。{email} までメールでご連絡ください。',
  nav: 'クルー · パートナー',
}

const vi: PartnerCopy = {
  title: 'Tuyển K-LONGEVITY Crew | Hợp tác với đơn vị thu hút bệnh nhân nước ngoài đã đăng ký tại Seoul',
  desc: 'Đăng ký tham gia K-LONGEVITY Crew: nhà sáng tạo nội dung, công ty du lịch y tế, công ty lữ hành, phiên dịch viên và phòng khám ở nước ngoài giới thiệu dịch vụ y tế Hàn Quốc qua một đơn vị đã đăng ký tại Seoul.',
  kicker: 'K-LONGEVITY CREW',
  h1: 'Bạn giới thiệu phòng khám Hàn Quốc. Phần còn lại để chúng tôi lo.',
  lead: 'Người theo dõi và khách hàng của bạn đã hỏi về da liễu, phẫu thuật thẩm mỹ và chăm sóc trường thọ tại Hàn Quốc. K-LONGEVITY Crew mang đến cho bạn một đối tác đã đăng ký tại Seoul để trả lời họ: chọn phòng khám, phiên dịch, sắp xếp lịch và theo dõi sau khi về nước.',
  whoH: 'Chúng tôi tìm kiếm',
  who: [
    ['Nhà sáng tạo nội dung', 'Kênh về làm đẹp, sức khỏe, du lịch hoặc Hàn Quốc, bằng bất kỳ ngôn ngữ nào.'],
    ['Công ty du lịch y tế', 'Đơn vị ở nước ngoài cần một đối tác có đăng ký tại Seoul.'],
    ['Công ty lữ hành và hướng dẫn viên', 'Đơn vị có khách thường hỏi về phòng khám.'],
    ['Phiên dịch và điều phối viên', 'Người đang hỗ trợ khách quốc tế tại Hàn Quốc.'],
    ['Phòng khám và spa ở nước ngoài', 'Cơ sở gửi khách sang Hàn Quốc và tiếp tục chăm sóc khi khách về.'],
    ['Người điều hành cộng đồng', 'Cộng đồng du học sinh, kiều bào và cộng đồng trực tuyến.'],
  ],
  doH: 'Bạn làm gì',
  doL: ['Chia sẻ thông tin chính xác về điều trị tại Hàn Quốc với khán giả của bạn.', 'Chuyển yêu cầu tư vấn cho đội điều phối K-LONGEVITY qua đường dẫn hoặc liên hệ riêng của bạn.', 'Giữ liên lạc với người bạn giới thiệu, trước và sau chuyến đi.'],
  weH: 'K-LONGEVITY làm gì',
  weL: ['Tư vấn, chọn phòng khám và báo giá bằng văn bản từ phòng khám được cấp phép tại Hàn Quốc.', 'Phiên dịch, lịch trình, hỗ trợ sân bay và lưu trú, theo dõi sau khi về nước.', 'Hướng dẫn về quy định quảng cáo y tế của Hàn Quốc để nội dung của bạn đúng quy định.', 'Một đầu mối tại Seoul và hồ sơ về từng yêu cầu bạn chuyển đến.'],
  stepH: 'Quy trình',
  steps: ['Đăng ký bằng biểu mẫu bên dưới.', 'Cuộc gọi video 20 phút để tìm hiểu nhau.', 'Thỏa thuận bằng văn bản xác định vai trò và điều kiện.', 'Đào tạo và bắt đầu lượt giới thiệu đầu tiên.'],
  ruleH: 'Vui lòng đọc trước khi đăng ký',
  rules: [
    'Việc tư vấn bệnh nhân, giới thiệu phòng khám và ký hợp đồng với phòng khám do IDEAFIRST Co., Ltd. thực hiện, là đơn vị thu hút bệnh nhân nước ngoài đã đăng ký với Chính quyền Thành phố Seoul (số {no}).',
    'Vai trò và thù lao chỉ được xác định trong thỏa thuận bằng văn bản, phù hợp với pháp luật Hàn Quốc và pháp luật nước bạn. Trang này không cam kết bất kỳ khoản thu nhập nào.',
    'Thành viên Crew không tư vấn y khoa, không cam kết kết quả, không đăng ảnh trước và sau hoặc lời chứng thực của bệnh nhân.',
    'Nội dung được trả tiền hoặc tài trợ phải được ghi rõ theo quy định của nền tảng và quốc gia của bạn.',
  ],
  formH: 'Đăng ký tham gia Crew',
  formP: 'Chúng tôi trả lời trong 2 ngày làm việc (giờ Seoul).',
  fName: 'Họ tên',
  fEmail: 'Email',
  fCountry: 'Quốc gia / thành phố',
  fType: 'Tôi là…',
  types: ['Nhà sáng tạo nội dung', 'Công ty du lịch y tế', 'Công ty lữ hành / hướng dẫn viên', 'Phiên dịch / điều phối viên', 'Phòng khám / spa ở nước ngoài', 'Người điều hành cộng đồng', 'Khác'],
  fChannel: 'Kênh hoặc trang web',
  fChannelPh: 'Đường dẫn tới kênh, trang web hoặc hồ sơ chính',
  fMarket: 'Quốc gia và ngôn ngữ bạn tiếp cận',
  fMsg: 'Mô tả ngắn gọn cách bạn muốn hợp tác',
  agree: 'Tôi đồng ý để K-LONGEVITY liên hệ về đơn đăng ký này.',
  submit: 'Gửi đăng ký',
  ok: 'Cảm ơn bạn. Chúng tôi đã nhận được đăng ký và sẽ trả lời trong 2 ngày làm việc.',
  fail: 'Rất tiếc, không gửi được đăng ký. Vui lòng gửi email tới {email}.',
  nav: 'Crew · Đối tác',
}

const mn: PartnerCopy = {
  title: 'K-LONGEVITY Crew | Солонгосын бүртгэлтэй эмчилгээний аяллын байгууллагатай хамтрах',
  desc: 'K-LONGEVITY Crew-д нэгдэх хүсэлт: контент бүтээгч, агентлаг, аяллын компани, орчуулагч, гадаад дахь эмнэлгүүд Сөүлд бүртгэлтэй байгууллагаар дамжуулан Солонгосын эмчилгээг танилцуулна.',
  kicker: 'K-LONGEVITY CREW',
  h1: 'Та Солонгосын эмнэлгийг танилцуул. Үлдсэнийг нь бид хариуцна.',
  lead: 'Таны дагагчид, үйлчлүүлэгчид Солонгосын арьсны эмчилгээ, гоо сайхны мэс засал, урт наслалтын тусламж үйлчилгээний талаар аль хэдийн асууж байгаа. K-LONGEVITY Crew нь тэдэнд хариулах Сөүлд бүртгэлтэй нэг түншийг танд өгнө: эмнэлэг сонгох, орчуулга, цаг товлох, буцсаны дараах хяналт.',
  whoH: 'Бидний хайж буй хүмүүс',
  who: [
    ['Контент бүтээгч, инфлюенсер', 'Гоо сайхан, эрүүл мэнд, аялал эсвэл Солонгосын сэдэвтэй суваг. Хэл хамаарахгүй.'],
    ['Эмчилгээний аяллын агентлаг', 'Сөүлд бүртгэлтэй түнш хэрэгтэй, Солонгосоос гадуурх агентлаг.'],
    ['Аяллын компани, хөтөч', 'Зочид нь эмнэлгийн талаар асуудаг тур оператор, хөтөч.'],
    ['Орчуулагч, зохицуулагч', 'Солонгост гадаад зочдод аль хэдийн тусалж буй хүмүүс.'],
    ['Гадаад дахь эмнэлэг, салон', 'Өвчтөнөө Солонгос руу илгээж, буцаж ирэхэд нь үргэлжлүүлэн хянадаг эмнэлэг.'],
    ['Нийгэмлэгийн зохион байгуулагч', 'Оюутны, гадаадад амьдрагчдын болон онлайн нийгэмлэгийн зохион байгуулагч.'],
  ],
  doH: 'Таны хийх зүйл',
  doL: ['Солонгос дахь эмчилгээний талаар үнэн зөв мэдээллийг үзэгчидтэйгээ хуваалцана.', 'Ирсэн лавлагааг өөрийн холбоос эсвэл холбоо барих сувгаар K-LONGEVITY-ийн зохицуулах багт дамжуулна.', 'Танилцуулсан хүмүүстэйгээ аяллын өмнө болон дараа холбоотой байна.'],
  weH: 'K-LONGEVITY-ийн хийх зүйл',
  weL: ['Зөвлөгөө, эмнэлэг сонголт, Солонгосын зөвшөөрөлтэй эмнэлгээс гаргасан бичгэн үнийн санал.', 'Орчуулга, цаг товлолт, нисэх буудал болон байрны дэмжлэг, буцсаны дараах хяналт.', 'Солонгосын эмнэлгийн зар сурталчилгааны дүрмийн сургалт. Таны контент дүрмийн хүрээнд байхад тусална.', 'Сөүл дэх хариуцсан ажилтан, мөн таны дамжуулсан лавлагаа бүрийн бүртгэл.'],
  stepH: 'Хэрхэн явагдах вэ',
  steps: ['Доорх маягтаар хүсэлт илгээнэ.', 'Тохирох эсэхийг харах 20 минутын видео уулзалт.', 'Таны үүрэг, нөхцөлийг тодорхойлсон бичгэн гэрээ.', 'Сургалт, дараа нь анхны танилцуулга.'],
  ruleH: 'Хүсэлт илгээхээс өмнө уншина уу',
  rules: [
    'Өвчтөнд зөвлөгөө өгөх, эмнэлэг танилцуулах, эмнэлэгтэй гэрээ байгуулах ажлыг Сөүл хотын захиргаанд бүртгэлтэй Гадаад өвчтөн татах байгууллага болох IDEAFIRST Co., Ltd. (бүртгэлийн дугаар {no}) гүйцэтгэнэ.',
    'Үүрэг болон хөлсийг Солонгосын хууль болон таны улсын хуульд нийцүүлэн зөвхөн бичгэн гэрээгээр тогтооно. Энэ хуудас ямар ч орлого амлахгүй.',
    'Crew-ийн гишүүд эмнэлгийн зөвлөгөө өгөхгүй, үр дүн амлахгүй, эмчилгээний өмнөх ба дараах зураг болон өвчтөний сэтгэгдлийг нийтлэхгүй.',
    'Төлбөртэй эсвэл ивээн тэтгэсэн контентыг таны платформ болон улсын дүрмийн дагуу тодорхой тэмдэглэнэ.',
  ],
  formH: 'Crew-д нэгдэх хүсэлт илгээх',
  formP: 'Бид ажлын 2 өдрийн дотор хариу өгнө (Сөүлийн цагаар).',
  fName: 'Нэр',
  fEmail: 'Имэйл',
  fCountry: 'Улс / хот',
  fType: 'Би бол…',
  types: ['Контент бүтээгч / инфлюенсер', 'Эмчилгээний аяллын агентлаг', 'Аяллын компани / хөтөч', 'Орчуулагч / зохицуулагч', 'Гадаад дахь эмнэлэг / салон', 'Нийгэмлэгийн зохион байгуулагч', 'Бусад'],
  fChannel: 'Суваг эсвэл вэбсайт',
  fChannelPh: 'Үндсэн суваг, сайт эсвэл профайлын холбоос',
  fMarket: 'Таны хүрдэг улс, хэл',
  fMsg: 'Хэрхэн хамтран ажиллахыг хүсэж байгаагаа товч бичнэ үү',
  agree: 'Энэ хүсэлттэй холбоотойгоор K-LONGEVITY надтай холбогдохыг зөвшөөрч байна.',
  submit: 'Хүсэлт илгээх',
  ok: 'Баярлалаа. Таны хүсэлтийг хүлээн авлаа. Ажлын 2 өдрийн дотор хариу өгнө.',
  fail: 'Уучлаарай, хүсэлтийг илгээж чадсангүй. {email} хаягаар имэйл илгээнэ үү.',
  nav: 'Crew · Түншүүд',
}

const ar: PartnerCopy = {
  title: 'K-LONGEVITY Crew | شراكة مع جهة كورية مسجَّلة للسفر العلاجي',
  desc: 'قدّم طلبك للانضمام إلى K-LONGEVITY Crew: صنّاع محتوى ووكالات وشركات سياحة ومترجمون وعيادات خارج كوريا يعرّفون الناس بالرعاية الطبية في كوريا عبر جهة مسجَّلة في سيول.',
  kicker: 'K-LONGEVITY CREW',
  h1: 'عرِّف بعيادات كوريا، ونحن نتولى الباقي.',
  lead: 'جمهورك يسألك بالفعل عن طب الجلد والجراحة التجميلية ورعاية طول العمر في كوريا. يمنحك K-LONGEVITY Crew شريكًا واحدًا مسجَّلًا في سيول يجيب عن أسئلتهم: اختيار العيادة المناسبة، والترجمة، وتنظيم المواعيد، والمتابعة بعد العودة.',
  whoH: 'من نبحث عنهم',
  who: [
    ['صنّاع المحتوى والمؤثرون', 'قنوات الجمال أو العافية أو السفر أو المحتوى المتعلق بكوريا، بأي لغة.'],
    ['وكالات السفر العلاجي', 'وكالات خارج كوريا تحتاج إلى جهة مقابلة مسجَّلة في سيول.'],
    ['شركات السياحة والمرشدون', 'منظمو الرحلات والوكالات المحلية والمرشدون الذين يسألهم ضيوفهم عن العيادات.'],
    ['المترجمون والمنسقون', 'أشخاص في كوريا يساعدون الزوار الدوليين بالفعل.'],
    ['عيادات وصالونات خارج كوريا', 'عيادات ترسل مرضاها إلى كوريا وتتابعهم بعد عودتهم.'],
    ['قادة المجتمعات', 'منظمو مجتمعات الطلاب والمغتربين والمجتمعات الإلكترونية.'],
  ],
  doH: 'ما الذي تفعله أنت',
  doL: ['تشارك جمهورك معلومات دقيقة عن العلاج في كوريا.', 'تحوّل الاستفسارات إلى فريق التنسيق في K-LONGEVITY عبر رابطك الخاص أو جهة اتصالك.', 'تبقى على تواصل مع من عرّفتهم بنا قبل رحلتهم وبعدها.'],
  weH: 'ما الذي تفعله K-LONGEVITY',
  weL: ['الاستشارة، واختيار العيادة المناسبة، وعروض أسعار مكتوبة من عيادات كورية مرخَّصة.', 'الترجمة، وتنظيم المواعيد، ودعم المطار والإقامة، والمتابعة بعد العودة.', 'تدريب على قواعد الإعلان الطبي في كوريا حتى يبقى محتواك ضمنها.', 'جهة اتصال محددة في سيول وسجل لكل استفسار تحوّله.'],
  stepH: 'كيف تسير الأمور',
  steps: ['قدّم طلبك عبر النموذج أدناه.', 'مكالمة فيديو لمدة 20 دقيقة للتأكد من الملاءمة.', 'اتفاق مكتوب يحدد دورك والشروط.', 'تدريب تمهيدي ثم أول تعريف.'],
  ruleH: 'اقرأ قبل التقديم',
  rules: [
    'استشارة المرضى، والإحالة إلى العيادات، والتعاقد مع العيادات تتولاها شركة ⁦IDEAFIRST Co., Ltd.⁩، وهي جهة لاستقطاب المرضى الأجانب مسجَّلة لدى حكومة العاصمة سيول (رقم ⁦{no}⁩).',
    'تُحدَّد الأدوار والتعويضات في اتفاق مكتوب فقط، بما يتوافق مع القانون الكوري وقانون بلدك. هذه الصفحة لا تَعِد بأي دخل.',
    'أعضاء Crew لا يقدّمون مشورة طبية، ولا يَعِدون بنتائج، ولا ينشرون صور «قبل وبعد» أو شهادات المرضى.',
    'يجب الإفصاح بوضوح عن المحتوى المدفوع أو المموَّل وفق قواعد منصتك وبلدك.',
  ],
  formH: 'قدّم طلب الانضمام إلى Crew',
  formP: 'نرد خلال يومَي عمل (بتوقيت سيول).',
  fName: 'الاسم',
  fEmail: 'البريد الإلكتروني',
  fCountry: 'الدولة / المدينة',
  fType: 'أنا…',
  types: ['صانع محتوى / مؤثر', 'وكالة سفر علاجي', 'شركة سياحة / مرشد', 'مترجم / منسق', 'عيادة / صالون خارج كوريا', 'منظم مجتمع', 'أخرى'],
  fChannel: 'القناة أو الموقع الإلكتروني',
  fChannelPh: 'رابط قناتك الرئيسية أو موقعك أو ملفك الشخصي',
  fMarket: 'الدول واللغات التي تصل إليها',
  fMsg: 'أخبرنا باختصار كيف تود أن نعمل معًا',
  agree: 'أوافق على أن تتواصل معي K-LONGEVITY بخصوص هذا الطلب.',
  submit: 'إرسال الطلب',
  ok: 'شكرًا لك. تم استلام طلبك، وسنرد خلال يومَي عمل.',
  fail: 'عذرًا، تعذّر إرسال الطلب. يُرجى مراسلتنا على {email}.',
  nav: 'Crew · الشركاء',
}

const th: PartnerCopy = {
  title: 'K-LONGEVITY Crew | ร่วมเป็นพันธมิตรกับเอเจนซีท่องเที่ยวเชิงการแพทย์เกาหลีที่จดทะเบียนแล้ว',
  desc: 'สมัครเข้าร่วม K-LONGEVITY Crew: ครีเอเตอร์ เอเจนซี บริษัททัวร์ ล่าม และคลินิกในต่างประเทศ ที่แนะนำการรักษาในเกาหลีผ่านผู้ประกอบการที่จดทะเบียนในกรุงโซล',
  kicker: 'K-LONGEVITY CREW',
  h1: 'คุณแนะนำคลินิกเกาหลี ที่เหลือเราดูแลเอง',
  lead: 'ผู้ติดตามและลูกค้าของคุณถามเรื่องผิวหนัง ศัลยกรรมตกแต่ง และการดูแลสุขภาพเพื่ออายุยืนในเกาหลีอยู่แล้ว K-LONGEVITY Crew ให้คุณมีพันธมิตรที่จดทะเบียนในกรุงโซลหนึ่งแห่งคอยตอบคำถามเหล่านั้น ตั้งแต่การจับคู่คลินิก ล่าม การนัดหมาย ไปจนถึงการติดตามหลังกลับประเทศ',
  whoH: 'เรากำลังมองหา',
  who: [
    ['ครีเอเตอร์และอินฟลูเอนเซอร์', 'ช่องด้านความงาม สุขภาพ ท่องเที่ยว หรือเรื่องเกาหลี ภาษาใดก็ได้'],
    ['เอเจนซีท่องเที่ยวเชิงการแพทย์', 'เอเจนซีนอกเกาหลีที่ต้องการคู่ค้าที่จดทะเบียนในกรุงโซล'],
    ['บริษัททัวร์และไกด์', 'ผู้จัดทัวร์ แลนด์โอเปอเรเตอร์ และไกด์ที่ลูกค้าถามเรื่องคลินิก'],
    ['ล่ามและผู้ประสานงาน', 'ผู้ที่อยู่ในเกาหลีและช่วยเหลือผู้มาเยือนชาวต่างชาติอยู่แล้ว'],
    ['คลินิกและซาลอนในต่างประเทศ', 'คลินิกที่ส่งผู้ป่วยมาเกาหลีและดูแลต่อเมื่อกลับประเทศ'],
    ['ผู้นำชุมชน', 'ผู้ดูแลชุมชนนักศึกษา ชุมชนผู้พำนักในต่างประเทศ และชุมชนออนไลน์'],
  ],
  doH: 'สิ่งที่คุณทำ',
  doL: ['แบ่งปันข้อมูลที่ถูกต้องเกี่ยวกับการรักษาในเกาหลีให้ผู้ติดตามของคุณ', 'ส่งต่อคำถามไปยังทีมประสานงานของ K-LONGEVITY ผ่านลิงก์หรือช่องทางติดต่อของคุณเอง', 'ติดต่อกับผู้ที่คุณแนะนำอย่างต่อเนื่อง ทั้งก่อนและหลังการเดินทาง'],
  weH: 'สิ่งที่ K-LONGEVITY ทำ',
  weL: ['ให้คำปรึกษา จับคู่คลินิก และใบประเมินราคาเป็นลายลักษณ์อักษรจากคลินิกเกาหลีที่ได้รับอนุญาต', 'ล่าม การนัดหมาย การดูแลที่สนามบินและที่พัก และการติดตามหลังกลับประเทศ', 'อบรมเรื่องกฎโฆษณาทางการแพทย์ของเกาหลี เพื่อให้เนื้อหาของคุณอยู่ในกรอบของกฎ', 'ผู้ติดต่อประจำในกรุงโซล และบันทึกของทุกคำถามที่คุณส่งต่อ'],
  stepH: 'ขั้นตอน',
  steps: ['สมัครผ่านแบบฟอร์มด้านล่าง', 'วิดีโอคอล 20 นาทีเพื่อดูความเหมาะสม', 'ข้อตกลงเป็นลายลักษณ์อักษรที่กำหนดบทบาทและเงื่อนไขของคุณ', 'การอบรมเบื้องต้นและการแนะนำครั้งแรก'],
  ruleH: 'โปรดอ่านก่อนสมัคร',
  rules: [
    'การให้คำปรึกษาผู้ป่วย การแนะนำคลินิก และการทำสัญญากับคลินิก ดำเนินการโดย IDEAFIRST Co., Ltd. ซึ่งเป็นผู้ประกอบการดึงดูดผู้ป่วยต่างชาติที่จดทะเบียนกับกรุงโซล (เลขทะเบียน {no})',
    'บทบาทและค่าตอบแทนกำหนดในข้อตกลงเป็นลายลักษณ์อักษรเท่านั้น โดยสอดคล้องกับกฎหมายเกาหลีและกฎหมายของประเทศคุณ หน้านี้ไม่ได้รับรองรายได้ใด ๆ',
    'สมาชิก Crew ไม่ให้คำแนะนำทางการแพทย์ ไม่รับรองผลลัพธ์ และไม่เผยแพร่ภาพก่อนและหลังหรือคำบอกเล่าของผู้ป่วย',
    'เนื้อหาที่ได้รับค่าตอบแทนหรือการสนับสนุนต้องระบุให้ชัดเจนตามกฎของแพลตฟอร์มและประเทศของคุณ',
  ],
  formH: 'สมัครเข้าร่วม Crew',
  formP: 'เราตอบกลับภายใน 2 วันทำการ (เวลากรุงโซล)',
  fName: 'ชื่อ',
  fEmail: 'อีเมล',
  fCountry: 'ประเทศ / เมือง',
  fType: 'ฉันเป็น…',
  types: ['ครีเอเตอร์ / อินฟลูเอนเซอร์', 'เอเจนซีท่องเที่ยวเชิงการแพทย์', 'บริษัททัวร์ / ไกด์', 'ล่าม / ผู้ประสานงาน', 'คลินิก / ซาลอนในต่างประเทศ', 'ผู้ดูแลชุมชน', 'อื่น ๆ'],
  fChannel: 'ช่องหรือเว็บไซต์',
  fChannelPh: 'ลิงก์ช่องหลัก เว็บไซต์ หรือโปรไฟล์ของคุณ',
  fMarket: 'ประเทศและภาษาที่คุณเข้าถึง',
  fMsg: 'บอกเราสั้น ๆ ว่าคุณอยากร่วมงานกันอย่างไร',
  agree: 'ฉันยินยอมให้ K-LONGEVITY ติดต่อฉันเกี่ยวกับใบสมัครนี้',
  submit: 'ส่งใบสมัคร',
  ok: 'ขอบคุณ เราได้รับใบสมัครของคุณแล้ว และจะตอบกลับภายใน 2 วันทำการ',
  fail: 'ขออภัย ไม่สามารถส่งใบสมัครได้ กรุณาส่งอีเมลถึงเราที่ {email}',
  nav: 'Crew · พันธมิตร',
}

const COPY: Partial<Record<Lang, PartnerCopy>> = { en, ko, zh, ja, vi, mn, ar, th }
export const partnerCopy = (l: Lang): PartnerCopy => COPY[l] || en
