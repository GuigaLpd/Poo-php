document.addEventListener('DOMContentLoaded', () => {
    const faqList = document.getElementById('faqList');
    const faqItems = Array.from(document.querySelectorAll('.faq-item'));
    const questions = Array.from(document.querySelectorAll('.question'));
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const searchInput = document.getElementById('search');
  
    // função que atualiza visibilidade com base em filtro + busca
    function applyFilters() {
      const activeFilterBtn = document.querySelector('.filter-btn.active');
      const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
      const query = searchInput.value.trim().toLowerCase();
  
      faqItems.forEach(item => {
        const category = item.dataset.category;
        const questionText = item.querySelector('.question').textContent.toLowerCase();
  
        const matchesFilter = (activeFilter === 'all') || (category === activeFilter);
        const matchesSearch = query === '' || questionText.includes(query);
  
        if (matchesFilter && matchesSearch) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    }
  
    // toggle resposta ao clicar na pergunta
    questions.forEach(q => {
      q.addEventListener('click', () => {
        const item = q.closest('.faq-item');
        const answer = item.querySelector('.answer');
        const isOpen = item.classList.contains('open');
  
        // apenas alterna este item (mantém outros como estão). se quiser fechar os outros, descomente abaixo.
        // faqItems.forEach(i => i.classList.remove('open'));
  
        if (isOpen) {
          item.classList.remove('open');
          q.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('open');
          q.setAttribute('aria-expanded', 'true');
        }
      });
    });
  
    // filtros (botões)
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // troca classe active
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
  
        // aplica filtro combinado com busca
        applyFilters();
      });
    });
  
    // busca: atualiza enquanto digita
    searchInput.addEventListener('input', () => {
      applyFilters();
    });
  
    // inicializa (mostra todos)
    applyFilters();
  });
  