(() => {
  const app = document.getElementById('app');
  if (!app || document.getElementById('research-intro')) return;

  const researchIntro = document.createElement('section');
  researchIntro.id = 'research-intro';
  researchIntro.setAttribute('aria-label', '研究背景与耳鸣名片');
  researchIntro.innerHTML = `
    <div class="research-sky" aria-hidden="true"></div>
    <canvas id="research-stars" aria-hidden="true"></canvas>
    <div class="research-grid" aria-hidden="true"></div>
    <div class="research-glow glow-a" aria-hidden="true"></div>
    <div class="research-glow glow-b" aria-hidden="true"></div>
    <header class="research-head">
      <div class="research-brand"><span>声伴 / SONA</span><small>研究背景与个人声音画像</small></div>
      <div class="research-progress"><span id="research-step-label">研究画布</span><span id="research-step-count">01 / 04</span></div>
    </header>
    <div class="research-shell" id="research-shell">
      <div class="research-mode-label" id="research-mode-label">RESEARCH FIELD / OPEN ENTRY</div>
      <div class="research-stage" id="research-stage">
        <div class="research-core" id="research-core">
          <span class="research-core-mark">◎</span>
          <p class="research-kicker" id="research-kicker">声音研究 · 01</p>
          <h1 class="research-title" id="research-title">先认识<br /><em>耳边的声音。</em></h1>
          <p class="research-copy" id="research-copy">从一个人的感受开始，慢慢靠近耳鸣与日常声音之间的关系。</p>
        </div>
        <button class="research-node node-timeline is-active" type="button" data-research-node="timeline"><span>01 / 背景</span><strong>为什么研究耳鸣</strong><small>从日常听见的声音开始</small></button>
        <button class="research-node node-archive" type="button" data-research-node="archive"><span>02 / 档案</span><strong>声音如何被感受</strong><small>尖、闷、沙、脉冲与留白</small></button>
        <button class="research-node node-constellation" type="button" data-research-node="constellation"><span>03 / 星图</span><strong>场景会改变听感</strong><small>时间、空间和身体一起变化</small></button>
        <button class="research-node node-self" type="button" data-research-node="self"><span>04 / 进入</span><strong>留下你的耳鸣名片</strong><small>把此刻的感受放进自己的声音档案</small></button>
      </div>
      <p class="research-caption" id="research-caption">滚轮、拖动或手机滑动，让研究线索靠近你。点击任意节点可以继续阅读。</p>
    </div>
    <div class="research-footer" id="research-footer">
      <span class="research-status" id="research-status">引导序列正在展开</span>
      <div class="research-actions"><button type="button" id="research-skip">跳过引导</button><button type="button" id="research-start">开始建立我的耳鸣名片 ↗</button></div>
    </div>
    <div class="profile-flow" id="profile-flow" hidden aria-label="建立耳鸣名片">
      <div class="profile-head"><span>SONA / PERSONAL CARD</span><span id="profile-progress">01 / 05</span></div>
      <div class="profile-body">
        <div class="profile-question">
          <p class="profile-question-kicker" id="profile-question-kicker">01 / 听感</p>
          <h2 id="profile-question-title">耳边的声音，<br /><em>比较像什么？</em></h2>
          <p class="profile-question-copy" id="profile-question-copy">选择一个最接近此刻的词。你可以继续修改，它不会变成固定答案。</p>
          <div class="profile-options" id="profile-options"></div>
          <textarea class="profile-input" id="profile-input" hidden placeholder="给此刻的自己留下一句话……"></textarea>
        </div>
        <div class="profile-card" id="profile-card-preview">
          <span class="profile-card-label">我的耳鸣名片</span>
          <h3 class="profile-card-title" id="profile-card-title">正在靠近<br />自己的声音</h3>
          <p class="profile-card-note" id="profile-card-note">完成几步轻量记录，让这张名片慢慢长出属于你的形状。</p>
          <div class="profile-tags" id="profile-tags"></div>
        </div>
      </div>
      <div class="profile-actions" id="profile-actions"><button type="button" id="profile-back">返回研究画布</button><div class="profile-actions-right"><button type="button" id="profile-next">下一步 ↗</button></div></div>
      <div class="profile-complete" id="profile-complete" hidden>
        <div class="profile-complete-inner">
          <h2>你的耳鸣名片<br /><em>完成了。</em></h2>
          <p>它记录的是此刻的感受。你可以保存图片，也可以继续编辑，再进入声音空间。</p>
          <div class="profile-complete-actions"><button type="button" id="profile-export">生成 PNG</button><button type="button" id="profile-edit">继续编辑</button><button type="button" id="profile-enter">进入声音空间 ↗</button></div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(researchIntro);

  const researchStage = researchIntro.querySelector('#research-stage');
  const researchNodes = [...researchIntro.querySelectorAll('[data-research-node]')];
  const researchTitle = researchIntro.querySelector('#research-title');
  const researchKicker = researchIntro.querySelector('#research-kicker');
  const researchCopy = researchIntro.querySelector('#research-copy');
  const researchCaption = researchIntro.querySelector('#research-caption');
  const researchStatus = researchIntro.querySelector('#research-status');
  const researchStepLabel = researchIntro.querySelector('#research-step-label');
  const researchStepCount = researchIntro.querySelector('#research-step-count');
  const researchModeLabel = researchIntro.querySelector('#research-mode-label');
  const researchShell = researchIntro.querySelector('#research-shell');
  const researchFooter = researchIntro.querySelector('#research-footer');
  const researchStart = researchIntro.querySelector('#research-start');
  const researchSkip = researchIntro.querySelector('#research-skip');
  const profileFlow = researchIntro.querySelector('#profile-flow');
  const profileProgress = researchIntro.querySelector('#profile-progress');
  const profileQuestionKicker = researchIntro.querySelector('#profile-question-kicker');
  const profileQuestionTitle = researchIntro.querySelector('#profile-question-title');
  const profileQuestionCopy = researchIntro.querySelector('#profile-question-copy');
  const profileOptions = researchIntro.querySelector('#profile-options');
  const profileInput = researchIntro.querySelector('#profile-input');
  const profileCard = researchIntro.querySelector('#profile-card-preview');
  const profileCardTitle = researchIntro.querySelector('#profile-card-title');
  const profileCardNote = researchIntro.querySelector('#profile-card-note');
  const profileTags = researchIntro.querySelector('#profile-tags');
  const profileBack = researchIntro.querySelector('#profile-back');
  const profileNext = researchIntro.querySelector('#profile-next');
  const profileComplete = researchIntro.querySelector('#profile-complete');
  const profileActions = researchIntro.querySelector('#profile-actions');
  const profileEdit = researchIntro.querySelector('#profile-edit');
  const profileExport = researchIntro.querySelector('#profile-export');
  const profileEnter = researchIntro.querySelector('#profile-enter');
  const researchCanvas = researchIntro.querySelector('#research-stars');
  const researchContext = researchCanvas.getContext('2d');

  const researchState = { node: 'timeline', drag: null, pointerX: 0, pointerY: 0 };
  const researchDetails = {
    timeline: { kicker: '声音研究 · 01', title: '先认识<br /><em>耳边的声音。</em>', copy: '从一个人的感受开始，慢慢靠近耳鸣与日常声音之间的关系。研究先从倾听开始。', caption: '研究背景会随着你的移动重新排列。你可以先读一段，再决定要记录什么。', mode: 'RESEARCH FIELD / CONTEXT', label: '研究画布', status: '研究线索已展开' },
    archive: { kicker: '声音研究 · 02', title: '听见的形状，<br /><em>没有标准答案。</em>', copy: '尖细、闷、沙、脉冲，或者很难描述。每一种说法都是接近自己的入口。', caption: '拖动这个节点，看看不同的词怎样围绕中心聚拢。', mode: 'RESEARCH FIELD / ARCHIVE', label: '关键词档案', status: '词语正在靠近' },
    constellation: { kicker: '声音研究 · 03', title: '场景改变距离，<br /><em>身体也在回应。</em>', copy: '夜晚、安静的房间、人群或压力之后，声音的边缘会出现不同的明暗。', caption: '滚轮和手机滑动会切换研究层，拖动会改变它们的距离。', mode: 'RESEARCH FIELD / CONSTELLATION', label: '声音星图', status: '场景星图已点亮' },
    self: { kicker: '声音研究 · 04', title: '现在轮到你，<br /><em>留下自己的声音。</em>', copy: '用几步轻量记录建立一张耳鸣名片。它只属于此刻，也可以随时被编辑。', caption: '准备好后，点击按钮开始建立你的耳鸣名片。', mode: 'RESEARCH FIELD / PERSONAL ENTRY', label: '个人入口', status: '可以开始记录了' }
  };
  const profileSteps = [
    { kicker: '01 / 听感', title: '耳边的声音，<br /><em>比较像什么？</em>', copy: '选择一个最接近此刻的词。你可以继续修改，它不会变成固定答案。', key: 'tone', options: ['尖细', '闷响', '沙沙', '脉冲'] },
    { kicker: '02 / 情绪', title: '它靠近时，<br /><em>你更像哪种天气？</em>', copy: '选择一个能描述当下的感受，让名片拥有自己的色温。', key: 'mood', options: ['紧绷', '空白', '遥远', '清醒'] },
    { kicker: '03 / 场景', title: '它通常在，<br /><em>什么时刻出现？</em>', copy: '场景不是标签，它只是帮助你记住声音和生活的距离。', key: 'scene', options: ['夜里', '安静时', '人群中', '压力之后'] },
    { kicker: '04 / 松开', title: '什么声音，<br /><em>让你稍微松一点？</em>', copy: '选一个你愿意靠近的环境，之后可以从这里进入声音空间。', key: 'relief', options: ['雨声', '风声', '低频', '人声'] },
    { kicker: '05 / 自我描述', title: '给此刻的自己，<br /><em>留下一句话。</em>', copy: '写一句就好。它会出现在你的名片里，也可以留空。', key: 'note', options: [] }
  ];
  const profileState = { index: 0, answers: JSON.parse(localStorage.getItem('sona.profile.v2') || '{}') };
  let stars = [];
  let animationFrame = 0;

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    researchCanvas.width = Math.round(window.innerWidth * ratio);
    researchCanvas.height = Math.round(window.innerHeight * ratio);
    researchCanvas.style.width = `${window.innerWidth}px`;
    researchCanvas.style.height = `${window.innerHeight}px`;
    researchContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(150, Math.max(70, Math.round(window.innerWidth / 11)));
    stars = Array.from({ length: count }, () => ({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, radius: .45 + Math.random() * 1.7, alpha: .22 + Math.random() * .64, drift: .08 + Math.random() * .22, phase: Math.random() * Math.PI * 2 }));
  }

  function animateStars(now) {
    researchContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    stars.forEach(star => {
      researchContext.globalAlpha = star.alpha * (.78 + Math.sin(now * .001 * star.drift + star.phase) * .22);
      researchContext.fillStyle = star.phase > 5 ? '#e7b84d' : '#fff2b9';
      researchContext.beginPath();
      researchContext.arc(star.x + researchState.pointerX * 8, star.y + researchState.pointerY * 8, star.radius, 0, Math.PI * 2);
      researchContext.fill();
    });
    researchContext.globalAlpha = 1;
    animationFrame = requestAnimationFrame(animateStars);
  }

  function setResearchNode(key) {
    const detail = researchDetails[key] || researchDetails.timeline;
    researchState.node = key;
    researchNodes.forEach(node => node.classList.toggle('is-active', node.dataset.researchNode === key));
    researchTitle.innerHTML = detail.title;
    researchKicker.textContent = detail.kicker;
    researchCopy.textContent = detail.copy;
    researchCaption.textContent = detail.caption;
    researchModeLabel.textContent = detail.mode;
    researchStepLabel.textContent = detail.label;
    researchStatus.textContent = detail.status;
    const order = ['timeline', 'archive', 'constellation', 'self'];
    researchStepCount.textContent = `${String(order.indexOf(key) + 1).padStart(2, '0')} / 04`;
  }

  function moveResearchPhase(direction) {
    const order = ['timeline', 'archive', 'constellation', 'self'];
    const current = order.indexOf(researchState.node);
    setResearchNode(order[(current + direction + order.length) % order.length]);
  }

  function openProfileFlow() {
    researchShell.hidden = true;
    researchFooter.hidden = true;
    profileFlow.hidden = false;
    requestAnimationFrame(() => profileFlow.classList.add('is-active'));
    renderProfileStep();
  }

  function renderProfileStep() {
    const step = profileSteps[profileState.index];
    profileProgress.textContent = `${String(profileState.index + 1).padStart(2, '0')} / 05`;
    profileQuestionKicker.textContent = step.kicker;
    profileQuestionTitle.innerHTML = step.title;
    profileQuestionCopy.textContent = step.copy;
    profileOptions.innerHTML = step.options.map(option => `<button class="profile-option ${profileState.answers[step.key] === option ? 'is-selected' : ''}" type="button" data-profile-option="${option}">${option}</button>`).join('');
    profileInput.hidden = step.key !== 'note';
    profileInput.value = profileState.answers.note || '';
    profileOptions.hidden = step.key === 'note';
    profileNext.textContent = profileState.index === profileSteps.length - 1 ? '完成名片 ↗' : '下一步 ↗';
    profileOptions.querySelectorAll('[data-profile-option]').forEach(button => button.addEventListener('click', () => {
      profileState.answers[step.key] = button.dataset.profileOption;
      profileOptions.querySelectorAll('.profile-option').forEach(item => item.classList.toggle('is-selected', item === button));
      updateProfilePreview();
    }));
    updateProfilePreview();
  }

  function updateProfilePreview() {
    const values = Object.values(profileState.answers).filter(Boolean);
    const tone = profileState.answers.tone || '声音';
    const mood = profileState.answers.mood || '此刻';
    profileCardTitle.innerHTML = `${tone}<br />${mood}`;
    profileCardNote.textContent = profileState.answers.note || '完成几步轻量记录，让这张名片慢慢长出属于你的形状。';
    profileTags.innerHTML = values.filter(value => value !== profileState.answers.note).slice(0, 4).map(value => `<span class="profile-tag">${value}</span>`).join('');
    const toneHue = tone === '尖细' ? 'rgba(126,136,255,.42)' : tone === '闷响' ? 'rgba(93,109,177,.52)' : tone === '沙沙' ? 'rgba(180,159,97,.4)' : 'rgba(159,111,190,.46)';
    profileCard.style.background = `linear-gradient(150deg, rgba(255,242,185,.16), ${toneHue} 48%, rgba(24,24,55,.88))`;
    localStorage.setItem('sona.profile.v2', JSON.stringify(profileState.answers));
  }

  function nextProfileStep() {
    const step = profileSteps[profileState.index];
    if (step.key === 'note') profileState.answers.note = profileInput.value.trim();
    if (profileState.index < profileSteps.length - 1) {
      profileState.index += 1;
      renderProfileStep();
      return;
    }
    updateProfilePreview();
    profileComplete.hidden = false;
    profileActions.hidden = true;
  }

  function previousProfileStep() {
    if (profileState.index > 0) {
      profileState.index -= 1;
      renderProfileStep();
      return;
    }
    profileFlow.classList.remove('is-active');
    setTimeout(() => { profileFlow.hidden = true; researchShell.hidden = false; researchFooter.hidden = false; }, 450);
  }

  function exportProfileCard() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1500;
    const context = canvas.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, 1200, 1500);
    gradient.addColorStop(0, '#37356d');
    gradient.addColorStop(.5, '#5d63ad');
    gradient.addColorStop(1, '#171735');
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalAlpha = .24;
    context.strokeStyle = '#fff2b9';
    context.lineWidth = 3;
    for (let i = 0; i < 8; i += 1) {
      context.beginPath();
      context.arc(600, 650, 200 + i * 52, 0, Math.PI * 2);
      context.stroke();
    }
    context.globalAlpha = 1;
    context.fillStyle = '#e7b84d';
    context.font = '28px Arial';
    context.fillText('SONA / PERSONAL FIELD', 84, 110);
    context.fillStyle = '#fff2b9';
    context.font = '700 92px Georgia';
    context.fillText(profileState.answers.tone || '我的声音', 84, 340);
    context.fillText(profileState.answers.mood || '此刻', 84, 445);
    context.fillStyle = 'rgba(255,255,255,.8)';
    context.font = '28px Arial';
    const note = profileState.answers.note || '给此刻的自己留下一点空间。';
    (note.match(/.{1,18}/g) || [note]).slice(0, 5).forEach((line, index) => context.fillText(line, 84, 720 + index * 48));
    context.fillStyle = '#fff2b9';
    context.font = '24px Arial';
    ['scene', 'relief'].map(key => profileState.answers[key]).filter(Boolean).forEach((value, index) => context.fillText(`· ${value}`, 84, 1030 + index * 48));
    const link = document.createElement('a');
    link.download = 'sona-tinnitus-card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function enterSoundSpace() {
    researchIntro.classList.add('is-exiting');
    setTimeout(() => researchIntro.classList.add('is-hidden'), 820);
  }

  researchNodes.forEach(node => node.addEventListener('click', () => setResearchNode(node.dataset.researchNode)));
  researchStart.addEventListener('click', openProfileFlow);
  researchSkip.addEventListener('click', openProfileFlow);
  profileNext.addEventListener('click', nextProfileStep);
  profileBack.addEventListener('click', previousProfileStep);
  profileEdit.addEventListener('click', () => { profileComplete.hidden = true; profileActions.hidden = false; });
  profileExport.addEventListener('click', exportProfileCard);
  profileEnter.addEventListener('click', enterSoundSpace);

  researchIntro.addEventListener('pointermove', event => {
    researchState.pointerX = event.clientX / window.innerWidth - .5;
    researchState.pointerY = event.clientY / window.innerHeight - .5;
    researchIntro.style.setProperty('--pointer-x', researchState.pointerX.toFixed(3));
    researchIntro.style.setProperty('--pointer-y', researchState.pointerY.toFixed(3));
    if (researchState.drag) {
      researchState.drag.node.style.setProperty('--node-x', `${event.clientX - researchState.drag.x}px`);
      researchState.drag.node.style.setProperty('--node-y', `${event.clientY - researchState.drag.y}px`);
    }
  });

  researchIntro.addEventListener('pointerdown', event => {
    if (event.target.closest('button, textarea, a')) return;
    const node = event.target.closest('.research-node');
    researchState.drag = node ? { x: event.clientX, y: event.clientY, node } : { x: event.clientX, y: event.clientY, node: researchStage };
    researchStage.setPointerCapture?.(event.pointerId);
  });

  researchIntro.addEventListener('pointerup', event => {
    if (!researchState.drag) return;
    const dx = event.clientX - researchState.drag.x;
    const dy = event.clientY - researchState.drag.y;
    researchState.drag = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) <= 54) return;
    if (profileFlow.hidden) moveResearchPhase(dx < 0 || dy < 0 ? 1 : -1);
    else if (Math.abs(dx) > 50) {
      if (dx < 0 && profileState.index < profileSteps.length - 1) { profileState.index += 1; renderProfileStep(); }
      if (dx > 0 && profileState.index > 0) { profileState.index -= 1; renderProfileStep(); }
    }
  });

  researchIntro.addEventListener('pointercancel', () => { researchState.drag = null; });
  researchIntro.addEventListener('wheel', event => {
    event.preventDefault();
    if (Math.abs(event.deltaY) < 16) return;
    if (profileFlow.hidden) moveResearchPhase(event.deltaY > 0 ? 1 : -1);
    else if (event.deltaY > 0 && profileState.index < profileSteps.length - 1) { profileState.index += 1; renderProfileStep(); }
    else if (event.deltaY < 0 && profileState.index > 0) { profileState.index -= 1; renderProfileStep(); }
  }, { passive: false });

  resizeCanvas();
  requestAnimationFrame(animateStars);
  window.addEventListener('resize', resizeCanvas);
  setResearchNode('timeline');
  setTimeout(() => { researchStatus.textContent = '自由探索已开启'; researchSkip.textContent = '开始建立名片'; }, 10000);
})();

