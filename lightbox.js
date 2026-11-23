const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const galleryImages = Array.from(document.querySelectorAll('.gallery img'));
let currentIndex = 0;

function showImage(index) {
    if (index < 0) {
        currentIndex = galleryImages.length - 1;
    } else if (index >= galleryImages.length) {
        currentIndex = 0;
    } else {
        currentIndex = index;
    }

    lightboxImg.src = galleryImages[currentIndex].src;
    lightboxImg.alt = galleryImages[currentIndex].alt;
}

galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        showImage(index);
        lightbox.showModal();
    });
});

prevBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    showImage(currentIndex - 1);
});

nextBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    showImage(currentIndex + 1);
});

lightbox.addEventListener('click', () => {
    lightbox.close();
});
