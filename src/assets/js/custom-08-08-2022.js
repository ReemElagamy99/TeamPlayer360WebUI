/**********To Top**********/
$(function(){
    $(document).on( 'scroll', function(){
        if ($(window).scrollTop() > 100) {
            $('.scroll-top-wrapper').addClass('show');
        } else {
            $('.scroll-top-wrapper').removeClass('show');
        }
    });
    $('.scroll-top-wrapper').on('click', scrollToTop);
});
function scrollToTop() {
    verticalOffset = typeof(verticalOffset) != 'undefined' ? verticalOffset : 0;
    element = $('body');
    offset = element.offset();
    offsetTop = offset.top;
    $('html, body').animate({scrollTop: offsetTop}, 500, 'linear');
}

/**********Fixed nav********/
if($('header').offset())
{
 var nums = $('header').offset().top;
$(window).scroll(function() {
	if ($(window).scrollTop() > nums) {
		$('header').addClass('fixednav');
	} else {
		$('header').removeClass('fixednav');
		nums = $('header').offset().top;
	}
});
}
/**********Main Slider********/
function doAnimations( elems ) {
	var animEndEv = 'webkitAnimationEnd animationend';
	elems.each(function () {
		var $this = $(this),
			$animationType = $this.data('animation');
		$this.addClass($animationType).one(animEndEv, function () {
			$this.removeClass($animationType);
		});
	});
}
var $myCarousel = $('#main_slider'),
$firstAnimatingElems = $myCarousel.find('.carousel-item:first').find("[data-animation ^= 'animated']");
$myCarousel.carousel();
doAnimations($firstAnimatingElems);
$myCarousel.carousel('pause');
$myCarousel.on('slide.bs.carousel', function (e) {
	var $animatingElems = $(e.relatedTarget).find("[data-animation ^= 'animated']");
	doAnimations($animatingElems);
});


/**********All Sliders**********/
$(document).ready(function() {
  $('#testimonial-slider').owlCarousel({
	loop: true,
	items: 1,
	margin:0,
	nav: false,
	dots:true,
	responsiveClass: true,
	autoplay:true,
    autoplayTimeout:2000,
    autoplayHoverPause:true
  });
  $('#logo-slider').owlCarousel({
	loop: true,
	items: 5,
	margin:0,
	nav: false,
	dots: false,
	responsiveClass: true,
	autoplay:true,
    autoplayTimeout:2000,
    autoplayHoverPause:true,
	responsive: {
	  0: {
		items: 1
	  },
	  480: {
		items: 2
	  },
	  768: {
		items: 3
	  },
	  992: {
		items: 4
	  },
	  1100: {
		items: 5
	  }
	}
  });

  $('.psychometric-test-slider').owlCarousel({
	loop: true,
	items: 1,
	margin:0,
	nav: false,
	dots: false,
	responsiveClass: true,
	autoplay:true,
    autoplayTimeout:2000,
    autoplayHoverPause:false
  });

})


/**********Video Modal**********/
autoPlayYouTubeModal();
function autoPlayYouTubeModal() {
  var trigger = $("body").find('[data-toggle="modal"]');
  trigger.click(function () {
      var theModal = $(this).data("target"),
          videoSRC = $(this).attr("data-theVideo"),
          videoSRCauto = videoSRC + "?autoplay=1";
      $(theModal + ' iframe').attr('src', videoSRCauto);
      $(theModal + ' button.close').click(function () {
          $(theModal + ' iframe').attr('src', videoSRC);
      });
      $('.modal').click(function () {
          $(theModal + ' iframe').attr('src', videoSRC);
      });
    $('.video-player-main iframe')[0].contentWindow.postMessage('{func":"playVideo":""}', '*');
  });
}

/**********Tooltip**********/
$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})

// $('#navbarsExample04 ul li').click(function(){
// 	if($('#navbarsExample04').toggleClass('show'))
// })

$(function(){
  var navMain = $("#navbarsExample04");
  navMain.on("click", "a", null, function () {
      navMain.collapse('hide');
  });
  
   $('#menu_toggle_login').click(function(){
	$(this).parent().toggleClass('show-menu')
  })
});




