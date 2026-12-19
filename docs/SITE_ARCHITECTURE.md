# サイトアーキテクチャ

## 方針

- 素のHTMLを使う静的なマルチページサイト。React SPAやサーバー機能は導入しません。
- XodiaとPageHubの双方でページが直接開けるよう、各ページを個別HTMLとして実装します。
- JavaScript依存はモバイルナビゲーションのみ。本文・リンク・コンテンツはJavaScriptなしでも読めます。
- HTMLに意味のある見出し・ランドマーク・データ表を使用し、GUIエディターで編集しやすい独立したセクションを維持します。
- 共通スタイルは `assets/styles.css`、最小限の機能は `assets/site.js` に分離します。ローカルビルドに依存ライブラリはありません。

## ページ構成

| Path | 役割 | 主な内容 |
|---|---|---|
| `/` (`index.html`) | 活動の入口 | 目的、2028年開催予定、学びの流れ、2024年の概要、問い合わせ |
| `/about.html` | 活動の理解 | 目的、ミッション、藤沢での成り立ち、受賞表記の区別、問い合わせ |
| `/record-2024.html` | 過去活動の記録 | ワークショップ、こども委員、投票結果、運営協力、当時の注意事項 |

記事が存在しない3つのカテゴリは新サイトのページにしません。2024年の案内は終了済みの活動記録として明確に分け、現在の募集と誤解されるボタンを置きません。

## データとコンテンツ

- 現在掲載する情報はHTMLに直接記述し、情報の意味を読める形でGitHub管理します。
- HOMEに「お知らせ」セクションを用意し、元サイトに記事がないため空状態を表示します。PageHubはCMSコレクション「お知らせ」から表示し、Xodia HTML版ではGUIで編集可能な空状態を残します。
- 2028年の開催情報が確定した場合はPageHub CMSに追加します。2024年のイベント記録と「知る／考える／参加する」の固定コンテンツは通常ページのままです。
- ローカルとPageHubは画像を同梱／メディア化。Xodia版はGitHub Rawから画像を読み込み、素材の正本は `assets/images/` のままです。

## SEO URL

ホスト名が未確定のため、誤ったcanonicalを出力しません。`npm run build` は `PUBLIC_SITE_URL` がHTTPSで指定された場合だけ、各ページのcanonical／OG URL、共通の `assets/images/og-brand.png` を使うOG画像、`sitemap.xml` を生成します。robots.txtは常に生成し、サイトURLが既知の場合はsitemapのURLを記載します。

## 配布

`npm run build` は同じ静的成果物を `dist/xodia/` と `dist/pagehub/` に出力します。PageHubはZIP import、XodiaはFree workspaceのHTML Vite projectへMCPでファイル展開しました。XodiaのGitHub App連携は未接続のため、XodiaコピーはGitHubの自動同期対象ではありません。どちらもdraftのまま、公開していません。
