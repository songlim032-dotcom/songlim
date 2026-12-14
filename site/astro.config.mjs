import { defineConfig } from 'astro/config';

export default defineConfig({
  // 자체 도메인으로 전환할 때 SITE_URL에 HTTPS 주소, BASE_PATH에 '/'를 설정합니다.
  site: process.env.SITE_URL || 'https://songlim032-dotcom.github.io',
  base: process.env.BASE_PATH || '/songlim',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'always',
});
