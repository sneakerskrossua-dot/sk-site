/* Sneakers Kross — кошик, оформлення замовлення й картка товару (v30, 21.12.2026)
   v30: плитки брендів/моделей — фото моделей на всю плитку; пункт без картинки в адмінці автоматично отримує фото першого товару з розділу (кеш 7 днів; картинка з адмінки має пріоритет); ПК — плитки як на телефоні (сірий квадрат + назва під ним); графік на ПК (RU) — без порожніх рядків.
   v29: графік у російській версії («Будние») — статус «Сейчас работаем» рахувався неправильно.
   v28: шапка — телефон: нові іконки (логотип по центру), шторка «Зв'язатися з нами» як блок у меню + живий статус графіка; ПК: верхній рядок, номер з Telegram/Viber і карткою контактів, графік зі статусом, чорна кнопка кошика, сіре поле пошуку. Кнопки брендів/моделей угорі каталогу: телефон — стрічка плиток + «Усі», ПК — плитки 8 у ряд, 2 ряди + «Показати всі». Телефон: вибрані фільтри над товарами — один рядок чорних плашок + «Скинути все».
   v27: фільтри в каталозі (телефон і ПК) у стилі сайту — порядок блоків як в адмінці Хорошопу; Розмір — сітка кнопок, Колір — кружечки, Стать — перемикач, решта — «таблетки» (телефон) / галочки (ПК), довгі списки — 8 найпопулярніших + «Показати всі»; на телефоні при відкритті фільтра розгорнуті перші 3 блоки, біля згорнутих — що вибрано; ПК — вибрані фільтри чорними плашками, сортування перемикачем.
   v26: меню на телефоні — з вибраною статтю «Кросівки та кеди» відкривають панель «Чоловіче/Жіноче взуття» з брендами (а не одразу товари); у підменю зимового й літнього взуття бренди й «Дивитись усі» ведуть з фільтром «Стать».
   v25: меню на телефоні — перемикач Чоловіче/Жіноче має 3 стани: за замовчуванням нічого не вибрано (усі товари), повторне натискання знімає вибір; з вибраною статтю плитки ведуть у «Чоловіче/Жіноче взуття» або зимове/літо з фільтром «Стать», міняються фото й з'являється мітка «Для чоловіків/жінок»; бренди без статі — фільтр бренду в «Кросівки та кеди».
   v23: пошук розуміє бренди, моделі й кольори кирилицею (джордан → jordan, найк аір макс → nike air max, угги → ugg, чорні → black…).
   v22: таблиця розмірів на телефоні вміщається повністю (36–45 без гортання) — шаблон телефону загортав її у свій блок з від'ємними відступами.
   v21: підсвітка вибраного розміру в таблиці — чорна (у v20 правило «без смуг» її перебивало).
   v20: сторінка розмірів — рамка «CM» на бірці поверх фото, підсвітка розміру в таблиці не перебивається смугами сайту, таблиця на телефоні компактніша й сама гортається до розміру.
   v19: сторінка «Як підібрати розмір» — вигляд і калькулятор для нової розмітки .kxs (без неї нічого не змінюється); старий калькулятор ховається.
   v18: також велика кнопка «В кошику» на сторінці товару (ПК) — така сама, як «Купити».
   v18: «Купити» без вибраного розміру більше не кладе в кошик товар без розміру (каталог ПК/телефон і сторінка товару) — просимо обрати розмір.
   v18: перемикач кольорів не зникає, якщо поточного кольору немає в списку моделі (телефон читав лише 1 сторінку, старий кеш, інша стать) — дочитуємо список і додаємо товар самі.
   v17: те саме мерехтіння на телефоні — копія плашки більше не сперечається з блоком 2 за місце перед кнопкою.
   v16: виправлено мерехтіння плашки «Передоплата» в кошику (ПК і телефон) — оригінал блоку 2 ховається, показуємо копію.
   v15: моделі Adidas (кілька пунктів з фото) знову показуються сіткою моделей, а не як «бренди».
   v14: підменю на телефоні на всіх рівнях — кнопка «Дивитись усі товари», бренди плитками з логотипами з адмінки (без логотипа — «Інші бренди»), моделі сіткою по 2, «Чоловіче/Жіноче» великими плитками з фото; на сторінці «Дякуємо» прибрано час.
   v13: телефон — нове меню (логотип, пошук, Чоловіче/Жіноче, плитки категорій з фото, популярні бренди, допомога, блок «Зв'язатися з нами»); новий вигляд кошика (квадратне фото, знижка %, «Разом», дата відправки, переваги); ПК-кошик заокруглений; нова сторінка «Дякуємо» (/checkout/complete/) на телефоні й ПК — кроки, «зв'яжемося після 10:00», якщо після 20:00.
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
    '.kx-v3row .j-buy-button-add,.kx-v3row .j-buy-button-remove{width:100%!important;height:56px!important;border:0!important;border-radius:12px!important;background:#0B0B0B!important;color:#fff!important;font:600 17px Inter,sans-serif!important;box-shadow:none!important;transition:background .15s}',
    '.kx-v3row .j-buy-button-add:hover,.kx-v3row .j-buy-button-remove:hover{background:#2A2A2A!important}',
    '.kx-v3row .j-buy-button-add .btn-content,.kx-v3row .j-buy-button-remove .btn-content{font:inherit!important;color:inherit!important}',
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
    '.kx-buy:hover{background:#2B2B2B}',
    /* --- v13: кошик на телефоні — новий вигляд --- */
    '.kx-mcart .cart__content{padding-top:4px}',
    '.kx-mcart .cart__item{background:#fff!important;border:1px solid #ECECEC;border-radius:16px;padding:10px!important;margin:0 0 10px!important}',
    '.kx-mcart .cart-item{align-items:stretch}',
    '.kx-mcart .cart-item__image{flex:0 0 100px!important;width:100px!important;height:100px;border-radius:12px;background:#F4F4F4;overflow:hidden;display:flex;align-items:center;justify-content:center;margin-right:12px}',
    '.kx-mcart .cart-item__image .image,.kx-mcart .cart-item__image .image__box,.kx-mcart .cart-item__image a{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:0!important;background:none!important}',
    '.kx-mcart .cart-item__img{width:100%!important;height:100%!important;max-width:none!important;object-fit:contain!important;mix-blend-mode:multiply;position:static!important}',
    '.kx-mcart .cart-item__content{display:flex;flex-direction:column;min-width:0;flex:1}',
    '.kx-mcart .cart-item__link{font:600 13.5px/1.3 Inter,sans-serif!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.kx-mcart .cart-item__title{display:block}',
    '.kx-mcart .kx-chip{background:#F2F2F2!important;border-radius:6px;font-size:11px!important;padding:4px 7px!important;margin:6px 5px 0 0}',
    '.kx-mcart .kx-chip.kx-off{background:#FDECE8!important;color:#D6452B}',
    '.kx-mcart .cart-item__price-container{display:flex;align-items:baseline;gap:6px;margin-top:4px}',
    '.kx-mcart .cart-item__price{font:700 16px Inter,sans-serif!important;color:#0B0B0B}',
    '.kx-mcart .cart-item__price--old{font:400 12px Inter,sans-serif!important;color:#A0A0A0!important}',
    '.kx-mcart .cart-item__buttons{display:flex;align-items:center;justify-content:space-between;margin-top:auto!important;padding-top:8px}',
    '.kx-mcart .counter__box{height:32px;border-radius:16px!important;background:#F2F2F2;border:0!important;overflow:hidden}',
    '.kx-mcart .counter__btn{width:34px!important;height:32px!important;border:0!important;background:none!important}',
    '.kx-mcart .counter__input{background:none!important;border:0!important;font:600 14px Inter,sans-serif!important;width:22px!important;height:32px!important;text-align:center}',
    '.kx-mcart .j-remove-p{border:0!important;background:none!important;width:32px;height:32px;opacity:.45}',
    '.kx-mcart .kx-mship{display:flex;align-items:center;gap:8px;border-radius:12px;background:#EEF7F0;color:#1E6B34;font:500 12.5px Inter,sans-serif;padding:9px 12px;margin:0 0 12px}',
    '.kx-mcart .kx-mship:before{content:"";width:7px;height:7px;border-radius:50%;background:#2E9D4A;flex:0 0 7px}',
    '.kx-mcart .cart__box{border:0!important;padding:0!important;margin:2px 0 10px!important}',
    '.kx-mcart .j-coupon-add{justify-content:flex-start!important;padding:0!important;height:auto!important;font:600 13px Inter,sans-serif!important;color:#0B0B0B}',
    '.kx-mcart .kx-rows{background:#F6F6F4;border-radius:16px;padding:12px 14px;margin:0 0 10px!important;gap:6px;font-size:13.5px}',
    '.kx-mcart .kx-row.kx-big{border-color:#E5E5E2;padding-top:10px;margin-top:4px;font-size:14px}',
    '.kx-mcart .kx-row.kx-big b{font-size:18px}',
    '.kx-mcart .pp-pre{border-radius:12px!important;background:#FFF6E5!important;color:#7A5200!important;border:0!important;margin:0 0 10px!important}',
    '.kx-mcart .kx-mtr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 8px}',
    '.kx-mcart .kx-mtr div{border:1px solid #EFEFEF;border-radius:12px;padding:9px 4px;text-align:center;font:600 11px/1.3 Inter,sans-serif;color:#333}',
    '.kx-mcart .kx-mtr i{display:block;font-style:normal;font-size:16px;margin-bottom:3px}',
    '.kx-mcart .cart__order{padding:10px 0 4px!important;box-shadow:0 -8px 16px -10px rgba(0,0,0,.12)}',
    '.kx-mcart .cart__order .btn{border-radius:14px!important;height:54px!important;font:600 15px Inter,sans-serif!important}',
    '.kx-mcart .cart__order .btn span{white-space:nowrap}',
    '.kx-mcart .cart__order .btn span:last-child{font:700 14px Unbounded,Inter,sans-serif}',
    '.kx-mcart .cart__close .btn{border:0!important;background:none!important;color:#6B6B6B!important;font:600 13px Inter,sans-serif!important;height:36px!important}',
    '.kx-mcart .cart__related-goods .heading{font:700 16px Unbounded,Inter,sans-serif!important}',
    '.kx-mcart .catalog-card--small .catalog-card__image{border-radius:12px;overflow:hidden;background:#F4F4F4}',
    '.kx-mcart .catalog-card--small .catalog-card__order .btn{border-radius:9px!important;background:#0B0B0B!important;color:#fff!important;border-color:#0B0B0B!important}',
    /* --- v13: меню на телефоні --- */
    '#start.kx-mmon .mm-viewport>.menu__section{display:none!important}',
    '#start.kx-mmon .mm-navbar .mm-title-text{display:none}',
    '#start.kx-mmon .mm-navbar{display:flex!important;align-items:center;justify-content:space-between;padding:0 16px!important;border:0!important;background:#fff}',
    '#start.kx-mmon .mm-navbar .menu__close{order:3;position:static!important}',
    '#start.kx-mmon .mm-navbar .menu__close .btn{width:38px;height:38px;border-radius:50%;background:#F2F2F2}',
    '#start.kx-mmon .mm-navbar .mm-title{order:1;flex:1;text-align:left!important;padding:0!important;margin:0!important;position:static!important}',
    '.kx-logo{font:700 13.5px Unbounded,Inter,sans-serif;letter-spacing:.01em;white-space:nowrap;color:#0B0B0B}',
    '.kx-logo span{color:#9A9A9A;font-weight:600}',
    '.kx-mlog{order:2;width:38px;height:38px;border-radius:50%;background:#F2F2F2;display:flex;align-items:center;justify-content:center;margin-right:8px}',
    '.kx-mlog svg,.kx-mm svg.kx-s{width:18px;height:18px;fill:none;stroke:#0B0B0B;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.kx-mm{padding:4px 0 24px;font-family:Inter,sans-serif;color:#0B0B0B}',
    '.kx-mm a{color:#0B0B0B;text-decoration:none}',
    '.kx-mm-srch{margin:4px 16px 12px;height:44px;border-radius:12px;background:#F2F2F2;display:flex;align-items:center;gap:10px;padding:0 14px;color:#8A8A8A;font-size:14px}',
    '.kx-mm-srch svg{width:18px;height:18px;fill:none;stroke:#8A8A8A;stroke-width:2}',
    '.kx-mm-seg{display:flex;margin:0 16px 12px;background:#F2F2F2;border-radius:12px;padding:4px}',
    '.kx-mm-seg button{flex:1;height:36px;border:0;border-radius:9px;background:none;font:600 14px Inter,sans-serif;color:#6B6B6B}',
    '.kx-mm-seg button.on{background:#fff;color:#0B0B0B;box-shadow:0 1px 3px rgba(0,0,0,.1)}',
    '.kx-mm-cat{margin:0 16px 8px;height:84px;border-radius:16px;background:#F4F4F4;display:flex;align-items:center;position:relative;overflow:hidden}',
    '.kx-mm-cat .t{padding-left:16px;flex:1;min-width:0}',
    '.kx-mm-cat .t b{display:block;font:600 15px Unbounded,Inter,sans-serif;letter-spacing:-.01em}',
    '.kx-mm-cat .t span{display:block;font-size:12px;color:#7A7A7A;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.kx-mm-cat .t .kx-mm-tg{display:inline-block;margin-top:5px;font:600 11px Inter,sans-serif;color:#fff;background:#0B0B0B;border-radius:6px;padding:2px 7px}',
    '.kx-mm-cat .im{width:112px;height:84px;margin-right:22px;background:#F4F4F4;isolation:isolate;display:flex;align-items:center;justify-content:center;border-radius:12px;overflow:hidden}',
    '.kx-mm-cat img{width:112px!important;height:84px!important;max-width:none!important;object-fit:contain;mix-blend-mode:multiply}',
    '.kx-mm-cat:after{content:"›";position:absolute;right:10px;top:50%;margin-top:-10px;font:600 16px Inter;color:#B0B0B0}',
    '.kx-mm-h{font:600 12px Inter,sans-serif;color:#8A8A8A;text-transform:uppercase;letter-spacing:.08em;margin:18px 16px 8px}',
    '.kx-mm-br{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 16px}',
    '.kx-mm-br a{height:46px;border-radius:12px;background:#F4F4F4;display:flex;align-items:center;justify-content:center;font:700 13px Inter,sans-serif;text-align:center;padding:0 4px;line-height:1.15}',
    '.kx-mm-br a.kx-all{background:#0B0B0B;color:#fff}',
    '.kx-mm-hl{margin:0 16px;display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.kx-mm-hl a{border-radius:12px;border:1px solid #EBEBEB;padding:10px 12px;font:600 13px/1.25 Inter,sans-serif;display:flex;align-items:center;gap:8px}',
    '.kx-mm-hl i{font-style:normal;width:26px;height:26px;border-radius:8px;background:#F2F2F2;display:flex;align-items:center;justify-content:center;font-size:13px;flex:0 0 26px}',
    '.kx-mm-cb{margin:0 16px;border-radius:16px;background:#F6F6F4;padding:12px}',
    '.kx-mm-call{display:flex;align-items:center;gap:12px;background:#0B0B0B;border-radius:14px;padding:12px 14px}',
    '.kx-mm a.kx-mm-call{color:#fff}',
    '.kx-mm-call .ci{width:40px;height:40px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex:0 0 40px}',
    '.kx-mm-call .ci svg{width:19px;height:19px;fill:#0B0B0B}',
    '.kx-mm-call b{display:block;font:600 16px Unbounded,Inter,sans-serif;letter-spacing:-.01em}',
    '.kx-mm-call small{display:block;font-size:12px;color:#BDBDBD;margin-top:3px;line-height:1.3}',
    '.kx-mm-msg{font-size:12.5px;color:#6B6B6B;margin:12px 2px 8px}',
    '.kx-mm-mr{display:flex;gap:8px}',
    '.kx-mm-mr a{flex:1;height:44px;border-radius:12px;background:#fff;border:1px solid #E6E6E6;display:flex;align-items:center;justify-content:center;gap:8px;font:600 14px Inter,sans-serif}',
    '.kx-mm-dot{width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center}',
    '.kx-mm-dot svg{width:12px;height:12px;stroke:#fff!important;color:#fff}',
    '.kx-mm-hrs{display:flex;flex-direction:column;gap:4px;margin:12px 2px 2px;font-size:12px;color:#6B6B6B}',
    '.kx-mm-hrs i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#2E9D4A;margin-right:6px;vertical-align:1px}',
    '.kx-mm-hrs b{color:#0B0B0B;font-weight:600}',
    '.kx-mm-ft{display:flex;justify-content:space-between;margin:14px 16px 0;font-size:12px;color:#9A9A9A}',
    '.kx-mm-ft a{color:#9A9A9A}',
    /* підменю — легке оновлення */
    '#menu.kx-mmon .mm-panel:not(#start) .main-nav__item{border-bottom:1px solid #F0F0F0}',
    '#menu.kx-mmon .mm-panel:not(#start) .main-nav__link{font:500 15px Inter,sans-serif!important}',
    '#menu.kx-mmon .mm-panel:not(#start) .mm-navbar .mm-title{font:600 16px Unbounded,Inter,sans-serif!important;text-transform:none}',
    /* --- v13: сторінка «Дякуємо» (/checkout/complete/) --- */
    '.kx-okp{display:flex!important;flex-direction:column}',
    '.kx-okp>.checkout-success{order:1}.kx-okp>.kx-steps{order:2}.kx-okp>.order-details{order:3}.kx-okp>.invoice{order:4}.kx-okp>.kx-okc{order:5}.kx-okp>a.btn{order:6}',
    '.kx-okp .checkout-success__head,.kx-okp .checkout-success__body{display:none!important}',
    '.kx-okh{text-align:center;padding:24px 4px 6px;font-family:Inter,sans-serif}',
    '.kx-okh i{width:64px;height:64px;border-radius:50%;background:#2E9D4A;margin:0 auto 14px;display:flex;align-items:center;justify-content:center}',
    '.kx-okh i svg{width:30px;height:30px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}',
    '.kx-okh>b{display:block;font:700 22px/1.25 Unbounded,Inter,sans-serif!important;color:#0B0B0B}',
    '.kx-okh p{margin:10px auto 0;max-width:480px;font-size:14px;line-height:1.5;color:#555}',
    '.kx-okh .kx-onum{display:inline-block;margin-top:12px;padding:7px 14px;border-radius:10px;background:#F2F2F2;font:600 13px Inter,sans-serif;color:#0B0B0B}',
    '.kx-okh .kx-onum b{display:inline;font:700 14px Unbounded,Inter,sans-serif!important}',
    '.kx-steps{margin:18px 0 0;border-radius:16px;border:1px solid #ECECEC;padding:14px;font-family:Inter,sans-serif}',
    '.kx-st{display:flex;gap:12px;position:relative;padding-bottom:14px}',
    '.kx-st:last-child{padding-bottom:0}',
    '.kx-st:not(:last-child):before{content:"";position:absolute;left:13px;top:28px;bottom:2px;width:2px;background:#EAEAEA}',
    '.kx-st>i{width:28px;height:28px;border-radius:50%;background:#F2F2F2;font:700 12px/28px Inter,sans-serif;text-align:center;font-style:normal;flex:0 0 28px;color:#0B0B0B}',
    '.kx-st.on>i{background:#0B0B0B;color:#fff}',
    '.kx-st b{display:block;font:600 14px Inter,sans-serif;color:#0B0B0B}',
    '.kx-st span{display:block;font-size:12.5px;color:#777;margin-top:2px;line-height:1.4}',
    '.kx-okp .order-details{margin:12px 0 0!important;border:0!important;border-radius:16px!important;background:#F6F6F4!important;padding:12px!important;overflow:hidden}',
    '.kx-okp .order-details__header{font:700 15px Unbounded,Inter,sans-serif!important;text-align:left!important;justify-content:flex-start!important;padding:2px 2px 10px!important;border:0!important;background:none!important}',
    '.kx-okp .order-details__body,.kx-okp .order-details__list,.kx-okp .order-details__block{padding:0!important;border:0!important;background:none!important}',
    '.kx-okp .order-details__block{margin:0 0 8px!important}',
    '.kx-okp .order-details .cart-item{display:flex;align-items:center;gap:10px;background:#fff;border-radius:12px;padding:8px!important}',
    '.kx-okp .order-details .cart-item__image{flex:0 0 64px;width:64px;height:64px;border-radius:10px;background:#F4F4F4;overflow:hidden;display:flex;align-items:center;justify-content:center;margin:0!important}',
    '.kx-okp .order-details .cart-item__img{width:64px!important;height:64px!important;object-fit:contain;mix-blend-mode:multiply}',
    '.kx-okp .order-details .cart-item__content{flex:1;min-width:0;padding:0!important}',
    '.kx-okp .order-details .cart-item__link{font:600 13px/1.3 Inter,sans-serif!important;color:#0B0B0B!important}',
    '.kx-okp .order-details .kx-chip,.kx-okpc .order-i-title .kx-chip{display:table;background:#F2F2F2;border-radius:6px;font-size:11px;padding:3px 7px;margin:5px 0 0}',
    '.kx-okp .order-details .cart-item__price-block{display:flex;justify-content:space-between;align-items:baseline;margin-top:4px}',
    '.kx-okp .order-details .cart-item__price{font-size:12px!important;color:#777!important}',
    '.kx-okp .order-details .cart-item__cost{font:700 14px Inter,sans-serif!important}',
    '.kx-okp .order-details__cost{padding:4px 2px 0!important;border:0!important;margin:0!important}',
    '.kx-okp .order-details__cost-item{display:flex;justify-content:space-between;font-size:13px!important;color:#555;padding:4px 0!important;border:0!important}',
    '.kx-okp .order-details__total{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #E5E5E2!important;margin-top:6px!important;padding:10px 2px 2px!important;font:700 18px Unbounded,Inter,sans-serif!important;text-align:right}',
    '.kx-okp .order-details__total:before{content:"' + (RU ? 'Итого' : 'Разом') + '";font:600 14px Inter,sans-serif;color:#0B0B0B}',
    '.kx-okp .invoice{margin:12px 0 0!important;border-radius:16px;border:1px solid #ECECEC;padding:8px 14px!important}',
    '.kx-okp .invoice__table{width:100%;border-collapse:collapse}',
    '.kx-okp .invoice__item td{padding:7px 0!important;border:0!important;font-size:13px!important;vertical-align:top}',
    '.kx-okp .invoice__item+.invoice__item td{border-top:1px solid #F2F2F2!important}',
    '.kx-okp .invoice__name{color:#8A8A8A!important;width:38%;padding-right:10px!important}',
    '.kx-okp .invoice__value{color:#0B0B0B;font-weight:600;text-align:right}',
    '.kx-okp .invoice__item.kx-hide{display:none}',
    '.kx-okc{margin:12px 0 0;border-radius:16px;background:#F6F6F4;padding:12px;font-family:Inter,sans-serif}',
    '.kx-okc .m{font-size:13px;color:#555;margin:0 2px 8px}',
    '.kx-okc .r{display:flex;gap:8px}',
    '.kx-okc .r a{flex:1;height:44px;border-radius:12px;background:#fff;border:1px solid #E6E6E6;display:flex;align-items:center;justify-content:center;gap:8px;font:600 14px Inter,sans-serif;color:#0B0B0B;text-decoration:none}',
    '.kx-okc .kx-mm-dot{width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff}',
    '.kx-okc .kx-mm-dot svg{width:12px;height:12px}',
    '.kx-okc .p{margin:10px 2px 0;font-size:12.5px;color:#777;text-align:center}',
    '.kx-okc .p a{color:#0B0B0B;font-weight:600;text-decoration:none}',
    '.kx-okp>a.btn{margin:14px 0 24px!important;height:52px!important;border-radius:14px!important;background:#0B0B0B!important;border-color:#0B0B0B!important;color:#fff!important;font:600 15px Inter,sans-serif!important;display:flex!important;align-items:center;justify-content:center}',
    '.kx-okp>a.btn .btn__icon{display:none}',
    /* ПК */
    '.kx-okpcs>.main-h,.kx-okpc>.h2,.kx-okpc>.checkout-complete-info{display:none!important}',
    '.kx-okpcs .checkout-main,.kx-okpcs .checkout-body{float:none!important;width:auto!important;max-width:none!important;margin:0!important}',
    '.kx-okpc{display:flex!important;flex-direction:column;max-width:720px;margin:0 auto 40px!important;font-family:Inter,sans-serif}',
    '.kx-okpc>.kx-okh{order:1}.kx-okpc>.kx-steps{order:2}.kx-okpc>.order{order:3}.kx-okpc>#order-customer-data{order:4}.kx-okpc>.kx-okc{order:5}.kx-okpc>.kx-okgo{order:6}',
    '.kx-okpc .kx-okh>b{font-size:28px!important}',
    '.kx-okpc>.order{margin:12px 0 0!important;border:0!important;border-radius:16px;background:#F6F6F4;padding:14px 16px!important}',
    '.kx-okpc .order-header{font:700 16px Unbounded,Inter,sans-serif!important;text-align:left!important;padding:0 0 10px!important;border:0!important;background:none!important}',
    '.kx-okpc .order-list{margin:0!important;padding:0!important;border:0!important}',
    '.kx-okpc .order-i{display:flex!important;align-items:center;gap:12px;background:#fff;border-radius:12px;padding:10px!important;margin:0 0 8px!important;border:0!important}',
    '.kx-okpc .order-i-image{flex:0 0 72px;width:72px;height:72px;border-radius:10px;background:#F4F4F4;overflow:hidden;display:flex;align-items:center;justify-content:center;float:none!important;margin:0!important}',
    '.kx-okpc .order-i-image img{width:72px;height:72px;object-fit:contain;mix-blend-mode:multiply}',
    '.kx-okpc .order-i-content{flex:1;float:none!important;margin:0!important;padding:0!important;width:auto!important}',
    '.kx-okpc .order-i-title a{font:600 14px/1.3 Inter,sans-serif;color:#0B0B0B}',
    '.kx-okpc .order-i-values{display:flex;justify-content:space-between;align-items:baseline;margin-top:4px}',
    '.kx-okpc .order-i-price{font-size:12.5px;color:#777}',
    '.kx-okpc .order-i-cost{font:700 15px Inter,sans-serif}',
    '.kx-okpc .order-details,.kx-okpc .order-details-i{display:flex;justify-content:space-between;font-size:13.5px;color:#555;border:0!important;padding:4px 2px!important;margin:0!important;width:100%}',
    '.kx-okpc .order-summary{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #E5E5E2!important;margin-top:6px!important;padding:10px 2px 0!important}',
    '.kx-okpc .order-summary-h{font:600 15px Inter,sans-serif;flex:1;width:auto!important;float:none!important}','.kx-okpc .order-summary-b{margin-left:auto;text-align:right;width:auto!important;float:none!important}',
    '.kx-okpc .order-summary-b{font:700 20px Unbounded,Inter,sans-serif}',
    '.kx-okpc #order-customer-data{display:grid;grid-template-columns:200px 1fr;margin:12px 0 0!important;border-radius:16px;border:1px solid #ECECEC;padding:8px 16px!important}',
    '.kx-okpc #order-customer-data dt,.kx-okpc #order-customer-data dd{margin:0!important;padding:8px 0!important;font-size:14px;border-top:1px solid #F2F2F2;float:none!important;width:auto!important}',
    '.kx-okpc #order-customer-data dt{color:#8A8A8A}',
    '.kx-okpc #order-customer-data dd{color:#0B0B0B;font-weight:600;text-align:right}',
    '.kx-okpc #order-customer-data dt:first-of-type,.kx-okpc #order-customer-data dd:first-of-type{border-top:0}',
    '.kx-okpc .kx-okc .r{max-width:420px;margin:0 auto}',
    '.kx-okgo{display:flex;align-items:center;justify-content:center;height:52px;margin:14px 0 0;border-radius:14px;background:#0B0B0B;color:#fff!important;font:600 15px Inter,sans-serif;text-decoration:none!important}',
    '.kx-okgo:hover{background:#2B2B2B}',
    /* --- v13: кошик на ПК — заокруглення як на сайті --- */
    '#cart.popup .popup-block{border-radius:20px!important;overflow:hidden}',
    '.kx-cart .cart-image{border-radius:12px;overflow:hidden;background:#F4F4F4}',
    '.kx-cart .cart-image img{mix-blend-mode:multiply;object-fit:contain}',
    '.kx-cart .kx-chip{border-radius:6px}',
    '.kx-cart .counter__container{border-radius:20px!important;overflow:hidden;background:#F2F2F2}',
    '.kx-cart .counter-btn,.kx-cart .counter-field{border:0!important;background:none!important}',
    '.kx-cart .cart-discount-coupon input,.kx-cart .cart-discount-coupon .btn{border-radius:10px!important}',
    '.kx-cart .cart-btnOrder .btn,.kx-cart .cart-btnOrder a{border-radius:12px!important}',
    '.kx-cart .cart-btnBack .btn{border-radius:12px!important}',
    '.kx-cart .pp-pre,.kx-cart .kx-eco{border-radius:10px!important}',
    '.kx-cart .productsSlider-image{border-radius:12px;overflow:hidden;background:#F4F4F4}',
    '.kx-cart .productsSlider-img{mix-blend-mode:multiply}',
    '.kx-cart .productsSlider-order .btn,.kx-cart .productsSlider-order a,.kx-cart .productsSlider-order button{border-radius:9px!important}',
    '.kx-cart .slideCarousel-nav-btn{border-radius:50%!important}',
    '.kx-cart .cart-items,.kx-cart table{border-collapse:separate!important;border-spacing:0!important}',
    '.kx-cart .cart-footer,.kx-cart .cart-discount{border-radius:14px!important}',
    /* --- v14: підменю на телефоні (усі рівні) --- */
    '#menu .mm-panel.kx-spon>.mm-navbar{display:flex!important;align-items:center;gap:10px;padding:0 16px!important;border:0!important;background:#fff}',
    '#menu .mm-panel.kx-spon>.mm-navbar .mm-prev{position:static!important;flex:0 0 38px;width:38px!important;height:38px!important;border-radius:50%;background:#F2F2F2;display:flex!important;align-items:center;justify-content:center;padding:0!important;margin:0!important}',
    '#menu .mm-panel.kx-spon>.mm-navbar .mm-prev:before{position:static!important;margin:0 0 0 4px!important;transform:rotate(-45deg)!important;width:8px!important;height:8px!important;border-color:#0B0B0B!important}',
    '#menu .mm-panel.kx-spon>.mm-navbar .mm-title{position:static!important;display:block!important;flex:1;text-align:left!important;padding:0!important;margin:0!important;color:#0B0B0B!important}',
    '#menu .mm-panel.kx-spon>.mm-navbar .mm-title-text{font:700 17px Unbounded,Inter,sans-serif!important;letter-spacing:-.01em;text-transform:none!important}',
    '#menu .mm-panel.kx-spon>.mm-navbar .mm-title-icon{display:none!important}',
    '#menu .mm-panel.kx-spon .mm-viewport>.menu__section>ul.main-nav,#menu .mm-panel.kx-spon ul.main-nav.kx-hid{display:none!important}',
    '.kx-sp{padding:4px 0 24px;font-family:Inter,sans-serif;color:#0B0B0B}',
    '.kx-sp a{color:#0B0B0B;text-decoration:none}',
    '.kx-sp a.kx-sp-all{margin:0 16px 14px;height:48px;border-radius:12px;background:#0B0B0B;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font:600 14px Inter,sans-serif}',
    '.kx-sp-h{font:600 12px Inter,sans-serif;color:#8A8A8A;text-transform:uppercase;letter-spacing:.08em;margin:6px 16px 8px}',
    '.kx-sp-big{margin:0 16px 10px;height:120px;border-radius:16px;background:#F4F4F4;display:flex;align-items:center;overflow:hidden}',
    '.kx-sp-big .t{padding-left:18px;flex:1}',
    '.kx-sp-big .t b{display:block;font:700 18px Unbounded,Inter,sans-serif}',
    '.kx-sp-big .t span{display:block;font-size:12.5px;color:#777;margin-top:5px}',
    '.kx-sp-big .im{width:150px;height:110px;margin-right:14px;background:#F4F4F4;isolation:isolate;display:flex;align-items:center;justify-content:center}',
    '.kx-sp-big .im{border-radius:12px;overflow:hidden}',
    '.kx-sp-big img{width:150px!important;height:110px!important;max-width:none!important;object-fit:contain;mix-blend-mode:multiply}',
    '.kx-sp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 16px}',
    '.kx-sp-br{height:80px;border-radius:14px;background:#F4F4F4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;position:relative;padding:0 4px}',
    '.kx-sp-br .im{width:64px;height:30px;display:flex;align-items:center;justify-content:center;background:#F4F4F4;isolation:isolate}',
    '.kx-sp-br img{max-width:64px!important;max-height:30px!important;width:auto!important;height:auto!important;object-fit:contain;mix-blend-mode:multiply}',
    '.kx-sp-br>span:last-child{font:500 10.5px/1.15 Inter,sans-serif;color:#555;text-align:center}',
    '.kx-sp-br i,.kx-sp-md i{position:absolute;right:8px;top:6px;font-style:normal;color:#B0B0B0;font-size:13px}',
    '.kx-sp-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 16px}',
    '.kx-sp-chips a{height:36px;padding:0 14px;border-radius:18px;border:1px solid #E6E6E6;display:flex;align-items:center;font:600 13px Inter,sans-serif;background:#fff}',
    '.kx-sp-mods{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 16px}',
    '.kx-sp-md{min-height:48px;border-radius:12px;background:#F4F4F4;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 14px;font:600 14px/1.2 Inter,sans-serif;position:relative}',
    '.kx-sp-md span{color:#B0B0B0;font-weight:500}',
    '.kx-cart .pp-pre,.kx-mcart .pp-pre{display:none!important}',
    '.kx-pre{border-radius:10px;background:#FDECE8;color:#0B0B0B;font:500 12.5px/1.4 Inter,sans-serif;padding:9px 12px;margin:0 0 12px}',
    '.kx-pre b,.kx-pre strong{color:#D6452B}',
    '.kx-mcart .kx-pre{border-radius:12px;background:#FFF6E5;color:#7A5200;margin:0 0 10px}',
    '.product__section--modifications .kx-need-t,.product__block--modifications .kx-need-t{font-size:14px;margin:0 0 8px}'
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

  function preCopy(pre, before, root) {
    var k = $('.kx-pre', root);
    if (!pre || !pre.textContent.trim() || pre.style.display == 'none' || !before) { if (k) k.remove(); return; }
    if (!k) { k = el('div', 'kx-pre'); }
    var n = k.nextElementSibling; if (n === pre) n = pre.nextElementSibling; // оригінал блоку 2 може стояти між нами й кнопкою — це норма
    if (n !== before) before.before(k);
    setHTML(k, pre.innerHTML);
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
    // Плашку передоплати малює блок 2 в адмінці й сам ставить її на своє місце. Якщо її переносити — блоки
    // перетягують її туди-сюди безкінечно (мерехтіння). Тому ховаємо оригінал і показуємо свою копію.
    var pre = $('.pp-pre', p), btns = $('.cart-buttons', foot);
    preCopy(pre, btns, foot);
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
    preCopy($('.pp-pre', c), ord, c);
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
    var blk = $('.product-order__block--buy', row); if (!blk || !$('.j-buy-button-add, .j-buy-button-remove', blk)) return;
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
  function loadColors(url, cb, full) {
    var key = 'kx-col-' + url, now = Date.now();
    if (!full) try { var c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && now - c.at < 6 * 3600e3) return cb(c.list); } catch (e) {}
    if (colBusy[url]) return; colBusy[url] = 1;
    getCat(url).then(function (h) {
      // full — поточного кольору не знайшли у звичайному списку: дочитуємо до 6 сторінок (і на телефоні теж)
      var p1 = parseCards(h), more = p1.pages.slice(0, full ? 5 : isMob() ? 0 : 2);  // ПК — до 3 сторінок каталогу (≈60 кольорів), телефон — 1 (економимо трафік); кеш 6 год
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
    var draw = function (list, full) {
      var cur = curOf(list, null);
      if (!cur && !full) return loadColors(url, function (l) { draw(l, 1); }, 1);
      if (!cur && list.length) cur = selfCard();  // товару немає в списку моделі (інша стать / сортування) — додаємо його самі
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
    };
    loadColors(url, function (l) { draw(l); });
  }
  function selfCard() {
    var og = $('meta[property="og:image"]'), im = $('.product__gallery img, .gallery img, .product-photo img, .product img');
    var src = og ? og.getAttribute('content') : im ? (im.getAttribute('src') || im.getAttribute('data-src')) : '';
    var t = $('h1'); if (!src || !t) return null;
    return { h: location.pathname, i: src.replace(/^https?:\/\/[^/]+/, ''), t: t.textContent.replace(/\s+/g, ' ').trim() };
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
    var szs = cardSizes(card), act = $('.modification__button--active', card);
    // Дозволяємо лише коли розмір справді вибраний (є активна кнопка). У деяких товарів основна позиція
    // без розміру (напр. Moon Boot) — тоді навіть з одним розміром треба його натиснути, інакше замовлення без розміру.
    if (!szs.length || act && (it._kxPick || szs.length < 2)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var m = $('.catalog-card__modifications, .catalogCard-extra .modification', card) || card;
    m.classList.remove('kx-need'); void m.offsetWidth; m.classList.add('kx-need');
    if (!$('.kx-need-t', m)) { var t = el('div', 'kx-need-t', CT.pick); m.insertBefore(t, m.firstChild); }
  }, true);
  // Сторінка товару: «Купити», коли розмір не вибраний (основна позиція без розміру) — просимо обрати розмір.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.j-buy-button-add');
    if (!btn || cardOf(btn) || btn.closest('.cart__block, #cart, .cart')) return;
    var box = $('.product__section--modifications') || $('.product__block--modifications'); if (!box) return;
    var szs = $$('.modification__button', box); if (!szs.length || $('.modification__button--active', box)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var m = $('.modification', box) || box;
    m.classList.remove('kx-need'); void m.offsetWidth; m.classList.add('kx-need');
    if (!$('.kx-need-t', m)) m.insertBefore(el('div', 'kx-need-t', CT.pick), m.firstChild);
    var sh = $('#kx-sh'); if (sh && sh.classList.contains('kx-on')) return;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.product__section--modifications .modification__button, .product__block--modifications .modification__button');
    if (!b) return; var t = $('.kx-need-t', b.closest('.modification')); if (t) t.remove();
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
      var n = cardSizes(x).length, act = $('.modification__button--active', x), picked = (it._kxPick || n < 2) && (!!act || !n);
      if (it.classList.contains('kx-picked') !== !!it._kxPick) it.classList.toggle('kx-picked', !!it._kxPick);
      var t = picked ? CT.buy + (act && n > 1 ? ' · ' + act.textContent.trim() : '') : CT.pick;
      if (b.textContent !== t) b.textContent = t;
    });
  }

  /* ---------- v13: меню на телефоні ---------- */
  var MM = RU ? {
    srch: 'Модель, бренд или артикул', m: 'Мужское', w: 'Женское', br: 'Популярные бренды', all: 'Все', help: 'Помощь', ctc: 'Связаться с нами', tm: 'Для мужчин', tw: 'Для женщин',
    call: 'Позвоните менеджеру по дополнительным вопросам', msg: 'Или напишите нам в мессенджер — отвечаем там:', hrs: 'График работы', terms: 'Пользовательское соглашение'
  } : {
    srch: 'Модель, бренд або артикул', m: 'Чоловіче', w: 'Жіноче', br: 'Популярні бренди', all: 'Усі', help: 'Допомога', ctc: "Зв'язатися з нами", tm: 'Для чоловіків', tw: 'Для жінок',
    call: 'Зателефонуйте менеджеру з додаткових питань', msg: 'Або напишіть нам у месенджер — відповідаємо там:', hrs: 'Графік роботи', terms: 'Угода користувача'
  };
  // Фото для плиток категорій (товари з сайту). Немає фото — плитка без нього.
  var MM_IMG = {
    '/krosivky-ta-kedy/': '/content/images/17/160x160l80nn0/krosivky-new-balance-327-total-black-41738895707180.webp',
    '/zimnyaya-obuv/': '/content/images/30/160x160l80nn0/krosivky-ugg-classic-clear-mini-natural-black-premium-28243143321055.webp',
    '/vzuttia-na-lito/': '/content/images/42/160x160l80nn0/kaptsi-birkenstock-arizona-beige-89707478005557.webp'
  };
  var MM_BR = ['New Balance', 'Nike', 'Adidas', 'Asics', 'Salomon', 'Air Jordan', 'Puma', 'Vans', 'Converse', 'Reebok'];
  var MM_HL = [[/razmer/, '📏'], [/dostavk/, '🚚'], [/vozvrat|obmen/, '↺'], [/reviews/, '★'], [/o-nas/, 'i'], [/kontakt/, '✉']];
  var IC_PH = '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>';
  function mmPanelItems(title) {
    var p = $$('#menu .mm-panel').filter(function (x) { var t = $('.mm-title', x); return t && t.textContent.trim().toUpperCase() == title.toUpperCase(); })[0];
    if (!p) return [];
    return $$('.main-nav__item', p).filter(function (li) { return li.parentElement.closest('.mm-panel') === p; }).map(function (li) {
      var l = $('.main-nav__link', li); if (!l) return null;
      return { n: l.textContent.trim(), h: l.getAttribute('href') || l.getAttribute('data-href') };
    }).filter(function (x) { return x && x.h && x.h.charAt(0) == '/'; });
  }
  // v25: стать у меню — '' (нічого не вибрано, за замовчуванням), 'm' або 'w'. Повторне натискання знімає вибір.
  function mmGender() { try { var g = localStorage.getItem('kx-g'); return g == 'm' || g == 'w' ? g : ''; } catch (e) { return ''; } }
  // Куди ведуть плитки за статтю (без /ru — додається нижче) і фото для них.
  var MM_GH = {
    '/krosivky-ta-kedy/': { m: '/muzhskaya-obuv/', w: '/zhenskaya-obuv/' },
    '/zimnyaya-obuv/': { m: '/zimnyaya-obuv/filter/stat=1/', w: '/zimnyaya-obuv/filter/stat=2/' },
    '/vzuttia-na-lito/': { m: '/vzuttia-na-lito/filter/stat=1/', w: '/vzuttia-na-lito/filter/stat=2/' }
  };
  var MM_GI = {
    '/krosivky-ta-kedy/': { w: '/content/images/28/160x160l80nn0/krosivky-new-balance-9060-beige-cordura-36323499295064.webp' },
    '/zimnyaya-obuv/': { m: '/content/images/50/160x160l80nn0/krosivky-salomon-speed-cross-pro-thinsulate-grey-black-78825248240180.webp' },
    '/vzuttia-na-lito/': { m: '/content/images/9/160x160l80nn0/kaptsi-birkenstock-boston-coffee-93409012859579.webp' }
  };
  // Бренди без вибраної статі — фільтр бренду в «Кросівки та кеди».
  var MM_BID = { 'new balance': 94, 'nike': 125, 'adidas': 91, 'asics': 90, 'salomon': 231, 'air jordan': 136, 'vans': 97, 'converse': 87, 'reebok': 89 };
  function mmTiles(box) {
    var g = mmGender(), P = RU ? '/ru' : '';
    $$('.kx-mm-cat', box).forEach(function (a) {
      var base = a.getAttribute('data-b') || '', gh = MM_GH[base];
      a.setAttribute('href', g && gh ? P + gh[g] : a.getAttribute('data-h'));
      var tg = $('.kx-mm-tg', a); if (tg) tg.remove();
      if (g && gh) $('.t', a).appendChild(el('i', 'kx-mm-tg', g == 'w' ? MM.tw : MM.tm));
      var im = $('img', a), src = (g && MM_GI[base] && MM_GI[base][g]) || MM_IMG[base];
      if (im && src && im.getAttribute('src') != src) im.setAttribute('src', src);
    });
    mmSubG();
  }
  // v26: у підменю зимового й літнього взуття з вибраною статтю всі посилання (бренди, «Дивитись усі») — з фільтром «Стать».
  function mmSubG() {
    var g = mmGender();
    $$('#menu .kx-sp a[href]').forEach(function (a) {
      var oh = a.getAttribute('data-oh') || a.getAttribute('href');
      if (!/^(\/ru)?\/(zimnyaya-obuv|vzuttia-na-lito)\//.test(oh) || /\/filter\//.test(oh)) return;
      a.setAttribute('data-oh', oh);
      a.setAttribute('href', g ? oh.replace(/\/?$/, '/') + 'filter/stat=' + (g == 'w' ? 2 : 1) + '/' : oh);
    });
  }
  // v26: відкрити панель «Чоловіче/Жіноче взуття» (бренди) у меню.
  function mmOpenGender(g) {
    var t = g == 'w' ? (RU ? 'ЖЕНСКАЯ ОБУВЬ' : 'ЖІНОЧЕ ВЗУТТЯ') : (RU ? 'МУЖСКАЯ ОБУВЬ' : 'ЧОЛОВІЧЕ ВЗУТТЯ');
    var p = $$('#menu .mm-panel').filter(function (x) { var tt = $('.mm-title', x); return tt && tt.textContent.trim().toUpperCase() == t; })[0];
    var nx = p && $('#menu a.mm-next[href="#' + p.id + '"]');
    if (nx) { nx.click(); return true; }
    return false;
  }
  function mmBrands(box) {
    var g = mmGender(), P = RU ? '/ru' : '', out = [];
    if (!g) {
      MM_BR.forEach(function (n) { var id = MM_BID[n.toLowerCase()]; if (id && out.length < 8) out.push({ n: n, h: P + '/krosivky-ta-kedy/filter/brand=' + id + '/' }); });
      setHTML(box, out.map(function (x) { return '<a href="' + x.h + '">' + x.n + '</a>'; }).join('') + '<a class="kx-all" href="' + P + '/krosivky-ta-kedy/">' + MM.all + ' →</a>');
      return;
    }
    var items = mmPanelItems(g == 'w' ? (RU ? 'ЖЕНСКАЯ ОБУВЬ' : 'ЖІНОЧЕ ВЗУТТЯ') : (RU ? 'МУЖСКАЯ ОБУВЬ' : 'ЧОЛОВІЧЕ ВЗУТТЯ'));
    MM_BR.forEach(function (n) { if (out.length >= 8) return; var it = items.filter(function (x) { return x.n.toLowerCase() == n.toLowerCase(); })[0]; if (it) out.push(it); });
    var allH = g == 'w' ? '/zhenskaya-obuv/' : '/muzhskaya-obuv/';
    var h = out.map(function (x) { return '<a href="' + x.h + '">' + x.n + '</a>'; }).join('') + '<a class="kx-all" href="' + (RU ? '/ru' : '') + allH + '">' + MM.all + ' →</a>';
    setHTML(box, h);
  }
  function mMenu() {
    // Будуємо лише після того, як Хорошоп (mmenu) розклав меню на панелі.
    var st = $('#start.mm-panel'), vp = st && $('.mm-viewport', st); if (!vp || !$('#menu.mm-menu')) return;
    var menu = $('#menu'); if (menu) menu.classList.add('kx-mmon');
    st.classList.add('kx-mmon');
    // шапка: логотип в один рядок + «Вхід»
    var nb = $('.mm-navbar', st), tt = nb && $('.mm-title', nb);
    if (tt && !$('.kx-logo', tt)) tt.appendChild(el('div', 'kx-logo', 'SNEAKERS-KROSS<span>.COM.UA</span>'));
    var login = $('a[href="#login"]', st);
    var cb = nb && $('.menu__close .btn', nb);
    if (cb && !cb._kx) { cb._kx = 1; var ci = $('.btn__icon', cb) || cb; ci.innerHTML = '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#0B0B0B;stroke-width:2;stroke-linecap:round"><path d="M6 6l12 12M18 6L6 18"/></svg>'; }
    if (nb && login && !$('.kx-mlog', nb)) {
      var lg = el('a', 'kx-mlog', '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>');
      lg.href = '#login'; lg.setAttribute('aria-label', login.textContent.trim());
      lg.addEventListener('click', function (e) { e.preventDefault(); login.click(); });
      nb.appendChild(lg);
    }
    var old = $('.kx-mm', vp);
    if (old) { var bb = $('.kx-mm-br', old); if (bb && !bb.children.length) mmBrands(bb); return; }
    var cats = $$('.j-catalog-nav > ul > .main-nav__item', st).map(function (li) {
      var t = $('.mm-next-text, .main-nav__link', li), nx = $('a.mm-next', li);
      var href = t && (t.getAttribute('data-href') || t.getAttribute('href'));
      var sub = nx ? $(nx.getAttribute('href')) : null;
      var kids = sub ? $$('.main-nav__link', sub).slice(0, 4).map(function (k) { return k.textContent.trim().replace(/\s+(Зима|Зыма)$/i, ''); }) : [];
      if (href == '/krosivky-ta-kedy/' || href == '/ru/krosivky-ta-kedy/') kids = ['Nike', 'New Balance', 'Adidas'];
      var name = t ? t.textContent.trim() : '';
      return { li: li, nx: nx, href: href, name: name.charAt(0) + name.slice(1).toLowerCase(), kids: kids.slice(0, 3).join(', ') + (kids.length ? '…' : '') };
    });
    var phone = $('.j-phone-item', st), tel = phone ? (phone.getAttribute('data-fake-href') || '').replace(/[^\d+]/g, '') : '+380934972005';
    var telTxt = phone ? phone.textContent.trim() : '+38 (093) 497-20-05';
    var hrsSec = $$('.mm-viewport > .menu__section', st).filter(function (s) { return /\d{1,2}:\d{2}/.test(s.textContent) && !s.classList.contains('menu__section--contacts'); })[0];
    var hrs = hrsSec ? hrsSec.innerText.trim().replace(/\s*\n\s*/g, ' · ').replace(/(Будні|Будни|Сб|Нд|Вс):/g, '<b>$1</b>') : '';
    var links = $$('.mm-viewport > .menu__section:not(.j-catalog-nav) a.main-nav__link', st).filter(function (a) { return /^\//.test(a.getAttribute('href') || ''); });
    var terms = links.filter(function (a) { return /privacy/.test(a.getAttribute('href')); })[0];
    var hl = links.filter(function (a) { return a !== terms; }).map(function (a) {
      var h = a.getAttribute('href'), ic = (MM_HL.filter(function (x) { return x[0].test(h); })[0] || [0, '•'])[1];
      return '<a href="' + h + '"><i>' + ic + '</i>' + a.textContent.trim().replace(/\?$/, '') + '</a>';
    }).join('');
    var g = mmGender();
    var box = el('div', 'kx-mm',
      '<div class="kx-mm-srch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' + MM.srch + '</div>' +
      '<div class="kx-mm-seg"><button type="button" data-g="m" class="' + (g == 'm' ? 'on' : '') + '">' + MM.m + '</button><button type="button" data-g="w" class="' + (g == 'w' ? 'on' : '') + '">' + MM.w + '</button></div>' +
      cats.map(function (c, i) {
        var img = MM_IMG[(c.href || '').replace(/^\/ru\//, '/')];
        return '<a class="kx-mm-cat" href="' + c.href + '" data-h="' + c.href + '" data-b="' + (c.href || '').replace(/^\/ru\//, '/') + '" data-i="' + i + '"><div class="t"><b>' + c.name + '</b><span>' + c.kids + '</span></div>' + (img ? '<span class="im"><img src="' + img + '" alt="" onerror="this.parentNode.remove()"></span>' : '') + '</a>';
      }).join('') +
      '<div class="kx-mm-h">' + MM.br + '</div><div class="kx-mm-br"></div>' +
      (hl ? '<div class="kx-mm-h">' + MM.help + '</div><div class="kx-mm-hl">' + hl + '</div>' : '') +
      '<div class="kx-mm-h">' + MM.ctc + '</div><div class="kx-mm-cb">' +
      '<a class="kx-mm-call" href="tel:' + tel + '"><span class="ci">' + IC_PH + '</span><span><b>' + telTxt + '</b><small>' + MM.call + '</small></span></a>' +
      '<div class="kx-mm-msg">' + MM.msg + '</div>' +
      '<div class="kx-mm-mr"><a href="' + TG + '" target="_blank" rel="noopener"><span class="kx-mm-dot" style="background:#29A9EB">' + IC_TG + '</span>Telegram</a>' +
      '<a href="' + VB + '"><span class="kx-mm-dot" style="background:#7360F2">' + IC_VB + '</span>Viber</a></div>' +
      (hrs ? '<div class="kx-mm-hrs"><span><i></i>' + MM.hrs + '</span><span>' + hrs + '</span></div>' : '') +
      '</div>' +
      (terms ? '<div class="kx-mm-ft"><a href="' + terms.getAttribute('href') + '">' + MM.terms + '</a></div>' : ''));
    vp.insertBefore(box, vp.firstChild);
    mmBrands($('.kx-mm-br', box)); mmTiles(box);
    box.addEventListener('click', function (e) {
      var c = e.target.closest('.kx-mm-cat');
      if (c) {
        // v26: «Кросівки та кеди» з вибраною статтю — панель «Чоловіче/Жіноче взуття» з брендами;
        // зимове й літо — їхнє підменю, де посилання вже з фільтром статі (mmSubG). Без статі — як раніше.
        var gg = mmGender();
        if (gg && c.getAttribute('data-b') == '/krosivky-ta-kedy/' && mmOpenGender(gg)) { e.preventDefault(); return; }
        var li = $$('.j-catalog-nav > ul > .main-nav__item', st)[+c.getAttribute('data-i')], nx = li && $('a.mm-next', li); if (nx) { e.preventDefault(); nx.click(); } return;
      }
      var s = e.target.closest('.kx-mm-seg button');
      if (s) {
        var ng = mmGender() == s.getAttribute('data-g') ? '' : s.getAttribute('data-g');
        try { localStorage.setItem('kx-g', ng); } catch (er) {}
        $$('.kx-mm-seg button', box).forEach(function (b) { b.classList.toggle('on', !!ng && b.getAttribute('data-g') == ng); });
        mmBrands($('.kx-mm-br', box)); mmTiles(box); return;
      }
      if (e.target.closest('.kx-mm-srch')) {
        var cl = $('.menu__close .btn, [data-panel-close]', st); if (cl) cl.click();
        setTimeout(function () { var sb = $('a[href="#search-results"]'); if (sb) sb.click(); }, 350);
      }
    });
  }

  /* ---------- v13: кошик на телефоні — дата відправки, знижка, «Разом», переваги ---------- */
  function mCart13() {
    var c = $('.kx-mcart #cart.cart__container'); if (!c) return;
    $$('.cart__item', c).forEach(function (it) {
      var p = num(($('.j-cart-product-price', it) || {}).textContent), o = num(($('.j-cart-product-price-old', it) || {}).textContent);
      var tl = $('.cart-item__title', it); if (!tl) return;
      var off = $('.kx-off', tl), pct = o > p && p ? Math.round((1 - p / o) * 100) : 0;
      if (pct) { if (!off) { off = el('div', 'kx-chip kx-off'); tl.appendChild(off); } setHTML(off, '−' + pct + '%'); }
      else if (off) off.remove();
    });
    var ct = $('.cart__content', c);
    if (ct) { var sh = $('.kx-mship', c); if (!sh) { sh = el('div', 'kx-mship'); ct.before(sh); } setHTML(sh, shipText()); }
    var r = $('.kx-rows', c), tot = ($('.j-total-sum', c) || {}).textContent;
    if (r && tot && !$('.kx-big', r)) r.appendChild(el('div', 'kx-row kx-big', '<span>' + T.total + '</span><b>' + tot.trim() + '</b>'));
    else if (r && tot) { var b = $('.kx-big b', r); if (b && b.textContent !== tot.trim()) b.textContent = tot.trim(); }
    var ord = $('.cart__order', c);
    if (ord && !$('.kx-mtr', c)) ord.before(el('div', 'kx-mtr', RU
      ? '<div><i>👟</i>Примерка на почте</div><div><i>💳</i>Оплата при получении</div><div><i>↺</i>Обмен и возврат 14 дней</div>'
      : '<div><i>👟</i>Примірка на пошті</div><div><i>💳</i>Оплата при отриманні</div><div><i>↺</i>Обмін і повернення 14 днів</div>'));
  }

  /* ---------- v13: сторінка «Дякуємо» після оформлення ---------- */
  function okWhen() {
    var k = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Kiev' })), h = k.getHours();
    // Замовлення приймаємо щодня 10:00–20:00
    if (h < 10) return RU ? 'сегодня после 10:00' : 'сьогодні після 10:00';
    if (h >= 20) return RU ? 'завтра после 10:00' : 'завтра після 10:00';
    return RU ? 'в ближайшее время' : 'найближчим часом';
  }
  function okTexts(phone, pay) {
    var when = okWhen(), cod = pay && /отриман|получен/i.test(pay);
    var k = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Kiev' }));
    var tm = ('0' + k.getHours()).slice(-2) + ':' + ('0' + k.getMinutes()).slice(-2);
    return RU ? {
      t: 'Спасибо за заказ!', p: 'Менеджер свяжется с вами ' + when + (phone ? ' по номеру ' + phone : '') + ', чтобы подтвердить размер и доставку.', n: 'Заказ',
      s: [['Заказ принят', 'Мы получили ваш заказ', 1], ['Подтверждение менеджером', 'Позвоним ' + when + ' и уточним детали'],
        ['Отправка Новой почтой', 'Дату отправки менеджер сообщит при подтверждении. Номер ТТН пришлём сообщением'],
        [cod ? 'Примерка и оплата на почте' : 'Получение на почте', cod ? 'Доставка 1–2 дня · можно примерить перед оплатой' : 'Доставка 1–2 дня · реквизиты для оплаты пришлёт менеджер']],
      q: 'Есть вопросы по заказу? Напишите нам:', go: 'Продолжить покупки'
    } : {
      t: 'Дякуємо за замовлення!', p: "Менеджер зв'яжеться з вами " + when + (phone ? ' за номером ' + phone : '') + ', щоб підтвердити розмір і доставку.', n: 'Замовлення',
      s: [['Замовлення прийнято', 'Ми отримали ваше замовлення', 1], ['Підтвердження менеджером', 'Зателефонуємо ' + when + ' й уточнимо деталі'],
        ['Відправка Новою поштою', 'Дату відправки менеджер повідомить під час підтвердження. Номер ТТН надішлемо повідомленням'],
        [cod ? 'Примірка й оплата на пошті' : 'Отримання на пошті', cod ? 'Доставка 1–2 дні · можна приміряти перед оплатою' : 'Доставка 1–2 дні · реквізити для оплати надішле менеджер']],
      q: 'Є питання щодо замовлення? Напишіть нам:', go: 'Продовжити покупки'
    };
  }
  function okHero(L, num) {
    return el('div', 'kx-okh', '<i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><b>' + L.t + '</b><p>' + L.p + '</p>' +
      (num ? '<span class="kx-onum">' + L.n + ' <b>№ ' + num + '</b></span>' : ''));
  }
  function okSteps(L) {
    return el('div', 'kx-steps', L.s.map(function (s, i) {
      return '<div class="kx-st' + (s[2] ? ' on' : '') + '"><i>' + (s[2] ? '✓' : i + 1) + '</i><div><b>' + s[0] + '</b><span>' + s[1] + '</span></div></div>';
    }).join(''));
  }
  function okContacts(L) {
    return el('div', 'kx-okc', '<div class="m">' + L.q + '</div><div class="r">' +
      '<a href="' + TG + '" target="_blank" rel="noopener"><span class="kx-mm-dot" style="background:#29A9EB">' + IC_TG + '</span>Telegram</a>' +
      '<a href="' + VB + '"><span class="kx-mm-dot" style="background:#7360F2">' + IC_VB + '</span>Viber</a></div>' +
      '<div class="p"><a href="tel:+380934972005">+38 (093) 497-20-05</a></div>');
  }
  function okChips(sel) {
    $$(sel).forEach(function (a) {
      if (a._kx) return; a._kx = 1;
      var m = a.textContent.trim().match(/^(.*),\s*([^,]{1,8})$/); if (!m) return;
      a.textContent = m[1]; a.after(el('div', 'kx-chip', T.size + ' ' + m[2]));
    });
  }
  // телефон
  function okPage() {
    var cs = $('.checkout-success'); if (!cs) return;
    var main = cs.parentElement; if (!main || main.classList.contains('kx-okp')) return;
    var rows = $$('.invoice__item');
    function val(re) { var r = rows.filter(function (x) { return re.test(($('.invoice__name', x) || {}).textContent || ''); })[0]; return r ? { row: r, v: ($('.invoice__value', r) || {}).textContent.trim() } : null; }
    var num = val(/Замовлення|Заказ/), phone = val(/Телефон/), pay = val(/оплат/i);
    if (num) num.row.classList.add('kx-hide');
    var L = okTexts(phone && phone.v, pay && pay.v);
    main.classList.add('kx-okp');
    cs.appendChild(okHero(L, num && num.v));
    cs.after(okSteps(L));
    okChips('.order-details .cart-item__link');
    var c = okContacts(L), btn = $('a.btn', main);
    if (btn) { btn.before(c); var bt = $('.btn__text', btn); if (bt) bt.textContent = L.go; } else main.appendChild(c);
  }
  // ПК
  function pcOkPage() {
    var sec = $('section.checkout.__success'), cc = sec && $('.checkout-complete', sec); if (!cc || cc.classList.contains('kx-okpc')) return;
    var dl = $('#order-customer-data', cc);
    function val(re) { var dt = $$('dt', dl || cc).filter(function (x) { return re.test(x.textContent); })[0], dd = dt && dt.nextElementSibling; return dd ? dd.textContent.trim() : ''; }
    var h2 = $('.h2', cc), num = h2 ? (h2.textContent.match(/\d+/) || [''])[0] : '';
    var L = okTexts(val(/Телефон/), val(/оплат/i));
    sec.classList.add('kx-okpcs'); cc.classList.add('kx-okpc');
    cc.insertBefore(okSteps(L), cc.firstChild);
    cc.insertBefore(okHero(L, num), cc.firstChild);
    okChips('.order-i-title a');
    var c = okContacts(L); cc.appendChild(c);
    var go = el('a', 'kx-okgo', L.go); go.href = RU ? '/ru/' : '/'; cc.appendChild(go);
  }

  /* ---------- v14: підменю на телефоні — бренди логотипами, моделі сіткою ---------- */
  var SP_IMG = {
    '/muzhskaya-obuv/': '/content/images/17/160x160l80nn0/krosivky-new-balance-327-total-black-41738895707180.webp',
    '/zhenskaya-obuv/': '/content/images/28/160x160l80nn0/krosivky-new-balance-9060-beige-cordura-36323499295064.webp'
  };
  function spCase(t) { t = t.trim(); return t === t.toUpperCase() && /[А-ЯІЇЄҐA-Z]{3}/.test(t) ? t.charAt(0) + t.slice(1).toLowerCase() : t; }
  function spItems(p) {
    var ul = $$('ul.main-nav', p).filter(function (u) { return u.closest('.mm-panel') === p; })[0]; if (!ul) return null;
    return { ul: ul, items: $$('.main-nav__item', ul).filter(function (li) { return li.parentElement === ul; }).map(function (li, i) {
      var l = $('.main-nav__link', li), nx = $('a.mm-next', li), im = $('img', li);
      var src = '';
      if (im) { var ss = (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '').trim().split(',').pop().trim().split(' ')[0]; src = ss || im.getAttribute('data-src') || im.getAttribute('src') || ''; }
      return { i: i, n: l ? l.textContent.trim() : '', h: l ? (l.getAttribute('href') || l.getAttribute('data-href')) : '', sub: !!nx, img: src };
    }).filter(function (x) { return x.n && x.h; }) };
  }
  function spCount(title) {
    var p = $$('#menu .mm-panel').filter(function (x) { var t = $('.mm-title', x); return t && t.textContent.trim().toUpperCase() == title.toUpperCase(); })[0], d = p && spItems(p);
    return d ? d.items.length : 0;
  }
  function mSubMenu() {
    if (!$('#menu.mm-menu')) return;
    $$('#menu .mm-panel').forEach(function (p) {
      if (p.id == 'start' || p.classList.contains('kx-spon')) return;
      var tt = $('.mm-navbar .mm-title', p), d = spItems(p); if (!tt || !d || !d.items.length) return;
      var tx = $('.mm-title-text', tt); if (tx) tx.textContent = spCase(tx.textContent);
      var allH = tt.getAttribute('href');
      var it = d.items, logos = it.filter(function (x) { return x.img; }), h = '';
      if (allH) h += '<a class="kx-sp-all" href="' + allH + '">' + (RU ? 'Смотреть все товары' : 'Дивитись усі товари') + '<span>→</span></a>';
      var big = it.length <= 3 && it.every(function (x) { return SP_IMG[x.h.replace(/^\/ru\//, '/')]; });
      if (big) {
        h += it.map(function (x) {
          var n = spCount(x.n), w = RU ? 'брендов' : 'брендів';
          return '<a class="kx-sp-big" href="' + x.h + '" data-i="' + x.i + '"><div class="t"><b>' + spCase(x.n).replace(/\s+(взуття|обувь)$/i, '') + '</b>' + (n ? '<span>' + n + ' ' + w + '</span>' : '') + '</div><span class="im"><img src="' + SP_IMG[x.h.replace(/^\/ru\//, '/')] + '" alt=""></span></a>';
        }).join('');
      } else if (logos.length >= 3 && logos.length >= it.length * 0.3) { // бренди (у моделей Adidas є 3–4 фото — це не бренди)
        var rest = it.filter(function (x) { return !x.img; });
        h += '<div class="kx-sp-h">' + (RU ? 'Бренды' : 'Бренди') + '</div><div class="kx-sp-grid">' + logos.map(function (x) {
          return '<a class="kx-sp-br" href="' + x.h + '" data-i="' + x.i + '">' + (x.sub ? '<i>›</i>' : '') + '<span class="im"><img src="' + x.img + '" alt="" loading="lazy"></span><span>' + x.n + '</span></a>';
        }).join('') + '</div>';
        if (rest.length) h += '<div class="kx-sp-h" style="margin-top:16px">' + (RU ? 'Другие бренды' : 'Інші бренди') + '</div><div class="kx-sp-chips">' + rest.map(function (x) {
          return '<a href="' + x.h + '" data-i="' + x.i + '">' + x.n + (x.sub ? ' ›' : '') + '</a>';
        }).join('') + '</div>';
      } else {
        h += '<div class="kx-sp-mods">' + it.map(function (x) {
          return '<a class="kx-sp-md" href="' + x.h + '" data-i="' + x.i + '">' + x.n + '<span>›</span></a>';
        }).join('') + '</div>';
      }
      var box = el('div', 'kx-sp', h);
      d.ul.classList.add('kx-hid'); d.ul.before(box);
      p.classList.add('kx-spon'); mmSubG();
      box.addEventListener('click', function (e) {
        var a = e.target.closest('[data-i]'); if (!a) return;
        var x = it.filter(function (y) { return y.i == a.getAttribute('data-i'); })[0]; if (!x || !x.sub) return;
        var li = $$('.main-nav__item', d.ul).filter(function (l) { return l.parentElement === d.ul; })[x.i], nx = li && $('a.mm-next', li);
        if (nx) { e.preventDefault(); nx.click(); }
      });
    });
  }

  /* ---------- v19: сторінка «Як підібрати розмір» (/kak-vybrat-razmer/927/) ----------
     Текст сторінки в адмінці — розмітка з класами kxs-*; тут лише вигляд і калькулятор. Без .kxs нічого не робимо. */
  var KXS_T = [[36, 22.5], [37, 23.5], [38, 24], [39, 25], [40, 25.5], [41, 26], [42, 26.5], [43, 27.5], [44, 28], [45, 29]];
  var KXS_L = RU ? { t: 'Ваш размер', s: 'Укажите длину стопы в сантиметрах', fit: 'Подойдёт', size: 'размер', foot: 'на стопу', cm: 'см', minus: 'Меньше', plus: 'Больше', ph: 'напр. 25' }
                 : { t: 'Ваш розмір', s: 'Вкажіть довжину стопи в сантиметрах', fit: 'Підійде', size: 'розмір', foot: 'на стопу', cm: 'см', minus: 'Менше', plus: 'Більше', ph: 'напр. 25' };
  var KXS_CSS = [
    '.kxs{color:#0B0B0B;font-family:Inter,system-ui,sans-serif;font-size:15px;line-height:1.6;max-width:980px}',
    '.kxs p{margin:0}.kxs h2{font:700 22px/1.25 Unbounded,Inter,sans-serif;margin:36px 0 14px;letter-spacing:-.01em}',
    '.kxs h3{font:700 18px/1.3 Unbounded,Inter,sans-serif;margin:0}',
    '.kxs-lead{font-size:16px;color:#444;max-width:680px}',
    '.kxs-facts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px!important}',
    '.kxs-facts span{height:32px;padding:0 12px;border-radius:16px;background:#F2F2F2;display:inline-flex;align-items:center;font-weight:600;font-size:12.5px}',
    '.kxs-calc{margin:24px 0 8px;border-radius:20px;background:#0B0B0B;color:#fff;padding:22px 24px;display:flex;justify-content:space-between;align-items:center;gap:16px}',
    '.kxs-calc>p{font:700 20px Unbounded,Inter,sans-serif}',
    '.kxs-cl b{display:block;font:700 20px Unbounded,Inter,sans-serif}.kxs-cl>span{display:block;font-size:13px;color:#BDBDBD;margin-top:4px}',
    '.kxs-cr{display:flex;gap:8px;margin-top:14px}',
    '.kxs-cr button{width:52px;height:52px;flex:none;border-radius:12px;border:1px solid #444;background:#1E1E1E;color:#fff;font:600 24px/1 Inter,sans-serif;cursor:pointer;padding:0}',
    '.kxs-cr label{height:52px;min-width:150px;flex:1;border-radius:12px;background:#fff;color:#0B0B0B;display:flex;align-items:center;justify-content:center;gap:6px;margin:0;cursor:text}',
    '.kxs-cr input{width:72px;border:0;outline:0;background:none;text-align:right;font:700 22px Inter,sans-serif;color:#0B0B0B;padding:0;margin:0;-moz-appearance:textfield;box-shadow:none}',
    '.kxs-cr input::-webkit-outer-spin-button,.kxs-cr input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}',
    '.kxs-cr i{font-style:normal;font-size:14px;color:#777;font-weight:500}',
    '.kxs-res{background:#fff;color:#0B0B0B;border-radius:16px;padding:14px 22px;min-width:220px;text-align:center}',
    '.kxs-res small{display:block;font-size:12px;color:#777;text-transform:uppercase;letter-spacing:.05em}',
    '.kxs-res b{display:block;font:700 30px/1.2 Unbounded,Inter,sans-serif;margin:2px 0;white-space:nowrap}',
    '.kxs-res span{font-size:13px;color:#555}',
    '.kxs-note{font-size:13px!important;color:#666;line-height:1.55;margin-top:10px!important}.kxs-note b{color:#0B0B0B}',
    '.kxs-way{display:grid;grid-template-columns:400px 1fr;gap:22px;align-items:center;border:1px solid #ECECEC;border-radius:20px;padding:14px;margin-bottom:14px}',
    '.kxs-ph{position:relative;border-radius:14px;overflow:hidden;background:#F6F6F4}.kxs-ph img{display:block;width:100%;height:auto;margin:0}',
    '.kxs .kxs-hl,.kxs .kxs-hlt{z-index:3}',
    '.kxs-hl{position:absolute;left:65%;top:28%;width:17%;height:17%;border:3px solid #D6452B;border-radius:10px;box-shadow:0 0 0 999px rgba(0,0,0,.25)}',
    '.kxs-hlt{position:absolute;left:52%;top:4%;background:#D6452B;color:#fff;font:700 12px Inter,sans-serif;padding:5px 10px;border-radius:999px;white-space:nowrap}',
    '.kxs-wt h3{display:flex;align-items:center;gap:10px}',
    '.kxs-wt h3 span{flex:none;width:30px;height:30px;border-radius:50%;background:#0B0B0B;color:#fff;display:inline-flex;align-items:center;justify-content:center;font:700 14px Inter,sans-serif}',
    '.kxs ul{margin:12px 0 0;padding-left:18px;font-size:14px;line-height:1.55;color:#444}.kxs li{margin-bottom:6px;list-style:disc}.kxs li b{color:#0B0B0B}',
    '.kxs-tips{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}',
    '.kxs-tips div{background:#F6F6F4;border-radius:16px;padding:14px}.kxs-tips span{font-size:22px;display:block;line-height:1.2}',
    '.kxs-tips b{display:block;font-weight:600;font-size:14px;margin-top:6px}.kxs-tips p{font-size:12.5px;color:#666;margin-top:4px;line-height:1.45}',
    '.kxs .text__table{margin:0!important;overflow:visible!important;padding:0!important}.kxs .kxs-tbl{margin:0!important;display:table!important}',
    '.kxs-tblw{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #ECECEC;border-radius:16px}',
    '.kxs-tbl{width:100%;border-collapse:collapse;min-width:640px;margin:0}',
    '.kxs-tbl th,.kxs-tbl td{border:0;border-left:1px solid #ECECEC;padding:0;height:48px;text-align:center;vertical-align:middle;background:none}',
    '.kxs-tbl tr+tr th,.kxs-tbl tr+tr td{border-top:1px solid #ECECEC}',
    '.kxs-tbl th{border-left:0;background:#F6F6F4;font-weight:600;font-size:12px;color:#777;text-transform:uppercase;padding:0 12px;white-space:nowrap;text-align:left}',
    '.kxs-tbl tr:first-child td{font:700 18px Unbounded,Inter,sans-serif}.kxs-tbl tr+tr td{font-size:13px;color:#555}',
    '.kxs .kxs-tbl td,.kxs .kxs-tbl tr:nth-child(odd) td,.kxs .kxs-tbl tr:nth-child(even) td{background:none!important}',
    '.kxs .kxs-tbl tr td.on,.kxs .kxs-tbl tr:nth-child(odd) td.on,.kxs .kxs-tbl tr:nth-child(even) td.on{background:#0B0B0B!important;color:#fff!important;border-color:#333}',
    '.kxs-mgr{margin-top:28px;background:#F6F6F4;border-radius:20px;padding:20px 22px;display:flex;gap:16px;align-items:center;justify-content:space-between}',
    '.kxs-mgr p{font-size:13.5px;color:#555;margin-top:6px!important;line-height:1.5;max-width:460px}',
    '.kxs .kxs-bt{display:flex;gap:8px;margin:0!important;max-width:none}',
    '.kxs-bt a{height:48px;padding:0 20px;flex:1;border-radius:12px;background:#fff;border:1px solid #E6E6E6;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:600;font-size:14px;white-space:nowrap;color:#0B0B0B!important;text-decoration:none!important}',
    '.kxs-bt a svg{width:20px;height:20px}.kxs-tg svg{color:#229ED9}.kxs-vb svg{color:#7360F2}',
    '.kxs-ex{margin-top:14px;border-radius:18px;border:1px solid #ECECEC;padding:18px 20px}.kxs-ex ul{line-height:1.7}',
    '.kxs-old{display:none!important}',
    '@media (max-width:767px){.kxs{font-size:14px}.kxs h2{font-size:18px;margin-top:28px}.kxs h3{font-size:16px}.kxs-lead{font-size:14px}',
    '.kxs-calc{flex-direction:column;align-items:stretch;padding:18px}.kxs-way{grid-template-columns:1fr;gap:12px;padding:10px}',
    '.kxs ul{font-size:13px}.kxs-tips{grid-template-columns:1fr 1fr}.kxs-mgr{flex-direction:column;align-items:stretch}',
    '.kxs .kxs-tbl{min-width:0!important;width:100%!important;table-layout:fixed}.kxs .kxs-tbl th,.kxs .kxs-tbl td{padding-left:0!important;padding-right:0!important}',
    '.kxs .kxs-tbl th{width:52px;white-space:normal;font-size:8.5px;line-height:1.2;padding:0 4px!important;letter-spacing:0}.kxs .kxs-tbl tr:first-child td{font-size:13px}.kxs .kxs-tbl tr+tr td{font-size:10.5px;letter-spacing:-.02em}}'
  ].join('\n');
  function kxsFmt(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
  function sizePage() {
    var root = $('.kxs'); if (!root) return;
    if (!$('#kxs-css')) { var s = el('style'); s.id = 'kxs-css'; s.textContent = KXS_CSS; document.head.appendChild(s); }
    // старий калькулятор (якщо раптом лишився в тексті) — ховаємо
    var old = $('#sk-cm');
    if (old && !old.closest('.kxs')) { var o = old; while (o.parentElement && !o.parentElement.classList.contains('text') && o.parentElement !== document.body) o = o.parentElement; o.classList.add('kxs-old'); }
    $$('.kxs-tg', root).forEach(function (a) { if (!a.querySelector('svg')) a.insertAdjacentHTML('afterbegin', IC_TG); });
    $$('.kxs-vb', root).forEach(function (a) { if (!a.querySelector('svg')) a.insertAdjacentHTML('afterbegin', IC_VB); });
    var box = $('.kxs-calc', root); if (!box || box._kx) return; box._kx = 1;
    var L = KXS_L;
    box.innerHTML = '<div class="kxs-cl"><b>' + L.t + '</b><span>' + L.s + '</span><div class="kxs-cr">' +
      '<button type="button" data-d="-0.5" aria-label="' + L.minus + '">−</button>' +
      '<label><input type="number" inputmode="decimal" min="18" max="32" step="0.5" value="25" placeholder="' + L.ph + '"><i>' + L.cm + '</i></label>' +
      '<button type="button" data-d="0.5" aria-label="' + L.plus + '">+</button></div></div>' +
      '<div class="kxs-res" aria-live="polite"><small>' + L.fit + '</small><b></b><span></span></div>';
    var inp = $('input', box), rb = $('.kxs-res b', box), rs = $('.kxs-res span', box);
    function calc() {
      var cm = parseFloat(String(inp.value).replace(',', '.'));
      var i = -1;
      if (!isNaN(cm) && cm >= 15 && cm <= 35) { i = KXS_T.findIndex(function (r) { return cm <= r[1]; }); if (i < 0) i = KXS_T.length - 1; }
      if (i < 0) { rb.textContent = '—'; rs.textContent = ''; }
      else { var r = KXS_T[i]; rb.textContent = r[0] + ' ' + L.size; rs.textContent = L.foot + ' ' + kxsFmt(r[1] - 0.5) + '–' + kxsFmt(r[1]) + ' ' + L.cm; }
      $$('.kxs-tbl td[data-eur]', root).forEach(function (td) { var on = i >= 0 && +td.getAttribute('data-eur') === KXS_T[i][0]; if (td.classList.contains('on') !== on) td.classList.toggle('on', on); });
      // на телефоні таблиця гортається вбік — підкручуємо до підсвіченого розміру (без стрибка сторінки)
      var w = $('.kxs-tblw', root), c = $('.kxs-tbl td.on', root);
      if (w && c && w.scrollWidth > w.clientWidth) w.scrollLeft = Math.max(0, c.offsetLeft - w.clientWidth / 2 + c.offsetWidth / 2);
    }
    inp.addEventListener('input', calc);
    $$('button', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var cm = parseFloat(String(inp.value).replace(',', '.')); if (isNaN(cm)) cm = 25;
        cm = Math.min(32, Math.max(18, Math.round((cm + +b.getAttribute('data-d')) * 2) / 2));
        inp.value = cm; calc();
      });
    });
    calc();
  }

  /* ---------- v23: пошук розуміє назви кирилицею («джордан», «найк аір макс», «угги», кольори) ----------
     Клієнт бачить свій запит, а Хорошопу відправляємо латиницю. Живі підказки — POST /catalog/search/ (jQuery),
     сторінка результатів — /catalog/search/?q=. */
  // Ключ — початок кириличного слова (без закінчення), значення — що шукати. Порядок важливий: довші фрази першими.
  var KX_SRCH = [
    // фрази
    ['аір макс|аир макс|ейр макс|эйр макс|еір макс', 'air max'], ['аір форс|аир форс|ейр форс|эйр форс', 'air force'],
    ['нью беланс|нью баланс|нью бэланс|ню беланс|ню баланс|нью белланс', 'new balance'], ['норт фейс|норс фейс|зе норт фейс', 'north face'],
    ['голден гус|голден гуз', 'golden goose'], ['луі віттон|луи виттон|луї вітон|луи витон', 'louis vuitton'], ['офф вайт|оф вайт|офф-вайт', 'off-white'],
    ['мейсон маржела|мезон маржела|маржела|марджела', 'margiela'], ['олександр маккуїн|александр маккуин|маккуін|маккуин|маквін|маквин', 'mcqueen'],
    ['мію мію|миу миу', 'miu miu'], ['тревіс скотт|тревис скотт|тревіс|тревис', 'travis scott'], ['онітсука|онитсука|оніцука|оницука', 'onitsuka'],
    // бренди
    ['джордан|джорданы|джордани|жордан|йордан', 'jordan'], ['найк|найки|найк|найкі|найкы', 'nike'], ['адідас|адидас|адік|адик', 'adidas'],
    ['беланс|баланс|бэланс|белланс|нб', 'new balance'], ['асікс|асикс|асік', 'asics'], ['саломон|соломон', 'salomon'], ['конверс|конверси|конверсы', 'converse'], ['ванс|венс|вансы|ванси', 'vans'],
    ['уггі|угги|угі|уги|угг|агг|юггі|югги', 'ugg'], ['тімберленд|тимберленд|тімбер|тимбер', 'timberland'], ['пума', 'puma'], ['рібок|рибок|рібук', 'reebok'],
    ['баленсіага|баленсиага|баленсияга|баленс', 'balenciaga'], ['діор|диор', 'dior'], ['прада', 'prada'], ['преміата|премиата', 'premiata'], ['амірі|амири', 'amiri'],
    ['мізуно|мизуно', 'mizuno'], ['сауконі|сауконии|саукони|сокони', 'saucony'], ['мун бут|мунбут|мун буты', 'moon boot'], ['біркеншток|биркеншток|біркен|биркен', 'birkenstock'],
    ['кроксы|крокси|крокс', 'crocs'], ['філа|фила', 'fila'], ['доктор мартінс|доктор мартинс|мартінси|мартинсы|мартінс|мартинс', 'dr. martens'], ['буффало|бафало|баффало', 'buffalo'],
    ['ізі|изи|єзі|йизи|изики|ізікі', 'yeezy'], ['лв|ЛВ', 'lv'],
    // моделі
    ['форси|форсы|форс', 'force'], ['данки|данкі|данк', 'dunk'], ['блейзер|блейзери|блейзеры', 'blazer'], ['кортез|кортези', 'cortez'], ['аптемпо|аптемпи', 'uptempo'],
    ['вомеро', 'vomero'], ['пегасус|пегас', 'pegasus'], ['шокс|шоксы|шокси', 'shox'], ['тн|тнки|тэшки', 'tn'], ['самба|самби|самбы', 'samba'], ['газель|газелі|газели|газелле', 'gazelle'],
    ['спеціаль|спешиал|спешл|спецал|спезіал|спезиал', 'spezial'], ['кампус|кампуси|кампусы', 'campus'], ['суперстар|суперстари|суперстары', 'superstar'], ['форум', 'forum'],
    ['озвіго|озвиго|озвего', 'ozweego'], ['кахана|кахани', 'kahana'], ['кайано|каяно', 'kayano'], ['німбус|нимбус', 'nimbus'], ['сономи|сономы|сонома', 'sonoma'],
    ['олд скул|олдскул|олд скулл', 'old skool'], ['чак тейлор|чак тейлори', 'chuck taylor'], ['ран стар|ранстар', 'run star'], ['трипл с|трипл', 'triple s'],
    ['фантом', 'phantom'], ['ранер|раннер|раннеры', 'runner'], ['класік|классик|класик', 'classic'], ['міні|мини', 'mini'], ['ультра', 'ultra'], ['тасман', 'tasman'], ['таззі|тазз', 'tazz'],
    ['тайгер|тайгери', 'tiger'], ['хт|икс ти', 'xt'], ['високі|високий|высокие|высокий|хай', 'high'], ['низькі|низький|низкие|низкий|лоу', 'low'], ['мід|мид', 'mid'],
    // кольори (у назвах товарів англійською)
    ['чорн|черн', 'black'], ['біл|бел', 'white'], ['сір|серы|сера|серого', 'grey'], ['беж', 'beige'], ['рожев|розов', 'pink'], ['зелен', 'green'], ['червон|красн', 'red'],
    ['синь|синій|синя|сині|синие|синий|синяя', 'blue'], ['блакитн|голуб', 'blue'], ['коричн', 'brown'], ['хакі|хаки', 'khaki'], ['оливк|олив', 'olive'], ['кремов|крем', 'cream'],
    ['жовт|желт', 'yellow'], ['помаранч|оранж', 'orange'], ['фіолет|фиолет', 'purple'], ['срібн|серебр', 'silver'], ['золот', 'gold']
  ];
  // Загальні слова, яких немає в назвах (або вони є в усіх) — прибираємо, щоб не заважали.
  var KX_STOP = /^(кросівк\S*|кроссовк\S*|кроси|кроссы|кеди|кеды|взуття|обувь|черевик\S*|ботинк\S*|жіноч\S*|женск\S*|чоловіч\S*|мужск\S*|для|на|і|и|та|в|у|модель|купити|купить|ціна|цена|оригінал|оригинал)$/i;
  function kxSrchFix(q) {
    var s = ' ' + String(q || '').toLowerCase().replace(/[ʼ’'`]/g, '').replace(/ё/g, 'е').replace(/\s+/g, ' ') + ' ';
    if (!/[а-яіїєґ]/i.test(s)) return q;
    KX_SRCH.forEach(function (p) {
      p[0].split('|').forEach(function (k) {
        if (k.indexOf(' ') < 0) return;
        s = s.split(' ' + k + ' ').join(' ' + p[1] + ' ');
      });
    });
    var out = s.trim().split(' ').map(function (w) {
      if (!/[а-яіїєґ]/i.test(w)) return w;
      if (KX_STOP.test(w)) return '';
      for (var i = 0; i < KX_SRCH.length; i++) {
        var ks = KX_SRCH[i][0].split('|');
        for (var j = 0; j < ks.length; j++) { var k = ks[j]; if (k.indexOf(' ') < 0 && w.indexOf(k) === 0 && (k.length >= 3 || w === k)) return KX_SRCH[i][1]; }
      }
      return w;
    }).filter(Boolean).join(' ');
    // Хорошоп шукає коротке число як частину будь-якого числа («4» → NB 440, Yeezy 450) — для Jordan номер прибираємо
    if (/\bjordan\b/.test(out)) out = out.replace(/(^| )\d{1,2}(?= |$)/g, ' ').replace(/\s+/g, ' ').trim();
    // «nike tn» шукає гірше, ніж просто «tn»
    if (/(^| )tn( |$)/.test(out)) out = out.replace(/(^| )nike(?= |$)/g, ' ').replace(/\s+/g, ' ').trim();
    return out || q;
  }
  function kxSrchHook() {
    // 1) живі підказки під час набору (jQuery може з'явитися пізніше — пробуємо при кожному запуску)
    if (!window.__kxSrchJq && window.jQuery && jQuery.ajaxPrefilter) { window.__kxSrchJq = 1; jQuery.ajaxPrefilter(function (o) {
      if (!/\/catalog\/search/.test(o.url || '') || typeof o.data !== 'string') return;
      o.data = o.data.replace(/(^|&)q=([^&]*)/, function (m, a, v) {
        var q; try { q = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { return m; }
        var f = kxSrchFix(q); return f === q ? m : a + 'q=' + encodeURIComponent(f);
      });
    }); }
    if (window.__kxSrch) return; window.__kxSrch = 1;
    // 2) Enter / кнопка пошуку — підміняємо текст у полі перед відправкою
    var fix = function (e) {
      var f = e.target && e.target.closest && e.target.closest('form'); if (!f) return;
      var i = f.querySelector('input[name="q"]'); if (!i) return;
      var v = kxSrchFix(i.value); if (v !== i.value) i.value = v;
    };
    document.addEventListener('submit', fix, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target && e.target.name === 'q') fix(e); }, true);
    document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('button[type="submit"], .search__button'); if (b) fix({ target: b }); }, true);
    // 3) запасний варіант: відкрили сторінку результатів з кириличним запитом (посилання, Google) — перешукати
    if (/^\/(ru\/)?catalog\/search\/?$/.test(location.pathname)) {
      var p = new URLSearchParams(location.search), q = p.get('q');
      if (q) { var f = kxSrchFix(q); if (f !== q) { p.set('q', f); location.replace(location.pathname + '?' + p.toString()); } }
    }
  }

  /* ---------- запуск ---------- */
  var busy = false;
  // v24: кнопка «Каталог товарів» на головній (телефон) — плитка в стилі переваг, відкриває наше нове меню.
  function mCatBtn() {
    var b = $('.catalog-navigation .btn--catalog-nav'), hb = $('a[href="#menu"]');
    if (!b || !hb || b.__kxCat) return;
    b.__kxCat = 1;
    if (!$('#kx-catb-css')) {
      var st = document.createElement('style'); st.id = 'kx-catb-css';
      st.textContent = [
        '.catalog-navigation .btn--catalog-nav.kx-catb{display:flex!important;align-items:center;gap:14px;width:100%;height:auto!important;min-height:0;padding:14px 16px!important;background:#F4F4F4!important;border:0!important;border-radius:12px!important;box-shadow:none!important;color:#0B0B0B!important;text-align:left;font-family:Inter,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}',
        '.kx-catb:active{background:#ECECEC!important}',
        '.kx-catb .kx-catb-i{width:46px;height:46px;border-radius:50%;background:#0B0B0B;display:flex;align-items:center;justify-content:center;flex:0 0 46px}',
        '.kx-catb .kx-catb-i svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:1.8}',
        '.kx-catb .kx-catb-t{flex:1;min-width:0}',
        '.kx-catb .kx-catb-t b{display:block;font:700 16px/1.25 Inter,sans-serif;color:#0B0B0B}',
        '.kx-catb .kx-catb-t span{display:block;font:400 13px/1.3 Inter,sans-serif;color:#777;margin-top:2px}',
        '.kx-catb .kx-catb-a{width:18px;height:18px;flex:0 0 18px;fill:none;stroke:#0B0B0B;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
      ].join('');
      document.head.appendChild(st);
    }
    b.classList.add('kx-catb');
    b.removeAttribute('data-panel');
    setHTML(b,
      '<span class="kx-catb-i"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg></span>' +
      '<span class="kx-catb-t"><b>' + (RU ? 'Каталог товаров' : 'Каталог товарів') + '</b><span>' + (RU ? 'Кроссовки, зимняя обувь, лето' : 'Кросівки, зимове взуття, літо') + '</span></span>' +
      '<svg class="kx-catb-a" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>');
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopImmediatePropagation();
      var h = $('a[href="#menu"]'); if (h) h.click();
    }, true);
  }

  /* ---------- v27: фільтри в каталозі — телефон (шторка #filter) і ПК (колонка зліва) ----------
     Порядок блоків — як віддає Хорошоп (налаштовується в адмінці). Вигляд — за типом блоку:
     Розмір — сітка кнопок, Колір — кружечки, Стать — перемикач, Ціна — поля й повзунок, решта — «таблетки» (телефон) / галочки (ПК).
     Телефон: при першому відкритті шторки на сторінці розгортаються перші 3 блоки. */
  var FL = RU ? { search: 'Поиск', more: 'Показать все', less: 'Свернуть' } : { search: 'Пошук', more: 'Показати всі', less: 'Згорнути' };
  var flOpened = 0, flExp = {}, flQ = {}, flHooked = 0;
  var FL_CHK = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2l2.4 2.4 4.6-5' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";
  function flCss() {
    if ($('#kx-flt-css')) return;
    var st = el('style'); st.id = 'kx-flt-css';
    st.textContent = [
      /* ---- телефон ---- */
      '.kx-flt .filter-panel__title{font:700 18px/1.2 Unbounded,Inter,sans-serif!important;color:#0B0B0B;letter-spacing:-.01em}',
      '.kx-flt .filter-group{border:0!important;border-bottom:1px solid #EFEFEF!important;margin:0!important;padding:0 16px!important;background:#fff}',
      '.kx-flt .filter-group__header{position:relative;min-height:54px;display:flex!important;align-items:center;gap:10px;padding:0 28px 0 0!important}',
      '.kx-flt .filter-group__header>svg{right:0!important}',
      '.kx-flt .filter-group__title{flex:1;min-width:0}',
      '.kx-flt .filter-group__title-text{font:700 15px/1.3 Inter,sans-serif!important;color:#0B0B0B!important}',
      '.kx-flt .filter-group__badge{display:none!important}',
      '.kx-flt .kx-fsum{font:600 13px/1.3 Inter,sans-serif;color:#0B0B0B;max-width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.kx-flt .filter-group.is-opened .kx-fsum{display:none}',
      '.kx-flt .filter-group__content{padding:2px 0 16px!important}',
      '.kx-flt .kx-fhide,.kx-flt-pc .kx-fhide{display:none!important}',
      '.kx-flt .kx-fmore,.kx-flt-pc .kx-fmore{display:block;margin:10px 0 0;padding:0;border:0;background:none;font:600 13px/1.3 Inter,sans-serif;color:#0B0B0B;text-decoration:underline;cursor:pointer}',
      '.kx-flt .kx-fmore{margin:-6px 0 16px}',
      '.kx-flt .kx-fsrch{display:block;width:100%;box-sizing:border-box;height:40px;border:0;border-radius:12px;background:#F4F4F4;padding:0 14px;font:500 14px Inter,sans-serif;color:#0B0B0B;margin:2px 0 10px;outline:none;-webkit-appearance:none;appearance:none}',
      '.kx-flt .filter-group__search{padding:0!important;margin:0!important;border:0!important}',
      '.kx-flt .filter-group__search-body{position:relative;margin:2px 0 10px!important;padding:0!important}',
      '.kx-flt .j-filter-search{display:block;width:100%!important;box-sizing:border-box;height:40px!important;border:0!important;border-radius:12px!important;background:#F4F4F4!important;font:500 14px Inter,sans-serif!important;color:#0B0B0B!important;padding:0 40px 0 14px!important;box-shadow:none!important;outline:none}',
      '.kx-flt .kx-fl-chips .filter-item__checkbox,.kx-flt .kx-fl-size .filter-item__checkbox,.kx-flt .kx-fl-seg .filter-item__checkbox,.kx-flt .kx-fl-color .filter-item__checkbox{display:none!important}',
      '.kx-flt .kx-fl-chips .filter-item,.kx-flt .kx-fl-size .filter-item,.kx-flt .kx-fl-color .filter-item,.kx-flt .kx-fl-seg .filter-item{margin:0!important;padding:0!important;width:auto!important;border:0!important}',
      '.kx-flt .filter-item:not(.is-active) .filter-item__link.is-disabled{opacity:.35}',
      // таблетки
      '.kx-flt .kx-fl-chips .filter-group__content{display:flex!important;flex-wrap:wrap;gap:8px}',
      '.kx-flt .kx-fl-chips .filter-item__link{display:inline-flex!important;align-items:center;height:38px;border-radius:19px;background:#F4F4F4;padding:0 14px!important;color:#0B0B0B;text-decoration:none;min-height:0}',
      '.kx-flt .kx-fl-chips .filter-item__text{display:inline-flex;align-items:baseline}',
      '.kx-flt .kx-fl-chips .filter-item__title{font:600 13.5px/1 Inter,sans-serif;color:inherit}',
      '.kx-flt .kx-fl-chips .filter-item__quantity{font:500 12.5px/1 Inter,sans-serif;color:#9A9A9A;margin-left:5px;position:static}',
      '.kx-flt .kx-fl-chips .filter-item.is-active .filter-item__link{background:#0B0B0B;color:#fff}',
      '.kx-flt .filter-item.is-active .filter-item__quantity{color:#BDBDBD}',
      // розміри
      '.kx-flt .kx-fl-size .filter-group__content{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}',
      '.kx-flt .kx-fl-size .filter-item__link{display:flex!important;align-items:center;justify-content:center;height:46px;border:1px solid #DCDCDC;border-radius:10px;background:#fff;padding:0!important;text-decoration:none;color:#0B0B0B;min-height:0;box-sizing:border-box}',
      '.kx-flt .kx-fl-size .filter-item__text{display:flex;flex-direction:column;align-items:center;line-height:1.1}',
      '.kx-flt .kx-fl-size .filter-item__title{font:600 14px/1.1 Inter,sans-serif;color:inherit;white-space:nowrap}',
      '.kx-flt .kx-fl-size .filter-item__quantity{font:500 10px/1.2 Inter,sans-serif;color:#9A9A9A;margin:2px 0 0;position:static}',
      '.kx-flt .kx-fl-size .filter-item.is-active .filter-item__link{background:#0B0B0B;border-color:#0B0B0B;color:#fff}',
      // колір
      '.kx-flt .kx-fl-color .filter-group__content{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px 6px}',
      '.kx-flt .kx-fl-color .filter-item__link{display:flex!important;flex-direction:column;align-items:center;gap:6px;padding:0!important;text-decoration:none;min-height:0}',
      '.kx-flt .kx-fl-color .filter-item__color{position:static!important;top:auto!important;left:auto!important;transform:none!important;width:34px!important;height:34px!important;flex:0 0 34px;border-radius:50%!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.14);margin:0!important;border:0!important}',
      '.kx-flt .kx-fl-color .filter-item__title{font:500 11.5px/1.2 Inter,sans-serif;color:#555;text-align:center;max-width:64px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.kx-flt .kx-fl-color .filter-item.is-active .filter-item__color{box-shadow:0 0 0 2px #fff,0 0 0 4px #0B0B0B}',
      '.kx-flt .kx-fl-color .filter-item.is-active .filter-item__title{color:#0B0B0B;font-weight:700}',
      // стать — перемикач
      '.kx-flt .kx-fl-seg .filter-group__content{display:flex!important;background:#F2F2F2;border-radius:12px;padding:4px!important;margin:2px 0 16px}',
      '.kx-flt .kx-fl-seg .filter-item{flex:1}',
      '.kx-flt .kx-fl-seg .filter-item__link{display:flex!important;align-items:center;justify-content:center;height:38px;border-radius:9px;padding:0 4px!important;text-decoration:none;color:#6B6B6B;min-height:0}',
      '.kx-flt .kx-fl-seg .filter-item__title{font:600 14px/1 Inter,sans-serif;color:inherit}',
      '.kx-flt .kx-fl-seg .filter-item__quantity{display:none!important}',
      '.kx-flt .kx-fl-seg .filter-item.is-active .filter-item__link{background:#fff;color:#0B0B0B;box-shadow:0 1px 3px rgba(0,0,0,.12)}',
      // ціна
      '.kx-flt .range-select__input .input{height:46px!important;border:0!important;border-radius:12px!important;background:#F4F4F4!important;font:600 15px Inter,sans-serif!important;color:#0B0B0B!important;padding:0 14px!important;box-shadow:none!important}',
      '.kx-flt .ui-slider-range,.kx-flt-pc .ui-slider-range{background:#0B0B0B!important}',
      '.kx-flt .ui-slider-handle,.kx-flt-pc .ui-slider-handle{border-radius:50%!important;background:#fff!important;border:2px solid #0B0B0B!important;box-shadow:none!important}',
      // «Ви обрали» вгорі шторки — чорні плашки з ✕
      '.kx-flt .filter-panel__active-filters{padding:12px 16px 14px!important;margin:0!important;border-bottom:1px solid #EFEFEF}',
      '.kx-flt .filter-panel__heading{font:600 12px/1.3 Inter,sans-serif!important;color:#6B6B6B!important;margin:0 0 8px!important;padding:0!important;text-transform:none!important}',
      '.kx-flt .active-filters{display:flex!important;flex-wrap:wrap;gap:8px;margin:0!important}',
      '.kx-flt .active-filters__list{display:contents!important}',
      '.kx-flt .active-filters__item{margin:0!important;padding:0!important}',
      '.kx-flt .active-filters__heading{display:none!important}',
      '.kx-flt .active-filters__item:has(.active-filters__heading){display:none!important}',
      '.kx-flt .active-filters__item .btn{display:inline-flex!important;align-items:center;gap:6px;height:32px!important;min-height:0!important;border-radius:16px!important;background:#0B0B0B!important;border:0!important;color:#fff!important;padding:0 10px 0 12px!important;font:600 13px/1 Inter,sans-serif!important;box-shadow:none!important}',
      '.kx-flt .active-filters__item .btn .btn__text{color:#fff!important}',
      '.kx-flt .active-filters__item .btn svg{fill:#fff!important;color:#fff!important;width:10px!important;height:10px!important;opacity:.75}',
      '.kx-flt .filter-panel__reset-button{margin:10px 0 0!important;padding:0!important}',
      '.kx-flt .filter-panel__reset-button .btn{display:inline-block!important;width:auto!important;height:auto!important;min-height:0!important;border:0!important;background:none!important;padding:0!important;font:600 13px/1.3 Inter,sans-serif!important;color:#6B6B6B!important;text-decoration:underline!important;box-shadow:none!important}',
      '.kx-flt .filter-panel__reset-button .btn .btn__text{color:#6B6B6B!important}',
      // кнопка «Показати N товарів»
      '.kx-flt .filter-panel__footer{padding:12px 16px!important;border-top:1px solid #EFEFEF;background:#fff}',
      '.kx-flt .filter-panel__footer .btn--primary{height:52px!important;border-radius:12px!important;background:#0B0B0B!important;border-color:#0B0B0B!important;color:#fff!important;font:700 15px Inter,sans-serif!important;text-transform:none!important;letter-spacing:0}',
      /* ---- ПК ---- */
      '.kx-flt-pc .filter-section{padding:16px 0!important;margin:0!important;border:0!important;border-top:1px solid #EFEFEF!important}',
      '.kx-flt-pc .filter-section:first-child{border-top:0!important;padding-top:0!important}',
      '.kx-flt-pc .filter-section-h{font:700 15px/1.3 Inter,sans-serif!important;color:#0B0B0B!important;margin:0 0 12px!important;padding:0!important;text-transform:none!important;letter-spacing:0!important}',
      '.kx-flt-pc .filter-list{padding-top:0!important;margin-top:0!important}',
      '.kx-flt-pc .filter-lv1-i{margin:0!important}',
      '.kx-flt-pc .kx-fp-chips .filter-lv1{padding-right:10px!important;box-sizing:border-box}',
      '.kx-flt-pc .filter-check{display:flex!important;align-items:center;gap:10px;min-height:32px;padding:2px 0!important;color:#0B0B0B;text-decoration:none!important}',
      '.kx-flt-pc .filter-check .label{display:flex!important;align-items:baseline;flex:1;min-width:0;padding:0!important;margin:0!important}',
      '.kx-flt-pc .filter-title{font:500 14px/1.3 Inter,sans-serif!important;color:#0B0B0B!important}',
      '.kx-flt-pc .filter-check:hover .filter-title{text-decoration:underline}',
      '.kx-flt-pc .filter-count{position:static!important;font:500 12px/1 Inter,sans-serif!important;color:#9A9A9A!important;margin-left:auto!important;padding-left:8px;vertical-align:baseline!important;top:auto!important}',
      '.kx-flt-pc .filter-check .checkbox{position:relative!important;top:auto!important;left:auto!important;flex:0 0 20px;width:20px!important;height:20px!important;border-radius:6px!important;border:1.5px solid #C9C9C9!important;background:#fff!important;box-sizing:border-box!important;margin:0!important;box-shadow:none!important}',
      '.kx-flt-pc .filter-check .checkbox:before,.kx-flt-pc .filter-check .checkbox:after{display:none!important}',
      '.kx-flt-pc .filter-check .checkbox.__checked{background:#0B0B0B ' + FL_CHK + ' center/12px no-repeat!important;border-color:#0B0B0B!important}',
      '.kx-flt-pc .filter-section input[type=text],.kx-flt-pc .filter-section input[type=search]{height:40px!important;border:0!important;border-radius:12px!important;background:#F4F4F4!important;font:500 14px Inter,sans-serif!important;padding:0 14px!important;box-shadow:none!important}',
      // розміри
      '.kx-flt-pc .kx-fp-size .filter-lv1{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;max-height:none!important;overflow:visible!important;padding:0!important;margin:0!important}',
      '.kx-flt-pc .kx-fp-size .filter-check{flex-direction:column;justify-content:center;gap:0;height:46px;min-height:0;border:1px solid #DCDCDC;border-radius:10px;background:#fff;padding:0!important;box-sizing:border-box}',
      '.kx-flt-pc .kx-fp-size .filter-check:hover{border-color:#0B0B0B}',
      '.kx-flt-pc .kx-fp-size .filter-check:hover .filter-title{text-decoration:none}',
      '.kx-flt-pc .kx-fp-size .checkbox{display:none!important}',
      '.kx-flt-pc .kx-fp-size .label{flex:none!important;flex-direction:column;align-items:center!important}',
      '.kx-flt-pc .kx-fp-size .filter-title{font-weight:600!important;line-height:1.1!important;white-space:nowrap}',
      '.kx-flt-pc .kx-fp-size .filter-count{margin:2px 0 0!important;padding:0!important;font-size:10px!important}',
      '.kx-flt-pc .kx-fp-size .filter-check.__active{background:#0B0B0B;border-color:#0B0B0B}',
      '.kx-flt-pc .kx-fp-size .filter-check.__active .filter-title{color:#fff!important}',
      '.kx-flt-pc .kx-fp-size .filter-check.__active .filter-count{color:#BDBDBD!important}',
      // колір
      '.kx-flt-pc .filter-color-list{display:flex!important;flex-wrap:wrap;gap:10px;padding:4px!important}',
      '.kx-flt-pc .filter-color-i{display:flex!important;flex-direction:column;align-items:center;gap:5px;width:auto!important;height:auto!important;margin:0!important;padding:0!important;border:0!important;background:none!important;text-decoration:none!important;position:relative}',
      '.kx-flt-pc .filter-color-i:before{display:none!important}',
      '.kx-flt-pc .filter-color-b{display:block!important;width:30px!important;height:30px!important;border-radius:50%!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.14)!important;border:0!important;margin:0!important}',
      '.kx-flt-pc .filter-color-i:after{display:none!important}',
      '.kx-flt-pc .filter-color-i:hover .filter-color-b{box-shadow:0 0 0 2px #fff,0 0 0 3px #9A9A9A!important}',
      '.kx-flt-pc .filter-color-i.__active .filter-color-b{box-shadow:0 0 0 2px #fff,0 0 0 4px #0B0B0B!important}',
      // стать — перемикач
      '.kx-flt-pc .kx-fp-seg .filter-lv1{display:flex!important;background:#F2F2F2;border-radius:12px;padding:4px!important;margin:0!important;max-height:none!important;overflow:visible!important}',
      '.kx-flt-pc .kx-fp-seg .filter-lv1-i{flex:1;padding:0!important}',
      '.kx-flt-pc .kx-fp-seg .filter-check{justify-content:center;height:36px;min-height:0;border-radius:9px;padding:0 4px!important}',
      '.kx-flt-pc .kx-fp-seg .checkbox,.kx-flt-pc .kx-fp-seg .filter-count{display:none!important}',
      '.kx-flt-pc .kx-fp-seg .label{flex:none!important}',
      '.kx-flt-pc .kx-fp-seg .filter-title{font-weight:600!important;font-size:13px!important;color:#6B6B6B!important}',
      '.kx-flt-pc .kx-fp-seg .filter-check:hover .filter-title{text-decoration:none;color:#0B0B0B!important}',
      '.kx-flt-pc .kx-fp-seg .filter-check.__active{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.12)}',
      '.kx-flt-pc .kx-fp-seg .filter-check.__active .filter-title{color:#0B0B0B!important}',
      // ціна
      '.kx-flt-pc .filter-price-inputs{display:flex!important;align-items:center;gap:8px}',
      '.kx-flt-pc .filter-price-inputs .field{flex:1 1 0;width:0!important;min-width:0!important;height:40px!important;border:0!important;border-radius:10px!important;background:#F4F4F4!important;font:600 14px Inter,sans-serif!important;color:#0B0B0B!important;padding:0 8px!important;box-shadow:none!important;text-align:center}',
      '.kx-flt-pc .filter-price-sep{flex:0 0 8px;width:8px!important;margin:0!important}',
      '.kx-flt-pc .filter-price-inputs .btn{height:40px!important;border-radius:10px!important;background:#0B0B0B!important;color:#fff!important;border:0!important;padding:0 12px!important;font:700 13px Inter,sans-serif!important;flex:none}',
      // вибрані фільтри — чорні плашки
      '.kx-flt-pc .filter-current{display:flex!important;flex-wrap:wrap;gap:8px;align-items:center}',
      '.kx-flt-pc .filter-current-group{display:contents!important}',
      '.kx-flt-pc .filter-current-heading{display:none!important}',
      '.kx-flt-pc .filter-current-i{display:inline-flex!important;align-items:center;height:32px;border-radius:16px!important;background:#0B0B0B!important;color:#fff!important;padding:0 10px 0 12px!important;margin:0!important;text-decoration:none!important;border:0!important}',
      '.kx-flt-pc .filter-current-i__content{display:flex!important;align-items:center;gap:7px;font:600 13px/1 Inter,sans-serif!important;color:#fff!important;padding:0!important;background:none!important;border:0!important}',
      '.kx-flt-pc .filter-current-i svg{width:9px!important;height:9px!important;fill:#fff!important;opacity:.75;margin:0!important}',
      '.kx-flt-pc .filter-clear{font:600 13px/1 Inter,sans-serif!important;color:#6B6B6B!important;text-decoration:underline!important;margin:0 0 0 4px!important;padding:0!important;border:0!important;background:none!important}',
      // сортування — перемикач
      '.kx-fsort .catalog-sorting__title{font:500 13px Inter,sans-serif!important;color:#6B6B6B!important}',
      '.kx-fsort .catalog-sorting__list{display:inline-flex!important;background:#F2F2F2;border-radius:12px;padding:4px;gap:0}',
      '.kx-fsort .catalog-sorting__item{height:34px;border:0!important;border-radius:9px!important;background:none!important;padding:0 14px!important;font:600 13px Inter,sans-serif!important;color:#6B6B6B!important;box-shadow:none!important;cursor:pointer;text-decoration:none!important}',
      '.kx-fsort .catalog-sorting__item:hover{color:#0B0B0B!important}',
      '.kx-fsort .catalog-sorting__item.is-active{background:#fff!important;color:#0B0B0B!important;box-shadow:0 1px 3px rgba(0,0,0,.12)!important}'
    ].join('');
    document.head.appendChild(st);
  }
  function flType(name, title) {
    title = String(title || '').trim().toLowerCase();
    if (name == 'razmer' || /^(розмір|размер)/.test(title)) return 'size';
    if (name == 'color' || /^(колір|цвет)/.test(title)) return 'color';
    if (name == 'stat' || /^(стать|пол)$/.test(title)) return 'seg';
    if (/^(ціна|цена)/.test(title)) return 'price';
    return 'chips';
  }
  // Довгі списки: перші 8 (+ вибрані) і «Показати всі (N)»; понад 15 пунктів на телефоні — ще й пошук.
  function flMore(g, box, itemSel, titleSel, key, withSearch) {
    if (!box) return;
    var n = $$(itemSel, box).length;
    var b = $('.kx-fmore', g), inp = $('.kx-fsrch', g);
    if (n <= 10) { if (b) b.remove(); if (inp) inp.remove(); $$('.kx-fhide', box).forEach(function (x) { x.classList.remove('kx-fhide'); }); return; }
    var nat = $('input.j-filter-search', g); // власний пошук Хорошопу (напр. «Модель») — беремо його, свій не додаємо
    if (nat) {
      if (inp) { inp.remove(); inp = null; }
      flQ[key] = nat.value;
      if (!nat._kxb) {
        nat._kxb = 1;
        var upd = function () { flQ[key] = nat.value; flApply(g, box, itemSel, titleSel, key); };
        nat.addEventListener('input', upd);
        var clr = $('.j-filter-search-clear', g); if (clr) clr.addEventListener('click', function () { setTimeout(upd, 60); });
      }
    } else if (withSearch && n > 15 && !inp) {
      inp = el('input', 'kx-fsrch'); inp.type = 'search'; inp.placeholder = FL.search; inp.value = flQ[key] || '';
      inp.setAttribute('autocomplete', 'off');
      inp.addEventListener('input', function () { flQ[key] = inp.value; flApply(g, box, itemSel, titleSel, key); });
      box.parentNode.insertBefore(inp, box);
    }
    if (!b) {
      b = el('button', 'kx-fmore'); b.type = 'button';
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); flExp[key] = !flExp[key]; flApply(g, box, itemSel, titleSel, key); });
      box.parentNode.insertBefore(b, box.nextSibling);
    }
    flApply(g, box, itemSel, titleSel, key);
  }
  function flApply(g, box, itemSel, titleSel, key) {
    var q = String(flQ[key] || '').trim().toLowerCase(), exp = flExp[key];
    var items = $$(itemSel, box);
    // згорнутий список: 8 пунктів з найбільшою кількістю товарів, але в тому ж порядку, що й у Хорошопі
    var cnt = items.map(function (it, i) { var q2 = $('.filter-item__quantity,.filter-count', it); return { i: i, n: q2 ? num(q2.textContent) : 0 }; });
    var top = {}; cnt.slice().sort(function (a, b) { return b.n - a.n || a.i - b.i; }).slice(0, 8).forEach(function (x) { top[x.i] = 1; });
    items.forEach(function (it, i) {
      var t = ($(titleSel, it) || it).textContent.trim().toLowerCase();
      var act = it.classList.contains('is-active') || !!$('.__active,.is-checked,.__checked', it);
      var vis = q ? t.indexOf(q) >= 0 : (exp || top[i] || act);
      if (it.classList.contains('kx-fhide') == vis) it.classList.toggle('kx-fhide', !vis);
    });
    var b = $('.kx-fmore', g);
    if (b) {
      var txt = q ? '' : (exp ? FL.less : FL.more + ' (' + items.length + ')');
      if (b.textContent !== txt) b.textContent = txt;
      b.style.display = txt ? '' : 'none';
    }
  }
  function flOpenFirst() {
    var p = $('#filter.filter-panel');
    if (flOpened || !p || !p.classList.contains('mm-opened')) return;
    flOpened = 1;
    $$('.filter-group', p).slice(0, 3).forEach(function (g) {
      if (g.classList.contains('slide-toggle') && !g.classList.contains('is-opened')) { var h = $('.filter-group__header', g); if (h) h.click(); }
    });
  }
  function mFilter() {
    var p = $('#filter.filter-panel');
    if (!p || !$('.filter-group', p)) return;
    flCss();
    if (!p.classList.contains('kx-flt')) p.classList.add('kx-flt');
    if (!flHooked) {
      flHooked = 1;
      document.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('[data-panel="filter"]')) { setTimeout(flOpenFirst, 350); setTimeout(flOpenFirst, 900); }
      }, true);
    }
    $$('.filter-group', p).forEach(function (g) {
      var h = $('.filter-group__header', g), tt = $('.filter-group__title-text', g);
      var name = h ? h.getAttribute('data-name') : '';
      var type = $('.range-select', g) ? 'price' : flType(name, tt ? tt.textContent : '');
      if (!g.classList.contains('kx-fl-' + type)) g.classList.add('kx-fl-' + type);
      if (h) {
        var s = $('.kx-fsum', h);
        if (!s) { s = el('span', 'kx-fsum'); var ic = null; $$('svg', h).forEach(function (x) { if (x.parentNode == h) ic = x; }); h.insertBefore(s, ic); }
        var names = $$('.filter-item.is-active .filter-item__title', g).map(function (x) { return x.textContent.trim(); }).join(', ');
        if (s.textContent !== names) s.textContent = names;
      }
      if (type == 'chips') flMore(g, $('.filter-group__content', g), '.filter-item', '.filter-item__title', 'm:' + (name || (tt && tt.textContent.trim())), true);
    });
    flOpenFirst();
  }
  function pcFilter() {
    var c = $('.catalog__group--sidebar .filter-container');
    if (!c || !$('.filter-section', c)) return;
    flCss();
    if (!c.classList.contains('kx-flt-pc')) c.classList.add('kx-flt-pc');
    $$('.filter-section', c).forEach(function (s) {
      var h = $('.filter-section-h', s); if (!h) return;
      var title = '';
      for (var i = 0; i < h.childNodes.length; i++) if (h.childNodes[i].nodeType == 3) title += h.childNodes[i].textContent;
      var type = $('.j-number-form', s) ? 'price' : $('.filter-color-list', s) ? 'color' : flType('', title);
      if (!s.classList.contains('kx-fp-' + type)) s.classList.add('kx-fp-' + type);
      // довгий список без власного пошуку Хорошопу — перші 8 і «Показати всі»
      if (type == 'chips' && !$('input', s)) flMore(s, $('.filter-lv1', s), 'li.filter-lv1-i', '.filter-title', 'p:' + title.trim(), false);
    });
    var srt = $('.catalog-sorting');
    if (srt && !srt.classList.contains('kx-fsort')) srt.classList.add('kx-fsort');
  }

  /* ---------- v28: шапка (телефон і ПК), шторка «Зв'язатися з нами», кнопки брендів/моделей угорі каталогу, вибрані фільтри над товарами ---------- */
  var HD = RU ? {
    ctc: 'Связаться с нами', cb: 'Заказать звонок — перезвоним', msg2: 'Или пишите:', srch: 'Поиск: Nike, New Balance 9060…',
    open: 'Сейчас работаем · до ', soon: 'Откроемся в ', closed: 'Сейчас не работаем — ответим ', tmr: 'завтра в ', mon: 'в понедельник в ', at: 'в ',
    all: 'Все', less: 'Свернуть', more: 'Показать все', reset: 'Сбросить все', hrsDef: '<b>Будни</b> 10:00–20:00 · <b>Сб</b> 10:00–18:00'
  } : {
    ctc: "Зв'язатися з нами", cb: 'Замовити дзвінок — передзвонимо', msg2: 'Або пишіть:', srch: 'Пошук: Nike, New Balance 9060…',
    open: 'Зараз працюємо · до ', soon: 'Відкриємось о ', closed: 'Зараз не працюємо — відповімо ', tmr: 'завтра о ', mon: 'у понеділок о ', at: 'о ',
    all: 'Усі', less: 'Згорнути', more: 'Показати всі', reset: 'Скинути все', hrsDef: '<b>Будні</b> 10:00–20:00 · <b>Сб</b> 10:00–18:00'
  };
  var HD_IC = {
    menu: '<svg class="kx-hi" viewBox="0 0 24 24"><path d="M4 8h16M4 16h11"/></svg>',
    chat: '<svg class="kx-hi" viewBox="0 0 24 24"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.2 7.5L3.5 20.5l1.4-4.6A8.4 8.4 0 1 1 20.5 11.6z"/><path d="M8.6 9.4c.3 2.4 2 4.6 4.6 5.6l1.3-1.2 2 .9"/></svg>',
    search: '<svg class="kx-hi" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    heart: '<svg class="kx-hi" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg>',
    bag: '<svg class="kx-hi" viewBox="0 0 24 24"><path d="M5.5 8.5h13l-1 11.5h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>',
    user: '<svg class="kx-hi" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.5 4-5.2 7.5-5.2s6.3 1.7 7.5 5.2"/></svg>',
    cb: '<svg class="kx-hi" viewBox="0 0 24 24"><path d="M15 3.5h5.5V9M20.5 3.5L14 10"/><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6"/></svg>'
  };
  function hdCss() {
    if ($('#kx-hd-css')) return;
    var st = el('style'); st.id = 'kx-hd-css';
    st.textContent = [
      'svg.kx-hi{width:24px;height:24px;fill:none!important;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block}',
      /* телефон — шапка */
      'header.header.kx-hd{grid-template-columns:1fr auto 1fr!important}',
      'header.kx-hd .header__right{justify-content:flex-end}',
      'header.kx-hd .header__button .btn__icon>svg:not(.kx-hi){display:none!important}',
      'header.kx-hd .header__button .btn{color:#0B0B0B}',
      'header.kx-hd .header__count-badge{min-width:18px;height:18px;border-radius:9px;background:#0B0B0B!important;color:#fff!important;font:700 10px/14px Inter,sans-serif!important;text-align:center;padding:0 4px;box-sizing:border-box;border:2px solid #fff}',
      /* телефон — шторка «Зв'язатися з нами» */
      '#contacts.kx-ctc .mm-navbar{border:0!important;padding:14px 16px 6px!important;height:auto!important}',
      '#contacts.kx-ctc .mm-title{font:700 17px Unbounded,Inter,sans-serif!important;color:#0B0B0B!important;text-align:left!important;padding:0!important}',
      '#contacts.kx-ctc .mm-navbar .mm-btn{width:36px!important;height:36px!important;border-radius:50%!important;background:#F2F2F2!important;top:12px!important;right:14px!important}',
      '#contacts.kx-ctc .mm-navbar .mm-btn svg{width:13px;height:13px}',
      '#contacts.kx-ctc .menu__section--contacts>.main-nav{display:none!important}',
      '#contacts.kx-ctc .menu__section--contacts{padding:6px 16px 22px!important;border:0!important}',
      '.kx-ctc .kx-mm-cb{margin:0}',
      '.kx-ctc a.kx-mm-call,.kx-ctc a.kx-mm-call *{color:#fff;text-decoration:none}',
      '.kx-ctc .kx-mm-mr a{color:#0B0B0B;text-decoration:none}',
      '.kx-cbb{margin-top:8px;height:44px;width:100%;border-radius:12px;background:#fff;border:1px solid #E6E6E6;display:flex;align-items:center;justify-content:center;gap:8px;font:600 14px Inter,sans-serif;color:#0B0B0B;cursor:pointer}',
      '.kx-cbb svg.kx-hi{width:17px;height:17px}',
      '.kx-hst{display:flex;align-items:center;gap:7px;font:700 13px Inter,sans-serif;color:#0B0B0B}',
      '.kx-hst i{width:8px;height:8px;border-radius:50%;background:#2FA84F;box-shadow:0 0 0 3px rgba(47,168,79,.18);flex:none}',
      '.kx-hst.off i{background:#A8A8A8;box-shadow:0 0 0 3px rgba(0,0,0,.07)}',
      '.kx-ctc .kx-hrs2{margin:12px 2px 2px;font:400 12.5px/1.5 Inter,sans-serif;color:#6B6B6B}',
      '.kx-ctc .kx-hrs2 b{color:#0B0B0B;font-weight:600}',
      /* ПК — верхній рядок */
      '.kx-hdpc .header__top{background:#0B0B0B!important}',
      '.kx-hdpc .site-menu__link{color:#CFCFCF!important;font:500 13px Inter,sans-serif!important;text-decoration:none!important}',
      '.kx-hdpc .site-menu__link:hover{color:#fff!important}',
      '.kx-hdpc .social-icons__item svg{fill:#CFCFCF!important}',
      '.kx-hdpc .lang-menu{display:inline-flex!important;background:#262626;border-radius:8px;padding:2px;gap:0;margin:0}',
      '.kx-hdpc .lang-menu__item{margin:0!important;padding:0!important;list-style:none}',
      '.kx-hdpc .lang-menu__item:before,.kx-hdpc .lang-menu__item:after{display:none!important}',
      '.kx-hdpc .lang-menu__link{display:block;padding:3px 9px!important;border-radius:6px;font:700 11.5px/1.5 Inter,sans-serif!important;color:#9A9A9A!important;text-transform:uppercase;text-decoration:none!important}',
      '.kx-hdpc .lang-menu__item.is-active .lang-menu__link{background:#fff;color:#0B0B0B!important}',
      '.kx-hdpc .favorites-view__button,.kx-hdpc .userbar__button{color:#fff!important;font:600 13px Inter,sans-serif!important;text-decoration:none!important}',
      '.kx-hdpc .favorites-view__icon svg,.kx-hdpc .userbar__button>svg{fill:#fff!important}',
      /* ПК — номер */
      '.kx-hdpc .phones__item--first{display:flex!important;align-items:center;gap:12px;cursor:pointer}',
      '.kx-hdpc .phones__item--first .phones__item-icon{width:44px!important;height:44px!important;border-radius:50%;background:#0B0B0B;display:flex!important;align-items:center;justify-content:center;flex:0 0 44px;margin:0!important}',
      '.kx-hdpc .phones__item--first .phones__item-icon>svg:not(.kx-ph){display:none!important}',
      '.kx-hdpc .phones__item--first .phones__item-icon .kx-ph{width:18px;height:18px;fill:#fff}',
      '.kx-hdpc .phones__item--first .phones__item-link{font:700 17px Inter,sans-serif!important;color:#0B0B0B!important;text-decoration:none!important}',
      '.kx-hdpc .kx-pmsg{display:flex;align-items:center;gap:6px;font:500 12.5px Inter,sans-serif;color:#6B6B6B;margin-top:2px}',
      '.kx-hdpc .kx-pmsg a{width:18px;height:18px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center}',
      '.kx-hdpc .kx-pmsg a svg{width:10px;height:10px;stroke:#fff!important;color:#fff}',
      '.kx-hdpc .phones__dropdown{border-radius:18px!important;box-shadow:0 12px 40px rgba(0,0,0,.16)!important;padding:12px!important;width:340px!important;border:0!important}',
      '.kx-hdpc .phones__dropdown .phones__list{display:none!important}',
      '.kx-hdpc .phones__dropdown .kx-mm-cb{background:#fff;padding:0;margin:0}',
      '.kx-hdpc .phones__dropdown a.kx-mm-call,.kx-hdpc .phones__dropdown a.kx-mm-call *{color:#fff;text-decoration:none}',
      '.kx-hdpc .phones__dropdown .kx-mm-mr a{color:#0B0B0B;text-decoration:none}',
      '.kx-hdpc .phones__callback{margin:8px 0 0!important;padding:0!important;border:0!important}',
      '.kx-hdpc .phones__callback-link{width:100%;height:44px;border-radius:12px!important;background:#fff!important;border:1px solid #E6E6E6!important;font:600 14px Inter,sans-serif!important;color:#0B0B0B!important;text-decoration:none!important;display:flex!important;align-items:center;justify-content:center}',
      /* ПК — графік */
      '.kx-hdpc .timetable{background:#F4F4F4;border-radius:14px;padding:9px 14px!important;display:block!important;white-space:nowrap;width:auto!important}',
      '.kx-hdpc .timetable>svg,.kx-hdpc .timetable__title{display:none!important}',
      '.kx-hdpc .timetable__text{font:400 12.5px/1.4 Inter,sans-serif!important;color:#6B6B6B!important;margin:2px 0 0!important}',
      '.kx-hdpc .timetable__text p{display:inline;margin:0!important}',
      '.kx-hdpc .timetable__text p+p:before{content:" · "}',
      '.kx-hdpc .timetable__text b{color:#0B0B0B;font-weight:600}',
      '.kx-hdpc .timetable.kx-tt-on .timetable__text{display:none!important}',
      '.kx-hdpc .kx-tt{font:400 12.5px/1.4 Inter,sans-serif;color:#6B6B6B;margin-top:2px}',
      '.kx-hdpc .kx-tt b{color:#0B0B0B;font-weight:600}',
      /* ПК — кошик */
      '.kx-hdpc .basket{display:flex!important;align-items:center;gap:10px;background:#0B0B0B;border-radius:14px;height:52px;padding:0 16px 0 12px!important;cursor:pointer}',
      '.kx-hdpc .basket__icon{position:relative;color:#fff;width:auto!important;height:auto!important;margin:0!important}',
      '.kx-hdpc .basket__icon>svg:not(.kx-hi){display:none!important}',
      '.kx-hdpc .basket__items{position:absolute!important;top:-7px!important;right:-9px!important;left:auto!important;min-width:18px;height:18px;border-radius:9px;background:#fff!important;color:#0B0B0B!important;font:700 10px/14px Inter,sans-serif!important;text-align:center;padding:0 4px;box-sizing:border-box;border:2px solid #0B0B0B}',
      '.kx-hdpc .basket.is-empty .basket__items{display:none!important}',
      '.kx-hdpc .basket__title{font:700 14.5px Inter,sans-serif!important;color:#fff!important;margin:0!important}',
      '.kx-hdpc .basket__value{font:500 12px Inter,sans-serif!important;color:#BDBDBD!important;margin:0!important}',
      /* ПК — пошук */
      '.kx-hdpc .header__section--search .search form{position:relative}',
      '.kx-hdpc .search__input{height:46px!important;border:0!important;border-radius:14px!important;background:#F4F4F4!important;padding:0 16px 0 44px!important;font:500 14px Inter,sans-serif!important;color:#0B0B0B!important;box-shadow:none!important;width:100%}',
      '.kx-hdpc .search__input::placeholder{color:#8A8A8A}',
      '.kx-hdpc .header__section--search{min-width:340px}',
      '.kx-hdpc .search__button{position:absolute!important;left:12px!important;right:auto!important;top:50%!important;transform:translateY(-50%);background:none!important;border:0!important;width:24px!important;height:24px!important;padding:0!important}',
      '.kx-hdpc .search__button svg{width:18px!important;height:18px!important;fill:#6B6B6B!important}',
      '.kx-hdpc .products-menu__title-link{border-radius:12px}',
      /* кнопки брендів/моделей — телефон: стрічка */
      '.catalog-menu.kx-cm{height:auto!important;margin:0 -16px 14px!important}',
      '.kx-cm .catalog-menu__content{margin:0!important;height:auto!important;max-height:none!important;display:flex!important;flex-wrap:nowrap;gap:8px;overflow-x:auto;padding:0 16px 4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
      '.kx-cm .catalog-menu__content::-webkit-scrollbar{display:none}',
      '.kx-cm .catalog-menu__button{display:none!important}',
      '.kx-cm .catalog-menu__item{flex:0 0 84px;width:84px!important;margin:0!important;padding:0!important;display:block!important}',
      '.kx-cm .catalog-menu__link,.kx-cm .kx-cm-all{height:auto!important;min-height:0!important;display:flex!important;flex-direction:column;align-items:center;gap:6px;width:84px;border:0!important;padding:0!important;background:none!important;text-decoration:none!important;color:#0B0B0B}',
      '.kx-cm .catalog-menu__image,.kx-cm .kx-cm-b{flex:0 0 auto!important;width:84px!important;height:64px!important;border-radius:14px;background:#F4F4F4;display:flex!important;align-items:center;justify-content:center;overflow:hidden;margin:0!important}',
      '.kx-cm .catalog-menu__img{width:auto!important;height:auto!important;max-width:64px!important;max-height:40px!important;mix-blend-mode:multiply}',
      '.kx-cm .kx-cm-tx{font:700 12.5px/1.15 Inter,sans-serif;text-align:center;padding:0 6px;color:#0B0B0B}',
      '.kx-cm .kx-cm-ph .catalog-menu__img{width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:contain;transform:scale(1.12)}',
      'img.kx-auto{animation:kxFade .3s ease}',
      '.kx-cm .catalog-menu__text{flex:none!important;height:auto!important;font:600 11.5px/1.25 Inter,sans-serif!important;color:#0B0B0B!important;text-align:center;width:84px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0!important;padding:0!important}',
      '.kx-cm .kx-cm-t .catalog-menu__text{visibility:hidden}',
      '.kx-cm .kx-cm-cur .catalog-menu__image{background:#fff;box-shadow:inset 0 0 0 2px #0B0B0B}',
      '.kx-cm .kx-cm-all .kx-cm-b{background:#0B0B0B;color:#fff;flex-direction:column;font:700 13px Inter,sans-serif;gap:2px}',
      '.kx-cm .kx-cm-all .kx-cm-b small{font:500 11px Inter,sans-serif;color:#BDBDBD}',
      '.kx-cm.kx-cm-open .catalog-menu__content{flex-wrap:wrap;overflow:visible;justify-content:flex-start;row-gap:12px}',
      '.kx-cm.kx-cm-open .catalog-menu__item{flex:0 0 calc((100% - 24px) / 4);width:auto!important}',
      '.kx-cm.kx-cm-open .catalog-menu__link,.kx-cm.kx-cm-open .kx-cm-all{width:100%}',
      '.kx-cm.kx-cm-open .catalog-menu__image,.kx-cm.kx-cm-open .kx-cm-b{width:100%!important}',
      '.kx-cm.kx-cm-open .catalog-menu__text{width:100%}',
      /* кнопки брендів/моделей — ПК: плитки 8 у ряд */
      '.children-pages-menu.kx-cp{margin:0 0 24px!important}',
      '.kx-cp .children-pages-menu__content{display:grid!important;grid-template-columns:repeat(8,minmax(0,1fr));gap:14px 10px;height:auto!important;max-height:none!important}',
      '.kx-cp .children-pages-menu__item{margin:0!important;padding:0!important;width:auto!important;min-width:0}',
      '.kx-cp .children-pages-menu__link{width:100%!important;display:flex!important;flex-direction:column;align-items:stretch!important;gap:7px;height:auto!important;padding:0!important;background:none!important;text-decoration:none!important;color:#0B0B0B!important;border:0!important}',
      '.kx-cp .children-pages-menu__image{flex:none!important;max-width:none!important;min-width:0!important;width:100%!important;height:76px!important;border-radius:14px;background:#F4F4F4;margin:0!important;display:flex!important;align-items:center;justify-content:center;overflow:hidden;transition:box-shadow .15s}',
      '.kx-cp .children-pages-menu__link:hover .children-pages-menu__image{box-shadow:inset 0 0 0 1.5px #0B0B0B}',
      '.kx-cp .children-pages-menu__image img{width:auto!important;height:auto!important;max-width:72px!important;max-height:40px!important;mix-blend-mode:multiply}',
      '.kx-cp .kx-cm-ph .children-pages-menu__image img{width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:contain;transform:scale(1.12)}',
      '.kx-cp .kx-cm-tx{font:700 14px/1.15 Inter,sans-serif;text-align:center;padding:0 6px;color:#0B0B0B}',
      '.kx-cp .children-pages-menu__text{font:600 13px/1.2 Inter,sans-serif!important;text-align:center;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0!important}',
      '.kx-cp .kx-cm-t .children-pages-menu__text{visibility:hidden}',
      '.kx-cp .kx-cm-cur .children-pages-menu__image{background:#fff;box-shadow:inset 0 0 0 2px #0B0B0B}',
      '.kx-cp .kx-cm-hide{display:none!important}',
      '.kx-cp .kx-cp-more{display:inline-block;margin-top:12px;padding:0;border:0;background:none;font:600 14px Inter,sans-serif;color:#0B0B0B;text-decoration:underline;cursor:pointer}',
      /* вибрані фільтри над товарами (телефон) — варіант А */
      '.kx-af{display:flex!important;flex-wrap:nowrap;gap:8px;overflow-x:auto;margin:0 -16px 14px!important;padding:0 16px 2px!important;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
      '.kx-af::-webkit-scrollbar{display:none}',
      '.kx-af .active-filters__list{display:contents!important}',
      '.kx-af .active-filters__item{margin:0!important;padding:0!important;flex:none}',
      '.kx-af .active-filters__heading,.kx-af .active-filters__item:has(.active-filters__heading){display:none!important}',
      '.kx-af .active-filters__item .btn{display:inline-flex!important;align-items:center;gap:7px;height:34px!important;min-height:0!important;border-radius:17px!important;background:#0B0B0B!important;border:0!important;color:#fff!important;padding:0 11px 0 14px!important;font:600 13.5px/1 Inter,sans-serif!important;box-shadow:none!important;white-space:nowrap}',
      '.kx-af .active-filters__item .btn .btn__text{color:#fff!important}',
      '.kx-af .active-filters__item .btn svg{fill:#fff!important;color:#fff!important;width:10px!important;height:10px!important;opacity:.75}',
      '.kx-af .kx-af-rst{flex:none;display:inline-flex;align-items:center;height:34px;padding:0 4px;font:600 13.5px Inter,sans-serif;color:#6B6B6B;text-decoration:underline;white-space:nowrap}'
    ].join('');
    document.head.appendChild(st);
  }
  // Графік: «Будні: 10:00–20:00 · Сб: 10:00–18:00» → години по днях тижня (0 — неділя)
  function hdSched(txt) {
    var s = {}, t = String(txt || ''), m;
    var re = /(Будн[^\s:]*|Пн\s*[–-]\s*Пт|Сб|Субота|Суббота|Нд|Вс|Неділя|Воскресенье)\s*:?\s*(\d{1,2})[:.](\d{2})\s*[–—-]\s*(\d{1,2})[:.](\d{2})/gi;
    while ((m = re.exec(t))) {
      var d = m[1].toLowerCase(), o = [+m[2] * 60 + +m[3], +m[4] * 60 + +m[5]];
      if (/буд|пн/.test(d)) [1, 2, 3, 4, 5].forEach(function (k) { s[k] = o; });
      else if (/сб|суб/.test(d)) s[6] = o; else s[0] = o;
    }
    return s;
  }
  function hm(n) { return Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }
  function hdStatus(txt) {
    var s = hdSched(txt); if (!Object.keys(s).length) return null;
    var now; try { now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Kiev' })); } catch (e) { now = new Date(); }
    var d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes(), td = s[d];
    if (td && mins >= td[0] && mins < td[1]) return { on: 1, t: HD.open + hm(td[1]) };
    if (td && mins < td[0]) return { on: 0, t: HD.soon + hm(td[0]) };
    for (var k = 1; k <= 7; k++) {
      var nd = (d + k) % 7; if (!s[nd]) continue;
      return { on: 0, t: HD.closed + (k == 1 ? HD.tmr : nd == 1 ? HD.mon : HD.at) + hm(s[nd][0]) };
    }
    return null;
  }
  function hdStatusHTML(txt) {
    var x = hdStatus(txt); if (!x) return '';
    return '<div class="kx-hst' + (x.on ? '' : ' off') + '"><i></i><span>' + x.t + '</span></div>';
  }
  function hdBox(tel, telTxt, cb) {
    return '<div class="kx-mm-cb">' +
      '<a class="kx-mm-call" href="tel:' + tel + '"><span class="ci">' + IC_PH + '</span><span><b>' + telTxt + '</b><small>' + MM.call + '</small></span></a>' +
      '<div class="kx-mm-msg">' + MM.msg + '</div>' +
      '<div class="kx-mm-mr"><a href="' + TG + '" target="_blank" rel="noopener"><span class="kx-mm-dot" style="background:#29A9EB">' + IC_TG + '</span>Telegram</a>' +
      '<a href="' + VB + '"><span class="kx-mm-dot" style="background:#7360F2">' + IC_VB + '</span>Viber</a></div>' +
      (cb ? '<button type="button" class="kx-cbb">' + HD_IC.cb + HD.cb + '</button>' : '') +
      '</div>';
  }
  function hdHrsText() {
    var sec = $$('#menu .mm-viewport > .menu__section').filter(function (s) { return /\d{1,2}:\d{2}/.test(s.textContent) && !s.classList.contains('menu__section--contacts'); })[0];
    var tt = $('.timetable__text');
    return sec ? sec.innerText : tt ? tt.innerText : 'Будні: 10:00–20:00 Сб: 10:00–18:00';
  }
  function hdIcon(btn, ic) {
    var sp = btn && $('.btn__icon', btn); if (!sp || $('svg.kx-hi', sp)) return;
    sp.insertAdjacentHTML('afterbegin', ic);
  }
  function mHeader() {
    var h = $('header.header'); if (!h || !$('.header__left', h)) return;
    hdCss();
    if (!h.classList.contains('kx-hd')) h.classList.add('kx-hd');
    hdTimer();
    hdIcon($('.header__left a[href="#menu"]', h), HD_IC.menu);
    hdIcon($('.header__button--contacts .btn', h), HD_IC.chat);
    hdIcon($('.header__left a[data-button-action="search-toggle"]', h), HD_IC.search);
    hdIcon($('.header__button--favorites .btn', h), HD_IC.heart);
    hdIcon($('.header__button--cart .btn', h), HD_IC.bag);
    // шторка контактів
    var c = $('#contacts'), sec = c && $('.menu__section--contacts', c);
    if (!sec) return;
    if (!c.classList.contains('kx-ctc')) c.classList.add('kx-ctc');
    var ttl = $('.mm-title', c); if (ttl && ttl.textContent !== HD.ctc) ttl.textContent = HD.ctc;
    var box = $('.kx-ctc-box', sec);
    if (!box) {
      var ph = $('.j-phone-item', sec), tel = ph ? (ph.getAttribute('data-fake-href') || ph.getAttribute('href') || '').replace(/[^\d+]/g, '') : '+380934972005';
      var telTxt = ph ? ph.textContent.trim() : '+38 (093) 497-20-05';
      box = el('div', 'kx-ctc-box', hdBox(tel, telTxt, !!$('a[href="#callback-form"]', sec)));
      $('.kx-mm-cb', box).appendChild(el('div', 'kx-hrs2'));
      sec.appendChild(box);
      var cbb = $('.kx-cbb', box);
      if (cbb) cbb.addEventListener('click', function () { var o = $('#contacts a[href="#callback-form"]'); if (o) o.click(); });
    }
    var hrs = hdHrsText(), hh = $('.kx-hrs2', box);
    var html = hdStatusHTML(hrs) + '<div>' + String(hrs).trim().replace(/\s*\n\s*/g, ' · ').replace(/(Будн[^\s:]*|Сб|Нд|Вс):/g, '<b>$1</b>').replace(/^.*?(?=<b>)/, '') + '</div>';
    if (hh && hh._kxH !== html) { hh.innerHTML = html; hh._kxH = html; }
  }
  function pcHeader() {
    var h = $('header.header'); if (!h || !$('.header__top', h)) return;
    hdCss();
    if (!h.classList.contains('kx-hdpc')) h.classList.add('kx-hdpc');
    hdTimer();
    // номер: чорне коло з трубкою + «Або пишіть: TG · Viber»; у випадному вікні — картка контактів
    var first = $('.phones__item--first', h);
    if (first && !first._kx) {
      first._kx = 1;
      var ic = $('.phones__item-icon', first); if (ic) ic.insertAdjacentHTML('beforeend', IC_PH.replace('<svg ', '<svg class="kx-ph" '));
      var lk = $('.phones__item-link', first);
      if (lk) {
        var wrap = el('div', 'kx-pwrap'); lk.parentNode.insertBefore(wrap, lk); wrap.appendChild(lk);
        wrap.appendChild(el('div', 'kx-pmsg', HD.msg2 + ' <a href="' + TG + '" target="_blank" rel="noopener" style="background:#29A9EB">' + IC_TG + '</a><a href="' + VB + '" style="background:#7360F2">' + IC_VB + '</a>'));
      }
    }
    var dd = $('.phones__dropdown', h);
    if (dd && !$('.kx-mm-cb', dd)) {
      var p2 = $('.phones__list .j-phone-item', dd) || $('.j-phone-item', h);
      var tel = p2 ? decodeURIComponent(p2.getAttribute('href') || '').replace(/[^\d+]/g, '') : '+380934972005';
      dd.insertAdjacentHTML('afterbegin', hdBox(tel, p2 ? p2.textContent.trim() : '+38 (093) 497-20-05', false));
    }
    var cbl = $('.phones__callback-link', h); if (cbl && !cbl._kx) { cbl._kx = 1; cbl.textContent = HD.cb; }
    // графік — живий статус
    var tt = $('.timetable', h), tx = tt && $('.timetable__text', tt);
    if (tx) {
      // свій рядок графіка: «Будні 10:00–20:00 · Сб 10:00–18:00» (у RU Хорошоп додає порожні абзаци)
      var raw = tx.innerText, sh = hdStatusHTML(raw), w = $('.kx-hst-w', tt);
      var line = raw.split(/\n/).map(function (x) { return x.replace(/\u00a0/g, ' ').trim(); }).filter(Boolean).join(' · ').replace(/(^|· )([^\d\s:·][^:·]*?):\s*/g, '$1<b>$2</b> ');
      var hh = sh + '<div class="kx-tt">' + line + '</div>';
      if (!w) { w = el('div', 'kx-hst-w'); tt.insertBefore(w, tx); }
      if (w._kxH !== hh) { w.innerHTML = hh; w._kxH = hh; }
      if (!tt.classList.contains('kx-tt-on')) tt.classList.add('kx-tt-on');
    }
    // кошик — сумка
    var bi = $('.basket__icon', h); if (bi && !$('svg.kx-hi', bi)) bi.insertAdjacentHTML('afterbegin', HD_IC.bag);
    // пошук — підказка
    var si = $('.search__input', h); if (si && si.placeholder !== HD.srch) si.placeholder = HD.srch;
  }
  var hdTick = 0;
  function hdTimer() { if (hdTick) return; hdTick = setInterval(function () { try { pcHeader(); mHeader(); } catch (e) {} }, 60000); }
  // кнопки брендів/моделей угорі каталогу
  function cmCur(a) {
    var p = location.pathname.replace(/\/filter\/.*$/, '/');
    return !!a && (a.classList.contains('is-active') || !!a.getAttribute('href') && a.getAttribute('href').replace(/^https?:\/\/[^/]+/, '') == p);
  }
  // картинки Хорошопу дрібні (33 / 50 px) — беремо ту саму картинку більшого розміру, щоб на плитці була чіткою
  function cmSharp(box, k) {
    $$('img', box).forEach(function (i) {
      if (i._kxS) return; i._kxS = 1;
      var src = i.getAttribute('src') || '', m = src.match(/\/(\d+)x(\d+)(l\d+nn\d+)\//); if (!m) return;
      i.removeAttribute('srcset');
      i.setAttribute('src', src.replace(m[0], '/' + m[1] * k + 'x' + m[2] * k + m[3] + '/'));
    });
  }
  // фото моделей: якщо майже всі картинки в списку квадратні — це фото товарів, а не логотипи
  function cmPhotoMode(box) {
    var im = $$('img', box).filter(function (i) { return !i.classList.contains('kx-auto'); }); if (!im.length) return false;
    return im.filter(function (i) { return i.getAttribute('width') && i.getAttribute('width') == i.getAttribute('height'); }).length / im.length >= 0.8;
  }
  // Пункт без картинки в адмінці — беремо фото першого товару з цього розділу (кеш 7 днів). Картинка з адмінки має пріоритет.
  var CM_Q = [], CM_RUN = 0, cmObs = null;
  function cmPut(it, sel, src) {
    var b = $(sel, it); if (!b || $('img', b)) return;
    b.innerHTML = '';
    var im = el('img', 'kx-auto' + (sel == '.catalog-menu__image' ? ' catalog-menu__img' : '')); im.alt = ''; im.src = src;
    b.appendChild(im); it.classList.add('kx-cm-ph'); it.classList.remove('kx-cm-t');
  }
  function cmNext() {
    while (CM_RUN < 2 && CM_Q.length) (function (it) {
      CM_RUN++;
      getCat(it._kxU).then(function (h) {
        var c = parseCards(h).cards[0], i = c ? c.i : '';
        try { localStorage.setItem('kx-cmi-' + it._kxU, JSON.stringify({ at: Date.now(), i: i })); } catch (e) {}
        if (i) cmPut(it, it._kxSel, i);
      }).catch(function () {}).then(function () { CM_RUN--; cmNext(); });
    })(CM_Q.shift());
  }
  function cmAuto(it, a, sel) {
    if (it._kxA || $('img', it)) return;
    var u = (a && a.getAttribute('href')) || (it.classList.contains('kx-cm-cur') ? location.pathname.replace(/filter\/.*$/, '') : '');
    if (!u) return;
    it._kxA = 1; it._kxU = u.replace(/^https?:\/\/[^/]+/, ''); it._kxSel = sel;
    try { var c = JSON.parse(localStorage.getItem('kx-cmi-' + it._kxU) || 'null'); if (c && Date.now() - c.at < (c.i ? 7 : 1) * 864e5) { if (c.i) cmPut(it, sel, c.i); return; } } catch (e) {}
    if (!cmObs && window.IntersectionObserver) cmObs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { cmObs.unobserve(e.target); CM_Q.push(e.target); cmNext(); } }); }, { rootMargin: '150px' });
    if (cmObs) cmObs.observe(it); else { CM_Q.push(it); cmNext(); }
  }
  function mCatMenu() {
    var m = $('.catalog-menu.j-masonry-catalog-menu') || $('.catalog-menu'); if (!m) return;
    var box = $('.catalog-menu__content', m); if (!box) return;
    hdCss();
    var items = $$('.catalog-menu__item', box).filter(function (x) { return !x.classList.contains('kx-cm-all-i'); }); if (!items.length) return;
    if (!m.classList.contains('kx-cm')) m.classList.add('kx-cm');
    cmSharp(box, 3);
    var pm = cmPhotoMode(box);
    items.forEach(function (it) {
      var a = $('.catalog-menu__link', it); if (!a) return;
      if (!$('.catalog-menu__image', a)) { var t = $('.catalog-menu__text', a); a.insertBefore(el('div', 'catalog-menu__image', '<span class="kx-cm-tx">' + (t ? t.textContent.trim() : '') + '</span>'), a.firstChild); }
      var c = cmCur(a); if (it.classList.contains('kx-cm-cur') != c) it.classList.toggle('kx-cm-cur', c);
      var tx = !$('img', a); if (it.classList.contains('kx-cm-t') != tx) it.classList.toggle('kx-cm-t', tx);
      var ph = !!$('img.kx-auto', a) || (pm && !tx); if (it.classList.contains('kx-cm-ph') != ph) it.classList.toggle('kx-cm-ph', ph);
      if (tx) cmAuto(it, a, '.catalog-menu__image');
    });
    var all = $('.kx-cm-all-i', box);
    if (!all) {
      all = el('div', 'catalog-menu__item kx-cm-all-i', '<a class="kx-cm-all" href="#"><span class="kx-cm-b"></span><span class="catalog-menu__text">&nbsp;</span></a>');
      box.appendChild(all);
      $('a', all).addEventListener('click', function (e) { e.preventDefault(); m.classList.toggle('kx-cm-open'); mCatMenu(); });
    } else if (all !== box.lastElementChild) box.appendChild(all);
    var lbl = m.classList.contains('kx-cm-open') ? HD.less : HD.all + '<small>' + items.length + '</small>';
    var b = $('.kx-cm-b', all); if (b._kxH !== lbl) { b.innerHTML = lbl; b._kxH = lbl; }
    // поточний — у видиму частину стрічки (один раз)
    var cur = $('.kx-cm-cur', box);
    if (cur && !box._kxSc) { box._kxSc = 1; box.scrollLeft = Math.max(0, cur.offsetLeft - 16); }
  }
  function pcCatMenu() {
    var m = $('.children-pages-menu'); if (!m) return;
    var box = $('.children-pages-menu__content', m); if (!box) return;
    hdCss();
    var items = $$('.children-pages-menu__item', box); if (!items.length) return;
    if (!m.classList.contains('kx-cp')) m.classList.add('kx-cp');
    cmSharp(box, 3);
    var open = m.classList.contains('kx-cp-open'), pm = cmPhotoMode(box);
    items.forEach(function (it, i) {
      var a = $('.children-pages-menu__link', it);
      if (a && !$('.children-pages-menu__image', a)) { var tt = $('.children-pages-menu__text', a); a.insertBefore(el('div', 'children-pages-menu__image', '<span class="kx-cm-tx">' + (tt ? tt.textContent.trim() : '') + '</span>'), a.firstChild); }
      var c = cmCur(a); if (it.classList.contains('kx-cm-cur') != c) it.classList.toggle('kx-cm-cur', c);
      var t = !$('img', it); if (it.classList.contains('kx-cm-t') != t) it.classList.toggle('kx-cm-t', t);
      var ph = !!$('img.kx-auto', it) || (pm && !t); if (it.classList.contains('kx-cm-ph') != ph) it.classList.toggle('kx-cm-ph', ph);
      if (t) cmAuto(it, a, '.children-pages-menu__image');
      var hide = !open && i >= 16; if (it.classList.contains('kx-cm-hide') != hide) it.classList.toggle('kx-cm-hide', hide);
    });
    var b = $('.kx-cp-more', m);
    if (items.length <= 16) { if (b) b.remove(); return; }
    if (!b) {
      b = el('button', 'kx-cp-more'); b.type = 'button'; m.appendChild(b);
      b.addEventListener('click', function () { m.classList.toggle('kx-cp-open'); pcCatMenu(); });
    }
    var txt = open ? HD.less : HD.more + ' (' + items.length + ')'; if (b.textContent !== txt) b.textContent = txt;
  }
  // вибрані фільтри над товарами (телефон): один рядок чорних плашок + «Скинути все»
  function mActiveFilters() {
    $$('.active-filters').forEach(function (a) {
      if (a.closest('#filter') || a.closest('.catalog__group--sidebar')) return;
      hdCss();
      if (!a.classList.contains('kx-af')) a.classList.add('kx-af');
      var r = $('.kx-af-rst', a), href = location.pathname.replace(/filter\/.*$/, '');
      if (!$$('.active-filters__item .btn', a).length) { if (r) r.remove(); return; }
      if (!r) { r = el('a', 'kx-af-rst'); r.textContent = HD.reset; a.appendChild(r); }
      else if (r !== a.lastElementChild) a.appendChild(r);
      if (r.getAttribute('href') !== href) r.setAttribute('href', href);
    });
  }

  function run() {
    if (busy) return; busy = true;
    try { css(); } catch (e) {}
    [pcCheckout, mCheckout, pcCart, mCart, pcProduct, mProduct, stickyBar, mCards, pcCards, mMenu, mCart13, okPage, pcOkPage, mSubMenu, sizePage, kxSrchHook, mCatBtn, mFilter, pcFilter, mHeader, pcHeader, mCatMenu, pcCatMenu, mActiveFilters].forEach(function (f) { try { f(); } catch (e) { if (window.console) console.warn('[sk-checkout]', f.name, e); } });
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
