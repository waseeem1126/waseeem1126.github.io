// Shared by the Arabic and English pages. All content and links work without JS.
(() => {
  'use strict'
  const one = (selector, context = document) => context.querySelector(selector)
  const all = (selector, context = document) => [...context.querySelectorAll(selector)]
  const doc = document.documentElement
  const arabic = doc.lang === 'ar'
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const home = one('#home')
  const menu = one('button.menu')
  const nav = one('nav')
  const language = one('.language')
  const toggle = one('button.theme')
  const header = one('.bar')
  const links = all('nav a')
  const targets = links.map(a => document.getElementById(a.dataset.section)).filter(Boolean)
  let current
  function syncTheme() {
    toggle.setAttribute('aria-pressed', String(doc.dataset.theme === 'light'))
  }
  syncTheme()
  // A circle grows from the centre of the switch, even for keyboard activation.
  let changing = false
  let retint = () => {}
  toggle.addEventListener('click',async () => {
    if (changing) return
    const mode = doc.dataset.theme === 'light' ? 'dark' : 'light'
    const {x,y,width,height} = toggle.getBoundingClientRect()
    const cx = x+width/2, cy = y+height/2
    const r = Math.ceil(Math.hypot(Math.max(cx,innerWidth-cx),Math.max(cy,innerHeight-cy))) + 5
    const apply = () => {
      doc.dataset.theme = mode
      try { localStorage.setItem('ws8-'+doc.dataset.edition,mode) } catch {}
      syncTheme()
      retint()
    }
    if (motion.matches) return apply()
    changing = true
    doc.style.setProperty('--cx',cx+'px')
    doc.style.setProperty('--cy',cy+'px')
    doc.style.setProperty('--radius',r+'px')
    let layer
    try {
      if (typeof document.startViewTransition === 'function') {
        doc.classList.add('changing')
        const reveal = document.startViewTransition(apply)
        await reveal.finished
      } else if (CSS.supports('clip-path','circle(1px at 1px 1px)')) {
        // Legacy browsers use a temporary inert copy at the same scroll position.
        layer = document.createElement('div')
        layer.inert = true
        layer.setAttribute('aria-hidden','true')
        layer.className = 'wipe-layer'
        layer.dataset.theme = mode
        for (const item of [header,one('main'),one('footer')]) layer.append(item.cloneNode(true))
        all('img',layer).forEach(i => i.loading = 'eager')
        document.body.append(layer)
        layer.scrollTop = scrollY
        const circle = s => 'circle('+s+'px at '+cx+'px '+cy+'px)'
        await layer.animate([{clipPath:circle(0)},{clipPath:circle(r)}],{duration:730,easing:'cubic-bezier(.66,0,.2,1)',fill:'both'}).finished
        apply()
      } else apply()
    } catch { apply() }
    finally {
      doc.classList.remove('changing')
      if (layer) layer.remove()
      changing = false
    }
  })


  function setMenu(open) {
    menu.setAttribute('aria-expanded',String(open))
    nav.classList.toggle('open',open)
  }
  menu.addEventListener('click',() => {
    const open = !nav.classList.contains('open')
    setMenu(open)
    if (open) links[0].focus()
  })
  document.addEventListener('click',e => {
    if (!menu.contains(e.target)) setMenu(false)
  })
  document.addEventListener('keydown',e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false)
      menu.focus()
    }
  })
  header.addEventListener('focusout',e => {
    if (!header.contains(e.relatedTarget)) setMenu(false)
  })

  // Mark the section under the reading line, including projects taller than the viewport.
  function syncHighlight() {
    header.classList.toggle('scrolled',scrollY > 10)
    let id = home ? 'home' : 'work'
    const line = Math.max(header.offsetHeight + 12,innerHeight * .32)
    for (const section of targets) {
      if (section.getBoundingClientRect().top <= line) id = section.id
    }
    if (scrollY + innerHeight >= doc.scrollHeight - 3) id = 'contact'
    if (current === id) return
    for (const a of links) {
      if (a.dataset.section === id) a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
    language.hash = ((home && id !== 'home') || id === 'contact') ? id : ''
    current = id
  }
  let scheduled = false
  function update() {
    if (scheduled) return
    scheduled = true
    requestAnimationFrame(() => { syncHighlight(); scheduled = false })
  }
  addEventListener('scroll',update,{passive:true})
  addEventListener('resize',update)
  addEventListener('pageshow',update)
  syncHighlight()

  const filters = all('[data-filter]')
  const cards = all('.project')
  filters.forEach(filter => filter.addEventListener('click',() => {
    if (filter.getAttribute('aria-pressed') === 'true') return
    filters.forEach(f => f.setAttribute('aria-pressed',String(f === filter)))
    let n = 0
    for (const card of cards) {
      card.hidden = filter.dataset.filter !== 'all' && card.dataset.kind !== filter.dataset.filter
      if (!card.hidden) {
        card.style.setProperty('--delay', (n++ % 3) * 45 + 'ms')
        card.classList.remove('arrived','refiltered')
        if (!motion.matches) requestAnimationFrame(() => card.classList.add('refiltered'))
      }
    }
    one('#count').textContent = (arabic ? 'عدد المشاريع المعروضة ' : 'Projects shown ') + n
    update()
  }))

  if ('IntersectionObserver' in window && !motion.matches) {
    const observer = new IntersectionObserver(entries => {
      let i = 0
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = entry.target
        if (entry.boundingClientRect.top > 0 && !el.classList.contains('refiltered')) {
          el.style.setProperty('--delay', (i++ % 3)*65+'ms')
          el.classList.add('arrived')
        }
        observer.unobserve(el)
      }
    },{rootMargin:'0px 0px -3% 0px'})
    all('[data-reveal]').forEach(el => observer.observe(el))
  }

  // Native dialog keeps keyboard focus inside the open image.
  const dialog = one('dialog')
  const gallery = all('.enlarge,.cert')
  let index = 0
  function display(i) {
    index = (i + gallery.length) % gallery.length
    const trigger = gallery[index]
    const pic = one('img', trigger)
    const view = new Image()
    view.src = pic ? pic.src : trigger.dataset.src
    view.alt = pic ? pic.alt : trigger.dataset.label
    one('#caption').textContent = view.alt
    one('.viewer').replaceChildren(view)
    one('.pager span').textContent = (index + 1)+' / '+gallery.length
    one('.pager').hidden = gallery.length < 2
  }
  gallery.forEach((item,i) => item.addEventListener('click',() => {
    display(i)
    dialog.showModal()
  }))
  all('[data-step]').forEach(btn => btn.addEventListener('click',() => display(index + Number(btn.dataset.step))))
  one('.dismiss').addEventListener('click',() => dialog.close())
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return
    const b = dialog.getBoundingClientRect()
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close()
  })
  dialog.addEventListener('keydown',e => {
    if (e.key === 'ArrowRight') display(index + (arabic ? -1 : 1))
    if (e.key === 'ArrowLeft') display(index + (arabic ? 1 : -1))
  })

  const copy = one('.copy')
  let timer
  copy.addEventListener('click',async () => {
    const message = one('.mail [role=status]')
    try {
      await navigator.clipboard.writeText(copy.dataset.email)
      message.textContent = arabic ? 'تم نسخ البريد' : 'Email copied'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(one('.mail a'))
      const selection = getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      message.textContent = arabic ? 'البريد محدّد، اختر نسخ' : 'Email selected. Choose Copy.'
    }
    clearTimeout(timer)
    timer = setTimeout(() => message.textContent = '',2600)
  })

  // The same portrait follows the pointer. Leave the hero to reset it.
  const drift = one('.drift')
  if (home && drift) {
    const art = one('.art',home)
    const strength = {athar:48, madar:66, waraq:25}[doc.dataset.edition]
    const clamp = n => Math.min(1,Math.max(-1,n))
    let targetX = 0, targetY = 0, x = 0, y = 0, frame = 0
    function tick() {
      frame = 0
      x += (targetX-x)*.12
      y += (targetY-y)*.12
      if (Math.hypot(targetX-x,targetY-y)<.06 || motion.matches) {
        x = targetX
        y = targetY
      } else frame=requestAnimationFrame(tick)
      drift.style.transform = 'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'
      art.style.setProperty('--offset-x',(-x*.24)+'px')
      art.style.setProperty('--offset-y',(-y*.24)+'px')
    }
    function follow(e) {
      const a = art.getBoundingClientRect()
      const amount = Math.min(strength,a.width*.14)
      targetX = e && !motion.matches ? clamp((e.clientX-a.x-a.width/2)/(a.width*.72))*amount : 0
      targetY = e && !motion.matches ? clamp((e.clientY-a.y-a.height/2)/(a.height*.68))*amount*.62 : 0
      if (!frame) frame = requestAnimationFrame(tick)
    }
    home.addEventListener('pointermove',follow,{passive:true})
    art.addEventListener('pointerdown',follow,{passive:true})
    for (const event of ['pointerleave','pointercancel']) home.addEventListener(event,()=>follow(null))
    home.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')follow(null)})
    window.addEventListener('blur',()=>follow(null))
    motion.addEventListener('change',()=>follow(null))
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => { if (!entries[0].isIntersecting) follow(null) }).observe(home)
    }
  }


  const reel = one('.gallery')
  if (reel) {
    const stage=one('.film',reel)
    const slides=all('.scene',stage)
    const positions=all('[data-index]',reel)
    const play=one('.auto',reel)
    const counter=one('.counter',reel)
    const number=slides.length
    let active=0, inSight=false, auto=!motion.matches, clock, start=null, swiped=false
    const label=(ar,en)=>arabic?ar:en
    const forward=arabic?-1:1
    const strip = number>=3 && !!reel.closest('.habitmate')
    if(strip) {
      stage.classList.add('phone-strip')
      for (const n of [-1,1]) {
        const button=document.createElement('button')
        button.type='button'
        button.className='peek'
        button.dataset.slideBy=String(n)
        button.setAttribute('aria-label',n===1?label('عرض الصورة التالية','View next screen'):label('عرض الصورة السابقة','View previous screen'))
        stage.append(button)
      }
    }
    reel.classList.add('ready')
    const schedule=()=>{
      clearTimeout(clock)
      play.dataset.playing=String(auto)
      one('b',play).textContent=auto?label('إيقاف مؤقت','Pause'):label('تشغيل تلقائي','Play')
      if (auto && inSight && !document.hidden && !dialog.open && !start)
        clock=setTimeout(()=>change(active+1,1),4600)
    }
    function change(n,step=0,manual=false) {
      const to=(n+number)%number
      if(manual) auto=false
      const previous=slides[active]
      const relocate=previous.contains(document.activeElement)
      const sign=forward*Math.sign(step || to-active)
      slides.forEach((slide,i)=>{
        slide.classList.toggle('selected',i===to)
        slide.classList.toggle('depart',i===active && i!==to)
        if(strip){
          slide.classList.toggle('before',i===(to+number-1)%number)
          slide.classList.toggle('after',i===(to+1)%number)
        }
        slide.inert=i!==to
        slide.setAttribute('aria-hidden',String(i!==to))
        one('button',slide).tabIndex=i===to?0:-1
        positions[i].setAttribute('aria-pressed',String(i===to))
      })
      if (to!==active && !motion.matches && stage.animate && !(strip && matchMedia('(min-width:721px)').matches)) {
        const options={duration:600,easing:'cubic-bezier(.2,.72,.24,1)'}
        previous.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-sign*15)+'%)'}],options)
        slides[to].animate([{opacity:0,transform:'translateX('+(sign*20)+'%)'},{opacity:1,transform:'none'}],options)
      }
      active=to
      counter.textContent=(to+1)+' / '+number
      if(relocate && manual) one('button',slides[to]).focus({preventScroll:true})
      schedule()
    }
    change(0)
    play.addEventListener('click',()=>{auto=!auto;schedule()})
    positions.forEach((btn,i)=>btn.addEventListener('click',()=>change(i,0,true)))
    all('[data-slide-by]',reel).forEach(btn=>btn.addEventListener('click',()=>{
      const step=Number(btn.dataset.slideBy)
      change(active+step,step,true)
    }))
    reel.addEventListener('keydown',e=>{
      const step=e.key==='ArrowLeft'?-forward:e.key==='ArrowRight'?forward:0
      if(step) {e.preventDefault();change(active+step,step,true)}
    })
    stage.addEventListener('focusin',()=>{auto=false;schedule()})
    stage.addEventListener('pointerdown',e=>{
      if(e.isPrimary===false || e.button!==0) return
      swiped=false
      start={x:e.clientX,y:e.clientY}
      clearTimeout(clock)
      e.target.closest('button')?.setPointerCapture(e.pointerId)
    })
    stage.addEventListener('pointerup',e=>{
      if(!start)return
      const dx=e.clientX-start.x, dy=e.clientY-start.y
      start=null
      if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)*1.4) {
        swiped=true
        const step=-forward*Math.sign(dx)
        change(active+step,step,true)
      } else schedule()
    })
    stage.addEventListener('dragstart',e=>e.preventDefault())
    stage.addEventListener('pointercancel',()=>{start=null;schedule()})
    stage.addEventListener('click',e=>{
      if(swiped && e.detail!==0){e.preventDefault();e.stopPropagation()}
      swiped=false
      auto=false
      schedule()
    },true)
    // Only turn pages while the project gallery is on screen.
    if('IntersectionObserver' in window) new IntersectionObserver(entries=>{
      inSight=entries[0].intersectionRatio>=.32
      schedule()
    },{threshold:[0,.32]}).observe(stage)
    else{inSight=true;schedule()}
    document.addEventListener('visibilitychange',schedule)
    dialog.addEventListener('close',()=>{
      const last=slides.findIndex(slide=>slide.contains(gallery[index]))
      if(last>=0) change(last,0,true)
      else schedule()
    })
    motion.addEventListener('change',()=>{auto=!motion.matches;schedule()})
  }


  // Sample the local typeface so the dots always spell the correct name.
  const field=one('.type-field')
  if (field) {
    const paper=one('canvas',field), ctx=paper.getContext('2d')
    const text=one('span',field).textContent
    let points=[], colors=[], id, time=0, cursor=null, strength=0
    function makeTitle() {
      if (!ctx || motion.matches) {field.classList.remove('rendered');return}
      const w=field.clientWidth,h=field.clientHeight
      if (!w || !h) return
      const scale=Math.min(2,devicePixelRatio||1)
      const sample=document.createElement('canvas')
      sample.width=w; sample.height=h
      const pencil=sample.getContext('2d',{willReadFrequently:true})
      const size=arabic?h*1.07:Math.min(h*.96,w*.24)
      pencil.font='700 '+size+'px '+(arabic?'NotoArabic':'Manrope')
      if(!arabic) pencil.letterSpacing=(-size*.062)+'px'
      pencil.fillStyle='white'
      pencil.direction=arabic?'rtl':'ltr'
      pencil.textAlign='left'
      const m=pencil.measureText(text)
      const nw=m.actualBoundingBoxRight+m.actualBoundingBoxLeft
      const nh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
      const factor=Math.min(h*.86/nh,w*.97/nw)
      const gutter=matchMedia('(max-width:760px)').matches?(w-nw*factor)/2:arabic?w-nw*factor-3:2
      pencil.translate(gutter,(h-nh*factor)/2)
      pencil.scale(factor,factor)
      pencil.fillText(text,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent)
      const pixels=pencil.getImageData(0,0,w,h).data
      const step=Math.max(2.1,Math.min(3.25,w/167))
      points=[]
      for(let y=1;y<h;y+=step)for(let x=1;x<w;x+=step){
        if(pixels[(Math.floor(y)*w+Math.floor(x))*4+3]<90) continue
        const z=Math.random()
        points.push([x+Math.random()*.9,y+Math.random()*.9,(.53+z*.46)*step*.49,z>.73?0:z>.32?1:2])
      }
      if(!points.length)return
      const style=getComputedStyle(doc)
      colors=['--light','--accent','--dust'].map(s=>style.getPropertyValue(s).trim())
      paper.width=w*scale;paper.height=h*scale
      ctx.setTransform(scale,0,0,scale,0,0)
      field.classList.add('rendered')
      draw()
    }
    function draw(){
      ctx.clearRect(0,0,paper.width,paper.height)
      for(const [x,y,r,c] of points){
        let xx=x,yy=y
        if(cursor && strength>0){
          const dx=x-cursor[0],dy=y-cursor[1],d=Math.sqrt(dx*dx+dy*dy)
          const k=d<83?Math.pow(1-d/83,2)*strength:0
          xx+=dx*k; yy+=dy*k
        }
        ctx.fillStyle=colors[c]
        ctx.beginPath();ctx.arc(xx,yy,r,0,6.29);ctx.fill()
      }
    }
    function ripple(){
      id=0
      strength+=(time-strength)*.18
      if(Math.abs(time-strength)<.01)strength=time
      draw()
      if(strength!==time) id=requestAnimationFrame(ripple)
    }
    field.addEventListener('pointermove',e=>{
      if(motion.matches || e.pointerType!=='mouse')return
      const rect=field.getBoundingClientRect()
      cursor=[e.clientX-rect.left,e.clientY-rect.top]
      time=.87
      if(!id)id=requestAnimationFrame(ripple)
    })
    field.addEventListener('pointerleave',()=>{time=0;if(!id)id=requestAnimationFrame(ripple)})
    document.fonts.ready.then(()=>{
      makeTitle()
      retint=makeTitle
      if('ResizeObserver' in window) new ResizeObserver(makeTitle).observe(field)
      else addEventListener('resize',makeTitle)
      motion.addEventListener('change',makeTitle)
    })
  }

})()
