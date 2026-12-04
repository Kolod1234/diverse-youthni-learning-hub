/*
 * CCEA A2 Health & Social Care — Unit A2 2: Body Systems and Physiological Disorders
 * Strictly Circulatory & Respiratory systems + Physiological Monitoring + Disorders.
 */
const H = require('./diagram-helpers.cjs');
const { make, box, title2, sub2, panelHeader, wrap, band, arrow, line, circle, text, W,
        BLUE, RED, AMBER, GREY, SOFT, GREEN, PURPLE, DARK, TEAL } = H;

function cardiorespiratoryExchange() {
  const [, x] = make();
  title2(x, 'Double circulation and alveolar-capillary gas exchange');
  sub2(x, 'CCEA Unit A2 2: linking pulmonary ventilation, pulmonary circulation and systemic tissue delivery');

  // Top lungs/alveolus box
  box(x, 420, 122, 608, 190, { fill: '#ecfeff', stroke: '#06b6d4', lw: 3 });
  text(x, 'Lungs and Alveoli (Pulmonary Gas Exchange)', 724, 154, { size: 21, bold: true, color: TEAL });
  wrap(x, 'Millions of alveoli provide huge surface area, moist one-cell-thick squamous epithelium and dense capillary beds. Oxygen diffuses into blood; carbon dioxide diffuses out down steep partial-pressure gradients.',
    448, 1000, 190, { size: 16, lh: 23, align: 'center' });

  // Heart left (Right side of heart anatomically = deoxygenated) & right (Left side of heart = oxygenated)
  box(x, 120, 380, 520, 250, { fill: '#eff6ff', stroke: BLUE, lw: 3 });
  text(x, 'Right Side of Heart (Deoxygenated)', 380, 414, { size: 21, bold: true, color: BLUE });
  wrap(x, '1. Superior and inferior venae cavae empty low-oxygen blood into the Right Atrium.\n2. Blood passes through the tricuspid valve into the Right Ventricle.\n3. Right Ventricle pumps blood past the pulmonary semilunar valve into the Pulmonary Artery at moderate pressure to protect delicate alveolar capillaries.',
    146, 614, 452, { size: 15.5, lh: 22 });

  box(x, 808, 380, 520, 250, { fill: '#fef2f2', stroke: RED, lw: 3 });
  text(x, 'Left Side of Heart (Oxygenated)', 1068, 414, { size: 21, bold: true, color: RED });
  wrap(x, '4. Pulmonary Vein returns bright oxygenated blood from lungs to the Left Atrium.\n5. Blood flows through the bicuspid (mitral) valve into the thick-walled Left Ventricle.\n6. Muscular Left Ventricle contracts powerfully past the aortic semilunar valve into the Aorta to supply the whole body.',
    834, 1302, 452, { size: 15.5, lh: 22 });

  // Septum label between heart boxes
  box(x, 658, 462, 132, 86, { fill: '#f1f5f9', stroke: GREY, lw: 2 });
  text(x, 'Muscular', 724, 492, { size: 16, bold: true, color: DARK });
  text(x, 'Septum', 724, 518, { size: 16, bold: true, color: DARK });

  // Systemic tissues box
  box(x, 420, 696, 608, 136, { fill: '#f0fdf4', stroke: GREEN, lw: 3 });
  text(x, 'Systemic Capillaries and Respiring Body Cells', 724, 728, { size: 21, bold: true, color: GREEN });
  wrap(x, 'Oxyhaemoglobin dissociates to release O2 for aerobic respiration in mitochondria (glucose + O2 -> CO2 + H2O + ATP). Waste CO2 enters plasma as hydrogencarbonate ions.',
    448, 1000, 762, { size: 15.5, lh: 22, align: 'center' });

  // Connecting circulation arrows
  arrow(x, 380, 376, 480, 316, { color: BLUE, lw: 4 });
  text(x, 'Pulmonary artery (low O2)', 290, 344, { size: 15, bold: true, color: BLUE });

  arrow(x, 968, 316, 1068, 376, { color: RED, lw: 4 });
  text(x, 'Pulmonary vein (high O2)', 1162, 344, { size: 15, bold: true, color: RED });

  arrow(x, 1068, 634, 968, 692, { color: RED, lw: 4 });
  text(x, 'Aorta & systemic arteries', 1170, 666, { size: 15, bold: true, color: RED });

  arrow(x, 480, 692, 380, 634, { color: BLUE, lw: 4 });
  text(x, 'Systemic veins & venae cavae', 274, 666, { size: 15, bold: true, color: BLUE });

  band(x, 862, 182, 'Why double circulation matters in Unit A2 2',
    'Separating deoxygenated and oxygenated blood across the septum lets the right ventricle pump gently to fragile lung capillaries while the thicker left ventricle generates high systemic blood pressure (~120/80 mmHg) to deliver oxygen rapidly to brain and skeletal muscle.',
    { fill: '#eff6ff', stroke: '#93c5fd', headColor: BLUE });
  return { file: 'hsc-a22-cardiorespiratory-exchange.png' };
}

function physiologicalMonitoring() {
  const [, x] = make();
  title2(x, 'Monitoring physiological status: resting, exercise and recovery');
  sub2(x, 'Standardised measurement of the four CCEA A2 2 physiological indicators');

  const cols = [54, 396, 738, 1080], PW = 314, PY = 122, PH = 356;
  const cards = [
    ['Pulse rate', RED, 'Adult rest: 60 to 100 bpm',
      'Apparatus: radial artery palpation (index/middle fingers, never thumb) or finger pulse oximeter.',
      'Exercise change: rises rapidly via sympathetic Sinoatrial Node stimulation to boost cardiac output.'],
    ['Blood pressure', BLUE, 'Adult rest: ~120/80 mmHg',
      'Apparatus: digital or manual sphygmomanometer cuff at heart level on upper arm; seated 5 min rest.',
      'Exercise change: systolic rises sharply (up to 160 to 180 mmHg) while diastolic stays steady or dips slightly.'],
    ['Breathing rate', TEAL, 'Adult rest: 12 to 20 / min',
      'Apparatus: unobtrusive visual count of chest rises over 60 seconds so the subject does not alter breathing.',
      'Exercise change: rises in rate and tidal depth as medulla oblongata detects rising blood CO2 (chemoreceptors).'],
    ['Peak flow (PEFR)', PURPLE, 'Adult rest: ~400 to 650 L/min',
      'Apparatus: Wright peak flow meter with clean disposable mouthpiece, standing upright, best of 3 maximal blows.',
      'Clinical note: matched to age, sex and height chart; drops sharply if exercise-induced bronchospasm narrows airways.'],
  ];
  cards.forEach((c, i) => {
    const px = cols[i];
    box(x, px, PY, PW, PH, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
    panelHeader(x, px + 14, PY + 36, i + 1, c[0], c[1], 19);
    text(x, c[2], px + PW / 2, PY + 76, { size: 16, bold: true, color: c[1] });
    let y = wrap(x, c[3], px + 18, px + PW - 18, PY + 112, { size: 15, lh: 21 });
    wrap(x, c[4], px + 18, px + PW - 18, y + 14, { size: 15, lh: 21, color: DARK });
  });

  // Plotted recovery graph in lower panel
  const GX = 120, GY = 528, GW = 1220, GH = 290;
  box(x, 54, 502, W - 108, 344, { fill: '#ffffff', stroke: '#cbd5e1', lw: 2 });
  text(x, 'Typical pulse rate response to 3-minute step test: trained vs untrained individual', W / 2, 532, { size: 20, bold: true, color: DARK });

  const x0 = 150, y0 = 790, x1 = 1320, y1 = 568;
  // Shaded exercise window
  box(x, x0 + 180, y1, 240, y0 - y1, { fill: '#fef3c7', stroke: '#fcd34d', lw: 1, r: 0 });
  text(x, '3-min exercise', x0 + 300, y1 + 20, { size: 15, bold: true, color: AMBER });

  line(x, x0, y0, x1, y0, { color: DARK, lw: 2.5 });
  line(x, x0, y0, x0, y1, { color: DARK, lw: 2.5 });

  // Y-axis ticks (60 to 160 bpm)
  [60, 80, 100, 120, 140, 160].forEach(bpm => {
    const py = y0 - ((bpm - 60) / 100) * (y0 - y1);
    line(x, x0 - 6, py, x1, py, { color: '#e2e8f0', lw: 1 });
    text(x, String(bpm), x0 - 28, py, { size: 14, color: SOFT, align: 'right' });
  });
  text(x, 'Heart rate (bpm)', 78, (y0 + y1) / 2, { size: 15, bold: true, color: DARK });

  // Time points (min): Rest, End Ex, +1, +2, +3, +5, +8
  const labels = ['Rest', 'Start', 'End Ex', '+1 min', '+2 min', '+3 min', '+5 min', '+8 min'];
  const xs = [x0 + 40, x0 + 180, x0 + 420, x0 + 570, x0 + 720, x0 + 870, x0 + 1040, x0 + 1210];
  labels.forEach((lb, idx) => text(x, lb, xs[idx], y0 + 24, { size: 14, color: SOFT }));

  const plotCurve = (vals, col) => {
    x.beginPath();
    vals.forEach((v, idx) => {
      const py = y0 - ((v - 60) / 100) * (y0 - y1);
      if (idx === 0) x.moveTo(xs[idx], py); else x.lineTo(xs[idx], py);
    });
    x.strokeStyle = col;
    x.lineWidth = 4;
    x.stroke();
    vals.forEach((v, idx) => {
      const py = y0 - ((v - 60) / 100) * (y0 - y1);
      circle(x, xs[idx], py, 5, { fill: col, stroke: '#ffffff', lw: 2 });
    });
  };
  plotCurve([78, 78, 154, 134, 116, 102, 88, 79], RED);
  plotCurve([62, 62, 126, 94, 74, 64, 62, 62], GREEN);

  // Legend
  line(x, 930, 578, 975, 578, { color: RED, lw: 4 });
  text(x, 'Untrained (higher peak, slower recovery)', 988, 578, { size: 15, bold: true, color: RED, align: 'left' });
  line(x, 930, 606, 975, 606, { color: GREEN, lw: 4 });
  text(x, 'Aerobically trained (higher stroke volume, rapid recovery)', 988, 606, { size: 15, bold: true, color: GREEN, align: 'left' });

  band(x, 868, 176, 'Controlling variables and safety in your A2 2 practical investigation',
    'Screen participants first with a Physical Activity Readiness Questionnaire (PAR-Q), standardise pre-test rest (5 minutes seated, no caffeine or nicotine for 2 hours), use identical step height and cadence, and record recovery at fixed 1-minute intervals until all four readings return to baseline.',
    { fill: '#f0fdf4', stroke: '#86efac', headColor: GREEN });
  return { file: 'hsc-a22-physiological-monitoring.png' };
}

function disorderPathway() {
  const [, x] = make();
  title2(x, 'Investigating circulatory and respiratory disorders in Unit A2 2');
  sub2(x, 'Comparing a respiratory disorder (Asthma) and a circulatory disorder (Coronary Heart Disease)');

  // Two large side-by-side comparison columns
  const cols = [54, 744], PW = 650, PY = 122, PH = 678;
  const data = [
    ['Respiratory: Chronic Bronchial Asthma', TEAL, '#f0fdfa', '#99f6e4', [
      ['Causes & triggers', 'Genetic atopy combined with environmental triggers: house-dust mite, pollen, pet dander, cold air, viral infections, tobacco smoke and exercise.'],
      ['Pathophysiology', 'Chronic airway inflammation, bronchial smooth-muscle bronchospasm, mucosal oedema and excess thick mucus narrow bronchioles and trap air.'],
      ['Signs vs symptoms', 'Signs (objective): expiratory wheeze, tachypnoea, PEFR <75% predicted, SpO2 drop (<92% in severe attack). Symptoms (subjective): chest tightness, dyspnoea, night cough.'],
      ['Diagnosis & care', 'Peak flow diary (diurnal variability >20%), spirometry (FEV1/FVC <0.70 reversible with bronchodilator), FeNO test. Stepwise care: blue salbutamol reliever, brown corticosteroid preventer, spacer technique and Personal Asthma Action Plan.'],
    ]],
    ['Circulatory: Coronary Heart Disease (CHD)', RED, '#fef2f2', '#fecaca', [
      ['Causes & risk factors', 'Non-modifiable (age, male sex, family history) plus modifiable: hypertension, high LDL cholesterol, smoking, physical inactivity, obesity and poorly controlled diabetes.'],
      ['Pathophysiology', 'Endothelial damage allows lipid plaques (atheroma) to narrow coronary arteries (atherosclerosis), causing myocardial ischaemia (angina) or plaque rupture and thrombus (myocardial infarction).'],
      ['Signs vs symptoms', 'Signs (objective): ST-segment changes on 12-lead ECG, raised serum troponin, hypertension, pallor/diaphoresis. Symptoms (subjective): central crushing chest pain radiating to left arm/jaw, breathlessness.'],
      ['Diagnosis & care', 'ECG, blood lipid/troponin profile, exercise tolerance test, coronary angiography. Care: GTN spray, statins, antiplatelets (aspirin), ACE inhibitors, beta-blockers, PCI stenting/CABG surgery and phase 1 to 4 cardiac rehabilitation.'],
    ]],
  ];

  data.forEach((d, idx) => {
    const px = cols[idx];
    box(x, px, PY, PW, PH, { fill: d[2], stroke: d[3], lw: 2.5 });
    panelHeader(x, px + 18, PY + 38, idx + 1, d[0], d[1], 21);
    let yy = PY + 78;
    d[4].forEach(sec => {
      box(x, px + 20, yy, PW - 40, 140, { fill: '#ffffff', stroke: d[3], lw: 1.5 });
      text(x, sec[0], px + 36, yy + 26, { size: 17, bold: true, color: d[1], align: 'left' });
      wrap(x, sec[1], px + 36, px + PW - 36, yy + 54, { size: 14.5, lh: 20 });
      yy += 150;
    });
  });

  band(x, 824, 218, 'Holistic impact on the service user (PIES + financial and family effects)',
    'A2 2 marks reward holistic analysis beyond biology: physical fatigue and mobility limits restrict work and schooling (intellectual/financial); fear of a sudden asthma attack or second heart attack fuels anxiety and loss of confidence (emotional); and avoiding smoky venues, sport or cold air can cause social isolation unless supported by respiratory/cardiac specialist nurses.',
    { fill: '#fffbeb', stroke: '#fde68a', headColor: AMBER });
  return { file: 'hsc-a22-disorder-pathway.png' };
}

(async () => {
  const done = await H.run([cardiorespiratoryExchange, physiologicalMonitoring, disorderPathway]);
  console.log('L2 diagrams:', done);
})();