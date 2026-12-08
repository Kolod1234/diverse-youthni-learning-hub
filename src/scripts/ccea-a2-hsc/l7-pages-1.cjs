/*
 * CCEA A2 Health & Social Care - Unit A2 7: Human Nutrition and Health
 * Pages 1 to 8 of 15. Double Award option (choose A2 6 or A2 7): 2-hour external exam.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 7: exam structure and the science of human nutrition',
    content: String.raw`
<p>Every cell membrane, hormone, antibody and heartbeat in the human body is built and fuelled from the food and fluid we consume. Yet nutrition in health, social care and early years settings is never purely biochemical: a nursing-home chef pureeing fortified meals for a resident with post-stroke dysphagia, a Health Visitor advising a new mother on 6-month iron-rich weaning, and a school kitchen protecting a pupil with peanut anaphylaxis all rely on clinical nutritional science.</p>
<h4>Qualification route and 2-hour external exam format</h4>
<p>In CCEA GCE Health and Social Care, <strong>Unit A2 7 (Human Nutrition and Health)</strong> is the second <strong>Double Award 2-hour external examination option</strong> (candidates take either A2 6 or A2 7 alongside compulsory A2 3 and portfolios A2 1, A2 2, A2 4 and A2 5). Across structured data/case questions and extended 15-mark and 18-mark QWC essays, CCEA tests six connected specification pillars:</p>
<ol>
<li><strong>Food, nutrients, fibre and water:</strong> sources, chemical classification, physiological functions and deficiency/excess effects.</li>
<li><strong>Dietary Reference Values (DRVs), Eatwell Guide and energy balance</strong> ($\text{BMR} \times \text{PAL}$).</li>
<li><strong>Nutritional needs across the human life cycle</strong> (pre-conception, pregnancy, lactation, infancy, weaning, childhood, adolescence, adulthood, older age).</li>
<li><strong>Diet-related disorders, allergies, intolerances and eating disorders</strong> (anorexia and bulimia nervosa).</li>
<li><strong>Socio-economic, cultural, religious, ethical and psychological influences on food choice</strong>.</li>
<li><strong>Safe food preparation, handling, storage, pathogens and Northern Ireland food legislation</strong>.</li>
</ol>` +
    checkpoint(
      'How do you earn full marks on CCEA Unit A2 7 questions asking about dietary advice for a named life stage or clinical condition?',
      [
        { label: 'Write "eat a healthy balanced diet with plenty of vitamins and minerals" in every paragraph', correct: false, feedback: 'Not quite. CCEA Chief Examiner reports repeatedly warn that vague phrases like "eat a balanced diet" or "vitamins" without naming exact nutrients, food sources and physiological functions score zero!' },
        { label: 'Always write the three-part causal chain: [Named nutrient] + [Rich food source] + [Exact physiological function or clinical reason for that person]', correct: true, feedback: 'Exactly right! For example, naming "haem iron from lean beef paired with vitamin C from orange juice to synthesise haemoglobin and prevent maternal anaemia" hits all three mark-scheme steps.' },
        { label: 'Focus only on Pavlov classical conditioning', correct: false, feedback: 'Not quite. Classical conditioning sits in Unit A2 6; Unit A2 7 assesses human nutrition, clinical disorders and food safety.' },
        { label: 'Quote only US Food Pyramid targets', correct: false, feedback: 'Not quite. CCEA Unit A2 7 uses UK SACN Dietary Reference Values and the UK Eatwell Guide.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Macronutrients: proteins, carbohydrates, NSP fibre and lipids',
    content: String.raw`
<p><strong>Macronutrients</strong> are nutrients required by the body in gram quantities daily to supply metabolic energy and structural tissue growth. Memorise their exact energy yields alongside their biochemical subtypes: <strong>carbohydrate supplies $16\text{ kJ/g}$ ($3.75\text{ to }4\text{ kcal/g}$)</strong>, <strong>protein supplies $17\text{ kJ/g}$ ($4\text{ kcal/g}$)</strong>, and <strong>fat (lipids) supplies $37\text{ kJ/g}$ ($9\text{ kcal/g}$, more than double!)</strong>.</p>
<h4>1. Proteins: amino acids, HBV vs LBV and complementation</h4>
<p>Proteins are polymers of 20 <strong>amino acids</strong> required for cellular growth and tissue repair (vital in infancy, childhood, pregnancy, surgery/pressure-ulcer healing), synthesising enzymes, peptide hormones (insulin, thyroxine), antibodies and haemoglobin, plus secondary energy if carbohydrate/fat is scarce. Eight amino acids in adults (ten in infants: adding histidine and arginine) are <strong>indispensable (essential)</strong> because the human liver cannot synthesise them:</p>
<ul>
<li><strong>High Biological Value (HBV) proteins:</strong> contain <em>all</em> essential amino acids in sufficient proportions; found in animal sources (meat, fish, eggs, milk, cheese) plus <strong>soya beans, tofu, quinoa and mycoprotein (Quorn)</strong>.</li>
<li><strong>Low Biological Value (LBV) proteins:</strong> lack one or more limiting essential amino acids (cereals/wheat lack lysine; pulses/beans lack methionine). Vegans achieve complete HBV nutrition through <strong>protein complementation</strong>: pairing two LBV plant foods in the same day/meal, such as <em>baked beans on wholemeal toast</em>, <em>lentil dhal with rice</em> or <em>hummus with pitta bread</em>!</li>
</ul>
<h4>2. Carbohydrates (sugars, starches) and Dietary Fibre (AOAC / NSP)</h4>
<ul>
<li><strong>Starches (complex polysaccharides</strong> in oats, wholegrain bread, potatoes, pasta, brown rice): digested steadily to glucose, recommended by SACN to supply <strong>~50% of daily food energy</strong> without sharp blood-glucose spikes.</li>
<li><strong>Sugars:</strong> distinguish <em>intrinsic sugars</em> locked inside whole fruit/vegetable cells and milk <em>lactose</em> from <strong>free sugars</strong> (added sucrose, honey, syrups and unsweetened fruit juices). SACN caps <strong>free sugars at no more than 5% of daily food energy</strong> (~$30\text{ g/day}$ or 7 sugar cubes for adults) to prevent dental caries and positive energy balance/obesity.</li>
<li><strong>Dietary fibre (non-starch polysaccharides &amp; resistant starch; SACN adult target = $30\text{ g/day}$):</strong> indigestible plant cell-wall cellulose/pectin. <em>Insoluble fibre</em> (wholewheat bran, skins) absorbs water to add faecal bulk and stimulate peristalsis, preventing constipation, haemorrhoids, <strong>diverticular disease</strong> and colorectal cancer; <em>soluble fibre</em> (oats beta-glucan, beans, apples) slows glucose absorption and binds bile salts to lower blood LDL cholesterol!</li>
</ul>
<h4>3. Lipids (fats and oils): saturated, unsaturated and essential fatty acids</h4>
<p>Fats provide concentrated energy, subcutaneous adipose insulation, visceral organ cushioning, cell-membrane phospholipids, steroid hormone synthesis and a vehicle for fat-soluble vitamins (A, D, E, K). Total fat should not exceed <strong>35% of food energy</strong>, with <strong>saturated fatty acids</strong> (butter, lard, fatty red/processed meat, palm/coconut oil, full-fat cheese; raise hepatic <strong>LDL cholesterol</strong> and atheroma risk) capped below <strong>11%</strong>, and industrial <strong>trans-fats</strong> below 2%. Swap towards <strong>monounsaturated fats</strong> (olive/rapeseed oil, avocados: protect HDL while lowering LDL) and <strong>polyunsaturated essential fatty acids</strong>: <strong>omega-6</strong> (sunflower/corn oil) and <strong>omega-3</strong> (oily fish like salmon, mackerel, sardines, plus walnuts/flaxseed: reduce platelet clotting, blood triglycerides and fatal cardiac arrhythmias).</p>` +
    practice(
      '(a) Explain how a strict vegan teenager can obtain all essential amino acids without eating meat, dairy or eggs, giving two concrete meal examples. (b) Distinguish free sugars from intrinsic fruit sugars and state the UK SACN daily target for free sugars and adult dietary fibre.',
      '<p>(a) First, the vegan teenager can eat plant sources of <strong>High Biological Value (HBV)</strong> protein such as soya milk/tofu, tempeh or quinoa, which naturally contain all essential amino acids. Second, they can practise <strong>protein complementation</strong> by combining two <strong>Low Biological Value (LBV)</strong> plant foods (a cereal grain low in lysine plus a pulse/legume low in methionine) so the amino acid profiles complement one another, such as <em>lentil soup with wholemeal bread</em> or <em>chickpea curry with brown rice</em>. (b) Intrinsic sugars are naturally enclosed within intact cellular walls of whole fruit and vegetables (slowing digestion alongside fibre), whereas free sugars are sugars added by manufacturers/cooks plus sugars released into honey, syrups and fruit juices/smoothies. SACN recommends free sugars provide <strong>no more than 5% of total dietary energy</strong> (~30 g/day for adults) and adult dietary fibre reaches <strong>30 g/day</strong>.</p>'
    )
  },

  {
    order: 3,
    title: 'Micronutrients and hydration: fat-soluble vitamins, water-soluble vitamins and minerals',
    content: String.raw`
<p><strong>Micronutrients</strong> (vitamins and minerals) yield <strong>zero kilojoules of energy</strong> themselves, yet without milligram or microgram amounts daily, enzyme pathways, bone mineralisation, red blood cell formation and nerve transmission fail. Keep fat-soluble and water-soluble vitamins clearly separated!</p>
<h4>1. Fat-soluble vitamins (A, D, E, K: stored in liver/adipose; excess can be toxic!)</h4>
<ul>
<li><strong>Vitamin A (retinol</strong> in liver, egg yolk, oily fish, fortified spreads; <strong>beta-carotene</strong> pro-vitamin in carrots, sweet potato, spinach, mango): forms visual purple (rhodopsin) in retinal rods for dim-light vision, maintains healthy mucous membranes (innate barrier against infection) and acts as an antioxidant (beta-carotene). <em>Deficiency:</em> night blindness, xerophthalmia; <em>Excess retinol in pregnancy:</em> <strong>teratogenic fetal birth defects</strong> (pregnant women must avoid liver and cod-liver oil!).</li>
<li><strong>Vitamin D (cholecalciferol):</strong> synthesised in skin under summer <strong>UVB sunlight</strong> plus oily fish, egg yolk, fortified cereals/spreads. Essential for active intestinal absorption of <strong>calcium and phosphorus</strong> to mineralise bone and teeth. <em>Deficiency:</em> <strong>rickets</strong> (bowed soft leg bones in children) and <strong>osteomalacia</strong> (soft painful bones in adults) / contributes to <strong>osteoporosis</strong>. Because Northern Ireland sits at high latitude ($54\text{ to }55^\circ\text{N}$) with weak October-to-March UVB, PHA advises a <strong>$10\text{ }\mu\text{g/day}$ Vitamin D supplement</strong> in autumn/winter (and year-round for housebound care-home residents, veiled skin or dark skin tones!).</li>
<li><strong>Vitamin E</strong> (vegetable oils, nuts, seeds: cell-membrane antioxidant) &amp; <strong>Vitamin K</strong> (green leafy veg, gut bacteria: hepatic synthesis of prothrombin clotting factors; newborn babies receive a routine <strong>Vitamin K injection</strong> at birth to prevent haemorrhagic disease!).</li>
</ul>
<h4>2. Water-soluble vitamins (B-complex &amp; C: not stored in bulk; leach into boiling water!)</h4>
<ul>
<li><strong>Thiamin ($B_1$), Riboflavin ($B_2$) &amp; Niacin ($B_3$)</strong> (wholegrains, fortified cereals, meat, milk): coenzymes releasing ATP energy from carbohydrate/fat/protein (severe $B_1$ deficiency in chronic alcoholism causes Wernicke-Korsakoff / beriberi; $B_3$ causes pellagra).</li>
<li><strong>Folate / Folic Acid ($B_9$)</strong> (dark green leafy veg, broccoli, pulses, fortified cereal): DNA synthesis, rapid cell division and megaloblastic RBC maturation. Taking a <strong>$400\text{ }\mu\text{g/day}$ folic acid supplement</strong> pre-conception until Week 12 of pregnancy prevents fetal <strong>neural tube defects (spina bifida and anencephaly)</strong>.</li>
<li><strong>Vitamin $B_{12}$ (cobalamin):</strong> found naturally <em>only</em> in animal foods (meat, fish, eggs, dairy) plus fortified yeast extract/plant milks. Needed for myelin nerve sheaths and RBC synthesis; vegans without fortified foods/supplements or older adults lacking gastric intrinsic factor develop <strong>pernicious anaemia</strong> and irreversible neuropathy.</li>
<li><strong>Vitamin C (ascorbic acid</strong> in citrus, kiwi, peppers, strawberries, broccoli, new potatoes): synthesises <strong>collagen</strong> (connective tissue, gums, wound healing), acts as an antioxidant, and chemically reduces <strong>non-haem $\text{Fe}^{3+}$ to $\text{Fe}^{2+}$</strong> in the gut to boost plant-iron absorption! Severe deficiency causes <strong>scurvy</strong> (bleeding gums, poor wound healing). Destroyed by heat, peeling/chopping oxidation and prolonged hot-holding on hospital trolleys!</li>
</ul>
<h4>3. Key minerals and Water</h4>
<ul>
<li><strong>Calcium &amp; Phosphorus</strong> (dairy, fortified soya, canned salmon with bones, kale, tofu): bone/tooth hydroxyapatite strength, blood clotting, muscle contraction and nerve impulses.</li>
<li><strong>Iron</strong> (<em>haem iron</em> $\text{Fe}^{2+}$ easily absorbed from red meat, offal, oily fish vs <em>non-haem iron</em> $\text{Fe}^{3+}$ poorly absorbed from spinach, lentils, dried apricots, fortified cereal, inhibited by tea tannins and bran phytates): core of <strong>haemoglobin</strong> and muscle myoglobin; deficiency causes microcytic <strong>iron-deficiency anaemia</strong> (fatigue, pallor, breathlessness, impaired school cognition).</li>
<li><strong>Sodium (Salt: adult max $6\text{ g/day}$, i.e. $2.4\text{ g}$ sodium):</strong> regulates extracellular fluid balance and nerve impulses, but excess processed-food salt raises blood volume and <strong>hypertension / stroke</strong> risk, and damages immature infant kidneys! Also note <strong>Fluoride</strong> (tooth enamel remineralisation), <strong>Iodine</strong> (thyroxine) and <strong>Zinc</strong> (immunity/wound healing).</li>
<li><strong>Water (6 to 8 glasses / $1.5\text{ to }2\text{ L/day}$):</strong> universal plasma solvent, thermoregulation via sweat evaporation, joint/mucus lubrication and waste excretion; mild dehydration in frail older adults rapidly causes confusion/delirium, constipation, urinary tract infections and falls!</li>
</ul>` +
    checkpoint(
      'Why does drinking a mug of strong black tea immediately with a vegetarian lentil meal reduce iron status, whereas drinking a glass of fresh orange juice alongside it improves iron status?',
      [
        { label: 'Because orange juice contains rich animal haem iron', correct: false, feedback: 'Not quite. Orange juice contains almost no iron itself; its high Vitamin C (ascorbic acid) converts plant non-haem Fe3+ into soluble Fe2+ for gut absorption.' },
        { label: 'Because polyphenol tannins in tea bind non-haem iron in the gut to inhibit absorption, whereas Vitamin C in orange juice reduces Fe3+ to soluble Fe2+ to enhance absorption', correct: true, feedback: 'Exactly right! Lentils contain non-haem iron; tea tannins chelate and block its uptake, while ascorbic acid markedly increases intestinal iron absorption.' },
        { label: 'Because tea destroys Vitamin B12 inside the stomach', correct: false, feedback: 'Not quite. Lentils contain no B12 naturally; the key clinical interaction here is tannin inhibition vs Vitamin C enhancement of non-haem iron.' },
        { label: 'Because Vitamin D in orange juice turns lentils into saturated fat', correct: false, feedback: 'Not quite. Oranges provide Vitamin C rather than Vitamin D, and do not create saturated fat.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Dietary Reference Values (DRVs), Energy Balance and the Eatwell Guide',
    content: String.raw`
<p>How do dietitians judge whether a school menu or nursing-home cycle supplies enough nutrients without causing obesity? They use UK <strong>Dietary Reference Values (DRVs)</strong> alongside the <strong>Eatwell Guide</strong> and energy-balance equations. Study the normal distribution curve and synergy panels below carefully.</p>` +
    figure(
      'hsc-a27-nutrients-drv-energy.png',
      'Two-panel textbook diagram showing (a) the Gaussian normal distribution of nutrient requirements labelled at LRNI (-2 SD, 2.5%), EAR (mean, 50%) and RNI (+2 SD, 97.5%), and (b) a proportionally segmented UK Eatwell Guide plate with leader-line labels for all five food groups plus SACN numerical targets.',
      'Figure 7.1: UK Dietary Reference Values (LRNI, EAR, RNI) distribution curve alongside the UK Eatwell Guide proportions and SACN targets.'
    ) + `
<h4>Why do we use EAR for calories, but RNI for vitamins, minerals and protein?</h4>
<p>Pause and think through a brilliant exam question! Look at the green $+2\text{ SD}$ line (<strong>RNI</strong>, meeting $97.5\%$ of healthy people) versus the amber midpoint (<strong>EAR</strong>, meeting $50\%$ of people):</p>
<ul>
<li>If the government told everyone to eat the $+2\text{ SD}$ (97.5th percentile) amount of <strong>calories/energy</strong>, $97.5\%$ of the population would consume <em>more energy than they burn</em> every single day, triggering an epidemic of positive energy balance and obesity! Therefore, <strong>energy recommendations always use the EAR</strong>.</li>
<li>Conversely, for <strong>protein, vitamins and minerals</strong>, consuming slightly above your personal minimum up to the 97.5th percentile causes zero weight gain and protects nearly everyone from deficiency; therefore, <strong>micronutrients and protein use the RNI</strong> (while habitual intake below the <strong>LRNI</strong>, $2.5\%$, signals severe deficiency risk, and <strong>Safe Intake</strong> is used where insufficient data exists for an RNI).</li>
</ul>
<h4>Factors affecting Basal Metabolic Rate (BMR) and Physical Activity Level (PAL)</h4>
<p>$\text{Total Daily Energy Expenditure} = \text{BMR} \times \text{PAL}$. Explain why two people need different daily kilojoules: <strong>BMR is higher</strong> in larger body surface/lean muscle mass (males average higher muscle-to-fat ratio than females), rapid child/adolescent growth, pregnancy/lactation, fever (rises ~13% per $1^\circ\text{C}$!), cold climates and hyperthyroidism; <strong>BMR falls</strong> with ageing (loss of lean muscle / sarcopenia) and starvation adaptation. <strong>PAL</strong> scales from ~$1.2$ (bedbound patient) to $1.4$ (sedentary desk worker) up to $1.9\text{ to }2.2$ (heavy manual labourer or endurance athlete).</p>` +
    checkpoint(
      'A 19-year-old student keeps a 7-day weighed food diary and discovers her daily calcium intake is 580 mg (between the teenage female LRNI of 450 mg and RNI of 800 mg). What is the most accurate scientific interpretation of her intake?',
      [
        { label: 'She is guaranteed to suffer severe rickets within two weeks because RNI is the minimum every individual needs', correct: false, feedback: 'Not quite! That is the classic DRV misconception: RNI is set two standard deviations above the mean (covering 97.5% of people), so it exceeds most individuals true personal requirement.' },
        { label: 'Because RNI exceeds most people individual needs, her intake may be adequate for her personally, though falling below RNI means adequacy is uncertain (whereas falling below LRNI of 450 mg would mean very high risk of deficiency)', correct: true, feedback: 'Exactly right! Intakes below RNI are not automatically deficient, though increasing dairy/fortified sources towards 800 mg is sensible; habitual intake below LRNI (2.5%) carries high deficiency risk.' },
        { label: 'She is consuming dangerously toxic excess calcium', correct: false, feedback: 'Not quite. 580 mg is below the 800 mg RNI rather than above upper safe limits.' },
        { label: 'Calcium should be judged against EAR energy kilojoules', correct: false, feedback: 'Not quite. Calcium is a non-energy mineral evaluated against LRNI and RNI in milligrams.' }
      ]
    )
  },

  {
    order: 5,
    title: 'Nutritional needs across the life cycle 1: pre-conception to childhood',
    content: String.raw`
<p>Nutritional needs shift dramatically from conception to school age. Memorise the exact physiological reasons and food safety exclusions at each early stage:</p>
<h4>1. Pre-conception, Pregnancy and Lactation (Breastfeeding)</h4>
<ul>
<li><strong>Pre-conception &amp; Trimester 1 to 3:</strong> <strong>$400\text{ }\mu\text{g/day}$ folic acid supplement</strong> ($5\text{ mg}$ prescribed if diabetic/high-risk) from pre-conception to Week 12 closes the embryonic neural tube by Day 28 (often before a woman knows she is pregnant!), preventing spina bifida. <strong>$10\text{ }\mu\text{g/day}$ Vitamin D</strong> supports fetal skeleton; <strong>iron + Vitamin C</strong> prevents maternal anaemia as plasma volume expands by 50% and builds the baby's 6-month fetal liver iron store; <strong>omega-3 DHA</strong> (up to 2 portions oily fish/week, avoiding shark/marlin/swordfish mercury and capping tuna!) builds fetal brain/retina; <strong>NSP fibre + water</strong> counter progesterone-slowed gut constipation. Note energy myth: <em>"eating for two" is false</em>; SACN adds only <strong>$+0.8\text{ MJ}$ ($+200\text{ kcal/day}$) in the final trimester only</strong>!</li>
<li><strong>Strict pregnancy exclusions:</strong> liver/pâté/retinol supplements (teratogenic excess Vitamin A); mould-ripened soft cheeses (Brie, Camembert), soft blue cheeses and unpasteurised dairy/pâté (<strong><em>Listeria monocytogenes</em></strong> miscarriage/stillbirth risk); raw/undercooked meat or unwashed soil veg (<em>Toxoplasma gondii</em>); raw shellfish/non-Lion raw eggs; alcohol (Fetal Alcohol Spectrum Disorder); caffeine capped below <strong>$200\text{ mg/day}$</strong> (low birth weight risk).</li>
<li><strong>Lactation:</strong> breastmilk production demands extra energy (~$+330\text{ to }400\text{ kcal/day}$), extra HBV protein, calcium/phosphorus, Vitamin D ($10\text{ }\mu\text{g}$) and abundant fluids.</li>
</ul>
<h4>2. Infancy (0 to 12 months), Complementary Weaning (~6 months) &amp; Childhood</h4>
<ul>
<li><strong>0 to 6 months (exclusive breastfeeding or infant formula):</strong> WHO/PHA recommend exclusive breastfeeding for the first 6 months. Foremilk quenches thirst while lipid-rich hindmilk satisfies hunger; <strong>colostrum</strong> and mature breastmilk supply maternal <strong>secretory IgA antibodies</strong>, lactoferrin and bifidus factor protecting against gastroenteritis, otitis media, SIDS and later obesity, with easily digested whey protein, ideal low renal solute load and free mother-infant bonding. If formula-feeding, make feeds fresh using boiled water cooled for no more than 30 minutes ($\ge 70^\circ\text{C}$) to kill <em>Cronobacter sakazakii</em>, never adding extra scoops!</li>
<li><strong>Weaning at around 6 months (never before 17 weeks / 4 months):</strong> needed because fetal liver stores of <strong>iron and zinc</strong> run out at 6 months while gut/kidney enzymes and sitting/swallowing reflexes mature. Progress from smooth single-ingredient veg/baby rice/iron-rich meat purées to mashed finger foods by 7 to 9 months and chopped family meals by 12 months. <strong>Strict infant exclusions:</strong> no added salt (immature kidneys cannot excrete excess sodium!), no added sugar, <strong>no honey under 12 months</strong> (<em>Clostridium botulinum</em> spores cause infant botulism!), no cow's milk as main drink under 12 months (poor iron), and <strong>no whole nuts under 5 years</strong> (choking!). Young children (1 to 4) have tiny stomachs yet rapid growth: serve small, frequent <strong>energy- and nutrient-dense</strong> meals/snacks (full-fat milk until age 2, semi-skimmed only from age 2 if growing well).</li>
</ul>` +
    practice(
      'Explain (a) why exclusive breastfeeding is recommended for 6 months yet complementary weaning must begin around 6 months, and (b) three specific foods or ingredients that must NEVER be given to an 8-month-old infant, stating the clinical reason for each.',
      '<p>(a) For the first 6 months, breastmilk completely satisfies energy, hydration and nutrient needs while transferring maternal IgA antibodies that protect the immature infant gut and airways, whereas introducing solids before 17 weeks risks gut infection, allergy and kidney overload. Around 6 months, however, the prenatal iron and zinc stores laid down in the infant liver during the third trimester become depleted, and rapid growth exceeds milk-only calories, requiring iron-rich complementary solids alongside continued breast or formula milk. (b) 1. <strong>Honey:</strong> may contain <em>Clostridium botulinum</em> bacterial spores that germinate in an infant immature gut to cause paralytic infant botulism. 2. <strong>Added salt / salty adult stock cubes:</strong> immature infant kidneys cannot filter high sodium loads, risking hypernatraemia, dehydration and kidney damage. 3. <strong>Whole nuts:</strong> severe airway choking and aspiration hazard under age 5 (smooth nut butter is safe once checking family allergy risk).</p>'
    )
  },

  {
    order: 6,
    title: 'Nutritional needs across the life cycle 2: adolescence, adulthood and older age',
    content: String.raw`
<p>Continuing along the human lifespan, study the top life-stage summary and lower clinical distinctions diagram below.</p>` +
    figure(
      'hsc-a27-lifestage-disorders.png',
      'Two-panel textbook diagram showing (a) plotted UK Reference Nutrient Intake (RNI) bar charts for daily iron (highlighting 14.8 mg/day in menstruating females) and daily calcium (highlighting adolescent bone peak and 1250 mg/day in lactation), and (b) clinical profiles of iron-deficiency anaemia, osteoporosis, Type 2 diabetes/CHD and anorexia versus bulimia nervosa.',
      'Figure 7.2: UK Reference Nutrient Intakes (RNIs) across key life stages paired with diet-related clinical disorder profiles.'
    ) + `
<h4>3. Adolescence (11 to 18 years) and Adulthood (19 to 64 years)</h4>
<ul>
<li><strong>Adolescence:</strong> second fastest growth spurt after infancy! High energy (EAR peaks, especially active teenage boys), HBV/complemented protein for muscle/organ growth, <strong>calcium ($1000\text{ mg}$ boys / $800\text{ mg}$ girls) + Vitamin D</strong> to lay down peak bone mass before epiphyseal plates close, and <strong>iron ($14.8\text{ mg/day}$ RNI for menstruating girls</strong> vs $11.3\text{ mg}$ boys) + Vitamin C to replace monthly menstrual blood loss and prevent anaemia-induced exam fatigue. Note behavioural hazards: skipping breakfast, meal-deal crisps/fizzy drinks, peer snacking and body-image fad dieting.</li>
<li><strong>Adulthood:</strong> growth ceases, so priority shifts to maintaining healthy BMI ($18.5\text{ to }24.9\text{ kg/m}^2$) and preventing chronic disease (cutting saturated fat $<11\%$, salt $<6\text{ g}$, free sugars $<5\%$; boosting fibre to $30\text{ g}$;menstruating women continue needing $14.8\text{ mg/day}$ iron until menopause, dropping to $8.7\text{ mg/day}$ post-menopause, while perimenopausal oestrogen drop accelerates bone calcium loss).</li>
</ul>
<h4>4. Older Adults (65+ and frail care-home residents)</h4>
<p>As lean skeletal muscle declines with age (<strong>sarcopenia</strong>) and physical activity often slows, <strong>BMR and total energy needs fall</strong>, yet vitamin, mineral and protein needs stay just as high (or higher!). Older adults therefore need <strong>nutrient-dense</strong> food rather than empty calories: <strong>Vitamin D ($10\text{ }\mu\text{g/day}$ supplement) + calcium</strong> to slow osteoporosis and hip fractures (especially housebound nursing-home residents lacking sunlight); <strong>HBV protein</strong> to preserve muscle mass and heal pressure sores; <strong>Vitamin $B_{12}$ &amp; folate</strong> (gastric acid/intrinsic factor drops with age); <strong>insoluble NSP fibre + 6 to 8 glasses of fluid</strong> to prevent constipation and dehydration confusion (note thirst sensation blunts in old age!). Watch physical/social risk factors for elder undernutrition (screened in hospitals/care homes via the <strong>Malnutrition Universal Screening Tool, MUST</strong>): ill-fitting dentures, dysphagia, arthritis making chopping/opening tins painful, widowhood loneliness ("tea-and-toast syndrome"), dementia forgetting meals and pension poverty.</p>` +
    checkpoint(
      'Why does the UK Reference Nutrient Intake (RNI) for iron drop from 14.8 mg/day in a 35-year-old woman to 8.7 mg/day in a 60-year-old woman?',
      [
        { label: 'Because 60-year-old women no longer use haemoglobin to carry oxygen', correct: false, feedback: 'Not quite. Every human relies on iron-containing haemoglobin throughout life.' },
        { label: 'Because cessation of menstruation after menopause eliminates monthly menstrual blood and iron loss, matching the adult male RNI of 8.7 mg/day', correct: true, feedback: 'Exactly right! Pre-menopausal women require an elevated 14.8 mg/day iron RNI specifically to replace regular menstrual erythrocyte loss; post-menopause, iron losses equal those of adult men.' },
        { label: 'Because excess iron causes lactose intolerance after age 50', correct: false, feedback: 'Not quite. Lactose intolerance stems from reduced intestinal lactase enzyme rather than iron intake.' },
        { label: 'Because BMR triples at age 60', correct: false, feedback: 'Not quite. BMR gradually declines with age due to reduced lean muscle mass.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Diet-related physiological disorders: obesity, Type 2 diabetes, CVD, osteoporosis, anaemia and dental caries',
    content: String.raw`
<p>Ensure you can link each major diet-related disorder in the Unit A2 7 specification to its exact dietary cause, physiological pathology and nutritional management:</p>
<ul>
<li><strong>Overweight and Obesity ($\text{BMI} = \text{mass (kg)} / [\text{height (m)}]^2$; overweight $25\text{ to }29.9$, obese $\ge 30$):</strong> caused by chronic <strong>positive energy balance</strong> (high-fat $37\text{ kJ/g}$ takeaways, sugary drinks, oversized portions + sedentary PAL, compounded by shift work/poverty). Visceral abdominal fat increases insulin resistance, Type 2 diabetes, hypertension, CHD, stroke, osteoarthritis of knees/hips, sleep apnoea, gallstones and endometrial/bowel cancers.</li>
<li><strong>Type 2 Diabetes Mellitus:</strong> linked strongly to central obesity and refined sugar/calorie excess; body cells become <strong>insulin-resistant</strong> (or beta-cell secretion lags), leaving chronic hyperglycaemia that damages microvessels (diabetic retinopathy blindness, nephropathy kidney failure, peripheral neuropathy foot ulcers) and macrovessels (CHD/stroke). Managed via weight loss, low-glycaemic high-fibre starchy carbs, oily fish, exercise and metformin.</li>
<li><strong>Cardiovascular Disease (CHD &amp; Stroke) and Hypertension:</strong> high saturated/trans fats elevate blood LDL cholesterol (coronary/cerebral atheroma), while excess dietary sodium ($>6\text{ g}$ salt/day) draws water osmotically into blood plasma, expanding blood volume and raising arterial pressure ($\ge 140/90\text{ mmHg}$). Managed via oily fish omega-3, soluble oat fibre, fruit/veg potassium, unsaturated oils and cutting processed salt.</li>
<li><strong>Osteoporosis ("porous brittle bones"):</strong> low childhood/adolescent peak bone mass (poor calcium/Vitamin D, anorexia amenorrhoea, smoking, inactivity) followed by post-menopausal oestrogen decline causes osteoclast bone resorption to outpace osteoblast deposition, leading to wrist, vertebral crush and fatal/disabling neck-of-femur hip fractures in older adults (diagnosed by DEXA scan).</li>
<li><strong>Iron-Deficiency Anaemia &amp; Dental Caries:</strong> low iron/Vitamin C or heavy menstrual/GI blood loss reduces haemoglobin synthesis, starving tissues of $\text{O}_2$ (microcytic pale RBCs, koilonychia spoon nails, breathlessness); in <strong>dental caries</strong>, oral plaque bacteria (<em>Streptococcus mutans</em>) ferment frequent free sugars into acid ($\text{pH} < 5.5$) that demineralises tooth enamel (prevented by restricting free sugars to mealtimes, water/milk between meals, and $1350\text{ to }1500\text{ ppm}$ fluoride toothpaste).</li>
</ul>` +
    practice(
      'Explain the physiological link between (a) a diet habitually high in processed salty foods and stroke, and (b) low adolescent calcium/Vitamin D intake and hip fractures at age 78.',
      '<p>(a) Processed meats, ready meals and crisps contain high sodium chloride. Excess sodium ions in the bloodstream increase plasma osmolarity, stimulating thirst and ADH water retention by the kidneys; expanded blood volume increases hydrostatic pressure against cerebral arterial walls (<strong>hypertension</strong>), accelerating atherosclerosis and risking either cerebral thrombosis (ischaemic stroke) or rupture of a weakened brain vessel (haemorrhagic stroke). (b) Around 90% of adult <strong>peak bone mass</strong> is laid down before the early twenties via Vitamin D-dependent intestinal calcium absorption into hydroxyapatite bone matrix. Inadequate calcium or Vitamin D in adolescence leaves a lower "bone bank" peak; when age-related and post-menopausal oestrogen loss accelerates bone demineralisation later in life, bone mineral density crosses the <strong>osteoporosis</strong> fracture threshold much earlier, causing fragility hip fractures from minor falls at 78.</p>'
    )
  },

  {
    order: 8,
    title: 'Adverse food reactions and eating disorders: allergies, coeliac, lactose intolerance, anorexia and bulimia',
    content: String.raw`
<p>Examiners love testing whether you can distinguish immune allergies, autoimmune coeliac disease and enzymatic intolerances on one hand, and anorexia nervosa versus bulimia nervosa on the other. Compare healthy intestinal villi with autoimmune villous atrophy and clinical reaction mechanisms in the figure below.</p>` +
    figure(
      'hsc-a27-coeliac-villi.png',
      'Left panel showing OpenStax anatomical illustration of healthy small-intestine villi, microvilli brush border, capillaries and lacteals; right panel showing a labelled histological cross-section of flattened villous atrophy and crypt hyperplasia in coeliac disease above clinical contrasts with IgE-mediated food allergy and enzymatic lactose intolerance.',
      'Figure 7.3: Healthy small-intestine villi (OpenStax Anatomy and Physiology 2e, CC BY 4.0) contrasted with autoimmune villous atrophy in coeliac disease, IgE food allergy and lactose intolerance.'
    ) + String.raw`
<h4>1. IgE Food Allergy versus Coeliac Disease versus Lactose Intolerance</h4>
<ul>
<li><strong>IgE-mediated Food Allergy</strong> (peanuts, tree nuts, cow's milk protein, egg, shellfish, fish, sesame, soya): the <strong>immune system</strong> mistakenly treats a harmless food protein as a pathogen, producing specific <strong>IgE antibodies</strong> on mast cells. Even trace cross-contamination triggers explosive <strong>histamine</strong> release within minutes: urticaria (hives), angioedema (swollen lips/tongue/larynx), bronchospasm wheeze, plummeting blood pressure and fatal <strong>anaphylactic shock</strong>. Treated acutely with intramuscular <strong>adrenaline auto-injector (EpiPen/Jext)</strong> + 999 ambulance, and prevented via strict avoidance and legal <strong>14-allergen labelling</strong> (including <strong>Natasha's Law 2021</strong> requiring full ingredient/allergen labels on Prepacked for Direct Sale, PPDS, foods like café baguettes!).</li>
<li><strong>Coeliac Disease:</strong> an <strong>autoimmune condition</strong> (not an IgE allergy and not a simple enzyme intolerance!) triggered by <strong>gluten</strong> (gliadin protein in <strong>wheat, barley and rye</strong>, plus cross-contaminated oats). Immune attack flattens the finger-like absorptive <strong>villi of the small intestine (villous atrophy)</strong>, slashing surface area and causing widespread <strong>malabsorption</strong>: chronic diarrhoea/steatorrhoea (pale fatty stools), bloating, faltering growth in children, iron/folate anaemia and secondary osteoporosis. Diagnosed via tTG blood antibodies + duodenal biopsy (while still eating gluten!); treated via a <strong>strict lifelong gluten-free diet</strong> (rice, potatoes, maize, quinoa, gluten-free prescriptions/products) enabling villi to regrow completely.</li>
<li><strong>Lactose Intolerance:</strong> a <strong>non-immune digestive enzyme deficiency</strong> of brush-border <strong>lactase</strong>; undigested milk sugar (lactose) passes into the colon where bacteria ferment it osmotically into gas and acids, causing bloating, flatulence, abdominal cramps and watery diarrhoea (never anaphylaxis!). Managed with lactose-free milk, hard aged cheeses (naturally trace lactose) and <strong>calcium + Vitamin D + $B_{12}$ fortified soya/oat drinks</strong>.</li>
</ul>
<h4>2. Anorexia Nervosa versus Bulimia Nervosa</h4>
<ul>
<li><strong>Anorexia Nervosa:</strong> deliberate severe energy restriction, intense fear of weight gain, body dysmorphia and dangerously low weight ($\text{BMI} < 17.5$ in adults). Causes starvation bradycardia, hypotension, hypothermia, fine <strong>lanugo</strong> body hair, cessation of periods (<strong>amenorrhoea</strong> $\rightarrow$ oestrogen loss $\rightarrow$ early osteoporosis!), muscle wasting (including myocardium!) and electrolyte cardiac arrest risk. Care: MDT specialist Eating Disorder Service, careful medical refeeding (watching <em>refeeding syndrome</em> phosphate drop!), family-based Maudsley therapy and CBT-ED.</li>
<li><strong>Bulimia Nervosa:</strong> recurrent secret episodes of rapid, out-of-control <strong>binge eating</strong> thousands of kilojoules followed by compensatory <strong>purging</strong> (self-induced vomiting, laxative/diuretic misuse, fasting or compulsive exercise); body weight typically remains <strong>normal or slightly overweight</strong>, hiding the disorder for years! Classic signs: hydrochloric gastric acid eroding palatal <strong>tooth enamel</strong>, swollen salivary <strong>parotid glands</strong>, <strong>Russell's sign</strong> (scarred calluses on knuckles) and life-threatening <strong>hypokalaemia</strong> (potassium loss causing fatal cardiac arrhythmias).</li>
</ul>` +
    checkpoint(
      'Why is untreated Coeliac Disease classified as an autoimmune malabsorption disorder rather than a simple digestive intolerance like lactose intolerance, and why does it frequently cause both anaemia and osteoporosis?',
      [
        { label: 'Because gluten triggers immediate histamine anaphylaxis requiring an EpiPen within two minutes', correct: false, feedback: 'Not quite. Rapid histamine anaphylaxis is an IgE wheat allergy, whereas coeliac disease is a chronic T-cell autoimmune reaction.' },
        { label: 'Because immune attack against gluten flattens the small-intestine villi (villous atrophy), shrinking absorptive surface area so iron, folate, calcium and fat-soluble Vitamin D cannot be absorbed into the blood', correct: true, feedback: 'Exactly right! Unlike lactase enzyme deficiency (which causes colonic gas without destroying gut lining), coeliac villous atrophy damages the intestinal mucosa itself, impairing iron/folate absorption (anaemia) and calcium/Vitamin D absorption (osteoporosis).' },
        { label: 'Because coeliac patients are allergic to dairy lactose', correct: false, feedback: 'Not quite. Coeliac disease is triggered by gluten in wheat, barley and rye, though damaged villi tips may temporarily lower secondary lactase until gluten-free healing occurs.' },
        { label: 'Because coeliac disease only affects tooth enamel', correct: false, feedback: 'Not quite. Gastric acid enamel erosion is a classic sign of bulimia nervosa vomiting, though coeliac malabsorption can affect developing enamel mildly.' }
      ]
    )
  }
];