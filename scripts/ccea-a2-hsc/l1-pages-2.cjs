/*
 * CCEA A2 Health & Social Care — Unit A2 1: Applied Research
 * Pages 9 to 15 of 15. Internally assessed portfolio unit.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 9,
    title: 'Stage 4b: thematic coding of qualitative data',
    content: `
<p>Numbers tell you <em>what</em> proportion of your sample experienced a problem, but qualitative responses explain <em>how</em> and <em>why</em> that problem feels the way it does in daily life. Many students neglect their open-ended answers or dump raw transcripts into an appendix without analysing them. Let us turn qualitative analysis into one of your strongest sections.</p>
<h4>Step-by-step thematic analysis</h4>
<p>Psychologists and social-care researchers (such as Braun and Clarke, 2006) use <strong>thematic analysis</strong> to organise rich text systematically:</p>
<ol>
<li><strong>Familiarisation and anonymised transcription:</strong> read through all open-ended questionnaire comments and your interview transcript carefully, replacing any real names or clinics with neutral codes.</li>
<li><strong>Initial coding:</strong> highlight recurring phrases or ideas with colour codes (for example highlighting mentions of "bus times", "petrol cost" and "25-mile journey" in blue, and "embarrassed to ask" or "fear of judgement" in amber).</li>
<li><strong>Grouping codes into overarching themes:</strong> combine related codes into 3 or 4 named analytical themes, such as <em>Theme 1: Rural transport and financial barriers</em> and <em>Theme 2: Stigma around requesting help</em>.</li>
<li><strong>Integrating short illustrative quotations:</strong> weave brief verbatim quotes directly into your analytical prose, such as: <em>Three carers highlighted rural travel pressures, with Respondent 11 explaining, "By the time I pay for a taxi from Magherafelt and arrange cover, the two-hour break costs more stress than it saves."</em></li>
</ol>
<p>Quick check: why should you avoid cherry-picking only the quotes that agree with your hypothesis? Because reporting <strong>disconfirming or contrasting views</strong> ("However, Respondent 4 praised flexible evening telephone check-ins") proves intellectual honesty and prevents confirmation bias.</p>` +
    practice(
      'Read these three open-ended survey responses from sixth-formers on exam stress: R2: "I stay on TikTok until 1am and wake up exhausted." R7: "My phone notifications keep pinging past midnight so I only get five hours sleep." R14: "School revision workshops are helpful, though I lose sleep scrolling late at night." Identify the common theme and write two analytical sentences incorporating evidence.',
      '<p><strong>Identified theme:</strong> Late-night smartphone use and sleep disruption. <strong>Model analytical sentences:</strong> Across the open-ended responses, a prominent theme was late-night screen exposure curtailing restorative sleep during revision periods. Three respondents linked evening phone habits directly to fatigue, with R2 reporting staying on social media "until 1am" and R7 noting that midnight notifications reduced sleep to "five hours", even when school study support itself was viewed positively (R14).</p>'
    )
  },

  {
    order: 10,
    title: 'Triangulating primary findings with your literature review',
    content: `
<p>How do you move from basic description (Level 2) to genuine A2 critical analysis (Level 4) in Stage 4? The secret is <strong>methodological triangulation</strong>: cross-checking your quantitative statistics, your qualitative quotes and your Stage 2 secondary literature side by side. Study the diagram below.</p>` +
    figure(
      'hsc-a21-triangulation-analysis.png',
      'Three-column methodological triangulation diagram linking secondary literature, quantitative primary statistics and qualitative primary interview themes via arrows into a central triangulated conclusion and recommendation box, above a band contrasting validity and reliability.',
      'Methodological triangulation in CCEA Unit A2 1. Notice how linking all three strands validates your conclusion and directly anchors your practical recommendations. Diagram drawn for this course.'
    ) + `
<h4>Writing a high-scoring triangulated paragraph</h4>
<p>Whenever you present a major chart in your results section, follow a crisp four-step paragraph structure:</p>
<ol>
<li><strong>Headline quantitative trend:</strong> "Figure 3 shows that 15 out of 20 respondents (75%) identified waiting lists as the greatest barrier to accessing youth counselling, compared with only 3 respondents (15%) citing location."</li>
<li><strong>Qualitative explanation:</strong> "Qualitative interview data explains the human impact of this delay; Youth Worker A noted that 'sixteen-year-olds who pluck up courage in October often disengage if they wait until March for an initial appointment'."</li>
<li><strong>Comparison with secondary literature:</strong> "This primary finding corroborates the Northern Ireland Youth Wellbeing Survey (Bunting et al., 2020) and Action Mental Health reports highlighting post-pandemic referral bottlenecks in CAMHS, although local transport was less prominent in this urban Belfast sample than in rural PHA evaluations."</li>
<li><strong>Link back to hypothesis/aim:</strong> "Consequently, these results support the research hypothesis that service waiting times outweigh geographical distance for urban sixth-formers."</li>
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
    order: 11,
    title: 'Stage 5: evaluating validity, reliability, bias and limitations',
    content: `
<p>No piece of social research is flawless, not even million-pound government surveys. In Stage 5 of Unit A2 1, moderators reward candidates who critique their own methodology with clinical honesty rather than claiming "Everything went perfectly".</p>
<h4>Four core evaluative concepts to apply precisely</h4>
<ul>
<li><strong>Reliability (consistency and replicability):</strong> if another student repeated your exact procedure next month with a similar group, would they obtain comparable results? Standardised closed and Likert questions boost reliability; unscripted interviews and one-off noisy venues reduce it.</li>
<li><strong>Validity (truthfulness and accuracy):</strong> did your questions genuinely measure what you intended? Anonymity, piloting and open qualitative follow-ups boost validity. Conversely, <strong>social desirability bias</strong> (under-reporting alcohol intake or screen time to look responsible), <strong>acquiescence bias</strong> (ticking "Agree" down a page) and <strong>leading questions</strong> damage validity.</li>
<li><strong>Sample size and representativeness (generalisability):</strong> an opportunity sample of $N = 20$ from one school or town cannot be generalised statistically to all 1.9 million residents of Northern Ireland. Name any demographic skews in your sample (for example 16 females vs 4 males, or one narrow age bracket).</li>
<li><strong>Secondary source limitations:</strong> evaluate your literature review too! Were any charity reports campaigning for extra funding? Were pre-2020 studies outdated after HSC restructuring or pandemic shifts? Did UK-wide ONS figures mask Northern Ireland's distinct integrated HSC system?</li>
</ul>
<h4>Writing specific, evidence-based recommendations</h4>
<p>Your portfolio closes with <strong>recommendations</strong>: practical actions that practitioners, service managers or future researchers should take. Every recommendation must pass two tests: (1) it must link directly to a finding in your own Stage 4 data, and (2) it must name <em>who</em> would do <em>what</em> realistically (for example, "School pastoral leads should introduce a 15-minute exam-hygiene workshop on smartphone sleep curfews for Year 13 in October, directly addressing the 70% late-night scrolling rate found in Figure 4", rather than "The government should spend £10 billion curing stress").</p>` +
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
    order: 12,
    title: 'Applied Northern Ireland case study: Aoife A2 1 portfolio on young carers',
    content: `
<p>Let us put all five stages together in a realistic Northern Ireland student portfolio scenario so you can spot strengths, flaws and improvements like a moderator.</p>` +
    callout('case', 'Portfolio case brief: Aoife (original scenario).', 'Aoife, a Year 14 Double Award student in Ballymena, sets her aim: "To investigate the academic and emotional challenges experienced by young adult carers aged 16 to 24 in County Antrim and evaluate awareness of support services." In her literature review, she synthesises NISRA Census unpaid-care statistics, a Carers NI report, Barnardo NI Young Adult Carers findings, and a peer-reviewed journal article by Becker (2007) using Harvard citations. After piloting her draft questionnaire on two classmates (fixing an overlapping "16 to 18 / 18 to 20" age box and replacing the term "statutory carer assessment" with plain English), she distributes an anonymous online form via a college student-support noticeboard ($N = 16$) and conducts a 20-minute semi-structured interview with a college pastoral counsellor.') + `
<p>Pause and trace Aoife's golden thread before reading on. Where has Aoife secured top-band credit, and what two limitations must she discuss in her Stage 5 evaluation?</p>
<p>Aoife earns strong credit across all stages: (1) she selected adult participants aged 16 to 24 plus a professional practitioner, avoiding unsupervised research on children under 16; (2) her literature review blends statutory (NISRA), voluntary (Carers NI, Barnardo's NI) and academic (Becker, 2007) sources; (3) she documented two concrete pilot refinements; and (4) she used <strong>methodological triangulation</strong> by pairing 16 quantitative/qualitative questionnaires with a semi-structured practitioner interview.</p>
<p>In Stage 5, Aoife must evaluate two honest limitations: first, recruiting via a single college noticeboard is <strong>self-selecting opportunity sampling</strong> ($N = 16$), missing young adult carers who dropped out of education or never read student-support boards; second, her interview with one college counsellor reflects a single institutional viewpoint and could involve mild professional desirability bias.</p>` +
    practice(
      'Aoife finds that 13 out of 16 young adult carers (81%) did not know they could request flexible coursework deadlines or a Carer Assessment, and her counsellor noted that carers only disclose their role during exam crisis. Write two realistic, evidence-based recommendations Aoife should propose.',
      '<p><strong>Recommendation 1 (College pastoral practice):</strong> Further and higher education colleges should add a confidential, plain-English "Unpaid Caring Responsibilities" tick-box and support leaflet to September enrolment packs so pastoral teams identify young adult carers proactively before exam crises arise (directly addressing the 81% low-awareness finding and the counsellor disclosure observation). <strong>Recommendation 2 (Statutory/voluntary outreach):</strong> Northern HSC Trust Carer Coordinators and Carers NI should co-deliver a short 15-minute awareness briefing and QR-code guide during college induction week explaining legal rights under the <em>Carers and Direct Payments Act (NI) 2002</em>.</p>'
    )
  },

  {
    order: 13,
    title: 'Annotated top-band portfolio extract: writing analytical commentary',
    content: `
<p>Many students lose marks in Stage 4 and Stage 5 because their writing stays purely descriptive. Study the original portfolio task and annotated Level 4 extract below to see the exact standard CCEA moderators reward.</p>` +
    callout('task', 'Portfolio writing focus (Analysis & Evaluation band):', 'Demonstrate how to integrate primary quantitative data, qualitative responses and secondary literature, followed by a rigorous methodological critique.') + `
<h4>Model Level 4 portfolio extract (Stage 4 & Stage 5)</h4>
<p><strong>Analytical findings paragraph:</strong> <em>As illustrated in Figure 2, 14 of the 20 surveyed healthcare assistants (70%) working in private residential care reported experiencing moderate-to-high work-related emotional exhaustion at least three times per week, with a mean stress rating of 4.1 out of 5 (range = 2 to 5). Open-ended responses illuminated the key driver behind these figures: nine respondents cited covering short-notice staff absences, with Respondent 8 stating, "When two staff call in sick on a dementia wing, you rush personal care and go home feeling guilty that you had no time to sit and chat." This primary finding closely reflects secondary evidence from the Royal College of Nursing and NISCC workforce briefings, which link staffing pressures to moral distress when practitioners feel unable to uphold person-centred care values fully. However, three respondents with over ten years' experience reported low stress (rating 2 out of 5), attributing their resilience to supportive fortnightly supervision from their registered manager, echoing RQIA inspection findings on well-led homes.</em></p>
<p><strong>Methodological evaluation paragraph:</strong> <em>While the anonymous self-completion questionnaire achieved high internal reliability through standardised 5-point Likert items and encouraged candid disclosure of workplace guilt without fear of employer reprisal, several limitations restrict wider generalisation. Relying on a snowball and opportunity sample of 20 care assistants across two homes in County Down over-represented night-shift staff (65% of respondents), whose lone-working pressures may inflate stress scores compared with day teams. Furthermore, self-reported stress on a single afternoon captures a cross-sectional snapshot that may be swayed by one unusually difficult shift rather than year-round experience. Future research should use stratified sampling across all five HSC Trust areas and compare statutory versus private care homes longitudinally.</em></p>` +
    checkpoint(
      'What makes the analytical paragraph above reach Level 4 rather than staying in Level 2?',
      [
        { label: 'It lists every respondent individual score from 1 to 20 without commentary', correct: false, feedback: 'Not quite. Listing raw numbers mechanically without summary statistics, qualitative meaning or secondary comparison is Level 1 or Level 2 description.' },
        { label: 'It integrates percentages, mean/range, verbatim qualitative evidence, secondary workforce literature AND a contrasting subgroup pattern', correct: true, feedback: 'Exactly right! Weaving descriptive statistics, thematic quotes, secondary sources (NISCC/RQIA) and contrasting subgroup nuance into one coherent argument exemplifies Level 4 analysis.' },
        { label: 'It avoids mentioning any secondary sources until the bibliography', correct: false, feedback: 'Not quite. Explicitly comparing primary data back to your Stage 2 literature review inside your analysis is essential for top marks.' },
        { label: 'It claims the 20-person sample proves causation across every care home in Europe', correct: false, feedback: 'Not quite. Overclaiming causation from a small cross-sectional opportunity sample loses evaluation marks; cautious, precise interpretation scores highest.' }
      ]
    )
  },

  {
    order: 14,
    title: 'Portfolio and assessment practice questions with model guidance',
    content: `
<p>Test your command of Unit A2 1 across all five portfolio sections. Draft your responses first before expanding the model guidance and criteria.</p>
<h4>Task 1: Critiquing secondary sources (AO3)</h4>
<p>You are researching the impact of screen time on toddler speech development for Unit A2 1. Compare the strengths and limitations of using (a) a peer-reviewed Royal College of Speech and Language Therapists journal study from 2023 and (b) a parenting influencer blog post sponsored by an educational tablet brand.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Balanced appraisal of currency, expertise, peer review, sample rigour and commercial bias.<br><strong>Model answer:</strong> (a) The 2023 peer-reviewed RCSLT journal article offers high academic credibility and currency: its methodology, sample size and statistical controls have been scrutinised by independent clinical experts before publication, making its conclusions reliable for a CCEA literature review. Its main limitation for a student is dense technical terminology and potentially UK-wide rather than Northern Ireland-specific sampling. (b) Conversely, the sponsored parenting blog provides accessible everyday parent anecdotes, but suffers from severe <strong>commercial conflict of interest and selection bias</strong>: because an educational tablet company paid for the post, negative impacts of screen exposure on expressive language will likely be omitted or downplayed, giving it very low validity as standalone evidence.</p>`) + `
<h4>Task 2: Operationalising ethical primary research (AO2)</h4>
<p>Outline a step-by-step ethical protocol for conducting a semi-structured interview with a registered residential care-home manager as part of your A2 1 portfolio.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Covers formal permission, informed consent, right to withdraw, anonymity/confidentiality, UK GDPR storage and non-maleficence.<br><strong>Model answer:</strong> First, obtain teacher approval for the interview schedule and write formally to the manager attaching a Participant Information Sheet explaining the A2 portfolio purpose, estimated 20-minute duration and question themes. Second, secure signed <strong>informed consent</strong> prior to starting, and ask separate explicit permission if audio-recording for transcription. Third, remind the manager of their <strong>right to skip any question or withdraw</strong> their responses up to the stated portfolio deadline. Fourth, uphold <strong>confidentiality and anonymity</strong> by referring only to "Care Manager A in a private residential home" and instructing the interviewee not to name any individual residents or staff. Fifth, comply with <strong>UK GDPR and the Data Protection Act 2018</strong> by storing notes on a password-protected account and deleting recordings once CCEA moderation concludes.</p>`) + `
<h4>Task 3: Turning findings into recommendations (AO2 + AO3)</h4>
<p>In a study of 24 parents using an early years nursery, 75% knew about free 2-year-old developmental checks, but only 25% knew how to self-refer to Speech and Language Therapy, with four parents saying clinic leaflets were "full of medical words". Write two distinct, realistic recommendations.</p>` +
    details('Show the model answer and criteria', `<p><strong>Criteria:</strong> Each recommendation names a realistic actor, a specific action and links explicitly to the 25% awareness / medical-jargon finding.<br><strong>Model answer:</strong> (1) <strong>For the nursery setting:</strong> The nursery SENCo/manager should co-design a one-page visual "Speech Milestones & How to Self-Refer" poster and parent-app sheet in plain, jargon-free English (with translated copies where needed), directly tackling the four parents' feedback on medical terminology. (2) <strong>For statutory HSC Speech and Language Therapy outreach:</strong> The local HSC Trust Community SLT team should host a 20-minute termly drop-in coffee morning alongside Health Visitors at the nursery so parents can ask informal questions and learn the direct self-referral phone/online route, addressing the 75% vs 25% awareness gap.</p>`)
  },

  {
    order: 15,
    title: 'Retrieval recap and bridge to Unit A2 2',
    content: `
<p>Congratulations on completing Unit A2 1 (Applied Research). Before moving to Unit A2 2, test your active recall across all ten prompts below without looking back.</p>
<h4>10-point active recall check</h4>
<p>(a) List the five stages of the CCEA Unit A2 1 portfolio in order. (b) Distinguish between a research aim and a directional hypothesis. (c) Name three authoritative Northern Ireland secondary data sources. (d) Contrast quantitative and qualitative data across reliability and validity. (e) State three flaws to avoid when wording questionnaire items. (f) Why must pilot participants be excluded from your final sample? (g) Distinguish stratified sampling from opportunity and snowball sampling. (h) Explain the difference between anonymity and confidentiality. (i) What is methodological triangulation? (j) What two tests must every Stage 5 recommendation pass?</p>` +
    details('Show the answers', `<p>(a) 1. Select research topic/aims; 2. Literature review; 3. Primary research (plan, pilot, collect); 4. Present and analyse results; 5. Evaluation and recommendations. (b) An aim states the overall purpose of the investigation ("To investigate..."), whereas a directional hypothesis makes a specific testable prediction about the relationship or difference between variables. (c) NISRA, the Public Health Agency (PHA), Department of Health (NI), and RQIA (plus voluntary bodies like Carers NI or Age NI). (d) Quantitative data is numerical with high reliability and easy statistical comparison; qualitative data is word-based with high validity and rich personal depth. (e) Leading wording, double-barrelled questions, clinical jargon, vague quantifiers and unbalanced scales. (f) Because pilot participants have already seen the draft questions and discussed flaws with you, which would contaminate and bias their second responses. (g) Stratified sampling randomly selects from subgroups in exact population proportions using a full sampling frame; opportunity recruits whoever is conveniently available; snowball recruits hidden groups via peer referral. (h) Anonymity means no identifying names are ever collected; confidentiality means the researcher knows the participant identity (e.g. in interview) but removes all identifiers from the report. (i) Cross-checking quantitative primary data, qualitative primary themes and secondary literature to verify conclusions. (j) Every recommendation must link directly to a primary finding from Stage 4 and specify a realistic, actionable step for a named practitioner or setting.</p>`) + `
<p>Next, in <strong>Lesson 2 (Unit A2 2: Body Systems and Physiological Disorders)</strong>, we examine the anatomy and physiology of the <strong>circulatory and respiratory systems</strong>, learn how to measure pulse, blood pressure, breathing rate and peak flow practically before and after exercise, and analyse physiological disorders and their holistic effects on individuals.</p>`
  }
];