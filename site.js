const root = document.documentElement
const language = document.querySelector('#language')
const theme = document.querySelector('#theme')
const labels = [...document.querySelectorAll('[data-en]')].map(node => ({
  node, en: node.dataset.en, 'zh-CN': node.textContent
}))

function setLanguage(lang) {
  root.lang = lang
  for (const label of labels) label.node.textContent = label[lang]
}

setLanguage(root.lang)
language.addEventListener('click', () => {
  localStorage.lang = root.lang === 'en' ? 'zh-CN' : 'en'
  setLanguage(localStorage.lang)
})

theme.setAttribute('aria-pressed', root.dataset.theme === 'dark')
theme.addEventListener('click', () => {
  const dark = root.dataset.theme === 'light'
  root.dataset.theme = dark ? 'dark' : 'light'
  localStorage.theme = root.dataset.theme
  theme.setAttribute('aria-pressed', dark)
})

function updateNavigation() {
  const active = location.pathname === '/' ? (location.hash === '#papers' ? '/#papers' : '/') : '/blog/'
  for (const link of document.querySelectorAll('nav a')) {
    if (link.getAttribute('href') === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}

updateNavigation()
window.addEventListener('hashchange', updateNavigation)
