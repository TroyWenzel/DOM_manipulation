// profile_card.js

document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const nameInput = document.getElementById('name-input');
    const titleInput = document.getElementById('title-input');
    const bioInput = document.getElementById('bio-input');
    const updateButton = document.getElementById('update-card');
    const toggleThemeButton = document.getElementById('toggle-theme');
    const changeColorsButton = document.getElementById('change-colors');
    
    const profileName = document.getElementById('profile-name');
    const profileTitle = document.getElementById('profile-title');
    const profileBio = document.getElementById('profile-bio');
    const profileCard = document.getElementById('profile-card');
    const updateCounter = document.getElementById('update-counter');
    
    // State variables
    let updateCount = 0;
    let isDarkTheme = false;
    const colorSchemes = [
        { primary: '#4a6fa5', secondary: '#166088', accent: '#166088' },
        { primary: '#8b5d33', secondary: '#c75146', accent: '#ad2e24' },
        { primary: '#3d5a80', secondary: '#98c1d9', accent: '#ee6c4d' },
        { primary: '#6d597a', secondary: '#b56576', accent: '#e56b6f' },
        { primary: '#2a9d8f', secondary: '#e9c46a', accent: '#e76f51' }
    ];
    let currentColorScheme = 0;
    
    // Update card content function
    function updateCardContent() {
        // Get input values or use defaults if empty
        const newName = nameInput.value.trim() || 'Your Name';
        const newTitle = titleInput.value.trim() || 'Your Title';
        const newBio = bioInput.value.trim() || 'Your bio goes here...';
        
        // Update card elements
        profileName.textContent = newName;
        profileTitle.textContent = newTitle;
        profileBio.textContent = newBio;
        
        // Clear input fields
        nameInput.value = '';
        titleInput.value = '';
        bioInput.value = '';
        
        // Update counter
        updateCount++;
        
        // Show and update counter element
        if (updateCount > 0) {
            updateCounter.classList.remove('hidden');
            updateCounter.textContent = `Card updated ${updateCount} time${updateCount !== 1 ? 's' : ''}`;
        }
    }
    
    // Toggle theme function
    function toggleTheme() {
        const body = document.body;
        isDarkTheme = !isDarkTheme;
        
        if (isDarkTheme) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
        }
    }
    
    // Change colors function (independent of theme)
    function changeColors() {
        // Cycle through color schemes
        currentColorScheme = (currentColorScheme + 1) % colorSchemes.length;
        const colors = colorSchemes[currentColorScheme];
        
        // Apply colors to profile card
        profileCard.style.borderColor = colors.primary;
        profileCard.style.backgroundColor = isDarkTheme ? '#2a2a2a' : '#f8f9fa';
        
        // Apply colors to text elements
        profileName.style.color = colors.primary;
        profileTitle.style.color = colors.secondary;
        
        // Update button to show current scheme
        changeColorsButton.textContent = `Color Scheme ${currentColorScheme + 1}`;
        
        // If counter is visible, update its colors too
        if (!updateCounter.classList.contains('hidden')) {
            updateCounter.style.backgroundColor = colors.accent;
            updateCounter.style.color = '#ffffff';
        }
    }
    
    // Event listeners
    updateButton.addEventListener('click', updateCardContent);
    toggleThemeButton.addEventListener('click', toggleTheme);
    changeColorsButton.addEventListener('click', changeColors);
    
    // Optional: Allow Enter key to update card
    [nameInput, titleInput, bioInput].forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                updateCardContent();
            }
        });
    });
    
    // Initialize the change colors button text
    changeColorsButton.textContent = 'Change Colors';
});