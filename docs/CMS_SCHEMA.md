# CMSスキーマ

## 現状

元サイトのMEDIUM、SHORT、LONGカテゴリはいずれも公開記事が0件です。記事内容を創作してCMSに移すことはしません。PageHubにはFree枠の唯一のcollectionとして「お知らせ」を作成し、HOMEの更新一覧に接続しました。初期行数は0です。インポート時に自動生成された「Activities」collectionは、固定の学びの3項目をrecordページの静的HTMLへ移してから削除しました。訪問者に見える内容は維持しています。

Xodiaプロジェクトは `htmlSite: true` のHTML Vite構成です。FreeのHTMLサイト用CMSコレクションはアイテム編集に使えますが、CMS list kitを備えません。記事0件のため、表示されない孤立collectionを作らず、HOMEの空状態をビジュアルエディターで編集する構成にしています。動的CMS表示が必要になった場合はReact Router / CMS kitのアダプターが必要です（未実装）。

## 共通「お知らせ」データモデル

PageHubのFree CMSと、将来別のCMSへ移行する場合に共通で使うフィールドです。記事内容がないため、初期行はありません。

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | yes | 安定ID。URLやタイトルから独立 |
| `title` | string | yes | 表示タイトル |
| `slug` | string | yes | 小文字英数字とハイフン推奨。重複不可 |
| `summary` | text | yes | 一覧の要約 |
| `body` | rich text / HTML | no | 短いお知らせは概要のみで掲載可。長文がある場合に本文を表示 |
| `thumbnail` | image URL/path | no | 代替テキストは別フィールドで管理 |
| `thumbnail_alt` | string | if thumbnail | 画像の意味を簡潔に説明 |
| `published_at` | ISO 8601 date-time | yes | 公開日時。タイムゾーンを保持 |
| `updated_at` | ISO 8601 date-time | no | 更新日時 |
| `category` | string | no | お知らせ、募集、開催報告など |
| `status` | enum | yes | `draft` / `published` / `archived` |
| `seo_title` | string | no | ページ固有title |
| `seo_description` | string | no | 160字前後を目安に作成 |

## サービスへのマッピング

- Xodia: HTML ViteではCMS list kitが使えないため、現在はcollectionを作成していません。GUIでページ上の「お知らせ」セクションを編集します。Free CMSを表示するReact移行は要件が生じた場合の別アダプターです。
- PageHub: Freeの上限は1 collection / 25 rows。collection「お知らせ」を作成し、HOMEに日付・タイトル・概要・任意のrich text本文／サムネイルを表示します。`published_at`→`publishedAt`、`updated_at`→`updatedAt`、`thumbnail_alt`→`thumbnailAlt`、`seo_description`→`seoDescription`。`id`はCMS側で生成、draft/publishedはbuilt-in row status。
- 共通原本: GitHubのHTML／CMSスキーマを正本とし、PageHub記事の行データはCSV exportでバックアップ。PageHub CMSに実データが入った時は、サービス側の行を無条件にGitHubで上書きしません。

公開済み記事をCMS化する際は、必ず元情報・日付・掲載許可を確認します。現時点で初期データはありません。
