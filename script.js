
// ===================================
// 1. 지율이의 기본 능력치
// ===================================

const stats = {
  knowledge: 10,
  stamina: 10,
  charm: 10,
  otaku: 10,
  game: 10
};

// 행동 포인트
let actionPoints = 100;
const maxActionPoints = 100;

// 돌보기 상태
const care = {
  fullness: 50,
  fatigue: 50,
  mood: 50
};


// ===================================
// 2. 활동별 설정
// ===================================

const activities = {
  reading: {
    name: "독서",
    cost: 10,
    gains: { knowledge: 5 }
  },

  exercise: {
    name: "운동",
    cost: 10,
    gains: { stamina: 5 }
  },

  dance: {
    name: "댄스",
    cost: 10,
    gains: {
      charm: 7,
      stamina: 5
    }
  },

  cosplay: {
    name: "코스프레",
    cost: 15,
    gains: {
      otaku: 7,
      charm: 5
    }
  },

  vtuber: {
    name: "버튜버 감상",
    cost: 10,
    gains: { otaku: 10 }
  },

  gaming: {
    name: "게임",
    cost: 10,
    gains: {
      game: 7,
      otaku: 3
    }
  }
};


// ===================================
// 3. 화면 요소 연결
// ===================================

const activityPanel = document.getElementById("activity-panel");
const carePanel = document.getElementById("care-panel");
const gameMessage = document.getElementById("game-message");

const statElements = {
  knowledge: document.getElementById("knowledge-value"),
  stamina: document.getElementById("stamina-value"),
  charm: document.getElementById("charm-value"),
  otaku: document.getElementById("otaku-value"),
  game: document.getElementById("game-value")
};

const careElements = {
  fullness: document.getElementById("fullness-value"),
  fatigue: document.getElementById("fatigue-value"),
  mood: document.getElementById("mood-value")
};

const careBars = {
  fullness: document.getElementById("fullness-bar"),
  fatigue: document.getElementById("fatigue-bar"),
  mood: document.getElementById("mood-bar")
};


// ===================================
// 4. 능력치 이름 변환
// ===================================

function getStatName(stat) {
  const names = {
    knowledge: "지식",
    stamina: "체력",
    charm: "매력",
    otaku: "오타쿠력",
    game: "게임"
  };

  return names[stat];
}


// ===================================
// 5. 화면 갱신
// ===================================

function updateScreen() {

  for (const stat in stats) {
    statElements[stat].textContent =
      stats[stat] + " / 100";
  }

  document.getElementById("action-points").textContent =
    `⚡ 행동 포인트: ${actionPoints} / ${maxActionPoints}`;

  for (const status in care) {

    careElements[status].textContent =
      care[status] + " / 100";

    careBars[status].style.width =
      care[status] + "%";
  }
}


// ===================================
// 6. 메시지 표시
// ===================================

function showMessage(message) {
  gameMessage.textContent = message;
}



 // ===================================
 // 7. 활동 실행
 // ===================================

function doActivity(activityId) {
    if (growthStage === "adult" || growthStage === "ending") return;

  const activity = activities[activityId];

  if (!activity) return;

  if (actionPoints < activity.cost) {
    showMessage("⚡ 행동 포인트가 부족해! 지율이를 쉬게 해주자.");
    return;
  }

  // 행동 포인트 차감
  actionPoints -= activity.cost;

  // 육성 행동 횟수 증가
  activityCount++;

  // 능력치 증가 결과 저장 공간
  const results = [];


  // 모든 능력치 반영
for (const stat in activity.gains) {

  const previousValue = stats[stat];

  stats[stat] = Math.min(
    100,
    stats[stat] + activity.gains[stat]
  );

  const actualGain = stats[stat] - previousValue;

  if (actualGain > 0) {
    results.push(
      `${getStatName(stat)} +${actualGain}`
    );
  }
}

// 능력치 반영 후 성장 조건 확인
const growthMessage = checkGrowth();

  // 화면 갱신
  updateScreen();

  // 활동 완료 메시지
  if (results.length > 0) {

    showMessage(
      `✨ 지율이가 ${activity.name}을(를) 완료했어! ${results.join(", ")}${growthMessage ? " " + growthMessage : ""}`
    );

  } else {

    showMessage(
      `🎉 지율이가 ${activity.name}을(를) 완료했어! 능력치는 이미 최대치야.${growthMessage ? " " + growthMessage : ""}`
    );
  }
}

// ===================================
// 8. 활동 버튼 연결
// ===================================

document.querySelectorAll("[data-activity]").forEach(button => {

  button.addEventListener("click", () => {

    const activityId = button.dataset.activity;

    doActivity(activityId);

  });

});


// ===================================
// 9. 활동 메뉴 열기 / 닫기
// ===================================

document.getElementById("open-activities")
  .addEventListener("click", () => {

    carePanel.hidden = true;
    activityPanel.hidden = false;

    showMessage("📖 지율이가 새로운 활동을 기다리고 있어!");

  });

document.getElementById("close-activities")
  .addEventListener("click", () => {

    activityPanel.hidden = true;

    showMessage("🐾 지율이와 즐거운 시간을 보내자!");

  });


// ===================================
// 10. 돌보기 메뉴 열기 / 닫기
// ===================================

document.getElementById("open-care")
  .addEventListener("click", () => {

    activityPanel.hidden = true;
    carePanel.hidden = false;

    showMessage("🍎 지율이를 정성껏 돌봐주자!");

  });

document.getElementById("close-care")
  .addEventListener("click", () => {

    carePanel.hidden = true;

    showMessage("🐾 지율이가 행복해하고 있어!");

  });


// ===================================
// 11. 먹이기
// ===================================

document.getElementById("feed-button")
  .addEventListener("click", () => {

    if (care.fullness >= 100) {
      showMessage("🍎 지율이는 배가 불러!");
      return;
    }

    care.fullness = Math.min(
      100,
      care.fullness + 25
    );

    updateScreen();

    showMessage("🍔 지율이는 햄버거를 2개 먹었다!");

  });


// ===================================
// 12. 재우기
// ===================================

document.getElementById("sleep-button")
  .addEventListener("click", () => {

    if (
      care.fatigue <= 0 &&
      actionPoints >= maxActionPoints
    ) {
      showMessage("💤 지율이는 충분히 쉬었어!");
      return;
    }

    care.fatigue = Math.max(
      0,
      care.fatigue - 30
    );

    actionPoints = Math.min(
      maxActionPoints,
      actionPoints + 20
    );

    updateScreen();

    showMessage("💤 쿨쿨... 지율이가 푹 쉬었어!");

  });


// ===================================
// 13. 놀아주기
// ===================================

document.getElementById("play-button")
  .addEventListener("click", () => {

    if (care.mood >= 100) {
      showMessage("🧸 지율이는 지금도 아주 행복해!");
      return;
    }

    care.mood = Math.min(
      100,
      care.mood + 25
    );

    updateScreen();

    showMessage("🧸 야호! 지율이가 신나게 놀았어!");

  });


// ===================================
// 14. 게임 시작
// ===================================

updateScreen();

showMessage("🐈 지율이와 함께 즐거운 하루를 보내자!");

console.log("지율이의 육성 시스템이 시작되었습니다!");


// ===================================
// 성장 시스템
// ===================================

let growthStage = "baby";
let activityCount = 0;

const growthRequirements = {
  baby: 10,
  child: 10
};

// ===================================
// 성장 판정
// ===================================

function checkGrowth() {

  // 아기 고양이 → 어린 고양이
  if (
    growthStage === "baby" &&
    activityCount >= growthRequirements.baby
  ) {

    growthStage = "child";
    activityCount = 0;

    document.getElementById("cat-image").src =
      "assets/cats/cat-child.png";

    document.querySelector(".growth-label").textContent =
      "🐱 어린 고양이";

    document.querySelector(".cat-description").textContent =
      "어느새 훌쩍 자랐어!";

    return "🎉 축하해! 지율이가 어린 고양이로 성장했어!";
  }

  // 어린 고양이 → 성묘
  if (
    growthStage === "child" &&
    activityCount >= growthRequirements.child
  ) {

    growthStage = "adult";
    activityCount = 0;

    checkEnding();

    document.getElementById("adult-screen").hidden = false;

    return "🌟 성묘가 되었어! 어떤 고양이가 되었을까?";
  }

  return null;
}

document.getElementById("show-ending-button")
  .onclick = () => {
    document.getElementById("adult-screen").hidden = true;
    document.getElementById("ending-screen").hidden = false;
  };
  
// ===================================
// 엔딩 데이터
// ===================================

const endings = {
  knowledge: {
    name: "고양이 이장님",
    description: "마을을 이끄는 똑똑한 고양이 이장님이 되었어!"
  },
  stamina: {
    name: "둔둔 고양이",
    description: "탄탄한 근육을 자랑하는 운동선수 고양이가 되었어!"
  },
  charm: {
    name: "딴따라 고양이",
    description: "화려한 무대 위에서 춤추는 스타가 되었어!"
  },
  otaku: {
    name: "프린세스 고양이",
    description: "최애 버튜버와 결혼에 성공했어! 행복한 신혼 생활의 시작이야!"
  },
  game: {
    name: "게이머 고양이",
    description: "게임 방송으로 유명해진 프로게이머 고양이가 되었어!"
  }
};
// ===================================
// 최종 엔딩 판정 및 화면 전환
// ===================================

function checkEnding() {

  let highestStat = "knowledge";

  for (const stat in stats) {
    if (stats[stat] > stats[highestStat]) {
      highestStat = stat;
    }
  }

  const ending = endings[highestStat];


  // 엔딩 이미지
  document.getElementById("ending-image").src =
    `assets/cats/ending-${highestStat}.png`;

  // 엔딩 이름
  document.getElementById("ending-title").textContent =
    ending.name;

  // 엔딩 스토리
  document.getElementById("ending-description").textContent =
    ending.description;

  // 최종 능력치 표시
  for (const stat in stats) {

    document.getElementById(
      `ending-${stat}`
    ).textContent = stats[stat];

  }

  // 엔딩 화면 표시

  showMessage(
    `🎊 지율이는 무럭무럭 자라 ${ending.name}이 되었다!`
  );
}


// ===================================
// 처음부터 다시 시작
// ===================================

document.getElementById("restart-button")
  .addEventListener("click", () => {

    location.reload();

  });