const hamburgerButton = document.querySelector('.hamburger-menu-button');
const menu = document.querySelector('.menu');

hamburgerButton.addEventListener('click', function() {
    this.classList.toggle('active');
    menu.classList.toggle('active');
});

 var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      freeMode: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
    

  


  



