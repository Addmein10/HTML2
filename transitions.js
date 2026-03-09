document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.remove('fade-out');
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', e => {
            const dest = link.href;
            if (dest.includes(window.location.hostname) || dest.startsWith('/')) {
                e.preventDefault();
                document.body.classList.add('fade-out');
                setTimeout(() => { window.location.href = dest; }, 500);
            }
        });
    });
});