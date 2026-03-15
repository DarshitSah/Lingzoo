$(document).ready(function () {

    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    const profileData = JSON.parse(localStorage.getItem('profileData')) || {};
    $('#userName').text(userData.username || 'User');
    $('#userEmail').text(userData.email || 'user@example.com');
    $('#userLanguage').text(userData.language || 'Spanish');
    const defaultProfilePic = 'Image/Japanese guy avatar.png';
    const profilePic = profileData.profilePic || defaultProfilePic;
    $('#userProfilePic').attr('src', 'Image/Japanese guy avatar.png');
    $('#userProfilePicLarge').attr('src', 'Image/Japanese guy avatar.png');
    let totalProgress = 0;
    let completedLessons = 0;
    let completedCourses = 0;
    let passedQuizzes = 0;
    const courseProgress = userData.courseProgress || {
        'Beginner': 0,
        'Intermediate': 0,
        'Advanced': 0
    };
    const modules = Object.keys(courseProgress);
    if (modules.length > 0) {
        modules.forEach(module => {
            totalProgress += courseProgress[module];
            if (courseProgress[module] === 100) {
                completedCourses += 1;
            }
        });
        const lessonsPerModule = 3;
        const totalLessons = modules.length * lessonsPerModule;
        completedLessons = Math.round((totalProgress / 100) * totalLessons / modules.length);
        const quizzesPerModule = 2;
        const totalQuizzes = modules.length * quizzesPerModule;
        passedQuizzes = Math.round((totalProgress / 100) * totalQuizzes / modules.length);
        totalProgress = Math.round(totalProgress / modules.length);
    }
    $('#lessonsCompleted').text(completedLessons);
    $('#coursesCompleted').text(completedCourses);
    $('#quizzesPassed').text(passedQuizzes);
    $('#progressPercentage').text(`${totalProgress}%`);
    const radius = window.innerWidth <= 768 ? 65 : 90; 
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (totalProgress / 100) * circumference;
    $('.progress-ring-circle').css('stroke-dashoffset', offset);
    if (typeof initializeProfileDropdown === 'function') {
        initializeProfileDropdown();
    } else {
        console.error('initializeProfileDropdown function not found. Ensure mainProfile.js is loaded before userProfile.js.');
    }
});