import { QUESTIONS } from './questions.js';

const TOTAL = QUESTIONS.length;
const TRANSITION_MS = 240;

/* ---------------- 结果文案：想改评价、建议，就改这里 ---------------- */

const LEVELS = {
  clear: {
    title: '恭喜你，心里现在很晴朗',
    line: '90 道题你都答了「没有」，没有发现明显的抑郁迹象。',
    emoji: '🎉',
    tips: [
      '把最近让你觉得舒服的小事记下来，低落的时候翻一翻。',
      '保持规律的睡觉和吃饭，这是最便宜的心理保护。',
      '继续跟喜欢的人待在一起，哪怕只是随便聊两句。',
      '运动不用很猛，出门走十五分钟就够。',
    ],
    comfort: [
      '你现在的状态，是你一直好好照顾自己的结果。',
      '以后偶尔低落也很正常，不用因此怀疑整段人生。',
      '情绪有起伏不代表退步，能回到自己的节奏就好。',
    ],
  },
  light: {
    title: '心里飘过一片云',
    line: '大部分日子还好，只是有些时候会有点累、有点闷。',
    emoji: '🌤️',
    tips: [
      '先把睡眠稳住：固定时间睡、固定时间起，比周末补觉有用。',
      '每天留十分钟给自己，什么都不做也可以。',
      '挑一件小事做完，比如洗个碗、回一条消息，让手先动起来。',
      '少刷深夜的社交软件，它会把情绪放大。',
    ],
    comfort: [
      '有点低落不等于你出了问题，你只是最近比较累。',
      '不用马上变得积极，先允许自己慢一点。',
      '你已经撑过了很多个这样的日子，这次也一样。',
    ],
  },
  mild: {
    title: '最近有点压着你',
    line: '有些情绪一直没散，但你还在往前走。',
    emoji: '🌥️',
    tips: [
      '把「必须做完」换成「先做五分钟」，门槛低一点更容易开始。',
      '每天出门晒十分钟太阳，走一走。',
      '找一个信得过的人，说三句真心话，不用长篇大论。',
      '情绪低的时候少做重大决定，判断容易偏。',
      '如果连续两周都这样，可以找学校的心理老师或心理咨询聊聊。',
    ],
    comfort: [
      '你不是懒，也不是矫情，是情绪真的在消耗你的力气。',
      '今天只做一件小事也算数，别用满分标准要求自己。',
      '难过的时候先照顾身体：喝口热水、洗把脸、躺一会儿。',
    ],
  },
  moderate: {
    title: '这段日子不太好过',
    line: '很多事情变得很费劲，这不是你的错，是情绪在拖着你走。',
    emoji: '🌧️',
    tips: [
      '先只照顾三件事：睡觉、吃饭、喝水。其他都可以往后放。',
      '把任务拆到极小，比如「下床」算一件，「洗脸」算一件。',
      '告诉一个你信任的人：我最近状态不好。不用解释太多。',
      '少熬夜、少喝酒，它们会让低落加重。',
      '考虑预约一次心理咨询或精神心理科门诊，早点去，不用等到撑不住。',
    ],
    comfort: [
      '你现在做的每一件小事，都是在往岸上游。',
      '不用急着好起来，先让自己安全、有饭吃、能睡着。',
      '对自己说话的方式，换成一个朋友会用的语气。',
    ],
  },
  heavy: {
    title: '你已经在很努力地撑着了',
    line: '这个分数不低，说明这段时间你真的承受了很多。',
    emoji: '⛈️',
    tips: [
      '今天只做一件事：找一个能说话的人，把现在的感觉说出来。',
      '吃饭和睡觉尽量别断，哪怕只吃几口、只睡几个小时。',
      '把家里危险的东西收起来，或者先交给别人保管。',
      '尽快预约精神心理科门诊或打心理热线，不用等到「更严重」。',
      '如果工作或学习压得喘不过气，先请几天假不是失败。',
    ],
    comfort: [
      '你不是一个人在扛，允许自己被照顾。',
      '撑到现在已经很不容易了，不需要再证明什么。',
      '状态差的时候，脑子里那些自我指责是症状在说话，不是事实。',
    ],
  },
  severe: {
    title: '请别一个人扛着',
    line: '这个分数意味着你现在非常需要被照顾，最好尽快找专业的人聊聊。',
    emoji: '🌊',
    tips: [
      '今天就联系一个人：家人、朋友、老师，或者打心理援助热线。',
      '如果出现伤害自己的念头，先离开危险的地方，把危险的东西交给别人。',
      '直接去医院的精神心理科或急诊，不用觉得「还没到那一步」。',
      '先把今天过完：吃饭、喝水、睡一会儿，其它明天再说。',
      '别一个人待太久，哪怕只是去客厅坐着。',
    ],
    comfort: [
      '现在的感受很重，但不代表永远都会这样。',
      '你不需要先变好，才值得被帮助。',
      '打一个电话、发一条消息，就是今天最重要的事。',
    ],
  },
};

function levelFor(score) {
  if (score === 0) return LEVELS.clear;
  if (score <= 15) return LEVELS.light;
  if (score <= 35) return LEVELS.mild;
  if (score <= 55) return LEVELS.moderate;
  if (score <= 75) return LEVELS.heavy;
  return LEVELS.severe;
}

/* ---------------- 分数的颜色：0 分暖阳，100 分暴雨 ---------------- */

const ANCHORS = [
  {
    at: 0,
    a: '#fff7e3',
    b: '#ffe2c2',
    ink: '#3a2a15',
    muted: '#8d7455',
    card: '#ffffff',
    accent: '#f0a52b',
  },
  {
    at: 45,
    a: '#eef2f8',
    b: '#d6e1ee',
    ink: '#22303f',
    muted: '#70808f',
    card: '#ffffff',
    accent: '#5b8def',
  },
  {
    at: 100,
    a: '#121c2b',
    b: '#04070c',
    ink: '#e7eef9',
    muted: '#7f93aa',
    card: '#1a2738',
    accent: '#8fb3ec',
  },
];

function hex2rgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixColor(from, to, t) {
  const A = hex2rgb(from);
  const B = hex2rgb(to);
  const k = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(A[0] + (B[0] - A[0]) * k)},${Math.round(
    A[1] + (B[1] - A[1]) * k,
  )},${Math.round(A[2] + (B[2] - A[2]) * k)})`;
}

function paletteFor(score) {
  const [first, middle, last] = ANCHORS;
  const [from, to, t] =
    score <= middle.at
      ? [first, middle, score / middle.at]
      : [middle, last, (score - middle.at) / (last.at - middle.at)];
  const keys = ['a', 'b', 'ink', 'muted', 'card', 'accent'];
  const out = {};
  for (const key of keys) out[key] = mixColor(from[key], to[key], t);
  return out;
}

/* ---------------- 元素 ---------------- */

const appEl = document.getElementById('app');
const viewEl = document.getElementById('view');
const sunEl = document.getElementById('sun');
const rainEl = document.getElementById('rain');
const confettiEl = document.getElementById('confetti');

const FACES = { neutral: '😶', happy: '😄', sad: '😔' };

const state = {
  phase: 'intro',
  index: 0,
  answers: Array(TOTAL).fill(null),
  flash: null,
  mood: 'neutral',
};

let timer = null;

/* ---------------- 天空：雨和太阳都只做一次，之后只改透明度 ---------------- */

const DROPS = 72;
for (let i = 0; i < DROPS; i += 1) {
  const drop = document.createElement('span');
  drop.style.left = `${(i * 41) % 100}%`;
  drop.style.height = `${34 + (i % 9) * 8}px`;
  drop.style.animationDuration = `${0.62 + (i % 7) * 0.12}s`;
  drop.style.animationDelay = `-${(i % 13) * 0.17}s`;
  drop.style.opacity = `${0.3 + ((i * 7) % 10) / 24}`;
  rainEl.appendChild(drop);
}

const COLORS = ['#ffb02e', '#ff7a59', '#5ad19a', '#6aa8ff', '#ff8fc8'];
for (let i = 0; i < 26; i += 1) {
  const bit = document.createElement('span');
  bit.style.left = `${(i * 37) % 100}%`;
  bit.style.background = COLORS[i % COLORS.length];
  bit.style.width = `${5 + (i % 3) * 3}px`;
  bit.style.height = `${8 + (i % 4) * 4}px`;
  bit.style.animationDuration = `${1.9 + (i % 6) * 0.4}s`;
  bit.style.animationDelay = `-${(i % 9) * 0.43}s`;
  confettiEl.appendChild(bit);
}

function currentScore() {
  const yes = state.answers.filter((value) => value === 1).length;
  return Math.round((yes / TOTAL) * 100);
}

function applyPalette() {
  const pal = paletteFor(currentScore());
  appEl.style.setProperty('--bg-a', pal.a);
  appEl.style.setProperty('--bg-b', pal.b);
  appEl.style.setProperty('--ink', pal.ink);
  appEl.style.setProperty('--muted', pal.muted);
  appEl.style.setProperty('--card', pal.card);
  appEl.style.setProperty('--accent', pal.accent);
}

function updateSky() {
  const score = currentScore();
  const rain = Math.max(0, Math.min(1, (score - 28) / 72));
  const sunny = Math.max(0, Math.min(1, (28 - score) / 28));

  sunEl.style.opacity = sunny;
  rainEl.style.opacity = rain > 0 ? 0.3 + rain * 0.7 : 0;
  rainEl.style.visibility = rain > 0 ? 'visible' : 'hidden';

  const celebrate = state.phase === 'result' && score <= 5;
  confettiEl.hidden = !celebrate;
}

/* ---------------- 三个页面 ---------------- */

function render() {
  applyPalette();
  updateSky();
  if (state.phase === 'intro') renderIntro();
  else if (state.phase === 'quiz') renderQuiz();
  else renderResult();
}

function renderIntro() {
  viewEl.innerHTML = `
    <div class="intro">
      <span class="badge">心理测试（测试中）</span>
      <div class="app-emoji">🌤️</div>
      <h1>心情自查</h1>
      <p class="lede">90 道题，每题选「有」或「没有」，大概三分钟。答完会给你一个 0 到 100 的分数，越低越轻松。</p>
      <ul class="how">
        <li><b>没有</b>：最近基本没有这种情况</li>
        <li><b>有</b>：最近确实会这样</li>
      </ul>
      <button class="primary" data-act="start">开始</button>
      <p class="tiny">答得越诚实，结果越接近你的真实状态。它不是诊断，只是一次提醒。</p>
    </div>`;
}

function renderQuiz() {
  viewEl.innerHTML = `
    <div class="quiz">
      <header class="top">
        <span class="count"><b id="qnum">1</b> / ${TOTAL}</span>
        <div class="bar"><span id="barfill"></span></div>
      </header>
      <div class="face neutral" id="face">😶</div>
      <p class="question" id="question"></p>
      <div class="choices">
        <button class="choice no" data-act="no" aria-label="没有">
          <span class="emoji">🙂</span>
          <span class="label">没有</span>
        </button>
        <button class="choice yes" data-act="yes" aria-label="有">
          <span class="emoji">😐</span>
          <span class="label">有</span>
        </button>
      </div>
      <button class="back" data-act="back" disabled>上一题</button>
    </div>`;
  paintQuestion();
}

function paintQuestion() {
  const qnum = document.getElementById('qnum');
  const barfill = document.getElementById('barfill');
  const question = document.getElementById('question');
  const back = viewEl.querySelector('.back');
  if (!qnum || !barfill || !question) return;

  qnum.textContent = String(state.index + 1);
  barfill.style.width = `${(state.index / TOTAL) * 100}%`;
  question.textContent = QUESTIONS[state.index];
  // 重新触发淡入，免得下一题像没变
  question.style.animation = 'none';
  void question.offsetWidth;
  question.style.animation = '';
  if (back) back.disabled = state.index === 0;
}

function renderResult() {
  const score = currentScore();
  const level = levelFor(score);
  const yes = state.answers.filter((value) => value === 1).length;

  viewEl.innerHTML = `
    <div class="result">
      <section class="hero">
        <div class="gauge">
          <svg viewBox="0 0 200 200">
            <circle class="track" cx="100" cy="100" r="84" />
            <circle class="fill" id="ringfill" cx="100" cy="100" r="84" />
          </svg>
          <div class="gauge-num"><b id="gaugeNum">0</b><span>/ 100</span></div>
        </div>

        <div class="hero-text">
          <div class="verdict">${level.emoji}</div>
          <h1 class="title">${level.title}</h1>
          <p class="line">${level.line}</p>
          <p class="tally">90 题里，你答了 <b>${yes}</b> 个「有」</p>
          ${score === 0 ? '<p class="cheer">🎊 太好了，没有发现抑郁的迹象</p>' : ''}
          <div class="down">往下滑，看看接下来可以做什么<span class="chev">↓</span></div>
        </div>
      </section>

      <main class="advice">
        <section class="block">
          <h2>接下来可以为自己做的事</h2>
          <ul class="tips">${level.tips.map((tip) => `<li>${tip}</li>`).join('')}</ul>
        </section>

        <section class="block">
          <h2>怎么安慰自己</h2>
          <ul class="comfort">${level.comfort.map((line) => `<li>${line}</li>`).join('')}</ul>
        </section>

        ${
          score >= 40
            ? `<section class="block warn">
                 <h2>如果你现在很难受</h2>
                 <p>出现伤害自己的念头时，请立刻告诉信任的人，或拨打<b> 12356 </b>（全国心理援助热线）；情况紧急请拨 120，或直接去最近的医院急诊。</p>
               </section>`
            : ''
        }

        <section class="block note">
          <p>这份问卷只是自查，不是诊断。分数高不代表你就是抑郁症，分数低也不代表一定没事。身体和情绪的事，交给医生判断最稳妥。</p>
        </section>

        <button class="again" data-act="restart">再测一次</button>
      </main>
    </div>`;

  animateGauge(score);
}

function animateGauge(score) {
  const num = document.getElementById('gaugeNum');
  const ring = document.getElementById('ringfill');
  if (!num || !ring) return;

  const circumference = 2 * Math.PI * 84;
  ring.style.strokeDasharray = `${circumference}`;
  ring.style.strokeDashoffset = `${circumference}`;
  num.textContent = '0';

  const started = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - started) / 1000);
    const value = Math.round(score * (1 - Math.pow(1 - t, 3)));
    num.textContent = String(value);
    ring.style.strokeDashoffset = `${circumference * (1 - value / 100)}`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------------- 交互 ---------------- */

function start() {
  clearTimeout(timer);
  state.phase = 'quiz';
  state.index = 0;
  state.answers = Array(TOTAL).fill(null);
  state.flash = null;
  state.mood = 'neutral';
  render();
}

function answer(value) {
  if (state.flash || state.phase !== 'quiz') return;

  state.answers[state.index] = value ? 1 : 0;
  state.flash = value ? 'yes' : 'no';
  state.mood = value ? 'sad' : 'happy';

  paintChoice(value);
  popFace(state.mood);
  applyPalette();
  updateSky();

  clearTimeout(timer);
  timer = setTimeout(() => {
    state.flash = null;
    if (state.index + 1 >= TOTAL) {
      state.phase = 'result';
      render();
    } else {
      state.index += 1;
      paintQuestion();
    }
  }, TRANSITION_MS);
}

function paintChoice(value) {
  const hit = viewEl.querySelector(value ? '.choice.yes' : '.choice.no');
  if (!hit) return;
  const emoji = hit.querySelector('.emoji');
  emoji.textContent = value ? '😔' : '😄';
  hit.classList.add('hit');
  setTimeout(() => {
    hit.classList.remove('hit');
    emoji.textContent = value ? '😐' : '🙂';
  }, TRANSITION_MS);
}

function popFace(mood) {
  const face = document.getElementById('face');
  if (!face) return;
  face.textContent = FACES[mood];
  face.className = 'face';
  void face.offsetWidth;
  face.classList.add(mood === 'happy' ? 'happy' : 'sad');
}

function back() {
  if (state.index === 0 || state.flash) return;
  state.index -= 1;
  state.mood = 'neutral';
  paintQuestion();
}

function restart() {
  clearTimeout(timer);
  state.phase = 'intro';
  state.index = 0;
  state.answers = Array(TOTAL).fill(null);
  state.flash = null;
  state.mood = 'neutral';
  render();
}

viewEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-act]');
  if (!button) return;
  const action = button.dataset.act;
  if (action === 'start') start();
  else if (action === 'no') answer(false);
  else if (action === 'yes') answer(true);
  else if (action === 'back') back();
  else if (action === 'restart') restart();
});

document.addEventListener('visibilitychange', () => {
  // 切到后台时，把当前的等待打断，避免回来时问答错位
  if (document.hidden) clearTimeout(timer);
});

render();
