document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('imageModal');
    const closeButton = document.querySelector('.close-button');
    const modalImage = document.getElementById('modalImage'); 
    const sunflowerCenters = document.querySelectorAll('.sun-flower__circle');

    function openModal(event) {
        const imageUrl = event.currentTarget.dataset.image;
        modalImage.src = imageUrl; 
        modal.classList.add('show');
    }

    function closeModal() {
        modal.classList.remove('show');
    }

    sunflowerCenters.forEach(center => {
        center.addEventListener('click', openModal);
    });

    closeButton.addEventListener('click', closeModal);

    window.addEventListener('click', function(event) {
        if (event.target == modal) {
            closeModal();
        }
    });
});