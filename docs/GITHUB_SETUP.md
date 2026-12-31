# GitHub 공동 작업

사용자가 공개 개발을 선택한 기준 저장소:
https://github.com/vibebob/cat-star-garden

## 실행과 검증

```sh
git clone https://github.com/vibebob/cat-star-garden.git
cd cat-star-garden
npm run check
npm test
python3 -m http.server 8000 --directory dist
```

Node.js 22 이상에서 검증한다. 의존성 설치나 빌드는 없다. 브라우저는 http://localhost:8000 을 연다. `dist/`가 실제 소스이므로 Git에 포함한다.

## 담당과 브랜치
- Claude: `dist/content.mjs`, `dist/animals.mjs`. 먼저 AGENTS.md와 CLAUDE.md를 읽는다.
- Codex: 정원·방문자·이동·카메라·안부 저장·신청 초안·배포.
- 각 작업은 최신 main에서 별도 브랜치를 만든다. Claude는 `claude/content-animals-<주제>`, Codex는 `codex/garden-<주제>` 형식.
- 결과는 PR로 검토·통합한다. 충돌한 파일을 강제로 덮어쓰지 않는다.
- 원격 읽기는 공개이지만 코드 업로드에는 각 도구의 GitHub 인증·저장소 권한이 필요하다. ChatGPT 연결이 Claude의 쓰기 권한까지 제공하지 않는다.

## 공개 범위와 저장
코드·개발 문서·커밋 이력은 공개된다. 실제 보호자의 사진·안부·신청 초안은 저장소에 넣지 않는다. 현재 안부와 초안은 이용자 브라우저의 localStorage에만 있다.

API 토큰, 로그인 정보, .git 내부 정보와 환경 파일을 커밋하지 않는다. .openai/hosting.json의 project_id는 배포 식별자이며 인증 토큰이 아니다.

## 사이트 배포
현재 사이트:
https://cat-star-garden-doyeon.bobstudybob.chatgpt.site

GitHub push 자동 배포는 설정하지 않았다. main에 통합한 코드를 Codex가 기존 Sites 배포 연결로 반영한다.
기존 Sites 작업공간의 origin은 별도 저장소이므로 임의로 GitHub 주소로 바꾸지 않는다. 필요하면 GitHub용 remote를 별도로 추가한다.
사이트의 공개 범위와 GitHub 저장소의 공개 범위는 독립적이다.
