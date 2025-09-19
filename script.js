/* script.js
   Fungsionalitas sederhana:
   - Open WhatsApp with prefilled message
   - Hamburger toggle for mobile
   - Simple testimonial carousel
   - Smooth scroll for internal links
*/

// Ubah nomor berikut sesuai nomor WhatsApp Anda (format internasional tanpa +, misal: 62812xxxx)
const 6281276924544 = "62812xxxxxxxx"; // <-- ganti dengan nomor Anda (contoh: 6281234567890)
const DEFAULT_MESSAGE = encodeURIComponent("Halo Wingko Wingky, saya ingin memesan:");

document.addEventListener('DOMContentLoaded', function(){
  // Set current year
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  // WA buttons
  const waBtns = document.querySelectorAll('#waBtn, #heroOrder, #orderNow');
  waBtns.forEach(btn => {
    btn.addEventListener('click', () => openWhatsApp('Halo, saya ingin memesan Wingko Wingky. Terima kasih!'));
  });

  // WA link in footer
  const waLinkEl = document.getElementById('waLink');
  waLinkEl.setAttribute('href', `https://wa.me/${6281276924544}`);
  waLinkEl.textContent = formatPhoneDisplay(6281276924544);

  // Hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('mainNav');
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Smooth scroll for internal nav links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav if open
        if(nav.classList.contains('open')) nav.classList.remove('open');
      }
    });
  });

  // TESTIMONIAL CAROUSEL
  initTestimonialCarousel();
});

/* Open WhatsApp with message */
function openWhatsApp(customText){
  const message = encodeURIComponent(customText || "Halo, saya mau pesan Wingko Wingky.");
  const url = `https://wa.me/${6281276924544}?text=${message}`;
  window.open(url, '_blank');
}

/* Small util to prettify phone display like 0812-xxxx */
function formatPhoneDisplay(num){
  // if number starts with 62 replace with 0
  if(num.startsWith('62')) return '0' + num.slice(2);
  return num;
}

/* Simple carousel for testimonials */
function initTestimonialCarousel(){
  const track = document.querySelector('.carousel-track');
  if(!track) return;
  const slides = Array.from(track.children);
  let index = 0;

  const prevBtn = document.getElementById('prevTesti');
  const nextBtn = document.getElementById('nextTesti');

  function update(){
    const width = slides[0].getBoundingClientRect().width + 20; // gap
    track.style.transform = `translateX(-${index * width}px)`;
  }

  prevBtn.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    update();
  });
  nextBtn.addEventListener('click', () => {
    index = Math.min(slides.length - 1, index + 1);
    update();
  });

  // Optional: auto-play
  let autoplay = setInterval(() => {
    index = (index + 1) % slides.length;
    update();
  }, 6000);

  // Pause on hover
  track.addEventListener('mouseover', () => clearInterval(autoplay));
  track.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => {
      index = (index + 1) % slides.length;
      update();
    }, 6000);
  });

  // initial update
  window.addEventListener('resize', update);
  update();
}
