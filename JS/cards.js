function initCardsPage() {
    console.log("✅ initCardsPage is running...");
    const container = document.querySelector(".CardsWrapper--container");
    if (!container) {
        console.error("❌ CardsWrapper--container not found!");
        return;
    }

    console.log("✅ CardsWrapper--container found, initializing Swiper...");
    new Swiper(".CardsWrapper--container", {
        loop: true,
        slidesPerView: 2,
        centeredSlides: true,
        spaceBetween: 20,
        grabCursor: true,
        speed: 500,
        effect: 'coverflow',
        coverflowEffect: {
            rotate: -90,
            depth: 600,
            modifier: 0.5,
            slideShadows: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        autoplay: {
            delay: 6000,
            disableOnInteraction: false,
        }
    });
    console.log("🎉 Swiper initialized successfully!");
}




