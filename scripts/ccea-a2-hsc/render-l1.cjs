/*
 * CCEA A2 Health & Social Care — Unit A2 1: Applied Research
 * Renders 3 high-resolution PNG diagrams.
 */
const H = require('./diagram-helpers.cjs');
const { make, box, title2, sub2, panelHeader, wrap, band, arrow, text, W,
        BLUE, RED, AMBER, GREY, SOFT, GREEN, PURPLE, DARK, TEAL } = H;

function portfolioPipeline() {
  const [, x] = make();
  title2(x, 'CCEA Unit A2 1: Five-stage applied research portfolio pathway');
  sub2(x, 'Internal portfolio route: how each section builds logically towards evidence-based recommendations');

  const PW = 418, PH = 310, r1 = 124, r2 = 490;
  const top = [54, 515, 976], bot = [976, 515, 54];
  const steps = [
    ['Select topic and aims', 'Choose a focused health, social care or early years issue. Write a clear rationale, aim and testable hypothesis or research questions.', 'Checklist: specific client group + measurable focus.', BLUE],
    ['Literature review', 'Search credible secondary sources (PHA, NISRA, RQIA, DoH NI, peer-reviewed studies). Compare findings, spot gaps and cite using Harvard style.', 'Checklist: synthesise themes rather than list summaries.', PURPLE],
    ['Plan and pilot methods', 'Select quantitative or qualitative tools (questionnaire, interview, observation), choose a sampling strategy, pilot the tool and refine unclear items.', 'Checklist: secure informed consent and UK GDPR safeguards.', TEAL],
    ['Collect primary data', 'Administer refined instruments ethically. Protect anonymity, avoid leading prompts, and uphold every participant right to withdraw without penalty.', 'Checklist: keep raw anonymised tally sheets for audit.', GREEN],
    ['Present and analyse', 'Display quantitative results in titled tables and charts (mean, mode, percentages) and code qualitative themes. Link directly back to secondary literature.', 'Checklist: compare where primary and secondary data agree.', AMBER],
    ['Evaluate and recommend', 'Critique reliability, validity, sample bias and researcher effects. Propose realistic, cost-aware recommendations for named practitioners or settings.', 'Checklist: tie every recommendation to an actual finding.', RED],
  ];
  steps.forEach((s, i) => {
    const px = i < 3 ? top[i] : bot[i - 3];
    const py = i < 3 ? r1 : r2;
    box(x, px, py, PW, PH, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
    panelHeader(x, px + 16, py + 38, i + 1, s[0], s[3], 21);
    let y = wrap(x, s[1], px + 22, px + PW - 22, py + 82, { size: 17, lh: 24 });
    wrap(x, s[2], px + 22, px + PW - 22, y + 16, { size: 15, lh: 21, color: s[3], bold: true });
  });
  arrow(x, top[0] + PW + 4, r1 + 155, top[1] - 4, r1 + 155, { color: GREY, lw: 4 });
  arrow(x, top[1] + PW + 4, r1 + 155, top[2] - 4, r1 + 155, { color: GREY, lw: 4 });
  arrow(x, top[2] + 209, r1 + PH + 4, top[2] + 209, r2 - 4, { color: GREY, lw: 4 });
  arrow(x, bot[0] - 4, r2 + 155, bot[1] + PW + 4, r2 + 155, { color: GREY, lw: 4 });
  arrow(x, bot[1] - 4, r2 + 155, bot[2] + PW + 4, r2 + 155, { color: GREY, lw: 4 });

  band(x, 836, 206, 'Moderator priority: the golden thread across all five portfolio sections',
    'Top-band CCEA portfolios maintain one coherent golden thread: the research aim shapes the literature review themes, those themes generate the primary questionnaire or interview items, the analysis compares primary findings directly with the reviewed sources, and every recommendation solves a gap exposed by your own data.',
    { fill: '#fffbeb', stroke: '#fde68a', headColor: AMBER });
  return { file: 'hsc-a21-portfolio-pipeline.png' };
}

function samplingMethods() {
  const [, x] = make();
  title2(x, 'Probability versus non-probability sampling in care research');
  sub2(x, 'Choosing a defensible sampling technique and evaluating representativeness in Unit A2 1');

  box(x, 54, 120, 650, 676, { fill: '#eff6ff', stroke: '#93c5fd', lw: 2 });
  text(x, 'Probability (random) sampling', 379, 158, { size: 23, bold: true, color: BLUE });
  text(x, 'Every member of the target population has a known, non-zero chance of selection', 379, 190, { size: 15, color: SOFT });

  const prob = [
    ['Simple random', 'Assign every person on a complete sampling frame a number and draw via random number generator. Unbiased, but requires a full register of service users.'],
    ['Systematic', 'Select every nth person (for example every 5th outpatient on a clinic list) from a random start. Fast and structured, though periodic list patterns can skew selection.'],
    ['Stratified', 'Divide the population into relevant subgroups (such as age bands or HSC Trust areas) and sample randomly in exact population proportions. Highest representativeness.'],
  ];
  let yL = 232;
  prob.forEach((p, idx) => {
    box(x, 80, yL, 598, 170, { fill: '#ffffff', stroke: '#bfdbfe', lw: 2 });
    panelHeader(x, 96, yL + 34, idx + 1, p[0], BLUE, 20);
    wrap(x, p[1], 102, 658, yL + 74, { size: 16, lh: 23 });
    yL += 184;
  });

  box(x, 744, 120, 650, 676, { fill: '#f5f3ff', stroke: '#c4b5fd', lw: 2 });
  text(x, 'Non-probability sampling', 1069, 158, { size: 23, bold: true, color: PURPLE });
  text(x, 'Used when no full sampling frame exists or when studying specialist/hard-to-reach groups', 1069, 190, { size: 15, color: SOFT });

  const nonProb = [
    ['Opportunity (convenience)', 'Recruit whoever is available and willing at the time (such as sixth-form peers or day-centre attendees). Practical for student portfolios, but prone to volunteer and location bias.'],
    ['Purposive', 'Deliberately select individuals with specific expertise or lived experience (such as two registered social workers or dementia carers). Rich insight, low generalisability.'],
    ['Snowball', 'Initial participants refer further hidden or stigmatised contacts (such as informal young carers). Essential for hidden groups, though networks share similar views.'],
  ];
  let yR = 232;
  nonProb.forEach((p, idx) => {
    box(x, 770, yR, 598, 170, { fill: '#ffffff', stroke: '#ddd6fe', lw: 2 });
    panelHeader(x, 786, yR + 34, idx + 1, p[0], PURPLE, 20);
    wrap(x, p[1], 792, 1348, yR + 74, { size: 16, lh: 23 });
    yR += 184;
  });

  band(x, 824, 218, 'Ethical and practical reality in student A2 1 portfolios',
    'Most CCEA A2 1 candidates use opportunity or purposive sampling of 15 to 30 accessible adult participants because UK GDPR and safeguarding rules prevent students accessing confidential HSC patient registers. You gain full evaluation credit by naming this limitation honestly and explaining how sample size and volunteer bias restrict wider generalisation.',
    { fill: '#f0fdf4', stroke: '#86efac', headColor: GREEN });
  return { file: 'hsc-a21-sampling-methods.png' };
}

function triangulationAnalysis() {
  const [, x] = make();
  title2(x, 'Methodological triangulation in data analysis');
  sub2(x, 'Combining secondary literature, quantitative patterns and qualitative meaning for robust conclusions');

  const cols = [54, 515, 976], PW = 418, PY = 130, PH = 470;
  const cards = [
    ['Secondary literature', BLUE,
      'What it supplies: regional and national benchmarks from NISRA, PHA, RQIA inspections and peer-reviewed studies.',
      'Example: Carers NI reports 72% of unpaid carers experience anxiety or sleep loss due to waiting times for respite.',
      'Limit alone: broad regional statistics may not reflect local community nuances or recent Trust changes.'],
    ['Quantitative primary data', TEAL,
      'What it supplies: numerical frequencies, percentages, averages and bar/pie charts from closed and Likert questionnaire items.',
      'Example: 16 out of 20 surveyed local respondents (80%) rated respite awareness as poor or very poor.',
      'Limit alone: shows how many people hold a view, but hides the personal reasons behind their answers.'],
    ['Qualitative primary data', PURPLE,
      'What it supplies: rich verbatim quotes, lived feelings and contextual explanations from open questions or semi-structured interviews.',
      'Example: Interviewee B explained that application forms felt jargon-heavy and stigmatising during crisis.',
      'Limit alone: small sample and subjective interpretation risk researcher bias without numerical backing.'],
  ];
  cards.forEach((c, i) => {
    const px = cols[i];
    box(x, px, PY, PW, PH, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
    panelHeader(x, px + 16, PY + 40, i + 1, c[0], c[1], 21);
    let y = wrap(x, c[2], px + 22, px + PW - 22, PY + 88, { size: 16, lh: 23 });
    y = wrap(x, c[3], px + 22, px + PW - 22, y + 18, { size: 16, lh: 23, color: DARK });
    wrap(x, c[4], px + 22, px + PW - 22, y + 18, { size: 15, lh: 22, color: RED });
  });

  arrow(x, 263, PY + PH + 6, 560, 668, { color: BLUE, lw: 4 });
  arrow(x, 724, PY + PH + 6, 724, 668, { color: TEAL, lw: 4 });
  arrow(x, 1185, PY + PH + 6, 888, 668, { color: PURPLE, lw: 4 });

  box(x, 180, 672, W - 360, 146, { fill: '#ecfdf5', stroke: '#6ee7b7', lw: 3 });
  text(x, 'Triangulated conclusion and evidence-based recommendation', W / 2, 706, { size: 22, bold: true, color: GREEN });
  wrap(x, 'When your 80% questionnaire statistic agrees with Carers NI regional data AND your interview quotes explain why forms deter uptake, your conclusion has high credibility and justifies recommending a plain-English Carer Navigator pack at GP surgeries.',
    210, W - 210, 742, { size: 16, lh: 23, align: 'center' });

  band(x, 846, 196, 'Key distinction: validity versus reliability in your evaluation',
    'Reliability asks whether repeating your questionnaire next month would yield consistent scores (helped by standardised closed questions). Validity asks whether your tool genuinely measured the truth of what you intended (helped by piloting, anonymity to reduce social desirability bias, and open qualitative follow-ups).',
    { fill: '#eff6ff', stroke: '#93c5fd', headColor: BLUE });
  return { file: 'hsc-a21-triangulation-analysis.png' };
}

(async () => {
  const done = await H.run([portfolioPipeline, samplingMethods, triangulationAnalysis]);
  console.log('L1 diagrams:', done);
})();