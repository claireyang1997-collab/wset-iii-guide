/* Shared renderer for the regional chapters from Session 8 onward. */
function registerRegionalSessions(target, additional) {
 for (const key of ['chapters', 'units', 'pages', 'handouts', 'transcripts']) target[key].push(...additional[key]);
 for (const key of ['photos', 'photoGroups', 'flows', 'checks', 'references']) Object.assign(target[key], additional[key]);
}

registerRegionalSessions(regionsSessions89, regionsSessions1011);
registerRegionalSessions(regionsSessions89, regionsSession12);
const session1011ChapterIds = new Set(regionsSessions1011.chapters.map(chapter => chapter.id));
const session12ChapterIds = new Set(regionsSession12.chapters.map(chapter => chapter.id));
function sessions89Figure(id) {
 const anchor = `s89-${id}`;
 const group = regionsSessions89.photoGroups[id];
 if (group) return `<div class="s89-figure-pair">${group.map(sessions89Figure).join('')}</div>`;
 const flow = regionsSessions89.flows[id];
 if (flow) {
  const [title, steps, caption] = flow;
  return `<figure class="s7-figure s89-flow" id="${anchor}">
   <h3>${wmEscape(title)}</h3>
   ${s7DiagramCells(steps, 's89-flow-steps')}
   <figcaption>${wmEscape(caption)}</figcaption>
  </figure>`;
 }
 const [src, width, height, title, caption] = regionsSessions89.photos[id];
 return `<figure class="s7-figure s7-detail-figure" id="${anchor}">
  <h3>${wmEscape(title)}</h3>
  <a class="textbook-original-link" href="${src}" target="_blank" rel="noopener" aria-label="放大查看${wmEscape(title)}">
   <img src="${src}" width="${width}" height="${height}" alt="${wmEscape(title)}" loading="lazy">
  </a>
  <figcaption>${wmEscape(caption)}</figcaption>
 </figure>`;
}

function sessions89UnitBody(unit) {
 return `<p class="wm-orientation">${wmEscape(unit.intro)}</p>` + unit.sections.map((section, index) => {
  const heading = `book-${unit.chapter}-${unit.id}-${index + 1}`;
  const rowHeading = label => {
   const isCavaGrapeList = heading === 'book-30-grapes-2' && label.startsWith('马卡贝澳 Macabeo、');
   return heading === 'book-21-appellations-1' || isCavaGrapeList
    ? label.split('、').map(wmEscape).join('<br>')
    : wmEscape(label);
  };
  const content = section.items.map(item => {
   if (item.table) return wmTable(item.table, rowHeading);
   if (item.figure) return sessions89Figure(item.figure);
   return `<p>${wmEscape(item.text)}</p>`;
  }).join('');
  return `<section class="article-section wm-content-section s89-content-section">
   <h2 id="${heading}">${wmEscape(section.title)}</h2>
   ${content}
  </section>`;
 }).join('');
}

for (const chapter of regionsSessions89.chapters) bookChapters.push({...chapter, framework:false});
for (const unit of regionsSessions89.units) {
 bookUnits.push({...unit, framework:false, origins:[], body:sessions89UnitBody(unit)});
 const route = `${unit.chapter}/${unit.id}`;
 const href = `#read/${route}`;
 const checks = [['explain','解释机制'], ['compare','比较区别'], ['apply','应用到情境']];
 knowledgeTopics.push({
  id:`s89:${route}`, chapter:unit.chapter, chapters:[unit.chapter], stage:'wine',
  title:unit.title, summary:unit.desc, bookUnits:[route], href, requires:[], quiz:[],
  checks:regionsSessions89.checks[route].map(([question, hint, section], i) => ({
   id:checks[i][0], label:checks[i][1], question, hint, href:`${href}/book-${unit.chapter}-${unit.id}-${section}`
  }))
 });
}
bookChapters.sort((a, b) => a.id - b.id);
bookUnits.sort((a, b) => a.chapter - b.chapter);
Object.assign(knowledgeFuture.find(item => item.id === 'regions'), {
 added:true, status:'产区内容已收录至线上第 12 课',
 summary:'第 13–21 章覆盖法国主要产区，第 22–27、30–31 章涵盖德国、奥地利、托卡伊、希腊、意大利北部、西班牙与葡萄牙。'
});

function sessions89ReviewTable(records, chapter) {
 const rows = records.flatMap(([source, detail, ...routes]) => {
  const links = routes.filter(route => route.startsWith(chapter.id + '/')).map(route => {
   const [, slug, anchor] = route.split('/');
   const unit = bookUnits.find(unit => unit.chapter === chapter.id && unit.id === slug);
   let label = unit.title;
   if (anchor?.startsWith('s89-')) {
    const figure = anchor.slice(4);
    label = regionsSessions89.photos[figure]?.[3] || regionsSessions89.flows[figure]?.[0] || label;
   } else if (anchor) {
    const section = Number(anchor.split('-').at(-1)) - 1;
    label = unit.sections?.[section]?.title || label;
   }
   return `<a href="#read/${route}">${wmEscape(label)} →</a>`;
  });
  if (!links.length) return [];
  return `<tr><th scope="row">${wmEscape(source)}</th><td>${wmEscape(detail)}</td><td>${links.join('<br>')}</td></tr>`;
 });
 return `<div class="comparison-wrap"><table class="comparison wm-review-table regional-review-table">
  <thead><tr><th scope="col">资料</th><th scope="col">核对内容</th><th scope="col">正文去向</th></tr></thead>
  <tbody>${rows.join('')}</tbody>
 </table></div>`;
}

function regionalPracticeReview(chapter, lesson) {
 const questions = knowledgeQuestionsForChapter(chapter.id);
 const oralHomework = {
  22: ['第 11 课的转写提醒，写摩泽尔时要分别说明陡坡、朝向和河流的作用。', [
   ['回看园址因素','22/climate/book-22-climate-1']
  ]],
  31: ['第 10 课的转写提到的作业重点包括产区风格、丹魄在各地的名称，以及国产多瑞加的混酿搭档。', [
   ['丹魄的产区别名','31/overview/book-31-overview-4'],
   ['杜罗河的品种与风格','31/north/book-31-north-2']
  ]]
 }[chapter.id];
 const groups = [
  ['课堂讲评', questions.filter(question => question.dates)],
  ['本站自编简答题', questions.filter(question => !question.dates)]
 ];
 return `<section class="regional-practice-review">
  <h2 id="regional-workbook">练习册与本章练习</h2>
  <p>第 ${lesson} 课的机构练习册原题页待提供，题干与分值尚无法核对。</p>
  ${oralHomework ? `<p>${wmEscape(oralHomework[0])}</p><div class="regional-workbook-links">
   ${oralHomework[1].map(([label,path]) => `<a href="#read/${path}">${label} →</a>`).join('')}
  </div>` : ''}
  ${groups.filter(([,items]) => items.length).map(([label,items]) => `<details class="review-fold">
   <summary>${label} · ${items.length} 道</summary>
   <ul>${items.map(question => `<li><a href="#practice/answers/question/${question.id}">${wmEscape(question.title || question.question)} →</a></li>`).join('')}</ul>
  </details>`).join('')}
 </section>`;
}

const earlierBookReview = bookReviewView;
bookReviewView = function(id) {
 const chapter = regionsSessions89.chapters.find(chapter => chapter.id === Number(id));
 if (!chapter) return earlierBookReview(id);
 const references = regionsSessions89.references[id] || [];
 const online12 = session12ChapterIds.has(chapter.id);
 const sessions1011 = session1011ChapterIds.has(chapter.id);
 const lesson = online12 ? '12' : sessions1011
  ? (chapter.id === 31 ? '10' : chapter.id === 22 ? '10、11' : '11')
  : chapter.id === 30 ? '9' : '8';
 const transcriptGuide = online12 ? '四份 11 月 29 日的 Word 转写按主题对照到正文。原始音频待提供。'
  : sessions1011 ? '第 10、11 课的两份 Word 转写按主题对照到正文。转写文件均标为 11 月 22 日。原始音频待提供。'
  : '已将 11 月 18 日三份 Word 转写按主题与正文对照。原始音频待提供。';
 return `<main id="main" class="wrap book-review wm-review"><a class="back" href="#chapter/${id}">← 第 ${id} 章</a>
  <header class="page-intro"><div class="eyebrow">CHAPTER ${id} · SOURCE RECORD</div>
  <h1 class="page-title">资料与配图核对记录</h1><p>${chapter.title} · 第 ${lesson} 课</p></header>
  <nav class="regional-review-nav" aria-label="本章资料核对">
   <a href="#review/${id}/regional-textbook">课本 p.${wmEscape(chapter.pages)}</a>
   <a href="#review/${id}/regional-handout">讲义</a>
   <a href="#review/${id}/regional-transcript">课堂转写</a>
   <a href="#review/${id}/regional-workbook">练习册与讲评</a>
  </nav>
  <section><h2 id="regional-textbook">课本逐页</h2>
  ${chapter.id === 31 ? '<p>已核对 p.201、203、204。p.202 整页待提供，其中绿酒的栽培与酒款内容可对照下方讲义和课堂转写。</p>' : ''}
  ${sessions89ReviewTable(regionsSessions89.pages, chapter)}</section>
  <section><h2 id="regional-handout">讲义图与知识点</h2>${sessions89ReviewTable(regionsSessions89.handouts, chapter)}</section>
  <section><h2 id="regional-transcript">课堂转写</h2><p>${transcriptGuide}</p>${sessions89ReviewTable(regionsSessions89.transcripts, chapter)}</section>
  ${regionalPracticeReview(chapter, lesson)}
  ${online12 ? '<p><a href="#practice/classroom/nov28-method">回看葡萄园与酒庄答题框架 →</a> · <a href="#tasting/nov28-tasting">回看线下品鉴讲评 →</a></p>' :
    sessions1011 ? '' : '<p>照片 164 是品鉴词汇表，可到 <a href="#tasting">SAT 系统品鉴 →</a> 查阅相应术语。</p>'}
  ${references.length ? `<section><h2>产区规则与数据</h2><ul>${references.map(([label,url]) =>
   `<li><a href="${url}" target="_blank" rel="noopener">${wmEscape(label)} ↗</a></li>`
  ).join('')}</ul></section>` : ''}
 </main>`;
};

const earlierSourceAudit = fullSourceAuditView;
fullSourceAuditView = function() {
 const links = regionsSessions89.chapters.map(chapter =>
  `<a href="#review/${chapter.id}">${wmEscape(chapter.title)} →</a>`
 ).join(' · ');
 return earlierSourceAudit().replace('</header>', `<p>第 8–12 课资料记录 · ${links}</p></header>`);
};
