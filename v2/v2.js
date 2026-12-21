(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- strings ---------- */
const AR = {
skip:'انتقل إلى المحتوى', nav_how:'كيف يعمل', nav_alerts:'التنبيهات', nav_q:'الأسئلة', nav_join:'انضم إلى القائمة المبكرة',
eyebrow:'كاميرا لرعاية الأسرة · فكرة أولية', h1:'افهم يومهم.', lead:'كاميرا لرعاية الأسرة تخبرك بما رأته وبما لم تستطع رؤيته.',
cta:'انضم إلى القائمة المبكرة', cta2:'شاهد كيف تقرأ اليوم', chip1:'شريحة اتصال بدل الشبكة المنزلية', chip2:'بالعربية والإنجليزية', chip3:'تُظهر ما لا تراه',
p_title:'عيون · يوم تجريبي', p_fict:'بيانات وهمية', d_ass:'ما أمكن تقييمه حتى الآن', d_not:'ما تعذّر تقييمه',
says_h:'طريقتان لوصف الظهيرة نفسها.', says_old_t:'ملخص معتاد', says_old:'«لم يحدث شيء. كل شيء على ما يرام اليوم.»', says_old_n:'يبدو مطمئنًا، لكنه لا يستطيع أن يخبرك بما لم يره.',
says_new_t:'عيون', says_new:'«لم يُرصد حدث عاجل خلال 7 ساعات و20 دقيقة استطعنا رؤيتها، وتعذّر تقييم 40 دقيقة.»', says_new_n:'أقل طمأنة، وأكثر صدقًا.',
how_h:'كل سطر يشير إلى مقطع.', how_lead:'اسأل بكلماتك. يجيب عيون من اللقطات، ويقول لك حين لا يستطيع الجزم.',
ask_h:'اسأل كاميرتك', ask_note:'إجابات تجريبية كُتبت يدويًا لهذا العرض.',
cov_h:'التغطية بنظرة واحدة', cov1:'الكاميرا متصلة', cov2:'الصورة قابلة للاستخدام', cov3:'الطفل ظاهر', cov3v:'لا، آخر ظهور 12:20', cov4:'التنبيهات تصلك', yes:'نعم',
cov_note:'الاتصال بالشبكة لا يعني الرؤية، ولذلك يعرضهما عيون منفصلين.',
al_h:'أربعة أنواع من اللحظات، وأربعة أنواع من الرسائل.', al_lead:'لا يقاطعك عيون إلا حين ينبغي، ولا يخفي أبدًا أنه لا يرى.',
al1:'عادي', al2:'يستحق نظرة', al3:'تحقق الآن', al4:'لا يرى',
n1t:'في الجدول الزمني فقط', n1b:'لعب في الغرفة، أو وجبة خفيفة، أو قيلولة. تُسجَّل مع مقطع، من دون إشعار على هاتفك.',
n2t:'أمر يستحق نظرة', n2b:'استمر البكاء مدة. يذكر عيون ما سمعه ويرفق المقطع، ولا يخمّن السبب.',
n3t:'تحقق الآن', n3b:'دخول محتمل إلى منطقة حددتها. يصلك التنبيه أنت ومقدّم الرعاية معًا، مع مقطع ودرجة ثقة عيون.',
n4t:'عيون لا يرى السرير', n4b:'العدسة محجوبة أو الكاميرا تحركت. تبقى هذه الحالة على الشاشة، ولا تُحتسب «كل شيء على ما يرام».',
al_note:'تنبيه للنظر، لا تشخيص. ولا يغني عيون عن وجود شخص بالغ في الغرفة.',
serif:'لا «لم يحدث شيء». ولا «كان كل شيء آمنًا». فقط ما شوهد وما لم يُشاهد.',
pt1h:'مبني على شريحة اتصال، لا على جهاز التوجيه.', pt1:'اتصال خلوي، فلا شبكة منزلية تُعدّ. وما زلنا نقيس عمر البطارية.',
pt2h:'العربية والإنجليزية أولًا.', pt2:'مكتوب للبيوت الكويتية ولمن يساعد في رعاية أطفالها.',
pt3h:'أنت تختار من يرى ماذا.', pt3:'للوالدين ومقدمي الرعاية أدوار منفصلة، ولا يسجّل عيون إلا المناطق التي توافق عليها.',
pw_h:'كم تدوم الشحنة الواحدة؟', pw_lead:'لا نعرف بعد، ونفضّل أن نعرض الحساب على أن نقدّم وعدًا.', pw_l:'متوسط استهلاك الطاقة', pw_h_unit:'ساعة', pw_mark:'العلامة: هدف 10 ساعات',
pw_note:'توضيحي: بطارية 30 واط·ساعة يُستخدم منها 80%، أي 24 واط·ساعة مقسومة على الواط. هذا ليس مواصفة. الرؤية الليلية والبث المباشر وضعف الإشارة تزيد الاستهلاك.',
rd_h:'أين يقف عيون اليوم.', rd1h:'فكرة', rd1:'نتحدث مع الآباء ومقدمي الرعاية في الكويت، وهذه الصفحة جزء من ذلك.', rd_now:'نحن هنا',
rd2h:'نموذج تجريبي على الطاولة', rd2:'أجهزة قائمة مع الجدول الزمني والفجوات، ونقيس الطاقة والإشارة.',
rd3h:'اختبار بالظل', rd3:'تُسجَّل التنبيهات دون الاعتماد عليها، وتُقارن بما رآه الناس.', rd4h:'تجربة محدودة مع أسر', rd4:'بعد اجتياز فحوص الخصوصية والموافقة والسلامة فقط.',
faq_h:'أسئلة بإجابات واضحة.', f1q:'هل عيون جهاز سلامة؟', f1a:'لا. ليس جهازًا طبيًا، ولا يغني عن شخص بالغ في الغرفة.',
f2q:'هل أستطيع شراءه اليوم؟', f2a:'ليس بعد. عيون فكرة أولية، وسنبدأ من الكويت.',
f3q:'هل يعمل من دون شبكة منزلية؟', f3a:'هذه هي الخطة: شريحة اتصال أو شريحة إلكترونية مدمجة (eSIM). نختبر الإشارة والبطارية قبل أن نَعِد بشيء.',
f4q:'ماذا يحدث حين لا يرى؟', f4a:'يقول ذلك. العدسة المحجوبة أو الإشارة الضعيفة تظهر فجوةً، ولا تظهر أبدًا «كل شيء على ما يرام».',
f5q:'من يستطيع مشاهدة اللقطات؟', f5a:'المدعوون فقط، بأدوار تحددها أنت. ولا يسجّل عيون إلا المناطق والأوقات التي توافق عليها.',
j_h:'كن من أوائل من يجرّب عيون في الكويت.', j_lead:'اترك بريدك الإلكتروني وسنكتب إليك حين يكون لدينا ما نعرضه فعلًا.', j_l:'البريد الإلكتروني', j_b:'انضم إلى القائمة',
foot:'عيون اسم عمل مؤقت لفكرة قيد التطوير الأولي، وليس منتجًا أو عرضًا بعد. البيانات في هذه الصفحة وهمية.'
};
const D = {
en:{ ok:'Observing', gap:'Child not visible', end:'Day complete',
 sub_ok:'Child in view.', sub_gap:'Last seen {t}. No conclusion about this interval.', sub_end:'No urgent event was detected in assessable intervals.',
 play:'Play', pause:'Pause', replay:'Replay', h:'h', m:'m', scrub:'Move through the day', lang:'العربية',
 f_start:'Eyon started observing.', f_gs:'Child not visible.', f_ge:'Child visible again.',
 f_e9a:'Crying heard.', f_e9b:'An adult approached. Identity uncertain.', f_e9c:'Crying no longer heard.',
 f_e14:'Possible feeding activity visible. Quantity unknown.', f_end:'Daily digest ready.',
 q1:'When did she last eat?', q2:'Did anyone come when she cried?', q3:'Was she asleep at 11?',
 a1:'A possible feeding event was visible at 12:14. I can’t confirm how much she ate, or whether she ate later, because she was out of view from 12:20 to 12:35.',
 a2:'Crying was heard at 10:20. At 10:21 an adult appeared to approach, and at 10:23 the crying was no longer heard. I can’t tell who it was, or whether they comforted her.',
 a3:'At 11:00 she was in view and appeared to be resting. I can’t confirm she was asleep, or how well.', hours:'hours', w:'W' },
ar:{ ok:'قيد المراقبة', gap:'الطفل غير ظاهر', end:'انتهى اليوم',
 sub_ok:'الطفل في مجال الرؤية.', sub_gap:'آخر ظهور {t}. لا استنتاج عن هذه الفترة.', sub_end:'لم يُرصد حدث عاجل في الفترات التي أمكن تقييمها.',
 play:'تشغيل', pause:'إيقاف مؤقت', replay:'إعادة', h:'س', m:'د', scrub:'تنقّل خلال اليوم', lang:'English',
 f_start:'بدأ عيون المراقبة.', f_gs:'الطفل غير ظاهر.', f_ge:'الطفل ظاهر من جديد.',
 f_e9a:'سُمع بكاء.', f_e9b:'اقترب شخص بالغ. الهوية غير مؤكدة.', f_e9c:'لم يعد البكاء مسموعًا.',
 f_e14:'نشاط أكل محتمل ظاهر. الكمية غير معروفة.', f_end:'الملخص اليومي جاهز.',
 q1:'متى أكلت آخر مرة؟', q2:'هل جاء أحد حين بكت؟', q3:'هل كانت نائمة في الساعة 11؟',
 a1:'ظهر نشاط أكل محتمل في الساعة 12:14. لا أستطيع أن أؤكد كمية ما أكلته، ولا إن كانت قد أكلت بعد ذلك، لأنها كانت خارج مجال الرؤية من 12:20 إلى 12:35.',
 a2:'سُمع بكاء في الساعة 10:20. في 10:21 بدا أن شخصًا بالغًا يقترب، وفي 10:23 لم يعد البكاء مسموعًا. لا أعرف من كان، ولا إن كان قد طمأنها.',
 a3:'في الساعة 11:00 كانت ظاهرة وبدت مستريحة. لا أستطيع أن أؤكد أنها كانت نائمة، ولا أن نومها كان جيدًا.', hours:'ساعة', w:'واط' }
};
const EN = {};
$$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.textContent; });
let lang = 'en';
const T = k => D[lang][k];
const pad = n => String(n).padStart(2, '0');
const hm = m => { const t = 480 + m; return pad(Math.floor(t / 60)) + ':' + pad(t % 60); };

/* ---------- day data (minutes after 08:00) ---------- */
const GAPS = [[100, 125], [260, 275]];
const FEED = [
  [0, 'f_start', 'ok'], [100, 'f_gs', 'gap'], [125, 'f_ge', 'ok'],
  [140, 'f_e9a', 'ev'], [141, 'f_e9b', 'ev'], [143, 'f_e9c', 'ev'],
  [254, 'f_e14', 'ev'], [260, 'f_gs', 'gap'], [275, 'f_ge', 'ok'], [480, 'f_end', 'ok']
];
const durFmt = m => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h}${T('h')} ${pad(r)}${T('m')}` : `${r}${T('m')}`; };

/* ---------- phone demo ---------- */
const scrub = $('#scrub'), play = $('#play');
let t = 0, playing = false, raf = 0, last = 0, feedHtml = '';
const pre = +new URLSearchParams(location.search).get('t');
function render() {
  const tt = t; t = Math.floor(t);
  const inGap = GAPS.find(([a, b]) => t >= a && t < b);
  const done = t >= 480;
  $('#clock').textContent = hm(t);
  const st = $('#status');
  st.dataset.state = done ? 'end' : inGap ? 'gap' : 'ok';
  $('#statusText').textContent = done ? T('end') : inGap ? T('gap') : T('ok');
  $('#statusSub').textContent = done ? T('sub_end') : inGap ? T('sub_gap').replace('{t}', hm(inGap[0])) : T('sub_ok');
  const gapMin = GAPS.reduce((s, [a, b]) => s + Math.max(0, Math.min(t, b) - a), 0);
  $('#assess').textContent = durFmt(t - gapMin);
  $('#notass').textContent = durFmt(gapMin);
  const p = t / 480 * 100;
  $('.mini').style.setProperty('--p', p);
  scrub.value = t; scrub.setAttribute('aria-valuetext', hm(t));
  const items = FEED.filter(f => f[0] <= t).slice(-4).reverse();
  const html = items.map(([m, k, kind]) => `<li data-k="${kind}"><time>${hm(m)}</time><span>${T(k)}</span></li>`).join('');
  if (html !== feedHtml) { feedHtml = html; $('#feed').innerHTML = html; }
  play.textContent = playing ? T('pause') : done ? T('replay') : T('play');
  t = tt;
}
function tick(now) {
  if (!playing) return;
  const dt = (now - last) / 1000; last = now;
  t = Math.min(480, t + dt * 20);
  render();
  if (t >= 480) { playing = false; render(); return; }
  raf = requestAnimationFrame(tick);
}
function start() { if (t >= 480) t = 0; playing = true; last = performance.now(); raf = requestAnimationFrame(tick); render(); }
function stop() { playing = false; cancelAnimationFrame(raf); render(); }
play.addEventListener('click', () => (playing ? stop() : start()));
scrub.addEventListener('input', () => { if (playing) stop(); t = +scrub.value; render(); });
if (reduce || pre) { t = pre || 142; render(); }
else {
  render();
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { start(); io.disconnect(); } }, { threshold: 0.4 });
  io.observe($('.phone'));
}

/* ---------- ask your camera ---------- */
let q = 1;
function renderAsk() {
  $$('.qchip').forEach(b => { b.textContent = T('q' + b.dataset.q); b.setAttribute('aria-pressed', String(+b.dataset.q === q)); });
  $('#askQ').textContent = T('q' + q);
  $('#askA').textContent = T('a' + q);
}
$$('.qchip').forEach(b => b.addEventListener('click', () => { q = +b.dataset.q; renderAsk(); }));

/* ---------- alert tabs ---------- */
const tabs = $$('[role="tab"]');
function selectTab(i, focus) {
  tabs.forEach((b, j) => { const on = i === j; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
  if (focus) tabs[i].focus();
}
tabs.forEach((b, i) => {
  b.addEventListener('click', () => selectTab(i));
  b.addEventListener('keydown', e => {
    const n = tabs.length, k = e.key, rtl = document.documentElement.dir === 'rtl';
    const next = (k === 'ArrowRight') !== rtl ? 1 : -1;
    if (k === 'ArrowRight' || k === 'ArrowLeft') { e.preventDefault(); selectTab((i + (k === 'ArrowRight' ? (rtl ? -1 : 1) : (rtl ? 1 : -1)) + n) % n, true); }
    else if (k === 'Home') { e.preventDefault(); selectTab(0, true); }
    else if (k === 'End') { e.preventDefault(); selectTab(n - 1, true); }
  });
});

/* ---------- battery ---------- */
const watts = $('#watts');
function renderPower() {
  const w = watts.value / 10, h = 24 / w;
  $('#wOut').textContent = w.toFixed(1) + ' ' + T('w');
  $('#hOut').textContent = h.toFixed(1);
  $('#pwFill').style.setProperty('--w', Math.min(100, h / 24 * 100));
  watts.setAttribute('aria-valuetext', `${w.toFixed(1)} ${T('w')}, ${h.toFixed(1)} ${T('hours')}`);
}
watts.addEventListener('input', renderPower);

/* ---------- language ---------- */
function setLang(l) {
  lang = l;
  const html = document.documentElement;
  html.lang = l; html.dir = l === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; el.textContent = l === 'ar' ? (AR[k] ?? EN[k]) : EN[k]; });
  $('#lang').firstElementChild.textContent = T('lang');
  $('#lang').firstElementChild.lang = l === 'ar' ? 'en' : 'ar';
  scrub.setAttribute('aria-label', T('scrub'));
  document.title = l === 'ar' ? 'عيون | افهم يومهم' : 'Eyon | Understand their day';
  try { localStorage.setItem('eyon-lang', l); } catch (e) {}
  render(); renderAsk(); renderPower();
}
$('#lang').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));

/* ---------- form + reveal ---------- */
$$('form[data-endpoint]').forEach(form => {
  const input = $('input', form), help = $('[aria-live]', form);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = input.checkValidity();
    input.toggleAttribute('aria-invalid', !ok);
    const m = lang === 'ar'
      ? { bad: 'يبدو العنوان ناقصًا. اكتبه هكذا: name@example.com.', none: 'لم يُرسل شيء: النموذج غير مربوط بعد.' }
      : { bad: 'That address looks incomplete. Write it as name@example.com.', none: 'Nothing was sent: this form is not connected yet.' };
    if (!ok) { help.textContent = m.bad; input.focus(); return; }
    if (!form.dataset.endpoint) help.textContent = m.none;
  });
});
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
$$('[data-reveal]').forEach(el => rio.observe(el));

/* init */
let init = 'en';
try { init = new URLSearchParams(location.search).get('lang') || localStorage.getItem('eyon-lang') || 'en'; } catch (e) {}
setLang(init === 'ar' ? 'ar' : 'en');
})();
