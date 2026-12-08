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

const PHOTOREALISTIC_ASSET_URLS = {
  'hsc-a21-portfolio-pipeline.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/4731f1cfea74ed5577fc06b37e6f6554_hsc-a21-portfolio-pipeline.png',
  'hsc-a21-sampling-methods.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/955b5f4c23df6124004fa58f433a53e0_generated_image.png',
  'hsc-a21-triangulation-analysis.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/099558daae4e313d5a53bff9218b2f4c_hsc-a21-triangulation-analysis.png',
  'hsc-a22-cardiorespiratory-exchange.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/6d1c7296a4b38b7a7e457a9ac5c1c092_hsc-a22-cardiorespiratory-exchange.png',
  'hsc-a22-physiological-monitoring.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/1ca3d43022a92fd09b255ffd355477b1_hsc-a22-physiological-monitoring.png',
  'hsc-a22-disorder-pathway.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/b4adbbafe77a518cc4ff0d3208ff73a1_hsc-a22-disorder-pathway.png',
  'hsc-a23-ni-hsc-architecture.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/3d586cbea659c058ff4dd58f41a0a24f_generated_image.png',
  'hsc-a23-care-planning-barriers.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a5e524bc0e397a1aafa0836307149e3b_generated_image.png',
  'hsc-a23-quality-assurance.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/93c59a5451bf4986d72ec71fcf906521_hsc-a23-quality-assurance.png',
  'hsc-a24-approaches-models.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/943d9855661fb56bc5ae5f4c5abe0ceb_hsc-a24-approaches-models.png',
  'hsc-a24-activity-planning-cycle.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/ec47cb02aa20eb84314697048e383b5f_hsc-a24-activity-planning-cycle.png',
  'hsc-a24-ni-public-health.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/9aae5f746bcade70752aad2049e55ff1_generated_image.png',
  'hsc-a25-family-structures.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/2676458f396185490b1bb338c70b8a1c_generated_image.png',
  'hsc-a25-vulnerable-support-tiers.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/1880a4e834dfe5d9462a87e579f9264f_hsc-a25-vulnerable-support-tiers.png',
  'hsc-a25-family-issues-impact.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/5e74e210657d4864088f1ac59560a2ed_generated_image.png',
  'hsc-a26-five-perspectives.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/313e2ade2bec8003aff53d2fd11553dd_hsc-a26-five-perspectives.png',
  'hsc-a26-therapies-mechanisms.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/0264535a9d41362a450b1dcff9d5b910_generated_image.png',
  'hsc-a26-socioeconomic-biopsychosocial.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/3bce5d13d35f7f220fc1db9e8982d650_generated_image.png',
  'hsc-a27-nutrients-drv-energy.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/69cb448336d426f2c4fe86868a000643_hsc-a27-nutrients-drv-energy.png',
  'hsc-a27-lifestage-disorders.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/fa6b787575e95f14b7acd139306871ac_hsc-a27-lifestage-disorders.png',
  'hsc-a27-food-safety-4cs.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/acff721a15c79b2ea92557f623966ff8_hsc-a27-food-safety-4cs.png'
};

function figure(file, alt, caption) {
  const src = String(file).startsWith('http') ? file : (PHOTOREALISTIC_ASSET_URLS[file] || `/lesson-assets/ccea-a2-hsc/${file}`);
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

module.exports = { checkpoint, figure, callout, practice, details };