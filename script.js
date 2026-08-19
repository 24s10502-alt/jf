// 1. HTML 요소들을 자바스크립트로 가져오기 (DOM 선택)
const wordDisplay = document.getElementById('word');   // 화면에 단어를 보여줄 영역
const wordInput = document.querySelector('.word-input'); // 사용자가 입력하는 input 창
const scoreDisplay = document.getElementById('score'); // 점수를 보여줄 영역
const timeDisplay = document.getElementById('time');   // 남은 시간을 보여줄 영역
const startBtn = document.getElementById('start-btn'); // 시작/재시작 버튼

// 2. 게임에 사용할 한국어 단어 배열
const words = [
  '자바스크립트', '웹개발', '컴퓨터', '프로그래밍', 
  '인공지능', '스마트폰', '알고리즘', '데이터베이스', 
  '키보드', '모니터', '코딩연습', '타자게임'
];

// 3. 게임 상태 변수 설정
let score = 0;              // 현재 점수
let time = 120;             // 남은 시간 (2분 = 120초)
let timerInterval = null;   // 타이머 변수
let isPlaying = false;      // 게임 진행 중 여부

// 4. 랜덤 단어를 화면에 출력하는 함수
function changeWord() {
  const randomIndex = Math.floor(Math.random() * words.length);
  wordDisplay.innerText = words[randomIndex];
}

// 5. 타이머 카운트다운 함수
function startTimer() {
  timerInterval = setInterval(function() {
    if (time > 0) {
      time = time - 1;
      timeDisplay.innerText = time;
    } else {
      // 시간 종료 시 게임 오버
      clearInterval(timerInterval);
      isPlaying = false;
      wordDisplay.innerText = '게임 종료!';
      wordInput.disabled = true; // 입력창 비활성화
      startBtn.innerText = '다시 시작';
      alert(`게임이 끝났습니다! 최종 점수: ${score}점`);
    }
  }, 1000);
}

// 6. 게임 시작/재시작 함수
function startGame() {
  isPlaying = true;
  score = 0;
  time = 120; // 2분 초기화
  
  scoreDisplay.innerText = score;
  timeDisplay.innerText = time;
  
  wordInput.disabled = false; // 입력창 활성화
  wordInput.value = '';       // 입력창 비우기
  wordInput.focus();          // 입력창에 커서 자동으로 가져다 놓기
  
  changeWord();               // 첫 단어 표시
  
  // 기존 타이머가 작동 중이라면 멈추고 새로 시작
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  startTimer();
  
  startBtn.innerText = '게임 진행 중...';
}

// 7. 시작 버튼 클릭 이벤트
startBtn.addEventListener('click', function() {
  startGame();
});

// 8. 입력창에서 키보드(Enter) 입력 이벤트 처리
wordInput.addEventListener('keyup', function(event) {
  // 엔터(Enter) 키를 눌렀는지 확인
  if (event.key === 'Enter') {
    // 게임이 진행 중이 아닐 때는 작동하지 않음
    if (!isPlaying) return;

    // 입력한 값과 화면의 단어가 일치하는지 확인 (공백 제거 trim)
    if (wordInput.value.trim() === wordDisplay.innerText) {
      score = score + 1;               // 점수 1점 증가
      scoreDisplay.innerText = score;   // 화면 점수 업데이트
      changeWord();                    // 다음 단어로 교체
      wordInput.value = '';            // 입력창 초기화
    } else {
      // 틀렸을 때는 입력창 내용만 지워줌
      wordInput.value = '';
    }
  }
});