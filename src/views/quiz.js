import { films } from '../data/meta.js';
import { quizLevels, quizQuestions } from '../data/quiz.js';
import { icon, partBadge, renderPartSelector } from '../utils/dom.js';

export function renderQuiz(container, { part }) {
  const scope = films[part];
  const questionSets = Object.fromEntries(quizLevels.map(({ id }) => [
    id, quizQuestions[id].filter((question) => part === 'all' || question.part === part),
  ]));

  container.innerHTML = `
    <div class="page-top page-shell quiz-page">
      <header class="page-intro">
        <h1>Test de <em>Dune</em></h1>
        <p>Comprueba cuánto recuerdas de las películas y qué entendiste de las decisiones que cambian el destino de Arrakis.</p>
      </header>
      <div class="quiz-scope">
        ${renderPartSelector(part)}
        <p class="notice">${scope?.spoilerLabel || 'Contiene spoilers de ambas películas.'}</p>
      </div>
      <section class="quiz-stage" aria-labelledby="quiz-heading"></section>
    </div>`;

  const stage = container.querySelector('.quiz-stage');
  let level = null;
  let answers = [];

  function show(markup, focus = '#quiz-heading') {
    stage.innerHTML = markup;
    if (focus) stage.querySelector(focus).focus();
  }

  function showLevels(focus = '#quiz-heading') {
    show(`
      <h2 id="quiz-heading" tabindex="-1">Elige la dificultad</h2>
      <p class="quiz-instructions">Verás la puntuación y las explicaciones al terminar todas las preguntas del nivel.</p>
      <div class="quiz-levels">
        ${quizLevels.map(({ id, label, description }) => `
          <button type="button" class="quiz-level" data-quiz-level="${id}">
            <span class="quiz-level__title">${label} ${icon('arrow')}</span>
            <span>${description}</span>
            <small>${questionSets[id].length} preguntas</small>
          </button>`).join('')}
      </div>`, focus);
  }

  function showQuestion() {
    const questions = questionSets[level.id];
    const position = answers.length + 1;
    const question = questions[position - 1];

    show(`
      <div class="quiz-card">
        <div class="quiz-card__meta">
          <span>${level.label} · Pregunta ${position} de ${questions.length}</span>
          ${partBadge(question.part)}
        </div>
        <progress value="${answers.length}" max="${questions.length}" aria-label="Preguntas respondidas"></progress>
        <h2 id="quiz-heading" tabindex="-1">${question.prompt}</h2>
        <form aria-labelledby="quiz-heading">
          <div class="quiz-options" role="radiogroup" aria-labelledby="quiz-heading">
            ${question.options.map((option, index) => `
              <label class="quiz-option">
                <input type="radio" name="answer" value="${index}" required>
                <span>${option}</span>
              </label>`).join('')}
          </div>
          <div class="quiz-actions">
            <button type="submit" class="button button--primary">
              ${position === questions.length ? 'Finalizar test' : 'Siguiente pregunta'} ${icon('arrow')}
            </button>
            <button type="button" class="button button--ghost" data-quiz-menu>Cambiar dificultad</button>
          </div>
        </form>
      </div>`);

    const form = stage.querySelector('form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const selected = form.querySelector('input:checked');
      if (!selected) return;

      answers.push(Number(selected.value));
      if (answers.length === questions.length) showResults();
      else showQuestion();
    });
  }

  function showResults() {
    const questions = questionSets[level.id];
    const review = questions.map((question, index) => ({
      question, answer: answers[index], isCorrect: answers[index] === question.correct,
    }));
    const score = review.filter(({ isCorrect }) => isCorrect).length;
    const ratio = score / questions.length;
    let message = 'Te conviene repasar la historia. Las explicaciones de abajo te ayudarán a entender qué pasó y por qué.';
    if (ratio === 1) message = 'Pleno de aciertos. Dominas este nivel.';
    else if (ratio >= 0.8) message = 'Muy buen resultado. Dominas casi todo el nivel y solo te quedan algunos detalles por afinar.';
    else if (ratio >= 0.5) message = 'Vas por buen camino. Revisa las preguntas que fallaste para afianzar lo que ya sabes.';

    show(`
      <div class="quiz-card">
        <p class="eyebrow">${level.label} · ${scope?.label || 'Ambas películas'}</p>
        <h2 id="quiz-heading" tabindex="-1">${score} de ${questions.length} aciertos</h2>
        <p class="quiz-result-message">${message}</p>
        <details class="quiz-review">
          <summary>Revisar respuestas</summary>
          <ol>${review.map(({ question, answer, isCorrect }) => `
            <li>
              <strong>${question.prompt}</strong>
              <p>${isCorrect ? 'Acertaste con' : 'Elegiste'} <strong>${question.options[answer]}</strong>.</p>
              ${isCorrect ? '' : `<p>La respuesta correcta era <strong>${question.options[question.correct]}</strong>.</p>`}
              <p>${question.explanation}</p>
            </li>`).join('')}</ol>
        </details>
        <div class="quiz-actions">
          <button type="button" class="button button--primary" data-quiz-level="${level.id}">Repetir nivel ${icon('reset')}</button>
          <button type="button" class="button button--ghost" data-quiz-menu>Cambiar dificultad</button>
        </div>
      </div>`);
  }

  stage.addEventListener('click', (event) => {
    const levelButton = event.target.closest('[data-quiz-level]');
    if (levelButton) {
      level = quizLevels.find(({ id }) => id === levelButton.dataset.quizLevel);
      answers = [];
      showQuestion();
    } else if (event.target.closest('[data-quiz-menu]')) {
      showLevels();
    }
  });

  showLevels(null);
}
