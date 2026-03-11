document.addEventListener('DOMContentLoaded', () => {
    const bannerItems = document.querySelectorAll('.featured-banner-item');
    let currentBanner = 0;

    function showBanner(index) {
        bannerItems.forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    function nextBanner() {
        currentBanner = (currentBanner + 1) % bannerItems.length;
        showBanner(currentBanner);
    }

    // Show the first banner initially
    showBanner(currentBanner);

    // Auto-rotate banners every 5 seconds
    setInterval(nextBanner, 5000);
}); 