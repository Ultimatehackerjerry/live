import hireA from './hire-a-hacker-a.js';
import hireB from './hire-a-hacker-b.js';
import cryptoA from './crypto-investigations-a.js';
import cryptoB from './crypto-investigations-b.js';
import assetA from './asset-tracing-a.js';
import assetB from './asset-tracing-b.js';
import piA from './private-investigator-a.js';
import piB from './private-investigator-b.js';
import newsA from './news-a.js';
import newsB from './news-b.js';

// Original long-form copy for every guide, keyed by collection and guide slug.
const files = {
  'hire-a-hacker': [hireA, hireB],
  'crypto-investigations': [cryptoA, cryptoB],
  'asset-tracing': [assetA, assetB],
  'private-investigator': [piA, piB],
  news: [newsA, newsB],
};

const slugify = (text) => text.toLowerCase().replace(/[^a-z\d]+/g, '-').replace(/^-|-$/g, '');
export const guideContent = new Map(Object.entries(files).map(([group, lists]) => [group, new Map(lists.flat().map((entry) => [slugify(entry.a), entry]))]));
