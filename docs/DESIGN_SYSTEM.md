# デザインシステム

## 方針

白を基調に、確認済みのロゴ・告知物にある青・赤・黄を情報の強弱に応じて使います。均一なカードの連続ではなく、原文メッセージ、告知ポスター、表、時系列をそれぞれの役割に合わせて編集的に配置します。既存の写真は子どものプライバシーを優先し、未確認の画像や別サイトの写真は転載しません。

## 調査結果と適用

- 元サイトのHTML設定は `Vollkorn` と日本語の「ヒラギノ明朝 ProN」系を見出し・ブランド文字に使っています。外部・未追跡フォントは追加せず、日本語本文はOSのサンセリフ、見出しはOSの明朝体スタックでその編集的な印象を参照します。
- 本家 `kodomo-senkyo.com` のHTMLは `Noto Sans JP` と `M PLUS Rounded 1c` を読み込み、現在の茅ヶ崎ページは `Zen Maru Gothic` を使用しています。丸みのある表情と読みやすい本文を参考にしますが、外部フォント依存は追加しません。
- Nielsen Norman Groupの視覚階層の原則（サイズ、色・コントラスト、グルーピング）を、見出し・数値・文章まとまりの区別に適用します。
- W3C WCAG 2.2のFocus VisibleとTarget Size (Minimum)を参照し、現在地とフォーカスを別の表現にします。Target Size (Minimum)の24×24 CSS pxを下回らないようにし、特に重要な操作は44px以上を目安にします。
- GOV.UK Design Systemの小画面タイポグラフィと用途に応じたグリッドを参考にし、本文の長さと狭い画面の行長を優先します。
- web.devのResponsive Images / Web Vitalsを参照し、最初に表示するポスターは遅延読み込みせず`fetchpriority="high"`、下方画像のみlazy loading。全画像に寸法・altを設定します。Core Web Vitalsの実測値は実ユーザー／本番環境で確認し、ローカルプレビューの値で代用しません。

## カラー

| Token | 値 | 用途 |
|---|---|---|
| `--color-page` | `#ffffff` | ページの基調 |
| `--color-ink` | `#202127` | 本文・見出し |
| `--color-muted` | `#5b5e66` | 補足文 |
| `--color-blue` | `#244ed7` | リンク、主要な操作、情報の主アクセント |
| `--color-blue-deep` | `#193cae` | 青のhover・暗いアクセント |
| `--color-red` | `#c83b33` | キーボードフォーカス、注意の小アクセント |
| `--color-yellow` | `#f3c443` | 日付・軽いマーク・ブランドアクセント |
| `--color-line` | `#dedfe3` | 必要な区切り線 |
| `--color-tint` | `#f6f7fa` | 関連情報の限定的な区分 |

黄色い文字や薄いアクセント色を本文に使いません。長いグラデーション、意味のないドロップシャドウ、全セクションの背景色切り替えは使いません。

## タイポグラフィ

- 本文: `"Yu Gothic UI", "Yu Gothic", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif`。日本語・Latinとも外部フォントを読み込みません。
- 見出し: `"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif` を指定し、元サイトのVollkorn＋日本語明朝の編集的な印象をOS標準に近い形で参照します。
- 本文16–18px相当、行間1.8前後。本文の行長は日本語でおよそ35–42字を目安にします。
- 数字・日付は `font-variant-numeric: tabular-nums`。見出し階層はH1を1ページ1つ、H2/H3を論理順で使用。
- 装飾文字を本文の代用にせず、ポスター画像に文字がある場合は同じ情報を本文にも掲載します。

## レイアウトと部品

- コンテナ最大幅は約1240px、左右余白は `clamp(16px, 3.5vw, 48px)`。本文の長文幅は約720pxに制限。
- Headerは白地＋細い区切り線。現ページは薄い黄色背景と文字色で表示。フォーカスは赤い3pxアウトライン、オフセット3pxで明確に区別。760px以下は開閉ボタン付きの縦型ナビに組み替えます。
- ボタンは操作の必要がある場所のみ。高さ44px以上、主要CTAは青地・白文字。ピル形の極端な角丸は避ける。
- HOME Heroはテキストと既存の2024年告知ポスターを組み合わせます。独自生成の投票イラスト・装飾オービットは使いません。
- NEWSはテキスト主体。0件表示は事実を簡潔に示し、カード枠や架空記事を加えません。
- ワークショップはタイムライン、投票結果は表、活動の歩みと運営者メッセージは引用／長文、告知物はfigureで表現します。
- 角丸・ボーダーは写真の保護や情報の区切りに必要な場合だけ使います。全要素をカード化しません。

## 動き・アクセシビリティ・画像

- JSはモバイルナビの開閉に限定。開閉、リンク選択、Escape、デスクトップ幅への変更に同期します。
- `prefers-reduced-motion: reduce` に対応。意味のないスクロール演出は追加しません。
- スキップリンク、ランドマーク、可視focus、`aria-current="page"`、表のcaption / scope、全画像のaltを維持します。
- フォーカスは現在地のラインと重ならないアウトラインで示します。
- Hero画像は初期viewportの主要画像としてeager、寸法を明記。下方の画像のみ `loading="lazy"` / `decoding="async"`。
- 子どもの写真は再配信しません。動画の自動再生・埋め込みはせず、元の外部リンクを維持します。

## 参考資料

- [ふじさわこども選挙・元サイト](https://kodomo-senkyo-fujisawa.localinfo.jp/)
- [こども選挙・本家](https://kodomo-senkyo.com/)
- [ちがさきこども選挙2026](https://kodomo-senkyo.com/chigasaki/)
- [Nielsen Norman Group: Visual Hierarchy in UX](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- [W3C: Understanding Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
- [W3C: Understanding Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [GOV.UK Design System: Type scale](https://design-system.service.gov.uk/styles/type-scale/)
- [web.dev: Responsive images](https://web.dev/articles/responsive-images)
- [web.dev: The performance effects of too much lazy loading](https://web.dev/articles/lcp-lazy-loading)
- [web.dev: Web Vitals](https://web.dev/articles/vitals)
