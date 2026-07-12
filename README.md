# 포트폴리오 셋업

## 1. 프로젝트 생성

```bash
npx create-next-app@latest my-portfolio
```

옵션은 **TypeScript: Yes / App Router: Yes / `src/` 디렉토리: No / Tailwind: No**
(이 틀은 순수 CSS라서 Tailwind 없이 동작합니다. 이미 켰다면 그냥 두셔도 충돌 없어요.)

## 2. 파일 덮어쓰기

이 폴더의 파일들을 프로젝트 루트에 그대로 복사합니다.

```
app/layout.tsx
app/page.tsx
app/globals.css
components/Sidebar.tsx
components/ProjectCard.tsx
data/profile.ts
```

`@/` 경로 별칭은 create-next-app이 `tsconfig.json`에 기본으로 넣어줍니다.
안 된다면 아래를 확인하세요:

```json
"paths": { "@/*": ["./*"] }
```

## 3. 실행

```bash
npm run dev
```

## 4. 내 걸로 바꾸기

**`data/profile.ts` 하나만 고치면 됩니다.** 페이지 코드는 건드릴 필요 없어요.

- `profile` — 이름, 역할, 연락처, 구직 상태
- `projects` — 프로젝트 배열. `metric`은 **숫자 하나**로 임팩트를 보여주는 자리입니다. "2.4s → 0.6s" 처럼요. 없으면 억지로 만들지 말고 필드를 빼세요.
- `log` — 경력. `hash`는 7자리 아무 hex나 넣으면 됩니다. `current: true`가 붙은 항목에 `HEAD` 배지가 달립니다.
- `skills` — 기술 그룹

히어로 문구는 `app/page.tsx`의 `<h1>`에 직접 있습니다. 강조하고 싶은 단어를
`<span className="accent">`로 감싸면 코발트색이 됩니다.

## 5. 배포

GitHub에 push → [vercel.com](https://vercel.com)에서 레포 연결. 설정 없이 끝납니다.

---

## 디자인 노트

- **컬러**: bone `#E4E5E0` / ink `#15171C` / cobalt `#2340E8` / moss `#5F6B4A`
  코발트는 강조 한 곳에만 씁니다. 여기저기 뿌리면 힘이 죽어요.
- **타입**: IBM Plex Mono(디스플레이·데이터) + IBM Plex Sans KR(본문). 같은 패밀리라 섞여도 안정적이고, 한글이 지원됩니다.
- **구조 장치**: 경력은 `git log` 형식. 커밋 해시가 순서를 나타내므로 `01 / 02 / 03` 같은 장식용 번호가 필요 없습니다.
- **시그니처**: 프로젝트 카드에 마우스를 올리면 코발트가 아래에서 차오릅니다. 페이지에서 과감한 건 여기 하나뿐이고, 나머지는 조용하게 뒀습니다.
- 반응형(860px 브레이크포인트), 키보드 포커스 링, `prefers-reduced-motion` 모두 반영돼 있습니다.

## 다음에 붙이면 좋은 것

- `app/work/[slug]/page.tsx` — 프로젝트 상세. 문제 → 접근 → 결과 순으로.
- MDX 블로그
- `next/og`로 OG 이미지 자동 생성
