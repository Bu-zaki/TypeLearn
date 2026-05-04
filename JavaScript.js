// Dark Mode Logic
        const themeToggleBtn = document.getElementById('theme-toggle');
        
        // Check local storage for theme preference
        if(localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggleBtn.innerText = '☀️';
        }

        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if(document.body.classList.contains('dark-mode')) {
                themeToggleBtn.innerText = '☀️';
                localStorage.setItem('theme', 'dark');
            } else {
                themeToggleBtn.innerText = '🌙';
                localStorage.setItem('theme', 'light');
            }
        });

        // Data Sources
        const texts = {
            ar: [
                "إن التعلم المستمر هو المفتاح لتحقيق النجاح في هذا العصر المتسارع، حيث تتطور التكنولوجيا بشكل يومي وتتغير متطلبات العمل. لذلك يجب على الفرد أن يقرأ ويتدرب ويطور من مهاراته باستمرار لكي يواكب هذه التغيرات.",
                "القراءة تفتح آفاقا واسعة للعقل، وتغذي الروح، وتساعد في بناء شخصية قوية قادرة على التفكير التحليلي والنقدي. من المهم أن نخصص وقتا يوميا للقراءة سواء للكتب العلمية أو الأدبية لزيادة المعرفة.",
                "العمل الجاد والمثابرة هما الأساس في تحقيق الأهداف والطموحات. لا يوجد طريق مختصر للنجاح، بل يتطلب الأمر الكثير من الجهد والتضحية والصبر لتجاوز العقبات والتحديات التي قد تواجهنا في طريقنا.",
                "تعتبر الرياضة من أهم الأنشطة التي يجب أن يمارسها الإنسان يوميا للحفاظ على صحته الجسدية والنفسية. فهي تساعد في تنشيط الدورة الدموية وتقليل التوتر والقلق وتحسين المزاج العام.",
                "التعاون بين أفراد المجتمع هو الركيزة الأساسية لبناء مجتمع قوي ومتماسك. عندما نعمل معا لتحقيق هدف مشترك، نستطيع أن نتجاوز كل الصعوبات ونبني مستقبلا مشرقا للأجيال القادمة."
            ].join(" "),
            en: [
                "Continuous learning is the key to achieving success in this fast-paced era, where technology evolves daily and work requirements change. Therefore, an individual must read, train, and continuously develop their skills to keep up with these changes.",
                "Reading opens wide horizons for the mind, nourishes the soul, and helps in building a strong personality capable of analytical and critical thinking. It is important to dedicate daily time to reading, whether scientific or literary books, to increase knowledge.",
                "Hard work and perseverance are the foundation for achieving goals and ambitions. There is no shortcut to success; it requires a lot of effort, sacrifice, and patience to overcome the obstacles and challenges we may face on our way.",
                "Sports are among the most important activities a person should practice daily to maintain their physical and mental health. They help stimulate blood circulation, reduce stress and anxiety, and improve the overall mood."
            ].join(" "),
            js: [
                "function calculateSum(array) { let sum = 0; for(let i = 0; i < array.length; i++) { sum += array[i]; } return sum; }",
                "const user = { name: 'Ali', age: 25, isAdmin: false }; if(user.isAdmin) { console.log('Welcome Admin'); } else { console.log('Welcome User'); }",
                "fetch('https://api.example.com/data').then(response => response.json()).then(data => console.log(data)).catch(error => console.error('Error:', error));",
                "document.getElementById('btn').addEventListener('click', () => { document.body.style.backgroundColor = '#f0f0f0'; });",
                "class Rectangle { constructor(height, width) { this.height = height; this.width = width; } get area() { return this.height * this.width; } }"
            ].join(" ")
        };

        // State variables
        let currentText = "";
        let charArray = [];
        let currentIndex = 0;
        let mistakes = {};
        let totalTypedChars = 0;
        let correctChars = 0;
        let startTime = null;
        let timerInterval = null;
        let timeElapsed = 0;
        let timeLimit = 0; // 0 means open
        let isPlaying = false;
        
        // Settings
        let currentLang = 'ar';
        let currentWordsCount = 10;
        let customChars = "";

        // Elements
        const setupModal = document.getElementById('setup-modal');
        const resultsModal = document.getElementById('results-modal');
        const appContainer = document.getElementById('app-container');
        const typingTextEl = document.getElementById('typing-text');
        const timeDisplay = document.getElementById('time-display');
        const progressDisplay = document.getElementById('progress-display');
        const typingArea = document.getElementById('typing-area');
        
        // Generate Text Function
        function generateText() {
            let sourceWords = texts[currentLang].split(" ");
            let generatedWords = [];
            
            // If custom characters provided, filter words that contain them
            if (customChars && customChars.trim().length > 0) {
                const chars = customChars.split('');
                let filteredWords = sourceWords.filter(word => {
                    return chars.some(c => word.includes(c));
                });
                
                // If we couldn't find enough words with those chars, use sourceWords as fallback
                if (filteredWords.length < 5) {
                    filteredWords = sourceWords;
                }
                
                for(let i=0; i<currentWordsCount; i++) {
                    generatedWords.push(filteredWords[Math.floor(Math.random() * filteredWords.length)]);
                }
            } else {
                // Random meaningful sentences selection by picking chunks
                let selectedWords = [];
                let startIndex = Math.floor(Math.random() * (sourceWords.length - currentWordsCount));
                if(startIndex < 0) startIndex = 0;
                
                for(let i=0; i<currentWordsCount; i++) {
                    if(sourceWords[startIndex + i]) {
                        selectedWords.push(sourceWords[startIndex + i]);
                    } else {
                        selectedWords.push(sourceWords[Math.floor(Math.random() * sourceWords.length)]);
                    }
                }
                generatedWords = selectedWords;
            }

            currentText = generatedWords.join(" ");
            if(currentLang === 'js') {
                currentText = generatedWords.join(" ");
            }
            
            renderText();
        }

        function renderText() {
            typingTextEl.innerHTML = '';
            charArray = currentText.split('');
            charArray.forEach((char, index) => {
                const span = document.createElement('span');
                span.innerText = char;
                span.className = 'char';
                if(index === 0) span.classList.add('current');
                typingTextEl.appendChild(span);
            });
            
            // Set text direction
            typingTextEl.className = '';
            if(currentLang === 'js') typingTextEl.classList.add('js-mode');
            if(currentLang === 'en') typingTextEl.classList.add('en-mode');
            
            updateProgress();
        }

        // Initialize Game
        function startGame() {
            // Get Settings
            currentLang = document.getElementById('lang-select').value;
            currentWordsCount = parseInt(document.getElementById('words-select').value);
            timeLimit = parseInt(document.getElementById('time-select').value);
            customChars = document.getElementById('custom-chars').value.toLowerCase();

            // Reset Variables
            currentIndex = 0;
            mistakes = {};
            totalTypedChars = 0;
            correctChars = 0;
            startTime = null;
            timeElapsed = 0;
            isPlaying = true;
            
            clearInterval(timerInterval);
            timeDisplay.innerText = timeLimit > 0 ? timeLimit + "ث" : "00:00";

            // UI Changes
            setupModal.classList.add('hidden');
            resultsModal.classList.add('hidden');
            appContainer.classList.remove('hidden');
            
            generateText();
            typingArea.focus();
        }

        // Timer Logic
        function startTimer() {
            startTime = new Date();
            timerInterval = setInterval(() => {
                if(!isPlaying) return;
                
                let now = new Date();
                timeElapsed = Math.floor((now - startTime) / 1000);
                
                if(timeLimit > 0) {
                    let remaining = timeLimit - timeElapsed;
                    timeDisplay.innerText = remaining + "ث";
                    if(remaining <= 0) {
                        finishGame();
                    }
                } else {
                    let m = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
                    let s = (timeElapsed % 60).toString().padStart(2, '0');
                    timeDisplay.innerText = m + ":" + s;
                }
            }, 1000);
        }

        function updateProgress() {
            progressDisplay.innerText = `${currentIndex} / ${charArray.length}`;
        }

        // Typing Logic
        document.addEventListener('keydown', (e) => {
            if(!isPlaying) return;
            
            // Ignore modifiers
            if(["Shift", "Control", "Alt", "Meta", "CapsLock", "Tab", "Enter"].includes(e.key)) return;
            
            if(e.key === "Backspace") {
                if(currentIndex > 0) {
                    const spans = typingTextEl.querySelectorAll('.char');
                    spans[currentIndex].classList.remove('current');
                    currentIndex--;
                    spans[currentIndex].classList.remove('correct', 'incorrect');
                    spans[currentIndex].classList.add('current');
                    updateProgress();
                }
                return;
            }

            // Start timer on first key
            if(currentIndex === 0 && !startTime) {
                startTimer();
            }

            if(currentIndex < charArray.length) {
                const spans = typingTextEl.querySelectorAll('.char');
                const expectedChar = charArray[currentIndex];
                const typedChar = e.key;

                totalTypedChars++;

                if(typedChar === expectedChar) {
                    spans[currentIndex].classList.add('correct');
                    correctChars++;
                } else {
                    spans[currentIndex].classList.add('incorrect');
                    // Record mistake
                    mistakes[expectedChar] = (mistakes[expectedChar] || 0) + 1;
                }

                spans[currentIndex].classList.remove('current');
                currentIndex++;

                if(currentIndex < charArray.length) {
                    spans[currentIndex].classList.add('current');
                } else {
                    finishGame();
                }
                updateProgress();
            }
            
            // Prevent default behavior (like space scrolling)
            if(e.key === " ") e.preventDefault();
        });

        // Finish Game
        function finishGame() {
            isPlaying = false;
            clearInterval(timerInterval);
            
            let minutes = timeElapsed / 60;
            if(minutes === 0) minutes = 1/60; 
            let wpm = Math.round((correctChars / 5) / minutes);
            
            let accuracy = totalTypedChars > 0 ? Math.round((correctChars / totalTypedChars) * 100) : 0;
            let incorrectCharsCount = totalTypedChars - correctChars;

            let sortedMistakes = Object.entries(mistakes)
                .filter(([char]) => char !== ' ') 
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(entry => entry[0]);

            // Show General Results
            document.getElementById('res-wpm').innerText = wpm;
            document.getElementById('res-acc').innerText = accuracy + '%';
            
            // Show Chars Stats
            document.getElementById('res-total-chars').innerText = totalTypedChars;
            document.getElementById('res-correct-chars').innerText = correctChars;
            document.getElementById('res-incorrect-chars').innerText = incorrectCharsCount;

            const worstCharsEl = document.getElementById('worst-chars');
            worstCharsEl.innerHTML = '';
            if(sortedMistakes.length > 0) {
                sortedMistakes.forEach(c => {
                    let span = document.createElement('span');
                    span.innerText = c;
                    worstCharsEl.appendChild(span);
                });
            } else {
                worstCharsEl.innerText = "لا توجد أخطاء!";
                worstCharsEl.style.color = "var(--correct)";
            }

            appContainer.classList.add('hidden');
            resultsModal.classList.remove('hidden');
        }

        // Button Listeners
        document.getElementById('start-btn').addEventListener('click', startGame);
        document.getElementById('restart-btn').addEventListener('click', startGame);
        document.getElementById('settings-btn').addEventListener('click', () => {
            resultsModal.classList.add('hidden');
            setupModal.classList.remove('hidden');
        });
        document.getElementById('change-text-btn').addEventListener('click', () => {
            if(!startTime) {
                generateText();
            } else {
                if(confirm('هل أنت متأكد من إعادة تغيير النص والبدء من جديد؟')) {
                    startGame();
                }
            }
        });
        document.getElementById('finish-early-btn').addEventListener('click', finishGame);

        // Keep focus on app
        document.addEventListener('click', (e) => {
            if(!setupModal.classList.contains('hidden') || !resultsModal.classList.contains('hidden') || e.target.id === 'theme-toggle') return;
            typingArea.focus();
        });