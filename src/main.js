import { createApp, nextTick } from 'vue';
import App from './App.vue';
import './style.css';

createApp(App).mount('#app');
const anchor = window.location.hash.slice(1);
if (anchor) {
  nextTick(() => document.getElementById(anchor)?.scrollIntoView());
}
