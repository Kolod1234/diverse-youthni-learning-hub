// Canonical CCEA GCE AS Health and Social Care slides for compulsory core units AS 1, AS 2 and AS 3
// Parameterised by awardLabel ('Single Award' | 'Double Award') and weightingText so neither pathway mixes rules.

function buildAS1Slides(awardLabel, weightingText) {
  return [
    {
      order: 1,
      title: '1. Orientation, Assessment Route and Core Values of Care',
      content: `<h2>Unit AS 1: Promoting Quality Care (${awardLabel})</h2>
<p>In CCEA GCE ${awardLabel} Health and Social Care, <strong>Unit AS 1 (Promoting Quality Care)</strong> is a <strong>compulsory internally assessed portfolio</strong> (${weightingText}). You produce a structured written report based on real practice in a health, social care or early years setting (such as a nursing home, day nursery, primary school SEN unit or hospital ward) that you have experienced or investigated.</p>
<h3>The Core Values of Care</h3>
<p>Every health, social care and early years practitioner in Northern Ireland underpins daily work with core values of care:</p>
<ul>
<li><strong>Promoting individual rights and choices:</strong> offering genuine options over meals, daily routines, clothing, activities and consent to treatment rather than imposing institutional routines.</li>
<li><strong>Promoting anti-discriminatory practice:</strong> challenging prejudice, stereotyping and barriers linked to <strong>race, beliefs, gender, disability, cognitive ability, mental health and sexuality</strong>.</li>
<li><strong>Promoting respect, dignity, privacy, confidentiality and independence:</strong> knocking before entering, closing curtains during personal care, using preferred names, encouraging self-care ("doing with, not doing for") and safeguarding sensitive records.</li>
</ul>
<p>When practitioners apply these values consistently, service users experience higher self-esteem, emotional security, trust, empowerment and physical well-being.</p>`
    },
    {
      order: 2,
      title: '2. Northern Ireland Legislation Promoting Rights and Safeguarding',
      content: `<h2>Key Legislation Specified in CCEA Unit AS 1</h2>
<p>Your AS 1 portfolio must apply the key features of specific statutory frameworks to your chosen setting (always using exact Northern Ireland legislation rather than English-only statutes):</p>
<ul>
<li><strong>United Nations Convention on the Rights of the Child (UNCRC, ratified by the UK in 1990):</strong> establishes children's rights to survival, protection from abuse (Article 19), play/education, non-discrimination (Article 2) and having their views heard in decisions affecting them (Article 12), with the child's best interests as a primary consideration (Article 3).</li>
<li><strong>Special Educational Needs and Disability (NI) Order 2005 (SENDO, updating the 1996 Order) and the Special Educational Needs and Disability Act (NI) 2016:</strong> prohibits disability discrimination in schools/early years, strengthens parental and child participation, requires Individual Education Plans (IEPs) / Personal Learning Plans (PLPs) and mandates reasonable adjustments.</li>
<li><strong>Safeguarding Vulnerable Groups (NI) Order 2007:</strong> established the vetting and barring scheme (administered via <strong>AccessNI</strong> enhanced disclosures and Disclosure and Barring Service barred lists) to prevent unsuitable individuals working in regulated activity with children or vulnerable adults.</li>
<li><strong>Human Rights Act 1998:</strong> incorporates ECHR rights into UK/NI law, binding HSC Trusts and public care providers to uphold the right to life (Article 2), freedom from inhuman or degrading treatment (Article 3), liberty (Article 5) and private/family life (Article 8).</li>
<li><strong>Disability Discrimination Act 1995 (DDA) &amp; Disability Discrimination (NI) Order 2006:</strong> makes direct/indirect disability discrimination unlawful and requires service providers to make <strong>reasonable adjustments</strong> (ramps, hoists, accessible print, loop systems).</li>
<li><strong>Mental Health (NI) Order 1986</strong> (alongside the <strong>Mental Capacity Act (NI) 2016</strong>): regulates compulsory assessment/detention only when strict clinical and Approved Social Worker safeguards are met, protecting patient rights and advocacy.</li>
</ul>`
    },
    {
      order: 3,
      title: '3. Health and Safety at Work (NI) Order 1978, COSHH and RIDDOR',
      content: `<h2>Health and Safety Legislation in Care Settings</h2>
<p>CCEA Unit AS 1 specifically requires you to demonstrate knowledge of the <strong>Health and Safety at Work (Northern Ireland) Order 1978</strong>, including <strong>COSHH</strong> and <strong>RIDDOR</strong>, and discuss how they are applied in your chosen setting.</p>
<h3>1. Health and Safety at Work (NI) Order 1978</h3>
<p>Places joint statutory duties on <strong>employers</strong> (provide a safe physical environment, maintained equipment such as PAT-tested hoists, written risk assessments, free PPE, fire drills and mandatory moving-and-handling training) and <strong>employees</strong> (take reasonable care of themselves and service users, attend training, use PPE/hoists properly and report hazards immediately).</p>
<h3>2. COSHH (Control of Substances Hazardous to Health Regulations)</h3>
<p>Governs dangerous chemical and biological substances in care settings: bleach, industrial disinfectants, sterilising fluids, cytotoxic medicines and clinical waste/bodily fluids (blood, vomit, soiled incontinence pads). Application in your setting includes locked COSHH cupboards out of reach of children or residents with dementia, hazard data sheets, colour-coded mops/aprons/gloves, sharps bins and never decanting chemicals into unlabelled bottles.</p>
<h3>3. RIDDOR (Reporting of Injuries, Diseases and Dangerous Occurrences Regulations)</h3>
<p>Legally requires the registered manager to record and formally report specified serious workplace incidents to HSENI (and RQIA where applicable): workplace deaths, major injuries (such as a resident fracture from a hoist failure or staff spinal injury), staff incapacitation exceeding seven consecutive days, occupational diseases and dangerous "near-miss" equipment failures.</p>`
    },
    {
      order: 4,
      title: '4. Evaluating Setting Policies that Promote Quality Care',
      content: `<h2>Translating Law into Daily Workplace Policies</h2>
<p>Legislation sets the national legal duty; <strong>setting policies</strong> translate those laws into step-by-step procedures for staff on shift. In your AS 1 report, you evaluate the effectiveness of key policies in your chosen setting:</p>
<ul>
<li><strong>Safeguarding (child or adult protection) policy:</strong> names the Designated Officer / Safeguarding Lead, defines abuse indicators, requires AccessNI vetting and sets immediate Gateway reporting steps.</li>
<li><strong>Whistle-blowing policy:</strong> protects staff under the <em>Public Interest Disclosure (NI) Order 1998</em> so junior workers or students can report unsafe, neglectful or abusive colleagues confidentially without fear of dismissal or victimisation.</li>
<li><strong>Complaints policy:</strong> provides clear, accessible, non-defensive stages for service users and relatives to raise concerns (with signposting to the Patient and Client Council and NIPSO).</li>
<li><strong>Consent policy:</strong> ensures informed, voluntary agreement before personal care, hospital treatment or photographing a child in an early years setting.</li>
<li><strong>Records, information management &amp; use of social media policies:</strong> enforces UK GDPR / Data Protection Act 2018 locked/encrypted records and strictly forbids staff posting workplace photos, service-user details or comments online.</li>
<li><strong>Management of medicines policy:</strong> enforces locked trolleys, MAR (Medication Administration Record) double-checking ("five rights" of administration) and safe controlled-drug storage.</li>
</ul>
<p><strong>Critical evaluation tip:</strong> Never assume a policy in a ring-binder guarantees quality care! Policies are effective when backed by induction, regular refresher training, unannounced RQIA/management audits and open leadership; they fail under chronic understaffing, rushed handovers, fear of hierarchy ("closed cultures") or paper-only tick-box compliance.</p>`
    },
    {
      order: 5,
      title: '5. Investigating Poor Practice in a UK Care Setting and Assessing Impacts',
      content: `<h2>Researching Poor Practice and Its Multi-Level Impacts</h2>
<p>The final component of CCEA Unit AS 1 requires you to research a real documented case of <strong>poor practice in a health, social care or early years setting in the UK</strong> (such as Winterbourne View Assessment Hospital, Mid Staffordshire NHS Trust, Dunmurry Manor Care Home in Northern Ireland reviewed by COPNI, or Muckamore Abbey Hospital) and assess its potential impacts across six groups:</p>
<ol>
<li><strong>Service users directly affected:</strong> physical injury, malnutrition, dehydration, over-medication, unlawful restraint, loss of dignity/autonomy, psychological trauma, regression, depression or premature death.</li>
<li><strong>Families and relatives:</strong> overwhelming guilt ("Why didn't I spot the signs?"), grief, anger, chronic anxiety, breakdown of trust in professionals and financial/employment strain if bringing their relative home.</li>
<li><strong>Staff responsible for poor practice:</strong> suspension, dismissal, removal from the <strong>NISCC, NMC or GMC</strong> register (ending their career), AccessNI barring from regulated care work, public shame and criminal prosecution for wilful neglect/ill-treatment.</li>
<li><strong>Wider care workers in the setting/sector:</strong> plummeting morale, burnout covering suspended colleagues' shifts, and unfair public stigma tarnishing compassionate staff.</li>
<li><strong>Potential future service users:</strong> fear and avoidance of residential care, hospitals or nurseries, delaying vital early support.</li>
<li><strong>The organisation / provider:</strong> unannounced <strong>RQIA</strong> Failure to Comply Notices, admissions freeze, contract termination by HSC Trusts, litigation costs, reputational collapse or forced closure.</li>
</ol>`
    },
    {
      order: 6,
      title: '6. Original AS 1 Portfolio Task and Annotated Band 4 Extract',
      content: `<h2>Original Portfolio Assessment Task (Internal Portfolio)</h2>
<p><strong>Portfolio section brief (original practice):</strong> Evaluate the effectiveness of two policies (Medication Management and Whistle-blowing) in promoting quality care in a registered nursing home in Belfast, and assess two potential impacts on families and the organisation if poor practice occurs.</p>
<h3>Model Band 4 Portfolio Extract</h3>
<p><em>In Meadowview Nursing Home, the Management of Medicines Policy translates statutory duties under the Medicines Act 1968 and Health and Safety at Work (NI) Order 1978 into concrete clinical safeguards. Registered nurses wear "Do Not Disturb" tabards during drug rounds, store controlled drugs inside double-locked cupboards, and sign the electronic Medication Administration Record immediately after witnessing ingestion, directly upholding residents' right to safe care and preventing fatal double-dosing in residents with dementia. However, policy effectiveness is constrained during winter agency-staff shortages: if bank nurses receive rushed inductions or face phone interruptions, procedural shortcuts increase error risk.</em></p>
<p><em>Complementing this, the Whistle-blowing Policy empowers care assistants under the Public Interest Disclosure (NI) Order 1998 to escalate rough handling or falsified turn-charts directly to the Regional Manager or RQIA without reprisal. Its real-world effectiveness depends on an open, non-punitive management culture; as inquiries into Dunmurry Manor demonstrated, when junior staff fear clique retaliation or feel managers ignore concerns, policies remain paper exercises. Where poor practice goes unchecked, families suffer acute psychological distress, guilt and lasting distrust of statutory care, while the organisation faces RQIA enforcement notices, suspension of HSC Trust placements, reputational ruin and potential cancellation of registration.</em></p>`
    },
    {
      order: 7,
      title: '7. Portfolio Self-Check Questions and Marking Criteria',
      content: `<h2>Unit AS 1 Portfolio Check Questions</h2>
<ol>
<li>Explain how applying the three core values of care (individual rights/choices, anti-discriminatory practice, respect/dignity) positively impacts children in an early years nursery setting.</li>
<li>Distinguish between the roles of <strong>COSHH</strong> and <strong>RIDDOR</strong> under the Health and Safety at Work (NI) Order 1978 in a residential care home.</li>
<li>Outline four distinct groups impacted by documented poor practice in a UK care setting and state one concrete consequence for each.</li>
</ol>
<h3>Model Guidance and Band 4 Criteria</h3>
<ul>
<li><strong>Item 1:</strong> Offering choice of play stations builds autonomy and cognitive confidence; inclusive multicultural books and SENDO reasonable adjustments prevent exclusion and foster belonging; private nappy-changing/toileting and warm respectful praise protect dignity and secure emotional attachment.</li>
<li><strong>Item 2:</strong> <strong>COSHH</strong> prevents chemical/biological harm proactively (locked cleaning chemicals, PPE gloves/aprons, yellow clinical waste bags, sharps bins), whereas <strong>RIDDOR</strong> mandates legal statutory reporting of serious workplace injuries, specified diseases and dangerous occurrences (such as a hoist collapse or major fracture) to HSENI so systemic hazards are investigated.</li>
<li><strong>Item 3:</strong> Service users (physical harm, trauma, loss of dignity); Families (guilt, anxiety, loss of trust); Responsible staff (dismissal, NISCC/NMC striking off, AccessNI barring, prosecution); Organisation (RQIA Failure to Comply Notice, halted admissions, closure).</li>
</ul>`
    }
  ];
}

function buildAS2Slides(awardLabel, weightingText) {
  return [
    {
      order: 1,
      title: '1. Orientation, Portfolio Structure and Communication Types',
      content: `<h2>Unit AS 2: Communication in Health, Social Care and Early Years Settings (${awardLabel})</h2>
<p>In CCEA GCE ${awardLabel} Health and Social Care, <strong>Unit AS 2</strong> is a <strong>compulsory internally assessed portfolio</strong> (${weightingText}). You investigate communication in a real health, social care or early years setting, observe how a staff team communicates, and critically evaluate a one-to-one or group interaction that you personally carried out.</p>
<h3>Who Staff Communicate With and the Four Types of Communication</h3>
<p>Practitioners communicate daily with a wide network: <strong>service users</strong> (children, patients, older residents), <strong>family members and informal carers</strong>, <strong>colleagues on shift</strong>, <strong>multidisciplinary professionals</strong> (GPs, social workers, speech and language therapists, SENCo) and external inspectors.</p>
<ul>
<li><strong>Verbal communication:</strong> spoken language, vocabulary choice (avoiding clinical jargon with lay users), clarity, pitch, volume, pace and warm vocal tone.</li>
<li><strong>Non-verbal communication:</strong> eye contact, facial expressions, open posture, sitting at eye level (SOLER), reassuring appropriate touch, gestures, proximity/personal space and attentive observation.</li>
<li><strong>Written communication:</strong> care plans, MAR charts, early years learning journals, hospital discharge letters, accident logs and minutes of team meetings (permanent legal records).</li>
<li><strong>Electronic communication:</strong> Northern Ireland's <strong>encompass</strong> digital health record, secure HSC email, SMS appointment reminders, videoconferencing/telehealth and assistive AAC tablets.</li>
</ul>`
    },
    {
      order: 2,
      title: '2. Purposes of Communication and Factors Positively Affecting Interactions',
      content: `<h2>Purposes and Positive Factors in Care Communication</h2>
<h3>Six Core Purposes of Communication (CCEA AS 2)</h3>
<ol>
<li>Promoting trusting therapeutic relationships and offering emotional support.</li>
<li>Getting to know service users, their life history, preferences and holistic PIES needs.</li>
<li>Promoting positive social interaction and inclusion among group members (for example in a nursery circle time or dementia day room).</li>
<li>Negotiating and liaising with service users, families, colleagues and multidisciplinary agencies.</li>
<li>Explaining medical, care or play procedures clearly to gain informed consent and reduce anxiety.</li>
<li>Exchanging accurate, timely clinical and safeguarding information.</li>
</ol>
<h3>Four Groups of Factors That Positively Affect Communication</h3>
<ul>
<li><strong>Confidentiality:</strong> discussing sensitive personal/medical details in a private room rather than an open corridor or waiting area (complying with UK GDPR / Data Protection Act 2018) so users speak honestly.</li>
<li><strong>Physical factors:</strong> smart, clean, non-intimidating dress and personal grooming; respecting cultural and personal space; and a conducive physical environment (warm temperature, good glare-free lighting for lip-reading, low background noise, chairs arranged at a 45-degree angle rather than behind a desk barrier).</li>
<li><strong>Emotional factors:</strong> practitioner calmness, confidence, warmth, positive non-judgemental attitude, trust, genuine <strong>empathy</strong> and compassion.</li>
<li><strong>Practitioners' active communication skills:</strong> clear unhurried speech, open and probing questions, gentle prompts, therapeutic use of <strong>silence</strong> (giving a stroke survivor or child processing time), turn-taking, reflective paraphrasing, warm eye contact, open posture and keen observation of unspoken distress.</li>
</ul>`
    },
    {
      order: 3,
      title: '3. Barriers to Communication and Overcoming Them Effectively',
      content: `<h2>Identifying Barriers and Assessing Practical Solutions</h2>
<p>In your AS 2 portfolio, you identify potential barriers that make communication harder and assess evidence-based ways practitioners overcome them:</p>
<table>
<thead><tr><th>Communication Barrier</th><th>Impact on Service User</th><th>Strategies to Overcome the Barrier</th></tr></thead>
<tbody>
<tr><td><strong>Sensory impairments</strong> (hearing loss / presbycusis; sight loss)</td><td>Mishearing medication advice; missing non-verbal smiles; isolation</td><td>Check hearing aids/batteries, induction loops, face the user in good light for lip-reading, <strong>British/Irish Sign Language (BSL/ISL)</strong>, large-print (16pt+) matte leaflets, <strong>braille</strong>, tactile objects and verbalising actions before touch.</td></tr>
<tr><td><strong>Learning disabilities, speech difficulties or post-stroke aphasia</strong></td><td>Frustration, loss of choice, staff answering for the user</td><td><strong>Makaton</strong> (signs + symbols + speech), Picture Exchange Communication System (<strong>PECS</strong>), communication boards/iPad voice apps, Easy-Read picture hospital passports, short single-clause sentences and patient extra time.</td></tr>
<tr><td><strong>Lack of a shared language &amp; cultural/age/gender differences</strong></td><td>Diagnostic errors, inability to give valid consent, cultural misunderstanding</td><td>Book the accredited <strong>Northern Ireland HSC Interpreting Service</strong> (face-to-face or telephone) and translated leaflets; never use young family children to interpret confidential clinical matters; respect cultural eye-contact and modesty norms.</td></tr>
<tr><td><strong>Illness, acute pain, dementia, mental health distress, anxiety or challenging behaviour</strong></td><td>Reduced concentration, fear, defensive withdrawal or agitation</td><td>Treat pain first, use calm de-escalation, low-arousal quiet space, consistent familiar keyworkers, validation therapy and <strong>independent advocates</strong> (or family carers) to represent the user's wishes.</td></tr>
</tbody>
</table>`
    },
    {
      order: 4,
      title: '4. Team Communication in Settings and Theoretical Frameworks',
      content: `<h2>Team Communication and Communication Theory</h2>
<p>CCEA Unit AS 2 specifically requires you to use observations from a health, social care or early years setting to analyse how <strong>team members communicate with each other</strong> and how effective team communication contributes to quality care.</p>
<h3>Main Ways Care Teams Communicate</h3>
<ul>
<li><strong>Shift handovers and daily staff briefings:</strong> structured verbal + written updates (often using <strong>SBAR</strong>: Situation, Background, Assessment, Recommendation) when day and night teams change over.</li>
<li><strong>Multidisciplinary team (MDT) meetings and formal written minutes:</strong> recording agreed actions, named leads and review dates so nothing is forgotten.</li>
<li><strong>Care plans, communication books and secure electronic records (encompass):</strong> ensuring visiting therapists, bank staff and GPs see real-time observations.</li>
</ul>
<h3>How Effective Team Communication Contributes to Quality Care</h3>
<ol>
<li><strong>Ensuring continuity of care:</strong> every worker applies the same mobility, dietary (e.g. thickened fluids for dysphagia) and behavioural plan across shifts.</li>
<li><strong>Sharing essential risk and safeguarding information:</strong> rapid alerts prevent missed medication, falls or unspotted child-protection patterns.</li>
<li><strong>Avoiding or defusing staff conflicts:</strong> clear role allocation, respectful assertiveness and open team debriefs prevent resentment from spilling into care rooms.</li>
<li><strong>Developing staff skills:</strong> senior practitioners model best practice, mentor junior staff and share training updates during supervision and team meetings.</li>
</ol>
<p><strong>Theoretical links (Argyle &amp; Egan):</strong> <strong>Michael Argyle's (1972) Communication Cycle</strong> (Idea occurs -> Message coded -> Message sent -> Message received -> Message decoded -> Message understood, looping via feedback) explains how adapting vocabulary and checking understanding prevents breakdown, while <strong>Gerard Egan's SOLER</strong> framework (Sit squarely, Open posture, Lean slightly forward, Eye contact, Relax) guides attentive non-verbal presence.</p>`
    },
    {
      order: 5,
      title: '5. Conducting and Recording Your 1-to-1 and Group Interactions',
      content: `<h2>Preparing Your Practical Interaction Evidence in AS 2</h2>
<p>In the practical culmination of Unit AS 2, you engage in (and critically evaluate) a <strong>one-to-one interaction</strong> or a <strong>group interaction</strong> with service users in a setting (such as reading and discussing a story activity with four nursery children, or conducting a reminiscence conversation with an older resident in a day centre).</p>
<h3>Ethical and Safeguarding Ground Rules</h3>
<ul>
<li>Obtain setting supervisor permission and informed consent beforehand; never work unsupervised behind closed doors; and use pseudonyms ("Child A", "Resident M") throughout your portfolio to uphold confidentiality under the Data Protection Act 2018.</li>
<li>Prepare your physical environment intentionally: check seating height (kneeling or sitting on small chairs in early years so you do not tower over toddlers!), reduce background TV/radio noise, check lighting and prepare age-appropriate visual props.</li>
</ul>
<h3>What to Observe During Delivery</h3>
<p>Notice two-way reciprocity rather than treating communication as a one-way speech! Ask your host supervisor to complete a brief witness observation noting your <strong>physical factors</strong> (seating, personal space, dress), <strong>emotional factors</strong> (warmth, empathy, calmness), <strong>verbal/non-verbal skills</strong> (pace, tone, open prompts, active listening, silence, facial expressions) and how you adapted in the moment to any barrier (such as shyness, distraction, hearing difficulty or speech delay).</p>`
    },
    {
      order: 6,
      title: '6. Critical Evaluation of an Interaction: Annotated Band 4 Model Extract',
      content: `<h2>Critically Evaluating Your Own Interaction (CCEA Band 4 Standard)</h2>
<p><strong>Portfolio requirement:</strong> Critically evaluate a group or one-to-one interaction you engaged in, covering physical factors, emotional factors, your own communication skills and barriers, and make realistic best-practice suggestions for future improvement.</p>
<h3>Model Band 4 Evaluation Extract</h3>
<p><em>During my 15-minute one-to-one reminiscence interaction with "Mrs K" (an 81-year-old day-centre service user with mild bilateral hearing loss), careful preparation of physical factors supported Argyle's communication cycle effectively. Moving from the noisy main lounge into a quiet sun-corner eliminated competing television noise, and positioning my chair squarely at eye level in natural daylight (Egan's SOLER) enabled Mrs K to supplement her hearing aid with clear lip-reading cues. Wearing smart-casual placement attire without dangling jewellery maintained professional credibility without creating clinical distance.</em></p>
<p><em>Emotionally, projecting calm warmth and genuine curiosity rapidly built trust after Mrs K initially seemed hesitant. Using Vintage Belfast photograph cards as visual prompts alongside open questions ("What do you remember most about working in the linen mill?") shifted Mrs K from single-word replies to animated storytelling. However, honest self-evaluation revealed two limitations in my own skills: first, out of nervous eagerness in the opening two minutes, my speech pace accelerated, causing Mrs K to lean forward and ask me to repeat a question (a decoding barrier in Argyle's cycle); second, when she paused emotionally recalling her late sister, I filled the silence slightly too quickly rather than allowing therapeutic silence. In future interactions, I will consciously slow my initial vocal pace, verify hearing-aid comfort before starting, and count three calm beats of supportive silence paired with an empathetic nod so the service user retains full control of emotional pacing.</em></p>`
    },
    {
      order: 7,
      title: '7. Portfolio Self-Check Questions and Marking Criteria',
      content: `<h2>Unit AS 2 Portfolio Check Questions</h2>
<ol>
<li>Using Argyle's Communication Cycle, explain how a nurse using unadapted medical jargon ("antihypertensive titration") creates a breakdown with an anxious patient, and state how to resolve it.</li>
<li>Assess three distinct ways communication difficulties can be overcome for a 5-year-old child with autism and limited verbal speech starting in an early years setting.</li>
<li>Analyse two ways effective shift-handover communication within a nursing-home team directly protects continuity of care and resident safety.</li>
</ol>
<h3>Model Guidance and Band 4 Criteria</h3>
<ul>
<li><strong>Item 1:</strong> At the <em>coding</em> stage, the nurse encodes the idea in specialist jargon; although received audibly, the patient cannot <em>decode</em> the words accurately, halting understanding and triggering anxious non-adherence. Resolution: encode in plain everyday language ("adjusting your blood-pressure tablet dose gradually"), use a visual leaflet and check feedback via "teach-back" ("Could you tell me how you'll take this tomorrow morning?").</li>
<li><strong>Item 2:</strong> (1) <strong>PECS picture cards / visual timetable</strong> reducing abstract verbal load and giving predictable routine; (2) <strong>Makaton signs paired with short concrete phrases</strong> supporting multi-sensory comprehension; (3) <strong>low-arousal quiet corner and consistent keyworker</strong> building trust and emotional safety.</li>
<li><strong>Item 3:</strong> Structured verbal + written SBAR handovers ensure incoming staff immediately know acute changes (such as a resident's new swallowing risk or fall at 04:00), preventing aspiration or duplicate analgesia, and align consistent dementia reassurance strategies across shifts.</li>
</ul>`
    }
  ];
}

const stripEmDash = (str) => String(str || '').replace(/\s*[\u2014\u2013]\s*/g, ', ');

function buildAS3MainSlides(origSlides, awardLabel, weightingText) {
  return [...origSlides].sort((a, b) => a.order - b.order).map(s => {
    let content = stripEmDash(s.content);
    if (s.order === 1) {
      content = `<h2>Unit AS 3: Health and Well-Being (${awardLabel})</h2>
<p>In CCEA GCE ${awardLabel} Health and Social Care, <strong>Unit AS 3 (Health and Well-Being)</strong> is a <strong>compulsory 2-hour external written examination</strong> (${weightingText}). It tests your ability to define concepts of health, ill-health and well-being, analyse physical, intellectual, emotional and social (PIES) needs across life stages, evaluate biological, lifestyle, socio-economic and environmental factors, apply anti-discriminatory practice, and evaluate health-promotion organisations and the five CCEA approaches to health promotion.</p>` + content.replace('<h2>Defining Health and Well-Being</h2>', '<h3>Defining Health, Ill-Health and Well-Being</h3>');
    }
    return { order: s.order, title: stripEmDash(s.title), content };
  });
}

function buildAS3ApproachesSlides(origSlides, awardLabel, weightingText) {
  return [...origSlides].sort((a, b) => a.order - b.order).map(s => {
    const content = stripEmDash(s.content).replace(
      /CCEA GCE Health and Social Care \(Single and Double Award\),\s*AS 3: Health and Well-Being/g,
      `CCEA GCE ${awardLabel} Health and Social Care, Unit AS 3: Health and Well-Being (${weightingText})`
    );
    return { order: s.order, title: stripEmDash(s.title), content };
  });
}

module.exports = { buildAS1Slides, buildAS2Slides, buildAS3MainSlides, buildAS3ApproachesSlides, stripEmDash };