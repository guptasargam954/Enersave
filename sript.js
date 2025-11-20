document.addEventListener('DOMContentLoaded', () => {
  
  const menuButton = document.getElementById('menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  if (menuButton && mobileMenu && menuIcon && closeIcon) {
    menuButton.addEventListener('click', () => {
      
      mobileMenu.classList.toggle('hidden');
      
      menuIcon.classList.toggle('hidden');
      closeIcon.classList.toggle('hidden');
    });
  }

  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
  
  const marqueeContent = document.querySelector('.marquee-content');
  if (marqueeContent) {
    marqueeContent.innerHTML += marqueeContent.innerHTML;
  }
});
