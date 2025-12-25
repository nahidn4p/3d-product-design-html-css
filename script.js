// Enhanced 3D rotation on mouse move
document.querySelectorAll('.product-card').forEach(card => {
    const product3d = card.querySelector('.product-3d');
    const productImage = card.querySelector('.product-image');
    
    let isFlipped = false;
    
    // Mouse move event for 3D rotation
    card.addEventListener('mousemove', (e) => {
        if (isFlipped) return;
        
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        product3d.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        
        // Parallax effect on product image
        if (productImage) {
            const imageRotateX = rotateX * 0.5;
            const imageRotateY = rotateY * 0.5;
            productImage.style.transform = `translateZ(50px) rotateX(${imageRotateX}deg) rotateY(${imageRotateY}deg)`;
        }
    });
    
    // Reset on mouse leave
    card.addEventListener('mouseleave', () => {
        if (!isFlipped) {
            product3d.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            if (productImage) {
                productImage.style.transform = 'translateZ(0) rotateX(0) rotateY(0)';
            }
        }
    });
    
    // Flip to back on click
    card.addEventListener('click', () => {
        isFlipped = !isFlipped;
        if (isFlipped) {
            product3d.style.transform = 'perspective(1000px) rotateY(180deg)';
        } else {
            product3d.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        }
    });
    
    // Touch support for mobile devices
    let touchStartX = 0;
    let touchStartY = 0;
    
    card.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    card.addEventListener('touchmove', (e) => {
        if (isFlipped) return;
        
        const touchX = e.touches[0].clientX;
        const touchY = e.touches[0].clientY;
        
        const deltaX = touchX - touchStartX;
        const deltaY = touchY - touchStartY;
        
        const rotateX = deltaY / 5;
        const rotateY = -deltaX / 5;
        
        product3d.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        
        if (productImage) {
            productImage.style.transform = `translateZ(50px) rotateX(${rotateX * 0.5}deg) rotateY(${rotateY * 0.5}deg)`;
        }
    });
    
    card.addEventListener('touchend', () => {
        if (!isFlipped) {
            product3d.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            if (productImage) {
                productImage.style.transform = 'translateZ(0) rotateX(0) rotateY(0)';
            }
        }
    });
});

// Add smooth entrance animation
window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Auto-rotate when not hovering (optional 360-degree effect)
document.querySelectorAll('.product-card').forEach(card => {
    const product3d = card.querySelector('.product-3d');
    let autoRotateInterval;
    let isHovering = false;
    
    // Start auto-rotation when mouse leaves
    card.addEventListener('mouseleave', () => {
        isHovering = false;
        // Optional: Uncomment to enable auto-rotation
        // startAutoRotate();
    });
    
    card.addEventListener('mouseenter', () => {
        isHovering = true;
        stopAutoRotate();
    });
    
    function startAutoRotate() {
        let angle = 0;
        autoRotateInterval = setInterval(() => {
            if (!isHovering) {
                angle += 0.5;
                product3d.style.transform = `perspective(1000px) rotateY(${angle}deg)`;
            }
        }, 50);
    }
    
    function stopAutoRotate() {
        if (autoRotateInterval) {
            clearInterval(autoRotateInterval);
        }
    }
});

// Add to cart button functionality
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card flip
        const productWrapper = btn.closest('.product-wrapper');
        const productCard = productWrapper ? productWrapper.querySelector('.product-card') : btn.closest('.product-card');
        const productName = productCard ? productCard.querySelector('h3').textContent : 'Product';
        
        // Animation feedback
        const originalText = btn.textContent;
        btn.textContent = '✓ Added!';
        btn.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }, 2000);
        
        console.log(`Added ${productName} to cart`);
    });
});

// View details button functionality
document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card flip
        const productCard = btn.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        alert(`Viewing full details for ${productName}`);
    });
});


