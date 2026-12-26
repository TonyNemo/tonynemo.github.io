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

const year = document.querySelector('#year')
if (year) {
  const papers = document.querySelectorAll('.paper')
  const count = document.querySelector('output[for="year"]')
  function filterPapers() {
    let visible = 0
    for (const paper of papers) {
      paper.hidden = year.value !== '' && paper.querySelector('time').dateTime !== year.value
      if (!paper.hidden) visible++
    }
    count.value = visible
  }
  year.addEventListener('change', filterPapers)
  window.addEventListener('pageshow', filterPapers)
}

for (const toggle of document.querySelectorAll('.cite')) {
  const panel = document.getElementById(toggle.getAttribute('aria-controls'))
  const copy = panel.querySelector('.copy')
  const code = panel.querySelector('code')

  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden
    toggle.setAttribute('aria-expanded', !panel.hidden)
    if (!panel.hidden) panel.scrollIntoView({ block: 'nearest' })
  })

  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      toggle.click()
      toggle.focus()
    }
  })

  copy.addEventListener('click', async () => {
    await navigator.clipboard.writeText(code.textContent)
    copy.classList.add('copied')
    setTimeout(() => copy.classList.remove('copied'), 1800)
  })
}
