let en=document.documentElement.lang==='en'
const $=s=>document.querySelector(s),code='PB1000G2085WTTY9C8D0C1GC083S1H6GV'
const {sin,cos,PI}=Math
const dark=matchMedia('(prefers-color-scheme: dark)')
dark.addEventListener('change',wake)

$('.code').textContent=code
const canvas=$('canvas'),g=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const state={u:0,v:0,x:0,dx:0,y:0,dy:0},target={u:0,x:0,y:0},parts=[...document.querySelectorAll('.story > section, #end')],labels=parts.map((_,i)=>i&&i<parts.length-1?String(i).padStart(2,'0')+' / '+String(parts.length-2).padStart(2,'0'):'')
let transition=null,paused=false,chapter=0,phase=0,prev=-1,scale=1,raf=0,last=0
const clamp=t=>Math.min(1,Math.max(0,t)),smooth=t=>t*t*(3-2*t)
const rows=Array.from({length:165},(_,i)=>{
const j=Math.floor(i*4/165),q=i/164,k=i-Math.ceil(j*41.25),f=k/(Math.ceil((j+1)*41.25)-Math.ceil(j*41.25)-1)-.5
const bit='0123456789ABCDEFGHJKMNPQRSTVWXYZ'.indexOf(code[Math.floor(i/5)])&(16>>(i%5))
const band=Math.floor(i*6/165),lo=Math.ceil(band*165/6),hi=Math.ceil((band+1)*165/6)
return {j,q,f,i,bit,band,strand:(i-lo)/(hi-lo-1)-.5}})
const shapes=[0,1,5,2,3,4,6,7]
const singleShapes=shapes.map(id=>[[id,1]])
function rowShape(row){
 const idx=Math.floor(chapter)
 const source=transition?.source[row.i]??singleShapes[idx]
 const target=transition?.target??shapes[idx+1]
 const progress=transition?.progress??chapter-idx
 const t=smooth(clamp((progress-.055-row.q*.13)/.79))
 if(!t||target==null)return source
 if(t===1)return [[target,1]]
 const result=source.map(([id,w])=>[id,w*(1-t)]).filter(([,w])=>w>.0001)
 const match=result.find(([id])=>id===target)
 if(match)match[1]+=t
 else result.push([target,t])
 return result
}
function draw(){
g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height)
g.setTransform(scale,0,0,scale,canvas.width/2+scale*22*state.x,canvas.height/2+scale*19*state.y)
const thin=canvas.clientWidth<510
g.globalAlpha=1;const wind=sin(phase)*.44+state.x*.61
let X,Y
for(const {i,j,q,f,bit,band,strand} of rows){
 const layers=rowShape(rows[i])
 const blend=fn=>layers.reduce((sum,[id,w])=>sum+w*fn(id),0)
 const off=j-1.5,r=band*.66+wind,angle=r+.7,phi=phase+band*.6
 const ink=j===2
 const height=(bit?1:.42)*(106+73*sin(PI*q)**2),wave=sin(q*PI*2+wind)*86
 const A=(band-2.5)*89,amp=34+13*cos(r),tilt=sin(r)*12
 const shift=sin(phi)*4+sin(PI*state.u)*cos(band*1.8)*7
 function point(n,s){
  if(n===0){
   const v=s*2-1
   X=v*347+(band-2.5)*7+strand*15*cos(v*PI+wind)
   Y=A-40*v+amp*sin(v*PI+angle*.56)+strand*(56*cos(v*2.8+angle*.52)+10)+tilt+shift
  }else if(n===1){
   const z=i*2*PI/165-PI/2,rad=137+26*cos(z*2+wind)+s*(120+36*sin(z*3-wind)+(i%5===0?20:0))
   X=rad*cos(z);Y=rad*sin(z)
  }else if(n===7){
   const z=2*PI*s+wind*.24,u=q-.5
   const radius=210+u*113+32*sin(z*2+u*4+wind)+18*cos(z*3-wind)
   X=radius*cos(z);Y=radius*sin(z)
  }else if(n===6){
   // Four strands fan out from a common baseline.
   const span=sin(PI*s),bend=sin(2*PI*s+wind*.8)
   X=(s-.5)*684
   Y=off*(101-90*span*span)+span*(124*bend+off*73*cos(PI*s+wind*.4))+f*(20+68*span*span)
  }else if(n===5){
   const z=2*PI*s,u=2*q-1
   const rad=202+41*cos(3*z+.72+.9*wind+u*1.19)+19*sin(2*z+.4*state.y)+11*sin(4*z+.53*wind)+u*(49+15*cos(z+.6))
   const xx=rad*cos(z)*1.08,yy=rad*sin(z)*.93
   const angle=-.48+.14*wind+u*.09
   X=xx*cos(angle)-yy*sin(angle);Y=xx*sin(angle)+yy*cos(angle)
  }else if(n===2){
   X=(q-.5)*711+sin(s*PI)*3*cos(PI*q+wind);Y=wave+(s*2-1)*height
  }else if(n===3){
   const v=s*2-1
   X=v*356;Y=(q-.5)*(58+410*v*v)+sin(PI*v)*(75+28*sin(phase))+12*cos(PI*q+wind)
  }else{
   const z=s*2*PI+.26*wind,rad=196+f*54
   X=rad*cos(z)*1.44;Y=off*110+rad*sin(z)*.48+cos(2*z+wind)*12
  }
 }
 function width(n){return n===5?1.14:n===0?.91:n===1?1.18:n===2?bit?1.6:.78:n===3?.74:.86}

 function weight(n){return n===7?+(i%(thin?8:6)===0): n===6?+(i%(thin?5:4)===0):n===5?+((i-82)%(thin?8:6)===0):n===2||n===1?1:n===0?+(i%(thin?4:2)===0):n===3?i%(thin?5:3)===0?1:0: i%(thin?3:2)===0?1:0}
 const alpha=blend(weight)
 if(!alpha)continue
 g.globalAlpha=alpha
 g.lineWidth=blend(width)*(thin?1.7:1.23)
 function tint(n){return n===7?+(i===72||i===80): n===6?+(j===1):n===5?+(i===82):n===0?+(band===3):n===1?+(i<3||i>161):n===2?+(i<15||i>=135):n===3?+(Math.abs(i-82)<6):+ink}
 const c=blend(tint)
 g.strokeStyle=dark.matches
   ? c===1?'#ef8969':c===0?'#f1eee6':`rgb(${241-2*c},${238-101*c},${230-125*c})`
   : c===1?'#bb4a2a':c===0?'#24251f':`rgb(${36+151*c},${37+37*c},${31+11*c})`
 g.beginPath()
 const single=layers.length===1?layers[0][0]:null
 const count=single===1?2:single===2?16:layers.some(([id])=>id===5)?144:72
 const opening=layers.find(([id])=>id===0)?.[1]??0
 for(let k=0;k<=count;k++){
  const s=k/count
  const gap=opening?opening*.081*((band===0||band===2)?1:band===3?state.u:0):0
  if(gap&&k===count/2){vertex(.5-gap,false);vertex(.5+gap,true)}
  else vertex(s+Math.sign(s-.5)*(1-2*Math.abs(s-.5))*gap,k===0)
 }
 function vertex(s,move){
  if(single!=null)point(single,s)
  else{
   let px=0,py=0
   for(const [id,w] of layers){point(id,s);px+=w*X;py+=w*Y}
   X=px;Y=py
  }
  if(move)g.moveTo(X,Y);else g.lineTo(X,Y)
 }
 g.stroke()
}
}
function sync(){
 let y=window.scrollY
 chapter=0
 for(let i=1;i<parts.length;i++)chapter+=clamp((y-parts[i-1].offsetTop)/(parts[i].offsetTop-parts[i-1].offsetTop))
 const n=Math.round(chapter)
 if(reduce.matches)chapter=n
 if(n!==prev){
 prev=n;$('.language').hash=n>0?parts[n].id:'';$("#swap").hidden=n!==0;canvas.style.cursor=n===0?"pointer":"default";$('#legend').hidden=!labels[n];$('#legend').textContent=labels[n]
 document.querySelectorAll('header nav a').forEach((e,i)=>{if(e.hash==='#'+parts[n].id)e.setAttribute('aria-current','location');else e.removeAttribute('aria-current')})

 }
 wake()
}
function fit(){
 const d=Math.max(1.5,Math.min(2.5,devicePixelRatio))
 canvas.width=Math.round(canvas.clientWidth*d);canvas.height=Math.round(canvas.clientHeight*d)
 scale=Math.min(canvas.width/820,canvas.height/730);sync()
}

// The hero and the static closing signature share one master drawing.
let writeSignature = () => {}
// Sample one centre strand per stroke once. A tight bend takes more time
// per unit of ink. Smooth the turn cost so the pen brakes before the bend.
function strokeTiming(path, backwards, liftIn, liftOut){
 const length = path.getTotalLength()
 const count = Math.max(24,Math.ceil(length/8))
 const points = Array.from({length:count+1},(_,i)=>
   path.getPointAtLength(length*(backwards ? 1-i/count : i/count)))
 const weights = points.slice(1,-1).map((p,i)=>{
   const a=points[i], b=points[i+2]
   const angle=Math.atan2(b.y-p.y,b.x-p.x)-Math.atan2(p.y-a.y,p.x-a.x)
   return Math.min(1,Math.abs(Math.sin(angle/2))*4)
 })
 const clock = [0]
 for(let i=0;i<count;i++){
   const u=(i+.5)/count
   let bend=0
   for(let j=-3;j<=3;j++) bend+=(4-Math.abs(j))*(weights[i+j]||0)/16
   const lift=(liftIn ? (1-u)**8 : 0)+(liftOut ? u**8 : 0)
   clock.push(clock[i]+1+2.4*bend+2.8*lift)
 }
 return progress=>{
   const t=progress*clock[count]
   let low=0,high=count
   while(high-low>1){
     const mid=(low+high)>>1
     if(clock[mid]<=t) low=mid
     else high=mid
   }
   return (low+(t-clock[low])/(clock[high]-clock[low]))/count
 }
}
async function prepareSignature(){
 const image = $('.hero .wordmark')
 const response = await fetch(image.src)
 if(!response.ok) return
 const doc = new DOMParser().parseFromString(await response.text(),'image/svg+xml')
 const drawing = doc.querySelector('g.script')
 if(!drawing || drawing.querySelectorAll('path').length !== 70) return
 const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox',doc.documentElement.getAttribute('viewBox'))
 svg.setAttribute('role','img')
 svg.setAttribute('aria-label',image.alt)
 svg.classList.add('wordmark')
 svg.append(document.importNode(drawing,true))

 // Each pen stroke has seven strands. Follow the P into the B, then leave
 // the last part of the B's flourish for the returning tail of the m.
 const paths = [...svg.querySelectorAll('path')]
 const strokes = []
 for(let i=0;i<paths.length;i+=7) strokes.push(paths.slice(i,i+7))
 const tail = []
 for(const path of strokes[3]){
   const [stem,returning] = path.getAttribute('d').split('148 154')
   if(!returning) return
   const end = path.cloneNode()
   end.setAttribute('d','M148 154'+returning)
   path.setAttribute('d',stem+'148 154')
   path.after(end)
   tail.push(end)
 }
 strokes.push(tail)
 const reverse = new Set([0,2,10])
 const lifts = new Set([0,1,3,4,11])
 const seconds = [.82,.43,.53,.23,.45,.36,.33,.34,.36,1.04,.33]
 let start = 0
 const pens = strokes.map((group,i)=>{
   const pen = {group, start, duration:seconds[i], direction:reverse.has(i)?-1:1, last:-1}
   pen.timing = strokeTiming(group[3],reverse.has(i),lifts.has(i),lifts.has(i+1))
   start += seconds[i]
   for(const path of group){
     path.setAttribute('pathLength','1')
     path.style.strokeDasharray='1 1'
   }
   return pen
 })
 const hold = 3.6, fade = .65, cycle = start+hold+fade
 let time = paused ? start : 0, visible = true
 const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting})
 writeSignature = dt=>{
   if(!visible && !reduce.matches) return
   if(!paused && !reduce.matches) time = (time+dt)%cycle
   const t = reduce.matches ? start : time
   for(const pen of pens){
     const progress = clamp((t-pen.start)/pen.duration)
     if(progress===pen.last) continue
     pen.last = progress
     const ink = pen.timing(progress)
     for(const path of pen.group){
       path.style.visibility = progress ? 'visible':'hidden'
       path.style.strokeDashoffset = pen.direction*(1-ink)
     }
   }
   const opacity = String(1-smooth(clamp((t-start-hold)/fade)))
   if(svg.style.opacity!==opacity) svg.style.opacity=opacity
 }
 writeSignature(0)
 image.replaceWith(svg)
 observer.observe(svg)
}
prepareSignature().catch(()=>{/* Leave the original image in place if SVG loading fails. */})

function frame(now){
 raf=0;let dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now
 let moving=false
 for(let [k,v,f] of [['u','v',10],['x','dx',9],['y','dy',9]]){
 const d=state[k]-target[k],a=state[v]+f*d,e=Math.exp(-f*dt)
 state[k]=target[k]+(d+a*dt)*e;state[v]=(state[v]-f*a*dt)*e
 if(reduce.matches||Math.abs(state[k]-target[k])+Math.abs(state[v])<.0001){state[k]=target[k];state[v]=0}else moving=true
 }
 if(!reduce.matches)phase+=paused?0:dt*.46
 writeSignature(dt)
 draw()
 if(!reduce.matches&&(moving||!paused))raf=requestAnimationFrame(frame)
}
function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
addEventListener('scroll',sync,{passive:true});addEventListener('resize',fit)
new ResizeObserver(fit).observe($('.story'));reduce.onchange=sync;fit()
window.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||reduce.matches||paused)return
 target.x=2*clamp(e.clientX/innerWidth)-1
 target.y=2*clamp(e.clientY/innerHeight)-1
 wake()
},{passive:true,capture:true})
$('#motion').onclick=function(){paused=!paused;this.dataset.paused=paused;this.title=paused?(en?'Play motion':'播放动效'):(en?'Pause motion':'暂停动效');this.setAttribute('aria-label',this.title);wake()}
function centerArt(){target.x=target.y=0;wake()}
document.documentElement.addEventListener('pointerleave',centerArt)
window.addEventListener('blur',centerArt)
window.addEventListener('pointercancel',centerArt)

$('#swap').onclick=function(){target.u=1-target.u;this.setAttribute('aria-pressed',!!target.u);wake()}
canvas.onclick=()=>{if(prev===0)$('#swap').click()}
const decoded=moduleData=>{
const a=moduleData.decode(code).cast,t=a.time,details=$('#decoded')
const pad=n=>String(n).padStart(2,'0')
for(const [label,value] of [[(en?'Method':'方法'),a.method==='meihua'?(en?'Plum Blossom':'梅花易数'):a.method],[(en?'Beijing time':'北京时间'),[t.y,t.mo,t.d].map(pad).join('.')+' '+[t.h,t.mi,t.s].map(pad).join(':')],[(en?'Numbers':'报数'),a.numbers.join(' · ')]]){
const span=document.createElement('span'),small=document.createElement('small')
small.textContent=label;span.append(small,value);details.append(span)
}}
$('#decode').onclick=function(){
 const open=this.getAttribute('aria-expanded')!=='true'
 if(!$('#decoded').childElementCount)decoded(module.exports)
 this.setAttribute('aria-expanded',open);$('#decoded').setAttribute('aria-hidden',!open)
}
$('#copy').onclick=async function(){try{await navigator.clipboard.writeText(code);this.textContent=(en?'Copied':'已复制');clearTimeout(this.reset);this.reset=setTimeout(()=>this.textContent=(en?'Copy PBC':'复制编码'),1600)}catch{prompt((en?'Copy PBC':'复制编码'),code)}}
const replay='https://api.pblossom.art/v1/calculate?datetime=2026-12-11T15%3A55%3A31.000Z&numbers=6%2C1%2C3&type=meihua'
const examples=['GET  /v1/calculate\n\n'+[...new URL(replay).searchParams].reverse().map(([key,value])=>key.padEnd(12)+value).join('\n'),"const { meihua } = require('./javascript')\n\nconst chart = meihua.cast(\n  [6, 1, 3], '2026-12-11T23:55:31+08:00'\n)","from pblossom import meihua\n\nchart = meihua.cast(\n    [6, 1, 3], '2026-12-11T23:55:31+08:00'\n)"]
$('#json').href=replay
$('.api pre').textContent=examples[0]
const buttons=[...document.querySelectorAll('.dev nav button')]
buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(k=>k.setAttribute('aria-pressed',k===b));$('.dev pre').textContent=examples[i+1];$('#run').textContent=(en?'Copy code':'复制代码')});buttons[0].click()
$('#run').onclick=async function(){const v=$('.dev pre').textContent;try{await navigator.clipboard.writeText(v);if(v===$('.dev pre').textContent)this.textContent=(en?'Copied':'已复制');clearTimeout(this.timer);this.timer=setTimeout(()=>this.textContent=(en?'Copy code':'复制代码'),1600)}catch{prompt((en?'Copy code':'复制代码'),v)}}

const module={exports:{}}
/*MIT License

Copyright (c) 2026 WJSGZZ

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// PBC（PBCode，卦码）：一卦的永久、唯一标识。规范与样例见 https://github.com/PBlossom-Labs/pbcode（SPEC.zh.md）。
// 只记“这一卦是什么”（起卦参数），不记“怎么解”；问事、标签、反馈（原名应验）是可选附注。
// 本文件里的字段号、方法号、标签位一经发布永不改含义，只能往后加。

const VERSION = 1
const HRP = 'pb'
const PREFIX = 'PB'
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ' // Crockford Base32
const BECH32M_CONST = 0x2bc830a3
const CHECK_LEN = 6
const MAX_UVARINT_BYTES = 9

// 方法登记表（§3.3）
// 按名字查的表不带原型：否则标签叫 toString、方法叫 constructor 时会查到对象自带的函数（Python 移植时发现）
function lookup(o) { return Object.assign(Object.create(null), o) }

const METHODS = {
  1: { name: 'meihua', required: [1, 3], allowed: [6, 1, 3] },
  2: { name: 'xiaoliuren', required: [1], allowed: [6, 1, 3] },
  3: { name: 'liuren', required: [1], allowed: [1, 2, 4, 5] },
}
const METHOD_ID = lookup({ meihua: 1, xiaoliuren: 2, liuren: 3 })

// 字段号（§3.1、§3.2）
const F = { METHOD: 0, TIME: 1, OFFSET: 2, NUMBERS: 3, LONGITUDE: 4, LIUREN_OVERRIDES: 5, QUESTION: 64, TAGS: 65, CUSTOM_TAG: 66, ACCURACY: 67 }
const KNOWN_IDENTITY = [0, 1, 2, 3, 4, 5]
const DEFAULT_OFFSET = 480
const MAX_OFFSET = 18 * 60
const MAX_LONGITUDE = 18000
const MAX_QUESTION = 30
const MAX_CUSTOM_TAG = 8
const MAX_TAGS = 3
// 标签位的永久顺序，不随 tags.js 的展示顺序变
// 第 2 位原名“财运”，2026-12-10 改名“钱财”，位的含义不变；编码时旧名照样落在第 2 位
const TAG_BITS = ['感情', '事业', '钱财', '健康', '学业', '出行', '寻物']
const TAG_ALIASES = lookup({ 财运: '钱财' })
// 反馈（原名应验）：第 1、2、3 值依次是符合、部分、不符（原为挺准、半准、不准，2026-12-10 改名，含义不变）
const ACCURACY = ['符合', '部分', '不符']
const ACCURACY_ALIASES = lookup({ 挺准: '符合', 半准: '部分', 不准: '不符' })
const ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

class CastCodeError extends Error {
  constructor(code, message, extra) {
    super(message)
    this.name = 'CastCodeError'
    this.code = code
    if (extra) Object.assign(this, extra)
  }
}
const fail = (code, message, extra) => { throw new CastCodeError(code, message, extra) }

// ---------- 整数 ----------
function isUint(n) { return Number.isSafeInteger(n) && n >= 0 }
function zigzag(n) {
  if (!Number.isSafeInteger(n)) fail('range', '整数超出范围')
  return n >= 0 ? n * 2 : -n * 2 - 1
}
function unzigzag(v) { return v % 2 === 0 ? v / 2 : -(v + 1) / 2 }

function writeUvarint(out, n) {
  if (!isUint(n)) fail('range', '整数超出范围')
  while (n >= 0x80) { out.push((n % 0x80) + 0x80); n = Math.floor(n / 0x80) }
  out.push(n)
}
function readUvarint(bytes, pos) {
  let value = 0
  let scale = 1
  for (let i = 0; i < MAX_UVARINT_BYTES; i++) {
    if (pos + i >= bytes.length) fail('truncated', '数据不完整')
    const b = bytes[pos + i]
    value += (b & 0x7f) * scale
    if (!Number.isSafeInteger(value)) fail('range', '整数超出范围')
    if (b < 0x80) {
      if (i > 0 && b === 0) fail('noncanonical', '整数不是最短写法')
      return { value, next: pos + i + 1 }
    }
    scale *= 0x80
  }
  fail('range', '整数过长')
}
// 值里只能恰好装着若干个 uvarint
function readUvarints(bytes) {
  const out = []
  let pos = 0
  while (pos < bytes.length) { const r = readUvarint(bytes, pos); out.push(r.value); pos = r.next }
  return out
}
function uvarintBytes(list) { const out = []; list.forEach((n) => writeUvarint(out, n)); return out }

// ---------- 文字 ----------
function nfc(s) { return typeof s.normalize === 'function' ? s.normalize('NFC') : s }
function utf8Encode(str) {
  const out = []
  for (const ch of str) {
    const c = ch.codePointAt(0)
    if (c >= 0xd800 && c <= 0xdfff) fail('text', '文字里有无效字符')
    if (c < 0x80) out.push(c)
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63))
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63))
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63))
  }
  return out
}
function utf8Decode(bytes) {
  let s = ''
  let i = 0
  while (i < bytes.length) {
    const b = bytes[i]
    let n, c, min
    if (b < 0x80) { n = 0; c = b; min = 0 } else if (b >= 0xc2 && b < 0xe0) { n = 1; c = b & 31; min = 0x80 } else if (b >= 0xe0 && b < 0xf0) { n = 2; c = b & 15; min = 0x800 } else if (b >= 0xf0 && b < 0xf5) { n = 3; c = b & 7; min = 0x10000 } else fail('text', '文字不是合法 UTF-8')
    for (let k = 1; k <= n; k++) {
      const x = bytes[i + k]
      if (x === undefined || (x & 0xc0) !== 0x80) fail('text', '文字不是合法 UTF-8')
      c = c * 64 + (x & 63)
    }
    if (c < min || c > 0x10ffff || (c >= 0xd800 && c <= 0xdfff)) fail('text', '文字不是合法 UTF-8')
    s += String.fromCodePoint(c)
    i += n + 1
  }
  return s
}
function charCount(s) { return Array.from(s).length }
function cleanText(s, max, what) {
  const t = nfc(String(s == null ? '' : s).trim())
  if (charCount(t) > max) fail('too-long', `${what}超过 ${max} 字`, { limit: max })
  return t
}
function checkStoredText(bytes, max, what) {
  const s = utf8Decode(bytes)
  if (!s) fail('noncanonical', `${what}为空`)
  if (nfc(s) !== s) fail('noncanonical', `${what}不是规范的 Unicode 写法`)
  if (s !== s.trim()) fail('noncanonical', `${what}首尾有空白`)
  if (charCount(s) > max) fail('too-long', `${what}超过 ${max} 字`, { limit: max })
  return s
}
function compareBytes(a, b) {
  for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a[i] - b[i]
  return a.length - b.length
}

// ---------- 时间：本地钟面时间 ↔ 1970-01-01 00:00:00 起的秒数（前推格里历，有公元 0 年） ----------
function wallSeconds(t) {
  const { y, mo, d, h = 0, mi = 0, s = 0 } = t || {}
  if (![y, mo, d, h, mi, s].every(Number.isInteger)) fail('time', '开始时间无效')
  const date = new Date(0)
  date.setUTCFullYear(y, mo - 1, d)
  date.setUTCHours(h, mi, s, 0)
  const ms = date.getTime()
  const back = wallParts(ms / 1000)
  if (!Number.isFinite(ms) || back.y !== y || back.mo !== mo || back.d !== d || back.h !== h || back.mi !== mi || back.s !== s) fail('time', '开始时间无效')
  return ms / 1000
}
function wallParts(sec) {
  const date = new Date(sec * 1000)
  if (!Number.isFinite(date.getTime())) fail('time', '开始时间无效')
  return { y: date.getUTCFullYear(), mo: date.getUTCMonth() + 1, d: date.getUTCDate(), h: date.getUTCHours(), mi: date.getUTCMinutes(), s: date.getUTCSeconds() }
}

// ---------- 二进制层 ----------
// cast → 字段表 [{num, bytes}]，已按规范形式排好
function castToFields(cast, identityOnly) {
  if (!cast || typeof cast !== 'object') fail('input', '缺少卦的信息')
  const methodId = METHOD_ID[cast.method]
  if (!methodId) fail('method', '不认识的方法')
  const spec = METHODS[methodId]
  const fields = []
  const put = (num, bytes) => fields.push({ num, bytes })

  put(F.METHOD, uvarintBytes([methodId]))
  put(F.TIME, uvarintBytes([zigzag(wallSeconds(cast.time))]))

  const offset = cast.offset == null ? DEFAULT_OFFSET : cast.offset
  if (!Number.isInteger(offset) || Math.abs(offset) > MAX_OFFSET) fail('range', '时区偏移无效')
  if (offset !== DEFAULT_OFFSET) put(F.OFFSET, uvarintBytes([zigzag(offset)]))

  if (cast.numbers != null) {
    if (spec.allowed.indexOf(F.NUMBERS) < 0) fail('field', '这种方法不用报数')
    const nums = cast.numbers.map(Number)
    if (nums.length !== 3 || !nums.every(isUint)) fail('numbers', '报数必须是三个非负整数')
    put(F.NUMBERS, uvarintBytes(nums))
  } else if (spec.required.indexOf(F.NUMBERS) >= 0) fail('numbers', '缺少报数')

  if (cast.longitude != null && cast.longitude !== '') {
    if (spec.allowed.indexOf(F.LONGITUDE) < 0) fail('field', '这种方法不用经度')
    const lon = Math.round(Number(cast.longitude) * 100)
    if (!Number.isInteger(lon) || Math.abs(lon) > MAX_LONGITUDE) fail('range', '经度无效')
    put(F.LONGITUDE, uvarintBytes([zigzag(lon)]))
  }

  const ov = cast.overrides || {}
  const mg = ov.monthGeneral ? ZHI.indexOf(ov.monthGeneral) + 1 : 0
  const hb = ov.hourBranch ? ZHI.indexOf(ov.hourBranch) + 1 : 0
  const nm = ov.nobleMode === 'day' ? 1 : ov.nobleMode === 'night' ? 2 : 0
  if ((ov.monthGeneral && mg === 0) || (ov.hourBranch && hb === 0) || (ov.nobleMode && nm === 0)) fail('overrides', '手动改动无效')
  if (mg || hb || nm) {
    if (spec.allowed.indexOf(F.LIUREN_OVERRIDES) < 0) fail('field', '这种方法没有手动改动')
    put(F.LIUREN_OVERRIDES, uvarintBytes([mg, hb, nm]))
  }

  if (!identityOnly) {
    const q = cleanText(cast.question, MAX_QUESTION, '备注')
    if (q) put(F.QUESTION, utf8Encode(q))

    const tags = []
    ;(cast.tags || []).forEach((t) => {
      const c = cleanText(t, MAX_CUSTOM_TAG, '标签')
      const s = TAG_ALIASES[c] || c
      if (s && tags.indexOf(s) < 0) tags.push(s)
    })
    if (tags.length > MAX_TAGS) fail('too-many', `标签最多 ${MAX_TAGS} 个`)
    let mask = 0
    const custom = []
    tags.forEach((t) => { const bit = TAG_BITS.indexOf(t); if (bit >= 0) mask += 2 ** bit; else custom.push(utf8Encode(t)) })
    if (mask) put(F.TAGS, uvarintBytes([mask]))
    custom.sort(compareBytes).forEach((b) => put(F.CUSTOM_TAG, b))

    if (cast.accuracy) {
      const a = ACCURACY.indexOf(ACCURACY_ALIASES[cast.accuracy] || cast.accuracy) + 1
      if (!a) fail('accuracy', '反馈只能是符合、部分、不符')
      put(F.ACCURACY, uvarintBytes([a]))
    }
  }
  return fields
}

function fieldsToBytes(fields) {
  const out = []
  fields.forEach((f) => { writeUvarint(out, f.num); writeUvarint(out, f.bytes.length); f.bytes.forEach((b) => out.push(b)) })
  return out
}

// 字节流 → 字段表；检查排序、重复、截断
function bytesToFields(bytes) {
  const fields = []
  let pos = 0
  while (pos < bytes.length) {
    const n = readUvarint(bytes, pos)
    const len = readUvarint(bytes, n.next)
    if (len.next + len.value > bytes.length) fail('truncated', '数据不完整')
    const value = bytes.slice(len.next, len.next + len.value)
    const prev = fields[fields.length - 1]
    if (prev) {
      if (n.value < prev.num) fail('noncanonical', '字段顺序不对')
      if (n.value === prev.num && (n.value !== F.CUSTOM_TAG || compareBytes(prev.bytes, value) >= 0)) fail('noncanonical', '字段重复')
    }
    fields.push({ num: n.value, bytes: value })
    pos = len.next + len.value
  }
  return fields
}

// 字段表 → cast；逐条核对规范形式
function fieldsToCast(fields) {
  if (!fields.length || fields[0].num !== F.METHOD) fail('method', '缺少方法')
  const one = (f) => { const v = readUvarints(f.bytes); if (v.length !== 1) fail('noncanonical', '字段长度不对'); return v[0] }
  const methodId = one(fields[0])
  const spec = METHODS[methodId]
  if (!spec) fail('unsupported', '这个 PBC 来自更新的版本，请更新到最新版本', { field: 0 })
  const cast = { method: spec.name }
  const seen = new Set()
  let lossy = false // 含有不认识的附注信息：重新编码时会丢掉
  const tags = []

  fields.slice(1).forEach((f) => {
    const num = f.num
    if (num < 64 || num >= 128) {
      if (KNOWN_IDENTITY.indexOf(num) < 0) fail('unsupported', '这个 PBC 来自更新的版本，请更新到最新版本', { field: num })
      if (spec.allowed.indexOf(num) < 0) fail('field', '这种方法不该有这个字段', { field: num })
    }
    seen.add(num)
    switch (num) {
      case F.TIME: cast.time = wallParts(unzigzag(one(f))); break
      case F.OFFSET: {
        const v = unzigzag(one(f))
        if (v === DEFAULT_OFFSET) fail('noncanonical', '写出了默认的时区偏移')
        if (Math.abs(v) > MAX_OFFSET) fail('range', '时区偏移无效')
        cast.offset = v
        break
      }
      case F.NUMBERS: {
        const v = readUvarints(f.bytes)
        if (v.length !== 3) fail('numbers', '报数必须是三个数')
        cast.numbers = v
        break
      }
      case F.LONGITUDE: {
        const v = unzigzag(one(f))
        if (Math.abs(v) > MAX_LONGITUDE) fail('range', '经度无效')
        cast.longitude = v / 100
        break
      }
      case F.LIUREN_OVERRIDES: {
        const v = readUvarints(f.bytes)
        if (v.length !== 3 || v[0] > 12 || v[1] > 12 || v[2] > 2) fail('overrides', '手动改动无效')
        if (!v[0] && !v[1] && !v[2]) fail('noncanonical', '写出了全为自动的手动改动')
        cast.overrides = {
          monthGeneral: v[0] ? ZHI[v[0] - 1] : null,
          hourBranch: v[1] ? ZHI[v[1] - 1] : null,
          nobleMode: v[2] === 1 ? 'day' : v[2] === 2 ? 'night' : null,
        }
        break
      }
      case F.QUESTION: cast.question = checkStoredText(f.bytes, MAX_QUESTION, '备注'); break
      case F.TAGS: {
        const mask = one(f)
        if (!mask) fail('noncanonical', '写出了空的标签')
        // 不认识的标签位来自更新的版本：附注信息，跳过
        TAG_BITS.forEach((t, i) => { if (Math.floor(mask / 2 ** i) % 2) tags.push(t) })
        if (mask >= 2 ** TAG_BITS.length) lossy = true
        break
      }
      case F.CUSTOM_TAG: {
        const t = checkStoredText(f.bytes, MAX_CUSTOM_TAG, '标签')
        if (TAG_BITS.indexOf(t) >= 0) fail('noncanonical', '自带标签应写在位图里')
        tags.push(t)
        break
      }
      case F.ACCURACY: {
        const a = one(f)
        if (a < 1 || a > 3) fail('accuracy', '反馈无效')
        cast.accuracy = ACCURACY[a - 1]
        break
      }
      default: lossy = true // 不认识的附注字段：跳过，重新编码时也不写回
    }
  })
  spec.required.forEach((num) => { if (!seen.has(num)) fail('field', '缺少必填字段', { field: num }) })
  if (tags.length) {
    // 位图里的标签按位序，自定义的接在后面
    const builtin = TAG_BITS.filter((t) => tags.indexOf(t) >= 0)
    cast.tags = builtin.concat(tags.filter((t) => TAG_BITS.indexOf(t) < 0))
    if (cast.tags.length > MAX_TAGS) fail('too-many', `标签最多 ${MAX_TAGS} 个`)
  }
  return { cast, lossy }
}

// ---------- 文字层：Crockford Base32 + bech32m 校验 ----------
function polymod(values) {
  const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3]
  let chk = 1
  values.forEach((v) => {
    const top = chk >>> 25
    chk = (((chk & 0x1ffffff) << 5) ^ v) >>> 0
    for (let i = 0; i < 5; i++) if ((top >>> i) & 1) chk = (chk ^ GEN[i]) >>> 0
  })
  return chk
}
function hrpExpand(hrp) {
  const out = []
  for (let i = 0; i < hrp.length; i++) out.push(hrp.charCodeAt(i) >> 5)
  out.push(0)
  for (let i = 0; i < hrp.length; i++) out.push(hrp.charCodeAt(i) & 31)
  return out
}
function checksum(symbols) {
  const mod = polymod(hrpExpand(HRP).concat(symbols, [0, 0, 0, 0, 0, 0])) ^ BECH32M_CONST
  const out = []
  for (let i = 0; i < CHECK_LEN; i++) out.push((mod >>> (5 * (5 - i))) & 31)
  return out
}
function verify(symbols) { return polymod(hrpExpand(HRP).concat(symbols)) === BECH32M_CONST }

function bytesTo5(bytes) {
  const out = []
  let acc = 0
  let bits = 0
  bytes.forEach((b) => {
    acc = ((acc << 8) | b) & 0xfff
    bits += 8
    while (bits >= 5) { bits -= 5; out.push((acc >> bits) & 31) }
  })
  if (bits) out.push((acc << (5 - bits)) & 31)
  return out
}
function fiveToBytes(symbols) {
  const out = []
  let acc = 0
  let bits = 0
  symbols.forEach((v) => {
    acc = ((acc << 5) | v) & 0xfff
    bits += 5
    if (bits >= 8) { bits -= 8; out.push((acc >> bits) & 0xff) }
  })
  if (bits >= 5 || ((acc << (8 - bits)) & 0xff)) fail('noncanonical', 'PBC 末尾的补齐位不对')
  return out
}

function bytesToText(bytes) {
  const symbols = [VERSION].concat(bytesTo5(bytes))
  return PREFIX + symbols.concat(checksum(symbols)).map((v) => ALPHABET[v]).join('')
}

// §5.3 输入预处理：只在这里容错
function normalizeInput(text) {
  let s = String(text == null ? '' : text)
  if (typeof s.normalize === 'function') s = s.normalize('NFKC')
  s = s.toUpperCase().replace(/[\s\-‐-―−﹘﹣－​-‍⁠﻿]/g, '')
  return s.replace(/O/g, '0').replace(/[IL]/g, '1')
}

// 校验失败时找“只错一个字符就能对上”的位置，只提示，不纠正
function locateTypo(symbols) {
  const hits = []
  for (let i = 0; i < symbols.length && hits.length < 2; i++) {
    const orig = symbols[i]
    for (let v = 0; v < 32; v++) {
      if (v === orig) continue
      symbols[i] = v
      if (verify(symbols)) { hits.push(i); break }
    }
    symbols[i] = orig
  }
  return hits.length === 1 ? hits[0] : -1
}

function textToBytes(text) {
  const s = normalizeInput(text)
  if (s.slice(0, PREFIX.length) !== PREFIX) fail('prefix', '不是 PBC')
  const body = s.slice(PREFIX.length)
  if (body.length < 1 + CHECK_LEN + 1) fail('length', 'PBC 太短')
  const symbols = []
  for (let i = 0; i < body.length; i++) {
    const v = ALPHABET.indexOf(body[i])
    if (v < 0) fail('char', `第 ${PREFIX.length + i + 1} 个字符不是 PBC里会有的字符`, { position: PREFIX.length + i })
    symbols.push(v)
  }
  if (!verify(symbols)) {
    const at = locateTypo(symbols.slice())
    fail('checksum', at >= 0 ? `PBC 校验不通过，可能是第 ${PREFIX.length + at + 1} 个字符（不算连字符）抄错了` : 'PBC 校验不通过，可能抄错了', { position: at >= 0 ? PREFIX.length + at : -1 })
  }
  if (symbols[0] !== VERSION) fail('version', '这个 PBC 来自更新的版本，请更新到最新版本')
  return fiveToBytes(symbols.slice(1, symbols.length - CHECK_LEN))
}

// ---------- 对外接口 ----------
// cast → 规范形式的卦码（不带分隔符）。identity: true 时只编卦本身
function encode(cast, options) {
  const identityOnly = Boolean(options && options.identity)
  return bytesToText(fieldsToBytes(castToFields(cast, identityOnly)))
}

// 卦码 → { cast, code, identity }。不规范、不认识的一律抛 CastCodeError
function decode(text) {
  const bytes = textToBytes(text)
  const fields = bytesToFields(bytes)
  const { cast, lossy } = fieldsToCast(fields)
  const code = encode(cast)
  // 带着不认识的附注信息时，code 会比原文短（附注被丢掉），这是规范要求；
  // 除此之外原文必须本来就是规范形式（逐条检查之外再兜一次底）
  if (!lossy && normalizeInput(text) !== code) fail('noncanonical', 'PBC 不是规范写法')
  return { cast, code, identity: encode(cast, { identity: true }) }
}

// 只取身份码：判断是不是同一卦用它
function identityOf(text) { return decode(text).identity }

// 卦例集（规范 §13）：每行一条卦码；空行、第一个非空白字符是 # 的说明行跳过；行内不能带说明。
// 返回每条卦码一项：{ line（从 1 起的行号）, text（原文）, cast, code, identity }，解不开的是 { line, text, error }。
// 解不开的行不影响其他行；怎么处理（跳过、报错）由调用方决定。
function readCollection(text) {
  const out = []
  String(text == null ? '' : text).replace(/^﻿/, '').split(/\r\n|\r|\n/).forEach((raw, i) => {
    const s = raw.trim()
    if (!s || s.charAt(0) === '#' || s.charAt(0) === '＃') return
    try { out.push(Object.assign({ line: i + 1, text: s }, decode(s))) } catch (err) {
      out.push({ line: i + 1, text: s, error: err })
    }
  })
  return out
}

// 显示用：每 5 个字符一个连字符
function format(code, group) {
  const n = group || 5
  const s = String(code)
  const parts = []
  for (let i = 0; i < s.length; i += n) parts.push(s.slice(i, i + n))
  return parts.join('-')
}

// 小程序码的 scene（≤32 个字符）：身份字节流的 base64url，不带前缀和校验
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
function toScene(cast) {
  const bytes = fieldsToBytes(castToFields(cast, true))
  let out = ''
  for (let i = 0; i < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0)
    const chars = Math.min(4, Math.ceil(((bytes.length - i) * 8) / 6))
    for (let k = 0; k < chars; k++) out += B64[(n >> (18 - 6 * k)) & 63]
  }
  return out
}
function fromScene(scene) {
  const s = String(scene || '')
  if (s.length % 4 === 1) fail('length', '小程序码参数无效')
  const bytes = []
  for (let i = 0; i < s.length; i += 4) {
    const chunk = s.slice(i, i + 4)
    let n = 0
    for (let k = 0; k < 4; k++) {
      const v = k < chunk.length ? B64.indexOf(chunk[k]) : 0
      if (v < 0) fail('char', '小程序码参数无效')
      n = (n << 6) | v
    }
    const count = chunk.length - 1
    for (let k = 0; k < count; k++) bytes.push((n >> (16 - 8 * k)) & 0xff)
  }
  const fields = bytesToFields(bytes)
  if (fields.some((f) => f.num >= 64)) fail('noncanonical', '小程序码参数里不能有附注')
  const { cast } = fieldsToCast(fields)
  // 补齐位不为 0 等写法，重新编码后对不上，一并拒收
  if (toScene(cast) !== s) fail('noncanonical', '小程序码参数不是规范写法')
  return cast
}

// ---------- 和往昔记录互转 ----------
const pad = (n) => String(n).padStart(2, '0')
function parseDateTime(dateStr, timeStr) {
  const d = String(dateStr || '').match(/^(-?\d{1,6})-(\d{1,2})-(\d{1,2})$/)
  const t = String(timeStr || '').match(/^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/)
  if (!d || !t) fail('time', '开始时间无效')
  return { y: Number(d[1]), mo: Number(d[2]), d: Number(d[3]), h: Number(t[1]), mi: Number(t[2]), s: Number(t[3] || 0) }
}
function dateStrOf(t) { return `${t.y}-${pad(t.mo)}-${pad(t.d)}` }
function timeStrOf(t) { return `${pad(t.h)}:${pad(t.mi)}${t.s ? `:${pad(t.s)}` : ''}` }

// 往昔记录（serializeHistoryItem 的格式）→ cast
function fromRecord(record) {
  if (!record) fail('input', '缺少记录')
  const annotations = { tags: record.tags || [], accuracy: record.accuracy || null }
  if (record.type === 'xiaoliuren') {
    const input = record.xlrInput || {}
    return Object.assign({ method: 'xiaoliuren', time: parseDateTime(input.dateStr, input.timeStr), numbers: input.nums || null, question: input.question || '' }, annotations)
  }
  if (record.type === 'liuren') {
    const input = record.liurenInput || {}
    return Object.assign({
      method: 'liuren',
      time: parseDateTime(input.dateStr, input.timeStr),
      longitude: input.longitude == null || input.longitude === '' ? null : input.longitude,
      overrides: input.overrides || null,
      question: input.question || '',
    }, annotations)
  }
  const m = String(record.timestamp || '').match(/^(\d{1,6})-(\d{1,2})-(\d{1,2}) (\d{1,2}:\d{1,2}(?::\d{1,2})?)$/)
  if (!m) fail('time', '开始时间无效')
  return Object.assign({ method: 'meihua', time: parseDateTime(`${m[1]}-${m[2]}-${m[3]}`, m[4]), numbers: record.inputNums, question: record.note || '' }, annotations)
}

// cast → 各方法的排盘输入。梅花给出钟面时刻的毫秒数，直接交给 performDivination(nums, wallMs)
function toInput(cast) {
  const t = cast.time
  const base = { question: cast.question || '', tags: cast.tags || [], accuracy: cast.accuracy || null, offset: cast.offset == null ? DEFAULT_OFFSET : cast.offset }
  if (cast.method === 'meihua') {
    return Object.assign(base, { method: 'meihua', nums: cast.numbers.slice(), wallMs: wallSeconds(t) * 1000, timestamp: `${dateStrOf(t)} ${pad(t.h)}:${pad(t.mi)}:${pad(t.s)}` })
  }
  if (cast.method === 'xiaoliuren') {
    return Object.assign(base, { method: 'xiaoliuren', dateStr: dateStrOf(t), timeStr: timeStrOf(t), nums: cast.numbers ? cast.numbers.slice() : null })
  }
  return Object.assign(base, {
    method: 'liuren',
    dateStr: dateStrOf(t),
    timeStr: timeStrOf(t),
    longitude: cast.longitude == null ? null : cast.longitude,
    overrides: cast.overrides || { monthGeneral: null, hourBranch: null, nobleMode: null },
  })
}

module.exports = {
  CastCodeError,
  encode,
  decode,
  identityOf,
  readCollection,
  format,
  normalizeInput,
  toScene,
  fromScene,
  fromRecord,
  toInput,
  MAX_QUESTION,
  TAG_BITS,
  // 测试用：直接拼字节、拼文字，造不规范的样例
  _internal: { polymod, hrpExpand, BECH32M_CONST, fieldsToBytes, bytesToFields, bytesToText, textToBytes, castToFields, utf8Encode, utf8Decode, wallSeconds, wallParts },
}

// Keep the canvas, scroll position and controls alive when changing languages.
addEventListener('pageshow',()=>requestAnimationFrame(()=>document.documentElement.classList.add('ready')))
const languageLink=$('.language')
let changing=false
languageLink.addEventListener('click',async event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return
  event.preventDefault()
  if(changing)return
  changing=true
  try{
    const response=await fetch(languageLink.href)
    if(!response.ok)throw Error('Missing translation')
    const doc=new DOMParser().parseFromString(await response.text(),'text/html')
    const next=doc.documentElement.lang
    if(!doc.querySelector('.tools')||next===document.documentElement.lang)throw Error('Invalid language')
    const anchor=parts[prev],offset=anchor.getBoundingClientRect().top
    const url=languageLink.href
    document.documentElement.classList.remove('ready')
    en=next==='en'
    document.documentElement.lang=next
    labelContents()
    document.title=doc.title
    $('meta[name=description]').content=doc.querySelector('meta[name=description]').content
    for(const selector of ['header','footer','.hero>a','.part h2','.part p','#pbb table','.part a','#swap','#decode','#copy','#run']){
      const translated=doc.querySelectorAll(selector)
      document.querySelectorAll(selector).forEach((el,i)=>{
        const src=translated[i]
        if(selector==='header'){
          el.querySelector('nav').innerHTML=src.querySelector('nav').innerHTML
          el.querySelector('.logo').ariaLabel=src.querySelector('.logo').ariaLabel
          el.querySelector('.tools>a:last-child').innerHTML=src.querySelector('.tools>a:last-child').innerHTML
          const link=src.querySelector('.language')
          for(const attr of link.attributes)languageLink.setAttribute(attr.name,attr.value)
          languageLink.textContent=link.textContent
        }else{
          el.innerHTML=src.innerHTML
          if(el.matches("#pbb a,#pbc a"))el.setAttribute("href",src.getAttribute("href"))
          if(el.matches('h2'))el.className=src.className
        }
      })
    }
    const motion=$('#motion')
    motion.title=paused?(en?'Play motion':'播放动效'):doc.querySelector('#motion').title
    motion.setAttribute('aria-label',motion.title)
    if($('#decoded').childElementCount){$('#decoded').replaceChildren();decoded(module.exports)}
    history.replaceState(null,'',url)
    window.scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:'instant'})
    prev=-1
    fit()
    requestAnimationFrame(()=>document.documentElement.classList.add('ready'))
  }catch{location.assign(languageLink.href)}
  finally{changing=false}
})

// Keep the same navigation links in both layouts, including after a language change.
const bar = $('header')
const menu = document.createElement('button')
menu.className = 'contents'
menu.type = 'button'
menu.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9H22"/><path d="M2 15H22"/></svg>'
const links = bar.querySelector('nav')
links.id = 'chapters'
menu.setAttribute('aria-controls',links.id)
function toggleContents(open){
  menu.setAttribute('aria-expanded',String(open))
  bar.classList.toggle('expanded',open)
}
function labelContents(){
  menu.setAttribute('aria-label',en?'Sections':'章节目录')
}
bar.insertBefore(menu,links)
bar.classList.add('has-menu')
labelContents()
toggleContents(false)
menu.onclick=()=>toggleContents(!bar.classList.contains('expanded'))
document.addEventListener('click',e=>{
  if(!menu.contains(e.target))toggleContents(false)
})
document.addEventListener('focusin',e=>{
  if(!bar.contains(e.target))toggleContents(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&bar.classList.contains('expanded')){
    toggleContents(false)
    menu.focus()
  }
})
window.addEventListener('scroll',()=>{
  if(bar.classList.contains('expanded'))toggleContents(false)
},{passive:true})

function pageStops(){
 const end=document.documentElement.scrollHeight-innerHeight
 const result=[]
 for(const part of parts){
  const top=Math.min(end,part.offsetTop)
  result.push(top)
  // Keep the end of expanded content reachable on short screens.
  const extra=part.offsetHeight-innerHeight
  if(extra>16)result.push(Math.min(end,top+extra))
 }
 return [...new Set([...result,end])]
}
const turns=installTurns($('.story'),pageStops,(to,progress,starting)=>{
 if(to==null)transition=null
 else if(starting){
  // Freeze the current mix, so a second click can redirect a moving shape.
  const index=parts.findLastIndex(p=>p.offsetTop<=to+2)
  transition={source:rows.map(rowShape),target:shapes[index],progress}
 }else transition.progress=progress
 sync()
},top=>{
 const section=parts.filter(p=>p.offsetTop<=top+2).at(-1)
 history.replaceState(null,'',location.pathname+location.search+(section&&section!==parts[0]?'#'+section.id:''))
})
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]')
 if(!link||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 const section=link.hash?document.getElementById(link.hash.slice(1)):parts[0]
 if(!parts.includes(section))return
 event.preventDefault()
 turns.jump(section.offsetTop)
})
