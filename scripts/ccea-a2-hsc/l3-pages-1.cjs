/*
 * CCEA A2 Health & Social Care — Unit A2 3: Providing Services
 * Pages 1 to 8 of 15. Compulsory 2-hour external exam based on CCEA pre-release case study.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 3: the compulsory pre-release examination',
    content: `
<p>Every single CCEA A2 Health and Social Care candidate, whether entered for Single Award or Double Award, sits the <strong>Unit A2 3 (Providing Services)</strong> examination. Worth a major share of your overall A-Level grade, this is a <strong>2-hour external written paper (100 to 120 marks across three compulsory multi-part questions)</strong> built around a <strong>CCEA pre-release case study</strong> issued several weeks before the exam.</p>
<p>Pause and reflect on why CCEA uses a pre-release material. Each exam series focuses on one specific <strong>client group</strong> (such as older people with dementia, children and young people with complex needs, adults with mental ill-health, adults with learning disabilities, or people with physical/sensory disabilities). In the weeks before your exam, you research how services in Northern Ireland are funded, regulated, planned and delivered for that exact client group so you walk into the exam hall ready to apply real policies, statutes, practitioners and voluntary organisations rather than writing vague generalities.</p>
<h4>Six specification pillars of Unit A2 3</h4>
<ol>
<li><strong>Effects of legislation and policy</strong> on service provision (from the Beveridge Welfare State to current NI acts and strategies).</li>
<li><strong>Meeting individual needs</strong> across statutory, voluntary, private and informal sectors via the <strong>care planning cycle</strong>.</li>
<li><strong>Overcoming barriers to accessing services</strong> for vulnerable individuals and carers.</li>
<li><strong>Differing roles and responsibilities</strong> of health, social care and early years practitioners.</li>
<li><strong>Working effectively in multidisciplinary and multi-agency teams</strong>.</li>
<li><strong>Quality assurance mechanisms</strong> (RQIA, NISCC/NMC/GMC/HCPC, PCC, clinical governance, supervision and complaints).</li>
</ol>` +
    checkpoint(
      'How is CCEA Unit A2 3 (Providing Services) assessed, and who must take it?',
      [
        { label: 'It is an optional internally assessed coursework portfolio', correct: false, feedback: 'Not quite. Units A2 1, A2 2, A2 4 and A2 5 are internal portfolios, whereas Unit A2 3 is an external written examination.' },
        { label: 'It is a compulsory 2-hour external written examination based on a pre-release client-group case study, taken by both Single and Double Award students', correct: true, feedback: 'Exactly right! Unit A2 3 is compulsory for every A2 Health and Social Care student and tests application and QWC evaluation around a pre-release client-group brief.' },
        { label: 'It is a 45-minute multiple-choice test only for Double Award candidates', correct: false, feedback: 'Not quite. Unit A2 3 is a 2-hour extended-writing paper with QWC essays compulsory for both Single and Double Award routes.' },
        { label: 'It is an oral viva conducted by a social worker', correct: false, feedback: 'Not quite. Unit A2 3 is an externally marked CCEA written paper.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Origins of the Welfare State, demographic pressures and strategic policy',
    content: `
<p>To understand why Northern Ireland's Health and Social Care (HSC) system looks the way it does today, step back to 1942. Sir William Beveridge published his landmark <strong>Beveridge Report (1942)</strong> proposing a comprehensive "cradle to grave" Welfare State funded through general taxation and National Insurance to defeat <strong>Five Giant Evils</strong>: <em>Want</em> (poverty), <em>Disease</em>, <em>Ignorance</em> (lack of education), <em>Squalor</em> (slum housing) and <em>Idleness</em> (unemployment). Following the National Health Service Act 1946 in Great Britain and the <strong>Health Services Act (NI) 1948</strong>, healthcare became universal and <strong>free at the point of delivery based on clinical need, not ability to pay</strong>.</p>
<h4>Why is a system designed in 1948 under acute strain today?</h4>
<p>Quick check: think of three ways Northern Ireland's population and medical care today differ dramatically from 1948.</p>
<ul>
<li><strong>Ageing population and multimorbidity:</strong> people live decades longer (life expectancy rose from ~66 in 1948 to ~80 today), meaning far higher prevalence of dementia, frailty, stroke, COPD and complex social-care packages, while the working-age taxpayer ratio shrinks.</li>
<li><strong>Medical inflation and rising public expectations:</strong> robotic surgery, biologic cancer/autoimmune drugs, genomic medicine and MRI/PET scanners save lives that were untreatable in 1948, but cost billions.</li>
<li><strong>Structural hospital duplication and waiting lists:</strong> Northern Ireland's historic patchwork of small local acute hospitals struggled to staff specialist rotas safely.</li>
</ul>
<h4>Current Northern Ireland reform policies you must cite</h4>
<p>Professor Rafael Bengoa's landmark review <strong><em>Systems, Not Structures: Changing Health and Social Care</em> (2016)</strong> and the Department of Health 10-year vision <strong><em>Health and Wellbeing 2026: Delivering Together</em></strong> set the blueprint for modernising NI care: shifting care out of hospital wards into community <strong>Multidisciplinary Teams (MDTs) inside GP Federations</strong>, centralising specialist elective surgery hubs so planned operations are not cancelled every winter, co-producing services with patients, and rolling out the <strong>Integrated Care System NI (ICS NI)</strong> alongside the public-health framework <strong><em>Making Life Better</em></strong>.</p>` +
    practice(
      '(a) Name the Five Giant Evils identified by the Beveridge Report (1942). (b) Explain two ways Northern Ireland ageing demographic creates financial and operational pressures on HSC services, linking to the Bengoa (2016) reforms.',
      '<p>(a) Want, Disease, Ignorance, Squalor and Idleness. (b) First, rapid growth in the over-75 and over-85 cohorts increases chronic multimorbidity (such as dementia alongside heart failure and mobility loss), driving up emergency A&amp;E admissions and delayed hospital discharges ("bed blocking") while patients await domiciliary care packages. Second, escalating demand for state-funded nursing-home placements, Attendance Allowance and community nursing stretches finite Department of Health budgets. Bengoa (2016) and <em>Delivering Together</em> address this by shifting investment upstream into preventative GP-based Multidisciplinary Teams and "Hospital at Home" reablement services to keep older people independent at home.</p>'
    )
  },

  {
    order: 3,
    title: 'Northern Ireland HSC governance and key legislation',
    content: `
<p>Northern Ireland is unique within the UK because health and social care have been structurally <strong>integrated</strong> since the <strong>Health and Personal Social Services (NI) Order 1972</strong> rather than split between NHS trusts and local councils as in England. Study the up-to-date governance diagram below carefully, especially the <strong>April 2022 closure of the former Health and Social Care Board (HSCB)</strong>!</p>` +
    figure(
      'hsc-a23-ni-hsc-architecture.png',
      'Three-tier governance chart of Northern Ireland Health and Social Care showing Department of Health and SPPG plus PHA at the top, Statutory HSC Trusts, Voluntary/Third Sector and Private/Informal sectors in the middle, and RQIA, PCC and workforce regulators at the bottom.',
      'Current Northern Ireland HSC governance. Note that since April 2022, commissioning functions formerly held by the HSCB transferred into the Strategic Planning and Performance Group (SPPG) within the Department of Health. Diagram drawn for this course.'
    ) + `
<h4>Seven high-yield statutes to match to your pre-release client group</h4>
<p>In the Unit A2 3 exam, quoting English-only laws (like the Care Act 2014 or Equality Act 2010, which largely does <em>not</em> apply in NI!) loses accuracy marks. Use exact <strong>Northern Ireland legislation</strong>:</p>
<ul>
<li><strong>Health and Social Care (Reform) Act (NI) 2009</strong> (amended by the <strong>Health and Social Care Act (NI) 2022</strong>): established the modern five geographical HSC Trusts (Belfast, Northern, South Eastern, Southern, Western) + NIAS, the Public Health Agency (PHA) and Patient and Client Council (PCC), with the 2022 Act dissolving the HSCB and transferring planning/commissioning to the Department of Health's <strong>Strategic Planning and Performance Group (SPPG)</strong>.</li>
<li><strong>Children (NI) Order 1995:</strong> paramountcy principle (child's welfare is paramount), parental responsibility, duty on Trusts to safeguard "children in need" (Article 18, including disabled children!) and investigate significant harm (Article 66).</li>
<li><strong>Disability Discrimination Act 1995 (DDA)</strong> &amp; <strong>Special Educational Needs and Disability (NI) Order 2005 (SENDO):</strong> prohibits discrimination and mandates <strong>reasonable adjustments</strong> (ramps, accessible formats, auxiliary aids) so disabled users can access services and education.</li>
<li><strong>Human Rights Act 1998:</strong> incorporates ECHR rights into UK/NI law, notably Article 2 (right to life), Article 3 (freedom from inhuman or degrading treatment in care homes/hospitals), Article 5 (liberty) and Article 8 (respect for private and family life).</li>
<li><strong>Section 75 of the Northern Ireland Act 1998:</strong> statutory equality duty requiring public authorities (all HSC Trusts!) to promote equality of opportunity across nine categories (age, disability, race, religion, political opinion, sex, marital status, sexual orientation, dependants).</li>
<li><strong>Carers and Direct Payments Act (NI) 2002:</strong> gives unpaid carers a legal right to an independent <strong>Carer's Assessment</strong> and enables eligible service users/carers to receive cash <strong>Direct Payments</strong> instead of Trust-arranged care so they can employ their own personal assistants flexibly.</li>
<li><strong>Mental Health (NI) Order 1986</strong> &amp; <strong>Mental Capacity Act (NI) 2016:</strong> governs compulsory detention/assessment when mental disorder poses grave risk, while the pioneering 2016 Act presumes capacity unless proven otherwise, requires Best Interests decisions and introduces Deprivation of Liberty Safeguards (DoLS).</li>
</ul>` +
    callout('misconception', 'Outdated HSCB trap & Equality Act 2010 trap:', 'older textbooks still say "the Health and Social Care Board (HSCB) commissions care" or cite Britain\'s Equality Act 2010. In NI exams, write "the Department of Health\'s Strategic Planning and Performance Group (SPPG, which replaced the HSCB in 2022)" and cite the Disability Discrimination Act 1995 and Section 75 of the Northern Ireland Act 1998!') +
    checkpoint(
      'Which Northern Ireland law gives an unpaid family carer the statutory right to their own assessment of support needs AND allows eligible service users to receive funds to arrange their own personal care?',
      [
        { label: 'The Equality Act 2010', correct: false, feedback: 'Not quite. The Equality Act 2010 primarily applies in Great Britain rather than Northern Ireland, and does not govern NI Direct Payments.' },
        { label: 'The Carers and Direct Payments Act (NI) 2002', correct: true, feedback: 'Exactly right! The Carers and Direct Payments Act (NI) 2002 entitles informal carers to a statutory Carer Assessment and empowers users/carers to take Direct Payments (Self-Directed Support) for flexible, personalised care.' },
        { label: 'The Food Safety (NI) Order 1991', correct: false, feedback: 'Not quite. The Food Safety (NI) Order 1991 regulates food hygiene rather than social-care Direct Payments.' },
        { label: 'The Health Services Act (NI) 1948 alone', correct: false, feedback: 'Not quite. Direct Payments and independent Carer Assessments were introduced decades later via the Carers and Direct Payments Act (NI) 2002.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Meeting individual needs: statutory, voluntary, private and informal sectors',
    content: `
<p>No single sector could meet every Physical, Intellectual, Emotional and Social (PIES) need in Northern Ireland on its own. Instead, Northern Ireland operates a <strong>mixed economy of care</strong> across four interlocking sectors. Examiners frequently ask you to evaluate the contribution, funding and limitations of each sector for your pre-release client group.</p>
<h4>Comparing the four care sectors</h4>
<ul>
<li><strong>Statutory sector (HSC Trusts, GP practices, Education Authority):</strong> funded predominantly through general taxation and National Insurance via the NI block grant. Provides acute emergency and specialist hospital care, statutory child and adult safeguarding, community nursing, allied health therapies and Care Management. <em>Strengths:</em> universal legal entitlement, clinical accountability and free medical care at the point of need. <em>Limitations:</em> severe budgetary deficits, tight eligibility thresholds ("critical and substantial" need) and lengthy waiting lists.</li>
<li><strong>Voluntary / Community (Third) sector (e.g. Praxis Care, Mencap NI, Age NI, MindWise, Cedar Foundation, Barnardo's NI):</strong> not-for-profit charities funded by a mix of <strong>SPPG/Trust service-level contracts</strong>, National Lottery/philanthropic grants, charity shops and public donations. <em>Strengths:</em> pioneering, flexible, non-stigmatising, strong service-user voice, peer befriending and specialist advocacy gaps statutory clinics miss. <em>Limitations:</em> precarious short-term grant cycles, heavy reliance on volunteers, and uneven geographical ("postcode lottery") availability.</li>
<li><strong>Private (independent commercial) sector (e.g. private nursing/residential care homes, private domiciliary agencies, private physiotherapy/dentistry, day nurseries):</strong> businesses operating to generate a profit, funded either by HSC Trust commissioned beds/hours or out-of-pocket fees/insurance (means-tested residential care charges apply where capital exceeds statutory limits). <em>Strengths:</em> supplies over 80% of Northern Ireland's residential/nursing beds, faster elective access if self-funding, and consumer choice. <em>Limitations:</em> profit motive can pressure staffing ratios or wage levels, fee increases risk home closures, and self-funded services exclude low-income citizens.</li>
<li><strong>Informal sector (family, partners, friends, neighbours, faith communities):</strong> unpaid care driven by affection and kinship duty. <em>Strengths:</em> 24/7 continuity, emotional warmth, cultural familiarity and saving the public purse billions annually. <em>Limitations:</em> lack of clinical lifting/nursing training, physical injury, financial hardship and emotional burnout without respite.</li>
</ul>` +
    practice(
      'Using older adults living with dementia as an example, explain how statutory, voluntary, private and informal providers work together in one integrated care package.',
      '<p>A statutory HSC Trust Memory Clinic psychiatrist and Community Psychiatric Nurse diagnose the dementia and a Trust social worker completes a Single Assessment. The <strong>informal</strong> daughter lives nearby, providing daily breakfast, reassurance and companionship. Through a Trust-funded contract, a <strong>private</strong> domiciliary care agency visits twice daily to assist safely with bathing, continence and blister-pack medication. Twice a week, a <strong>voluntary</strong> Alzheimer Society NI "Singing for the Brain" group and Age NI day service provide cognitive stimulation for the parent and peer support plus a vital break for the daughter.</p>'
    )
  },

  {
    order: 5,
    title: 'Assessing holistic PIES needs and the Care Planning Cycle',
    content: `
<p>When a vulnerable individual enters health or social care, staff must never jump straight to a one-size-fits-all solution. Instead, practitioners follow the five-stage <strong>Care Planning Cycle</strong> to assess and meet holistic <strong>Physical, Intellectual, Emotional and Social (PIES)</strong> needs alongside cultural, spiritual and communication preferences.</p>
<h4>Mapping PIES needs accurately to a client group</h4>
<p>Pause and practise: suppose your pre-release case study features a 38-year-old adult recovering from a severe spinal cord injury. Can you name one specific need in each PIES domain?</p>
<ul>
<li><strong>Physical:</strong> pressure-area skin care, neurogenic bladder/bowel management, pain control, wheelchair posture, physiotherapy and accessible wet-room home adaptations.</li>
<li><strong>Intellectual:</strong> clear accessible information about prognosis and medication, vocational retraining or assistive computer technology to return to remote work.</li>
<li><strong>Emotional:</strong> psychological adjustment to loss of mobility, grief/body-image counselling, preserving dignity and autonomy during intimate personal care, and empowering self-efficacy.</li>
<li><strong>Social:</strong> accessible community transport, maintaining partner/parenting roles, peer mentorship via Spinal Injuries Association / Disability Action, and preventing isolation at home.</li>
</ul>
<h4>The five stages of the Care Planning Cycle</h4>
<ol>
<li><strong>Referral:</strong> initiated via self-referral, family carer, GP, hospital discharge team, school SENCo or PSNI into the HSC Trust Gateway / Single Point of Entry.</li>
<li><strong>Holistic Assessment:</strong> conducted in partnership with the service user and carer using standardised Northern Ireland frameworks (<strong>UNOCINI</strong> — Understanding the Needs of Children in Northern Ireland — for children; the <strong>Northern Ireland Single Assessment Tool, NISAT</strong>, for older people) to avoid repeating their life story to five separate agencies.</li>
<li><strong>Care Planning:</strong> co-producing a written person-centred plan specifying SMART outcomes, agreed services (or <strong>Self-Directed Support / Direct Payments</strong>), risk management, named <strong>keyworker / care manager</strong>, and crisis contact numbers.</li>
<li><strong>Implementation:</strong> coordinated delivery of clinical therapies, adaptations and daily care while upholding NISCC core values (privacy, dignity, independence, choice, rights).</li>
<li><strong>Monitoring and Formal Review:</strong> continuous day-to-day observation by care staff plus scheduled multidisciplinary reviews (for example at 6 weeks and annually, or immediately if hospitalised or if carer health breaks down) so the care plan evolves dynamically.</li>
</ol>` +
    checkpoint(
      'What is the core purpose of standardised assessment tools in Northern Ireland such as UNOCINI (for children) and NISAT (Single Assessment Tool for older adults)?',
      [
        { label: 'To replace qualified social workers and nurses with automated chatbots', correct: false, feedback: 'Not quite. Qualified practitioners still carry out holistic assessments face to face with service users and families.' },
        { label: 'To capture holistic needs once in a shared multi-agency format so vulnerable users do not have to repeat traumatic or complex histories to multiple professionals', correct: true, feedback: 'Exactly right! UNOCINI and NISAT standardise holistic PIES and risk assessment across agencies, improving information-sharing and sparing families repetitive questioning.' },
        { label: 'To ensure every patient in Northern Ireland receives the exact same care package regardless of need', correct: false, feedback: 'Not quite. Standardised assessment tools identify unique individual needs so care plans are personalised, not identical.' },
        { label: 'To calculate hospital car-park charges', correct: false, feedback: 'Not quite. UNOCINI and NISAT are clinical and social-care holistic assessment frameworks.' }
      ]
    )
  },

  {
    order: 6,
    title: 'Overcoming barriers to accessing services',
    content: `
<p>Having free statutory healthcare on paper means little if a deaf resident cannot understand a telephone triage call, a rural pensioner in west Fermanagh has no bus to Enniskillen, or a new mother hides postnatal depression out of fear social workers will remove her baby. Study the care-planning and six-barriers diagram below.</p>` +
    figure(
      'hsc-a23-care-planning-barriers.png',
      'Top row showing the five-stage Care Planning Cycle from referral to monitor/review; lower six-panel grid mapping geographical, physical, sensory/communication, psychological/stigma, financial and resource/waiting-list barriers alongside practical HSC solutions.',
      'The Care Planning Cycle and overcoming access barriers in Unit A2 3. Notice how every barrier is paired with concrete legislative and practical adjustments. Diagram drawn for this course.'
    ) + `
<h4>Evaluating how effectively barriers are overcome in practice</h4>
<p>In a high-mark A2 3 question ("Discuss the barriers that [client group] may experience when accessing services and evaluate ways service providers can overcome them"), pair each barrier with a concrete Northern Ireland solution <em>and</em> evaluate its real-world limits:</p>
<ul>
<li><strong>Geographical &amp; transport barriers:</strong> rural dispersion in Western/Southern/Northern Trusts means long journeys to regional centres (such as cancer care at Belfast City Hospital or Altnagelvin). <em>Solutions:</em> mobile breast-screening units, community Rural Lift / Disability Action transport, home visits by district nurses, and video/telephone outpatient consultations. <em>Evaluation:</em> telehealth cuts travel, yet older or low-income rural households may lack broadband or digital confidence!</li>
<li><strong>Physical &amp; environmental barriers:</strong> steps, heavy doors, high reception desks, noisy bright waiting rooms distressing autistic users. <em>Solutions:</em> <em>DDA 1995</em> ramps, lifts, lowered desks, Changing Places toilets, hoists and quiet sensory waiting zones. <em>Evaluation:</em> older listed clinic buildings can only be adapted within "reasonable" structural/cost limits.</li>
<li><strong>Communication, sensory &amp; language barriers:</strong> medical jargon, sight/hearing loss, learning disability or newcomer languages (Polish, Arabic, Lithuanian, Tetum, Ukrainian). <em>Solutions:</em> <strong>HSC Northern Ireland Health and Social Care Interpreting Service</strong> (24/7 face-to-face and telephone interpreters; never rely on a young child to translate confidential medical news!), BSL/ISL sign-language interpreters, induction loops, Braille, Makaton and Easy-Read hospital passports.</li>
<li><strong>Psychological, cultural &amp; financial barriers:</strong> mental-health stigma, embarrassment, fear of institutionalisation, gender-matching modesty needs, travel/parking/childcare costs, plus <strong>resource barriers</strong> (NI waiting-list backlogs). <em>Solutions:</em> female-clinician choice, confidential voluntary drop-ins, Hospital Travel Costs Scheme, abolish prescription charges in NI (free since 2010!), and risk-triaged waiting-list validation.</li>
</ul>` +
    practice(
      'Explain why HSC staff must book an accredited HSC Interpreter rather than asking a 10-year-old bilingual child to translate during their parent mental health or gynaecology appointment.',
      '<p>Asking a 10-year-old child to translate breaches patient confidentiality and dignity, exposes the child to distressing adult clinical trauma (safeguarding harm), embarrasses the parent into withholding sensitive symptoms (damaging diagnostic accuracy), and risks dangerous mistranslation of complex medication dosages or consent risks because a child lacks clinical vocabulary. Accredited HSC interpreters are bound by confidentiality codes and trained in accurate medical terminology.</p>'
    )
  },

  {
    order: 7,
    title: 'Roles of practitioners and multidisciplinary teamworking',
    content: `
<p>Complex care needs cross professional boundaries. In Unit A2 3, you must know both the <strong>distinct clinical/legal role</strong> of individual practitioners and how they collaborate inside a <strong>Multidisciplinary Team (MDT)</strong> or <strong>Multi-Agency Team</strong> (where HSC staff work alongside PSNI, Education Authority, NI Housing Executive and voluntary charities).</p>
<h4>Key practitioner roles at a glance</h4>
<ul>
<li><strong>General Practitioner (GP):</strong> primary-care gatekeeper; diagnoses acute/chronic illness, prescribes, manages preventive screening and coordinates referrals into secondary/community teams.</li>
<li><strong>Social Worker:</strong> assesses social, safeguarding and family/carer needs; coordinates Care Management packages, Direct Payments, adult protection and statutory duties under the <em>Children (NI) Order 1995</em> or <em>Mental Health (NI) Order 1986</em> (Approved Social Worker).</li>
<li><strong>Community / Specialist Nurse (District Nurse, Health Visitor, CPN, Learning Disability Nurse):</strong> district nurses manage complex wound care, syringe drivers, catheter care and medication at home; health visitors lead early-years developmental surveillance (0 to 5); Community Psychiatric Nurses (CPNs) monitor mental state and depot medication in the community.</li>
<li><strong>Occupational Therapist (OT):</strong> assesses functional Activities of Daily Living (washing, dressing, cooking, transfers) and prescribes assistive equipment (grab rails, raised toilet seats, hoists) and housing adaptations to maximise independence.</li>
<li><strong>Physiotherapist &amp; Speech and Language Therapist (SLT):</strong> physios restore mobility, strength, balance (falls prevention) and chest clearance; SLTs assess communication disorders (aphasia, stammering, autism AAC) <em>and</em> swallowing safety (<strong>dysphagia</strong> texture-modified diets to prevent aspiration pneumonia!).</li>
<li><strong>Domiciliary Care Worker / Classroom Assistant / Advocacy Worker:</strong> deliver hands-on daily personal care, educational inclusion and independent representation.</li>
</ul>
<h4>Benefits versus barriers in multidisciplinary teamworking</h4>
<p>Quick check: why do public inquiries into tragedies (such as Victoria Climbié or NI safeguarding reviews) almost always highlight MDT breakdown? While effective MDTs provide <strong>holistic seamless care</strong>, avoid duplicate assessments, pool specialist expertise and share complex safeguarding accountability, real-world MDTs can falter due to: (1) <strong>poor inter-agency communication</strong> and incompatible IT systems (though NI's new <strong>encompass</strong> single digital care record is transforming hospital-to-community sharing!); (2) <strong>role conflict, status hierarchies or role blurring</strong> (assuming someone else followed up a missed visit); (3) <strong>conflicting schedules and staff turnover</strong> delaying case conferences; and (4) <strong>misunderstood confidentiality rules</strong> causing reluctance to share vital risk alerts.</p>` +
    checkpoint(
      'A stroke survivor discharged home in the Northern HSC Trust coughs repeatedly whenever drinking thin water and struggles to get in and out of the bath safely. Which TWO allied health practitioners specifically address these two needs?',
      [
        { label: 'Speech and Language Therapist (swallowing/dysphagia assessment) and Occupational Therapist (bath transfer aids/home adaptation)', correct: true, feedback: 'Exactly right! Speech and Language Therapists assess both communication and swallowing safety (dysphagia, prescribing thickened fluids if needed), while Occupational Therapists assess daily living tasks and provide bath boards, grab rails or level-access adaptations.' },
        { label: 'Environmental Health Officer and Dental Hygienist', correct: false, feedback: 'Not quite. Dysphagia swallowing assessments belong to Speech and Language Therapists and safe bathing adaptations belong to Occupational Therapists.' },
        { label: 'Radiographer and Podiatrist', correct: false, feedback: 'Not quite. While videofluoroscopy uses X-ray, clinical swallowing management is led by SLT and home bathing independence by OT.' },
        { label: 'Pharmacist and Optometrist', correct: false, feedback: 'Not quite. SLT and OT are the exact MDT specialists for post-stroke dysphagia and home functional adaptations.' }
      ]
    )
  },

  {
    order: 8,
    title: 'Quality assurance 1: RQIA, workforce regulators and PCC',
    content: `
<p>Vulnerable children, frail nursing-home residents and detained psychiatric patients cannot simply "shop elsewhere" if care is neglectful or abusive. Therefore, CCEA Unit A2 3 places heavy emphasis on <strong>Quality Assurance (QA)</strong>: the external statutory regulators and internal governance systems that uphold safe, compassionate standards.</p>
<h4>1. Regulation and Quality Improvement Authority (RQIA)</h4>
<p>Established under the <em>HPSS (Quality, Improvement and Regulation) (NI) Order 2003</em>, <strong>RQIA</strong> is Northern Ireland's independent health and social care regulator. RQIA registers and inspects nursing homes, residential care homes, domiciliary care agencies, children's homes, independent clinics, dental practices and HSC hospital/mental-health wards against Department of Health <strong>Minimum Care Standards</strong> across four domains: Is care <strong>Safe, Effective, Compassionate and Well-led</strong>? Crucially, RQIA conducts <strong>unannounced inspections</strong>, speaks privately with residents, relatives and staff, publishes public inspection reports, and wields legal enforcement teeth: <strong>Quality Improvement Plans (QIPs)</strong>, formal <strong>Failure to Comply Notices</strong>, restrictions on new admissions, prosecution or <strong>urgent cancellation of registration (closing an unsafe home)</strong>. (Note: day nurseries and childminders for under-12s in NI are registered and inspected annually by <strong>HSC Trust Early Years Teams</strong> under the <em>Children (NI) Order 1995</em>!)</p>
<h4>2. Professional workforce regulators (NISCC, NMC, GMC, HCPC)</h4>
<p>While RQIA regulates <em>settings and services</em>, professional councils regulate <em>individual practitioners</em>:</p>
<ul>
<li><strong>NISCC (Northern Ireland Social Care Council):</strong> compulsory register for social workers, social work students, social care managers, domiciliary and residential social care workers. Enforces the <strong>Standards of Conduct and Practice</strong>, mandatory AccessNI vetting, post-registration training/learning (PRTL) and Fitness to Practise hearings.</li>
<li><strong>NMC (Nursing and Midwifery Council):</strong> enforces <em>The Code</em> and 3-yearly <strong>revalidation</strong> for nurses and midwives.</li>
<li><strong>GMC (General Medical Council)</strong> for doctors, and <strong>HCPC (Health and Care Professions Council)</strong> for OTs, physiotherapists, SLTs, dietitians, paramedics and practitioner psychologists.</li>
</ul>
<h4>3. Patient and Client Council (PCC)</h4>
<p>Created by the 2009 Reform Act, the <strong>Patient and Client Council</strong> provides an independent public voice in HSC policy, conducts patient-experience research and offers free, confidential <strong>independent complaints advocacy</strong> to help users challenge poor care (escalating unresolved complaints to the <strong>NI Public Services Ombudsman, NIPSO</strong>). Remember: PCC advocates and advises; it has <em>no</em> inspection or closure powers!</p>` +
    checkpoint(
      'During an unannounced visit to a private nursing home in Belfast, inspectors uncover unsafe medicine storage and falsified night-check charts. Which body conducted the inspection and holds legal power to issue a Failure to Comply Notice, and which body can strike the registered social care manager off the workforce register?',
      [
        { label: 'Patient and Client Council (facility notice) and RQIA (striking off staff)', correct: false, feedback: 'Not quite. The Patient and Client Council has no inspection or enforcement powers; RQIA inspects facilities and NISCC/NMC regulate individual staff.' },
        { label: 'RQIA (facility inspection and Failure to Comply Notice) and NISCC or NMC (individual manager Fitness to Practise removal)', correct: true, feedback: 'Exactly right! RQIA regulates and enforces standards on the registered care home itself, while NISCC (for a social care manager) or NMC (for a nurse manager) investigates individual Fitness to Practise and can remove them from the register.' },
        { label: 'NISRA (facility notice) and Public Health Agency (striking off staff)', correct: false, feedback: 'Not quite. NISRA produces statistics and PHA leads public health/screening; RQIA and NISCC/NMC handle facility and workforce regulation.' },
        { label: 'Education Authority and CCEA', correct: false, feedback: 'Not quite. RQIA and NISCC/NMC are the statutory care regulators in Northern Ireland.' }
      ]
    )
  }
];