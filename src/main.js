import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Import du fichier CSS pour appliquer les styles du cinéma
import './assets/cinema.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')