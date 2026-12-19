# PageHub 編集ガイド

**状態:** アカウント未接続。以下は2026-12-20に確認したPageHubの公開情報に基づく手順案で、実アカウント画面の操作検証ではありません。

## 取り込み・編集

1. `npm run build` で `dist/pagehub/` を生成。Draftの作成・import方法はPageHubのGUIまたは公式MCPを使う。
2. 最初はdraftにimportし、ページが3つとして認識されること、CSS・相対画像・JavaScriptの読み込みを確認。
3. Visual editorでテキストや画像を変更し、スマートフォン表示もプレビュー。保存したdraftは公開しない。
4. ページを追加するときは5ページのFree上限を確認し、ナビゲーション／title／descriptionも更新。
5. CMS記事が必要になった場合、「お知らせ」collectionを作り `docs/CMS_SCHEMA.md` を使う。記事追加・CSV export後にページプレビューで確認。

## Free枠と公開

公式料金表ではFreeに5 pages、2GB/月 bandwidth、5GB storage、月50 form submissions、visual editor、CMS、MCP、サイトZIP/HTML exportが記載されています。公式の「How to publish your website for free」では、Freeで1サイトを無料の`pagehub.dev`サブドメインまたは所有ドメインで公開できると明記されています。追加料金なしで継続公開できる標準プランです。

公開手順は、サイトメニュー下部の**Settings → Domains**を開き、**Subdomain**欄で空いている名前を選びます。**Publish**を押すと公開されます。編集内容はdraftに保存されるため、更新公開前のプレビューが可能です。公開はユーザーから明示許可があるまで行わず、名前を確保したりPublishを押したりしません。ブランド表示があってもユーザー方針上許容します。

## バックアップ・復元

- PageHub公式ページはFreeでサイトファイルをZIP exportできると記載。編集作業前後のZIPを保存し、CMSはCSV exportを保管。
- GitHubを正本とし、GUI編集をローカルに取り込む前に差分を比較。draft側を無条件にGitHubで上書きしない。
- Restoreする前に現在のdraft exportを保存し、復元ポイントを確認。

公式資料: [PageHub MCP](https://pagehub.dev/developers/mcp)、[Pricing](https://pagehub.dev/pricing)、[Free publishing guide](https://pagehub.dev/guides/publish-your-website)。
