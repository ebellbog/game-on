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
});