/*
 * CCEA A2 Health & Social Care - Unit A2 1: Applied Research
 * Pages 12 to 22 of 22. Quantitative stats, charts, thematic coding, triangulation,
 * evaluation, recommendations, NI case study, Band 4 exemplar, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 12,
    title: 'Stage 4a: organising raw data and choosing the right quantitative chart',
    content: String.raw`
<p>Once your completed questionnaires return, raw piles of forms do not speak for themselves. Stage 4 of your CCEA portfolio rewards clean organisation, accurate chart selection and mathematical honesty. Study the three-chart selection guide below first.</p>` +
    figure(
      'hsc-a21-chart-selection.png',
      'Clean 2D textbook diagram showing three cards: Pie Chart for mutually exclusive parts of 100%, Bar Chart for comparing discrete categories or multi-select items, and Line Graph for continuous trends over time.',
      'Figure 1.3: Matching each quantitative variable to its valid graphical display in CCEA Unit A2 1.'
    ) + String.raw`
<h4>Rules for professional tables and graphs</h4>
<ul>
<li><strong>Summary frequency tables:</strong> always report <em>both</em> raw headcount ($n$) and percentage ($\\%$) alongside total sample size ($N = 20$), so $75\\%$ is clearly understood as $15\text{ out of }20$ rather than mistaking $3\text{ out of }4$ for a massive survey!</li>
<li><strong>Pie charts:</strong> reserve strictly for <strong>mutually exclusive single-choice categories that sum to $100\\%$</strong> (e.g. respondent age bracket or Yes/No/Unsure), ideally with 2 to 5 clear slices. <em>Never</em> put a "Tick all that apply" question into a pie chart!</li>
<li><strong>Simple and clustered bar charts:</strong> ideal for discrete categories, 5-point Likert distributions, multi-select checklists, and side-by-side subgroup comparisons (e.g. comparing male vs female or under-40 vs 40+ carers).</li>
<li><strong>Line graphs:</strong> use only when the horizontal $x$-axis is a continuous scale or time interval.</li>
</ul>` +
    checkpoint(
      'In a questionnaire of 20 respondents, Question 4 asks: "Which of the following stress-management supports have you used? Tick ALL that apply." Twelve tick Exercise, ten tick Talking to friends, six tick GP advice, and four tick Apps. Which graph is valid here?',
      [
        { label: 'A pie chart, because every questionnaire item must be shown as slices of 100%', correct: false, feedback: 'Not quite. Because respondents could tick multiple options, total ticks equal 32 across 20 people (160%), so pie-chart slices of 100% would be mathematically invalid.' },
        { label: 'A bar chart showing the number or percentage of respondents selecting each option (with N = 20 stated)', correct: true, feedback: 'Exactly right! A bar chart accurately compares non-mutually-exclusive options where each bar is out of 20 respondents without falsely implying the choices sum to 100%.' },
        { label: 'An unlabelled scattergram', correct: false, feedback: 'Not quite. Scattergrams plot two continuous variables per individual, whereas categorical frequency counts require a labelled bar chart.' },
        { label: 'No graph or table is allowed for multi-select questions', correct: false, feedback: 'Not quite. Multi-select questions display cleanly in a frequency table and bar chart.' }
      ]
    )
  },

  {
    order: 13,
    title: 'Stage 4b: worked calculations — percentages, mean, median, mode and range',
    content: String.raw`
<p>Calculating descriptive statistics alongside percentages lifts your Stage 4 quantitative analysis from basic GCSE tallying to genuine A-Level precision. Follow the worked care-research example step by step so you can apply every measure accurately.</p>
<h4>Worked example: weekly hours of unpaid care ($N = 9$ family carers)</h4>
<p>Suppose nine adult family carers report the following weekly hours of informal care: $8,\ 10,\ 12,\ 12,\ 14,\ 15,\ 18,\ 21,\ 61\text{ hours}$.</p>
<ol>
<li><strong>Percentage checking a criterion:</strong> how many provide $\ge 35\text{ hours/week}$ (the Carer's Allowance threshold)? Only $1\text{ out of }9$: $\frac{1}{9} \times 100 = 11.1\\%$ (to 1 d.p.).</li>
<li><strong>Mean (arithmetic average):</strong> add all nine values and divide by $N$:
$$\text{Mean} = \frac{8 + 10 + 12 + 12 + 14 + 15 + 18 + 21 + 61}{9} = \frac{171}{9} = 19.0\text{ hours/week}$$</li>
<li><strong>Median (middle value when ordered lowest to highest):</strong> for $N = 9$, the middle position is $\frac{9 + 1}{2} = \text{5th value}$, which is <strong>$14\text{ hours/week}$</strong>. (If $N = 10$, take the midpoint of the 5th and 6th ordered values!)</li>
<li><strong>Mode (most frequent score):</strong> <strong>$12\text{ hours/week}$</strong> (appears twice).</li>
<li><strong>Range (spread from highest minus lowest):</strong> $61 - 8 = \mathbf{53\text{ hours}}$.</li>
</ol>
<p>Pause and interpret those numbers like a Band 4 researcher! Notice how the single live-in dementia carer providing $61\text{ hours}$ pulled the <strong>mean ($19.0\text{ hrs}$)</strong> well above seven of the nine carers! Reporting the <strong>median ($14\text{ hrs}$) alongside the mean and range</strong> prevents extreme outliers misleading your reader.</p>` +
    practice(
      'Eight residential care assistants rate their shift workload on a 1-to-10 scale as: 5, 6, 7, 7, 7, 8, 8, 10. Calculate (a) the percentage scoring 7 or above, (b) the mean, (c) the median, (d) the mode, and (e) the range.',
      String.raw`<p>(a) Six out of eight scored $\ge 7$: $\frac{6}{8} \times 100 = \mathbf{75\%}$.<br>(b) <strong>Mean:</strong> $\frac{5 + 6 + 7 + 7 + 7 + 8 + 8 + 10}{8} = \frac{58}{8} = \mathbf{7.25}$.<br>(c) <strong>Median:</strong> ordered values have $N = 8$, so take the midpoint of the 4th ($7$) and 5th ($7$) values $= \mathbf{7}$.<br>(d) <strong>Mode:</strong> $\mathbf{7}$ (occurs three times).<br>(e) <strong>Range:</strong> $10 - 5 = \mathbf{5}$.</p>`
    )
  },

  {
    order: 14,
    title: 'Stage 4c: step-by-step thematic coding of qualitative data',
    content: String.raw`
<p>Numbers tell you <em>what proportion</em> of respondents experienced a barrier, while qualitative responses explain <em>how</em> that barrier feels in daily life. Never dump raw interview transcripts or open-box comments into an appendix without analysing them in your main text!</p>
<h4>Braun and Clarke's systematic thematic analysis in four steps</h4>
<ol>
<li><strong>Familiarisation and anonymised transcription:</strong> read all open questionnaire comments and your interview transcript twice, replacing any personal or clinic names with neutral codes (e.g. <em>Respondent 11</em>, <em>Health Visitor A</em>).</li>
<li><strong>Initial line-by-line coding:</strong> highlight recurring phrases with distinct colours (for instance highlighting <em>"no evening bus"</em>, <em>"£24 taxi fare"</em> and <em>"22-mile round trip"</em> in blue, and <em>"felt judged"</em> or <em>"ashamed to admit struggling"</em> in amber).</li>
<li><strong>Collating codes into overarching analytical themes:</strong> group related codes into 3 or 4 named themes (e.g. <em>Theme 1: Rural transport and cost barriers</em>; <em>Theme 2: Perceived stigma around requesting statutory help</em>).</li>
<li><strong>Weaving concise verbatim quotes + outlier views into prose:</strong> embed short, punchy quotations inside your analytical sentences, and deliberately report <strong>contrasting/disconfirming responses</strong> ("Conversely, Respondent 4 praised flexible telephone reviews") to demonstrate freedom from confirmation bias.</li>
</ol>` +
    practice(
      'Read these three open-ended survey responses from sixth-formers on exam stress: R2: "I stay on TikTok until 1am and wake up exhausted." R7: "My phone notifications keep pinging past midnight so I only get five hours sleep." R14: "School revision workshops are helpful, though I lose sleep scrolling late at night." Identify the common theme and write two analytical sentences incorporating evidence.',
      '<p><strong>Identified theme:</strong> Late-night smartphone use and sleep disruption. <strong>Model analytical sentences:</strong> Across the open-ended responses, a prominent theme was late-night screen exposure curtailing restorative sleep during revision periods. Three respondents linked evening phone habits directly to fatigue, with R2 reporting staying on social media "until 1am" and R7 noting that midnight notifications reduced sleep to "five hours", even when school study support itself was viewed positively (R14).</p>'
    )
  },

  {
    order: 15,
    title: 'Stage 4d: methodological triangulation — linking stats, quotes and literature',
    content: String.raw`
<p>How do you step up from Level 2 description ("Chart 3 shows 75% said waiting lists") to Level 4 critical analysis? By practising <strong>methodological triangulation</strong>: cross-verifying your quantitative statistics, your qualitative quotes and your Stage 2 literature review in every major subsection. Study the triangulation diagram below.</p>` +
    figure(
      'hsc-a21-triangulation-analysis.png',
      'Clean 2D textbook diagram showing Secondary Literature, Quantitative Primary Stats and Qualitative Primary Quotes converging into a central Triangulated Conclusion and Practice Recommendation.',
      'Figure 1.4: Methodological triangulation uniting all three evidence strands in CCEA Unit A2 1.'
    ) + String.raw`
<h4>The four-sentence Band 4 analytical paragraph template</h4>
<ol>
<li><strong>Quantitative headline:</strong> <em>"Figure 3 demonstrates that 15 out of 20 surveyed sixth-formers (75%) identified service waiting times as the primary barrier to youth counselling, compared with only 3 respondents (15%) citing clinic location."</em></li>
<li><strong>Qualitative meaning:</strong> <em>"Interview testimony explains why delays deter engagement; Youth Worker A observed that 'sixteen-year-olds who pluck up courage in October frequently disengage when told an initial assessment will take until March'."</em></li>
<li><strong>Secondary literature comparison (agreement or divergence):</strong> <em>"This corroborates the NI Youth Wellbeing Survey (Bunting et al., 2020) and Action Mental Health reports on post-pandemic CAMHS bottlenecks, although transport was less salient in this urban Belfast sample than in rural PHA studies."</em></li>
<li><strong>Explicit link to hypothesis/aim:</strong> <em>"Consequently, the primary data supports Hypothesis 1 for urban youth."</em></li>
</ol>` +
    checkpoint(
      'What happens in your analysis if one of your primary findings contradicts a statistic in your secondary literature review?',
      [
        { label: 'You must alter your questionnaire tallies so they match the published report', correct: false, feedback: 'Not quite. Falsifying data is academic misconduct. Divergent findings are normal in small-scale research and reward thoughtful explanation.' },
        { label: 'You delete that source from your literature review so nobody notices', correct: false, feedback: 'Not quite. Hiding contradictory evidence weakens your critical evaluation; moderators reward discussing both agreement and divergence.' },
        { label: 'You report both honestly and analyse methodological or contextual reasons for the difference (such as urban vs rural sample or small opportunity sample)', correct: true, feedback: 'Exactly right! Explaining why your local 20-person sample differed from a regional NISRA or PHA survey demonstrates high-level AO3 analytical reasoning.' },
        { label: 'Your hypothesis is automatically disqualified from moderation', correct: false, feedback: 'Not quite. Disproving or partially supporting a hypothesis earns just as many marks as confirming it when analysed accurately.' }
      ]
    )
  },

  {
    order: 16,
    title: 'Stage 5a: critically evaluating reliability, validity and sources of bias',
    content: String.raw`
<p>Every research project — even a million-pound clinical trial — carries methodological trade-offs. In Stage 5, moderators award top marks for candid, technical critique rather than claiming "My survey had no weaknesses".</p>
<h4>Four evaluative dimensions to examine systematically</h4>
<ul>
<li><strong>Internal &amp; external reliability (consistency/replicability):</strong> standardised closed and 5-point Likert items scored identically give high reliability; conversely, one-off semi-structured interviews in busy staffrooms or single-afternoon snapshots lower replicability.</li>
<li><strong>Internal &amp; ecological validity (accuracy/truthfulness):</strong> piloting and guaranteeing anonymity strengthen validity, whereas <strong>social desirability bias</strong> (under-reporting screen time or work shortcuts), <strong>acquiescence bias</strong>, <strong>recall error</strong> and <strong>Hawthorne observer effects</strong> threaten validity.</li>
<li><strong>Sample size, skew and generalisability:</strong> state your exact $N$ and demographic breakdown honestly! An opportunity sample of $N = 18$ (15 females, 3 males) in one County Down school or care home cannot be generalised statistically to all 1.9 million Northern Ireland citizens.</li>
<li><strong>Critique of secondary research:</strong> reflect on currency gaps, charity campaigning emphasis, paywalled journal access or Great Britain vs Northern Ireland HSC structural differences encountered during Stage 2.</li>
</ul>` +
    checkpoint(
      'A student surveys 18 female and 2 male sixth-formers at one grammar school in Newry using an anonymous piloted questionnaire. Which evaluative judgement is most accurate?',
      [
        { label: 'High generalisability across all Northern Ireland teenagers, but zero reliability', correct: false, feedback: 'Not quite. Standardised questionnaires have good reliability, whereas an 18-female, single-school sample has low generalisability across all teenagers.' },
        { label: 'Good internal reliability from standardised piloted items and higher honesty from anonymity, but low generalisability due to small sample size, gender skew and single-school opportunity bias', correct: true, feedback: 'Exactly right! Naming both methodological strengths (piloting, standardised items, anonymity reducing social desirability) and exact sampling limits (N = 20, 90% female, single school) earns top evaluation credit.' },
        { label: 'Complete invalidity because anonymous respondents always lie on every question', correct: false, feedback: 'Not quite. Anonymity actually reduces social desirability bias and encourages more candid answers on sensitive health habits.' },
        { label: 'Illegal under ORECNI because sixth-formers cannot answer anonymous peer questionnaires', correct: false, feedback: 'Not quite. Consenting 16 to 18 year old peers answering a benign, teacher-approved anonymous questionnaire is a standard, ethical A2 1 design.' }
      ]
    )
  },

  {
    order: 17,
    title: 'Stage 5b: writing realistic, evidence-linked recommendations for HSC practice',
    content: String.raw`
<p>Your Unit A2 1 portfolio closes by answering the "So what?" question: how should local practitioners, managers or future researchers act on what you discovered? Weak portfolios tack on sweeping wish-lists ("Stormont should abolish all waiting lists tomorrow"); top-band portfolios write <strong>3 to 4 targeted, cost-realistic, evidence-anchored recommendations</strong>.</p>
<h4>Every recommendation must pass the three-link test</h4>
<ol>
<li><strong>Explicit primary-evidence anchor:</strong> cite the exact statistic or interview theme from your own Stage 4 findings that justifies the action (e.g. <em>"Directly addressing the finding in Figure 4 that 70% (14/20) scrolled smartphones after midnight..."</em>).</li>
<li><strong>Named local actor and concrete mechanism:</strong> specify <em>who</em> does <em>what</em> and <em>when</em> (e.g. <em>"The school Head of Pastoral Care should embed a 20-minute sleep-hygiene and notification-curfew workshop into Year 13 September induction..."</em>).</li>
<li><strong>Feasibility and resource realism:</strong> acknowledge modest staff time or printing costs realistically, plus include one <strong>methodological recommendation for future research</strong> (e.g. <em>"Future studies should use stratified sampling across urban and rural FE colleges with $N \ge 100$ and longitudinal exam-season follow-up"</em>).</li>
</ol>` +
    practice(
      'Critique this weak Stage 5 recommendation and rewrite it to Band 4 standard: "The NHS should hire 5,000 extra dementia nurses so carers never feel tired." (Assume your Figure 2 showed 12/15 rural carers did not know how to request a statutory Carer Assessment.)',
      '<p><strong>Critique:</strong> It cites "NHS" rather than Northern Ireland\'s HSC Trusts, proposes an unrealistic multi-million-pound national hiring target detached from a local student study, and ignores the actual primary finding (low awareness of Carer\'s Assessments). <strong>Band 4 rewrite:</strong> "Directly addressing the finding in Figure 2 that 80% (12/15) of surveyed rural carers were unaware of their right to an independent Carer\'s Assessment under the <em>Carers and Direct Payments Act (NI) 2002</em>, local GP Practice Reception and Multidisciplinary Social Work Assistants should display a plain-English Carer Self-Referral card at prescription collection desks and hand Carers NI signposting packs to anyone registering as an unpaid carer."</p>'
    )
  },

  {
    order: 18,
    title: 'Portfolio quality checklist: appendices, ethics audit and avoiding pitfalls',
    content: String.raw`
<p>Before we examine a complete Northern Ireland student case study and Band 4 writing extract, run through the moderator's structural checklist so zero administrative or formatting oversights cost you marks:</p>
<ul>
<li><strong>Clear contents page and numbered figures/tables:</strong> every chart and frequency table numbered sequentially (<em>Table 1, Figure 1, Figure 2...</em>) with sample size ($N$), units and axis labels clearly displayed.</li>
<li><strong>Complete, clean Appendices (zero real names!):</strong> include (a) your pre-pilot draft instrument highlighting what changed after piloting; (b) your final blank questionnaire and semi-structured interview schedule; (c) blank Participant Information Sheet, Consent Form and signed/anonymised host Gatekeeper Permission note; and (d) raw summary tally table and anonymised interview transcript.</li>
<li><strong>Golden-thread audit:</strong> check that every research question from Stage 1 is answered in Stage 4, compared against Stage 2 literature, critiqued in Stage 5a, and matched to a recommendation in Stage 5b.</li>
<li><strong>Zero secondary/primary muddle:</strong> never call reading a NISRA PDF "my primary research", and never leave an in-text Harvard citation missing from your final alphabetical reference list!</li>
</ul>` +
    checkpoint(
      'Which combination of documents belongs in a well-organised CCEA Unit A2 1 portfolio appendix (with all real personal and workplace names removed)?',
      [
        { label: 'Twenty completed questionnaires displaying every respondent home address and signature', correct: false, feedback: 'Not quite! Including participants real names, signatures or addresses in your submitted portfolio breaches anonymity/confidentiality and UK GDPR.' },
        { label: 'Pre-pilot and final blank instruments, blank Participant Information and Consent sheets, raw summary tally sheet and anonymised interview transcript', correct: true, feedback: 'Exactly right! Clean blank ethics/instrument templates alongside anonymised summary tallies and coded transcripts evidence every stage safely and ethically.' },
        { label: 'Wikipedia printouts with no dates or authors', correct: false, feedback: 'Not quite. Wikipedia is not an authoritative secondary source, and literature is synthesised inside Stage 2 with Harvard referencing.' },
        { label: 'Photographs of nursery children faces taken on a personal phone', correct: false, feedback: 'Not quite. Taking identifiable photos of children breaches safeguarding and data protection rules.' }
      ]
    )
  },

  {
    order: 19,
    title: 'Applied Northern Ireland case study: Aoife A2 1 portfolio on young adult carers',
    content: String.raw`
<p>Let us put all five stages together in a realistic Northern Ireland student portfolio scenario so you can spot top-band design decisions and honest evaluative limits like a CCEA moderator.</p>` +
    callout('case', 'Portfolio case brief: Aoife (original scenario).', 'Aoife, a Year 14 Double Award student in Ballymena, sets her aim: "To investigate the academic and emotional challenges experienced by young adult carers aged 16 to 24 in County Antrim and evaluate awareness of support services." In her literature review, she synthesises NISRA Census unpaid-care statistics, a Carers NI report, Barnardo NI Young Adult Carers findings, and a peer-reviewed journal article by Becker (2007) using Harvard citations. After piloting her draft questionnaire on two classmates (fixing an overlapping "16 to 18 / 18 to 20" age box and replacing the term "statutory carer assessment" with plain English), she distributes an anonymous online form via a college student-support noticeboard ($N = 16$) and conducts a 20-minute semi-structured interview with a college pastoral counsellor.') + String.raw`
<p>Pause and trace Aoife's golden thread. Aoife earns strong credit across all five stages: (1) she selected adult participants aged 16 to 24 plus a practitioner, avoiding unsupervised research on under-16s; (2) her literature review blends statutory (NISRA), voluntary (Carers NI, Barnardo's NI) and academic (Becker, 2007) sources; (3) she documented two concrete pilot refinements; and (4) she used <strong>methodological triangulation</strong> by pairing 16 mixed-methods questionnaires with a semi-structured practitioner interview.</p>
<p>In Stage 5, Aoife evaluates two honest limitations: recruiting via one college noticeboard is <strong>self-selecting opportunity sampling</strong> ($N = 16$), missing young adult carers NEET (not in education, employment or training) or too busy caring to read student boards; and interviewing one counsellor captures a single institutional perspective.</p>` +
    practice(
      'Aoife finds that 13 out of 16 young adult carers (81%) did not know they could request flexible coursework deadlines or a Carer Assessment, and her counsellor noted that carers only disclose their role during exam crisis. Write two realistic, evidence-based recommendations Aoife should propose.',
      '<p><strong>Recommendation 1 (College pastoral practice):</strong> Further and higher education colleges should add a confidential, plain-English "Unpaid Caring Responsibilities" tick-box and support leaflet to September enrolment packs so pastoral teams identify young adult carers proactively before exam crises arise (directly addressing the 81% low-awareness finding and the counsellor disclosure observation). <strong>Recommendation 2 (Statutory/voluntary outreach):</strong> Northern HSC Trust Carer Coordinators and Carers NI should co-deliver a short 15-minute awareness briefing and QR-code guide during college induction week explaining legal rights under the <em>Carers and Direct Payments Act (NI) 2002</em>.</p>'
    )
  },

  {
    order: 20,
    title: 'Annotated Band 4 portfolio extract: analytical commentary and methodological critique',
    content: String.raw`
<p>Study the annotated Level 4 Stage 4 and Stage 5 paragraphs below to see how smoothly statistics, verbatim quotes and secondary HSC literature weave into continuous analytical prose.</p>` +
    callout('task', 'Portfolio writing focus (Analysis & Evaluation band):', 'Integrate primary quantitative data, qualitative responses and secondary literature, followed by a rigorous methodological critique.') + String.raw`
<h4>Model Level 4 portfolio extract</h4>
<p><strong>Analytical findings paragraph (Stage 4):</strong> <em>As illustrated in Figure 2, 14 of the 20 surveyed healthcare assistants (70%) working in private residential care reported experiencing moderate-to-high work-related emotional exhaustion at least three times per week, with a mean stress rating of 4.1 out of 5 (median = 4.0, range = 2 to 5). Open-ended responses illuminated the key driver behind these figures: nine respondents cited covering short-notice staff absences, with Respondent 8 stating, "When two staff call in sick on a dementia wing, you rush personal care and go home feeling guilty that you had no time to sit and chat." This primary finding closely reflects secondary evidence from the Royal College of Nursing and NISCC workforce briefings, which link staffing pressures to moral distress when practitioners feel unable to uphold person-centred care values fully. However, three respondents with over ten years' experience reported low stress (rating 2 out of 5), attributing their resilience to supportive fortnightly supervision from their registered manager, echoing RQIA inspection findings on well-led homes.</em></p>
<p><strong>Methodological evaluation paragraph (Stage 5):</strong> <em>While the anonymous self-completion questionnaire achieved high internal reliability through standardised 5-point Likert items and encouraged candid disclosure of workplace guilt without fear of employer reprisal, several limitations restrict wider generalisation. Relying on a snowball and opportunity sample of 20 care assistants across two homes in County Down over-represented night-shift staff (65% of respondents), whose lone-working pressures may inflate stress scores compared with day teams. Furthermore, self-reported stress on a single afternoon captures a cross-sectional snapshot that may be swayed by one unusually difficult shift rather than year-round experience. Future research should use stratified sampling across all five HSC Trust areas and compare statutory versus private care homes longitudinally.</em></p>` +
    checkpoint(
      'What makes the analytical paragraph above reach Level 4 rather than staying in Level 2?',
      [
        { label: 'It lists every respondent individual score from 1 to 20 without commentary', correct: false, feedback: 'Not quite. Listing raw numbers mechanically without summary statistics, qualitative meaning or secondary comparison is Level 1 or Level 2 description.' },
        { label: 'It integrates percentages, mean/median/range, verbatim qualitative evidence, secondary workforce literature AND a contrasting subgroup pattern', correct: true, feedback: 'Exactly right! Weaving descriptive statistics, thematic quotes, secondary sources (NISCC/RQIA) and contrasting subgroup nuance into one coherent argument exemplifies Level 4 analysis.' },
        { label: 'It avoids mentioning any secondary sources until the bibliography', correct: false, feedback: 'Not quite. Explicitly comparing primary data back to your Stage 2 literature review inside your analysis is essential for top marks.' },
        { label: 'It claims the 20-person sample proves causation across every care home in Europe', correct: false, feedback: 'Not quite. Overclaiming causation from a small cross-sectional opportunity sample loses evaluation marks; cautious, precise interpretation scores highest.' }
      ]
    )
  },

  {
    order: 21,
    title: 'Portfolio and assessment practice questions with model guidance',
    content: String.raw`
<p>Test your command of Unit A2 1 across all five portfolio sections. Draft your responses first before expanding the model guidance and criteria.</p>
<h4>Task 1: Critiquing secondary sources (AO3)</h4>
<p>You are researching the impact of screen time on toddler speech development for Unit A2 1. Compare the strengths and limitations of using (a) a peer-reviewed Royal College of Speech and Language Therapists journal study from 2023 and (b) a parenting influencer blog post sponsored by an educational tablet brand.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Balanced appraisal of currency, expertise, peer review, sample rigour and commercial bias.<br><strong>Model answer:</strong> (a) The 2023 peer-reviewed RCSLT journal article offers high academic credibility and currency: its methodology, sample size and statistical controls have been scrutinised by independent clinical experts before publication, making its conclusions reliable for a CCEA literature review. Its main limitation for a student is dense technical terminology and potentially UK-wide rather than Northern Ireland-specific sampling. (b) Conversely, the sponsored parenting blog provides accessible everyday parent anecdotes, but suffers from severe <strong>commercial conflict of interest and selection bias</strong>: because an educational tablet company paid for the post, negative impacts of screen exposure on expressive language will likely be omitted or downplayed, giving it very low validity as standalone evidence.</p>`) + String.raw`
<h4>Task 2: Operationalising ethical primary research (AO2)</h4>
<p>Outline a step-by-step ethical protocol for conducting a semi-structured interview with a registered residential care-home manager as part of your A2 1 portfolio.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Covers formal permission, informed consent, right to withdraw, anonymity/confidentiality, UK GDPR storage and non-maleficence.<br><strong>Model answer:</strong> First, obtain teacher approval for the interview schedule and write formally to the manager attaching a Participant Information Sheet explaining the A2 portfolio purpose, estimated 20-minute duration and question themes. Second, secure signed <strong>informed consent</strong> prior to starting, and ask separate explicit permission if audio-recording for transcription. Third, remind the manager of their <strong>right to skip any question or withdraw</strong> their responses up to the stated portfolio deadline. Fourth, uphold <strong>confidentiality and anonymity</strong> by referring only to "Care Manager A in a private residential home" and instructing the interviewee not to name any individual residents or staff. Fifth, comply with <strong>UK GDPR and the Data Protection Act 2018</strong> by storing notes on a password-protected account and deleting recordings once CCEA moderation concludes.</p>`) + String.raw`
<h4>Task 3: Turning findings into recommendations (AO2 + AO3)</h4>
<p>In a study of 24 parents using an early years nursery, 75% knew about free 2-year-old developmental checks, but only 25% knew how to self-refer to Speech and Language Therapy, with four parents saying clinic leaflets were "full of medical words". Write two distinct, realistic recommendations.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Each recommendation names a realistic actor, a specific action and links explicitly to the 25% awareness / medical-jargon finding.<br><strong>Model answer:</strong> (1) <strong>For the nursery setting:</strong> The nursery SENCo/manager should co-design a one-page visual "Speech Milestones &amp; How to Self-Refer" poster and parent-app sheet in plain, jargon-free English (with translated copies where needed), directly tackling the four parents' feedback on medical terminology. (2) <strong>For statutory HSC Speech and Language Therapy outreach:</strong> The local HSC Trust Community SLT team should host a 20-minute termly drop-in coffee morning alongside Health Visitors at the nursery so parents can ask informal questions and learn the direct self-referral phone/online route, addressing the 75% vs 25% awareness gap.</p>`)
  },

  {
    order: 22,
    title: 'Retrieval recap and bridge to Unit A2 2',
    content: String.raw`
<p>Congratulations on completing all 22 pages of Unit A2 1 (Applied Research). Test your active recall across all ten prompts below before moving on to Unit A2 2.</p>
<h4>10-point active recall check</h4>
<p>(a) List the five stages of the CCEA Unit A2 1 portfolio in order. (b) Distinguish between a research aim, a directional hypothesis and a null hypothesis. (c) Name three authoritative Northern Ireland secondary data sources. (d) Contrast quantitative and qualitative data across reliability and validity. (e) State four flaws to avoid when wording questionnaire items. (f) Why must pilot participants be excluded from your final sample? (g) Distinguish stratified sampling from opportunity and snowball sampling. (h) Explain why reporting the median alongside the mean matters when data contains an outlier. (i) What is methodological triangulation? (j) What three tests must every Stage 5 recommendation pass?</p>` +
    details('Show the answers', `<p>(a) 1. Select research topic/aims; 2. Literature review; 3. Primary research (plan, pilot, collect); 4. Present and analyse results; 5. Evaluation and recommendations. (b) An aim states the overall purpose ("To investigate..."), a directional hypothesis predicts the exact direction of difference/relationship between variables, and a null hypothesis predicts no significant difference beyond chance. (c) NISRA, the Public Health Agency (PHA), Department of Health (NI), and RQIA (plus voluntary bodies like Carers NI or Age NI). (d) Quantitative data is numerical with high reliability and easy statistical comparison; qualitative data is word-based with high validity and rich personal depth. (e) Leading wording, double-barrelled questions, clinical jargon, vague quantifiers, overlapping age bands and unbalanced scales. (f) Because pilot participants have already seen draft items and discussed flaws, contaminating and biasing repeat answers. (g) Stratified sampling draws randomly from population subgroups in exact proportions using a complete sampling frame; opportunity recruits whoever is conveniently available; snowball recruits hidden groups via peer referral. (h) Extreme high or low outliers skew the arithmetic mean sharply, whereas the ordered middle value (median) remains a robust representation of typical respondents. (i) Cross-checking quantitative primary data, qualitative primary themes and secondary literature to verify conclusions. (j) Link directly to a Stage 4 primary finding, name a specific local actor/action, and be practically/financially realistic.</p>`) + String.raw`
<p>Next, in <strong>Unit A2 2 (Body Systems and Physiological Disorders)</strong>, we examine the anatomy, conduction and physiology of the <strong>circulatory and respiratory systems</strong>, learn how to measure pulse, blood pressure, breathing rate and peak flow practically, and investigate asthma, COPD, hypertension and coronary heart disease in full clinical depth.</p>`
  }
];