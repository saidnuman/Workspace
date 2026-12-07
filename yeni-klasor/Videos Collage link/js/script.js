document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const paginationText = document.getElementById('pagination');
    const cards = document.querySelectorAll('.card');
    const wrapper = document.querySelector('.carousel-wrapper'); // Görünürlük alanı
    
    let currentIndex = 0;

    function getItemsPerView() {
        if (window.innerWidth <= 450) return 1;
        if (window.innerWidth <= 600) return 2;
        if (window.innerWidth <= 900) return 3;
        return 4;
    }

    let itemsPerView = getItemsPerView();
    let totalItems = cards.length;
    let maxIndex = totalItems - itemsPerView; 

    function updateCarousel() {
        const cardWidth = cards[0].offsetWidth;
        const gap = 20; 
        const moveAmount = (cardWidth + gap) * currentIndex;

        track.style.transform = `translateX(-${moveAmount}px)`;

        let currentDisplayPage = currentIndex + 1;
        let totalDisplayPages = maxIndex + 1;
        if (totalDisplayPages < 1) totalDisplayPages = 1;
        paginationText.textContent = `${currentDisplayPage} / ${totalDisplayPages}`;

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= maxIndex;
    }

    // --- YENİ: IntersectionObserver ile Tam Kaybolma Kontrolü ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target.querySelector('video');
            if (!video) return;

            // entry.isIntersecting, kartın belirlediğimiz alan (wrapper) içinde
            // azıcık bile olsa görünüp görünmediğini kontrol eder.
            if (entry.isIntersecting) {
                // Kart ekranda olduğu sürece (veya kayarak ekrana girerken) oynat
                let playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        console.log("Tarayıcı otomatik oynatmayı bekletiyor:", error);
                    });
                }
            } else {
                // Kart ekrandan (wrapper'dan) TAMAMEN çıktığında durdur ve başa al
                video.pause();
                video.currentTime = 0;
            }
        });
    }, {
        root: wrapper, // Nereye göre ekrandan çıkacak? (carousel-wrapper dışına)
        threshold: 0   // 0 değeri: Öğe %0 oranında görünür olduğunda (tamamen kaybolduğunda) tetikle
    });

    // Tüm kartları (ve içindeki videoları) gözlemleyiciye ekliyoruz
    cards.forEach(card => observer.observe(card));
    // -----------------------------------------------------------

    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    window.addEventListener('resize', () => {
        itemsPerView = getItemsPerView();
        maxIndex = totalItems - itemsPerView;
        if (maxIndex < 0) maxIndex = 0;
        
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        updateCarousel();
    });

    updateCarousel();
});