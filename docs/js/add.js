'use strict';

const coverInput = document.querySelector('#track-cover');
const coverPreview = document.querySelector('#cover-preview');
const coverName = document.querySelector('#cover-name');
let previewUrl;

function clearCover() {
    coverPreview.removeAttribute('src');
    coverPreview.hidden = true;
    coverName.textContent = '';
    if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = undefined;
    }
}

coverPreview.addEventListener('error', () => {
    clearCover();
    coverInput.setCustomValidity('Не удалось открыть изображение.');
    coverName.textContent = coverInput.validationMessage;
});
coverInput.addEventListener('change', () => {
    clearCover();
    coverInput.setCustomValidity('');
    const file = coverInput.files[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg'].includes(file.type)) {
        coverInput.setCustomValidity('Выберите изображение в формате PNG или JPEG.');
        coverName.textContent = coverInput.validationMessage;
        return;
    }

    previewUrl = URL.createObjectURL(file);
    coverPreview.src = previewUrl;
    coverPreview.hidden = false;

});

const sliders = Array.from(document.querySelectorAll('.stats-card-slider'));
const score = document.querySelector('#total');

function updateRating() {
    let total = 0;
    for (const slider of sliders) {
        const value = slider.valueAsNumber;
        const weight = Number(slider.dataset.weight || 1);
        document.getElementById(slider.id + '-value').value = value;
        slider.style.setProperty('--fill', (value / Number(slider.max)) * 100 + '%');
        total += value * weight;
    }
    score.value = total;
    score.closest('.score__value').dataset.band = total <= 20 ? 'low' : total <= 40 ? 'medium' : 'high';
}

for (const slider of sliders) slider.addEventListener('input', updateRating);
updateRating();
