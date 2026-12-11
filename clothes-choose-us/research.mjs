import { pct } from './model.mjs';

const findings = [
  { id: 'Q6', title: '谁的意见会被采纳？', question: '过去一年，关于“别人向你征求穿衣意见”，以下哪项最符合你的经历？',
    values: [['建议曾改变别人的原选择',57],['被问过，对方保留原选择',51],['被问过，不清楚结果',64],['未被征求过意见',66],['记不清',21]],
    insight: '57 人经历过建议被采纳，66 人勾选未被征求过意见。被征询、被采纳，是两种不同的影响力。' },
  { id: 'Q7', title: '穿衣会带来什么待遇？', question: '过去一年，你因为自己的穿着收到过哪些反馈或待遇？',
    values: [['被称赞好看或会搭配',98],['被主动认识或邀请',60],['被猜测经济条件、身份或性格',50],['被提醒是否适合场合',45],['被开玩笑，感到不舒服',31],['感到被冷落',20]],
    insight: '有人因穿着获得接触机会，也有人因穿着遭遇身份猜测、取笑或冷落。' },
  { id: 'Q9', title: '目光怎样改变下一次选择？', question: '过去一年，考虑到别人可能会怎样评价你的穿着，你做过哪些事？',
    values: [['仍按自己的喜好穿',86],['得到鼓励后尝试穿出门',62],['回避谈价格、品牌或渠道',55],['换掉原本想穿的衣服',50],['主动征询穿着意见',45],['为聚会或融入圈子额外买衣',41],['避开合照、发照片或活动',30]],
    insight: '预期评价可能带来坚持、尝试、换衣，也可能改变谁愿意露面。' },
];

export function researchPage() {
  const cards = findings.map(f => `<article class="card">
    <header><span class="mono label">${f.id}</span><h2>${f.title}</h2><p class="label">${f.question}</p></header>
    <ul class="bars">${f.values.map(([label, n]) => `<li><span class="bar-label"><span>${label}</span><strong>${pct(n)}</strong></span>
      <span class="bar" title="${n} 人，${pct(n)}" aria-hidden="true"><i style="width:${pct(n)}"></i></span></li>`).join('')}</ul>
    <p>${f.insight}</p></article>`).join('');
  return `<section class="research"><div class="wrap">
    <p class="kicker">调研页 02 · 日常穿着与人际交往</p>
    <h1>谁有权评价，<br>谁因此改变？</h1>
    <p class="lead">同一套穿着标准，会让一些人的意见被采纳，也会影响另一些人被怎样对待、下次怎样穿。三道题分别观察意见影响力、受到的待遇与个体行动。</p>
    <div class="grid cards">${cards}</div>
    <p class="research-note">数据来自《日常穿着与人际交往调查》207 份原始答卷。均为多选题，图中展示重点选项，以 207 为各项分母，选项可重叠。结果描述受访者自报经历，可用于提出后续场景问题。</p>
    <div class="research-band"><header><p class="kicker">从问卷到橱窗</p><h2>当你说一个人“配不上这件衣服”，你在维护谁的标准？</h2></header>
    <div><p>下一轮让参与者面对同一件外套，在条件揭晓前后各作一次选择。第 10 题中，陌生人见面、上课／上班／面试、可能公开照片三项分别有 76、71、61 人勾选，为三个场景提供了依据。线上试测将保留完整双层画像，用于从 32 个大类里提名六个，并继续比较同类中的 16 种资源组合。</p>
    <div class="actions print-hide"><a class="action" href="#installation">进入橱窗场景</a><a class="action" href="#online">参加线上试测</a></div></div></div>
  </div></section>`;
}
