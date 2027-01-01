(() => {
  const clock = document.querySelector('#local-time');
  if (clock) {
    const formatter = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Colombo', hour: 'numeric', minute: '2-digit' });
    const tick = () => {
      const now = new Date();
      clock.dateTime = now.toISOString();
      clock.textContent = formatter.format(now);
    };
    tick();
    setInterval(tick, 10000);
  }

  const copy = document.querySelector('.copy-email');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    let timer;
    copy.addEventListener('click', async () => {
      const email = document.querySelector('[data-draft-address]').dataset.draftAddress;
      try {
        await navigator.clipboard.writeText(email);
        copy.textContent = 'Copied!';
      } catch {
        copy.textContent = 'Select the address to copy';
      }
      document.querySelector('#copy-status').textContent = copy.textContent;
      clearTimeout(timer);
      timer = setTimeout(() => {copy.textContent = 'Copy email';}, 3000);
    });
  }

  const search = document.querySelector('.catalog-search');
  if (!search) return;
  const input = search.querySelector('input');
  const clear = search.querySelector('button');
  const status = search.querySelector('[role=status]');
  const groups = [...document.querySelectorAll('.work-catalog > section')].map(section => ({
    section,
    link: document.querySelector(`.work-catalog-heading [href="#${section.id}"]`),
    items: [...section.querySelectorAll('article, .catalog-cases li')].map(el => ({
      el, text: [el.textContent, el.dataset.keywords, section.querySelector('h2').textContent].join(' ').toLowerCase()
    }))
  }));
  function update() {
    const query = input.value.toLowerCase().trim();
    const tokens = query.split(/\s+/);
    let count = 0;
    for (const { section, link, items } of groups) {
      const before = count;
      for (const { el, text } of items) {
        el.hidden = !tokens.every(token => text.includes(token));
        if (!el.hidden) count++;
      }
      section.hidden = link.hidden = before === count;
    }
    clear.hidden = !query;
    status.textContent = count ? count + (count === 1 ? ' entry' : ' entries') : 'No matches. Try a shorter search.';
  }
  search.hidden = false;
  input.addEventListener('input', update);
  clear.addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
  });
  update();
})();
