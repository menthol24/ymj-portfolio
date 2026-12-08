// v-reveal: 화면에 들어오면 살짝 떠오르며 나타나는 디렉티브
// 사용법: <div v-reveal>  /  <div v-reveal="0.16"> (등장 지연, 초)

let observer = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  )
  return observer
}

export const vReveal = {
  mounted(el, binding) {
    el.classList.add('rv')
    if (typeof binding.value === 'number') {
      el.style.setProperty('--rv-delay', `${binding.value}s`)
    }
    // IntersectionObserver가 없는 환경에서는 바로 보이게
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-in')
      return
    }
    getObserver().observe(el)
  },
  beforeUnmount(el) {
    observer?.unobserve(el)
  },
}
