import bank from './bank.mjs';

export { bank };
export const version = 'window-pilot-1';
export const questions = bank.axes.flatMap(axis => axis.questions.map(q => ({
  ...q, axis: axis.id, layer: axis.layer,
})));
export const scales = ['完全没有影响', '影响较小', '有些影响', '影响较大', '影响很大'];
export const decisions = ['照原样穿', '换一种搭配', '换掉这件衣服', '还拿不准'];
export const voices = ['我的喜好与感受', '我在意的人', '现场或行业惯例', '照片的观看者', '说不清'];
export const scenes = [
  { id: 'new-group', title: '第一次见面', label: '陌生人的第一印象', count: 76,
    note: '你马上要见一群第一次见面的人。大家会轮流做自我介绍。' },
  { id: 'interview', title: '去面试', label: '组织对得体的期待', count: 71,
    note: '你马上要参加一场面试。你对那里的着装习惯还不熟悉。' },
  { id: 'public-photo', title: '公开合照', label: '镜头及镜头外的目光', count: 61,
    note: '你马上要参加一个有合影的活动。主办方说照片会公开发布。' },
];
export const scenarioBase = '出门前，你试穿了橱窗里的红色外套。它很合身，穿着也舒服。';
export const intensity = value => Number.isInteger(value) && value >= 0 && value <= 100;
export const choice = value => Number.isInteger(value) && value >= 0 && value < decisions.length;
export const pct = n => (n / 207 * 100).toFixed(1) + '%';

export function score(answers, ties) {
  const axes = bank.axes.map(axis => {
    const values = axis.questions.map(q => answers[q.id]).filter(intensity);
    const value = values.length >= 2 ? values.reduce((a, b) => a + b, 0) / values.length : null;
    let letter = '?';
    if (value !== null) {
      if (value > 50) letter = axis.high.letter;
      if (value < 50) letter = axis.low.letter;
      if (value === 50 && [axis.low.letter, axis.high.letter].includes(ties[axis.id])) letter = ties[axis.id];
    }
    return { id: axis.id, layer: axis.layer, name: axis.cn, value, letter,
      label: letter === axis.high.letter ? axis.high.meaning : letter === axis.low.letter ? axis.low.meaning : '待定' };
  });
  const code = layer => axes.filter(a => a.layer === layer).map(a => a.letter).join('');
  const classCode = code('判断');
  const resourceCode = code('资源');
  return { axes, classCode, resourceCode, fullCode: resourceCode + '-' + classCode,
    type: bank.classes.find(t => t.code === classCode) };
}

export function record(body) {
  if (!body || body.version !== version || body.consent !== true ||
      typeof body.id !== 'string' || !/^[a-f0-9]{32}$/.test(body.id) ||
      !['online', 'installation'].includes(body.channel) ||
      !scenes.some(s => s.id === body.scene) ||
      !intensity(body.pre?.rating) || !choice(body.pre?.decision) ||
      !intensity(body.post?.rating) || !choice(body.post?.decision) ||
      !Number.isInteger(body.voice) || !voices[body.voice] ||
      typeof body.comment !== 'string' || body.comment.length > 600) return null;
  const item = {
    id: body.id, version, bankVersion: bank.version, consent: true, channel: body.channel, scene: body.scene,
    assignment: body.channel === 'online' ? 'random' : 'self-selected',
    pre: { rating: body.pre.rating, decision: body.pre.decision },
    post: { rating: body.post.rating, decision: body.post.decision },
    voice: body.voice, comment: body.comment.trim(),
  };
  if (body.channel === 'installation') return item;
  if (!body.answers || !body.ties) return null;
  item.answers = {};
  item.ties = {};
  for (const q of questions) {
    const value = body.answers[q.id];
    if (value !== null && (!intensity(value) || (q.layer === '判断' && value % 25 !== 0))) return null;
    item.answers[q.id] = value;
  }
  const scoring = score(item.answers, {});
  for (const a of scoring.axes.filter(a => a.value === 50)) {
    const axis = bank.axes.find(m => m.id === a.id);
    const answer = body.ties[a.id];
    if (![axis.low.letter, axis.high.letter, null].includes(answer)) return null;
    item.ties[a.id] = answer;
  }
  const result = score(item.answers, item.ties);
  item.classCode = result.classCode;
  item.resourceCode = result.resourceCode;
  item.fullCode = result.fullCode;
  item.scores = Object.fromEntries(result.axes.map(a => [a.id, a.value]));
  return item;
}
