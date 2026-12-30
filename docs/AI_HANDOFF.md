# AI引き継ぎノート

新しいモデル／担当者がこのプロジェクトを継続するための現状と判断基準です。最優先の作業規則は [`../AGENTS.md`](../AGENTS.md)。個別の仕様は末尾の文書一覧を参照してください。

## 2026-12-30 ローカル再構築の状態

- ユーザー指示により、今回のローカルHTML/CSS/JavaScript改修ではSTUDIO Editor・STUDIO移行・公開操作を使用していません。
- ローカルの `index.html` / `about.html` / `record-2024.html` と `assets/` は白ベースの編集的レイアウトへ再構成しました。公開中のSTUDIOサイトとの同期は未実施で、公開URLの状態は今回確認していません。
- 元サイトの運営者メッセージは `about.html` に原文で収録。元サイトに掲載された告知ポスターとロゴを使用し、児童の写真は再配信していません。
- 元サイトの動画は字幕・文字起こしがないため、5点の注意事項を元サイト本文から記録し、動画は外部リンクのままです。
- `docs/CONTENT_INVENTORY.md`、`docs/PAGE_STRUCTURE.md`、`docs/DESIGN_SYSTEM.md` が今回のローカル仕様です。
- 直前のSTUDIO状態メモには、お知らせCMSの表示確認用テスト項目が公開中とあります。今回STUDIOを操作していないため、その項目の現在状態は未確認・未変更です。ローカルHTMLのお知らせは0件の空状態です。

## 目的

「ふじさわこども選挙」の公開情報を元に、こどもたちが政治・選挙・藤沢のまちを自分ゴトとして考える活動を伝える静的サイトです。特定候補者・政党の選挙運動ではありません。公開情報の原典は <https://kodomo-senkyo-fujisawa.localinfo.jp/>。

## 現在の成果物

- GitHub正本: <https://github.com/htlost5/ElectionSite> の `main` branch。変更前に最新のHEADと未回収のplatform差分を確認。
- 共通ソース: `index.html`、`about.html`、`record-2024.html`、`assets/styles.css`、`assets/site.js`。
- 生成: `npm run build` → `dist/xodia/`、`dist/pagehub/`。ホストが決まっていない状態では誤ったcanonical／OG URL／sitemapを作らない。
- コンテンツ一覧: [`CONTENT_INVENTORY.md`](CONTENT_INVENTORY.md)。要件・ページ構造: [`SITE_ARCHITECTURE.md`](SITE_ARCHITECTURE.md)、[`PAGE_STRUCTURE.md`](PAGE_STRUCTURE.md)。
- 基準: [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)。更新データ: [`CMS_SCHEMA.md`](CMS_SCHEMA.md)。プラットフォーム差分: [`PLATFORM_COMPATIBILITY.md`](PLATFORM_COMPATIBILITY.md)。
- 人向け運用: [`HUMAN_EDITOR_GUIDE.md`](HUMAN_EDITOR_GUIDE.md) と Xodia／PageHub別ガイド。デプロイとQA: [`DEPLOYMENT_GUIDE.md`](DEPLOYMENT_GUIDE.md)、[`QA_REPORT.md`](QA_REPORT.md)。

## 内容の維持

- Homeは「こどもの声から、藤沢の未来をともに考える」。次回は「2028年予定」とだけ書き、日程・募集・会場は推測しない。
- 2024-02-18のイベント、会場投票／オンライン投票結果、104枚のメッセージ、ワークショップ、協力先、メディア名を過去の中立記録として保持。
- こども委員の応募年齢には元ページ内の差がある。アーカイブでは両記述を説明し、募集終了と明記。
- 茅ヶ崎の受賞歴と藤沢での活動を混同しない。選挙運動の注意点は2024年の案内で、現行法律助言ではない。
- 元サイトのブログ3カテゴリは全て記事0件。CMS／HOMEの初期ニュース行も0件。架空のニュースやイベントを追加しない。
- 児童の写真は同意・プライバシーの観点から移行していない。ロゴ、告知画像、OGP用の高解像度ロゴのみ使用。

## 直前のSTUDIOデザインと実装（2026-12-30時点）

- 紙のようなアイボリー背景に、ロゴ由来の青・赤・黄。日本語OSフォント、単純で読みやすい構成。ページごとに役割を分け、過剰なカード化・アニメーション・依存を避ける。
- 3つのHTMLページは独立して開ける。JSはモバイルナビのみ。画像は本文alt付き、装飾ロゴは空alt。
- Responsive checks: desktop、tablet、390px、320px。menuはEnter/Spaceで開き、Escapeで閉じる。
- SEOは各ページ固有のtitle/description/OG情報と構造化データ。canonical/sitemapのhostは `PUBLIC_SITE_URL` を設定した時だけ。
- 画像 `assets/images/og-brand.png` は元サイトの800×800ロゴ。XodiaのページOG imageはGitHub Rawの同じassetを参照。PageHubのページ個別共有画像（`seo.ogImage`）はPro限定のため、Freeでは設定せず3ページともクリア済み。

## Xodia

- 新規project `83553610-c364-4667-aa09-e8ed54621d44`。Studio preview: <https://app.xodia.ai/projects/83553610-c364-4667-aa09-e8ed54621d44/branch/main/preview>。
- Free HTML Vite project、3 pages、未公開。既存projectは変更していない。
- Xodia GitHub installation未接続のため、`import_site`は失敗。MCPでファイル展開し、ページ画像はGitHub Raw URLから読む。Xodia copyはGitHubと自動同期されない。
- HTML ViteにはCMS list kitなし。ニュースはCanvasで編集可能な空section。未使用のCMS collectionは作っていない。
- `run_check` build/design/links、3 routes layout checks、desktop/mobile screenshotsは成功。ログ／console errorなし。
- Editor Canvasの実操作は未確認。managed browserでStudioを開くとログイン画面になる。プレビューと実Editorを混同しない。

## PageHub

- Site `v91im9r5bd7hj84i63ht6`、slug `fujisawa-kodomo-election`、Preview: <https://woven-garden.preview.pagehub.dev/>。draftのままで未公開。
- 3 pages、4 media。既存のユーザーsiteは変更していない。
- Freeの唯一のcollection（25 rows）を「お知らせ」に使用。HOME Liquid listは日付・タイトル・概要・任意本文／画像を表示し、0件の空状態を出す。QA用の一時rowは削除済み。
- SEOとAccessibility auditは3ページとも100/100。CMSの表示、空状態、preview desktop/mobile、ナビのEscape操作、横overflowなし、browser errorsなしを確認。PageHub static accessibility auditは動作時の完全なWCAG評価ではない。
- GUI Visual editorでの実操作は未確認。MCPでのHTML/CMS変更とpreviewを検証した段階。

## 料金・公開・同期の安全

- Xodia Free: 2 projects、ホーム＋4編集可能ページ、2 CMS collections/100 items、500MB、xodia.site hosting（月およそ1,000 visits）、公式badge。
- PageHub Free: 1 published site、無料`<name>.pagehub.dev`、5 pages、1 collection/25 rows、2GB/月、5GB、50 form messages/月、15 history versions、10 `screenshot_site`/日、Made with PageHub badge。
- どちらも料金変更・有料ドメイン購入なし。PageHubの名前slugを設定したがlive domainは未公開。公開時のbadge/広告表示は未確認。
- Xodia/PageHub側とGitHubの間に自動同期はない。GUI編集はexportし、差分比較・レビュー後にGitHubへ回収する。GitHubを一方的にplatformへpushしない。
- **`Publish`／`Go live`はユーザーの明示許可が必要。** 現在は両方draft。
- Editor GUI検証を完了するには、ユーザーの認証済みbrowser sessionが必要。認証情報を尋ねたり、トークンを保存したりしない。

## 次の担当者が行う確認

1. `git pull`後に `npm run check && npm run build`。
2. Xodia/PHに既存GUI編集が追加されていないか確認。platform copyのdiffを先に取る。
3. GUI編集を検証する場合はユーザーがサインイン済みのEditorを開けるsessionを使い、文章・画像・sectionを一時変更して元へ戻す。公開はしない。
4. 2028年情報は主催者が確定した内容だけ更新し、inventory・CMS・SEO・QAも同時に更新。
