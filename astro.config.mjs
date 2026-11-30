import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.iuvene.mx',
  trailingSlash: 'always',
  integrations: [sitemap()],
  redirects: {
    '/redensificacion-con-hilos-pdo/': '/redensificion-con-hilos-pdo/',
    '/electroporador/': '/tratamiento-con-electroporador/',
    '/rejuvenecimiento-facial/': '/tratamientos/',
    '/botox-clinic-mazatlan/': '/rejuvenecimiento-con-toxina-botulinica/',
    '/about/': '/nosotros/',
    '/contact/': '/contacto/',
    '/en/aesthetic-clinic-mazatlan/': '/en/',
  },
});
