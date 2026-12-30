import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import '@fontsource-variable/sofia-sans';
import '@fontsource-variable/sofia-sans-extra-condensed';
import './style.css';
import Layout from './Layout.vue';

export default { extends: DefaultTheme, Layout } satisfies Theme;
