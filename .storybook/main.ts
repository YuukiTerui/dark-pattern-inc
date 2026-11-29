import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  // ストーリーは各コンポーネントの隣に置く(docs/architecture.md)
  stories: ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
}

export default config
