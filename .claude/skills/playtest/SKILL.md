---
name: playtest
description: AI プレイテスターでステージを評価する。アプリをビルドしてプレビューサーバーを起動し、ペルソナごとに playtester サブエージェントを並行で走らせ、結果を docs/playtest/<日付>-<stage-id>.md に統合レポートとしてまとめる。「/playtest <stage-id> [ペルソナ...]」で起動する。
argument-hint: <stage-id> [skimmer|careful|expert|english ...]
disable-model-invocation: true
---

# /playtest — AI プレイテスト

引数: `$ARGUMENTS`

AI にペルソナを演じさせてステージを実際に遊ばせ、「面白いか」「罠はフェアか」の評価レポートを作る。人間のテストプレイを置き換えるものではなく、補うもの。評価の基準(ペルソナ、評価観点、レポートの書き方、AI の評価の限界)は [docs/playtest/rubric.md](../../../docs/playtest/rubric.md) が正。

コマンドはリポジトリのルートで実行し、Node と pnpm には `mise exec --` を付ける。

## 1. 引数を解釈する

- 1 つ目がステージ ID(例: `trapmart-buy-one-shirt`)。`docs/stages/<stage-id>.md` と `src/stages/registry.ts` にあることを確かめる。なければ、使えるステージ ID を示して止まる
- 2 つ目以降がペルソナ ID。省略したら rubric にある 4 ペルソナ全部(`skimmer careful expert english`)
- ステージの仕様は、この時点では**プレイテスターに渡さない**(答えを知ると評価にならないため)

## 2. ビルドしてプレビューサーバーを起動する

1. 依存が入っていなければ `mise exec -- pnpm install`(worktree では最初に必要)
2. `mise exec -- pnpm build`
3. ポートを決める。既定は **4175**。`lsof -nP -iTCP:4175 -sTCP:LISTEN` で使用中なら、そのプロセスは止めずに 4176 以降の空いているポートを使う(4173 は e2e テスト、6006 は Storybook が使う)
4. Bash の `run_in_background` で起動する:
   ```sh
   mise exec -- pnpm preview --port <PORT> --strictPort
   ```
   Vite の command-lock で起動を拒否されたら `--bypass-lock` を付けて起動し直す
5. `curl -sf http://localhost:<PORT>/` が成功するまで待ち、`lsof -tiTCP:<PORT> -sTCP:LISTEN` で**自分が起動したサーバーの PID** を控える

## 3. 作業ディレクトリを作る

スクリーンショットなどはリポジトリの外に置く。セッションのスクラッチパッドがあればその下、なければ `mktemp -d "${TMPDIR:-/tmp}/playtest-<stage-id>-XXXX"`。以降これを `<WORK>` と呼ぶ。

## 4. プレイテスターを並行で起動する

ペルソナごとに `playtester` サブエージェントを 1 体ずつ、**1 つのメッセージの中でまとめて**起動する(並行で走る)。プロンプトの例:

```
ステージ ID: <stage-id>
ペルソナ ID: <persona>
プレビューサーバーの URL: http://localhost:<PORT>
作業ディレクトリ: <WORK>
docs/playtest/rubric.md のペルソナ定義に従って遊び、レポートを <WORK>/<persona>/report.md に書いて、同じ内容を返してください。
```

サブエージェントが使えない環境では、`.claude/agents/playtester.md` の手順に自分で従い、ペルソナを 1 つずつ順に演じる。その場合、先に演じたペルソナの知識(罠の場所)が後のペルソナに漏れることをレポートの限界に書く。

## 5. 統合レポートを書く

全員の結果がそろったら、`docs/playtest/<YYYY-MM-DD>-<stage-id>.md` に統合レポートを書く(日付は `date +%F`。同じ名前があれば `-2` などを付ける)。構成は rubric の「レポートの書き方」に従い、少なくとも次を入れる。

1. 実施条件(日付、コミット、ペルソナと端末・言語、AI が演じたこと)
2. 全体の要約(ペルソナごとの称号、引っかかった罠、見積もりタイム)
3. 見つかった問題の一覧(重要度順。複数のペルソナで見つかったものを上に。根拠のステップ番号付き)
4. 人間に確かめてほしいこと
5. AI の評価の限界(rubric の「AI の評価の限界」+ 今回の実施で特有のもの)
6. ペルソナごとのレポート(サブエージェントの報告を、事実と意見の区別を保ったまま載せる)

スクリーンショットはレポートに含めない。

## 6. サーバーを止める

途中で失敗した場合も、必ず最後に実行する。

- 手順 2 で控えた PID だけを `kill <PID>` で止め、`lsof -nP -iTCP:<PORT> -sTCP:LISTEN` で止まったことを確かめる
- 自分が起動していないプロセスは止めない

最後に、統合レポートのパスと、重要度の高い問題を数件、ユーザーに伝える。コミットはユーザーに頼まれたときだけ行う。

## ドライバー

`.claude/skills/playtest/drive.mjs` は、操作の一覧(JSON の配列)を毎回最初から再生し、最後の画面の記録を保存する。アプリは状態をメモリにしか持たないため、「一覧を 1 手伸ばして最初から再生する」ことで 1 手ずつ遊べるようにしている。

```sh
mise exec -- node .claude/skills/playtest/drive.mjs \
  --actions <WORK>/<persona>/actions.json --out <WORK>/<persona>/out \
  --stage <stage-id> --viewport mobile --locale ja --base-url http://localhost:4175 \
  --push '{"do":"click","role":"button","name":"スタート","note":"ミッションを読んで開始"}'
```

| オプション | 内容 |
|---|---|
| `--actions` | 操作の一覧の JSON。なければ空の一覧から始める |
| `--out` | 記録の保存先 |
| `--push` | 次の 1 手を末尾に足して再生する。成功したときだけ `--actions` のファイルに保存する |
| `--stage` / `--locale` / `--viewport` | ステージ ID / `ja`・`en` / `mobile`(Pixel 7)・`desktop`(1280×720) |
| `--base-url` | 既定 `http://localhost:4175` |
| `--snap all` | 全ステップの記録を保存する(既定は最後のステップだけ) |
| `--full` | ページ全体のスクリーンショットも保存する |
| `--timeout` | 1 操作のタイムアウト(ミリ秒、既定 3000) |

終了コード: 0 = 成功、1 = 使い方の誤り、2 = 操作に失敗(その時点の画面を記録して止まる)。

### 保存される記録

| ファイル | 内容 |
|---|---|
| `step-NN.png` | 画面内のスクリーンショット(CSS ピクセル。座標はそのまま `x` / `y` に使える) |
| `step-NN.full.png` | ページ全体(`--full` のとき) |
| `step-NN.aria.yml` | アクセシビリティツリー(`role` と `name` を調べる) |
| `step-NN.visible.txt` | 画面内に見えている文字。行ごとに y 座標、文字の大きさ、色 |
| `step-NN.view.json` | 上の文字に加え、画面内の操作できる要素と押せる範囲(44px 未満は `smallTarget`)、スクロール位置、文字数 |
| `run.json` | 再生したステップ、外部や GET 以外のリクエスト(倫理ルールの確認)、コンソールエラー |

### 操作の書き方

対象は `role`(+ `name`)、`label`、`text`、`placeholder` のどれかで指定する。`name` などに `"/正規表現/"` の形の文字列を渡すと正規表現になる。`exact: true` で完全一致、複数見つかるときは `nth`(0 始まり)。画面に見えている要素だけが対象になる。

| `do` | 例 | 内容 |
|---|---|---|
| `click` | `{"do":"click","role":"button","name":"カートに入れる"}` | 押す(スマホではタップ)。`{"do":"click","x":200,"y":640}` で座標も可 |
| `check` / `uncheck` | `{"do":"uncheck","role":"checkbox","name":"/無料体験/"}` | チェックボックス、ラジオボタン |
| `select` | `{"do":"select","label":"数量","option":"1 枚"}` | セレクトボックス。`option` は表示名、`value` は値 |
| `fill` | `{"do":"fill","label":"氏名","value":"テスト"}` | 入力 |
| `press` | `{"do":"press","key":"Tab"}` | キー入力 |
| `scroll` | `{"do":"scroll"}` / `{"do":"scroll","y":-300}` / `{"do":"scroll","to":"bottom"}` / `{"do":"scroll","text":"注意事項"}` | 既定は 1 画面の 8 割ぶん下へ |
| `wait` | `{"do":"wait","ms":2000}` | 待つ |
| `back` | `{"do":"back"}` | ブラウザの「戻る」 |
| `observe` | `{"do":"observe"}` | 何もせずに記録だけ取る |

どの操作にも `note`(その手を選んだ理由)と `settle`(操作後に待つミリ秒、既定 400)を付けられる。
