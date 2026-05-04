const themeToggles = document.querySelectorAll('.theme-btn-trigger');
const sunIcons = document.querySelectorAll('.sun-bro');
const moonIcons = document.querySelectorAll('.moon-bro');

themeToggles.forEach(btn => {
    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        
        sunIcons.forEach(icon => {
            icon.style.display = isDark ? 'none' : 'block';
        });
        moonIcons.forEach(icon => {
            icon.style.display = isDark ? 'block' : 'none';
        });
    });
});

const hamburgerBtn = document.getElementById('burger-brawl');
const closeBtn = document.getElementById('close-mob-aboba');
const mobileMenu = document.getElementById('mobile-menu-clash');
const mobileNavLinks = document.querySelectorAll('.mob-link-donk');

hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.add('open');
});

closeBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
});

mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });
});

const copyButtons = document.querySelectorAll('.copy-btn-ninja');

copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const textToCopy = btn.previousElementSibling.querySelector('.contact-txt-gigachad').textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
            const originalIcon = btn.innerHTML;
            btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
            setTimeout(() => {
                btn.innerHTML = originalIcon;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    });
});