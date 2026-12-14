# 송림한의원 홈페이지

송림한의원의 진료과목, 진료시간, 오시는 길, 서류 발급을 안내하는 Astro 정적 사이트입니다. 프로젝트는 `site/`에 있습니다.

## 로컬 실행

Node.js 22.23.4 이상에서 저장소 루트 기준으로 실행합니다.

```sh
cd site && npm ci && npm run dev
```

로컬 주소는 `http://localhost:4321/songlim/`입니다.

## GitHub Pages 배포

`songlim032-dotcom/songlim`의 **Settings → Pages → Source**에서 **GitHub Actions**를 선택합니다. 이후 `main`에 push하면 `https://songlim032-dotcom.github.io/songlim/`에 자동 배포됩니다. **Actions** 탭에서도 배포를 수동 실행할 수 있습니다. [Astro 배포 가이드](https://v4.docs.astro.build/en/guides/deploy/github/)

## 자체 도메인으로 전환

1. **Settings → Pages → Custom domain**에 도메인을 등록하고 DNS를 설정합니다. DNS 확인 후 **Enforce HTTPS**를 켭니다. [GitHub Pages 도메인 설정 가이드](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
2. **Settings → Secrets and variables → Actions → Variables**의 저장소 변수에 `SITE_URL=https://자체도메인`, `BASE_PATH=/`를 설정하고 다시 배포합니다.
3. 새 주소에서 페이지와 이미지가 열리는지 확인하고 `robots.txt`와 `sitemap.xml`의 URL을 확인합니다.
