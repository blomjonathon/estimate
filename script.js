// Damage pricing configuration
const damagePrices = {
    'hood': 1500,
    'front-bumper': 1200,
    'rear-bumper': 1200,
    'left-fender': 1300,
    'right-fender': 1300,
    'front-left-door': 2200,
    'front-right-door': 2200,
    'rear-left-door': 2200,
    'rear-right-door': 2200,
    'left-rear-quarter-panel': 1800,
    'right-rear-quarter-panel': 1800,
    'lift-gate': 1600,
    'left-boxside': 2000,
    'right-boxside': 2000,
    'tailgate': 1400
};

// Special combination pricing
const combinationPricing = {
    'bumper-fender': 2500, // Special price for bumper + fender combination
    'bumper-door': 3400,   // Bumper + door combination
    'fender-door': 3500     // Fender + door combination
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners to all checkboxes
    const checkboxes = document.querySelectorAll('.damage-option input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateEstimate);
    });
    
    // Show initial state with $0
    updateEstimate();
});

// Update estimate when checkboxes change
function updateEstimate() {
    const selectedDamages = getSelectedDamages();
    const totalCost = selectedDamages.length === 0 ? 0 : calculateTotalCost(selectedDamages);
    displayEstimateResult(selectedDamages, totalCost);
}

// Get all selected damage types
function getSelectedDamages() {
    const checkboxes = document.querySelectorAll('.damage-option input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(checkbox => checkbox.value);
}



// Calculate total cost with special combination pricing
function calculateTotalCost(selectedDamages) {
    let totalCost = 0;
    
    // Check for special combinations first
    if (hasBumperAndFender(selectedDamages)) {
        totalCost += combinationPricing['bumper-fender'];
        // Remove bumper and fender from individual pricing
        selectedDamages = selectedDamages.filter(damage => 
            damage !== 'front-bumper' && 
            damage !== 'rear-bumper' && 
            damage !== 'left-fender' && 
            damage !== 'right-fender'
        );
    }
    
    if (hasBumperAndDoor(selectedDamages)) {
        totalCost += combinationPricing['bumper-door'];
        // Remove bumper and door from individual pricing
        selectedDamages = selectedDamages.filter(damage => 
            damage !== 'front-bumper' && 
            damage !== 'rear-bumper' && 
            damage !== 'front-left-door' && 
            damage !== 'front-right-door' && 
            damage !== 'rear-left-door' && 
            damage !== 'rear-right-door'
        );
    }
    
    if (hasFenderAndDoor(selectedDamages)) {
        totalCost += combinationPricing['fender-door'];
        // Remove fender and door from individual pricing
        selectedDamages = selectedDamages.filter(damage => 
            damage !== 'left-fender' && 
            damage !== 'right-fender' && 
            damage !== 'front-left-door' && 
            damage !== 'front-right-door' && 
            damage !== 'rear-left-door' && 
            damage !== 'rear-right-door'
        );
    }
    
    // Add remaining individual damage costs
    selectedDamages.forEach(damage => {
        if (damagePrices[damage]) {
            totalCost += damagePrices[damage];
        }
    });
    
    return totalCost;
}

// Check if bumper and fender are both selected
function hasBumperAndFender(selectedDamages) {
    const hasBumper = selectedDamages.includes('front-bumper') || selectedDamages.includes('rear-bumper');
    const hasFender = selectedDamages.includes('left-fender') || selectedDamages.includes('right-fender');
    return hasBumper && hasFender;
}

// Check if bumper and door are both selected
function hasBumperAndDoor(selectedDamages) {
    const hasBumper = selectedDamages.includes('front-bumper') || selectedDamages.includes('rear-bumper');
    const hasDoor = selectedDamages.includes('front-left-door') || selectedDamages.includes('front-right-door') || 
                   selectedDamages.includes('rear-left-door') || selectedDamages.includes('rear-right-door');
    return hasBumper && hasDoor;
}

// Check if fender and door are both selected
function hasFenderAndDoor(selectedDamages) {
    const hasFender = selectedDamages.includes('left-fender') || selectedDamages.includes('right-fender');
    const hasDoor = selectedDamages.includes('front-left-door') || selectedDamages.includes('front-right-door') || 
                   selectedDamages.includes('rear-left-door') || selectedDamages.includes('rear-right-door');
    return hasFender && hasDoor;
}

// Display the estimate result
function displayEstimateResult(selectedDamages, totalCost) {
    const estimateResult = document.getElementById('estimateResult');
    const selectedDamageDiv = document.getElementById('selectedDamage');
    const totalPriceDiv = document.getElementById('totalPrice');
    
    // Format selected damages for display
    const damageLabels = {
        'hood': 'Hood',
        'front-bumper': 'Front Bumper',
        'rear-bumper': 'Rear Bumper',
        'left-fender': 'Left Fender',
        'right-fender': 'Right Fender',
        'front-left-door': 'Front Left Door',
        'front-right-door': 'Front Right Door',
        'rear-left-door': 'Rear Left Door',
        'rear-right-door': 'Rear Right Door',
        'left-rear-quarter-panel': 'Left Rear Quarter Panel',
        'right-rear-quarter-panel': 'Right Rear Quarter Panel',
        'lift-gate': 'Lift Gate',
        'left-boxside': 'Left Boxside',
        'right-boxside': 'Right Boxside',
        'tailgate': 'Tailgate'
    };
    
    if (selectedDamages.length === 0) {
        selectedDamageDiv.textContent = 'No damage selected';
    } else {
        const formattedDamages = selectedDamages.map(damage => damageLabels[damage]).join(', ');
        selectedDamageDiv.textContent = formattedDamages;
    }
    
    // Format total price
    totalPriceDiv.textContent = `$${totalCost.toLocaleString()}`;
    
    // Always show the result
    estimateResult.style.display = 'block';
}

// Hide the estimate result
function hideEstimateResult() {
    const estimateResult = document.getElementById('estimateResult');
    estimateResult.style.display = 'none';
}

// Reset the estimate form
function resetEstimate() {
    // Uncheck all checkboxes
    const checkboxes = document.querySelectorAll('.damage-option input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Show the result with $0
    updateEstimate();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add some visual feedback when hovering over options
document.addEventListener('DOMContentLoaded', function() {
    const damageOptions = document.querySelectorAll('.damage-option');
    
    damageOptions.forEach(option => {
        option.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        option.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Toggle image visibility
function toggleImage(imageId) {
    const image = document.getElementById(imageId);
    if (image.style.display === 'none') {
        image.style.display = 'block';
    } else {
        image.style.display = 'none';
    }
}
