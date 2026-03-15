$(document).ready(function () {
    $('#nextBtn').on('click', function () {
        const profilePic = $('#profilePic')[0].files[0]?.name || 'No file uploaded';
        const bio = $('#bio').val();
        const learningLevel = $('#learningLevel').val();

        const profileData = {
            profilePic: profilePic,
            bio: bio,
            learningLevel: learningLevel
        };
        localStorage.setItem('profileData', JSON.stringify(profileData));
        const urlParams = new URLSearchParams(window.location.search);
        const language = urlParams.get('lang');
        window.location.href = `learning-goals.html?lang=${language}`;
    });
});