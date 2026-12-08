# YU MIN JI — 웹디자이너 포트폴리오

헤더 없이 한 번 쭉 내리면 다 보이는 원페이지 포트폴리오입니다. Vue 3 + Vite로 만들었습니다.

```
첫 화면 → Selected Work(대표작 6) → Archive(전체 작업, 분류 필터) → About(소개·경력) → Contact
```

썸네일을 누르면 페이지 이동 없이 작업 보기 창이 열립니다. 이 창에서 `←` `→` 키나 이전/다음 버튼으로 넘겨볼 수 있고, `Esc`로 닫습니다.

## 실행

```bash
npm install      # 처음 한 번
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 배포용 빌드 → dist 폴더
npm run preview  # 빌드 결과 미리보기
```

## 내용 고치기

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 이름, 첫 화면 문구, 메일, 전화, 소개, 툴, 경력, 자격증 | `src/data/profile.js` |
| 작업물 목록, 대표작 지정, 클라이언트·역할·연도·설명 | `src/data/works.js` |
| 분류 이름 (상세페이지 / SNS · 배너 / 편집 · 패키지) | `src/data/categories.js` |
| 색상, 여백, 버튼 스타일 | `src/styles/base.css` |

### 이력서 PDF
`public/resume.pdf`로 파일을 넣으면 "이력서 PDF" 버튼이 동작합니다. 버튼을 숨기려면 `profile.js`의 `resume`을 `''`로 비우세요.

### 대표작 바꾸기
`works.js`에서 보여줄 작업의 `featured`에 순서(1, 2, 3…)를 적고, 빠질 작업은 `0`으로 바꿉니다.

### 작업 설명 채우기
`client`, `role`, `year`, `description`을 채우면 작업 보기 창 왼쪽에 표시됩니다. 비워둔 항목은 자동으로 숨겨집니다.
`description`에서 줄을 바꾸려면 `\n`을 넣으세요.

### 새 작업 추가
1. `public/works/<영문-이름>/` 폴더를 만들고 이미지를 넣습니다.
   - `thumb.webp`: 정사각형 썸네일 (800×800 권장)
   - `01.webp`, `02.webp` …: 작업 이미지 (상세페이지는 위에서부터 순서대로)
2. `works.js`에 항목을 하나 추가합니다. 이미지의 `w`, `h`는 실제 픽셀 크기입니다. 화면이 로딩 중에 덜컹거리지 않게 자리를 잡아주는 값이에요.

```js
{
  slug: 'new-work',            // 폴더 이름과 같게
  title: '새 작업 이름',
  category: 'detail',          // 'detail' | 'sns' | 'editorial'
  sector: '식품',
  client: '', role: '', year: '', description: '',
  featured: 0,
  thumb: 'thumb.webp',
  images: [
    { file: '01.webp', w: 860, h: 2400 },
  ],
},
```

## 폴더 구조

```
public/works/        작업 이미지 (기존 Wix 사이트에서 이전, webp로 변환)
src/
  App.vue            섹션 배치 + 작업 보기 창 상태
  components/
    HeroSection.vue      첫 화면
    SelectedWork.vue     대표작
    ArchiveSection.vue   전체 작업 + 분류 필터 + 더 보기
    AboutSection.vue     소개·경력·자격
    ContactSection.vue   연락처 + 푸터
    WorkCard.vue         1:1 썸네일 카드
    WorkModal.vue        작업 보기 창
    SectionLabel.vue     섹션 제목줄 (선이 그어지는 애니메이션)
    ContactButtons.vue   메일·이력서 버튼
  directives/reveal.js   스크롤 등장 애니메이션 (v-reveal)
  data/                  내용 데이터
html/                    처음 와이어프레임 (참고용)
```

## 배포

GitHub Pages로 자동 배포됩니다. **`main` 브랜치에 push하면** GitHub Actions가 빌드해서 몇 분 안에 반영합니다.

- 사이트 주소: https://menthol24.github.io/ymj-portfolio/
- 배포 설정: `.github/workflows/deploy.yml`
- 진행 상황·실패 여부: 저장소의 **Actions** 탭
- 다시 배포만 하고 싶을 때: Actions 탭 → "GitHub Pages 배포" → **Run workflow**

처음 한 번은 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿔 둬야 합니다.

상대 경로(`base: './'`)로 빌드되므로 `/ymj-portfolio/` 같은 하위 경로에서도 그대로 동작합니다.
다른 정적 호스팅(Vercel, Netlify 등)을 쓰려면 `npm run build`로 생기는 `dist` 폴더를 올리면 됩니다.

기존 도메인(ymj-design.com)을 그대로 쓰려면 Settings → Pages → **Custom domain**에 도메인을 넣고, 도메인 관리 쪽 DNS를 GitHub Pages로 연결한 뒤 Wix에서 도메인 연결을 해제하면 됩니다.
