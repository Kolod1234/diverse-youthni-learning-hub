/*
 * CCEA A2 Health & Social Care — Unit A2 6: Understanding Human Behaviour (2h Exam)
 */
const H = require('./diagram-helpers.cjs');
const { make, box, title2, sub2, panelHeader, wrap, band, text, W,
        BLUE, RED, AMBER, GREY, SOFT, GREEN, PURPLE, DARK, TEAL } = H;

function fivePerspectives() {
  const [, x] = make();
  title2(x, 'The five psychological perspectives in CCEA Unit A2 6');
  sub2(x, 'Key theorists, core concepts and explanations of behaviour and personality');

  const PW = 252, PH = 656, PY = 124, gap = 22, x0 = 54;
  const persp = [
    ['Psychodynamic', PURPLE,
      'Theorists: Sigmund Freud; Erik Erikson.',
      'Core concepts: unconscious mind; id (pleasure), ego (reality), superego (morality); oral, anal, phallic, latency & genital stages;Erikson 8 psychosocial crises.',
      'Key mechanisms: unresolved childhood conflict, fixation and ego defence mechanisms (repression, denial, projection, displacement).',
      'Debate: psychic determinism; rich clinical case insight, but unfalsifiable concepts.'],
    ['Behaviourist & SLT', BLUE,
      'Theorists: Ivan Pavlov, B.F. Skinner, Albert Bandura.',
      'Core concepts: all behaviour is learned from the environment (tabula rasa); observable stimulus-response links and social modelling.',
      'Key mechanisms: Pavlov classical conditioning (UCS, UCR, NS, CS, CR); Skinner positive/negative reinforcement vs punishment; Bandura vicarious reinforcement.',
      'Debate: environmental determinism; lab precision, but ignores biology and conscious thought.'],
    ['Cognitive', TEAL,
      'Theorists: Aaron Beck, Albert Ellis, Jean Piaget, George Kelly.',
      'Core concepts: the mind as an information processor; internal schemas, attributions and beliefs filter how events are experienced.',
      'Key mechanisms: Beck negative cognitive triad (self, world, future) & cognitive distortions; Ellis ABC model (Activating event -> irrational Belief -> Consequence).',
      'Debate: soft determinism; strong empirical therapies, but unclear if faulty thoughts cause or follow low mood.'],
    ['Humanistic', GREEN,
      'Theorists: Carl Rogers, Abraham Maslow.',
      'Core concepts: conscious free will, holism, subjective phenomenology and innate drive towards personal growth.',
      'Key mechanisms: Maslow hierarchy of needs up to self-actualisation; Rogers self-concept vs ideal self (incongruence), conditions of worth vs unconditional positive regard.',
      'Debate: anti-reductionist & empowering, but culturally individualistic and hard to measure except via Rogers Q-sort.'],
    ['Biological', RED,
      'Theorists: Hans Selye (stress GAS), genetic & neurochemical researchers.',
      'Core concepts: behaviour, mood and personality stem from genes, brain structure, neurotransmitters and hormones.',
      'Key mechanisms: twin/family concordance; low serotonin/noradrenaline in depression; high dopamine in psychosis; ANS adrenaline & HPA cortisol in chronic stress.',
      'Debate: biological determinism & reductionism; objective scans/assays, yet correlation is not causation.'],
  ];

  persp.forEach((p, i) => {
    const px = x0 + i * (PW + gap);
    box(x, px, PY, PW, PH, { fill: '#f8fafc', stroke: p[1], lw: 2 });
    panelHeader(x, px + 10, PY + 36, i + 1, p[0], p[1], 17.5);
    let y = wrap(x, p[2], px + 14, px + PW - 14, PY + 78, { size: 14, lh: 20, bold: true, color: p[1] });
    y = wrap(x, p[3], px + 14, px + PW - 14, y + 12, { size: 13.8, lh: 19.5, color: DARK });
    y = wrap(x, p[4], px + 14, px + PW - 14, y + 12, { size: 13.8, lh: 19.5 });
    wrap(x, p[5], px + 14, px + PW - 14, y + 12, { size: 13.5, lh: 19, color: AMBER, bold: true });
  });

  band(x, 808, 234, 'Exam rule: keep each perspective specialist vocabulary strictly separate',
    'CCEA mark schemes penalise mixing terminology across perspectives. Use UCS/CS/reinforcement ONLY for Behaviourist answers, schemas/cognitive triad/ABC ONLY for Cognitive answers, id/ego/defence mechanisms ONLY for Psychodynamic answers, congruence/conditions of worth/Q-sort ONLY for Humanistic answers, and neurotransmitters/genes/cortisol ONLY for Biological answers.',
    { fill: '#fffbeb', stroke: '#fde68a', headColor: AMBER });
  return { file: 'hsc-a26-five-perspectives.png' };
}

function therapiesMechanisms() {
  const [, x] = make();
  title2(x, 'Clinical interventions derived from psychological perspectives');
  sub2(x, 'Named techniques, clinical procedures and two-sided evaluation for 15 and 18 mark essays');

  const cols = [54, 744], PW = 650, bH = 326;
  const items = [
    ['1. Behaviourist: Systematic Desensitisation & Token Economy', BLUE, '#eff6ff', '#93c5fd',
      'Mechanism: Systematic desensitisation (Wolpe) counter-conditions phobias via 3 steps: progressive muscle relaxation, co-constructing an anxiety hierarchy, and gradual exposure using reciprocal inhibition. Token economy (Skinner) awards secondary reinforcers (tokens/stickers) exchanged for primary rewards.',
      'Evaluation: fast, structured and effective for specific phobias and ward/classroom routines, without drug side effects; however, token gains may not generalise outside the setting and ignore underlying trauma.'],
    ['2. Cognitive: Beck CBT & Ellis REBT', TEAL, '#f0fdfa', '#5eead4',
      'Mechanism: CBT identifies automatic negative thoughts in the cognitive triad, tests them via Socratic questioning, thought diaries and behavioural experiments (cognitive restructuring). REBT extends ABC to Dispute (empirical/logical) and build Effective new beliefs.',
      'Evaluation: strong NICE evidence base and lower relapse than drugs alone because clients keep lifelong coping skills; however, requires cognitive insight, homework commitment and 6 to 20 sessions (waiting lists).'],
    ['3. Humanistic: Rogers Person-Centred Counselling & Q-Sort', GREEN, '#f0fdf4', '#86efac',
      'Mechanism: non-directive talking therapy providing three core conditions: accurate empathy, congruence (genuineness) and unconditional positive regard (UPR) to dissolve conditions of worth. Progress tracked objectively using Stephenson/Rogers Q-sort cards (self vs ideal self).',
      'Evaluation: deeply respectful of care values, dignity and autonomy in bereavement or mild-to-moderate distress; ineffective for acute psychosis or crisis where directive clinical protection is needed.'],
    ['4. Biological & Psychodynamic: SSRIs, ECT & Psychoanalysis', RED, '#fef2f2', '#fca5a5',
      'Mechanism: SSRIs (fluoxetine) block presynaptic reuptake of serotonin to raise synaptic levels; ECT passes brief current under anaesthetic for severe treatment-resistant depression; Psychoanalysis uses free association, dream analysis and transference to bring unconscious conflict into ego awareness.',
      'Evaluation: SSRIs are accessible and stabilise severe neurochemical depression to enable talking therapy, but carry side effects (nausea, insomnia, withdrawal) and treat symptoms rather than social causes; psychoanalysis is lengthy and costly.'],
  ];

  items.forEach((it, idx) => {
    const px = cols[idx % 2];
    const py = idx < 2 ? 124 : 472;
    box(x, px, py, PW, bH, { fill: it[2], stroke: it[3], lw: 2 });
    text(x, it[0], px + 22, py + 34, { size: 17.5, bold: true, color: it[1], align: 'left' });
    let y = wrap(x, it[4], px + 22, px + PW - 22, py + 66, { size: 14.5, lh: 21 });
    wrap(x, it[5], px + 22, px + PW - 22, y + 12, { size: 14.5, lh: 21, color: DARK, bold: true });
  });

  band(x, 824, 218, 'Avoiding the Level 2 ceiling in CCEA Unit A2 6 extended essays',
    'When a 15-mark or 18-mark question asks you to explain how a perspective accounts for a behaviour AND evaluate its therapeutic intervention (or discuss advantages and disadvantages), addressing only one half caps your mark at Level 2 (roughly half marks). Always plan two balanced halves before writing.',
    { fill: '#fef2f2', stroke: '#fca5a5', headColor: RED });
  return { file: 'hsc-a26-therapies-mechanisms.png' };
}

function socioeconomicBiopsychosocial() {
  const [, x] = make();
  title2(x, 'Socio-economic factors, life events and holistic biopsychosocial care');
  sub2(x, 'Connecting wider social determinants to psychological theories and QWC essay structure');

  // Left: Socio-economic factors web
  box(x, 54, 124, 650, 670, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
  text(x, 'Socio-economic & environmental influences on behaviour', 379, 162, { size: 20, bold: true, color: BLUE });

  const factors = [
    ['Income, poverty & debt', 'Chronic financial strain triggers HPA-axis cortisol elevation (biological), learned helplessness and negative future schemas (cognitive), and blocks Maslow safety/esteem needs.'],
    ['Employment vs unemployment', 'Redundancy removes latent benefits of work (routine, social contact, status, identity: Jahoda), increasing depression, anxiety and maladaptive alcohol coping.'],
    ['Housing & neighbourhood', 'Overcrowding, damp, noise and high crime heighten autonomic hyperarousal, disrupt sleep and expose young people to antisocial role models (Bandura SLT).'],
    ['Education, culture & peers', 'Low educational attainment narrows health literacy and job control; peer norms, bullying, discrimination and Brown & Harris vulnerability factors (lack of confiding partner) amplify stress.'],
  ];
  let fy = 198;
  factors.forEach((f, idx) => {
    box(x, 78, fy, 602, 136, { fill: '#ffffff', stroke: '#cbd5e1', lw: 1.5 });
    panelHeader(x, 94, fy + 32, idx + 1, f[0], [BLUE, PURPLE, TEAL, AMBER][idx], 17.5);
    wrap(x, f[1], 98, 662, fy + 66, { size: 14.5, lh: 20.5 });
    fy += 146;
  });

  // Right: 4-step QWC Level 4 Essay Blueprint
  box(x, 744, 124, 650, 670, { fill: '#f0fdf4', stroke: '#86efac', lw: 2.5 });
  text(x, 'Level 4 QWC extended essay blueprint (15 or 18 marks)', 1069, 162, { size: 20, bold: true, color: GREEN });

  const steps = [
    ['1. Precise theoretical framing (AO1)', 'Define the exact perspective, name the theorist (such as Beck, Skinner or Rogers) and use specialist vocabulary accurately in your opening paragraph.'],
    ['2. Contextual case application (AO2)', 'Link every theoretical mechanism directly to the named service user age, symptoms, family life and socio-economic context in the question stem.'],
    ['3. Balanced two-sided evaluation (AO3)', 'Weigh clinical strengths (speed, empirical support, empowerment) against limitations (reductionism, side effects, relapse, compliance, waiting lists, ethics).'],
    ['4. Reasoned synoptic judgement (QWC)', 'Write coherent, well-punctuated paragraphs (never bullet lists) concluding why an eclectic biopsychosocial package (such as SSRIs + CBT + debt/carer support) works best.'],
  ];
  let sy = 198;
  steps.forEach((s, idx) => {
    box(x, 768, sy, 602, 136, { fill: '#ffffff', stroke: '#bbf7d0', lw: 1.5 });
    text(x, s[0], 788, sy + 28, { size: 17, bold: true, color: GREEN, align: 'left' });
    wrap(x, s[1], 788, 1352, sy + 58, { size: 14.5, lh: 21 });
    sy += 146;
  });

  band(x, 822, 220, 'Stress reactivity: Holmes and Rahe (1967) plus Lazarus cognitive appraisal',
    'Life events (bereavement, divorce, job loss, moving into residential care) accumulate stress units on the Social Readjustment Rating Scale, activating Selye General Adaptation Syndrome (alarm, resistance, exhaustion). Yet two people react differently because primary/secondary cognitive appraisal, social support and socio-economic buffers mediate impact.',
    { fill: '#eff6ff', stroke: '#93c5fd', headColor: BLUE });
  return { file: 'hsc-a26-socioeconomic-biopsychosocial.png' };
}

(async () => {
  const done = await H.run([fivePerspectives, therapiesMechanisms, socioeconomicBiopsychosocial]);
  console.log('L6 diagrams:', done);
})();