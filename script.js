// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 50,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Lazy loading for GIFs
    const lazyLoadGifs = function() {
        const lazyGifs = document.querySelectorAll('img[data-src]');
        
        if ("IntersectionObserver" in window) {
            let gifObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        let gif = entry.target;
                        gif.src = gif.dataset.src;
                        gif.classList.add('loaded');
                        gifObserver.unobserve(gif);
                    }
                });
            });
            
            lazyGifs.forEach(function(gif) {
                gifObserver.observe(gif);
            });
        } else {
            // Fallback for browsers without IntersectionObserver support
            lazyGifs.forEach(function(gif) {
                gif.src = gif.dataset.src;
            });
        }
    };
    
    // Initialize lazy loading
    lazyLoadGifs();
    
    // MathJax refreshing
    const refreshMathJax = function() {
        if (window.MathJax && window.MathJax.typeset) {
            window.MathJax.typeset();
        }
    };
    
    // Citation copy functionality
    const copyButton = document.getElementById('copy-citation');
    if (copyButton) {
        copyButton.addEventListener('click', function() {
            const citationText = document.getElementById('citation-text').textContent.trim();
            
            // Use the Clipboard API
            navigator.clipboard.writeText(citationText).then(function() {
                // Temporarily change button text to indicate success
                const originalText = copyButton.innerHTML;
                copyButton.innerHTML = '<i class="fas fa-check"></i> Copied!';
                
                // Revert back after 2 seconds
                setTimeout(function() {
                    copyButton.innerHTML = originalText;
                }, 2000);
            }).catch(function(err) {
                console.error('Failed to copy text: ', err);
                alert('Failed to copy citation. Please select and copy manually.');
            });
        });
    }
    
    // Modal image viewer for figures
    const enhanceImages = function() {
        const images = document.querySelectorAll('.image-container img');
        
        images.forEach(img => {
            // Add loading animation
            img.addEventListener('load', function() {
                this.classList.add('loaded');
            });
            
            // For GIFs, implement play/pause on click
            if (img.src.endsWith('.gif') || (img.dataset && img.dataset.src && img.dataset.src.endsWith('.gif'))) {
                const container = img.parentElement;
                
                // Create overlay with play icon
                const overlay = document.createElement('div');
                overlay.className = 'gif-overlay';
                overlay.innerHTML = '<i class="fas fa-play"></i>';
                container.appendChild(overlay);
                
                // Store the GIF URL and a still frame URL
                let gifUrl = img.src || img.dataset.src;
                let stillUrl = gifUrl.replace('.gif', '-still.png'); // Assuming you have still frames with this naming convention
                
                // Set initial state
                let isPlaying = false;
                
                // Toggle play/pause on click
                container.addEventListener('click', function() {
                    if (isPlaying) {
                        // Pause: replace with still image
                        img.src = stillUrl;
                        overlay.innerHTML = '<i class="fas fa-play"></i>';
                    } else {
                        // Play: load the GIF
                        img.src = gifUrl;
                        overlay.innerHTML = '<i class="fas fa-pause"></i>';
                    }
                    isPlaying = !isPlaying;
                });
            }
        });
    };
    
    // Initialize image enhancements (commented out since we may not have the still frames)
    // enhanceImages();
    
    // Handle equation highlighting
    const highlightEquations = function() {
        const equations = document.querySelectorAll('.equation');
        
        equations.forEach(eq => {
            eq.addEventListener('mouseenter', function() {
                this.classList.add('equation-highlight');
            });
            
            eq.addEventListener('mouseleave', function() {
                this.classList.remove('equation-highlight');
            });
        });
    };
    
    // Initialize equation highlighting
    highlightEquations();
    
    // Add SVG icons for external links
    const addExternalLinkIcons = function() {
        const externalLinks = document.querySelectorAll('a[href^="http"]:not(.link-pill)');
        
        externalLinks.forEach(link => {
            // Don't add icon if it already has one
            if (!link.querySelector('i') && !link.classList.contains('no-icon')) {
                link.classList.add('external-link');
            }
        });
    };
    
    // Initialize external link icons
    addExternalLinkIcons();
    
    // Refresh MathJax when the page loads
    refreshMathJax();
});