# デプロイ・バックアップガイド

## Local build

1. Node.js 18+ をインストール。
2. `npm run check` を実行。
3. 公開ホスト名が決まった場合だけHTTPS URLを設定し、`npm run build` を実行。
   - PowerShell: `$env:PUBLIC_SITE_URL = 'https://your-public-host'; npm run build`
   - Bash: `PUBLIC_SITE_URL=https://your-public-host npm run build`
4. `dist/xodia/` と `dist/pagehub/` が同じ3ページのHTML、CSS、JS、画像を含むことを確認。
5. ホスト名がない場合でもbuildは可能ですが、誤ったcanonical/OG URL/sitemap.xmlを作らず省略します。HTTPS URLを設定すると `assets/images/og-brand.png` を絶対URLのOGP imageに使います。robots.txtは生成します。

## 今回のローカル再構築

2026-12-30、ユーザー指示によりローカルHTML/CSS/JavaScriptだけを再設計しました。STUDIO Editorの確認・編集、STUDIOへの移行、公開更新は実施していません。ローカルソースと公開サイトは未同期であり、このガイドの公開サイト確認・更新手順は今回実行していません。

## GitHub

- `origin` は `https://github.com/htlost5/ElectionSite.git` に設定済み。`main` を共通ソースの正本にし、プラットフォーム側とは自動同期しない。draftから回収する変更は差分を確認してレビュー後にcommit/push。
- 作業前後に差分とremote branchを確認し、既存のユーザー変更を無断で置換しない。
- このリポジトリを正本にする。platform GUIでの変更は、exportしてから差分を比較し、レビュー後にGitHubへ反映。
- 認証情報、MCPトークン、`.env` はcommitしない。
- FreeプランではXodiaから自分のGitHubへのpushが制限されます。PageHubはサイトZIP/HTML exportを提供すると記載しています。

## Xodia

1. 既存projectは変更せず、新しいHTML Vite projectをFree workspaceにMCPで作成。3ページを `index.html`、`about/index.html`、`record-2024/index.html` として展開。
2. GitHub importはXodia workspaceにGitHub installationがなく失敗。GitHub連携を有料化せず、MCPでHTML/CSS/JSを配置。ロゴ・告知画像はGitHub Rawを参照。
3. Freeのhome＋4 pages枠内。`run_check build/design/links/layout` とPC・390px・320px previewで確認済み。
4. Studio link: <https://app.xodia.ai/projects/83553610-c364-4667-aa09-e8ed54621d44/branch/main/preview>。サインイン後にdraftを編集できます。公開はユーザーの明示許可があるまで行いません。

## PageHub

1. `dist/pagehub/` ZIPを `import_site` で新規draftへ取り込み済み。site ID `v91im9r5bd7hj84i63ht6`。
2. 3ページ、4画像、CSS、JSを確認。Freeの1 collection枠で「お知らせ」を作成し、HOMEの空状態リストへ接続。現在0 rows。
3. Preview: <https://woven-garden.preview.pagehub.dev/>。1440pxと390pxで表示、menu open/ESC、links、CMSの一時行表示を検証。テスト行は削除済み。
4. Freeは5 pages、1 collection/25 rows、2GB/月、5GB storage、1 published site、無料`pagehub.dev` subdomain。独自ドメイン購入なしで公開可能ですが、本件は未公開です。
5. Publishはユーザー明示許可なしに実行しません。

## バックアップ・復元

- GitHub上のソースとページデータを基準とする。
- 各platformの編集前後に利用可能なZIP export／restore pointを保存し、CMSはCSVも保存。
- 復元は影響範囲を確認し、現在の編集内容を先にexportしてから行う。
- GitHubとplatform間の差分を無条件に上書きしない。どちらの編集を維持するか比較する。

## 無料運用

Xodia Freeは1 live siteを`xodia.site`で公開でき、月1,000 visits程度と小さな公式badgeが付きます。PageHub Freeは1 published site、無料`<name>.pagehub.dev`、5 pages、1 collection/25 rows、2GB/月、5GB storage、50 form messages/月、15 history versionsを提供し、公式badgeが表示されます。外部の有料サービス、独自ドメイン、プラン変更を必要としません。公開操作は明示許可があるまで行いません。
