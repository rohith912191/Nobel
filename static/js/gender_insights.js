// Data arrays for gender insights dropdowns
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
    'Sapienza University of Rome'];

// Sample cities - you should expand this with actual dataset cities
const cities = ['New York', 'London', 'Paris', 'Berlin', 'Tokyo', 'Moscow', 'Madrid',
    'Rome', 'Vienna', 'Stockholm', 'Oslo', 'Copenhagen', 'Helsinki',
    'Warsaw', 'Prague', 'Budapest', 'Zurich', 'Geneva', 'Brussels',
    'Amsterdam', 'Lisbon', 'Dublin', 'Edinburgh', 'Cardiff', 'Belfast'];

// Function to validate input and enforce dataset values
function validateInput(inputElement, dataArray, errorElementId) {
    const value = inputElement.value.trim();
    const errorElement = document.getElementById(errorElementId);
    
    if (value && !dataArray.includes(value)) {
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
        
        // Add "Others" option if not found in dataset
        if (!dataArray.some(item => item.toLowerCase() === query.toLowerCase())) {
            const othersOption = document.createElement('div');
            othersOption.className = 'dropdown-option';
            othersOption.textContent = 'Others';
            othersOption.onclick = () => selectOption(inputElement, 'Others', dropdownElement);
            dropdownElement.appendChild(othersOption);
        }
        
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
}

// Initialize dropdown functionality
document.addEventListener('DOMContentLoaded', function() {
    const inputs = [
        { input: 'organizationCountry', list: 'orgCountryList', data: countries, error: 'orgCountryError' },
        { input: 'organizationName', list: 'orgNameList', data: organizations, error: 'orgNameError' },
        { input: 'bornCountry', list: 'bornCountryList', data: countries, error: 'bornCountryError' },
        { input: 'bornCity', list: 'bornCityList', data: cities, error: 'bornCityError' }
    ];
    
    inputs.forEach(({ input, list, data, error }) => {
        const inputElement = document.getElementById(input);
        const listElement = document.getElementById(list);
        
        inputElement.addEventListener('input', function() {
            showDropdown(this, data, listElement);
        });
        
        inputElement.addEventListener('focus', function() {
            if (this.value.length > 0) {
                showDropdown(this, data, listElement);
            }
        });
        
        inputElement.addEventListener('blur', function() {
            setTimeout(() => {
                validateInput(this, [...data, 'Others'], error);
            }, 200);
        });
    });
    
    // Hide dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.form-group')) {
            document.querySelectorAll('.dropdown-list').forEach(dropdown => {
                dropdown.style.display = 'none';
            });
        }
    });
    
    // Form validation
    document.getElementById('genderForm').addEventListener('submit', function(e) {
        const year = parseInt(document.getElementById('year').value);
        const currentYear = new Date().getFullYear();
        
        if (year > currentYear + 25) {
            alert('Please enter a reasonable year for analysis.');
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
    });
});