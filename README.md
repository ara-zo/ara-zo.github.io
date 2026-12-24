# ara-zo.github.io

Jo A Ra의 커리어 포트폴리오. https://ara-zo.github.io

한 화면에 슬라이드 한 장씩, PPT처럼 아래로 넘기는 정적 페이지다. 빌드 도구 없이 HTML · CSS · JS만 쓴다.
글꼴 두 가지는 볼 때 CDN에서 받는다: Pretendard(jsDelivr), Silkscreen(Google Fonts). 못 받으면 시스템 글꼴로 보이고 배치는 그대로다.
색과 화면 구성은 사이드 프로젝트 [Token Pet](https://jara102.tistory.com/100)에서 가져왔다: 남보라 바탕, 코인 노랑, 펫 분홍, 민트, 영문·숫자 라벨의 픽셀 글꼴.

## 구조

```
index.html            슬라이드 전부 (<section class="slide" data-title="…">)
404.html              없는 주소 → 안내와 첫 화면 링크
assets/css/deck.css   색 토큰, 슬라이드 레이아웃, 인쇄(PDF) 스타일
assets/js/deck.js     점 목차, 진행 막대, 키보드 이동, 화면에 맞춰 줄이기
assets/img/           픽셀 그림(scene.svg, pet.svg, icon-*.svg), 링크 미리보기(og.png), 넣을 화면 캡처
.github/workflows/    main에 push하면 GitHub Pages로 배포
```

## 채워야 할 곳

### 이미지 칸 7개

점선 칸이 이미지 자리다. 파일을 `assets/img/`에 두고, `index.html`에서 그 칸의 주석 처리된 `<img …>` 한 줄을 풀면 된다. 넣으면 안내 글은 저절로 사라진다.

| 장 | 파일 이름 | 넣을 화면 |
| --- | --- | --- |
| 05 커머스 백엔드 | `commerce-bundle.webp` | 자사 쇼핑몰의 묶음 주문 화면 |
| 06 WMS 백엔드 | `wms-screen.webp`, `wms-inbound.webp` | 재고 실사 화면 |
| 07 사내 개발 포털 | `portal-map.webp` | 서비스 관계 지도 |
| 07 사내 개발 포털 | `portal-home.webp` | 서비스 현황·최근 배포와 장애 이력 (첫 화면) |
| 08 개발 문화 | `culture-pr-slack.webp` | PR 슬랙 알림 캡처 |
| 09 플랫폼 재구축 | `platform-home.webp`, `platform-products.webp`, `platform-shipping-before.webp`, `platform-shipping.webp` | 새로 런칭한 고객 화면, 배송비 계산기 리뉴얼 전후 |
| 14 사이드 프로젝트 | `token-pet.webp`, `token-pet-stats.webp`, `token-pet-pr.webp` | Token Pet 위젯: 돌보기·기록·PR 우편함 (600×780) |

- 05~09장의 칸은 옆 칸 높이를 따라가서 비율이 화면 크기마다 조금 달라진다(07장의 두 칸은 2:1 고정). 가로로 긴 캡처(16:10 안팎)가 잘 맞는다.
- 그림은 잘리지 않고 칸 안에 전부 보인다. 그림의 비율은 칸 크기를 바꾸지 않으므로, 세로로 긴 캡처를 넣으면 양옆이 비어 작게 보인다. 칸을 꽉 채우고 위쪽 기준으로 자르려면 그 `<figure class="shot">`에 `shot--cover`를 붙인다.
- 한 칸에 그림을 두 장 이상 넣으려면 `<img …>` 줄을 이어서 적고 그림마다 `data-caption`에 설명을 쓴다. ‹ › 단추, 밀기, ←·→로 넘긴다(`assets/js/shots.js`). PDF에는 첫 그림만 나온다. 비율이 비슷한 그림끼리 넣는다.
- 화면 캡처는 폭 1600px 이하의 WebP로 넣는다(`cwebp -q 84 -sharp_yuv -resize 1600 0 in.png -o out.webp`). 처음 올린 PNG 13장이 5.1MB였고 WebP로 0.6MB가 됐다. 바탕이 투명한 그림은 `-lossless`로 바꾼다. `og.png`는 링크 미리보기용이라 PNG로 둔다.
- 파일 이름은 바꿔도 된다. `<img src>`와 맞추면 된다. 회사 내부 화면은 공개해도 되는 범위인지 확인하고, 필요하면 가린 뒤 넣는다.
- 칸이 필요 없으면 그 `<figure class="shot">…</figure>`를 통째로 지운다.

### 이메일

마지막 장(연락처)의 `cover__links` 안 `mailto:` 줄에 있다. 주소를 바꿀 때는 `href`와 보이는 글자를 함께 고친다.

### 날짜에 따라 바뀌는 숫자

아래 숫자는 2026년 12월 기준이고 손으로 고친다. 레벨은 채운 연수, 막대는 다음 해까지 채운 개월 수(11/12)다.

- `<head>`: `og:description`의 "8년 11개월"
- 표지: "경력 8년 11개월", 위젯의 `LV.8`, `8Y 11M`(두 곳), 경력 막대의 `--v:91.7%`와 `aria-label`, "다음 레벨까지 1개월"
- 2장: 첫 줄의 "3년 3개월 · 재직 중"
- 3장: 머리의 "2023.10 — 재직 중", `3Y 3M`
- `assets/img/og.png`(링크 미리보기 그림): 표지를 찍은 그림이라 "경력 8년 11개월", `LV.8`, `8Y 11M`, "다음 레벨까지 1개월"이 그림 안에 그대로 있다. 표지 숫자를 고친 뒤 다시 찍어 같은 이름으로 덮어쓴다.
  - 찍는 법: 창을 1600×840으로 맞춰 표지를 찍고 1200×630으로 줄인다. 점 목차, 진행 막대, 장 번호, 아래쪽 키보드 안내는 가리고 찍었다.
  - 공유 서비스가 예전 그림을 기억하고 있으면 `<head>`의 `og:image`와 `twitter:image` 주소 끝에 `?v=2`처럼 붙여 새로 읽게 한다.

## 검색 노출

`index.html`과 `404.html`의 `<meta name="robots" content="noindex, …">`로 구글·네이버 검색 결과에 나오지 않게 한다. 링크로 공유했을 때의 미리보기(og·twitter 태그)는 배포된 주소와 `assets/img/og.png`를 공유 서비스가 읽을 수 있으면 그대로 나온다. `robots.txt`는 두지 않는다. 수집을 막으면 검색엔진이 noindex 태그를 읽지 못해 주소만 검색 결과에 남을 수 있다. 검색에 나오게 하려면 두 파일에서 그 줄을 지운다.

## 배포

`main`에 push하면 `.github/workflows/deploy.yml`이 `index.html`, `404.html`, `assets/`를 GitHub Pages에 올린다. 처음 한 번은 저장소의 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 바꿔 둔다.

## 로컬에서 보기

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 슬라이드 추가

`index.html`에 `<section class="slide" data-title="목차에 보일 이름">`을 넣는다. 번호, 점 목차, 진행 막대는 `deck.js`가 자동으로 채운다.

픽셀 글꼴(Silkscreen)에는 한글이 없다. `.px`, `.kicker`, `.label`에는 영문·숫자만 쓰고, 한글 라벨은 `.label--ko`를 붙인다.

## 조작

- `↓` `Space` `PageDown` 다음 장, `↑` `Shift+Space` `PageUp` 이전 장, `Home` `End`
- 브라우저 인쇄(⌘P / Ctrl+P) → PDF로 저장하면 슬라이드 한 장이 한 쪽(1600×900)이 된다. 배경색이 빠지면 인쇄 창에서 "배경 그래픽"을 켠다.
- 스크롤을 멈추면 가까운 장의 머리에 붙는다(스냅). 화면보다 긴 장에 스냅을 걸면 Chrome은 그 장 끝에서 휠이 멈추고 WebKit은 남은 부분을 건너뛰어서, 켜는 조건을 창 크기별로 나눴다.
  - 폭 1081px 이상, 높이 640px 이상: `deck.js`가 시작하면서 켠다. 한 화면에 안 들어가는 장은 `deck.js`가 그 장의 본문만 줄여 맞춘다(0.6배까지).
  - 폭 960~1080px, 높이 640px 이상: 본문이 한 칸으로 접혀 장이 길어진다. `deck.js`가 0.85배까지 줄여 보고 모든 장이 들어가면 켠다. 한 장이라도 안 들어가면 일반 스크롤로 본다.
  - 폭 960px 미만이거나 높이 640px 미만: 일반 스크롤.
- 키보드로 장을 넘기면 초점도 도착한 장으로 옮기고, 그 장의 머리 밑줄이 노랗게 바뀐다. 다음 Tab은 그 장의 첫 링크로, 그 장에 링크가 없으면 뒤에 오는 장의 첫 링크로 간다. 점 목차에 초점을 둔 채 넘기면 초점은 목차에 남는다.
- 스냅이 꺼진 폭끼리 창 폭을 바꾸면(폰을 돌릴 때 등) 보던 장의 같은 자리로 돌아간다.
- 스크립트가 꺼져 있어도 글은 전부 보인다. 등장 효과, 목차, 키보드 이동, 스냅, 장 번호 주소(`#s1` 등)가 빠진다.

## 만든 방식

`deck.js`와 배포 워크플로, 슬라이드 틀은 [KrongDev.github.io](https://krongdev.github.io)의 것을 가져와 고쳤다. `assets/img/`의 픽셀 그림은 `<rect>`만으로 그린 SVG다.
