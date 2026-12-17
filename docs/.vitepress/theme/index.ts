import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import PostBox from './components/PostBox.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(PostBox),
    })
  },
}
