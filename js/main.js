/**
 * Main JavaScript for Portfolio Website
 * Handles UI interactions, navigation, filtering, and form submission
 */

// ============================================
// PROFILE IMAGE LOADER
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const profileImage = document.getElementById('profileImage');

    if (profileImage) {
        const testImg = new Image();
        testImg.onload = () => {
            profileImage.src = './assets/profile.jpg';
        };
        testImg.onerror = () => {
            console.warn('Profile image not found at ./assets/profile.jpg. Using placeholder.');
            profileImage.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"%3E%3Crect fill="%23e0e0e0" width="300" height="300"/%3E%3Ccircle cx="150" cy="100" r="40" fill="%23999"/%3E%3Cellipse cx="150" cy="200" rx="60" ry="50" fill="%23999"/%3E%3Ctext x="50%25" y="270" text-anchor="middle" fill="%23666" font-size="14"%3EProfile Photo%3C/text%3E%3C/svg%3E';
            profileImage.alt = 'Profile Photo Placeholder';
        };
        testImg.src = './assets/profile.jpg';
    }
});

// ============================================
// NAVIGATION & HAMBURGER MENU
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', String(navMenu.classList.contains('active')));
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
});

// ============================================
// TRAINING CAROUSEL
// ============================================
let currentSlide = 0;
const slides = document.querySelectorAll('.training-slide');
const indicators = document.querySelectorAll('.carousel-indicators .indicator');
const carousel = document.querySelector('.training-carousel');

// FIX 2: Added null check for carousel before accessing its style
function showSlide(index) {
    if (slides.length === 0 || !carousel) return;

    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    carousel.style.transform = `translateX(${currentSlide * -100}%)`;

    indicators.forEach((indicator, idx) => {
        indicator.classList.toggle('active', idx === currentSlide);
    });
}

const prevBtn = document.querySelector('.carousel-btn-prev');
const nextBtn = document.querySelector('.carousel-btn-next');

if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));

indicators.forEach(indicator => {
    indicator.addEventListener('click', (e) => {
        showSlide(parseInt(e.target.getAttribute('data-slide')));
    });
});

// ============================================
// PUBLICATION DATA
// To add a new paper: copy any block below and update the fields.
// Set authorship to 'first-author', 'co-author', or 'gbd'.
// ============================================
const publicationData = [
    {
        "title": "Prevalence, determinants, and help-seeking behavior for major depressive disorder symptoms in the Lesotho population: A multilevel analysis from the Lesotho Demographic and Health Survey 2023–24",
        "authors": "<strong>Noor STA</strong>, Yeasar S, Siddique S, Das O, Tanvir SU, & Islam RB",
        "authorship": "first-author",
        "journal": "Social Psychiatry and Psychiatric Epidemiology",
        "year": 2026,
        "doi": "10.1007/s00127-026-03057-9",
        "url": "https://doi.org/10.1007/s00127-026-03057-9",
        "addedAt": "2026-04-28T06:38:35Z"
    },
    {
        "title": "Factors associated with early initiation of antenatal care in Bangladesh: a survival analysis using Bangladesh Demographic and Health Survey 2022",
        "authors": "Islam MS, <strong>Noor STA</strong>, Asha RA, Islam RB, & Rahman F",
        "authorship": "first-author",
        "journal": "BMJ Open",
        "year": 2026,
        "doi": "10.1136/bmjopen-2025-104709",
        "url": "https://bmjopen.bmj.com/content/16/1/e104709",
        "addedAt": "2026-01-15T03:22:54Z"
    },
    {
        "title": "Pregnancy loss in rural Bangladesh: An analysis of rates, proportions, timing, and determinants based on data from a Health and Demographic Surveillance System",
        "authors": "Raza S, Banik R, <strong>Noor STA</strong>, Rahman QS, Zahan FN, Siddique MAB, Hasan MM, Majid T, Jahan E, Sayeed A, Hossain L, Ether ST, Rahman A, Huq N, El Arifeen S, Ahmed A, & Rahman AE",
        "authorship": "co-author",
        "journal": "Journal of Global Health",
        "year": 2026,
        "doi": "10.7189/jogh.16.04101",
        "url": "https://doi.org/10.7189/jogh.16.04101",
        "addedAt": "2026-04-28T06:38:35Z"
    },
    {
        "title": "Trends, patterns, determinants and socio-economic inequality of high-risk fertility behavior (HRFB) among Bangladeshi women: Evidence from Bangladesh Demographic and Health Surveys",
        "authors": "Raisha Binte Islam, Ahmed Jubayer, Syed Toukir Ahmed Noor",
        "authorship": "co-author",
        "journal": "PLOS One",
        "year": 2026,
        "doi": "10.1371/journal.pone.0356299",
        "url": "https://doi.org/10.1371/journal.pone.0356299",
        "addedAt": "2026-11-03T08:15:00Z"
    },
    {
        "title": "Prevalence and determinants of premature or early menopause: a pooled analysis of 716 648 women from 44 low- and middle-income countries",
        "authors": "Raisha Binte Islam, Syed Toukir Ahmed Noor, Somaya Mostarin, Sourav Roy, Lubna Hossain, Anisuddin Ahmed, Abu Sayeed",
        "authorship": "co-author",
        "journal": "BMJ Global Health",
        "year": 2026,
        "doi": "10.1136/bmjgh-2026-023742",
        "url": "https://doi.org/10.1136/bmjgh-2026-023742",
        "addedAt": "2026-11-03T08:15:00Z"
    },
    {
        "title": "Prevalence and determinants of child malnutrition in Bangladesh: a comparative analysis of multilevel modeling",
        "authors": "Afroza Jannat Suchana, Syed Toukir Ahmed Noor, Md. Rafil Tazir Shah, Ahmad Kabir, Mohammad Romel Bhuia",
        "authorship": "co-author",
        "journal": "BMC Pediatrics",
        "year": 2026,
        "doi": "10.1186/s12887-026-06526-x",
        "url": "https://doi.org/10.1186/s12887-026-06526-x",
        "addedAt": "2026-11-03T08:15:00Z"
    },
    {
        "title": "Sex‐Specific Determinants of Noncommunicable Diseases Among Respondents From Wealthier Households in Bangladesh",
        "authors": "Sourav Roy, Raisha Binte Islam, Syed Toukir Ahmed Noor, Shuvongkar Sarkar, Md. Ismail Hossain",
        "authorship": "co-author",
        "journal": "Public Health Challenges",
        "year": 2026,
        "doi": "10.1002/puh2.70461",
        "url": "https://doi.org/10.1002/puh2.70461",
        "addedAt": "2026-11-14T06:46:10Z"
    },
    {
        "title": "Who is left behind and where: Spatial inequalities in healthcare access among women in Bangladesh",
        "authors": "Syed Toukir Ahmed Noor, Raisha Binte Islam, Md. Shihab Mostafa, Shorful Alam, Abdullah Al Islam",
        "authorship": "first-author",
        "journal": "BMC Public Health",
        "year": 2026,
        "doi": "10.1186/s12889-026-30438-1",
        "url": "https://doi.org/10.1186/s12889-026-30438-1",
        "addedAt": "2026-11-23T07:54:52Z"
    },
    {
        "title": "Machine learning-based prediction of maternal continuum of care completion: Evidence from Bangladesh Demographic and Health Survey 2022",
        "authors": "<strong>Noor STA</strong>, Islam RB, Yeasar S, & Siddique S",
        "authorship": "first-author",
        "journal": "Array",
        "year": 2025,
        "doi": "10.1016/j.array.2025.100666",
        "url": "https://doi.org/10.1016/j.array.2025.100666",
        "addedAt": "2026-01-15T03:22:54Z"
    },
    {
        "title": "Prevalence, Determinants and Wealth-Related Inequality of Anxiety and Depression Symptoms Among Reproductive-Aged Women (15-49 Years) in Nepal: An Analysis of Nationally Representative Nepal Demographic and Health Survey Data 2022",
        "authors": "<strong>Noor STA</strong>, Yeasar S, Siddique S, Banik R, & Raza S",
        "authorship": "first-author",
        "journal": "Depression and Anxiety",
        "year": 2025,
        "doi": "10.1155/da/9942669",
        "url": "https://doi.org/10.1155/da/9942669",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "Determinants of Multimorbidity in a Low-resource Setting: A Population-based Cross-sectional Study in Bangladesh",
        "authors": "<strong>Noor STA</strong>, Kawsar LA, & Bhuia MR",
        "authorship": "first-author",
        "journal": "Global Health, Epidemiology and Genomics",
        "year": 2025,
        "doi": "10.1155/ghe3/2909466",
        "url": "https://doi.org/10.1155/ghe3/2909466",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "The association of cyberbullying with major depressive disorders among Bangladeshi female adolescents: findings from the Bangladesh adolescent health and wellbeing survey 2019-20",
        "authors": "<strong>Noor STA</strong>, Islam MF, Hossain MS, Islam RB, Banik R, Shiblee SI, Nasrullah SM, & Raza S",
        "authorship": "first-author",
        "journal": "BMC Psychiatry",
        "year": 2025,
        "doi": "10.1186/s12888-025-07234-z",
        "url": "https://doi.org/10.1186/s12888-025-07234-z",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "Exploring mental health disparities in Mozambique: Depression and anxiety symptoms among reproductive-aged women using data from Mozambique Demographic and Health Survey 2022-23",
        "authors": "<strong>Noor STA</strong>, Siddique S, Das O, Yeasar S, & Islam RB",
        "authorship": "first-author",
        "journal": "Global Epidemiology",
        "year": 2025,
        "doi": "10.1016/j.gloepi.2025.100223",
        "url": "https://doi.org/10.1016/j.gloepi.2025.100223",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "Exploring Factors Influencing Wealth-Related Disparities in Institutional Delivery: A Decomposition Analysis Using Bangladesh Multiple Indicator Cluster Survey (MICS) 2019",
        "authors": "<strong>Noor STA</strong>, Shil P, Talukdar A, Aktar S, & Uddin MJ",
        "authorship": "first-author",
        "journal": "Public Health Challenges",
        "year": 2025,
        "doi": "10.1002/puh2.70066",
        "url": "https://doi.org/10.1002/puh2.70066",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Assessing changes in the availability and readiness of health facilities to provide modern family planning services in Bangladesh: Insights from Bangladesh Health Facility Surveys, 2014 and 2017",
        "authors": "Banik R, <strong>Noor STA</strong>, Siddique AB, Mayen MSA, Saha A, Ashiquzzaman, Hossain L, Sayeed A, Saha N, Al-Zubayer MA, Kader ML, Akter E, Siddique MAB, Ahmed A, & Raza S",
        "authorship": "co-author",
        "journal": "PLoS One",
        "year": 2025,
        "doi": "10.1371/journal.pone.0334520",
        "url": "https://doi.org/10.1371/journal.pone.0334520",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Assessing health systems' capacities to provide post-abortion care: insights from seven low- and middle-income countries",
        "authors": "Raza S, Banik R, <strong>Noor STA</strong>, Jahan E, Sayeed A, Huq N, El Arifeen S, Ahmed A, & Rahman AE",
        "authorship": "co-author",
        "journal": "Journal of Global Health",
        "year": 2025,
        "doi": "10.7189/jogh.15.04020",
        "url": "https://doi.org/10.7189/jogh.15.04020",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "The proper application of logistic regression model in complex survey data: a systematic review",
        "authors": "Dey D, Haque MS, Islam MM, Aishi UI, Shammy SS, Mayen MSA, <strong>Noor STA</strong>, & Uddin MJ",
        "authorship": "co-author",
        "journal": "BMC Medical Research Methodology",
        "year": 2025,
        "doi": "10.1186/s12874-024-02454-5",
        "url": "https://doi.org/10.1186/s12874-024-02454-5",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "Anxiety and depression among reproductive-aged women in Bangladesh: burden, determinants, and care-seeking practices based on a nationally representative demographic and health survey",
        "authors": "Raza S, Banik R, <strong>Noor STA</strong>, Sayeed A, Saha A, Jahan E, Ashiquzzaman, Siddique MAB, Ahmed A, & Rahman AE",
        "authorship": "co-author",
        "journal": "Archives of Women's Mental Health",
        "year": 2025,
        "doi": "10.1007/s00737-025-01564-3",
        "url": "https://doi.org/10.1007/s00737-025-01564-3",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "Validation of modified COVID-19 Phobia Scale (MC19P-SE) to examine the relationships between corona anxiety and COVID-19 symptoms: A case-control study",
        "authors": "Kawsar LA, <strong>Noor STA</strong>, Islam MA, & Bhuia MR",
        "authorship": "co-author",
        "journal": "Journal of Mood & Anxiety Disorders",
        "year": 2025,
        "doi": "10.1016/j.xjmad.2025.100108",
        "url": "https://doi.org/10.1016/j.xjmad.2025.100108",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "Global, regional, and national prevalence of child and adolescent overweight and obesity, 1990-2021, with forecasts to 2050: a forecasting study for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Adolescent BMI Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2025,
        "doi": "10.1016/S0140-6736(25)00397-6",
        "url": "https://doi.org/10.1016/S0140-6736(25)00397-6",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional, and national prevalence of adult overweight and obesity, 1990-2021, with forecasts to 2050: a forecasting study for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Adult BMI Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2025,
        "doi": "10.1016/S0140-6736(25)00355-1",
        "url": "https://doi.org/10.1016/S0140-6736(25)00355-1",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "The global, regional, and national burden of cancer, 1990-2023, with forecasts to 2050: a systematic analysis for the Global Burden of Disease Study 2023",
        "authors": "GBD 2023 Cancer Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2025,
        "doi": "10.1016/S0140-6736(25)01635-6",
        "url": "https://doi.org/10.1016/S0140-6736(25)01635-6",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional, and national trends in routine childhood vaccination coverage from 1980 to 2023 with forecasts to 2030: a systematic analysis for the Global Burden of Disease Study 2023",
        "authors": "GBD 2023 Vaccine Coverage Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2025,
        "doi": "10.1016/S0140-6736(25)01037-2",
        "url": "https://doi.org/10.1016/S0140-6736(25)01037-2",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global burden of vision impairment due to age-related macular degeneration, 1990-2021, with forecasts to 2050: a systematic analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Global AMD Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet Global Health",
        "year": 2025,
        "doi": "10.1016/S2214-109X(25)00143-3",
        "url": "https://doi.org/10.1016/S2214-109X(25)00143-3",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional, and national sepsis incidence and mortality, 1990-2021: a systematic analysis",
        "authors": "GBD 2021 Global Sepsis Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet Global Health",
        "year": 2025,
        "doi": "10.1016/S2214-109X(25)00356-0",
        "url": "https://doi.org/10.1016/S2214-109X(25)00356-0",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global burden of 292 causes of death in 204 countries and territories and 660 subnational locations, 1990-2023: a systematic analysis for the Global Burden of Disease Study 2023",
        "authors": "GBD 2023 Causes of Death Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2025,
        "doi": "10.1016/S0140-6736(25)01917-8",
        "url": "https://doi.org/10.1016/S0140-6736(25)01917-8",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global age-sex-specific all-cause mortality and life expectancy estimates for 204 countries and territories and 660 subnational locations, 1950-2023: a demographic analysis for the Global Burden of Disease Study 2023",
        "authors": "GBD 2023 Demographics Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2025,
        "doi": "10.1016/S0140-6736(25)01330-3",
        "url": "https://doi.org/10.1016/S0140-6736(25)01330-3",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Burden of 375 diseases and injuries, risk-attributable burden of 88 risk factors, and healthy life expectancy in 204 countries and territories, including 660 subnational locations, 1990-2023: a systematic analysis for the Global Burden of Disease Study 2023",
        "authors": "GBD 2023 Disease and Injury and Risk Factor Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2025,
        "doi": "10.1016/S0140-6736(25)01637-X",
        "url": "https://doi.org/10.1016/S0140-6736(25)01637-X",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Asthma and Atopic Dermatitis in Asia, 1990-2021: The Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Asia Allergic Disorders Collaborators",
        "authorship": "gbd",
        "journal": "Clinical & Experimental Allergy",
        "year": 2025,
        "doi": "10.1111/cea.70024",
        "url": "https://doi.org/10.1111/cea.70024",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional and national burden of dietary iron deficiency from 1990 to 2021: a Global Burden of Disease study",
        "authors": "Lee S, Son Y, Hwang J, Kim MS; GBD 2021 Dietary Iron Deficiency Collaborators; Il Shin J, Yon DK, & Kassebaum NJ",
        "authorship": "gbd",
        "journal": "Nature Medicine",
        "year": 2025,
        "doi": "10.1038/s41591-025-03624-8",
        "url": "https://doi.org/10.1038/s41591-025-03624-8",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional, and national burden of asthma and atopic dermatitis, 1990-2021, and projections to 2050: a systematic analysis of the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Asthma and Allergic Diseases Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet Respiratory Medicine",
        "year": 2025,
        "doi": "10.1016/S2213-2600(25)00003-7",
        "url": "https://doi.org/10.1016/S2213-2600(25)00003-7",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional, and national burden of household air pollution, 1990-2021: a systematic analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 HAP Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2025,
        "doi": "10.1016/S0140-6736(24)02840-X",
        "url": "https://doi.org/10.1016/S0140-6736(24)02840-X",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Changing life expectancy in European countries 1990-2021: a subanalysis of causes and risk factors from the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Europe Life Expectancy Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet Public Health",
        "year": 2025,
        "doi": "10.1016/S2468-2667(25)00009-X",
        "url": "https://doi.org/10.1016/S2468-2667(25)00009-X",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional, and national age-sex-specific burden of diarrhoeal diseases, their risk factors, and aetiologies, 1990-2021, for 204 countries and territories: a systematic analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Diarrhoeal Diseases Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet Infectious Diseases",
        "year": 2025,
        "doi": "10.1016/S1473-3099(24)00691-1",
        "url": "https://doi.org/10.1016/S1473-3099(24)00691-1",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Burden of disease scenarios by state in the USA, 2022-50: a forecasting analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 US Burden of Disease and Forecasting Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2024,
        "doi": "10.1016/S0140-6736(24)02246-3",
        "url": "https://doi.org/10.1016/S0140-6736(24)02246-3",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "The burden of diseases, injuries, and risk factors by state in the USA, 1990-2021: a systematic analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 US Burden of Disease Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2024,
        "doi": "10.1016/S0140-6736(24)01446-6",
        "url": "https://doi.org/10.1016/S0140-6736(24)01446-6",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional, and national burden of HIV/AIDS, 1990-2021, and forecasts to 2050, for 204 countries and territories: the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 HIV Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet HIV",
        "year": 2024,
        "doi": "10.1016/S2352-3018(24)00212-1",
        "url": "https://doi.org/10.1016/S2352-3018(24)00212-1",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "National-level and state-level prevalence of overweight and obesity among children, adolescents, and adults in the USA, 1990-2021, and forecasts up to 2050",
        "authors": "GBD 2021 US Obesity Forecasting Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2024,
        "doi": "10.1016/S0140-6736(24)01548-4",
        "url": "https://doi.org/10.1016/S0140-6736(24)01548-4",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Forecasting the effects of smoking prevalence scenarios on years of life lost and life expectancy from 2022 to 2050: a systematic analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Tobacco Forecasting Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet Public Health",
        "year": 2024,
        "doi": "10.1016/S2468-2667(24)00166-X",
        "url": "https://doi.org/10.1016/S2468-2667(24)00166-X",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Global, regional, and national burden of stroke and its risk factors, 1990-2021: a systematic analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Stroke Risk Factor Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet Neurology",
        "year": 2024,
        "doi": "10.1016/S1474-4422(24)00369-7",
        "url": "https://doi.org/10.1016/S1474-4422(24)00369-7",
        "addedAt": "2025-11-26T16:57:55Z"
    },
    {
        "title": "Burden of disease scenarios for 204 countries and territories, 2022-2050: a forecasting analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Forecasting Collaborators",
        "authorship": "gbd",
        "journal": "The Lancet",
        "year": 2024,
        "doi": "10.1016/S0140-6736(24)00685-8",
        "url": "https://doi.org/10.1016/S0140-6736(24)00685-8",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "Association between Global Monkeypox Cases and Meteorological Factors",
        "authors": "Islam MA, Sangkham S, Tiwari A, Vadiati M, Hasan MN, <strong>Noor STA</strong>, Mumin J, Bhattacharya P, & Sherchan SP",
        "authorship": "co-author",
        "journal": "International Journal of Environmental Research and Public Health",
        "year": 2022,
        "doi": "10.3390/ijerph192315638",
        "url": "https://doi.org/10.3390/ijerph192315638",
        "addedAt": "2025-11-23T20:04:10Z"
    },
    {
        "title": "An Estimation of Five-decade Long Monkeypox Case Fatality Rate: Systematic Review and Meta-analysis",
        "authors": "Islam MA, Ahammed T, <strong>Noor STA</strong>, Hasan MN, Hoque MN, Tiwari A, Harapan H, Dhama K, Islam T, & Bhattacharya P",
        "authorship": "co-author",
        "journal": "Journal of Pure and Applied Microbiology",
        "year": 2022,
        "doi": "10.22207/JPAM.16.SPL1.16",
        "url": "https://doi.org/10.22207/JPAM.16.SPL1.16",
        "addedAt": "2025-11-26T16:57:55Z"
    }
];

let currentFilter = 'all';
const citationSnapshot = {"date":"2026-12-23","counts":{"10.1002/puh2.70066":4,"10.1371/journal.pone.0334520":0,"10.1136/bmjopen-2025-104709":2,"10.1186/s12888-025-07234-z":3,"10.1186/s12887-026-06526-x":4,"10.7189/jogh.16.04101":0,"10.1155/da/9942669":17,"10.1007/s00127-026-03057-9":0,"10.1016/j.array.2025.100666":0,"10.1016/j.gloepi.2025.100223":5,"10.1371/journal.pone.0356299":0,"10.1186/s12889-026-30438-1":0,"10.1136/bmjgh-2026-023742":3,"10.1155/ghe3/2909466":2,"10.1002/puh2.70461":0,"10.1016/s0140-6736(25)00355-1":1365,"10.1016/s0140-6736(25)01917-8":798,"10.1016/s0140-6736(25)01635-6":562,"10.1016/j.xjmad.2025.100108":1,"10.1016/s0140-6736(25)01330-3":269,"10.1016/s0140-6736(25)01037-2":165,"10.1016/s0140-6736(25)00397-6":560,"10.1016/s0140-6736(25)01637-x":1278,"10.1038/s41591-025-03624-8":66,"10.1186/s12874-024-02454-5":152,"10.1111/cea.70024":8,"10.1007/s00737-025-01564-3":33,"10.1016/s2214-109x(25)00356-0":321,"10.7189/jogh.15.04020":9,"10.1016/s2214-109x(25)00143-3":86,"10.3390/ijerph192315638":34,"10.1016/s1473-3099(24)00691-1":274,"10.1016/s2468-2667(25)00009-x":77,"10.1016/s0140-6736(24)00685-8":1142,"10.1016/s0140-6736(24)02246-3":60,"10.1016/s2352-3018(24)00212-1":216,"10.22207/jpam.16.spl1.16":18,"10.1016/s0140-6736(24)02840-x":146,"10.1016/s2468-2667(24)00166-x":159,"10.1016/s0140-6736(24)01446-6":158,"10.1016/s2213-2600(25)00003-7":300,"10.1016/s0140-6736(24)01548-4":367,"10.1016/s1474-4422(24)00369-7":2182}};

const correspondingDois = ["10.1007/s00127-026-03057-9","10.1136/bmjopen-2025-104709","10.1371/journal.pone.0356299","10.1136/bmjgh-2026-023742","10.1186/s12889-026-30438-1","10.1016/j.array.2025.100666","10.1155/da/9942669","10.1186/s12888-025-07234-z","10.1016/j.gloepi.2025.100223"];
const isCorresponding = p => correspondingDois.includes(p.doi?.trim().toLowerCase());
function setupPublicationDashboard() {
    const controls = document.querySelector('.publications-controls');
    const buttons = controls.querySelector('.filter-buttons').cloneNode(true);
    buttons.className = 'publication-metrics';
    controls.querySelector('.filter-buttons').style.flexBasis = '100%';
    controls.before(buttons);
    const totals = new Map();
    for (const paper of publicationData) {
        totals.set(paper.authorship, (totals.get(paper.authorship) || 0) + 1);
    }
    const labels = {all: 'Total publications', 'first-author': '1st author', 'co-author': 'Co-author', gbd: 'GBD collaboration'};
    for (const button of buttons.querySelectorAll('.filter-btn')) {
        const category = button.dataset.filter;
        const number = category === 'all' ? publicationData.length : totals.get(category) || 0;
        button.innerHTML = '<strong>' + number + '</strong>' + labels[category];
        button.setAttribute('aria-pressed', String(category === 'all'));
    }
    const ids = new Set(publicationData.map(p => p.doi?.trim().toLowerCase()).filter(Boolean));
    const values = [...ids].map(id => citationSnapshot.counts[id]).filter(Number.isFinite);
    const total = values.reduce((sum, value) => sum + value, 0);
    const citations = document.createElement('button');
    citations.type = 'button';
    citations.className = 'citation-sort';
    citations.setAttribute('aria-pressed', 'false');
    citations.title = 'Toggle most cited first';
    citations.innerHTML = '<strong>' + (values.length ? total.toLocaleString('en-US') : '—') + '</strong>Crossref citations';
    buttons.append(citations);
    const ranked = [...values].sort((a,b)=>b-a);
    const h = ranked.filter((n,i)=>n>=i+1).length;
    for (const [label,value] of [['h-index',h],['i10-index',ranked.filter(n=>n>=10).length]]) {
        const stat=document.createElement('div');
        stat.className='index-stat';
        stat.innerHTML='<strong>'+(ranked.length?value:'—')+'</strong>'+label;
        buttons.append(stat);
    }
    const corresponding=document.createElement('button');
    corresponding.type='button';
    corresponding.className='filter-btn';
    corresponding.dataset.filter='corresponding';
    corresponding.innerHTML='<strong>'+publicationData.filter(isCorresponding).length+'</strong>Corresponding author';
    buttons.append(corresponding);
    const note = document.createElement('p');
    note.className = 'metrics-note';
    note.textContent = 'Crossref covers ' + values.length + ' of ' + publicationData.length + ' records · Updated ' + citationSnapshot.date + '. Select citations to sort. Both indices use Crossref counts for listed DOIs. Corresponding authorship includes confirmed OpenAlex records and may be incomplete.';
    buttons.after(note);
    const status = document.createElement('p');
    status.id = 'publication-status';
    status.setAttribute('role', 'status');
    controls.after(status);
    citations.addEventListener('click', () => {
        citations.setAttribute('aria-pressed', String(citations.getAttribute('aria-pressed') !== 'true'));
        filterPublications();
    });
}
setupPublicationDashboard();


// ============================================
// ANIMATION OBSERVER SETUP
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to   { opacity: 1; transform: translateY(0); }
    }
    .publication-item,
    .award-card,
    .skill-category,
    .interest-card {
        opacity: 0;
    }
`;
document.head.appendChild(animationStyle);

// ============================================
// PUBLICATION FILTERING & SEARCH
// ============================================
const searchInput = document.getElementById('publicationSearch');
const filterButtons = document.querySelectorAll('.filter-btn');
const publicationsList = document.getElementById('publicationsList');

function filterPublications() {
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

    const filtered = publicationData.filter(pub => {
        const matchesSearch =
            pub.title.toLowerCase().includes(searchTerm) ||
            pub.journal.toLowerCase().includes(searchTerm) ||
            pub.authors.replace(/<[^>]*>/g, '').toLowerCase().includes(searchTerm) ||
            pub.doi?.toLowerCase().includes(searchTerm);
        const matchesFilter = currentFilter === 'all' || pub.authorship === currentFilter || (currentFilter === 'corresponding' && isCorresponding(pub));
        return matchesSearch && matchesFilter;
    });

    const sorted = document.querySelector('.citation-sort').getAttribute('aria-pressed') === 'true';
    filtered.sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || ''));
    if (sorted) {
        const count = pub => citationSnapshot.counts[pub.doi?.trim().toLowerCase()] ?? -1;
        filtered.sort((a, b) => count(b) - count(a));
    }
    filterButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === currentFilter)));
    document.getElementById('publication-status').textContent = filtered.length + ' results' + (sorted ? ' · Most cited first (Crossref)' : ' · Recently added first');
    displayFilteredPublications(filtered);
}

function displayFilteredPublications(filtered) {
    const toggle=document.getElementById('showPapers');
    if(toggle){
        toggle.hidden=filtered.length<=5;
        let expanded=false;
        function display(){
            toggle.setAttribute('aria-expanded',String(expanded));
            toggle.textContent=expanded?'Show fewer publications':'Show all '+filtered.length+' publications';
            publicationsList.innerHTML=(expanded?filtered:filtered.slice(0,5)).map(pub=>createPublicationHTML(pub)).join('');
            attachPublicationAnimations();
            refreshDimensionsBadges();
        }
        toggle.onclick=()=>{
            expanded=!expanded;display();
            if(!expanded) document.getElementById('publications').scrollIntoView();
        };
        if(filtered.length){display();return}
    }
    if (!publicationsList) return;

    if (filtered.length === 0) {
        publicationsList.innerHTML = '<p style="text-align:center;padding:2rem;color:var(--text-light);grid-column:1/-1;">No publications match your search criteria.</p>';
        return;
    }

    publicationsList.innerHTML = filtered.map(pub => createPublicationHTML(pub)).join('');
    attachPublicationAnimations();
    refreshDimensionsBadges();
}

// Called after cards render and when the asynchronous Dimensions loader finishes.
function refreshDimensionsBadges() {
    if (typeof window.__dimensions_embed?.addBadges === 'function') {
        window.__dimensions_embed.addBadges();
    }
}

function attachPublicationAnimations() {
    if (!publicationsList) return;
    publicationsList.querySelectorAll('.publication-item').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.05}s`;
        observer.observe(el);
    });
}

function createPublicationHTML(pub) {
    const badgeMap = {
        'first-author': { label: '1st Author',      cls: 'first-author' },
        'co-author':    { label: 'Co-author',        cls: 'co-author'    },
        'gbd':          { label: 'GBD Collaborator', cls: 'gbd'          }
    };
    const badge = badgeMap[pub.authorship] || { label: pub.authorship, cls: 'co-author' };

    return `
        <div class="publication-item" data-authorship="${pub.authorship}">
            <div class="publication-header">
                <h3>${pub.title}</h3>
                <span class="pub-year">${pub.year}</span>
            </div>
            <p class="pub-authors">${pub.authors}</p>
            <p class="pub-journal"><strong>${pub.journal}</strong></p>
            ${pub.doi ? '<p class="pub-doi">DOI: ' + pub.doi + '</p>' : ''}
            ${document.querySelector('.citation-sort').getAttribute('aria-pressed') === 'true' ? '<p>Crossref citations · ' + (citationSnapshot.counts[pub.doi?.trim().toLowerCase()] ?? 'Unavailable') + '</p>' : ''}
            ${pub.doi ? `
            <div class="pub-citations" style="display: flex; justify-content: flex-end; margin: 0.75rem 0;">
                <span class="__dimensions_badge_embed__"
                      data-doi="${String(pub.doi).replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}"
                      data-style="small_circle"
                      data-hide-zero-citations="false"></span>
            </div>` : ''}
            <div class="pub-footer">
                <span class="pub-badge ${badge.cls}">${badge.label}</span>
                <a href="${pub.url}" target="_blank" class="pub-link">View Paper</a>
            </div>
        </div>`;
}

// Search listeners
if (searchInput) {
    searchInput.addEventListener('input', filterPublications);
    searchInput.addEventListener('change', filterPublications);
}

// Filter button listeners
filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        currentFilter = e.currentTarget.dataset.filter;
        filterButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === currentFilter));
        filterPublications();
    });
});

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.setAttribute('aria-label', 'Back to top');
scrollToTopBtn.className = 'scroll-to-top-btn';

scrollToTopBtn.style.cssText = `
    position: fixed; bottom: 20px; right: 20px;
    padding: 10px 15px; background-color: #3b82f6; color: white;
    border: none; border-radius: 50%; cursor: pointer; display: none;
    font-size: 18px; font-weight: bold; z-index: 999;
    transition: all 0.3s ease; width: 50px; height: 50px;
`;
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
        scrollToTopBtn.style.alignItems = 'center';
        scrollToTopBtn.style.justifyContent = 'center';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// ANALYTICS & TRACKING
// ============================================
function trackPageView() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', { page_path: window.location.pathname });
    }
}

function trackLinkClick(url) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', { event_category: 'outbound', event_label: url });
    }
}

document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener('click', () => trackLinkClick(link.href));
});

// ============================================
// INITIALIZATION
// ============================================
// FIX 3: Single DOMContentLoaded — removed duplicate filterPublications() call
document.addEventListener('DOMContentLoaded', () => {
    if (publicationsList) filterPublications();

    document.querySelectorAll('.award-card, .skill-category, .interest-card').forEach(el => {
        observer.observe(el);
    });
});

// ============================================
// CV DOWNLOAD TRACKING
// ============================================
const cvDownloadBtn = document.querySelector('a[download="cv.pdf"]');
if (cvDownloadBtn) {
    cvDownloadBtn.addEventListener('click', () => trackLinkClick('cv-download'));
}




// ============================================
// LAST UPDATED DATE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('lastUpdated');
    if (el) {
        const d = new Date(document.lastModified);
        el.textContent = d.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
    }
});
