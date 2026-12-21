// Refresh with node _build/board.cjs <public report.json> after updating model metadata and methodology.
const fs=require('node:fs'),assert=require('node:assert/strict')
process.chdir(__dirname+'/..')
// Import three-paper runs with --api or --web <merge-directory> [<merge-directory> ...].
const args=process.argv.slice(2),read=file=>JSON.parse(fs.readFileSync(file))
const current=read('pbb/scores.json')
const data=args.length&&!args[0].startsWith('--')?read(args.shift()):current
const {processScores:s,version,analysis}=data
if(version===current.version){
 data.baziScores??=current.baziScores
 data.webScores??=current.webScores
 if(current.apiScores)data.apiScores??=current.apiScores
}
if(args.length){
 const mode=args.shift()
 assert(['--web','--api'].includes(mode)&&args.length&&version==='0.5')
 const cohort=data[mode==='--api'?'apiScores':'webScores']??={questionsPerPaper:20,papers:3,final:{}}
 assert.equal(cohort.questionsPerPaper*cohort.papers,s.questionsPerModel)
 for(const dir of args){
  const report=read(dir+'/summary.json'),rows=read(dir+'/rows.json')
  assert(report.final&&report.retry===0&&report.tasks===report.paired&&report.disputes===report.ruled)
  for(const [key,score] of Object.entries(report.final)){
   if(key.startsWith('single/'))continue
   if(mode==='--api')assert(report.tasks===s.questionsPerModel)
   const group=rows.filter(r=>r.system===key)
   assert(group.length>0 && group.length<=s.questionsPerModel && group.length%cohort.questionsPerPaper===0)
   assert.equal(new Set(group.map(r=>r.id)).size,group.length)
   assert(group.every(r=>/^5[ABC](0[1-9]|1[0-9]|20)$/.test(r.id)&&Number.isFinite(r.final)&&!r.info.pending&&!r.info.secondMissing))
   assert(Math.abs(group.reduce((n,r)=>n+r.final,0)/group.length-score)<=0.050001)
   if(mode==='--api')assert.equal(group.length,s.questionsPerModel)
   if(group.length===s.questionsPerModel){
    delete cohort.incomplete?.[key]
    cohort.final[key]=score
   }else{
    assert(!(key in cohort.final))
    const missing=[...'ABC'].filter(letter=>!group.some(r=>r.id[1]===letter))
    assert.equal(group.length+missing.length*cohort.questionsPerPaper,s.questionsPerModel)
    cohort.incomplete??={}
    cohort.incomplete[key]={answered:group.length,missing}
   }
  }
 }
}
const meta={
 astra:['OpenAI','Astra 6.3','gpt-6.3-astra'],
 sol:['OpenAI','Sol 6.2','gpt-6.2-sol'],
 terra:['OpenAI','Terra 6.1','gpt-6.1-terra'],
 pro:['DeepSeek','DeepSeek V4-Pro-0813','deepseek-v4-pro'],
 flash:['DeepSeek','DeepSeek V4.1-Flash-1214','deepseek-flash'],
 on:['DeepSeek','DeepSeek 深度思考','deepseek-on','DeepSeek DeepThink'],
 off:['DeepSeek','DeepSeek 普通','deepseek-off','DeepSeek Standard'],
 m4:['MiniMax','MiniMax M4 High','minimax-m4-high'],
 normal:['字节跳动','豆包 快速','doubao-normal','Doubao Fast','ByteDance'],
 expert:['字节跳动','豆包 专家','doubao-expert','Doubao Expert','ByteDance']
}
for(const [key,entry] of Object.entries({...data.webScores?.incomplete,...data.apiScores?.incomplete})){
 assert(!Object.hasOwn(data.webScores?.final||{},key)&&!Object.hasOwn(data.apiScores?.final||{},key))
 delete entry.score
}

const web=data.webScores?.final||{},api=data.apiScores?.final||{}
for(const key of Object.keys(api))assert(!(key in web)&&!(key in s.final))
const meihua={...s.final,...web,...api}
const bazi=data.baziScores.final
assert.equal(data.baziScores.questionsPerPaper*data.baziScores.papers,60)
for(const key of Object.keys(bazi)){
 assert(meta[key] && !data.baziScores.incomplete?.[key])
}
const combined=data.combinedScores={}
for(const [key,value] of Object.entries(meihua)){
 if(Object.hasOwn(bazi,key))combined[key]=(Math.round(value*10)+Math.round(bazi[key]*10))/20
}
function ranking(scores){
 const seen=new Set()
 return Object.entries(scores).sort((a,b)=>b[1]-a[1]).map(([key,score])=>{
 const [brand,name,id,nameEn=name,brandEn=brand]=meta[key],top=!seen.has(brand)
 seen.add(brand)
 assert(Number.isFinite(score)&&score>=0&&score<=100)
 if(scores===meihua){
 if(key in web||key in api){
  assert(!(key in s.final))
 }else{
  const auto=data.automated[key]
  assert(auto.complete&&auto.graded===s.questionsPerModel)
  assert.equal(analysis.scores[key].mean.toFixed(1),score.toFixed(1))
 }
 }
 return {brand,name,id,nameEn,brandEn,top,score:score.toFixed(scores===combined?2:1)}
 })
}
const boards={combined:ranking(combined),meihua:ranking(meihua),bazi:ranking(bazi)}
const leaders=boards.combined.filter(m=>m.top)
fs.writeFileSync('pbb/scores.json',JSON.stringify(data,null,2)+'\n')
const arrow='<svg class="external" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13L13 3M4 3H13V12"/></svg>'
function ribbon(){
 return '<svg class="ribbon" aria-hidden="true" viewBox="0 0 720 240"><g transform="translate(0 42) scale(1 .65)">'+
  '<path/>'.repeat(21)+'</g></svg>'
}
for (const en of [false,true]){
 const tr=(zh,eng)=>en?eng:zh,home=en?'en.html':'index.html',lang=tr('zh-CN','en')
 const file=fs.readFileSync(home,'utf8')
 const local=m=>{
  const name=tr(m.name,m.nameEn)
  const fullName=m.id.startsWith('gpt-') ? name.replace(/^(\w+) ([\d.]+)$/, 'GPT-$2 $1') : name
  const search=[...new Set([fullName,m.name,m.nameEn,m.brand,m.brandEn,m.id])].join(' ')
  return {...m,brand:tr(m.brand,m.brandEn),name,fullName,search}
 }
 const preview=leaders.slice(0,3).map(local).map(m=>`  <tr><th scope="row">${m.fullName}<small>${m.brand}</small></th><td>${m.score}</td></tr>`).join('\n')
 const title=tr('模型榜单','Leaderboard')
 const caption=tr('综合分 · 每家最高分','Overall · Best per provider')
 const intro=tr('梅花与八字各 60 题，比较不同 AI 的解读。','Compare AI interpretations across 60 Meihua and 60 BaZi cases.')
 const section=`<section id="pbb" class="part">
<article>
<div class="eyebrow">06</div>
<h2><span class="initials">PBBench</span> <small>v${version}</small></h2>
<p>${intro}</p>
<table><caption>${caption}</caption>
${preview}
</table>
<a class="link" href="./pbb/${en?'en.html':''}">${tr('查看榜单','View leaderboard')}${file.match(/<svg class="external".*?<\/svg>/)[0]}</a>
</article></section>`
 fs.writeFileSync(home,file.replace(/<section id="pbb"[\s\S]*?<\/section>/,section))
 const labels={combined:tr('综合得分','Overall'),meihua:tr('梅花','Meihua'),bazi:tr('八字','BaZi')}
 const tabs=Object.keys(labels).map(key=>`<button data-track="${key}" aria-controls="list-${key}" aria-pressed="${key==='combined'}">${labels[key]}</button>`).join('')
 const list=models=>models.map(local).map(m=>`<li class="model" data-model="${m.id}" data-top="${m.top}" data-search="${m.search}">
<span class="rank">${String(models.findIndex(x=>x.score===m.score)+1).padStart(2,"0")}</span>
<span class="name">${m.fullName}<small>${m.brand}</small></span>
<span class="trace" aria-hidden="true"><i style="width:${m.score}%"></i></span>
<span class="score">${m.score}</span></li>`).join('\n')
 const lists=Object.entries(boards).map(([key,models])=>`<ul id="list-${key}" aria-label="${labels[key]}"${key==='combined'?'':' hidden'}>${list(models)}</ul>`).join('\n')
 const partial=Object.entries({...data.webScores?.incomplete,...data.apiScores?.incomplete}).map(([k,r])=>{
  const [,name,,eng=name]=meta[k]
  return '<p>'+tr(name+' · 已答 '+r.answered+' 题。缺 '+r.missing.join('、')+' 卷，未参与排名。',eng+' · '+r.answered+' answers. Missing '+r.missing.join(', ')+', excluded from ranking.')+'</p>'
 }).join('')
 const report='https://github.com/PBlossom-Labs/pbbench/blob/main/reports/combined.md'
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f8f7f2">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#191a18">
<title>${title} · PB</title><meta name="description" content="${intro}">
<link rel="icon" href="../assets/logo.svg"><link rel="stylesheet" href="board.css?v=19">
<link rel="stylesheet" href="../assets/type.css?v=3">
<script defer src="board.js?v=14"></script></head>
<body>
<div class="mast"><header><a class="brand" href="../${en?'en.html':''}#pbb"><img src="../assets/logo.svg" width="34" height="34" alt="${tr('返回 PBlossom 介绍页','Back to PBlossom')}"></a>
<nav><a class="lang" href="${en?'./':'en.html'}">${tr('EN','中文')}</a><a href="https://pblossom.art/">${tr('打开应用','Open app')}${arrow}</a></nav></header>
<div class="heading">
<section class="intro"><div><div class="kicker"><span class="initials">PBBench</span> / v${version}</div><h1>${title}</h1><div class="tracks" role="group" aria-label="${tr('评测项目','Benchmark')}">${tabs}</div></div>${ribbon()}</section>

<div class="controls"><div role="group" aria-label="${tr('显示范围','View')}"><button id="best" aria-pressed="false">${tr('每家最高分','Best per provider')}</button><button id="all" aria-pressed="true">${tr('全部模型','All models')}</button></div>
<button class="find" aria-controls="lookup" aria-expanded="false" aria-label="${tr('搜索模型','Search models')}"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg></button></div>
<div id="lookup" hidden><input type="search" autocomplete="off" placeholder="${tr('搜索模型或厂商','Find a model or provider')}" aria-label="${tr('搜索模型或厂商','Find a model or provider')}"></div>
</div></div>
<main><section id="board" aria-label="${title}">
<div class="results">
${lists}
<p id="empty" role="status" hidden>${tr('没有找到相关模型。','No matching models.')}</p>
</div>
<div class="note" id="method">${partial}<p>${tr('梅花与八字各 60 题，各占综合分的 50%。仅计入完成相应测试的模型。分数反映解读与评分标准的一致程度，不能衡量预测准确率。','Overall scores average two 60-question tests, Meihua and BaZi. Each ranking includes only completed tests. Scores measure agreement with the rubric, not predictive accuracy.')}</p>
<a href="${report}">${tr('测试方法与报告','Methods and results')}${arrow}</a></div>
</section>
</main><footer><a href="../${en?'en.html':''}#pbb">${tr('返回介绍页','Back to PBlossom')}</a><a href="scores.json" download>${tr('下载数据','Download data')}${arrow}</a></footer>
</body></html>\n`
 fs.writeFileSync('pbb/'+home,html)
}
