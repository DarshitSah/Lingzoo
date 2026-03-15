$(document).ready(function () {
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();
        const email = $('#email').val().trim();
        const password = $('#password').val().trim();
        const userData = JSON.parse(localStorage.getItem('userData')) || {};
        if (email === userData.email && password === userData.password) {
            window.location.href = 'mainProfile.html';
        } else {
            alert('Invalid email or password. Please try again.');
        }
    });
    $('#forgotPasswordLink').on('click', function (e) {
        e.preventDefault();
        $('#forgotPasswordModal').fadeIn();
    });
    $('#closeModal').on('click', function () {
        $('#forgotPasswordModal').fadeOut();
    });
    $(window).on('click', function (e) {
        if ($(e.target).is('#forgotPasswordModal')) {
            $('#forgotPasswordModal').fadeOut();
        }
    });
    $('#resetPasswordForm').on('submit', function (e) {
        e.preventDefault();
        const newPassword = $('#newPassword').val().trim();
        const confirmPassword = $('#confirmPassword').val().trim();
        if (newPassword === '') {
            alert('Please enter a new password.');
            return;
        }
        if (newPassword !== confirmPassword) {
            alert('Passwords do not match. Please try again.');
            return;
        }
        const userData = JSON.parse(localStorage.getItem('userData')) || {};
        userData.password = newPassword;
        localStorage.setItem('userData', JSON.stringify(userData));
        alert('Password reset successfully! Please log in with your new password.');
        $('#forgotPasswordModal').fadeOut();
        $('#newPassword, #confirmPassword').val(''); 
    });
});