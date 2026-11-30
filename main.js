(function () {
  const W = window.WEDDING;
  const $ = (id) => document.getElementById(id);
  const d = new Date(W.date);
  const DOW = ["일", "월", "화", "수", "목", "금", "토"];

  // 한국 시간 기준 날짜 요소
  const kst = new Date(d.getTime() + 9 * 3600 * 1000);
  const Y = kst.getUTCFullYear(), M = kst.getUTCMonth() + 1, D = kst.getUTCDate();
  const h = kst.getUTCHours(), m = kst.getUTCMinutes();
  const dow = DOW[kst.getUTCDay()];
  const timeStr = `${h < 12 ? "오전" : h === 12 ? "낮" : "오후"} ${h > 12 ? h - 12 : h}시${m ? ` ${m}분` : ""}`;

  // 커버
  $("coverImg").src = W.coverImage;
  $("groomName").textContent = W.groom.name;
  $("brideName").textContent = W.bride.name;
  $("coverDate").textContent = `${Y}. ${M}. ${D}. ${dow}요일 ${timeStr}`;
  $("coverVenue").textContent = `${W.venue.name} ${W.venue.hall}`;

  // 인사말·혼주
  $("greeting").textContent = W.greeting;
  const parentLine = (p) => `${p.father} · ${p.mother}의 ${p.order} <b>${p.name}</b>`;
  $("groomParents").innerHTML = parentLine(W.groom);
  $("brideParents").innerHTML = parentLine(W.bride);

  // 달력
  $("dateLong").textContent = `${Y}년 ${M}월 ${D}일 ${dow}요일 ${timeStr}`;
  const cal = $("calendar");
  DOW.forEach((x, i) => cal.insertAdjacentHTML("beforeend", `<div class="dow${i === 0 ? " sun" : ""}">${x}</div>`));
  const first = new Date(Date.UTC(Y, M - 1, 1)).getUTCDay();
  const last = new Date(Date.UTC(Y, M, 0)).getUTCDate();
  for (let i = 0; i < first; i++) cal.insertAdjacentHTML("beforeend", "<div></div>");
  for (let day = 1; day <= last; day++) {
    const col = (first + day - 1) % 7;
    const cls = ["day", col === 0 ? "sun" : "", day === D ? "today" : ""].join(" ");
    cal.insertAdjacentHTML("beforeend", `<div class="${cls}">${day}</div>`);
  }
  const diff = Math.ceil((d - new Date()) / 86400000);
  $("dday").innerHTML =
    diff > 0 ? `${W.groom.name} ♥ ${W.bride.name}의 결혼식이 <b>${diff}일</b> 남았습니다`
    : diff === 0 ? `오늘은 <b>결혼식 날</b>입니다`
    : `저희 결혼한 지 <b>${-diff}일</b>째입니다`;

  // 갤러리
  const lb = $("lightbox");
  W.gallery.forEach((src) => {
    const img = document.createElement("img");
    img.src = src; img.loading = "lazy"; img.alt = "";
    img.onclick = () => { lb.querySelector("img").src = src; lb.hidden = false; };
    $("gallery").appendChild(img);
  });
  lb.onclick = () => (lb.hidden = true);

  // 오시는 길
  const v = W.venue;
  $("venueName").textContent = `${v.name} ${v.hall}`;
  $("venueAddr").textContent = v.address;
  if (v.tel) { $("venueTel").textContent = v.tel; $("venueTel").href = `tel:${v.tel}`; } else $("venueTel").parentElement.remove();
  if (v.mapImage) $("mapImg").src = v.mapImage; else $("mapImg").remove();
  [["naverMap", v.naverMap], ["kakaoMap", v.kakaoMap], ["tmap", v.tmap]].forEach(([id, url]) => {
    if (url) $(id).href = url; else $(id).remove();
  });
  W.transport.forEach((t) => $("transport").insertAdjacentHTML("beforeend", `<dt>${t.title}</dt><dd>${t.body}</dd>`));

  // 계좌
  const toast = (msg) => { const t = $("toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 1800); };
  const copy = async (text, msg) => {
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast(msg);
  };
  const renderAcc = (list, el) => list.forEach((a) => {
    const row = document.createElement("div");
    row.className = "acc-row";
    row.innerHTML = `<div><small>${a.who}</small>${a.bank} ${a.number}<small>예금주 ${a.holder}</small></div><button>복사</button>`;
    row.querySelector("button").onclick = () => copy(`${a.bank} ${a.number}`, "계좌번호가 복사되었습니다");
    el.appendChild(row);
  });
  renderAcc(W.accounts.groom, $("accGroom"));
  renderAcc(W.accounts.bride, $("accBride"));

  // RSVP
  if (W.rsvpUrl) $("rsvpBtn").href = W.rsvpUrl; else $("rsvpSection").remove();

  // 공유
  $("copyBtn").onclick = () => copy(location.href, "링크가 복사되었습니다");
  if (W.kakaoJsKey && window.Kakao) {
    Kakao.init(W.kakaoJsKey);
    $("kakaoBtn").onclick = () => Kakao.Share.sendDefault({
      objectType: "feed",
      content: {
        title: `${W.groom.name} ♥ ${W.bride.name} 결혼합니다`,
        description: `${Y}년 ${M}월 ${D}일 ${dow}요일 ${timeStr}\n${v.name}`,
        imageUrl: new URL(W.coverImage, location.href).href,
        link: { mobileWebUrl: location.href, webUrl: location.href },
      },
      buttons: [{ title: "청첩장 보기", link: { mobileWebUrl: location.href, webUrl: location.href } }],
    });
  } else {
    $("kakaoBtn").remove();
  }

  // 스크롤 등장 효과
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
  document.querySelectorAll(".fade").forEach((el) => io.observe(el));
})();
