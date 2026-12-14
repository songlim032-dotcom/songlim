# 송림한의원 홈페이지

송림한의원의 진료과목, 진료시간, 오시는 길, 서류 발급을 안내하는 Astro 정적 사이트입니다. 프로젝트는 `site/`에 있습니다.

## 로컬 실행

Node.js 22.23.4 이상에서 저장소 루트 기준으로 실행합니다.

```sh
cd site && npm ci && npm run dev
```

로컬 주소는 `http://localhost:4321/songlim/`입니다.

## GitHub Pages 배포

`songlim032-dotcom/songlim`의 **Settings → Pages → Source**에서 **GitHub Actions**를 선택합니다. `main`에 `site/`나 배포 워크플로의 변경이 들어오면 `site/dist/`의 빌드 결과를 `https://songlim032-dotcom.github.io/songlim/`에 자동 배포합니다. **Actions** 탭에서도 배포를 수동 실행할 수 있습니다.

이 GitHub 저장소에 push한 파일과 커밋 이력은 공개됩니다. `.gitignore`는 `site/`와 저장소 운영에 필요한 파일만 허용하므로 리서치·디자인 등 내부 작업 자료는 로컬에 보관합니다. 내부 자료의 버전 관리가 필요하면 별도 비공개 저장소를 사용하세요.

## 자체 도메인으로 전환

1. **Settings → Pages → Custom domain**에 도메인을 등록하고 DNS를 설정합니다. DNS 확인 후 **Enforce HTTPS**를 켭니다. [GitHub Pages 도메인 설정 가이드](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
2. **Settings → Secrets and variables → Actions → Variables**의 저장소 변수에 `SITE_URL=https://자체도메인`, `BASE_PATH=/`를 설정하고 다시 배포합니다.
3. 새 주소에서 페이지와 이미지가 열리는지 확인하고 `robots.txt`와 `sitemap.xml`의 URL을 확인합니다.

## 휴진 공지·공휴일 고치기 (휴대폰 가능)

진료 일정 공지와 공휴일은 `site/notices.json` 한 파일에 있습니다. 이 파일을 `main`에 커밋하면 몇 분 뒤 사이트에 반영됩니다. 쓰는 법은 파일 맨 위 `"_안내"`에 있습니다.

- **GitHub 앱·웹:** 저장소에서 `site/notices.json`을 열고 연필(Edit)을 눌러 고친 뒤 **Commit changes**를 눌러 `main`에 커밋합니다.
- **ChatGPT 등 AI에 맡길 때:** "`site/notices.json`의 notices에 12월 31일~1월 1일 휴진 공지를 추가해서 main에 커밋해 줘"처럼 파일 이름을 짚어 부탁합니다. 다른 파일은 고치지 않게 합니다.
- 공지 예시: `{ "title": "1월 2일(토) 휴진합니다", "body": "1월 4일(월)부터 진료합니다.", "from": "2026-12-28", "to": "2027-01-02", "closed": ["2027-01-02"] }`
- 공휴일에 진료하는 예시: `{ "title": "5월 5일 어린이날에도 진료합니다", "body": "오전 9시 – 오후 6시", "from": "2027-04-28", "to": "2027-05-05", "open": ["2027-05-05"] }`
- 공지는 기본으로 진료시간 상자 안(홈, 진료시간·오시는 길)에만 보입니다. 꼭 모든 페이지 맨 위에 띄워야 할 때만 `"top": true`를 넣습니다.
- 날짜 형식이 틀리거나 쉼표가 빠지면 빌드가 멈추고 사이트는 이전 모습 그대로 남습니다. **Actions** 탭에서 빨간 X를 눌러 오류 문장("site/notices.json을 고쳐 주세요: …")을 보고 고칩니다.
- 매년 6월쯤 다음 해 공휴일(우주항공청 월력요항)이 나오면 `holidays`에 추가합니다.
