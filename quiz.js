document.addEventListener('DOMContentLoaded', function() {
  const quizForm = document.getElementById('quizForm');
  const submitBtn = document.getElementById('submitQuiz');
  const resultsDiv = document.getElementById('results');
  const scoreDisplay = document.getElementById('scoreDisplay');
  const answerKey = document.getElementById('answerKey');

  const correctAnswers = {
    q1: "b",
    q2: "b",
    q3: "a",
    q4: "b",
    q5: "c",
    q6: "b",
    q7: "b",
    q8: "b",
    q9: "b",
    q10: "c"
  };

  const answerExplanations = {
    q1: "The Law of Conservation of Energy states that energy cannot be created or destroyed, only transformed from one form to another.",
    q2: "At its highest point, a pendulum has maximum potential energy because it's at its maximum height.",
    q3: "As an object falls, its potential energy converts to kinetic energy (PE → KE).",
    q4: "In reality, energy is transformed into heat due to air resistance and friction at the pivot point.",
    q5: "In an ideal system (no friction), the total energy remains constant as it transforms between forms.",
    q6: "A pendulum has maximum kinetic energy at its lowest point where its speed is greatest.",
    q7: "As a ball rolls up a hill, kinetic energy converts to potential energy (KE → PE).",
    q8: "A pendulum's period depends on string length and gravity, but not on the bob's mass.",
    q9: "Pendulum period is proportional to the square root of length (T ∝ √L), so doubling length increases period by √2.",
    q10: "All these devices demonstrate energy transformation: generators (mechanical→electrical), solar panels (light→electrical), etc."
  };

  submitBtn.addEventListener('click', function() {
    let score = 0;
    let resultsHTML = '';
    let answerKeyHTML = '<h4>Answer Key:</h4><ol>';

    // Check each question
    for (let i = 1; i <= Object.keys(correctAnswers).length; i++) {
      const questionName = 'q' + i;
      const selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);
      
      if (selectedOption) {
        if (selectedOption.value === correctAnswers[questionName]) {
          score++;
          resultsHTML += `<p class="correct">Question ${i}: Correct!</p>`;
        } else {
          resultsHTML += `<p class="incorrect">Question ${i}: Incorrect</p>`;
        }
      } else {
        resultsHTML += `<p>Question ${i}: Not answered</p>`;
      }

      // Build answer key
      answerKeyHTML += `
        <li>
          <strong>Question ${i}:</strong> ${answerExplanations[questionName]}
        </li>
      `;
    }

    answerKeyHTML += '</ol>';

    // Display results
    scoreDisplay.innerHTML = `<h3>You scored ${score} out of ${Object.keys(correctAnswers).length}</h3>`;
    scoreDisplay.innerHTML += resultsHTML;
    answerKey.innerHTML = answerKeyHTML;
    
    resultsDiv.classList.remove('hidden');
    window.scrollTo({
      top: resultsDiv.offsetTop,
      behavior: 'smooth'
    });
  });
});