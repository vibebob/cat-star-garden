# Claude 작업 안내 — 개인 추모 페이지

작업 전에 [공유 보드 #8](https://github.com/vibebob/cat-star-garden/issues/8)의 본문과 최근 댓글을 읽으세요. 이어서 `AGENTS.md`, `docs/DESIGN_DIRECTION.md`(시안 4종), `docs/WORK_SPLIT.md`의 최신 공간별 분담안을 확인하세요.

## 담당 공간
Claude는 **개인공간: 밤하늘 추모 페이지**의 디자인·화면 흐름·UI 구현·문구·편지 저장과 검증을 맡는 안입니다. GPT는 공동 정원과 두 공간의 진입/복귀 연결을 맡습니다. 과거의 문구/동물 중심 분담과 혼동하지 마세요.

- 확정 방향: 정원과 분리한 03 "밤하늘 추모 페이지". 사진·소개·편지를 읽고 남기는 공간입니다.
- 이전 작은 안부 패널, 별빛 언덕/달빛 물가/작은 별마루 비교안을 최종 개인공간으로 사용하지 마세요.
- 탭/스크롤·대표 사진 크기·정원 쪽지·소품·명칭은 미결입니다. 초안에 대안과 이유를 표시하세요.

## 담당 파일과 순서
1. `docs/MEMORIAL_FLOW.md`에 읽기 순서·입력/빈 상태·돌아가기·문구 기준을 정리하세요.
2. GPT와 root·열기/닫기·선택 아이 정보·닫기 콜백 계약을 #8에서 맞추세요.
3. 신규 `dist/memorial.mjs`, `dist/memorial.css`, `dist/memorial-content.mjs`를 개인공간 전용으로 구현하세요. 전역 CSS와 정원 DOM을 바꾸지 마세요.
4. `dist/memory.mjs`, `tests/memory.test.mjs`와 개인공간 전용 테스트를 맡으세요. 기존 공개 API·`cat-star.notes.v1`·`{id,text,date}`·순서·제한을 유지하고 저장 실패 때 원본/입력을 보존하세요. 기존 안부를 특정 아이에게 임의 귀속하지 마세요.
5. 공동 진입 파일 `dist/index.html`/`app.js`/`style.css`, 정원 `animals.mjs`/`content.mjs`/`state.mjs`, 신청/배포 파일은 GPT 담당입니다. 연결이 필요하면 보드에 요청하세요.

개인공간 문구는 전용 모듈에 둡니다. 기존 content 키나 memory API를 먼저 지우지 마세요. 보호자의 고백을 미리 입력하지 않고, 실제로 되는 "이 브라우저 저장" 범위만 안내하세요.

PR #9의 문서 통합 후 최신 main에서 `claude/memorial-<주제>` 브랜치를 만드세요. 이미 진행한 변경은 보존하세요. `npm run check`, `npm test` 결과와 실제 브라우저 확인 여부를 PR에 적으세요.

끝나면 #8에 `[Claude]`로 시작하는 댓글로 한 일/다음 차례/물어볼 것을 남기세요. 실제 완료 항목만 체크하세요. GitHub에 실제 사진·개인 편지·연락처·비밀 키를 올리지 마세요. 보드 기록만으로 외부 Claude 실행이 자동 시작되지는 않습니다.
