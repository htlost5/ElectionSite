# プラットフォーム互換性・無料枠

確認日: 2026-12-20。以下は公式公開ドキュメントの記載であり、実際のアカウント上でのインポート／編集／公開結果と区別しています。

## 2026-12-30 ローカル再構築との同期状態

- ユーザー指示により、今回のローカルデザイン再構築ではSTUDIO Editor、移行機能、公開操作を使用していません。
- `index.html` / `about.html` / `record-2024.html` と共通CSS・JavaScriptを改修しました。公開中のSTUDIOデザインとは未同期です。
- 直前のhandoffでは「お知らせ」CMSの表示確認用テスト項目が公開中と記録されています。今回その状態を確認・変更していません。ローカルHTMLのお知らせは記事0件です。
- 本書の以下の運用記録は、直前のSTUDIO実装状況を示すものです。今回のローカル実装がSTUDIOで再現・確認済みという意味ではありません。

## 現在の構成

共通原本は3ページの静的HTML、CSS、最小限のJS、ローカル画像です。PageHubはZIP importし、XodiaはGitHub importにGitHub App未接続エラーが出たためFreeのHTML Vite projectをMCPで作成してコードを展開しました。Xodiaのロゴ・告知画像はGitHub Rawを参照し、PageHubは画像を4点コピーしています。`npm run build` は共通の `dist/xodia/` と `dist/pagehub/` を生成します。

| 項目 | Xodia | PageHub |
|---|---|---|
| 公式ソース | [GitHub/ZIP import](https://docs.xodia.ai/import/github-and-zip)、[MCP](https://docs.xodia.ai/reference/mcp)、[料金・制限](https://docs.xodia.ai/billing/plans) | [MCP](https://pagehub.dev/developers/mcp)、[料金](https://pagehub.dev/pricing)、[Free公開ガイド](https://pagehub.dev/guides/publish-your-website) |
| 静的HTMLの取込 | 今回はFreeのHTML Vite projectを作成し、3ページをMCPで展開。`import_site`のGitHub経路はGitHub installation未接続で失敗。 | Free対応のZIP import完了。3ページ・4 mediaを取り込み、17 named sectionsを認識。 |
| ページ数 | Freeは最大50ページを保持・公開。ホーム＋4ページが編集可能。今回の3ページは編集可能範囲内。 | Freeは5ページ。今回の3ページは枠内。 |
| 公開・ドメイン | Freeで1 live siteを`xodia.site`で公開可能。月およそ1,000 visits、Freeの小さなbadgeあり（許容）。未公開。 | Freeは1 published site、無料`<name>.pagehub.dev`、5 pages、2GB/月、5GB storage、50 form messages/月、Made with PageHub badge。site名slugを設定済みだが未公開。 |
| 無料枠・保存 | Freeの2 projects・500MB storage。workspaceには既存1件があり、新規draftが2件目。追加購入やupgradeなし。 | Freeの無制限draft sites、5GB storage、2GB/月、15 history versions、10 screenshots/day。公開枠は1 site。 |
| CMS | Freeで2 collections / 100 items/site。ただし今回のHTML Vite projectはCMS list kitなし。ニュースはGUI編集可能なHTML sectionで管理。 | Freeは1 collection / 25 rows。collection「お知らせ」を実装し、HOMEのLiquid listに接続。0 rowsで空状態。 |
| GUI編集 | 3ページのHTML Vite siteとして作成。automated checksとPC／mobile previewは検証。認証済みブラウザsessionがなく、Canvas上の実編集は未実施。 | 3ページのdraft import、CMS itemの作成・表示確認・削除、preview/auditsを検証。認証済みeditor UIでの文章／画像／layout変更は未実施。 |
| GitHub/ZIP/Export | 今回のworkspaceではGitHub App未接続でimportを利用できず。HTMLをMCPで展開し、画像は公開GitHub Raw URLから読み込み。FreeはXodiaから自分のGitHubへpush不可。 | ZIP import完了、FreeでサイトZIP/HTML exportとCSV collection exportに対応。GitHubへの自動同期は未確認。 |
| MCP | `https://app.xodia.ai/mcp`、OAuth 2.1 / PKCE。接続済み。 | `https://pagehub.dev/api/mcp`、Streamable HTTP/OAuth。接続済み。 |
| ブランド | Freeの`xodia.site`に小さな公式badge。ユーザーは公式ブランド表示を許容。live表示は未確認。 | Freeの`Made with PageHub` badgeをpreviewで確認。ユーザーは公式ブランド表示を許容。 |
| 画像・フォント・JS | CSS/JSをViteに展開。サイト画像とOGP画像はGitHub Raw URLから読み込み（GitHub正本が公開である間は有効）。外部フォント依存なし。 | ZIP importで画像をmediaにコピー。PageHubのページ個別共有画像（`seo.ogImage`）はPro限定のため、Freeの3ページとも未設定（クリア済み）。独立したPageHub assetsを使用。外部フォント依存なし。 |
| サービス上の状態 | project `83553610-c364-4667-aa09-e8ed54621d44`、3 pages、branch `main`、未公開。既存projectは変更なし。 | site `v91im9r5bd7hj84i63ht6`、slug `fujisawa-kodomo-election`、draft、3 pages、News collection 0 rows、未公開。既存siteは変更なし。 |

## 実機試験の状態

- OAuthでXodiaとPageHub MCPへ接続し、新しいdraftだけを作成。既存のXodia projectとPageHub siteは変更していません。
- Xodia `run_check`: build pass、design問題なし、43 links no problems、3 routes layout no overflow。6 screenshots（desktop/mobile各3 page）、console errorなし。GUI操作そのものは未試験。XodiaのStudio linkは下記guideに記録。
- PageHub: 3ページ/4画像をZIP import。SEO・Accessibility auditsは各3ページ100/100。CMSの一時QA行を作成して表示確認後に削除し、News collectionは0 rows。Browser preview 1440/390、menu open/ESC、no horizontal overflow、console errorなし。
- PageHub実機Editorで「A share picture for each page goes live with Pro.」警告を確認。Free対応のため3ページすべての`seo.ogImage`をクリアし、preview HTMLに`og:image`／`twitter:image`が出ないことを確認。クリア後も3ページのSEO auditはpass。
- PageHub Freeのhelp referenceは1 published site、1 collection/25 rows、5 pages、1 free `<name>.pagehub.dev`、2GB/月、5GB storage、15 history versions、Made with PageHub badgeと明記。1 collectionを「お知らせ」に使用。
- 公開／live URL／広告表示の本番確認はユーザーから明示許可がないため未実施。Preview上のPageHub公式badgeは確認済みで、許容対象。

## 方針

XodiaはFree HTML Vite projectを新規作成し、PageHubは同じHTMLサイトをZIP importしました。PageHubのNews collectionはFreeの唯一のcollection枠で0 rowsです。XodiaはHTML ViteにCMS list kitがないため、投稿を反映するCMSを作っていません。両方ともdraftのままで、本番公開・有料化・独自ドメイン購入はしていません。公式Free badgeは許容し、削除や回避を行いません。
