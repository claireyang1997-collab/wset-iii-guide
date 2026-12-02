const knowledgeAnswerTypes = ['列举', '描述', '解释', '比较', '综合'];
const knowledgeAnswerSources = {nov7:'11 月 7 日线下讲评',nov28:'11 月 28 日线下讲评',mock:'本站自编模拟题'};

function knowledgeClassroomQuestions() {
  const originalQuestions = [
    ...workbookData.questions.map(([session,id,marks,zh,en]) => ({session,id,marks,zh,en})),
    ...winemakingWorkbook.questions
  ];
  const first = classroomNov7.map(item => {
    const original = originalQuestions.find(q => item.workbook === q.session + '/' + q.id);
    if (!original) return {...item,id:'nov7-'+item.id,dates:['nov7']};

    const workbookHref = '#workbook/' + original.session + '/wbq-s' + original.session + '-' + original.id;
    const parts = item.parts?.map((part,index) => ({
      ...part, marks:original.rows?.[index]?.marks ?? null
    }));
    const page = original.page || winemakingWorkbook.sessions.find(s => s.id === original.session)?.page;
    return {...item,id:'nov7-'+item.id,dates:item.dates || ['nov7'],
      question:original.zh.trim(),english:original.en.trim(),marks:original.marks,parts,
      workbookHref,image:original.image,imageCaption:original.imageCaption,
      imageWidth:original.imageWidth,imageHeight:original.imageHeight,
      promptSource:'机构练习册原题 · ' + (page ? 'p.'+page : '第 '+original.session+' 课')
    };
  });
  const lateTypes = {
    'loire-sauvignon':'解释','muscadet':'解释','condrieu':'解释','northern-syrah':'解释',
    'mistral':'综合','rhone-reds':'比较','rose':'比较','mediterranean':'解释',
    'alsace-sgn':'综合','rheingau-quality':'解释','riesling-sweetness':'比较',
    'gruner':'综合','tempranillo':'比较','la-mancha':'解释','champagne':'解释',
    'albarino':'综合','vinho-verde':'比较'
  };
  const second = classroomNov28.flatMap(group => group.exercises.map(item => ({
    id:'nov28-'+item.id,dates:['nov28'],type:item.type || lateTypes[item.id] || '解释',
    title:item.title,question:item.prompt,points:item.answer,method:item.check,
    source:item.source,read:item.reading,marks:item.marks ?? null,
    related:item.related,promptSource:item.promptSource,
    noteKey:'workbook-classroom-nov28-'+item.id
  })));
  return [...first,...second];
}

function knowledgeAllQuestions() {
  return [...knowledgeClassroomQuestions(),...knowledgeAnswerQuestions];
}

function knowledgeAnswerSourceMatches(item, source) {
  return !source || (source === 'mock' ? !item.dates : item.dates?.includes(source));
}

function knowledgeQuestionParts(item) {
  return item.parts || [{question: item.question, points: item.points}];
}

function knowledgePointMarks(point) {
  return Array.isArray(point) ? point[0] : 1;
}

function knowledgePartMarks(part) {
  return part.points.reduce((total, point) => total + knowledgePointMarks(point), 0);
}

function knowledgeQuestionMarks(item) {
  return item.dates ? item.marks ?? null
    : knowledgeQuestionParts(item).reduce((total, part) => total + knowledgePartMarks(part), 0);
}

function knowledgeQuestionsForChapter(chapter) {
  return knowledgeAllQuestions().filter(item => item.read?.startsWith(chapter + '/'));
}

function knowledgeAnswerModel(points, classroom) {
  return `<ol class="answer-points${classroom ? ' answer-teacher-points' : ''}">${points.map(point => {
    const text = Array.isArray(point) ? point[1] : point;
    return `<li>${classroom ? '' : `<span class="answer-point-mark">${knowledgePointMarks(point)} 分</span>`}<p>${safe(text)}</p></li>`;
  }).join('')}</ol>`;
}

function knowledgeAnswerCard(item, selected) {
  const id = 'answer-' + item.id;
  const marks = knowledgeQuestionMarks(item);
  const chapter = item.read?.split('/')[0];
  const inputId = id + '-draft';
  const note = item.noteKey || inputId;
  const parts = knowledgeQuestionParts(item);
  const classroom = !!item.dates;
  const dates = classroom ? item.dates.map(key => knowledgeAnswerSources[key].replace('线下讲评','').trim()).join('、') + '讲评' : '本站自编';
  const markText = part => {
    const value = classroom ? part.marks : knowledgePartMarks(part);
    return value == null ? '' : ` <small>（${value} 分）</small>`;
  };
  const links = [
    item.workbookHref && [item.workbookHref,'打开练习册原题'],
    item.read && ['#read/'+item.read,'回看课本正文'],
    item.related && [item.related[0].startsWith('#') ? item.related[0] : '#read/'+item.related[0],item.related[1]]
  ].filter(Boolean);
  return `<details class="answer-card" id="${id}" data-answer-id="${item.id}" data-answer-chapter="${chapter || ''}" data-answer-type="${item.type}" data-answer-marks="${marks ?? 'unknown'}" data-answer-source="${classroom ? item.dates.join(' ') : 'mock'}"${selected ? ' open' : ''}>
    <summary><span class="answer-meta"><span>${marks == null ? '分值待核对' : marks + ' 分'}</span><small>${item.type}${chapter ? ' · 第 '+chapter+' 章' : ''}</small><small class="answer-provenance">${dates}</small></span><strong>${safe(item.title || item.question)}</strong></summary>
    <div class="answer-card-body">
      ${classroom ? `<div class="answer-prompt">
        <small>${safe(item.promptSource || (item.workbook ? '机构练习册原题' : '课堂题意整理'))}</small>
        ${item.title ? `<p>${safe(item.question)}</p>` : ''}
        ${item.english ? `<p lang="en" class="answer-prompt-en">${safe(item.english)}</p>` : ''}
        ${item.image ? `<figure class="answer-question-image"><a href="${item.image}" target="_blank" rel="noopener"><img src="${item.image}" width="${item.imageWidth}" height="${item.imageHeight}" alt="${safe(item.imageCaption)}" loading="lazy"></a><figcaption>${safe(item.imageCaption)}</figcaption></figure>` : ''}
      </div>` : ''}
      ${item.parts ? `<ol class="answer-subquestions" type="a">${parts.map(part => `<li>${safe(part.question)}${markText(part)}</li>`).join('')}</ol>` : ''}
      <details class="answer-draft">
        <summary>写我的答案</summary>
        <form data-answer-draft data-answer-note="${note}">
          <label for="${inputId}">我的作答</label>
          <textarea id="${inputId}" rows="4" placeholder="按题干和分值写下你的答案。">${safe(read(notesKey(note), ''))}</textarea>
          <div class="answer-save"><button type="submit" class="primary">保存作答</button><small role="status">自动保存到当前浏览器。</small></div>
        </form>
      </details>
      <details class="answer-model"${selected ? ' open' : ''}>
        <summary>${classroom ? '老师讲评 · 参考答案与得分要点' : '查看模拟题参考答案 · '+marks+' 分'}</summary>
        ${item.parts ? parts.map((part, index) => `<section class="answer-part">
          <h3>${String.fromCharCode(97 + index)}. ${safe(part.question)}${markText(part)}</h3>
          ${knowledgeAnswerModel(part.points, classroom)}
        </section>`).join('') : knowledgeAnswerModel(item.points, classroom)}
        ${item.method ? `<p class="answer-lesson-method"><strong>老师的答题方法</strong> ${safe(item.method)}</p>` : ''}
      </details>
      ${item.source ? `<p class="answer-source">${item.dates.length === 1 ? dates+' · ' : ''}${safe(item.source.replaceAll('录音','转写'))}</p>` : ''}
      ${links.length ? `<p class="answer-source">${links.map(([href,label]) => `<a href="${href}">${safe(label)} →</a>`).join(' · ')}</p>` : ''}
    </div>
  </details>`;
}

function previousKnowledgeAnswers() {
  const topics = knowledgeTopics.flatMap(topic => {
    const stored = read('wset3-map-topic-' + topic.id, null);
    return typeof stored?.answer === 'string' && stored.answer.trim()
      ? [{title: topic.title, answers: [stored.answer]}] : [];
  });
  const cases = knowledgeCases.flatMap(item => {
    const stored = read('wset3-map-case-' + item.id, null);
    const answers = item.stages.flatMap(stage => {
      const answer = stored?.answers?.[stage.id];
      return typeof answer === 'string' && answer.trim() ? [stage.label + '　' + answer] : [];
    });
    return answers.length ? [{title: item.title, answers}] : [];
  });
  return [...topics, ...cases];
}

function knowledgeMapView() {
  const [, route, slug] = location.hash.split('/');
  const activeChapter = route === 'chapter' && bookChapters.some(ch => String(ch.id) === slug) ? slug : '';
  const selected = route === 'question' ? slug : '';
  const activeSource = route === 'lesson' && Object.hasOwn(knowledgeAnswerSources,slug) ? slug : '';
  const all = knowledgeAllQuestions();
  const marks = [...new Set(all.map(knowledgeQuestionMarks).filter(mark => mark != null))].sort((a, b) => a - b);
  const chapters = new Set(all.map(item => Number(item.read?.split('/')[0])));
  const count = all.filter(item => knowledgeAnswerSourceMatches(item,activeSource)
    && (!activeChapter || item.read?.startsWith(activeChapter+'/'))).length;
  const prior = previousKnowledgeAnswers();
  return `<main id="main" class="wrap answer-page">
    <header class="page-intro answer-intro">
      <h1 class="page-title">简答题库</h1>
      <p>两次线下讲评的题干、原分值、参考答案与答题方法</p>
      <nav class="answer-lesson-links" aria-label="按讲评日期查看">
        <a href="#map/lesson/nov7">11 月 7 日讲评</a>
        <a href="#map/lesson/nov28">11 月 28 日讲评</a>
        <a href="#map/lesson/mock">本站模拟题</a>
      </nav>
    </header>
    <section class="answer-method" aria-label="简答题写法">
      <dl>
        <div><dt>列举</dt><dd>按数量写出名称或要点。</dd></div>
        <div><dt>描述</dt><dd>写可辨认的特征或具体步骤。</dd></div>
        <div><dt>解释</dt><dd>条件或选择 → 作用 → 题目要的结果。</dd></div>
        <div><dt>比较</dt><dd>沿同一维度把两边写齐。</dd></div>
        <div><dt>综合</dt><dd>按小题标号作答，每问各写得分点。</dd></div>
      </dl>
      <p>先看题干和总分。例如<a href="#map/question/nov7-bordeaux">波尔多 3 分题</a>列三个风险，<a href="#map/question/nov7-vsp">VSP 5 分题</a>要说明气候、光照与通风，<a href="#map/question/nov7-sauternes">苏玳 6 分原题</a>先覆盖 a、b 两问。</p>
      <small>分值沿用练习册或老师在课堂确认的总分。参考答案根据讲评整理，原题未拆分的小问按原样列出。</small>
    </section>
    <section id="knowledge-library" class="answer-library" aria-labelledby="answer-library-title">
      <h2 id="answer-library-title">按题找答案</h2>
      <div class="answer-filters">
        <label><span>关键词</span><input type="search" data-answer-filter="query" placeholder="如 苏玳、酸度、Ripasso"></label>
        <label><span>题型</span><select data-answer-filter="type"><option value="">全部</option>${knowledgeAnswerTypes.map(type => `<option>${type}</option>`).join('')}</select></label>
        <label><span>分值</span><select data-answer-filter="marks"><option value="">全部</option>${marks.map(mark => `<option value="${mark}">${mark} 分</option>`).join('')}<option value="unknown">分值待核对</option></select></label>
        <label><span>来源</span><select data-answer-filter="source"><option value="">全部</option>${Object.entries(knowledgeAnswerSources).map(([key,label]) => `<option value="${key}"${key === activeSource ? ' selected' : ''}>${label}</option>`).join('')}</select></label>
        <label><span>课本章节</span><select data-answer-filter="chapter"><option value="">全部章节</option>${bookChapters.filter(ch => chapters.has(ch.id)).map(ch => `<option value="${ch.id}"${String(ch.id) === activeChapter ? ' selected' : ''}>${ch.id} · ${safe(ch.short || ch.title)}</option>`).join('')}</select></label>
      </div>
      <p class="answer-count" role="status">${count} 道题</p>
      <div class="answer-list">${all.map(item => knowledgeAnswerCard(item, selected === item.id)).join('')}</div>
      <p class="answer-empty" hidden>没有符合当前筛选条件的题目。<button type="button" data-answer-clear>清除筛选</button></p>
    </section>
    ${prior.length ? `<details class="answer-history"><summary>以前保存的自查作答（${prior.length}）</summary>${prior.map(record => `<section><h3>${safe(record.title)}</h3>${record.answers.map(answer => `<p>${safe(answer)}</p>`).join('')}</section>`).join('')}</details>` : ''}
  </main>`;
}

function bindKnowledgeMap() {
  if (!/^#map(?:\/|$)/.test(location.hash)) return;
  const root = document.querySelector('.answer-page');
  if (!root) return;

  const filters = [...root.querySelectorAll('[data-answer-filter]')];
  const cards = [...root.querySelectorAll('[data-answer-id]')];
  const searchable = new Map(knowledgeAllQuestions().map(item => [
    item.id,
    [
      item.question, item.title, item.type, item.method,
      bookChapters.find(ch => item.read?.startsWith(ch.id + '/'))?.title,
      ...knowledgeQuestionParts(item).flatMap(part => [part.question, ...part.points.map(point => Array.isArray(point) ? point[1] : point)])
    ].join(' ').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
  ]));
  const applyFilters = () => {
    const values = Object.fromEntries(filters.map(field => [field.dataset.answerFilter, field.value]));
    const terms = values.query.normalize('NFKD').replace(/\p{M}/gu, '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const {answerId, answerType, answerMarks, answerChapter, answerSource} = card.dataset;
      const visible = (!values.source || answerSource.split(' ').includes(values.source)) &&
        (!values.type || values.type === answerType) &&
        (!values.marks || values.marks === answerMarks) &&
        (!values.chapter || values.chapter === answerChapter) &&
        terms.every(term => searchable.get(answerId).includes(term));
      card.hidden = !visible;
      if (visible) count++;
    }
    root.querySelector('.answer-count').textContent = count + ' 道题';
    root.querySelector('.answer-empty').hidden = count !== 0;
  };

  for (const filter of filters) filter.addEventListener(filter.tagName === 'SELECT' ? 'change' : 'input', applyFilters);
  root.querySelector('[data-answer-clear]').addEventListener('click', () => {
    for (const filter of filters) filter.value = '';
    applyFilters();
    filters[0].focus();
  });
  for (const form of root.querySelectorAll('[data-answer-draft]')) {
    const field = form.querySelector('textarea');
    const status = form.querySelector('[role="status"]');
    const persist = message => {
      status.textContent = save(notesKey(form.dataset.answerNote), field.value) ? message : '保存失败，输入仍在。可以重试或复制备份。';
    };
    field.addEventListener('input', () => persist('已自动保存。'));
    form.addEventListener('submit', event => {
      event.preventDefault();
      persist('本题已保存。');
    });
  }
  applyFilters();
}
