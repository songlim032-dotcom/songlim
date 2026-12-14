# 도메인 확정 후 할 일

- GitHub Pages의 Custom domain에 도메인을 등록하고 DNS를 연결한 뒤 Enforce HTTPS를 켠다.
- GitHub Actions 저장소 변수에 `SITE_URL`을 새 HTTPS 주소로, `BASE_PATH`를 `/`로 설정하고 다시 배포한다.
- 새 도메인에서 페이지와 이미지가 열리는지 확인하고 canonical, OG 이미지, `robots.txt`, `sitemap.xml`이 새 주소를 사용하는지 확인한다.
