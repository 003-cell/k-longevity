// 문의 채널 설정. 값이 비어 있는 채널은 위젯에서 자동으로 숨겨집니다.
// WhatsApp 번호(국가번호 포함, 숫자만, 예: 821012345678), WeChat ID, LINE 친구 추가 링크(또는 @ID)를 채우면 즉시 노출됩니다.
export const CONTACT = {
  whatsapp: '821067355659', // 예: '821012345678'
  wechatId: 'wxid_vcqg4nhcdrjk12', // 예: 'klongevity'
  lineId: '', // 예: '@klongevity' (lineUrl 이 있으면 lineUrl 을 우선 사용)
  lineUrl: 'https://lin.ee/xmjTVBB', // LINE 공식계정 친구 추가 링크
  kakaoUrl: 'https://open.kakao.com/o/smadC7Zi', // IDEAFIRST 공식 사이트에 공개된 카카오톡 오픈채팅
  phone: '+82-2-3445-3333', // IDEAFIRST 공식 사이트 대표번호
  email: 'ko.longevity@gmail.com',
}

// 운영 주체 · 외국인환자 유치사업자 등록 정보 (서울특별시장 발급 등록증 기준)
export const REG = {
  no: 'A-2026-01-01-07273',
  validFrom: '2026-09-23',
  validTo: '2029-09-22',
  companyKo: '(주)아이디어퍼스트',
  repKo: '윤제우',
  addressKo: '서울특별시 강남구 영동대로 602 (삼성동, 삼성동 미켈란 107) 6층',
  cert: '/static/brand/registration-certificate.webp',
}
