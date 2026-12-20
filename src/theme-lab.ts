const THEME_KEYS = [
  "--theme-color",
  "--theme-bg-color",
  "--alt-color",
  "--alt-bg-color",
  "--dark-color",
  "--light-color",
] as const

type ThemeKey = (typeof THEME_KEYS)[number]
type Theme = Record<ThemeKey, string>

const DEFAULT_THEME: Theme = {
  "--theme-color": "#ff8585",
  "--theme-bg-color": "#ffe7e7",
  "--alt-color": "#c28080",
  "--alt-bg-color": "#f4f0f0",
  "--dark-color": "#282c34",
  "--light-color": "#f9f9f9",
}

const PRESETS: { name: string; theme: Theme }[] = [
  { name: "로즈 가든", theme: DEFAULT_THEME },
  {
    name: "세이지 정원",
    theme: {
      "--theme-color": "#718a69",
      "--theme-bg-color": "#eef2e8",
      "--alt-color": "#7d8c72",
      "--alt-bg-color": "#e2e9dc",
      "--dark-color": "#29332b",
      "--light-color": "#fffdf7",
    },
  },
  {
    name: "블루 도자기",
    theme: {
      "--theme-color": "#587ba3",
      "--theme-bg-color": "#edf3f8",
      "--alt-color": "#6d86a2",
      "--alt-bg-color": "#dfe8f0",
      "--dark-color": "#29333d",
      "--light-color": "#fbfcfe",
    },
  },
  {
    name: "라일락",
    theme: {
      "--theme-color": "#94739e",
      "--theme-bg-color": "#f2ecf5",
      "--alt-color": "#81658b",
      "--alt-bg-color": "#e7deeb",
      "--dark-color": "#342d37",
      "--light-color": "#fffaff",
    },
  },
]

const FIELD_LABELS: Record<ThemeKey, string> = {
  "--theme-color": "포인트 색",
  "--theme-bg-color": "페이지 배경",
  "--alt-color": "보조 포인트",
  "--alt-bg-color": "보조 배경",
  "--dark-color": "본문 글자",
  "--light-color": "카드 배경",
}

const storageKey = "wedding-theme-preview-v1"
const iframe = document.querySelector<HTMLIFrameElement>("#invitation-preview")!
const presetsElement = document.querySelector<HTMLDivElement>("#presets")!
const colorsElement = document.querySelector<HTMLDivElement>("#colors")!
const savedTheme = localStorage.getItem(storageKey)
let activeTheme: Theme = DEFAULT_THEME

if (savedTheme) {
  try {
    activeTheme = { ...DEFAULT_THEME, ...JSON.parse(savedTheme) }
  } catch {
    activeTheme = DEFAULT_THEME
  }
}

iframe.src = import.meta.env.BASE_URL
document.querySelector<HTMLAnchorElement>("#back-link")!.href =
  import.meta.env.BASE_URL

function applyTheme(theme: Theme) {
  activeTheme = { ...theme }
  localStorage.setItem(storageKey, JSON.stringify(activeTheme))

  const root = iframe.contentDocument?.documentElement
  if (root) {
    for (const key of THEME_KEYS) root.style.setProperty(key, activeTheme[key])
  }

  for (const input of colorsElement.querySelectorAll<HTMLInputElement>("input")) {
    input.value = activeTheme[input.dataset.themeKey as ThemeKey]
  }

  for (const button of presetsElement.querySelectorAll<HTMLButtonElement>("button")) {
    const preset = PRESETS.find((item) => item.name === button.dataset.preset)
    const selected = preset && THEME_KEYS.every((key) => preset.theme[key] === activeTheme[key])
    button.setAttribute("aria-pressed", String(Boolean(selected)))
  }
}

iframe.addEventListener("load", () => applyTheme(activeTheme))

for (const preset of PRESETS) {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "preset"
  button.dataset.preset = preset.name
  button.setAttribute("aria-pressed", "false")
  button.innerHTML = `<span class="swatches">${THEME_KEYS.slice(0, 4)
    .map((key) => `<span class="swatch" style="background:${preset.theme[key]}"></span>`)
    .join("")}</span><span>${preset.name}</span>`
  button.addEventListener("click", () => applyTheme(preset.theme))
  presetsElement.append(button)
}

for (const key of THEME_KEYS) {
  const field = document.createElement("div")
  field.className = "color-field"
  field.innerHTML = `<label for="theme-${key.slice(2)}">${FIELD_LABELS[key]}</label><input class="color-input" id="theme-${key.slice(2)}" type="color" data-theme-key="${key}" aria-label="${FIELD_LABELS[key]} 선택" />`
  const input = field.querySelector<HTMLInputElement>("input")!
  input.addEventListener("input", () => {
    applyTheme({ ...activeTheme, [key]: input.value })
  })
  colorsElement.append(field)
}

document.querySelector<HTMLButtonElement>("#reset-theme")!.addEventListener("click", () => {
  applyTheme(DEFAULT_THEME)
})

document.querySelector<HTMLButtonElement>("#copy-theme")!.addEventListener("click", async (event) => {
  const css = `:root {\n${THEME_KEYS.map((key) => `  ${key}: ${activeTheme[key]};`).join("\n")}\n}`
  const button = event.currentTarget as HTMLButtonElement
  try {
    await navigator.clipboard.writeText(css)
    button.textContent = "복사 완료"
    setTimeout(() => (button.textContent = "테마 CSS 복사"), 1500)
  } catch {
    window.prompt("아래 CSS를 복사하세요", css)
  }
})

applyTheme(activeTheme)
