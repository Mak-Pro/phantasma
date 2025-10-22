(function( $ ) {

	var controller = new ScrollMagic.Controller();


	/*document ready*/
	$(document).ready(function(){


		/* ---------- html scroll ---------- */

		function htmlScroller() {
				$("html").niceScroll({
					cursoropacitymax: 1,
					cursorcolor: "#1455a6",
					autohidemode: false,
					zindex: "999",
					scrollspeed: 200,
					cursordragontouch: true,
					// Mousescrollstep : 50,
					cursorborderradius: "0px",
					Smoothscroll : true,
					cursorwidth: "8px",
					cursorborder: "0px solid transparent"
				});
		}


		if($(window).width() > 1024) {
			htmlScroller();
		}




		/* ---------- header ---------- */

		$('.main__header').addClass('show');

		var lst = $(window).scrollTop(),
				mainOffset = $('#main').offset().top;

		if(lst > mainOffset) {
			$('.main__header').addClass('white');
		}


		$(window).on('scroll', function() {
			var st = $(this).scrollTop();
			st > mainOffset ? $('.main__header').addClass('white') : $('.main__header').removeClass('white');
		});


		/* ---------- nav ---------- */


		var menuText = $(".main-nav .menu-text"),
				mainMenu = $(".main-menu"),
				teleList = $('.main-nav .telegram-link-list'),
				teleListItems = $('.main-nav .telegram-link-list > li'),
				mainmenuItems = $(".main-menu > li > a"),
				menuTextTextSplit = new SplitText(menuText, {type:"chars", charsClass:"char"}),
				menuTextChars = $(".main-nav .menu-text .char"),
				actionList = $('.main-nav .action-list'),
				mttl = new TimelineMax();






		/* ---------- hamb ---------- */


		$('.hamb').on('click', function() {
			if($(this).hasClass('open')) {
				var $this = $(this);
				$('.hamb-wrapper').addClass('open');
				setTimeout(function() {
					$this.removeClass('open');
					$this.addClass('close');
					$('.main-nav').removeClass('show');
					$('.main__header, .socials').removeClass('menu-opened');
				}, 1300);
				mttl
					.to(mainmenuItems, 0.3, {y: "100%", ease: Power2.easeOut})
					.to($('.main-nav .menu-icon'), 1, {opacity: 0}, '-=0.6')
					// .staggerFromTo(menuTextChars, 0.3, {opacity: 1, ease: Power2.easeOut}, {opacity: 0, delay:0.2}, -0.05)
					.staggerFromTo($('.main-nav .action-list li'), 0.3, {x: 0, opacity: 1}, {ease: Power2.easeOut, x: -20, opacity: 0}, -0.1)
					.set($('.main-nav .grid'), {className:"-=show"})
					.set(menuText, {visibility: 'hidden'})
					.set($('.main-menu .carret'), {className: '-=show'});
					setTimeout(function() {
						$('.main-nav').removeClass('index');
						$('.hamb-wrapper').removeClass('open');
					}, 2000);
			} else {
				$('.hamb-wrapper').addClass('open');
				$(this).removeClass('close');
				$(this).addClass('open');
				$('.main-nav').addClass('show').addClass('index');
				$('.main__header, .socials').addClass('menu-opened');
				mttl.set(mainmenuItems, {y: "100%"});
				setTimeout(function() {
					mttl
					.set([menuText, mainMenu, teleList, actionList], {visibility: 'visible'})
					.set($('.main-nav .grid'), {className:"+=show"})
					.addLabel('start')
					.to($('.main-nav .menu-icon'), 1, {opacity: 1})
					// .staggerFromTo(menuTextChars, 0.3, {opacity: 0, ease: Power2.easeOut}, {opacity: 1}, 0.05)
					.to(mainmenuItems, 0.3, {y: "0%", ease: Power2.easeOut, delay: 0.2}, 'start')
					.staggerFromTo($('.main-nav .action-list li'), 0.3, {x: -20, opacity: 0, delay: 0.5}, {ease: Power2.easeOut, x:0, opacity: 1, delay: 0.8}, 0.1, 'start');
					
				}, 800);
				setTimeout(function() {
					$('.hamb-wrapper').removeClass('open');
				}, 2000);
			}
		});



		/* ---------- go to ---------- */

		var headerHeight = $('.main__header').outerHeight();

		$(".go-to-wrapper").on('click', function() {
			TweenMax.to(window, 2, {scrollTo:{y:"#main", offsetY:headerHeight}, ease: Power4.easeInOut, onComplete: function() {
				$('.main__header').addClass('white');
			}});
		});



		/* ---------- main menu ---------- */

		$('.main-menu li').hover(function() {
			if($('.main-nav').hasClass('show')) {
				var thisPositionTop = $(this).position().top, thisHeight = $(this).outerHeight();
				$('.main-menu .carret').addClass('show');
				$('.main-menu .carret').css('top', thisHeight/2 + thisPositionTop + 'px');
			}
		});






		if($('.home-main').length) {

			/* ---------- intro ---------- */

		var itl = new TimelineMax(),
				cloudTl = new TimelineMax({repeat:-1, yoyo:true}),
				introTitle = $(".intro__content--title"),
				introTitleTextSplit = new SplitText(introTitle, {type:"chars", charsClass:"char"}),
				cloudPath1 = MorphSVGPlugin.pathDataToBezier("#move-1", {align:"#cloud-1"}),
				cloudPath2 = MorphSVGPlugin.pathDataToBezier("#move-2", {align:"#cloud-2"})
				cloudPath3 = MorphSVGPlugin.pathDataToBezier("#move-3", {align:"#cloud-3"});

				TweenMax.set("#cloud-1", {xPercent:0, yPercent:-85});
				TweenMax.set("#cloud-2", {xPercent:0, yPercent:-85});
				TweenMax.set("#cloud-3", {xPercent:0, yPercent:-85});

				$('.intro__content--title .char').wrapInner('<div>');


		itl
				.set($('.intro-image-map, .intro__content--title, .intro .adv-list, .intro .action-list, .go-to-wrapper, .socials-main, .intro-image-map .cloud'), {visibility: 'visible'})
				.fromTo($('.intro-image-map .center-platform'), 0.5, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut})
				.staggerFromTo($('.intro-image-map .plate'), 0.5, {y:10, opacity:0}, {y:0, opacity:1, ease: Power1.easeOut}, 0.2, '-=0.3')
				.fromTo($('.intro-image-map .envelop'), 2, {opacity: 0}, {opacity: 1}, '-=0.3')
				.fromTo($('.intro-image-map .gradient'), 2, {opacity: 0}, {opacity: 1, onComplete: function() {
					$('.intro-image-map .gradient').addClass('pulse');
				}}, '-=1')
				.fromTo($('.intro-image-map .phantasma-text-platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=3')
				.fromTo($('.intro-image-map .phantasma-text-letters'), 1, {y: "-10%", opacity:0, transformOrigin: "50% 50%"}, {y:"0%", opacity:1, ease: Power4.easeIn, onComplete: function() {
					$('.intro-image-map .phantasma-text-letters').addClass('pulse');
				} }, '-=3')
				.staggerFromTo($('.intro-image-map .platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut}, 0.1, '-=2.5')
				.fromTo($('.intro-image-map .lines line'), 2, {drawSVG:"0%"}, {drawSVG:"102%", ease: Power4.easeOut}, '-=2')
				.fromTo($('.intro-image-map .connectors g'), 0.3, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(4)}, '-=1')
				.set($('.intro-image-map .build-two'), {visibility: 'visible'}, '-=1.5')
				.fromTo($('.intro-image-map .build'), 1, {y: "100%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=1.5')
				.fromTo($('.intro-image-map .build-two'), 1, {y: "110%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=1.2')
				.staggerFromTo($('.intro-image-map .grass'), 0.3, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, 0.05, '-=0.4')
				.fromTo($('.intro-image-map .message'), 0.3, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(4)})
				.fromTo($('.intro-image-map .airship'), 1, {opacity:0}, {opacity:1 })
				.fromTo($('.intro-image-map .cloud'), 1, {opacity:0}, {opacity:1 }, '-=1')
				.fromTo($('.intro__content--title .char div'), 1.5, {x:'-100%'}, {x:'0%', ease: Power4.easeOut }, '-=2')
				.staggerFromTo($('.intro .adv-list li'), 0.5, {y:20, opacity: 0}, {y:0, opacity: 1, ease: Back.easeOut.config(1.7) }, 0.15, '-=1.5')
				.staggerFromTo($('.intro .action-list li'), 0.5, {y:20, opacity: 0}, {y:0, opacity: 1, ease: Back.easeOut.config(1.7) }, 0.15, '-=1.3')
				.fromTo($('.go-to-wrapper'), 2, {opacity:0}, {opacity:1 }, '-=1')
				.staggerFromTo($('.socials-main li'), 1, {opacity:0, x: 50}, {opacity:1, x:0, ease: Back.easeOut.config(3) }, 0.1, '-=2.5');


		var introScene = new ScrollMagic.Scene({
				duration: 0,
				triggerElement: '.intro',
				triggerHook: 0,
				reverse: false
			})
			.setTween(itl)
			.addTo(controller);

			cloudTl.to($("#cloud-1"), 120, {bezier:{values:cloudPath1, type:"cubic"}})
									.to($("#cloud-2"), 120, {bezier:{values:cloudPath2, type:"cubic"}}, '-=120')
									.to($("#cloud-3"), 120, {bezier:{values:cloudPath3, type:"cubic"}}, '-=120');



			/* ---------- block-1 ---------- */

			var blockOne = new TimelineMax();
			
				blockOne
								.staggerFromTo($('.animation-map-1 .control-man-wrapper .platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut}, 0.1)
								.fromTo($('.animation-map-1 .computer'), 1, {y: "102%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=0.7')
								.fromTo($('.animation-map-1 .man'), 1, {opacity:0}, {opacity:1, ease: Power4.easeOut }, '-=0.3')
								.fromTo($('.animation-map-1 .connectors'), 1, {drawSVG:"0%"}, {drawSVG:"102%", ease: Power4.easeOut}, '-=1.1')
								.fromTo($('.animation-map-1 .panel-wrapper .platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut}, '-=0.6')
								.fromTo($('.animation-map-1 .pan'), 1, {y: "100%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=0.7')
								.staggerFromTo($('.animation-map-1 .moution-item'), 3, {opacity:0, y: -50, transformOrigin: "50% 50%"}, {opacity:1, y:0, ease: Elastic.easeOut.config(1, 0.3), onComplete: function() {
									setTimeout(function() {
										$('.animation-map-1 .moution-item').addClass('animate');
									});
									
								} }, 0.1, '-=0.7');

			var blockOneScene = new ScrollMagic.Scene({
				duration: 0,
				triggerElement: '.chain__info--block.info-1',
				triggerHook: 0.5,
				reverse: false
			})
			.setTween(blockOne)
			.addTo(controller);



			/* ---------- block-2 ---------- */

			var blockTwo = new TimelineMax()
					blockTwoInfiniteMain = new TimelineMax()
					blockTwoInfinite = new TimelineMax({repeat:-1, paused: true})
					blockTwoInfiniteMove = new TimelineMax({repeat:-1, paused: true})
					stairMovePlay1 = new TimelineMax({repeat:-1})
					stairMovePlay2 = new TimelineMax({repeat:-1})
					humanMovePath1 = MorphSVGPlugin.pathDataToBezier("#human-move-1", {align:"#human-walk-1"})
					humanMovePath2 = MorphSVGPlugin.pathDataToBezier("#human-move-2", {align:"#human-walk-2"})
					humanMovePath3 = MorphSVGPlugin.pathDataToBezier("#human-move-3", {align:"#human-walk-3"})
					humanMovePath4 = MorphSVGPlugin.pathDataToBezier("#human-move-4", {align:"#human-walk-4"})
					stairMove1 = MorphSVGPlugin.pathDataToBezier("#stair-move-1", {align:"#stair-1"})
					stairMove2 = MorphSVGPlugin.pathDataToBezier("#stair-move-2", {align:"#stair-2"});

					TweenMax.set($(".human-walk"), {xPercent:-30, yPercent:-95});
					TweenMax.set($('#stair-1'), {xPercent:-50, yPercent:-40});
					TweenMax.set($('#stair-2'), {xPercent:-50, yPercent:-40});

					stairMovePlay2.delay(3.8);
					stairMovePlay1
												.to($(".animation-map-2 #stair-1"), 8, {bezier:{values:stairMove1, type:"cubic"}, ease: Power0.easeNone});
					stairMovePlay2
												.to($(".animation-map-2 #stair-2"), 8, {bezier:{values:stairMove2, type:"cubic"}, ease: Power0.easeNone});



					blockTwo
								.set($('.animation-map-2 .basket, .animation-map-2 .trap, .animation-map-2 .bort, .animation-map-2 .connector, .animation-map-2 .connector-dot, .animation-map-2 .platform'), {visibility: 'visible'})
								.fromTo($('.animation-map-2 .basket'), 2, {opacity: 0, x: "-40%", y: "-20%", transformOrigin: "50% 50%"}, {opacity: 1, x:"0%", y:"0%", ease: Power4.easeOut })
								.fromTo($('.animation-map-2 .trap'), 1, {opacity: 0, x: "-20%", y: "10%", transformOrigin: "50% 50%"}, {opacity: 1, x:"0%", y:"0%", ease: Power4.easeOut, onComplete: function() {
										TweenMax.set($('.animation-map-2 .human-walk'), {visibility: 'visible'});
										blockTwoInfiniteMove.play();
										blockTwoInfiniteMove
										.fromTo($(".animation-map-2 #human-walk-1"), 0.5, {opacity: 0}, {opacity: 1, ease: Power1.easeOut, delay: 1})
										.to($(".animation-map-2 #human-walk-1"), 5, {bezier:{values:humanMovePath1, type:"cubic"}, ease: Power0.easeNone}, '-=0.5')
										.to($(".animation-map-2 #human-walk-1"), 0.5, {opacity: 0, ease: Power1.easeOut}, '-=0.5')

										.fromTo($(".animation-map-2 #human-walk-2"), 0.5, {opacity: 0}, {opacity: 1, ease: Power1.easeOut}, '-=3.5')
										.to($(".animation-map-2 #human-walk-2"), 5, {bezier:{values:humanMovePath2, type:"cubic"}, ease: Power0.easeNone}, '-=3.5')
										.to($(".animation-map-2 #human-walk-2"), 0.5, {opacity: 0, ease: Power1.easeOut}, '-=0.5')

										.fromTo($(".animation-map-2 #human-walk-3"), 0.5, {opacity: 0}, {opacity: 1, ease: Power1.easeOut}, '-=3.5')
										.to($(".animation-map-2 #human-walk-3"), 5, {bezier:{values:humanMovePath3, type:"cubic"}, ease: Power0.easeNone}, '-=3.5')
										.to($(".animation-map-2 #human-walk-3"), 0.5, {opacity: 0, ease: Power1.easeOut}, '-=0.5')

										.fromTo($(".animation-map-2 #human-walk-4"), 0.5, {opacity: 0}, {opacity: 1, ease: Power1.easeOut}, '-=3.5')
										.to($(".animation-map-2 #human-walk-4"), 5, {bezier:{values:humanMovePath4, type:"cubic"}, ease: Power0.easeNone}, '-=3.5')
										.to($(".animation-map-2 #human-walk-4"), 0.5, {opacity: 0, ease: Power1.easeOut}, '-=0.5');
								}}, '-=1.5')
								.fromTo($('.animation-map-2 .bort'), 1, {opacity: 0, x: "-25%", y: "10%", transformOrigin: "50% 50%"}, {opacity: 1, x:"0%", y:"0%", ease: Power4.easeOut}, '-=1.5')
								.fromTo($('.animation-map-2 .connector'), 3, {drawSVG:"0%"}, {drawSVG:"102%", ease: Power4.easeOut}, '-=1')
								.fromTo($('.animation-map-2 .connector-dot'), 0.3, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=2.8')
								.fromTo($('.animation-map-2 .platform'), 0.3, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2), onComplete: function() {
									blockTwoInfinite.play();
									blockTwoInfinite
												.fromTo($('.animation-map-2 .human.2'), 1, {opacity: 0}, {opacity: 1, ease: Power4.easeOut, delay:0.5})
												.fromTo($('.animation-map-2 .human-message.2'), 0.5, {opacity: 0, scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {opacity: 1, scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=0.5')
												.to($('.animation-map-2 .human.1'), 1, {opacity: 1, ease: Power4.easeOut}, '-=0.3')
												.fromTo($('.animation-map-2 .human-message.1'), 0.5, {opacity: 0, scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {opacity: 1, scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=0.8')
												.to($('.animation-map-2 .human.3'), 1, {opacity: 1, ease: Power4.easeOut}, '-=0.8')
												.fromTo($('.animation-map-2 .human-message.3'), 0.5, {opacity: 0, scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {opacity: 1, scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=1')
												.fromTo($('.animation-map-2 .human.4'), 1, {opacity: 0}, {opacity: 1, ease: Power4.easeOut}, '-=0.7')
												.fromTo($('.animation-map-2 .human-message.4'), 0.5, {opacity: 0, scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {opacity: 1, scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=0.9')
												.fromTo($('.animation-map-2 .human.5'), 1, {opacity: 0}, {opacity: 1, ease: Power4.easeOut}, '-=0.6')
												.fromTo($('.animation-map-2 .human-message.5'), 0.5, {opacity: 0, scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {opacity: 1, scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=0.8')				
												.to($('.animation-map-2 .human'), 1, {opacity: 0, ease: Power4.easeOut}, '+=2');
								}}, '-=2.5');


					var blockTwoScene = new ScrollMagic.Scene({
						duration: 0,
						triggerElement: '.chain__info--block.info-2',
						triggerHook: 0.5,
						reverse: false
					})
					.setTween(blockTwo)
					.addTo(controller);





		/* ---------- block-3 ---------- */

			var blockThree = new TimelineMax();

				
					blockThree
								.fromTo($('.animation-map-3 .platform-central'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut})
								.staggerFromTo($('.animation-map-3 .plate-central'), 0.5, {y:10, opacity:0}, {y:0, opacity:1, ease: Power1.easeOut}, 0.1, '-=0.3')
								.fromTo($('.animation-map-3 .comp-central'), 1, {y: "102%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=0.3')
								.fromTo($('.animation-map-3 .man-central'), 1, {opacity:0}, {opacity:1, ease: Power4.easeOut }, '-=0.3')
								.fromTo($('.animation-map-3 .connector .tst0'), 1, {drawSVG:"0%"}, {drawSVG:"102%", ease: Power4.easeOut}, '-=1.1')
								.staggerFromTo($('.animation-map-3 .icon-wrapper .plate'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut}, 0.05, '-=1')
								.staggerFromTo($('.animation-map-3 .man-wrapper .plate'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut}, 0.1, '-=1')
								.staggerFromTo($('.animation-map-3 .man-wrapper .floor'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut}, 0.1, '-=1')
								.fromTo($('.animation-map-3 .man-wrapper .comp'), 1, {y: "102%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=0.8')
								.fromTo($('.animation-map-3 .man-wrapper .man'), 1, {opacity:0}, {opacity:1, ease: Power4.easeOut }, '-=0.3')
								.fromTo($('.animation-map-3 .icon-wrapper .icon'), 1, {y: "102%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut, onComplete: function() {
									$('.animation-map-3 .icon-wrapper .icon').addClass('pulse');
								} }, '-=0.8');
				

			var blockThreeScene = new ScrollMagic.Scene({
				duration: 0,
				triggerElement: '.chain__info--block.info-3',
				triggerHook: 0.5,
				reverse: false
			})
			.setTween(blockThree)
			.addTo(controller);




			/* ---------- block-4 ---------- */

			var blockFour = new TimelineMax()
					fcloud = new TimelineMax({repeat:-1, yoyo:true})
					fourcloudPath1 = MorphSVGPlugin.pathDataToBezier("#cmove-1", {align:"#fcloud-1"}),
					fourcloudPath2 = MorphSVGPlugin.pathDataToBezier("#cmove-2", {align:"#fcloud-2"})
					fourcloudPath3 = MorphSVGPlugin.pathDataToBezier("#cmove-3", {align:"#fcloud-3"});

				blockFour
								.set($('.animation-map-4, .animation-map-4 .cloud'), {visibility: 'visible'})
								.fromTo($('.animation-map-4 .main-platform'), 0.5, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut})
								.staggerFromTo($('.animation-map-4 .plate'), 0.5, {y:10, opacity:0}, {y:0, opacity:1, ease: Power1.easeOut}, 0.1, '-=0.3')
								.fromTo($('.animation-map-4 .overlay'), 2, {opacity: 0}, {opacity: 1, onComplete: function() {
									$('.animation-map-4 .overlay').addClass('pulse');
								}}, '-=0.2')
								.fromTo($('.animation-map-4 .wind'), 2, {opacity:0, y:50}, {opacity:0.2, y:0, ease: Power4.easeOut}, '-=2')
								.staggerFromTo($('.animation-map-4 .envelop'), 2, {opacity: 0, y: 20}, {opacity: 1, y: 0, ease: Back.easeOut.config(3), onComplete: function() {
									$('.animation-map-4 .envelop').addClass('pulse');
								}}, 0.2, '-=2')
								.staggerFromTo($('.animation-map-4 .human'), 2, {opacity: 0, y: 100}, {opacity: 1, y: 0, ease: Back.easeOut.config(3), onComplete: function() {
									$('.animation-map-4 .human').addClass('pulse');
								}}, 0.2, '-=2')
								.set($('.animation-map-4 .build-two'), {visibility: 'visible'}, '-=1.5')
								.fromTo($('.animation-map-4 .build'), 1, {y: "100%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=1.5')
								.fromTo($('.animation-map-4 .build-two'), 1, {y: "110%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=1.2')
								.staggerFromTo($('.animation-map-4 .grass'), 0.3, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, 0.05, '-=0.4')
								.fromTo($('.animation-map-4 .cloud'), 1, {opacity:0}, {opacity:1 }, '-=1');
			

			fcloud.to($("#fcloud-1"), 120, {bezier:{values:fourcloudPath1, type:"cubic"}})
						.to($("#fcloud-2"), 120, {bezier:{values:fourcloudPath2, type:"cubic"}}, '-=120')
						.to($("#fcloud-3"), 120, {bezier:{values:fourcloudPath3, type:"cubic"}}, '-=120');


			var blockFourScene = new ScrollMagic.Scene({
				duration: 0,
				triggerElement: '.chain__info--block.info-4',
				triggerHook: 0.5,
				reverse: false
			})
			.setTween(blockFour)
			.addTo(controller);

			

			/* ---------- block-5 ---------- */


			var blockFive = new TimelineMax();

				blockFive
								.set($('.animation-map-5'), {visibility:"visible"})
								.fromTo($('.animation-map-5 .start .platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut})
								.staggerFromTo($('.animation-map-5 .start .plate'), 0.5, {y:10, opacity:0}, {y:0, opacity:1, ease: Power1.easeOut}, 0.1, '-=0.3')
								.fromTo($('.animation-map-5 .evelop-wrapper'), 2, {opacity: 0}, {opacity: 1}, '-=0.3')
								.fromTo($('.animation-map-5 .overlay'), 2, {opacity: 0}, {opacity: 1, onComplete: function() {
									$('.animation-map-5 .overlay').addClass('pulse');
								}}, '-=1.2')
								.fromTo($('.animation-map-5 .text-platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=3')
								.fromTo($('.animation-map-5 .text'), 1, {y: "-10%", opacity:0, transformOrigin: "50% 50%"}, {y:"0%", opacity:1, ease: Power4.easeIn, onComplete: function() {
									$('.animation-map-5 .text').addClass('pulse');
								} }, '-=3')
								.fromTo($('.animation-map-5 .connector .vst0'), 1, {drawSVG:"0%"}, {drawSVG:"102%", ease: Power4.easeOut}, '-=2')
								.fromTo($('.animation-map-5 .connector-dot'), 0.5, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=1.5')
								.fromTo($('.animation-map-5 .mans-platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=1.5')
								.staggerFromTo($('.animation-map-5 .man-wrapper .floor'), 0.5, {opacity:0}, {opacity:1, ease: Power1.easeOut}, 0.1, '-=0.8')
								.staggerFromTo($('.animation-map-5 .man-wrapper .comp'), 1, {y:"102%"}, {y:"0%", ease: Power1.easeOut}, 0.1, '-=0.8')
								.staggerFromTo($('.animation-map-5 .man-wrapper .man'), 1, {opacity:0}, {opacity:1, ease: Power1.easeOut}, 0.1, '-=0.2')
								.fromTo($('.animation-map-5 .icon-wrapper .plate'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=2.5')
								.fromTo($('.animation-map-5 .icon-wrapper .icon'), 0.5, {y:"102%"}, {y:"0%", ease: Power1.easeOut, onComplete: function() {
									$('.animation-map-5 .icon-wrapper .icon').addClass('pulse');
								}}, '-=1.8');
		
				

			var blockFiveScene = new ScrollMagic.Scene({
				duration: 0,
				triggerElement: '.chain__info--block.info-5',
				triggerHook: 0.5,
				reverse: false
			})
			.setTween(blockFive)
			.addTo(controller);



			/* ---------- base animation ---------- */

			$('.chain__info--block').each(function() {
				var thisPos = $(this).find('.text-title'),
						thisPosSplit = new SplitText(thisPos, {type:"chars", charsClass:"char"});
				$(this).find('.char').wrapInner('<div>');

				var contentFadeUp = new ScrollMagic
				.Scene({
					triggerElement: this,
					reverse: false
				})
				.setClassToggle(this, "animated")
				.addTo(controller);
			});

		}




			/* ---------- footer ---------- */

			var footerTl = new TimelineMax();

			footerTl
							.staggerFromTo($('.main__footer .socials li'), 1, {opacity:0, y:20}, {opacity:1, y:0, ease: Back.easeOut.config(4)}, 0.05)
							.fromTo($('.footer-logo'), 0.5, {opacity:0, y:20}, {opacity:1, y:0, ease: Back.easeOut.config(4)}, '-=1')
							.fromTo($('.main__footer .dev-info'), 0.5, {opacity:0, y:20}, {opacity:1, y:0, ease: Back.easeOut.config(4)}, '-=1')
							.staggerFromTo($('.footer-menu li'), 1, {opacity:0, x:-20}, {opacity:1, x:0, ease: Power4.easeOut}, 0.05, '-=0.5')
							.fromTo($('.main__footer .copy'), 0.5, {opacity:0, y:20}, {opacity:1, y:0, ease: Back.easeOut.config(4)}, '-=0.5');

			var footerScene = new ScrollMagic.Scene({
				duration: 0,
				triggerElement: '.main__footer',
				triggerHook: 1,
				reverse: false
			})
			.setTween(footerTl)
			.addTo(controller);


			var subTl = new TimelineMax();


			if($('.sub-main').length) {

				$('.animation').each(function() {

					var $this = $(this);
					if($('.section-title').length) {
						var sectionTitle = $this.find('.section-title'),
						sectionTitleSplit = new SplitText(sectionTitle, {type:"chars", charsClass:"char"});
						$this.find('.char').wrapInner('<div>');
					}
				});

				setTimeout(function() {
					$('.animation').addClass('animated');
				}, 100);
				
				$('.main__header').addClass('fixed');
				$('.socials-main').addClass('fixed');
				$('.sub-main').css('padding-top', $('.main__header').outerHeight() + 'px');

				subTl
						.set($('.socials-main'), {visibility:'visible'})
						.staggerFromTo($('.socials-main li'), 1, {opacity:0, x: 50}, {opacity:1, x:0, ease: Back.easeOut.config(3) }, 0.1);
			}




			/* ---------- persons ---------- */

			if($(window).width() < 1025) {

				$('.person__item--thumb').on('click', function() {
					$('.person__item--thumb').not($(this)).removeClass('active');
					$(this).stop().addClass('active');
				});

				$(document).on('click touchstart', function (event) {
					if (!$(event.target).closest('.person__item--thumb').length) {
						$('.person__item--thumb').removeClass('active');
					}
				});
			}


			if($('.person__item').length) {
				$('.person__item').each(function() {
					var personAnimation = new TimelineMax(),
							$this = $(this);
					personAnimation
												.set($this, {visibility:'visible'})
												.fromTo($this, 1, {y:50, opacity:0}, {y:0, opacity:1, delay:0.2});
					var personAnimationScene = new ScrollMagic
					.Scene({
						triggerElement: this,
						triggerHook: 0.9,
						reverse: false
					})
					.setTween(personAnimation)
					.addTo(controller);
				});
			}

			if($('.small-title').length) {
				$('.small-title').each(function() {
					var smalltitleAnimation = new TimelineMax(),
							$this = $(this);
					smalltitleAnimation
												.set($this, {visibility:'visible'})
												.fromTo($this, 1, {y:50, opacity:0}, {y:0, opacity:1});
					var smalltitleAnimationScene = new ScrollMagic
					.Scene({
						triggerElement: this,
						triggerHook: 0.9,
						reverse: false
					})
					.setTween(smalltitleAnimation)
					.addTo(controller);
				});
			}


			if($('.partners-item').length) {
				$('.partners-item').each(function() {
					var partnersItemAnimation = new TimelineMax(),
							$this = $(this);
					partnersItemAnimation
												.set($this, {visibility:'visible'})
												.fromTo($this, 1, {y:50, opacity:0}, {y:0, opacity:1});
					var partnersItemAnimationScene = new ScrollMagic
					.Scene({
						triggerElement: this,
						triggerHook: 0.9,
						reverse: false
					})
					.setTween(partnersItemAnimation)
					.addTo(controller);
				});
			}

			if($('.socials-media').length) {

					var socMediaAnimation = new TimelineMax();
					socMediaAnimation
												.set($('.socials-media, .socials-media li .icon, .socials-media li .text'), {visibility:'visible'})
												.fromTo($('.socials-media li .icon'), 1, {x:-20, opacity:0}, {x:0, opacity:1, delay:0.1})
												.fromTo($('.socials-media li .text'), 1, {x:20, opacity:0}, {x:0, opacity:1, delay:0.2}, '.5');
					var socMediaAnimationScene = new ScrollMagic
					.Scene({
						triggerElement: '.socials-media',
						triggerHook: 0.9,
						reverse: false
					})
					.setTween(socMediaAnimation)
					.addTo(controller);
				
			}


			if($('.roadmap .link-list').length) {

					setTimeout(function() {
						$('body').find('#ascrail2001 .nicescroll-cursors').addClass('show');
					}, 2000);
					

					var linkAnimation = new TimelineMax();
					linkAnimation
												.set($('.link-list ul li, .roadmap-timeline'), {visibility:'visible'})
												.staggerFromTo($('.link-list ul li'), 1, {y:20, opacity:0}, {y:0, opacity:1, delay:0.1}, 0.1)
												.staggerFromTo($('.roadmap-timeline .event-item'), 1, {y:-50, opacity:0}, {y:0, opacity:1, delay:0.1}, 0.2, '-=1');
					var linkAnimationScene = new ScrollMagic
					.Scene({
						triggerElement: '.link-list',
						triggerHook: 0.9,
						reverse: false
					})
					.setTween(linkAnimation)
					.addTo(controller);
				
			}





			/* ---------- business-partnerships-slider ---------- */

			if($('.business-partnerships-slider').length) {

				$('.business-partnerships-slider').on('init', function(event, slick, currentSlide, nextSlide){
					$('.business-partnerships .slider-preloader').addClass('slider-loaded');
					$('.business-partnerships .slider-wrapper').css('height', 'auto').addClass('slider-loaded');
					var $firstAnimatingElements = $('div.slide:first-child').find('[data-animation]');
					doAnimations($firstAnimatingElements);
				});



				$('.business-partnerships-slider').slick({
					slidesToShow: 1,
					slidesToScroll: 1,
					speed: 500,
					swipe: false,
					arrows: false,
					dots: true,
					infinite: true,
					fade: true,
					autoplay: true,
					autoplaySpeed: 5000,
					responsive: [
					{
						breakpoint: 1025,
						settings: {
							swipe: true,
							adaptiveHeight: true
						}
					}
					]
				});

				$('.business-partnerships-slider .slick-dots li button').text('');

				$('.business-partnerships-slider .slick-dots').wrap('<div class="dots-wrapper"><div></div></div>');

				function doAnimations(elements) {
					var animationEndEvents = 'webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend';
					elements.each(function() {
						var $this = $(this);
						var $animationDelay = $this.data('delay');
						var $animationType = 'slide-content-animated ' + $this.data('animation');
						$this.css({
							'animation-delay': $animationDelay,
							'-webkit-animation-delay': $animationDelay
						});
						$this.addClass($animationType).one(animationEndEvents, function() {
							$this.removeClass($animationType);
						});
					});
				}

				$('.business-partnerships-slider').on('init', function(e, slick) {
					    
				});
				$('.business-partnerships-slider').on('beforeChange', function(e, slick, currentSlide, nextSlide) {
					var $animatingElements = $('div.slide[data-slick-index="' + nextSlide + '"]').find('[data-animation]');
					doAnimations($animatingElements);    
				});

			}

			/* ---------- paper ---------- */

			$('.current-language').on('click', function() {
				$(this).stop().toggleClass('lang-show');
				$(this).parent().find('.languages-list').stop().slideToggle(200);
			});

			$('.languages .languages-list li a').on('click', function() {
				var thisLang = $(this).parent().attr('data-lang');
				$('.languages .languages-list li').removeClass('active');
				$('.current-language').removeClass('lang-show');
				$(this).parent().addClass('active');
				$('.languages .current-language span').text($(this).text());
				$('.languages-list').slideUp(200);
			});



			/* ---------- roadmap ---------- */

			function roadScroller() {
				$(".roadmap .right-side").niceScroll({
					cursoropacitymax: 1,
					cursorcolor: "#1455a6",
					autohidemode: false,
					zindex: "2",
					scrollspeed: 200,
					cursordragontouch: true,
					cursorborderradius: "0px",
					Smoothscroll : true,
					cursorwidth: "5px",
					cursorborder: "0px solid transparent"
				});
			}


			if($(window).width() > 767) {

				var hh = $('.main__header').outerHeight()
						fh = $('.main__footer').outerHeight()
						rightContainer = $('.roadmap .right-side');

				$('.roadmap').height($(window).height() - (hh + fh));

				roadScroller();

				setTimeout(function() {
					TweenMax.to(rightContainer, 0, {scrollTo:{y:"#event-item5", offsetY:-20}, ease: Power0.easeNone});
				}, 200);
				

				$(".roadmap .link-list .link").each(function(index){
					$(this).click(function(){
						TweenMax.to(rightContainer, 2, {scrollTo:{y:"#event-item" + (index+1), offsetY:20}, ease: Power4.easeInOut});
					});
				});
			}



			/* ---------- sticky sidebar ---------- */

			/*if($('.phantom-force').length) {
				$('.phantom-force .sidebar-col').stickySidebar({
					topSpacing: 100,
					bottomSpacing: 200
				});

				$(window).on('scroll', function() {
					var position = $('.inner-wrapper-sticky').css('position');
					if(position == 'fixed') {
						$('.inner-wrapper-sticky').addClass('padding');
					}
					else {
						$('.inner-wrapper-sticky').removeClass('padding');
					}
				});
			}*/



				/* ---------- white paper ---------- */

			var paperImageTl = new TimelineMax();
			
				paperImageTl
								.set($('.paper-image-map'), {visibility:'visible'})
								.fromTo($('.paper-image-map .man-platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut})
								.fromTo($('.paper-image-map .comp'), 1, {y: "102%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=0.5')
								.fromTo($('.paper-image-map .man'), 1, {opacity:0}, {opacity:1, ease: Power4.easeOut }, '-=0.3')
								.fromTo($('.paper-image-map .connector'), 1, {drawSVG:"0%"}, {drawSVG:"102%", ease: Power4.easeOut}, '-=1.3')
								.staggerFromTo($('.paper-image-map .connector-dot'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut}, 0.1, '-=1')
								.fromTo($('.paper-image-map .text-platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Back.easeOut.config(2)}, '-=1.3')
								.fromTo($('.paper-image-map .text-letters'), 1, {y: "-10%", opacity:0, transformOrigin: "50% 50%"}, {y:"0%", opacity:1, ease: Power4.easeIn, onComplete: function() {
									$('.paper-image-map .text-letters').addClass('pulse');
								} }, '-=1.5')
								.fromTo($('.paper-image-map .display-wrapper .display-platform'), 1, {scaleY:0, scaleX:0, transformOrigin: "50% 50%"}, {scaleY:1, scaleX:1, ease: Expo.easeOut}, '-=1')
								.fromTo($('.paper-image-map .display'), 1, {y: "100%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut, onComplete: function() {
									$('.paper-image-map .display').addClass('pulse');
								}}, '-=0.7')
								.fromTo($('.paper-image-map .server-1'), 1, {y: "120%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=0.7')
								.fromTo($('.paper-image-map .server-2'), 1, {y: "120%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=0.8')
								.fromTo($('.paper-image-map .server-3'), 1, {y: "120%", transformOrigin: "50% 50%"}, {y:"0%", ease: Power4.easeOut }, '-=0.9')
								.fromTo($('.paper-image-map .flag'), 1, {opacity: 0}, {opacity: 1}, '-=0.5');

			var blockOneScene = new ScrollMagic.Scene({
				duration: 0,
				triggerElement: '.chain__info--block.info-1',
				triggerHook: 0.5,
				reverse: false
			})
			.setTween(blockOne)
			.addTo(controller);
			


	});











	/*window load*/
	$(window).on('load', function() {

	});




	






	/*window resize*/
	$(window).resize(function() {

		var rlst = $(window).scrollTop(),
				rmainOffset = $('#main').offset().top;


		/* ---------- header ---------- */

		if(rlst > rmainOffset) {
			$('.main__header').addClass('white');
		}


		$(window).on('scroll', function() {
			var rst = $(this).scrollTop();
			rst > rmainOffset ? $('.main__header').addClass('white') : $('.main__header').removeClass('white');
		});

		if($('.sub-main').length) {
			$('.sub-main').css('padding-top', $('.main__header').outerHeight() + 'px');
		}


		/* ---------- roadmap ---------- */

		if($(window).width() > 767) {

			var rhh = $('.main__header').outerHeight()
					rfh = $('.main__footer').outerHeight();

			$('.roadmap').height($(window).height() - (rhh + rfh));
		}
		
	});




})(jQuery);	


	