/*
 * CCEA A2 Health & Social Care - Unit A2 3: Providing Services
 * Pages 12 to 22 of 22. Practitioner roles, MDTs, External & Internal QA, Inquiry lessons,
 * Self-Directed Support/Direct Payments, Pre-release simulation, 20-mark QWC essay, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 12,
    title: 'Practitioner roles 1: medical, nursing and statutory social work staff',
    content: String.raw`
<p>Examiners frequently ask you to differentiate the exact clinical and statutory responsibilities of professionals supporting your pre-release client group. Never write vaguely that "nurses and social workers both help patients feel better"! Separate medical, nursing and social-work remits sharply:</p>
<ul>
<li><strong>General Practitioner (GP):</strong> primary-care medical generalist and gatekeeper; conducts physical/mental examinations, orders bloods/imaging, diagnoses acute and chronic disease, prescribes medications, manages annual chronic-disease reviews, certifies fitness for work and refers into specialist hospital or community MDT services.</li>
<li><strong>Hospital Consultant (e.g. Old-Age Psychiatrist, Paediatrician, Geriatrician, Neurologist):</strong> senior medical specialist leading complex inpatient/outpatient diagnosis, specialist prescribing (e.g. dementia cholinesterase inhibitors or psychiatric stabilisation) and surgical/acute care plans.</li>
<li><strong>Specialist Community Nurses:</strong> (a) <strong>District Nurse:</strong> leads nursing care for housebound adults (complex leg-ulcer/pressure-sore dressings, catheter/stoma care, insulin administration, palliative syringe drivers); (b) <strong>Health Visitor:</strong> specialist public-health nurse supporting families with children aged 0 to 5 (growth, immunisations, maternal postnatal mental health, safeguarding); (c) <strong>Community Psychiatric Nurse (CPN) / Community Learning Disability Nurse:</strong> monitors mental state, administers depot antipsychotic injections, delivers psychoeducation and coordinates Hospital Passports/epilepsy plans.</li>
<li><strong>Social Worker (Care Manager / Approved Social Worker):</strong> leads holistic social, environmental and carer assessments (UNOCINI/NISAT), arranges Care Management packages and <strong>Direct Payments</strong>, chairs multi-agency safeguarding conferences under the <em>Children (NI) Order 1995</em> or Adult Protection policies, and assesses compulsory detention alternatives as an <strong>Approved Social Worker</strong> under the 1986 Order.</li>
</ul>` +
    practice(
      'Contrast the specific role of a District Nurse and a Trust Social Worker when supporting an 84-year-old widow discharged home after hip-fracture surgery.',
      '<p>The <strong>District Nurse</strong> holds clinical nursing responsibility at home: inspecting the surgical hip wound for infection, removing clips/sutures, administering prescribed anticoagulant injections to prevent deep-vein thrombosis, monitoring pressure areas on her sacrum/heels and checking pain control. Conversely, the <strong>Trust Social Worker</strong> acts as Care Manager for her social and daily-living package: completing a holistic NISAT assessment, commissioning four-times-daily domiciliary personal-care calls (or setting up Direct Payments), checking Pension Credit/Attendance Allowance entitlements, assessing her daughter\'s unpaid carer strain, and chairing the 6-week post-discharge review.</p>'
    )
  },

  {
    order: 13,
    title: 'Practitioner roles 2: Allied Health Professionals, care workers and advocates',
    content: String.raw`
<p>Alongside doctors, nurses and social workers, <strong>Allied Health Professionals (AHPs, regulated by the HCPC)</strong>, frontline social-care staff and independent advocates restore everyday independence:</p>
<ul>
<li><strong>Occupational Therapist (OT):</strong> assesses functional performance in <strong>Activities of Daily Living (ADLs</strong>: washing, dressing, toileting, safe kitchen prep, bed/chair transfers) and prescribes assistive equipment (grab rails, raised toilet seats, bath boards, hoists) and NIHE Disabled Facilities Grant adaptations (stairlifts, level-access wet rooms) so people live safely at home.</li>
<li><strong>Physiotherapist:</strong> restores gross motor movement, joint range, muscle strength, post-stroke gait/balance (falls-prevention exercises, walking frames) and respiratory chest clearance.</li>
<li><strong>Speech and Language Therapist (SLT):</strong> dual clinical remit! Assesses and treats speech/language/AAC communication disorders (post-stroke aphasia, autism PECS/Makaton) <strong>AND</strong> assesses swallowing safety (<strong>dysphagia</strong>), prescribing IDDSI texture-modified diets and thickened fluids to prevent choking and fatal aspiration pneumonia.</li>
<li><strong>Dietitian, Podiatrist &amp; Pharmacist:</strong> dietitians manage MUST malnutrition fortification, PEG tube feeds, diabetes or coeliac diets; podiatrists prevent diabetic/arthritic foot ulceration and falls; community pharmacists check drug interactions, supply monitored weekly blister packs and offer free minor-ailment consultations.</li>
<li><strong>Domiciliary Care Worker, Classroom Assistant &amp; Independent Advocate:</strong> care workers deliver daily washing, dressing, meal prep and companionship while observing subtle deterioration first; classroom assistants implement school IEP inclusion; independent advocates (e.g. PCC, MindWise, Voice of Young People in Care — <strong>VOYPIC</strong>) ensure non-verbal or intimidated users' wishes are heard without conflict of interest.</li>
</ul>` +
    checkpoint(
      'A stroke survivor discharged home in the Northern HSC Trust coughs repeatedly whenever drinking thin water and struggles to get in and out of the bath safely. Which TWO allied health practitioners specifically address these two needs?',
      [
        { label: 'Speech and Language Therapist (swallowing/dysphagia assessment) and Occupational Therapist (bath transfer aids/home adaptation)', correct: true, feedback: 'Exactly right! Speech and Language Therapists assess both communication and swallowing safety (dysphagia, prescribing thickened fluids if needed), while Occupational Therapists assess daily living tasks and provide bath boards, grab rails or level-access adaptations.' },
        { label: 'Environmental Health Officer and Dental Hygienist', correct: false, feedback: 'Not quite. Dysphagia swallowing assessments belong to Speech and Language Therapists and safe bathing adaptations belong to Occupational Therapists.' },
        { label: 'Radiographer and Podiatrist', correct: false, feedback: 'Not quite. Clinical swallowing management is led by SLT and home bathing independence by OT.' },
        { label: 'Pharmacist and Optometrist', correct: false, feedback: 'Not quite. SLT and OT are the exact MDT specialists for post-stroke dysphagia and home functional adaptations.' }
      ]
    )
  },

  {
    order: 14,
    title: 'Working effectively in Multidisciplinary Teams (MDTs): benefits, barriers and encompass',
    content: String.raw`
<p>Complex service users need seamless collaboration across both a <strong>Multidisciplinary Team (MDT)</strong> (different clinical/social professions within HSC) and <strong>Multi-Agency Working</strong> (HSC Trusts partnering with PSNI, Education Authority, NI Housing Executive and voluntary charities). Know both sides for 15-mark evaluation essays!</p>
<h4>Benefits of effective MDT working</h4>
<p>Provides <strong>holistic person-centred care</strong> addressing physical, psychological and social needs together; prevents stressful duplication of assessments; pools specialist clinical perspectives to spot safeguarding clues early; speeds safe hospital discharge; and shares heavy emotional decision-making across colleagues.</p>
<h4>Barriers to MDT working and how Northern Ireland overcomes them</h4>
<ul>
<li><strong>Incompatible IT and fragmented records:</strong> historically separate paper GP, hospital and social-work notes caused dangerous handover gaps. <em>Solution:</em> Northern Ireland's landmark rollout across all Trusts (2023–2025) of <strong>encompass</strong>, a single integrated Epic digital care record giving authorised hospital and community clinicians live visibility of allergies, care plans and safeguarding alerts!</li>
<li><strong>Professional hierarchies, medical vs social model clashes &amp; jargon:</strong> junior care assistants or voluntary workers feeling intimidated by consultants in case conferences. <em>Solution:</em> inter-professional training, chairing ground rules that value frontline care workers' daily observations equally, and plain shared language.</li>
<li><strong>Role blurring vs role conflict:</strong> assuming "someone else checked on the carer" so tasks fall between stools. <em>Solution:</em> appointing one named <strong>Keyworker / Care Coordinator</strong> and circulating written, dated action minutes after every MDT review.</li>
<li><strong>Misunderstood UK GDPR rules:</strong> staff hesitating to share risk warnings. <em>Solution:</em> clear SBNI/Adult Safeguarding information-sharing protocols confirming safeguarding overrides routine non-disclosure when harm threatens.</li>
</ul>` +
    practice(
      'Explain what Northern Ireland\'s new "encompass" digital system is, and state one major advantage and one practical risk/limitation of relying on digital MDT records.',
      '<p><strong>What it is:</strong> <em>encompass</em> is Northern Ireland\'s unified regional electronic health and social care record replacing fragmented paper notes across all five geographical HSC Trusts. <strong>Advantage:</strong> An Emergency Department doctor, CPN, OT and social worker can immediately view the same up-to-date medication list, dysphagia swallowing alerts and safeguarding care plan in real time, preventing dangerous handover delays and repeated questioning. <strong>Limitation:</strong> Requires substantial staff training time during transition, strict role-based cyber-security/UK GDPR access controls to prevent unauthorised snooping, and robust downtime contingency plans during IT outages.</p>'
    )
  },

  {
    order: 15,
    title: 'External quality assurance: RQIA, workforce councils and Patient and Client Council',
    content: String.raw`
<p>Frail nursing-home residents, detained patients and young children cannot protect themselves if care standards slip. CCEA Unit A2 3 therefore tests <strong>Quality Assurance (QA)</strong> heavily. Master the three external statutory bodies in Northern Ireland without ever confusing their powers:</p>
<ul>
<li><strong>1. RQIA (Regulation and Quality Improvement Authority):</strong> Northern Ireland's independent regulator of <em>facilities and services</em> (<em>HPSS Quality, Improvement and Regulation (NI) Order 2003</em>). Registers and conducts <strong>unannounced inspections</strong> of nursing/residential homes, domiciliary agencies, children's homes, dental/independent clinics and HSC hospital/mental-health wards against DoH <strong>Minimum Care Standards</strong> across four tests: <em>Is care Safe, Effective, Compassionate and Well-led?</em> Enforcement ladder: <strong>Quality Improvement Plan (QIP) $\rightarrow$ Failure to Comply Notice $\rightarrow$ freeze on new admissions / conditions $\rightarrow$ prosecution or urgent cancellation of registration (closing an unsafe home)</strong>. (Remember: day nurseries and childminders for under-12s in NI are registered and inspected by <strong>HSC Trust Early Years Teams</strong>!)</li>
<li><strong>2. Professional Workforce Regulators:</strong> regulate <em>individual staff</em> via mandatory registration, AccessNI vetting, binding codes of conduct, CPD/revalidation and <strong>Fitness to Practise panels</strong> (cautions, conditions, suspension or permanent "striking off"): <strong>NISCC</strong> (social workers &amp; all social care staff/managers), <strong>NMC</strong> (nurses &amp; midwives, 3-yearly revalidation), <strong>GMC</strong> (doctors) and <strong>HCPC</strong> (OTs, physios, SLTs, dietitians, paramedics, psychologists).</li>
<li><strong>3. Patient and Client Council (PCC):</strong> independent statutory public voice and <strong>free confidential complaints advocacy service</strong> helping users/families resolve HSC complaints (escalating unresolved cases to the <strong>NI Public Services Ombudsman, NIPSO</strong>). Crucial exam note: <strong>PCC has zero inspection or closure powers!</strong></li>
</ul>` +
    checkpoint(
      'During an unannounced visit to a private nursing home in Belfast, inspectors uncover unsafe medicine storage and falsified night-check charts. Which body conducted the inspection and holds legal power to issue a Failure to Comply Notice, and which body can strike the registered social care manager off the workforce register?',
      [
        { label: 'Patient and Client Council (facility notice) and RQIA (striking off staff)', correct: false, feedback: 'Not quite. The Patient and Client Council has no inspection or enforcement powers; RQIA inspects facilities and NISCC/NMC regulate individual staff.' },
        { label: 'RQIA (facility inspection and Failure to Comply Notice) and NISCC or NMC (individual manager Fitness to Practise removal)', correct: true, feedback: 'Exactly right! RQIA regulates and enforces standards on the registered care home itself, while NISCC (for a social care manager) or NMC (for a nurse manager) investigates individual Fitness to Practise and can remove them from the register.' },
        { label: 'NISRA (facility notice) and Public Health Agency (striking off staff)', correct: false, feedback: 'Not quite. NISRA produces statistics and PHA leads public health/screening; RQIA and NISCC/NMC handle facility and workforce regulation.' },
        { label: 'Education Authority and CCEA', correct: false, feedback: 'Not quite. RQIA and NISCC/NMC are the statutory care regulators in Northern Ireland.' }
      ]
    )
  },

  {
    order: 16,
    title: 'Internal quality assurance: AccessNI, clinical governance, supervision and whistleblowing',
    content: String.raw`
<p>RQIA inspectors may only step inside a care home once or twice a year. What protects vulnerable service users on a quiet Sunday night shift on the other 363 days? Robust <strong>internal clinical and social care governance</strong> inside every Trust, charity and private home:</p>
<ol>
<li><strong>Safe recruitment and vetting:</strong> two verified references, qualification/NISCC/NMC register checks, and mandatory <strong>Enhanced AccessNI criminal-record and Barred List checks</strong> under the <em>Safeguarding Vulnerable Groups (NI) Order 2007</em> before a worker ever touches a vulnerable child or adult, followed by shadowed induction.</li>
<li><strong>Mandatory training and Continuing Professional Development (CPD):</strong> annual updates in adult/child safeguarding, safe moving and handling/hoisting, infection prevention, dysphagia/medication safety (MAR charts) and <strong>NICE clinical guidelines</strong>.</li>
<li><strong>Formal 1-to-1 supervision and annual appraisal:</strong> protected monthly/six-weekly reflective meetings with a line manager to audit caseload decisions, spot early signs of staff compassion fatigue/burnout and address poor attitudes early.</li>
<li><strong>Internal clinical audit and incident learning:</strong> monthly audits of falls, pressure ulcers, medication errors and restraint logs to fix systemic hazards proactively rather than hiding mistakes.</li>
<li><strong>Whistleblowing protection:</strong> legal immunity from dismissal or victimisation under the <strong>Public Interest Disclosure (NI) Order 1998</strong> when staff or placement students report suspected abuse, neglect or cover-ups in good faith to senior management or directly to RQIA/NISCC.</li>
<li><strong>Accessible internal complaints &amp; Resident/Family Committees:</strong> two-stage HSC Complaints Procedure (acknowledge inside 2 working days; written investigation inside 20 working days), Easy-Read feedback cards and independent advocates.</li>
</ol>` +
    practice(
      'Explain why Enhanced AccessNI vetting at recruitment is essential yet insufficient on its own to prevent institutional abuse inside a residential care setting.',
      '<p>Enhanced AccessNI checks under the <em>Safeguarding Vulnerable Groups (NI) Order 2007</em> are essential at recruitment because they block individuals with prior convictions or Barred List entries for child/adult abuse from gaining employment with vulnerable people. However, vetting is only a point-in-time check of <em>previously caught</em> offences: an employee with a clean criminal record can still develop rough, neglectful or abusive practices years later if poorly trained, exhausted in an understaffed toxic workplace culture, or left unsupervised on night shifts. Continuous supervision, unannounced spot checks, whistleblowing safety and RQIA inspections are therefore indispensable alongside initial vetting.</p>'
    )
  },

  {
    order: 17,
    title: 'Critically evaluating quality assurance: blind spots and NI inquiry lessons',
    content: String.raw`
<p>In 15-mark and 20-mark QWC questions asking you to <em>"Critically evaluate the effectiveness of quality assurance mechanisms"</em>, citing real Northern Ireland inquiry lessons elevates your essay straight into Level 4. Study the three-pillar QA synthesis below.</p>` +
    figure(
      'hsc-a23-quality-assurance.png',
      'Clean 2D textbook diagram comparing the three pillars of Quality Assurance in Northern Ireland: RQIA Facility Regulation, Workforce Regulation (NISCC/NMC/GMC/HCPC), and Internal Governance plus PCC/NIPSO User Voice.',
      'Figure 3.3: Interlocking external and internal quality assurance mechanisms in Northern Ireland.'
    ) + String.raw`
<h4>Four real-world QA blind spots exposed by Dunmurry Manor and Muckamore Abbey</h4>
<ul>
<li><strong>The "snapshot" flaw of inspections:</strong> even unannounced RQIA inspections last only hours; once inspectors arrive at reception, word spreads rapidly across floors and routines tighten temporarily, masking what happens at 3 a.m.</li>
<li><strong>Closed cultures and fear of whistleblowing reprisal:</strong> the Commissioner for Older People's <em>Home Truths</em> report into <strong>Dunmurry Manor care home (2018)</strong> and the <strong>Muckamore Abbey Hospital Public Inquiry</strong> revealed that where toxic sub-cultures, weak ward management and high agency turnover take hold, junior staff often stay silent out of loyalty or fear of ostracism despite the 1998 Whistleblowing Order on paper.</li>
<li><strong>Voiceless non-verbal residents &amp; fearful relatives:</strong> patients with advanced dementia or profound learning disabilities cannot write formal complaint letters to PCC/NIPSO, and relatives sometimes fear complaining will result in their loved one being evicted from scarce specialist beds.</li>
<li><strong>Reactive Fitness to Practise delays:</strong> NISCC/NMC hearings protect future patients only <em>after</em> harm is reported and investigated, and staffing shortages can undermine supervision timetables on paper.</li>
</ul>` +
    checkpoint(
      'What critical limitation of quality assurance was exposed by Northern Ireland inquiries such as the COPNI "Home Truths" report into Dunmurry Manor and reviews at Muckamore Abbey Hospital?',
      [
        { label: 'Northern Ireland had no legal regulator for care homes or hospitals at the time', correct: false, feedback: 'Not quite. RQIA, NISCC and NMC were already in place; the inquiries showed that closed cultures, high agency turnover and ignored family concerns can hide poor care between snapshot inspections.' },
        { label: 'Written policies and periodic inspections can fail when closed workplace cultures, staffing shortages and ignored family complaints leave non-verbal residents without effective voice', correct: true, feedback: 'Exactly right! Inquiries proved that external regulation must be backed by open leadership, safe staffing, whistleblowing confidence and active independent advocacy for non-verbal or cognitively impaired users.' },
        { label: 'AccessNI checks had been abolished across Northern Ireland', correct: false, feedback: 'Not quite. AccessNI vetting remained mandatory, demonstrating that pre-employment criminal checks alone do not prevent poor institutional culture later on.' },
        { label: 'Service users complained too frequently about trivial menu choices', correct: false, feedback: 'Not quite. Vulnerable residents lacked capacity to complain formally and family warnings were not acted upon swiftly enough.' }
      ]
    )
  },

  {
    order: 18,
    title: 'Carers and Direct Payments Act (NI) 2002 and Self-Directed Support options',
    content: String.raw`
<p>Recent CCEA Unit A2 3 papers frequently examine <strong>Self-Directed Support (SDS)</strong> and <strong>Direct Payments</strong> alongside rights for unpaid carers. Study the four flexible SDS options available to eligible Northern Ireland service users and carers in the diagram below.</p>` +
    figure(
      'hsc-a23-self-directed-support.png',
      'Clean 2D textbook diagram showing the Four Options of Self-Directed Support in Northern Ireland: Option 1 Direct Payment, Option 2 Managed Budget (Individual Service Fund), Option 3 Trust-Arranged Care, and Option 4 Mixed Package.',
      'Figure 3.4: The four options of Self-Directed Support under the Carers and Direct Payments Act (NI) 2002.'
    ) + String.raw`
<h4>Balanced evaluation of Direct Payments (Option 1) for A2 3 essays</h4>
<ul>
<li><strong>Transformative strengths:</strong> shifts power from paternalistic Trust rotas ("a stranger will put you to bed at 6:45 p.m.") to genuine <strong>autonomy, empowerment, continuity and cultural fit</strong>. Service users or parents of disabled children recruit consistent <strong>Personal Assistants (PAs)</strong> who know their Makaton signs, speak their first language or accompany them to university/sports at flexible evening/weekend hours.</li>
<li><strong>Practical limitations and safeguards:</strong> becoming a legal employer brings daunting <strong>administrative complexity</strong> — employment contracts, HMRC tax/NI payroll, Employers' Liability Insurance, holiday pay and finding emergency cover when a PA calls in sick (mitigated in NI by free payroll/recruitment advice from the <strong>Centre for Independent Living NI — CILNI</strong>!). Additionally, rural recruitment shortages often leave approved Direct Payment hours unspent, and Trusts must audit dedicated bank accounts to guard against financial abuse of frail adults. Notice how <strong>Option 2 (Managed Budget)</strong> or <strong>Option 4 (Mixed Package)</strong> gives choice without full employer paperwork!</li>
</ul>` +
    practice(
      'Evaluate the advantages and disadvantages of Direct Payments for the parents of a 14-year-old boy with severe autism and sensory sensitivities.',
      '<p><strong>Advantages:</strong> Direct Payments empower the parents to recruit a consistent, trusted Personal Assistant trained in their son\'s exact sensory profile and Makaton/PECS routine, avoiding severe distress caused by unfamiliar agency staff rotating each week, and funding flexible Saturday respite. <strong>Disadvantages:</strong> Exhausted parents take on legal employer duties (contracts, timesheets, HMRC payroll and finding emergency cover during PA illness), although CILNI free advice reduces this burden; additionally, recruiting skilled autism PAs in rural Northern Ireland can be slow.</p>'
    )
  },

  {
    order: 19,
    title: 'Applied pre-release simulation: Margaret and Sean in the Western HSC Trust',
    content: String.raw`
<p>Practise dissecting an exam-style pre-release case study systematically before writing your answers.</p>` +
    callout('case', 'Simulated pre-release extract: Western HSC Trust Older People Service (original scenario).', 'Margaret (aged 81) lives in a rural farmhouse nine miles outside Omagh with her husband Sean (aged 83), who has osteoarthritis. Margaret was recently diagnosed with moderate Alzheimer disease and vascular frailty after two night-time falls. She speaks Irish as her first language, becomes distressed in noisy hospital corridors, and recently wandered onto the country lane at dusk. Hospital discharge was delayed by three weeks due to domiciliary staffing shortages in rural Tyrone. Sean insists he wants to care for Margaret at home, but admits he sleeps only three hours a night and feels overwhelmed.') + String.raw`
<p>Map the five exam hooks hidden in those eight lines:</p>
<ol>
<li><strong>NI Legislation:</strong> Sean's right to an independent <strong>Carer's Assessment</strong> and <strong>Direct Payments</strong> (<em>Carers and Direct Payments Act (NI) 2002</em> — enabling him to pay a trusted Irish-speaking local neighbour as PA with CILNI payroll help!); capacity assessment, Best Interests and proportionate DoLS safeguards for any door-exit sensor/keypad under the <em>Mental Capacity Act (NI) 2016</em> and <em>Human Rights Act 1998</em> Articles 5 &amp; 8.</li>
<li><strong>Access barriers:</strong> rural Tyrone domiciliary shortage &amp; 9-mile distance; dementia cognitive/sensory distress in noisy wards; first-language Irish communication preference.</li>
<li><strong>MDT coordination:</strong> Social Worker (NISAT assessment, respite &amp; SDS), OT (stair/bathroom rails, falls &amp; wandering telecare exit sensor), Dementia Navigator / CPN, Physiotherapist (balance/falls) and GP (Sean's osteoarthritic pain!).</li>
<li><strong>Voluntary bridges:</strong> Alzheimer's Society NI, Age NI day club, Carers NI and Rural Lift transport.</li>
</ol>` +
    checkpoint(
      'If the multidisciplinary team considers fitting a coded keypad lock or GPS exit sensor because Margaret (who has moderate Alzheimer disease) wandered onto an unlit rural road at dusk, which Northern Ireland statute governs assessing her decision-making capacity and ensuring any restriction is proportionate and in her Best Interests?',
      [
        { label: 'The Children (NI) Order 1995', correct: false, feedback: 'Not quite. The Children (NI) Order 1995 applies to under-18s rather than an 81-year-old adult.' },
        { label: 'The Mental Capacity Act (NI) 2016 (alongside Human Rights Act 1998 Articles 5 and 8)', correct: true, feedback: 'Exactly right! The Mental Capacity Act (NI) 2016 requires presuming capacity first, supporting Margaret to participate, assessing decision-specific capacity, and ensuring any liberty-restricting safety measure follows Best Interests and Deprivation of Liberty Safeguards.' },
        { label: 'The Special Educational Needs and Disability (NI) Order 2005', correct: false, feedback: 'Not quite. SENDO 2005 governs school and further-education discrimination rather than adult dementia capacity and liberty safeguards.' },
        { label: 'The Smoking (NI) Order 2006', correct: false, feedback: 'Not quite. The Mental Capacity Act (NI) 2016 is the core statutory framework here.' }
      ]
    )
  },

  {
    order: 20,
    title: 'Original 20-mark QWC assessment task with annotated Level 4 model response',
    content: String.raw`
<p>In Unit A2 3, extended 15-mark and 20-mark questions assess <strong>Quality of Written Communication (QWC)</strong> alongside AO1 knowledge, AO2 pre-release application and AO3 critical evaluation. Study the original 20-mark question and full Level 4 response below.</p>` +
    callout('task', 'Original exam-style task (20 marks, QWC):', 'With reference to older people living with dementia and their carers in Northern Ireland, critically evaluate the contribution of the statutory and voluntary sectors in meeting their needs. [20]') + String.raw`
<h4>Annotated Level 4 model response</h4>
<p><strong>Paragraph 1 (Statutory strengths: clinical specialism &amp; legal entitlement):</strong> In Northern Ireland, the five geographical Health and Social Care Trusts (commissioned by the Department of Health's Strategic Planning and Performance Group) form the clinical backbone of dementia care, free at the point of clinical need. Statutory Memory Clinics provide specialist old-age psychiatrists, Community Psychiatric Nurses, Occupational Therapists and social workers who deliver formal diagnosis, cholinesterase-inhibitor prescribing, NISAT holistic assessments and statutory Carer's Assessments under the <em>Carers and Direct Payments Act (NI) 2002</em>. This statutory accountability is indispensable because voluntary charities lack legal authority to prescribe medication, authorise Deprivation of Liberty Safeguards under the <em>Mental Capacity Act (NI) 2016</em>, or fund intensive 24-hour nursing-home care.</p>
<p><strong>Paragraph 2 (Statutory limitations: waiting lists, thresholds &amp; rural gaps):</strong> Nevertheless, acute fiscal and demographic pressures severely constrain statutory provision. As highlighted in the Bengoa Report (2016), an ageing population has lengthened Memory Clinic waiting lists and created acute shortages of statutory domiciliary care workers, particularly in rural areas of the Western and Southern Trusts, resulting in delayed hospital discharges and strict eligibility thresholds restricted to critical or substantial risk. Consequently, families at early or moderate stages of dementia frequently feel unsupported between brief six-monthly clinic reviews.</p>
<p><strong>Paragraph 3 (Voluntary sector strengths &amp; limits: agile relational support vs funding insecurity):</strong> Voluntary organisations such as Alzheimer's Society NI, Age NI and Carers NI fill this relational and preventative gap effectively. Free from rigid clinical thresholds, Dementia Navigators, "Singing for the Brain" groups and dementia cafés meet older adults' emotional and social needs immediately post-diagnosis, combat stigma and offer informal carers empathetic peer support and welfare-rights guidance. However, because voluntary providers rely heavily on short-term SPPG contracts, charitable fundraising and volunteers, provision suffers from a "postcode lottery": urban Belfast residents enjoy multiple weekly groups whereas isolated rural carers face transport barriers and sudden service closures when grants end.</p>
<p><strong>Paragraph 4 (Integrated evaluative judgement):</strong> Ultimately, neither sector is sufficient alone. High-quality person-centred dementia care in Northern Ireland depends on genuine co-production under <em>Delivering Together</em>, where statutory Trusts supply clinical governance, Direct Payments and acute crisis protection while sustainably funding voluntary partners to deliver agile community inclusion and carer resilience.</p>` +
    checkpoint(
      'Why does the 20-mark response above achieve Level 4 marks including full QWC credit?',
      [
        { label: 'Because it uses bullet points and talks about healthcare in general without naming dementia or Northern Ireland', correct: false, feedback: 'Not quite. Bullet lists fail QWC prose criteria, and ignoring the named client group (older people with dementia) caps application marks.' },
        { label: 'Because it evaluates BOTH statutory and voluntary sectors critically, embeds NI-specific bodies/laws (SPPG, NISAT, 2002 & 2016 Acts, Age NI) applied directly to dementia, and sustains fluent, structured paragraphs to a reasoned conclusion', correct: true, feedback: 'Exactly right! Addressing both sectors with balanced strengths and limitations, anchoring every point to dementia in NI, and writing cohesive QWC prose hits every Level 4 descriptor.' },
        { label: 'Because it criticises the statutory sector only and ignores voluntary charities', correct: false, feedback: 'Not quite. Addressing only one of the two named sectors restricts the essay to half marks.' },
        { label: 'Because it quotes English local-council Care Act 2014 rules', correct: false, feedback: 'Not quite. CCEA A2 3 rewards accurate Northern Ireland statutory structures and legislation.' }
      ]
    )
  },

  {
    order: 21,
    title: 'Exam practice questions with Band 4 mark-scheme guidance',
    content: String.raw`
<p>Practise three classic Unit A2 3 question types below (adapting examples to any pre-release client group). Write your full answers before checking the reveal boxes.</p>
<h4>Question 1 (12 marks AO1 + AO2)</h4>
<p>Explain how three different practitioners in a multidisciplinary team contribute to the care planning process for an adult with a severe learning disability moving into supported living. [12]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (10-12 marks):</strong> Distinct, accurate explanation of three named practitioners linked explicitly to stages of care planning for supported living.<br><strong>Model answer:</strong> (1) <strong>Social Worker (Care Manager):</strong> leads the holistic multi-agency assessment with the adult and family, establishes capacity and communication preferences, arranges funding/Self-Directed Support or Direct Payments, coordinates safeguarding risk plans and chairs the formal 6-week and annual care-plan reviews. (2) <strong>Community Learning Disability Nurse:</strong> assesses complex physical and behavioural health needs (such as epilepsy rescue medication protocols, annual health checks and Hospital Passports), trains supported-living staff in positive behaviour support, and monitors ongoing clinical well-being during implementation. (3) <strong>Occupational Therapist (alongside SLT if needed):</strong> assesses independent daily living skills (cooking safety, sensory regulation, personal care routines) prior to the move, prescribes assistive prompts/adaptations (induction hob, visual schedules, grab rails) and reviews functional progress in the new flat.</p>`) + String.raw`
<h4>Question 2 (15 marks AO3, QWC)</h4>
<p>Assess the barriers to effective multidisciplinary teamworking when supporting vulnerable families, and discuss how HSC Trusts can overcome these barriers. [15]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (13-15 marks):</strong> Thorough analysis of MDT barriers paired with evaluated organisational solutions in fluent QWC prose.<br><strong>Model answer:</strong> Multidisciplinary teamworking brings social workers, health visitors, GPs, CPNs and voluntary staff together, yet several systemic barriers can fragment care. First, poor communication and historically separate paper or IT systems across acute hospitals, GPs and social work risk vital safeguarding clues being missed; HSC Trusts are overcoming this through Northern Ireland rollout of the unified <strong>encompass</strong> digital record, shared UNOCINI assessment forms and secure multi-agency case conferences, though staff require protected training time to use digital systems accurately. Second, professional hierarchies, jargon differences and unclear boundaries can trigger role conflict or dangerous assumptions that another colleague visited the home; appointing a single named <strong>keyworker/lead professional</strong> and agreeing written action minutes at every MDT meeting clarifies accountability. Third, confusion over UK GDPR confidentiality sometimes deters staff from sharing risk alerts; clear regional safeguarding protocols (<em>Co-operating to Safeguard Children and Young People in NI</em>) and joint inter-professional training clarify that safeguarding overrides routine non-disclosure when significant harm is suspected.</p>`) + String.raw`
<h4>Question 3 (15 marks AO3, QWC)</h4>
<p>Evaluate the role of professional workforce regulation (such as NISCC and NMC) in assuring the quality of care for vulnerable service users. [15]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (13-15 marks):</strong> Balanced evaluation of registration, vetting, codes of conduct, CPD/revalidation and Fitness to Practise vs workplace limitations.<br><strong>Model answer:</strong> Statutory workforce regulators such as the Northern Ireland Social Care Council (NISCC) and the Nursing and Midwifery Council (NMC) play a vital proactive role in quality assurance by restricting entry onto the professional register to vetted individuals with verified qualifications and enhanced AccessNI checks. Once registered, practitioners must uphold binding codes (NISCC Standards of Conduct and Practice; the NMC Code) centred on dignity, consent and safeguarding, and complete mandatory post-registration learning or 3-yearly NMC revalidation so clinical skills do not stagnate. Crucially, Fitness to Practise panels protect the public reactively by imposing conditions, suspension or permanent removal ("striking off") across all employers so an abusive worker cannot simply move to another care home. However, workforce regulation alone cannot guarantee safe daily care: Fitness to Practise action is largely reactive after harm has already occurred and depends on managers or whistleblowers reporting misconduct rather than concealing it; moreover, chronic staffing shortages and heavy workloads can prevent well-intentioned registrants delivering the unhurried person-centred care their code demands. Workforce regulation is therefore only fully effective alongside unannounced RQIA facility inspections and supportive workplace supervision.</p>`)
  },

  {
    order: 22,
    title: 'Retrieval recap and bridge to Unit A2 4',
    content: String.raw`
<p>You have completed all 22 pages of compulsory Unit A2 3 (Providing Services). Check all ten high-yield exam facts below from memory before moving on.</p>
<h4>10-point active recall check</h4>
<p>(a) Name the Five Giant Evils in the Beveridge Report (1942). (b) What body inside the Department of Health replaced the former HSCB in April 2022 to plan and commission NI care? (c) Name Northern Ireland's five geographical HSC Trusts plus the sixth regional Trust. (d) Contrast the exact statutory remit of RQIA, NISCC and the Patient and Client Council (PCC). (e) List the five stages of the Care Planning Cycle in order. (f) Name the standardised NI holistic assessment tools for children and for older adults. (g) Name the four options of Self-Directed Support under the 2002 NI Act and the charity helping with Direct Payment payroll. (h) Which NI laws require reasonable adjustments for disability and public-sector equality screening? (i) What unified digital record has rolled out across NI HSC Trusts to solve MDT communication gaps? (j) Which 1998 NI Order legally protects whistleblowers who report abuse in good faith?</p>` +
    details('Show the answers', `<p>(a) Want, Disease, Ignorance, Squalor and Idleness. (b) The Strategic Planning and Performance Group (SPPG). (c) Belfast, Northern, South Eastern, Southern and Western HSC Trusts, plus the Northern Ireland Ambulance Service (NIAS) Trust. (d) RQIA registers, inspects (unannounced) and enforces standards on care facilities/services; NISCC registers, sets conduct standards and holds Fitness to Practise hearings for social care staff and social workers; PCC represents the public voice and provides independent complaints advocacy (no inspection/closure powers). (e) Referral -> Assessment -> Care Planning -> Implementation -> Monitoring and Review. (f) UNOCINI (children) and NISAT (Northern Ireland Single Assessment Tool, older adults). (g) Option 1 Direct Payment, Option 2 Managed Budget, Option 3 Trust-Arranged, Option 4 Mixed Package; supported by the Centre for Independent Living NI (CILNI). (h) Disability Discrimination Act 1995 (plus SENDO 2005 in education) and Section 75 of the Northern Ireland Act 1998. (i) <em>encompass</em>. (j) Public Interest Disclosure (NI) Order 1998.</p>`) + String.raw`
<p>In <strong>Unit A2 4 (Public Health and Health Promotion)</strong>, we turn to Northern Ireland's public health priorities, health inequalities, theoretical models of health promotion (Ewles &amp; Simnett, Tannahill, Beattie, Fear Arousal, HBM and Stages of Change), and how to plan, deliver and evaluate your own practical health promotion activity.</p>`
  }
];