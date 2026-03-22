 AOS.init({
 	duration: 800,
 	easing: 'slide'
 });

(function($) {

	"use strict";

	var supportsMatchMedia = typeof window.matchMedia === 'function';
	var isTouchDevice = (supportsMatchMedia &&
		window.matchMedia('(hover: none), (pointer: coarse)').matches) ||
		'ontouchstart' in window ||
		navigator.maxTouchPoints > 0;
	var prefersReducedMotion = supportsMatchMedia &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var hasStellarTargets = $('[data-stellar-background-ratio], [data-stellar-ratio]').length > 0;
	var hasScrollaxTargets = $('[data-scrollax], [data-scrollax-parent]').length > 0;

	if (!isTouchDevice && !prefersReducedMotion && hasStellarTargets && typeof $.fn.stellar === 'function') {
		$(window).stellar({
	    responsive: true,
	    parallaxBackgrounds: true,
	    parallaxElements: true,
	    horizontalScrolling: false,
	    hideDistantElements: false,
	    scrollProperty: 'scroll'
	  });
	}


	var fullHeight = function() {
		var $fullHeight = $('.js-fullheight');
		if (!$fullHeight.length) {
			return;
		}

		var syncFullHeight = function() {
			var isNarrowViewport = supportsMatchMedia &&
				window.matchMedia('(max-width: 991.98px)').matches;

			if (isTouchDevice || isNarrowViewport) {
				$fullHeight.css('height', '');
				return;
			}

			$fullHeight.css('height', window.innerHeight + 'px');
		};

		syncFullHeight();
		$(window).on('resize orientationchange', syncFullHeight);

	};
	fullHeight();

	// loader
	var loader = function() {
		setTimeout(function() { 
			if($('#ftco-loader').length > 0) {
				$('#ftco-loader').removeClass('show');
			}
		}, 1);
	};
	loader();

	// Scrollax
	if (!isTouchDevice && !prefersReducedMotion && hasScrollaxTargets && typeof $.Scrollax === 'function') {
	   $.Scrollax();
	}


   var burgerMenu = function() {

		$('.js-colorlib-nav-toggle').on('click', function(event){
			event.preventDefault();
			var $this = $(this);

			if ($('body').hasClass('offcanvas')) {
				$this.removeClass('active');
				$('body').removeClass('offcanvas');	
			} else {
				$this.addClass('active');
				$('body').addClass('offcanvas');	
			}
		});
	};
	burgerMenu();

	// Click outside of offcanvass
	var mobileMenuOutsideClick = function() {

		$(document).click(function (e) {
	    var container = $("#colorlib-aside, .js-colorlib-nav-toggle");
	    if (!container.is(e.target) && container.has(e.target).length === 0) {

	    	if ( $('body').hasClass('offcanvas') ) {

    			$('body').removeClass('offcanvas');
    			$('.js-colorlib-nav-toggle').removeClass('active');
			
	    	}
	    	
	    }
		});

		$(window).scroll(function(){
			if ( $('body').hasClass('offcanvas') ) {

    			$('body').removeClass('offcanvas');
    			$('.js-colorlib-nav-toggle').removeClass('active');
			
	    	}
		});

	};
	mobileMenuOutsideClick();

	var carousel = function() {
		$('.home-slider').owlCarousel({
	    loop:true,
	    autoplay: true,
	    margin:0,
	    animateOut: 'fadeOut',
	    animateIn: 'fadeIn',
	    nav:false,
	    autoplayHoverPause: false,
	    items: 1,
	    navText : ["<span class='ion-md-arrow-back'></span>","<span class='ion-chevron-right'></span>"],
	    responsive:{
	      0:{
	        items:1
	      },
	      600:{
	        items:1
	      },
	      1000:{
	        items:1
	      }
	    }
		});

	};
	carousel();

	

	var contentWayPoint = function() {
		$('.ftco-animate').addClass('ftco-animated');
	};
	contentWayPoint();


	// magnific popup
	$('.image-popup').magnificPopup({
    type: 'image',
    closeOnContentClick: true,
    closeBtnInside: false,
    fixedContentPos: true,
    mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
     gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0,1] // Will preload 0 - before current, and 1 after the current image
    },
    image: {
      verticalFit: true
    },
    zoom: {
      enabled: true,
      duration: 300 // don't foget to change the duration also in CSS
    }
  });

  $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
    disableOn: 700,
    type: 'iframe',
    mainClass: 'mfp-fade',
    removalDelay: 160,
    preloader: false,

    fixedContentPos: false
  });




})(jQuery);
