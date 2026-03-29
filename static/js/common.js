// Shared data arrays
const COUNTRIES = ['Hungary', 'USA', 'Iran', 'Norway', 'Russia', 'France', 'Tunisia',
    'Sweden', 'Denmark', 'Austria', 'Germany', 'the Netherlands', 'Canada', 'Philippines', 
    'Tanzania', 'United Kingdom', 'Italy', 'Japan', 'Lebanon', 'India', 'Ethiopia', 
    'Switzerland', 'Poland', 'Iraq', 'Democratic Republic of the Congo', 'Scotland', 
    'Finland', 'Colombia', 'Ukraine', 'Turkey', 'China', 'Ireland', 'Romania', 'Pakistan', 
    'Belgium', 'Israel', 'South Africa', 'Morocco', 'Yemen', 'Liberia', 'Luxembourg', 
    'Cyprus', 'Peru', 'Australia', 'Czech Republic', 'Bangladesh', 'Egypt', 'Kenya', 
    'Ghana', 'Trinidad and Tobago', 'New Zealand', 'Belarus', 'South Korea', 'Portugal', 
    'Northern Ireland', 'Algeria', 'East Timor', 'Mexico', 'Guatemala', 'Saint Lucia', 
    'Myanmar', 'Spain', 'Costa Rica', 'Nigeria', 'Taiwan', 'Madagascar', 'Argentina', 
    'Lithuania', 'Bulgaria', 'Venezuela', 'Greece', 'North Macedonia', 
    'Bosnia and Herzegovina', 'Netherlands', 'Vietnam', 'Chile', 'Turkiye', 'Azerbaijan', 
    'Guadeloupe Island', 'Zimbabwe', 'Brazil', 'Iceland', 'Croatia', 'Indonesia', 
    'Slovenia', 'Latvia', 'Slovakia', 'Faroe Islands (Denmark)'];

const ORGANIZATIONS = ['Others', 'Szeged University', 'Harvard University',
    'Nanocrystals Technology Inc.', 'Columbia University',
    'Massachusetts Institute of Technology (MIT)', 'Lund University',
    'Max Planck Institute of Quantum Optics', 'The Ohio State University',
    'Penn Institute for RNA Innovations University of Pennsylvania',
    "Institut d'Optique Graduate School - Universite Paris-Saclay",
    'Max Planck Institute for Evolutionary Anthropology',
    'Washington University', 'University of Chicago', 'The Brookings Institution',
    'University of Copenhagen', 'Stanford University', 'University of Vienna',
    'J.F. Clauser & Assoc.', 'Scripps Research',
    'Max Planck Institute for Coal Research', 'University of California',
    'Princeton University', 'Sapienza University of Rome'];

const CITIES = ['New York', 'London', 'Paris', 'Berlin', 'Tokyo', 'Moscow', 'Madrid',
    'Rome', 'Vienna', 'Stockholm', 'Oslo', 'Copenhagen', 'Helsinki', 'Warsaw', 'Prague',
    'Budapest', 'Zurich', 'Geneva', 'Brussels', 'Amsterdam', 'Lisbon', 'Dublin',
    'Edinburgh', 'Cardiff', 'Belfast', 'Boston', 'Chicago', 'Los Angeles',
    'San Francisco', 'Cambridge', 'Baltimore'];

// Common functions
function showDropdown(inputElement, dataArray, dropdownElement) {
    const query = inputElement.value.toLowerCase();
    const filteredData = dataArray.filter(item => 
        item && item.toLowerCase().includes(query)
    );
    
    dropdownElement.innerHTML = '';
    
    if (filteredData.length > 0 && query.length > 0) {
        dropdownElement.style.display = 'block';
        
        // Add "Others" option if not exact match
        if (!dataArray.some(item => item.toLowerCase() === query.toLowerCase())) {
            const othersOption = document.createElement('div');
            othersOption.className = 'dropdown-option';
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

function selectOption(inputElement, value, dropdownElement) {
    inputElement.value = value;
    dropdownElement.style.display = 'none';
}

function validateInput(inputElement, dataArray, errorElementId) {
    const value = inputElement.value.trim();
    const errorElement = document.getElementById(errorElementId);
    
    if (!errorElement) return true;
    
    if (value && !dataArray.includes(value) && value !== 'Others') {
        inputElement.value = 'Others';
        errorElement.textContent = 'Value not found. Changed to "Others".';
        errorElement.style.display = 'block';
        return false;
    } else {
        errorElement.style.display = 'none';
        return true;
    }
}

function setupDropdown(inputId, listId, dataArray, errorId) {
    const inputElement = document.getElementById(inputId);
    const listElement = document.getElementById(listId);
    
    if (!inputElement || !listElement) return;
    
    inputElement.addEventListener('input', () => {
        showDropdown(inputElement, dataArray, listElement);
    });
    
    inputElement.addEventListener('focus', () => {
        if (inputElement.value.length > 0) {
            showDropdown(inputElement, dataArray, listElement);
        }
    });
    
    if (errorId) {
        inputElement.addEventListener('blur', () => {
            setTimeout(() => {
                validateInput(inputElement, [...dataArray, 'Others'], errorId);
            }, 200);
        });
    }
}

// Hide dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.form-group')) {
        document.querySelectorAll('.dropdown-list').forEach(dropdown => {
            dropdown.style.display = 'none';
        });
    }
});

// Export for use in other files
window.NobelCommon = {
    COUNTRIES,
    ORGANIZATIONS,
    CITIES,
    showDropdown,
    selectOption,
    validateInput,
    setupDropdown
};
