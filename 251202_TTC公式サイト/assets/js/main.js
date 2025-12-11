


// Header and Footer get
document.addEventListener("DOMContentLoaded", function () {

    // 1. Load Header
    fetch("./header.html")
        .then(response => response.text())
        .then(data => {
            document.querySelector("#header-placeholder").innerHTML = data;

            // SAU KHI HEADER HIỆN RA MỚI KÍCH HOẠT MENU
            initMobileMenu();
        });

    // 2. Load Footer
    fetch("./footer.html")
        .then(response => response.text())
        .then(data => {
            document.querySelector("#footer-placeholder").innerHTML = data;
        });
});

// Hàm xử lý Menu Mobile (Tách riêng ra để gọi lại)
function initMobileMenu() {
    const openBtn = document.getElementById('js-open-btn');
    const closeBtn = document.getElementById('js-close-btn');
    const nav = document.getElementById('js-nav');
    const navBg = document.getElementById('js-nav-bg');

    // Hàm mở menu
    const openMenu = () => {
        nav.classList.add('is-active');
        if (navBg) navBg.classList.add('is-active');
    };

    // Hàm đóng menu
    const closeMenu = () => {
        nav.classList.remove('is-active');
        if (navBg) navBg.classList.remove('is-active');
    };

    if (openBtn) openBtn.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (navBg) navBg.addEventListener('click', closeMenu);

    // Click link thì đóng menu
    const navLinks = document.querySelectorAll('.nav__item a');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

document.addEventListener('DOMContentLoaded', function () {
    // 1. Cấu hình Swiper Slider (Chạy vô tận)
    const swiper = new Swiper('.hero__slider', {
        loop: true,               // Cho phép lặp lại vòng tròn
        speed: 5000,
        autoplay: {
            delay: 0,             // Không dừng lại nghỉ
            disableOnInteraction: false, // Người dùng chạm vào vẫn chạy tiếp
        },
        allowTouchMove: false,    // Cấm người dùng vuốt/kéo (chỉ để ngắm)
        // slidesPerView: 1.5,         // Hiển thị 1 ảnh mỗi lần
        slidesPerView: 'auto',
        centeredSlides: true,
        effect: 'slide',

        // Tinh chỉnh độ mượt cho animation
        freeMode: false,
    });

    // 2. Xử lý Hamburger Menu
    const openBtn = document.getElementById('js-open-btn');   // Nút Mở (Header)
    const closeBtn = document.getElementById('js-close-btn'); // Nút Đóng (Trong Nav)
    const nav = document.getElementById('js-nav');
    const navBg = document.getElementById('js-nav-bg');

    // Hàm mở menu
    const openMenu = () => {
        nav.classList.add('is-active');
        navBg.classList.add('is-active');
    };

    // Hàm đóng menu
    const closeMenu = () => {
        nav.classList.remove('is-active');
        navBg.classList.remove('is-active');
    };

    // 1. Click nút Mở
    if (openBtn) {
        openBtn.addEventListener('click', openMenu);
    }

    // 2. Click nút Đóng (X)
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMenu);
    }

    // 3. Click ra nền đen -> Đóng
    if (navBg) {
        navBg.addEventListener('click', closeMenu);
    }

    // 4. Click vào link -> Đóng
    const navLinks = document.querySelectorAll('.nav__item a');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    const backToTopBtn = document.getElementById('js-back-to-top');

    if (backToTopBtn) {
        // Sự kiện cuộn chuột
        window.addEventListener('scroll', () => {
            // Nếu cuộn xuống quá 300px thì hiện nút
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('is-visible');
            } else {
                backToTopBtn.classList.remove('is-visible');
            }
        });

        // Sự kiện click vào nút
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Chặn hành vi nhảy cóc mặc định của thẻ a
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Cuộn mượt
            });
        });
    }



});


