jQuery(document).ready(function($) {
    // Back to top button
    $(window).scroll(function() {
        if ($(this).scrollTop() > 120) {
            $('.back-to-top').fadeIn('fast');
        } else {
            $('.back-to-top').fadeOut('fast');
        }
    });
    $('.back-to-top').click(function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'easeInOutExpo');
        return false;
    });

    // Sticky header wrapper height sync
    if ($.fn.sticky) {
        $("#header").sticky({
            topSpacing: 0,
            zIndex: '1100'
        });
    }

    // Intro Carousel
    if ($.fn.owlCarousel && $("#intro-carousel").length) {
        $("#intro-carousel").owlCarousel({
            autoplay: true,
            dots: false,
            loop: true,
            animateOut: 'fadeOut',
            items: 1
        });
    }

    // WOW animations
    if (typeof WOW === 'function') {
        new WOW().init();
    }

    // Desktop menu Superfish
    if ($.fn.superfish) {
        $('.nav-menu').superfish({
            animation: {
                opacity: 'show'
            },
            speed: 250,
            delay: 200
        });
    }

    // Mobile Navigation Drawer Setup
    if ($('#nav-menu-container').length && !$('#mobile-nav').length) {
        var $mobile_nav = $('#nav-menu-container').clone().prop({
            id: 'mobile-nav'
        });
        $mobile_nav.find('> ul').attr({
            'class': '',
            'id': ''
        });
        $('body').append($mobile_nav);

        // Place mobile nav toggle cleanly in header container beside logo-right
        if (!$('#mobile-nav-toggle').length) {
            if ($('#logo-right').length) {
                $('#logo-right').after('<button type="button" id="mobile-nav-toggle" aria-label="Toggle Navigation"><i class="fa fa-bars"></i></button>');
            } else {
                $('#header .container').append('<button type="button" id="mobile-nav-toggle" aria-label="Toggle Navigation"><i class="fa fa-bars"></i></button>');
            }
        }

        if (!$('#mobile-body-overly').length) {
            $('body').append('<div id="mobile-body-overly"></div>');
        }
        $('#mobile-nav').find('.menu-has-children').prepend('<i class="fa fa-chevron-down"></i>');

        $(document).on('click', '.menu-has-children i', function(e) {
            $(this).next().toggleClass('menu-item-active');
            $(this).nextAll('ul').eq(0).slideToggle(200);
            $(this).toggleClass("fa-chevron-up fa-chevron-down");
        });

        $(document).on('click', '#mobile-nav .menu-has-children > a[href="#"]', function(e) {
            e.preventDefault();
            $(this).prev('i').trigger('click');
        });

        $(document).on('click', '#mobile-nav-toggle', function(e) {
            $('body').toggleClass('mobile-nav-active');
            $('#mobile-nav-toggle i').toggleClass('fa-times fa-bars');
            $('#mobile-body-overly').fadeToggle(200);
        });

        $(document).click(function(e) {
            var container = $("#mobile-nav, #mobile-nav-toggle");
            if (!container.is(e.target) && container.has(e.target).length === 0) {
                if ($('body').hasClass('mobile-nav-active')) {
                    $('body').removeClass('mobile-nav-active');
                    $('#mobile-nav-toggle i').removeClass('fa-times').addClass('fa-bars');
                    $('#mobile-body-overly').fadeOut(200);
                }
            }
        });
    }

    // Smooth Scroll for in-page anchors
    $('.nav-menu a, #mobile-nav a, .scrollto').on('click', function(e) {
        if (this.hash && location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            if (target.length) {
                e.preventDefault();
                var top_space = 0;
                if ($('#header').length) {
                    top_space = $('#header').outerHeight();
                }
                $('html, body').animate({
                    scrollTop: target.offset().top - top_space
                }, 800, 'easeInOutExpo');
                if ($(this).parents('.nav-menu').length) {
                    $('.nav-menu .menu-active').removeClass('menu-active');
                    $(this).closest('li').addClass('menu-active');
                }
                if ($('body').hasClass('mobile-nav-active')) {
                    $('body').removeClass('mobile-nav-active');
                    $('#mobile-nav-toggle i').removeClass('fa-times').addClass('fa-bars');
                    $('#mobile-body-overly').fadeOut(200);
                }
                return false;
            }
        }
    });

    // Magnific Popup
    if ($.fn.magnificPopup && $('.portfolio-popup').length) {
        $('.portfolio-popup').magnificPopup({
            type: 'image',
            removalDelay: 300,
            mainClass: 'mfp-fade',
            gallery: {
                enabled: true
            },
            zoom: {
                enabled: true,
                duration: 300,
                easing: 'ease-in-out',
                opener: function(openerElement) {
                    return openerElement.is('img') ? openerElement : openerElement.find('img');
                }
            }
        });
    }

    // Testimonials Carousel
    if ($.fn.owlCarousel && $(".testimonials-carousel").length) {
        $(".testimonials-carousel").owlCarousel({
            autoplay: true,
            dots: true,
            loop: true,
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                992: { items: 3 }
            }
        });
    }

    // Live Conference Countdown Timer
    if ($('#countdown-days').length) {
        var conferenceTarget = new Date('2027-03-21T09:00:00+05:30').getTime();
        function updateConferenceCountdown() {
            var now = new Date().getTime();
            var diff = conferenceTarget - now;
            if (diff > 0) {
                var days = Math.floor(diff / (1000 * 60 * 60 * 24));
                var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                var mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                var secs = Math.floor((diff % (1000 * 60)) / 1000);
                $('#countdown-days').text(days < 10 ? '0' + days : days);
                $('#countdown-hours').text(hours < 10 ? '0' + hours : hours);
                $('#countdown-mins').text(mins < 10 ? '0' + mins : mins);
                $('#countdown-secs').text(secs < 10 ? '0' + secs : secs);
            }
        }
        updateConferenceCountdown();
        setInterval(updateConferenceCountdown, 1000);
    }

    // Fullscreen Portrait Lightbox (Committees & Contact Us)
    var $portraitBoxes = $('.exec-avatar.has-photo, .convener-avatar, .member-avatar-badge.has-photo, .contact-person-avatar').filter(function() {
        return $(this).find('img').length > 0;
    });

    if ($portraitBoxes.length) {
        var portraits = [];
        $portraitBoxes.each(function(index) {
            var $box = $(this);
            var $img = $box.find('img').first();
            var $card = $box.closest('.exec-profile-item, .convener-card-mini, .committee-member-tile, .contact-person-card');
            var name = ($card.find('.exec-name, .convener-name, .member-tile-name, .contact-person-name').first().text() || $img.attr('alt') || '').trim().replace(/\s+/g, ' ');
            var role = ($card.find('.exec-role, .convener-inst, .member-tile-inst, .contact-role-tag').first().text() || '').trim().replace(/\s+/g, ' ');
            var fullSrc = $img.attr('data-full') || $img.attr('src');

            $box.attr({
                'role': 'button',
                'tabindex': '0',
                'aria-label': 'View full portrait of ' + name,
                'title': 'Click to view full portrait'
            }).data('lightbox-idx', index);

            portraits.push({
                src: fullSrc,
                fallbackSrc: $img.attr('src'),
                name: name,
                role: role,
                trigger: $box
            });
        });

        var lightboxHtml = '' +
            '<div id="midas-portrait-lightbox" class="midas-portrait-lightbox" role="dialog" aria-modal="true" aria-label="Portrait Viewer" aria-hidden="true">' +
                '<button type="button" class="midas-lightbox-close" aria-label="Close full portrait"><i class="fa-solid fa-xmark"></i></button>' +
                '<button type="button" class="midas-lightbox-nav midas-lightbox-prev" aria-label="Previous portrait"><i class="fa-solid fa-chevron-left"></i></button>' +
                '<div class="midas-lightbox-stage">' +
                    '<img class="midas-lightbox-img" src="" alt="">' +
                    '<div class="midas-lightbox-caption">' +
                        '<h4 class="midas-lightbox-name"></h4>' +
                        '<p class="midas-lightbox-role"></p>' +
                        '<span class="midas-lightbox-counter"></span>' +
                    '</div>' +
                '</div>' +
                '<button type="button" class="midas-lightbox-nav midas-lightbox-next" aria-label="Next portrait"><i class="fa-solid fa-chevron-right"></i></button>' +
            '</div>';

        var $lightbox = $(lightboxHtml).appendTo('body');
        var $lbImg = $lightbox.find('.midas-lightbox-img');
        var $lbName = $lightbox.find('.midas-lightbox-name');
        var $lbRole = $lightbox.find('.midas-lightbox-role');
        var $lbCounter = $lightbox.find('.midas-lightbox-counter');
        var currentIdx = 0;
        var lastTrigger = null;

        function showPortrait(idx) {
            currentIdx = (idx + portraits.length) % portraits.length;
            var item = portraits[currentIdx];
            $lbImg.off('error.lb').one('error.lb', function() {
                if (item.fallbackSrc && $lbImg.attr('src') !== item.fallbackSrc) {
                    $lbImg.attr('src', item.fallbackSrc);
                }
            });
            $lbImg.attr({ src: item.src, alt: item.name });
            $lbName.text(item.name);
            $lbRole.text(item.role).toggle(Boolean(item.role));
            $lbCounter.text((currentIdx + 1) + ' / ' + portraits.length);
            var showNav = portraits.length > 1;
            $lightbox.find('.midas-lightbox-nav').toggle(showNav);
        }

        function openLightbox(idx) {
            lastTrigger = portraits[idx] && portraits[idx].trigger ? portraits[idx].trigger : null;
            showPortrait(idx);
            $lightbox.addClass('is-open').attr('aria-hidden', 'false');
            $('body').addClass('midas-lightbox-open');
            $lightbox.find('.midas-lightbox-close').trigger('focus');
        }

        function closeLightbox() {
            $lightbox.removeClass('is-open').attr('aria-hidden', 'true');
            $('body').removeClass('midas-lightbox-open');
            if (lastTrigger && lastTrigger.length) {
                lastTrigger.trigger('focus');
            }
        }

        $portraitBoxes.on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            openLightbox(Number($(this).data('lightbox-idx')) || 0);
        }).on('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(Number($(this).data('lightbox-idx')) || 0);
            }
        });

        $lightbox.find('.midas-lightbox-close').on('click', closeLightbox);
        $lightbox.find('.midas-lightbox-prev').on('click', function(e) {
            e.stopPropagation();
            showPortrait(currentIdx - 1);
        });
        $lightbox.find('.midas-lightbox-next').on('click', function(e) {
            e.stopPropagation();
            showPortrait(currentIdx + 1);
        });
        $lightbox.on('click', function(e) {
            if (!$(e.target).closest('.midas-lightbox-img, .midas-lightbox-caption, .midas-lightbox-nav').length) {
                closeLightbox();
            }
        });
        $(document).on('keydown.midasLightbox', function(e) {
            if (!$lightbox.hasClass('is-open')) return;
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                showPortrait(currentIdx - 1);
            } else if (e.key === 'ArrowRight') {
                showPortrait(currentIdx + 1);
            }
        });
    }
});
