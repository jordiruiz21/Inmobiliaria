
// Cambiar imagen de fondo banner
$(document).ready(function() {
  const $bg = $('#elige-bg');
  const originalBg = 'Assets/image_banner.jpg';
  let currentBg = originalBg;

  $('.property-card').on('mouseenter', function() {
    const newBg = $(this).data('bg');
    if (newBg !== currentBg) {
      $bg.css('background-image', `url(${newBg})`);
      currentBg = newBg;
    }
  });

  $('.elige-futuro').on('mouseleave', function() {
    $bg.css('background-image', `url(${originalBg})`);
    currentBg = originalBg;
  });
});


// Menu overlay

$(document).ready(function() {
  $('.menu-toggle').on('click', function(e) {
    e.preventDefault();
    $('.side-menu').addClass('active');
    $('.menu-overlay').addClass('active');
    $('body').css('overflow', 'hidden'); 
  });

  $('.close-btn').on('click', function() {
    $('.side-menu').removeClass('active');
    $('.menu-overlay').removeClass('active');
    $('body').css('overflow', '');
  });

  $('.menu-overlay').on('click', function() {
    $('.side-menu').removeClass('active');
    $('.menu-overlay').removeClass('active');
    $('body').css('overflow', '');
  });
});


// Parallax

$(window).on("scroll", function () {
  const section = $(".parallax-section");
  const bg = $(".parallax-section .parallax-bg");

  const sectionTop = section.offset().top;
  const scrollTop = $(window).scrollTop();
  const windowHeight = $(window).height();

  if (scrollTop + windowHeight > sectionTop && scrollTop < sectionTop + section.outerHeight()) {
    const offset = scrollTop - sectionTop;
    bg.css("transform", `translateY(${offset * 0.2}px)`);
  }
});



$(document).ready(function () {

   
    $("#menuToggle").on("click", function () {
        $("#mobileMenu").addClass("active");
        $(".mobile-menu-overlay").addClass("active");
        $("body").css("overflow", "hidden"); 
    });

    
    $("#closeMenu, .mobile-menu-overlay").on("click", function () {
        $("#mobileMenu").removeClass("active");
        $(".mobile-menu-overlay").removeClass("active");
        $("body").css("overflow", "auto");
    });

});
