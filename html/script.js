let progressInterval = null;
let config = null;

// NUI mesajlarını dinle
window.addEventListener('message', (event) => {
    const data = event.data;

    switch (data.action) {
        case 'startProgress':
            startProgress(data.text, data.duration);
            break;

        case 'stopProgress':
            stopProgress();
            break;
    }
});



// Progress başlat
function startProgress(text, duration) {
    const container = document.getElementById('progressContainer');
    const progressText = document.getElementById('progressText');
    const progressFill = document.getElementById('progressBarFill');

    // Text'i ayarla
    progressText.textContent = text;

    // Progress'i sıfırla
    progressFill.style.width = '0%';

    // Container'ı göster
    container.classList.remove('fadeOut');
    container.classList.add('active');

    // Progress animasyonu
    let startTime = Date.now();
    const updateInterval = 50; // Her 50ms'de bir güncelle

    if (progressInterval) {
        clearInterval(progressInterval);
    }

    progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / duration) * 100, 100);

        progressFill.style.width = progress + '%';

        if (progress >= 100) {
            clearInterval(progressInterval);
        }
    }, updateInterval);
}

// Progress durdur
function stopProgress() {
    const container = document.getElementById('progressContainer');

    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }

    // Fade out
    container.classList.add('fadeOut');

    // Animasyon bittikten sonra gizle
    setTimeout(() => {
        container.classList.remove('active', 'fadeOut');
    }, 300);
}