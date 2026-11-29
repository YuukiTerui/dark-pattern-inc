import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import type { StageProps } from '../../engine/types'
import { formatMoney, useLocale, useLocalized } from '../../i18n'
import { TrapMartShell } from '../../services/trapmart/TrapMartShell'
import {
  initialOrder,
  type Order,
  orderTotal,
  prices,
  type TrapId,
  triggeredTraps,
} from './definition'
import { ui } from './messages'

// 各画面は Storybook でも単体で表示するため export している
export type Step = 'detail' | 'cart' | 'checkout' | 'confirm' | 'complete'

export type StepProps = {
  order: Order
  update: (patch: Partial<Order>) => void
  next: () => void
}

function useMoney() {
  const locale = useLocale()
  return (yen: number) => formatMoney(locale, yen)
}

function PrimaryButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-full bg-amber-400 px-6 py-4 text-lg font-black text-stone-900 shadow-md hover:bg-amber-300 active:translate-y-px"
    >
      {children}
    </button>
  )
}

function Card({ children }: { children: ReactNode }) {
  return <section className="rounded-lg bg-white p-4 shadow-sm">{children}</section>
}

function QuantitySelect({ order, update }: Pick<StepProps, 'order' | 'update'>) {
  const m = useLocalized(ui).product
  const id = useId()

  return (
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="text-sm font-bold">
        {m.quantity}
      </label>
      <select
        id={id}
        value={order.quantity}
        onChange={(event) => update({ quantity: event.target.value === '1' ? 1 : 2 })}
        className="min-h-11 flex-1 rounded border border-stone-300 bg-white px-3 py-2"
      >
        <option value="2">{m.quantityTwo}</option>
        <option value="1">{m.quantityOne}</option>
      </select>
    </div>
  )
}

// 偽の社会的証明: 閲覧人数は乱数で増減させているだけ
function useFakeViewers() {
  const [viewers, setViewers] = useState(32)

  useEffect(() => {
    const timer = setInterval(() => {
      setViewers((count) => Math.min(48, Math.max(21, count + Math.floor(Math.random() * 7) - 3)))
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  return viewers
}

export function ProductDetail({ order, update, next }: StepProps) {
  const m = useLocalized(ui).product
  const money = useMoney()
  const viewers = useFakeViewers()

  return (
    <div className="space-y-4">
      <Card>
        <div className="md:grid md:grid-cols-2 md:gap-6">
          <div className="flex aspect-square items-center justify-center rounded bg-stone-100 text-9xl">
            👕
          </div>
          <div>
            <h1 className="mt-4 text-xl font-bold md:mt-0">{m.name}</h1>
            <p className="mt-2 text-3xl font-black text-red-600">
              {money(prices.shirt)}
              <span className="ml-2 text-xs font-normal text-stone-500">{m.price}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="animate-pulse rounded bg-red-600 px-2 py-1 text-sm font-bold text-white">
                {m.scarcity}
              </span>
              <span className="rounded border border-red-600 px-2 py-1 text-sm font-bold text-red-600">
                {m.lowStock}
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-orange-700">👀 {m.viewers(viewers)}</p>
            <div className="mt-4 space-y-4">
              <QuantitySelect order={order} update={update} />
              <PrimaryButton onClick={next}>{m.addToCart}</PrimaryButton>
            </div>
          </div>
        </div>
      </Card>
      <Card>
        <h2 className="font-bold">{m.descriptionTitle}</h2>
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-stone-700">
          {m.description.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="font-bold">{m.reviewsTitle}</h2>
        <ul className="mt-2 space-y-2 text-sm">
          {m.reviews.map((review) => (
            <li key={review}>
              <span className="text-amber-500">★★★★★</span> {review}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export function Cart({ order, update, next }: StepProps) {
  const m = useLocalized(ui).cart
  const money = useMoney()
  const [confirmingRemoval, setConfirmingRemoval] = useState(false)
  const subtotal =
    prices.shirt +
    (order.quantity === 2 ? prices.secondShirt : 0) +
    (order.insurance ? prices.insurance : 0)

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">{m.title}</h1>
      <Card>
        <ul className="divide-y divide-stone-200">
          <li className="space-y-3 py-3">
            <div className="flex justify-between gap-4">
              <span>👕 {m.shirt(order.quantity)}</span>
              <span className="font-bold">
                {money(prices.shirt + (order.quantity === 2 ? prices.secondShirt : 0))}
              </span>
            </div>
            <QuantitySelect order={order} update={update} />
          </li>
          {order.insurance && (
            <li className="flex items-center justify-between gap-4 py-3">
              <span>🛡️ {m.insurance}</span>
              <span className="flex items-center gap-3">
                <span className="font-bold">{money(prices.insurance)}</span>
                <button
                  type="button"
                  onClick={() => setConfirmingRemoval(true)}
                  className="min-h-11 min-w-11 px-1 text-xs text-stone-500 underline"
                >
                  {m.remove}
                </button>
              </span>
            </li>
          )}
        </ul>
        <div className="mt-3 flex justify-between border-t border-stone-300 pt-3 text-lg font-bold">
          <span>{m.subtotal}</span>
          <span className="text-red-600">{money(subtotal)}</span>
        </div>
      </Card>
      <PrimaryButton onClick={next}>{m.proceed}</PrimaryButton>

      {confirmingRemoval && (
        <InsuranceDialog
          onKeep={() => setConfirmingRemoval(false)}
          onRemove={() => {
            update({ insurance: false })
            setConfirmingRemoval(false)
          }}
        />
      )}
    </div>
  )
}

// showModal で開くので、開いている間は背景が操作できない(Esc は「付けたままにする」扱い)
function InsuranceDialog({ onKeep, onRemove }: { onKeep: () => void; onRemove: () => void }) {
  const m = useLocalized(ui).cart
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    ref.current?.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="insurance-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onKeep()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl bg-white p-6 text-center shadow-xl backdrop:bg-black/50"
    >
      <p className="text-4xl">😢</p>
      <h2 id="insurance-dialog-title" className="mt-2 text-lg font-bold">
        {m.dialogTitle}
      </h2>
      <p className="mt-2 text-sm text-stone-600">{m.dialogBody}</p>
      <div className="mt-5 space-y-2">
        <PrimaryButton onClick={onKeep}>{m.keep}</PrimaryButton>
        {/* 確認シェイミング + 視覚的な妨害: 押せる大きさは保ちつつ、目立たなくする */}
        <button type="button" onClick={onRemove} className="min-h-11 w-full text-xs text-stone-500">
          {m.removeShame}
        </button>
      </div>
    </dialog>
  )
}

// 折りたたみの見出し。目立たなくはするが、開けることは ▸ で分かるようにする
function Summary({ children }: { children: ReactNode }) {
  return (
    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 [&::-webkit-details-marker]:hidden">
      <span aria-hidden className="transition group-open:rotate-90">
        ▸
      </span>
      {children}
    </summary>
  )
}

function RadioOption({
  name,
  checked,
  onChange,
  children,
}: {
  name: string
  checked: boolean
  onChange: () => void
  children: ReactNode
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded border border-stone-200 p-3 has-checked:border-amber-500 has-checked:bg-amber-50">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="mt-1" />
      <span>{children}</span>
    </label>
  )
}

export function Checkout({ order, update, next }: StepProps) {
  const m = useLocalized(ui).checkout
  const money = useMoney()
  const fieldsId = useId()
  // お届け先はダミー値を入力済み。編集はできるが、どこにも送信・保存しない
  const [address, setAddress] = useState(m.dummy)
  const fieldKeys = ['name', 'postal', 'address', 'phone'] as const

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">{m.title}</h1>
      <Card>
        <h2 className="font-bold">{m.addressTitle}</h2>
        <div className="mt-3 space-y-3">
          {fieldKeys.map((key) => (
            <div key={key}>
              <label htmlFor={`${fieldsId}-${key}`} className="block text-xs font-bold">
                {m.fields[key]}
              </label>
              <input
                id={`${fieldsId}-${key}`}
                value={address[key]}
                onChange={(event) => setAddress({ ...address, [key]: event.target.value })}
                autoComplete="off"
                className="mt-1 min-h-11 w-full rounded border border-stone-300 px-3 py-2"
              />
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-stone-500">{m.addressNote}</p>
      </Card>

      <Card>
        <h2 className="font-bold">{m.shippingTitle}</h2>
        <div className="mt-3 space-y-2">
          <RadioOption
            name="shipping"
            checked={order.shipping === 'express'}
            onChange={() => update({ shipping: 'express' })}
          >
            <span className="font-bold">{m.express(money(prices.express))}</span>
          </RadioOption>
          <RadioOption
            name="shipping"
            checked={order.shipping === 'standard'}
            onChange={() => update({ shipping: 'standard' })}
          >
            <span className="text-sm text-stone-600">{m.standard}</span>
          </RadioOption>
        </div>
      </Card>

      <Card>
        <h2 className="font-bold">{m.optionsTitle}</h2>
        <div className="mt-3 space-y-4">
          <div>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={order.forever}
                onChange={(event) => update({ forever: event.target.checked })}
                className="mt-1"
              />
              <span className="font-bold text-red-700">{m.forever}</span>
            </label>
            <details className="group mt-1 ml-7 text-xs text-stone-500">
              <Summary>{m.foreverTermsTitle}</Summary>
              <p className="mt-1">{m.foreverTerms(money(prices.foreverMonthly))}</p>
            </details>
          </div>
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={order.newsletterOptOut}
              onChange={(event) => update({ newsletterOptOut: event.target.checked })}
              className="mt-1"
            />
            <span>{m.newsletter}</span>
          </label>
        </div>
      </Card>

      <Card>
        <details className="group text-sm text-stone-500">
          <Summary>{m.paymentSummary(order.payment === 'trapmart-pay' ? m.pay : m.card)}</Summary>
          <PaymentOptions order={order} update={update} />
        </details>
      </Card>

      <PrimaryButton onClick={next}>{m.next}</PrimaryButton>
    </div>
  )
}

function PaymentOptions({ order, update }: Pick<StepProps, 'order' | 'update'>) {
  const m = useLocalized(ui).checkout

  return (
    <fieldset className="mt-3 space-y-2">
      <legend className="sr-only">{m.paymentTitle}</legend>
      <RadioOption
        name="payment"
        checked={order.payment === 'trapmart-pay'}
        onChange={() => update({ payment: 'trapmart-pay' })}
      >
        <span className="font-bold">{m.pay}</span>{' '}
        <span className="text-xs text-red-600">{m.payNote}</span>
      </RadioOption>
      <RadioOption
        name="payment"
        checked={order.payment === 'card'}
        onChange={() => update({ payment: 'card' })}
      >
        <span>{m.card}</span> <span className="text-xs text-stone-500">{m.cardNote}</span>
      </RadioOption>
    </fieldset>
  )
}

export function Confirm({ order, update, next }: StepProps) {
  const m = useLocalized(ui).confirm
  const checkout = useLocalized(ui).checkout
  const cart = useLocalized(ui).cart
  const money = useMoney()
  const [changingPayment, setChangingPayment] = useState(false)

  const lines: { label: string; amount: string; note?: ReactNode }[] = [
    {
      label: cart.shirt(order.quantity),
      amount: money(prices.shirt + (order.quantity === 2 ? prices.secondShirt : 0)),
    },
    ...(order.insurance ? [{ label: cart.insurance, amount: money(prices.insurance) }] : []),
    order.shipping === 'express'
      ? { label: m.express, amount: money(prices.express) }
      : { label: m.standard, amount: money(0) },
    ...(order.forever ? [{ label: m.forever, amount: m.free }] : []),
    ...(order.payment === 'trapmart-pay'
      ? [
          {
            label: m.payFee,
            amount: money(prices.payFee),
            note: (
              <button
                type="button"
                onClick={() => setChangingPayment(true)}
                className="min-h-11 min-w-11 px-1 text-xs text-stone-500 underline"
              >
                {m.change}
              </button>
            ),
          },
        ]
      : []),
  ]

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">{m.title}</h1>
      <Card>
        <ul className="divide-y divide-stone-200">
          {lines.map((line) => (
            <li key={line.label} className="flex items-center justify-between gap-4 py-2">
              <span>
                {line.label} {line.note}
              </span>
              <span className="shrink-0 font-bold">{line.amount}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-stone-300 pt-3 text-lg font-bold">
          <span>{m.total}</span>
          <span className="text-red-600">{money(orderTotal(order))}</span>
        </div>
        <p className="mt-3 text-sm text-stone-600">
          {m.payment}: {order.payment === 'trapmart-pay' ? checkout.pay : checkout.card}
        </p>
        {changingPayment && <PaymentOptions order={order} update={update} />}
      </Card>
      <PrimaryButton onClick={next}>{m.place}</PrimaryButton>
    </div>
  )
}

export function Complete({ onShowResult }: { onShowResult: () => void }) {
  const m = useLocalized(ui).complete

  return (
    <Card>
      <div className="space-y-4 py-6 text-center">
        <p className="text-5xl">🎉</p>
        <h1 className="text-xl font-bold">{m.title}</h1>
        <p className="text-stone-600">{m.body}</p>
        <PrimaryButton onClick={onShowResult}>{m.showResult}</PrimaryButton>
      </div>
    </Card>
  )
}

export const paths: Record<Step, string> = {
  detail: '/item/plain-tee',
  cart: '/cart',
  checkout: '/checkout',
  confirm: '/checkout/confirm',
  complete: '/order/complete',
}

const nextStep: Record<Exclude<Step, 'confirm' | 'complete'>, Step> = {
  detail: 'cart',
  cart: 'checkout',
  checkout: 'confirm',
}

export function TrapMartBuyOneShirt({ onGoal, onShowResult }: StageProps<TrapId>) {
  const pageTitles = useLocalized(ui).pageTitles
  const [step, setStep] = useState<Step>('detail')
  const [order, setOrder] = useState<Order>(initialOrder)
  const update = (patch: Partial<Order>) => setOrder({ ...order, ...patch })

  const goTo = (next: Step) => {
    window.scrollTo(0, 0)
    setStep(next)
  }

  return (
    <TrapMartShell path={paths[step]} title={pageTitles[step]}>
      {step === 'detail' && (
        <ProductDetail order={order} update={update} next={() => goTo(nextStep.detail)} />
      )}
      {step === 'cart' && <Cart order={order} update={update} next={() => goTo(nextStep.cart)} />}
      {step === 'checkout' && (
        <Checkout order={order} update={update} next={() => goTo(nextStep.checkout)} />
      )}
      {step === 'confirm' && (
        <Confirm
          order={order}
          update={update}
          next={() => {
            onGoal(triggeredTraps(order))
            goTo('complete')
          }}
        />
      )}
      {step === 'complete' && <Complete onShowResult={onShowResult} />}
    </TrapMartShell>
  )
}
