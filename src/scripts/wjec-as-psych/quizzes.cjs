/*
 * 10 specification-aligned 10-question quizzes for WJEC AS Psychology (Units 1 and 2).
 * 100 questions total, each with 4 options, exact correct_answer index, and detailed mark-scheme explanation.
 * Zero em dashes.
 */
module.exports = [
  {
    order: 1,
    title: 'AS Unit 1 Quiz 1: The Biological Approach & Raine et al. (1997)',
    topic: 'AS Unit 1: Psychology: Past to Present',
    subtopic: 'The Biological Approach',
    description: 'Assess your mastery of evolutionary influences, brain localisation, synaptic transmission, drug therapy, psychosurgery and Raine, Buchsbaum and LaCasse (1997).',
    questions: [
      {
        question: 'Which structure of the brain acts as a thick bundle of nerve fibres connecting the left and right cerebral hemispheres, and showed reduced glucose metabolism in Raine et al. (1997)?',
        options: ['The occipital cortex', 'The corpus callosum', 'Broca\'s area', 'The cerebellum'],
        correct_answer: 1,
        explanation: 'The corpus callosum links the two cerebral hemispheres; Raine et al. (1997) found significantly lower glucose metabolism there in NGRI murderers, suggesting impaired inter-hemispheric regulation of emotion.'
      },
      {
        question: 'How do Selective Serotonin Reuptake Inhibitors (SSRIs) such as fluoxetine alter synaptic transmission?',
        options: [
          'They destroy postsynaptic dopamine D2 receptors permanently',
          'They block presynaptic reuptake transporters so serotonin remains active in the synaptic cleft for longer',
          'They prevent synaptic vesicles from fusing with the presynaptic membrane',
          'They lesion white-matter tracts in the anterior cingulate cortex'
        ],
        correct_answer: 1,
        explanation: 'SSRIs selectively block presynaptic serotonin reuptake transporter proteins, increasing serotonin availability in the synaptic cleft to stimulate postsynaptic receptors.'
      },
      {
        question: 'Why did Raine, Buchsbaum and LaCasse (1997) include six individuals with schizophrenia in their 41-person non-violent control group?',
        options: [
          'Because PET scanners only detect fluorodeoxyglucose in people with psychosis',
          'To match the six NGRI murderers diagnosed with schizophrenia and rule out psychosis as a confounding variable',
          'To test the effectiveness of typical antipsychotics during the Continuous Performance Task',
          'Because healthy volunteers refused to complete the 32-minute visual task'
        ],
        correct_answer: 1,
        explanation: 'Six of the 41 NGRI murderers had schizophrenia; matching controls on age, sex and schizophrenia diagnosis ensured metabolic differences reflected violent offending rather than schizophrenia.'
      },
      {
        question: 'According to Trivers (1972) Parental Investment Theory and Buss (1989) 37-culture study, why did ancestral females evolve stronger mate preferences for resource acquisition?',
        options: [
          'Because female gametes and nine months of gestation/lactation carry a much higher minimum obligatory biological investment per child',
          'Because males possess larger occipital lobes than females',
          'Because classical conditioning pairs wealth with loud noises',
          'Because females have zero dopamine receptors in the ventral tegmental area'
        ],
        correct_answer: 0,
        explanation: 'Anisogamy and nine months of pregnancy/lactation mean choosing an non-investing partner carried severe survival costs for ancestral women and their offspring in the EEA.'
      },
      {
        question: 'Which cortical finding was reported by Raine et al. (1997) when comparing 41 NGRI murderers with 41 matched controls?',
        options: [
          'Significantly higher glucose metabolism in the prefrontal cortex of murderers',
          'Significantly lower glucose metabolism in the prefrontal cortex and left angular gyrus, with no overall outer temporal lobe difference',
          'Complete absence of glucose uptake in the visual occipital cortex of murderers',
          'Significantly poorer hit-rate accuracy by murderers on the Continuous Performance Task'
        ],
        correct_answer: 1,
        explanation: 'Murderers had lower prefrontal and parietal/left angular gyrus glucose metabolism, no significant difference in outer temporal cortex or CPT task accuracy, and slightly higher occipital activity.'
      },
      {
        question: 'In Fisher et al. (2005) fMRI research on early romantic attraction, activation of which brain region and neurotransmitter drives intense reward focus and exhilaration?',
        options: [
          'GABA inhibition in the cerebellum',
          'Dopamine release from the ventral tegmental area (VTA) reward pathway',
          'Acetylcholine blockade in Wernicke\'s area',
          'Melatonin secretion from the pineal gland'
        ],
        correct_answer: 1,
        explanation: 'Viewing photographs of a beloved partner strongly activated dopaminergic neurones in the VTA and caudate nucleus, driving craving, focus and euphoria.'
      },
      {
        question: 'What did Dougherty et al. (2002) find when following 44 treatment-resistant OCD patients after modern stereotactic anterior cingulotomy?',
        options: [
          'Zero patients improved and all 44 developed severe aphasia',
          '32% achieved full clinical response and a further 14% partial response at ~32-month mean follow-up',
          '100% were permanently cured within 24 hours with zero ethical concerns',
          'Sugar-pill placebos outperformed surgery in a double-blind crossover'
        ],
        correct_answer: 1,
        explanation: 'Among severely ill OCD patients who had failed all prior drug and behavioural therapies, 32% showed full clinical response and 14% partial improvement, supporting last-resort stereotactic neurosurgery.'
      },
      {
        question: 'Why did Irving Kirsch et al. (2008) challenge routine prescription of SSRIs for mild-to-moderate depression?',
        options: [
          'Analysis of published and unpublished FDA trials suggested much of the clinical improvement in mild-to-moderate cases reflected an enhanced placebo effect',
          'SSRIs are illegal under the UK Mental Health Act',
          'SSRIs act only on motor neurones in the spinal cord',
          'SSRIs permanently cure depression after a single tablet'
        ],
        correct_answer: 0,
        explanation: 'Retrieving unpublished negative trials showed the drug-versus-placebo difference was small below severe depression thresholds.'
      },
      {
        question: 'Which statement accurately captures Adrian Raine own conclusion regarding brain abnormalities in violent offenders?',
        options: [
          'Low prefrontal metabolism makes murder 100% inevitable and removes all legal responsibility',
          'A network of cortical and subcortical dysfunctions creates a biological predisposition toward impulsive violence, interacting with social and psychological factors',
          'PET scans should be used at birth to detain potential offenders preventatively',
          'Premeditated cold-blooded killers have the lowest prefrontal activity of all offenders'
        ],
        correct_answer: 1,
        explanation: 'Raine stressed that neural abnormalities represent a vulnerability/predisposition rather than hard destiny, and later showed predatory planned killers actually have intact prefrontal activity.'
      },
      {
        question: 'Philosophically, how is the biological approach best characterised across the nature-nurture and determinism debates?',
        options: [
          'Extreme nurture and complete free will',
          'Nature-focused, biologically reductionist and biologically deterministic, while sharing positivist scientific methods with behaviourism',
          'Idiographic, unfalsifiable and reliant on dream symbolism',
          'Soft determinism rejecting all animal and laboratory research'
        ],
        correct_answer: 1,
        explanation: 'The biological approach emphasises inherited nature, reduces experience to physiological units (reductionism) and views behaviour as governed by biological causes (determinism) studied via objective lab methods.'
      }
    ]
  },

  {
    order: 2,
    title: 'AS Unit 1 Quiz 2: The Psychodynamic Approach & Bowlby (1944)',
    topic: 'AS Unit 1: Psychology: Past to Present',
    subtopic: 'The Psychodynamic Approach',
    description: 'Assess your mastery of the unconscious mind, ego defence mechanisms, tripartite personality, psychosexual stages, dream analysis and Bowlby (1944).',
    questions: [
      {
        question: 'According to Freud structural tripartite personality model, which component operates on the reality principle and mediates between instinctual urges and moral guilt?',
        options: ['The Id', 'The Ego', 'The Superego', 'The Preconscious'],
        correct_answer: 1,
        explanation: 'Developing around age 2, the Ego operates on the reality principle to satisfy Id impulses in realistic, socially acceptable ways without provoking overwhelming Superego guilt.'
      },
      {
        question: 'An office worker is shouted at unfairly by her manager, says nothing at work, and then goes home and shouts at her partner over an unwashed mug. Which ego defence mechanism is this?',
        options: ['Denial', 'Repression', 'Displacement', 'Condensation'],
        correct_answer: 2,
        explanation: 'Displacement redirects a hostile impulse away from a threatening target (the manager) onto a safer substitute target (the partner).'
      },
      {
        question: 'During which Freudian psychosexual stage do the Oedipus complex and identification with the same-sex parent occur?',
        options: ['Oral stage (0 to 1 year)', 'Anal stage (1 to 3 years)', 'Phallic stage (3 to 5/6 years)', 'Latency stage (6 years to puberty)'],
        correct_answer: 2,
        explanation: 'During the phallic stage (ages 3 to 5/6), unconscious rivalry with the same-sex parent is resolved via identification, forming the child Superego.'
      },
      {
        question: 'In Freudian dream analysis, what is the distinction between manifest content and latent content?',
        options: [
          'Manifest content is the disguised surface dream storyline remembered on waking; latent content is the underlying repressed unconscious wish or conflict',
          'Manifest content is unconscious childhood trauma; latent content is REM sleep eye movement',
          'Manifest content occurs only in children; latent content occurs only in adults',
          'They are identical terms for conscious daydreaming'
        ],
        correct_answer: 0,
        explanation: 'Dreamwork transforms threatening unconscious latent thoughts into symbolic surface manifest imagery so the Ego censor is not alarmed.'
      },
      {
        question: 'In John Bowlby (1944) study of 44 juvenile thieves and 44 clinic controls, how many thieves were diagnosed as "affectionless" and how many of those had suffered prolonged early maternal separation?',
        options: [
          '44 out of 44 affectionless; 22 separated (50%)',
          '14 out of 44 affectionless (vs 0 controls); 12 out of those 14 (86%) had suffered prolonged separation (vs 2/44 = 4.5% of controls)',
          '2 out of 44 affectionless; both raised continuously by their mothers',
          '30 out of 44 affectionless; 100% separated at birth'
        ],
        correct_answer: 1,
        explanation: '14/44 thieves (32%) were classified as affectionless psychopaths (compared with 0/44 controls), and 12 of those 14 (86%) had experienced prolonged maternal separation before age five.'
      },
      {
        question: 'Why was Bowlby (1944) diagnosis of "affectionless psychopathy" vulnerable to investigator bias?',
        options: [
          'Because Bowlby never met any of the children or mothers in person',
          'Because Bowlby personally conducted the psychiatric assessments while already knowing which children were thieves and their separation histories (non-blind diagnosis)',
          'Because Binet IQ tests cannot be used with British children',
          'Because all 88 children were under six months old'
        ],
        correct_answer: 1,
        explanation: 'Without blind diagnosis, Bowlby prior psychoanalytic expectation linking separation to affectionless delinquency could unconsciously influence borderline clinical judgements.'
      },
      {
        question: 'What crucial conceptual distinction did Sir Michael Rutter (1981) highlight as missing from Bowlby (1944) maternal deprivation conclusions?',
        options: [
          'The distinction between classical and operant conditioning',
          'The distinction between deprivation (losing an existing attachment) and privation (failing ever to form an attachment bond in institutional care)',
          'The distinction between cortical peel and subcortical box PET slices',
          'The distinction between nominal and ordinal data'
        ],
        correct_answer: 1,
        explanation: 'Rutter argued affectionless psychopathy primarily stems from complete privation (never forming a bond) rather than temporary separation where loving substitute care is available.'
      },
      {
        question: 'How does Hazan and Shaver (1987) "Love Quiz" apply psychodynamic attachment assumptions to adult romantic relationship formation?',
        options: [
          'Early infant-caregiver bonds construct an unconscious Internal Working Model that acts as a template predicting secure, avoidant or anxious adult romance',
          'Romantic partners choose each other solely by waist-to-hip ratio',
          'Adults only fall in love inside hot 34-degree rooms',
          'Consciously listing 16 life domains guarantees marital satisfaction'
        ],
        correct_answer: 0,
        explanation: 'Consistent with Bowlby continuity hypothesis, early caregiving shapes unconscious expectations of self-worth and partner trustworthiness in adult love.'
      },
      {
        question: 'In Foulkes group analysis psychotherapy, what therapeutic purpose does "transference" within the group serve?',
        options: [
          'It blocks serotonin reuptake across the group',
          'Clients unconsciously project unresolved childhood family feelings onto fellow group members and the conductor, allowing live interpersonal insight and working through',
          'It teaches progressive muscle relaxation for spider phobias',
          'It eliminates all discussion of emotions'
        ],
        correct_answer: 1,
        explanation: 'The small therapy group acts as a social microcosm ("hall of mirrors") resembling the client early family matrix, surfacing unconscious relational patterns safely.'
      },
      {
        question: 'Why did philosopher of science Karl Popper (1959) criticise the psychodynamic approach as pseudoscientific?',
        options: [
          'Because Freud conducted too many double-blind laboratory experiments',
          'Because unconscious concepts like reaction formation explain opposite behavioural outcomes equally easily, making predictions unfalsifiable',
          'Because psychodynamic psychologists deny the existence of childhood',
          'Because De Maat et al. (2009) found zero clinical improvement in therapy'
        ],
        correct_answer: 1,
        explanation: 'Genuine scientific theories must specify observable evidence capable of refuting them; unfalsifiable unconscious interpretations cannot be empirically disproved.'
      }
    ]
  },

  {
    order: 3,
    title: 'AS Unit 1 Quiz 3: The Behaviourist Approach & Watson and Rayner (1920)',
    topic: 'AS Unit 1: Psychology: Past to Present',
    subtopic: 'The Behaviourist Approach',
    description: 'Assess your mastery of tabula rasa, classical and operant conditioning, relationship reward-affect theory, systematic desensitisation, aversion therapy and Little Albert.',
    questions: [
      {
        question: 'What does the behaviourist assumption of "tabula rasa" claim about newborn human infants?',
        options: [
          'Infants are born with an unconscious Id and Oedipal rivalry',
          'Apart from a few basic survival reflexes, humans are born as a blank slate and acquire behaviour through environmental learning',
          'Personality is 80% fixed by inherited alleles at birth',
          'Infants possess fully formed adult cognitive schemas at birth'
        ],
        correct_answer: 1,
        explanation: 'Borrowed from empiricist John Locke, tabula rasa places behaviourism at the nurture end of the nature-nurture spectrum.'
      },
      {
        question: 'A teenager tidies his bedroom so that his mother stops nagging him, and as a result he tidies his bedroom more often in future. Which operant process is operating?',
        options: ['Positive reinforcement', 'Negative reinforcement', 'Positive punishment', 'Spontaneous recovery'],
        correct_answer: 1,
        explanation: 'Tidying removes an unpleasant stimulus (nagging), and that relief INCREASES the future frequency of bedroom-tidying: textbook negative reinforcement.'
      },
      {
        question: 'In Watson and Rayner (1920) conditioning of Little Albert, identify the Neutral Stimulus (NS), Unconditioned Stimulus (UCS) and Conditioned Response (CR) accurately:',
        options: [
          'NS = loud steel bar; UCS = white rat; CR = playing with wooden blocks',
          'NS = white rat before pairings; UCS = loud hammer strike on steel bar; CR = crying and crawling away from the white rat alone',
          'NS = Santa Claus mask; UCS = cotton wool; CR = thumb sucking',
          'NS = hospital room; UCS = rabbit; CR = salivation'
        ],
        correct_answer: 1,
        explanation: 'At baseline the white rat (NS) caused zero fear, whereas striking the steel bar (UCS) innately caused startle/crying (UCR); after 7 pairings, the rat alone (CS) triggered fear (CR).'
      },
      {
        question: 'Five days after conditioning Little Albert to fear the white rat, why did Watson and Rayner present Albert with his wooden blocks between tests with the rabbit, dog and sealskin coat?',
        options: [
          'To extinguish his fear of animals using counter-conditioning',
          'As a control check confirming Albert played happily with neutral objects, proving fear had specifically generalised to furry stimuli rather than the room itself',
          'To test Piagetian object permanence',
          'To punish Albert whenever he reached for fur'
        ],
        correct_answer: 1,
        explanation: 'Smiling and playing calmly with blocks proved stimulus discrimination and ruled out general room distress or fatigue as explanations for his crying at the rabbit and dog.'
      },
      {
        question: 'How does Byrne and Clore (1970) Reward-Affect Model explain initial romantic attraction using classical conditioning?',
        options: [
          'A new person (NS) repeatedly encountered alongside pleasant events/music/food (UCS) that evoke positive affect (UCR) becomes a CS evoking warm attraction (CR)',
          'Partners consciously compare 16 domains on the Quality of Life Inventory',
          'Unconscious transference projects maternal traits onto strangers',
          'Oxytocin blocks reuptake in the occipital cortex'
        ],
        correct_answer: 0,
        explanation: 'Supported by Griffitt and Veitch (1971) room-temperature study, neutral strangers paired with pleasant affect become classically associated with positive feelings.'
      },
      {
        question: 'What are the three core components of Wolpe (1958) Systematic Desensitisation for treating specific phobias?',
        options: [
          'Free association, dreamwork analysis and group transference',
          'Progressive muscle relaxation training, constructing a graded anxiety hierarchy, and gradual step-by-step exposure using reciprocal inhibition',
          'Taking disulfiram tablets, drinking alcohol and experiencing conditioned nausea',
          'Thought diaries, Socratic questioning and disputing irrational "musts"'
        ],
        correct_answer: 1,
        explanation: 'Wolpe combined deep parasympathetic relaxation with graded exposure up a client-designed fear hierarchy so relaxation reciprocally inhibits anxiety.'
      },
      {
        question: 'Why does chemical aversion therapy (such as disulfiram/Antabuse for alcohol dependence) often suffer from high long-term relapse rates?',
        options: [
          'Because disulfiram produces intense euphoria when mixed with alcohol',
          'Because patients consciously know that once they stop taking the tablet outside supervision, drinking alcohol will no longer trigger nausea',
          'Because classical conditioning never works in adult humans',
          'Because Antabuse permanently cures underlying depression and social isolation'
        ],
        correct_answer: 1,
        explanation: 'Cognitive awareness overrides simple classical association once unsupervised patients skip their emetic medication, and underlying stressors remain untreated.'
      },
      {
        question: 'Which methodological flaw undermines Watson and Rayner (1920) claim that Albert seven original conditioning trials persisted unaided for a full 31 days?',
        options: [
          'They administered extra "freshening" noise pairings with the rat, rabbit and dog at 11 months 20 days prior to the final month pause',
          'Albert never cried at the rabbit or Santa Claus mask',
          'Mary Cover Jones cured Albert halfway through week two',
          'They used 150 participants instead of one child'
        ],
        correct_answer: 0,
        explanation: 'Re-conditioning trials ten days after initial acquisition confounded pure persistence of the original seven pairings.'
      },
      {
        question: 'Which schedule of operant reinforcement produces the highest, steady response rate and the strongest resistance to extinction (explaining slot-machine gambling)?',
        options: ['Continuous reinforcement on every press', 'Variable-ratio partial reinforcement', 'Zero reinforcement from trial 1', 'Immediate extinction'],
        correct_answer: 1,
        explanation: 'Skinner showed unpredictable variable-ratio schedules keep organisms responding persistently because the very next response might deliver a reward.'
      },
      {
        question: 'How did Bandura (1961) Social Learning Theory expose a major limitation of strict radical behaviourism?',
        options: [
          'It proved children acquire novel behaviours vicariously through observation and cognitive mental representation without receiving direct personal reinforcement',
          'It proved phobias are 100% genetic from birth',
          'It showed systematic desensitisation causes Freudian symptom substitution',
          'It demonstrated rats cannot learn inside Skinner boxes'
        ],
        correct_answer: 0,
        explanation: 'Observational learning requires internal cognitive attention and memory retention between stimulus and response, challenging Skinner empty "black box" view.'
      }
    ]
  },

  {
    order: 4,
    title: 'AS Unit 1 Quiz 4: The Cognitive Approach & Loftus and Palmer (1974)',
    topic: 'AS Unit 1: Psychology: Past to Present',
    subtopic: 'The Cognitive Approach',
    description: 'Assess your mastery of the computer analogy, internal mental processes, schemas, Beck CBT, Ellis REBT and both experiments in Loftus and Palmer (1974).',
    questions: [
      {
        question: 'In the cognitive approach, what is a "schema" and why can it both help and distort human cognition?',
        options: [
          'A synaptic neurotransmitter that blocks pain receptors',
          'An organised mental packet of knowledge built from past experience that enables fast interpretation of complex input, yet can distort reconstructive memory to fit expectations',
          'An innate spinal reflex present only in infants under six months',
          'A list of 30 voltage switches on an obedience generator'
        ],
        correct_answer: 1,
        explanation: 'Illustrated by Bartlett (1932) and Brewer and Treyens (1981), schemas provide cognitive economy while introducing systematic stereotypes and memory reconstructions.'
      },
      {
        question: 'In Experiment 1 of Loftus and Palmer (1974), what were the mean speed estimates for the most intense verb ("smashed") versus the mildest verb ("contacted")?',
        options: ['55.2 mph versus 12.0 mph', '40.8 mph versus 31.8 mph', '32.0 mph versus 14.0 mph', '10.46 mph versus 8.00 mph'],
        correct_answer: 1,
        explanation: 'Across the five independent groups (n=9 each), mean estimates were: smashed (40.8 mph), collided (39.3), bumped (38.1), hit (34.0) and contacted (31.8 mph).'
      },
      {
        question: 'Why did Loftus and Palmer (1974) conduct Experiment 2 with 150 new participants asked "Did you see any broken glass?" one week later?',
        options: [
          'Because Experiment 1 found no significant difference between verbs',
          'To test whether the leading verb "smashed" genuinely altered the stored memory representation (schema reconstruction) rather than merely causing numerical response-bias guessing',
          'To test whether five-year-old children are more suggestible than university students',
          'To evaluate the four stages of the Geiselman Cognitive Interview'
        ],
        correct_answer: 1,
        explanation: 'Finding 32% (16/50) "Yes" in smashed vs 14% (7/50) in hit and 12% (6/50) in control one week later on a neutral Yes/No question supported genuine memory trace alteration.'
      },
      {
        question: 'What are the three elements of Aaron Beck (1967) Negative Cognitive Triad in depression?',
        options: [
          'Id, Ego and Superego',
          'Negative automatic beliefs about the Self, the World/Others, and the Future',
          'Input, Central Processing Unit and Output',
          'Activating Event, Belief and Consequence'
        ],
        correct_answer: 1,
        explanation: 'Beck identified automatic bleak schemas across Self ("worthless"), World ("hostile/demanding") and Future ("hopeless"), targeted via thought-catching and reality testing.'
      },
      {
        question: 'In Albert Ellis REBT (ABCDE model), what is the key difference between pragmatic disputing and empirical disputing?',
        options: [
          'Empirical disputing asks whether factual evidence supports the belief, whereas pragmatic disputing asks whether holding onto the rigid belief is practically helpful to the client',
          'Empirical disputing uses SSRIs, whereas pragmatic disputing uses dream diaries',
          'Pragmatic disputing is used only with toddlers',
          'There is no difference; Ellis banned questioning client beliefs'
        ],
        correct_answer: 0,
        explanation: 'REBT challenges rigid "musturbatory" beliefs empirically (facts), logically (sound reasoning) and pragmatically (practical usefulness).'
      },
      {
        question: 'How did Yuille and Cutshall (1986) challenge the ecological validity of Loftus and Palmer (1974)?',
        options: [
          'They showed university students never drive cars',
          'Real-life witnesses to an actual fatal gun-shop shooting in Vancouver maintained ~80% recall accuracy five months later and resisted leading questions',
          'They proved broken glass actually appeared in Loftus and Palmer film clip',
          'They showed CBT has higher relapse than SSRIs'
        ],
        correct_answer: 1,
        explanation: 'Real forensic trauma carries intense emotional salience and personal consequentiality absent from brief classroom driver-safety videos.'
      },
      {
        question: 'What did March et al. (2007) and Hollon et al. (2005) demonstrate regarding the clinical effectiveness of CBT for depression?',
        options: [
          'CBT matched fluoxetine (81% response; 86% combined) in adolescents and achieved significantly lower post-treatment relapse rates than discontinued antidepressants',
          'CBT took five years longer than psychoanalysis and had a 95% drop-out rate',
          'CBT worked only when paired with anterior cingulotomy',
          'CBT performed worse than waiting-list controls'
        ],
        correct_answer: 0,
        explanation: 'Because CBT equips clients with lifelong thought-testing and behavioural activation skills, benefits endure after sessions end.'
      },
      {
        question: 'Why is the cognitive approach described as adopting "soft determinism" rather than hard determinism?',
        options: [
          'It argues thoughts have zero connection to past experience or brain hardware',
          'It recognises that internal schemas and past inputs constrain automatic thoughts, yet affirms humans can consciously reflect, reality-test and choose alternative actions',
          'It claims genetics 100% dictate every thought before birth',
          'It denies that mental processes exist'
        ],
        correct_answer: 1,
        explanation: 'Soft determinism balances causal cognitive architecture with conscious executive agency, making collaborative CBT possible.'
      },
      {
        question: 'Which ethical critique is directed specifically at cognitive therapies like CBT and REBT when clients live in poverty, discrimination or abusive environments?',
        options: [
          'Irradiation from FDG-PET tracers',
          'Locating distress solely inside the client "irrational" internal appraisals risks blaming the victim and overlooking realistic external hardship ("depressive realism")',
          'Deliberately inducing chemical vomiting via disulfiram',
          'Implanting false Oedipal memories from infancy'
        ],
        correct_answer: 1,
        explanation: 'Alloy and Abramson (1979) and Simons et al. (1995) warn that bleak appraisals of genuinely oppressive circumstances are not always irrational cognitive distortions.'
      },
      {
        question: 'How does Thibaut and Kelley (1959) Social Exchange / Comparison Level framework apply cognitive information processing to relationship formation?',
        options: [
          'Individuals mentally compute expected relational rewards minus costs and compare the outcome against schema-based benchmarks of what they deserve (CL) and alternatives (CLalt)',
          'People marry whoever smells of ethanol in ripe fruit',
          'Couples rely exclusively on unconscious dream condensation',
          'Attraction is conditioned purely via loud noises'
        ],
        correct_answer: 0,
        explanation: 'Cognitive appraisal weighs relational profit against stored comparison schemas drawn from past experiences and cultural norms.'
      }
    ]
  },

  {
    order: 5,
    title: 'AS Unit 1 Quiz 5: The Positive Approach, Myers & Diener (1995) & Unit 1 Synthesis',
    topic: 'AS Unit 1: Psychology: Past to Present',
    subtopic: 'The Positive Approach',
    description: 'Assess your mastery of free will, authenticity of goodness, the good life, mindfulness, Quality of Life Therapy, Myers and Diener (1995) and five-approach comparisons.',
    questions: [
      {
        question: 'Which three components make up Seligman (2002) conception of "the good life" in positive psychology?',
        options: [
          'The Id Life, the Ego Life and the Superego Life',
          'The Pleasant Life (positive emotions), the Engaged Life (flow using signature strengths) and the Meaningful Life (serving a purpose beyond oneself)',
          'Wealth, Fame and Physical Attractiveness',
          'Classical Conditioning, Operant Conditioning and Extinction'
        ],
        correct_answer: 1,
        explanation: 'Seligman distinguished fleeting hedonic pleasure from deep eudaimonic flow engagement and service to higher meaning (later expanded into PERMA).'
      },
      {
        question: 'In Shelly Gable et al. (2004) positive relationship research, which response style to a partner good news ("capitalisation") uniquely predicted higher intimacy and relationship longevity?',
        options: [
          'Passive-constructive ("Nice one" while looking at a phone)',
          'Active-destructive (pointing out downsides immediately)',
          'Active-constructive (enthusiastic, authentic interest and shared celebration)',
          'Passive-destructive (changing the subject to oneself)'
        ],
        correct_answer: 2,
        explanation: 'Active-constructive responding amplifies shared positive emotion, validates strengths and builds lasting relational trust.'
      },
      {
        question: 'How does Mindfulness-Based Cognitive Therapy (MBCT) differ from traditional Beck CBT in handling negative thoughts?',
        options: [
          'MBCT cultivates non-judgemental present-moment breath awareness and "metacognitive decentering" (watching thoughts pass like clouds) rather than arguing with thought content',
          'MBCT uses disulfiram to induce nausea whenever a sad thought occurs',
          'MBCT requires five years of Freudian dream interpretation',
          'MBCT relies on stereotactic neurosurgery'
        ],
        correct_answer: 0,
        explanation: 'Rather than debating whether a bleak thought is true or false, mindfulness changes the client relationship to thoughts so rumination does not escalate into relapse.'
      },
      {
        question: 'In Frisch (2006) Quality of Life Therapy, what are the five pathways of the CASIO model used across the 16 QOLI life domains?',
        options: [
          'Conditioning, Amygdala, Schemas, Id, Occipital',
          'Circumstances, Attitude, Standards of fulfilment, Importance (re-prioritising), and Overall satisfaction in OTHER domains',
          'Consent, Anonymity, Safety, Integrity, Objectivity',
          'Cortex, Axon, Synapse, Ions, Oxytocin'
        ],
        correct_answer: 1,
        explanation: 'CASIO provides five practical levers to raise subjective well-being across 16 measured life domains even when one medical or life problem cannot immediately change.'
      },
      {
        question: 'In Myers and Diener (1995) "Who is happy?", how is Subjective Well-Being (SWB) operationalised?',
        options: [
          'Annual gross household income divided by age',
          'Frequent positive affect, infrequent negative affect, and a high cognitive judgement of global life satisfaction',
          'Absence of any DSM psychiatric diagnosis alone',
          'Resting prefrontal glucose metabolism on FDG-PET'
        ],
        correct_answer: 1,
        explanation: 'SWB combines emotional balance (high positive affect + low negative affect) with reflective global life satisfaction.'
      },
      {
        question: 'Which four inner personality traits did Myers and Diener (1995) consistently identify in happy individuals?',
        options: [
          'Introversion, defensive pessimism, external locus of control and perfectionism',
          'High self-esteem, personal control, optimism and extraversion',
          'High neuroticism, field dependence, compliance and authoritarianism',
          'Low empathy, sensation-seeking, impulsivity and dominance'
        ],
        correct_answer: 1,
        explanation: 'Alongside supportive close relationships/marriage, flow in work/leisure and faith, happy people consistently exhibited self-esteem, internal control, optimism and extraversion.'
      },
      {
        question: 'What did Myers and Diener (1995) conclude about age, gender and national wealth in relation to Subjective Well-Being?',
        options: [
          'Men and 20-year-olds are dramatically happier than women and 70-year-olds, and doubled US wealth doubled happiness',
          'Global SWB is broadly ~80% satisfied across adult age groups and nearly equal across genders, and doubled US real income (1957–1993) failed to raise the % "very happy" (35% to 32%)',
          'Only billionaires score above 50% life satisfaction',
          'Happiness drops linearly every decade after age 25'
        ],
        correct_answer: 1,
        explanation: 'Once basic survival needs are met, adaptation (the hedonic treadmill) means rising material wealth adds little to national happiness.'
      },
      {
        question: 'What did Kuyken et al. (2015) PREVENT trial (N = 424) demonstrate about 8-week MBCT on the NHS?',
        options: [
          'MBCT was completely ineffective compared with sugar pills',
          'MBCT was just as effective as maintenance antidepressant medication at preventing depressive relapse over two years in recurrent depression',
          'MBCT caused permanent memory loss in 70% of patients',
          'MBCT only worked for specific spider phobias'
        ],
        correct_answer: 1,
        explanation: 'Matching maintenance SSRIs (~44% vs 47% relapse) gave patients an empowering non-pharmacological option endorsed by NICE.'
      },
      {
        question: 'Across all five WJEC AS Unit 1 approaches, which statement accurately contrasts their stances on free will versus determinism?',
        options: [
          'All five approaches adopt hard biological determinism',
          'Biological, Psychodynamic and Behaviourist are hard-deterministic; Cognitive adopts soft determinism; Positive explicitly champions conscious free will',
          'Psychodynamic champions free will while Positive adopts hard environmental determinism',
          'Only Behaviourism acknowledges conscious free will'
        ],
        correct_answer: 1,
        explanation: 'That five-way determinism continuum is one of the sharpest comparative tools in WJEC AS Unit 1.'
      },
      {
        question: 'What ethical risk did Lindahl et al. (2017) and Farias and Wikholm (2015) identify in unscreened intensive mindfulness meditation?',
        options: [
          'Addiction to benzodiazepines',
          'In a minority (~5–8%) of participants—particularly trauma or psychosis survivors—prolonged silent meditation can trigger acute anxiety, flashbacks or dissociation',
          'Permanent destruction of Broca\'s area',
          'Increased vulnerability to the gambler\'s fallacy'
        ],
        correct_answer: 1,
        explanation: 'Ethical mindfulness delivery requires pre-screening for trauma/psychosis vulnerability and transparent informed consent regarding potential distress.'
      }
    ]
  },

  {
    order: 6,
    title: 'AS Unit 2 Quiz 6: Contemporary Debates 1 (Neuroscience, Caregiver & Conditioning)',
    topic: 'AS Unit 2 Section A: Contemporary Debates',
    subtopic: 'Neuroscience, Primary Caregiver and Conditioning Children',
    description: 'Assess your evaluation of both sides and ethical, social and economic implications across the biological, psychodynamic and behaviourist contemporary debates.',
    questions: [
      {
        question: 'How did Adrian Owen et al. (2006) demonstrate a major beneficent ethical breakthrough using functional MRI?',
        options: [
          'By detecting commercial lies in courtroom suspects with 100% accuracy',
          'By asking a patient diagnosed as vegetative to imagine playing tennis ("Yes") or walking around home ("No"), revealing intact conscious awareness and enabling communication',
          'By curing juvenile delinquency with prefrontal lobotomy',
          'By proving smart drugs raise IQ by 40 points safely in toddlers'
        ],
        correct_answer: 1,
        explanation: 'Owen et al. (2006) proved neuroimaging can protect autonomy, rehabilitation and end-of-life care for silent brain-injured patients.'
      },
      {
        question: 'Why does neuroethicist Martha Farah (2014) argue commercial fMRI lie detection poses serious scientific and ethical risks in criminal courts?',
        options: [
          'fMRI scanners emit lethal gamma radiation',
          'Lab card-lying lacks real courtroom ecological validity, simple physical/mental countermeasures easily spoof scans, and forced brain-reading invades mental privacy',
          'fMRI can only scan the cerebellum',
          'Juries ignore all scientific evidence in court'
        ],
        correct_answer: 1,
        explanation: 'Premature neurolaw risks wrongful convictions or acquittals while threatening cognitive liberty.'
      },
      {
        question: 'In the "mother as primary care-giver" debate, what did Schaffer and Emerson (1964) longitudinal study of 60 Glasgow infants discover?',
        options: [
          '100% of infants formed only one attachment exclusively to whoever fed them',
          'In 39% of families the primary attachment figure was NOT the person who fed/bathed the infant, and by 18 months 87% had multiple attachments (75% attached to their father)',
          'Daycare over 5 hours per week caused affectionless psychopathy in 86% of infants',
          'Fathers were biologically incapable of soothing four-month-old babies'
        ],
        correct_answer: 1,
        explanation: 'Sensitive playful responsiveness—not feeding or female sex—drove attachment, directly challenging strict maternal-only monotropy.'
      },
      {
        question: 'What did Tiffany Field (1978) and Abraham et al. (2014) demonstrate about primary-caregiver fathers?',
        options: [
          'Primary-caregiver fathers matched primary-caregiver mothers in sensitive facial imitation/soothing AND showed equivalent amygdala/STS caregiving brain activation and oxytocin levels',
          'Primary-caregiver fathers ignored infant distress signals unless a mother was present',
          'Children raised by primary-caregiver fathers had lower school grades at age 13',
          'Oxytocin only exists in biological mothers'
        ],
        correct_answer: 0,
        explanation: 'Both behavioural interaction filming (Field, 1978) and fMRI/hormonal assays in two-father families (Abraham et al., 2014) proved caregiving sensitivity adapts to the caregiving role.'
      },
      {
        question: 'How does Bengt-Erik Andersson (1992) Swedish longitudinal daycare study reconcile Belsky and Rovine (1988) concerns with economic workforce policy?',
        options: [
          'Andersson showed all daycare harms children regardless of staff training',
          'Andersson found infants entering high-quality, well-staffed Swedish nurseries before age one were MORE socially confident and academically successful, showing daycare QUALITY determines outcomes',
          'Andersson proved mothers should never engage in paid employment',
          'Andersson studied juvenile thieves in 1940s London'
        ],
        correct_answer: 1,
        explanation: 'Enabling dual-earner employment boosts household income and national GDP safely when governments invest in high-quality, low-ratio early-years childcare.'
      },
      {
        question: 'In the debate over conditioning children, what did Lepper, Greene and Nisbett (1973) "Good Player Award" drawing experiment reveal?',
        options: [
          'Expected extrinsic star-ribbon awards halved children subsequent unrewarded free-play drawing time (8.6% vs 16.7%) by eroding intrinsic motivation (overjustification effect)',
          'Star charts doubled intrinsic love of art permanently',
          'Surprise unexpected praise destroyed children ability to hold pens',
          'Token economies caused convulsive seizures'
        ],
        correct_answer: 0,
        explanation: 'Promising tangible extrinsic bribes shifts a child self-perception from intrinsic joy ("I love drawing") to external control ("I draw only for prizes").'
      },
      {
        question: 'Which evidence is strongest on the side SUPPORTING structured operant conditioning techniques for children?',
        options: [
          'Watson and Rayner terrifying Little Albert with a steel bar',
          'Classroom token economies (O\'Leary & Drabman, 1971), NICE-recommended Parent Management Training saving £70k–£225k in conduct-disorder costs (Scott et al., 2001), and Lovaas (1987) ABA',
          'Kohlberg showing conditioning immediately produces Stage 6 universal ethics',
          'Lepper et al. overjustification effect'
        ],
        correct_answer: 1,
        explanation: 'Positive reinforcement star charts and evidence-based parenting courses build safe, non-violent pro-social routines and cut long-term educational/justice costs.'
      },
      {
        question: 'Why have neurodiversity researchers and autistic self-advocates raised ethical concerns regarding traditional intensive ABA conditioning?',
        options: [
          'Because ABA uses radioactive FDG injections',
          'Because pressuring young children (who cannot give informed consent) to suppress harmless self-soothing stimming and mask neurodivergent traits to appear "normal" risks anxiety and trauma',
          'Because ABA lasts only 10 minutes in total',
          'Because Skinner forbade positive reinforcement'
        ],
        correct_answer: 1,
        explanation: 'Ethical child support must prioritise autonomous wellbeing and communication over forced surface compliance ("masking").'
      },
      {
        question: 'What ethical and social risks arise from off-label "cosmetic neuro-enhancement" (e.g. healthy students taking modafinil or Ritalin, Maher 2008)?',
        options: [
          'Unknown long-term developmental harms on adolescent brains, implicit peer coercion to medicate to stay competitive, and widening socioeconomic unfairness in exams',
          'Guaranteed 100% cure of schizophrenia across society',
          'Elimination of the blood-brain barrier',
          'Zero cost to health services'
        ],
        correct_answer: 0,
        explanation: 'Maher (2008) Nature poll found 20% of respondents had already used cognitive enhancers, highlighting urgent fairness and coercion concerns.'
      },
      {
        question: 'Why did Deci, Koestner and Ryan (1999) conclude that sincere verbal praise differs psychologically from promised tangible sticker/money bribes?',
        options: [
          'Verbal praise is a form of positive punishment',
          'Sincere, specific verbal praise conveys informational competence feedback without feeling controlling, preserving or boosting intrinsic motivation',
          'Children under ten cannot understand spoken praise',
          'Tangible money rewards only work via classical salivation'
        ],
        correct_answer: 1,
        explanation: 'Informational praise supports autonomy and competence, avoiding the overjustification drop caused by expected material bribes.'
      }
    ]
  },

  {
    order: 7,
    title: 'AS Unit 2 Quiz 7: Contemporary Debates 2 (Eyewitness Testimony & Positive Psychology)',
    topic: 'AS Unit 2 Section A: Contemporary Debates',
    subtopic: 'Eyewitness Testimony (Including Children) and Positive Psychology Today',
    description: 'Assess your evaluation of adult and child eyewitness reliability, Cognitive Interview/ABE safeguards, and the contemporary relevance of positive psychology.',
    questions: [
      {
        question: 'In Fiona Gabbert, Hope and Memon (2003) co-witness study using two slightly different camera angles, what proportion of witnesses reported unseen details after discussing the crime together?',
        options: ['12% versus 0% in controls', '71% versus 0% in controls who did not discuss', '33% versus 49% in controls', '100% in both groups'],
        correct_answer: 1,
        explanation: '71% of co-witnesses incorporated unseen items from their partner account into their own recall via memory conformity and source-monitoring confusion.'
      },
      {
        question: 'What did Loftus, Loftus and Messo (1987) demonstrate in their "greasy pen versus bloodstained paper-knife" experiment?',
        options: [
          'Holding a weapon raised line-up culprit identification from 33% to 90%',
          'The weapon focus effect: eye-tracking showed anxiety narrowed attention onto the knife, dropping accurate culprit face identification from 49% (pen) to 33% (knife)',
          'Broken glass was recalled by 72% of preschoolers',
          'Co-witnesses never speak to each other after armed robberies'
        ],
        correct_answer: 1,
        explanation: 'Acute threat arousal channels visual fixation onto the dangerous weapon at the expense of peripheral facial encoding.'
      },
      {
        question: 'Why are young children aged 3 to 6 particularly vulnerable to misleading closed questions, as shown in Poole & Lindsay (2001) and Leichtman & Ceci (1995) "Sam Stone"?',
        options: [
          'Because children under seven have zero long-term episodic memory',
          'Immature prefrontal source monitoring (confusing stories/suggestions with real events) combined with social deference to adult authority figures when questions are repeated',
          'Because children deliberately lie maliciously in 72% of trials',
          'Because open free-recall prompts always corrupt child memory'
        ],
        correct_answer: 1,
        explanation: 'Crucially, while suggestive stereotypes + repeated closed questions induced 72% false accusations in Sam Stone, young children free recall under non-leading ABE protocols is highly accurate!'
      },
      {
        question: 'Which four retrieval techniques form Geiselman et al. (1985) Cognitive Interview, shown by Köhnken et al. (1999) to increase accurate recall by 41%?',
        options: [
          'Hypnosis, truth serum, polygraph and line-up confrontation',
          'Report everything, mental context reinstatement, recall in reverse chronological order, and change perspective',
          'Free association, dream condensation, transference and catharsis',
          'Closed leading questions, co-witness group chat, weapon focus and time pressure'
        ],
        correct_answer: 1,
        explanation: 'Context reinstatement restores Tulving encoding cues, while reverse order disrupts schema-driven script guessing.'
      },
      {
        question: 'What major legal safeguard was introduced in England, Wales and Northern Ireland following the Devlin Report (1976) and R v Turnbull (1977)?',
        options: [
          'Complete ban on all adult and child witnesses testifying in court',
          'Mandatory judicial Turnbull warnings instructing juries on eyewitness fallibility (ADVOKATE) and prohibiting convictions resting solely on uncorroborated single-eyewitness ID',
          'Mandatory fMRI scans for all witnesses',
          'Allowing witnesses to collaborate on a joint statement before police arrive'
        ],
        correct_answer: 1,
        explanation: 'Turnbull directions, VIPER video line-ups, PEACE Cognitive Interviews and child ABE suites balance convicting offenders with protecting innocent defendants (~70% of DNA exonerations).'
      },
      {
        question: 'Why do proponents cite Myers and Diener (1995) "Easterlin paradox" to argue positive psychology is urgently relevant in modern affluent societies?',
        options: [
          'Because economic growth alone beyond basic subsistence has failed to raise national happiness, proving citizens and policymakers need evidence-based focus on relationships, flow and meaning',
          'Because poverty increases life satisfaction in every nation',
          'Because mindfulness replaces all need for oncology hospitals',
          'Because GDP measures Csikszentmihalyi flow directly'
        ],
        correct_answer: 0,
        explanation: 'Inspired by positive psychology, initiatives like the UK ONS Wellbeing Programme and Wales Future Generations Act track flourishing beyond crude GDP.'
      },
      {
        question: 'What is meant by Held (2004) "tyranny of the positive attitude" and Ehrenreich (2009) victim-blaming critique of positive psychology?',
        options: [
          'Positive psychology forces everyone to study statistics',
          'Overstating personal mindset control makes ill, grieving or impoverished citizens feel guilty for not staying cheerful, while deflecting attention from structural inequality',
          'Mindfulness increases grey matter in the hippocampus',
          'Gratitude journals take five hours a day to write'
        ],
        correct_answer: 1,
        explanation: 'Coyne et al. (2010) confirmed emotional attitude does not alter cancer survival, so pressuring patients to "think positively to heal" inflicts unfair self-blame.'
      },
      {
        question: 'How did Julie Norem (2001) research on "defensive pessimism" challenge blanket positive-thinking interventions?',
        options: [
          'Defensive pessimists never pass any exams',
          'Anxious high-achievers who harness realistic worry to prepare thoroughly performed significantly WORSE when forced to adopt cheerful optimistic distraction before tasks',
          'Optimism causes immediate amnesia',
          'Negative emotions have zero evolutionary survival value'
        ],
        correct_answer: 1,
        explanation: 'Along with Lazarus (2003), Norem showed "negative" emotions like preparatory anxiety, grief and righteous anger serve vital adaptive functions.'
      },
      {
        question: 'What does Ronald Purser (2019) "McMindfulness" critique highlight as a socio-economic risk in modern workplaces?',
        options: [
          'Fast-food restaurants funding neuroscience labs',
          'Corporations offering cheap mindfulness apps to individualise employee burnout instead of funding safe staffing ratios, fair wages and humane workloads',
          'NHS NICE refusing to fund MBCT for recurrent depression',
          'Meditation taking 40 hours per week like Lovaas ABA'
        ],
        correct_answer: 1,
        explanation: 'Treating systemic workplace exploitation purely as an individual stress-appraisal deficit misuses positive psychology as cheap pacification.'
      },
      {
        question: 'How does "Second Wave Positive Psychology" (Ivtzan, Lomas et al., 2016) resolve many criticisms of early positive psychology?',
        options: [
          'By abandoning scientific experiments altogether',
          'By embracing the dialectical interplay of light and dark emotions (grief, struggle, post-traumatic growth) and pairing personal resilience with social context',
          'By returning exclusively to Freudian psychosexual stages',
          'By claiming happiness is 100% genetic'
        ],
        correct_answer: 1,
        explanation: 'Second Wave positive psychology recognises cross-cultural dialecticism and realistic human suffering alongside strengths.'
      }
    ]
  },

  {
    order: 8,
    title: 'AS Unit 2 Quiz 8: Principles of Research (Milgram 1963 & Kohlberg 1968)',
    topic: 'AS Unit 2 Section B: Principles of Research and Research Methods',
    subtopic: 'Milgram (1963) and Kohlberg (1968)',
    description: 'Assess your mastery of Milgram (1963) obedience study and Kohlberg (1968) longitudinal/cross-cultural moral development study.',
    questions: [
      {
        question: 'How was the sample of 40 participants recruited in Milgram (1963), and what were their demographic characteristics?',
        options: [
          'Opportunity sample of 40 Yale female psychology undergraduates',
          'Volunteer (self-selected) sample of 40 men aged 20 to 50 from varied New Haven occupations who answered a newspaper/mail advert offering $4.50',
          'Stratified random sample of 40 German police officers',
          'Clinical sample of 40 hospitalised psychiatric patients'
        ],
        correct_answer: 1,
        explanation: 'Recruiting postal clerks, salesmen, labourers and professionals aged 20–50 avoided narrow student bias, though restricting to American men was androcentric.'
      },
      {
        question: 'Which procedural step did Milgram (1963) use to convince the naive Teacher that the Shock Generator was genuine before testing began?',
        options: [
          'Showing an X-ray of Mr Wallace heart',
          'Rigging the slip draw, applying electrode paste to Mr Wallace arm, and giving the Teacher a real 45-volt sample shock on his own wrist',
          'Allowing the Teacher to build the generator himself',
          'Showing a newspaper report of previous fatalities'
        ],
        correct_answer: 1,
        explanation: 'Feeling a painful 45V sample jolt personally anchored high experimental realism for most participants.'
      },
      {
        question: 'What were the exact obedience figures at 300 volts and 450 volts in Milgram (1963), and what qualitative behaviours accompanied them?',
        options: [
          '65% reached 300V and 2% reached 450V calmly',
          '100% (40/40) reached 300V and 65% (26/40) went all the way to 450V, accompanied by intense sweating, trembling, lip-biting, 14 nervous-laughter fits and 3 full seizures',
          '50% stopped at 15V and 50% reached 450V smiling cheerfully',
          '86% reached 450V with zero physiological stress'
        ],
        correct_answer: 1,
        explanation: 'Extreme visible moral agony refuted the notion that participants were unfeeling sadists or relaxed play-actors.'
      },
      {
        question: 'Which real-world study provides the strongest ecological-validity defence of Milgram (1963) against Orne and Holland (1968) laboratory critique?',
        options: [
          'Loftus and Palmer (1974) crash videos',
          'Hofling et al. (1966) hospital field experiment, where 21 out of 22 real nurses (95%) obeyed an unknown doctor telephone order to give double the maximum safe drug dose',
          'Bartlett (1932) War of the Ghosts folk tale',
          'Lepper et al. (1973) felt-tip pens'
        ],
        correct_answer: 1,
        explanation: 'Hofling demonstrated destructive obedience to medical authority inside real hospital wards on night shift without artificial lab cues.'
      },
      {
        question: 'How did Jerry Burger (2009) ethically replicate Milgram obedience paradigm under modern institutional review standards?',
        options: [
          'By using 450V real electric shocks on consenting athletes',
          'By pre-screening out vulnerable volunteers, giving explicit withdrawal reminders, halting the trial immediately at the 150V pivot point (finding 70% obedience), and debriefing in person within seconds',
          'By asking participants to imagine shocks in a questionnaire only',
          'By testing five-year-olds with sticker charts'
        ],
        correct_answer: 1,
        explanation: 'Because 79% of Milgram participants who passed 150V continued to 450V, stopping at 150V measured obedience validly while preventing prolonged distress.'
      },
      {
        question: 'What research design and core sample did Lawrence Kohlberg (1968) use to investigate moral development?',
        options: [
          'A 1-hour laboratory experiment on 150 university women',
          'A 12-year longitudinal study re-interviewing 75 Chicago boys (initially aged 10–16 up to 22–28) every 3 years using 9 hypothetical moral dilemmas, plus cross-cultural male samples',
          'Covert playground observation of 44 London toddlers',
          'Postal Likert survey of 170,000 adults'
        ],
        correct_answer: 1,
        explanation: 'Tracking the exact same 75 boys longitudinally over 12 years eliminated generational cohort confounds and proved stage progression never skipped steps.'
      },
      {
        question: 'In Kohlberg (1968) six-stage hierarchy, what distinguishes Stage 4 (Conventional) from Stage 5 (Post-Conventional) moral reasoning?',
        options: [
          'Stage 4 focuses on avoiding physical smacking, whereas Stage 5 seeks candy rewards',
          'Stage 4 upholds fixed statutory laws to maintain social order, whereas Stage 5 views laws as flexible democratic social contracts secondary to fundamental human rights like life',
          'Stage 4 is reached only by rural villagers, whereas Stage 5 is reached by all six-year-olds',
          'Stage 4 reflects female care ethics, whereas Stage 5 reflects toddler egoism'
        ],
        correct_answer: 1,
        explanation: 'Moving from Level 2 Conventional (Stage 4 law-and-order) to Level 3 Post-Conventional (Stage 5 social contract) marks autonomous evaluation of whether laws themselves are just.'
      },
      {
        question: 'What key cross-cultural pattern did Kohlberg (1968) and Snarey (1985) 27-culture review identify?',
        options: [
          'Children in non-Western cultures moved backwards from Stage 6 to Stage 1',
          'Stages 1 to 4 emerged in the same invariant order across cultures, yet Stages 5 and 6 were rare and reflected Western individualistic philosophy rather than collectivist communal values',
          'Only Taiwanese villagers reached Stage 6',
          'Every adult in every country reached Stage 6 by age 24'
        ],
        correct_answer: 1,
        explanation: 'Snarey highlighted cultural bias (imposed etic) in treating Western individualistic rights principles as superior to collectivist harmony.'
      },
      {
        question: 'What is Carol Gilligan (1982) core gender-bias critique of Kohlberg (1968)?',
        options: [
          'Alpha bias exaggerating female superiority at Stage 6',
          'Androcentrism and beta bias: building the scoring rubric solely on 75 males privileged a male "ethic of justice" (Stage 4) while downgrading women relational "ethic of care" to Stage 3',
          'Testing only mothers and ignoring fathers',
          'Using biological PET scans instead of interviews'
        ],
        correct_answer: 1,
        explanation: 'Applying an all-male moral rubric as universal unfairly made care-oriented relational reasoning appear developmentally lower.'
      },
      {
        question: 'Which methodological contrast between Milgram (1963) and Kohlberg (1968) is completely accurate?',
        options: [
          'Milgram measured real overt behaviour under acute situational pressure (high ethical cost), whereas Kohlberg measured hypothetical verbal reasoning over 12 years (low ethical cost, but talk may not match real action)',
          'Milgram used a 12-year longitudinal interview, whereas Kohlberg used a 1-hour shock machine',
          'Neither study suffered from male-only gender bias in its core sample',
          'Kohlberg broke BPS deception rules far more severely than Milgram'
        ],
        correct_answer: 0,
        explanation: 'Pairing real behavioural observation (Milgram) against hypothetical verbal interviews (Kohlberg) illustrates the classic validity-versus-ethics trade-off in psychology.'
      }
    ]
  },

  {
    order: 9,
    title: 'AS Unit 2 Quiz 9: Research Methods 1 (Hypotheses, Designs, Sampling & Ethics)',
    topic: 'AS Unit 2 Section B: Principles of Research and Research Methods',
    subtopic: 'Hypotheses, Methodologies, Experimental Designs, Sampling and Ethics',
    description: 'Assess your mastery of operationalised hypotheses, experimental/non-experimental methods, experimental designs, stratified/random sampling and BPS ethics.',
    questions: [
      {
        question: 'When should a psychologist formulate a directional (one-tailed) alternative hypothesis rather than a non-directional (two-tailed) hypothesis?',
        options: [
          'Whenever the sample size is smaller than 20 participants',
          'Only when previous published research or established psychological theory clearly predicts the specific direction of the difference or correlation',
          'Whenever previous studies have produced contradictory or mixed results',
          'Whenever conducting a correlational study'
        ],
        correct_answer: 1,
        explanation: 'Prior empirical consensus justifies a directional prediction; brand-new topics or conflicting prior findings require a non-directional two-tailed hypothesis.'
      },
      {
        question: 'What distinguishes a confounding variable from an ordinary extraneous variable?',
        options: [
          'An extraneous variable varies systematically alongside the Independent Variable so its effect cannot be separated from the IV—making it a confounding variable that ruins internal validity',
          'Extraneous variables only occur in correlations, whereas confounding variables only occur in case studies',
          'Confounding variables improve replicability',
          'They mean the exact opposite of participant variables'
        ],
        correct_answer: 0,
        explanation: 'For example, testing Condition A in the morning and Condition B late at night turns time-of-day into a systematic confound.'
      },
      {
        question: 'Which experimental design completely eliminates participant variables (individual differences in IQ or personality) while requiring ABBA counterbalancing to control order effects?',
        options: ['Independent groups design', 'Repeated measures design', 'Matched pairs design', 'Natural experiment'],
        correct_answer: 1,
        explanation: 'In repeated measures, every participant acts as their own baseline across both conditions, eliminating participant differences while introducing practice/fatigue order effects balanced via ABBA.'
      },
      {
        question: 'A school has 300 sixth-formers: 180 in Year 12 and 120 in Year 13. For a stratified sample of 50 students, how many must be randomly drawn from Year 12 and Year 13?',
        options: ['25 Year 12 and 25 Year 13', '30 Year 12 and 20 Year 13', '36 Year 12 and 14 Year 13', '18 Year 12 and 12 Year 13'],
        correct_answer: 1,
        explanation: 'Year 12 = (180 / 300) x 50 = 0.60 x 50 = 30 students; Year 13 = (120 / 300) x 50 = 0.40 x 50 = 20 students (30 + 20 = 50), selected randomly from each year list.'
      },
      {
        question: 'In a structured playground observation, what is the key trade-off between event sampling and time sampling?',
        options: [
          'Event sampling records every occurrence of rare behaviours without missing them (risking observer overload if frequent), whereas time sampling records at fixed intervals (manageable for busy actions, but misses behaviour between intervals)',
          'Event sampling uses open interviews, whereas time sampling uses PET scans',
          'Time sampling records 100% of rare events even between intervals',
          'Neither requires operationalised behavioural categories'
        ],
        correct_answer: 0,
        explanation: 'Choosing event vs time sampling depends on how frequently the target behaviour occurs.'
      },
      {
        question: 'How does a double-blind procedure protect internal validity more thoroughly than a single-blind procedure?',
        options: [
          'Participants wear blindfolds during memory tests',
          'Neither the participant NOR the researcher interacting with/scoring them knows which condition each participant is in, controlling BOTH demand characteristics and investigator effects',
          'It doubles the sample size automatically',
          'It eliminates the need for informed consent'
        ],
        correct_answer: 1,
        explanation: 'Single-blind hides condition allocation from participants (curbing demand characteristics); double-blind also hides it from the experimenter/clinician (curbing Rosenthal investigator expectancy).'
      },
      {
        question: 'A researcher analyses 50 prime-time TV adverts by tallying how often male versus female actors are shown driving cars or cooking meals. Which methodology is this?',
        options: ['A laboratory experiment', 'Quantitative content analysis', 'A longitudinal case study', 'Participant observation'],
        correct_answer: 1,
        explanation: 'Systematically coding and tallying operationalised units inside media communications is quantitative content analysis.'
      },
      {
        question: 'Under BPS ethical guidelines, where is covert naturalistic observation permissible without obtaining prior individual consent?',
        options: [
          'Inside private GP consultation rooms and school changing rooms',
          'Only in genuinely public spaces (such as parks, shopping streets or public canteens) where people would normally expect to be observed by strangers, approved by an ethics committee',
          'Anywhere provided the researcher wears a grey lab coat',
          'Covert observation is illegal in every setting worldwide'
        ],
        correct_answer: 1,
        explanation: 'BPS Privacy rules protect private spaces strictly while permitting non-intrusive public-space observation when overt consent would trigger severe Hawthorne reactivity.'
      },
      {
        question: 'What is "presumptive consent" and when do psychologists use it?',
        options: [
          'Assuming participants consent without asking anyone at all',
          'Describing the full planned procedure (including mild deception) to a separate, similar group of peers beforehand; if they state they would gladly consent, researchers presume the real sample would also agree',
          'Asking parents to consent for 30-year-old adults',
          'Paying participants extra money so they cannot withdraw'
        ],
        correct_answer: 1,
        explanation: 'Presumptive consent, paired with Ethics Committee approval and full post-study debriefing/retrospective withdrawal, handles studies where full prior disclosure would invalidate results.'
      },
      {
        question: 'Which advantage belongs specifically to a semi-structured interview compared with a strictly structured interview?',
        options: [
          'It requires zero interviewer training and never risks interviewer bias',
          'It combines a core set of comparable questions with flexibility to ask tailored follow-up probing questions that uncover deeper unexpected qualitative insights',
          'It generates exclusively nominal data',
          'It can be administered to 10,000 people in five minutes with zero staff'
        ],
        correct_answer: 1,
        explanation: 'Used in Bowlby (1944) and Kohlberg (1968), semi-structured interviews balance standardisation with rich idiographic exploration.'
      }
    ]
  },

  {
    order: 10,
    title: 'AS Unit 2 Quiz 10: Research Methods 2 (Stats, Graphs, Reliability & Validity)',
    topic: 'AS Unit 2 Section B: Principles of Research and Research Methods',
    subtopic: 'Levels of Measurement, Descriptive Statistics, Graphs, Reliability and Validity',
    description: 'Assess your mastery of nominal/ordinal/interval data, worked descriptive statistics, graphs, scattergrams, reliability and validity.',
    questions: [
      {
        question: 'Seven participants recall the following numbers of words: 8, 9, 9, 11, 12, 14, 42. What are the Median and the Mean (to 1 d.p.), and which is more representative here?',
        options: [
          'Median = 11, Mean = 15.0; the Median (11) is far more representative because the extreme outlier of 42 inflates the Mean above six of the seven participants',
          'Median = 15.0, Mean = 11; the Mean is unaffected by outliers',
          'Median = 9, Mean = 34.0; the Range is the best average',
          'Median = 12, Mean = 12.0; the distribution is perfectly normal'
        ],
        correct_answer: 0,
        explanation: 'Ordered 4th score = 11 (Median); Sum = 105, 105 / 7 = 15.0 (Mean). Because 42 is an extreme outlier, the median represents typical performance accurately.'
      },
      {
        question: 'Which correlation coefficient indicates the STRONGEST linear relationship between two co-variables?',
        options: ['r = +0.58', 'r = -0.86', 'r = +0.12', 'r = 0.00'],
        correct_answer: 1,
        explanation: 'Closeness to 1.00 (ignoring + or -) determines strength: 0.86 is much closer to 1.00 than 0.58, indicating a strong negative correlation.'
      },
      {
        question: 'In an experiment, Group A has Mean = 22.0 (SD = 1.4) and Group B has Mean = 22.5 (SD = 8.7). What do the standard deviations reveal?',
        options: [
          'Group B performed much more consistently than Group A',
          'Although average performance was similar, Group A scores were tightly clustered and consistent around 22.0, whereas Group B scores were widely dispersed with large individual variation',
          'Group A contained an impossible calculation error',
          'Both groups followed a negatively skewed histogram'
        ],
        correct_answer: 1,
        explanation: 'Small SD = narrow, consistent clustering around the mean; large SD = wide spread of individual scores.'
      },
      {
        question: 'When MUST a researcher draw a histogram (bars touching with zero gaps) rather than a bar chart (gaps between bars)?',
        options: [
          'When comparing mean scores across three discrete independent groups (e.g. Caffeine vs Water vs Juice)',
          'When plotting the frequency distribution of a single continuous numerical scale grouped into class intervals along the X-axis (e.g. reaction times 200–249 ms, 250–299 ms...)',
          'When plotting two co-variables in a correlation',
          'Whenever nominal categories are tallied'
        ],
        correct_answer: 1,
        explanation: 'Touching bars signify a continuous numerical X-axis scale; discrete categories or separate experimental conditions require a bar chart with gaps.'
      },
      {
        question: 'In a study of 80 participants, 20 participants chose "Visual flashcards" as their preferred revision method. What angle sector should represent "Visual flashcards" on a pie chart?',
        options: ['20 degrees', '25 degrees', '90 degrees', '72 degrees'],
        correct_answer: 2,
        explanation: '(20 / 80) x 360 = 0.25 x 360 = 90 degrees (one quarter of the circle).'
      },
      {
        question: 'How does a psychologist assess the INTERNAL reliability of a 24-item personality questionnaire, and what correlation threshold confirms acceptable reliability?',
        options: [
          'Administering it to two observers; r = -0.50',
          'Using the split-half method (correlating each participant total on the 12 odd items against their total on the 12 even items), looking for a positive correlation of r = +0.80 or higher',
          'Asking participants whether the font looks neat (face validity)',
          'Plotting a pie chart of item numbers'
        ],
        correct_answer: 1,
        explanation: 'Split-half tests whether all items inside one test consistently measure the same underlying trait (+0.80 benchmark).'
      },
      {
        question: 'A psychologist creates a fast new 5-minute Workplace Burnout Scale and administers it on the same day alongside the established gold-standard Maslach Burnout Inventory, obtaining r = +0.87. What has been demonstrated?',
        options: ['High test-retest reliability', 'High concurrent validity', 'High ecological validity in field experiments', 'ABBA counterbalancing'],
        correct_answer: 1,
        explanation: 'Strong positive agreement (+0.80+) between a new test and a proven gold-standard measure administered at the same time establishes concurrent validity.'
      },
      {
        question: 'In a brutally difficult cognitive puzzle where almost everyone scores between 2 and 6 out of 30 and two participants score 29, what distribution shape appears?',
        options: [
          'Perfectly symmetrical normal bell curve (Mean = Median = Mode)',
          'Positively skewed distribution (bulk bunched on the low left with a long tail stretching right toward high outliers: Mode < Median < Mean)',
          'Negatively skewed distribution (long tail stretching left toward zero)',
          'Bimodal flat uniform line'
        ],
        correct_answer: 1,
        explanation: 'When most scores pile up low and rare high outliers stretch the right-hand positive tail, the distribution is positively skewed.'
      },
      {
        question: 'Classify these three variables into their exact Levels of Measurement in order: (1) Blood group (A, B, AB, O); (2) Position finished in a race (1st, 2nd, 3rd); (3) Pupil dilation diameter in millimetres.',
        options: [
          '(1) Ordinal, (2) Nominal, (3) Ordinal',
          '(1) Nominal, (2) Ordinal, (3) Interval/Ratio',
          '(1) Ratio, (2) Interval, (3) Nominal',
          '(1) Nominal, (2) Ratio, (3) Ordinal'
        ],
        correct_answer: 1,
        explanation: 'Blood groups are discrete named categories (Nominal); race positions have rank order without equal time gaps (Ordinal); millimetres have objective equal physical units and a true zero (Ratio/Interval).'
      },
      {
        question: 'Why does using secondary data in a large cross-national review (like Myers and Diener, 1995) boost population validity yet risk operational mismatch?',
        options: [
          'Because secondary data only ever uses N = 1 participants',
          'Because pooling existing representative national polls reaches tens of thousands of diverse citizens cheaply, yet the original survey questions were not custom-designed for the secondary researcher exact operationalised variables',
          'Because secondary data violates right to withdraw in laboratory shock rooms',
          'Because secondary data cannot be graphed'
        ],
        correct_answer: 1,
        explanation: 'Secondary analysis trades custom operational control over original data collection for vast, cost-effective sample breadth.'
      }
    ]
  }
];