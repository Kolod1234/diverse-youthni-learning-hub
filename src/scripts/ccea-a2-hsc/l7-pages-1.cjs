/*
 * CCEA A2 Health & Social Care - Unit A2 7: Human Nutrition and Health
 * Pages 1 to 11 of 22. Double Award 2-hour external exam option: Macronutrients (proteins,
 * carbs/fibre, lipids), Micronutrients (fat-soluble, water-soluble, minerals/water),
 * DRVs/Eatwell/Energy Balance, and Life-Cycle Nutrition (pre-conception to older age).
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Welcome to Unit A2 7: exam structure and the nutrient-source-function rule',
    content: String.raw`
<p>Every cell membrane, enzyme, antibody and heartbeat in the human body is built and fuelled from the food and fluid we consume. In health, social care and early years settings, applied nutritional science saves lives daily: from a nursing-home chef fortifying soft purées for a stroke survivor with dysphagia, to a Health Visitor guiding iron-rich 6-month weaning, to a nursery kitchen protecting a toddler from peanut anaphylaxis.</p>
<h4>Qualification route and 2-hour external exam format</h4>
<p><strong>Unit A2 7 (Human Nutrition and Health)</strong> is the second <strong>Double Award 2-hour external examination option</strong> (candidates sit either A2 6 or A2 7 alongside compulsory A2 3 and portfolios A2 1, A2 2, A2 4 and A2 5). Across our 22 unhurried pages, we cover every single nutrient, life stage, clinical disorder, socio-cultural factor and Northern Ireland food-safety rule in the CCEA specification:</p>
<ol>
<li><strong>Macronutrients, fibre and water</strong> (Pages 2 to 4) &amp; <strong>Micronutrients</strong> (Pages 5 to 7).</li>
<li><strong>Dietary Reference Values (DRVs), Eatwell Guide and Energy Balance</strong> (Page 8).</li>
<li><strong>Life-cycle nutrition</strong> from pre-conception right through frail older age (Pages 9 to 11).</li>
<li><strong>Diet-related disorders, allergies, coeliac disease, intolerances and eating disorders</strong> (Pages 12 to 15).</li>
<li><strong>Socio-economic, cultural, religious and ethical food choices</strong> (Pages 16 to 17).</li>
<li><strong>Food safety, pathogens, HACCP, EHO powers and nutrient preservation</strong> (Pages 18 to 19), followed by full QWC exam mastery (Pages 20 to 22).</li>
</ol>` +
    checkpoint(
      'How do you earn full marks on CCEA Unit A2 7 questions asking about dietary advice for a named life stage or clinical condition?',
      [
        { label: 'Write "eat a healthy balanced diet with plenty of vitamins and minerals" in every paragraph', correct: false, feedback: 'Not quite. CCEA Chief Examiner reports repeatedly warn that vague phrases like "eat a balanced diet" or "vitamins" without naming exact nutrients, food sources and physiological functions score zero!' },
        { label: 'Always write the three-part causal chain: [Named nutrient] + [Rich food source] + [Exact physiological function or clinical reason for that person]', correct: true, feedback: 'Exactly right! Naming "haem iron from lean beef paired with vitamin C from orange juice to synthesise haemoglobin and prevent maternal anaemia" hits all three mark-scheme steps.' },
        { label: 'Focus only on Pavlov classical conditioning', correct: false, feedback: 'Not quite. Classical conditioning sits in Unit A2 6; Unit A2 7 assesses human nutrition, clinical disorders and food safety.' },
        { label: 'Quote only US Food Pyramid targets', correct: false, feedback: 'Not quite. CCEA Unit A2 7 uses UK SACN Dietary Reference Values and the UK Eatwell Guide.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Macronutrients 1: proteins — amino acids, HBV vs LBV and vegan complementation',
    content: String.raw`
<p><strong>Macronutrients</strong> are needed in gram amounts daily for metabolic energy and structural tissue synthesis. Study the exact energy yields and SACN targets across all three macronutrients in the summary diagram below first.</p>` +
    figure(
      'hsc-a27-macronutrients-energy.png',
      'Clean 2D textbook diagram comparing Carbohydrates (16 kJ/g, 50% energy target, max 5% free sugars), Proteins (17 kJ/g, HBV and complemented LBV), and Lipids (37 kJ/g, max 35% energy, max 11% saturates).',
      'Figure 7.1: Metabolic energy yields and UK SACN targets across the three macronutrient classes.'
    ) + String.raw`
<h4>Biochemistry and clinical roles of Protein ($17\text{ kJ/g}$ or $4\text{ kcal/g}$)</h4>
<p>Proteins are polypeptide chains folded from 20 different <strong>amino acids</strong>. Physiologically, proteins build and repair body cells (critical in infancy, childhood, pregnancy, post-surgical wound healing and pressure-ulcer recovery), form biological catalysts (<strong>enzymes</strong>), peptide <strong>hormones</strong> (insulin, thyroxine, growth hormone), immune <strong>antibodies (immunoglobulins)</strong>, transport proteins (<strong>haemoglobin</strong>) and plasma albumin (preventing oedema, which causes swollen belly in severe protein malnutrition, <em>kwashiorkor</em>!), and supply $17\text{ kJ/g}$ secondary energy via liver deamination if carbohydrate/fat is depleted.</p>
<ul>
<li><strong>Indispensable (essential) amino acids:</strong> <strong>8 in adults</strong> (<strong>10 in infants</strong>, adding <em>histidine</em> and <em>arginine</em> for rapid growth) cannot be synthesised by the human liver and must come directly from food.</li>
<li><strong>High Biological Value (HBV) proteins:</strong> contain all essential amino acids in complete proportions — all animal foods (meat, poultry, fish, eggs, milk, cheese, yoghurt) PLUS key plant foods: <strong>soya beans/tofu/soya milk, quinoa and mycoprotein (Quorn)</strong>.</li>
<li><strong>Low Biological Value (LBV) proteins &amp; Protein Complementation:</strong> lack one or more limiting essential amino acids (cereals/wheat/rice are low in <em>lysine</em>; pulses/lentils/beans/peas are low in <em>methionine</em>). Pairing a cereal + pulse across the meal/day — e.g. <strong>baked beans on wholemeal toast</strong>, <strong>lentil dhal with brown rice</strong> or <strong>chickpea hummus with wholemeal pitta</strong> — delivers complete HBV amino acid nutrition!</li>
</ul>` +
    practice(
      'Explain (a) why infants require 10 indispensable amino acids compared with 8 in adults, and (b) two distinct ways a strict vegan hospital patient recovering from abdominal surgery can achieve complete HBV protein intake.',
      '<p>(a) During rapid infant tissue growth, endogenous synthesis of <strong>histidine and arginine</strong> cannot keep pace with cellular demand, making both dietarily indispensable alongside the eight adult essential amino acids. (b) First, catering can serve plant foods that naturally contain all essential amino acids (<strong>HBV plant proteins</strong> such as tofu stir-fry, fortified soya yoghurt or quinoa salad). Second, meals can apply <strong>protein complementation</strong> by combining two LBV plant groups whose limiting amino acids offset each other, such as red-lentil soup with a wholegrain roll or kidney-bean chilli with rice.</p>'
    )
  },

  {
    order: 3,
    title: 'Macronutrients 2: carbohydrates (starches vs intrinsic/free sugars) and dietary fibre',
    content: String.raw`
<p>Digestible <strong>carbohydrates</strong> supply $16\text{ kJ/g}$ ($3.75\text{ to }4\text{ kcal/g}$) and are recommended by the Scientific Advisory Committee on Nutrition (<strong>SACN, 2015</strong>) to provide roughly <strong>50% of total daily food energy</strong> as the brain and muscles' preferred fuel. Distinguish their three nutritional categories sharply:</p>
<h4>1. Complex Starches versus Intrinsic and Free Sugars</h4>
<ul>
<li><strong>Starches (polysaccharides</strong> in oats, wholemeal bread, brown pasta/rice, potatoes, yams): long glucose polymers digested gradually, releasing steady blood glucose without sudden insulin spikes and sparing body protein from being burned for fuel (the <em>protein-sparing effect</em>).</li>
<li><strong>Intrinsic sugars &amp; milk lactose:</strong> naturally locked inside intact plant cell walls of whole apples, berries and carrots (digested slowly alongside fibre) or galactose-glucose lactose in plain milk/yoghurt — <em>not</em> restricted!</li>
<li><strong>Free sugars (SACN strict maximum = $\le 5\%$ of daily food energy, ~30 g / 7 cubes for adults; 24 g for ages 7–10; 19 g for ages 4–6):</strong> monosaccharides and disaccharides (sucrose, glucose, fructose) added by manufacturers/cooks to fizzy drinks, biscuits, sweets and ketchup, PLUS sugars naturally present in <strong>honey, syrups and unsweetened fruit juices/smoothies</strong> (because juicing ruptures cell walls, releasing rapid cariogenic sugar!). Excess free sugars drive <strong>dental caries</strong> and positive energy balance/obesity.</li>
</ul>
<h4>2. Dietary Fibre (AOAC / Non-Starch Polysaccharides; SACN adult target = $30\text{ g/day}$)</h4>
<ul>
<li><strong>Insoluble fibre</strong> (cellulose/hemicellulose in wholewheat bran, brown rice, nuts, vegetable skins): resists human amylase enzymes, absorbs water in the colon to create soft bulky stools, stimulates muscular <strong>peristalsis</strong> and shortens gut transit time — preventing <strong>constipation, haemorrhoids, diverticular disease</strong> and reducing bowel-wall carcinogen contact (lowering <strong>colorectal cancer</strong> risk!).</li>
<li><strong>Soluble fibre</strong> (pectin in apples/citrus; <strong>beta-glucan</strong> in porridge oats, barley, beans and lentils): dissolves into a viscous gel in the small intestine that slows glucose absorption (smoothing post-meal glycaemia in <strong>Type 2 diabetes</strong>!) and binds cholesterol-rich bile acids for excretion, lowering blood <strong>LDL cholesterol</strong>!</li>
</ul>` +
    checkpoint(
      'Why does a 300 mL glass of pure, 100% unsweetened squeezed orange juice count toward the strict SACN 5% "free sugars" limit whereas eating a whole peeled orange does not?',
      [
        { label: 'Because factories add seven teaspoons of table sucrose to 100% pure juice', correct: false, feedback: 'Not quite. "100% pure unsweetened juice" has zero added sucrose; the mechanical juicing process itself releases the fruit\'s sugar from cell walls.' },
        { label: 'Because juicing breaks down intact plant cell walls, releasing intrinsic sugars as rapidly absorbed, cariogenic free sugars stripped of insoluble fibre satiety (which is why Eatwell caps juice/smoothies at one 150 mL portion/day at mealtimes)', correct: true, feedback: 'Exactly right! Once freed from plant cell walls, juice sugars bathe tooth enamel in acid-forming substrate and enter the bloodstream fast without whole-fruit chewing satiety.' },
        { label: 'Because whole oranges contain zero carbohydrate', correct: false, feedback: 'Not quite. Whole oranges contain natural fructose/sucrose locked safely inside fibrous cells as intrinsic sugar.' },
        { label: 'Because orange juice contains 37 kJ/g of saturated fat', correct: false, feedback: 'Not quite. Orange juice is virtually fat-free.' }
      ]
    )
  },

  {
    order: 4,
    title: 'Macronutrients 3: lipids — saturated, trans, monounsaturated and omega-3/6 fatty acids',
    content: String.raw`
<p><strong>Lipids (fats and oils)</strong> are triglycerides composed of one glycerol molecule esterified to three fatty acids, yielding a concentrated <strong>$37\text{ kJ/g}$ ($9\text{ kcal/g}$)</strong> — more than double carbohydrate or protein! While essential in moderation (providing adipose thermal insulation, visceral kidney cushioning, phospholipid cell membranes, myelin sheaths, cholesterol steroid hormones, satiety and absorption of fat-soluble <strong>Vitamins A, D, E and K</strong>), SACN caps total fat at <strong>$\le 35\%$ of food energy</strong>, with strict limits on fatty-acid subtypes:</p>
<ul>
<li><strong>Saturated fatty acids (SACN max $\le 11\%$ of food energy):</strong> zero carbon-carbon double bonds, solid at room temperature (butter, ghee, lard, suet, fatty beef/pork, sausages/bacon, full-fat cheese, pastry, coconut and palm oil). Stimulate liver synthesis of <strong>Low-Density Lipoprotein (LDL) cholesterol</strong>, which deposits inside arterial walls as <strong>atheroma</strong>, driving CHD and ischaemic stroke.</li>
<li><strong>Trans (hydrogenated) fatty acids (SACN max $<2\%$):</strong> artificially hardened vegetable oils in some cheap commercial pastries/deep-fried fast foods; doubly harmful because they <em>raise</em> atherogenic LDL while simultaneously <em>lowering</em> protective High-Density Lipoprotein (<strong>HDL</strong>, which scavenges cholesterol back to the liver!).</li>
<li><strong>Monounsaturated fatty acids</strong> (1 double bond: olive oil, rapeseed oil, avocados, almonds): lower LDL cholesterol while maintaining protective HDL ("Mediterranean heart benefit").</li>
<li><strong>Polyunsaturated essential fatty acids</strong> ($\ge 2$ double bonds; body cannot make <em>linoleic</em> or <em>alpha-linolenic</em> acid!): <strong>Omega-6</strong> (sunflower, corn, soya oil) lowers total cholesterol; <strong>Omega-3</strong> (EPA &amp; DHA in <strong>oily fish</strong> — salmon, mackerel, herring, sardines, pilchards — plus plant ALA in walnuts, chia/flaxseed and rapeseed oil; SACN recommends 2 fish portions/week, 1 oily) reduces platelet stickiness/thrombosis, lowers blood triglycerides, dampens inflammation and supports <strong>fetal brain and retinal development</strong>!</li>
</ul>` +
    practice(
      'Explain two specific cardiovascular mechanisms by which swapping butter and processed sausages for rapeseed oil and twice-weekly grilled mackerel reduces Coronary Heart Disease risk.',
      '<p>First, cutting saturated fats (butter, sausages) and replacing them with <strong>monounsaturated rapeseed oil</strong> reduces hepatic LDL-cholesterol production while preserving HDL cholesterol, slowing lipid deposition into coronary atheromatous plaques. Second, long-chain <strong>omega-3 polyunsaturated fatty acids (EPA and DHA)</strong> in oily mackerel reduce platelet aggregation (lowering coronary thrombus formation if a plaque fissures), lower plasma triglycerides and stabilise myocardial electrical membranes against fatal arrhythmias.</p>'
    )
  },

  {
    order: 5,
    title: 'Micronutrients 1: fat-soluble vitamins A, D, E and K',
    content: String.raw`
<p><strong>Micronutrients</strong> supply $0\text{ kJ}$ of energy themselves, yet regulate vital metabolic reactions in milligram ($\text{mg}$) or microgram ($\mu\text{g}$) quantities. <strong>Fat-soluble vitamins (A, D, E, K)</strong> require dietary fat and bile salts for intestinal absorption and are stored in the liver and adipose tissue — meaning daily deficiency develops slowly, <em>but excessive high-dose supplements can accumulate to toxic levels</em>!</p>
<ul>
<li><strong>Vitamin A:</strong> two forms — animal <strong>retinol</strong> (liver, pâté, oily fish, egg yolk, butter, fortified spreads) and plant antioxidant <strong>beta-carotene</strong> (converted safely on demand to retinol: carrots, sweet potato, butternut squash, dark green spinach/kale, mango, apricots). <em>Functions:</em> forms retinal <strong>rhodopsin</strong> (visual purple) for dim-light vision; maintains moist epithelial mucous membranes (respiratory/gut innate barrier); immune lymphocyte function &amp; child growth. <em>Deficiency:</em> night blindness $\rightarrow$ xerophthalmia corneal blindness. <em>Toxicity hazard:</em> <strong>excess retinol is teratogenic</strong> (causes severe fetal cranial/cardiac birth defects — pregnant women must strictly avoid liver, liver pâté and cod-liver oil!).</li>
<li><strong>Vitamin D (cholecalciferol):</strong> made in skin exposed to summer <strong>UVB sunlight</strong> ($April\text{–}September$) + scarce dietary sources (oily fish, egg yolk, fortified cereals/margarine, UV-exposed mushrooms). <em>Function:</em> promotes active intestinal absorption of <strong>calcium and phosphorus</strong> to mineralise bone and dental enamel. <em>Deficiency:</em> <strong>rickets</strong> in growing children (bowed soft femurs/tibias, delayed fontanelle closure) and <strong>osteomalacia</strong> in adults (bone pain, proximal muscle weakness), accelerating <strong>osteoporosis</strong>. At NI's $54\text{–}55^\circ\text{N}$ latitude, PHA recommends a <strong>$10\text{ }\mu\text{g/day}$ ($400\text{ IU}$) supplement</strong> in autumn/winter for everyone, and <strong>all year round</strong> for pregnant/breastfeeding women, under-5s, housebound nursing-home residents and people with dark or covered skin!</li>
<li><strong>Vitamin E</strong> (sunflower/olive oil, almonds, seeds, wheatgerm): lipid-soluble <strong>antioxidant</strong> protecting polyunsaturated cell membranes and LDL from free-radical oxidation.</li>
<li><strong>Vitamin K</strong> (kale, broccoli, Brussels sprouts + synthesised by colonic bacteria): hepatic synthesis of <strong>prothrombin</strong> blood-clotting factors; newborns have sterile guts and low placental transfer, so every baby is offered a routine <strong>Vitamin K injection at birth</strong> to prevent Haemorrhagic Disease of the Newborn!</li>
</ul>` +
    checkpoint(
      'Why must a pregnant woman strictly avoid eating beef or chicken liver and retinol supplements, yet can safely eat carrots, sweet potatoes and spinach every day?',
      [
        { label: 'Because carrots contain zero Vitamin A activity of any kind', correct: false, feedback: 'Not quite. Orange and dark-green vegetables are rich in pro-vitamin A beta-carotene!' },
        { label: 'Because liver contains concentrated pre-formed retinol which is teratogenic (causes fetal birth defects) in excess, whereas plant beta-carotene is converted to Vitamin A by the body only as needed without teratogenic toxicity', correct: true, feedback: 'Exactly right! Pre-formed animal retinol in liver/cod-liver oil can reach toxic teratogenic levels in early fetal organogenesis, whereas plant beta-carotene is completely safe in pregnancy.' },
        { label: 'Because carrots supply Vitamin B12 instead', correct: false, feedback: 'Not quite. Plant vegetables contain zero Vitamin B12.' },
        { label: 'Because spinach destroys folic acid', correct: false, feedback: 'Not quite. Spinach is actually a rich natural source of folate (B9)!' }
      ]
    )
  },

  {
    order: 6,
    title: 'Micronutrients 2: water-soluble B-complex vitamins and Vitamin C',
    content: String.raw`
<p>Unlike fat-soluble vitamins, <strong>water-soluble vitamins (B-group and Vitamin C)</strong> are <em>not</em> stored in large body reserves (excess is excreted in urine, except small hepatic $B_{12}$ stores), so regular daily intake is essential — and careless peeling, soaking or prolonged boiling leaches them straight down the kitchen sink!</p>
<ul>
<li><strong>Thiamin ($B_1$), Riboflavin ($B_2$) &amp; Niacin ($B_3$):</strong> found in fortified breakfast cereals, wholemeal bread (statutory UK white-flour fortification adds $B_1$ &amp; $B_3$!), pork, milk, eggs and yeast extract. Act as vital <strong>coenzymes in cellular respiration</strong> releasing ATP energy from carbohydrate, fat and protein, and maintaining peripheral nerve function. Severe $B_1$ deficiency causes <strong>beriberi</strong> or <strong>Wernicke-Korsakoff syndrome</strong> (seen in chronic alcohol dependence!); $B_2$ deficiency causes angular stomatitis (cracked mouth corners); $B_3$ deficiency causes pellagra.</li>
<li><strong>Folate / Folic Acid ($B_9$):</strong> natural folate in dark green leafy veg (broccoli, Brussels sprouts, spinach), pulses, oranges; synthetic folic acid in fortified cereals/bread and supplements. Essential for <strong>DNA synthesis, rapid cell division and red blood cell maturation</strong>. Deficiency causes <strong>megaloblastic anaemia</strong> (enlarged immature RBCs) and — in the first 28 days of pregnancy — fetal <strong>neural tube defects (spina bifida, anencephaly)</strong>, prevented by taking <strong>$400\text{ }\mu\text{g/day}$ folic acid</strong> from pre-conception until Week 12 ($5\text{ mg/day}$ prescribed if diabetic, epileptic or BMI $\ge 30$!).</li>
<li><strong>Vitamin $B_{12}$ (cobalamin):</strong> found naturally <strong>exclusively in animal foods</strong> (meat, fish, shellfish, eggs, milk, cheese) plus fortified yeast extract, fortified plant milks and breakfast cereals. Essential for <strong>myelin nerve-sheath maintenance</strong> and RBC formation alongside folate. Absorption requires stomach <strong>intrinsic factor</strong>: autoimmune loss of intrinsic factor in older adults or unfortified strict vegan diets causes <strong>pernicious/megaloblastic anaemia</strong> and irreversible spinal nerve damage!</li>
<li><strong>Vitamin C (ascorbic acid):</strong> blackcurrants, kiwi, citrus fruits, strawberries, red/green peppers, broccoli and new potatoes. Three exam functions: (1) hydroxylates proline to synthesise <strong>collagen</strong> (strengthening gums, skin, capillary walls, bones and surgical wound healing); (2) potent water-soluble <strong>antioxidant</strong>; and (3) chemically reduces plant <strong>non-haem $\text{Fe}^{3+}$ into soluble $\text{Fe}^{2+}$</strong> in the duodenum, multiplying iron absorption! Deficiency causes <strong>scurvy</strong> (spongy bleeding gums, petechial bruising, reopened wounds).</li>
</ul>` +
    checkpoint(
      'Why does drinking a mug of strong black tea immediately with a vegetarian lentil meal reduce iron status, whereas drinking a glass of fresh orange juice alongside it improves iron status?',
      [
        { label: 'Because orange juice contains rich animal haem iron', correct: false, feedback: 'Not quite. Orange juice contains almost no iron itself; its high Vitamin C converts plant non-haem Fe3+ into soluble Fe2+ for gut absorption.' },
        { label: 'Because polyphenol tannins in tea bind non-haem iron in the gut to inhibit absorption, whereas Vitamin C in orange juice reduces Fe3+ to soluble Fe2+ to enhance absorption', correct: true, feedback: 'Exactly right! Lentils contain non-haem iron; tea tannins chelate and block its uptake, while ascorbic acid markedly increases intestinal iron absorption.' },
        { label: 'Because tea destroys Vitamin B12 inside the stomach', correct: false, feedback: 'Not quite. Lentils contain no B12 naturally; the key clinical interaction here is tannin inhibition vs Vitamin C enhancement of non-haem iron.' },
        { label: 'Because Vitamin D in orange juice turns lentils into saturated fat', correct: false, feedback: 'Not quite. Oranges provide Vitamin C rather than Vitamin D.' }
      ]
    )
  },

  {
    order: 7,
    title: 'Micronutrients 3: essential minerals (calcium, iron, sodium, fluoride, iodine, zinc) and water',
    content: String.raw`
<p>Complete your nutrient biochemistry with the six CCEA minerals and hydration:</p>
<ul>
<li><strong>Calcium &amp; Phosphorus:</strong> milk, cheese, yoghurt, calcium-set tofu, fortified soya drinks, canned sardines/salmon eaten with soft bones, kale and white bread (fortified by UK law!). 99% mineralises bones and teeth as <strong>calcium hydroxyapatite</strong> (requiring Vitamin D!); 1% in blood/cells is vital for <strong>blood clotting</strong>, skeletal/cardiac <strong>muscle contraction</strong> and synaptic neurotransmitter release.</li>
<li><strong>Iron:</strong> two forms — well-absorbed (~15–35%) animal <strong>haem iron ($\text{Fe}^{2+}$)</strong> in beef, lamb, liver, sardines vs poorly absorbed (~2–10%) plant <strong>non-haem iron ($\text{Fe}^{3+}$)</strong> in fortified cereal, lentils, kidney beans, dark leafy greens, dried apricots (boosted by Vitamin C; blocked by tea tannins and bran phytates). Forms the oxygen-binding haem group of <strong>haemoglobin</strong> and muscle <strong>myoglobin</strong>; deficiency causes microcytic <strong>iron-deficiency anaemia</strong> (tiredness, pallor, breathlessness, koilonychia spoon nails, impaired child IQ/attention).</li>
<li><strong>Sodium (Salt = sodium chloride; SACN adult max $= 6\text{ g}$ salt / $2.4\text{ g}$ sodium per day; $<1\text{ g}$ salt in infants!):</strong> 75% hidden in processed bread, bacon, ham, cheese, tinned soups, crisps and takeaways! Maintains extracellular osmotic fluid balance and nerve action potentials, but excess sodium retains water, expanding blood volume and driving <strong>hypertension, stroke and heart failure</strong> (balanced partially by fruit/veg <strong>potassium</strong>).</li>
<li><strong>Fluoride, Iodine &amp; Zinc:</strong> <strong>fluoride</strong> (toothpaste, tea, fish, fluoridated water) converts tooth enamel into acid-resistant <em>fluorapatite</em> preventing dental caries; <strong>iodine</strong> (white fish, milk, seaweed) forms thyroid hormone <strong>thyroxine</strong> regulating BMR and fetal brain growth (deficiency = goitre/cretinism); <strong>zinc</strong> (meat, shellfish, pumpkin seeds) drives immune T-cells, taste acuity and wound healing.</li>
<li><strong>Water ($1.5\text{ to }2\text{ L}$ / 6 to 8 glasses daily):</strong> 60–70% of body mass; plasma transport, evaporative sweat cooling, synovial joint/saliva lubrication and renal urea excretion. Even 2% dehydration in frail older adults triggers confusion/delirium, postural hypotension falls, constipation and urinary tract infections!</li>
</ul>` +
    practice(
      'Explain why white wheat flour in the UK is statutorily fortified with calcium, iron, thiamin (B1) and niacin (B3) (and now folic acid), and which Northern Ireland population group benefits particularly from this public-health law.',
      '<p>Milling wholewheat grain into white flour strips away the nutrient-rich outer bran and germ layers. Statutory fortification under UK Bread and Flour Regulations restores iron, thiamin and niacin lost in milling and adds extra calcium (and folic acid) into an everyday staple eaten across all income deciles. Low-income families, children and women of childbearing age in Northern Ireland benefit strongly because cheap sliced white toast/sandwiches automatically deliver baseline protection against anaemia, B-vitamin deficiency, rickets/osteomalacia and neural tube defects without needing expensive supplements.</p>'
    )
  },

  {
    order: 8,
    title: 'Dietary Reference Values (DRVs), the Eatwell Guide and Energy Balance',
    content: String.raw`
<p>How do clinical dietitians translate biochemistry into population benchmarks and plate proportions? Study the normal distribution curve of UK <strong>Dietary Reference Values (DRVs)</strong> alongside the <strong>Eatwell Guide</strong> in the diagram below.</p>` +
    figure(
      'hsc-a27-nutrients-drv-energy.png',
      'Clean 2D textbook diagram showing the Gaussian normal distribution curve of UK DRVs (LRNI at -2 SD 2.5%, EAR at mean 50%, RNI at +2 SD 97.5%) on the left and the 5 proportionally segmented food groups of the UK Eatwell Guide plus SACN targets on the right.',
      'Figure 7.2: UK Dietary Reference Values distribution curve paired with the Eatwell Guide and SACN targets.'
    ) + String.raw`
<h4>Mastering LRNI, EAR, RNI, Safe Intake and Energy Balance</h4>
<ul>
<li><strong>Why EAR ($50\%$) is used for Energy, whereas RNI ($97.5\%$) is used for Protein, Vitamins &amp; Minerals:</strong> if everyone ate at the $+2\text{ SD}$ ($97.5\%$) level for calories, $97.5\%$ of citizens would be in daily <strong>positive energy balance</strong>, causing population-wide obesity! Conversely, eating up to the $97.5\text{th}$ percentile of Vitamin C, iron or calcium adds zero calories and safely covers almost every healthy person's requirement (while habitual intake below <strong>LRNI</strong>, $2.5\%$, carries severe deficiency risk, and <strong>Safe Intake</strong> is set where human data is insufficient for an RNI).</li>
<li><strong>Energy Balance ($\text{TDEE} = \text{BMR} \times \text{PAL}$):</strong> when $\text{Energy Intake} = \text{Expenditure}$, weight stays stable; chronic <em>Intake $>$ Expenditure</em> stores adipose fat; <em>Intake $<$ Expenditure</em> mobilises fat/muscle. <strong>Basal Metabolic Rate (BMR)</strong> is raised by higher lean muscle mass, male sex, child/teen growth, pregnancy/lactation, fever and hyperthyroidism, and lowered by ageing sarcopenia.</li>
</ul>` +
    checkpoint(
      'A 19-year-old student keeps a 7-day weighed food diary and discovers her daily calcium intake is 580 mg (between the teenage female LRNI of 450 mg and RNI of 800 mg). What is the most accurate scientific interpretation of her intake?',
      [
        { label: 'She is guaranteed to suffer severe rickets within two weeks because RNI is the minimum every individual needs', correct: false, feedback: 'Not quite! RNI is set two standard deviations above the mean (covering 97.5% of people), so it exceeds most individuals true personal requirement.' },
        { label: 'Because RNI exceeds most people individual needs, her intake may be adequate for her personally, though falling below RNI means adequacy is uncertain (whereas falling below LRNI of 450 mg would mean very high risk of deficiency)', correct: true, feedback: 'Exactly right! Intakes between EAR/LRNI and RNI are not automatically deficient, though boosting dairy/fortified intake toward 800 mg is wise; habitual intake below LRNI (2.5%) signals high risk.' },
        { label: 'She is consuming dangerously toxic excess calcium', correct: false, feedback: 'Not quite. 580 mg is below the 800 mg RNI.' },
        { label: 'Calcium should be judged against EAR energy kilojoules', correct: false, feedback: 'Not quite. Calcium is a non-energy mineral evaluated in milligrams.' }
      ]
    )
  },

  {
    order: 9,
    title: 'Life-cycle nutrition 1: pre-conception, pregnancy and lactation',
    content: String.raw`
<p>Across Pages 9, 10 and 11, we map nutritional requirements across every stage of the human life cycle. Start with the critical first 1,000 days from pre-conception through breastfeeding:</p>
<ul>
<li><strong>Pre-conception &amp; Pregnancy nutritional priorities:</strong> (1) <strong>$400\text{ }\mu\text{g/day}$ folic acid supplement</strong> ($5\text{ mg}$ if diabetic/BMI $\ge 30$) from pre-conception through Week 12 + dietary folate to close the embryonic neural tube by Day 28 (preventing spina bifida); (2) <strong>$10\text{ }\mu\text{g/day}$ Vitamin D</strong> + dietary calcium for fetal bone/teeth without depleting maternal skeleton; (3) <strong>iron + Vitamin C</strong> to expand maternal blood volume by 50% and lay down the baby's 6-month fetal liver iron store in Trimester 3; (4) <strong>HBV/complemented protein</strong> for placental/fetal growth; (5) <strong>omega-3 DHA</strong> (1–2 portions oily fish/week) for fetal brain/retina; (6) <strong>insoluble fibre + water</strong> against progesterone-slowed constipation; and (7) dispel the <em>"eating for two"</em> myth — SACN adds only <strong>$+0.8\text{ MJ}$ ($+200\text{ kcal/day}$) in the third trimester only</strong>!</li>
<li><strong>Strict pregnancy food-safety exclusions:</strong> liver/pâté/cod-liver oil (teratogenic retinol Vitamin A); Brie, Camembert, soft blue cheeses, unpasteurised dairy &amp; chilled pâté (<strong><em>Listeria monocytogenes</em></strong> miscarriage/stillbirth); raw/rare meat &amp; unwashed soil salad (<em>Toxoplasma gondii</em>); shark/swordfish/marlin (mercury; cap tuna to 2 steaks or 4 medium cans/week); alcohol (FASD); and caffeine capped at <strong>$\le 200\text{ mg/day}$</strong> (~2 mugs instant coffee).</li>
<li><strong>Lactation (breastfeeding):</strong> higher extra energy demand than pregnancy (~$+330\text{ to }400\text{ kcal/day}$), extra HBV protein, elevated <strong>calcium ($1250\text{ mg/day}$ RNI!)</strong> + $10\text{ }\mu\text{g}$ Vitamin D, omega-3 DHA and abundant water ($2.5\text{ L+}$) to replace milk volume.</li>
</ul>` +
    practice(
      String.raw`Explain why a woman planning a pregnancy must begin taking 400 micrograms of folic acid daily BEFORE conception rather than waiting until her first 10-week midwife booking appointment.`,
      String.raw`<p>The embryonic neural tube (which develops into the baby's brain and spinal cord) folds and closes completely between <strong>Days 21 and 28 post-conception</strong>, often before a woman even realises she has missed a menstrual period, and six weeks before a 10-week booking scan! Starting $400\text{ }\mu\text{g/day}$ folic acid at least one month pre-conception ensures maternal red-cell folate levels are optimal during that critical fourth week, preventing neural tube defects such as spina bifida by over 70%.</p>`
    )
  },

  {
    order: 10,
    title: 'Life-cycle nutrition 2: infancy (0–6 months), complementary weaning and early childhood',
    content: String.raw`
<p>Infancy sees the fastest relative growth velocity of life (birthweight doubles by ~5 months and trebles by 12 months!). Master the clinical nutrition of milk feeding, weaning and pre-schoolers:</p>
<ul>
<li><strong>Exclusive breastfeeding ($0\text{ to }6\text{ months}$, WHO/PHA recommendation) vs Infant Formula:</strong> first-days yellowish <strong>colostrum</strong> and mature breastmilk deliver passive immunity via maternal <strong>secretory IgA antibodies</strong>, lactoferrin and lysozyme (slashing gastroenteritis, ear/chest infections, NEC and SIDS, while lowering maternal breast/ovarian cancer risk!), easily digested whey-dominant protein, lipase-assisted fat, low renal solute load, zero prep cost and oxytocic bonding (give breastfed babies $8.5\text{–}10\text{ }\mu\text{g}$ Vitamin D drops from birth!). Where formula-fed, reconstitute whey-based first infant milk fresh using boiled tap water cooled $\le 30\text{ mins}$ (<strong>$\ge 70^\circ\text{C}$</strong> to kill <em>Cronobacter sakazakii</em>), level scoops cleanly (extra scoops cause hypernatraemic dehydration!) and sterilise bottles until 12 months.</li>
<li><strong>Complementary weaning (~6 months; never before 17 weeks / 4 months):</strong> needed because prenatal liver <strong>iron and zinc</strong> stores deplete at 6 months while neuromuscular sitting/head control and gut enzymes mature. Start with smooth iron-rich meat/lentil, vegetable and baby-rice purées, introducing allergenic foods (well-cooked egg, smooth peanut butter) one at a time while continuing breast/formula milk, progressing to mashed/finger foods at 7–9 months and chopped family meals at 12 months. <strong>Strict infant exclusions:</strong> zero added salt (immature kidneys!), zero free sugar, <strong>no honey under 12 months</strong> (<em>Clostridium botulinum</em> infant botulism!), no cow's milk as main drink under 12 months (low iron), no shark/marlin/swordfish, and <strong>no whole nuts under 5 years</strong> (choking!).</li>
<li><strong>Young children (1 to 4 years):</strong> small stomach capacity + high active growth requires <strong>3 small nutrient-dense meals + 2 nutritious snacks</strong> (full-fat dairy until age 2; Vitamin A, C &amp; D drops recommended up to age 5; calm role-modelling rather than battles during toddler <em>food neophobia</em>!).</li>
</ul>` +
    practice(
      'Explain three specific foods or ingredients that must NEVER be given to an 8-month-old infant during weaning, stating the exact clinical hazard for each.',
      '<p>1. <strong>Honey:</strong> can harbour dormant <em>Clostridium botulinum</em> spores which germinate and release neurotoxin inside an infant\'s immature gut flora, causing paralytic <strong>infant botulism</strong>. 2. <strong>Added salt, gravy granules or adult stock cubes:</strong> an 8-month-old\'s immature renal glomeruli cannot excrete excess sodium (<1 g salt/day max), risking hypernatraemia, dehydration and kidney damage. 3. <strong>Whole nuts (or whole uncut grapes):</strong> high risk of tracheal inhalation choking and fatal airway obstruction under age 5.</p>'
    )
  },

  {
    order: 11,
    title: 'Life-cycle nutrition 3: adolescence, adulthood and preventing elder malnutrition',
    content: String.raw`
<p>Study the plotted life-stage Reference Nutrient Intake curves for iron and calcium alongside clinical disorder profiles in the diagram below.</p>` +
    figure(
      'hsc-a27-lifestage-disorders.png',
      'Clean 2D textbook diagram showing plotted UK RNI curves for Iron (highlighting 14.8 mg/day in menstruating females) and Calcium (highlighting adolescent bone peak and 1250 mg/day in lactation), above clinical disorder summaries.',
      'Figure 7.3: UK Reference Nutrient Intakes across life stages paired with clinical nutrition profiles.'
    ) + String.raw`
<h4>Adolescence, Adulthood and Frail Older Age (65+)</h4>
<ul>
<li><strong>Adolescence (11–18):</strong> rapid pubertal growth spurt! Peak energy EAR, HBV protein, <strong>calcium ($1000\text{ mg}$ boys / $800\text{ mg}$ girls) + Vitamin D</strong> to bank ~90% of adult <strong>peak bone mass</strong> before epiphyseal closure, and <strong>iron ($14.8\text{ mg/day}$ RNI in menstruating girls</strong> vs $11.3\text{ mg}$ boys) + Vitamin C to prevent anaemia exam fatigue — threatened by skipping breakfast, energy drinks/fast food and social-media fad dieting.</li>
<li><strong>Adulthood (19–64):</strong> growth stops; maintain healthy BMI ($18.5\text{–}24.9$) and cardioprotective Eatwell targets ($<11\%$ saturates, $<5\%$ free sugars, $\le 6\text{ g}$ salt, $30\text{ g}$ fibre; female iron stays $14.8\text{ mg}$ until menopause, then drops to $8.7\text{ mg}$ matching men!).</li>
<li><strong>Older Adults (65+ &amp; care homes):</strong> sarcopenia lowers <strong>BMR/calorie needs</strong> while micronutrient and protein needs stay high $\rightarrow$ require <strong>nutrient-dense</strong> meals: <strong>$10\text{ }\mu\text{g/day}$ Vitamin D + calcium</strong> (preventing osteoporotic hip fractures), <strong>HBV protein</strong> (pressure-sore healing), <strong>Vitamin $B_{12}$/folate</strong> (atrophic gastritis reduces intrinsic factor), <strong>fibre + 6–8 drinks</strong> (blunted thirst reflex!). Screen for elder undernutrition via <strong>MUST (Malnutrition Universal Screening Tool)</strong> against "tea-and-toast" loneliness, loose dentures, post-stroke dysphagia, arthritic hands, dementia and pension poverty.</li>
</ul>` +
    checkpoint(
      'Why does the UK Reference Nutrient Intake (RNI) for iron drop from 14.8 mg/day in a 35-year-old woman to 8.7 mg/day in a 60-year-old woman?',
      [
        { label: 'Because 60-year-old women no longer use haemoglobin to carry oxygen', correct: false, feedback: 'Not quite. Every human relies on iron-containing haemoglobin throughout life.' },
        { label: 'Because cessation of menstruation after menopause eliminates monthly menstrual blood and iron loss, matching the adult male RNI of 8.7 mg/day', correct: true, feedback: 'Exactly right! Pre-menopausal women require an elevated 14.8 mg/day iron RNI specifically to replace regular menstrual erythrocyte loss; post-menopause, iron losses equal those of adult men.' },
        { label: 'Because excess iron causes lactose intolerance after age 50', correct: false, feedback: 'Not quite. Lactose intolerance stems from reduced intestinal lactase enzyme.' },
        { label: 'Because BMR triples at age 60', correct: false, feedback: 'Not quite. BMR gradually declines with age due to sarcopenia.' }
      ]
    )
  }
];