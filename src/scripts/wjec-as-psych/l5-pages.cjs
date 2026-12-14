/*
 * WJEC AS Psychology: Unit 1: Psychology: Past to Present
 * Lesson 5: The Positive Approach: Assumptions, Therapies, Myers & Diener (1995) and Unit 1 Synthesis
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Beyond the Disease Model: Martin Seligman and Positive Psychology',
    content: String.raw`<p>Look back across Lessons 1 to 4: murderers' brains, juvenile delinquency, terrified infants, anxiety neuroses and depression! In his 1998 Presidential Address to the American Psychological Association, <strong>Martin Seligman</strong> pointed out a lopsided bias across twentieth-century psychology. After the Second World War and the founding of the US Veterans Administration in 1946, funding poured into diagnosing and repairing mental illness. Psychology became brilliantly skilled at bringing a suffering person from $-8$ up to $0$ ("not ill"), yet knew remarkably little about how human beings move from $0$ to $+8$: courage, gratitude, creativity, deep love and human flourishing! As Abraham Maslow (1954) and Seligman and <strong>Mihaly Csikszentmihalyi (2000)</strong> argued, <em>psychology is not just the study of weakness and damage; it is also the scientific study of human strength and virtue</em>.</p>
<p>Notice what makes WJEC distinctive among UK exam boards: WJEC specifically includes the <strong>Positive Approach</strong> as its fifth compulsory Unit 1 perspective! Across these fifteen pages you will master:</p>
<ul>
<li><strong>Three core assumptions:</strong> (1) <em>acknowledgement of free will</em>, (2) <em>authenticity of goodness and excellence</em>, and (3) <em>focus on "the good life"</em>.</li>
<li><strong>Relationship formation:</strong> active-constructive responding (Gable et al., 2004), gratitude and shared signature strengths.</li>
<li><strong>Therapies:</strong> <em>Mindfulness</em> (MBSR/MBCT) and <em>Quality of Life Therapy</em> (Frisch, 2006).</li>
<li><strong>Classic evidence:</strong> <strong>David Myers and Ed Diener (1995)</strong> <em>Who is happy?</em></li>
<li><strong>Complete Unit 1 Synthesis:</strong> comparing all five Unit 1 approaches side by side.</li>
</ul>` + checkpoint(
      'What fundamental shift did Seligman and Csikszentmihalyi (2000) call for when launching contemporary positive psychology?',
      [
        { label: 'Abandoning empirical research methods in favour of unverified self-help slogans', correct: false, feedback: 'Careful! Unlike pop-psychology self-help books, positive psychology explicitly uses rigorous empirical methods (experiments, longitudinal studies and meta-analyses) to test what makes life worth living.' },
        { label: 'Rebalancing psychology away from an exclusive "disease model" of repairing pathology toward also scientifically studying human strengths, resilience and flourishing', correct: true, feedback: 'Spot on! Positive psychology complements—rather than replaces—clinical psychology by studying optimal human functioning, character virtues and preventative resilience scientifically.' },
        { label: 'Proving that happiness is 100% determined by household income above £100,000', correct: false, feedback: 'Not quite. As we will see in Myers and Diener (1995), wealth above basic needs correlates surprisingly weakly with subjective well-being!' },
        { label: 'Treating all positive character traits as disguised Freudian defence mechanisms', correct: false, feedback: 'Not quite. Positive psychology explicitly rejects that reductionist Freudian claim through its assumption of the authenticity of goodness and excellence.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Assumptions 1 and 2: Free Will and the Authenticity of Goodness and Excellence',
    content: String.raw`<p>Learn the exact wording of the three WJEC positive psychology assumptions—examiners reward precision here.</p>
<h4>1. Acknowledgement of Free Will</h4>
<p>Whereas biological psychology claims we are driven by genes and neurotransmitters, psychoanalysis by unconscious infantile wishes, and behaviourism by environmental reinforcement histories, the positive approach explicitly <strong>acknowledges human free will and personal agency</strong>. While accepting that genetics (roughly a 40 to 50% baseline happiness set-point, Lykken and Tellegen, 1996) and life circumstances (~10%) influence mood, positive psychologists such as Sonja Lyubomirsky (2005) argue that around <strong>40% of sustainable well-being lies within intentional daily choices</strong>: how we direct our attention, practise gratitude, nurture relationships and choose meaningful goals. We are active authors of our own character growth, not passive puppets of DNA or childhood trauma.</p>
<h4>2. Authenticity of Goodness and Excellence</h4>
<p>In Freudian psychoanalysis, if a nurse worked tirelessly to care for sick strangers, an analyst might suspect <em>sublimation</em> or <em>reaction formation</em> disguising unconscious guilt; in evolutionary biology, altruism might be dismissed as disguised "selfish gene" kin selection. Positive psychology insists on the <strong>authenticity of goodness and excellence</strong>: positive human traits—kindness, fairness, courage, gratitude, curiosity, forgiveness—are <strong>just as real, fundamental and evolved as disease, selfishness or aggression</strong>, not secondary disguises for darker urges!</p>
<p>To classify human strengths with the same rigour that DSM classifies disorders, <strong>Christopher Peterson and Martin Seligman (2004)</strong> created the <em>Values in Action (VIA)</em> handbook: identifying <strong>24 universal character strengths</strong> grouped under six cross-culturally prized virtues (Wisdom, Courage, Humanity, Justice, Temperance and Transcendence). Everyone possesses top <strong>signature strengths</strong> that can be deliberately cultivated.</p>` +
    practice(
      'Explain what positive psychologists mean by "the authenticity of goodness and excellence", contrasting it directly with the psychodynamic view.',
      '<p>The authenticity of goodness and excellence states that positive human qualities such as compassion, integrity, courage and creativity are genuine, primary human capacities in their own right that deserve scientific study on equal footing with mental disorders. By contrast, the psychodynamic approach often treats virtuous behaviour sceptically as a derivative defence mechanism (such as reaction formation or sublimation) masking repressed selfish or aggressive Id drives.</p>'
    )
  },

  {
    order: 3,
    title: 'Assumption 3: Focus on "The Good Life" and Csikszentmihalyi Flow',
    content: String.raw`<p>What does it actually mean to live well? Study the left panel of the verified textbook diagram below showing Seligman (2002) three routes to <strong>"the good life"</strong>.</p>` +
    figure(
      'as-psych-l5-positive.png',
      '2D textbook diagram showing on the left Seligman Three Routes to the Good Life (1. The Pleasant Life: positive emotions and savouring, 2. The Engaged Life: flow and signature character strengths, 3. The Meaningful Life: serving a purpose greater than oneself) and on the right Myers and Diener (1995) Traits of Happy People around Subjective Well-Being (High Self-Esteem, Personal Control, Optimism, Extraversion and Close Relationships).',
      'Core frameworks of the positive approach: Seligman (2002) three-tier architecture of the good life (left) and Myers and Diener (1995) correlates of Subjective Well-Being (right).'
    ) +
    String.raw`<h4>Seligman (2002) Three Dimensions of "The Good Life" (and PERMA, 2011)</h4>
<ol>
<li><strong>The Pleasant Life (hedonic enjoyment):</strong> experiencing positive emotions about the past (gratitude, forgiveness), present (savouring sensory pleasures, mindfulness) and future (hope, optimism). Enjoyable, yet fleeting if pursued alone because we quickly habituate to luxuries (the <em>hedonic treadmill</em>).</li>
<li><strong>The Engaged Life (eudaimonic absorption / <em>Flow</em>):</strong> deploying your signature strengths in work, music, sport or study to enter <strong>Mihaly Csikszentmihalyi (1990) state of <em>Flow</em></strong>—total, effortless absorption where high personal <strong>skill</strong> meets a high, clear <strong>challenge</strong> (neither boringly easy nor overwhelmingly anxious), self-consciousness vanishes and hours feel like minutes!</li>
<li><strong>The Meaningful Life:</strong> applying your signature strengths in service of something larger than yourself—family, community, justice, youth work, science or faith. Seligman (2011) later expanded this into <strong>PERMA</strong>: <strong>P</strong>ositive emotion, <strong>E</strong>ngagement, <strong>R</strong>elationships, <strong>M</strong>eaning and <strong>A</strong>ccomplishment.</li>
</ol>
<p>Seligman also connects the good life to three life domains: positive <strong>connection to others</strong> (intimacy, altruism), <strong>positive individual traits</strong> (integrity, resilience, creativity) and <strong>life regulation</strong> (purposeful self-control and autonomy).</p>` + checkpoint(
      'According to Mihaly Csikszentmihalyi (1990), under what specific balance of task challenge and personal skill is a person most likely to experience "flow" (the Engaged Life)?',
      [
        { label: 'When task challenge is extremely high and personal skill is very low', correct: false, feedback: 'Not quite. High challenge paired with low skill produces acute anxiety rather than flow.' },
        { label: 'When task challenge is near zero and personal skill is very high', correct: false, feedback: 'Not quite. High skill paired with trivial challenge produces boredom or apathy rather than absorbed flow.' },
        { label: 'When a stretching, clear task challenge is closely matched by high personal skill and immediate feedback', correct: true, feedback: 'Spot on! Flow emerges right in the sweet-spot channel where high skill meets an equally stretching challenge, absorbing total attention so time seems to fly.' },
        { label: 'Only while passively watching television on a sofa', correct: false, feedback: 'Actually, Csikszentmihalyi Experience Sampling studies found passive TV watching produced some of the LOWEST flow and lowest alertness scores of the week!' }
      ]
    )
  },

  {
    order: 4,
    title: 'Applying Positive Psychology Assumptions to Relationship Formation',
    content: String.raw`<p>Traditional relationship research spent decades studying divorce predictors: criticism, contempt, stonewalling and jealousy! Positive psychology asks the flip question: what active strengths help two people spark and sustain a thriving, joyful bond?</p>
<h4>1. Active-Constructive Responding (Gable, Reis, Impett and Asher, 2004)</h4>
<p>Shelly Gable and colleagues discovered that how a prospective partner responds when things go <strong>right</strong> (<em>capitalisation</em>) predicts relationship formation and satisfaction even more strongly than how they react during crises! Imagine telling someone you are dating: <em>"I just got offered my top-choice university placement!"</em> Four response styles exist:</p>
<ul>
<li><strong>Active-Constructive (enthusiastic, authentic celebration):</strong> <em>"That is brilliant news! Tell me everything—which part of your interview clinched it? Let's celebrate tonight!"</em> (Builds positive emotion, intimacy and trust.)</li>
<li><strong>Passive-Constructive (understated, flat):</strong> <em>"Nice one, well done"</em> (while scrolling on their phone).</li>
<li><strong>Active-Destructive (quashing the joy):</strong> <em>"Won't the workload be exhausting and expensive?"</em></li>
<li><strong>Passive-Destructive (ignoring / hijacking):</strong> <em>"Cool—anyway, guess how bad traffic was for me."</em></li>
</ul>
<p>Only <strong>active-constructive responding</strong> predicted higher intimacy, daily positive affect and relationship longevity!</p>
<h4>2. Authenticity of Character Strengths, Gratitude and Shared Flow</h4>
<p>Using <strong>free will</strong>, partners intentionally cultivate relationship flourishing through expressed <strong>gratitude</strong> (Algoe et al., 2010 described gratitude as a "find, remind and bind" emotion that signals responsiveness and deepens romantic attraction), mutual recognition of each other's <strong>authentic signature strengths</strong> (Kashdan et al., 2018), and engaging together in novel, challenging shared activities that generate joint <strong>flow</strong> (Aron et al., 2000).</p>` +
    practice(
      'Apply both "acknowledgement of free will" and "focus on the good life" to explain how two people can actively build a strong romantic relationship.',
      '<p>Through <strong>acknowledgement of free will</strong>, positive psychology argues partners are not trapped by childhood attachment insecurities or fixed evolutionary instincts; they can consciously choose daily relationship-enhancing behaviours such as expressing sincere gratitude (Algoe et al., 2010) and practising active-constructive responding when their partner shares good news (Gable et al., 2004). Through <strong>focus on the good life</strong>, couples cultivate the <em>pleasant life</em> by savouring joyful moments together, the <em>engaged life</em> by pursuing stretching shared hobbies that create mutual flow, and the <em>meaningful life</em> by building shared values and supporting community or family goals beyond themselves.</p>'
    )
  },

  {
    order: 5,
    title: 'Positive Therapy 1: Mindfulness (MBSR and MBCT)',
    content: String.raw`<p>Rooted in 2,500-year-old Buddhist contemplative practice and adapted into secular clinical medicine by <strong>Jon Kabat-Zinn (1979)</strong> as <em>Mindfulness-Based Stress Reduction (MBSR)</em>—and later combined with cognitive principles by <strong>Zindel Segal, Mark Williams and John Teasdale (2002)</strong> as <em>Mindfulness-Based Cognitive Therapy (MBCT)</em>—<strong>mindfulness</strong> defines mental wellbeing through intentional, present-moment, non-judgemental awareness.</p>
<h4>Why Rumination Traps Us—and How Mindfulness Frees Attention</h4>
<p>Much human misery stems from time-travelling on mental autopilot: endlessly <strong>ruminating</strong> over past regrets or catastrophising about imaginary future threats. Unlike Beck CBT—which disputes the <em>content</em> of negative thoughts ("Is that thought factually true?")—mindfulness transforms our <strong>relationship</strong> to thoughts (<strong>metacognitive decentering</strong>): learning to watch a bleak thought drift past like a cloud in the sky or a leaf on a stream ("I notice my mind is having the thought that I might fail") without fighting it, judging oneself or spiralling into panic.</p>
<h4>Main Components of an 8-Week Mindfulness Programme</h4>
<ol>
<li><strong>Focused breath awareness (anchoring):</strong> Sitting upright in weekly 2-hour classes (plus daily 20-to-40-minute audio practice), clients focus gently on the physical sensation of air entering and leaving the nostrils or abdomen. Whenever the mind inevitably wanders, the client notices where it went with kindly curiosity—never self-criticism!—and escorts attention back to the breath, training executive attention networks like a muscle.</li>
<li><strong>The Body Scan meditation:</strong> Moving non-judgemental awareness slowly from toes to crown, noticing tension, warmth or tingling and breathing <em>into</em> discomfort with acceptance rather than resistance.</li>
<li><strong>Informal everyday mindfulness & the 3-Minute Breathing Space:</strong> Bringing full sensory awareness to ordinary routines (mindful eating of a single raisin, mindful walking) and using a rapid 3-step pause (<em>Acknowledge present experience $\rightarrow$ Gather attention on the breath $\rightarrow$ Expand awareness back into wise choice</em>) whenever stress spikes.</li>
</ol>`
  },

  {
    order: 6,
    title: 'Positive Therapy 2: Quality of Life Therapy (QoLT), Plus Therapy Evaluation',
    content: String.raw`<p>Your second WJEC positive therapy option is <strong>Quality of Life Therapy (QoLT)</strong>, developed by <strong>Michael Frisch (2006)</strong> to help both clinical patients and non-clinical coaching clients measurably raise life satisfaction across the whole of life, not merely erase symptoms.</p>
<h4>Main Components of Frisch (2006) Quality of Life Therapy</h4>
<ul>
<li><strong>1. The Quality of Life Inventory (QOLI):</strong> Before therapy begins, the client completes a standardised questionnaire rating both the personal <em>importance</em> and current <em>satisfaction</em> across <strong>16 core domains of life</strong> (including Health, Self-Esteem, Goals and Values, Money, Work, Play, Learning, Creativity, Helping, Love, Friends, Children, Relatives, Home, Neighbourhood and Community).</li>
<li><strong>2. The Five-Path CASIO Blueprint for Fulfilment:</strong> For any domain scoring high importance yet low satisfaction, therapist and client apply five flexible strategies:
  <ul>
  <li><strong>C — Circumstances:</strong> practically improve objective real-world conditions (e.g. joining a choir to build friendships, negotiating flexible work hours).</li>
  <li><strong>A — Attitude:</strong> reframe how the client perceives and interprets the situation when objective circumstances cannot immediately change.</li>
  <li><strong>S — Standards of fulfilment:</strong> set realistic, achievable personal goals rather than perfectionistic social comparisons.</li>
  <li><strong>I — Importance (re-prioritising):</strong> consciously place higher weight on thriving, controllable areas of life (such as family, learning or helping others) and lower weight on blocked areas.</li>
  <li><strong>O — Overall satisfaction in OTHER areas:</strong> boost neglected domains that need no crisis to enjoy (such as play, nature and creativity) so overall subjective well-being rises even while one tough problem is still being solved!</li>
  </ul>
</li>
</ul>
` + figure(
      'as-psych-l5-p6-qolt.png',
      'Five-step 2D textbook flowchart of Frisch (2006) CASIO Model of Quality of Life Therapy: C: Circumstances -> A: Attitude -> S: Standards -> I: Importance -> O: Other Life Areas.',
      'Michael Frisch (2006) five-pathway CASIO model for boosting satisfaction across the 16 domains of the Quality of Life Inventory.'
    ) + String.raw`<h4>Evaluating Mindfulness & Quality of Life Therapy (Effectiveness and Ethics)</h4>
<ul>
<li><strong>Effectiveness evidence:</strong> Teasdale et al. (2000) and <strong>Kuyken et al. (2015, PREVENT trial in <em>The Lancet</em>, $N=424$)</strong> demonstrated that for patients with three or more previous episodes of major depression, 8-week MBCT was <strong>just as effective as maintenance antidepressant medication</strong> at preventing relapse over two years (~44% vs 47% relapse), leading NICE to endorse MBCT on the NHS! Neuroimaging by Hölzel et al. (2011) even showed 8 weeks of MBSR increased grey-matter density in the left hippocampus and reduced amygdala reactivity. Rodrigue et al. (2005, 2011) RCTs with lung- and kidney-transplant waiting-list patients found Frisch QoLT produced significantly higher quality of life, lower distress and better social intimacy than supportive therapy controls, sustained at follow-up.</li>
<li><strong>Practical & ethical limitations:</strong> Both therapies demand sustained daily practice and self-discipline (high drop-out if clients want instant relief). Crucially, Farias and Wikholm (2015, <em>The Buddha Pill</em>) and Lindahl et al. (2017) documented that in a minority (~5–8%) of vulnerable trauma or psychosis survivors, prolonged silent meditation can trigger <strong>acute dissociation, panic flashbacks or depersonalisation</strong>—raising vital ethical duties for pre-screening and informed consent about meditation risks! Furthermore, "McMindfulness" (Purser, 2019) critiques corporate employers who offer lunchtime meditation apps to silence complaints about unsafe workloads and low pay.</li>
</ul>` + checkpoint(
      'In Michael Frisch (2006) Quality of Life Therapy, what does the "O" in the five-part CASIO strategy stand for?',
      [
        { label: 'Occipital lobe electrical stimulation', correct: false, feedback: 'Not quite. Brain stimulation belongs to biological neurosurgery.' },
        { label: 'Operant punishment of negative facial expressions', correct: false, feedback: 'Not quite. Operant punishment belongs to behaviourism.' },
        { label: 'Boosting Overall satisfaction in OTHER domains of life (such as play, friendships or helping) even while one difficult area cannot yet be fixed', correct: true, feedback: 'Spot on! CASIO stands for Circumstances, Attitude, Standards, Importance, and Overall satisfaction in OTHER life domains across the 16 QOLI areas.' },
        { label: 'Oedipal dream interpretation', correct: false, feedback: 'Not quite. Oedipal interpretation belongs to psychoanalysis.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Classic Evidence: Myers and Diener (1995) "Who is Happy?" Context and Method',
    content: String.raw`<p>Your compulsory WJEC Unit 1 classic piece of evidence for the positive approach is <strong>David G. Myers and Ed Diener (1995)</strong>: <em>Who is happy?</em>, published in <em>Psychological Science</em>.</p>
<h4>Background and Aim</h4>
<p>Myers and Diener noted a glaring imbalance in psychological literature: between 1967 and 1994, <em>Psychological Abstracts</em> indexed <strong>46,380 articles on depression, 36,851 on anxiety and 5,099 on anger</strong>, compared with just <strong>2,389 on happiness, 2,340 on life satisfaction and 405 on joy</strong>—roughly a <strong>17-to-1 ratio</strong> of negative to positive states! Meanwhile, popular folklore assumed happiness belonged exclusively to the young, wealthy or carefree. Myers and Diener aimed to synthesise decades of cross-national empirical surveys and longitudinal studies to establish scientifically who actually enjoys high <strong>Subjective Well-Being (SWB)</strong>—and what factors truly predict it.</p>
<h4>How Subjective Well-Being (SWB) Was Operationalised and Methodology</h4>
<p>Notice carefully: Myers and Diener (1995) is <strong>not</strong> a single small laboratory experiment; it is a large-scale <strong>secondary review / meta-analytic synthesis of cross-sectional social surveys, naturalistic experience-sampling studies and cross-national representative polls</strong> (including Ronald Inglehart World Values Survey of nearly <strong>170,000 adults across 16 nations</strong>, US National Opinion Research Center annual surveys, and Diener student/family reports).</p>
<p>Across these studies, <strong>Subjective Well-Being (SWB)</strong> is defined by three components:</p>
<ol>
<li>Relative presence of frequent <strong>positive affect</strong> (pleasant emotions)</li>
<li>Relative absence of <strong>negative affect</strong> (unpleasant distress)</li>
<li>Global cognitive judgement of <strong>life satisfaction</strong></li>
</ol>
<p>Even simple single-item survey questions (<em>"Taking all things together, would you say you are very happy, quite happy, or not very happy?"</em>) and multi-item scales like Diener <em>Satisfaction With Life Scale</em> showed good temporal stability, converged with peer/family ratings and smiling frequency, and were relatively uncontaminated by social desirability scales.</p>`
  },

  {
    order: 8,
    title: 'Myers and Diener (1995): Key Findings—Demographics Myths vs True Predictors',
    content: String.raw`<p>Myers and Diener (1995) shattered three widespread demographic myths before identifying four reliable predictors of happiness. Know BOTH halves for top marks!</p>
` + figure(
      'as-psych-l5-p8-myers-diener.png',
      '2D textbook comparison diagram of Myers and Diener (1995) Who Is Happy?: Demographic Myths Refuted (Age 80% Satisfied, Gender Equal Global SWB, Extra Wealth Above Needs) versus True Happiness Predictors (Inner Traits Optimism and Control, Close Relationships, Flow in Work and Leisure, Spiritual Faith).',
      'Headline synthesis of Myers and Diener (1995): refuting demographic myths while identifying the four reliable psychological correlates of Subjective Well-Being.'
    ) + String.raw`<h4>Part A: Three Demographic Myths Refuted</h4>
<ul>
<li><strong>1. Myth of Age:</strong> Happiness does <strong>not</strong> slump in middle age or old age! Across 169,776 people in 16 nations (Inglehart, 1990), around <strong>80%</strong> of every age bracket from 20-year-olds to 80-year-olds rated themselves "satisfied" with life; teenage melodrama and elderly gloom are exaggerated stereotypes (only the types of emotion shift slightly, with thrilling highs mellowing into calmer contentment).</li>
<li><strong>2. Myth of Gender:</strong> Men and women report virtually <strong>identical global happiness</strong> (~80% satisfied across 16 nations; meta-analysis of 146 studies by Haring et al., 1984 showed gender explained less than 1% of variance!). Why then do women experience twice the rate of depression and men five times the rate of alcoholism/antisocial personality? Because women tend to feel <em>both</em> deeper sadness <em>and</em> more intense joy when stressed or happy, balancing global SWB!</li>
<li><strong>3. Myth of Race/Culture & Wealth (above subsistence):</strong> African Americans and European Americans scored similarly on SWB and self-esteem despite income disparities. Cross-nationally, national wealth correlated with SWB ($r \approx +0.67$) mainly because extreme poverty denies clean water, food and political rights—yet once basic needs are met, wealth adds astonishingly little! In the USA between <strong>1957 and 1990, real personal income doubled</strong> (more cars, dishwashers, air conditioning), yet the proportion reporting themselves "very happy" stayed completely flat at <strong>35% in 1957 vs 32% in 1993</strong> (the <em>Easterlin paradox</em> / adaptation-level hedonic treadmill)! Even <em>Forbes</em> 100 wealthiest billionaires scored only fractionally above average Americans ($4.1$ vs $3.8$ out of 5, Diener et al., 1985).</li>
</ul>
<h4>Part B: Four True Predictors of Happy People</h4>
<ol>
<li><strong>Four inner traits:</strong> Happy people consistently display high <strong>self-esteem</strong> (especially in individualistic Western nations), a sense of <strong>personal control</strong> (internal locus of control—nursing-home residents given choice over plants/schedules lived happier, longer lives, Langer and Rodin, 1976), <strong>optimism</strong> (expecting efforts to succeed), and <strong>extraversion</strong> (sociable warmth whether living alone or with others).</li>
<li><strong>Supportive close relationships and marriage:</strong> Deep friendships and happy marriage strongly buffer stress; across US surveys, <strong>39 to 40% of married adults</strong> reported being "very happy" versus <strong>23 to 24% of never-married adults</strong> (and 12% of separated adults), holding true for both men and women!</li>
<li><strong>Work and leisure creating "Flow":</strong> Meaningful, challenging work and active leisure hobbies (sport, music, volunteering) foster Csikszentmihalyi <em>flow</em>, whereas unemployment scars SWB well beyond lost wages and passive TV-watching breeds apathy.</li>
<li><strong>Religious or spiritual faith:</strong> Actively religious individuals report higher life satisfaction and cope markedly better with bereavement or disability, combining social community support with transcendent meaning and hope beyond mortality.</li>
</ol>` + checkpoint(
      'What striking historical finding from the United States (1957 to 1993) did Myers and Diener (1995) cite to demonstrate that rising material wealth above basic needs does not buy rising national happiness?',
      [
        { label: 'Real per-capita income doubled between 1957 and the early 1990s, yet the percentage of Americans saying they were "very happy" slipped slightly from 35% to 32%', correct: true, feedback: 'Spot on! Once food, shelter and safety are met, human adaptation (the hedonic treadmill) and upward social comparison neutralise extra material luxuries.' },
        { label: 'Billionaires on the Forbes 100 list reported 0% happiness compared with 95% in unemployed workers', correct: false, feedback: 'Not quite. Forbes billionaires actually scored slightly above average (4.1 vs 3.8), and unemployment significantly lowers SWB.' },
        { label: 'Happiness peaked sharply at age 18 and fell to 10% by age 70', correct: false, feedback: 'Not quite. Inglehart 16-nation survey (~170,000 people) showed ~80% life satisfaction across every adult age group.' },
        { label: 'Men scored 40% higher on global happiness than women across 146 studies', correct: false, feedback: 'Not quite. Men and women reported nearly identical global Subjective Well-Being across 146 studies.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Evaluating Myers and Diener (1995): Methodology, Ethics and Social Implications',
    content: String.raw`<p>Evaluate Myers and Diener (1995) with the same analytical rigour you applied to Raine, Bowlby, Watson and Loftus.</p>
<h4>1. Methodological Evaluation</h4>
<ul>
<li><strong>Immense sample size and cross-national breadth (high population validity):</strong> Synthesising representative surveys of nearly 170,000 citizens across 16 nations alongside daily experience-sampling beepers avoids the tiny, unrepresentative student or clinical samples of Watson ($N=1$) or Raine ($N=82$).</li>
<li><strong>Correlational designs cannot prove direction of causation:</strong> Finding that 40% of married adults vs 24% of single adults are "very happy" is a correlation! Does marriage <em>make</em> people happy, or are naturally cheerful, optimistic, extraverted people simply more attractive as marriage partners in the first place (Confirmed partially by Lucas et al., 2003 longitudinal tracking!)? The same bidirectional puzzle applies to optimism, church attendance and friendships.</li>
<li><strong>Self-report validity and transient mood biases:</strong> Asking people to rate their entire life satisfaction on a 1-to-5 scale can be temporarily skewed by whether the sun is shining that afternoon or whether they found a coin on the photocopier minutes earlier (Schwarz and Clore, 1983)—though Myers and Diener countered this by triangulating self-reports against informant ratings from family and multi-week experience sampling.</li>
<li><strong>Cultural ethnocentrism in defining "happiness":</strong> Notice Myers and Diener own caveat: high personal <em>self-esteem</em> correlated strongly with SWB in individualistic Western nations (USA, UK), yet far more weakly in collectivist East Asian cultures (Japan, China), where relational harmony and modesty matter more than personal pride (Suh et al., 1998)!</li>
</ul>
<h4>2. Ethical Issues and Social Implications</h4>
<ul>
<li><strong>Minimal direct ethical risk, yet interpretive sensitivity:</strong> Secondary analysis of anonymous consenting adult surveys carries minimal participant risk, though claiming racial minorities or low-income citizens are "just as happy" must never be twisted politically to excuse systemic discrimination or underfunded public services!</li>
<li><strong>Major positive social and economic implications:</strong> Myers and Diener inspired governments worldwide—including the <strong>UK Office for National Statistics (ONS) National Well-Being Programme</strong> launched in 2010 and New Zealand "Wellbeing Budget"—to measure societal progress via citizen mental flourishing, green spaces, community connection and employment quality rather than crude Gross Domestic Product (GDP) alone!</li>
</ul>` +
    practice(
      'Explain why the correlational nature of survey data in Myers and Diener (1995) limits conclusions about marriage and happiness, and state one way longitudinal research helps clarify this.',
      '<p>Cross-sectional surveys showing married adults report higher happiness (40% vs 24% never-married) measure a co-occurring relationship without manipulating an independent variable, leaving two competing causal arrows plus third variables: marriage may provide emotional support that increases happiness, OR pre-existing extraversion and optimism may make happy individuals more likely to marry and stay married. Prospective longitudinal studies (following thousands of single adults over 15 years before and after marriage) help separate baseline happiness set-points from post-marriage changes.</p>'
    )
  },

  {
    order: 10,
    title: 'Evaluating the Positive Approach as a Whole',
    content: String.raw`<p>How strong is positive psychology as the newest of the five Unit 1 approaches?</p>
<h4>Major Strengths of the Positive Approach</h4>
<ul>
<li><strong>Corrects pathology bias while retaining empirical science:</strong> Unlike humanistic psychology of the 1960s (Maslow and Rogers, which relied heavily on qualitative phenomenology and struggled for mainstream academic acceptance), Seligman explicitly anchored positive psychology in <strong>randomised controlled trials, neuroimaging (Hölzel et al., 2011) and large cross-national datasets</strong>, winning NHS adoption for MBCT and school resiliency curricula.</li>
<li><strong>Empowering, non-stigmatising recognition of free will:</strong> By affirming personal agency and universal signature strengths, positive interventions empower everyday citizens, pupils and workplaces preventatively—avoiding the fatalism of genetic or Freudian determinism.</li>
</ul>
<h4>Major Weaknesses of the Positive Approach</h4>
<ul>
<li><strong>"Tyranny of the positive attitude" (Held, 2004; Ehrenreich, 2009):</strong> Insisting that happiness lies 40% in personal mindset risks making people who are grieving, unemployed, chronically ill or discriminated against feel doubly guilty—blamed not only for their hardship, but for failing to "stay positive"!</li>
<li><strong>Undervaluing the adaptive function of negative emotions (Lazarus, 2003; Norem, 2001):</strong> Anger motivates collective resistance against injustice, grief honours love, anxiety prompts exam revision (<em>defensive pessimism</em>), and realistic sadness protects us from reckless risk. Dividing emotions simplistically into "positive = good" and "negative = bad" ignores context ("Second Wave Positive Psychology", Wong, 2011; Lomas and Ivtzan, 2016 now integrates light and dark!).</li>
<li><strong>Western individualistic cultural bias (Christopher and Hickinbottom, 2008):</strong> Defining the good life around personal optimism, self-esteem and individual autonomy reflects American cultural ideals rather than collectivist interdependent traditions.</li>
</ul>`
  },

  {
    order: 11,
    title: 'Complete AS Unit 1 Synoptic Comparison Matrix: All Five Approaches',
    content: String.raw`<p>Bookmark this page for your exam revision! Every comparative question in WJEC AS Unit 1 can be answered effortlessly from this five-approach synthesis table:</p>
` + figure(
      'as-psych-approaches-spectrum.png',
      '2D textbook spectrum placing all five WJEC Unit 1 psychological approaches along the Scientific Rigour continuum from Objective Lab Science (Biological, Behaviourist, Cognitive) through Positive Psychology to Subjective Clinical Interpretation (Psychodynamic).',
      'All five WJEC AS Unit 1 approaches compared along the scientific-methodology spectrum.'
    ) + String.raw`<table style="width:100%;border-collapse:collapse;margin:0.8rem 0;font-size:0.86rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.5rem;text-align:left;">Approach</th>
<th style="padding:0.5rem;text-align:left;">Nature vs Nurture</th>
<th style="padding:0.5rem;text-align:left;">Determinism vs Free Will</th>
<th style="padding:0.5rem;text-align:left;">Reductionism vs Holism</th>
<th style="padding:0.5rem;text-align:left;">Classic Study & Therapies</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">Biological</td>
<td style="padding:0.5rem;">Nature (genes, EEA, brain lobes, synapses)</td>
<td style="padding:0.5rem;">Hard biological determinism</td>
<td style="padding:0.5rem;">Biological reductionism</td>
<td style="padding:0.5rem;">Raine et al. (1997); Drug therapy / Psychosurgery</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">Psychodynamic</td>
<td style="padding:0.5rem;">Interactionist (innate Id drives + early parenting)</td>
<td style="padding:0.5rem;">Hard psychic determinism</td>
<td style="padding:0.5rem;">More holistic/idiographic, yet reduces to instincts</td>
<td style="padding:0.5rem;">Bowlby (1944); Dream analysis / Group psychotherapy</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">Behaviourist</td>
<td style="padding:0.5rem;">Extreme nurture (<em>tabula rasa</em> conditioning)</td>
<td style="padding:0.5rem;">Hard environmental determinism</td>
<td style="padding:0.5rem;">Environmental S-to-R reductionism</td>
<td style="padding:0.5rem;">Watson & Rayner (1920); SD / Aversion therapy</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">Cognitive</td>
<td style="padding:0.5rem;">Interactionist (innate CPU hardware + learned schemas)</td>
<td style="padding:0.5rem;">Soft determinism</td>
<td style="padding:0.5rem;">Machine reductionism</td>
<td style="padding:0.5rem;">Loftus & Palmer (1974); CBT / REBT</td>
</tr>
<tr>
<td style="padding:0.5rem;font-weight:700;">Positive</td>
<td style="padding:0.5rem;">Interactionist (set-point + intentional cultivation)</td>
<td style="padding:0.5rem;">Champions conscious Free Will</td>
<td style="padding:0.5rem;">Broadly holistic (16 QOLI life domains, PERMA)</td>
<td style="padding:0.5rem;">Myers & Diener (1995); Mindfulness / QoLT</td>
</tr>
</tbody>
</table>` + checkpoint(
      'Looking across all five WJEC AS Unit 1 approaches, which pair BOTH adopt interactionist views of nature-nurture AND use active, collaborative homework-based talking or mindfulness therapies?',
      [
        { label: 'Biological and Behaviourist', correct: false, feedback: 'Not quite. Biological leans strongly toward nature with passive physical therapies, while Behaviourist leans strongly toward blank-slate nurture.' },
        { label: 'Cognitive and Positive', correct: true, feedback: 'Spot on! Both recognise innate human capacities shaped by experience, respect client agency (soft determinism / free will), and use structured active skills practice (CBT/REBT and MBCT/QoLT).' },
        { label: 'Psychodynamic and Biological', correct: false, feedback: 'Not quite. Both are hard-deterministic and neither uses structured weekly homework like CBT or QoLT.' },
        { label: 'Behaviourist and Psychodynamic', correct: false, feedback: 'Not quite. Both are deterministic and clash sharply over observable stimuli versus unconscious dream symbolism.' }
      ]
    )
  },

  {
    order: 12,
    title: 'Synoptic Comparison: Comparing the Five Classic Studies',
    content: String.raw`<p>WJEC Unit 1 can also ask you to compare two classic studies across methodology, ethics or social implications. Notice these razor-sharp contrasts:</p>
<ul>
<li><strong>Experimental Control vs Naturalistic / Survey Breadth:</strong>
  <ul>
  <li><em>True lab experiments:</em> <strong>Loftus and Palmer (1974)</strong> ($N=45$ and $N=150$) and <strong>Watson and Rayner (1920)</strong> ($N=1$ case experiment) actively manipulated an IV, giving stronger causal inference than correlational/quasi designs.</li>
  <li><em>Quasi-experimental / clinical comparison:</em> <strong>Raine et al. (1997)</strong> ($N=82$) and <strong>Bowlby (1944)</strong> ($N=88$) studied pre-existing naturally occurring groups (NGRI murderers; juvenile thieves) because you cannot ethically assign brain abnormalities or nine-month maternal separation!</li>
  <li><em>Large secondary review:</em> <strong>Myers and Diener (1995)</strong> synthesised ~170,000+ survey respondents globally—highest population validity, lowest direct experimental control.</li>
  </ul>
</li>
<li><strong>Ethical Evolution Over Time ("Past to Present"!):</strong> Notice why the unit is titled <em>Past to Present</em>! In 1920, Watson and Rayner deliberately terrified a nine-month-old baby and left his phobia untreated before formal ethics codes existed. By 1944, Bowlby observed clinical patients without causing separation, though risking stigma. By 1974 and 1995/1997, institutional ethics boards enforced adult consent, urine/medical safety protocols and debriefing—demonstrating how psychological ethics matured across the twentieth century.</li>
</ul>`
  },

  {
    order: 13,
    title: 'Worked Clinical Application: Applying Mindfulness and QoLT',
    content: String.raw`<p>Practise applying positive therapies precisely to a realistic exam scenario.</p>` +
    callout('case', 'Scenario:', 'Siobhan, a 34-year-old solicitor in Derry, recovered from two episodes of depression in her twenties. Recently, long office hours have crowded out her choir singing and hillwalking, and whenever she feels tired she panics: "My depression is coming back and I cannot stop it!" Show how Mindfulness-Based Cognitive Therapy (MBCT) and Quality of Life Therapy (QoLT) would help Siobhan differently.') +
    String.raw`<h4>Model Dual-Therapy Formulation</h4>
<ul>
<li><strong>How MBCT helps Siobhan:</strong> Siobhan is trapped in secondary catastrophising rumination about normal tiredness, which Teasdale et al. (2000) identified as the key trigger for depressive relapse. Over an 8-week MBCT course, breath-focused meditation, body scans and the 3-Minute Breathing Space teach Siobhan <strong>metacognitive decentering</strong>: noticing physical fatigue in her shoulders and observing the thought <em>"My depression is coming back"</em> as a passing mental event rather than an alarming truth, breaking the ruminative spiral without needing long-term antidepressants (Kuyken et al., 2015).</li>
<li><strong>How QoLT (CASIO) helps Siobhan:</strong> Using the 16-domain Quality of Life Inventory (QOLI), Siobhan will spot high satisfaction in career accomplishment alongside starved satisfaction in <em>Play, Health, Friends</em> and <em>Creativity</em>. Applying Frisch <strong>CASIO</strong> model, she can change <strong>Circumstances (C)</strong> by ring-fencing Tuesday evenings for choir, adjust <strong>Standards (S)</strong> around perfectionistic overtime, and boost <strong>Overall satisfaction in OTHER areas (O)</strong> via weekend hillwalking with friends—restoring balanced eudaimonic flourishing.</li>
</ul>`
  },

  {
    order: 14,
    title: 'WJEC Unit 1 Full Synoptic Exam Essay and Model Answer',
    content: String.raw`<p>Read this complete 12-mark WJEC Unit 1 essay comparing the Positive and Psychodynamic approaches to see how seamless point-by-point weaving earns top band marks.</p>` +
    callout('case', 'Exam-Style Question (12 marks):', 'Compare the positive approach and the psychodynamic approach in terms of their assumptions, methodology and therapies. [12 marks]') +
    String.raw`<h4>Model Top-Band Synoptic Response [12/12]</h4>
<p>First, the two approaches clash fundamentally in their philosophical <strong>assumptions about human nature and determinism</strong>. The psychodynamic approach adopts hard <em>psychic determinism</em>, assuming adult behaviour is driven by unconscious biological Id instincts and unresolved childhood psychosexual conflicts before age five, viewing noble actions sceptically as ego defence mechanisms like sublimation. By contrast, the positive approach explicitly acknowledges <strong>free will</strong> and the <strong>authenticity of goodness and excellence</strong> (Seligman and Csikszentmihalyi, 2000), arguing that virtues such as gratitude and courage are genuine primary capacities and that adults can intentionally choose daily practices to cultivate "the good life" (pleasure, flow engagement and meaning).</p>
<p>Second, they diverge sharply in <strong>scientific methodology</strong>. Classic psychodynamic research such as Freud case studies and Bowlby (1944) study of 44 clinic thieves relies heavily on idiographic, retrospective clinical interviews and subjective researcher interpretations that Popper (1959) criticised as unfalsifiable. Conversely, positive psychology embraces nomothetic, quantitative empirical rigour—exemplified by Myers and Diener (1995) cross-national synthesis of nearly 170,000 survey respondents and randomised controlled trials of MBCT (Kuyken et al., 2015)—achieving far stronger replicability and population generalisability, even though survey correlations still face bidirectional causality limits.</p>
<p>Third, their <strong>therapies</strong> differ in time-frame, focus and therapist-client power balance. Psychodynamic dream analysis and group psychotherapy look <em>backwards</em> into the unconscious past over months or years, placing high interpretive authority in the analyst to uncover latent childhood trauma. Positive therapies such as 8-week Mindfulness and Frisch (2006) CASIO Quality of Life Therapy focus on the <em>present and future</em>, empowering the client collaboratively as an active agent practising daily breath awareness or rebalancing 16 life domains to flourish beyond mere symptom removal.</p>`
  },

  {
    order: 15,
    title: 'AS Unit 1 Complete! Retrieval Summary and Bridge to AS Unit 2',
    content: String.raw`<p>Congratulations—you have now completed the entire <strong>WJEC AS Unit 1 (Psychology: Past to Present)</strong> syllabus across all five psychological approaches! Before crossing into <strong>AS Unit 2 (Psychology: Using Psychological Concepts)</strong> in Lesson 6, verify your Lesson 5 essentials:</p>
<ul>
<li><strong>Three Positive Assumptions:</strong> (1) <em>Acknowledgement of free will</em> (~40% intentional activity choice), (2) <em>Authenticity of goodness and excellence</em> (24 VIA character strengths across 6 virtues are genuine, not Freudian defences), and (3) <em>Focus on "the good life"</em> (Seligman Pleasant, Engaged [Csikszentmihalyi <em>flow</em>] and Meaningful life / PERMA).</li>
<li><strong>Relationship Formation:</strong> Gable et al. (2004) active-constructive responding, Algoe et al. (2010) gratitude, and shared signature strengths/flow.</li>
<li><strong>Therapies:</strong> <em>Mindfulness</em> (MBSR/MBCT: present non-judgemental breath awareness, body scan, metacognitive decentering; Kuyken et al., 2015 vs trauma dissociation & McMindfulness critiques) and <em>Quality of Life Therapy</em> (Frisch, 2006: 16 QOLI domains + <strong>CASIO</strong>: Circumstances, Attitude, Standards, Importance, Overall other areas; Rodrigue et al., 2005).</li>
<li><strong>Classic Study:</strong> <strong>Myers and Diener (1995)</strong> <em>Who is happy?</em>: 17:1 negative-to-positive article ratio; SWB = positive affect + low negative affect + life satisfaction; myths of age (~80% satisfied across 16 nations), gender, race and wealth above subsistence (US income doubled 1957–1993 yet "very happy" stayed ~35% $\rightarrow$ 32%) vs four traits (self-esteem, control, optimism, extraversion), marriage (40% vs 24%), flow in work/leisure & faith.</li>
</ul>` + checkpoint(
      'Final AS Unit 1 mastery check: Match each Unit 1 classic study accurately to its approach and standout quantitative finding!',
      [
        { label: 'Raine (41 NGRI PET scans); Bowlby (12/14 = 86% affectionless separated); Watson & Rayner (7 rat+bar pairings); Loftus & Palmer (40.8 vs 31.8 mph & 32% broken glass); Myers & Diener (35% to 32% happy despite doubled US income)', correct: true, feedback: '100% Unit 1 mastery! Every approach, classic author and headline quantitative statistic is locked in accurately. Ready for AS Unit 2!' },
        { label: 'Raine (broken glass); Bowlby (PET scans); Watson & Rayner (170,000 surveys); Loftus & Palmer (44 thieves)', correct: false, feedback: 'Those pairings are scrambled! Review the five classic studies table on Page 11.' },
        { label: 'Milgram (65% to 450V) and Kohlberg (75 boys moral stages) are Unit 1 classic studies', correct: false, feedback: 'Watch the unit boundary! Milgram (1963) and Kohlberg (1968) belong to AS Unit 2 Section B (Principles of Research), coming up in Lesson 8!' },
        { label: 'Myers and Diener proved money is the single strongest predictor of happiness at every income level', correct: false, feedback: 'Not quite. Above basic subsistence, Myers and Diener showed doubled national wealth failed to raise the percentage of "very happy" citizens.' }
      ]
    )
  }
];