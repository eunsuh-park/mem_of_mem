# 노트 아카이브 웹 프로젝트

개인 노트 컬렉션을 위한 웹 애플리케이션입니다.

## 프로젝트 구조

```
mem_of_mem/
├── index.html          # 메인 HTML 파일
├── style.css           # CSS 메인 파일 (import만 포함)
├── script.js           # JavaScript 로직
├── pages/              # 페이지 폴더
│   ├── main.html       # 메인 콘텐츠 페이지
│   ├── about.html      # About 페이지
│   ├── year.html       # Year 페이지
│   ├── year.css        # Year 페이지 스타일
│   └── year.js         # Year 페이지 JavaScript
├── shared/             # 공유 리소스 폴더
│   ├── asset/          # 에셋 폴더
│   │   ├── css/        # CSS 스타일시트 폴더
│   │   │   ├── reset.css       # CSS 리셋
│   │   │   ├── common.css      # 공통 스타일
│   │   │   ├── desktop.css     # 데스크톱 전용 스타일 (1024px 이상)
│   │   │   ├── tablet.css      # 태블릿 전용 스타일 (690px ~ 1023px)
│   │   │   └── mobile.css      # 모바일 전용 스타일 (689px 이하)
│   │   ├── data/       # 데이터 파일
│   │   │   ├── note_data.csv   # 노트 데이터 (CSV)
│   │   │   └── note_data.json  # 노트 데이터 (JSON)
│   │   └── logo.png    # 로고 이미지
│   └── components/     # 컴포넌트 폴더
│       ├── footer.js   # Footer 컴포넌트
│       └── top-nav.js  # Top Navigation 컴포넌트
├── entities/           # 엔티티 폴더
│   └── images/         # 이미지 리소스
│       ├── note_cover/     # 노트 커버 이미지
│       ├── note_back/      # 노트 뒷면 이미지
│       ├── note_contents/  # 노트 내용 이미지
│       │   └── 03/         # 노트 내용 (노트 번호별 폴더)
│       │       ├── 2013/   # 연도별 폴더
│       │       ├── 2014/
│       │       ├── 2015/
│       │       └── 2016/
│       ├── signature.svg   # 서명 이미지
│       └── signature_L.svg # 서명 이미지 (Large)
├── README_v1.0.md      # 프로젝트 설명서 v1.0
└── README_v1.1.md      # 프로젝트 설명서 v1.1
```

## 기능

- **노트 갤러리**: 모든 노트를 카드 형태로 표시
- **노트 뷰어**: 클릭한 노트의 내용을 모달로 표시
- **페이지 네비게이션**: 노트 내 페이지 간 이동
- **반응형 디자인**: 모바일과 데스크톱 모두 지원
- **키보드 단축키**: 
  - `ESC`: 모달 닫기
  - `←`: 이전 페이지
  - `→`: 다음 페이지

## 사용 방법

1. `index.html` 파일을 웹 브라우저에서 열기
2. 노트 카드를 클릭하여 내용 확인
3. 모달에서 페이지 네비게이션 사용

## 기술 스택

- HTML5
- CSS3 (Flexbox, Grid, 애니메이션)
- 바닐라 JavaScript (ES6+)
- 반응형 웹 디자인

## 브라우저 지원

- Chrome (권장)
- Firefox
- Safari
- Edge

