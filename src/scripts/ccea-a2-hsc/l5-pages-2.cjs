/*
 * CCEA A2 Health & Social Care - Unit A2 5: Supporting the Family
 * Pages 9 to 15 of 15. Safeguarding legislation, cultural competence, resilience,
 * NI family case study, annotated Band 4 portfolio extract, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 9,
    title: 'Safeguarding legislation and balancing family autonomy with protection',
    content: String.raw`
<p>Across every section of Unit A2 5 runs a delicate ethical and legal balance: respecting a family's right to privacy and self-determination (<em>Human Rights Act 1998</em> Article 8: right to respect for private and family life) while intervening decisively whenever a child or adult at risk faces significant harm.</p>
<h4>Core Northern Ireland family and safeguarding statutes</h4>
<ul>
<li><strong>Children (NI) Order 1995:</strong> the cornerstone of Northern Ireland child and family law. Memorise five key principles: (1) <strong>Paramountcy</strong> (the child's welfare is the court's paramount consideration); (2) <strong>Parental Responsibility</strong> (rights and duties parents hold, retained after divorce); (3) <strong>Partnership with parents &amp; Prevention</strong> (Article 18 requires HSC Trusts to provide family support, daycare and short breaks to keep "children in need", including disabled children, safely within their own family wherever possible!); (4) <strong>No Order principle</strong> (courts only make an order if doing so is better for the child than making no order); and (5) <strong>Child Protection duties</strong> (Article 66 duty to investigate suspected significant harm, Emergency Protection Orders and Care/Supervision Orders as a last resort).</li>
<li><strong>Co-operating to Safeguard Children and Young People in Northern Ireland (DoH, 2017) &amp; SBNI:</strong> sets multi-agency safeguarding policy overseen by the <strong>Safeguarding Board for Northern Ireland (SBNI)</strong> using the tiered <em>Hardiker Model</em> (Level 1 universal $\rightarrow$ Level 2 early Family Support Hub help $\rightarrow$ Level 3 intensive family intervention $\rightarrow$ Level 4 child protection / looked-after care).</li>
<li><strong>Adult Safeguarding: Prevention and Protection in Partnership (2015) &amp; Mental Capacity Act (NI) 2016:</strong> protects adults at risk of physical, emotional, sexual, institutional or <strong>financial abuse</strong> (for example a relative misusing an older parent's pension card) via HSC Trust Adult Protection Gateways.</li>
</ul>` +
    practice(
      'Explain how the Hardiker Model (Levels 1 to 4) and Article 18 of the Children (NI) Order 1995 guide Northern Ireland practitioners to support struggling families early rather than removing children.',
      '<p>Both frameworks prioritise early, preventative partnership with parents. At Hardiker Level 1, universal Health Visitors and schools support all families; at Level 2, local Family Support Hubs connect mildly struggling families to voluntary groups like Sure Start, Parenting NI or Home-Start before problems escalate. Under Article 18 of the <em>Children (NI) Order 1995</em> (Level 3), HSC Trusts have a legal duty to safeguard and promote the welfare of "children in need" (including children with disabilities) by providing practical help, daycare or respite so children thrive safely within their birth or kinship family, reserving Level 4 Care Orders strictly for cases where significant harm cannot otherwise be prevented.</p>'
    )
  },

  {
    order: 10,
    title: 'Cultural diversity, anti-discriminatory practice and newcomer families in NI',
    content: String.raw`
<p>Northern Ireland's family landscape has grown markedly more diverse over the past two decades: alongside historic Protestant, Catholic and Irish Traveller communities live growing Polish, Lithuanian, Romanian, Filipino, Indian, Syrian, Ukrainian, Arabic-speaking and East Timorese families, as well as LGBTQ+ parents and multi-faith households. High-band A2 5 portfolios show how services adapt with genuine <strong>cultural competence</strong> under <strong>Section 75 of the Northern Ireland Act 1998</strong> and the <strong>Race Relations (NI) Order 1997</strong>.</p>
<h4>Challenges faced by ethnic-minority, refugee and newcomer families</h4>
<ul>
<li><strong>Language and system unfamiliarity:</strong> parents new to Northern Ireland may not know how GP registration, Health Visiting, Sure Start or Free School Meals operate, and written English letters go unread without the <strong>HSC Interpreting Service</strong> and translated resources.</li>
<li><strong>Loss of extended kinship networks:</strong> migrating away from grandparents and aunts removes informal childcare and postnatal support, intensifying maternal isolation if shift work clashes with nursery hours.</li>
<li><strong>Racism, hate incidents, trauma and insecure immigration status:</strong> asylum-seeking and refugee families may carry war/displacement trauma alongside "No Recourse to Public Funds" financial restrictions, supported in NI by voluntary bridges such as <strong>Bryson Intercultural</strong>, the <strong>Northern Ireland Council for Racial Equality / Migrant Centre NI</strong>, <strong>Barnardo's Refugee Support</strong> and the Education Authority <strong>Intercultural Education Service (IES)</strong>.</li>
<li><strong>Culturally responsive care:</strong> respecting halal/kosher/vegetarian hospital and nursery menus, religious holy days, modesty preferences in maternity care, and avoiding stereotypical assumptions while upholding universal NI safeguarding law equally for every child.</li>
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
    order: 11,
    title: 'Evaluating family support: integration, gaps and protective resilience',
    content: String.raw`
<p>When writing evaluative conclusions in Unit A2 5, avoid presenting statutory or voluntary services as magic wands. Weigh both what works brilliantly in Northern Ireland and where families still fall through cracks:</p>
<h4>Systemic barriers and service gaps in Northern Ireland</h4>
<ul>
<li><strong>Assessment and therapy waiting lists:</strong> families awaiting statutory paediatric autism/ADHD assessments, Speech and Language Therapy or CAMHS in NI often wait over a year, leaving parents feeling stranded during crucial early developmental windows (increasing reliance on Autism NI or private assessments that low-income families cannot afford).</li>
<li><strong>Eligibility cliff-edges and stigma:</strong> Sure Start achieves outstanding outcomes for 0-to-4s inside designated disadvantaged wards, yet a struggling low-income family living two streets <em>outside</em> the postcode boundary cannot access it! Similarly, fear of social-work stigma still deters some families in crisis from contacting Gateway teams early.</li>
<li><strong>Carer's Allowance traps and respite shortages:</strong> strict weekly earnings limits on Carer's Allowance penalise carers who try to work an extra shift when minimum wage rises, while shortages of specialist overnight respite beds leave parents of profoundly disabled teenagers exhausted during school summer holidays.</li>
</ul>
<h4>Protective factors that build family resilience (Rutter; Walsh)</h4>
<p>Why do many families weather poverty, illness or bereavement remarkably well? <strong>Family resilience</strong> is strengthened by: (1) at least one warm, attuned, predictable adult caregiver; (2) open emotional communication and shared routines; (3) supportive extended kin, neighbours or faith/school communities; and (4) early, non-judgemental multi-agency "wraparound" help (such as a Family Support Hub) that empowers parents rather than doing things <em>to</em> them.</p>` +
    practice(
      'Explain why Sure Start is widely praised as an early-intervention family model in Northern Ireland, yet still faces an equity limitation.',
      '<p>Sure Start is praised because it delivers holistic, non-stigmatising multidisciplinary support (health visitors, speech therapists, midwives, early-years playworkers and peer parent groups) under one local community roof during the critical first 1,001 days (conception to age 4), boosting child language, parent confidence and attachment before school entry. However, because Sure Start is geographically targeted at the top 25% most deprived wards, low-income or isolated families living in rural areas or pockets of poverty just outside a designated ward boundary are excluded ("postcode boundary cliff-edge").</p>'
    )
  },

  {
    order: 12,
    title: 'Applied Northern Ireland case study: the Gallagher-Kowalski blended family',
    content: String.raw`
<p>Read the rich multi-layered Northern Ireland family scenario below and practise linking family structure, vulnerable members' PIES needs, carer strain and multi-agency support.</p>` +
    callout('case', 'Family case brief: Sinead, Tomasz, Leo and Grandad Pat (original scenario).', 'Sinead (aged 37, part-time retail assistant in Antrim) recently married Tomasz (aged 40, warehouse shift worker originally from Gdansk), forming a reconstituted household with Sinead son Leo (aged 7, diagnosed with autism and sensory processing difficulties) and Tomasz daughter Maja (aged 12, who visits alternate weekends). Six months ago, Sinead widowed father Pat (aged 79) moved into their downstairs dining room after a mild stroke left him with left-sided weakness and low mood. Household energy and food bills have climbed sharply, Leo becomes overwhelmed when Maja visits and routines change, and Sinead broke down in tears at her GP surgery saying she feels pulled in four directions at once.') + `
<p>Pause and map out Sinead's family system before reading the model analysis:</p>
<ol>
<li><strong>Family structure &amp; roles:</strong> this is simultaneously a <strong>reconstituted (blended)</strong> and <strong>three-generation vertically extended</strong> household, placing Sinead squarely in the <strong>sandwich generation</strong> juggling paid work, step-family boundary negotiation, neurodivergent parenting and post-stroke elder care.</li>
<li><strong>Meeting two vulnerable members' PIES needs:</strong> for 7-year-old Leo, visual timetables, sensory quiet space, school SENCo/Classroom Assistant consistency and <strong>Autism NI</strong> parent strategies protect emotional regulation when Maja visits; for 79-year-old Pat, Northern HSC Trust <strong>Occupational Therapy</strong> (grab rails, commode/shower adaptation), <strong>Community Stroke Physiotherapy</strong>, <strong>NICHS</strong> post-stroke peer group (lifting his post-stroke low mood and isolation!) and Polish/English family inclusion maintain dignity.</li>
<li><strong>Financial &amp; carer relief:</strong> DfC <em>Make the Call</em> check for <strong>DLA</strong> (for under-16 Leo), <strong>Attendance Allowance</strong> (for 79-year-old Pat), Universal Credit disabled-child element, plus a statutory <strong>Carer's Assessment</strong> and short-break respite under the <em>Carers and Direct Payments Act (NI) 2002</em> via the Antrim <strong>Family Support Hub</strong> so Sinead and Tomasz protect their marriage and mental health.</li>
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
    order: 13,
    title: 'Annotated top-band portfolio extract: family issues and multi-sector evaluation',
    content: String.raw`
<p>Study the model Band 4 portfolio extract below demonstrating critical sociological and multi-agency analysis for Unit A2 5.</p>` +
    callout('task', 'Portfolio writing focus (Unit A2 5 Band 4):', 'Analyse how domestic abuse impacts family functioning and vulnerable children, and evaluate statutory and voluntary responses in Northern Ireland.') + `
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
    order: 14,
    title: 'Unit A2 5 practice questions with model guidance',
    content: String.raw`
<p>Draft thorough responses to all three Unit A2 5 tasks below before expanding the model answers.</p>
<h4>Task 1: Demographic drivers of family change (AO1 + AO2)</h4>
<p>Explain four socio-economic, legal or demographic factors that have changed family structures and roles in Northern Ireland since the 1970s.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Four distinct factors explained clearly with explicit causal links to family structure and gender/caring roles in NI.<br><strong>Model answer:</strong> (1) <strong>Women's educational and employment participation:</strong> equal-pay/sex-discrimination laws and expanded higher education enabled financial independence, delaying marriage and first childbirth into the early thirties, shrinking average family size, shifting households from Parsons' male-breadwinner norm to dual-earner partnerships, and increasing reliance on private nurseries and grandparents. (2) <strong>Legal reforms:</strong> the <em>Matrimonial Causes (NI) Order 1978</em> made divorce accessible on irretrievable breakdown (increasing lone-parent and reconstituted families), while the <em>Civil Partnership Act 2004</em>, 2013 adoption equality and 2020 same-sex marriage in NI legally recognised diverse LGBTQ+ families. (3) <strong>Secularisation and changing social attitudes:</strong> declining church stigma normalised cohabitation before or instead of marriage and lone parenthood without social ostracism. (4) <strong>Ageing population and housing/living costs:</strong> longer life expectancy produced multi-generational beanpole families and sandwich-generation carers, while high rents/deposits keep young adults living in the parental home into their late twenties ("boomerang generation").</p>`) + `
<h4>Task 2: Supporting informal carers of a relative with profound disability (AO2 + AO3)</h4>
<p>Assess how statutory and voluntary services in Northern Ireland can reduce carer strain for parents caring at home for an adult son with profound multiple learning and physical disabilities.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Integrates NI statutory entitlements, practical adaptations, respite and voluntary advocacy alongside realistic barriers.<br><strong>Model answer:</strong> Statutorily, under the <em>Carers and Direct Payments Act (NI) 2002</em>, HSC Trust adult learning disability social workers must offer parents an independent Carer's Assessment and Self-Directed Support / Direct Payments to employ trusted Personal Assistants, alongside Occupational Therapy hoist/wet-room adaptations and planned residential short-break respite beds so ageing parents rest and recover physically. Financially, DfC provides PIP (enhanced daily-living and mobility) for the son and Carer's Allowance/Carer Element for a qualifying parent. Voluntarily, Mencap NI, Cedar Foundation and Carers NI provide specialist transition advocacy, day opportunities, social clubs and peer emotional groups. However, parents frequently face stressful transition cliff-edges when special school ends at 19, alongside acute shortages of overnight specialist nursing respite beds in NI.</p>`) + `
<h4>Task 3: Bereavement and family support (AO2)</h4>
<p>A 39-year-old father in Newry dies suddenly, leaving his wife and two children aged 6 and 14. Explain how this bereavement may affect each family member and outline appropriate informal, school and voluntary support.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Differentiates adult vs 6-year-old vs 14-year-old grief responses and matches tiered support sensitively.<br><strong>Model answer:</strong> The widowed mother faces overwhelming dual-process grief (Stroebe &amp; Schut): acute shock, loneliness and yearning alongside sudden sole financial, mortgage and solo-parenting pressure. The 6-year-old may struggle to grasp the permanence of death, exhibiting "puddle grief" (brief tears followed by play), clinginess, nightmares or magical guilt, whereas the 14-year-old understands permanence fully but may mask grief behind anger, withdrawal into their bedroom, exam concentration drops or trying to "be strong" to protect their mother. Informally, grandparents and close friends provide meals, school runs and patient listening; schools alert pastoral leads/Education Authority counsellors to offer safe time-out passes and peer understanding; financially, DfC Bereavement Support Payment eases immediate bill shock; and voluntarily, <strong>Cruse Bereavement Support NI</strong> and <strong>Barnardo's Child Bereavement Service</strong> offer age-appropriate memory-box therapy and teen peer groups.</p>`)
  },

  {
    order: 15,
    title: 'Retrieval recap and bridge to Unit A2 6',
    content: String.raw`
<p>You have completed all four specification pillars of Unit A2 5 (Supporting the Family). Test your active recall on the ten questions below before moving to the Double Award option units.</p>
<h4>10-point active recall check</h4>
<p>(a) Distinguish a reconstituted family from a beanpole family. (b) Contrast Functionalist (Parsons) and Feminist (Oakley) views of traditional gender roles in the family. (c) What are the five types of family diversity identified by Rapoport and Rapoport (1982)? (d) Define the "sandwich generation". (e) Match DLA, PIP and Attendance Allowance to their exact age groups in Northern Ireland. (f) What is the purpose of Northern Ireland's 29 Family Support Hubs on the Hardiker Model? (g) Which 2021 Northern Ireland Act criminalised coercive and controlling behaviour and added a child-exposure aggravator? (h) What does Operation Encompass do after PSNI attend a domestic incident? (i) Define "parentification" in the context of the <em>Hidden Harm</em> strategy. (j) Explain Stroebe and Schut's Dual Process Model of bereavement.</p>` +
    details('Show the answers', `<p>(a) A reconstituted (blended) family brings step-parents and children from prior relationships into a new union; a beanpole family is a tall, thin multi-generational extended family with long-living grandparents and few siblings/cousins per generation. (b) Parsons argued distinct male instrumental (breadwinner) and female expressive (nurturer) roles stabilise adults ("warm bath") and socialise children; Oakley argued traditional roles trap women in unpaid domestic drudgery, economic dependency and hidden abuse. (c) Organisational, cultural, social-class, life-cycle and cohort diversity. (d) Middle-aged adults caring simultaneously for dependent children and frail ageing parents. (e) DLA = under 16; PIP = 16 to State Pension age; Attendance Allowance = State Pension age and over. (f) Multi-agency early-intervention coordination at Hardiker Level 2, linking families to local voluntary/statutory support before crisis reaches child protection. (g) Domestic Abuse and Civil Proceedings Act (NI) 2021. (h) PSNI notifies the school Designated Teacher before 9 a.m. the next school morning so trauma-informed pastoral support is ready immediately. (i) Role reversal where a child or teenager assumes adult caring and household responsibilities for a substance-misusing parent and younger siblings. (j) Healthy grieving oscillates dynamically between loss-oriented coping (crying, remembering) and restoration-oriented coping (adapting to practical new roles, finances and daily life).</p>`) + `
<p>Next, in <strong>Lesson 6 (Unit A2 6: Understanding Human Behaviour)</strong>, we dive into the first of the two Double Award 2-hour external examination options: mastering all five psychological perspectives, clinical interventions, socio-economic influences and high-scoring QWC evaluation essays.</p>`
  }
];