document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================================
       1. SKIMS ANA TASARIM KODLARI (VİDEO CAROUSEL)
       ========================================================================== */
    {
        const carouselSlide = document.getElementById('carouselSlide');
        const slides = document.querySelectorAll('.slide');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const videos = document.querySelectorAll('.carousel-video');

        if (videos.length > 0) {
            let counter = 0;

            // 1. ADIM: Noktaları ve Çubukları Dinamik Olarak HTML'e Ekleyelim
            const indicatorsContainer = document.createElement('div');
            indicatorsContainer.classList.add('carousel-indicators');
            document.querySelector('.carousel-container').appendChild(indicatorsContainer);

            slides.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('indicator');

                const progress = document.createElement('div');
                progress.classList.add('progress');
                dot.appendChild(progress);

                // Noktalara tıklayınca o videoya geçme özelliği
                dot.addEventListener('click', () => {
                    counter = index;
                    updateSlide();
                });

                indicatorsContainer.appendChild(dot);
            });

            const indicators = document.querySelectorAll('.indicator');

            // 2. ADIM: Yönlendirme Fonksiyonları
            function moveToNextSlide() {
                if (counter >= slides.length - 1) {
                    counter = 0;
                } else {
                    counter++;
                }
                updateSlide();
            }

            function moveToPrevSlide() {
                if (counter <= 0) {
                    counter = slides.length - 1;
                } else {
                    counter--;
                }
                updateSlide();
            }

            // 3. ADIM: Animasyon ve Videoları Kontrol Eden Ana Fonksiyon
            function updateSlide() {
                if(carouselSlide) {
                    carouselSlide.style.transform = 'translateX(' + (-100 * counter) + '%)';
                }

                // Önce tüm çubukları sıfırla, sonra aktif olana "active" sınıfı ver
                indicators.forEach((ind, i) => {
                    ind.classList.remove('active');
                    ind.querySelector('.progress').style.width = '0%';
                    if (i === counter) {
                        ind.classList.add('active');
                    }
                });

                // Tüm videoları durdur ve başa sar
                videos.forEach(video => {
                    video.pause();
                    video.currentTime = 0;
                });

                // Yeni videoyu oynat
                setTimeout(() => {
                    let playPromise = videos[counter].play();
                    if (playPromise !== undefined) {
                        playPromise.catch(err => console.log("Oynatma hatası:", err));
                    }
                }, 150);
            }

            if (nextBtn) nextBtn.addEventListener('click', moveToNextSlide);
            if (prevBtn) prevBtn.addEventListener('click', moveToPrevSlide);

            // 4. ADIM: VİDEO İLERLEDİKÇE ÇUBUĞU DOLDURMA (Skims Efekti)
            videos.forEach((video, index) => {
                video.addEventListener('timeupdate', () => {
                    if (counter === index) { // Sadece ekrandaki aktif videonun çubuğunu doldur
                        const progressPercent = (video.currentTime / video.duration) * 100;
                        const activeProgress = indicators[index].querySelector('.progress');
                        if (activeProgress && !isNaN(progressPercent)) {
                            activeProgress.style.width = progressPercent + '%';
                        }
                    }
                });

                // Video bitince diğerine geç
                video.addEventListener('ended', moveToNextSlide);
            });

            // Sayfa açıldığında sistemi ilk kez çalıştır
            updateSlide();
        }
    }

    /* ==========================================================================
       2. EKLENEN KAYAN GÖRSEL KODLARI (ÜRÜN SLIDER VE KALP BUTONLARI)
       ========================================================================== */
    {
        const track = document.getElementById('kg-urun-seridi-id');
        const prevBtn = document.querySelector('.kg-sol-ok');
        const nextBtn = document.querySelector('.kg-sag-ok');

        // Eğer sayfada slider yoksa kodu durdur (Hata vermesini önler)
        if (track && prevBtn && nextBtn) {
            
            // Çakışmayı önleyecek güvenlik bayrağı ve zamanlayıcı
            let isButtonClicked = false; 
            let clickTimeout;

            function getScrollAmount() {
                const card = track.querySelector('.kg-urun-blogu');
                if (!card) return 0;
                const cardWidth = card.getBoundingClientRect().width; 
                const gap = 16; 
                return (cardWidth + gap) * 6; 
            }

            nextBtn.addEventListener('click', () => {
                const amount = getScrollAmount();
                
                isButtonClicked = true;
                clearTimeout(clickTimeout);
                clickTimeout = setTimeout(() => { isButtonClicked = false; }, 600);

                track.scrollBy({ left: amount, behavior: 'smooth' });

                if (track.scrollLeft + amount + track.clientWidth >= track.scrollWidth - 10) {
                    nextBtn.style.display = 'none'; 
                }
                prevBtn.style.display = 'flex';
            });

            prevBtn.addEventListener('click', () => {
                const amount = getScrollAmount();
                
                isButtonClicked = true;
                clearTimeout(clickTimeout);
                clickTimeout = setTimeout(() => { isButtonClicked = false; }, 600);

                track.scrollBy({ left: -amount, behavior: 'smooth' });

                if (track.scrollLeft - amount <= 10) {
                    prevBtn.style.display = 'none'; 
                }
                nextBtn.style.display = 'flex';
            });

            // --- BUTON HİZALAMA FONKSİYONU ---
            function alignButtonsToImageCenter() {
                const imgWrapper = track.querySelector('.kg-gorsel-kutusu');
                
                if (imgWrapper) {
                    const imgHeight = imgWrapper.getBoundingClientRect().height;
                    
                    // Görselin yüksekliğinin tam yarısını merkeze alıyor.
                    const centerPosition = imgHeight / 2;
                    
                    prevBtn.style.top = `${centerPosition}px`;
                    nextBtn.style.top = `${centerPosition}px`;
                }
            }

            window.addEventListener('load', alignButtonsToImageCenter);
            window.addEventListener('resize', alignButtonsToImageCenter);
            alignButtonsToImageCenter(); 

            function updateButtonVisibility() {
                if (isButtonClicked) return; 

                if (track.scrollLeft <= 0) {
                    prevBtn.style.display = 'none';
                } else {
                    prevBtn.style.display = 'flex';
                }

                if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
                    nextBtn.style.display = 'none';
                } else {
                    nextBtn.style.display = 'flex';
                }
            }

            track.addEventListener('scroll', updateButtonVisibility);
            window.addEventListener('load', updateButtonVisibility);
            window.addEventListener('resize', updateButtonVisibility);
        }

        // --- KALP BUTONU FONKSİYONLARI ---
        const heartButtons = document.querySelectorAll('.kg-fav-butonu');

        heartButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); 
                
                btn.classList.toggle('kg-begenildi');
                
                if (btn.classList.contains('kg-begenildi')) {
                    btn.innerHTML = '&#9829;'; 
                } else {
                    btn.innerHTML = '&#9825;'; 
                    btn.style.transform = 'scale(1)'; 
                }
            });
        });
    }

});

/* ==========================================================================
   MEGA MENÜ (SEKME) GEÇİŞ SİSTEMİ
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const megaTabs = document.querySelectorAll('.mega-tab');
    const megaPanels = document.querySelectorAll('.mega-content-panel');

    if (megaTabs.length > 0) {
        megaTabs.forEach(tab => {
            tab.addEventListener('mouseenter', () => {
                
                megaTabs.forEach(t => t.classList.remove('active'));
                megaPanels.forEach(p => p.classList.remove('active'));

                tab.classList.add('active');
                
                const targetId = tab.getAttribute('data-target');
                const targetPanel = document.getElementById(targetId);
                if(targetPanel) {
                    targetPanel.classList.add('active');
                }
            });
        });
    }
});