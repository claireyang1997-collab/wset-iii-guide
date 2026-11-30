const knowledgeAnswerTypes = ['列举', '描述', '解释', '比较', '综合'];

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
  return knowledgeQuestionParts(item).reduce((total, part) => total + knowledgePartMarks(part), 0);
}

function knowledgeQuestionsForChapter(chapter) {
  return knowledgeAnswerQuestions.filter(item => item.read.startsWith(chapter + '/'));
}

function knowledgeAnswerModel(points) {
  return `<ol class="answer-points">${points.map(point => {
    const text = Array.isArray(point) ? point[1] : point;
    return `<li><span class="answer-point-mark">${knowledgePointMarks(point)} 分</span><p>${safe(text)}</p></li>`;
  }).join('')}</ol>`;
}

function knowledgeAnswerCard(item, selected) {
  const id = 'answer-' + item.id;
  const marks = knowledgeQuestionMarks(item);
  const chapter = Number(item.read.split('/')[0]);
  const note = id + '-draft';
  const parts = knowledgeQuestionParts(item);
  return `<details class="answer-card" id="${id}" data-answer-id="${item.id}" data-answer-chapter="${chapter}" data-answer-type="${item.type}" data-answer-marks="${marks}"${selected ? ' open' : ''}>
    <summary><span class="answer-meta"><span>${marks} 分</span><small>${item.type} · 第 ${chapter} 章</small></span><strong>${safe(item.question)}</strong></summary>
    <div class="answer-card-body">
      ${item.parts ? `<ol class="answer-subquestions" type="a">${parts.map(part => `<li>${safe(part.question)} <small>（${knowledgePartMarks(part)} 分）</small></li>`).join('')}</ol>` : ''}
      <details class="answer-draft">
        <summary>写我的答案</summary>
        <form data-answer-draft>
          <label for="${note}">我的作答</label>
          <textarea id="${note}" rows="4" placeholder="按题干和分值写下你的答案。">${safe(read(notesKey(note), ''))}</textarea>
          <div class="answer-save"><button type="submit" class="primary">保存作答</button><small role="status">自动保存到当前浏览器。</small></div>
        </form>
      </details>
      <details class="answer-model"${selected ? ' open' : ''}>
        <summary>看满分参考答案 · ${marks} 分</summary>
        ${item.parts ? parts.map((part, index) => `<section class="answer-part">
          <h3>${String.fromCharCode(97 + index)}. ${safe(part.question)} <small>（${knowledgePartMarks(part)} 分）</small></h3>
          ${knowledgeAnswerModel(part.points)}
        </section>`).join('') : knowledgeAnswerModel(item.points)}
      </details>
      <p class="answer-source"><a href="#read/${item.read}">回看课本正文 →</a></p>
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
  const marks = [...new Set(knowledgeAnswerQuestions.map(knowledgeQuestionMarks))].sort((a, b) => a - b);
  const prior = previousKnowledgeAnswers();
  return `<main id="main" class="wrap answer-page">
    <header class="page-intro answer-intro">
      <h1 class="page-title">简答题库</h1>
      <p>WSET 三级简答题 · 题干、分值与满分参考答案</p>
    </header>
    <section class="answer-method" aria-label="简答题写法">
      <dl>
        <div><dt>列举</dt><dd>按数量写出名称或要点。</dd></div>
        <div><dt>描述</dt><dd>写可辨认的特征或具体步骤。</dd></div>
        <div><dt>解释</dt><dd>条件或选择 → 作用 → 题目要的结果。</dd></div>
        <div><dt>比较</dt><dd>沿同一维度把两边写齐。</dd></div>
        <div><dt>综合</dt><dd>按小题标号作答，每问各写得分点。</dd></div>
      </dl>
      <p>以苏玳为例，<a href="#map/question/sauternes-2">2 分题</a>写晨雾条件和直接作用，<a href="#map/question/sauternes-4">4 分题</a>再写干燥、失水和浓缩。<a href="#map/question/sauternes-6">6 分题</a>按小问拆成两个 3 分答案，<a href="#map/question/bordeaux-25">25 分题</a>按各小题要求分配篇幅。</p>
      <small>题目与拆分为本站练习参考。考试按题干所列分值和要求作答。<a href="https://www.wsetglobal.com/news-insights/insight-opinion/how-to-study-for-your-wset-level-3-award-in-wines-part-3/" target="_blank" rel="noopener">WSET 简答题指南 ↗</a></small>
    </section>
    <section id="knowledge-library" class="answer-library" aria-labelledby="answer-library-title">
      <h2 id="answer-library-title">按题找答案</h2>
      <div class="answer-filters">
        <label><span>关键词</span><input type="search" data-answer-filter="query" placeholder="如 苏玳、酸度、Ripasso"></label>
        <label><span>题型</span><select data-answer-filter="type"><option value="">全部</option>${knowledgeAnswerTypes.map(type => `<option>${type}</option>`).join('')}</select></label>
        <label><span>分值</span><select data-answer-filter="marks"><option value="">全部</option>${marks.map(mark => `<option value="${mark}">${mark} 分</option>`).join('')}</select></label>
        <label><span>课本章节</span><select data-answer-filter="chapter"><option value="">全部章节</option>${bookChapters.filter(ch => knowledgeQuestionsForChapter(ch.id).length).map(ch => `<option value="${ch.id}"${String(ch.id) === activeChapter ? ' selected' : ''}>${ch.id} · ${safe(ch.short || ch.title)}</option>`).join('')}</select></label>
      </div>
      <p class="answer-count" role="status">${activeChapter ? knowledgeQuestionsForChapter(activeChapter).length : knowledgeAnswerQuestions.length} 道题</p>
      <div class="answer-list">${knowledgeAnswerQuestions.map(item => knowledgeAnswerCard(item, selected === item.id)).join('')}</div>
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
  const searchable = new Map(knowledgeAnswerQuestions.map(item => [
    item.id,
    [
      item.question, item.type,
      bookChapters.find(ch => item.read.startsWith(ch.id + '/'))?.title,
      ...knowledgeQuestionParts(item).flatMap(part => [part.question, ...part.points.map(point => Array.isArray(point) ? point[1] : point)])
    ].join(' ').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
  ]));
  const applyFilters = () => {
    const values = Object.fromEntries(filters.map(field => [field.dataset.answerFilter, field.value]));
    const terms = values.query.normalize('NFKD').replace(/\p{M}/gu, '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const {answerId, answerType, answerMarks, answerChapter} = card.dataset;
      const visible = (!values.type || values.type === answerType) &&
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
      status.textContent = save(notesKey(field.id), field.value) ? message : '保存失败，输入仍在。可以重试或复制备份。';
    };
    field.addEventListener('input', () => persist('已自动保存。'));
    form.addEventListener('submit', event => {
      event.preventDefault();
      persist('本题已保存。');
    });
  }
  applyFilters();
}
