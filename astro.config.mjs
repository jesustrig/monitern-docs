import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://jesustrig.github.io',
  base: '/monitern-docs/',
  integrations: [starlight({
    title: 'MoniTern',
    logo: { src: './public/monitern.svg' },
    favicon: '/monitern.svg',
    defaultLocale: 'root',
    locales: { root: { label: 'English', lang: 'en' }, es: { label: 'Español', lang: 'es' } },
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/jesustrig/monitern' }],
    customCss: ['./src/style.css'],
    components: {
      Head: './src/components/Head.astro',
      MarkdownContent: './src/components/MarkdownContent.astro',
    },
    expressiveCode: { defaultProps: { wrap: true, preserveIndent: false } },
    sidebar: [
      { label: 'Start here', translations: { es: 'Primeros pasos' }, items: ['index', 'overview', 'install', 'first', 'update'] },
      { label: 'Servers', translations: { es: 'Servidores' }, items: ['fleet', 'ssh', 'keys', 'connection'] },
      { label: 'Dashboard', translations: { es: 'Panel' }, items: ['panel', 'views', 'appearance'] },
      { label: 'Metrics', translations: { es: 'Métricas' }, items: ['cpu', 'memory', 'io', 'network', 'diagnostics'] },
      { label: 'Processes', translations: { es: 'Procesos' }, items: ['processes', 'process-history'] },
      { label: 'History and trends', translations: { es: 'Histórico y tendencias' }, items: ['history', 'coverage', 'compare', 'trends', 'forecast'] },
      { label: 'Alerts and incidents', translations: { es: 'Alertas e incidencias' }, items: ['alerts', 'incidents', 'notifications', 'maintenance', 'simulations', 'dashboard'] },
      { label: 'Carly', items: ['carly', 'prompts', 'reports', 'automation', 'tools'] },
      { label: 'Reference', translations: { es: 'Referencia' }, items: ['settings', 'advanced', 'storage', 'privacy', 'compatibility', 'help'] },
    ],
  })],
});
