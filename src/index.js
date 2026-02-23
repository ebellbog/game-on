import './index.less';

$(document).ready(() => {
    const $el = $('#test-element');

    $(document).on('mousemove', function(event) {
        $el.removeClass('returning');
        $el.css({ left: event.clientX, top: event.clientY });
    });

    $(document).on('mouseleave', function() {
        $el.addClass('returning');
        $el.css({ left: '50%', top: '50%' });
    });

    $(document).on('mousedown', function() {
        $el.addClass('clicked');
    }).on('mouseup', function() {
        $el.removeClass('clicked');
    });

    $(document).on('keydown', function(event) {
        if (event.code === 'Space') $el.addClass('space-pressed');
    }).on('keyup', function(event) {
        if (event.code === 'Space') $el.removeClass('space-pressed');
    });
});