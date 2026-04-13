/* =============================================
   RIBCA ASODU — PORTFOLIO
   script.js — jQuery & Bootstrap JS
   ============================================= */

$(document).ready(function () {

  /* ---- NAVBAR SCROLL EFFECT ---- */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('#mainNav').addClass('scrolled');
    } else {
      $('#mainNav').removeClass('scrolled');
    }
  });

  /* ---- ACTIVE NAV LINK ON SCROLL ---- */
  const sections = $('section, header');
  $(window).on('scroll', function () {
    let scrollPos = $(this).scrollTop() + 80;
    sections.each(function () {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr('id');
      if (scrollPos >= top && scrollPos < bottom) {
        $('.nav-link').removeClass('active');
        $(`.nav-link[href="#${id}"]`).addClass('active');
      }
    });
  });

  /* ---- SMOOTH SCROLL FOR NAV LINKS ---- */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 70 }, 500);
      // Close mobile navbar if open
      $('#navMenu').collapse('hide');
    }
  });

  /* ---- BOOTSTRAP TOOLTIPS INIT ---- */
  const tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipEls.forEach(el => new bootstrap.Tooltip(el, { trigger: 'hover' }));

  /* ---- BOOTSTRAP POPOVERS INIT ---- */
  const popoverEls = document.querySelectorAll('[data-bs-toggle="popover"]');
  popoverEls.forEach(el => new bootstrap.Popover(el));

  /* ---- PROJECT MODAL LAUNCHER ---- */
  $(document).on('click', '.project-launcher', function () {
    const title = $(this).data('project-title');
    const desc  = $(this).data('project-desc');
    $('#projectModalLabel').text(title);
    $('#projectModalText').html(`
      <p style="color:#9095a8;line-height:1.75;">${desc}</p>
    `);
    const modal = new bootstrap.Modal(document.getElementById('projectModal'));
    modal.show();
  });

  /* ---- THANKS MODAL (jQuery trigger) ---- */
  $('#thanksBtn').on('click', function () {
    const thanksModal = new bootstrap.Modal(document.getElementById('thanksModal'));
    thanksModal.show();
  });

  /* ---- CONTACT FORM SUBMIT ---- */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const email = $('#email').val().trim();
    const message = $('#message').val().trim();

    if (!email || !email.includes('@')) {
      $('#email').addClass('is-invalid').removeClass('is-valid');
      return;
    } else {
      $('#email').removeClass('is-invalid').addClass('is-valid');
    }

    if (!message) {
      $('#message').addClass('is-invalid');
      return;
    } else {
      $('#message').removeClass('is-invalid');
    }

    // Show success
    $('#formMsg').fadeIn(400);
    setTimeout(function () {
      $('#formMsg').fadeOut(600);
    }, 4000);

    // Reset
    $('#contactForm')[0].reset();
    $('#email, #message').removeClass('is-valid is-invalid');
    $('#name').val('Ribca Asodu').addClass('is-valid');
  });

  /* ---- TOGGLE SKILLS ---- */
  $('.toggle-skills').on('click', function () {
    $('#skillWrap').slideToggle(350);
    $(this).text($(this).text() === 'Toggle Skills' ? 'Show Skills' : 'Toggle Skills');
  });

  /* ---- HOVER BUTTON (jQuery Demo) ---- */
  $('.hover-btn').on('mouseenter', function () {
    $('#hoverNote').removeClass('d-none').hide().fadeIn(300);
  }).on('mouseleave', function () {
    setTimeout(function () {
      $('#hoverNote').fadeOut(300, function () {
        $(this).addClass('d-none');
      });
    }, 1800);
  });

  /* ---- SCROLL REVEAL ANIMATION ---- */
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        $(entry.target).addClass('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Add reveal class and observe
  $('section .dark-card, section .project-card, section .tl-item, section .ci-item').each(function (i) {
    $(this).addClass('reveal').css('transition-delay', (i * 0.06) + 's');
    revealObserver.observe(this);
  });

  /* ---- SKILL BAR ANIMATION ON SCROLL ---- */
  const skillObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        $(entry.target).find('.progress-bar').each(function () {
          const w = $(this).css('width');
          $(this).css('width', '0').animate({ width: w }, 1200);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  $('#skillWrap').each(function () {
    skillObserver.observe(this);
  });

});
