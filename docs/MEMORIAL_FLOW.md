# 개인공간: 추모 페이지의 흐름과 연결 계약

담당: Claude. 디자인 기준은 03 "밤하늘 추모 페이지"다. 정원과 분리된 화면이며, 정원 진입 파일과의 연결은 GPT가 맡는다.

## 읽는 순서
1. 위쪽 막대: 정원으로 돌아가기, 소개·사진·편지 바로가기
2. 대표 사진 한 장, 이름, 짧은 소개
3. 함께한 장면: 사진을 누르면 크게 보고 넘길 수 있다
4. 편지: 쓰는 종이와 지난 편지
5. 아래쪽: 정원으로 돌아가기

03 시안의 탭은 한 페이지 안의 바로가기로 바꿨다. 모바일에서 내용을 찾아 오가지 않아도 되고, 시안의 메뉴 모습은 유지된다. 도연이 탭 전환을 원하면 바꿀 수 있는 제안이다.

## 연결 계약 (GPT용)
```js
import {initMemorial} from './memorial.mjs';
const memorial = initMemorial({root, storage, onClose});
memorial.open();   // 또는 memorial.open(pet)
```

| 이름 | 내용 |
| --- | --- |
| `root` | 빈 `<section id="memorial" hidden></section>`. `#app`의 형제로 `body` 바로 아래에 둔다 |
| `storage` | 기존과 같은 동기 `getItem/setItem` 객체 |
| `onClose()` | 버튼, Escape, `close()` 어느 쪽으로 닫아도 한 번 호출된다 |
| `pet` | 생략하면 샘플 보리. `{id, name, species, line?, about?, photos?, sample?}` |
| 반환값 | `{open(pet?), close(), isOpen()}` |

- `index.html`에 `<link rel="stylesheet" href="memorial.css">`를 추가한다.
- 열 때 GPT가 정원 이동을 멈추고 `#app`에 `inert`를 준다. `onClose`에서 `inert`를 풀고 위치, 앉은 상태, 초점을 복원한다.
- `about`은 `[{label, text}]`, `photos`는 `[{src, alt, caption, width?, height?}]`이다. 첫 사진이 대표 사진이 된다. 없는 항목은 화면에서 빠진다.
- 추모 페이지를 연결하면 기존 안부 패널(`memory-dialog`)은 열지 않는 것을 권한다. `initMemory`는 시작할 때 읽은 목록을 들고 있어서, 두 화면을 함께 쓰면 추모 페이지에서 남긴 편지를 덮어쓸 수 있다.
- 실행 예시는 `preview/memorial.html`에 있다.

## 저장
- `cat-star.notes.v1`, `{id,text,date}`, 최신순, 최대 100개, 300자를 그대로 쓴다. `memory.mjs`는 수정하지 않았다.
- 기존 안부가 편지로 그대로 보인다. 기록에 아이 식별자가 없으므로 붙이지 않는다. 아이가 여럿이 되면 편지가 섞이므로 그 전에 형식을 합의해야 한다.
- 쓰기 직전에 저장소를 다시 읽어 다른 탭에서 남긴 글을 덮어쓰지 않는다. 읽을 수 없는 저장소에는 쓰지 않는다.
- 저장에 실패하면 쓴 글을 남긴다. 지운 편지는 추모 페이지를 닫거나 새 편지를 남기기 전까지 되돌릴 수 있다.

## 문구
- 문구는 `memorial-content.mjs`에만 둔다. 이름은 `{name}`으로 넣는다.
- 보호자의 고백을 미리 써 두지 않는다. 예시는 장면으로 보여 준다.
- 방문 횟수, 빈 기록, 오래 오지 않은 것을 알리지 않는다.

## 아직 없는 것
- 사진과 영상 올리기, 소개 고치기, 서버 저장과 기기 간 동기화
- 샘플 사진은 디자인 시안에서 잘라 낸 생성 이미지라 해상도가 낮다. 가로 1600px 정도의 원본으로 바꾸면 좋다.
