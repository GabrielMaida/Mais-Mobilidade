// App JS - Mais Mobilidade

document.addEventListener('DOMContentLoaded', () => {
  console.log('Mais Mobilidade initialized.');

  // Suporte a fechamento automático de itens do FAQ quando outro abre (opcional accordion refinado)
  const faqDetails = document.querySelectorAll('.faq-item details');
  faqDetails.forEach((targetDetail) => {
    targetDetail.addEventListener('toggle', () => {
      if (targetDetail.open) {
        faqDetails.forEach((detail) => {
          if (detail !== targetDetail) {
            detail.removeAttribute('open');
          }
        });
      }
    });
  });
});
