// K-LONGEVITY Model Casting (인플루언서 대상 모델 선발) 페이지 문구.
// 원칙
// - 후원 범위와 모델비는 "서면 제안서·계약"으로만 확정한다고 명시합니다. 금액·인원수는 페이지에 적지 않습니다.
// - 선발 = 시술 보장이 아닙니다. 의료진 상담에서 적합하지 않으면 시술하지 않습니다.
// - 결과 보장, 전후 비교를 증거로 쓰는 표현, 대본에 의한 후기를 요구하지 않습니다. 협찬 표기는 필수입니다.
// - 사진은 연출 이미지이며 실제 참가자·시술 결과가 아님을 페이지에 표기합니다.
import type { Lang } from './i18n'
import { MORE_COPY, MORE_EXTRA } from './models_more'

export type ModelCopy = {
  title: string
  desc: string
  kicker: string
  h1: string
  lead: string
  cta: string
  cta2: string
  chips: string[]
  offerH: string
  offerP: string
  offer: [string, string][]
  whoH: string
  whoP: string
  who: [string, string][]
  areaH: string
  areas: [string, string][]
  stepH: string
  steps: [string, string][]
  ruleH: string
  rules: string[]
  faqH: string
  faq: [string, string][]
  formH: string
  formP: string
  fName: string
  fEmail: string
  fCountry: string
  fPlatform: string
  fHandle: string
  fHandlePh: string
  fFollowers: string
  followers: string[]
  fArea: string
  areaOpts: string[]
  fMsg: string
  fMsgPh: string
  agree: string
  submit: string
  ok: string
  fail: string
  nav: string
  imgNote: string
}

export const MODEL_LANGS: Lang[] = ['en', 'ko', 'ja', 'zh', 'mn', 'vi', 'ar', 'th']
export const hasModelTr = (l: Lang) => MODEL_LANGS.includes(l)
/** 서버 저장용 값(언어 무관) — 각 언어의 followers / areaOpts 배열과 같은 순서 */
export const MODEL_FOLLOWERS = ['<10k', '10k-50k', '50k-200k', '200k-1m', '1m+'] as const
export const MODEL_AREAS = ['skin', 'aesthetic', 'longevity', 'open'] as const
export const MODEL_PLATFORMS = ['Instagram', 'TikTok', 'YouTube', 'Xiaohongshu (RED)', 'Douyin', 'Weibo', 'Bilibili', 'Facebook', 'Other'] as const

const en: ModelCopy = {
  title: 'K-LONGEVITY Model Casting | Sponsored K-Beauty & K-Medical programme in Seoul',
  desc: 'Open casting for creators and influencers. Selected K-LONGEVITY models receive a sponsored K-beauty and K-medical programme at partner clinics in Seoul, plus a contracted model fee.',
  kicker: 'K-LONGEVITY MODEL CASTING',
  h1: 'Be the face of K-Beauty. In Seoul. Fully sponsored.',
  lead: 'We are casting creators from the US, UK, Vietnam, China and beyond to experience Korea’s clinics first-hand and tell the story in their own voice. If you are selected, your programme is sponsored and your work is paid.',
  cta: 'Apply for casting',
  cta2: 'How selection works',
  chips: ['Sponsored programme', 'Contracted model fee', 'Registered agency in Seoul'],
  offerH: 'What selected models receive',
  offerP: 'Everything below is confirmed in a written offer before you book a flight.',
  offer: [
    ['100% sponsored programme', 'Your agreed programme at a partner clinic is covered for selected models. The exact scope (treatment, stay, flights) is itemised in your written offer.'],
    ['Model fee', 'You are paid for the content you agree to create. The fee and deliverables are set in a contract, not in a DM.'],
    ['Seoul concierge', 'A coordinator and interpreter in your language, scheduling, airport and stay support, and follow-up after you fly home.'],
    ['Your voice, not a script', 'We do not write your opinion. You document what actually happened, including what you did not like.'],
  ],
  whoH: 'Who we are casting',
  whoP: 'Reach matters less than trust. We look at how your audience responds to you.',
  who: [
    ['English-speaking creators', 'Beauty, skincare, wellness, travel or lifestyle channels in the US, UK, Canada, Australia.'],
    ['Vietnamese creators', 'Creators whose audience already asks about Korean skincare and clinics.'],
    ['Chinese-language creators', 'Creators on Xiaohongshu, Douyin, Bilibili or Weibo, in or outside mainland China.'],
  ],
  areaH: 'Programme tracks',
  areas: [
    ['K-Skin', 'Dermatology programmes at partner skin clinics: consultation, a plan built for your skin, and aftercare.'],
    ['K-Aesthetic', 'Aesthetic and plastic surgery consultations at partner clinics. A surgeon decides what is suitable, or that nothing is.'],
    ['K-Longevity', 'Health screening and wellness programmes: the side of Korean medicine most visitors never see.'],
  ],
  stepH: 'How selection works',
  steps: [
    ['Apply', 'Send your channel and what you would like to experience. It takes three minutes.'],
    ['Review', 'We review your content, audience and fit with a partner clinic.'],
    ['Video call', 'A 20-minute call with the K-LONGEVITY team, in your language.'],
    ['Written offer', 'Sponsorship scope, model fee and deliverables, in a contract you can take time to read.'],
    ['Seoul', 'Medical consultation first. Then your programme, your content, and aftercare.'],
  ],
  ruleH: 'The honest part',
  rules: [
    'Being selected is not a guarantee of treatment. A licensed doctor examines you first and may recommend a different plan, or no procedure at all.',
    'Every medical procedure carries risks, and results differ from person to person. We do not promise results and you should not promise them to your audience.',
    'All content must be clearly labelled as sponsored, following your platform’s rules and the advertising law where your audience lives (for example FTC rules in the US, the Advertising Law in Vietnam, and the Advertising Law in China, which restricts endorsements of medical services).',
    'Sponsorship scope and model fee exist only in a signed agreement. Nothing on this page is an offer of a specific amount.',
    'You must be 19 or older. Your application data is used only for casting and is not shared with clinics without your consent.',
    'Casting, clinic matching and contracts are handled by IDEAFIRST Co., Ltd., a Foreign Patient Attraction Agency registered with the Seoul Metropolitan Government (No. {no}).',
  ],
  faqH: 'Questions creators ask',
  faq: [
    ['Do I need a minimum follower count?', 'No fixed minimum. A small channel with an audience that trusts you can be a better fit than a large one that does not.'],
    ['Is it really free if I am selected?', 'The agreed programme is sponsored for selected models. What is and is not covered is listed line by line in your written offer, so there are no surprises.'],
    ['Can I choose my treatment?', 'You tell us what you are interested in. The doctor decides what is medically suitable after seeing you.'],
    ['Do I have to post a positive review?', 'No. We ask for honest, clearly disclosed content. We do not pay for opinions.'],
    ['What if I am not selected?', 'You can still ask for a normal consultation and a written estimate through K-LONGEVITY, with no obligation.'],
  ],
  formH: 'Apply for casting',
  formP: 'We reply to every application by email, usually within a week.',
  fName: 'Name',
  fEmail: 'Email',
  fCountry: 'Country',
  fPlatform: 'Main platform',
  fHandle: 'Channel link or handle',
  fHandlePh: 'e.g. instagram.com/yourname',
  fFollowers: 'Followers',
  followers: ['Under 10K', '10K–50K', '50K–200K', '200K–1M', 'Over 1M'],
  fArea: 'Track you are interested in',
  areaOpts: ['K-Skin (dermatology)', 'K-Aesthetic (aesthetic / plastic surgery)', 'K-Longevity (screening / wellness)', 'Open to suggestions'],
  fMsg: 'Tell us about your audience and why Korea',
  fMsgPh: 'Who follows you, what they ask you about, and when you could travel.',
  agree: 'I am 19 or older, and I agree that K-LONGEVITY may contact me about this application. I understand that selection, sponsorship and fees are confirmed only in a written agreement.',
  submit: 'Send application',
  ok: 'Application received. We will reply by email.',
  fail: 'We could not send your application. Please try again or email {email}.',
  nav: 'Model Casting',
  imgNote: 'Editorial images for illustration. They do not show programme participants or treatment results.',
}

const vi: ModelCopy = {
  title: 'Tuyển chọn Người mẫu K-LONGEVITY | Chương trình K-Beauty & K-Medical được tài trợ tại Seoul',
  desc: 'Tuyển chọn dành cho nhà sáng tạo nội dung và influencer. Người mẫu K-LONGEVITY được chọn sẽ nhận chương trình K-beauty, K-medical được tài trợ tại các phòng khám đối tác ở Seoul và phí người mẫu theo hợp đồng.',
  kicker: 'TUYỂN CHỌN NGƯỜI MẪU K-LONGEVITY',
  h1: 'Trở thành gương mặt K-Beauty. Tại Seoul. Tài trợ 100%.',
  lead: 'Chúng tôi tìm kiếm các nhà sáng tạo từ Việt Nam, Mỹ, Anh, Trung Quốc và nhiều nơi khác để trực tiếp trải nghiệm phòng khám Hàn Quốc và kể lại bằng giọng nói của chính mình. Nếu được chọn, chương trình của bạn được tài trợ và công việc của bạn được trả phí.',
  cta: 'Đăng ký tuyển chọn',
  cta2: 'Quy trình tuyển chọn',
  chips: ['Chương trình được tài trợ', 'Phí người mẫu theo hợp đồng', 'Đơn vị đã đăng ký tại Seoul'],
  offerH: 'Người mẫu được chọn nhận được gì',
  offerP: 'Mọi điều dưới đây đều được xác nhận bằng văn bản trước khi bạn đặt vé máy bay.',
  offer: [
    ['Chương trình tài trợ 100%', 'Chương trình đã thống nhất tại phòng khám đối tác được chi trả cho người mẫu được chọn. Phạm vi cụ thể (điều trị, lưu trú, vé máy bay) được liệt kê trong thư đề nghị bằng văn bản.'],
    ['Phí người mẫu', 'Bạn được trả phí cho nội dung đã thỏa thuận. Mức phí và hạng mục công việc được ghi trong hợp đồng, không phải trong tin nhắn.'],
    ['Hỗ trợ tại Seoul', 'Điều phối viên và phiên dịch tiếng Việt, sắp xếp lịch, hỗ trợ sân bay và lưu trú, theo dõi sau khi bạn về nước.'],
    ['Giọng nói của bạn, không phải kịch bản', 'Chúng tôi không viết ý kiến thay bạn. Bạn ghi lại những gì thực sự diễn ra, kể cả điều bạn chưa hài lòng.'],
  ],
  whoH: 'Chúng tôi đang tìm ai',
  whoP: 'Niềm tin quan trọng hơn số lượng người theo dõi. Chúng tôi xem cách khán giả phản hồi bạn.',
  who: [
    ['Nhà sáng tạo nói tiếng Anh', 'Kênh làm đẹp, chăm sóc da, sức khỏe, du lịch hoặc phong cách sống tại Mỹ, Anh, Canada, Úc.'],
    ['Nhà sáng tạo Việt Nam', 'Những người có khán giả thường xuyên hỏi về chăm sóc da và phòng khám Hàn Quốc.'],
    ['Nhà sáng tạo tiếng Trung', 'Hoạt động trên Xiaohongshu, Douyin, Bilibili hoặc Weibo, trong hoặc ngoài Trung Quốc đại lục.'],
  ],
  areaH: 'Các hạng mục chương trình',
  areas: [
    ['K-Skin', 'Chương trình da liễu tại phòng khám đối tác: tư vấn, phác đồ riêng cho làn da của bạn và chăm sóc sau điều trị.'],
    ['K-Aesthetic', 'Tư vấn thẩm mỹ và phẫu thuật thẩm mỹ tại phòng khám đối tác. Bác sĩ quyết định điều gì phù hợp, hoặc không cần làm gì.'],
    ['K-Longevity', 'Tầm soát sức khỏe và chương trình wellness: khía cạnh của y tế Hàn Quốc mà ít du khách biết đến.'],
  ],
  stepH: 'Quy trình tuyển chọn',
  steps: [
    ['Đăng ký', 'Gửi kênh của bạn và điều bạn muốn trải nghiệm. Chỉ mất ba phút.'],
    ['Xét duyệt', 'Chúng tôi xem nội dung, khán giả và mức độ phù hợp với phòng khám đối tác.'],
    ['Gọi video', 'Cuộc gọi 20 phút với đội ngũ K-LONGEVITY bằng ngôn ngữ của bạn.'],
    ['Đề nghị bằng văn bản', 'Phạm vi tài trợ, phí người mẫu và hạng mục công việc trong một hợp đồng bạn có thời gian đọc kỹ.'],
    ['Seoul', 'Tư vấn y khoa trước tiên. Sau đó là chương trình, nội dung của bạn và chăm sóc sau điều trị.'],
  ],
  ruleH: 'Phần cần nói thẳng',
  rules: [
    'Được chọn không có nghĩa là chắc chắn được điều trị. Bác sĩ có giấy phép sẽ thăm khám trước và có thể đề xuất phương án khác, hoặc không thực hiện thủ thuật nào.',
    'Mọi thủ thuật y khoa đều có rủi ro và kết quả khác nhau ở mỗi người. Chúng tôi không cam kết kết quả và bạn cũng không nên cam kết với khán giả.',
    'Mọi nội dung phải được ghi rõ là được tài trợ, theo quy định của nền tảng và luật quảng cáo tại nơi khán giả của bạn sinh sống (ví dụ quy định FTC tại Mỹ, Luật Quảng cáo tại Việt Nam, và Luật Quảng cáo tại Trung Quốc, vốn hạn chế việc chứng thực dịch vụ y tế).',
    'Phạm vi tài trợ và phí người mẫu chỉ có hiệu lực trong thỏa thuận đã ký. Không nội dung nào trên trang này là đề nghị về một số tiền cụ thể.',
    'Bạn phải từ 19 tuổi trở lên. Dữ liệu đăng ký chỉ dùng cho việc tuyển chọn và không chia sẻ cho phòng khám khi chưa có sự đồng ý của bạn.',
    'Việc tuyển chọn, kết nối phòng khám và ký hợp đồng do IDEAFIRST Co., Ltd. thực hiện, là Đơn vị Thu hút Bệnh nhân Nước ngoài đã đăng ký với Chính quyền Thành phố Seoul (Số {no}).',
  ],
  faqH: 'Câu hỏi thường gặp',
  faq: [
    ['Có yêu cầu số người theo dõi tối thiểu không?', 'Không có mức cố định. Một kênh nhỏ nhưng được khán giả tin tưởng có thể phù hợp hơn một kênh lớn.'],
    ['Nếu được chọn thì có thật sự miễn phí không?', 'Chương trình đã thống nhất được tài trợ cho người mẫu được chọn. Những gì được và không được chi trả sẽ được liệt kê từng dòng trong thư đề nghị bằng văn bản.'],
    ['Tôi có được chọn phương pháp điều trị không?', 'Bạn cho chúng tôi biết điều bạn quan tâm. Bác sĩ quyết định điều gì phù hợp về mặt y khoa sau khi thăm khám.'],
    ['Tôi có phải đăng đánh giá tích cực không?', 'Không. Chúng tôi yêu cầu nội dung trung thực và ghi rõ tài trợ. Chúng tôi không trả tiền cho ý kiến.'],
    ['Nếu tôi không được chọn thì sao?', 'Bạn vẫn có thể yêu cầu tư vấn thông thường và báo giá bằng văn bản qua K-LONGEVITY, không ràng buộc.'],
  ],
  formH: 'Đăng ký tuyển chọn',
  formP: 'Chúng tôi trả lời mọi đơn đăng ký qua email, thường trong vòng một tuần.',
  fName: 'Họ tên',
  fEmail: 'Email',
  fCountry: 'Quốc gia',
  fPlatform: 'Nền tảng chính',
  fHandle: 'Đường dẫn hoặc tên kênh',
  fHandlePh: 'ví dụ: tiktok.com/@tenban',
  fFollowers: 'Người theo dõi',
  followers: ['Dưới 10K', '10K–50K', '50K–200K', '200K–1M', 'Trên 1M'],
  fArea: 'Hạng mục bạn quan tâm',
  areaOpts: ['K-Skin (da liễu)', 'K-Aesthetic (thẩm mỹ / phẫu thuật thẩm mỹ)', 'K-Longevity (tầm soát / wellness)', 'Sẵn sàng nghe gợi ý'],
  fMsg: 'Hãy kể về khán giả của bạn và lý do chọn Hàn Quốc',
  fMsgPh: 'Ai theo dõi bạn, họ thường hỏi bạn điều gì và khi nào bạn có thể đi.',
  agree: 'Tôi từ 19 tuổi trở lên và đồng ý để K-LONGEVITY liên hệ về đơn đăng ký này. Tôi hiểu rằng việc được chọn, tài trợ và phí chỉ được xác nhận bằng thỏa thuận văn bản.',
  submit: 'Gửi đơn đăng ký',
  ok: 'Đã nhận đơn đăng ký. Chúng tôi sẽ trả lời qua email.',
  fail: 'Không gửi được đơn. Vui lòng thử lại hoặc gửi email tới {email}.',
  nav: 'Tuyển chọn Người mẫu',
  imgNote: 'Hình ảnh minh họa. Không phải người tham gia chương trình hay kết quả điều trị.',
}

const zh: ModelCopy = {
  title: 'K-LONGEVITY 模特甄选｜首尔赞助式 K-Beauty 与 K-Medical 项目',
  desc: '面向创作者与达人的公开甄选。入选的 K-LONGEVITY 模特将在首尔合作诊所获得赞助的韩式美容与医疗项目，并按合同获得模特费。',
  kicker: 'K-LONGEVITY 模特甄选',
  h1: '成为 K-Beauty 的面孔。在首尔。全额赞助。',
  lead: '我们正在甄选来自中国、越南、美国、英国等地的创作者，亲身体验韩国诊所，并用自己的声音讲述。入选后，项目由我们赞助，你的创作有偿。',
  cta: '申请甄选',
  cta2: '甄选流程',
  chips: ['赞助项目', '合同约定的模特费', '首尔注册机构'],
  offerH: '入选模特将获得',
  offerP: '以下所有内容都会在你订机票之前以书面形式确认。',
  offer: [
    ['100% 赞助项目', '入选模特在合作诊所的约定项目由我们承担。具体范围（项目、住宿、机票）会在书面邀约中逐项列明。'],
    ['模特费', '你为约定的内容创作获得报酬。费用与交付内容写在合同里，而不是私信里。'],
    ['首尔专属协调', '中文协调员与翻译、行程安排、接机与住宿支持，以及回国后的跟进。'],
    ['你的声音，不是脚本', '我们不替你写观点。请记录真实经历，包括你不满意的地方。'],
  ],
  whoH: '我们在找谁',
  whoP: '信任比粉丝数更重要。我们看的是你的受众如何回应你。',
  who: [
    ['英语创作者', '美国、英国、加拿大、澳大利亚的美妆、护肤、健康、旅行或生活方式频道。'],
    ['越南创作者', '受众经常询问韩国护肤与诊所的创作者。'],
    ['中文创作者', '活跃于小红书、抖音、B站或微博的创作者，无论身在中国大陆还是海外。'],
  ],
  areaH: '项目方向',
  areas: [
    ['K-Skin', '合作皮肤科诊所的项目：面诊、为你的皮肤制定的方案，以及后续护理。'],
    ['K-Aesthetic', '合作诊所的医美与整形面诊。由医生判断什么适合你，或者什么都不需要做。'],
    ['K-Longevity', '健康体检与康养项目：大多数访客看不到的韩国医疗的另一面。'],
  ],
  stepH: '甄选流程',
  steps: [
    ['申请', '提交你的频道和想体验的内容，三分钟即可完成。'],
    ['审核', '我们会查看你的内容、受众以及与合作诊所的匹配度。'],
    ['视频沟通', '与 K-LONGEVITY 团队进行 20 分钟中文视频沟通。'],
    ['书面邀约', '赞助范围、模特费与交付内容，写在你可以从容阅读的合同里。'],
    ['首尔', '先进行医学面诊，然后是你的项目、你的内容和后续护理。'],
  ],
  ruleH: '需要说清楚的事',
  rules: [
    '入选不等于保证接受项目。持证医生会先为你检查，并可能建议其他方案，或建议不做任何项目。',
    '任何医疗项目都有风险，效果因人而异。我们不承诺效果，你也不应向受众承诺效果。',
    '所有内容必须明确标注为赞助内容，并遵守平台规则以及受众所在地的广告法规（例如美国 FTC 规则、越南《广告法》，以及限制医疗服务代言的中国《广告法》）。',
    '赞助范围与模特费仅以签署的协议为准。本页面的任何内容都不构成具体金额的要约。',
    '申请者须年满 19 周岁。申请信息仅用于甄选，未经你同意不会提供给诊所。',
    '甄选、诊所对接与合同由 IDEAFIRST Co., Ltd. 负责，该公司是在首尔特别市注册的外国患者招揽机构（注册号 {no}）。',
  ],
  faqH: '创作者常问的问题',
  faq: [
    ['有最低粉丝数要求吗？', '没有固定门槛。受众信任度高的小频道，可能比大频道更合适。'],
    ['入选后真的免费吗？', '约定的项目对入选模特是赞助的。哪些包含、哪些不包含，会在书面邀约中逐项列明。'],
    ['我可以自己选择项目吗？', '你告诉我们感兴趣的方向，由医生在面诊后判断医学上是否适合。'],
    ['必须发布正面评价吗？', '不需要。我们要的是真实且明确标注赞助的内容，不为观点付费。'],
    ['如果没有入选怎么办？', '你仍然可以通过 K-LONGEVITY 申请普通咨询和书面报价，没有任何义务。'],
  ],
  formH: '申请甄选',
  formP: '我们会通过邮件回复每一份申请，通常在一周内。',
  fName: '姓名',
  fEmail: '邮箱',
  fCountry: '国家/地区',
  fPlatform: '主要平台',
  fHandle: '频道链接或账号',
  fHandlePh: '例如：小红书号或主页链接',
  fFollowers: '粉丝数',
  followers: ['1万以下', '1万–5万', '5万–20万', '20万–100万', '100万以上'],
  fArea: '感兴趣的方向',
  areaOpts: ['K-Skin（皮肤科）', 'K-Aesthetic（医美/整形）', 'K-Longevity（体检/康养）', '愿意听取建议'],
  fMsg: '介绍一下你的受众，以及为什么选择韩国',
  fMsgPh: '谁在关注你、他们常问你什么、你什么时候可以出行。',
  agree: '我已年满 19 周岁，并同意 K-LONGEVITY 就本次申请与我联系。我理解入选、赞助与费用仅以书面协议为准。',
  submit: '提交申请',
  ok: '已收到申请，我们会通过邮件回复。',
  fail: '申请未能发送。请重试，或发送邮件至 {email}。',
  nav: '模特甄选',
  imgNote: '图片仅为示意，并非项目参与者或项目效果。',
}

const ko: ModelCopy = {
  title: '케이롱제비티 모델 선발 | 서울에서 진행하는 K-뷰티·K-메디컬 후원 프로그램',
  desc: '크리에이터·인플루언서 대상 공개 선발. 선발된 케이롱제비티 모델은 서울 제휴 병원의 K-뷰티·K-메디컬 프로그램을 후원받고, 계약으로 정한 모델비를 받습니다.',
  kicker: 'K-LONGEVITY MODEL CASTING',
  h1: 'K-뷰티의 얼굴이 되어 주세요. 서울에서. 100% 후원.',
  lead: '미국·영국·베트남·중국 등 전 세계 크리에이터를 선발합니다. 한국의 병원을 직접 경험하고, 자신의 목소리로 이야기해 주세요. 선발되면 프로그램은 후원되고, 콘텐츠 작업에는 모델비가 지급됩니다.',
  cta: '모델 지원하기',
  cta2: '선발 절차 보기',
  chips: ['후원 프로그램', '계약으로 정하는 모델비', '서울 등록 유치사업자'],
  offerH: '선발된 모델이 받는 것',
  offerP: '아래 내용은 항공권을 예약하기 전에 모두 서면으로 확정합니다.',
  offer: [
    ['100% 후원 프로그램', '선발된 모델은 제휴 병원에서 합의한 프로그램을 후원받습니다. 구체적인 범위(시술, 숙박, 항공)는 서면 제안서에 항목별로 적습니다.'],
    ['모델비', '합의한 콘텐츠 제작에 대해 모델비를 지급합니다. 금액과 제작 범위는 메시지가 아니라 계약서로 정합니다.'],
    ['서울 컨시어지', '모국어 코디네이터와 통역, 일정 조율, 공항·숙소 지원, 귀국 후 사후 확인까지 지원합니다.'],
    ['대본이 아닌 당신의 목소리', '의견을 대신 써 드리지 않습니다. 아쉬웠던 점을 포함해 실제로 있었던 일을 기록해 주세요.'],
  ],
  whoH: '이런 분을 찾습니다',
  whoP: '팔로워 수보다 신뢰가 중요합니다. 팔로워가 어떻게 반응하는지를 봅니다.',
  who: [
    ['영어권 크리에이터', '미국·영국·캐나다·호주의 뷰티, 스킨케어, 웰니스, 여행, 라이프스타일 채널.'],
    ['베트남 크리에이터', '팔로워가 한국 스킨케어와 병원을 자주 묻는 크리에이터.'],
    ['중화권 크리에이터', '샤오홍슈, 더우인, 비리비리, 웨이보에서 활동하는 크리에이터(중국 본토 안팎 모두).'],
  ],
  areaH: '프로그램 트랙',
  areas: [
    ['K-Skin', '제휴 피부과 프로그램: 상담, 내 피부에 맞춘 계획, 사후 관리.'],
    ['K-Aesthetic', '제휴 병원의 미용·성형 상담. 무엇이 적합한지, 혹은 하지 않는 것이 나은지는 의사가 판단합니다.'],
    ['K-Longevity', '건강검진과 웰니스 프로그램: 대부분의 방문객이 모르는 한국 의료의 또 다른 면.'],
  ],
  stepH: '선발 절차',
  steps: [
    ['지원', '채널과 경험하고 싶은 내용을 보내 주세요. 3분이면 됩니다.'],
    ['검토', '콘텐츠, 팔로워, 제휴 병원과의 적합성을 검토합니다.'],
    ['화상 미팅', '케이롱제비티 팀과 20분간 모국어로 대화합니다.'],
    ['서면 제안', '후원 범위, 모델비, 제작 범위를 계약서로 드리고 충분히 읽을 시간을 드립니다.'],
    ['서울', '의료 상담이 먼저입니다. 그다음 프로그램, 콘텐츠, 사후 관리가 이어집니다.'],
  ],
  ruleH: '솔직하게 말씀드립니다',
  rules: [
    '선발이 곧 시술 보장은 아닙니다. 면허를 가진 의사가 먼저 진찰하며, 다른 계획을 권하거나 시술하지 않을 것을 권할 수 있습니다.',
    '모든 의료 시술에는 위험이 따르며 결과는 사람마다 다릅니다. 저희는 결과를 약속하지 않으며, 팔로워에게도 약속하지 않으셔야 합니다.',
    '모든 콘텐츠는 후원받았음을 분명히 표시해야 하며, 플랫폼 규정과 팔로워가 사는 나라의 광고 법규를 따릅니다(예: 미국 FTC 규정, 베트남 광고법, 의료 서비스 추천·보증을 제한하는 중국 광고법).',
    '후원 범위와 모델비는 서명한 계약서로만 효력이 있습니다. 이 페이지의 어떤 내용도 특정 금액의 제안이 아닙니다.',
    '만 19세 이상만 지원할 수 있습니다. 지원 정보는 선발에만 사용하며 동의 없이 병원에 제공하지 않습니다.',
    '선발, 병원 연결, 계약은 서울특별시에 등록된 외국인환자 유치사업자 (주)아이디어퍼스트(등록번호 {no})가 수행합니다.',
  ],
  faqH: '자주 묻는 질문',
  faq: [
    ['최소 팔로워 기준이 있나요?', '정해진 기준은 없습니다. 팔로워가 신뢰하는 작은 채널이 큰 채널보다 더 적합할 수 있습니다.'],
    ['선발되면 정말 무료인가요?', '선발된 모델은 합의한 프로그램을 후원받습니다. 포함되는 것과 포함되지 않는 것은 서면 제안서에 항목별로 적습니다.'],
    ['시술을 직접 고를 수 있나요?', '관심 분야를 알려 주시면, 의사가 진찰 후 의학적으로 적합한지 판단합니다.'],
    ['긍정적인 후기를 올려야 하나요?', '아닙니다. 솔직하고 후원 사실을 밝힌 콘텐츠를 요청합니다. 의견에 대가를 지급하지 않습니다.'],
    ['선발되지 않으면요?', '케이롱제비티를 통해 일반 상담과 서면 견적을 부담 없이 요청하실 수 있습니다.'],
  ],
  formH: '모델 지원하기',
  formP: '모든 지원서에 이메일로 답변드립니다. 보통 1주일 이내입니다.',
  fName: '이름',
  fEmail: '이메일',
  fCountry: '국가',
  fPlatform: '주 활동 플랫폼',
  fHandle: '채널 링크 또는 계정',
  fHandlePh: '예: instagram.com/yourname',
  fFollowers: '팔로워 수',
  followers: ['1만 미만', '1만–5만', '5만–20만', '20만–100만', '100만 이상'],
  fArea: '관심 트랙',
  areaOpts: ['K-Skin (피부과)', 'K-Aesthetic (미용·성형)', 'K-Longevity (검진·웰니스)', '추천을 받고 싶어요'],
  fMsg: '팔로워와 한국을 선택한 이유를 알려 주세요',
  fMsgPh: '어떤 분들이 팔로우하는지, 무엇을 자주 묻는지, 언제 방문할 수 있는지.',
  agree: '만 19세 이상이며, 이 지원과 관련해 케이롱제비티가 연락하는 것에 동의합니다. 선발, 후원, 모델비는 서면 계약으로만 확정된다는 점을 이해합니다.',
  submit: '지원서 보내기',
  ok: '지원서를 받았습니다. 이메일로 답변드리겠습니다.',
  fail: '지원서를 보내지 못했습니다. 다시 시도하시거나 {email} 로 메일을 보내 주세요.',
  nav: '모델 선발',
  imgNote: '연출 이미지입니다. 실제 프로그램 참가자나 시술 결과가 아닙니다.',
}

const COPY: Partial<Record<Lang, ModelCopy>> = { en, vi, zh, ko, ...MORE_COPY }
export const modelCopy = (l: Lang): ModelCopy => COPY[l] || en

// ── 2차 보완 (2026-12-19): 모집 공고, 미선발 시 일반 상담 동선, 신뢰 블록, 사전 문의, 추가 지원 항목 ──
// 확정된 모집 공고. clinic = src/clinics.ts 의 slug, deadline = YYYY-MM-DD.
// 병원이 후원을 서면으로 확정한 건만 넣습니다. 비어 있으면 트랙별 "상시 접수"만 표시됩니다.
export type Casting = { track: (typeof MODEL_AREAS)[number]; clinic?: string; deadline?: string }
export const CASTINGS: Casting[] = []
export const MODEL_WHEN = ['0-3m', '3-6m', '6-12m', 'unsure'] as const
export const MODEL_FACE = ['full', 'partial', 'undecided'] as const

export type ModelExtra = {
  castH: string
  castP: string
  castOpen: string
  castBtn: string
  castDeadline: string
  castClinic: string
  planH: string
  planP: string
  planL: string[]
  trustH: string
  trustL: string[]
  trustCert: string
  trustClinics: string
  askH: string
  askP: string
  fContact: string
  fContactPh: string
  fWhen: string
  whenOpts: string[]
  fFace: string
  faceOpts: string[]
  fConsult: string
  faq2: [string, string][]
  clinicLine: string
  clinicLink: string
}

const xEn: ModelExtra = {
  castH: 'Open castings',
  castP: 'Three tracks are open now. Applications are reviewed in the order they arrive.',
  castOpen: 'Open · rolling review',
  castBtn: 'Apply for this track',
  castDeadline: 'Apply by {d}',
  castClinic: 'Partner clinic',
  planH: 'Not selected? You still leave with something.',
  planP: 'Most applicants will not be selected as models. If you tick the box in the form, you can still use K-LONGEVITY as an ordinary visitor.',
  planL: [
    'A consultation in your language about what you actually want to treat.',
    'Written estimates from partner clinics before you decide anything.',
    'No obligation, and no pressure to book.',
  ],
  trustH: 'Who is behind this casting',
  trustL: [
    'IDEAFIRST Co., Ltd. is registered with the Seoul Metropolitan Government as a Foreign Patient Attraction Agency (No. {no}).',
    'Partner clinics are licensed Korean medical institutions, listed by name on this site.',
    'You never pay K-LONGEVITY to apply, to be reviewed, or to be selected.',
  ],
  trustCert: 'View registration certificate',
  trustClinics: 'See partner clinics',
  askH: 'Questions before you apply?',
  askP: 'Message the team directly. A person answers, in your language.',
  fContact: 'WhatsApp / WeChat / Zalo (optional)',
  fContactPh: 'So we can reach you faster',
  fWhen: 'When could you travel?',
  whenOpts: ['Within 3 months', 'In 3–6 months', 'In 6–12 months', 'Not sure yet'],
  fFace: 'Showing your face in content',
  faceOpts: ['Comfortable', 'Partly (no close-ups)', 'Not decided'],
  fConsult: 'If I am not selected, I would like a regular consultation and written estimate.',
  faq2: [
    ['Are flights and hotel included?', 'It depends on the offer. Your written offer lists treatment, stay and flights line by line, so you know before you commit.'],
    ['Do I have to show my face or the procedure?', 'No. You choose what you are comfortable showing, and it is written into your agreement. We do not ask for before-and-after claims.'],
  ],
  clinicLine: 'Are you a clinic that wants to host a K-LONGEVITY model?',
  clinicLink: 'Contact the partner team',
}

const xVi: ModelExtra = {
  castH: 'Các đợt tuyển chọn đang mở',
  castP: 'Ba hạng mục đang mở. Hồ sơ được xét theo thứ tự gửi đến.',
  castOpen: 'Đang mở · xét duyệt liên tục',
  castBtn: 'Đăng ký hạng mục này',
  castDeadline: 'Hạn đăng ký {d}',
  castClinic: 'Phòng khám đối tác',
  planH: 'Không được chọn? Bạn vẫn nhận được giá trị.',
  planP: 'Phần lớn ứng viên sẽ không được chọn làm người mẫu. Nếu bạn đánh dấu vào ô trong biểu mẫu, bạn vẫn có thể sử dụng K-LONGEVITY như một khách thông thường.',
  planL: [
    'Tư vấn bằng tiếng Việt về điều bạn thực sự muốn cải thiện.',
    'Báo giá bằng văn bản từ các phòng khám đối tác trước khi bạn quyết định.',
    'Không ràng buộc, không thúc ép đặt lịch.',
  ],
  trustH: 'Ai đứng sau chương trình này',
  trustL: [
    'IDEAFIRST Co., Ltd. đã đăng ký với Chính quyền Thành phố Seoul là Đơn vị Thu hút Bệnh nhân Nước ngoài (Số {no}).',
    'Phòng khám đối tác là các cơ sở y tế Hàn Quốc có giấy phép, được nêu tên trên trang này.',
    'Bạn không bao giờ phải trả tiền cho K-LONGEVITY để đăng ký, được xét duyệt hay được chọn.',
  ],
  trustCert: 'Xem giấy chứng nhận đăng ký',
  trustClinics: 'Xem phòng khám đối tác',
  askH: 'Có câu hỏi trước khi đăng ký?',
  askP: 'Nhắn trực tiếp cho đội ngũ. Người thật trả lời, bằng ngôn ngữ của bạn.',
  fContact: 'Zalo / WhatsApp / WeChat (không bắt buộc)',
  fContactPh: 'Để chúng tôi liên hệ nhanh hơn',
  fWhen: 'Khi nào bạn có thể đi?',
  whenOpts: ['Trong 3 tháng', 'Sau 3–6 tháng', 'Sau 6–12 tháng', 'Chưa chắc chắn'],
  fFace: 'Lộ mặt trong nội dung',
  faceOpts: ['Thoải mái', 'Một phần (không cận cảnh)', 'Chưa quyết định'],
  fConsult: 'Nếu không được chọn, tôi muốn nhận tư vấn thông thường và báo giá bằng văn bản.',
  faq2: [
    ['Vé máy bay và khách sạn có được bao gồm không?', 'Tùy theo từng đề nghị. Thư đề nghị bằng văn bản liệt kê điều trị, lưu trú và vé máy bay theo từng dòng để bạn biết rõ trước khi cam kết.'],
    ['Tôi có phải lộ mặt hoặc quay quá trình điều trị không?', 'Không. Bạn chọn những gì mình thoải mái chia sẻ và điều đó được ghi trong thỏa thuận. Chúng tôi không yêu cầu nội dung so sánh trước và sau.'],
  ],
  clinicLine: 'Bạn là phòng khám muốn tiếp đón người mẫu K-LONGEVITY?',
  clinicLink: 'Liên hệ bộ phận đối tác',
}

const xZh: ModelExtra = {
  castH: '正在开放的甄选',
  castP: '目前开放三个方向，按收到申请的先后顺序审核。',
  castOpen: '开放中 · 滚动审核',
  castBtn: '申请这个方向',
  castDeadline: '截止日期 {d}',
  castClinic: '合作诊所',
  planH: '没有入选？你依然有所收获。',
  planP: '大多数申请者不会入选为模特。只要在表单中勾选相应选项，你仍然可以作为普通访客使用 K-LONGEVITY 的服务。',
  planL: ['用中文沟通你真正想改善的问题。', '在做任何决定之前，先拿到合作诊所的书面报价。', '没有义务，也不会催促你预约。'],
  trustH: '谁在运营这次甄选',
  trustL: [
    'IDEAFIRST Co., Ltd. 是在首尔特别市注册的外国患者招揽机构（注册号 {no}）。',
    '合作诊所均为持有执照的韩国医疗机构，并在本网站实名列出。',
    '申请、审核和入选，都不需要向 K-LONGEVITY 支付任何费用。',
  ],
  trustCert: '查看注册证书',
  trustClinics: '查看合作诊所',
  askH: '申请前有疑问？',
  askP: '直接联系团队，由真人用中文回复。',
  fContact: '微信 / WhatsApp（选填）',
  fContactPh: '方便我们更快联系你',
  fWhen: '你什么时候可以出行？',
  whenOpts: ['3个月内', '3–6个月后', '6–12个月后', '还不确定'],
  fFace: '内容中是否露脸',
  faceOpts: ['可以', '部分露出（不拍特写）', '尚未决定'],
  fConsult: '如果没有入选，我希望获得普通咨询和书面报价。',
  faq2: [
    ['机票和酒店包含在内吗？', '视具体邀约而定。书面邀约会逐项列明项目、住宿和机票，让你在承诺之前就清楚。'],
    ['必须露脸或拍摄项目过程吗？', '不需要。由你决定愿意展示什么，并写入协议。我们不要求做术前术后对比。'],
  ],
  clinicLine: '您是希望接待 K-LONGEVITY 模特的诊所吗？',
  clinicLink: '联系合作团队',
}

const xKo: ModelExtra = {
  castH: '모집 중인 캐스팅',
  castP: '현재 세 가지 트랙을 모집합니다. 지원서는 접수 순서대로 검토합니다.',
  castOpen: '모집 중 · 상시 검토',
  castBtn: '이 트랙에 지원',
  castDeadline: '마감 {d}',
  castClinic: '제휴 병원',
  planH: '선발되지 않아도 얻는 것이 있습니다.',
  planP: '지원자 대부분은 모델로 선발되지 않습니다. 지원서에서 항목을 선택하시면 일반 방문객으로 케이롱제비티를 이용하실 수 있습니다.',
  planL: ['실제로 개선하고 싶은 부분에 대한 모국어 상담.', '결정하기 전에 받는 제휴 병원의 서면 견적.', '의무도, 예약 권유도 없습니다.'],
  trustH: '이 선발을 운영하는 곳',
  trustL: [
    '(주)아이디어퍼스트는 서울특별시에 등록된 외국인환자 유치사업자입니다(등록번호 {no}).',
    '제휴 병원은 면허를 가진 한국 의료기관이며 이 사이트에 실명으로 소개되어 있습니다.',
    '지원, 검토, 선발 어느 단계에서도 케이롱제비티에 비용을 내지 않습니다.',
  ],
  trustCert: '등록증 보기',
  trustClinics: '제휴 병원 보기',
  askH: '지원 전에 궁금한 점이 있나요?',
  askP: '팀에 바로 메시지를 보내 주세요. 사람이 직접, 모국어로 답합니다.',
  fContact: 'WhatsApp / WeChat / Zalo (선택)',
  fContactPh: '더 빨리 연락드리기 위해',
  fWhen: '언제 방문할 수 있나요?',
  whenOpts: ['3개월 이내', '3–6개월 후', '6–12개월 후', '아직 미정'],
  fFace: '콘텐츠에서 얼굴 공개',
  faceOpts: ['가능', '부분 공개(클로즈업 제외)', '미정'],
  fConsult: '선발되지 않으면 일반 상담과 서면 견적을 받고 싶습니다.',
  faq2: [
    ['항공권과 숙박도 포함되나요?', '제안마다 다릅니다. 서면 제안서에 시술, 숙박, 항공을 항목별로 적어 드리므로 결정 전에 알 수 있습니다.'],
    ['얼굴이나 시술 과정을 꼭 공개해야 하나요?', '아닙니다. 공개 범위는 본인이 정하고 계약서에 적습니다. 시술 전후 비교는 요청하지 않습니다.'],
  ],
  clinicLine: '케이롱제비티 모델을 맞이하고 싶은 병원이신가요?',
  clinicLink: '파트너팀에 문의',
}

const EXTRA: Partial<Record<Lang, ModelExtra>> = { en: xEn, vi: xVi, zh: xZh, ko: xKo, ...MORE_EXTRA }
export const modelExtra = (l: Lang): ModelExtra => EXTRA[l] || xEn
