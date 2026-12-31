# 고양이의 별 · 별의 정원

아이들이 머무는 작은 별에 찾아가 잠시 함께 시간을 보내는 감성 UX 프로토타입.
공동 작업을 위한 모듈 분리를 유지하며, 공용 정원 즉시 진입과 개인공간 신청 초안을 추가했다.

## 공동 작업 저장소

https://github.com/vibebob/cat-star-garden

사용자 선택으로 공개 개발한다. Claude 담당은 문구와 동물 파일, Codex 담당은 정원·이동·카메라·저장·배포다. 작업 전 `AGENTS.md`와 `CLAUDE.md`를 읽고 별도 브랜치와 PR을 사용한다. 실제 이용자의 기록은 커밋하지 않는다.

## 실행

```sh
python3 -m http.server 8000 --directory dist
```

브라우저에서 http://localhost:8000 을 연다. ES 모듈을 사용하므로 index.html을 파일로 직접 열지 않는다. 설치나 빌드는 필요 없다.

검증은 Node.js 22 이상에서 실행한다.

```sh
npm run check
npm test
```

## 소스 구조

```text
cat-star-garden/
  AGENTS.md
  CLAUDE.md
  README.md
  package.json
  .gitignore
  .gitattributes
  .github/pull_request_template.md
  .openai/hosting.json
  dist/
    index.html       # Codex: 정원·방문자·화면 구조
    style.css        # Codex: 레이아웃·카메라·반응형
    app.js           # Codex: 방문·이동·앉기·모듈 연결
    state.mjs        # Codex: 순수 이동 함수·좌표
    content.mjs      # Claude: 화면 문구·접근성 표현
    animals.mjs      # Claude: 동물 SVG·호흡 동작
    memory.mjs       # Codex: 안부 저장·패널
    application.mjs  # Codex: 개인공간 신청 초안
  scripts/check.mjs
  tests/
    application.test.mjs
    state.test.mjs
    flow.test.mjs
    helpers/dom.mjs
    modules.test.mjs
    memory.test.mjs
  docs/
    GITHUB_SETUP.md
    CLAUDE_REVIEW.md
```

`AGENTS.md`에 파일별 입력·출력, 고정 함수·SVG ID·저장 형식과 브랜치 규칙이 있다. GitHub 연결은 `docs/GITHUB_SETUP.md`, Claude에게 전달할 과제는 `docs/CLAUDE_REVIEW.md`를 참고한다.

`dist/`는 생성물이 아닌 실제 소스이므로 Git에 포함한다. .git 이력·인증 정보·개인 안부 데이터는 ZIP에 포함하지 않는다. 이 저장소에는 실행 가능한 전체 소스와 공동 작업 문서가 포함된다.

## 현재 기능과 한계
2.5D SVG 화면이며 실제 3D 엔진·실시간 멀티플레이는 없다. 샘플 보리와 친구들이 쉬며 호흡에 가까운 작은 움직임을 보인다. 사람은 클릭/터치로 걷고 보리를 찾아 곁에 앉는다. 사진은 샘플 일러스트이며 업로드 기능은 없다.

안부는 기존 `cat-star.notes.v1` 키와 `{id,text,date}` 배열 형식으로 현재 브라우저에 최대 100개, 한 항목당 최대 300자를 저장한다. 서버 저장·백업·동기화는 없다. 서버가 아닌 브라우저에 저장되므로 소스를 다른 도메인에서 실행하면 기존 도메인의 기록을 자동으로 읽지 못한다. 같은 사이트 주소를 유지한 배포에서는 기존 저장 키를 계속 사용한다.

움직임 줄이기 설정과 풍경 일시정지를 지원한다. 오디오는 없다. 주요 행동은 키보드 버튼으로 가능하다.

## 검증 범위
자동 검사는 JS 문법, HTML 문구 바인딩, SVG 참조, 이동·안부 저장·패널 모듈 계약을 확인한다. 브라우저의 실제 레이아웃·애니메이션을 검사하는 E2E 테스트는 아니며 별도 시각 확인이 필요하다.

현재 Sites 배포 연결을 보존했다. GitHub push만으로 자동 배포되지는 않는다. 공개 범위 변경은 소스 리팩터링과 별도로 처리한다.

## 공용 정원과 신청 초안
처음 접속하면 바로 샘플 공용 정원이 열린다. 오른쪽 위 ‘우리 아이의 자리 신청하기’에서 이름·종류·좋아하던 자리·짧은 기억을 작성한다. 초안은 현재 브라우저에만 저장·복원·삭제된다. 신청 접수·운영자 전송·개인공간 발급은 아직 연결되지 않았다. 사진과 연락처도 수집하지 않는다.

브라우저 초안 키는 `cat-star.application-draft.v1`. 기존 안부 키는 그대로다. 작성 중 패널을 닫아도 현재 화면의 입력은 유지하지만, 저장하지 않고 새로고침하면 사라진다.

개발 변경 브랜치: `codex/garden-public-application`. GitHub 대상은 `vibebob/cat-star-garden`. 현재 Sites용 origin은 별도로 보존한다. GitHub의 최신 main을 확인하고 브랜치/PR로 작업하며 GitHub 연결과 사이트 배포는 별도 절차다.
