import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { scoreStage } from '../engine/scoring'
import { trapmartBuyOneShirt } from '../stages/trapmart-buy-one-shirt'
import { initialOrder, triggeredTraps } from '../stages/trapmart-buy-one-shirt/definition'
import { ResultScreen } from './ResultScreen'

const { definition } = trapmartBuyOneShirt

const meta = {
  title: 'App/リザルト画面',
  component: ResultScreen,
  args: {
    stage: trapmartBuyOneShirt,
    result: scoreStage(definition, [], 42_000),
    onRetry: fn(),
  },
  argTypes: {
    stage: { control: false },
  },
} satisfies Meta<typeof ResultScreen>

export default meta

type Story = StoryObj<typeof meta>

export const AllAvoidedFast: Story = {
  name: '全部回避して速い(要注意顧客)',
  args: { result: scoreStage(definition, [], 42_000) },
}

export const AllAvoidedSlow: Story = {
  name: '全部回避して遅い(手強いお客様)',
  args: { result: scoreStage(definition, [], 95_000) },
}

export const NewsletterOnly: Story = {
  name: 'お金以外の被害だけ(メルマガのみ)',
  args: { result: scoreStage(definition, ['newsletter'], 48_000) },
}

export const AllTrapped: Story = {
  name: '全部引っかかった(VIP 会員)',
  args: { result: scoreStage(definition, triggeredTraps(initialOrder), 21_500) },
}
