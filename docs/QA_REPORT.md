# QAレポート

確認日: 2026-12-20

## 実施した確認

| 項目 | 結果 | 備考 |
|---|---|---|
| 元サイト内容 | 完了 | HOME、about、2024年開催ページ、sitemap上の3カテゴリを確認。ブログ記事は0件。 |
| ローカル静的チェック | pass | `npm run check`: 3ページ、言語、H1、description、ID、リンク、画像altを確認。 |
| ローカルbuild | pass | `npm run build`: Xodia/PageHub outputを生成。PUBLIC_SITE_URLなしでは誤ったcanonical/sitemapを省略。HTTPS URLありではcanonical、OG URL、robots、sitemapを生成する分岐も確認。 |
| ローカルブラウザ | pass | 1440/768/390/320pxでページ幅検査。320pxでも横overflowなし。モバイルmenuのEnter/ESC、画像のlazy load、関連リンクを確認。console errorなし。 |
| Xodia draft | pass | build、design、links (3 pages / 43 links)、各pageのlayout checks通過。全3ページのdesktop/mobile screenshotsを取得。preview console errorなし。GUI Canvasの直接操作は未検証。 |
| PageHub draft | pass | ZIP importで3 pages/4 images。SEO auditsとAccessibility auditsは各3ページ100/100。CMS News行を一時作成・表示確認後に削除し0件に戻した。Freeではページ個別共有画像がPro限定の警告を受けたため、3ページの`seo.ogImage`をクリアし、preview HTMLの`og:image`／`twitter:image`が空であることを確認。クリア後もSEO audit pass。Browser preview 1440/390/320、menu open/ESC、横overflowなし、console errorなし。`screenshot_site` 10回/日のFree quotaを使用し、最後の表示確認はBrowser previewで実施。 |
| 編集GUI | 部分確認 | MCPでdraft内容とCMSを編集し、previewを確認。実ユーザーCanvasへのサインインができず、GUI上でのtext/image/section操作は未実施。guide内の画像は実previewでありEditor画面ではない。 |
| 公開／広告 | 未実施 | Xodia/PageHubとも未公開。有料プラン・有料ドメインなし。PageHub previewには公式Made with PageHub badgeが表示され、ユーザー方針上許容。live表示は未確認。 |
| GitHub | pushed | コード、画像、docsを`origin/main`へpush済み。最終QA更新もhandoff前にpush。 |

## 既知の注意点

- ローカルbuildのcanonical、OG URL、sitemap.xmlは公開hostを確定するまで省略しています。PageHub/Xodiaのplatform-specific metadataは各サービスで設定済みです。
- Xodia workspaceではGitHub App未接続のため、projectはGitHubから自動同期されていません。画像は公開GitHub Rawを参照します。GUIで編集した変更はGitHubとの差分を比較して回収してください。
- Xodia HTML ViteではCMS list kitがないため、HOMEの空お知らせsectionはHTML/Canvas編集です。PageHubのNews collectionはFreeの1/1 collection枠で構成済みです。
- 2028年の正式日程と応募要項は元サイトにありません。推測で補っていません。
- 元ページ内でこども委員の対象年齢表記に差があります。両方を注記し、募集終了として記録しました。
- 選挙運動の注意点は2024年当時の主催者案内として掲載。現行の法律助言として説明していません。
- 実Editor UIでのCanvas編集と本番公開は未実施です。managed browserのEditor画面がサインインを要求したため、文章・画像・sectionのGUI操作検証は未確認。公開・live badge/広告の確認はユーザーの明示許可があるまで行いません。
