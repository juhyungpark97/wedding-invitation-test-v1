import coverPhoto from "./images/optimized/cover.webp"

const base = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`

const themes = [
  {
    id: "rose",
    title: "로즈 가든",
    detail: "지금의 부드럽고 단정한 클래식 테마",
    href: "home/",
    number: "01 · CLASSIC",
  },
  {
    id: "botanical",
    title: "보태니컬",
    detail: "세이지 그린과 둥근 카드로 정원처럼",
    href: "theme1/",
    number: "02 · GARDEN",
  },
  {
    id: "editorial",
    title: "모던 에디토리얼",
    detail: "넓은 사진과 세로 흐름의 잡지 스타일",
    href: "theme2/",
    number: "03 · EDITORIAL",
  },
  {
    id: "film",
    title: "필름 다이어리",
    detail: "따뜻한 종이색과 빈티지 사진 톤",
    href: "theme3/",
    number: "04 · FILM",
  },
]

document.querySelector<HTMLAnchorElement>("#home-link")!.href = `${base}home/`

const list = document.querySelector<HTMLDivElement>("#themes")!
for (const theme of themes) {
  const link = document.createElement("a")
  link.className = `theme ${theme.id}`
  link.href = `${base}${theme.href}`
  link.innerHTML = `<div class="mock"><div class="mock-card"><img src="${coverPhoto}" alt="" /><div class="mock-copy"><small>SAVE THE DATE</small><strong>주형 & 수영</strong><span>두 사람이 함께하는<br />새로운 계절에 초대합니다</span></div></div><span class="mock-number">${theme.number}</span></div><div class="theme-info"><div class="theme-title"><i></i><h2>${theme.title}</h2></div><p>${theme.detail}</p><span class="open">전체 화면으로 보기 ↗</span></div>`
  list.append(link)
}
