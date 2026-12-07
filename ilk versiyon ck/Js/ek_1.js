/* ==========================================================================
   EK 1 SAYFASI İÇİN BAĞIMSIZ MENÜ VE DİNAMİK SONSUZ DÖNGÜ SLIDER KONTROLÜ
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. MEGA MENÜ KONTROLÜ ---
    const ek1Tabs = document.querySelectorAll('.mega-tab');
    const ek1Panels = document.querySelectorAll('.mega-content-panel');

    ek1Tabs.forEach(tab => {
        tab.addEventListener('mouseenter', () => {
            ek1Tabs.forEach(t => t.classList.remove('active'));
            ek1Panels.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            if(targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });


    // ---  DİNAMİK İKİLİ KOLEKSİYON (ASİMETRİK) KONTROLÜ ---
    const showcaseImg1 = document.getElementById('showcase-img-1');
    const showcaseImg2 = document.getElementById('showcase-img-2');

    // ==========================================
    // ⚙️ ASİMETRİK BÖLÜM AYARLARI
    // ==========================================
    const showcaseKlasor = "Images/BÖLÜM1/"; // Bu bölüm için yeni bir klasör
    const showcaseUzanti = ".png"; // Fotoğraf uzantısı
    // ==========================================

    // Sayfa yüklendiğinde resim yollarını otomatik oluştur ve HTML'e bas
    if (showcaseImg1 && showcaseImg2) {
        showcaseImg1.src = showcaseKlasor + "1" + showcaseUzanti; // 1.png
        showcaseImg2.src = showcaseKlasor + "2" + showcaseUzanti; // 2.png
    }


    // --- 2. ÜRÜN KARTLARI FAVORI BUTONU ---
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active'); 
        });
    });


    // --- 3. DİNAMİK KLASÖR VE AKICI SLIDER KONTROLÜ ---
    const bigImage = document.querySelector('.banner-image-wrapper img');
    const smallImages = document.querySelectorAll('.trend-grid .product-image-wrapper img');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const pageCount = document.querySelector('.page-count');

    // ==========================================
    // ⚙️ SİSTEM AYARLARI (DİNAMİK KISIM)
    // ==========================================
    const klasorYolu = "Images/ürün_1 foto/"; // Fotoğrafların bulunduğu klasör yolu
    const fotoUzantisi = ".png"; // Fotoğrafların uzantısı
    const toplamFotoSayisi = 13; // KLASÖRDEKİ TOPLAM FOTOĞRAF SAYISINI BURAYA GİR
    // ==========================================

    let images = [];

    // JS, belirttiğin sayı kadar fotoğrafın yolunu otomatik olarak oluşturur (1.jpg, 2.jpg ...)
    for(let i = 1; i <= toplamFotoSayisi; i++) {
        images.push(klasorYolu + i + fotoUzantisi);
    }

    // GÜVENLİK KİLİDİ: Ekranda beyaz boşluk kalmaması için en az 4 fotoğraf kontrolü
    if (images.length < 4) {
        console.warn("Uyarı: Tasarımın düzgün çalışması için en az 4 fotoğraf gerekli!");
        // Sistem çökmesin diye eksik fotoğrafları siyah uyarı görselleriyle tamamlar
        while(images.length < 4) {
            images.push("https://dummyimage.com/600x600/000/fff&text=EKSİK+FOTO");
        }
    }

    let currentIndex = 0; 
    let isAnimating = false; 

    function renderSlider(direction) {
        if (isAnimating) return; 
        if (direction) isAnimating = true; 

        const allImgTags = [bigImage, ...smallImages];
        

        // 1. Kayma Efektini Başlat
        if (direction) {
            allImgTags.forEach(img => {
                img.classList.add(direction === 'next' ? 'is-sliding-next' : 'is-sliding-prev');
            });
        }

        // 2. Resimler kayarken kaynakları değiştir
        setTimeout(() => {
            // ALT SAYACI DİNAMİK OLARAK GÜNCELLE (Örn: 1 / 8)
            if(pageCount) {
                pageCount.textContent = (currentIndex + 1) + " / " + images.length;
            }

            // Büyük resmi yerleştir
            bigImage.src = images[currentIndex];
            
            // Küçük resimleri yerleştir (Sonsuz döngü matematiği)
            smallImages[0].src = images[(currentIndex + 1) % images.length];
            smallImages[1].src = images[(currentIndex + 2) % images.length];
            smallImages[2].src = images[(currentIndex + 3) % images.length];

            // 3. Efekti Temizle
            if (direction) {
                allImgTags.forEach(img => {
                    img.classList.remove('is-sliding-next', 'is-sliding-prev');
                });
            }
            
            setTimeout(() => {
                isAnimating = false;
            }, 300);

        }, direction ? 300 : 0); 
    }

    // 4. İleri ve Geri Buton Tıklama Olayları
    if(nextBtn) {
        nextBtn.addEventListener('click', () => {
            if(isAnimating) return;
            currentIndex = (currentIndex + 1) % images.length; 
            renderSlider('next');
        });
    }

    if(prevBtn) {
        prevBtn.addEventListener('click', () => {
            if(isAnimating) return;
            currentIndex = (currentIndex - 1 + images.length) % images.length; 
            renderSlider('prev');
        });
    }

    // Sistemi Başlat
    renderSlider();

    // ==========================================================================
    // BÖLÜM C-1: YATAY ÜRÜN SLIDER VE KALP BUTONLARI KONTROLÜ
    // ==========================================================================
    const track = document.getElementById('kg-urun-seridi-id');
    const prevBtnC1 = document.querySelector('.kg-sol-ok');
    const nextBtnC1 = document.querySelector('.kg-sag-ok');

    if (track && prevBtnC1 && nextBtnC1) {
        
        let isButtonClicked = false; 
        let clickTimeout;

        function getScrollAmount() {
            const card = track.querySelector('.kg-urun-blogu');
            if (!card) return 0;
            const cardWidth = card.getBoundingClientRect().width; 
            const gap = 16; 
            return (cardWidth + gap) * 6; 
        }

        nextBtnC1.addEventListener('click', () => {
            const amount = getScrollAmount();
            
            isButtonClicked = true;
            clearTimeout(clickTimeout);
            clickTimeout = setTimeout(() => { isButtonClicked = false; }, 600);

            track.scrollBy({ left: amount, behavior: 'smooth' });

            if (track.scrollLeft + amount + track.clientWidth >= track.scrollWidth - 10) {
                nextBtnC1.style.display = 'none'; 
            }
            prevBtnC1.style.display = 'flex';
        });

        prevBtnC1.addEventListener('click', () => {
            const amount = getScrollAmount();
            
            isButtonClicked = true;
            clearTimeout(clickTimeout);
            clickTimeout = setTimeout(() => { isButtonClicked = false; }, 600);

            track.scrollBy({ left: -amount, behavior: 'smooth' });

            if (track.scrollLeft - amount <= 10) {
                prevBtnC1.style.display = 'none'; 
            }
            nextBtnC1.style.display = 'flex';
        });

        function alignButtonsToImageCenter() {
            const imgWrapper = track.querySelector('.kg-gorsel-kutusu');
            
            if (imgWrapper) {
                const imgHeight = imgWrapper.getBoundingClientRect().height;
                const centerPosition = imgHeight / 2;
                
                prevBtnC1.style.top = `${centerPosition}px`;
                nextBtnC1.style.top = `${centerPosition}px`;
            }
        }

        window.addEventListener('load', alignButtonsToImageCenter);
        window.addEventListener('resize', alignButtonsToImageCenter);
        alignButtonsToImageCenter(); 

        function updateButtonVisibility() {
            if (isButtonClicked) return; 

            if (track.scrollLeft <= 0) {
                prevBtnC1.style.display = 'none';
            } else {
                prevBtnC1.style.display = 'flex';
            }

            if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
                nextBtnC1.style.display = 'none';
            } else {
                nextBtnC1.style.display = 'flex';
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

});


// ==========================================================================
    // ⚙️ 3. SLIDER BÖLÜMÜ İÇİN DİNAMİK MOTOR (YENİ KLASÖR)
    // ==========================================================================
    const slider2 = document.getElementById('slider-bolum-2');
    
    if (slider2) {
        // Elemanları sadece slider2'nin İÇİNDE arıyoruz
        const bigImage2 = slider2.querySelector('.banner-image-wrapper img');
        const smallImages2 = slider2.querySelectorAll('.trend-grid .product-image-wrapper img');
        const nextBtn2 = slider2.querySelector('.next-btn');
        const prevBtn2 = slider2.querySelector('.prev-btn');
        const pageCount2 = slider2.querySelector('.page-count');

        // YENİ KLASÖR AYARLARI
        const klasorYolu2 = "Images/ürün_2_foto/"; // İKİNCİ BÖLÜM İÇİN YENİ KLASÖR
        const fotoUzantisi2 = ".png"; 
        const toplamFotoSayisi2 = 10; // 2. Klasördeki fotoğraf sayısı

        let images2 = [];
        for(let i = 1; i <= toplamFotoSayisi2; i++) {
            images2.push(klasorYolu2 + i + fotoUzantisi2);
        }

        if (images2.length < 4) {
            while(images2.length < 4) {
                images2.push("https://dummyimage.com/600x600/000/fff&text=EKSİK+FOTO");
            }
        }

        let currentIndex2 = 0; 
        let isAnimating2 = false; 

        function renderSlider2(direction) {
            if (isAnimating2) return; 
            if (direction) isAnimating2 = true; 

            const allImgTags2 = [bigImage2, ...smallImages2];
            
            if (direction) {
                allImgTags2.forEach(img => {
                    img.classList.add(direction === 'next' ? 'is-sliding-next' : 'is-sliding-prev');
                });
            }

            setTimeout(() => {
                if(pageCount2) pageCount2.textContent = (currentIndex2 + 1) + " / " + images2.length;

                bigImage2.src = images2[currentIndex2];
                smallImages2[0].src = images2[(currentIndex2 + 1) % images2.length];
                smallImages2[1].src = images2[(currentIndex2 + 2) % images2.length];
                smallImages2[2].src = images2[(currentIndex2 + 3) % images2.length];

                if (direction) {
                    allImgTags2.forEach(img => {
                        img.classList.remove('is-sliding-next', 'is-sliding-prev');
                    });
                }
                
                setTimeout(() => {
                    isAnimating2 = false;
                }, 300);

            }, direction ? 300 : 0); 
        }

        if(nextBtn2) {
            nextBtn2.addEventListener('click', () => {
                if(isAnimating2) return;
                currentIndex2 = (currentIndex2 + 1) % images2.length; 
                renderSlider2('next');
            });
        }

        if(prevBtn2) {
            prevBtn2.addEventListener('click', () => {
                if(isAnimating2) return;
                currentIndex2 = (currentIndex2 - 1 + images2.length) % images2.length; 
                renderSlider2('prev');
            });
        }

        renderSlider2();
    }