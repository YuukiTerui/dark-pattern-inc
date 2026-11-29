# AGENTS.md

このリポジトリで作業するすべての AI エージェント(Claude、Gemini など)と人間の共通ルール。

## プロジェクト概要

**Dark Pattern Inc.** — 架空の悪徳企業のサービスに隠れたダークパターンをかいくぐり、日常のタスクを達成する風刺コメディのブラウザゲーム(日英同時)。

現在は **M1(プロトタイプ)** の段階。進捗は [docs/roadmap.md](docs/roadmap.md) を参照。

## ドキュメント

作業を始める前に、関係するドキュメントを読むこと。

| ドキュメント | 内容 |
|---|---|
| [docs/concept.md](docs/concept.md) | コンセプト、ターゲット、トーン、ゴール。**全作業の前提** |
| [docs/game-design.md](docs/game-design.md) | ルール、被害、スコア、リザルト、進行 |
| [docs/world.md](docs/world.md) | Dark Pattern Inc. と各サービスの設定 |
| [docs/dark-patterns.md](docs/dark-patterns.md) | ダークパターンの定義と ID(唯一の定義元) |
| [docs/stages/](docs/stages/) | ステージ仕様([テンプレート](docs/stages/_template.md)) |
| [docs/style-guide.md](docs/style-guide.md) | トーン、文言、ローカライズのルール |
| [docs/architecture.md](docs/architecture.md) | 技術スタック、設計、テスト方針 |
| [docs/roadmap.md](docs/roadmap.md) | マイルストーンと MVP の範囲 |
| [docs/playtest/](docs/playtest/) | AI プレイテストの評価基準([rubric.md](docs/playtest/rubric.md))とレポート。実行は `/playtest <stage-id>` |

## 倫理・法務ルール(必ず守る)

テーマ上、この作品自体が本物のダークパターンや詐欺サイトにならないことが最重要。

- 偽フォームに入力された情報(名前、電話番号、メールアドレス、カード番号風の文字列など)は、**送信、保存、ログ出力、アナリティクス送信を一切しない**
- 実在の企業名、サービス名、ロゴ、UI を模倣しない。連想させるもじりも禁止
- 課金、寄付、アクセス解析の同意など、**本物の導線にはダークパターンを使わない**
- 笑いの NG ラインは [style-guide.md](docs/style-guide.md) に従う

## 作業ルール

- **1 つの事実は 1 か所にだけ書く。** 他のドキュメントからはリンクで参照する。ダークパターンの定義は `dark-patterns.md`、技術判断は `architecture.md` が正
- **仕様が先、実装が後。** ステージは `docs/stages/` の仕様がレビュー済み(`ready`)になってから実装する
- **ロードマップの範囲を守る。** 現在のマイルストーンの範囲外の機能は、提案はしてよいが勝手に実装しない
- 決定事項が変わったら、コードと同じ変更の中で該当するドキュメントも更新する。ドキュメントと矛盾する実装をしない
- ドキュメントは日本語で書く。ID、コード、コミットのスコープ名は英語にする
- 新しい画面(UI)を作ったら、コンポーネントの隣に `*.stories.tsx` でストーリーも作る

## 開発コマンド

Node と pnpm のバージョンは `mise.toml` で固定している。コマンドは `mise exec --` を付けて実行する(mise が有効なシェルなら不要)。

| コマンド | 内容 |
|---|---|
| `pnpm dev` | 開発サーバー |
| `pnpm build` | 型チェック + 本番ビルド(`dist/`) |
| `pnpm typecheck` | 型チェックのみ |
| `pnpm test` | ユニットテスト(Vitest)。1 ファイルだけなら `pnpm test src/engine/scoring.test.ts` |
| `pnpm test:e2e` | 通しプレイのテスト(Playwright、ビルドしてから実行)。1 件だけなら `pnpm test:e2e -g "<テスト名>"` |
| `pnpm lint` | Biome の lint とフォーマットの確認 |
| `pnpm check` | Biome の自動修正 |
| `pnpm storybook` | Storybook の開発サーバー(ポート 6006)。各画面を単体で確認する |
| `pnpm build-storybook` | Storybook の静的ビルド(`storybook-static/`) |

初回は `pnpm install` と `pnpm exec playwright install chromium` が必要。作業を終える前に `pnpm check`、`pnpm typecheck`、`pnpm test`、`pnpm test:e2e` を通すこと。

設計(ステージの追加方法、エンジンとの境界)は [docs/architecture.md](docs/architecture.md) を参照。
