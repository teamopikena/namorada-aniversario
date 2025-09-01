document.addEventListener('DOMContentLoaded', () => {

  const openModalButtons = document.querySelectorAll('.open-modal-btn');
  const closeModalButtons = document.querySelectorAll('.close-btn');

  // Adiciona evento de clique para abrir modais
  openModalButtons.forEach(button => {
    button.addEventListener('click', () => {
      const modalId = button.getAttribute('data-modal-id');
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.style.display = 'flex';
      }
    });
  });

  // Adiciona evento de clique para fechar modais
  const closeAllModals = () => {
    document.querySelectorAll('.modal').forEach(modal => {
      modal.style.display = 'none';
      const iframe = modal.querySelector('iframe');
      if (iframe && iframe.src.includes('youtube.com')) {
        const originalSrc = iframe.src;
        iframe.src = '';
        iframe.src = originalSrc;
      }
    });
  };

  closeModalButtons.forEach(button => {
    button.addEventListener('click', closeAllModals);
  });

  // Fecha o modal se o usuário clicar fora da caixa de conteúdo
  window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
      closeAllModals();
    }
  });

});