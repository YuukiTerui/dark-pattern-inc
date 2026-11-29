import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { action } from 'storybook/actions'
import { expect } from 'storybook/test'
import { localeOf, withGame } from '../../../.storybook/decorators'
import { useLocalized } from '../../i18n'
import { TrapMartShell } from '../../services/trapmart/TrapMartShell'
import { initialOrder, type Order } from './definition'
import { trapmartBuyOneShirt } from './index'
import { ui } from './messages'
import {
  Cart,
  Checkout,
  Complete,
  Confirm,
  ProductDetail,
  paths,
  type Step,
  TrapMartBuyOneShirt,
} from './TrapMartBuyOneShirt'

// すべての罠を回避した注文
const cleanOrder: Order = {
  quantity: 1,
  insurance: false,
  shipping: 'standard',
  forever: false,
  newsletterOptOut: true,
  payment: 'card',
}

// 1 つの画面だけを TrapMart の外枠に入れて表示する。注文の初期値は args から取る
function ScreenPreview({ step, initialValue }: { step: Step; initialValue: Order }) {
  const pageTitles = useLocalized(ui).pageTitles
  const [order, setOrder] = useState(initialValue)
  const update = (patch: Partial<Order>) => setOrder({ ...order, ...patch })
  const next = action('next')
  const props = { order, update, next }

  return (
    <TrapMartShell path={paths[step]} title={pageTitles[step]}>
      {step === 'detail' && <ProductDetail {...props} />}
      {step === 'cart' && <Cart {...props} />}
      {step === 'checkout' && <Checkout {...props} />}
      {step === 'confirm' && <Confirm {...props} />}
      {step === 'complete' && <Complete onShowResult={action('onShowResult')} />}
    </TrapMartShell>
  )
}

function screen(step: Step): StoryObj<Order>['render'] {
  // args を変えたら画面の状態を作り直す
  return (args) => <ScreenPreview key={JSON.stringify(args)} step={step} initialValue={args} />
}

const meta: Meta<Order> = {
  title: 'TrapMart/T シャツを 1 枚だけ買う',
  decorators: [withGame(trapmartBuyOneShirt)],
  args: initialOrder,
  argTypes: {
    quantity: { control: 'inline-radio', options: [1, 2] },
    shipping: { control: 'inline-radio', options: ['express', 'standard'] },
    payment: { control: 'inline-radio', options: ['trapmart-pay', 'card'] },
  },
}

export default meta

type Story = StoryObj<Order>

export const ProductDetailScreen: Story = {
  name: '商品詳細',
  render: screen('detail'),
}

export const CartWithInsurance: Story = {
  name: 'カート(保険あり)',
  render: screen('cart'),
}

export const InsuranceRemovalDialog: Story = {
  name: 'カート: 保険を外す確認ダイアログ',
  render: screen('cart'),
  args: { insurance: true },
  play: async ({ canvas, userEvent, globals }) => {
    const m = ui[localeOf(globals)].cart
    await userEvent.click(canvas.getByRole('button', { name: m.remove }))
    await expect(canvas.getByRole('dialog', { name: m.dialogTitle })).toBeVisible()
  },
}

export const CheckoutScreen: Story = {
  name: 'お届け・お支払い',
  render: screen('checkout'),
}

export const ConfirmAllTrapped: Story = {
  name: '最終確認(全部の罠に引っかかった注文)',
  render: screen('confirm'),
}

export const ConfirmAllAvoided: Story = {
  name: '最終確認(全部回避した注文)',
  render: screen('confirm'),
  args: cleanOrder,
}

export const CompleteScreen: Story = {
  name: '注文完了',
  render: screen('complete'),
}

// 実際のステージと同じく、商品詳細から注文完了まで通しで操作できる
export const FullStage: Story = {
  name: '通しプレイ',
  parameters: { controls: { disable: true } },
  render: () => (
    <TrapMartBuyOneShirt onGoal={action('onGoal')} onShowResult={action('onShowResult')} />
  ),
}
