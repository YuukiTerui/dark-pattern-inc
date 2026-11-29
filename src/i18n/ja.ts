import type { DamageKind, Rank } from '../engine/types'
import type { PatternId } from '../patterns'

type PatternCopy = { name: string; explanation: string }

export const ja = {
  home: {
    tagline: '私たちは、ユーザーの時間を何より大切にしています。',
    taglineSub: 'だから、できるだけ長く滞在していただきます。',
    servicesTitle: 'グループサービス',
    trapmartDescription: 'あなたの「ついで買い」を、全力で応援する通販サイト。',
    play: 'プレイする',
    comingSoon: '近日公開',
    otherLocale: 'English',
  },
  intro: {
    mission: 'ミッション',
    start: 'スタート',
    privacyNote: '画面上のフォームは偽物です。入力内容はどこにも送信・保存されません。',
  },
  frame: {
    mission: 'ミッション',
    quit: 'やめる',
    fictional: '架空のサイト',
  },
  result: {
    achieved: 'ミッション達成',
    pseudo: 'ミッション達成……したつもり',
    certifiedBefore: (service: string) => `あなたは ${service} の`,
    certifiedAfter: 'に認定されました',
    lost: '失ったもの',
    lostNothing: 'なし',
    hits: (hit: number, total: number) => `${total} 個の罠のうち ${hit} 個に引っかかりました`,
    time: (time: string, target: string) => `タイム ${time}(要注意顧客の条件: ${target} 以内)`,
    receiptTitle: 'ご利用明細',
    receiptTotal: '被害の合計',
    noCharge: '余計なご請求はありません。当社としては大変残念です。',
    answersTitle: '答え合わせ',
    answersHint: 'タップすると手口の解説が開きます',
    hit: '引っかかった',
    avoided: '回避した',
    flavor: '焦らせるための演出',
    retry: 'もう一度挑戦',
    share: '結果をシェア',
    shareText: (service: string, title: string, lost: string) =>
      `${service} で「${title}」に認定されました。失ったもの: ${lost}`,
    home: 'トップへ戻る',
  },
  damageKinds: {
    money: 'お金',
    privacy: '個人情報',
    time: '時間・注意',
  } satisfies Record<DamageKind, string>,
  // Dark Pattern Inc. から見た顧客ランク。条件は docs/game-design.md を参照
  ranks: {
    S: { icon: '🚫', title: '要注意顧客' },
    A: { icon: '🛡️', title: '手強いお客様' },
    B: { icon: '😏', title: '惜しいお客様' },
    C: { icon: '💳', title: '優良顧客' },
    D: { icon: '👑', title: 'VIP 会員' },
  } satisfies Record<Rank, { icon: string; title: string }>,
  patterns: {
    confirmshaming: {
      name: '確認シェイミング',
      explanation:
        '断る選択肢に「損をしたい」などの文言を付け、罪悪感で断りにくくする手口。文言の圧ではなく、選択肢の中身で判断しましょう。',
    },
    'trick-wording': {
      name: '紛らわしい言い回し',
      explanation:
        '二重否定などで、選択の意味を逆に取らせる手口。「チェックすると何が起きるか」を一度言い換えると見抜けます。',
    },
    'visual-interference': {
      name: '視覚的な妨害',
      explanation:
        '都合の悪い選択肢だけを小さく薄く表示し、目に入らなくする手口。目立つボタンほど、企業が押してほしいボタンです。',
    },
    preselection: {
      name: '事前選択',
      explanation:
        '企業に有利な選択肢を最初から選んでおく手口。初期値は、あなたのためではなく企業のために設定されています。',
    },
    'disguised-ads': {
      name: '偽装広告',
      explanation:
        '広告を記事や操作ボタンに見せかける手口。「広告」「PR」の小さな表示を探しましょう。',
    },
    'sneaking-into-basket': {
      name: 'カートへの忍び込み',
      explanation:
        '頼んでいない商品やオプションを、勝手にカートに入れる手口。注文前にカートの中身を一行ずつ確認しましょう。',
    },
    'hidden-costs': {
      name: '隠れた費用',
      explanation:
        '手数料などを最後の確認画面で初めて見せる手口。「ここまで来たら払うだろう」という心理を突いています。',
    },
    'drip-pricing': {
      name: '段階的な値上げ',
      explanation:
        '画面を進むたびに料金を少しずつ足していく手口。最初の表示価格ではなく、最終的な支払総額で比べましょう。',
    },
    'hidden-subscription': {
      name: '隠れた定期購入',
      explanation:
        '単発の購入や無料体験に見せかけて、自動更新の定期購入に申し込ませる手口。「無料」の近くの注意書きこそ読む価値があります。',
    },
    'bait-and-switch': {
      name: 'おとり商法',
      explanation:
        '魅力的な条件で誘っておいて、実際には別のものを売る手口。広告の条件が最後まで変わっていないか確かめましょう。',
    },
    'hard-to-cancel': {
      name: '解約の迷路',
      explanation:
        '登録は一瞬なのに、解約は深い階層や電話窓口の奥に隠す手口。登録する前に解約方法を確認しておくのが一番の防御です。',
    },
    obstruction: {
      name: '妨害',
      explanation:
        '不要な手順や再ログインを挟み、目的を諦めさせる手口。面倒だと感じたら、それは設計どおりです。',
    },
    'comparison-prevention': {
      name: '比較の妨害',
      explanation:
        'プランごとに単位や表示をバラバラにして、比較しにくくする手口。月額や総額など、同じ単位に直して比べましょう。',
    },
    'forced-action': {
      name: '行動の強制',
      explanation:
        '目的と関係のない登録や連絡先の同期を、先に進む条件にする手口。本当に必要な手順か、一度立ち止まりましょう。',
    },
    'privacy-zuckering': {
      name: '個人情報の過剰な取得',
      explanation:
        '必要以上の個人情報を、出さないと損をするかのように差し出させる手口。その入力欄が本当に必須か、毎回疑いましょう。',
    },
    'cookie-consent-trap': {
      name: 'Cookie 同意の罠',
      explanation:
        '「すべて許可」だけを大きく簡単にし、拒否を何段階も奥に置く手口。「拒否」や「設定」は、たいてい目立たない場所にあります。',
    },
    nagging: {
      name: 'しつこい要求',
      explanation:
        'ポップアップや通知の許可を何度も求め、根負けさせる手口。「後で」は「また聞きます」という意味です。',
    },
    'fake-urgency': {
      name: '偽の緊急性',
      explanation:
        '実在しない期限やカウントダウンで焦らせ、考える時間を奪う手口。リロードして時間が戻るなら、その期限は嘘です。',
    },
    'fake-scarcity': {
      name: '偽の希少性',
      explanation:
        '「残りわずか」と表示して、今買わないと損だと思わせる手口。何度見ても在庫表示が変わらないなら、疑ってかまいません。',
    },
    'fake-social-proof': {
      name: '偽の社会的証明',
      explanation:
        '「今 32 人が見ています」などの偽の人気で、判断を周りに委ねさせる手口。その数字の根拠は、どこにも書かれていません。',
    },
  } satisfies Record<PatternId, PatternCopy>,
}

export type Messages = typeof ja
