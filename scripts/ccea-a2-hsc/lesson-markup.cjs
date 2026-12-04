/*
 * Shared HTML markup builders for CCEA A2 Health & Social Care lessons.
 * Produces exact .tutor-checkpoint, <figure>, callout and <details> markup
 * matching src/components/lesson/tutorCheckpoint.js and src/index.css.
 */
function escAttr(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function checkpoint(question, options) {
  const keys = ['A', 'B', 'C', 'D'];
  if (!Array.isArray(options) || options.length !== 4) {
    throw new Error('Checkpoint must have 4 options: ' + question);
  }
  const correctCount = options.filter(o => o.correct).length;
  if (correctCount !== 1) {
    throw new Error('Checkpoint must have exactly 1 correct option: ' + question);
  }
  const btns = options.map((o, i) => (
    `<button type="button" class="tutor-checkpoint-option" data-correct="${o.correct ? '1' : '0'}" data-feedback="${escAttr(o.feedback)}"><span class="tutor-checkpoint-key">${keys[i]}</span><span>${o.label}</span></button>`
  )).join('');
  return `\n<div class="tutor-checkpoint"><div class="tutor-checkpoint-label">Tutor check-in</div><div class="tutor-checkpoint-bubble"><p class="tutor-checkpoint-question">${question}</p><div class="tutor-checkpoint-options">${btns}</div></div><div class="tutor-checkpoint-feedback" hidden></div></div>`;
}

function figure(file, alt, caption) {
  return `\n<figure style="margin:1.4rem 0;text-align:center;"><img src="/lesson-assets/ccea-a2-hsc/${file}" alt="${escAttr(alt)}" style="width:100%;max-width:100%;border:1px solid #cbd5e1;border-radius:0.75rem;background:#fff;"><figcaption style="margin-top:0.5rem;font-size:0.9rem;color:#475569;text-align:left;">${caption}</figcaption></figure>`;
}

function callout(kind, lead, body) {
  const styles = {
    misconception: 'border-left:4px solid #b45309;background:#fffbeb;',
    case: 'border-left:4px solid #1d4ed8;background:#eff6ff;',
    task: 'border-left:4px solid #15803d;background:#f0fdf4;',
    key: 'border-left:4px solid #7c3aed;background:#f5f3ff;',
  };
  const st = styles[kind] || styles.case;
  return `\n<div style="${st}padding:0.8rem 1rem;margin:1.2rem 0;border-radius:0.4rem;"><p style="margin:0;"><strong>${lead}</strong> ${body}</p></div>`;
}

function practice(questionHtml, answerHtml, summaryLabel = 'Show the answer') {
  return `\n<h3>Practice</h3>\n<p>${questionHtml}</p>\n<details style="margin:0.6rem 0 1.1rem;border:1px solid #cbd5e1;border-radius:0.5rem;padding:0.6rem 0.9rem;background:#f8fafc;"><summary style="cursor:pointer;font-weight:600;color:#1d4ed8;">${summaryLabel}</summary><div style="margin-top:0.6rem;">${answerHtml}</div></details>`;
}

function details(summaryLabel, innerHtml) {
  return `\n<details style="margin:0.6rem 0 1.1rem;border:1px solid #cbd5e1;border-radius:0.5rem;padding:0.6rem 0.9rem;background:#f8fafc;"><summary style="cursor:pointer;font-weight:600;color:#1d4ed8;">${summaryLabel}</summary><div style="margin-top:0.6rem;">${innerHtml}</div></details>`;
}

module.exports = { checkpoint, figure, callout, practice, details };