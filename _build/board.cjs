// Refresh with node _build/board.cjs <public report.json> after updating model metadata and methodology.
const fs=require('node:fs'),assert=require('node:assert/strict')
process.chdir(__dirname+'/..')
const data=JSON.parse(fs.readFileSync(process.argv[2]||'pbb/scores.json'))
const meta={
 astra:['OpenAI','Astra 6.3','gpt-6.3-astra'],
 sol:['OpenAI','Sol 6.2','gpt-6.2-sol'],
 terra:['OpenAI','Terra 6.1','gpt-6.1-terra'],
 flash:['DeepSeek','DeepSeek Flash','deepseek-flash']
}
const {processScores:s,version,analysis}=data
const seen=new Set()
const models=Object.entries(s.final).sort((a,b)=>b[1]-a[1]).map(([key,score])=>{
 const [brand,name,id]=meta[key],auto=data.automated[key],top=!seen.has(brand)
 seen.add(brand)
 assert(auto.complete&&auto.graded===s.questionsPerModel&&score>=0&&score<=100)
 const stat=analysis.scores[key]
 assert.equal(stat.mean.toFixed(1),score.toFixed(1))
 return {brand,name,id,top,score:score.toFixed(1)}
})
const leaders=models.filter(m=>m.top)
fs.writeFileSync('pbb/scores.json',JSON.stringify(data,null,2)+'\n')
const arrow='<svg class="external" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13L13 3M4 3H13V12"/></svg>'
function ribbon(){
 let paths=''
 for(let i=0;i<41;i++){
 const f=i/40
 paths+='<path d="M0 '+(140+56*f)+' C165 '+(185-180*f)+' 219 '+(-105+485*f)+' 383 '+(91+90*f)+' S570 '+(245-290*f)+' 700 '+(65+54*f)+'" '+(i===20?'stroke="#ba482c" stroke-width="2"':'')+'/>'
 }
 return '<svg class="ribbon" aria-hidden="true" viewBox="0 0 700 270">'+paths+'</svg>'
}
for (const en of [false,true]){
 const tr=(zh,eng)=>en?eng:zh,home=en?'en.html':'index.html',lang=tr('zh-CN','en')
 const file=fs.readFileSync(home,'utf8')
 const preview=leaders.slice(0,4).map(m=>`  <tr><th scope="row">${m.brand}<small>${m.name.replace(m.brand+' ','')}</small></th><td>${m.score}</td></tr>`).join('\n')
 const title=tr('模型榜单','Leaderboard')
 const caption=tr('每家最高分 · 满分 100','Best per provider · Out of 100')
 const intro=tr(s.questionsPerModel+' 道梅花易数题，看不同 AI 如何解读同一张盘。','Compare how AI models interpret the same '+s.questionsPerModel+' Meihua charts.')
 const section=`<section id="pbb" class="part">
<article>
<div class="eyebrow">06</div>
<h2>PBB <small>v${version}</small></h2>
<p>${intro}</p>
<table><caption>${caption}</caption>
${preview}
</table>
<a class="link" href="./pbb/${en?'en.html':''}">${tr('查看榜单','View leaderboard')}${file.match(/<svg class="external".*?<\/svg>/)[0]}</a>
</article></section>`
 fs.writeFileSync(home,file.replace(/<section id="pbb"[\s\S]*?<\/section>/,section))
 const rows=models.map(m=>`<li class="model"${m.top?'':' hidden'} data-top="${m.top}" data-search="${m.name} ${m.brand} ${m.id}">
<span class="name">${m.name}<small>${m.brand}</small></span>
<span class="trace" aria-hidden="true"><i style="width:${m.score}%"></i></span>
<span class="score">${m.score}</span></li>`).join('\n')
 const tierNote=analysis.tiers.length===1?tr('本组模型同档。','All models share one tier. '):''
 const report='https://github.com/WJSGZZ/pbbench/blob/main/reports/v0.5.md'
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f8f7f2">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#191a18">
<title>${title} · PBlossom Bench</title><meta name="description" content="${intro}">
<link rel="icon" href="../assets/logo.svg"><link rel="stylesheet" href="board.css?v=4">
<script defer src="board.js?v=3"></script></head>
<body>
<header><a class="brand" href="../${en?'en.html':''}#pbb"><img src="../assets/logo.svg" width="34" height="34" alt="">PBlossom</a>
<nav><a class="lang" href="${en?'./':'en.html'}">${tr('EN','中文')}</a><a href="https://pblossom.art/">${tr('打开应用','Open app')}${arrow}</a></nav></header>
<main>
<section class="intro"><div><div class="kicker">PBlossom Bench &ensp; / &ensp; v${version}</div><h1>${title}</h1>
<p>${tr('梅花易数 · 初步结果 · 满分 100','Meihua · Preliminary scores (out of 100)')}</p></div>${ribbon()}</section>
<section id="board" aria-label="${title}">
<div class="controls"><div role="group" aria-label="${tr('显示范围','View')}"><button id="best" aria-pressed="true">${tr('每家最高分','Best per provider')}</button><button id="all" aria-pressed="false">${tr('全部模型','All models')}</button></div>
<button class="find" aria-controls="lookup" aria-expanded="false" aria-label="${tr('搜索模型','Search models')}"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg></button></div>
<div id="lookup" hidden><input type="search" autocomplete="off" placeholder="${tr('搜索模型或厂商','Find a model or provider')}" aria-label="${tr('搜索模型或厂商','Find a model or provider')}"></div>
<ul aria-label="${tr('模型得分，满分 100','Model scores out of 100')}">${rows}</ul>
<p id="empty" role="status" hidden>${tr('没有找到相关模型。','No matching models.')}</p>
<div class="note" id="method"><p>${tr(tierNote+'两位 AI 盲评，每款 '+s.questionsPerModel+' 题。分数衡量解读与 PBB 标准的一致程度，不代表预测准确率。',tierNote+'Two AI judges scored '+s.questionsPerModel+' answers per model against the PBB rubric. Scores do not measure predictive accuracy.')}</p>
<a href="${report}">${tr('完整报告','Full report')}${arrow}</a></div>
</section>
</main><footer><a href="../${en?'en.html':''}#pbb">${tr('返回介绍页','Back to PBlossom')}</a><a href="scores.json" download>${tr('下载数据','Download data')}${arrow}</a></footer>
</body></html>\n`
 fs.writeFileSync('pbb/'+home,html)
}
