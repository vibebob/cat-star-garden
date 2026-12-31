# Claude 작업 시작

이 저장소의 `AGENTS.md`를 먼저 읽어주세요.

## 담당 파일
- `dist/content.mjs`: 고정/상태별 한국어 문구와 접근성 안내.
- `dist/animals.mjs`: 동물 SVG 정의 및 호흡 CSS.

정원·방문자·이동·카메라·안부 저장·배포는 Codex가 담당합니다.

## 바로 전달할 요청
> 최신 main을 기준으로 claude/content-animals-review 브랜치를 만들어줘. AGENTS.md의 계약을 읽고 content.mjs와 animals.mjs만 검토해줘. 이번 단계에서는 기능이나 문구·그림을 바꾸지 말고 개선 제안부터 표로 정리해줘. 제안을 확정한 다음 담당 파일만 수정해줘. 공개 함수·COPY 키·동물 SVG ID·동작 제어 계약을 유지하고 npm run check와 npm test 결과를 PR에 적어줘. 정원·이동·카메라·저장·배포 파일은 수정하지 마.

GitHub 비공개 저장소 접근은 Claude 쪽에서도 별도로 연결해야 합니다. 같은 링크만 전달한다고 코드 수정 권한이 생기는 것은 아닙니다.

## 이번 검토 범위
공용 정원은 처음부터 열리고 개인공간은 신청으로 받는 흐름이다. 현재 신청 패널은 서버 전송 없이 기기 내 초안 저장까지만 구현한다. content.mjs의 application.* / applicationSaved 등 새 문구가 실제 접수로 오인되지 않는지, 보호자가 짧게 적고 돌아가기 편한지 검토한다. application.mjs의 저장 동작은 Codex 담당이다.
