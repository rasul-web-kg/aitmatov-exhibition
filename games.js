{
  const workspace = document.querySelector('.game-workspace');
  const choices = [...document.querySelectorAll('[data-game]')];
  const yard = workspace.querySelector('.shipyard');
  const model = workspace.querySelector('.ship-model');
  const partsCount = document.querySelector('#parts-count');
  const intro = document.querySelector('#game-intro');
  const level = document.querySelector('#game-level');
  const difficulty = document.querySelector('#game-difficulty');
  const question = document.querySelector('#game-question');
  const answers = workspace.querySelector('.game-answers');
  const message = document.querySelector('#game-feedback');
  const next = document.querySelector('#game-next');
  const restart = document.querySelector('#game-reset');
  const progress = workspace.querySelector('.game-progress');
  const facts = document.querySelector('.facts-grid');
  const characterStage = workspace.querySelector('.character-stage');
  const portrait = characterStage.querySelector('img');
  const characterCaption = document.querySelector('#character-caption');
  const characterPhoto = document.querySelector('#character-photo-source');
  const actorArchives = {
    8:'https://sputnik.kg/20220625/kyrgyzstan-madaniyat-akter-bolot-bejshenaliev-surot-1065571092.html',
    9:'https://ru.sputnik.kg/20240229/kyrgyzstan-shamshiev-arkhiv-fotografiya-1083024360.html'
  };
  const portraitImage = index => 'images/games/character-' + String(index + 1).padStart(2,'0') + '.png';
  const introKeys = {books:'bookIntro',films:'filmIntro',ship:'shipIntro'};
  const shipSections = [100,93,85,78,72,66,60,54,47,36,0];
  const shuffledChoices = () => {
    const options = [0,1,2,3];
    for (let index=options.length-1;index>0;index--) {
      const other = Math.floor(Math.random() * (index+1));
      [options[index],options[other]] = [options[other],options[index]];
    }
    return options;
  };
  const newRun = (mode) => ({
    current:0, score:0, responses:[], rejected:[], complete:false,
    options:gameQuestions[mode].map(shuffledChoices)
  });

  const runs = Object.fromEntries(Object.keys(gameQuestions).map(key=>[key,newRun(key)]));
  let mode = 'books';

  function optionText(option) {
    if (Array.isArray(option)) return locale.row(option);
    if (gameNames[option]) return locale.row(gameNames[option]);
    return locale.catalog(option);
  }

  function addPart(index) {
    const piece = document.createElement('img');
    piece.className = 'ship-piece';
    piece.src = 'images/games/ak-keme.png';
    piece.alt = '';
    piece.style.setProperty('--piece-top', shipSections[index] + '%');
    piece.style.setProperty('--piece-bottom', Math.max(0,100-shipSections[index-1]-.22) + '%');
    model.append(piece);
  }

  function updateShip(score) {
    if (mode !== 'ship') return;
    const parts = [...model.querySelectorAll('.ship-piece')];
    parts.slice(score).forEach(part=>part.remove());
    for (let index=parts.length+1;index<=score;index++) addPart(index);
    partsCount.textContent = score + ' / ' + gameQuestions.ship.length;
    yard.classList.toggle('ship-complete',score === gameQuestions.ship.length);
  }

  function updateCharacter(index, revealed, correctOption) {
    characterStage.hidden = mode !== 'films';
    if (characterStage.hidden) return;
    const source = portraitImage(index);
    if (portrait.getAttribute('src') !== source) {
      portrait.style.clipPath = characterContours[index];
      portrait.src = source;
    }
    characterStage.dataset.revealed = String(revealed);
    characterCaption.textContent = revealed ? optionText(correctOption) : locale.get('hiddenCharacter');
    characterPhoto.hidden = !revealed || !actorArchives[index];
    if (characterPhoto.hidden) characterPhoto.removeAttribute('href');
    else characterPhoto.href = actorArchives[index];
  }

  function render() {
    const run = runs[mode];
    const rounds = gameQuestions[mode];
    const index = run.current;
    const [prompt,options] = rounds[index];
    const unlocked = run.responses.length > index;
    const choice = run.responses[index];
    const end = index === rounds.length - 1;
    workspace.dataset.gameMode = mode;
    yard.hidden = mode !== 'ship';
    choices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.game === mode)));
    intro.textContent = locale.get(introKeys[mode]);
    level.textContent = locale.get('gameLevel') + ' ' + (index+1) + ' / ' + rounds.length;
    difficulty.textContent = locale.get(index < 3 ? 'mediumLevel' : index < 7 ? 'advancedLevel' : 'hardLevel');
    progress.replaceChildren(...rounds.map((_,position) => {
      const mark = document.createElement('span');
      if (position < run.responses.length) mark.dataset.mark = run.responses[position] === 0 ? 'right' : 'wrong';
      else if (position === index) mark.dataset.mark = 'current';
      return mark;
    }));
    updateShip(run.score);
    updateCharacter(index, unlocked, options[0]);
    next.hidden = !unlocked || run.complete;
    next.textContent = locale.get(end ? 'gameFinish' : 'gameNext');
    restart.hidden = !run.complete;
    answers.replaceChildren();
    message.className = 'game-feedback';
    if (run.complete) {
      question.textContent = locale.get(mode === 'ship' ? 'shipBuilt' : 'gameDone');
      message.textContent = mode === 'ship' ? locale.get('shipStory') : locale.get('gameScore') + ' · ' + run.score + ' / ' + rounds.length;
      return;
    }
    question.textContent = locale.row(prompt);
    for (const option of run.options[index]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'game-answer';
      button.dataset.option = option;
      button.textContent = optionText(options[option]);
      button.disabled = unlocked || run.rejected.includes(option);
      if ((unlocked && option === 0) || (unlocked && option === choice) || run.rejected.includes(option)) {
        const correct = option === 0;
        button.dataset.result = correct ? 'right' : 'wrong';
        button.textContent = (correct ? '✓ ' : '× ') + button.textContent;
      }
      button.addEventListener('click',()=>answer(option));
      answers.append(button);
    }
    if (unlocked) {
      const correct = choice === 0;
      message.classList.add(correct ? 'is-correct' : 'is-incorrect');
      message.textContent = correct ? locale.get(mode === 'ship' ? 'partAdded' : 'gameCorrect') :
        locale.get('gameIncorrect') + ' · ' + optionText(options[0]);
    } else if (run.rejected.length) {
      message.classList.add('is-incorrect');
      message.textContent = locale.get('gameRetry');
    } else message.textContent = '';
  }

  function answer(option) {
    const run = runs[mode];
    if (run.complete || run.responses.length > run.current || run.rejected.includes(option)) return;
    const correct = option === 0;
    if (mode === 'ship' && !correct) run.rejected.push(option);
    else {
      run.responses.push(option);
      if (correct) run.score++;
    }
    feedback.cue(correct ? 'open' : 'close');
    render();
    if (mode === 'films' && run.current + 1 < gameQuestions.films.length) {
      const upcomingPortrait = new Image();
      upcomingPortrait.src = portraitImage(run.current + 1);
    }
    feedback.animate(message,{opacity:.3,y:4},{opacity:1,y:0,duration:.23,ease:'power2.out',clearProps:'opacity,transform'});
    if (next.hidden) answers.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
    else next.focus({preventScroll:true});
  }

  choices.forEach(button=>button.addEventListener('click',() => {
    if (button.dataset.game === mode) return;
    mode = button.dataset.game;
    render();
    feedback.animate(question,{opacity:.25,y:9},{opacity:1,y:0,duration:.34,ease:'power2.out',clearProps:'opacity,transform'});
  }));
  next.addEventListener('click',() => {
    const run = runs[mode];
    if (run.responses.length <= run.current || run.complete) return;
    if (run.current === gameQuestions[mode].length - 1) {
      run.complete = true;
      if (mode === 'ship') feedback.cue('scene');
    } else {
      run.current++;
      run.rejected = [];
    }
    render();
    question.focus({preventScroll:true});
  });
  restart.addEventListener('click',() => {
    runs[mode] = newRun(mode);
    render();
    question.focus({preventScroll:true});
  });

  const factCards = aitmatovFacts.map(([title,text,source],index) => {
    const card = document.createElement('details');
    const heading = document.createElement('summary');
    const position = document.createElement('span');
    position.className = 'fact-number';
    position.textContent = String(index+1).padStart(2,'0');
    const label = document.createElement('span');
    const body = document.createElement('div');
    body.className = 'fact-body';
    const copy = document.createElement('p');
    const link = document.createElement('a');
    link.href = source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    heading.append(position,label);
    body.append(copy,link);
    card.append(heading,body);
    facts.append(card);
    return () => {
      label.textContent = locale.row(title);
      copy.textContent = locale.row(text);
      link.textContent = locale.get('factSource') + ' ↗';
    };
  });

  function localizeGames() {
    render();
    factCards.forEach(update=>update());
  }
  document.addEventListener('languagechange',localizeGames);
  localizeGames();
}
