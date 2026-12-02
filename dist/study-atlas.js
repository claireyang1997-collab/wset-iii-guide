const studyAtlasTopics = [...studyAtlasRegions, ...studyAtlasFoundations];

function studyAtlasTopic(id) {
  return studyAtlasTopics.find(topic => topic.id === id);
}

function studyAtlasTopicLink(id) {
  const topic = studyAtlasTopic(id);
  return `<a class="atlas-topic-link" href="#map/${topic.id}"><span><strong>${safe(topic.short || topic.title)}</strong><small lang="en">${safe(topic.en)}</small></span><span class="atlas-link-arrow" aria-hidden="true">↗</span></a>`;
}

function studyAtlasChapterLinks(chapter) {
  const topics = studyAtlasTopics.filter(topic =>
    topic.chapter === chapter || topic.companionChapter === chapter
  );
  if (!topics.length) return '';
  return `<nav class="atlas-chapter-links" aria-label="本章知识地图">${topics.map(topic =>
    `<a href="#map/${topic.id}">${topics.length === 1 ? '看知识地图' : safe(topic.short || topic.title)} →</a>`
  ).join('')}</nav>`;
}

function studyAtlasIndex() {
  return `<main id="main" class="wrap atlas-page">
    <header class="atlas-index-hero">
      <div class="atlas-index-intro">
        <h1 class="page-title">知识地图</h1>
        <p>把葡萄园条件、葡萄品种和酿造选择，连到杯中的风格。</p>
        <a href="#practice/answers">做简答题 →</a>
      </div>
      <a class="atlas-feature" href="#map/bordeaux">
        <img src="assets/s6-bordeaux-map-redrawn-20261105.jpg" alt="" width="180" height="162">
        <div><h2>波尔多</h2><p>左岸砾石、右岸黏土与苏玳贵腐</p><span>看波尔多知识地图 →</span></div>
      </a>
    </header>
    <div class="atlas-index-groups">${studyAtlasGroups.map(([title,ids], index) =>
      `<section class="atlas-index-group atlas-index-group-${index}" aria-labelledby="atlas-group-${index}">
        <h2 id="atlas-group-${index}">${title}</h2>
        <div class="atlas-index-links">${ids.map(studyAtlasTopicLink).join('')}</div>
      </section>`
    ).join('')}</div>
  </main>`;
}

function studyAtlasIllustration(topic) {
  if (!topic.image) return '';
  const src = 'assets/' + topic.image;
  const image = `<img src="${src}" alt="${safe(topic.mapAlt || (topic.title + (topic.photo ? '主题插画' : '产区位置图')))}">`;
  return topic.photo
    ? `<div class="atlas-illustration atlas-photo">${image}</div>`
    : `<figure class="atlas-illustration atlas-geography">
        <a href="${src}" target="_blank" rel="noopener" aria-label="放大${safe(topic.title)}地图">${image}<span aria-hidden="true">↗</span></a>
      </figure>`;
}

function studyAtlasBranch([title,read,rows], index) {
  return `<section class="atlas-branch atlas-branch-${index}" id="atlas-branch-${index}" aria-labelledby="atlas-branch-title-${index}">
    <header><h2 id="atlas-branch-title-${index}">${safe(title)}</h2><a href="#read/${read}">回看课本 <span aria-hidden="true">↗</span></a></header>
    <ul class="atlas-branch-tree">${rows.map(([condition,...effects]) =>
      `<li><strong>${safe(condition)}</strong><ol>${effects.map(effect => `<li>${safe(effect)}</li>`).join('')}</ol></li>`
    ).join('')}</ul>
  </section>`;
}

function studyAtlasProcess(steps) {
  return `<section class="atlas-process" id="atlas-branch-0" aria-labelledby="atlas-process-title">
    <header><h2 id="atlas-process-title">从采收到装瓶</h2></header>
    <ol class="atlas-process-steps">${steps.map(([title,red,white]) => `<li><h3>${safe(title)}</h3>
      <div class="atlas-process-pair"><p><strong>红葡萄酒</strong>${safe(red)}</p><p><strong>白葡萄酒</strong>${safe(white)}</p></div>
    </li>`).join('')}</ol>
  </section>`;
}

function studyAtlasDetail(topic) {
  const group = studyAtlasGroups.find(([,ids]) => ids.includes(topic.id));
  const related = topic.related || group[1].filter(id => id !== topic.id);
  const chapter = bookChapters.find(chapter => chapter.id === topic.chapter);
  const exercises = knowledgeQuestionsForChapter(topic.chapter).length;
  return `<main id="main" class="wrap atlas-page">
    <div class="atlas-breadcrumb"><a href="#map">← 全部知识地图</a><span>${group[0]}</span></div>
    <header class="atlas-detail-hero${topic.image ? ' atlas-detail-illustrated' : ''}">
      <div class="atlas-detail-title">
        <div class="atlas-english" lang="en">${safe(topic.en)}</div>
        <h1 class="page-title">${safe(topic.title)}</h1>
        <p>${safe(topic.summary)}</p>
        <div class="atlas-actions">
          ${chapter ? `<a href="#chapter/${topic.chapter}">第 ${topic.chapter} 章正文 →</a>` : ''}
          ${topic.companionChapter ? `<a href="#chapter/${topic.companionChapter}">第 ${topic.companionChapter} 章正文 →</a>` : ''}
          ${exercises ? `<a href="#practice/answers/chapter/${topic.chapter}">本章简答题 →</a>` : ''}
        </div>
      </div>
      ${studyAtlasIllustration(topic)}
    </header>
    ${topic.branches ? `<nav class="atlas-path" aria-label="图解内容"><ol>${topic.branches.map(([title], index) =>
      `<li><a href="#map/${topic.id}/atlas-branch-${index}">${safe(title)}</a></li>`
    ).join('')}</ol></nav><div class="atlas-branches">${topic.branches.map(studyAtlasBranch).join('')}</div>` : studyAtlasProcess(topic.process)}
    <section class="atlas-comparisons" aria-labelledby="atlas-comparisons-title">
      <h2 id="atlas-comparisons-title">对照复习</h2>
      ${topic.comparisons.map(([label,body,read]) =>
        `<article><h3>${safe(label)}</h3><p>${safe(body)}</p><a href="#read/${read}">回看课本 <span aria-hidden="true">↗</span></a></article>`
      ).join('')}
    </section>
    <section class="atlas-related" aria-labelledby="atlas-related-title">
      <h2 id="atlas-related-title">继续看知识地图</h2>
      <div class="atlas-index-links">${related.map(studyAtlasTopicLink).join('')}</div>
    </section>
    ${topic.sources ? `<details class="atlas-sources"><summary>资料来源</summary><ul>${topic.sources.map(([label,url]) =>
      `<li><a href="${url}" target="_blank" rel="noopener">${safe(label)} ↗</a></li>`
    ).join('')}</ul></details>` : ''}
  </main>`;
}

function studyAtlasView(id) {
  const topic = studyAtlasTopic(id);
  return topic ? studyAtlasDetail(topic) : studyAtlasIndex();
}
