document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const dashboardView = document.getElementById('dashboard-view');
    const quizView = document.getElementById('quiz-view');
    const homeBtn = document.getElementById('home-btn');
    const assignmentsGrid = document.getElementById('assignments-grid');
    const masterTestCard = document.getElementById('master-test-card');
    const quizTitle = document.getElementById('quiz-title');
    const questionsContainer = document.getElementById('questions-container');
    const scoreDisplay = document.getElementById('score-display');
    const finishBtn = document.getElementById('finish-btn');

    // Global State
    let currentScore = 0;
    let questionsAnswered = 0;
    let currentTotalQuestions = 0;

    // We expect `questionsData` to be defined from `questions.js` loaded before `app.js`
    
    // Feature Check
    if (typeof questionsData === 'undefined') {
        assignmentsGrid.innerHTML = `<p style="color:red">Error: Could not load questions data.</p>`;
        return;
    }

    // Initialize Dashboard
    function initDashboard() {
        // Find unique assignments
        const assignments = [...new Set(questionsData.map(q => q.assignment))].sort((a,b) => a-b);
        
        assignmentsGrid.innerHTML = '';
        assignments.forEach(assignedNum => {
            const numQuestions = questionsData.filter(q => q.assignment === assignedNum).length;
            const card = document.createElement('div');
            card.className = 'assignment-card';
            card.innerHTML = `
                <h4>Assignment ${assignedNum}</h4>
                <p>${numQuestions} Questions</p>
            `;
            card.addEventListener('click', () => loadQuiz(`Assignment ${assignedNum}`, assignedNum));
            assignmentsGrid.appendChild(card);
        });

        // Master test listener
        masterTestCard.addEventListener('click', () => loadQuiz('Master Test', 'all'));
    }

    // Helper to shuffle array
    function shuffleArray(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    // Load Quiz View
    function loadQuiz(title, filterValue, pushState = true) {
        if (pushState) {
            history.pushState({ view: 'quiz', title, filterValue }, title);
        }
        
        // Reset state
        currentScore = 0;
        questionsAnswered = 0;
        questionsContainer.innerHTML = '';
        
        // Filter questions
        let filteredQuestions = [];
        if (filterValue === 'all') {
            filteredQuestions = shuffleArray(questionsData); // all 110 randomized
        } else {
            filteredQuestions = questionsData.filter(q => q.assignment === filterValue);
        }

        currentTotalQuestions = filteredQuestions.length;
        quizTitle.textContent = title;
        updateScore();

        // Render Questions
        filteredQuestions.forEach((q, index) => {
            const block = document.createElement('div');
            block.className = 'question-block';
            
            const qHeader = document.createElement('div');
            qHeader.className = 'question-text';
            qHeader.innerHTML = `<strong>Q${index + 1}.</strong> ${q.question} <em style="font-size:0.8em; opacity:0.6; margin-left: 10px;">(From Assgn ${q.assignment})</em>`;
            
            const optContainer = document.createElement('div');
            optContainer.className = 'options-container';

            // Iterate over options maintaining object key order
            Object.keys(q.options).sort().forEach(key => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.dataset.key = key;
                btn.dataset.correct = q.correct;
                
                btn.innerHTML = `
                    <span class="option-label">${key.toUpperCase()}</span>
                    <span class="option-text">${q.options[key]}</span>
                `;

                btn.addEventListener('click', function() {
                    handleAnswerSelect(this, optContainer);
                });

                optContainer.appendChild(btn);
            });

            block.appendChild(qHeader);
            block.appendChild(optContainer);
            questionsContainer.appendChild(block);
        });

        // Toggle Views
        dashboardView.classList.remove('active');
        quizView.classList.remove('hidden');
        quizView.classList.add('active');
        homeBtn.classList.remove('hidden');
    }

    // Handle Option Click
    function handleAnswerSelect(selectedBtn, container) {
        // Prevent multiple selections for this question
        if (container.hasAttribute('data-answered')) return;
        container.setAttribute('data-answered', 'true');

        const buttons = container.querySelectorAll('.option-btn');
        const correctKey = selectedBtn.dataset.correct;

        // Disable all buttons in this container
        buttons.forEach(btn => btn.disabled = true);

        // Check if correct
        const selectedKey = selectedBtn.dataset.key;
        if (selectedKey === correctKey) {
            selectedBtn.classList.add('correct');
            currentScore++;
        } else {
            selectedBtn.classList.add('incorrect');
            // Highlight the correct one
            buttons.forEach(btn => {
                if (btn.dataset.key === correctKey) {
                    btn.classList.add('correct');
                }
            });
        }

        questionsAnswered++;
        updateScore();
        
        // Show finish button if all answered
        if (questionsAnswered === currentTotalQuestions) {
            finishBtn.classList.remove('hidden');
        }
    }

    function updateScore() {
        scoreDisplay.textContent = `${currentScore} / ${currentTotalQuestions}`;
    }

    function resetToHome(pushState = true) {
        if (pushState && history.state && history.state.view === 'quiz') {
            history.back();
            return;
        }
        
        quizView.classList.remove('active');
        quizView.classList.add('hidden');
        dashboardView.classList.add('active');
        homeBtn.classList.add('hidden');
        finishBtn.classList.add('hidden');
    }

    // Handle Browser Back/Forward
    window.addEventListener('popstate', (event) => {
        const state = event.state;
        if (state && state.view === 'quiz') {
            loadQuiz(state.title, state.filterValue, false);
        } else {
            resetToHome(false);
        }
    });

    // Bind Home Button
    homeBtn.addEventListener('click', () => resetToHome(true));
    finishBtn.addEventListener('click', () => resetToHome(true));

    // Initial setup
    const initialState = history.state;
    if (initialState && initialState.view === 'quiz') {
        initDashboard(); // Ensure cards are ready in background
        loadQuiz(initialState.title, initialState.filterValue, false);
    } else {
        initDashboard();
    }
});
