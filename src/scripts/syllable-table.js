document.querySelectorAll('[data-syllable-exercise]').forEach((exercise) => {
  const cells = exercise.querySelectorAll('[data-reveal]');
  const answers = exercise.querySelectorAll('[data-answer]');
  const toggleAllButton = exercise.querySelector('[data-toggle-all]');

  cells.forEach((cell) => {
    cell.addEventListener('click', () => {
      const answer = cell.querySelector('[data-answer]');

      answer.hidden = !answer.hidden;
      cell.setAttribute('aria-expanded', String(!answer.hidden));
    });
  });

  toggleAllButton.addEventListener('click', () => {
    const shouldShowAll = Array.from(answers).some(
      (answer) => answer.hidden
    );

    answers.forEach((answer) => {
      answer.hidden = !shouldShowAll;
    });

    cells.forEach((cell) => {
      cell.setAttribute('aria-expanded', String(shouldShowAll));
    });

    toggleAllButton.textContent = shouldShowAll
      ? 'Tout masquer'
      : 'Tout afficher';
  });
});
