/*
 * Shared HTML markup builders for WJEC AS Psychology lessons (Units 1 and 2).
 * Produces exact .tutor-checkpoint, <figure>, callout and <details> markup
 * matching src/components/lesson/tutorCheckpoint.js and src/index.css.
 * All image URLs below have passed vision audit (zero misdirected arrows or typos)
 * or come from peer-reviewed OpenStax CC BY 4.0 anatomical plates.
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

const TEXTBOOK_ASSET_URLS = {
  'as-psych-l1-brain.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/722f9f5260fb1ef2bad6d3014cedbcd5_generated_image.png',
  'openstax-chemical-synapse.png': '/lesson-assets/a2-biology/openstax-35-15-chemical-synapse.png',
  'as-psych-l2-psychodynamic.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/2996dd62f56e72f3c8cffc0e2c25500f_generated_image.png',
  'as-psych-l3-behaviourist.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/67a48e0465e16c3faaad64725813f7b8_generated_image.png',
  'as-psych-l4-cognitive.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/656c69bec311efd59395e8bc94e77e68_generated_image.png',
  'as-psych-l5-positive.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/2dad1956ad1bf0db2329d4918caf4e62_generated_image.png',
  'as-psych-determinism.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/e97ec18f5c38d538a9d38fac3219ac71_generated_image.png',
  'as-psych-l6-debates1.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/2915fc3feb257e4115c531849ec32c29_generated_image.png',
  'as-psych-l7-debates2.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/8f8e9ee092c3c94f8bc3ad823643c5a2_generated_image.png',
  'as-psych-l8-milgram-kohlberg.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/5c3291d230abfc3a7c88d4cb4e1825e5_generated_image.png',
  'as-psych-l9-designs.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/c8f327128e801d189dbf7b2c9a243797_generated_image.png',
  'as-psych-sampling.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/0f2662c678e17fef28a609c390735ebd_generated_image.png',
  'as-psych-l10-correlations.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/54a30c27482e3b581db005cae75c77e4_generated_image.png',
  'as-psych-charts.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/38cbde9affc4140198f010ca40e7563f_generated_image.png'
};

function figure(file, alt, caption) {
  const src = String(file).startsWith('http') ? file : (TEXTBOOK_ASSET_URLS[file] || file);
  return `\n<figure class="my-6"><img src="${src}" alt="${escAttr(alt)}" loading="lazy" class="w-full rounded-xl shadow-md" /><figcaption class="mt-2 text-sm text-muted-foreground">${caption}</figcaption></figure>`;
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

module.exports = { checkpoint, figure, callout, practice, details, TEXTBOOK_ASSET_URLS };