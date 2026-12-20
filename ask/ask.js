const $=id=>document.getElementById(id)
const methods=$('method'), question=$('question'), chart=$('chart')
let en=new URL(location.href).searchParams.get('lang')==='en'
const t=(zh,english)=>en?english:zh
const labels=[...document.querySelectorAll('[data-en]')]
labels.forEach(el=>el.dataset.zh=el.textContent)
function render(){
  document.documentElement.lang=t('zh-CN','en')
  document.title=t('一问','One Question')+' · PBlossom'
  document.querySelector('.brand').href='https://wjsgzz.github.io/PBlossom/'+t('','en.html')
  for(const el of labels)el.textContent=el.dataset[t('zh','en')]
  $('lang').textContent=t('EN','中文')
  $('lang').ariaLabel=t('English','简体中文')
  question.placeholder=t('此刻，你想问什么？','What’s on your mind?')
  question.ariaLabel=t('你的问题','Your question')
  chart.placeholder=t('粘贴盘面文字或复算链接','Paste the original chart or its replay link')
  chart.ariaLabel=t('原盘','Original chart')
  methods.ariaLabel=t('选择方法','Choose a method')
  $('close').ariaLabel=t('关闭','Close')
  $('status').textContent=''
  updateMotion()
}
$('lang').onclick=()=>{
  en=!en
  history.replaceState(null,'',location.pathname+(en?'?lang=en':''))
  render()
}
$('attach').onclick=()=>{
  chart.hidden=!chart.hidden
  $('attach').setAttribute('aria-expanded',String(!chart.hidden))
  if(!chart.hidden)chart.focus()
  $('status').textContent=''
}
function promptText(){
  const name=methods.selectedOptions[0].textContent
  const original=chart.hidden?'':chart.value.trim()
  const url='https://pblossom.art/skills/'+methods.value+'/SKILL.md'
  const parts=[
    t('请用中文回答。所选方法为','Reply in English. Use ')+name+t('。','.'),
    original?t('只用附上的原盘或复算链接，追问时沿用原盘。若缺少必要字段或方法不符，请先问我，勿重排。','Use only the supplied chart or replay link, including for follow-ups. If details are missing or the method differs, ask me. Do not cast again.'):
    t('先了解我的问题，普通聊天不排盘。已有盘面或追问时沿用原盘。新排盘先读 https://pblossom.art/llms.txt ，仅用必要参数实际请求 API，不发送问题原文。核对同次响应的 ok、type、input.calculation、data，附原始 replayUrl。无法读取时停下，请我贴回结果，禁止模拟。','Clarify my question if needed. Do not cast for casual conversation. Reuse an existing chart on follow-ups. For a new chart, read https://pblossom.art/llms.txt and call the API with calculation parameters only. Never send my question. Check ok, type, input.calculation and data in the same response and include its original replayUrl. If unavailable, stop and ask for the result. Never simulate a chart.'),
    t('只要排盘时列盘即止。需要解读才读以下指南，读不到请我贴出。区分盘面与推断，先回应问题，再简述依据与不确定处。','If I ask only for a chart, stop there. For interpretation, read the guide below or ask me to paste it if inaccessible. Answer briefly, separating chart data from inference and noting uncertainty.'),
    url
  ]
  if(question.value.trim())parts.push('\n'+t('我的问题','My question')+'\n'+question.value.trim())
  if(original)parts.push('\n'+t('原盘','Original chart')+'\n'+original)
  return parts.join('\n')
}
function valid(){
  if(chart.hidden||chart.value.trim())return true
  $('status').textContent=t('请粘贴原盘，或收起「已有盘面」。','Paste a chart or close Existing chart.')
  chart.focus()
  return false
}
function show(){
  if(!valid())return
  $('text').value=promptText()
  $('feedback').textContent=''
  document.querySelector('dialog').showModal()
}
$('preview').onclick=show
$('close').onclick=()=>document.querySelector('dialog').close()
async function copy(){
  if(!valid())return
  const dialog=document.querySelector('dialog')
  const result=dialog.open?$('feedback'):$('status')
  try{
    await navigator.clipboard.writeText(promptText())
    result.textContent=t('已复制','Copied')
  }catch{
    if(!dialog.open)show()
    $('text').focus()
    $('text').select()
    $('feedback').textContent=t('请手动复制选中的文字','Copy the selected text manually')
  }
}
$('copy').onclick=$('again').onclick=copy
for(const control of [question,chart,methods])control.oninput=()=>{$('status').textContent=''}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduced.matches,frame=0,last=0,time=0,x=0,y=0,tx=0,ty=0
const lines=Array.from({length:35},(_,i)=>{
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  if(i===17)path.setAttribute('stroke','#bb4524')
  $('lines').append(path)
  return path
})
function draw(now){
  const dt=Math.min(.05,(now-last)/1000)
  last=now
  time+=dt*.48
  x+=(tx-x)*(1-Math.exp(-4*dt))
  y+=(ty-y)*(1-Math.exp(-4*dt))
  const a=32*Math.sin(time)+x*45,b=25*Math.cos(time*.8)+y*36
  lines.forEach((path,i)=>{
    const u=i/34,v=Math.sin(u*Math.PI)
    const left=38+108*u,top=66+110*u+b*v
    const right=558-98*u,bottom=470-105*u+a*v*.5
    path.setAttribute('d',`M${left} ${302+133*u} C${left-28} ${116+108*u} ${292+a+152*u} ${top-142} ${342+a+74*u} ${top+22} S${109+55*u} ${bottom-48} ${224+38*u} ${bottom-5} S${right+20} ${bottom-18} ${right} ${174-70*u}`)
  })
  if(!paused)frame=requestAnimationFrame(draw)
}
function updateMotion(){
  cancelAnimationFrame(frame)
  $('motion').ariaLabel=paused?t('播放动效','Play motion'):t('暂停动效','Pause motion')
  $('motion').querySelector('path').setAttribute('d',paused?'M4 3L15 9L4 15Z':'M6 3V15M12 3V15')
  last=performance.now()
  draw(last)
}
$('motion').onclick=()=>{paused=!paused;updateMotion()}
reduced.onchange=()=>{paused=reduced.matches;updateMotion()}
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true})
render()
