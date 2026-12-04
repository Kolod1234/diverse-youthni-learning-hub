/*
 * CCEA A2 Health & Social Care — Unit A2 5: Supporting the Family
 */
const H = require('./diagram-helpers.cjs');
const { make, box, title2, sub2, panelHeader, wrap, band, text, W,
        BLUE, RED, AMBER, GREY, SOFT, GREEN, PURPLE, DARK, TEAL } = H;

function familyStructures() {
  const [, x] = make();
  title2(x, 'Contemporary family structures and drivers of change');
  sub2(x, 'CCEA Unit A2 5: recognising diverse household forms in modern Northern Ireland');

  const cols = [54, 515, 976], PW = 418, bH = 210;
  const types = [
    ['Nuclear & Cohabiting', 'Two adult partners (married, civil partners or cohabiting) raising biological or adopted children in one household. Still common in NI, though marriage occurs later.', BLUE],
    ['Lone-Parent Family', 'One parent living with dependent children following separation, divorce, bereavement or choice. Higher risk of income and childcare pressure despite strong parent-child bonds.', PURPLE],
    ['Reconstituted (Blended)', 'Formed when separated or widowed partners re-partner, bringing step-parents and step-siblings together. Requires negotiating boundaries, loyalty and contact routines.', TEAL],
    ['Extended & Beanpole', 'Horizontal/vertical extended kin sharing care, or multi-generational beanpole families (fewer siblings, longer-living grandparents providing vital informal childcare).', GREEN],
    ['Same-Sex Parent Family', 'Female or male couples raising children via adoption, fostering, fertility treatment or prior relationships, legally equalised in NI through civil partnership and marriage reforms.', AMBER],
    ['Adoptive, Foster & Kinship', 'Statutory foster/adoptive placements or grandparents/aunts providing kinship care when birth parents face crisis, regulated under the Children (NI) Order 1995.', RED],
  ];
  types.forEach((t, i) => {
    const px = cols[i % 3];
    const py = i < 3 ? 124 : 352;
    box(x, px, py, PW, bH, { fill: '#f8fafc', stroke: t[2], lw: 2 });
    panelHeader(x, px + 14, py + 34, i + 1, t[0], t[2], 19);
    wrap(x, t[1], px + 20, px + PW - 20, py + 74, { size: 15.5, lh: 22 });
  });

  box(x, 54, 586, W - 108, 224, { fill: '#eff6ff', stroke: '#93c5fd', lw: 2 });
  text(x, 'Six demographic, legal and socio-economic drivers reshaping families in Northern Ireland', W / 2, 618, { size: 20, bold: true, color: BLUE });
  wrap(x, '1. Female education & employment: economic independence delays first childbirth and increases dual-earner demand for formal and grandparent childcare.\n2. Secularisation & changing norms: declining stigma around cohabitation, lone parenthood and divorce.\n3. Legal reforms: Matrimonial Causes (NI) Order 1978, Civil Partnership Act 2004, same-sex marriage in NI (2020) and adoption equality.\n4. Ageing population: rising life expectancy creates the sandwich generation caring simultaneously for children and frail older parents.\n5. Cost of living & housing: young adults remain in the parental home longer (boomerang generation), and smaller family sizes lower fertility rates.\n6. Migration & cultural diversity: growing newcomer communities enrich multi-generational and transnational family networks across NI.',
    84, W - 84, 652, { size: 15, lh: 23 });

  band(x, 834, 208, 'Sociological balance in Unit A2 5: structure matters less than family functioning',
    'While Functionalists (Murdock; Parsons) viewed the nuclear family as uniquely suited to primary socialisation and emotional stabilisation, feminist and Rapoport family-diversity perspectives emphasise that children and vulnerable adults thrive in any family structure where warmth, safety, adequate income and accessible support exist.',
    { fill: '#f0fdf4', stroke: '#86efac', headColor: GREEN });
  return { file: 'hsc-a25-family-structures.png' };
}

function vulnerableSupportTiers() {
  const [, x] = make();
  title2(x, 'Multi-sector support for families and vulnerable members in NI');
  sub2(x, 'Combining statutory HSC duties, voluntary charities, financial benefits and informal networks');

  const cols = [54, 515, 976], PW = 418, PY = 126, PH = 666;
  const tiers = [
    ['Statutory HSC & State Benefits', BLUE,
      'Early years & children: Health Visitors (Healthy Child, Healthy Future), Sure Start (0 to 4 in deprived wards), Family Intervention Teams, Educational Psychologists and UNOCINI family support plans.',
      'Disability & older adults: Social work care packages, OT home adaptations, day centres, short-break/respite beds, Memory Clinics and Carer Assessments (Carers and Direct Payments Act NI 2002).',
      'Financial safety net (DfC): Universal Credit, Child Benefit, DLA (under 16), PIP (16 to pension age), Attendance Allowance (pension age+) and Carer Allowance.',
      'Evaluation: legal entitlement and clinical expertise, but strict eligibility thresholds and long waiting lists.'],
    ['Voluntary & Community Sector', GREEN,
      'Children & parenting: Barnardo NI, Action for Children, Parenting NI (helpline and parenting programmes), NSPCC and Home-Start NI volunteer home visiting.',
      'Illness, disability & ageing: Mencap NI, Autism NI, Age NI, Alzheimer Society NI, Action Mental Health and Marie Curie nursing.',
      'Crisis & loss: Women Aid NI (24hr Domestic and Sexual Abuse Helpline & refuges), Simon Community NI, Trussell Trust/SVP food support and Cruse Bereavement Support.',
      'Evaluation: non-stigmatising, rapid, user-led peer warmth; however, short-term grant funding creates postcode lottery gaps.'],
    ['Informal & Private Provision', PURPLE,
      'Informal family, friends & neighbours: emotional reassurance, school-run help, meal preparation, personal care and medication prompts around the clock.',
      'Impact on unpaid carers: high satisfaction from keeping loved ones at home, balanced against physical back strain, sleep deprivation, lost earnings and carer burnout.',
      'Private sector: registered childminders, private day nurseries, private domiciliary agencies and residential/nursing homes (often purchased via Trust Direct Payments).',
      'Evaluation: flexible and familiar, but private fees exclude low-income families unless subsidised.'],
  ];

  tiers.forEach((t, i) => {
    const px = cols[i];
    box(x, px, PY, PW, PH, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
    panelHeader(x, px + 16, PY + 38, i + 1, t[0], t[1], 18.5);
    let y = wrap(x, t[2], px + 20, px + PW - 20, PY + 84, { size: 15, lh: 21.5 });
    y = wrap(x, t[3], px + 20, px + PW - 20, y + 15, { size: 15, lh: 21.5, color: DARK });
    y = wrap(x, t[4], px + 20, px + PW - 20, y + 15, { size: 15, lh: 21.5, color: t[1] });
    wrap(x, t[5], px + 20, px + PW - 20, y + 15, { size: 14.5, lh: 21, color: AMBER, bold: true });
  });

  band(x, 820, 222, 'How vulnerable members needs are met inside the family first (PIES)',
    'In your A2 5 portfolio, always explain how the family itself meets a vulnerable member Physical (nutrition, warmth, personal care), Intellectual (language play, homework, cognitive stimulation), Emotional (secure attachment, dignity, reassurance) and Social (inclusion, routines, cultural identity) needs before showing how external agencies step in when family capacity is stretched.',
    { fill: '#fffbeb', stroke: '#fde68a', headColor: AMBER });
  return { file: 'hsc-a25-vulnerable-support-tiers.png' };
}

function familyIssuesImpact() {
  const [, x] = make();
  title2(x, 'Analysing significant family issues and multi-agency responses');
  sub2(x, 'Pathways of impact on family functioning, vulnerable members and safeguarding in Unit A2 5');

  const cols = [54, 744], PW = 650, bH = 326;
  const issues = [
    ['1. Poverty, debt & poor housing', BLUE, '#eff6ff', '#93c5fd',
      'Pathway of impact: low wages, benefit delays or job loss force heat-or-eat trade-offs; damp, overcrowded housing worsens childhood asthma; parental chronic stress strains relationships; children miss school trips and quiet study space.',
      'Multi-agency response: DfC Make the Call benefit uptake, Free School Meals & uniform grants, Sure Start, NI Housing Executive repairs/rehousing, Christians Against Poverty & foodbanks.'],
    ['2. Domestic abuse (Domestic Abuse & Civil Proceedings Act NI 2021)', RED, '#fef2f2', '#fca5a5',
      'Pathway of impact: physical violence and coercive control erode victim self-esteem, financial autonomy and health; children witnessing abuse suffer trauma, hypervigilance, attachment disruption and behavioural or academic Regression.',
      'Multi-agency response: PSNI Domestic Abuse officers, MARAC high-risk conferences, Women Aid / Men Advisory Project refuges, Non-Molestation Orders, Operation Encompass school alerts & Gateway social work.'],
    ['3. Parental substance or alcohol misuse', PURPLE, '#f5f3ff', '#c4b5fd',
      'Pathway of impact: unpredictable routines, diverted household income, emotional unavailability, unsafe supervision and parentification (older children acting as hidden young carers for siblings and parent).',
      'Multi-agency response: Trust Community Addiction Teams, Hidden Harm strategy, Barnardo Young Carers service, Harm Reduction support and UNOCINI child-in-need or child-protection plans.'],
    ['4. Family breakdown, chronic illness & bereavement', TEAL, '#f0fdfa', '#5eead4',
      'Pathway of impact: separation or bereavement brings acute grief, household income drop, home/school moves and loyalty conflict; diagnosis of dementia or severe disability creates anticipatory grief and 24-hour care fatigue.',
      'Multi-agency response: Family Mediation NI, Relate NI, Cruse Bereavement Support, school counselling, Hospice/Macmillan family support and statutory short-break respite care.'],
  ];

  issues.forEach((it, idx) => {
    const px = cols[idx % 2];
    const py = idx < 2 ? 124 : 472;
    box(x, px, py, PW, bH, { fill: it[2], stroke: it[3], lw: 2 });
    text(x, it[0], px + 22, py + 34, { size: 18, bold: true, color: it[1], align: 'left' });
    let y = wrap(x, it[4], px + 22, px + PW - 22, py + 68, { size: 15, lh: 21.5 });
    wrap(x, it[5], px + 22, px + PW - 22, y + 14, { size: 15, lh: 21.5, color: DARK, bold: true });
  });

  band(x, 824, 218, 'Avoiding deterministic generalisations in Unit A2 5',
    'Never assume that lone parenthood, poverty or illness automatically produces poor parenting. Highlight protective resilience factors: a warm consistent caregiver, extended grandparent support, early non-judgemental Sure Start or Family Hub engagement, and adequate financial entitlements buffer vulnerable members from long-term harm.',
    { fill: '#f0fdf4', stroke: '#86efac', headColor: GREEN });
  return { file: 'hsc-a25-family-issues-impact.png' };
}

(async () => {
  const done = await H.run([familyStructures, vulnerableSupportTiers, familyIssuesImpact]);
  console.log('L5 diagrams:', done);
})();