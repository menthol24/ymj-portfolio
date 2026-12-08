import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/reveal.js'
import './styles/base.css'

createApp(App).directive('reveal', vReveal).mount('#app')
