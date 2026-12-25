/* 프로젝트 목록: 여기만 고치면 대표 프로젝트, 폴더, 게임이 모두 바뀝니다.
   새 프로젝트는 그 묶음(group)의 맨 위에 넣으세요. 순서 = 화면에 보이는 순서입니다.
     id        영어 소문자 (겹치지 않게). 주소 뒤에 #p-<id>를 붙이면 그 창이 바로 열립니다
     group     "personal" 또는 "nvidia"
     name, sub, emblem        폴더 이름, 아래 작은 글씨, 폴더 앞면의 짧은 글자
     meta, subtitle           창 맨 위의 한 줄, 이름 아래 부제
     thumb, thumbAlt          images/ 안의 그림과 그 설명 (없으면 생략)
     problem, action, result  왜 만들었나 · 한 일 · 결과 (**굵게**)
     tags                     기술 태그
     play, playLabel          실행 주소와 버튼 글 (없으면 버튼도 없음)
     links                    그 밖의 링크 [{ label, href }]
     featured: "한 줄"         있으면 대표 프로젝트에 나옵니다
     game: "한 줄"             있으면 게임에 나옵니다
   브라우저에서 실행되는 것은 tools/sync.mjs가 원본 폴더에서 games/로 복사합니다. */
const GROUPS = [
  { id: "personal", name: "개인 프로젝트", note: "개인 작업과 학교 수업에서 만든 것" },
  { id: "nvidia", name: "NVIDIA AI Campus", note: "AI 코어 엔지니어 AX 과정에서 만든 것" }
];
const PROJECTS = [
  {
    id: "doorward", group: "personal", name: "Doorward", sub: "2026.12 · 3D 게임", emblem: "문",
    meta: "2026년 12월 · 3D 이야기 게임 · 영어", subtitle: "바람이 돌아서자, 모든 집의 문이 바람을 맞게 되었다",
    thumb: "images/doorward.jpg", thumbAlt: "해 질 녘 사막 길 한가운데 서 있는 파란 문과 그 앞에 선 사람들",
    action: "오픈월드 어드벤처를 기획하고 그 첫 저녁을 3인칭 게임으로 만들었습니다. 바람이 거세지기까지 게임 속 시간으로 40분이 있고, 무엇을 하든 몇 분이 드는지 버튼에 적혀 있습니다. 지형과 사람, 소리는 모두 그림 파일이나 음악 파일 없이 코드가 만듭니다.",
    result: "저녁을 끝내는 네 가지 방법과 저마다 다른 밤과 아침. 첫 저녁과 이튿날 아침까지 플레이할 수 있고, 가능한 저녁을 모두 거쳐 보는 **자동 테스트 45개**로 확인합니다.",
    tags: ["JavaScript", "Three.js", "Web Audio"], play: "games/doorward/", playLabel: "브라우저에서 플레이",
    game: "길 위로 올라온 문을 안에서 누가 두드립니다. 바람이 거세지기 전 게임 속 40분 동안 묻고, 살피고, 문을 어떻게 할지 정하는 이야기 게임. 10분쯤 걸립니다. 영어이고 터치로도 조작되며, 소리를 켜는 것이 좋습니다."
  },
  {
    id: "cala-citra", group: "personal", name: "Cala Citra", sub: "2026.12 · 3D 게임", emblem: "CC",
    meta: "2026년 12월 · 3D 경영 시뮬레이션 · 영어", subtitle: "레몬 한 알에서 시작해 언덕 전체가 스스로 움직일 때까지",
    thumb: "images/cala-citra.jpg", thumbAlt: "언덕의 계단식 감귤밭 아래로 작업장과 가판대, 부두가 보이는 게임 화면",
    action: "버려진 감귤 농장을 물려받아 1인칭으로 따고, 짜고, 파는 게임을 만들었습니다. 번 돈으로 수로와 물레방아, 갈매기 일꾼을 들이면 손으로 하던 일이 하나씩 저절로 돌아갑니다. 모든 모양과 소리는 그림 파일이나 음악 파일 없이 코드가 만듭니다.",
    result: "여섯 장, 장비 32가지 118단계, 엔딩까지 약 75분. 과일 한 알, 동전 한 닢까지 맞는 장부와 처음부터 엔딩까지의 플레이를 **자동 테스트 289개**로 확인합니다.",
    tags: ["TypeScript", "Three.js", "Rapier", "Preact"], play: "games/cala-citra/", playLabel: "브라우저에서 플레이",
    featured: "손으로 따던 레몬밭이 스스로 돌아가는 언덕이 되는 3D 경영 게임",
    game: "레몬을 따서 레모네이드로 팔고, 수로와 갈매기로 자동화하는 1인칭 경영 게임. 소리가 나옵니다. 키보드와 마우스가 있는 컴퓨터가 필요합니다."
  },
  {
    id: "twelve-past-one", group: "personal", name: "Twelve Past One", sub: "2026.12 · 3D 게임", emblem: "12",
    meta: "2026년 12월 · 3D 공포 방 탈출 · 영어", subtitle: "탁자 위의 모형이 바로 내가 갇힌 방",
    thumb: "images/twelve-past-one.jpg", thumbAlt: "어두운 작업실 구석, 천을 뒤집어쓴 형체가 서 있는 게임 화면",
    action: "방과 그 방의 12분의 1 모형이 서로 이어진 1인칭 게임을 만들었습니다. 모형에서 옮긴 것은 방에서도 옮겨집니다. 모든 표면과 소리는 그림 파일 없이 코드가 만듭니다.",
    result: "방 하나, 한 시간, 십여 개의 퍼즐과 네 가지 결말. 막다른 길이 없다는 것까지 **자동 테스트 156개**로 확인합니다.",
    tags: ["JavaScript", "Three.js", "Web Audio"], play: "games/twelve-past-one/", playLabel: "브라우저에서 플레이",
    featured: "방과 모형이 서로 이어진 3D 공포 방 탈출 게임",
    game: "모형에서 옮긴 것이 방에서도 옮겨지는 1인칭 공포 방 탈출. 갑작스러운 소리가 나옵니다. 컴퓨터와 헤드폰을 추천합니다."
  },
  {
    id: "planner-2027", group: "personal", name: "2027 플래너", sub: "2026.12 · 웹 앱", emblem: "27",
    meta: "2026년 12월 · 웹 앱 · 영어", subtitle: "말하듯 적으면 일정이 되는 플래너",
    thumb: "images/planner-2027.jpg", thumbAlt: "예시 일정이 들어 있는 2027 플래너의 오늘 화면",
    action: "\"dentist tue 4pm\"처럼 적으면 요일과 시간을 읽어 일정으로 바꾸고, 물·수면·운동·독서와 습관을 함께 기록하게 했습니다.",
    result: "파일 하나로 되어 있고 가입이 필요 없습니다. 적은 내용은 **그 브라우저에만** 저장됩니다. 예시 데이터로 둘러볼 수 있습니다.",
    tags: ["JavaScript", "HTML · CSS", "자연어 날짜 읽기"], play: "games/planner-2027/", playLabel: "브라우저에서 사용"
  },
  {
    id: "life-planner", group: "personal", name: "Clearing", sub: "2026.12 · 웹 앱", emblem: "CL",
    meta: "2026년 12월 · 웹 앱 · 영어", subtitle: "목표, 습관, 할 일, 일기를 한곳에 모은 인생 플래너",
    thumb: "images/life-planner.jpg", thumbAlt: "예시 목표와 균형 바퀴가 보이는 Clearing 플래너 화면",
    problem: "목표, 습관, 할 일, 일기를 한곳에서 차분하게 보고 싶었습니다.",
    action: "모든 항목을 삶의 영역에 잇고, 목표 진행도와 습관, 끝낸 일로 영역마다 균형 점수를 계산하게 했습니다. 숫자는 직접 적지 않고 모두 기록에서 나옵니다.",
    result: "노트북과 폰에서 쓰는 플래너. 이 사이트의 버전은 가입 없이 쓰고, 적은 내용은 **그 브라우저에만** 저장됩니다.",
    tags: ["JavaScript", "HTML · CSS"], play: "games/life-planner/", playLabel: "브라우저에서 사용"
  },
  {
    id: "infinite-castle", group: "personal", name: "무한성", sub: "2026.12 · 3D 영상", emblem: "∞",
    meta: "2026년 12월 · 3D 애니메이션 · 팬 제작", subtitle: "끝없는 성 속으로 떨어지는 22초",
    thumb: "images/infinite-castle.jpg", thumbAlt: "불 켜진 방과 다리가 사방으로 이어지는 성",
    action: "귀멸의 칼날에 나오는 무한성을 간단히 그려 본 영상입니다. Three.js와 GLSL로 방과 다리, 계단이 이어지는 성과 그 사이로 떨어지는 시점을 만들었습니다.",
    result: "22초 영상. 소리는 아직 없습니다. 팬이 만든 영상이며 제작사와 관계가 없습니다.",
    tags: ["Three.js", "GLSL"], play: "games/infinite-castle/", playLabel: "영상 보기"
  },
  {
    id: "coding-art", group: "personal", name: "코딩 아트", sub: "2026.12 · 제너러티브", emblem: "{ }",
    meta: "2026년 12월 · 제너러티브 아트", subtitle: "보는 동안 코드가 그려 내는 그림",
    thumb: "images/coding-art.jpg", thumbAlt: "코드가 그린 네 작품: 나무, 불꽃놀이, 숫자 도시, 항구",
    action: "가지 규칙 하나를 되풀이하는 나무, 속도와 중력을 따르는 불꽃, 0과 1의 도시, 홍콩의 하루를 담은 항구를 그렸습니다.",
    result: "볼 때마다 조금씩 다른 네 작품. 그림 파일도 영상도 없고, 작품마다 전체 코드를 볼 수 있습니다.",
    tags: ["JavaScript", "Canvas"], play: "games/art/", playLabel: "작품 보기"
  },
  {
    id: "blade-bastion", group: "personal", name: "Blade Bastion", sub: "2026.12 · 게임", emblem: "BB",
    meta: "2026년 12월 · 방치형 디펜스 게임 · 한국어, 영어", subtitle: "무기를 만들고 합쳐 거대한 검을 키우는 게임",
    thumb: "images/blade-bastion-poster.jpg", thumbAlt: "성벽 위에서 거대한 검을 든 기사와 몰려오는 고블린 일러스트",
    action: "무기 합치기, 동료, 단조와 보스전이 이어지는 방치형 게임을 만들었습니다. 캐릭터와 숲은 모두 코드로 그립니다.",
    result: "모을 무기 192개. 폰 브라우저에서 바로 하고, 진행 상황은 자동으로 저장됩니다.",
    tags: ["JavaScript", "SVG · Canvas"], play: "games/blade-bastion/", playLabel: "브라우저에서 플레이",
    game: "무기를 만들고 합쳐 성벽을 지키는 방치형 디펜스. 모을 무기가 192개 있습니다."
  },
  {
    id: "pet-island", group: "personal", name: "Pet Island", sub: "2026.12 · 게임", emblem: "PI",
    meta: "2026년 12월 · 펫 키우기 게임 · 한국어, 영어", subtitle: "하늘 섬에서 작은 친구를 키우는 게임",
    thumb: "images/pet-poster.jpg", thumbAlt: "하늘에 뜬 섬과 세 마리 펫 일러스트",
    action: "먹이고, 놀아 주고, 재우며 키우는 게임을 만들었습니다. 펫은 손가락을 바라보고, 표정이 바뀌고, 세 단계로 자랍니다.",
    result: "펫 세 종류. 폰 브라우저에서 바로 하고, 진행 상황은 자동으로 저장됩니다.",
    tags: ["JavaScript", "SVG"], play: "games/pet/", playLabel: "브라우저에서 플레이",
    game: "먹이고 놀아 주고 재우며 펫을 키웁니다. 세 종류의 펫이 세 단계로 자랍니다."
  },
  {
    id: "app", group: "personal", name: "Seojun YOU 앱", sub: "2026.12 · 웹 앱", emblem: "Σ",
    meta: "2026년 12월 · 웹 앱 · 한국어, 영어", subtitle: "아이폰처럼 움직이는 자기소개 앱",
    thumb: "images/app.jpg", thumbAlt: "홍콩 항구 풍경이 있는 앱의 홈 화면",
    action: "프레임워크 없이 HTML, CSS, JavaScript만으로 아이폰 같은 화면을 만들었습니다. 홍콩 시각에 따라 바뀌는 항구, 여정 지도, 게임과 앨범이 들어 있습니다.",
    result: "두 언어와 접근성까지 **브라우저 검사 140여 가지**로 확인하며 만들고 있습니다. 아직 온라인에는 공개하지 않았습니다.",
    tags: ["HTML · CSS · JavaScript", "SVG", "Playwright"]
  },
  {
    id: "snowdrift", group: "personal", name: "Snowdrift", sub: "2026.12 · Mac 앱", emblem: "❄",
    meta: "2026년 12월 · Mac 앱 · 영어", subtitle: "바탕화면에 내린 눈이 창과 Dock 위에 쌓이는 앱",
    action: "Swift와 SpriteKit으로 눈, 비, 낙엽, 벚꽃, 반딧불이, 별똥별의 여섯 가지 날씨를 만들었습니다.",
    result: "권한도 인터넷도 쓰지 않는 작은 앱. macOS 14 이상에서 실행됩니다. 아직 내려받을 수는 없습니다.",
    tags: ["Swift", "SpriteKit", "AppKit"]
  },
  {
    id: "handwriting", group: "personal", name: "한글 손글씨 인식", sub: "작업 중 · 컴퓨터 비전", emblem: "글",
    meta: "2026 · 컴퓨터 비전 · 작업 중", subtitle: "네 가지 모델, 하나의 질문",
    thumb: "images/handwriting.jpg", thumbAlt: "한글 손글씨 인식 프로젝트의 소개 그림",
    problem: "한글 손글씨를 가장 잘 알아보는 모델은 무엇일까?",
    action: "기본 CNN, ResNet-18, ResNet-34, Vision Transformer를 PyTorch로 구현해 비교하고 있습니다.",
    result: "작업 중이며, 아직 공개한 결과가 없습니다.",
    tags: ["PyTorch", "CNN · ResNet · ViT"]
  },
  {
    id: "decibulb", group: "personal", name: "DeciBulb", sub: "2026 · 아두이노", emblem: "DB",
    meta: "2026 · HKUST EMIA2020 · 팀 프로젝트", subtitle: "소음에 반응하는 기숙사 프로토타입",
    thumb: "images/decibulb.svg", thumbAlt: "그림: 소리에 따라 초록에서 빨강으로 빛나는 LED 스트립",
    problem: "공동 주거 공간에서 소음이 얼마나 큰지 서로 알기 어렵습니다.",
    action: "사용자 중심 설계와 실현 가능성 분석을 거쳐 아두이노, 마이크 센서, WS2812 LED 스트립으로 프로토타입을 만들고 거주자 대상 평가를 진행했습니다.",
    result: "주변 소리를 실시간 LED 신호로 바꿔 보여 주는, 실제로 작동하는 소음 시각화 장치.",
    tags: ["아두이노", "마이크 센서", "WS2812 LED"]
  },
  {
    id: "youthradar", group: "nvidia", name: "YouthRadar", sub: "2026.12 · 웹 앱", emblem: "YR",
    meta: "2026년 12월 · 웹 앱 · 혼자 개발", subtitle: "놓친 청년 혜택, 오늘부터 챙겨요",
    thumb: "images/youthradar.jpg", thumbAlt: "YouthRadar 서비스 화면",
    problem: "SNS에서 본 청년 지원 정책은 이미 마감됐거나 자격이 안 되는 경우가 많고, 어디서 신청할지도 복잡합니다.",
    action: "공공데이터 Open API로 정책을 모으고, 신청 가능·조건부 가능·미래 신청 가능·해당 없음으로 나눠 근거와 서류를 보여 줍니다. 자격은 AI가 아니라 **규칙**이 판정합니다.",
    result: "기획부터 개발, 테스트까지 혼자 해서 배포했습니다. 24개월 타임라인과 1분 음성 브리핑이 있습니다. 신청 전에는 공고문 확인이 필요합니다.",
    tags: ["React", "TypeScript", "Node.js", "공공데이터 API"], play: "https://youthradar-web.onrender.com/", playLabel: "서비스 열기",
    featured: "받을 수 있는 청년 정책을 근거와 함께 골라 주는 서비스"
  },
  {
    id: "marsrover", group: "nvidia", name: "Mars Rover", sub: "2026.12 · 3D 웹 게임", emblem: "MR",
    meta: "2026년 12월 · 웹 게임 · React · Three.js", subtitle: "명령어로 움직이는 화성 탐사 로버",
    thumb: "images/marsrover.jpg", thumbAlt: "Mars Rover의 시작 화면",
    problem: "로버의 연료는 한정되어 있어, 움직이기 전에 경로를 미리 계획해야 합니다.",
    action: "10×10 화성 지형 위에서 W(전진)·A(좌회전)·D(우회전)·F(채집) 명령을 한 번에 입력해 실행하는 3D 브라우저 게임을 만들었습니다. 명령마다 연료 소모량이 다르고, 미니맵·위치·방향 표시로 경로를 확인할 수 있습니다.",
    result: "연료 100이 바닥나기 전에 샘플 5개를 모으는, 설치 없이 바로 플레이할 수 있는 웹 게임.",
    tags: ["React", "Three.js", "Vercel"], play: "https://mars-rover-ten.vercel.app/", playLabel: "브라우저에서 플레이",
    links: [{ label: "코드 보기", href: "https://github.com/Seojun-YOU/Mars_Rover" }],
    game: "명령어로 화성 로버를 움직여, 연료 100이 바닥나기 전에 샘플 5개를 모읍니다."
  },
  {
    id: "number-hack", group: "nvidia", name: "NUMBER_HACK", sub: "2026.12 · 웹 게임", emblem: "#",
    meta: "2026년 12월 · 브라우저 게임 · 혼자 개발", subtitle: "행맨이 완성되기 전에 1~100을 맞히는 게임",
    thumb: "images/numberhack.jpg", thumbAlt: "네온 도시를 배경으로 한 NUMBER_HACK 화면",
    action: "기회 8번 안에 숫자를 맞히는 게임에 네온 빗줄기, 꽃가루, 효과음을 더했습니다.",
    result: "설치 없이 바로 하는 짧은 게임.",
    tags: ["HTML · CSS · JavaScript", "Canvas"], play: "games/number-hack/", playLabel: "브라우저에서 플레이",
    game: "행맨이 그려지는 동안 기회 8번 안에 1부터 100 사이의 숫자를 맞혀 보세요."
  },
  {
    id: "meme", group: "nvidia", name: "밈 수명 측정소", sub: "2026.11 · 머신러닝", emblem: "밈",
    meta: "2026년 11월 · NVIDIA AI Campus · 4인 팀", subtitle: "밈이 지금 어디쯤 와 있는지 알려 주는 모델",
    thumb: "images/meme.webp", thumbAlt: "밈 수명 측정소 서비스 화면",
    problem: "마케터는 유행하는 밈을 발견해도 콘텐츠 발행 때까지 관심이 이어질지 알 수 없습니다.",
    action: "4인 팀에서 데이터 전처리, 정점 라벨 검수, 서비스 검증을 맡아 후보 503개를 학습·평가용 256개로 정제했습니다.",
    result: "정점 부근 정확도 **87.95%** (기준 모델 73.40%)를 기록한 웹 서비스. 직접 검수한 라벨 규모가 작고, 네이버 검색 신호와 텍스트 입력만 지원합니다.",
    note: "팀 말랑말랑 두뇌교실 · 권오성(팀장, 웹·RAG), 강신형(기획·UI/UX), 유서준(데이터·검증), 황태현(모델링)",
    tags: ["Python", "pandas · NumPy · SciPy", "LightGBM", "scikit-learn", "네이버 데이터랩 API", "FastAPI", "React · Vite", "RAG · Claude API"],
    play: "https://nvidia-ai-campus-marketing-memes.vercel.app/", playLabel: "데모 열기",
    featured: "밈의 검색 곡선을 읽어 뜨는 중인지 지는 중인지 판단하는 모델. 정점 부근 정확도 87.95%"
  },
  {
    id: "gamehub", group: "nvidia", name: "AX-2 Gamehub", sub: "2026 · Python", emblem: "AX",
    meta: "2026 · Python · 4인 팀", subtitle: "파이썬 게임 모음을 한 번에 실행하는 런처",
    thumb: "images/gamehub.webp", thumbAlt: "AX-2 Gamehub 런처 화면",
    problem: "팀원 4명이 만든 Python 게임이 각자 따로 실행됩니다.",
    action: "Ball Game과 Memory Game을 만들었습니다.",
    result: "게임 8종을 하나의 창에서 시작하고, 친구와 같은 방에서 함께 플레이할 수 있는 Windows 런처.",
    tags: ["Python", "Windows 런처", "4인 팀"], links: [{ label: "게임 목록 보기", href: "#gamehub" }]
  }
];
