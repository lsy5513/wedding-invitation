// ============================================================
//  청첩장 내용은 이 파일만 고치면 됩니다.
// ============================================================
window.WEDDING = {
  groom: { name: "이승윤", father: "이상호", mother: "현순희", order: "장남" },
  bride: { name: "김민주", father: "김준호", mother: "심재인", order: "장녀" },

  // 커버 영문 제목
  coverTitle: "Seungyun & Minju",

  // 예식 일시 (24시간제, 한국 시간)
  date: "2027-04-17T15:30:00+09:00",

  venue: {
    name: "더채플앳논현",
    hall: "라메르홀",
    address: "서울특별시 강남구 논현로 549",
    tel: "", // 예식장 대표번호 확인 후 입력
    // 지도 앱에서 장소를 검색해 공유 링크를 붙여 넣으세요
    naverMap: "https://map.naver.com/p/search/%EB%8D%94%EC%B1%84%ED%94%8C%EC%95%B3%EB%85%BC%ED%98%84",
    kakaoMap: "https://map.kakao.com/?q=%EB%8D%94%EC%B1%84%ED%94%8C%EC%95%B3%EB%85%BC%ED%98%84",
    tmap: "",
    mapImage: "images/map.jpg", // 약도 이미지 (없으면 "" 로)
  },

  greeting: `서로 마주 보며 다져온 사랑을
이제 함께 한곳을 바라보며
걸어가고자 합니다.

저희 두 사람의 새로운 시작을
축복해 주시면 감사하겠습니다.`,

  transport: [
    { title: "지하철", body: "9호선 언주역 인근 (출구·도보 시간 확인 후 수정)" },
    { title: "버스", body: "(정류장·노선 확인 후 입력)" },
    { title: "주차", body: "예식장 주차장 이용 (무료 시간 확인 후 수정) — 주차가 혼잡하니 대중교통을 권해 드립니다" },
  ],

  // 갤러리: images/ 폴더에 사진을 넣고 파일명을 적으세요
  gallery: [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg",
  ],
  coverImage: "images/cover.jpg",

  accounts: {
    groom: [
      { who: "신랑", bank: "OO은행", number: "000-0000-0000", holder: "이승윤" },
      { who: "신랑 아버지", bank: "OO은행", number: "000-0000-0000", holder: "이상호" },
    ],
    bride: [
      { who: "신부", bank: "OO은행", number: "000-0000-0000", holder: "김민주" },
      { who: "신부 어머니", bank: "OO은행", number: "000-0000-0000", holder: "심재인" },
    ],
  },

  // 참석 여부 응답 링크 (구글 폼 등). 없으면 "" 로 두면 섹션이 숨겨집니다.
  rsvpUrl: "",

  // 카카오톡 공유 버튼: https://developers.kakao.com 에서 앱을 만들고 JavaScript 키를 넣으세요.
  // 비워 두면 카카오 버튼은 숨겨지고 '링크 복사'만 보입니다.
  kakaoJsKey: "",
};
