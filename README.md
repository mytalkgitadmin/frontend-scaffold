# Frontend Scaffold

React + TypeScript 프로젝트를 위한 프론트엔드 스캐폴드 템플릿입니다.

## 📋 포함된 도구

### 코드 품질

- **TypeScript 5.9.3** - 타입 안정성
- **ESLint 9.39.2** - 코드 린팅 (Flat Config)
- **Prettier 3.4.2** - 코드 포매팅

### Git 워크플로우

- **Husky 9.1.7** - Git hooks 관리
- **Commitizen + cz-customizable** - 인터랙티브 커밋 메시지 작성
- **Commitlint** - 커밋 메시지 규칙 검증

### ESLint 플러그인

- `eslint-plugin-react` - React 린팅
- `eslint-plugin-react-hooks` - React Hooks 규칙
- `eslint-plugin-import` - import/export 구문 검증
- `eslint-plugin-simple-import-sort` - import 자동 정렬
- `eslint-plugin-prettier` - Prettier 통합

## 🚀 시작하기

### 1. 프로젝트 복사

```bash
# 이 템플릿을 새 프로젝트로 복사
cp -r frontend-scaffold my-new-project
cd my-new-project

# Git 초기화 (선택사항)
rm -rf .git
git init
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 프로젝트 구조 생성

```bash
# src 디렉토리 생성
mkdir -p src

# 첫 번째 컴포넌트 생성 예시
cat > src/App.tsx << 'EOF'
export const App = () => {
  return <div>Hello, World!</div>;
};
EOF
```

### 4. package.json 수정

프로젝트에 맞게 `package.json`의 다음 필드를 수정하세요:

```json
{
  "name": "your-project-name",
  "version": "1.0.0",
  "description": "Your project description"
}
```

## 📜 사용 가능한 스크립트

```bash
# 코드 린팅
npm run lint          # ESLint 실행
npm run lint:fix      # ESLint 자동 수정

# 코드 포매팅
npm run format        # Prettier로 코드 포매팅
npm run format:check  # 포매팅 검사만 수행

# 타입 체크
npm run type-check    # TypeScript 타입 검증

# 커밋
npm run commit        # Commitizen으로 인터랙티브 커밋

# Jira 연동
npm run jira:create   # Jira 이슈 생성
```

## 🔧 Git Hooks

Husky를 통해 다음 Git hooks가 자동으로 실행됩니다:

### Pre-commit

- `npm run lint` - 코드 린팅
- `npm run type-check` - 타입 체크

### Commit-msg

- Commitlint - 커밋 메시지 규칙 검증
- Jira 티켓 번호 검증 (설정된 경우)

### Prepare-commit-msg

- 커밋 메시지 템플릿 자동 적용

## 📝 커밋 메시지 규칙

이 프로젝트는 [Conventional Commits](https://www.conventionalcommits.org/) 규칙을 따릅니다.

### 커밋 타입

- `feat`: 새로운 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포매팅 (기능 변경 없음)
- `refactor`: 리팩토링
- `test`: 테스트 추가/수정
- `chore`: 빌드/설정 변경

### 커밋 예시

```bash
# Commitizen 사용 (권장)
npm run commit

# 또는 직접 작성
git commit -m "feat: 사용자 로그인 기능 추가"
git commit -m "fix: 로그인 버튼 클릭 이벤트 수정"
```

## 🎯 호환 가능한 프로젝트

이 템플릿은 다음 프로젝트 타입과 호환됩니다:

### ✅ 완벽 호환

- **Vite + React + TypeScript**
- **Create React App (CRA)**

### 설정 예시

#### Vite 프로젝트

```bash
npm install vite @vitejs/plugin-react react react-dom
npm install -D @types/react @types/react-dom
```

#### CRA 프로젝트

```bash
npm install react-scripts react react-dom
npm install -D @types/react @types/react-dom
```

## ⚙️ TypeScript 설정

### 주요 설정

- **Target**: ES2020
- **JSX**: react-jsx (React 17+ 자동 JSX 변환)
- **Module**: ESNext
- **Strict Mode**: 활성화
- **allowJs**: true (JS/TS 혼용 가능)

### 엄격한 타입 체크 옵션

- `noUnusedLocals` - 사용하지 않는 로컬 변수 금지
- `noUnusedParameters` - 사용하지 않는 매개변수 금지
- `noUncheckedIndexedAccess` - 인덱스 접근 시 undefined 체크 강제
- `noImplicitOverride` - override 키워드 명시 강제
- `noPropertyAccessFromIndexSignature` - 인덱스 시그니처 속성 접근 제한

## 🔍 ESLint 설정

### Flat Config (ESLint 9.x)

이 프로젝트는 ESLint 9.x의 새로운 Flat Config 형식을 사용합니다.

### 주요 규칙

- React 17+ JSX 변환 지원
- React Hooks 규칙 적용
- Import 구문 자동 정렬
- Prettier와 통합

## 🎨 Prettier 설정

### 주요 설정

- **printWidth**: 100
- **tabWidth**: 2
- **semi**: true
- **singleQuote**: true
- **trailingComma**: 'all'

## 📦 Jira 연동 (선택사항)

`scripts/jira/` 디렉토리에 Jira 연동 스크립트가 포함되어 있습니다.

### 설정 방법

1. `scripts/jira/jira-create-config.json` 수정
2. Jira API 토큰 설정
3. `npm run jira:create`로 이슈 생성

자세한 내용은 `scripts/jira/README.md`를 참고하세요.

## 🌿 브랜치 전략

### main 브랜치 (현재)

- React + TypeScript 범용 템플릿
- Vite, CRA 등 다양한 React 프로젝트 지원

### 향후 브랜치

- `nextjs` - Next.js 전용 설정 (예정)

## 📄 라이선스

이 프로젝트는 템플릿으로 자유롭게 사용 가능합니다.

## 🤝 기여

이슈나 개선 사항이 있다면 자유롭게 PR을 보내주세요.

---

**Happy Coding! 🚀**

테스트

테스트
