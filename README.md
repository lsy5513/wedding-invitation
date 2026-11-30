# 모바일 청첩장

빌드 없는 정적 웹페이지. 내용은 `config.js`만 고치면 된다.

## 할 일
1. `config.js` — 이름·혼주·일시·장소·계좌·인사말 입력
2. `images/` — `cover.jpg`(세로 3:4), `photo1.jpg`…, `map.jpg`(약도) 넣기
3. `index.html` 위쪽 `og:` 태그 — 카톡 미리보기 제목·설명·이미지 주소 수정
4. (선택) 카카오톡 공유: developers.kakao.com에서 앱 생성 → JavaScript 키를 `kakaoJsKey`에,
   플랫폼 > Web에 배포 도메인 등록
5. (선택) 참석 여부: 구글 폼 링크를 `rsvpUrl`에

## 미리보기
```
py -3 -m http.server 8000
```
→ 브라우저에서 http://localhost:8000 (F12 → 모바일 보기)

## 배포 (GitHub Pages)
GitHub에 `wedding-invitation` 저장소 생성 → push → Settings > Pages > Branch: main
→ `https://<아이디>.github.io/wedding-invitation/`

사진 용량은 장당 500KB 이하로 줄이면 카톡에서 빨리 열린다.
