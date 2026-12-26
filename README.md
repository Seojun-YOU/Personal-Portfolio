# Personal-Portfolio

유서준의 포트폴리오: https://seojun-you.github.io/Personal-Portfolio/

- `index.html`: 페이지. `projects.js`: 프로젝트 목록. 새 프로젝트는 `projects.js`에 한 덩어리를 넣으면 폴더, 대표 프로젝트, 게임에 나옵니다
- `games/`, `images/`: 브라우저에서 실행되는 프로젝트와 그림. `games/`는 원본 폴더에서 복사한 것이라 여기서 고치지 않습니다: 원본을 고친 뒤 `node tools/sync.mjs`
- `games/infinite-castle/infinite-castle.mp4`는 GitHub의 파일 한도(100MB) 때문에 원본(123MB)을 1080p로 줄인 것입니다
- 로컬에서 보기: `python3 -m http.server 8160`
- 언어: 왼쪽 아래 지구본 버튼으로 한국어와 영어를 바꿉니다(기본은 한국어, `?lang=en`을 붙이면 영어). 글을 고칠 때는 영어도 함께: `index.html`은 같은 요소의 `data-en`, 프로젝트는 `projects.js`의 `en`
