document.addEventListener('DOMContentLoaded', () => {
    const litersInput = document.getElementById('liters');
    const fuelSelect = document.getElementById('fuel-type');
    const paymentSelect = document.getElementById('payment-method');
    const paymentGroup = document.getElementById('payment-group');
    const totalPriceElement = document.getElementById('total-price');
    const pricePerLiterElement = document.getElementById('price-per-liter');

    const PRICES = {
        'gasolina': 6.49,
        'gasolina-aditivada': 6.59,
        'alcool': 4.49,
        'diesel-comum': {
            'card': 5.75,
            'cash': 5.65
        },
        'diesel-s10': {
            'card': 5.79,
            'cash': 5.69
        }
    };

    function updatePaymentVisibility() {
        const fuel = fuelSelect.value;
        if (fuel.startsWith('diesel')) {
            paymentGroup.style.display = 'block';
        } else {
            paymentGroup.style.display = 'none';
        }
        calculatePrice();
    }

    function getPrice() {
        const fuel = fuelSelect.value;
        const payment = paymentSelect.value;
        const priceData = PRICES[fuel];

        if (typeof priceData === 'object') {
            return priceData[payment];
        }
        return priceData;
    }

    function calculatePrice() {
        const liters = parseFloat(litersInput.value);
        const price = getPrice();
        
        // Update price display
        pricePerLiterElement.textContent = `Preço por litro: R$ ${price.toFixed(2).replace('.', ',')}`;

        if (isNaN(liters) || liters < 0) {
            totalPriceElement.textContent = 'R$ 0,00';
            return;
        }

        const total = liters * price;
        
        // Format currency
        const formattedTotal = total.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        totalPriceElement.textContent = formattedTotal;
    }

    // Add event listeners
    litersInput.addEventListener('input', calculatePrice);
    fuelSelect.addEventListener('change', updatePaymentVisibility);
    paymentSelect.addEventListener('change', calculatePrice);

    // Initial check
    updatePaymentVisibility();

    // Initial check
    updatePaymentVisibility();

    // Carousel Logic
    function setupCarousel(containerSelector, intervalTime) {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        const track = container.querySelector('.carousel-track');
        const prevBtn = container.querySelector('.prev');
        const nextBtn = container.querySelector('.next');
        const items = container.querySelectorAll('.carousel-item');
        
        if (!track || items.length === 0) return;

        let currentIndex = 0;
        const gap = 20; // Gap defined in CSS
        
        // Function to get dimensions dynamically
        function getDimensions() {
            const itemWidth = items[0].getBoundingClientRect().width;
            const totalWidth = itemWidth + gap;
            return { itemWidth, totalWidth };
        }

        function updateCarousel() {
            const { totalWidth } = getDimensions();
            track.style.transform = `translateX(-${currentIndex * totalWidth}px)`;
        }

        function moveNext() {
            const { totalWidth } = getDimensions();
            const containerWidth = container.offsetWidth;
            const visibleItems = Math.floor(containerWidth / totalWidth);
            
            // If we are at the end (considering visible items), go back to start
            // For infinite loop feel, we reset to 0
            if (currentIndex < items.length - visibleItems) {
                 currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateCarousel();
        }

        function movePrev() {
            const { totalWidth } = getDimensions();
            const containerWidth = container.offsetWidth;
            const visibleItems = Math.floor(containerWidth / totalWidth);

            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = items.length - visibleItems;
                if (currentIndex < 0) currentIndex = 0;
            }
            updateCarousel();
        }

        // Event Listeners for Buttons (if they exist)
        if (nextBtn) nextBtn.addEventListener('click', () => {
            moveNext();
            resetTimer();
        });

        if (prevBtn) prevBtn.addEventListener('click', () => {
            movePrev();
            resetTimer();
        });

        // Auto Play
        let timer = setInterval(moveNext, intervalTime);

        function resetTimer() {
            clearInterval(timer);
            timer = setInterval(moveNext, intervalTime);
        }

        // Resize handling
        window.addEventListener('resize', () => {
            currentIndex = 0;
            updateCarousel();
        });
    }

    // Setup Drinks Carousel (3 seconds)
    // Note: The HTML for drinks carousel has buttons, so they will work.
    setupCarousel('.carousel-container:not(#services-carousel)', 3000);


});

