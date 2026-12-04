// Canonical CCEA GCE AS Health and Social Care Double-Award-only units: AS 4, AS 5, AS 6 and AS 7
const { stripEmDash } = require('./as-units-common.cjs');

const doubleAS4Slides = [
  {
    order: 1,
    title: '1. Orientation, Portfolio Route and PIES Developmental Norms (Ages 1 to 8)',
    content: `<h2>Unit AS 4: Safeguarding Children (Double Award Compulsory Internal Portfolio)</h2>
<p>In CCEA GCE Double Award Health and Social Care, <strong>Unit AS 4 (Safeguarding Children)</strong> is a <strong>compulsory internally assessed portfolio</strong> (worth <strong>12.5% of AS and 5% of your overall Double Award A-Level grade</strong>). Before investigating abuse and child protection procedures, CCEA requires you to establish how healthy children typically develop and are cared for in an early years setting.</p>
<h3>PIES Developmental Norms for a Child Aged 1 to 8 Years</h3>
<p>Understanding typical <strong>Physical, Intellectual, Emotional and Social (PIES)</strong> milestones for a child aged between 1 and 8 years enables early years practitioners to plan age-appropriate play <em>and</em> spot developmental delay or regression caused by neglect or abuse:</p>
<ul>
<li><strong>Toddlerhood (1 to 3 years):</strong> <em>Physical:</em> walks unaided (~12 to 15 months), runs, climbs stairs two feet per step, scribbles and stacks blocks (gross to fine motor). <em>Intellectual:</em> rapid vocabulary burst from single words to 2-to-3-word telegraphic phrases, sensorimotor/early symbolic pretend play, relentless "Why?" curiosity. <em>Emotional:</em> strong attachment to primary caregiver (Bowlby), separation protest, frustration tantrums as autonomy grows. <em>Social:</em> shifts from solitary play to <strong>parallel play</strong> alongside peers, beginning simple turn-taking with adult support.</li>
<li><strong>Early Years / Foundation Stage (4 to 5 years):</strong> <em>Physical:</em> hops, pedals a tricycle, holds a pencil in dynamic tripod grip, cuts along lines with safety scissors, dresses independently. <em>Intellectual:</em> 1,500+ words, counts objects, recognises letters/colours, rich imaginative role-play (Piaget's pre-operational stage, still somewhat egocentric). <em>Emotional:</em> names feelings, growing pride in mastery, seeks adult approval. <em>Social:</em> cooperative play with shared storylines and emerging friendships.</li>
<li><strong>Key Stage 1 Childhood (6 to 8 years):</strong> <em>Physical:</em> refined coordination (skipping, team ball skills, cursive handwriting, losing deciduous milk teeth). <em>Intellectual:</em> fluent reading, logical conservation of number/mass (Piaget's concrete operational stage), understands cause and effect and rules. <em>Emotional:</em> increasing emotional regulation, empathy for peers, sensitivity to comparison/self-esteem (Erikson's <em>Industry vs Inferiority</em>). <em>Social:</em> stable peer groups, rule-based games and moral fairness.</li>
</ul>`
  },
  {
    order: 2,
    title: '2. Caring for Children in Early Years Settings and Recognising Abuse',
    content: `<h2>Meeting Children's Needs Safely and Recognising the Four Forms of Abuse</h2>
<p>Quality early years settings (day nurseries, playgroups, Sure Start, P1 to P4 classrooms) promote holistic development through a safe, stimulating play environment, consistent keyworkers, healthy nutrition, positive behaviour boundaries and partnership with parents. Alongside proactive <strong>safeguarding</strong> (keeping all children safe and thriving), staff must stay vigilant for <strong>child protection</strong> indicators across four statutory categories of maltreatment (<em>Co-operating to Safeguard Children and Young People in Northern Ireland</em>):</p>
<ul>
<li><strong>Physical abuse:</strong> deliberate physical hurt (hitting, shaking, burning, suffocating, fabricated illness). <em>Indicators:</em> unexplained bruises in non-accidental sites (cheeks, ears, neck, inner thighs, torso, grip marks), cigarette or immersion scalds with glove/sock lines, fractures at different healing stages, flinching when adults approach, or wearing long sleeves in hot weather.</li>
<li><strong>Emotional abuse:</strong> persistent emotional ill-treatment conveying a child is worthless, unloved or in danger, or developmentally inappropriate expectations/overprotection. <em>Indicators:</em> low self-worth, frozen watchfulness, extreme passivity or sudden aggression, self-soothing rocking, speech/toileting regression and indiscriminate affection toward strangers.</li>
<li><strong>Sexual abuse (including Child Sexual Exploitation, CSE):</strong> forcing or enticing a child into sexual physical or non-contact/online activities. <em>Indicators:</em> age-inappropriate sexualised play or vocabulary, genital pain/bleeding/UTIs, nightmares, sudden fear of a specific person, secret gifts/phones or withdrawal.</li>
<li><strong>Neglect:</strong> persistent failure to meet basic physical and/or psychological needs likely to seriously impair health or development. <em>Indicators:</em> chronic hunger/stealing food, unwashed clothing, severe untreated dental decay or nappy rash, missed immunisations/medical appointments, developmental delay and lack of supervision.</li>
</ul>`
  },
  {
    order: 3,
    title: '3. Vulnerability, Risk Factors and Cumulative Harm',
    content: `<h2>Why Some Children Face Heightened Vulnerability to Harm</h2>
<p>Abuse can occur in any social class, yet specific child, family and environmental stressors increase vulnerability and require early preventative support:</p>
<ul>
<li><strong>Child-related factors:</strong> prematurity or complex health needs (crying/care demands), <strong>learning, sensory or communication disabilities</strong> (disabled children depend on intimate personal care from multiple adults and may lack verbal vocabulary to disclose abuse!), and very young pre-verbal infants.</li>
<li><strong>Parental / household factors (the "Toxic Trio"):</strong> parental <strong>domestic abuse</strong>, parental <strong>substance or alcohol misuse</strong> (<em>Hidden Harm</em>), and untreated severe parental <strong>mental ill-health</strong>, alongside parental history of care/trauma or social isolation.</li>
<li><strong>Socio-economic and environmental pressures:</strong> severe poverty, overcrowded or temporary accommodation, community violence and online grooming platforms.</li>
</ul>
<p><strong>Intermediate reasoning:</strong> Distinguish correlation from causation. Poverty does <em>not</em> cause parents to stop loving their children; rather, cumulative material stress, isolation and untreated addiction can erode coping capacity. Practitioners look for a <strong>constellation and pattern of signs</strong> alongside changes from a child's normal baseline rather than jumping to conclusions from a single shin bruise on an active toddler.</p>`
  },
  {
    order: 4,
    title: '4. Northern Ireland Child Protection Legislation and Multi-Agency Roles',
    content: `<h2>Statutory Legislation and Multi-Agency Safeguarding in Northern Ireland</h2>
<ul>
<li><strong>Children (Northern Ireland) Order 1995:</strong> the cornerstone of NI child law, built on five core principles: (1) the <strong>Paramountcy Principle</strong> (the child's welfare is the court's paramount consideration); (2) <strong>Parental Responsibility</strong>; (3) <strong>Partnership</strong> with families; (4) <strong>Prevention</strong> via family support for "children in need" (Article 18); and (5) <strong>Protection</strong> (Article 66 duty on HSC Trusts to investigate suspected significant harm, plus Emergency Protection Orders and Care Orders; also regulates registration/inspection of early years settings!).</li>
<li><strong>Safeguarding Vulnerable Groups (NI) Order 2007:</strong> mandates <strong>AccessNI</strong> enhanced criminal and barred-list checks for all early years staff, students and volunteers.</li>
<li><strong>Domestic Abuse and Civil Proceedings Act (NI) 2021:</strong> explicitly recognises children who see, hear or experience the effects of domestic abuse in the home as victims in their own right.</li>
<li><strong>UNOCINI (Understanding the Needs of Children in Northern Ireland):</strong> the shared regional assessment and referral framework used across education, health and social work.</li>
</ul>
<h3>Distinct Multi-Agency Roles</h3>
<p>Safeguarding is everyone's responsibility: <strong>Early years practitioners/teachers</strong> observe daily well-being and report immediately to the setting's <strong>Designated Teacher / Safeguarding Lead (DT/DSL)</strong>; <strong>Health Visitors &amp; GPs</strong> monitor infant growth, milestones and injuries; <strong>HSC Trust Gateway Social Workers</strong> lead statutory child-protection investigations and Case Conferences; and the <strong>PSNI Public Protection Branch</strong> investigates criminal offences jointly with social workers under Joint Protocol procedures.</p>`
  },
  {
    order: 5,
    title: '5. Setting Safeguarding Policies and Responding Safely to a Disclosure',
    content: `<h2>How Early Years Settings Protect Children and Handle Disclosures</h2>
<p>Every registered early years setting maintains comprehensive safeguarding policies: safe recruitment (two verified references + Enhanced AccessNI), strict adult-to-child ratios, visitor sign-in and ID badges, password-protected child collection lists, mobile-phone-free playrooms, intimate-care and whistle-blowing procedures, and regular staff safeguarding refresher training.</p>
<h3>The Five-Step Professional Protocol When a Child Discloses</h3>
<ol>
<li><strong>Receive and listen calmly:</strong> stay composed, hide shock or disgust (so the child does not think they have done something bad), give undivided gentle attention and reassure the child they were brave and right to tell.</li>
<li><strong>Never promise secrecy:</strong> explain gently in age-appropriate words that you must share what they said with the person whose job is to help keep them safe.</li>
<li><strong>Do NOT ask leading questions or investigate:</strong> ask only open, non-leading clarifiers if essential (<strong>TED</strong>: <em>Tell me, Explain, Describe</em>). Leading questions ("Did Daddy hit you with the belt?") contaminate forensic Joint Protocol interviews and can collapse criminal prosecutions!</li>
<li><strong>Record verbatim immediately:</strong> write down the exact words the child used (not adult summaries), noting date, time, setting, observable demeanour and any visible injury on a body map, signed and dated in ink.</li>
<li><strong>Report immediately to the Designated Safeguarding Lead (DSL):</strong> pass the written record straight to the DSL (who contacts the HSC Trust <strong>Gateway Team</strong> / UNOCINI within statutory timescales, or 999/PSNI if in immediate danger).</li>
</ol>`
  },
  {
    order: 6,
    title: '6. Original AS 4 Portfolio Task and Annotated Band 4 Extract',
    content: `<h2>Original AS 4 Internal Portfolio Section &amp; Model Extract</h2>
<p><strong>Portfolio task (original practice):</strong> Explain how knowledge of typical PIES developmental norms for a 4-year-old helps an early years worker identify potential neglect or emotional abuse, and evaluate how setting policies and the Children (NI) Order 1995 guide the practitioner's response.</p>
<h3>Model Band 4 Portfolio Extract</h3>
<p><em>A sound grasp of typical developmental norms for a four-year-old attending nursery provides an objective clinical baseline. Typically, a four-year-old displays energetic gross-motor running, independent toileting, a 1,500-word inquisitive vocabulary and imaginative cooperative play with peers. If a previously chatty four-year-old shows persistent lethargy from hunger, speech and toileting regression (frequent wetting), frozen watchfulness when adults move suddenly, and untreated painful dental caries, comparing these observations against expected PIES milestones alerts the keyworker that developmental impairment may stem from chronic neglect or emotional abuse rather than shy temperament.</em></p>
<p><em>Guided by the setting's Safeguarding Policy and the Paramountcy Principle of the Children (NI) Order 1995 (which places the child's welfare above parental displeasure), the keyworker must neither confront the parent accusatorily at the nursery door nor interrogate the child with leading questions that could prejudice a PSNI/Social Work Joint Protocol interview. Instead, the practitioner documents objective dated observations and verbatim child comments on a confidential concern form and escalates immediately to the Designated Safeguarding Lead, enabling a timely UNOCINI referral to the HSC Trust Gateway Team so multi-agency support or Article 66 protection safeguards the child before harm escalates.</em></p>`
  },
  {
    order: 7,
    title: '7. Portfolio Self-Check Questions and Marking Criteria',
    content: `<h2>Unit AS 4 Portfolio Check Questions</h2>
<ol>
<li>Outline one physical, one intellectual, one emotional and one social developmental norm expected of a healthy 2-year-old toddler in a day nursery.</li>
<li>Explain two reasons why asking leading questions during a child's disclosure is dangerous in safeguarding practice.</li>
<li>Distinguish between Article 18 ("child in need" family support) and Article 66 ("significant harm" child protection investigation) under the Children (NI) Order 1995.</li>
</ol>
<h3>Model Guidance and Band 4 Criteria</h3>
<ul>
<li><strong>Item 1:</strong> Physical: walks/runs steadily and stacks 4 to 6 blocks; Intellectual: combines 2 to 3 words ("more milk please") and engages in simple pretend play; Emotional: strong attachment to familiar keyworker/parent with brief separation protest and frustration tantrums; Social: engages in parallel play alongside toddlers, watching and copying peers.</li>
<li><strong>Item 2:</strong> First, young children are suggestible and eager to please adults, so leading questions risk planting inaccurate details and distorting the child's true account. Second, defence barristers can challenge contaminated disclosures in court, undermining forensic ABE (Achieving Best Evidence) interviews conducted by specialist PSNI and social-work teams.</li>
<li><strong>Item 3:</strong> Article 18 provides voluntary, preventative HSC Trust family support (such as respite, Sure Start or parenting help, including for children with disabilities) to promote health and development, whereas Article 66 places a mandatory statutory duty on the Trust to investigate where there is reasonable cause to suspect a child is suffering, or likely to suffer, significant harm.</li>
</ul>`
  }
];

function buildDoubleAS5Slides(origSlides) {
  return [...origSlides].sort((a, b) => a.order - b.order).map(s => {
    let content = stripEmDash(s.content);
    if (s.order === 1) {
      content = `<h2>Unit AS 5: Adult Service Users (Double Award External Exam Option)</h2>
<p>In CCEA GCE Double Award Health and Social Care, <strong>Unit AS 5 (Adult Service Users)</strong> is one of two <strong>2-hour external examination options</strong> (candidates sit either Unit AS 5 or Unit AS 7, worth <strong>25% of AS and 10% of Double Award A Level</strong>). It examines adult service users aged 18+ across physical disability, learning disability, mental ill-health and older age, the vital role and needs of informal carers, statutory/voluntary/private provision in Northern Ireland, legislation, values of care and person-centred care planning.</p>` + content.replace('<h2>Orientation</h2>', '<h3>Defining Adult Service Users and Holistic PIES Needs</h3>');
    }
    return { order: s.order, title: stripEmDash(s.title), content };
  });
}

const doubleAS6Slides = [
  {
    order: 1,
    title: '1. Orientation, Portfolio Structure and Holistic Principles',
    content: `<h2>Unit AS 6: Holistic Therapies (Double Award Compulsory Internal Portfolio)</h2>
<p>In CCEA GCE Double Award Health and Social Care, <strong>Unit AS 6 (Holistic Therapies)</strong> is a <strong>compulsory internally assessed portfolio</strong> (worth <strong>12.5% of AS and 5% of Double Award A Level</strong>). Rather than sitting a written exam, you independently research and compile an evidence-based portfolio across four core CCEA sections:</p>
<ol>
<li><strong>Comprehensive description of three holistic therapies</strong> (selected from CCEA examples such as <strong>acupuncture, aromatherapy, herbalism, pilates, reflexology or kinesiology</strong>): their brief history, clinical/well-being uses, step-by-step treatment procedure and safety/contraindications.</li>
<li><strong>Critical comparative analysis of conventional medical treatments</strong> (medication, surgery, physiotherapy) and <strong>up to three holistic therapies</strong> in managing one chosen medical condition (such as <strong>asthma, insomnia, high blood pressure, arthritis, migraines, back pain, depression or irritable bowel syndrome [IBS]</strong>), comparing <strong>cost, availability, duration and side effects</strong>.</li>
<li><strong>Comprehensive discussion of current trends</strong> in the use of holistic therapies in the UK and Northern Ireland.</li>
<li><strong>In-depth investigation of holistic therapies used inside a real health or social care setting</strong> (such as hospice palliative care, cancer support centres like Cancer Focus NI / Friends of the Cancer Centre, maternity units or mental-health hubs) and assessment of benefits to service users.</li>
</ol>
<p><strong>Core distinction:</strong> <em>Complementary</em> therapies are used <strong>alongside</strong> conventional orthodox medicine to ease stress, pain or side effects safely; <em>alternative</em> therapies are used <strong>instead of</strong> medical treatment, which poses grave clinical danger if a patient abandons insulin, asthma inhalers or chemotherapy.</p>`
  },
  {
    order: 2,
    title: '2. Researching Three Holistic Therapies: History, Uses, Treatment and Safety',
    content: `<h2>Model Profiles of Three CCEA Holistic Therapies</h2>
<h3>1. Aromatherapy</h3>
<ul>
<li><strong>History &amp; uses:</strong> aromatic plant extracts were used in ancient Egypt, China and India, with the term coined in 1937 by French chemist René-Maurice Gattefossé. Used for insomnia, anxiety, chronic pain, dementia agitation and palliative nausea.</li>
<li><strong>Treatment &amp; safety:</strong> concentrated essential oils (such as soothing lavender, uplifting bergamot or decongestant eucalyptus) are diluted safely inside a vegetable <strong>carrier oil</strong> (sweet almond/grapeseed) for gentle lymphatic massage, inhaled via diffusers, or added to warm baths. <em>Safety/contraindications:</em> never apply undiluted essential oils to skin (chemical burns/sensitisation) or ingest them; patch-test for allergies; avoid stimulating rosemary/sage in hypertension or epilepsy, and avoid uterine-stimulating oils (clary sage) in pregnancy.</li>
</ul>
<h3>2. Acupuncture</h3>
<ul>
<li><strong>History &amp; uses:</strong> rooted in over 2,000 years of Traditional Chinese Medicine balancing <em>Qi</em> along meridians; Western medical acupuncture explains efficacy via stimulating sensory nerves to release endogenous <strong>endorphins</strong> (natural painkillers) and serotonin. NICE-recognised options exist for chronic primary pain, tension headaches and migraine prophylaxis, alongside musculoskeletal back/osteoarthritis pain.</li>
<li><strong>Treatment &amp; safety:</strong> after medical screening, fine sterile single-use disposable stainless-steel needles are inserted into specific acupoints for 15 to 30 minutes. <em>Safety/contraindications:</em> strict single-use sterile needles + sharps bin (preventing Hepatitis B/C or HIV); contraindicated or used with extreme caution in haemophilia/anticoagulant warfarin therapy (bleeding/bruising), needle phobia, infected skin, or electro-acupuncture over a cardiac pacemaker.</li>
</ul>
<h3>3. Reflexology (or Pilates)</h3>
<ul>
<li><strong>History &amp; uses:</strong> ancient Egyptian/Chinese foot-zone therapy refined in the early 20th century by Dr William Fitzgerald and Eunice Ingham, mapping reflex zones on the soles of the feet and hands to corresponding body organs. Widely used in NI hospices and cancer centres to reduce anxiety, tension headaches, IBS stress and peripheral discomfort.</li>
<li><strong>Treatment &amp; safety:</strong> seated reclined consultation followed by rhythmic thumb/finger pressure massage across cleansed feet for 45 minutes. <em>Safety/contraindications:</em> contraindicated in active <strong>deep vein thrombosis (DVT)</strong> or thrombophlebitis (dislodging an embolus!), acute foot fractures, contagious fungal infections (athlete's foot), diabetic peripheral neuropathy ulcers and unstable first-trimester pregnancy.</li>
</ul>`
  },
  {
    order: 3,
    title: '3. Comparative Analysis: Medical Treatments vs Holistic Therapies',
    content: `<h2>Comparing Medical and Holistic Management of Chronic Lower Back Pain (or Arthritis)</h2>
<p>To reach the top mark band in CCEA Unit AS 6, your comparison of orthodox medical treatments (<strong>medication, physiotherapy, surgery</strong>) and up to three holistic therapies (<strong>acupuncture, pilates, aromatherapy massage</strong>) must explicitly evaluate all four CCEA criteria:</p>
<table>
<thead><tr><th>Criterion</th><th>Conventional Medical Treatments (NSAIDs/Opioids, HSC Physiotherapy, Spinal Surgery)</th><th>Holistic Therapies (Acupuncture, Clinical Pilates, Aromatherapy Massage)</th></tr></thead>
<tbody>
<tr><td><strong>1. Cost</strong></td><td>Free at the point of delivery in Northern Ireland via HSC Trusts and <strong>free NI prescriptions</strong> (funded via general taxation), though spinal surgery costs the HSC thousands per patient.</td><td>Rarely funded routinely on the HSC outside specialist pain/palliative clinics; private sessions cost <strong>£35 to £65 per hour</strong> (or £10 to £15 per Pilates class), creating an income barrier for deprived households.</td></tr>
<tr><td><strong>2. Availability</strong></td><td>GP prescribing is universally available within days; however, statutory HSC physiotherapy and orthopaedic surgery in NI face lengthy waiting lists (months to years).</td><td>Widely available privately in urban towns within days without GP referral, but sparse in rural Fermanagh/Tyrone and dependent on charity funding in clinical hubs.</td></tr>
<tr><td><strong>3. Duration of treatment &amp; relief</strong></td><td>Analgesics give rapid symptom relief within 30 to 60 minutes (short-lived unless repeated); surgery offers permanent structural decompression for herniated discs after weeks of recovery; physio takes 6 to 12 weeks.</td><td>Requires cumulative weekly courses (6 to 12 sessions of acupuncture or ongoing weekly Pilates core strengthening); relief builds gradually and requires sustained self-practice.</td></tr>
<tr><td><strong>4. Side effects &amp; risks</strong></td><td>NSAIDs (ibuprofen/naproxen) risk gastric ulceration, GI bleeding and renal strain; codeine/opioids cause constipation, drowsiness and dependence; surgery carries anaesthetic, infection and nerve-damage risks.</td><td>Minimal systemic side effects when delivered safely (mild temporary tiredness, minor needle bruising or muscle soreness in Pilates), avoiding liver/gastric drug toxicity, though placebo contribution is debated.</td></tr>
</tbody>
</table>`
  },
  {
    order: 4,
    title: '4. Current Trends and Regulation in Holistic Therapy Use',
    content: `<h2>Why Holistic Therapy Uptake Has Grown and How It Is Regulated</h2>
<h3>Current Trends in the UK and Northern Ireland</h3>
<ul>
<li><strong>Rising public demand and holistic lifestyle culture:</strong> dissatisfaction with rushed 10-minute GP appointments, fear of pharmaceutical side effects/opioid dependence, ageing chronic pain/arthritis populations and wellness/mindfulness media have expanded the UK complementary sector into a multi-billion-pound industry.</li>
<li><strong>Demographic patterns:</strong> surveys consistently show higher private uptake among women, middle-aged adults and higher-income earners (reflecting out-of-pocket costs), alongside growing integrative provision inside hospices, oncology charities and workplace stress programmes.</li>
<li><strong>Evidence-based scrutiny and NICE tightening:</strong> NHS/HSC commissioners increasingly demand randomised controlled trial (RCT) evidence over anecdote, removing funding for homeopathy while retaining targeted support for mindfulness-based cognitive therapy (MBCT), clinical pilates/exercise and selected pain therapies.</li>
</ul>
<h3>Statutory versus Voluntary Regulation</h3>
<p>Only <strong>osteopaths</strong> (General Osteopathic Council) and <strong>chiropractors</strong> (General Chiropractic Council) have statutory title protection by UK law. Most holistic therapists (aromatherapists, reflexologists, acupuncturists, herbalists) rely on <strong>voluntary self-regulation</strong> via bodies such as the <strong>Complementary and Natural Healthcare Council (CNHC)</strong>, Federation of Holistic Therapists (FHT) or British Acupuncture Council, checking accredited diplomas, public liability insurance, hygiene and codes of ethics.</p>`
  },
  {
    order: 5,
    title: '5. Holistic Therapies in a Real Northern Ireland Health or Care Setting',
    content: `<h2>Application and Service-User Benefits in Palliative &amp; Cancer Care Settings</h2>
<p>In your portfolio, you investigate how holistic therapies operate inside an actual health or social care setting (drawing on at least three sources, including at least one secondary source plus setting documentation or practitioner interview).</p>
<h3>Case Setting: Northern Ireland Hospice / Oncology Support Hub</h3>
<p>Across Northern Ireland (such as NI Hospice, Marie Curie Belfast, Action Cancer and Friends of the Cancer Centre at Belfast City Hospital), CNHC/FHT-registered complementary therapists work <strong>inside the multidisciplinary team</strong> alongside oncologists, palliative consultants and specialist nurses. Before any session, the therapist checks the patient's clinical notes and obtains medical/nurse clearance (for example avoiding deep massage over tumour sites, radiotherapy skin fields, lymphoedema arms or low platelet counts).</p>
<h3>Holistic PIES Benefits to Service Users (and Family Carers)</h3>
<ul>
<li><strong>Physical benefits:</strong> gentle reflexology and aromatherapy ease chemotherapy-induced nausea, peripheral tingling, muscle tension, breathlessness panic and chronic pain, improving sleep quality without adding extra liver-metabolised drugs.</li>
<li><strong>Emotional &amp; psychological benefits:</strong> non-clinical human touch (in contrast to painful cannulas, scans and blood tests!) lowers sympathetic cortisol, eases pre-scan dread, restores body dignity after mastectomy or hair loss, and restores a sense of personal choice and control.</li>
<li><strong>Social &amp; carer benefits:</strong> many NI cancer charities offer complementary sessions to exhausted spouses/family carers too, reducing carer burnout and creating calm shared respite.</li>
</ul>`
  },
  {
    order: 6,
    title: '6. Original AS 6 Portfolio Task and Annotated Band 4 Extract',
    content: `<h2>Original AS 6 Portfolio Section &amp; Model Band 4 Extract</h2>
<p><strong>Portfolio task (original practice):</strong> Critically compare the use of conventional medical treatments and holistic therapies in managing chronic insomnia in adults, evaluating cost, availability, duration and side effects.</p>
<h3>Model Band 4 Comparative Analysis Extract</h3>
<p><em>Conventional medical management of adult insomnia typically involves short-term hypnotic medication (such as zopiclone or short-acting benzodiazepines) alongside GP sleep-hygiene referral, whereas holistic management frequently combines lavender aromatherapy, reflexology and mindfulness-based yoga. On <strong>availability and cost</strong>, GP-prescribed hypnotics hold a major immediate advantage in Northern Ireland: universal GP access and zero prescription charges make medication financially accessible to low-income shift workers, whereas private reflexology or aromatherapy massage (£40 to £55 per session) is unavailable on routine HSC prescriptions and risks excluding deprived patients unless subsidised by a voluntary mental-health charity.</em></p>
<p><em>However, comparing <strong>duration and side effects</strong> reverses this balance. While zopiclone induces sleep rapidly on night one, NICE restricts prescriptions strictly to two to four weeks because hypnotics cause daytime grogginess, falls in older adults, tolerance, dependence and severe rebound insomnia upon stopping, masking symptoms without resolving underlying hyperarousal. Conversely, holistic evening lavender inhalation paired with weekly reflexology and gentle restorative yoga takes several weeks of consistent practice to lower evening sympathetic cortisol, yet carries virtually zero systemic side effects (provided essential oils are patch-tested and diluted safely) and empowers the service user with sustainable, non-addictive self-regulation skills.</em></p>`
  },
  {
    order: 7,
    title: '7. Portfolio Self-Check Questions and Marking Criteria',
    content: `<h2>Unit AS 6 Portfolio Check Questions</h2>
<ol>
<li>Distinguish clearly between a <strong>complementary</strong> therapy and an <strong>alternative</strong> therapy, explaining the clinical safeguarding risk of substituting alternative therapy for medical care in Type 1 diabetes or asthma.</li>
<li>Define the term <strong>contraindication</strong> and give one specific medical contraindication each for (a) reflexology, (b) acupuncture and (c) aromatherapy.</li>
<li>State the four mandatory criteria CCEA requires when comparing medical treatments and holistic therapies for a chosen condition in Unit AS 6.</li>
</ol>
<h3>Model Guidance and Band 4 Criteria</h3>
<ul>
<li><strong>Item 1:</strong> Complementary therapy works alongside orthodox medical care to enhance comfort and reduce stress, whereas alternative therapy replaces conventional medicine. Advising an asthmatic or Type 1 diabetic patient to stop steroid inhalers or insulin in favour of herbalism risks fatal status asthmaticus or diabetic ketoacidosis, breaching non-maleficence and duty of care.</li>
<li><strong>Item 2:</strong> A contraindication is a specific clinical condition or factor making a treatment unsafe or inadvisable due to risk of harm: (a) Reflexology: active deep vein thrombosis (DVT) or foot fracture/fungal infection; (b) Acupuncture: severe bleeding disorder / high-dose anticoagulants or electro-acupuncture with a pacemaker; (c) Aromatherapy: undiluted neat oils, nut allergy to sweet-almond carrier oil, or rosemary/clary sage in pregnancy/epilepsy.</li>
<li><strong>Item 3:</strong> Cost, availability, duration, and side effects (applied critically to both medical approaches and a maximum of three holistic therapies).</li>
</ul>`
  }
];

const doubleAS7Slides = [
  {
    order: 1,
    title: '1. Orientation, Exam Scope, Cells, Tissues and Homeostasis',
    content: String.raw`<h2>Unit AS 7: Understanding the Physiology of Health and Illness (Double Award Exam Option)</h2>
<p>In CCEA GCE Double Award Health and Social Care, <strong>Unit AS 7</strong> is the second <strong>2-hour external written examination option</strong> (candidates choose either Unit AS 5 or Unit AS 7, worth <strong>25% of AS and 10% of Double Award A Level</strong>). Make sure you lock in the exact CCEA boundary: while Unit A2 2 studies the circulatory and respiratory systems, <strong>Unit AS 7 examines cells, tissues, homeostasis and four specific body systems: the nervous, endocrine, digestive and urinary (renal) systems</strong>, alongside disorders of each and their holistic impacts on individuals.</p>
<h3>Cellular Organisation, Four Primary Tissues and Homeostasis</h3>
<ul>
<li><strong>Structural hierarchy:</strong> organelles (nucleus containing DNA, mitochondria generating ATP via aerobic respiration, ribosomes synthesising proteins, selectively permeable plasma membrane) $\rightarrow$ specialised <strong>cells</strong> $\rightarrow$ <strong>tissues</strong> $\rightarrow$ <strong>organs</strong> $\rightarrow$ <strong>organ systems</strong>.</li>
<li><strong>Four primary human tissue types:</strong> (1) <strong>Epithelial tissue</strong> (squamous, cuboidal, columnar, ciliated) lining body surfaces, gut villi and kidney tubules for protection, secretion and absorption; (2) <strong>Connective tissue</strong> (blood, bone, cartilage, adipose) binding, supporting and transporting; (3) <strong>Muscular tissue</strong> (skeletal voluntary, smooth involuntary in gut/arterioles, cardiac in the heart); and (4) <strong>Nervous tissue</strong> (neurones and glial cells transmitting electrochemical impulses).</li>
<li><strong>Homeostasis via Negative Feedback:</strong> maintaining a stable internal physiological environment (core temperature ~$37^\circ\text{C}$, blood glucose ~$4\text{ to }7\text{ mmol/L}$, blood water potential/osmolality and pH ~$7.4$) despite external fluctuations: receptor detects deviation from set point $\rightarrow$ control centre $\rightarrow$ effector restores norm $\rightarrow$ corrective action switches off.</li>
</ul>`
  },
  {
    order: 2,
    title: '2. The Nervous System: CNS, PNS, Autonomic Divisions and Synapses',
    content: String.raw`<h2>Organisation and Function of the Nervous System</h2>
<p>CCEA Unit AS 7 requires clear differentiation across the divisions of the human nervous system:</p>
<ul>
<li><strong>Central Nervous System (CNS):</strong> the <strong>brain</strong> (cerebrum for conscious thought/sensory/motor cortex, cerebellum for balance/posture coordination, hypothalamus for homeostasis, medulla oblongata for vital reflexes) and <strong>spinal cord</strong> (relaying tracts and coordinating rapid involuntary spinal reflex arcs to prevent tissue injury).</li>
<li><strong>Peripheral Nervous System (PNS):</strong> all cranial and spinal sensory and motor neurones linking receptors and effectors to the CNS, subdivided into:
  <ul>
    <li><strong>Somatic nervous system:</strong> conscious voluntary control of skeletal muscles plus somatic sensory input from skin/joints.</li>
    <li><strong>Autonomic nervous system (ANS):</strong> involuntary unconscious control of cardiac muscle, smooth muscle and glands, balanced by two antagonistic branches: the <strong>Sympathetic system</strong> ("fight or flight" via noradrenaline: accelerates heart rate, dilates pupils/bronchioles, inhibits peristalsis) and the <strong>Parasympathetic system</strong> ("rest and digest" via vagus nerve / acetylcholine: slows heart rate, stimulates salivary and digestive secretions).</li>
  </ul>
</li>
</ul>
<h3>Neurones and Synaptic Transmission</h3>
<p><strong>Sensory neurones</strong> carry impulses from receptors to the CNS; <strong>relay neurones</strong> connect within the CNS; <strong>motor neurones</strong> carry impulses from the CNS to effectors, insulated by a fatty Schwann-cell <strong>myelin sheath</strong> enabling rapid saltatory conduction between Nodes of Ranvier. At a microscopic <strong>synapse</strong>, arriving action potentials open presynaptic $\text{Ca}^{2+}$ channels, causing vesicles to fuse and release <strong>neurotransmitter</strong> (such as acetylcholine or dopamine) by exocytosis across the synaptic cleft to bind specific postsynaptic receptors before enzymatic breakdown prevents continuous firing.</p>`
  },
  {
    order: 3,
    title: '3. The Endocrine System and Nervous-Endocrine Inter-Relationship',
    content: String.raw`<h2>Endocrine Glands, Blood Glucose Control and Neuro-Endocrine Links</h2>
<p>The <strong>endocrine system</strong> consists of ductless glands that secrete chemical messengers (<strong>hormones</strong>) directly into blood capillaries to act solely on target cells carrying complementary receptors:</p>
<ul>
<li><strong>Pituitary gland</strong> ("master gland" beneath the hypothalamus): anterior lobe secretes TSH, ACTH, FSH/LH and Growth Hormone; posterior lobe releases <strong>ADH (antidiuretic hormone)</strong> and oxytocin.</li>
<li><strong>Thyroid gland:</strong> secretes <strong>thyroxine</strong> (requiring iodine) to regulate basal metabolic rate.</li>
<li><strong>Adrenal glands:</strong> adrenal medulla releases <strong>adrenaline</strong> in acute stress; adrenal cortex releases <strong>cortisol</strong> and aldosterone.</li>
<li><strong>Pancreas (Islets of Langerhans):</strong> dual exocrine + endocrine organ maintaining blood glucose homeostasis via negative feedback:
  <ul>
    <li>After a carbohydrate meal, rising blood glucose is detected by $\beta$-cells, which secrete <strong>insulin</strong>: insulin binds liver and muscle receptors to insert glucose channels, increase cellular glucose uptake/respiration and convert excess glucose into insoluble stored <strong>glycogen (glycogenesis)</strong>, lowering blood glucose back to norm.</li>
    <li>During fasting or exercise, falling blood glucose is detected by $\alpha$-cells, which secrete <strong>glucagon</strong>: glucagon stimulates hepatocytes to break glycogen back into glucose (<strong>glycogenolysis</strong>) and synthesise glucose from amino acids/glycerol (<strong>gluconeogenesis</strong>), raising blood glucose.</li>
  </ul>
</li>
</ul>
<h3>Comparing and Linking the Nervous and Endocrine Systems</h3>
<p><strong>Differences:</strong> Nervous signalling is electrochemical along neurones + neurotransmitters, ultra-fast (milliseconds), precisely localised and short-lived; endocrine signalling is chemical via bloodstream hormones, slower to onset, widespread and longer-lasting. <strong>Inter-relationship:</strong> the <strong>hypothalamus</strong> bridges both systems directly, detecting blood temperature/osmolality neurally and controlling pituitary hormone release, while sympathetic nerves trigger adrenal-medulla adrenaline release in fight-or-flight.</p>`
  },
  {
    order: 4,
    title: '4. The Digestive System: Organs, Enzymes and Ileum Absorption',
    content: String.raw`<h2>Structure and Function of the Digestive System (CCEA AS 7)</h2>
<p>Digestion combines <strong>mechanical breakdown</strong> (mastication, stomach churning, bile emulsification) with <strong>chemical hydrolysis</strong> by specific enzymes so large insoluble polymers become small soluble monomers able to cross into blood/lymph:</p>
<ul>
<li><strong>Mouth &amp; Salivary Glands:</strong> teeth increase food surface area; three pairs of salivary glands secrete mucin (lubricating the bolus) and <strong>salivary amylase</strong> (hydrolysing starch $\rightarrow$ maltose at neutral pH ~7).</li>
<li><strong>Oesophagus:</strong> muscular tube propelling the bolus past the epiglottis and cardiac sphincter via rhythmic waves of circular/longitudinal smooth muscle contraction (<strong>peristalsis</strong>).</li>
<li><strong>Stomach:</strong> muscular J-shaped sac churning chyme; gastric pits secrete <strong>hydrochloric acid ($\text{HCl}$, pH ~2)</strong>, which kills ingested bacteria and activates pepsinogen into <strong>pepsin</strong> (endopeptidase hydrolysing proteins $\rightarrow$ polypeptides), while mucus protects the stomach wall.</li>
<li><strong>Liver, Gall Bladder &amp; Pancreas (entering the duodenum):</strong> the <strong>liver</strong> produces alkaline <strong>bile</strong>, stored and concentrated in the <strong>gall bladder</strong> and released via the bile duct to neutralise stomach acid and <strong>emulsify large lipid globules into tiny micelles</strong> (vastly increasing surface area for lipase!). The exocrine <strong>pancreas</strong> secretes pancreatic amylase, trypsin/proteases, pancreatic <strong>lipase</strong> (lipids $\rightarrow$ fatty acids + glycerol) and alkaline $\text{NaHCO}_3$.</li>
<li><strong>Ileum (Small Intestine):</strong> completes digestion via brush-border disaccharidases (maltase, lactase, sucrase) and dipeptidases, and performs mass absorption. Its 6-metre folded wall bears millions of finger-like <strong>villi</strong> and microscopic <strong>microvilli</strong>: a <strong>single-cell-thick columnar epithelium</strong> creates a minimal diffusion distance; a dense <strong>capillary network</strong> absorbs glucose and amino acids (via co-transport/active transport + facilitated diffusion) straight to the liver via the <strong>hepatic portal vein</strong>, while a central <strong>lacteal</strong> absorbs reformed triglycerides/chylomicrons into lymph.</li>
<li><strong>Large Intestine (colon, rectum, anus):</strong> reabsorbs remaining water and mineral ions, houses commensal bacteria synthesising Vitamin K, and stores/egests undigested faeces.</li>
</ul>`
  },
  {
    order: 5,
    title: '5. The Urinary System: Kidney Nephron Function and ADH Osmoregulation',
    content: String.raw`<h2>Kidney Structure, Nephron Physiology and Osmoregulation</h2>
<p>Each kidney contains ~1 million functional microscopic filtering units called <strong>nephrons</strong> spanning the outer <strong>renal cortex</strong> and inner <strong>renal medulla</strong>, draining urine via the renal pelvis and <strong>ureters</strong> to the muscular <strong>bladder</strong> and <strong>urethra</strong>.</p>
<h3>Three Stages of Urine Formation Along the Nephron</h3>
<ol>
<li><strong>Ultrafiltration (Glomerulus &amp; Bowman's Capsule):</strong> blood enters the glomerulus via a wider <strong>afferent arteriole</strong> and leaves via a narrower <strong>efferent arteriole</strong>, generating high hydrostatic pressure that forces water, glucose, amino acids, urea and mineral ions through capillary pores, the <strong>basement membrane</strong> molecular sieve and podocyte slits into Bowman's capsule as glomerular filtrate, while retaining large <strong>plasma proteins and red/white blood cells</strong> in the blood.</li>
<li><strong>Selective Reabsorption (Proximal Convoluted Tubule &amp; Loop of Henle):</strong> microvilli-lined, mitochondria-rich PCT cells actively pump $\text{Na}^+$ out, driving <strong>100% of filtered glucose and amino acids</strong> plus ~85% of water and needed ions back into peritubular capillaries! Next, the <strong>Loop of Henle</strong> acts as a countercurrent multiplier (ascending limb pumps $\text{Na}^+/\text{Cl}^-$ out into the medulla while impermeable to water, making the medulla hypertonic so water leaves the descending limb by osmosis).</li>
<li><strong>Tubular Secretion (Distal Convoluted Tubule):</strong> actively secretes excess $\text{K}^+$, $\text{H}^+$ (regulating blood pH), creatinine and drug metabolites from blood into the filtrate.</li>
</ol>
<h3>Role of Anti-Diuretic Hormone (ADH) in Osmoregulation</h3>
<p>On a hot day or during dehydration, <strong>osmoreceptors in the hypothalamus</strong> detect falling blood water potential (concentrated plasma) and signal the <strong>posterior pituitary gland to release more ADH</strong>. ADH binds receptors on the <strong>distal convoluted tubule and collecting duct</strong>, inserting <strong>aquaporin water channels</strong> into their walls so more water moves by osmosis into the salty medulla and returns to blood, producing a <strong>small volume of concentrated dark urine</strong>. After drinking plenty of water, ADH release is inhibited, collecting ducts become less permeable, and a large volume of dilute pale urine is excreted.</p>`
  },
  {
    order: 6,
    title: '6. System Disorders and Holistic Impacts on Individuals (Exam Case Study)',
    content: String.raw`<h2>Disorders of the Four AS 7 Systems and Their Six Life Impacts</h2>
<p>CCEA Unit AS 7 assesses causes, diagnosis, treatments and holistic impacts across disorders of all four systems:</p>
<ul>
<li><strong>Nervous disorder (Multiple Sclerosis, MS, or Alzheimer's disease):</strong> MS involves autoimmune T-cell destruction of CNS <strong>myelin sheaths</strong> (causing optic neuritis, limb numbness/spasticity, fatigue and bladder dysfunction; diagnosed via MRI plaques + lumbar puncture; managed with disease-modifying drugs, steroids in relapse, physio and OT).</li>
<li><strong>Endocrine disorder (Type 1 vs Type 2 Diabetes Mellitus):</strong> Type 1 = autoimmune $\beta$-cell destruction causing absolute insulin deficiency (juvenile onset, managed via basal-bolus insulin injections/pump + flash glucose sensors); Type 2 = insulin resistance + relative $\beta$-cell decline linked to visceral obesity/age/genetics (managed via diet, exercise, metformin/SGLT2 inhibitors, HbA1c monitoring and retinal/foot screening to prevent neuropathy, retinopathy and nephropathy).</li>
<li><strong>Digestive disorder (Coeliac disease or Crohn's disease):</strong> Coeliac = autoimmune reaction to dietary <strong>gluten</strong> destroying ileum villi (<strong>villous atrophy</strong>), causing malabsorption diarrhoea, bloating, weight loss, iron-deficiency anaemia and osteoporosis; diagnosed via anti-tTG blood test + duodenal biopsy (while still eating gluten!) and treated via strict lifelong gluten-free diet.</li>
<li><strong>Urinary disorder (Chronic Kidney Disease / End-Stage Renal Failure):</strong> progressive nephron destruction (often secondary to diabetes or hypertension) causing uraemia, fluid oedema, hyperkalaemia and anaemia (reduced renal erythropoietin); diagnosed via falling eGFR and proteinuria; treated via fluid/potassium/salt restriction, haemodialysis (3 times weekly for 4 hours), peritoneal dialysis or renal transplantation.</li>
</ul>
<h3>Assessing the Six CCEA Impact Domains</h3>
<p>In extended AS 7 exam answers, systematically assess impacts on: (1) <strong>Work</strong> (hospital dialysis/flare absences, fatigue, inability to drive HGVs with insulin hypos, reasonable adjustments under DDA 1995); (2) <strong>Income</strong> (reduced hours/early retirement, extra cost of heating or gluten-free foods, offset partially by PIP/free NI prescriptions); (3) <strong>Leisure</strong> (planning holidays around dialysis units or accessible toilets in Crohn's); (4) <strong>Diet</strong> (strict carbohydrate counting, gluten exclusion, or renal low-potassium/fluid limits); (5) <strong>Education</strong> (school absences, exam rest/glucose breaks, concentration fatigue); and (6) <strong>Relationships</strong> (carer role shifts, body-image distress, social embarrassment eating out).</p>`
  },
  {
    order: 7,
    title: '7. Original AS 7 Exam Practice Questions and Mark-Scheme Criteria',
    content: `<h2>Original CCEA AS 7 External Examination Practice</h2>
<ol>
<li><strong>Question 1 (6 marks):</strong> Explain how the structure of the kidney nephron and the hormone ADH restore normal blood water potential in a runner who has lost sweat without drinking.</li>
<li><strong>Question 2 (6 marks):</strong> Explain three structural adaptations of the ileum that maximise absorption of digested nutrients, and explain why coeliac disease causes weight loss and anaemia.</li>
<li><strong>Question 3 (12 marks, QWC):</strong> Discuss the potential impact of end-stage renal failure treated by hospital haemodialysis on an adult's <strong>work, income, diet and relationships</strong>.</li>
</ol>
<h3>Model Answers and Band 4 Criteria</h3>
<ul>
<li><strong>Q1 (6/6):</strong> Sweating lowers blood water potential (raises plasma osmolality), detected by hypothalamic osmoreceptors (1). The posterior pituitary secretes increased ADH into the blood (1). ADH binds receptors on the collecting duct and DCT cells, inserting aquaporin water channels to increase wall permeability (2). As filtrate passes down the collecting duct alongside the hypertonic medulla created by the Loop of Henle, more water moves out by osmosis into peritubular capillaries, restoring blood water potential and producing a small volume of concentrated urine (2).</li>
<li><strong>Q2 (6/6):</strong> Adaptations: (1) Folded wall covered in villi and microscopic microvilli giving vast surface area; (2) one-cell-thick columnar epithelium giving a minimal diffusion pathway; (3) rich capillary network + lacteals maintaining a steep concentration gradient (3 marks). In coeliac disease, autoimmune inflammation against gluten flattens villi (villous atrophy), drastically shrinking surface area so glucose/fats/calories and iron/folate are malabsorbed, causing weight loss and iron-deficiency anaemia (3 marks).</li>
<li><strong>Q3 (10 to 12/12 Band 4 QWC):</strong> Coherent, well-structured discussion across all four named domains: <em>Work</em> (attending a hospital renal unit three times weekly for 4-hour sessions plus post-dialysis fatigue disrupts full-time 9-to-5 shifts, requiring flexible working or career loss); <em>Income</em> (drop from full salary to statutory sick pay / PIP and hospital travel costs strains household budgets); <em>Diet</em> (strict daily fluid allowance e.g. 500 to 800 mL to prevent pulmonary oedema, plus low-potassium/low-phosphate/low-salt diet restricting fruit, potatoes, dairy and social dining); and <em>Relationships</em> (partner taking on unpaid carer stress, fistula body-image self-consciousness, reduced spontaneity for family weekends/holidays).</li>
</ul>`
  }
];

module.exports = { doubleAS4Slides, buildDoubleAS5Slides, doubleAS6Slides, doubleAS7Slides };