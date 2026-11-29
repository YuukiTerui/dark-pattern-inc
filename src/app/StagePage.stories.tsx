import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { trapmartBuyOneShirt } from '../stages/trapmart-buy-one-shirt'
import { TaskIntro } from './StagePage'

const meta = {
  title: 'App/ミッション表示',
  component: TaskIntro,
  args: {
    stage: trapmartBuyOneShirt,
    onStart: fn(),
  },
  argTypes: {
    stage: { control: false },
  },
} satisfies Meta<typeof TaskIntro>

export default meta

type Story = StoryObj<typeof meta>

export const TrapMart: Story = {
  name: 'TrapMart: T シャツを 1 枚だけ買う',
}
