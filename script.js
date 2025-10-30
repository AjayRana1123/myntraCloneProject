const scrollContainer = document.querySelector('.six');

if (scrollContainer) {
    
    let isSecondView = false;
    // The scroll distance is the width of the group of 5 images + margins: 1175px
    const scrollDistance = 1175; 
    
    // Time delay between scrolls (in milliseconds)
    const scrollInterval = 4000; // 4 seconds
    
    function autoScroll() {
        if (!isSecondView) {
            // First scroll: move left by 1175px to show images 6-10
            scrollContainer.style.transform = `translateX(-${scrollDistance}px)`;
            isSecondView = true;
        } else {
            // Second scroll: reset to 0 to show images 1-5
            scrollContainer.style.transform = `translateX(0)`;
            isSecondView = false;
        }
    }
    
    // Start the automatic timer
    setInterval(autoScroll, scrollInterval);
}