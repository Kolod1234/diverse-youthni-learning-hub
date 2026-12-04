/*
 * CCEA A2 Health & Social Care - 7 Unit Quizzes (10 high-rigour questions each = 70 questions).
 * Strictly aligned to the official CCEA GCE Health & Social Care (2016) A2 specification.
 */
function mc(question, options, correctIndex, explanation) {
  return {
    question,
    question_type: 'multiple_choice',
    image_url: null,
    options,
    correct_answer: correctIndex,
    correct_text_answer: null,
    explanation,
    marks: 1,
    time_limit_seconds: null
  };
}

module.exports = [
  {
    order: 1,
    title: 'Quiz 1: Unit A2 1 - Applied Research',
    topic: 'A2 1: Applied Research',
    subtopic: 'Research Aims, Literature Review, Primary Methods, Ethics and Evaluation',
    description: '10 specification-aligned questions testing CCEA Unit A2 1 Applied Research portfolio skills and Northern Ireland research ethics.',
    questions: [
      mc(
        'How is CCEA Unit A2 1 (Applied Research) assessed across the Single and Double Award GCE routes?',
        [
          'A 2-hour external pre-release exam compulsory for Single Award only',
          'An internally assessed research portfolio marked by the centre and moderated by CCEA (optional for Single Award; compulsory for Double Award)',
          'A practical step-test physiology lab exam marked by RQIA',
          'An oral viva voce conducted by the Office for Research Ethics Committees NI'
        ],
        1,
        'Unit A2 1 is an internally assessed 5-stage research portfolio (optional for Single Award; compulsory for Double Award).'
      ),
      mc(
        'Which structure earns top-band marks in the Stage 2 Literature Review of a Unit A2 1 portfolio?',
        [
          'Summarising six Wikipedia pages one after another without citations',
          'Synthesising credible statutory (NISRA, PHA, DoH NI), academic and voluntary sources by theme, comparing agreement/divergence and citing via Harvard style',
          'Quoting only personal blogs written by influencers',
          'Waiting until after all recommendations are written before reading any secondary data'
        ],
        1,
        'CCEA moderators reward thematic synthesis across credible NI statutory, peer-reviewed and voluntary sources with accurate Harvard referencing.'
      ),
      mc(
        'Why must every candidate conduct a pilot study on 2 to 3 individuals who are excluded from the final sample before distributing their main questionnaire?',
        [
          'To increase the final sample size artificially',
          'To test completion time, identify ambiguous, leading or double-barrelled questions and document concrete refinements without contaminating final responses',
          'Because UK GDPR requires publishing pilot participants full names',
          'To guarantee that 100% of respondents agree with the hypothesis'
        ],
        1,
        'Piloting detects flawed wording, layout errors or overlapping bands early, and excluding pilot testers prevents prior exposure biasing the main sample.'
      ),
      mc(
        'A student surveys whoever is willing and available in a college common room at lunchtime (N = 20), and interviews one purposely chosen registered social worker. Which two sampling methods have been combined?',
        [
          'Stratified random sampling and systematic sampling',
          'Opportunity (convenience) sampling and purposive sampling',
          'Simple random census and quota sampling',
          'Double-blind cluster sampling'
        ],
        1,
        'Recruiting accessible willing volunteers at lunchtime is opportunity sampling, while deliberately selecting an expert practitioner for their role is purposive sampling.'
      ),
      mc(
        'Which sampling technique relies on initial participants referring other contacts from a hidden or hard-to-reach group (such as informal young adult carers)?',
        [
          'Systematic sampling',
          'Stratified sampling',
          'Snowball sampling',
          'Simple random sampling'
        ],
        2,
        'Snowball sampling recruits hard-to-reach populations via peer-to-peer referrals when no complete sampling frame exists.'
      ),
      mc(
        'What is the accurate ethical distinction between "anonymity" and "confidentiality" in primary health and social care research?',
        [
          'They mean the exact same thing in every research method',
          'Anonymity means no identifying names are ever collected (even the researcher cannot trace who wrote which sheet); confidentiality means the researcher knows who participated (e.g. in an interview) but removes all identifiers from the report',
          'Confidentiality means publishing participants real addresses in the appendix',
          'Anonymity only applies to secondary NISRA tables'
        ],
        1,
        'Self-completion questionnaires without names provide anonymity, whereas face-to-face interviews rely on confidentiality via pseudonyms/codes and secure UK GDPR storage.'
      ),
      mc(
        'Under CCEA safeguarding and ethical guidance for Unit A2 1, how should a sixth-form student safely investigate an issue involving children under 16 or adults lacking mental capacity?',
        [
          'Interview young children alone in a closed room without parental knowledge',
          'Survey or interview consenting adult parents, adult family carers or qualified early-years/care practitioners rather than conducting unsupervised research on vulnerable minors or incapacitated patients',
          'Secretly film a nursery playroom using a smartphone',
          'Access confidential HSC medical notes without permission'
        ],
        1,
        'Students must protect vulnerable groups from harm and consent breaches by gathering primary perspectives ethically from adult practitioners, parents or adult carers.'
      ),
      mc(
        'In a questionnaire (N = 20), Question 6 asks respondents to "Tick ALL barriers that apply". Fifteen tick Waiting lists, twelve tick Transport and eight tick Stigma. Why is a pie chart INVALID for displaying Question 6?',
        [
          'Because pie charts can only be drawn by hand',
          'Because categories are non-mutually-exclusive (total responses = 35 across 20 people, exceeding 100%), so a labelled bar chart must be used instead',
          'Because quantitative data can never be graphed in Unit A2 1',
          'Because percentages cannot be calculated when N = 20'
        ],
        1,
        'Pie charts are valid only when mutually exclusive categories sum to 100% of a whole; multi-select items require a frequency table and bar chart.'
      ),
      mc(
        'What is meant by "methodological triangulation" in Stage 4 of your Unit A2 1 analysis?',
        [
          'Drawing triangular diagrams instead of bar charts',
          'Cross-checking quantitative primary statistics, qualitative primary themes/quotes and secondary literature review sources to verify and deepen conclusions',
          'Asking the exact same leading question three times on one page',
          'Surveying exactly three participants in total'
        ],
        1,
        'Triangulation strengthens validity by showing how numerical patterns, lived qualitative explanations and published secondary studies corroborate or nuance one another.'
      ),
      mc(
        'Which criterion must every Stage 5 Recommendation meet to earn full marks in CCEA Unit A2 1?',
        [
          'It must demand billions of pounds of new hospital building unrelated to your survey',
          'It must link directly to a specific finding from your own Stage 4 analysis and propose a realistic, actionable step for a named practitioner, setting or future researcher',
          'It must introduce a brand-new topic never mentioned in the aim or results',
          'It must claim your 20-person opportunity sample had zero limitations'
        ],
        1,
        'CCEA rewards realistic, practical recommendations anchored explicitly to gaps uncovered in your own primary data.'
      )
    ]
  },

  {
    order: 2,
    title: 'Quiz 2: Unit A2 2 - Body Systems and Physiological Disorders',
    topic: 'A2 2: Body Systems and Physiological Disorders',
    subtopic: 'Circulatory and Respiratory Physiology, Exercise Monitoring and Disorders',
    description: '10 specification-aligned questions covering the circulatory and respiratory systems, physiological monitoring around exercise, and holistic disorder pathways.',
    questions: [
      mc(
        'Which TWO body systems and FOUR practical physiological measurements are prescribed by the CCEA Unit A2 2 specification?',
        [
          'Digestive and urinary systems; blood glucose, BMI, ketones and urine pH',
          'Circulatory and respiratory systems; pulse rate, blood pressure, breathing rate and peak expiratory flow rate (PEFR)',
          'Endocrine and nervous systems; reflex time, pupil dilation, thyroxine and temperature',
          'Skeletal and integumentary systems; bone DEXA and skinfold callipers'
        ],
        1,
        'CCEA Unit A2 2 focuses strictly on the circulatory and respiratory systems and practical measurement of pulse, BP, breathing rate and peak flow around exercise (endocrine/digestive sit in AS 7).'
      ),
      mc(
        'Trace the correct sequence of intrinsic electrical excitation across the heart during one cardiac cycle:',
        [
          'Purkinje fibres -> Bundle of His -> Left atrium -> Sinoatrial node',
          'Sinoatrial node (SAN) -> Atrial systole -> 0.1s delay at Atrioventricular node (AVN) -> Bundle of His -> Purkinje fibres -> Ventricular systole',
          'Aortic valve -> Pulmonary vein -> Tricuspid node -> Diaphragm',
          'Medulla oblongata -> Bicuspid valve -> Coronary sinus -> SAN'
        ],
        1,
        'The myogenic impulse starts at the SAN pacemaker in the right atrium, pauses ~0.1s at the AVN so ventricles fill completely, then travels down the bundle of His and Purkinje fibres to contract the ventricles from the apex upward.'
      ),
      mc(
        'Why is the myocardium of the left ventricle roughly three times thicker than the myocardium of the right ventricle?',
        [
          'Because the left ventricle pumps deoxygenated blood into the vena cava',
          'Because the left ventricle must generate high hydrostatic pressure (~120 mmHg) to pump oxygenated blood through the aorta around the entire systemic circulation, whereas the right ventricle pumps only to nearby delicate lung capillaries',
          'Because the left ventricle contains pocket valves along its lumen',
          'Because blood in the left ventricle has twice the viscosity of venous blood'
        ],
        1,
        'Systemic vascular resistance across the whole body is far greater than short-distance pulmonary resistance, requiring a thicker muscular left ventricular wall (while protecting fragile alveoli from high pressure).'
      ),
      mc(
        'What mechanical changes occur during quiet inspiration at rest?',
        [
          'External intercostals and diaphragm relax passively, lowering thoracic volume',
          'External intercostal muscles contract (lifting ribs up and out) and the diaphragm contracts and flattens, increasing thoracic volume and dropping alveolar pressure below atmospheric pressure',
          'Internal intercostal muscles contract forcefully to push air into the trachea',
          'Alveolar surfactant contracts to squeeze carbon dioxide into pulmonary veins'
        ],
        1,
        'Quiet inspiration is an active process: contracting external intercostals and flattening diaphragm expand thoracic volume so intrapulmonary pressure falls below atmospheric pressure.'
      ),
      mc(
        'Why must a practitioner or student NEVER use their thumb to palpate a service user radial pulse, and how should they count breathing rate immediately afterward?',
        [
          'Thumb pressure stops arterial blood flow completely; ask the user to breathe as deeply as possible',
          'The thumb has its own prominent artery (risking counting your own pulse); keep fingers gently on the wrist while unobtrusively counting chest rises for 60s so the user does not consciously alter their breathing',
          'Thumbs carry static electricity; measure breathing for 5 seconds and multiply by 12',
          'Radial pulse can only be felt with a stethoscope'
        ],
        1,
        'Using index and middle fingers avoids feeling your own thumb pulse, and counting respiration unobtrusively while appearing to check the wrist prevents Hawthorne/conscious breathing changes.'
      ),
      mc(
        'When measuring Peak Expiratory Flow Rate (PEFR) using a Wright peak flow meter with a clean disposable mouthpiece, which value is recorded from three valid standing blows?',
        [
          'The lowest of the three readings',
          'The arithmetic mean of the three readings',
          'The highest of the three valid readings, compared against predicted charts for age, biological sex and height',
          'The sum of all three readings divided by resting pulse rate'
        ],
        2,
        'Poor lip seal or hesitation can artificially lower an attempt, whereas you cannot blow faster than your true maximal bronchial calibre; therefore clinicians always record the best of three blows.'
      ),
      mc(
        'Immediately after a 3-minute step test, a healthy adult blood pressure shifts from 118/76 mmHg at rest to 156/78 mmHg. Why does systolic pressure rise sharply while diastolic pressure stays nearly flat?',
        [
          'Sympathetic stimulation increases left ventricular stroke force (raising systolic pressure), while metabolic vasodilation of arterioles inside active leg muscles lowers peripheral resistance during diastole',
          'The aortic semilunar valve stops closing after exercise',
          'Total blood plasma volume doubles during three minutes of stepping',
          'Diastolic pressure measures air pressure inside the bronchioles'
        ],
        0,
        'Stronger ventricular contraction boosts peak systolic pressure, while arteriolar vasodilation in working skeletal muscle lets blood run off smoothly during ventricular relaxation.'
      ),
      mc(
        'Which option correctly separates an OBJECTIVE clinical sign from a SUBJECTIVE symptom in acute bronchial asthma?',
        [
          'Sign: patient says "my chest feels tight"; Symptom: PEFR measured at 48% of personal best',
          'Sign: audible expiratory wheeze on auscultation and PEFR <75% predicted (or SpO2 drop); Symptom: patient-reported feeling of chest tightness and breathlessness',
          'Both wheeze and PEFR are subjective symptoms',
          'Asthma produces neither signs nor symptoms between hospital admissions'
        ],
        1,
        'Signs are objectively observable/measurable by a clinician (wheeze, tachypnoea, low PEFR, SpO2), whereas symptoms are subjectively felt and reported by the individual.'
      ),
      mc(
        'In Coronary Heart Disease (CHD), how do a sublingual GTN spray, a daily statin (atorvastatin) and low-dose aspirin target different parts of the pathology?',
        [
          'All three dissolve existing calcium bone spurs inside the lungs',
          'GTN rapidly vasodilates coronary/systemic vessels to relieve acute angina pain; statins inhibit liver cholesterol synthesis to lower LDL plaque progression; low-dose aspirin inhibits platelet aggregation to prevent fatal coronary thrombus',
          'GTN is an antibiotic, statins raise blood glucose, and aspirin acts as a bronchodilator',
          'Statins are used only during acute asthma attacks'
        ],
        1,
        'Each medicine targets a distinct step of atherosclerosis and atherothrombosis alongside PCI stenting and Phase 1-to-4 cardiac rehabilitation.'
      ),
      mc(
        'Why does an A2 2 portfolio lose marks if it explains coronary atherosclerosis or asthma biology accurately but omits PIES, employment and family impacts?',
        [
          'Because biology carries zero marks in Unit A2 2',
          'Because CCEA Unit A2 2 explicitly assesses holistic effects of the physiological disorder on the individual physical, intellectual, emotional, social, lifestyle and financial well-being',
          'Because Unit A2 2 is a sociology family unit with no physiological content',
          'Because chronic disorders never affect mental health or income'
        ],
        1,
        'Top-band A2 2 work links physiological symptoms (dyspnoea, angina fatigue) directly to sleep/concentration, health anxiety/depression, social withdrawal and lost earnings.'
      )
    ]
  },

  {
    order: 3,
    title: 'Quiz 3: Unit A2 3 - Providing Services',
    topic: 'A2 3: Providing Services',
    subtopic: 'NI HSC Governance, Legislation, Care Planning, Barriers, MDTs and Quality Assurance',
    description: '10 exam-standard questions preparing Single and Double Award candidates for the compulsory 2-hour CCEA Unit A2 3 pre-release examination.',
    questions: [
      mc(
        'Following the closure of the former Health and Social Care Board (HSCB) in April 2022, which body within Northern Ireland Department of Health now plans, commissions and oversees HSC Trust performance alongside the PHA?',
        [
          'NHS England Commissioning Board',
          'The Strategic Planning and Performance Group (SPPG)',
          'The Patient and Client Council (PCC)',
          'Local Council Environmental Health Departments'
        ],
        1,
        'Under the Health and Social Care Act (NI) 2022, HSCB functions transferred to the Department of Health Strategic Planning and Performance Group (SPPG).'
      ),
      mc(
        'Which statement accurately distinguishes the statutory roles of RQIA, NISCC and the Patient and Client Council (PCC) in Northern Ireland?',
        [
          'PCC closes unsafe nursing homes; RQIA registers social work students; NISCC runs ambulance dispatch',
          'RQIA registers, inspects (unannounced) and enforces standards on care facilities/services; NISCC registers and regulates the conduct/Fitness to Practise of social workers and social care staff; PCC represents the public voice and provides independent complaints advocacy',
          'All three bodies have identical legal powers to strike doctors off the medical register',
          'RQIA only inspects schools and has no role in nursing homes or hospitals'
        ],
        1,
        'Confusing RQIA (service/facility inspection & enforcement), NISCC/NMC/HCPC (individual workforce registration) and PCC (advocacy/voice, no closure powers) is a classic A2 3 exam pitfall.'
      ),
      mc(
        'Which Northern Ireland legislation entitles unpaid family carers to an independent assessment of their own needs AND enables eligible service users to receive cash payments to employ their own Personal Assistants?',
        [
          'The Equality Act 2010',
          'The Carers and Direct Payments Act (NI) 2002',
          'The Public Health Act 1848',
          'The Food Hygiene Rating Act (NI) 2016'
        ],
        1,
        'The Carers and Direct Payments Act (NI) 2002 underpins statutory Carer Assessments and Direct Payments / Self-Directed Support in Northern Ireland.'
      ),
      mc(
        'Which two Northern Ireland legal provisions require HSC Trusts and service providers to make "reasonable adjustments" for disabled service users and screen public policies for equality across nine categories?',
        [
          'Disability Discrimination Act 1995 (DDA) and Section 75 of the Northern Ireland Act 1998',
          'Mental Health Act 1983 (England & Wales) and Care Act 2014',
          'Matrimonial Causes (NI) Order 1978 and Consumer Rights Act',
          'Clean Air Act and Highway Code'
        ],
        0,
        'Unlike Great Britain (Equality Act 2010), Northern Ireland enforces reasonable adjustments through the Disability Discrimination Act 1995 (plus SENDO 2005) and public-sector equality duties through Section 75 of the NI Act 1998.'
      ),
      mc(
        'What are the five sequential stages of the Care Planning Cycle used across Northern Ireland HSC Trusts?',
        [
          'Diagnosis -> Prescription -> Surgery -> Invoice -> Discharge',
          'Referral -> Holistic Assessment (e.g. UNOCINI / NISAT) -> Care Planning -> Implementation -> Monitoring and Review',
          'Inspection -> Enforcement -> Tribunal -> Closure -> Appeal',
          'Pre-contemplation -> Contemplation -> Action -> Relapse -> Termination'
        ],
        1,
        'Care management moves systematically from referral and holistic PIES/risk assessment to co-produced care planning, multidisciplinary implementation and ongoing/scheduled review.'
      ),
      mc(
        'Why do voluntary (third-sector) organisations such as Age NI, Mencap NI, Praxis Care and Action Mental Health still face limitations despite offering flexible, non-stigmatising person-centred support?',
        [
          'Because voluntary charities are legally banned from employing trained staff',
          'Because short-term grant/contract insecurity, reliance on fundraising/volunteers and uneven rural coverage create a "postcode lottery", and charities lack statutory safeguarding or prescribing powers',
          'Because voluntary organisations charge mandatory £500 membership fees to all service users',
          'Because voluntary providers refuse to work alongside HSC Trusts'
        ],
        1,
        'Balanced A2 3 evaluation contrasts voluntary agility, advocacy and peer warmth against precarious funding cycles, geographical gaps and reliance on statutory clinical/legal powers.'
      ),
      mc(
        'When a patient who speaks limited English attends a complex oncology or mental-health consultation in the Southern HSC Trust, what is best anti-discriminatory practice to overcome the communication barrier?',
        [
          'Ask the patient 11-year-old child to translate the diagnosis',
          'Speak English much louder and hand over an English medical leaflet',
          'Book an accredited, confidential interpreter via the Northern Ireland HSC Interpreting Service alongside translated written information',
          'Cancel the appointment until the patient passes an English exam'
        ],
        2,
        'Using accredited HSC interpreters upholds accuracy, consent, dignity and confidentiality while protecting children from inappropriate clinical trauma.'
      ),
      mc(
        'What major systemic reform did Professor Rafael Bengoa (2016) and "Health and Wellbeing 2026: Delivering Together" recommend for Northern Ireland HSC services?',
        [
          'Closing all GP practices and moving every consultation into acute A&E departments',
          'Shifting care upstream out of hospitals into preventative primary-care Multidisciplinary Teams (MDTs in GP Federations), creating specialist elective surgery hubs and co-producing integrated community care',
          'Abolishing free prescriptions and charging £100 per GP visit',
          'Splitting health and social care into competing private insurance companies'
        ],
        1,
        'Bengoa ("Systems, Not Structures") and Delivering Together address NI ageing multimorbidity and waiting lists by building community MDTs and protected elective care hubs.'
      ),
      mc(
        'Which Northern Ireland legislation protects a care-home assistant who reports closed-door resident neglect in good faith ("whistleblowing") from unfair dismissal or employer victimisation?',
        [
          'The Public Interest Disclosure (NI) Order 1998',
          'The Children (NI) Order 1995 Article 18',
          'The Smoking (NI) Order 2006',
          'The Copyright, Designs and Patents Act'
        ],
        0,
        'The Public Interest Disclosure (NI) Order 1998 provides statutory employment protection for workers raising genuine public-interest safeguarding concerns internally or to RQIA.'
      ),
      mc(
        'What lesson did inquiries such as COPNI "Home Truths" (Dunmurry Manor) and Muckamore Abbey highlight when evaluating quality assurance mechanisms in Unit A2 3?',
        [
          'Paper policies and periodic RQIA inspections alone can be undermined by closed workplace cultures, chronic staffing/agency pressures and ignored family voices unless paired with unannounced scrutiny, safe staffing and independent advocacy for non-verbal users',
          'External inspections happen every single night in every care home',
          'AccessNI criminal checks guarantee a worker will never develop poor practice 10 years later',
          'Non-verbal patients with severe dementia easily submit written NIPSO complaints unaided'
        ],
        0,
        'Top-band QWC answers evaluate why external and internal QA must interlock with open culture, whistleblowing safety and independent advocacy.'
      )
    ]
  },

  {
    order: 4,
    title: 'Quiz 4: Unit A2 4 - Public Health and Health Promotion',
    topic: 'A2 4: Public Health and Health Promotion',
    subtopic: 'NI Public Health, Inequalities, Ewles & Simnett Models and Practical Activity Evaluation',
    description: '10 specification-aligned questions covering Northern Ireland public health frameworks, theoretical promotion models and planning/evaluating your A2 4 activity.',
    questions: [
      mc(
        'Match the three levels of disease prevention correctly to Northern Ireland public health examples:',
        [
          'Primary: cardiac rehab; Secondary: HPV vaccine; Tertiary: bowel FIT screening',
          'Primary: Year 9 HPV vaccination (prevents onset); Secondary: PHA bowel/breast screening (early asymptomatic detection); Tertiary: Phase 3 cardiac or pulmonary rehabilitation (prevents complications in established disease)',
          'Primary: chemotherapy; Secondary: palliative hospice care; Tertiary: clean tap water',
          'All screening programmes are examples of primary prevention'
        ],
        1,
        'Primary prevents disease starting; Secondary detects pre-clinical disease early via screening; Tertiary manages existing chronic disease to minimise disability and relapse.'
      ),
      mc(
        'In Ewles and Simnett five approaches to health promotion, how does the "Empowerment (client-centred)" approach differ from the "Behaviour Change" approach?',
        [
          'Empowerment uses Parliamentary laws and taxes, whereas Behaviour Change uses vaccines',
          'Behaviour Change is expert-led persuasion urging people to adopt clinician-chosen habits, whereas Empowerment works bottom-up to help individuals/groups identify their own health concerns and build self-efficacy',
          'Empowerment bans participants from asking questions',
          'Behaviour Change only operates inside intensive care units'
        ],
        1,
        'Behaviour change persuades people towards expert-defined lifestyle targets, while client-centred empowerment facilitates autonomy, confidence and user-chosen priorities.'
      ),
      mc(
        'What are the three overlapping spheres in Tannahill (1985) model of health promotion?',
        [
          'Id, Ego and Superego',
          'Health Education, Disease Prevention and Health Protection',
          'Primary care, Acute hospitals and Private insurance',
          'Carbohydrates, Proteins and Lipids'
        ],
        1,
        'Tannahill defines health promotion through the overlap of Health Education (knowledge/skills), Disease Prevention (immunisation/screening) and Health Protection (laws/fiscal/workplace safety).'
      ),
      mc(
        'What is Northern Ireland current cross-departmental public health strategic framework, and roughly how wide is the Healthy Life Expectancy gap between the 20% most and least deprived areas?',
        [
          '"Making Life Better"; a gap of roughly 12 to 14 years of healthy life expectancy',
          '"The Beveridge Plan 1942"; a gap of 6 months',
          '"Healthy England 2030"; zero deprivation gap in Northern Ireland',
          '"Hidden Harm"; a gap of 45 years'
        ],
        0,
        'Making Life Better is NI overarching strategic public health framework tackling social determinants behind the ~12-to-14-year deprivation gap in healthy life expectancy.'
      ),
      mc(
        'Which statutory body created in 2009 leads communicable-disease health protection, population cancer/non-cancer screening and regional health-improvement campaigns across Northern Ireland?',
        [
          'The Regulation and Quality Improvement Authority (RQIA)',
          'The Public Health Agency (PHA)',
          'The Northern Ireland Social Care Council (NISCC)',
          'The Patient and Client Council (PCC)'
        ],
        1,
        'The Public Health Agency (PHA) leads NI four public-health pillars: health protection, health improvement, screening and service-development R&D.'
      ),
      mc(
        'Which objective for a student Unit A2 4 health promotion activity with 16 Year 9 pupils satisfies all five SMART criteria?',
        [
          'To stop all teenagers in Ulster ever drinking energy drinks',
          'To raise awareness of sleep and caffeine over the coming years',
          'By the end of the 30-minute interactive session, at least 85% of the 16 Year 9 participants will correctly state the maximum teen caffeine guidance and identify 3 sleep-hygiene habits on the post-activity quiz',
          'To show a 20-slide PowerPoint presentation clearly'
        ],
        2,
        'It is Specific, Measurable (85% threshold on post-quiz), Achievable, Relevant to Year 9 and Time-bound (by the end of the 30-minute session).'
      ),
      mc(
        'Why does CCEA place "Preparing to evaluate" BEFORE "Carrying out the activity" in the Unit A2 4 portfolio structure?',
        [
          'So you can write up invented results before delivering the session',
          'Because valid impact evaluation requires designing matched Pre-Activity Baseline and Post-Activity checks plus a host-observer checklist BEFORE delivery begins',
          'Because evaluation only checks room dimensions before participants arrive',
          'Because participants are not allowed to give feedback after the activity'
        ],
        1,
        'Without administering a pre-session baseline check at the start, you cannot prove objectively how much new knowledge your session actually added.'
      ),
      mc(
        'What is the difference between "process evaluation" and "impact evaluation" when writing Section 5 of your A2 4 portfolio?',
        [
          'Process evaluation assesses how well delivery ran (pace, clarity, engagement, resources via observer/feedback sheets); impact evaluation measures immediate gains in knowledge, attitudes or skills (pre- vs post-test scores)',
          'Process evaluation measures 20-year mortality rates; impact evaluation counts chairs in the hall',
          'They are identical terms for counting attendance',
          'Impact evaluation is illegal in primary schools'
        ],
        0,
        'Distinguishing delivery process quality, immediate cognitive/skill impact, and long-term behavioural outcome (which requires months follow-up) earns top Band 4 evaluation marks.'
      ),
      mc(
        'According to Becker Health Belief Model, what is "adolescent optimistic bias", and how should your A2 4 activity counter it?',
        [
          'Teenagers believing every illness is immediately fatal',
          'Low perceived personal susceptibility to distant 40-year illnesses ("lung or skin damage will not happen to me"); countered by highlighting immediate salient impacts like £1,000/year vape cost, sports breathlessness or UV bead visual proof',
          'Teenagers refusing to use smartphones',
          'High self-efficacy that automatically cures nicotine addiction'
        ],
        1,
        'Matching cues and risks to immediate adolescent priorities raises perceived susceptibility and benefits far better than distant geriatric disease warnings.'
      ),
      mc(
        'Why can purely educational mass-media leaflets sometimes inadvertently WIDEN socio-economic health inequalities (the "inverse prevention" effect)?',
        [
          'Because affluent groups with higher income, health literacy and time adopt the advice rapidly, whereas families facing food/fuel poverty and chronic stress lack material resources to act on leaflets alone without upstream Social Change support',
          'Because leaflets are illegal in affluent postcodes',
          'Because deprived wards have zero health needs',
          'Because taxation and smoke-free laws only affect wealthy citizens'
        ],
        0,
        'Information alone faces the Knowledge-Attitude-Practice (KAP) gap when material poverty blocks healthy choices, showing why Education must pair with Social Change.'
      )
    ]
  },

  {
    order: 5,
    title: 'Quiz 5: Unit A2 5 - Supporting the Family',
    topic: 'A2 5: Supporting the Family',
    subtopic: 'Family Structures, Caring for Vulnerable Members, NI Support Services and Family Issues',
    description: '10 specification-aligned questions testing CCEA Unit A2 5 family sociology, NI benefits/services, safeguarding law and family crisis pathways.',
    questions: [
      mc(
        'What is a "beanpole family", and what two demographic trends have increased its prevalence in Northern Ireland?',
        [
          'A household of unrelated university students; driven by tuition fees and rent',
          'A vertically extended multi-generational family (e.g. four living generations) with few horizontal siblings/cousins; driven by longer life expectancy combined with lower fertility/smaller family sizes',
          'A lone parent with six children; driven by rising birth rates',
          'A commune sharing agricultural land in rural Tyrone'
        ],
        1,
        'People living into their 80s and 90s alongside couples having 1 or 2 children creates tall, thin multi-generational family trees where grandparents often provide vital informal childcare.'
      ),
      mc(
        'How do Robert and Rhona Rapoport (1982) contrast with Functionalists (Murdock; Parsons) on family diversity?',
        [
          'Both argue only the 1950s male-breadwinner nuclear family can raise healthy children',
          'Functionalists idealised the traditional nuclear family with segregated instrumental/expressive roles, whereas the Rapoports identified five normal types of family diversity (organisational, cultural, class, life-cycle, cohort) where warmth and support matter more than structure',
          'The Rapoports argued families should be abolished completely',
          'Parsons argued domestic abuse is universal in every household'
        ],
        1,
        'Using Functionalist, Feminist (Oakley) and Rapoport diversity perspectives provides balanced sociological depth in Section 1 of Unit A2 5.'
      ),
      mc(
        'Match Northern Ireland three non-means-tested disability care benefits (administered by the Department for Communities) to their exact eligible age brackets:',
        [
          'DLA: over 65; PIP: under 16; Attendance Allowance: 16 to 64',
          'Disability Living Allowance (DLA): children under 16; Personal Independence Payment (PIP): ages 16 to State Pension age; Attendance Allowance: State Pension age and over',
          'Universal Credit covers all ages without means-testing, and DLA was abolished for children',
          'Carer Allowance is paid only to registered nurses in hospital wards'
        ],
        1,
        'Matching DLA (<16), PIP (16 to pension age) and Attendance Allowance (pension age+) accurately to case-study family members is a high-yield A2 5 mark winner.'
      ),
      mc(
        'How does Sure Start support families in Northern Ireland, and what is its main equity limitation?',
        [
          'It provides free multidisciplinary support (speech therapy, health visiting, stay-and-play, 2-year programme) for 0-to-4s in the top 25% most disadvantaged wards, meaning struggling families living just outside a designated postcode boundary cannot access it',
          'It provides residential nursing beds for over-80s across every affluent suburb',
          'It is a private fee-paying grammar school tutor scheme',
          'It replaces statutory child protection courts under Article 66'
        ],
        0,
        'Sure Start delivers outstanding non-stigmatising early intervention in deprived wards, though geographic ward targeting creates a boundary cliff-edge for rural poor families outside designated postcodes.'
      ),
      mc(
        'What is the role of Northern Ireland 29 Family Support Hubs within the Hardiker Model of safeguarding and family support?',
        [
          'They conduct emergency police raids at Hardiker Level 4',
          'They act as multi-agency early-intervention networks at Hardiker Level 2, connecting families facing early pressures swiftly to local voluntary, community and statutory support before problems escalate into crisis',
          'They inspect hospital kitchens for Salmonella',
          'They issue divorce decrees under the 1978 Order'
        ],
        1,
        'Family Support Hubs coordinate early preventative Tier 2 wraparound help (Parenting NI, Home-Start, Barnardo NI, Autism NI) in partnership with parents.'
      ),
      mc(
        'What two major legal changes did the Domestic Abuse and Civil Proceedings Act (NI) 2021 introduce for families in Northern Ireland?',
        [
          'It legalised verbal intimidation and abolished Non-Molestation Orders',
          'It created a specific criminal offence of coercive and controlling behaviour (psychological, emotional and financial domination) and added a statutory sentencing aggravator where a child under 18 sees, hears or is present during abuse',
          'It restricted domestic abuse protection strictly to married couples living in Belfast',
          'It replaced PSNI officers with voluntary mediators in violent emergencies'
        ],
        1,
        'The 2021 NI Act closed the historic gap where ongoing non-physical coercive control could not be prosecuted as a course of conduct and recognised children as direct victims.'
      ),
      mc(
        'How does "Operation Encompass" protect school-age children experiencing domestic abuse in Northern Ireland?',
        [
          'Children are interviewed on stage in morning assembly about what happened',
          'After PSNI attend any domestic incident where a child lives, officers alert the school Designated Teacher before 9 a.m. the next school morning so staff provide quiet, trauma-informed nurture and flexibility without interrogating the child',
          'Schools fine parents automatically for late homework',
          'Children are moved permanently to a different school within 24 hours'
        ],
        1,
        'Operation Encompass bridges PSNI and school safeguarding leads overnight so traumatised pupils receive immediate pastoral care.'
      ),
      mc(
        'In the context of parental alcohol or drug dependency (Northern Ireland "Hidden Harm" strategy), what is meant by "parentification"?',
        [
          'Parents attending Parenting NI classes voluntarily',
          'Role reversal in which a child or adolescent takes on inappropriate adult emotional and practical caring responsibilities for a substance-misusing parent and younger siblings, often concealing the problem out of fear of family separation',
          'Grandparents babysitting on a Saturday afternoon',
          'Adopting a child legally through an HSC Trust'
        ],
        1,
        'Hidden young carers experiencing parentification often suffer disrupted schooling, anxiety and lost childhood unless supported by Young Carers services and Community Addiction Teams.'
      ),
      mc(
        'Under the Children (NI) Order 1995, how does Article 18 ("children in need", including disabled children) balance family autonomy with support?',
        [
          'It requires removing every disabled child into residential care automatically',
          'It places a statutory duty on HSC Trusts to provide practical family support, daycare and short-break services in partnership with parents so children in need can grow up safely within their own family wherever possible',
          'It abolishes parental responsibility upon divorce',
          'It applies only to young people aged 19 to 25'
        ],
        1,
        'Partnership with parents and keeping children safely within their family network wherever consistent with paramount child welfare sit at the heart of Article 18.'
      ),
      mc(
        'According to Stroebe and Schut (1999) Dual Process Model, how do bereaved family members adapt healthily after the death of a loved one?',
        [
          'By completing five rigid grief stages in exact numerical order within 30 days',
          'By suppressing all tears permanently from day one',
          'By oscillating naturally back and forth between loss-oriented coping (grieving, remembering, crying) and restoration-oriented coping (mastering new household finances, cooking, returning to work/school)',
          'By cutting off contact with extended relatives and Cruse Bereavement Support'
        ],
        2,
        'Recognising healthy oscillation between emotional grief work and practical life rebuilding (and children "puddle grief") informs compassionate family bereavement care.'
      )
    ]
  },

  {
    order: 6,
    title: 'Quiz 6: Unit A2 6 - Understanding Human Behaviour',
    topic: 'A2 6: Understanding Human Behaviour',
    subtopic: 'Five Psychological Perspectives, Clinical Therapies and Socio-Economic Influences',
    description: '10 exam-standard questions testing CCEA Unit A2 6 psychological theories, clinical interventions, socio-economic factors and QWC evaluation.',
    questions: [
      mc(
        'Match each theorist pair accurately to their CCEA Unit A2 6 psychological perspective:',
        [
          'Freud & Erikson = Cognitive; Beck & Ellis = Biological; Rogers & Maslow = Behaviourist',
          'Freud & Erikson = Psychodynamic; Pavlov, Skinner & Bandura = Behaviourist/SLT; Beck, Ellis, Piaget & Kelly = Cognitive; Rogers & Maslow = Humanistic; Selye & Neurochemistry = Biological',
          'Skinner & Wolpe = Humanistic; Maslow & Rogers = Psychodynamic',
          'Bandura & Kelly = Biological surgical theorists'
        ],
        1,
        'Keeping each theorist and specialist vocabulary strictly inside its correct perspective is mandatory on CCEA Unit A2 6 mark schemes.'
      ),
      mc(
        'In Mowrer two-process behaviourist explanation of phobias, how do classical conditioning and operant conditioning work together?',
        [
          'Classical conditioning maintains the phobia via rewards, and operant conditioning initiates it via genes',
          'Classical conditioning initiates the phobia (pairing a neutral stimulus with a painful/scary UCS so it becomes a CS triggering fear), and operant negative reinforcement maintains it because avoiding the feared stimulus removes anxiety',
          'Both processes rely on unconscious superego repression',
          'Phobias are caused solely by low dietary calcium'
        ],
        1,
        'Escaping panic by avoiding lifts, dogs or baby groups feels immediately relieving (negative reinforcement), preventing natural extinction of the conditioned fear.'
      ),
      mc(
        'What are the three components of Aaron Beck (1967) Negative Cognitive Triad in clinical depression?',
        [
          'Id, Ego and Superego',
          'Alarm, Resistance and Exhaustion',
          'Automatic negative views of the Self ("I am worthless"), the World/experiences ("Everything is against me") and the Future ("Nothing will ever improve")',
          'Empathy, Congruence and Unconditional Positive Regard'
        ],
        2,
        'Beck argued maladaptive schemas and cognitive distortions (catastrophising, overgeneralisation) fuel negative automatic thoughts across Self, World and Future.'
      ),
      mc(
        'In Carl Rogers Humanistic Person-Centred Counselling, what are the THREE core therapeutic conditions the counsellor provides, and what tool objectively tracks rising congruence?',
        [
          'Free association, dream analysis and transference; measured by MRI',
          'Empathy, Congruence (genuineness) and Unconditional Positive Regard (UPR); measured quantitatively using the Stephenson/Rogers Q-sort (correlating Self-Concept vs Ideal Self card sorts)',
          'Relaxation, anxiety hierarchy and exposure; measured by peak flow',
          'Activating event, Belief and Disputing; measured by blood serotonin'
        ],
        1,
        'Non-directive empathy, congruence and UPR dissolve childhood conditions of worth, narrowing the gap between self-concept and ideal self on repeated Q-sorts.'
      ),
      mc(
        'Trace the three stages of Hans Selye (1936) General Adaptation Syndrome (GAS) and explain why prolonged Stage 3 harms physical health:',
        [
          'Attention -> Retention -> Reproduction; boosts T-cell immunity',
          'Alarm reaction (acute SAM adrenaline fight-or-flight) -> Resistance (sustained HPA cortisol adaptation) -> Exhaustion (depleted reserves where chronic elevated cortisol suppresses immune lymphocytes and raises hypertension/CHD/ulcer risk)',
          'Oral -> Anal -> Phallic; lowers blood pressure',
          'Pre-contemplation -> Action -> Maintenance'
        ],
        1,
        'Chronic HPA-axis cortisol elevation in Stage 3 (Exhaustion) explains why exhausted long-term carers experience slower wound healing, frequent infections and cardiovascular strain.'
      ),
      mc(
        'What are the three sequential clinical steps of Wolpe (1958) Systematic Desensitisation, and what principle makes it work?',
        [
          'Immediate 3-hour lock-in with the worst fear until exhaustion (flooding)',
          '1. Progressive muscular relaxation training; 2. Co-constructing a graded anxiety hierarchy from least to most feared situation; 3. Gradual exposure up each rung maintaining calm via reciprocal inhibition (relaxation inhibits sympathetic panic)',
          'Prescribing diazepam alongside daily token stickers',
          'Analysing childhood dreams about symbolic animals'
        ],
        1,
        'Because parasympathetic muscle relaxation and sympathetic fear cannot coexist (reciprocal inhibition), the conditioned stimulus is gently counter-conditioned to calm.'
      ),
      mc(
        'Which statement provides a balanced Level 4 comparative evaluation of SSRI antidepressants (fluoxetine) versus Cognitive Behavioural Therapy (CBT) for moderate-to-severe depression?',
        [
          'SSRIs cure financial debt permanently with zero side effects, whereas CBT works in 20 minutes',
          'SSRIs are immediately accessible via GP prescription and require minimal cognitive effort during severe lethargy, but carry side effects and high relapse if stopped alone because they treat neurochemical symptoms rather than negative schemas; CBT builds durable lifelong relapse-prevention skills without drug side effects, though it requires motivation, insight and 8 to 16 weeks (waiting lists)',
          'CBT causes physical addiction, whereas benzodiazepines and SSRIs never cause withdrawal',
          'NICE guidelines forbid ever combining SSRIs with CBT'
        ],
        1,
        'High-band A2 6 essays weigh biological speed/accessibility against reductionism/relapse, concluding that combining SSRIs + CBT exemplifies best biopsychosocial care.'
      ),
      mc(
        'According to Marie Jahoda (1982) deprivation theory, what FIVE latent psychological benefits of employment are lost upon redundancy (beyond wages)?',
        [
          'Free lunches, company car, pension, overtime and bonuses',
          'Daily time structure, shared social contact outside the family, collective purpose, status/personal identity, and regular activity',
          'Classical conditioning, operant punishment, token economy, flooding and aversion',
          'Sleep, solitude, television, shopping and rest'
        ],
        1,
        'Losing Jahoda five latent functions explains why unemployment strongly elevates depression, anxiety and loss of Maslow belonging/esteem needs.'
      ),
      mc(
        'How does Richard Lazarus (1966) Cognitive Appraisal model expose a major limitation of Holmes and Rahe (1967) Social Readjustment Rating Scale (LCU life-events checklist)?',
        [
          'Lazarus showed major life events like bereavement never cause stress',
          'Holmes and Rahe assign fixed mechanical scores (e.g. divorce = 73, retirement = 45) assuming everyone reacts identically, ignoring Lazarus primary appraisal (whether the individual views the event as a threat or welcome relief) and secondary appraisal (available social/financial coping buffers)',
          'Lazarus proved only biological genetics cause stress',
          'Holmes and Rahe studied rats rather than humans'
        ],
        1,
        'Subjective appraisal and social support (such as Brown & Harris confiding partner) mediate whether high Life Change Units actually trigger illness.'
      ),
      mc(
        'A hospitalised 5-year-old who has been dry at night for two years begins sucking his thumb and wetting the bed during a frightening stay on a paediatric ward, while an angry father shouts at the ward clerk after receiving scary news from the surgeon. Which two Freudian ego defence mechanisms are shown?',
        [
          'Sublimation and projection',
          'Regression (the 5-year-old retreating to an earlier safer developmental stage) and Displacement (the father redirecting overwhelming emotion onto a safer target)',
          'Cognitive triad and vicarious reinforcement',
          'Self-actualisation and reciprocal inhibition'
        ],
        1,
        'Recognising regression, denial, displacement, repression and projection in realistic ward scenarios secures fast AO2 marks in Unit A2 6.'
      )
    ]
  },

  {
    order: 7,
    title: 'Quiz 7: Unit A2 7 - Human Nutrition and Health',
    topic: 'A2 7: Human Nutrition and Health',
    subtopic: 'Macro/Micronutrients, DRVs, Life-Stage Nutrition, Clinical Disorders and Food Safety',
    description: '10 exam-standard questions testing CCEA Unit A2 7 biochemistry, DRVs, lifespan dietetics, allergies/coeliac/eating disorders and NI food hygiene.',
    questions: [
      mc(
        'Why do UK Dietary Reference Values (DRVs) use the Estimated Average Requirement (EAR, 50th percentile) for daily ENERGY, whereas Reference Nutrient Intake (RNI, 97.5th percentile) is used for protein, vitamins and minerals?',
        [
          'Because vitamins contain 37 kJ per gram and cause obesity',
          'If everyone consumed the 97.5th percentile (RNI) of energy, 97.5% of the population would exceed their energy expenditure and gain excess body fat; conversely, RNI safely covers 97.5% of healthy people micronutrient/protein needs without adding excess calories',
          'Because LRNI meets 97.5% of the population',
          'Because adults do not require protein after age 25'
        ],
        1,
        'Mastering the normal distribution of LRNI (2.5%), EAR (50%) and RNI (97.5%) and why energy uses EAR is a classic Unit A2 7 discriminator.'
      ),
      mc(
        'State the exact UK SACN population dietary targets for free sugars, saturated fat, adult salt and adult dietary fibre:',
        [
          'Free sugars <=25% energy; Saturated fat <=35%; Salt <=15 g/day; Fibre 10 g/day',
          'Free sugars <=5% food energy; Saturated fat <=11% food energy (total fat <=35%); Adult salt <=6 g/day; Adult dietary fibre 30 g/day',
          'Free sugars 0%; Saturated fat 0%; Salt 1 g/day; Fibre 100 g/day',
          'Free sugars <=50% energy; Salt <=12 g/day'
        ],
        1,
        'Quoting exact SACN numeric thresholds (<=5% free sugars, <=11% saturates, <=6 g salt, 30 g fibre, ~50% starchy carbs) elevates A2 7 answers immediately.'
      ),
      mc(
        'Which pair of pregnancy nutrition rules is 100% clinically accurate for CCEA Unit A2 7?',
        [
          'Take 400 mcg/day retinol Vitamin A and eat pate twice weekly for iron',
          'Take a 400 mcg/day folic acid supplement pre-conception until Week 12 (to prevent neural tube defects like spina bifida) + 10 mcg/day Vitamin D, while strictly avoiding liver/retinol supplements (teratogenic) and mould-ripened/blue cheeses or pate (Listeria miscarriage risk)',
          'Double daily energy intake to 4,000 kcal/day from Week 1 ("eating for two")',
          'Drink unpasteurised milk and 6 cups of strong espresso daily'
        ],
        1,
        'Folic acid (400 mcg to Wk 12) prevents spina bifida; liver retinol is teratogenic; Listeria in soft mould/blue cheese and pate crosses the placenta; energy rises by only +200 kcal/day in Trimester 3.'
      ),
      mc(
        'Why is complementary weaning introduced at around 6 months of age (never before 17 weeks), and why must honey and added salt be strictly excluded under 12 months?',
        [
          'At 6 months prenatal fetal liver iron and zinc stores deplete while gut/swallowing maturity develops; honey risks Clostridium botulinum infant botulism spores, and immature infant kidneys cannot excrete added sodium',
          'Breastmilk contains zero antibodies after 6 weeks; honey causes coeliac disease',
          'Weaning starts at 6 weeks using salted gravy and whole peanuts',
          'Cow milk should replace breastmilk or formula as the main drink at 4 months'
        ],
        0,
        'Linking 6-month liver iron depletion to iron-rich weaning foods and naming infant botulism (honey) + immature renal solute load (salt) + choking (<5 whole nuts) secures full life-stage marks.'
      ),
      mc(
        'Which statement accurately distinguishes IgE Peanut Allergy, Coeliac Disease and Lactose Intolerance?',
        [
          'All three are identical dairy enzyme deficiencies treated with lactase drops',
          'Peanut allergy is a rapid IgE mast-cell histamine immune reaction risking fatal anaphylaxis (EpiPen + 14-allergen/Natasha Law control); Coeliac disease is an autoimmune reaction to gluten (wheat, barley, rye) causing small-intestine villous atrophy and malabsorption; Lactose intolerance is a non-immune deficiency of intestinal lactase enzyme causing colonic fermentation/bloating',
          'Coeliac disease is cured after 6 months on antibiotics so wheat bread can resume',
          'Lactose intolerance causes immediate airway closure requiring intramuscular adrenaline'
        ],
        1,
        'Separating IgE immune histamine anaphylaxis, autoimmune gluten villous atrophy (malabsorbing iron/calcium) and non-immune lactase deficiency is essential in A2 7.'
      ),
      mc(
        'How does the clinical profile of Bulimia Nervosa typically differ from Anorexia Nervosa?',
        [
          'Bulimia patients always have a BMI below 14 and never binge eat',
          'Anorexia involves severe restriction and clinically low BMI (<17.5) with bradycardia, lanugo hair and amenorrhoea/osteoporosis, whereas Bulimia involves secret binge eating followed by compensatory purging (vomiting/laxatives) often at normal BMI, causing gastric-acid tooth enamel erosion, swollen parotid glands, Russell knuckle calluses and dangerous hypokalaemia',
          'Anorexia affects only men over 70 and Bulimia affects only toddlers',
          'Neither condition carries any cardiac electrolyte risk'
        ],
        1,
        'Normal BMI frequently masks Bulimia Nervosa, making dental erosion, parotid swelling and hypokalaemic arrhythmia awareness vital for health practitioners.'
      ),
      mc(
        'In a strict vegan care-home resident or teenager, which nutrients require deliberate fortification or complementation, and how is plant protein optimised?',
        [
          'Vitamin C and dietary fibre are completely absent from plants',
          'Vitamin B12 (found naturally only in animal foods, requiring fortified soya/yeast extract or supplements), non-haem iron (paired with Vitamin C), calcium, Vitamin D, iodine and omega-3; LBV plant proteins are combined via protein complementation (e.g. beans on wholemeal toast or lentils with rice) alongside HBV soya/quinoa',
          'Vegans eat fish and eggs daily so no planning is required',
          'Saturated fat must be supplemented to 30% of calories'
        ],
        1,
        'Naming Vitamin B12, non-haem iron + Vitamin C, fortified calcium/iodine/Vitamin D and cereal+pulse protein complementation hits every vegan mark-scheme point.'
      ),
      mc(
        'Identify the exact Celsius temperature rules required by Food Standards Agency NI guidance in a nursing-home kitchen:',
        [
          'Freezer: 0 C; Fridge: 8 to 12 C; Danger Zone: 20 to 40 C; Core cooking: 55 C',
          'Freezer: <= -18 C; Fridge: 0 to 5 C; Bacterial Danger Zone: 5 to 63 C; Hot-holding trolley: >= 63 C; Core cooking and reheating temperature: >= 75 C',
          'Freezer kills 100% of bacteria permanently at -5 C',
          'Hot-holding trolleys should be kept at 37 C to preserve texture'
        ],
        1,
        '37 C sits right in the middle of the 5-to-63 C Danger Zone (optimum body-temperature binary fission!); memorize -18 C, 0 to 5 C, >=63 C hot-hold and >=75 C core cooking.'
      ),
      mc(
        'Which foodborne bacterium forms heat-resistant spores in cooked rice left cooling in the Danger Zone and produces an emetic toxin that is NOT destroyed by reheating (causing rapid vomiting within 1 to 5 hours)?',
        [
          'Bacillus cereus',
          'Toxoplasma gondii',
          'Lactobacillus acidophilus',
          'Mycobacterium tuberculosis'
        ],
        0,
        'Cooked rice must be chilled rapidly (<90 min) to 0-5 C or hot-held >=63 C because reheating cannot destroy pre-formed Bacillus cereus emetic toxin.'
      ),
      mc(
        'Under the Food Safety (NI) Order 1991 and Food Hygiene Regulations (NI) 2006, what is HACCP, and how long must a care-kitchen food handler stay off work after vomiting or diarrhoea?',
        [
          'HACCP is a menu pricing calculator; staff return as soon as they take paracetamol',
          'Hazard Analysis and Critical Control Points (proactive legal food-safety management identifying hazards, critical limits, monitoring logs and corrective actions); food handlers must remain excluded until 48 hours symptom-free after vomiting/diarrhoea stops',
          'HACCP is an optional voluntary award inspected by NISCC once every 10 years',
          'HACCP replaces allergen labelling under Natasha Law'
        ],
        1,
        'Council Environmental Health Officers enforce HACCP compliance, 0-to-5 Food Hygiene Ratings, 14-allergen controls and the 48-hour post-symptom exclusion rule.'
      )
    ]
  }
];