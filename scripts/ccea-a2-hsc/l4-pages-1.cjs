/*
 * CCEA A2 Health & Social Care — Unit A2 4: Public Health and Health Promotion
 * Pages 1 to 8 of 15. Internally assessed portfolio including planning, delivering
 * and evaluating an original health promotion activity.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 4: public health, health promotion and your practical portfolio',
    content: `
<p>Suppose a surgeon in Belfast performs thirty coronary bypass operations a year, saving thirty lives one operating table at a time. Meanwhile, clean-air legislation, the 2006 indoor smoking ban, school HPV vaccination and community stop-smoking workshops prevent <em>thousands</em> of people ever needing that operating table in the first place. That upstream population focus is the heart of <strong>public health and health promotion</strong>.</p>
<h4>Assessment structure and specification map for Unit A2 4</h4>
<p>CCEA Unit A2 4 is an <strong>internally assessed portfolio</strong> (optional for Single Award; compulsory for Double Award). What makes Unit A2 4 uniquely practical and rewarding is that you do not just write essays about government campaigns: you <strong>plan, carry out and evaluate a real small-scale health promotion activity</strong> with a chosen target group (such as a nursery handwashing session, a Year 10 vaping-awareness workshop, or an older-adult hydration and falls session).</p>
<p>Your portfolio covers five connected CCEA sections:</p>
<ol>
<li><strong>Public health and health promotion in Northern Ireland:</strong> historical milestones, current health priorities, socio-economic inequalities, strategic policy (<em>Making Life Better</em>) and roles of statutory/voluntary bodies led by the <strong>Public Health Agency (PHA)</strong>.</li>
<li><strong>Approaches and models of health promotion:</strong> analysing national/regional campaigns using recognised theoretical frameworks (Ewles and Simnett's five approaches; Tannahill's model).</li>
<li><strong>Planning a health promotion activity:</strong> epidemiological rationale, target-group profile, SMART objectives, methods/resources, permissions, safeguarding and risk assessment.</li>
<li><strong>Preparing to evaluate the activity:</strong> designing baseline/post-test and feedback tools <em>before</em> delivery.</li>
<li><strong>Carrying out and evaluating the activity:</strong> delivering effectively, analysing process and outcome data against SMART objectives, and recommending improvements.</li>
</ol>` +
    checkpoint(
      'What practical component must every candidate carry out and evidence inside their CCEA Unit A2 4 portfolio?',
      [
        { label: 'Measuring resting and post-exercise blood pressure and peak flow on two athletes', correct: false, feedback: 'Not quite. Physiological step-test monitoring belongs to Unit A2 2 (Body Systems and Physiological Disorders).' },
        { label: 'Planning, delivering and evaluating a real small-scale health promotion activity tailored to a specific target group', correct: true, feedback: 'Exactly right! Unit A2 4 requires candidates to investigate NI public health priorities and then plan, prepare evaluation tools for, deliver and critically evaluate an original health promotion activity.' },
        { label: 'Sitting a 2-hour external pre-release examination', correct: false, feedback: 'Not quite. That is Unit A2 3; Unit A2 4 is an internally assessed portfolio.' },
        { label: 'Inspecting a commercial nursing home kitchen for HACCP compliance', correct: false, feedback: 'Not quite. Food-safety inspection belongs to Environmental Health Officers studied in Unit A2 7.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Core concepts, historical origins and levels of prevention',
    content: `
<p>Before evaluating modern campaigns, define your core terms with textbook precision so your portfolio introduction stands out immediately.</p>
<h4>Defining health, public health and health promotion</h4>
<ul>
<li><strong>Health (WHO, 1948):</strong> "a state of complete physical, mental and social well-being and not merely the absence of disease or infirmity" (holistic, though critics such as Seedhouse note "complete" is idealistic for people living productively with controlled asthma or disability).</li>
<li><strong>Public health (Acheson, 1988):</strong> "the science and art of preventing disease, prolonging life and promoting health through the organised efforts of society", encompassing clean water, sanitation, food safety, vaccination, screening and tackling poverty.</li>
<li><strong>Health promotion (WHO Ottawa Charter, 1986):</strong> "the process of enabling people to increase control over, and to improve, their health" through five action areas: building healthy public policy, creating supportive environments, strengthening community action, developing personal skills and reorienting health services.</li>
</ul>
<h4>From 19th-century cholera pumps to three levels of prevention</h4>
<p>Modern public health began in the Victorian industrial cities when <strong>Edwin Chadwick (1842)</strong> linked filthy overcrowded slums to short life expectancy, leading to the landmark <strong>Public Health Act 1848</strong> (sewers, clean water boards), and <strong>Dr John Snow (1854)</strong> mapped cholera deaths around London's Broad Street water pump, founding <strong>epidemiology</strong> (the study of disease distribution and determinants in populations). As infectious killers receded in the 20th century via clean water, antibiotics and childhood vaccination (the <strong>epidemiological transition</strong>), chronic non-communicable diseases linked to smoking, diet, alcohol, inactivity and mental distress became the dominant challenge.</p>
<p>Quick check: make sure you can distinguish the <strong>three levels of disease prevention</strong> cleanly:</p>
<ul>
<li><strong>Primary prevention:</strong> preventing disease <em>before</em> it ever starts in healthy people (childhood MMR/HPV immunisation, folic acid before pregnancy, smoke-free laws).</li>
<li><strong>Secondary prevention:</strong> early detection and prompt intervention at a pre-clinical stage via <strong>population screening</strong> (cervical smear/HPV test, breast mammography, bowel FIT kit, newborn blood-spot heel prick, AAA ultrasound) to improve survival.</li>
<li><strong>Tertiary prevention:</strong> managing an established chronic condition (cardiac rehabilitation post-MI, diabetic retinal/foot care, pulmonary rehab in COPD) to prevent complications, disability and readmission.</li>
</ul>` +
    practice(
      'Classify each of the following Northern Ireland initiatives as Primary, Secondary or Tertiary prevention and explain why: (a) PHA bowel cancer FIT home-testing kit for adults aged 60 to 74; (b) Year 9 school HPV vaccination; (c) Phase 3 cardiac rehabilitation exercise classes after coronary stenting.',
      '<p>(a) <strong>Secondary prevention:</strong> detects occult blood from early asymptomatic polyps or early-stage colorectal cancer so treatment begins before spread. (b) <strong>Primary prevention:</strong> stimulates active immunity against Human Papillomavirus before exposure, preventing cervical and head/neck cancers from ever developing. (c) <strong>Tertiary prevention:</strong> supports patients who already have established Coronary Heart Disease to prevent a second myocardial infarction, reduce disability and restore quality of life.</p>'
    )
  },

  {
    order: 3,
    title: 'Theoretical frameworks: Ewles and Simnett five approaches and Tannahill',
    content: `
<p>In Section 2 of your A2 4 portfolio, CCEA requires you to apply recognised theoretical models of health promotion to real campaigns and later justify which approach underpins your own activity. Study the five-column master framework below.</p>` +
    figure(
      'hsc-a24-approaches-models.png',
      'Five-column diagram comparing Ewles and Simnett five approaches to health promotion: Medical/Preventive, Behaviour Change, Educational, Empowerment and Social Change, showing aims, methods, Northern Ireland examples, strengths and limitations, above a band linking them to Tannahill three overlapping spheres.',
      'Ewles and Simnett (and Naidoo and Wills) five approaches to health promotion, paired with Tannahill (1985) three overlapping spheres. Diagram drawn for this course.'
    ) + `
<h4>Evaluating why major campaigns blend multiple approaches</h4>
<p>Pause and test your insight. Why did reducing adult smoking in Northern Ireland from over 30% in the 1990s to ~13 to 14% today require <em>all five</em> approaches working together rather than leaflets alone?</p>
<p>Because an <strong>educational</strong> leaflet explaining lung cancer tar faces the <strong>Knowledge-Attitude-Practice (KAP) gap</strong>: heavily addicted or stressed smokers already <em>know</em> smoking harms health! Adding <strong>social change</strong> laws (<em>Smoking (NI) Order 2006</em> banning smoking in workplaces/pubs, plain olive-green standardised packaging, tobacco taxation, banning proxy/under-18 sales), <strong>medical</strong> Nicotine Replacement Therapy on free NI prescriptions, <strong>behaviour-change</strong> mass-media adverts (PHA <em>Stop Smoking NI</em>) and <strong>empowerment</strong> 1-to-1 pharmacy/community quit coaches tackled biological addiction, social norms and personal confidence simultaneously.</p>
<p><strong>CCEA specification spotlight: the Fear Arousal approach.</strong> Alongside medical, social change, educational, behaviour change and empowerment models, CCEA explicitly requires you to describe and evaluate <strong>fear arousal</strong>: deliberately highlighting severe, graphic or frightening consequences (such as diseased lung photography on cigarette packs or hard-hitting Northern Ireland road-safety collisions) to provoke anxiety that motivates protective action. <em>Strength:</em> cuts rapidly through complacency and captures public attention. <em>Limitation:</em> high fear without practical self-efficacy triggers <strong>defensive avoidance, denial or reactance</strong> ("switching off" or feeling judged), so fear arousal only works ethically and effectively when paired with an immediate, accessible support route.</p>
<p>You can also reference <strong>Beattie's (1991) typology</strong>, which plots interventions along two axes: <em>mode of intervention</em> (authoritative/top-down expert-led vs negotiated/bottom-up participatory) and <em>focus</em> (individual vs collective/societal), yielding four quadrants: <strong>Health Persuasion</strong> (top-down + individual), <strong>Legislative Action</strong> (top-down + collective), <strong>Personal Counselling</strong> (bottom-up + individual) and <strong>Community Development</strong> (bottom-up + collective).</p>` +
    checkpoint(
      'The UK Soft Drinks Industry Levy ("sugar tax") and Northern Ireland 2006 ban on smoking in enclosed workplaces primarily exemplify which Ewles and Simnett health promotion approach?',
      [
        { label: 'Client-centred empowerment approach', correct: false, feedback: 'Not quite. Empowerment works bottom-up with small groups identifying their own goals, whereas taxation and statutory bans act top-down across the whole population.' },
        { label: 'Social change (radical/environmental) approach', correct: true, feedback: 'Exactly right! Social change modifies laws, fiscal pricing and physical environments so the healthier environment becomes the default for every citizen regardless of income or willpower.' },
        { label: 'Medical secondary screening approach', correct: false, feedback: 'Not quite. Screening tests asymptomatic individuals for early disease rather than legislating smoke-free workplaces or taxing sugary drinks.' },
        { label: 'Unstructured personal counselling', correct: false, feedback: 'Not quite. Legislation and fiscal levies sit in the collective/top-down Social Change (and Tannahill Health Protection) domain.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Epidemiology, health inequalities and Northern Ireland priorities',
    content: `
<p>Good health promotion starts with <strong>epidemiological data</strong>: measuring <strong>mortality</strong> (death rates, infant mortality, premature under-75 mortality), <strong>morbidity</strong> (illness prevalence and incidence) and <strong>healthy life expectancy</strong> across age, sex, geography and deprivation deciles.</p>
<h4>Current public health priorities in Northern Ireland</h4>
<p>Data from NISRA, the Northern Ireland Health Survey and Public Health Agency surveillance highlight persistent priorities across the province:</p>
<ul>
<li><strong>Mental health, self-harm and suicide:</strong> Northern Ireland experiences high rates of mental ill-health (linked to socio-economic deprivation and transgenerational conflict trauma) and suicide, particularly among men aged 20 to 49 in deprived areas, addressed via the cross-departmental <strong><em>Protect Life 2</em></strong> strategy and Lifeline 24/7 crisis helpline.</li>
<li><strong>Overweight, obesity and physical inactivity:</strong> roughly two-thirds (~65%) of NI adults and over one in four children are overweight or obese, driving Type 2 diabetes, hypertension and joint disease, targeted by <strong><em>A Fitter Future for All</em></strong> and PHA <strong><em>Choose to Live Better</em></strong>.</li>
<li><strong>Tobacco, youth vaping and substance/alcohol misuse:</strong> while adult smoking fell, smoking remains more than double in the most deprived quintile compared with the least deprived, youth e-cigarette (vape) uptake surged among secondary pupils, and alcohol-specific mortality hit record levels, addressed by <strong><em>Preventing Harm, Empowering Recovery</em></strong>.</li>
<li><strong>Sexual health, oral health in children and screening/immunisation uptake:</strong> NI children have historically experienced higher rates of general-anaesthetic dental extractions than GB peers (addressed via <em>Happy Smiles</em> supervised nursery toothbrushing), while PHA works to protect MMR and HPV vaccine coverage against online misinformation.</li>
</ul>
<h4>Explaining socio-economic health inequalities (Black, Acheson &amp; Marmot)</h4>
<p>Why do residents in the 20% most deprived wards of Belfast or Derry enjoy roughly <strong>12 to 14 fewer years of Healthy Life Expectancy</strong> than residents in affluent suburbs five miles away? Reject simplistic cultural blame: <strong>structural/material explanations</strong> (Black Report 1980; Acheson 1998; Marmot Reviews 2010/2020) prove that low income, fuel poverty, damp housing, insecure shift work, chronic HPA cortisol stress and fewer safe green spaces vs dense fast-food/off-licence outlets cumulatively wear down health across the life course.</p>` +
    practice(
      'Explain why an individual behaviour-change leaflet urging families to "buy fresh salmon, berries and gym memberships" risks failing and widening health inequalities in a deprived Northern Ireland ward.',
      '<p>Affluent households already possess the disposable income, car access to large supermarkets, cooking equipment and leisure time to act on the leaflet quickly, improving their health further. Conversely, low-income families facing fuel and food poverty in "food deserts" rely on cheap calorie-dense foods to prevent hunger and cannot afford gym fees; telling them to buy expensive foods without tackling income or food prices induces guilt ("victim-blaming"), achieves minimal behaviour change among those in greatest need, and widens the socio-economic health gap (the inverse care/prevention law).</p>'
    )
  },

  {
    order: 5,
    title: 'Stage 3a: selecting your A2 4 activity, target group and SMART objectives',
    content: `
<p>Now let us switch directly to designing your own practical health promotion activity for Sections 3, 4 and 5 of your portfolio! Choosing a manageable, well-matched target group is half the battle.</p>
<h4>Matching topic, setting and group size</h4>
<p>Select a coherent group of roughly <strong>8 to 20 participants</strong> in an accessible, supervised setting where you can obtain written host permission: for example, Primary 2 pupils (dental hygiene / <em>Happy Smiles</em> toothbrushing or sun safety), Year 9 or Year 10 pupils (hidden nicotine/vaping harms, energy drinks and sleep, or cyber-wellbeing), sixth-form students (testicular/breast self-awareness, sexual health signposting or exam-stress hygiene), a Sure Start parent group (safe weaning / sugar swaps), or an older-adults community club (hydration and home falls prevention).</p>
<h4>Writing crystal-clear SMART objectives</h4>
<p>Pause and compare two student objectives:</p>
<ul>
<li><em>Weak objective:</em> "To teach Year 10 pupils about the dangers of vaping." (Vague, unmeasurable, no target percentage, no timeframe!)</li>
<li><em>Top-band SMART objective:</em> "By the end of the 30-minute interactive session, at least <strong>85% of the 16 Year 10 participants</strong> will accurately identify <strong>at least three physiological or addiction risks of nicotine vapes</strong> on the post-activity check sheet (compared with baseline)."</li>
</ul>
<p>Every objective must be <strong>Specific</strong> (exact knowledge/skill), <strong>Measurable</strong> (quantified $\%$ target tested via your evaluation sheet), <strong>Achievable</strong> (realistic within 25 to 40 minutes), <strong>Relevant/Realistic</strong> (matched to NI PHA priorities and participant age), and <strong>Time-bound</strong> (achieved by the close of the session). Set <strong>3 to 4 SMART objectives</strong> covering cognitive understanding ("identify three risks"), practical skill ("calculate hidden teaspoons of sugar on a drink label") and signposting ("name two trusted NI support services").</p>` +
    checkpoint(
      'Which of the following health promotion objectives for a 25-minute Primary 3 session on oral health meets all five SMART criteria?',
      [
        { label: 'To eliminate all tooth decay across Northern Ireland over the next decade', correct: false, feedback: 'Not quite. Eliminating tooth decay across NI over ten years is neither achievable nor measurable from one 25-minute classroom session.' },
        { label: 'To make children care more about brushing their teeth properly', correct: false, feedback: 'Not quite. "Care more" and "properly" are vague, unquantified and have no timeframe or measurement method.' },
        { label: 'By the end of the 25-minute session, at least 80% of the 15 Primary 3 pupils will demonstrate 2-minute circular brushing on the giant teeth model and circle three low-sugar snacks on the picture worksheet', correct: true, feedback: 'Exactly right! It specifies the exact skills, quantifies the 80% pass threshold and measurement tools, suits 7-year-olds realistically, and sets a 25-minute timeframe.' },
        { label: 'To hand out toothbrushes to everyone', correct: false, feedback: 'Not quite. Handing out toothbrushes describes your facilitator task rather than a measurable learning outcome for the participants.' }
      ]
    )
  },

  {
    order: 6,
    title: 'Stage 3b: choosing methods, resources, communication and risk assessment',
    content: `
<p>A 30-minute PowerPoint lecture read off dense slides bores teenagers to tears and baffles five-year-olds! Top-band A2 4 plans blend <strong>three or four active, multi-sensory methods</strong> justified explicitly against your target group's cognitive, literacy and sensory stage.</p>
<h4>Tailoring methods and resources to your audience</h4>
<ul>
<li><strong>Early years / Primary (ages 4 to 8):</strong> short attention spans (5 to 8 minute chunks), concrete thinking and emerging reading. Use giant demonstration models (oversized teeth + toothbrush, UV glitter-bug handwashing lamp), puppets/storybooks, simple sorting games (happy tooth vs sad tooth food basket), catchy 2-minute songs and colourful sticker take-home charts for parents. Avoid small choking-hazard props or scary disease photos!</li>
<li><strong>Adolescents (ages 12 to 18):</strong> sensitive to patronising "preaching" and peer embarrassment. Use anonymous interactive myth-vs-fact quizzes, tactile shock-value demos (measuring actual teaspoons of sugar into clear cups beside popular energy drinks, or cost-per-year calculators for disposable vapes), short scenario dilemma cards in pairs, and discreet wallet/QR signposting cards they can slip into a blazer pocket without losing face.</li>
<li><strong>Older adults (65+):</strong> rich life experience, possible presbyopia (print leaflets in <strong>minimum 14 to 16pt sans-serif high-contrast font</strong> on matte paper!) or mild presbycusis (face the group in a quiet room, speak clearly without shouting/elderspeak, check seated comfort, lighting and accessible toilet proximity).</li>
</ul>
<h4>Permissions, safeguarding and formal Risk Assessment</h4>
<p>Include in your portfolio plan: (1) formal written gatekeeper permission from the host headteacher/day-centre manager (and parental opt-in/information letters for school pupils, checking allergies before any fruit-tasting!); (2) safeguarding rule that the host teacher/worker remains present throughout (never work alone behind closed doors with children or vulnerable adults, and take <strong>zero photographs showing participants' faces</strong>!); and (3) a structured <strong>Risk Assessment table</strong> identifying hazards (trailing projector cables, food allergens, UV lamp eye exposure, emotional distress triggered by mental-health/body-image topics), who might be harmed, preventative controls and residual low risk.</p>` +
    practice(
      'You are planning a healthy-breakfast and hidden-sugars activity including a smoothie tasting for a class of 18 Year 8 pupils. Identify three specific hazards for your risk assessment and state the exact control measure for each.',
      '<p><strong>1. Food allergy / anaphylaxis hazard:</strong> Smoothie ingredients (berries, dairy milk, oats, cross-contact nuts) could trigger an IgE allergic reaction. <em>Control:</em> Obtain written allergy/intolerance records from school and parents 1 week in advance, exclude all nut/high-risk allergens, display a full 14-allergen ingredient card, make tasting optional, and ensure school first-aider/EpiPen protocol is on standby. <strong>2. Electrical / blender blade &amp; spillage hazard:</strong> Sharp blender blades, trailing lead or spilt liquid causing slips. <em>Control:</em> Pre-blend smoothies or operate a PAT-tested blender strictly behind a presenter table out of pupil reach, tape cables away from walkways, and keep paper towels ready. <strong>3. Psychological / eating-disorder sensitivity:</strong> Discussing calories or body weight can distress vulnerable adolescents. <em>Control:</em> Frame messages positively around energy, concentration and dental health rather than weight/dieting, and signpost pastoral support.</p>'
    )
  },

  {
    order: 7,
    title: 'Stage 4: preparing to evaluate your activity BEFORE delivery',
    content: `
<p>Why does CCEA give <strong>Preparing to evaluate</strong> its own dedicated heading in Unit A2 4 before you even step into the room? Study the six-stage cycle below, focusing on Stage 4.</p>` +
    figure(
      'hsc-a24-activity-planning-cycle.png',
      'Six-panel practical cycle for Unit A2 4: epidemiological rationale, setting SMART objectives, designing methods and risk assessment, preparing pre/post evaluation tools before delivery, delivering the activity inclusively, and evaluating process plus impact.',
      'The complete Unit A2 4 practical health promotion workflow. Notice why Stage 4 designs matched baseline (pre) and post-activity checks alongside observer testimony before delivery begins. Diagram drawn for this course.'
    ) + `
<h4>Process evaluation versus Impact/Outcome evaluation</h4>
<p>Examiners distinguish three levels of evaluation; designing tools for the first two guarantees top marks:</p>
<ol>
<li><strong>Process evaluation</strong> ("How well did the delivery run?"): assesses timing, venue suitability, resource clarity, group engagement, audibility and inclusivity. Measured using a <strong>participant satisfaction section</strong> (rating clarity, enjoyment and leaflet usefulness on 1-to-5 scales + open box "How could I improve this session?") AND a <strong>structured Witness/Observer Checklist</strong> completed live by the supervising teacher or youth worker scoring your communication, pace and rapport.</li>
<li><strong>Impact evaluation</strong> ("Did knowledge, attitudes or skills improve immediately?"): measured objectively by administering a brief, anonymous <strong>Pre-Activity Baseline Check</strong> (4 to 5 quick questions matched 1-to-1 to your SMART objectives) at minute 1, and an identical <strong>Post-Activity Check</strong> at minute 28! If mean knowledge jumps from $42\\%$ pre-session to $91\\%$ post-session, you have hard quantitative proof your educational approach worked.</li>
<li><strong>Long-term outcome evaluation</strong> ("Did morbidity or sustained behaviour change 6 months later?"): impossible to measure inside a one-off school coursework window! Naming this distinction honestly in Section 5 ("While 88% stated an intention to cut energy drinks, self-reported immediate intention does not prove sustained 6-month behaviour change") earns top evaluative credit.</li>
</ol>` +
    checkpoint(
      'Why is pairing a short Pre-Activity Baseline Quiz with a matched Post-Activity Quiz superior to only asking participants at the end "Did you feel you learned a lot today (Yes/No)?"',
      [
        { label: 'Because participants never tick "Yes" on polite feedback sheets', correct: false, feedback: 'Not quite. Participants usually tick "Yes" out of politeness (acquiescence/gratitude bias), even if they already knew the facts beforehand or misunderstood key points.' },
        { label: 'Because comparing baseline and post-test scores measures actual objective knowledge gain directly against each SMART objective rather than subjective politeness', correct: true, feedback: 'Exactly right! Without a pre-test baseline, high post-session scores might simply reflect prior knowledge, and "Did you learn a lot?" measures subjective satisfaction rather than verified understanding.' },
        { label: 'Because CCEA forbids asking participants whether they enjoyed the session', correct: false, feedback: 'Not quite. Asking about enjoyment and clarity is valuable process evaluation alongside objective pre/post impact testing.' },
        { label: 'Because pre/post quizzes prove 10-year reduction in hospital admissions', correct: false, feedback: 'Not quite. Pre/post quizzes measure short-term cognitive/attitudinal impact, whereas 10-year hospital reductions would be long-term outcome evaluation.' }
      ]
    )
  },

  {
    order: 8,
    title: 'Stage 5: delivering effectively, analysing evaluation data and recommending improvements',
    content: `
<p>On delivery day, you put your communication and facilitation skills into action. Let us trace what strong delivery looks like and how to write up Section 5 analytically afterwards.</p>
<h4>Effective communication and real-time adaptability during delivery</h4>
<ul>
<li><strong>Setting the climate:</strong> arrive 15 minutes early to arrange seating (a horseshoe or small cabaret tables encourage discussion far better than exam rows!), test AV/props, welcome participants warmly, introduce yourself and establish brief ground rules (respecting opinions, no personal disclosures pressured, confidential questions box).</li>
<li><strong>Verbal and non-verbal skill:</strong> vary vocal tone, avoid reading from notes, use open body posture and eye contact around the whole room, use inclusive non-judgemental language (never shaming a smoker or vaper!), check understanding with open prompts, and praise contributions.</li>
<li><strong>Demonstrating adaptability:</strong> things rarely go $100\\%$ to script in live care settings! Perhaps fire-drill overrun trims your slot from 30 minutes to 22 minutes, or a quieter pupil hesitates to speak aloud. Recording in your reflective log how you calmly condensed one slide while protecting the hands-on demo and post-quiz proves genuine practitioner skill.</li>
</ul>
<h4>Evaluating every element systematically in Section 5</h4>
<p>Structure your final evaluation clearly: (1) <strong>Achievement of each SMART objective</strong> (tabulate pre- vs post-test percentages, e.g. Objective 1 rose from $31\\%$ to $94\\%$, met; Objective 3 reached $75\\%$ vs $85\\%$ target, partially met, and explain <em>why</em>); (2) <strong>Critique of planning, methods, resources and timing</strong> supported by participant quotes and host-observer ratings; (3) <strong>Self-evaluation of your own communication and leadership</strong>; and (4) <strong>Concrete, justified improvements</strong> if you ran the campaign again (for example extending from 25 to 40 minutes, adding a short peer-led role-play to hit Objective 3, and running a 4-week follow-up check to assess retention).</p>` +
    practice(
      'After delivering a 25-minute Year 10 vaping workshop ($N = 16$), Objective 1 ("85% identify 3 chemical/nicotine harms") jumped from 38% pre-test to 94% post-test, whereas Objective 3 ("80% name two free NI cessation/support services") reached only 63% (10/16). The observer noted the final signposting slide was rushed in the last 90 seconds before the bell. Write a concise Level 4 evaluation and improvement paragraph.',
      '<p><strong>Model paragraph:</strong> Quantitative pre/post comparison confirms that Objective 1 was fully exceeded, with accurate identification of three vaping harms rising by 56 percentage points from 38% (6/16) at baseline to 94% (15/16) post-session, demonstrating that the tactile nicotine-equivalence bottle visual and myth-buster game engaged visual and kinaesthetic learners effectively. Conversely, Objective 3 was only partially met at 63% (10/16 against the 80% target). Triangulating this shortfall with the host teacher observation checklist explains the cause: interactive pair discussion overran by four minutes, compressing the final Stop Smoking NI and Childline signposting slide into the closing 90 seconds as pupils packed bags. To improve future delivery, timekeeping prompts should cap the pair task at six minutes, and physical wallet-sized QR signposting cards should be distributed midway through the session and reinforced via a 60-second retrieval question before the post-test.</p>'
    )
  }
];