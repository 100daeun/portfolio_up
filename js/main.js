//visual
function adjustTextPath() {
  var width = $(window).width();
  var path = $('#ellipsePath');
  var textPath = $('textPath');

  if (width <= 385) {
    $('textPath').attr('startOffset', '10%');
    path.attr('d', 'M 35, -10 A 220,80 0 0,1 750,100');
  } else if (width <= 465) {
    $('textPath').attr('startOffset', '10%');
    path.attr('d', 'M 45, 10 A 220,80 0 0,1 750,100');
  } else if (width <= 585) {
    $('textPath').attr('startOffset', '8%');
    path.attr('d', 'M 45, -20 A 220,80 0 0,1 750,100');
  } else if (width <= 976) {
    $('textPath').attr('startOffset', '9%');
    path.attr('d', 'M 50, 20 A 220,80 0 0,1 750,100');
  } else if (width <= 1185) {
    $('textPath').attr('startOffset', '19%');
    path.attr('d', 'M 50, 120 A 220,80 0 0,1 750,100');
  } else if (width <= 1385) {
    $('textPath').attr('startOffset', '16%');
    path.attr('d', 'M 55, 90 A 220,80 0 0,1 750,100');
  } else if (width <= 1585) {
    $('textPath').attr('startOffset', '11%');
    path.attr('d', 'M 40, 60 A 220,80 0 0,1 750,100');
  } else {
    $('textPath').attr('startOffset', '9%');
    path.attr('d', 'M 50, 20 A 220,80 0 0,1 750,100');
  }
}

$(document).ready(function () {
  adjustTextPath();
  $(window).resize(adjustTextPath);
});


//visual svg
// data-order 순서대로 정렬
const symbols = gsap.utils.toArray(".symbol").sort((a, b) => {
  return a.dataset.order - b.dataset.order;
});

symbols.forEach((symbol, index) => {
  const tl = gsap.timeline({
    delay: 2 + (index * 0.2)
  });

  tl.from(symbol, {
    y: -500,
    opacity: 0,
    duration: 1.2,
    ease: "bounce.out"
  });

  tl.to(symbol, {
    keyframes: {
      y: [0, 80, -10, 30, 0],
      ease: "none",
      easeEach: "power2.inOut"
    },
    ease: "elastic",
    duration: 5
  });
});


//about
const tool_list = new Swiper(".tool_list", {
  loop: true,
  slidesPerView: 'auto',
  speed: 1000,
  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },
  breakpoints: {
    1600: {
      spaceBetween: 50,
    },
    1400: {
      spaceBetween: 40,
    },
    1024: {
      spaceBetween: 50,
    },
    768: {
      spaceBetween: 35,
    },
    0: {
      spaceBetween: 20,
    }
  }
});

//aos
AOS.init({
  duration: 1800,
  once: true,
});