# 고양이의 별 — 공동 작업 계약

## 공유 보드 확인과 완료 보고
- 공유 보드: https://github.com/vibebob/cat-star-garden/issues/8
- 매 작업을 시작하기 전에 이슈 #8의 본문과 최근 댓글을 읽고, "GPT에게 요청", 확정된 결정, 담당과 진행 상태를 확인한다.
- 작업이 끝나면 같은 이슈에 `[GPT]`로 시작하는 댓글을 남긴다. Claude는 `[Claude]`, 도연은 `[도연]`으로 구분한다.
- 댓글은 아래 형식을 사용하며, 한 일에는 변경 파일·PR 링크·검증 결과·남은 일을 적는다. 구현, GitHub 병합, 사이트 배포 상태를 구분하고 확인하지 않은 완료를 주장하지 않는다.

```text
[GPT]
한 일:
다음 차례:
물어볼 것:
```

- 의견과 제안은 댓글에 남기고, 최종 결정은 도연이 한다. 제안을 확정된 요구사항으로 취급하지 않는다.
- 담당이나 진행 상태가 바뀌면 본문의 "지금 차례" 표와 해당 체크 항목을 실제 상태에 맞게 갱신한다. 다른 사람의 내용과 미완료 항목은 보존한다.
- 본문의 확정된 결정과 아래 구현 설명이 다르면 차이를 명시하고 관련 문서를 갱신한다. 기존 저장 데이터와 공개 함수 계약을 변경할 때는 별도로 조율한다.
- 보드를 읽거나 댓글을 남길 수 없으면 그 사실과 남은 기록을 사용자에게 알린다.
- 공개 보드와 저장소에 실제 사진, 개인 편지·안부 내용, 연락처, 비밀 키를 올리지 않는다.

## 목적과 현재 작업
아이들이 머무는 별에 찾아가 잠시 함께 시간을 보낸다. 정원은 아이 곁에 머무는 공간이고, 추모 페이지는 사진·소개·편지를 남기고 다시 보는 별도 공간이다. 이슈 #8에서 확정한 추모 페이지의 디자인 방향은 탐색 보드 03 "밤하늘 추모 페이지"다. 아래 파일별 계약은 현재 구현을 설명하며, 분리 화면은 후속 작업으로 반영한다.
디자인 근거와 확정/미결 구분은 `docs/DESIGN_DIRECTION.md`의 시안 4종에 기록한다. 정원의 따뜻한 입체 질감은 디자인 목표이며 구현 방식을 확정한 것은 아니다. 새 화면은 아직 후속 구현 대상이다.

## 이번 작업
PR #6·#7의 이전 안정화·문구·동물 작업은 완료 이력이다. 새 작업의 기준은 공유 보드 #8, 디자인 기록과 `docs/WORK_SPLIT.md`다.
- Claude: 추모 페이지 문구·흐름 초안(`docs/MEMORIAL_FLOW.md` 신규), `dist/content.mjs`, `dist/animals.mjs`.
- GPT: 모바일 안내 겹침·강아지 배치, 정원/추모 화면 구조와 연결, 이동·카메라·저장·배포. `dist/memorial.mjs`/`dist/memorial.css`는 후속 신규 파일 후보다.
- 확정된 분리·03 방향의 초안과 독립적인 배치 수정은 진행할 수 있다. 미결인 그림 구현·탭/스크롤·쪽지·소품·명칭은 도연 결정 후 구현한다.
- Claude와 GPT가 새 COPY 키·DOM 요소·함수 계약을 보드에서 맞추고 순서대로 통합한다. 외부 Claude 세션은 이 문서나 이슈 작성으로 자동 실행되지 않는다.
- 기존 안부 키 `cat-star.notes.v1`와 `{id,text,date}`를 편지 화면에서도 유지한다. 기존 기록에 없는 아이 식별자를 임의 부여하지 않는다.
- 오래된 `docs/PUBLIC_GARDEN_CHANGE.md`는 공용 정원/신청 초안 단계의 이력이다. 새 추모 화면의 범위는 디자인 기록과 작업 분담을 따른다.

## 담당 경계
| 담당 | 수정 파일 | 책임 |
| --- | --- | --- |
| Claude | `dist/content.mjs` | 한국어 문구, 접근성 안내, 저장 성공·실패 표현 |
| Claude | `dist/animals.mjs` | 동물 SVG 그림과 호흡 애니메이션 |
| Codex | `dist/index.html`, `dist/style.css` | 정원·방문자 구조, 카메라·배치·반응형 화면 |
| Codex | `dist/app.js`, `dist/state.mjs` | 방문·걷기·앉기 상태, 좌표와 이동, 모듈 연결 |
| Codex | `dist/application.mjs` | 신청서 작성·로컬 초안 저장·복원·삭제 |
| Codex | `dist/memory.mjs` | 안부 저장 형식, 패널 DOM 연결, 저장·삭제 실패 처리 |
| Codex | `.openai/hosting.json`, 배포 작업 | 기존 Sites 연결과 배포, 현재 공개 범위 유지 |
| Claude | `docs/MEMORIAL_FLOW.md` (후속 신규) | 추모 페이지 흐름·문구 초안과 미결 대안 |
| Codex | `dist/memorial.mjs`, `dist/memorial.css` (후속 신규 후보) | 추모 화면 구현. 계약 합의 후 추가 |
| 변경 작성자 | 관련 `tests/`, 문서 | 변경 범위 검증 및 계약 영향 설명 |

이름은 작업 역할이며 GitHub 계정명이 아니다. 다른 담당 파일의 수정이 필요하면 먼저 PR에 이유와 계약 변경을 적는다. 두 사람이 같은 파일을 동시에 수정하지 않는다.

## 파일별 입력·출력

### `dist/content.mjs` — Claude
- `COPY.static: Record<string,string>`: HTML의 `data-copy` 및 `data-copy-attr-*`에 대응하는 고정 문구. 기존 키를 삭제하거나 이름을 바꾸지 않는다.
- `COPY.dynamic: Record<string,string>`: `app.js`와 `memory.mjs`가 상태 전환에 사용하는 문구.
- `applyCopy(document: Document): void`: 입력 DOM에 `textContent`와 해당 속성으로 문구를 적용한다. 누락된 키는 오류. 새로운 UI/이벤트/저장 처리를 만들지 않는다.
- `formatCopy(template: string, values: Record<string,unknown>): string`: `{preview}` 같은 이름표를 평문으로 치환한다. 지정하지 않은 이름표는 그대로 둔다.
- 초기 문구와 상태 전환 문구가 같은 뜻이면 함께 수정한다. 예: `sit.text`와 `dynamic.sit`, `scene-heading.text`와 `dynamic.gardenTitle`.
- `dynamic.deleteNoteAria`의 `{preview}` 이름표를 유지한다. HTML 문자열을 넣지 않는다. 줄바꿈 위치는 HTML `<br>`로 고정되어 있으므로 필요하면 Codex에 요청한다.

### `dist/animals.mjs` — Claude
- `ANIMAL_DEFS: string`: SVG `<defs>` 안에 설치할 SVG 마크업. 외부 이미지·스크립트·네트워크 참조를 넣지 않는다.
- `ANIMAL_MOTION_CSS: string`: 동물 전용 CSS 문자열. `.cat-breathe`, `.dog-breathe`, `@keyframes breathe`만 담당한다.
- `mountAnimals({defs: SVGDefsElement, document: Document}): void`: 정의와 `<style id="animal-motion">`을 한 번 설치한다. 반복 호출해도 중복 설치하지 않는다.
- 고정 공개 SVG ID: `cat-art`, `dog-art`. 내부 그라디언트 `fur`, `animal-cream`도 같은 파일에서 제공한다. 이름 충돌을 피한다.
- 그림 원점은 방석의 중심이며 대략 x=-65..65, y=-55..30 범위. 정원과 개인공간의 `<use>`가 같은 그림을 재사용한다. 큰 실루엣 변경은 클릭 범위와 방석 크기를 담당하는 Codex와 조율한다.
- `.paused`와 `.reduced` 및 `prefers-reduced-motion`의 기존 상위 제어를 존중한다. 타이머·이동 상태·카메라·표시 문구를 여기서 제어하지 않는다.
- 위치, 동물 수, 이름표, 클릭 범위는 `index.html`/`app.js`의 계약이다. 새 동작·배회·다가오기 기능은 이번 분리에 추가하지 않는다.

### `dist/memory.mjs` — Codex
- `KEY: string`: 반드시 `cat-star.notes.v1`. 기존 이용자의 데이터를 계속 읽는다.
- `readNotes(storage: Pick<Storage,'getItem'>): {notes: Note[], ok: boolean}`: 배열을 읽고 잘못된 레코드를 제외하여 최대 100개를 반환한다. 저장소 접근/JSON 실패는 `{notes:[],ok:false}`.
- `writeNotes(storage: Pick<Storage,'setItem'>, notes: Note[]): boolean`: 기존 JSON 배열 형식 그대로 저장. 실패는 `false`. 호출자가 유효한 배열을 넘긴다.
- `Note = {id: string, text: string, date: string}`. date는 파싱 가능한 날짜 문자열, 작성 시 ISO. 내용은 최대 300자. 키·필드·정렬을 바꾸는 마이그레이션을 하지 않는다.
- `initMemory({elements, storage, document, createId?, now?}): {open():void}`: 현재 기록을 불러와 패널을 연결한다. 앱 부팅 때 한 번 호출한다.
- `elements`: `dialog: HTMLDialogElement`, `list: HTMLUListElement`, `empty: HTMLElement`, `status: HTMLElement`, `form: HTMLFormElement`, `input: HTMLTextAreaElement`.
- `storage`: 동기 `getItem/setItem` 객체. 읽기 불가 환경도 전달할 수 있고 실패를 표시한다.
- `createId?: ()=>string` 기본 `crypto.randomUUID`, `now?: ()=>string` 기본 ISO 현재 시각. 테스트에서 주입한다.
- `open()`은 기존 dialog를 연다. 패널 바깥 클릭/닫기는 `app.js`와 HTML form이 담당한다.
- 초기화는 폼 submit을 연결한다. 성공한 저장/삭제만 UI 데이터에 반영하고, 실패한 작성문은 보존한다. 글은 `textContent`로만 출력한다.
- 문구는 `content.mjs`에서 읽는다. 네트워크, 서버, 사용자 계정, 정원 상태를 바꾸지 않는다.

### `dist/application.mjs` — Codex
- `APPLICATION_KEY = 'cat-star.application-draft.v1'`: 안부 기록과 독립적인 브라우저 초안 키.
- `normalizeDraft(value: unknown): ApplicationDraft|null`: 이름 1..20자, 종류 cat/dog, 자리 최대100자, 기억 최대300자를 검사하고 앞뒤 공백을 정리한다.
- `ApplicationDraft = {name:string, species:'cat'|'dog', place:string, story:string}`. 사진·연락처·사용자 계정은 포함하지 않는다.
- `readApplicationDraft(storage): {draft:ApplicationDraft|null,ok:boolean}`: 없으면 정상 빈값. 손상/접근 실패는 ok=false이며 원본을 지우지 않는다.
- `saveApplicationDraft(storage,value): {ok:true,draft}|{ok:false,reason:'invalid'|'storage'}`: 검증한 초안만 저장한다. 서버 전송은 없다.
- `clearApplicationDraft(storage): boolean`: 해당 초안 키만 삭제. 다른 기록은 유지.
- `initApplication({elements,storage}): {open():void}`: `elements`는 dialog, form, name/input, species/select, place/input, story/textarea, clear/button, status/live-region. storage는 getItem/setItem/removeItem 제공. 앱 부팅 시 한 번 호출한다.
- `open()`은 작성 중인 내용을 보존한 채 dialog를 연다. submit은 실제 접수가 아니라 로컬 초안 저장이다. 저장·삭제 실패 시 입력을 보존한다.
- 모든 문구는 content.mjs에서 읽는다. 신청 완료·운영자 전송·개인공간 발급으로 오인시키지 않는다. 접수 API 도입 시 별도 계약 필요.

### `dist/state.mjs` — Codex
- `PET: {x:number,y:number}`, `SEAT: {x:number,y:number}`: 정원 viewBox 기준 좌표.
- `clampToGarden(x:number,y:number): {x:number,y:number}`: 목적지를 보행 가능한 타원 안으로 제한한다. 유효하지 않은 값은 SEAT 반환.
- `stepToward(position, target, dtSeconds, speed=100): {x,y,arrived:boolean}`: 한 프레임 이동. dt를 0..0.05초로 제한하고 목적지를 넘지 않는다.
- DOM/저장/문구/동물 그림과 독립적인 순수 함수. 기존 이동 수치 유지.

### `dist/app.js` — Codex
- 입력: 위 모듈, `index.html`의 ID·SVG 좌표계, 브라우저 이벤트.
- 출력: 방문 상태(`intro`, `explore`, `sitting`), 사람 위치, 카메라 CSS 클래스, 모달 열기 및 스크린리더 안내.
- 시작 순서: `applyCopy` → `mountAnimals` → DOM 조회와 `initMemory`/`initApplication` → 방문 이벤트 연결. 최초 모드는 explore(공용 정원). intro는 돌아갈 때의 인사 화면이다.
- 이 파일에서 한국어 문구, 동물 path/CSS, localStorage 레코드를 직접 정의하지 않는다.

### `dist/index.html`, `dist/style.css` — Codex
- 입력: UI 구조, SVG 정원과 방문자, content 바인딩 키, 동물 정의 ID.
- 출력: 메인 화면·정원·개인공간의 DOM/SVG 및 반응형 배치·카메라 전환.
- 문구는 `data-copy="key"` 또는 `data-copy-attr-aria-label="key"` 등으로 연결한다. 동물은 `<use href="#cat-art">`/`#dog-art`로 참조한다.
- 사람 그림은 동물 모듈의 범위가 아니다. 정원용 공통 그라디언트는 그대로 유지한다.
- pause/reduced/motion 설정 및 버튼 접근성을 유지한다.

### 나머지 파일
| 파일 | 입력 | 출력/역할 |
| --- | --- | --- |
| `package.json` | npm 명령 | 설치 없는 `check`/`test` 실행. 런타임 의존성 없음 |
| `scripts/check.mjs` | dist 소스와 모듈 | JS 문법·문구 키·SVG 참조 검사, 실패 시 nonzero |
| `tests/*.test.mjs` | 공개 함수 및 작은 DOM/Storage 대역 | 이동·저장·패널·모듈 계약 테스트, 실제 브라우저 검증은 아님 |
| `.openai/hosting.json` | 기존 Site ID와 정적 경로 | 현재 사이트 배포 연결. GitHub push가 자동 배포를 뜻하지 않음 |
| `.gitignore`, `.gitattributes` | Git 파일 | 로컬 비밀·캐시 제외, 텍스트 줄바꿈 일관성. dist는 소스이므로 추적 |
| `.github/pull_request_template.md` | 변경 작성자의 설명 | 수정 범위·검증 결과를 담은 PR 설명 |
| `README.md`, `docs/*.md` | 현재 구현과 작업 계약 | 실행·GitHub 연결·Claude 작업 안내. 소스 동작을 제어하지 않음 |

## 브랜치와 검증
- 최신 main에서 `claude/content-animals-<주제>` 또는 `codex/garden-<주제>` 브랜치를 만든다.
- main에 동시에 직접 push하거나 다른 담당의 변경을 덮어쓰지 않는다. PR로 합친다. force push를 기본 해결책으로 사용하지 않는다.
- 변경 후 `npm run check`, `npm test` 실행. 실제 브라우저 확인 여부를 별도로 적는다.
- Claude는 공개 함수명·인수·반환형·SVG ID를 고정한 채 문구와 그림·동작 내용만 수정한다.
- 실제 배포는 Codex가 현재 Sites 연결로 수행한다. GitHub 공유와 사이트 공개 범위는 별개다.
- API 토큰, 로그인 정보, 개인 안부·사진, .git 내부 정보를 내보내지 않는다.
