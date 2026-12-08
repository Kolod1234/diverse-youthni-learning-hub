/*
 * CCEA A2 Health & Social Care - Unit A2 6: Understanding Human Behaviour
 * Pages 12 to 22 of 22. Social/Cognitive/Humanistic/Biological/Psychodynamic therapies,
 * target behaviours, socio-economic factors, Determinism/Reductionism debates,
 * NI case study, 18-mark Level 4 QWC essay, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 12,
    title: 'Therapies 2: Social Learning and Social interventions — Modelling, SST and Family Therapy',
    content: String.raw`
<p>CCEA Unit A2 6 explicitly examines interventions derived from Bandura's Social Learning Theory and wider social-systems psychology. Keep these three strategies distinct from pure Pavlov/Skinner conditioning:</p>
<ul>
<li><strong>Participant &amp; Filmed Modelling Therapy (Bandura, 1969):</strong> a fearful child or adult watches a calm, relatable peer <strong>role model</strong> interact safely with the feared object (such as sitting calmly in a dentist chair or handling a friendly dog) and receive warm praise (<strong>vicarious reinforcement</strong>), before copying each small step alongside the therapist. Highly effective for paediatric hospital preparation!</li>
<li><strong>Social Skills Training (SST) &amp; Assertiveness Training:</strong> structured group or 1-to-1 coaching for adults with social anxiety, autism, learning disabilities or chronic schizophrenia (or offenders managing anger). Combines four steps: <strong>instruction $\rightarrow$ therapist modelling</strong> (eye contact, tone, polite boundary-setting) $\rightarrow$ <strong>role-play rehearsal with supportive video/peer feedback $\rightarrow$ graded real-world homework</strong>. Builds practical employability and friendship confidence, though skills need real-world practice to transfer beyond the clinic room.</li>
<li><strong>Systemic Family Therapy:</strong> treats challenging behaviour, adolescent <strong>anorexia nervosa</strong> (Maudsley family-based model) or schizophrenia relapse (reducing hostile/over-involved family <strong>"High Expressed Emotion"</strong>) by bringing the whole family together to improve communication, clarify healthy boundaries and stop scapegoating one vulnerable member.</li>
</ul>` +
    practice(
      'Explain how Filmed Modelling Therapy could be used by a paediatric play specialist to prepare an anxious 6-year-old boy for an MRI scan without general anaesthetic.',
      '<p>Following Bandura\'s Social Learning Theory, the play specialist shows the 6-year-old a short, engaging video of a similar-aged boy ("Sam") meeting the friendly radiographer, listening to the loud "spaceship" knocking sounds through headphones, lying completely still inside the tunnel while watching a cartoon, and proudly receiving a bravery certificate afterward (<strong>vicarious reinforcement</strong>). Seeing a relatable peer succeed calmly builds the child\'s <strong>self-efficacy</strong> across attention, retention, reproduction and motivation so he imitates lying still without panic.</p>'
    )
  },

  {
    order: 13,
    title: 'Therapies 3: Cognitive interventions — Beck CBT and Ellis REBT (ABCDE)',
    content: String.raw`
<p><strong>Cognitive Behavioural Therapy (CBT, Beck)</strong> and <strong>Rational Emotive Behaviour Therapy (REBT, Ellis)</strong> are the gold-standard NICE psychological treatments across HSC Psychological Therapies services for depression, generalised anxiety, panic, OCD, PTSD and bulimia nervosa.</p>
<h4>How CBT and REBT work across 6 to 20 structured, collaborative sessions</h4>
<ol>
<li><strong>Thought catching (daily dysfunctional thought diary):</strong> the client records situations where mood plummeted alongside the exact automatic negative thoughts (Beck's triad) and 0–100% emotion ratings.</li>
<li><strong>Cognitive restructuring / Disputing (D in Ellis's ABCDE):</strong> inBeck's gentle <strong>Socratic collaborative empiricism</strong>, therapist and client examine real evidence <em>for</em> and <em>against</em> a catastrophic thought (<em>"What factual proof shows every colleague hates you?"</em>). In Ellis's brisker <strong>REBT</strong>, the therapist actively <strong>Disputes (D)</strong> rigid "musts" empirically (<em>"Is it true?"</em>), logically (<em>"Does failing one exam make you worthless?"</em>) and pragmatically (<em>"Is this belief helping you?"</em>) to build an <strong>Effective new rational belief (E)</strong>.</li>
<li><strong>Behavioural activation &amp; behavioural experiments:</strong> testing predictions in real life (e.g. scheduling two pleasant social walks a week to lift depressive withdrawal, or asking a shop assistant the time to disconfirm fear of ridicule).</li>
</ol>
<h4>Balanced evaluation of CBT</h4>
<p><strong>Strengths:</strong> strong randomised-controlled-trial evidence matching SSRIs short-term with <strong>lower long-term relapse</strong> because the client becomes their own therapist for life, with zero drug side effects. <strong>Limitations:</strong> requires active homework motivation and verbal/cognitive insight (hard in severe psychotic depression or advanced dementia), focuses on the "here-and-now" rather than deep childhood trauma, and faces 6-to-12-month HSC waiting lists unless delivered via stepped-care guided self-help.</p>` +
    checkpoint(
      'In Albert Ellis\'s extended ABCDE framework of Rational Emotive Behaviour Therapy (REBT), what do the letters D and E stand for?',
      [
        { label: 'Dopamine and Endorphins', correct: false, feedback: 'Not quite. Neurotransmitters belong to the biological perspective rather than Ellis\'s cognitive REBT.' },
        { label: 'Disputing irrational beliefs (empirically, logically and pragmatically) and arriving at an Effective new rational belief/emotion', correct: true, feedback: 'Exactly right! Actively Disputing rigid "musturbatory" beliefs replaces catastrophic consequences with an Effective, realistic cognitive outlook.' },
        { label: 'Denial and Ego-projection', correct: false, feedback: 'Not quite. Those are Freudian psychodynamic defence mechanisms.' },
        { label: 'Desensitisation and Extinction', correct: false, feedback: 'Not quite. Those belong to Pavlovian/Wolpe behaviour therapy.' }
      ]
    )
  },

  {
    order: 14,
    title: 'Therapies 4: Humanistic Person-Centred Counselling (and Q-sort) and Psychodynamic Psychoanalysis',
    content: String.raw`
<p>Contrast the two insight-oriented talking therapies — Rogers' warm, egalitarian client-led counselling versus Freud's interpretive, past-focused psychoanalysis:</p>
<h4>1. Humanistic: Carl Rogers' Person-Centred (Non-Directive) Counselling</h4>
<p>Calling the individual a <strong>client</strong> (equal expert on their own inner world) rather than a passive "patient", the counsellor refuses to diagnose, advise or direct. Instead, providing <strong>three core therapeutic conditions</strong> unlocks the client's innate self-actualising tendency:</p>
<ul>
<li><strong>Empathy:</strong> sensing the client's private world accurately ("walking in their shoes") via reflective active listening.</li>
<li><strong>Congruence (genuineness):</strong> warm, honest human authenticity without hiding behind clinical jargon.</li>
<li><strong>Unconditional Positive Regard (UPR):</strong> prizing and accepting the client completely without conditions, dissolving harsh childhood <strong>conditions of worth</strong> so self-concept and ideal self converge into <strong>congruence</strong> (tracked quantitatively across sessions using <strong>Stephenson's 100-card Q-sort</strong> correlation!).</li>
<li><em>Evaluation:</em> deeply respectful, empowering and foundational to Cruse bereavement, Relate and youth counselling; yet too unstructured for clients wanting practical symptom strategies or experiencing acute psychosis/suicidal crisis.</li>
</ul>
<h4>2. Psychodynamic: Psychoanalysis &amp; Brief Psychodynamic Therapy</h4>
<p>Uses <strong>free association</strong> (speaking uncensored thoughts aloud), <strong>dream interpretation</strong> (decoding surface <em>manifest content</em> into disguised <em>latent unconscious wishes</em>) and <strong>transference analysis</strong> (exploring how the patient projects unfinished parental anger/longing onto the therapist) to bring repressed trauma into conscious ego insight (catharsis). <em>Evaluation:</em> values deep childhood origins, yet traditional psychoanalysis takes years, is prohibitively expensive, lacks falsifiable outcome metrics and can distress fragile patients with intrusive interpretations.</p>` +
    practice(
      'Explain how Carl Rogers used the Q-sort technique to gather objective quantitative evidence that non-directive Person-Centred Counselling actually works.',
      '<p>Before Session 1, the client sorts 100 self-descriptive statement cards (e.g. "I feel worthy", "I am afraid of what others think") along a forced normal distribution from "most like me" to "least like me" twice: first describing their current <strong>Self-Concept</strong>, and second describing their <strong>Ideal Self</strong>, allowing a correlation coefficient ($r$) to be calculated (typically low or negative in distressed clients). Repeating the double Q-sort at the end of counselling and 6 months later demonstrates a statistically significant rise in correlation as self-concept and ideal self move closer into <strong>congruence</strong>.</p>'
    )
  },

  {
    order: 15,
    title: 'Therapies 5: Biological interventions — drugs, ECT and physiological biofeedback',
    content: String.raw`
<p>Biological interventions alter brain neurochemistry or autonomic arousal directly. Make sure you know the exact mechanism, clinical use and drawback of each class in the CCEA specification:</p>
<ul>
<li><strong>Antidepressants:</strong> (a) <strong>SSRIs</strong> (fluoxetine, sertraline — first-line): selectively block presynaptic serotonin reuptake transporters (SERT), leaving more 5-HT in the synaptic cleft to stimulate postsynaptic receptors; safer in overdose than older drugs, though cause nausea, insomnia/agitation and a 2-to-4-week therapeutic lag. (b) <strong>Tricyclics</strong> (amitriptyline): block both serotonin and noradrenaline reuptake; cause dry mouth, drowsiness and dangerous cardiac toxicity in overdose. (c) <strong>MAOIs</strong> (phenelzine): inhibit monoamine oxidase enzyme breaking down monoamines; require strict avoidance of tyramine-rich aged cheese/red wine/Marmite to prevent fatal hypertensive crisis!</li>
<li><strong>Anxiolytics (Benzodiazepines, e.g. diazepam) &amp; Beta-blockers (propranolol):</strong> benzodiazepines boost inhibitory <strong>GABA</strong> to calm acute panic fast, but cause drowsiness and rapid physical <strong>tolerance/addiction</strong> (capped at $\le 2\text{–}4\text{ weeks}$!); beta-blockers block peripheral beta-adrenoceptors on the heart/vessels, calming palpitations and hand tremor without sedating the brain.</li>
<li><strong>Antipsychotics</strong> (haloperidol; atypical clozapine/risperidone): block dopamine $D_2$ receptors to reduce hallucinations/delusions (risking tardive dyskinesia tremor or metabolic weight gain).</li>
<li><strong>Electroconvulsive Therapy (ECT) &amp; Stress Biofeedback/Relaxation:</strong> ECT passes a brief unilateral electrical current under short general anaesthetic + muscle relaxant strictly as a last-resort life-saver in severe catatonic/suicidal depression (risking retrograde memory loss); conversely, <strong>biofeedback</strong> uses heart-rate/skin-conductance/EMG monitors alongside <strong>meditation and progressive relaxation</strong> so clients consciously train parasympathetic vagal calm!</li>
</ul>` +
    checkpoint(
      'Why do NICE guidelines restrict benzodiazepine minor tranquillisers (such as diazepam) to short-term crisis use of no more than 2 to 4 weeks?',
      [
        { label: 'Because benzodiazepines take six months before they start reducing anxiety', correct: false, feedback: 'Not quite. Benzodiazepines enhance GABA inhibition within 30 to 60 minutes; SSRIs are the drugs with a 2-to-4-week delay.' },
        { label: 'Because repeated use beyond 2 to 4 weeks rapidly induces physiological tolerance, cognitive sedation and severe physical/psychological dependence with rebound withdrawal anxiety', correct: true, feedback: 'Exactly right! While fast-acting in acute crisis, prolonged benzodiazepine use causes addiction and severe withdrawal symptoms.' },
        { label: 'Because diazepam reacts with cheddar cheese to cause tyramine stroke', correct: false, feedback: 'Not quite. The tyramine "cheese reaction" belongs to MAOI antidepressants, not benzodiazepines.' },
        { label: 'Because benzodiazepines permanently flatten small-intestine villi', correct: false, feedback: 'Not quite. That is gluten in coeliac disease.' }
      ]
    )
  },

  {
    order: 16,
    title: 'Applying perspectives across depression, phobias, aggression and eating disorders',
    content: String.raw`
<p>In the Unit A2 6 exam, every question anchors theory to a named behaviour. Use this rapid clinical synthesis to pivot smoothly across any target behaviour CCEA sets:</p>
<ul>
<li><strong>Clinical Depression:</strong> <em>Biological</em> = low synaptic serotonin/noradrenaline + MZ twin heritability + chronic HPA cortisol; <em>Cognitive</em> = Beck's negative triad (self, world, future) &amp; Ellis's irrational "musts"; <em>Behaviourist</em> = Lewinsohn's loss of positive reinforcement after bereavement/retirement or Seligman's learned helplessness; <em>Psychodynamic</em> = Freud's anger turned inward onto the ego after loss echoing childhood abandonment; <em>Humanistic</em> = incongruence from harsh conditions of worth or blocked Maslow belonging/esteem tiers.</li>
<li><strong>Specific Phobias:</strong> <em>Behaviourist</em> = Mowrer's two-process model (classical association initiates fear; operant negative reinforcement via avoidance maintains it); <em>Cognitive</em> = attentional bias + catastrophising danger; <em>Psychodynamic</em> = ego displacing unconscious conflict onto a symbolic object (Little Hans's horses); <em>Biological</em> = evolutionary preparedness (snakes/heights) + amygdala hyperactivity.</li>
<li><strong>Aggression / Challenging Behaviour:</strong> <em>SLT/Behaviourist</em> = Bandura's observational modelling of violent parents/peers + vicarious or positive status reinforcement; <em>Biological</em> = prefrontal injury, reactive amygdala, low serotonin, high testosterone or MAOA-L gene $\times$ childhood abuse; <em>Psychodynamic</em> = Thanatos + displacement (frustration-aggression).</li>
<li><strong>Anorexia &amp; Bulimia Nervosa:</strong> <em>SLT</em> = vicarious reinforcement of thin-ideal influencers; <em>Cognitive</em> = body-image distortions &amp; dichotomous perfectionist control schemas; <em>Behaviourist</em> = weight-loss praise positively reinforces fasting while purging negatively relieves binge guilt; <em>Biological</em> = twin heritability + hypothalamic serotonin appetite dysregulation.</li>
</ul>` +
    checkpoint(
      'A 9-year-old boy regularly watches his older brother shout and throw chairs to get extra gaming time from exhausted parents, and soon begins throwing chairs in his P5 classroom when asked to tidy up. Which perspective and exact mechanism explain this most directly?',
      [
        { label: 'Social Learning Theory (Bandura): observational modelling of a high-status sibling role model fuelled by vicarious reinforcement', correct: true, feedback: 'Exactly right! Watching his older brother (role model) be rewarded with extra gaming time rather than sanctioned provided vicarious reinforcement across Bandura attention, retention, reproduction and motivation stages.' },
        { label: 'Biological ECT depletion of the hippocampus', correct: false, feedback: 'Not quite. The scenario explicitly describes observing and imitating rewarded sibling behaviour.' },
        { label: 'Maslow self-actualisation at the apex of the hierarchy', correct: false, feedback: 'Not quite. Throwing chairs to copy rewarded aggression is classic Social Learning / operant reinforcement.' },
        { label: 'Wolpe systematic desensitisation', correct: false, feedback: 'Not quite. Systematic desensitisation is a clinical phobia treatment.' }
      ]
    )
  },

  {
    order: 17,
    title: 'Socio-economic and life-event influences: Jahoda, Brown & Harris, Holmes & Rahe and Lazarus',
    content: String.raw`
<p>Human behaviour is profoundly shaped by socio-economic conditions and major life transitions. Study Selye's GAS resistance curve and Engel's biopsychosocial integration below alongside four essential empirical studies.</p>` +
    figure(
      'hsc-a26-socioeconomic-biopsychosocial.png',
      'Clean 2D textbook diagram showing Selye General Adaptation Syndrome curve across Alarm, Resistance and Exhaustion on the left and Engel Biopsychosocial three-circle Venn model on the right.',
      'Figure 6.3: Selye General Adaptation Syndrome paired with Engel Biopsychosocial diathesis-stress synthesis.'
    ) + String.raw`
<h4>Four landmark socio-economic and life-event studies</h4>
<ul>
<li><strong>Marie Jahoda (1982) — Unemployment:</strong> beyond wages (manifest benefit), paid employment supplies <strong>five latent psychological benefits</strong>: daily time structure, social contact outside family, collective purpose, status/identity and regular activity. Losing a job strips all five overnight, triggering depression and alcohol risk.</li>
<li><strong>Brown and Harris (1978, Camberwell study) — Social vulnerability to depression:</strong> working-class women facing a severe life event were far more likely to develop clinical depression if exposed to four <strong>vulnerability factors</strong>: caring for $3+$ children under 14 at home, no paid employment outside the home, <strong>lack of an intimate confiding partner relationship</strong>, and maternal loss before age 11.</li>
<li><strong>Holmes and Rahe (1967) SRRS vs Richard Lazarus (1966) Cognitive Appraisal:</strong> the <strong>Social Readjustment Rating Scale</strong> totals Life Change Units across 43 events (spouse death = 100, divorce = 73, job loss = 47, retirement = 45; $>300\text{ LCUs}$ predicts illness). Critique it via <strong>Lazarus's Transactional Model</strong>: objective LCU checklists ignore subjective <strong>primary appraisal</strong> (threat vs welcome opportunity!) and <strong>secondary appraisal</strong> (financial/social coping resources).</li>
</ul>` +
    practice(
      'Explain why two 65-year-old nurses retiring on the exact same Friday (45 Life Change Units on Holmes and Rahe scale) might show completely opposite psychological reactions, using Jahoda and Lazarus.',
      '<p>Holmes and Rahe assign a mechanical score of 45 LCUs to retirement, yet <strong>Lazarus\'s transactional model</strong> shows impact depends on subjective appraisal and coping buffers. Nurse 1 (widowed on a tight pension with few outside hobbies) appraises retirement as a lonely threat and loses <strong>Jahoda\'s five latent functions of work</strong> (ward routine, camaraderie, respected nurse identity and purpose), risking depression. Conversely, Nurse 2 (financially comfortable with a supportive confidant and volunteering plans) appraises retirement as an exciting challenge and replaces Jahoda\'s latent functions through community roles, thriving toward self-actualisation.</p>'
    )
  },

  {
    order: 18,
    title: 'Synoptic evaluation: Free Will vs Determinism, Reductionism vs Holism and Biopsychosocial care',
    content: String.raw`
<p>To reach Band 4 in 15-mark and 18-mark Unit A2 6 essays, evaluate perspectives along psychology's grand philosophical debates. Study the Determinism versus Free Will spectrum across all five perspectives in the diagram below.</p>` +
    figure(
      'hsc-a26-determinism-spectrum.png',
      'Clean 2D textbook spectrum diagram from Hard Determinism on the left to Complete Free Will on the right, positioning Biological, Behaviourist, Psychodynamic, Cognitive/SLT (soft determinism), and Humanistic perspectives in order.',
      'Figure 6.4: Positioning the five psychological perspectives along the Determinism versus Free Will continuum.'
    ) + String.raw`
<h4>Three high-scoring evaluative axes for QWC essays</h4>
<ul>
<li><strong>1. Determinism versus Free Will:</strong> <em>Biological</em> (genetic/neurochemical), <em>Behaviourist</em> (environmental conditioning) and <em>Psychodynamic</em> (unconscious childhood) perspectives are strongly <strong>deterministic</strong> — helpful in removing moral blame from mental illness, yet risking fatalistic passivity ("My genes made me depressed, I can't change"). <em>Cognitive/SLT</em> adopt <strong>soft determinism</strong> (schemas influence us, yet conscious thought can dispute beliefs!), while <em>Humanism</em> champions <strong>free will</strong>, aligning directly with NISCC values of service-user empowerment and choice.</li>
<li><strong>2. Reductionism versus Holism:</strong> reducing complex human grief purely to synaptic serotonin (<em>biological reductionism</em>) or stimulus-response reflexes (<em>environmental reductionism</em>) misses lived social meaning, whereas <em>Humanism</em> and <strong>George Engel's (1977) Biopsychosocial Model</strong> are holistic.</li>
<li><strong>3. Eclectic clinical practice in NI HSC:</strong> modern multidisciplinary teams rarely pick just one perspective — combining an <strong>SSRI</strong> (lifting biological lethargy fast) with <strong>CBT</strong> (building lifelong cognitive relapse skills) and <strong>social-work support</strong> (tackling debt or housing) outperforms any single lens alone!</li>
</ul>` +
    checkpoint(
      'Why do NICE guidelines and Northern Ireland HSC Community Mental Health Teams frequently favour an "eclectic biopsychosocial" care plan over relying on a single psychological perspective alone?',
      [
        { label: 'Because single therapies are illegal under the Mental Health (NI) Order 1986', correct: false, feedback: 'Not quite. Single therapies such as CBT or SSRIs are completely legal and common for mild conditions; severe/complex distress benefits from combining complementary mechanisms.' },
        { label: 'Because severe distress involves interacting neurochemical, cognitive and socio-economic factors: medication can lift acute biological symptoms fast so the client can engage in CBT while social workers tackle debt or isolation', correct: true, feedback: 'Exactly right! Combining biological symptom relief, cognitive/humanistic talking therapy and socio-economic care avoids reductionism and lowers long-term relapse.' },
        { label: 'Because mixing random jargon from all five perspectives in one sentence scores extra marks', correct: false, feedback: 'Not quite. In an exam, only discuss multiple perspectives when the question asks for comparison or evaluation; keep each perspective concepts clearly labelled!' },
        { label: 'Because psychodynamic psychoanalysis takes only ten minutes', correct: false, feedback: 'Not quite. Classical psychoanalysis takes months or years.' }
      ]
    )
  },

  {
    order: 19,
    title: 'Applied Northern Ireland exam scenario: Niamh postnatal depression and social anxiety',
    content: String.raw`
<p>Practise dissecting an exam-style clinical stem across multiple Unit A2 6 perspectives.</p>` +
    callout('case', 'Exam stem: Niamh (original scenario).', 'Niamh (aged 23) lives in a fourth-floor flat in Belfast after losing her zero-hours hospitality job late in pregnancy. Four months after giving birth to her baby daughter, Niamh feels exhausted, tearful and hopeless. Her own mother was hyper-critical throughout Niamh childhood, praising her only when she kept the house spotless and never complained. When Niamh tried attending a local baby group last month, her baby cried loudly for ten minutes; Niamh blushed, felt every mother in the hall was judging her as an unfit parent, rushed out, felt instant relief outside, and now refuses to leave her flat. Her Health Visitor screens her and liaises with her GP.') + String.raw`
<ol>
<li><strong>Humanistic (Rogers &amp; Maslow):</strong> Niamh's hyper-critical mother instilled harsh <strong>conditions of worth</strong>; normal newborn chaos clashes with her perfectionist <strong>ideal self</strong>, causing painful <strong>incongruence</strong>, while job loss and fourth-floor isolation block Maslow's safety and belonging tiers.</li>
<li><strong>Cognitive (Beck &amp; Ellis):</strong> when her baby cried (A), Niamh <strong>catastrophised</strong> via an irrational belief (B: <em>"Good mothers never let babies cry; everyone thinks I am unfit"</em>), activating Beck's Negative Cognitive Triad.</li>
<li><strong>Behaviourist (Mowrer two-process):</strong> acute shame paired the baby group (CS) with panic (CR), and rushing outside brought instant relief — <strong>negatively reinforcing</strong> flat-bound avoidance!</li>
<li><strong>Biological &amp; Socio-economic:</strong> steep post-partum oestrogen/progesterone drop + low serotonin + sleep loss interact with Brown and Harris's vulnerability factors (unemployment, isolation).</li>
</ol>` +
    practice(
      'Choose ONE psychological therapy (either CBT or Rogers Person-Centred Counselling) and explain step by step how a practitioner would use it to help Niamh.',
      '<p><strong>Option A (Beck CBT):</strong> Over 8 to 12 Perinatal Mental Health sessions, the CBT therapist helps Niamh keep a thought diary and uses Socratic questioning to test her catastrophising belief ("When another baby cries in clinic, do you hate that mother or feel sympathy?"). Together they run a graded <strong>behavioural experiment</strong>: attending a welcoming Sure Start group alongside her Health Visitor for 15 minutes to disconfirm her threat schema and break negatively reinforced avoidance.<br><strong>Option B (Rogers Person-Centred Counselling):</strong> A non-directive counsellor offers <strong>empathy, congruence and unconditional positive regard (UPR)</strong>, prizing Niamh warmly even when she cries about messy dishes, dissolving her mother\'s harsh conditions of worth and moving self-concept and ideal self toward congruence.</p>'
    )
  },

  {
    order: 20,
    title: 'Original 18-mark QWC assessment task with annotated Level 4 model response',
    content: String.raw`
<p>Extended 15-mark and 18-mark essays carry the highest tariff on the Unit A2 6 paper. Study the complete original 18-mark question and balanced 4-paragraph Level 4 response below.</p>` +
    callout('task', 'Original exam-style task (18 marks, QWC):', 'Tomas (aged 34) developed a severe fear of dogs after being bitten while delivering post six months ago, and now refuses to leave his house on foot, risking losing his job. Explain how the behaviourist perspective accounts for Tomas phobia, and critically evaluate the use of systematic desensitisation to treat him. [18]') + String.raw`
<h4>Annotated Level 4 model response</h4>
<p><strong>Paragraph 1 (Behaviourist explanation Part 1 — Classical conditioning initiation):</strong> The behaviourist perspective assumes all behaviour, including irrational phobias, is learned from environmental interaction rather than inherited or unconscious, explained cleanly by Mowrer's two-process model. First, Tomas acquired his phobia through Pavlovian <strong>classical conditioning</strong>. Prior to the incident, dogs on Tomas's postal round acted as a neutral stimulus (NS) producing no fear. Being painfully bitten acted as an unconditioned stimulus (UCS) that reflexively triggered autonomic adrenaline release, pain and terror (the unconditioned response, UCR). Because the sight and barking of the dog were paired intensely with physical pain during a single traumatic trial, dogs became a <strong>conditioned stimulus (CS)</strong> that now automatically elicits acute panic and palpitations (<strong>conditioned response, CR</strong>), generalising across all dog breeds (stimulus generalisation).</p>
<p><strong>Paragraph 2 (Behaviourist explanation Part 2 — Operant conditioning maintenance):</strong> Classical conditioning alone should extinguish gradually if Tomas encounters friendly dogs safely, yet his phobia persists six months later due to Skinnerian <strong>operant conditioning via negative reinforcement</strong>. Whenever Tomas stays inside his house rather than walking his delivery route, he successfully escapes the aversive anxiety of encountering a dog. That immediate drop in panic acts as a powerful relief reward that strengthens and maintains his avoidance behaviour, trapping him indoors and threatening his employment.</p>
<p><strong>Paragraph 3 (Describing &amp; evaluating Systematic Desensitisation — strengths):</strong> Wolpe's (1958) <strong>systematic desensitisation</strong> reverses this conditioning across three collaborative steps: training Tomas in progressive muscular relaxation and slow breathing; constructing a graded anxiety hierarchy from looking at a photograph of a small puppy up to walking past a barking dog on a pavement; and working steadily up each rung while maintaining relaxation via <strong>reciprocal inhibition</strong> until dogs no longer trigger sympathetic panic. A major strength for Tomas is high clinical effectiveness for specific animal phobias (McGrath et al. reported ~75% improvement) with far lower trauma and drop-out than flooding, because Tomas controls the pace of progression. Furthermore, unlike benzodiazepine sedatives, systematic desensitisation carries zero chemical dependence or drowsiness side effects, allowing Tomas to return safely to driving and walking his postal route.</p>
<p><strong>Paragraph 4 (Critical limitations &amp; reasoned judgement):</strong> Nevertheless, systematic desensitisation requires multiple weekly clinical sessions and motivated homework practice, which may be delayed by HSC psychological therapy waiting lists while Tomas's sick pay runs out. Critics from the cognitive and psychodynamic perspectives also argue behaviour therapy treats observable avoidance symptoms mechanistically without addressing catastrophic beliefs ("Every dog will maul me") if cognitive restructuring is omitted. Overall, however, because Tomas's phobia stems from a clear, recent traumatic conditioning event rather than complex childhood trauma, systematic desensitisation (ideally blended with brief cognitive testing) represents the safest, most targeted evidence-based intervention.</p>` +
    checkpoint(
      'Why would an essay that spent three pages brilliantly explaining classical and operant conditioning for Tomas, but wrote only one rushed line on systematic desensitisation, be capped around 9 out of 18 marks?',
      [
        { label: 'Because classical conditioning is part of the Cognitive perspective', correct: false, feedback: 'Not quite. Classical conditioning is Behaviourist; the issue is structural balance across the two halves of the question prompt.' },
        { label: 'Because CCEA level-of-response mark schemes cap one-sided answers that neglect the second half of a dual-command prompt ("Explain how... AND critically evaluate...") at Level 2', correct: true, feedback: 'Exactly right! Always underline every command clause in the question stem and allocate two substantial paragraphs to the explanation AND two substantial paragraphs to describing/evaluating the named therapy.' },
        { label: 'Because QWC forbids writing more than 200 words', correct: false, feedback: 'Not quite. Thorough 4-paragraph prose is rewarded when balanced across all parts of the question.' },
        { label: 'Because Tomas should have been prescribed ECT instead', correct: false, feedback: 'Not quite. ECT is strictly reserved for severe life-threatening depression, never specific animal phobias.' }
      ]
    )
  },

  {
    order: 21,
    title: 'Exam practice questions with Band 4 mark-scheme guidance',
    content: String.raw`
<p>Test your exam readiness across three contrasting Unit A2 6 questions before opening the reveal boxes.</p>
<h4>Question 1 (10 marks AO1 + AO2)</h4>
<p>Explain how two socio-economic factors (unemployment and overcrowded housing) could negatively affect the behaviour and mental health of a lone father of three children. [10]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (8-10 marks):</strong> Accurate psychological and physiological pathways linking both unemployment and overcrowded housing to the lone father mental health and behaviour.<br><strong>Model answer:</strong> First, <strong>unemployment</strong> deprives the lone father not only of disposable income (forcing stressful debt and bill choices that activate Selye HPA-axis cortisol response), but also of <strong>Jahoda (1982) five latent psychological functions</strong>: daily routine, adult social companionship, status, identity and purposeful activity. Combined with Brown and Harris (1978) vulnerability factors (caring solo for three children without a confiding partner or outside work), he faces heightened risk of Beck negative cognitive triad ("I am failing my children"), low self-esteem (unmet Maslow esteem needs) and maladaptive coping such as irritability or alcohol reliance.<br>Second, <strong>overcrowded housing</strong> removes privacy and quiet rest space, causing chronic sensory noise, sleep disruption and friction among siblings. Persistent lack of personal control induces Seligman learned helplessness and elevated sympathetic arousal, increasing parental impatience and children behavioural acting-out while damp conditions worsen physical respiratory illness.</p>`) + String.raw`
<h4>Question 2 (15 marks AO1 + AO2 + AO3, QWC)</h4>
<p>Grace (aged 76) moved into a residential care home following her husband death and now refuses to join lounge activities, saying "Nobody here actually cares who I was; I am just Room 14 now." Explain how the humanistic perspective accounts for Grace behaviour, and evaluate how staff could use humanistic principles to support her. [15]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (13-15 marks):</strong> Applies Maslow hierarchy and Rogers self-concept/incongruence/UPR directly to Grace, and evaluates person-centred care/counselling + Q-sort strengths and limits.<br><strong>Model answer:</strong> From the humanistic perspective, <strong>Maslow hierarchy of needs</strong> shows that although the care home meets Grace physiological and physical safety needs (meals, warm Room 14), widowhood and relocation ruptured her <strong>love and belongingness</strong> and <strong>esteem needs</strong>, stripping away her lifelong identity as a wife, neighbour and homemaker ("just Room 14"). In <strong>Carl Rogers</strong> terms, institutional routines have created painful <strong>incongruence</strong> between Grace former independent <strong>ideal self</strong> and her dependent current <strong>self-concept</strong>.<br>Care staff and a person-centred counsellor can support Grace by offering Rogers three core conditions: <strong>empathy</strong> (sitting quietly to listen to memories of her husband without rushing), <strong>congruence</strong> (warm, genuine human connection) and <strong>unconditional positive regard</strong> (valuing Grace unconditionally even when she declines bingo), alongside co-creating a Life Story book and offering genuine daily choices to restore autonomy and belonging. Progress in self-worth can be tracked via a simplified <strong>Q-sort</strong>. A major strength is that humanistic practice aligns seamlessly with NISCC care values of dignity and individuality without sedating an older adult with unnecessary medication. However, non-directive listening requires time that understaffed care-home shifts struggle to protect, and if Grace withdrawal masks severe biological/vascular depression or early dementia, humanistic warmth alone may need medical GP assessment alongside it.</p>`) + String.raw`
<h4>Question 3 (15 marks AO3, QWC)</h4>
<p>Compare and evaluate the biological and cognitive approaches to treating clinical depression. [15]</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria (13-15 marks):</strong> Sustained comparative evaluation of SSRIs/ECT vs Beck CBT/Ellis REBT across speed, root cause vs symptoms, relapse, side effects, accessibility and interactionism.<br><strong>Model answer:</strong> Biological treatments such as <strong>SSRI antidepressants</strong> (fluoxetine) target synaptic serotonin deficiency directly, offering fast prescription access through any NI GP at low direct cost and requiring minimal cognitive effort from patients paralysed by severe depressive lethargy. However, SSRIs take 2 to 4 weeks to lift mood, cause physical side effects (nausea, insomnia, withdrawal) and are biologically reductionist: because pills do not alter negative schemas or relationship stressors, relapse rates are high once medication ceases.<br>Conversely, cognitive therapies (<strong>Beck CBT</strong> and <strong>Ellis REBT</strong>) equip clients with lifelong skills to identify and restructure automatic negative triad beliefs and behavioural inactivity, delivering superior long-term relapse prevention without chemical side effects or dependence. Yet CBT demands 8 to 16 weeks of active verbal insight and homework commitment (unsuitable in acute suicidal psychosis) and faces lengthy HSC psychological therapy waiting lists. Consequently, NICE clinical evidence supports a combined biopsychosocial approach for moderate-to-severe depression: SSRIs stabilise neurochemistry rapidly so the service user gains the mental clarity to complete CBT successfully.</p>`)
  },

  {
    order: 22,
    title: 'Retrieval recap and bridge to Unit A2 7',
    content: String.raw`
<p>You have mastered all 22 pages of CCEA Unit A2 6 (Understanding Human Behaviour). Check all ten exam retrieval questions below before moving to our seventh and final A2 unit.</p>
<h4>10-point active recall check</h4>
<p>(a) Name Freud's three personality structures and contrast Freud's lifespan view with Erikson's eight stages. (b) Distinguish positive reinforcement, negative reinforcement and punishment in Skinner's operant conditioning. (c) List Bandura's four mediational processes and three social-learning interventions. (d) Name Beck's Negative Cognitive Triad and three cognitive distortions. (e) What do A, B, C, D and E stand for in Ellis's REBT model? (f) State Maslow's five tiers of need and Rogers' three core conditions. (g) How does Stephenson/Rogers' Q-sort measure congruence? (h) Contrast the acute SAM pathway with Selye's chronic HPA-axis GAS stages. (i) Order the five perspectives from Hard Determinism to Free Will. (j) Name Jahoda's five latent psychological functions of employment and Brown &amp; Harris's four vulnerability factors.</p>` +
    details('Show the answers', `<p>(a) Id (pleasure), Ego (reality), Superego (morality); Freud saw personality largely fixed by age 5 across 5 psychosexual stages, whereas Erikson traced 8 psychosocial crises from infancy right to Ego Integrity vs Despair at 65+. (b) Positive reinforcement adds a pleasant reward; negative reinforcement removes an aversive state (avoidance relieving anxiety); punishment weakens behaviour via an aversive consequence. (c) Attention, Retention, Motor Reproduction, Motivation; Modelling therapy, Social Skills Training (SST) and Systemic Family Therapy. (d) Negative views of Self, World and Future; catastrophising, selective abstraction, overgeneralisation, dichotomous thinking. (e) Activating event -> Belief -> Consequence -> Disputing irrational beliefs -> Effective new rational belief. (f) Maslow: Physiological, Safety, Love/belonging, Esteem, Self-actualisation. Rogers: Empathy, Congruence, Unconditional Positive Regard. (g) Sorting 100 self-descriptive cards twice (Self-Concept vs Ideal Self) and tracking rising correlation across sessions. (h) Acute SAM = sympathetic nerves + adrenal medulla releasing adrenaline; chronic HPA = adrenal cortex releasing cortisol across Alarm, Resistance and immune-suppressing Exhaustion. (i) Biological -> Behaviourist -> Psychodynamic -> Cognitive/SLT (soft determinism) -> Humanistic (free will). (j) Jahoda: time structure, social contact, collective purpose, status/identity, regular activity; Brown &amp; Harris: 3+ children under 14 at home, no outside paid job, no confiding partner, loss of mother before age 11.</p>`) + String.raw`
<p>Finally, in <strong>Unit A2 7 (Human Nutrition and Health)</strong>, we complete the CCEA A2 curriculum with the second Double Award 2-hour external exam option across 22 comprehensive pages.</p>`
  }
];