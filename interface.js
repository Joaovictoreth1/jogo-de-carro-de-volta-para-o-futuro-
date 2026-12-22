const screens = [...document.querySelectorAll('.screen')];
const track = document.getElementById('game-container');
const activeScreen = () => screens.find(screen => !screen.classList.contains('hidden'));
let previous = activeScreen();

const observer = new MutationObserver(() => {
    const current = activeScreen();
    if (current === previous) return;
    previous = current;
    (current ? current.querySelector('button') : track).focus({ preventScroll: true });
});

for (const screen of screens) {
    observer.observe(screen, { attributes: true, attributeFilter: ['class'] });
}

for (const dialog of document.querySelectorAll('.screen[role="dialog"]')) {
    dialog.addEventListener('keydown', event => {
        if (event.key !== 'Tab') return;
        const buttons = dialog.querySelectorAll('button');
        const start = buttons[0];
        const end = buttons[buttons.length - 1];
        if (event.shiftKey ? document.activeElement === start : document.activeElement === end) {
            event.preventDefault();
            (event.shiftKey ? end : start).focus();
        }
    });
}
