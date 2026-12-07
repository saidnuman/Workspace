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