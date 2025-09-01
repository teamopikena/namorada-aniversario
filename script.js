// JavaScript para a funcionalidade da carta animada

const container = document.querySelector('.container');
const cardContent = document.getElementById('card-content');
const enterSiteButton = document.getElementById('enter-site-button');

// Garante que os elementos existem antes de adicionar eventos
if (container && cardContent && enterSiteButton) {
    container.addEventListener('click', function() {
        if (!container.classList.contains('open')) {
            container.classList.add('open');
            setTimeout(() => {
                cardContent.classList.remove('hidden');
                cardContent.classList.add('active');
            }, 700);
        }
    });

    enterSiteButton.addEventListener('click', function(event) {
        event.stopPropagation();
        container.style.opacity = '0';
        setTimeout(() => {
            window.location.href = 'index2.html';
        }, 700);
    });
}