$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedLang = urlParams.get('lang') || localStorage.getItem('selectedLanguage') || 'Spanish';
    $('#language').val(selectedLang);

    $('#signupBtn').on('click', function () {
        const username = $('#username').val();
        const email = $('#email').val();
        const password = $('#password').val();
        const language = $('#language').val();

        if (username && email && password && language) {
            const userData = { username, email, password, language };
            localStorage.setItem('userData', JSON.stringify(userData));
            window.location.href = `profile.html?lang=${language}`;
        } else {
            alert('Please fill in all fields.');
        }
    });
});