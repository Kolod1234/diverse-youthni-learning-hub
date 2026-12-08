/*
 * CCEA A2 Health & Social Care - Unit A2 1: Applied Research
 * Pages 1 to 11 of 22. Internally assessed portfolio unit.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 1: what applied research asks of you',
    content: String.raw`
<p>Imagine a dementia day centre in Derry noticing that half of the family carers invited to its monthly support afternoon never attend. One staff member guesses that carers are uninterested. Another suspects that carers cannot leave their relative unattended for two hours. If the manager cancels the group on a hunch, exhausted carers lose a vital lifeline. Applied research replaces guesswork with systematic, ethical evidence so health, social care and early years services make decisions that genuinely improve lives.</p>
<p>Pause and check your course route before we dive in. Unlike Unit A2 3, <strong>CCEA Unit A2 1 (Applied Research)</strong> is an <strong>internally assessed portfolio</strong> marked by your teacher and moderated by CCEA. It is an optional A2 unit for Single Award candidates (who choose two units from A2 1, A2 2, A2 4 and A2 5) and a <strong>compulsory</strong> unit for Double Award candidates.</p>
<h4>The five specification stages of your A2 1 portfolio</h4>
<p>In Unit A2 1, you conduct your own small-scale investigation into a real health, social care or early years issue across five connected stages specified by CCEA: (1) selecting a focused topic, rationale, aim and hypothesis or research questions; (2) writing a critical literature review of secondary sources; (3) planning, piloting and conducting ethical primary research; (4) presenting and analysing quantitative and qualitative findings; and (5) evaluating methodology and proposing realistic recommendations for practice.</p>
<p>Across these twenty-two pages, we unpack every concept, method, ethical safeguard and statistical tool at an unhurried pace so you can build a Band 4 portfolio with complete confidence.</p>` +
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
    title: 'Stage 1a: choosing an ethical, focused topic and evidence-based rationale',
    content: String.raw`
<p>The single biggest mistake students make in Unit A2 1 happens on page one of their portfolio: choosing a topic that is either far too broad ("Mental health in Northern Ireland") or ethically unsafe for a sixth-form student to investigate directly ("Interviewing children on the child protection register").</p>
<p>Your turn to test this. Why would a sweeping title like "Obesity in the UK" stall your primary research three weeks later? Think about who you could realistically survey and what specific question twenty questionnaires could answer.</p>
<p>A broad title produces millions of unfocused search hits and no coherent target group. Narrow your topic using a crisp three-part formula: <strong>[Specific health/care issue] + [Accessible adult target group] + [Defined care or educational setting]</strong>. For example: "An investigation into factors influencing vaping awareness and stress-coping habits among 16 to 18 year old sixth-form students, and the role of school pastoral health promotion."</p>
<h4>Writing an authoritative Northern Ireland rationale</h4>
<p>Your <strong>rationale</strong> justifies <em>why</em> your chosen issue matters right now in health, social care or early years practice. Anchor your opening rationale in three layers: (1) a current <strong>Northern Ireland epidemiological or demographic statistic</strong> (from NISRA, the Public Health Agency or Department of Health NI); (2) the practical impact on service users, families or staff; and (3) how better local evidence could improve support.</p>` +
    callout('misconception', 'Protecting vulnerable groups from day one:', 'if you want to explore an early years, learning disability or dementia topic, never plan to survey young children or adults lacking mental capacity directly. Frame your topic around adult parents, adult family carers or qualified practitioners so your study stays completely ethical.') +
    practice(
      'Explain two reasons why "Childhood trauma in Belfast" is unsuitable as an A2 1 student topic, and rewrite it into a safe, focused portfolio topic.',
      '<p><strong>Why unsuitable:</strong> First, questioning children or survivors directly about trauma risks severe psychological re-traumatisation (breaching protection from harm) and violates CCEA rules against unsupervised student research with vulnerable minors. Second, "trauma in Belfast" is far too broad to operationalise in a small student survey. <strong>Safe, focused rewrite:</strong> "An investigation into primary school classroom assistants\' awareness and perceived confidence in using trauma-informed nurture strategies to support pupil emotional regulation in County Antrim."</p>'
    )
  },

  {
    order: 3,
    title: 'Stage 1b: writing your research aim, hypotheses and research questions',
    content: String.raw`
<p>Once your topic and rationale are settled, CCEA moderators check that your opening section distinguishes cleanly between your <strong>research aim</strong>, your <strong>hypothesis</strong> and your <strong>research questions or objectives</strong>.</p>
<h4>1. The Research Aim</h4>
<p>Write <strong>one overarching statement of intent</strong> beginning with an infinitive verb ("To investigate...", "To examine...", "To evaluate..."). Keep it singular and clear, for example: <em>"To investigate the attitudes and practical barriers experienced by unpaid adult family carers when accessing statutory respite services in a rural Northern Ireland community."</em></p>
<h4>2. Directional, Non-Directional and Null Hypotheses</h4>
<p>A <strong>hypothesis</strong> is a precise, testable prediction about the relationship or difference between two measurable variables (an independent variable such as age or shift pattern, and a dependent variable such as awareness or stress score):</p>
<ul>
<li><strong>Directional (one-tailed) hypothesis:</strong> predicts the exact direction of difference based on prior literature, e.g. <em>"Unpaid carers aged 60 and over will report lower awareness of Direct Payments than unpaid carers aged under 60."</em></li>
<li><strong>Non-directional (two-tailed) hypothesis:</strong> predicts that a difference exists without specifying which group scores higher, e.g. <em>"There will be a difference in perceived workplace stress between day-shift and night-shift residential care assistants."</em></li>
<li><strong>Null hypothesis ($H_0$):</strong> states that no real difference or relationship exists beyond chance, e.g. <em>"There will be no significant difference in awareness of Direct Payments between carers aged 60+ and carers under 60."</em></li>
</ul>
<h4>3. Focused Research Questions</h4>
<p>Exploratory mixed-methods portfolios pair one hypothesis (or replace it) with <strong>3 to 4 numbered research questions</strong> covering sub-themes (such as awareness, barriers, emotional impact and preferred improvements) so every questionnaire and interview item maps directly back to Stage 1.</p>` +
    checkpoint(
      'Which of the following statements is a testable directional hypothesis suitable for a CCEA Unit A2 1 portfolio?',
      [
        { label: 'To explore how sixth-form students feel about energy drinks', correct: false, feedback: 'Not quite. Starting with "To explore..." states an overarching research aim rather than a testable directional prediction.' },
        { label: 'Sixth-form students who consume two or more caffeinated energy drinks per day will report fewer hours of weeknight sleep than students who consume none', correct: true, feedback: 'Exactly right! It names two clear, measurable variables (daily energy-drink intake and weeknight sleep hours) and predicts the exact direction of the difference.' },
        { label: 'Energy drinks are bad for teenagers', correct: false, feedback: 'Not quite. "Bad" is vague, value-laden and unmeasurable.' },
        { label: 'Why do shops sell energy drinks near schools?', correct: false, feedback: 'Not quite. That is an open question rather than a testable hypothesis.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Stage 2a: the five-stage golden thread and finding authoritative secondary sources',
    content: String.raw`
<p>Before you draft a single survey question, examine the complete five-stage portfolio pathway below. Notice what CCEA moderators call the <strong>golden thread</strong>: your Stage 2 literature review directly shapes what you ask in Stage 3, and your Stage 4 analysis compares your primary findings straight back against your Stage 2 authors.</p>` +
    figure(
      'hsc-a21-portfolio-pipeline.png',
      'Six-panel pathway showing the CCEA Unit A2 1 Applied Research portfolio stages: selecting topic and aims, literature review, planning and piloting methods, collecting primary data, presenting and analysing data, and evaluating with practice recommendations.',
      'Figure 1.1: The CCEA Unit A2 1 Applied Research portfolio pathway and golden thread.'
    ) + String.raw`
<h4>Building a balanced secondary research source base</h4>
<p><strong>Secondary research</strong> analyses existing statistics, legislation, inquiries and studies published by others. Avoid relying on casual blogs, commercial websites or Wikipedia. Blend four complementary tiers of evidence:</p>
<ul>
<li><strong>Statutory and official statistical bodies:</strong> Northern Ireland Statistics and Research Agency (<strong>NISRA</strong>), Public Health Agency (<strong>PHA</strong>), Department of Health (NI), <strong>RQIA</strong> inspection overviews, ONS and <strong>NICE</strong> clinical guidelines.</li>
<li><strong>Peer-reviewed academic and clinical journals:</strong> articles in the <em>British Medical Journal</em>, <em>British Journal of Social Work</em>, <em>Journal of Advanced Nursing</em> or <em>Child: Care, Health and Development</em>, scrutinised by independent experts before publication.</li>
<li><strong>Voluntary and third-sector research briefings:</strong> Carers NI <em>State of Caring</em>, Age NI, Barnardo's NI, Action Mental Health, NSPCC or King's Fund reports providing rich lived voice.</li>
<li><strong>Reputable news reporting (used selectively):</strong> BBC News NI or broadsheet health investigations illustrating current waiting-list or local policy debates.</li>
</ul>` +
    practice(
      'Explain one distinct strength of including NISRA or Public Health Agency statistics in your Stage 2 literature review alongside an academic journal article.',
      '<p>NISRA and Public Health Agency publications provide large-scale, authoritative, up-to-date demographic and epidemiological data specific to Northern Ireland\'s population and integrated HSC Trust structure (such as local deprivation quintiles or regional smoking/carer prevalence), ensuring your rationale and primary comparisons fit the exact Northern Ireland context rather than relying solely on international or English-only journal samples.</p>'
    )
  },

  {
    order: 5,
    title: 'Stage 2b: thematic synthesis, source credibility appraisal and Harvard referencing',
    content: String.raw`
<p>Quick check: suppose Student A writes six isolated paragraphs starting "Source 1 is a website that says... Source 2 is a leaflet that says...", whereas Student B groups their review under three clear subheadings and compares where authors corroborate or contradict each other. Who earns Level 4 marks?</p>
<p>Student B reaches Level 4 every time! CCEA moderators reward <strong>thematic synthesis</strong> and <strong>critical source evaluation</strong> rather than a descriptive shopping list of summaries.</p>
<h4>How to appraise secondary source credibility (PROMPT / RAVEN lens)</h4>
<ul>
<li><strong>Currency:</strong> was the source published within the last 5 to 7 years (unless citing a classic foundational theorist like Bowlby or Maslow)? Pre-2022 sources describing Northern Ireland's abolished HSCB without noting SPPG need careful contextualising!</li>
<li><strong>Methodology and sample rigour:</strong> did a study survey 4,000 representative households (high generalisability) or 8 self-selected forum users?</li>
<li><strong>Objectivity versus vested bias:</strong> could a commercial sponsor (such as a vape or formula manufacturer) downplay harms, or might a campaigning charity highlight worst-case case studies to lobby Stormont for extra funding?</li>
<li><strong>Geographical fit:</strong> do NHS England local-council studies transfer cleanly to Northern Ireland's integrated HSC Trusts?</li>
</ul>
<h4>Consistent Harvard referencing</h4>
<p>Prevent plagiarism and prove academic integrity by pairing every secondary claim or statistic with an <strong>in-text citation</strong> giving surname and year, e.g. <em>(Carers NI, 2024)</em> or <em>Bunting et al. (2020) found that...</em>, matched 1-to-1 to an alphabetical <strong>Reference List</strong> at the back of your portfolio stating: Author/Organisation, Year, <em>Title</em>, Place/Publisher or URL and accessed date.</p>` +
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
    order: 6,
    title: 'Stage 3a: quantitative versus qualitative data and mixed-methods design',
    content: String.raw`
<p>Once your literature review identifies what is known regionally and what remains unanswered locally, you design your <strong>primary research</strong>: original first-hand empirical data gathered directly by you for your specific aim. Start by mastering the strengths and trade-offs of the two fundamental forms of data.</p>
<h4>Quantitative data (numbers, frequencies and scales)</h4>
<p><strong>Quantitative data</strong> captures numerical measurements generated by closed tick-box items, ranked checklists, 5-point Likert rating scales or structured tally observations. Its core strengths are <strong>objectivity</strong>, rapid statistical comparison across groups, clean graphical display and high <strong>reliability</strong> (another researcher repeating the identical closed items can replicate your procedure consistently). Its main limitation is superficiality: forcing complex human feelings into four preset boxes cannot explain <em>why</em> a carer ticked "Dissatisfied".</p>
<h4>Qualitative data (words, meanings and lived narratives)</h4>
<p><strong>Qualitative data</strong> captures rich, non-numerical verbal or written accounts from open questionnaire boxes, semi-structured interviews, focus groups or narrative observations. Its crowning strength is high ecological <strong>validity</strong>: participants explain unexpected pressures, emotions and real-world nuances in their own words. Its limitations are smaller sample sizes, time-consuming transcription and thematic coding, difficulty comparing responses mathematically, and higher risk of subjective researcher interpretation.</p>
<h4>Why mixed methods give your A2 1 portfolio an immediate edge</h4>
<p>Combining a questionnaire containing both closed/Likert quantitative items and 2 to 3 open qualitative items — ideally paired with one semi-structured practitioner interview — gives you hard statistical patterns <em>and</em> rich explanatory quotes to triangulate in Stage 4!</p>` +
    practice(
      'Contrast quantitative and qualitative primary data in terms of reliability, validity and ease of analysis.',
      '<p><strong>Reliability:</strong> Quantitative data achieves higher reliability because standardised closed options and numerical scales are scored identically regardless of who tallies them, whereas qualitative narratives vary with interviewer probing. <strong>Validity:</strong> Qualitative data often achieves deeper validity on complex care experiences because respondents express genuine feelings without forced-choice distortion, whereas poorly designed closed items can miss crucial nuances. <strong>Analysis:</strong> Quantitative tallies convert rapidly into percentages, means and charts across larger samples, whereas qualitative transcripts require careful reading and thematic coding.</p>'
    )
  },

  {
    order: 7,
    title: 'Stage 3b: primary method 1 — designing self-completion questionnaires',
    content: String.raw`
<p>The self-completion <strong>questionnaire</strong> (distributed on paper or via an anonymous school/microsoft form) is the workhorse of most Unit A2 1 portfolios, typically surveying 15 to 30 consenting adult participants. Know both its question formats and its methodological trade-offs.</p>
<h4>Selecting complementary question formats</h4>
<ul>
<li><strong>Closed dichotomous or categorical items:</strong> Yes / No / Unsure, or mutually exclusive age/role bands. Fast to answer and tally.</li>
<li><strong>Multi-select ("Tick all that apply") checklists:</strong> useful for identifying all barriers or supports used (always include an <em>"Other, please specify"</em> line so unexpected answers are not lost!).</li>
<li><strong>Likert attitude scales (e.g. 5-point Strongly Agree to Strongly Disagree):</strong> quantify strength of feeling across statements consistently.</li>
<li><strong>Open-ended follow-up items (2 to 3 near the end):</strong> invite respondents to explain reasons or suggest practical service improvements in two or three sentences.</li>
</ul>
<h4>Evaluating questionnaires critically for your methodology</h4>
<p><strong>Strengths:</strong> zero <strong>interviewer effect</strong> (no facial reactions or tone nudging answers), stronger perceived <strong>anonymity</strong> encouraging honest disclosure on sensitive topics (stress, alcohol, vaping, carer guilt), low cost, and standardised wording across every respondent. <strong>Limitations:</strong> high non-response or incomplete return rates, no researcher present to clarify a misread question, potential <strong>social desirability</strong> or <strong>acquiescence ("yea-saying") bias</strong>, and exclusion of people with low literacy, visual impairment or English as an additional language unless adapted.</p>` +
    checkpoint(
      'Why does an anonymous self-completion questionnaire often achieve higher honesty (validity) than a face-to-face interview when investigating sixth-formers vaping or sleep habits?',
      [
        { label: 'Because questionnaires automatically verify answers with blood tests', correct: false, feedback: 'Not quite. Questionnaires still rely on self-report rather than biochemical testing.' },
        { label: 'Because removing face-to-face contact eliminates interviewer body-language cues and reduces embarrassment and social desirability bias on sensitive habits', correct: true, feedback: 'Exactly right! Respondents are far more willing to admit socially frowned-upon habits privately on an anonymous form than aloud to a peer or adult interviewer.' },
        { label: 'Because questionnaires forbid closed questions', correct: false, feedback: 'Not quite. Most questionnaire items are closed or Likert scales.' },
        { label: 'Because every single person handed a questionnaire is legally required to return it', correct: false, feedback: 'Not quite. Participation is strictly voluntary, and non-response is a known limitation of questionnaires.' }
      ]
    )
  },

  {
    order: 8,
    title: 'Stage 3c: primary method 2 — structured, semi-structured and unstructured interviews',
    content: String.raw`
<p>Conducting a 15-to-20-minute <strong>interview</strong> with a knowledgeable professional (such as a registered care-home manager, Health Visitor, classroom assistant, youth worker or community pharmacist) adds tremendous clinical depth to a Unit A2 1 portfolio. Make sure you can distinguish the three interview structures:</p>
<ul>
<li><strong>Structured interview:</strong> essentially a spoken questionnaire with fixed questions read in an identical order and zero deviation. High reliability and easy comparison, but rigid and unable to explore surprising insights.</li>
<li><strong>Semi-structured interview (the gold standard for A2 1!):</strong> uses a pre-planned schedule of 6 to 8 core open questions to ensure all research objectives are covered, while giving you freedom to ask spontaneous <strong>follow-up probes</strong> (<em>"Could you give an anonymous example of how that waiting list affects parents?"</em>). Balances consistency with rich qualitative depth!</li>
<li><strong>Unstructured (informal/conversational) interview:</strong> begins with one broad opening prompt and follows the interviewee's train of thought freely. Very high validity for sensitive lived stories, but low reliability, hard to keep on topic, and demanding for novice student interviewers.</li>
</ul>
<h4>Managing interviewer bias and practicalities</h4>
<p>Face-to-face or video interviews allow you to clarify technical terms immediately and observe non-verbal emphasis, achieving high completion rates. However, watch out for <strong>interviewer bias</strong> (nodding enthusiastically only at answers that fit your hypothesis!) and <strong>professional desirability bias</strong> (a manager painting an overly rosy picture of staffing). Always ask explicit signed permission before audio-recording on a password-protected device so you can listen attentively rather than scribbling frantically.</p>` +
    practice(
      'Explain two advantages and two limitations of using a semi-structured interview with an early years practitioner compared to a self-completion questionnaire.',
      '<p><strong>Advantages:</strong> First, the interviewer can probe interesting answers ("Could you give an example of how Makaton helped in the nursery room?") to gather rich, valid qualitative insight. Second, any ambiguous terminology can be clarified immediately, avoiding blank or misread items. <strong>Limitations:</strong> First, face-to-face contact increases social desirability and interviewer bias, as the practitioner may overstate policy compliance. Second, conducting and transcribing interviews is time-intensive, restricting the sample to one or two staff compared with surveying twenty respondents rapidly via questionnaire.</p>'
    )
  },

  {
    order: 9,
    title: 'Stage 3d: primary method 3 — observations and Stage 3e: piloting and question wording',
    content: String.raw`
<p>What people <em>say</em> they do on a questionnaire does not always match what they <em>actually</em> do in practice (for instance, staff claiming they wash hands for 20 seconds every time, or toddlers sharing toys). <strong>Observation</strong> records real behaviour directly, though it requires strict ethical care.</p>
<h4>Types of observation and the Hawthorne effect</h4>
<ul>
<li><strong>Structured (systematic) observation:</strong> uses a pre-coded checklist with <strong>event sampling</strong> (tallying every time a target behaviour occurs, e.g. peer praise) or <strong>time sampling</strong> (recording what happens every 2 minutes). Yields reliable quantitative frequencies, especially when two observers check <strong>inter-observer reliability</strong>, but misses context before an outburst.</li>
<li><strong>Unstructured (narrative) observation:</strong> writes continuous descriptive notes of interactions; rich qualitative context, but prone to observer selectivity.</li>
<li><strong>Non-participant versus participant; overt versus covert:</strong> in A2 1, observations must be <strong>overt</strong> (with full gatekeeper and adult/parental consent), never covert spying! However, overt observation triggers the <strong>Hawthorne (observer) effect</strong>: staff and older children behave more attentively when they know someone with a clipboard is watching.</li>
</ul>
<h4>Eliminating the five question-wording traps via a Pilot Study</h4>
<p>Before main data collection, test your draft questionnaire or observation grid on <strong>2 to 3 pilot volunteers</strong> who match your target group (and exclude their trial forms from your final sample!). Piloting catches five classic flaws: (1) <strong>leading questions</strong> ("Don't you agree overworked nurses need more pay?"); (2) <strong>double-barrelled questions</strong> ("Is GP triage fast and reassuring?"); (3) <strong>vague quantifiers</strong> ("often" instead of <em>0, 1 to 2, 3 to 4, 5+ times/week</em>); (4) <strong>overlapping categories</strong> (age boxes <em>18 to 25</em> and <em>25 to 35</em>: where does a 25-year-old tick?); and (5) <strong>unbalanced scales or clinical jargon</strong>. Document at least two concrete post-pilot improvements in your portfolio!</p>` +
    checkpoint(
      'A student draft questionnaire asks: "How often do you eat healthy meals and exercise?" and offers age boxes "16-18" and "18-20". What two flaws should her pilot study catch and fix?',
      [
        { label: 'It uses closed boxes and is too short', correct: false, feedback: 'Not quite. Closed boxes are fine when mutually exclusive; the errors are double-barrelled/vague wording and overlapping age boundaries.' },
        { label: 'A double-barrelled question with vague terms ("often", "healthy"), plus overlapping age categories where an 18-year-old fits two boxes simultaneously', correct: true, feedback: 'Exactly right! Splitting diet and exercise into separate quantified items and rewriting age bands as mutually exclusive "16-17" and "18-20" fixes both flaws cleanly.' },
        { label: 'It breaches ORECNI clinical trial law', correct: false, feedback: 'Not quite. The issue is questionnaire design validity and mutually exclusive coding.' },
        { label: 'Pilot volunteers must be included twice in the final data charts', correct: false, feedback: 'Not quite. Pilot responses are always excluded from final results because questions change afterward.' }
      ]
    )
  },

  {
    order: 10,
    title: 'Stage 3f: probability and non-probability sampling techniques',
    content: String.raw`
<p>Unless you survey every single person in your target population (a census), you select a <strong>sample</strong>. How you recruit that sample governs representativeness and generalisability. Study the six-method comparison diagram below.</p>` +
    figure(
      'hsc-a21-sampling-methods.png',
      'Clean 2D textbook diagram comparing probability sampling (Simple Random, Systematic and Stratified) on the left with non-probability sampling (Opportunity, Purposive and Snowball) on the right.',
      'Figure 1.2: Probability versus non-probability sampling strategies in health and social care research.'
    ) + String.raw`
<h4>Why student portfolios combine opportunity, purposive or snowball sampling</h4>
<p>Large statutory surveys (like NISRA's Continuous Household Survey) possess a complete <strong>sampling frame</strong> (address register) enabling <strong>simple random</strong> (random number generator), <strong>systematic</strong> (every $n\text{th}$ name) or <strong>stratified random sampling</strong> (dividing the population into proportional strata by age/sex/Trust and drawing randomly within each).</p>
<p>In a sixth-form A2 1 portfolio, UK GDPR rules rightly forbid GP surgeries or HSC Trusts handing you confidential patient lists! Consequently, students typically pair <strong>opportunity (convenience) sampling</strong> (approaching accessible consenting adults, risking time-of-day and volunteer self-selection bias) or <strong>snowball sampling</strong> (initial unpaid carers passing your anonymous link to fellow hidden carers, risking network homogeneity) with <strong>purposive sampling</strong> (deliberately selecting a specialist practitioner whose clinical role matches your aim).</p>` +
    checkpoint(
      'A researcher investigating hidden stress among unpaid young adult carers asks three initial carers at a college support group to pass the anonymous survey link to other unpaid carers they know. Which sampling method is this?',
      [
        { label: 'Stratified random sampling', correct: false, feedback: 'Not quite. Stratified sampling divides a complete population list into proportional subgroups and draws randomly; here, no complete list of hidden carers exists.' },
        { label: 'Systematic sampling', correct: false, feedback: 'Not quite. Systematic sampling selects every nth name from an ordered register, whereas participant-to-participant referral is snowball sampling.' },
        { label: 'Snowball sampling', correct: true, feedback: 'Exactly right! Snowball sampling recruits hard-to-reach or stigmatised populations through peer referrals from initial participants, though the sample may share similar social networks.' },
        { label: 'Simple random quota sampling', correct: false, feedback: 'Not quite. Referring contacts through existing participants is the classic non-probability technique called snowball sampling.' }
      ]
    )
  },

  {
    order: 11,
    title: 'Stage 3g: research ethics, ORECNI, safeguarding and UK GDPR',
    content: String.raw`
<p>Health and social care research explores sensitive personal habits, caring pressures and workplace realities. Ethical rigour protects participants from harm and underpins professional NISCC values. Build all six safeguards explicitly into your methodology and appendices:</p>
<ol>
<li><strong>Informed consent:</strong> attach a clear Participant Information Sheet stating your student role, study purpose, voluntary participation, how data will be used and stored, followed by a signed consent form or mandatory consent tick-box before Question 1.</li>
<li><strong>Protection of vulnerable groups:</strong> never conduct unsupervised student primary research on children under 16, adults lacking decision-making capacity (<em>Mental Capacity Act (NI) 2016</em>) or patients in acute distress; recruit adult parents, family carers or practitioners instead, and obtain written <strong>gatekeeper permission</strong> from any host school or care manager.</li>
<li><strong>Right to withdraw:</strong> state clearly that respondents may skip any question, halt an interview immediately, or withdraw their coded response before submission without penalty.</li>
<li><strong>Anonymity versus confidentiality:</strong> <em>anonymity</em> means zero names or identifiers are ever collected (questionnaires); <em>confidentiality</em> means the interviewer knows who spoke face-to-face but replaces names and workplaces with neutral codes ("Practitioner A"), explaining the single legal caveat that disclosures of imminent child/adult abuse must be passed to the Safeguarding Lead.</li>
<li><strong>Protection from psychological harm (non-maleficence):</strong> use sensitive, non-judgemental phrasing and place support helplines (Lifeline 0808 808 8000, GP, Carers NI, Parenting NI) at the bottom of your sheet.</li>
<li><strong>Data Protection (UK GDPR &amp; Data Protection Act 2018) and ORECNI:</strong> collect only necessary data, store forms in a locked file or encrypted school account, destroy raw data after CCEA moderation, and note that real-world clinical HSC research in NI requires formal clearance from the <strong>Office for Research Ethics Committees Northern Ireland (ORECNI)</strong>.</li>
</ol>` +
    practice(
      'Distinguish clearly between anonymity and confidentiality in your A2 1 portfolio, and state the one safeguarding exception to absolute confidentiality in an interview.',
      '<p><strong>Anonymity</strong> means not even the student researcher knows which individual submitted which response because names, emails and signatures are kept completely separate from unnumbered questionnaires. <strong>Confidentiality</strong> applies when the researcher knows the participant identity (such as during a face-to-face semi-structured interview) and protects privacy by stripping all personal, patient and workplace names from transcripts ("Care Assistant B in a County Down home"). The single legal exception is <strong>safeguarding</strong>: if an interviewee discloses ongoing abuse, neglect or imminent serious harm to a child or vulnerable adult, the researcher must report it via the school/setting Designated Safeguarding Officer.</p>'
    )
  }
];