// K-LONGEVITY Goods — ELLA (시그니처 향수) 브랜드 페이지
// 문구 출처: ELLA Brand Identity & Tone and Manner 가이드. 가이드에 없는 정보(향 노트, 가격, 판매 여부)는 쓰지 않습니다.
// 영상을 바꾸려면 FILMS 의 YouTube ID 만 바꾸면 됩니다.
// 번역: COPY 에 언어를 추가하면 /{lang}/goods/ella 가 바로 열립니다. 영어·브랜드 고정 문구는 ELLA_FIX 에 모아 두었습니다.
import type { Lang } from './i18n'

export const ELLA_UPDATED = '2026-12-19'
export const ELLA_LANGS: Lang[] = ['en', 'ko', 'ja', 'zh', 'mn', 'vi', 'ar', 'th']
export const hasEllaTr = (l: Lang) => ELLA_LANGS.includes(l)
export const ELLA_IMG = '/static/goods/ella/'

/** 캠페인 필름 (YouTube). 순서: 제품 필름, 오리진 필름 */
export const FILMS = [
  { id: '551AQfHKgmc', key: 'product' },
  { id: 'LKQ8IAYtNqc', key: 'origin' },
] as const

/** 모든 언어에서 영어 그대로 쓰는 브랜드 고정 문구 (로고·캠페인 카피·필름 제목·에디션 이름) */
export const ELLA_FIX = {
  kicker: 'Special Edition · 50 mL',
  tagline: 'A scent to remember.',
  campaign: 'Where memories become a fragrance.',
  storyH: 'A place to belong.',
  script: 'I love you',
  sign: 'ella',
  volume: '50 mL',
  values: ['Trust', 'Belonging', 'Memory'],
  valueImg: ['trust', 'belonging', 'memory'],
  filmLabel: { product: 'Product film', origin: 'Origin film' },
  filmName: { product: 'I Love Ella', origin: 'A Place to Belong' },
  editions: ['Special Edition', 'Gift Edition'],
  eyebrow: { campaign: 'Campaign message', essence: 'Brand essence', story: 'Origin', films: 'Films', edition: 'The edition', scent: 'The scent', gift: 'A gift' },
  // 향 노트는 모든 언어에서 영어 그대로 둡니다 (병·패키지 표기와 동일, 브랜드 보이스의 '감성적인 영어 카피')
  notes: [
    ['Black Pepper', 'Mint', 'Pine Sap'],
    ['Spices', 'Smoky Balsam', 'Pine'],
    ['Guaiacwood', 'Labdanum', 'Glowing Embers'],
  ],
} as const

type Copy = {
  title: string
  desc: string
  crumb: string
  nav: [string, string, string]
  back: string
  cta1: string
  cta2: string
  taglineSub: string
  campaignSub: string
  essenceH: string
  essenceP: string
  valueSubs: [string, string, string]
  story: [string, string, string]
  filmsH: string
  filmsP: string
  filmSubs: [string, string]
  play: string
  editionH: string
  editionP: string
  editionSubs: [string, string]
  scentH: string
  scentP: string
  tiers: [string, string, string]
  specKeys: [string, string, string, string]
  specVals: [string, string, string]
  giftH: string
  giftP: string
  giftCta: string
  giftCta2: string
  note: string
}

const en: Copy = {
  title: 'ELLA by K-LONGEVITY | A scent to remember',
  desc: 'ELLA is the signature fragrance of K-LONGEVITY: a gift edition that keeps the trust, belonging and memories made in Korea. Watch the product film and the origin film. Notes of black pepper, pine and smoky embers.',
  crumb: 'Goods',
  nav: ['Story', 'Films', 'Edition'],
  back: 'K-LONGEVITY',
  cta1: 'Watch the films',
  cta2: 'Read the story',
  taglineSub: 'The signature fragrance of K-LONGEVITY.',
  campaignSub: 'Time spent together in Korea, kept in a bottle.',
  essenceH: 'Memory and belonging, held in a scent.',
  essenceP: 'ELLA keeps what happens between people who meet far from home: trust, friendship and the warmth of a shared moment.',
  valueSubs: ['Every relationship begins here.', 'A place that feels like yours, even far from home.', 'The moments worth keeping for a long time.'],
  story: [
    'Ella left China at seventeen and built her life in the United States on her own.',
    'After years of travelling from country to country, she found herself staying in Korea.',
    'Through K-LONGEVITY she met people who, like her, had arrived in an unfamiliar country. She wanted to keep those encounters. So she put them into a fragrance.',
  ],
  filmsH: 'Two films, one memory.',
  filmsP: 'Shot with the warmth of 1980s 35mm film: natural light, a quiet piano, and the moments in between.',
  filmSubs: ['A memory of the senses.', 'A story of people who met.'],
  play: 'Play film',
  editionH: 'Glass, wood and kraft.',
  editionP: 'A clear glass bottle, a wooden cap and a paper label. Nothing added that does not need to be there.',
  editionSubs: ['Kraft label', 'Ivory label'],
  scentH: 'Cold pine, then embers.',
  scentP: 'It opens sharp and cool, turns to smoke and resin, and settles into the warmth that stays on the skin.',
  tiers: ['Top notes', 'Heart notes', 'Base notes'],
  specKeys: ['Volume', 'Bottle', 'Label', 'Made for'],
  specVals: ['Clear glass, wooden cap', 'Kraft or ivory paper', 'Guests and partners of K-LONGEVITY'],
  giftH: 'A way to give the time we shared.',
  giftP: 'ELLA is prepared as a gift for the overseas guests and partners who spend time with K-LONGEVITY in Korea. If you would like to know more, write to us.',
  giftCta: 'Ask about ELLA',
  giftCta2: 'About K-LONGEVITY',
  note: 'Lifestyle images on this page are staged brand visuals. ELLA is a fragrance and has no medical purpose.',
}

const ko: Copy = {
  title: 'ELLA by K-LONGEVITY | 기억하고 싶은 순간을 담은 향기',
  desc: 'ELLA(엘라)는 K-LONGEVITY의 시그니처 향수입니다. 한국에서 함께한 신뢰와 소속감, 추억을 담은 기프트 에디션. 제품 필름과 오리진 필름을 만나 보세요. 블랙 페퍼와 파인, 잔불의 향.',
  crumb: '굿즈',
  nav: ['이야기', '필름', '에디션'],
  back: 'K-LONGEVITY',
  cta1: '필름 보기',
  cta2: '이야기 읽기',
  taglineSub: '기억하고 싶은 순간을 담은 향기.',
  campaignSub: '추억이 향기가 되는 곳.',
  essenceH: '기억과 소속감을 향기로.',
  essenceP: '낯선 곳에서 만난 사람들과의 신뢰, 우정, 따뜻한 기억을 간직하는 K-LONGEVITY의 시그니처 향수입니다.',
  valueSubs: ['신뢰에서 시작되는 관계', '낯선 곳에서도 느끼는 소속감', '오래도록 남는 소중한 순간'],
  story: [
    '열일곱에 중국을 떠나, 미국에서 홀로 삶을 일군 엘라.',
    '여러 나라를 여행하던 그녀는 한국에 머물게 되었습니다.',
    'K-LONGEVITY에서 자신처럼 낯선 나라에 온 사람들을 만났고, 그 인연을 오래 간직하고 싶었습니다. 그래서 향수에 담았습니다.',
  ],
  filmsH: '두 편의 필름, 하나의 기억.',
  filmsP: '1980년대 35mm 필름의 온기로 담았습니다. 자연광, 잔잔한 피아노, 그리고 순간의 여운.',
  filmSubs: ['감각의 기억', '인연의 이야기'],
  play: '필름 재생',
  editionH: '유리, 우드, 크래프트.',
  editionP: '투명한 유리병, 우드 캡, 종이 라벨. 필요하지 않은 것은 더하지 않았습니다.',
  editionSubs: ['크래프트 라벨', '아이보리 라벨'],
  scentH: '차가운 솔숲에서 잔불로.',
  scentP: '처음엔 서늘하고 또렷하게, 이내 연기와 수지로, 마지막엔 피부에 남는 온기로 가라앉습니다.',
  tiers: ['톱 노트', '하트 노트', '베이스 노트'],
  specKeys: ['용량', '용기', '라벨', '대상'],
  specVals: ['투명 유리병, 우드 캡', '크래프트 또는 아이보리 종이', 'K-LONGEVITY의 고객과 파트너'],
  giftH: '함께한 시간을 선물합니다.',
  giftP: 'ELLA는 K-LONGEVITY를 찾은 해외 고객과 파트너에게, 한국에서 함께한 시간을 선물하기 위해 준비한 향수입니다. 더 알고 싶으시면 문의해 주세요.',
  giftCta: 'ELLA 문의하기',
  giftCta2: 'K-LONGEVITY 소개',
  note: '이 페이지의 라이프스타일 이미지는 연출된 브랜드 이미지입니다. ELLA는 향수이며 의료적 목적이 없습니다.',
}

const ja: Copy = {
  title: 'ELLA by K-LONGEVITY | 記憶に残したい瞬間の香り',
  desc: 'ELLA（エラ）はK-LONGEVITYのシグネチャーフレグランス。韓国で過ごした信頼と居場所、思い出を込めたギフトエディションです。プロダクトフィルムとオリジンフィルムをご覧ください。 ブラックペッパー、パイン、残り火の香り。',
  crumb: 'グッズ',
  nav: ['物語', 'フィルム', 'エディション'],
  back: 'K-LONGEVITY',
  cta1: 'フィルムを見る',
  cta2: '物語を読む',
  taglineSub: '記憶に残したい瞬間を込めた香り。',
  campaignSub: '思い出が香りになる場所。',
  essenceH: '記憶と居場所を、香りに。',
  essenceP: '見知らぬ土地で出会った人々との信頼、友情、あたたかな記憶を留めるK-LONGEVITYのシグネチャーフレグランスです。',
  valueSubs: ['信頼から始まる関係', '遠く離れていても感じる居場所', '長く残る大切な瞬間'],
  story: [
    '17歳で中国を離れ、アメリカでひとり生きてきたエラ。',
    'いくつもの国を旅した彼女は、韓国に留まることを選びました。',
    'K-LONGEVITYで、自分と同じように見知らぬ国へ来た人々と出会い、その縁を長く留めたいと願いました。そして香りに込めました。',
  ],
  filmsH: '二篇のフィルム、ひとつの記憶。',
  filmsP: '1980年代の35mmフィルムのぬくもりで。自然光、静かなピアノ、そして余韻。',
  filmSubs: ['感覚の記憶', '出会いの物語'],
  play: 'フィルムを再生',
  editionH: 'ガラス、ウッド、クラフト。',
  editionP: '透明なガラスボトル、ウッドキャップ、紙のラベル。必要のないものは加えていません。',
  editionSubs: ['クラフトラベル', 'アイボリーラベル'],
  scentH: '冷たい松林から、残り火へ。',
  scentP: '最初は澄んで冷ややかに、やがて煙と樹脂へ、最後は肌に残るぬくもりへと落ち着きます。',
  tiers: ['トップノート', 'ハートノート', 'ベースノート'],
  specKeys: ['容量', 'ボトル', 'ラベル', '対象'],
  specVals: ['透明ガラス、ウッドキャップ', 'クラフトまたはアイボリーの紙', 'K-LONGEVITYのお客様とパートナー'],
  giftH: '共に過ごした時間を贈ります。',
  giftP: 'ELLAは、K-LONGEVITYを訪れた海外のお客様とパートナーに、韓国で共に過ごした時間を贈るために用意した香水です。詳しくはお問い合わせください。',
  giftCta: 'ELLAについて問い合わせる',
  giftCta2: 'K-LONGEVITYについて',
  note: 'このページのライフスタイル画像は演出されたブランドイメージです。ELLAは香水であり、医療目的はありません。',
}

const zh: Copy = {
  title: 'ELLA by K-LONGEVITY | 值得铭记的香气',
  desc: 'ELLA 是 K-LONGEVITY 的标志性香水，承载在韩国结下的信任、归属与回忆的礼赠版。观看产品影片与品牌故事影片。 黑胡椒、松木与余烬的气息。',
  crumb: '周边',
  nav: ['故事', '影片', '版本'],
  back: 'K-LONGEVITY',
  cta1: '观看影片',
  cta2: '阅读故事',
  taglineSub: '留住想要铭记的瞬间的香气。',
  campaignSub: '回忆成为香气的地方。',
  essenceH: '把记忆与归属，化作香气。',
  essenceP: '在陌生之地遇见的人们，那份信任、友情与温暖的记忆，由 K-LONGEVITY 的标志性香水留存。',
  valueSubs: ['关系始于信任', '即使远离故乡，也有归属', '长久留存的珍贵瞬间'],
  story: [
    '十七岁离开中国，独自在美国打拼的艾拉。',
    '走过许多国家之后，她选择留在了韩国。',
    '在 K-LONGEVITY，她遇见了与自己一样来到陌生国度的人们，想把这份缘分长久留存。于是，她把它装进了香水里。',
  ],
  filmsH: '两部影片，一段记忆。',
  filmsP: '以1980年代35mm胶片的温度拍摄：自然光、安静的钢琴，以及其间的瞬间。',
  filmSubs: ['感官的记忆', '相遇的故事'],
  play: '播放影片',
  editionH: '玻璃、木与牛皮纸。',
  editionP: '透明玻璃瓶、木质瓶盖、纸质标签。不需要的，一概不加。',
  editionSubs: ['牛皮纸标签', '象牙白标签'],
  scentH: '从冷冽松林，到一捧余烬。',
  scentP: '起初清冽而分明，继而转为烟熏与树脂，最终沉淀为留在肌肤上的温度。',
  tiers: ['前调', '中调', '后调'],
  specKeys: ['容量', '瓶身', '标签', '赠予对象'],
  specVals: ['透明玻璃瓶，木质瓶盖', '牛皮纸或象牙白纸', 'K-LONGEVITY 的宾客与伙伴'],
  giftH: '把共度的时光赠予你。',
  giftP: 'ELLA 是为造访 K-LONGEVITY 的海外宾客与合作伙伴准备的香水，赠予在韩国共度的时光。如需了解更多，欢迎与我们联系。',
  giftCta: '咨询 ELLA',
  giftCta2: '关于 K-LONGEVITY',
  note: '本页生活方式图片为演绎的品牌影像。ELLA 为香水，不具医疗用途。',
}

const mn: Copy = {
  title: 'ELLA by K-LONGEVITY | Дурсахуйц үнэр',
  desc: 'ELLA бол K-LONGEVITY-ийн онцлох үнэртэн: Солонгост хамт өнгөрүүлсэн итгэлцэл, хамаарал, дурсамжийг хадгалсан бэлгийн хувилбар. Бүтээгдэхүүний болон гарал үүслийн кинонуудыг үзээрэй. Хар перц, нарс, голомтын нот.',
  crumb: 'Бэлэг',
  nav: ['Түүх', 'Кино', 'Хувилбар'],
  back: 'K-LONGEVITY',
  cta1: 'Кинонуудыг үзэх',
  cta2: 'Түүхийг унших',
  taglineSub: 'Дурсахыг хүссэн мөчийг хадгалсан үнэр.',
  campaignSub: 'Дурсамж үнэр болох газар.',
  essenceH: 'Дурсамж ба хамаарлыг үнэрт шингээв.',
  essenceP: 'Танил бус газар учирсан хүмүүсийн хоорондын итгэлцэл, нөхөрлөл, хамт өнгөрүүлсэн мөчийн дулааныг ELLA хадгална.',
  valueSubs: ['Харилцаа эндээс эхэлдэг.', 'Гэрээсээ хол ч өөрийнх гэж мэдрэх газар.', 'Удаан хадгалмаар эрхэм мөчүүд.'],
  story: [
    'Элла арван долоон насандаа Хятадаас гарч, Америкт ганцаараа амьдралаа босгосон.',
    'Олон улсаар олон жил аялсны эцэст тэрээр Солонгост үлджээ.',
    'K-LONGEVITY-аар дамжин тэрээр өөрийх нь адил танил бус оронд ирсэн хүмүүстэй учирсан. Тэр учралуудаа хадгалмаар санагдаж, үнэртэнд шингээжээ.',
  ],
  filmsH: 'Хоёр кино, нэг дурсамж.',
  filmsP: '1980-аад оны 35мм хальсны дулаанаар: байгалийн гэрэл, намуун төгөлдөр хуур, хоорондох мөчүүд.',
  filmSubs: ['Мэдрэхүйн дурсамж', 'Учралын түүх'],
  play: 'Кино үзэх',
  editionH: 'Шил, мод, крафт.',
  editionP: 'Тунгалаг шил сав, модон таг, цаасан шошго. Илүүц юм нэмээгүй.',
  editionSubs: ['Крафт шошго', 'Цагаан шошго'],
  scentH: 'Хүйтэн нарснаас голомтын дулаан руу.',
  scentP: 'Эхэндээ сэрүүн, тод; удалгүй утаа, давирхай болон хувирч; эцэстээ арьсанд үлдэх дулаан болж тогтоно.',
  tiers: ['Эхний нот', 'Голын нот', 'Суурь нот'],
  specKeys: ['Багтаамж', 'Сав', 'Шошго', 'Хэнд зориулсан'],
  specVals: ['Тунгалаг шил, модон таг', 'Крафт эсвэл цагаан цаас', 'K-LONGEVITY-ийн зочид, түншүүд'],
  giftH: 'Хамт өнгөрүүлсэн цагийг бэлэглэнэ.',
  giftP: 'ELLA бол K-LONGEVITY-д ирсэн гадаадын зочид, түншүүдэд Солонгост хамт өнгөрүүлсэн цагийг бэлэглэхээр бэлтгэсэн үнэртэн юм. Дэлгэрэнгүйг бидэнд бичиж асуугаарай.',
  giftCta: 'ELLA-ийн талаар асуух',
  giftCta2: 'K-LONGEVITY-ийн тухай',
  note: 'Энэ хуудасны амьдралын хэв маягийн зургууд нь тайзнаа бүтээсэн брэндийн дүрслэл юм. ELLA бол үнэртэн бөгөөд эмчилгээний зориулалтгүй.',
}

const vi: Copy = {
  title: 'ELLA by K-LONGEVITY | Hương thơm để nhớ',
  desc: 'ELLA là nước hoa đặc trưng của K-LONGEVITY: phiên bản quà tặng lưu giữ niềm tin, cảm giác thuộc về và những kỷ niệm tại Hàn Quốc. Xem phim sản phẩm và phim nguồn cội. Hương tiêu đen, thông và than hồng.',
  crumb: 'Quà tặng',
  nav: ['Câu chuyện', 'Phim', 'Phiên bản'],
  back: 'K-LONGEVITY',
  cta1: 'Xem phim',
  cta2: 'Đọc câu chuyện',
  taglineSub: 'Hương thơm lưu giữ khoảnh khắc đáng nhớ.',
  campaignSub: 'Nơi ký ức trở thành hương thơm.',
  essenceH: 'Ký ức và cảm giác thuộc về, trong một hương thơm.',
  essenceP: 'ELLA lưu giữ điều nảy sinh giữa những người gặp nhau nơi xa xứ: niềm tin, tình bạn và hơi ấm của một khoảnh khắc chung.',
  valueSubs: ['Mọi mối quan hệ đều bắt đầu từ đây.', 'Một nơi như của riêng bạn, dù xa quê hương.', 'Những khoảnh khắc đáng giữ thật lâu.'],
  story: [
    'Ella rời Trung Quốc năm mười bảy tuổi và tự gây dựng cuộc sống ở Mỹ.',
    'Sau nhiều năm đi qua hết nước này đến nước khác, cô ở lại Hàn Quốc.',
    'Qua K-LONGEVITY, cô gặp những người cũng vừa đặt chân đến một đất nước xa lạ như mình. Cô muốn giữ lại những cuộc gặp ấy. Và cô đưa chúng vào một hương thơm.',
  ],
  filmsH: 'Hai bộ phim, một ký ức.',
  filmsP: 'Quay với hơi ấm của phim nhựa 35mm thập niên 1980: ánh sáng tự nhiên, tiếng dương cầm tĩnh lặng và những khoảnh khắc ở giữa.',
  filmSubs: ['Ký ức của giác quan.', 'Câu chuyện của những người đã gặp nhau.'],
  play: 'Xem phim',
  editionH: 'Thủy tinh, gỗ và giấy kraft.',
  editionP: 'Chai thủy tinh trong, nắp gỗ và nhãn giấy. Không thêm gì không cần thiết.',
  editionSubs: ['Nhãn kraft', 'Nhãn ngà'],
  scentH: 'Thông lạnh, rồi than hồng.',
  scentP: 'Mở đầu sắc và mát, chuyển sang khói và nhựa cây, rồi lắng lại thành hơi ấm đọng trên da.',
  tiers: ['Hương đầu', 'Hương giữa', 'Hương cuối'],
  specKeys: ['Dung tích', 'Chai', 'Nhãn', 'Dành cho'],
  specVals: ['Thủy tinh trong, nắp gỗ', 'Giấy kraft hoặc ngà', 'Khách và đối tác của K-LONGEVITY'],
  giftH: 'Một cách trao lại thời gian ta đã chia sẻ.',
  giftP: 'ELLA được chuẩn bị như một món quà cho khách và đối tác nước ngoài đã cùng K-LONGEVITY trải qua thời gian tại Hàn Quốc. Nếu muốn biết thêm, hãy viết cho chúng tôi.',
  giftCta: 'Hỏi về ELLA',
  giftCta2: 'Về K-LONGEVITY',
  note: 'Hình ảnh đời thường trên trang này là hình ảnh thương hiệu được dàn dựng. ELLA là nước hoa và không có mục đích y tế.',
}

const ar: Copy = {
  title: 'ELLA by K-LONGEVITY | عطر يبقى في الذاكرة',
  desc: 'ELLA هو العطر المميّز من K-LONGEVITY: إصدار هدية يحفظ الثقة والانتماء والذكريات التي جمعتنا في كوريا. شاهد فيلم المنتج وفيلم الحكاية. نفحات الفلفل الأسود والصنوبر والجمر.',
  crumb: 'هدايا',
  nav: ['الحكاية', 'الأفلام', 'الإصدار'],
  back: 'K-LONGEVITY',
  cta1: 'شاهد الأفلام',
  cta2: 'اقرأ الحكاية',
  taglineSub: 'عطر يحفظ اللحظة التي نودّ تذكّرها.',
  campaignSub: 'حيث تتحوّل الذكريات إلى عطر.',
  essenceH: 'الذاكرة والانتماء في عطر.',
  essenceP: 'يحفظ ELLA ما ينشأ بين أشخاص التقوا بعيدًا عن أوطانهم: الثقة والصداقة ودفء لحظة جمعتهم.',
  valueSubs: ['من هنا تبدأ كل علاقة.', 'مكان تشعر أنه لك، وإن كنت بعيدًا عن بيتك.', 'لحظات تستحق أن تبقى طويلًا.'],
  story: [
    'غادرت إيلا الصين في السابعة عشرة وبنت حياتها في الولايات المتحدة وحدها.',
    'وبعد سنوات من التنقّل بين البلدان، استقرّت في كوريا.',
    'ومن خلال K-LONGEVITY التقت بأشخاص وصلوا مثلها إلى بلد غريب عنهم. أرادت أن تحفظ تلك اللقاءات، فوضعتها في عطر.',
  ],
  filmsH: 'فيلمان وذاكرة واحدة.',
  filmsP: 'صُوّرا بدفء فيلم 35 مم من ثمانينيات القرن الماضي: ضوء طبيعي وبيانو هادئ واللحظات بينهما.',
  filmSubs: ['ذاكرة الحواس', 'حكاية أشخاص التقوا'],
  play: 'تشغيل الفيلم',
  editionH: 'زجاج وخشب وورق كرافت.',
  editionP: 'قارورة زجاجية شفافة وغطاء خشبي وملصق ورقي. لا شيء زائد عن الحاجة.',
  editionSubs: ['ملصق كرافت', 'ملصق عاجي'],
  scentH: 'من صنوبر بارد إلى جمر دافئ.',
  scentP: 'يبدأ حادًّا باردًا، ثم يتحوّل إلى دخان وراتنج، ويستقرّ أخيرًا على دفء يبقى على البشرة.',
  tiers: ['النفحات العليا', 'النفحات الوسطى', 'النفحات الأساسية'],
  specKeys: ['الحجم', 'القارورة', 'الملصق', 'مُعدّ لـ'],
  specVals: ['زجاج شفاف وغطاء خشبي', 'ورق كرافت أو عاجي', 'ضيوف K-LONGEVITY وشركاؤها'],
  giftH: 'طريقة لإهداء الوقت الذي جمعنا.',
  giftP: 'أُعدّ ELLA هدية لضيوف K-LONGEVITY وشركائها القادمين من الخارج ممن أمضوا وقتًا معنا في كوريا. إن أردت معرفة المزيد، راسلنا.',
  giftCta: 'استفسر عن ELLA',
  giftCta2: 'عن K-LONGEVITY',
  note: 'الصور الحياتية في هذه الصفحة صور علامة تجارية مُعدّة للتصوير. ELLA عطر وليس له غرض طبي.',
}

const th: Copy = {
  title: 'ELLA by K-LONGEVITY | กลิ่นที่ควรค่าแก่การจดจำ',
  desc: 'ELLA คือน้ำหอมซิกเนเจอร์ของ K-LONGEVITY รุ่นของขวัญที่เก็บความไว้วางใจ ความรู้สึกเป็นส่วนหนึ่ง และความทรงจำในเกาหลีเอาไว้ ชมภาพยนตร์สินค้าและภาพยนตร์ที่มาของแบรนด์ กลิ่นพริกไทยดำ สน และถ่านที่ยังอุ่น',
  crumb: 'ของที่ระลึก',
  nav: ['เรื่องราว', 'ภาพยนตร์', 'เอดิชัน'],
  back: 'K-LONGEVITY',
  cta1: 'ชมภาพยนตร์',
  cta2: 'อ่านเรื่องราว',
  taglineSub: 'กลิ่นที่เก็บช่วงเวลาที่อยากจดจำเอาไว้',
  campaignSub: 'ที่ซึ่งความทรงจำกลายเป็นกลิ่นหอม',
  essenceH: 'ความทรงจำและการเป็นส่วนหนึ่ง ในกลิ่นหอมหนึ่งขวด',
  essenceP: 'ELLA เก็บสิ่งที่เกิดขึ้นระหว่างผู้คนที่พบกันไกลบ้าน ทั้งความไว้วางใจ มิตรภาพ และความอบอุ่นของช่วงเวลาที่มีร่วมกัน',
  valueSubs: ['ทุกความสัมพันธ์เริ่มต้นที่นี่', 'ที่ที่รู้สึกเป็นของเรา แม้อยู่ไกลบ้าน', 'ช่วงเวลาที่ควรเก็บไว้นาน ๆ'],
  story: [
    'เอลลาออกจากจีนตอนอายุสิบเจ็ด และสร้างชีวิตของตัวเองขึ้นในสหรัฐอเมริกา',
    'หลังเดินทางจากประเทศหนึ่งไปอีกประเทศหนึ่งอยู่หลายปี เธอเลือกอยู่ที่เกาหลี',
    'ที่ K-LONGEVITY เธอได้พบผู้คนที่เพิ่งมาถึงดินแดนที่ไม่คุ้นเคยเช่นเดียวกับเธอ เธออยากเก็บการพบกันเหล่านั้นไว้ จึงใส่มันลงในกลิ่นหอม',
  ],
  filmsH: 'สองภาพยนตร์ หนึ่งความทรงจำ',
  filmsP: 'ถ่ายด้วยความอบอุ่นของฟิล์ม 35 มม. ยุค 1980 ทั้งแสงธรรมชาติ เสียงเปียโนเบา ๆ และช่วงเวลาระหว่างนั้น',
  filmSubs: ['ความทรงจำของประสาทสัมผัส', 'เรื่องราวของผู้คนที่ได้พบกัน'],
  play: 'เล่นภาพยนตร์',
  editionH: 'แก้ว ไม้ และกระดาษคราฟท์',
  editionP: 'ขวดแก้วใส ฝาไม้ และฉลากกระดาษ ไม่เพิ่มสิ่งที่ไม่จำเป็น',
  editionSubs: ['ฉลากคราฟท์', 'ฉลากสีงาช้าง'],
  scentH: 'จากสนเย็น สู่ถ่านที่ยังอุ่น',
  scentP: 'เปิดตัวคมและเย็น เปลี่ยนเป็นกลิ่นควันและยางไม้ แล้วค่อยลงเอยด้วยไออุ่นที่ติดอยู่บนผิว',
  tiers: ['กลิ่นแรก', 'กลิ่นกลาง', 'กลิ่นท้าย'],
  specKeys: ['ปริมาณ', 'ขวด', 'ฉลาก', 'สำหรับ'],
  specVals: ['แก้วใส ฝาไม้', 'กระดาษคราฟท์หรือสีงาช้าง', 'แขกและพันธมิตรของ K-LONGEVITY'],
  giftH: 'วิธีมอบช่วงเวลาที่เรามีร่วมกัน',
  giftP: 'ELLA จัดเตรียมไว้เป็นของขวัญสำหรับแขกและพันธมิตรจากต่างประเทศที่ใช้เวลาร่วมกับ K-LONGEVITY ในเกาหลี หากต้องการทราบเพิ่มเติม กรุณาติดต่อเรา',
  giftCta: 'สอบถามเกี่ยวกับ ELLA',
  giftCta2: 'เกี่ยวกับ K-LONGEVITY',
  note: 'ภาพไลฟ์สไตล์ในหน้านี้เป็นภาพแบรนด์ที่จัดฉากขึ้น ELLA เป็นน้ำหอมและไม่มีวัตถุประสงค์ทางการแพทย์',
}

const COPY: Partial<Record<Lang, Copy>> = { en, ko, ja, zh, mn, vi, ar, th }
export const ellaCopy = (l: Lang): Copy => COPY[l] ?? en

// 언어별 세리프 (제목용). Playfair Display 는 라틴·베트남어·키릴을 지원하므로 en·vi·mn 은 추가 폰트가 없습니다.
const SERIF_URL: Partial<Record<Lang, string>> = {
  ko: 'Noto+Serif+KR:wght@400;500',
  ja: 'Noto+Serif+JP:wght@400;500',
  zh: 'Noto+Serif+SC:wght@400;500',
  th: 'Noto+Serif+Thai:wght@400;500',
  ar: 'Noto+Naskh+Arabic:wght@400;500',
}
const SERIF_FAM: Partial<Record<Lang, string>> = {
  ko: "'Noto Serif KR',",
  ja: "'Noto Serif JP',",
  zh: "'Noto Serif SC',",
  th: "'Noto Serif Thai',",
  ar: "'Noto Naskh Arabic',",
}

// 브랜드 가이드 팔레트: Espresso #241A15 · Ivory #F4EADB · Kraft #B78B5A · Amber #C99864
export const ellaCss = (lang: Lang) => `<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Mrs+Saint+Delafield&display=swap" rel="stylesheet">
${SERIF_URL[lang] ? `<link href="https://fonts.googleapis.com/css2?family=${SERIF_URL[lang]}&display=swap" rel="stylesheet">` : ''}
<style>
body.ella{--es:#241A15;--iv:#F4EADB;--kr:#B78B5A;--am:#C99864;--es2:#33261F;--mut:#8A7566;--pf:'Playfair Display',${SERIF_FAM[lang] || ''}Georgia,serif;background:var(--iv);color:var(--es);font-family:'Jost','Noto Sans KR','Noto Sans JP','Noto Sans SC','Noto Sans Thai','Noto Sans Arabic','Noto Sans',system-ui,sans-serif;font-weight:400;line-height:1.7}
.ella main{padding:0}
.ella .pf{font-family:var(--pf)}
.ella .ek{font-family:'Jost',sans-serif;font-size:12px;letter-spacing:.32em;text-transform:uppercase;color:var(--kr);font-weight:500;margin:0 0 18px}
.ella h1,.ella h2,.ella h3{font-family:var(--pf);font-weight:400;margin:0}
.ella h2{font-size:clamp(30px,4.4vw,52px);line-height:1.18;letter-spacing:-.005em}
.ella .in{max-width:1180px;margin:0 auto;padding:0 28px}
.ebar{position:absolute;top:0;left:0;right:0;z-index:5;color:var(--iv)}
.ebar .in{display:flex;align-items:center;justify-content:space-between;height:76px;gap:16px}
.ebar a{color:var(--iv);text-decoration:none;font-size:12.5px;letter-spacing:.2em;text-transform:uppercase;opacity:.82}
.ebar a:hover{opacity:1;color:var(--am)}
.ebar .wm{display:flex;flex-direction:column;line-height:1;opacity:1;flex:0 0 auto}
.ebar .wm b{font-family:'Playfair Display',serif;font-weight:400;font-size:28px;letter-spacing:0;text-transform:none}
.ebar .wm i{font-style:normal;font-size:8.5px;letter-spacing:.34em;margin-top:5px}
.ebar nav{display:flex;gap:26px;align-items:center;flex-wrap:nowrap}
.ella .lsw{margin:0;border:1px solid rgba(244,234,219,.4);background:transparent;color:var(--iv);border-radius:99px;padding:6px 12px;font-size:12.5px;font-family:'Jost',sans-serif;cursor:pointer;flex:0 0 auto}
.ella .lsw option{background:var(--es);color:var(--iv)}
.ehero{position:relative;background:var(--es);color:var(--iv);overflow:hidden}
.ehero .in{display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:center;min-height:min(100vh,900px);padding-top:96px;padding-bottom:56px}
.ehero h1{font-family:'Playfair Display',serif;font-size:clamp(96px,15vw,208px);line-height:.86;letter-spacing:-.02em;margin:0}
.ehero .by{font-size:clamp(11px,1.1vw,14px);letter-spacing:.46em;margin:22px 0 40px;padding-inline-start:6px;text-transform:uppercase}
.ehero .tg{font-family:'Playfair Display',serif;font-style:italic;font-size:clamp(24px,2.9vw,38px);line-height:1.25;margin:0 0 10px}
.ehero .ts{color:rgba(244,234,219,.72);font-size:16px;margin:0 0 38px}
.ebtns{display:flex;gap:14px;flex-wrap:wrap}
.ebtn{display:inline-block;padding:14px 28px;border-radius:99px;background:var(--iv);color:var(--es)!important;text-decoration:none;font-size:12.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:500;border:1px solid var(--iv);transition:background .25s,color .25s}
.ebtn:hover{background:var(--am);border-color:var(--am)}
.ebtn.gh{background:transparent;color:var(--iv)!important;border-color:rgba(244,234,219,.45)}
.ebtn.gh:hover{background:transparent;border-color:var(--am);color:var(--am)!important}
.ebtn.dk{background:var(--es);border-color:var(--es);color:var(--iv)!important}
.ebtn.dk:hover{background:var(--es2)}
.ebtn.ln{background:transparent;border-color:rgba(36,26,21,.35);color:var(--es)!important}
.eshot{position:relative;border-radius:4px;overflow:hidden;aspect-ratio:4/5;max-height:76vh;justify-self:end;width:100%;max-width:520px;box-shadow:0 40px 90px rgba(0,0,0,.45)}
.eshot img{width:100%;height:100%;object-fit:cover;display:block;animation:ezoom 18s ease-in-out infinite alternate}
.eshot::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,236,200,.22) 50%,transparent 65%);background-size:300% 100%;animation:esweep 9s ease-in-out infinite;mix-blend-mode:screen;pointer-events:none}
@keyframes ezoom{from{transform:scale(1)}to{transform:scale(1.06)}}
@keyframes esweep{0%{background-position:120% 0}60%,100%{background-position:-60% 0}}
.egrain::before{content:"";position:absolute;inset:0;opacity:.11;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");mix-blend-mode:overlay;z-index:1}
.ehero .in,.ebar{z-index:2}.ehero .in{position:relative}
.ecamp{text-align:center;padding:clamp(84px,11vw,150px) 0}
.ecamp .sc{font-family:'Mrs Saint Delafield',cursive;font-size:clamp(46px,6vw,78px);color:var(--kr);line-height:1;margin:0 0 6px}
.ecamp h2{font-family:'Playfair Display',serif;font-style:italic;font-size:clamp(34px,5.6vw,72px);max-width:13em;margin:0 auto}
.ecamp p.s{margin:22px 0 0;color:var(--mut);font-size:17px}
.esec{padding:clamp(64px,8vw,116px) 0}
.ehead{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:end;margin-bottom:48px}
.ehead p{margin:0;font-size:17px;color:#5B4A3F;max-width:34em}
.evals{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.evals figure{margin:0;position:relative;overflow:hidden;border-radius:4px;aspect-ratio:4/5;background:var(--es)}
.evals img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s ease}
.evals figure:hover img{transform:scale(1.04)}
.evals figcaption{position:absolute;left:0;right:0;bottom:0;padding:80px 24px 24px;color:var(--iv);background:linear-gradient(transparent,rgba(36,26,21,.86))}
.evals figcaption b{display:block;font-family:'Playfair Display',serif;font-weight:400;font-style:italic;font-size:32px;line-height:1.1}
.evals figcaption span{font-size:15px;opacity:.86}
.evals figure:nth-child(2){transform:translateY(34px)}
.estory{position:relative;background:var(--es);color:var(--iv);overflow:hidden}
.estory video,.estory .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5}
.estory::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(36,26,21,.94) 0%,rgba(36,26,21,.72) 48%,rgba(36,26,21,.28) 100%)}
[dir=rtl] .estory::after{background:linear-gradient(270deg,rgba(36,26,21,.94) 0%,rgba(36,26,21,.72) 48%,rgba(36,26,21,.28) 100%)}
.estory .in{position:relative;z-index:2;padding-top:clamp(84px,11vw,160px);padding-bottom:clamp(84px,11vw,160px)}
.estory .tx{max-width:560px}
.estory h2{font-family:'Playfair Display',serif;font-style:italic;margin-bottom:30px}
.estory p{font-size:18px;line-height:1.85;margin:0 0 18px;color:rgba(244,234,219,.9)}
.estory .sg{font-family:'Mrs Saint Delafield',cursive;font-size:74px;color:var(--am);line-height:1;margin:22px 0 0;direction:ltr}
.efilms{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.efilm{margin:0}
.eyt{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;padding:0;cursor:pointer;background:var(--es) center/cover no-repeat;border-radius:4px;overflow:hidden}
.eyt::before{content:"";position:absolute;inset:0;background:rgba(36,26,21,.18);transition:background .3s}
.eyt:hover::before{background:rgba(36,26,21,0)}
.eyt .pl{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;border:1px solid rgba(244,234,219,.9);background:rgba(36,26,21,.35);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.eyt .pl::after{content:"";position:absolute;left:31px;top:25px;border-left:19px solid var(--iv);border-top:13px solid transparent;border-bottom:13px solid transparent}
.efilm figcaption{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:16px 2px 0}
.efilm figcaption em{font-style:normal;font-size:11.5px;letter-spacing:.26em;text-transform:uppercase;color:var(--kr);font-weight:500}
.efilm figcaption b{font-family:'Playfair Display',serif;font-style:italic;font-weight:400;font-size:24px;display:block}
.efilm figcaption span{font-size:14.5px;color:var(--mut)}
.efilm figcaption a{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--es);white-space:nowrap}
.eed{background:#EDE0CD}
.eedg{display:grid;grid-template-columns:1fr 1fr .9fr;gap:22px;align-items:start}
.eedg figure{margin:0}
.eedg img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:4px;display:block}
.eedg figcaption{padding-top:12px;font-size:12px;letter-spacing:.24em;text-transform:uppercase}
.eedg figcaption span{display:block;color:var(--mut);letter-spacing:.04em;text-transform:none;font-size:14px;margin-top:2px}
.especs{margin:0;padding:6px 0 0}
.especs div{display:flex;justify-content:space-between;gap:18px;padding:16px 0;border-bottom:1px solid rgba(36,26,21,.16);font-size:15.5px}
.especs dt{font-size:11.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--mut);padding-top:3px;flex:0 0 auto}
.especs dd{margin:0;text-align:end}
.especs dd[dir=ltr]{unicode-bidi:isolate}
.escent{position:relative;background:var(--es);color:var(--iv);overflow:hidden}
.escent img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.42}
.escent::after{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 40%,rgba(36,26,21,.62) 0%,rgba(36,26,21,.9) 70%)}
.escent .in{position:relative;z-index:2;padding:clamp(72px,9vw,128px) 28px;text-align:center}
.escent h2{margin:0 auto;max-width:14em}
.escent .sub{color:rgba(244,234,219,.76);font-size:17px;margin:18px auto 0;max-width:34em}
.enotes{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin:56px 0 0;text-align:center}
.enotes div{padding:0 18px;border-inline-start:1px solid rgba(244,234,219,.2)}
.enotes div:first-child{border-inline-start:0}
.enotes dt{font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:var(--am);margin:0 0 16px;font-weight:500}
.enotes dd{margin:0;font-family:'Playfair Display',serif;font-size:clamp(17px,1.6vw,21px);line-height:2;color:rgba(244,234,219,.94)}
.eband{position:relative;overflow:hidden;background:var(--es)}
.eband img{width:100%;height:clamp(260px,42vw,560px);object-fit:cover;display:block;opacity:.92}
.egift .in{display:grid;grid-template-columns:.8fr 1.2fr;gap:56px;align-items:center}
.egift img{width:100%;height:auto;border-radius:4px;display:block}
.egift p{font-size:17.5px;color:#5B4A3F;margin:20px 0 30px;max-width:32em}
.enote{font-size:12.5px;color:var(--mut);text-align:center;padding:0 28px 44px;margin:0}
.ella footer.site{background:var(--es);color:rgba(244,234,219,.6);border-top:0}
.ella footer.site .reg{color:rgba(244,234,219,.82)}
.ella footer.site a{color:var(--am)}
.erv{opacity:0;transform:translateY(22px);transition:opacity 1s ease,transform 1s ease}
.erv.on{opacity:1;transform:none}
@media(max-width:980px){.ebar nav a.hm{display:none}.ebar nav{gap:14px}}
@media(max-width:860px){
.ehero .in{grid-template-columns:1fr;gap:34px;min-height:0;padding-top:104px;padding-bottom:44px}
.eshot{justify-self:center;max-height:none;max-width:440px}
.ehead{grid-template-columns:1fr;gap:16px;margin-bottom:30px}
.evals{grid-template-columns:1fr;gap:14px}.evals figure{aspect-ratio:5/4}.evals figure:nth-child(2){transform:none}
.efilms{grid-template-columns:1fr;gap:34px}
.enotes{grid-template-columns:1fr;gap:34px}.enotes div{border-inline-start:0;padding:0}.enotes dd{line-height:1.9}
.eedg{grid-template-columns:1fr 1fr}.eedg .especs{grid-column:1/-1}
.egift .in{grid-template-columns:1fr;gap:28px}
.estory::after,[dir=rtl] .estory::after{background:rgba(36,26,21,.78)}
}
@media(prefers-reduced-motion:reduce){.eshot img,.eshot::after{animation:none}.erv{opacity:1;transform:none;transition:none}}
</style>`
