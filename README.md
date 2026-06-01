# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# EMO:TION

## 게임 소개

**EMO:TION**은 NPC의 말 속에 숨겨진 감정을 AI가 분석해주는 웹 미니게임입니다.

플레이어는 NPC의 대사를 확인하고, AI 감정 분석 결과를 바탕으로 반응을 선택합니다.  
처음에는 NPC의 감정을 분석하는 게임처럼 보이지만, 게임이 진행될수록 AI는 플레이어의 선택 패턴을 기록하고 분석하기 시작합니다.

결국 플레이어는 타인의 감정을 분석하는 것이 아니라, 자신의 감정 처리 방식을 분석당하게 됩니다.

---

## 핵심 콘셉트

> “당신은 NPC의 감정을 분석한다고 생각했습니다.  
> 하지만 EMO:TION은 처음부터 당신의 반응을 기록하고 있었습니다.”

---

## 플레이 방법

1. NPC의 대사를 확인합니다.
2. AI 감정 분석 결과를 읽습니다.
3. 상황에 맞는 반응을 선택합니다.
4. 선택에 따라 플레이어 성향 점수가 누적됩니다.
5. 마지막에 AI가 플레이어의 감정 처리 유형을 분석합니다.

---

## 주요 재미 요소

- 짧은 시간 안에 이해할 수 있는 직관적인 규칙
- NPC의 겉말과 숨겨진 감정의 차이를 해석하는 재미
- 게임 후반부에 드러나는 플레이어 분석 반전
- 선택에 따라 달라지는 최종 성향 결과
- AI 시스템을 연상시키는 네온 UI와 분석 연출

---

## 결과 유형

플레이어의 선택에 따라 다음과 같은 결과가 나올 수 있습니다.

- 감정 과부하형
- 감정 차단형
- 감정 통제형
- 진심 은폐형
- 균형형 번역자

---

## 기술 스택

- React
- Vite
- JavaScript
- CSS-in-JS

---

## 실행 방법

```bash
npm install
npm run dev
npm install html2canvas

## npm install이 안될경우 Power shell 정책에 대한 오류가 걸릴경우
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned


## 개발 환경 및 추가 프로그램

EMO:TION을 실행하거나 수정하기 위해 아래 프로그램 설치가 필요합니다.

### 필수 설치 프로그램

1. **Visual Studio Code**
   - 코드 편집용 프로그램
   - React 프로젝트 수정 및 실행에 사용

2. **Node.js LTS**
   - npm 명령어 사용을 위해 필요
   - React/Vite 프로젝트 실행에 사용

3. **Git**
   - GitHub에서 프로젝트를 내려받거나 업로드할 때 사용

---

### VS Code 추천 확장 프로그램

1. **ES7+ React/Redux/React-Native snippets**
   - React 코드 자동완성 지원

2. **Prettier - Code formatter**
   - 코드 자동 정리

3. **Error Lens**
   - 코드 오류를 화면에 바로 표시

4. **Auto Rename Tag**
   - JSX 태그 이름 자동 수정

5. **GitLens**
   - Git 변경 기록 확인에 도움

---

### 실행 전 확인 명령어

```bash
node -v
npm -v
git --version