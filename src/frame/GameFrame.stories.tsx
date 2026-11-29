import type { Meta, StoryObj } from '@storybook/react-vite'
import { withGame } from '../../.storybook/decorators'
import { trapmartBuyOneShirt } from '../stages/trapmart-buy-one-shirt'
import { GameFrame } from './GameFrame'

// 外枠だけを確認するための、ダミーの中身
function DummyPage() {
  return (
    <div className="min-h-[80dvh] space-y-4 bg-white p-6 text-slate-700">
      <h1 className="text-xl font-bold">Example Page</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <div className="h-96 rounded bg-slate-100" />
    </div>
  )
}

const meta = {
  title: 'Frame/ゲーム内ブラウザ',
  component: GameFrame,
  decorators: [withGame(trapmartBuyOneShirt)],
  args: {
    domain: 'example-shop.example',
    path: '/some/page',
    title: 'Example Page | Example Shop',
    icon: '🧪',
    children: <DummyPage />,
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof GameFrame>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ダミーの中身',
}

export const LongPath: Story = {
  name: '長い URL',
  args: {
    path: '/checkout/confirm?ref=very-long-tracking-parameter-that-should-be-truncated&utm=ad',
    title: 'A very long page title that should be truncated in the tab | Example Shop',
  },
}
