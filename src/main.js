import { createApp } from 'vue'
import Toaster from '@meforma/vue-toaster'
import './style.css'
import App from './App.vue'
import reveal from './directives/reveal'

createApp(App)
  .use(Toaster, { position: 'bottom-right' })
  .directive('reveal', reveal)
  .mount('#app')
