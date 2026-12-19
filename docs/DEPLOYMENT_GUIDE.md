# デプロイ・バックアップガイド

## Local build

1. Node.js 18+ をインストール。
2. `npm run check` を実行。
3. 公開ホスト名が決まった場合だけHTTPS URLを設定し、`npm run build` を実行。
   - PowerShell: `$env:PUBLIC_SITE_URL = 'https://your-public-host'; npm run build`
   - Bash: `PUBLIC_SITE_URL=https://your-public-host npm run build`
4. `dist/xodia/` と `dist/pagehub/` が同じ3ページのHTML、CSS、JS、画像を含むことを確認。
5. ホスト名がない場合でもbuildは可能ですが、誤ったcanonical/OG URL/sitemap.xmlを作らず省略します。robots.txtは生成します。

## GitHub

- `origin` は `https://github.com/htlost5/ElectionSite.git` に設定済み。現在のcheckoutには新しいサイトコードとアセットがあり、ローカルcommitはまだありません。
- 作業前後に差分とremote branchを確認し、既存のユーザー変更を無断で置換しない。
- このリポジトリを正本にする。platform GUIでの変更は、exportしてから差分を比較し、レビュー後にGitHubへ反映。
- 認証情報、MCPトークン、`.env` はcommitしない。
- FreeプランではXodiaから自分のGitHubへのpushが制限されます。PageHubはサイトZIP/HTML exportを提供すると記載しています。

## Xodia

1. `dist/xodia/` をZIPにし、XodiaのGitHubまたはZIP importを利用。
2. Freeは最大5ページを編集できるため、この3ページは範囲内。
3. 初回はdraftで表示確認。PC・タブレット・390px相当スマートフォン、画像、リンク、JS、SEOを確認。
4. 公開の可否は別途ユーザーが判断。公開操作は実行しない。

## PageHub

1. `dist/pagehub/` をdraftとしてimport。
2. 全3ページ、assets、リンク、JS、GUI編集、CMS collectionを確認。
3. Freeは5ページ・2GB/月・5GB storage等。公式の公開ガイドでは無料`pagehub.dev`サブドメインで1サイトを公開できます。
4. 公開前に空きサブドメインとFree枠を確認。独自ドメインの購入や有料プランへの変更は不要です。
5. 公開はユーザー明示許可なしに実行しない。

## バックアップ・復元

- GitHub上のソースとページデータを基準とする。
- 各platformの編集前後に利用可能なZIP export／restore pointを保存し、CMSはCSVも保存。
- 復元は影響範囲を確認し、現在の編集内容を先にexportしてから行う。
- GitHubとplatform間の差分を無条件に上書きしない。どちらの編集を維持するか比較する。

## 無料運用

XodiaはFree hostingをxodia.siteで提供しますが、月間visit制限と小さなブランド表示があります。PageHub Freeは2GB/月、5 pages等を公式料金表に記載し、domainはユーザーが所有するものと説明されています。外部の有料サービス、ドメイン、プラン変更を必要とする設定を行いません。
