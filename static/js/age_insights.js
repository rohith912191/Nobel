// Data arrays for dropdowns
const bornCountries = ['Hungary', 'USA', 'Iran', 'Norway', 'Russia', 'France', 'Tunisia',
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

const organizations = ['Others','Szeged University', 'Harvard University',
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
    'University of Waterloo', 'Bell Laboratories', 'Kyoto University'];

// Complete organization to country mapping from dataset
const orgCountryMap = {
    'A.F. Ioffe Physico-Technical Institute': 'Russia',
    'Aarhus University': 'Denmark',
    'Academy of Sciences': 'Russia',
    'All Souls College': 'United Kingdom',
    'Amsterdam University': 'the Netherlands',
    'Argonne National Laboratory': 'USA',
    'Arizona State University': 'USA',
    'Asahi Kasei Corporation': 'Japan',
    'Associated Universities Inc.': 'USA',
    'Atomic Energy Research Establishment': 'United Kingdom',
    'Australian National University': 'Australia',
    'Basel Institute for Immunology': 'Switzerland',
    'Basel University': 'Switzerland',
    'Bell Laboratories': 'USA',
    'Bell Telephone Laboratories': 'USA',
    'Berlin University': 'Germany',
    'Berne University': 'Switzerland',
    'Binghamton University State University of New York': 'USA',
    'Birmingham University': 'United Kingdom',
    'Brandeis University': 'USA',
    'Brigham and Women\'s Hospital': 'USA',
    'Bristol University': 'United Kingdom',
    'Brown University': 'USA',
    'Brussels University': 'Belgium',
    'Bureau International des Poids et Mesures (International Bureau of Weights and Measures)': 'France',
    'CERN': 'Switzerland',
    'Calcutta University': 'India',
    'California Institute of Technology (Caltech)': 'USA',
    'Cardiff University': 'United Kingdom',
    'Carnegie Institute of Technology': 'USA',
    'Carnegie Institution of Washington': 'USA',
    'Carnegie Mellon University': 'USA',
    'Center for Study of Public Choice': 'USA',
    'Central Research Laboratories EMI': 'United Kingdom',
    'China Academy of Traditional Chinese Medicine': 'China',
    'City University of New York': 'USA',
    'Cold Spring Harbor Laboratory': 'USA',
    'College de France': 'France',
    'Cologne University': 'Germany',
    'Columbia University': 'USA',
    'Columbia University Division Cardio-Pulmonary Laboratory Bellevue Hospital': 'USA',
    'Copenhagen University': 'Denmark',
    'Cornell University': 'USA',
    'Department of Scientific and Industrial Research': 'United Kingdom',
    'Digital Pathways Inc.': 'USA',
    'Drew University': 'USA',
    'Du Pont': 'USA',
    'Ecole Nationale Superieure des Mines de Paris': 'France',
    'Ecole Normale Superieure': 'France',
    'Ecole Polytechnique': 'France',
    'Ecole Superieure de Physique et Chimie': 'France',
    'Ecole municipale de physique et de chimie industrielles (Municipal School of Industrial Physics and Chemistry)': 'France',
    'Edinburgh University': 'United Kingdom',
    'Enrico Fermi Institute University of Chicago': 'USA',
    'Fermi National Accelerator Laboratory': 'USA',
    'Finsen Medical Light Institute': 'Denmark',
    'Forschungszentrum Julich': 'Germany',
    'Francis Crick Institute': 'United Kingdom',
    'Frankfurt-on-the-Main University': 'Germany',
    'Fred Hutchinson Cancer Research Center': 'USA',
    'French Institute of Petroleum': 'France',
    'Fritz-Haber-Institut der Max-Planck-Gesellschaft': 'Germany',
    'General Electric Company': 'USA',
    'George Mason University': 'USA',
    'German Cancer Research Center': 'Germany',
    'Ghent University': 'Belgium',
    'Glynn Research Laboratories': 'United Kingdom',
    'Goettingen University': 'Germany',
    'Goteborg University': 'Sweden',
    'Graz University': 'Austria',
    'Greifswald University': 'Germany',
    'Groningen University': 'the Netherlands',
    'Gurdon Institute': 'United Kingdom',
    'Halle University': 'Germany',
    'Harvard Medical School': 'USA',
    'Harvard University': 'USA',
    'Harvard University Biological Laboratories': 'USA',
    'Harvard University Lyman Laboratory': 'USA',
    'High Energy Accelerator Research Organization (KEK)': 'Japan',
    'Hokkaido University': 'Japan',
    'Howard Hughes Medical Institute': 'USA',
    'IBM Thomas J. Watson Research Center': 'USA',
    'IBM Zurich Research Laboratory': 'Switzerland',
    'Imperial Cancer Research Fund': 'United Kingdom',
    'Imperial Cancer Research Fund Laboratory': 'United Kingdom',
    'Imperial College': 'United Kingdom',
    'Indiana University': 'USA',
    'Innsbruck University': 'Austria',
    'Institut Pasteur': 'Tunisia',
    'Institut d\'Optique Graduate School - Universite Paris-Saclay': 'France',
    'Institut du Radium': 'France',
    'Institute for Advanced Study': 'USA',
    'Institute for Biochemical Research': 'Argentina',
    'Institute for Chemical Physics of the Academy of Sciences of the USSR': 'Russia',
    'Institute for Infectious Diseases': 'Germany',
    'Institute of Cell Biology of the C.N.R.': 'Italy',
    'Institute of Physical Chemistry': 'United Kingdom',
    'Institute of Technology': 'Italy',
    'Instituto de Biologia y Medicina Experimental (Institute for Biology and Experimental Medicine)': 'Argentina',
    'International Centre for Theoretical Physics': 'Italy',
    'J.F. Clauser & Assoc.': 'USA',
    'Jackson Laboratory': 'USA',
    'Janelia Research Campus Howard Hughes Medical Institute': 'USA',
    'Johns Hopkins University': 'USA',
    'Johns Hopkins University School of Medicine': 'USA',
    'Kaiser Wilhelm Institute (now Fritz Haber Institute) for Physical Chemistry and Electrochemistry': 'Germany',
    'Kaiser Wilhelm Institute (now Max Planck Institute) for Biochemistry': 'Germany',
    'Kaiser Wilhelm Institute (now Max Planck Institute) for Biology': 'Germany',
    'Kaiser Wilhelm Institute (now Max Planck Institute) for Chemistry': 'Germany',
    'Kaiser Wilhelm Institute (now Max Planck Institute) for Medical Research': 'Germany',
    'Kaiser Wilhelm Institute (now Max Planck Institute) for Physics': 'Germany',
    'Karolinska Institutet': 'Sweden',
    'Karolinska Institutet Nobel Medical Institute': 'Sweden',
    'Kiel University': 'Germany',
    'Kitasato University': 'Japan',
    'Konrad Lorenz Institute of the Austrian Academy of Sciences, Research Station for Ethology': 'Austria',
    'Kyoto Sangyo University': 'Japan',
    'Kyoto University': 'Japan',
    'Laboratories of the Division of Medicine and Public Health Rockefeller Foundation': 'USA',
    'Laboratorium der Farben-Fabriken J.R. Geigy A.G. (Laboratory of the J.R. Geigy Dye-Factory Co.)': 'Switzerland',
    'Landwirtschaftliche Hochschule (Agricultural College)': 'Germany',
    'Lawrence Berkeley National Laboratory': 'USA',
    'Leiden University': 'the Netherlands',
    'Leipzig University': 'Germany',
    'Liverpool University': 'United Kingdom',
    'Lomonosov Moscow State University': 'Russia',
    'London School of Economics and Political Science': 'United Kingdom',
    'London University': 'United Kingdom',
    'London University King\'s College Hospital Medical School': 'United Kingdom',
    'Long Term Capital Management': 'USA',
    'Lund University': 'Sweden',
    'MRC Laboratory of Molecular Biology': 'United Kingdom',
    'Madrid University': 'Spain',
    'Mainz University': 'Germany',
    'Marburg University': 'Germany',
    'Marconi Wireless Telegraph Co. Ltd.': 'United Kingdom',
    'Marine Biological Laboratory (MBL)': 'USA',
    'Massachusetts Institute of Technology (MIT)': 'USA',
    'Massachusetts Institute of Technology (MIT) Center for Cancer Research': 'USA',
    'Max Planck Institute for Biochemistry': 'Germany',
    'Max Planck Institute for Biophysical Chemistry': 'Germany',
    'Max Planck Institute for Biophysics': 'Germany',
    'Max Planck Institute for Cell Chemistry': 'Germany',
    'Max Planck Institute for Chemistry': 'Germany',
    'Max Planck Institute for Coal Research': 'Germany',
    'Max Planck Institute for Developmental Biology': 'Germany',
    'Max Planck Institute for Evolutionary Anthropology': 'Germany',
    'Max Planck Institute for Extraterrestrial Physics': 'Germany',
    'Max Planck Institute for Medical Research': 'Germany',
    'Max Planck Institute for Meteorology': 'Germany',
    'Max Planck Institute for Physical Chemistry': 'Germany',
    'Max Planck Institute for Solid State Research': 'Germany',
    'Max Planck Institute of Quantum Optics': 'Germany',
    'Max Planck Unit for the Science of Pathogens': 'Germany',
    'Mayo Clinic': 'USA',
    'McMaster University': 'Canada',
    'Meijo University': 'Japan',
    'Military Medical Academy': 'Russia',
    'Munich University': 'Germany',
    'Munster University': 'Germany',
    'NASA Goddard Space Flight Center': 'USA',
    'NHMRC Helicobacter pylori Research Laboratory QEII Medical Centre': 'Australia',
    'NYU Stern School of Business': 'USA',
    'Nagoya University': 'Japan',
    'Nancy University': 'France',
    'Nanocrystals Technology Inc.': 'USA',
    'National Institute for Medical Research': 'United Kingdom',
    'National Institute of Environmental Health Sciences': 'USA',
    'National Institute of Standards and Technology': 'USA',
    'National Institutes of Health': 'USA',
    'National Research Council of Canada': 'Canada',
    'New England Biolabs': 'USA',
    'New York University': 'USA',
    'New York University College of Medicine': 'USA',
    'Niels Bohr Institute': 'Denmark',
    'Nordita': 'Denmark',
    'Northwestern University': 'USA',
    'Norwegian University of Science and Technology (NTNU)': 'Norway',
    'P.N. Lebedev Physical Institute': 'Russia',
    'Paris-Sud University': 'France',
    'Parker Institute for Cancer Immunotherapy': 'USA',
    'Pavia University': 'Italy',
    'Penn Institute for RNA Innovations University of Pennsylvania': 'USA',
    'Polarographic Institute of the Czechoslovak Academy of Science': 'Czech Republic',
    'Polytechnic Institute': 'Denmark',
    'Princeton University': 'USA',
    'Purdue University': 'USA',
    'Queen\'s University': 'Canada',
    'Regulation of Retroviral Infections Unit Virology Department Institut Pasteur': 'France',
    'Research Division of Infectious Diseases Children\'s Medical Center': 'USA',
    'Rheinische Friedrich-Wilhelms-Universitat': 'Germany',
    'Rice University': 'USA',
    'Rockefeller Institute for Medical Research': 'USA',
    'Rockefeller University': 'USA',
    'Rome University': 'Italy',
    'Rowett Research Institute': 'United Kingdom',
    'Royal Institute of Technology': 'Sweden',
    'Royal Institution of Great Britain': 'United Kingdom',
    'Rutgers University': 'USA',
    'SUNY Health Science Center': 'USA',
    'Saint Louis University': 'USA',
    'Sapienza University of Rome': 'Italy',
    'Scripps Research': 'USA',
    'Semiconductor Laboratory of Beckman Instruments Inc.': 'USA',
    'Sheffield University': 'United Kingdom',
    'Shimadzu Corp.': 'Japan',
    'Sorbonne University': 'France',
    'Sorbonne University, Henri Poincare Institute': 'France',
    'St. Jude Children\'s Research Hospital': 'USA',
    'Standard Telecommunication Laboratories': 'United Kingdom',
    'Stanford Linear Accelerator Center': 'USA',
    'Stanford University': 'USA',
    'Stanford University School of Medicine': 'USA',
    'Stockholm School of Economics': 'Sweden',
    'Stockholm University': 'Sweden',
    'Strasbourg University': 'France',
    'Superior Health Institute (Chief Institute of Public Health)': 'Italy',
    'Swedish Gas-Accumulator Co.': 'Sweden',
    'Swiss Federal Institute of Technology': 'Switzerland',
    'Swiss Federal Institute of Technology (ETH Zurich)': 'Switzerland',
    'Szeged University': 'Hungary',
    'Technical University': 'Germany',
    'Technion - Israel Institute of Technology': 'Israel',
    'Technische Hochschule (Institute of Technology)': 'Germany',
    'Texas Instruments': 'USA',
    'The Brookings Institution': 'USA',
    'The Institute for Cancer Research': 'USA',
    'The Medical Foundation of Buffalo': 'USA',
    'The Molecular Sciences Institute': 'USA',
    'The Netherlands School of Economics': 'the Netherlands',
    'The Ohio State University': 'USA',
    'The Salk Institute': 'USA',
    'The Scripps Research Institute': 'USA',
    'The Wellcome Research Laboratories': 'United Kingdom',
    'The Wellcome Trust Sanger Institute': 'United Kingdom',
    'Tokyo Institute of Technology': 'Japan',
    'Tokyo University of Education': 'Japan',
    'Toulouse School of Economics (TSE)': 'France',
    'Toulouse University': 'France',
    'Trinity College': 'Ireland',
    'Tufts University': 'USA',
    'US Naval Research Laboratory': 'USA',
    'Universite Catholique de Louvain': 'Belgium',
    'Universite Libre de Bruxelles': 'Belgium',
    'Universite Louis Pasteur': 'France',
    'Universite de Paris Laboratoire Immuno-Hematologie': 'France',
    'Universite de Strasbourg': 'France',
    'University Biozentrum': 'Switzerland',
    'University College': 'United Kingdom',
    'University of Alberta': 'Canada',
    'University of Bonn': 'Germany',
    'University of British Columbia': 'Canada',
    'University of California': 'USA',
    'University of California Kavli Institute for Theoretical Physics': 'USA',
    'University of California School of Medicine': 'USA',
    'University of Cambridge': 'United Kingdom',
    'University of Chicago': 'USA',
    'University of Chicago Ben May Laboratory for Cancer Research': 'USA',
    'University of Colorado': 'USA',
    'University of Colorado JILA': 'USA',
    'University of Copenhagen': 'Denmark',
    'University of Delaware': 'USA',
    'University of Edinburgh': 'United Kingdom',
    'University of Freiburg': 'Germany',
    'University of Freiburg im Breisgau': 'Germany',
    'University of Geneva': 'Switzerland',
    'University of Grenoble': 'France',
    'University of Groningen': 'the Netherlands',
    'University of Heidelberg': 'Germany',
    'University of Helsinki': 'Finland',
    'University of Illinois': 'USA',
    'University of Jerusalem Center for RationalityHebrew': 'Israel',
    'University of Lausanne': 'Switzerland',
    'University of Lisbon': 'Portugal',
    'University of Maine': 'USA',
    'University of Manchester': 'United Kingdom',
    'University of Maryland Department of Economics and School of Public Policy': 'USA',
    'University of Massachusetts Medical School': 'USA',
    'University of Minnesota': 'USA',
    'University of Missouri': 'USA',
    'University of North Carolina': 'USA',
    'University of Nottingham School of Physics and Astronomy': 'United Kingdom',
    'University of Oslo': 'Norway',
    'University of Oxford': 'United Kingdom',
    'University of Oxford Royal Society': 'United Kingdom',
    'University of Pennsylvania': 'USA',
    'University of Rochester': 'USA',
    'University of Southern California': 'USA',
    'University of Strasbourg': 'France',
    'University of Sussex': 'United Kingdom',
    'University of Texas': 'USA',
    'University of Texas Medical School at Houston': 'USA',
    'University of Texas Southwestern Medical Center at Dallas': 'USA',
    'University of Tokyo': 'Japan',
    'University of Toronto': 'Canada',
    'University of Tsukuba': 'Japan',
    'University of Utah': 'USA',
    'University of Vienna': 'Austria',
    'University of Washington': 'USA',
    'University of Waterloo': 'Canada',
    'University of Wisconsin': 'USA',
    'University of Zurich': 'Switzerland',
    'University of Zurich Institute of Experimental Immunology': 'Switzerland',
    'Uppsala University': 'Sweden',
    'Utrecht University': 'the Netherlands',
    'Vanderbilt University': 'USA',
    'Vanderbilt University School of Medicine': 'USA',
    'Veterans Administration Hospital': 'USA',
    'Victoria University': 'United Kingdom',
    'Vienna University': 'Austria',
    'Virginia Commonwealth University': 'USA',
    'Walter and Eliza Hall Institute for Medical Research': 'Australia',
    'Washington University': 'USA',
    'Weizmann Institute of Science': 'Israel',
    'Wellcome Research Laboratories': 'USA',
    'Western Reserve University': 'USA',
    'World Foundation for AIDS Research and Prevention': 'France',
    'Wurzburg University': 'Germany',
    'Yale University': 'USA',
    'Yale University School of Medicine': 'USA',
    'Zoological Institute at the University of Munich': 'Germany'
};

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

    // Handle organizationName â†’ organizationCountry mapping
    if (inputElement.id === 'organizationName') {
        const orgCountryInput = document.getElementById('organizationCountry');
        const orgCountryList = document.getElementById('organizationCountryList'); // ensure this dropdown exists
        const mappedCountry = orgCountryMap[value];

        // Case 1: Organization found in mapping â†’ autofill but editable
        if (mappedCountry && mappedCountry !== 'Others') {
            orgCountryInput.value = mappedCountry;
            orgCountryInput.removeAttribute('readonly');
            if (orgCountryList) orgCountryList.style.display = 'block'; // keep editable
        }
        // Case 2: User selected "Others" â†’ empty input & allow selection from dropdown
        else if (value === 'Others') {
            orgCountryInput.value = '';
            orgCountryInput.removeAttribute('readonly');
            orgCountryInput.placeholder = 'Select or type country';
            if (orgCountryList) orgCountryList.style.display = 'block'; // open dropdown
        }
        // Case 3: No mapping â†’ keep empty & editable
        else {
            orgCountryInput.value = '';
            orgCountryInput.removeAttribute('readonly');
        }
    }
}

// Initialize dropdown functionality
document.addEventListener('DOMContentLoaded', function() {
    const bornCountryInput = document.getElementById('bornCountry');
    const bornCountryList = document.getElementById('bornCountryList');
    
    const organizationNameInput = document.getElementById('organizationName');
    const organizationNameList = document.getElementById('organizationNameList');
    
    // Born Country dropdown
    bornCountryInput.addEventListener('input', function() {
        showDropdown(this, bornCountries, bornCountryList);
    });
    
    bornCountryInput.addEventListener('focus', function() {
        if (this.value.length > 0) {
            showDropdown(this, bornCountries, bornCountryList);
        }
    });
    
    bornCountryInput.addEventListener('blur', function() {
        setTimeout(() => {
            validateInput(this, [...bornCountries, 'Others'], 'bornCountryError');
        }, 200);
    });
    
    // Organization Name dropdown
    organizationNameInput.addEventListener('input', function() {
        showDropdown(this, organizations, organizationNameList);
    });
    
    organizationNameInput.addEventListener('focus', function() {
        if (this.value.length > 0) {
            showDropdown(this, organizations, organizationNameList);
        }
    });
    
    organizationNameInput.addEventListener('blur', function() {
        setTimeout(() => {
            validateInput(this, [...organizations, 'Others'], 'organizationNameError');
        }, 200);
    });
    
    // Hide dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.form-group')) {
            bornCountryList.style.display = 'none';
            organizationNameList.style.display = 'none';
        }
    });
    
    // Form validation
    document.getElementById('ageForm').addEventListener('submit', function(e) {
        const birthYear = parseInt(document.getElementById('birth_year').value);
        const awardYear = parseInt(document.getElementById('award_year').value);
        
        if (birthYear && awardYear && awardYear <= birthYear + 18) {
            alert('Award year should be at least when you turn 18 years old.');
            e.preventDefault();
            return false;
        }
        
        const currentYear = new Date().getFullYear();
        const currentAge = currentYear - birthYear;
        
        if (currentAge < 18) {
            alert('You must be at least 18 years old.');
            e.preventDefault();
            return false;
        }
        
        // Final validation before submit
        const bornCountry = bornCountryInput.value;
        const orgName = organizationNameInput.value;
        
        if (bornCountry && !bornCountries.includes(bornCountry) && bornCountry !== 'Others') {
            bornCountryInput.value = 'Others';
        }
        
        if (orgName && !organizations.includes(orgName) && orgName !== 'Others') {
            organizationNameInput.value = 'Others';
            document.getElementById('organizationCountry').value = 'Others';
        }
    });
});