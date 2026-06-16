(function () {
  'use strict';

  var PROGRAMS = {
    home: [
      {
        flagship: true,
        badge: 'ФЛАГМАН',
        title: 'Метод Усмановой',
        text: '<strong>Освоите технику и втянетесь в регулярные тренировки</strong> — без травм и через силу. Первая программа, с которой начинают все ученицы Кати.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/129/h/9993958238de93cfb42027db3748b8fe.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/111/h/8c1e88fa26a8c0a386b0789c8835133e.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      },
      {
        tag: 'Марафон',
        title: 'Стройности',
        text: '<strong>Первый видимый результат за 21 день</strong> — уходит первый жир, появляется тонус и лёгкость. Для тех, кто стартует с нуля.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/243/h/b425fe3374dfff385aa5305db7156a5f.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      },
      {
        tag: 'Марафон',
        title: 'Упругая попа 1.0',
        text: '<strong>Первый объём и подтянутость ягодиц</strong> — с собственным весом. Для тех, кто впервые целенаправленно работает над попой.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/265/h/d8acf94578d7aa9c71f7b487c818a4b4.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      },
      {
        tag: 'Марафон',
        title: 'Упругая попа 2.0',
        text: '<strong>Плотные, упругие ягодицы</strong> — следующий уровень после 1.0. С резинкой и утяжелителями, для подготовленных.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/115/h/24010713a536c083b2ec7afd7c1d1a14.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      },
      {
        tag: 'Марафон',
        title: 'Плоский живот',
        text: '<strong>Убрать вываливающийся живот,</strong> который не уходит даже после похудения. Тренировки на глубокие мышцы пресса.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/284/h/9c599cbd2f0e39fa1bd12c09072e4db2.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/315/h/48ec0a51911ca164eb3b4030fefefbe0.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      },
      {
        tag: 'Курс',
        title: 'Жиросжигающий',
        text: '<strong>Сжечь жир и проявить рельеф — за 6 недель.</strong> Для тех, кто уже тренировался: с гантелями, по схеме интервальных нагрузок.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/351/h/4bbdff61ee6ece8379588a12d384bcf1.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/51/h/15de2ca75857102388943fbc5e22e541.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      }
    ],
    gym: [
      {
        tag: 'Курс',
        title: 'Для зала',
        text: '<strong>Мышцы снова растут</strong> — когда дома прогресс уже встал. Готовая программа для зала на мышечный объём.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/182/h/8261c10bf388dcc255c1368cf0ada516.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/116/h/62ceb8659f963b8212d5e436cbf35287.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      }
    ],
    pregnancy: [
      {
        tag: 'Курс',
        title: 'Для беременных',
        text: '<strong>Лёгкие роды и тело без перегрузки</strong> — безопасные тренировки на всех триместрах. Те самые, по которым Катя тренировалась в свои беременности: спина, тазовое дно, подготовка к родам.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/389/h/670dcb85eab5786fd01def671ea3da4f.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/64/h/a8705768b8d2efe42279a16d72d82371.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      },
      {
        tag: 'Курс',
        title: 'Восстановление<br>после родов',
        text: '<strong>Вернётесь в форму после родов и кесарева</strong> — сначала диастаз, тазовое дно и осанка, потом стройность и тонус. По системе, по которой Катя возвращалась сама.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/97/h/b88878684e2c798665d456e839aae6c7.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/73/h/72d06e083a42cb05432cadc2264550a8.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      }
    ],
    nutrition: [
      {
        flagship: true,
        badge: 'БЕСТСЕЛЛЕР',
        title: 'ИИ-нутрициолог',
        text: '<strong>Едите без срывов и понимаете своё тело</strong> — питание, тренировки, анализы в кармане. Подскажет, поддержит, не осудит.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/104/h/468c85a2ea7c865ae30349257111fd6f.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/348/h/98c6cf5575a3e22e424a7efcdfbbc196.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      },
      {
        tag: 'Курс',
        title: 'По питанию',
        text: '<strong>Сбросить вес без диет и жёстких ограничений.</strong> Избавиться от срывов, заедания и качелей веса.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/187/h/8471238dd04bfc42ccdcc32a9607164f.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/108/h/e802978007ed4b23486233cc59ae6c9d.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      }
    ],
    selflove: [
      {
        tag: 'Любовь к себе',
        title: 'Любовь к себе 1.0',
        text: '<strong>Перестать ненавидеть своё отражение</strong> и начать тренироваться из любви, а не из злости.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/223/h/9c1c658f32e34dff3aa500d44a2a6e00.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/253/h/4de59303c835f6c27ffe52b61fe7f1c4.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      },
      {
        tag: 'Любовь к себе',
        title: 'Любовь к себе 2.0',
        text: '<strong>Не приносить себя в жертву</strong> — ни делам, ни близким, ни еде. Вторая ступень после 1.0.',
        img: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/417/h/aa1e13d1be6e5c91fae1b4ea930dba97.png',
        imgDesktop: 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/232/h/a8e50813d27a044c84be5a24be8a4b9b.png',
        url: 'june_top5.html?utm_source=main&utm_medium=usmanovafit&utm_campaign=june_top5'
      }
    ]
  };

  var FAQ = [
    {
      q: 'Подойдёт ли мне программа, если я никогда не тренировалась?',
      a: 'Да. На витрине есть программы для старта с нуля — например, Метод Усмановой и Марафон стройности. Катя показывает и объясняет каждое движение, вы просто повторяете.'
    },
    {
      q: 'Сколько времени в день нужно на тренировки?',
      a: 'От 20 до 45 минут. Заниматься можно в любое удобное время — расписания нет, уроки открыты.'
    },
    {
      q: 'Можно ли тренироваться дома? Нужно ли оборудование?',
      a: 'Да, все программы рассчитаны на занятия дома. Для большинства достаточно коврика и собственного веса.'
    },
    {
      q: 'На какой срок открывается доступ к программе?',
      a: 'Срок доступа указан в описании каждой программы.'
    },
    {
      q: 'Можно ли оплатить в рассрочку?',
      a: 'Да, рассрочка доступна. Условия указаны при оформлении заказа.'
    },
    {
      q: 'Могу ли я оплатить картой иностранного банка?',
      a: 'Да. При оформлении заказа нажмите «Оплатить картой иностранного банка».'
    },
    {
      q: 'Я живу не в России. Смогу заниматься?',
      a: 'Да. Тренировки доступны в любой точке мира — нужен только смартфон, планшет или компьютер с интернетом.'
    },
    {
      q: 'Как я получу доступ после оплаты?',
      a: 'Доступ к программам открывается в личном кабинете сразу после оплаты. Авторизация — по номеру телефона.'
    },
    {
      q: 'Я оплатила, но не вижу доступ. Что делать?',
      a: 'Проверьте, что авторизовались по тому же номеру телефона. Если доступа всё равно нет, напишите в поддержку.'
    },
    {
      q: 'Остались вопросы?',
      a: 'Напишите нам — поможем выбрать программу. ВК: vk.ru/usmanovateam, почта: help@usmanovasport.ru'
    }
  ];

  var CONTAINER_MAP = {
    home: 'programsHome',
    gym: 'programsGym',
    pregnancy: 'programsPregnancy',
    nutrition: 'programsNutrition',
    selflove: 'programsSelflove'
  };

  function renderProgramImage(p) {
    if (p.imgDesktop) {
      return (
        '<picture class="program-card__media">' +
          '<source media="(min-width: 1021px)" srcset="' + p.imgDesktop + '">' +
          '<img class="program-card__img" src="' + p.img + '" alt="' + p.title + '" loading="lazy">' +
        '</picture>'
      );
    }

    return '<img class="program-card__img program-card__media" src="' + p.img + '" alt="' + p.title + '" loading="lazy">';
  }

  function renderPrograms() {
    Object.keys(PROGRAMS).forEach(function (key) {
      var container = document.getElementById(CONTAINER_MAP[key]);
      if (!container) return;

      container.innerHTML = PROGRAMS[key].map(function (p) {
        var classes = 'program-card' + (p.flagship ? ' program-card--flagship' : '');
        var badge = p.badge ? '<span class="program-card__badge">' + p.badge + '</span>' : '';
        var tag = p.tag ? '<div class="program-card__tag">' + p.tag + '</div>' : '';

        return (
          '<article class="' + classes + '">' +
            renderProgramImage(p) +
            '<div class="program-card__body">' +
              badge + tag +
              '<h3 class="program-card__title">' + p.title + '</h3>' +
              '<p class="program-card__text">' + p.text + '</p>' +
              '<a class="program-card__btn" href="' + p.url + '">Подробнее</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    });
  }

  function renderFaq() {
    var list = document.getElementById('faqList');
    if (!list) return;

    list.innerHTML = FAQ.map(function (item, i) {
      return (
        '<div class="faq-item" data-index="' + i + '">' +
          '<button type="button" class="faq-question" aria-expanded="false">' +
            '<span class="faq-text">' + item.q + '</span>' +
            '<span class="faq-icon" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="faq-answer"><p>' + item.a + '</p></div>' +
        '</div>'
      );
    }).join('');

    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.faq-question');
      if (!btn) return;

      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('is-open');

      list.querySelectorAll('.faq-item.is-open').forEach(function (el) {
        el.classList.remove('is-open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  function initScrollButtons() {
    document.querySelectorAll('[data-scroll]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.querySelector(btn.getAttribute('data-scroll'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function initLiveCounter() {
    var el = document.getElementById('liveCount');
    if (!el) return;

    var count = 3696;
    setInterval(function () {
      count = Math.max(3500, count + Math.floor(Math.random() * 11) - 5);
      el.textContent = count.toLocaleString('ru-RU');
    }, 5 * 60 * 1000);
  }

  function initHashScroll() {
    if (window.location.hash) {
      var target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderPrograms();
    renderFaq();
    initScrollButtons();
    initLiveCounter();
    initHashScroll();
  });
})();
