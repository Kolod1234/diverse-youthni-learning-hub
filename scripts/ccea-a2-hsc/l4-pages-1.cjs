/*
 * CCEA A2 Health & Social Care - Unit A2 4: Public Health and Health Promotion
 * Pages 1 to 11 of 22. Concepts, prevention levels, models/approaches, NI priorities,
 * health inequalities, PHA/Making Life Better, NI campaign critiques and HBM.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 4: upstream public health and your practical portfolio',
    content: String.raw`
<p>Suppose a cardiothoracic surgeon in Belfast performs thirty coronary bypass operations a year, saving thirty lives one operating table at a time. Meanwhile, clean-air legislation, Northern Ireland's 2006 indoor smoking ban, school HPV vaccination and community stop-smoking workshops prevent <em>thousands</em> of citizens ever needing that operating table in the first place. That upstream population focus is the heart of <strong>public health and health promotion</strong>.</p>
<h4>Assessment structure and specification map for Unit A2 4</h4>
<p>CCEA Unit A2 4 is an <strong>internally assessed portfolio</strong> (optional for Single Award; compulsory for Double Award). What makes Unit A2 4 uniquely practical is that you both investigate regional public health policy <em>and</em> <strong>plan, deliver and evaluate your own real small-scale health promotion activity</strong> with a chosen target group.</p>
<p>Across our 22 pages, we cover all five CCEA portfolio sections in full specification depth:</p>
<ol>
<li><strong>Public health and health promotion in Northern Ireland:</strong> definitions, historical origins, current epidemiological priorities, socio-economic inequalities, <em>Making Life Better</em> and multi-agency roles led by the <strong>Public Health Agency (PHA)</strong>.</li>
<li><strong>Approaches and models of health promotion:</strong> Ewles &amp; Simnett's five approaches, Fear Arousal, Tannahill's model, Beattie's typology, Becker's Health Belief Model, Prochaska &amp; DiClemente's Stages of Change, and critical evaluation of real NI campaigns.</li>
<li><strong>Planning a health promotion activity:</strong> rationale, target-group profile, SMART objectives, age-matched methods/resources, permissions, safeguarding and formal risk assessment.</li>
<li><strong>Preparing to evaluate the activity:</strong> designing baseline/post-test and process/observer tools <em>before</em> delivery.</li>
<li><strong>Carrying out and evaluating the activity:</strong> inclusive delivery, quantitative/qualitative evaluation and justified improvements.</li>
</ol>` +
    checkpoint(
      'What practical component must every candidate carry out and evidence inside their CCEA Unit A2 4 portfolio?',
      [
        { label: 'Measuring resting and post-exercise blood pressure and peak flow on two athletes', correct: false, feedback: 'Not quite. Physiological step-test monitoring belongs to Unit A2 2 (Body Systems and Physiological Disorders).' },
        { label: 'Planning, delivering and evaluating a real small-scale health promotion activity tailored to a specific target group', correct: true, feedback: 'Exactly right! Unit A2 4 requires candidates to investigate NI public health priorities and then plan, prepare evaluation tools for, deliver and critically evaluate an original health promotion activity.' },
        { label: 'Sitting a 2-hour external pre-release examination', correct: false, feedback: 'Not quite. That is Unit A2 3; Unit A2 4 is an internally assessed portfolio.' },
        { label: 'Inspecting a commercial nursing home kitchen for HACCP compliance', correct: false, feedback: 'Not quite. Food-safety inspection belongs to Environmental Health Officers studied in Unit A2 7.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Defining health, public health and the WHO Ottawa Charter (1986)',
    content: String.raw`
<p>Open Section 1 of your portfolio with authoritative, critically evaluated definitions rather than everyday dictionary meanings:</p>
<ul>
<li><strong>Health (World Health Organization, 1948):</strong> <em>"a state of complete physical, mental and social well-being and not merely the absence of disease or infirmity."</em> Praise its holistic recognition of mental and social dimensions alongside biology, while noting <strong>David Seedhouse's (1986)</strong> critique that the word <em>"complete"</em> is utopian: someone managing well-controlled asthma or a wheelchair user working full-time would be labelled "unhealthy" under a literal reading, whereas Seedhouse defines health pragmatically as having the <em>foundations for achievement</em> of realistic personal potential!</li>
<li><strong>Public Health (Sir Donald Acheson, 1988):</strong> <em>"the science and art of preventing disease, prolonging life and promoting health through the organised efforts of society"</em>, spanning collective infrastructure (sanitation, food law, clean air), clinical protection (vaccination, screening) and tackling poverty.</li>
<li><strong>Health Promotion (WHO Ottawa Charter, 1986):</strong> <em>"the process of enabling people to increase control over, and to improve, their health"</em> across <strong>five action areas</strong>: (1) building healthy public policy (smoke-free laws, sugar levy); (2) creating supportive physical/social environments; (3) strengthening community action; (4) developing personal skills (health literacy); and (5) reorienting health services upstream from acute cure toward prevention.</li>
</ul>` +
    practice(
      'Contrast a purely negative/biomedical definition of health ("not having an illness") with the WHO (1948) holistic definition, and state one limitation of the WHO definition.',
      '<p>A negative biomedical definition views health narrowly as the absence of diagnosed physical pathology or symptoms, overlooking severe loneliness, poor housing or anxiety. Conversely, the WHO (1948) definition is positive and holistic, integrating physical, mental and social well-being. Its primary limitation (highlighted by Seedhouse and Huber) is that demanding "complete" well-being across all three domains simultaneously is unrealistic in an ageing population where millions live fulfilling, independent lives alongside stable chronic conditions.</p>'
    )
  },

  {
    order: 3,
    title: 'Historical milestones and Primary, Secondary and Tertiary disease prevention',
    content: String.raw`
<p>How did public health evolve from cleaning Victorian open sewers to tackling teenage vaping and obesity today? Trace the historical arc and the three clinical levels of prevention:</p>
<h4>From sanitary reform to the epidemiological transition</h4>
<p>In industrialising 19th-century cities, infectious epidemics (cholera, typhoid, tuberculosis, scarlet fever) killed half of working-class children before age five. <strong>Edwin Chadwick's (1842)</strong> report proved filthy overcrowded slums drove premature mortality, leading to the <strong>Public Health Act 1848</strong> (clean piped water, municipal sewers, refuse collection). In <strong>1854, Dr John Snow</strong> plotted Soho cholera deaths on a street map to pinpoint the contaminated Broad Street water pump before germ theory was even accepted, founding modern <strong>epidemiology</strong>! Across the 20th century, sanitation, mass childhood immunisation, antibiotics and the 1948 NHS triggered the <strong>epidemiological transition</strong>: infectious killers receded in the UK, replaced by chronic <strong>non-communicable diseases (NCDs)</strong> — cardiovascular disease, cancers, Type 2 diabetes, COPD and mental ill-health — shaped by lifestyle and socio-economic inequality.</p>
<h4>Distinguishing Primary, Secondary and Tertiary prevention</h4>
<ul>
<li><strong>Primary prevention:</strong> acts <em>before biological onset</em> to stop disease ever starting in healthy individuals (MMR, HPV and RSV immunisations; pre-conception folic acid; 2006 indoor smoking ban; fluoridated toothpaste).</li>
<li><strong>Secondary prevention:</strong> detects asymptomatic or pre-clinical disease <em>early</em> via <strong>population screening</strong> so prompt treatment halts progression and improves survival (cervical HPV/smear screening ages 25–64; breast mammography ages 50–70; bowel FIT home kit ages 60–74; newborn blood-spot heel-prick test; abdominal aortic aneurysm ultrasound at 65).</li>
<li><strong>Tertiary prevention:</strong> clinical rehabilitation and self-management in <em>established</em> chronic disease to prevent complications, relapse or disability (Phase 3 cardiac rehab post-MI; annual diabetic retinal/foot checks; pulmonary rehab in COPD).</li>
</ul>` +
    practice(
      'Classify each of the following Northern Ireland initiatives as Primary, Secondary or Tertiary prevention and explain why: (a) PHA bowel cancer FIT home-testing kit for adults aged 60 to 74; (b) Year 9 school HPV vaccination; (c) Phase 3 cardiac rehabilitation exercise classes after coronary stenting.',
      '<p>(a) <strong>Secondary prevention:</strong> detects occult blood from early asymptomatic polyps or early-stage colorectal cancer so treatment begins before spread. (b) <strong>Primary prevention:</strong> stimulates active immunity against Human Papillomavirus before exposure, preventing cervical and head/neck cancers from ever developing. (c) <strong>Tertiary prevention:</strong> supports patients who already have established Coronary Heart Disease to prevent a second myocardial infarction, reduce disability and restore quality of life.</p>'
    )
  },

  {
    order: 4,
    title: 'Theoretical frameworks 1: Ewles & Simnett five approaches and Tannahill',
    content: String.raw`
<p>In Section 2 of Unit A2 4, you analyse regional campaigns and justify your own activity using recognised health-promotion theory. Study Ewles and Simnett's five approaches alongside Tannahill's three overlapping spheres in the master diagram below.</p>` +
    figure(
      'hsc-a24-approaches-models.png',
      'Clean 2D textbook diagram comparing the five Ewles and Simnett approaches (Medical/Preventive, Behaviour Change, Educational, Empowerment, Social Change) above Tannahill three overlapping spheres (Health Education, Disease Prevention, Health Protection).',
      'Figure 4.1: Ewles and Simnett (and Naidoo and Wills) five approaches paired with Tannahill (1985) model of health promotion.'
    ) + String.raw`
<h4>Why effective campaigns combine multiple approaches</h4>
<p>Relying on an <strong>Educational</strong> leaflet alone hits the <strong>Knowledge-Attitude-Practice (KAP) gap</strong>: knowing that smoking or sugary drinks harm health rarely overcomes nicotine addiction, shift-work exhaustion or cheap junk-food pricing! Notice how <strong>Tannahill's (1985)</strong> three overlapping circles — <strong>Health Education</strong> (building knowledge/attitudes), <strong>Disease Prevention</strong> (immunisation, screening, NRT prescribing) and <strong>Health Protection</strong> (legal, fiscal and environmental controls making healthy choices easy) — show why multi-pronged campaigns achieve lasting population shifts.</p>` +
    checkpoint(
      'The UK Soft Drinks Industry Levy ("sugar tax") and Northern Ireland 2006 ban on smoking in enclosed workplaces primarily exemplify which Ewles and Simnett health promotion approach?',
      [
        { label: 'Client-centred empowerment approach', correct: false, feedback: 'Not quite. Empowerment works bottom-up with small groups identifying their own goals, whereas taxation and statutory bans act top-down across the whole population.' },
        { label: 'Social change (radical/environmental) approach', correct: true, feedback: 'Exactly right! Social change modifies laws, fiscal pricing and physical environments so the healthier environment becomes the default for every citizen regardless of income or willpower.' },
        { label: 'Medical secondary screening approach', correct: false, feedback: 'Not quite. Screening tests asymptomatic individuals for early disease rather than legislating smoke-free workplaces or taxing sugary drinks.' },
        { label: 'Unstructured personal counselling', correct: false, feedback: 'Not quite. Legislation and fiscal levies sit in the collective/top-down Social Change (and Tannahill Health Protection) domain.' }
      ]
    )
  },

  {
    order: 5,
    title: 'Theoretical frameworks 2: Fear Arousal and Beattie four-quadrant typology',
    content: String.raw`
<p>Two additional theoretical lenses explicitly rewarded by CCEA give your Section 2 campaign critique real analytical bite: the <strong>Fear Arousal</strong> approach and <strong>Alan Beattie's (1991)</strong> structural typology.</p>
<h4>1. Evaluating the Fear Arousal ("shock tactics") approach</h4>
<p>Fear arousal deliberately presents graphic, distressing consequences of risky behaviour — such as Northern Ireland's hard-hitting DOE/DFI road-safety collision adverts, diseased lung/gum photographs on plain cigarette packs, or intensive-care testimonies — to provoke acute emotional anxiety so viewers abandon dangerous habits.</p>
<ul>
<li><strong>Strengths:</strong> cuts dramatically through media clutter and public apathy, creating memorable emotional salience and sparking family/peer conversation.</li>
<li><strong>Limitations (ethical &amp; psychological):</strong> psychological research (Janis &amp; Feshbach; Witte's Extended Parallel Process Model) proves an <strong>inverted-U relationship</strong>: if fear is extreme while <em>perceived self-efficacy</em> is low ("I can never quit nicotine"), audiences engage in <strong>defensive avoidance, denial, habituation ("switching the channel") or psychological reactance</strong>, and graphic imagery can trigger acute distress in bereaved viewers or children. Fear arousal only works when paired immediately with an empowering, practical action route!</li>
</ul>
<h4>2. Beattie's (1991) Four-Quadrant Typology</h4>
<p>Beattie crosses <em>Mode of Intervention</em> (<strong>Authoritative / top-down expert-led</strong> vs <strong>Negotiated / bottom-up participatory</strong>) against <em>Focus</em> (<strong>Individual</strong> vs <strong>Collective / societal</strong>): (1) <strong>Health Persuasion</strong> (authoritative + individual: GP/advert telling you to cut salt); (2) <strong>Legislative Action</strong> (authoritative + collective: seatbelt law, vape age ban); (3) <strong>Personal Counselling</strong> (negotiated + individual: motivational interviewing quit coach); and (4) <strong>Community Development</strong> (negotiated + collective: local estate residents co-creating a community allotment/walking group).</p>` +
    practice(
      'Using psychological concepts, explain why a graphic shock poster showing rotten teeth or blackened lungs may fail to change teenager behaviour if used on its own without practical support.',
      '<p>High fear arousal without practical self-efficacy triggers <strong>defensive avoidance and denial</strong>: teenagers either tune out the disturbing image to reduce emotional discomfort, display adolescent <strong>optimistic bias</strong> ("That only happens to 60-year-olds, not me"), or exhibit reactance against feeling lectured. Pairing moderate, honest risk awareness with accessible, non-judgemental practical tools (free NRT/quit app or affordable sugar swaps) prevents defensive shutdown.</p>'
    )
  },

  {
    order: 6,
    title: 'Epidemiology and current Northern Ireland public health priorities',
    content: String.raw`
<p>Public health planners allocate funding using <strong>epidemiology</strong>: tracking <strong>mortality</strong> (crude/age-standardised death rates, premature under-75 mortality, infant mortality), <strong>morbidity</strong> (disease incidence and prevalence) and <strong>Healthy Life Expectancy</strong> via NISRA, the NI Cancer Registry and the continuous <em>Health Survey Northern Ireland</em>.</p>
<h4>Five headline public health priorities in Northern Ireland</h4>
<ul>
<li><strong>1. Mental health, self-harm and suicide prevention:</strong> NI carries ~20 to 25% higher mental ill-health prevalence than England (shaped by deprivation and conflict legacy) and high male suicide rates (ages 20–54), addressed via <strong><em>Protect Life 2</em></strong>, the Regional Trauma Network, Lifeline 24/7 crisis counselling and <em>Minding Your Head</em>.</li>
<li><strong>2. Overweight, obesity and physical inactivity:</strong> ~65% of NI adults and ~26% of children are overweight or obese, driving Type 2 diabetes, hypertension and cancers, addressed via <strong><em>A Fitter Future for All</em></strong> and PHA <strong><em>Choose to Live Better</em></strong>.</li>
<li><strong>3. Tobacco, youth vaping and alcohol/substance harm:</strong> adult smoking fell to ~13–14% overall yet remains >24% in deprived wards; disposable adolescent e-cigarette (vaping) uptake surged sharply, alongside record NI alcohol-specific deaths, targeted by <strong><em>Preventing Harm, Empowering Recovery</em></strong> and UK tobacco/vapes legislation.</li>
<li><strong>4. Childhood dental caries &amp; immunisation protection:</strong> NI children have historically faced higher hospital dental extractions than GB peers (targeted by <em>Happy Smiles</em> supervised nursery fluoride brushing), while PHA campaigns protect MMR, HPV, Pertussis and RSV uptake against vaccine hesitancy.</li>
<li><strong>5. Sexual health and early cancer screening uptake:</strong> rising STI diagnoses in 16-to-24s (addressed via free SH:24 home postal testing and GUM clinics) and boosting bowel/cervical/breast screening uptake in deprived areas.</li>
</ul>` +
    checkpoint(
      'Which Northern Ireland cross-departmental strategy specifically coordinates suicide and self-harm prevention alongside the 24/7 Lifeline crisis service?',
      [
        { label: 'Protect Life 2', correct: true, feedback: 'Exactly right! Protect Life 2 is Northern Ireland\'s regional suicide prevention strategy targeting high-risk groups and deprived communities alongside Lifeline (0808 808 8000).' },
        { label: 'Happy Smiles', correct: false, feedback: 'Not quite. Happy Smiles is the PHA early-years oral-health toothbrushing programme.' },
        { label: 'UNOCINI', correct: false, feedback: 'Not quite. UNOCINI is the statutory children\'s social-care assessment framework.' },
        { label: 'NISAT', correct: false, feedback: 'Not quite. NISAT is the Single Assessment Tool for older adults.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Socio-economic health inequalities in NI: Black, Acheson, Marmot and the 14-year gap',
    content: String.raw`
<p>NISRA's <em>Health Inequalities Annual Report</em> reveals one of the starkest facts in Northern Ireland society: while overall life expectancy differs by ~7 years for men and ~5 years for women between the 20% most deprived and 20% least deprived neighbourhoods (NIMDM), the gap in <strong>Healthy Life Expectancy</strong> (years lived in good health free from limiting disability) yawns to roughly <strong>12 to 14 years</strong> (~53 years in most deprived vs ~67 years in least deprived areas)!</p>
<h4>Explaining why deprivation shortens healthy life (Black 1980; Acheson 1998; Marmot 2010/2020)</h4>
<ul>
<li><strong>Material and structural explanation (dominant evidence):</strong> low wages, benefit inadequacy, fuel poverty, cold damp mouldy housing (triggering child asthma), hazardous manual/shift jobs, chronic HPA-axis cortisol stress, scarce safe green parks and dense clusters of fast-food, betting and off-licence outlets directly damage cardiovascular, respiratory and mental health from the womb onward.</li>
<li><strong>Cultural/behavioural explanation (secondary, shaped by structure!):</strong> higher rates of smoking, processed-food reliance and lower screening attendance occur in deprived wards, yet sociologists show these are coping responses to chronic hardship and high cost of fresh food rather than mere "ignorance".</li>
<li><strong>The Inverse Care &amp; Prevention Law (Tudor Hart, 1971):</strong> without targeted outreach, affluent, health-literate citizens snap up generic leaflets and screening slots fastest, accidentally <em>widening</em> the inequality gap unless interventions apply <strong>proportionate universalism</strong> (universal access scaled with extra intensity like Sure Start in deprived wards)!</li>
</ul>` +
    practice(
      'Explain why an individual behaviour-change leaflet urging families to "buy fresh salmon, berries and gym memberships" risks failing and widening health inequalities in a deprived Northern Ireland ward.',
      '<p>Affluent households already possess the disposable income, car access to large supermarkets, cooking equipment and leisure time to act on the leaflet quickly, improving their health further. Conversely, low-income families facing fuel and food poverty rely on cheap calorie-dense foods to prevent hunger and cannot afford gym fees; telling them to buy expensive foods without tackling income or food prices induces guilt ("victim-blaming"), achieves minimal behaviour change among those in greatest need, and widens the socio-economic health gap.</p>'
    )
  },

  {
    order: 8,
    title: 'Public Health Agency (PHA), Making Life Better and multi-agency roles',
    content: String.raw`
<p>Because hospitals treat only ~15 to 20% of what determines population health, Northern Ireland's overarching strategic framework — <strong><em>Making Life Better</em></strong> — embeds "health in all policies" across Stormont departments, local councils and charities, coordinated operationally by the <strong>Public Health Agency (PHA)</strong>. Study the governance and inequalities diagram below.</p>` +
    figure(
      'hsc-a24-ni-public-health.png',
      'Clean 2D textbook diagram showing the Public Health Agency four pillars on the left and Northern Ireland deprivation gap (~67 vs ~53 healthy years) plus the six Making Life Better themes on the right.',
      'Figure 4.2: Statutory functions of the Public Health Agency (PHA) and cross-departmental action under Making Life Better.'
    ) + String.raw`
<h4>Distinct contributions across agencies</h4>
<ul>
<li><strong>Public Health Agency (PHA):</strong> four statutory pillars — (1) <em>Health Protection</em> (surveillance &amp; outbreak control of meningitis, TB, measles, foodborne illness); (2) <em>Health Improvement</em> (commissioning regional smoking, obesity, mental-health and sexual-health hubs); (3) <em>Population Screening</em> (QA of breast, cervical, bowel, diabetic eye and AAA screening); and (4) <em>Service Development &amp; Safety</em>.</li>
<li><strong>11 Local Councils:</strong> Environmental Health Officers enforce food safety, air pollution, private rental dampness and underage vape/tobacco test-purchasing, while running leisure centres (GP Exercise Referral) and green parks.</li>
<li><strong>Community Pharmacies (<em>Living Well</em> service), GPs, Health Visitors &amp; Schools:</strong> opportunistic "Making Every Contact Count" advice, free NRT/BP checks, childhood vaccinations and school Personal Development / Free School Meals.</li>
<li><strong>Voluntary sector (Cancer Focus NI, NICHS, Action Mental Health, Aware NI, Brook NI, Healthy Living Centres):</strong> trusted peer-led outreach into rural, Traveller, newcomer and deprived estates.</li>
</ul>` +
    practice(
      'Explain two distinct ways a local Council in Northern Ireland contributes to public health and disease prevention outside HSC hospitals.',
      '<p>First, Council <strong>Environmental Health Officers</strong> protect population health legally (health protection / social change) by inspecting restaurants and care kitchens under the <em>Food Safety (NI) Order 1991</em>, remedying private-sector housing dampness, and conducting test-purchase stings to block illegal underage vape and cigarette sales. Second, Councils promote active healthy living and mental well-being by running community leisure centres (including subsidised GP Exercise Referral schemes), safe parks and local Community Planning partnerships.</p>'
    )
  },

  {
    order: 9,
    title: 'Critical campaign evaluation 1: PHA Stop Smoking NI and youth vaping control',
    content: String.raw`
<p>In Section 2 of your A2 4 portfolio, you evaluate real health-promotion campaigns in depth. Let us examine two complementary Northern Ireland campaigns across Pages 9 and 10 so you have rich evidence at your fingertips.</p>
<h4>Case Campaign 1: PHA "Stop Smoking NI" (stopsmokingni.info) &amp; Vaping Response</h4>
<ul>
<li><strong>Epidemiological rationale &amp; targets:</strong> tobacco remains the single largest preventable cause of premature death in NI (~2,200 deaths/year), concentrated in routine/manual workers, mental-health service users and pregnant smokers, alongside rapid adolescent uptake of sweet-flavoured nicotine vapes.</li>
<li><strong>Multi-model integration:</strong> blends <strong>Behaviour Change</strong> (TV/radio/digital testimonials, bus-stop prompts, online savings calculator), <strong>Medical</strong> (free Nicotine Replacement Therapy patches, gum, lozenges and inhalators dispensed at 500+ NI community pharmacies and GP surgeries), <strong>Empowerment</strong> (free 12-week 1-to-1 specialist behavioural quit coaching + carbon-monoxide breath-monitor biofeedback for pregnant women), <strong>Educational</strong> (PHA post-primary vaping toolkit for teachers/parents) and <strong>Social Change</strong> (2006 indoor ban, plain packaging, high excise tax, disposable-vape ban and generational tobacco legislation).</li>
<li><strong>Critical evaluation:</strong> combining behavioural coaching + dual NRT quadruples quit success compared with "cold turkey" (~50%+ 4-week CO-validated quit rate in NI pharmacy services!); however, 12-month relapse remains high (~70–75%) where chronic financial stress, partner smoking and deprived social norms persist, and illicit unregulated vape imports challenge enforcement.</li>
</ul>` +
    checkpoint(
      'Why does the PHA Stop Smoking NI service achieve markedly higher quit rates than mass-media television adverts or cigarette-pack health warnings alone?',
      [
        { label: 'Because pharmacy Stop Smoking advisers fine patients £200 if they relapse', correct: false, feedback: 'Not quite. Support is completely non-judgemental, voluntary and free.' },
        { label: 'Because it pairs mass-media cues to action with free pharmacological Nicotine Replacement Therapy (tackling physical withdrawal) AND 12 weeks of 1-to-1 behavioural empowerment coaching (tackling habit triggers)', correct: true, feedback: 'Exactly right! Combining biological withdrawal relief, personal coping skills and supportive legislative environments overcomes the KAP gap.' },
        { label: 'Because nobody in Northern Ireland experiences nicotine addiction anymore', correct: false, feedback: 'Not quite. Nicotine is highly addictive, which is precisely why combined NRT + behavioural support outperforms leaflets alone.' },
        { label: 'Because TV adverts are banned from mentioning free pharmacies', correct: false, feedback: 'Not quite. PHA adverts actively signpost viewers to participating local community pharmacies.' }
      ]
    )
  },

  {
    order: 10,
    title: 'Critical campaign evaluation 2: Choose to Live Better, Take 5 and Care in the Sun',
    content: String.raw`
<p>Compare three further flagship Northern Ireland campaigns across nutrition, mental health and cancer prevention:</p>
<ul>
<li><strong>PHA <em>Choose to Live Better</em> (Obesity &amp; Healthy Weight):</strong> targets NI's 65% adult overweight rate via non-stigmatising <strong>Educational</strong> and <strong>Behaviour-Change</strong> micro-swaps — teaching waist-circumference self-checks ($>94\text{ cm}$ men, $>80\text{ cm}$ women visceral risk), traffic-light label reading, portion control and over 80 budget-friendly family recipes. <em>Evaluation:</em> practical, shame-free recipes avoid clinical jargon, yet healthy food price inflation and ubiquitous takeaway/HFSS promotions ("obesogenic environment") limit population weight loss unless backed by stronger fiscal/planning <strong>Social Change</strong>.</li>
<li><strong>PHA <em>Minding Your Head</em> &amp; <em>Take 5 Steps to Wellbeing</em></strong> (<em>Connect, Be Active, Take Notice, Keep Learning, Give</em>, paired with Lifeline): universal asset-based <strong>Educational + Empowerment</strong> mental-health promotion delivered through schools, libraries, workplaces, GAA/sports clubs and <em>Living Well</em> pharmacies. <em>Evaluation:</em> de-stigmatises everyday mental-health conversations and reaches young men in sports clubs who avoid clinics, though it cannot substitute for timely statutory psychiatry/CBT when waiting lists bottleneck acute care.</li>
<li><strong>PHA &amp; Cancer Focus NI <em>Care in the Sun</em>:</strong> tackles skin cancer (nearly one-third of all NI cancer diagnoses despite cloudy skies!) via schools/outdoor-worker UV forecasts, shade/SPF 30+ guidance and the <em>Keeping Well</em> mobile van, plus statutory <strong>Social Change</strong> via the <em>Sunbeds Act (NI) 2011</em> banning under-18 sunbed use!</li>
</ul>` +
    checkpoint(
      'When evaluating the Public Health Agency "Take 5 Steps to Wellbeing" (Connect, Be Active, Take Notice, Keep Learning, Give) partnered with local GAA and community clubs, which strength and limitation pair is most accurate?',
      [
        { label: 'Strength: prescribes antidepressants directly; Limitation: illegal in schools', correct: false, feedback: 'Not quite. Take 5 is a non-medical, universal mental-wellbeing framework actively encouraged in NI schools and sports clubs.' },
        { label: 'Strength: accessible, non-stigmatising universal skills embedded in trusted community settings; Limitation: cannot substitute for clinical psychiatric care or resolve structural poverty on its own', correct: true, feedback: 'Exactly right! Embedding positive mental-health habits inside everyday sports and community hubs reaches men and young people who avoid clinics, while honest evaluation notes its limits in acute illness or severe socio-economic hardship.' },
        { label: 'Strength: guarantees zero suicide within 30 days; Limitation: costs £500 per participant', correct: false, feedback: 'Not quite. Take 5 resources are free to the public and contribute to long-term resilience alongside Protect Life 2 clinical crisis services.' },
        { label: 'Strength: uses fear-arousing shock images; Limitation: only targets over-80s', correct: false, feedback: 'Not quite. Take 5 uses positive, asset-based empowerment/educational messaging across all age groups.' }
      ]
    )
  },

  {
    order: 11,
    title: 'Psychological barriers 1: Becker Health Belief Model (1974)',
    content: String.raw`
<p>Why do intelligent citizens leave bowel-screening FIT kits unopened on the hall table or continue vaping despite knowing nicotine is addictive? Integrating two psychological models of behaviour change across Pages 11 and 12 lifts both your campaign evaluations and your own activity planning into Band 4.</p>
<h4>Marshall Becker's Health Belief Model (HBM, 1974; Rosenstock)</h4>
<p>HBM predicts that an individual will adopt a preventative health behaviour only when five cognitive appraisals align:</p>
<ol>
<li><strong>Perceived susceptibility:</strong> <em>"How likely am I personally to develop this problem?"</em> (Adolescents frequently display <strong>optimistic bias / unrealistic invulnerability</strong>, assuming strokes, lung disease or melanoma only strike elderly strangers!).</li>
<li><strong>Perceived severity:</strong> <em>"How serious would the medical, social or financial consequences be if I got it?"</em></li>
<li><strong>Perceived benefits:</strong> <em>"Will taking this action genuinely protect me or save me money/stress?"</em></li>
<li><strong>Perceived barriers (often the decisive blocker!):</strong> embarrassment (cervical smear or STI check), fear of bad news, physical discomfort, cost, or lack of childcare/time off work.</li>
<li><strong>Cues to action + Self-efficacy (Bandura):</strong> an internal symptom or external prompt (GP text message, friend's diagnosis, your interactive A2 4 workshop!) combined with personal confidence (<em>"I actually know how to do this swap!"</em>).</li>
</ol>` +
    checkpoint(
      'According to Becker Health Belief Model, why do graphic 40-year-away lung-cancer warnings often fail with 14-year-old vapers or smokers compared with highlighting immediate financial cost, breathlessness in sport and nicotine dependence?',
      [
        { label: 'Because 14-year-olds cannot read printed words on packaging', correct: false, feedback: 'Not quite. Adolescents read packaging easily; the issue is low perceived immediate susceptibility (adolescent optimistic bias).' },
        { label: 'Because adolescents show low perceived susceptibility to distant old-age disease (optimistic bias), whereas immediate financial, fitness and addiction impacts feel personally relevant right now', correct: true, feedback: 'Exactly right! Distant 40-year consequences feel abstract to teenagers, whereas losing £25 a week pocket money or breathless performance on Saturday football raises immediate perceived salience and susceptibility.' },
        { label: 'Because lung cancer is not a serious medical condition', correct: false, feedback: 'Not quite. Perceived severity is high, but perceived personal susceptibility in adolescence feels remote.' },
        { label: 'Because the Health Belief Model states cues to action never work', correct: false, feedback: 'Not quite. HBM explicitly highlights targeted cues to action matched to the audience perceived barriers and susceptibility.' }
      ]
    )
  }
];