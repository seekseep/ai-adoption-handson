import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import handsonKit from 'handson-kit';

const repoUrl = 'https://github.com/seekseep/ai-adoption-handson';

export default defineConfig({
  site: 'https://seekseep.github.io',
  base: '/ai-adoption-handson',
  trailingSlash: 'always',
  integrations: [
    starlight({
      plugins: [
        handsonKit({
          repo: repoUrl,
          // 章ごとに別のアプリを作る
          zipRoot: { '02-seating-chart': 'seating-chart', '05-shift-table': 'shift-table' },
          previousAcrossChapters: false,
          // handsondo.dev にも同じ教材があるので、検索エンジンにはそちらを本物と伝える
          canonicalSite: 'https://handsondo.dev',
        }),
      ],
      title: 'AI エージェント業務活用ハンズオン',
      description: 'Codex で座席表とシフト表を作りながら、AI エージェントの使い方と安全な線引きを身につける',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      // 目次は出さず、本文を広く使う
      tableOfContents: false,
      sidebar: [
        { label: 'はじめに', link: '/' },
        {
          // セットアップ用ページ（sections/*.md）。
          label: '準備',
          items: [
            { label: '当日までの準備', link: '/getting-started/' },
            { label: '使う道具', link: '/tools/' },
          ],
        },
        // レクチャーのセクション。sections/<NN-name>/ を足したらここにも足す。
        // Starlight v0.39+ では autogenerate を items 配列に入れる（label と autogenerate を同階層に書けない）。
        { label: '01. 環境構築', items: [{ autogenerate: { directory: '01-setup' } }] },
        { label: '02. 座席表を作る', items: [{ autogenerate: { directory: '02-seating-chart' } }] },
        { label: '03. セキュリティの話', items: [{ autogenerate: { directory: '03-security' } }] },
        { label: '04. データと仕組み', items: [{ autogenerate: { directory: '04-data-and-logic' } }] },
        { label: '05. シフト表を作る', items: [{ autogenerate: { directory: '05-shift-table' } }] },
        { label: '06. 自分の業務に応用する', items: [{ autogenerate: { directory: '06-apply' } }] },
      ],
    }),
  ],
});
