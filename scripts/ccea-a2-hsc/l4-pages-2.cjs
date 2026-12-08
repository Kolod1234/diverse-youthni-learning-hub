/*
 * CCEA A2 Health & Social Care - Unit A2 4: Public Health and Health Promotion
 * Pages 12 to 22 of 22. Stages of Change, Activity planning (SMART, methods, risk assessment),
 * Evaluation prep, Delivery & Outcome evaluation, NI case study, Band 4 exemplar, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 12,
    title: 'Psychological barriers 2: Prochaska and DiClemente Stages of Change',
    content: String.raw`
<p>Complementing the Health Belief Model, <strong>Prochaska and DiClemente's (1983) Transtheoretical (Stages of Change) Model</strong> explains why health behaviour change is a gradual journey rather than an overnight switch. Study the five ascending stages below.</p>` +
    figure(
      'hsc-a24-stages-of-change.png',
      'Clean 2D textbook staircase diagram showing the 5 Stages of Behaviour Change: 1. Pre-contemplation, 2. Contemplation, 3. Preparation, 4. Action, and 5. Maintenance.',
      'Figure 4.3: Prochaska and DiClemente Transtheoretical Stages of Behaviour Change model.'
    ) + String.raw`
<h4>Using Stages of Change to set realistic expectations for your A2 4 activity</h4>
<ul>
<li><strong>1. Pre-contemplation:</strong> not intending to change in the next 6 months (unaware of hidden sugar/nicotine risk, or demoralised after past attempts). Needs non-judgemental eye-opening facts, <em>not</em> nagging!</li>
<li><strong>2. Contemplation:</strong> ambivalent — weighing pros of changing against cons of giving up comfort/peer habit. Needs motivational interviewing / pros-vs-cons reflection.</li>
<li><strong>3. Preparation:</strong> planning concrete action within 30 days (downloading a quit app, buying a reusable water bottle, setting a phone-curfew time).</li>
<li><strong>4. Action ($0\text{ to }6\text{ months}$):</strong> actively practising the new habit daily; highest risk of stress-triggered slip!</li>
<li><strong>5. Maintenance ($6+\text{ months}$) &amp; Relapse as a learning loop:</strong> habit consolidated into routine; if <strong>relapse</strong> occurs (average smoker tries 4 to 7 times before permanent cessation!), reframe it without shame to identify triggers and re-enter Preparation. Notice why nudging your A2 4 audience from <em>Pre-contemplation to Contemplation/Preparation</em> inside 30 minutes is a realistic, high-scoring portfolio claim!</li>
</ul>` +
    practice(
      'Explain why understanding Prochaska and DiClemente\'s concept of "Relapse" prevents health promoters from adopting a judgemental, victim-blaming attitude toward smokers or dieters.',
      '<p>Prochaska and DiClemente show that relapse back to Contemplation or Pre-contemplation is a normal, expected statistical stage when modifying entrenched physiological addictions or environmentally reinforced habits under stress, rather than moral weakness. Non-judgemental empowerment coaches help the client analyse what triggered the slip (e.g. exam stress or socialising) and build stronger coping strategies for their next Action cycle.</p>'
    )
  },

  {
    order: 13,
    title: 'Activity Stage 3a: profiling your target group and writing SMART objectives',
    content: String.raw`
<p>Now let us step directly into Sections 3, 4 and 5 of your Unit A2 4 portfolio: designing your own practical health promotion activity! Begin by profiling a coherent group of <strong>8 to 20 participants</strong> in an accessible setting (e.g. Primary 2 oral health, Year 10 vaping/energy drinks, sixth-form exam-sleep or breast/testicular awareness, Sure Start weaning, or an older-adult hydration/falls club).</p>
<h4>Writing 3 to 4 crystal-clear SMART objectives</h4>
<p>Compare a weak objective with a Band 4 objective:</p>
<ul>
<li><em>Weak:</em> "To educate Year 10 pupils about vaping." (Unmeasurable, no $\%$ threshold, no tool, no timeframe!)</li>
<li><em>Band 4 SMART objective:</em> "By the close of the 30-minute interactive session, at least <strong>85% of the 16 Year 10 pupils</strong> will accurately identify <strong>at least three chemical or addiction harms of nicotine vapes</strong> on the matched post-activity check sheet (compared with baseline)."</li>
</ul>
<p>Check all five letters on every objective: <strong>Specific</strong> (exact knowledge, practical skill or service signposting), <strong>Measurable</strong> (quantified $\%$ target verified by your pre/post tool), <strong>Achievable</strong> (realistic in one 25-to-40-minute session), <strong>Relevant</strong> (linked to PHA NI epidemiology and participant age), and <strong>Time-bound</strong> (by the end of the session).</p>` +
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
    order: 14,
    title: 'Activity Stage 3b: tailoring multi-sensory methods and accessible resources',
    content: String.raw`
<p>Reading 25 text-heavy slides at a silent room is the fastest way to lose engagement marks! Top-band A2 4 plans combine <strong>three or four active visual, auditory and kinaesthetic (VAK) methods</strong> explicitly matched to your audience's developmental stage:</p>
<ul>
<li><strong>Early years / Foundation &amp; Key Stage 1 (ages 4 to 8):</strong> concrete-operational thinking, 5-to-8-minute attention spans and emerging reading. Use giant tactile models (jumbo teeth + brush; UV glow-gel handwashing box), puppets/mascots, sorting-hoop games (healthy snack vs sticky sugar), 2-minute action songs and bright picture stickers + a <strong>parent fridge sheet</strong> (because 6-year-olds do not do the supermarket shop!).</li>
<li><strong>Adolescents (ages 12 to 18):</strong> acutely sensitive to patronising adult lectures and peer embarrassment. Use anonymous myth-vs-fact quizzes, dramatic hands-on visualisations (spooning 14 actual cubes of sugar into a clear cup beside a 500 mL energy drink, or calculating £1,000/year spent on vapes), pair scenario cards and discreet <strong>wallet-sized QR signposting cards</strong>.</li>
<li><strong>Older adults (65+) or adults with learning disabilities:</strong> value respectful dialogue drawing on lived wisdom; print take-home guides in <strong>minimum 14–16pt bold sans-serif on matte cream card</strong> (aiding presbyopia and reducing glare), ensure quiet acoustics facing listeners (aiding presbycusis without shouting or patronising <em>elderspeak</em>!), and use Easy-Read photos where appropriate.</li>
</ul>` +
    practice(
      'Justify two resource-design adjustments you would make when adapting a hydration health-promotion leaflet originally written for 17-year-old athletes so it suits 78-year-old day-centre attendees.',
      '<p>First, <strong>sensory and visual accessibility:</strong> increase body font size to 16pt bold sans-serif with high black-on-cream contrast on non-glossy card and clear photographs of everyday mugs/soups/fruit rather than tiny dense text, accommodating age-related presbyopia and cataracts. Second, <strong>physiological and motivational framing:</strong> replace sports-electrolyte/gym messaging with content relevant to older physiology — explaining how age blunts natural thirst sensation, reassuring anxieties about bathroom trips, showing how 6 to 8 gentle drinks (including tea, milk and water) prevent dizziness, falls, constipation and urinary tract infections, and spacing reminders alongside daily tablet/TV routines.</p>'
    )
  },

  {
    order: 15,
    title: 'Activity Stage 3c: gatekeeper permissions, safeguarding and formal Risk Assessment',
    content: String.raw`
<p>Moderators inspect your Section 3 planning folder for watertight legal, ethical and safety preparation before delivery:</p>
<ol>
<li><strong>Written Gatekeeper &amp; Parental Permissions:</strong> include a formal letter/email signed by the host school principal, head of year, nursery manager or day-centre coordinator approving your lesson plan, resources and date (plus parental opt-in/allergy check letters for under-16s).</li>
<li><strong>Safeguarding &amp; UK GDPR rules:</strong> the host teacher/practitioner <strong>must remain present in the room throughout</strong> (a sixth-form student never works unsupervised behind closed doors with minors or vulnerable adults!); take <strong>zero photographs showing participants' faces</strong> (photograph only your empty display table and props before the group enters!); collect anonymous evaluation forms; and place non-judgemental helpline signposting on every handout so sensitive topics (stress, body image, smoking) never leave someone unsupported.</li>
<li><strong>Structured 5-Column Risk Assessment Table:</strong> tabulate <em>Hazard $\rightarrow$ Who might be harmed &amp; how $\rightarrow$ Existing/planned preventative controls $\rightarrow$ Risk rating (Low) $\rightarrow$ Action if incident occurs</em>, covering physical hazards (trailing laptop cables, spilt water, sharp props), biological/allergy hazards (14-allergen food tasting, sanitising shared props) and psychological hazards (avoiding weight-shaming or trauma triggers).</li>
</ol>` +
    practice(
      'You are planning a healthy-breakfast and hidden-sugars activity including a fruit-smoothie tasting for 18 Year 8 pupils. Identify three distinct hazards for your risk assessment and state the exact control measure for each.',
      '<p><strong>1. Food allergy / anaphylaxis hazard:</strong> Smoothie ingredients (berries, dairy milk, oats, cross-contact nuts) could trigger an IgE allergic reaction. <em>Control:</em> Obtain written allergy/intolerance records from school and parents 1 week ahead, exclude all nut/high-risk allergens, display a full 14-allergen card, make tasting optional, and ensure school first-aider/EpiPen protocol is on standby. <strong>2. Electrical / blade &amp; slip hazard:</strong> Sharp blender blades, trailing cable or spilt smoothie causing slips. <em>Control:</em> Pre-blend or operate a PAT-tested blender strictly behind the teacher bench out of pupil reach, tape cables away from walkways, and keep paper towels ready. <strong>3. Psychological / eating-disorder sensitivity:</strong> Calorie-counting talk can distress vulnerable pupils. <em>Control:</em> Frame messages positively around steady morning concentration, sport energy and dental health rather than body weight or dieting.</p>'
    )
  },

  {
    order: 16,
    title: 'Activity Stage 4: preparing matched Pre/Post impact and process evaluation tools',
    content: String.raw`
<p>Why does CCEA dedicate a standalone portfolio section — <strong>Preparing to evaluate</strong> — <em>before</em> you deliver your activity? Study the six-stage cycle below: if you forget to measure baseline knowledge at minute 1, you can never prove objectively how much your audience learned by minute 30!</p>` +
    figure(
      'hsc-a24-activity-planning-cycle.png',
      'Clean 2D circular flowchart of the 6-step Health Promotion Activity Cycle: 1. Select Topic and Group, 2. Set SMART Objectives, 3. Plan Methods and Risks, 4. Prepare Evaluation Tools, 5. Deliver Activity, 6. Analyse Data and Improve.',
      'Figure 4.4: The six-stage Unit A2 4 practical health promotion workflow.'
    ) + String.raw`
<h4>Triangulating three evaluation tools designed BEFORE delivery</h4>
<ul>
<li><strong>Tool 1 — Matched Pre-Activity Baseline &amp; Post-Activity Impact Check:</strong> 4 to 5 brief, anonymous objective questions (multiple-choice, True/False or picture-circling for young children) mapped <strong>1-to-1 to each SMART objective</strong>, completed before teaching starts (Part A) and repeated at the close (Part B) on the same numbered sheet so individual and group $\%$ gain is unmistakable!</li>
<li><strong>Tool 2 — Participant Process &amp; Satisfaction Feedback:</strong> 3 to 4 Likert/smiley scales rating presenter clarity, resource engagement, pace and takeaway usefulness + 1 open box (<em>"One thing that could improve this session..."</em>).</li>
<li><strong>Tool 3 — Independent Host/Teacher Observation Witness Statement:</strong> a structured rubric completed live by the supervising teacher/manager scoring your verbal/non-verbal communication, rapport, inclusivity, timing and risk control.</li>
</ul>` +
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
    order: 17,
    title: 'Activity Stage 5a: inclusive communication and real-time adaptability on delivery day',
    content: String.raw`
<p>When delivery day arrives, moderators look for evidence (via your reflective account and the host witness statement) that you facilitated with genuine person-centred communication and adapted calmly to live classroom or group dynamics:</p>
<ul>
<li><strong>Preparing the physical environment:</strong> arrive 15 minutes early to check ventilation, lighting, cable safety, prop hygiene and seating — arranging chairs in a welcoming <strong>semicircle/horseshoe or small clusters</strong> rather than formal exam rows to reduce power distance and encourage peer discussion.</li>
<li><strong>Inclusive verbal &amp; non-verbal skills:</strong> warm introduction and confidential ground rules ("no silly questions; nobody pressured to share personal habits"); clear projection, varied vocal tone, open posture, eye contact distributed around the whole room (never reading monotonically off a script!), active listening and non-judgemental praise.</li>
<li><strong>Demonstrating live practitioner adaptability:</strong> real care settings rarely run like clockwork! Document honestly how you adjusted in the moment — e.g. trimming a 5-minute slide to 2 minutes when school assembly ran late so your interactive sugar-measuring demo and post-quiz stayed unhurried, or offering paired mini-whiteboard responses when two shy participants hesitated to speak aloud.</li>
</ul>` +
    practice(
      'During a 30-minute sixth-form stress and sleep workshop, one dominant student answers every question loudly while quieter students look down at their desks. Describe two inclusive facilitation techniques you would use in the moment.',
      '<p>First, switch immediately from whole-room hands-up questioning to <strong>"think-pair-share" or anonymous mini-card responses</strong>, giving every pair 60 seconds to jot down two sleep barriers before inviting a quiet table ("Let\'s hear one idea from this side of the room that hasn\'t been shared yet") while thanking the enthusiastic student warmly. Second, circulate physically around the horseshoe using open posture and encouraging eye contact during the hands-on caffeine task so quieter learners engage comfortably in small groups without spotlight anxiety.</p>'
    )
  },

  {
    order: 18,
    title: 'Activity Stage 5b: analysing pre/post impact data and justifying concrete improvements',
    content: String.raw`
<p>In your final Section 5 write-up, avoid vague self-congratulation ("Everyone loved my poster!"). Structure a rigorous, data-driven Band 4 evaluation across four subheadings:</p>
<ol>
<li><strong>Objective-by-objective quantitative impact audit:</strong> present a side-by-side table and clustered bar chart comparing Pre-Test $\%$ vs Post-Test $\%$ against each SMART target (e.g. <em>SMART Objective 1 target 85%: rose from 31% [5/16] pre-test to 94% [15/16] post-test — fully met, +63 percentage points</em>).</li>
<li><strong>Process critique (methods, resources, venue, timing &amp; own facilitation):</strong> triangulate participant satisfaction ratings, open comments and the host teacher's observer checklist to explain <em>why</em> strong parts succeeded and <em>why</em> any weaker objective fell slightly short.</li>
<li><strong>Impact versus long-term outcome distinction:</strong> evaluate honestly that immediate post-session recall and intention do <em>not</em> guarantee sustained 6-month behaviour maintenance once participants walk back out into peer/retail environments (linking back to KAP gap, HBM barriers and Social Change!).</li>
<li><strong>Specific, justified recommendations for future delivery:</strong> propose 3 concrete upgrades directly fixing your identified weaknesses (timing splits, tactile prop improvements, 4-week follow-up retention quiz, parent/school policy link).</li>
</ol>` +
    practice(
      'After delivering a 25-minute Year 10 vaping workshop ($N = 16$), Objective 1 ("85% identify 3 chemical/nicotine harms") jumped from 38% pre-test to 94% post-test, whereas Objective 3 ("80% name two free NI cessation/support services") reached only 63% (10/16). The observer noted the final signposting slide was rushed in the last 90 seconds before the bell. Write a concise Level 4 evaluation and improvement paragraph.',
      '<p><strong>Model paragraph:</strong> Quantitative pre/post comparison confirms that Objective 1 was fully exceeded, with accurate identification of three vaping harms rising by 56 percentage points from 38% (6/16) at baseline to 94% (15/16) post-session, demonstrating that the tactile nicotine-equivalence visual and myth-buster game engaged learners effectively. Conversely, Objective 3 was only partially met at 63% (10/16 against the 80% target). Triangulating this shortfall with the host teacher observation checklist explains the cause: interactive pair discussion overran by four minutes, compressing the final Stop Smoking NI and Childline signposting slide into the closing 90 seconds as pupils packed bags. To improve future delivery, a visible timer should cap pair discussion at six minutes, and physical wallet-sized QR signposting cards should be handed out midway through the session and reinforced via a 60-second retrieval check before the post-test.</p>'
    )
  },

  {
    order: 19,
    title: 'Applied Northern Ireland case study: Callum Primary 3 UV sun-safety activity',
    content: String.raw`
<p>Walk through this complete Northern Ireland student A2 4 activity scenario to see how epidemiology, theory, allergy-safe props and pre/post evaluation lock together.</p>` +
    callout('case', 'Activity case brief: Callum (original scenario).', 'Callum, a Year 14 Single Award student in Bangor, cites NI Cancer Registry and Cancer Focus NI statistics showing skin cancer accounts for nearly one-third of all cancers diagnosed in Northern Ireland, with childhood sunburn doubling later melanoma risk. Partnering with a local primary school in May, he plans a 25-minute "Care in the Sun: Slip, Slop, Slap, Slide, Shade" activity for 16 Primary 3 pupils (aged 7). He blends Educational and Behaviour-Change approaches: (1) a 4-minute baseline picture sheet where pupils circle 5 items Leo the Lion needs at Portrush beach; (2) an interactive UV-sensitive bead experiment showing how clouds still let UV rays turn white beads purple unless shaded or coated (on a sealed zip-bag!) with SPF 30+ cream; (3) a lively "Pack the Beach Bag" relay sorting wide-brimmed hats, sunglasses, water and T-shirts vs fizzy drinks and vests; and (4) repeating the Leo beach picture check at the close plus a 3-smiley clarity sheet and a parent sun-safety fridge magnet, while the P3 teacher completes a 6-criteria observation form.') + String.raw`
<p>Notice four moderator highlights in Callum's design: (1) local NI Cancer Registry rationale timed in May; (2) concrete kinaesthetic UV beads making invisible radiation visible to 7-year-olds without dense reading; (3) smart allergy control — smearing sunscreen onto a sealed clear zip-bag rather than children's skin eliminates contact dermatitis risk completely!; and (4) sending home a <strong>parent fridge magnet</strong> bridges the child-purchasing gap.</p>` +
    practice(
      'Explain why sending home a parent sun-safety fridge magnet alongside the P3 classroom activity strengthens Callum campaign evaluation.',
      '<p>Seven-year-old Primary 3 children lack financial autonomy and purchasing power: even if 100% of pupils learn in class that SPF 30+ sunscreen and wide-brimmed hats prevent UV damage, they rely on parents or carers to buy sunscreen and pack hats for school sports day. Extending an accessible cue-to-action magnet into the family kitchen bridges the child-parent gap and addresses a major limitation of child-only classroom education.</p>'
    )
  },

  {
    order: 20,
    title: 'Annotated Band 4 portfolio extract: theoretical justification and impact evaluation',
    content: String.raw`
<p>Study the two model paragraphs below demonstrating Band 4 portfolio writing across Sections 3 and 5 of Unit A2 4.</p>` +
    callout('task', 'Portfolio writing focus (Unit A2 4 Band 4):', 'Justify theoretical approaches for a chosen target group and critically evaluate short-term impact versus wider structural determinants.') + String.raw`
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
    order: 21,
    title: 'Unit A2 4 practice questions with model guidance',
    content: String.raw`
<p>Attempt all three structured portfolio/assessment tasks below before opening the reveal boxes.</p>
<h4>Task 1: Comparing approaches to health promotion (AO1 + AO3)</h4>
<p>Contrast the Medical/Preventive approach and the Empowerment approach to health promotion, evaluating one strength and one limitation of each using Northern Ireland examples.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Clear contrast in control/philosophy, accurate NI examples, and balanced strength + limitation for both.<br><strong>Model answer:</strong> The <strong>Medical/Preventive approach</strong> is top-down and expert-led, aiming to reduce morbidity and mortality via clinical interventions such as the PHA childhood MMR/HPV immunisation programme or breast/bowel cancer screening. Its key strength is high, quantifiable effectiveness backed by epidemiological proof (near-eradication of measles/polio complications and early pre-symptomatic cancer cure); its limitation is paternalism, dependency on medical compliance (vulnerable to vaccine hesitancy) and failure to address social determinants like poverty. Conversely, the <strong>Empowerment (client-centred) approach</strong> works bottom-up, facilitating individuals or communities to identify their own health priorities and build self-efficacy, such as Sure Start peer breastfeeding groups or community Men's Sheds. Its strength is lasting intrinsic motivation, dignity and respect for lived barriers; its limitation is that outcomes take longer to materialise and are harder to quantify statistically for short-term funders.</p>`) + String.raw`
<h4>Task 2: Designing matched evaluation tools (AO2)</h4>
<p>You have planned a 30-minute hydration and home falls-prevention session for 12 older adults aged 70+ at a community luncheon club in Armagh. Design a valid, accessible Section 4 evaluation strategy.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Adapts format to older adults sensory/literacy comfort, captures baseline + post-session impact AND process feedback + observer testimony.<br><strong>Model answer:</strong> To ensure accessibility for adults aged 70+, avoid tiny-print lengthy forms: print a single-page sheet in <strong>16pt bold Arial black-on-cream matte card</strong> (reducing glare and aiding presbyopia) and read each question aloud slowly. (1) <strong>Impact tool:</strong> 4 quick True/False/Unsure items given before and after (checking daily fluid target of 6 to 8 glasses, link between mild dehydration/postural dizziness and falls, loose rug hazards, and free OT home-rail referral). (2) <strong>Process tool:</strong> 3 large-print rating scales on presenter audibility, pace and practical usefulness plus one optional verbal/written suggestion shared over tea. (3) <strong>Independent witness testimony:</strong> structured checklist completed by the luncheon-club coordinator assessing respectful communication (avoiding elderspeak), safe seating/lighting and responsiveness to questions.</p>`) + String.raw`
<h4>Task 3: Health inequalities and Making Life Better (AO3)</h4>
<p>Explain how Northern Ireland's <em>Making Life Better</em> framework seeks to reduce socio-economic health inequalities beyond HSC clinical treatment.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Connects social determinants of the NI deprivation gap to cross-departmental themes of <em>Making Life Better</em>.<br><strong>Model answer:</strong> Because clinical services treat illness only after it develops (~15 to 20% of population health variance), <em>Making Life Better</em> adopts a "whole-system, health-in-all-policies" approach targeting the structural roots of Northern Ireland's 14-year healthy-life-expectancy gap. Through Theme 1 (<em>Equipped Throughout Life</em>), targeted investment in Sure Start, Family Nurse Partnership and school readiness buffers early childhood disadvantage in the 20% most deprived wards. Through Theme 3 (<em>Creating the Conditions</em>) and Theme 5 (<em>Developing Collaboration</em>), the Department of Health partners with Communities, Housing (NIHE warmth/dampness schemes), Education and local Councils to improve Decent Homes, benefit uptake and safe green spaces, alongside Theme 2 (<em>Empowering Healthy Living</em>) PHA stop-smoking and nutrition hubs.</p>`)
  },

  {
    order: 22,
    title: 'Retrieval recap and bridge to Unit A2 5',
    content: String.raw`
<p>You have mastered all 22 pages of Unit A2 4 (Public Health and Health Promotion). Check your active recall on the ten prompts below before moving to Unit A2 5.</p>
<h4>10-point active recall check</h4>
<p>(a) Distinguish primary, secondary and tertiary disease prevention with one NI example each. (b) Name the five approaches in Ewles and Simnett's framework plus the Fear Arousal trade-off. (c) What are the three overlapping spheres in Tannahill's (1985) model and the four quadrants in Beattie's (1991) typology? (d) Name Northern Ireland's overarching strategic public health framework and lead regional agency. (e) Approximately how large is the Healthy Life Expectancy gap between NI's most and least deprived quintiles? (f) What does each letter of SMART stand for? (g) Distinguish process evaluation, impact evaluation and long-term outcome evaluation. (h) Why must you administer a baseline check before delivering your activity? (i) Name the perceptions in Becker's Health Belief Model. (j) List the five stages in Prochaska and DiClemente's Transtheoretical Model.</p>` +
    details('Show the answers', `<p>(a) Primary prevents onset (HPV vaccine); Secondary detects early asymptomatic disease via screening (bowel FIT / breast mammogram); Tertiary limits complications in established illness (cardiac/pulmonary rehab). (b) Medical/preventive, Behaviour change, Educational, Empowerment, Social change; Fear Arousal grabs attention fast but causes defensive avoidance unless paired with high self-efficacy. (c) Tannahill: Health education, Disease prevention, Health protection. Beattie: Health persuasion, Legislative action, Personal counselling, Community development. (d) <em>Making Life Better</em>; led operationally by the Public Health Agency (PHA). (e) Roughly 12 to 14 years of healthy life expectancy. (f) Specific, Measurable, Achievable, Relevant/Realistic, Time-bound. (g) Process = delivery quality/engagement; Impact = immediate knowledge/attitude/skill gain; Outcome = long-term behaviour/morbidity shift months/years later. (h) To measure prior baseline knowledge so post-test gains prove genuine learning from your session. (i) Perceived susceptibility, perceived severity, perceived benefits minus barriers, cues to action and self-efficacy. (j) Pre-contemplation -> Contemplation -> Preparation -> Action -> Maintenance (with Relapse as a learning loop).</p>`) + String.raw`
<p>In <strong>Unit A2 5 (Supporting the Family)</strong>, we examine changing family structures in Northern Ireland, sociological debates, how families care for vulnerable members, statutory and voluntary family support services, and the impact of poverty, domestic abuse, substance misuse, breakdown, chronic illness and bereavement.</p>`
  }
];