/*
 * CCEA A2 Health & Social Care - Unit A2 5: Supporting the Family
 * Pages 1 to 8 of 15. Internally assessed portfolio unit.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 5: families, change and portfolio assessment',
    content: String.raw`
<p>Walk down a single street in Lisburn or Derry today and you will pass households that look very different from one another: a married couple raising two school-age children, a lone father juggling shift work and nursery pick-ups, a blended step-family sharing alternate weekends, two mothers raising an adopted toddler, and a sixty-two-year-old daughter caring for both her ninety-year-old mother with vascular dementia and her baby grandson. Despite all rapid social change, the family remains the primary frontline provider of physical, emotional and social care in Northern Ireland.</p>
<h4>Assessment route and CCEA Unit A2 5 structure</h4>
<p>Pause and check how Unit A2 5 fits into your qualification. Like Units A2 1, A2 2 and A2 4, <strong>Unit A2 5 (Supporting the Family)</strong> is an <strong>internally assessed portfolio</strong> marked by your teacher and moderated by CCEA (optional for Single Award; compulsory for Double Award). In your portfolio, you often combine secondary research with case-study/interview investigation across four core specification areas:</p>
<ol>
<li><strong>Changing family structures and roles:</strong> contemporary family diversity in Northern Ireland, demographic and legal drivers of change, and sociological perspectives on the family.</li>
<li><strong>How families meet the needs of vulnerable members:</strong> caring for infants/children, disabled relatives, chronically ill members or frail older adults, alongside the rewards and strains on informal carers.</li>
<li><strong>Statutory, voluntary, community and private support:</strong> evaluating how HSC Trusts, welfare benefits and charities support families and carers.</li>
<li><strong>Significant family issues:</strong> investigating how major pressures (poverty, domestic abuse, substance misuse, family breakdown, chronic illness or bereavement) affect family functioning and how agencies respond.</li>
</ol>` +
    checkpoint(
      'How is CCEA Unit A2 5 (Supporting the Family) assessed, and which specification areas must your portfolio cover?',
      [
        { label: 'A 2-hour external pre-release exam covering only hospital surgical wards', correct: false, feedback: 'Not quite. The 2-hour pre-release exam is Unit A2 3; Unit A2 5 is an internally assessed portfolio focused on family structures, vulnerable members, support services and family issues.' },
        { label: 'An internally assessed portfolio covering changing family structures, family care for vulnerable members, statutory/voluntary support services and significant family issues', correct: true, feedback: 'Exactly right! Unit A2 5 is internally assessed (optional for Single Award, compulsory for Double Award) and spans family diversity, caring for vulnerable members, multi-sector support and major family stressors.' },
        { label: 'A laboratory food-hygiene practical on bacterial temperatures', correct: false, feedback: 'Not quite. Food safety and nutrition belong to the Unit A2 7 external exam.' },
        { label: 'An optional multiple-choice test for AS students only', correct: false, feedback: 'Not quite. Unit A2 5 is an A2-level internally assessed coursework portfolio.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Contemporary family structures and sociological perspectives',
    content: String.raw`
<p>Before analysing how services support families, you must define key family types accurately and understand how sociologists interpret family change. Study the contemporary family structures and six drivers diagram below.</p>` +
    figure(
      'hsc-a25-family-structures.png',
      'Top six cards defining nuclear/cohabiting, lone-parent, reconstituted/blended, extended/beanpole, same-sex parent, and adoptive/foster/kinship families; middle panel listing six demographic and legal drivers in Northern Ireland; bottom band comparing functionalist and family-diversity perspectives.',
      'Contemporary family structures and drivers of demographic change in Northern Ireland for CCEA Unit A2 5. Diagram drawn for this course.'
    ) + `
<h4>Distinguishing family structures with precision</h4>
<ul>
<li><strong>Nuclear family:</strong> two adult partners (married, in a civil partnership or cohabiting) living with their biological or adopted dependent children without wider kin in the household.</li>
<li><strong>Lone-parent (single-parent) family:</strong> one parent living with dependent children following relationship separation, divorce, widowhood or planned solo parenthood (~25% of families with dependent children in NI, predominantly female-headed though lone fathers are rising).</li>
<li><strong>Reconstituted (blended / step) family:</strong> formed when at least one partner brings children from a previous relationship into a new marriage or cohabiting partnership, requiring sensitive negotiation of step-parent authority, contact routines and divided loyalties.</li>
<li><strong>Extended and beanpole families:</strong> <em>classic extended</em> households unite three generations or aunts/uncles horizontally under one roof or next door; <em>beanpole</em> (vertically extended) families reflect falling birth rates plus longer life expectancy, creating tall, thin multi-generational trees where grandparents play a huge informal childcare role!</li>
<li><strong>Same-sex parent, kinship, foster and adoptive families:</strong> legally recognised across Northern Ireland following the <em>Civil Partnership Act 2004</em>, adoption court rulings (2013) and marriage equality in NI (<em>Northern Ireland (Executive Formation etc) Act 2019</em>, effective 2020), alongside statutory foster/kinship placements under the <em>Children (NI) Order 1995</em>.</li>
</ul>
<h4>Sociological perspectives to weave into your analysis</h4>
<p>Quick check: do changing family structures signal "moral decline" or healthy adaptation? Sociologists disagree sharply: <strong>Functionalists</strong> (George Peter Murdock's four universal functions; Talcott Parsons' "warm bath" theory and instrumental breadwinner vs expressive homemaker roles) and the <strong>New Right</strong> (Charles Murray) idealised the traditional nuclear family as essential for social stability. By contrast, <strong>Feminist sociologists</strong> (Ann Oakley; Fran Ansley) exposed the "dark side" of traditional roles (unpaid domestic triple shift and hidden domestic violence), while <strong>Robert and Rhona Rapoport (1982)</strong> identified five healthy types of family diversity (organisational, cultural, social-class, life-cycle and cohort), concluding that <em>warmth, safety and adequate resources</em> matter far more to child well-being than household labels.</p>` +
    practice(
      '(a) Define a "beanpole family" and explain why it has become more common in Northern Ireland. (b) Contrast how Functionalists and the Rapoports view rising family diversity.',
      '<p>(a) A beanpole family is a vertically extended multi-generational family (such as great-grandparents, grandparents, parents and one child) with few horizontal siblings, cousins or aunts/uncles. It has grown in Northern Ireland because medical advances and higher living standards increased life expectancy while contraception, later marriage and rising childcare/housing costs lowered the average fertility rate. (b) Functionalists (Murdock; Parsons) argue the nuclear family with distinct gender roles is uniquely functional for primary socialisation and emotional stabilisation, viewing lone-parent or diverse structures as less stable. Conversely, Rapoport and Rapoport (1982) argue family diversity is a normal, positive global reality across culture, class and life-stage, and that policies should support families as they actually live rather than stigmatise non-nuclear households.</p>'
    )
  },

  {
    order: 3,
    title: 'How families meet the holistic needs of vulnerable members',
    content: String.raw`
<p>Every family goes through life-course transitions where at least one member is particularly vulnerable and dependent on relatives for daily care: a newborn infant, a child with severe autism or cerebral palsy, a working-age partner diagnosed with multiple sclerosis or severe depression, or an ageing parent developing frailty or Alzheimer's disease.</p>
<h4>Meeting PIES needs inside the home</h4>
<p>In your A2 5 portfolio, map explicitly how family members meet each domain of need for your chosen vulnerable group:</p>
<ul>
<li><strong>Physical needs:</strong> providing warm, safe shelter, nutritious meals adapted to weaning, allergies or dysphagia, hygiene/continence care, safe lifting and transfers, collecting prescriptions, monitoring symptoms and escorting the person to hospital clinics.</li>
<li><strong>Intellectual needs:</strong> talking, reading bedtime stories and nursery rhymes in early childhood (building neural language pathways), liaising with school SENCos on Individual Education Plans, or using reminiscence photo albums, newspapers and puzzles to sustain cognitive orientation in older adults with dementia.</li>
<li><strong>Emotional needs:</strong> offering secure attachment (Bowlby), unconditional love, empathy, reassurance during frightening hospital procedures, preserving personal dignity and cultural identity during intimate care, and advocating fiercely when professionals overlook their relative's wishes.</li>
<li><strong>Social needs:</strong> teaching primary socialisation norms and manners to young children, facilitating sibling and peer playdates, maintaining religious/community attendance, and preventing loneliness and institutionalisation for housebound adults.</li>
</ul>
<h4>The "sandwich generation" and dual pressures on unpaid family carers</h4>
<p>Pause and consider the carer's side of the coin. Over 220,000 people in Northern Ireland provide unpaid informal care, including thousands of <strong>"sandwich generation"</strong> adults (typically women aged 40 to 60) simultaneously raising teenagers/young children while caring for frail octogenarian parents! Always present a <strong>balanced two-sided analysis</strong> of caring: on the positive side, carers frequently report deep emotional fulfilment, closer kinship bonds, pride in keeping a loved one out of residential care, and new advocacy resilience; on the negative side, intensive unsupported caring causes chronic sleep deprivation, musculoskeletal back injury, career sacrifice and pension loss, marital friction, social isolation and clinical anxiety or burnout.</p>` +
    checkpoint(
      'Who is meant by the demographic term "the sandwich generation" in Unit A2 5?',
      [
        { label: 'School pupils who receive Free School Meals at lunchtime', correct: false, feedback: 'Not quite. Free School Meals are an anti-poverty measure; the sandwich generation describes middle-aged adults squeezed between two generations of care.' },
        { label: 'Middle-aged adults simultaneously supporting their own dependent or young-adult children while providing unpaid care for ageing, frail parents', correct: true, feedback: 'Exactly right! Delayed childbirth combined with longer parental life expectancy places growing numbers of 40-to-60-year-olds in dual multigenerational caring roles.' },
        { label: 'Private domiciliary workers employed on zero-hours mealtime rotas', correct: false, feedback: 'Not quite. Those are paid private-sector care workers rather than multigenerational unpaid family carers.' },
        { label: 'Teenagers born between 1995 and 2000', correct: false, feedback: 'Not quite. The sandwich generation refers to multigenerational caring responsibilities rather than a birth year cohort.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Statutory HSC services and state financial support for families',
    content: String.raw`
<p>When family capacity is stretched by disability, illness, infancy or poverty, Northern Ireland's statutory sector steps in through two complementary arms: <strong>practical/clinical HSC Trust services</strong> and <strong>Department for Communities (DfC) social security benefits</strong>. Study the three-sector overview below.</p>` +
    figure(
      'hsc-a25-vulnerable-support-tiers.png',
      'Three-column diagram detailing statutory HSC Trust services and DfC benefits in column 1, voluntary and community charities in column 2, and informal/private provision in column 3, above a band linking PIES family care to external intervention.',
      'Multi-sector support for families and vulnerable members in Northern Ireland. Notice how clinical services, welfare entitlements and voluntary peer hubs complement unpaid family care. Diagram drawn for this course.'
    ) + `
<h4>Key statutory family and early-years services in Northern Ireland</h4>
<ul>
<li><strong>Healthy Child, Healthy Future (Universal Health Visiting &amp; School Nursing):</strong> midwives and <strong>Health Visitors</strong> visit every family with a child aged 0 to 5 at home, monitoring growth centiles, postnatal maternal mood (Edinburgh Postnatal Depression Scale), immunisations, weaning, home safety and speech milestones.</li>
<li><strong>Sure Start (Department of Education / HSC):</strong> targeted free multidisciplinary support in the top 25% most disadvantaged wards of Northern Ireland for parents-to-be and children aged 0 to 4, offering stay-and-play, Developmental Programme for 2-to-3-Year-Olds, speech therapy, antenatal/breastfeeding groups and parenting courses without stigma.</li>
<li><strong>Family Support Hubs &amp; Gateway Social Work Teams:</strong> 29 local multi-agency <strong>Family Support Hubs</strong> across NI coordinate early preventative Tier 2 help before crisis hits, while HSC Trust <strong>Gateway and Family Intervention Teams</strong> conduct <strong>UNOCINI</strong> assessments under the <em>Children (NI) Order 1995</em> (Article 18 Family Support for disabled/in-need children; Article 66 Child Protection).</li>
<li><strong>Adult domiciliary, day care, OT adaptations &amp; respite:</strong> reablement teams, Occupational Therapy Disabled Facilities Grants (stairlifts, level-access showers via NIHE), adult day centres, short-break residential respite beds and statutory <strong>Carer's Assessments + Direct Payments</strong> (<em>Carers and Direct Payments Act (NI) 2002</em>).</li>
</ul>
<h4>Essential financial benefits (Department for Communities NI)</h4>
<p>Memorise exact age brackets so you never muddle disability benefits: <strong>Child Benefit</strong> and means-tested <strong>Universal Credit</strong> (including childcare and disabled-child elements) support low-income families; <strong>Disability Living Allowance (DLA)</strong> covers children <em>under 16</em>; <strong>Personal Independence Payment (PIP)</strong> (daily-living and mobility components, non-means-tested) covers ages <em>16 to State Pension age</em>; <strong>Attendance Allowance</strong> covers adults who develop care needs <em>after State Pension age</em>; and <strong>Carer's Allowance</strong> pays a weekly benefit to unpaid carers providing $\ge 35\text{ hours/week}$ of care to someone receiving middle/higher DLA, PIP daily-living or Attendance Allowance (provided the carer's net earnings stay below the weekly threshold).</p>` +
    callout('misconception', 'DLA versus PIP versus Attendance Allowance:', 'never write that an 80-year-old newly diagnosed with dementia applies for DLA, or that an 8-year-old autistic child claims Attendance Allowance! Under 16 = DLA; 16 to pension age = PIP; State Pension age+ = Attendance Allowance.') +
    checkpoint(
      'A 78-year-old widower in Enniskillen develops severe Parkinson disease and now needs daily help washing, dressing and staying safe at night. His retired daughter cares for him 40 hours a week. Which benefit pair matches their exact situation?',
      [
        { label: 'Disability Living Allowance (for the father) and Free School Meals (for the daughter)', correct: false, feedback: 'Not quite. DLA is for children under 16 in Northern Ireland; new claims after State Pension age use Attendance Allowance.' },
        { label: 'Attendance Allowance (for the 78-year-old father) plus a statutory Carer Assessment / Carer Allowance check (for the daughter, noting overlapping state-pension rules)', correct: true, feedback: 'Exactly right! Adults over State Pension age with personal care or night-supervision needs claim non-means-tested Attendance Allowance, unlocking carer entitlements and underlying carer premium/credit checks.' },
        { label: 'Statutory Maternity Pay and Sure Start 2-year programme', correct: false, feedback: 'Not quite. Those apply to pregnancy and children aged 0 to 4.' },
        { label: 'Student Maintenance Loan only', correct: false, feedback: 'Not quite. Attendance Allowance and Carer support are the statutory DfC entitlements for older-adult disability care.' }
      ]
    )
  },

  {
    order: 5,
    title: 'Voluntary, community and private support for families',
    content: String.raw`
<p>Why do many stressed parents or overwhelmed carers pick up the phone to a voluntary charity weeks before they ever feel comfortable speaking to a statutory social worker? Because families facing hardship sometimes fear that admitting struggle to "the Trust" will see them judged as unfit parents. Voluntary and community organisations bridge that trust gap.</p>
<h4>High-yield Northern Ireland voluntary family organisations</h4>
<ul>
<li><strong>Parenting &amp; early childhood:</strong> <strong>Parenting NI</strong> (free regional support line, 1-to-1 coaching and evidence-based parenting courses for separated, adoptive or struggling parents); <strong>Home-Start NI</strong> (trained, vetted parent-volunteers visiting families with under-5s at home for 2 to 3 hours a week to offer practical friendship and prevent isolation); <strong>Barnardo's NI</strong> &amp; <strong>Action for Children NI</strong> (Family Resource Centres, Young Carers services, disability short breaks); <strong>NSPCC NI</strong> (Childline 0800 1111 &amp; therapeutic trauma recovery).</li>
<li><strong>Disability, neurodiversity &amp; older kin:</strong> <strong>Autism NI</strong> (helpline, early-intervention parent training), <strong>Mencap NI</strong> (Segal House early-years learning disability nursery &amp; family advisers), <strong>Cedar Foundation</strong>, <strong>Age NI</strong> (Advice Line, Check-in-and-Chat befriending, day support), <strong>Alzheimer's Society NI</strong> and <strong>Carers NI</strong> (welfare rights and peer groups).</li>
<li><strong>Acute family crisis, abuse, poverty &amp; bereavement:</strong> <strong>Women's Aid NI</strong> &amp; <strong>Men's Advisory Project (MAP NI)</strong> (domestic abuse refuges, safety planning &amp; 24-hour Domestic and Sexual Abuse Helpline 0808 802 1414); <strong>Relate NI</strong> &amp; <strong>Family Mediation NI</strong> (relationship counselling and post-separation parenting plans); <strong>Trussell Trust / St Vincent de Paul (SVP) / Christians Against Poverty (CAP)</strong> (emergency food parcels, fuel vouchers, regulated debt restructuring); and <strong>Cruse Bereavement Support NI</strong> / <strong>Child Bereavement UK</strong> / <strong>NI Hospice</strong>.</li>
</ul>
<h4>Role and limits of private-sector family services</h4>
<p>Alongside charities, families rely heavily on <strong>private registered childminders, private day nurseries and after-school clubs</strong> (enabling dual-earner and lone parents to work, partially offset by Tax-Free Childcare, Universal Credit childcare support or the Northern Ireland Childcare Subsidy Scheme) and <strong>private domiciliary/nursing care</strong>. Evaluate fairly: private childcare offers extended working-day hours (7:30 a.m. to 6:00 p.m.) that term-time preschools cannot match, yet high monthly fees remain a major financial strain on working Northern Ireland families.</p>` +
    practice(
      'Evaluate two strengths and two limitations of voluntary organisations such as Home-Start NI and Parenting NI in supporting families experiencing postnatal isolation or parenting stress.',
      '<p><strong>Strengths:</strong> First, voluntary services are perceived as non-stigmatising and independent of statutory child-protection authority, encouraging anxious parents to seek early preventative help honestly. Second, peer volunteers (such as Home-Start parents who have raised children themselves) offer flexible, unhurried emotional empathy and practical modelling inside the family home without rigid clinical time limits. <strong>Limitations:</strong> First, insecure short-term grant funding and reliance on volunteer recruitment mean some rural Northern Ireland areas face waiting lists or lack a local branch ("postcode lottery"). Second, voluntary workers lack statutory powers or prescribing authority, so families with severe clinical postnatal psychosis or acute child-protection risks must still be referred immediately to statutory HSC teams.</p>'
    )
  },

  {
    order: 6,
    title: 'Significant family issues 1: poverty, debt, unemployment and poor housing',
    content: String.raw`
<p>In the final major section of Unit A2 5, you examine how significant socio-economic and interpersonal issues affect family stability and vulnerable members. Let us examine all four major issue clusters across Pages 6, 7 and 8, guided by the pathway diagram below.</p>` +
    figure(
      'hsc-a25-family-issues-impact.png',
      'Four-panel analysis of significant family issues in Northern Ireland: poverty/debt/housing, domestic abuse under the 2021 NI Act, parental substance/alcohol misuse and Hidden Harm, and family breakdown/chronic illness/bereavement, showing impact pathways and multi-agency responses.',
      'Pathways of impact and multi-agency responses to significant family issues in CCEA Unit A2 5. Notice how protective resilience factors buffer vulnerable family members. Diagram drawn for this course.'
    ) + `
<h4>How child and family poverty affects PIES development and relationships</h4>
<p>Roughly one in five children in Northern Ireland lives in relative poverty (after housing costs), including many households with at least one adult in low-paid or insecure work ("in-work poverty"). Trace the causal chain clearly rather than making sweeping claims:</p>
<ul>
<li><strong>Physical health &amp; housing impacts:</strong> tight budgets force "heat or eat" compromises; reliance on cheap, energy-dense processed foods raises obesity alongside micronutrient deficiency (iron anaemia); cold, damp overcrowded housing fuels mould spores, triggering childhood asthma exacerbations and frequent winter respiratory infections.</li>
<li><strong>Intellectual &amp; educational impacts:</strong> lack of quiet heated desk space, broadband/laptops, educational books or paid tutors widens the attainment gap from age 3 upward, compounded by fatigue from hunger or broken sleep.</li>
<li><strong>Emotional &amp; relational strain (the Family Stress Model, Conger et al.):</strong> relentless anxiety over rent arrears, electricity meters and school uniform bills elevates parental cortisol and irritability, fuelling couple arguments and depleting parental emotional energy even in deeply loving parents, while teenagers feel acute shame or bullying stigma when excluded from school trips or branded clothes.</li>
</ul>
<p><strong>Multi-agency mitigation in NI:</strong> DfC <em>Make the Call</em> unclaimed-benefit service, Education Authority <strong>Free School Meals and School Uniform Allowance</strong>, Discretionary Support crisis grants, NI Housing Executive repairs/homelessness duty, Sure Start, school breakfast clubs, SVP/foodbanks and regulated CAP/Advice NI debt advocacy.</p>` +
    checkpoint(
      'According to Conger Family Stress Model, what is the primary psychological pathway through which severe household debt and poverty can strain parenting and child emotional security?',
      [
        { label: 'Low-income parents care less about their children wellbeing than affluent parents', correct: false, feedback: 'Not quite. Research consistently refutes that stereotype; the vast majority of low-income parents sacrifice their own food and warmth to protect their children.' },
        { label: 'Chronic financial pressure and bill anxiety heighten parental distress, exhaustion and couple conflict, which can deplete emotional bandwidth unless cushioned by social and financial support', correct: true, feedback: 'Exactly right! Economic pressure creates chronic physiological and emotional overload on caregivers, showing why practical income maximisation (Make the Call, Sure Start, Free School Meals) directly strengthens family relationships.' },
        { label: 'Poverty only affects retired single adults and never affects dual-earner families', correct: false, feedback: 'Not quite. In-work poverty now accounts for a majority of children in low-income UK/NI households due to low wages, childcare fees and housing costs.' },
        { label: 'Children under 12 never notice damp housing or parental worry', correct: false, feedback: 'Not quite. Even young children absorb household tension emotionally and suffer higher respiratory illness in cold, damp housing.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Significant family issues 2: domestic abuse and parental substance misuse',
    content: String.raw`
<p>Two of the highest-risk safeguarding pressures encountered by Northern Ireland social workers, health visitors and teachers are <strong>domestic abuse</strong> and <strong>parental alcohol or drug misuse</strong>.</p>
<h4>1. Domestic abuse and Northern Ireland's 2021 landmark law</h4>
<p>Domestic abuse is far wider than physical assault: it encompasses physical, sexual, emotional/psychological, digital/stalking and <strong>economic/financial abuse</strong> (controlling bank cards, sabotaging employment). Crucially, cite the <strong>Domestic Abuse and Civil Proceedings Act (NI) 2021</strong>, which made <strong>coercive and controlling behaviour</strong> (isolating a partner from family, monitoring phones, humiliation, threats) a specific criminal offence in Northern Ireland carrying up to 14 years' imprisonment, and introduced statutory aggravation where a child under 18 sees, hears or is present during abuse!</p>
<ul>
<li><strong>Impact on adult victim &amp; children:</strong> victims suffer physical injuries, PTSD, shattered self-worth, financial entrapment and isolation; children exposed to domestic abuse (even when never physically struck themselves!) experience chronic fear/hypervigilance, attachment insecurity, bedwetting/regression in toddlers, poor school concentration, anxiety/depression, or modelling aggression (Bandura SLT).</li>
<li><strong>Coordinated NI response:</strong> PSNI Public Protection Units, <strong>Operation Encompass</strong> (PSNI alerting a child's school Safeguarding Lead before 9 a.m. the morning after a domestic incident so teachers provide trauma-informed care!), <strong>MARAC</strong> (Multi-Agency Risk Assessment Conferences protecting high-risk victims), court <strong>Non-Molestation and Occupation Orders</strong> (<em>Family Homes and Domestic Violence (NI) Order 1998</em>), Trust Gateway social work, and <strong>Women's Aid NI / Men's Advisory Project</strong> refuges and safety planning.</li>
</ul>
<h4>2. Parental substance and alcohol misuse ("Hidden Harm")</h4>
<p>Under the PHA/HSCB <strong><em>Hidden Harm</em></strong> action plan, thousands of children in Northern Ireland live with a parent dependent on alcohol, prescription drugs or illicit substances. Chaotic sleep/meal routines, money diverted to substances, emotional unpredictability, unsafe medicine/paraphernalia storage and <strong>parentification</strong> (where an 11-year-old becomes a hidden young carer washing, feeding and shielding younger siblings while keeping the family "secret" for fear of foster care) create acute PIES and safeguarding risks. Support combines Trust <strong>Community Addiction Teams</strong>, <strong>Steps to Cope</strong> / Barnardo's Young Carers support, kinship family networks and UNOCINI safety plans.</p>` +
    practice(
      '(a) Explain the legal significance of the Domestic Abuse and Civil Proceedings Act (NI) 2021 for families in Northern Ireland. (b) Describe how Operation Encompass supports children the morning after a police-attended domestic incident.',
      '<p>(a) Prior to 2021, prosecution largely relied on proving isolated physical incidents, leaving systematic non-physical psychological and financial domination unpunished. The 2021 Act criminalised ongoing <strong>coercive and controlling behaviour</strong> against partners or family members and explicitly recognised children seeing, hearing or living with abuse as victims via a statutory child-aggravator sentencing uplift. (b) Under <strong>Operation Encompass</strong>, PSNI notifies the trained Designated Teacher for Child Protection at the child school before the start of the next school day following any domestic incident; without interrogating the child, staff offer quiet emotional reassurance, uniform/breakfast flexibility and pastoral nurture instead of sanctioning tiredness or missing homework.</p>'
    )
  },

  {
    order: 8,
    title: 'Significant family issues 3: family breakdown, chronic illness and bereavement',
    content: String.raw`
<p>Rounding out Section 4 of Unit A2 5, let us examine how relationship breakdown, serious family diagnosis and bereavement reshape family roles, and why outcomes vary widely depending on how transitions are handled.</p>
<h4>1. Relationship breakdown, separation and divorce</h4>
<p>When parents separate or divorce, short-term disruption is common: acute distress, drop in household income, moving house or school, reduced daily contact with one parent, and adjusting later to step-parents in a reconstituted family. However, psychological research (such as Hetherington; Amato) shows a vital nuance for Band 4 writing: <strong>ongoing hostile inter-parental conflict</strong> harms children far more than separation itself! Children freed from a high-conflict household where parents communicate respectfully via <strong>Family Mediation NI</strong> and maintain warm co-parenting routines adjust very well over 18 to 24 months, whereas children used as messengers or loyalty pawns between warring parents face lasting anxiety.</p>
<h4>2. Diagnosis of disability, chronic illness or dementia inside the family</h4>
<p>When a baby is diagnosed with profound complex disability or a working spouse suffers a severe stroke or early-onset cancer, families often experience <strong>anticipatory grief</strong> (mourning the imagined future), role reversal (teenager or partner becoming personal carer), sibling "glass child" feelings (healthy siblings feeling overlooked while parents attend endless hospital appointments) and home/income adaptation, cushioned by specialist nurses, Macmillan/Marie Curie, Mencap NI and statutory short-break respite.</p>
<h4>3. Family bereavement across the life course</h4>
<p>Loss of a parent, child or lifelong partner triggers complex grief reactions (Kübler-Ross stages: denial, anger, bargaining, depression, acceptance; Worden's tasks of mourning; Stroebe and Schut's <strong>Dual Process Model</strong> oscillating between <em>loss-oriented</em> crying/yearning and <em>restoration-oriented</em> learning to cook, manage bills or return to school). Children grieve in "puddles" (splashing into deep sadness and jumping straight out to play football ten minutes later!). Sensitive support from extended family, school counsellors, <strong>Cruse Bereavement Support NI</strong> and <strong>Barnardo's Child Bereavement Service</strong> prevents complicated grief.</p>` +
    checkpoint(
      'What does longitudinal family research identify as the strongest predictor of poor emotional outcomes for children following parental separation or divorce?',
      [
        { label: 'Living in a lone-parent household automatically harms every child regardless of warmth', correct: false, feedback: 'Not quite. Most children in warm, supported lone-parent households thrive academically and emotionally.' },
        { label: 'Persistent, hostile inter-parental conflict and placing the child in the middle of parental disputes, alongside sharp drops in financial stability', correct: true, feedback: 'Exactly right! High ongoing conflict and economic hardship drive distress far more than household structure itself, which is why Family Mediation NI focuses on cooperative, child-centred co-parenting.' },
        { label: 'Attending a grandparent house after school twice a week', correct: false, feedback: 'Not quite. Consistent grandparent contact acts as a major protective buffer for children during parental separation!' },
        { label: 'Using a written co-parenting calendar', correct: false, feedback: 'Not quite. Predictable, calm routines protect children emotional security.' }
      ]
    )
  }
];