(() => {
  const controls = document.querySelector('.cert-controls');
  const query = controls.querySelector('input');
  const filters = [...controls.querySelectorAll('[data-type]')];
  const results = [...document.querySelectorAll('.cert-grid article')];
  const status = controls.querySelector('[role=status]');
  let type='all';
  function update() {
    let count=0;
    const terms=query.value.toLowerCase().trim().split(/\s+/);
    filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.type===type)));
    for(const card of results){
      const content=card.textContent.toLowerCase();
      card.hidden=(type!=='all' && card.dataset.category!==type) || !terms.every(word=>content.includes(word));
      if(!card.hidden) count++;
    }
    status.textContent=count ? count+' of '+results.length+' certificates' : 'No matches. Clear your search or choose another category.';
  }
  query.addEventListener('input',update);
  filters.forEach(btn=>btn.addEventListener('click',()=>{type=btn.dataset.type;update()}));
  controls.hidden=false;
  update();
})();
