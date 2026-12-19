# Xodia 編集ガイド

**状態:** MCP OAuth接続済み。Xodia FreeのHTML Vite projectを新規作成し、既存projectは変更していません。プロジェクトは未公開です。managed browserのCanvasはサインイン画面に遷移したため、GUI編集操作は未検証です。`run_check`、preview screenshot、layout/link/build checksは実施済み。

Xodia Studio (sign-in required): <https://app.xodia.ai/projects/83553610-c364-4667-aa09-e8ed54621d44/branch/main/preview>

![Xodia desktop site preview](images/xodia-home-desktop.jpg)

![Xodia mobile site preview](images/xodia-home-mobile.jpg)

## 作成済みプロジェクト

- Project: `83553610-c364-4667-aa09-e8ed54621d44`。`htmlSite: true`、3ページ（`/`, `/about`, `/record-2024`）。Freeのホーム＋4 static pages上限内。
- GitHub importを試しましたが、Xodia workspaceにGitHub installationがなく失敗。GitHub App連携を要求せず、Free HTML Vite projectへMCPからコードを展開しました。
- HTML/CSS/JavaScriptはGUIで選択・編集できる構成。元画像はGitHub Raw URLから読み込み、正本は `assets/images/` のままです。画像を差し替える時はXodia Assetsにアップロードした画像を選び直し、altも更新してください。
- このprojectはGitHubと自動同期されていません。FreeのXodiaはpushに対応しないため、GUI変更後はローカル／GitHubとの差分を比較し、必要な変更を回収します。

## 文章・画像・ページの編集

1. Xodiaのプロジェクトを開き、Pagesから「ホーム」「活動について」「2024年の記録」を選ぶ。
2. Canvasで文章を選び、inline text editingで更新。長い文章は該当セクションを選択して編集。
3. 画像を差し替え、altテキストを更新。2024年の画像は歴史記録であり、新しいイベント告知として使わない。
4. 追加ページはPagesで新規作成し、ナビゲーションにもリンクを追加。
5. CSSはデザインシステムの変数を優先。共有部分の変更は全ページへの影響を確認。

## CMS・保存・復元

- Freeは2 collections / 100 items/projectまでですが、今回のHTML Vite templateにはCMS list kitがありません。表示されないCMS collectionは作成せず、HOMEの空のお知らせsectionはCanvasで直接編集する構成にしています。
- お知らせをCMSのContent tabで管理・表示するにはReact Router / CMS kitのsite adapterが必要です。現行のHTML Vite版には実装していません。
- Changes are saved as drafts. Activity / restore pointsで変更を確認し、復元前にはdraftの状態を記録。
- FreeはGitHubからのimport/更新受け取りに対応する一方、Xodiaから自身のGitHubへpushする機能は有料プラン要件。ローカル／GitHubを正本として変更を回収する運用は可能だが、無料枠では自動pushと誤解しない。

## 公開

Freeではxodia.siteのホスティングが提供されますが、ユーザーの明示的許可なしに公開しません。Xodia Freeには小さなサービスbadge、月およそ1,000 visitsの枠があります。プラン上限を超える場合、追加料金なしで継続できるか確認してから判断してください。

公式資料: [GitHub/ZIP import](https://docs.xodia.ai/import/github-and-zip)、[Free/plan limits](https://docs.xodia.ai/billing/plans)、[MCP reference](https://docs.xodia.ai/reference/mcp)。
