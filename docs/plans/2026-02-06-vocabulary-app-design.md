# 어휘장 앱 디자인 문서

**날짜:** 2026-02-06
**버전:** 1.0
**목적:** 개인용 단어 학습 앱

---

## 1. 개요

React + CDN 기반의 개인용 어휘장 앱. 단어 CRUD, 스마트 학습 시스템, 퀴즈 기능을 제공하며 LocalStorage로 데이터 영속성을 보장합니다.

---

## 2. 기술 스택

- **프레임워크:** React (CDN)
- **언어:** JavaScript (ES6+)
- **스타일링:** CSS (Glassmorphism)
- **데이터 저장소:** LocalStorage
- **빌드 도구:** 없음 (CDN 방식)

---

## 3. 프로젝트 구조

```
/home/willy/projects/word/
├── index.html              # 메인 HTML (React CDN 로드)
├── src/
│   ├── App.js              # 메인 컴포넌트 & 상태 관리
│   ├── components/
│   │   ├── WordList.js           # 단어 목록
│   │   ├── WordForm.js           # 추가/수정 폼
│   │   ├── SearchBar.js          # 검색 & 필터
│   │   ├── PriorityList.js       # 즐겨찾기 우선순위 목록
│   │   ├── QuizModal.js          # 학습 퀴즈
│   │   └── ImportManager.js      # 파일 임포트/관리
│   ├── hooks/
│   │   ├── useLocalStorage.js    # LocalStorage 훅
│   │   └── useDebounce.js        # 디바운스 훅
│   └── styles/
│       └── styles.css            # 전체 스타일
└── docs/
    └── plans/
        └── 2026-02-06-vocabulary-app-design.md
```

---

## 4. 데이터 모델

### 단어 객체
```javascript
{
  id: "uuid",              // 고유 ID
  word: "hello",           // 단어
  meaning: "안녕하세요",    // 뜻
  example: "Hello, how are you?",  // 예문
  category: "eng",         // 카테고리 (eng, jpn 등)
  isFavorite: false,       // 즐겨찾기 여부
  masteryLevel: 0,         // 암기 단계 (0-3)
  createdAt: 1234567890    // 생성일
}
```

### 전체 상태
```javascript
{
  words: [],                    // 단어 배열
  searchQuery: "",              // 검색어
  categoryFilter: "eng",        // 카테고리 필터
  showFavoritesOnly: false,     // 즐겨찾기만 보기
  quizMode: null,               // 퀴즈 모드 ('all' | 'favorites' | null)
  editingWord: null             // 수정 중인 단어
}
```

---

## 5. 핵심 기능

### 5.1 단어 관리 (CRUD)
- **추가/수정:** WordForm 컴포넌트로 실시간 입력
- **삭제:** 단어 카드에서 삭제 버튼
- **즐겨찾기:** 별표 버튼으로 토글

### 5.2 검색 & 필터링
- **실시간 검색:** 50ms 디바운스 적용
- **카테고리 필터:** eng, jpn 등
- **즐겨찾기 필터:** 즐겨찾기만 보기 토글

### 5.3 스마트 학습 시스템
- **우선순위 목록:** 암기 단계 낮은 순 + 즐겨찾기
- **요약/확장 모드:** 4개 / 20개 표시
- **가로 스크롤:** 한 줄 스크롤 인터페이스

### 5.4 학습 퀴즈
- **범위 선택:** 전체 / 즐겨찾기
- **플래시카드:** 클릭 시 앞면→뒷면 애니메이션
- **암기 완료:** 숙련도 증가 (masteryLevel 0→1→2→3)

### 5.5 데이터 관리
- **파일 임포트:** `단어/뜻` 형식 텍스트 파일
- **즐겨찾기 초기화:** 모든 즐겨찾기 해제
- **전체 삭제:** LocalStorage 초기화

---

## 6. 상태 관리

### App.js (메인 컴포넌트)
```javascript
function App() {
  const [words, setWords] = useLocalStorage('vocabulary-words', []);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("eng");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [editingWord, setEditingWord] = useState(null);
  const [quizMode, setQuizMode] = useState(null);

  // 필터링 로직
  const filteredWords = useMemo(() => {
    return words.filter(word => {
      const matchesSearch = word.word.includes(searchQuery) ||
                           word.meaning.includes(searchQuery);
      const matchesCategory = word.category === categoryFilter;
      const matchesFavorite = showFavoritesOnly ? word.isFavorite : true;
      return matchesSearch && matchesCategory && matchesFavorite;
    });
  }, [words, searchQuery, categoryFilter, showFavoritesOnly]);

  // 암기 단계별 정렬
  const sortedWords = useMemo(() => {
    return [...filteredWords].sort((a, b) => {
      if (a.masteryLevel !== b.masteryLevel) {
        return a.masteryLevel - b.masteryLevel;
      }
      return b.createdAt - a.createdAt;
    });
  }, [filteredWords]);

  // 핸들러 함수들...
  return (/* JSX */);
}
```

### Custom Hooks

**useLocalStorage.js**
- LocalStorage 자동 저장 (1초 디바운스)
- 초기값 로딩
- 에러 처리

**useDebounce.js**
- 지정된 시간(ms) 동안 대기 후 실행
- 검색 입력 최적화

---

## 7. UI 컴포넌트

### 7.1 WordList
- 단어 카드 리스트 렌더링
- 수정/삭제/즐겨찾기 버튼
- Glassmorphism 카드 디자인

### 7.2 SearchBar
- 검색 입력 (50ms 디바운스)
- 카테고리 셀렉트
- 즐겨찾기 필터 토글

### 7.3 PriorityList
- 즐겨찾기 + 암기 단계 낮은 순 정렬
- 4개 / 20개 표시 모드
- 가로 스크롤 레이아웃

### 7.4 QuizModal
- 플래시카드 (앞면: 단어, 뒷면: 뜻/예문)
- 뒤집기 애니메이션 (CSS transform)
- 암기 완료 / 다음 버튼

### 7.5 WordForm
- 단어, 뜻, 예문, 카테고리 입력
- 추가 / 수정 모드 지원
- 실시간 입력 최적화

### 7.6 ImportManager
- 파일 업로드 (`.txt` 형식)
- 즐겨찾기 초기화
- 전체 삭제

---

## 8. 스타일링

### Glassmorphism 디자인
```css
:root {
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
  --primary: #667eea;
  --text: #ffffff;
}

body {
  font-family: 'Inter', 'Noto Sans KR', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  margin: 0;
  padding: 20px;
}

.word-card {
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.word-card:hover {
  transform: translateY(-4px);
}
```

### 플래시카드 애니메이션
```css
.card-content {
  position: relative;
  width: 100%;
  height: 300px;
  transform-style: preserve-3d;
  transition: transform 0.6s;
  cursor: pointer;
}

.card-content.flipped {
  transform: rotateY(180deg);
}

.card-front, .card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.card-back {
  transform: rotateY(180deg);
}
```

### 반응형 디자인
```css
@media (max-width: 768px) {
  .word-list {
    grid-template-columns: 1fr;
  }

  .priority-scroll {
    overflow-x: auto;
    white-space: nowrap;
  }
}
```

---

## 9. 성능 최적화

### 9.1 렌더링 최적화
```javascript
// 무거운 렌더링을 requestAnimationFrame으로 분리
const [isRenderPending, setIsRenderPending] = useState(false);

useEffect(() => {
  if (isRenderPending) {
    requestAnimationFrame(() => {
      // DOM 업데이트
      setIsRenderPending(false);
    });
  }
}, [isRenderPending]);
```

### 9.2 DOM 다이어트
```javascript
// 리스트가 보이지 않을 때는 DOM 비우기
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver((entries) => {
    setIsVisible(entries[0].isIntersecting);
  });
  // 관찰 로직...
}, []);
```

### 9.3 하드웨어 가속
```css
.word-card {
  touch-action: manipulation;
  will-change: transform;
}
```

### 9.4 디바운스
- 검색 입력: 50ms
- LocalStorage 저장: 1000ms

---

## 10. 실행 방법

```bash
# 1. 브라우저에서 index.html 직접 열기
# (CDN 방식이므로 빌드 불필요)

# 2. 또는 간단한 로컬 서버
cd /home/willy/projects/word
python -m http.server 8000

# 3. 브라우저 접속
# http://localhost:8000
```

---

## 11. 구현 우선순위

1. **기본 구조:** index.html, App.js
2. **데이터 관리:** useLocalStorage, useDebounce hooks
3. **CRUD:** WordList, WordForm 컴포넌트
4. **검색/필터:** SearchBar 컴포넌트
5. **학습 시스템:** PriorityList, QuizModal
6. **데이터 관리:** ImportManager
7. **스타일링:** Glassmorphism CSS
8. **애니메이션:** 플래시카드 뒤집기
9. **최적화:** requestAnimationFrame, IntersectionObserver
10. **테스트:** 기능 테스트 및 버그 수정

---

## 12. 참고 문서

- vocabulary_manual.md: 원본 기능 상세 설명서
