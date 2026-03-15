$(document).ready(function () {
    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    const profileData = JSON.parse(localStorage.getItem('profileData')) || {};
    const selectedLanguage = userData.language || 'Spanish';
    const languageToFlag = {
        'Spanish': '🇪🇸', 
        'Japanese': '🇯🇵',
        'English': '🇬🇧',
        'French': '🇫🇷',
        'German': '🇩🇪',
        'Italian': '🇮🇹',
        'Hindi': '🇮🇳',
        'Nepali': '🇳🇵',
        'Chinese': '🇨🇳',
        'Arabic': '🇸🇦',
        'Russian': '🇷🇺',
        'Portuguese': '🇵🇹',
        'Korean': '🇰🇷',
        'Dutch': '🇳🇱',
        'Swedish': '🇸🇪',
        'Turkish': '🇹🇷',
        'Greek': '🇬🇷',
        'Polish': '🇵🇱',
        'Thai': '🇹🇭',
        'Vietnamese': '🇻🇳',
        'Bengali': '🇧🇩',
        'Hebrew': '🇮🇱',
        'Norwegian': '🇳🇴',
        'Danish': '🇩🇰'
    };
    $('#languageFlag').text(languageToFlag[selectedLanguage] || '🌐');
    const languages = Object.keys(languageToFlag);
    languages.forEach(lang => {
        const isSelected = lang === selectedLanguage;
        const languageCard = `
            <div class="language-card">
                <span class="flag">${languageToFlag[lang]}</span>
                <h4>${lang}</h4>
                <button class="select-btn ${isSelected ? 'disabled' : ''}" data-lang="${lang}" ${isSelected ? 'disabled' : ''}>
                    ${isSelected ? 'Selected' : 'Select'}
                </button>
            </div>
        `;
        $('#languagesContainer').append(languageCard);
    });
    $('.select-btn').on('click', function () {
        if ($(this).hasClass('disabled')) return;
        const newLanguage = $(this).data('lang');
        userData.language = newLanguage;
        localStorage.setItem('userData', JSON.stringify(userData));
        window.location.href = 'mainProfile.html';
    });
});