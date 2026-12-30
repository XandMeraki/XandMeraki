    const quizEl = document.getElementById('quiz');
    const summaryEl = document.getElementById('summary');

    function renderQuiz() {
      quizEl.innerHTML = '';
      summaryEl.textContent = '';

      questions.forEach((q) => {
        const card = document.createElement('section');
        card.className = 'question-card';

        const title = document.createElement('div');
        title.className = 'question-title';
        title.textContent = q.prompt;
        card.appendChild(title);

        if (q.type === 'choice') {
          q.options.forEach((opt, idx) => {
            const label = document.createElement('label');
            label.className = 'option';
            label.innerHTML = `
              <input type='radio' name='q-${q.id}' value='${idx}' />
              ${opt}
            `;
            card.appendChild(label);
          });
        } else {
          const input = document.createElement('input');
          input.type = 'text';
          input.name = `q-${q.id}`;
          input.placeholder = '정답을 입력하세요';
          card.appendChild(input);
        }

        const feedback = document.createElement('div');
        feedback.className = 'feedback';
        feedback.id = `feedback-${q.id}`;
        card.appendChild(feedback);

        quizEl.appendChild(card);
      });
    }

    function gradeQuiz() {
      let score = 0;

      questions.forEach((q) => {
        const feedback = document.getElementById(`feedback-${q.id}`);
        let isCorrect = false;

        if (q.type === 'choice') {
          const checked = document.querySelector(`input[name='q-${q.id}']:checked`);
          isCorrect = checked !== null && Number(checked.value) === q.answer;
        } else {
          const input = document.querySelector(`input[name='q-${q.id}']`);
          const userVal = (input?.value || '').trim().toLowerCase();
          isCorrect = q.answer.some((ans) => ans.toLowerCase() === userVal);
        }

        if (isCorrect) {
          score += 1;
          feedback.className = 'feedback correct';
          feedback.textContent = `〇 : ${q.explanation}`;
        } else {
          feedback.className = 'feedback wrong';
          feedback.textContent = `✕ : ${q.explanation}`;
        }
      });

      summaryEl.textContent = `Total : ${score} / ${questions.length}`;
    }

    document.getElementById('submit-btn').addEventListener('click', gradeQuiz);
    document.getElementById('reset-btn').addEventListener('click', renderQuiz);

    renderQuiz();  

    document.addEventListener("contextmenu", function (e) {
      e.preventDefault();
    });
