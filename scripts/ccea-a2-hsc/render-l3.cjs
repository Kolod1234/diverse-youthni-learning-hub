/*
 * CCEA A2 Health & Social Care — Unit A2 3: Providing Services (Compulsory 2h Exam)
 */
const H = require('./diagram-helpers.cjs');
const { make, box, title2, sub2, panelHeader, wrap, band, arrow, text, W,
        BLUE, RED, AMBER, GREY, SOFT, GREEN, PURPLE, DARK, TEAL } = H;

function niHscArchitecture() {
  const [, x] = make();
  title2(x, 'Northern Ireland Health and Social Care structure (current governance)');
  sub2(x, 'Integrated health and social care under the Health and Social Care (Reform) Act (NI) 2009 and 2022 SPPG reform');

  // Top tier: Department of Health + SPPG + PHA
  box(x, 260, 118, 928, 148, { fill: '#eff6ff', stroke: BLUE, lw: 3 });
  text(x, 'Department of Health (NI) + Strategic Planning and Performance Group (SPPG)', 724, 148, { size: 20, bold: true, color: BLUE });
  wrap(x, 'Sets legislation, strategic policy (Delivering Together; Making Life Better) and overall HSC funding. Since April 2022, SPPG inside the Department replaced the former Health and Social Care Board to plan, commission and hold Trusts accountable alongside the Public Health Agency (PHA) and Area Integrated Partnership Boards.',
    290, 1158, 178, { size: 14.5, lh: 20, align: 'center' });

  // Middle tier: 3 delivery sectors
  const cols = [54, 515, 976], PW = 418, PY = 314, PH = 278;
  const delivery = [
    ['Statutory HSC Trusts (x6)', BLUE,
      'Five geographical integrated Trusts (Belfast, Northern, South Eastern, Southern, Western) plus the NI Ambulance Service (NIAS) and GP Primary Care.',
      'Deliver acute hospitals, community nursing, social work, mental health and statutory residential/domiciliary care free at the point of clinical need.'],
    ['Voluntary / Third Sector', GREEN,
      'Not-for-profit charities and community groups (such as Age NI, Mencap NI, Action Mental Health, Praxis Care, Barnardo NI).',
      'Contracted by SPPG/Trusts and funded by donations to provide specialist advocacy, day support, befriending, supported living and agile community innovation.'],
    ['Private & Informal Sectors', PURPLE,
      'Private for-profit providers supply the majority of NI nursing/residential care beds and contracted domiciliary hours (or self-funded care).',
      'Informal unpaid family and neighbour carers provide the largest everyday care volume, supported under the Carers and Direct Payments Act (NI) 2002.'],
  ];
  delivery.forEach((d, i) => {
    const px = cols[i];
    box(x, px, PY, PW, PH, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
    panelHeader(x, px + 16, PY + 38, i + 1, d[0], d[1], 19);
    let y = wrap(x, d[2], px + 22, px + PW - 22, PY + 82, { size: 15.5, lh: 22 });
    wrap(x, d[3], px + 22, px + PW - 22, y + 14, { size: 15.5, lh: 22, color: DARK });
  });

  arrow(x, 520, 268, 263, 310, { color: BLUE, lw: 3.5 });
  arrow(x, 724, 268, 724, 310, { color: BLUE, lw: 3.5 });
  arrow(x, 928, 268, 1185, 310, { color: BLUE, lw: 3.5 });

  // Bottom tier: Independent Regulation & Advocacy
  box(x, 54, 634, 650, 178, { fill: '#fef2f2', stroke: '#fca5a5', lw: 2.5 });
  text(x, 'RQIA (Regulation and Quality Improvement Authority)', 379, 668, { size: 19, bold: true, color: RED });
  wrap(x, 'Independent statutory regulator: registers care homes, agencies and clinics; carries out unannounced inspections against Minimum Care Standards; publishes reports and issues Failure to Comply notices or closure orders.',
    80, 678, 702, { size: 15.5, lh: 22 });

  box(x, 744, 634, 650, 178, { fill: '#f0fdfa', stroke: '#5eead4', lw: 2.5 });
  text(x, 'PCC (Patient and Client Council) & Workforce Regulators', 1069, 668, { size: 19, bold: true, color: TEAL });
  wrap(x, 'PCC provides an independent voice, public engagement and free complaints advocacy for service users (it does NOT inspect or close homes). NISCC, NMC, GMC and HCPC regulate individual staff conduct and fitness to practise.',
    770, 1368, 702, { size: 15.5, lh: 22 });

  band(x, 842, 198, 'Exam alert: do not confuse RQIA, PCC and NISCC in Unit A2 3',
    'CCEA examiners report frequent mark loss when students muddle statutory bodies: SPPG/DoH plans and funds services; RQIA inspects and enforces facility standards; NISCC/NMC/HCPC register and discipline individual staff; and the Patient and Client Council (PCC) supports and represents service users making complaints.',
    { fill: '#fffbeb', stroke: '#fde68a', headColor: AMBER });
  return { file: 'hsc-a23-ni-hsc-architecture.png' };
}

function carePlanningBarriers() {
  const [, x] = make();
  title2(x, 'The care planning cycle and overcoming barriers to access');
  sub2(x, 'How practitioners assess holistic PIES needs and dismantle obstacles for the pre-release client group');

  // Top: 5-step horizontal Care Planning Cycle
  const cw = 250, ch = 224, cy = 124, gap = 24, xStart = 54;
  const stages = [
    ['Referral', 'Self-referral, GP, hospital discharge, school or family carer alerts Trust single point of entry.', BLUE],
    ['Assessment', 'Holistic PIES & risk assessment (UNOCINI for children; Single Assessment Tool for adults) with user & carer.', PURPLE],
    ['Care Plan', 'Agree SMART goals, named keyworker, Direct Payments or commissioned care package, and crisis contacts.', TEAL],
    ['Implement', 'Multidisciplinary delivery across statutory, voluntary and private staff upholding NISCC care values.', GREEN],
    ['Monitor & Review', 'Ongoing monitoring plus scheduled formal review (or early review if needs deteriorate) to adapt care.', AMBER],
  ];
  stages.forEach((s, i) => {
    const px = xStart + i * (cw + gap);
    box(x, px, cy, cw, ch, { fill: '#f8fafc', stroke: s[2], lw: 2.5 });
    panelHeader(x, px + 12, cy + 34, i + 1, s[0], s[2], 18);
    wrap(x, s[1], px + 16, px + cw - 16, cy + 74, { size: 14.5, lh: 21 });
    if (i < 4) arrow(x, px + cw + 3, cy + ch / 2, px + cw + gap - 3, cy + ch / 2, { color: GREY, lw: 3 });
  });

  // Bottom grid: 6 Barriers + Solutions
  text(x, 'Six categories of access barriers and practical service solutions', W / 2, 392, { size: 22, bold: true, color: DARK });
  const bCols = [54, 515, 976], bW = 418, bH = 186;
  const barriers = [
    ['Geographical & transport', 'Rural isolation in Fermanagh/Tyrone, poor bus links. Solution: mobile screening vans, Disability Action/community transport, home visits and telehealth.', BLUE],
    ['Physical & environmental', 'Steps, heavy doors, narrow corridors, poor signage. Solution: DDA 1995 reasonable adjustments, ramps, lifts, hoists, dementia-friendly contrasting signage.', TEAL],
    ['Sensory & communication', 'Deafness, sight loss, aphasia, non-English speaker, jargon. Solution: hearing loops, BSL/ISL interpreters, regional HSC interpreting service, Easy-Read.', PURPLE],
    ['Psychological & stigma', 'Fear of diagnosis, embarrassment, mental health stigma or fear of losing children/independence. Solution: confidential drop-ins, peer mentors, empathetic keyworker.', RED],
    ['Financial costs', 'Travel fares, unpaid time off work, childcare, residential top-ups. Solution: Hospital Travel Costs Scheme, evening/weekend clinics, welfare rights advice.', AMBER],
    ['Resource & waiting lists', 'Staff shortages, delayed domiciliary packages, lack of awareness. Solution: risk-prioritised triage, voluntary-sector bridging support, outreach leaflets.', GREEN],
  ];
  barriers.forEach((b, i) => {
    const px = bCols[i % 3];
    const py = i < 3 ? 426 : 630;
    box(x, px, py, bW, bH, { fill: '#ffffff', stroke: '#cbd5e1', lw: 2 });
    text(x, b[0], px + 20, py + 30, { size: 18, bold: true, color: b[2], align: 'left' });
    wrap(x, b[1], px + 20, px + bW - 20, py + 62, { size: 15, lh: 21 });
  });

  band(x, 842, 198, 'Applying this to your A2 3 pre-release case study',
    'Never write a generic list of barriers in the A2 3 exam. Always anchor every barrier and solution directly to the pre-release client group: for example, dementia-friendly signage and carer respite for older adults, or BSL/Makaton and SEN statements for children with disabilities.',
    { fill: '#eff6ff', stroke: '#93c5fd', headColor: BLUE });
  return { file: 'hsc-a23-care-planning-barriers.png' };
}

function qualityAssurance() {
  const [, x] = make();
  title2(x, 'Quality assurance mechanisms in health, social care and early years');
  sub2(x, 'Internal governance and external scrutiny working together to protect vulnerable service users');

  const cols = [54, 515, 976], PW = 418, PY = 126, PH = 668;
  const panels = [
    ['Statutory facility inspection', RED,
      'Lead body: RQIA under the HPSS (Quality, Improvement and Regulation) (NI) Order 2003 (and Trust Early Years Teams for childminders/daycare).',
      'How it works: assesses whether care is Safe, Effective, Compassionate and Well-led via unannounced inspections, record audits and resident/family interviews.',
      'Enforcement powers: Improvement Notices, Failure to Comply Notices, conditions on registration, prosecution or urgent cancellation of registration.',
      'Limitation: snapshot effect on inspection day and resource stretch across hundreds of providers.'],
    ['Workforce & clinical standards', BLUE,
      'Lead bodies: NISCC (social care workers/managers), NMC (nurses/midwives), GMC (doctors), HCPC (OTs, physios, paramedics, SLTs) plus NICE/RQIA clinical guidelines.',
      'How it works: mandatory AccessNI enhanced vetting, compulsory registration, Standards of Conduct and Practice, annual CPD logs and revalidation.',
      'Enforcement powers: Fitness to Practise panels can issue warnings, conditions of practice, suspension or permanent removal (striking off) from the register.',
      'Limitation: relies on employers and colleagues reporting poor practice promptly rather than covering up.'],
    ['Internal QA & user voice', GREEN,
      'Internal tools: staff induction, regular 1-to-1 supervision and appraisal, clinical audit, medication/safeguarding policies, whistleblowing protection (Public Interest Disclosure NI Order 1998).',
      'Service-user voice: HSC Complaints Procedure, satisfaction surveys, service-user forums, independent advocates and the Patient and Client Council (PCC).',
      'Escalation: unresolved HSC complaints escalate to the Northern Ireland Public Services Ombudsman (NIPSO) for independent investigation.',
      'Limitation: vulnerable users may fear reprisal when complaining without independent advocacy.'],
  ];

  panels.forEach((p, i) => {
    const px = cols[i];
    box(x, px, PY, PW, PH, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
    panelHeader(x, px + 16, PY + 38, i + 1, p[0], p[1], 19);
    let y = wrap(x, p[2], px + 22, px + PW - 22, PY + 84, { size: 15.5, lh: 22 });
    y = wrap(x, p[3], px + 22, px + PW - 22, y + 16, { size: 15.5, lh: 22, color: DARK });
    y = wrap(x, p[4], px + 22, px + PW - 22, y + 16, { size: 15.5, lh: 22, color: p[1] });
    wrap(x, p[5], px + 22, px + PW - 22, y + 16, { size: 15, lh: 21, color: AMBER, bold: true });
  });

  band(x, 822, 220, 'Lessons from serious care inquiries (such as Dunmurry Manor and Muckamore Abbey)',
    'High-band A2 3 essays evaluate why quality assurance sometimes fails in practice: closed workplace cultures, chronic understaffing, agency turnover and ignored family concerns can mask institutional abuse. Effective QA therefore requires combining unannounced RQIA inspections with open whistleblowing cultures and independent advocacy.',
    { fill: '#fef2f2', stroke: '#fca5a5', headColor: RED });
  return { file: 'hsc-a23-quality-assurance.png' };
}

(async () => {
  const done = await H.run([niHscArchitecture, carePlanningBarriers, qualityAssurance]);
  console.log('L3 diagrams:', done);
})();