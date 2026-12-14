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
  'as-psych-charts.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/38cbde9affc4140198f010ca40e7563f_generated_image.png',
  // Lesson 1 page-by-page textbook diagrams
  'as-psych-l1-p1-overview.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/d2c477f790a4e90160f2305e9ec46c0c_generated_image.png',
  'as-psych-l1-p2-evolution.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a5c13970ebee26b750ec96421cc370ce_generated_image.png',
  'as-psych-l1-p5-relationships.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/6d673361ab81028c2ae0d67e05d3d8f9_generated_image.png',
  'as-psych-l1-p6-drug-therapy.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/e19d19b87281424fe3b6124536e1c5d9_generated_image.png',
  'as-psych-l1-p7-drug-eval.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/feb44e8720c97bf6a3453c11da724f89_generated_image.png',
  'as-psych-l1-p8-psychosurgery.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/ab2b5032a84c62f9d460464fd632c6fd_generated_image.png',
  'as-psych-l1-p9-raine-method.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/458019247535d29b1c357713de980bc6_generated_image.png',
  'as-psych-l1-p10-raine-findings.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/1da47939efcbcb13422ad1494cfbaf15_generated_image.png',
  'as-psych-l1-p11-raine-eval.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/e06e07b9b832082979d61fd6794662ed_generated_image.png',
  'as-psych-l1-p13-comparison.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a677f985b5301e72f7eab2da03ae58ae_generated_image.png',
  // Lesson 2 page-by-page textbook diagrams
  'as-psych-l2-p1-origins.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/ccbcf7c8272bd6b9d2ef23907c797aca_generated_image.png',
  'as-psych-l2-p3-tripartite.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/b837dd4078cc670ddc727f6fb744907e_generated_image.png',
  'as-psych-l2-p4-stages.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/24cdadeb7305312ef5b9395f433b3501_generated_image.png',
  'as-psych-l2-p5-relationships.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/740804245582a9af9483e1ab9bc85d20_generated_image.png',
  'as-psych-l2-p6-dreams.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/0634564f9db09dbbecf885c2d86c22c9_generated_image.png',
  'as-psych-l2-p7-psychoanalysis.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/f848fd27db60f7a5a649f6e3333d71ca_generated_image.png',
  'as-psych-l2-p8-bowlby-method.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/87e65b8de8a179bce8380edee69569ca_generated_image.png',
  'as-psych-l2-p9-bowlby-findings.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/b0b52d271b4899e23522a2ac5373c187_generated_image.png',
  'as-psych-l2-p10-bowlby-eval.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/29a2623e67429e91d9d9a85e9c4b4326_generated_image.png',
  'as-psych-l2-p11-eval.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/f05ce295bf0546aa20c0fcb64352fbc7_generated_image.png',
  'as-psych-l2-p13-case.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/34470ed1406bd85bbf87bd37e4fd69ff_generated_image.png',
  // Lesson 3 page-by-page textbook diagrams
  'as-psych-l3-p1-revolution.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/939e8a289efff409d5f0e038cda850ab_generated_image.png',
  'as-psych-l3-p2-assumptions.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/2222eaa9e06ad507ddacb4e65468417e_generated_image.png',
  'as-psych-l3-p4-operant.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/10811716159817d217f5d1078f5f6b3f_generated_image.png',
  'as-psych-l3-p5-relationships.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/3bce7b99b444ad95aefbd05011697971_generated_image.png',
  'as-psych-l3-p6-sd.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a5c18ea79083258f3cb97c22e1cb1849_generated_image.png',
  'as-psych-l3-p7-aversion.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/e7595c031c2439622787070b2627a1ac_generated_image.png',
  'as-psych-l3-p8-albert-method.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/14a2c8f148744a7fc00c4c4a4bcacdec_generated_image.png',
  'as-psych-l3-p9-albert-gen.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/aea8bca7b8f3e43e13078a728c9ec8af_generated_image.png',
  'as-psych-l3-p10-albert-eval.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/8db11dff84e8b166f5d733f4fe35a445_generated_image.png',
  'as-psych-l3-p11-eval.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/3b178e1038527e58ebdd935b0c4b0d5c_generated_image.png',
  'as-psych-l3-p13-hierarchy.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/92be9c20ac2bf49f42e16c6205160ae0_generated_image.png',
  // Lesson 4 page-by-page textbook diagrams
  'as-psych-l4-p1-inference.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/68815e4b806fee857c4cd8b6a499537e_generated_image.png',
  'as-psych-l4-p3-schemas.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/783522ce7ed6a842c2104d19825aab1f_generated_image.png',
  'as-psych-l4-p4-relationships.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/39cbfdaef7d3efb873471b7e4710ed70_generated_image.png',
  'as-psych-l4-p5-beck-cbt.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/10e0cd9cbfad6090efa4d20afc96937d_generated_image.png',
  'as-psych-l4-p6-ellis-rebt.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/e423a61e16ab16d35a389f5ac4dd84a7_generated_image.png',
  'as-psych-l4-p7-loftus-exp1.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/37779f4b6bf5a783636d496c75dd339c_generated_image.png',
  'as-psych-l4-p8-loftus-exp2.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/a347ead8935ef641e735f82f433509e1_generated_image.png',
  'as-psych-l4-p9-loftus-eval.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/377f7542a13615205bbc0eee15e72d5a_generated_image.png',
  'as-psych-l4-p10-eval.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/aa33ee5834d0bd4939f7f3002fa67e00_generated_image.png',
  'as-psych-l4-p13-cbt-vs-rebt.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/810445ce2fee639cde2241b14dae2b66_generated_image.png',
  // Lesson 5 + shared verified research-methods & scientific-spectrum diagrams
  'as-psych-l5-p6-qolt.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/7a6ca546d5fae6917ae0fd954bc7a860_generated_image.png',
  'as-psych-l5-p8-myers-diener.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/80300e5f1a849c7b755aabceaa110b1f_generated_image.png',
  'as-psych-approaches-spectrum.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/e94527293726338f2378861d60c3c833_generated_image.png',
  'as-psych-l9-hypotheses.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/41acdafc8680b079693b2be5ca8792c8_generated_image.png',
  'as-psych-l9-controls-ethics.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/dfdd880f2debfb1ab580523cf3f7965d_generated_image.png',
  'as-psych-l9-methods-overview.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/769f1edc57280dcb7e1ea4b9d0b6e936_generated_image.png',
  'as-psych-l10-levels-descriptives.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/87c8285b37365b27e8da735a62a33b75_generated_image.png',
  'as-psych-l10-distributions.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/c5906a2f9429ba06322b71fc340ea763_generated_image.png',
  'as-psych-l10-reliability-validity.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/eb22cda1df9db87283312f9d0b38f505_generated_image.png',
  'as-psych-l10-design-blueprint.png': 'https://media.base44.com/images/public/69418fc30769c7d951368216/0212848eaf3356fd7a923dd9f4bbd8c2_generated_image.png'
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