
// Конфигурация игры - здесь вы можете легко добавлять и редактировать уровни
    const gameConfig = {
      playerName: "Софа", // Имя именинницы
      // Видео для финального экрана
      finalVideo: "https://example.com/video.mp4", // Замените на реальную ссылку
      // Уровни игры
      levels: [
        {
          title: "что показывает Рома?",
          image: "img/1.jpg",
          type: "choice",
          options: [
            { text: "Cердечко", correct: true },
            { text: "Треугольник", correct: false },
            { text: "Руки", correct: false },
            { text: "Зубы", correct: false }
          ],
          correctResponse: "Правильно! Ромик показывает сердечко!",
          incorrectResponse: "Не угадала! Попробуй ещё."
        },

         {
          title: "кто нарисован на футболке?",
          image: "img/3.jpg",
          type: "choice",
          options: [
            { text: "Анджелина Джоли", correct: false },
            { text: "Дженна Ортега", correct: true },
            { text: "Джулианна Мур", correct: false },
            { text: "Эми Адамс", correct: false }
          ],
          correctResponse: "Правильно! Дженна Ортега!",
          incorrectResponse: "Не угадала! Попробуй ещё."
        },
         
       {
          title: "На какой фото Ромик?",
          image: "img/4.jpg",
          type: "choice",
          options: [
            { text: "1", correct: false },
            { text: "2", correct: false },
            { text: "3", correct: false },
            { text: "4", correct: false },
            { text: "на всех", correct: true }
          ],
          correctResponse: "Правильно! Тут везде Ромик!",
          incorrectResponse: "Не угадала! Попробуй ещё."
        },


            {
          title: "как называется картина",
          image: "img/6.jpg",
          type: "choice",
          options: [
            { text: "три богатыря", correct: true },
            { text: "Стоим на посту", correct: false },
            { text: "куда пойти, куда податся", correct: false },
            { text: "Три витезя", correct: false },
          ],
          correctResponse: "Правильно! три богатыря!",
          incorrectResponse: "Не угадала! Попробуй ещё."
        },



        
            {
          title: "На какой площади находится Мама?",
          image: "img/5.jpg",
          type: "choice",
          options: [
            { text: "на Московской", correct: false },
            { text: "на красивой", correct: false },
            { text: "На красной", correct: true },
            { text: "На столичной", correct: false },
            { text: "на золотой", correct: false }
          ],
          correctResponse: "Правильно! Это красная площать!",
          incorrectResponse: "Не угадала! Попробуй ещё."
        },

        {
          title: "Какое блюдо папа готовит лучше всего на завтрак?",
          type: "choice",
          options: [
            { text: "Блины", correct: false},
            { text: "Борщ", correct:false},
            { text: "Пельмени", correct: false},
            { text: "Яичница", correct: true }
          ],
          correctResponse: "Верно! Яичница с помидорчиками и сосисками!",
          incorrectResponse: "Нет, Попробуй ещё!"
        },

              {
          title: "В каком городе вы находитесь?",
           image: "img/7.jpg",
          type: "choice",
          options: [
            { text: "Кимры", correct: false},
            { text: "Запрудня", correct:false},
            { text: "Дубна", correct: true},
            { text: "Вербилки", correct: false }
          ],
          correctResponse: "Верно!",
          incorrectResponse: "Нет, Попробуй ещё!"
        },

        {
          title: "Это кто тут хомячет?",
          image: "img/2.jpg",
          type: "choice",
          options: [
            { text: "Лера", correct: false },
            { text: "Софа", correct: true },
            { text: "Вика", correct: false },
            { text: "Даша", correct: false }
          ],
          correctResponse: "Да! Это же Софа!",
          incorrectResponse: "Неправильно!."
        },
        // Добавьте здесь дополнительные уровни по аналогии
      ]
    };

    // Элементы DOM
    const welcomeScreen = document.getElementById('welcome-screen');
    const gameScreen = document.getElementById('game-screen');
    const finalScreen = document.getElementById('final-screen');
    const startButton = document.getElementById('start-button');
    const nextButton = document.getElementById('next-button');
    const finishButton = document.getElementById('finish-button');
    const restartButton = document.getElementById('restart-button');
    const levelTitle = document.getElementById('level-title');
    const levelImage = document.getElementById('level-image');
    const levelContent = document.getElementById('level-content');
    const resultMessage = document.getElementById('result-message');
    const progressBar = document.getElementById('progress');
    const birthdayVideo = document.getElementById('birthday-video');

    // Переменные состояния игры
    let currentLevel = 0;
    let gameStarted = false;

    // Инициализация игры
    function initGame() {
      startButton.addEventListener('click', startGame);
      nextButton.addEventListener('click', nextLevel);
      finishButton.addEventListener('click', finishGame);
      restartButton.addEventListener('click', restartGame);
      
      // Обновляем имя именинницы
      document.title = `С Днём Рождения, ${gameConfig.playerName}!`;
      document.querySelector('h1').textContent = `С Днём Рождения, ${gameConfig.playerName}! 🎂`;
      
      // Устанавливаем видео
      birthdayVideo.src = gameConfig.finalVideo;
    }

    // Начало игры
    function startGame() {
      gameStarted = true;
      currentLevel = 0;
      welcomeScreen.classList.add('hidden');
      gameScreen.classList.remove('hidden');
      loadLevel(currentLevel);
    }

    // Загрузка уровня
    function loadLevel(levelIndex) {
      if (levelIndex >= gameConfig.levels.length) {
        finishGame();
        return;
      }

      const level = gameConfig.levels[levelIndex];
      
      // Обновляем прогресс
      const progressPercent = ((levelIndex + 1) / gameConfig.levels.length) * 100;
      progressBar.style.width = `${progressPercent}%`;
      
      // Заполняем данные уровня
      levelTitle.textContent = `Уровень ${levelIndex + 1}: ${level.title}`;
      
      if (level.image) {
        levelImage.src = level.image;
        levelImage.classList.remove('hidden');
      } else {
        levelImage.classList.add('hidden');
      }
      
      levelContent.innerHTML = '';
      resultMessage.textContent = '';
      resultMessage.className = 'result-message';
      
      nextButton.classList.add('hidden');
      finishButton.classList.add('hidden');
      
      // Создаем содержимое в зависимости от типа уровня
      if (level.type === 'choice') {
        const questionElem = document.createElement('p');
        questionElem.textContent = level.question;
        questionElem.style.fontWeight = 'bold';
        questionElem.style.marginBottom = '15px';
        levelContent.appendChild(questionElem);
        
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'options-container';
        
        level.options.forEach(option => {
          const button = document.createElement('button');
          button.textContent = option.text;
          button.addEventListener('click', () => checkAnswer(option.correct, level));
          optionsContainer.appendChild(button);
        });
        
        levelContent.appendChild(optionsContainer);
      }
      // Здесь можно добавить другие типы заданий (ввод текста, сопоставление и т.д.)
    }

    // Проверка ответа
    function checkAnswer(isCorrect, level) {
      if (isCorrect) {
        resultMessage.textContent = level.correctResponse;
        resultMessage.classList.add('correct');
        
        // Блокируем кнопки после ответа
        const buttons = levelContent.querySelectorAll('button');
        buttons.forEach(btn => {
          btn.disabled = true;
          if (btn.textContent === level.options.find(opt => opt.correct).text) {
            btn.style.background = '#2e7d32';
          }
        });
        
        // Показываем кнопку "Дальше"
        if (currentLevel < gameConfig.levels.length - 1) {
          nextButton.classList.remove('hidden');
        } else {
          finishButton.classList.remove('hidden');
        }
      } else {
        resultMessage.textContent = level.incorrectResponse;
        resultMessage.classList.add('incorrect');
      }
    }

    // Следующий уровень
    function nextLevel() {
      currentLevel++;
      loadLevel(currentLevel);
    }

    // Завершение игры
    function finishGame() {
      gameScreen.classList.add('hidden');
      finalScreen.classList.remove('hidden');
      launchBalloons();
      birthdayVideo.play();
    }

    // Перезапуск игры
    function restartGame() {
      finalScreen.classList.add('hidden');
      welcomeScreen.classList.remove('hidden');
      const balloonsContainer = document.getElementById('balloons-container');
      balloonsContainer.innerHTML = '';
    }

    // Запуск шариков
    function launchBalloons() {
      const balloonsContainer = document.getElementById('balloons-container');
      balloonsContainer.innerHTML = '';
      
      const colors = ['#e91e63', '#2196f3', '#4caf50', '#ff9800', '#9c27b0'];
      
      for (let i = 0; i < 25; i++) {
        setTimeout(() => {
          const balloon = document.createElement('div');
          balloon.className = 'balloon';
          balloon.style.left = `${Math.random() * 100}%`;
          balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
          balloon.style.animation = `float ${8 + Math.random() * 7}s linear forwards`;
          
          balloonsContainer.appendChild(balloon);
          
          // Удаляем шарик после завершения анимации
          setTimeout(() => {
            balloon.remove();
          }, 15000);
        }, i * 300);
      }
    }

    // Инициализируем игру при загрузке страницы
    window.addEventListener('DOMContentLoaded', initGame);