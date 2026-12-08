/*
 * CCEA A2 Health & Social Care - Unit A2 5: Supporting the Family
 * Pages 12 to 22 of 22. Domestic abuse (2021 NI Act), Hidden Harm substance misuse,
 * breakdown, chronic illness, bereavement (Dual Process), safeguarding, cultural competence,
 * NI case study, Band 4 exemplar, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 12,
    title: 'Significant family issues 2: domestic abuse, the 2021 NI Act, MARAC and Operation Encompass',
    content: String.raw`
<p>Domestic abuse spans physical violence, sexual coercion, emotional humiliation, digital stalking and <strong>economic abuse</strong> (confiscating wages/benefit cards, blocking work, running up coerced debt). Anchor your A2 5 writing in Northern Ireland's landmark statute:</p>
<h4>The Domestic Abuse and Civil Proceedings Act (NI) 2021</h4>
<p>Prior to 2021, criminal law largely focused on isolated physical assaults, leaving systematic psychological tyranny unpunished. The <strong>2021 Act</strong> made <strong>coercive and controlling behaviour</strong> against an intimate partner or family member a specific criminal offence in Northern Ireland (up to 14 years' imprisonment), and introduced a statutory <strong>child-exposure sentencing aggravator</strong> recognising children under 18 who see, hear or live with domestic abuse as victims in their own right!</p>
<h4>PIES harm and Northern Ireland's coordinated safety net</h4>
<ul>
<li><strong>Impact on adult victim &amp; children:</strong> physical injury, PTSD, shattered self-esteem, isolation from kin and maternal exhaustion; children suffer chronic hypervigilance, insecure attachment, toddler sleep/toileting regression, poor school concentration, depression or SLT modelling of aggression.</li>
<li><strong>Multi-agency protection:</strong> PSNI Public Protection Units; <strong>Operation Encompass</strong> (PSNI alerting the school Designated Teacher before 9 a.m. the next school morning after any domestic call-out for quiet trauma-informed care!); <strong>MARAC</strong> (Multi-Agency Risk Assessment Conferences coordinating PSNI, Trust Gateway social work, Health Visitors, NIHE and IDVAs around high-risk victims); civil <strong>Non-Molestation and Occupation Orders</strong> (<em>1998 Order</em>); and <strong>Women's Aid NI / Men's Advisory Project</strong> refuges and 24-hour Helpline.</li>
</ul>` +
    practice(
      '(a) Explain the legal significance of the Domestic Abuse and Civil Proceedings Act (NI) 2021 for families in Northern Ireland. (b) Describe how Operation Encompass supports children the morning after a police-attended domestic incident.',
      '<p>(a) The 2021 Act criminalised ongoing non-physical <strong>coercive and controlling behaviour</strong> (isolation, surveillance, threats, financial control) and explicitly recognised children seeing, hearing or present during abuse via a statutory sentencing aggravator. (b) Under <strong>Operation Encompass</strong>, PSNI notifies the trained Designated Teacher at the child\'s school before 9 a.m. the morning after a domestic incident; without interrogating the child, staff provide calm reassurance, breakfast/uniform flexibility and emotional nurture rather than sanctioning tiredness or missing homework.</p>'
    )
  },

  {
    order: 13,
    title: 'Significant family issues 3: parental alcohol and substance misuse (Hidden Harm)',
    content: String.raw`
<p>Under Northern Ireland's PHA/SPPG <strong><em>Hidden Harm</em></strong> strategy, an estimated 40,000+ children in NI live with a parent misusing alcohol, prescription sedatives/opioids or illicit drugs. Trace both the developmental risks and why families often hide the problem:</p>
<ul>
<li><strong>Unpredictable routines and physical neglect:</strong> household money diverted to alcohol/drugs leaves bare cupboards and cold rooms; erratic intoxication vs hangover withdrawal disrupts school mornings, immunisations and safe medicine storage (toddlers accidentally ingesting methadone or tablets!).</li>
<li><strong>Emotional unpredictability &amp; "Parentification" (hidden young carers):</strong> living "walking on eggshells" fractures secure attachment; older children (often aged 9 to 15) undergo <strong>parentification</strong> (role reversal) — getting younger siblings dressed and fed, hiding empty bottles, putting an intoxicated parent into the recovery position, while keeping the "family secret" at school out of terror that social workers will split siblings into foster care!</li>
<li><strong>Prenatal harm:</strong> maternal alcohol in pregnancy crosses the placenta to cause irreversible <strong>Fetal Alcohol Spectrum Disorder (FASD)</strong>; neonatal opioid withdrawal causes Neonatal Abstinence Syndrome.</li>
<li><strong>Support pathways:</strong> HSC Trust <strong>Community Addiction Teams</strong>, <strong>Steps to Cope</strong> (Ascert NI specialist intervention for 11-to-18s affected by parental substance misuse), <strong>Barnardo's Young Carers</strong>, kinship grandparent support and UNOCINI safety plans.</li>
</ul>` +
    checkpoint(
      'What is meant by "parentification" inNorthern Ireland\'s Hidden Harm strategy on parental substance misuse?',
      [
        { label: 'Parents attending an evening Parenting NI workshop voluntarily', correct: false, feedback: 'Not quite. Attending parenting classes strengthens adult parenting capacity rather than reversing roles.' },
        { label: 'Role reversal where a child or adolescent takes on adult emotional and practical caring responsibilities for a substance-misusing parent and younger siblings, often sacrificing their own schooling and childhood', correct: true, feedback: 'Exactly right! Hidden young carers frequently manage cooking, sibling care and crisis safety in secrecy due to stigma and fear of family separation.' },
        { label: 'Grandparents retiring at age 66', correct: false, feedback: 'Not quite. Parentification specifically describes premature adultification of a child.' },
        { label: 'A social worker chairing a MARAC conference', correct: false, feedback: 'Not quite. That is multi-agency adult safeguarding coordination.' }
      ]
    )
  },

  {
    order: 14,
    title: 'Significant family issues 4: relationship breakdown, divorce and co-parenting',
    content: String.raw`
<p>When a marriage or cohabiting partnership breaks down, avoid sweeping New Right generalisations ("divorce ruins every child"): use longitudinal psychological evidence (Hetherington; Amato; Rodgers &amp; Pryor) to show <em>what</em> determines whether family members struggle or thrive:</p>
<ul>
<li><strong>Short-term crisis transition (first 12 to 24 months):</strong> acute adult grief/anger, splitting one household income across two rents/mortgages (sharp drop in lone-parent disposable income!), potential house/school moves, loss of daily contact with the non-resident parent (usually fathers) or paternal grandparents, and toddler/teenage anxiety or self-blame.</li>
<li><strong>The decisive variable — hostile conflict versus cooperative co-parenting:</strong> research proves children trapped inside an intact, bitterly hostile marriage fare <em>worse</em> emotionally than children whose separated parents communicate calmly! Harm escalates when parents bad-mouth each other or use children as messengers/spies.</li>
<li><strong>Reconstituted step-family adjustment:</strong> rushing step-parent discipline ("You're not my real dad!") sparks teenage resistance; gradual warmth works best.</li>
<li><strong>Constructive NI support:</strong> <strong>Relate NI</strong> (couple/family counselling), <strong>Family Mediation NI</strong> (helping separating parents agree child-focused parenting/contact plans outside adversarial courts!), <strong>Parenting NI</strong> (<em>Dads Project</em> &amp; co-parenting courses), Child Maintenance Service and school pastoral nurture.</li>
</ul>` +
    checkpoint(
      'What does longitudinal family research identify as the strongest predictor of poor emotional outcomes for children following parental separation or divorce?',
      [
        { label: 'Living in a lone-parent household automatically harms every child regardless of warmth', correct: false, feedback: 'Not quite. Most children in warm, supported lone-parent households thrive academically and emotionally.' },
        { label: 'Persistent, hostile inter-parental conflict and placing the child in the middle of parental disputes, alongside sharp drops in financial stability', correct: true, feedback: 'Exactly right! High ongoing conflict and economic hardship drive distress far more than household structure itself, which is why Family Mediation NI focuses on cooperative, child-centred co-parenting.' },
        { label: 'Attending a grandparent house after school twice a week', correct: false, feedback: 'Not quite. Consistent grandparent contact acts as a major protective buffer for children during parental separation!' },
        { label: 'Using a written co-parenting calendar', correct: false, feedback: 'Not quite. Predictable, calm routines protect children emotional security.' }
      ]
    )
  },

  {
    order: 15,
    title: 'Significant family issues 5: chronic illness/disability diagnosis and "glass child" siblings',
    content: String.raw`
<p>When a child is born with a complex life-limiting condition or a 44-year-old parent is diagnosed with motor neurone disease, multiple sclerosis, cancer or early-onset dementia, the entire family system reorganises overnight:</p>
<ul>
<li><strong>Emotional shock and "anticipatory grief":</strong> parents and spouses often cycle through disbelief, sorrow and anxiety mourning lost health or imagined future plans even while loving and caring fiercely in the present.</li>
<li><strong>Role redistribution and marital pressure:</strong> one partner frequently cuts paid work to become primary carer (triggering income loss alongside extra heating/laundry/hospital-travel bills), while intimacy shifts from equal spouse to nurse/patient unless protected by respite.</li>
<li><strong>Impact on healthy brothers and sisters ("glass child" phenomenon):</strong> siblings aren't made of glass because they are fragile, but because stressed adults look right <em>through</em> them onto the ill child's urgent crises! Siblings may suppress their own worries to avoid burdening tired parents, miss weekend outings during hospital stays, or perform unpaid young-carer duties — yet also frequently develop remarkable empathy and maturity when supported by <strong>Sibs / Barnardo's Young Carers</strong>!</li>
<li><strong>Support network:</strong> specialist nurses, <strong>Macmillan Cancer Support / Marie Curie NI / NI Children's Hospice</strong>, DLA/PIP/Carer's Allowance and statutory short-break respite.</li>
</ul>` +
    practice(
      'Explain what is meant by the "glass child" experience among healthy siblings of a child with profound complex medical needs, and suggest two ways families and charities can support them.',
      '<p><strong>Meaning:</strong> Healthy siblings sometimes feel emotionally "see-through" because parents\' time, sleep and attention are unavoidably consumed by hospital admissions, suctioning/tube-feeding and fighting for statutory services, leading the sibling to bottle up their own school worries or guilt at feeling resentful. <strong>Two supports:</strong> (1) Planned statutory short-break respite or Direct Payment PA hours allowing parents to protect dedicated 1-to-1 cinema/sport time exclusively with the sibling; (2) enrolling the sibling in a peer Young Carers / sibling group (e.g. Barnardo\'s NI or NI Children\'s Hospice sibling days) where they play freely with peers who understand without explanation.</p>'
    )
  },

  {
    order: 16,
    title: 'Significant family issues 6: bereavement and Stroebe & Schut Dual Process Model',
    content: String.raw`
<p>Loss of a parent, child, sibling or lifelong spouse reshapes family roles permanently. Move beyond listing Kübler-Ross's five linear stages (denial, anger, bargaining, depression, acceptance) by applying <strong>Margaret Stroebe and Henk Schut's (1999) Dual Process Model of Coping with Bereavement</strong> shown in the diagram below.</p>` +
    figure(
      'hsc-a25-dual-process-grief.png',
      'Clean 2D textbook diagram of Stroebe and Schut Dual Process Model showing Loss-Oriented Coping on the left and Restoration-Oriented Coping on the right connected by a central Healthy Oscillation arrow.',
      'Figure 5.4: Stroebe and Schut (1999) Dual Process Model of Bereavement in Unit A2 5.'
    ) + String.raw`
<h4>Differentiating grief across family ages and matching NI support</h4>
<ul>
<li><strong>Healthy oscillation (Stroebe &amp; Schut):</strong> bereaved adults oscillate dynamically day-by-day between <strong>loss-oriented coping</strong> (crying, yearning, looking at photos, grief work) and <strong>restoration-oriented coping</strong> (taking breaks from grief to sort the mortgage, learn to cook/pay bills their partner handled, help children with homework and rebuild identity).</li>
<li><strong>How children vs adolescents grieve:</strong> under-7s often struggle to grasp the biological irreversibility of death, showing <strong>"puddle grief"</strong> (splashing into sudden tears then asking to play Lego five minutes later!), separation clinginess or magical self-blame; teenagers understand permanence fully yet often mask grief behind irritability, bedroom withdrawal or trying to "stay strong" so their widowed parent doesn't cry.</li>
<li><strong>Tiered NI bereavement care:</strong> extended kin/neighbours (practical meals/lifts), Education Authority school counsellors (time-out pass), DfC <strong>Bereavement Support Payment</strong>, <strong>Cruse Bereavement Support NI</strong>, <strong>Barnardo's Child Bereavement Service</strong> and <strong>NI Hospice</strong>.</li>
</ul>` +
    checkpoint(
      'In Stroebe and Schut (1999) Dual Process Model of Bereavement, what does "restoration-oriented coping" refer to?',
      [
        { label: 'Forgetting the deceased relative completely and never speaking their name again', correct: false, feedback: 'Not quite. Suppressing all grief blocks Loss-Oriented processing; healthy coping oscillates between remembering AND practical adaptation.' },
        { label: 'Adapting to secondary practical life changes caused by the loss, such as managing household bills, learning tasks the partner used to do, returning to work/school and taking brief respites from raw grief', correct: true, feedback: 'Exactly right! Healthy bereaved family members oscillate naturally between Loss-Oriented grief work and Restoration-Oriented practical rebuilding.' },
        { label: 'Renovating a hospital ward for RQIA', correct: false, feedback: 'Not quite. Restoration-oriented coping is a psychological bereavement term.' },
        { label: 'Going through Kübler-Ross five stages in strict 7-day order', correct: false, feedback: 'Not quite. Modern bereavement theory rejects rigid linear timetables in favour of dynamic oscillation.' }
      ]
    )
  },

  {
    order: 17,
    title: 'Safeguarding law: Children (NI) Order 1995 and balancing Article 8 family autonomy',
    content: String.raw`
<p>Across Unit A2 5 runs a crucial legal and ethical tension: respecting a family's right to privacy and self-determination (<em>Human Rights Act 1998</em> <strong>Article 8</strong>: respect for private and family life) while stepping in decisively whenever a child or adult at risk faces significant harm.</p>
<h4>Five statutory pillars of the Children (NI) Order 1995</h4>
<ol>
<li><strong>Paramountcy Principle:</strong> the child's welfare is the court's paramount consideration above adult wishes.</li>
<li><strong>Parental Responsibility:</strong> legal duties and authority held by mothers (and married/birth-registered fathers), retained after divorce.</li>
<li><strong>Prevention &amp; Partnership with Parents (Article 18):</strong> requires HSC Trusts to support "children in need" (including disabled children) via daycare, home help and respite so children remain safely within their own family wherever possible!</li>
<li><strong>No Order Principle:</strong> courts intervene with a formal order only when doing so is demonstrably better for the child than making no order.</li>
<li><strong>Statutory Child Protection (Article 66):</strong> legal duty on HSC Trusts (with PSNI under Joint Protocol) to investigate suspected significant harm, using Emergency Protection Orders or Care/Supervision Orders as a proportionate last resort, alongside <strong>Adult Safeguarding: Prevention and Protection in Partnership (2015)</strong> protecting frail/disabled adults from physical, neglectful or pension/financial abuse by relatives.</li>
</ol>` +
    practice(
      'Explain how the Hardiker Model (Levels 1 to 4) and Article 18 of the Children (NI) Order 1995 guide Northern Ireland practitioners to support struggling families early rather than removing children.',
      '<p>Both frameworks prioritise early, preventative partnership with parents. At Hardiker Level 1, universal Health Visitors and schools support all families; at Level 2, local Family Support Hubs connect mildly struggling families to voluntary groups like Sure Start, Parenting NI or Home-Start before problems escalate. Under Article 18 of the <em>Children (NI) Order 1995</em> (Level 3), HSC Trusts have a legal duty to promote the welfare of "children in need" by providing practical help, daycare or respite so children thrive safely within their birth or kinship family, reserving Level 4 Care Orders strictly for cases where significant harm cannot otherwise be prevented.</p>'
    )
  },

  {
    order: 18,
    title: 'Cultural competence, newcomer families in NI, service gaps and family resilience',
    content: String.raw`
<p>Northern Ireland's family tapestry includes Protestant, Catholic and Irish Traveller families alongside Polish, Lithuanian, Romanian, Filipino, Indian, Syrian, Ukrainian, Arabic-speaking and East Timorese households, as well as LGBTQ+ parents. High-band portfolios combine <strong>cultural competence</strong> (<em>Section 75</em> &amp; <em>Race Relations (NI) Order 1997</em>) with candid critique of service gaps:</p>
<ul>
<li><strong>Supporting newcomer, ethnic-minority &amp; refugee families:</strong> migration strips away nearby grandparents (intensifying postnatal isolation!), unfamiliarity with GP/Sure Start systems creates accidental exclusion, and trauma/racism adds stress. Responsive care uses the 24/7 <strong>HSC Interpreting Service</strong>, translated PHA red-book guides, Halal/Kosher/vegetarian menus and voluntary bridges (<strong>Bryson Intercultural, Barnardo's Refugee Support, Education Authority Intercultural Education Service</strong>).</li>
<li><strong>Honest critique of NI service gaps:</strong> (1) 1-to-3-year statutory waiting lists for paediatric autism/ADHD assessment, SLT and CAMHS; (2) Sure Start's <strong>postcode cliff-edge</strong> excluding struggling families living one street outside the top 25% deprived boundary; and (3) Carer's Allowance weekly earnings caps and shortages of overnight adolescent disability respite beds.</li>
<li><strong>Protective factors building Family Resilience (Michael Rutter; Froma Walsh):</strong> warm attuned caregiving, open emotional communication, predictable family routines, extended kin/faith community warmth and non-judgemental early help enable families to bounce forward through adversity.</li>
</ul>` +
    checkpoint(
      'A Polish-speaking mother living in Dungannon without extended family nearby attends her baby 8-week check with a Health Visitor. Which practice demonstrates anti-discriminatory, culturally competent family support?',
      [
        { label: 'Handing her English-only leaflets and assuming she has no questions if she smiles politely', correct: false, feedback: 'Not quite. Polite nodding often masks language barriers, leaving vital immunisation, safe-sleep and postnatal wellbeing needs unmet.' },
        { label: 'Booking a confidential Polish interpreter via the HSC Interpreting Service, providing translated PHA child-health guides, screening gently for postnatal isolation and introducing local Sure Start bilingual stay-and-play groups', correct: true, feedback: 'Exactly right! Combining professional interpreting, translated information and community peer links addresses both communication barriers and loss of extended kinship support.' },
        { label: 'Asking a stranger in the clinic waiting room to translate her medical history', correct: false, feedback: 'Not quite. Using waiting-room strangers breaches patient confidentiality and dignity.' },
        { label: 'Referring her to child protection solely because English is her second language', correct: false, feedback: 'Not quite. Speaking another language is never a safeguarding risk; discriminatory referrals violate Section 75 and NISCC standards.' }
      ]
    )
  },

  {
    order: 19,
    title: 'Applied Northern Ireland case study: the Gallagher-Kowalski blended family',
    content: String.raw`
<p>Practise synthesising family structure, dual vulnerability, sandwich-generation strain and multi-sector NI support in this realistic portfolio case scenario.</p>` +
    callout('case', 'Family case brief: Sinead, Tomasz, Leo and Grandad Pat (original scenario).', 'Sinead (aged 37, part-time retail assistant in Antrim) recently married Tomasz (aged 40, warehouse shift worker originally from Gdansk), forming a reconstituted household with Sinead son Leo (aged 7, diagnosed with autism and sensory processing difficulties) and Tomasz daughter Maja (aged 12, who visits alternate weekends). Six months ago, Sinead widowed father Pat (aged 79) moved into their downstairs dining room after a mild stroke left him with left-sided weakness and low mood. Household energy and food bills have climbed sharply, Leo becomes overwhelmed when Maja visits and routines change, and Sinead broke down in tears at her GP surgery saying she feels pulled in four directions at once.') + String.raw`
<p>Trace the complete A2 5 analysis:</p>
<ol>
<li><strong>Hybrid structure:</strong> both a <strong>reconstituted (blended)</strong> and <strong>three-generation vertically extended</strong> household, placing Sinead squarely in the <strong>sandwich generation</strong>.</li>
<li><strong>Targeted PIES support:</strong> for 7-year-old Leo, visual schedules, sensory quiet retreat, school SENCo consistency and <strong>Autism NI</strong> family workshops; for 79-year-old Pat, Northern HSC Trust <strong>OT</strong> (grab rails, commode/shower adaptation), <strong>Stroke Physio</strong> and <strong>NICHS</strong> post-stroke peer club lifting his bereavement/post-stroke low mood.</li>
<li><strong>Income &amp; carer relief:</strong> DfC <em>Make the Call</em> check for <strong>DLA</strong> (under-16 Leo) + <strong>Attendance Allowance</strong> (79-year-old Pat) + Universal Credit disabled-child element, plus a statutory <strong>Carer's Assessment &amp; Direct Payments</strong> (<em>2002 Act</em>) via the Antrim <strong>Family Support Hub</strong>.</li>
</ol>` +
    checkpoint(
      'In the scenario above, why can Sinead claim or check BOTH Disability Living Allowance (for 7-year-old Leo) and Attendance Allowance (for 79-year-old Pat) simultaneously through Northern Ireland social security system?',
      [
        { label: 'Because only one person per household is ever allowed disability support', correct: false, feedback: 'Not quite. Disability benefits attach to each eligible disabled individual rather than being capped at one per household.' },
        { label: 'Because DLA assesses the extra care/mobility needs of a child under 16 (Leo), while Attendance Allowance assesses personal care/supervision needs arising after State Pension age (Pat), and neither benefit is means-tested against household wages', correct: true, feedback: 'Exactly right! Both DLA and Attendance Allowance are individual, non-means-tested disability benefits matched to their respective age groups, directly easing the household rising care and heating bills.' },
        { label: 'Because Tomasz moved from Poland', correct: false, feedback: 'Not quite. Entitlement depends on residence and clinical care/mobility criteria for Leo and Pat.' },
        { label: 'Because Attendance Allowance is paid to school teachers', correct: false, feedback: 'Not quite. Attendance Allowance is paid directly to or for older adults above State Pension age with care needs.' }
      ]
    )
  },

  {
    order: 20,
    title: 'Annotated Band 4 portfolio extract: domestic abuse impacts and multi-sector evaluation',
    content: String.raw`
<p>Study the model Band 4 portfolio extract below demonstrating critical sociological, developmental and multi-agency analysis for Unit A2 5.</p>` +
    callout('task', 'Portfolio writing focus (Unit A2 5 Band 4):', 'Analyse how domestic abuse impacts family functioning and vulnerable children, and evaluate statutory and voluntary responses in Northern Ireland.') + String.raw`
<h4>Model Level 4 portfolio extract</h4>
<p><strong>Impact on family functioning and children's PIES development:</strong> <em>Domestic abuse, defined under the Domestic Abuse and Civil Proceedings Act (NI) 2021 to encompass coercive and controlling psychological and economic behaviour alongside physical violence, profoundly destabilises family functioning. Far from Parsons' functionalist image of the home as a nurturing "warm bath", coercive control isolates the non-abusive parent from extended kin, depletes financial autonomy and induces chronic hypervigilance and trauma that can impair maternal attunement. Even when children are never struck directly, living within a climate of fear disrupts secure attachment (Bowlby): infants and toddlers exhibit sleep regression and separation distress, school-age children suffer impaired working-memory concentration and somatic stomach aches, and older adolescents risk either internalising depression or modelling coercive relationship norms via Social Learning Theory (Bandura).</em></p>
<p><strong>Evaluating statutory and voluntary support in Northern Ireland:</strong> <em>Effective protection relies on seamless multi-agency partnership between statutory authorities and specialist voluntary providers. Statutorily, PSNI Public Protection officers enforce arrest powers and trigger Operation Encompass alerts to Designated Teachers before 9 a.m., while MARAC conferences coordinate HSC Trust Gateway social workers, Health Visitors and the NI Housing Executive around high-risk families, backed by Non-Molestation Orders under the Family Homes and Domestic Violence (NI) Order 1998. However, statutory involvement alone can feel intimidating to victims terrified that social workers will remove their children. Voluntary specialists such as Women's Aid NI and the Men's Advisory Project therefore provide an indispensable, empowering bridge: offering 24-hour helpline advocacy, trauma-informed emergency refuges and therapeutic children's support workers. Nevertheless, refuge capacity pressures and Northern Ireland's shortage of affordable social housing can delay permanent rehousing, leaving families in temporary accommodation for months.</em></p>` +
    checkpoint(
      'How does the model extract above use sociological theory critically rather than taking it at face value?',
      [
        { label: 'It claims Talcott Parsons proved domestic violence never happens in nuclear families', correct: false, feedback: 'Not quite. It critiques Parsons idealised "warm bath" metaphor by contrasting it with feminist/clinical evidence of coercive control inside the home.' },
        { label: 'It contrasts Parsons idealised "warm bath" view with the reality of coercive control under the 2021 NI Act, links developmental harm to Bowlby and Bandura, and weighs statutory powers against voluntary trust and housing bottlenecks', correct: true, feedback: 'Exactly right! Weaving sociological critique, developmental psychology, current NI law and realistic service constraints produces authoritative Level 4 portfolio writing.' },
        { label: 'It lists phone numbers without explaining what any agency does', correct: false, feedback: 'Not quite. Every named agency (PSNI, Operation Encompass, MARAC, Women Aid, NIHE) has its exact function and limits evaluated.' },
        { label: 'It ignores children completely and focuses only on court fines', correct: false, feedback: 'Not quite. It traces explicit infant, school-age and adolescent PIES impacts.' }
      ]
    )
  },

  {
    order: 21,
    title: 'Unit A2 5 practice questions with model guidance',
    content: String.raw`
<p>Draft thorough responses to all three Unit A2 5 tasks below before expanding the model answers.</p>
<h4>Task 1: Demographic drivers of family change (AO1 + AO2)</h4>
<p>Explain four socio-economic, legal or demographic factors that have changed family structures and roles in Northern Ireland since the 1970s.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Four distinct factors explained clearly with explicit causal links to family structure and gender/caring roles in NI.<br><strong>Model answer:</strong> (1) <strong>Women's educational and employment participation:</strong> equal-pay/sex-discrimination laws and expanded higher education enabled financial independence, delaying marriage and first childbirth into the early thirties, shrinking average family size, shifting households from Parsons' male-breadwinner norm to dual-earner partnerships, and increasing reliance on private nurseries and grandparents. (2) <strong>Legal reforms:</strong> the <em>Matrimonial Causes (NI) Order 1978</em> made divorce accessible on irretrievable breakdown (increasing lone-parent and reconstituted families), while the <em>Civil Partnership Act 2004</em>, 2013 adoption equality and 2020 same-sex marriage in NI legally recognised diverse LGBTQ+ families. (3) <strong>Secularisation and changing social attitudes:</strong> declining church stigma normalised cohabitation before or instead of marriage and lone parenthood without social ostracism. (4) <strong>Ageing population and housing/living costs:</strong> longer life expectancy produced multi-generational beanpole families and sandwich-generation carers, while high rents/deposits keep young adults living in the parental home into their late twenties ("boomerang generation").</p>`) + String.raw`
<h4>Task 2: Supporting informal carers of a relative with profound disability (AO2 + AO3)</h4>
<p>Assess how statutory and voluntary services in Northern Ireland can reduce carer strain for parents caring at home for an adult son with profound multiple learning and physical disabilities.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Integrates NI statutory entitlements, practical adaptations, respite and voluntary advocacy alongside realistic barriers.<br><strong>Model answer:</strong> Statutorily, under the <em>Carers and Direct Payments Act (NI) 2002</em>, HSC Trust adult learning disability social workers must offer parents an independent Carer's Assessment and Self-Directed Support / Direct Payments to employ trusted Personal Assistants, alongside Occupational Therapy hoist/wet-room adaptations and planned residential short-break respite beds so ageing parents rest and recover physically. Financially, DfC provides PIP (enhanced daily-living and mobility) for the son and Carer's Allowance/Carer Element for a qualifying parent. Voluntarily, Mencap NI, Cedar Foundation and Carers NI provide specialist transition advocacy, day opportunities, social clubs and peer emotional groups. However, parents frequently face stressful transition cliff-edges when special school ends at 19, alongside acute shortages of overnight specialist nursing respite beds in NI.</p>`) + String.raw`
<h4>Task 3: Bereavement and family support (AO2)</h4>
<p>A 39-year-old father in Newry dies suddenly, leaving his wife and two children aged 6 and 14. Explain how this bereavement may affect each family member and outline appropriate informal, school and voluntary support.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Differentiates adult vs 6-year-old vs 14-year-old grief responses and matches tiered support sensitively.<br><strong>Model answer:</strong> The widowed mother faces overwhelming dual-process grief (Stroebe &amp; Schut): acute shock, loneliness and yearning alongside sudden sole financial, mortgage and solo-parenting pressure. The 6-year-old may struggle to grasp the permanence of death, exhibiting "puddle grief" (brief tears followed by play), clinginess, nightmares or magical guilt, whereas the 14-year-old understands permanence fully but may mask grief behind anger, withdrawal into their bedroom, exam concentration drops or trying to "be strong" to protect their mother. Informally, grandparents and close friends provide meals, school runs and patient listening; schools alert pastoral leads/Education Authority counsellors to offer safe time-out passes and peer understanding; financially, DfC Bereavement Support Payment eases immediate bill shock; and voluntarily, <strong>Cruse Bereavement Support NI</strong> and <strong>Barnardo's Child Bereavement Service</strong> offer age-appropriate memory-box therapy and teen peer groups.</p>`)
  },

  {
    order: 22,
    title: 'Retrieval recap and bridge to Unit A2 6',
    content: String.raw`
<p>You have completed all 22 pages of Unit A2 5 (Supporting the Family). Test your active recall on the ten questions below before moving to the Double Award option units.</p>
<h4>10-point active recall check</h4>
<p>(a) Distinguish a reconstituted family from a beanpole family. (b) Contrast Functionalist (Parsons) and Feminist (Oakley) views of traditional gender roles in the family. (c) What are the five types of family diversity identified by Rapoport and Rapoport (1982)? (d) Define the "sandwich generation" and the "glass child" sibling experience. (e) Match DLA, PIP and Attendance Allowance to their exact age groups in Northern Ireland. (f) What is the purpose of Northern Ireland's 29 Family Support Hubs on the Hardiker Model? (g) Which 2021 Northern Ireland Act criminalised coercive and controlling behaviour and added a child-exposure aggravator? (h) What does Operation Encompass do after PSNI attend a domestic incident? (i) Define "parentification" in the context of the <em>Hidden Harm</em> strategy. (j) Explain Stroebe and Schut's Dual Process Model of bereavement.</p>` +
    details('Show the answers', `<p>(a) A reconstituted (blended) family brings step-parents and children from prior relationships into a new union; a beanpole family is a tall, thin multi-generational extended family with long-living grandparents and few siblings/cousins per generation. (b) Parsons argued distinct male instrumental (breadwinner) and female expressive (nurturer) roles stabilise adults ("warm bath") and socialise children; Oakley argued traditional roles trap women in unpaid domestic drudgery, a triple shift and economic dependency. (c) Organisational, cultural, social-class, life-cycle and cohort diversity. (d) Sandwich generation = middle-aged adults caring simultaneously for dependent children and frail ageing parents; glass child = healthy sibling feeling emotionally overlooked while parents manage a child's acute medical crises. (e) DLA = under 16; PIP = 16 to State Pension age; Attendance Allowance = State Pension age and over. (f) Multi-agency early-intervention coordination at Hardiker Level 2, linking families to local voluntary/statutory support before crisis reaches child protection. (g) Domestic Abuse and Civil Proceedings Act (NI) 2021. (h) PSNI notifies the school Designated Teacher before 9 a.m. the next school morning so trauma-informed pastoral support is ready immediately. (i) Role reversal where a child or teenager assumes adult caring and household responsibilities for a substance-misusing parent and younger siblings. (j) Healthy grieving oscillates dynamically between loss-oriented coping (crying, remembering) and restoration-oriented coping (adapting to practical new roles, finances and daily life).</p>`) + String.raw`
<p>Next, in <strong>Unit A2 6 (Understanding Human Behaviour)</strong>, we dive into the first of the two Double Award 2-hour external examination options: mastering all five psychological perspectives, clinical interventions, socio-economic influences and high-scoring QWC evaluation essays.</p>`
  }
];