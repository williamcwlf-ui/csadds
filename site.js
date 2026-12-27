document.getElementById('y').textContent = new Date().getFullYear();

const quiz = document.getElementById('quiz');
if (quiz) {
  quiz.addEventListener('submit', (e) => {
    e.preventDefault();
    // The first option is the correct one for every question
    const score = [...new FormData(quiz).values()].filter((v) => v === '0').length;
    document.getElementById('result').textContent =
      `You got ${score} of 4. ` + (score >= 3 ? 'Passed. Tell us on Discord.' : 'Try again.');
  });
}
