import './index.less';

$(document).ready(() => {
    const $el = $('#test-element');

    const RADIUS = 35;

    function isBumpingEdge(x, y) {
        return x - RADIUS <= 0 ||
               y - RADIUS <= 0 ||
               x + RADIUS >= window.innerWidth ||
               y + RADIUS >= window.innerHeight;
    }

    function returnToCenter() {
        $el.addClass('returning');
        $el.css({ left: '50%', top: '50%' });
    }

    $(document).on('mousemove', function(event) {
        if (isBumpingEdge(event.clientX, event.clientY)) {
            returnToCenter();
        } else {
            $el.removeClass('returning');
            $el.css({ left: event.clientX, top: event.clientY });
        }
    });

    $(document).on('mouseleave', function() {
        returnToCenter();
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