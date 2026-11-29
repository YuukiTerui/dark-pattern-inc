import type { Preview } from '@storybook/react-vite'
import '../src/index.css'
import { withLocale, withRouter } from './decorators'

const preview: Preview = {
  // 後ろのデコレーターほど外側になる。LocaleProvider をいちばん外に置く
  decorators: [withRouter, withLocale],
  globalTypes: {
    locale: {
      description: '表示する言語',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: [
          { value: 'ja', title: '日本語' },
          { value: 'en', title: 'English' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    locale: 'ja',
    viewport: { value: 'pixel7', isRotated: false },
  },
  parameters: {
    // ゲームの画面はどれも全画面なので、余白なしで表示する
    layout: 'fullscreen',
    viewport: {
      // E2E テスト(playwright.config.ts)の端末と同じ大きさ
      options: {
        pixel7: { name: 'Pixel 7', styles: { width: '412px', height: '839px' }, type: 'mobile' },
        desktop: { name: 'Desktop', styles: { width: '1280px', height: '720px' }, type: 'desktop' },
      },
    },
  },
}

export default preview
