// ============================================================
//  청첩장 내용은 이 파일만 고치면 됩니다.
// ============================================================
window.WEDDING = {
  groom: { name: "신랑이름", father: "아버지", mother: "어머니", order: "장남" },
  bride: { name: "신부이름", father: "아버지", mother: "어머니", order: "장녀" },

  // 예식 일시 (24시간제, 한국 시간)
  date: "2027-05-15T12:30:00+09:00",

  venue: {
    name: "OO웨딩홀",
    hall: "3층 그랜드홀",
    address: "서울특별시 OO구 OO로 123",
    tel: "02-000-0000",
    // 지도 앱에서 장소를 검색해 공유 링크를 붙여 넣으세요
    naverMap: "https://map.naver.com/",
    kakaoMap: "https://map.kakao.com/",
    tmap: "",
    mapImage: "images/map.jpg", // 약도 이미지 (없으면 "" 로)
  },

  greeting: `서로 마주 보며 다져온 사랑을
이제 함께 한곳을 바라보며
걸어가고자 합니다.

저희 두 사람의 새로운 시작을
축복해 주시면 감사하겠습니다.`,

  transport: [
    { title: "지하철", body: "O호선 OO역 O번 출구 도보 5분" },
    { title: "버스", body: "OO정류장 하차 — 간선 000, 지선 0000" },
    { title: "주차", body: "건물 지하 주차장 2시간 무료" },
  ],

  // 갤러리: images/ 폴더에 사진을 넣고 파일명을 적으세요
  gallery: [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
  ],
  coverImage: "images/cover.jpg",

  accounts: {
    groom: [
      { who: "신랑", bank: "OO은행", number: "000-0000-0000", holder: "신랑이름" },
      { who: "신랑 아버지", bank: "OO은행", number: "000-0000-0000", holder: "아버지" },
    ],
    bride: [
      { who: "신부", bank: "OO은행", number: "000-0000-0000", holder: "신부이름" },
      { who: "신부 어머니", bank: "OO은행", number: "000-0000-0000", holder: "어머니" },
    ],
  },

  // 참석 여부 응답 링크 (구글 폼 등). 없으면 "" 로 두면 섹션이 숨겨집니다.
  rsvpUrl: "",

  // 카카오톡 공유 버튼: https://developers.kakao.com 에서 앱을 만들고 JavaScript 키를 넣으세요.
  // 비워 두면 카카오 버튼은 숨겨지고 '링크 복사'만 보입니다.
  kakaoJsKey: "",
};
