const words = [
  { word: "蟑螂", isBio: true, image: "cockroach.png" },
  { word: "石頭", isBio: false, image: "stone.png" },
  { word: "大腸桿菌", isBio: true, image: "ecoli.png" },
  { word: "螞蟻", isBio: true, image: "ant.png" },
  { word: "病毒", isBio: false, image: "virus.png" },
  { word: "黑板", isBio: false, image: "board.png" },
  { word: "鐘乳石", isBio: false, image: "stalactite.png" },
  { word: "泡麵", isBio: false, image: "noodle.png" },
  { word: "水晶寶寶", isBio: false, image: "crystalbaby.png" },
  { word: "書桌", isBio: false, image: "desk.png" },
  { word: "腎結石", isBio: false, image: "kidneystone.png" },
  { word: "電風扇", isBio: false, image: "fan.png" },
  { word: "頭髮", isBio: false, image: "hair.png" },
  { word: "指甲", isBio: false, image: "neil.png" },
  { word: "手機", isBio: false, image: "phone.png" },
  { word: "ai", isBio: false, image: "ai.png" },
  { word: "榕樹", isBio: true, image: "tree.png" },
  { word: "火", isBio: false, image: "fire.png" },
  { word: "小丑魚", isBio: true, image: "fish.png" },
  { word: "鯊魚", isBio: true, image: "shark.png" },
  { word: "青蛙", isBio: true, image: "frog.png" },
  { word: "蠑螈", isBio: true, image: "rongyuan.png" },
  { word: "蛇", isBio: true, image: "snake.png" },
  { word: "龜", isBio: true, image: "turtle.png" },
  { word: "企鵝", isBio: true, image: "penguin.png" },
  { word: "乳酸菌", isBio: true, image: "dodo.png" },
  { word: "黴菌", isBio: true, image: "feet.png" },
  { word: "老鷹", isBio: true, image: "eagle.png" },
  { word: "狗", isBio: true, image: "dog.png" },
  { word: "Labubu", isBio: false, image: "labubu.png" },
  { word: "珊瑚", isBio: true, image: "corel.png" },
  { word: "海葵", isBio: true, image: "actinia.png" },
  { word: "水母", isBio: true, image: "jellyfish.png" },
  { word: "海帶", isBio: true, image: "hd.png" },
  { word: "藻類", isBio: true, image: "algae.png" },
  { word: "綠豆", isBio: true, image: "bean.png" },
  { word: "黑黴菌", isBio: true, image: "bread.png" },
  { word: "藤壺", isBio: true, image: "tung.png" },
  { word: "鑽石", isBio: false, image: "diamond.png" },
  { word: "鐵礦", isBio: false, image: "iron.png" },
  { word: "水", isBio: false, image: "water.png" },
  { word: "三葉蟲化石", isBio: false, image: "three.png" },
  { word: "恐龍牙齒", isBio: false, image: "teeth.png" },
  { word: "牛奶", isBio: false, image: "milk.png" },
  { word: "香菇", isBio: true, image: "mushroom.png" },
  { word: "草履蟲", isBio: true, image: "grass.png" },
  { word: "變形蟲", isBio: true, image: "amoeba.png" },
  { word: "食蟲植物", isBio: true, image: "eatbug.png" },
  { word: "血液", isBio: false, image: "blood.png" },
  { word: "心臟", isBio: false, image: "heart.png" },
  // ...依需求繼續增加題目，若有圖片，image填檔名（如 "cockroach.jpg"）
];

let order = [], current = 0;
let rightCount = 0, wrongCount = 0;
let startTimestamp = 0, timerInterval = null;

const startBtn = document.getElementById('start-btn');
const gameScreen = document.getElementById('game-screen');
const startScreen = document.getElementById('start-screen');
const wordDiv = document.getElementById('word');
const resultDiv = document.getElementById('result');
const imageBox = document.getElementById('image-box');
const btnO = document.getElementById('btn-o');
const btnX = document.getElementById('btn-x');
const rightCountSpan = document.getElementById('right-count');
const wrongCountSpan = document.getElementById('wrong-count');
const audioCorrect = document.getElementById('audio-correct');
const audioFault = document.getElementById('audio-fault');

// 設定答對音效音量
audioCorrect.volume = 0.3; // 可依需求調整

// 新增計時顯示
let timerDisplay = document.getElementById('timer');
if (!timerDisplay) {
  timerDisplay = document.createElement('span');
  timerDisplay.id = 'timer';
  timerDisplay.style.marginLeft = "30px";
  timerDisplay.style.fontWeight = "bold";
  timerDisplay.style.color = "#0a7";
  document.getElementById('scoreboard').appendChild(timerDisplay);
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

startBtn.onclick = function() {
  order = shuffle([...Array(words.length).keys()]);
  current = 0;
  rightCount = 0;
  wrongCount = 0;
  updateScore();
  startScreen.style.display = 'none';
  gameScreen.style.display = '';
  showWord();
  // 計時開始
  startTimestamp = Date.now();
  timerDisplay.textContent = "時間：0 秒";
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(updateTimer, 1000);
};

function updateTimer() {
  const elapsed = Math.floor((Date.now() - startTimestamp) / 1000);
  timerDisplay.textContent = `時間：${elapsed} 秒`;
}

function showWord() {
  const idx = order[current];
  wordDiv.textContent = words[idx].word;
  resultDiv.innerHTML = '';
  btnO.style.pointerEvents = "auto";
  btnX.style.pointerEvents = "auto";
  btnO.style.opacity = 1;
  btnX.style.opacity = 1;
  // 題目配圖
  const imgName = words[idx].image;
  if(imgName) {
    imageBox.innerHTML = `<img src="images/${imgName}" alt="${words[idx].word}" onerror="this.style.display='none';">`;
  } else {
    imageBox.innerHTML = '';
  }
}

btnO.onclick = function() {
  handleAnswer(true);
};
btnX.onclick = function() {
  handleAnswer(false);
};

function handleAnswer(ans) {
  // 禁止再次點擊
  btnO.style.pointerEvents = "none";
  btnX.style.pointerEvents = "none";
  btnO.style.opacity = 0.6;
  btnX.style.opacity = 0.6;
  const idx = order[current];
  if (words[idx].isBio === ans) {
    rightCount++;
    updateScore();
    audioCorrect.currentTime = 0; audioCorrect.play();
  } else {
    wrongCount++;
    updateScore();
    audioFault.currentTime = 0; audioFault.play();
  }
  // 自動進到下一題（延遲0.7秒讓學生看到答對/錯的感覺）
  setTimeout(() => {
    current++;
    if (current >= order.length) {
      // 遊戲結束
      if (timerInterval) clearInterval(timerInterval);
      const elapsed = Math.floor((Date.now() - startTimestamp) / 1000);
      resultDiv.innerHTML =
        `<span style="color:#0a7;">遊戲結束！<br>答對：${rightCount} 題<br>答錯：${wrongCount} 題<br>總共：${elapsed} 秒</span>`;
      btnO.style.display = "none";
      btnX.style.display = "none";
      wordDiv.textContent = "";
      imageBox.innerHTML = "";
      timerDisplay.textContent = `時間：${elapsed} 秒`;
    } else {
      showWord();
    }
  }, 700);
}

function updateScore() {
  rightCountSpan.textContent = rightCount;
  wrongCountSpan.textContent = wrongCount;
}