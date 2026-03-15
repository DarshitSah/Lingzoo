$(document).ready(function () {

    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    const profileData = JSON.parse(localStorage.getItem('profileData')) || {};
    const selectedLanguage = userData.language || 'Spanish';
    if (!userData.courseProgress) {
        userData.courseProgress = {
            'Beginner': 0,
            'Intermediate': 0,
            'Advanced': 0
        };
        localStorage.setItem('userData', JSON.stringify(userData));
    }
    const courses = {
        'Spanish': [
            {
                level: 'Beginner',
                videos: [
                    {
                        title: 'Spanish Greetings and Introductions',
                        url: 'https://www.youtube.com/embed/AqfQQZVmTUw?si=fnGLMrCY4WpIuQkN" title="YouTube video player'
                    },
                    {
                        title: 'Basic Spanish Vocabulary',
                        url: 'https://www.youtube.com/embed/lJw40ENfr2w?si=2_bmvxosfpRW84s-" title="YouTube video player'
                    }
                ],
                resources: [
                    {
                        title: 'Spanish Vocabulary Cheat Sheet',
                        description: 'Essential words and phrases for beginners.',
                        url: 'https://resources.collins.co.uk/Dictionary/CD%20Resources/Collins_Spanish_3000_words_and_phrases.pdf'
                    }
                ]
            },
            {
                level: 'Intermediate',
                videos: [
                    {
                        title: 'Spanish Verb Conjugation',
                        url: 'https://www.youtube.com/embed/gcSQBS1fZm4?si=Ulb9GA04EjHBvqr8" title="YouTube video player'
                    },
                    {
                        title: 'Common Spanish Phrases',
                        url: 'https://www.youtube.com/embed/nE178FMQ1MQ?si=Nx_C0yl30e0Ywwnk" title="YouTube video player'
                    }
                ],
                resources: [
                    {
                        title: 'Intermediate Spanish Grammar',
                        description: 'A guide to verb tenses and sentence structure.',
                        url: 'https://resources.collins.co.uk/Dictionary/CD%20Resources/Collins_Spanish_3000_words_and_phrases.pdf'
                    }
                ]
            },
            {
                level: 'Advanced',
                videos: [
                    {
                        title: 'Advanced Spanish Conversation',
                        url: 'https://www.youtube.com/embed/5HDOeCNb7lk?si=2OzV1Tc5n9l4HIy8" title="YouTube video player'
                    },
                    {
                        title: 'Spanish Idioms and Expressions',
                        url: 'https://www.youtube.com/embed/st4hd7C4xdI?si=w9UIKi50mHG8oqXD" title="YouTube video player'
                    }
                ],
                resources: [
                    {
                        title: 'Advanced Spanish Idioms',
                        description: 'Learn common idioms used by native speakers.',
                        url: 'https://content.fimsschools.com/ebooks/Spanish%20Books/The%20Big%20Red%20Book%20of%20Spanish%20Idioms%204,000%20Idiomatic%20Expressions%20Book.pdf'
                    }
                ]
            }
        ],
        'Japanese': [
            {
                level: 'Beginner',
                videos: [
                    {
                        title: 'Japanese Greetings and Introductions',
                        url: 'https://www.youtube.com/embed/t1iTJK31UYw?si=3Pw9krKQCO5Lu_Af" title="YouTube video player'
                    },
                    {
                        title: 'Hiragana Basics',
                        url: 'https://www.youtube.com/embed/vEnQtNcR4iA?si=5HxkB4ap4V6Bt5Iw" title="YouTube video player'
                    }
                ],
                resources: [
                    {
                        title: 'Japanese Hiragana Chart',
                        description: 'A chart of the Japanese Hiragana alphabet.',
                        url: 'https://www.szfki.hu/~akiss/others/hiragana_table.pdf'
                    }
                ]
            },
            {
                level: 'Intermediate',
                videos: [
                    {
                        title: 'Japanese Sentence Structure',
                        url: 'https://www.youtube.com/embed/fJ8v9YQ_Ops?si=cN6soMoIpXJETsYw" title="YouTube video player'
                    },
                    {
                        title: 'Katakana Basics',
                        url: 'https://www.youtube.com/embed/s6DKRgtVLGA?si=guP2d0vyMIDkAUL2" title="YouTube video player'
                    }
                ],
                resources: [
                    {
                        title: 'Intermediate Japanese Phrases',
                        description: 'Common phrases for everyday conversations.',
                        url: 'https://resources.collins.co.uk/Dictionary/CD%20Resources/Collins_Japanese_3000_words_and_phrases.pdf'
                    }
                ]
            },
            {
                level: 'Advanced',
                videos: [
                    {
                        title: 'Advanced Japanese Conversation',
                        url: 'https://www.youtube.com/embed/fmkyKTamPQg?si=6mo0vsV8rgqRlira" title="YouTube video player'
                    },
                    {
                        title: 'Japanese Keigo (Polite Language)',
                        url: 'https://www.youtube.com/embed/G6yzK93EbAk?si=xNfhScRwBqFBWSDS" title="YouTube video player'
                    }
                ],
                resources: [
                    {
                        title: 'Advanced Japanese Keigo Guide',
                        description: 'Learn polite and honorific language.',
                        url: 'https://www.guidetojapanese.org/grammar_guide.pdf'
                    }
                ]
            }
        ],
        'default': [
            {
                level: 'Beginner',
                videos: [
                    {
                        title: 'Introduction to Language Learning',
                        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
                    },
                    {
                        title: 'Basic Vocabulary Lesson',
                        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
                    }
                ],
                resources: [
                    {
                        title: 'Basic Vocabulary List',
                        description: 'A list of basic words to get you started.',
                        url: 'https://example.com/basic-vocab-list.pdf'
                    }
                ]
            },
            {
                level: 'Intermediate',
                videos: [
                    {
                        title: 'Intermediate Vocabulary and Grammar',
                        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
                    },
                    {
                        title: 'Common Phrases for Conversations',
                        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
                    }
                ],
                resources: [
                    {
                        title: 'Intermediate Grammar Guide',
                        description: 'A guide to intermediate grammar concepts.',
                        url: 'https://example.com/intermediate-grammar-guide.pdf'
                    }
                ]
            },
            {
                level: 'Advanced',
                videos: [
                    {
                        title: 'Advanced Conversation Practice',
                        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
                    },
                    {
                        title: 'Idioms and Expressions',
                        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
                    }
                ],
                resources: [
                    {
                        title: 'Advanced Idioms Guide',
                        description: 'Learn common idioms and expressions.',
                        url: 'https://example.com/advanced-idioms-guide.pdf'
                    }
                ]
            }
        ]
    };
    const userCourses = courses[selectedLanguage] || courses['default'];
    userCourses.forEach((module, index) => {
        const navItem = `
            <li>
                <a href="#module-${module.level.toLowerCase()}" class="${index === 0 ? 'active' : ''}" data-module="${module.level}">
                    <i class="fas fa-book"></i> ${module.level}
                </a>
            </li>
        `;
        $('#moduleNav').append(navItem);
    });
    userCourses.forEach(module => {
        const progress = userData.courseProgress[module.level] || 0;
        const moduleSection = `
            <section id="module-${module.level.toLowerCase()}" class="module-section">
                <h3>${module.level} Module</h3>
                <div class="module-progress">
                    <div class="progress-label">Progress: <span class="progress-value">${progress}%</span></div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                </div>
                <div class="videos-container">
                    ${module.videos.map(video => `
                        <div class="video-card">
                            <h4>${video.title}</h4>
                            <iframe src="${video.url}" allowfullscreen></iframe>
                        </div>
                    `).join('')}
                </div>
                <div class="resources-container">
                    ${module.resources.map(resource => `
                        <div class="resource-card">
                            <i class="fas fa-file-pdf"></i>
                            <div class="resource-content">
                                <h4>${resource.title}</h4>
                                <p>${resource.description}</p>
                            </div>
                            <a href="${resource.url}" class="download-btn" target="_blank">Download</a>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
        $('#modulesContainer').append(moduleSection);
    });
    $('.module-nav a').on('click', function (e) {
        e.preventDefault();
        $('.module-nav a').removeClass('active');
        $(this).addClass('active');

        const target = $(this).attr('href');
        $('html, body').animate({
            scrollTop: $(target).offset().top - 100
        }, 500);
    });
    $('.video-card iframe').on('load', function () {
        const moduleSection = $(this).closest('.module-section');
        const moduleLevel = moduleSection.find('h3').text().split(' ')[0];
        let progress = userData.courseProgress[moduleLevel] || 0;
        progress = Math.min(progress + 5, 100); 
        userData.courseProgress[moduleLevel] = progress;
        localStorage.setItem('userData', JSON.stringify(userData));

        moduleSection.find('.progress-value').text(`${progress}%`);
        moduleSection.find('.progress-fill').css('width', `${progress}%`);
    });
});