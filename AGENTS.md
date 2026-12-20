# エージェント向けプロジェクト規則

この指示はリポジトリ全体に適用します。変更前に [`docs/AI_HANDOFF.md`](docs/AI_HANDOFF.md) を読み、作業対象に応じて下記の専門文書を参照してください。

## 最初に読む文書

1. [`docs/AI_HANDOFF.md`](docs/AI_HANDOFF.md) — 現在の実装、サービス状態、既知の制約
2. [`docs/CONTENT_INVENTORY.md`](docs/CONTENT_INVENTORY.md) — 元サイトから移行した事実・未取得情報
3. [`docs/SITE_ARCHITECTURE.md`](docs/SITE_ARCHITECTURE.md) と [`docs/PAGE_STRUCTURE.md`](docs/PAGE_STRUCTURE.md) — ページ責務、移植方針
4. [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) — 色、文字、余白、アクセシビリティ
5. [`docs/CMS_SCHEMA.md`](docs/CMS_SCHEMA.md) と [`docs/PLATFORM_COMPATIBILITY.md`](docs/PLATFORM_COMPATIBILITY.md) — CMS／Free枠／差分
6. [`docs/HUMAN_EDITOR_GUIDE.md`](docs/HUMAN_EDITOR_GUIDE.md) とサービス別ガイド — 人の編集と制約
7. [`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md)、[`docs/QA_REPORT.md`](docs/QA_REPORT.md) — 配布・確認状況

## 目的・編集判断

- このサイトの目的は、こどもが政治・選挙・地域社会を自分の暮らしに結びつけて考える機会を伝えること。特定候補者・政党を支持する広告や投票誘導に変えない。
- 迷った時は、複雑化・新規依存より、読みやすいHTML、意味の明確な文章、既存デザインシステムを優先する。要件や資料で決められることをユーザーに聞き返さない。
- 現行サイトのUI・情報順序を無条件に踏襲しない一方、確認済みの情報資産は落とさない。
- 公開・ドメイン設定、有料プラン変更、購入、既存サイトの削除・上書きは行わない。公開はユーザーの明示許可がある時だけ。

## 事実・児童の安全

- 文章・日付・結果・連絡先・画像の根拠は `docs/CONTENT_INVENTORY.md`。未取得情報を推測しない。
- 次回のこども選挙は「2028年予定」とだけ表記。正式日、募集期間、会場、応募条件、申込先は未公表。
- 2024年の活動は終了済みアーカイブとして示す。募集を現行のように見せない。
- 元サイトの年齢条件に差があるため、記録では両方を注記する。茅ヶ崎での受賞歴を藤沢の実績にしない。
- 候補者別投票結果は中立な歴史記録として扱い、順位・数値・文脈を改変しない。
- 選挙運動の注意は2024年主催者案内の要約。現行の法律助言として書き換えない。
- 児童の写真は再配信しない。画像を追加する場合は権利・同意・顔の特定可能性を確認し、意味のある日本語altを付ける。
- 架空のお知らせ・記事・テストデータを残さない。現在のPageHub News collectionは0件。

## デザイン・UXの不変条件

- 基準は [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md)。アイボリーの紙面に青・赤・黄のアクセント。色は共通CSS変数を再利用し、白文字は十分暗い面にだけ置く。
- 日本語の自然な改行、読みやすい行長、余白、見出しの階層を維持する。すべてをカード化しない。
- PC、タブレット、320px以上のスマートフォンで別々に確認。横スクロールを起こさない。
- 意味的なHTML、1ページ1つのH1、順序正しい見出し、キーボード操作、可視focus、タップしやすい領域、画像altを維持する。動きは必要最小限で `prefers-reduced-motion` に対応。
- ヘッダー、フッター、ナビ、スキップリンク、ページ間リンクをページ間で揃える。

## 技術・コンテンツ構造

- 正本はGitHub `main`。共通ページは `index.html`、`about.html`、`record-2024.html`。共通スタイル／動作は `assets/styles.css` と `assets/site.js`。
- 3ページの静的HTMLを維持。React SPA、server、tracking、外部font、依存ライブラリを追加しない。JavaScriptはモバイルナビ以外を必要とする明確な理由がある時だけ。
- HOMEのNewsは初期0件。PageHubはLiquid listとFree 1 collection「お知らせ」で表示する。Xodiaの現行HTML Vite projectにはCMS list kitがないため、孤立したXodia collectionを作らず、ページの空状態をVisual editorで編集する。
- XodiaはGitHub自動同期されない。画像は公開GitHub Rawを参照するので、リポジトリ名・公開状態・パスを変える前にplatform copyを確認。PageHubは画像を自分のmediaへコピー済み。
- `npm run build` は `dist/xodia/` と `dist/pagehub/` を生成。`PUBLIC_SITE_URL` がHTTPSで確定するまでcanonical、OG URL／画像、sitemapを誤ったhostで生成しない。
- PageHubのHTML/Liquidを編集する前にsite IDを確認し、`get_style_reference({ topic: "liquid" })` と対象ファイルを読む。既存の `data-edit-*` を削除しない。Free枠は1 collection／25 rows、5 pages。**ページ個別の共有画像（`seo.ogImage`、Share picture per page）はPro限定。PageHub Freeでは設定・再追加しない。**

## 変更・検証・公開

- 変更前にGitHubとプラットフォーム側の差分を比較する。プラットフォームcopyをGitHubで無条件上書きしない。
- コンテンツ／デザイン変更では、必要な文書（inventory、page structure、design、CMS、compatibility、QA）も同じ変更で更新する。
- 最低限 `npm run check` と `npm run build`。見た目変更は1440pxと390px、および320pxの実ブラウザ確認。Xodiaは `run_check` build/design/linksと各routeのlayout、PageHubはSEO・accessibility auditとpreviewを確認。
- PageHub Freeの`screenshot_site`は10回/日。必要な画面だけ撮り、上限後はbrowser previewで確認する。
- Xodia/PageHubは現在draft。`Publish`／`Go live`、独自ドメイン、課金、ユーザー作成の既存サイト変更は明示許可なしに実行しない。
- 変更した箇所を実測・確認した範囲だけ報告する。未検証のCanvas操作を「検証済み」と書かない。
