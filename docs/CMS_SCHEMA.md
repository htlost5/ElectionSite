# CMSスキーマ

## 現状

元サイトのMEDIUM、SHORT、LONGカテゴリはいずれも公開記事が0件です。記事内容を創作してCMSに移すことはしません。固定性の高い活動理念と2024年の開催記録は、一覧更新の必要がないため通常のページとして維持します。

## 今後の「お知らせ」モデル

2028年の開催日・募集・会場等が正式決定し、継続的に更新する必要が出た際に、XodiaとPageHubで共通の「お知らせ」コレクションを使います。

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | yes | 安定ID。URLやタイトルから独立 |
| `title` | string | yes | 表示タイトル |
| `slug` | string | yes | 小文字英数字とハイフン推奨。重複不可 |
| `summary` | text | yes | 一覧の要約 |
| `body` | rich text / HTML | yes | 本文。サービス側の許容形式へ変換 |
| `thumbnail` | image URL/path | no | 代替テキストは別フィールドで管理 |
| `thumbnail_alt` | string | if thumbnail | 画像の意味を簡潔に説明 |
| `published_at` | ISO 8601 date-time | yes | 公開日時。タイムゾーンを保持 |
| `updated_at` | ISO 8601 date-time | no | 更新日時 |
| `category` | string | no | お知らせ、募集、開催報告など |
| `status` | enum | yes | `draft` / `published` / `archived` |
| `seo_title` | string | no | ページ固有title |
| `seo_description` | string | no | 160字前後を目安に作成 |

## サービスへのマッピング

- Xodia: 1つのXodia CMS collection「お知らせ」。Freeは2 collection / 100 items/siteまで。collection item pageを使う場合はスラッグとSEO設定を対応させます。
- PageHub: collection「お知らせ」。MCPまたはGUIから作成し、必要ならCSVで初期データを移入。Freeは5ページ、2GB/月、5GB storage等の枠を確認して運用します。
- 共通原本: GitHubにデータを保管する場合は同じフィールド名を維持し、サービス固有の書き出しを別ファイルにする。CMSだけに唯一のデータを置かず、サービスのエクスポートCSVを定期バックアップします。

公開済み記事をCMS化する際は、必ず元情報・日付・掲載許可を確認します。現時点で初期データはありません。
