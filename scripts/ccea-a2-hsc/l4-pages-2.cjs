/*
 * CCEA A2 Health & Social Care — Unit A2 4: Public Health and Health Promotion
 * Pages 9 to 15 of 15. PHA & NI statutory/voluntary bodies, Making Life Better, campaign analysis,
 * case study, model portfolio extract, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 9,
    title: 'Analysing major Northern Ireland health promotion campaigns',
    content: `
<p>In Section 2 of Unit A2 4, you critically evaluate real regional or national health promotion campaigns, examining their aims, target audiences, theoretical approaches, media channels, multi-agency partnerships and effectiveness. Let us build two ready-to-use Northern Ireland campaign evaluations.</p>
<h4>Campaign 1: PHA "Stop Smoking NI" &amp; Tobacco/Vaping Control</h4>
<ul>
<li><strong>Target groups:</strong> manual/routine workers in deprived wards, pregnant smokers (smoking at booking ~11 to 13%, higher in deprived deciles) and young people at risk of nicotine addiction.</li>
<li><strong>Multi-approach design:</strong> combines <strong>behaviour change</strong> (TV, bus-shelter and social media testimonials nudging quit dates, online cost calculator), <strong>medical</strong> (free NRT patches/gum/inhalators via over 500 community pharmacies and GP practices), <strong>empowerment</strong> (12-week 1-to-1 specialist Stop Smoking behavioural support and carbon-monoxide breath-monitor feedback for pregnant women), <strong>educational</strong> (school vaping resource packs) and <strong>social change</strong> (indoor ban, age-of-sale enforcement by council Environmental Health officers, upcoming generational/disposable vape legislation).</li>
<li><strong>Critical evaluation:</strong> 4-week CO-validated quit rates exceed 50% among those using combined pharmacy behavioural support + NRT, yet relapse by 52 weeks remains significant (~75%), and stress/deprivation make quitting hardest where prevalence is highest.</li>
</ul>
<h4>Campaign 2: PHA "Choose to Live Better" / "Minding Your Head" (Take 5 Steps to Wellbeing)</h4>
<ul>
<li><strong>Choose to Live Better (obesity):</strong> uses simple, non-stigmatising educational and behaviour-change nudges (measuring waist circumference, swapping sugary snacks, portion-size visuals and affordable family recipes) to tackle the 65% adult overweight/obesity rate. <em>Critique:</em> accessible practical recipes avoid jargon, yet inflation in healthy food prices and pervasive junk-food marketing limit impact without stronger fiscal/planning social change.</li>
<li><strong>Minding Your Head &amp; Take 5 Steps to Wellbeing</strong> (<em>Connect, Be Active, Take Notice, Keep Learning, Give</em>): universal positive mental-health promotion delivered across NI schools, workplaces, libraries, GAA/sports clubs and community pharmacies alongside Lifeline crisis signposting. <em>Critique:</em> normalises mental-health literacy and builds community resilience upstream, though individuals in severe psychiatric crisis still face statutory mental-health waiting lists.</li>
</ul>` +
    checkpoint(
      'When evaluating the Public Health Agency "Take 5 Steps to Wellbeing" (Connect, Be Active, Take Notice, Keep Learning, Give) partnered with local GAA and community clubs, which strength and limitation pair is most accurate?',
      [
        { label: 'Strength: prescribes antidepressants directly; Limitation: illegal in schools', correct: false, feedback: 'Not quite. Take 5 is a non-medical, universal mental-wellbeing framework actively encouraged in NI schools and sports clubs.' },
        { label: 'Strength: accessible, non-stigmatising universal skills embedded in trusted community settings; Limitation: cannot substitute for clinical psychiatric care or resolve structural poverty on its own', correct: true, feedback: 'Exactly right! Embedding positive mental-health habits inside everyday sports and community hubs reaches men and young people who avoid clinics, while honest evaluation notes its limits in acute illness or severe socio-economic hardship.' },
        { label: 'Strength: guarantees zero suicide within 30 days; Limitation: costs £500 per participant', correct: false, feedback: 'Not quite. Take 5 resources are free to the public and contribute to long-term resilience alongside Protect Life 2 clinical crisis services.' },
        { label: 'Strength: uses fear-arousing shock images; Limitation: only targets over-80s', correct: false, feedback: 'Not quite. Take 5 uses positive, asset-based empowerment/educational messaging across all age groups.' }
      ]
    )
  },

  {
    order: 10,
    title: 'Statutory, voluntary and local agencies in Northern Ireland public health',
    content: `
<p>Public health is never the job of doctors and nurses alone ("health in all policies"). Study the diagram below showing how the <strong>Public Health Agency (PHA)</strong> coordinates health protection, improvement and screening while <strong><em>Making Life Better</em></strong> aligns wider government departments to narrow Northern Ireland's 14-year healthy-life-expectancy gap.</p>` +
    figure(
      'hsc-a24-ni-public-health.png',
      'Left panel detailing the Public Health Agency four statutory pillars (health protection, health improvement, population screening and service development); right panel illustrating the Northern Ireland deprivation gap in healthy life expectancy (~67 vs ~53 years) and the six Making Life Better strategic themes.',
      'Public health governance and health inequalities in Northern Ireland under Making Life Better. Notice how PHA leads clinical protection and screening while cross-departmental action addresses housing, education and poverty. Diagram drawn for this course.'
    ) + `
<h4>Multi-agency roles beyond the hospital door</h4>
<ul>
<li><strong>Public Health Agency (PHA):</strong> Northern Ireland's lead regional statutory body created in 2009; runs communicable disease outbreak control, immunisation/screening, regional campaigns and funds community/voluntary health-improvement hubs.</li>
<li><strong>Department of Health &amp; cross-executive departments:</strong> DoH sets <em>Making Life Better</em>, <em>Protect Life 2</em> and tobacco/alcohol strategy; Department for Communities tackles benefits/housing (NIHE dampness remediation); Department of Education embeds preventative Personal Development/RSE and Free School Meals; Department for Infrastructure funds active travel cycleways and road safety.</li>
<li><strong>11 Local Councils in Northern Ireland:</strong> Environmental Health Officers enforce the <em>Food Safety (NI) Order 1991</em>, workplace health and safety, clean air/noise control, underage tobacco/vape test purchasing, and run subsidised leisure centres, parks and Community Planning partnerships.</li>
<li><strong>Community Pharmacists, GPs, Health Visitors &amp; School Nurses:</strong> deliver opportunistic "Making Every Contact Count" (MECC) advice, flu/COVID/HPV jabs, blood-pressure checks (<em>Living Well</em> pharmacy campaigns) and early child screening.</li>
<li><strong>Voluntary &amp; Community organisations:</strong> Cancer Focus NI (Keeping Well vans, Smokers' Helpline, sun safety), NICHS, Action Mental Health, Aware NI, Brook NI and local Healthy Living Centres reach marginalised groups who distrust statutory offices.</li>
</ul>` +
    practice(
      'Explain two distinct ways a local Council in Northern Ireland contributes to public health and disease prevention outside HSC hospitals.',
      '<p>First, Council <strong>Environmental Health Officers</strong> protect population health legally (health protection / social change) by inspecting restaurants and care kitchens under the <em>Food Safety (NI) Order 1991</em> to prevent foodborne outbreaks, monitoring air/water quality, remedying private-sector housing dampness, and conducting test-purchase stings to block illegal underage vape and cigarette sales. Second, Councils promote active healthy living and mental well-being by providing community leisure centres (including GP Exercise Referral schemes), safe green parks, walking trails and local Community Planning wellbeing partnerships.</p>'
    )
  },

  {
    order: 11,
    title: 'Psychological barriers to health behaviour change: HBM and Stages of Change',
    content: `
<p>Why do intelligent adults ignore bowel-screening kits in the post, carry on vaping, or abandon New Year exercise resolutions by mid-February? Bringing two concise psychological models of health behaviour into your A2 4 campaign critique and activity evaluation lifts your analysis straight into Band 4.</p>
<h4>1. Becker's Health Belief Model (HBM, 1974)</h4>
<p>The Health Belief Model explains that an individual will only take a preventative health action (such as attending cervical screening or wearing high-SPF sunscreen) when four perceptions align:</p>
<ol>
<li><strong>Perceived susceptibility:</strong> "Could this condition realistically happen to <em>me</em>?" (Teenagers often exhibit <strong>optimistic bias / invulnerability</strong>, assuming lung or gum damage only happens to sixty-year-olds!).</li>
<li><strong>Perceived severity:</strong> "How serious would the medical and social consequences be?"</li>
<li><strong>Perceived benefits minus perceived barriers:</strong> "Do the benefits outweigh embarrassment, pain, time off work or financial cost?"</li>
<li><strong>Cues to action &amp; self-efficacy:</strong> a trigger (GP text reminder, celebrity diagnosis, your A2 4 workshop!) plus belief that "I am capable of carrying this out".</li>
</ol>
<h4>2. Prochaska and DiClemente's Transtheoretical (Stages of Change) Model (1983)</h4>
<p>Behaviour change is a spiral process rather than a single leap across five stages: <strong>Pre-contemplation</strong> (not considering change) $\rightarrow$ <strong>Contemplation</strong> (weighing pros and cons) $\rightarrow$ <strong>Preparation</strong> (setting a start date / small steps) $\rightarrow$ <strong>Action</strong> (actively changing behaviour for $<6$ months) $\rightarrow$ <strong>Maintenance</strong> (sustained habit $>6$ months), with <strong>Relapse</strong> recognised as a common learning loop rather than moral failure. Notice the implication for your A2 4 activity: moving a Year 10 vaper from <em>Pre-contemplation</em> to <em>Contemplation</em> in 30 minutes is a genuine, realistic stage shift!</p>` +
    checkpoint(
      'According to Becker Health Belief Model, why do graphic 40-year-away lung-cancer warnings often fail with 14-year-old vapers or smokers compared with highlighting immediate financial cost, breathlessness in sport and nicotine dependence?',
      [
        { label: 'Because 14-year-olds cannot read printed words on packaging', correct: false, feedback: 'Not quite. Adolescents read packaging easily; the issue is low perceived immediate susceptibility (adolescent optimistic bias).' },
        { label: 'Because adolescents show low perceived susceptibility to distant old-age disease (optimistic bias), whereas immediate financial, fitness and addiction impacts feel personally relevant right now', correct: true, feedback: 'Exactly right! Distant 40-year consequences feel abstract to teenagers, whereas losing £25 a week pocket money or breathless performance on Saturday football raises immediate perceived salience and susceptibility.' },
        { label: 'Because lung cancer is not a serious medical condition', correct: false, feedback: 'Not quite. Perceived severity is high, but perceived personal susceptibility in adolescence feels remote.' },
        { label: 'Because the Health Belief Model states cues to action never work', correct: false, feedback: 'Not quite. HBM explicitly highlights targeted cues to action matched to the audience perceived barriers and susceptibility.' }
      ]
    )
  },

  {
    order: 12,
    title: 'Applied Northern Ireland case study: Callum A2 4 sun-safety activity in P3',
    content: `
<p>Walk through this complete Northern Ireland student A2 4 activity scenario and spot how theory, epidemiology, age-appropriate resources and pre/post evaluation lock together.</p>` +
    callout('case', 'Activity case brief: Callum (original scenario).', 'Callum, a Year 14 Single Award student in Bangor, notes Cancer Focus NI and NI Cancer Registry statistics showing skin cancer accounts for nearly one-third of all cancers diagnosed in Northern Ireland, with childhood sunburn doubling later melanoma risk. Partnering with a local primary school in May, he plans a 25-minute "Care in the Sun: Slip, Slop, Slap, Slide, Shade" activity for 16 Primary 3 pupils (aged 7). He blends Educational and Behaviour-Change approaches: (1) a 4-minute baseline picture sheet where pupils circle 5 items Leo the Lion needs at Portrush beach; (2) an interactive UV-sensitive bead bracelet experiment showing how clouds still let UV rays change white beads purple unless shaded or coated with SPF 30+ cream; (3) a lively "Pack the Beach Bag" relay sorting wide-brimmed hats, sunglasses, water and T-shirts vs fizzy drinks and vests; (4) repeating the Leo beach picture check at the end plus a 3-smiley clarity sheet and a parent sun-safety fridge magnet; while the P3 teacher completes a 6-criteria observation form.') + `
<p>Pause and evaluate Callum's design. Why would a CCEA moderator award high marks across Sections 3, 4 and 5 here?</p>
<ul>
<li><strong>Strong NI epidemiological rationale:</strong> links directly to NI Cancer Registry prevalence and Cancer Focus NI <em>Care in the Sun</em> messaging timed seasonally in May before summer holidays.</li>
<li><strong>Developmental precision:</strong> zero dense text slides; concrete visual/kinaesthetic UV beads make invisible ultraviolet radiation visible to 7-year-olds' concrete-operational thinking!</li>
<li><strong>Ethical &amp; allergy rigour:</strong> UV sunscreen applied only to a plastic zip-bag over the beads (never onto children's skin, completely eliminating contact dermatitis/allergy risk!), class teacher present throughout, zero pupil names or photos.</li>
<li><strong>Objective baseline vs post-test impact:</strong> the identical Leo beach picture check before and after measures exact objective learning without relying on reading fluency, triangulated with the teacher's live observation and parent fridge magnet extending reach home (recognising 7-year-olds do not buy their own Factor 30 sunscreen!).</li>
</ul>` +
    practice(
      'Explain why sending home a parent sun-safety fridge magnet alongside the P3 classroom activity strengthens Callum campaign evaluation.',
      '<p>Seven-year-old Primary 3 children lack financial autonomy and purchasing power: even if 100% of pupils learn in class that SPF 30+ sunscreen and wide-brimmed hats prevent UV damage, they rely on parents or carers to buy sunscreen and pack hats for school sports day. Extending an accessible cue-to-action magnet into the family kitchen bridges the child-parent gap and addresses a major practical limitation of school-only child health education.</p>'
    )
  },

  {
    order: 13,
    title: 'Annotated top-band portfolio extract: theoretical justification and evaluation',
    content: `
<p>Study the two model paragraphs below demonstrating how to write at Band 4 standard in Sections 2/3 and Section 5 of your Unit A2 4 portfolio.</p>` +
    callout('task', 'Portfolio writing focus (Unit A2 4 Band 4):', 'Justify theoretical approaches for a chosen target group and critically evaluate short-term impact versus wider structural determinants.') + `
<h4>Model Level 4 portfolio extract</h4>
<p><strong>Justifying theoretical approaches (Section 3):</strong> <em>This 30-minute sleep-hygiene and energy-drink workshop for 18 Year 11 pupils primarily integrates Ewles and Simnett's Educational and Client-Centred Empowerment approaches, rather than an authoritarian Behaviour-Change lecture. Psychologically, fifteen-year-olds value autonomy and often display reactance when adults issue blanket bans. By using an Educational hands-on caffeine-and-sugar measuring task (pouring 14 teaspoons of sugar and displaying the 160 mg caffeine content of a 500 mL energy can alongside adenosine sleep-cycle visuals), pupils gain objective scientific literacy to make informed choices. Pairing this with an Empowerment goal-setting card where each pupil privately selects one realistic personal bedtime swap (such as charging their phone outside the bedroom 30 minutes before sleep) builds self-efficacy (Becker's Health Belief Model) and nudges pupils from Pre-contemplation towards Preparation on Prochaska and DiClemente's cycle.</em></p>
<p><strong>Evaluating impact and limitations (Section 5):</strong> <em>Comparison of matched anonymous pre- and post-activity check sheets ($N = 18$) confirmed strong short-term cognitive impact: accurate identification of caffeine's 5-to-6-hour half-life rose from 22% (4/18) at baseline to 89% (16/18) post-session, surpassing SMART Objective 1 (80%). Process evaluation was similarly positive, with 94% rating the sugar-tube visual "very clear" and the Year Head praising inclusive questioning. However, honest evaluation must distinguish immediate classroom recall from sustained lifestyle change: corner-shop promotions selling energy drinks beside school gates and late-night peer group-chat norms exert powerful environmental pressures after pupils leave the hall. Combining classroom education with a whole-school Social Change policy (restricting energy drinks on campus and partnering with parents) would sustain long-term impact far more effectively.</em></p>` +
    checkpoint(
      'Why does linking the workshop critique back to corner-shop pricing and school campus policy earn top evaluation marks in Section 5?',
      [
        { label: 'Because it blames the pupils for failing to listen', correct: false, feedback: 'Not quite. In fact, 89% mastered the knowledge check! The critique avoids victim-blaming by recognising wider environmental influences.' },
        { label: 'Because it evaluates the inherent limit of one-off educational interventions (the KAP gap) and shows how upstream Social Change environments reinforce individual learning', correct: true, feedback: 'Exactly right! Recognising that classroom knowledge gains need supportive school and retail environments (Tannahill/Ewles & Simnett Social Change) demonstrates sophisticated synoptic insight.' },
        { label: 'Because Section 5 requires ignoring your own pre/post quiz numbers', correct: false, feedback: 'Not quite. Notice how the paragraph quotes exact pre/post numbers (22% to 89%, 4/18 to 16/18) first before evaluating wider limits.' },
        { label: 'Because sixth-form students are legally required to fine local shops', correct: false, feedback: 'Not quite. Students evaluate environmental limits analytically and suggest school-level policy synergy realistically.' }
      ]
    )
  },

  {
    order: 14,
    title: 'Unit A2 4 practice questions with model guidance',
    content: `
<p>Attempt all three structured portfolio/assessment tasks below before opening the reveal boxes.</p>
<h4>Task 1: Comparing approaches to health promotion (AO1 + AO3)</h4>
<p>Contrast the Medical/Preventive approach and the Empowerment approach to health promotion, evaluating one strength and one limitation of each using Northern Ireland examples.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Clear contrast in control/philosophy, accurate NI examples, and balanced strength + limitation for both.<br><strong>Model answer:</strong> The <strong>Medical/Preventive approach</strong> is top-down and expert-led, aiming to reduce morbidity and mortality via clinical interventions such as the PHA childhood MMR/HPV immunisation programme or breast/bowel cancer screening. Its key strength is high, quantifiable effectiveness backed by epidemiological proof (near-eradication of polio/measles complications and early pre-symptomatic cancer cure); its limitation is paternalism, dependency on medical compliance (vulnerable to vaccine hesitancy) and failure to address social determinants like poverty. Conversely, the <strong>Empowerment (client-centred) approach</strong> works bottom-up, facilitating individuals or communities to identify their own health priorities and build self-efficacy, such as Sure Start peer breastfeeding groups or community men's sheds. Its strength is lasting intrinsic motivation, dignity and respect for lived barriers; its limitation is that outcomes take longer to materialise and are harder to quantify statistically for short-term funders.</p>`) + `
<h4>Task 2: Designing matched evaluation tools (AO2)</h4>
<p>You have planned a 30-minute hydration and home falls-prevention session for 12 older adults aged 70+ at a community luncheon club in Armagh. Design a valid, accessible Section 4 evaluation strategy.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Adapts format to older adults sensory/literacy comfort, captures baseline + post-session impact AND process feedback + observer testimony.<br><strong>Model answer:</strong> To ensure accessibility for adults aged 70+, avoid tiny-print lengthy forms: print a single-page sheet in <strong>16pt bold Arial black-on-cream matte card</strong> (reducing glare and aiding presbyopia) and read each question aloud slowly. (1) <strong>Impact tool:</strong> 4 quick True/False/Unsure items given before and after (e.g., checking daily fluid target of 6 to 8 glasses, link between mild dehydration/postural dizziness and falls, loose rug hazards, and free OT home-rail self-referral). (2) <strong>Process tool:</strong> 3 large-print rating scales on presenter audibility, pace and practical usefulness plus one optional verbal/written suggestion shared over tea. (3) <strong>Independent witness testimony:</strong> structured checklist completed by the luncheon-club coordinator assessing respectful communication (avoiding elderspeak), safe seating/lighting and responsiveness to questions.</p>`) + `
<h4>Task 3: Health inequalities and Making Life Better (AO3)</h4>
<p>Explain how Northern Ireland's <em>Making Life Better</em> framework seeks to reduce socio-economic health inequalities beyond HSC clinical treatment.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Connects social determinants of the NI deprivation gap to cross-departmental themes of <em>Making Life Better</em>.<br><strong>Model answer:</strong> Because clinical services treat illness only after it develops (~15 to 20% of population health variance), <em>Making Life Better</em> adopts a "whole-system, health-in-all-policies" approach targeting the structural roots of Northern Ireland 14-year healthy-life-expectancy gap. Through Theme 1 (<em>Equipped Throughout Life</em>), targeted investment in Sure Start, Family Nurse Partnership and school readiness buffers early childhood disadvantage in the 20% most deprived wards. Through Theme 3 (<em>Creating the Conditions</em>) and Theme 5 (<em>Developing Collaboration</em>), the Department of Health partners with Communities, Housing (NIHE warmth/dampness schemes), Education and local Councils to improve Decent Homes, benefit uptake and safe green spaces, alongside Theme 2 (<em>Empowering Healthy Living</em>) PHA stop-smoking and nutrition hubs.</p>`)
  },

  {
    order: 15,
    title: 'Retrieval recap and bridge to Unit A2 5',
    content: `
<p>You have mastered all five CCEA sections of Unit A2 4 (Public Health and Health Promotion). Check your active recall on the ten prompts below before moving to Lesson 5.</p>
<h4>10-point active recall check</h4>
<p>(a) Distinguish primary, secondary and tertiary disease prevention with one NI example each. (b) Name the five approaches to health promotion in Ewles and Simnett's framework. (c) What are the three overlapping spheres in Tannahill's (1985) model? (d) What is Northern Ireland's current overarching strategic public health framework, and which statutory agency leads regional health protection, screening and improvement? (e) Approximately how large is the Healthy Life Expectancy gap between NI's most and least deprived quintiles? (f) What does each letter of SMART stand for when writing activity objectives? (g) Distinguish process evaluation, impact evaluation and long-term outcome evaluation. (h) Why must you administer a baseline check before delivering your activity? (i) Name the four perceptions in Becker's Health Belief Model. (j) List the stages in Prochaska and DiClemente's Transtheoretical Model.</p>` +
    details('Show the answers', `<p>(a) Primary prevents onset (HPV vaccine); Secondary detects early asymptomatic disease via screening (bowel FIT / breast mammogram); Tertiary limits complications in established illness (cardiac/pulmonary rehab). (b) Medical/preventive, Behaviour change, Educational, Empowerment (client-centred), and Social change. (c) Health education, Disease prevention and Health protection. (d) <em>Making Life Better</em>; led operationally by the Public Health Agency (PHA). (e) Roughly 12 to 14 years of healthy life expectancy. (f) Specific, Measurable, Achievable, Realistic/Relevant, Time-bound. (g) Process assesses delivery quality/engagement; Impact assesses immediate gains in knowledge, attitudes or skills; Outcome assesses long-term behaviour/morbidity shifts months or years later. (h) To establish participants' prior baseline knowledge so post-test increases prove genuine learning caused by your session. (i) Perceived susceptibility, perceived severity, perceived benefits minus barriers, and cues to action / self-efficacy. (j) Pre-contemplation -> Contemplation -> Preparation -> Action -> Maintenance (with Relapse as a possible loop).</p>`) + `
<p>In <strong>Lesson 5 (Unit A2 5: Supporting the Family)</strong>, we examine changing family structures in Northern Ireland, how families care for vulnerable members, statutory and voluntary family support services, and the impact of poverty, domestic abuse, substance misuse, breakdown and bereavement.</p>`
  }
];