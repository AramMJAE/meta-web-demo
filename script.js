// MetaTrans Demo - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const filePreview = document.getElementById('filePreview');
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');
    const fileIcon = document.getElementById('fileIcon');
    const removeFile = document.getElementById('removeFile');
    const translateBtn = document.getElementById('translateBtn');
    const translationProgress = document.getElementById('translationProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const translationResult = document.getElementById('translationResult');
    const downloadBtn = document.getElementById('downloadBtn');
    const swapLang = document.getElementById('swapLang');
    const sourceLang = document.getElementById('sourceLang');
    const targetLang = document.getElementById('targetLang');

    // Text translator elements
    const sourceText = document.getElementById('sourceText');
    const targetText = document.getElementById('targetText');
    const charCount = document.getElementById('charCount');
    const translateTextBtn = document.getElementById('translateTextBtn');
    const copySource = document.getElementById('copySource');
    const copyTarget = document.getElementById('copyTarget');

    // Contact form
    const contactForm = document.getElementById('contactForm');

    // File type icons
    const fileIcons = {
        'ppt': 'fa-file-powerpoint',
        'pptx': 'fa-file-powerpoint',
        'doc': 'fa-file-word',
        'docx': 'fa-file-word',
        'xls': 'fa-file-excel',
        'xlsx': 'fa-file-excel',
        'pdf': 'fa-file-pdf',
        'jpg': 'fa-file-image',
        'jpeg': 'fa-file-image',
        'png': 'fa-file-image'
    };

    // File type colors
    const fileColors = {
        'ppt': '#D24726',
        'pptx': '#D24726',
        'doc': '#2B579A',
        'docx': '#2B579A',
        'xls': '#217346',
        'xlsx': '#217346',
        'pdf': '#FF0000',
        'jpg': '#4A90E2',
        'jpeg': '#4A90E2',
        'png': '#4A90E2'
    };

    let selectedFile = null;

    // Upload area click
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // Handle file
    function handleFile(file) {
        const extension = file.name.split('.').pop().toLowerCase();
        const validExtensions = ['ppt', 'pptx', 'doc', 'docx', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'png'];

        if (!validExtensions.includes(extension)) {
            alert('지원하지 않는 파일 형식입니다.');
            return;
        }

        if (file.size > 50 * 1024 * 1024) {
            alert('파일 크기는 50MB를 초과할 수 없습니다.');
            return;
        }

        selectedFile = file;

        // Update preview
        fileName.textContent = file.name;
        fileSize.textContent = formatFileSize(file.size);

        // Set icon and color
        const iconClass = fileIcons[extension] || 'fa-file';
        const iconColor = fileColors[extension] || '#4A90E2';
        fileIcon.className = 'fas ' + iconClass;
        fileIcon.style.color = iconColor;

        // Show preview, hide upload area
        uploadArea.style.display = 'none';
        filePreview.style.display = 'block';
        translateBtn.disabled = false;
    }

    // Format file size
    function formatFileSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    // Remove file
    removeFile.addEventListener('click', () => {
        selectedFile = null;
        fileInput.value = '';
        uploadArea.style.display = 'block';
        filePreview.style.display = 'none';
        translateBtn.disabled = true;
        translationProgress.style.display = 'none';
        translationResult.style.display = 'none';
    });

    // Swap languages
    swapLang.addEventListener('click', () => {
        const sourceValue = sourceLang.value;
        const targetValue = targetLang.value;

        if (sourceValue !== 'auto') {
            sourceLang.value = targetValue;
            targetLang.value = sourceValue;
        }
    });

    // Translate button click
    translateBtn.addEventListener('click', () => {
        if (!selectedFile) return;

        // Hide button, show progress
        translateBtn.style.display = 'none';
        translationProgress.style.display = 'block';
        translationResult.style.display = 'none';

        // Simulate translation progress
        let progress = 0;
        const progressSteps = [
            { percent: 10, text: '파일 분석 중...' },
            { percent: 30, text: '텍스트 추출 중...' },
            { percent: 50, text: 'AI 번역 중...' },
            { percent: 70, text: '레이아웃 적용 중...' },
            { percent: 90, text: '문서 생성 중...' },
            { percent: 100, text: '완료!' }
        ];

        let stepIndex = 0;
        const interval = setInterval(() => {
            if (stepIndex < progressSteps.length) {
                progress = progressSteps[stepIndex].percent;
                progressFill.style.width = progress + '%';
                progressText.textContent = progressSteps[stepIndex].text;
                stepIndex++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    translationProgress.style.display = 'none';
                    translationResult.style.display = 'block';
                }, 500);
            }
        }, 800);
    });

    // Download button
    downloadBtn.addEventListener('click', () => {
        // Simulate download
        alert('데모 버전에서는 실제 파일 다운로드가 지원되지 않습니다.\n실제 서비스에서는 번역된 파일이 다운로드됩니다.');
    });

    // Text translator
    sourceText.addEventListener('input', () => {
        const count = sourceText.value.length;
        charCount.textContent = count;

        if (count > 5000) {
            sourceText.value = sourceText.value.substring(0, 5000);
            charCount.textContent = 5000;
        }
    });

    // Mock translations for demo
    const mockTranslations = {
        'ko-en': {
            '안녕하세요': 'Hello',
            '감사합니다': 'Thank you',
            '좋은 하루 되세요': 'Have a nice day',
            '문서 번역 서비스입니다': 'This is a document translation service',
            '메타트랜스에 오신 것을 환영합니다': 'Welcome to MetaTrans'
        },
        'en-ko': {
            'hello': '안녕하세요',
            'thank you': '감사합니다',
            'have a nice day': '좋은 하루 되세요',
            'welcome': '환영합니다',
            'translation': '번역'
        }
    };

    translateTextBtn.addEventListener('click', () => {
        const text = sourceText.value.trim();
        if (!text) {
            alert('번역할 텍스트를 입력해주세요.');
            return;
        }

        const sourceLangVal = document.getElementById('textSourceLang').value;
        const targetLangVal = document.getElementById('textTargetLang').value;

        // Simulate translation
        translateTextBtn.disabled = true;
        translateTextBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 번역 중...';

        setTimeout(() => {
            // For demo, just add a translated prefix
            const langNames = {
                'ko': '한국어',
                'en': '영어',
                'ja': '일본어',
                'zh': '중국어'
            };

            // Mock translation - in real app, this would call an API
            let translatedText = '';
            const lowerText = text.toLowerCase();
            const translationKey = `${sourceLangVal}-${targetLangVal}`;

            if (mockTranslations[translationKey] && mockTranslations[translationKey][lowerText]) {
                translatedText = mockTranslations[translationKey][lowerText];
            } else {
                // Simulate translation with markers
                translatedText = `[${langNames[targetLangVal]} 번역]\n\n${text}\n\n(데모 버전 - 실제 서비스에서는 AI 번역이 제공됩니다)`;
            }

            targetText.value = translatedText;
            translateTextBtn.disabled = false;
            translateTextBtn.innerHTML = '<i class="fas fa-language"></i> 번역';
        }, 1500);
    });

    // Copy buttons
    copySource.addEventListener('click', () => {
        copyToClipboard(sourceText.value, copySource);
    });

    copyTarget.addEventListener('click', () => {
        copyToClipboard(targetText.value, copyTarget);
    });

    function copyToClipboard(text, button) {
        if (!text) return;

        navigator.clipboard.writeText(text).then(() => {
            const originalIcon = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i>';
            button.style.color = '#50C878';

            setTimeout(() => {
                button.innerHTML = originalIcon;
                button.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('복사 실패:', err);
        });
    }

    // Contact form
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const inquiry = document.getElementById('inquiry').value;
        const message = document.getElementById('message').value;

        if (!name || !email || !inquiry || !message) {
            alert('모든 필드를 입력해주세요.');
            return;
        }

        // Simulate form submission
        const submitBtn = contactForm.querySelector('.btn-submit');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 전송 중...';

        setTimeout(() => {
            alert('문의가 성공적으로 전송되었습니다!\n빠른 시일 내에 답변 드리겠습니다.');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> 문의 보내기';
        }, 1500);
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header background on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.08)';
        }
    });

    // Mobile menu toggle (basic implementation)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenuToggle.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });

    // Animation on scroll (simple fade-in effect)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply animation to feature cards and pricing cards
    document.querySelectorAll('.feature-card, .pricing-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    console.log('MetaTrans Demo loaded successfully!');
});
