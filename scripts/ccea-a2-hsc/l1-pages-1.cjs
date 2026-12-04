/*
 * CCEA A2 Health & Social Care — Unit A2 1: Applied Research
 * Pages 1 to 8 of 15. Internally assessed portfolio unit.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 1: what applied research asks of you',
    content: `
<p>Imagine a dementia day centre in Derry noticing that half of the family carers invited to its monthly support afternoon never attend. One staff member guesses that carers are simply not interested. Another suspects that carers cannot leave their relative unattended for two hours. If the manager cancels the group based on a hunch, exhausted carers lose a vital lifeline. Applied research replaces guesswork with systematic, ethical evidence so health, social care and early years services make decisions that genuinely help people.</p>
<p>Pause and check your course route before we dive in. How is CCEA Unit A2 1 assessed, and who takes it? Unlike Unit A2 3, Unit A2 1 is an <strong>internally assessed portfolio</strong> marked by your teacher and moderated by CCEA. It is an optional A2 unit for Single Award candidates (who choose two units from A2 1, A2 2, A2 4 and A2 5) and a <strong>compulsory</strong> unit for Double Award candidates.</p>
<h4>The five specification stages of your A2 1 portfolio</h4>
<p>In CCEA Unit A2 1, you conduct your own small-scale investigation into a real health, social care or early years issue. Your portfolio follows five connected stages specified by CCEA: (1) selecting a research topic, rationale, aim and hypothesis or research questions; (2) conducting a critical literature review of secondary sources; (3) planning, piloting and conducting ethical primary research; (4) presenting and analysing your quantitative and qualitative findings; and (5) evaluating your methodology and proposing realistic recommendations for practice.</p>
<p>Across these fifteen pages, we will master every stage so you can both design a top-band CCEA portfolio and critique any piece of care research with confidence.</p>` +
    checkpoint(
      'How is CCEA Unit A2 1 (Applied Research) assessed, and what is its status across Single and Double Award pathways?',
      [
        { label: 'It is a 2-hour external written exam that is optional for all students', correct: false, feedback: 'Not quite. Unit A2 1 is internally assessed through an individual research portfolio rather than a 2-hour written exam, and it is compulsory for Double Award students.' },
        { label: 'It is an internally assessed portfolio, optional for Single Award and compulsory for Double Award', correct: true, feedback: 'Exactly right! Unit A2 1 is assessed via an internally marked, CCEA-moderated research portfolio; Single Award students may select it as one of their options, whereas Double Award students must complete it.' },
        { label: 'It is a practical clinical placement exam marked by RQIA inspectors', correct: false, feedback: 'Not quite. RQIA inspects care services in Northern Ireland, whereas Unit A2 1 is marked by your school or college teacher and moderated by CCEA.' },
        { label: 'It is a compulsory external pre-release case study exam for Single Award', correct: false, feedback: 'Not quite. The compulsory external pre-release case study exam is Unit A2 3 (Providing Services), whereas Unit A2 1 is an internal research portfolio.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Stage 1: selecting a focused topic, aim and hypothesis',
    content: `
<p>The single biggest mistake students make in Unit A2 1 happens on page one of their portfolio: choosing a topic that is either far too broad ("Mental health in Northern Ireland") or ethically impossible for a sixth-form student to investigate directly ("Interviewing children on the child protection register").</p>
<p>Your turn to test this. Why would a broad title like "Obesity in the UK" stall your primary research later on? Think about who you can realistically survey and what specific question you could answer in 20 questionnaires.</p>
<p>A broad title gives you millions of unfocused websites and no clear target group. Instead, narrow your topic along three dimensions: <strong>the specific issue</strong>, <strong>the named target group</strong>, and <strong>the care context</strong>. For example: "An investigation into the factors influencing vaping awareness and stress-coping habits among 16 to 18 year old sixth-form students, and the role of school pastoral health promotion."</p>
<h4>Distinguishing your rationale, aim, hypothesis and research questions</h4>
<p>CCEA moderators look for clear precision across four opening elements:</p>
<ul>
<li><strong>Rationale:</strong> explains <em>why</em> you chose the topic, supported by an initial Northern Ireland statistic (such as Public Health Agency youth vaping data or NISRA demographic figures) showing why the issue matters to health, social care or early years practice today.</li>
<li><strong>Research aim:</strong> a single overarching statement of purpose beginning with an infinitive verb, such as "To investigate the attitudes of unpaid adult carers towards accessing statutory respite services in a rural Northern Ireland community."</li>
<li><strong>Hypothesis:</strong> a testable, directional or null prediction linking variables, such as "Unpaid carers aged over 60 will report lower awareness of Direct Payments than carers aged under 60." Alternatively, exploratory qualitative studies may frame 3 to 4 focused <strong>research questions</strong>.</li>
</ul>` +
    callout('misconception', 'A common misconception:', 'students sometimes write five different aims and then forget three of them during analysis. Keep one crystal-clear aim and 3 to 4 specific objectives or research questions so every later section maps directly back to them.') +
    practice(
      '(a) Rewrite the vague topic "Elderly care" into a focused, ethical A2 1 research aim suitable for a student portfolio. (b) Write one testable directional hypothesis linked to your aim.',
      '<p>(a) <strong>Focused aim:</strong> To investigate how community day-centre attendance influences perceived loneliness and social well-being among adults aged 65 and over living alone in County Antrim (recruited ethically via adult family/community contacts rather than vulnerable patients lacking capacity). (b) <strong>Testable directional hypothesis:</strong> Older adults aged 65 and over who attend a community day centre at least once a week will report significantly higher social well-being scores than those who attend less than once a month.</p>'
    )
  },

  {
    order: 3,
    title: 'Visualising the five-stage portfolio pipeline and Stage 2 literature review',
    content: `
<p>Before you write a single questionnaire item, study the five-stage pipeline below. Notice what CCEA moderators call the <strong>golden thread</strong>: every stage feeds the next, and your final evaluation loops straight back to your original aim.</p>` +
    figure(
      'hsc-a21-portfolio-pipeline.png',
      'Six-panel pathway showing the CCEA Unit A2 1 Applied Research portfolio stages: selecting topic and aims, literature review, planning and piloting methods, collecting primary data, presenting and analysing data, and evaluating with practice recommendations, above a band on maintaining a golden thread.',
      'The CCEA Unit A2 1 portfolio pathway. Notice how the literature review shapes your primary questions, and how your analysis compares primary findings directly against your reviewed literature. Diagram drawn for this course.'
    ) + `
<h4>What makes a high-band Literature Review?</h4>
<p><strong>Secondary research</strong> analyses existing data and publications gathered by others. In your literature review, you must consult a balanced range of credible sources rather than relying on casual blogs or Wikipedia. Strong Northern Ireland and UK sources include:</p>
<ul>
<li><strong>Statutory and official statistical bodies:</strong> Northern Ireland Statistics and Research Agency (NISRA), Public Health Agency (PHA), Department of Health (NI), Regulation and Quality Improvement Authority (RQIA), Office for National Statistics (ONS) and NICE guidelines.</li>
<li><strong>Academic and professional journals:</strong> peer-reviewed articles in the <em>British Medical Journal</em>, <em>British Journal of Social Work</em>, <em>Journal of Advanced Nursing</em> or <em>Early Years</em>.</li>
<li><strong>Voluntary-sector research reports:</strong> Carers NI, Age NI, Barnardo's NI, Action Mental Health, NSPCC or King's Fund reports.</li>
<li><strong>Reputable news media (used cautiously):</strong> BBC News NI or broadsheet health reporting, evaluated critically for sensationalism or political slant.</li>
</ul>
<p>Quick check: if Student A writes six separate paragraphs each starting "Source 1 says... Source 2 says...", while Student B organises their review by <em>themes</em> and points out where two authors agree or disagree, who reaches the top mark band?</p>
<p>Student B reaches the top band every time. Synthesising by theme (for example "Barriers to respite uptake" followed by "Psychological impact on carers"), evaluating source credibility (currency, sample size, potential charity campaigning bias) and using consistent <strong>Harvard referencing</strong> (Author, Year in text; alphabetical reference list at the end) prevents plagiarism and proves AO3 critical skill.</p>` +
    checkpoint(
      'Why does CCEA reward thematic synthesis over source-by-source summaries in the Unit A2 1 Literature Review?',
      [
        { label: 'Because thematic synthesis lets you omit Harvard in-text citations', correct: false, feedback: 'Not quite. Every secondary claim, statistic and quotation still requires accurate Harvard in-text citation and a full bibliography to avoid plagiarism.' },
        { label: 'Because comparing agreement, contradiction and source credibility across themes demonstrates critical analysis and reveals gaps for primary research', correct: true, feedback: 'Exactly right! Grouping literature by theme lets you compare how statutory data, academic studies and charity reports corroborate or challenge each other and directly justifies your primary questions.' },
        { label: 'Because secondary research only counts if every source comes from outside the UK', correct: false, feedback: 'Not quite. Northern Ireland sources such as NISRA, PHA and DoH NI are prized because they match the local HSC legal and demographic context.' },
        { label: 'Because a literature review is written after all recommendations are finished', correct: false, feedback: 'Not quite. You conduct the literature review before designing your primary instrument so existing evidence informs what questions you ask.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Stage 3a: quantitative and qualitative primary research methods',
    content: `
<p>Once your literature review highlights what is already known and what remains unclear locally, you design your <strong>primary research</strong>: original first-hand data collected directly by you for your specific aim. First, make sure you can distinguish the two fundamental types of data.</p>
<h4>Quantitative versus qualitative data</h4>
<p><strong>Quantitative data</strong> is numerical information (counts, percentages, frequencies, rating scales) generated by closed questions, Likert scales or structured tally observations. Its strengths are objectivity, rapid statistical comparison across participants, easy charting and high <strong>reliability</strong> (replicability). Its limitation is that forced choices can feel superficial and miss <em>why</em> a respondent ticked "Disagree".</p>
<p><strong>Qualitative data</strong> is non-numerical, descriptive word-based data gathered through open questionnaire items, semi-structured or unstructured interviews, focus groups or narrative observations. Its strength is high <strong>validity</strong>: rich lived detail lets participants explain feelings, nuances and unexpected experiences in their own words. Its limitations are time-consuming transcription, smaller samples, difficulty comparing responses numerically and greater risk of subjective researcher interpretation.</p>
<h4>Comparing the three core primary methods in Unit A2 1</h4>
<p>Pause and predict: if you want both numerical charts and personal explanations in your portfolio, do you have to choose strictly between quantitative and qualitative? Not at all. Combining a <strong>mixed-methods questionnaire</strong> (closed + Likert + 2 to 3 open items) with one or two <strong>semi-structured interviews</strong> with practitioners gives you the best of both worlds!</p>
<ul>
<li><strong>Questionnaires (self-completion paper or online):</strong> quick, cheap, standardised wording for every respondent, and high anonymity for sensitive health topics without interviewer facial reactions. However, low response rates, misunderstood questions without someone to clarify, and literacy/visual barriers can weaken data.</li>
<li><strong>Interviews (structured, semi-structured, unstructured):</strong> semi-structured interviews use a core schedule of questions plus flexible follow-up probes, ideal for interviewing a health visitor, classroom assistant or care-home manager. However, face-to-face interviews risk <strong>interviewer bias</strong> and <strong>social desirability bias</strong> (saying what sounds socially acceptable) and take far longer to conduct and transcribe.</li>
<li><strong>Observations (structured event/time sampling vs unstructured narrative; overt vs covert):</strong> invaluable in early years playrooms to record actual child interactions rather than adult claims. However, overt observation risks the <strong>Hawthorne (observer) effect</strong>, where staff or children alter behaviour because they know they are being watched, while covert observation breaches informed consent.</li>
</ul>` +
    practice(
      'Explain two advantages and two limitations of using a semi-structured interview with an early years practitioner compared to a self-completion questionnaire.',
      '<p><strong>Advantages:</strong> First, the interviewer can probe interesting answers ("Could you give an example of how Makaton helped in the nursery room?") to gather rich, valid qualitative insight. Second, any ambiguous terminology can be clarified immediately, avoiding blank or misread items. <strong>Limitations:</strong> First, face-to-face contact increases social desirability and interviewer bias, as the practitioner may overstate compliance with policies to impress the researcher. Second, conducting and transcribing interviews is time-intensive, restricting the sample to only one or two staff compared with surveying twenty respondents rapidly via questionnaire.</p>'
    )
  },

  {
    order: 5,
    title: 'Designing high-quality instruments and why piloting is essential',
    content: `
<p>Even a brilliant research aim collapses if your questionnaire contains flawed wording. Examiners and moderators scrutinise your blank instrument in the portfolio appendix, so let us master the rules of clean question design.</p>
<h4>Five questionnaire traps to eliminate</h4>
<ul>
<li><strong>Leading questions:</strong> "Don't you agree that overworked nurses deserve better support?" nudges the respondent towards agreeing. Rewrite neutrally: "How satisfied or dissatisfied are you with current staffing levels?"</li>
<li><strong>Double-barrelled questions:</strong> "Do you find GP telephone triage fast and reassuring?" cannot be answered accurately by someone who found it fast but stressful. Split into two separate items.</li>
<li><strong>Undefined time frames or vague quantifiers:</strong> words like "often" or "regularly" mean once a week to one person and every hour to another. Use mutually exclusive, exhaustive numerical bands instead (0 times, 1 to 2 times, 3 to 4 times, 5 or more times per week).</li>
<li><strong>Clinical jargon:</strong> asking lay adults about "domiciliary reablement packages" or "dysphagia" causes guessing. Use plain everyday language.</li>
<li><strong>Unbalanced scales:</strong> a Likert scale with "Excellent, Very good, Good, Fair" gives three positive options and only one mild negative. Use a symmetrical 5-point scale (Strongly agree, Agree, Neither agree nor disagree, Disagree, Strongly disagree).</li>
</ul>
<h4>The crucial role of the Pilot Study</h4>
<p>Your turn: before distributing 25 questionnaires, why must you test your draft on 2 or 3 people matching your target group who will <em>not</em> be included in your final sample?</p>
<p>That trial run is your <strong>pilot study</strong>. Piloting tests how long the instrument takes to complete, exposes confusing wording, overlapping age or frequency categories, layout clutter or upsetting phrasing, and checks whether the answers actually address your research aim. In your CCEA portfolio, always document <strong>at least two concrete changes</strong> you made after piloting (for example splitting a double-barrelled item and adding an "Other, please specify" option), because moderators award specific credit for reflective refinement.</p>` +
    checkpoint(
      'A student draft questionnaire asks: "How often do you eat healthy meals and exercise?" What is the primary design flaw that a pilot study should catch?',
      [
        { label: 'It uses a 5-point Likert scale', correct: false, feedback: 'Not quite. Balanced Likert scales are an accepted quantitative method. The problem here is asking two separate things in one question with vague terms.' },
        { label: 'It is a double-barrelled question with vague, undefined terms ("often" and "healthy")', correct: true, feedback: 'Exactly right! A participant who exercises daily but eats takeaways cannot give one valid answer, and "often" or "healthy" are subjective unless split into two specific, quantified items.' },
        { label: 'It breaches the Data Protection Act 2018 automatically', correct: false, feedback: 'Not quite. Asking about diet and exercise anonymously does not breach data protection law; the flaw is methodological ambiguity and double-barrelled wording.' },
        { label: 'It collects too much qualitative transcript data', correct: false, feedback: 'Not quite. The question is poorly worded rather than overly detailed; splitting it into separate quantified items for diet and exercise solves the problem.' }
      ]
    )
  },

  {
    order: 6,
    title: 'Stage 3b: sampling techniques and representativeness',
    content: `
<p>Unless you survey every single person in Northern Ireland affected by your topic (a census), you must select a <strong>sample</strong> from your <strong>target population</strong>. How you choose that sample determines whether you can generalise your findings. Study the comparison diagram below carefully.</p>` +
    figure(
      'hsc-a21-sampling-methods.png',
      'Two-column diagram comparing probability sampling (simple random, systematic and stratified) on the left with non-probability sampling (opportunity, purposive and snowball) on the right, above an evaluation band on practical student portfolios and UK GDPR.',
      'Probability versus non-probability sampling in health and social care research. Notice why student portfolios usually rely on opportunity or purposive sampling and how to evaluate that choice honestly. Diagram drawn for this course.'
    ) + `
<h4>Matching sampling strategy to your research context</h4>
<p>In large statutory studies (such as the Continuous Household Survey run by NISRA), researchers have a complete <strong>sampling frame</strong> (such as the Pointer address database) and use <strong>random</strong> or <strong>stratified sampling</strong> so every demographic group is represented in exact population proportions. By contrast, in a sixth-form A2 1 portfolio, UK GDPR confidentiality rules mean a GP surgery or HSC Trust cannot hand you a list of patients' names and addresses.</p>
<p>Quick check: suppose you recruit 20 adult respondents by asking consenting staff and visitors at a local community association on a Tuesday morning, plus 1 purposively selected community pharmacist for interview. Which two sampling methods have you combined, and what bias must you acknowledge later?</p>
<p>You have combined <strong>opportunity (convenience) sampling</strong> for the questionnaire with <strong>purposive sampling</strong> for the expert interview. In your evaluation, you will explain that Tuesday-morning community visitors over-represent retired or part-time residents and under-represent full-time shift workers (<strong>selection and time-of-day bias</strong>), and that 20 self-selecting volunteers are too small a sample to generalise statistically across all of Northern Ireland.</p>` +
    checkpoint(
      'A researcher investigating hidden stress among unpaid young adult carers asks three initial carers at a college support group to pass the anonymous survey link to other unpaid carers they know. Which sampling method is this?',
      [
        { label: 'Stratified random sampling', correct: false, feedback: 'Not quite. Stratified sampling divides a complete population list into proportional subgroups and draws randomly; here, no complete list of hidden carers exists.' },
        { label: 'Systematic sampling', correct: false, feedback: 'Not quite. Systematic sampling selects every nth name from an ordered register, whereas participant-to-participant referral is snowball sampling.' },
        { label: 'Snowball sampling', correct: true, feedback: 'Exactly right! Snowball sampling recruits hard-to-reach or stigmatised populations through peer referrals from initial participants, though the sample may share similar social networks.' },
        { label: 'Quota census sampling', correct: false, feedback: 'Not quite. Referring contacts through existing participants is the classic non-probability technique called snowball sampling.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Stage 3c: research ethics, safeguarding and data protection',
    content: `
<p>Health, social care and early years research touches people's health conditions, family stresses and workplace practices. Poor ethical conduct can cause psychological distress, breach legal privacy or put vulnerable individuals at risk. In CCEA Unit A2 1, ethical compliance is non-negotiable.</p>
<h4>Six core ethical principles you must build into your research</h4>
<ol>
<li><strong>Informed consent:</strong> before answering a single question, every participant must receive a plain-English Participant Information Sheet stating who you are, the purpose of the A2 study, how data will be stored and used, and that participation is entirely voluntary. Participants sign a consent form (or tick an explicit consent box on an anonymous survey).</li>
<li><strong>Protection of vulnerable groups:</strong> under CCEA and safeguarding guidance, students must <em>not</em> conduct unsupervised primary research on children under 16, adults lacking mental capacity (<em>Mental Capacity Act (NI) 2016</em>), or distressed patients in acute clinical crisis. If exploring an early years or dementia topic, survey adult parents, family carers or qualified practitioners instead!</li>
<li><strong>Right to withdraw:</strong> participants can skip any sensitive question, stop an interview at any moment, or withdraw their data up to a stated submission date without giving a reason.</li>
<li><strong>Confidentiality and anonymity:</strong> never put participants' real names, addresses or employer names in your portfolio. Assign codes ("Respondent 4", "Social Worker A") and store completed forms in a locked folder or password-protected school drive in compliance with <strong>UK GDPR and the Data Protection Act 2018</strong> (collect only necessary data and destroy raw sheets once moderation finishes).</li>
<li><strong>Protection from physical and psychological harm (non-maleficence):</strong> avoid intrusive personal trauma questions, maintain a respectful, non-judgemental tone, and include signposting details at the foot of your sheet (such as Lifeline 0808 808 8000, GP, Carers NI or Parenting NI).</li>
<li><strong>Institutional ethics in the wider HSC:</strong> note the distinction between your school teacher approval and real-world clinical trials in Northern Ireland, which require formal legal clearance from the <strong>Office for Research Ethics Committees Northern Ireland (ORECNI)</strong> and HSC Trust Research Governance.</li>
</ol>` +
    callout('misconception', 'Confidentiality versus anonymity:', 'students often treat these two terms as identical. Anonymity means not even the researcher knows who completed which questionnaire (no names collected). Confidentiality means the researcher knows who spoke (for example in a face-to-face interview) but removes all identifying details so no reader can trace their identity, subject only to safeguarding disclosures of imminent harm.') +
    practice(
      'A sixth-form student plans to interview 10-year-old pupils with anxiety in a quiet classroom without telling parents, recording their full names so she can match scores to school reports. Identify three serious ethical or legal breaches and explain how to redesign the study safely.',
      '<p><strong>Three breaches:</strong> (1) Interviewing 10-year-old minors about mental health without parental consent and safeguarding clearance breaches child protection and informed consent rules; (2) probing clinical anxiety in children risks acute psychological distress (harm); and (3) recording full names and accessing confidential school reports breaches anonymity and UK GDPR / Data Protection Act 2018 principles. <strong>Safe redesign:</strong> Survey consenting adult teachers, classroom assistants or parents (aged 18+) anonymously using coded questionnaires about school-wide pastoral strategies for supporting pupil well-being, with full participant information sheets, right to withdraw and zero pupil names.</p>'
    )
  },

  {
    order: 8,
    title: 'Stage 4a: presenting and calculating quantitative data accurately',
    content: `
<p>Once your completed questionnaires return, raw piles of paper do not speak for themselves. Stage 4 of your CCEA portfolio tests how clearly and accurately you organise, calculate and display your quantitative data before interpreting it.</p>
<h4>Choosing the right chart for each type of question</h4>
<p>Pause and think: should every question in your portfolio be turned into a pie chart? Definitely not. Match each visual display to the structure of your variable:</p>
<ul>
<li><strong>Summary frequency tables:</strong> show both raw counts ($n$) and percentages ($\\%$) so the reader never mistakes "3 out of 4 people (75%)" for a huge sample! Always state total sample size (for example $N = 20$).</li>
<li><strong>Pie charts:</strong> use only when mutually exclusive categories add up to $100\\%$ of a whole (such as respondent age group or a single-choice Yes/No/Unsure question), ideally with 2 to 5 slices. Never use a pie chart for a "tick all that apply" question where percentages sum to $180\\%$!</li>
<li><strong>Bar charts:</strong> ideal for comparing discrete categories, "tick all that apply" items, or comparing two subgroups side by side (clustered bar chart comparing male vs female or under-40 vs over-40 responses).</li>
<li><strong>Line graphs or histograms:</strong> reserved for continuous numerical trends over time or continuous intervals.</li>
</ul>
<h4>Descriptive statistics you can calculate to elevate your analysis</h4>
<p>Alongside percentages, calculating simple descriptive measures strengthens your quantitative precision:</p>
<ul>
<li><strong>Mean (arithmetic average):</strong> sum all numerical values (such as hours of informal care per week or 1-to-5 Likert ratings) and divide by $N$. Sensitive to extreme outliers.</li>
<li><strong>Median:</strong> order values from lowest to highest and pick the middle value (or midpoint of the two middle values). Robust when one respondent reports 80 hours and skews the mean!</li>
<li><strong>Mode:</strong> the most frequently chosen category or score.</li>
<li><strong>Range:</strong> highest value minus lowest value, showing spread or dispersion across your sample.</li>
</ul>
<p>Every table and chart must carry a numbered title, clearly labelled axes with units, a legend where needed, and a concise analytical paragraph underneath explaining the headline pattern rather than repeating every single number mechanically.</p>` +
    checkpoint(
      'In a questionnaire of 20 respondents, Question 4 asks: "Which of the following stress-management supports have you used? Tick ALL that apply." Twelve tick Exercise, ten tick Talking to friends, six tick GP advice, and four tick Apps. Which graph is valid here?',
      [
        { label: 'A pie chart, because every questionnaire item must be shown as slices of 100%', correct: false, feedback: 'Not quite. Because respondents could tick multiple options, total ticks equal 32 across 20 people (160%), so pie-chart slices of 100% would be mathematically misleading.' },
        { label: 'A bar chart showing the number or percentage of respondents selecting each option (with N = 20 stated)', correct: true, feedback: 'Exactly right! A bar chart accurately compares non-mutually-exclusive options where each bar is out of 20 respondents without falsely implying the choices sum to 100%.' },
        { label: 'A scattergram with no axes', correct: false, feedback: 'Not quite. Scattergrams plot two continuous variables per individual, whereas categorical frequency counts require a labelled bar chart.' },
        { label: 'No graph or table is allowed for multi-select questions', correct: false, feedback: 'Not quite. Multi-select questions are routine in A2 1 portfolios and display cleanly in a frequency table and bar chart.' }
      ]
    )
  }
];