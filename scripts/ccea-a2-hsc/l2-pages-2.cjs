/*
 * CCEA A2 Health & Social Care — Unit A2 2: Body Systems and Physiological Disorders
 * Pages 9 to 15 of 15. Circulatory disorder (CHD/Hypertension), holistic PIES/financial impacts,
 * multidisciplinary care, NI case study, annotated portfolio exemplar, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 9,
    title: 'Investigating a circulatory disorder: coronary heart disease and hypertension',
    content: `
<p>If your portfolio focuses on the circulatory system rather than the respiratory system, <strong>Coronary Heart Disease (CHD, also called ischaemic heart disease)</strong> and <strong>essential hypertension</strong> are the flagship CCEA choices. Let us trace CHD from microscopic endothelial injury to acute treatment and long-term rehabilitation.</p>
<h4>Risk factors and pathophysiology of atherosclerosis</h4>
<p>Distinguish <strong>non-modifiable risk factors</strong> (increasing age, male biological sex or post-menopausal oestrogen decline, South Asian ethnicity, and family history of premature CHD) from <strong>modifiable risk factors</strong>: chronic hypertension (shearing arterial walls), elevated low-density lipoprotein (<strong>LDL</strong>) cholesterol from high saturated/trans-fat intake, tobacco smoking (carbon monoxide + nicotine damaging endothelium and raising clotting), physical inactivity, central obesity and poorly controlled diabetes.</p>
<p>Step by step, <strong>atherosclerosis</strong> develops inside the coronary arteries: (1) high blood pressure or tobacco toxins damage the smooth single-cell <strong>endothelium</strong>; (2) white blood cells (monocytes/macrophages) and LDL cholesterol infiltrate the arterial wall, oxidising into lipid-laden <strong>foam cells</strong> and forming a fatty streak that hardens with fibrous tissue and calcium into an <strong>atheromatous plaque (atheroma)</strong>; (3) the coronary lumen narrows, restricting oxygen delivery to the myocardium during exertion and causing reversible ischaemic pain called <strong>stable angina</strong>; (4) if the fibrous cap of an atheroma ruptures, platelets aggregate rapidly to form a <strong>coronary thrombus</strong> (clot) that completely blocks blood flow downstream, causing irreversible death of cardiac muscle fibres: an acute <strong>myocardial infarction (MI / heart attack)</strong>.</p>
<h4>Signs, symptoms, diagnostic investigations and clinical treatments</h4>
<ul>
<li><strong>Symptoms vs signs:</strong> subjective symptoms include heavy, central crushing chest pain radiating to the left arm, neck, jaw or back, dyspnoea, nausea and overwhelming dread; objective signs include ST-segment elevation on a <strong>12-lead ECG</strong>, elevated cardiac <strong>troponin T/I</strong> enzymes in venous blood (released by necrosing myocytes), pallor, cold clammy sweating (diaphoresis), tachycardia or arrhythmia, and raised BP/LDL lipid profile.</li>
<li><strong>Diagnostic tests:</strong> resting and exercise 12-lead <strong>electrocardiogram (ECG)</strong>, fasting blood lipid profile and serum troponin assay, <strong>echocardiogram</strong> (ultrasound assessing left ventricular ejection fraction), CT calcium score, and gold-standard <strong>coronary angiography</strong> (injecting radiopaque dye via a radial/femoral catheter under X-ray fluoroscopy to pinpoint exact stenosis percentage).</li>
<li><strong>Medical, surgical and lifestyle treatments:</strong> sublingual <strong>glyceryl trinitrate (GTN) spray</strong> for rapid coronary vasodilation in angina; low-dose <strong>aspirin / clopidogrel</strong> (antiplatelets preventing thrombus); <strong>statins</strong> (atorvastatin inhibiting liver HMG-CoA reductase to lower LDL); <strong>ACE inhibitors</strong> (ramipril lowering BP and ventricular remodelling) and <strong>beta-blockers</strong> (bisoprolol slowing HR to cut myocardial oxygen demand); emergency <strong>Percutaneous Coronary Intervention (PCI / coronary angioplasty with drug-eluting stent)</strong> or <strong>Coronary Artery Bypass Graft (CABG)</strong> using a saphenous vein or internal mammary artery; followed by 4-phase multidisciplinary <strong>cardiac rehabilitation</strong>.</li>
</ul>` +
    checkpoint(
      'What exact physiological event converts stable coronary atheroma into an acute myocardial infarction (heart attack)?',
      [
        { label: 'Sudden reversible bronchospasm of the smooth muscle in the bronchioles', correct: false, feedback: 'Not quite. Reversible bronchiole smooth-muscle constriction is the mechanism of an acute asthma attack, not a myocardial infarction.' },
        { label: 'Rupture of an atheromatous plaque cap triggering platelet aggregation and a coronary thrombus that occludes myocardial blood supply', correct: true, feedback: 'Exactly right! When an unstable coronary plaque ruptures, thrombocytes and fibrin form an occlusive thrombus (atherothrombosis), starving downstream myocardium of oxygen and causing muscle necrosis.' },
        { label: 'Autoimmune flattening of the villi lining the small intestine', correct: false, feedback: 'Not quite. Gluten-induced villous atrophy in the small intestine is the pathophysiology of coeliac disease (Unit A2 7).' },
        { label: 'Gradual relaxation of the diaphragm during quiet expiration', correct: false, feedback: 'Not quite. Diaphragmatic relaxation is normal passive expiration.' }
      ]
    )
  },

  {
    order: 10,
    title: 'Comparing disorders and analysing holistic impacts on the individual',
    content: `
<p>Study the side-by-side comparison of bronchial asthma and coronary heart disease below, paying special attention to the bottom band: in Unit A2 2, explaining biology alone only earns half the credit unless you connect the physiology to the <strong>holistic lived experience</strong> of the service user.</p>` +
    figure(
      'hsc-a22-disorder-pathway.png',
      'Two-column clinical comparison of chronic bronchial asthma on the left and coronary heart disease on the right across causes, pathophysiology, signs versus symptoms, and diagnosis/care, above a holistic band analysing PIES, employment and family impacts.',
      'Pathophysiology, clinical care and holistic impact in Unit A2 2. Use this structured framework for whichever circulatory or respiratory disorder you investigate in your portfolio. Diagram drawn for this course.'
    ) + `
<h4>Analysing holistic effects systematically (PIES + lifestyle, work and finance)</h4>
<p>When a 52-year-old joiner survives a myocardial infarction or a 17-year-old student lives with brittle severe asthma, every area of life shifts:</p>
<ul>
<li><strong>Physical effects:</strong> chronic breathlessness on stairs, fatigue from impaired oxygen delivery, chest pain or nocturnal wheeze disrupting sleep, side effects of medication (such as statin muscle aches, beta-blocker tiredness, oral thrush or tremor from high-dose inhalers, bruising on antiplatelets) and hospital admissions.</li>
<li><strong>Intellectual effects:</strong> missed school or university days during winter respiratory exacerbations, reduced concentration from nocturnal hypoxia/poor sleep, and the cognitive demand of mastering inhaler technique, peak flow zones or complex multi-tablet cardiac regimens.</li>
<li><strong>Emotional effects:</strong> acute panic when struggling for breath or fearing every twinge of indigestion is a fatal second heart attack; loss of self-esteem, frustration at losing physical independence, embarrassment using inhalers or oxygen in public, and reactive <strong>clinical depression</strong> (affecting ~20 to 30% of post-MI and severe COPD patients).</li>
<li><strong>Social, employment and financial effects:</strong> withdrawing from five-a-side football, smoky/dusty venues or cold evening outings causes social isolation; heavy manual workers (builders, HGV drivers, bakers exposed to flour dust) may face long sick leave, redeployment or early retirement, cutting household income while heating and travel costs to outpatient clinics rise.</li>
</ul>` +
    practice(
      'Explain how severe COPD or post-MI heart failure in a 58-year-old warehouse supervisor can affect both the individual emotional well-being and their partner daily life.',
      '<p><strong>Individual emotional well-being:</strong> Persistent dyspnoea and reduced exercise tolerance can strip away the supervisor pride as a household earner, triggering frustration, loss of autonomy, lowered self-esteem, acute anxiety about sudden breathlessness or cardiac arrest, and clinical low mood. <strong>Impact on partner:</strong> The partner often transitions into an unpaid informal carer, taking on heavy household chores, medication reminders and hospital drives while worrying constantly at night about the person breathing or chest pain, potentially cutting their own working hours and experiencing social restriction and carer fatigue.</p>'
    )
  },

  {
    order: 11,
    title: 'Multidisciplinary care pathways and safety in practical monitoring',
    content: `
<p>Managing chronic circulatory or respiratory disorders effectively requires coordinated <strong>multidisciplinary teamworking</strong> across Northern Ireland's HSC Trusts alongside voluntary charities (such as Northern Ireland Chest Heart and Stroke, <strong>NICHS</strong>, and Asthma + Lung UK). Know each practitioner's distinct contribution:</p>
<ul>
<li><strong>General Practitioner (GP):</strong> conducts initial examination, orders bloods/ECG/spirometry, prescribes preventer/cardiac medications, manages annual chronic-disease QOF/enhanced reviews and refers to hospital specialists.</li>
<li><strong>Consultant Cardiologist or Respiratory Physician:</strong> interprets complex angiography or pulmonary function tests, performs PCI stenting, and leads acute inpatient care.</li>
<li><strong>Specialist Nurse (Cardiac Rehab Nurse / Asthma or Respiratory Nurse Specialist):</strong> provides patient education, checks metered-dose inhaler and spacer technique, co-writes Personalised Asthma Action Plans, titrates medications and leads supervised Phase 3 cardiac or pulmonary rehabilitation classes.</li>
<li><strong>Physiotherapist:</strong> prescribes safe graded aerobic exercise to rebuild myocardial/skeletal efficiency and teaches airway-clearance techniques (active cycle of breathing) in COPD/bronchiectasis.</li>
<li><strong>Dietitian, Pharmacist, Occupational Therapist and Clinical Psychologist:</strong> dietitians tailor cardioprotective Mediterranean-style low-saturated-fat/low-salt plans; pharmacists conduct Medicines Use Reviews to boost adherence; OTs install stair rails or shower seats for severe breathlessness; psychologists deliver CBT for post-MI health anxiety.</li>
</ul>
<h4>Risk assessment and validity controls in your own A2 2 practical</h4>
<p>Before running your step test on two volunteers in your portfolio, document a formal <strong>risk assessment</strong>: screen volunteers with a <strong>Physical Activity Readiness Questionnaire (PAR-Q)</strong> to exclude uncontrolled hypertension, chest pain or unstable asthma; ensure non-slip footwear, a sturdy step, drinking water and immediate stop criteria (dizziness, wheeze, pallor); sanitise BP cuffs and oximeters and use single-use peak-flow mouthpieces; and keep ambient room temperature, step height and metronome cadence identical for both participants so fitness or age remains the true independent variable.</p>` +
    checkpoint(
      'Which Northern Ireland voluntary organisation specifically provides community respiratory support, post-heart-attack recovery groups and health checks alongside statutory HSC cardiac and pulmonary teams?',
      [
        { label: 'Northern Ireland Chest Heart and Stroke (NICHS)', correct: true, feedback: 'Exactly right! NICHS is Northern Ireland leading charity specifically supporting individuals and families affected by chest/respiratory conditions, heart disease and stroke.' },
        { label: 'Cruse Bereavement Support', correct: false, feedback: 'Not quite. Cruse provides specialist bereavement counselling after loss rather than chronic respiratory and cardiac rehabilitation.' },
        { label: 'Office for Research Ethics Committees NI (ORECNI)', correct: false, feedback: 'Not quite. ORECNI reviews clinical research ethics applications rather than delivering patient support groups.' },
        { label: 'Food Standards Agency NI', correct: false, feedback: 'Not quite. The FSA regulates food hygiene and safety rather than respiratory and cardiac rehabilitation.' }
      ]
    )
  },

  {
    order: 12,
    title: 'Applied Northern Ireland case study: Declan physiological data and angina',
    content: `
<p>Read the original clinical and physiological monitoring scenario below and practise linking raw readings to underlying cardiorespiratory mechanisms.</p>` +
    callout('case', 'Case brief: Declan and Rory (original scenario).', 'For an A2 2 comparison, two consenting adult brothers in Craigavon complete a gentle 3-minute step test after PAR-Q clearance. Rory (aged 26, GAA midfielder, non-smoker) records resting HR 56 bpm, BP 116/74 mmHg, breathing rate 13/min and PEFR 610 L/min; immediately post-exercise his HR is 118 bpm, returning to 56 bpm inside 3 minutes. Declan (aged 49, sedentary HGV driver, 20-a-day smoker with BMI 32) records resting HR 86 bpm, BP 146/92 mmHg, breathing rate 18/min and PEFR 430 L/min (predicted 570 L/min); post-exercise his HR reaches 158 bpm and takes 9 minutes to return to baseline. Two months later, Declan visits his GP in the Southern HSC Trust reporting tight central chest heaviness whenever he climbs into his lorry cab on cold mornings, easing after five minutes of rest.') + `
<p>Your turn to interpret Declan's profile before reading the breakdown. Spot three abnormal baseline clues in Declan's physiological table and identify the clinical condition suggested by his new cab symptom.</p>
<p>First, Declan's resting BP of $146/92\text{ mmHg}$ exceeds the $140/90\text{ mmHg}$ clinical threshold for <strong>Stage 1 hypertension</strong>, increasing mechanical shear stress on his coronary endothelium. Second, his resting HR ($86\text{ bpm}$ vs Rory's athletic $56\text{ bpm}$) and slow 9-minute recovery reflect a smaller, less efficient left ventricular <strong>stroke volume</strong>, whereas Rory's endurance training produced physiological <strong>cardiac hypertrophy</strong> so each beat ejects far more blood. Third, Declan's reduced PEFR ($430$ vs $570\text{ L/min}$ predicted) points to smoking-related small/large airway narrowing.</p>
<p>Finally, Declan's exertion-triggered chest tightness that resolves within minutes of rest is classic <strong>stable angina pectoris</strong> secondary to <strong>coronary atherosclerosis</strong>: cold air causes peripheral vasoconstriction while climbing raises myocardial oxygen demand beyond what his narrowed coronary artery can supply. His GP should refer him urgently to the Rapid Access Chest Pain Clinic for a 12-lead ECG, troponin/lipid bloods and coronary assessment, prescribe sublingual GTN spray, low-dose aspirin and a statin, and refer him to PHA Stop Smoking services.</p>` +
    practice(
      'Explain physiologically why Rory resting heart rate of 56 bpm is healthy bradycardia rather than a disorder, using the cardiac output equation.',
      '<p>Cardiac output equals heart rate multiplied by stroke volume ($\text{CO} = \text{HR} \times \text{SV}$). Years of GAA aerobic training have strengthened and thickened Rory left ventricular myocardium (physiological cardiac hypertrophy), increasing his resting stroke volume (for example ~$90\text{ mL}$ per beat compared with ~$65\text{ mL}$ in an untrained adult). Because each contraction ejects a larger volume of oxygenated blood, Rory sinoatrial node requires fewer beats per minute ($56\text{ bpm} \times 90\text{ mL} \approx 5.0\text{ L/min}$) under high vagal parasympathetic tone to supply the same 5 L/min resting cardiac output.</p>'
    )
  },

  {
    order: 13,
    title: 'Annotated top-band portfolio extract: physiological interpretation and disorder care',
    content: `
<p>Study how the model Unit A2 2 portfolio extract below connects physiological measurement data, gas-exchange anatomy and holistic patient care seamlessly.</p>` +
    callout('task', 'Portfolio writing focus (Unit A2 2 top mark band):', 'Interpret primary pre- and post-exercise physiological data using accurate cardiorespiratory mechanisms, and evaluate holistic impacts of a named disorder.') + `
<h4>Model Level 4 portfolio extract</h4>
<p><strong>Interpreting exercise monitoring data:</strong> <em>Immediately following the 3-minute standardised step test (24 steps/min on a 25 cm bench), Participant A (untrained 42-year-old female) demonstrated an 84% increase in pulse rate from 76 bpm to 140 bpm and a doubling of breathing rate from 15 to 31 breaths per minute, alongside a systolic blood pressure rise from 122/78 mmHg to 156/80 mmHg. Physiologically, repetitive quadriceps and gastrocnemius contraction accelerated aerobic respiration, elevating venous carbon dioxide partial pressure and hydrogen ion concentration. Medullary and carotid chemoreceptors detected this pH drop, stimulating the sympathetic cardiac accelerator nerve and adrenal medulla (adrenaline) to increase sinoatrial node firing and left ventricular contractility, explaining both the tachycardia and the 34 mmHg systolic rise. Simultaneously, arteriolar vasodilation within active leg muscles lowered peripheral resistance, keeping diastolic pressure stable at 80 mmHg. Recovery required 7 minutes compared with 3 minutes in Participant B (21-year-old netball player), reflecting Participant A lower baseline stroke volume and larger post-exercise oxygen debt (EPOC) needed to clear blood lactate.</em></p>
<p><strong>Evaluating holistic disorder impact (Asthma):</strong> <em>In poorly controlled chronic asthma, persistent eosinophilic inflammation and nocturnal bronchospasm disrupt restorative REM sleep, impairing daytime memory consolidation and school or workplace productivity (intellectual impact). Socially and emotionally, adolescents frequently experience self-consciousness when using a spacer device in front of peers, leading some to skip preventer doses or avoid PE lessons altogether, which paradoxically worsens cardiovascular deconditioning and anxiety. Effective care in Northern Ireland therefore requires more than prescribing salbutamol and beclometasone: specialist asthma nurses must co-produce a traffic-light Personalised Asthma Action Plan, verify inhaler technique, and empower school staff so the young person participates safely without stigma.</em></p>` +
    checkpoint(
      'Why did Participant A diastolic blood pressure stay almost unchanged (78 to 80 mmHg) during exercise even though systolic pressure jumped from 122 to 156 mmHg?',
      [
        { label: 'Because the bicuspid valve stayed permanently open during ventricular diastole', correct: false, feedback: 'Not quite. An incompetent bicuspid (mitral) valve is pathological mitral regurgitation; normal valve action continues throughout exercise.' },
        { label: 'Because local vasodilation of arterioles inside active skeletal muscles reduced peripheral resistance during ventricular relaxation', correct: true, feedback: 'Exactly right! Stronger ventricular systole raises peak systolic pressure, while metabolic vasodilation of muscle arterioles lets blood run off smoothly into muscle capillaries during diastole, keeping diastolic pressure steady.' },
        { label: 'Because blood volume drops by half during a 3-minute step test', correct: false, feedback: 'Not quite. Total blood volume remains ~5 litres during a 3-minute step test; vascular tone redistribution explains the steady diastolic reading.' },
        { label: 'Because sphygmomanometers cannot detect diastolic pressure after movement', correct: false, feedback: 'Not quite. Calibrated cuffs measure post-exercise diastolic pressure reliably when the participant sits still immediately on finishing.' }
      ]
    )
  },

  {
    order: 14,
    title: 'Unit A2 2 practice tasks with complete model answers',
    content: `
<p>Complete all three structured tasks below before opening the reveal boxes to check your physiological precision.</p>
<h4>Question 1: Gas exchange and transport (AO1)</h4>
<p>Explain how four structural features of alveoli and their surrounding capillaries maximise gaseous exchange, and describe how oxygen is transported from the alveolus to a respiring cardiac muscle cell.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Names four distinct structural adaptations linked to diffusion rate, plus oxyhaemoglobin loading and unloading.<br><strong>Model answer:</strong> First, ~300 million alveoli provide a vast total surface area (~$70\text{ m}^2$) for simultaneous gas diffusion. Second, both the squamous alveolar epithelium and the capillary endothelium are a single flattened cell thick, creating an ultra-short diffusion pathway (~$0.5\text{ }\mu\text{m}$). Third, a dense network of narrow capillaries forces erythrocytes to squeeze through single-file close to the alveolar wall while continuous blood flow and ventilation maintain a steep partial-pressure gradient. Fourth, a thin moist lining containing pulmonary surfactant dissolves diffusing gases and lowers surface tension to prevent alveolar collapse during expiration. Once oxygen diffuses into the capillary plasma and enters erythrocytes, four $\text{O}_2$ molecules bind reversibly to the iron ($\text{Fe}^{2+}$) haem groups of each haemoglobin molecule to form bright red <strong>oxyhaemoglobin</strong>. Carried via the pulmonary vein, left atrium, left ventricle, aorta and coronary arteries to respiring myocardium (where $\text{O}_2$ partial pressure is low and $\text{CO}_2$ is high: the Bohr shift), oxyhaemoglobin dissociates to release free oxygen into the myocyte mitochondria.</p>`) + `
<h4>Question 2: Practical protocol and validity (AO2)</h4>
<p>Outline the step-by-step protocol you would follow to compare resting and post-exercise pulse, blood pressure, breathing rate and peak flow in two volunteers safely and validly.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Covers PAR-Q safety/consent, pre-test standardisation, accurate order/technique of all 4 readings, standardised exercise and timed recovery.<br><strong>Model answer:</strong> First, obtain written informed consent and complete a PAR-Q screening to confirm neither volunteer has unstable cardiac, BP or respiratory illness. Standardise preparation: both avoid caffeine, nicotine and heavy meals for 2 hours, wear flat non-slip shoes, and rest quietly seated for 5 minutes in the same room. Measure baseline resting indicators: count radial pulse (index/middle fingers) for 60s, immediately count unobtrusive chest rises for 60s for breathing rate, measure brachial BP with a correctly sized cuff at heart level (average of two readings), and record the highest of three standing blows on a zeroed Wright peak flow meter using a fresh disposable mouthpiece. Next, both complete an identical 3-minute step test (fixed bench height and metronome pace, stopping immediately if dizzy or breathless). Immediately on sitting at $t = 0\text{ min}$, record pulse, BP, breathing rate and PEFR, repeating at 2-minute intervals until all values return to resting baseline.</p>`) + `
<h4>Question 3: Diagnostic and treatment pathway (AO2 + AO3)</h4>
<p>Compare how diagnostic tests and treatments address the underlying pathology in COPD (or asthma) versus Coronary Heart Disease.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Accurate pairing of diagnostic tools and pharmacological/surgical/rehab interventions to each disorder specific pathology.<br><strong>Model answer:</strong> In obstructive airway disease (asthma/COPD), pathology centres on bronchial inflammation, smooth-muscle bronchospasm and mucus narrowing airflow; consequently, diagnosis relies on functional airflow tests (spirometry $\text{FEV}_1/\text{FVC} < 0.70$ with bronchodilator reversibility testing and 2-week PEFR diaries), and treatment targets airway calibre directly via inhaled beta-2/muscarinic bronchodilators, anti-inflammatory inhaled corticosteroids, smoking cessation and pulmonary rehabilitation. Conversely, in Coronary Heart Disease, pathology centres on lipid atheroma narrowing coronary arteries and platelet thrombosis starving myocardium of blood; diagnosis therefore uses electrical ischaemia tracing (12-lead ECG), myocardial necrosis biomarkers (serum troponin) and X-ray dye coronary angiography, while treatment restores perfusion and prevents clots using GTN vasodilators, antiplatelets (aspirin), LDL-lowering statins, PCI coronary stenting or CABG bypass grafts and cardiac rehabilitation.</p>`)
  },

  {
    order: 15,
    title: 'Retrieval recap and bridge to Unit A2 3',
    content: `
<p>You have mastered the complete CCEA Unit A2 2 specification. Check all ten core retrieval questions below before moving to your compulsory examination unit, A2 3.</p>
<h4>10-point active recall check</h4>
<p>(a) Trace the electrical conduction pathway of the heart from pacemaker to ventricular contraction. (b) Why is the left ventricular wall much thicker than the right? (c) State the normal adult resting ranges for pulse rate, blood pressure and breathing rate. (d) Why must you never use your thumb to palpate a radial pulse? (e) How do you prevent a volunteer consciously altering their breathing rate while you count it? (f) When recording three peak flow blows, do you record the mean or the highest reading, and why? (g) What happens to diaphragm and external intercostal muscles during quiet inspiration? (h) Distinguish an objective clinical sign from a subjective symptom, giving one example of each in asthma. (i) Outline the steps from endothelial damage to myocardial infarction in CHD. (j) Name four non-physical (intellectual, emotional, social or financial) impacts of chronic cardiorespiratory illness.</p>` +
    details('Show the answers', `<p>(a) Sinoatrial node (SAN) in right atrium -> atrial myocardium -> 0.1s delay at atrioventricular node (AVN) -> bundle of His in septum -> left and right bundle branches -> Purkinje fibres upward from ventricular apex. (b) Left ventricle must generate high pressure (~120 mmHg) to pump blood around the entire systemic body, whereas right ventricle pumps only a short distance to delicate lung capillaries. (c) Pulse: 60 to 100 bpm; BP: ~110/70 to 120/80 mmHg (hypertension >=140/90); Breathing: 12 to 20 breaths/min. (d) Your thumb has its own pulse artery, risking counting your own heart rate. (e) Keep your fingers on the radial wrist immediately after counting the pulse so the subject is unaware their chest rises are being counted. (f) Always the highest of three valid blows, because sub-maximal effort or poor lip seal lowers a blow whereas you cannot exceed true maximal airway calibre. (g) Both contract actively: diaphragm flattens downward and external intercostals pull ribs upward and outward, increasing thoracic volume and lowering alveolar pressure below atmospheric. (h) Sign = objective measurable indicator (wheeze on auscultation, PEFR <75%, SpO2 drop); Symptom = subjective patient experience (chest tightness, feeling breathless). (i) Hypertension/toxins injure endothelium -> LDL cholesterol + macrophages form foam cells and fibrous atheroma -> narrowed coronary lumen (angina) -> plaque rupture triggers platelet thrombus blocking artery -> myocardial necrosis (MI). (j) Missed schooling/concentration loss from poor sleep (intellectual); panic/health anxiety and reactive depression (emotional); avoiding sport/cold/social outings (social); lost earnings/early retirement from manual work plus travel/heating costs (financial).</p>`) + `
<p>In <strong>Lesson 3 (Unit A2 3: Providing Services)</strong>, we step into the <strong>compulsory 2-hour external examination</strong> sat by every Single and Double Award candidate, mastering Northern Ireland's HSC governance (DoH/SPPG, PHA, Trusts, RQIA, PCC, NISCC), key legislation, care planning, barriers to access, multidisciplinary teams and pre-release case-study exam technique.</p>`
  }
];