# Xodia 編集ガイド

**状態:** アカウント未接続。以下は2026-12-20に確認したXodia公式ドキュメントに沿った手順案で、実アカウント画面のスクリーンショットや操作検証ではありません。

## 取り込みの想定

1. `npm run build` で `dist/xodia/` を生成。
2. Xodiaの「New project」からZIPをアップロードし、`dist/xodia/` 内のHTMLファイルと `assets/` がZIPのルート階層に来るように圧縮して選択。ZIPは50MB以内。
3. HTMLサイトをGUIで編集する場合は「Make it fully editable」を選択。HTMLはReact/Tailwindへの変換対象となるため、import後に表示とリンクを確認。
4. Freeはホーム＋4ページを編集可能。今回の3ページは枠内。Freeは2 projectsを上限とする。
5. importをdraftのまま保持。公開・domain設定をしない。

## 文章・画像・ページの編集

1. Xodiaのプロジェクトを開き、Pagesから「ホーム」「活動について」「2024年の記録」を選ぶ。
2. Canvasで文章を選び、inline text editingで更新。長い文章は該当セクションを選択して編集。
3. 画像を差し替え、altテキストを更新。2024年の画像は歴史記録であり、新しいイベント告知として使わない。
4. 追加ページはPagesで新規作成し、ナビゲーションにもリンクを追加。
5. CSSはデザインシステムの変数を優先。共有部分の変更は全ページへの影響を確認。

## CMS・保存・復元

- 公式Free枠は2 collections、100 items/site。ニュース記事が必要になった場合のみ「お知らせ」collectionを追加し、`docs/CMS_SCHEMA.md`のフィールドを使う。
- Xodia CMSはContent tabで編集。CMS itemを作成・更新後に対象ページをpreview。
- Changes are saved as drafts. Activity / restore pointsで変更を確認し、復元前にはdraftの状態を記録。
- FreeはGitHubからのimport/更新受け取りに対応する一方、Xodiaから自身のGitHubへpushする機能は有料プラン要件。ローカル／GitHubを正本として変更を回収する運用は可能だが、無料枠では自動pushと誤解しない。

## 公開

Freeではxodia.siteのホスティングが提供されますが、ユーザーの明示的許可なしに公開しません。Xodia Freeには小さなサービスbadge、月およそ1,000 visitsの枠があります。プラン上限を超える場合、追加料金なしで継続できるか確認してから判断してください。

公式資料: [GitHub/ZIP import](https://docs.xodia.ai/import/github-and-zip)、[Free/plan limits](https://docs.xodia.ai/billing/plans)、[MCP reference](https://docs.xodia.ai/reference/mcp)。
