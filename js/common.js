//mgnb
$(window).resize(function () {
  if ($(window).width() <= 830) {
    $(".sitemap").show();
    $("nav .gnb").hide();
  } else {
    $(".sitemap").hide();
    $("nav .gnb").show();
    $("#header").removeClass("active");
    $("body").removeClass("noscroll");
  }
}).resize();


$('.gnb a').on('click', function (e) {
  const href = $(this).attr('href');

  // '#'으로 시작하는 내부 앵커가 아니면 그냥 기본 동작(페이지 이동) 허용
  if (!href.startsWith('#')) {
    return; // preventDefault 호출 안 하고 그냥 리턴 → 원래 링크 이동 정상 작동
  }

  e.preventDefault();
  const targetPosition = $(href).offset().top;

  lenis.scrollTo(targetPosition, {
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
  });
});

$(".sitemap").click(function () {
  if ($(".mgnb_wrap").is(":visible")) {
    $(".mgnb_wrap").slideUp(500, function () {
      $("#header").removeClass("active");
    });
    $("body").removeClass("noscroll");
    lenis.start();
  } else {
    $(".mgnb_wrap").slideDown(500);
    $("#header").addClass("active");
    $("body").addClass("noscroll");
    lenis.stop();
  }
});


//모바일 메뉴 클릭
$(".mgnb li a").click(function (e) {
  const target = $(this).attr("href");
  const isInternal = target.startsWith("#");

  if (isInternal) {
    e.preventDefault(); // 내부 앵커일 때만 기본 동작 막기
  }

  // 메뉴 닫기 (내부/외부 링크 상관없이 공통으로 실행)
  $("#header").removeClass("active");
  $("#check-icon").prop("checked", false);

  $(".mgnb_wrap").slideUp(300, function () {
    $("body").removeClass("noscroll");
    lenis.start(); // Lenis 재시작

    if (isInternal) {
      const targetPosition = $(target).offset().top;
      lenis.scrollTo(targetPosition, {
        duration: 1.2,
        offset: 0
      });
    }
    // 외부 링크는 e.preventDefault()를 안 했으므로
    // 브라우저가 알아서 target="_blank" 새 탭 이동 처리함
  });
});

//로고 클릭
$("#header h1 a").click(function (e) {
  if ($(".mgnb_wrap").is(":visible")) {
    e.preventDefault();
    const target = $(this).attr("href");

    $(".mgnb_wrap").slideUp(500, function () {
      $("#header").removeClass("active");
      $("body").removeClass("noscroll");
      $("#check-icon").prop("checked", false);
      window.location.href = target;
    });
  }
});


// gotop 버튼 색상 변경
$(window).on('scroll', function () {
  const scroll = $(window).scrollTop();
  const gotopBtn = $('.gotop_btn');

  if (scroll > 200) {
    gotopBtn.addClass('show');
  } else {
    gotopBtn.removeClass('show');
  }

  // 흰색 배경 섹션 확인
  const whiteSections = $('.career, #footer'); // 흰 배경 섹션들
  let isOnWhite = false;

  whiteSections.each(function () {
    const sectionTop = $(this).offset().top;
    const sectionBottom = sectionTop + $(this).outerHeight();
    const btnPosition = scroll + $(window).height() - 116; // 버튼 위치

    if (btnPosition >= sectionTop && btnPosition <= sectionBottom) {
      isOnWhite = true;
      return false; // break
    }
  });

  if (isOnWhite) {
    gotopBtn.addClass('on-light');
  } else {
    gotopBtn.removeClass('on-light');
  }
});

// gotop 클릭 이벤트
$('.gotop_btn, .footer_gotop').on('click', function () {
  lenis.scrollTo(0, {
    duration: 1.2
  });
});