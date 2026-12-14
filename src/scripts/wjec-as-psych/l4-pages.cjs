/*
 * WJEC AS Psychology: Unit 1: Psychology: Past to Present
 * Lesson 4: The Cognitive Approach: Assumptions, Therapies and Loftus & Palmer (1974)
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Opening the Black Box: The Cognitive Revolution of the 1950s',
    content: String.raw`<p>For nearly forty years (1913 to the mid-1950s), radical behaviourists insisted that psychologists must never talk about attention, expectations or memory imagery because the mind was an unobservable "black box". Yet during the Second World War, radar operators staring at screens for hours began missing enemy aircraft blips even when rewards were high, and in the 1950s computer scientists built programmable electronic machines that took symbolic inputs, transformed them using stored rules, and produced intelligent outputs. Psychologists such as <strong>George Miller (1956)</strong>, <strong>Donald Broadbent (1958)</strong> and <strong>Ulric Neisser (1967)</strong> asked a transformative question: if engineers can map the internal processing rules of a silicon computer from its inputs and outputs, why can psychologists not infer the internal mental processes of the human mind with the exact same experimental precision?</p>
<p>That insight launched the <strong>cognitive approach</strong> (from the Latin <em>cognoscere</em>, "to know"). In WJEC AS Unit 1, your study of the cognitive approach covers:</p>
<ul>
<li><strong>Three core assumptions:</strong> (1) the <em>computer analogy</em> (information processing), (2) <em>internal mental processes</em> studied scientifically via inference, and (3) <em>schemas</em>.</li>
<li><strong>Relationship formation:</strong> partner schemas, self-expansion and cognitive cost-benefit appraisal.</li>
<li><strong>Therapies:</strong> Aaron Beck <em>Cognitive Behavioural Therapy (CBT)</em> and Albert Ellis <em>Rational Emotive Behaviour Therapy (REBT)</em>.</li>
<li><strong>Classic evidence:</strong> <strong>Elizabeth Loftus and John Palmer (1974)</strong> <em>Reconstruction of automobile destruction</em> (both Experiment 1 and Experiment 2).</li>
<li><strong>Evaluation and comparison:</strong> rigorous lab inference, CBT success and soft determinism weighed against machine reductionism and artificial tasks.</li>
</ul>` +
    figure(
      'as-psych-l4-p1-inference.png',
      'Three-step 2D textbook diagram of Scientific Inference in Cognitive Psychology: 1. Controlled Stimulus Input -> 2. Inferred Mental Process (Attention and Memory) -> 3. Measured Behavioural Output.',
      'Opening the mental black box scientifically: cognitive psychologists manipulate inputs and measure outputs to infer internal mental operations.'
    ) + checkpoint(
      'How does the cognitive approach study internal mental processes if thoughts cannot be observed directly with the naked eye?',
      [
        { label: 'By abandoning laboratory experiments and relying purely on Freudian dream symbolism', correct: false, feedback: 'Not quite. Cognitive psychologists reject unfalsifiable dream symbolism and rely on controlled laboratory experiments.' },
        { label: 'By manipulating observable stimulus inputs in controlled experiments, measuring behavioural outputs (such as reaction time or recall errors), and making scientific inferences about the mental steps in between', correct: true, feedback: 'Spot on! Scientific inference from controlled input-output experiments (for example, inferring memory distortion from verb changes in Loftus and Palmer, 1974) is the methodological hallmark of cognitive psychology.' },
        { label: 'By assuming no internal mental processes exist between stimulus and response', correct: false, feedback: 'Not quite. Ignoring internal mediation is the radical behaviourist S-to-R stance, which cognitive psychology overturned.' },
        { label: 'By performing prefrontal psychosurgery on healthy volunteers', correct: false, feedback: 'Not quite. Psychosurgery is a rare last-resort biological treatment, not a cognitive research method.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Assumptions 1 and 2: The Computer Analogy and Internal Mental Processes',
    content: String.raw`<p>Study the upper panel of the textbook diagram below: notice how the cognitive approach places an active processing engine squarely between environmental input and behavioural output.</p>` +
    figure(
      'as-psych-l4-cognitive.png',
      '2D textbook diagram showing (1) the Computer Information-Processing Model (Input from environment -> Internal Mental Processing including Attention, Schemas and Memory -> Output behaviour and recall) and (2) a horizontal bar chart of Loftus and Palmer (1974) Experiment 1 mean speed estimates: Smashed 40.8 mph, Collided 39.3 mph, Bumped 38.1 mph, Hit 34.0 mph, Contacted 31.8 mph.',
      'Top: the cognitive information-processing pipeline. Bottom: mean speed estimates across the five critical verbs in Loftus and Palmer (1974) Experiment 1.'
    ) +
    String.raw`<h4>1. The Computer Analogy (Information-Processing Model)</h4>
<p>Cognitive psychologists compare the human mind to a digital computer across three parallel stages:</p>
<ol>
<li><strong>Input:</strong> Just as a keyboard, microphone or camera feeds raw data into a computer, human sensory organs (eyes, ears, skin) detect environmental energy and transduce it into neural signals.</li>
<li><strong>Processing (Encoding, Storage and Manipulation):</strong> Just as a computer CPU runs software algorithms on data held in RAM and hard-drive storage, the mind selectively attends to input, encodes it into symbolic codes, compares it against stored knowledge in Short-Term and Long-Term Memory (Atkinson and Shiffrin, 1968), and manipulates it to make decisions. Crucially, both systems have <strong>limited processing capacity</strong> (Miller, 1956 showed short-term memory holds roughly $7 \pm 2$ chunks before bottlenecking!).</li>
<li><strong>Output:</strong> Just as a screen or printer displays processed output, the person produces spoken language, a test answer or motor action.</li>
</ol>
<p>Notice the hardware-software distinction: the physical brain and neurones are the <strong>hardware</strong> (studied by biological psychologists), whereas cognitive psychology studies the mental <strong>software</strong> (the rules and representations running on that brain).</p>
<h4>2. Internal Mental Processes</h4>
<p>Rather than reacting reflexively to stimuli, humans actively interpret reality through <strong>perception, selective attention, working memory, language comprehension and problem-solving</strong>. Two students can receive the exact same exam grade of a B (identical stimulus input): one appraises it as a triumph and celebrates, while the other appraises it as a disaster and despairs. It is our internal cognitive appraisal, not the raw stimulus alone, that governs emotion and action.</p>` +
    practice(
      'Explain one clear similarity and one important difference between the human mind and a digital computer.',
      '<p><strong>Similarity:</strong> Both take external inputs, encode them into symbolic representations, store and retrieve information across short-term working memory and long-term storage with finite processing capacity, and generate measurable outputs. <strong>Difference:</strong> Unlike a digital computer that retrieves stored files with 100% literal accuracy and feels zero emotion, human memory is reconstructive and prone to schema distortion, and human cognition is powerfully shaped by anxiety, motivation, fatigue and social context.</p>'
    )
  },

  {
    order: 3,
    title: 'Assumption 3: Schemas and Reconstructive Memory',
    content: String.raw`<p>Walk into a restaurant you have never visited before in Belfast or Cardiff. Even though you have never seen that room in your life, you already know whether to wait for a menu, roughly what order dishes arrive in, and that you must pay before walking out. How do you know all that instantly? Because you possess a mental <strong>restaurant schema</strong>!</p>
<h4>What Is a Schema?</h4>
<p>Introduced by Jean Piaget (1926) and Sir Frederic Bartlett (1932), a <strong>schema</strong> is an organised mental packet or framework of beliefs, expectations and knowledge about an object, person, role (<em>role schema</em>), event sequence (<em>event script</em>) or oneself (<em>self-schema</em>), built up from past experience and culture.</p>
` + figure(
      'as-psych-l4-p3-schemas.png',
      '2D textbook diagram of How Mental Schemas Operate: Stored Mental Schema (Past Knowledge and Expectations) branching into Adaptive Shortcut (Fast Filtering and Prediction) and Reconstructive Distortion (Schema-Consistent False Recall).',
      'Dual nature of cognitive schemas: rapid cognitive economy in familiar settings paired with reconstructive memory distortions (Bartlett, 1932; Brewer and Treyens, 1981).'
    ) + String.raw`<h4>Why Schemas Are Both Essential Shortcuts and Dangerous Traps</h4>
<ul>
<li><strong>Adaptive benefit (cognitive economy):</strong> Every second, millions of sensory bits hit our retinas and eardrums. Schemas let us filter out irrelevant background noise, interpret ambiguous situations rapidly and predict what will happen next without mental overload.</li>
<li><strong>Distortion cost (stereotypes and reconstructive memory):</strong> When real events do not match our schema, we unconsciously twist perception and memory to make them fit! In <strong>Bartlett (1932)</strong> classic study <em>The War of the Ghosts</em>, English undergraduates read a Native American folk tale containing unfamiliar supernatural elements and canoes. On repeated recall, participants shortened the story, changed <em>"canoes"</em> to <em>"boats"</em> and <em>"hunting seals"</em> to <em>"fishing"</em> (<strong>assimilation</strong> to British cultural schemas), and invented logical links to explain puzzling ghosts (<strong>rationalisation</strong>).</li>
</ul>
<p>Similarly, Brewer and Treyens (1981) asked participants to wait for 35 seconds inside an academic office that contained expected items (desk, chair, typewriter) and unexpected items (a skull, pliers), but deliberately contained <strong>no books</strong>. Tested unexpectedly outside, <strong>30% of participants falsely recalled seeing books</strong> in the office because their "academic office schema" filled in the missing detail!</p>` + checkpoint(
      'In Brewer and Treyens (1981), why did nearly a third of participants vividly remember seeing books in an academic office that actually contained zero books?',
      [
        { label: 'Because their pre-existing "office schema" supplied expected items during memory reconstruction, creating a schema-consistent false memory', correct: true, feedback: 'Spot on! Schemas guide both encoding and retrieval: when gaps exist in memory, the mind reconstructs plausible details from its stored schema rather than playing back a literal video recording.' },
        { label: 'Because books acted as an unconditioned stimulus paired with a loud steel bar', correct: false, feedback: 'Not quite. Loud steel bars belong to Watson and Rayner (1920) classical conditioning.' },
        { label: 'Because the researchers injected fluorodeoxyglucose before participants entered the office', correct: false, feedback: 'Not quite. FDG-PET injections belong to Raine et al. (1997).' },
        { label: 'Because participants repressed childhood trauma about libraries into their unconscious Id', correct: false, feedback: 'Not quite. Unconscious repression belongs to the psychodynamic approach.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Applying Cognitive Assumptions to Relationship Formation',
    content: String.raw`<p>How do cognitive schemas and internal appraisals shape who we fall for and whether a fledgling romance blossoms or fizzles out? Three crisp cognitive mechanisms give you full marks on WJEC relationship questions.</p>
` + figure(
      'as-psych-l4-p4-relationships.png',
      'Three-stage 2D textbook diagram of Cognitive Models of Attraction: 1. Partner Schema (Halo Effect and Trait Match) -> 2. Filter Theory (Demographic and Value Similarity) -> 3. Social Exchange (Rewards Minus Costs Appraisal).',
      'Cognitive mechanisms guiding romantic attraction and commitment from initial partner-schema matching to social-exchange appraisal.'
    ) + String.raw`<h4>1. Partner Schemas and Relational Schemas (Baldwin, 1992)</h4>
<p>From childhood observations, past relationships and cultural media, each person constructs an ideal <strong>partner schema</strong> (expected attributes of a desirable partner, such as warmth, dry humour or ambition) alongside a <strong>relational script</strong> (how first dates, messaging pace and commitment milestones ought to unfold). When we meet someone new, we rapidly match incoming cues against our partner schema:</p>
<ul>
<li>A close match triggers positive cognitive appraisal, selective attention toward their best qualities (the <strong>halo effect</strong>, Dion et al., 1972: "what is beautiful is good"), and schema-driven optimism.</li>
<li>However, rigid negative <strong>self-schemas</strong> ("I am unlovable") or mistrustful relational schemas lead individuals to misinterpret an innocent two-hour delay in replying to a text as deliberate rejection, sabotaging relationship formation through <strong>hostile or anxious attribution bias</strong>!</li>
</ul>
<h4>2. Cognitive Appraisal of Similarity and Filter Theory (Kerckhoff and Davis, 1962)</h4>
<p>In Kerckhoff and Davis (1962) <strong>Filter Theory</strong>, prospective partners pass through sequential cognitive filters: first <em>social demography</em> (proximity and background), second <strong>similarity of attitudes and values</strong> (cognitive validation that our worldview makes sense, reducing cognitive dissonance), and third <em>complementarity of emotional needs</em>.</p>
<h4>3. Social Exchange and Equity Appraisal (Thibaut and Kelley, 1959)</h4>
<p>Like an internal information processor, individuals mentally weigh expected <strong>rewards</strong> (companionship, humour, shared interests) minus <strong>costs</strong> (arguments, travel effort, lost freedom) against their internal <strong>Comparison Level (CL)</strong>—a schema-based benchmark of what they believe they deserve based on past relationships—and their <strong>Comparison Level for Alternatives ($\text{CL}_{\text{alt}}$)</strong>. When appraised profit exceeds both benchmarks, commitment deepens.</p>` +
    practice(
      'Explain how a negative self-schema and relational schema could hinder a person from forming a new romantic relationship even when a prospective partner behaves warmly.',
      '<p>Schemas act as cognitive filters guiding attention, interpretation and memory. If someone holds a negative self-schema ("I am boring and unworthy") paired with a mistrustful relational schema ("partners inevitably lose interest"), they will selectively attend to ambiguous cues (such as a partner looking tired after work), appraise warm compliments sceptically as mere politeness, and recall minor awkward moments while overlooking signs of genuine affection—leading them to withdraw defensively before the relationship can establish.</p>'
    )
  },

  {
    order: 5,
    title: 'Cognitive Therapy 1: Aaron Beck Cognitive Behavioural Therapy (CBT)',
    content: String.raw`<p>If depression and anxiety are maintained not by events themselves, but by distorted schemas and biased internal appraisals, then therapy can relieve distress by teaching the client to inspect and test their own thoughts like a scientist! Psychiatrist <strong>Aaron Beck (1967, 1979)</strong> noticed that depressed patients systematically viewed reality through a <strong>Negative Cognitive Triad</strong>—automatic bleak beliefs about:</p>
<ol>
<li><strong>The Self</strong> ("I am worthless and defective")</li>
<li><strong>The World / Others</strong> ("Everyone judges me harshly and demands too much")</li>
<li><strong>The Future</strong> ("Nothing will ever get better; I am bound to fail")</li>
</ol>
<p>These triad beliefs are sustained by systematic <strong>cognitive distortions</strong> such as <em>catastrophising</em> (turning one bad mock test into lifelong ruin), <em>all-or-nothing (dichotomous) thinking</em> ("Anything less than an A* means I am stupid"), and <em>arbitrary inference</em> (jumping to bleak conclusions without evidence).</p>
` + figure(
      'as-psych-l4-p5-beck-cbt.png',
      '2D textbook diagram of Beck Cognitive Triad and CBT showing the Negative Cognitive Triad triangle (Negative View of Self, Negative View of World, Negative View of Future) on the left and CBT Intervention Steps (1. Thought Diary -> 2. Socratic Reality Testing -> 3. Behavioural Experiment) on the right.',
      'Aaron Beck (1979) Negative Cognitive Triad paired with the three collaborative empiricism stages of Cognitive Behavioural Therapy.'
    ) + String.raw`<h4>Main Components of Beck CBT (Collaborative Empiricism)</h4>
<ul>
<li><strong>1. Assessment and thought-catching (dysfunctional thought diaries):</strong> Over 10 to 20 structured weekly sessions, client and therapist work as equals. Between sessions, the client records upsetting situations, the <strong>Negative Automatic Thought (NAT)</strong> that flashed through their mind, and the resulting emotion intensity ($0\text{–}100\%$).</li>
<li><strong>2. Cognitive restructuring (Socratic questioning / reality testing):</strong> The therapist gently asks evidence-based questions: <em>"What objective facts support that thought? What facts contradict it? If your best friend got 62% on one test, would you call them a total failure?"</em> Together they craft a balanced, realistic appraisal.</li>
<li><strong>3. Behavioural activation and behavioural experiments:</strong> To prove the new belief in real life (the "B" in CBT!), the client carries out graded <strong>homework tasks</strong>—for example, scheduling pleasurable activities they had stopped doing, or speaking once in a seminar to test their catastrophic prediction ("Everyone will laugh at me") against real behavioural data ("Two classmates nodded and smiled").</li>
</ul>`
  },

  {
    order: 6,
    title: 'Cognitive Therapy 2: Albert Ellis REBT, Plus Evaluating Cognitive Therapies',
    content: String.raw`<p>Your second WJEC cognitive therapy option is <strong>Rational Emotive Behaviour Therapy (REBT)</strong>, pioneered by <strong>Albert Ellis (1957, 1962)</strong>. While Beck uses gentle collaborative questioning, Ellis uses direct, vigorous logical confrontation structured around his famous <strong>ABCDE Model</strong>:</p>
<ul>
<li><strong>A (Activating Event):</strong> An objective external event occurs (e.g. a friend walks past on the high street without waving back).</li>
<li><strong>B (Beliefs):</strong> How the client interprets A—either <em>rationally</em> ("Perhaps she didn't have her glasses on") or via rigid, absolutist <strong>irrational beliefs</strong> ("musturbation": <em>"Everyone MUST approve of me at all times; if she ignored me, I am repulsive!"</em>).</li>
<li><strong>C (Consequences):</strong> Emotional and behavioural outcomes (healthy mild disappointment from rational B versus crushing clinical depression and social withdrawal from irrational B).</li>
<li><strong>D (Disputing):</strong> The REBT therapist actively challenges irrational beliefs using three types of dispute: <strong>Empirical disputing</strong> (<em>"Where is the factual proof she saw you?"</em>), <strong>Logical disputing</strong> (<em>"Does it logically follow from one person being busy that nobody likes you?"</em>), and <strong>Pragmatic disputing</strong> (<em>"How is clinging to this 'must' rule helping your life right now?"</em>).</li>
<li><strong>E (Effective New Philosophy):</strong> Replacing rigid demands ("must/have to") with flexible preferences ("I would prefer friends to wave, and I can cope calmly when they miss me"), reinforced with <em>shame-attacking</em> behavioural homework!</li>
</ul>
` + figure(
      'as-psych-l4-p6-ellis-rebt.png',
      'Five-step 2D textbook flowchart of Albert Ellis ABCDE Model (REBT): A: Activating Event -> B: Irrational Belief -> C: Emotional Distress -> D: Active Disputing -> E: Rational Philosophy.',
      'Albert Ellis (1962) ABCDE sequence in Rational Emotive Behaviour Therapy: vigorous disputing transforms rigid must beliefs into flexible rational preferences.'
    ) + String.raw`<h4>Evaluating CBT and REBT (Effectiveness and Ethical Considerations)</h4>
<ul>
<li><strong>Strong clinical and long-term effectiveness:</strong> March et al. (2007) followed <strong>327 depressed adolescents</strong> across 36 weeks comparing CBT alone (81% response), fluoxetine SSRI alone (81% response) and combined CBT + SSRI (86% response): CBT matched antidepressant medication without drug side effects! Better still, Hollon et al. (2005) showed patients who recovered via CBT had <strong>significantly lower relapse rates</strong> over the following year than patients withdrawn from SSRIs, because CBT teaches enduring self-therapy skills (leading UK NICE guidelines to recommend CBT as first-line treatment for mild-to-moderate depression and anxiety).</li>
<li><strong>Limitations of effectiveness:</strong> CBT/REBT require active concentration, literacy and homework motivation—severely depressed or acutely psychotic patients often need SSRI stabilisation before they can engage. Moreover, Simons et al. (1995) and Lewis and Lewis (2016) note that if a client lives in genuine poverty, domestic abuse or bullying, their bleak thoughts may be <strong>accurate realism ("depressive realism", Alloy and Abramson, 1979)</strong> rather than irrational distortions!</li>
<li><strong>Ethical considerations (client blame and therapist directiveness):</strong> Locating distress entirely inside the client "faulty" thinking risks <strong>blaming the victim</strong> while ignoring structural injustice. In REBT specifically, Ellis confrontational disputing can feel invalidating or coercive if the therapist lacks warmth, potentially damaging fragile self-esteem.</li>
</ul>` + checkpoint(
      'In Albert Ellis REBT (ABCDE model), a therapist asks a client: "Where is the factual real-world evidence that failing one driving test proves you will never succeed at anything?" Which specific form of disputing is the therapist using?',
      [
        { label: 'Empirical disputing (testing whether the belief matches objective factual evidence)', correct: true, feedback: 'Spot on! Asking for factual real-world proof is empirical disputing; testing whether a conclusion follows sensibly from a premise is logical disputing; asking whether the belief is helpful is pragmatic disputing.' },
        { label: 'Reciprocal inhibition via progressive muscle relaxation', correct: false, feedback: 'Not quite. Reciprocal inhibition belongs to Wolpe (1958) systematic desensitisation.' },
        { label: 'Dreamwork secondary elaboration', correct: false, feedback: 'Not quite. Secondary elaboration belongs to Freudian dream analysis.' },
        { label: 'Presynaptic serotonin reuptake inhibition', correct: false, feedback: 'Not quite. That is the synaptic mechanism of SSRI antidepressants.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Classic Evidence: Loftus and Palmer (1974) Context and Experiment 1',
    content: String.raw`<p>Your compulsory WJEC Unit 1 classic study for the cognitive approach is <strong>Elizabeth Loftus and John Palmer (1974)</strong>: <em>Reconstruction of automobile destruction: an example of the interaction between language and memory</em>. Notice right away a vital fact that wins marks: Loftus and Palmer (1974) actually consists of <strong>TWO laboratory experiments</strong>—and Experiment 2 was specifically designed to solve an ambiguity left open by Experiment 1!</p>
<h4>Background and Overall Aim</h4>
<p>Courts around the world treat confident eyewitnesses as human video cameras who simply "play back" stored memories of crimes and crashes. Grounded in Bartlett (1932) schema theory of reconstructive memory, Loftus and Palmer aimed to test whether subtle changes in the wording of a <strong>leading post-event question</strong> (varying a single verb) systematically distort witnesses numerical speed estimates and—crucially—actually alter their underlying memory representation of the event.</p>
` + figure(
      'as-psych-l4-p7-loftus-exp1.png',
      'Three-card 2D textbook diagram of Loftus and Palmer (1974) Experiment 1: 1. Sample and Stimuli (45 Students Watch 7 Crash Clips) -> 2. Critical Verb IV (Smashed, Collided, Bumped, Hit, Contacted) -> 3. Mean Speed DV (40.8 mph down to 31.8 mph).',
      'Experimental design of Loftus and Palmer (1974) Experiment 1 isolating how a single post-event verb shifts eyewitness speed estimates.'
    ) + String.raw`<h4>Experiment 1: Sample, Independent-Groups Design and Procedure</h4>
<ul>
<li><strong>Participants:</strong> <strong>45 American university students</strong> divided into 5 equal groups of $n = 9$ (<strong>independent groups design</strong>).</li>
<li><strong>Procedure:</strong> All 45 participants watched <strong>7 short film clips of traffic accidents</strong> (ranging from 5 to 30 seconds, borrowed from Evergreen Safety Council driver-education films; four staged crashes had true measured speeds of 20, 30, 30 and 40 mph). After each clip, participants wrote a free account of what happened and answered a questionnaire containing one critical leading question:
<p style="margin:0.6rem 0;padding:0.6rem 0.9rem;background:#f1f5f9;border-radius:0.4rem;"><em>"About how fast were the cars going when they <strong>[VERB]</strong> each other?"</em></p></li>
<li><strong>Independent Variable (IV):</strong> The single verb inserted into that question across the 5 groups: <strong>smashed, collided, bumped, hit, or contacted</strong>.</li>
<li><strong>Dependent Variable (DV):</strong> Participants mean estimated speed in miles per hour (mph).</li>
</ul>
<h4>Experiment 1 Quantitative Findings</h4>
<table style="width:100%;border-collapse:collapse;margin:0.9rem 0;font-size:0.94rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.55rem;text-align:left;">Critical Verb (IV)</th>
<th style="padding:0.55rem;text-align:left;">Mean Speed Estimate (DV)</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:0.55rem;font-weight:600;">Smashed</td><td style="padding:0.55rem;font-weight:700;color:#1d4ed8;">40.8 mph</td></tr>
<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:0.55rem;font-weight:600;">Collided</td><td style="padding:0.55rem;">39.3 mph</td></tr>
<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:0.55rem;font-weight:600;">Bumped</td><td style="padding:0.55rem;">38.1 mph</td></tr>
<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:0.55rem;font-weight:600;">Hit</td><td style="padding:0.55rem;">34.0 mph</td></tr>
<tr><td style="padding:0.55rem;font-weight:600;">Contacted</td><td style="padding:0.55rem;font-weight:700;color:#0f766e;">31.8 mph</td></tr>
</tbody>
</table>
<p>First notice a cool baseline observation: people are surprisingly poor at judging vehicle speeds overall (on the four staged crashes of 20, 30, 30 and 40 mph, average estimates across clips were 37.7, 36.2, 39.7 and 36.1 mph!). Second, changing one word shifted mean estimates by a full <strong>$9.0\text{ mph}$</strong> ($40.8 - 31.8 = 9.0\text{ mph}$), statistically significant at $p < 0.005$!</p>` +
    practice(
      'Pause like a researcher: Loftus and Palmer proposed TWO competing explanations for why "smashed" produced higher mph numbers in Experiment 1. Can you distinguish "response-bias" from "memory-alteration"?',
      '<p><strong>1. Response-bias explanation:</strong> The verb <em>smashed</em> did NOT actually change the witness visual memory of the crash; rather, because people struggle to guess exact speeds, they felt uncertain and used the dramatic verb <em>smashed</em> as a conversational cue biasing them to pick a higher number on the answer sheet. <strong>2. Memory-alteration (reconstructive) explanation:</strong> Hearing <em>smashed</em> activated a "severe high-speed crash schema" that integrated with the original film trace, genuinely rewriting their stored memory so they now remembered a more violent crash! Experiment 2 was designed specifically to decide between those two hypotheses.</p>'
    )
  },

  {
    order: 8,
    title: 'Loftus and Palmer (1974): Experiment 2 and Core Conclusions',
    content: String.raw`<p>How could Loftus and Palmer test whether the verb <em>smashed</em> actually altered the witness stored memory trace rather than merely nudging a number guess? Simple: wait a full week and ask whether they saw <strong>broken glass</strong>—when in reality there was <strong>zero broken glass</strong> in the film!</p>
<h4>Experiment 2: Sample, Design and Two-Part Procedure</h4>
<ul>
<li><strong>Participants:</strong> <strong>150 new university students</strong> randomly allocated into <strong>3 independent groups of $n = 50$ each</strong>.</li>
<li><strong>Part 1 (Day 1):</strong> All 150 participants watched a single <strong>1-minute film</strong> containing a <strong>4-second multiple-car accident</strong>, then answered a questionnaire:
  <ul>
  <li><strong>Group 1 ($n = 50$, "Smashed"):</strong> <em>"About how fast were the cars going when they <strong>smashed</strong> into each other?"</em> (Mean speed estimate: <strong>$10.46\text{ mph}$</strong>).</li>
  <li><strong>Group 2 ($n = 50$, "Hit"):</strong> <em>"About how fast were the cars going when they <strong>hit</strong> each other?"</em> (Mean speed estimate: <strong>$8.00\text{ mph}$</strong>).</li>
  <li><strong>Group 3 ($n = 50$, Control):</strong> were <strong>not asked about vehicle speed at all</strong>!</li>
  </ul>
</li>
<li><strong>Part 2 (One week later, without viewing the film again!):</strong> All 150 participants returned and answered 10 questions about the accident, containing one neutral critical Yes/No question (#9): <strong><em>"Did you see any broken glass?"</em></strong> (Remember: there was NO broken glass in the film!)</li>
</ul>
` + figure(
      'as-psych-l4-p8-loftus-exp2.png',
      '2D textbook bar chart of Loftus and Palmer (1974) Experiment 2 False Broken-Glass Recall one week later: Smashed Group 32% (16/50), Hit Group 14% (7/50), and Control Group 12% (6/50).',
      'Experiment 2 broken-glass findings one week after viewing the crash clip: hearing smashed more than doubled false memories of non-existent broken glass.'
    ) + String.raw`<h4>Experiment 2 Quantitative Findings</h4>
<table style="width:100%;border-collapse:collapse;margin:0.9rem 0;font-size:0.94rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.55rem;text-align:left;">Response to "Did you see any broken glass?"</th>
<th style="padding:0.55rem;text-align:left;">Smashed ($n=50$)</th>
<th style="padding:0.55rem;text-align:left;">Hit ($n=50$)</th>
<th style="padding:0.55rem;text-align:left;">Control ($n=50$)</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.55rem;font-weight:600;">Yes (False memory of broken glass!)</td>
<td style="padding:0.55rem;font-weight:700;color:#dc2626;">16 (32%)</td>
<td style="padding:0.55rem;">7 (14%)</td>
<td style="padding:0.55rem;">6 (12%)</td>
</tr>
<tr>
<td style="padding:0.55rem;font-weight:600;">No (Accurate)</td>
<td style="padding:0.55rem;">34 (68%)</td>
<td style="padding:0.55rem;">43 (86%)</td>
<td style="padding:0.55rem;">44 (88%)</td>
</tr>
</tbody>
</table>
<h4>Conclusions: Two Kinds of Information Merge Into One Memory</h4>
<p>More than <strong>twice as many</strong> participants in the <em>smashed</em> condition ($32\%$) falsely "remembered" seeing non-existent broken glass compared with <em>hit</em> ($14\%$) or <em>control</em> ($12\%$, $\chi^2$ significant at $p < 0.025$). Loftus and Palmer concluded that eyewitness memory is synthesized from <strong>two sources</strong>: (1) original perceptual information gathered during the event itself, and (2) <strong>external post-event information</strong> supplied afterwards (such as a police officer leading verb). Over time, these two sources integrate into a <strong>single reconstructed memory representation</strong>, activating a "high-speed smash schema" complete with shattered glass that the witness cannot separate from what they originally saw!</p>` + checkpoint(
      'In Experiment 2 of Loftus and Palmer (1974), what percentage of participants in the "smashed" group falsely reported seeing broken glass one week later, compared with the "hit" and control groups?',
      [
        { label: '32% (16/50) in "smashed", versus 14% (7/50) in "hit" and 12% (6/50) in the control group', correct: true, feedback: 'Spot on! Because the Yes/No broken-glass question one week later contained no leading verb itself, the jump from 12%/14% to 32% supported the memory-alteration (reconstructive schema) hypothesis over pure response bias.' },
        { label: '86% in "smashed", versus 4.5% in the control group', correct: false, feedback: 'Careful! 86% vs 4.5% comes from Bowlby (1944) maternal separation study, not Loftus and Palmer (1974).' },
        { label: '100% in "smashed", versus 0% in "hit" and 0% in control', correct: false, feedback: 'Not quite. Notice critically that 34 out of 50 (68%) in the "smashed" group still accurately answered "No", a helpful nuance for evaluation!' },
        { label: '40.8% in "smashed" versus 31.8% in "contacted"', correct: false, feedback: 'Watch your units! 40.8 mph and 31.8 mph were the mean speed estimates in Experiment 1, not broken-glass percentages in Experiment 2.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Evaluating Loftus and Palmer (1974): Methodology, Ethics and Social Implications',
    content: String.raw`<p>Evaluate Loftus and Palmer (1974) across internal control, ecological validity, population bias, ethics and real-world legal impact.</p>
` + figure(
      'as-psych-l4-p9-loftus-eval.png',
      'Four-card 2D textbook grid Evaluating Loftus and Palmer (1974): 1. High Lab Control (Standardised Crash Clips), 2. Artificial Setting (Low Emotional Stress), 3. Student Sample (Young Drivers Only), and 4. Police Reform (Cognitive Interview).',
      'Balancing high laboratory control and policing reform against ecological-validity challenges from real-life crime witnesses (Yuille and Cutshall, 1986).'
    ) + String.raw`<h4>1. Methodological Strengths and Weaknesses</h4>
<ul>
<li><strong>High internal validity and replicability:</strong> Standardised film clips, identical questionnaire layouts and random/controlled allocation isolated the single critical verb (IV) from extraneous background variables, proving a direct cause-and-effect link between post-event language and memory reconstruction.</li>
<li><strong>Low ecological validity and lack of emotional consequence:</strong> Watching silent driver-safety film clips in a safe university classroom carries zero personal shock, adrenaline or judicial gravity! When <strong>Yuille and Cutshall (1986)</strong> interviewed <strong>13 real-life eyewitnesses</strong> to an actual fatal gun-shop shooting in Vancouver five months after the crime—deliberately inserting two misleading questions (including a smashed/hit panel check)—witnesses proved <strong>remarkably accurate and resistant to leading questions</strong>, suggesting emotional arousal in real trauma strengthens central memory encoding! Furthermore, Foster et al. (1994) found lab participants gave far more accurate identifications when told their testimony would be used in a real criminal trial rather than an academic exercise (<strong>consequentiality</strong>).</li>
<li><strong>Unrepresentative student sample:</strong> All 195 participants ($45 + 150$) were young American psychology undergraduates—who were inexperienced drivers (less skilled at estimating mph than experienced motorists or traffic police) and unusually practiced at spotting psychological experiment tricks (<em>demand characteristics</em>).</li>
<li><strong>Notice the 68% accuracy nuance:</strong> Even in the "smashed" group of Experiment 2, <strong>34 out of 50 (68%) correctly answered "No"</strong> to broken glass, showing post-event wording biases a substantial minority rather than overwriting everyone memory!</li>
</ul>
<h4>2. Ethical Considerations and Social Implications</h4>
<ul>
<li><strong>Relatively mild ethical costs:</strong> Brief deception by omission (hiding the true memory-distortion aim) was necessary to prevent demand characteristics and was resolved via debriefing; watching short driver-education crashes posed minimal psychological harm beyond everyday television.</li>
<li><strong>Transformative social and economic implications for policing and justice:</strong> Loftus and Palmer proved well-meaning police officers can inadvertently contaminate crucial witness memories with a single leading word ("Did you see <em>the</em> knife?"). Directly inspired by this research, UK police forces replaced confrontational questioning with the <strong>PEACE interviewing model</strong> and Geiselman et al. (1985) <strong>Cognitive Interview</strong>, while the UK <strong>Devlin Report (1976)</strong> and <strong>Turnbull Guidelines</strong> prohibited convicting defendants on uncorroborated single-eyewitness identification alone—saving innocent lives from wrongful imprisonment and saving taxpayers millions in miscarriage-of-justice compensation!</li>
</ul>`
  },

  {
    order: 10,
    title: 'Evaluating the Cognitive Approach as a Whole',
    content: String.raw`<p>Synthesise the overall strengths and limitations of the cognitive approach for high-tariff Unit 1 evaluation questions.</p>
` + figure(
      'as-psych-l4-p10-eval.png',
      '2D textbook comparison diagram Evaluating the Cognitive Approach: Core Strengths (Controlled Lab Inference, Effective CBT and Police Reform, Soft Determinism Agency) versus Core Limitations (Machine Reductionism, Neglects Human Emotion, Artificial Lab Tasks).',
      'Core evaluative strengths and limitations of the cognitive approach for WJEC Unit 1 essays.'
    ) + String.raw`<h4>Major Strengths of the Cognitive Approach</h4>
<ul>
<li><strong>Scientific rigour combined with mental depth:</strong> Unlike behaviourism (which threw out the mind to stay scientific) and psychoanalysis (which studied the mind unscientifically), cognitive psychology applies controlled experimental manipulation, reaction-time measurement and cognitive neuroscience (pairing cognitive tasks with fMRI/PET!) to study thought objectively.</li>
<li><strong>Practical real-world impact across society:</strong> Spawned gold-standard <strong>CBT/REBT</strong> therapies, transformed police eyewitness interviewing (Cognitive Interview), improved aviation cockpit design and classroom revision science (retrieval practice and Dual Coding), and laid foundations for modern Artificial Intelligence.</li>
<li><strong>Soft determinism:</strong> Unlike the fatalistic hard determinism of biological, psychodynamic and behaviourist psychology, cognitive psychology adopts <strong>soft determinism</strong> (James, 1890; Bandura, 1986): while schemas and past experiences constrain our automatic thoughts, human beings retain conscious executive capacity to reflect, reality-test and choose rational alternatives!</li>
</ul>
<h4>Major Weaknesses of the Cognitive Approach</h4>
<ul>
<li><strong>Machine reductionism:</strong> Comparing human beings to silicon computers overlooks the central role of human <strong>emotion, bodily arousal, social belonging and unconscious motivation</strong>. For example, Loftus (1979) <em>weapon focus</em> effect shows acute fear narrows human attention onto a gun barrel—something an unfeeling laptop CPU never experiences!</li>
<li><strong>Over-reliance on artificial laboratory tasks:</strong> Memorising nonsense syllables, waiting in staged offices or watching 4-second crash clips often lacks mundane realism and ecological validity when extrapolated to emotionally charged real-world events (Yuille and Cutshall, 1986).</li>
<li><strong>Describes "how" rather than "why" at a root biological/developmental level:</strong> Identifying irrational Negative Automatic Thoughts in depression tells us <em>how</em> depressive thinking operates today, yet leaves unanswered <em>why</em> one person developed negative schemas while their sibling did not without integrating biological genetics or childhood attachment.</li>
</ul>` + checkpoint(
      'What is meant by "machine reductionism" as a criticism of the cognitive approach?',
      [
        { label: 'Claiming that human thoughts are controlled exclusively by prefrontal psychosurgery machines', correct: false, feedback: 'Not quite. Psychosurgery belongs to the biological approach.' },
        { label: 'Oversimplifying human psychology by comparing the mind to a cold, logical information-processing computer while neglecting emotion, motivation and social context', correct: true, feedback: 'Spot on! Computers do not get anxious in exams, fall in love or distort memories out of fear—so reducing human thought purely to cold input-CPU-output processing misses vital emotional influences.' },
        { label: 'Arguing that humans have zero internal mental processes between stimulus and response', correct: false, feedback: 'Not quite. Denying internal mental processes is environmental/stimulus-response reductionism in radical behaviourism.' },
        { label: 'Reducing all personality differences to inherited alleles on chromosome 11', correct: false, feedback: 'Not quite. Explaining behaviour solely via alleles is genetic/biological reductionism.' }
      ]
    )
  },

  {
    order: 11,
    title: 'Comparing the Cognitive Approach Across Unit 1',
    content: String.raw`<p>Keep these crisp synoptic bridges ready for Unit 1 comparison essays:</p>` +
    figure(
      'as-psych-approaches-spectrum.png',
      '2D textbook spectrum placing all five WJEC Unit 1 psychological approaches along the Scientific Rigour continuum from Objective Lab Science (Biological, Behaviourist, Cognitive) through Positive Psychology to Subjective Clinical Interpretation (Psychodynamic).',
      'Comparing Cognitive psychology across the five WJEC Unit 1 approaches on scientific inference, determinism and clinical application.'
    ) + String.raw`
<ul>
<li><strong>Cognitive vs Behaviourist:</strong> Both champion laboratory experiments and combine smoothly in <strong>CBT</strong> (cognitive restructuring + behavioural experiments!). However, Cognitive opens the mental "black box" via inference and schemas, embraces <em>interactionism</em> (innate information-processing architecture shaped by experiential schemas) rather than pure blank-slate nurture, and holds <strong>soft determinism</strong> rather than Skinnerian hard environmental determinism.</li>
<li><strong>Cognitive vs Biological:</strong> Modern <strong>cognitive neuroscience</strong> marries the two (mapping where working memory and schemas run on fMRI hardware!). Yet pure Cognitive focuses on functional mental software (modifiable via talking CBT) rather than deterministic neurochemistry (modified passively via SSRIs).</li>
<li><strong>Cognitive vs Psychodynamic:</strong> Both recognise mental representations outside immediate awareness (unconscious schemas vs repressed Id wishes!), yet Cognitive tests schemas via falsifiable lab experiments (Loftus and Palmer, 1974) and present-focused 12-week CBT rather than unfalsifiable childhood dream symbolism.</li>
<li><strong>Cognitive vs Positive:</strong> Closest neighbours! Positive psychology grew partly out of Martin Seligman cognitive work on <em>learned helplessness</em> and <em>learned optimism</em>, and <strong>Mindfulness-Based Cognitive Therapy (MBCT)</strong> directly blends cognitive decentering with positive mindfulness—though Positive focuses on cultivating flourishing strengths in everyone rather than fixing faulty distortions in illness.</li>
</ul>`
  },

  {
    order: 12,
    title: 'Worked Quantitative Practice: Analysing Loftus and Palmer Data',
    content: String.raw`<p>WJEC examiners regularly test basic quantitative reasoning alongside classic studies. Work through this step-by-step calculation based on Loftus and Palmer (1974) data.</p>` +
    callout('task', 'Worked Quantitative Example:', 'In Experiment 1 of Loftus and Palmer (1974), the mean speed estimate for "smashed" was 40.8 mph and for "contacted" was 31.8 mph. Calculate the percentage increase in mean speed estimate from "contacted" to "smashed" to 1 decimal place, and check Experiment 2 broken-glass odds.') +
    String.raw`<div class="worked-example">
<p><span class="step-number">1</span><strong>Identify the baseline ("from") value and new ("to") value:</strong> We are calculating percentage increase <em>from</em> "contacted" ($31.8\text{ mph}$) <em>to</em> "smashed" ($40.8\text{ mph}$).</p>
<p><span class="step-number">2</span><strong>Calculate the absolute difference:</strong>
$$\text{Difference} = 40.8 - 31.8 = 9.0\text{ mph}$$</p>
<p><span class="step-number">3</span><strong>Divide by the original baseline ("contacted" = $31.8$) and multiply by $100$:</strong>
$$\text{Percentage increase} = \frac{9.0}{31.8} \times 100 = 0.283018... \times 100 = 28.3\%\text{ (to 1 d.p.)}$$</p>
<p><span class="step-number">4</span><strong>Check Experiment 2 broken-glass ratio:</strong> In Experiment 2 ($n = 50$ per group), $16$ participants in "smashed" vs $6$ in "control" answered "Yes":
$$\frac{16}{50} \times 100 = 32\% \quad\text{versus}\quad \frac{6}{50} \times 100 = 12\%$$
That is $\frac{16}{6} \approx 2.67$ times as many false broken-glass memories when a single verb changed one week earlier!</p>
</div>` +
    practice(
      String.raw`In Experiment 2 of Loftus and Palmer (1974), 150 participants took part across 3 equal groups. How many participants across ALL THREE groups combined accurately answered "No" to seeing broken glass, and what percentage of the total sample ($N = 150$) is that (to 1 d.p.)?`,
      String.raw`<p><strong>Step 1:</strong> Sum the "No" responses across the three groups of 50: $34\text{ (smashed)} + 43\text{ (hit)} + 44\text{ (control)} = 121\text{ participants}$ (check: $16 + 7 + 6 = 29\text{ Yes}$, and $150 - 29 = 121$).<br><strong>Step 2:</strong> Express as a percentage of $N = 150$: $\frac{121}{150} \times 100 = 80.666...\% = \mathbf{80.7\%}$ (to 1 d.p.). Notice how useful that figure is in evaluation: $80.7\%$ of the total sample resisted reporting false broken glass!</p>`
    )
  },

  {
    order: 13,
    title: 'Worked Clinical Application: CBT versus REBT on an Unseen Case',
    content: String.raw`<p>Practise distinguishing Beck CBT from Ellis REBT when presented with an unseen student stem.</p>` +
    callout('case', 'Scenario:', 'Rhodri, aged 17, received a C grade on his first AS Geography essay. Since that day, he has stopped putting his hand up in class, stopped revising, and tells his tutor: "Getting a C proves I am completely thick. Every single piece of work I hand in MUST be an A, otherwise there is no point trying and my future is ruined."') +
    String.raw`` + figure(
      'as-psych-l4-p13-cbt-vs-rebt.png',
      '2D textbook comparison diagram contrasting Beck CBT Approach (Negative Cognitive Triad, Collaborative Socratic Style, Behavioural Experiments) with Ellis REBT Approach (ABCDE Irrational Beliefs, Direct Logical Disputing, Effective New Philosophy).',
      'Side-by-side clinical comparison of Aaron Beck collaborative CBT and Albert Ellis confrontational ABCDE REBT.'
    ) + String.raw`<h4>Applying Both Cognitive Therapies</h4>
<ul>
<li><strong>Beck CBT formulation and intervention:</strong> Rhodri exhibits Beck <strong>Negative Cognitive Triad</strong>—self (<em>"I am completely thick"</em>), world/work (<em>"there is no point trying"</em>) and future (<em>"my future is ruined"</em>)—fuelled by <em>all-or-nothing thinking</em> and <em>catastrophising</em>. A CBT therapist would ask Rhodri to keep a thought diary, use gentle <strong>Socratic reality-testing</strong> (<em>"What grades did you achieve at GCSE that contradict 'completely thick'? Does one early AS essay determine your final summer grade?"</em>), and set a <strong>behavioural experiment</strong> (asking one question in Geography class and submitting one redrafted paragraph to test whether his grade improves).</li>
<li><strong>Ellis REBT (ABCDE) intervention:</strong> Here <strong>A</strong> = receiving a C grade; <strong>B</strong> = irrational "musturbatory" belief (<em>"Every piece of work MUST be an A"</em>); <strong>C</strong> = giving up revision and classroom avoidance. An REBT therapist would directly <strong>Dispute (D)</strong> B logically (<em>"How does getting one C logically make you 'completely thick'?"</em>) and pragmatically (<em>"Is demanding perfection helping you revise, or is it guaranteeing lower marks?"</em>) to build an <strong>Effective new philosophy (E)</strong>: <em>"I would prefer an A, and a C on my first AS essay simply shows me which exam technique to practise next."</em></li>
</ul>`
  },

  {
    order: 14,
    title: 'WJEC Unit 1 Worked Exam Question on Loftus and Palmer (1974)',
    content: String.raw`<p>Study how to weave both Experiment 1 and Experiment 2 into a tight, high-scoring WJEC answer.</p>` +
    callout('case', 'Exam-Style Question (8 marks):', 'Describe the procedures and findings of Loftus and Palmer (1974) study into eyewitness testimony, and state what the researchers concluded about human memory. [8 marks]') +
    String.raw`<h4>Model Full-Mark Response [8/8]</h4>
<p>In Experiment 1, Loftus and Palmer used an independent-groups laboratory experiment with 45 student participants split into five groups of nine. All participants watched seven short driver-education film clips of car crashes (5 to 30 seconds long) and completed a questionnaire containing one critical question: <em>"About how fast were the cars going when they [verb] each other?"</em> The independent variable was the verb: <em>smashed, collided, bumped, hit</em> or <em>contacted</em>. Mean speed estimates decreased systematically with verb intensity: <strong>40.8 mph</strong> (smashed), <strong>39.3 mph</strong> (collided), <strong>38.1 mph</strong> (bumped), <strong>34.0 mph</strong> (hit) and <strong>31.8 mph</strong> (contacted).</p>
<p>To test whether the verb merely biased number guessing or genuinely altered stored memory, Experiment 2 showed 150 new students a 1-minute film containing a 4-second crash across three equal groups ($n=50$): asked speed with <em>smashed</em> (mean 10.46 mph), asked speed with <em>hit</em> (mean 8.00 mph), or not asked speed at all (control). Returning one week later without re-watching the clip, participants were asked <em>"Did you see any broken glass?"</em>—though none existed in the film. Significantly more participants in the <em>smashed</em> group falsely reported seeing broken glass (<strong>16/50 = 32%</strong>) than in <em>hit</em> (<strong>7/50 = 14%</strong>) or <em>control</em> (<strong>6/50 = 12%</strong>). Loftus and Palmer concluded that memory is actively reconstructive rather than a literal recording: post-event verbal information integrates with original perceptual traces via schemas to form a single altered memory representation.</p>`
  },

  {
    order: 15,
    title: 'Lesson 4 Retrieval Summary and Bridge to the Positive Approach',
    content: String.raw`<p>Four Unit 1 approaches mastered! Review your cognitive checklist before completing AS Unit 1 with the Positive Approach in Lesson 5:</p>
<ul>
<li><strong>Three Core Assumptions:</strong> (1) <em>Computer analogy</em> (input $\rightarrow$ capacity-limited encoding/storage/manipulation $\rightarrow$ output; hardware vs software), (2) <em>Internal mental processes</em> (perception, attention, memory studied scientifically via experimental inference), and (3) <em>Schemas</em> (organised mental frameworks enabling rapid interpretation while causing reconstructive distortions: Bartlett, 1932; Brewer and Treyens, 1981).</li>
<li><strong>Relationship Formation:</strong> Partner/relational schemas (Baldwin, 1992), halo effect, Kerckhoff and Davis (1962) similarity filter, and Thibaut and Kelley (1959) cognitive cost-reward comparison levels.</li>
<li><strong>Therapies:</strong> <em>Beck CBT</em> (Negative Cognitive Triad, thought diaries, collaborative Socratic reality-testing + behavioural experiments) and <em>Ellis REBT</em> (ABCDE model disputing irrational "musts" empirically, logically and pragmatically; March et al., 2007 & Hollon et al., 2005 low relapse vs client-blame ethics & depressive realism).</li>
<li><strong>Classic Study:</strong> <strong>Loftus and Palmer (1974)</strong>: Exp 1 ($N=45$, 7 clips, 5 verbs: 40.8 to 31.8 mph) + Exp 2 ($N=150$, 1 clip, 1 week delay, broken glass: 32% smashed vs 14% hit vs 12% control); Yuille and Cutshall (1986) real-crime critique & PEACE / Cognitive Interview legal reform.</li>
</ul>` + checkpoint(
      'Final Lesson 4 mastery check: Why was Experiment 2 essential in Loftus and Palmer (1974) rather than stopping after Experiment 1?',
      [
        { label: 'Because Experiment 1 found zero difference in mph estimates across the five verbs', correct: false, feedback: 'Not quite. Experiment 1 found a highly significant 9.0 mph gap from 31.8 mph ("contacted") to 40.8 mph ("smashed").' },
        { label: 'Because Experiment 1 alone could not separate simple numerical response-bias guessing from genuine schema-driven alteration of the underlying memory trace', correct: true, feedback: 'Brilliant! Asking a neutral Yes/No question about non-existent broken glass a full week later showed that "smashed" had genuinely rewritten many witnesses stored representation of the crash.' },
        { label: 'Because Experiment 1 failed to use university student participants', correct: false, feedback: 'Not quite. Both Experiment 1 (N=45) and Experiment 2 (N=150) used American university students.' },
        { label: 'Because Experiment 2 used real-life armed robbery witnesses in Vancouver', correct: false, feedback: 'Careful! Real-life gun-shop witnesses in Vancouver was Yuille and Cutshall (1986), used to evaluate Loftus and Palmer ecological validity!' }
      ]
    )
  }
];