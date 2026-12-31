# Claude 작업 안내

먼저 `AGENTS.md`, `docs/WORK_SPLIT.md`, `docs/CLAUDE_REVIEW.md`를 읽으세요.

이번 담당 작업은 GitHub 이슈 #2(문구)와 #3(동물 표현)입니다. 준비된 `claude/content-animals-review` 브랜치를 사용하고 기존 변경을 보존하세요.

담당 파일은 `dist/content.mjs`(문구)와 `dist/animals.mjs`(동물 그림·호흡 동작)입니다.
정원·이동·카메라·저장·배포 파일은 Codex 담당입니다. 공개 함수·문구 키·SVG ID를 유지하세요.

최신 main에서 `claude/content-animals-<주제>` 브랜치를 만들고, 변경 후 `npm run check`와 `npm test`를 실행한 다음 main 대상으로 PR을 여세요.

GitHub 저장소는 사용자 선택으로 공개입니다. 비밀 키, 실제 사진·안부·신청자 정보를 커밋하지 마세요.
현재 신청은 브라우저 초안 저장까지이며 실제 접수나 서버 보관으로 표현하지 마세요.
