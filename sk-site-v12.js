/* Sneakers Kross — кошик, оформлення замовлення й картка товару (v12, 15.12.2026)
   v12: картки в каталозі. ПК — при наведенні інший ракурс, розміри в наявності на фото, чорна «Купити · N» (без розміру — «Оберіть розмір»). Телефон — розміри в один рядок зі стрілкою «›» (гортаються), «Купити» на всю ширину, компактні бейджі.
   v11: перемикач кольорів у картці — фото інших кольорів тієї ж «Моделі» (з її сторінки каталогу), клік веде на сторінку кольору; подвійні розміри «35/38» отримують діапазон см (22–24).
   v10: ПК — велика чорна «Купити» + квадратне сердечко «В бажання» (варіант 3); нижня панель «Купити» при прокрутці (фото, назва, ціна, розмір, купити) на ПК і телефоні — замінює стару панель .pp-bar.
   v9: кнопки розмірів — рівна сітка по 6 у ряд (2 ряди), більші й заокруглені; на телефоні під кнопкою без «см» (вміщається), «см» у підказці.
   v9: під кнопкою розміру — повний діапазон з таблиці (напр. «28,5–29 см»), а не лише перше число.
   v8: «см» біля цифр під розмірами; своя таблиця «Довжина стопи» в описі товару має пріоритет; рядок «Посадка: маломірить/великомірить» → порада над розмірами.
   v8: виправлено постійне переписування блоків (через атрибути Plerdy); запуск не довше ніж через 400 мс.
   v8: довжина стопи (см) під кнопками розмірів + рядок «Розмір N — для стопи X см» (варіант А).
   v7: кнопки Telegram/Viber — білі заокруглені з тінню, кольорові кружечки-іконки (варіант 2).
   v6: «надішлемо додаткові фото» у блоці менеджера; оновлені відповіді FAQ «Скільки йде доставка» і «Як обміняти або повернути» (погоджено з Максимом).
   v5: картка товару — блок «Напишіть менеджеру» (Telegram/Viber) і «Часті питання».
   v3–v4: пошук відділення НП на ПК; вирівняно поле телефону.
   Працює поверх Хорошопу: поля, Нова Пошта й оплата лишаються їхні, змінюється лише вигляд.
   ПК: попап кошика + /checkout/.  Телефон: панель кошика + /checkout/ (мобільна версія).
   Якщо щось не знайдено на сторінці — скрипт нічого не робить, сайт працює як раніше.
   Відкат: прибрати рядок підключення в «Скрипти перед </body>». */
(function () {
  if (window.__skCheckout) return;
  window.__skCheckout = 1;

  var RU = /^ru/i.test(document.documentElement.lang) || /^\/ru\//.test(location.pathname);
  var T = RU ? {
    w: ['товар', 'товара', 'товаров'], size: 'Размер', eco: 'Ваша экономия', goods: 'Товары',
    del: 'Доставка', delNp: 'по тарифу НП', delFree: 'Бесплатно', pre: 'Предоплата сейчас', total: 'Итого',
    preNote: 'От 2 товаров — предоплата <b>{p} грн</b>, остальное при получении',
    s1: 'Контакты', s2: 'Доставка Новой почтой', s3: 'Оплата', name: 'Фамилия и имя',
    login: 'Уже покупали? <a>Войти</a>', show: 'Показать', submit: 'Подтвердить заказ',
    cod: 'Оплата при получении', codTx: 'Осмотрите и примерите на почте. От 2 товаров — предоплата 100 грн за каждый. Комиссия НП: 20 грн + 2%.',
    card: 'Полная оплата на карту', cardTx: 'Доставка бесплатная. Реквизиты пришлёт менеджер.', best: 'ВЫГОДНО',
    ship: 'Отправим {d} · доставка 1–2 дня', today: 'сегодня', tmr: 'завтра',
    days: ['в воскресенье', 'в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу', 'в субботу'],
    mon: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    t1: 'Примерка на почте', t2: 'Обмен 14 дней', t3: 'Гарантия качества',
    whPh: 'Номер отделения или улица', whMore: 'Показаны первые 40 — уточните поиск', whNone: 'Ничего не найдено'
  } : {
    w: ['товар', 'товари', 'товарів'], size: 'Розмір', eco: 'Ваша економія', goods: 'Товари',
    del: 'Доставка', delNp: 'за тарифом НП', delFree: 'Безкоштовно', pre: 'Передоплата зараз', total: 'Разом',
    preNote: 'Від 2 товарів — передоплата <b>{p} грн</b>, решту при отриманні',
    s1: 'Контакти', s2: 'Доставка Новою поштою', s3: 'Оплата', name: "Прізвище та ім'я",
    login: 'Вже купували? <a>Увійти</a>', show: 'Показати', submit: 'Підтвердити замовлення',
    cod: 'Оплата при отриманні', codTx: 'Оглянете й приміряєте на пошті. Від 2 товарів — передоплата 100 грн за кожен. Комісія НП: 20 грн + 2%.',
    card: 'Повна оплата на картку', cardTx: 'Доставка безкоштовна. Реквізити надішле менеджер.', best: 'ВИГІДНО',
    ship: 'Відправимо {d} · доставка 1–2 дні', today: 'сьогодні', tmr: 'завтра',
    days: ['у неділю', 'у понеділок', 'у вівторок', 'у середу', 'у четвер', "у п'ятницю", 'у суботу'],
    mon: ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'],
    t1: 'Примірка на пошті', t2: 'Обмін 14 днів', t3: 'Гарантія якості',
    whPh: 'Номер відділення або вулиця', whMore: 'Показано перші 40 — уточніть пошук', whNone: 'Нічого не знайдено'
  };
  var COD = '15', CARD = '12'; // значення оплати в Хорошопі
  var TG = 'https://t.me/sneakers_kross_ua', VB = 'viber://chat?number=%2B380936936520'; // контакти менеджерів
  var P = RU ? {
    askT: 'Есть вопросы? Напишите менеджеру', askS: 'Подскажем размер и пришлём дополнительные фото', art: 'Артикул',
    copied: 'Артикул скопирован — вставьте его в чат', faqT: 'Частые вопросы', size: '/ru/kak-vybrat-razmer/927/',
    cmHint: 'под размером — длина стопы, см', fitS: 'Эта модель <b>маломерит</b> — советуем брать на размер больше.', fitL: 'Эта модель <b>большемерит</b> — советуем брать на размер меньше.', cmLine: 'Размер <b>{s}</b> — для стопы <b>{c} см</b>. Не знаете свою длину? <a href="{u}">Как измерить стопу</a>',
    faq: [
      ['Можно примерить перед оплатой?', 'Да. При оплате при получении вы осматриваете и примеряете пару в отделении Новой Почты и только потом оплачиваете.'],
      ['Нужна ли предоплата?', 'За 1 пару — нет, оплата при получении (комиссия Новой Почты 20 грн + 2%). От 2 пар — 100 грн за каждую, остальное при получении. При полной оплате на карту доставка бесплатная.'],
      ['Сколько идёт доставка?', 'Доставляем Новой Почтой в течение 1–2 дней. Дата отправки зависит от времени оформления заказа: ориентировочную дату вы видите на странице товара под кнопкой «Купить».'],
      ['Как обменять или вернуть?', 'Обменять или вернуть товар можно в течение 14 дней со дня получения. Сначала напишите менеджеру в Telegram или Viber: он подскажет порядок действий и куда отправить пару. Пара должна быть без следов носки, а коробка и упаковка — целыми. Доставку в обе стороны оплачивает покупатель, кроме случаев, когда ошибся магазин.'],
      ['Как подобрать размер?', 'Посмотрите <a href="{size}">как выбрать размер</a> или напишите менеджеру — подскажем по длине стопы.']
    ]
  } : {
    askT: 'Є питання? Напишіть менеджеру', askS: 'Підкажемо розмір і надішлемо додаткові фото', art: 'Артикул',
    copied: 'Артикул скопійовано — вставте його в чат', faqT: 'Часті питання', size: '/kak-vybrat-razmer/927/',
    cmHint: 'під розміром — довжина стопи, см', fitS: 'Ця модель <b>маломірить</b> — радимо брати на розмір більше.', fitL: 'Ця модель <b>великомірить</b> — радимо брати на розмір менше.', cmLine: 'Розмір <b>{s}</b> — для стопи <b>{c} см</b>. Не знаєте свою довжину? <a href="{u}">Як виміряти стопу</a>',
    faq: [
      ['Чи можна приміряти перед оплатою?', 'Так. При оплаті при отриманні ви оглядаєте й приміряєте пару у відділенні Нової Пошти і лише потім оплачуєте.'],
      ['Чи потрібна передоплата?', 'За 1 пару — ні, оплата при отриманні (комісія Нової Пошти 20 грн + 2%). Від 2 пар — 100 грн за кожну, решту при отриманні. При повній оплаті на картку доставка безкоштовна.'],
      ['Скільки йде доставка?', 'Доставляємо Новою Поштою протягом 1–2 днів. Дата відправки залежить від часу оформлення замовлення: орієнтовну дату ви бачите на сторінці товару під кнопкою «Купити».'],
      ['Як обміняти або повернути?', 'Обміняти або повернути товар можна протягом 14 днів з дня отримання. Спершу напишіть менеджеру в Telegram або Viber: він підкаже порядок дій і куди відправити пару. Пара має бути без слідів носіння, а коробка й упаковка — цілими. Доставку в обидва боки оплачує покупець, крім випадків, коли помилився магазин.'],
      ['Як підібрати розмір?', 'Подивіться <a href="{size}">як обрати розмір</a> або напишіть менеджеру — підкажемо за довжиною стопи.']
    ]
  };

  var CSS = [
    /* --- спільне --- */
    '.kx-chip{display:inline-block;font:600 12px/1 Inter,sans-serif;background:#F4F4F4;color:#0B0B0B;padding:5px 8px;margin-top:6px}',
    '.kx-rows{display:flex;flex-direction:column;gap:8px;font:400 14px Inter,sans-serif;color:#0B0B0B}',
    '.kx-row{display:flex;justify-content:space-between;gap:12px}',
    '.kx-row.kx-red{color:#D6452B;font-weight:600}',
    '.kx-row.kx-big{align-items:baseline;border-top:1px solid #EDEDED;padding-top:12px;margin-top:4px;font-weight:700;font-size:16px}',
    '.kx-row.kx-big b{font:700 22px Unbounded,Inter,sans-serif}',
    '.kx-note{font:400 13px/1.4 Inter,sans-serif;color:#444;background:#F4F4F4;padding:10px 12px;margin:10px 0}',
    '.kx-note b{color:#0B0B0B}',
    '.kx-trust{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0}',
    '.kx-trust div{background:#F4F4F4;padding:10px 6px;text-align:center;font:600 11.5px/1.25 Inter,sans-serif;color:#0B0B0B}',
    '.kx-num{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;background:#0B0B0B;color:#fff;font:700 14px Inter,sans-serif;margin-right:10px;vertical-align:middle;flex:0 0 28px}',
    '.kx-login{font:500 13px Inter,sans-serif;color:#555;margin-left:auto}',
    '.kx-login a{color:#0B0B0B;text-decoration:underline;text-underline-offset:3px;cursor:pointer}',
    '.kx-ship{font:400 13.5px Inter,sans-serif;color:#444;background:#F4F4F4;padding:11px 14px;margin:12px 0 0}',
    '.kx-pay{display:grid;gap:10px;margin:4px 0 0}',
    '.kx-pay button{display:flex;gap:12px;text-align:left;padding:16px;border:1px solid #D9D9D9;background:#fff;cursor:pointer;font-family:Inter,sans-serif;color:#0B0B0B;width:100%;border-radius:0}',
    '.kx-pay button.kx-on{border:2px solid #0B0B0B;padding:15px}',
    '.kx-pay i{flex:0 0 20px;width:20px;height:20px;border:2px solid #0B0B0B;border-radius:50%;box-sizing:border-box;position:relative;margin-top:1px}',
    '.kx-pay .kx-on i:after{content:"";position:absolute;inset:3px;border-radius:50%;background:#0B0B0B}',
    '.kx-pay strong{display:flex;align-items:center;gap:8px;font:700 15px Inter,sans-serif}',
    '.kx-pay em{font:700 10.5px Inter,sans-serif;font-style:normal;color:#fff;background:#1F7A3A;padding:3px 6px}',
    '.kx-pay span{display:block;font:400 13px/1.45 Inter,sans-serif;color:#555;margin-top:4px}',
    '.kx-hide,.co-pre,.co-hint,.co-trust,.co-total,.co-sum,.co-login{display:none!important}',

    /* --- ПК: оформлення --- */
    '.kx-pc .checkout-header{display:none!important}',
    '.kx-pc .checkout-body{border:0!important;background:transparent!important;padding:0!important}',
    '.kx-pc .checkout-step{background:#fff;border:1px solid #EDEDED!important;padding:28px!important;margin:0 0 12px!important}',
    '.kx-pc .checkout-step.__disabled:after{opacity:.45!important}',
    '.kx-pc .checkout-step-h{display:flex!important;align-items:center;font:700 19px Inter,sans-serif!important;color:#0B0B0B!important;margin:0 0 18px!important}',
    '.kx-pc .checkout-step dl.form>dt,.kx-pc .checkout-step .j-delivery-method>dt{float:none!important;width:auto!important;margin:0 0 6px!important;padding:0!important;font:600 13px Inter,sans-serif;color:#0B0B0B}',
    '.kx-pc .checkout-step dl.form>dd,.kx-pc .checkout-step .j-delivery-method>dd{margin:0 0 16px!important;width:100%!important;max-width:none!important;float:none!important}',
    '.kx-pc .checkout-step dl.form>dt .checkout-step-h{margin:0 0 6px!important}',
    '.kx-pc .checkout-step .field,.kx-pc .checkout-step .selectboxit,.kx-pc .checkout-step .selectboxit-container{width:100%!important;box-sizing:border-box}',
    '.kx-pc .checkout-step .iti{display:block!important;width:100%!important;height:48px}',
    '.kx-pc .checkout-step .iti__selected-dial-code{font-size:15px!important;line-height:normal!important}',
    '.kx-pc .checkout-step .iti input.field{padding-top:0!important;padding-bottom:0!important}',
    '.kx-pc .checkout-step .field,.kx-pc .checkout-step .selectboxit{height:48px!important;border:1px solid #D9D9D9!important;border-radius:0!important;font-size:15px!important}',
    '.kx-pc .checkout-step .field:focus{border-color:#0B0B0B!important}',
    '.kx-wh{position:relative}',
    '.kx-wh-in{width:100%;height:48px;box-sizing:border-box;border:1px solid #D9D9D9;border-radius:0;padding:0 40px 0 14px;font:400 15px Inter,sans-serif;color:#0B0B0B;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%23777%27 stroke-width=%272%27%3E%3Ccircle cx=%277%27 cy=%277%27 r=%275%27/%3E%3Cpath d=%27M11 11l4 4%27/%3E%3C/svg%3E") no-repeat right 14px center;outline:0}',
    '.kx-wh-in:focus{border-color:#0B0B0B}',
    '.kx-wh-in.kx-err{border-color:#D6452B}',
    '.kx-wh-list{display:none;position:absolute;left:0;right:0;top:100%;z-index:30;max-height:320px;overflow:auto;background:#fff;border:1px solid #0B0B0B;border-top:0;box-shadow:0 8px 24px rgba(0,0,0,.08)}',
    '.kx-wh-i{padding:10px 14px;font:400 14px/1.35 Inter,sans-serif;color:#0B0B0B;cursor:pointer;border-bottom:1px solid #F0F0F0}',
    '.kx-wh-i:hover,.kx-wh-i.kx-act{background:#F4F4F4}',
    '.kx-wh-more{padding:10px 14px;font:400 12.5px Inter,sans-serif;color:#777}',
    '.kx-pc .j-submit:after{display:none!important}',
    '.kx-pc .j-submit .btn-content{opacity:1!important}',
    '.kx-pc .checkout-footer{background:#fff;border:1px solid #EDEDED;padding:24px 28px!important;margin:0!important}',
    '.kx-pc .j-submit,.kx-pc .j-submit.__disabled{background:#0B0B0B!important;border-color:#0B0B0B!important;color:#fff!important;height:56px;min-width:280px;border-radius:0!important}',
    '.kx-pc .j-submit.__disabled{opacity:.85}',
    '.kx-pc .j-submit .btn-content{color:#fff!important;font:600 16px Inter,sans-serif!important}',
    '.kx-pc .checkout-aside{position:sticky;top:20px}',
    '.kx-pc .kx-aside{padding:16px 20px 20px}',
    '.kx-pc .order-summary{display:none!important}',

    /* --- телефон: оформлення --- */
    '.kx-m{background:#F4F4F4}',
    '.kx-m .kx-bar{display:flex;justify-content:space-between;align-items:center;background:#fff;padding:14px 16px;margin:0 0 4px;font:400 14px Inter,sans-serif}',
    '.kx-m .kx-bar a{font:500 13px Inter,sans-serif;color:#555;text-decoration:underline;cursor:pointer}',
    '.kx-m #checkout-container .form__section{background:#fff;padding:20px 16px!important;margin:0 0 10px!important}',
    '.kx-m .form__head .heading{display:flex!important;align-items:center;font:700 17px Inter,sans-serif!important;color:#0B0B0B!important}',
    '.kx-m .form__head{display:flex!important;align-items:center;flex-wrap:wrap;gap:6px}',
    '.kx-m .form__section.is-disabled{opacity:.6}',
    '.kx-m{padding-bottom:84px}',
    '.kx-m .kx-sticky{position:fixed;left:0;right:0;bottom:0;z-index:50;background:#fff;margin:0!important;padding:10px 16px calc(12px + env(safe-area-inset-bottom))!important;box-shadow:0 -1px 0 #E5E5E5}',
    '.kx-m #checkout-container .j-submit{background:#0B0B0B!important;border-color:#0B0B0B!important;color:#fff!important;height:56px;border-radius:0!important;display:flex!important;justify-content:space-between!important;align-items:center;gap:10px;padding:0 18px!important;font:600 15px Inter,sans-serif!important;white-space:nowrap;opacity:1!important}',
    '.kx-m #checkout-container .j-submit[disabled]{opacity:.55!important}',
    '.kx-m .order-details__total{display:none!important}',

    /* --- картка товару: менеджер + FAQ --- */
    '.kx-ask{margin:14px 0 0;padding:16px;background:#F4F4F4;border-radius:14px}',
    '.kx-ask-t{font:700 15px Inter,sans-serif;color:#0B0B0B}',
    '.kx-ask-s{font:400 13px/1.4 Inter,sans-serif;color:#555;margin:3px 0 12px}',
    '.kx-ask-b{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.kx-ask-b a{display:flex;align-items:center;justify-content:center;gap:9px;height:46px;background:#fff;border:0;border-radius:12px;box-shadow:0 1px 3px rgba(0,0,0,.12);color:#0B0B0B!important;text-decoration:none!important;font:600 14px Inter,sans-serif;transition:box-shadow .15s,transform .15s}',
    '.kx-ask-b a:hover{box-shadow:0 3px 10px rgba(0,0,0,.14);transform:translateY(-1px)}',
    '.kx-ic{width:26px;height:26px;flex:0 0 26px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff}',
    '.kx-ic svg{width:14px;height:14px}',
    '.kx-ic-tg{background:#2AABEE}',
    '.kx-ic-vb{background:#7360F2}',
    '.kx-ask-n{font:400 12.5px Inter,sans-serif;color:#555;margin-top:10px}',
    '.kx-ask-n b{color:#0B0B0B;font-weight:600}',
    '.kx-ask-ok{color:#1F7A3A!important}',
    '.kx-faq{margin:24px 0 8px}',
    '.kx-faq-h{font:700 20px Unbounded,Inter,sans-serif;color:#0B0B0B;margin:0 0 12px}',
    '.kx-faq details{border-top:1px solid #E5E5E5}',
    '.kx-faq details:last-child{border-bottom:1px solid #E5E5E5}',
    '.kx-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:15px 0;font:600 15px/1.35 Inter,sans-serif;color:#0B0B0B}',
    '.kx-faq summary::-webkit-details-marker{display:none}',
    '.kx-faq summary:after{content:"+";font:400 22px/1 Inter,sans-serif;flex:0 0 auto}',
    '.kx-faq details[open] summary:after{content:"−"}',
    '.kx-faq details p{margin:0 0 15px;font:400 14px/1.55 Inter,sans-serif;color:#444}',
    '.kx-faq details a{color:#0B0B0B;text-decoration:underline}',
    '.kx-m-faq{padding:0 16px}',
    '.modification__list.kx-grid{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;max-width:520px}',
    '.kx-grid .modification__button{width:auto!important;min-width:0!important;margin:0!important;height:auto!important;min-height:56px;padding:7px 2px!important;border-radius:10px!important;font:600 16px/1.1 Inter,sans-serif!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center}',
    '.kx-grid .modification__button[data-kx-cm]:after{content:attr(data-kx-cm) " см";display:block;margin-top:4px;font:400 11px/1 Inter,sans-serif;letter-spacing:-.2px;opacity:.7;white-space:nowrap}',
    '.kx-grid > :not(.modification__button){display:flex;align-items:center;justify-content:center;text-align:center;font-size:12px;line-height:1.2;margin:0!important}',
    '@media (max-width:600px){.modification__list.kx-grid{gap:6px;max-width:none}.kx-grid .modification__button{min-height:54px;padding:7px 1px!important}.kx-grid .modification__button[data-kx-cm]:after{content:attr(data-kx-cm);font-size:10.5px}}',
    '.kx-cm-fit{margin:0 0 10px;padding:10px 12px;background:#FFF6E5;border-radius:10px;font:400 13px/1.4 Inter,sans-serif;color:#0B0B0B}',
    '.kx-cm-hint{font:400 12px Inter,sans-serif;color:#6B6B6B;margin-left:auto}',
    '.modification__head.kx-cm-head{display:flex;align-items:baseline;gap:8px}',
    '.kx-cm-line{margin:10px 0 4px;padding:11px 14px;background:#F4F4F4;border-radius:10px;font:400 13.5px/1.45 Inter,sans-serif;color:#0B0B0B}',
    '.kx-cm-line a{color:#0B0B0B;text-decoration:underline}',

    /* --- v11: перемикач кольорів --- */
    '.kx-col{margin:4px 0 18px;font-family:Inter,system-ui,sans-serif;color:#0B0B0B}',
    '.kx-col-h{font:600 15px/1.3 Inter,sans-serif;margin:0 0 10px}',
    '.kx-col-h span{font-weight:400;color:#444}',
    '.kx-col-l{display:grid;grid-template-columns:repeat(7,72px);gap:8px}',
    '.kx-col-l a{display:block;width:72px;height:72px;border-radius:12px;background:#F4F4F4;border:1px solid #E6E6E6;overflow:hidden;box-sizing:border-box;transition:border-color .15s}',
    '.kx-col-l a:hover{border-color:#0B0B0B}',
    '.kx-col-l a.on{border:2px solid #0B0B0B}',
    '.kx-col-l img{width:100%;height:100%;object-fit:contain;display:block}',
    '.kx-col-l a.kx-col-x{display:none}',
    '.kx-col.open .kx-col-l a.kx-col-x{display:block}',
    '.kx-col-more{margin:10px 0 0;padding:0;border:0;background:none;font:500 14px Inter,sans-serif;color:#0B0B0B;cursor:pointer;text-decoration:underline;text-underline-offset:3px}',
    '.kx-col-m .kx-col-l{display:flex;overflow-x:auto;gap:8px;padding-bottom:4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '.kx-col-m .kx-col-l::-webkit-scrollbar{display:none}',
    '.kx-col-m .kx-col-l a{flex:0 0 64px;width:64px;height:64px}',

    /* --- v10: велика «Купити» + сердечко (ПК) --- */
    '.kx-v3 .product__section--price .product-toolbar{display:none!important}',
    '.product__section--order .product-order__row.kx-v3row{display:flex!important;gap:8px;align-items:stretch;flex-wrap:nowrap}',
    '.kx-v3row .product-order__block--buy{flex:1 1 auto;margin:0!important;max-width:none!important;width:auto!important}',
    '.kx-v3row .j-buy-button-add{width:100%!important;height:56px!important;border:0!important;border-radius:12px!important;background:#0B0B0B!important;color:#fff!important;font:600 17px Inter,sans-serif!important;box-shadow:none!important;transition:background .15s}',
    '.kx-v3row .j-buy-button-add:hover{background:#2A2A2A!important}',
    '.kx-v3row .j-buy-button-add .btn-content{font:inherit!important;color:inherit!important}',
    '.kx-fav{flex:0 0 56px;width:56px;height:56px;border:1px solid #D9D9D9;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:border-color .15s}',
    '.kx-fav:hover{border-color:#0B0B0B}',
    '.kx-fav svg{width:22px;height:22px;fill:none;stroke:#0B0B0B;stroke-width:1.8}',
    '.kx-fav.on svg,.kx-sb-fav.on svg{fill:#D6452B;stroke:#D6452B}',

    /* --- v10: нижня панель «Купити» (ПК і телефон) --- */
    'html.kx-sb-on .pp-bar{display:none!important}',
    '#kx-sb{position:fixed;left:50%;bottom:20px;z-index:2147483000;width:min(1120px,calc(100% - 40px));box-sizing:border-box;background:#fff;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.14);display:flex;align-items:center;gap:16px;padding:10px 12px 10px 10px;font-family:Inter,system-ui,sans-serif;color:#0B0B0B;transform:translate(-50%,140%);opacity:0;pointer-events:none;transition:transform .25s ease,opacity .25s ease}',
    '#kx-sb.show{transform:translate(-50%,0);opacity:1;pointer-events:auto}',
    '#kx-sb *{box-sizing:border-box}',
    '.kx-sb-img{width:52px;height:52px;flex:0 0 52px;border-radius:10px;background:#EDEDED;object-fit:contain}',
    '.kx-sb-txt{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1 1 auto}',
    '.kx-sb-name{font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.kx-sb-sub{font-size:12.5px;color:#555;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.kx-sb-pr{font-size:20px;font-weight:700;white-space:nowrap}',
    '.kx-sb-pr s{display:block;font-size:12px;font-weight:400;color:#8A8A8A}',
    '.kx-sb-mpr{display:none}',
    '.kx-sb-size{height:48px;padding:0 16px;border:1px solid #D9D9D9;border-radius:12px;background:#fff;color:#0B0B0B;font:600 15px Inter,sans-serif;display:flex;align-items:center;gap:8px;cursor:pointer;white-space:nowrap}',
    '.kx-sb-size svg,.kx-sh-x svg{width:14px;height:14px;fill:none;stroke:#0B0B0B;stroke-width:2}',
    '.kx-sb-buy,.kx-sh-buy{height:48px;padding:0 44px;border:0;border-radius:12px;background:#0B0B0B;color:#fff;font:600 16px Inter,sans-serif;cursor:pointer;white-space:nowrap}',
    '.kx-sb-buy:hover,.kx-sh-buy:hover{background:#2A2A2A}',
    '.kx-sb-fav{flex:0 0 48px;width:48px;height:48px;border:1px solid #D9D9D9;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.kx-sb-fav svg{width:20px;height:20px;fill:none;stroke:#0B0B0B;stroke-width:1.8}',
    /* вибір розміру: ПК — віконце над панеллю, телефон — шторка знизу */
    '#kx-sh{position:fixed;z-index:2147483001;font-family:Inter,system-ui,sans-serif;color:#0B0B0B;display:none}',
    '#kx-sh.open{display:block}',
    '.kx-sh-box{position:fixed;left:50%;bottom:104px;transform:translateX(-50%);width:560px;max-width:calc(100% - 40px);background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.18);padding:18px 20px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box}',
    '.kx-sh-top{display:flex;justify-content:space-between;align-items:center;gap:10px}',
    '.kx-sh-t{font-size:16px;font-weight:700}',
    '.kx-sh-h{font-size:12px;color:#6B6B6B}',
    '.kx-sh-x{display:none;width:36px;height:36px;border:0;border-radius:50%;background:#F4F4F4;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.kx-sh-g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}',
    '.kx-sh-g button{height:56px;border:1px solid #D9D9D9;border-radius:10px;background:#fff;color:#0B0B0B;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font-family:inherit;padding:0 1px}',
    '.kx-sh-g button:hover{border-color:#0B0B0B}',
    '.kx-sh-g button b{font-size:16px;font-weight:600}',
    '.kx-sh-g button i{font-style:normal;font-size:11px;opacity:.7;margin-top:3px;white-space:nowrap}',
    '.kx-sh-g button.on{background:#0B0B0B;border-color:#0B0B0B;color:#fff}',
    '.kx-sh-g button.off{opacity:.4}',
    '.kx-sh-buy{display:none}',
    '.kx-sh-bg{display:none}',
    '@media (max-width:767px){',
    '#kx-sb{left:8px;right:8px;width:auto;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateY(140%);gap:10px;padding:8px}',
    '#kx-sb.show{transform:none}',
    '.kx-sb-img{width:46px;height:46px;flex-basis:46px}',
    '.kx-sb-sub,.kx-sb-fav{display:none!important}',
    '.kx-sb-name{font-size:13px;font-weight:600}',
    '.kx-sb-pr{display:none}',
    '.kx-sb-mpr{display:block;font-size:15px;font-weight:700;white-space:nowrap}',
    '.kx-sb-txt{gap:2px}',
    '.kx-sb-size{height:46px;padding:0 10px;gap:5px}',
    '.kx-sb-size span{display:none}',
    '.kx-sb-buy{height:46px;padding:0 18px;font-size:15px}',
    '.kx-sh-bg{display:block;position:fixed;inset:0;background:rgba(0,0,0,.35)}',
    '.kx-sh-box{left:0;right:0;bottom:0;transform:none;width:auto;max-width:none;border-radius:18px 18px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom));gap:14px;box-shadow:none}',
    '.kx-sh-x{display:flex}',
    '.kx-sh-t{font-size:17px}',
    '.kx-sh-top{flex-wrap:wrap}',
    '.kx-sh-h{order:3;flex-basis:100%;margin-top:-10px}',
    '.kx-sh-g{gap:6px}',
    '.kx-sh-g button{height:54px}',
    '.kx-sh-g button i{font-size:10.5px}',
    '.kx-sh-buy{display:block;width:100%;height:52px;padding:0}',
    '}',

    /* --- ПК: попап кошика --- */
    '.kx-cart .cart-image img{width:110px!important;height:110px!important;object-fit:contain;background:#F4F4F4}',
    '.kx-cart .cart-title a{font:600 15px/1.3 Inter,sans-serif;color:#0B0B0B}',
    '.kx-cart .cart-btnOrder .btn,.kx-cart .cart-btnOrder a,.kx-cart .cart-btnOrder button{background:#0B0B0B!important;border-color:#0B0B0B!important;color:#fff!important;border-radius:0!important}',
    '.kx-cart .kx-eco{text-align:right;font:600 14px Inter,sans-serif;color:#D6452B;margin:0 0 6px}',
    '.kx-cart .pp-pre{margin:0 0 12px!important}',

    /* --- телефон: панель кошика --- */
    '.kx-mcart .cart__item{background:#F4F4F4;padding:12px;margin:0 0 10px}',
    '.kx-mcart .cart-item__img{width:96px!important;height:96px!important;object-fit:contain}',
    '.kx-mcart .cart-item__image{flex:0 0 96px;width:96px}',
    '.kx-mcart .cart-item__link{font:600 14px/1.3 Inter,sans-serif;color:#0B0B0B}',
    '.kx-mcart .kx-chip{background:#fff}',
    '.kx-mcart .kx-rows{margin:6px 0 8px}',
    '.kx-mcart .cart__summary{display:none!important}',
    '.kx-mcart .cart__order{position:sticky;bottom:0;z-index:5;background:#fff;padding:10px 0;margin:0}',
    '.kx-mcart .cart__order .btn{background:#0B0B0B!important;color:#fff!important;border-radius:0!important;height:54px;display:flex!important;justify-content:space-between!important;align-items:center;gap:12px;padding:0 20px!important;font:600 16px Inter,sans-serif!important}',
    /* --- v12: каталог на телефоні --- */
    '.catalog-card__image{border-radius:12px;overflow:hidden}',
    '.catalog-card .product-sticker{flex-direction:row!important;flex-wrap:wrap!important;align-items:flex-start;gap:4px;width:auto!important;height:auto!important;max-width:calc(100% - 46px)}',
    '.catalog-card .product-sticker__separator{display:none!important}',
    '.catalog-card .product-sticker:has(.product-sticker__item--discount) .product-sticker__item--promo{display:none!important}',
    '.catalog-card .product-sticker__item{border-radius:5px!important;padding:3px 6px!important;margin:0!important}',
    '.catalog-card .product-sticker__content{font-size:10px!important;line-height:1.1!important}',
    '.catalog-card__overlay-button .btn{width:30px!important;height:30px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 1px 3px rgba(0,0,0,.14)}',
    '.catalog-card__code{font-size:10px!important;color:#A8A8A8!important;margin-top:6px!important}',
    '.catalog-card__presence{font-size:11px!important;display:flex!important;align-items:center;gap:5px}',
    '.catalog-card__presence:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;flex:0 0 6px}',
    '.catalog-card__modifications{order:9;margin-top:8px!important}',
    '.catalog-card__purchase{order:10;display:block!important;width:100%!important;margin-top:8px!important}',
    '.catalog-card__modifications .modification__head{display:none!important}',
    '.catalog-card__modifications .modification__body{position:relative}',
    '.catalog-card__modifications .modification__list{flex-wrap:nowrap!important;overflow-x:auto;width:auto!important;margin:0!important;gap:5px;padding:0 0 2px!important;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity}',
    '.catalog-card__modifications .modification__list::-webkit-scrollbar{display:none}',
    '.catalog-card__modifications .modification__button{flex:0 0 auto!important;min-width:36px;height:32px!important;margin:0!important;padding:0 6px!important;border-radius:8px!important;font-size:13px!important;font-weight:600!important;scroll-snap-align:start}',
    '.catalog-card__modifications .modification__list>*:last-child{margin-right:28px!important}',
    '.catalog-card__modifications .modification__body:after{content:"";position:absolute;right:0;top:0;bottom:2px;width:46px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff 70%);pointer-events:none;transition:opacity .2s}',
    '.catalog-card__modifications .modification__body:before{content:"›";position:absolute;right:0;top:4px;width:24px;height:24px;border-radius:50%;background:#0B0B0B;color:#fff;font:700 15px/22px Inter,sans-serif;text-align:center;z-index:2;pointer-events:none;transition:opacity .2s}',
    '.catalog-card__modifications .modification__body.kx-end:after,.catalog-card__modifications .modification__body.kx-end:before{opacity:0}',
    '.catalog-card__buy-button .btn{height:40px!important;border-radius:10px!important;background:#0B0B0B!important;border-color:#0B0B0B!important;color:#fff!important;font:600 14px Inter,sans-serif!important;width:100%!important}',
    '.kx-need .modification__list{animation:kxShake .35s}',
    '.kx-need .modification__body:after{opacity:0}',
    '.kx-need-t{font:600 11.5px Inter,sans-serif;color:#D6452B;margin:0 0 4px}',
    '@keyframes kxShake{0%,100%{transform:none}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
    /* --- v12: каталог на ПК — інший ракурс, розміри на фото, «Купити» --- */
    '.catalogCard:hover .catalogCard-image-bg{display:block!important;top:0!important;left:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;background-size:contain!important;background-position:center!important;background-repeat:no-repeat!important;background-color:#fff;animation:kxFade .25s ease}',
    '@keyframes kxFade{from{opacity:0}to{opacity:1}}',
    '.catalogCard .productSticker{display:flex!important;flex-wrap:wrap;align-items:flex-start;gap:4px;width:auto!important;height:auto!important;max-width:calc(100% - 64px);z-index:3}',
    '.catalogCard .productSticker-item{border-radius:5px!important;margin:0!important}',
    '.catalogCard .productSticker:has(.__discount) .__promo{display:none!important}',
    '.catalogCard-extra .modification__head{display:none!important}',
    '.catalogCard-extra .modification{position:absolute!important;left:12px;right:12px;bottom:calc(100% + var(--kxi,91px) + 10px);z-index:4;margin:0!important;padding:10px 8px 8px!important;background:rgba(255,255,255,.94);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.10);animation:kxUp .22s ease}',
    '@keyframes kxUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '.catalogCard-extra .modification__body:before{content:"' + (RU ? 'Есть в наличии' : 'Є в наявності') + '";display:block;font:600 11px Inter,sans-serif;color:#7A7A7A;text-align:center;margin:0 0 6px}',
    '.catalogCard-extra .modification__list{display:flex!important;flex-wrap:wrap!important;justify-content:center;gap:5px;margin:0!important;padding:0!important}',
    '.catalogCard-extra .modification__button{margin:0!important;min-width:36px;height:30px!important;padding:0 6px!important;border-radius:8px!important;border:1px solid #E2E2E2!important;background:#fff!important;color:#0B0B0B!important;font:600 13px/28px Inter,sans-serif!important;box-shadow:none!important}',
    '.catalogCard-extra .modification__button:hover{border-color:#0B0B0B!important}',
    '.kx-picked .catalogCard-extra .modification__button--active{background:#0B0B0B!important;border-color:#0B0B0B!important;color:#fff!important}',
    '.catalogCard-extra .kx-need-t{text-align:center}',
    '.catalogCard-extra .kx-need .modification__body:before{display:none}',
    '.catalogCard-extra .catalogCard-toolbar{position:absolute!important;top:calc(14px - var(--kxm,421px));right:14px;z-index:5;margin:0!important;padding:0!important;border:0!important;background:none!important}',
    '.catalogCard-extra .favorites-button{width:34px;height:34px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.15);display:flex!important;align-items:center;justify-content:center;padding:0!important}',
    '.catalogCard-extra .favorites-button__text{display:none!important}',
    '.kx-buy{display:block;width:100%;height:44px;border:0;border-radius:12px;background:#0B0B0B;color:#fff;font:600 15px Inter,sans-serif;cursor:pointer;margin:2px 0 0;transition:background .15s}',
    '.kx-buy:hover{background:#2B2B2B}'
  ].join('\n');

  /* ---------- допоміжне ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function num(t) { return parseInt(String(t || '').replace(/[^\d]/g, ''), 10) || 0; }
  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' грн'; }
  function plural(n) { var a = n % 10, b = n % 100; return T.w[a == 1 && b != 11 ? 0 : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? 1 : 2]; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  // Порівнюємо за текстом, а не innerHTML: лічильники (Plerdy тощо) дописують свої атрибути,
  // і порівняння innerHTML давало нескінченне переписування.
  var cmpBox = document.createElement('div');
  function setHTML(e, h) {
    if (!e) return;
    cmpBox.innerHTML = h;
    if (e._kxH === h && e.textContent === cmpBox.textContent && e.children.length === cmpBox.children.length) return;
    if (e.textContent === cmpBox.textContent && e.children.length === cmpBox.children.length && e.innerHTML.replace(/\s+plerdy-tracking-id="\d+"/g, '') === cmpBox.innerHTML) { e._kxH = h; return; }
    e.innerHTML = h; e._kxH = h;
  }
  function visible(e) { return !!(e && e.offsetParent); }

  function css() {
    if ($('#kx-css')) return;
    var s = el('style'); s.id = 'kx-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  // Товари в контейнері: кількість, ціна, стара ціна
  function goods(root) {
    var q = 0, sum = 0, old = 0;
    $$('.j-cart-product', root).forEach(function (p) {
      var qi = $('.j-quantity-p', p), n = qi ? (parseInt(qi.value, 10) || 1) : 1;
      var pr = num(($('.j-cart-product-price', p) || {}).textContent);
      var op = num(($('.j-cart-product-price-old', p) || {}).textContent) || pr;
      q += n; sum += pr * n; old += op * n;
    });
    return { q: q, sum: sum, old: old, eco: old - sum };
  }

  // Розмір із назви «…, 36» → окрема плашка
  function sizeChips(links) {
    links.forEach(function (a) {
      if (a.getAttribute('data-kx')) return;
      var m = a.textContent.trim().match(/^(.*),\s*([\d.,\/]+(?:\s*(?:EU|US|UK))?)$/);
      if (!m) return;
      a.setAttribute('data-kx', 1);
      a.textContent = m[1];
      a.parentElement.appendChild(el('div', 'kx-chip', T.size + ' ' + m[2]));
    });
  }

  // Дата відправки (як у блоці на картці товару): Пн–Пт до 15:00, Сб до 12:00
  function shipText() {
    var k = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Kiev' }));
    var d = k.getDay(), h = k.getHours(), add;
    if (d >= 1 && d <= 5) add = h < 15 ? 0 : 1;
    else if (d == 6) add = h < 12 ? 0 : 2;
    else add = 1;
    var s = new Date(k); s.setDate(k.getDate() + add);
    var w = add == 0 ? T.today : add == 1 && s.getDay() != 1 ? T.tmr : T.days[s.getDay()];
    return T.ship.replace('{d}', w + ', ' + s.getDate() + ' ' + T.mon[s.getMonth()]);
  }

  function trust() { return el('div', 'kx-trust', '<div>' + T.t1 + '</div><div>' + T.t2 + '</div><div>' + T.t3 + '</div>'); }

  function summaryHTML(g, payCard) {
    var h = '<div class="kx-row"><span>' + T.goods + ' (' + g.q + ')</span><span>' + money(g.old) + '</span></div>';
    if (g.eco > 0) h += '<div class="kx-row kx-red"><span>' + T.eco + '</span><span>−' + money(g.eco) + '</span></div>';
    h += '<div class="kx-row"><span>' + T.del + '</span><span>' + (payCard ? T.delFree : T.delNp) + '</span></div>';
    if (!payCard && g.q >= 2) h += '<div class="kx-row"><span>' + T.pre + '</span><b>' + money(g.q * 100) + '</b></div>';
    return h;
  }

  /* ---------- картки оплати ---------- */
  function payCards(sel, after, isPc) {
    var box = after.parentElement.querySelector('.kx-pay');
    if (!box) {
      box = el('div', 'kx-pay',
        '<button type="button" data-v="' + COD + '"><i></i><div><strong>' + T.cod + '</strong><span>' + T.codTx + '</span></div></button>' +
        '<button type="button" data-v="' + CARD + '"><i></i><div><strong>' + T.card + ' <em>' + T.best + '</em></strong><span>' + T.cardTx + '</span></div></button>');
      after.after(box);
      box.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-v]'); if (!b || sel.value == b.getAttribute('data-v')) return;
        var v = b.getAttribute('data-v'), jq = window.jQuery;
        try {
          var sb = jq && jq(sel).data('selectBox-selectBoxIt');
          if (sb) sb.selectOption(v);
          else if (jq) { jq(sel).val(v).trigger('change'); var tx = $('.select__text', sel.parentElement); if (tx) tx.textContent = sel.options[sel.selectedIndex].text.trim(); }
          else { sel.value = v; sel.dispatchEvent(new Event('change', { bubbles: true })); }
        } catch (err) { sel.value = v; sel.dispatchEvent(new Event('change', { bubbles: true })); }
        run();
      });
    }
    // показуємо лише ті варіанти, які є у Хорошопі
    var vals = $$('option', sel).map(function (o) { return o.value; });
    $$('button', box).forEach(function (b) {
      var v = b.getAttribute('data-v');
      b.style.display = vals.indexOf(v) < 0 ? 'none' : '';
      b.classList.toggle('kx-on', sel.value == v);
    });
    return box;
  }

  /* ---------- ПК: пошук відділення замість величезного списку ----------
     Хорошоп для великих міст (Київ ~8000 відділень і поштоматів) малює список з усіма рядками,
     і на ПК сторінка підвисає. Ховаємо його список і показуємо поле пошуку: лише до 40 збігів.
     Вибір передаємо в їхній же список (selectBoxIt.selectOption), тож збереження — як і раніше. */
  function whSearch(dm) {
    var sel = $('select.j-constructed-input', dm) || $('select', dm); if (!sel) return;
    var jq = window.jQuery, sb = jq && jq(sel).data('selectBox-selectBoxIt'); if (!sb) return;
    var cont = document.getElementById(sel.id + 'SelectBoxItContainer') || sel.nextElementSibling;
    var w = $('.kx-wh', dm);
    if (!w) {
      w = el('div', 'kx-wh',
        '<input type="text" autocomplete="off" class="kx-wh-in" placeholder="' + T.whPh + '">' +
        '<div class="kx-wh-list" role="listbox"></div>');
      (cont || sel).after(w);
      var inp = $('.kx-wh-in', w), list = $('.kx-wh-list', w), act = -1;
      var show = function () {
        var s = w._sel; if (!s) return;
        if (w._sig !== s.options.length + '|' + (s.options[1] || {}).value) {
          w._sig = s.options.length + '|' + (s.options[1] || {}).value;
          w._idx = [].map.call(s.options, function (o) { return { v: o.value, t: o.text.trim(), l: o.text.trim().toLowerCase() }; }).filter(function (o) { return o.v; });
        }
        var q = inp.value.trim().toLowerCase(), cur = s.options[s.selectedIndex];
        if (cur && cur.value && q == cur.text.trim().toLowerCase()) q = '';
        var res;
        if (!q) res = w._idx.slice(0, 40);
        else {
          // Порядок: 1) відділення/пункт з цим номером, 2) поштомат з цим номером, 3) інші збіги
          var words = q.split(/\s+/), isNum = /^\d+$/.test(q),
            own = isNum ? new RegExp('^[^:№]*№\\s?' + q + '(?!\\d)[^:]*(:|$)') : null,
            t1 = [], t2 = [], rest = [];
          for (var i = 0; i < w._idx.length && t1.length < 40; i++) {
            var o = w._idx[i], ok = true;
            for (var k = 0; k < words.length; k++) if (o.l.indexOf(words[k]) < 0) { ok = false; break; }
            if (!ok) continue;
            if (own && own.test(o.t)) (/^поштомат/i.test(o.t) ? t2 : t1).push(o);
            else if (rest.length < 40) rest.push(o);
          }
          res = t1.concat(t2, rest).slice(0, 40);
        }
        act = -1;
        list.innerHTML = res.length ? res.map(function (o) {
          return '<div class="kx-wh-i" role="option" data-v="' + o.v + '">' + o.t.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</div>';
        }).join('') + (res.length == 40 ? '<div class="kx-wh-more">' + T.whMore + '</div>' : '') : '<div class="kx-wh-more">' + T.whNone + '</div>';
        list.style.display = 'block';
      };
      var pick = function (v) {
        var s = w._sel, b = window.jQuery && window.jQuery(s).data('selectBox-selectBoxIt');
        try { if (b) b.selectOption(v); else { s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); } } catch (e) {}
        list.style.display = 'none';
        var o = s.options[s.selectedIndex]; inp.value = o && o.value ? o.text.trim() : '';
        inp.blur();
      };
      inp.addEventListener('focus', function () { inp.select(); show(); });
      inp.addEventListener('input', show);
      inp.addEventListener('keydown', function (e) {
        var items = $$('.kx-wh-i', list);
        if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
          e.preventDefault(); if (!items.length) return;
          act = (act + (e.key == 'ArrowDown' ? 1 : -1) + items.length) % items.length;
          items.forEach(function (x, i) { x.classList.toggle('kx-act', i == act); });
          items[act].scrollIntoView({ block: 'nearest' });
        } else if (e.key == 'Enter') {
          e.preventDefault(); var it = items[act >= 0 ? act : 0]; if (it) pick(it.getAttribute('data-v'));
        } else if (e.key == 'Escape') { list.style.display = 'none'; inp.blur(); }
      });
      list.addEventListener('mousedown', function (e) {
        var it = e.target.closest('.kx-wh-i'); if (!it) return; e.preventDefault(); pick(it.getAttribute('data-v'));
      });
      inp.addEventListener('blur', function () {
        setTimeout(function () {
          list.style.display = 'none';
          var o = w._sel && w._sel.options[w._sel.selectedIndex];
          inp.value = o && o.value ? o.text.trim() : '';
        }, 150);
      });
    }
    w._sel = sel;
    if (cont && !cont.classList.contains('kx-hide')) cont.classList.add('kx-hide');
    var i2 = $('.kx-wh-in', w);
    if (document.activeElement !== i2) {
      var o2 = sel.options[sel.selectedIndex], v2 = o2 && o2.value ? o2.text.trim() : '';
      if (i2.value !== v2) i2.value = v2;
    }
    i2.classList.toggle('kx-err', !!(cont && /error|invalid/i.test(cont.className + ' ' + (cont.closest('dd') || {}).className)));
  }

  /* ---------- ПК: оформлення ---------- */
  function pcCheckout() {
    var form = $('.checkout-body #checkout-container'); if (!form) return;
    var root = form.closest('.checkout'); if (!root) return;
    root.classList.add('kx-pc');
    var steps = $$('.checkout-step', form);
    var titles = [T.s1, T.s2, T.s3];
    steps.slice(0, 3).forEach(function (s, i) {
      var h = $('.checkout-step-h', s); if (!h || h.getAttribute('data-kx')) return;
      h.setAttribute('data-kx', 1);
      h.innerHTML = '<span class="kx-num">' + (i + 1) + '</span>' + titles[i];
      if (i == 0) {
        var tab = $$('.checkout-tabs-i')[1];
        if (tab) { var l = el('span', 'kx-login', T.login); $('a', l).addEventListener('click', function () { tab.click(); }); h.appendChild(l); }
      }
    });
    $$('.form-head label', steps[0] || form).forEach(function (l) { if (/^ПІБ$|^ФИО$/.test(l.textContent.trim())) l.textContent = T.name; });

    var dm = $('.j-delivery-method', form);
    if (dm) { var sh = dm.parentElement.querySelector('.kx-ship'); if (!sh) { sh = el('div', 'kx-ship'); dm.after(sh); } setHTML(sh, shipText()); }
    if (dm) whSearch(dm);

    var sel = $('#checkout-payment-type', form) || $('select[name="Payment[payment_type]"]', form);
    var card = false;
    if (sel) {
      var c = $('#checkout-payment-typeSelectBoxItContainer', form);
      if (c) { c.classList.add('kx-hide'); payCards(sel, c, true); }
      var txt = $('.form-item-txt', sel.closest('dd') || form); if (txt) txt.classList.add('kx-hide');
      card = sel.value == CARD;
    }

    var sb = $('.j-submit .btn-content', form); if (sb && sb.textContent.trim() != T.submit) sb.textContent = T.submit;
    var row = $('.checkout-footer__row', form);
    if (row && !$('.kx-trust', form)) row.after(trust());

    var order = $('.checkout-aside #cart.order') || $('#cart.order');
    if (order) {
      var g = goods(order);
      var tot = $('.j-total-sum', order);
      var a = $('.kx-aside', order);
      if (!a) { a = el('div', 'kx-aside'); (order.querySelector('.order-summary') || order.lastElementChild).after(a); }
      setHTML(a, '<div class="kx-rows">' + summaryHTML(g, card) +
        '<div class="kx-row kx-big"><span>' + T.total + '</span><b>' + (tot ? tot.textContent.trim() : money(g.sum)) + '</b></div></div>');
      $$('.j-delivery-commission', order).forEach(function (x) { x.classList.add('kx-hide'); });
    }
  }

  /* ---------- телефон: оформлення ---------- */
  function mCheckout() {
    var page = $('.page--checkout'); if (!page) return;
    var form = $('#checkout-container', page); if (!form) return;
    page.classList.add('kx-m');
    var order = $('#cart.order-details', page);
    var g = order ? goods(order) : { q: 0, sum: 0, old: 0, eco: 0 };
    var totEl = order && $('.j-total-sum', order), tot = totEl ? totEl.textContent.trim() : money(g.sum);

    // верхній рядок «2 товари · 6 880 грн  Показати»
    var anchor = $('.auth', page) || form;
    var bar = $('.kx-bar', page);
    if (!bar) { bar = el('div', 'kx-bar'); anchor.before(bar); bar.addEventListener('click', function (e) { if (e.target.tagName == 'A' && order) order.scrollIntoView({ behavior: 'smooth' }); }); }
    setHTML(bar, '<span>' + g.q + ' ' + plural(g.q) + ' · <b>' + tot + '</b></span><a>' + T.show + ' ▾</a>');

    // вхід для тих, хто вже купував
    var lg = $$('.auth a.btn, .auth button.btn', page).filter(function (x) { return /Вхід|Вход/.test(x.textContent); })[0];
    if (lg) lg.classList.add('kx-hide');

    var secs = $$('.form__section.j-component', form), titles = [T.s1, T.s2, T.s3];
    secs.slice(0, 3).forEach(function (s, i) {
      var h = $('.form__head .heading', s); if (!h || h.getAttribute('data-kx')) return;
      h.setAttribute('data-kx', 1);
      h.innerHTML = '<span class="kx-num">' + (i + 1) + '</span>' + titles[i];
      if (i == 0 && lg) { var l = el('span', 'kx-login', T.login); $('a', l).addEventListener('click', function () { lg.click(); }); h.parentElement.appendChild(l); }
    });
    $$('.form-item__title label, .form-item__title', secs[0] || form).forEach(function (l) { if (l.children.length == 0 && /^ПІБ$|^ФИО$/.test(l.textContent.trim())) l.textContent = T.name; });

    var dm = $('.j-delivery-method', form);
    if (dm) { var sh = dm.parentElement.querySelector('.kx-ship'); if (!sh) { sh = el('div', 'kx-ship'); dm.after(sh); } setHTML(sh, shipText()); }

    var sel = $('select[name="Payment[payment_type]"]', form), card = false;
    if (sel) {
      var ps = sel.closest('.j-payment-select') || sel.parentElement;
      ps.classList.add('kx-hide'); payCards(sel, ps, false);
      var txt = $('.form-item__text', ps.parentElement); if (txt) txt.classList.add('kx-hide');
      card = sel.value == CARD;
    }

    // підсумок перед кнопкою + липка кнопка
    var btn = $('.j-submit', form), bi = btn && btn.closest('.form-item');
    if (bi) {
      var s = $('.kx-msum', form);
      if (!s) { s = el('div', 'kx-rows kx-msum'); bi.before(s); }
      setHTML(s, summaryHTML(g, card) + '<div class="kx-row kx-big"><span>' + T.total + '</span><b>' + tot + '</b></div>');
      bi.classList.add('kx-sticky');
      var bh = '<span>' + T.submit + '</span><span>' + tot + '</span>';
      setHTML(btn, bh);
      if (!$('.kx-trust', form)) bi.after(trust());
    }
    if (order) $$('.j-delivery-commission', order).forEach(function (x) { x.classList.add('kx-hide'); });
  }

  /* ---------- ПК: попап кошика ---------- */
  function pcCart() {
    var p = $('#cart.popup.__cart'); if (!p || !visible($('.cart-items', p))) return;
    p.classList.add('kx-cart');
    sizeChips($$('.cart-title a', p));
    var g = goods(p), foot = $('.cart-footer', p); if (!foot) return;
    var e = $('.kx-eco', foot);
    if (g.eco > 0) {
      if (!e) { e = el('div', 'kx-eco'); var sm = $('.cart-summary', foot); if (sm) sm.after(e); else foot.prepend(e); }
      setHTML(e, T.eco + ': −' + money(g.eco));
    }
    else if (e) e.remove();
    var pre = $('.pp-pre', p), btns = $('.cart-buttons', foot);
    if (pre && btns && pre.nextElementSibling !== btns) btns.before(pre);
  }

  /* ---------- телефон: панель кошика ---------- */
  function mCart() {
    var c = $('.cart__block #cart.cart__container'); if (!c) return;
    var block = c.closest('.cart__block'); block.classList.add('kx-mcart');
    sizeChips($$('.cart-item__link', c));
    var g = goods(c), ord = $('.cart__order', c); if (!ord) return;
    var tot = ($('.j-total-sum', c) || {}).textContent;
    var r = $('.kx-rows', c);
    if (!r) { r = el('div', 'kx-rows'); var box = $('.cart__box', c); if (box) box.after(r); else ord.before(r); }
    setHTML(r, summaryHTML(g, false).replace(/<div class="kx-row"><span>[^<]*<\/span><b>.*?<\/b><\/div>$/, ''));
    var pre = $('.pp-pre', c); if (pre && pre.nextElementSibling !== ord) ord.before(pre);
    var a = $('a.btn', ord), ah = '<span>' + (RU ? 'Оформить заказ' : 'Оформити замовлення') + '</span><span>' + (tot || '').trim() + '</span>';
    if (a) setHTML(a, ah);
  }

  /* ---------- картка товару: «Напишіть менеджеру» + часті питання ---------- */
  var IC_TG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M21.5 3.5 2.8 10.7c-.9.4-.9 1.6.1 1.9l4.6 1.4 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.9 3.6c.7.5 1.7.1 1.9-.7l3-14.6c.2-1-.8-1.8-1.7-1.4z"/><path d="m7.6 14 10-6.6-7.5 8.2"/></svg>';
  var IC_VB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5c5.2 0 8.5 2.6 8.5 8.2 0 5.5-3.3 8.1-8.5 8.1-.8 0-1.6-.1-2.3-.2L6 21v-3.4c-1.9-1.4-2.5-3.7-2.5-6.9C3.5 5.1 6.8 2.5 12 2.5z"/><path d="M9.2 7.6c.4-.3.9-.2 1.1.2l.7 1.3c.2.4.1.8-.2 1.1l-.4.3c.4 1 1.2 1.8 2.2 2.3l.4-.4c.3-.3.7-.4 1.1-.2l1.3.7c.4.2.5.8.2 1.1-.6.8-1.6 1-2.5.6-2-.9-3.6-2.5-4.4-4.5-.3-.9-.1-1.9.5-2.5z"/></svg>';

  function article(root) {
    var m = (root.innerText || '').match(/Артикул:?\s*([A-Za-z0-9][\w\-.\/]*)/);
    return m ? m[1] : '';
  }
  function copyText(t, cb) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(cb, function () {}); return; } } catch (e) {}
    try { var a = el('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); cb(); } catch (e) {}
  }
  function askBlock(art, name) {
    var b = el('div', 'kx-ask',
      '<div class="kx-ask-t">' + P.askT + '</div><div class="kx-ask-s">' + P.askS + '</div>' +
      '<div class="kx-ask-b"><a href="' + TG + '" target="_blank" rel="noopener"><span class="kx-ic kx-ic-tg">' + IC_TG + '</span>Telegram</a>' +
      '<a href="' + VB + '"><span class="kx-ic kx-ic-vb">' + IC_VB + '</span>Viber</a></div>' +
      (art ? '<div class="kx-ask-n">' + P.art + ': <b>' + art + '</b></div>' : ''));
    b.addEventListener('click', function (e) {
      if (!e.target.closest('.kx-ask-b a') || !art) return;
      var n = $('.kx-ask-n', b);
      copyText((name ? name + ', ' : '') + P.art.toLowerCase() + ' ' + art + ' — ' + location.href.split('?')[0], function () {
        if (n) { n.textContent = P.copied; n.classList.add('kx-ask-ok'); }
      });
    });
    return b;
  }
  function faqBlock(cls) {
    var h = '<div class="kx-faq-h">' + P.faqT + '</div>' + P.faq.map(function (q) {
      return '<details><summary>' + q[0] + '</summary><p>' + q[1].replace('{size}', P.size) + '</p></details>';
    }).join('');
    return el('div', 'kx-faq' + (cls ? ' ' + cls : ''), h);
  }

  /* ---------- картка товару: довжина стопи під кнопками розмірів ----------
     Цифри беремо з «Розмірної сітки» бренду (таблиця «… довжина стопи …»), яку редагують в адмінці Хорошопу.
     Текст кнопки не змінюємо (його читає нижня панель «Розмір: 42»), см показуємо через :after. */
  var cmTables = {};
  function parseCm(html) {
    var box = typeof html == 'string' ? el('div', null, html) : html, rows = [];
    $$('table', box).forEach(function (t) {
      if (rows.length || !/стоп/i.test(t.rows[0] ? t.rows[0].textContent : '')) return;
      [].slice.call(t.rows, 1).forEach(function (r) {
        if (r.cells.length < 2) return;
        var eu = r.cells[0].textContent.trim(), cm = r.cells[1].textContent.trim().replace(/\s*[-–—]\s*/g, '–');
        var n = euNum(eu); if (!isNaN(n) && /\d/.test(cm)) rows.push({ n: n, eu: eu, cm: cm, short: cm.split('–')[0] });
      });
    });
    return rows;
  }
  function euNum(t) {
    var m = String(t).replace(',', '.').match(/(\d+(?:\.\d+)?)(?:\s+(\d)\/(\d))?/);
    return m ? parseFloat(m[1]) + (m[2] ? m[2] / m[3] : 0) : NaN;
  }
  function hintIdFor(mod) {
    var a = $('[data-modal^="#hint-popup-"]', mod) || $('[data-modal^="#hint-popup-"]');
    if (a) return { id: a.getAttribute('data-modal').replace('#hint-popup-', ''), pc: true };
    var m = $('[class*="widget-hint-mobile-link-"]', mod) || $('[class*="widget-hint-mobile-link-"]');
    var r = m && m.className.match(/widget-hint-mobile-link-(\d+)-/);
    return r ? { id: r[1], pc: false } : null;
  }
  function loadCm(h, done) {
    if (cmTables[h.id]) return done(cmTables[h.id]);
    if (cmTables[h.id] === null || cmTables['_' + h.id]) return; // немає або вже вантажимо
    if (h.pc) { var pop = document.getElementById('hint-popup-' + h.id); if (pop && $('table', pop)) { cmTables[h.id] = parseCm(pop); return done(cmTables[h.id]); } }
    try { var c = sessionStorage.getItem('kx-cm-' + h.id); if (c) { cmTables[h.id] = JSON.parse(c); return done(cmTables[h.id]); } } catch (e) {}
    var jq = window.jQuery; if (!jq) return;
    cmTables['_' + h.id] = 1;
    jq.ajax({ url: '/_widget/hint/loadHintContent/', type: 'POST', data: { hintId: h.id }, dataType: 'json',
      success: function (d) {
        var rows = d && d.status == 'OK' && d.response ? parseCm(d.response.text || '') : [];
        cmTables[h.id] = rows.length ? rows : null;
        try { if (rows.length) sessionStorage.setItem('kx-cm-' + h.id, JSON.stringify(rows)); } catch (e) {}
        if (rows.length) done(rows);
      },
      error: function () { cmTables[h.id] = null; } });
  }
  // Правило 2: своя таблиця «… довжина стопи …» в описі товару (не в попапах сітки) — має пріоритет над сіткою бренду.
  function descTable() {
    var t = $$('table').filter(function (x) {
      return !x.closest('.popup, [id^="features-hint"], [id^="hint-popup"], .kx-faq, .mm-panel') && x.rows[0] && /стоп/i.test(x.rows[0].textContent);
    })[0];
    if (!t) return null;
    var w = el('div'); w.appendChild(t.cloneNode(true));
    var rows = parseCm(w); return rows.length ? rows : null;
  }
  // Правило 3: рядок «Посадка: маломірить / великомірить» в описі товару.
  function fitNote() {
    var root = $('.product') || $('.product__column-container') || document.body;
    var m = (root.textContent || '').match(/Посадка\s*:\s*(маломір|маломер|великомір|большемер)/i);
    if (!m) return '';
    return /мало/i.test(m[1]) ? P.fitS : P.fitL;
  }
  function sizeCm() {
    var mod = $('.product__modifications .modification') || $('.modification');
    if (!mod || !/Розмір|Размер/i.test((($('.modification__title', mod) || {}).textContent || ''))) return;
    var fit = fitNote(), fn = $('.kx-cm-fit', mod);
    if (fit) { if (!fn) { fn = el('div', 'kx-cm-fit'); var bd = $('.modification__body', mod); if (bd) bd.before(fn); else mod.appendChild(fn); } setHTML(fn, fit); }
    else if (fn) fn.remove();
    var local = descTable();
    var h = local ? null : hintIdFor(mod.closest('.product__modifications') || mod);
    if (!local && !h) return;
    (local ? function (h0, cb) { cb(local); } : loadCm)(h, function (rows) {
      var btns = $$('.modification__button', mod); if (!btns.length) return;
      var hit = 0;
      btns.forEach(function (b) {
        var x = euNum(b.textContent), r = null;
        var dbl = b.textContent.trim().match(/^(\d{2})\s*[\/\-–]\s*(\d{2})$/);  // подвійний розмір, напр. Moon Boot «35/38»
        if (dbl) {
          // спершу рядок таблиці саме з таким подвійним розміром («35/38 — до 23»), інакше діапазон з двох рядків
          for (var k = 0; k < rows.length; k++) if (rows[k].eu.replace(/\s+/g, '').replace(/[-–—]/g, '/') === dbl[1] + '/' + dbl[2]) { r = rows[k]; break; }
          var ra = null, rb = null;
          for (var j = 0; j < rows.length; j++) { if (Math.abs(rows[j].n - +dbl[1]) < 0.26) ra = rows[j]; if (Math.abs(rows[j].n - +dbl[2]) < 0.26) rb = rows[j]; }
          if (!r && ra && rb) r = { cm: ra.cm.split(/\s*[–-]\s*/)[0] + '–' + rb.cm.split(/\s*[–-]\s*/).pop() };
        } else
        for (var i = 0; i < rows.length; i++) if (Math.abs(rows[i].n - x) < 0.26) { r = rows[i]; break; }
        if (r) { hit++; if (b.getAttribute('data-kx-cm') !== r.cm) b.setAttribute('data-kx-cm', r.cm); b._kxCm = r.cm; }
        else if (b.hasAttribute('data-kx-cm')) { b.removeAttribute('data-kx-cm'); b._kxCm = null; }
      });
      if (!hit) return;
      var lst = $('.modification__list', mod); if (lst && !lst.classList.contains('kx-grid')) lst.classList.add('kx-grid');
      var head = $('.modification__head', mod);
      if (head && !$('.kx-cm-hint', head)) { head.classList.add('kx-cm-head'); head.appendChild(el('div', 'kx-cm-hint', P.cmHint)); }
      var act = $('.modification__button--active', mod), line = $('.kx-cm-line', mod);
      var body = $('.modification__body', mod) || mod;
      if (act && act._kxCm) {
        if (!line) { line = el('div', 'kx-cm-line'); body.appendChild(line); }
        setHTML(line, P.cmLine.replace('{s}', act.textContent.trim()).replace('{c}', act._kxCm).replace('{u}', P.size));
      } else if (line) line.remove();
    });
  }

  function pcProduct() {
    try { sizeCm(); } catch (e) {}
    try { colorSw(); } catch (e) {}
    try { buyV3(); } catch (e) {}
    var order = $('.product__section--order'); if (!order || $('.kx-ask', order)) { faqPc(); return; }
    var head = $('.product__section--header') || document;
    var name = (($('h1', head) || {}).textContent || '').trim();
    var after = $('.pp-trust', order) || order.lastElementChild;
    after.after(askBlock(article(head), name));
    faqPc();
  }
  function faqPc() {
    if ($('.kx-faq')) return;
    var tabs = $('.product__group--tabs'); if (!tabs) return;
    tabs.after(faqBlock(''));
  }
  function mProduct() {
    var body = $('.product-card--main .product-card__body'); if (!body) return;
    try { sizeCm(); } catch (e) {}
    try { colorSw(); } catch (e) {}
    if (!$('.kx-ask', body)) {
      var head = $('.product__block--header') || document;
      var name = (($('h1, .heading--xl', head) || {}).textContent || '').trim();
      var after = $('.pp-trust', body) || body.lastElementChild;
      after.after(askBlock(article(head), name));
    }
    if (!$('.kx-faq')) {
      var see = $$('.product__block').filter(function (b) { return /Дивіться також|Смотрите также|Переглянуті|Просмотренные/.test((($('.heading', b) || {}).textContent || '')); })[0];
      var f = faqBlock('kx-m-faq');
      if (see) see.before(f); else { var pc = $('.product-card--main'); if (pc) pc.parentElement.appendChild(f); }
    }
  }

  /* ---------- v10: велика «Купити» + сердечко (ПК) і нижня панель «Купити» ---------- */
  var SB = RU ? { size: 'Размер', pick: 'Выберите размер', buy: 'Купить', ship: 'Отправим', fit: 'Примерка на почте', cod: 'Оплата при получении', fav: 'В желания', hint: 'под размером — длина стопы, см', close: 'Закрыть' }
              : { size: 'Розмір', pick: 'Оберіть розмір', buy: 'Купити', ship: 'Відправимо', fit: 'Примірка на пошті', cod: 'Оплата при отриманні', fav: 'В бажання', hint: 'під розміром — довжина стопи, см', close: 'Закрити' };
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  var UP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
  var XX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function isMob() { return !!$('.product-card--main'); }
  function liveBuy() {
    var b = isMob() ? $('.product-card--main .j-buy-button-add') : $('.product__section--order .j-buy-button-add');
    return b || $('.j-buy-button-add');
  }
  function liveFav() { return isMob() ? $('.product-card--main .j-widget-favorites-add') : $('.product__section--price .j-widget-favorites-add, .product-toolbar .j-widget-favorites-add'); }
  function favOn(f) { return !!(f && /active|is-added|--added|selected/i.test(f.className)); }
  function favClick() {
    // Без входу Хорошоп не додає в бажання — відкриваємо вікно входу, як і їхня підказка.
    if ($('.j-favourite-tooltip-unauthorized') && window.Modal && Modal.open) { Modal.open('#sign-in'); return; }
    var f = liveFav(); if (f) f.click();
    setTimeout(run, 600);
  }
  function buyV3() {
    var row = $('.product__section--order .product-order__row'); if (!row) return;
    var blk = $('.product-order__block--buy', row); if (!blk || !$('.j-buy-button-add', blk)) return;
    var f = liveFav();
    if (!row.classList.contains('kx-v3row')) row.classList.add('kx-v3row');
    var mine = $('.kx-fav', row);
    if (f && !mine) {
      mine = el('button', 'kx-fav', HEART); mine.type = 'button'; mine.title = SB.fav; mine.setAttribute('aria-label', SB.fav);
      mine.addEventListener('click', favClick); blk.after(mine);
    }
    if (mine) { mine.classList.toggle('on', favOn(f)); document.documentElement.classList.add('kx-v3'); }
  }

  function sizesNow() {
    var mod = isMob() ? $('.product-card--main .modification') || $('.modification') : $('.product__modifications .modification') || $('.modification');
    if (!mod || !/Розмір|Размер/i.test((($('.modification__title', mod) || {}).textContent || ''))) return [];
    return $$('.modification__button', mod).map(function (b) {
      return { b: b, t: b.textContent.trim(), cm: b.getAttribute('data-kx-cm') || '', on: b.classList.contains('modification__button--active'), off: /disabled|unavailable/i.test(b.className) };
    });
  }
  var sbBar, sbSheet, sbSig = '';
  function sbBuild() {
    sbBar = el('div'); sbBar.id = 'kx-sb';
    sbBar.innerHTML = '<img class="kx-sb-img" alt=""><div class="kx-sb-txt"><div class="kx-sb-name"></div><div class="kx-sb-sub"></div><div class="kx-sb-mpr"></div></div>' +
      '<div class="kx-sb-pr"></div><button type="button" class="kx-sb-size"></button><button type="button" class="kx-sb-buy">' + SB.buy + '</button>' +
      '<button type="button" class="kx-sb-fav" aria-label="' + SB.fav + '" title="' + SB.fav + '">' + HEART + '</button>';
    sbSheet = el('div'); sbSheet.id = 'kx-sh';
    sbSheet.innerHTML = '<div class="kx-sh-bg"></div><div class="kx-sh-box"><div class="kx-sh-top"><div class="kx-sh-t">' + SB.pick + '</div>' +
      '<div class="kx-sh-h">' + SB.hint + '</div><button type="button" class="kx-sh-x" aria-label="' + SB.close + '">' + XX + '</button></div>' +
      '<div class="kx-sh-g"></div><button type="button" class="kx-sh-buy"></button></div>';
    document.body.appendChild(sbSheet); document.body.appendChild(sbBar);
    $('.kx-sb-size', sbBar).addEventListener('click', function (e) { e.stopPropagation(); sbSheet.classList.toggle('open'); sbArrow(); });
    $('.kx-sb-buy', sbBar).addEventListener('click', sbBuy);
    $('.kx-sh-buy', sbSheet).addEventListener('click', sbBuy);
    $('.kx-sb-fav', sbBar).addEventListener('click', favClick);
    $('.kx-sh-x', sbSheet).addEventListener('click', sbClose);
    $('.kx-sh-bg', sbSheet).addEventListener('click', sbClose);
    $('.kx-sh-g', sbSheet).addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return; e.stopPropagation();
      var s = sizesNow()[+t.getAttribute('data-i')]; if (!s) return;
      if (!s.on) s.b.click();          // справжня кнопка розміру Хорошопу (оновить ціну й наявність)
      $$('button', this).forEach(function (x) { x.classList.toggle('on', x === t); });
      if (!isMob()) setTimeout(sbClose, 150);
    });
    document.addEventListener('click', function (e) {
      if (!isMob() && sbSheet.classList.contains('open') && !sbSheet.contains(e.target) && !sbBar.contains(e.target)) sbClose();
    });
    window.addEventListener('scroll', sbVis, { passive: true });
    window.addEventListener('resize', sbVis);
  }
  function sbClose() { sbSheet.classList.remove('open'); sbArrow(); }
  function sbArrow() { var s = $('.kx-sb-size svg', sbBar); if (s) s.style.transform = sbSheet.classList.contains('open') ? '' : 'rotate(180deg)'; }
  function sbBuy() {
    sbClose();
    var b = liveBuy(); if (b) b.click();
  }
  function sbVis() {
    if (!sbBar) return;
    var b = liveBuy(), show = false;
    if (b && b.offsetParent) show = b.getBoundingClientRect().bottom < 0;
    sbBar.classList.toggle('show', show);
    if (!show && sbSheet.classList.contains('open')) sbClose();
  }
  function stickyBar() {
    var b = liveBuy();
    var onProd = b && ($('.product__section--order') || $('.product-card--main'));
    if (!onProd) { if (sbBar) sbBar.classList.remove('show'); return; }
    if (!sbBar) { sbBuild(); sbArrow(); }
    document.documentElement.classList.add('kx-sb-on');
    var mob = isMob();
    var name = ((mob ? ($('.product__block--header h1, .product__block--header .heading--xl') || $('h1')) : ($('.product__section--header h1') || $('h1'))) || {}).textContent || '';
    name = name.trim();
    if (mob) name = name.replace(/^(Кросівки|Кроссовки|Кеди|Кеды|Черевики|Ботинки|Сліпони|Слипоны|Мокасини|Мокасины|Сандалі|Сандалии|Шльопанці|Шлепанцы|Уггі|Угги)\s+/i, '');
    var img = mob ? $('.gallery__img') : $('.gallery__photo-img');
    var src = img ? (img.currentSrc || img.src || img.getAttribute('data-src') || '') : '';
    var nw = mob ? $('.product-card--main .product-card__price--new') || $('.product-card--main .product-card__price-item') : $('.product__section--price .product-price__item--new') || $('.product-price__item');
    var od = mob ? $('.product-card--main .product-card__old-price') : $('.product__section--price .product-price__old-price');
    var price = nw ? nw.textContent.replace(/\s+/g, ' ').trim() : '';
    var old = od ? od.textContent.replace(/\s+/g, ' ').trim() : '';
    var shipB = $('.pp-ship b');
    var sub = (shipB ? SB.ship + ' <b>' + shipB.textContent.trim() + '</b> · ' : SB.cod + ' · ') + SB.fit;
    var im = $('.kx-sb-img', sbBar);
    if (src && im.getAttribute('src') !== src) im.setAttribute('src', src);
    im.style.display = src ? '' : 'none';
    setHTML($('.kx-sb-name', sbBar), name.replace(/</g, '&lt;'));
    setHTML($('.kx-sb-sub', sbBar), sub);
    setHTML($('.kx-sb-pr', sbBar), price + (old && old !== price ? '<s>' + old + '</s>' : ''));
    setHTML($('.kx-sb-mpr', sbBar), price);
    var fb = $('.kx-sb-fav', sbBar), f = liveFav();
    fb.style.display = (!mob && f) ? '' : 'none'; fb.classList.toggle('on', favOn(f));
    var sz = sizesNow(), act = sz.filter(function (s) { return s.on; })[0];
    var sBtn = $('.kx-sb-size', sbBar);
    sBtn.style.display = sz.length ? '' : 'none';
    setHTML(sBtn, '<span>' + SB.size + ' </span>' + (act ? act.t : '—') + ' ' + UP);
    var sig = sz.map(function (s) { return s.t + '|' + s.cm + '|' + (s.on ? 1 : 0) + (s.off ? 1 : 0); }).join(';');
    if (sig !== sbSig) {
      sbSig = sig;
      $('.kx-sh-g', sbSheet).innerHTML = sz.map(function (s, i) {
        return '<button type="button" data-i="' + i + '" class="' + (s.on ? 'on' : '') + (s.off ? ' off' : '') + '"><b>' + s.t + '</b>' + (s.cm ? '<i>' + s.cm + (mob ? '' : ' см') + '</i>' : '') + '</button>';
      }).join('');
      $('.kx-sh-h', sbSheet).style.display = sz.some(function (s) { return s.cm; }) ? '' : 'none';
    }
    setHTML($('.kx-sh-buy', sbSheet), SB.buy + (act ? ' · ' + SB.size + ' ' + act.t : ''));
    sbArrow(); sbVis();
  }

  /* ---------- v11: перемикач кольорів моделі (фото інших кольорів з тієї ж «Моделі») ---------- */
  var CL = RU ? { t: 'Цвет', more: 'Показать все цвета', less: 'Свернуть' } : { t: 'Колір', more: 'Показати всі кольори', less: 'Згорнути' };
  var colBusy = {};
  function modelUrl() {
    var a = $$('a[href*="/filter/model="]').filter(function (x) { return !x.closest('.kx-col, header, footer, .catalogCard'); })[0];
    return a ? a.getAttribute('href') : '';
  }
  function colorName() {
    var rows = $$('.product-features__row, .product-features tr, [class*="features"] tr, .product-features li');
    for (var i = 0; i < rows.length; i++) {
      var t = rows[i].textContent.replace(/\s+/g, ' ').trim();
      var m = t.match(/^(Колір|Цвет)\s*:?\s*(.+)$/); if (m) return m[2];
    }
    return '';
  }
  function parseCards(html) {
    var d = new DOMParser().parseFromString(html, 'text/html');
    var cards = $$('.catalogCard, .catalog-card', d).filter(function (c) { return !c.closest('.carousel, .seen-items, [class*="seen"], [class*="viewed"], [class*="recent"], .swiper, .slick-slider'); }).map(function (c) {
      var a = $('a[href]', c), im = $('img', c), t = $('.catalogCard-title, .catalog-card__title', c);
      var src = im ? (im.getAttribute('src') || im.getAttribute('data-src') || '') : '';
      return a && src ? { h: a.getAttribute('href'), i: src.replace(/\/\d+x\d+l\d+nn0\//, '/160x160l85nn0/'), t: (t ? t.textContent : a.textContent).replace(/\s+/g, ' ').trim() } : null;
    }).filter(Boolean);
    var pages = $$('a[href*=";page="]', d).map(function (a) { return a.getAttribute('href'); });
    return { cards: cards, pages: pages.filter(function (p, i) { return pages.indexOf(p) === i; }) };
  }
  // Сторінки каталогу Хорошоп іноді віддає з перевіркою «challenge» (ставить cookie і перезавантажує) — повторюємо так само, як браузер.
  function getCat(u) {
    return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var hm = h.match(/defaultHash\s*=\s*"([0-9a-f]+)"/);
      if (!(h.length < 3000 && hm && /challenge_passed_/.test(h))) return h;
      var nm = (h.match(/(challenge_passed_[a-z]+)=/) || [])[1] || 'challenge_passed_cat';
      document.cookie = nm + '=' + hm[1] + '; max-age=300; path=/; samesite=Lax';
      return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.text(); });
    });
  }
  function loadColors(url, cb) {
    var key = 'kx-col-' + url, now = Date.now();
    try { var c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && now - c.at < 6 * 3600e3) return cb(c.list); } catch (e) {}
    if (colBusy[url]) return; colBusy[url] = 1;
    getCat(url).then(function (h) {
      var p1 = parseCards(h), more = p1.pages.slice(0, isMob() ? 0 : 2);  // ПК — до 3 сторінок каталогу (≈60 кольорів), телефон — 1 (економимо трафік); кеш 6 год
      return Promise.all(more.map(function (u) { return getCat(u).then(function (x) { return parseCards(x).cards; }).catch(function () { return []; }); }))
        .then(function (rest) { return p1.cards.concat.apply(p1.cards, rest); });
    }).then(function (list) {
      var seen = {}; list = list.filter(function (x) { if (seen[x.h]) return false; seen[x.h] = 1; return true; });
      if (list.length) try { localStorage.setItem(key, JSON.stringify({ at: now, list: list })); } catch (e) {}
      colBusy[url] = 0; cb(list);
    }).catch(function () { colBusy[url] = 0; });
  }
  function slugOf(h) { return h.replace(/\/\d+\/?$/, '/'); }
  // Поточний колір: точний збіг адреси; після зміни розміру адреса міняє номер — тоді за назвою в адресі (або попередній вибір).
  function curOf(list, prev) {
    var me = location.pathname, s = slugOf(me);
    var ex = list.filter(function (x) { return x.h === me; })[0]; if (ex) return ex;
    if (prev && slugOf(prev) === s) { var p = list.filter(function (x) { return x.h === prev; })[0]; if (p) return p; }
    return list.filter(function (x) { return slugOf(x.h) === s; })[0] || null;
  }
  function colAnchor(mob) {
    return mob ? ($('.product__block--modifications') || $('.product__block--orderBox')) : ($('.product__section--modifications') || $('.product__section--order'));
  }
  function colorSw() {
    var mob = isMob();
    var anchor = colAnchor(mob);
    if (!anchor) return;
    var url = modelUrl(); if (!url) return;
    var box = $('.kx-col');
    if (box && box._url === url) { if (box.nextElementSibling !== anchor) anchor.before(box); colMark(box); return; }
    loadColors(url, function (list) {
      var cur = curOf(list, null);
      if (list.length < 2 || !cur) return;
      list = [cur].concat(list.filter(function (x) { return x !== cur; }));
      var pre = list[0].t; list.forEach(function (x) { while (pre && x.t.indexOf(pre) !== 0) pre = pre.slice(0, Math.max(pre.lastIndexOf(' '), 0)); });
      var anc = colAnchor(mob);
      if (!anc) return;
      var b = $('.kx-col'); if (b) b.remove();
      b = el('div', 'kx-col' + (mob ? ' kx-col-m' : '')); b._url = url; b._list = list;
      var lim = mob ? 0 : 14, q = function (t) { return t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
      b.innerHTML = '<div class="kx-col-h">' + CL.t + ': <span></span></div><div class="kx-col-l">' +
        list.map(function (x, i) {
          var nm = (pre ? x.t.slice(pre.length) : x.t).trim() || x.t;
          return '<a href="' + q(x.h) + '" title="' + q(nm) + '" data-n="' + q(nm) + '"' + (lim && i >= lim ? ' class="kx-col-x"' : '') + '><img src="' + q(x.i) + '" alt="' + q(nm) + '" loading="lazy"></a>';
        }).join('') + '</div>' +
        (lim && list.length > lim ? '<button type="button" class="kx-col-more">' + CL.more + ' (' + list.length + ')</button>' : '');
      anc.before(b);
      var mb = $('.kx-col-more', b);
      if (mb) mb.addEventListener('click', function () { var o = b.classList.toggle('open'); mb.textContent = o ? CL.less : CL.more + ' (' + list.length + ')'; });
      colMark(b);
    });
  }
  function colMark(b) {
    var cur = curOf(b._list || [], b._cur); b._cur = cur ? cur.h : null;
    var hit = null;
    $$('.kx-col-l a', b).forEach(function (a) { var on = !!cur && a.getAttribute('href') === cur.h; if (a.classList.contains('on') !== on) a.classList.toggle('on', on); if (on) hit = a; });
    var nm = colorName() || (hit ? hit.getAttribute('data-n') : '');
    setHTML($('.kx-col-h span', b), nm.replace(/</g, '&lt;'));
  }

  /* ---------- v12: картки в каталозі (телефон — розміри в рядок + «Купити · N»; ПК — див. pcCards) ---------- */
  var CT = RU ? { pick: 'Выберите размер', buy: 'Купить' } : { pick: 'Оберіть розмір', buy: 'Купити' };
  function cardOf(el) { return el.closest('.j-catalog-card, .catalogCard, .catalog-card'); }
  function cardSizes(card) { return $$('.modification__button', card); }
  function sizeEnd(body) {
    var l = $('.modification__list', body); if (!l) return;
    var end = l.scrollLeft + l.clientWidth >= l.scrollWidth - 4;
    if (body.classList.contains('kx-end') !== end) body.classList.toggle('kx-end', end);
  }
  function mCards() {
    $$('.catalog-card__modifications .modification__body').forEach(function (b) {
      var l = $('.modification__list', b); if (!l) return;
      if (!l._kxS) { l._kxS = 1; l.addEventListener('scroll', function () { sizeEnd(b); }, { passive: true }); }
      sizeEnd(b);
    });
    $$('.catalog-card .j-buy-button-add').forEach(function (btn) {
      var card = cardOf(btn), it = card && (card.closest('.j-catalog-card') || card);
      if (!it || !it._kxPick || /кошик|корзин/i.test(btn.textContent)) return;
      var act = $('.modification__button--active', card);
      var t = CT.buy + (act ? ' · ' + act.textContent.trim() : '');
      if (btn.textContent !== t) btn.textContent = t;
    });
  }
  // Вибір розміру в картці: запам'ятовуємо, що людина обрала сама (Хорошоп перемальовує картку).
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.modification__button');
    if (!b) return;
    var card = cardOf(b); if (!card || card.closest('#kx-sh')) return;
    var it = card.closest('.j-catalog-card') || card; it._kxPick = 1;
    var need = $('.kx-need', it); if (need) need.classList.remove('kx-need');
    var t = $('.kx-need-t', it); if (t) t.remove();
  }, true);
  // «Купити» без обраного розміру — не кладемо в кошик перший розмір, а просимо обрати.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.kx-buy, .catalog-card .j-buy-button-add');
    if (!btn) return;
    var card = cardOf(btn); if (!card) return;
    var it = card.closest('.j-catalog-card') || card;
    if (it._kxPick || cardSizes(card).length < 2) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var m = $('.catalog-card__modifications, .catalogCard-extra .modification', card) || card;
    m.classList.remove('kx-need'); void m.offsetWidth; m.classList.add('kx-need');
    if (!$('.kx-need-t', m)) { var t = el('div', 'kx-need-t', CT.pick); m.insertBefore(t, m.firstChild); }
  }, true);
  // ПК: панель розмірів стоїть на фото — потрібні висота фото й блоку під ним.
  document.addEventListener('mouseover', function (e) {
    var b = e.target.closest && e.target.closest('.catalogCard-box'); if (!b) return;
    var v = $('.catalogCard-view', b); if (!v) return;
    var br = b.getBoundingClientRect(), vr = v.getBoundingClientRect();
    var i = Math.round(br.bottom - vr.bottom) + 'px', m = Math.round(br.height) + 'px';
    if (b.style.getPropertyValue('--kxi') !== i) b.style.setProperty('--kxi', i);
    if (b.style.getPropertyValue('--kxm') !== m) b.style.setProperty('--kxm', m);
  }, { passive: true });
  function addCart(id, btn) {
    var B = window.BuyButton, jq = window.jQuery, s = { type: 'product', quantity: 1, id: String(id) };
    try { if (B && B.trigger && B.trigger('onBeforeAdd', s, [], jq ? jq(btn) : btn) === false) return; } catch (e) {}
    window.AjaxCart.openCartOnAdd = true;
    window.AjaxCart.getInstance().appendProduct(s, []);
    try { B && B.trigger && B.trigger('onAfterAdd', s, []); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.kx-buy'); if (!b) return;
    e.preventDefault();
    var box = b.closest('.catalogCard-box[data-id]'); if (box && window.AjaxCart) addCart(box.getAttribute('data-id'), b);
  });
  function pcCards() {
    $$('.catalogCard-extra > form').forEach(function (f) {
      var x = f.parentNode, card = cardOf(x); if (!card) return;
      var it = card.closest('.j-catalog-card') || card;
      var b = $('.kx-buy', x);
      if (!b) { b = el('button', 'kx-buy'); b.type = 'button'; x.appendChild(b); }
      var n = cardSizes(x).length, act = $('.modification__button--active', x), picked = it._kxPick || n < 2;
      if (it.classList.contains('kx-picked') !== !!it._kxPick) it.classList.toggle('kx-picked', !!it._kxPick);
      var t = picked ? CT.buy + (act && n > 1 ? ' · ' + act.textContent.trim() : '') : CT.pick;
      if (b.textContent !== t) b.textContent = t;
    });
  }

  /* ---------- запуск ---------- */
  var busy = false;
  function run() {
    if (busy) return; busy = true;
    try { css(); } catch (e) {}
    [pcCheckout, mCheckout, pcCart, mCart, pcProduct, mProduct, stickyBar, mCards, pcCards].forEach(function (f) { try { f(); } catch (e) { if (window.console) console.warn('[sk-checkout]', f.name, e); } });
    setTimeout(function () { busy = false; }, 0);
  }
  var tm, firstAt = 0;
  function start() {
    run();
    // Чекаємо 120 мс тиші, але не довше 400 мс від першої зміни (на сторінці бувають постійні дрібні зміни).
    new MutationObserver(function () {
      if (busy) return;
      var now = Date.now(); if (!tm) firstAt = now;
      clearTimeout(tm);
      tm = setTimeout(function () { tm = null; run(); }, now - firstAt > 400 ? 0 : 120);
    })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    document.addEventListener('change', function (e) { if (e.target && e.target.name == 'Payment[payment_type]') setTimeout(run, 50); });
  }
  if (document.readyState == 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
