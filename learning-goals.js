$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const language = urlParams.get('lang') || 'Spanish';
    $('#submitGoalsBtn').on('click', function () {
        const dailyTime = $('#dailyTime').val();
        const learningGoal = $('#learningGoal').val();
        const goalsData = { dailyTime, learningGoal };
        localStorage.setItem('goalsData', JSON.stringify(goalsData));
        $('#goalsForm').hide();
        $('#resultMessage').show();
        $('#resultText').text(`You’re ready to start learning ${language}!`);
    });
    $('#startLearningBtn').on('click', function () {
        $('#signupProgress').hide();
        $('#resultMessage').hide();
        $('#videoQuizProgress').show();
        $('#videoQuizContainer').show();
        showStep(0);
    });
    const content = [
        {
            type: 'video',
            title: `Basic Greetings in ${language}`,
            url: 'https://www.youtube.com/embed/CqN1ENPfaeQ?si=YvmzzCOivdq3Td7F" title="YouTube video player'
        },
        {
            type: 'quiz',
            question: `How do you say "Hello" in ${language}?`,
            options: language === 'Spanish' ? ['Hola', 'Adiós', 'Gracias', 'Por favor'] : ['Hello', 'Goodbye', 'Thank you', 'Please'],
            correctAnswer: language === 'Spanish' ? 'Hola' : 'Hello'
        },
        {
            type: 'video',
            title: `Common Phrases in ${language}`,
            url: 'https://www.youtube.com/embed/NIyt1KqBk7I?si=JTHyNiQjpfUmo3o2" title="YouTube video player'
        },
        {
            type: 'quiz',
            question: `How do you say "Thank you" in ${language}?`,
            options: language === 'Spanish' ? ['Hola', 'Adiós', 'Gracias', 'Por favor'] : ['Hello', 'Goodbye', 'Thank you', 'Please'],
            correctAnswer: language === 'Spanish' ? 'Gracias' : 'Thank you'
        },
        {
            type: 'video',
            title: `Numbers 1-10 in ${language}`,
            url: 'https://www.youtube.com/embed/Dn7fTY0g0nU?si=aIa96gLoa5Hdf5KY" title="YouTube video player'
        },
        {
            type: 'quiz',
            question: `What is the number "5" in ${language}?`,
            options: language === 'Spanish' ? ['Uno', 'Cinco', 'Diez', 'Tres'] : ['One', 'Five', 'Ten', 'Three'],
            correctAnswer: language === 'Spanish' ? 'Cinco' : 'Five'
        },
        {
            type: 'video',
            title: `Days of the Week in ${language}`,
            url: 'https://www.youtube.com/embed/wwZgwnTIb58?si=Gi7I-pS3gBOBH7eu" title="YouTube video player'
        },
        {
            type: 'quiz',
            question: `How do you say "Monday" in ${language}?`,
            options: language === 'Spanish' ? ['Lunes', 'Martes', 'Miércoles', 'Domingo'] : ['Monday', 'Tuesday', 'Wednesday', 'Sunday'],
            correctAnswer: language === 'Spanish' ? 'Lunes' : 'Monday'
        },
        {
            type: 'video',
            title: `Basic Verbs in ${language}`,
            url: 'https://www.youtube.com/embed/WsmOM7Ts82A?si=0gdwv2Eudji7UXr3" title="YouTube video player'
        },
        {
            type: 'quiz',
            question: `How do you say "to eat" in ${language}?`,
            options: language === 'Spanish' ? ['Comer', 'Beber', 'Hablar', 'Caminar'] : ['Eat', 'Drink', 'Speak', 'Walk'],
            correctAnswer: language === 'Spanish' ? 'Comer' : 'Eat'
        }
    ];
    let currentStep = 0;
    function showStep(step) {
        currentStep = step;
        const totalSteps = content.length;
        const progressPercent = (currentStep / totalSteps) * 100;
        $('#videoQuizProgressBar').css('width', `${progressPercent}%`);
        $('#progressPercentage').text(`${Math.round(progressPercent)}%`);
        $('#goBackBtn').css('display', currentStep > 0 ? 'block' : 'none');
        if (currentStep >= totalSteps) {
            window.location.href = 'mainProfile.html';
            return;
        }
        const currentContent = content[currentStep];
        $('#videoQuizTitle').text(currentContent.title);
        if (currentContent.type === 'video') {
            $('#videoSection').show();
            $('#quizSection').hide();
            $('#videoIframe').attr('src', currentContent.url);
            $('#continueBtn').prop('disabled', false);
        } else {
            $('#videoSection').hide();
            $('#quizSection').show();
            $('#quizQuestion').text(currentContent.question);
            $('#quizOptions').empty();
            $('#quizFeedback').hide();
            currentContent.options.forEach(option => {
                const button = $('<button></button>').text(option).on('click', function () {
                    $('#quizOptions button').prop('disabled', true);
                    if (option === currentContent.correctAnswer) {
                        $(this).addClass('correct');
                        $('#quizFeedback').text('Correct!').addClass('correct').show();
                    } else {
                        $(this).addClass('incorrect');
                        $('#quizFeedback').text(`Incorrect. The correct answer is "${currentContent.correctAnswer}".`).addClass('incorrect').show();
                    }
                    $('#continueBtn').prop('disabled', false);
                });
                $('#quizOptions').append(button);
            });
            $('#continueBtn').prop('disabled', true);
        }
    }
    $('#videoQuizProgressBar').css('width', '0%');
    $('#progressPercentage').text('0%');
    $('#continueBtn').on('click', function () {
        showStep(currentStep + 1);
    });
    $('#goBackBtn').on('click', function () {
        if (currentStep > 0) {
            showStep(currentStep - 1);
        }
    });
    $('#exitBtn').on('click', function () {
        window.location.href = 'mainProfile.html';
    });
});