/*
 * WJEC AS Psychology: Unit 2 Section A: Contemporary Debates
 * Lesson 7: Contemporary Debates 2: Eyewitness Testimony (Including Children) & Relevance of Positive Psychology
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Completing AS Unit 2 Section A: Eyewitness Testimony and Positive Psychology Today',
    content: String.raw`<p>In 1984, a young American college student named Jennifer Thompson was attacked at knifepoint in her apartment. Determined to help police, she studied her attacker's face intently during the ordeal, picked <strong>Ronald Cotton</strong> confidently from a photo array and a live line-up, and testified with 100% certainty in court. Cotton spent <strong>eleven years in prison</strong>—even after the real perpetrator confessed inside jail!—until <strong>1995 DNA testing</strong> proved Cotton was completely innocent. When the US <strong>Innocence Project</strong> reviewed the first 350 DNA exonerations of wrongfully convicted prisoners, <strong>mistaken eyewitness identification played a leading role in roughly 70% of cases</strong>!</p>
<p>In Lesson 7 we complete WJEC AS Unit 2 Section A by mastering the final two compulsory Contemporary Debates:</p>
<ul>
<li><strong>Debate 4 (Cognitive):</strong> <em>Reliability of eye-witness testimony (including children)</em>—weighing reconstructive distortion, weapon focus, co-witness conformity and child suggestibility against real-world accuracy, the Cognitive Interview and Achieving Best Evidence (ABE) child safeguards.</li>
<li><strong>Debate 5 (Positive):</strong> <em>Relevance of positive psychology in today's society</em>—weighing NHS MBCT, school resilience and national wellbeing metrics against "the tyranny of positivity", victim-blaming and Western individualism.</li>
</ul>` +
    figure(
      'as-psych-l7-debates2.png',
      '2D textbook diagram comparing on the left Reliability of Eyewitness Testimony Including Children (Red warning cards: Leading Questions Loftus and Palmer, Weapon Focus and Anxiety, Co-Witness Conformity Gabbert, Child Suggestibility to Authority vs Green Safeguards card: Geiselman Cognitive Interview and Child ABE Protocol) and on the right Relevance of Positive Psychology Today (Green Strengths card: Preventative resilience, NHS Mindfulness and workplace flow vs Amber Critiques card: Tyranny of positivity, victim-blaming and Western individualism).',
      'Visual map of Debates 4 and 5 in WJEC AS Unit 2 Section A. Notice how cognitive psychology both exposed eyewitness fragility and engineered interview safeguards to protect justice.'
    ) + checkpoint(
      'According to Innocence Project DNA exoneration data, approximately what proportion of overturned wrongful convictions involved mistaken eyewitness testimony?',
      [
        { label: 'Less than 2% of DNA exonerations', correct: false, feedback: 'Far too low! Mistaken eyewitness memory is the single most common contributor to DNA-proven wrongful convictions.' },
        { label: 'Roughly 70% of DNA exonerations', correct: true, feedback: 'Spot on. Around 70% (nearly three-quarters) of DNA exonerations involved confident yet mistaken eyewitness identifications, proving why this debate has life-changing judicial stakes.' },
        { label: 'Exactly 100%, because forensic fingerprints never make mistakes', correct: false, feedback: 'Not quite. False confessions and flawed forensics account for the remaining ~30%.' },
        { label: 'Zero, because juries ignore human witnesses in modern courts', correct: false, feedback: 'Not quite. Research by Loftus (1974) and Cutler et al. (1988) shows juries are heavily swayed by confident eyewitnesses!' }
      ]
    )
  },

  {
    order: 2,
    title: 'Debate 4 (Cognitive): Evidence That Adult Eyewitness Testimony Is Unreliable',
    content: String.raw`<p>Why do sincere, honest adult witnesses who have zero desire to lie nevertheless misremember crucial criminal details? Cognitive psychology identifies four powerful sources of contamination:</p>
<h4>1. Misleading Post-Event Information & Leading Questions</h4>
<ul>
<li><strong>Loftus and Palmer (1974):</strong> Changing one verb from <em>contacted</em> ($31.8\text{ mph}$) to <em>smashed</em> ($40.8\text{ mph}$) shifted speed estimates by $9\text{ mph}$ and more than doubled false memories of broken glass one week later ($32\%$ vs $12\%$ control).</li>
<li><strong>Loftus, Miller and Burns (1978):</strong> Participants viewed slides of a red Datsun stopping at either a <strong>Stop sign</strong> or a <strong>Yield (Give Way) sign</strong> before knocking down a pedestrian. Asked a misleading question mentioning the <em>wrong</em> sign, up to <strong>75% misidentified the slide</strong> later—versus 41% without misleading wording!</li>
</ul>
<h4>2. Co-Witness Conformity (Memory Contamination Between Witnesses)</h4>
<p>In real street crimes, witnesses talk to each other before police arrive! <strong>Fiona Gabbert, Lorraine Hope and Amina Memon (2003)</strong> showed pairs of participants videos of the <em>same</em> girl stealing money filmed from <strong>two slightly different camera angles</strong> (so only one witness actually saw the girl slip a £20 note into her pocket!). After discussing the video together, <strong>71% of witnesses mistakenly recalled items they had NEVER seen themselves</strong>—compared with <strong>0%</strong> in control witnesses who did not discuss! (Driven by both <em>memory conformity</em> to appear helpful and genuine <em>source-monitoring confusion</em>.)</p>
<h4>3. Anxiety and the Weapon Focus Effect</h4>
<ul>
<li><strong>Loftus, Loftus and Messo (1987) "Weapon Focus":</strong> Participants waited outside a lab and saw a man walk out holding either a <strong>greasy pen</strong> (49% accurately picked his face from a line-up!) or a <strong>bloodstained paper-knife</strong> (accuracy plunged to <strong>33%</strong>!). Eye-tracking confirmed high anxiety narrowed visual attention onto the weapon barrel at the expense of the culprit's face.</li>
<li><strong>Valentine and Mesout (2009):</strong> Measured objective heart rates and state anxiety in 56 visitors walking through the terrifying <em>London Dungeon Horror Labyrinth</em>: visitors experiencing high physiological stress accurately described only <strong>17%</strong> of the scary actor features compared with <strong>75%</strong> among low-anxiety visitors!</li>
</ul>
<h4>4. Reconstructive Cultural and Stereotype Schemas</h4>
<p>Allport and Postman (1947) showed white American participants a drawing of a white man holding an open cut-throat razor while arguing with a smartly dressed Black man on a subway train; after serial retelling, <strong>over 50% moved the razor into the Black man's hand</strong> to fit racist cultural crime schemas!</p>`
  },

  {
    order: 3,
    title: 'Debate 4: Special Vulnerability of CHILD Eyewitnesses',
    content: String.raw`<p>Notice the explicit WJEC wording: <em>"reliability of eye-witness testimony (<strong>including children</strong>)"</em>! You <strong>must</strong> include dedicated developmental evidence on child witnesses—leaving children out caps your mark!</p>
<h4>Why Young Children Are Especially Vulnerable to Distortion</h4>
<p>While children over age 8 or 10 can recall core familiar events nearly as well as adults on <em>free recall</em>, preschool and early-primary children (ages 3 to 7) face three acute cognitive-social vulnerabilities:</p>
<ol>
<li><strong>Social compliance to adult authority:</strong> Young children hold a strong schema that adults (police officers, social workers, teachers) "already know the right answer". If an adult repeats a closed question (<em>"Are you sure he didn't touch you?"</em>), the child assumes their first answer was "wrong" and changes it to please the adult (Moston, 1987)!</li>
<li><strong>Immature source monitoring (Poole and Lindsay, 2001):</strong> Because the prefrontal cortex continues myelinating throughout childhood, young children struggle to distinguish <em>"Did I actually see Mr Science do that in the room, or did Mum read it to me in a storybook three months later?"</em> In Poole and Lindsay (2001), 3-to-8-year-olds visited "Mr Science" for harmless science demonstrations; later, parents read a story containing two things Mr Science did and two things he <em>never</em> did ("wiped your face with a wet wipe that tasted yucky"). Over <strong>40% of young children falsely reported experiencing the storybook events in real life</strong>—and many persisted even when gently told the book had made things up!</li>
<li><strong>Stereotype induction + repeated suggestive interviewing: Ceci, Leichtman and White / Leichtman and Ceci (1995) "Sam Stone":</strong> Preschoolers (aged 3 to 6) were told for a month beforehand that "Sam Stone" was clumsy and always broke things. Sam then visited their nursery for two minutes, chatted warmly and broke <strong>nothing</strong>. Next day, a torn book and soiled teddy bear were shown, followed by 10 weeks of suggestive interviews (<em>"I wonder if Sam wore long or short trousers when he ripped the book?"</em>). Among 3-to-4-year-olds given both stereotype + suggestions, <strong>72% falsely accused Sam Stone</strong>, and <strong>46% insisted they saw him do it with their own eyes</strong>—fabricating vivid details so convincing that forensic psychologists watching video tapes could not spot which children were mistaken!</li>
</ol>` + checkpoint(
      'In Leichtman and Ceci (1995) "Sam Stone" nursery study, what combination caused 72% of 3-to-4-year-olds to falsely accuse an innocent visitor of ripping a book and soiling a teddy bear?',
      [
        { label: 'Giving children caffeine before watching a car crash clip', correct: false, feedback: 'Not quite. No caffeine or car crashes were involved in Sam Stone.' },
        { label: 'Pre-event negative stereotype induction ("Sam is clumsy") combined with repeated suggestive adult interview questions over 10 weeks', correct: true, feedback: 'Spot on! Combining prior stereotype expectations with authoritative suggestive questioning produced vivid false memories in 72% of the youngest preschoolers (46% even after gentle challenge).' },
        { label: 'Using the UK Achieving Best Evidence (ABE) open-recall protocol', correct: false, feedback: 'The opposite! ABE guidelines were designed specifically to PREVENT Sam Stone-style suggestive contamination.' },
        { label: 'Asking a single neutral free-recall question once', correct: false, feedback: 'Importantly, in Leichtman and Ceci control group given NO stereotype and neutral open questions, very few children made false claims—a vital nuance!' }
      ]
    )
  },

  {
    order: 4,
    title: 'Debate 4: Counter-Arguments—When Adult & Child EWT CAN Be Reliable!',
    content: String.raw`<p>Do NOT conclude lazily that "eyewitnesses and children should be banned from court"! If courts excluded child witnesses altogether, paedophiles and domestic abusers who commit crimes behind closed doors with zero CCTV would enjoy total impunity! Build the strong psychological case FOR conditional reliability:</p>
<h4>1. Real-Life Crime Witnesses Resist Leading Questions: Yuille and Cutshall (1986) & Christianson and Hübinette (1993)</h4>
<ul>
<li><strong>Yuille and Cutshall (1986):</strong> Re-interviewed 13 real-life witnesses to a fatal Vancouver gun-shop shootout 4 to 5 months later: witnesses maintained <strong>79 to 84% accuracy</strong> and completely resisted Loftus-style leading questions! Why? Real forensic crime carries intense personal <strong>consequentiality</strong> and emotional salience, unlike consequence-free student clips.</li>
<li><strong>Christianson and Hübinette (1993):</strong> Interviewed 58 witnesses to real Swedish bank robberies: <strong>actual victims (bank tellers held at gunpoint!) had HIGHER recall accuracy (>75%)</strong> than calm bystanders, supporting Easterbrook (1959) cue-utilisation hypothesis that high arousal sharpens encoding of <em>central</em> threat details for months!</li>
</ul>
<h4>2. Cognitive Interview (Geiselman et al., 1985) Dramatically Boosts Adult Accuracy</h4>
<p>Ronald Geiselman and Edward Fisher applied cognitive memory theory (encoding specificity, Tulving, 1974; multiple retrieval pathways) to create the <strong>Cognitive Interview (CI)</strong> across four retrieval mnemonics:</p>
<ol>
<li><strong>Report everything:</strong> include every tiny, seemingly trivial fragment without editing, as small details cue deeper memory traces.</li>
<li><strong>Context reinstatement:</strong> mentally reconstruct the weather, smells, sounds, lighting and personal feelings at the crime scene.</li>
<li><strong>Reverse chronological order:</strong> recount events backwards from the end to the start, preventing "crime script schemas" from filling gaps automatically!</li>
<li><strong>Change perspective:</strong> describe what the scene would have looked like from another witness or shopkeeper vantage point.</li>
</ol>
<p>Köhnken et al. (1999) meta-analysis of <strong>55 studies ($N = 2,447$)</strong> confirmed the Cognitive Interview increased <strong>correct recall by 41%</strong> over standard police interviews (with only a small uptick in minor errors)!</p>
<h4>3. Child Witnesses Are Reliable Under Proper Protocols (Goodman and Reed, 1986; ABE Guidelines)</h4>
<p>Goodman and Reed (1986) and Lamb et al. (2007, NICHD Investigative Interview Protocol) proved that while young children make errors on <em>leading closed</em> questions, their <strong>spontaneous free recall ("Tell me everything that happened from the beginning") is highly accurate—often 85 to 90% accurate even in five-year-olds</strong>! Under UK Ministry of Justice <strong>Achieving Best Evidence (ABE)</strong> rules, trained specialist officers video-record a non-leading rapport-based interview early, allow children to testify via live CCTV link without facing the defendant, and ban hostile cross-examination tricks.</p>` +
    practice(
      'Explain how two specific stages of Geiselman et al. (1985) Cognitive Interview directly counteract schema distortion and retrieval failure.',
      '<p>First, <strong>reverse chronological order</strong> (recounting the crime from the final moment backwards to the beginning) disrupts automatic reliance on pre-existing event schemas ("bank-robbery scripts"), forcing the witness to inspect actual stored episodic traces rather than guessing what usually happens next. Second, <strong>mental context reinstatement</strong> (recreating environmental sights, sounds and internal emotional states from the crime scene) exploits Tulving encoding specificity principle by restoring contextual retrieval cues that unlock otherwise inaccessible memories.</p>'
    )
  },

  {
    order: 5,
    title: 'Debate 4: Ethical, Social and Economic Implications of Eyewitness Reliability',
    content: String.raw`<p>Anchor your Debate 4 essay in sharp ethical, social and economic implications:</p>
<ul>
<li><strong>Ethical implications:</strong>
  <ul>
  <li><em>In court:</em> Convicting an innocent citizen like Ronald Cotton on contaminated memory breaches fundamental human liberty and justice; conversely, dismissing a truthful child abuse survivor as "unreliable" leaves vulnerable children unprotected from harm!</li>
  <li><em>In research:</em> Recreating genuine mortal terror in laboratories (to test real weapon focus) would severely breach BPS <em>Protection from Harm</em>, forcing psychologists to balance ethical restraint against ecological validity.</li>
  </ul>
</li>
<li><strong>Social implications:</strong> Led directly to the UK <strong>Devlin Report (1976)</strong> and <strong>R v Turnbull (1977) judicial directions</strong>: judges must warn juries explicitly about eyewitness fallibility (<strong>ADVOKATE</strong> mnemonic: Amount of time, Distance, Visibility, Obstructions, Known before, Any reason to remember, Time elapsed, Errors), banned uncorroborated single-witness convictions, reformed VIPER video line-ups, and introduced child-friendly ABE suites—strengthening public trust in British and Northern Irish courts!</li>
<li><strong>Economic implications:</strong>
  <ul>
  <li><em>Costs of getting EWT wrong:</em> Every wrongful murder conviction costs taxpayers hundreds of thousands of pounds in trials, £50,000/year imprisonment, statutory miscarriage-of-justice compensation (up to £1 million in the UK!), AND leaves the real perpetrator free to commit further costly crimes!</li>
  <li><em>Costs of getting EWT right:</em> Training every detective in the Enhanced Cognitive Interview and building specialist child ABE video suites requires upfront police budgets and longer interview hours—yet saves vastly greater sums in collapsed trials and appeals.</li>
  </ul>
</li>
</ul>`
  },

  {
    order: 6,
    title: 'Debate 5 (Positive): Relevance of Positive Psychology in Today Society: The Case FOR',
    content: String.raw`<p>Look around modern 2020s society in the UK and globally: rising living standards, smartphones and instant entertainment exist alongside record youth anxiety, loneliness, workplace burnout and NHS mental-health waiting lists! Our fifth and final contemporary debate asks: <em>Is positive psychology highly relevant and urgently needed in today's society, or is it a culturally biased, victim-blaming distraction from real structural problems?</em></p>
<h4>Psychological Arguments FOR High Relevance Today</h4>
<ul>
<li><strong>1. Resolving the Easterlin Paradox in affluent consumer societies (Myers and Diener, 1995):</strong> Because doubled material GDP since the 1950s failed to raise happiness above ~32 to 35% ("affluenza" and social-media upward comparison!), positive psychology provides an evidence-based antidote to consumer materialism: redirecting public and personal priorities toward <strong>supportive relationships, gratitude, altruism and Csikszentmihalyi <em>flow</em></strong>.</li>
<li><strong>2. Preventative public mental health ("Psychological immunisation"):</strong> Traditional clinical services wait until someone is in acute crisis at the bottom of the cliff; positive psychology builds a fence at the top! Seligman et al. (2009) <strong>Penn Resiliency Programme</strong> and positive education trials in UK, Australian (<em>Geelong Grammar</em>) and Bhutanese schools teach teenagers optimistic explanatory styles, signature strengths and gratitude journaling (Emmons and McCullough, 2003 RCT showed weekly gratitude lists raised optimism, exercise and sleep!), reducing subsequent depressive symptoms preventatively.</li>
<li><strong>3. Proven clinical and workplace cost-effectiveness:</strong> <strong>Kuyken et al. (2015)</strong> proved group <strong>MBCT</strong> matches maintenance antidepressants at preventing depressive relapse on the NHS while empowering patients drug-free; Frisch (2006) QoLT improves transplant/chronic-illness wellbeing; and Fredrickson (2001) <strong>Broaden-and-Build Theory</strong> shows positive emotions widen creative problem-solving and resilience in modern workplaces and healthcare teams.</li>
<li><strong>4. Reshaping Government Economic Policy:</strong> Directly inspired by Diener, Seligman and Layard (2005), the <strong>UK ONS National Well-Being Dashboard</strong>, Wales <em>Well-being of Future Generations Act (2015)</em> and New Zealand Wellbeing Budget measure policy success by citizen life satisfaction, belonging and purpose—not GDP alone!</li>
</ul>` + checkpoint(
      'According to Barbara Fredrickson (2001) Broaden-and-Build Theory cited in support of positive psychology relevance, what adaptive function do positive emotions serve?',
      [
        { label: 'They narrow visual attention tightly onto weapons for immediate fight-or-flight escape', correct: false, feedback: 'Careful! Narrowing attention for immediate escape is the evolutionary role of NEGATIVE emotions like fear (weapon focus), which Fredrickson contrasts with positive emotions!' },
        { label: 'They broaden our momentary thought-action repertoire (curiosity, play, creativity) and build lasting personal, intellectual and social resources for future resilience', correct: true, feedback: 'Spot on! While negative emotions narrow focus for short-term survival, positive emotions (joy, interest, gratitude) widen flexible thinking and build enduring social bonds and coping reserves.' },
        { label: 'They permanently erase the amygdala so a person can never feel sadness again', correct: false, feedback: 'Not quite. Positive psychology aims for emotional balance and resilience, not surgical or total erasure of sadness.' },
        { label: 'They replace all need for clean water, housing or fair wages', correct: false, feedback: 'Definitely not! Even Myers and Diener (1995) noted extreme poverty undermines well-being when basic survival needs are unmet.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Debate 5: The Case AGAINST Positive Psychology Today (Critiques & Harm)',
    content: String.raw`<p>Now balance your essay with the sharp sociological, clinical and cross-cultural critiques questioning positive psychology's relevance—and exposing its potential dark side!</p>
<h4>1. "Tyranny of the Positive Attitude" and Victim-Blaming (Held, 2004; Ehrenreich, 2009)</h4>
<p>Journalist and biologist <strong>Barbara Ehrenreich (2009)</strong>, in <em>Bright-Sided</em>, wrote after being diagnosed with breast cancer and told by pink-ribbon groups that cancer was a "gift" and "positive thinking cures tumours"! Ehrenreich and psychologist <strong>Barbara Held (2004)</strong> warn that telling struggling citizens that "40% of happiness is your chosen mindset" (Lyubomirsky, 2005; actually challenged down to ~5–15% in Brown and Rohrer, 2020 re-analysis!) carries toxic consequences:</p>
<ul>
<li><strong>Medical false guilt:</strong> Coyne et al. (2010) followed 1,093 head-and-neck cancer patients and found emotional attitude had <strong>zero effect on survival rates</strong>—meaning patients whose cancer progresses should never be made to feel their sadness caused relapse!</li>
<li><strong>Political and economic depoliticisation ("McMindfulness", Purser, 2019):</strong> If a family in Belfast or Merthyr Tydfil is cold in damp housing on zero-hours wages, or a junior nurse faces unsafe 14-hour ward shifts, handing them a "gratitude journal" or corporate mindfulness app deflects blame onto the individual's attitude instead of fixing poverty, housing and understaffing!</li>
</ul>
<h4>2. Functional Necessity of "Negative" Emotions (Lazarus, 2003; Norem, 2001)</h4>
<p>Stress researcher <strong>Richard Lazarus (2003)</strong> criticised positive psychology for slicing human emotion into "good positive" versus "bad negative" piles. Julie Norem (2001) demonstrated that <strong>defensive pessimists</strong>—anxious high-achievers who succeed precisely by imagining what could go wrong before an exam or speech and preparing thoroughly—actually perform <strong>significantly WORSE</strong> when forced to practise cheerful "positive thinking"! Righteous anger drove civil rights, suffragettes and climate action; grief honours love.</p>
<h4>3. Scientific Replication Flaws & Western Individualism</h4>
<ul>
<li><strong>Brown, Sokal and Friedman (2013):</strong> Exposed Fredrickson and Losada (2005) famous claim of an exact mathematical "positivity ratio of $2.9013\text{ to }1$" as completely unfounded fluid-dynamics pseudoscience, forcing a partial retraction and reminding society not to oversell pop-positivity!</li>
<li><strong>Cultural ethnocentrism (Christopher and Hickinbottom, 2008):</strong> Promoting loud optimism and high personal self-esteem clashes with East Asian dialectical traditions (Miyamoto and Ma, 2011) that view happiness and sorrow as harmoniously intertwined like yin and yang.</li>
</ul>`
  },

  {
    order: 8,
    title: 'Debate 5: Ethical, Social and Economic Implications + Second-Wave Resolution',
    content: String.raw`<p>Bring Debate 5 home with structured implications and the mature <strong>"Second Wave Positive Psychology"</strong> resolution:</p>
<ul>
<li><strong>Ethical implications:</strong> Practitioners must never present mindfulness or positive reframing as a substitute for oncology care, safeguarding or trauma therapy, must screen for meditation-induced dissociation (Lindahl et al., 2017), and must avoid victim-blaming disadvantaged clients.</li>
<li><strong>Social implications:</strong> Used wisely in schools, youth clubs and communities (Action for Happiness; Wales Future Generations Act), positive psychology combats loneliness and social-media comparison; misused as "toxic positivity", it silences legitimate grief and protest against social inequality.</li>
<li><strong>Economic implications:</strong>
  <ul>
  <li><em>High public return:</em> Economist Lord Richard Layard (2005) showed mental ill-health costs the UK economy over <strong>£100 billion annually</strong> in lost productivity and healthcare; group MBCT (~£150 per patient) and preventative school resilience programmes relieve overburdened NHS services cost-effectively.</li>
  <li><em>Commercial exploitation risk:</em> A multi-billion-pound unregulated "wellness industry" sells unproven apps and coaching courses using scientific-sounding buzzwords without RCT evidence.</li>
  </ul>
</li>
<li><strong>Synoptic Resolution (Second Wave Positive Psychology, Ivtzan et al., 2016):</strong> Contemporary positive psychology has matured beyond naive "smile-only" optimism to embrace the <strong>dialectical interplay of light and dark</strong>—post-traumatic growth, tragic optimism (Viktor Frankl, 1946) and pairing personal resilience <em>alongside</em> structural social justice!</li>
</ul>` +
    practice(
      'Explain Julie Norem (2001) research on "defensive pessimism" and why it challenges one-size-fits-all positive psychology interventions in schools.',
      '<p>Julie Norem (2001) identified <strong>defensive pessimism</strong> as an adaptive cognitive strategy used by many anxious, conscientious students: before an exam or presentation, they deliberately anticipate every possible problem (forgotten pens, tough questions, timing slips) and rehearse concrete plans to prevent them, harnessing mild anxiety constructively. When experimenters forced defensive pessimists to think optimistically and distracted them from worrying, their performance dropped significantly! Consequently, blanket school programmes demanding upbeat optimism from every pupil ignore individual differences and can undermine an effective coping style.</p>'
    )
  },

  {
    order: 9,
    title: 'Master Summary Grid: All Five AS Unit 2 Contemporary Debates',
    content: String.raw`<p>Keep this rapid-fire revision matrix at your fingertips—whichever of the five debates appears on your AS Unit 2 exam paper, you have concrete studies on BOTH sides plus all three implication pillars:</p>
<table style="width:100%;border-collapse:collapse;margin:0.8rem 0;font-size:0.85rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.5rem;text-align:left;">Debate (Approach)</th>
<th style="padding:0.5rem;text-align:left;">Key Evidence Side A</th>
<th style="padding:0.5rem;text-align:left;">Key Evidence Side B</th>
<th style="padding:0.5rem;text-align:left;">Standout Implication</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">1. Ethics of Neuroscience (Bio)</td>
<td style="padding:0.5rem;">Mayberg (2005) DBS; Owen (2006) vegetative fMRI; Raine (2015) omega-3</td>
<td style="padding:0.5rem;">Farah (2014) fMRI lie spoofing; Raine (1997) neurolaw stigma; Maher (2008) 20% smart drugs</td>
<td style="padding:0.5rem;">Mental privacy & smart-drug inequality vs saving NHS/prison costs</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">2. Mother Primary Care-Giver (Psychodyn)</td>
<td style="padding:0.5rem;">Bowlby (1944, 1951) monotropy (86% thieves); Belsky (>20h daycare)</td>
<td style="padding:0.5rem;">Schaffer & Emerson (1964) 39%/75%; Field (1978) & Abraham (2014) fathers; Andersson (1992)</td>
<td style="padding:0.5rem;">Shared Parental Leave & female workforce GDP vs funding quality daycare</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">3. Conditioning Children (Behav)</td>
<td style="padding:0.5rem;">O'Leary & Drabman token economy; Webster-Stratton; Lovaas (1987) 47%</td>
<td style="padding:0.5rem;">Lepper et al. (1973) overjustification ($8.6\%$ vs $16.7\%$); Kohlberg Stage 1/2; ABA masking</td>
<td style="padding:0.5rem;">Minor consent & intrinsic joy vs £70k–£225k conduct-disorder savings</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.5rem;font-weight:700;">4. Eyewitness Testimony + Children (Cog)</td>
<td style="padding:0.5rem;">Loftus & Palmer (1974); Gabbert (2003) 71%; Loftus weapon focus; Leichtman & Ceci (1995) 72%</td>
<td style="padding:0.5rem;">Yuille & Cutshall (1986) 80%+; Geiselman CI (+41%); Goodman & Reed / ABE child free recall</td>
<td style="padding:0.5rem;">Devlin/Turnbull rules, ABE child protection & £1m wrongful conviction costs</td>
</tr>
<tr>
<td style="padding:0.5rem;font-weight:700;">5. Positive Psych Relevance (Pos)</td>
<td style="padding:0.5rem;">Myers & Diener (1995) Easterlin paradox; Kuyken (2015) MBCT; Fredrickson (2001)</td>
<td style="padding:0.5rem;">Held (2004) & Ehrenreich (2009) victim-blaming; Norem (2001) defensive pessimism; Purser McMindfulness</td>
<td style="padding:0.5rem;">Preventative NHS/ONS wellbeing budgets vs deflecting structural poverty</td>
</tr>
</tbody>
</table>`
  },

  {
    order: 10,
    title: 'Spotting Common Examiner Criticisms in Unit 2 Section A Reports',
    content: String.raw`<p>Recent WJEC Chief Examiner reports on Unit 2 highlight four recurring errors that cost capable AS students valuable marks—and how you will dodge every single one:</p>
<ol>
<li><strong>Forgetting the "(including children)" clause in Debate 4:</strong> Every time the Eyewitness Testimony debate appears, hundreds of candidates write three pages on Loftus and Palmer (1974) car crashes without mentioning a single child witness study! Always dedicate at least two rich paragraphs to child suggestibility (Leichtman & Ceci, 1995; Poole & Lindsay, 2001) AND child competence under ABE free-recall protocols!</li>
<li><strong>Describing Unit 1 therapy instead of debating societal relevance in Debate 5:</strong> Writing a generic summary of how mindfulness breathing works without debating <em>why modern affluent/burnout society needs or misuses positive psychology</em> (Easterlin paradox vs Ehrenreich/McMindfulness) misses the question focus.</li>
<li><strong>Dumping a bolt-on sentence at the very end ("Also this has economic implications"):</strong> Name specific figures and mechanisms—wrongful imprisonment costs vs police CI training; dual-earner tax revenue vs subsidised nursery staff ratios; £100bn UK mental ill-health loss vs £150 group MBCT!</li>
<li><strong>Confusing AS Contemporary Debates with A2 Unit 3 Controversies:</strong> Keep your syllabuses distinct—AS Unit 2 debates are the five specific topics in our grid above (whereas A2 Unit 3 covers sexism, cultural bias, animals and scientific status!).</li>
</ol>` + checkpoint(
      'Which error do WJEC Examiners Reports specifically warn caps marks when answering the Eyewitness Testimony contemporary debate?',
      [
        { label: 'Writing exclusively about adult car-crash studies like Loftus and Palmer (1974) while omitting psychological research and safeguards for CHILD eyewitnesses', correct: true, feedback: 'Spot on! Because the specification explicitly states "reliability of eye-witness testimony (including children)", omitting studies such as Leichtman and Ceci (1995), Poole and Lindsay (2001) and ABE child video interviews leaves half the brief unanswered.' },
        { label: 'Mentioning the UK Devlin Report (1976) and Turnbull judicial guidelines', correct: false, feedback: 'Quite the opposite—citing Devlin (1976), Turnbull guidelines and the Cognitive Interview earns top marks for social/legal implications!' },
        { label: 'Evaluating Yuille and Cutshall (1986) real-life shooting study alongside lab studies', correct: false, feedback: 'Contrasting lab studies with Yuille and Cutshall (1986) is a hallmark of Band 4 balanced evaluation!' },
        { label: 'Discussing Gabbert et al. (2003) co-witness conformity', correct: false, feedback: 'Gabbert et al. (2003) is excellent empirical evidence for adult memory contamination.' }
      ]
    )
  },

  {
    order: 11,
    title: 'Worked Case Application: Advising a Criminal Trial on Adult and Child Witnesses',
    content: String.raw`<p>Unit 2 sometimes tests Section A or synoptic concepts through applied problem-solving. Work through this courtroom scenario.</p>` +
    callout('case', 'Applied Scenario:', 'Following a burglary at dusk, two adult neighbours chatted together on the pavement for twenty minutes before police arrived, and a five-year-old boy saw the intruder climb over the garden wall. An inexperienced officer asked the boy three times: "He was wearing a black hoodie with a scar, wasn\'t he?" Explain the psychological threats to reliability here and how police should have interviewed the witnesses instead.') +
    String.raw`<h4>Psychological Analysis</h4>
<ul>
<li><strong>Co-witness contamination (adults):</strong> Chatting for twenty minutes before giving separate statements risks <strong>co-witness conformity</strong> (Gabbert et al., 2003, where 71% incorporated unseen details from a co-witness), blending both neighbours' incomplete dusk perceptions into falsely confident corroboration. Police should separate witnesses immediately upon arrival and conduct individual <strong>Enhanced Cognitive Interviews</strong> (Geiselman et al., 1985: context reinstatement, report everything, reverse order).</li>
<li><strong>Child authority compliance & leading suggestion (5-year-old):</strong> Asking a closed tag question (<em>"...wasn't he?"</em>) three times exploits a preschooler's social deference to adult police authority (Moston, 1987) and immature source monitoring (Poole & Lindsay, 2001; Leichtman & Ceci, 1995), risking permanent reconstruction of the child's memory. Instead, a trained specialist officer should conduct a video-recorded <strong>Achieving Best Evidence (ABE) / NICHD</strong> interview starting with rapport-building and open free-recall prompts (<em>"Tell me everything you saw in the garden"</em>), where five-year-olds achieve high accuracy!</li>
</ul>`
  },

  {
    order: 12,
    title: 'Annotated 20-Mark Model Essay: Reliability of Eyewitness Testimony (Including Children)',
    content: String.raw`<p>Study how to pace a full-mark 20-mark response on Debate 4.</p>` +
    callout('case', 'Exam-Style Question (20 marks):', 'Explore both sides of the contemporary debate over the reliability of eye-witness testimony (including children). [20 marks]') +
    String.raw`<h4>Model Band 4 Response</h4>
<p>Whether courts can trust human eyewitness memory—both in adults and in young children—sits at the heart of cognitive psychology's impact on criminal justice. Substantial experimental evidence demonstrates that eyewitness memory is actively reconstructive rather than a literal video recording, making it dangerously vulnerable to distortion. In adults, <strong>Loftus and Palmer (1974)</strong> showed that replacing <em>contacted</em> with <em>smashed</em> inflated speed estimates by $9\text{ mph}$ and caused 32% (versus 12% of controls) to recall non-existent broken glass a week later, while <strong>Gabbert et al. (2003)</strong> found 71% of co-witnesses reported unseen crime details after brief discussion, and <strong>Loftus et al. (1987)</strong> demonstrated that anxiety-inducing weapons dropped culprit identification from 49% to 33%. Young children below age seven face heightened vulnerability due to immature prefrontal source monitoring and compliance toward adult authority: <strong>Poole and Lindsay (2001)</strong> found over 40% of children confused parent-read story details with real events, and <strong>Leichtman and Ceci (1995)</strong> showed that combining pre-event stereotypes with repeated suggestive questions led 72% of 3-to-4-year-olds to falsely accuse an innocent visitor ("Sam Stone").</p>
<p>Conversely, dismissing all adult and child eyewitnesses as inherently unreliable overgeneralises artificial laboratory tasks where student volunteers face zero real-world consequences (Foster et al., 1994). When <strong>Yuille and Cutshall (1986)</strong> re-interviewed real witnesses to a fatal Vancouver shooting five months later, recall exceeded 79% accuracy and resisted leading questions, while Christianson and Hübinette (1993) found terrified bank-robbery tellers recalled over 75% of details accurately. Crucially, reliability depends heavily on <em>how</em> police elicit memories: Köhnken et al. (1999) meta-analysis of 55 studies showed Geiselman et al. (1985) <strong>Cognitive Interview</strong> (context reinstatement, report everything, reverse order, change perspective) boosts accurate adult recall by 41%. Similarly, Goodman and Reed (1986) and Lamb et al. (2007) proved that when preschool and primary children are interviewed early using non-leading, open free-recall prompts under UK <strong>Achieving Best Evidence (ABE)</strong> video protocols, their spontaneous testimony is highly accurate.</p>
<p>The ethical, social and economic stakes are profound. Innocence Project DNA exonerations reveal mistaken eyewitnesses contributed to ~70% of overturned convictions, ruining innocent lives (ethical harm) and costing taxpayers millions in prison and £1m compensation payouts while true offenders remain at large (economic cost). Socially, psychological research drove the UK Devlin Report (1976) and Turnbull warnings barring uncorroborated single-ID convictions alongside ABE live-link protections—ensuring vulnerable child abuse victims can still access justice safely without sacrificing fair-trial safeguards.</p>`
  },

  {
    order: 13,
    title: 'Annotated 20-Mark Model Essay: Relevance of Positive Psychology Today',
    content: String.raw`<p>Now inspect a second top-band model essay covering Debate 5 so you have complete models for both cognitive and positive debates.</p>` +
    callout('case', 'Exam-Style Question (20 marks):', 'Critically discuss the relevance of positive psychology in today\'s society. [20 marks]') +
    String.raw`<h4>Model Band 4 Response</h4>
<p>Proponents argue positive psychology has never been more relevant than in twenty-first-century post-industrial society. Although Western material living standards have doubled since the 1950s, <strong>Myers and Diener (1995)</strong> exposed the Easterlin paradox: American "very happy" rates stagnated around 32 to 35% while youth anxiety and burnout climbed. By shifting scientific inquiry from repairing pathology toward cultivating Seligman (2002) pleasant, engaged (Csikszentmihalyi <em>flow</em>) and meaningful life, positive psychology offers evidence-based tools for modern flourishing. Clinically, <strong>Kuyken et al. (2015)</strong> demonstrated across 424 patients that 8-week Mindfulness-Based Cognitive Therapy (MBCT) matches maintenance antidepressants in preventing depressive relapse, earning NHS NICE endorsement. Preventatively, school resilience curricula (Seligman et al., 2009) and gratitude interventions (Emmons & McCullough, 2003) build psychological coping reserves (Fredrickson, 2001 Broaden-and-Build theory), while macroeconomically, positive psychology inspired the UK ONS National Well-Being metrics and Wales Well-being of Future Generations Act (2015).</p>
<p>However, critics argue naive positive psychology can be socially tone-deaf and ethically harmful when divorced from structural reality. <strong>Held (2004)</strong> and <strong>Ehrenreich (2009)</strong> condemn a "tyranny of the positive attitude": claiming 40% of happiness reflects voluntary mindset risks blaming cancer patients (despite Coyne et al., 2010 finding zero attitude-survival link) or families in poverty for their own distress. In workplaces, Purser (2019) critiques corporate "McMindfulness" apps used cheaply by employers to pacify overworked staff instead of funding fair pay and safe staffing—a regressive economic shortcut. Psychologically, <strong>Lazarus (2003)</strong> and <strong>Norem (2001)</strong> prove "negative" emotions serve vital adaptive functions: forcing anxious defensive pessimists to think optimistically actively impairs their exam performance, while anger drives collective social reform. Furthermore, Christopher and Hickinbottom (2008) highlight Western individualistic ethnocentrism in equating wellbeing with personal self-esteem.</p>
<p>Ultimately, while unregulated commercial pop-positivity risks victim-blaming, rigorous "Second Wave" positive psychology (Ivtzan et al., 2016)—integrating affordable NHS MBCT (~£150/person vs £100bn national mental ill-health costs, Layard, 2005) alongside structural anti-poverty policy and respect for realistic negative emotion—remains highly relevant to contemporary public health.</p>`
  },

  {
    order: 14,
    title: 'Rapid Self-Test: Matching Evidence to Implications Across Section A',
    content: String.raw`<p>Test your speed at linking specific empirical studies to ethical, social and economic implications before moving into Section B Research Methods.</p>` +
    practice(
      '(a) State one economic argument FOR and one ethical argument AGAINST corporate workplace mindfulness programmes. (b) State why UK courts introduced Turnbull guidelines (1977) rather than banning human eyewitnesses altogether.',
      '<p>(a) <strong>Economic argument FOR:</strong> Workplace stress and depression cost the UK economy billions in sickness absence and staff turnover; low-cost group mindfulness courses (MBSR/MBCT) measurably reduce perceived stress and relapse (Kuyken et al., 2015), saving employers and the NHS substantial sums. <strong>Ethical argument AGAINST:</strong> Purser (2019) warns of "McMindfulness"—ethically shifting responsibility for toxic workloads, unsafe staffing or low wages onto individual workers resilience while neglecting employer duty of care (plus ~5–8% risk of meditation-triggered anxiety/dissociation if unscreened, Lindahl et al., 2017).<br>(b) Banning all eyewitnesses would prevent prosecution of violent and sexual crimes lacking CCTV or DNA, denying victims justice; instead, Turnbull guidelines require judges to instruct juries on specific cognitive factors affecting accuracy (ADVOKATE) and seek corroborating evidence, balancing victim protection with fair-trial safeguards against wrongful conviction.</p>'
    )
  },

  {
    order: 15,
    title: 'AS Unit 2 Section A Complete! Summary and Bridge to Section B',
    content: String.raw`<p>Bravo—all five <strong>WJEC AS Unit 2 Section A Contemporary Debates</strong> are now complete! Lock in Lesson 7 before entering <strong>Unit 2 Section B (Principles of Research & Research Methods)</strong> in Lesson 8:</p>
<ul>
<li><strong>Debate 4 (Eyewitness Testimony Including Children):</strong>
  <ul>
  <li><em>Unreliability:</em> Loftus & Palmer (1974) leading verbs (40.8 vs 31.8 mph; 32% broken glass), Loftus et al. (1978) Stop/Yield signs (75%), Gabbert et al. (2003) co-witness conformity (71%), Loftus (1987) weapon focus (33% vs 49%), Valentine & Mesout (2009) anxiety (17% vs 75%); children: Poole & Lindsay (2001) >40% source-monitoring errors & Leichtman & Ceci (1995) "Sam Stone" 72% false accusation.</li>
  <li><em>Reliability & Safeguards:</em> Yuille & Cutshall (1986) 79–84% real shooting accuracy, Christianson & Hübinette (1993) bank tellers, Geiselman et al. (1985) Cognitive Interview (+41% recall in Köhnken meta-analysis), Goodman & Reed / Lamb NICHD & UK ABE open child free recall + Devlin/Turnbull & Innocence Project (70%) implications.</li>
  </ul>
</li>
<li><strong>Debate 5 (Relevance of Positive Psychology Today):</strong>
  <ul>
  <li><em>Relevant:</em> Myers & Diener (1995) Easterlin wealth paradox, Seligman school resilience, Kuyken et al. (2015) NHS MBCT, Fredrickson (2001) Broaden-and-Build, ONS/Wales Wellbeing policy & £100bn Layard mental-health economics.</li>
  <li><em>Critiques:</em> Held (2004) & Ehrenreich (2009) tyranny of positivity / cancer victim-blaming (Coyne et al., 2010), Purser (2019) McMindfulness, Lazarus (2003) & Norem (2001) defensive pessimism, Brown et al. (2013) positivity-ratio critique & Western individualism $\rightarrow$ resolved by Second Wave Positive Psychology.</li>
  </ul>
</li>
</ul>` + checkpoint(
      'Final Lesson 7 mastery check: Which meta-analytic finding demonstrates the practical effectiveness of Geiselman et al. (1985) Cognitive Interview for adult eyewitnesses?',
      [
        { label: 'Köhnken et al. (1999) meta-analysis of 55 studies showed a 41% increase in correct details recalled compared with standard police interviews', correct: true, feedback: 'Exact precision! Quoting Köhnken et al. (1999) 41% boost alongside the four CI mnemonics makes any Debate 4 essay shine.' },
        { label: 'Gabbert et al. (2003) showed 71% of witnesses became 100% immune to co-witness conformity', correct: false, feedback: 'Careful! Gabbert et al. (2003) showed the opposite: 71% reported UNSEEN items after co-witness discussion!' },
        { label: 'Leichtman and Ceci (1995) showed 72% of three-year-olds mastered reverse-order recall', correct: false, feedback: 'Not quite. 72% was the false-accusation rate against Sam Stone among 3-to-4-year-olds given stereotypes and suggestive questions.' },
        { label: 'Valentine and Mesout (2009) showed high terror raised London Dungeon recall from 17% to 99%', correct: false, feedback: 'Reversed! High anxiety in the Horror Labyrinth dropped accurate actor descriptions to 17% versus 75% in low-anxiety visitors.' }
      ]
    )
  }
];