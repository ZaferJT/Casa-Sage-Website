// Get all image files (1.jpg through 55.jpg + the special file)
const imageFiles = [];
for (let i = 1; i <= 55; i++) {
    imageFiles.push(`${i}.jpg`);
}
// Add the special floor plan image
imageFiles.push('all_floors_5700_etiwanda_avenue_252_tarzana_without_dim.jpg');

// Sort images: special file first, then numbered images
const sortedImages = [
    'all_floors_5700_etiwanda_avenue_252_tarzana_without_dim.jpg',
    ...Array.from({ length: 55 }, (_, i) => `${i + 1}.jpg`)
];

let currentImageIndex = 0;

// Create gallery items
const gallery = document.getElementById('gallery');
sortedImages.forEach((imageFile, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.onclick = () => openLightbox(index);
    
    const img = document.createElement('img');
    img.src = imageFile;
    img.alt = `Image ${index + 1}`;
    img.loading = 'lazy';
    
    const label = document.createElement('div');
    label.className = 'image-label';
    if (index === 0) {
        label.textContent = 'All Floors - Floor Plan';
    } else {
        label.textContent = `Image ${index}`;
    }
    
    item.appendChild(img);
    item.appendChild(label);
    gallery.appendChild(item);
});

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateLightboxImage() {
    const imageFile = sortedImages[currentImageIndex];
    lightboxImage.src = imageFile;
    if (currentImageIndex === 0) {
        lightboxCaption.textContent = 'All Floors - Floor Plan';
    } else {
        lightboxCaption.textContent = `Image ${currentImageIndex}`;
    }
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + sortedImages.length) % sortedImages.length;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % sortedImages.length;
    updateLightboxImage();
}

// Event listeners
closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', showPrevImage);
nextBtn.addEventListener('click', showNextImage);

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        showPrevImage();
    } else if (e.key === 'ArrowRight') {
        showNextImage();
    }
});

