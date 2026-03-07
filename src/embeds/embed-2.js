import Sortable from 'sortablejs';
import { ludography } from '../data/ludography.js';
import './embed-2.less';

function derange(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * i);
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function setBubbleText($bubble, html) {
    const $text = $bubble.find('.speech-text');
    $text.fadeTo(250, 0, function() {
        const startHeight = $bubble.height();
        $(this).html(html);
        const endHeight = $bubble.height();

        if (startHeight !== endHeight) {
            $bubble.css('height', startHeight);
            $bubble[0].offsetHeight; // force reflow
            $bubble.css('height', endHeight);
            $bubble.off('transitionend.height').on('transitionend.height', function(e) {
                if (e.originalEvent.propertyName === 'height') {
                    $bubble.css('height', '').off('transitionend.height');
                }
            });
        }

        $(this).fadeTo(400, 1);
    });
}

export function init() {
    const $container = $('#embed-2');
    const n = ludography.length;

    const $bubble = $(`
        <div class="speech-bubble">
            <p class="speech-text">How well do <em>YOU</em> know Brenda? Think you can sort her games in release order?</p>
            <div class="speech-actions"></div>
        </div>
    `);
    const $btnYes = $('<button class="speech-btn speech-btn-yes">Yes!</button>');
    const $btnNo = $('<button class="speech-btn speech-btn-no">No thanks</button>');
    $bubble.find('.speech-actions').append($btnYes, $btnNo);
    let $list = null;

    $container.append($bubble);
    setTimeout(() => $bubble.addClass('visible'), 1500);

    function exitBubble(delay = 0) {
        setTimeout(() => {
            if ($list) $list.fadeOut(500);
            $bubble.addClass('exit');
            $bubble.on('transitionend.exit', function(e) {
                if (e.target === $bubble[0] && e.originalEvent.propertyName === 'transform') {
                    $bubble.off('transitionend.exit');
                    $container.addClass('dismissed');
                }
            });
        }, delay);
    }

    $btnNo.on('click', () => exitBubble());

    $btnYes.on('click', () => {
        $bubble.find('.speech-actions').fadeOut(200);
        setBubbleText($bubble, `Click and drag to sort these <em>${n}</em> games from newest to oldest!`);
        startGame();
    });

    function startGame() {
        $list = $('<div class="game-list"></div>').hide();
        $container.append($list);

        const correctOrder = [...ludography].sort((a, b) => b.year - a.year);
        const shuffled = derange([...correctOrder]);

        shuffled.forEach(game => {
            const $item = $(`
                <div class="game-item" data-year="${game.year}">
                    <div class="game-item-inner">
                        <span class="game-title"><span class="game-icon">${game.icon}</span><span class="game-name">${game.name}</span></span>
                        <span class="game-year">${game.year}</span>
                    </div>
                </div>
            `);
            $list.append($item);
        });

        $list.delay(300).fadeIn(500);

        let solved = false;

        function checkItems() {
            if (solved) return;
            let allCorrect = true;
            $list.find('.game-item').each(function(i) {
                const isCorrect = $(this).data('year') === correctOrder[i].year;
                $(this).toggleClass('correct', isCorrect);
                if (!isCorrect) allCorrect = false;
            });
            $container.toggleClass('solved', allCorrect);

            if (allCorrect) {
                solved = true;
                setBubbleText($bubble, 'Nice work — you nailed it!');
                exitBubble(5000);
            }
        }

        Sortable.create($list[0], {
            animation: 150,
            forceFallback: true,
            ghostClass: 'dragging',
            chosenClass: 'chosen',
            fallbackClass: 'drag-ghost',
            onEnd: checkItems
        });
    }
}
