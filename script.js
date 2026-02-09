// Safer event setup with delegation and DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.nav');
    const menuToggle = document.querySelector('.menu-toggle');

    // Mobile menu toggle (toggle CSS class instead of inline styles)
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            nav.classList.toggle('open');
        });
    }

    // Event delegation for wishlist and add-to-cart
    document.addEventListener('click', (e) => {
        // Wishlist
        const wishlistBtn = e.target.closest('.wishlist-btn');
        if (wishlistBtn) {
            e.preventDefault();
            wishlistBtn.classList.toggle('active');
            const icon = wishlistBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fas');
                icon.classList.toggle('far');
            }
            return; // stop further handling for this click
        }

        // Add to cart
        const addBtn = e.target.closest('.btn-add-cart');
        if (addBtn) {
            e.preventDefault();
            const card = addBtn.closest('.product-card');
            const productNameEl = card ? card.querySelector('.product-name') : null;
            const productName = productNameEl ? productNameEl.textContent.trim() : 'Produk';
            try {
                alert(productName + ' ditambahkan ke keranjang!');
            } catch (err) {
                console.log('Alert blocked or unavailable');
            }

            // Update cart badge
            const cartBadge = document.querySelector('.badge');
            if (cartBadge) {
                let count = parseInt(cartBadge.textContent);
                if (isNaN(count)) count = 0;
                count++;
                cartBadge.textContent = count;
            }
            return;
        }
    });

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            try {
                alert('Terima kasih! Email ' + email + ' telah terdaftar.');
            } catch (err) {
                console.log('Newsletter submitted:', email);
            }
            newsletterForm.reset();
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav') && !e.target.closest('.menu-toggle')) {
            if (nav && nav.classList.contains('open')) nav.classList.remove('open');
        }
    });

    // Responsive adjustments: ensure nav state on resize
    function handleResponsive() {
        const width = window.innerWidth;
        if (!nav) return;
        if (width > 1024) {
            nav.classList.remove('open');
            nav.style.position = 'static';
        } else {
            // Remove any inline position for smaller screens; CSS handles the rest
            nav.style.position = '';
        }
    }

    window.addEventListener('resize', handleResponsive);
    handleResponsive();
});
