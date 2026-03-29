// ============================================================
// Field Insights JavaScript
// Handles form validation and autocomplete dropdowns
// ============================================================

// Data arrays for dropdowns
const countries = ['Hungary', 'USA', 'Iran', 'Norway', 'Russia', 'France', 'Tunisia',
    'Sweden', 'Denmark', 'Austria', 'Germany', 'the Netherlands',
    'Canada', 'Philippines', 'Tanzania', 'United Kingdom', 'Italy',
    'Japan', 'Lebanon', 'India', 'Ethiopia', 'Switzerland', 'Poland',
    'Iraq', 'Democratic Republic of the Congo', 'Scotland', 'Finland',
    'Colombia', 'Ukraine', 'Turkey', 'China', 'Ireland', 'Romania',
    'Pakistan', 'Belgium', 'Israel', 'South Africa', 'Morocco',
    'Yemen', 'Liberia', 'Luxembourg', 'Cyprus', 'Peru', 'Australia',
    'Czech Republic', 'Bangladesh', 'Egypt', 'Kenya', 'Ghana',
    'Trinidad and Tobago', 'New Zealand', 'Belarus', 'South Korea',
    'Portugal', 'Northern Ireland', 'Algeria', 'East Timor', 'Mexico',
    'Guatemala', 'Saint Lucia', 'Myanmar', 'Spain', 'Costa Rica',
    'Nigeria', 'Taiwan', 'Madagascar', 'Argentina', 'Lithuania',
    'Bulgaria', 'Venezuela', 'Greece', 'North Macedonia',
    'Bosnia and Herzegovina', 'Netherlands', 'Vietnam', 'Chile',
    'Turkiye', 'Azerbaijan', 'Guadeloupe Island', 'Zimbabwe', 'Brazil',
    'Iceland', 'Croatia', 'Indonesia', 'Slovenia', 'Latvia',
    'Slovakia', 'Faroe Islands (Denmark)'];

const organizations = ['Szeged University', 'Harvard University',
    'Nanocrystals Technology Inc.', 'Columbia University',
    'Massachusetts Institute of Technology (MIT)', 'Lund University',
    'Max Planck Institute of Quantum Optics',
    'The Ohio State University',
    'Penn Institute for RNA Innovations University of Pennsylvania',
    "Institut d'Optique Graduate School - Universite Paris-Saclay",
    'Max Planck Institute for Evolutionary Anthropology',
    'Washington University', 'University of Chicago',
    'The Brookings Institution', 'University of Copenhagen',
    'Stanford University', 'University of Vienna',
    'J.F. Clauser & Assoc.', 'Scripps Research',
    'Max Planck Institute for Coal Research',
    'University of California', 'Princeton University',
    'Sapienza University of Rome',
    'Max Planck Institute for Meteorology',
    'Max Planck Unit for the Science of Pathogens',
    'Max Planck Institute for Extraterrestrial Physics',
    'University of Oxford', 'Rockefeller University',
    'University of Alberta', 'National Institutes of Health',
    'Asahi Kasei Corporation',
    'Binghamton University State University of New York',
    'University of Texas', 'University of Geneva',
    'Johns Hopkins University', 'Harvard Medical School',
    'Ecole Polytechnique', 'NYU Stern School of Business',
    'Yale University', 'MRC Laboratory of Molecular Biology',
    'University of Missouri',
    'California Institute of Technology (Caltech)',
    'University of Waterloo', 'Bell Laboratories', 'Kyoto University',
    'Parker Institute for Cancer Immunotherapy',
    'University of Lausanne', 'LIGO/VIRGO Collaboration',
    'Brandeis University', 'University of Maine',
    'University of Groningen', 'Northwestern University',
    'University of Strasbourg', 'Brown University',
    'University of Washington', 'Tokyo Institute of Technology',
    'Kitasato University', 'University of North Carolina',
    'Howard Hughes Medical Institute', 'Francis Crick Institute',
    "Queen's University", 'University of Tokyo',
    'China Academy of Traditional Chinese Medicine', 'Drew University',
    'Max Planck Institute for Biophysical Chemistry',
    'Norwegian University of Science and Technology (NTNU)',
    'Toulouse School of Economics (TSE)',
    'Janelia Research Campus Howard Hughes Medical Institute',
    'Nagoya University', 'Meijo University', 'University College',
    'Universite de Strasbourg', 'Universite Libre de Bruxelles',
    'University of Southern California',
    'Stanford University School of Medicine',
    'University of Edinburgh', 'College de France',
    'National Institute of Standards and Technology',
    'Gurdon Institute', 'New York University',
    'Technion - Israel Institute of Technology',
    'Australian National University',
    'Lawrence Berkeley National Laboratory',
    'University of Texas Southwestern Medical Center at Dallas',
    'London School of Economics and Political Science',
    'Hokkaido University', 'Purdue University',
    'University of Delaware', 'University of Manchester',
    'University of Cambridge', 'Indiana University',
    'Weizmann Institute of Science'];

const cities = ['New York', 'London', 'Paris', 'Berlin', 'Tokyo', 'Moscow', 'Madrid',
    'Rome', 'Vienna', 'Stockholm', 'Oslo', 'Copenhagen', 'Helsinki',
    'Warsaw', 'Prague', 'Budapest', 'Zurich', 'Geneva', 'Brussels',
    'Amsterdam', 'Lisbon', 'Dublin', 'Edinburgh', 'Cardiff', 'Belfast',
    'Boston', 'Chicago', 'Los Angeles', 'San Francisco', 'Cambridge',
    'Baltimore', 'Philadelphia', 'Washington DC', 'Seattle', 'Atlanta',
    'Munich', 'Frankfurt', 'Hamburg', 'Cologne', 'Stuttgart',
    'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Liverpool',
    'Kyoto', 'Osaka', 'Yokohama', 'Nagoya', 'Sapporo',
    'Beijing', 'Shanghai', 'Hong Kong', 'Singapore', 'Seoul',
    'Sydney', 'Melbourne', 'Toronto', 'Montreal', 'Vancouver',
    'Tel Aviv', 'Jerusalem', 'Mumbai', 'Delhi', 'Bangalore',
    'Cairo', 'Johannesburg', 'Cape Town', 'Buenos Aires', 'Rio de Janeiro',
    'Mexico City', 'Barcelona', 'Milan', 'Florence', 'Venice'];

// Function to validate input and enforce dataset values
function validateInput(inputElement, dataArray, errorElementId) {
    const value = inputElement.value.trim();
    const errorElement = document.getElementById(errorElementId);
    
    if (value && !dataArray.includes(value) && value !== 'Others') {
        inputElement.value = 'Others';
        errorElement.textContent = 'Value not found in dataset. Changed to "Others".';
        errorElement.style.display = 'block';
        return false;
    } else {
        errorElement.style.display = 'none';
        return true;
    }
}

// Function to filter and show dropdown options
function showDropdown(inputElement, dataArray, dropdownElement) {
    const query = inputElement.value.toLowerCase();
    const filteredData = dataArray.filter(item => 
        item && item.toLowerCase().includes(query)
    );

    dropdownElement.innerHTML = '';
    
    if (filteredData.length > 0 && query.length > 0) {
        dropdownElement.style.display = 'block';
        
        // Add "Others" option if query doesn't match anything exactly
        if (!dataArray.some(item => item.toLowerCase() === query.toLowerCase())) {
            const othersOption = document.createElement('div');
            othersOption.className = 'dropdown-option others';
            othersOption.textContent = 'Others';
            othersOption.onclick = () => selectOption(inputElement, 'Others', dropdownElement);
            dropdownElement.appendChild(othersOption);
        }
        
        // Add matching options (limit to 10)
        filteredData.slice(0, 10).forEach(item => {
            const option = document.createElement('div');
            option.className = 'dropdown-option';
            option.textContent = item;
            option.onclick = () => selectOption(inputElement, item, dropdownElement);
            dropdownElement.appendChild(option);
        });
    } else {
        dropdownElement.style.display = 'none';
    }
}

// Function to select an option from dropdown
function selectOption(inputElement, value, dropdownElement) {
    inputElement.value = value;
    dropdownElement.style.display = 'none';
    
    // Trigger validation
    inputElement.dispatchEvent(new Event('change'));
}

// Function to get suggested motivation based on field keywords
function getSuggestedMotivation(text) {
    const suggestions = {
        'quantum': 'Consider mentioning specific quantum phenomena or applications',
        'molecular': 'Highlight molecular mechanisms or structures discovered',
        'economic': 'Emphasize economic theory, models, or empirical findings',
        'peace': 'Focus on conflict resolution, diplomacy, or humanitarian work',
        'literature': 'Describe literary style, themes, or cultural impact',
        'medical': 'Detail medical breakthroughs, treatments, or disease mechanisms',
        'chemical': 'Specify chemical reactions, compounds, or synthesis methods',
        'physics': 'Explain physical principles, theories, or experimental findings'
    };
    
    const lowerText = text.toLowerCase();
    for (const [keyword, suggestion] of Object.entries(suggestions)) {
        if (lowerText.includes(keyword)) {
            return suggestion;
        }
    }
    return null;
}

// Character counter for motivation textarea
function updateCharacterCount(textarea, countElement) {
    const length = textarea.value.length;
    countElement.textContent = `${length} characters`;
    
    if (length < 10) {
        countElement.style.color = '#e17055';
    } else if (length < 50) {
        countElement.style.color = '#fdcb6e';
    } else {
        countElement.style.color = '#00b894';
    }
}

// Initialize functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Setup dropdown inputs
    const inputs = [
        { input: 'organizationCountry', list: 'orgCountryList', data: countries, error: 'orgCountryError' },
        { input: 'organizationName', list: 'orgNameList', data: organizations, error: 'orgNameError' },
        { input: 'bornCountry', list: 'bornCountryList', data: countries, error: 'bornCountryError' },
        { input: 'bornCity', list: 'bornCityList', data: cities, error: 'bornCityError' }
    ];
    
    inputs.forEach(({ input, list, data, error }) => {
        const inputElement = document.getElementById(input);
        const listElement = document.getElementById(list);
        
        if (inputElement && listElement) {
            // Input event for filtering
            inputElement.addEventListener('input', function() {
                showDropdown(this, data, listElement);
            });
            
            // Focus event
            inputElement.addEventListener('focus', function() {
                if (this.value.length > 0) {
                    showDropdown(this, data, listElement);
                }
            });
            
            // Blur event for validation
            inputElement.addEventListener('blur', function() {
                setTimeout(() => {
                    validateInput(this, [...data, 'Others'], error);
                }, 200);
            });
        }
    });
    
    // Hide dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.form-group')) {
            document.querySelectorAll('.dropdown-list').forEach(dropdown => {
                dropdown.style.display = 'none';
            });
        }
    });
    
    // Motivation textarea enhancements
    const motivationTextarea = document.getElementById('motivation');
    if (motivationTextarea) {
        // Create character counter
        const counterDiv = document.createElement('div');
        counterDiv.className = 'character-counter';
        counterDiv.style.textAlign = 'right';
        counterDiv.style.fontSize = '0.85rem';
        counterDiv.style.marginTop = '0.25rem';
        motivationTextarea.parentElement.insertBefore(counterDiv, motivationTextarea.nextSibling);
        
        // Update counter on input
        motivationTextarea.addEventListener('input', function() {
            updateCharacterCount(this, counterDiv);
            
            // Show suggestion if available
            const suggestion = getSuggestedMotivation(this.value);
            if (suggestion) {
                const suggestionDiv = motivationTextarea.parentElement.querySelector('.motivation-suggestion');
                if (!suggestionDiv) {
                    const newSuggestionDiv = document.createElement('div');
                    newSuggestionDiv.className = 'motivation-suggestion';
                    newSuggestionDiv.style.background = '#e8f4f8';
                    newSuggestionDiv.style.padding = '0.5rem';
                    newSuggestionDiv.style.borderRadius = '5px';
                    newSuggestionDiv.style.marginTop = '0.5rem';
                    newSuggestionDiv.style.fontSize = '0.9rem';
                    newSuggestionDiv.innerHTML = `<strong>Tip:</strong> ${suggestion}`;
                    motivationTextarea.parentElement.appendChild(newSuggestionDiv);
                }
            }
        });
        
        // Initial count
        updateCharacterCount(motivationTextarea, counterDiv);
    }
    
    // Age validation
    const ageInput = document.getElementById('age');
    const yearInput = document.getElementById('year');
    
    if (ageInput && yearInput) {
        function validateAgeAndYear() {
            const age = parseInt(ageInput.value);
            const year = parseInt(yearInput.value);
            const currentYear = new Date().getFullYear();
            
            if (age && year) {
                const birthYear = currentYear - age;
                const ageAtAward = year - birthYear;
                
                if (ageAtAward < 18) {
                    alert('Award year should be when you are at least 18 years old.');
                    return false;
                }
                
                if (ageAtAward < 25) {
                    const confirmMsg = 'Receiving a Nobel Prize before age 25 is extremely rare. Are you sure?';
                    return confirm(confirmMsg);
                }
            }
            return true;
        }
        
        ageInput.addEventListener('change', validateAgeAndYear);
        yearInput.addEventListener('change', validateAgeAndYear);
    }
    
    // Form submission validation
    const form = document.getElementById('fieldForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            const motivation = document.getElementById('motivation').value.trim();
            
            // Validate motivation length
            if (motivation.length < 10) {
                alert('Please provide a more detailed research motivation (at least 10 characters).');
                e.preventDefault();
                return false;
            }
            
            // Validate motivation quality
            if (motivation.split(' ').length < 3) {
                alert('Please provide a more descriptive research motivation with multiple words.');
                e.preventDefault();
                return false;
            }
            
            // Final validation before submit
            inputs.forEach(({ input, data }) => {
                const inputElement = document.getElementById(input);
                const value = inputElement.value;
                
                if (value && !data.includes(value) && value !== 'Others') {
                    inputElement.value = 'Others';
                }
            });
            
            // Age and year validation
            if (!validateAgeAndYear()) {
                e.preventDefault();
                return false;
            }
            
            // Show loading state
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Analyzing...';
            submitButton.disabled = true;
            
            // Re-enable after 5 seconds in case of error
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 5000);
        });
    }
    
    // Animate probability bars on page load
    const probabilityBars = document.querySelectorAll('.probability-bar');
    if (probabilityBars.length > 0) {
        setTimeout(() => {
            probabilityBars.forEach((bar, index) => {
                setTimeout(() => {
                    bar.style.transition = 'width 0.8s ease-out';
                    bar.style.width = bar.style.width; // Trigger animation
                }, index * 100);
            });
        }, 300);
    }
    
    // Add tooltips for field statistics
    const statusBadges = document.querySelectorAll('.status-badge');
    statusBadges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            const status = this.textContent.trim();
            let tooltipText = '';
            
            switch(status.toLowerCase()) {
                case 'high':
                    tooltipText = 'Very active field with consistent recent recognitions';
                    break;
                case 'moderate':
                    tooltipText = 'Moderately active with periodic recognitions';
                    break;
                case 'low':
                    tooltipText = 'Less frequent recent recognitions';
                    break;
            }
            
            this.title = tooltipText;
        });
    });
});

// Export functions for potential reuse
window.FieldInsights = {
    validateInput,
    showDropdown,
    selectOption,
    getSuggestedMotivation,
    updateCharacterCount
};