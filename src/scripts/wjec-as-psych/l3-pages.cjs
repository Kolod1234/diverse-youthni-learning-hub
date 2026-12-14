/*
 * WJEC AS Psychology — Unit 1: Psychology: Past to Present
 * Lesson 3: The Behaviourist Approach: Assumptions, Therapies and Watson & Rayner (1920)
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'The Behaviourist Revolution: Rejecting the Invisible Mind',
    content: String.raw`<p>In 1913, American psychologist <strong>John B. Watson</strong> published a fiery manifesto titled <em>Psychology as the Behaviorist Views It</em>. Look back at Sigmund Freud in Lesson 2: analysts could argue for hours over whether a patient's dream about a train symbolised repressed Oedipal anxiety or fear of ageing, with zero objective way to settle who was right! Watson declared that if psychology wanted the scientific respectability of physics or chemistry, it had to abandon invisible concepts like "consciousness", "the Id" and "introspection" altogether and study <strong>only observable, measurable stimulus-response behaviour</strong>.</p>
<p>Watson famously boasted: <em>"Give me a dozen healthy infants, well-formed, and my own specified world to bring them up in and I'll guarantee to take any one at random and train him to become any type of specialist I might select: doctor, lawyer, artist, merchant-chief and, yes, even beggar-man and thief, regardless of his talents, penchants, tendencies, abilities, vocations, and race of his ancestors."</em></p>
<p>In WJEC AS Unit 1, your study of the <strong>behaviourist approach</strong> covers:</p>
<ul>
<li><strong>Three core assumptions:</strong> (1) humans are born as a <em>blank slate</em> (<em>tabula rasa</em>), (2) behaviour is learned through <em>classical and operant conditioning</em>, and (3) <em>humans and animals learn in fundamentally similar ways</em>.</li>
<li><strong>Relationship formation:</strong> classical association of positive affect (Byrne and Clore, 1970) and operant reinforcement of reciprocity.</li>
<li><strong>Therapies:</strong> <em>systematic desensitisation</em> (Wolpe, 1958) and <em>aversion therapy</em>.</li>
<li><strong>Classic evidence:</strong> <strong>Watson and Rayner (1920)</strong> <em>Conditioned emotional reactions</em> ("Little Albert").</li>
<li><strong>Evaluation and comparison:</strong> scientific rigour and phobia treatments weighed against environmental determinism, mechanistic reductionism and overlooking cognition/genetics.</li>
</ul>` +
    figure(
      'as-psych-l3-p1-revolution.png',
      '2D textbook diagram of the Behaviourist Black-Box Model: Observable Stimulus (S) -> Unobservable Mind (Black Box Ignored) -> Measurable Response (R).',
      'Watson (1913) radical behaviourist manifesto: psychology restricts itself to publicly observable environmental stimuli and measurable behavioural responses.'
    ) + checkpoint(
      'Why did John B. Watson (1913) insist that psychology must restrict its subject matter to observable stimuli and responses?',
      [
        { label: 'Because internal mental states and unconscious wishes cannot be directly observed, measured or objectively verified like natural science variables', correct: true, feedback: 'Exactly right. Behaviourists embraced positivism: only publicly observable environmental stimuli and behavioural responses can be measured reliably and falsified in controlled experiments.' },
        { label: 'Because Watson believed human behaviour is 100% fixed by prefrontal cortex genetics before birth', correct: false, feedback: 'Not quite. Watson argued the exact opposite: that humans are born as a blank slate shaped by environmental conditioning.' },
        { label: 'Because Watson wanted therapists to focus exclusively on latent dream symbolism', correct: false, feedback: 'Not quite. Latent dream symbolism belongs to Freudian psychoanalysis, which behaviourists rejected as unscientific.' },
        { label: 'Because animals do not possess nervous systems', correct: false, feedback: 'Not quite. Behaviourists studied animals extensively in laboratories precisely because they share basic associative learning mechanisms with humans.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Assumptions 1 and 3: Blank Slate (Tabula Rasa) and Animal-Human Continuity',
    content: String.raw`<p>Before diving into the mechanics of conditioning, nail the two foundational philosophical assumptions specified by WJEC.</p>
` + figure(
      'as-psych-l3-p2-assumptions.png',
      '2D textbook diagram of Core Behaviourist Assumptions: Blank Slate (Tabula Rasa: No Innate Personality, Shaped by Environment) alongside Species Continuity (Shared Learning Laws, Lab Animal Research).',
      'Foundational philosophical pillars of behaviourism: extreme environmental nurture and evolutionary continuity of associative learning across species.'
    ) + String.raw`<h4>1. The Blank Slate (Tabula Rasa)</h4>
<p>Borrowing a phrase from seventeenth-century empiricist philosopher <strong>John Locke</strong>, behaviourists assume that apart from a tiny handful of innate survival reflexes (such as sucking, blinking, sneezing and startling at a sudden loud crack), every human infant enters the world as a <strong>blank slate (<em>tabula rasa</em>)</strong>. Personality traits, phobias, language habits, aggression, musical skill and moral conduct are <strong>not</strong> inherited in DNA; they are etched onto that slate entirely by environmental experience after birth (extreme <strong>nurture</strong>).</p>
<p>Quick check: what hopeful implication AND what dangerous implication follow if human beings are truly blank slates?</p>
<p>Hopeful: any maladaptive habit, phobia or offending behaviour that was <em>learned</em> can in principle be <em>unlearned</em> by redesigning the environment! Dangerous: total environmental control could theoretically be used by authoritarian regimes or advertisers to engineer compliance.</p>
<h4>2. Humans and Animals Learn in Similar Ways</h4>
<p>Building on Darwinian evolutionary continuity, behaviourists argue that the fundamental laws of associative learning—forming links between stimuli and consequences—differ only in <strong>degree of complexity, not in kind</strong>, across mammals and birds. Just as Ivan Pavlov's dogs salivated to a metronome and B.F. Skinner's rats and pigeons pressed levers inside operant chambers ("Skinner boxes"), human schoolchildren and adults respond to conditioned cues and reinforcement schedules.</p>
<p>Methodologically, this assumption is crucial: it justifies conducting tightly controlled laboratory experiments on bred animals (where diet, housing, genetic strain and lifelong learning history can be controlled from birth in ways that would be practically and ethically impossible with humans) and <strong>generalising</strong> the resulting laws of conditioning to human therapy and education.</p>` +
    practice(
      'Explain why the assumption that "humans and animals learn in similar ways" is methodologically vital to behaviourist psychology.',
      '<p>Because behaviourists view associative conditioning laws (classical stimulus association and operant reinforcement) as evolutionarily conserved across species, researchers such as Pavlov and Skinner could study rats, pigeons and dogs in strictly controlled laboratory environments—controlling prior learning history, genetics and deprivation schedules—and generalise the discovered laws of acquisition, extinction and reinforcement schedules directly to human behaviour and clinical therapies.</p>'
    )
  },

  {
    order: 3,
    title: 'Assumption 2 Part A: Classical Conditioning (Pavlov, 1927)',
    content: String.raw`<p>Behaviourists identify two core mechanisms of conditioning. Study both side by side in the schematic textbook diagram below before unpacking each mechanism in detail.</p>` +
    figure(
      'as-psych-l3-behaviourist.png',
      '2D textbook diagram comparing Classical Conditioning (Watson and Rayner, 1920: Before Conditioning White Rat NS produces no fear while Loud Steel Bar UCS produces Fear UCR; During Conditioning White Rat NS paired with Loud Steel Bar UCS produces Fear UCR; After Conditioning White Rat CS produces Fear CR) and Operant Conditioning (Skinner, 1938: Positive Reinforcement adds reward to increase behaviour, Negative Reinforcement removes unpleasant stimulus to increase behaviour, Punishment adds unpleasant consequence to decrease behaviour).',
      'The two pillars of behaviourist learning: Pavlovian/Watsonian classical conditioning of reflexes (left) and Skinnerian operant conditioning of voluntary behaviour via consequences (right).'
    ) +
    String.raw`<h4>How Classical Conditioning Works (Learning by Association)</h4>
<p>Discovered by Russian physiologist <strong>Ivan Pavlov (1927)</strong> while measuring digestive salivation in dogs, <strong>classical conditioning</strong> explains how an organism learns to transfer an involuntary, automatic reflex response from an innate trigger onto a previously neutral environmental cue:</p>
<ol>
<li><strong>Before conditioning:</strong> An <strong>Unconditioned Stimulus (UCS)</strong> (food powder in the dog mouth) automatically triggers an innate <strong>Unconditioned Response (UCR)</strong> (salivation) without any prior training. Meanwhile, a <strong>Neutral Stimulus (NS)</strong> (the ticking of a metronome or bell) produces curiosity, not salivation.</li>
<li><strong>During conditioning (acquisition):</strong> Across repeated trials in close <em>temporal contiguity</em> (presenting the NS half a second before the UCS), the <strong>NS + UCS</strong> are paired together, eliciting the <strong>UCR</strong>.</li>
<li><strong>After conditioning:</strong> The NS has become a <strong>Conditioned Stimulus (CS)</strong>: presenting the bell/metronome alone now triggers salivation, which is called the <strong>Conditioned Response (CR)</strong>.</li>
</ol>
<h4>Four Essential Pavlovian Principles</h4>
<ul>
<li><strong>Extinction:</strong> if the CS (bell) is repeatedly presented <em>without</em> the UCS (food), the CR gradually weakens and stops.</li>
<li><strong>Spontaneous recovery:</strong> after a rest period following extinction, presenting the CS again briefly revives a weaker CR, showing the association was inhibited rather than erased!</li>
<li><strong>Stimulus generalisation:</strong> stimuli similar to the original CS (such as a slightly higher-pitched bell) also trigger the CR.</li>
<li><strong>Stimulus discrimination:</strong> if only one exact tone is paired with food while other tones are never reinforced, the organism learns to respond <em>only</em> to that specific tone.</li>
</ul>`
  },

  {
    order: 4,
    title: 'Assumption 2 Part B: Operant Conditioning (Skinner, 1938)',
    content: String.raw`<p>Classical conditioning explains involuntary reflexes like salivating, blinking or flinching in fear, yet most everyday actions—revising for an exam, texting a partner, stealing a wallet—are active, voluntary choices! Building on Edward Thorndike (1898) <em>Law of Effect</em>, <strong>B.F. Skinner (1938, 1953)</strong> demonstrated through controlled <strong>Skinner box</strong> experiments with rats and pigeons that voluntary <em>operant</em> behaviours are shaped and maintained by their environmental <strong>consequences</strong>.</p>
` + figure(
      'as-psych-l3-p4-operant.png',
      '2D textbook diagram of Operant Conditioning Consequences: 1. Positive Reinforcement (Add Pleasant Reward, Increases Behaviour), 2. Negative Reinforcement (Remove Unpleasant State, Increases Behaviour), and 3. Punishment (Apply Aversive Cost, Decreases Behaviour).',
      'Skinner (1938) three operant consequences: remember that both positive and negative reinforcement increase future behaviour, whereas punishment decreases it.'
    ) + String.raw`<h4>Distinguishing the Three Consequences Precisely</h4>
<ul>
<li><strong>Positive reinforcement:</strong> <em>adding</em> a pleasant, rewarding stimulus immediately after a behaviour (such as a food pellet dropping when a rat presses a lever, or teacher praise after neat homework), which <strong>increases</strong> the future likelihood of repeating that behaviour.</li>
<li><strong>Negative reinforcement:</strong> <em>removing or escaping</em> an unpleasant, aversive stimulus when a behaviour is performed (such as a rat pressing a lever to switch off a mild electric floor grid, or taking paracetamol to stop a headache, or avoiding a feared spider by crossing the street!), which also <strong>increases</strong> the future likelihood of that behaviour.</li>
<li><strong>Punishment:</strong> introducing an unpleasant consequence (<em>positive punishment</em>, such as a detention or electric shock) or taking away a valued privilege (<em>negative punishment / response cost</em>, such as confiscating a teenager's console), which <strong>decreases</strong> the frequency of the behaviour.</li>
</ul>` +
    callout('misconception', 'The #1 AS Psychology exam trap:', 'Students constantly confuse negative reinforcement with punishment! Memorise this rule: BOTH positive and negative reinforcement INCREASE behaviour; punishment DECREASES behaviour. Negative reinforcement means subtracting ("-") something unpleasant so the person feels relief and repeats the escape action!') +
    String.raw`<h4>Schedules of Reinforcement</h4>
<p>Skinner discovered that <em>continuous reinforcement</em> (rewarding every single lever press) establishes a new behaviour fastest, but extinguishes rapidly once rewards stop. By contrast, <strong>partial (intermittent) reinforcement</strong>—especially a <strong>variable-ratio schedule</strong>, where rewards arrive after an unpredictable number of responses (just like fruit machines or checking social-media notifications!)—produces extraordinarily high response rates that are fiercely resistant to extinction.</p>` + checkpoint(
      'A person with severe agoraphobia feels rising panic in a busy supermarket, immediately leaves the shop, feels instant relief from anxiety, and therefore avoids supermarkets even more strongly next week. Which operant process maintains their avoidance?',
      [
        { label: 'Positive punishment, because panic was added inside the shop', correct: false, feedback: 'Careful! Punishment decreases a behaviour, whereas here the behaviour of leaving/avoiding the supermarket is INCREASING.' },
        { label: 'Negative reinforcement, because escaping the shop removes unpleasant anxiety and strengthens future avoidance', correct: true, feedback: 'Spot on! Leaving removes an aversive state (panic), and that relief reinforces and strengthens future avoidance behaviour (Mowrer two-process model of phobias).' },
        { label: 'Spontaneous recovery of an unconditioned reflex', correct: false, feedback: 'Not quite. Actively walking out of a shop to escape anxiety is a voluntary operant avoidance behaviour maintained by negative reinforcement.' },
        { label: 'Stimulus discrimination in the occipital cortex', correct: false, feedback: 'Not quite. Relief-driven strengthening of escape behaviour is textbook negative reinforcement.' }
      ]
    )
  },

  {
    order: 5,
    title: 'Applying Behaviourist Assumptions to Relationship Formation',
    content: String.raw`<p>How can cold conditioning laws explain something as warm as falling in love or choosing a close romantic partner? Donn Byrne and Gerald Clore (1970) <strong>Reward-Affect Model of Interpersonal Attraction</strong> combines both classical and operant conditioning seamlessly.</p>
` + figure(
      'as-psych-l3-p5-relationships.png',
      '2D textbook diagram of Conditioning in Romantic Attraction: 1. Classical Association (Pleasant Event UCS -> Paired With Stranger NS -> Warm Attraction CR) and 2. Operant Reciprocity (Warm Praise Positive Reward and Stress Relief Negative Reinforcement).',
      'Byrne and Clore (1970) Reward-Affect Model combining classical affect association with operant social reinforcement in relationship formation.'
    ) + String.raw`<h4>1. Classical Conditioning in Relationship Formation (Association with Positive Affect)</h4>
<p>Imagine meeting someone new (initially a <strong>Neutral Stimulus, NS</strong>) at a joyful summer concert, over delicious food, or while friends are laughing warmly. Those pleasant environmental events act as <strong>Unconditioned Stimuli (UCS)</strong> that naturally elicit relaxed happiness and physiological pleasure (<strong>Unconditioned Response, UCR</strong>). Through repeated pairing in shared enjoyable settings, the new person becomes a <strong>Conditioned Stimulus (CS)</strong> whose mere voice, message or presence now evokes warm positive affect (<strong>Conditioned Response, CR</strong>)—even if they were merely a bystander when you felt great!</p>
<p>Empirical proof is ingenious: Griffitt and Veitch (1971) placed strangers in either a comfortable room ($23^\circ\text{C}$, low crowding) or a hot, stifling, overcrowded room ($34^\circ\text{C}$). Participants rated an identical stranger as significantly <em>less</em> attractive and likeable in the hot uncomfortable room, because unpleasant physiological discomfort became classically associated with the stranger! Conversely, May and Hamilton (1973) found women rated photographs of men significantly more attractive when pleasant rock music played in the background than when unpleasant avant-garde noise played.</p>
<h4>2. Operant Conditioning in Relationship Formation (Direct Reward and Relief)</h4>
<ul>
<li><strong>Positive reinforcement:</strong> when you message someone or disclose a personal thought and they reply warmly with compliments, humour, validation and affection, that social reward positively reinforces initiating contact, deepening the relationship.</li>
<li><strong>Negative reinforcement:</strong> when you have had a stressful day and spending time with a supportive partner removes loneliness, boredom or anxiety, that relief negatively reinforces seeking their company again. Conversely, if interactions repeatedly bring criticism or embarrassment (<em>punishment</em>), contact extinguishes.</li>
</ul>` +
    practice(
      String.raw`Using accurate classical conditioning terms (UCS, UCR, NS, CS, CR), explain how Griffitt and Veitch (1971) showed that room temperature can influence initial romantic or social attraction.`,
      String.raw`<p>Initially, an unfamiliar stranger in the waiting room is a <strong>Neutral Stimulus (NS)</strong> producing neither strong liking nor disliking. An uncomfortably hot, crowded room ($34^\circ\text{C}$) acts as an <strong>Unconditioned Stimulus (UCS)</strong> that innately triggers physiological discomfort and irritable negative affect (<strong>Unconditioned Response, UCR</strong>). Because the stranger (NS) is paired temporally with the stifling heat (UCS), the stranger becomes a <strong>Conditioned Stimulus (CS)</strong> who subsequently evokes negative feelings and lower interpersonal attraction ratings (<strong>Conditioned Response, CR</strong>), whereas a cool, pleasant room pairs the stranger with comfort, increasing attraction.</p>`
    )
  },

  {
    order: 6,
    title: 'Behaviourist Therapy 1: Systematic Desensitisation (Wolpe, 1958)',
    content: String.raw`<p>If phobias are maladaptive fear responses acquired through classical conditioning (and maintained via operant avoidance), then behaviourist therapy can cure them directly by <strong>counter-conditioning</strong>—without spending three years analysing childhood dreams! South African psychiatrist <strong>Joseph Wolpe (1958)</strong> developed <strong>Systematic Desensitisation (SD)</strong> based on the physiological principle of <strong>reciprocal inhibition</strong>: it is physiologically impossible for the autonomic nervous system to be deeply relaxed (parasympathetic calm) and acutely terrified (sympathetic fight-or-flight) at the exact same instant. If deep relaxation inhibits anxiety whenever the phobic stimulus appears, relaxation replaces fear as the new conditioned response.</p>
` + figure(
      'as-psych-l3-p6-sd.png',
      'Three-step 2D textbook diagram of Systematic Desensitisation (Wolpe, 1958): 1. Relaxation Training (Deep Muscle Calm) -> 2. Fear Hierarchy (Graded Steps 10 to 100) -> 3. Reciprocal Inhibition (Calm Replaces Fear).',
      'Wolpe (1958) three-part systematic desensitisation protocol: parasympathetic muscle calm physiologically inhibits sympathetic fear at each graded step.'
    ) + String.raw`<h4>The Three Main Components of Systematic Desensitisation</h4>
<ol>
<li><strong>Progressive Muscle Relaxation (PMR) training:</strong> the therapist teaches the client to tense and release muscle groups systematically alongside slow diaphragmatic breathing until they can enter deep physiological calm on command.</li>
<li><strong>Constructing a collaborative Fear / Anxiety Hierarchy:</strong> client and therapist co-design a graded ladder of 8 to 12 phobia-related steps ranked from least frightening (e.g. score $10/100$: looking at a cartoon drawing of a spider across the room) up to the ultimate target ($100/100$: letting a live house spider walk across one's open palm).</li>
<li><strong>Graded Exposure (<em>in vitro</em> imagined or <em>in vivo</em> real-life) with Reciprocal Inhibition:</strong> starting at Step 1, the client enters deep relaxation and confronts the lowest stimulus. If anxiety rises, they pause and restore calm before continuing. Only when the client stays <strong>completely relaxed</strong> at Step 1 do they advance to Step 2, working step by step to the top until the phobic stimulus (CS) elicits calm (new CR).</li>
</ol>` + checkpoint(
      'What is meant by "reciprocal inhibition" in Wolpe (1958) systematic desensitisation?',
      [
        { label: 'Flooding a terrified client with their worst fear for three hours until adrenaline runs out', correct: false, feedback: 'Not quite. Immediate ungraded exposure at maximum intensity is called flooding, whereas systematic desensitisation is gradual and gentle.' },
        { label: 'Two incompatible physiological states (deep parasympathetic relaxation and acute sympathetic fear) cannot coexist simultaneously, so strong relaxation inhibits anxiety', correct: true, feedback: 'Spot on! By keeping relaxation stronger than the mild fear at each graded rung of the hierarchy, relaxation inhibits fear and counter-conditions a calm response to the phobic stimulus.' },
        { label: 'Pairing an unwanted habit with a nausea-inducing emetic drug', correct: false, feedback: 'Not quite. Pairing an unwanted stimulus with nausea describes aversion therapy.' },
        { label: 'Blocking serotonin reuptake transporters in the prefrontal cortex', correct: false, feedback: 'Not quite. Blocking serotonin reuptake is the mechanism of SSRI drug therapy in the biological approach.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Behaviourist Therapy 2: Aversion Therapy, Plus Therapy Evaluation',
    content: String.raw`<p>While systematic desensitisation eliminates an unwanted <em>fear</em>, <strong>aversion therapy</strong> tackles the opposite problem: eliminating an unwanted <strong>desirable habit or compulsion</strong> (such as alcohol dependence, smoking or gambling) by using classical counter-conditioning to pair the tempting stimulus with an intensely unpleasant physical reaction.</p>
` + figure(
      'as-psych-l3-p7-aversion.png',
      '2D textbook diagram of Aversion Therapy and Evaluation: Counter-Conditioning Flow (Alcohol + Disulfiram Drug -> Nausea Reflex UCR -> Conditioned Revulsion CR) alongside Therapy Evaluation (75% Phobia Cure in SD, High Aversion Relapse, Ethical Harm Concerns).',
      'Chemical counter-conditioning in aversion therapy contrasted with the clinical effectiveness and ethical profile of behaviourist therapies.'
    ) + String.raw`<h4>Main Components of Aversion Therapy</h4>
<ul>
<li><strong>Chemical aversion for alcohol dependence (Disulfiram / Antabuse):</strong> Normally, the sight, smell and taste of alcohol act as a CS eliciting pleasurable anticipation. The patient takes <strong>disulfiram (Antabuse)</strong>, which blocks the liver enzyme acetaldehyde dehydrogenase. If the patient drinks alcohol (NS/target stimulus), toxic acetaldehyde builds up within minutes, acting as a powerful <strong>UCS</strong> that triggers violent nausea, flushing, pounding headache and vomiting (<strong>UCR</strong>). After repeated pairings under clinical supervision, the smell and taste of alcohol become a <strong>CS</strong> triggering conditioned nausea and revulsion (<strong>CR</strong>).</li>
<li><strong>Rapid smoking and covert sensitisation:</strong> For smoking, clients puff every six seconds in a closed room until throat irritation and dizziness associate cigarettes with revulsion; in <em>covert sensitisation</em> (Cautela, 1967), clients vividly <em>imagine</em> the addictive act paired with graphic scenes of nausea, avoiding physical medical risk!</li>
</ul>
<h4>Evaluating Systematic Desensitisation & Aversion Therapy (Effectiveness and Ethics)</h4>
<ul>
<li><strong>SD Effectiveness (Very High for Specific Phobias):</strong> Gilroy et al. (2000) followed 42 spider-phobia patients treated in just three 45-minute SD sessions; both at 3 months and <strong>33 months later</strong>, the SD group was significantly less fearful than a relaxation-only control group, with <strong>no symptom substitution</strong>! McGrath et al. (1990) confirmed roughly <strong>75%</strong> of patients with specific phobias (spiders, flying, needles) improve clinically, and <em>in vivo</em> exposure outperforms imagined <em>in vitro</em> exposure (Menzies and Clarke, 1993). However, SD is less effective for complex diffuse disorders like social phobia or agoraphobia where irrational cognitive beliefs drive distress.</li>
<li><strong>SD Ethical Strengths:</strong> Because the client co-authors the hierarchy and controls the pace at every rung, SD is collaborative, low-distress and enjoys low drop-out rates compared with flooding.</li>
<li><strong>Aversion Therapy Effectiveness & Ethics:</strong> Short-term abstinence can improve while supervised (Jørgensen et al., 2011 meta-analysis showed supervised disulfiram outperformed unsupervised), yet long-term <strong>relapse rates are high</strong> once patients stop taking the emetic tablet in daily life because they cognitively know drinking without Antabuse will not make them sick! Ethically, deliberately inducing vomiting or pain clashes sharply with <em>protection from harm</em>, and historical misuse of electric-shock aversion therapy to attempt "conversion" of gay men in the mid-twentieth century stands as one of psychology's gravest human-rights abuses (leading to professional bans on conversion practices).</li>
</ul>`
  },

  {
    order: 8,
    title: 'Classic Evidence: Watson and Rayner (1920) "Little Albert" Context and Procedure',
    content: String.raw`<p>Your compulsory WJEC Unit 1 classic study for the behaviourist approach is <strong>John B. Watson and Rosalie Rayner (1920)</strong>: <em>Conditioned emotional reactions</em>, universally known as the study of <strong>"Little Albert"</strong>.</p>
<h4>Background and Three Specific Aims</h4>
<p>Freudians claimed phobias (like Little Hans fear of horses) were complex symbolic outlets for unconscious Oedipal conflicts. Watson and Rayner set out at Johns Hopkins University to prove empirically that human phobias are straightforward <strong>classically conditioned emotional responses</strong>. Specifically, they asked three questions:</p>
<ol>
<li>Can an infant be classically conditioned to fear an animal that appears simultaneously with a loud fear-inducing sound?</li>
<li>Will such conditioned fear <strong>generalise</strong> (transfer) to other similar furry objects and animals?</li>
<li>Will the conditioned fear <strong>persist over time</strong>, and (if persistent) could laboratory methods remove it?</li>
</ol>
<h4>Participant and Pre-Conditioning Baseline Screening (Age ~9 Months)</h4>
<p><strong>"Albert B."</strong> was the healthy, stolid, phlegmatic infant son of a wet-nurse working at the Harriet Lane Home for Invalid Children. At roughly <strong>8 months 26 days</strong>, Watson and Rayner conducted baseline emotional screening: Albert was shown a <strong>white laboratory rat, a rabbit, a dog, a monkey, masks with and without hair, cotton wool and burning newspaper</strong>. Albert showed <strong>zero fear</strong> toward any of them, reaching out curiously to touch them! Separately, Watson struck a <strong>four-foot suspended steel bar ($1.2\text{ m}$ long)</strong> with a carpenter's hammer right behind Albert's head: Albert startled violently, gasped, trembled and burst into tears—identifying a reliable innate <strong>UCS $\rightarrow$ UCR</strong>.</p>
` + figure(
      'as-psych-l3-p8-albert-method.png',
      'Three-stage 2D textbook diagram of Watson and Rayner (1920) Procedure: 1. Baseline (~9 Months: White Rat NS No Fear; Loud Steel Bar UCS Fear) -> 2. Acquisition (11 Months: 7 Pairings of Rat + Loud Bar) -> 3. Conditioned Phobia (White Rat Alone CS: Crying CR).',
      'Conditioning emotional fear in Little Albert across baseline screening, joint acquisition trials and conditioned phobia emergence.'
    ) + String.raw`<h4>Conditioning Procedure (Starting at 11 Months 3 Days)</h4>
<ul>
<li><strong>Session 1 (11 months 3 days, 2 pairings):</strong> The white rat (NS) was placed near Albert; the instant his hand touched the rat's fur, the steel bar was struck loudly behind him (UCS). Albert jumped violently and buried his face in the mattress, though he did not yet cry. On the second pairing, he jumped and whimpered. Watson paused for one week so as not to "disturb the child too seriously".</li>
<li><strong>Session 2 (11 months 10 days, 5 further pairings = 7 pairings total):</strong> Presented with the rat alone first, Albert stared warily and pulled his hand back. Five more joint rat + loud-bar pairings (plus solo test presentations) were administered. By trial 8, the instant the <strong>white rat (now CS)</strong> appeared <strong>alone without any noise</strong>, Albert cried immediately, turned sharply to the left and crawled away so rapidly they barely caught him before he tumbled off the table (<strong>Conditioned Response, CR</strong>)!</li>
</ul>` + checkpoint(
      'Why did Watson and Rayner (1920) expose Little Albert to the white rat, rabbit, dog, cotton wool and burning newspaper at nine months BEFORE striking the steel bar?',
      [
        { label: 'To teach Albert systematic desensitisation relaxation techniques', correct: false, feedback: 'Not quite. Systematic desensitisation was developed 38 years later by Wolpe (1958), and Watson and Rayner never desensitised Albert.' },
        { label: 'To establish an objective baseline proving Albert had no pre-existing innate fear of those stimuli before conditioning began', correct: true, feedback: 'Spot on! Demonstrating zero fear at baseline proved that Albert subsequent terror of the white rat and furry objects was newly acquired through classical conditioning rather than pre-existing.' },
        { label: 'To test Albert verbal IQ using the Binet intelligence scale', correct: false, feedback: 'Not quite. Binet IQ testing was used on older children in Bowlby (1944); nine-month-old Albert was pre-verbal.' },
        { label: 'To measure Albert prefrontal cortex glucose uptake with FDG-PET', correct: false, feedback: 'Not quite. FDG-PET scanning belongs to Raine et al. (1997).' }
      ]
    )
  },

  {
    order: 9,
    title: 'Watson and Rayner (1920): Generalisation, Persistence and Conclusions',
    content: String.raw`<p>Track carefully what happened at each follow-up session—these exact timelines and test objects distinguish full-mark answers.</p>
` + figure(
      'as-psych-l3-p9-albert-gen.png',
      '2D textbook diagram of Little Albert Generalisation and Control: Generalised Fear Stimuli (Live White Rabbit, Furry Dog, Sealskin Fur Coat, Bearded Santa Mask) contrasted with Control and Persistence (Wooden Blocks: Calm Play; Fear Tested at 31 Days).',
      'Stimulus generalisation to white furry objects alongside the crucial wooden-blocks baseline control check.'
    ) + String.raw`<h4>1. Five Days Later (11 Months 15 Days): Testing Stimulus Generalisation</h4>
<ul>
<li><strong>Wooden blocks (control check!):</strong> Albert smiled, cooed and played happily with his wooden blocks as usual—proving he had not simply become afraid of the testing room or the researchers!</li>
<li><strong>White rat alone:</strong> Immediate whimpering, turning away and crawling off.</li>
<li><strong>Live rabbit (never paired with noise!):</strong> Strong negative reaction—Albert burst into tears, buried his face in the mattress and crawled away!</li>
<li><strong>Furry dog:</strong> Not quite as violent as the rabbit, yet Albert shrank back and cried when the dog approached his head.</li>
<li><strong>Fur sealskin coat:</strong> Turned left, fretted and crawled away.</li>
<li><strong>Cotton wool in paper:</strong> Kicked it away with his feet, refusing to touch it with his hands (though later fingered the paper).</li>
<li><strong>Watson hair vs observers hair & Santa Claus mask:</strong> Played curiously with Watson hair, showed mild negative reaction to observers' hair, and withdrew crying from a bearded <strong>Santa Claus mask</strong>!</li>
</ul>
<h4>2. Change of Context (11 Months 20 Days) & One-Month Persistence (12 Months 21 Days)</h4>
<p>After two "freshening" pairings (rat + bar, rabbit + bar, dog + bar) and moving Albert to a <strong>brightly lit lecture hall</strong> in front of four observers to check whether fear transferred outside the small dark lab room, fear persisted (though slightly weaker until refreshed). Finally, after a <strong>31-day break</strong> with zero conditioning, at <strong>12 months 21 days</strong> Albert still whimpered, withdrew or cried at the Santa mask, fur coat, rat, rabbit and dog—though less intensely than a month earlier. That very day, Albert's mother removed him from the hospital, so Watson and Rayner <strong>never deconditioned (extinguished) his fear</strong>.</p>
<h4>Conclusions</h4>
<p>Watson and Rayner concluded that (1) intense human emotional phobias can be conditioned rapidly in just seven pairings, (2) conditioned fear <strong>generalises</strong> across visually and tactilely similar furry stimuli, (3) conditioned emotional responses endure for at least a month (mocking Freudians who would claim twenty years later that an adult's fur-coat phobia reflected a sexual dream at age three!), and (4) wooden-block control trials confirmed stimulus discrimination rather than general room distress.</p>` +
    practice(
      'Why was presenting wooden blocks between furry stimuli a crucial methodological strength in Watson and Rayner (1920)?',
      '<p>Presenting Albert familiar wooden blocks acted as an essential baseline control check on every test day: because Albert immediately smiled, reached out and played cheerfully with the blocks between exposures to the rat and rabbit, Watson and Rayner proved that his crying was a specific conditioned fear generalised to white/furry stimuli rather than general fatigue, hunger, illness or fear of the experimental room and researchers.</p>'
    )
  },

  {
    order: 10,
    title: 'Evaluating Watson and Rayner (1920): Methodology, Ethics and Social Implications',
    content: String.raw`<p>Few studies in psychology offer richer evaluation material than Little Albert. Balance its experimental innovations against glaring methodological flaws and ethical breaches.</p>
` + figure(
      'as-psych-l3-p10-albert-eval.png',
      'Four-card 2D textbook grid Evaluating Watson and Rayner (1920): 1. Single Infant N=1 (Low Population Validity), 2. Freshening Confound (Extra Noise Trials Added), 3. Severe Ethical Harm (Phobia Never Extinguished), and 4. Real-World Legacy (Therapy and Advertising).',
      'Key methodological, ethical and applied evaluation points for Watson and Rayner (1920).'
    ) + String.raw`<h4>1. Methodological Evaluation</h4>
<ul>
<li><strong>Single-case idiographic sample ($N = 1$):</strong> Studying one infant chosen specifically because he was unusually calm and stolid prevents confident population generalisation—and archival detective work by Hall Beck et al. (2009) and Fridlund et al. (2012) suggested "Albert B." may have been Douglas Merritte, an infant who suffered congenital neurological illness (hydrocephalus) and died at age six (though Powell et al., 2014 alternatively identified William Albert Barger, who lived to 87 and disliked dogs!), further questioning whether Albert was a "normal" infant.</li>
<li><strong>Confounding "freshening" trials and thumb-sucking interference:</strong> Whenever Albert popped his thumb into his mouth, he became impervious to fear—so Watson and Rayner repeatedly pulled his thumb out! Worse still, they administered extra "re-conditioning" noise pairings at 11 months 20 days before testing one-month persistence, confounding whether the original conditioning truly lasted a month on its own!</li>
<li><strong>Subjective unstandardised measurement and replication failures:</strong> "Fear" was judged qualitatively by Watson and Rayner themselves (no blind raters, no heart-rate or cortisol measures), and later researchers (Valentine, 1930; English, 1929) failed to condition infants to fear wooden blocks, opera glasses or curtains—supporting Seligman (1971) <strong>biological preparedness</strong> (animals are evolutionarily prepared fear targets; wooden ducks are not!).</li>
</ul>
<h4>2. Ethical Breaches and Social Implications</h4>
<ul>
<li><strong>Severe breach of protection from psychological harm and failure to debrief/reverse:</strong> Watson and Rayner deliberately manufactured terrifying distress in a defenceless infant, knew a month in advance that Albert's mother would leave the hospital, yet still spent the final month testing persistence rather than extinguishing the phobia! (Mary Cover Jones, 1924 later demonstrated successful deconditioning on three-year-old "Little Peter" by pairing a feared rabbit with favourite snacks at a safe distance—the direct forerunner of systematic desensitisation!)</li>
<li><strong>Social implications:</strong> Beneficently, proving phobias can be learned paved the way for Mary Cover Jones (1924) and Wolpe (1958) exposure therapies. Darker still, John B. Watson left academia months later for Madison Avenue advertising agency J. Walter Thompson, applying classical emotional conditioning to pair consumer brands (coffee, cosmetics, cigarettes) with prestige, fear and romance—launching modern emotional advertising!</li>
</ul>` + checkpoint(
      'Why did Valentine (1930) failure to condition an infant to fear wooden opera glasses challenge Watson extreme blank-slate claim?',
      [
        { label: 'It showed infants cannot hear loud noises before age two', correct: false, feedback: 'Not quite. Infants startle reflexively at loud noises from birth, just as Little Albert did.' },
        { label: 'It supported biological preparedness (Seligman, 1971): humans are evolutionarily primed to acquire fears of ancestral threats like animals far more readily than neutral artefacts', correct: true, feedback: 'Exactly right! If humans were a totally blank slate, any neutral stimulus (wooden blocks, curtains, rats) should condition equally easily; the fact that animals condition rapidly while wooden objects resist conditioning points to evolved biological preparedness.' },
        { label: 'It proved Little Albert actually had an Oedipus complex', correct: false, feedback: 'Not quite. Valentine was testing classical conditioning selectivity, not Freudian psychosexual complexes.' },
        { label: 'It showed operant positive reinforcement decreases behaviour', correct: false, feedback: 'Not quite. Positive reinforcement increases behaviour, and Valentine tested classical fear conditioning.' }
      ]
    )
  },

  {
    order: 11,
    title: 'Evaluating the Behaviourist Approach as a Whole',
    content: String.raw`<p>Evaluate the behaviourist approach systematically across scientific credibility, clinical utility and conceptual blind spots.</p>
` + figure(
      'as-psych-l3-p11-eval.png',
      '2D textbook comparison diagram Evaluating the Behaviourist Approach: Major Strengths (Controlled Lab Science, 75% Phobia Cure Rate, Observable Replication) versus Major Weaknesses (Ignores Mental Processes, Hard Environmental Determinism, Over-Reliance on Animals).',
      'Weighing experimental objectivity and phobia-cure efficacy against mechanistic reductionism and hard environmental determinism.'
    ) + String.raw`<h4>Major Strengths of the Behaviourist Approach</h4>
<ul>
<li><strong>Transformed psychology into a rigorous experimental science:</strong> By operationalising environmental stimuli (IV) and observable responses (DV) in controlled laboratories, behaviourism eliminated subjective introspection, enabled independent replication and established high internal validity.</li>
<li><strong>Highly effective real-world applications:</strong> Systematic desensitisation cures ~75% of specific phobias quickly; operant token economies structure classrooms, psychiatric rehabilitation and Applied Behaviour Analysis (ABA) for autism; and variable-ratio schedules explain compulsive slot-machine gambling.</li>
</ul>
<h4>Major Weaknesses of the Behaviourist Approach</h4>
<ul>
<li><strong>Environmental reductionism and ignoring internal mental processes:</strong> Reducing complex human language, creativity and problem-solving to mechanical stimulus-response chains ignores attention, memory schemas and conscious appraisal. Even Albert Bandura (1961) <strong>Social Learning Theory</strong> proved children acquire novel aggression simply by <em>observing</em> a role model (vicarious learning) without receiving a single direct reward themselves!</li>
<li><strong>Environmental (hard) determinism:</strong> Skinner (1971), in <em>Beyond Freedom and Dignity</em>, dismissed free will as an illusion, claiming every human choice is determined by past reinforcement history—undermining personal moral responsibility.</li>
<li><strong>Over-extrapolation from caged animals to humans:</strong> Unlike rats in a Skinner box, humans possess complex propositional language, cultural norms, self-reflection and moral values, limiting generalisability from animal lever-pressing to human social life.</li>
<li><strong>Neglect of nature (genetics and neurobiology):</strong> Twin studies and Seligman biological preparedness prove we are not born blank slates; innate temperament and neurochemistry constrain what conditioning can achieve.</li>
</ul>`
  },

  {
    order: 12,
    title: 'Comparing the Behaviourist Approach Across Unit 1',
    content: String.raw`<p>Practise pairing Behaviourism cleanly against any other Unit 1 approach:</p>` +
    figure(
      'as-psych-approaches-spectrum.png',
      '2D textbook spectrum placing all five WJEC Unit 1 psychological approaches along the Scientific Rigour continuum from Objective Lab Science (Biological, Behaviourist, Cognitive) through Positive Psychology to Subjective Clinical Interpretation (Psychodynamic).',
      'Locating Behaviourism alongside Biological, Cognitive, Positive and Psychodynamic psychology on scientific rigour and methodology.'
    ) + String.raw`
<ul>
<li><strong>Behaviourist vs Biological:</strong> <em>Similarity:</em> Both are deterministic, reductionist and fiercely committed to objective experimental science (and both use animal models!). <em>Difference:</em> Extreme <strong>nurture</strong> (blank slate conditioning) vs <strong>nature</strong> (genes, brain lobes, neurotransmitters), and behavioural exposure therapy vs physical drugs/psychosurgery.</li>
<li><strong>Behaviourist vs Cognitive:</strong> <em>Similarity:</em> Both use controlled laboratory experiments and combine harmoniously in modern <strong>Cognitive Behavioural Therapy (CBT)</strong>! <em>Difference:</em> Behaviourism treats the mind as an unscientific "black box" (S $\rightarrow$ R), whereas Cognitive psychology places internal mental mediation (S $\rightarrow$ O $\rightarrow$ R: schemas, memory reconstruction) at centre stage, adopting soft rather than hard determinism.</li>
<li><strong>Behaviourist vs Psychodynamic:</strong> <em>Similarity:</em> Both are deterministic and view childhood learning/experience as formative. <em>Difference:</em> Observable lab measurement and symptom-focused counter-conditioning vs unfalsifiable unconscious case studies and lengthy dream/transference insight.</li>
<li><strong>Behaviourist vs Positive:</strong> Deterministic control via external contingencies and curing learned maladaptive habits vs conscious free will, intrinsic motivation and cultivating authentic human flourishing.</li>
</ul>`
  },

  {
    order: 13,
    title: 'Worked Clinical Scenario: Designing a Systematic Desensitisation Programme',
    content: String.raw`<p>WJEC examiners love practical therapy-design scenarios. Read the scenario below and inspect how each step earns credit.</p>` +
    callout('case', 'Scenario:', 'Niamh, aged 19, developed an intense phobia of dogs after being knocked over and barked at by an Alsatian when she was seven. She crosses busy roads to avoid dog walkers and has declined a summer job in a park cafe. Explain how a behaviourist would account for Niamh phobia and design a systematic desensitisation programme to treat her.') +
    String.raw`<h4>1. Two-Process Behaviourist Formulation (Mowrer, 1960)</h4>
<ul>
<li><strong>Acquisition via classical conditioning:</strong> At age seven, dogs were initially a Neutral Stimulus (NS). Being knocked down and barked at loudly acted as an Unconditioned Stimulus (UCS) eliciting automatic terror and adrenaline (UCR). Through single-trial traumatic pairing, dogs became a Conditioned Stimulus (CS) triggering conditioned panic (CR), which generalised to all dog breeds.</li>
<li><strong>Maintenance via operant negative reinforcement:</strong> Every time Niamh crosses the road or turns down the park job, she escapes unpleasant anxiety. That immediate relief <strong>negatively reinforces</strong> avoidance, preventing natural extinction because she never stays near calm dogs long enough to learn they are harmless.</li>
</ul>
` + figure(
      'as-psych-l3-p13-hierarchy.png',
      'Five-rung 2D textbook ladder of a Graded Dog-Phobia Hierarchy rising from Step 1 (15): Puppy Photograph, Step 2 (35): Silent Dog Video, Step 3 (55): Calm Spaniel at 15m, Step 4 (80): Leashed Alsatian at 1m, up to Step 5 (100): Stroking Calm Dog.',
      'Worked collaborative anxiety hierarchy for Niamh dog phobia: relaxation must completely inhibit anxiety at each rung before advancing.'
    ) + String.raw`<h4>2. Tailored Three-Stage Systematic Desensitisation Plan</h4>
<ol>
<li><strong>Relaxation training:</strong> Teach Niamh diaphragmatic slow breathing and Progressive Muscle Relaxation until she can lower her heart rate reliably.</li>
<li><strong>Collaborative anxiety hierarchy (0 to 100):</strong> Step 1 (15): looking at a photograph of a small puppy; Step 2 (35): watching a silent video clip of a Labrador; Step 3 (55): standing $15\text{ metres}$ from a calm, leashed spaniel behind a fence; Step 4 (80): standing $1\text{ metre}$ from a calm leashed Alsatian with a handler; Step 5 (100): gently stroking the calm Alsatian's back.</li>
<li><strong>Graded <em>in vivo</em> counter-conditioning:</strong> Practise relaxation at Step 1 until anxiety drops to zero (reciprocal inhibition), advancing one rung only when fully relaxed until calm replaces panic at Step 5.</li>
</ol>` +
    practice(
      'Explain why an ethical therapist would recommend systematic desensitisation rather than aversion therapy for Niamh.',
      '<p>First, functionally, aversion therapy is designed to <em>reduce an unwanted pleasurable habit</em> (such as alcohol misuse) by pairing it with nausea, whereas Niamh needs to <em>reduce an unwanted fear response</em> so she can work calmly around dogs—which requires counter-conditioning relaxation via systematic desensitisation. Second, ethically, systematic desensitisation empowers Niamh to co-design her hierarchy and progress at her own pace with minimal distress, whereas aversion therapy deliberately inflicts unpleasant physical sickness.</p>'
    )
  },

  {
    order: 14,
    title: 'WJEC Unit 1 Worked Exam Question on Behaviourist Evaluation',
    content: String.raw`<p>Review how to structure a balanced 10-mark evaluation of the behaviourist approach with integrated comparison.</p>` +
    callout('case', 'Exam-Style Question (10 marks):', 'Evaluate the behaviourist approach in psychology, comparing it with at least one other approach you have studied. [10 marks]') +
    String.raw`<h4>Model Full-Mark Response [10/10]</h4>
<p>A decisive strength of the behaviourist approach is that it established psychology as an objective, falsifiable experimental science. By rejecting unobservable introspection and operationalising environmental stimuli and behavioural responses in controlled laboratory settings—such as Skinner operant chambers and Watson and Rayner (1920) baseline and wooden-block control checks—behaviourism achieved high internal validity and replicability. This contrasts starkly with the <strong>psychodynamic approach</strong>, which relies on subjective, idiographic clinical case studies and unfalsifiable constructs like the unconscious Id (Popper, 1959). Furthermore, behaviourist principles have yielded rapid, cost-effective therapies: Gilroy et al. (2000) and McGrath et al. (1990) demonstrated that systematic desensitisation cures around 75% of specific phobias without requiring years of expensive psychoanalysis or risking the chemical side effects of <strong>biological</strong> drug therapy.</p>
<p>However, behaviourism suffers from severe <strong>environmental reductionism</strong> by treating the mind as an empty "black box". Unlike the <strong>cognitive approach</strong>—which demonstrates that internal schemas and appraisals mediate between stimulus and response—behaviourism cannot easily explain why people acquire phobias or skills vicariously without direct reinforcement (Bandura, 1961) or why aversion therapy relapses once patients consciously realise they have stopped taking disulfiram. Moreover, Watson extreme <em>tabula rasa</em> claim ignores innate <strong>biological</strong> constraints such as genetics, neurotransmitters and evolutionary preparedness (Seligman, 1971), while Skinner hard environmental determinism denies the conscious free will and personal agency championed by the <strong>positive approach</strong>.</p>`
  },

  {
    order: 15,
    title: 'Lesson 3 Retrieval Summary and Bridge to the Cognitive Approach',
    content: String.raw`<p>Three Unit 1 approaches down! Lock in your Lesson 3 retrieval summary before stepping inside the mind in Lesson 4 (The Cognitive Approach):</p>
<ul>
<li><strong>Three Core Assumptions:</strong> (1) <em>Blank slate (tabula rasa)</em> at birth, (2) <em>Conditioning</em>: classical conditioning (Pavlov: UCS, UCR, NS, CS, CR, extinction, spontaneous recovery, generalisation, discrimination) & operant conditioning (Skinner: positive reinforcement, negative reinforcement, punishment, variable-ratio schedules), and (3) <em>Animal-human continuity</em> justifying controlled animal lab experiments.</li>
<li><strong>Relationship Formation:</strong> Byrne and Clore (1970) Reward-Affect Model; Griffitt and Veitch (1971) room temperature classical association + operant positive/negative reinforcement of warm reciprocity.</li>
<li><strong>Therapies:</strong> <em>Systematic desensitisation</em> (Wolpe, 1958: PMR relaxation, fear hierarchy, graded exposure via reciprocal inhibition; ~75% specific phobia success, ethical collaboration) and <em>Aversion therapy</em> (disulfiram/Antabuse or covert sensitisation pairing habit with nausea; high relapse once unsupervised & severe ethical harm concerns).</li>
<li><strong>Classic Study:</strong> <strong>Watson and Rayner (1920)</strong>: Little Albert (baseline at ~9m, 7 rat + steel-bar pairings at 11m, generalisation at +5 days to rabbit, dog, sealskin coat, Santa mask while playing happily with wooden blocks, persistence at +31 days, never deconditioned); $N=1$, thumb-sucking & "freshening" confounds, severe harm breach & advertising/therapy legacy.</li>
</ul>` + checkpoint(
      'Final Lesson 3 mastery check: Which critique highlights a methodological flaw INSIDE Watson and Rayner (1920) claim that conditioned fear persisted for one full month?',
      [
        { label: 'They administered extra "freshening" pairings of the loud bar with the rat, rabbit and dog ten days after initial conditioning, confounding pure persistence', correct: true, feedback: 'Top-grade methodological precision! Those extra re-conditioning trials at 11 months 20 days meant the 31-day test did not measure unassisted persistence of the original seven pairings alone.' },
        { label: 'They accidentally cured Albert phobia on day two using chocolate rewards', correct: false, feedback: 'Not quite. Mary Cover Jones (1924) later used food counter-conditioning with Little Peter; Little Albert left the hospital without ever being deconditioned.' },
        { label: 'Albert was terrified of the white rat before they ever struck the steel bar', correct: false, feedback: 'Not quite. Baseline screening at nine months showed Albert reached out calmly toward the white rat with zero fear.' },
        { label: 'They tested 150 university undergraduates instead of an infant', correct: false, feedback: 'Not quite. 150 undergraduates was Experiment 2 of Loftus and Palmer (1974), which we meet next in Lesson 4!' }
      ]
    )
  }
];