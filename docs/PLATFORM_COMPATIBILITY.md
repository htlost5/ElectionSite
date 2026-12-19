# プラットフォーム互換性・無料枠

確認日: 2026-12-20。以下は公式公開ドキュメントの記載であり、実際のアカウント上でのインポート／編集／公開結果と区別しています。

## 現在の構成

3ページの静的HTML、共通CSS、最小限のJS、ローカル画像です。React SPA、ビルド時ライブラリ、外部フォーム、追跡スクリプトはありません。`npm run build` は同一サイトを `dist/xodia/` と `dist/pagehub/` に作ります。

| 項目 | Xodia | PageHub |
|---|---|---|
| 公式ソース | [GitHub/ZIP import](https://docs.xodia.ai/import/github-and-zip)、[MCP](https://docs.xodia.ai/reference/mcp)、[料金・制限](https://docs.xodia.ai/billing/plans) | [MCP](https://pagehub.dev/developers/mcp)、[料金](https://pagehub.dev/pricing)、[Free公開ガイド](https://pagehub.dev/guides/publish-your-website) |
| 静的HTMLの取込 | 公式に対応。HTMLは「Make it fully editable」でReact/Tailwindへ変換可能。GitHubまたはZIP。ZIPは最大50MB。 | `import_site`を含む公式MCPとHTML/Liquidファイル編集ツールあり。サイトはdraftで編集。CSVでコレクションを取り込める。 |
| ページ数 | Freeは最大50ページを保持・公開。ホーム＋4ページが編集可能。今回の3ページは編集可能範囲内。 | Freeは5ページ。今回の3ページは枠内。 |
| 公開・ドメイン | Freeで1サイトをXodiaの`xodia.site`で公開可能。およそ月1,000 visitsの枠。Freeには小さなXodia badgeあり（ユーザー指示で許容）。 | 公式公開ガイドでFree 1サイトを無料の`pagehub.dev`サブドメインまたは所有ドメインで公開可能と確認。Freeは5ページ、2GB/月、5GB storage等。ブランド表示の有無は料金表で未確認。 |
| 無料枠・保存 | 2 projects、500MB storage、10,000 file changes/day。 | 無制限draft sites、2GB/月 bandwidth、5 pages、50 form submissions/月、5GB storage。 |
| CMS | Freeで2 collections / 100 items/site。 | MCP文書でcollections管理をサポート。公開料金表のFree limitsを超えないこと。 |
| GUI編集 | 公式ドキュメントで全プランのvisual editorを記載。 | 公式サイトでvisual editorをFree含め提供と記載。 |
| GitHub/ZIP/Export | GitHubからのimportと更新取り込みはFree。GitHubへpush、Xodiaサイトのexportは有料プラン要件がある。ZIP importはFree。 | FreeでサイトZIP/HTML export可能と料金表に記載。MCP/visual editorのdraft編集をサポート。 |
| MCP | `https://app.xodia.ai/mcp`、OAuth 2.1 / PKCE、全プラン。 | `https://pagehub.dev/api/mcp`、Streamable HTTP/OAuth、Free含む全プラン。 |
| ブランド | Free hostingに小さなbadge。ユーザーは公式ブランド表示を許容。 | FreeのPowered by/brand display有無は公開料金表だけでは未確認。表示されてもユーザー指示上許容。 |
| 画像・フォント・JS | サイトのHTML/CSS/JSとassetsをインポート。実行保持は個別検証が必要。外部フォント依存なし。 | HTML/Liquid/CSS/JSファイル操作がMCPで提供される。公開時の実行・相対パスは個別検証が必要。外部依存なし。 |
| サービス上の状態 | この作業では未インポート。 | この作業では未インポート。 |

## 実機試験の状態

- ローカルにXodiaまたはPageHubのMCP接続は登録されていませんでした（`o2ctl mcp list` の結果: No MCP servers）。OAuth接続は完了していません。
- したがって、実際のプロジェクト作成、import、GUIでの文章変更／画像交換／セクション移動、draft screenshot、コードexport、branding表示、CMS設定は未確認です。
- 公開はユーザーから明示的な公開指示がないため行いません。
- PageHub公式料金ページはFreeの所有ドメイン接続を記載する一方、公式公開ガイドはFreeの`pagehub.dev`サブドメイン1サイト公開を明記しています。無料サブドメインで公開可能です。ただし公開は許可を得ていないため行っていません。Xodiaはxodia.site hostingとsmall badgeをFreeの内容として明記しています。

## 方針

Xodiaは3ページのZIPをFree projectとしてimportし、全ページを編集可能にできる見込みです。PageHubも3/5ページでdraftに取り込み、編集・CMSの検証を行う想定です。実際の利用はOAuthが接続できてから下書き限定で実施し、公開、ドメイン設定、有料プラン移行はしません。

無料上限に触れた場合は無断で削除・アップグレードせず、現状のまま留めて理由を記録します。ブランド表示は無料の標準表示として許容し、削除目的の有料化や回避策を採用しません。
