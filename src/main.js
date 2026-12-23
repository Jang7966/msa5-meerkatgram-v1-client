import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router.js'
import { createPinia } from 'pinia'

createApp(App)
.use(createPinia()) // Pinia 등록 
.use(router)    // vue-router를 사용하겠다고 등록하는 처리 
.mount('#app')
