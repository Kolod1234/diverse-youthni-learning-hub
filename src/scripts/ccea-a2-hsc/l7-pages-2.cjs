/*
 * CCEA A2 Health & Social Care - Unit A2 7: Human Nutrition and Health
 * Pages 12 to 22 of 22. Diet-related disorders, Allergies/Coeliac/Lactose Intolerance,
 * Anorexia vs Bulimia, Socio-economic & Religious food choice, Food Safety (4Cs, Temps,
 * Pathogens, HACCP, EHOs, Nutrient preservation), NI campus stem, 18-mark essay, practice & recap.
 */
const { checkpoint, figure, callout, practice, details } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 12,
    title: 'Diet-related disorders 1: obesity, Type 2 diabetes, hypertension and CVD',
    content: String.raw`
<p>Across Pages 12 and 13, master the exact causal mechanisms and clinical dietetic management of every diet-related disorder named in CCEA Unit A2 7. Start with the metabolic and cardiovascular cluster:</p>
<ul>
<li><strong>Overweight &amp; Obesity ($\text{BMI} = \text{mass [kg]} / \text{height [m]}^2$; overweight $25\text{–}29.9$, obese $\ge 30$; visceral waist risk $>94\text{ cm}$ men, $>80\text{ cm}$ women):</strong> driven by chronic <strong>positive energy balance</strong> (calorie-dense $37\text{ kJ/g}$ fried takeaways, ultra-processed snacks, sugary drinks + low PAL). Central visceral adipose tissue secretes inflammatory cytokines, driving insulin resistance (Type 2 diabetes), hypertension, dyslipidaemia/CHD, stroke, knee/hip osteoarthritis, obstructive sleep apnoea, gallstones, infertility and bowel/breast/endometrial cancers.</li>
<li><strong>Type 2 Diabetes Mellitus:</strong> strongly linked to visceral obesity; skeletal muscle and liver cells become <strong>insulin-resistant</strong> while pancreatic beta-cell insulin output tires, leaving chronic hyperglycaemia ($\text{HbA1c} \ge 48\text{ mmol/mol}$). Uncontrolled glucose damages microvessels (<strong>retinopathy</strong> blindness, <strong>nephropathy</strong> renal dialysis, <strong>peripheral neuropathy</strong> diabetic foot ulcers/amputation) and macrovessels (doubling MI/stroke risk!). Dietetic care: $5\text{–}10\%$ weight loss (can induce remission!), high-soluble-fibre low-glycaemic wholegrain carbs, cutting free sugars/saturates, oily fish and regular exercise.</li>
<li><strong>Hypertension &amp; Cardiovascular Disease (CHD / Stroke):</strong> excess dietary <strong>sodium</strong> ($>6\text{ g}$ salt/day) draws water osmotically into plasma, expanding blood volume and arterial pressure ($\ge 140/90\text{ mmHg}$), shearing endothelium; simultaneously, high <strong>saturated/trans fats</strong> raise hepatic <strong>LDL cholesterol</strong> forming coronary/cerebral atheroma. Dietetic care: cardioprotective Mediterranean diet rich in potassium fruit/veg, oat beta-glucan soluble fibre, monounsaturated olive/rapeseed oil, twice-weekly omega-3 oily fish and herbs instead of salt.</li>
</ul>` +
    practice(
      'Explain the physiological link between a diet habitually high in processed salty foods and an increased risk of both ischaemic and haemorrhagic stroke.',
      '<p>Processed meats, tinned soups, crisps and ready meals deliver high sodium chloride. Elevated plasma sodium raises blood osmolarity, triggering hypothalamic thirst and pituitary ADH renal water retention; the resulting expansion in blood volume increases hydrostatic pressure on cerebral arterial walls (<strong>hypertension</strong>). Chronic high pressure both injures arterial endothelium — accelerating carotid/cerebral atheroma and clot blockage (<strong>ischaemic stroke</strong>) — and weakens thin brain arterioles until one ruptures into brain tissue (<strong>haemorrhagic stroke</strong>).</p>'
    )
  },

  {
    order: 13,
    title: 'Diet-related disorders 2: osteoporosis, anaemias, rickets/osteomalacia and dental caries',
    content: String.raw`
<p>Completing diet-related deficiency and structural disorders, link each condition to its exact micronutrient pathway:</p>
<ul>
<li><strong>Osteoporosis ("porous brittle bones"):</strong> inadequate childhood/adolescent <strong>calcium + Vitamin D</strong> (leaving a low peak bone bank before age 25), anorexia-induced low oestrogen, immobility, smoking or excess alcohol, compounded after menopause when falling <strong>oestrogen</strong> accelerates osteoclast bone breakdown past osteoblast repair. Bones lose trabecular density silently until a minor trip causes a Colles' wrist fracture, vertebral compression kyphosis ("dowager's hump") or disabling <strong>neck-of-femur hip fracture</strong> (diagnosed via DEXA bone-density scan; managed via calcium, $10\text{ }\mu\text{g}$ Vitamin D, weight-bearing exercise and bisphosphonates).</li>
<li><strong>Rickets (children) &amp; Osteomalacia (adults):</strong> severe <strong>Vitamin D</strong> (or calcium) deficiency preventing mineralisation of newly laid osteoid matrix — soft bowed weight-bearing legs in toddlers; diffuse bone pain and waddling muscle weakness in housebound/veiled adults.</li>
<li><strong>Iron-Deficiency Anaemia vs Megaloblastic/Pernicious Anaemia:</strong> low dietary iron/Vitamin C (or heavy menstruation, pregnancy, occult GI/coeliac loss) impairs haemoglobin synthesis $\rightarrow$ small pale red cells, fatigue, pallor, breathlessness and poor concentration. Contrast with <strong>folate/$B_{12}$ deficiency</strong> causing enlarged immature red cells (<em>pernicious anaemia</em> adds neurological pins-and-needles when gastric intrinsic factor or vegan $B_{12}$ is absent!).</li>
<li><strong>Dental Caries (tooth decay):</strong> oral plaque bacteria (<em>Streptococcus mutans</em>) ferment <strong>frequent free sugars</strong> into lactic acid, dropping plaque $\text{pH} < 5.5$ to demineralise enamel into painful cavities and abscesses — prevented by restricting sugary items strictly to mealtimes, drinking only plain water/milk between meals, and brushing twice daily with $1350\text{–}1500\text{ ppm}$ fluoride toothpaste (spit, don't rinse!).</li>
</ul>` +
    checkpoint(
      'Why does sipping a sugary fizzy drink slowly over three hours cause far worse dental caries than drinking the exact same sugar content once alongside dinner?',
      [
        { label: 'Because saliva stops flowing completely during dinner', correct: false, feedback: 'Not quite! Chewing a meal actually stimulates alkaline saliva flow, buffering acid faster.' },
        { label: 'Because every sip feeds Streptococcus mutans plaque bacteria a fresh acid attack (dropping enamel pH below the critical 5.5 demineralisation threshold for 20–30 minutes each time), giving saliva zero recovery window to remineralise enamel', correct: true, feedback: 'Exactly right! Frequency of free-sugar exposure drives caries even more strongly than total quantity because repeated Stephan-curve acid drops prevent salivary calcium/fluoride remineralisation.' },
        { label: 'Because fizzy drinks contain gluten that attacks tooth roots', correct: false, feedback: 'Not quite. Carbonated drinks contain zero gluten; sucrose/phosphoric acid demineralise enamel.' },
        { label: 'Because fluoride toothpaste dissolves if used at night', correct: false, feedback: 'Not quite. Brushing last thing at night with fluoride toothpaste protects enamel while night-time saliva flow is low.' }
      ]
    )
  },

  {
    order: 14,
    title: 'Adverse food reactions: IgE food allergy, autoimmune Coeliac disease and lactose intolerance',
    content: String.raw`
<p>Never muddle an immune food allergy, autoimmune coeliac disease and an enzymatic food intolerance in an exam! Study the healthy small-intestine villi versus coeliac villous atrophy and clinical reaction comparison below.</p>` +
    figure(
      'hsc-a27-coeliac-villi.png',
      'Clean 2D textbook diagram comparing healthy finger-like small-intestine villi on the left with flattened autoimmune villous atrophy in Coeliac disease on the right, alongside clinical distinctions between IgE food allergy and enzymatic lactose intolerance.',
      'Figure 7.4: Healthy intestinal villi contrasted with autoimmune villous atrophy in Coeliac disease, IgE allergy and lactose intolerance.'
    ) + String.raw`
<h4>Three distinct clinical mechanisms and catering rules</h4>
<ul>
<li><strong>1. IgE-mediated Food Allergy</strong> (peanuts, tree nuts, milk protein, egg, fish, crustaceans, sesame, soya — part of the <strong>14 legal UK allergens</strong>): immune sensitization coats mast cells with specific <strong>IgE antibodies</strong>; trace exposure triggers explosive <strong>histamine</strong> degranulation within seconds/minutes — urticaria hives, facial/laryngeal angioedema swelling, wheeze and hypotensive <strong>anaphylactic shock</strong>. Emergency care: intramuscular thigh <strong>adrenaline auto-injector (EpiPen/Jext)</strong> + 999! Legal catering rule: <em>Food Information Regulations 2014</em> + <strong>Natasha's Law (2021)</strong> requiring full ingredient and bolded 14-allergen labels on all Prepacked for Direct Sale (PPDS) sandwiches/cakes.</li>
<li><strong>2. Coeliac Disease (~1% of NI population):</strong> T-cell <strong>autoimmune disease</strong> triggered by <strong>gluten</strong> protein in <strong>wheat, barley and rye</strong> (plus cross-contaminated oats). Autoimmune inflammation flattens absorptive small-intestine <strong>villi (villous atrophy)</strong>, causing severe <strong>malabsorption</strong>: chronic diarrhoea/pale fatty steatorrhoea, abdominal distension, faltering child growth, iron/folate anaemia and secondary osteoporosis! Diagnosed via serum tTG antibodies + endoscopic duodenal biopsy (keep eating gluten before biopsy!); treated by a <strong>strict lifelong 100% gluten-free diet</strong> using separate purple prep boards/toasters so villi regenerate fully.</li>
<li><strong>3. Lactose Intolerance:</strong> <strong>non-immune enzyme deficiency</strong> of brush-border <strong>lactase</strong>; undigested milk sugar (lactose) draws water into the colon where bacteria ferment it into gas/acids (bloating, cramps, diarrhoea — never anaphylaxis!). Managed with lactase-treated lactose-free dairy, mature Cheddar (naturally trace lactose) and <strong>calcium + Vitamin D + $B_{12}$ fortified soya/oat drinks</strong>.</li>
</ul>` +
    checkpoint(
      'Why is untreated Coeliac Disease classified as an autoimmune malabsorption disorder rather than a simple digestive intolerance like lactose intolerance, and why does it frequently cause both anaemia and osteoporosis?',
      [
        { label: 'Because gluten triggers immediate histamine anaphylaxis requiring an EpiPen within two minutes', correct: false, feedback: 'Not quite. Rapid histamine anaphylaxis is an IgE wheat allergy, whereas coeliac disease is a chronic T-cell autoimmune reaction.' },
        { label: 'Because immune attack against gluten flattens the small-intestine villi (villous atrophy), shrinking absorptive surface area so iron, folate, calcium and fat-soluble Vitamin D cannot be absorbed into the blood', correct: true, feedback: 'Exactly right! Unlike lactase enzyme deficiency, coeliac villous atrophy damages the intestinal mucosa itself, impairing iron/folate absorption (anaemia) and calcium/Vitamin D absorption (osteoporosis).' },
        { label: 'Because coeliac patients are allergic to dairy lactose', correct: false, feedback: 'Not quite. Coeliac disease is triggered by gluten in wheat, barley and rye.' },
        { label: 'Because coeliac disease only affects tooth enamel', correct: false, feedback: 'Not quite. Gastric acid enamel erosion is a classic sign of bulimia nervosa vomiting.' }
      ]
    )
  },

  {
    order: 15,
    title: 'Eating disorders: comparing Anorexia Nervosa and Bulimia Nervosa',
    content: String.raw`
<p>Both <strong>Anorexia Nervosa</strong> and <strong>Bulimia Nervosa</strong> are serious psychiatric disorders carrying the highest mortality of any mental illness (from cardiac arrest and suicide), arising from interacting perfectionist/low-esteem cognitive schemas, trauma/control needs, genetic vulnerability and thin-ideal social media pressures. Contrast their clinical profiles carefully:</p>
<ul>
<li><strong>Anorexia Nervosa:</strong> relentless deliberate restriction of energy intake, intense fear of gaining weight, severe body-image distortion (seeing fatness despite emaciation) and clinically low weight ($\text{BMI} < 17.5$ in adults). <em>Physical signs:</em> starvation bradycardia ($<50\text{ bpm}$), hypotension/fainting, hypothermia and fine downy <strong>lanugo hair</strong> conserving body heat, dry yellow-tinged skin, loss of menstruation (<strong>amenorrhoea</strong> $\rightarrow$ oestrogen collapse $\rightarrow$ early irreversible <strong>osteoporosis</strong>!), wasting of skeletal and cardiac muscle, and anaemia. <em>MDT Care:</em> HSC Specialist Eating Disorder Service (CAMHS/Adult), carefully monitored gradual medical refeeding (guarding against fatal <strong>refeeding syndrome</strong> hypophosphataemia!), calcium/Vitamin D, Maudsley Family Therapy (under-18s) and CBT-ED.</li>
<li><strong>Bulimia Nervosa:</strong> recurrent secret episodes of rapid, out-of-control <strong>binge eating</strong> followed by shame and compensatory <strong>purging</strong> (self-induced vomiting, laxative/diuretic abuse or fasting). Crucially, body weight usually remains <strong>normal or slightly overweight</strong>, allowing sufferers to hide bulimia for years! <em>Physical signs:</em> stomach hydrochloric acid eroding inner <strong>palatal tooth enamel</strong>, painless chipmunk-like swelling of salivary <strong>parotid glands</strong>, scarred knuckle calluses from inducing gagging (<strong>Russell's sign</strong>), oesophageal tears, and dangerous <strong>hypokalaemia</strong> (potassium depletion triggering fatal cardiac arrhythmias!). <em>Care:</em> electrolyte stabilisation, structured regular 3-meals-plus-snacks meal plans breaking the starve-binge-purge cycle, CBT-ED and fluoxetine (high-dose SSRI).</li>
</ul>` +
    practice(
      String.raw`Explain (a) why a dentist is often the first healthcare professional to spot hidden Bulimia Nervosa in a normal-weight 20-year-old, and (b) what "refeeding syndrome" is when treating severe Anorexia Nervosa.`,
      String.raw`<p>(a) Because people with bulimia nervosa usually maintain a normal BMI, GPs and relatives may notice nothing outwardly; however, repeated self-induced vomiting bathes the palatal (lingual) surfaces of upper front teeth in strong gastric hydrochloric acid ($\text{pH } 1.5\text{–}2$), causing smooth perimolysis enamel erosion alongside swollen parotid salivary glands that a dentist recognises immediately during a routine check-up. (b) If a severely starved anorexia patient is suddenly fed large high-carbohydrate meals too fast, an abrupt surge in pancreatic insulin drives phosphate, potassium and magnesium rapidly out of blood plasma into cells, causing potentially fatal cardiac failure and seizures (<strong>refeeding syndrome</strong>), which is why specialist dietitians increase kilojoules gradually while checking daily blood electrolytes and giving thiamin ($B_1$).</p>`
    )
  },

  {
    order: 16,
    title: 'Influences on food choice 1: income, food/fuel poverty, geography and marketing',
    content: String.raw`
<p>Section 5 of Unit A2 7 examines why real-world Northern Ireland diets often diverge sharply from the Eatwell Guide. Analyse socio-economic, practical and commercial drivers first:</p>
<ul>
<li><strong>Household income, food poverty &amp; the "nutrition paradox":</strong> fresh salmon, lean steak, berries and nuts cost roughly three times more per $1000\text{ kJ}$ than cheap white bread, instant noodles, sausages and biscuits. Low-income families sensibly buy filling, calorie-dense foods children are guaranteed not to waste (avoiding costly rejected broccoli!), simultaneously raising <strong>obesity AND micronutrient deficiency</strong> risk.</li>
<li><strong>Fuel poverty &amp; kitchen equipment ("heat or eat"):</strong> high prepayment gas/electricity tariffs deter running an electric oven for 90 minutes to roast meat/vegetables, pushing households living in temporary B&amp;B or bedsit accommodation toward kettle/toaster/microwave convenience foods (addressed via community slow-cooker/air-fryer classes, <strong>Healthy Start</strong> cards, <strong>Free School Meals</strong> and social supermarkets).</li>
<li><strong>Geography &amp; transport ("food deserts"):</strong> rural pensioners without a car or low-income estates without a major supermarket rely on dearer local convenience shops with limited fresh produce.</li>
<li><strong>Time scarcity, cooking skills &amp; HFSS marketing:</strong> long shift patterns and lost school/home scratch-cooking confidence boost Deliveroo/Just Eat takeaway frequency, while child-targeted influencer ads, sweet-aisle pester power and multi-buy promotions push High Fat, Salt and Sugar (HFSS) snacks — countered partially by front-of-pack <strong>FSA Red/Amber/Green traffic-light nutrition labels</strong>!</li>
</ul>` +
    checkpoint(
      'What is meant by the socio-economic "nutrition paradox" observed in deprived wards of Northern Ireland?',
      [
        { label: 'Affluent households suffer higher rates of scurvy and rickets than low-income households', correct: false, feedback: 'Not quite. Epidemiological surveys show higher micronutrient sufficiency in affluent deciles.' },
        { label: 'Low-income households experience elevated rates of calorie excess/obesity AND micronutrient undernutrition (such as iron anaemia and low folate/Vitamin C) simultaneously because ultra-processed foods are cheap and energy-dense yet nutrient-poor', correct: true, feedback: 'Exactly right! Cheap refined fats and sugars supply abundant kilojoules to stave off hunger on a tight budget while lacking iron, folate, Vitamin C and fibre.' },
        { label: 'Eating more vegetables causes instant weight gain', correct: false, feedback: 'Not quite. Non-starchy vegetables have very low energy density and high fibre satiety.' },
        { label: 'Supermarkets charge three times more for biscuits than fresh wild salmon', correct: false, feedback: 'Not quite. Per kilojoule of energy, fresh fish and fruit cost substantially more than biscuits.' }
      ]
    )
  },

  {
    order: 17,
    title: 'Influences on food choice 2: cultural, religious and ethical dietary rules in care',
    content: String.raw`
<p>Delivering dignified, anti-discriminatory care (<em>Section 75</em> &amp; NISCC standards) across Northern Ireland hospitals, nurseries, schools and nursing homes requires accurate knowledge of religious and ethical food rules — plus how to prevent nutrient gaps in restrictive diets:</p>
<ul>
<li><strong>Islam:</strong> meat must be <strong>Halal</strong> (blessed slaughter, blood drained); <strong>pork, bacon, ham, pork gelatine/lard and alcohol</strong> are strictly forbidden (<em>Haram</em>). During the lunar month of <strong>Ramadan</strong>, healthy post-pubertal Muslims fast completely from dawn to sunset (exempting frail ill patients, pregnant/lactating women and young children, though Type 1/2 diabetics choosing to fast require proactive GP medication review to avoid hypoglycaemia!).</li>
<li><strong>Judaism:</strong> <strong>Kosher</strong> laws forbid pork and all shellfish (prawns, crab), require Kosher-certified meat, and strictly prohibit cooking, serving or washing <strong>meat and dairy together</strong> (kosher hospital meals arrive double-wrapped with disposable cutlery!).</li>
<li><strong>Hinduism, Sikhism, Buddhism &amp; Rastafarianism:</strong> devout Hindus revere cattle and strictly exclude <strong>beef</strong> (many are lifelong lacto-vegetarians avoiding eggs and animal rennet in cheese!); many Sikhs avoid beef and Halal/Kosher ritual meat; many Buddhists practise vegetarianism (ahimsa non-harm); Rastafarians follow a natural plant-based <strong>Ital</strong> diet free from pork and artificial preservatives.</li>
<li><strong>Ethical, environmental &amp; health vegetarianism/veganism:</strong> <em>lacto-ovo vegetarians</em> exclude meat/fish/poultry (watch non-haem iron + Vitamin C &amp; plant omega-3); <strong>strict vegans</strong> exclude <em>all</em> animal flesh, dairy, eggs and honey (catering must actively supply <strong>fortified Vitamin $B_{12}$, calcium, iodine, Vitamin D and complemented/soya HBV protein</strong>!).</li>
</ul>` +
    practice(
      'A hospital ward in Belfast admits two patients: Mrs Kaur (a strict lacto-vegetarian Hindu aged 72 recovering from hip surgery) and Mr Nowak (a 28-year-old ethical vegan). Identify two shared nutrient risks and one specific difference in their dietary needs that hospital catering and dietitians must plan for.',
      '<p><strong>Two shared nutrient risks:</strong> Because both exclude red meat, poultry and fish, both rely on less-absorbable plant <strong>non-haem iron</strong> (requiring Vitamin C pairings to support post-surgical haemoglobin recovery) and plant sources of <strong>zinc and omega-3 ALA</strong>, alongside adequate complemented or soya HBV protein for surgical wound and bone healing. <strong>Key clinical difference:</strong> As a lacto-vegetarian, Mrs Kaur consumes milk, yoghurt and vegetarian-rennet paneer cheese (avoiding beef and eggs!), giving her ready access to <strong>calcium and Vitamin $B_{12}$</strong>; conversely, Mr Nowak excludes all dairy and eggs as a strict vegan, so catering must supply <strong>fortified unsweetened soya/oat milk and yeast extract/supplements</strong> to prevent Vitamin $B_{12}$, calcium and iodine deficiency.</p>'
    )
  },

  {
    order: 18,
    title: 'Food safety 1: FATTOM, critical NI temperatures, Use-By dates and high-risk pathogens',
    content: String.raw`
<p>In hospitals, nurseries and care homes, foodborne pathogens can prove fatal to frail older adults, infants, pregnant women and immunocompromised patients. Memorise every exact Celsius figure, chopping-board colour and pathogen in the diagram below!</p>` +
    figure(
      'hsc-a27-food-safety-4cs.png',
      'Clean 2D textbook diagram showing the critical food-safety temperature scale (-18 C freezer, 0–5 C fridge, 5–63 C Danger Zone, >=63 C hot-holding, >=75 C NI FSA core cooking) on the left and UK colour-coded chopping boards plus five high-risk foodborne pathogens on the right.',
      'Figure 7.5: Northern Ireland FSA critical food-safety temperatures, colour-coded chopping boards and high-risk pathogens.'
    ) + String.raw`
<h4>Critical temperatures, date marks and the five exam pathogens</h4>
<ul>
<li><strong>FATTOM &amp; Temperatures:</strong> bacteria divide every 10–20 mins given high-protein moist <strong>Food</strong>, neutral <strong>Acidity</strong>, <strong>Time</strong>, <strong>Temperature ($5^\circ\text{C to }63^\circ\text{C}$ Danger Zone</strong>, peak $37^\circ\text{C}$), <strong>Oxygen</strong> and <strong>Moisture</strong>. Freeze at <strong>$\le -18^\circ\text{C}$</strong> (dormant, NOT dead! Defrost raw poultry covered on the <em>bottom</em> fridge shelf); chill at <strong>$0\text{–}5^\circ\text{C}$</strong>; hot-hold ward trolleys at <strong>$\ge 63^\circ\text{C}$</strong>; and cook/reheat (once only!) to a sanitised probe core of <strong>$\ge 75^\circ\text{C}$</strong> in Northern Ireland ($70^\circ\text{C}$ for 2 mins). Obey <strong>Use-By dates</strong> as a strict legal safety cut-off (pathogens do not smell or turn food green!), whereas <em>Best-Before</em> indicates quality on dry/tinned goods.</li>
<li><strong>Five key pathogens &amp; vehicles:</strong> (1) <strong><em>Campylobacter jejuni</em></strong> (raw/undercooked poultry, cross-contamination — #1 UK bacterial cause!); (2) <strong><em>Salmonella</em></strong> (undercooked poultry/meat, unpasteurised/non-Lion raw eggs); (3) <strong><em>Escherichia coli</em> O157</strong> (undercooked beefburgers, unwashed soil salad — tiny infectious dose causing child kidney failure, HUS!); (4) <strong><em>Listeria monocytogenes</em></strong> (grows slowly at $0\text{–}5^\circ\text{C}$ in soft Brie/blue cheese, pâté, chilled hospital sandwiches — miscarriage &amp; elder meningitis!); and (5) <strong><em>Bacillus cereus</em></strong> (cooked rice left cooling at room temperature) &amp; <strong><em>Staphylococcus aureus</em></strong> (food-handler skin cuts/nose — both form <strong>heat-stable emetic toxins NOT destroyed by reheating</strong>!).</li>
</ul>` +
    checkpoint(
      'Why is Listeria monocytogenes uniquely dangerous for pregnant women and frail care-home residents even when chilled pre-packed sandwiches or soft mould-ripened cheeses are kept inside a fridge at 4 degrees Celsius?',
      [
        { label: 'Because 4 degrees Celsius is inside the 5 to 63 C Danger Zone', correct: false, feedback: 'Not quite. 4 C is correctly below the 5 C Danger Zone threshold, which stops most bacteria.' },
        { label: 'Because unlike Salmonella, psychrotrophic Listeria monocytogenes can continue multiplying slowly even at refrigerator temperatures (0 to 5 C), so obeying Use-By dates strictly and avoiding high-risk soft cheeses/pate in vulnerable groups is essential', correct: true, feedback: 'Exactly right! Listeria grows slowly in chilled storage without changing food smell or taste, and can cross the placenta or cause fatal meningitis/septicaemia in frail older adults.' },
        { label: 'Because cooking food to 75 C makes Listeria multiply faster', correct: false, feedback: 'Not quite. Thorough cooking to >=75 C destroys Listeria completely.' },
        { label: 'Because Listeria only lives in dry uncooked wheat flour', correct: false, feedback: 'Not quite. High-risk Listeria vehicles are chilled ready-to-eat pates, soft mould/blue cheeses, smoked fish and pre-packed hospital/care sandwiches.' }
      ]
    )
  },

  {
    order: 19,
    title: 'Food safety 2: personal hygiene, HACCP, EHO powers and preserving nutrients',
    content: String.raw`
<p>Complete your food-safety mastery with catering hygiene protocols, Northern Ireland legislation and retaining fragile vitamins during cooking:</p>
<ul>
<li><strong>Food-handler hygiene &amp; 48-hour rule:</strong> 20-second warm soapy handwashing at a dedicated handwash basin (dry with paper towels); clean whites/hairnet, short unvarnished nails, zero jewellery; cover any cut immediately with a <strong>bright blue waterproof detectable plaster</strong> (preventing <em>Staph. aureus</em>!); and <strong>mandatory exclusion until 48 hours symptom-free</strong> after vomiting or diarrhoea (stopping explosive care-home norovirus!).</li>
<li><strong>HACCP (Hazard Analysis and Critical Control Points):</strong> legal preventative system required under EC Reg 852/2004 &amp; <em>Food Hygiene Regulations (NI) 2006</em> — mapping microbiological, chemical/allergen and physical hazards from delivery $\rightarrow$ chilled storage $\rightarrow$ colour-coded prep $\rightarrow$ $\ge 75^\circ\text{C}$ core probe cooking $\rightarrow$ $\ge 63^\circ\text{C}$ hot-holding, with signed daily temperature logs and corrective actions.</li>
<li><strong>NI Legislation &amp; Council Environmental Health Officers (EHOs):</strong> enforcing the <strong><em>Food Safety (NI) Order 1991</em></strong> and mandatory front-door display under the <strong><em>Food Hygiene Rating Act (NI) 2016</em></strong> (0-to-5 sticker!). EHOs enter unannounced, swab/sample food, serve <strong>Hygiene Improvement Notices</strong>, serve <strong>Hygiene Emergency Prohibition Notices (closing an unsafe kitchen immediately!)</strong>, condemn unfit food and prosecute.</li>
<li><strong>Preserving Vitamin C, Folate &amp; B-vitamins in care kitchens:</strong> store veg cool/dark; wash whole <em>before</em> chopping with a sharp knife right before cooking; keep skins on; <strong>steam, microwave or stir-fry</strong> briefly in minimal water (never add bicarbonate of soda, and reuse cooking water in gravy/soup!); and serve promptly rather than holding for an hour on heated ward trolleys!</li>
</ul>` +
    practice(
      '(a) State three legal enforcement powers held by a local Council Environmental Health Officer inspecting a residential care home kitchen in Northern Ireland. (b) Explain two cooking or preparation practices a care-home chef should use to maximise Vitamin C retention in vegetables.',
      '<p>(a) Under the <em>Food Safety (NI) Order 1991</em> and <em>Food Hygiene Regulations (NI) 2006</em>, an EHO can: (1) enter unannounced at any reasonable time to take food samples, temperature readings and bacterial swabs; (2) serve a formal <strong>Hygiene Improvement Notice</strong> requiring defects to be rectified within a set legal deadline; and (3) serve a <strong>Hygiene Emergency Prohibition Notice</strong> closing a dangerously unhygienic kitchen immediately where imminent risk to resident health exists, plus seize unfit food and initiate prosecution. (b) First, wash vegetables whole and chop them into larger pieces immediately before cooking rather than peeling and soaking them hours early in cold water, preventing water-soluble Vitamin C leaching and ascorbic-acid-oxidase destruction. Second, <strong>steam or microwave</strong> vegetables rapidly until just tender rather than boiling in large pans and holding for an hour on heated trolleys.</p>'
    )
  },

  {
    order: 20,
    title: 'Applied NI scenario (Sunnybank Campus) & Original 18-mark Level 4 QWC essay',
    content: String.raw`
<p>Study both a quick multi-hazard campus stem and a full 4-paragraph Level 4 18-mark Unit A2 7 QWC essay so your exam technique is watertight:</p>` +
    callout('case', 'Quick hazard check — Sunnybank Care & Nursery Campus, Lisburn:', 'Arthur (84, widowed) has osteoporosis, post-stroke dysphagia, loose dentures and medium MUST malnutrition risk; nursery toddler Zara (3) has coeliac disease and peanut anaphylaxis. On a hot July afternoon, a temp worker leaves cooked chicken-and-rice salad out at 26 °C for 4 hours and defrosts raw turkey uncovered on the top fridge shelf above strawberry mousse! Note: discard BOTH the rice salad (heat-stable Bacillus cereus toxin survives reheating!) and the dripped-on mousse; move raw turkey covered to the bottom shelf; fortify Arthur\'s IDDSI texture-modified meals + 10 mcg Vitamin D + dental reline; prepare Zara\'s gluten-free, nut-free meals on a segregated purple allergen station with staff EpiPen readiness.') +
    callout('task', 'Original exam-style task (18 marks, QWC):', 'Evaluate the nutritional requirements of a pregnant 17-year-old living on a low income in Northern Ireland, and discuss the barriers she may face in achieving an optimal diet. [18]') + String.raw`
<h4>Annotated Level 4 model response</h4>
<p><strong>Paragraph 1 (Dual physiological demand — teenage maturation + fetal organogenesis):</strong> A pregnant 17-year-old faces double nutritional demands because her own adolescent tissues are still maturing while supporting rapid placental and fetal growth. Immediately through Week 12, she requires a daily <strong>$400\text{ }\mu\text{g}$ folic acid supplement</strong> plus folate from dark green leafy vegetables and fortified cereals for DNA synthesis and neural tube closure, preventing spina bifida. Equally critical is <strong>iron paired with Vitamin C</strong> (lean beef or fortified cereal/lentils with fresh orange juice, avoiding tea tannins at meals) to expand maternal blood volume by 50% and build the baby's 6-month fetal liver iron store, preventing maternal anaemia and low birth weight.</p>
<p><strong>Paragraph 2 (Bone mineralisation, brain lipids, energy &amp; teratogenic exclusions):</strong> Because ~90% of maternal peak bone mass consolidates before age twenty, <strong>calcium</strong> (milk, yoghurt, cheese) and a <strong>$10\text{ }\mu\text{g/day}$ Vitamin D supplement</strong> protect her skeleton while preventing neonatal rickets. She also needs <strong>HBV protein</strong> for fetal tissue synthesis, <strong>omega-3 DHA</strong> from 1–2 weekly portions of oily fish (salmon, sardines) for fetal brain/retinal development, and $30\text{ g/day}$ insoluble <strong>fibre</strong> + water against progesterone constipation, adding only $+200\text{ kcal/day}$ in Trimester 3. Simultaneously, she must strictly exclude liver/retinol supplements (teratogenic Vitamin A), Brie/blue cheeses/pâté (<em>Listeria</em> miscarriage risk), alcohol and $>200\text{ mg/day}$ caffeine.</p>
<p><strong>Paragraph 3 (Low-income &amp; adolescent barriers) &amp; Paragraph 4 (NI Healthy Start solutions):</strong> Achieving these targets on a low income faces severe barriers: fresh fish, lean meat and berries cost far more per kilojoule than cheap HFSS takeaways, compounded by fuel poverty/bedsit microwave cooking, food deserts, limited 17-year-old cooking confidence, morning sickness and teenage fast-food peer norms. Consequently, leaflets alone fail without structural help: NI midwives, <strong>Family Nurse Partnership</strong> and <strong>Sure Start</strong> mitigate these barriers by enrolling eligible pregnant under-18s onto <strong>Healthy Start</strong> (prepaid milk/fruit/veg/pulses card + free pregnancy folic acid/Vit C/Vit D tablets) alongside practical budget cookery groups.</p>` +
    checkpoint(
      'If a chef notices cooked chicken and rice salad has been sitting out at 26 degrees Celsius for four hours, why is blasting it in the oven to 80 degrees Celsius NOT a safe corrective action?',
      [
        { label: 'Because 80 degrees Celsius is inside the Danger Zone', correct: false, feedback: 'Not quite. 80 C is above 75 C, so vegetative bacterial cells die, but pre-formed heat-stable toxins survive!' },
        { label: 'Because Bacillus cereus (in cooked rice) and Staphylococcus aureus produce heat-stable emetic toxins during four hours in the Danger Zone that are NOT destroyed by reheating, so the batch must be discarded', correct: true, feedback: 'Exactly right! Heat-stable toxins survive oven reheating and cause acute vomiting in frail residents and toddlers; discarding is the only valid HACCP corrective action.' },
        { label: 'Because rice turns into gluten above 75 degrees Celsius', correct: false, feedback: 'Not quite. Rice is naturally gluten-free at any temperature.' },
        { label: 'Because chicken salad must be frozen for 10 minutes instead', correct: false, feedback: 'Not quite. Freezing leaves bacteria dormant and toxins intact.' }
      ]
    )
  },

  {
    order: 21,
    title: 'Exam practice questions with Band 4 mark-scheme guidance',
    content: String.raw`
<p>Complete all three Unit A2 7 exam-style questions below in full before opening the reveal boxes.</p>
<h4>Question 1 (12 marks AO1 + AO2)</h4>
<p>Compare the causes, clinical signs/symptoms and nutritional management of Anorexia Nervosa and Bulimia Nervosa. [12]</p>` +
    details('Show the model answer and criteria', String.raw`<p><strong>Criteria (10-12 marks):</strong> Accurate side-by-side comparison across psychological/social triggers, weight/clinical profiles and multidisciplinary nutritional recovery.<br><strong>Model answer:</strong> Both anorexia and bulimia nervosa share multifactorial causes combining perfectionist/low-esteem cognitive schemas, family/trauma stressors and cultural/social-media idealisation of thinness, yet their behavioural and physical profiles differ sharply. In <strong>anorexia nervosa</strong>, relentless energy restriction and intense fear of weight gain drive clinically low body weight ($\text{BMI} < 17.5$), causing starvation bradycardia, hypotension, hypothermia, fine lanugo hair, amenorrhoea (triggering early oestrogen-deficiency osteoporosis) and muscle wasting. Conversely, in <strong>bulimia nervosa</strong>, episodes of rapid secret binge eating are followed by compensatory self-induced vomiting or laxative misuse; BMI frequently stays within the normal range (masking illness), while gastric acid erodes dental enamel, swells parotid salivary glands, leaves knuckle calluses (Russell sign) and depletes potassium (<strong>hypokalaemia</strong>, risking fatal cardiac arrhythmias). Nutritionally, anorexia requires specialist MDT supervised refeeding (gradually increasing calories while monitoring blood phosphate/potassium to prevent refeeding syndrome, plus calcium/Vitamin D for bone density), whereas bulimia focuses on establishing regular structured 3-meals-plus-snacks patterns to break the starve-binge-purge cycle alongside electrolyte restoration and CBT-ED.</p>`) + String.raw`
<h4>Question 2 (15 marks AO1 + AO2 + AO3, QWC)</h4>
<p>Discuss the physiological, social and economic factors that place older adults aged 75+ living alone at risk of malnutrition and dehydration, and evaluate how domiciliary and community services can address them. [15]</p>` +
    details('Show the model answer and criteria', String.raw`<p><strong>Criteria (13-15 marks):</strong> Thorough coverage of physiological, social and economic risk factors paired with evaluated practical care interventions.<br><strong>Model answer:</strong> Older adults aged 75+ living alone face converging risks for undernutrition and dehydration. Physiologically, blunted hypothalamic thirst receptors and fear of nocturnal urinary incontinence lead many pensioners to restrict fluids intentionally (triggering confusion, UTIs and falls), while poor dentition, dysphagia, diminished taste/smell buds, reduced gastric intrinsic factor ($B_{12}$ malabsorption) and osteoarthritic grip pain hinder shopping, peeling and chewing ("tea-and-toast syndrome"). Socially, bereavement and loneliness remove the pleasure and routine of shared family mealtimes, while early dementia causes forgotten meals. Economically, fixed state pensions, rural bus cuts to supermarkets and winter fuel poverty restrict fresh protein and heated cooking.<br>Community services mitigate these effectively when coordinated: hospital/GP <strong>MUST screening</strong> identifies weight loss early; community dietitians prescribe "food-first" fortification, Oral Nutritional Supplements and $10\text{ }\mu\text{g}$ Vitamin D; Occupational Therapists supply easy-grip kettle tippers and jar openers; voluntary luncheon clubs and Meals-on-Wheels provide hot nutrient-dense meals plus companionship; and domiciliary carers prepare meals and leave measured hydration jugs within reach. However, rushed 15-minute domiciliary calls can leave insufficient time to sit and encourage a frail or confused resident to eat and drink fully unless care plans protect mealtime duration.</p>`) + String.raw`
<h4>Question 3 (15 marks AO1 + AO3, QWC)</h4>
<p>Evaluate how implementing a HACCP food-safety system and the FSA 4Cs protects vulnerable children in a registered day nursery. [15]</p>` +
    details('Show the model answer and criteria', String.raw`<p><strong>Criteria (13-15 marks):</strong> Explains HACCP and all 4Cs applied to toddler vulnerability, weighing effectiveness alongside human/compliance challenges.<br><strong>Model answer:</strong> Young children aged 0 to 4 have immature immune systems and low body fluid reserves, meaning infections like <em>E. coli O157</em> (haemolytic uraemic kidney failure) or <em>Salmonella</em> dehydrate them rapidly. Implementing <strong>HACCP</strong> alongside the <strong>FSA 4Cs</strong> builds systematic preventative barriers at every stage: <em>Cleaning</em> (20-second soapy handwashing and BS EN 1276 surface sanitising, plus 48-hour staff exclusion after vomiting) blocks norovirus and <em>Staph. aureus</em> spread; <em>Chilling</em> ($0\text{ to }5^\circ\text{C}$ logged daily and strict Use-By adherence) halts Danger Zone ($5\text{ to }63^\circ\text{C}$) binary fission; <em>Cooking</em> (probing poultry/mince to $\ge 75^\circ\text{C}$ core temperature and making infant formula at $\ge 70^\circ\text{C}$) destroys vegetative pathogens; and preventing <em>Cross-contamination</em> (raw meat on bottom shelf, colour-coded chopping boards and strict 14-allergen separation) prevents both bacterial transfer and toddler peanut/milk anaphylaxis. While HACCP provides auditable legal protection enforced by Council EHOs, its real-world effectiveness depends entirely on staff honesty and training: falsified fridge logs, agency kitchen cover skipping probe sanitisation, or toddlers sharing plates at nursery tables can still breach controls unless reinforced by vigilant management supervision.</p>`)
  },

  {
    order: 22,
    title: 'Retrieval recap: full CCEA A2 Health and Social Care curriculum mastery',
    content: String.raw`
<p>Congratulations! You have completed all seven units of the CCEA GCE A2 Health and Social Care curriculum (154 substantive pages across Units A2 1 to A2 7). Complete this final 10-point retrieval check for Unit A2 7 before taking the interactive unit quizzes!</p>
<h4>10-point active recall check</h4>
<p>(a) State the exact energy yields ($\text{kJ/g}$ and $\text{kcal/g}$) of carbohydrate, protein and fat. (b) Define protein complementation with one vegan meal example. (c) State the UK SACN targets for free sugars ($\%$ energy), saturated fat ($\%$ energy), adult salt ($\text{g/day}$) and adult fibre ($\text{g/day}$). (d) Distinguish LRNI, EAR and RNI, and explain why energy uses EAR. (e) Why must women take $400\text{ }\mu\text{g/day}$ folic acid pre-conception to Week 12 AND avoid liver throughout pregnancy? (f) Why must honey never be given to infants under 12 months? (g) Contrast the mechanism of IgE peanut allergy, Coeliac disease and Lactose intolerance. (h) State three physical signs specific to Bulimia Nervosa purging. (i) State the exact Celsius ranges for Freezer, Fridge, Danger Zone, Hot-Holding and NI Core Cooking. (j) Name the 1991 and 2016 Northern Ireland laws enforced by Council Environmental Health Officers and state what HACCP stands for.</p>` +
    details('Show the answers', `<p>(a) Carbohydrate: 16 kJ/g (3.75 to 4 kcal/g); Protein: 17 kJ/g (4 kcal/g); Fat: 37 kJ/g (9 kcal/g). (b) Combining two Low Biological Value plant proteins whose limiting amino acids complement each other (baked beans on wholemeal toast) to supply all essential amino acids. (c) Free sugars <=5% energy; Saturated fat <=11% energy (total fat <=35%); Adult salt <=6 g/day; Adult fibre 30 g/day. (d) LRNI = meets 2.5% with lowest needs; EAR = meets 50% (used for energy so half the population does not gain excess weight); RNI = meets 97.5% (used for protein, vitamins &amp; minerals). (e) Folic acid closes the embryonic neural tube by Day 28 (preventing spina bifida); liver contains high retinol Vitamin A which is teratogenic (causes fetal birth defects). (f) Honey may contain <em>Clostridium botulinum</em> spores causing infant botulism. (g) IgE allergy = mast-cell histamine immune response risking rapid anaphylaxis; Coeliac = autoimmune reaction to gluten (wheat, barley, rye) causing small-intestine villous atrophy &amp; malabsorption; Lactose intolerance = non-immune deficiency of intestinal lactase enzyme causing colonic fermentation/bloating. (h) Gastric-acid erosion of palatal tooth enamel, swollen parotid salivary glands, Russell sign knuckle calluses and hypokalaemia (low potassium). (i) Freezer <= -18 C; Fridge 0 to 5 C; Danger Zone 5 to 63 C; Hot-holding >= 63 C; Core cooking/reheating >= 75 C. (j) Food Safety (NI) Order 1991 and Food Hygiene Rating Act (NI) 2016; Hazard Analysis and Critical Control Points.</p>`) + String.raw`
<p>You are now ready to test your mastery across all CCEA A2 Health and Social Care unit quizzes on your course dashboard.</p>`
  }
];