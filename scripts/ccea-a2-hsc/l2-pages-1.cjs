/*
 * CCEA A2 Health & Social Care - Unit A2 2: Body Systems and Physiological Disorders
 * Pages 1 to 11 of 22. Circulatory & Respiratory anatomy/physiology and clinical monitoring
 * (pulse, blood pressure, breathing rate, peak expiratory flow rate).
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 2: scope, specification rules and portfolio structure',
    content: String.raw`
<p>Every sixty seconds at rest, your heart pumps roughly five litres of blood around ninety-six thousand kilometres of vessels while your lungs draw in and expel six to eight litres of air. Step briskly onto an exercise bench for three minutes and both systems coordinate instantly, trebling cardiac output and quadrupling ventilation so skeletal muscle mitochondria never starve of oxygen. Understanding how those two systems work together, how clinicians monitor them, and what happens to a person's whole life when disease narrows an artery or bronchiole is the focus of CCEA Unit A2 2.</p>
<h4>Crucial CCEA specification check: keep AS 7 and A2 2 separate!</h4>
<p>Pause and note a vital boundary in the CCEA GCE Health and Social Care specification. In <strong>AS 7</strong>, students study cells, nervous, endocrine (including diabetes), digestive and urinary systems. By contrast, <strong>CCEA Unit A2 2 (Body Systems and Physiological Disorders)</strong> focuses exclusively on <strong>two body systems</strong>: the <strong>circulatory system</strong> and the <strong>respiratory system</strong>.</p>
<p>Unit A2 2 is an <strong>internally assessed portfolio</strong> (optional for Single Award; compulsory for Double Award) structured around four core components:</p>
<ol>
<li><strong>Structure, function and control</strong> of the circulatory and respiratory systems.</li>
<li><strong>Monitoring physiological status:</strong> safely measuring and interpreting <strong>pulse rate</strong>, <strong>blood pressure</strong>, <strong>breathing rate</strong> and <strong>peak expiratory flow rate (PEFR)</strong> before, immediately after and during recovery from physical exercise across contrasting individuals.</li>
<li><strong>Detailed investigation of one physiological disorder</strong> of either the circulatory system (such as coronary heart disease or hypertension) or the respiratory system (such as asthma or COPD): causes, signs and symptoms, diagnostic tests and treatments.</li>
<li><strong>Holistic effects of the disorder on individuals:</strong> physical, intellectual, emotional, social, lifestyle, employment and financial impacts, alongside multidisciplinary care strategies.</li>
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
    title: 'Circulatory system 1: heart chambers, septum and one-way AV and semilunar valves',
    content: String.raw`
<p>Sit your clenched fist slightly to the left of your sternum inside the thoracic cage: that is the size and position of your heart, a four-chambered pump of tireless <strong>cardiac muscle (myocardium)</strong> enclosed within a protective double-walled sac called the <strong>pericardium</strong> (secreting pericardial fluid to prevent friction as the heart beats). Meanwhile, the <strong>left and right coronary arteries</strong> branch directly off the base of the aorta to supply oxygen and glucose to the hard-working myocardium itself.</p>
<p>Trace the exact positions of all four chambers, the central septum and all four one-way valves in the schematic diagram below.</p>` +
    figure(
      'hsc-a22-heart-anatomy-conduction.png',
      'Clean 2D schematic diagram showing blood flow downward through the Right Atrium, Tricuspid Valve (Right AV Valve), Right Ventricle and Pulmonary Semilunar Valve to the Pulmonary Artery on the left, separated by the Interventricular Septum from Pulmonary Vein, Left Atrium, Bicuspid Valve (Left AV Valve), thick-walled Left Ventricle and Aortic Semilunar Valve to the Aorta on the right.',
      'Figure 2.1: Chambers, interventricular septum and exact positions of the atrioventricular (AV) and semilunar valves.'
    ) + String.raw`
<h4>Why ventricular wall thickness and valve structure matter clinically</h4>
<ul>
<li><strong>Interventricular septum:</strong> completely separates deoxygenated blood on the right from oxygenated blood on the left so high-oxygen arterial blood is never diluted.</li>
<li><strong>Left versus right ventricular wall:</strong> the <strong>left ventricle myocardium is roughly three times thicker</strong> than the right ventricle because the right ventricle pumps blood only a short distance to delicate lung capillaries (low-pressure pulmonary circuit, ~25 mmHg), whereas the left ventricle generates ~120 mmHg systolic pressure to propel blood from head to toe!</li>
<li><strong>Atrioventricular (AV) valves ("lub" sound when closing):</strong> the <strong>tricuspid valve (right AV valve)</strong> sits strictly between the right atrium and right ventricle, and the <strong>bicuspid / mitral valve (left AV valve)</strong> sits strictly between the left atrium and left ventricle. Tough tendinous cords (<em>chordae tendineae</em>) anchored to muscular <strong>papillary muscles</strong> stop the AV flaps turning inside out (prolapsing) when the ventricles contract forcefully.</li>
<li><strong>Semilunar valves ("dub" sound when closing):</strong> the <strong>pulmonary semilunar valve</strong> guards the exit of the right ventricle into the pulmonary artery, and the <strong>aortic semilunar valve</strong> guards the exit of the left ventricle into the aorta, snapping shut as ventricles relax in diastole.</li>
</ul>` +
    checkpoint(
      'Where are the two atrioventricular (AV) valves located in the human heart, and what prevents them turning inside out during ventricular systole?',
      [
        { label: 'At the entrances to the vena cava and pulmonary vein, held open by cartilage rings', correct: false, feedback: 'Not quite. Cartilage rings hold the trachea and bronchi open; venae cavae and pulmonary veins have no AV valves.' },
        { label: 'Tricuspid valve between right atrium and right ventricle, and bicuspid (mitral) valve between left atrium and left ventricle, anchored by chordae tendineae and papillary muscles', correct: true, feedback: 'Exactly right! The tricuspid (right AV) and bicuspid/mitral (left AV) valves separate the atria from the ventricles, and chordae tendineae attached to papillary muscles prevent valve inversion under high systolic pressure.' },
        { label: 'Inside the interventricular septum allowing left-to-right mixing', correct: false, feedback: 'Not quite. An intact adult septum has zero openings so oxygenated and deoxygenated blood never mix.' },
        { label: 'At the exits into the aorta and pulmonary artery', correct: false, feedback: 'Not quite. The exits into the pulmonary artery and aorta are guarded by the pulmonary and aortic semilunar valves, not AV valves.' }
      ]
    )
  },

  {
    order: 3,
    title: 'Circulatory system 2: myogenic conduction, cardiac cycle, ECG and autonomic control',
    content: String.raw`
<p>Unlike skeletal muscle in your arm, cardiac muscle is <strong>myogenic</strong>: isolated cardiac cells contract rhythmically on their own without needing an external nerve impulse to start every beat! To coordinate all four chambers in exact sequence, an intrinsic electrical conduction system sets timing while the brainstem adjusts speed to match activity. Study the pathway and normal ECG trace below.</p>` +
    figure(
      'hsc-a22-cardiac-conduction-ecg.png',
      'Clean 2D schematic diagram showing the 5-step electrical conduction sequence (SA Node -> Atrial Systole -> AV Node 0.1s delay -> Bundle of His -> Purkinje Fibres) above a labelled normal ECG waveform (P wave, QRS complex, T wave).',
      'Figure 2.2: Myogenic cardiac conduction pathway paired with the corresponding waves of a clinical electrocardiogram (ECG).'
    ) + String.raw`
<h4>Tracing one complete cardiac cycle (~0.8 seconds at 75 bpm)</h4>
<ol>
<li><strong>Atrial systole (P wave on ECG, ~0.1 s):</strong> the <strong>sinoatrial node (SAN)</strong> — the natural pacemaker in the upper wall of the right atrium — fires a wave of electrical excitation across both atria, contracting them simultaneously to top up the ventricles through open AV valves.</li>
<li><strong>The 0.1-second AVN pause:</strong> non-conducting fibrous tissue blocks the impulse from crossing straight into the ventricles, routing it through the <strong>atrioventricular node (AVN)</strong> with a vital $0.1\text{ s}$ delay so both atria finish emptying completely before the ventricles squeeze!</li>
<li><strong>Ventricular systole (QRS complex on ECG, ~0.3 s):</strong> excitation speeds down the <strong>bundle of His</strong> inside the septum to the heart apex and sweeps upward along <strong>Purkinje fibres</strong> through both ventricular walls. Contracting from the bottom upward forces AV valves shut ("lub") and opens the semilunar valves to eject blood into the pulmonary artery and aorta.</li>
<li><strong>Cardiac diastole (T wave marks ventricular repolarisation, ~0.4 s):</strong> ventricles relax, arterial pressure snaps semilunar valves shut ("dub"), and all four chambers refill passively.</li>
</ol>
<h4>Autonomic nervous control from the medulla oblongata</h4>
<p>The <strong>cardiovascular control centre</strong> in the medulla modulates SAN firing via two antagonistic autonomic nerves: the <strong>sympathetic accelerator nerve</strong> releases <em>noradrenaline</em> (backed by adrenal <em>adrenaline</em>) to speed heart rate and boost stroke volume, while the <strong>parasympathetic vagus nerve</strong> releases <em>acetylcholine</em> to slow the SAN back to resting calm.</p>` +
    practice(
      '(a) Explain the functional significance of the 0.1-second delay at the atrioventricular node (AVN) and why Purkinje fibres stimulate the ventricles from the apex upward. (b) State what electrical event each wave (P, QRS, T) represents on a normal ECG.',
      '<p>(a) The 0.1-second AVN pause allows atrial systole to finish emptying blood into the ventricles before ventricular contraction snaps the AV valves shut, maximising stroke volume. Conducting down the septum to the apex first so Purkinje fibres contract the ventricles from bottom upward squeezes blood cleanly toward the pulmonary artery and aorta exits at the top of the ventricles (like squeezing a toothpaste tube from the bottom). (b) <strong>P wave:</strong> atrial depolarisation (leading to atrial systole); <strong>QRS complex:</strong> ventricular depolarisation (triggering powerful ventricular systole); <strong>T wave:</strong> ventricular repolarisation (electrical recovery entering diastole).</p>'
    )
  },

  {
    order: 4,
    title: 'Circulatory system 3: double circulation and blood vessel wall architecture',
    content: String.raw`
<p>Humans possess a <strong>closed double circulatory system</strong>: blood passes through the heart <em>twice</em> for every complete circuit of the body, separating the low-pressure <strong>pulmonary circuit</strong> (right ventricle $\rightarrow$ lungs $\rightarrow$ left atrium, protecting delicate alveolar capillaries from bursting) from the high-pressure <strong>systemic circuit</strong> (left ventricle $\rightarrow$ aorta $\rightarrow$ body organs $\rightarrow$ venae cavae $\rightarrow$ right atrium). Compare both circuits and the three vessel types below.</p>` +
    figure(
      'hsc-a22-cardiorespiratory-exchange.png',
      'Clean 2D textbook diagram showing pulmonary and systemic double circulation on the left and labelled cross-sections of an artery, vein and one-cell-thick capillary on the right.',
      'Figure 2.3: Human double circulation alongside structural wall adaptations of arteries, veins and capillaries.'
    ) + String.raw`
<h4>Structure-to-function comparison of blood vessels</h4>
<ul>
<li><strong>Arteries and arterioles:</strong> carry blood <em>away</em> from the heart (all oxygenated except the pulmonary artery) at high pulsatile pressure. Thick outer collagen coat resists rupture; thick middle layer rich in <strong>elastic fibres</strong> stretches during systole and recoils during diastole to maintain continuous flow, while <strong>smooth muscle</strong> in arterioles <em>vasoconstricts</em> or <em>vasodilates</em> to shunt blood towards active skeletal muscles during exercise. Narrow lumen; no internal valves (beyond aortic/pulmonary exits).</li>
<li><strong>Capillaries:</strong> microscopic exchange beds (~$7\text{ }\mu\text{m}$ wide, forcing red cells through single-file!). Wall consists solely of a <strong>single layer of flattened squamous endothelial cells</strong> with narrow pores: minimal diffusion distance and vast total cross-sectional area slow blood velocity so $\text{O}_2$, glucose and amino acids diffuse rapidly out while $\text{CO}_2$ and urea enter.</li>
<li><strong>Veins and venules:</strong> return blood <em>towards</em> the heart (all deoxygenated except the pulmonary veins) at low pressure ($<15\text{ mmHg}$). Thinner muscular/elastic wall, <strong>wide lumen</strong> minimising friction, and internal pocket <strong>semilunar valves</strong> assisted by contracting leg muscles (the skeletal muscle pump) and negative thoracic breathing pressure.</li>
</ul>` +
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
    order: 5,
    title: 'Circulatory system 4: blood components, oxyhaemoglobin and tissue fluid exchange',
    content: String.raw`
<p>Centrifuge a sample of anti-coagulated venous blood and it separates cleanly into <strong>~55% straw-coloured liquid plasma</strong> and <strong>~45% formed cellular elements</strong>. Every component plays a distinct physiological role you should be able to link to clinical care:</p>
<h4>1. Plasma and the three cellular elements</h4>
<ul>
<li><strong>Plasma (90% water):</strong> transports dissolved glucose, amino acids, fatty acids/lipoproteins, mineral ions ($\text{Na}^+, \text{K}^+, \text{Ca}^{2+}$), hormones, antibodies, albumin plasma proteins (maintaining osmotic potential!), urea and ~85% of blood carbon dioxide as <strong>hydrogencarbonate ions ($\text{HCO}_3^-$)</strong>, while distributing metabolic heat to the skin.</li>
<li><strong>Erythrocytes (red blood cells):</strong> millions per $\text{mm}^3$; adapted via a <strong>biconcave disc shape</strong> (increasing surface-area-to-volume ratio for $\text{O}_2$ diffusion), flexible membrane to squeeze through capillaries, and <strong>absence of a nucleus or mitochondria</strong> at maturity so nearly the entire cytoplasm holds ~280 million molecules of iron-containing <strong>haemoglobin</strong>. Each haemoglobin binds up to four $\text{O}_2$ molecules reversibly ($\text{Hb} + 4\text{O}_2 \rightleftharpoons \text{HbO}_8$, <strong>oxyhaemoglobin</strong>), loading at high alveolar $P_{\text{O}_2}$ and unloading readily at respiring muscles where $P_{\text{O}_2}$ is low and $\text{CO}_2/\text{H}^+$ is high (the <strong>Bohr shift</strong>).</li>
<li><strong>Leucocytes (white blood cells, nucleated):</strong> immune defence via <strong>phagocytes</strong> (neutrophils and macrophages engulfing and digesting pathogens non-specifically) and <strong>lymphocytes</strong> (B-lymphocytes secreting specific antibodies; T-lymphocytes destroying virus-infected cells).</li>
<li><strong>Thrombocytes (platelets):</strong> tiny megakaryocyte cell fragments; when a vessel wall tears, exposed collagen triggers platelets to plug the gap and release thromboplastin, catalysing (with $\text{Ca}^{2+}$ and Vitamin K) <strong>prothrombin $\rightarrow$ thrombin</strong>, which converts soluble plasma <strong>fibrinogen into insoluble fibrin fibres</strong> trapping red cells in a protective clot (haemostasis, or dangerous thrombosis inside a ruptured coronary plaque!).</li>
</ul>
<h4>2. Tissue fluid formation and lymphatic drainage</h4>
<p>At the <strong>arteriole end</strong> of a capillary bed, high hydrostatic blood pressure forces water, $\text{O}_2$, glucose and amino acids out through endothelial pores (<strong>ultrafiltration</strong>) to bathe cells as <strong>tissue fluid</strong> (leaving large red cells and plasma proteins inside). At the <strong>venule end</strong>, hydrostatic pressure has fallen below the inward osmotic pull of retained plasma proteins, drawing ~85 to 90% of water plus $\text{CO}_2$/urea back in; the remaining ~10% drains via blind-ending <strong>lymphatic vessels</strong> back to the subclavian veins.</p>` +
    practice(
      String.raw`Explain three structural adaptations of a mature human erythrocyte for efficient oxygen transport, and explain why respiring leg muscles receive more oxygen per litre of blood during exercise (the Bohr shift).`,
      String.raw`<p><strong>Three erythrocyte adaptations:</strong> (1) Biconcave disc shape increases surface-area-to-volume ratio and shortens intracellular diffusion distance for oxygen; (2) loss of nucleus, endoplasmic reticulum and mitochondria creates maximal space for ~280 million haemoglobin molecules and ensures the red cell consumes zero oxygen aerobically itself; (3) elastic cytoskeleton lets the cell deform through narrow capillaries cleanly. <strong>Bohr shift in exercise:</strong> Active muscles produce extra $\text{CO}_2$ and lactic acid, lowering local blood pH; $\text{H}^+$ ions bind haemoglobin and slightly alter its tertiary shape, lowering its affinity for oxygen so oxyhaemoglobin dissociates more readily right where mitochondria need $\text{O}_2$ most.</p>`
    )
  },

  {
    order: 6,
    title: 'Respiratory system 1: upper and lower airways and the mucociliary escalator',
    content: String.raw`
<p>Turning to the second body system of CCEA Unit A2 2, remember the cellular purpose of respiration: delivering atmospheric oxygen for mitochondrial <strong>aerobic cellular respiration</strong> ($\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \rightarrow 6\text{CO}_2 + 6\text{H}_2\text{O} + \text{ATP}$) and expelling carbon dioxide so carbonic acid never poisons blood pH.</p>
<h4>Tracing inspired air from nostrils to terminal bronchioles</h4>
<ol>
<li><strong>Nasal cavity (preferred over mouth breathing):</strong> coarse hairs (vibrissae) filter large dust particles; convoluted turbinate bones lined with rich superficial capillaries <strong>warm</strong> cold winter air to ~$37^\circ\text{C}$; and moist mucous membranes <strong>humidify</strong> inspired air so delicate alveoli never dry out.</li>
<li><strong>Pharynx, Epiglottis and Larynx:</strong> shared muscular throat passage where a leaf-shaped flap of elastic cartilage — the <strong>epiglottis</strong> — folds reflexively over the glottis (entrance to the <strong>larynx</strong> / voice box) every time you swallow food or drink, preventing dangerous aspiration pneumonia (a major post-stroke dysphagia hazard!).</li>
<li><strong>Trachea and Left/Right Primary Bronchi:</strong> reinforced by <strong>incomplete C-shaped rings of hyaline cartilage</strong>. Why C-shaped rather than solid O-rings? They keep the windpipe open against negative suction pressure during deep inspiration while allowing the soft posterior wall bordering the oesophagus behind to bulge forward slightly when a bolus of food is swallowed!</li>
<li><strong>Bronchioles:</strong> subdivide repeatedly into narrower airways whose walls <strong>lack cartilage</strong> and consist mainly of circular <strong>bronchial smooth muscle</strong> and elastic fibres — allowing autonomic bronchodilation in exercise, but making bronchioles the exact site of pathological narrowing (bronchospasm) in <strong>asthma</strong>!</li>
</ol>
<h4>Airway defence: the mucociliary escalator</h4>
<p>Lining the trachea and bronchi, <strong>goblet cells</strong> and submucosal glands secrete sticky mucus that traps inhaled dust, pollen and bacteria, while millions of microscopic hair-like <strong>cilia</strong> on <strong>ciliated pseudostratified epithelial cells</strong> beat rhythmically upward towards the pharynx to be swallowed harmlessly into stomach acid. (Notice how tobacco tar paralyses and destroys cilia in chronic bronchitis, causing a persistent "smoker's cough"!)</p>` +
    checkpoint(
      'Why are the trachea and primary bronchi supported by C-shaped rings of cartilage whereas fine bronchioles contain smooth muscle without cartilage?',
      [
        { label: 'Cartilage conducts electrical impulses from the sinoatrial node', correct: false, feedback: 'Not quite. Cartilage is supportive connective tissue in the airways rather than cardiac electrical tissue.' },
        { label: 'C-shaped cartilage prevents tracheal collapse during low-pressure inspiration while allowing the oesophagus behind to expand during swallowing; smooth muscle in bronchioles regulates airway diameter (and constricts in asthma)', correct: true, feedback: 'Exactly right! Rigid cartilage keeps large conducting tubes patent, while muscular bronchioles adjust airflow distribution (and undergo reversible bronchospasm during an asthma attack).' },
        { label: 'Bronchioles perform 100% of gas diffusion across cartilage pores', correct: false, feedback: 'Not quite. Gas exchange occurs across thin-walled alveoli, not muscular bronchioles.' },
        { label: 'Tracheal cartilage secretes haemoglobin into inspired air', correct: false, feedback: 'Not quite. Haemoglobin stays inside red blood cells.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Respiratory system 2: mechanics of quiet and forced ventilation',
    content: String.raw`
<p>Lungs contain zero skeletal muscle of their own — they cannot inflate themselves! Instead, air moves in and out of the lungs strictly down pressure gradients governed by <strong>Boyle's law</strong> ($P \propto 1/V$ at constant temperature: increasing container volume lowers gas pressure; decreasing volume raises gas pressure). Master the antagonistic muscular sequence for both rest and heavy exercise:</p>
<h4>1. Quiet Inspiration (an active, ATP-requiring process)</h4>
<ul>
<li><strong>External intercostal muscles contract</strong>, pulling the ribcage <strong>upward and outward</strong>, while the dome-shaped sheet of skeletal muscle — the <strong>diaphragm — contracts and flattens downward</strong>.</li>
<li>Surrounding each lung, the double <strong>pleural membranes</strong> (visceral pleura on the lung, parietal pleura on the chest wall, separated by a thin film of lubricating <strong>pleural fluid</strong> creating negative intrapleural suction) pull the elastic lungs outward with the chest wall, <strong>increasing thoracic and lung volume</strong>.</li>
<li>Intrapulmonary (alveolar) pressure drops ~$1\text{ to }2\text{ mmHg}$ <strong>below atmospheric pressure</strong> ($760\text{ mmHg}$), drawing ~$500\text{ mL}$ of air (resting <strong>tidal volume</strong>) inward down the pressure gradient.</li>
</ul>
<h4>2. Quiet Expiration at Rest (passive) versus Forced Expiration in Exercise (active)</h4>
<p>At rest, the external intercostals and diaphragm simply <strong>relax</strong>; natural <strong>elastic recoil</strong> of elastin fibres around the alveoli plus gravity pull the ribs downward/inward and dome the diaphragm back up, shrinking thoracic volume, raising alveolar pressure above atmospheric pressure and expelling air passively. During <strong>vigorous exercise, coughing or an acute asthma attack</strong>, expiration becomes <strong>active</strong>: the <strong>internal intercostal muscles</strong> contract to pull the ribcage sharply down and in while <strong>abdominal wall muscles</strong> contract to push abdominal organs up against the diaphragm, alongside accessory neck muscles (sternocleidomastoid and scalenes) heaving the upper chest during forced inspiration!</p>` +
    practice(
      'Explain step by step how punctured pleural membranes (a pneumothorax after a rib fracture) impair lung inflation on the injured side.',
      '<p>Normally, the sealed pleural cavity between the parietal pleura (chest wall) and visceral pleura (lung surface) maintains sub-atmospheric negative pressure and pleural fluid cohesion so when the ribcage expands and the diaphragm flattens, the elastic lung is pulled open with them. If a fractured rib punctures the pleura and lets air rush into the pleural space, that negative suction seal is lost; natural elastic fibres inside the lung recoil inward unopposed, causing the lung on that side to collapse (atelectasis) and severely impairing ventilation until a chest drain restores negative intrapleural pressure.</p>'
    )
  },

  {
    order: 8,
    title: 'Respiratory system 3: alveolar adaptations and partial-pressure gas exchange',
    content: String.raw`
<p>Terminal bronchioles open into grape-like clusters of ~300 million microscopic air sacs called <strong>alveoli</strong> surrounded by a dense basket of pulmonary capillaries (<strong>external respiration</strong>). Study the peer-reviewed anatomical diagram below showing exact oxygen and carbon dioxide partial pressures ($P_{\text{O}_2}$ and $P_{\text{CO}_2}$).</p>` +
    figure(
      'hsc-a22-ventilation-alveoli.png',
      'OpenStax anatomical diagram of external respiration at the alveolus showing deoxygenated pulmonary artery blood (PO2 = 40 mmHg, PCO2 = 45 mmHg) diffusing against alveolar air (PO2 = 104 mmHg, PCO2 = 40 mmHg) to leave as oxygenated pulmonary vein blood (PO2 = 100 mmHg, PCO2 = 40 mmHg).',
      'Figure 2.4: External respiration across the respiratory membrane driven by partial-pressure gradients (OpenStax Anatomy and Physiology 2e, CC BY 4.0).'
    ) + String.raw`
<h4>Five textbook adaptations maximising Fick's law of diffusion</h4>
<ol>
<li><strong>Vast surface area (~$70\text{ m}^2$, roughly half a tennis court):</strong> 300 million alveoli allow huge volumes of $\text{O}_2$ and $\text{CO}_2$ to diffuse simultaneously (destroyed when alveolar walls coalesce in <strong>emphysema</strong>!).</li>
<li><strong>Ultra-thin respiratory membrane (~$0.5\text{ }\mu\text{m}$):</strong> just one flattened <strong>Type I squamous alveolar epithelial cell</strong>, a fused basement membrane and one <strong>squamous capillary endothelial cell</strong>.</li>
<li><strong>Pulmonary surfactant (secreted by Type II alveolar cells):</strong> a phospholipid-protein film lining moist alveolar walls that lowers water surface tension so alveoli do not stick shut on expiration (premature infants lacking surfactant develop Neonatal Respiratory Distress Syndrome!).</li>
<li><strong>Steep partial-pressure gradients maintained continuously:</strong> rhythmic ventilation keeps alveolar $P_{\text{O}_2}$ high ($104\text{ mmHg}$) and $P_{\text{CO}_2}$ low ($40\text{ mmHg}$), while continuous pulmonary blood flow brings venous blood low in $\text{O}_2$ ($40\text{ mmHg}$) and higher in $\text{CO}_2$ ($45\text{ mmHg}$).</li>
<li><strong>Dense narrow capillary network:</strong> slows red cells and presses them close against the capillary wall, cutting plasma diffusion distance.</li>
</ol>` +
    checkpoint(
      'What is the specific physiological role of pulmonary surfactant secreted onto the moist inner lining of alveoli?',
      [
        { label: 'It binds four oxygen molecules inside red blood cells instead of haemoglobin', correct: false, feedback: 'Not quite. Haemoglobin inside erythrocytes binds oxygen; surfactant coats the moist inner surface of alveoli.' },
        { label: 'It reduces the surface tension of the watery alveolar film so alveoli do not collapse and stick shut during expiration, reducing the work of breathing', correct: true, feedback: 'Exactly right! Without surfactant, water-molecule cohesion creates high surface tension that collapses small alveoli at the end of exhalation.' },
        { label: 'It beats rhythmically upward to sweep mucus into the throat', correct: false, feedback: 'Not quite. That is the role of cilia in the trachea and bronchi; alveoli have no cilia.' },
        { label: 'It thickens the alveolar wall to 5 millimetres to block carbon dioxide', correct: false, feedback: 'Not quite. The alveolar-capillary barrier stays ultra-thin (~0.5 micrometres) for rapid gas diffusion.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Monitoring physiological status 1: radial pulse rate and pulse oximetry',
    content: String.raw`
<p>In Section 2 of your Unit A2 2 portfolio, you perform and interpret practical clinical measurements of four physiological indicators before and after exercise. Let us master <strong>radial pulse rate</strong> (plus oxygen saturation) first with clinical accuracy.</p>
<h4>Clinical radial pulse protocol</h4>
<ol>
<li><strong>Standardised pre-rest:</strong> seat the participant quietly for at least <strong>5 minutes</strong> in a calm room (no caffeine, nicotine or rushing upstairs beforehand, preventing sympathetic distortion).</li>
<li><strong>Finger placement (never use your thumb!):</strong> support the volunteer's relaxed forearm palm-up and press the flat pads of your <strong>index and middle fingers</strong> gently over the <strong>radial artery</strong> in the groove on the lateral (thumb) side of the inner wrist. Using your own thumb risks feeling your own <em>princeps pollicis</em> digital artery and recording your pulse instead of theirs!</li>
<li><strong>Count for a full 60 seconds:</strong> use a stopwatch for a full minute (rather than $15\text{ s} \times 4$) so you capture both exact rate in beats per minute ($\text{bpm}$) and rhythm regularity and pulse strength.</li>
</ol>
<h4>Reference ranges and pulse oximetry ($\text{SpO}_2$)</h4>
<ul>
<li><strong>Normal resting adult heart rate:</strong> <strong>$60\text{ to }100\text{ bpm}$</strong>.</li>
<li><strong>Bradycardia ($<60\text{ bpm}$ at rest):</strong> normal and healthy in endurance athletes ($45\text{ to }58\text{ bpm}$) due to high left ventricular stroke volume, though pathological in hypothyroidism, hypothermia or heart block.</li>
<li><strong>Tachycardia ($>100\text{ bpm}$ at rest):</strong> normal in exercise or anxiety, or clinical sign of fever, dehydration, haemorrhage, anaemia or hyperthyroidism.</li>
<li><strong>Finger pulse oximeter:</strong> shines red and infrared light through a warm, unvarnished nailbed to display both pulse rate and peripheral arterial oxygen saturation (healthy $\text{SpO}_2 = \mathbf{95\text{ to }100\%}$; $<92\%$ signals clinically significant hypoxaemia).</li>
</ul>` +
    practice(
      String.raw`Explain (a) why counting radial pulse for 15 seconds and multiplying by 4 introduces larger percentage error than counting for a full 60 seconds, and (b) why dark gel nail varnish or freezing cold fingers can distort a finger pulse oximeter reading.`,
      String.raw`<p>(a) Miscounting by even 1 beat in a 15-second window multiplies into a $\pm 4\text{ bpm}$ error, and brief sinus arrhythmia or missed ectopic beats over 45 unmeasured seconds go completely undetected; counting a full 60 seconds captures true minute rate and rhythm accurately. (b) Pulse oximeters calculate $\text{SpO}_2$ by measuring differential light absorption between oxygenated and deoxygenated haemoglobin pulsing through nailbed arterioles; dark nail polish absorbs the red/infrared light beam, while cold-induced peripheral vasoconstriction shrinks pulsatile blood flow in the fingertip.</p>`
    )
  },

  {
    order: 10,
    title: 'Monitoring physiological status 2: blood pressure and avoiding cuff errors',
    content: String.raw`
<p><strong>Blood pressure (BP)</strong> is the lateral hydrostatic pressure exerted by circulating blood on systemic arterial walls, measured at the <strong>brachial artery</strong> in millimetres of mercury ($\text{mmHg}$) and written as $\text{systolic} / \text{diastolic}$:</p>
<ul>
<li><strong>Systolic pressure (top figure; ideal healthy adult $\approx 110\text{ to }120\text{ mmHg}$):</strong> peak arterial pressure generated during left ventricular systole.</li>
<li><strong>Diastolic pressure (bottom figure; ideal healthy adult $\approx 70\text{ to }80\text{ mmHg}$):</strong> lowest baseline pressure inside arteries during ventricular diastole as elastic arterial walls recoil.</li>
<li><strong>Clinical thresholds (NICE):</strong> persistent clinic BP $\ge \mathbf{140/90\text{ mmHg}}$ (confirmed via home/ambulatory average $\ge 135/85\text{ mmHg}$) diagnoses <strong>Stage 1 hypertension</strong> ($\ge 160/100$ = Stage 2; $\ge 180/120$ = hypertensive crisis); readings $< \mathbf{90/60\text{ mmHg}}$ with light-headedness indicate <strong>hypotension</strong> (e.g. postural/orthostatic drop when frail older adults stand up fast!).</li>
</ul>
<h4>Step-by-step standardised BP protocol (digital oscillometric or manual auscultation)</h4>
<ol>
<li>Rest seated quietly for 5 minutes: back supported, <strong>feet flat on the floor (uncrossed legs!)</strong>, empty bladder, zero talking, and bare upper arm (never over a rolled-up tight jumper sleeve!) resting on a table <strong>at exact heart level</strong>.</li>
<li>Select the <strong>correct cuff bladder size</strong> (covering $\ge 80\%$ of upper-arm circumference) and wrap snugly $2\text{ to }3\text{ cm}$ above the cubital fossa with the artery marker over the medial brachial artery.</li>
<li>Press start on a calibrated automated monitor (or in manual auscultation, palpate radial obliteration first, place stethoscope bell over brachial artery, inflate $20\text{ to }30\text{ mmHg}$ higher, deflate at $2\text{ to }3\text{ mmHg/s}$: <strong>Korotkoff Phase I</strong> first tapping = systolic; <strong>Phase V</strong> silence = diastolic). Record two readings 1 to 2 minutes apart to minimise <strong>white-coat anxiety</strong>!</li>
</ol>` +
    checkpoint(
      'During blood pressure measurement in your A2 2 practical, what error occurs if you wrap a small paediatric cuff tightly around a muscular adult upper arm, or let their arm hang well below heart level?',
      [
        { label: 'Both errors produce a falsely high blood pressure reading', correct: true, feedback: 'Exactly right! An undersized cuff requires higher inflation pressure to compress the brachial artery, and holding the arm below heart level adds hydrostatic gravity pressure, both producing falsely elevated readings.' },
        { label: 'Both errors drop systolic pressure to zero', correct: false, feedback: 'Not quite. Cuff undersizing and gravity below heart level artificially inflate, rather than zero out, measured arterial pressure.' },
        { label: 'Diastolic pressure becomes higher than systolic pressure', correct: false, feedback: 'Not quite. Systolic pressure always exceeds diastolic pressure; poor cuff sizing and arm position distort both values upward.' },
        { label: 'Arm position and cuff size only matter for peak flow meters', correct: false, feedback: 'Not quite. Peak flow meters measure expiratory airflow at the mouth, whereas cuff size and heart-level arm support are critical variables in blood pressure accuracy.' }
      ]
    )
  },

  {
    order: 11,
    title: 'Monitoring physiological status 3: breathing rate and Peak Expiratory Flow Rate',
    content: String.raw`
<p>Completing your clinical toolkit, master the exact procedures for <strong>breathing rate</strong> and <strong>Peak Expiratory Flow Rate (PEFR)</strong> so your portfolio method scores full marks for validity and infection control.</p>
<h4>1. Unobtrusive breathing rate (resting adult normal = $12\text{ to }20\text{ breaths/min}$)</h4>
<p>Unlike heart beat, breathing can be consciously overridden by the cerebral cortex! If you announce "Now I am counting your breaths", volunteers inadvertently slow or deepen their breathing. Instead, keep your fingers resting lightly on the volunteer's radial wrist immediately after finishing their 60-second pulse count while quietly watching their chest/abdomen rise and fall for a further <strong>60 seconds</strong> (1 inspiration + 1 expiration = 1 breath). Resting $>20\text{/min}$ = <strong>tachypnoea</strong>; $<12\text{/min}$ = <strong>bradypnoea</strong> (seen in opioid overdose); distressing breathlessness = <strong>dyspnoea</strong>.</p>
<h4>2. Peak Expiratory Flow Rate ($\text{PEFR}$, in $\text{L/min}$)</h4>
<p>PEFR measures the maximum flow velocity achieved during a single forceful blast out of fully inflated lungs, testing large-bronchus patency:</p>
<ol>
<li>Attach a <strong>brand-new disposable one-way mouthpiece</strong> to an EU-scale Wright peak flow meter and slide the red pointer to <strong>zero</strong>.</li>
<li>Have the participant <strong>stand upright</strong>, inhale maximally to total lung capacity, seal lips tightly around the tube (tongue down, fingers clear of the scale track!), and blow out <strong>as hard and fast as possible</strong> in one sharp 1-to-2-second huff.</li>
<li>Repeat <strong>three times</strong> (resting 30 seconds and resetting to zero each time) and record the <strong>HIGHEST of the three valid readings</strong> (never the mean!), comparing against predicted charts matched for <strong>age, biological sex and height</strong> (typical healthy adult $400\text{ to }650\text{ L/min}$).</li>
</ol>` +
    practice(
      '(a) Why do clinicians and A2 2 students record the HIGHEST of three peak flow blows rather than calculating the mean? (b) Why must PEFR be compared against age, sex and height reference charts?',
      '<p>(a) A poor lip seal, hesitation or tongue obstruction can make one blow artificially low, whereas it is physiologically impossible to blow higher than your true maximal bronchial calibre. Recording the highest of three technically sound blows therefore reflects true airway patency accurately. (b) Lung volume and bronchial diameter scale directly with body height, peak in young adulthood before declining gradually with age as lung elastic recoil diminishes, and average higher in biological males than females of equal height; without matching age, sex and height, 380 L/min could be 100% normal for a petite 72-year-old woman yet severely obstructed for a tall 24-year-old man.</p>'
    )
  }
];