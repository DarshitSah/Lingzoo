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
    const quizzes = {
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
            },
            {
                question: 'How do you say "Good morning" in Spanish?',
                type: 'multiple-choice',
                options: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Adiós'],
                correct: 'Buenos días'
            },
            {
                question: 'Fill in the blank: Tengo ____ años.',
                type: 'fill-in-the-blank',
                correct: 'veinte'
            },
            {
                question: 'What does "Adiós" mean?',
                type: 'multiple-choice',
                options: ['Hello', 'Goodbye', 'Please', 'Sorry'],
                correct: 'Goodbye'
            },
            {
                question: 'Fill in the blank: Me gusta ____ en la playa.',
                type: 'fill-in-the-blank',
                correct: 'caminar'
            },
            {
                question: 'How do you say "Thank you very much" in Spanish?',
                type: 'multiple-choice',
                options: ['Gracias muchas', 'Mucho gracias', 'Gracias mucho', 'Muchas gracias'],
                correct: 'Muchas gracias'
            },
            {
                question: 'Fill in the blank: ¿Cómo ____ estás?',
                type: 'fill-in-the-blank',
                correct: 'estás'
            },
            {
                question: 'What does "Por favor" mean?',
                type: 'multiple-choice',
                options: ['Thank you', 'Please', 'Sorry', 'Excuse me'],
                correct: 'Please'
            },
            {
                question: 'Fill in the blank: Vivo en ____ casa bonita.',
                type: 'fill-in-the-blank',
                correct: 'una'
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
            },
            {
                question: 'How do you say "Good morning" in Japanese?',
                type: 'multiple-choice',
                options: ['おやすみなさい', 'おはようございます', 'こんばんは', 'さようなら'],
                correct: 'おはようございます'
            },
            {
                question: 'Fill in the blank: 私は____歳です。',
                type: 'fill-in-the-blank',
                correct: '二十'
            },
            {
                question: 'What does "さようなら" mean?',
                type: 'multiple-choice',
                options: ['Hello', 'Goodbye', 'Please', 'Thank you'],
                correct: 'Goodbye'
            },
            {
                question: 'Fill in the blank: ビーチで____のが好きです。',
                type: 'fill-in-the-blank',
                correct: '歩く'
            },
            {
                question: 'How do you say "Thank you very much" in Japanese?',
                type: 'multiple-choice',
                options: ['ありがとうございます', 'どうも', 'ありがとうとても', 'とてもありがとう'],
                correct: 'ありがとうございます'
            },
            {
                question: 'Fill in the blank: お元気____か？',
                type: 'fill-in-the-blank',
                correct: 'です'
            },
            {
                question: 'What does "お願いします" mean?',
                type: 'multiple-choice',
                options: ['Thank you', 'Please', 'Sorry', 'Excuse me'],
                correct: 'Please'
            },
            {
                question: 'Fill in the blank: 私は____家に住んでいます。',
                type: 'fill-in-the-blank',
                correct: '綺麗な'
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
            },
            {
                question: 'What does "Word 2" mean?',
                type: 'multiple-choice',
                options: ['Meaning 1', 'Meaning 2', 'Meaning 3', 'Meaning 4'],
                correct: 'Meaning 2'
            },
            {
                question: 'Fill in the blank: I am ____ years old.',
                type: 'fill-in-the-blank',
                correct: 'twenty'
            },
            {
                question: 'What does "Word 3" mean?',
                type: 'multiple-choice',
                options: ['Meaning 1', 'Meaning 2', 'Meaning 3', 'Meaning 4'],
                correct: 'Meaning 3'
            },
            {
                question: 'Fill in the blank: I like to ____ at the park.',
                type: 'fill-in-the-blank',
                correct: 'play'
            },
            {
                question: 'What does "Word 4" mean?',
                type: 'multiple-choice',
                options: ['Meaning 1', 'Meaning 2', 'Meaning 3', 'Meaning 4'],
                correct: 'Meaning 4'
            },
            {
                question: 'Fill in the blank: How are ____ doing?',
                type: 'fill-in-the-blank',
                correct: 'you'
            },
            {
                question: 'What does "Word 5" mean?',
                type: 'multiple-choice',
                options: ['Meaning 1', 'Meaning 2', 'Meaning 3', 'Meaning 5'],
                correct: 'Meaning 5'
            },
            {
                question: 'Fill in the blank: I live in a ____ house.',
                type: 'fill-in-the-blank',
                correct: 'nice'
            }
        ]
    };
    const userQuizzes = quizzes[selectedLanguage] || quizzes['default'];
    userQuizzes.forEach((q, index) => {
        let questionHtml = `
            <div class="quiz-card">
                <div class="quiz-content">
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
        $('#quizzesContainer').append(questionHtml);
    });
    $('.submit-answer').on('click', function () {
        const questionIndex = $(this).data('question');
        const correctAnswer = $(this).data('correct');
        let userAnswer;
        if ($(this).closest('.quiz-card').find('.options').length) {
            userAnswer = $(`input[name="q${questionIndex}"]:checked`).val();
        } else {
            userAnswer = $(`input[data-question="${questionIndex}"]`).val();
        }
        if (userAnswer && userAnswer.trim().toLowerCase() === correctAnswer.toLowerCase()) {
            alert('Correct!');
        } else {
            alert(`Incorrect. The correct answer is: ${correctAnswer}`);
        }
    });
});