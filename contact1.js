$(document).ready(function () {
    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    $('.submit-btn').on('click', function () {
        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const subject = $('#subject').val().trim();
        const message = $('#message').val().trim();
        if (!name || !email || !subject || !message) {
            alert('Please fill out all fields.');
            return;
        }
        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        console.log('Form submitted:', { name, email, subject, message });
        alert('Thank you for your message! We will get back to you soon.');
        $('#contactForm')[0].reset();
    });
});