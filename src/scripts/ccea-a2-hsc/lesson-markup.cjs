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

const TEXTBOOK_ASSET_URLS = {
  // Unit A2 1: Applied Research (4 verified 2D textbook figures)
  'hsc-a21-portfolio-pipeline.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/31715fbda94a13d744d29754c50ed91e_generated_image.png',
  'hsc-a21-sampling-methods.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/0f2662c678e17fef28a609c390735ebd_generated_image.png',
  'hsc-a21-chart-selection.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/38cbde9affc4140198f010ca40e7563f_generated_image.png',
  'hsc-a21-triangulation-analysis.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/691a9fd77865a7d35958c84707011787_generated_image.png',

  // Unit A2 2: Body Systems and Physiological Disorders (6 verified 2D textbook figures)
  'hsc-a22-heart-anatomy-conduction.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/d224f462e06d0abe39c5278d4bf7c5d8_generated_image.png',
  'hsc-a22-cardiac-conduction-ecg.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/c327641addb110aa8f3411e27a001fa9_generated_image.png',
  'hsc-a22-cardiorespiratory-exchange.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/b20e9bfcb72f18f32ae9b208ffa6864f_generated_image.png',
  'hsc-a22-ventilation-alveoli.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/c1bbb945c2a46cf22cfcdc4f99d4a222_openstax-external-respiration-22-21.png',
  'hsc-a22-physiological-monitoring.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/207adc745d99743f5753a76ebafcc713_generated_image.png',
  'hsc-a22-disorder-pathway.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/520b27d6ab597a011d08b794acef86cf_generated_image.png',

  // Unit A2 3: Providing Services (4 verified 2D textbook figures)
  'hsc-a23-ni-hsc-architecture.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/363560384e2b8793a7aed776ff1a1e04_generated_image.png',
  'hsc-a23-care-planning-barriers.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/48c6b12bfefa4003b217a092aea56f48_generated_image.png',
  'hsc-a23-quality-assurance.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/10866aaa35f6e558676f6026217840e3_generated_image.png',
  'hsc-a23-self-directed-support.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/f0c91959b524d619d645342d0ae8ee35_generated_image.png',

  // Unit A2 4: Public Health and Health Promotion (4 verified 2D textbook figures)
  'hsc-a24-approaches-models.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/054c96d2f9d35e9ade9d517507146edb_generated_image.png',
  'hsc-a24-activity-planning-cycle.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/56c9e6c380eff7ead53c4c47450fb2d8_generated_image.png',
  'hsc-a24-ni-public-health.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/4da0b82a6c545f2f78ac841b93600123_generated_image.png',
  'hsc-a24-stages-of-change.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/c90fd4a7f990cc805a5c9a974ded16e4_generated_image.png',

  // Unit A2 5: Supporting the Family (4 verified 2D textbook figures)
  'hsc-a25-family-structures.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/107b32bef1388b839e7d89b1c955af31_generated_image.png',
  'hsc-a25-vulnerable-support-tiers.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/067bb2ca636d67fe07cc171a4fe8cdf0_generated_image.png',
  'hsc-a25-family-issues-impact.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a04b29c42fb38aafaa8b52c1d6005497_generated_image.png',
  'hsc-a25-dual-process-grief.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a510b9c27076898c6ddd933254dd04ca_generated_image.png',

  // Unit A2 6: Understanding Human Behaviour (4 verified 2D textbook figures)
  'hsc-a26-five-perspectives.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/918cf5875f82d588ed1f495da1097f82_generated_image.png',
  'hsc-a26-therapies-mechanisms.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a42593fc5aa86d447767d8e5d922d385_generated_image.png',
  'hsc-a26-socioeconomic-biopsychosocial.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/259b376288591113090b1598fd7c9e80_generated_image.png',
  'hsc-a26-determinism-spectrum.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/e97ec18f5c38d538a9d38fac3219ac71_generated_image.png',

  // Unit A2 7: Human Nutrition and Health (5 verified 2D textbook figures)
  'hsc-a27-macronutrients-energy.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/acc9ce8466ee064ab5676c330a849ccd_generated_image.png',
  'hsc-a27-nutrients-drv-energy.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/3e94e006e9c7ede2c948487f2fa9be4c_hsc-a27-nutrients-drv-energy.png',
  'hsc-a27-lifestage-disorders.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a8f254d30378cb9eead325117342cfc8_generated_image.png',
  'hsc-a27-coeliac-villi.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/d9c06b6cf487ec732c2978cd69824582_generated_image.png',
  'hsc-a27-food-safety-4cs.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/ae15cf26f806d775d2d590434669c5a4_generated_image.png'
};

function figure(file, alt, caption) {
  const src = String(file).startsWith('http') ? file : (TEXTBOOK_ASSET_URLS[file] || `/lesson-assets/ccea-a2-hsc/${file}`);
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