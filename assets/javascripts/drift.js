const one = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const film = one('#film')
const chapters = all('[data-time]')
function playAt(seconds) {
  if (film.error) film.load()
  film.currentTime = seconds
  film.play().catch(e => {
    if (e.name !== 'AbortError') one('#error').hidden = false
  })
}
one('#watch').onclick = () => playAt(0)
chapters.forEach(b => b.onclick = () => playAt(Number(b.dataset.time)))
film.onplaying = () => { one('#error').hidden = true }
film.onerror = () => { one('#error').hidden = false }
film.ontimeupdate = () => {
  const current = chapters.filter(b => +b.dataset.time <= film.currentTime).pop()
  chapters.forEach(b => b.classList.toggle('active', b === current))
}
document.addEventListener('play', e => {
  if (e.target.tagName === 'VIDEO') all('video').forEach(v => { if (v !== e.target) v.pause() })
}, true)

function select(btn) {
  btn.closest('.switch').querySelectorAll('button').forEach(b => {
    const visible = btn === b
    const group = document.getElementById(b.getAttribute('aria-controls'))
    if (!visible) group.querySelector('video')?.pause()
    group.hidden = !visible
    b.setAttribute('aria-pressed', visible)
  })
}
all('[data-switch]').forEach(group => {
  const buttons = [...group.querySelectorAll('.switch button')]
  buttons.forEach(b => b.onclick = () => select(b))
  select(buttons.find(b => b.getAttribute('aria-controls') === location.hash.slice(1)) || buttons[0])
})
window.addEventListener('hashchange', () => {
  const b = all('.switch button').find(b => b.getAttribute('aria-controls') === location.hash.slice(1))
  if (b) {
    select(b)
    document.getElementById(location.hash.slice(1)).scrollIntoView()
  }
})
const nav = all('nav a')
function markSection() {
  const here = innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 ? nav.at(-1) : nav.filter(a => one(a.hash).getBoundingClientRect().top < innerHeight * .4).pop()
  nav.forEach(a => {
    if (a === here) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', markSection, {passive:true})
markSection()
one('#copy').onclick = async function() {
  const code = one('#citation code')
  try {
    await navigator.clipboard.writeText(code.textContent)
    this.textContent = 'Copied'
  } catch {
    const r = document.createRange()
    r.selectNodeContents(code)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(r)
    this.textContent = 'Text selected'
  }
  setTimeout(() => { this.textContent = 'Copy BibTeX' }, 2200)
}

// An illustrative transport from a Gaussian cloud to a two-mode output.
function drawField() {
  const el = one('#field')
  const ctx = el.getContext('2d')
  ctx.scale(2,2)
  let seed = 113
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const normal = () => Math.sqrt(-2*Math.log(random())) * Math.cos(2*Math.PI*random())
  const points = Array.from({length:720}, () => {
    const a=normal(), b=normal(), s=b<0?-1:1
    return {x:109+32*a, y:232+46*b, u:495+29*normal(), v:226+s*111+28*normal(), s,
            lift:normal()*26, phase:random(), size:random()*1.6+.65}
  })
  const at = (p,t) => {
    const b=1-t
    return [b**3*p.x+3*b*b*t*287+3*b*t*t*313+t**3*p.u,
      b**3*p.y+3*b*b*t*(p.y-116+p.lift)+3*b*t*t*(p.v+130+p.lift)+t**3*p.v]
  }
  const gradient=ctx.createLinearGradient(92,0,507,0)
  gradient.addColorStop(0,'#88bfff')
  gradient.addColorStop(.45,'#6fc6f1')
  gradient.addColorStop(1,'#67f3c0')
  function point(x,y,r) {ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
  ctx.fillStyle='#7896a633'
  for(let x=12;x<600;x+=24)for(let y=10;y<441;y+=24)point(x,y,.85)
  ctx.strokeStyle=gradient
  ctx.fillStyle=gradient
  for(const p of points){
    ctx.globalAlpha=.09
    ctx.lineWidth=.73
    ctx.beginPath()
    ctx.moveTo(p.x,p.y)
    ctx.bezierCurveTo(287,p.y-116+p.lift,313,p.v+130+p.lift,p.u,p.v)
    ctx.stroke()
    ctx.globalAlpha=.7
    point(p.x,p.y,p.size)
    point(p.u,p.v,p.size)
    if (p.phase<.65){ctx.globalAlpha=p.phase+.25;point(...at(p,random()),p.size*.75)}
  }
  ctx.globalAlpha=1
  for(const [x,y] of [[109,232],[495,115],[495,337]]){
    ctx.beginPath();ctx.arc(x,y,11,0,Math.PI*2);ctx.strokeStyle='white';ctx.lineWidth=1.5;ctx.stroke()
    ctx.fillStyle='white';point(x,y,4)
  }
}
drawField()
