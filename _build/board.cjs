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
const models=Object.entries(s.final).sort((a,b)=>b[1]-a[1]).map(([key,score],i,all)=>{
 const [brand,name,id]=meta[key],auto=data.automated[key],top=!seen.has(brand)
 seen.add(brand)
 assert(auto.complete&&auto.graded===s.questionsPerModel&&score>=0&&score<=100)
 const stat=analysis.scores[key], classes=analysis.classes[key], review=analysis.review.models[key]
 assert.equal(stat.mean.toFixed(1),score.toFixed(1))
 const tier=analysis.tiers.findIndex(t=>t.includes(key))+1
 assert(tier>0)
 return {brand,name,id,auto,top,tier,stat,classes,review,score:score.toFixed(1),rank:all.findIndex(x=>x[1]===score)+1,judges:s.judges.map(j=>j.means[key].toFixed(1))}
})
const leaders=models.filter(m=>m.top)
fs.writeFileSync('pbb/scores.json',JSON.stringify(data,null,2)+'\n')
const num=n=>String(n).padStart(2,'0')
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
 const preview=leaders.slice(0,4).map((m,i)=>`  <tr><th scope="row">${m.brand}<small>${m.name.replace(m.brand+' ','')}</small></th><td>${m.score}</td></tr>`).join('\n')
 const title=tr('与 PBB 标准的一致度','Rubric agreement')
 const caption=tr('扩展组 · 每家最高分','Extension · Best per provider')
 const intro=tr('同一张盘，不同的解读。PBlossom Bench 用 '+s.questionsPerModel+' 道梅花易数题，比较 AI 如何读盘、取舍和作答。','One chart, different readings. PBlossom Bench compares how AI models interpret '+s.questionsPerModel+' Meihua charts and explain their answers.')
 const section=`<section id="pbb" class="part">
<article>
<div class="eyebrow">06</div>
<h2>PBB <small>v${version}</small></h2>
<p>${intro}</p>
<table><caption>${caption}</caption>
${preview}
</table>
<a class="link" href="./pbb/${en?'en.html':''}">${tr('查看排行榜','View leaderboard')}${file.match(/<svg class="external".*?<\/svg>/)[0]}</a>
</article></section>`
 fs.writeFileSync(home,file.replace(/<section id="pbb"[\s\S]*?<\/section>/,section))
 const rows=models.map((m,i)=>`<details class="model"${m.top?"":" hidden"} data-top="${m.top}" data-search="${m.name} ${m.brand} ${m.id}">
<summary><span class="rank">${m.tier}</span><span class="name">${m.name}<small>${m.brand}</small></span><span class="trace" aria-hidden="true"><i style="width:${m.score}%"></i></span><span class="score">${m.score}</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10H18"/><path d="M10 2V18"/></svg></summary>
<div class="detail"><code>${m.id}</code><dl>
<dt>${tr('主分区间 · 95%','Score interval · 95%')}</dt><dd>${m.stat.ci95.map(x=>x.toFixed(1)).join(' – ')}</dd>
<dt>${tr('四款名次区间 · 95%','Rank among four · 95%')}</dt><dd>${[...new Set(m.stat.rank95)].join(' – ')}</dd>
<dt>${tr('清单类','Checklist')}</dt><dd>${m.classes.checklist.mean.toFixed(1)}</dd>
<dt>${tr('判断类','Judgment')}</dt><dd>${m.classes.judgement.mean.toFixed(1)}</dd>
<dt>${tr('评委逐点一致率','Judge agreement')}</dt><dd>${(m.review.agreement.point*100).toFixed(1)}%</dd>
<dt>${tr('双评复核','Review checks')}</dt><dd>${m.review.pass?tr('通过','Passed'):tr('未全部通过','Some failed')}</dd>
<dt>${tr('程序判定读错盘','Detected misreads')}</dt><dd>${m.auto.programMisread} / ${m.auto.graded}</dd>
<dt>${tr('Astra 初评','Astra judge')}</dt><dd>${m.judges[0]}</dd>
<dt>${tr('Sol 初评','Sol judge')}</dt><dd>${m.judges[1]}</dd>
<dt>${tr('读盘声明合格','Valid declarations')}</dt><dd>${m.auto.declarationPass} / ${m.auto.graded}</dd>
<dt>${tr('判断方向与参考一致','Direction agreement')}</dt><dd>${m.auto.directionMatch} / ${m.auto.directionCount}</dd>
</dl></div></details>`).join('\n')
 const FAQ=[
 ['四款模型为什么都在第一档？','Why are all four in one tier?', '按均分从高到低看，只要和当前档中任一款的分差证据不足，就留在同一档。Astra 与 Sol 分不开，Sol 又与 Terra、Flash 分不开。单独比较时，Astra 对 Terra 和 Flash 的优势仍有统计支持。','A model stays in the current tier if its score cannot be distinguished from at least one member. Sol connects Astra to Terra and Flash. The direct comparisons still favor Astra over Terra and Flash.'],
 ['区间怎么看？','What do the intervals measure?', '把四款模型在同一道题上的回答放在一起，成对的题也一起抽取，重复抽样一万次。区间反映换一批题可能产生的波动。六组分差用 Holm 法校正。每题只答一次，无法估计重答的波动。','We resampled questions 10,000 times, keeping matched questions and all four answers together. The intervals reflect variation across questions. We applied Holm correction to six comparisons. A single run cannot capture variation across repeated answers.'],
 ['评委的判断有多稳定？','How consistent were the judges?', '两位评委在大部分评分点上意见一致，但换一位评委，Astra 与 Sol、Sol 与 Terra 的比较结论会变化。只有 Flash 的答卷通过全部双评复核条件。这里检验的是评委的一致性。人工盲评尚未完成。','The judges agreed on most criteria. Their conclusions differed for Astra versus Sol and Sol versus Terra. Only Flash responses passed every agreement check. These checks assess the judges. Human review is pending.'],
 ['分数怎么算？','How are scores calculated?','每个模型独立作答 60 题，推理档位为 High。每题给出盘面，隐去参考结论。评委逐条查对原文，净得分除以正分总和，限制在 0 到 1 后乘以 100。一般错误每项扣 3 分，最低 0 分。重大读盘错误封顶 40 分。最后取 60 题的平均分。','Each model answered 60 questions at High effort with the reference conclusion withheld. Judges checked evidence against the text. Net points divided by available positive points are clipped to [0, 1] and scaled to 100. Each general error costs three points, with a floor of zero. Major chart errors cap the item at 40. The final score is the mean across all 60 items.'],
 ['为什么总分可能高于两位评委的初评？','Why can the final score exceed both initial scores?','两位 AI 评委 Astra 6.3 和 Sol 6.2 分别盲评，均使用 Medium。47 份答卷出现 58 处分歧，由独立的 Astra 6.3 Medium 会话匿名裁决。逐条裁定后重新计分，因此最终分可能高于两次初评。普通错项和违背原文等非二元扣分沿用主评委 Astra 的记录。','Astra 6.3 and Sol 6.2 independently judged anonymized answers at Medium effort. Fresh Astra 6.3 Medium sessions resolved 58 disagreements across 47 responses. Each item was rescored after adjudication, so the result can exceed both initial means. Nonbinary deductions follow the primary judge, Astra.'],
 ['这个分数代表预测准确率吗？','Does a higher score mean better predictions?','分数衡量解读与评分标准的一致程度，不能换算成预测准确率。两道天时题不判方向，其余 58 题的方向一致数只供参考，临近分档边界时允许相邻档。两位评委也参加了测试，可能偏好同系列模型。每题只答一次，微小分差不宜解读为稳定优势。','The score measures agreement with the rubric. Prediction accuracy was not tested. Direction agreement excludes two weather questions and accepts adjacent categories near cutoffs. It is reported separately. Both judges also competed, so model-family bias is possible. With one response per item, small gaps may not hold on a repeat run.'],
 ['榜单收录了哪些结果？','Which results are included?','本页仅列 PBB 0.5 梅花易数扩展组。每家选取本组得分最高的一款，分数相同时沿用报告顺序。切换到全部模型可查看同一家其他结果。本组评委与首批方案不同，成绩单独列出。Flash 首题因输出额度不足未返回答案，提高上限后补答。','Only the PBB 0.5 Meihua extension is included. Each provider is represented by its highest score, with ties resolved in data order. Choose All models to see every entry. This cohort used different judges from the original protocol. Flash retried its first item with a higher output limit after returning no answer.']
 ]
 const method=tr('评测方法','Method')
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · PBlossom Bench</title><meta name="description" content="${intro}">
<link rel="icon" href="../assets/logo.svg"><link rel="stylesheet" href="board.css?v=2">
<script defer src="board.js?v=2"></script></head>
<body>
<header><a class="brand" href="../${en?'en.html':''}#pbb"><img src="../assets/logo.svg" width="34" height="34" alt="">PBlossom</a>
<nav><a href="#method">${method}</a><a class="lang" href="${en?'./':'en.html'}">${tr('EN','中文')}</a><a href="https://pblossom.art/">${tr('打开应用','Open app')}${arrow}</a></nav></header>
<main>
<section class="intro"><div><div class="kicker">PBlossom Bench &ensp; / &ensp; v${version}</div><h1>${title}</h1>
<p>${tr('梅花易数扩展组 · 初步结果 · 每款 60 题','Meihua extension · Preliminary · 60 questions per model')}</p></div>${ribbon()}</section>
<section id="board" aria-label="${title}">
<div class="controls"><div role="group" aria-label="${tr('显示范围','View')}"><button id="best" aria-pressed="true">${tr('每家最高分','Best per provider')}</button><button id="all" aria-pressed="false">${tr('全部模型','All models')}</button></div>
<label><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg><input type="search" autocomplete="off" placeholder="${tr('搜索模型或厂商','Find model or provider')}" aria-label="${tr('搜索模型或厂商','Find model or provider')}"></label></div>
<div class="cols"><span>${tr('档','Tier')}</span><span>${tr('模型','Model')}</span><span class="scale">0 — 100</span><span>${tr('分析分','Score')}</span></div>
${rows}
<p id="empty" role="status" hidden>${tr('没有找到相关模型。','No matching models.')}</p>
<div class="note"><span>${tr('同档按均分排列。展开模型查看区间及复核结果。','Sorted by mean within each tier. Select a model for intervals and review checks.')}</span><time>${s.date}</time></div>
</section>
<section id="method"><h2>${method}</h2><div>${FAQ.map(q=>`<details><summary>${tr(q[0],q[1])}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10H18"/><path d="M10 2V18"/></svg></summary><p>${tr(q[2],q[3])}</p></details>`).join('\n')}</div></section>
</main><footer><a href="../${en?'en.html':''}#pbb">PBlossom</a><a href="scores.json" download>${tr('下载评分数据','Download scores')} · JSON${arrow}</a></footer>
</body></html>\n`
 fs.writeFileSync('pbb/'+home,html)
}
