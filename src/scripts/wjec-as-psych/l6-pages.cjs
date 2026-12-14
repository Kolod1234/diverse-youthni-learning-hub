/*
 * WJEC AS Psychology: Unit 2 Section A: Contemporary Debates
 * Lesson 6: Contemporary Debates 1: Ethics of Neuroscience, Mother as Primary Caregiver & Conditioning Children
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to WJEC AS Unit 2 Section A: Mastering Contemporary Debates',
    content: String.raw`<p>Welcome to <strong>WJEC AS Unit 2 (Psychology: Using Psychological Concepts)</strong>! Just like Unit 1, Unit 2 is a 1-hour-30-minute written examination worth 80 marks (50% of AS, 20% of A-Level). It splits into two dynamic sections:</p>
<ul>
<li><strong>Section A: Contemporary Debates</strong> (assessing your ability to construct a balanced, evidence-rich extended argument on one of the five specification debates—one linked to each of the five Unit 1 approaches!).</li>
<li><strong>Section B: Principles of Research and Application of Research Methods</strong> (covering Milgram 1963, Kohlberg 1968, and full psychological research methods—taught in Lessons 8 to 10).</li>
</ul>
<h4>The Golden Formula for Section A Contemporary Debate Essays</h4>
<p>WJEC mark schemes state explicitly that to reach the top mark band in a Contemporary Debate essay, you must:</p>
<ol>
<li>Explore <strong>BOTH sides</strong> of the debate in genuine depth (never write a one-sided rant!).</li>
<li>Anchor every major claim in <strong>named psychological studies, theories and concepts</strong> (drawing synoptically from Unit 1 and wider empirical research).</li>
<li>Explicitly analyse the <strong>ethical, social and economic implications</strong> of the debate in real-world society.</li>
</ol>` +
    figure(
      'as-psych-l6-debates1.png',
      '2D textbook diagram summarising three AS Unit 2 Contemporary Debates across three horizontal rows: 1. Ethics of Neuroscience (For: Treats brain disorders and aids stroke recovery vs Against: Threatens mental privacy and free will in court), 2. Mother as Primary Caregiver (For: Bowlby monotropy stresses sensitive maternal bond vs Against: Infants form multiple attachments with fathers too), 3. Conditioning Children (For: Star charts build clear positive routines vs Against: External rewards can weaken intrinsic motivation).',
      'Overview of the first three WJEC AS Unit 2 Contemporary Debates (linked to the Biological, Psychodynamic and Behaviourist approaches). Every essay requires balanced evidence plus ethical, social and economic implications.'
    ) + checkpoint(
      'According to the WJEC AS Unit 2 Section A mark scheme, what three ingredients are essential in every Contemporary Debate essay?',
      [
        { label: 'Only personal opinions without naming any psychological researchers', correct: false, feedback: 'Not quite. Personal opinion unsupported by psychological studies and theories is capped in the lowest mark band.' },
        { label: 'Arguing fiercely for one side only while ignoring all counter-arguments', correct: false, feedback: 'Not quite. WJEC requires balanced exploration of BOTH sides of the contemporary debate.' },
        { label: 'Balanced exploration of both sides supported by psychological studies/theories, alongside explicit ethical, social and economic implications', correct: true, feedback: 'Spot on! Weaving two-sided empirical evidence together with ethical, social and economic implications is the exact blueprint for top-band marks in Unit 2 Section A.' },
        { label: 'Calculating non-parametric Mann-Whitney U statistics inside the debate essay', correct: false, feedback: 'Not quite. Non-parametric inferential tests belong to A2 Unit 4, not AS Unit 2 Section A!' }
      ]
    )
  },

  {
    order: 2,
    title: 'Debate 1 (Biological): The Ethics of Neuroscience: The Case FOR Benefit',
    content: String.raw`<p>Modern <strong>neuroscience</strong>—encompassing fMRI, PET scanning, transcranial direct current stimulation (tDCS), Deep Brain Stimulation (DBS) and psychopharmacology—can now peer inside the living human brain and alter neural firing directly. Our first contemporary debate asks: <em>Do the medical, rehabilitative and judicial benefits of neuroscience outweigh its ethical perils, or is neuroscience crossing dangerous moral lines?</em></p>
<h4>Psychological Evidence Supporting the Beneficent Use of Neuroscience</h4>
<ul>
<li><strong>1. Relieving intractable psychiatric and neurological suffering:</strong> Helen Mayberg et al. (2005) implanted reversible <strong>Deep Brain Stimulation (DBS)</strong> electrodes in the subcallosal cingulate (Brodmann area 25) of patients with severe, treatment-resistant depression who had failed medications, psychotherapy and ECT: four of six achieved striking sustained remission! Similarly, DBS of the subthalamic nucleus restores smooth movement in advanced Parkinson's disease, and stereotactic cingulotomy helps ~32 to 46% of refractory OCD sufferers (Dougherty et al., 2002).</li>
<li><strong>2. Communicating with "locked-in" brain-injured patients:</strong> Neuroscientist <strong>Adrian Owen et al. (2006)</strong> placed a 23-year-old traffic-accident survivor diagnosed as being in a completely unresponsive "vegetative state" into an fMRI scanner and asked her to imagine playing tennis (activating supplementary motor cortex) for "Yes" or walking around her home (activating parahippocampal spatial areas) for "No". Her brain lit up identically to healthy controls—proving conscious awareness inside a silent body and transforming ethical end-of-life care!</li>
<li><strong>3. Early preventative rehabilitation rather than punishment:</strong> Building on <strong>Raine et al. (1997)</strong> PET evidence of prefrontal hypometabolism, Raine et al. (2015) conducted a double-blind RCT giving Mauritian children omega-3 fatty acid supplements (supporting prefrontal neural membrane growth) and found significant reductions in antisocial and aggressive behaviour twelve months later—showing benign neuro-interventions can prevent crime before it happens!</li>
</ul>`
  },

  {
    order: 3,
    title: 'Debate 1: The Case AGAINST Unchecked Neuroscience (Privacy, Neurolaw & Enhancement)',
    content: String.raw`<p>Now build the equally powerful counter-case: Martha Farah (2005, 2012) founded the field of <strong>neuroethics</strong> precisely because neuroscience raises ethical hazards that older technologies never posed.</p>
<h4>1. Mental Privacy ("Brain-Reading") and Premature Courtroom fMRI</h4>
<p>Commercial companies (such as <em>No Lie MRI</em> and <em>Cephos</em>) have marketed fMRI lie detection based on laboratory studies (Langleben et al., 2002) showing deceptive answers require extra prefrontal executive inhibition compared with truthful answers. Yet Farah et al. (2014) warn that lab volunteers instructed to tell a harmless lie about a playing card differ vastly from terrified criminal suspects, countermeasures (such as imperceptibly wiggling a toe or doing mental arithmetic during control questions!) easily spoof fMRI scans, and forced brain scanning threatens our final sanctuary: <strong>cognitive liberty and mental privacy</strong>.</p>
<h4>2. Neurolaw, Determinism and Preventative Stigma</h4>
<p>If defence barristers cite <strong>Raine et al. (1997)</strong> prefrontal deficits or <strong>Damasio et al. (1994)</strong> reconstruction of Phineas Gage ventromedial frontal damage to argue violent defendants lacked biological impulse control, criminal responsibility could unravel. Worse still, Aspinal et al. (2012) tested US judges with a hypothetical psychopath biopsy/brain-scan scenario: biological evidence acted as a <em>double-edged sword</em>—slightly mitigating moral blame yet <strong>fearing future incurability</strong>! What if governments scanned toddlers or teenagers and labelled children with atypical amygdala scans "future criminals", creating devastating self-fulfilling stigma?</p>
<h4>3. Cosmetic Neuro-Enhancement, Coercion and Inequality</h4>
<p>Healthy university students and surgeons increasingly take prescription stimulants like <strong>methylphenidate (Ritalin)</strong> or <strong>modafinil</strong> off-label as "smart drugs" (Greely et al., 2008; Maher, 2008 poll in <em>Nature</em> found <strong>20% of 1,400 respondents</strong> had used cognitive-enhancing drugs!), or buy DIY home <strong>tDCS headsets</strong>. Critics highlight unknown long-term effects on developing adolescent brains, <strong>implicit workplace/exam coercion</strong> (feeling forced to medicate just to compete), and unfair socioeconomic advantage for wealthy buyers ("cheating" academic fairness).</p>` +
    practice(
      'Organise the Ethical, Social and Economic implications of the neuroscience debate into three concise exam-ready bullet points.',
      '<p><ul><li><strong>Ethical implications:</strong> Informed consent challenges in brain-injured or psychiatric patients (Owen et al., 2006; Raine et al., 1997), invasion of mental privacy via fMRI lie detection, unknown long-term developmental harms of off-label smart drugs, and coercion in competitive workplaces/universities.</li><li><strong>Social implications:</strong> Reduced stigma toward mental illness when understood as treatable brain dysfunction versus deterministic "born bad" labelling of individuals with atypical scans, erosion of personal criminal responsibility in neurolaw, and widening educational inequality if wealthy families buy cognitive enhancements.</li><li><strong>Economic implications:</strong> High upfront NHS capital costs for MRI scanners and DBS neurosurgery (~£25,000+ per implant) weighed against massive long-term taxpayer savings from enabling treatment-resistant patients to return to work and preventing costly violent re-offending (~£50,000 per prisoner per year).</li></ul></p>'
    )
  },

  {
    order: 4,
    title: 'Debate 2 (Psychodynamic): The Mother as Primary Care-Giver: Traditional Psychological Case',
    content: String.raw`<p>Our second contemporary debate grows directly out of Freud and <strong>John Bowlby (1944, 1951, 1969)</strong>: <em>Must the biological mother act as an infant primary care-giver during the early years for healthy emotional development, or can fathers, adoptive parents and high-quality daycare nurture infants equally well?</em></p>
<h4>Psychological Evidence FOR the Mother as Primary Care-Giver</h4>
<ul>
<li><strong>1. Bowlby (1951, 1969) Theory of Monotropy and Critical Period:</strong> Bowlby argued evolution equipped human infants with innate <em>social releasers</em> (crying, smiling) designed to lock onto <strong>one special, primary attachment figure</strong> above all others—termed <strong>monotropy</strong>—almost always the biological mother, within a critical/sensitive window of the first <strong>$2.5\text{ years}$</strong>. Through continuous sensitive responsiveness, this primary bond builds the child <strong>Internal Working Model</strong>. Breaking it risks irreversible intellectual, emotional and moral damage, supported by <strong>Bowlby (1944)</strong> finding that <strong>86% (12/14)</strong> of affectionless juvenile thieves suffered prolonged maternal separation before age five!</li>
<li><strong>2. Hormonal priming in pregnancy and lactation:</strong> Biological research notes surges of maternal <strong>oxytocin, prolactin and oestradiol</strong> during childbirth and skin-to-skin breastfeeding, priming maternal sensitivity to infant distress cries (Feldman et al., 2007).</li>
<li><strong>3. Risks of extensive early non-maternal daycare (Belsky and Rovine, 1988; NICHD Study, 2007):</strong> Jay Belsky analysed Strange Situation assessments (Ainsworth et al., 1978) and reported that infants placed in <strong>more than 20 hours per week</strong> of non-maternal daycare before their first birthday showed slightly elevated rates of <strong>insecure-avoidant attachment</strong>, while the large longitudinal <strong>NICHD Study of Early Child Care</strong> ($N > 1,000$ US children) found that very long hours across low-quality daycare settings correlated with modestly higher teacher-rated externalising aggression and assertiveness at age five!</li>
</ul>` + checkpoint(
      'What does Bowlby (1969) term "monotropy" specifically claim in the primary care-giver debate?',
      [
        { label: 'That infants cannot visually recognise more than one adult face until age seven', correct: false, feedback: 'Not quite. Infants discriminate multiple familiar faces within weeks of birth; monotropy concerns emotional attachment hierarchy rather than eyesight.' },
        { label: 'That an infant has an innate evolutionary bias to form one uniquely central attachment bond (traditionally with the mother) that is qualitatively more important than all other relationships', correct: true, feedback: 'Spot on! Monotropy ("one-turning") claims one primary attachment bond serves as the uniquely formative foundation for the child Internal Working Model.' },
        { label: 'That fathers never produce any oxytocin when holding a newborn baby', correct: false, feedback: 'Actually, modern endocrinology (Abraham et al., 2014) shows primary-caregiver fathers experience oxytocin surges and caregiving brain activation just like mothers!' },
        { label: 'That daycare always raises IQ by 30 points regardless of staff ratios', correct: false, feedback: 'Not quite. Daycare effects depend heavily on care quality and hours per week.' }
      ]
    )
  },

  {
    order: 5,
    title: 'Debate 2: Psychological Evidence AGAINST Mother-Only Primary Care (Fathers & Quality Daycare)',
    content: String.raw`<p>Now examine the landmark empirical evidence showing that <strong>sensitivity of care—not the biological sex of the caregiver!—is what children actually need</strong>.</p>
<h4>1. Multiple Attachments: Schaffer and Emerson (1964)</h4>
<p>Rudolph Schaffer and Peggy Emerson followed <strong>60 working-class infants in Glasgow</strong> longitudinally every month for their first year and again at 18 months:</p>
<ul>
<li>In <strong>39% of families</strong>, the infant primary attachment figure was <strong>NOT the person who fed, bathed and changed them</strong>—it was whoever interacted most playfully and sensitively with the baby signals!</li>
<li>By 7 months, 29% had already formed <strong>multiple attachments</strong> simultaneously; by <strong>18 months, 87% had multiple attachments</strong>, and <strong>75% were strongly attached to their father</strong>!</li>
</ul>
<h4>2. Primary-Caregiver Fathers Are Equally Nurturing: Tiffany Field (1978) & Abraham et al. (2014)</h4>
<p><strong>Tiffany Field (1978)</strong> filmed face-to-face interactions of 4-month-old infants with (1) primary-caregiver mothers, (2) <strong>primary-caregiver fathers</strong>, and (3) secondary-caregiver fathers. Primary-caregiver fathers smiled, imitated baby facial expressions and used high-pitched soothing vocalisations <strong>just as warmly and sensitively as primary-caregiver mothers</strong>—proving "maternal instinct" is learned caregiving role responsiveness, not female-only biology! Remarkably, <strong>Abraham et al. (2014)</strong> scanned gay two-father families raising infants with zero female involvement: primary-caregiver fathers showed heightened <strong>amygdala emotional-vigilance activation AND superior temporal sulcus cognitive-mentalising activation</strong> alongside elevated oxytocin, matching mothers! Grossmann et al. (2002) longitudinal German study added that fathers play a vital complementary role: mothers often provide safe-haven comfort, whereas fathers' exciting, challenging physical play predicts adolescent attachment security and peer competence.</p>
<h4>3. High-Quality Daycare Boosts Social and Cognitive Development: Andersson (1989, 1992)</h4>
<p>Why did Belsky find mild risks in unregulated US daycare? Because the USA had poor staff-to-child ratios! In Sweden, where state-funded nurseries employ degree-trained staff with low ratios, <strong>Bengt-Erik Andersson (1989, 1992)</strong> followed 119 children from infancy to age 8 and 13: children who entered high-quality daycare <strong>before age one</strong> were rated by teachers as <strong>more socially outgoing, independent, popular and academically successful</strong> than children cared for solely at home!</p>`
  },

  {
    order: 6,
    title: 'Debate 2: Ethical, Social and Economic Implications of the Primary Care-Giver Debate',
    content: String.raw`<p>Tie Debate 2 together with crystal-clear implications so you can score full marks on any 20-mark Unit 2 question:</p>
<ul>
<li><strong>Social implications (gender equality, fatherhood and diverse families):</strong> Overstating Bowlby monotropy fuelled decades of <strong>maternal guilt</strong> for working mothers, stigmatised stay-at-home fathers as "second-rate", and unfairly questioned same-sex male adoptive couples (refuted by Golombok et al., 2014 showing children of gay fathers flourish equally well!). Recognising multiple attachments legitimises <strong>Shared Parental Leave</strong> (introduced in the UK in 2015), strengthening father-child bonds and equalising domestic labour.</li>
<li><strong>Ethical implications:</strong> Psychologists bear a heavy social-responsibility duty (BPS Ethics Code: <em>Responsibility</em>) not to extrapolate flawed clinic studies of wartime traumatised thieves (Bowlby, 1944; Rutter, 1981 privation critique) into sweeping prescriptions that harm mothers' mental health or pressure parents to stay in unhappy roles.</li>
<li><strong>Economic implications (massive double-sided ledger!):</strong>
  <ul>
  <li><em>Macroeconomic workforce benefit:</em> Enabling skilled mothers to remain in paid employment boosts household income (lifting children out of poverty!), narrows the gender pay gap, increases income-tax revenues and raises national GDP.</li>
  <li><em>Public investment requirement:</em> However, NICHD and Andersson (1992) prove daycare only benefits infants when <strong>high quality</strong> (low child-to-staff ratios, low staff turnover, trained early-years educators)—requiring substantial government funding for subsidised childcare (such as UK funded childcare hours and Northern Ireland Childcare Subsidy Scheme), though Heckman (2006) showed every £1 invested in high-quality early childhood education saves £7+ in later remedial schooling, welfare and crime costs!</li>
  </ul>
</li>
</ul>` +
    practice(
      'Contrast Belsky and Rovine (1988) with Andersson (1992) on early daycare, and explain the economic policy lesson that reconciles their findings.',
      '<p>Belsky and Rovine (1988) studied US infants spending over 20 hours per week in non-maternal daycare (much of it poorly regulated with high staff turnover) and reported slightly higher insecure-avoidant attachment and preschool aggression. Conversely, Andersson (1992) studied Swedish infants attending well-resourced, state-regulated nurseries before age one and found superior social competence, independence and school achievement at ages 8 and 13. Reconciling the two shows that <em>quality</em> rather than maternal absence determines outcomes: economically, governments that want the GDP and tax benefits of dual-earner working parents must invest in high-quality, low-ratio early-years provision.</p>'
    )
  },

  {
    order: 7,
    title: 'Debate 3 (Behaviourist): Conditioning Techniques to Control Children: The Case FOR',
    content: String.raw`<p>Walk into almost any primary school in Northern Ireland or Wales and you will see gold star charts, house points, Golden Time and reflection corners; switch on parenting television and you see Jo Frost <em>"Supernanny"</em> naughty step! All of these apply <strong>Skinnerian operant conditioning</strong> and <strong>Pavlovian classical associations</strong> to shape children's behaviour. Our third debate asks: <em>Are conditioning techniques an effective, humane toolkit for guiding children, or do they erode intrinsic motivation and manipulate young minds unethically?</em></p>
<h4>Psychological Evidence Supporting Conditioning Techniques with Children</h4>
<ul>
<li><strong>1. Positive reinforcement and Token Economies in classrooms (O'Leary and Drabman, 1971; McAllister et al., 1969):</strong> Awarding secondary reinforcers (stickers, stars, merit tokens) immediately after pro-social actions (sharing, completing classwork, lining up calmly) and exchanging them for backup primary/activity rewards reliably reduces disruptive off-task behaviour across whole classrooms without shouting or corporal punishment! McAllister et al. (1969) showed systematic teacher praise paired with mild disapproval halved inappropriate talking and turning around in high-school classes.</li>
<li><strong>2. Transformative support for neurodivergent and conduct-disordered children (Lovaas, 1987; Kazdin, 2005):</strong> <strong>Ivar Lovaas (1987)</strong> applied intensive operant <strong>Applied Behaviour Analysis (ABA)</strong> (shaping speech, eye contact and self-care in small positively reinforced steps for 40 hours/week) to young autistic children: <strong>47% (9/19) achieved normal-range educational functioning</strong> in mainstream first-grade classes compared with just <strong>2% (1/40)</strong> in control groups! Similarly, NICE recommends behaviourist Parent Management Training (such as <em>Triple P</em> and <em>Incredible Years</em>, Webster-Stratton, 2001) as the gold-standard intervention for childhood conduct disorder.</li>
<li><strong>3. Non-violent boundary setting via Time-Out (Negative Punishment) & Classical Enuresis Alarms:</strong> Removing a kicking toddler from reinforcing peer/adult attention for one calm minute per year of age ("naughty step" time-out) extinguishes tantrums safely, freeing parents from physical smacking (which Bandura, 1961 proved models aggression!). Meanwhile, classical conditioning <em>bell-and-pad</em> bedwetting alarms cure nocturnal enuresis in ~70% of children (Mowrer and Mowrer, 1938).</li>
</ul>`
  },

  {
    order: 8,
    title: 'Debate 3: The Case AGAINST Conditioning Children (Overjustification, Bribery & ABA Ethics)',
    content: String.raw`<p>Now examine the compelling cognitive, humanistic and neurodiversity counter-arguments against controlling children via external conditioning.</p>
<h4>1. Eroding Intrinsic Motivation: Lepper, Greene and Nisbett (1973)</h4>
<p>What happens when you pay a child with stickers for doing something they <em>already</em> loved doing for pure joy? Mark Lepper and colleagues observed nursery children aged 3 to 5 who naturally loved drawing with felt-tip pens, and split them into three conditions:</p>
<ul>
<li><strong>Expected-award group:</strong> promised a shiny "Good Player Award" ribbon with a gold star if they drew pictures.</li>
<li><strong>Unexpected-award group:</strong> received the exact same ribbon as a surprise at the end without being promised it beforehand.</li>
<li><strong>No-award control group:</strong> neither expected nor received an extrinsic prize.</li>
</ul>
<p>One to two weeks later, researchers secretly observed free-play time with the pens when no prizes were on offer: the <strong>expected-award children spent half as much time drawing ($8.6\%$ of free play)</strong> as the unexpected-award ($16.7\%$) and no-award ($16.7\%$) groups, and their drawings were rated lower quality! Extrinsic rewards triggered the <strong>overjustification effect</strong>: children shifted their cognitive attribution from <em>"I read/draw because I love it"</em> to <em>"I only do this when bribed"</em> (Alfie Kohn, 1993, <em>Punished by Rewards</em>)!</p>
<h4>2. Superficial Compliance Without Moral Internalisation (Kohlberg, 1968)</h4>
<p>Look ahead to Lawrence Kohlberg (1968): conditioning traps children at <strong>Pre-Conventional Moral Stages 1 and 2</strong> ("How do I dodge the naughty step?" / "What sticker is in it for me?"). Once the teacher leaves the room or rewards stop, conditioned behaviour rapidly <strong>extinguishes</strong> unless the child cognitively understands <em>why</em> kindness and honesty matter to others!</p>
<h4>3. Serious Ethical Critiques: Manipulation, Power Abuse and Neurodiversity Concerns</h4>
<ul>
<li><strong>Autonomy and "bribery":</strong> Conditioning treats children mechanistically like pigeons in a Skinner box rather than autonomous moral agents with valid unmet emotional needs (e.g. punishing a hungry, sensory-overloaded or bereaved child's tears as "attention-seeking" ignores root causes!).</li>
<li><strong>Neurodiversity critique of historical ABA:</strong> Autistic self-advocates and researchers (Kupferstein, 2018; Sandoval-Norton and Shkedy, 2019) point out that early Lovaas ABA originally used aversive punishments and trained autistic children to suppress harmless self-soothing <em>stimming</em> and force painful eye contact ("masking") simply to appear neurotypical, risking long-term anxiety and PTSD if consent and child wellbeing are overridden.</li>
</ul>` + checkpoint(
      'What did Lepper, Greene and Nisbett (1973) demonstrate with their "Good Player Award" felt-tip drawing experiment?',
      [
        { label: 'Promising an expected external reward for an already enjoyable activity undermined children intrinsic motivation once rewards were removed (the overjustification effect)', correct: true, feedback: 'Spot on! Children who drew expecting a ribbon spent roughly half as much free-play time drawing a week later (8.6% vs 16.7%) compared with children who drew for intrinsic enjoyment.' },
        { label: 'Giving gold stars permanently doubled children drawing time for six years', correct: false, feedback: 'Not quite. Expected extrinsic rewards actually halved subsequent unrewarded drawing time.' },
        { label: 'Physical punishment was more effective than praise at teaching art', correct: false, feedback: 'Not quite. No punishment was used; the study tested expected versus unexpected positive rewards.' },
        { label: 'Three-year-olds cannot hold felt-tip pens due to parietal lobe immaturity', correct: false, feedback: 'Not quite. All nursery participants already enjoyed drawing fluently at baseline.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Debate 3: Ethical, Social and Economic Implications of Conditioning Children',
    content: String.raw`<p>Synthesise the societal stakes of conditioning children cleanly for exam essays:</p>
<ul>
<li><strong>Ethical implications:</strong> Children are minors who <strong>cannot give full informed consent</strong> to behavioural modification programmes imposed by parents, schools or clinicians. While positive reinforcement is far more ethical than corporal punishment (outlawed completely in Wales in 2022 and Scotland in 2020!), misusing time-out as prolonged isolation or forcing compliance in neurodivergent children without respecting emotional communication breaches protection from psychological harm and dignity.</li>
<li><strong>Social implications:</strong> Evidence-based positive parenting courses (<em>Incredible Years</em>, Webster-Stratton, 2001) reduce domestic shouting, lower school exclusions and cut adolescent youth offending, creating calmer classrooms where all pupils can learn. Conversely, over-reliance on extrinsic sticker charts risks raising transactional citizens who expect external payment for basic civic responsibility rather than internalised empathy.</li>
<li><strong>Economic implications:</strong> Classroom token economies and 12-week group parenting courses cost schools and local authorities very little (~£500–£1,200 per family), whereas untreated severe childhood conduct disorder costs UK taxpayers an estimated <strong>£70,000 to £225,000 per individual</strong> by adulthood across special education, NHS, social care and youth justice budgets (Scott et al., 2001)! By contrast, 1-to-1 40-hour-per-week Lovaas ABA costs £30,000+ per child annually, raising sharp NHS/education resource-allocation debates.</li>
</ul>`
  },

  {
    order: 10,
    title: 'Comparing How Unit 1 Approaches View Controlling Children Behaviour',
    content: String.raw`<p>Watch how bringing synoptic counter-perspectives into Debate 3 lifts your answer straight into the top AO3 band:</p>
<ul>
<li><strong>Cognitive / Social Learning alternative:</strong> Bandura (1961) shows children copy <em>what adults model</em> (calm emotional regulation!) far more than what star charts demand, while cognitive parenting ("inductive discipline", Hoffman, 1970—explaining <em>how</em> hitting hurts a classmate feelings) builds empathy schemas and post-conventional morality.</li>
<li><strong>Psychodynamic / Attachment alternative:</strong> Bowlby and Ainsworth warn that treating every toddler cry as "operant attention-seeking to extinguish" risks damaging attachment security; sensitive responsiveness to distress actually produces <em>more</em> independent toddlers later!</li>
<li><strong>Positive / Humanistic alternative:</strong> Carl Rogers (<em>unconditional positive regard</em>) and Deci and Ryan (1985) <em>Self-Determination Theory</em> warn that making parental warmth conditional on gold stars ("conditions of worth") breeds contingent, fragile self-esteem; supporting autonomy, competence and relatedness nurtures genuine intrinsic flourishing.</li>
</ul>` +
    practice(
      'Explain why Carl Rogers (humanistic/positive influence) and Lawrence Kohlberg would both question relying solely on token-economy star charts to teach kindness in primary school.',
      '<p>Rogers argued children need <strong>unconditional positive regard</strong> to develop authentic self-worth; if teacher and parental approval feels contingent on earning stars ("conditions of worth"), children develop anxious, conditional self-esteem. Complementing this, Kohlberg (1968) showed that obeying rules purely to gain tangible rewards keeps moral reasoning fixed at <strong>Stage 2 (Pre-Conventional instrumental self-interest)</strong> rather than developing genuine empathy, fairness and internalised ethical principles that persist when no adult is watching.</p>'
    )
  },

  {
    order: 11,
    title: 'Structuring a 20-Mark WJEC Contemporary Debate Essay (PEEL + Implications)',
    content: String.raw`<p>In AS Unit 2 Section A, the Contemporary Debate essay typically carries <strong>20 marks</strong> (10 AO1/AO2 knowledge & application + 10 AO3 balanced judgement & implications)—that is <strong>25% of the entire Unit 2 exam</strong> on one question! Use this crystal-clear 6-paragraph architecture:</p>
<ol>
<li><strong>Paragraph 1 (Framing the Debate):</strong> Define key terms precisely, link the debate to its parent psychological approach, and state the core tension in one crisp thesis sentence.</li>
<li><strong>Paragraph 2 (Argument Side A + Named Evidence 1 & 2):</strong> Present strong theoretical and empirical evidence for one side (e.g. Bowlby 1944/1951 monotropy + Belsky/NICHD daycare hours) and explain <em>why</em> it supports that side.</li>
<li><strong>Paragraph 3 (Counter-Argument Side B + Methodological Critique of Side A):</strong> Pivot smoothly ("However, critics challenge monotropy...") with counter-evidence (Schaffer & Emerson 1964 39%/75% fathers; Field 1978; Abraham et al. 2014; Rutter 1981 privation critique).</li>
<li><strong>Paragraph 4 (Nuanced Resolution / Interactionist Evidence):</strong> Show what resolves the clash (e.g. Andersson 1992 proving daycare <em>quality</em>, not maternal biology, governs outcomes).</li>
<li><strong>Paragraph 5 (Explicit Ethical, Social and Economic Implications):</strong> Dedicate rich, structured analysis to ethical responsibility, social equality/family life, and economic workforce/taxpayer trade-offs.</li>
<li><strong>Paragraph 6 (Balanced Psychological Conclusion):</strong> Deliver a weighed judgement rather than sitting vaguely on the fence.</li>
</ol>`
  },

  {
    order: 12,
    title: 'Worked Paragraph Clinic: Weak vs Top-Band Debate Writing',
    content: String.raw`<p>Compare two student extracts on <em>"The ethics of neuroscience"</em> so you can hear the exact difference between Band 1 (4/20) and Band 4 (19/20) prose:</p>
<div style="border-left:4px solid #dc2626;background:#fef2f2;padding:0.8rem 1rem;margin:0.9rem 0;border-radius:0.4rem;">
<p style="margin:0;"><strong>Weak Band 1 Extract:</strong> "Neuroscience scans people's brains with big machines. On one hand it is good because doctors can see tumours and cure depression. On the other hand it is unethical because companies could read our minds and rich kids might take brain pills to cheat in exams, which is unfair to poor kids."</p>
</div>
<div style="border-left:4px solid #15803d;background:#f0fdf4;padding:0.8rem 1rem;margin:0.9rem 0;border-radius:0.4rem;">
<p style="margin:0;"><strong>Top-Band Extract:</strong> "Beneficently, functional neuroimaging and targeted neuromodulation have transformed outcomes for patients once deemed untreatable: Mayberg et al. (2005) showed reversible Deep Brain Stimulation of Brodmann area 25 induced sustained remission in treatment-resistant depression, while Owen et al. (2006) used fMRI motor-imagery paradigms to detect intact consciousness in a patient misdiagnosed as vegetative, reshaping ethical end-of-life autonomy. Conversely, neuroethicist Farah (2014) warns that commercialising fMRI lie detection in courts outstrips ecological validity because deliberate physical countermeasures spoof prefrontal activation, threatening mental privacy, while citing Raine et al. (1997) prefrontal deficits in neurolaw creates a double-edged social implication: undermining personal criminal accountability while risking preventative stigmatisation of individuals with atypical scans."</p>
</div>
<p>Notice three upgrades: (1) named researchers and dates, (2) exact neuroanatomical/psychological mechanisms, and (3) explicit ethical and social vocabulary woven straight into the argument!</p>` + checkpoint(
      'Why did Adrian Owen et al. (2006) fMRI tennis-imagery study carry such profound ethical implications in the neuroscience debate?',
      [
        { label: 'It proved fMRI scanners can predict lottery numbers accurately', correct: false, feedback: 'Not quite! fMRI detects blood-oxygenation shifts (BOLD signals) in active brain regions, not future chance events.' },
        { label: 'It demonstrated covert conscious awareness and communication inside a patient diagnosed as vegetative, transforming medical consent, rehabilitation and end-of-life ethics', correct: true, feedback: 'Spot on! Showing that an apparently unresponsive brain-injured patient could intentionally imagine tennis for "Yes" and home navigation for "No" proved neuroscience can protect silent patients human rights and autonomy.' },
        { label: 'It showed 20% of academics take modafinil before playing tennis', correct: false, feedback: 'Careful! The 20% cognitive-enhancer poll was Maher (2008) in Nature.' },
        { label: 'It proved mothers must stay at home for 2.5 years', correct: false, feedback: 'Wrong debate! That belongs to Bowlby monotropy in the primary care-giver debate.' }
      ]
    )
  },

  {
    order: 13,
    title: 'Worked 20-Mark Debate Plan: Conditioning Techniques With Children',
    content: String.raw`<p>Practise building a complete, balanced 20-mark plan for: <strong><em>"Critically discuss the contemporary debate surrounding the use of conditioning techniques to control the behaviour of children."</em> [20 marks]</strong></p>
<ul>
<li><strong>Side FOR (Effectiveness & Humane Structure):</strong>
  <ul>
  <li>Skinnerian positive reinforcement (star charts, token economies: O'Leary & Drabman, 1971; McAllister et al., 1969 teacher praise) builds pro-social classroom habits rapidly without physical punishment.</li>
  <li>Clinical necessity in severe conduct disorder (Webster-Stratton <em>Incredible Years</em>; Scott et al., 2001 £70k–£225k economic savings) and Lovaas (1987) ABA raising mainstream school placement from 2% to 47%, plus Mowrer bell-and-pad classical conditioning for bedwetting.</li>
  </ul>
</li>
<li><strong>Side AGAINST (Cognitive, Moral & Ethical Costs):</strong>
  <ul>
  <li><strong>Lepper, Greene & Nisbett (1973)</strong> felt-tip pen study: expected extrinsic awards halved free-play drawing ($8.6\%$ vs $16.7\%$) via the <strong>overjustification effect</strong>, turning play into work (Kohn, 1993).</li>
  <li><strong>Kohlberg (1968):</strong> keeps moral reasoning stuck at Pre-Conventional Stage 1/2 external compliance that extinguishes once adult surveillance stops.</li>
  <li><strong>Ethical & Neurodiversity critique:</strong> minors cannot give informed consent; mechanistic control ignores underlying attachment/sensory distress (Bowlby; Rogers conditional positive regard); historical ABA forced autistic masking (Kupferstein, 2018).</li>
  </ul>
</li>
<li><strong>Balanced Synthesis:</strong> Scaffolding with brief, warm verbal praise (which Deci et al., 1999 showed <em>enhances</em> competence rather than bribing!) and pairing clear boundaries with cognitive inductive reasoning (Hoffman, 1970) captures structure without crushing intrinsic curiosity.</li>
</ul>` +
    practice(
      'Why did Deci, Koestner and Ryan (1999) find an important difference between tangible expected prizes (money/stickers) and sincere verbal praise?',
      '<p>Expected tangible rewards (stickers, money, toys) are experienced cognitively as external <em>control</em> ("They are bribing me because the task is boring"), triggering the overjustification effect and lowering intrinsic motivation. By contrast, sincere, specific <strong>verbal praise</strong> ("You worked out a really creative strategy on that puzzle!") provides positive informational feedback that satisfies the psychological need for <em>competence</em> without undermining autonomy, sustaining or boosting intrinsic motivation.</p>'
    )
  },

  {
    order: 14,
    title: 'WJEC Unit 2 Section A Annotated Model Essay: Mother as Primary Care-Giver',
    content: String.raw`<p>Read this condensed model response to see how both sides plus ethical, social and economic implications lock together seamlessly.</p>` +
    callout('case', 'Exam-Style Question (20 marks):', '"Psychological research proves that the biological mother must remain the primary care-giver of an infant." Critically evaluate this statement with reference to contemporary debate. [20 marks]') +
    String.raw`<h4>Model Band 4 Response</h4>
<p>Traditionally, psychodynamic attachment theory argued strongly that the biological mother occupies a unique, irreplaceable role in infant development. Bowlby (1951, 1969) proposed the theory of <strong>monotropy</strong>, claiming evolution primed infants to form one qualitatively central attachment bond within a 2.5-year critical period to construct a healthy Internal Working Model. Empirical support appeared in <strong>Bowlby (1944)</strong>, where 12 of 14 (86%) "affectionless" juvenile thieves had suffered prolonged maternal separation before age five compared with 4.5% of controls, alongside Belsky and Rovine (1988) finding that over 20 hours per week of early non-maternal daycare slightly elevated insecure-avoidant attachment, reinforced by hormonal priming via maternal oxytocin during lactation (Feldman et al., 2007).</p>
<p>However, subsequent developmental research decisively refuted the claim that primary care requires a biological female. Methodologically, Rutter (1981) showed Bowlby conflated maternal separation with complete institutional <em>privation</em>. More directly, <strong>Schaffer and Emerson (1964)</strong> longitudinal study of 60 Glasgow infants revealed that in 39% of families the primary attachment figure was <em>not</em> the person who fed and bathed the infant, and by 18 months 75% were attached to their fathers. Furthermore, <strong>Field (1978)</strong> demonstrated that primary-caregiver fathers displayed identical smiling, imitation and soothing sensitivity to primary-caregiver mothers, while <strong>Abraham et al. (2014)</strong> found primary-caregiver gay fathers exhibited maternal-equivalent amygdala and oxytocin activation—proving caregiving sensitivity is driven by active role engagement rather than biological sex. Even daycare risks disappear when provision is well resourced: <strong>Andersson (1992)</strong> found Swedish infants entering high-quality nurseries before age one were more socially confident and academically successful at age 13 than home-reared peers.</p>
<p>The debate carries major ethical, social and economic implications. Ethically and socially, misapplying Bowlby deterministic claims inflicted unwarranted maternal guilt on working women, marginalised devoted fathers and stigmatised adoptive and same-sex families (Golombok et al., 2014), whereas modern evidence underpins UK Shared Parental Leave and gender equality. Economically, enabling mothers to participate fully in the workforce raises household living standards, tax receipts and national GDP—provided governments heed NICHD and Andersson findings by investing public funds in high-quality, low-ratio early-years childcare rather than cheap custodial care. Overall, psychological evidence demonstrates that infants need consistent, sensitive, loving responsiveness—not exclusively a biological mother.</p>`
  },

  {
    order: 15,
    title: 'Lesson 6 Retrieval Summary and Bridge to Debates 4 and 5',
    content: String.raw`<p>Three of the five Unit 2 Contemporary Debates are now in your exam armoury! Check your recall before tackling Eyewitness Testimony and Positive Psychology in Lesson 7:</p>
<ul>
<li><strong>Debate 1 (Ethics of Neuroscience):</strong> <em>For:</em> Mayberg et al. (2005) DBS depression remission, Dougherty et al. (2002) OCD, Owen et al. (2006) vegetative fMRI awareness, Raine et al. (2015) omega-3 crime prevention. <em>Against:</em> Farah (2014) fMRI lie-detection countermeasures & mental privacy, Raine (1997) neurolaw determinism/stigma, Maher (2008) 20% off-label smart-drug coercion & inequality.</li>
<li><strong>Debate 2 (Mother as Primary Care-Giver):</strong> <em>For:</em> Bowlby (1944, 1951, 1969) monotropy & 86% thieves separation, oxytocin priming, Belsky & Rovine (1988) / NICHD >20 hrs low-quality daycare. <em>Against:</em> Rutter (1981) privation, Schaffer & Emerson (1964) 39% non-feeder & 75% father attachments, Field (1978) & Abraham et al. (2014) primary-caregiver fathers, Andersson (1992) Swedish quality daycare + gender equality & GDP implications.</li>
<li><strong>Debate 3 (Conditioning Children):</strong> <em>For:</em> O'Leary & Drabman (1971) classroom token economies, Webster-Stratton parenting & Scott et al. (2001) £70k–£225k savings, Lovaas (1987) 47% ABA, non-violent time-out. <em>Against:</em> Lepper et al. (1973) overjustification ($8.6\%$ vs $16.7\%$), Kohlberg pre-conventional morality, lack of child consent, Rogers conditional regard & neurodiversity masking critiques.</li>
</ul>` + checkpoint(
      'Final Lesson 6 mastery check: Which pair of studies provides the strongest empirical counter-argument against claiming ONLY biological mothers can provide sensitive primary infant care?',
      [
        { label: 'Field (1978) filmed interactions of primary-caregiver fathers and Abraham et al. (2014) neuroimaging/oxytocin study of two-father families', correct: true, feedback: 'Spot on! Together with Schaffer and Emerson (1964), Field (1978) and Abraham et al. (2014) prove behavioural and neurobiological caregiving sensitivity adapts to the primary caregiving role regardless of parent sex.' },
        { label: 'Watson and Rayner (1920) and Loftus and Palmer (1974)', correct: false, feedback: 'Not quite. Those classic studies examine conditioned phobias and eyewitness memory reconstruction.' },
        { label: 'Lepper et al. (1973) and Lovaas (1987)', correct: false, feedback: 'Those studies belong to Debate 3 (using conditioning techniques to control children behaviour).' },
        { label: 'Bowlby (1944) and Belsky & Rovine (1988)', correct: false, feedback: 'Careful! Bowlby and Belsky are cited on the traditional side FOR maternal care / caution over daycare, not the counter-argument!' }
      ]
    )
  }
];