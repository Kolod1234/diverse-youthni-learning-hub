/*
 * CCEA A2 Health & Social Care - Unit A2 6: Understanding Human Behaviour
 * Pages 1 to 8 of 15. Double Award option (choose A2 6 or A2 7): 2-hour external exam.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 6: exam structure and the five psychological perspectives',
    content: String.raw`
<p>Why might one nineteen-year-old university student develop debilitating panic attacks in crowded lecture halls after being bullied at school, while a twin develops clinical depression after job loss, and an older resident in a nursing home becomes withdrawn after bereavement? No single lens holds the whole truth about human behaviour. In <strong>CCEA Unit A2 6 (Understanding Human Behaviour)</strong>, you master five distinct psychological perspectives, apply them to real service-user case scenarios, and evaluate the therapies derived from each.</p>
<h4>Qualification route and 2-hour external exam format</h4>
<p>Check your route carefully: Double Award A2 candidates must sit compulsory Unit A2 3, complete compulsory portfolios A2 1, A2 2, A2 4 and A2 5, and choose <strong>one 2-hour external examination option: either Unit A2 6 (Understanding Human Behaviour) OR Unit A2 7 (Human Nutrition and Health)</strong>. Unit A2 6 is a structured written paper featuring short/medium case-application items and extended 15-mark and 18-mark QWC evaluation essays.</p>
<p>Study the five-column master map below before we unpack every perspective in full clinical detail across Pages 2 to 6.</p>` +
    figure(
      'hsc-a26-five-perspectives.png',
      'Five-column overview of the CCEA Unit A2 6 psychological perspectives: Psychodynamic, Behaviourist and Social Learning, Cognitive, Humanistic and Biological, showing key theorists, core concepts, mechanisms and determinism debates, above a terminology separation rule.',
      'The five psychological perspectives required in CCEA Unit A2 6. Keep each perspective specialist terminology strictly distinct in examination answers. Diagram drawn for this course.'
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
    title: 'Perspective 1: the Psychodynamic approach (Freud and Erikson)',
    content: String.raw`
<p>Founded in Vienna by neurologist <strong>Sigmund Freud (1856 to 1939)</strong>, the <strong>psychodynamic perspective</strong> proposes that most of our everyday behaviour, anxiety and adult personality is driven not by rational conscious choice, but by hidden dynamic conflicts inside the <strong>unconscious mind</strong> shaped during early childhood.</p>
<h4>1. The iceberg mind and tripartite personality</h4>
<p>Freud compared the mind to an iceberg: the tiny tip above water is the <strong>conscious mind</strong> (current awareness); just beneath the surface is the <strong>preconscious</strong> (memories retrievable at will); and the vast submerged bulk is the <strong>unconscious</strong>, holding repressed trauma, taboo desires and instincts that leak out via dreams, slips of the tongue and neurotic symptoms. Across childhood, three warring parts of personality form:</p>
<ul>
<li><strong>The Id (present at birth, unconscious):</strong> driven by the selfish, impulsive <strong>pleasure principle</strong> ("I want gratification right now!"), fuelled by <em>Eros</em> (life/libido drive) and <em>Thanatos</em> (aggressive drive).</li>
<li><strong>The Ego (develops ~age 2, largely conscious):</strong> operates on the <strong>reality principle</strong>, mediating rationally between the demanding id, the external world and the strict superego.</li>
<li><strong>The Superego (develops ~age 4 to 5):</strong> our internalised moral conscience and ego-ideal absorbed from parental discipline, punishing the ego with <strong>guilt</strong> when rules are broken.</li>
</ul>
<h4>2. Ego defence mechanisms and psychosexual stages</h4>
<p>When conflict between id impulses and superego guilt threatens to overwhelm the ego with anxiety, the ego unconsciously distorts reality using <strong>defence mechanisms</strong>: <strong>repression</strong> (pushing traumatic abuse memories deep into the unconscious), <strong>denial</strong> (refusing to accept a terminal diagnosis or alcohol problem), <strong>displacement</strong> (redirecting anger from a boss onto a spouse or slam-shutting doors), <strong>projection</strong> (attributing one's own hostility onto others) and <strong>regression</strong> (a hospitalized 6-year-old returning to thumb-sucking or bedwetting).</p>
<p>Freud also argued libido moves through five <strong>psychosexual stages</strong>: <strong>Oral</strong> ($0\text{ to }1\text{ yr}$: weaning frustration/indulgence causing oral fixation like smoking, nail-biting or dependency), <strong>Anal</strong> ($1\text{ to }3\text{ yrs}$: harsh potty training causing anal-retentive obsessional neatness/OCD, or lax training causing anal-expulsive messiness), <strong>Phallic</strong> ($3\text{ to }5\text{ yrs}$: Oedipus/Electra conflict and identification), <strong>Latency</strong> ($6\text{ to puberty}$) and <strong>Genital</strong> (adult intimacy). Contrast this with <strong>Erik Erikson (1950)</strong>, who expanded psychodynamic theory across the <em>entire lifespan</em> via <strong>eight psychosocial crises</strong> (such as <em>Trust vs Mistrust</em> in infancy, <em>Identity vs Role Confusion</em> in adolescence, and <em>Ego Integrity vs Despair</em> in older adulthood).</p>` +
    practice(
      '(a) A 48-year-old patient told by his consultant that his liver cirrhosis requires total abstinence from alcohol laughs and tells his wife, "The hospital mixed up my blood tests; there is nothing wrong with my drinking." Name and explain the Freudian ego defence mechanism shown. (b) State one major strength and one major scientific limitation of the psychodynamic perspective.',
      '<p>(a) <strong>Denial:</strong> the patient ego unconsciously refuses to acknowledge a threatening external reality (his life-changing cirrhosis diagnosis and alcohol dependence) in order to shield his conscious awareness from overwhelming fear and superego guilt in the short term, though prolonged denial blocks life-saving treatment. (b) <strong>Strength:</strong> Pioneered talking therapies, highlighted the profound lasting impact of early childhood attachment/trauma on adult mental health, and explains everyday defence behaviours seen on hospital wards. <strong>Limitation:</strong> Unfalsifiable and unscientific (Popper): unconscious constructs like the id or Oedipus complex cannot be measured objectively in a lab, Freud relied on small biased Vienna clinical case studies (such as Little Hans), and psychic determinism overlooks adult free will.</p>'
    )
  },

  {
    order: 3,
    title: 'Perspective 2: Behaviourist and Social Learning Theory (Pavlov, Skinner, Bandura)',
    content: String.raw`
<p>Rejecting Freud's invisible unconscious completely, early 20th-century <strong>behaviourists</strong> argued psychology should study only <strong>observable, measurable behaviour</strong>. According to John Locke's and J.B. Watson's <em>tabula rasa</em> ("blank slate") view, adaptive habits, phobias and challenging behaviours are all <strong>learned from the environment</strong> and can therefore be unlearned!</p>
<h4>1. Classical conditioning: learning by association (Ivan Pavlov, 1927; Watson &amp; Rayner, 1920)</h4>
<p>Pavlov discovered dogs salivated to a bell paired repeatedly with food. In care settings, classical conditioning explains <strong>phobias and anticipatory hospital nausea</strong>. Trace a dental phobia step by step:</p>
<ol>
<li><strong>Before conditioning:</strong> painful drilling (<strong>Unconditioned Stimulus, UCS</strong>) automatically triggers fear and adrenaline racing (<strong>Unconditioned Response, UCR</strong>), while the white dentist coat and antiseptic smell act as a <strong>Neutral Stimulus (NS)</strong>.</li>
<li><strong>During conditioning:</strong> the child experiences painful drilling alongside the dentist surgery smell and drill whine (<strong>NS + UCS paired</strong>).</li>
<li><strong>After conditioning:</strong> the surgery smell or drill sound alone becomes a <strong>Conditioned Stimulus (CS)</strong> that triggers intense panic and avoidance (<strong>Conditioned Response, CR</strong>), just as Watson and Rayner conditioned 9-month-old "Little Albert" to fear a white rat by striking an iron bar behind his head.</li>
</ol>
<h4>2. Operant conditioning: learning by consequences (B.F. Skinner, 1938)</h4>
<p>Quick check: students frequently confuse <em>negative reinforcement</em> with <em>punishment</em>! Read this distinction twice so you never lose exam marks:</p>
<ul>
<li><strong>Positive reinforcement:</strong> strengthens a behaviour by adding a pleasant reward afterward (praising a toddler who uses the potty, or peers laughing at aggressive playground bravado).</li>
<li><strong>Negative reinforcement:</strong> ALSO <em>strengthens</em> a behaviour by <strong>removing an unpleasant state</strong>! For example, when an agoraphobic adult avoids catching the bus, their panic drops immediately: that relief negatively reinforces avoidance, maintaining the phobia (Mowrer's two-process model)! Similarly, taking alcohol to escape withdrawal cramps negatively reinforces drinking.</li>
<li><strong>Punishment:</strong> weakens/suppresses a behaviour by following it with an unpleasant consequence or removing a privilege (time-out / losing screen time).</li>
</ul>
<h4>3. Social Learning Theory (Albert Bandura, 1977)</h4>
<p>Bandura bridged behaviourism and cognition by proving children learn without direct trial-and-error via <strong>observational learning (modelling)</strong> from high-status <strong>role models</strong> (parents, older siblings, celebrities). Across four mediational processes (<strong>Attention, Retention, Motor Reproduction, Motivation</strong>) and <strong>vicarious reinforcement</strong> (seeing the model rewarded rather than punished), Bandura's famous <strong>Bobo doll experiments (1961, 1963)</strong> showed nursery children who watched an adult punch and hammer an inflatable doll imitated the exact aggressive acts and verbal insults.</p>` +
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
    order: 4,
    title: 'Perspective 3: the Cognitive approach (Beck, Ellis, Piaget and Kelly)',
    content: String.raw`
<p>Wait a second: if two nurses on the same ward both experience an identical aggressive outburst from a confused patient, why does Nurse A brush it off calmly at home while Nurse B develops insomnia, self-blame and depression? Behaviourism cannot answer that easily because the external stimulus was identical! The <strong>cognitive perspective</strong> stepped forward in the 1960s, comparing the human mind to an <strong>information-processing computer</strong>: external events do not cause emotion directly; rather, our internal <strong>schemas</strong>, attributions and beliefs filter how we interpret every experience.</p>
<h4>1. Schemas and cognitive development (Jean Piaget; George Kelly)</h4>
<p><strong>Schemas</strong> are mental frameworks or packets of knowledge built from past experience that help us interpret situations quickly (assimilating new experiences or accommodating our schema when surprised, as Piaget showed across children's sensorimotor, pre-operational, concrete and formal operational stages). However, rigid <strong>maladaptive negative self-schemas</strong> ("I am incompetent", "Nobody can be trusted") formed after childhood criticism or bullying distort adult perception. Similarly, <strong>George Kelly (1955) Personal Construct Theory</strong> argued every person acts like a naive scientist testing bipolar mental constructs (such as <em>safe vs dangerous</em> or <em>kind vs judgemental</em>) to anticipate events.</p>
<h4>2. Aaron Beck's (1967) Negative Cognitive Triad and Cognitive Distortions</h4>
<p>In depression and low self-esteem, Beck identified three interlocking patterns of automatic negative thinking, the <strong>Negative Cognitive Triad</strong>:</p>
<ol>
<li><strong>Negative view of the Self:</strong> "I am worthless, unlovable and a burden to my family."</li>
<li><strong>Negative view of the World / Experiences:</strong> "Everyone at college secretly looks down on me; every obstacle is overwhelming."</li>
<li><strong>Negative view of the Future:</strong> "Things will never get better; there is no point trying."</li>
</ol>
<p>These triad beliefs are sustained by systematic logical errors (<strong>cognitive distortions</strong>): <strong>catastrophising</strong> (magnifying one failed mock test into "My entire life is ruined"), <strong>overgeneralisation</strong> (sweeping conclusions from one setback), <strong>selective abstraction</strong> (ignoring nine compliments on a placement report and fixating on one developmental tip) and <strong>dichotomous (all-or-nothing) thinking</strong>.</p>
<h4>3. Albert Ellis's (1962) ABC Model</h4>
<p>Ellis captured cognitive mediation in three letters: <strong>A = Activating Event</strong> (a friend walks past without waving in town) $\rightarrow$ <strong>B = Belief</strong> (rational belief: "She must be rushing without her glasses" vs irrational rigid "musturbatory" belief: "Everyone MUST approve of me constantly; she hates me!") $\rightarrow$ <strong>C = Consequence</strong> (emotional and behavioural outcome: calm vs acute misery and social withdrawal).</p>` +
    practice(
      'Apply BOTH Beck Negative Cognitive Triad and Ellis ABC model to explain why a 67-year-old retired teacher might develop reactive depression after losing partial sight from macular degeneration.',
      '<p><strong>Using Ellis ABC model:</strong> The <strong>Activating event (A)</strong> is losing central reading and driving vision. Rather than forming an adaptive belief ("I can learn audio magnification tools and stay engaged"), he holds an irrational, absolutist <strong>Belief (B)</strong> ("To have any value as an educated man, I must read print books and drive independently; without sight my life is over"), producing the emotional and behavioural <strong>Consequence (C)</strong> of hopelessness, tearfulness and refusing visitors. <strong>Using Beck Negative Cognitive Triad:</strong> His sight loss activates negative schemas across all three corners: <em>Self</em> ("I am now a helpless, useless invalid"), <em>World</em> ("Every street and room is an impossible obstacle course"), and <em>Future</em> ("My eyesight will only worsen until I am completely isolated in a care home"), reinforced by catastrophising minor household spills.</p>'
    )
  },

  {
    order: 5,
    title: 'Perspective 4: the Humanistic approach (Maslow and Carl Rogers)',
    content: String.raw`
<p>Known as psychology's "third force", the <strong>humanistic perspective</strong> pioneered in the 1950s by <strong>Abraham Maslow</strong> and <strong>Carl Rogers</strong> rejected both the dark unconscious determinism of Freud and the mechanistic animal-lab reductionism of behaviourism. Humanistic psychologists insist that human beings are conscious, holistic agents possessing <strong>free will</strong>, subjective personal meaning (<strong>phenomenology</strong>) and an innate drive to grow towards their highest potential.</p>
<h4>1. Abraham Maslow's (1943, 1970) Hierarchy of Needs</h4>
<p>Maslow arranged human motives as a five-tier pyramid where lower <strong>deficiency needs</strong> usually require reasonable satisfaction before higher growth needs flourish:</p>
<ol>
<li><strong>Physiological needs (base):</strong> oxygen, food, water, warmth, sleep, pain relief.</li>
<li><strong>Safety and security needs:</strong> physical safety from abuse/falls, secure housing, predictable routine, financial stability.</li>
<li><strong>Love and belongingness needs:</strong> affection, family kinship, peer friendship, feeling accepted on a ward or in school.</li>
<li><strong>Esteem needs:</strong> self-respect, competence, dignity, independence, recognition from others.</li>
<li><strong>Self-actualisation (apex):</strong> fulfilling one's unique creative, moral and personal potential.</li>
</ol>
<p>Notice how directly Maslow applies to health and social care: a homeless teenager sleeping rough or an older patient in severe post-operative pain (unmet tiers 1 and 2) cannot focus on career training or self-actualisation until warmth, pain control and safety are secured!</p>
<h4>2. Carl Rogers (1951, 1959): Self-Concept, Ideal Self and Conditions of Worth</h4>
<p>Rogers divided the self into the <strong>self-concept</strong> (how you genuinely perceive yourself right now) and the <strong>ideal self</strong> (the person you wish you were or feel you ought to be). When self-concept and ideal self overlap closely, a person enjoys <strong>congruence</strong> and high self-worth. When a wide gap yawns between them, the person experiences painful <strong>incongruence</strong>, anxiety and low self-esteem.</p>
<p>Where does incongruence come from? From <strong>conditions of worth</strong>: conditional approval imposed by parents, peers or partners ("I am only lovable if I get straight As / stay size 8 / never show anger"). Conversely, receiving <strong>unconditional positive regard (UPR)</strong>, warmth and acceptance regardless of mistakes allows authentic growth.</p>` +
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
    order: 6,
    title: 'Perspective 5: the Biological approach (genetics, neurotransmitters and stress physiology)',
    content: String.raw`
<p>Our fifth perspective reminds us that every thought, emotion and habit occurs inside living physical tissue. The <strong>biological (physiological) perspective</strong> explains human behaviour through four interlocking physical systems: <strong>genetic inheritance</strong>, <strong>brain structure</strong>, <strong>neurotransmitters</strong> and <strong>hormones</strong>.</p>
<h4>1. Genetic heritability and brain localisation</h4>
<p>Twin studies compare concordance rates between <strong>monozygotic (MZ, 100% shared DNA)</strong> twins and <strong>dizygotic (DZ, ~50% shared DNA)</strong> twins. Higher MZ than DZ concordance across schizophrenia (~48% MZ vs ~17% DZ, Gottesman 1991), bipolar disorder, Alzheimer's disease, autism and alcohol dependence confirms substantial genetic vulnerability, though concordance is never 100%, proving environmental triggers also operate (the <strong>diathesis-stress model</strong>). Similarly, brain damage or neurodegeneration alters behaviour directly: frontal-lobe injury (like Phineas Gage) impairs impulse control and personality; hippocampal atrophy in Alzheimer's disease destroys new episodic memory formation.</p>
<h4>2. Neurotransmitter imbalances at the synapse</h4>
<ul>
<li><strong>Serotonin (5-HT) &amp; Noradrenaline:</strong> the monoamine hypothesis links low synaptic serotonin and noradrenaline availability in limbic/prefrontal pathways to <strong>clinical depression, anxiety and OCD</strong>, as well as impulsive aggression (low serotonin impairing amygdala inhibition).</li>
<li><strong>Dopamine:</strong> hyperactive dopaminergic transmission (excess D2 receptor stimulation in mesolimbic pathways) is linked to positive symptoms of <strong>schizophrenia/psychosis</strong> (hallucinations, delusions) and reward surges in addiction, whereas loss of substantia nigra dopamine neurones causes <strong>Parkinson's disease</strong> tremor and rigidity.</li>
</ul>
<h4>3. Stress physiology: SAM acute fight-or-flight and Hans Selye's GAS</h4>
<p>When a service user faces acute threat, the hypothalamus activates the sympathetic branch of the autonomic nervous system and adrenal medulla (<strong>SAM pathway</strong>), releasing <strong>adrenaline and noradrenaline</strong> (dilating pupils/bronchioles, accelerating heart rate/BP, diverting blood from gut to muscles). Under <em>prolonged</em> stress (carer burnout, redundancy, bereavement), <strong>Hans Selye's (1936) General Adaptation Syndrome (GAS)</strong> traces three stages driven by the <strong>HPA axis</strong> (hypothalamus $\rightarrow$ pituitary ACTH $\rightarrow$ adrenal cortex <strong>cortisol</strong>): (1) <strong>Alarm reaction</strong> (initial shock + fight-or-flight); (2) <strong>Resistance</strong> (sustained cortisol keeps blood glucose up while suppressing inflammation, appearing to cope outwardly); and (3) <strong>Exhaustion</strong> (depleted physiological reserves and chronic high cortisol suppress T-cell immunity, raise hypertension/CHD risk, trigger peptic ulcers and precipitate clinical burnout/depression, confirmed by Kiecolt-Glaser's studies of stressed carers' slower wound healing!).</p>` +
    practice(
      '(a) Outline the three stages of Hans Selye General Adaptation Syndrome (GAS) in an unpaid carer looking after a partner for three years without respite. (b) State one major strength and one major limitation of the biological perspective.',
      '<p>(a) <strong>1. Alarm stage:</strong> Upon initial diagnosis/crisis, hypothalamic sympathetic activation releases adrenaline, causing acute heart racing, vigilance and shock. <strong>2. Resistance stage:</strong> Over months of relentless lifting and broken sleep, the HPA axis secretes sustained high cortisol to mobilise glucose and help the carer soldier on outwardly, though minor colds begin appearing. <strong>3. Exhaustion stage:</strong> After prolonged unremitting stress without respite, physiological adaptation reserves deplete; chronic cortisol suppresses immune lymphocyte activity and elevates blood pressure, leading to frequent infections, hypertension, physical collapse and depressive burnout. (b) <strong>Strength:</strong> Uses objective, replicable scientific methods (fMRI/PET scans, twin genotyping, hormone assays) and yields fast-acting medical treatments like SSRIs. <strong>Limitation:</strong> Biologically reductionist and deterministic, risking treating social distress (like debt or bereavement) purely with pills while ignoring cognitive meaning and social causes.</p>'
    )
  },

  {
    order: 7,
    title: 'Clinical and care interventions 1: Behaviourist and Cognitive therapies',
    content: String.raw`
<p>In CCEA Unit A2 6, half of many major questions asks how a perspective <em>explains</em> a behaviour, and the other half asks you to <em>describe and evaluate a therapy/strategy</em> derived from that perspective. Study the four-panel interventions comparison below.</p>` +
    figure(
      'hsc-a26-therapies-mechanisms.png',
      'Four-panel comparison of clinical interventions derived from psychological perspectives: Behaviourist systematic desensitisation and token economy; Cognitive Beck CBT and Ellis REBT; Humanistic Rogers person-centred counselling and Q-sort; and Biological/Psychodynamic SSRIs, ECT and psychoanalysis, above a warning on avoiding the Level 2 ceiling.',
      'Therapeutic interventions derived from psychological perspectives in CCEA Unit A2 6. Notice how every mechanism maps directly onto its parent theory and carries two-sided evaluation. Diagram drawn for this course.'
    ) + `
<h4>1. Behaviourist interventions in step-by-step clinical detail</h4>
<ul>
<li><strong>Systematic Desensitisation (Joseph Wolpe, 1958) for phobias/needle anxiety:</strong> counter-conditions the conditioned fear response across <strong>three exact steps</strong>: (1) teach the client <strong>progressive muscular relaxation</strong> and slow diaphragmatic breathing; (2) collaboratively build a graded 10-rung <strong>anxiety hierarchy</strong> from least scary (looking at a cartoon syringe) to most scary (receiving a blood test); (3) work gradually up the hierarchy (<em>in vitro</em> imagined or <em>in vivo</em> real) practising relaxation at each rung until calm before advancing. Because physiological relaxation and panic cannot coexist simultaneously (<strong>reciprocal inhibition</strong>), the syringe (CS) becomes paired with calm! (Contrast with <strong>flooding</strong>: immediate prolonged exposure to the top rung until adrenaline naturally exhausts, faster yet highly traumatic with high drop-out and unsuitable for frail patients).</li>
<li><strong>Token Economy (Skinnerian operant conditioning) &amp; Behaviour Modification:</strong> used in children's classrooms, inpatient psychiatric/learning-disability units and eating-disorder wards. Target desirable behaviours (getting dressed, eating meals, calm sharing) are defined clearly and rewarded immediately with <strong>secondary reinforcers</strong> (tokens, star stickers, points) later exchanged for chosen <strong>primary reinforcers</strong> (cinema trip, extra art time, privileges). <em>Evaluation:</em> transparent and effective inside structured settings, yet behaviours often fade once tokens stop outside hospital (poor generalisation) and withholding privileges from vulnerable patients raises ethical/paternalism concerns.</li>
<li><strong>Social Learning &amp; Social Perspective interventions (Modelling Therapy, Social Skills Training &amp; Family Therapy):</strong> CCEA also tests social interventions directly. <strong>Modelling therapy</strong> (Bandura) reduces phobias or builds healthy habits by watching a calm live or filmed peer model succeed and be rewarded; <strong>Social Skills Training (SST)</strong> uses instruction, role-play, video feedback and homework to build eye contact, assertiveness and conversation in social anxiety, autism or schizophrenia; and <strong>Family Therapy</strong> treats maladaptive communication, high expressed emotion or enmeshment across the whole family system (vital in adolescent anorexia or relapse prevention).</li>
</ul>
<h4>2. Cognitive Behavioural Therapy (CBT, Beck) &amp; REBT (Ellis)</h4>
<p>Across 6 to 20 structured, collaborative sessions, <strong>CBT</strong> combines <strong>cognitive restructuring</strong> (keeping a daily thought diary, using gentle Socratic questioning to test actual evidence for and against catastrophising beliefs) with <strong>behavioural activation/experiments</strong> (scheduling pleasant mastery tasks or testing whether speaking in a shop actually causes ridicule). In <strong>REBT</strong>, Ellis adds <strong>D (Disputing</strong> irrational "musts" empirically and logically) and <strong>E (Effective</strong> rational new beliefs). <em>Evaluation:</em> gold-standard NICE first-line therapy for anxiety, depression, OCD and bulimia with durable relapse protection and zero drug side effects; however, requires cognitive insight, literacy/homework motivation, and faces HSC psychological therapy waiting lists.</p>` +
    checkpoint(
      'In Wolpe Systematic Desensitisation for a child needle phobia, what psychological principle explains why pairing deep muscular relaxation with each step of the anxiety hierarchy extinguishes panic?',
      [
        { label: 'Reciprocal inhibition (it is physiologically impossible for the autonomic nervous system to be deeply relaxed and intensely fearful at the exact same moment)', correct: true, feedback: 'Exactly right! Sympathetic panic and parasympathetic deep muscle relaxation inhibit one another reciprocally, counter-conditioning the needle stimulus to calm.' },
        { label: 'Free association of childhood dreams', correct: false, feedback: 'Not quite. Free association and dream analysis belong to Freudian psychoanalysis.' },
        { label: 'Blocking presynaptic serotonin reuptake transporters', correct: false, feedback: 'Not quite. That is the biological mechanism of SSRI antidepressants.' },
        { label: 'Operant positive punishment', correct: false, feedback: 'Not quite. Systematic desensitisation is gentle classical counter-conditioning, never punishment.' }
      ]
    )
  },

  {
    order: 8,
    title: 'Clinical and care interventions 2: Humanistic, Biological and Psychodynamic treatments',
    content: String.raw`
<p>Let us complete your therapeutic toolkit across the remaining three perspectives so you can compare any two interventions head-to-head in an 18-mark essay.</p>
<h4>3. Humanistic: Rogers' Person-Centred (Client-Centred) Counselling &amp; Q-Sort</h4>
<p>Carl Rogers deliberately called the individual a <em>client</em> rather than a passive "patient". Person-centred counselling is <strong>non-directive</strong>: the counsellor never diagnoses, lectures or tells the client what to do, trusting the client's innate self-actualising tendency to find their own path once given a growth-promoting therapeutic climate built on <strong>three core conditions</strong>:</p>
<ol>
<li><strong>Empathy (empathic understanding):</strong> stepping sensitively into the client's subjective frame of reference via active listening and reflective paraphrasing.</li>
<li><strong>Congruence (genuineness/authenticity):</strong> being warm, transparent and real rather than hiding behind an aloof professional mask.</li>
<li><strong>Unconditional Positive Regard (UPR):</strong> accepting and prizing the client completely without judgement, dissolving childhood conditions of worth so self-concept and ideal self move into congruence.</li>
</ol>
<p>How did Rogers measure therapeutic progress objectively? Using the <strong>Q-sort technique</strong> (Stephenson, 1953): at session 1, the client sorts 100 descriptive statement cards ("I feel confident", "I feel anxious") from "most like me" to "least like me" twice: once for <strong>Self-Concept</strong> and once for <strong>Ideal Self</strong>, yielding a low correlation. Repeating the Q-sort across therapy demonstrates rising statistical correlation (congruence)! <em>Evaluation:</em> empowering, ethical and foundational to bereavement, Cruse and youth counselling; however, too unstructured for severe psychotic delusions, acute suicidal risk or clients wanting practical symptom tools.</p>
<h4>4. Biological treatments: Psychopharmacology, ECT &amp; Stress Biofeedback</h4>
<ul>
<li><strong>Antidepressants (SSRIs, Tricyclics &amp; MAOIs):</strong> first-line <strong>SSRIs</strong> (fluoxetine, sertraline) selectively block presynaptic serotonin reuptake transporters, boosting synaptic serotonin; older <strong>tricyclics</strong> (amitriptyline, blocking serotonin and noradrenaline reuptake, higher cardiotoxic overdose/drowsiness risk) and <strong>MAOIs</strong> (inhibiting monoamine oxidase enzyme, requiring strict tyramine-free diet to avoid hypertensive crisis) are reserved when SSRIs fail. Accessible via any GP and vital for lifting severe depression enough to engage in CBT, though limited by a 2-to-4-week lag, side effects and relapse if underlying social stressors remain.</li>
<li><strong>Minor tranquillisers / anxiolytics (benzodiazepines like diazepam) &amp; beta-blockers (propranolol):</strong> benzodiazepines enhance inhibitory GABA to calm acute anxiety fast, but carry severe tolerance/dependence risk so prescriptions are capped at 2 to 4 weeks; beta-blockers block peripheral adrenaline receptors to slow sympathetic heart racing and tremor without sedation.</li>
<li><strong>Antipsychotics, ECT, Biofeedback, Relaxation &amp; Meditation:</strong> antipsychotics block dopamine receptors in psychosis; <strong>Electroconvulsive Therapy (ECT)</strong> induces a brief controlled seizure under general anaesthetic + muscle relaxant as a last resort for life-threatening treatment-resistant depression (risking memory loss); while physiological stress management uses <strong>biofeedback</strong> (heart-rate/EMG sensors), <strong>progressive relaxation</strong> and <strong>meditation</strong> to activate parasympathetic calm.</li>
</ul>
<h4>5. Psychodynamic Psychoanalysis</h4>
<p>Uses <strong>free association</strong> (speaking uncensored thoughts), <strong>dream analysis</strong> (decoding manifest into latent unconscious meaning) and <strong>transference</strong> (projecting childhood parent feelings onto the analyst) to bring repressed trauma into conscious ego insight. <em>Evaluation:</em> explores deep childhood roots, yet takes years, costs thousands privately, is rarely funded on the HSC except brief psychodynamic therapy, and risks planting false memories or distressing vulnerable psychotic patients.</p>` +
    practice(
      '(a) Name Rogers three core therapeutic conditions and explain how the Q-sort measures client progress. (b) Evaluate two advantages and two disadvantages of prescribing SSRI antidepressants compared with Person-Centred Counselling for moderate depression.',
      '<p>(a) Rogers three core conditions are <strong>empathy</strong>, <strong>congruence (genuineness)</strong> and <strong>unconditional positive regard (UPR)</strong>. In the <strong>Q-sort</strong>, the client arranges 100 self-descriptive cards along a continuum from "most like me" to "least like me" first for their current self-concept and second for their ideal self; an increasing correlation coefficient between the two sorts across sessions provides objective quantitative proof of growing congruence. (b) <strong>Advantages of SSRIs:</strong> immediately prescribable by an NI GP without months on a counselling waiting list, and require minimal verbal/emotional effort when severe lethargy makes talking overwhelming. <strong>Disadvantages of SSRIs:</strong> cause physical side effects (gastrointestinal upset, sleep disturbance, withdrawal) and leave underlying grief, conditions of worth or relationship problems unresolved, leading to higher relapse upon stopping than talking therapies.</p>'
    )
  }
];