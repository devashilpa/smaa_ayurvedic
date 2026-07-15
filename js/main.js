$(window).on('load', function () {
  $('#loadingScreen').addClass('hidden');
  setTimeout(function () {
    $('#loadingScreen').remove();
  }, 600);
});

$(window).on('scroll', function () {
  $('.navbar').toggleClass('scrolled', $(this).scrollTop() > 50);
  $('#scrollTopBtn').toggleClass('show', $(this).scrollTop() > 500);
});

$('#scrollTopBtn').on('click', function () {
  $('html, body').animate({ scrollTop: 0 }, 600);
});

$('a[href^="#"]').on('click', function (e) {
  const target = $($(this).attr('href'));
  if (target.length) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: target.offset().top - 70 }, 700);
  }
});

AOS.init({
  duration: 900,
  once: true,
  easing: 'ease-out-cubic'
});

const testimonials = $('.testimonial-card');
let currentTestimonial = 0;
setInterval(function () {
  testimonials.removeClass('active');
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  testimonials.eq(currentTestimonial).addClass('active');
}, 5000);

$('.gallery-item a').on('click', function (e) {
  e.preventDefault();
  const src = $(this).data('src');
  $('#lightbox-img').attr('src', src);
  $('#lightbox').addClass('show');
});

$('#lightbox').on('click', function () {
  $(this).removeClass('show');
});

const counterElements = document.querySelectorAll('.counter-number');
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = Number(el.getAttribute('data-target'));
      let current = 0;
      const duration = 1600;
      const increment = Math.ceil(target / (duration / 16));
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          el.textContent = `${target}+`;
          clearInterval(timer);
        } else {
          el.textContent = `${current}+`;
        }
      }, 16);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.7 });

counterElements.forEach(counter => observer.observe(counter));

const buyButtons = document.querySelectorAll('.product-card .btn');
const modalElement = document.getElementById('buyModal');
const productModal = new bootstrap.Modal(modalElement);
const modalProductName = document.getElementById('modalProductName');
const modalProductDescription = document.getElementById('modalProductDescription');
const modalFeaturedImage = document.getElementById('modalFeaturedImage');
const inquiryFormWrapper = document.getElementById('inquiryFormWrapper');
const inquiryForm = document.getElementById('inquiryForm');
const selectedOptionInput = document.getElementById('selectedOption');

buyButtons.forEach(button => {
  button.addEventListener('click', function (e) {
    e.preventDefault();
    const card = this.closest('.product-card');
    const title = card.querySelector('h3').textContent;
    const description = card.querySelector('p').textContent;
    const image = card.querySelector('img').src;

    modalProductName.textContent = title;
    modalProductDescription.textContent = description;
    modalFeaturedImage.src = image;
    modalFeaturedImage.alt = title;
    inquiryFormWrapper.classList.remove('show');
    inquiryForm.reset();
    selectedOptionInput.value = '';
    productModal.show();
  });
});

document.querySelectorAll('.modal-option-card').forEach(optionCard => {
  optionCard.addEventListener('click', function () {
    selectedOptionInput.value = this.dataset.option;
    inquiryFormWrapper.classList.add('show');
    inquiryFormWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

inquiryForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const successMessage = document.createElement('div');
  successMessage.className = 'form-success';
  successMessage.textContent = 'Thank you! Our wellness consultant will contact you shortly.';
  inquiryFormWrapper.appendChild(successMessage);
  setTimeout(() => {
    successMessage.remove();
    inquiryForm.reset();
    inquiryFormWrapper.classList.remove('show');
    selectedOptionInput.value = '';
  }, 3000);
});
