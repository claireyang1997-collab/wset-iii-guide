const classroomCases = [
  {
    key: 'grafting', question: '1/graft', title: '嫁接题｜把「抗根瘤蚜」写完整',
    draft: '为了抗根瘤蚜。',
    answer: '欧亚种葡萄的根容易受到根瘤蚜危害，受损后植株会衰弱甚至死亡。把所需的欧亚种葡萄品种嫁接到具抗性的砧木上，可让抗性根系承担吸收功能，同时由接穗结出原品种的果实。',
    focus: '题目问为什么通常嫁接。写明受害部位、砧木怎样解决问题，以及为什么还能保留原品种。'
  },
  {
    key: 'heat', question: '1/heat', title: '高温与强光｜从葡萄成熟答到酒的风格',
    answer: '温度升高通常加快糖分积累和酸度下降。若发酵至干，较高糖分可带来较高酒精度，酸度也可能较低。若为保酸而提前采收，果实风味和单宁可能尚未充分成熟。极端热害可造成晒伤或抑制成熟，影响成酒风味。',
    focus: '题目问最终酒的风格。每一点都从生长变化接到酸度、酒精、果味或单宁，避免只写「葡萄成熟得快」。'
  },
  {
    key: 'vsp', question: '2/vsp', title: 'VSP｜光照和通风分别写',
    answer: '在凉爽、光照有限且较潮湿的园地，垂直引导新梢并管理叶幕可减少果区遮挡，让葡萄获得更多光照，有利于成熟。较开放的叶幕也改善通风，使雨后更快干燥，降低真菌病害风险，提高果实健康度。在炎热、强光园地则要保留适量叶片遮阴，减少晒伤。',
    focus: '先回答适合什么气候，再分别解释成熟和果实健康。篇幅允许时补适用条件。'
  },
  {
    key: 'harvest', question: '2/harvest', title: '采收题｜先选方法，再给该场景的理由',
    answer: '大批量长相思在地形、行距适合机器时可机采，以提高速度并降低单位人工成本。若山坡陡到机器难以安全作业，雷司令宜手采。贵腐葡萄成熟与感染程度不一，分批手采可逐次挑出合适果粒。波尔多 AOP 干红若园地适合机械且需赶在降雨前迅速采完，可选择机采。',
    focus: '按四行情境各写一项决定和一个相关理由。山坡是否能机采看具体坡度和设备，波尔多 AOP 本身也不足以决定方法。'
  },
  {
    key: 'must', question: '3/must', title: '葡萄醪调节｜糖与酸分开答',
    answer: '若原料糖分偏低，在法规允许时可提高发酵前的糖分，使酵母产生更多酒精，提高成酒的潜在酒精度。若酸度不足，可按允许方式增酸以改善清爽感与平衡。若酸度过高，可考虑减酸，使口感较柔和。',
    focus: '写明原料问题、调节方向和成酒结果。提高潜在酒精度与保留残糖是不同目标，实际调节受当地法规约束。'
  },
  {
    key: 'old-oak', question: '3/old-oak', title: '旧橡木桶｜容器作用与风味分开答',
    answer: '旧桶仍可在熟化时让酒缓慢接触少量氧气，有助红酒的单宁口感变柔和。使用过多次的桶通常赋予的橡木香气较少，因此可保留酒本身的果味。',
    focus: '一条解释熟化与质地，一条解释旧桶的香气影响。用桶选择要联系酒款风格。'
  },
  {
    key: 'vineyard', question: '6/vineyard-quality', title: '葡萄园管理｜每项措施各有品质结果',
    answer: '适当管理叶幕可改善果区受光和通风，有利于成熟并降低潮湿环境下的病害风险。若挂果过多，适度疏果可让剩余葡萄更有机会充分成熟。采收时剔除未熟或腐败果，可减少生青或腐败带来的异味。',
    focus: '按题干列三项操作，每项都写到葡萄或成酒品质。疏果的收益要从负载过高这个条件出发。'
  },
  {
    key: 'bordeaux-red', question: '6/red-options', title: '波尔多红酒工艺表｜沿同一环节比较选择',
    answer: '以萃取为例，大批量早饮酒可控制浸皮和萃取，以免粗涩单宁压过果味。果实成熟、目标是结构较强的优质红酒时，可采用较充分的萃取以取得更多颜色、风味和单宁，再结合熟化安排平衡结构。',
    focus: '先按原表逐行写选择。需要解释时再补该选择怎样服务目标风格。此例只示范萃取一行，其余环节回到原表练习。'
  },
  {
    key: 'frost', question: '5/spring-frost', title: '春霜｜同一题里的「解释」和「列举」',
    answer: '萌芽后遭遇春霜，幼嫩芽和新梢可能冻伤或死亡，带花序的新梢受损会降低当季产量。可列举的两种措施是葡萄园加热和使用风机。风机在有逆温的辐射霜冻中可混合上方较暖空气与近地冷空气。',
    focus: '影响部分写清因果链。措施部分按题干列出两项，先完成要求的数量。'
  },
  {
    key: 'nouveau', question: '5/nouveau-method', title: '博若莱新酒｜工艺步骤之后写风格',
    answer: '半二氧化碳浸渍时，将整串葡萄入罐，底部被压破的葡萄流出汁液，酵母发酵释放二氧化碳，使上层完整果粒发生胞内代谢。随后压榨，酵母继续完成酒精发酵。较短的带皮接触限制单宁萃取，胞内代谢可带来鲜明的果味与糖果般香气，形成适合早饮的低单宁红酒。',
    focus: '若答全二氧化碳浸渍，要交代从外部充入二氧化碳。选一种工艺说清气体来源、完整果粒发生的变化、发酵如何完成，再回到酒的风格。'
  },
  {
    key: 'white', question: '6/white-comparison', title: '比较波尔多干白｜两款酒沿同一组维度写',
    answer: '品种方面，入门酒可用长相思为主，突出清新果味；优质佩萨克–雷奥良可混合长相思与赛美蓉，以酸度和香气配合酒体。发酵方面，入门酒可用惰性容器控温，保留果味；优质酒可选择部分小橡木桶发酵，增添橡木影响。发酵后，入门酒可在惰性容器短期存放后较早上市；优质酒可用桶熟化和酒泥接触增加质感与复杂度。',
    focus: '沿原题的品种、发酵、发酵后三栏逐项对照。桶发酵和桶熟化可分别选择，实际做法随酒款而异。'
  },
  {
    key: 'sauternes', question: '6/sauternes-conditions-price', title: '苏玳｜自然条件与高价分别作答',
    answer: 'a）秋季湿润晨雾利于灰葡萄孢感染成熟果实，随后晴朗干燥的天气有助限制腐烂并让果粒失水，浓缩糖分和风味。b）贵腐发展不均匀，需要多次入园手采并严格分拣，增加人工。果实失水后出汁率低，投入由更少成酒分摊，推高每瓶成本。若使用新橡木桶熟化，还会增加桶材、仓储和资金占用。适合贵腐的果实供应受年份限制，在有需求时稀缺性也能支撑较高售价。',
    focus: '原题 a、b 合计 6 分。先覆盖两小问。自然条件答到贵腐与浓缩。价格题每一点写到具体结果，例如失水 → 每公斤出汁量减少 → 每瓶成本上升。',
    source: '11 月 28 日 15:56 录音 00:29:37–00:30:57',
    href: '#workbook/6/wb-price-method-6'
  }
];

function classroomQuestionReview(session, id) {
  const workbook = session + '/' + id;
  const bankEntry = classroomNov7.find(example => example.workbook === workbook);
  const bankLink = bankEntry ? `<p><a href="#practice/answers/question/nov7-${bankEntry.id}">查看这道原题的线下讲评与作答要点 →</a></p>` : '';
  const item = classroomCases.find(example => example.question === workbook);
  if (!item) return bankLink;
  return `<details class="practice-resource lesson-review-case" id="classroom-${item.key}">
    <summary>${practiceSourceBadge('classroom')} <strong>${safe(item.title)}</strong></summary>
    ${item.draft ? '<p><strong>常见短答</strong>　' + safe(item.draft) + '</p>' : ''}
    <p><strong>参考作答</strong>　${safe(item.answer)}</p>
    <p><strong>答题检查</strong>　${safe(item.focus)}</p>
    ${item.source ? '<p class="fine">来源 · ' + safe(item.source) + '</p>' : ''}
    <p><a href="#practice/classroom/answering">回看审题与选点 →</a>
      ${item.key === 'sauternes' ? ' · <a href="' + item.href + '">打开苏玳价格逻辑图 →</a>' : ''}</p>
    ${bankLink}
  </details>`;
}

function methodFlow(label, steps) {
  return `<ol class="method-flow" aria-label="${safe(label)}" style="--steps:${steps.length}">${steps.map(([title, detail]) =>
    `<li><strong>${safe(title)}</strong><span>${safe(detail)}</span></li>`
  ).join('')}</ol>`;
}

function methodTerms(terms) {
  return `<dl class="method-terms">${terms.map(([title, detail]) =>
    `<div><dt>${safe(title)}</dt><dd>${safe(detail)}</dd></div>`
  ).join('')}</dl>`;
}

function classroomNov28Exercises() {
  return `<section class="method-section" id="nov28-exercises" aria-labelledby="nov28-exercises-title">
    <h3 id="nov28-exercises-title">11 月 28 日课堂讲评练习</h3>
    ${practiceSourceBadge('classroom')}
    <p>题意和参考作答根据课堂讲评整理。萨维涅尔对应练习册第 12 页第 7 题。先写一版，再展开参考作答逐条核对。作答保存在当前浏览器。</p>
    <p class="method-note">本批补充练习的原题页和评分细则待补。<a href="#workbook/6/classroom-sauternes">苏玳讲评见第六课原题 →</a></p>
    ${classroomNov28.map(group => `<section class="classroom-exercise-group">
      <h4>${safe(group.title)}</h4>
      ${group.exercises.map(item => `<details class="practice-resource lesson-review-case" id="nov28-${item.id}">
        <summary><strong>${safe(item.title)}</strong></summary>
        <p>${safe(item.prompt)}</p>
        <form class="classroom-exercise-form" data-classroom-exercise>
          ${workbookField('classroom-nov28-' + item.id, '我的作答').replace(' data-note=', ' data-workbook-note data-note=')}
          <button type="submit" class="primary">保存本题</button>
          <small role="status" data-classroom-status>${read(notesKey('workbook-classroom-nov28-' + item.id), '').trim() ? '已恢复当前浏览器中的作答。' : '填写后自动保存。'}</small>
        </form>
        <details class="classroom-exercise-answer">
          <summary>展开参考作答</summary>
          <ul>${item.answer.map(point => `<li>${safe(point)}</li>`).join('')}</ul>
          <p><strong>答题检查</strong>　${safe(item.check)}</p>
        </details>
        <p class="fine">来源 · 11 月 28 日 ${safe(item.source)}</p>
        <p>${item.reading ? `<a href="#read/${item.reading}">回看课本正文 →</a>` : ''}${item.related ? `${item.reading ? ' · ' : ''}<a href="${item.related[0].startsWith('#') ? item.related[0] : '#read/' + item.related[0]}">${safe(item.related[1])} →</a>` : ''}</p>
      </details>`).join('')}
    </section>`).join('')}
  </section>`;
}

function bindClassroomExercises() {
  for (const form of document.querySelectorAll('[data-classroom-exercise]')) {
    const field = form.querySelector('textarea');
    const status = form.querySelector('[data-classroom-status]');
    const persist = message => {
      const ok = save(notesKey(field.dataset.note), field.value);
      status.textContent = ok ? message : '保存失败，输入仍在。可重试或复制备份。';
    };
    field.addEventListener('input', () => persist('已自动保存。'));
    form.addEventListener('submit', event => {
      event.preventDefault();
      persist('本题已保存。');
    });
  }
}

function classroomTips() {
  return `<div class="method-page">
    <header class="method-intro">
      <h2>老师线下 Tips</h2>
      <p>把题目拆开，每一点都答到它问的结果。</p>
      <nav class="method-jumps" aria-label="答题方法">
        <a href="#practice/answers/lesson/nov7">11 月 7 日讲评题</a>
        <a href="#practice/answers/lesson/nov28">11 月 28 日讲评题</a>
        <a href="#practice/classroom/nov28-method">葡萄园与酒庄答题框架</a>
        <a href="#practice/classroom/answering">审题与选点</a>
        <a href="#practice/classroom/logic">三级因果链</a>
        <a href="#practice/classroom/price">价格题</a>
      </nav>
    </header>
    ${classroomNov28Exercises()}
    <section class="method-section" id="nov28-method" aria-labelledby="nov28-method-title">
      <h3 id="nov28-method-title">从葡萄园到酒庄找答题依据</h3>
      <p>先圈「风格」「品质」「价格」或「自然因素」等范围词。用下表找候选要点，再逐条写「条件或做法 → 发生的变化 → 题目问的结果」。</p>
      <div class="method-lanes">
        <div class="method-lane">
          <h4>葡萄园</h4>
          ${methodTerms([
            ['自然条件','品种、气候和天气、土壤、海拔、临河或海洋影响、坡向。'],
            ['栽培采收','整形、修剪和搭架，天气风险和病虫害管理，采收时间、方式及选果。']
          ])}
        </div>
        <div class="method-lane">
          <h4>酒庄</h4>
          ${methodTerms([
            ['发酵前','分拣、调整葡萄醪、除梗和破碎、白酒浸皮和压榨。'],
            ['发酵中','温度、酵母、容器，红酒的酒帽管理，发酵完成或停酵。'],
            ['发酵后','苹果酸–乳酸转化、熟化时间和容器、混合。'],
            ['装瓶前','澄清与稳定。按题意选沉淀、下胶、过滤，或酒石、微生物和氧气管理。']
          ])}
        </div>
      </div>
      ${methodTerms([
        ['风格题','落到酸度、甜度、酒精、酒体、单宁或具体香气。只问自然因素时，可写凉爽气候有助保酸，余糖由发酵决定的内容留给酿造小问。'],
        ['品质题','落到葡萄健康度、果味浓度、平衡、余味或复杂度。朝阳坡促进成熟，可进一步写成熟果味如何与酸度配合。'],
        ['价格题','落到单位成本、可售酒量，或有需求时的溢价。写手采时说明人工，写贵腐时说明出汁率。'],
        ['比较题','按同一维度并排写两款酒。分值较小的小问先写最相关的独立理由，再把时间留给其余小问。']
      ])}
      <p class="method-note">来源 · 11 月 28 日课堂照片 246、247；15:56 录音 00:51:16–00:52:16。<a href="#practice/classroom/nov28-savennieres">用萨维涅尔练一遍 →</a></p>
      <h4>考场时间</h4>
      <p>理论共 120 分钟，50 道单选、4 道简答，两个部分均须达到 55%。课堂建议用 30–40 分钟完成单选，留至少 80 分钟给简答，平均每道大题约 20 分钟。先看分值，确保每个小问都有作答。</p>
      <p class="method-note">来源 · 课堂照片 248 与 09:36 录音开头。<a href="https://www.wsetglobal.com/media/4953/level-3-award-in-wines-specification.pdf" target="_blank" rel="noopener">WSET 考试规范 ↗</a> · <a href="#tasting/nov28-tasting">回看盲品讲评 →</a></p>
    </section>
    <section class="method-section" id="answering" aria-labelledby="answering-title">
      <h3 id="answering-title">审题与选点</h3>
      ${methodFlow('审题顺序', [
        ['找题目动词','先判断要列举、描述、解释，还是比较。'],
        ['圈定范围','看清题目问葡萄园还是酒庄，最终要答风格、品质还是价格。'],
        ['按分值分配篇幅','先覆盖所有小问，再挑独立的要点逐条展开。']
      ])}
      ${methodTerms([
        ['列举','给足题目要求的数量。'],
        ['描述','写出具体特征，比如香气、酒体或工艺步骤。'],
        ['解释','写清起因、作用和结果。'],
        ['比较','按相同维度并排写两款酒。']
      ])}
    </section>
    <section class="method-section" id="logic" aria-labelledby="logic-title">
      <h3 id="logic-title">三级因果链</h3>
      <figure class="method-figure">
        ${methodFlow('三级因果链', [
          ['A · 条件或选择','写出具体的气候、园地或操作。'],
          ['B · 发生的变化','说明它怎样改变葡萄、酒液或生产过程。'],
          ['C · 题目要的结果','写明风格、品质、成本或售价怎样受到影响。']
        ])}
        <figcaption>例如，果区通风改善 → 雨后更快干燥 → 真菌病害风险下降。</figcaption>
      </figure>
    </section>
    <section class="method-section" id="price" aria-labelledby="price-title">
      <h3 id="price-title">一款酒为什么贵？</h3>
      <figure class="method-figure">
        <div class="method-lanes">
          <section class="method-lane">
            <h4>葡萄园</h4>
            ${methodTerms([['天','天气是否让合格果实的供应受限？'],['地','园地条件是否限制产量或增加作业难度？'],['人','是否需要多次手采或严格筛选？']])}
          </section>
          <section class="method-lane">
            <h4>酒庄</h4>
            ${methodTerms([['发酵前','每公斤葡萄能取多少汁？'],['发酵中','是否增加监控、人工或容器投入？'],['发酵后','是否投入橡木桶、熟化时间和仓储？']])}
          </section>
        </div>
        <div class="method-branches">
          <div><strong>投入增加或可售酒量减少</strong><span>→ 每瓶生产成本上升</span></div>
          <div><strong>供应有限且有需求</strong><span>→ 稀缺性可支撑更高售价</span></div>
        </div>
        <figcaption>按葡萄园到酒庄的顺序找要点。只选该酒实际采用的做法，再写它影响成本还是售价。</figcaption>
      </figure>
    </section>
  </div>`;
}

function tastingSequence() {
  const steps = [
    ['看', '外观', 'assets/sat-look.webp', '以白底观察澄清度、颜色深度和色调。'],
    ['闻', '嗅觉', 'assets/sat-smell.webp', '记录纯净性、香气浓度、具体香气与陈年度。'],
    ['尝', '口感', 'assets/sat-taste.webp', '先记甜度、酸度、单宁、酒精和酒体，再记风味浓度、具体风味和余味。起泡酒加记气泡口感。'],
    ['评', '结论', 'assets/sat-assess.webp', '用杯中证据判断质量，再判断适饮程度和陈年潜力。']
  ];
  return `<ol class="tasting-steps" aria-label="SAT 品鉴顺序">${steps.map(([verb, label, src, detail]) =>
    `<li><img src="${src}" alt="" width="600" height="400" loading="lazy">
      <h3><span>${verb}</span> ${label}</h3><p>${detail}</p></li>`
  ).join('')}</ol>`;
}

function tastingObservations() {
  return `<div class="tasting-observations">
    <figure class="tasting-plate">
      <div class="tasting-colour">
        <img src="assets/sat-colour.webp" width="900" height="600" alt="斜俯视白葡萄酒杯，酒液从杯中较深处向边缘逐渐变淡。" loading="lazy">
        <svg viewBox="0 0 360 240" aria-hidden="true">
          <path d="M116 78L147 121M268 97L270 135"/>
          <circle cx="147" cy="121" r="3"/><circle cx="270" cy="135" r="3"/>
          <g><circle cx="116" cy="78" r="10"/><circle cx="268" cy="97" r="10"/></g>
          <text x="116" y="82">1</text><text x="268" y="101">2</text>
        </svg>
      </div>
      <div class="tasting-colour-key" aria-hidden="true">
        <span><b>1</b> 较深处 · 看色调</span>
        <span><b>2</b> 向边缘 · 看深浅变化</span>
      </div>
      <figcaption><h3>深浅和色调分开看</h3><p>把杯子倾向白底，观察颜色从中心到边缘的变化。判断色调时，看酒液颜色较明显的位置。</p></figcaption>
    </figure>
    <figure class="tasting-plate">
      <div class="tasting-finish">
        <div class="tasting-finish-key" aria-hidden="true"><span>可辨风味</span><span>酸感、热感或涩感</span></div>
        <svg viewBox="0 0 360 154" role="img" aria-label="余味示意。吐出或吞下后，可辨风味逐渐消退。在这个例子里，酸感、热感或涩感持续得更久。">
          <defs>
            <linearGradient id="tasting-finish-shade" x2="0" y2="1">
              <stop stop-color="#ab7080" stop-opacity=".28"/><stop offset="1" stop-color="#ab7080" stop-opacity=".06"/>
            </linearGradient>
          </defs>
          <path d="M28 115H342M28 115V14" class="tasting-axis"/>
          <path d="M28 36C76 33 107 51 136 72S180 108 209 115H28Z" fill="url(#tasting-finish-shade)"/>
          <path d="M28 61C94 55 137 65 180 80S278 111 321 115" class="tasting-sensation-line"/>
          <path d="M28 36C76 33 107 51 136 72S180 108 209 115" class="tasting-flavour-line"/>
          <path d="M209 115V137M28 134H209M28 131V137" class="tasting-measure"/>
          <circle cx="209" cy="115" r="4.5" fill="var(--wine)"/>
          <text x="118" y="151" text-anchor="middle">余味持续时间</text>
        </svg>
        <div class="tasting-finish-axis" aria-hidden="true"><span>吐出或吞下</span><span>时间 →</span></div>
      </div>
      <figcaption><h3>余味看风味持续多久</h3><p>从吐出或吞下开始，留意果味、香料等何时不再可辨。酸感、酒精热感或涩感可能还在。</p></figcaption>
    </figure>
  </div>`;
}

function tastingView() {
  const satPdf = "https://www.wsetglobal.cn/wp-content/uploads/WSET_L3Wines_SAT_SC_Jun2023_Issue2C.pdf";
  return `<main id="main" class="wrap practice-shelf tasting-page">
    <header class="method-intro">
      <h1 class="page-title">SAT 系统品鉴</h1>
      <p>按顺序记录杯中证据，再判断质量、适饮程度与陈年潜力。</p>
      <nav class="method-jumps" aria-label="品鉴方法">
        <a href="#tasting/charts">中文品鉴表</a>
        <a href="#tasting/sat">四步品鉴</a>
        <a href="#tasting/aromas">三类香气</a>
        <a href="#tasting/blic">BLIC 与陈年</a>
        <a href="#tasting/nov28-tasting">11 月 28 日品鉴讲评</a>
      </nav>
    </header>
    <section class="method-section" id="charts" aria-labelledby="charts-title">
      <h2 id="charts-title">WSET 三级中文品鉴表</h2>
      <div class="tasting-charts">
        <a href="${satPdf}#page=1" target="_blank" rel="noopener">
          <strong>品鉴系统方法 ↗</strong><span>第 1 页 · 外观、嗅觉、口感与评估</span>
        </a>
        <a href="${satPdf}#page=2" target="_blank" rel="noopener">
          <strong>葡萄酒词汇表 ↗</strong><span>第 2 页 · 一类、二类与三类香气和风味</span>
        </a>
      </div>
      <p class="method-note">WSET 简体中文 PDF · 2023 年第 2C 版</p>
    </section>
    <section class="method-section" id="sat" aria-labelledby="sat-title">
      <h2 id="sat-title">一杯酒，按四步记录</h2>
      ${tastingSequence()}
      <p class="method-note">每个等级项选一个程度。香气和风味用具体感受到的词记录。</p>
      ${tastingObservations()}
      <p class="method-note">口感容易混淆的两项是成熟果味与甜度、单宁的量与粗细。各自判断，分开记录。</p>
    </section>
    <section class="method-section" id="aromas" aria-labelledby="aromas-title">
      <h2 id="aromas-title">把香气写具体</h2>
      <figure class="method-figure">
        ${methodTerms([
          ['一类 · 葡萄与酒精发酵','柠檬、桃、红樱桃、玫瑰等。'],
          ['二类 · 酿造选择','酒泥可能带来面包香，苹果酸–乳酸转化可能带来奶油感，橡木可能带来香草或烘烤香。'],
          ['三类 · 陈年发展','随陈年条件与酒款发展，可见果干、蜂蜜、坚果、皮革或森林地表等。']
        ])}
        <figcaption>只写杯中感受到的特征。果香、花香和草本香同属一类，也能形成层次。</figcaption>
      </figure>
    </section>
    <section class="method-section" id="blic" aria-labelledby="blic-title">
      <h2 id="blic-title">用 BLIC 找质量证据</h2>
      <figure class="method-figure">
        ${methodTerms([
          ['B · 平衡 Balance','酸、甜、酒精、单宁与风味是否互相支撑？'],
          ['L · 长度 Length','咽下或吐出后，具体风味能持续多久？'],
          ['I · 浓度 Intensity','口中风味是否清晰集中，足以支撑酒的结构？'],
          ['C · 复杂度 Complexity','是否尝到多个清晰的风味层次？']
        ])}
        <figcaption>用这些证据解释质量结论。例如，高酸托住甜度，果味集中，余味仍有明显的杏干与柑橘皮。</figcaption>
      </figure>
      <h3 class="method-subheading">适饮程度与陈年潜力</h3>
      ${methodFlow('判断陈年潜力', [
        ['看现在','根据杯中表现，判断酒过于年轻、已经适饮，还是已过适饮期。'],
        ['看以后','结合果味浓度与结构，判断再存放是否有机会发展出更多层次。'],
        ['写结论','如果已经适饮，再说明是否适合继续陈年。']
      ])}
    </section>
    <section class="method-section" id="nov28-tasting" aria-labelledby="nov28-tasting-title">
      <h2 id="nov28-tasting-title">11 月 28 日品鉴讲评</h2>
      <h3 class="method-subheading">盲品记录怎么写</h3>
      ${methodTerms([
        ['颜色','先选深浅，再选色调。例如「浅柠檬色」。在白底看杯中颜色，按所用 SAT 表的词写。'],
        ['香气与风味','写辨认得到的具体对象，如青柠、西柚或百香果。橡木桶是容器，杯中闻到的香草、丁香或烟熏可以写作香气。先闻净度、浓度和香气，再按表填写发展程度。'],
        ['结构','分别判断甜度、酸度、酒精和酒体。闻到甜熟的果香时，仍要用口中甜味判断残糖。高酸的酒也可能因为甜度或酒泥质感而显得圆润。'],
        ['质量和适饮','先写质量等级，再用 BLIC 分别找证据。余味记还能尝到的风味和持续多久。判断继续陈年时，回看果味、结构和已经出现的发展特征。']
      ])}
      <p class="method-note">来源 · 09:36 录音 00:00–00:20、00:58:49 起。<a href="#tasting/charts">打开中文 SAT 表 →</a></p>
      <h3 class="method-subheading">课堂样品的对照线索</h3>
      ${methodTerms([
        ['马尔堡与桑塞尔长相思','对照马尔堡样品较明显的百香果与草本气息，以及桑塞尔样品的柑橘和较克制的果香。两款各写具体香气，再比较浓度。'],
        ['密斯卡岱 Sur Lie','用酸度和质感两栏记录清爽、带圆润感的表现，再判断有无酵母气息。'],
        ['摩泽尔半甜与莱茵高干型雷司令','对照残糖、酒精与酒体，摩泽尔样品的青柠和白花、莱茵高样品的成熟核果可作为风味线索。'],
        ['阿尔萨斯 SGN 琼瑶浆','用荔枝和玫瑰记录品种香，用杏干、桃干、蜂蜜记贵腐或发展特征。低酒精和饱满酒体可以同时出现。'],
        ['下海湾阿尔巴利诺','桃、成熟苹果和白花是课堂样品线索。注意高酸带来的唾液分泌，以及余味中桃的风味可以持续多久。'],
        ['杜罗河干红','用成熟黑果、紫罗兰及丁香或烟熏记录不同层次，再分别记录单宁的量与触感。']
      ])}
      <p class="method-note">样品讨论见 09:36 录音 00:08:59–00:33:37、00:44–00:59；14:04 录音 00:16:51–00:30:38、00:44:45–00:58、01:12:53–01:20:07；15:56 录音 00:33–00:39。</p>
      <h3 class="method-subheading">盲品考试</h3>
      <p>30 分钟内完成一红一白两款静止葡萄酒的描述和评估，两杯合计达到 55% 即可通过品鉴部分。按 SAT 写出杯中证据，最后检查每一栏是否已填。</p>
      <p class="method-note">来源 · 课堂照片 248。<a href="https://www.wsetglobal.com/media/4953/level-3-award-in-wines-specification.pdf" target="_blank" rel="noopener">WSET 考试规范 ↗</a> · <a href="#practice/classroom/nov28-exercises">回到课堂讲评练习 →</a></p>
    </section>
  </main>`;
}
