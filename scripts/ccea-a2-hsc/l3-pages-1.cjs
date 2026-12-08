/*
 * CCEA A2 Health & Social Care - Unit A2 3: Providing Services
 * Pages 1 to 11 of 22. Compulsory 2-hour external exam based on CCEA pre-release case study.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 3: mastering the compulsory pre-release examination',
    content: String.raw`
<p>Every single CCEA A2 Health and Social Care candidate, whether entered for Single Award or Double Award, sits the <strong>Unit A2 3 (Providing Services)</strong> examination. Worth 30% of the Single Award A Level (and 15% of the Double Award), this is a <strong>2-hour external written paper</strong> structured around three compulsory multi-part questions based on a <strong>CCEA pre-release case study</strong> issued several weeks before the exam.</p>
<p>Pause and reflect on why CCEA uses pre-release material. Each exam series spotlights one specific <strong>client group</strong> (such as older people living with dementia, children and young people with complex needs, adults with mental ill-health, adults with learning disabilities, or people with physical/sensory disabilities). In the weeks before your exam, you investigate how services in Northern Ireland are funded, regulated, planned and delivered for that exact client group so you enter the exam hall ready to apply real statutes, policies, practitioners and voluntary organisations rather than writing vague generalities.</p>
<h4>Six specification pillars across our 22 pages</h4>
<ol>
<li><strong>Effects of legislation and policy</strong> on service provision (from the 1948 Welfare State to Bengoa, <em>Delivering Together</em> and current NI statutes).</li>
<li><strong>Mixed economy of care</strong> across statutory, voluntary, private and informal sectors.</li>
<li><strong>Assessing PIES needs and the Care Planning Cycle</strong> (UNOCINI and NISAT).</li>
<li><strong>Overcoming barriers to accessing services</strong> for vulnerable individuals and carers.</li>
<li><strong>Practitioner roles and Multidisciplinary Teamworking (MDTs)</strong>.</li>
<li><strong>Quality assurance and Self-Directed Support</strong> (RQIA, NISCC/NMC/GMC/HCPC, PCC, clinical governance and Direct Payments).</li>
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
    title: 'Origins of the Beveridge Welfare State and modern demographic pressures',
    content: String.raw`
<p>To understand why Northern Ireland's Health and Social Care (HSC) system is structured and funded the way it is today, step back to wartime Britain in 1942. Sir William Beveridge published his landmark <strong>Beveridge Report (1942)</strong> proposing a universal "cradle to grave" Welfare State funded through general taxation and National Insurance to defeat <strong>Five Giant Evils</strong>: <em>Want</em> (poverty), <em>Disease</em>, <em>Ignorance</em> (lack of education), <em>Squalor</em> (slum housing) and <em>Idleness</em> (unemployment). Following the NHS Act 1946 in Great Britain and the <strong>Health Services Act (NI) 1948</strong>, healthcare became universal, comprehensive and <strong>free at the point of delivery based on clinical need, not ability to pay</strong>.</p>
<h4>Why is a system designed in 1948 under acute strain today?</h4>
<ul>
<li><strong>Demographic ageing and multimorbidity:</strong> average UK/NI life expectancy rose from ~66 years in 1948 to ~80 years today, with the fastest percentage growth in the <strong>85+ "oldest old"</strong> cohort. Living longer brings complex chronic multimorbidity (dementia alongside heart failure, diabetes and frailty), escalating demand for hospital beds and domiciliary packages while the ratio of working-age taxpayers to pensioners shrinks.</li>
<li><strong>Medical technology and pharmaceutical inflation:</strong> in 1948 medicine relied largely on basic nursing, penicillin and simple surgery; today biologic immunotherapies, robotic surgery, NICU intensive care, MRI/PET imaging and joint replacements transform survival at massive per-patient cost.</li>
<li><strong>Rising citizen expectations and workforce shortages:</strong> an informed public rightly expects rapid diagnostics and person-centred choice, while global nursing, medical and social-care vacancies inflate expensive agency staffing bills.</li>
</ul>` +
    practice(
      'Name the Five Giant Evils identified in the Beveridge Report (1942) and explain two reasons why Beveridge\'s original assumption that healthcare spending would fall once a "backlog of disease" was cleared proved mistaken.',
      '<p><strong>Five Giant Evils:</strong> Want, Disease, Ignorance, Squalor and Idleness. <strong>Two reasons spending rose instead of falling:</strong> First, curing acute infectious killers enabled people to survive into their eighties and nineties, creating a vast new caseload of long-term degenerative conditions (dementia, COPD, osteoarthritis, stroke) requiring decades of ongoing care. Second, continuous medical innovation continually invented expensive new life-prolonging treatments (organ transplants, chemotherapy, stents) that did not exist in 1948, raising both clinical scope and public expectations.</p>'
    )
  },

  {
    order: 3,
    title: 'Reforming Northern Ireland care: Bengoa (2016) and Delivering Together',
    content: String.raw`
<p>Northern Ireland faces the longest elective hospital waiting lists in the UK alongside winter Emergency Department pressures. In exam answers on policy reform, cite Northern Ireland's specific strategic transformation documents rather than generic UK headlines!</p>
<h4>Key Northern Ireland strategic reform policies</h4>
<ul>
<li><strong><em>Transforming Your Care</em> (Compton Review, 2011):</strong> first proposed shifting resources from over-reliance on acute hospital beds toward community and home-based care ("home as the hub of care").</li>
<li><strong>The Bengoa Report — <em>Systems, Not Structures: Changing Health and Social Care</em> (2016):</strong> chaired by international health expert Professor Rafael Bengoa, concluding that Northern Ireland's 1948 hospital configuration was clinically and financially unsustainable and needed radical service reconfiguration rather than Endless bureaucratic renaming.</li>
<li><strong><em>Health and Wellbeing 2026: Delivering Together</em> (Department of Health, 2016) &amp; <em>Integrated Care System NI (ICS NI)</em>:</strong> the 10-year strategic blueprint implementing Bengoa through four practical shifts: (1) embedding <strong>Primary Care Multidisciplinary Teams</strong> (first-contact physiotherapists, mental health practitioners, social workers and pharmacists) directly inside GP Federations; (2) creating protected <strong>regional elective care / day-case surgical centres</strong> (such as Lagan Valley and Omagh) so winter flu admissions do not cancel hip or cataract operations; (3) scaling up <strong>Hospital at Home / Acute Care at Home</strong> and reablement teams; and (4) <strong>co-production</strong>, designing services in equal partnership with patients and unpaid carers.</li>
</ul>` +
    checkpoint(
      'What was the central strategic recommendation of Professor Rafael Bengoa\'s 2016 review ("Systems, Not Structures") and the Department of Health\'s "Delivering Together" strategy?',
      [
        { label: 'Closing all GP surgeries so every patient attends a local Emergency Department', correct: false, feedback: 'Not quite. Bengoa argued the exact opposite: strengthening primary and community Multidisciplinary Teams so fewer people ever need Emergency Department admission.' },
        { label: 'Shifting care upstream into GP-based community Multidisciplinary Teams, co-producing care with service users, and separating protected regional elective surgical hubs from acute emergency hospitals', correct: true, feedback: 'Exactly right! Moving preventative care into communities and ring-fencing elective surgical hubs tackles both chronic disease and Northern Ireland\'s waiting lists.' },
        { label: 'Privatising all five Northern Ireland HSC Trusts', correct: false, feedback: 'Not quite. Both Bengoa and Delivering Together explicitly reaffirmed universal tax-funded care free at the point of need.' },
        { label: 'Splitting health trusts away from social care councils like England', correct: false, feedback: 'Not quite. Northern Ireland\'s integrated health and social care model is retained and deepened under ICS NI.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Northern Ireland HSC governance: DoH, SPPG, PHA and the six HSC Trusts',
    content: String.raw`
<p>Unlike England (where NHS Trusts deliver healthcare while local councils deliver social care), Northern Ireland has operated structurally <strong>integrated Health and Social Care</strong> since 1972. Study the current governance hierarchy below, taking special care over the <strong>April 2022 abolition of the former Health and Social Care Board (HSCB)</strong>!</p>` +
    figure(
      'hsc-a23-ni-hsc-architecture.png',
      'Clean 2D governance chart of Northern Ireland Health and Social Care showing Department of Health (including SPPG) and Public Health Agency at top, Statutory HSC Trusts, Voluntary and Private/Informal providers in the middle, and RQIA, PCC and workforce regulators below.',
      'Figure 3.1: Current Northern Ireland HSC governance structure following the Health and Social Care Act (NI) 2022.'
    ) + String.raw`
<h4>Roles of the core statutory bodies</h4>
<ul>
<li><strong>Department of Health (DoH NI):</strong> led by the Health Minister; sets legislation, overall HSC budget allocation and strategic policy. Inside the DoH sits the <strong>Strategic Planning and Performance Group (SPPG)</strong> (which replaced the former HSCB in April 2022 under the <em>Health and Social Care Act (NI) 2022</em>), responsible for planning, commissioning and monitoring services across NI.</li>
<li><strong>Public Health Agency (PHA):</strong> created under the <em>HSC (Reform) Act (NI) 2009</em>; leads health protection (infectious outbreaks), population screening, immunisation, health-improvement campaigns and tackling inequalities.</li>
<li><strong>Six statutory HSC Trusts:</strong> five geographical integrated providers — <strong>Belfast</strong>, <strong>Northern</strong>, <strong>South Eastern</strong>, <strong>Southern</strong> and <strong>Western HSC Trusts</strong> (running acute hospitals, community nursing, mental health, social work and care management) — plus the regional <strong>Northern Ireland Ambulance Service (NIAS) HSC Trust</strong>.</li>
</ul>` +
    callout('misconception', 'Never lose marks on outdated HSCB or GB terminology:', 'do not write "NHS Trusts", "Clinical Commissioning Groups" or say "the HSCB currently commissions care". Write "HSC Trusts" and "the Department of Health\'s Strategic Planning and Performance Group (SPPG, which replaced the HSCB in 2022)".')
  },

  {
    order: 5,
    title: 'Core Northern Ireland legislation 1: Children Order, DDA, SENDO and Section 75',
    content: String.raw`
<p>In Unit A2 3, you are regularly asked to explain how specific legislation protects the rights of your pre-release client group. Remember: Britain's <em>Equality Act 2010</em> and <em>Care Act 2014</em> do <strong>not</strong> apply in Northern Ireland! Master these four foundational NI equality and child statutes first:</p>
<ul>
<li><strong>Children (NI) Order 1995:</strong> places the <strong>paramountcy principle</strong> (child's welfare is paramount) at the heart of all decisions; defines <strong>Parental Responsibility</strong>; obliges HSC Trusts under <strong>Article 18</strong> to safeguard and provide family/disability support to <em>"children in need"</em> (explicitly including disabled children!) in partnership with parents; and mandates <strong>Article 66</strong> child-protection investigations where significant harm is suspected.</li>
<li><strong>Disability Discrimination Act 1995 (DDA):</strong> makes it unlawful for clinics, hospitals, employers or shops in Northern Ireland to treat a disabled person less favourably, and requires service providers to make <strong>reasonable adjustments</strong> (wheelchair ramps, accessible toilets, BSL/ISL interpreters, large-print/Easy-Read letters, flexible appointment lengths).</li>
<li><strong>Special Educational Needs and Disability (NI) Order 2005 (SENDO)</strong> (updated by the <em>SEND Act (NI) 2016</em>): extends disability anti-discrimination and reasonable-adjustment duties into schools, nurseries and further/higher education colleges alongside Education Authority Statements/Personal Learning Plans.</li>
<li><strong>Section 75 of the Northern Ireland Act 1998:</strong> imposes a binding statutory duty on all public authorities (every HSC Trust, DoH, PHA, Education Authority and council) to screen policies via Equality Impact Assessments and promote equality of opportunity across <strong>nine protected categories</strong>: religious belief, political opinion, racial group, age, marital status, sexual orientation, sex, disability, and persons with or without dependants (vital for unpaid carers!).</li>
</ul>` +
    practice(
      'Explain two concrete "reasonable adjustments" an HSC Trust outpatient clinic must provide under the Disability Discrimination Act 1995 for an adult with a learning disability and dual sensory loss.',
      '<p>First, under the <em>Disability Discrimination Act 1995</em>, the outpatient clinic must adjust communication formats by sending appointment letters in pictorial <strong>Easy Read</strong> (or large-print/audio), consulting the patient\'s <strong>Hospital Passport</strong>, and booking a double-length appointment slot with an induction hearing loop or specialist communicator so consent is never rushed. Second, environmentally, the clinic can offer the first quiet appointment of the morning away from crowded, bright waiting-room sensory overload and welcome the patient\'s family carer or independent advocate throughout.</p>'
    )
  },

  {
    order: 6,
    title: 'Core Northern Ireland legislation 2: Human Rights, Mental Health and Capacity Acts',
    content: String.raw`
<p>Completing your statutory armoury for Unit A2 3, master the three laws that govern dignity, psychiatric detention and decision-making capacity in vulnerable adults and teenagers:</p>
<ul>
<li><strong>Human Rights Act 1998:</strong> incorporates the European Convention on Human Rights directly into Northern Ireland law, requiring every HSC Trust and publicly funded care home to uphold: <strong>Article 2</strong> (right to life — safe suicide/clinical observation), <strong>Article 3</strong> (absolute prohibition of torture or inhuman/degrading treatment — invoked against neglect, uncleaned soiled beds or abusive restraint!), <strong>Article 5</strong> (right to liberty and security — unlawful to lock a dementia resident inside a care home without legal Deprivation of Liberty Safeguards!) and <strong>Article 8</strong> (right to respect for private and family life — confidentiality, knock-before-entering dignity, maintaining spouse/family contact).</li>
<li><strong>Mental Health (NI) Order 1986:</strong> governs compulsory psychiatric admission for assessment (Article 4) or treatment (Article 12) where a severe mental disorder warrants hospital detention in the interests of the patient's own health/safety or the protection of others, involving a medical recommendation and an <strong>Approved Social Worker (ASW)</strong> to safeguard patient rights, overseen by the Mental Health Review Tribunal.</li>
<li><strong>Mental Capacity Act (NI) 2016 (Deprivation of Liberty Safeguards commenced 2019):</strong> pioneering statute grounded in five statutory principles: (1) <strong>presume capacity</strong> unless established otherwise; (2) provide all practicable communication support before concluding someone lacks capacity; (3) an <strong>unwise decision does not prove lack of capacity</strong>; (4) any act done for someone lacking capacity must be in their <strong>Best Interests</strong> (consulting past wishes and nominated person); and (5) choose the <strong>least restrictive option</strong>, requiring formal Trust panel authorisation for any <strong>Deprivation of Liberty (DoLS)</strong> such as locked nursing-home doors, continuous 1-to-1 supervision or bed rails.</li>
</ul>` +
    checkpoint(
      'An 82-year-old widower with full mental understanding refuses an elective knee replacement because he prefers managing at home with a walking frame. Under the Mental Capacity Act (NI) 2016, how must the surgical team respond?',
      [
        { label: 'Detain him immediately because declining surgery is an unwise medical choice', correct: false, feedback: 'Not quite! A core statutory principle of the Mental Capacity Act (NI) 2016 is that making an apparently unwise decision does NOT mean a person lacks capacity.' },
        { label: 'Respect his autonomous refusal, because capacity is presumed and adults with capacity have the legal right to decline medical treatment even if clinicians consider the choice unwise', correct: true, feedback: 'Exactly right! Once informed of risks and alternatives, a capacitous adult\'s refusal is legally binding; clinicians support him via community physiotherapy and pain relief instead.' },
        { label: 'Ask his neighbour to sign the surgical consent form on his behalf', correct: false, feedback: 'Not quite. No relative or neighbour can override the valid refusal of an adult who has mental capacity.' },
        { label: 'Report him to RQIA for non-compliance', correct: false, feedback: 'Not quite. RQIA regulates care services, never patients exercising informed consent.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Mixed economy of care 1: statutory and private commercial sectors',
    content: String.raw`
<p>Northern Ireland delivers care through a four-sector <strong>mixed economy of care</strong>. Across Pages 7 and 8, let us evaluate all four sectors in full so you are ready for any 15-mark or 20-mark sector-comparison essay.</p>
<h4>1. The Statutory Sector (HSC Trusts, GP Practices, Education Authority, NIHE)</h4>
<ul>
<li><strong>Funding:</strong> public general taxation and National Insurance via the Northern Ireland Block Grant (mostly free at the point of clinical delivery; means-tested charges apply to residential/nursing accommodation above capital limits).</li>
<li><strong>Contribution:</strong> delivers 999 ambulance/Emergency Departments, specialist hospital surgery/psychiatry, statutory child and adult protection, Memory Clinics, Allied Health Professionals and Care Management.</li>
<li><strong>Strengths vs Limitations:</strong> guarantees universal legal rights, comprehensive specialist MDTs and democratic public accountability; however, acute budgetary deficits force strict <strong>eligibility thresholds</strong> (prioritising critical and substantial risk over moderate preventative need), long outpatient waiting lists and bureaucratic inflexibility.</li>
</ul>
<h4>2. The Private (Independent Commercial) Sector</h4>
<ul>
<li><strong>Funding:</strong> operates as for-profit businesses funded either through <strong>block/spot contracts commissioned by HSC Trusts</strong> (Trusts purchase ~80%+ of all nursing/residential beds and over half of domiciliary care hours from private providers!) OR <strong>private self-funding / health insurance</strong> (private care-home top-ups, private dentistry, optometry, physiotherapy and day nurseries).</li>
<li><strong>Strengths vs Limitations:</strong> provides indispensable bed and home-care capacity that Trusts do not own themselves, offers rapid elective access and hotel-style room choices for self-funders, and is regulated by the exact same <strong>RQIA</strong> standards as statutory homes; however, the profit/shareholder imperative can squeeze staff pay to minimum wage (driving high staff turnover), energy/wage inflation has caused private home closures, and private-pay clinics widen two-tier inequalities for low-income citizens.</li>
</ul>` +
    practice(
      'Explain why describing private nursing homes in Northern Ireland as "only used by wealthy self-paying pensioners" is factually inaccurate.',
      '<p>Over 80% of all registered residential and nursing-home beds in Northern Ireland are owned and operated by the independent private sector rather than statutory HSC Trusts. Consequently, the majority of state-supported older adults assessed by a Trust social worker as needing 24-hour nursing care have their placement commissioned and funded (partially or wholly, subject to financial means assessment) by their local HSC Trust inside a private nursing home.</p>'
    )
  },

  {
    order: 8,
    title: 'Mixed economy of care 2: voluntary/community and informal sectors',
    content: String.raw`
<p>Completing the mixed economy of care, evaluate how charities and unpaid relatives sustain daily community living alongside statutory and private providers:</p>
<h4>3. The Voluntary and Community (Third) Sector</h4>
<ul>
<li><strong>Examples &amp; Funding:</strong> registered not-for-profit charities and social enterprises (e.g. <strong>Praxis Care</strong>, <strong>Mencap NI</strong>, <strong>MindWise</strong>, <strong>Action Mental Health</strong>, <strong>Cedar Foundation</strong>, <strong>Age NI</strong>, <strong>Alzheimer's Society NI</strong>, <strong>Barnardo's NI</strong>, <strong>Simon Community</strong>), funded through a hybrid of <strong>SPPG/Trust Service Level Agreements</strong>, National Lottery/philanthropic grants, charity shops and public fundraising.</li>
<li><strong>Strengths:</strong> agile, innovative and user-led; perceived as warm and non-stigmatising by marginalised users distrustful of statutory authority; fills vital preventative, peer-befriending, supported-living and independent advocacy gaps at good value through volunteer goodwill.</li>
<li><strong>Limitations:</strong> chronic <strong>funding insecurity</strong> (1-year grant cycles cause staff redundancies and sudden closure of beloved local groups), reliance on volunteer availability, lack of statutory detention/prescribing powers, and uneven urban-versus-rural <strong>"postcode lottery"</strong> coverage.</li>
</ul>
<h4>4. The Informal Sector (unpaid family, partners, friends and neighbours)</h4>
<ul>
<li><strong>Contribution:</strong> over 220,000 unpaid carers in Northern Ireland provide practical personal care, medication prompting, meal preparation, transport and 24/7 emotional security, saving the NI economy over £5 billion a year!</li>
<li><strong>Strengths vs Limitations:</strong> unmatched continuity, intimate biographical knowledge, love and cultural familiarity enabling people to stay in their own home; yet informal carers lack clinical nursing/hoisting training and face physical back injury, lost careers/pensions, social isolation and burnout unless backed by statutory respite and voluntary peer groups.</li>
</ul>` +
    checkpoint(
      'Which combination accurately pairs a strength and a limitation of the voluntary (third) sector in Northern Ireland?',
      [
        { label: 'Strength: legal power to detain psychiatric patients; Limitation: funded 100% by shareholder dividends', correct: false, feedback: 'Not quite. Statutory detention belongs to HSC Trusts under the 1986 Order, and charities reinvest any surplus rather than paying shareholder dividends.' },
        { label: 'Strength: flexible, non-stigmatising specialist peer support and advocacy; Limitation: short-term grant insecurity and uneven rural "postcode lottery" availability', correct: true, feedback: 'Exactly right! Voluntary charities excel at agile, trusted community support, yet short-term grants and urban concentration create geographic gaps.' },
        { label: 'Strength: completely unregulated by any NI law; Limitation: charges every service user £500 per hour', correct: false, feedback: 'Not quite. Regulated voluntary supported-living/care agencies still answer to RQIA/NISCC and provide free or low-cost support.' },
        { label: 'Strength: employs all GPs and surgeons; Limitation: forbidden from partnering with HSC Trusts', correct: false, feedback: 'Not quite. Trusts and SPPG actively commission voluntary partners every day.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Assessing holistic PIES needs across diverse pre-release client groups',
    content: String.raw`
<p>In Question 1 of the Unit A2 3 exam, you are frequently asked to identify and explain the specific <strong>Physical, Intellectual, Emotional and Social (PIES)</strong> needs of individuals in your pre-release case study. Vague one-word answers ("food, friends") lose marks — link every PIES domain precisely to the condition and age of the client!</p>
<h4>How to tailor PIES precision to any client group</h4>
<ul>
<li><strong>Physical needs:</strong> disease-specific symptom control, medication administration, mobility/falls prevention, continence and pressure-area skin integrity, dysphagia-safe nutrition/hydration, sensory aids (hearing aids, glasses) and warm, adapted accessible housing.</li>
<li><strong>Intellectual (cognitive/educational) needs:</strong> cognitive stimulation (reminiscence therapy in dementia; sensory play and Portage/SENCo Individual Education Plans in child disability), accessible health/rights information in Easy Read/Braille/first language, communication aids (Makaton, PECS, eye-gaze AAC) and supported employment or adult college skills.</li>
<li><strong>Emotional (psychological) needs:</strong> preserving privacy, dignity and autonomy during intimate care, grief/trauma counselling after life-changing diagnosis, freedom from stigma/institutionalisation, secure attachment, positive self-esteem and cultural/spiritual identity respect.</li>
<li><strong>Social needs:</strong> maintaining partner, parenting and family bonds, peer friendship groups (combating loneliness), accessible community transport to leisure/worship, financial security (PIP/Attendance Allowance) and protection from financial or social exploitation.</li>
</ul>` +
    practice(
      'Map one specific, well-explained need in each of the four PIES domains for a 21-year-old adult with moderate learning disability and epilepsy transitioning from special school to adult life.',
      '<p><strong>Physical:</strong> consistent anti-epileptic medication management, an up-to-date buccal midazolam seizure rescue plan, annual GP learning-disability health check, and safe bathing supervision (shower rather than unsupervised deep bath). <strong>Intellectual:</strong> further-education life-skills or supported employment coaching (e.g. Cedar Foundation / Mencap employability) using clear visual Easy-Read instructions to keep cognitive skills growing after school ends at 19. <strong>Emotional:</strong> empowering choice and independence over clothing, money and future supported living so they feel valued as an autonomous young adult rather than treated like a perpetual child, buffering transition anxiety. <strong>Social:</strong> structured evening/weekend peer clubs (e.g. Special Olympics NI, Gateway club) and Travel Training so school friendships are not lost into housebound isolation.</p>'
    )
  },

  {
    order: 10,
    title: 'The five-stage Care Planning Cycle (UNOCINI & NISAT) and barriers 1: geographical and physical',
    content: String.raw`
<p>To ensure PIES needs are met systematically rather than piecemeal, Northern Ireland practitioners follow the five-stage <strong>Care Planning Cycle</strong> while dismantling practical barriers to access. Study the cycle and six-barrier matrix below.</p>` +
    figure(
      'hsc-a23-care-planning-barriers.png',
      'Clean 2D textbook diagram showing the 5-stage Care Planning Cycle at top (Referral -> Assessment -> Care Planning -> Implementation -> Monitor & Review) above six barriers to accessing services and their HSC solutions.',
      'Figure 3.2: The five-stage Care Planning Cycle and overcoming access barriers in Northern Ireland.'
    ) + String.raw`
<h4>Mastering the Care Planning Cycle and NI assessment tools</h4>
<p>Trace all five stages cleanly: (1) <strong>Referral</strong> (self, carer, GP, hospital discharge or school into Trust Gateway); (2) <strong>Holistic Assessment</strong> using Northern Ireland's shared multi-agency frameworks — <strong>UNOCINI</strong> for under-18s and <strong>NISAT (Northern Ireland Single Assessment Tool)</strong> for older people — so families tell their story once; (3) <strong>Care Planning</strong> (co-producing SMART goals, Direct Payments/services, risk plan and named <strong>keyworker / care manager</strong>); (4) <strong>Implementation</strong> (delivering person-centred care upholding NISCC standards); and (5) <strong>Monitoring and Review</strong> (ongoing observation plus formal 6-week and annual MDT reviews).</p>
<h4>Overcoming barriers Part 1: Geographical and Physical barriers</h4>
<ul>
<li><strong>Geographical barriers:</strong> rural dispersion in Fermanagh, Tyrone, north Antrim or south Down means 50-mile round trips to regional centres (Altnagelvin, Craigavon or Belfast) with sparse rural buses. <em>Solutions &amp; evaluation:</em> mobile breast-screening vans, <strong>Rural Community Transport Partnerships (Dial-a-Lift)</strong>, district-nurse home visits and virtual video clinics — though rural broadband blackspots and low digital literacy in over-80s limit telehealth!</li>
<li><strong>Physical/environmental barriers:</strong> clinic steps, narrow doorways, heavy fire doors, high reception counters and lack of hoists. <em>Solutions &amp; evaluation:</em> <em>DDA 1995</em> ramps, lifts, lowered loops, <strong>Changing Places</strong> hoist-equipped toilets and automatic doors — though historic Victorian clinic buildings face structural constraints.</li>
</ul>` +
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
    order: 11,
    title: 'Overcoming barriers to access 2: sensory, language, psychological, cultural and waiting lists',
    content: String.raw`
<p>Continuing our barrier analysis, top-band Unit A2 3 essays examine the subtle psychological, communication and systemic barriers that keep vulnerable groups invisible even when a clinic sits across the street:</p>
<ul>
<li><strong>Communication, sensory and language barriers:</strong> clinical jargon, D/deafness, sight loss, aphasia post-stroke, autism or newcomer languages (Polish, Arabic, Lithuanian, Tetum, Ukrainian, Irish). <em>Solutions:</em> 24/7 free <strong>NI HSC Interpreting Service</strong> (face-to-face or telephone — <em>never</em> use a young child or neighbour to translate confidential diagnoses!), accredited BSL/ISL sign interpreters, T-coil hearing loops, Braille/16pt print, Makaton and Easy-Read <strong>Hospital Passports</strong>.</li>
<li><strong>Psychological and stigma barriers:</strong> embarrassment over incontinence or mental illness, male stoicism avoiding GPs, fear of dementia diagnosis ("losing my driving licence or independence"), or mothers hiding postnatal distress fearing child removal. <em>Solutions:</em> confidential voluntary drop-ins (Men's Sheds, MindWise, Aware NI), public anti-stigma campaigns (<em>Minding Your Head</em>), empathetic non-judgemental GP consultations and discrete self-referral routes.</li>
<li><strong>Cultural and financial barriers:</strong> women from conservative faith backgrounds declining cervical/maternity care if only male clinicians are offered; hidden costs of hospital parking, fuel and lost hourly wages. <em>Solutions:</em> Section 75 gender-matched clinician choice, Halal/Kosher hospital catering, <strong>free HSC prescriptions in Northern Ireland (abolished 2010!)</strong>, Hospital Travel Costs Scheme and hospital car-park charging reforms.</li>
<li><strong>Resource and waiting-list barriers:</strong> Northern Ireland's severe surgical, CAMHS, autism assessment and domiciliary staff backlogs leave users deteriorating while waiting. <em>Solutions:</em> clinical risk triage, Bengoa regional elective hubs, voluntary "waiting-well" support and Direct Payments.</li>
</ul>` +
    practice(
      'Explain why HSC staff must book an accredited HSC Interpreter rather than asking a 10-year-old bilingual child to translate during their parent mental health or gynaecology appointment.',
      '<p>Asking a 10-year-old child to translate breaches patient confidentiality and dignity, exposes the child to distressing adult clinical trauma (safeguarding harm), embarrasses the parent into withholding sensitive symptoms (damaging diagnostic accuracy), and risks dangerous mistranslation of complex medication dosages or surgical consent risks because a child lacks clinical vocabulary. Accredited HSC interpreters are bound by professional confidentiality codes and trained in accurate medical terminology.</p>'
    )
  }
];