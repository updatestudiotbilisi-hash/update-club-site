'use strict';

const AdminKPI = (() => {
  const number = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
  const fmt = value => value == null ? '—' : number.format(value);
  const gel = value => value == null ? '—' : fmt(value) + ' GEL';
  const monthName = value => new Date(value + '-01T12:00:00').toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });
  const date = value => value.split('-').reverse().join('.');
  const $ = id => document.getElementById(id);
  const escape = value => String(value).replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const knownNames = {
    'nina-shartava': 'Нина Шартава',
    'anastasia-saralidze': 'Анастасия Саралидзе',
    'kristina-kardava': 'Кристина Кардава',
    'svetlana-demkina': 'Светлана Демкина'
  };
  async function decrypt(url, password) {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error('Report unavailable');
    const enc = await response.json();
    const bytes = value => Uint8Array.from(atob(value), char => char.charCodeAt(0));
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(enc.salt), iterations: enc.iterations, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(enc.iv) }, key, bytes(enc.data))));
  }
  function personCard(row, management) {
    const link = management ? '<a class="kpi-cabinet" href="personal/' + escape(row.slug) + '/">Личный кабинет ↗</a>' : '';
    const breakdown = row.products.map(product =>
      '<li><span>' + escape(product.category) + '</span><strong>' + gel(product.amount) + '</strong><small>' + fmt(product.purchases) + ' продаж в зачёте</small></li>').join('');
    const bonus = row.bonus ? gel(row.bonus.total) : '—';
    const detail = row.bonus ? gel(row.bonus.service) + ' за услуги + ' + gel(row.bonus.sales) + ' с продаж' : 'Учётная запись владельца';
    return '<article class="kpi-person"><header><div><h3>' + escape(row.name) + '</h3>' +
      (row.owner ? '<p>Владелец</p>' : '') + '</div>' + link + '</header>' +
      '<div class="kpi-stats">' + [
        ['Записано на этот месяц', fmt(row.booked)], ['Визиты состоялись', fmt(row.arrived)],
        ['Оплаченные услуги', fmt(row.services)], ['Оплаченные продажи в зачёте', gel(row.sales)],
        ['Смены по графику', fmt(row.shifts)],
        ['Часы по графику', fmt(row.hours)]
      ].map(([label,value]) => '<div><span>' + label + '</span><strong>' + value + '</strong></div>').join('') +
      '</div><ul class="kpi-products">' + breakdown + '</ul>' +
      '<div class="kpi-pay"><span>Расчётная премия</span><strong>' + bonus + '</strong><small>' + detail + '</small></div>' +
      (row.adjustments?.services || row.adjustments?.sales ? '<p class="kpi-note">В итог уже включена согласованная корректировка: ' +
        (row.adjustments.services ? fmt(row.adjustments.services) + ' услуг (' + gel(row.adjustments.serviceBonus) + ' премии)' : '') +
        (row.adjustments.services && row.adjustments.sales ? '; ' : '') +
        (row.adjustments.sales ? 'доля совместных продаж ' + gel(row.adjustments.sales) + ' (' + gel(row.adjustments.salesBonus) + ' премии)' : '') +
        '. Повторно прибавлять эти суммы не нужно.</p>' : '') +
      (row.pending ? '<p class="kpi-note">Услуг на сверке оплаты: ' + fmt(row.pending) + '.</p>' : '') + '</article>';
  }
  function renderAccess(root, access) {
    if (!Array.isArray(access) || !access.length) return;
    const panel = document.createElement('details');
    panel.id = 'administrator-access';
    panel.className = 'kpi-method kpi-access';
    const summary = document.createElement('summary');
    summary.textContent = 'Доступы к личным кабинетам';
    const intro = document.createElement('p');
    intro.textContent = 'Именная ссылка открывает нужный кабинет. Для входа введите личный пароль.';
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    const list = document.createElement('div');
    list.className = 'kpi-people';
    for (const { name, slug, password } of access) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) continue;
      const card = document.createElement('article');
      card.className = 'kpi-person';
      const title = document.createElement('h3');
      title.textContent = name;
      const link = document.createElement('a');
      link.href = 'personal/' + slug + '/';
      link.className = 'kpi-cabinet';
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Открыть кабинет ↗';
      const label = document.createElement('label');
      label.textContent = 'Личный пароль';
      const field = document.createElement('input');
      field.type = 'password';
      field.readOnly = true;
      field.autocomplete = 'off';
      field.value = password;
      label.append(field);
      const buttons = document.createElement('div');
      buttons.className = 'kpi-access-actions';
      const button = (caption, action) => {
        const element = document.createElement('button');
        element.type = 'button';
        element.className = 'outline';
        element.textContent = caption;
        element.onclick = action;
        buttons.append(element);
        return element;
      };
      const copy = async (value, label) => {
        try {
          await navigator.clipboard.writeText(value);
          status.textContent = label + ' скопирован.';
        } catch {
          status.textContent = 'Скопируйте данные вручную.';
        }
      };
      const reveal = button('Показать пароль', () => {
        const show = field.type === 'password';
        field.type = show ? 'text' : 'password';
        reveal.textContent = show ? 'Скрыть пароль' : 'Показать пароль';
      });
      button('Копировать пароль', () => copy(password, 'Пароль'));
      button('Копировать ссылку', () => copy(link.href, 'Адрес кабинета'));
      card.append(title, link, label, buttons);
      list.append(card);
    }
    panel.append(summary, intro, status, list);
    panel.addEventListener('toggle', () => {
      if (!panel.open) {
        for (const field of list.querySelectorAll('input')) {
          field.type = 'password';
          field.closest('article').querySelector('button').textContent = 'Показать пароль';
        }
        status.textContent = '';
      }
    });
    root.append(panel);
  }
  function render(root, data, management) {
    const draw = month => {
      const entry = data.months.find(item => item.month === month) || data.months[0];
      if (!entry) return;
      const remaining = entry.next == null ? 'Достигнута высшая ступень' :
        'До ступени ' + fmt(entry.next) + ' — ещё ' + fmt(entry.next - entry.studioVisits) + ' визитов';
      const rates = data.thresholds.map((rate, index) => {
        const next = data.thresholds[index + 1];
        const band = next ? fmt(rate.from) + '–' + fmt(next.from - 1) : 'От ' + fmt(rate.from);
        return '<li' + (rate.from === entry.tier.from ? ' class="current"' : '') + '><strong>' + band + '</strong><span>' +
          (rate.from ? gel(rate.service) + ' за услугу · ' + fmt(rate.percent) + '% с продаж' : 'Только оклад') + '</span></li>';
      }).join('');
      $('kpi-detail').innerHTML =
        '<div class="kpi-progress"><div><small>Закрытые коммерческие визиты студии</small><strong>' + fmt(entry.studioVisits) + '</strong><span>' + remaining + '</span></div>' +
        (!management ? '<div class="kpi-premium-hero"><small>Ваша расчётная премия</small><strong>' + gel(entry.people[0]?.bonus?.total) + '</strong><span>' + (entry.closed ? 'Итог за выбранный месяц' : 'Предварительно · месяц ещё продолжается') + '</span></div>' : '') + '<ul aria-label="Ступени мотивации">' + rates + '</ul></div>' +
        '<p class="kpi-note">' + (entry.closed ? 'Закрытый месяц' : 'Предварительный расчёт') + ' · по ' + date(entry.through) + ' включительно.</p>' +
        '<div class="kpi-people">' + entry.people.map(person => personCard(person, management)).join('') + '</div>' +
        (management && entry.unmatched ? '<p class="kpi-note">Поступления на сверке продавца или категории: ' + gel(entry.unmatched) + '.</p>' : '') +
        '<details class="kpi-method" open><summary>Как считается премия</summary>' +
        entry.people.filter(person => person.bonus).map(person => '<div class="kpi-formula">' + (management ? '<h3>' + escape(person.name) + '</h3>' : '') + '<p><b>За оказанные услуги</b><strong>' + fmt(person.services) + ' услуг × ' + gel(entry.tier.service) + ' = ' + gel(person.bonus.service) + '</strong></p><p><b>С личных продаж</b><strong>' + gel(person.sales) + ' × ' + fmt(entry.tier.percent) + '% = ' + gel(person.bonus.sales) + '</strong><small>Товары, абонементы, депозиты и сертификаты; за вычетом возвратов.</small></p><p><b>Итого премия</b><strong>' + gel(person.bonus.service) + ' + ' + gel(person.bonus.sales) + ' = ' + gel(person.bonus.total) + '</strong></p></div>').join('') + '<p>Итог месяца определяет ставку для всего месяца. В общий порог входят состоявшиеся коммерческие визиты студии, включая онлайн. Личная премия учитывает услуги по записям, созданным под вашим аккаунтом, после посещения и полной оплаты. Две оплаченные услуги дают две выплаты.</p>' +
        '<p>Комиссия считается по оплаченным товарам, абонементам, депозитам и сертификатам у продавца, указанного в Altegio, за вычетом возвратов. Визит относится к месяцу посещения, продажа — к месяцу оплаты.</p></details>';
    };
    root.innerHTML = '<div class="kpi-heading"><div><p class="eyebrow">МОТИВАЦИЯ</p><h2>' + (management ? 'Записи, продажи и премия' : 'Личный кабинет<br>' + escape(data.months[0]?.people[0]?.name || 'Администратор')) + '</h2></div>' +
      (management && data.access?.length ? '<a id="kpi-access-link" class="kpi-cabinet" href="#administrator-access">Доступы ↘</a>' : '') +
      '<div><label for="kpi-month">Месяц</label><select id="kpi-month"></select></div></div><div id="kpi-detail"></div>';
    for (const entry of data.months) $('kpi-month').add(new Option(monthName(entry.month), entry.month));
    $('kpi-month').onchange = event => draw(event.target.value);
    draw(data.months[0]?.month);
    if (management) {
      const accessSection = $('administrator-access-section');
      accessSection.replaceChildren();
      renderAccess(accessSection, data.access);
      accessSection.hidden = !accessSection.hasChildNodes();
      const shortcut = $('kpi-access-link');
      if (shortcut) shortcut.onclick = () => { $('administrator-access').open = true; };
    }
  }
  function setupDocuments(password) {
    const section = document.createElement('section');
    section.className = 'kpi-documents';
    section.innerHTML = '<p class="eyebrow">ДОКУМЕНТЫ</p><h2>Всё о работе и премии</h2><p>Откройте документ, чтобы прочитать его полностью.</p><div class="kpi-document-buttons"><button type="button" class="outline" data-document="regulation">Регламент администратора ↗</button><button type="button" class="outline" data-document="bonus">Как считается премия ↗</button></div><p role="status" class="document-status"></p>';
    $('personal-report').append(section);
    const dialog = document.createElement('dialog');
    dialog.className = 'kpi-document-viewer';
    dialog.innerHTML = '<div class="document-toolbar"><h2></h2><button type="button" class="outline" data-close>Закрыть ×</button></div><div class="document-navigation"><button type="button" class="outline" data-prev>← Назад</button><span aria-live="polite"></span><button type="button" class="outline" data-zoom>Увеличить</button><button type="button" class="outline" data-next>Далее →</button></div><div class="document-page"><img draggable="false" alt=""></div>';
    document.body.append(dialog);
    let documents, active, page = 0;
    const picture = dialog.querySelector('img');
    const previous = dialog.querySelector('[data-prev]');
    const next = dialog.querySelector('[data-next]');
    function showPage() {
      picture.src = active.pages[page];
      picture.alt = active.title + ', страница ' + (page + 1);
      dialog.querySelector('.document-navigation span').textContent = (page + 1) + ' / ' + active.pages.length;
      previous.disabled = page === 0;
      next.disabled = page === active.pages.length - 1;
      dialog.querySelector('.document-page').scrollTop = 0;
    }
    previous.onclick = () => { if (page > 0) { page--; showPage(); } };
    next.onclick = () => { if (page < active.pages.length - 1) { page++; showPage(); } };
    dialog.querySelector('[data-zoom]').onclick = event => { const zoomed = picture.classList.toggle('zoomed'); event.currentTarget.textContent = zoomed ? 'По ширине' : 'Увеличить'; };
    dialog.querySelector('[data-close]').onclick = () => dialog.close();
    dialog.addEventListener('close', () => { picture.removeAttribute('src'); document.body.classList.remove('reading-document'); });
    dialog.addEventListener('contextmenu', event => event.preventDefault());
    dialog.addEventListener('dragstart', event => event.preventDefault());
    dialog.addEventListener('copy', event => event.preventDefault());
    for (const button of section.querySelectorAll('[data-document]')) button.onclick = async () => {
      const status = section.querySelector('.document-status');
      button.disabled = true;
      status.textContent = 'Открываем документ…';
      try {
        documents ||= await decrypt('documents.enc.json', password);
        active = documents.documents.find(item => item.id === button.dataset.document);
        if (!active?.pages.length) throw new Error('Missing document');
        page = 0;
        dialog.querySelector('h2').textContent = active.title;
        showPage();
        dialog.showModal();
        document.body.classList.add('reading-document');
        status.textContent = '';
      } catch { status.textContent = 'Не удалось открыть документ. Попробуйте ещё раз.'; }
      finally { button.disabled = false; }
    };
  }
  if ($('personal-login')) {
    const slug = location.pathname.split('/').filter(Boolean).at(-1);
    $('personal-name').textContent = knownNames[slug] || 'Аналитика администратора';
    $('personal-login').onsubmit = async event => {
      event.preventDefault();
      const input = $('personal-password');
      const button = event.currentTarget.querySelector('button');
      button.disabled = true;
      $('personal-error').textContent = 'Проверяем пароль…';
      try {
        const data = await decrypt('data.enc.json', input.value);
        render($('motivation'), data, false);
        setupDocuments(input.value);
        input.value = '';
        $('personal-error').textContent = '';
        $('lock').hidden = true;
        $('personal-report').hidden = false;
      } catch {
        $('personal-error').textContent = 'Не удалось открыть кабинет. Проверьте пароль.';
      } finally {
        button.disabled = false;
      }
    };
    $('personal-logout').onclick = () => location.reload();
  }
  return { decrypt, render };
})();
