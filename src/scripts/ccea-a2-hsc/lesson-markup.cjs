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
  'hsc-a21-portfolio-pipeline.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/de03b5fb747c4f2070f5891d4d06af03_hsc-a21-portfolio-pipeline.png',
  'hsc-a21-sampling-methods.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/7a9b584d692ad827c4a79898dde5b91a_hsc-a21-sampling-methods.png',
  'hsc-a21-triangulation-analysis.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/1ffec9160bfac2ccbcc02a36c8d67b4e_hsc-a21-triangulation-analysis.png',
  'hsc-a22-heart-anatomy-conduction.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/4eed4a4d668934c643a536fdba757f2d_hsc-a22-heart-anatomy-conduction.png',
  'hsc-a22-cardiorespiratory-exchange.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/d4ea4fecc46262418fd5fd2a160cbe19_hsc-a22-cardiorespiratory-exchange.png',
  'hsc-a22-ventilation-alveoli.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/6fae5b171d9d4661bf810b15d3e399e2_hsc-a22-ventilation-alveoli.png',
  'hsc-a22-physiological-monitoring.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/bd71a04c7cbb052d86f45563809b24ee_hsc-a22-physiological-monitoring.png',
  'hsc-a22-disorder-pathway.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/f02eb345ecc82af013dc915de9ff7deb_hsc-a22-disorder-pathway.png',
  'hsc-a23-ni-hsc-architecture.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/04b925b2d4c4386c5bc982d1f483fa6e_hsc-a23-ni-hsc-architecture.png',
  'hsc-a23-care-planning-barriers.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/5af8a02766d5335510ff6caf924342b0_hsc-a23-care-planning-barriers.png',
  'hsc-a23-quality-assurance.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/86af06967e0cc098284e4822a8280c6f_hsc-a23-quality-assurance.png',
  'hsc-a24-approaches-models.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/bfd7e821ef34f0ee2e47f88270c70009_hsc-a24-approaches-models.png',
  'hsc-a24-activity-planning-cycle.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/8016ba3327ecf7147797c8602765c2c5_hsc-a24-activity-planning-cycle.png',
  'hsc-a24-ni-public-health.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/0f2b41e834d6fe4569dc69ff2f933db6_hsc-a24-ni-public-health.png',
  'hsc-a25-family-structures.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/d3d824d0fa2e1a63bd224e60dcbdcb46_hsc-a25-family-structures.png',
  'hsc-a25-vulnerable-support-tiers.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/6b4a79e6e969212125d152160c0e954f_hsc-a25-vulnerable-support-tiers.png',
  'hsc-a25-family-issues-impact.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/9a5c3ca537b4aa2963d6c9ca6341d720_hsc-a25-family-issues-impact.png',
  'hsc-a26-five-perspectives.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/26d9822b80f4370cac7bd8dc4c23d902_hsc-a26-five-perspectives.png',
  'hsc-a26-therapies-mechanisms.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/89a94a6ad4e57c1080e3c27e064e5ada_hsc-a26-therapies-mechanisms.png',
  'hsc-a26-socioeconomic-biopsychosocial.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/efe484ed4eb0aee36f7c733ccb69d380_hsc-a26-socioeconomic-biopsychosocial.png',
  'hsc-a27-nutrients-drv-energy.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/39c415b293c31f2138ac379b56aa4e45_hsc-a27-nutrients-drv-energy.png',
  'hsc-a27-lifestage-disorders.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/366e1e45791420de75c8d673d93b26f3_hsc-a27-lifestage-disorders.png',
  'hsc-a27-coeliac-villi.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/26c45c27943f0d69402e92f871a464c8_hsc-a27-coeliac-villi.png',
  'hsc-a27-food-safety-4cs.png': 'https://base44.app/api/apps/69418fc30769c7d951368216/files/mp/public/69418fc30769c7d951368216/61f4a202a543144987537eee3f1f1a3c_hsc-a27-food-safety-4cs.png'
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

module.exports = { checkpoint, figure, callout, practice, details };