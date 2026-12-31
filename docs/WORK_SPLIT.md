# Claude와 Codex의 이번 작업 분담

목표: 공용 정원을 편히 방문해 아이 곁에 머무는 경험을 다듬는다. 새 서비스나 화면을 다시 만들지 않는다.

## 병렬 작업표

| 담당 | 작업 | 수정 범위 | 작업 기록 |
| --- | --- | --- | --- |
| Claude | 방문·머무르기·돌아가기 문구 | dist/content.mjs | https://github.com/vibebob/cat-star-garden/issues/2 |
| Claude | 고양이·강아지의 실루엣과 작은 호흡 표현 | dist/animals.mjs | https://github.com/vibebob/cat-star-garden/issues/3 |
| Codex | 안부·신청·안내 패널을 읽을 때 이동·앉기/카메라 전환 멈추기 | dist/app.js, tests/flow.test.mjs | https://github.com/vibebob/cat-star-garden/issues/4 |

Claude 작업은 외부 Claude 세션에서 실행해야 한다. GitHub 이슈 생성으로 Claude가 자동 실행되거나 별도의 ChatGPT 에이전트가 실행되는 것은 아니다. 역할명 Claude/Codex를 실제 GitHub 계정의 assignee로 지정하지 않는다.

## Claude 시작 순서
1. AGENTS.md, CLAUDE.md 및 이 문서를 읽는다.
2. 준비된 claude/content-animals-review 브랜치를 확인한다. 이미 자신의 변경이 있다면 보존하고 최신 main을 병합한다. 원격 브랜치를 강제로 초기화하지 않는다.
3. 이슈 #2 문구 작업 후 #3 동물 표현을 진행한다. 같은 외부 세션에서 순서대로 작업해도 된다. 한 PR에 두 작업을 담거나 파일별로 나눠도 된다.
4. 새 기능이나 계약을 추가하지 않는다. COPY 키, SVG ID와 공개 함수를 유지하고 동작은 작은 호흡·몸짓 범위에 둔다.
5. npm run check, npm test를 실행하고 main 대상으로 PR을 제출한다. 실제 화면 확인 여부와 전/후 변경 의도를 적는다.
6. 읽기만 가능한 Claude 환경이라면 수정 가능한 환경으로 연결하거나 해당 파일의 패치를 전달한다. 토큰을 채팅에 붙이지 않는다.

## Codex 진행 순서
1. 준비된 codex/garden-next 브랜치에서 #4를 수정한다.
2. 모달 중 일시 정지, 닫은 뒤 재개, 앉은 상태 유지, 입력값 유지 테스트를 확인한다.
3. Claude 파일은 수정하지 않고 PR로 결과를 남긴다.
4. Claude의 PR이 도착하면 서로 다른 파일만 바뀌었는지 확인하고 통합한다. 계약이 바뀌면 해당 이슈에서 먼저 조율한다.
5. 코드 통합과 실제 사이트 배포는 구분해 안내한다. GitHub push는 자동 배포가 아니다.

## 공통 완료 조건
- 공용 정원 즉시 진입과 신청형 개인공간 방향 유지.
- 실제 신청 접수 서버·계정·실시간 멀티플레이는 추가하지 않음.
- 안부/신청 초안은 브라우저 저장이라는 안내 유지.
- AI 대화·방문 재촉·출석 보상 없음.
- 명시된 파일 외 수정이 필요하면 이유와 계약 영향을 PR에 기록.
- 사용자는 통합 후 따뜻함·편안함·조작의 어려움을 확인한다.

## Claude에 전달할 실행 요청

아래 요청과 저장소 주소를 Claude에게 전달한다.

> https://github.com/vibebob/cat-star-garden 저장소에서 AGENTS.md와 CLAUDE.md를 읽고, 이슈 #2(문구)와 #3(동물 표현)를 진행해줘. claude/content-animals-review 브랜치에서 dist/content.mjs와 dist/animals.mjs만 수정하고, 공개 함수·문구 키·SVG ID를 유지해줘. 정원·사람 이동·카메라·저장·배포는 Codex 담당이므로 수정하지 마. 완료 후 npm run check와 npm test 결과, 변경 전후 설명을 담아 main 대상 PR을 제출해줘.
