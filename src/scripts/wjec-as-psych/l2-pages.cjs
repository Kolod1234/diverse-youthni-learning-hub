/*
 * WJEC AS Psychology — Unit 1: Psychology: Past to Present
 * Lesson 2: The Psychodynamic Approach: Assumptions, Therapies and Bowlby (1944)
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Entering the Unconscious: Origins of the Psychodynamic Approach',
    content: String.raw`<p>In late nineteenth-century Vienna, young neurologist <strong>Sigmund Freud (1856 to 1939)</strong> met patients whose arms were paralysed, whose vision blurred or whose voices vanished despite every neurological examination showing completely healthy nerves and muscles. Together with Josef Breuer (the famous case of <em>Anna O</em>, 1895), Freud noticed something astonishing: when patients spoke freely about painful, forgotten childhood events and expressed the bottled-up emotion surrounding them, their physical paralysis often disappeared! Pause and reflect: if no physical lesion caused those symptoms, what force inside the mind was powerful enough to paralyse a healthy limb without the patient knowing why?</p>
<p>Freud named this force the <strong>dynamic unconscious</strong>. The word <em>psychodynamic</em> literally means "mind in motion": active, clashing psychological forces—biological instincts, childhood longings, guilt and anxiety—pulling human behaviour in competing directions beneath conscious awareness.</p>
<p>In WJEC AS Unit 1, your mastery of the psychodynamic approach rests on five pillars:</p>
<ol>
<li><strong>Core assumptions:</strong> the <em>influence of childhood experiences</em> (psychosexual stages), the <em>unconscious mind</em> (including ego defence mechanisms), and the <em>tripartite personality</em> (Id, Ego and Superego).</li>
<li><strong>Relationship formation:</strong> applying psychodynamic assumptions (such as parental templates, Oedipal/Electra resolution and early attachment models) to adult romance.</li>
<li><strong>Therapies:</strong> <em>dream analysis</em> and <em>psychodynamic / group analysis psychotherapy</em>.</li>
<li><strong>Classic evidence:</strong> <strong>John Bowlby (1944)</strong> <em>Forty-four juvenile thieves: their characters and home-life</em>.</li>
<li><strong>Evaluation and comparison:</strong> weighing explanatory depth and developmental legacy against unfalsifiability, psychic determinism and idiographic bias.</li>
</ol>` +
    figure(
      'as-psych-l2-p1-origins.png',
      '2D textbook diagram showing the Origins of the Psychodynamic Approach: Repressed Childhood Trauma -> Dynamic Unconscious Conflict -> Physical or Neurotic Symptom, leading to the Talking Cure of Free Association and Emotional Catharsis.',
      'From hysterical paralysis to the talking cure: Freud replaced purely physical neurology with dynamic, unconscious psychological conflict.'
    ) + checkpoint(
      'What observation led Sigmund Freud away from purely physical neurology toward the psychodynamic theory of the unconscious?',
      [
        { label: 'Brain scans using FDG-PET showed reduced prefrontal glucose in Viennese patients', correct: false, feedback: 'Not quite. PET neuroimaging was not invented until the late twentieth century (used in Raine et al., 1997).' },
        { label: 'Patients with hysterical paralysis had intact physical nerves and recovered symptoms when repressed emotional memories were brought into awareness', correct: true, feedback: 'Spot on. Cases such as Anna O convinced Freud that distressing memories pushed out of conscious awareness continued to drive physical and psychological symptoms dynamically.' },
        { label: 'Laboratory rats learned to press levers faster when rewarded with food pellets', correct: false, feedback: 'Not quite. Operant lever-pressing in rats was investigated decades later by B.F. Skinner in the behaviourist approach.' },
        { label: 'Cross-national surveys showed married people reported higher subjective happiness', correct: false, feedback: 'Not quite. Subjective well-being surveys belong to Myers and Diener (1995) in positive psychology.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Assumption 1: The Unconscious Mind and Ego Defence Mechanisms',
    content: String.raw`<p>Freud argued that conscious rationality is only a thin surface layer of human mental life. To illustrate both the topography of mind and the three-part personality structure, examine the textbook iceberg schematic below.</p>` +
    figure(
      'as-psych-l2-psychodynamic.png',
      '2D textbook diagram of Freud Iceberg Model of the Mind and the five Psychosexual Stages: Conscious Mind above the waterline containing the Ego, Preconscious Mind just below the waterline holding accessible memories, and the vast Unconscious Mind deep underwater housing the Id, Superego and repressed childhood trauma, paired with Oral, Anal, Phallic, Latency and Genital stages.',
      'Freud topographical iceberg model alongside the five psychosexual stages. Most mental activity operates out of sight beneath the waterline.'
    ) +
    String.raw`<h4>Three Levels of Awareness</h4>
<ul>
<li><strong>The Conscious mind:</strong> the small tip above the waterline containing thoughts, perceptions and feelings you are aware of right now.</li>
<li><strong>The Preconscious mind:</strong> sits just beneath the surface; holds ordinary memories and knowledge (such as what you ate for breakfast or your postcode) that are not currently in awareness but can be retrieved voluntarily.</li>
<li><strong>The Unconscious mind:</strong> the vast submerged bulk of the iceberg; stores biological instinctual drives (<em>eros</em> life/libido instincts and <em>thanatos</em> aggressive instincts) alongside shameful wishes and traumatic childhood memories actively locked out of awareness because facing them directly would trigger overwhelming anxiety. Information leaks out sideways through dreams, neurotic symptoms and <em>parapraxes</em> ("Freudian slips").</li>
</ul>
<h4>Ego Defence Mechanisms (Anna Freud, 1936)</h4>
<p>To shield conscious awareness from anxiety, the Ego deploys automatic, unconscious <strong>defence mechanisms</strong> that distort reality:</p>
<ul>
<li><strong>Repression:</strong> forcing an unacceptable impulse or painful traumatic memory straight down into the unconscious so it cannot be consciously recalled (for example, having no conscious memory of early childhood abuse, yet experiencing unexplained panic in closed rooms).</li>
<li><strong>Denial:</strong> refusing to acknowledge an obvious external reality because it is too threatening (for example, continuing to lay a dinner place for a partner who has died, or insisting heavy daily drinking is "just social").</li>
<li><strong>Displacement:</strong> redirecting a hostile or unacceptable impulse away from a dangerous target onto a safer substitute object (for example, being reprimanded by a boss at work and coming home to slam the kitchen door or snap at a younger sibling).</li>
</ul>` +
    practice(
      'Distinguish clearly between repression and denial, giving an original everyday example of displacement.',
      '<p>Repression blocks an <em>internal</em> memory, wish or impulse that was once experienced or felt by pushing it down into the unconscious so the person has no conscious recollection of it, whereas denial refuses to accept an <em>external</em> threatening fact in present reality (such as a medical diagnosis). An example of displacement is a sixth-form student who feels furious with an examiner after a difficult paper (an unsafe target) and kicks their locker or shouts at a friend outside the exam hall instead.</p>'
    )
  },

  {
    order: 3,
    title: 'Assumption 2: The Tripartite Personality (Id, Ego and Superego)',
    content: String.raw`<p>In 1923, Freud complemented his iceberg model with a structural model of personality composed of three interacting agencies—the <strong>tripartite personality</strong>—that emerge at different milestones in early childhood.</p>
` + figure(
      'as-psych-l2-p3-tripartite.png',
      '2D textbook diagram of the Freud Tripartite Personality: 1. The Id (Birth) with Pleasure Principle and Unconscious Instincts; 2. The Ego (~Age 2) with Reality Principle and Rational Mediator; 3. Superego (~Age 5) with Morality Principle and Conscience & Guilt.',
      'The three interacting structures of the psychodynamic personality model. Health requires the Ego to balance the opposing demands of Id and Superego.'
    ) + String.raw`<h4>1. The Id (present from birth: the Pleasure Principle)</h4>
<p>Entirely unconscious, the <strong>Id</strong> is the primitive, biological reservoir of instinctual psychic energy (<em>libido</em>). Governed by the <strong>pleasure principle</strong>, it demands immediate gratification of hunger, comfort, sexual and aggressive urges regardless of logic, social rules or consequences. A crying newborn is pure Id.</p>
<h4>2. The Ego (develops around age 2: the Reality Principle)</h4>
<p>Operating across conscious, preconscious and unconscious levels, the <strong>Ego</strong> develops as the toddler collides with real-world limits. Governed by the <strong>reality principle</strong>, the Ego delays gratification until a safe, socially acceptable outlet is found, acting as the harassed referee mediating between the selfish demands of the Id, the external world and the stern judgements of the Superego.</p>
<h4>3. The Superego (develops around age 4 to 5: the Morality Principle)</h4>
<p>Formed at the end of the phallic stage when the child internalises the moral values of the same-sex parent, the <strong>Superego</strong> operates on the <strong>morality principle</strong>. It contains two sub-parts: the <em>conscience</em> (which punishes forbidden thoughts and actions with crushing unconscious <strong>guilt</strong>) and the <em>ego-ideal</em> (an aspirational picture of how we ought to behave, rewarding pride when met).</p>
<p>Quick check: predict what adult personality emerges if (a) the Id overpowers a weak Ego, or (b) a punitive Superego dominates the Ego?</p>
<p>A dominant Id produces impulsive, self-indulgent or antisocial behaviour with little remorse, whereas an overbearing Superego produces rigid perfectionism, chronic guilt and anxiety neuroses.</p>` + checkpoint(
      'A student desperately wants to copy answers from a neighbour phone during a mock exam (impulsive urge), feels a wave of moral shame at the thought of cheating, and decides instead to work out the question honestly and revise harder tonight. How does Freud tripartite model map onto those three parts?',
      [
        { label: 'Ego = urge to cheat; Superego = realistic revision plan; Id = moral shame', correct: false, feedback: 'Not quite. You have swapped the roles: the Id generates immediate selfish urges, the Superego enforces moral guilt, and the Ego negotiates a realistic solution.' },
        { label: 'Id = urge for instant marks; Superego = moral guilt against cheating; Ego = realistic decision to solve fairly and revise later', correct: true, feedback: 'Exactly right! The Id seeks instant gratification (pleasure principle), the Superego enforces internalised moral rules (morality principle), and the Ego mediates rationally with reality.' },
        { label: 'All three agencies operate purely on the pleasure principle in the conscious mind', correct: false, feedback: 'Not quite. Only the Id follows the pleasure principle and is wholly unconscious; the Ego follows the reality principle and the Superego the morality principle.' },
        { label: 'The Superego is present at birth, whereas the Id develops at puberty', correct: false, feedback: 'Not quite. The Id is innate from birth, the Ego develops around age 2, and the Superego forms around age 4 to 5 at the end of the phallic stage.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Assumption 3: Influence of Childhood Experiences and Psychosexual Stages',
    content: String.raw`<p>Freud famously captured developmental continuity in the spirit of Wordsworth: <em>"The child is father to the man."</em> According to psychodynamic theory, adult personality is largely cemented by age five as biological libido shifts across five innate <strong>psychosexual stages</strong>. At each stage, psychic energy centres on a specific erogenous zone; if parents either <strong>frustrate</strong> (under-indulge) or <strong>over-indulge</strong> the child needs, libido becomes stuck (<strong>fixation</strong>), leaving permanent adult character traits.</p>
` + figure(
      'as-psych-l2-p4-stages.png',
      '2D textbook flowchart showing the Five Psychosexual Stages: 1. Oral (0-1 yr) Mouth Focus -> 2. Anal (1-3 yrs) Bowel Control -> 3. Phallic (3-5 yrs) Oedipus / Electra -> 4. Latency (6-11 yrs) Social Skills -> 5. Genital (Puberty+) Adult Intimacy.',
      'Freud five psychosexual stages of development. Unresolved conflict (frustration or over-indulgence) at any stage leaves permanent character fixations.'
    ) + String.raw`<ul>
<li><strong>1. Oral stage (0 to 1 year):</strong> focus is the mouth (sucking, biting, breastfeeding). Fixation through abrupt weaning or over-feeding produces an <em>oral-receptive</em> or <em>oral-aggressive</em> adult personality: smoking, nail-biting, sarcasm, gullibility or clingy dependence.</li>
<li><strong>2. Anal stage (1 to 3 years):</strong> focus is bowel/bladder control during toilet training, the child first clash with parental authority. Harsh, punitive training breeds an <em>anal-retentive</em> adult (obsessively tidy, stingy, stubborn perfectionist); overly lax training breeds an <em>anal-expulsive</em> adult (messy, disorganised, reckless).</li>
<li><strong>3. Phallic stage (3 to 5/6 years):</strong> focus shifts to the genitals and unconscious family rivalry:
  <ul>
  <li><strong>Oedipus complex (boys):</strong> the boy develops unconscious possessive desire for his mother, views his father as a powerful rival, fears punishment via <em>castration anxiety</em>, and resolves the crisis by repressing his desire and <strong>identifying</strong> with his father, internalising his father's Superego and gender role (illustrated in Freud 1909 case study of <em>Little Hans</em>, whose phobia of horses symbolised fear of his father).</li>
  <li><strong>Electra complex (girls, proposed by Carl Jung):</strong> the girl experiences unconscious attraction toward her father, resents her mother (<em>penis envy</em> in classical Freudian terms), and resolves the tension by identifying with her mother.</li>
  </ul>
</li>
<li><strong>4. Latency stage (6 years to puberty):</strong> sexual drives lie dormant and are sublimated into schoolwork, hobbies and same-sex peer friendships.</li>
<li><strong>5. Genital stage (puberty onwards):</strong> sexual energy reawakens toward consensual adult heterosexual intimacy—successful only if earlier pre-genital fixations were resolved cleanly.</li>
</ul>` +
    callout('misconception', 'Precision check on Little Hans (1909):', 'Students sometimes confuse Little Hans with Bowlby (1944). Remember: Bowlby (1944) is your official WJEC Unit 1 classic study, while Freud (1909) case study of five-year-old Herbert Graf ("Little Hans") is supporting evidence you can cite for the Oedipus complex and displacement.')
  },

  {
    order: 5,
    title: 'Applying Psychodynamic Assumptions to Relationship Formation',
    content: String.raw`<p>Why do some adults repeatedly fall for emotionally unavailable partners, while others become intensely jealous or form warm, trusting marriages? Psychodynamic psychology explains romantic relationship formation not through conscious compatibility checklists, but through <strong>early childhood experiences</strong> and <strong>unconscious templates</strong>.</p>
` + figure(
      'as-psych-l2-p5-relationships.png',
      '2D textbook diagram comparing Psychodynamic Adult Relationships models: 1. Childhood Templates (Opposite-Sex Parent Model, Oral or Anal Fixations) and 2. Internal Working Model (Secure Attachment, Anxious-Ambivalent, Avoidant Intimacy).',
      'Connecting Freud phallic-stage templates with Bowlby and Hazan and Shaver (1987) cognitive-emotional Internal Working Model.'
    ) + String.raw`<h4>1. The Opposite-Sex Parent Template and Oedipal/Electra Resolution</h4>
<p>During the phallic stage (ages 3 to 5), how a child resolves the Oedipus or Electra complex establishes an unconscious template for adult love. Freud proposed that in adulthood we unconsciously seek romantic partners who resemble the physical traits, emotional warmth or relational style of our opposite-sex parent ("marrying someone like Mum or Dad"). Empirical echoes appear even in evolutionary-developmental studies: Bereczkei et al. (2004) asked independent judges to match photographs of wives, husbands and the wives' adoptive fathers—even without shared genes, wives had chosen husbands who significantly resembled the adoptive fathers who raised them, particularly when the father-daughter bond was warm!</p>
<h4>2. Fixation and Defence Mechanisms in Adult Romance</h4>
<ul>
<li><strong>Oral fixation:</strong> an individual fixated at the oral stage brings intense unconscious dependency into romance, rushing into premature fusion, demanding constant reassurance, and feeling abandoned whenever a partner spends an evening with friends.</li>
<li><strong>Anal fixation:</strong> an anal-retentive individual may struggle to form spontaneous intimacy because they unconsciously seek control over routines, money and emotional vulnerability.</li>
<li><strong>Unresolved phallic conflict:</strong> difficulty trusting or committing, or separating affection from desire.</li>
</ul>
<h4>3. Bowlby Internal Working Model (Continuity Hypothesis)</h4>
<p>Extending psychodynamic object-relations theory, John Bowlby (1969) proposed that an infant first bond with their primary caregiver constructs an unconscious cognitive-emotional blueprint called the <strong>Internal Working Model (IWM)</strong>. Hazan and Shaver (1987) tested this in their famous <em>"Love Quiz"</em> of 620 newspaper respondents: adults who recalled warm, responsive childhood parenting formed <strong>secure</strong> romantic relationships (trusting, comfortable with closeness), whereas inconsistent or rejecting early care predicted <strong>anxious-ambivalent</strong> (obsessive fear of abandonment) or <strong>avoidant</strong> (fear of intimacy) adult romance.</p>` + checkpoint(
      'According to Hazan and Shaver (1987) Continuity Hypothesis grounded in Bowlby psychodynamic attachment theory, what links infant caregiving to adult romantic relationship formation?',
      [
        { label: 'An unconscious Internal Working Model of whether the self is lovable and others are trustworthy', correct: true, feedback: 'Spot on. Early caregiver responsiveness builds an Internal Working Model that acts as an unconscious template guiding expectations, trust and intimacy in adult romantic partner choice.' },
        { label: 'Conscious completion of the Quality of Life Inventory across 16 domains', correct: false, feedback: 'Not quite. The Quality of Life Inventory belongs to Frisch (2006) Quality of Life Therapy in positive psychology.' },
        { label: 'Elevated glucose metabolism in the occipital cortex during visual tasks', correct: false, feedback: 'Not quite. Occipital glucose metabolism was measured in Raine et al. (1997) within the biological approach.' },
        { label: 'Random pairing of neutral stimuli with loud steel bars', correct: false, feedback: 'Not quite. Pairing neutral stimuli with loud noises describes Watson and Rayner (1920) in the behaviourist approach.' }
      ]
    )
  },

  {
    order: 6,
    title: 'Psychodynamic Therapy 1: Dream Analysis',
    content: String.raw`<p>Freud (1900), in <em>The Interpretation of Dreams</em>, famously called dreams <strong>"the royal road to a knowledge of the unconscious activities of the mind"</strong>. Why dreams? During waking hours, the Ego censor guards consciousness fiercely; during sleep, the Ego relaxes its vigilance slightly, allowing repressed Id wishes and unresolved childhood conflicts to rise—provided they wear a disguise so the dreamer does not wake up in terror!</p>
` + figure(
      'as-psych-l2-p6-dreams.png',
      '2D textbook flow diagram of Freudian Dream Analysis contrasting Unconscious Disguise (Latent Content repressed wish rising into Dreamwork condensation and symbolism to form Manifest Content) alongside Clinical Therapy (Manifest Dream Report probed via Free Association to unlock Conscious Insight).',
      'Dreamwork disguises threatening latent wishes to protect sleep; clinical dream analysis reverses the process through free association to achieve conscious insight.'
    ) + String.raw`<h4>Main Components of Dream Analysis</h4>
<ul>
<li><strong>Manifest content:</strong> the literal, surface storyline the client remembers and reports upon waking (for example, <em>"I dreamt I missed a train while carrying a locked briefcase that kept growing heavier"</em>).</li>
<li><strong>Latent content:</strong> the hidden, repressed unconscious wish, fear or conflict concealed beneath that storyline (for example, unconscious terror of failing an adult responsibility or hiding a shameful secret).</li>
<li><strong>Dreamwork:</strong> the unconscious disguise process that converts threatening latent thoughts into safe manifest imagery through four mechanisms:
  <ol>
  <li><strong>Condensation:</strong> fusing several unconscious people, memories or feelings into a single composite dream figure or image.</li>
  <li><strong>Displacement:</strong> shifting emotional intensity away from the true, threatening subject onto a trivial, neutral detail in the dream.</li>
  <li><strong>Symbolism (representation):</strong> replacing abstract emotional conflicts or taboo desires with concrete visual symbols—interpreted strictly within the individual dreamer personal life context, not from a generic "dream dictionary"!</li>
  <li><strong>Secondary elaboration:</strong> the waking mind tidying fragmented dream scenes into a coherent-sounding story as the person wakes up.</li>
  </ol>
</li>
</ul>
<p>In therapy, the analyst does <strong>not</strong> simply hand down an interpretation. Instead, the client practises <strong>free association</strong> around each detail of the manifest dream—speaking whatever memory, feeling or word pops into mind without censorship—while the therapist offers tentative interpretations to reverse-engineer the dreamwork and bring the latent conflict into conscious Ego control (<strong>insight</strong> and <strong>catharsis</strong>).</p>` +
    practice(
      'Explain the difference between manifest content and latent content in Freudian dream analysis, and describe how two named dreamwork mechanisms operate.',
      '<p>Manifest content is the remembered surface plot and imagery of the dream as recounted by the client on waking, whereas latent content is the underlying repressed unconscious wish or childhood conflict disguised inside the dream. Two dreamwork mechanisms that transform latent into manifest content are (1) <strong>condensation</strong>, in which multiple unconscious thoughts, feelings or people are compressed into a single dream image, and (2) <strong>displacement</strong>, in which strong emotional significance is shifted away from the real disturbing topic onto a harmless, peripheral object in the dream so the Ego censor is not alarmed.</p>'
    )
  },

  {
    order: 7,
    title: 'Psychodynamic Therapy 2: Psychoanalysis & Group Analysis, Plus Therapy Evaluation',
    content: String.raw`<p>Alongside dream analysis, WJEC specifies <strong>psychodynamic psychotherapy / group analysis psychotherapy</strong> (pioneered by S.H. Foulkes in the 1940s at Northfield Military Hospital). Let us examine its components and then evaluate psychodynamic therapies rigorously.</p>
` + figure(
      'as-psych-l2-p7-psychoanalysis.png',
      '2D textbook diagram of Psychodynamic and Group Psychotherapy mechanisms: 1. Free Association (Uncensored Speech and Resistance), 2. Transference (Projecting Childhood Feelings), and 3. Group Analysis (Safe Interpersonal Mirror).',
      'Three core mechanisms of psychodynamic psychotherapy. S.H. Foulkes adapted these into group analysis so interpersonal conflicts could be mirrored and resolved safely.'
    ) + String.raw`<h4>Main Components of Psychodynamic & Group Analysis Psychotherapy</h4>
<ul>
<li><strong>Free association and resistance:</strong> clients speak uncensored thoughts; hesitations, sudden topic changes or missed appointments (<em>resistance</em>) signal proximity to repressed conflict.</li>
<li><strong>Transference:</strong> clients unconsciously project unresolved feelings toward childhood parents (love, resentment, dependency) onto the therapist—or, in <strong>Foulkes's group analysis</strong>, onto the 6 to 8 fellow group members, turning the circle into a "hall of mirrors" resembling the client original family matrix!</li>
<li><strong>Interpretation, insight and working through:</strong> the conductor/therapist helps clients recognise recurring unconscious patterns in real time within safe interpersonal relationships until emotional <strong>catharsis</strong> and Ego strength replace neurotic defences.</li>
</ul>
<h4>Evaluating Psychodynamic Therapies (Effectiveness and Ethics)</h4>
<ul>
<li><strong>Effectiveness evidence:</strong> Critics such as Hans Eysenck (1952) famously claimed two-thirds of neurotic patients improved within two years <em>without</em> therapy, questioning early psychoanalysis. However, modern empirical reviews are far more supportive: Jonathan Shedler (2010) and De Maat et al. (2009) meta-analysis of 27 studies ($N = 5,063$) found long-term psychodynamic psychotherapy produced large symptom improvements that actually <strong>continued to grow at follow-up</strong> after therapy ended, because root causes rather than surface symptoms were addressed. Neuroscientist Mark Solms (2000) also showed via brain-lesion studies that dreaming is driven by forebrain dopaminergic motivational circuits (consistent with Freud wish-fulfilment!) rather than random brainstem noise alone (Hobson and McCarley, 1977).</li>
<li><strong>Practical limitations:</strong> Traditional dream analysis and psychoanalysis require high verbal articulacy, emotional resilience and months or years of sessions (costly for health services), and are unsuitable for acute schizophrenia or severe immobilising depression where patients cannot free-associate safely.</li>
<li><strong>Ethical considerations:</strong> Because unconscious latent meaning can never be objectively verified, an authoritative therapist holds immense <strong>power asymmetry</strong>. Suggestive interpretation risks planting <strong>false memories</strong> of childhood trauma (Loftus, 1993) that devastate innocent families, while intense negative transference or premature uncovering of repressed trauma can provoke acute distress if poorly managed.</li>
</ul>` + checkpoint(
      'Why does therapist power asymmetry pose a serious ethical concern during dream analysis and psychodynamic psychotherapy?',
      [
        { label: 'Because therapists prescribe irreversible stereotactic brain lesions during dream sessions', correct: false, feedback: 'Not quite. Stereotactic neurosurgery is a medical biological intervention performed by neurosurgeons, not psychodynamic therapists.' },
        { label: 'Because latent unconscious meanings cannot be objectively proved, so suggestive interpretations may implant false childhood memories or dismiss client disagreement as "resistance"', correct: true, feedback: 'Exactly right! Treating a client genuine disagreement as unconscious "denial" or "resistance" creates an unfalsifiable power imbalance and risks constructing distressing false memories (Loftus, 1993).' },
        { label: 'Because dream analysis deliberately administers electric shocks up to 450 volts', correct: false, feedback: 'Not quite. Simulated electric shocks belong to Milgram (1963) obedience study.' },
        { label: 'Because group analysis bans clients from ever speaking about their emotions', correct: false, feedback: 'Not quite. Uncensored emotional expression and interpersonal reflection are central to Foulkes group analysis.' }
      ]
    )
  },

  {
    order: 8,
    title: 'Classic Evidence: John Bowlby (1944) Forty-Four Juvenile Thieves Context and Method',
    content: String.raw`<p>Your compulsory WJEC Unit 1 classic study for the psychodynamic approach is <strong>John Bowlby (1944)</strong>: <em>Forty-four juvenile thieves: their characters and home-life</em>. Trained in psychoanalysis, Bowlby worked at the <strong>London Child Guidance Clinic</strong> before the Second World War and noticed a striking pattern among children referred for persistent stealing: many seemed emotionally cold, solitary and incapable of guilt, and many had suffered disrupted early bonds with their mothers.</p>
<h4>Aim and Hypothesis</h4>
<p>Bowlby aimed to investigate the long-term effects of <strong>prolonged early maternal separation</strong> during the first five years of life on children subsequent emotional character and delinquent behaviour (specifically persistent stealing), testing the psychodynamic assumption that disrupted early childhood relationships permanently scar Superego and Ego development.</p>
` + figure(
      'as-psych-l2-p8-bowlby-method.png',
      '2D textbook diagram of Bowlby (1944) Study Design: Clinic Sample (44 Juvenile Thieves and 44 Non-Thief Controls) evaluated via Triangulated Assessment (Binet IQ Testing, Maternal History Interview, and Psychiatric Classification).',
      'Bowlby 88-child London Child Guidance Clinic sample and tripartite case-history methodology.'
    ) + String.raw`<h4>Sample ($N = 88$ Clinic Referrals)</h4>
<ul>
<li><strong>Thieves group ($n = 44$):</strong> <strong>31 boys and 13 girls</strong> aged <strong>5 to 16 years</strong> referred to the London Child Guidance Clinic specifically for stealing (graded from minor one-off pilfering up to chronic, serious Grade IV stealing; most were Grade IV chronic thieves).</li>
<li><strong>Control group ($n = 44$):</strong> <strong>34 boys and 10 girls</strong> aged <strong>5 to 16 years</strong> also referred to the exact same London Child Guidance Clinic for emotional disturbances (such as anxiety, depression or hostility), matched roughly for age and intelligence, who crucially <strong>did not steal</strong>.</li>
</ul>
<h4>Methodology and Procedure (Naturalistic Clinical Case-History Comparison)</h4>
<ol>
<li>On arrival at the clinic, a psychologist administered standardised <strong>Binet intelligence (IQ) tests</strong> and assessed the child emotional attitude.</li>
<li>Simultaneously, a psychiatric social worker conducted detailed <strong>semi-structured interviews with the mother</strong> (or guardian) to reconstruct the child early developmental history, including hospitalisations, fostering, bereavement or wartime evacuation separations.</li>
<li><strong>John Bowlby himself</strong> (the psychiatrist) then interviewed both the child and the mother, reviewed school and social-worker reports, and diagnosed each child into one of six character types.</li>
</ol>` +
    callout('key', 'Crucial methodological detail for AO3:', 'Notice who diagnosed every child character type AND knew whether each child was in the thief group or the control group: John Bowlby himself! Keep investigator bias and lack of blind diagnosis ready in your evaluation toolkit.')
  },

  {
    order: 9,
    title: 'Bowlby (1944): Character Types, Quantitative Findings and Conclusions',
    content: String.raw`<p>Memorise the exact numbers from Bowlby (1944): quoting <strong>14 out of 44</strong> and <strong>12 out of 14 (86%)</strong> immediately signals an A-grade WJEC candidate!</p>
<h4>1. Bowlby Six Character Classifications Among the 44 Thieves</h4>
<ul>
<li><strong>Normal ($n = 2$)</strong></li>
<li><strong>Depressed ($n = 9$)</strong>: sad, unstable mood</li>
<li><strong>Circular ($n = 2$)</strong>: alternating depression and over-excitement</li>
<li><strong>Hyperthymic ($n = 13$)</strong>: restless, boastful, overactive</li>
<li><strong>Schizoid ($n = 4$)</strong>: withdrawn, solitary</li>
<li><strong>Affectionless ($n = 14$, i.e. 32% of thieves):</strong> Bowlby standout discovery! These 14 children showed <strong>zero warmth, empathy, shame or genuine attachment</strong> to peers or family; they stole brazenly without remorse. Strikingly, <strong>0 out of 44 (0%)</strong> children in the emotionally disturbed control group were diagnosed with affectionless psychopathy!</li>
</ul>
` + figure(
      'as-psych-l2-p9-bowlby-findings.png',
      '2D textbook bar chart of Bowlby (1944) Maternal Separation Rates: Affectionless Group (86%), All Thieves (39%), and Control Group (4.5%).',
      'Prolonged early maternal separation (before age 5) across the three clinical subgroups. 12 of the 14 affectionless thieves had suffered separation.'
    ) + String.raw`<h4>2. Maternal Separation Before Age Five</h4>
<p>Bowlby defined "prolonged early separation" as complete separation from the mother (or permanent mother-substitute) for <strong>six months or longer</strong> (or repeated shorter separations) during the child first five years (after age six months, once initial attachment had formed):</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0;font-size:0.94rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.6rem;text-align:left;">Subgroup</th>
<th style="padding:0.6rem;text-align:left;">Prolonged Early Maternal Separation</th>
<th style="padding:0.6rem;text-align:left;">Percentage</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.6rem;font-weight:600;">Affectionless thieves ($n = 14$)</td>
<td style="padding:0.6rem;"><strong>12 out of 14</strong> experienced prolonged separation</td>
<td style="padding:0.6rem;font-weight:700;color:#dc2626;">86%</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.6rem;">Non-affectionless thieves ($n = 30$)</td>
<td style="padding:0.6rem;"><strong>5 out of 30</strong> experienced prolonged separation (17/44 total thieves)</td>
<td style="padding:0.6rem;">17% (39% of all 44 thieves)</td>
</tr>
<tr>
<td style="padding:0.6rem;">Non-thief clinic controls ($n = 44$)</td>
<td style="padding:0.6rem;"><strong>2 out of 44</strong> experienced prolonged separation</td>
<td style="padding:0.6rem;font-weight:700;color:#15803d;">4.5%</td>
</tr>
</tbody>
</table>
<p>Take one vivid qualitative case study from Bowlby's paper to enrich essays: <strong>Derek B. (aged 6)</strong> fell ill at 18 months and spent nine months in an infectious-diseases hospital where parents were forbidden from visiting; when he finally came home, he treated his mother like a stranger ("Nanny"), later pilfering money and shop goods coldly without flinching under punishment.</p>
<h4>Conclusions</h4>
<p>Bowlby concluded that continuous, warm maternal care in the first five years is as essential for mental health as vitamins are for physical growth. Prolonged separation breaks the developing emotional bond (<strong>maternal deprivation</strong>), arresting Ego and Superego development and leaving the child permanently vulnerable to <strong>affectionless psychopathy</strong> and persistent delinquency.</p>` + checkpoint(
      'In Bowlby (1944), what proportion of the 14 thieves diagnosed with "affectionless" character had suffered prolonged maternal separation before age five, compared with the 44 non-thief controls?',
      [
        { label: '12 out of 14 (86%) of affectionless thieves versus 2 out of 44 (4.5%) of controls', correct: true, feedback: 'Spot on! Those exact figures—12/14 (86%) versus 2/44 (4.5%), alongside 0 affectionless diagnoses in controls—form the quantitative backbone of Bowlby (1944).' },
        { label: '2 out of 14 (14%) of affectionless thieves versus 39 out of 44 (89%) of controls', correct: false, feedback: 'Not quite. That reverses the actual direction of Bowlby findings: prolonged separation was dramatically higher in the affectionless thieves.' },
        { label: 'All 44 thieves (100%) were affectionless and all 44 had been separated from birth', correct: false, feedback: 'Careful! Only 14 of the 44 thieves were classified as affectionless, and 17 of the 44 thieves overall had experienced prolonged separation.' },
        { label: '65% of thieves obeyed up to 450 volts', correct: false, feedback: 'Wrong study! 65% to 450V belongs to Milgram (1963) in AS Unit 2.' }
      ]
    )
  },

  {
    order: 10,
    title: 'Evaluating Bowlby (1944): Methodology, Ethics and Social Implications',
    content: String.raw`<p>Bowlby (1944) transformed paediatric healthcare across the Western world, yet methodologically it contains classic flaws every AS student should dissect sharply.</p>
` + figure(
      'as-psych-l2-p10-bowlby-eval.png',
      'Four-card 2D textbook grid Evaluating Bowlby (1944): 1. Investigator Bias (Non-Blind Diagnosis), 2. Memory Flaws (10-Year Maternal Recall), 3. Rutter Critique (Deprivation vs Privation), and 4. Hospital Reform (Open Ward Visiting).',
      'Methodological flaws, conceptual critiques and transformative historical social implications of Bowlby forty-four thieves study.'
    ) + String.raw`<h4>1. Methodological Evaluation</h4>
<ul>
<li><strong>Rich idiographic case depth:</strong> Triangulating IQ tests, social-worker interviews, school reports and psychiatric interviews yielded detailed qualitative insight into real children lives—something an artificial lab test could never capture.</li>
<li><strong>Investigator bias (lack of blind assessment):</strong> Bowlby himself diagnosed "affectionless psychopathy" while already knowing which children were thieves and knowing their separation histories! His strong psychoanalytic expectation may have unconsciously slanted borderline diagnoses.</li>
<li><strong>Retrospective recall and social desirability bias:</strong> Mothers were asked to remember exact separation dates and emotional reactions from up to ten years earlier. Memories fade or reconstruct (Loftus and Palmer, 1974), and mothers of thieves may have exaggerated early hospital illnesses to excuse their child stealing rather than feel blamed for bad parenting.</li>
<li><strong>Correlational / quasi-experimental design and confounding variables:</strong> Children separated for nine months in the 1930s often suffered severe illnesses (such as tuberculosis or scarlet fever), family poverty, parental mental illness or multiple foster moves. Correlation cannot prove separation alone caused delinquency!</li>
<li><strong>Deprivation versus privation (Rutter, 1981):</strong> Sir Michael Rutter pointed out that Bowlby lumped together children who <em>lost</em> an existing bond (<strong>deprivation</strong>) with institutionalised children who <em>never formed</em> any attachment bond in the first place (<strong>privation</strong>); it is privation and Discordant home strife—not brief separation—that causes severe affectionless traits. Hilda Lewis (1954) also replicated Bowlby on <strong>500</strong> reception-centre children and failed to find that maternal separation predicted criminality or affectionless psychopathy.</li>
</ul>
<h4>2. Ethical Issues and Social Implications</h4>
<ul>
<li><strong>Confidentiality and stigma:</strong> Published case histories (even with pseudonyms like "Derek B.") contained recognisable biographical details, and labelling a child an "affectionless psychopath" risks a lifelong self-fulfilling prophecy.</li>
<li><strong>Positive social implication (transforming children hospitals):</strong> Together with James Robertson 1952 film <em>A Two-Year-Old Goes to Hospital</em>, Bowlby research overturned Victorian hospital bans on parental visiting—parents in UK paediatric wards are now welcomed 24 hours a day!</li>
<li><strong>Controversial social and economic implication (working mothers):</strong> Post-Second World War politicians cited Bowlby maternal deprivation warnings to pressure women out of wartime factory jobs back into full-time domestic motherhood, fuelling maternal guilt around daycare and curbing women economic independence (a debate we revisit in full in AS Unit 2!).</li>
</ul>` +
    practice(
      'Explain two methodological criticisms of Bowlby (1944) and one positive social implication of his findings.',
      '<p>First, Bowlby (1944) suffered from <strong>investigator bias</strong> because Bowlby personally conducted the psychiatric interviews and assigned the "affectionless" diagnosis without being blind to whether each child was in the thief group or had experienced separation, risking confirmation bias. Second, separation data relied on <strong>retrospective maternal interviews</strong> recalling events up to a decade earlier, making memories vulnerable to inaccuracy and social desirability bias, while Rutter (1981) noted Bowlby failed to distinguish maternal <em>deprivation</em> (loss of an attachment) from <em>privation</em> (never having formed an attachment). Positively, Bowlby findings revolutionised UK paediatric hospital care by ending strict visiting bans and allowing parents to stay alongside hospitalised young children.</p>'
    )
  },

  {
    order: 11,
    title: 'Evaluating the Psychodynamic Approach as a Whole',
    content: String.raw`<p>How does the psychodynamic approach stand up when judged by modern psychological standards? Balance its enduring contributions against Karl Popper sharp philosophy-of-science critique.</p>
` + figure(
      'as-psych-l2-p11-eval.png',
      '2D textbook comparison diagram Evaluating the Psychodynamic Approach: Enduring Strengths (Pioneered Talking Therapies, Childhood Developmental Focus, Explains Everyday Defences) versus Core Limitations (Unfalsifiable Claims by Popper, Biased Clinical Case Samples, Psychic Determinism).',
      'Weighing immense historical and developmental legacy against Karl Popper (1959) critique of unfalsifiability.'
    ) + String.raw`<h4>Major Strengths of the Psychodynamic Approach</h4>
<ul>
<li><strong>Pioneered talking therapies and developmental psychology:</strong> Before Freud, mental distress was either dismissed as moral weakness or treated via custodial asylum confinement. Freud established that psychological distress has meaningful developmental roots and launched the entire modern family of counselling and psychotherapy, while inspiring Bowlby attachment theory.</li>
<li><strong>Explanatory richness for everyday irrationality:</strong> Unlike early behaviourism (which ignored mental life) or early cognitive models (which treated humans like cool logical computers), psychodynamic concepts such as defence mechanisms, ambivalence and emotional conflict capture why intelligent people sabotage themselves, slip up verbally or repeat painful relationship habits.</li>
</ul>
<h4>Major Weaknesses of the Psychodynamic Approach</h4>
<ul>
<li><strong>Unfalsifiability and pseudoscientific status (Popper, 1959):</strong> Philosopher of science Karl Popper argued that a genuine scientific theory must make risky predictions capable of being proved wrong. If Freud predicts a man has repressed hostility, and the man acts aggressively, the theory is "confirmed"; if the man acts kindly, the analyst calls it <em>reaction formation</em>—meaning no conceivable evidence can ever falsify the claim!</li>
<li><strong>Idiographic bias and unrepresentative clinical samples:</strong> Freud built sweeping universal laws of human development (such as the Oedipus complex) largely from intensive, unstandardised case notes on a handful of wealthy, neurotic, nineteenth-century Viennese women (and Little Hans, conducted mostly by post through Hans father!), lacking population and cross-cultural validity (Malinowski, 1929 found matrilineal Trobriand Islanders lacked Oedipal father-resentment).</li>
<li><strong>Psychic determinism and androcentrism (alpha bias):</strong> Treating adult choices as dictated by unconscious infantile drives before age five denies conscious free will, while Freud portrayal of female Superego morality as weaker than male morality due to lack of castration anxiety was rightly condemned by Karen Horney and Carol Gilligan as patriarchal <strong>alpha bias</strong>.</li>
</ul>` + checkpoint(
      'Why did philosopher of science Karl Popper (1959) classify Freudian psychoanalysis as pseudoscientific?',
      [
        { label: 'Because Freud refused to write down any clinical case studies', correct: false, feedback: 'Not quite. Freud published detailed clinical case histories such as Anna O, Dora, the Rat Man and Little Hans.' },
        { label: 'Because unconscious constructs like Id and reaction formation can explain opposite behavioural outcomes after the fact, making them impossible to falsify empirically', correct: true, feedback: 'Spot on. Popper argued genuine science requires falsifiability; when opposite behaviours (hostility OR extreme politeness) are both claimed to confirm unconscious hostility, the theory cannot be empirically refuted.' },
        { label: 'Because Freud relied too heavily on statistical p-values and PET scans', correct: false, feedback: 'Not quite. Freud never used inferential statistics or neuroimaging.' },
        { label: 'Because psychodynamic theory ignores childhood experiences completely', correct: false, feedback: 'Not quite. Early childhood experiences are a foundational assumption of the psychodynamic approach.' }
      ]
    )
  },

  {
    order: 12,
    title: 'Comparing the Psychodynamic Approach with Biological and Behaviourist Approaches',
    content: String.raw`<p>Notice how cleanly the psychodynamic approach bridges and clashes with the other approaches you study in AS Unit 1:</p>` +
    figure(
      'as-psych-approaches-spectrum.png',
      '2D textbook spectrum placing all five WJEC Unit 1 psychological approaches along the Scientific Rigour continuum from Objective Lab Science (Biological, Behaviourist, Cognitive) through Positive Psychology to Subjective Clinical Interpretation (Psychodynamic).',
      'Positioning the psychodynamic approach relative to the other four WJEC Unit 1 perspectives across scientific objectivity and methodology.'
    ) + String.raw`
<ul>
<li><strong>Psychodynamic vs Biological:</strong> Both are <strong>deterministic</strong> (psychic determinism vs biological determinism) and both acknowledge innate <strong>biological instincts</strong> (Freud Id libido is biologically rooted!). However, they diverge sharply on <strong>nature vs nurture</strong> (psychodynamic elevates early parenting relationships alongside drives), <strong>methodology</strong> (idiographic subjective clinical case studies vs nomothetic lab scans/RCTs), and <strong>therapy</strong> (long-term insight via dream/transference analysis vs physical synaptic drug modification).</li>
<li><strong>Psychodynamic vs Behaviourist:</strong> Both highlight the formative power of early childhood experience and deterministic causality. Yet Behaviourism rejects the unconscious mind entirely as an unobservable "black box", studies observable stimulus-response conditioning in controlled lab experiments, and treats phobias directly via systematic desensitisation without digging for repressed childhood symbols (which Freud warned would merely cause <em>symptom substitution</em>—a claim behaviourists refuted empirically!).</li>
<li><strong>Psychodynamic vs Positive:</strong> Virtually polar opposites! Freud focused on neurosis, repressed trauma, psychic determinism and alleviating misery ("turning hysterical misery into common unhappiness"), whereas Positive psychology champions <strong>free will</strong>, authentic human goodness and cultivating flourishing strengths.</li>
</ul>`
  },

  {
    order: 13,
    title: 'Worked Application: Analysing a Unseen Clinical Case Scenario',
    content: String.raw`<p>WJEC Unit 1 often gives a short unseen stem about a character and asks you to apply psychodynamic concepts to their behaviour. Practise translating everyday clues into precise Freudian terminology.</p>` +
    callout('case', 'Unseen Scenario:', 'Callum, aged 27, keeps an immaculate flat where every mug is lined up by colour. Whenever his partner suggests moving in together, Callum suddenly forgets their viewing appointments or picks an argument with the estate agent. Callum recalls very strict, shaming childhood routines as a toddler and reports a recurring dream in which he is locked inside a tidy glass box while people knock outside.') +
    String.raw`` + figure(
      'as-psych-l2-p13-case.png',
      'Four-step 2D textbook flowchart of Psychodynamic Case Formulation: 1. Childhood Stage Fixation -> 2. Unconscious Ego Anxiety -> 3. Defence and Dream Symbols -> 4. Therapeutic Insight.',
      'Translating everyday relationship and behavioural struggles into rigorous psychodynamic terminology for WJEC application scenarios.'
    ) + String.raw`<h4>Step-by-step Psychodynamic Formulation</h4>
<ol>
<li><strong>Childhood psychosexual fixation:</strong> Callum immaculate colour-coded neatness and need for control reflect an <strong>anal-retentive fixation</strong> stemming from harsh, shaming parental control during the anal stage (ages 1 to 3).</li>
<li><strong>Unconscious conflict and parapraxes:</strong> "Suddenly forgetting" flat-viewing appointments is not accidental forgetfulness; in psychodynamic theory it is a motivated unconscious slip protecting his Ego from the anxiety of losing autonomy in close intimacy.</li>
<li><strong>Ego defence mechanism (displacement):</strong> Picking an argument with the estate agent illustrates <strong>displacement</strong>: redirecting unconscious fear and frustration away from his partner (whom he fears losing) onto a safer external target.</li>
<li><strong>Dream analysis:</strong> In dream therapy, the <em>manifest content</em> is standing inside a tidy locked glass box while people knock; through free association, the <em>latent content</em> symbolises his unconscious defence of emotional isolation—staying "safe and orderly" behind invisible walls while shutting out genuine attachment.</li>
</ol>` +
    practice(
      'Identify which part of Callum tripartite personality is driving his perfectionistic shame when things feel messy, and explain how group analysis psychotherapy might help him.',
      '<p>Callum perfectionistic shame is driven by a punitive, over-strict <strong>Superego</strong> internalised from shaming early parental standards, forcing his Ego to rely on rigid control defences. In Foulkes <strong>group analysis psychotherapy</strong>, interacting weekly with 6 to 8 fellow group members would elicit <strong>transference</strong> (re-enacting his fear of intrusion and tendency to control or withdraw) within a safe, supportive interpersonal circle, allowing him to gain conscious <strong>insight</strong> into his childhood defences and practise trusting closeness without anxiety.</p>'
    )
  },

  {
    order: 14,
    title: 'WJEC Unit 1 Worked Exam Question on Bowlby (1944)',
    content: String.raw`<p>Study how to hit top-band marks when evaluating Bowlby (1944) under timed exam conditions.</p>` +
    callout('case', 'Exam-Style Question (10 marks):', 'Make judgements on Bowlby (1944) study "Forty-four juvenile thieves: their characters and home-life", including reference to methodology, ethical issues and social implications. [10 marks]') +
    String.raw`<h4>Annotated Top-Band Model Answer [10/10]</h4>
<p>Methodologically, a strength of Bowlby (1944) was its rich clinical triangulation: combining standardised Binet IQ tests, social-worker maternal histories and psychiatric interviews across 88 real clinic referrals gave high ecological validity and deep qualitative insight into troubled children lives, such as Derek B. nine-month hospital separation. However, internal validity was severely weakened by <strong>investigator bias</strong>: Bowlby personally diagnosed every child into character types—identifying 14 thieves (and zero controls) as "affectionless psychopaths"—without being blind to their group membership or separation history, risking unconscious confirmation of his own psychoanalytic hypothesis. Furthermore, maternal separation histories relied on <strong>retrospective interviews</strong> recalling events up to a decade earlier, exposing the data to memory distortion and social desirability bias, while Rutter (1981) demonstrated that Bowlby conflated true <em>deprivation</em> (loss of an attachment) with <em>privation</em> (failure ever to form one) and ignored confounding variables such as poverty, severe childhood illness and family discord.</p>
<p>Ethically, publishing detailed clinical biographies of vulnerable children aged 5 to 16 risked breaching <strong>confidentiality</strong> if families recognised themselves, while labelling children "affectionless psychopaths" posed psychological harm through stigmatisation and a self-fulfilling prophecy.</p>
<p>Finally, Bowlby study carried transformative yet double-edged <strong>social implications</strong>. Beneficially, proving that 12 of the 14 affectionless thieves (86%) had suffered prolonged early separation prompted UK paediatric hospitals to abolish parental visiting bans, protecting millions of hospitalised infants from emotional trauma. Conversely, post-war policymakers misused Bowlby conclusions to argue mothers must stay home full-time during a child first five years, generating widespread maternal guilt over daycare and constraining women post-war employment opportunities.</p>`
  },

  {
    order: 15,
    title: 'Lesson 2 Retrieval Summary and Bridge to the Behaviourist Approach',
    content: String.raw`<p>Fantastic progress—two of the five Unit 1 approaches are now complete! Consolidate your psychodynamic checklist before moving to Lesson 3 (Behaviourism):</p>
<ul>
<li><strong>Three Core Assumptions:</strong> (1) <em>Unconscious mind</em> (conscious, preconscious, unconscious iceberg + Ego defence mechanisms: repression, denial, displacement), (2) <em>Tripartite personality</em> (Id = pleasure principle from birth; Ego = reality principle ~age 2; Superego = morality principle ~age 4–5), and (3) <em>Childhood experiences</em> (Oral, Anal, Phallic [Oedipus/Electra], Latency, Genital psychosexual stages & fixation).</li>
<li><strong>Relationship Formation:</strong> Unconscious opposite-sex parental templates (Bereczkei et al., 2004), oral/anal fixations, and Bowlby Internal Working Model / Continuity Hypothesis (Hazan and Shaver, 1987).</li>
<li><strong>Therapies:</strong> <em>Dream analysis</em> (manifest vs latent content; condensation, displacement, symbolism, secondary elaboration + free association) and <em>Psychodynamic / Group Analysis Psychotherapy</em> (Foulkes; transference, resistance, insight; De Maat et al., 2009 vs unfalsifiability and Loftus false-memory ethics).</li>
<li><strong>Classic Study:</strong> <strong>Bowlby (1944)</strong>: 44 clinic thieves vs 44 disturbed non-thief controls aged 5–16; <strong>14/44</strong> affectionless psychopaths (vs 0/44 controls), of whom <strong>12/14 (86%)</strong> suffered prolonged maternal separation before age 5 (vs 2/44 [4.5%] controls); investigator bias, retrospective recall, Rutter deprivation vs privation, hospital visiting reform & working-mother debate.</li>
</ul>` + checkpoint(
      'Final Lesson 2 mastery check: Why did Sir Michael Rutter (1981) criticise Bowlby (1944) interpretation of early maternal separation?',
      [
        { label: 'Because Bowlby failed to distinguish between maternal deprivation (losing an attachment) and privation (never having formed an attachment at all)', correct: true, feedback: 'Spot on! Rutter showed that severe affectionless traits were characteristic of institutionalised children who suffered complete privation, whereas separation alone could often be buffered by sensitive substitute care.' },
        { label: 'Because Bowlby used laboratory rats instead of human children at the London Child Guidance Clinic', correct: false, feedback: 'Not quite. Bowlby studied 88 human children aged 5 to 16 referred to the London Child Guidance Clinic.' },
        { label: 'Because Bowlby found 86% of the control group were affectionless psychopaths', correct: false, feedback: 'Not quite. Zero (0%) of the 44 control children were diagnosed as affectionless; 86% (12/14) was the separation rate among the 14 affectionless thieves.' },
        { label: 'Because Bowlby conducted double-blind placebo drug trials on every child', correct: false, feedback: 'Not quite. Bowlby used naturalistic clinical interviews and retrospective case histories rather than a drug trial.' }
      ]
    )
  }
];