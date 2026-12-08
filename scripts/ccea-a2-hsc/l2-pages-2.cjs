/*
 * CCEA A2 Health & Social Care - Unit A2 2: Body Systems and Physiological Disorders
 * Pages 12 to 22 of 22. Exercise homeostasis, Asthma, COPD, Hypertension, CHD,
 * holistic PIES/financial impacts, MDT care, NI case study, Band 4 exemplar, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 12,
    title: 'Homeostatic responses to exercise and recovery curves',
    content: String.raw`
<p>In your Unit A2 2 practical, you record all four physiological indicators at rest, immediately after a standardised 3-minute step or cycle test, and at 1-to-2-minute intervals until baseline returns — comparing two contrasting adults (e.g. a trained club athlete vs a sedentary smoker). Study the summary cards and plotted recovery curve below.</p>` +
    figure(
      'hsc-a22-physiological-monitoring.png',
      'Clean 2D textbook diagram showing four resting/exercise monitoring cards above a plotted heart-rate step-test recovery curve comparing a trained athlete (lower resting HR, lower peak, fast 3-minute recovery) with an untrained individual (higher resting HR, higher peak, 8-minute recovery).',
      'Figure 2.5: Physiological status changes and post-exercise recovery kinetics in trained versus untrained adults.'
    ) + String.raw`
<h4>Explaining the negative-feedback causal chain</h4>
<ul>
<li><strong>Why heart rate and ventilation rise simultaneously:</strong> active leg muscles hydrolyse ATP rapidly, accelerating aerobic respiration and releasing extra $\text{CO}_2$ (forming carbonic acid $\text{H}_2\text{CO}_3 \rightleftharpoons \text{H}^+ + \text{HCO}_3^-$) plus lactate into venous blood. <strong>Central chemoreceptors in the medulla oblongata</strong> and peripheral chemoreceptors in the <strong>carotid and aortic bodies</strong> detect this drop in blood pH and signal the medullary cardiovascular and respiratory centres. Sympathetic impulses + adrenal <strong>adrenaline</strong> accelerate SAN firing and strengthen ventricular contractility ($\text{Cardiac Output} = \text{Heart Rate} \times \text{Stroke Volume}$), while phrenic and intercostal nerves drive faster, deeper breathing.</li>
<li><strong>Why systolic BP climbs sharply while diastolic BP stays steady:</strong> higher stroke volume raises peak systolic pressure (often to $150\text{ to }175\text{ mmHg}$), while local metabolic <strong>vasodilation</strong> of arterioles inside working muscles lowers total peripheral resistance so diastolic pressure stays near ~$75\text{ to }82\text{ mmHg}$.</li>
<li><strong>Why recovery takes minutes (EPOC):</strong> elevated post-exercise breathing and circulation repay <strong>Excess Post-exercise Oxygen Consumption (oxygen debt)</strong> — oxidising lactate in liver/heart, restoring oxymyoglobin and regenerating phosphocreatine before vagal parasympathetic tone restores rest.</li>
</ul>` +
    checkpoint(
      'What primary chemical stimulus is detected by chemoreceptors in the medulla oblongata and carotid/aortic bodies to drive increased heart rate and ventilation during exercise?',
      [
        { label: 'A rise in blood carbon dioxide concentration and hydrogen ions (lowering blood pH)', correct: true, feedback: 'Exactly right! Active muscles produce extra CO2 (forming carbonic acid and H+ ions) alongside lactate; chemoreceptors detect this drop in blood pH and signal the medulla control centres to boost cardiac output and ventilation.' },
        { label: 'A rise in plasma nitrogen gas', correct: false, feedback: 'Not quite. Inspired nitrogen is metabolically inert at normal atmospheric pressure; rising CO2 and falling blood pH drive respiratory and cardiovascular centres.' },
        { label: 'Pancreatic insulin binding to the tricuspid valve', correct: false, feedback: 'Not quite. Insulin regulates blood glucose uptake, whereas medullary chemoreceptors respond to blood CO2/pH and O2 changes.' },
        { label: 'Complete cessation of sinoatrial node firing', correct: false, feedback: 'Not quite. During exercise, sympathetic stimulation accelerates SAN firing rather than stopping it.' }
      ]
    )
  },

  {
    order: 13,
    title: 'Respiratory disorder 1: chronic bronchial asthma — triggers, pathology, diagnosis and care',
    content: String.raw`
<p>Section 3 of Unit A2 2 requires an in-depth investigation of <strong>one circulatory or respiratory disorder</strong>. Across Pages 13 to 16 we cover the four flagship CCEA choices — <strong>asthma</strong>, <strong>COPD</strong>, <strong>essential hypertension</strong> and <strong>coronary heart disease</strong> — so you can write with clinical authority on whichever disorder you select.</p>
<h4>Aetiology and triple airway narrowing in Asthma</h4>
<p><strong>Asthma</strong> is a chronic eosinophilic inflammatory disorder of the airways marked by bronchial hyper-responsiveness and <strong>reversible</strong> airflow obstruction. Inherited <strong>atopy</strong> (family link with eczema and allergic rhinitis) interacts with environmental <strong>triggers</strong>: house-dust mite allergens, pollen, pet dander, damp household mould spores, viral colds, cold dry air, exercise, tobacco/vape smoke, NSAIDs/aspirin and acute stress. Trigger exposure causes mast cells to release histamine and leukotrienes, producing <strong>three simultaneous airway changes</strong>: (1) <strong>bronchospasm</strong> (contraction of circular bronchiole smooth muscle), (2) <strong>mucosal oedema</strong> (inflammatory swelling of the airway lining), and (3) <strong>hypersecretion of thick mucus plugs</strong>, making expiration hard and wheezy.</p>
<h4>Signs vs symptoms, diagnosis and stepwise NICE/BTS management</h4>
<ul>
<li><strong>Subjective symptoms</strong> (felt by patient): tight band-like chest sensation, breathlessness (dyspnoea), nocturnal cough waking them around 3 a.m., panic/anxiety.</li>
<li><strong>Objective clinical signs</strong> (measured by clinician): audible polyphonic expiratory wheeze on stethoscope auscultation, tachypnoea ($>25\text{/min}$), accessory neck muscle use, inability to complete sentences, $\text{PEFR} <75\%$ (acute) or $<50\%$ (severe) of personal best, and $\text{SpO}_2 <92\%$ (life-threatening silent chest!).</li>
<li><strong>Diagnosis:</strong> 2-week <strong>PEFR diary</strong> showing $>20\%$ diurnal morning-dip variability; <strong>spirometry</strong> showing obstructive $\text{FEV}_1/\text{FVC} < 0.70$ that improves by $\ge 12\%$ (and $\ge 200\text{ mL}$) post-bronchodilator; and elevated <strong>FeNO</strong> (fractional exhaled nitric oxide $\ge 40\text{ ppb}$).</li>
<li><strong>Stepwise care:</strong> daily anti-inflammatory <strong>inhaled corticosteroid preventer</strong> (beclometasone/budesonide, or combined MART inhaler) + rapid beta-2 agonist <strong>reliever</strong> (blue salbutamol) via a <strong>valved spacer</strong> (rinsing mouth after steroids to prevent oral thrush!), annual flu jab, trigger control and a written <strong>Personalised Asthma Action Plan</strong>.</li>
</ul>` +
    practice(
      '(a) State two objective clinical signs and two subjective symptoms of an acute asthma exacerbation. (b) Explain how salbutamol and inhaled corticosteroids play complementary roles in asthma management.',
      '<p>(a) <strong>Objective signs:</strong> audible expiratory wheeze on chest auscultation and a measured Peak Expiratory Flow Rate below 75% of personal best (or tachypnoea / falling SpO2). <strong>Subjective symptoms:</strong> sensation of tight band-like chest constriction and perceived breathlessness or waking short of breath at night. (b) Salbutamol is a short-acting beta-2 adrenergic agonist (reliever) that relaxes bronchial smooth muscle within minutes during acute narrowing, but does not treat underlying mucosal inflammation. Inhaled corticosteroids (preventers) are used daily even when symptom-free to suppress eosinophilic swelling and mucus hypersecretion, preventing future attacks.</p>'
    )
  },

  {
    order: 14,
    title: 'Respiratory disorder 2: Chronic Obstructive Pulmonary Disease (COPD)',
    content: String.raw`
<p>How does <strong>Chronic Obstructive Pulmonary Disease (COPD)</strong> differ fundamentally from asthma? Whereas asthma typically begins in childhood/young adulthood with <em>reversible</em> allergic bronchospasm, COPD usually presents over age 40 with <strong>progressive, largely irreversible</strong> airflow limitation combining two destructive pathologies:</p>
<h4>1. Chronic Bronchitis + Emphysema</h4>
<ul>
<li><strong>Causes:</strong> <strong>long-term tobacco smoking</strong> accounts for ~85 to 90% of UK cases (toxic tar and reactive oxygen species), alongside occupational coal/silica/grain dusts, heavy indoor air pollution, and rare inherited <strong>alpha-1 antitrypsin deficiency</strong>.</li>
<li><strong>Chronic bronchitis (airway pathology):</strong> tar paralyses and destroys epithelial <strong>cilia</strong> while enlarging mucus glands; stagnant mucus traps bacteria (<em>Haemophilus influenzae, Streptococcus pneumoniae</em>), causing chronic daily productive cough for $\ge 3\text{ months}$ across two consecutive years and recurrent infective winter exacerbations.</li>
<li><strong>Emphysema (alveolar pathology):</strong> chronic neutrophil elastase enzymes digest elastin and break down delicate alveolar walls, merging millions of tiny alveoli into large, floppy air spaces (bullae). Surface area for diffusion plummets from ~$70\text{ m}^2$ to $<20\text{ m}^2$, and loss of elastic recoil causes small airways to collapse prematurely during expiration, trapping stale $\text{CO}_2$-rich air ("barrel chest").</li>
</ul>
<h4>2. Signs/symptoms, diagnosis and clinical management</h4>
<ul>
<li><strong>Symptoms vs signs:</strong> progressive exertional dyspnoea (MRC breathlessness scale), chronic morning sputum cough and fatigue (symptoms); pursed-lip breathing, barrel chest, peripheral cyanosis, reduced $\text{SpO}_2$ ($88\text{ to }92\%$ target in $\text{CO}_2$ retainers!), ankle oedema from right heart strain (<em>cor pulmonale</em>) and fixed obstructive spirometry (signs).</li>
<li><strong>Diagnosis:</strong> post-bronchodilator <strong>spirometry $\text{FEV}_1/\text{FVC} < 0.70$</strong> without full reversibility, chest X-ray (hyperinflated lungs, flattened diaphragm) and full blood count (secondary polycythaemia).</li>
<li><strong>Care:</strong> <strong>smoking cessation</strong> (single intervention that slows $\text{FEV}_1$ decline!), long-acting beta-2 (LABA) and antimuscarinic (LAMA) inhalers, short oral prednisolone + antibiotic rescue packs for infective flare-ups, pneumococcal/flu/COVID vaccines, 6-week multidisciplinary <strong>pulmonary rehabilitation</strong>, and <strong>Long-Term Oxygen Therapy (LTOT</strong> $\ge 15\text{ hrs/day}$ in chronic severe hypoxaemia).</li>
</ul>` +
    checkpoint(
      'On diagnostic spirometry and pathology, what distinguishes emphysema (in COPD) from chronic bronchial asthma?',
      [
        { label: 'Emphysema completely reverses to 100% normal lung function 15 minutes after a salbutamol inhaler', correct: false, feedback: 'Not quite. Large post-bronchodilator reversibility (>=12%) is the hallmark of asthma, whereas alveolar wall destruction in emphysema is permanent and largely irreversible.' },
        { label: 'Emphysema permanently destroys alveolar walls and elastin (slashing gas-exchange surface area and elastic recoil), showing persistent post-bronchodilator FEV1/FVC below 0.70', correct: true, feedback: 'Exactly right! Destroying alveolar septa reduces diffusion area permanently and causes airway collapse on expiration, producing fixed obstructive spirometry.' },
        { label: 'Emphysema is caused by gluten damaging intestinal villi', correct: false, feedback: 'Not quite. That is coeliac disease.' },
        { label: 'Asthma destroys the left ventricle whereas COPD blocks the aorta', correct: false, feedback: 'Not quite. Both asthma and COPD are obstructive respiratory disorders.' }
      ]
    )
  },

  {
    order: 15,
    title: 'Circulatory disorder 1: essential hypertension — the silent killer',
    content: String.raw`
<p>Turning to circulatory disorders, <strong>hypertension</strong> (persistently elevated systemic arterial blood pressure $\ge 140/90\text{ mmHg}$) affects roughly one in four Northern Ireland adults and is called the <strong>"silent killer"</strong> because most individuals feel completely well until a sudden stroke, myocardial infarction or kidney failure strikes!</p>
<h4>Causes, target-organ pathology, diagnosis and treatment</h4>
<ul>
<li><strong>Primary (essential, ~90 to 95%) vs secondary (~5 to 10%):</strong> essential hypertension arises from polygenic inheritance interacting with modifiable lifestyle factors — high dietary <strong>sodium</strong> ($>6\text{ g}$ salt/day expanding plasma volume osmotically), obesity, physical inactivity, excess alcohol, smoking, chronic cortisol/sympathetic stress and age-related arterial stiffening; secondary hypertension stems from renal artery disease, pre-eclampsia or adrenal tumours.</li>
<li><strong>Pathophysiology of organ damage:</strong> relentless high pulsatile pressure shears arterial endothelium (accelerating coronary and cerebral <strong>atherosclerosis</strong>), forces the left ventricle to pump against high afterload causing pathological <strong>left ventricular hypertrophy</strong> and eventual heart failure, scars glomerular capillaries (chronic kidney disease) and damages retinal microvessels (hypertensive retinopathy).</li>
<li><strong>Symptoms vs signs &amp; NICE diagnosis:</strong> usually asymptomatic (severe spikes may cause morning occipital headache, epistaxis nosebleeds or blurred vision); objective signs include clinic BP $\ge 140/90\text{ mmHg}$, confirmed cleanly via <strong>24-hour Ambulatory Blood Pressure Monitoring (ABPM</strong> average $\ge 135/85\text{ mmHg}$, ruling out white-coat anxiety!), fundoscopy, urine albumin:creatinine ratio and 12-lead ECG.</li>
<li><strong>NICE stepwise treatment:</strong> lifestyle salt/weight/alcohol/aerobic exercise changes alongside <strong>ACE inhibitors</strong> (ramipril — blocks angiotensin II vasoconstriction, first line under 55), <strong>Calcium Channel Blockers</strong> (amlodipine — relaxes arteriolar smooth muscle, first line 55+ or Black African/Caribbean heritage) and thiazide-like <strong>diuretics</strong> (indapamide — increases renal sodium/water excretion).</li>
</ul>` +
    practice(
      'Explain why NICE guidelines require 24-hour Ambulatory Blood Pressure Monitoring (ABPM) or home BP averages before starting lifelong antihypertensive tablets after one high GP clinic reading of 152/94 mmHg.',
      '<p>Up to a quarter of patients display <strong>white-coat hypertension</strong>: anxiety about sitting in a GP surgery activates the sympathetic nervous system and adrenaline release, temporarily elevating pulse and systolic/diastolic pressure above 140/90 mmHg even though their everyday home blood pressure is completely normal. Automated 24-hour ABPM takes readings every 20 to 30 minutes across normal work and sleep, preventing unnecessary lifelong medication and dangerous hypotensive dizziness/falls.</p>'
    )
  },

  {
    order: 16,
    title: 'Circulatory disorder 2: Coronary Heart Disease (atherosclerosis, angina and acute MI)',
    content: String.raw`
<p><strong>Coronary Heart Disease (CHD / ischaemic heart disease)</strong> remains a leading cause of premature death and disability in Northern Ireland. Trace the pathology step by step from initial endothelial injury to emergency reperfusion.</p>
<h4>Pathogenesis from fatty streak to myocardial infarction</h4>
<ol>
<li><strong>Endothelial injury:</strong> hypertension shear stress, cigarette carbon monoxide/free radicals or hyperglycaemia damage the smooth single-cell lining of the left or right coronary artery.</li>
<li><strong>Atheroma plaque formation:</strong> blood monocytes and excess <strong>LDL cholesterol</strong> penetrate the sub-endothelial wall, oxidising into lipid-laden <strong>foam cells</strong> covered by a fibrous smooth-muscle and calcium cap — an <strong>atheromatous plaque</strong> that narrows the coronary lumen and stiffens the wall.</li>
<li><strong>Stable angina pectoris:</strong> a $>70\%$ coronary stenosis supplies enough oxygen at rest, but during stair-climbing or cold weather, myocardial $\text{O}_2$ demand exceeds supply, causing temporary anaerobic lactic ischaemia and tight central chest pain easing within 5 minutes of rest or <strong>sublingual GTN spray</strong> (coronary vasodilator).</li>
<li><strong>Atherothrombosis &amp; Acute Myocardial Infarction (MI):</strong> if an unstable plaque's fibrous cap fissures, platelets aggregate within seconds to form an occlusive <strong>coronary thrombus</strong> blocking blood flow completely downstream — starving cardiac myocytes of oxygen and causing irreversible myocardial necrosis (heart attack).</li>
</ol>
<h4>Diagnosis and clinical interventions</h4>
<ul>
<li><strong>Investigations:</strong> <strong>12-lead ECG</strong> (ST-segment elevation in STEMI or T-wave inversion), venous blood <strong>cardiac troponin I/T</strong> (rises within 3 to 6 hours of muscle cell death), fasting lipid/HbA1c bloods, <strong>echocardiogram</strong> (assessing ventricular wall motion and ejection fraction) and X-ray dye <strong>coronary angiography</strong>.</li>
<li><strong>Medical &amp; surgical treatment:</strong> emergency <strong>Primary Percutaneous Coronary Intervention (PCI</strong> — balloon angioplasty + drug-eluting metal stent reopening the blocked artery within 90 to 120 minutes!) or <strong>Coronary Artery Bypass Graft (CABG)</strong> for triple-vessel disease; lifelong secondary prevention via dual <strong>antiplatelets</strong> (aspirin + clopidogrel/ticagrelor), <strong>statins</strong> (atorvastatin), <strong>beta-blockers</strong> (bisoprolol) and <strong>ACE inhibitors</strong> (ramipril), plus Phase 1–4 <strong>cardiac rehabilitation</strong>.</li>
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
    order: 17,
    title: 'Comparing disorders and analysing holistic PIES, work and financial impacts',
    content: String.raw`
<p>In Section 4 of Unit A2 2, explaining biology alone only unlocks half the marks unless you evaluate how living with chronic cardiorespiratory illness reshapes every dimension of the individual's daily life. Study the comparative clinical and holistic framework below.</p>` +
    figure(
      'hsc-a22-disorder-pathway.png',
      'Clean 2D textbook diagram comparing Chronic Bronchial Asthma on the left with Coronary Heart Disease on the right across causes, pathophysiology, clinical signs/symptoms and treatments, above holistic PIES and financial impacts.',
      'Figure 2.6: Side-by-side pathology, management and holistic PIES impact framework for Unit A2 2.'
    ) + String.raw`
<h4>Systematic holistic impact analysis</h4>
<ul>
<li><strong>Physical:</strong> exertional breathlessness on stairs or washing, crushing angina or nocturnal cough fragmenting sleep, hospitalisations, and medication side effects (oral candidiasis/tremor from inhalers, statin myalgia, beta-blocker fatigue, bruising on antiplatelets).</li>
<li><strong>Intellectual:</strong> missed school/college days in teenage asthma (lowering exam attainment), daytime brain fog from nocturnal hypoxia, and health-literacy demands of managing multi-drug cardiac blister packs or peak-flow zones.</li>
<li><strong>Emotional:</strong> acute terror when gasping for air or fearing a fatal second MI during sexual intimacy or walking alone; grief for lost physical identity, lowered self-esteem, embarrassment carrying oxygen cylinders or spacers, and clinical <strong>reactive depression</strong> (~25% post-MI and severe COPD).</li>
<li><strong>Social, lifestyle, employment &amp; financial:</strong> giving up team sport, smoky pubs, cold winter walks or overseas flights breeds loneliness; HGV/bus drivers lose Group 2 licensing temporarily post-MI, and manual workers (joiners, bakers, warehouse staff) face sick-pay drops, medical retirement, PIP claims and higher winter home-heating bills.</li>
</ul>` +
    practice(
      'Explain how severe COPD or post-MI heart failure in a 58-year-old warehouse supervisor can affect both the individual emotional well-being and their partner daily life.',
      '<p><strong>Individual emotional well-being:</strong> Persistent dyspnoea and reduced exercise tolerance can strip away the supervisor pride as a household earner, triggering frustration, loss of autonomy, lowered self-esteem, acute anxiety about sudden breathlessness or cardiac arrest, and clinical low mood. <strong>Impact on partner:</strong> The partner often transitions into an unpaid informal carer, taking on heavy household chores, medication reminders and hospital drives while worrying constantly at night about breathing or chest pain, potentially cutting their own working hours and experiencing social restriction and carer fatigue.</p>'
    )
  },

  {
    order: 18,
    title: 'Multidisciplinary care pathways, NICHS support and PAR-Q safety in practical work',
    content: String.raw`
<p>Supporting someone living with CHD, hypertension, asthma or COPD brings Northern Ireland's statutory multidisciplinary teams together with specialist voluntary charities:</p>
<ul>
<li><strong>GP &amp; Practice Nurse:</strong> initial assessment, spirometry/ECG/ABPM, prescribing, inhaler-technique checks, annual chronic-disease reviews and vaccination.</li>
<li><strong>Consultant Cardiologist / Respiratory Physician:</strong> coronary angiography/PCI stenting, complex severe biologic asthma therapy (omalizumab/mepolizumab) and inpatient stabilisation.</li>
<li><strong>Cardiac Rehabilitation / Respiratory Nurse Specialist:</strong> co-produces Personalised Asthma Action Plans, titrates heart-failure drugs and leads 8-week outpatient rehabilitation.</li>
<li><strong>Physiotherapist, Dietitian, OT, Pharmacist &amp; Psychologist:</strong> graded aerobic exercise and active-cycle sputum clearance (physio); Mediterranean low-salt/low-saturate lipid diet (dietitian); stairlifts, perching stools and bath rails conserving energy in COPD/heart failure (OT); New Medicine Service adherence checks (pharmacist); CBT for post-MI panic (psychologist).</li>
<li><strong>Voluntary sector:</strong> <strong>Northern Ireland Chest Heart and Stroke (NICHS)</strong> (Post-Rehab exercise maintenance, Respiratory Support Groups, family support) and <strong>Asthma + Lung UK</strong> helpline.</li>
</ul>
<h4>Documenting PAR-Q safety and standardisation in your own A2 2 practical</h4>
<p>Always evidence: (1) signed <strong>PAR-Q health screening</strong> and informed consent (excluding anyone with chest pain, uncontrolled BP or acute wheeze); (2) flat trainers, non-slip fixed-height step, metronome pace, drinking water and immediate stop rules; (3) alcohol-wiped BP cuffs/oximeters and single-use peak-flow mouthpieces; and (4) identical room temperature and 5-minute seated pre-rest for both volunteers.</p>` +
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
    order: 19,
    title: 'Applied Northern Ireland case study: Rory and Declan physiological data and stable angina',
    content: String.raw`
<p>Practise linking primary step-test readings directly to underlying cardiac and respiratory pathology in this original Northern Ireland scenario.</p>` +
    callout('case', 'Case brief: Rory and Declan (original scenario).', 'For an A2 2 comparison, two consenting adult brothers in Craigavon complete a gentle 3-minute step test after PAR-Q clearance. Rory (aged 26, GAA midfielder, non-smoker) records resting HR 56 bpm, BP 116/74 mmHg, breathing rate 13/min and PEFR 610 L/min; immediately post-exercise his HR is 118 bpm, returning to 56 bpm inside 3 minutes. Declan (aged 49, sedentary HGV driver, 20-a-day smoker with BMI 32) records resting HR 86 bpm, BP 146/92 mmHg, breathing rate 18/min and PEFR 430 L/min (predicted 570 L/min); post-exercise his HR reaches 158 bpm and takes 9 minutes to return to baseline. Two months later, Declan visits his GP in the Southern HSC Trust reporting tight central chest heaviness whenever he climbs into his lorry cab on cold mornings, easing after five minutes of rest.') + String.raw`
<p>Spot the three baseline clues and the new clinical diagnosis:</p>
<ol>
<li><strong>Stage 1 hypertension ($146/92\text{ mmHg} \ge 140/90$):</strong> accelerates endothelial shear injury inside Declan's coronary arteries (confirm via 24-hour ABPM).</li>
<li><strong>Deconditioned stroke volume vs athletic cardiac hypertrophy:</strong> Rory's thick, strong left ventricle ejects ~90 mL per beat so 56 bpm supplies 5 L/min effortlessly; Declan's smaller stroke volume forces 86 bpm at rest, 158 bpm post-stepping and a 9-minute EPOC recovery.</li>
<li><strong>Smoking airway obstruction ($\text{PEFR } 430\text{ vs }570\text{ L/min}$ predicted):</strong> warrants spirometry screening for early COPD!</li>
<li><strong>Stable angina pectoris secondary to coronary atherosclerosis:</strong> cold morning vasoconstriction + climbing effort exceeds narrowed coronary oxygen supply, requiring Rapid Access Chest Pain referral, DVLA Group 2 HGV review, GTN spray, aspirin, atorvastatin, ramipril and PHA Stop Smoking support.</li>
</ol>` +
    practice(
      'Explain physiologically why Rory resting heart rate of 56 bpm is healthy bradycardia rather than a disorder, using the cardiac output equation.',
      String.raw`<p>Cardiac output equals heart rate multiplied by stroke volume ($\text{CO} = \text{HR} \times \text{SV}$). Years of GAA aerobic training have strengthened and thickened Rory left ventricular myocardium (physiological cardiac hypertrophy), increasing his resting stroke volume (~$90\text{ mL}$ per beat vs ~$65\text{ mL}$ untrained). Because each contraction ejects more oxygenated blood, Rory sinoatrial node requires fewer beats per minute ($56\text{ bpm} \times 90\text{ mL} \approx 5.0\text{ L/min}$) under high vagal parasympathetic tone to deliver the same resting cardiac output.</p>`
    )
  },

  {
    order: 20,
    title: 'Annotated Band 4 portfolio extract: physiological interpretation and holistic disorder care',
    content: String.raw`
<p>Study how the model Unit A2 2 portfolio extract below connects primary measurement data, chemoreceptor mechanisms and person-centred care seamlessly.</p>` +
    callout('task', 'Portfolio writing focus (Unit A2 2 top mark band):', 'Interpret primary pre- and post-exercise physiological data using accurate cardiorespiratory mechanisms, and evaluate holistic impacts of a named disorder.') + String.raw`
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
    order: 21,
    title: 'Unit A2 2 practice tasks with complete model answers',
    content: String.raw`
<p>Complete all three structured tasks below before opening the reveal boxes to check your physiological precision.</p>
<h4>Question 1: Gas exchange and transport (AO1)</h4>
<p>Explain how four structural features of alveoli and their surrounding capillaries maximise gaseous exchange, and describe how oxygen is transported from the alveolus to a respiring cardiac muscle cell.</p>` +
    details('Show the model answer and criteria', String.raw`<p><strong>Criteria:</strong> Names four distinct structural adaptations linked to diffusion rate, plus oxyhaemoglobin loading and unloading.<br><strong>Model answer:</strong> First, ~300 million alveoli provide a vast total surface area (~$70\text{ m}^2$) for simultaneous gas diffusion. Second, both the squamous alveolar epithelium and the capillary endothelium are a single flattened cell thick, creating an ultra-short diffusion pathway (~$0.5\text{ }\mu\text{m}$). Third, a dense network of narrow capillaries forces erythrocytes to squeeze through single-file close to the alveolar wall while continuous blood flow and ventilation maintain a steep partial-pressure gradient. Fourth, a thin moist lining containing pulmonary surfactant dissolves diffusing gases and lowers surface tension to prevent alveolar collapse during expiration. Once oxygen diffuses into the capillary plasma and enters erythrocytes, four $\text{O}_2$ molecules bind reversibly to the iron ($\text{Fe}^{2+}$) haem groups of each haemoglobin molecule to form bright red <strong>oxyhaemoglobin</strong>. Carried via the pulmonary vein, left atrium, bicuspid valve, left ventricle, aorta and coronary arteries to respiring myocardium (where $\text{O}_2$ partial pressure is low and $\text{CO}_2$ is high: the Bohr shift), oxyhaemoglobin dissociates to release free oxygen into myocyte mitochondria.</p>`) + String.raw`
<h4>Question 2: Practical protocol and validity (AO2)</h4>
<p>Outline the step-by-step protocol you would follow to compare resting and post-exercise pulse, blood pressure, breathing rate and peak flow in two volunteers safely and validly.</p>` +
    details('Show the model answer and criteria', String.raw`<p><strong>Criteria:</strong> Covers PAR-Q safety/consent, pre-test standardisation, accurate order/technique of all 4 readings, standardised exercise and timed recovery.<br><strong>Model answer:</strong> First, obtain written informed consent and complete a PAR-Q screening to confirm neither volunteer has unstable cardiac, BP or respiratory illness. Standardise preparation: both avoid caffeine, nicotine and heavy meals for 2 hours, wear flat non-slip shoes, and rest quietly seated for 5 minutes in the same room. Measure baseline resting indicators: count radial pulse (index/middle fingers) for 60s, immediately count unobtrusive chest rises for 60s for breathing rate, measure brachial BP with a correctly sized cuff at heart level (average of two readings), and record the highest of three standing blows on a zeroed Wright peak flow meter using a fresh disposable mouthpiece. Next, both complete an identical 3-minute step test (fixed bench height and metronome pace, stopping immediately if dizzy or breathless). Immediately on sitting at $t = 0\text{ min}$, record pulse, BP, breathing rate and PEFR, repeating at 2-minute intervals until all values return to resting baseline.</p>`) + String.raw`
<h4>Question 3: Diagnostic and treatment pathway (AO2 + AO3)</h4>
<p>Compare how diagnostic tests and treatments address the underlying pathology in COPD (or asthma) versus Coronary Heart Disease.</p>` +
    details('Show the model answer and criteria', String.raw`<p><strong>Criteria:</strong> Accurate pairing of diagnostic tools and pharmacological/surgical/rehab interventions to each disorder specific pathology.<br><strong>Model answer:</strong> In obstructive airway disease (asthma/COPD), pathology centres on bronchial inflammation, smooth-muscle bronchospasm, alveolar elastin loss (in COPD) and mucus narrowing airflow; consequently, diagnosis relies on functional airflow tests (spirometry $\text{FEV}_1/\text{FVC} < 0.70$ with bronchodilator reversibility testing and 2-week PEFR diaries), and treatment targets airway calibre directly via inhaled beta-2/muscarinic bronchodilators, anti-inflammatory inhaled corticosteroids, smoking cessation and pulmonary rehabilitation. Conversely, in Coronary Heart Disease, pathology centres on lipid atheroma narrowing coronary arteries and platelet thrombosis starving myocardium of blood; diagnosis therefore uses electrical ischaemia tracing (12-lead ECG), myocardial necrosis biomarkers (serum troponin) and X-ray dye coronary angiography, while treatment restores perfusion and prevents clots using GTN vasodilators, antiplatelets (aspirin), LDL-lowering statins, PCI coronary stenting or CABG bypass grafts and cardiac rehabilitation.</p>`)
  },

  {
    order: 22,
    title: 'Retrieval recap and bridge to Unit A2 3',
    content: String.raw`
<p>You have mastered all 22 pages of CCEA Unit A2 2 (Body Systems and Physiological Disorders). Check all ten core retrieval questions below before moving to your compulsory examination unit, A2 3.</p>
<h4>10-point active recall check</h4>
<p>(a) Name the exact positions of the tricuspid, bicuspid, pulmonary semilunar and aortic semilunar valves. (b) Trace the electrical conduction pathway from SAN to Purkinje fibres and match P, QRS and T waves on an ECG. (c) State the normal adult resting ranges for pulse rate, blood pressure and breathing rate. (d) Why must you never use your thumb to palpate a radial pulse, and how do you count breathing rate unobtrusively? (e) When recording three peak flow blows, do you record the mean or the highest reading, and why? (f) Contrast quiet inspiration, quiet expiration and forced expiration. (g) Distinguish asthma from COPD on spirometry reversibility and alveolar pathology. (h) Distinguish an objective clinical sign from a subjective symptom. (i) Outline the steps from endothelial damage to myocardial infarction in CHD. (j) Name four non-physical (intellectual, emotional, social or financial) impacts of chronic cardiorespiratory illness.</p>` +
    details('Show the answers', `<p>(a) Tricuspid (right AV) = between right atrium and right ventricle; Bicuspid/mitral (left AV) = between left atrium and left ventricle; Pulmonary semilunar = exit of right ventricle into pulmonary artery; Aortic semilunar = exit of left ventricle into aorta. (b) SAN -> atria (P wave) -> 0.1s delay at AVN -> bundle of His -> Purkinje fibres upward from apex (QRS complex = ventricular depolarisation; T wave = ventricular repolarisation). (c) Pulse: 60 to 100 bpm; BP: ~110/70 to 120/80 mmHg (hypertension >=140/90); Breathing: 12 to 20 breaths/min. (d) Thumb has its own pulse artery; keep fingers on wrist after pulse count so volunteer does not consciously alter breathing. (e) Always the highest of three valid blows, as sub-maximal effort lowers a blow whereas you cannot exceed true airway calibre. (f) Quiet inspiration = active contraction of diaphragm + external intercostals; quiet expiration = passive relaxation + elastic recoil; forced expiration = active contraction of internal intercostals + abdominal muscles. (g) Asthma shows >=12% post-bronchodilator reversibility with intact alveoli; emphysema in COPD permanently destroys alveolar walls, leaving fixed FEV1/FVC <0.70. (h) Sign = objective measurable indicator (wheeze, SpO2, troponin); Symptom = subjective patient experience (chest tightness, feeling breathless). (i) Hypertension/toxins injure endothelium -> LDL + macrophages form atheroma -> narrowed lumen (angina) -> plaque rupture triggers platelet thrombus blocking artery -> myocardial necrosis (MI). (j) Concentration/school loss from nocturnal hypoxia (intellectual); panic and reactive depression (emotional); avoiding sport/cold outings (social); lost HGV/manual wages plus heating/clinic costs (financial).</p>`) + String.raw`
<p>In <strong>Unit A2 3 (Providing Services)</strong>, we step into the <strong>compulsory 2-hour external examination</strong> sat by every Single and Double Award candidate, mastering Northern Ireland's HSC governance (DoH/SPPG, PHA, Trusts, RQIA, PCC, NISCC), key legislation, care planning, barriers to access, Self-Directed Support and pre-release case-study exam technique.</p>`
  }
];