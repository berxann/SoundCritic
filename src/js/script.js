'use strict';

for (const carousel of document.querySelectorAll('[data-carousel]')) {
    if (!window.jQuery?.fn.slick) continue;

    const $ = window.jQuery;
    const track = carousel.querySelector('[data-carousel-track]');
    const controls = carousel.querySelector('.carousel-controls');
    const trackId = track.id;
    const previous = controls.querySelector('.carousel-prev');
    const next = controls.querySelector('.carousel-next');
    const tracks = carousel.dataset.carousel === 'tracks';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    previous.setAttribute('aria-controls', trackId);
    next.setAttribute('aria-controls', trackId);

    $(track).slick({
        accessibility: true,
        adaptiveHeight: !tracks,
        infinite: false,
        rows: 0,
        prevArrow: $(previous),
        nextArrow: $(next),
        speed: reducedMotion.matches ? 0 : 220,
        slidesToShow: tracks ? 4 : 1,
        responsive: tracks ? [
            { breakpoint: 1040, settings: { slidesToShow: 3 } },
            { breakpoint: 740, settings: { slidesToShow: 2 } },
            { breakpoint: 420, settings: { slidesToShow: 1 } }
        ] : []
    });
    controls.hidden = false;

    function syncArrows() {
        const slick = $(track).slick('getSlick');
        const last = slick.slideCount - slick.options.slidesToShow;
        previous.disabled = slick.currentSlide <= 0;
        next.disabled = slick.currentSlide >= last;
        controls.hidden = last <= 0;
    }

    syncArrows();
    $(track).on('afterChange reInit breakpoint', syncArrows);
    reducedMotion.addEventListener('change', () => {
        $(track).slick('slickSetOption', 'speed', reducedMotion.matches ? 0 : 220);
    });
}
