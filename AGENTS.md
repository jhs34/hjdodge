# 형진할매 피하기 (`hjdodge`) 프로젝트 작업 규칙

> **새 대화에서도 자동 적용되는 프로젝트 규칙입니다.**

## 1. 필수 작업 · 배포 파이프라인 (`preview` 우선)

1. **사전 확인 후 착수**
   - 새로운 기능 추가, 구조 개편, 그래픽 단계 작업 등 의미 있는 변경을 시작할 때는 먼저 분석·계획을 사용자에게 설명하고 승인을 받은 뒤 구현합니다.
2. **구현·검증·배포는 항상 `preview` 먼저**
   - 코드 수정, 빌드 검증, 브라우저 QA, GitHub Pages 배포는 항상 **`preview` 브랜치** (`https://jhs34.github.io/hjdodge/preview/`)에서 먼저 진행합니다.
   - 매 작업 후 최소 검증 명령:
     ```bash
     npx tsc --noEmit && npm test && VITE_BASE=/hjdodge/preview/ npm run build
     ```
   - 프로덕션 번들에 디버그 훅이 섞이지 않았는지 확인:
     ```bash
     ! grep -q devScene dist/assets/*.js
     ```
3. **`main` 정식 배포 규칙 (임의 푸시 금지)**
   - 사용자의 **명시적인 승인/요청 없이는 절대 `main` 브랜치에 머지하거나 푸시하지 않습니다.**
   - 사용자가 `main` 반영을 요청하면, `preview`가 뒤처지지 않도록 반드시 **fast-forward 머지**로 배포합니다 (`--no-ff` 머지 커밋 생성 금지):
     ```bash
     git checkout main && git merge --ff-only preview && git push origin main && git checkout preview
     ```
   - 만약 예외적으로 `main`이 앞서 있다면, 작업 시작 전 `preview`에서 `git merge --ff-only main`으로 먼저 동기화합니다.

## 2. 기술 스택 & 아키텍처 불변 규칙

- **Vanilla TypeScript + Three.js + Vite** 구조를 유지합니다. (React / React Three Fiber(R3F) 전환 금지)
- 충돌 처리는 순수 AABB 기반([`resolveCircleVsWalls`](src/world/collision.ts))을 유지합니다. (`three-mesh-bvh` 미도입)
- **모바일 가로 환경 우선**으로 설계하고, 데스크탑 해상도에도 유동적으로 대응합니다.

## 3. 공포 3D 그래픽 & 프로젝트 스킬

3D 그래픽·조명·재질·후처리·시각 QA 작업 전 아래 프로젝트 로컬 스킬을 반드시 확인하고 따릅니다:

- [`.agents/skills/threejs-horror-art-direction/SKILL.md`](.agents/skills/threejs-horror-art-direction/SKILL.md) — 공포 아트 디렉션, `AgX` 단일 톤 매핑, `HalfFloatType` 컴포저, PBR·N8AO·손전등 규칙
- [`.agents/skills/threejs-horror-performance/SKILL.md`](.agents/skills/threejs-horror-performance/SKILL.md) — 모바일 WebGL 예산, 조명 풀링, 품질 프리셋(`off` / `medium` / `high`) 성능 규칙
- [`.agents/skills/threejs-visual-qa/SKILL.md`](.agents/skills/threejs-visual-qa/SKILL.md) — 데스크탑·모바일 시각 검증 체크리스트 및 게임감(Game Feel) 기준

핵심 확정 사양:
- 톤 매핑은 **`AgX`** 단일 적용 (`EffectComposer` 사용 시 `renderer.toneMapping = THREE.NoToneMapping`, 우회 시 `THREE.AgXToneMapping`).
- 기본 전역 Bloom은 사용하지 않습니다.
- `shadowQuality` 설정 연동:
  - `off`: 컴포저·N8AO 비활성화 (소프트웨어 WebGL 렌더러 포함)
  - `medium` (기본값): `N8AOPostPass` `halfRes: true` 활성화
  - `high`: `N8AOPostPass` 고품질 활성화

## 4. 커밋 전 필수 정리

- `npm run build` 실행 시 `prebuild` (`npm run scan-assets`)가 `public/assets/custom/manifest.json`의 `generatedAt` 타임스탬프를 갱신합니다.
- 커스텀 에셋을 실제로 추가·수정한 것이 아니라면, 커밋 전 반드시 원복합니다:
  ```bash
  git checkout -- public/assets/custom/manifest.json
  ```

## 5. 응답 및 진행 방식

- 사용자는 비전공자이므로 핵심 원리와 체감 변화를 쉬운 한국어로 간결하게 설명합니다.
- 다단계 작업은 한 단계 완료 후 `preview` 배포 및 확인을 거쳐 다음 단계로 넘어갑니다.
