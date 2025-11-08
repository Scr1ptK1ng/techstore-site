document.addEventListener('DOMContentLoaded', function() {

    // 1. Переключение темы
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-theme');
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            body.classList.toggle('dark-theme');
            if (body.classList.contains('dark-theme')) {
                this.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'dark');
            } else {
                this.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // 2. Кнопка "Наверх" + сжатие header
    const scrollTopBtn = document.getElementById('scroll-top');
    const header = document.querySelector('header');

    window.addEventListener('scroll', function() {
        const scroll = window.pageYOffset;

        if (scrollTopBtn) {
            scroll > 300 ? scrollTopBtn.classList.add('show') : scrollTopBtn.classList.remove('show');
        }

        if (header) {
            scroll > 50 ? header.classList.add('scrolled') : header.classList.remove('scrolled');
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 3. Валидация формы
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const messageField = document.getElementById('message');
        const charCount = document.querySelector('.char-count');

        if (messageField && charCount) {
            messageField.addEventListener('input', function() {
                const len = this.value.length;
                charCount.textContent = `${len} / 500`;
                charCount.style.color = len > 500 ? 'var(--danger)' : 'var(--text-light)';
            });
        }

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let valid = true;

            const name = document.getElementById('name');
            const nameError = document.getElementById('name-error');
            if (name.value.trim().length < 2) {
                nameError.textContent = 'Атыңызды толық енгізіңіз (кемінде 2 символ)';
                name.classList.add('error');
                valid = false;
            } else {
                nameError.textContent = '';
                name.classList.remove('error');
            }

            const email = document.getElementById('email');
            const emailError = document.getElementById('email-error');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                emailError.textContent = 'Дұрыс email мекенжайын енгізіңіз';
                email.classList.add('error');
                valid = false;
            } else {
                emailError.textContent = '';
                email.classList.remove('error');
            }

            const phone = document.getElementById('phone');
            const phoneError = document.getElementById('phone-error');
            if (!/^\+?[0-9]{10,12}$/.test(phone.value.replace(/[\s()-]/g, ''))) {
                phoneError.textContent = 'Дұрыс телефон нөмірін енгізіңіз';
                phone.classList.add('error');
                valid = false;
            } else {
                phoneError.textContent = '';
                phone.classList.remove('error');
            }

            const messageError = document.getElementById('message-error');
            if (messageField.value.trim().length < 10) {
                messageError.textContent = 'Хабарлама кемінде 10 символдан тұруы керек';
                messageField.classList.add('error');
                valid = false;
            } else {
                messageError.textContent = '';
                messageField.classList.remove('error');
            }

            const agree = document.getElementById('agree');
            const agreeError = document.getElementById('agree-error');
            if (!agree.checked) {
                agreeError.textContent = 'Жалғастыру үшін келісуіңіз керек';
                valid = false;
            } else {
                agreeError.textContent = '';
            }

            if (valid) {
                showSuccessModal();
                contactForm.reset();
                if (charCount) charCount.textContent = '0 / 500';
            }
        });
    }

    // 4. Модальное окно
    function showSuccessModal() {
        const modal = document.getElementById('success-modal');
        if (!modal) return;

        modal.classList.add('show');

        const closeBtn = modal.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.onclick = () => modal.classList.remove('show');
        }

        modal.onclick = (e) => {
            if (e.target === modal) modal.classList.remove('show');
        };

        setTimeout(() => modal.classList.remove('show'), 3000);
    }

    // 5. Фильтрация товаров (каталог)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const category = this.getAttribute('data-category');
                productCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 6. Вкладки на странице товара
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanels.forEach(panel => panel.classList.remove('active'));
                this.classList.add('active');
                const panel = document.getElementById(this.getAttribute('data-tab'));
                if (panel) panel.classList.add('active');
            });
        });
    }

    // 7. Галерея миниатюр
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('main-product-image');

    if (thumbnails.length > 0 && mainImage) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                mainImage.src = this.src;
            });
        });
    }

    // 8. Счетчик количества
    const decreaseBtn = document.getElementById('decrease-qty');
    const increaseBtn = document.getElementById('increase-qty');
    const quantityInput = document.getElementById('quantity');

    if (decreaseBtn && increaseBtn && quantityInput) {
        decreaseBtn.addEventListener('click', () => {
            let val = parseInt(quantityInput.value);
            if (val > 1) quantityInput.value = val - 1;
        });

        increaseBtn.addEventListener('click', () => {
            let val = parseInt(quantityInput.value);
            const max = parseInt(quantityInput.getAttribute('max'));
            if (val < max) quantityInput.value = val + 1;
        });
    }

    // 9. Добавление в корзину
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            this.innerHTML = '<i class="fas fa-check"></i> Қосылды!';
            this.style.backgroundColor = 'var(--success)';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shopping-cart"></i> Себетке қосу';
                this.style.backgroundColor = '';
            }, 2000);
        });
    });

    // 10. Анимация при прокрутке
    function animateOnScroll() {
        document.querySelectorAll('.product-card, .feature-item').forEach(el => {
            const top = el.getBoundingClientRect().top;
            if (top < window.innerHeight - 100) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    }
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();

    // 11. Подсветка активной страницы
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // 12. Плавная прокрутка к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    console.log('TechStore JavaScript жүктелді!');
});