//----------------------------------------------------
//
// COMMON -全ページ共通JS-
// (commoon.js)
//
// ----------------------------------------------------
// スムーススクロール
// ----------------------------------------------------
$(function(){
   // #で始まるアンカーをクリックした場合に処理
   $('a[href^="#"]').click(function() {
      // スクロールの速度
      var speed = 400; // ミリ秒
      // アンカーの値取得
      var href= $(this).attr("href");
      // 移動先を取得
      var target = $(href == "#" || href == "" ? 'html' : href);
      // 移動先を数値で取得
      var position = target.offset().top;
      // スムーススクロール
      $('body,html').animate({scrollTop:position}, speed, 'swing');
      return false;
   });
});

// メニュー
// ----------------------------------------------------
$(function(){
  $(".gNav a").click(function(){
    $("#drawer-icon").click();
    $('.header__vacant').show();
  });

  $('#drawer-checkbox').click(function() {
    if ($(this).prop('checked')) {
        $('.header__vacant').hide();
    } else {
        $('.header__vacant').show();
    }
  });
});

// Fv
// ----------------------------------------------------
$(function(){
	$('.fv__slide').slick({
		infinite: true,
		arrows: false,
		fade: true,
		autoplay: true,
		pauseOnHover: false,
		pauseOnFocus: false,
		dots: false,
		slidesToShow: 1,
		slidesToScroll: 1,
	});
  });


// Top voice
// ----------------------------------------------------
$(function(){
  $('.topVoice-slide').slick({
    infinite: true,
    arrows: true,
    autoplay: false,
    dots: false,
    slidesToShow: 1,
    centerMode: true,
  });
});

// Top Access
// ----------------------------------------------------
$(function(){
  $('.topAccess-slide').slick({
    infinite: true,
    arrows: false,
    autoplay: false,
    dots: false,
    slidesToShow: 1,
    centerMode:true,
    centerPadding:"10%",
  });
});

// Top bottom
// ----------------------------------------------------
$(function(){
	$('.bottom__slide').slick({
		infinite: true,
		arrows: false,
		autoplay: true,
		dots: false,
		pauseOnHover: false,
		pauseOnFocus: false,
		autoplaySpeed: 0,
		cssEase: 'linear',
		speed: 12000,
		slidesToShow: 2,
		slidesToScroll: 1,
	});
  });

// Course sample
// ----------------------------------------------------
$(window).on('load', function(){
  $('.sample__slide').slick({
    infinite: true,
    arrows: false,
    autoplay: false,
    dots: true,
    slidesToShow: 1,
    centerMode:true,
    centerPadding:"10%",
  });
});

// Babyring sample
// ----------------------------------------------------
$(window).on('load', function(){
  $('.babyring__slide').slick({
    infinite: true,
    arrows: false,
    autoplay: false,
    dots: true,
    slidesToShow: 1,
  });
});


// モーダル
// ----------------------------------------------------
$(function(){

  $('.modal-open').click(function(){

    // オーバーレイ
    $('body').append('<div class="modal-overlay"></div>');
    $('.modal-overlay').fadeIn('slow');

    // モーダルコンテンツID取得
    var modal = '#' + $(this).attr('data-target');
    modalResize();
    $(modal).fadeIn('slow');

    //背景をスクロールさせない
    pointY = $(window).scrollTop();
    $('body')
      .css({
      'position': 'fixed',
      'top': -pointY,
      'width': '100%'
    });


    // 「.modal-overlay」あるいは「.modal-close」をクリック
    $('.modal-overlay, .modal-close').off().click(function(){
      $(modal).fadeOut('slow');
      $('.modal-overlay').fadeOut('slow',function(){
        $('.modal-overlay').remove();
      });
      $('body').css({
        'position': '',
        'width': '',
        'top': ''
      });
      $(window).scrollTop(pointY);
    });

    $(window).on('resize', function(){
      modalResize();
    });

    // モーダルコンテンツの表示位置を設定
    function modalResize(){
      var w = $(window).width();
      var h = $(window).height();

      var x = (w - $(modal).outerWidth(true)) / 2;
      var y = (h - $(modal).outerHeight(true)) / 2;

      $(modal).css({'left': x + 'px','top': y + 'px'});
    }

  });
});