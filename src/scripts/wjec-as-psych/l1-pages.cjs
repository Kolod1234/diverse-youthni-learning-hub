/*
 * WJEC AS Psychology — Unit 1: Psychology: Past to Present
 * Lesson 1: The Biological Approach: Assumptions, Therapies and Raine et al. (1997)
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to WJEC AS Unit 1: What the Biological Approach Claims',
    content: String.raw`<p>Imagine an Ironworker in nineteenth-century Vermont named Phineas Gage. One afternoon in 1848, an accidental gunpowder blast drove a metre-long iron tamping rod straight up through his left cheekbone and out through the top of his skull, destroying much of his left frontal lobe. Miraculously, Gage stood up, spoke coherently and walked to an oxcart. Yet within weeks his friends barely recognised him: the calm, conscientious foreman had become impulsive, profane and unable to stick to any plan. Ask yourself before reading on: if a physical injury to a few cubic centimetres of brain tissue can transform someone's moral restraint and personality overnight, what does that imply about the relationship between the physical body and the human mind?</p>
<p>The <strong>biological approach</strong> answers boldly that every thought, emotion, memory and action has a physical basis in human physiology. Unlike psychologists who focus purely on childhood memories or social norms, biological psychologists treat the mind as what the physical brain does. In <strong>WJEC AS Unit 1 (Psychology: Past to Present)</strong>, the paper lasts 1 hour 30 minutes, carries 80 marks (50% of AS, 20% of the full A-Level), and assesses five psychological approaches: Biological, Psychodynamic, Behaviourist, Cognitive and Positive.</p>
<p>For each approach, WJEC expects you to master five connected elements:</p>
<ul>
<li><strong>Core assumptions:</strong> for the biological approach, these include <em>evolutionary influences</em>, <em>localisation of brain function</em> and <em>neurotransmitters</em>.</li>
<li><strong>Relationship formation:</strong> applying at least one biological assumption to explain how a romantic relationship forms.</li>
<li><strong>Therapy:</strong> understanding and evaluating how the approach treats distress through <em>drug therapy</em> or <em>psychosurgery</em> (we teach both so you are prepared for every question style).</li>
<li><strong>Classic evidence:</strong> knowing and evaluating <strong>Raine, Buchsbaum and LaCasse (1997)</strong> on brain abnormalities in murderers pleaded Not Guilty by Reason of Insanity (NGRI).</li>
<li><strong>Approach evaluation:</strong> weighing scientific strengths, determinism, reductionism and comparisons with the other four approaches.</li>
</ul>` +
    figure(
      'as-psych-l1-p1-overview.png',
      '2D textbook diagram of the Biological Approach in Psychology showing Phineas Gage (1848) frontal lobe injury leading to disinhibition on the left, and the three core biological pillars (Evolution and Genetics, Brain Localisation, and Neurotransmitters) on the right.',
      'From Phineas Gage (1848) to modern neuroscience: physical brain mechanisms underpin the three core WJEC biological assumptions.'
    ) + checkpoint(
      'In WJEC AS Unit 1, what is the central claim shared by all explanations within the biological approach?',
      [
        { label: 'All human behaviour is learned exclusively through environmental rewards and punishments after birth', correct: false, feedback: 'Not quite. Learning from environmental consequences is the central claim of the behaviourist approach rather than the biological approach.' },
        { label: 'Every thought, feeling and behaviour has a physical origin in genetics, neurochemistry, brain structure or evolution', correct: true, feedback: 'Spot on. The biological approach explains psychological processes through physical physiological mechanisms including genes, brain localisation, neurotransmitters and evolutionary selection.' },
        { label: 'Psychological distress stems solely from repressed childhood wishes in the unconscious mind', correct: false, feedback: 'Not quite. Repressed unconscious childhood wishes belong to Freud and the psychodynamic approach.' },
        { label: 'Psychology should ignore brain physiology and study only conscious free will', correct: false, feedback: 'Not quite. Biological psychology actively investigates brain physiology and tends toward biological determinism rather than pure free will.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Assumption 1: Evolutionary Influences on Human Behaviour',
    content: String.raw`<p>Why do human infants across every continent fear snakes, heights and strangers far more readily than they fear cars or electrical sockets, even though cars injure far more people in modern Northern Ireland and Wales? Charles Darwin (1859) theory of <strong>natural selection</strong> gives biological psychologists a powerful answer.</p>
<p>Within any ancestral population, random genetic mutations create variation in physical and behavioural traits. Individuals who inherit traits better suited to surviving predators, finding calories or resisting disease in their <strong>Environment of Evolutionary Adaptedness (EEA)</strong> are more likely to survive to reproductive age and pass those alleles to their offspring. Over thousands of generations, adaptive behavioural tendencies become widespread across the species.</p>
` + figure(
      'as-psych-l1-p2-evolution.png',
      '2D textbook flowchart of Evolutionary Influences on Behaviour showing 1. Genetic Variation -> 2. Ancestral EEA -> 3. Survival Advantage -> 4. Inherited Trait, above summary bars for Natural Selection and Sexual Selection.',
      'How evolutionary selection operates across generations: inherited alleles conferring survival or mating advantages in the EEA become widespread.'
    ) + String.raw`<h4>Natural selection and sexual selection</h4>
<p>Darwin (1871) added a second evolutionary mechanism: <strong>sexual selection</strong>. Even if a trait does not directly help an individual outrun a predator, it will still spread if it makes that individual more attractive to mates (<em>intersexual selection</em>) or helps them outcompete rivals of the same sex (<em>intrasexual competition</em>). Evolutionary psychologists such as Leda Cosmides and John Tooby (1997) argue that our modern skulls house a Stone Age brain: rapid technological change over the last ten thousand years has far outpaced slow genetic evolution, meaning we still carry adaptive modules shaped on the Pleistocene savannah, such as the acute <strong>fight-or-flight stress response</strong> and biological preparedness to fear ancestral hazards (Seligman, 1971).</p>` +
    callout('misconception', 'Watch out for Lamarckian phrasing:', 'Never write in an exam that ancestors "adapted their genes during their lifetime so their children would survive". Evolution acts on random inherited genetic variation: individuals who already carried advantageous alleles survived and reproduced at higher rates.') +
    practice(
      '(a) Define what evolutionary psychologists mean by the Environment of Evolutionary Adaptedness (EEA). (b) Explain how biological preparedness illustrates evolutionary influences on human fear.',
      '<p>(a) The EEA refers to the ancestral physical and social environment (primarily Pleistocene hunter-gatherer conditions) in which early humans faced recurring survival and reproductive pressures that shaped modern human psychological adaptations through natural selection. (b) Biological preparedness (Seligman, 1971) proposes that ancestors who possessed a genetic predisposition to rapidly acquire fear of genuine evolutionary threats such as venomous snakes, spiders, heights or darkness were more likely to survive and pass on those genes than individuals without that rapid fear-learning mechanism.</p>'
    )
  },

  {
    order: 3,
    title: 'Assumption 2: Localisation of Brain Function',
    content: String.raw`<p>Until the mid-nineteenth century, many scholars treated the cerebral cortex as an undifferentiated mass, or else followed Franz Gall pseudoscientific <em>phrenology</em> by feeling bumps on the outside of the skull. Modern neuroscience replaced guesswork with <strong>localisation of brain function</strong>: the principle that distinct regions of the brain are specialised for particular sensory, motor, cognitive and emotional functions.</p>` +
    figure(
      'as-psych-l1-brain.png',
      'Labelled 2D lateral brain diagram showing the Frontal Lobe (impulse control and planning), Parietal Lobe (touch and spatial awareness), Occipital Lobe (visual processing), Temporal Lobe (hearing and memory), and Cerebellum (balance and coordination).',
      'Localisation of function across the four lobes of the cerebral cortex and the cerebellum. Damage to a specialised area produces predictable deficits rather than uniform global loss.'
    ) +
    String.raw`<h4>Cortical lobes and subcortical limbic structures</h4>
<p>The outer folded layer of the brain, the <strong>cerebral cortex</strong>, is divided into left and right hemispheres linked by a thick bundle of nerve fibres called the <strong>corpus callosum</strong>, and each hemisphere contains four lobes:</p>
<ul>
<li><strong>Frontal lobe (including the prefrontal cortex):</strong> located at the front; governs executive planning, rational decision-making, moral judgement, impulse inhibition and voluntary movement (motor cortex). In the left frontal lobe sits <strong>Broca's area</strong> (Broca, 1861), where damage causes slow, effortful speech production (Broca's aphasia).</li>
<li><strong>Parietal lobe:</strong> sits behind the frontal lobe; contains the <em>somatosensory cortex</em> processing touch, temperature, pain and spatial navigation.</li>
<li><strong>Occipital lobe:</strong> sits at the back of the cortex; contains the primary visual cortex decoding colour, shape and motion.</li>
<li><strong>Temporal lobe:</strong> sits above the ears; houses the auditory cortex and, in the left hemisphere, <strong>Wernicke's area</strong> (Wernicke, 1874) for language comprehension.</li>
</ul>
<p>Beneath the cortex lies the subcortical <strong>limbic system</strong>, which is vital when we meet Raine et al. (1997) shortly: the <strong>amygdala</strong> assesses threat and drives fear and reactive aggression, the <strong>hippocampus</strong> consolidates new episodic memories and contextual fear learning, and the <strong>thalamus</strong> acts as a sensory relay hub routing incoming signals to the cortex.</p>` + checkpoint(
      'A stroke patient can understand spoken questions clearly, yet struggles to produce fluent speech due to localised damage in the left frontal lobe. Which area is most likely affected?',
      [
        { label: 'Primary visual cortex in the occipital lobe', correct: false, feedback: 'Not quite. Damage to the occipital visual cortex impairs sight rather than speech production.' },
        { label: 'Broca\'s area in the left frontal lobe', correct: true, feedback: 'Exactly right. Paul Broca (1861) showed that lesions in this specific region of the left inferior frontal lobe impair speech production while leaving comprehension largely intact.' },
        { label: 'Wernicke\'s area in the left temporal lobe', correct: false, feedback: 'Close, because Wernicke\'s area is also involved in language, but damage there produces fluent, meaningless speech and impaired comprehension rather than slow speech production.' },
        { label: 'The cerebellum at the base of the brain', correct: false, feedback: 'Not quite. The cerebellum coordinates balance, posture and fine motor timing rather than grammatical speech production.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Assumption 3: Neurotransmitters and Synaptic Transmission',
    content: String.raw`<p>Brain regions do not work in isolation; roughly 86 billion <strong>neurones</strong> communicate across microscopic gaps called <strong>synapses</strong> using chemical messengers known as <strong>neurotransmitters</strong>. Pause and trace the sequence step by step using the anatomical diagram below.</p>` +
    figure(
      'openstax-chemical-synapse.png',
      'Peer-reviewed OpenStax 2D diagram of a chemical synapse showing the presynaptic axon terminal, synaptic vesicles, voltage-gated calcium channels, neurotransmitter release into the synaptic cleft, binding to postsynaptic receptors, and reuptake transporters.',
      'Chemical synaptic transmission (OpenStax Anatomy and Physiology, CC BY 4.0). Electrical action potentials are converted into precise chemical signals across the synaptic cleft.'
    ) +
    String.raw`<h4>Step-by-step synaptic transmission</h4>
<ol>
<li>An electrical nerve impulse (<strong>action potential</strong>) travels down the axon of the <strong>presynaptic neurone</strong> until it reaches the axon terminal.</li>
<li>Depolarisation opens calcium ion ($\text{Ca}^{2+}$) channels, causing membrane-bound sacs called <strong>synaptic vesicles</strong> to fuse with the presynaptic membrane and release neurotransmitter molecules into the <strong>synaptic cleft</strong> (exocytosis).</li>
<li>Neurotransmitters diffuse across the cleft and bind like a molecular key to complementary <strong>receptors</strong> on the <strong>postsynaptic dendrite</strong>.</li>
<li><strong>Excitatory</strong> neurotransmitters (such as glutamate or dopamine in reward circuits) depolarise the postsynaptic neurone, making it <em>more</em> likely to fire; <strong>inhibitory</strong> neurotransmitters (such as <strong>serotonin</strong> and <strong>GABA</strong>) hyperpolarise the neurone, making it <em>less</em> likely to fire.</li>
<li>Remaining neurotransmitter in the cleft is rapidly cleared either by enzymatic breakdown or by <strong>reuptake transporters</strong> on the presynaptic membrane that pump it back into the presynaptic neurone for recycling.</li>
</ol>
<p>Biological psychologists link abnormal neurotransmitter activity directly to psychological states: low synaptic <strong>serotonin (5-HT)</strong> is associated with low mood, OCD and impulsive aggression (Crockett et al., 2008), whereas elevated subcortical <strong>dopamine</strong> activity is associated with euphoria, reward craving and positive symptoms of schizophrenia such as hallucinations.</p>` +
    practice(
      'Distinguish between an excitatory and an inhibitory neurotransmitter, and explain how low serotonin activity could contribute to impulsive behaviour.',
      '<p>An excitatory neurotransmitter depolarises the postsynaptic membrane, increasing the likelihood that the postsynaptic neurone will fire an action potential, whereas an inhibitory neurotransmitter hyperpolarises the postsynaptic membrane, reducing the likelihood that it will fire. Serotonin acts primarily as an inhibitory, regulatory neurotransmitter in prefrontal-limbic pathways; when synaptic serotonin levels are abnormally low, the prefrontal cortex exerts weaker inhibitory control over emotional impulses generated in the amygdala, increasing the likelihood of sudden impulsive or aggressive reactions.</p>'
    )
  },

  {
    order: 5,
    title: 'Applying Biological Assumptions to the Formation of a Relationship',
    content: String.raw`<p>WJEC Unit 1 regularly tests whether you can apply an assumption from an approach to explain <strong>the formation of a romantic relationship</strong>. Students lose marks when they write vague generalities ("genes make people fancy each other"). Instead, anchor your answer in named evolutionary mechanisms and specific neurochemicals.</p>
<h4>1. Evolutionary assumption: Parental Investment Theory and mate preferences</h4>
<p>Robert Trivers (1972) <strong>Parental Investment Theory</strong> points to a fundamental biological asymmetry (<em>anisogamy</em>) in human reproduction. Male gametes (sperm) are tiny, plentiful and biologically cheap to replenish, whereas a female invests nine months of internal gestation, childbirth risk and lactation in every single child. Because the minimum obligatory biological cost of choosing an unreliable partner is far higher for ancestral females, sexual selection favoured sex-specific mate-choice strategies:</p>
<ul>
<li><strong>Females</strong> evolved preferences for partners displaying ambition, status, resource acquisition and willingness to invest in offspring, because those resources directly raised infant survival in the EEA.</li>
<li><strong>Males</strong> evolved preferences for cues of youth and fertility (such as clear skin, lustrous hair and a waist-to-hip ratio near $0.7$, Singh, 1993) to maximise reproductive probability.</li>
</ul>
<p>David Buss (1989) surveyed <strong>10,047 participants across 37 cultures</strong> and confirmed that in 36 of 37 cultures women placed significantly higher value on a prospective partner financial prospects, while in all 37 cultures men rated physical attractiveness and youth higher.</p>
` + figure(
      'as-psych-l1-p5-relationships.png',
      '2D textbook diagram of the Biology of Romantic Attraction comparing 1. Evolutionary Mate Choice (Female Investment -> Resource Cues; Male Gametes -> Fertility Cues) and 2. Neurochemistry of Love (Dopamine VTA Reward, Low Serotonin Preoccupation, Oxytocin Pair-Bonding).',
      'Combining evolutionary mate-choice asymmetries (Trivers, 1972; Buss, 1989) with synaptic reward and attachment chemistry (Fisher et al., 2005).'
    ) + String.raw`<h4>2. Neurotransmitter assumption: Dopamine, norepinephrine and oxytocin</h4>
<p>Helen Fisher and colleagues (2005) placed newly infatuated couples into functional MRI scanners while viewing photographs of their beloved. Viewing the romantic partner strongly activated the <strong>ventral tegmental area (VTA)</strong> and caudate nucleus, flooding reward circuits with <strong>dopamine</strong> (producing intense focus, exhilaration and craving for the partner company) alongside elevated <strong>norepinephrine</strong> (racing heart and sleepless energy) and temporarily reduced <strong>serotonin</strong> (explaining intrusive, obsessive thoughts about the new partner, similar to OCD, Marazziti et al., 1999). During physical affection and intimacy, the hypothalamus releases the neuropeptides <strong>oxytocin</strong> and <strong>vasopressin</strong> (Young and Wang, 2004), cementing initial infatuation into calm, enduring pair-bonding.</p>` + checkpoint(
      'How does Fisher et al. (2005) neurochemical account explain the exhilarating, obsessive focus experienced during the early formation of a romantic relationship?',
      [
        { label: 'High dopamine activity in the VTA reward pathway paired with reduced serotonin levels', correct: true, feedback: 'Correct. Fisher et al. (2005) showed strong VTA dopaminergic reward activation when viewing a beloved partner, while Marazziti et al. (1999) linked lowered serotonin to preoccupation and intrusive thoughts about the partner.' },
        { label: 'Complete shutdown of the frontal, parietal and occipital lobes', correct: false, feedback: 'Not quite. Romantic attraction involves targeted activation of subcortical reward circuits rather than cortical shutdown.' },
        { label: 'Operant conditioning via star charts and token economies', correct: false, feedback: 'Not quite. Token economies and operant conditioning belong to the behaviourist approach.' },
        { label: 'Unconscious Oedipal projection from the phallic stage', correct: false, feedback: 'Not quite. Oedipal dynamics belong to the psychodynamic explanation of relationship formation.' }
      ]
    )
  },

  {
    order: 6,
    title: 'Biological Therapy 1: Drug Therapy (Chemotherapy)',
    content: String.raw`<p>If psychological distress arises from disordered neurochemistry, then restoring chemical balance at the synapse should relieve symptoms. <strong>Drug therapy</strong> (psychopharmacology) uses psychoactive medications that cross the blood-brain barrier to alter neurotransmitter synthesis, release, receptor binding or reuptake. Learn two clear classes so you can illustrate how the main components of drug therapy operate.</p>
` + figure(
      'as-psych-l1-p6-drug-therapy.png',
      '2D textbook diagram of Drug Therapy showing SSRI Action at the Synapse on the left (Presynaptic Serotonin Release -> SSRI Blocks Reuptake -> Prolonged Receptor Signalling) and three Psychoactive Drug Classes on the right (SSRIs: Boost Serotonin, Antipsychotics: Block D2, Benzodiazepines: Boost GABA).',
      'Synaptic action of SSRIs alongside the three major psychoactive medication classes used in biological therapy.'
    ) + String.raw`<h4>1. Selective Serotonin Reuptake Inhibitors (SSRIs) for Depression and OCD</h4>
<p>Medications such as <strong>fluoxetine (Prozac)</strong>, sertraline and citalopram treat clinical depression and obsessive-compulsive disorder by targeting low synaptic serotonin. Normally, once serotonin is released into the synaptic cleft and stimulates postsynaptic receptors, presynaptic <strong>reuptake transporter proteins</strong> rapidly vacuum it back into the presynaptic terminal. An SSRI selectively binds to and blocks those reuptake transporters. Quick check: what happens to serotonin concentration in the synaptic cleft once reuptake is blocked?</p>
<p>Serotonin remains in the cleft for longer and in higher concentration, repeatedly stimulating postsynaptic receptors and gradually triggering adaptive neuroplastic changes that lift mood and dampen obsessional anxiety over two to four weeks.</p>
<h4>2. Antipsychotics and Benzodiazepines</h4>
<ul>
<li><strong>Typical and atypical antipsychotics (for schizophrenia):</strong> Drugs such as chlorpromazine (typical) and clozapine or risperidone (atypical) act as <strong>dopamine D2 receptor antagonists</strong>. They occupy postsynaptic dopamine receptors without activating them, blocking excess subcortical dopamine signalling and reducing hallucinations and delusions.</li>
<li><strong>Benzodiazepines (for acute anxiety):</strong> Drugs such as diazepam (Valium) and lorazepam bind to allosteric sites on <strong>GABA receptors</strong>, boosting the natural inhibitory effect of GABA by letting more chloride ions ($\text{Cl}^{-}$) enter the neurone. Neuronal firing slows down, easing panic and muscle tension within thirty minutes.</li>
</ul>` +
    callout('key', 'Exam technique tip:', 'In a "Describe how the biological approach can be used in therapy" question, naming "pills" earns minimal credit. Always link the drug class (e.g. SSRI) to its exact synaptic mechanism (blocking presynaptic reuptake transporters to prolong serotonin signalling at postsynaptic receptors).')
  },

  {
    order: 7,
    title: 'Evaluating Drug Therapy: Effectiveness and Ethical Considerations',
    content: String.raw`<p>WJEC specifies that every therapy must be evaluated on two explicit dimensions: <strong>effectiveness</strong> and <strong>ethical considerations</strong>. Structuring your evaluation around those headings guarantees focused AO3 credit.</p>
` + figure(
      'as-psych-l1-p7-drug-eval.png',
      '2D textbook comparison diagram Evaluating Biological Drug Therapy: Clinical Strengths (Strong Placebo RCT Evidence, Fast and Low Cognitive Effort, Cost-Effective NHS Access) versus Limitations and Ethics (Treats Symptoms Not Cause, Relapse and Placebo Debate, Side Effects and Consent).',
      'Weighing strong double-blind clinical trial evidence against relapse risk, placebo debates and ethical consent safeguards.'
    ) + String.raw`<h4>1. Evaluating Effectiveness</h4>
<ul>
<li><strong>Strong randomised controlled trial (RCT) support:</strong> Soomro et al. (2008) reviewed 17 double-blind placebo-controlled trials involving 3,097 OCD patients and found SSRIs were significantly more effective than sugar-pill placebos at reducing symptom severity on the Yale-Brown Obsessive Compulsive Scale. Similarly, Cipriani et al. (2018) network meta-analysis of 522 trials (over 116,000 patients) confirmed all 21 licensed antidepressants outperformed placebo in acute major depression.</li>
<li><strong>Accessibility and low cognitive effort:</strong> Unlike Cognitive Behavioural Therapy, which requires high verbal motivation, homework and waiting lists, swallowing a daily tablet is practical for severely depressed or acutely psychotic patients who are initially too distressed to engage in talking therapy, and it is inexpensive for the NHS.</li>
<li><strong>Symptom management versus cure (the "chemical plaster" critique):</strong> Drugs correct downstream neurochemistry without resolving underlying trauma, bereavement or debt. Relapse rates are high once medication stops (Koran et al., 2007), whereas CBT equips clients with lifelong coping strategies. Furthermore, Irving Kirsch et al. (2008) argued from FDA trial data (including unpublished negative trials) that in mild-to-moderate depression, much of the apparent benefit of SSRIs reflects an amplified <strong>placebo effect</strong> rather than a specific chemical action.</li>
</ul>
<h4>2. Ethical Considerations</h4>
<ul>
<li><strong>Side effects and informed consent:</strong> SSRIs can cause nausea, insomnia, sexual dysfunction and, in a small minority of adolescents, transient increases in suicidal ideation during the first fortnight of treatment (leading NICE to restrict adult SSRIs in under-18s). Typical antipsychotics risk <em>tardive dyskinesia</em> (irreversible involuntary facial grimacing), and benzodiazepines cause rapid physical dependence and tolerance if prescribed beyond four weeks (Ashton, 2005).</li>
<li><strong>Diminished autonomy and social control:</strong> Critics such as Joanna Moncrieff (2008) warn that sedating distressed prisoners or psychiatric inpatients can operate as chemical restraint, prioritising institutional quiet over genuine patient welfare, while severely unwell patients may lack full capacity to give valid informed consent.</li>
</ul>` + checkpoint(
      'Why do psychologists describe drug therapy as treating the symptoms rather than the root cause of many mental health conditions?',
      [
        { label: 'Because psychoactive drugs never cross the blood-brain barrier', correct: false, feedback: 'Not quite. Psychoactive drugs such as SSRIs and antipsychotics are specifically formulated to cross the blood-brain barrier and act at central synapses.' },
        { label: 'Because altering synaptic chemistry relieves symptoms while taken, but relapse often occurs if underlying life stressors or thinking patterns remain unchanged', correct: true, feedback: 'Exactly right. Medication modifies neurotransmitter signalling while the drug is active, yet if the person stops taking it without resolving underlying cognitive or social triggers, symptoms frequently return.' },
        { label: 'Because double-blind trials show SSRIs perform worse than no treatment at all in every study', correct: false, feedback: 'Not quite. Large meta-analyses such as Soomro et al. (2008) and Cipriani et al. (2018) show SSRIs significantly outperform placebo in moderate-to-severe OCD and depression.' },
        { label: 'Because drug therapy requires years of weekly dream interpretation first', correct: false, feedback: 'Not quite. Dream interpretation belongs to psychodynamic therapy, not biological chemotherapy.' }
      ]
    )
  },

  {
    order: 8,
    title: 'Biological Therapy 2: Psychosurgery and Modern Neurosurgery',
    content: String.raw`<p>Your second biological therapy option on the WJEC specification is <strong>psychosurgery</strong> (today termed <em>neurosurgery for mental disorder</em>, NMD): the deliberate destruction or targeted electrical modulation of specific brain tissue to relieve severe, treatment-resistant psychiatric illness. Directly grounded in the assumption of <strong>localisation of brain function</strong>, psychosurgery reasons that if dysfunctional neural circuits between the frontal cortex and limbic system generate crippling obsessions or depression, interrupting that specific pathway should halt the symptoms.</p>
` + figure(
      'as-psych-l1-p8-psychosurgery.png',
      '2D textbook diagram comparing 1930s Prefrontal Lobotomy (Crude Unmeasured Severing, Severe Apathy and Harm) with Modern Neurosurgery (3D MRI Stereotactic Frame, Targeted Cingulotomy, Reversible Deep Brain Stimulation).',
      'Contrast historical unguided lobotomies with millimetre-precise MRI-guided stereotactic neurosurgery and reversible Deep Brain Stimulation.'
    ) + String.raw`<h4>Historical prefrontal lobotomy versus modern stereotactic procedures</h4>
<p>In 1935, Portuguese neurologist <strong>Egas Moniz</strong> introduced the prefrontal leucotomy, later popularised in the USA by <strong>Walter Freeman</strong> as the crude <em>transorbital ("ice-pick") lobotomy</em>: an instrument tapped behind the upper eyelid severed white-matter tracts indiscriminately in ten minutes. Tens of thousands of patients were left apathetic, emotionally blunted, epileptic or dead.</p>
<p>Modern neurosurgery bears almost no resemblance to Freeman's procedure. Reserved strictly as a <strong>last resort</strong> when multiple drug trials and intensive CBT have failed, neurosurgeons use 3D MRI-guided <strong>stereotactic frames</strong> accurate to within a millimetre:</p>
<ul>
<li><strong>Anterior cingulotomy:</strong> a fine radiofrequency probe heats and ablates a tiny ($1\text{ cm}$) lesion in the <em>anterior cingulate cortex</em>, interrupting hyperactive error-detection loops between the orbitofrontal cortex and limbic system in severe OCD or intractable depression.</li>
<li><strong>Anterior capsulotomy (including Gamma Knife radiosurgery):</strong> focused beams of radiation converge on fibre tracts in the <em>anterior internal capsule</em> without even opening the skull.</li>
<li><strong>Deep Brain Stimulation (DBS):</strong> thin electrodes are implanted into targets such as the <em>subcallosal cingulate</em> or <em>nucleus accumbens</em> and connected to a chest pacemaker; crucially, DBS is <strong>adjustable and reversible</strong> because stimulation can be turned off (Mayberg et al., 2005).</li>
</ul>
<h4>Evaluating Psychosurgery: Effectiveness and Ethics</h4>
<p>Dougherty et al. (2002) followed <strong>44 treatment-resistant OCD patients</strong> for a mean of 32 months after stereotactic anterior cingulotomy: <strong>32% achieved full clinical response</strong> and a further 14% partial response among patients for whom every prior drug and therapy had failed, with rare serious adverse effects. Similarly, Cosgrove and Rauch (2003) reported meaningful relief in roughly 50–60% of refractory depression and OCD cases.</p>
<p>However, ethical stakes are profound: ablation is <strong>irreversible</strong>; placebo-controlled "sham surgery" trials are rarely ethical, making it hard to rule out powerful surgical placebo expectations; historical abuses (including disproportionate use on women and institutionalised minorities) demand strict legal safeguards; and under the UK Mental Health Act 1983/2007, psychosurgery <strong>cannot</strong> be performed without both the patient's own valid informed consent and independent verification by a Care Quality Commission panel.</p>` +
    practice(
      'Contrast historical transorbital lobotomy with modern stereotactic anterior cingulotomy, and explain one major ethical safeguard governing psychosurgery in the UK today.',
      '<p>Historical transorbital lobotomy (Freeman) crudely severed large, unmeasured tracts of prefrontal white matter behind the eye socket without neuroimaging, frequently causing severe personality change, apathy, seizures or death. Modern stereotactic anterior cingulotomy uses 3D MRI coordinates and a precision frame to create a millimetre-scale thermal lesion solely in the anterior cingulate cortex after all pharmacological and psychological treatments have failed. Ethically, under the UK Mental Health Act, ablative neurosurgery for mental disorder requires both explicit, competent informed consent from the patient themselves and independent multi-disciplinary approval confirming the illness is severe and treatment-resistant.</p>'
    )
  },

  {
    order: 9,
    title: 'Classic Evidence: Raine, Buchsbaum and LaCasse (1997) Context and Procedures',
    content: String.raw`<p>Every WJEC AS Unit 1 approach has one compulsory <strong>classic piece of evidence</strong> that you must know inside out. For the biological approach, that study is <strong>Adrian Raine, Monte Buchsbaum and Lori LaCasse (1997)</strong>: <em>Brain abnormalities in murderers indicated by positron emission tomography</em>, published in <em>Biological Psychiatry</em>.</p>
<h4>Background and Aim</h4>
<p>Earlier case studies (like Phineas Gage) and animal lesion experiments suggested that the prefrontal cortex restrains impulsive rage while limbic structures such as the amygdala drive fear and aggression. Raine et al. (1994) had conducted a small pilot PET study of 22 murderers showing reduced prefrontal activity. In 1997, they expanded the sample to investigate systematically whether violent offenders who had committed murder or manslaughter and pleaded <strong>Not Guilty by Reason of Insanity (NGRI)</strong> showed localised differences in glucose metabolism in both <strong>cortical</strong> and <strong>subcortical</strong> brain regions compared with matched non-offending controls.</p>
<h4>Sample and Matched-Pairs Design</h4>
<ul>
<li><strong>Experimental group ($N = 41$):</strong> 39 men and 2 women living in California who had been charged with murder or manslaughter and entered an NGRI plea (reasons included schizophrenia [$n = 6$], head injury/organic brain damage [$n = 23$], psychoactive substance history [$n = 3$], affective disorder [$n = 2$], epilepsy [$n = 2$] and personality/paranoid disorder [$n = 5$]). Mean age was $34.3$ years; all were kept medication-free for at least two weeks before scanning (verified by urine screens).</li>
<li><strong>Control group ($N = 41$):</strong> 39 men and 2 women (mean age $31.7$ years) individually <strong>matched</strong> to each murderer on <strong>sex, age</strong>, handedness/ethnicity where possible, and crucially <strong>schizophrenia diagnosis</strong> (6 controls also had schizophrenia, isolating violence from psychosis!). Healthy controls were screened to exclude physical illness, head injury or substance abuse.</li>
</ul>
` + figure(
      'as-psych-l1-p9-raine-method.png',
      'Four-step 2D textbook flowchart of Raine et al. (1997) PET Scan Procedure: 1. Matched Sample (41 NGRI vs 41 Controls) -> 2. FDG Injection (Glucose Tracer Uptake) -> 3. Target Task (32-Minute Visual CPT) -> 4. PET Scan (10 Brain Slices Imaged).',
      'Standardised four-stage procedure in Raine, Buchsbaum and LaCasse (1997), isolating violent offending under controlled medication-free conditions.'
    ) + String.raw`<h4>Standardised Procedure</h4>
<ol>
<li>Each participant practised a visual <strong>Continuous Performance Task (CPT)</strong> (detecting blurred target "O" stimuli on a screen to activate frontal attention circuits) 10 minutes before injection.</li>
<li>Participants received an intravenous injection of <strong>fluorodeoxyglucose (FDG)</strong>, a radioactive glucose tracer absorbed hardest by whichever brain neurones are working hardest.</li>
<li>Participants performed the CPT continuously for <strong>32 minutes</strong> in a quiet room while FDG was taken up by active brain tissue.</li>
<li>They were then transferred into a <strong>Positron Emission Tomography (PET)</strong> scanner, which imaged metabolic activity across <strong>10 horizontal brain slices</strong> using two anatomical techniques: the <em>cortical peel</em> method (outer surface lobes) and the <em>box</em> method (deep subcortical structures).</li>
</ol>` + checkpoint(
      'Why did Raine, Buchsbaum and LaCasse (1997) include six people diagnosed with schizophrenia in their non-violent control group?',
      [
        { label: 'Because PET scanners only work on participants who have schizophrenia', correct: false, feedback: 'Not quite. FDG-PET scanning measures cerebral glucose metabolism in any living human participant.' },
        { label: 'To match the six NGRI murderers who had schizophrenia, ensuring brain differences reflected propensity for violence rather than schizophrenia itself', correct: true, feedback: 'Spot on. Matching for schizophrenia eliminated psychosis as a confounding variable, allowing Raine et al. to attribute metabolic differences more confidently to violent offending rather than mental illness.' },
        { label: 'Because the researchers ran out of healthy volunteers in California', correct: false, feedback: 'Not quite. Recruiting six age- and sex-matched non-violent individuals with schizophrenia was a deliberate, rigorous methodological control.' },
        { label: 'To test whether antipsychotic medication altered glucose uptake during the scan', correct: false, feedback: 'Not quite. All participants were tested medication-free for at least two weeks prior to the PET scan, verified by urine testing.' }
      ]
    )
  },

  {
    order: 10,
    title: 'Raine, Buchsbaum and LaCasse (1997): Findings and Conclusions',
    content: String.raw`<p>What did the PET scans reveal when Raine et al. compared the 41 NGRI murderers against the 41 matched controls? Make sure you separate <strong>cortical findings</strong>, <strong>subcortical findings</strong> and <strong>areas showing no difference</strong>—examiners love candidates who know what <em>did not</em> differ as well as what did!</p>
` + figure(
      'as-psych-l1-p10-raine-findings.png',
      '2D textbook summary diagram of Raine et al. (1997) Key PET Findings comparing Cortical Brain Regions (Lower Prefrontal Metabolism, Lower Left Angular Gyrus, Normal Temporal Cortex) and Subcortical Regions (Lower Corpus Callosum, Asymmetrical Amygdala, Asymmetrical Hippocampus).',
      'Cortical and subcortical metabolic differences in 41 NGRI murderers compared with matched controls—note that outer temporal cortex showed no difference.'
    ) + String.raw`<h4>1. Cortical Findings (Outer Cerebral Cortex)</h4>
<ul>
<li><strong>Prefrontal cortex:</strong> Murderers showed significantly <strong>lower glucose metabolism</strong> in the lateral and medial prefrontal cortex (responsible for self-control, foresight, emotional regulation and grasping consequences of actions).</li>
<li><strong>Superior parietal gyrus and left angular gyrus:</strong> Murderers showed <strong>lower glucose metabolism</strong> here, regions linked to integrating sensory input, reading, arithmetic and abstract verbal reasoning (potentially contributing to educational failure and occupational frustration).</li>
<li><strong>Occipital lobe:</strong> Murderers showed slightly <em>higher</em> glucose metabolism in visual cortex areas.</li>
<li><strong>Temporal lobe:</strong> Crucially, there was <strong>no significant difference</strong> in overall temporal cortex glucose metabolism between murderers and controls.</li>
</ul>
<h4>2. Subcortical Findings (Deep Limbic and Relay Structures)</h4>
<ul>
<li><strong>Corpus callosum:</strong> Murderers had significantly <strong>reduced glucose metabolism</strong> in the corpus callosum, impairing communication between the analytical left hemisphere and the emotion-regulating right hemisphere (meaning the right hemisphere may struggle to inhibit inappropriate emotional impulses).</li>
<li><strong>Amygdala and medial temporal lobe (including hippocampus):</strong> Murderers displayed abnormal <strong>hemispheric asymmetry</strong>: significantly <strong>lower activity in the left amygdala/hippocampus</strong> and <strong>higher activity in the right</strong> compared with controls.</li>
<li><strong>Thalamus:</strong> Murderers showed <strong>higher glucose metabolism in the right thalamus</strong> (and no difference in caudate, putamen, globus pallidus, midbrain or cerebellum).</li>
</ul>
<h4>3. Behavioural Performance and Core Conclusions</h4>
<p>Interestingly, on the actual CPT attention task itself, murderers and controls did <strong>not</strong> differ significantly in behavioural hit-rate accuracy—meaning lower prefrontal metabolism was not merely caused by murderers falling asleep or refusing to press the button!</p>
<p>Raine et al. concluded that a network of cortical and subcortical brain dysfunctions—specifically impaired prefrontal restraint, poor inter-hemispheric communication across the corpus callosum, and asymmetrical limbic threat processing in the amygdala and hippocampus—<strong>predisposes</strong> certain individuals toward impulsive, inappropriate violent behaviour. Critically, Raine explicitly cautioned that these findings <strong>do not prove violence is determined by biology alone</strong>, do not excuse criminal responsibility, and cannot be used as a standalone diagnostic test for murderers.</p>` +
    practice(
      'Summarise two cortical and two subcortical brain abnormalities identified in the NGRI murderers by Raine et al. (1997), and state why Raine stressed that these findings indicate predisposition rather than inevitability.',
      '<p>Cortically, the 41 NGRI murderers showed (1) significantly lower glucose metabolism in the lateral and medial prefrontal cortex and (2) lower glucose metabolism in the left angular gyrus and superior parietal cortex compared with matched controls. Subcortically, they showed (1) reduced glucose metabolism in the corpus callosum and (2) abnormal lateralisation in the amygdala and medial temporal hippocampus (reduced left-sided activity alongside elevated right-sided activity). Raine emphasised predisposition rather than inevitability because PET correlations cannot establish causation on their own, many non-violent people have prefrontal lesions without killing anyone, and environmental, psychological and social triggers interact with neural vulnerability.</p>'
    )
  },

  {
    order: 11,
    title: 'Evaluating Raine et al. (1997): Methodology, Ethics and Social Implications',
    content: String.raw`<p>In WJEC Unit 1, evaluating the classic study can carry up to 10 or 12 marks. Cover methodological rigour, sample generalisability, ethical issues and social implications cleanly.</p>
` + figure(
      'as-psych-l1-p11-raine-eval.png',
      'Four-card 2D textbook grid Evaluating Raine et al. (1997): 1. Objective PET Scans (Controlled and Matched Design), 2. NGRI Sample Bias (Not Premeditated Offenders), 3. Cause vs Effect (Correlational Brain Data), and 4. Neurolaw Ethics (Consent and Legal Culpability).',
      'Four core AO3 evaluation pillars for Raine, Buchsbaum and LaCasse (1997) across methodology, ethics and criminal justice implications.'
    ) + String.raw`<h4>1. Methodological Strengths and Weaknesses</h4>
<ul>
<li><strong>High scientific objectivity and rigorous controls:</strong> FDG-PET scanning yields quantitative, replicable metabolic ratios rather than subjective interviewer impressions. Keeping participants medication-free for two weeks, using a standardised 32-minute CPT task, and matching controls on age, sex and schizophrenia gave strong control over major participant confounds.</li>
<li><strong>Unrepresentative sample (low population validity):</strong> The 41 offenders were <em>not</em> typical convicted murderers; all had pleaded <strong>NGRI</strong> in California, and 23 had documented head injuries or organic brain disease! Cold-blooded, premeditated killers who plan murders carefully actually show <em>normal</em> prefrontal metabolism compared with impulsive affective killers (Raine et al., 1998). Thus we cannot generalise these findings to all violent offenders.</li>
<li><strong>Quasi-experimental / correlational design (cause versus effect):</strong> Because brain structure cannot be experimentally manipulated in humans, we cannot tell whether prefrontal hypometabolism preceded the murder from birth, resulted from childhood physical abuse or head trauma, or was worsened by the extreme stress of awaiting trial on a capital charge.</li>
<li><strong>Artificial task validity:</strong> Pressing a button for blurred "O" shapes in a silent laboratory lacks mundane realism compared with real-world interpersonal provocation.</li>
</ul>
<h4>2. Ethical Issues and Social Implications</h4>
<ul>
<li><strong>Ethical vulnerability and informed consent:</strong> Defendants pleading NGRI due to brain injury, epilepsy or schizophrenia may have impaired cognitive capacity to understand radioactive FDG-PET risks and how scan evidence might affect their legal defence, requiring surrogate legal consent safeguards.</li>
<li><strong>Social implications for criminal justice (neurolaw):</strong> If violent crime is linked to unchosen brain abnormalities, society faces an acute legal dilemma. On one hand, early preventative screening, head-injury protection in sport, child-abuse prevention and targeted rehabilitation (even omega-3 nutritional interventions studied later by Raine) could cut violent crime humanely. On the other hand, biological determinism risks eroding personal moral responsibility in court ("my prefrontal cortex made me do it") while paradoxically encouraging preventative detention or stigma against innocent children whose scans look "at risk".</li>
</ul>` + checkpoint(
      'Why can the findings of Raine, Buchsbaum and LaCasse (1997) NOT be generalised to premeditated, calculating murderers?',
      [
        { label: 'Because PET scanners only detect activity in the occipital lobe', correct: false, feedback: 'Not quite. Raine et al. measured 10 horizontal slices covering all four cortical lobes and deep subcortical structures.' },
        { label: 'Because all 41 offenders had pleaded Not Guilty by Reason of Insanity (NGRI), representing impulsive/mentally impaired offenders rather than planned killers', correct: true, feedback: 'Exactly right. Follow-up research by Raine et al. (1998) distinguished impulsive affective killers (who show low prefrontal activity) from predatory, premeditated killers (whose prefrontal planning circuits function normally).' },
        { label: 'Because all 41 participants in Raine et al. (1997) were female teenagers', correct: false, feedback: 'Not quite. The sample consisted of 39 adult men and 2 adult women with a mean age of 34.3 years.' },
        { label: 'Because every participant was heavily sedated on antipsychotic drugs during the scan', correct: false, feedback: 'Not quite. Participants were kept medication-free for at least two weeks before scanning, confirmed via urine screening.' }
      ]
    )
  },

  {
    order: 12,
    title: 'Evaluating the Biological Approach as a Whole',
    content: String.raw`<p>Stepping back from Raine and drug therapy, how strong is the biological approach as a complete framework for understanding human psychology? Examiners reward balanced evaluation across methodology, application and philosophical assumptions.</p>` +
    figure(
      'as-psych-determinism.png',
      'Clean 2D schematic diagram of the Free Will versus Determinism spectrum in psychology, placing Biological Determinism (genes and neurochemistry), Psychic Determinism (psychodynamic unconscious), Environmental Determinism (behaviourist conditioning), Soft Determinism (cognitive appraisal), and Free Will (positive and humanistic psychology) along a horizontal continuum.',
      'Locating the biological approach on the determinism spectrum. Understanding where each Unit 1 approach sits on this continuum powers top-band comparative essays.'
    ) +
    String.raw`<h4>Major Strengths of the Biological Approach</h4>
<ul>
<li><strong>High scientific status and objectivity:</strong> By using fMRI, PET, EEG, twin genotyping and double-blind placebo RCTs, biological psychology collects falsifiable, quantitative data under tightly controlled laboratory conditions, free from participant social desirability bias.</li>
<li><strong>Life-changing clinical applications:</strong> Understanding neurotransmitters and cortical localisation has produced SSRIs, antipsychotics, L-DOPA for Parkinson's disease and Deep Brain Stimulation, enabling millions of patients who once faced lifelong asylum institutionalisation to live independently in the community.</li>
</ul>
<h4>Major Weaknesses of the Biological Approach</h4>
<ul>
<li><strong>Biological reductionism:</strong> Explaining complex human experiences—such as falling in love, grieving or committing a crime—solely at the level of synaptic molecules or candidate alleles strips away cultural meaning, subjective consciousness and social context.</li>
<li><strong>Biological (hard) determinism:</strong> Claiming behaviour is governed by inherited genes and unchosen neurochemistry leaves little room for conscious <strong>free will</strong>, raising serious problems for legal culpability and potentially fostering fatalism in patients ("my depression is hard-wired in my DNA").</li>
<li><strong>Nature over nurture and evolutionary unfalsifiability:</strong> Concordance rates for identical (monozygotic) twins who share 100% of their genes are never 100% for behavioural disorders (for instance, roughly 48% in Gottesman, 1991 for schizophrenia), proving that environmental nurture modifies gene expression via epigenetics. Meanwhile, evolutionary "EEA" stories are post-hoc reconstructions that cannot be directly tested in experiments.</li>
</ul>`
  },

  {
    order: 13,
    title: 'Comparing the Biological Approach with Other Unit 1 Approaches',
    content: String.raw`<p>WJEC Unit 1 frequently asks you to compare the biological approach with another approach (for example, <em>"Compare the biological and behaviourist approaches"</em> or <em>"Evaluate the biological approach, including comparison with one other approach"</em>). Use structured points of similarity and contrast rather than writing two separate mini-essays glued together.</p>
` + figure(
      'as-psych-l1-p13-comparison.png',
      '2D textbook comparison table contrasting the Biological Approach against other Unit 1 approaches on Nature vs Nurture (Innate Nature vs Behaviourist Blank Slate), Free Will (Hard Determinism vs Positive Free Will), and Therapy Style (Drugs and Surgery vs Cognitive Active CBT).',
      'Visual snapshot of where the biological approach converges with and diverges from rival Unit 1 perspectives.'
    ) + String.raw`<table style="width:100%;border-collapse:collapse;margin:1rem 0;font-size:0.94rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.65rem;text-align:left;">Dimension</th>
<th style="padding:0.65rem;text-align:left;">Biological Approach</th>
<th style="padding:0.65rem;text-align:left;">Contrast / Similarity Across Unit 1</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.65rem;font-weight:600;">Nature vs Nurture</td>
<td style="padding:0.65rem;">Strongly <strong>nature</strong>: inherited genes, evolved adaptations and innate brain anatomy shape behaviour.</td>
<td style="padding:0.65rem;"><strong>Behaviourist</strong> sits at the opposite extreme (<em>tabula rasa</em> nurture). <strong>Psychodynamic</strong> combines innate biological drives (Id) with early childhood parenting nurture.</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.65rem;font-weight:600;">Free Will vs Determinism</td>
<td style="padding:0.65rem;"><strong>Hard biological determinism</strong>: behaviour is directed by neurochemistry and genetics.</td>
<td style="padding:0.65rem;"><strong>Similar</strong> to Behaviourist and Psychodynamic in being deterministic, whereas <strong>Positive</strong> psychology champions conscious <strong>free will</strong> and Cognitive adopts <em>soft determinism</em>.</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.65rem;font-weight:600;">Scientific Methodology</td>
<td style="padding:0.65rem;">Nomothetic, objective lab methods (PET scans, RCTs, animal neurobiology).</td>
<td style="padding:0.65rem;"><strong>Similar</strong> to Behaviourist and Cognitive in valuing controlled lab science; starkly <strong>contrasts</strong> with Psychodynamic idiographic clinical case studies and dream symbolism.</td>
</tr>
<tr>
<td style="padding:0.65rem;font-weight:600;">Therapy Philosophy</td>
<td style="padding:0.65rem;">Passive physical intervention (patient takes SSRIs or undergoes neurosurgery; fast symptom relief).</td>
<td style="padding:0.65rem;"><strong>Contrasts</strong> with Cognitive (CBT) and Positive (Mindfulness/QoLT), which require active client agency, homework and cognitive restructuring.</td>
</tr>
</tbody>
</table>` + checkpoint(
      'Which quality is genuinely SHARED by both the biological approach and the behaviourist approach?',
      [
        { label: 'Both argue that humans are born as a completely blank slate (tabula rasa)', correct: false, feedback: 'Not quite. Only the behaviourist approach claims humans are born a blank slate; the biological approach emphasises inherited genetic and evolutionary predispositions.' },
        { label: 'Both rely on subjective dream interpretation as their primary research tool', correct: false, feedback: 'Not quite. Neither uses dream interpretation; that belongs to the psychodynamic approach.' },
        { label: 'Both adopt deterministic explanations and prioritise objective, controlled scientific measurement (including animal research)', correct: true, feedback: 'Spot on. Although one emphasises internal biological determinism and the other external environmental determinism, both uphold rigorous positivist science and justify animal studies via evolutionary continuity.' },
        { label: 'Both insist that conscious free will overrides all causal laws', correct: false, feedback: 'Not quite. Free will is championed by the positive approach, whereas both biological and behaviourist psychology are deterministic.' }
      ]
    )
  },

  {
    order: 14,
    title: 'WJEC Unit 1 Worked Exam Question and Annotated Model Answer',
    content: String.raw`<p>Let us put your knowledge to work on a realistic WJEC AS Unit 1 extended question and inspect why every paragraph earns top-band AO1 and AO2/AO3 marks.</p>` +
    callout('case', 'Exam-Style Question (12 marks):', 'Explain how two assumptions of the biological approach can be used to account for the formation of a romantic relationship. [6 marks] Evaluate the effectiveness of drug therapy as a biological treatment. [6 marks]') +
    String.raw`<h4>Model Response: Part (a) Relationship Formation [6/6]</h4>
<p>First, the biological assumption of <strong>evolutionary influences</strong> explains relationship formation through Trivers (1972) Parental Investment Theory and sexual selection. Because human females invest far greater obligatory biological resources in nine months of pregnancy and lactation than males invest in abundant sperm, ancestral men and women faced asymmetrical reproductive pressures in the Environment of Evolutionary Adaptedness. Consequently, women evolved mate preferences for indicators of ambition, status and reliable resource provision to protect offspring survival, whereas men evolved attraction toward physical cues of youth and fertility such as clear skin and a low waist-to-hip ratio—a pattern supported cross-culturally by Buss (1989) across 37 cultures.</p>
<p>Second, the assumption of <strong>neurotransmitters</strong> accounts for the intense emotional pull of early relationship formation. When two people experience mutual romantic attraction, fMRI research by Fisher et al. (2005) demonstrates heightened firing in the ventral tegmental area, releasing surges of excitatory <strong>dopamine</strong> that reward time spent with the partner and motivate pursuit, while lowered synaptic <strong>serotonin</strong> (Marazziti et al., 1999) drives preoccupied thoughts about the beloved and hypothalamic <strong>oxytocin</strong> released during physical touch cements long-term pair-bonding.</p>
<h4>Model Response: Part (b) Effectiveness of Drug Therapy [6/6]</h4>
<p>A major strength of drug therapy is strong empirical evidence from double-blind, placebo-controlled randomised clinical trials. For instance, Soomro et al. (2008) reviewed 17 RCTs involving 3,097 OCD patients and found that SSRIs such as fluoxetine significantly reduced obsessional symptoms compared with placebo, demonstrating genuine neurochemical efficacy beyond patient expectation. Practically, drug therapy is also rapid to prescribe and requires far less immediate cognitive effort or verbal insight than CBT, making it effective at stabilising severely depressed or psychotic individuals so they can later engage in talking therapies. However, drug therapy is criticised as a palliative "chemical plaster" that suppresses downstream synaptic symptoms without resolving underlying life stressors or maladaptive thinking, resulting in high relapse rates once medication ceases (Koran et al., 2007), while Kirsch et al. (2008) showed that in mild-to-moderate depression, much of the clinical improvement reflects enhanced placebo effects alongside unpleasant side effects that trigger treatment drop-out.</p>` +
    practice(
      'Self-assessment task: Without looking above, write a 4-mark paragraph explaining one ethical issue raised by Raine, Buchsbaum and LaCasse (1997), then check your precision.',
      '<p><strong>Model 4-mark answer:</strong> One major ethical issue in Raine et al. (1997) concerns valid informed consent and protection of vulnerable participants. All 41 experimental participants were awaiting legal proceedings under a plea of Not Guilty by Reason of Insanity, with conditions including schizophrenia, epilepsy and organic brain injury. Their cognitive impairment and legal vulnerability meant they may not have fully understood the medical nature of receiving a radioactive fluorodeoxyglucose (FDG) tracer injection or how group findings linking brain dysfunction to murder could stigmatise them or influence public and judicial perceptions of their dangerousness, requiring surrogate consent from legal representatives alongside individual participant assent.</p>'
    )
  },

  {
    order: 15,
    title: 'Lesson 1 Retrieval Summary and Bridge to the Psychodynamic Approach',
    content: String.raw`<p>Excellent work completing Lesson 1! Before moving to Lesson 2 (Sigmund Freud and the Psychodynamic Approach), check that every pillar of the WJEC AS Unit 1 Biological Approach sits securely in working memory:</p>
<ul>
<li><strong>Three Core Assumptions:</strong> (1) <em>Evolutionary influences</em> (natural and sexual selection in the EEA; biological preparedness), (2) <em>Localisation of brain function</em> (frontal, parietal, occipital and temporal lobes; Broca and Wernicke; amygdala, hippocampus, thalamus and corpus callosum), and (3) <em>Neurotransmitters</em> (action potential, vesicles, synaptic cleft, excitatory dopamine vs inhibitory serotonin/GABA, and reuptake).</li>
<li><strong>Relationship Formation:</strong> Trivers (1972) Parental Investment Theory + Buss (1989) 37-culture mate preferences; Fisher et al. (2005) VTA dopamine reward, lowered serotonin preoccupation and oxytocin attachment bonding.</li>
<li><strong>Therapies:</strong> <em>Drug therapy</em> (SSRIs blocking serotonin reuptake, D2 antagonist antipsychotics, GABA-enhancing benzodiazepines; Soomro et al., 2008 vs Kirsch et al., 2008, relapse and side effects) and <em>Psychosurgery</em> (Moniz/Freeman lobotomy vs MRI-guided stereotactic cingulotomy/DBS; Dougherty et al., 2002; irreversibility and Mental Health Act consent).</li>
<li><strong>Classic Study:</strong> <strong>Raine, Buchsbaum and LaCasse (1997)</strong>: 41 NGRI murderers vs 41 age-, sex- and schizophrenia-matched controls; 32-minute CPT + FDG-PET scan; reduced prefrontal and corpus callosum glucose metabolism + asymmetrical amygdala/hippocampus; predisposition not destiny.</li>
</ul>` + checkpoint(
      'Final Lesson 1 mastery check: Which statement accurately reports a subcortical finding of Raine, Buchsbaum and LaCasse (1997)?',
      [
        { label: 'Murderers showed higher glucose metabolism in the corpus callosum and zero activity in the visual cortex', correct: false, feedback: 'Not quite. Murderers actually had significantly LOWER glucose metabolism in the corpus callosum and slightly higher occipital activity.' },
        { label: 'Murderers showed reduced glucose metabolism in the corpus callosum and lower left-sided / higher right-sided activity in the amygdala and hippocampus', correct: true, feedback: 'Brilliant recall! Reduced corpus callosum metabolism impaired inter-hemispheric regulation, while asymmetrical amygdala and hippocampal activity pointed to altered emotional and contextual fear processing.' },
        { label: 'Murderers performed far worse than controls on the Continuous Performance Task behavioural hit rate', correct: false, feedback: 'Careful! Behavioural performance on the CPT did NOT differ significantly between murderers and controls, ruling out lack of task effort as a confound.' },
        { label: 'Murderers showed significantly lower overall temporal lobe cortex activity than controls', correct: false, feedback: 'Good trap-spotting needed here: overall outer temporal lobe glucose metabolism showed NO significant difference between groups; the abnormalities were in the prefrontal/parietal cortex and medial subcortical structures.' }
      ]
    )
  }
];