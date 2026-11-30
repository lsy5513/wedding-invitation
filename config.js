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
    tel: "02-562-1121",
    naverMap: "https://map.naver.com/p/entry/place/1106412731",
    kakaoMap: "https://map.kakao.com/link/map/%EB%8D%94%EC%B1%84%ED%94%8C%EC%95%B3%EB%85%BC%ED%98%84,37.5051235,127.0344262",
    tmap: "",
    // 약도 지도 중심 좌표 (OpenStreetMap 기준)
    lat: 37.5051235,
    lng: 127.0344262,
    // 카카오맵 '지도 퍼가기' 코드의 timestamp와 key (비워 두면 기본 지도가 나옵니다)
    kakaoRoughmap: { timestamp: "", key: "" },
  },

  greeting: `서로 마주 보며 다져온 사랑을
이제 함께 한곳을 바라보며
걸어가고자 합니다.

저희 두 사람의 새로운 시작을
축복해 주시면 감사하겠습니다.`,

  transport: [
    { title: "지하철", body: "9호선 언주역 7번 출구에서 도보 약 3분\n2호선 역삼역 6번 출구에서 도보 약 7분" },
    { title: "버스", body: "간선 147·463번, 지선 4211번, 광역 3600·9600번\n‘차병원(역삼방면)’ 정류장 하차 후 도보 약 1분" },
    { title: "주차", body: "건물(와이타워) 주차장 이용 — 주차가 혼잡하니 대중교통을 권해 드립니다\n셔틀버스는 운행하지 않습니다" },
  ],

  // 갤러리: images/gallery/ 사진 (썸네일은 images/gallery/thumb/ 에 같은 이름)
  gallery: [
    "images/gallery/01.jpg",
    "images/gallery/02.jpg",
    "images/gallery/03.jpg",
    "images/gallery/04.jpg",
    "images/gallery/05.jpg",
    "images/gallery/06.jpg",
    "images/gallery/07.jpg",
    "images/gallery/08.jpg",
    "images/gallery/09.jpg",
    "images/gallery/10.jpg",
    "images/gallery/11.jpg",
    "images/gallery/12.jpg",
    "images/gallery/13.jpg",
    "images/gallery/14.jpg",
    "images/gallery/15.jpg",
    "images/gallery/16.jpg",
    "images/gallery/17.jpg",
    "images/gallery/18.jpg",
    "images/gallery/19.jpg",
    "images/gallery/20.jpg",
    "images/gallery/21.jpg",
    "images/gallery/22.jpg",
    "images/gallery/23.jpg",
    "images/gallery/24.jpg",
    "images/gallery/25.jpg",
    "images/gallery/26.jpg",
    "images/gallery/27.jpg",
    "images/gallery/28.jpg",
    "images/gallery/29.jpg",
    "images/gallery/30.jpg",
    "images/gallery/31.jpg",
    "images/gallery/32.jpg",
    "images/gallery/33.jpg",
    "images/gallery/34.jpg",
    "images/gallery/35.jpg",
    "images/gallery/36.jpg",
    "images/gallery/37.jpg",
    "images/gallery/38.jpg",
    "images/gallery/39.jpg",
    "images/gallery/40.jpg",
    "images/gallery/41.jpg",
    "images/gallery/42.jpg",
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
