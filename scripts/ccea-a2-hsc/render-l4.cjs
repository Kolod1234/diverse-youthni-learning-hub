/*
 * CCEA A2 Health & Social Care — Unit A2 4: Public Health and Health Promotion
 */
const H = require('./diagram-helpers.cjs');
const { make, box, title2, sub2, panelHeader, wrap, band, arrow, text, W,
        BLUE, RED, AMBER, GREY, SOFT, GREEN, PURPLE, DARK, TEAL } = H;

function approachesModels() {
  const [, x] = make();
  title2(x, 'Five approaches to health promotion (Ewles and Simnett)');
  sub2(x, 'Choosing and justifying the theoretical approach behind public campaigns and your A2 4 activity');

  const PW = 252, PH = 648, PY = 126, gap = 22, x0 = 54;
  const apps = [
    ['Medical / Preventive', BLUE,
      'Aim: reduce morbidity and premature mortality through medical intervention.',
      'Methods: childhood MMR/HPV vaccination, breast/bowel/cervical screening, statins.',
      'NI example: PHA seasonal flu and HPV school immunisation programmes.',
      'Strength: proven, measurable drop in infectious disease and late cancer.',
      'Limit: expert-led and paternalistic; ignores social roots of ill health.'],
    ['Behaviour Change', PURPLE,
      'Aim: persuade individuals to adopt healthier lifestyles recommended by experts.',
      'Methods: mass-media adverts, stop-smoking clinics, pedometer challenges.',
      'NI example: PHA Choose to Live Better and Stop Smoking NI services.',
      'Strength: clear actionable targets when individuals are ready to change.',
      'Limit: risks victim-blaming if poverty or stress blocks lifestyle change.'],
    ['Educational', TEAL,
      'Aim: provide accurate knowledge and skills so people make informed free choices.',
      'Methods: interactive workshops, leaflets, sugar-cube demos, role-play.',
      'NI example: school PSE workshop on vaping risks or reading food labels.',
      'Strength: respects autonomy; ideal foundation for student A2 4 activities.',
      'Limit: knowledge alone does not guarantee behaviour change (KAP gap).'],
    ['Empowerment', GREEN,
      'Aim: client-centred support helping people identify their own health concerns and confidence.',
      'Methods: peer-support groups, community health champions, motivational coaching.',
      'NI example: Sure Start parent-led breastfeeding and weaning groups.',
      'Strength: builds lasting self-efficacy and addresses priorities users value.',
      'Limit: slow to show statistical outcomes; harder to standardise.'],
    ['Social Change', AMBER,
      'Aim: change physical, economic and legal environments so the healthy choice is the easy choice.',
      'Methods: legislation, taxation, age limits, smoke-free laws, reformulation.',
      'NI example: Smoking (NI) Order 2006 indoor ban; UK Soft Drinks Industry Levy.',
      'Strength: population-wide impact that narrows health inequalities.',
      'Limit: requires political will; critics argue nanny-state intrusion.'],
  ];

  apps.forEach((a, i) => {
    const px = x0 + i * (PW + gap);
    box(x, px, PY, PW, PH, { fill: '#f8fafc', stroke: a[1], lw: 2 });
    panelHeader(x, px + 10, PY + 36, i + 1, a[0], a[1], 16.5);
    let y = wrap(x, a[2], px + 14, px + PW - 14, PY + 78, { size: 14, lh: 20 });
    y = wrap(x, a[3], px + 14, px + PW - 14, y + 14, { size: 14, lh: 20, color: DARK });
    y = wrap(x, a[4], px + 14, px + PW - 14, y + 14, { size: 14, lh: 20, color: a[1], bold: true });
    y = wrap(x, a[5], px + 14, px + PW - 14, y + 14, { size: 13.5, lh: 19, color: GREEN });
    wrap(x, a[6], px + 14, px + PW - 14, y + 14, { size: 13.5, lh: 19, color: RED });
  });

  band(x, 804, 238, 'Linking Ewles and Simnett to Tannahill (1985) three overlapping spheres',
    'Tannahill defines health promotion as the overlap of three spheres: Health Education (matching Educational/Empowerment approaches), Disease Prevention (matching the Medical/Preventive approach, split into primary, secondary screening and tertiary management), and Health Protection (matching Social Change legislation, fiscal policy and workplace safety).',
    { fill: '#eff6ff', stroke: '#93c5fd', headColor: BLUE });
  return { file: 'hsc-a24-approaches-models.png' };
}

function activityPlanningCycle() {
  const [, x] = make();
  title2(x, 'Planning, delivering and evaluating your Unit A2 4 health promotion activity');
  sub2(x, 'Internal assessment workflow: how you design, run and judge a real small-scale activity');

  const PW = 418, PH = 306, r1 = 124, r2 = 488;
  const top = [54, 515, 976], bot = [976, 515, 54];
  const steps = [
    ['Epidemiological rationale', 'Use PHA and NISRA statistics to prove your chosen health issue affects your specific target group in Northern Ireland (for example vaping among 14-year-olds or oral health in P2).', 'Evidence: cite exact NI prevalence rates.', BLUE],
    ['Set SMART objectives', 'Write Specific, Measurable, Achievable, Realistic and Time-bound learning and behavioural objectives tailored to your audience developmental stage.', 'Example: 85% of Year 10 pupils name 3 nicotine risks by session end.', PURPLE],
    ['Design methods & resources', 'Combine active methods (visual demo, myth-buster quiz, scenario cards, take-home wallet card) and complete venue permission, safeguarding and formal risk assessment.', 'Match reading age, attention span and sensory needs.', TEAL],
    ['Prepare evaluation tools', 'Before delivery, construct matched pre-activity and post-activity quiz sheets, a participant feedback survey and a structured observer checklist for the host teacher.', 'Baseline + post-test proves actual knowledge gain!', GREEN],
    ['Deliver the activity', 'Welcome participants, establish ground rules, maintain clear pace, open body language and inclusive questioning, and adapt smoothly if timing or engagement shifts.', 'Record witness testimony and reflective field notes.', AMBER],
    ['Evaluate & improve', 'Compare pre-test and post-test scores against every SMART objective, analyse observer and participant feedback, and propose concrete improvements for future delivery.', 'Distinguish process success from short-term impact.', RED],
  ];

  steps.forEach((s, i) => {
    const px = i < 3 ? top[i] : bot[i - 3];
    const py = i < 3 ? r1 : r2;
    box(x, px, py, PW, PH, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
    panelHeader(x, px + 16, py + 38, i + 1, s[0], s[3], 20);
    let y = wrap(x, s[1], px + 22, px + PW - 22, py + 82, { size: 16, lh: 23 });
    wrap(x, s[2], px + 22, px + PW - 22, y + 14, { size: 15, lh: 21, color: s[3], bold: true });
  });

  arrow(x, top[0] + PW + 4, r1 + 153, top[1] - 4, r1 + 153, { color: GREY, lw: 4 });
  arrow(x, top[1] + PW + 4, r1 + 153, top[2] - 4, r1 + 153, { color: GREY, lw: 4 });
  arrow(x, top[2] + 209, r1 + PH + 4, top[2] + 209, r2 - 4, { color: GREY, lw: 4 });
  arrow(x, bot[0] - 4, r2 + 153, bot[1] + PW + 4, r2 + 153, { color: GREY, lw: 4 });
  arrow(x, bot[1] - 4, r2 + 153, bot[2] + PW + 4, r2 + 153, { color: GREY, lw: 4 });

  band(x, 830, 212, 'Why Stage 4 (Preparing to evaluate BEFORE delivery) is a separate CCEA section',
    'Many students lose marks by only handing out a smiley-face enjoyment sheet at the end. Enjoyment measures satisfaction, not learning. Administering a short 5-question baseline check at the start and the same 5 questions at the end lets you prove quantitatively whether each SMART objective was met.',
    { fill: '#f0fdf4', stroke: '#86efac', headColor: GREEN });
  return { file: 'hsc-a24-activity-planning-cycle.png' };
}

function niPublicHealth() {
  const [, x] = make();
  title2(x, 'Public health governance and health inequalities in Northern Ireland');
  sub2(x, 'How Making Life Better and the Public Health Agency (PHA) tackle the social gradient of health');

  // Left panel: PHA 4 core functions
  box(x, 54, 124, 650, 670, { fill: '#eff6ff', stroke: '#93c5fd', lw: 2.5 });
  text(x, 'Public Health Agency (PHA) four statutory pillars', 379, 162, { size: 21, bold: true, color: BLUE });
  const pillars = [
    ['1. Health protection', 'Surveillance and outbreak control of infectious diseases (meningitis, measles, foodborne illness), immunisation programmes and environmental hazard response.'],
    ['2. Health improvement', 'Commissioning regional campaigns and community programmes on smoking, alcohol/drugs, obesity, breastfeeding, sexual health and suicide prevention (Protect Life 2).'],
    ['3. Population screening', 'Managing quality-assured NI screening programmes: breast, cervical, bowel cancer, abdominal aortic aneurysm (AAA), diabetic eye and antenatal/newborn screening.'],
    ['4. Service development & R&D', 'Providing epidemiological intelligence and clinical/public-health input to SPPG and HSC Trusts so services target areas of highest deprivation.'],
  ];
  let py = 198;
  pillars.forEach(p => {
    box(x, 78, py, 602, 134, { fill: '#ffffff', stroke: '#bfdbfe', lw: 1.5 });
    text(x, p[0], 96, py + 28, { size: 17, bold: true, color: BLUE, align: 'left' });
    wrap(x, p[1], 96, 662, py + 56, { size: 14.5, lh: 21 });
    py += 146;
  });

  // Right panel: Deprivation gap bar comparison + Making Life Better themes
  box(x, 744, 124, 650, 670, { fill: '#fef2f2', stroke: '#fecaca', lw: 2.5 });
  text(x, 'The Northern Ireland deprivation gap (NISRA pattern)', 1069, 162, { size: 21, bold: true, color: RED });
  wrap(x, 'Comparing the 20% most deprived areas with the 20% least deprived areas in Northern Ireland illustrates why lifestyle advice alone cannot close health inequalities:',
    770, 1368, 198, { size: 15, lh: 21 });

  // Horizontal illustrative comparison bars (Healthy life expectancy gap ~12-14 years)
  box(x, 770, 266, 598, 224, { fill: '#ffffff', stroke: '#fca5a5', lw: 1.5 });
  text(x, 'Healthy Life Expectancy (years lived in good health, approximate NI gap)', 1069, 294, { size: 15.5, bold: true, color: DARK });

  text(x, 'Least deprived 20%', 790, 340, { size: 15, bold: true, align: 'left', color: GREEN });
  box(x, 960, 324, 340, 32, { fill: GREEN, stroke: false, r: 6 });
  text(x, '~67 yrs', 1312, 340, { size: 15, bold: true, align: 'left', color: GREEN });

  text(x, 'Most deprived 20%', 790, 392, { size: 15, bold: true, align: 'left', color: RED });
  box(x, 960, 376, 268, 32, { fill: RED, stroke: false, r: 6 });
  text(x, '~53 yrs (~14 yr gap)', 1238, 392, { size: 14.5, bold: true, align: 'left', color: RED });

  wrap(x, 'Most deprived deciles also show higher rates of smoking in pregnancy, premature cardiovascular mortality, dental extractions and suicide.',
    790, 1348, 434, { size: 14.5, lh: 20, color: SOFT });

  box(x, 770, 508, 598, 264, { fill: '#ffffff', stroke: '#fca5a5', lw: 1.5 });
  text(x, 'Making Life Better (NI 6 strategic themes)', 1069, 536, { size: 17, bold: true, color: PURPLE });
  wrap(x, '1. Equipped Throughout Life (early years, Sure Start, education).\n2. Empowering Healthy Living (tobacco, nutrition, activity, mental health).\n3. Creating the Conditions (decent housing, fair work, tackling poverty).\n4. Empowering Communities (asset-based local partnerships).\n5. Developing Collaboration (cross-departmental council, education & housing action).\n6. Governance for Health (equity monitoring across all public policies).',
    792, 1348, 568, { size: 14.5, lh: 22 });

  band(x, 822, 220, 'Connecting macro public health to your micro A2 4 activity',
    'Strong portfolios bridge both levels: show how your small-scale classroom or day-centre activity directly supports a regional Making Life Better theme and a current PHA priority, while acknowledging socio-economic barriers (such as food prices or peer norms) that limit what a single session can achieve.',
    { fill: '#fffbeb', stroke: '#fde68a', headColor: AMBER });
  return { file: 'hsc-a24-ni-public-health.png' };
}

(async () => {
  const done = await H.run([approachesModels, activityPlanningCycle, niPublicHealth]);
  console.log('L4 diagrams:', done);
})();