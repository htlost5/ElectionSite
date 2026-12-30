# ふじさわこども選挙

本リポジトリには公開情報をもとにした3ページの静的HTMLソースと素材を収録しています。本番サイトはStudio.Design（Free）で公開中ですが、2026-12-30のローカル再構築はユーザー指示によりSTUDIOへ反映していません。ローカルコードと公開サイトは未同期です。ローカルは白を基調に、確認済みのロゴ・告知ポスターにある青・赤・黄をアクセントとして再設計しました。

## AI・人間の引き継ぎ

- 全てのコード／デザイン変更前に [`AGENTS.md`](AGENTS.md) を読む。
- 現在のサイト構成、プラットフォーム状態、未確認事項は [`docs/AI_HANDOFF.md`](docs/AI_HANDOFF.md) を起点にする。
- 詳細ルールは `docs/DESIGN_SYSTEM.md`、`docs/CONTENT_INVENTORY.md`、`docs/PLATFORM_COMPATIBILITY.md`、編集ガイドに分割。

## ローカル開発

- 依存パッケージなし。Node.js 18以降と npm を使います。
- `npm run check` — HTMLの見出し・言語・description、重複ID、ページ内リンク、ローカルファイル参照、画像altを確認します。
- `npm run build` — `dist/xodia/` と `dist/pagehub/` に同じ静的HTMLサイトを生成します。
- 公開URLが決まっている場合、PowerShellでは `$env:PUBLIC_SITE_URL = 'https://example.invalid'; npm run build` のように設定してください。HTTPS URLからcanonical、OG URL／画像、robots.txt、sitemap.xmlを生成します。公開URLを設定しないビルドでは、誤ったcanonicalやサイトマップを作らずに省略します。

各HTMLページは独立しており、通常のHTML・CSS・JavaScriptだけで構成されています。ブラウザで `index.html` を開くか、ローカルの静的サーバーから確認できます。JavaScriptはモバイルナビゲーションの開閉のみです。

## コンテンツの出典

元サイト: <https://kodomo-senkyo-fujisawa.localinfo.jp/>

全ての公開ページ・掲載情報の一覧は [`docs/CONTENT_INVENTORY.md`](docs/CONTENT_INVENTORY.md) に記録しました。2024年の候補者別投票結果は中立な過去記録として掲載しています。3つのブログカテゴリには公開記事がなかったため、記事を創作していません。将来の開催日・募集条件も推測していません。

## 構成と運用

- `index.html`, `about.html`, `record-2024.html` — 3つの独立したページ
- `assets/styles.css` — 共通デザイントークンとレスポンシブスタイル
- `assets/site.js` — キーボード対応のナビゲーション開閉
- `assets/images/` — 元サイトから取得したロゴ、2024年開催告知画像、OGP用ロゴ画像
- `scripts/` — build/check
- `docs/` — コンテンツ、設計、プラットフォーム互換性、CMS、編集、公開、QA

XodiaはMCPで新しいHTML Vite projectを作成し、PageHubは3ページのZIPをFree draftにimportしました。PageHubにはFreeの「お知らせ」CMS collectionを接続しています。両サイトとも未公開で、有料機能・有料ドメインは使っていません。GitHub `main` が共通コードの正本です。XodiaのGitHub importはworkspaceにGitHub installationがなく利用できず、Xodia copyは自動同期されないため、GUI編集を戻す際は差分を比較します。プレビューと編集ガイドは [`docs/HUMAN_EDITOR_GUIDE.md`](docs/HUMAN_EDITOR_GUIDE.md) にあります。
