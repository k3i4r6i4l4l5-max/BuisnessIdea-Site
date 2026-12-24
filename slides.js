const slides = [...document.querySelectorAll('main section')]
const [previous, next] = document.querySelectorAll('nav button')
const counter = document.querySelector('nav span')
const coverTime = .25
const wipe = document.querySelector('.wipe')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let current = 0
let visible = 0
let entrance
let transition

const caption = document.querySelector('.demo figcaption')
const demoScreens = [...document.querySelectorAll('.demo img')]
// Повтор подписи в конце ленты позволяет замкнуть цикл без обратной прокрутки.
for (const screen of [...demoScreens, demoScreens[0]]) {
  const label = document.createElement('span')
  label.textContent = screen.alt
  caption.append(label)
}

for (const row of document.querySelectorAll('.problem li, .services dl div, .promotion li, .team dl div')) {
  row.insertAdjacentHTML('afterbegin', '<i class="rule" aria-hidden="true"></i>')
}

const openFrame = 'inset(0% 0% 0% 0%)'
const fromLeft = 'inset(0% 100% 0% 0%)'
const fromBottom = 'inset(100% 0% 0% 0%)'

function lines(tl, start) {
  tl.from('.line > span', {
    yPercent: 112, duration: .52, stagger: .085, ease: 'power4.out'
  }, start)
}

function drawRules(tl, start, interval) {
  tl.from('.rule', {
    scaleX: 0, transformOrigin: 'left', stagger: interval, duration: .46
  }, start)
}

// Сохраняем исходную строку в разметке. Счётчик занимает её место без переразметки.
function count(tl, element, start, duration) {
  const original = element.textContent
  const digits = /\d+(?: \d{3})*/g
  const values = original.match(digits).map(value => Number(value.replaceAll(' ', '')))
  const progress = { value: 0 }
  element.style.setProperty('--counter-color', getComputedStyle(element).color)
  element.classList.add('counting')

  function render() {
    let index = 0
    element.dataset.value = original.replace(digits, () => {
      // Границы диапазона 2–3 растут вместе с постоянным шагом.
      const n = Math.round(values[0] * progress.value) + values[index++] - values[0]
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    })
  }
  function restore() {
    element.classList.remove('counting')
    element.style.removeProperty('--counter-color')
    delete element.dataset.value
  }
  render()
  tl.to(progress, { value: 1, duration, ease: 'power2.out', onUpdate: render, onComplete: restore }, start)
  return restore
}

function cover(tl) {
  tl.fromTo('h1', { clipPath: fromLeft }, { clipPath: openFrame, duration: .68 }, 0)
    .from('.brand', { xPercent: -5, duration: .7 }, 0)
    .from('.orbit', { scale: .8, opacity: 0, duration: .64 }, .06)
    .from('.ring', { scaleX: .42, stagger: .09, duration: .8 }, .12)
    .from('.subtitle', { yPercent: 24, opacity: 0 }, .58)
    .from('.author', { xPercent: -9, opacity: 0 }, .8)
  lines(tl, .28)

  gsap.to('.orbit i', { rotation: 360, duration: 52, ease: 'none', repeat: -1 })
  gsap.to('.ring', {
    rotation: i => i ? '-=9' : '+=8', scaleY: 1.22, duration: 6,
    stagger: .55, ease: 'sine.inOut', repeat: -1, yoyo: true
  })
}

function coverflowPosition(offset) {
  const distance = Math.abs(offset)
  return {
    yPercent: 93 * offset,
    z: -240 * distance,
    rotationX: 26 * offset,
    rotation: 4.5 * offset,
    scale: 1 - .16 * distance,
    opacity: distance === 0 ? 1 : distance === 1 ? .68 : 0
  }
}

function demo(tl, slide) {
  tl.fromTo('.frame', { clipPath: fromBottom }, { clipPath: openFrame, duration: .78 }, 0)
    .from('.track', { yPercent: 9, duration: .86 }, 0)
    .from('h2, p', { xPercent: -6, opacity: 0, stagger: .13 }, .07)
    .from('li', { xPercent: -12, opacity: 0, stagger: .125, duration: .35 }, .31)
    .fromTo('path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: .125, duration: .26 }, .45)
    .from('.marker', { scaleY: 0, transformOrigin: 'top' }, .38)
    .from('figcaption', { yPercent: 32, opacity: 0, stagger: .1 }, .75)

  const middle = Math.floor(demoScreens.length / 2)
  const offset = (i, active) => (i - active + middle + demoScreens.length) % demoScreens.length - middle
  demoScreens.forEach((image, i) => gsap.set(image, coverflowPosition(offset(i, 0))))
  const steps = slide.querySelectorAll('li')
  const activeColor = getComputedStyle(slide).getPropertyValue('--mint').trim()
  const duration = .7
  const hold = 2.2
  const loop = gsap.timeline({ repeat: -1, defaults: { duration, ease: 'power3.inOut' } })
  demoScreens.forEach((screen, index) => {
    const nextIndex = (index + 1) % demoScreens.length
    const start = index * (hold + duration) + hold
    const step = Number(screen.dataset.step)
    const nextStep = Number(demoScreens[nextIndex].dataset.step)

    // Возвращаем дальний экран вниз, пока он скрыт за пределами кадра.
    demoScreens.forEach((image, i) => {
      const position = offset(i, nextIndex)
      const target = coverflowPosition(position)
      if (position === middle) loop.set(image, target, start)
      else loop.to(image, target, start)
    })
    loop.to('figcaption span', { yPercent: -100 * (index + 1) }, start)
    if (step === nextStep) return
    loop.to('.marker', { yPercent: 100 * nextStep }, start)
      .to(steps[step], { color: '#bec4c0', duration: .38 }, start)
      .to(steps[nextStep], { color: activeColor, duration: .42 }, start + .16)
  })
}

function audience(tl, slide) {
  drawRules(tl, .4, .08)
  tl.fromTo('.clients-photo', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: openFrame, duration: .79 }, 0)
    .fromTo('.dilemma', { clipPath: fromLeft }, { clipPath: openFrame, duration: .69 }, .26)
    .from('h2', { xPercent: -6, opacity: 0 }, .06)
    .from('.clients li', { xPercent: -8, opacity: 0, stagger: .075 }, .19)
    .from('.problem h3, .problem li', { yPercent: 23, opacity: 0, stagger: .075 }, .42)
    .from('.observation', { clipPath: fromBottom, duration: .56 }, .56)
    .from('.observation > *', { yPercent: 22, opacity: 0, stagger: .09 }, .69)
  gsap.from('.clients-photo img', { yPercent: -2, scale: 1.06, duration: 5.2, ease: 'power2.out' })
  gsap.from('.dilemma img', { scale: 1.09, duration: 9, ease: 'sine.out' })
  return count(tl, slide.querySelector('strong span'), .72, .64)
}

function services(tl) {
  lines(tl, 0)
  drawRules(tl, .06, .115)
  tl.from('dt', { yPercent: 42, opacity: 0, stagger: .115 }, .14)
    .from('dd', { xPercent: 8, opacity: 0, stagger: .115 }, .23)
    .from('.services > p', { yPercent: 25, opacity: 0 }, .33)
    .from('.orbit', { scale: .75, rotation: -22, opacity: 0, duration: .73 }, .35)
    .from('.ring', { scaleX: .15, stagger: .12, duration: .63 }, .42)
    .from('.benefits', { yPercent: 100, duration: .48 }, .81)
    .from('.benefits p', { xPercent: -5, opacity: 0 }, .97)
  gsap.to('.orbit i', { rotation: 360, duration: 52, ease: 'none', repeat: -1 })
}

function promotion(tl) {
  tl.fromTo('.frame', {
    clipPath: 'polygon(32% 100%, 32% 100%, 0% 100%, 0% 100%)'
  }, {
    clipPath: 'polygon(0% 0%, 132% 0%, 100% 100%, 0% 100%)', duration: .89
  }, 0)
    .from('h2', { yPercent: 11, opacity: 0 }, .02)
    .from('li', { xPercent: -7, opacity: 0, stagger: .09 }, .32)
    .from('figcaption', { yPercent: -65, opacity: 0 }, .79)
  drawRules(tl, .23, .09)
  gsap.from('.frame img', { xPercent: -2.7, scale: 1.062, duration: 6, ease: 'power2.out' })
}

function finance(tl, slide) {
  tl.from('h2', { yPercent: -22, opacity: 0 }, 0)
    .from('.threshold', { yPercent: 6, opacity: 0 }, .06)
    .from('figcaption', { xPercent: -4, opacity: 0 }, .11)
    .from('.scenario p', { xPercent: -8, opacity: 0, stagger: .1 }, .2)
    .from('.scenario strong', { opacity: 0, xPercent: 6, stagger: .1 }, .25)
    .fromTo('dl', { clipPath: fromLeft }, { clipPath: openFrame, duration: .6 }, .53)
    .from('dl div', { yPercent: 28, opacity: 0, stagger: .075, duration: .35 }, .66)
    .from('.payback, .note', { yPercent: 25, opacity: 0, stagger: .08, duration: .32 }, .94)
    .from('.payback em', { color: '#f1f2eb', duration: .38 }, 1.07)

  const cleanups = [count(tl, slide.querySelector('.threshold strong'), .08, .84)]
  slide.querySelectorAll('.scenario').forEach((row, i) => {
    const start = .25 + i * .1
    tl.from(row.querySelector('i'), {
      scaleX: 0, transformOrigin: i === 0 ? 'right' : 'left', duration: .66, ease: 'power2.out'
    }, start)
    cleanups.push(count(tl, row.querySelector('strong'), start, .66))
  })
  return () => cleanups.forEach(restore => restore())
}

function team(tl) {
  tl.fromTo('.frame', { clipPath: fromBottom }, { clipPath: openFrame, duration: .8 }, 0)
    .from('.frame img', { yPercent: -4, scale: 1.09, duration: 1.1 }, 0)
    .from('h2, h3', { xPercent: 5, opacity: 0, stagger: .17 }, .06)
    .from('dt', { yPercent: 32, opacity: 0, stagger: .09 }, .4)
    .from('dd', { xPercent: 8, opacity: 0, stagger: .09 }, .48)
    .fromTo('p', { clipPath: fromLeft, xPercent: -4 }, { clipPath: openFrame, xPercent: 0, duration: .54 }, .85)
  drawRules(tl, .31, .09)
}

function closing(tl) {
  tl.from('.brand', { scale: .93, transformOrigin: '20% center', opacity: 0 }, 0)
    .from('.now, .next', { yPercent: 23, opacity: 0, stagger: .14 }, .55)
    .from('.band', { yPercent: 102, duration: .44 }, .8)
    .from('.thanks', { yPercent: 76, opacity: 0, duration: .39 }, 1.02)
  lines(tl, .15)
}

const scenes = [cover, demo, audience, services, promotion, finance, team, closing]

function playSlide() {
  if (!window.gsap || reduced.matches) return
  const slide = slides[visible]
  entrance = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: .42 } })
    // Учитываем время до смены кадра в общем бюджете 1,5 секунды.
    if (transition) tl.timeScale(1.18)
    return scenes[visible](tl, slide)
  }, slide)
}

function showCurrent() {
  entrance?.revert()
  entrance = null
  slides[visible].hidden = true
  visible = current
  slides[visible].hidden = false
  playSlide()
}

// Меняем кадр под сплошной частью маски. Новое нажатие продолжает
// движение с текущей позиции шторки и сразу обновляет цель показа.
function changeSlide(direction) {
  if (!window.gsap || reduced.matches) {
    showCurrent()
    return
  }

  if (transition) {
    if (transition.time() < coverTime) {
      transition.reversed(current === visible)
      return
    }
    transition.kill()
  } else {
    wipe.classList.toggle('reverse', direction < 0)
    gsap.set(wipe, { visibility: 'visible', skewX: -10 * direction, xPercent: 103 * direction })
  }
  function finish() {
    gsap.set(wipe, { clearProps: 'all' })
    transition = null
  }
  transition = gsap.timeline({ onComplete: finish, onReverseComplete: finish })
  transition.to(wipe, { xPercent: 0, ease: 'power1.in', duration: coverTime })
    .call(showCurrent)
    .to(wipe, { xPercent: -103 * direction, ease: 'power1.out', duration: .29 })
}

function move(step) {
  const index = current + step
  if (index < 0 || index >= slides.length) return
  current = index
  counter.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0')
  previous.disabled = current === 0
  next.disabled = current === slides.length - 1
  changeSlide(step)
}

reduced.addEventListener('change', () => {
  transition?.kill()
  transition = null
  wipe.removeAttribute('style')
  showCurrent()
})

previous.onclick = () => move(-1)
next.onclick = () => move(1)
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === 'ArrowLeft') move(-1)
  if (event.key === 'ArrowRight') move(1)
})

playSlide()
document.documentElement.classList.remove('starting')
