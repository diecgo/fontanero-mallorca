// Product Filtering and Sorting System for Calderas Mallorca
(function() {
    // Wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', function() {
        // Get all product cards
        const products = document.querySelectorAll('[data-product]');
        const productGrid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2.xl\\:grid-cols-3');
        const resultsText = document.querySelector('.text-xl.font-bold');
        const sortSelect = document.querySelector('select[aria-label="Ordenar productos"]');
        
        // Get filter elements
        const brandCheckboxes = document.querySelectorAll('input[type="checkbox"][data-filter="brand"]');
        const typeRadios = document.querySelectorAll('input[type="radio"][name="type"]');
        const powerCheckboxes = document.querySelectorAll('input[type="checkbox"][data-filter="power"]');
        const clearFiltersBtn = document.querySelectorAll('button')[0]; // First button is clear filters
        
        let activeFilters = {
            brands: [],
            type: null,
            powers: []
        };
        
        // Initialize filters
        function initFilters() {
            // Brand filters
            brandCheckboxes.forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    updateBrandFilters();
                    applyFilters();
                });
            });
            
            // Type filters
            typeRadios.forEach(radio => {
                radio.addEventListener('change', function() {
                    activeFilters.type = this.checked ? this.value : null;
                    applyFilters();
                });
            });
            
            // Power filters
            powerCheckboxes.forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    updatePowerFilters();
                    applyFilters();
                });
            });
            
            // Clear filters button
            if (clearFiltersBtn) {
                clearFiltersBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    clearAllFilters();
                });
            }
            
            // Sort dropdown
            if (sortSelect) {
                sortSelect.addEventListener('change', sortProducts);
            }
        }
        
        function updateBrandFilters() {
            activeFilters.brands = Array.from(brandCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);
        }
        
        function updatePowerFilters() {
            activeFilters.powers = Array.from(powerCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);
        }
        
        function applyFilters() {
            let visibleCount = 0;
            
            products.forEach(product => {
                const brand = product.dataset.brand;
                const type = product.dataset.type;
                const power = product.dataset.power;
                
                let showProduct = true;
                
                // Check brand filter
                if (activeFilters.brands.length > 0 && !activeFilters.brands.includes(brand)) {
                    showProduct = false;
                }
                
                // Check type filter
                if (activeFilters.type && type !== activeFilters.type) {
                    showProduct = false;
                }
                
                // Check power filter
                if (activeFilters.powers.length > 0 && !activeFilters.powers.includes(power)) {
                    showProduct = false;
                }
                
                // Show/hide product
                if (showProduct) {
                    product.style.display = '';
                    visibleCount++;
                } else {
                    product.style.display = 'none';
                }
            });
            
            // Update results text
            if (resultsText) {
                resultsText.textContent = `Mostrando ${visibleCount} resultado${visibleCount !== 1 ? 's' : ''}`;
            }
        }
        
        function clearAllFilters() {
            // Clear all checkboxes
            brandCheckboxes.forEach(cb => cb.checked = false);
            typeRadios.forEach(radio => radio.checked = false);
            powerCheckboxes.forEach(cb => cb.checked = false);
            
            // Reset filters
            activeFilters = {
                brands: [],
                type: null,
                powers: []
            };
            
            applyFilters();
        }
        
        function sortProducts() {
            const sortValue = sortSelect.value;
            const productsArray = Array.from(products);
            
            productsArray.sort((a, b) => {
                const priceA = parseFloat(a.dataset.price);
                const priceB = parseFloat(b.dataset.price);
                const efficiencyA = a.dataset.efficiency || '';
                const efficiencyB = b.dataset.efficiency || '';
                
                switch(sortValue) {
                    case 'Precio: Menor a Mayor':
                        return priceA - priceB;
                    case 'Precio: Mayor a Menor':
                        return priceB - priceA;
                    case 'Más eficientes':
                        // A++ > A+ > A
                        return efficiencyB.localeCompare(efficiencyA);
                    default: // Recomendados
                        return 0;
                }
            });
            
            // Re-append products in sorted order
            productsArray.forEach(product => {
                productGrid.appendChild(product);
            });
        }
        
        // Initialize on page load
        initFilters();
    });
})();
