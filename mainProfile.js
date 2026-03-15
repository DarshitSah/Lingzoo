$(document).ready(function () {
    $('.hamburger').on('click', function (e) {
        e.stopPropagation();
        $('.navbar-links').toggleClass('active');
        if ($('.navbar-links').hasClass('active')) {
            $(document).off('click.hamburger').on('click.hamburger', function (e) {
                if (!$(e.target).closest('.navbar-links').length && !$(e.target).closest('.hamburger').length) {
                    $('.navbar-links').removeClass('active');
                    $(document).off('click.hamburger');
                }
            });
        }
    });
    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    const profileData = JSON.parse(localStorage.getItem('profileData')) || {};
    const selectedLanguage = userData.language || 'Spanish';
    const currentPage = window.location.pathname.split('/').pop() || 'mainProfile.html';
    const pageToDataPageMap = {
        'mainProfile.html': 'learn',
        'review.html': 'review',
        'languages.html': 'languages',
        'quizzes.html': 'quizzes',
        'courses.html': 'courses',
        'community.html': 'community',
        'contact1.html': 'contact'
    };
    const currentDataPage = pageToDataPageMap[currentPage] || 'learn';
    $('.navbar-links a').removeClass('active');
    $(`.navbar-links a[data-page="${currentDataPage}"]`).addClass('active');
    if (profileData.profilePic) {
        $('#userProfilePic').attr('src', 'Image/Japanese guy avatar.png').show();
    }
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
    $('#profileDropdown').removeClass('active');
    $('.navbar-links a').on('click', function (e) {
        e.preventDefault();
        $('.navbar-links a').removeClass('active');
        $(this).addClass('active');
        const page = $(this).data('page');
        if (page === 'review') {
            window.location.href = 'review.html';
        } else if (page === 'learn') {
            window.location.href = 'mainProfile.html';
        } else if (page === 'community') {
            window.location.href = 'community.html';
        } else if (page === 'languages') {
            window.location.href = 'languages.html';
        } else if (page === 'quizzes') {
            window.location.href = 'quizzes.html';
        } else if (page === 'courses') {
            window.location.href = 'courses.html';
        } else if (page === 'contact') {
            window.location.href = 'contact1.html';
        } else {
            console.log(`Navigating to ${page} page`);
        }
    });
    $(document).off('click', '.profile-pic-container').on('click', '.profile-pic-container', function (e) {
        const $dropdown = $('#profileDropdown');
        $dropdown.toggleClass('active');
        if ($dropdown.hasClass('active')) {
            $(document).off('click.profileDropdown').on('click.profileDropdown', function (e) {
                if (!$(e.target).closest('.profile-pic-container').length && !$(e.target).closest('.profile-dropdown').length) {
                    $dropdown.removeClass('active');
                    $(document).off('click.profileDropdown');
                }
            });
        }
    });
    $(document).off('click', '.dropdown-item').on('click', '.dropdown-item', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const action = $(this).data('action');
        if (action === 'profile') {
            window.location.href = 'userProfile.html';
        } else if (action === 'logout') {
            window.location.href = 'index2.html';
        }
        $('#profileDropdown').removeClass('active');
        $(document).off('click.profileDropdown');
    });
    const lessons = {
        'Spanish': [
            { title: 'Greetings and Introductions', description: 'Learn how to say hello, goodbye, and introduce yourself in Spanish.', icon: 'fas fa-book', progress: '50%' },
            { title: 'Basic Vocabulary', description: 'Master essential words for everyday conversations.', icon: 'fas fa-language', progress: '30%' },
            { title: 'Numbers and Counting', description: 'Learn to count from 1 to 100 in Spanish.', icon: 'fas fa-sort-numeric-up', progress: '10%' }
        ],
        'Japanese': [
            { title: 'Hiragana Basics', description: 'Learn the Japanese Hiragana alphabet.', icon: 'fas fa-book', progress: '40%' },
            { title: 'Greetings in Japanese', description: 'Master common greetings like Konnichiwa.', icon: 'fas fa-smile', progress: '20%' },
            { title: 'Basic Sentence Structure', description: 'Understand how to form simple sentences.', icon: 'fas fa-language', progress: '5%' }
        ],
        'default': [
            { title: 'Lesson 1', description: 'Start with the basics of your selected language.', icon: 'fas fa-book', progress: '0%' },
            { title: 'Lesson 2', description: 'Build on your foundational knowledge.', icon: 'fas fa-book-open', progress: '0%' },
            { title: 'Lesson 3', description: 'Practice conversational phrases.', icon: 'fas fa-comments', progress: '0%' }
        ]
    };


    const vocabulary = {
        'Spanish': [
            { word: 'Hola', translation: 'Hello', example: 'Hola, ¿cómo estás?', icon: 'fas fa-comment' },
            { word: 'Gracias', translation: 'Thank you', example: 'Gracias por tu ayuda.', icon: 'fas fa-heart' },
            { word: 'Uno', translation: 'One', example: 'Tengo uno libro.', icon: 'fas fa-sort-numeric-up' }
        ],
        'Japanese': [
            { word: 'こんにちは', translation: 'Hello', example: 'こんにちは、お元気ですか？', icon: 'fas fa-comment' },
            { word: 'ありがとう', translation: 'Thank you', example: 'ありがとう、助かりました。', icon: 'fas fa-heart' },
            { word: '一', translation: 'One', example: '一つリンゴをください。', icon: 'fas fa-sort-numeric-up' }
        ],
        'default': [
            { word: 'Word 1', translation: 'Translation 1', example: 'Example sentence 1.', icon: 'fas fa-comment' },
            { word: 'Word 2', translation: 'Translation 2', example: 'Example sentence 2.', icon: 'fas fa-heart' },
            { word: 'Word 3', translation: 'Translation 3', example: 'Example sentence 3.', icon: 'fas fa-book' }
        ]
    };

    const questions = {
        'Spanish': [
            {
                question: 'What does "Hola" mean?',
                type: 'multiple-choice',
                options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
                correct: 'Hello'
            },
            {
                question: 'Fill in the blank: ____ por tu ayuda.',
                type: 'fill-in-the-blank',
                correct: 'Gracias'
            }
        ],
        'Japanese': [
            {
                question: 'What does "こんにちは" mean?',
                type: 'multiple-choice',
                options: ['Goodnight', 'Hello', 'Thank you', 'Sorry'],
                correct: 'Hello'
            },
            {
                question: 'Fill in the blank: ____、助かりました。',
                type: 'fill-in-the-blank',
                correct: 'ありがとう'
            }
        ],
        'default': [
            {
                question: 'What is the first word you learned?',
                type: 'multiple-choice',
                options: ['Word 1', 'Word 2', 'Word 3', 'Word 4'],
                correct: 'Word 1'
            },
            {
                question: 'Fill in the blank: Example ____ sentence.',
                type: 'fill-in-the-blank',
                correct: 'Word'
            }
        ]
    };

    const communityUsers = [
        {
            name: 'Brenda Olvera',
            speaks: 'Spanish',
            learns: 'English',
            message: "I'm a very kind",
            hasAudio: false,
            profilePic: 'Image/Aisha avatar.png'
        },
        {
            name: 'Darwin Villa',
            speaks: 'Spanish',
            learns: 'English',
            message: "My sister is really special person, so quite, beautiful, she is a doctor.",
            hasAudio: false,
            profilePic: 'Image/Darwin Villa.webp'
        },
        {
            name: 'Jesus Acosta',
            speaks: 'Spanish',
            learns: 'English',
            message: "I have a wife and two dauthers",
            hasAudio: false,
            profilePic: 'Image/jesus.jpg'
        },
        {
            name: 'Guadalupe',
            speaks: 'Spanish',
            learns: 'English',
            message: "I love to learn new languages!",
            hasAudio: false,
            profilePic: 'Image/Guadalupe.webp'
        }
    ];
    if (window.location.pathname.includes('community.html')) {
        communityUsers.forEach(user => {
            const userCard = `
                <div class="user-card">
                    <div class="user-header">
                        <img src="${user.profilePic}" alt="${user.name}" class="user-pic">
                        <div class="user-info">
                            <h4>${user.name}</h4>
                            <p>Speaks <span class="flag">${languageToFlag[user.speaks] || '🌐'}</span> ${user.speaks} • Learns <span class="flag">${languageToFlag[user.learns] || '🌐'}</span> ${user.learns}</p>
                        </div>
                    </div>
                    <div class="user-message">
                        <p>${user.message}</p>
                        ${user.hasAudio ? `
                            <div class="audio-player">
                                <button class="play-btn"><i class="fas fa-play"></i></button>
                                <div class="audio-bar">
                                    <div class="audio-progress"></div>
                                </div>
                                <span class="audio-speed">1x</span>
                            </div>
                        ` : ''}
                    </div>
                    <button class="correction-btn">Give correction</button>
                </div>
            `;
            $('#communityContainer').append(userCard);
        });
        $('.correction-btn').on('click', function () {
            const userName = $(this).siblings('.user-header').find('h4').text();
            console.log(`Giving correction to ${userName}`);
        });
        $('.play-btn').on('click', function () {
            console.log('Playing audio');
        });
    } else if (window.location.pathname.includes('review.html')) {
        const userVocab = vocabulary[selectedLanguage] || vocabulary['default'];
        userVocab.forEach(vocab => {
            const vocabCard = `
                <div class="vocab-card">
                    <i class="${vocab.icon} vocab-icon"></i>
                    <div class="vocab-content">
                        <h4>${vocab.word}</h4>
                        <p><strong>Translation:</strong> ${vocab.translation}</p>
                        <p><strong>Example:</strong> ${vocab.example}</p>
                    </div>
                    <button class="practice-btn">Practice</button>
                </div>
            `;
            $('#vocabContainer').append(vocabCard);
        });
        const userQuestions = questions[selectedLanguage] || questions['default'];
        userQuestions.forEach((q, index) => {
            let questionHtml = `
                <div class="question-card">
                    <div class="question-content">
                        <h4>Question ${index + 1}: ${q.question}</h4>
            `;
            if (q.type === 'multiple-choice') {
                questionHtml += '<div class="options">';
                q.options.forEach(option => {
                    questionHtml += `
                        <label>
                            <input type="radio" name="q${index}" value="${option}">
                            ${option}
                        </label>
                    `;
                });
                questionHtml += '</div>';
            } else if (q.type === 'fill-in-the-blank') {
                questionHtml += `
                    <input type="text" class="fill-blank" data-question="${index}">
                `;
            }
            questionHtml += `
                    </div>
                    <button class="submit-answer" data-question="${index}" data-correct="${q.correct}">Submit</button>
                </div>
            `;
            $('#questionsContainer').append(questionHtml);
        });
        $('.practice-btn').on('click', function () {
            const word = $(this).siblings('.vocab-content').find('h4').text();
            console.log(`Practicing word: ${word}`);
        });
        $('.submit-answer').on('click', function () {
            const questionIndex = $(this).data('question');
            const correctAnswer = $(this).data('correct');
            let userAnswer;
            if ($(this).closest('.question-card').find('.options').length) {
                userAnswer = $(`input[name="q${index}"]:checked`).val();
            } else {
                userAnswer = $(`input[data-question="${questionIndex}"]`).val();
            }
            if (userAnswer && userAnswer.trim().toLowerCase() === correctAnswer.toLowerCase()) {
                alert('Correct!');
            } else {
                alert(`Incorrect. The correct answer is: ${correctAnswer}`);
            }
        });
    } else {
        const userLessons = lessons[selectedLanguage] || lessons['default'];
        userLessons.forEach(lesson => {
            const lessonCard = `
                <div class="lesson-card">
                    <i class="${lesson.icon} lesson-icon"></i>
                    <div class="lesson-content">
                        <h3>${lesson.title}</h3>
                        <p>${lesson.description}</p>
                        <div class="progress">Progress: ${lesson.progress}</div>
                    </div>
                    <button>Start Lesson</button>
                </div>
            `;
            $('#lessonsContainer').append(lessonCard);
        });
        $('.lesson-card button').on('click', function () {
            const lessonTitle = $(this).siblings('.lesson-content').find('h3').text();
            console.log(`Starting lesson: ${lessonTitle}`);
        });
    }
});