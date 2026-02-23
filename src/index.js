import './index.less';

$(document).ready(async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') ?? '1';

    if (id === '1') {
        const { init } = await import('./embeds/embed-1.js');
        $('#embed-1').show();
        init();
    } else if (id === '2') {
        const { init } = await import('./embeds/embed-2.js');
        $('#embed-2').show();
        init();
    }
});
