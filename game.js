const ranks = [
  { label: "6", value: 6 },
  { label: "7", value: 7 },
  { label: "8", value: 8 },
  { label: "9", value: 9 },
  { label: "10", value: 10 },
  { label: "J", value: 11 },
  { label: "Q", value: 12 },
  { label: "K", value: 13 },
  { label: "A", value: 14 },
];

const suits = [
  { key: "spades", glyph: "♠", color: "black" },
  { key: "clubs", glyph: "♣", color: "black" },
  { key: "hearts", glyph: "♥", color: "red" },
  { key: "diamonds", glyph: "♦", color: "red" },
];

const playerCatalog = [
  {
    id: "you",
    name: "You",
    role: "human",
    human: true,
  },
  {
    id: "bear",
    name: "Bear",
    role: "ushanka bastard",
    portrait: "bear",
    intro: [
      "Ну что, готов проиграть, карточный гений хренов?",
      "Sit down, comrade. Bear teach you cards, then laugh at disaster.",
      "Welcome to dacha, where your strategy goes straight в жопу.",
    ],
    attack: [
      "Держи подарочек, картошка с амбициями.",
      "Атакую. Try not to cry into borscht, blyat.",
      "I throw card, you throw dignity in snow.",
      "Вот так играют взрослые медведи, not whatever the hell you doing.",
    ],
    defend: [
      "Ха! Это всё? Weak attack, blyatifully bad.",
      "Мимо кассы. Медведь отбился, а ты опять обосрался.",
      "That attack had energy of wet pelmeni.",
      "Отбился. Put that in your little diary of shame.",
    ],
    take: [
      "Ладно, беру. Но это был твой последний умный ход, засранец.",
      "Fine, I take. Even bear must sometimes eat garbage.",
      "Да пошло оно. Беру, но морально ты всё равно проиграл.",
    ],
    playerTakes: [
      "Бери-бери, карманы большие, мозги маленькие.",
      "Scoop them up, comrade. Is your harvest of shame.",
      "Вот так. Медведь доволен, ты в дерьме.",
    ],
    win: [
      "Ты дурак. Official stamp, very serious, very embarrassing.",
      "Game over. Bear is genius. You are souvenir with pulse.",
      "I win. Please collect your dignity from floor.",
    ],
    lose: [
      "Что?! Медведь дурак? Impossible bureaucracy, blyat!",
      "You win. I appeal to winter and three angry grandmothers.",
    ],
    nudge: [
      "Ходи уже. Samovar getting cold, and so is my mercy.",
      "In Russia, card chooses you. But still click, blyat.",
      "Click something. Preferably not stupid, but I know you.",
    ],
  },
  {
    id: "putin",
    name: "Putin",
    role: "table czar",
    portrait: "putin",
    intro: [
      "I have reviewed your hand. It is weak. Very unstable.",
      "Играй аккуратно. I annex mistakes.",
      "This table has rules. Mostly mine.",
    ],
    attack: [
      "Special card operation begins now.",
      "Вот тебе карта. Defend it, демократ диванный.",
      "I attack with full constitutional confidence.",
      "Your hand is looking for exit visa.",
    ],
    defend: [
      "Denied. Your attack has no mandate.",
      "Херня какая-то. I block this nonsense.",
      "Nice attempt. Polling shows it failed.",
      "This defense was inevitable, like paperwork.",
    ],
    take: [
      "I take these cards temporarily. Very temporarily.",
      "Fine. Tactical retreat. Totally planned.",
      "Чёрт. Somebody fire the minister of cards.",
    ],
    playerTakes: [
      "You take. Strong leadership from me, bad optics for you.",
      "Collect them. Historical correction.",
      "Your pile grows. Economy of shame booming.",
    ],
    win: [
      "Durak identified. Stability restored.",
      "You lose. I schedule parade for myself.",
    ],
    lose: [
      "This result is statistically suspicious.",
      "I demand recount by bear.",
    ],
    nudge: [
      "Move faster. The cameras are bored.",
      "Your hesitation is not patriotic to winning.",
      "Давай. Even bureaucracy moves faster.",
    ],
  },
  {
    id: "zlata",
    name: "Zlata",
    role: "spy persona",
    portrait: "zlata",
    intro: [
      "Privet. I already know your cards. Probably.",
      "Zlata at table. Smile, little target.",
      "I came for secrets and leaving you broke.",
    ],
    attack: [
      "A little card, a little poison, metaphorically.",
      "Take this, darling. It matches your panic.",
      "Шпионский ход. Try not to embarrass intelligence service.",
      "I attack quietly. Your dignity screams loudly.",
    ],
    defend: [
      "Neutralized. Like bad date with worse shoes.",
      "Nice try, sladkiy. I saw it from Siberia.",
      "Отбилась. Your plan is leaking like old Lada.",
      "Cute attack. Filed under nonsense.",
    ],
    take: [
      "I take. For evidence, not because you are clever.",
      "Ладно, забираю. Do not look smug, it ages you.",
      "Fine. Mission compromised by card bullshit.",
    ],
    playerTakes: [
      "Pick them up, darling. They suit your tragic aura.",
      "You take pile. Very undercover, very obvious.",
      "Молодец. Collected failure with both hands.",
    ],
    win: [
      "Target eliminated from dignity list.",
      "You lose. I vanish into snow with your self-esteem.",
    ],
    lose: [
      "Hmm. This never happened.",
      "You win. I was undercover as loser, obviously.",
    ],
    nudge: [
      "Move, darling. My fake passport expires soon.",
      "I can hear your brain buffering.",
      "Давай быстрее. Lipstick has more discipline.",
    ],
  },
];

let state;
let audioContext;
let soundEnabled = true;

try {
  soundEnabled = window.localStorage.getItem("durakSound") !== "off";
} catch {
  soundEnabled = true;
}

const els = {
  gameShell: document.querySelector(".game-shell"),
  roundLabel: document.querySelector("#roundLabel"),
  deckCount: document.querySelector("#deckCount"),
  trumpLabel: document.querySelector("#trumpLabel"),
  discardCount: document.querySelector("#discardCount"),
  opponentRow: document.querySelector("#opponentRow"),
  bearSpeech: document.querySelector("#bearSpeech"),
  bearMood: document.querySelector("#bearMood"),
  trumpCard: document.querySelector("#trumpCard"),
  battlefield: document.querySelector("#battlefield"),
  playerHand: document.querySelector("#playerHand"),
  statusText: document.querySelector("#statusText"),
  newGameButton: document.querySelector("#newGameButton"),
  doneButton: document.querySelector("#doneButton"),
  takeButton: document.querySelector("#takeButton"),
  tauntButton: document.querySelector("#tauntButton"),
  menuButton: document.querySelector("#menuButton"),
  menuBackdrop: document.querySelector("#menuBackdrop"),
  gameMenu: document.querySelector("#gameMenu"),
  closeMenuButton: document.querySelector("#closeMenuButton"),
  soundToggle: document.querySelector("#soundToggle"),
  modeButtons: document.querySelectorAll(".mode-button"),
};

function buildDeck() {
  const deck = [];
  for (const suit of suits) {
    for (const rank of ranks) {
      deck.push({
        id: `${rank.label}-${suit.key}-${Math.random().toString(36).slice(2)}`,
        rank: rank.label,
        value: rank.value,
        suit: suit.key,
        glyph: suit.glyph,
        color: suit.color,
      });
    }
  }
  return shuffle(deck);
}

function shuffle(cards) {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomLine(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
}

function playSound(kind = "click") {
  if (!soundEnabled) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioContext ||= new AudioContextClass();

  const patterns = {
    click: [[240, 0.045, 0]],
    card: [[170, 0.055, 0], [125, 0.07, 0.04]],
    shuffle: [[150, 0.05, 0], [205, 0.05, 0.055], [175, 0.06, 0.11]],
    taunt: [[115, 0.08, 0], [92, 0.12, 0.075]],
    success: [[220, 0.07, 0], [330, 0.1, 0.07]],
  };

  const emit = () => {
    const now = audioContext.currentTime;
    (patterns[kind] || patterns.click).forEach(([frequency, duration, delay]) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = kind === "taunt" ? "sawtooth" : "triangle";
      oscillator.frequency.setValueAtTime(frequency, now + delay);
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.055, now + delay + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now + delay);
      oscillator.stop(now + delay + duration + 0.01);
    });
  };

  if (audioContext.state === "suspended") {
    audioContext.resume().then(emit).catch(() => {});
  } else {
    emit();
  }
}

function openMenu() {
  els.gameShell.classList.add("menu-open");
  els.menuButton.setAttribute("aria-expanded", "true");
  els.gameMenu.setAttribute("aria-hidden", "false");
  els.gameMenu.inert = false;
  playSound("click");
  els.closeMenuButton.focus();
}

function closeMenu(returnFocus = true) {
  els.gameShell.classList.remove("menu-open");
  els.menuButton.setAttribute("aria-expanded", "false");
  els.gameMenu.setAttribute("aria-hidden", "true");
  els.gameMenu.inert = true;
  if (returnFocus) els.menuButton.focus();
}

function currentModePlayers(mode) {
  return playerCatalog.slice(0, mode).map((player) => ({ ...player, hand: [] }));
}

function newGame(mode = state?.mode || 2) {
  const deck = buildDeck();
  const players = currentModePlayers(Number(mode));
  const trumpCard = deck[deck.length - 1];

  for (let round = 0; round < 6; round += 1) {
    for (const player of players) {
      player.hand.push(deck.shift());
    }
  }

  const firstAttackerIndex = findFirstAttacker(players, trumpCard.suit);
  const firstSpeaker = players.find((player) => !player.human) || players[0];

  state = {
    mode: Number(mode),
    deck,
    trumpCard,
    trumpSuit: trumpCard.suit,
    discard: [],
    players,
    attackCards: [],
    defenseCards: [],
    attackerIndex: firstAttackerIndex,
    defenderIndex: nextActiveIndex(firstAttackerIndex, players, deck.length),
    phase: "attack",
    busy: false,
    speech: randomLine(firstSpeaker.intro || ["New table, new trouble."]),
    speaker: firstSpeaker.name,
    status: "New table. The lowest trump attacks first.",
  };

  sortAllHands();
  render();
  scheduleAdvance(650);
}

function findFirstAttacker(players, trumpSuit) {
  let bestIndex = 0;
  let bestValue = Number.POSITIVE_INFINITY;
  players.forEach((player, index) => {
    const trumps = player.hand.filter((card) => card.suit === trumpSuit);
    const lowest = trumps.length ? Math.min(...trumps.map((card) => card.value)) : Number.POSITIVE_INFINITY;
    if (lowest < bestValue) {
      bestIndex = index;
      bestValue = lowest;
    }
  });
  return bestIndex;
}

function sortHand(hand) {
  const suitOrder = { clubs: 0, diamonds: 1, hearts: 2, spades: 3 };
  return [...hand].sort((a, b) => suitOrder[a.suit] - suitOrder[b.suit] || a.value - b.value);
}

function sortAllHands() {
  state.players.forEach((player) => {
    player.hand = sortHand(player.hand);
  });
}

function isOut(player, deckCount = state.deck.length) {
  return deckCount === 0 && player.hand.length === 0;
}

function nextActiveIndex(fromIndex, players = state.players, deckCount = state.deck.length) {
  for (let offset = 1; offset <= players.length; offset += 1) {
    const index = (fromIndex + offset) % players.length;
    if (!isOut(players[index], deckCount)) return index;
  }
  return -1;
}

function orderedActiveIndices(startIndex) {
  const indices = [];
  for (let offset = 0; offset < state.players.length; offset += 1) {
    const index = (startIndex + offset) % state.players.length;
    if (!isOut(state.players[index])) indices.push(index);
  }
  return indices;
}

function attacker() {
  return state.players[state.attackerIndex];
}

function defender() {
  return state.players[state.defenderIndex];
}

function canBeat(defenderCard, attackCard) {
  if (!defenderCard || !attackCard) return false;
  if (defenderCard.suit === attackCard.suit && defenderCard.value > attackCard.value) return true;
  return defenderCard.suit === state.trumpSuit && attackCard.suit !== state.trumpSuit;
}

function tableRanks() {
  return [...state.attackCards, ...state.defenseCards.filter(Boolean)].map((card) => card.rank);
}

function isValidAttack(card, defenderCount = defender().hand.length) {
  if (!card || state.attackCards.length >= 6) return false;
  if (state.attackCards.length >= Math.max(1, defenderCount)) return false;
  if (state.attackCards.length === 0) return true;
  return tableRanks().includes(card.rank);
}

function validAttackCards(hand, defenderCount = defender().hand.length) {
  return hand.filter((card) => isValidAttack(card, defenderCount));
}

function smallestCard(cards) {
  return [...cards].sort((a, b) => {
    const trumpA = a.suit === state.trumpSuit ? 20 : 0;
    const trumpB = b.suit === state.trumpSuit ? 20 : 0;
    return a.value + trumpA - (b.value + trumpB);
  })[0];
}

function findDefense(hand, attackCard) {
  return smallestCard(hand.filter((card) => canBeat(card, attackCard)));
}

function removeCard(hand, cardId) {
  const index = hand.findIndex((card) => card.id === cardId);
  if (index === -1) return null;
  return hand.splice(index, 1)[0];
}

function allDefended() {
  return state.attackCards.length > 0 && state.defenseCards.every(Boolean);
}

function tableCards() {
  return [...state.attackCards, ...state.defenseCards.filter(Boolean)];
}

function clearTableToDiscard() {
  state.discard.push(...tableCards());
  state.attackCards = [];
  state.defenseCards = [];
}

function clearTableToHand(player) {
  player.hand.push(...tableCards());
  state.attackCards = [];
  state.defenseCards = [];
}

function drawToSix(player) {
  while (player.hand.length < 6 && state.deck.length > 0) {
    player.hand.push(state.deck.shift());
  }
}

function refillFrom(startIndex) {
  for (const index of orderedActiveIndices(startIndex)) {
    drawToSix(state.players[index]);
  }
  sortAllHands();
}

function checkGameOver() {
  const active = state.players.filter((player) => !isOut(player));
  if (active.length > 1) return false;

  state.phase = "gameOver";
  state.busy = false;

  if (active.length === 0) {
    state.status = "Nobody is durak. Suspicious table draw.";
    state.speaker = "Table";
    state.speech = "Ничья. Everybody survives, barely.";
    return true;
  }

  const loser = active[0];
  state.status = loser.human ? "You are the durak." : `${loser.name} is the durak.`;
  const winner = state.players.find((player) => player.id !== loser.id && player.win) || state.players[0];
  state.speaker = winner.name;
  state.speech = loser.human
    ? randomLine(winner.win || ["Durak confirmed."])
    : randomLine(loser.lose || [`${loser.name} is durak. Delicious.`]);
  return true;
}

function startBout(newAttackerIndex) {
  state.attackerIndex = newAttackerIndex;
  state.defenderIndex = nextActiveIndex(newAttackerIndex);
  state.phase = "attack";
  state.busy = false;

  if (state.defenderIndex === -1 || checkGameOver()) {
    render();
    return;
  }

  const a = attacker();
  const d = defender();
  state.status = `${a.human ? "You" : a.name} attack${a.human ? "" : "s"} ${d.human ? "you" : d.name}.`;
  render();
  scheduleAdvance(520);
}

function completeDefense() {
  const oldDefenderIndex = state.defenderIndex;
  clearTableToDiscard();
  refillFrom(state.attackerIndex);
  if (checkGameOver()) {
    render();
    return;
  }
  state.speaker = defender().name;
  state.speech = defender().human ? "You survived the bout. Now attack." : randomLine(defender().defend || ["Defended."]);
  startBout(oldDefenderIndex);
}

function defenderTakes(taker, tauntSource = attacker()) {
  const oldDefenderIndex = state.defenderIndex;
  clearTableToHand(taker);
  taker.hand = sortHand(taker.hand);
  state.speaker = tauntSource.name;
  state.speech = taker.human
    ? randomLine(tauntSource.playerTakes || ["Take the pile."])
    : randomLine(taker.take || ["I take."]);
  state.status = `${taker.human ? "You" : taker.name} take${taker.human ? "" : "s"} the table.`;
  refillFrom(state.attackerIndex);
  if (checkGameOver()) {
    render();
    return;
  }
  const nextIndex = nextActiveIndex(oldDefenderIndex);
  render();
  window.setTimeout(() => startBout(nextIndex), 720);
}

function scheduleAdvance(delay = 350) {
  window.setTimeout(advanceAi, delay);
}

function advanceAi() {
  if (state.phase === "gameOver" || state.busy) return;
  if (attacker().human && state.phase === "attack") return;
  if (defender().human && state.phase === "defend") return;

  if (state.phase === "attack") {
    aiAttack();
    return;
  }

  if (state.phase === "defend") {
    aiDefend();
  }
}

function aiAttack() {
  const a = attacker();
  const legal = validAttackCards(a.hand, defender().hand.length);

  if (!legal.length) {
    if (allDefended()) {
      completeDefense();
    } else {
      state.speaker = a.name;
      state.speech = randomLine(a.nudge || ["No attack."]);
      completeDefense();
    }
    return;
  }

  const attackCard = removeCard(a.hand, smallestCard(legal).id);
  state.attackCards.push(attackCard);
  state.defenseCards.push(null);
  state.phase = "defend";
  state.speaker = a.name;
  state.speech = randomLine(a.attack || ["Attack."]);
  state.status = `${a.name} attacks ${defender().human ? "you" : defender().name} with ${attackCard.rank}${attackCard.glyph}.`;
  playSound("card");
  render();
  scheduleAdvance(700);
}

function aiDefend() {
  const d = defender();
  const attackIndex = state.defenseCards.findIndex((card) => !card);
  const attackCard = state.attackCards[attackIndex];
  const defense = findDefense(d.hand, attackCard);

  if (!defense) {
    defenderTakes(d);
    return;
  }

  state.defenseCards[attackIndex] = removeCard(d.hand, defense.id);
  state.speaker = d.name;
  state.speech = randomLine(d.defend || ["Defended."]);
  state.status = `${d.name} defends with ${defense.rank}${defense.glyph}.`;
  playSound("card");
  render();

  if (allDefended()) {
    const legal = validAttackCards(attacker().hand, d.hand.length);
    const keepGoing = legal.length && state.attackCards.length < 6 && Math.random() < 0.54;
    state.phase = keepGoing ? "attack" : "settle";
    window.setTimeout(() => {
      if (state.phase === "settle") completeDefense();
      else advanceAi();
    }, 760);
  } else {
    state.phase = "defend";
    scheduleAdvance(600);
  }
}

function playerPlay(card) {
  if (state.phase === "attack" && attacker().human) {
    playerAttack(card);
    return;
  }
  if (state.phase === "defend" && defender().human) {
    playerDefend(card);
  }
}

function playerAttack(card) {
  if (!isValidAttack(card, defender().hand.length)) {
    state.status = "You can only add matching ranks after the first attack.";
    state.speaker = "Bear";
    state.speech = "Rules, comrade. Even bear knows rules.";
    render();
    return;
  }

  const played = removeCard(attacker().hand, card.id);
  state.attackCards.push(played);
  state.defenseCards.push(null);
  state.phase = "defend";
  state.status = `${defender().name} is deciding whether that was worth respecting.`;
  state.speaker = "You";
  state.speech = `You attack with ${played.rank}${played.glyph}.`;
  playSound("card");
  render();
  scheduleAdvance(560);
}

function playerDefend(card) {
  const attackIndex = state.defenseCards.findIndex((defense) => !defense);
  const attackCard = state.attackCards[attackIndex];

  if (!canBeat(card, attackCard)) {
    state.status = `That card cannot beat ${attackCard.rank}${attackCard.glyph}.`;
    state.speaker = attacker().name;
    state.speech = randomLine(attacker().nudge || ["Illegal move. Very avant-garde."]);
    render();
    return;
  }

  const played = removeCard(defender().hand, card.id);
  state.defenseCards[attackIndex] = played;
  state.status = "You defended. The attacker may throw in another matching rank.";
  state.speaker = "You";
  state.speech = `You defend with ${played.rank}${played.glyph}.`;
  playSound("card");
  render();

  if (allDefended()) {
    const legal = validAttackCards(attacker().hand, defender().hand.length);
    const keepGoing = legal.length && state.attackCards.length < 6 && Math.random() < 0.58;
    state.phase = keepGoing ? "attack" : "settle";
    window.setTimeout(() => {
      if (state.phase === "settle") completeDefense();
      else advanceAi();
    }, 760);
  }
}

function playerDone() {
  if (!(state.phase === "attack" && attacker().human && allDefended())) return;
  completeDefense();
}

function playerTake() {
  if (!(state.phase === "defend" && defender().human)) return;
  defenderTakes(defender(), attacker());
}

function nudgeTable() {
  const talkers = state.players.filter((player) => !player.human);
  const speaker = talkers[Math.floor(Math.random() * talkers.length)];
  state.speaker = speaker.name;
  state.speech = randomLine(speaker.nudge || speaker.attack || ["Move already."]);
  playSound("taunt");
  render();
}

function makeCard(card, options = {}) {
  const div = document.createElement("div");
  div.className = `card ${card.color}-card ${options.className || ""}`.trim();
  div.dataset.cardId = card.id;
  div.setAttribute("aria-label", `${card.rank} of ${card.suit}`);
  div.innerHTML = `
    <span class="rank">${card.rank}</span>
    <span class="suit">${card.glyph}</span>
    <span class="big-suit">${card.glyph}</span>
    <span class="corner">${card.rank}</span>
  `;
  if (options.onClick) div.addEventListener("click", () => options.onClick(card));
  return div;
}

function makeBack(index) {
  const div = document.createElement("div");
  div.className = "card back";
  div.style.setProperty("--tilt", `${(index - 2.5) * 2.6}deg`);
  return div;
}

function render() {
  const trumpSuit = suits.find((suit) => suit.key === state.trumpSuit);
  els.deckCount.textContent = `Deck ${state.deck.length}`;
  els.trumpLabel.textContent = `Trump ${trumpSuit.glyph}`;
  els.discardCount.textContent = `Discard ${state.discard.length}`;
  els.roundLabel.textContent = roundLabel();
  els.statusText.textContent = state.status;
  els.bearSpeech.textContent = state.speech;
  els.bearMood.textContent = state.speaker || "стол говорит";
  els.bearSpeech.classList.remove("toast");
  els.gameShell.dataset.mode = String(state.mode);
  window.requestAnimationFrame(() => els.bearSpeech.classList.add("toast"));

  els.modeButtons.forEach((button) => {
    const isActive = Number(button.dataset.mode) === state.mode;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  renderOpponents();
  renderTrump();
  renderBattlefield();
  renderPlayerHand();
  renderControls();
}

function roundLabel() {
  if (state.phase === "gameOver") return "Game over";
  const a = attacker();
  const d = defender();
  if (!a || !d) return `${state.mode} player table`;
  return `${a.human ? "You" : a.name} vs ${d.human ? "you" : d.name}`;
}

function renderOpponents() {
  els.opponentRow.replaceChildren();
  state.players.filter((player) => !player.human).forEach((player) => {
    const card = document.createElement("article");
    card.className = "opponent-card";
    card.dataset.player = player.id;
    if (attacker()?.id === player.id || defender()?.id === player.id) card.classList.add("active-turn");

    const top = document.createElement("div");
    top.className = "opponent-top";
    top.innerHTML = `
      <div>
        <div class="opponent-name">${player.name}</div>
        <div class="opponent-role">${player.role} · ${player.hand.length} cards</div>
      </div>
    `;

    const miniHand = document.createElement("div");
    miniHand.className = "opponent-mini-hand";
    player.hand.slice(0, 6).forEach((_, index) => miniHand.appendChild(makeBack(index)));
    card.append(top, miniHand);
    els.opponentRow.appendChild(card);
  });
}

function renderTrump() {
  els.trumpCard.replaceChildren();
  if (state.deck.length > 0) {
    els.trumpCard.appendChild(makeCard(state.trumpCard, { className: "mini" }));
    const note = document.createElement("div");
    note.className = "trump-note";
    note.textContent = "Trump";
    els.trumpCard.appendChild(note);
  } else {
    const note = document.createElement("div");
    note.className = "trump-note";
    note.textContent = "Deck empty";
    els.trumpCard.appendChild(note);
  }
}

function renderBattlefield() {
  els.battlefield.replaceChildren();
  for (let i = 0; i < 6; i += 1) {
    const pair = document.createElement("div");
    pair.className = "pair";
    const slot = document.createElement("div");
    slot.className = "slot";
    pair.appendChild(slot);

    if (state.attackCards[i]) {
      pair.appendChild(makeCard(state.attackCards[i], { className: "attack-card" }));
    }
    if (state.defenseCards[i]) {
      pair.appendChild(makeCard(state.defenseCards[i], { className: "defense-card" }));
    }
    els.battlefield.appendChild(pair);
  }
}

function renderPlayerHand() {
  const player = state.players[0];
  els.playerHand.replaceChildren();
  player.hand.forEach((card) => {
    const playable = isPlayerCardPlayable(card);
    const cardEl = makeCard(card, {
      className: playable ? "playable" : "unplayable",
      onClick: playable ? () => playerPlay(card) : () => rejectMove(),
    });
    els.playerHand.appendChild(cardEl);
  });
  updatePlayerHandOverlap();
}

function updatePlayerHandOverlap() {
  const cards = [...els.playerHand.children];
  els.playerHand.style.removeProperty("--hand-overlap");

  if (window.innerWidth > 600 || window.innerWidth > window.innerHeight || cards.length < 2) return;

  const cardWidth = cards[0].getBoundingClientRect().width;
  const availableWidth = Math.max(0, els.playerHand.clientWidth - 12);
  const fittedMargin = (availableWidth - cardWidth * cards.length) / (cards.length - 1);
  const overlap = Math.max(-(cardWidth - 6), Math.min(-10, fittedMargin));
  els.playerHand.style.setProperty("--hand-overlap", `${overlap}px`);
}

function isPlayerCardPlayable(card) {
  if (state.phase === "attack" && attacker().human) return isValidAttack(card, defender().hand.length);
  if (state.phase === "defend" && defender().human) {
    const attackCard = state.attackCards[state.defenseCards.findIndex((defense) => !defense)];
    return canBeat(card, attackCard);
  }
  return false;
}

function rejectMove() {
  state.status = state.phase === "defend"
    ? "That card does not beat the attack."
    : "That card is not legal right now.";
  const speaker = attacker().human ? defender() : attacker();
  state.speaker = speaker.name;
  state.speech = randomLine(speaker.nudge || ["Illegal move. Very avant-garde."]);
  render();
}

function renderControls() {
  els.doneButton.disabled = !(state.phase === "attack" && attacker().human && allDefended());
  els.takeButton.disabled = !(state.phase === "defend" && defender().human);
}

els.newGameButton.addEventListener("click", () => {
  playSound("shuffle");
  newGame(state.mode);
});
els.doneButton.addEventListener("click", () => {
  playSound("success");
  playerDone();
});
els.takeButton.addEventListener("click", () => {
  playSound("card");
  playerTake();
});
els.tauntButton.addEventListener("click", nudgeTable);
els.modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playSound("shuffle");
    newGame(Number(button.dataset.mode));
    closeMenu();
  });
});
els.menuButton.addEventListener("click", openMenu);
els.closeMenuButton.addEventListener("click", () => closeMenu());
els.menuBackdrop.addEventListener("click", () => closeMenu());
els.soundToggle.checked = soundEnabled;
els.soundToggle.addEventListener("change", () => {
  soundEnabled = els.soundToggle.checked;
  try {
    window.localStorage.setItem("durakSound", soundEnabled ? "on" : "off");
  } catch {
    // The setting still works for this session when storage is unavailable.
  }
  if (soundEnabled) playSound("success");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && els.gameShell.classList.contains("menu-open")) closeMenu();
});
window.addEventListener("resize", () => window.requestAnimationFrame(updatePlayerHandOverlap));

newGame(2);
