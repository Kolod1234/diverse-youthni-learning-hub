/*
 * CCEA A2 Health & Social Care — Unit A2 2: Body Systems and Physiological Disorders
 * Pages 1 to 8 of 15. Strictly aligned to CCEA A2 2: Circulatory & Respiratory systems,
 * physiological monitoring (pulse, BP, breathing rate, peak flow), and a circulatory or
 * respiratory disorder + holistic impacts. Internally assessed portfolio unit.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 2: scope, specification rules and portfolio structure',
    content: `
<p>Every sixty seconds at rest, your heart pumps roughly five litres of blood around ninety-six thousand kilometres of vessels while your lungs draw in and expel six to eight litres of air. Step briskly onto an exercise bench for three minutes and both systems coordinate instantly, trebling cardiac output and quadrupling ventilation so skeletal muscle mitochondria never starve of oxygen. Understanding how those two systems work together, how clinicians monitor them, and what happens to a person's whole life when disease narrows an artery or bronchiole is the focus of CCEA Unit A2 2.</p>
<h4>Crucial CCEA specification check: keep AS 7 and A2 2 separate!</h4>
<p>Pause and note a vital boundary in the CCEA GCE Health and Social Care specification. In <strong>AS 7</strong>, students study cells, nervous, endocrine (including diabetes!), digestive and urinary systems. By contrast, <strong>CCEA Unit A2 2 (Body Systems and Physiological Disorders)</strong> focuses exclusively on <strong>two body systems</strong>: the <strong>circulatory system</strong> and the <strong>respiratory system</strong>.</p>
<p>Unit A2 2 is an <strong>internally assessed portfolio</strong> (optional for Single Award; compulsory for Double Award) structured around four core components:</p>
<ol>
<li><strong>Structure, function and control</strong> of the circulatory and respiratory systems.</li>
<li><strong>Monitoring physiological status:</strong> safely measuring and interpreting <strong>pulse rate</strong>, <strong>blood pressure</strong>, <strong>breathing rate</strong> and <strong>peak expiratory flow rate (PEFR)</strong> before, during/immediately after and during recovery from physical exercise across contrasting individuals.</li>
<li><strong>Detailed investigation of one physiological disorder</strong> of either the circulatory system (such as coronary heart disease or hypertension) or the respiratory system (such as asthma or COPD): causes, signs and symptoms, diagnostic tests and treatments.</li>
<li><strong>Holistic effects of the disorder on individuals:</strong> physical, intellectual, emotional, social, lifestyle, employment and financial impacts, alongside care strategies.</li>
</ol>` +
    checkpoint(
      'Which body systems and practical measurements are prescribed by the official CCEA Unit A2 2 specification?',
      [
        { label: 'Digestive and endocrine systems, measuring blood glucose and urine ketones', correct: false, feedback: 'Not quite. Digestive, urinary and endocrine systems (such as Type 2 diabetes) belong to Unit AS 7, not Unit A2 2.' },
        { label: 'Circulatory and respiratory systems, measuring pulse rate, blood pressure, breathing rate and peak expiratory flow rate', correct: true, feedback: 'Exactly right! CCEA Unit A2 2 specifies the circulatory and respiratory systems, practical monitoring of pulse, blood pressure, breathing rate and peak flow around exercise, and one circulatory or respiratory disorder.' },
        { label: 'Skeletal and muscular systems, measuring grip strength and bone density', correct: false, feedback: 'Not quite. Unit A2 2 examines only the circulatory and respiratory systems and their four physiological status measurements.' },
        { label: 'Central nervous and immune systems, measuring pupillary reflexes', correct: false, feedback: 'Not quite. Nervous system content sits in AS 7; Unit A2 2 covers the circulatory and respiratory systems.' }
      ]
    )
  },

  {
    order: 2,
    title: 'The circulatory system 1: cardiac anatomy, valves and electrical conduction',
    content: `
<p>Sit your clenched fist slightly to the left of your sternum inside the thoracic cage: that is the size and position of your heart, a four-chambered muscular pump composed of tireless <strong>cardiac muscle (myocardium)</strong> surrounded by a protective double-layered sac called the <strong>pericardium</strong>.</p>
<h4>Chambers, septum and one-way valves</h4>
<p>A thick central muscular wall called the <strong>septum</strong> divides the heart completely into a right pump (handling deoxygenated blood) and a left pump (handling oxygenated blood). Quick check before reading on: why is the muscular wall of the <strong>left ventricle</strong> roughly three times thicker than the wall of the right ventricle?</p>
<p>Because the right ventricle only pumps blood a few centimetres to the delicate capillaries of the lungs (low-pressure <strong>pulmonary circulation</strong>), whereas the left ventricle must generate high pressure to propel oxygenated blood from the aorta to your brain, kidneys and toes (high-pressure <strong>systemic circulation</strong>). Four pressure-operated valves prevent backflow:</p>
<ul>
<li><strong>Tricuspid valve</strong> (right atrioventricular valve): sits between the right atrium and right ventricle, anchored by tendinous cords (<em>chordae tendineae</em>) attached to papillary muscles so the flaps cannot turn inside out during ventricular contraction.</li>
<li><strong>Bicuspid (mitral) valve</strong> (left atrioventricular valve): prevents backflow from the left ventricle into the left atrium.</li>
<li><strong>Pulmonary and aortic semilunar valves:</strong> half-moon pockets at the entrances to the pulmonary artery and aorta that snap shut when the ventricles relax, producing the second heart sound ("dub" of "lub-dub").</li>
</ul>
<h4>Intrinsic electrical control (myogenic conduction) and coronary supply</h4>
<p>Cardiac muscle is <strong>myogenic</strong>: it initiates its own beat without needing a nerve impulse for every contraction, though the autonomic nervous system speeds it up (sympathetic accelerator nerve releasing noradrenaline) or slows it down (parasympathetic vagus nerve releasing acetylcholine). Each cardiac cycle begins at the <strong>sinoatrial node (SAN)</strong>, the natural pacemaker in the upper wall of the right atrium, sending a wave of excitation across both atria (atrial systole). After a vital $0.1\text{ second}$ pause at the <strong>atrioventricular node (AVN)</strong> so the ventricles finish filling, the impulse races down the <strong>bundle of His</strong> inside the septum and spreads upward from the apex via <strong>Purkinje fibres</strong>, squeezing blood upward out of the ventricles (ventricular systole). Meanwhile, the <strong>left and right coronary arteries</strong> branch straight off the base of the aorta to feed oxygen-rich blood directly to the working myocardium itself.</p>` +
    practice(
      '(a) Explain the functional significance of the 0.1-second delay at the atrioventricular node (AVN). (b) Distinguish between systole and diastole in the cardiac cycle.',
      '<p>(a) The brief delay at the AVN ensures both atria finish contracting and emptying their blood completely into the ventricles before ventricular contraction begins, maximising stroke volume and preventing the atria and ventricles contracting against closed valves simultaneously. (b) <strong>Systole</strong> is the phase of active myocardial contraction (atrial systole followed by ventricular systole) that ejects blood under pressure, whereas <strong>diastole</strong> is the relaxation phase during which the heart chambers refill with blood from the venae cavae and pulmonary veins.</p>'
    )
  },

  {
    order: 3,
    title: 'The circulatory system 2: double circulation, blood vessels and blood components',
    content: `
<p>Trace the complete figure-of-eight journey of a red blood cell across the schematic diagram below, noticing how the pulmonary and systemic circuits connect at the capillary beds.</p>` +
    figure(
      'hsc-a22-cardiorespiratory-exchange.png',
      'Schematic diagram of human double circulation linking pulmonary gas exchange in the alveoli at the top, the right deoxygenated and left oxygenated sides of the heart separated by the septum in the middle, and systemic capillaries supplying respiring cells at the bottom.',
      'Double circulation and gas exchange in Unit A2 2. Follow the blue deoxygenated pathway from venae cavae through the right heart to the pulmonary artery, and the red oxygenated pathway from pulmonary vein through the left heart and aorta to respiring cells. Diagram drawn for this course.'
    ) + `
<h4>Comparing arteries, capillaries and veins</h4>
<p>Each class of blood vessel has wall architecture matched precisely to its pressure and role:</p>
<ul>
<li><strong>Arteries and arterioles:</strong> carry blood <em>away</em> from the heart (all oxygenated except the pulmonary artery) at high pulsatile pressure. Thick walls contain abundant <strong>elastic fibres</strong> (which stretch during systole and recoil during diastole to smooth blood flow) and <strong>smooth muscle</strong> (allowing arterioles to vasoconstrict or vasodilate to redirect blood to working muscles during exercise), with a narrow lumen and no valves (except semilunar valves at the heart exit).</li>
<li><strong>Capillaries:</strong> microscopic exchange vessels linking arterioles to venules. Their wall is a single layer of flattened <strong>endothelial cells</strong> (one cell thick) with tiny pores, creating a minimal diffusion pathway and slow flow across a vast total cross-sectional area so oxygen, glucose and amino acids enter tissue fluid while $\text{CO}_2$ and urea return.</li>
<li><strong>Veins and venules:</strong> return blood <em>towards</em> the heart (all deoxygenated except the pulmonary veins) under low pressure. Thinner walls with less muscle/elastic tissue, a <strong>wide lumen</strong> offering minimal resistance, and pocket <strong>semilunar valves</strong> assisted by the skeletal muscle pump and breathing pressure changes to return blood against gravity.</li>
</ul>
<h4>The four functional components of blood</h4>
<p>Blood comprises <strong>55% straw-coloured plasma</strong> (90% water transporting dissolved glucose, amino acids, ions, hormones, plasma proteins, urea and hydrogencarbonate $\text{HCO}_3^-$ ions, plus distributing body heat) and <strong>45% formed cellular elements</strong>: biconcave, anucleate <strong>erythrocytes</strong> packed with iron-containing <strong>haemoglobin</strong> that reversibly binds four $\text{O}_2$ molecules to form oxyhaemoglobin; nucleated <strong>leucocytes</strong> (phagocytes that engulf pathogens and lymphocytes that secrete specific antibodies); and tiny cell fragments called <strong>thrombocytes (platelets)</strong> that trigger the prothrombin-to-thrombin cascade converting soluble fibrinogen into an insoluble <strong>fibrin</strong> mesh clot.</p>` +
    checkpoint(
      'Which structural feature belongs to systemic veins rather than systemic arteries?',
      [
        { label: 'Thick tunica media rich in elastic fibres and smooth muscle surrounding a narrow lumen', correct: false, feedback: 'Not quite. Thick elastic and muscular walls with a narrow lumen characterise arteries, enabling them to withstand and smooth high systolic pressure.' },
        { label: 'Walls that are only a single squamous endothelial cell thick', correct: false, feedback: 'Not quite. One-cell-thick endothelium with no muscle or fibrous coat is the defining feature of capillaries for rapid diffusion.' },
        { label: 'Wide lumen, thinner muscular wall and internal pocket valves preventing backflow at low pressure', correct: true, feedback: 'Exactly right! Veins operate at low blood pressure, so a wide lumen reduces resistance to flow while internal pocket valves and skeletal muscle contraction keep blood moving back to the atria.' },
        { label: 'Direct origin from the left ventricle carrying blood at 120 mmHg', correct: false, feedback: 'Not quite. That describes the aorta, the body largest artery.' }
      ]
    )
  },

  {
    order: 4,
    title: 'The respiratory system: airways, mechanics of ventilation and gas exchange',
    content: `
<p>Why do we breathe? Not merely "to fill our lungs", but to supply oxygen for <strong>aerobic cellular respiration</strong> ($\text{glucose} + \text{oxygen} \rightarrow \text{carbon dioxide} + \text{water} + \text{ATP energy}$) inside mitochondria and expel acidic carbon dioxide before blood pH drops.</p>
<h4>Airway anatomy and defence</h4>
<p>Inspired air enters the <strong>nasal cavity</strong>, where rich capillary beds warm it, mucus moistens it, and hairs trap dust. It passes through the <strong>pharynx</strong>, past the <strong>epiglottis</strong> (which folds over the glottis during swallowing to prevent aspiration) and <strong>larynx</strong> (voice box), into the <strong>trachea</strong>. Incomplete <strong>C-shaped rings of hyaline cartilage</strong> hold the trachea and left/right <strong>bronchi</strong> open during pressure changes while allowing the oesophagus behind to expand when food passes. Lining the airways, <strong>goblet cells</strong> secrete sticky mucus to trap bacteria and dust, while <strong>ciliated epithelial cells</strong> beat rhythmically upward (the mucociliary escalator) towards the throat. Finer muscular <strong>bronchioles</strong> lack cartilage and terminate in clusters of ~300 million microscopic air sacs called <strong>alveoli</strong>.</p>
<h4>Mechanics of inspiration and expiration (Boyle's law in action)</h4>
<p>Your turn to trace the causal chain. Air only flows from higher pressure to lower pressure. During <strong>quiet inspiration (an active process)</strong>:</p>
<ol>
<li>The <strong>external intercostal muscles contract</strong>, pulling the ribcage upward and outward, while the muscular dome of the <strong>diaphragm contracts and flattens</strong> downward.</li>
<li>Because the double <strong>pleural membranes</strong> (lubricated by pleural fluid) adhere the lungs to the thoracic wall, <strong>thoracic cavity volume increases</strong>.</li>
<li>Increasing volume causes intrapulmonary (alveolar) pressure to drop slightly <strong>below atmospheric pressure</strong>, drawing air inward down the pressure gradient.</li>
</ol>
<p>During <strong>quiet expiration at rest (a passive process)</strong>, the external intercostals and diaphragm simply <strong>relax</strong>; elastic recoil of lung tissue and gravity pull the ribs downward/inward and dome the diaphragm upward, decreasing thoracic volume, raising alveolar pressure above atmospheric pressure and pushing air out. During <strong>forced expiration in heavy exercise or asthma</strong>, the <strong>internal intercostal muscles</strong> and abdominal wall muscles contract actively to expel air faster.</p>
<h4>Adaptations of the alveolus for rapid diffusion</h4>
<p>Alveoli maximise diffusion rate through four textbook adaptations: (1) an enormous combined <strong>surface area</strong> (~$70\text{ m}^2$); (2) an ultra-short diffusion distance (~$0.5\text{ }\mu\text{m}$) across a single-cell-thick squamous alveolar wall and single-cell-thick capillary endothelium; (3) a thin film of moisture containing <strong>pulmonary surfactant</strong> (which lowers surface tension so alveoli do not collapse on exhalation); and (4) a steep <strong>concentration (partial-pressure) gradient</strong> maintained continuously by ventilation refreshing alveolar air and blood flow carrying oxygenated erythrocytes away.</p>` +
    practice(
      'Explain why quiet inspiration requires ATP energy whereas quiet expiration at rest is largely passive, and state what changes during vigorous exercise.',
      '<p>Quiet inspiration is active because skeletal muscle fibres in the diaphragm and external intercostal muscles must hydrolyse ATP to contract, flatten the diaphragm and lift the ribcage against gravity and lung elasticity. Quiet expiration at rest is passive because those muscles simply stop contracting and elastic fibres in the alveoli plus the weight of the ribcage recoil naturally to reduce thoracic volume. During vigorous exercise, expiration becomes active as the internal intercostal muscles and abdominal muscles contract forcefully to depress the ribcage and push the diaphragm up faster, increasing ventilation rate and tidal volume.</p>'
    )
  },

  {
    order: 5,
    title: 'Monitoring physiological status 1: pulse rate and blood pressure procedures',
    content: `
<p>In your Unit A2 2 portfolio, you do not merely read about circulation and respiration: you carry out and document practical measurements of four physiological indicators. Accuracy, hygiene and participant safety are assessed directly, so let us walk through the clinical procedures for the two circulatory indicators first.</p>
<h4>1. Measuring resting and post-exercise pulse rate</h4>
<p>Each ventricular systole sends a pressure wave along arterial walls felt where a superficial artery crosses bone, most commonly the <strong>radial artery</strong> on the thumb side of the inner wrist. Why must you place the pads of your <strong>index and middle fingers</strong> over the radial artery and <em>never</em> your thumb?</p>
<p>Because your own thumb contains a prominent digital artery (Princeps pollicis), meaning you risk counting your own pulse instead of the service user's! Seat the participant quietly for 5 minutes (no caffeine, nicotine or vigorous walking beforehand), support their forearm comfortably, and count beats for a full <strong>60 seconds</strong> using a stopwatch to capture any rhythm irregularity (or use a calibrated finger <strong>pulse oximeter</strong> cleaned with an alcohol wipe). Normal resting adult heart rate is <strong>60 to 100 beats per minute (bpm)</strong>: sustained resting rates below 60 bpm indicate <strong>bradycardia</strong> (often healthy in endurance athletes due to high stroke volume!), whereas resting rates above 100 bpm indicate <strong>tachycardia</strong> (triggered by anxiety, fever, dehydration, anaemia or hyperthyroidism).</p>
<h4>2. Measuring blood pressure (systolic over diastolic)</h4>
<p><strong>Blood pressure (BP)</strong> is the hydrostatic force exerted by circulating blood against arterial walls, recorded in millimetres of mercury ($\text{mmHg}$) as $\text{systolic} / \text{diastolic}$:</p>
<ul>
<li><strong>Systolic pressure</strong> (top number, healthy adult ~<strong>110 to 120 mmHg</strong>): peak arterial pressure during left ventricular contraction.</li>
<li><strong>Diastolic pressure</strong> (bottom number, healthy adult ~<strong>70 to 80 mmHg</strong>): baseline arterial pressure during ventricular relaxation as elastic arteries recoil. Clinically, persistent readings at or above <strong>140/90 mmHg</strong> indicate stage 1 <strong>hypertension</strong>, while readings below <strong>90/60 mmHg</strong> with dizziness indicate <strong>hypotension</strong>.</li>
</ul>
<p><strong>Standardised cuff procedure (automated digital or manual sphygmomanometer + stethoscope):</strong> rest participant seated for 5 minutes with feet flat on the floor (uncrossed legs!), back supported, silent, and bare upper arm supported on a table <strong>level with the heart</strong>. Wrap an appropriately sized cuff $2\text{ to }3\text{ cm}$ above the brachial artery crease (a cuff too small gives a falsely high reading!). In manual auscultation, inflate $20\text{ to }30\text{ mmHg}$ above radial pulse disappearance, deflate slowly at $2\text{ to }3\text{ mmHg/s}$: the first tapping <strong>Korotkoff sound</strong> marks systolic pressure and sound disappearance marks diastolic pressure.</p>` +
    callout('misconception', 'White-coat effect and cuff errors:', 'anxiety about being tested triggers sympathetic adrenaline release that elevates resting pulse and systolic BP ("white-coat hypertension"). Taking two seated readings 1 to 2 minutes apart after quiet rest and using the correct cuff bladder size dramatically improves validity.') +
    checkpoint(
      'During blood pressure measurement in your A2 2 practical, what error occurs if you wrap a small paediatric cuff tightly around a muscular adult upper arm, or let their arm hang well below heart level?',
      [
        { label: 'Both errors produce a falsely high blood pressure reading', correct: true, feedback: 'Exactly right! An undersized cuff requires higher inflation pressure to compress the brachial artery, and holding the arm below heart level adds hydrostatic gravity pressure, both producing falsely elevated readings.' },
        { label: 'Both errors drop systolic pressure to zero', correct: false, feedback: 'Not quite. Cuff undersizing and gravity below heart level artificially inflate, rather than zero out, measured arterial pressure.' },
        { label: 'Diastolic pressure becomes higher than systolic pressure', correct: false, feedback: 'Not quite. Systolic pressure always exceeds diastolic pressure; poor cuff sizing and arm position distort the accuracy of both values upward.' },
        { label: 'Arm position and cuff size only matter for peak flow meters', correct: false, feedback: 'Not quite. Peak flow meters measure expiratory airflow at the mouth, whereas cuff size and heart-level arm support are critical variables in blood pressure accuracy.' }
      ]
    )
  },

  {
    order: 6,
    title: 'Monitoring physiological status 2: breathing rate and peak expiratory flow',
    content: `
<p>Now let us master the two respiratory measurements required by CCEA Unit A2 2: <strong>breathing (respiratory) rate</strong> and <strong>peak expiratory flow rate (PEFR)</strong>.</p>
<h4>3. Measuring breathing rate without observer distortion</h4>
<p>Tell someone "I am now going to count your breathing for a minute" and watch what happens: they immediately become self-conscious and breathe slower or deeper! How do nurses and A2 students prevent that conscious interference?</p>
<p>Keep your fingers lightly on the participant's radial wrist right after finishing their 60-second pulse count so they assume you are still checking their pulse, while you quietly watch their chest or abdomen rise and fall for the next <strong>60 seconds</strong> (one inspiration + one expiration = 1 breath). Normal resting adult breathing rate is <strong>12 to 20 breaths per minute</strong> (eupnoea; above 20 at rest is <strong>tachypnoea</strong>; laboured/breathless effort is <strong>dyspnoea</strong>).</p>
<h4>4. Measuring Peak Expiratory Flow Rate (PEFR)</h4>
<p><strong>Peak Expiratory Flow Rate</strong> measures the maximum speed (in litres per minute, $\text{L/min}$) at which a person can forcefully expel air from fully inflated lungs, reflecting the calibre (openness) of the large bronchi. Follow this exact 7-step infection-controlled protocol:</p>
<ol>
<li>Fit a <strong>clean, single-use one-way disposable cardboard mouthpiece</strong> onto a calibrated EU-scale Wright peak flow meter (preventing cross-infection) and slide the pointer back to <strong>zero</strong>.</li>
<li>Ask the participant to <strong>stand upright</strong> (standing allows fuller diaphragmatic descent than slouching).</li>
<li>Instruct them to take as deep a breath in as possible (total lung capacity).</li>
<li>Place lips tightly around the mouthpiece to form an airtight seal, keeping tongue clear of the opening and fingers clear of the sliding scale slot!</li>
<li>Blow out as <strong>hard and fast as possible</strong> in a single sharp "huff" (1 to 2 seconds; PEFR measures peak initial blast, not how long they blow).</li>
<li>Read the value in $\text{L/min}$, reset the pointer to zero, rest 30 seconds, and repeat <strong>three times</strong>.</li>
<li>Record the <strong>highest of the three valid readings</strong> (never the mean!) and compare it against standard reference charts adjusted for <strong>age, biological sex and height</strong> (typical healthy adult range ~$400\text{ to }650\text{ L/min}$).</li>
</ol>` +
    practice(
      '(a) Why do clinicians and A2 2 students record the HIGHEST of three peak flow blows rather than calculating the mean? (b) Why must PEFR be compared against age, sex and height reference charts?',
      '<p>(a) A poor seal around the mouthpiece, hesitation or blocking the tube with the tongue can make one blow artificially low, whereas it is physiologically impossible to blow higher than your true maximal airway calibre. Recording the highest of three technically sound blows therefore reflects true maximal bronchodilation accurately. (b) Lung volume and bronchial diameter increase with body height, peak in young adulthood before declining gradually with age as elastic recoil reduces, and are larger on average in biological males than females of the same height; without matching age, sex and height, a reading of 380 L/min could be normal for a petite 70-year-old woman yet severely obstructed for a 190 cm 22-year-old man.</p>'
    )
  },

  {
    order: 7,
    title: 'Physiological homeostatic responses to exercise and recovery curves',
    content: `
<p>In your Unit A2 2 investigation, you measure all four indicators at rest, immediately after a standardised 3-minute step or cycling test, and every minute during recovery until baseline returns, ideally comparing two contrasting adult volunteers (for example a regular club runner versus a sedentary office worker). Study the summary cards and plotted recovery curve below.</p>` +
    figure(
      'hsc-a22-physiological-monitoring.png',
      'Top row of four panels summarising adult resting ranges, apparatus and exercise changes for pulse rate, blood pressure, breathing rate and peak expiratory flow rate; bottom panel showing a plotted heart-rate step-test recovery curve comparing a trained individual (lower resting rate, lower peak, rapid 3-minute recovery) with an untrained individual (higher peak, 8-minute recovery).',
      'Monitoring physiological status across rest, standardised exercise and recovery in CCEA Unit A2 2. Notice how cardiovascular fitness lowers resting heart rate via cardiac hypertrophy and accelerates post-exercise recovery. Diagram drawn for this course.'
    ) + `
<h4>Explaining WHY every reading changes (negative feedback homeostasis)</h4>
<p>Top-band A2 2 portfolios explain the physiological mechanism behind their graphs rather than merely stating "pulse went up":</p>
<ul>
<li><strong>Why breathing and heart rate rise together:</strong> contracting leg muscles respire aerobically at high rates, releasing extra $\text{CO}_2$ and lactic acid into venous blood, which slightly lowers blood pH. <strong>Central chemoreceptors in the medulla oblongata</strong> and peripheral chemoreceptors in the <strong>carotid and aortic bodies</strong> detect this rise in $\text{CO}_2/\text{H}^+$ and send nerve impulses via the cardiovascular and respiratory control centres. Sympathetic nerves and adrenal <strong>adrenaline</strong> stimulate the SAN to fire faster (raising heart rate) and increase myocardial contractility (raising stroke volume, where $\text{Cardiac Output} = \text{Heart Rate} \times \text{Stroke Volume}$), while phrenic and intercostal nerves drive faster, deeper ventilation.</li>
<li><strong>Why systolic BP rises sharply while diastolic BP barely changes:</strong> stronger left ventricular contraction pushes systolic pressure up (often to $150\text{ to }175\text{ mmHg}$) to perfuse active muscles, while widespread <strong>vasodilation</strong> of arterioles inside working skeletal muscles lowers total peripheral resistance so diastolic pressure stays steady (~$75\text{ to }85\text{ mmHg}$).</li>
<li><strong>What happens to PEFR after exercise:</strong> in healthy individuals, sympathetic adrenaline mildly relaxes bronchial smooth muscle so PEFR stays unchanged or rises slightly; however, in someone with <strong>exercise-induced bronchoconstriction / asthma</strong>, cooling and drying of airways triggers a $>15\\%$ drop in PEFR 5 to 10 minutes post-exercise!</li>
<li><strong>Why pulse and breathing stay elevated briefly after stopping:</strong> the body repays <strong>excess post-exercise oxygen consumption (EPOC / oxygen debt)</strong> to oxidise lactate in the liver/muscle, restore oxymyoglobin and resynthesise ATP and phosphocreatine before parasympathetic vagal tone restores resting baseline.</li>
</ul>` +
    checkpoint(
      'What primary chemical stimulus is detected by chemoreceptors in the medulla oblongata and carotid/aortic bodies to drive increased heart rate and ventilation during exercise?',
      [
        { label: 'A rise in blood carbon dioxide concentration and hydrogen ions (lowering blood pH)', correct: true, feedback: 'Exactly right! Active muscles produce extra CO2 (forming carbonic acid and H+ ions) alongside lactate; chemoreceptors detect this drop in blood pH and signal the medulla control centres to boost cardiac output and ventilation.' },
        { label: 'A rise in plasma nitrogen gas', correct: false, feedback: 'Not quite. Inspired nitrogen is metabolically inert at normal atmospheric pressure; rising CO2 and falling blood pH drive respiratory and cardiovascular centres.' },
        { label: 'Pancreatic insulin binding to the tricuspid valve', correct: false, feedback: 'Not quite. Insulin regulates blood glucose uptake, whereas medullary chemoreceptors respond to blood CO2/pH and O2 changes.' },
        { label: 'Complete cessation of sinoatrial node firing', correct: false, feedback: 'Not quite. During exercise, sympathetic stimulation accelerates SAN firing rather than stopping it.' }
      ]
    )
  },

  {
    order: 8,
    title: 'Investigating a respiratory disorder: chronic bronchial asthma (and COPD)',
    content: `
<p>The third section of Unit A2 2 requires an in-depth investigation of <strong>one physiological disorder</strong> affecting either the respiratory system or the circulatory system. Let us examine <strong>asthma</strong> thoroughly first (noting key contrasts with COPD), and on Page 9 we will examine <strong>coronary heart disease (CHD)</strong> so you can write decisively on whichever pathway your centre selects.</p>
<h4>Causes, triggers and pathophysiology of asthma</h4>
<p><strong>Asthma</strong> is a chronic inflammatory disorder of the conducting airways characterised by <em>reversible</em> airflow obstruction and bronchial hyper-responsiveness. Its aetiology combines <strong>genetic predisposition (atopy)</strong>, which often runs alongside eczema and allergic rhinitis (hay fever), with <strong>environmental triggers</strong>: inhaled allergens (house-dust mite faeces, grass pollen, pet dander, mould spores in damp housing), viral upper respiratory infections, cold dry air, exercise, tobacco smoke/vaping aerosols, occupational irritants (flour/isocyanates) and emotional stress.</p>
<p>When a sensitised airway meets a trigger, mast cells and eosinophils release histamine and leukotrienes, producing a <strong>triple airway narrowing</strong> inside the bronchioles: (1) <strong>bronchospasm</strong> (tightening of circular bronchial smooth muscle), (2) <strong>mucosal oedema</strong> (swelling of the inflamed airway lining), and (3) <strong>hypersecretion of thick, tenacious mucus</strong> that plugs narrow lumens, trapping stale air inside alveoli during expiration.</p>
<h4>Distinguishing signs, symptoms, diagnosis and stepwise care</h4>
<p>CCEA rewards strict separation of <strong>symptoms</strong> (subjective experiences reported by the patient: chest tightness, shortness of breath/dyspnoea, anxiety, disturbed sleep from nocturnal coughing) from <strong>signs</strong> (objective clinical observations measured by staff: audible polyphonic expiratory wheeze on auscultation, tachypnoea $>25\text{/min}$, accessory neck-muscle use, inability to complete sentences in one breath, PEFR $<75\\%$ or $<50\\%$ of personal best, and falling $\text{SpO}_2 <92\\%$ in life-threatening attacks).</p>
<ul>
<li><strong>Diagnostic pathway (NICE / BTS-SIGN):</strong> clinical history, 2-week <strong>peak flow diary</strong> showing diurnal variability $>20\\%$ (morning dip), <strong>spirometry</strong> showing an obstructive $\text{FEV}_1/\text{FVC}$ ratio $<0.70$ that improves by $\ge 12\\%$ (and $\ge 200\text{ mL}$) after inhaling a bronchodilator (proving reversibility, unlike largely irreversible emphysema/chronic bronchitis in <strong>COPD</strong>!), and <strong>FeNO</strong> (fractional exhaled nitric oxide) testing eosinophilic inflammation.</li>
<li><strong>Medical and self-management care:</strong> short-acting beta-2 agonist <strong>reliever inhaler</strong> (blue <strong>salbutamol</strong>) to relax bronchial smooth muscle rapidly during symptoms; daily low-dose <strong>inhaled corticosteroid preventer</strong> (brown/orange beclometasone or budesonide, or combined MART maintenance-and-reliever inhaler) to suppress underlying eosinophilic inflammation; a <strong>spacer device</strong> to improve lung deposition and prevent oral thrush; annual flu vaccination; trigger avoidance; and a written <strong>Personalised Asthma Action Plan</strong> reviewed by a GP practice asthma nurse.</li>
</ul>` +
    practice(
      '(a) State two objective clinical signs and two subjective symptoms of an acute asthma exacerbation. (b) Explain how salbutamol and inhaled corticosteroids play complementary roles in asthma management.',
      '<p>(a) <strong>Objective signs:</strong> audible expiratory wheeze on chest auscultation and a measured Peak Expiratory Flow Rate below 75% of the patient personal best (or tachypnoea / falling pulse oximetry SpO2). <strong>Subjective symptoms:</strong> a sensation of tight band-like chest constriction and perceived breathlessness or waking feeling short of breath at night. (b) Salbutamol is a short-acting beta-2 adrenergic agonist (reliever) that binds receptors on bronchial smooth muscle to trigger rapid bronchodilation within minutes during acute narrowing, but it does not treat airway swelling. Inhaled corticosteroids (preventers) are taken daily even when feeling well to suppress chronic mucosal inflammation, oedema and mucus hypersecretion, reducing airway hyper-responsiveness and preventing future attacks.</p>'
    )
  }
];