/*
 * WJEC AS Psychology: Unit 2 Section B: Research Methods
 * Lesson 9: Research Methods 1: Hypotheses, Methodologies, Experimental Designs, Sampling and Ethics
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Thinking Like a Psychological Researcher: Aims, Variables and Operationalisation',
    content: String.raw`<p>Welcome to the practical engine room of <strong>WJEC AS Unit 2 Section B</strong>! Over half the marks in Unit 2 test your ability to design studies, critique flawed procedures, write watertight hypotheses and solve novel unseen research scenarios. Let us start with the single skill that earns—or drops!—more marks than any other on WJEC papers: <strong>operationalisation</strong>.</p>
<h4>Aims vs Variables vs Operationalisation</h4>
<ul>
<li><strong>Aim:</strong> A broad general statement of what the researcher intends to investigate (e.g. <em>"To investigate whether caffeine affects student memory."</em>).</li>
<li><strong>Independent Variable (IV):</strong> The variable the researcher systematically manipulates (or that varies naturally across groups) to observe its effect.</li>
<li><strong>Dependent Variable (DV):</strong> The outcome variable the researcher measures to see if changing the IV made a difference.</li>
<li><strong>Operationalisation:</strong> Defining both the IV and DV in <strong>exact, observable, measurable numerical or categorical units</strong> so another scientist could replicate the study identically!</li>
</ul>` +
    callout('misconception', 'How NOT to lose half your hypothesis marks:', 'Writing "Participants who drink coffee will have better memory than those who do not" scores only 1 out of 3 marks because NEITHER variable is operationalised! Operationalised version: "Participants who drink 200 mg of caffeine in 250 ml of water 20 minutes before testing will recall significantly more words out of a 20-word list in 2 minutes than participants who drink 250 ml of plain water."') + checkpoint(
      'Which statement shows BOTH the Independent Variable (IV) and Dependent Variable (DV) fully operationalised?',
      [
        { label: 'Students who get more sleep will feel much happier at sixth-form college', correct: false, feedback: 'Too vague! Neither "more sleep" nor "much happier" states how it is manipulated or measured.' },
        { label: 'Sixth-form students who sleep 8 hours the night before a test will score higher out of 30 on a timed 15-minute maths test than students who sleep 4 hours', correct: true, feedback: 'Spot on! IV is operationalised (8 hours vs 4 hours of sleep) and DV is operationalised (score out of 30 on a timed 15-minute maths test).' },
        { label: 'Sleep causes intelligence to improve', correct: false, feedback: 'That is an unoperationalised general claim, not a testable operationalised variable statement.' },
        { label: 'To investigate the relationship between tiredness and attention', correct: false, feedback: 'That is a research aim rather than an operationalised variable pair.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Deciding on a Research Question: Directional, Non-Directional and Null Hypotheses',
    content: String.raw`<p>Once you have operationalised your IV and DV (or your two co-variables in a correlation!), WJEC expects you to write the exact type of <strong>hypothesis</strong> requested in the stem—and justify why you chose directional vs non-directional!</p>
` + figure(
      'as-psych-l9-hypotheses.png',
      '2D textbook diagram summarising Psychological Hypotheses (Null, Directional One-Tailed, and Non-Directional Two-Tailed) alongside Independent Groups, Repeated Measures, and Matched Pairs designs.',
      'Choosing between directional, non-directional and null hypotheses alongside core experimental design structures.'
    ) + String.raw`<h4>1. Alternative / Experimental Hypotheses ($H_1$)</h4>
<ul>
<li><strong>Directional (One-Tailed) Hypothesis:</strong> States the <strong>exact direction</strong> of the predicted difference or correlation (e.g. <em>higher, faster, more errors, positive correlation</em>).
  <ul><li><em>When to use it:</em> <strong>ONLY when previous published psychological research or established theory already points clearly in one direction!</strong></li>
  <li><em>Experimental example:</em> "Participants asked speed using the verb <em>smashed</em> will estimate a higher mean speed in mph than participants asked using the verb <em>contacted</em>."</li>
  <li><em>Correlational example:</em> "There will be a significant positive correlation between hours spent revising (recorded in a weekly study log) and mock exam score (percentage out of 100)."</li></ul>
</li>
<li><strong>Non-Directional (Two-Tailed) Hypothesis:</strong> Predicts that a significant difference or relationship <strong>will exist</strong>, without specifying which group will score higher or whether the correlation is positive or negative.
  <ul><li><em>When to use it:</em> When <strong>no prior research exists</strong> on the topic, OR when previous studies have produced <strong>contradictory/mixed results</strong>!</li>
  <li><em>Experimental example:</em> "There will be a significant difference in the number of words recalled out of 20 between participants revising in silence and participants revising while listening to classical music."</li></ul>
</li>
</ul>
<h4>2. The Null Hypothesis ($H_0$)</h4>
<p>Every scientific test starts by trying to disprove a <strong>Null Hypothesis ($H_0$)</strong>: a precise, operationalised statement that there is <strong>NO real difference</strong> (or <strong>NO correlation</strong>) between the variables, and that any observed difference is due <strong>solely to chance</strong>! Example: <em>"There will be no significant difference in mean number of words recalled out of 20 between participants drinking 200 mg of caffeine and participants drinking plain water; any difference observed will be due to chance."</em></p>` +
    practice(
      'Notice a vital exam distinction: why must you write "difference" in an experimental hypothesis and "relationship / correlation" in a correlational hypothesis?',
      '<p>Experiments compare two or more conditions of an IV to test for a <strong>difference</strong> in the DV, whereas correlations measure two continuous co-variables across one group without manipulating conditions to test for a linear <strong>relationship (association / correlation)</strong>. Writing "difference" in a correlational hypothesis—or "correlation" in an experimental hypothesis—loses marks immediately on WJEC papers!</p>'
    )
  },

  {
    order: 3,
    title: 'Extraneous Variables, Confounding Variables, Demand Characteristics & Investigator Effects',
    content: String.raw`<p>Why do researchers obsess over controlled procedures? Because unwanted variables can sneak in and ruin internal validity:</p>
<ul>
<li><strong>Extraneous Variable (EV):</strong> Any nuisance variable other than the IV that <em>could</em> affect the DV randomly if left uncontrolled (e.g. noisy roadworks outside during testing, differing room temperature, participant eyesight). Good researchers spot EVs beforehand and hold them constant!</li>
<li><strong>Confounding Variable:</strong> An extraneous variable that actually <strong>varies systematically alongside the IV</strong>—for instance, testing Group A (caffeine) at 9:00 am when fresh and Group B (water) at 4:30 pm when exhausted! Now you cannot tell whether caffeine or time-of-day caused higher recall!</li>
<li><strong>Participant Variables:</strong> Individual differences between participants (IQ, age, prior anxiety, memory span).</li>
<li><strong>Situational Variables:</strong> Environmental features of the testing context (lighting, noise, instructions, temperature).</li>
<li><strong>Demand Characteristics (Orne, 1962):</strong> Cues in the procedure that allow participants to guess the researcher hypothesis—leading them either to act helpfully to confirm it (the <em>"good participant" effect</em>) or deliberately sabotage it (the <em>"screw-you" effect</em>)! <em>Control:</em> <strong>single-blind design</strong> (participants do not know which condition they are in, e.g. identical-tasting decaf placebo vs caffeinated coffee) or mild distractor tasks.</li>
<li><strong>Investigator Effects (Rosenthal, 1966):</strong> Unconscious or conscious ways the researcher own expectations influence results—such as smiling more warmly at the experimental group or scoring ambiguous behaviours generously (remember Bowlby, 1944!). <em>Control:</em> <strong>double-blind design</strong> (neither participant nor data-collecting researcher knows which condition each person is in!) plus written <strong>standardised instructions</strong>.</li>
</ul>`
  },

  {
    order: 4,
    title: 'Methodologies 1: The Four Types of Experiment and Location of Research',
    content: String.raw`<p>WJEC specifies both <strong>Methodologies</strong> and <strong>Location of research</strong>. Compare all four experimental methods cleanly:</p>
` + figure(
      'as-psych-l9-methods-overview.png',
      'Four-card 2D textbook overview of Psychological Research Methods: Experiments (IV/DV Control vs Ecological Validity), Observations (Naturalistic vs Reactivity), Self-Report (Internal Beliefs vs Social Desirability), and Developmental Designs.',
      'Overview of the major psychological research methodologies and their signature trade-offs.'
    ) + String.raw`<table style="width:100%;border-collapse:collapse;margin:0.8rem 0;font-size:0.86rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.5rem;text-align:left;">Experiment Type</th>
<th style="padding:0.5rem;text-align:left;">Location & Who Sets the IV?</th>
<th style="padding:0.5rem;text-align:left;">Key Strength</th>
<th style="padding:0.5rem;text-align:left;">Key Limitation</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">1. Laboratory Experiment</td>
<td style="padding:0.5rem;">Controlled artificial setting; researcher manipulates IV & randomly allocates (e.g. Loftus & Palmer, 1974).</td>
<td style="padding:0.5rem;">Highest control over EVs $\rightarrow$ strong cause-and-effect internal validity & easy replication.</td>
<td style="padding:0.5rem;">Artificial setting/tasks risk low ecological validity & high demand characteristics.</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">2. Field Experiment</td>
<td style="padding:0.5rem;">Real-world natural environment (hospital, street, subway); researcher STILL manipulates IV (e.g. Hofling et al., 1966).</td>
<td style="padding:0.5rem;">High ecological validity & low demand characteristics (participants rarely know they are studied!).</td>
<td style="padding:0.5rem;">Harder to control extraneous variables (weather, passers-by) & lack of informed consent ethics!</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">3. Natural Experiment</td>
<td style="padding:0.5rem;">Real-world or lab; <strong>nature/society</strong> varies the IV (e.g. before vs after TV arrived on St Helena, Charlton, 2000; Romanian institutional adoption).</td>
<td style="padding:0.5rem;">Allows study of events completely unethical or impossible to manipulate artificially!</td>
<td style="padding:0.5rem;">No random allocation $\rightarrow$ confounding variables reduce causal certainty; rare one-off events cannot be replicated.</td>
</tr>
<tr>
<td style="padding:0.5rem;font-weight:700;">4. Quasi-Experiment</td>
<td style="padding:0.5rem;">Lab or field; IV is a <strong>pre-existing innate/fixed characteristic</strong> of participants (age, sex, NGRI murderer vs non-murderer in Raine, 1997).</td>
<td style="padding:0.5rem;">Can run under controlled lab conditions (e.g. PET scanner) on pre-existing groups.</td>
<td style="padding:0.5rem;">Cannot randomly allocate someone to be male/female or have schizophrenia $\rightarrow$ pre-existing confounds remain!</td>
</tr>
</tbody>
</table>` + checkpoint(
      'A psychologist compares reaction times inside a university laboratory between 30 teenagers aged 16 and 30 retired adults aged 70. Which specific type of experiment is this, and why?',
      [
        { label: 'A laboratory true experiment, because it took place inside a university lab', correct: false, feedback: 'Aha—watch that classic WJEC trap! Location alone does NOT decide whether an experiment is true or quasi: ask whether participants could be randomly allocated to the IV!' },
        { label: 'A quasi-experiment, because even though the DV is measured in a controlled lab, the IV (participant age: 16 vs 70) is a pre-existing characteristic that cannot be randomly assigned', correct: true, feedback: 'Top-grade methodological precision! Whenever the IV is a pre-existing trait of the person (age, biological sex, clinical diagnosis), no random allocation is possible, making it a quasi-experiment even inside a laboratory.' },
        { label: 'A field experiment, because elderly people live in the community', correct: false, feedback: 'Not quite. Testing took place in a university laboratory and age was not manipulated by the researcher.' },
        { label: 'A covert participant observation', correct: false, feedback: 'Not quite. Measuring lab reaction times across two age groups is a quasi-experiment.' }
      ]
    )
  },

  {
    order: 5,
    title: 'Methodologies 2: Observational Techniques and Sampling Behaviour',
    content: String.raw`<p>When researchers want to record what people <em>actually do</em> rather than what they claim on questionnaires, they use <strong>observational methods</strong> across three key design choices:</p>
<ul>
<li><strong>Naturalistic vs Controlled observation:</strong> Observing children in their real school playground (<em>naturalistic</em>—high ecological validity, low control) versus inside Ainsworth Strange Situation room with two-way mirrors (<em>controlled</em>—standardised triggers, lower everyday realism, like Milgram 1963).</li>
<li><strong>Covert vs Overt observation:</strong> In <em>covert</em> observation, participants are unaware they are being watched (eliminates <strong>reactivity / Hawthorne effect</strong>, yet raises privacy/consent ethics unless in a public space!); in <em>overt</em> observation, they know and consent, risking unnatural best-behaviour reactivity.</li>
<li><strong>Participant vs Non-Participant observation:</strong> In <em>participant</em> observation, the researcher joins the group (e.g. Rosenhan, 1973 pseudopatients inside psychiatric wards—deep insider insight, yet risks losing objectivity/"going native"); in <em>non-participant</em> observation, the researcher stays separate at a distance or behind video.</li>
</ul>
<h4>Structured Observations: Behavioural Categories, Event Sampling & Time Sampling</h4>
<p>To collect reliable quantitative observational data, researchers operationalise an umbrella construct like "playground aggression" into mutually exclusive, observable <strong>behavioural categories</strong> on a tally grid (e.g. <em>pushing with hands, kicking, snatching toy, shouting insult</em>—never vague "looking angry"!), then choose a recording rule:</p>
<ul>
<li><strong>Event sampling:</strong> Tallying <em>every single time</em> a target behaviour occurs across the whole 30-minute break. <em>Best for:</em> infrequent behaviours (so rare events are never missed), though exhausting if behaviour happens constantly!</li>
<li><strong>Time sampling:</strong> Recording what a target child is doing at fixed intervals (e.g. every 30 seconds for 20 minutes). <em>Best for:</em> busy, frequent behaviours (reduces observer overload), though behaviours occurring <em>between</em> 30-second ticks are missed (unrepresentative if intervals are too wide)!</li>
</ul>`
  },

  {
    order: 6,
    title: 'Methodologies 3: Self-Reports (Questionnaires & Interviews)',
    content: String.raw`<p>Only the person themselves can directly report their private beliefs, dreams or happiness (Myers and Diener, 1995)—making <strong>self-report methods</strong> indispensable:</p>
<h4>1. Questionnaires: Open vs Closed Questions</h4>
<ul>
<li><strong>Closed questions</strong> (Yes/No, multiple choice, 1-to-5 Likert scales, semantic differentials): yield <strong>quantitative data</strong> that is rapid to score, easy to graph and compare statistically across thousands of respondents, yet force oversimplified choices that may miss why a respondent feels that way (<em>forced-choice frustration</em>).</li>
<li><strong>Open questions</strong> (<em>"Describe how you felt on your first morning at sixth form..."</em>): yield rich, unexpected <strong>qualitative data</strong> with higher depth validity, yet are slow to code, harder to compare statistically and skipped by hurried respondents.</li>
<li><strong>Writing clean questionnaire items (avoiding flaws!):</strong> Avoid <em>leading questions</em> (Loftus & Palmer!), <em>double-barrelled questions</em> (<em>"Do you enjoy psychology and find statistics easy?"</em>), <em>technical jargon</em>, <em>emotive language</em> and <em>acquiescence ("yea-saying") bias</em> (include reverse-scored items!).</li>
</ul>
<h4>2. Interviews: Structured, Semi-Structured and Unstructured</h4>
<ul>
<li><strong>Structured interview:</strong> Fixed pre-set script of questions asked in identical order with zero deviation (high replicability and inter-interviewer reliability, easy training, zero flexibility to probe interesting answers).</li>
<li><strong>Semi-structured interview:</strong> Core schedule of set questions plus freedom to ask follow-up <em>probing questions</em> tailored to the interviewee replies (e.g. Bowlby, 1944; Kohlberg, 1968—ideal balance of comparability and depth!).</li>
<li><strong>Unstructured (clinical) interview:</strong> Open topic conversation guided by the interviewee's answers (rich idiographic discovery, high risk of <em>interviewer bias</em> and <strong>social desirability bias</strong> face-to-face).</li>
</ul>` +
    practice(
      'Identify TWO distinct design flaws in this questionnaire item and rewrite it cleanly: "Don\'t you agree that irresponsible parents who use harsh conditioned naughty-steps harm toddlers\' self-esteem and creativity? [Yes / No]"',
      '<p><strong>Flaw 1 (Leading & emotive language):</strong> Starting with <em>"Don\'t you agree..."</em> and loaded words like <em>"irresponsible"</em> and <em>"harsh"</em> strongly pressures respondents to answer Yes.<br><strong>Flaw 2 (Double-barrelled question):</strong> Asks about <em>self-esteem</em> AND <em>creativity</em> in a single Yes/No item—what if a respondent thinks time-out affects one but not the other?<br><strong>Clean rewrite (5-point Likert item):</strong> <em>"To what extent do you agree or disagree with the following statement: \'Using brief time-out steps with toddlers positively supports their emotional self-esteem.\' (1 = Strongly Disagree, 2 = Disagree, 3 = Neutral, 4 = Agree, 5 = Strongly Agree)."</em></p>'
    )
  },

  {
    order: 7,
    title: 'Methodologies 4: Correlations, Case Studies and Content Analysis',
    content: String.raw`<p>Complete your methodologies toolkit with the remaining three specification methods:</p>
<h4>1. Correlational Analysis</h4>
<p>Measures the linear association between <strong>two continuous co-variables</strong> (e.g. hours of daily screen time and sleep duration in minutes) without manipulating either variable. Strengths: ethical when manipulation is harmful (e.g. smoking during pregnancy and birth weight), quick preliminary check before costly experiments, uses real-world data. Limitations: <strong>correlation NEVER proves causation</strong>—directionality may be reversed ($B \rightarrow A$ instead of $A \rightarrow B$) or an unmeasured <strong>intervening "third variable" ($C$)</strong> may drive both (e.g. hot sunshine drives both ice-cream sales AND sunburn!). Also misses curvilinear (inverted-U) relationships like Yerkes-Dodson arousal!</p>
<h4>2. Case Studies</h4>
<p>In-depth, idiographic, often longitudinal investigation of a <strong>single individual, family or small group/institution</strong> triangulating interviews, observations, psychometric tests and scans (e.g. Phineas Gage; H.M. memory amnesia; Freud Little Hans; Watson & Rayner Little Albert). Strengths: illuminates rare brain damage/syndromes impossible to create ethically, generates rich qualitative insight capable of <em>falsifying</em> sweeping universal theories! Limitations: $N=1$ prevents nomothetic generalisation, retrospective memory flaws, and researcher emotional attachment risks subjective bias.</p>
<h4>3. Content Analysis (and Thematic Analysis)</h4>
<p>An indirect observational technique for systematically analysing human communication artefacts (newspaper articles, TV adverts, diaries, Kohlberg interview transcripts, children's storybooks). To turn qualitative media into <strong>quantitative data</strong>, the researcher defines operationalised <strong>coding units</strong> (e.g. counting every time female vs male characters are shown doing housework vs leadership in 30 TV adverts); to produce <strong>qualitative themes</strong>, <em>thematic analysis</em> groups recurring patterns of meaning. Strengths: high ecological validity on real cultural texts, zero reactivity/ethical harm on public broadcasts; Limitation: coding categories reflect researcher subjectivity unless verified via two independent coders (inter-rater reliability)!</p>`
  },

  {
    order: 8,
    title: 'Experimental Designs: Independent Groups, Repeated Measures and Matched Pairs',
    content: String.raw`<p>Whenever you run an experiment, how do you allocate your participants across Condition 1 and Condition 2? Study the verified textbook diagram below comparing all three experimental designs side by side.</p>` +
    figure(
      'as-psych-l9-designs.png',
      '2D textbook diagram comparing three Experimental Designs: 1. Independent Groups (Sample randomly split into Group A Condition 1 vs Group B Condition 2: no order effects, but participant variables differ), 2. Repeated Measures (Single Sample completes Condition 1 then Condition 2 with ABBA Counterbalancing: controls participant variables, but risks order effects), and 3. Matched Pairs (Sample pre-tested, matched pairs formed, pair split into Condition 1 and Condition 2: no order effects and reduces participant variables, but time-consuming).',
      'The three experimental designs in psychological research, showing participant allocation alongside the signature strength, signature threat and control remedy for each.'
    ) +
    String.raw`<h4>How to Fix Each Design's Signature Weakness!</h4>
<ul>
<li><strong>Independent Groups Design</strong> (different participants in each condition, e.g. Loftus & Palmer, 1974):
  <ul><li><em>Strengths:</em> Zero <strong>order effects</strong> (no practice, boredom or fatigue carry-over); harder to guess the aim (lower demand characteristics); same word list/film can be used in both conditions!</li>
  <li><em>Weakness:</em> <strong>Participant variables</strong> (what if Group A happens to have sharper memories than Group B?) + needs twice as many participants!</li>
  <li><em>Remedy:</em> <strong>Random allocation</strong> (names in a hat / random number generator) distributes participant differences evenly by chance.</li></ul>
</li>
<li><strong>Repeated Measures Design</strong> (every participant completes <em>both</em> Condition A and Condition B):
  <ul><li><em>Strengths:</em> <strong>100% eliminates participant variables</strong> (each person acts as their own baseline control!) and requires half as many participants!</li>
  <li><em>Weakness:</em> <strong>Order effects</strong> (getting better on Trial 2 through <em>practice</em>, or worse through <em>fatigue/boredom</em>), higher demand characteristics, and needs two equivalent (not identical!) memory lists so participants do not already know List 1!</li>
  <li><em>Remedy:</em> <strong>Counterbalancing (ABBA):</strong> Half the sample completes <strong>Condition A then Condition B</strong>, while the other half completes <strong>Condition B then Condition A</strong>! Note carefully: counterbalancing does <em>not</em> prevent order effects from occurring, it balances them equally across both conditions so neither condition gets an unfair advantage!</li></ul>
</li>
<li><strong>Matched Pairs Design</strong> (different participants pre-tested on key variables—IQ, age, schizophrenia as in Raine et al., 1997; or identical twins!—paired up, and one member of each pair randomly assigned to Condition A and Condition B):
  <ul><li><em>Strengths:</em> Zero order effects, low demand characteristics, AND minimizes participant variables!</li>
  <li><em>Weakness:</em> Time-consuming and expensive pre-testing, matching is never 100% identical (even MZ twins have unique experiences), and if one twin drops out you lose <em>both</em> members of the pair!</li></ul>
</li>
</ul>` + checkpoint(
      'Why do researchers use counterbalancing in a repeated measures experiment, and what does counterbalancing actually achieve?',
      [
        { label: 'It stops participants from ever getting tired or practised during the second task', correct: false, feedback: 'Watch that phrasing! Counterbalancing cannot stop an individual human from feeling tired on their second test; instead, it distributes fatigue/practice equally across both conditions!' },
        { label: 'Half the sample completes Condition A then B while half completes Condition B then A, ensuring order effects (practice or fatigue) affect both conditions equally rather than biasing one condition', correct: true, feedback: '100% textbook precision! Balancing order effects symmetrically across Condition A and Condition B protects internal validity.' },
        { label: 'It matches identical twins across independent groups', correct: false, feedback: 'Matching twins belongs to a matched-pairs design rather than repeated measures counterbalancing.' },
        { label: 'It hides the researcher identity via double-blind coding', correct: false, feedback: 'Double-blind controls investigator effects, whereas counterbalancing controls order effects.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Participants: Target Populations and Seven Sampling Techniques',
    content: String.raw`<p>Researchers want to draw conclusions about a broad <strong>target population</strong> (e.g. "all AS-Level students in Northern Ireland"), yet can rarely test everyone, so they select a smaller <strong>sample</strong> aiming for <strong>representativeness</strong> (so findings <strong>generalise</strong> with high population validity!).</p>` +
    figure(
      'as-psych-sampling.png',
      'Clean 2D textbook diagram illustrating probability and non-probability sampling strategies from a target population: Random, Systematic, Stratified, Opportunity, Volunteer and Purposive/Snowball sampling.',
      'Visual guide to sampling strategies. Probability methods (Random, Systematic, Stratified) avoid researcher selection bias, whereas non-probability methods trade representativeness for speed or access.'
    ) +
    String.raw`<h4>Compare the Sampling Techniques Required by WJEC</h4>
<ol>
<li><strong>Random sampling:</strong> Every member of the target population has an <strong>equal mathematical chance</strong> of selection (assign every person on a complete sampling frame a number and draw via random-number generator or lottery). <em>Pro:</em> Zero researcher bias. <em>Con:</em> Needs a full list of every single member; freak unrepresentative draws (e.g. 20 men in a row) can still happen in small samples; selected people may refuse!</li>
<li><strong>Systematic sampling:</strong> Pick every <strong>$n\text{th}$ name</strong> from an ordered list (e.g. population $= 500$, desired sample $= 50 \rightarrow$ pick every $10\text{th}$ student!). <em>Pro:</em> Objective, zero researcher cherry-picking. <em>Con:</em> Periodic pattern risk if list order coincides with a hidden cycle, and non-response bias if people decline.</li>
<li><strong>Stratified sampling (Gold Standard for Representativeness!):</strong> Identify key subgroups (<strong>strata</strong>: e.g. year group, sex, ethnicity) in the target population, calculate each stratum's <strong>exact percentage proportion</strong>, and randomly draw that exact proportion into your sample! <em>Pro:</em> Guarantees proportional subgroup representation. <em>Con:</em> Time-consuming and cannot stratify for every human trait at once.</li>
<li><strong>Opportunity (convenience) sampling:</strong> Approaching whoever happens to be available and willing at the time (e.g. undergraduates in the university canteen, Loftus & Palmer, 1974). <em>Pro:</em> Fast, cheap, effortless. <em>Con:</em> High researcher selection bias (avoiding scary-looking passers-by!) and unrepresentative of wider society.</li>
<li><strong>Volunteer (self-selected) sampling:</strong> Participants actively respond to a poster, newspaper ad or online post (e.g. Milgram, 1963 newspaper ad). <em>Pro:</em> Ethical engagement, reaches wide geographic spread easily. <em>Con:</em> <strong>Volunteer bias</strong> (Rosenthal and Rosnow, 1975 showed volunteers tend to be more curious, sociable, educated and eager to please than non-volunteers!).</li>
<li><strong>Snowball & Quota sampling:</strong> <em>Snowball:</em> one participant recruits hidden peers from their network (ideal for rare/stigmatised or illegal populations like illicit drug users, though biased toward one friendship circle). <em>Quota:</em> street/market interviewers fill pre-set demographic targets non-randomly until quotas are full.</li>
</ol>`
  },

  {
    order: 10,
    title: 'Worked Quantitative Practice: Calculating a Stratified Sample',
    content: String.raw`<p>Stratified-sample calculations appear regularly as 3-to-4-mark questions in WJEC Unit 2 Section B! Follow this foolproof formula every time:</p>
$$\text{Number from stratum} = \frac{\text{Stratum population}}{\text{Total target population}} \times \text{Desired sample size}$$` +
    callout('task', 'Worked Example:', 'A sixth-form college has 400 Psychology and Science students distributed across three courses: 220 Biology, 120 Psychology and 60 Physics. A researcher wants a stratified sample of 60 students. Calculate how many students must be randomly selected from each subject.') +
    String.raw`<div class="worked-example">
<p><span class="step-number">1</span><strong>Verify the total target population:</strong> $220 + 120 + 60 = 400\text{ students}$.</p>
<p><span class="step-number">2</span><strong>Calculate each stratum's exact share of $n = 60$:</strong></p>
<p>$$\text{Biology} = \frac{220}{400} \times 60 = 0.55 \times 60 = \mathbf{33\text{ students}}$$</p>
<p>$$\text{Psychology} = \frac{120}{400} \times 60 = 0.30 \times 60 = \mathbf{18\text{ students}}$$</p>
<p>$$\text{Physics} = \frac{60}{400} \times 60 = 0.15 \times 60 = \mathbf{9\text{ students}}$$</p>
<p><span class="step-number">3</span><strong>Check your total and state HOW they are chosen:</strong> $33 + 18 + 9 = 60$ (exact!). Finally—crucial final mark on WJEC!—state that those 33, 18 and 9 students are drawn from each subject register using a <strong>random number generator</strong> (otherwise it is quota sampling, not stratified!).</p>
</div>` +
    practice(
      String.raw`Try one yourself! A youth club has 250 members: 100 aged 11 to 13, 90 aged 14 to 16, and 60 aged 17 to 18. Calculate how many members from each age bracket should be randomly selected for a stratified sample of 50.`,
      String.raw`<p><ul><li><strong>Ages 11 to 13:</strong> $\frac{100}{250} \times 50 = 0.40 \times 50 = \mathbf{20\text{ members}}$</li><li><strong>Ages 14 to 16:</strong> $\frac{90}{250} \times 50 = 0.36 \times 50 = \mathbf{18\text{ members}}$</li><li><strong>Ages 17 to 18:</strong> $\frac{60}{250} \times 50 = 0.24 \times 50 = \mathbf{12\text{ members}}$</li></ul>Check: $20 + 18 + 12 = 50$ members, selected via random number generator within each age list!</p>`
    )
  },

  {
    order: 11,
    title: 'BPS Ethical Guidelines and Practical Ways to Deal With Ethical Issues',
    content: String.raw`<p>In WJEC Unit 2 Section B, identifying an ethical issue earns only half the marks—you must also state a <strong>concrete, practical way of dealing with it</strong> under the <strong>British Psychological Society (BPS) Code of Human Research Ethics</strong> (built on four pillars: <em>Respect, Competence, Responsibility, Integrity</em>):</p>
` + figure(
      'as-psych-l9-controls-ethics.png',
      '2D textbook diagram comparing Methodological Controls (Standardised Procedure, Counterbalancing ABBA, Randomisation, Single/Double-Blind) with BPS Ethical Safeguards (Informed Consent, Right to Withdraw, Protection from Harm, Full Debriefing).',
      'Pairing procedural controls for internal validity with practical BPS Code of Human Research Ethics safeguards.'
    ) + String.raw`<table style="width:100%;border-collapse:collapse;margin:0.8rem 0;font-size:0.86rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.5rem;text-align:left;">Ethical Issue</th>
<th style="padding:0.5rem;text-align:left;">What Goes Wrong?</th>
<th style="padding:0.5rem;text-align:left;">Practical Remedy (How to Deal With It)</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">1. Valid Informed Consent</td>
<td style="padding:0.5rem;">Participants lack full facts (or are under 16) before agreeing.</td>
<td style="padding:0.5rem;">Provide clear written briefing sheet + signed consent form (parental consent + child assent for under-16s); if full aim spoils results, obtain <strong>presumptive consent</strong> (polling a similar group), <strong>prior general consent</strong> or <strong>retrospective consent</strong> at debrief!</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">2. Deception</td>
<td style="padding:0.5rem;">Deliberately misleading (active) or withholding true aim (omission).</td>
<td style="padding:0.5rem;">Approve via independent <strong>Ethics Committee</strong> cost-benefit review only when unavoidable and distress-free; conduct immediate, full <strong>debriefing</strong> restoring trust + right to withdraw data retrospectively!</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">3. Protection from Harm</td>
<td style="padding:0.5rem;">Physical risk or psychological stress, embarrassment, lowered self-esteem.</td>
<td style="padding:0.5rem;">Keep risk no greater than everyday life; pre-screen vulnerable individuals; halt trial immediately if distress appears; provide reassuring debriefing + confidential counselling helpline details.</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">4. Right to Withdraw</td>
<td style="padding:0.5rem;">Participants feel pressured by authority or payment to stay (Milgram!).</td>
<td style="padding:0.5rem;">State explicitly at start AND during tasks they may leave at any time without giving a reason and keep any participation fee, plus withdraw their data afterwards using an anonymous participant ID code!</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">5. Confidentiality</td>
<td style="padding:0.5rem;">Names, schools or identifiable details leak in reports (Data Protection / GDPR).</td>
<td style="padding:0.5rem;">Replace names immediately with <strong>anonymous numerical ID codes</strong> (e.g. Participant #14), disguise unique institutional details, and store raw data encrypted before secure destruction.</td>
</tr>
<tr>
<td style="padding:0.5rem;font-weight:700;">6. Privacy (Covert Obs)</td>
<td style="padding:0.5rem;">Observing people without permission where they expect privacy.</td>
<td style="padding:0.5rem;">Restrict naturalistic covert observations strictly to <strong>genuinely public places</strong> (parks, train stations—never bedrooms, toilets or private clinics!) where people normally expect to be seen by strangers.</td>
</tr>
</tbody>
</table>` + checkpoint(
      'A researcher must withhold the true aim of a memory study beforehand so participants do not rehearse artificially, and conducts covert observation in a busy public shopping centre. Which pair of BPS ethical safeguards fits best?',
      [
        { label: 'Obtain Ethics Committee approval + presumptive consent beforehand, restrict observation to public spaces where people expect to be seen, and offer full debriefing with retrospective right to withdraw data where contactable', correct: true, feedback: 'Spot on! Those are the exact BPS-sanctioned procedures for handling unavoidable minor deception and public naturalistic observation.' },
        { label: 'Publish participants full names and home addresses in the newspaper afterwards so they know they were filmed', correct: false, feedback: 'Definitely not! Publishing names breaches confidentiality and Data Protection law.' },
        { label: 'Refuse to debrief participants so they never find out they were deceived', correct: false, feedback: 'Withholding debriefing breaches BPS Integrity; participants must be debriefed as soon as data collection finishes.' },
        { label: 'Tell participants they must forfeit their travel expenses if they withdraw', correct: false, feedback: 'Threatening financial loss coerces participation and violates the right to withdraw freely.' }
      ]
    )
  },

  {
    order: 12,
    title: 'Pilot Studies and Standardisation: Preventing Expensive Disasters',
    content: String.raw`<p>Before running a full study on 150 participants, smart psychologists always conduct a <strong>pilot study</strong>: a small-scale trial run of the exact procedure, materials, questionnaire or behavioural categories on a handful of people (e.g. $n = 6$ to $10$) who are <em>not</em> included in the final sample.</p>
<h4>Four Concrete Benefits of Running a Pilot Study</h4>
<ol>
<li><strong>Checking floor and ceiling effects on tasks:</strong> If everyone scores $20/20$ on your memory list (<em>ceiling effect</em>) or $0/20$ because it is impossibly fast (<em>floor effect</em>), the IV cannot show any difference—a pilot lets you calibrate difficulty!</li>
<li><strong>Eliminating ambiguous questionnaire items:</strong> Spots confusing instructions or double-barrelled questions before printing 200 copies.</li>
<li><strong>Refining observational behavioural categories:</strong> Two observers trial the tally sheet together to spot overlapping or missing categories and verify inter-observer agreement!</li>
<li><strong>Timing and practical logistics:</strong> Checks how long sessions actually take and whether participants spot the cover story (demand characteristics).</li>
</ol>`
  },

  {
    order: 13,
    title: 'Novel Research Scenario Walkthrough 1: Critiquing a Flawed Design',
    content: String.raw`<p>In WJEC Unit 2 Section B, you are given a short unseen paragraph describing a researcher flawed study and asked to identify methodological/ethical problems and redesign them. Practise now!</p>` +
    callout('case', 'Unseen Scenario:', 'Dr Evans wants to test whether chewing peppermint gum improves concentration. Outside the school library at 8:45 am, she asks the first 15 Year 13 girls who walk past to chew peppermint gum while completing a spot-the-difference puzzle. At 3:30 pm on Friday afternoon, she goes to a Year 9 boys PE class and asks 15 boys to complete a much harder crossword puzzle without gum. She announces to the morning group: "I expect the peppermint will make you super fast!"') +
    String.raw`<h4>Spotting Every Methodological Flaw & Its Exact Fix!</h4>
<ol>
<li><strong>Confounding time-of-day variable (8:45 am alert vs 3:30 pm Friday fatigued):</strong> Test both groups at the <strong>same standardised time of day</strong> (e.g. 10:00 am Tuesday).</li>
<li><strong>Confounding participant variables (Year 13 girls aged 17–18 vs Year 9 boys aged 13–14 after PE!):</strong> Draw one sample from the same target year group and use <strong>random allocation</strong> (or a counterbalanced repeated-measures design!).</li>
<li><strong>Unmatched non-equivalent DV tasks (easy spot-the-difference vs harder crossword!):</strong> Both conditions must complete the <strong>exact same standardised concentration task</strong> (or two difficulty-matched versions piloted beforehand!).</li>
<li><strong>Explicit demand characteristics & investigator expectancy:</strong> Telling the gum group <em>"I expect peppermint will make you super fast!"</em> cues the good-participant effect! Use neutral, identical <strong>written standardised instructions</strong> (and ideally a flavourless gum base placebo control!).</li>
<li><strong>Biased opportunity sampling + ethical minor consent:</strong> Year 9 pupils are under 16 and require <strong>parental informed consent</strong> alongside pupil assent!</li>
</ol>`
  },

  {
    order: 14,
    title: 'WJEC Unit 2 Section B Worked Exam Questions (Hypotheses & Sampling)',
    content: String.raw`<p>Check how concise, contextualised phrasing wins every mark in Section B short-answer questions (remember: <strong>always refer explicitly to the scenario context</strong>—generic textbook answers without context are capped at half marks on WJEC!).</p>` +
    callout('case', 'Exam-Style Question (7 marks):', 'A psychologist investigates whether listening to lo-fi instrumental music affects revision recall in sixth-formers compared with silence. Previous studies have found mixed results: some show music helps, others show it distracts. (a) Write a suitable alternative hypothesis for this experiment and justify your choice of directional or non-directional. [4 marks] (b) Explain one disadvantage of using volunteer sampling via a sixth-form noticeboard poster for this study. [3 marks]') +
    String.raw`<h4>Model Full-Mark Contextualised Answers [7/7]</h4>
<p><strong>(a) [4/4]:</strong> <em>Alternative hypothesis:</em> "There will be a significant difference in the number of biology definitions accurately recalled out of 25 after 20 minutes of revision between sixth-formers who revise while listening to lo-fi instrumental music through headphones and sixth-formers who revise in silence."<br><em>Justification:</em> A <strong>non-directional (two-tailed)</strong> hypothesis was chosen because previous psychological studies on background music and revision recall have produced <strong>contradictory/mixed findings</strong>, so the researcher cannot confidently predict which condition will recall more definitions.</p>
<p><strong>(b) [3/3]:</strong> Using volunteer sampling via a sixth-form noticeboard risks <strong>volunteer bias</strong>, reducing population validity: sixth-formers who proactively sign up for a "revision memory study" in their free periods are likely to be unusually conscientious, academically motivated and confident in their memory compared with reluctant or struggling sixth-formers who ignore the poster, meaning findings on lo-fi music distraction may not generalise to the wider sixth-form student body.</p>`
  },

  {
    order: 15,
    title: 'Lesson 9 Retrieval Summary and Bridge to Lesson 10 (Stats, Graphs, Reliability & Validity)',
    content: String.raw`<p>Awesome work—you now command the entire design, methodology, sampling and ethics half of AS Research Methods! Review your checklist before finishing the course with Data, Statistics, Graphs, Reliability and Validity in Lesson 10:</p>
<ul>
<li><strong>Hypotheses & Variables:</strong> Operationalised IV & DV; Directional (prior consensus) vs Non-Directional (no/mixed prior evidence) vs Null ($H_0$); Extraneous vs Confounding variables; Demand characteristics (single-blind) & Investigator effects (double-blind + standardisation).</li>
<li><strong>Methodologies:</strong> Lab, Field, Natural & Quasi-experiments; Observations (naturalistic/controlled, covert/overt, participant/non-participant, behavioural categories, event vs time sampling); Self-reports (open/closed questionnaires, structured/semi-structured/unstructured interviews); Correlations; Case studies; Content analysis.</li>
<li><strong>Experimental Designs:</strong> Independent groups (random allocation), Repeated measures (ABBA counterbalancing), Matched pairs.</li>
<li><strong>Sampling & Ethics:</strong> Random, Systematic, Stratified ($\frac{\text{stratum}}{\text{total}} \times n$), Opportunity, Volunteer, Snowball, Quota; BPS Consent, Deception, Harm, Withdrawal, Confidentiality, Privacy & Debriefing + Pilot studies.</li>
</ul>` + checkpoint(
      'Final Lesson 9 mastery check: Why do WJEC examiners cap generic definitions at half marks in Section B scenario questions?',
      [
        { label: 'Because Section B awards AO2 application marks that require linking every methodological strength, weakness, hypothesis or ethical remedy explicitly to the specific context and variables in the stem', correct: true, feedback: 'Remember that golden rule on exam day! Never write "participants might get tired"; write "sixth-formers completing both 20-minute biology definition recall tests may get tired on the second list"!' },
        { label: 'Because WJEC bans using psychological terminology in Unit 2', correct: false, feedback: 'Definitely not! You need BOTH accurate psychological terms AND explicit links to the scenario.' },
        { label: 'Because directional hypotheses are banned in psychology', correct: false, feedback: 'Directional hypotheses are completely valid whenever prior research points clearly in one direction.' },
        { label: 'Because pilot studies must contain at least 5,000 participants', correct: false, feedback: 'Pilot studies are small trial runs on roughly 5 to 15 people before the main study.' }
      ]
    )
  }
];