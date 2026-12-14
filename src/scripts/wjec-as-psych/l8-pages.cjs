/*
 * WJEC AS Psychology: Unit 2 Section B: Principles of Research
 * Lesson 8: Principles of Research: Milgram (1963) Obedience and Kohlberg (1968) Moral Development
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to AS Unit 2 Section B: Why Milgram and Kohlberg Anchor Principles of Research',
    content: String.raw`<p>In 1961, Nazi bureaucrat <strong>Adolf Eichmann</strong> stood inside a bulletproof glass booth in Jerusalem on trial for organising the railway deportation of millions of Jewish citizens to extermination camps. Observers expected a sadistic monster; instead, philosopher Hannah Arendt described <em>"the banality of evil"</em>: a mild-mannered clerk insisting politely, <em>"I was only following orders."</em> Watching from Yale University, young social psychologist <strong>Stanley Milgram (1963)</strong> asked a haunting empirical question: were ordinary Germans uniquely authoritarian ("the Germans-are-different hypothesis"), or would ordinary, decent citizens in Connecticut administer lethal electric shocks to an innocent stranger simply because a scientist in a grey coat told them to continue?</p>
<p>Five years later, developmental psychologist <strong>Lawrence Kohlberg (1968)</strong> tackled the flip side of that moral coin: how do human beings grow from childhood obedience out of fear of punishment to principled adult courage capable of defying unjust laws?</p>
<p>In <strong>WJEC AS Unit 2 Section B (Principles of Research)</strong>, Milgram (1963) and Kohlberg (1968) serve a dual purpose: you must know their aims, procedures, findings, conclusions and evaluations thoroughly, AND use them as living illustrations of experimental versus longitudinal research methods, validity and ethics!</p>` +
    figure(
      'as-psych-l8-milgram-kohlberg.png',
      '2D textbook diagram showing on the left Milgram (1963) Room Floorplan (Experimenter and Teacher at Shock Generator 15V to 450V where 65% obeyed to 450V separated by a Partition Wall from Learner Confederate Mr Wallace) and on the right Kohlberg (1968) Levels of Moral Development stacked from Level 1 Pre-Conventional (Stage 1 Obedience and Stage 2 Self-Interest) through Level 2 Conventional (Stage 3 Conformity and Stage 4 Law and Order) to Level 3 Post-Conventional (Stage 5 Social Contract and Stage 6 Universal Ethics).',
      'The two cornerstone studies of WJEC AS Unit 2 Section B: Milgram (1963) controlled laboratory observation of destructive obedience (left) and Kohlberg (1968) stage hierarchy of moral reasoning (right).'
    ) + checkpoint(
      'What "dispositional" popular belief did Stanley Milgram (1963) originally set out to test after the Holocaust and Eichmann trial?',
      [
        { label: 'The "Germans-are-different" hypothesis claiming destructive obedience stemmed from a uniquely defective German national character rather than situational authority pressures', correct: true, feedback: 'Spot on! Milgram originally planned to test American volunteers first as a baseline before travelling to Germany— assuming almost no Americans would obey to 450V. When 65% of Americans obeyed right in Yale, he realised situational authority, not national personality, drove destructive obedience!' },
        { label: 'That children develop six stages of moral reasoning between ages 10 and 28', correct: false, feedback: 'That is Lawrence Kohlberg (1968) developmental study, the second half of this lesson.' },
        { label: 'That leading verbs change eyewitness speed estimates of car crashes', correct: false, feedback: 'That is Loftus and Palmer (1974) in AS Unit 1.' },
        { label: 'That electric shocks improve human short-term memory capacity', correct: false, feedback: 'Careful! "Memory and learning" was only the deceptive COVER STORY told to volunteers; Milgram true aim was destructive obedience to authority.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Milgram (1963): Sample, Controlled Observation Setup and Standardised Procedure',
    content: String.raw`<p>Learn every precise procedural detail of <strong>Milgram (1963)</strong>, <em>Behavioral study of obedience</em>—WJEC Section B asks sharp methodological questions on sampling, standardisation and controls!</p>
<h4>Sample (Volunteer / Self-Selected Sampling)</h4>
<ul>
<li><strong>40 male volunteers aged 20 to 50 years</strong> from the New Haven, Connecticut area, recruited via a local newspaper advertisement and direct-mail leaflets offering <strong>USD 4.00 plus USD 0.50 carfare (USD 4.50 total)</strong> for a 1-hour study of "memory and learning" at <strong>Yale University</strong>: explicitly paid on arrival regardless of what happened next!</li>
<li>Occupations were deliberately varied (postal clerks, high-school teachers, salesmen, engineers, manual labourers: 37.5% manual workers, 40% white-collar/sales, 22.5% professionals) so findings were not restricted to students.</li>
</ul>
<h4>Deceptive Cover Story and Rigged Allocation</h4>
<ol>
<li>Each naive volunteer met the <strong>Experimenter</strong> (31-year-old biology teacher John Williams wearing a stern <strong>grey technician coat</strong>) and a mild-mannered, likeable 47-year-old Irish-American accountant ("<strong>Mr Wallace</strong>"—actually a trained actor/confederate).</li>
<li>Drawing folded paper slips from a hat to assign <strong>Teacher</strong> and <strong>Learner</strong> was <strong>rigged</strong> (both slips said "Teacher"!) so the real participant was always Teacher.</li>
<li>Together they watched Mr Wallace strapped into an "electric chair" in the adjacent room with electrode paste ("to avoid blisters and burns"), mentioning casually a mild heart condition.</li>
<li>To make the fake <strong>Shock Generator</strong> utterly convincing, the Teacher received one <strong>genuine $45\text{-volt}$ sample shock</strong> on his own wrist!</li>
</ol>
<h4>The 30-Switch Shock Generator and Four Standardised Verbal Prods</h4>
<p>Seated in front of 30 toggle switches rising in $15\text{-volt}$ steps from <strong>$15\text{V}$ (<em>Slight Shock</em>)</strong> through $75\text{V}$ (<em>Moderate</em>), $135\text{V}$ (<em>Strong</em>), $195\text{V}$ (<em>Very Strong</em>), $255\text{V}$ (<em>Intense</em>), $315\text{V}$ (<em>Extreme Intensity Shock</em>), $375\text{V}$ (<em>Danger: Severe Shock</em>) up to <strong>$435\text{–}450\text{V}$ (<em>XXX</em>)</strong>, the Teacher read word-pair memory tests. Every wrong answer required moving one switch higher. At <strong>$300\text{V}$</strong> (and again at $315\text{V}$), Mr Wallace pounded desperately on the partition wall and thereafter fell completely silent! Whenever a Teacher hesitated, the Experimenter delivered <strong>four sequential standardised verbal prods</strong>:</p>
<ul>
<li><strong>Prod 1:</strong> <em>"Please continue"</em> (or <em>"Please go on"</em>).</li>
<li><strong>Prod 2:</strong> <em>"The experiment requires that you continue."</em></li>
<li><strong>Prod 3:</strong> <em>"It is absolutely essential that you continue."</em></li>
<li><strong>Prod 4:</strong> <em>"You have no other choice, you <strong>must</strong> go on."</em> (Only if the participant refused after Prod 4 did the session end!)</li>
</ul>`
  },

  {
    order: 3,
    title: 'Milgram (1963): Quantitative & Qualitative Findings and Situational Conclusions',
    content: String.raw`<p>Before conducting the study, Milgram polled 14 Yale senior psychology majors and <strong>40 Yale psychiatrists</strong>: psychiatrists predicted fewer than <strong>1 in 1,000 ($0.1\%$)</strong> pathological sadists would go all the way to $450\text{V}$, and most would stop by $150\text{V}$! Reality stunned the world:</p>
<h4>1. Quantitative Obedience Rates</h4>
<ul>
<li><strong>100% (all 40 out of 40 participants)</strong> obeyed all the way up to <strong>$300\text{V}$</strong>!</li>
<li>At $300\text{V}$ (wall pounding), only <strong>5 participants ($12.5\%$)</strong> defied the Experimenter; 4 more stopped at $315\text{V}$, 2 at $330\text{V}$, 1 at $345\text{V}$, 1 at $360\text{V}$ and 1 at $375\text{V}$ (total <strong>14 defiant = $35\%$</strong>).</li>
<li><strong>26 out of 40 participants ($65\%$)</strong> obeyed every command right to the maximum <strong>$450\text{V}$ (<em>XXX</em>)</strong> switch three times until the Experimenter halted the trial!</li>
</ul>
<h4>2. Crucial Qualitative Findings (Extreme Moral Tension)</h4>
<p>Crucially, participants did <strong>not</strong> shock Mr Wallace coldly like sadists! Milgram documented profuse sweating, trembling, stuttering, biting lips until they bled, digging fingernails into flesh, groaning, <strong>14 out of 40 showing bizarre nervous laughter fits</strong>, and <strong>3 participants suffering full-blown uncontrollable convulsive seizures</strong> (one so violent the experiment had to be stopped)! Post-experiment ratings of how painful the $450\text{V}$ shock must have been averaged <strong>$13.42$ out of $14$ ("extremely painful")</strong>.</p>
<h4>3. Milgram Situational Conclusions & Follow-Up Variations (1974)</h4>
<p>Milgram concluded that ordinary moral people enter an <strong>agentic state</strong> (viewing themselves as passive instruments carrying out a legitimate authority wishes and shifting moral responsibility onto the Experimenter, in contrast to an <strong>autonomous state</strong>), bound into the situation by polite <em>binding factors</em>, prestigious institutional setting (<strong>Yale University</strong>—moving to a rundown office in Bridgeport dropped obedience to <strong>$47.5\%$</strong>!), proximity (moving the Learner into the same room dropped obedience to <strong>$40\%$</strong>; forcing the Teacher to press the Learner hand onto a shock plate dropped it to <strong>$30\%$</strong>; Experimenter giving orders by telephone dropped it to <strong>$20.5\%$</strong>!), and uniform legitimacy (replacing the grey-coated scientist with an "ordinary member of the public" dropped obedience to <strong>$20\%$</strong>!).</p>` + checkpoint(
      'In Milgram (1963) baseline Yale study of 40 adult men, what percentage obeyed up to 300 volts, and what percentage obeyed all the way to the maximum 450-volt "XXX" switch?',
      [
        { label: '65% reached 300V and 12.5% reached 450V', correct: false, feedback: 'Careful! 65% (26/40) went all the way to 450V, while 12.5% (5/40) was the proportion who first stopped at 300V.' },
        { label: '100% (40/40) reached 300V, and 65% (26/40) obeyed all the way to 450V', correct: true, feedback: 'Exact figures! Every single participant went to 300V, and nearly two-thirds (26/40 = 65%) continued to the lethal-labelled 450V switch.' },
        { label: '32% reached 300V and 0.1% reached 450V', correct: false, feedback: '0.1% was what Yale psychiatrists falsely predicted beforehand; reality was 65%!' },
        { label: '86% reached 300V and 47.5% reached 450V in the baseline Yale lab', correct: false, feedback: '47.5% was the rundown Bridgeport office building variation (Experiment 10), not the 65% Yale baseline!' }
      ]
    )
  },

  {
    order: 4,
    title: 'Evaluating Milgram (1963): Validity, Sampling Bias and Ethics Overhaul',
    content: String.raw`<p>Evaluate Milgram (1963) sharply across internal/ecological validity, population generalisability and landmark research ethics.</p>
<h4>1. Internal Validity Critique ("Play-Acting"?) vs Real-World Replications</h4>
<ul>
<li><strong>Orne and Holland (1968) demand-characteristics critique:</strong> Argued Milgram lacked <strong>internal validity</strong> (<em>experimental realism</em>): participants were not fooled by fake tape-recorded screams and stayed calm only because they trusted prestigious Yale University would never let a real man die of heart failure next door! Archival research by <strong>Gina Perry (2013, <em>Behind the Shock Machine</em>)</strong> confirmed that among participants who expressed doubts about whether shocks were real, far more went to $450\text{V}$ than among those fully convinced!</li>
<li><strong>Strong counter-evidence for genuine validity:</strong> Look at three powerful replies: (1) people "play-acting" do not suffer violent seizures or dig fingernails into bleeding palms; (2) <strong>Sheridan and King (1972)</strong> replicated Milgram using <strong>real, mild electric shocks delivered to a real, whimpering cute puppy</strong>—54% of men and <strong>100% of women</strong> obeyed to the end!; and (3) <strong>Hofling et al. (1966)</strong> tested real hospital nurses on night duty when an unknown "Dr Smith" telephoned ordering $20\text{ mg}$ (double the safe maximum dose!) of an unauthorised drug ("Astroten")—<strong>21 out of 22 nurses ($95\%$)</strong> poured the medication to administer it, proving high <strong>ecological validity</strong>!</li>
</ul>
<h4>2. Sampling Bias (Androcentrism & Ethnocentrism)</h4>
<p>Milgram (1963) used an <strong>all-male American volunteer sample ($N=40$)</strong> (beta bias risk if generalised uncritically—though Milgram Experiment 8 later tested 40 women and found an identical <strong>$65\%$</strong> obedience rate, and Miranda et al., 1981 found >90% in Spain while Kilham and Mann, 1974 found 28% in Australia!).</p>
<h4>3. Severe Ethical Breaches (Baumrind, 1964) vs Milgram Defence</h4>
<p><strong>Diana Baumrind (1964)</strong> condemned Milgram across four major ethical breaches:</p>
<ol>
<li><strong>Deception & lack of valid informed consent:</strong> Volunteers consented to a "memory study", not moral torture via rigged slips and fake shocks.</li>
<li><strong>Severe breach of protection from psychological harm:</strong> Sweating, trembling, 3 convulsive seizures and shattered self-knowledge ("I could have been a camp guard!").</li>
<li><strong>Compromised right to withdraw:</strong> Although legally free to walk out with their USD 4.50 payment, Prods 3 and 4 (<em>"You have no other choice, you MUST go on"</em>) made withdrawal seem impossible!</li>
<li><strong>Delayed full debriefing (Perry, 2013):</strong> Although Milgram showed a healthy smiling Mr Wallace right after ("dehoaxing") and reported <strong>84%</strong> later said they were "glad" to have taken part (1.3% sorry), Perry (2013) discovered from Yale archives that over 600 participants across variations were <strong>not told the shocks were fake until months later</strong> by post!</li>
</ol>
<p>Directly because of Milgram (and Zimbardo), the APA (1973) and <strong>BPS Code of Human Research Ethics</strong> introduced mandatory ethics committees, explicit right-to-withdraw reminders and strict deception bans, while <strong>Jerry Burger (2009)</strong> proved ethical obedience research is possible by stopping at <strong>$150\text{V}$</strong> (the critical "point of no return", where <strong>$70\%$</strong> still prepared to continue!).</p>` +
    practice(
      'Explain how Hofling et al. (1966) and Sheridan and King (1972) defend Milgram (1963) against Orne and Holland (1968) internal/ecological validity criticisms.',
      '<p>Orne and Holland (1968) claimed Milgram lacked internal and ecological validity because participants saw through the fake shock generator inside an artificial university lab. Sheridan and King (1972) refuted the "fake shock" objection by using genuine, visible discomfort shocks on a live puppy and still finding 54% male and 100% female obedience to maximum voltage. Meanwhile, Hofling et al. (1966) refuted the "artificial laboratory" objection in a naturalistic hospital ward setting, where 21 of 22 real nurses (95%) obeyed an unknown doctor telephone instruction to administer double the stated safe maximum dose of an unfamiliar drug.</p>'
    )
  },

  {
    order: 5,
    title: 'Kohlberg (1968): Background, Longitudinal & Cross-Cultural Sample and Method',
    content: String.raw`<p>Now turn to the second pillar of WJEC AS Unit 2 Section B: <strong>Lawrence Kohlberg (1968)</strong>, <em>The child as a moral philosopher</em>, published in <em>Psychology Today</em>. Building on Jean Piaget (1932) cognitive-developmental stages, Kohlberg argued that morality is <strong>neither</strong> a repressed Freudian Superego formed by age five <strong>nor</strong> a bag of Skinnerian conditioned habits—instead, as a child cognitive perspective-taking matures, they actively construct moral meaning across an <strong>invariant, universal sequence of stages</strong>.</p>
<h4>Aims</h4>
<p>Kohlberg aimed to investigate (1) how moral reasoning develops systematically from late childhood into young adulthood, and (2) whether his six-stage sequence of moral reasoning is <strong>invariant</strong> (no skipping stages, no sliding backwards) and <strong>culturally universal</strong> across diverse industrial and non-industrial societies.</p>
<h4>Sample and Dual Longitudinal + Cross-Cultural Design</h4>
<ul>
<li><strong>Core Longitudinal Sample:</strong> <strong>75 American boys</strong> from Chicago, aged <strong>10 to 16 years</strong> at the start of the study, re-interviewed at <strong>3-year intervals over 12 years</strong> until they were aged <strong>22 to 28 years</strong>! (Comparing the <em>exact same</em> individuals as they aged eliminated cohort participant confounds!)</li>
<li><strong>Cross-Cultural Comparison Samples:</strong> Boys from <strong>Great Britain, Canada, Taiwan, Mexico and Turkey</strong>, plus isolated rural villages in <strong>Yucatán (Mexico) and Malaysia (Atayal aboriginal community)</strong>.</li>
</ul>
<h4>Semi-Structured Clinical Interview Procedure: Hypothetical Moral Dilemmas</h4>
<p>In individual <strong>2-hour tape-recorded semi-structured interviews</strong>, each boy was presented with <strong>9 hypothetical philosophical moral dilemmas</strong> pitting two moral duties against each other (such as property law versus saving a human life) across 25 moral concepts. The most famous is the <strong>Heinz Dilemma</strong>:</p>
<div style="border-left:4px solid #7c3aed;background:#f5f3ff;padding:0.8rem 1rem;margin:0.9rem 0;border-radius:0.4rem;">
<p style="margin:0;"><em>In Europe, a woman was near death from a rare cancer. One druggist in the same town had discovered a radium drug that cost him USD 200 to make, and charged USD 2,000 for a tiny dose. The sick woman's husband, Heinz, borrowed from everyone he knew, raising only USD 1,000. He begged the druggist to sell it cheaper or let him pay later. The druggist refused: "No, I discovered the drug and I'm going to make money from it." Desperate, Heinz broke into the chemist's shop to steal the drug for his wife. <strong>Should Heinz have done that? Why or why not?</strong></em></p>
</div>
<p>Crucial exam point: Kohlberg did <strong>NOT</strong> score whether the boy answered "Yes, steal it" or "No, don't steal it"—he content-analysed the underlying <strong>cognitive REASONING ("Why?")</strong> behind the choice!</p>` + checkpoint(
      'In Kohlberg (1968) Heinz dilemma interviews, what determined which moral stage a participant was placed into?',
      [
        { label: 'Whether they answered "Yes, Heinz should steal" (Stage 6) or "No, Heinz should not steal" (Stage 1)', correct: false, feedback: 'Watch out for that classic exam trap! Two people at Stage 6 or Stage 1 can give Yes OR No answers; it is the STRUCTURE OF MORAL REASONING ("Why?"), not the Yes/No verdict, that determines the stage!' },
        { label: 'The qualitative structure and sophistication of the moral justification ("Why?") behind their decision across 25 moral themes', correct: true, feedback: 'Spot on! Kohlberg coded the cognitive structure of the boy reasoning—whether it appealed to punishment, self-interest, social approval, legal order or universal human rights.' },
        { label: 'How fast they pressed a button in milliseconds', correct: false, feedback: 'Not quite. Kohlberg used open-ended 2-hour semi-structured clinical interviews, not reaction-time tests.' },
        { label: 'How many volts they administered to the druggist', correct: false, feedback: 'That mixes up Kohlberg (1968) with Milgram (1963)!' }
      ]
    )
  },

  {
    order: 6,
    title: 'Kohlberg (1968): The Three Levels and Six Stages of Moral Development',
    content: String.raw`<p>Memorise all <strong>three levels and six stages</strong> in exact numerical order, together with how each stage reasons about Heinz:</p>
<h4>Level 1: Pre-Conventional Morality (Typical of children ~ages 4 to 10; morality is externally controlled)</h4>
<ul>
<li><strong>Stage 1: Obedience and Punishment Orientation:</strong> Fixed rules handed down by powerful authorities must be obeyed literally to avoid physical punishment. (<em>"Heinz shouldn't steal because the police will throw him in prison"</em> OR <em>"He should steal because people will blame and punish him if he lets his wife die."</em>)</li>
<li><strong>Stage 2: Instrumental Relativist / Self-Interest Orientation ("What's in it for me?"):</strong> Right action satisfies one's own needs and occasionally fair concrete tit-for-tat swaps ("You scratch my back, I'll scratch yours"). (<em>"Heinz should steal it because he wants his wife around to cook and keep him company."</em>)</li>
</ul>
<h4>Level 2: Conventional Morality (Typical of adolescents and MOST adults; upholding social approval & order)</h4>
<ul>
<li><strong>Stage 3: "Good Boy / Nice Girl" Interpersonal Conformity Orientation:</strong> Good behaviour means pleasing others, having caring motives and winning approval from family/friends. (<em>"Heinz should steal because any loving, devoted husband would do anything to save his wife."</em>)</li>
<li><strong>Stage 4: Law-and-Order Maintenance Orientation:</strong> Duty shifts to society as a whole: respecting legitimate authority, obeying fixed laws and preventing social chaos ("What if everyone broke into shops whenever they felt desperate?").</li>
</ul>
<h4>Level 3: Post-Conventional Morality (Reached by only ~10 to 15% of adults over age 20–25; autonomous principles)</h4>
<ul>
<li><strong>Stage 5: Social Contract and Individual Rights Orientation:</strong> Laws are flexible democratic agreements made to serve human welfare ("greatest good for the greatest number"), yet fundamental rights like <strong>life and liberty transcend property laws</strong> when the two clash! (<em>"Although theft normally violates the social contract, a human right to life outweighs a chemist's right to profit."</em>)</li>
<li><strong>Stage 6: Universal Ethical Principles Orientation:</strong> Guided by self-chosen, abstract, universal principles of justice, human dignity and equality (like Gandhi, Martin Luther King Jr or Nelson Mandela). If a law violates universal justice, one has a <strong>moral duty to disobey it</strong> openly while accepting legal consequences!</li>
</ul>` +
    practice(
      'Classify each justification for the Heinz dilemma into its exact Kohlberg stage (1 to 6): (a) "Even though stealing is illegal, every human life has supreme intrinsic worth regardless of who they are or whether anyone approves." (b) "If Heinz lets her die, everyone in town will think he is a heartless, selfish husband."',
      '<p>(a) <strong>Stage 6 (Universal Ethical Principles, Post-Conventional Level 3):</strong> appeals to an unconditional, self-chosen universal moral principle of the sanctity and equal dignity of human life above statutory law and social approval.<br>(b) <strong>Stage 3 ("Good Boy / Nice Girl" Interpersonal Conformity, Conventional Level 2):</strong> judges morality by how neighbours and family evaluate Heinz character and caring intentions.</p>'
    )
  },

  {
    order: 7,
    title: 'Kohlberg (1968): Longitudinal & Cross-Cultural Findings and Synoptic Link to Milgram!',
    content: String.raw`<p>What did Kohlberg discover across 12 years and seven societies—and how did he brilliantly link his stages directly to <strong>Milgram (1963)</strong>?</p>
<h4>1. Key Longitudinal and Cross-Cultural Findings</h4>
<ul>
<li><strong>Invariant sequential progression:</strong> Over 12 years, boys always moved forward <strong>one stage at a time</strong> ($1 \rightarrow 2 \rightarrow 3 \rightarrow 4 \rightarrow 5$): <strong>nobody skipped a stage</strong>, and practically nobody regressed backwards! At age 10, Stage 1 and 2 dominated (~70% of statements); by age 16–24, Stages 3 and 4 dominated!</li>
<li><strong>Internal consistency across dilemmas:</strong> Roughly <strong>50% of an individual's moral statements</strong> across all 9 diverse dilemmas fell into a single dominant stage (with the rest in adjacent transition stages), whether discussing theft, euthanasia or telling on a brother!</li>
<li><strong>Cross-cultural universality with different endpoints:</strong> In Taiwan, Mexico, Turkey, UK, USA, Yucatán and Malaysian villages, children passed through Stages 1, 2, 3 and 4 in the <strong>exact same order</strong>! However, middle-class urban boys in the USA, Taiwan and Mexico moved faster and reached Stages 4 and 5 far more often than isolated rural village youths in Yucatán and Malaysia (where Stages 1 to 3 remained sufficient for harmonious face-to-face village life, and Stages 5/6 were rare everywhere—reached by only ~10–15% of adults!).</li>
</ul>
<h4>2. Kohlberg Direct Experimental Link to Milgram Obedience!</h4>
<p>Kohlberg tested university undergraduates on his moral dilemmas and ALSO observed their behaviour in a <strong>Milgram electric-shock experiment</strong>! Look at the stunning result: <strong>75% of Stage 6 (Post-Conventional) participants REFUSED to shock the learner</strong>, compared with only <strong>13% of participants at lower stages</strong>! Principled post-conventional reasoning genuinely helped individuals resist unjust authority!</p>`
  },

  {
    order: 8,
    title: 'Evaluating Kohlberg (1968): Gender Bias (Gilligan, 1982), Cultural Bias & Validity',
    content: String.raw`<p>Kohlberg (1968) is a masterclass in evaluation—make sure you know <strong>Carol Gilligan (1982)</strong> and <strong>John Snarey (1985)</strong> by name!</p>
<h4>1. Androcentrism / Gender Bias: Carol Gilligan (1982) In a Different Voice</h4>
<p>Notice Kohlberg core sample: <strong>75 ALL-MALE American boys</strong>! When Kohlberg stage manual—built entirely from male interviews—was later applied to women, women frequently clustered at <strong>Stage 3</strong> (interpersonal relationships and caring) while men more often scored at <strong>Stage 4</strong> (abstract rules and legal systems), making women look "morally less mature"!</p>
<p>Kohlberg former colleague <strong>Carol Gilligan (1982)</strong> exposed this as textbook <strong>androcentrism and beta bias</strong> (treating male moral norms as the universal human yardstick while ignoring genuine female perspectives): men are socialised toward an <strong>ethic of justice</strong> (abstract rights, competing rules—Stage 4/5), whereas women are often socialised toward an equally sophisticated <strong>ethic of care and responsibility</strong> (preserving relationships, preventing real human hurt—unfairly scored down as "Stage 3" by Kohlberg rubric!). (Though later meta-analyses by Walker, 1984 found minimal sex differences when education/occupation were matched!)</p>
<h4>2. Cultural Ethnocentrism: Snarey (1985) & Gibbs et al. (2007)</h4>
<p><strong>John Snarey (1985)</strong> reviewed <strong>45 studies across 27 diverse cultures</strong>: while Stages 1 to 4 appeared universally in sequence, <strong>Stages 5 and 6 reflected Western individualistic Enlightenment philosophy</strong> (John Locke and Immanuel Kant!). Collectivist cultures (such as Taiwanese communities, Kenyan villages or Israeli kibbutzim) prized communal solidarity, filial piety and collective harmony—high moral maturity that Kohlberg Western manual misclassified as "Stage 3" (<strong>imposed etic</strong>)!</p>
<h4>3. Ecological Validity: Moral Reasoning vs Real-Life Moral Behaviour</h4>
<ul>
<li><strong>Hypothetical dilemmas lack mundane realism:</strong> Asking a 10-year-old Chicago boy what a fictional European husband should do about a USD 2,000 cancer drug involves zero personal risk or unfamiliar marriage/pharmacy schemas (<em>social desirability bias</em>: saying noble-sounding words to impress a Harvard professor!).</li>
<li><strong>Talk $\neq$ Action:</strong> Knowing what is right does not guarantee doing it—many convicted offenders score at Conventional Stage 3 or 4 on paper dilemmas yet break laws in real life when peer pressure or self-interest strikes (Krebs and Denton, 2005)!</li>
</ul>` + checkpoint(
      'Why did Carol Gilligan (1982) accuse Kohlberg (1968) theory of moral development of gender bias (androcentrism)?',
      [
        { label: 'Because Kohlberg derived his six-stage scoring manual exclusively from 75 male participants, privileging an abstract male "ethic of justice" (Stage 4/5) over a relational "ethic of care" (scored lower as Stage 3)', correct: true, feedback: 'Spot on! Generalising an all-male stage framework to everyone (beta bias) systematically undervalued relational care-focused moral reasoning.' },
        { label: 'Because Kohlberg tested 75 girls and zero boys in Chicago', correct: false, feedback: 'Reversed! All 75 core longitudinal participants in Kohlberg (1968) were boys.' },
        { label: 'Because Kohlberg claimed girls reach Stage 6 by age four', correct: false, feedback: 'Not quite. Stage 6 was rarely reached even in adulthood, and Kohlberg rubric tended to score women lower around Stage 3.' },
        { label: 'Because Gilligan proved moral reasoning is 100% controlled by the occipital lobe', correct: false, feedback: 'Not quite. Gilligan focused on socialisation into care-oriented versus justice-oriented moral frameworks.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Comparing Milgram (1963) and Kohlberg (1968) as Principles of Research',
    content: String.raw`<p>WJEC Unit 2 Section B loves asking you to compare Milgram (1963) and Kohlberg (1968) across research design, data type, validity and ethics. Master this high-yield comparison table:</p>
<table style="width:100%;border-collapse:collapse;margin:0.8rem 0;font-size:0.88rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.55rem;text-align:left;">Methodological Dimension</th>
<th style="padding:0.55rem;text-align:left;">Milgram (1963)</th>
<th style="padding:0.55rem;text-align:left;">Kohlberg (1968)</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.55rem;font-weight:700;">Core Method & Timeframe</td>
<td style="padding:0.55rem;">Cross-sectional <strong>controlled laboratory observation</strong> (1 hour per participant).</td>
<td style="padding:0.55rem;"><strong>12-year longitudinal</strong> + cross-cultural <strong>semi-structured clinical interviews</strong> (2 hours every 3 yrs).</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.55rem;font-weight:700;">Quantitative vs Qualitative Data</td>
<td style="padding:0.55rem;"><strong>Both!</strong> Quantitative voltage/percentage ($65\%$ to $450\text{V}$) + qualitative sweating, seizures, nervous laughter.</td>
<td style="padding:0.55rem;">Rich <strong>qualitative</strong> dilemma transcripts converted via content analysis into quantitative stage percentages.</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.55rem;font-weight:700;">Sample Shared Flaw!</td>
<td style="padding:0.55rem;"><strong>Androcentric:</strong> 40 American men aged 20–50 (volunteer sampling).</td>
<td style="padding:0.55rem;"><strong>Androcentric:</strong> 75 American boys aged 10–16 $\rightarrow$ 22–28 (+ male cross-cultural samples).</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.55rem;font-weight:700;">Behaviour vs Self-Report</td>
<td style="padding:0.55rem;">Measures <strong>real overt behaviour</strong> under high stress (avoids hypothetical talk bias!).</td>
<td style="padding:0.55rem;">Measures <strong>hypothetical verbal reasoning</strong> (vulnerable to social desirability; talk $\neq$ action).</td>
</tr>
<tr>
<td style="padding:0.55rem;font-weight:700;">Ethical Profile</td>
<td style="padding:0.55rem;"><strong>Severe ethical costs:</strong> deception, seizures, Prod 4 withdrawal pressure, delayed debriefing.</td>
<td style="padding:0.55rem;"><strong>Ethically benign:</strong> discussing fictional dilemmas posed minimal harm, parental consent obtained, free withdrawal.</td>
</tr>
</tbody>
</table>`
  },

  {
    order: 10,
    title: 'Deep Dive Into Longitudinal vs Cross-Sectional Design Using Kohlberg',
    content: String.raw`<p>Why did Kohlberg spend <strong>twelve patient years</strong> re-interviewing the same 75 boys every three years instead of simply interviewing ten-year-olds, thirteen-year-olds and twenty-two-year-olds all on one Tuesday afternoon (a <em>cross-sectional</em> design)?</p>
<ul>
<li><strong>Key strength of longitudinal design (eliminates cohort effects):</strong> In a cross-sectional snapshot, 25-year-olds and 10-year-olds grew up in different historical decades with different schooling, wars and television—so age differences get confounded with generational <em>cohort effects</em>! Following the <strong>exact same 75 boys</strong> proved true intra-individual developmental progression ($1 \rightarrow 2 \rightarrow 3 \rightarrow 4$) without anyone skipping stages!</li>
<li><strong>Key weaknesses of longitudinal design:</strong>
  <ol>
  <li><strong>Sample attrition (drop-out):</strong> Over 12 years, participants move house, lose interest or drop out, potentially leaving a biased survivor sample.</li>
  <li><strong>Practice / re-testing effects:</strong> Hearing similar moral dilemmas four times across 12 years gives boys repeated practice thinking about Heinz, potentially inflating later moral scores artificially!</li>
  <li><strong>High cost and slow delivery:</strong> Takes over a decade of researcher funding before results can be published.</li>
  </ol>
</li>
</ul>` +
    practice(
      'Explain why Milgram (1963) is technically classified by WJEC methodologists as a "controlled observation" rather than a true experiment, whereas Milgram (1974) proximity variations ARE true experiments.',
      '<p>A true experiment requires at least two levels of a manipulated <strong>Independent Variable (IV)</strong> to compare their effect on a Dependent Variable. In Milgram (1963) baseline Yale study, there was <strong>no control group and no manipulated IV</strong>—all 40 men experienced the exact same single condition to observe what proportion obeyed to 450V, making it a standardised <strong>controlled laboratory observation</strong>. By contrast, when Milgram (1974) systematically varied proximity (remote vs voice-feedback vs same-room vs touch-proximity) or location (Yale vs Bridgeport office), he manipulated an IV across conditions to measure changes in percentage obedience (DV), creating true experimental comparisons!</p>'
    )
  },

  {
    order: 11,
    title: 'Agency Theory vs Social Identity Reinterpretation of Milgram',
    content: String.raw`<p>To impress WJEC examiners on 8-to-10-mark Milgram evaluation questions, add modern social-psychological reinterpretations of <em>why</em> the 26 men pressed 450V:</p>
<ul>
<li><strong>Milgram (1973) Agency Theory:</strong> Proposed an evolutionary switch from autonomous conscience to passive <strong>agentic state</strong> ("I am just the Experimenter hands"). Yet look closely at the transcripts (Haslam, Reicher and Birney, 2014): when the Experimenter used <strong>Prod 4</strong>—the ONLY explicitly authoritarian command (<em>"You have no other choice, you MUST go on"</em>)—<strong>every single participant who heard Prod 4 defied him and quit ($0\%$ obedience to Prod 4!)</strong>!</li>
<li><strong>Engaged Followership (Haslam and Reicher, 2012):</strong> By contrast, Prods 1 to 3 appealed to <strong>helping science</strong> (<em>"The experiment requires that you continue"</em>). Participants obeyed not as mindless zombies, but out of <strong>engaged followership</strong>: identifying proudly with the noble scientific mission of Yale University against the Learner discomfort! That explains both why moving to a scruffy commercial office in Bridgeport lowered obedience AND why historical atrocities often happen when perpetrators believe zealously they are serving a "higher cause"!</li>
</ul>` + checkpoint(
      'What astonishing discovery did Haslam, Reicher and Birney (2014) make when examining how participants reacted to Milgram four verbal prods?',
      [
        { label: 'Prod 4 ("You have no other choice, you must go on") actually triggered defiance rather than obedience, supporting "engaged followership" with science over blind zombie-like compliance', correct: true, feedback: 'Brilliant! Direct orders ("you MUST") broke rapport and provoked resistance, whereas appeals to advancing science ("The experiment requires...") elicited engaged identification with the researcher scientific mission.' },
        { label: 'Prod 1 ("Please continue") caused immediate convulsive seizures in all 40 men', correct: false, feedback: 'Not quite. Three men experienced seizures under cumulative moral conflict, not immediately on Prod 1.' },
        { label: 'No verbal prods were ever spoken during Milgram (1963)', correct: false, feedback: 'Not quite. The four standardised verbal prods were central to Milgram standardised procedure.' },
        { label: 'Every participant stopped immediately at 45 volts', correct: false, feedback: '45V was the sample shock given to the Teacher beforehand; 100% went to 300V during the procedure.' }
      ]
    )
  },

  {
    order: 12,
    title: 'Worked Quantitative Practice on Milgram and Kohlberg Data',
    content: String.raw`<p>Practise quick, accurate quantitative conversions on Milgram (1963) so Section B data questions are effortless marks.</p>` +
    callout('task', 'Worked Calculation:', 'In Milgram (1963) sample of N = 40 men, 26 obeyed to 450V, 5 stopped at 300V, 4 stopped at 315V, and the remaining defiant participants stopped between 330V and 375V. Calculate: (a) the exact fraction in simplest form of defiant participants overall, and (b) how many participants stopped between 330V and 375V, expressed as a percentage of the total sample.') +
    String.raw`<div class="worked-example">
<p><span class="step-number">1</span><strong>Total defiant participants:</strong> Out of $N = 40$, $26$ obeyed to $450\text{V}$, so defiant participants $= 40 - 26 = 14$.</p>
<p><span class="step-number">2</span><strong>Simplify the fraction of defiant participants:</strong>
$$\frac{14}{40} = \frac{14 \div 2}{40 \div 2} = \frac{7}{20}\text{ (or }35\%\text{)}$$</p>
<p><span class="step-number">3</span><strong>Count participants stopping between $330\text{V}$ and $375\text{V}$:</strong> Out of the $14$ defiant men, $5$ stopped at $300\text{V}$ and $4$ stopped at $315\text{V}$ ($5 + 4 = 9$). Remaining defiant men:
$$14 - 9 = 5\text{ participants}$$</p>
<p><span class="step-number">4</span><strong>Express as a percentage of $N = 40$:</strong>
$$\frac{5}{40} \times 100 = \frac{1}{8} \times 100 = 12.5\%$$</p>
</div>`
  },

  {
    order: 13,
    title: 'Worked Ethical Redesign Exercise: Making Milgram Ethical Today',
    content: String.raw`<p>WJEC Unit 2 frequently asks: <em>"Explain how a researcher could investigate obedience today while respecting BPS ethical guidelines."</em> Look how Jerry Burger (2009) solved every ethical barrier cleanly:</p>
<ol>
<li><strong>Stopping at the $150\text{V}$ pivot point ("Obedience Lite"):</strong> In Milgram original data, $79\%$ of those who passed $150\text{V}$ (the exact moment Mr Wallace first shouts <em>"Get me out of here! My heart is bothering me!"</em>) went all the way to $450\text{V}$! By halting the study the instant a participant read the next word at $150\text{V}$, Burger spared participants 300 further volts of agonising stress while still measuring obedience accurately ($70\%$ continued at $150\text{V}$ in 2006 vs $82.5\%$ at $150\text{V}$ in 1963!).</li>
<li><strong>Two-stage clinical pre-screening:</strong> Psychologists screened out anyone with history of anxiety, depression, trauma or heart conditions beforehand.</li>
<li><strong>Reduced sample shock ($15\text{V}$ instead of $45\text{V}$) & three explicit right-to-withdraw reminders.</strong></li>
<li><strong>Immediate face-to-face dehoaxing within seconds of stopping:</strong> The unharmed confederate walked straight into the room to shake hands within 30 seconds, preventing lingering self-blame!</li>
</ol>`
  },

  {
    order: 14,
    title: 'WJEC Unit 2 Section B Worked Exam Question on Kohlberg (1968)',
    content: String.raw`<p>Inspect how to write a concise, full-mark 10-mark evaluation of Kohlberg (1968).</p>` +
    callout('case', 'Exam-Style Question (10 marks):', 'Evaluate Kohlberg (1968) research into moral development, including reference to methodology and validity. [10 marks]') +
    String.raw`<h4>Model Full-Mark Response [10/10]</h4>
<p>A major methodological strength of Kohlberg (1968) was its <strong>12-year longitudinal design</strong>, re-interviewing the same 75 Chicago boys every three years from ages 10–16 through to 22–28. Unlike cross-sectional studies that confound age differences with generational cohort effects, tracking the exact same individuals demonstrated genuine intra-individual developmental progression ($1 \rightarrow 2 \rightarrow 3 \rightarrow 4$) without stage-skipping, while pairing open-ended 2-hour semi-structured interviews with seven cross-cultural samples yielded rich qualitative insight into moral reasoning.</p>
<p>However, internal and ecological validity are severely limited by reliance on <strong>hypothetical verbal dilemmas</strong> such as the Heinz scenario. Ten-to-sixteen-year-old boys had no personal experience of marriage or cancer bereavement (low mundane realism), verbal responses risked <strong>social desirability bias</strong> to sound noble to an adult interviewer, and Krebs and Denton (2005) demonstrated that abstract moral talk often fails to predict real-world moral behaviour when personal self-interest is at stake.</p>
<p>Furthermore, Kohlberg stage model suffers from both <strong>gender and cultural bias</strong>, limiting population validity. Because the scoring manual was constructed exclusively from 75 American males (androcentrism), <strong>Gilligan (1982)</strong> showed it exhibited beta bias by ranking women relational "ethic of care" at Stage 3 below men abstract rule-based "ethic of justice" at Stage 4. Similarly, <strong>Snarey (1985)</strong> review of 45 studies across 27 cultures revealed that Post-Conventional Stages 5 and 6 reflect Western individualistic ideals, unfairly misclassifying collectivist communal values in rural Malaysian, Taiwanese and Kenyan communities as "immature" conventional reasoning.</p>`
  },

  {
    order: 15,
    title: 'Lesson 8 Retrieval Summary and Bridge to Research Methods 1',
    content: String.raw`<p>Superb work! Both WJEC Unit 2 Section B cornerstone studies are locked in:</p>
<ul>
<li><strong>Milgram (1963) Social Psychology:</strong> 40 New Haven men aged 20–50 (USD 4.50); rigged draw; grey-coated Experimenter + confederate Mr Wallace; 45V real sample shock; 15V–450V switches + 4 prods; <strong>100% to 300V, 65% (26/40) to 450V</strong>; extreme tension & 3 seizures; agentic state & Engaged Followership; Orne & Holland vs Sheridan & King / Hofling (21/22 nurses); Baumrind ethics critique & Burger (2009) 150V ethical replication.</li>
<li><strong>Kohlberg (1968) Developmental Psychology:</strong> 75 Chicago boys aged 10–16 followed 12 yrs to 22–28 + cross-cultural UK, Canada, Taiwan, Mexico, Turkey, Yucatán & Malaysia; 9 hypothetical dilemmas (Heinz); <strong>Level 1 Pre-Conventional (1 Punishment, 2 Self-interest), Level 2 Conventional (3 Good interpersonal, 4 Law & order), Level 3 Post-Conventional (5 Social contract, 6 Universal ethics)</strong>; invariant sequence + 75% Stage 6 resisted Milgram shocks vs Gilligan (1982) ethic of care & Snarey (1985) cultural bias.</li>
</ul>` + checkpoint(
      'Final Lesson 8 mastery check: Which statement accurately connects Kohlberg (1968) moral stages with Milgram (1963) obedience paradigm?',
      [
        { label: 'Kohlberg found that 75% of undergraduates at Post-Conventional Stage 6 refused to shock the learner, compared with only 13% at lower moral stages', correct: true, feedback: 'Brilliant synoptic link! Stage 6 universal ethical principles ("do no harm to an innocent person") empowered participants to defy unjust scientific authority.' },
        { label: 'Kohlberg found that Stage 1 participants were the ONLY ones who defied the Experimenter', correct: false, feedback: 'Reversed! Stage 1 focuses on obeying powerful authority figures, making resistance much harder.' },
        { label: 'Milgram used the Heinz dilemma as his fourth verbal prod', correct: false, feedback: 'Haha, definitely not! Prod 4 was "You have no other choice, you must go on."' },
        { label: 'Both studies tested exclusively female participants', correct: false, feedback: 'Both core studies (40 men in Milgram, 1963; 75 boys in Kohlberg, 1968) tested exclusively male samples!' }
      ]
    )
  }
];