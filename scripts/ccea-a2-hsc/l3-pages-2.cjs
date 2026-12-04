/*
 * CCEA A2 Health & Social Care — Unit A2 3: Providing Services
 * Pages 9 to 15 of 15. Internal QA, inquiries, pre-release exam strategy, model QWC essay, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 9,
    title: 'Quality assurance 2: internal governance, supervision, whistleblowing and inquiries',
    content: `
<p>External RQIA inspectors may only visit a care home once or twice a year. What keeps vulnerable service users safe at two in the morning on the other 363 days? Internal organisational <strong>clinical and social care governance</strong> inside every Trust, voluntary charity and private provider.</p>
<h4>Six internal quality assurance mechanisms</h4>
<ol>
<li><strong>Safe recruitment and induction:</strong> enhanced <strong>AccessNI criminal-record and barred-list checks</strong> (<em>Safeguarding Vulnerable Groups (NI) Order 2007</em>), verifying NISCC/NMC registration and employment references, followed by structured induction covering safeguarding, moving and handling, infection control and medication policies.</li>
<li><strong>Mandatory training and Continuing Professional Development (CPD):</strong> ongoing refreshers (such as dementia communication, dysphagia awareness, positive behaviour support and Deprivation of Liberty Safeguards) so practice stays aligned with current <strong>NICE guidelines</strong>.</li>
<li><strong>Staff supervision and annual appraisal:</strong> protected, documented 1-to-1 supervision between a practitioner and line manager to review caseload risks, reflect on dilemmas, identify training needs and prevent staff burnout.</li>
<li><strong>Policies, procedures and clinical audit:</strong> written workplace policies (adult/child safeguarding, zero-tolerance restraint rules, MAR medication charts, complaints, health and safety) audited regularly against actual outcomes (such as monthly falls or pressure-ulcer audits).</li>
<li><strong>Whistleblowing (raising concerns in the public interest):</strong> legal protection under the <strong>Public Interest Disclosure (NI) Order 1998</strong> enabling staff or students on placement to report neglect, abuse or cover-ups internally or externally to RQIA without victimisation or dismissal.</li>
<li><strong>Service-user charters, surveys and complaints procedures:</strong> accessible feedback boxes, residents'/relatives' committees, independent advocates and the two-stage HSC Complaints Procedure (local resolution within 20 working days, escalating to NIPSO).</li>
</ol>` +
    practice(
      'Explain why a care home needs BOTH internal staff supervision/whistleblowing policies AND external unannounced RQIA inspections to guarantee quality of care.',
      '<p>Internal supervision and whistleblowing operate continuously every shift, catching early signs of staff stress, training gaps or poor attitudes before harm escalates, and empowering frontline workers who witness closed-door neglect to speak up safely. However, if a setting develops a defensive or collusive management culture (as seen in institutional scandals such as Dunmurry Manor or Muckamore Abbey), internal complaints may be ignored or suppressed. External unannounced RQIA inspections provide independent statutory scrutiny and legal enforcement powers (Failure to Comply notices or closure) that override poor internal management, while internal governance sustains standards between inspections.</p>'
    )
  },

  {
    order: 10,
    title: 'Evaluating quality assurance: strengths, blind spots and inquiry lessons',
    content: `
<p>In CCEA Unit A2 3 extended QWC questions ("Critically evaluate the effectiveness of quality assurance mechanisms in protecting [pre-release client group]"), top-band answers weigh how external and internal QA interlock, and cite real Northern Ireland lessons where QA faltered. Study the three-pillar overview below.</p>` +
    figure(
      'hsc-a23-quality-assurance.png',
      'Three-column comparison of quality assurance in Northern Ireland care services: statutory facility inspection by RQIA, workforce and clinical standards via NISCC/NMC/GMC/HCPC, and internal governance plus service-user voice via PCC and NIPSO, above a critical band on Dunmurry Manor and Muckamore Abbey.',
      'The three pillars of quality assurance in CCEA Unit A2 3. Notice the distinct remit and real-world limitation of each mechanism. Diagram drawn for this course.'
    ) + `
<h4>Critical evaluation points for 15 and 20 mark QWC essays</h4>
<ul>
<li><strong>The "snapshot" limitation of inspections:</strong> even unannounced RQIA visits observe only a few hours; once inspectors walk through the front door, managers may deploy extra staff or alter routines temporarily, masking night-shift shortcuts.</li>
<li><strong>Workforce pressures undermine paper policies:</strong> immaculate safeguarding folders cannot prevent missed turns or rushed mealtime assistance if chronic HSC vacancies and high agency-staff turnover leave wards understaffed and skip regular 1-to-1 supervision.</li>
<li><strong>Vulnerability and fear of reprisal:</strong> investigation reports by the Commissioner for Older People for Northern Ireland (COPNI, <em>Home Truths</em> on Dunmurry Manor, 2018) and the Muckamore Abbey Hospital Inquiry highlighted that non-verbal patients with severe learning disabilities or advanced dementia cannot fill in complaints forms, and families sometimes fear their relative will be evicted or treated coldly if they complain. Independent advocacy, CCTV governance debates, open visiting and listening seriously to family carers are therefore essential safeguards.</li>
</ul>` +
    checkpoint(
      'What critical limitation of quality assurance was exposed by Northern Ireland inquiries such as the COPNI "Home Truths" report into Dunmurry Manor and reviews at Muckamore Abbey Hospital?',
      [
        { label: 'Northern Ireland had no legal regulator for care homes or hospitals at the time', correct: false, feedback: 'Not quite. RQIA, NISCC and NMC were already in place; the inquiries showed that closed cultures, high agency turnover and ignored family concerns can hide poor care between snapshot inspections.' },
        { label: 'Written policies and periodic inspections can fail when closed workplace cultures, staffing shortages and ignored family complaints leave non-verbal residents without effective voice', correct: true, feedback: 'Exactly right! Inquiries proved that external regulation must be backed by open leadership, safe staffing, whistleblowing confidence and active independent advocacy for non-verbal or cognitively impaired users.' },
        { label: 'AccessNI checks had been abolished across Northern Ireland', correct: false, feedback: 'Not quite. AccessNI vetting remained mandatory, demonstrating that pre-employment criminal checks alone do not prevent poor institutional culture later on.' },
        { label: 'Service users complained too frequently about trivial menu choices', correct: false, feedback: 'Not quite. The opposite occurred: vulnerable residents lacked capacity to complain formally and family warnings were not acted upon swiftly enough.' }
      ]
    )
  },

  {
    order: 11,
    title: 'Direct Payments, Self-Directed Support and informal carers',
    content: `
<p>Across recent CCEA A2 3 papers, examiners regularly test <strong>Self-Directed Support (SDS)</strong> and <strong>Direct Payments</strong> alongside support for unpaid carers. Make sure you can evaluate these from <em>both</em> the service user's and the Trust's perspective.</p>
<h4>How Self-Directed Support and Direct Payments work in Northern Ireland</h4>
<p>Under the <em>Carers and Direct Payments Act (NI) 2002</em> and SPPG/Trust <strong>Self-Directed Support</strong> policy, once a social worker assesses an individual (or parent of a disabled child, or carer) as eligible for social-care support, they do not have to accept a fixed Trust rota where different agency strangers arrive at 7 p.m. to put them to bed. Instead, SDS offers four flexible options: (1) a <strong>cash Direct Payment</strong> paid into a dedicated bank account so the user employs their own Personal Assistant (PA) or buys tailored short breaks; (2) an <strong>Individual Service Fund</strong> managed by a chosen provider; (3) Trust-arranged services; or (4) a mix of these.</p>
<h4>Balanced evaluation of Direct Payments</h4>
<ul>
<li><strong>Benefits for service users and families:</strong> dramatically boosts <strong>autonomy, empowerment, choice and continuity</strong>; users recruit PAs who share their language, cultural background, sense of humour or hobbies (for example helping a 22-year-old wheelchair user attend university lectures and concerts rather than sitting in an older people's day centre).</li>
<li><strong>Challenges and drawbacks:</strong> becoming a legal employer brings stressful <strong>administrative burdens</strong> (payroll, HMRC tax/pension, Employers' Liability Insurance, recruiting cover when a PA goes off sick, enhanced AccessNI checks), though the <strong>Centre for Independent Living NI (CILNI)</strong> offers free payroll and employment advice to reduce this burden! Additionally, rural areas often face a severe shortage of PAs willing to work split shifts, and Trusts must audit bank statements to prevent financial misuse or exploitation of vulnerable adults.</li>
</ul>` +
    practice(
      'Evaluate the advantages and disadvantages of Direct Payments for the parents of a 14-year-old boy with severe autism and sensory sensitivities.',
      '<p><strong>Advantages:</strong> Direct Payments empower the parents to recruit a consistent, trusted Personal Assistant trained in their son exact sensory profile and Makaton/PECS routine, avoiding the severe distress caused by unfamiliar agency staff rotating each week. Funding can also be used flexibly after school or on Saturdays so parents enjoy reliable respite with siblings. <strong>Disadvantages:</strong> Exhausted parents must take on employer paperwork (contracts, timesheets, HMRC payroll and finding emergency cover during PA illness), although CILNI support mitigates this. Furthermore, recruiting skilled autism PAs in rural Northern Ireland can be slow, leaving families waiting with unspent hours.</p>'
    )
  },

  {
    order: 12,
    title: 'Applied pre-release simulation: Older People living with Frailty and Dementia in NI',
    content: `
<p>Let us practise reading and dissecting an exam-style pre-release extract just as you will for Unit A2 3.</p>` +
    callout('case', 'Simulated pre-release extract: Western HSC Trust Older People Service (original scenario).', 'Margaret (aged 81) lives in a rural farmhouse nine miles outside Omagh with her husband Sean (aged 83), who has osteoarthritis. Margaret was recently diagnosed with moderate Alzheimer disease and vascular frailty after two night-time falls. She speaks Irish as her first language, becomes distressed in noisy hospital corridors, and recently wandered onto the country lane at dusk. Hospital discharge was delayed by three weeks due to domiciliary staffing shortages in rural Tyrone. Sean insists he wants to care for Margaret at home, but admits he sleeps only three hours a night and feels overwhelmed.') + `
<p>Pause and map the exam hooks hidden in that eight-line scenario before reading on! Spot: (1) relevant NI statutes, (2) PIES needs, (3) access barriers, (4) MDT roles, and (5) sector partnerships.</p>
<ul>
<li><strong>Legislation &amp; rights:</strong> Sean is entitled to a statutory <strong>Carer's Assessment</strong> and optional <strong>Direct Payments</strong> under the <em>Carers and Direct Payments Act (NI) 2002</em> (allowing him to employ a local Irish-speaking neighbour/PA!); any bed-rail, keypad lock or tracking sensor restricting Margaret's wandering engages capacity assessment and Best Interests / DoLS safeguards under the <em>Mental Capacity Act (NI) 2016</em> and Article 5/8 of the <em>Human Rights Act 1998</em>.</li>
<li><strong>MDT coordination:</strong> Trust Social Worker (NISAT holistic assessment, respite &amp; Direct Payment setup), Occupational Therapist (grab rails, falls telecare sensor, stair safety), Community Psychiatric / Dementia Navigator Nurse (medication review &amp; cognitive routines), GP (vascular risk &amp; Sean's osteoarthritic pain), and Physiotherapist (strength/balance falls prevention).</li>
<li><strong>Voluntary &amp; Assistive bridges:</strong> Alzheimer's Society NI dementia adviser, Age NI day support, Western Trust assistive technology (door-exit sensor alerting Sean's pager) and Rural Community Transport.</li>
</ul>` +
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
    order: 13,
    title: 'Original A2 3 QWC assessment task with annotated Level 4 model response',
    content: `
<p>In Unit A2 3, extended 15-mark and 20-mark questions assess <strong>Quality of Written Communication (QWC)</strong> alongside AO1 knowledge, AO2 pre-release application and AO3 critical evaluation. Study the original 20-mark question and full Level 4 response below.</p>` +
    callout('task', 'Original exam-style task (20 marks, QWC):', 'With reference to older people living with dementia and their carers in Northern Ireland, critically evaluate the contribution of the statutory and voluntary sectors in meeting their needs. [20]') + `
<h4>Annotated Level 4 model response</h4>
<p><strong>Paragraph 1 (Statutory strengths — clinical specialism &amp; legal entitlement):</strong> In Northern Ireland, the five geographical Health and Social Care Trusts (commissioned by the Department of Health's Strategic Planning and Performance Group) form the clinical backbone of dementia care, free at the point of clinical need. Statutory Memory Clinics provide specialist old-age psychiatrists, Community Psychiatric Nurses, Occupational Therapists and social workers who deliver formal diagnosis, cholinesterase-inhibitor prescribing, NISAT holistic assessments and statutory Carer's Assessments under the <em>Carers and Direct Payments Act (NI) 2002</em>. This statutory accountability is indispensable because voluntary charities lack legal authority to prescribe medication, authorise Deprivation of Liberty Safeguards under the <em>Mental Capacity Act (NI) 2016</em>, or fund intensive 24-hour nursing-home care.</p>
<p><strong>Paragraph 2 (Statutory limitations — waiting lists, thresholds &amp; rural gaps):</strong> Nevertheless, acute fiscal and demographic pressures severely constrain statutory provision. As highlighted in the Bengoa Report (2016), an ageing population has lengthened Memory Clinic waiting lists and created acute shortages of statutory domiciliary care workers, particularly in rural areas of the Western and Southern Trusts, resulting in delayed hospital discharges and strict eligibility thresholds restricted to critical or substantial risk. Consequently, families at early or moderate stages of dementia frequently feel unsupported between brief six-monthly clinic reviews.</p>
<p><strong>Paragraph 3 (Voluntary sector strengths &amp; limits — agile relational support vs funding insecurity):</strong> Voluntary organisations such as Alzheimer's Society NI, Age NI and Carers NI fill this relational and preventative gap effectively. Free from rigid clinical thresholds, Dementia Navigators, "Singing for the Brain" groups and dementia cafés meet older adults' emotional and social needs immediately post-diagnosis, combat stigma and offer informal carers empathetic peer support and welfare-rights guidance. However, because voluntary providers rely heavily on short-term SPPG contracts, charitable fundraising and volunteers, provision suffers from a "postcode lottery": urban Belfast residents enjoy multiple weekly groups whereas isolated rural carers face transport barriers and sudden service closures when grants end.</p>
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
    order: 14,
    title: 'Exam practice questions with Band 4 mark-scheme guidance',
    content: `
<p>Practise three classic Unit A2 3 question types below (adapting examples to any pre-release client group). Write your full answers before checking the reveal boxes.</p>
<h4>Question 1 (12 marks AO1 + AO2)</h4>
<p>Explain how three different practitioners in a multidisciplinary team contribute to the care planning process for an adult with a severe learning disability moving into supported living. [12]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (10-12 marks):</strong> Distinct, accurate explanation of three named practitioners linked explicitly to stages of care planning for supported living.<br><strong>Model answer:</strong> (1) <strong>Social Worker (Care Manager):</strong> leads the holistic multi-agency assessment with the adult and family, establishes capacity and communication preferences, arranges funding/Self-Directed Support or Direct Payments, coordinates safeguarding risk plans and chairs the formal 6-week and annual care-plan reviews. (2) <strong>Community Learning Disability Nurse:</strong> assesses complex physical and behavioural health needs (such as epilepsy rescue medication protocols, annual health checks and Hospital Passports), trains supported-living staff in positive behaviour support, and monitors ongoing clinical well-being during implementation. (3) <strong>Occupational Therapist (alongside SLT if needed):</strong> assesses independent daily living skills (cooking safety, sensory regulation, personal care routines) prior to the move, prescribes assistive prompts/adaptations (induction hob, visual schedules, grab rails) and reviews functional progress in the new flat.</p>`) + `
<h4>Question 2 (15 marks AO3, QWC)</h4>
<p>Assess the barriers to effective multidisciplinary teamworking when supporting vulnerable families, and discuss how HSC Trusts can overcome these barriers. [15]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (13-15 marks):</strong> Thorough analysis of MDT barriers paired with evaluated organisational solutions in fluent QWC prose.<br><strong>Model answer:</strong> Multidisciplinary teamworking brings social workers, health visitors, GPs, CPNs and voluntary staff together, yet several systemic barriers can fragment care. First, poor communication and historically separate paper or IT systems across acute hospitals, GPs and social work risk vital safeguarding clues being missed; HSC Trusts are overcoming this through Northern Ireland rollout of the unified <strong>encompass</strong> digital record, shared UNOCINI assessment forms and secure multi-agency case conferences, though staff require protected training time to use digital systems accurately. Second, professional hierarchies, jargon differences and unclear boundaries can trigger role conflict or dangerous assumptions that another colleague visited the home; appointing a single named <strong>keyworker/lead professional</strong> and agreeing written action minutes at every MDT meeting clarifies accountability. Third, confusion over UK GDPR confidentiality sometimes deters staff from sharing risk alerts; clear regional safeguarding protocols (<em>Co-operating to Safeguard Children and Young People in NI</em>) and joint inter-professional training clarify that safeguarding overrides routine non-disclosure when significant harm is suspected.</p>`) + `
<h4>Question 3 (15 marks AO3, QWC)</h4>
<p>Evaluate the role of professional workforce regulation (such as NISCC and NMC) in assuring the quality of care for vulnerable service users. [15]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (13-15 marks):</strong> Balanced evaluation of registration, vetting, codes of conduct, CPD/revalidation and Fitness to Practise vs workplace limitations.<br><strong>Model answer:</strong> Statutory workforce regulators such as the Northern Ireland Social Care Council (NISCC) and the Nursing and Midwifery Council (NMC) play a vital proactive role in quality assurance by restricting entry onto the professional register to vetted individuals with verified qualifications and enhanced AccessNI checks. Once registered, practitioners must uphold binding codes (NISCC Standards of Conduct and Practice; the NMC Code) centred on dignity, consent and safeguarding, and complete mandatory post-registration learning or 3-yearly NMC revalidation so clinical skills do not stagnate. Crucially, Fitness to Practise panels protect the public reactively by imposing conditions, suspension or permanent removal ("striking off") across all employers so an abusive worker cannot simply move to another care home. However, workforce regulation alone cannot guarantee safe daily care: Fitness to Practise action is largely reactive after harm has already occurred and depends on managers or whistleblowers reporting misconduct rather than concealing it; moreover, chronic staffing shortages and heavy workloads can prevent well-intentioned registrants delivering the unhurried person-centred care their code demands. Workforce regulation is therefore only fully effective alongside unannounced RQIA facility inspections and supportive workplace supervision.</p>`)
  },

  {
    order: 15,
    title: 'Retrieval recap and bridge to Unit A2 4',
    content: `
<p>You have completed the full 15-page study of compulsory Unit A2 3 (Providing Services). Check all ten high-yield exam facts below from memory before moving on.</p>
<h4>10-point active recall check</h4>
<p>(a) Name the Five Giant Evils in the Beveridge Report (1942). (b) What body inside the Department of Health replaced the former HSCB in April 2022 to plan and commission NI care? (c) Name Northern Ireland's five geographical HSC Trusts plus the sixth regional Trust. (d) Contrast the exact statutory remit of RQIA, NISCC and the Patient and Client Council (PCC). (e) List the five stages of the Care Planning Cycle in order. (f) Name the standardised NI holistic assessment tools for children and for older adults. (g) Which 2002 NI Act provides Carer's Assessments and Direct Payments? (h) Which NI laws require reasonable adjustments for disability and public-sector equality screening? (i) State three barriers to effective multidisciplinary teamworking. (j) Which 1998 NI Order legally protects whistleblowers who report abuse in good faith?</p>` +
    details('Show the answers', `<p>(a) Want, Disease, Ignorance, Squalor and Idleness. (b) The Strategic Planning and Performance Group (SPPG). (c) Belfast, Northern, South Eastern, Southern and Western HSC Trusts, plus the Northern Ireland Ambulance Service (NIAS) Trust. (d) RQIA registers, inspects (unannounced) and enforces standards on care facilities/services; NISCC registers, sets conduct standards and holds Fitness to Practise hearings for social care staff and social workers; PCC represents the public voice and provides independent complaints advocacy (no inspection/closure powers). (e) Referral -> Assessment -> Care Planning -> Implementation -> Monitoring and Review. (f) UNOCINI (children) and NISAT (Northern Ireland Single Assessment Tool, older adults). (g) Carers and Direct Payments Act (NI) 2002. (h) Disability Discrimination Act 1995 (plus SENDO 2005 in education) and Section 75 of the Northern Ireland Act 1998. (i) Incompatible IT/poor communication, role conflict or blurring/status hierarchies, conflicting workloads/turnover, and misunderstood confidentiality boundaries. (j) Public Interest Disclosure (NI) Order 1998.</p>`) + `
<p>In <strong>Lesson 4 (Unit A2 4: Public Health and Health Promotion)</strong>, we turn to Northern Ireland's public health priorities, health inequalities, theoretical models of health promotion (Ewles &amp; Simnett; Tannahill), and how to plan, deliver and evaluate your own practical health promotion activity.</p>`
  }
];