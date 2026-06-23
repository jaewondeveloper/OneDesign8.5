# OneDesign 8.5

One UI 8.5 스타일 웹 컴포넌트 라이브러리입니다. GitHub CDN으로 어디서든 불러와 쓸 수 있고, 로컬 `file://`에서도 동작합니다.

**저장소:** https://github.com/jaewondeveloper/OneDesign8.5

## CDN으로 바로 쓰기 (추천)

아래 두 줄만 HTML에 넣으면 됩니다. 별도 다운로드·서버 없이 인터넷만 있으면 됩니다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jaewondeveloper/OneDesign8.5@main/dist/onedesign.css">
<script src="https://cdn.jsdelivr.net/gh/jaewondeveloper/OneDesign8.5@main/dist/onedesign.js"></script>
```

```html
<!DOCTYPE html>
<html lang="ko" class="od85-page">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>내 웹앱</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jaewondeveloper/OneDesign8.5@main/dist/onedesign.css">
</head>
<body class="od85-page">

  <od85-loader size="3" speed="3.2"></od85-loader>
  <od85-button>확인</od85-button>
  <od85-checkbox checked></od85-checkbox>
  <od85-toggle></od85-toggle>

  <script src="https://cdn.jsdelivr.net/gh/jaewondeveloper/OneDesign8.5@main/dist/onedesign.js"></script>
  <script>
  // 설정 화면 스크롤 스냅:
  // OneDesign.initOneDesign({ loadCss: false, settingsScroll: true });
  </script>
</body>
</html>
```

특정 버전을 고정하려면 `@main` 대신 커밋 해시나 태그를 쓰세요.

```
https://cdn.jsdelivr.net/gh/jaewondeveloper/OneDesign8.5@main/dist/onedesign.js
https://cdn.jsdelivr.net/gh/jaewondeveloper/OneDesign8.5@v1.0.0/dist/onedesign.js
```

## 로컬에서 쓰기 (서버 불필요)

`dist/onedesign.js`와 `dist/onedesign.css`를 같은 폴더에 두고:

```html
<link rel="stylesheet" href="onedesign.css">
<script src="onedesign.js"></script>
```

## 데모

- GitHub Pages: `demo/index.html`
- 로컬: `demo/index.html` 더블클릭

## 컴포넌트

| 태그 | 설명 | 속성 |
|------|------|------|
| `<od85-loader>` | One UI 8 로딩 애니메이션 | `size`, `speed` |
| `<od85-button>` | M3 리플 효과 버튼 | `disabled` |
| `<od85-checkbox>` | 원형 체크박스 | `checked`, `disabled`, `name`, `value` |
| `<od85-toggle>` | 드래그 가능 토글 | `checked`, `disabled` |

### 설정 화면 (카드 + 스크롤 스냅)

```html
<header class="od85-header scrolled">...</header>
<div class="od85-large-title-container">
  <h1 class="od85-large-title">제목</h1>
</div>
<main class="od85-container">
  <div class="od85-card-group">...</div>
  <div class="od85-scroll-space-holder"></div>
</main>

<script>
  OneDesign.initOneDesign({ loadCss: false, settingsScroll: true });
</script>
```

`html`과 `body`에 `od85-page` 클래스를 추가하세요.

## API (`window.OneDesign`)

| 함수 | 설명 |
|------|------|
| `initOneDesign({ loadCss, settingsScroll, root })` | 초기화 |
| `initSettingsScroll(options)` | 설정 화면 스크롤 스냅 |
| `bindRipple(element)` | 단일 요소 리플 |
| `bindRippleAll(selector, root)` | 여러 요소 리플 |
| `loadStyles()` | CSS 수동 주입 |

## 개발

```bash
node scripts/build.js   # dist/ 및 demo/ 번들 재생성
```

## CSS 커스터마이징

```html
<style>
  :root {
    --od85-blue: #0066ff;
    --od85-bg: #ffffff;
  }
</style>
```
