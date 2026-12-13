import assert from 'node:assert/strict';
import test from 'node:test';

import { DEFAULT_CONFIG } from '../src/config/defaults.ts';
import { DEFAULT_SECTION_ORDER, resolveAnniversaries, resolveLetters, resolveTimers } from '../src/config/resolvers.ts';

test('默认配置使用友情模型字段', () => {
  assert.equal(typeof DEFAULT_CONFIG.nameA, 'string');
  assert.equal(typeof DEFAULT_CONFIG.nameB, 'string');
  assert.match(DEFAULT_CONFIG.meetDate, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(DEFAULT_CONFIG.friendDate, /^\d{4}-\d{2}-\d{2}$/);

  // 旧的情侣字段不应再存在
  for (const legacyKey of ['boy', 'girl', 'loveDate', 'marriageDate']) {
    assert.ok(!(legacyKey in DEFAULT_CONFIG), `不应保留旧字段 ${legacyKey}`);
  }
});

test('默认文案围绕友情与水域主题', () => {
  const corpus = [
    DEFAULT_CONFIG.seoDescription,
    DEFAULT_CONFIG.welcomeMessage,
    DEFAULT_CONFIG.secretMessage,
    ...DEFAULT_CONFIG.quotes,
    ...DEFAULT_CONFIG.milestones.map((item) => `${item.label}${item.story ?? ''}`),
  ].join('\n');

  for (const forbidden of ['相恋', '结婚', '婚礼', '蜜月', '情侣', '恋爱']) {
    assert.ok(!corpus.includes(forbidden), `默认文案不应出现「${forbidden}」`);
  }
  assert.ok(DEFAULT_CONFIG.quotes.some((quote) => quote.includes('知己') || quote.includes('水')));
  assert.ok(DEFAULT_CONFIG.milestones.length >= 3);
});

test('计时器回退为相识与结伴两项', () => {
  const timers = resolveTimers({ ...DEFAULT_CONFIG, timers: [] });
  assert.deepEqual(
    timers.map((item) => item.label),
    ['相识时光', '结伴时光'],
  );
});

test('纪念日回退为相识与结伴两项', () => {
  const anniversaries = resolveAnniversaries({
    ...DEFAULT_CONFIG,
    anniversaries: [],
    includeDefaultAnniversaries: undefined,
  });
  assert.deepEqual(
    anniversaries.map((item) => item.label),
    ['相识纪念日', '结伴纪念日'],
  );
  assert.equal(anniversaries[0]?.date, DEFAULT_CONFIG.meetDate);
  assert.equal(anniversaries[1]?.date, DEFAULT_CONFIG.friendDate);
});

test('默认信件包含图片、正文与朗读音频', () => {
  const letters = DEFAULT_CONFIG.letters ?? [];
  assert.ok(letters.length >= 2);

  const [first] = letters;
  assert.ok(first?.title);
  assert.ok((first?.text ?? '').length > 0);
  assert.ok((first?.images ?? []).length > 0);
  assert.match(first?.images?.[0]?.src ?? '', /^\/letters\//);
  assert.match(first?.audio?.src ?? '', /\.(mp3|m4a|ogg)$/);
});

test('resolveLetters 过滤空条目、去重并归一到新结构', () => {
  const resolved = resolveLetters({
    letters: [
      { title: 'A', text: '第一封' },
      { title: 'A', text: '重复标题和日期' },
      { title: 'A', date: '2020-01-01', text: '不同日期可以共存' },
      { title: '', text: '没有标题' },
      { title: 'B' },
      { title: 'C', images: [{ src: '/letters/c-1.png', alt: '第一页' }, { src: '/letters/c-1.png' }] },
      { title: 'D', audio: { src: '/letters/d.mp3' } },
    ],
  });

  assert.deepEqual(
    resolved.map((letter) => letter.title),
    ['A', 'A', 'C', 'D'],
  );
  assert.equal(resolved[1]?.date, '2020-01-01');
  assert.equal(resolved[2]?.images?.length, 1, '同 src 的图片应去重');
  assert.equal(resolved[2]?.images?.[0]?.alt, '第一页');
  assert.ok(resolved[3]?.audio?.src);
});

test('信笺区块默认参与排序', () => {
  assert.ok(DEFAULT_SECTION_ORDER.includes('letters'));
  assert.ok(DEFAULT_SECTION_ORDER.indexOf('letters') > DEFAULT_SECTION_ORDER.indexOf('timeline'));
});
