/*
 * CCEA A2 Health & Social Care - Unit A2 6: Understanding Human Behaviour
 * Pages 1 to 11 of 22. Double Award 2-hour external exam option: detailed breakdown of all
 * five psychological perspectives plus Behaviourist therapies.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 6: exam structure and the five psychological perspectives',
    content: String.raw`
<p>Why might one nineteen-year-old university student develop debilitating panic attacks in crowded lecture halls after being bullied at school, while an identical twin develops clinical depression after job loss, and an older resident in a nursing home becomes withdrawn after bereavement? No single lens holds the whole truth about human behaviour. In <strong>CCEA Unit A2 6 (Understanding Human Behaviour)</strong>, you master five distinct psychological perspectives, apply them to realistic care scenarios, and evaluate the therapies derived from each.</p>
<h4>Qualification route and 2-hour external exam format</h4>
<p>Double Award A2 candidates sit compulsory Unit A2 3, complete compulsory portfolios A2 1, A2 2, A2 4 and A2 5, and choose <strong>one 2-hour external examination option: either Unit A2 6 (Understanding Human Behaviour) OR Unit A2 7 (Human Nutrition and Health)</strong>. Study the five-perspective visual map below before we dedicate two full pages to each major perspective across Pages 2 to 10.</p>` +
    figure(
      'hsc-a26-five-perspectives.png',
      'Clean 2D textbook diagram comparing the Five Psychological Perspectives: Psychodynamic (Freud), Behaviourist (Pavlov/Skinner/Bandura), Cognitive (Beck/Ellis), Humanistic (Maslow/Rogers), and Biological (Genes/Neurotransmitters/HPA).',
      'Figure 6.1: Visual synthesis of the five psychological perspectives examined in CCEA Unit A2 6.'
    ) +
    checkpoint(
      'In the CCEA Unit A2 6 examination, what happens if a question asks how the Cognitive perspective explains a service user depression and you write about low serotonin and Freud id/superego instead?',
      [
        { label: 'Examiners award full marks because all psychology theories count equally', correct: false, feedback: 'Not quite. CCEA mark schemes strictly require concepts and theorists belonging to the named perspective; writing Biological (serotonin) or Psychodynamic (id/superego) content for a Cognitive question scores zero AO1/AO2 marks.' },
        { label: 'Those points receive zero credit because serotonin is Biological and id/superego is Psychodynamic; a Cognitive answer must use Beck negative triad, schemas or Ellis ABC model', correct: true, feedback: 'Exactly right! Locking each theorist and mechanism to its exact perspective family is the golden rule of Unit A2 6.' },
        { label: 'You lose QWC marks only and still get 12 out of 15', correct: false, feedback: 'Not quite. Writing on the wrong perspective misses the core assessment objective completely.' },
        { label: 'Unit A2 6 is a portfolio where you can rewrite it after moderation', correct: false, feedback: 'Not quite. Unit A2 6 is a 2-hour external written examination.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Psychodynamic perspective 1: Freud iceberg mind, Id, Ego, Superego and defence mechanisms',
    content: String.raw`
<p>Founded in Vienna by neurologist <strong>Sigmund Freud (1856 to 1939)</strong>, the <strong>psychodynamic perspective</strong> proposes that adult anxiety, personality and challenging behaviours are driven by unconscious internal conflicts rooted in early childhood experiences.</p>
<h4>1. Topographical mind (the iceberg) and tripartite personality</h4>
<ul>
<li><strong>Conscious, Preconscious and Unconscious:</strong> current awareness is only the tiny tip above water; beneath the retrievable preconscious lies the vast <strong>unconscious mind</strong> storing repressed childhood trauma, taboo impulses and instincts (<em>Eros</em> life/libido drive and <em>Thanatos</em> aggressive drive) that surface indirectly through dreams, Freudian slips and neurotic symptoms.</li>
<li><strong>The Id (present from birth, unconscious):</strong> demands immediate instinctual gratification on the selfish <strong>pleasure principle</strong>.</li>
<li><strong>The Ego (develops ~age 2, largely conscious):</strong> rational referee operating on the <strong>reality principle</strong>, balancing id demands safely against real-world limits and superego rules.</li>
<li><strong>The Superego (develops ~age 4 to 5):</strong> internalised parental and societal conscience operating on the <strong>morality principle</strong>, punishing the ego with <strong>guilt</strong> when standards are breached.</li>
</ul>
<h4>2. Unconscious Ego Defence Mechanisms seen in health and social care</h4>
<p>When id-superego conflict or external medical shock threatens to overwhelm the ego with anxiety, it deploys unconscious <strong>defence mechanisms</strong>: <strong>repression</strong> (blocking childhood abuse from conscious recall), <strong>denial</strong> (refusing to accept a terminal cancer diagnosis or alcohol problem), <strong>displacement</strong> (venting frustration from an illness or boss onto a family carer), <strong>projection</strong> (accusing staff of hostility one feels oneself), <strong>regression</strong> (a hospitalised 6-year-old returning to thumb-sucking or bedwetting) and <strong>sublimation</strong> (channelling aggressive energy constructively into boxing or hard work).</p>` +
    practice(
      'A 48-year-old patient told by his consultant that his liver cirrhosis requires total abstinence from alcohol laughs and tells his wife, "The hospital mixed up my blood tests; there is nothing wrong with my drinking." Name and explain the Freudian ego defence mechanism shown, noting both its short-term function and long-term danger.',
      '<p><strong>Mechanism: Denial.</strong> Unconsciously, his ego refuses to accept a terrifying external medical reality (cirrhosis and alcohol dependence) to shield conscious awareness from overwhelming fear and superego shame in the immediate moment; however, prolonged denial is clinically dangerous because it prevents him engaging with addiction services and stopping further fatal liver damage.</p>'
    )
  },

  {
    order: 3,
    title: 'Psychodynamic perspective 2: Freud psychosexual stages versus Erikson psychosocial lifespan',
    content: String.raw`
<p>Compare how Freud and his neo-Freudian successor <strong>Erik Erikson (1950)</strong> traced personality development across life — a frequent comparison in Unit A2 6!</p>
<h4>1. Freud's Five Psychosexual Stages (personality fixed by age 5)</h4>
<p>Freud claimed frustration or over-indulgence at any stage locks libido into an adult <strong>fixation</strong>:</p>
<ul>
<li><strong>Oral ($0\text{ to }1\text{ yr}$, mouth/feeding):</strong> fixation linked to smoking, vaping, overeating, nail-biting or clingy dependency.</li>
<li><strong>Anal ($1\text{ to }3\text{ yrs}$, potty training):</strong> harsh training causes <em>anal-retentive</em> perfectionism, stubbornness or obsessional neatness; lax training causes <em>anal-expulsive</em> disorganisation.</li>
<li><strong>Phallic ($3\text{ to }5\text{ yrs}$, genitals):</strong> unconscious <strong>Oedipus / Electra conflict</strong> resolved by identifying with the same-sex parent to form the superego.</li>
<li><strong>Latency ($6\text{ to puberty}$, social/school focus) &amp; Genital (puberty+, mature intimacy).</strong></li>
</ul>
<h4>2. Erik Erikson's Eight Lifespan Psychosocial Crises (birth to old age)</h4>
<p>Erikson shifted focus from sexual instincts to <strong>social relationships across the entire human lifespan</strong>: (1) <em>Trust vs Mistrust</em> ($0\text{–}1$: responsive caregiver feeding builds hope); (2) <em>Autonomy vs Shame/Doubt</em> ($1\text{–}3$); (3) <em>Initiative vs Guilt</em> ($3\text{–}6$); (4) <em>Industry vs Inferiority</em> ($6\text{–}12$: primary school mastery); (5) <em>Identity vs Role Confusion</em> ($12\text{–}18$: adolescent sense of self); (6) <em>Intimacy vs Isolation</em> (young adulthood); (7) <em>Generativity vs Stagnation</em> (mid-life parenting/caring/work); and (8) <em>Ego Integrity vs Despair</em> ($65+$: reflecting back on life with peaceful acceptance rather than bitter regret, supported by care-home reminiscence therapy!).</p>` +
    checkpoint(
      'How does Erik Erikson\'s psychosocial theory differ crucially from Sigmund Freud\'s psychosexual theory when applied to older adults in residential care?',
      [
        { label: 'Erikson claimed personality stops developing completely at age five', correct: false, feedback: 'Not quite. That was Freud\'s claim; Erikson expanded development across the entire human lifespan up to death.' },
        { label: 'Erikson proposed eight social-emotional crises spanning from infancy right into older age (culminating in Ego Integrity vs Despair at 65+), whereas Freud focused on biological/libidinal stages largely fixed in early childhood', correct: true, feedback: 'Exactly right! Erikson\'s eighth stage (Ego Integrity vs Despair) directly underpins Life Story and reminiscence work with older adults in health and social care.' },
        { label: 'Erikson rejected all unconscious or childhood influences and used only brain scans', correct: false, feedback: 'Not quite. Erikson remained within the psychodynamic tradition while broadening social lifespan stages.' },
        { label: 'Erikson invented SSRI antidepressants', correct: false, feedback: 'Not quite. SSRIs belong to biological psychopharmacology.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Behaviourist perspective 1: Pavlov classical conditioning and Watson & Rayner',
    content: String.raw`
<p>Rejecting Freud's unobservable unconscious completely, <strong>behaviourists</strong> argued psychology becomes a rigorous science only by measuring <strong>observable external stimuli and behavioural responses</strong>. Viewing the newborn as a <em>tabula rasa</em> ("blank slate"), behaviourists contend both adaptive skills and maladaptive phobias are learned from the environment.</p>
<h4>Classical Conditioning: learning involuntary reflexes by association</h4>
<p>Russian physiologist <strong>Ivan Pavlov (1927)</strong> showed dogs learned to salivate at a metronome/bell paired repeatedly with meat powder. In <strong>1920, John B. Watson and Rosalie Rayner</strong> demonstrated emotional conditioning in a 9-month-old infant ("Little Albert"): Albert initially reached happily for a tame white rat (<strong>Neutral Stimulus, NS</strong>). Whenever he touched the rat, Watson struck a steel bar with a hammer behind his head (<strong>Unconditioned Stimulus, UCS</strong>), triggering crying and terror (<strong>Unconditioned Response, UCR</strong>). After seven pairings, the white rat alone became a <strong>Conditioned Stimulus (CS)</strong> eliciting immediate crying and crawling away (<strong>Conditioned Response, CR</strong>), which generalised to white rabbits, fur coats and Santa's beard (<strong>stimulus generalisation</strong>)!</p>
<h4>Clinical application in HSC</h4>
<p>Classical conditioning explains <strong>needle, dental and hospital phobias</strong> as well as <strong>anticipatory nausea</strong> in chemotherapy patients (where the clinic antiseptic smell [NS] paired with emetic chemo drugs [UCS] triggers vomiting [CR] the moment the patient walks into hospital reception!).</p>` +
    practice(
      'Trace the four exact classical conditioning stages (UCS, UCR, NS, CS, CR) to explain how a 5-year-old child develops a severe fear of nurses\' blue uniforms after a painful emergency blood test.',
      '<p><strong>1. Before conditioning:</strong> The painful needle insertion (<strong>UCS</strong>) reflexively causes pain, crying and adrenaline heart-racing (<strong>UCR</strong>), while the nurse\'s blue uniform (<strong>NS</strong>) produces no fear. <strong>2. During conditioning:</strong> The nurse\'s blue uniform (<strong>NS</strong>) is directly paired with the sharp pain of the needle (<strong>UCS</strong>). <strong>3. After conditioning:</strong> Simply seeing any staff member wearing a blue uniform (now the <strong>CS</strong>) automatically triggers panic, clinging and crying (<strong>CR</strong>) even when no needle is present.</p>'
    )
  },

  {
    order: 5,
    title: 'Behaviourist perspective 2: Skinner operant conditioning and Bandura Social Learning Theory',
    content: String.raw`
<p>While classical conditioning explains involuntary reflexes, <strong>B.F. Skinner (1938)</strong> showed voluntary everyday behaviours are shaped by their <strong>consequences (operant conditioning)</strong>, and <strong>Albert Bandura (1977)</strong> added social observation:</p>
<h4>1. Skinner's three operant mechanisms (never confuse the second and third!)</h4>
<ul>
<li><strong>Positive reinforcement:</strong> <em>strengthens</em> behaviour by presenting a rewarding stimulus immediately afterward (sticker chart for eating vegetables; staff praise; dopamine buzz from nicotine).</li>
<li><strong>Negative reinforcement:</strong> <em>ALSO strengthens</em> behaviour by <strong>removing or escaping an unpleasant aversive state</strong>! Crucial clinical example (<strong>Mowrer's 1947 two-process phobia model</strong>): classical conditioning starts a fear of lifts, and every time the person takes the stairs instead, their acute anxiety vanishes — that wave of relief <em>negatively reinforces</em> lift avoidance so the phobia never extinguishes! Taking alcohol to stop morning tremor works identically.</li>
<li><strong>Punishment:</strong> <em>weakens/suppresses</em> behaviour by adding an aversive consequence or removing a privilege (loss of gaming time), though harsh punishment breeds fear rather than teaching positive alternatives.</li>
</ul>
<h4>2. Bandura's Social Learning Theory (SLT) and Bobo Doll studies (1961, 1963)</h4>
<p>Children acquire complex behaviours rapidly without trial-and-error by observing high-status <strong>role models</strong> (parents, older siblings, influencers) across four mediational steps: <strong>Attention $\rightarrow$ Retention $\rightarrow$ Motor Reproduction $\rightarrow$ Motivation</strong>. Crucially, <strong>vicarious reinforcement</strong> (seeing the model praised, admired or rewarded for aggression, binge-drinking or ultra-thin dieting) dramatically increases imitation, whereas seeing the model punished inhibits performance.</p>` +
    checkpoint(
      'A person with severe social phobia calls in sick on the morning of a workplace presentation and immediately feels a wave of relief as their racing heart calms down, making them even more likely to avoid presentations next month. Which operant mechanism is operating here?',
      [
        { label: 'Positive punishment', correct: false, feedback: 'Not quite. Punishment decreases the future likelihood of a behaviour, whereas calling in sick and avoiding presentations increased in likelihood.' },
        { label: 'Negative reinforcement', correct: true, feedback: 'Exactly right! Avoiding the feared presentation removed an aversive state (acute anxiety); because escaping distress feels rewarding, avoidance behaviour is strengthened and maintained over time.' },
        { label: 'Unconditional positive regard', correct: false, feedback: 'Not quite. Unconditional positive regard is Carl Rogers humanistic concept.' },
        { label: 'Psychosexual oral fixation', correct: false, feedback: 'Not quite. That belongs to Freud psychodynamic perspective.' }
      ]
    )
  },

  {
    order: 6,
    title: 'Cognitive perspective 1: schemas (Piaget), Personal Constructs (Kelly) and Beck Negative Triad',
    content: String.raw`
<p>If two paramedics attend the exact same distressing road collision, why does Paramedic A recover resiliently after talking with colleagues while Paramedic B develops severe guilt, insomnia and depression? External stimuli alone cannot explain opposite internal reactions! Emerging in the 1960s, the <strong>cognitive perspective</strong> models the mind as an active <strong>information processor</strong> where internal mental frameworks filter how we interpret every life event.</p>
<h4>1. Schemas (Jean Piaget) and Personal Constructs (George Kelly, 1955)</h4>
<p><strong>Schemas</strong> are organised mental templates built from prior experience (updated via <em>assimilation</em> and <em>accommodation</em>). Harsh childhood bullying or emotional neglect can forge dormant <strong>maladaptive negative self-schemas</strong> (<em>"I am unlovable"</em>, <em>"Mistakes mean total failure"</em>) that reactivate under adult stress. Similarly, <strong>George Kelly's Personal Construct Theory</strong> proposed every individual acts like an everyday scientist interpreting people and hospital settings through personal bipolar lenses (e.g. <em>safe vs threatening</em>, <em>controllable vs helpless</em>).</p>
<h4>2. Aaron Beck's (1967) Negative Cognitive Triad in Depression</h4>
<p>Beck demonstrated that depressed clients are trapped inside three automatic, mutually reinforcing streams of pessimistic thought:</p>
<ol>
<li><strong>Negative view of the Self:</strong> <em>"I am worthless, inadequate and a burden to everyone."</em></li>
<li><strong>Negative view of the World / Experiences:</strong> <em>"People are cold and critical; every daily task is insurmountable."</em></li>
<li><strong>Negative view of the Future:</strong> <em>"My pain is permanent; nothing I try will ever improve my life."</em></li>
</ol>` +
    practice(
      'Explain how a dormant negative self-schema formed during childhood school failure might reactivate as Beck\'s Negative Cognitive Triad when a 29-year-old care assistant fails her driving test.',
      '<p>Failing the driving test acts as a critical stressor that reactivates her childhood core schema ("I am stupid and destined to fail"). Immediately, all three corners of <strong>Beck\'s Negative Cognitive Triad</strong> fire automatically: <em>Self</em> ("I am hopeless and incapable of learning anything"), <em>World</em> ("The examiner was out to get me and public transport makes life impossible"), and <em>Future</em> ("I will never pass, never progress to senior carer and always stay stuck"), triggering low mood and giving up future lessons.</p>'
    )
  },

  {
    order: 7,
    title: 'Cognitive perspective 2: cognitive distortions and Albert Ellis ABC model',
    content: String.raw`
<p>How does a depressed or anxious mind preserve negative beliefs even when friends point out positive facts? Through systematic <strong>cognitive distortions (information-processing errors)</strong> and rigid irrational beliefs:</p>
<h4>1. Four classic cognitive distortions to name in exam stems</h4>
<ul>
<li><strong>Catastrophising (magnification):</strong> blowing a minor setback out of all proportion (<em>"My baby cried in the clinic; social services will think I'm an unfit mother!"</em>).</li>
<li><strong>Selective abstraction (mental filter):</strong> ignoring nine warm praises on a placement appraisal and brooding all weekend over one minor punctuality tip.</li>
<li><strong>Overgeneralisation:</strong> drawing a sweeping permanent rule from a single isolated event (<em>"One relationship ended, so nobody will ever love me"</em>).</li>
<li><strong>Dichotomous (all-or-nothing / black-and-white) thinking:</strong> <em>"Unless I stick 100% to a strict diet today, I am a total failure so I may as well binge the whole packet."</em></li>
</ul>
<h4>2. Albert Ellis's (1962) ABC Model of Irrational Beliefs</h4>
<p>Ellis showed emotional distress at <strong>C (Consequence)</strong> is <em>not</em> caused directly by <strong>A (Activating Event)</strong>, but by <strong>B (the Belief system)</strong> mediating between them! Specifically, Ellis coined <strong>"musturbation"</strong> for rigid, absolutist demands ("I <em>must</em> be approved of by everyone at all times; life <em>must</em> always be fair and easy") that turn everyday disappointments into clinical anxiety or rage.</p>` +
    practice(
      'Apply BOTH Beck Negative Cognitive Triad and Ellis ABC model to explain why a 67-year-old retired teacher might develop reactive depression after losing partial sight from macular degeneration.',
      '<p><strong>Using Ellis ABC model:</strong> The <strong>Activating event (A)</strong> is losing central reading and driving vision. Rather than holding a flexible rational belief ("I can adapt with audio tools"), he holds an absolutist irrational <strong>Belief (B)</strong> ("To have worth as an educated man, I MUST read print books and drive independently; without sight life is pointless"), causing the emotional and behavioural <strong>Consequence (C)</strong> of despair and refusing visitors. <strong>Using Beck Negative Cognitive Triad:</strong> His sight loss triggers negative thoughts across <em>Self</em> ("I am a useless invalid"), <em>World</em> ("Every street is an impossible hazard") and <em>Future</em> ("I will only go completely blind and end up alone"), maintained by catastrophising small spills.</p>'
    )
  },

  {
    order: 8,
    title: 'Humanistic perspective: Maslow Hierarchy of Needs and Carl Rogers self-theory',
    content: String.raw`
<p>Pioneered in the 1950s by <strong>Abraham Maslow</strong> and <strong>Carl Rogers</strong>, the <strong>humanistic perspective</strong> ("the third force") rejects Freud's dark unconscious fatalism and Skinner's animal-lab determinism. Humanism views every service user holistically as a conscious agent with <strong>free will</strong>, unique subjective experience (<strong>phenomenology</strong>) and an innate drive toward growth.</p>
<h4>1. Maslow's (1943, 1970) Five-Tier Hierarchy of Needs</h4>
<p>Lower <strong>deficiency needs</strong> generally require reasonable satisfaction before higher growth needs take centre stage: (1) <strong>Physiological</strong> (air, food, water, warmth, pain relief) $\rightarrow$ (2) <strong>Safety &amp; Security</strong> (freedom from abuse/falls, secure housing, predictable care) $\rightarrow$ (3) <strong>Love &amp; Belongingness</strong> (family affection, ward/school inclusion) $\rightarrow$ (4) <strong>Esteem</strong> (dignity, autonomy, self-respect, achievement) $\rightarrow$ (5) <strong>Self-Actualisation</strong> (fulfilling one's unique creative and personal potential).</p>
<h4>2. Carl Rogers (1951, 1959): Congruence vs Incongruence and Conditions of Worth</h4>
<p>Rogers distinguished the <strong>self-concept</strong> (how you see yourself right now) from the <strong>ideal self</strong> (who you wish or feel you ought to be). Close overlap produces healthy <strong>congruence</strong> and self-acceptance; a wide gulf creates painful <strong>incongruence</strong>, anxiety and low self-esteem. Incongruence usually stems from childhood or societal <strong>conditions of worth</strong> (<em>"You are only worthy of love if you never cry / achieve straight As / look thin"</em>), healed when care relationships offer <strong>unconditional positive regard (UPR)</strong>.</p>` +
    checkpoint(
      'According to Carl Rogers humanistic theory, what term describes a large, distressing mismatch between how a service user sees themselves right now (self-concept) and the person they feel they must be to earn approval (ideal self)?',
      [
        { label: 'Vicarious reinforcement', correct: false, feedback: 'Not quite. Vicarious reinforcement belongs to Bandura Social Learning Theory.' },
        { label: 'Incongruence (often driven by internalised conditions of worth)', correct: true, feedback: 'Exactly right! Rogers argued that conditional love creates rigid conditions of worth, widening the gap between self-concept and ideal self into painful incongruence.' },
        { label: 'Sublimation of the id', correct: false, feedback: 'Not quite. Sublimation and the id are Freudian psychodynamic concepts.' },
        { label: 'Parasympathetic homeostasis', correct: false, feedback: 'Not quite. That belongs to the biological perspective.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Biological perspective 1: twin genetics, brain localisation and synaptic neurotransmitters',
    content: String.raw`
<p>The <strong>biological (physiological) perspective</strong> explains human thought, mood and behaviour through physical structures and biochemistry: <strong>genes</strong>, <strong>central nervous system anatomy</strong>, <strong>neurotransmitters</strong> and <strong>hormones</strong>.</p>
<h4>1. Genetic heritability (MZ vs DZ twin concordance) &amp; Diathesis-Stress</h4>
<p>Comparing <strong>monozygotic (MZ, 100% shared genes)</strong> twins against <strong>dizygotic (DZ, ~50% shared genes)</strong> twins reveals strong genetic heritability in schizophrenia (~48% MZ vs ~17% DZ, Gottesman 1991), bipolar disorder (~60–70% MZ), autism, Alzheimer's disease and depression. Crucially, because MZ concordance never hits 100%, genes confer biological <em>vulnerability (diathesis)</em> that requires environmental <em>stressors</em> to trigger illness!</p>
<h4>2. Brain localisation and neurotransmitter imbalances</h4>
<ul>
<li><strong>Localised brain pathology:</strong> prefrontal cortex trauma (e.g. Phineas Gage) impairs impulse inhibition and increases aggression; hippocampal/cortical atrophy in Alzheimer's destroys memory; amygdala hyper-reactivity drives panic/aggression.</li>
<li><strong>Serotonin (5-HT) &amp; Noradrenaline:</strong> reduced synaptic availability in limbic/frontal pathways underpins the monoamine explanation of <strong>clinical depression, OCD, panic and impulsive aggression</strong>.</li>
<li><strong>Dopamine:</strong> excessive mesolimbic D2 receptor activity drives positive psychotic hallucinations/delusions in <strong>schizophrenia</strong> and reward reinforcement in addiction, while substantia nigra dopamine loss causes <strong>Parkinson's disease</strong>.</li>
<li><strong>GABA:</strong> the brain's chief inhibitory neurotransmitter; low GABA activity heightens generalized anxiety.</li>
</ul>` +
    practice(
      'Explain why a concordance rate of 48% in identical (MZ) twins versus 17% in fraternal (DZ) twins for schizophrenia supports BOTH the biological perspective AND the role of environmental triggers.',
      '<p>The nearly three-fold higher concordance in MZ twins (who share 100% of their DNA) than DZ twins (who share ~50% of their DNA in the same family environment) proves a substantial inherited genetic vulnerability (biological diathesis). At the same time, if schizophrenia were 100% genetically determined, whenever one MZ twin developed it the co-twin would <em>always</em> (100%) develop it too; a 52% discordance rate proves environmental triggers (such as obstetric complications, urban trauma or cannabis use) must interact with genetic vulnerability.</p>'
    )
  },

  {
    order: 10,
    title: 'Biological perspective 2: SAM acute fight-or-flight and Selye HPA-axis GAS',
    content: String.raw`
<p>When service users or unpaid carers face threat or relentless pressure, the biological perspective traces two distinct neuroendocrine stress pathways orchestrated by the <strong>hypothalamus</strong>:</p>
<h4>1. Acute Stress: the Sympathomedullary (SAM) Pathway</h4>
<p>Within seconds of an acute shock (a dog barking, a ward alarm), the hypothalamus stimulates the sympathetic nervous system and <strong>adrenal medulla</strong> to secrete <strong>adrenaline and noradrenaline</strong> into the bloodstream: accelerating SAN heart rate, raising blood pressure, dilating bronchioles and pupils, mobilising liver glycogen to glucose, and inhibiting digestion/salivation ("butterflies" and dry mouth) to prepare for <strong>fight or flight</strong>.</p>
<h4>2. Chronic Stress: the HPA Axis &amp; Hans Selye's (1936) General Adaptation Syndrome (GAS)</h4>
<p>Under months or years of unremitting stress (dementia caregiving, poverty, domestic abuse), the hypothalamus activates the <strong>Hypothalamic-Pituitary-Adrenal (HPA) axis</strong> (CRH $\rightarrow$ anterior pituitary ACTH $\rightarrow$ <strong>adrenal cortex secreting cortisol</strong>) across Selye's three stages:</p>
<ol>
<li><strong>Stage 1 — Alarm reaction:</strong> initial autonomic shock followed by acute SAM adrenaline mobilisation.</li>
<li><strong>Stage 2 — Resistance:</strong> sustained cortisol maintains blood glucose and suppresses acute inflammation so the person appears to cope outwardly, though physiological energy reserves steadily drain.</li>
<li><strong>Stage 3 — Exhaustion:</strong> adaptive reserves collapse; chronic high cortisol <strong>suppresses T-lymphocyte immunity</strong> (proven by <strong>Kiecolt-Glaser's</strong> finding of slower punch-biopsy wound healing in dementia carers and medical students during exams!) and damages arterial endothelium, precipitating infections, hypertension, CHD, peptic ulcers and depressive burnout.</li>
</ol>` +
    checkpoint(
      'Which hormone is released from the adrenal cortex via the HPA axis during prolonged chronic stress, eventually suppressing immune lymphocytes in Stage 3 (Exhaustion) of Selye\'s GAS?',
      [
        { label: 'Insulin from the pancreas', correct: false, feedback: 'Not quite. Insulin lowers blood glucose after meals.' },
        { label: 'Cortisol from the adrenal cortex', correct: true, feedback: 'Exactly right! Sustained HPA-axis cortisol maintains glucose during Resistance, but prolonged elevation suppresses immune function, slows wound healing (Kiecolt-Glaser) and raises cardiovascular disease risk in Exhaustion.' },
        { label: 'Pepsin from the stomach lining', correct: false, feedback: 'Not quite. Pepsin is a digestive protease enzyme.' },
        { label: 'Melatonin from the pineal gland', correct: false, feedback: 'Not quite. Melatonin regulates circadian sleep onset.' }
      ]
    )
  },

  {
    order: 11,
    title: 'Therapies 1: Behaviourist interventions — Systematic Desensitisation, Flooding and Token Economies',
    content: String.raw`
<p>Across Pages 11 to 15, we master every clinical and care intervention tested in Unit A2 6 so you can describe exact steps and evaluate effectiveness thoroughly. Study the four-panel therapy mechanism diagram below first.</p>` +
    figure(
      'hsc-a26-therapies-mechanisms.png',
      'Clean 2D textbook diagram showing four clinical intervention mechanisms: Systematic Desensitisation, CBT/REBT Restructuring, Person-Centred Congruence, and SSRI Synaptic Reuptake Blockade.',
      'Figure 6.2: Core therapeutic mechanisms across Behaviourist, Cognitive, Humanistic and Biological perspectives.'
    ) + String.raw`
<h4>Step-by-step Behaviourist Therapies</h4>
<ul>
<li><strong>Systematic Desensitisation (Wolpe, 1958 — classical counter-conditioning):</strong> (1) teach <strong>progressive muscular relaxation</strong> and slow breathing; (2) co-build a graded 10-step <strong>anxiety hierarchy</strong> (e.g. photo of hospital lift $\rightarrow$ standing by open lift $\rightarrow$ riding one floor); (3) progress gradually up each step (<em>in vitro</em> imagined or <em>in vivo</em> real) maintaining deep calm. Via <strong>reciprocal inhibition</strong> (panic and parasympathetic relaxation cannot coexist!), the CS becomes paired with calm. <em>Evaluation:</em> ~75% success in specific phobias, gentle and client-paced with zero drug side effects, though slower than flooding and less effective for complex social trauma.</li>
<li><strong>Flooding:</strong> immediate prolonged <em>in vivo</em> exposure to the top phobia stimulus (with informed consent!) until sympathetic adrenaline naturally depletes inside 1–2 hours and fear extinguishes. Fast and cheap, yet intensely distressing with high refusal/drop-out and medically unsafe for cardiac/frail patients.</li>
<li><strong>Token Economy / Behaviour Modification (Skinnerian operant conditioning):</strong> target pro-social behaviours (attending ward meals, self-care, calm classroom turn-taking) earn immediate <strong>secondary reinforcers</strong> (tokens/points/stickers) exchanged later for chosen <strong>primary reinforcers</strong> (cinema trip, privileges). Effective inside structured wards/schools, yet improvements often fade after discharge (poor generalisation) and withholding privileges raises ethical dignity concerns.</li>
</ul>` +
    checkpoint(
      'In Wolpe Systematic Desensitisation for a child needle phobia, what psychological principle explains why pairing deep muscular relaxation with each step of the anxiety hierarchy extinguishes panic?',
      [
        { label: 'Reciprocal inhibition (it is physiologically impossible for the autonomic nervous system to be deeply relaxed and intensely fearful at the exact same moment)', correct: true, feedback: 'Exactly right! Sympathetic panic and parasympathetic deep muscle relaxation inhibit one another reciprocally, counter-conditioning the needle stimulus to calm.' },
        { label: 'Free association of childhood dreams', correct: false, feedback: 'Not quite. Free association and dream analysis belong to Freudian psychoanalysis.' },
        { label: 'Blocking presynaptic serotonin reuptake transporters', correct: false, feedback: 'Not quite. That is the biological mechanism of SSRI antidepressants.' },
        { label: 'Operant positive punishment', correct: false, feedback: 'Not quite. Systematic desensitisation is gentle classical counter-conditioning, never punishment.' }
      ]
    )
  }
];