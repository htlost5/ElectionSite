# PageHub 編集ガイド

**状態:** MCP OAuth接続済み。site `v91im9r5bd7hj84i63ht6` はFree draftとして作成済み（3 pages、未公開）。DashboardのEditor UIを使った実操作は、managed browserにログインsessionがないため未検証です。CMSとpreviewはMCP・browserで検証しました。

Preview: <https://woven-garden.preview.pagehub.dev/>

![PageHub desktop site preview](images/pagehub-home-desktop.png)

![PageHub mobile site preview](images/pagehub-home-mobile.png)

## 取り込み・編集

1. PageHub Freeの`import_site`で `dist/pagehub/` ZIPを下書きに取り込み済み。3ページ、4画像、17 sectionsを確認。
2. Site titleは「ふじさわこども選挙」、Free URL slugは`fujisawa-kodomo-election`。draft previewは上記preview link。公開していません。
3. Login後にDashboardから対象siteを開き、Visual editorで文章／画像を変更してpreview。保存はdraftのまま確認し、Publishは明示許可がある時だけ実行。
4. `お知らせ` collectionは1/1 Free collectionを使い、25 rowsまで。title、slug、summary、body、publishedAt、category、thumbnail、thumbnailAlt、SEO説明を入力するとHOME一覧に表示されます。
5. CMS行のtest追加・表示・削除は完了し、現在0 rowsです。実記事を追加する際は原稿・公開日・画像権利を確認。
6. **ページごとのShare picture（SEOの`ogImage`）はPro限定**です。Freeでは設定せず、警告が表示された場合は解除してください。現在3ページとも解除済みです。SEO title/descriptionと本文画像は引き続き無料で利用できます。

## Free枠と公開

公式Free枠は1 published site、5 pages、1 CMS collection・25 rows、2GB/月 bandwidth、5GB storage、月50 form submissions、15 history versions、`screenshot_site` 10回/日、Made with PageHub badge。無制限のdraft sitesと無料の`<name>.pagehub.dev` addressがあります。独自ドメインの購入は不要です。公式help referenceでは、公開案内とdashboardへのsign-in手順を明記しています。

公開手順は、サイトメニュー下部の**Settings → Domains**を開き、**Subdomain**欄でFree addressを設定して**Publish**を押します。これはliveにする操作なので、本件ではユーザーの明示許可がないため行っていません。`Made with PageHub` badgeはユーザー方針上許容します。

## バックアップ・復元

- PageHub公式ページはFreeでサイトファイルをZIP exportできると記載。編集作業前後のZIPを保存し、CMSはCSV exportを保管。
- GitHubを正本とし、GUI編集をローカルに取り込む前に差分を比較。draft側を無条件にGitHubで上書きしない。
- Restoreする前に現在のdraft exportを保存し、復元ポイントを確認。

公式資料: [PageHub MCP](https://pagehub.dev/developers/mcp)、[Pricing](https://pagehub.dev/pricing)、[Free publishing guide](https://pagehub.dev/guides/publish-your-website)。
