# ダークパターン図鑑

ステージ・解説・教育版で使うダークパターンの**唯一の定義元**。ステージ仕様やコードでは、ここに定義した **ID** で参照する。

## 分類の出典

- Harry Brignull, *Deceptive Patterns* — https://www.deceptive.design/types
- OECD (2022), *Dark Commercial Patterns* — https://www.oecd.org/digital/dark-commercial-patterns-44f5e846-en.htm
- 米国 FTC (2022), *Bringing Dark Patterns to Light* — https://www.ftc.gov/reports/bringing-dark-patterns-light

カテゴリは OECD の分類(強制、インターフェース干渉、執拗な要求、妨害、こっそり、社会的証明、緊急性)に合わせる。名前は Brignull の分類を基本とし、ゲームで扱いやすいように一部を追加・分割している。

## 一覧

| ID | 日本語名 | English | カテゴリ | 手口 |
|---|---|---|---|---|
| `confirmshaming` | 確認シェイミング | Confirmshaming | インターフェース干渉 | 断る選択肢に罪悪感や恥をかかせる文言を付ける(「いいえ、損をしたいです」) |
| `trick-wording` | 紛らわしい言い回し | Trick wording | インターフェース干渉 | 二重否定などで、選択の意味を逆に取らせる |
| `visual-interference` | 視覚的な妨害 | Visual interference | インターフェース干渉 | 都合の悪い選択肢を目立たなくする(薄い文字、小さなリンク) |
| `preselection` | 事前選択 | Preselection | インターフェース干渉 | 企業に有利な選択肢を最初からオンにしておく |
| `disguised-ads` | 偽装広告 | Disguised ads | インターフェース干渉 | 広告をコンテンツや操作ボタンに見せかける |
| `sneaking-into-basket` | カートへの忍び込み | Sneak into basket | こっそり | 頼んでいない商品やオプションをカートに追加する |
| `hidden-costs` | 隠れた費用 | Hidden costs | こっそり | 手数料などを最後の画面で初めて見せる |
| `drip-pricing` | 段階的な値上げ | Drip pricing | こっそり | 表示価格に、進むたびに料金を足していく |
| `hidden-subscription` | 隠れた定期購入 | Hidden subscription | こっそり | 単発購入に見せかけて定期購入にする |
| `bait-and-switch` | おとり商法 | Bait and switch | こっそり | 魅力的な条件で誘い、実際には別のものを売る |
| `hard-to-cancel` | 解約の迷路 | Hard to cancel | 妨害 | 登録は簡単なのに、解約は深い階層や電話窓口に隠す |
| `obstruction` | 妨害 | Obstruction | 妨害 | 不要なステップや再ログインを挟み、目的を諦めさせる |
| `comparison-prevention` | 比較の妨害 | Comparison prevention | 妨害 | プランや価格を比較しにくい形で見せる |
| `forced-action` | 行動の強制 | Forced action | 強制 | 目的と無関係な行動(登録、連絡先の同期など)を強いる |
| `privacy-zuckering` | 個人情報の過剰な取得 | Privacy zuckering | 強制 | 必要以上の個人情報を共有させるよう誘導する |
| `cookie-consent-trap` | Cookie 同意の罠 | Cookie consent trap | インターフェース干渉 | 「全て許可」だけを簡単にし、拒否を面倒にする |
| `nagging` | しつこい要求 | Nagging | 執拗な要求 | ポップアップや通知の許可要求を繰り返して作業を中断させる |
| `fake-urgency` | 偽の緊急性 | Fake urgency | 緊急性 | 実在しない期限やカウントダウンで焦らせる |
| `fake-scarcity` | 偽の希少性 | Fake scarcity | 緊急性 | 「残り 2 点」など、在庫や枠の少なさを偽る |
| `fake-social-proof` | 偽の社会的証明 | Fake social proof | 社会的証明 | 「今 32 人が見ています」など、偽の人気やレビューで後押しする |

`privacy-zuckering` は元の名前が実在の人物に由来する。ゲーム内の表示では日本語名と、英語の別名 *Privacy oversharing* を使い、ID だけ慣例どおりにしておく。

## 各パターンの解説テキスト

- ゲーム内の解説文は i18n の辞書で管理し、このファイルには書かない(書き方は [style-guide.md](style-guide.md))
- 解説は **風刺版**(笑い寄り)と **教育版**(正確さ寄り)を差し替えられる構造にする
- 教育版には、関連する規制を付記する。例:
  - 日本: 特定商取引法の改正(2022 年施行)による、通信販売の最終確認画面での表示義務
  - EU: デジタルサービス法(DSA)第 25 条
  - 米国: FTC の執行事例

## パターンを追加するとき

1. 出典のある定義かどうかを確認する(ない場合は「独自」と明記する)
2. 上の表に行を追加する。ID は kebab-case の英語にする
3. 既存のパターンと重複していないか確認する
