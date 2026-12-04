/*
 * CCEA A2 Health & Social Care — Unit A2 7: Human Nutrition and Health (2h Exam)
 */
const H = require('./diagram-helpers.cjs');
const { make, box, title2, sub2, panelHeader, wrap, band, line, circle, text, W,
        BLUE, RED, AMBER, GREY, SOFT, GREEN, PURPLE, DARK, TEAL } = H;

function nutrientsDrvEnergy() {
  const [, x] = make();
  title2(x, 'Dietary Reference Values (DRVs), Energy Balance and Nutrient Synergy');
  sub2(x, 'CCEA Unit A2 7: mastering LRNI, EAR and RNI alongside BMR x PAL');

  // Left panel: DRV bell curve plotted accurately
  box(x, 54, 124, 650, 670, { fill: '#eff6ff', stroke: '#93c5fd', lw: 2.5 });
  text(x, 'Normal distribution of nutrient requirements (DRVs)', 379, 160, { size: 20, bold: true, color: BLUE });

  box(x, 80, 190, 598, 300, { fill: '#ffffff', stroke: '#bfdbfe', lw: 1.5 });
  const cx = 379, baseY = 434, peakH = 196, sd = 88;
  // Bell curve path
  x.beginPath();
  for (let px = 110; px <= 648; px += 4) {
    const z = (px - cx) / sd;
    const py = baseY - peakH * Math.exp(-0.5 * z * z);
    if (px === 110) x.moveTo(px, py); else x.lineTo(px, py);
  }
  x.strokeStyle = BLUE;
  x.lineWidth = 4;
  x.stroke();
  line(x, 104, baseY, 654, baseY, { color: DARK, lw: 2.5 });

  // Vertical markers at -2 SD (LRNI), Mean (EAR), +2 SD (RNI)
  const marks = [
    [cx - 2 * sd, 'LRNI (-2 SD)', '2.5% met', RED],
    [cx, 'EAR (Mean)', '50% met', AMBER],
    [cx + 2 * sd, 'RNI (+2 SD)', '97.5% met', GREEN],
  ];
  marks.forEach(m => {
    const z = (m[0] - cx) / sd;
    const py = baseY - peakH * Math.exp(-0.5 * z * z);
    line(x, m[0], baseY, m[0], py, { color: m[3], lw: 3, dash: [6, 5] });
    circle(x, m[0], py, 6, { fill: m[3], stroke: '#fff', lw: 2 });
    text(x, m[1], m[0], baseY + 22, { size: 14, bold: true, color: m[3] });
    text(x, m[2], m[0], baseY + 42, { size: 13, color: SOFT });
  });

  wrap(x, 'LRNI (Lower Reference Nutrient Intake): enough for only the 2.5% with lowest needs; habitual intake below LRNI carries high deficiency risk.\nEAR (Estimated Average Requirement): meets 50% of a group; used mainly for ENERGY so half the population does not become obese.\nRNI (Reference Nutrient Intake): meets 97.5% of a healthy group; used for protein, vitamins and minerals (exceeds most individuals actual minimum!).',
    86, 672, 514, { size: 14.5, lh: 22 });

  // Right panel: Energy Balance (BMR vs PAL) + Nutrient Synergy
  box(x, 744, 124, 650, 670, { fill: '#f0fdf4', stroke: '#86efac', lw: 2.5 });
  text(x, 'Energy balance (BMR vs PAL) & micronutrient interactions', 1069, 160, { size: 20, bold: true, color: GREEN });

  box(x, 770, 190, 598, 274, { fill: '#ffffff', stroke: '#bbf7d0', lw: 1.5 });
  text(x, 'Total Daily Energy Expenditure = BMR x PAL', 1069, 222, { size: 18, bold: true, color: DARK });
  wrap(x, 'Basal Metabolic Rate (BMR): minimum energy needed at complete physical and digestive rest to sustain vital organs (heartbeat, breathing, cell repair, core temperature). Higher in males, younger people, taller/muscular builds, fever, pregnancy and hyperthyroidism.\nPhysical Activity Level (PAL): ratio of total daily energy expenditure to BMR (such as 1.4 sedentary office worker vs 1.9 construction worker).\nPositive balance (intake > expenditure) -> adipose storage/obesity; Negative balance -> glycogen & fat/muscle loss.',
    790, 1348, 254, { size: 14.5, lh: 21 });

  box(x, 770, 484, 598, 286, { fill: '#ffffff', stroke: '#bbf7d0', lw: 1.5 });
  text(x, 'High-yield nutrient absorption pairs for A2 7', 1069, 514, { size: 18, bold: true, color: TEAL });
  wrap(x, '1. Vitamin C + Non-haem Iron (Fe3+ -> Fe2+): orange juice/peppers taken with fortified cereal or spinach dramatically boost intestinal iron absorption, whereas tea tannins and bran phytates inhibit it.\n2. Vitamin D + Calcium & Phosphorus: cholecalciferol promotes active gut calcium uptake for peak bone mineralisation, preventing rickets in children and osteomalacia/osteoporosis in adults.\n3. Protein Complementation: combining LBV plant proteins (such as beans on wholemeal toast or lentils with rice) supplies all essential amino acids for vegans.',
    790, 1348, 546, { size: 14.5, lh: 21 });

  band(x, 822, 220, 'CCEA Eatwell Guide & SACN headline targets to memorise',
    'Carbohydrates ~50% food energy (free sugars <5% energy; adult fibre 30g/day); Total fat <35% energy (saturated fat <11%); Salt <6g/day for adults (much lower for infants/children); at least 5 portions (400g) varied fruit & vegetables daily; 2 portions of fish per week (1 oily, rich in omega-3).',
    { fill: '#fffbeb', stroke: '#fde68a', headColor: AMBER });
  return { file: 'hsc-a27-nutrients-drv-energy.png' };
}

function lifestageDisorders() {
  const [, x] = make();
  title2(x, 'Life-stage nutrition and diet-related clinical disorders');
  sub2(x, 'Matching exact nutrients to physiological mechanisms and distinguishing clinical symptom profiles');

  // Top row: 4 key life-stage boxes
  const cols4 = [54, 396, 738, 1080], PW4 = 314, PY = 122, PH4 = 294;
  const stages = [
    ['Pregnancy', PURPLE,
      'Folic acid (400 mcg pre-conception to wk 12): closes fetal neural tube, preventing spina bifida.\nIron + Vit C: expanding maternal blood volume & fetal liver stores.\nAvoid: Vit A/liver (teratogenic), soft mould/blue cheese & pate (Listeria), alcohol.'],
    ['Infancy & Weaning', BLUE,
      '0 to 6 months: exclusive breastmilk (IgA antibodies, whey protein) or infant formula.\nAround 6 months: complementary weaning because fetal iron stores deplete.\nAvoid: cow milk as main drink <1 yr, added salt (immature kidneys), honey <1 yr (botulism), whole nuts <5 yr.'],
    ['Adolescence', TEAL,
      'Rapid pubertal growth spurt requires high energy, HBV/complemented protein and zinc.\nCalcium + Vitamin D: lay down ~90% of peak bone mass before early twenties.\nIron: menstruating females face elevated risk of iron-deficiency anaemia (fatigue, pallor).'],
    ['Older Adults (65+)', GREEN,
      'BMR falls as lean muscle drops (sarcopenia), requiring nutrient-dense rather than calorie-dense meals.\nVit D (10 mcg/day supplement) + Calcium prevent osteoporotic hip fractures; B12, NSP fibre + fluids prevent constipation/confusion; MUST screening spots malnutrition.'],
  ];
  stages.forEach((s, i) => {
    const px = cols4[i];
    box(x, px, PY, PW4, PH4, { fill: '#f8fafc', stroke: s[1], lw: 2 });
    panelHeader(x, px + 12, PY + 34, i + 1, s[0], s[1], 18);
    wrap(x, s[2], px + 16, px + PW4 - 16, PY + 72, { size: 13.8, lh: 19.5 });
  });

  // Middle row: Two high-contrast clinical distinction cards
  box(x, 54, 442, 650, 352, { fill: '#fef2f2', stroke: '#fca5a5', lw: 2 });
  text(x, 'Food Allergy vs Coeliac Disease vs Lactose Intolerance', 379, 474, { size: 18.5, bold: true, color: RED });
  wrap(x, '1. IgE Food Allergy (peanuts, tree nuts, shellfish, milk, egg): rapid immune histamine release within minutes causing urticaria, facial angioedema, wheeze and life-threatening anaphylaxis; requires strict allergen avoidance, Natasha Law labelling and adrenaline auto-injector (EpiPen).\n2. Coeliac Disease: autoimmune reaction to gliadin (gluten in wheat, barley, rye) flattening small-intestine villi (villous atrophy), causing malabsorption, steatorrhoea, anaemia, weight loss and osteoporosis; lifelong strict gluten-free diet.\n3. Lactose Intolerance: non-immune deficiency of intestinal lactase enzyme; undigested milk sugar ferments in colon causing bloating, cramps and osmotic diarrhoea; managed with lactose-free/fortified plant alternatives.',
    78, 680, 506, { size: 14, lh: 20 });

  box(x, 744, 442, 650, 352, { fill: '#f5f3ff', stroke: '#c4b5fd', lw: 2 });
  text(x, 'Anorexia Nervosa vs Bulimia Nervosa (CCEA distinction)', 1069, 474, { size: 18.5, bold: true, color: PURPLE });
  wrap(x, '1. Anorexia Nervosa: severe energy restriction, intense fear of weight gain, distorted body image and clinically low BMI (<17.5 in adults). Physical signs: bradycardia, hypotension, lanugo hair, amenorrhoea, hypothermia, electrolyte arrhythmia risk and osteoporosis.\n2. Bulimia Nervosa: recurrent episodes of rapid binge eating with loss of control followed by compensatory purging (self-induced vomiting, laxatives, fasting); BMI often stays in the normal or slightly overweight range, masking illness! Physical signs: dental enamel erosion from gastric acid, swollen parotid glands, Russell sign (knuckle calluses) and dangerous hypokalaemia (low potassium).',
    768, 1370, 506, { size: 14, lh: 20 });

  band(x, 820, 222, 'How to secure full marks on life-stage and disorder questions in Unit A2 7',
    'Never write "eat a balanced diet with vitamins". Always state the THREE-PART chain in one sentence: [Named group/condition] -> [Specific nutrient or food source] -> [Exact physiological reason], such as "Menstruating adolescent girls require haem iron from red meat paired with vitamin C to synthesise haemoglobin and replace menstrual blood loss."',
    { fill: '#eff6ff', stroke: '#93c5fd', headColor: BLUE });
  return { file: 'hsc-a27-lifestage-disorders.png' };
}

function foodSafety4Cs() {
  const [, x] = make();
  title2(x, 'Food preparation, handling and safety in care settings');
  sub2(x, 'Critical control temperatures, the FSA 4Cs and high-risk foodborne pathogens');

  // Left: Critical Temperature Ladder
  box(x, 54, 124, 456, 670, { fill: '#f8fafc', stroke: '#cbd5e1', lw: 2 });
  text(x, 'Critical temperature control ladder', 282, 160, { size: 20, bold: true, color: DARK });

  const temps = [
    ['100 C', 'Boiling water: kills vegetative bacteria (some bacterial spores survive).', RED, '#fee2e2'],
    ['>= 75 C', 'Core cooking & reheating target (for at least 30s; 75 C in NI/Scotland FSA guidance): destroys Salmonella, E. coli & Listeria.', RED, '#ffedd5'],
    ['>= 63 C', 'Hot-holding minimum on hospital/care-home trolleys.', AMBER, '#fef3c7'],
    ['5 C to 63 C', 'THE DANGER ZONE: rapid binary fission of bacteria (optimum 37 C human body temp). Limit time here!', RED, '#fecaca'],
    ['0 C to 5 C', 'Refrigerator storage: slows bacterial multiplication sharply (note: Listeria can still grow slowly!).', BLUE, '#dbeafe'],
    ['<= -18 C', 'Deep-freeze storage: bacteria dormant (not killed; resume multiplying if thawed in danger zone).', PURPLE, '#ede9fe'],
  ];
  let ty = 194;
  temps.forEach(t => {
    box(x, 76, ty, 412, 92, { fill: t[3], stroke: t[2], lw: 2 });
    text(x, t[0], 138, ty + 46, { size: 17, bold: true, color: t[2] });
    wrap(x, t[1], 202, 474, ty + 24, { size: 13.5, lh: 18.5, color: DARK });
    ty += 98;
  });

  // Top-right: FSA 4Cs
  box(x, 536, 124, 858, 304, { fill: '#ecfdf5', stroke: '#86efac', lw: 2 });
  text(x, 'The Food Standards Agency "4Cs" in care kitchens', 965, 158, { size: 20, bold: true, color: GREEN });
  const fourCs = [
    ['1. Cleaning', 'Wash hands with warm soapy water (20s; alcohol gel does NOT kill norovirus), sanitise food-contact surfaces (BS EN 1276) and clean as you go.'],
    ['2. Cooking', 'Cook poultry, minced/rolled meat and reheated meals thoroughly to >=75 C core temperature verified with a sanitised digital probe thermometer.'],
    ['3. Chilling', 'Cool cooked food within 90 minutes, keep fridges at 0 to 5 C with daily temperature logs, and strictly obey legal Use-By dates (safety) vs Best-Before (quality).'],
    ['4. Cross-contamination', 'Store raw meat on bottom fridge shelf below ready-to-eat food; use colour-coded boards (Red raw meat, Blue raw fish, Yellow cooked meat, Green salad/fruit, White bakery/dairy, Brown veg).'],
  ];
  fourCs.forEach((c, i) => {
    const px = i % 2 === 0 ? 558 : 976;
    const py = i < 2 ? 186 : 304;
    box(x, px, py, 396, 108, { fill: '#ffffff', stroke: '#bbf7d0', lw: 1.5 });
    text(x, c[0], px + 16, py + 24, { size: 16, bold: true, color: GREEN, align: 'left' });
    wrap(x, c[1], px + 16, px + 380, py + 48, { size: 13, lh: 17.5 });
  });

  // Bottom-right: Key Foodborne Pathogens table
  box(x, 536, 448, 858, 346, { fill: '#eff6ff', stroke: '#93c5fd', lw: 2 });
  text(x, 'Five high-yield foodborne pathogens for Unit A2 7', 965, 480, { size: 20, bold: true, color: BLUE });
  const bugs = [
    ['Salmonella & Campylobacter:', 'Raw/undercooked poultry, raw eggs, unpasteurised milk. Fever, severe abdominal cramps, diarrhoea & vomiting (12 to 72 hrs).'],
    ['Escherichia coli O157:', 'Undercooked beef burgers, unwashed salad, raw milk. Bloody diarrhoea; risks fatal Haemolytic Uraemic Syndrome (kidney failure) in young children & frail older adults.'],
    ['Listeria monocytogenes:', 'Soft mould-ripened/blue cheeses, pate, pre-packed sandwiches, smoked fish; grows at 0 to 5 C! Causes miscarriage/stillbirth in pregnancy and meningitis in immunocompromised patients.'],
    ['Staphylococcus aureus:', 'Food handlers skin cuts, nose/throat droplets on cold ham/cream cakes; rapid heat-stable toxin vomiting within 1 to 6 hours (cover cuts with blue waterproof plasters!).'],
    ['Bacillus cereus:', 'Spore-forming bacterium in cooked rice left cooling at room temperature; reheating does not destroy emetic toxin -> rapid vomiting within 1 to 5 hours.'],
  ];
  let by = 508;
  bugs.forEach(b => {
    wrap(x, b[0] + ' ' + b[1], 560, 1372, by, { size: 13.6, lh: 18.5 });
    by += 54;
  });

  band(x, 822, 220, 'Statutory framework: Food Safety (NI) Order 1991 and HACCP',
    'Residential nursing homes, hospital kitchens and day nurseries are registered food businesses inspected by local Council Environmental Health Officers. They must operate Hazard Analysis and Critical Control Points (HACCP), train staff in food hygiene, log fridge/probe temperatures, exclude staff for 48 hours after vomiting/diarrhoea, and declare all 14 statutory allergens.',
    { fill: '#fffbeb', stroke: '#fde68a', headColor: AMBER });
  return { file: 'hsc-a27-food-safety-4cs.png' };
}

(async () => {
  const done = await H.run([nutrientsDrvEnergy, lifestageDisorders, foodSafety4Cs]);
  console.log('L7 diagrams:', done);
})();