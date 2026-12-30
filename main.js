/* ===== 여기만 수정하자 ===== */
const LINKS = { insta: "https://instagram.com/rohraeng", blog: "https://blog.naver.com/rohraeng" };
// 작품 추가: { art: "images/art-02.jpg", pattern: "images/pattern-02.jpg" },
const WORKS = {
  work1: [ 
    { art:"works1/r-01.jpg" , pattern: "works1/w-01.jpg" },
    { art:"works1/r-02.jpg" , pattern: "works1/w-02.jpg" },
    { art:"works1/r-03.jpg" , pattern: "works1/w-03.jpg" },
    { art:"works1/r-04.jpg" , pattern: "works1/w-04.jpg" },
    { art:"works1/r-05.jpg" , pattern: "works1/w-05.jpg" },
    { art:"works1/r-06.jpg" , pattern: "works1/w-06.jpg" },
    { art:"works1/r-07.jpg" , pattern: "works1/w-07.jpg" },
    { art:"works1/r-08.jpg" , pattern: "works1/w-08.jpg" }

   ],
  work2: [ 
    { art: "works2/w-01.jpg", pattern: "works2/d-01.jpg" },
    { art: "works2/w-02.jpg", pattern: "works2/d-02.jpg" },
    { art: "works2/w-03.jpg", pattern: "works2/d-03.jpg" },
    { art: "works2/w-04.jpg", pattern: "works2/d-04.jpg" },
    { art: "works2/w-05.jpg", pattern: "works2/d-05.jpg" },
    { art: "works2/w-06.jpg", pattern: "works2/d-06.jpg" },
    { art: "works2/w-07.jpg", pattern: "works2/d-07.jpg" },
    { art: "works2/w-08.jpg", pattern: "works2/d-08.jpg" },
    { art: "works2/w-09.jpg", pattern: "works2/d-09.jpg" },
    { art: "works2/w-10.jpg", pattern: "works2/d-10.jpg" },
   ]
};
// 작품 넣는 회색 빈 칸 갯수 많을 때는 더 늘리기
const MIN_CARDS = {
  work1: 8,
  work2: 10
};
 

/* ============================ */

const $ = s => document.querySelector(s);
const MENU = { home: "home", work1: "work1", work2: "work2", contact: "contact me" };
const dialog = $("dialog");
$("#insta").href = LINKS.insta;
$("#blog").href = LINKS.blog;

function show() {
  const page = MENU[location.hash.slice(1)] ? location.hash.slice(1) : "home";
  $("#home").hidden = page !== "home";
  $("#inner").hidden = page === "home";
  $("nav").innerHTML = Object.keys(MENU).filter(k => k !== page).map(k =>
    `<a class="frame" href="#${k}"><img src="images/nav-${k}.jpg" alt=""><span>${MENU[k]}</span></a>`).join("");
  const isWork = page in WORKS;
  $(".grid").hidden = !isWork;
  $(".about").hidden = $("footer").hidden = page !== "contact";
  $(".grid").replaceChildren();
  if (isWork) {
    const list = [...WORKS[page]].reverse();
    const total = Math.max(MIN_CARDS[page], list.length);
    for (let i = 0; i < total; i++) {
      const w = list[i];
      const card = document.createElement(w ? "button" : "div");
      card.className = "card";
      if (w) {
        card.innerHTML = `<img src="${w.art}" alt="${page} ${i + 1}">`;
        card.onclick = () => { $("#art").src = w.art; $("#pat").src = w.pattern; dialog.showModal(); };
      }
      $(".grid").append(card);
    }
  }
  if (dialog.open) dialog.close();
  scrollTo(0, 0);
}
$(".close").onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
addEventListener("hashchange", show);
show();