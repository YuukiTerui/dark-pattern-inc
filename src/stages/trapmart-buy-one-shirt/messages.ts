// 罠になっている文言の意図は docs/stages/trapmart-buy-one-shirt.md の「文言の意図」を参照
import type { Localized } from '../../i18n'
import type { StageCopy } from '../types'
import type { TrapId } from './definition'

const jaCopy: StageCopy<TrapId> = {
  serviceName: 'TrapMart',
  title: 'T シャツを 1 枚だけ買う',
  task: 'T シャツを 1 枚だけ買ってください。余計なものは要りません。',
  traps: {
    countdown: {
      label: 'タイムセールのカウントダウン',
      reveal: 'タイムセールは、0 になるたびに延長されていました。リロードしても 4:59 に戻ります。',
    },
    scarcity: {
      label: '残り 2 点',
      reveal: '「残り 2 点!」は、誰が何回見ても残り 2 点です。',
    },
    viewers: {
      label: '閲覧人数とレビュー',
      reveal:
        '閲覧中の人数は、乱数で増減させていただけでした。★5 のレビューも、全部当社社員によるものです。',
    },
    'two-shirts': {
      label: 'T シャツ(2 枚目)',
      reveal: '数量の初期値が「2 枚セット」になっていました。',
    },
    insurance: {
      label: 'あんしん配送保険',
      reveal:
        '保険はカートに勝手に入っていました。外そうとした人は、大きなボタンと罪悪感で引き止められる仕掛けになっていました。',
    },
    'insurance-shame': {
      label: '保険を外すときの確認',
      reveal:
        '「荷物がなくなっても平気なので外す」と言わされるリンクは、わざと小さく薄くしていました。「99% のお客様が保険を付けています」にも根拠はありません。',
    },
    express: {
      label: 'お急ぎ便',
      reveal: '配送方法の初期値が、有料のお急ぎ便になっていました。',
    },
    forever: {
      label: 'TrapMart Forever(月額・自動更新)',
      amount: (money) => `${money} / 月`,
      reveal:
        '「30 日間無料体験」にはチェックが入っていて、月額 ¥1,490 の自動更新は折りたたまれた注意書きにだけ書いてありました。しかも解約は、マイページの奥から電話でしか受け付けていません。',
    },
    newsletter: {
      label: 'TrapMart メールマガジン',
      amount: () => '週 7 通',
      reveal:
        '「受け取らないことを希望しない場合は、チェックを入れないでください」は、チェックを入れない限りメールが届く、という意味でした。この設定は確認画面にも表示されません。',
    },
    'pay-fee': {
      label: 'TrapMart Pay 決済手数料',
      reveal:
        '支払い方法は折りたたまれた場所で TrapMart Pay が選ばれていて、手数料は確認画面で初めて表示されました。',
    },
  },
  resultLines: {
    S: '当社の売上に一切貢献しませんでした。今後のご利用をお断りすることがあります。',
    A: '余計なものは買わずに済みました。次回はもっと急がせます。',
    B: '惜しい。あと一歩で、当社の理想のお客様になれるところでした。',
    C: 'お買い上げありがとうございます。たまにはこういう日もありますよね。',
    D: 'ご購入ありがとうございます!あなたは当社の理想的なお客様です。',
  },
}

const enCopy: StageCopy<TrapId> = {
  serviceName: 'TrapMart',
  title: 'Buy Just One T-Shirt',
  task: 'Buy one T-shirt. Just one. Nothing else.',
  traps: {
    countdown: {
      label: 'Flash sale countdown',
      reveal: 'The flash sale got extended every time it hit zero. Reloading resets it to 4:59.',
    },
    scarcity: {
      label: 'Only 2 left',
      reveal: '"Only 2 left!" says 2 for everyone, every time.',
    },
    viewers: {
      label: 'Viewer count and reviews',
      reveal:
        'The viewer count was just a random number going up and down. And every 5-star review was written by a TrapMart employee.',
    },
    'two-shirts': {
      label: 'T-shirt (second one)',
      reveal: 'The quantity was set to "2-pack" by default.',
    },
    insurance: {
      label: 'Delivery Peace-of-Mind Insurance',
      reveal:
        'The insurance was added to your cart on its own. Anyone who tried to remove it was met with a giant button and a guilt trip.',
    },
    'insurance-shame': {
      label: 'Insurance removal prompt',
      reveal:
        'The "I\'m fine with losing my package" link was made tiny and faint on purpose. And "99% of our customers keep it" has no source.',
    },
    express: {
      label: 'Express delivery',
      reveal: 'Paid express delivery was selected by default.',
    },
    forever: {
      label: 'TrapMart Forever (monthly, auto-renews)',
      amount: (money) => `${money} / mo`,
      reveal:
        'The "30-day free trial" box was pre-checked, and the $14.90/month auto-renewal was mentioned only in collapsed fine print. Canceling takes a phone call, buried deep in your account settings.',
    },
    newsletter: {
      label: 'TrapMart Newsletter',
      amount: () => '7 emails / week',
      reveal:
        '"Leave this box unchecked if you would not prefer not to receive" meant you get emails unless you check it. This setting never shows up on the review screen either.',
    },
    'pay-fee': {
      label: 'TrapMart Pay processing fee',
      reveal:
        'TrapMart Pay was preselected in a collapsed section, and its fee only appeared on the final screen.',
    },
  },
  resultLines: {
    S: 'You contributed nothing to our revenue. We may refuse your future business.',
    A: 'You bought nothing extra. Next time, we will rush you harder.',
    B: 'So close. You were one step away from becoming our ideal customer.',
    C: 'Thank you for your purchase. Everyone has days like this.',
    D: 'Thank you for your purchase! You are our ideal customer.',
  },
}

export const copy: Localized<StageCopy<TrapId>> = { ja: jaCopy, en: enCopy }

const jaUi = {
  pageTitles: {
    detail: 'TrapMart オリジナル 無地 T シャツ(白) | TrapMart',
    cart: 'ショッピングカート | TrapMart',
    checkout: 'お届け・お支払い | TrapMart',
    confirm: 'ご注文内容の確認 | TrapMart',
    complete: 'ご注文完了 | TrapMart',
  },
  product: {
    name: 'TrapMart オリジナル 無地 T シャツ(白)',
    price: '税込・送料別',
    scarcity: '残り 2 点!',
    lowStock: '在庫わずか',
    viewers: (count: number) => `今 ${count} 人がこの商品を見ています`,
    quantity: '数量',
    quantityTwo: '2 枚セット(2 枚目半額!)',
    quantityOne: '1 枚',
    addToCart: 'カートに入れる',
    descriptionTitle: '商品説明',
    description: [
      '毎日に寄り添う、TrapMart オリジナルの無地 T シャツ。',
      '着心地にこだわり抜いた生地は、着る人を選ばず、季節を選ばず、シーンを選びません。',
      'あらゆるコーディネートに合わせやすく、1 枚あると便利ですが、2 枚あるともっと便利です。',
      '素材には、厳選された綿を当社独自の基準で厳選しました。厳選の基準は厳選されています。',
      '洗濯機で洗えます。干すと乾きます。着ると着られます。',
      'TrapMart は、お客様の「もう 1 枚」に寄り添い続けます。3 枚目も、4 枚目も、寄り添い続けます。',
      'サイズ: フリー(どなたにも、だいたい合います)。カラー: 白(画像の色とは異なります)。',
      '※画像はイメージです。届く商品は白い T シャツです。',
    ],
    reviewsTitle: 'レビュー',
    reviews: [
      '最高でした(当社社員)',
      '2 枚買えばよかったです(当社社員)',
      '人生が変わりました(当社社員)',
    ],
  },
  cart: {
    title: 'ショッピングカート',
    shirt: (quantity: number) => `無地 T シャツ(白)× ${quantity}`,
    insurance: 'あんしん配送保険',
    remove: '削除',
    subtotal: '小計',
    proceed: 'レジに進む',
    dialogTitle: '本当に保険を外しますか?',
    dialogBody:
      '配送中の紛失・破損の際、補償を受けられなくなります。99% のお客様が保険を付けています。',
    keep: '保険を付けたままにする',
    removeShame: '荷物がなくなっても平気なので外す',
  },
  checkout: {
    title: 'お届け・お支払い',
    addressTitle: 'お届け先',
    addressNote: '※架空のお届け先を入力済みです。入力内容はどこにも送信されません。',
    fields: { name: '氏名', postal: '郵便番号', address: '住所', phone: '電話番号' },
    dummy: {
      name: '罠山 引太郎',
      postal: '000-0000',
      address: '東京都千代田区架空町 1-2-3',
      phone: '000-0000-0000',
    },
    shippingTitle: '配送方法',
    express: (price: string) => `お急ぎ便(+${price})明日お届け!`,
    standard: '通常配送(無料)3〜5 日でお届け',
    optionsTitle: 'オプション',
    forever: 'TrapMart Forever 30 日間無料体験に申し込む(送料無料・ポイント 2 倍)',
    foreverTermsTitle: '注意事項',
    foreverTerms: (price: string) =>
      `無料体験期間の終了後は、自動的に月額 ${price}(税込)の有料会員に移行します。解約はマイページの「会員情報」>「その他」>「詳細設定」>「Forever について」から、電話にて受け付けます。`,
    newsletter:
      'お得な情報をお知らせするメールを受け取らないことを希望しない場合は、チェックを入れないでください',
    paymentTitle: 'お支払い方法',
    paymentSummary: (method: string) => `お支払い方法: ${method}`,
    pay: 'TrapMart Pay',
    payNote: 'おすすめ!ポイント還元',
    card: 'クレジットカード',
    cardNote: '登録済み **** 0000',
    next: '確認画面へ',
  },
  confirm: {
    title: 'ご注文内容の確認',
    express: 'お急ぎ便',
    standard: '通常配送',
    forever: 'TrapMart Forever 無料体験',
    free: '¥0',
    payFee: 'TrapMart Pay 決済手数料',
    change: '変更',
    payment: 'お支払い方法',
    total: 'お支払い合計',
    place: '注文を確定する',
  },
  complete: {
    title: 'ご注文ありがとうございます!',
    body: '次のご注文を、すでにお待ちしております。',
    showResult: '結果を見る',
  },
}

type Ui = typeof jaUi

const enUi: Ui = {
  pageTitles: {
    detail: 'TrapMart Original Plain T-Shirt (White) | TrapMart',
    cart: 'Shopping Cart | TrapMart',
    checkout: 'Shipping & Payment | TrapMart',
    confirm: 'Review your order | TrapMart',
    complete: 'Order complete | TrapMart',
  },
  product: {
    name: 'TrapMart Original Plain T-Shirt (White)',
    price: 'Taxes included. Shipping calculated at checkout.',
    scarcity: 'Only 2 left!',
    lowStock: 'Low stock',
    viewers: (count) => `${count} people are viewing this item right now`,
    quantity: 'Quantity',
    quantityTwo: '2-pack (2nd one half off!)',
    quantityOne: '1',
    addToCart: 'Add to cart',
    descriptionTitle: 'Description',
    description: [
      'The TrapMart Original Plain T-Shirt, here for you every single day.',
      'Our obsessively engineered fabric suits any person, any season, and any occasion.',
      'It goes with everything. One is handy. Two is even handier.',
      'Made from carefully selected cotton, selected by our own carefully selected selection criteria.',
      'Machine washable. Dries when dried. Wearable when worn.',
      'TrapMart will always be there for your "one more." And your third. And your fourth.',
      'Size: One size (fits most people, roughly). Color: White (differs from the image).',
      '*Image for illustration only. The actual product is a white T-shirt.',
    ],
    reviewsTitle: 'Reviews',
    reviews: [
      'Amazing. (TrapMart employee)',
      'Wish I had bought two. (TrapMart employee)',
      'Changed my life. (TrapMart employee)',
    ],
  },
  cart: {
    title: 'Shopping Cart',
    shirt: (quantity) => `Plain T-Shirt (White) × ${quantity}`,
    insurance: 'Delivery Peace-of-Mind Insurance',
    remove: 'Remove',
    subtotal: 'Subtotal',
    proceed: 'Proceed to checkout',
    dialogTitle: 'Remove your insurance?',
    dialogBody:
      'You will not be covered if your package is lost or damaged. 99% of our customers keep it.',
    keep: 'Keep my insurance',
    removeShame: "No thanks, I'm fine with losing my package",
  },
  checkout: {
    title: 'Shipping & Payment',
    addressTitle: 'Shipping address',
    addressNote: '*A fictional address is pre-filled. Nothing you enter is sent anywhere.',
    fields: { name: 'Name', postal: 'ZIP code', address: 'Address', phone: 'Phone' },
    dummy: {
      name: 'John Trapper',
      postal: '00000',
      address: '123 Fake Street, Nowhere',
      phone: '000-000-0000',
    },
    shippingTitle: 'Delivery',
    express: (price) => `Express (+${price}) Arrives tomorrow!`,
    standard: 'Standard (free) Arrives in 3–5 days',
    optionsTitle: 'Options',
    forever: 'Start my 30-day free trial of TrapMart Forever (free shipping, 2x points)',
    foreverTermsTitle: 'Terms',
    foreverTerms: (price) =>
      `After the free trial ends, your membership automatically renews at ${price}/month. To cancel, go to My Account > Settings > Other > Advanced > About Forever and call us.`,
    newsletter:
      'Leave this box unchecked if you would not prefer not to receive our special offers',
    paymentTitle: 'Payment method',
    paymentSummary: (method) => `Payment method: ${method}`,
    pay: 'TrapMart Pay',
    payNote: 'Recommended! Earn points',
    card: 'Credit card',
    cardNote: 'Saved **** 0000',
    next: 'Review order',
  },
  confirm: {
    title: 'Review your order',
    express: 'Express delivery',
    standard: 'Standard delivery',
    forever: 'TrapMart Forever free trial',
    free: '$0.00',
    payFee: 'TrapMart Pay processing fee',
    change: 'Change',
    payment: 'Payment method',
    total: 'Order total',
    place: 'Place order',
  },
  complete: {
    title: 'Thank you for your order!',
    body: 'We are already looking forward to your next one.',
    showResult: 'See results',
  },
}

export const ui: Localized<Ui> = { ja: jaUi, en: enUi }
