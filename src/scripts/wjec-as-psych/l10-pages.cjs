/*
 * WJEC AS Psychology: Unit 2 Section B: Research Methods
 * Lesson 10: Research Methods 2: Levels of Measurement, Descriptive Statistics, Graphs, Reliability, Validity & AS Exam Practice
 * 15 pages, interactive tutor prose, zero em dashes, String.raw safe.
 */
const { checkpoint, figure, callout, practice } = require('./lesson-markup.cjs');

module.exports = [
  {
    order: 1,
    title: 'Levels of Measurement: Nominal, Ordinal and Interval/Ratio Data',
    content: String.raw`<p>Welcome to our tenth and final lesson of <strong>WJEC AS Psychology</strong>! Once a psychologist collects raw numbers—whether eye-fixation milliseconds, Likert happiness ratings or tallies of who obeyed to $450\text{V}$—their very first analytical decision is identifying the <strong>level of measurement</strong> of the data. Why does this matter so much? Because the level of measurement dictates which <strong>average</strong> (mode, median or mean) and which <strong>graph</strong> (bar chart or histogram) is mathematically valid!</p>
` + figure(
      'as-psych-l10-levels-descriptives.png',
      'Three-column 2D textbook diagram matching Nominal Data (categories -> Mode), Ordinal Data (ranked -> Median & Range), and Interval Data (equal objective units -> Mean & Standard Deviation).',
      'How the three levels of measurement determine the mathematically appropriate average and dispersion statistic.'
    ) + String.raw`<h4>The Three Levels of Measurement</h4>
<ol>
<li><strong>Nominal Data ("Naming / Categorical data"):</strong> The simplest level! Participants or items are sorted into discrete, mutually exclusive <strong>named categories</strong>, and we count how many fall into each box (frequencies). There is no numerical continuum between categories: nobody can be "halfway between Smashed and Hit group" or "1.4th favourite revision method"!
  <ul><li><em>Psychology examples:</em> Obeyed to 450V vs Defied ($26$ vs $14$ in Milgram); Saw broken glass Yes vs No ($16$ vs $34$ in Loftus & Palmer Exp 2); Attachment type (Secure, Avoidant, Resistant).</li></ul>
</li>
<li><strong>Ordinal Data ("Ordered / Ranked data"):</strong> Scores can be placed in meaningful <strong>rank order</strong> from lowest to highest (1st, 2nd, 3rd, or rating anxiety from $1$ to $10$), YET the <strong>intervals between adjacent points are subjective and NOT guaranteed equal</strong>! Think about an Olympic 100m podium: 1st beats 2nd by $0.01\text{ seconds}$, while 2nd beats 3rd by $0.45\text{ seconds}$—and on a subjective 1-to-10 stress scale, one student's "7" may feel very different from another student's "7"!
  <ul><li><em>Psychology examples:</em> Subjective rating scales (1–5 Likert scales, 0–100 anxiety hierarchy ratings), class rank positions, subjective attractiveness scores, memory test scores out of 20 (often treated cautiously as ordinal in psychology because word #7 may be harder to recall than word #2!).</li></ul>
</li>
<li><strong>Interval / Ratio Data ("Equal-unit objective measurement"):</strong> Measured along an objective, standardised physical or temporal scale with <strong>genuinely equal, identical units</strong> all the way up! (<em>Interval</em> scales like $^\circ\text{C}$ have equal steps with an arbitrary zero; <em>Ratio</em> scales like reaction time in milliseconds, distance in centimetres, weight in grams or heart rate in bpm have equal steps PLUS a true absolute zero where $0$ means none of the quantity exists!)</li>
</ol>` + checkpoint(
      'A psychologist asks 40 sixth-formers to rate how stressful they found a mock exam on a scale from 1 (not at all stressful) to 10 (extremely stressful). Which level of measurement is this dataset, and why?',
      [
        { label: 'Nominal data, because numbers from 1 to 10 have no order at all', correct: false, feedback: 'Not quite. A score of 9 clearly indicates higher perceived stress than a score of 3, so the data has rank order (more than nominal).' },
        { label: 'Ordinal data, because the ratings can be placed in rank order from lowest to highest stress, yet subjective psychological steps between 2 and 3 vs 8 and 9 are not objectively equal units', correct: true, feedback: 'Spot on! Subjective rating scales (Likert or 1-to-10 self-ratings) are classic ordinal data in WJEC Psychology.' },
        { label: 'Ratio data, because subjective stress has standardized physical SI units like milliseconds', correct: false, feedback: 'Not quite. Unlike milliseconds on a stopwatch or centimetres on a ruler, subjective ratings lack objective equal intervals.' },
        { label: 'Qualitative thematic data', correct: false, feedback: 'Numerical 1-to-10 ratings are quantitative ordinal data rather than qualitative text.' }
      ]
    )
  },

  {
    order: 2,
    title: 'Descriptive Statistics 1: Measures of Central Tendency (Mean, Median, Mode)',
    content: String.raw`<p><strong>Descriptive statistics</strong> summarise raw data tables into clear, digestible numbers of two kinds: <strong>measures of central tendency</strong> (typical middle value) and <strong>measures of dispersion</strong> (spread). Let us calculate all three averages step by step on one psychological dataset—and watch what happens when an <strong>extreme outlier</strong> appears!</p>` +
    callout('task', 'Worked Dataset:', 'Nine participants complete a simple visual reaction-time test (in milliseconds): 240, 250, 250, 260, 270, 280, 290, 300, 930. Calculate the Mode, Median and Mean, showing every step.') +
    String.raw`<div class="worked-example">
<p><span class="step-number">1</span><strong>Mode (most frequent value—valid for Nominal, Ordinal & Interval):</strong> Inspect which score occurs most often: $250\text{ ms}$ appears twice while every other score appears once.
$$\text{Mode} = \mathbf{250\text{ ms}}$$
<em>(Note: if two values tie for highest frequency it is bimodal; if every score is unique there is no mode!)</em></p>
<p><span class="step-number">2</span><strong>Median (middle value when ordered lowest-to-highest—valid for Ordinal & Interval):</strong> First verify the $n = 9$ scores are in ascending order (they are!). Locate position $\frac{n + 1}{2} = \frac{9 + 1}{2} = \text{5th score}$:
$$240,\; 250,\; 250,\; 260,\; \mathbf{270},\; 280,\; 290,\; 300,\; 930 \implies \text{Median} = \mathbf{270\text{ ms}}$$
<em>(Rule for even $n$: if $n = 8$, take the mean of the 4th and 5th ordered scores!)</em></p>
<p><span class="step-number">3</span><strong>Mean ($\bar{x}$, arithmetic average—strictly best for Interval/Ratio data):</strong> Sum all $9$ scores ($\sum x$) and divide by $n = 9$:
$$\sum x = 240 + 250 + 250 + 260 + 270 + 280 + 290 + 300 + 930 = 3070\text{ ms}$$
$$\bar{x} = \frac{\sum x}{n} = \frac{3070}{9} = \mathbf{341.1\text{ ms}}\text{ (to 1 d.p.)}$$</p>
<p><span class="step-number">4</span><strong>Crucial Evaluative Insight!</strong> Look at the eight typical participants ($240\text{ to }300\text{ ms}$)—every single one of Those eight was faster than $300\text{ ms}$, yet the <strong>Mean ($341.1\text{ ms}$)</strong> sits higher than 8 out of 9 people because one distracted participant sneezed and scored an extreme outlier of $930\text{ ms}$! Here the <strong>Median ($270\text{ ms}$)</strong> is far more representative because the median is unaffected by extreme anomalous scores!</p>
</div>`
  },

  {
    order: 3,
    title: 'Descriptive Statistics 2: Measures of Dispersion (Range and Standard Deviation)',
    content: String.raw`<p>Why is quoting an average alone dangerous? Imagine Class A scores $48, 49, 50, 51, 52$ ($\text{Mean} = 50$) while Class B scores $5, 15, 50, 85, 95$ ($\text{Mean} = 50$). Identical means—completely different classrooms! You ALWAYS pair a measure of central tendency with a <strong>measure of dispersion</strong> showing how tightly clustered or widely spread the scores are:</p>
<h4>1. The Range</h4>
<p>Subtract the lowest score from the highest score:
$$\text{Range} = \text{Highest value} - \text{Lowest value}$$
<em>(Note: some textbooks add $+1$ for whole-number measurement rounding; state clearly $930 - 240 = 690\text{ ms}$ so examiners see your working!)</em></p>
<ul>
<li><strong>Strength:</strong> Quick and effortless to calculate mentally.</li>
<li><strong>Weakness:</strong> Uses <strong>only the two most extreme scores</strong> while ignoring every middle participant! In our reaction-time dataset above, one sneeze ($930\text{ ms}$) blew the range up from $60\text{ ms}$ ($300 - 240$) to $690\text{ ms}$!</li>
</ul>
<h4>2. The Standard Deviation ($s$ or $\sigma$)</h4>
<p><strong>Standard deviation</strong> measures the average distance by which <strong>every individual score in the dataset deviates from the group mean</strong>:
$$s = \sqrt{\frac{\sum (x - \bar{x})^2}{n - 1}}$$
<em>(At AS Level, you must interpret and evaluate standard deviation cleanly; you are rarely asked to compute long square-root tables by hand unless guided step-by-step!)</em></p>
<ul>
<li><strong>How to interpret SD on an exam table:</strong>
  <ul><li>A <strong>SMALL standard deviation</strong> (e.g. Condition A: $\bar{x} = 14.2, \text{SD} = 1.1$) means participants' scores were <strong>tightly clustered very consistently around the mean</strong>—everybody responded similarly to the IV!</li>
  <li>A <strong>LARGE standard deviation</strong> (e.g. Condition B: $\bar{x} = 14.8, \text{SD} = 6.9$) means scores were <strong>widely scattered</strong>—wide individual differences or at least one extreme anomalous outlier occurred!</li></ul>
</li>
<li><strong>Strength vs Weakness:</strong> Much more precise and sensitive than the range because <strong>every single data value</strong> is included in the calculation; however, just like the mean, it can still be inflated by extreme outliers and requires interval-level numerical data.</li>
</ul>` +
    practice(
      'In a study comparing anxiety scores (out of 50) after Mindfulness vs Waiting-List Control, Mindfulness had Mean = 18.0 (SD = 2.1) and Control had Mean = 29.5 (SD = 9.8). Interpret BOTH the means and the standard deviations in context.',
      '<p><strong>Interpreting the Means:</strong> On average, participants who completed the Mindfulness course reported substantially lower anxiety ($18.0/50$) than participants in the Waiting-List Control group ($29.5/50$), suggesting Mindfulness reduced anxiety.<br><strong>Interpreting the Standard Deviations:</strong> The small SD in the Mindfulness group ($2.1$) shows scores were tightly clustered close to $18.0$, indicating Mindfulness produced a consistent anxiety level across almost all participants. By contrast, the large SD in the Control group ($9.8$) shows wide dispersion around $29.5$, indicating high individual variation in unassisted anxiety levels (some control participants stayed calm while others experienced very high anxiety).</p>'
    )
  },

  {
    order: 4,
    title: 'Graphical Representation 1: Choosing Between Bar Charts, Histograms, Line Graphs & Pie Charts',
    content: String.raw`<p>Choosing the <strong>wrong graph</strong> on a WJEC Unit 2 drawing or critique question costs instant marks. Study our verified chart-selection textbook diagram below and lock in the exact rules for axes, titles and bar gaps!</p>` +
    figure(
      'as-psych-charts.png',
      'Clean 2D textbook chart selection diagram comparing Bar Charts (discrete categories with gaps between bars), Histograms (continuous numerical intervals with touching bars and zero gaps), Line Graphs (continuous trends over time), and Pie Charts (parts of a whole summing to 100%).',
      'Selecting the mathematically correct chart for psychological data. Always label both axes with units and write a full, informative title.'
    ) +
    String.raw`<h4>Exact Rules for Every Graph Type</h4>
<ul>
<li><strong>1. Bar Chart:</strong> Used for <strong>discrete categorical data</strong> on the horizontal X-axis (either Nominal frequency counts OR comparing Mean/Median scores across discrete IV conditions like <em>Smashed vs Hit vs Control</em>!). <strong>Crucial rule: leave GAPS between bars</strong> to show categories are separate, not continuous!</li>
<li><strong>2. Histogram:</strong> Used to display the <strong>frequency distribution of a single continuous numerical variable</strong> grouped into equal class intervals along the X-axis (e.g. IQ scores $70\text{–}79, 80\text{–}89, 90\text{–}99...$ or reaction times in ms), with Frequency on the Y-axis. <strong>Crucial rule: bars TOUCH with ZERO gaps</strong> because the X-axis scale is continuous!</li>
<li><strong>3. Line Graph (or Frequency Polygon):</strong> Used when the X-axis is continuous—such as tracking changes across <strong>time / trials</strong> (e.g. error rate across Days 1 to 10 of learning) or plotting a frequency polygon over continuous intervals.</li>
<li><strong>4. Pie Chart:</strong> Shows how discrete nominal categories divide up a single <strong>whole $100\%$ sample</strong> ($360^\circ$). Formula to convert a category frequency into degrees with a protractor:
$$\text{Angle in degrees} = \frac{\text{Category frequency}}{\text{Total sample }N} \times 360^\circ$$
<em>Quick check on Bowlby (1944) 44 thieves:</em> $14$ were affectionless $\implies \frac{14}{44} \times 360^\circ = 114.5^\circ$ sector!</li>
</ul>` + checkpoint(
      'A researcher wants to plot the mean number of words recalled out of 20 across three independent conditions: Silence, Classical Music and Heavy Rock Music. Which graph MUST be used, and how should the bars be drawn?',
      [
        { label: 'A histogram with touching bars and no gaps', correct: false, feedback: 'Careful! Silence, Classical Music and Heavy Rock are discrete qualitative conditions, NOT continuous numerical intervals—so a histogram is mathematically wrong here!' },
        { label: 'A bar chart with discrete Music Conditions on the X-axis, Mean Words Recalled (out of 20) on the Y-axis, and clear GAPS between the three bars', correct: true, feedback: 'Spot on! Discrete IV conditions require a bar chart with separated bars, full axis labels and an informative title.' },
        { label: 'A scattergram plotting Silence on the X-axis against Rock on the Y-axis', correct: false, feedback: 'Scattergrams are only for correlational pairs of continuous co-variables measured on each participant, not independent experimental groups!' },
        { label: 'A pie chart, because three mean scores always add up to 100%', correct: false, feedback: 'Group means do not partition a single whole 100%, so a pie chart makes no sense for comparing three group means.' }
      ]
    )
  },

  {
    order: 5,
    title: 'Graphical Representation 2: Correlational Scattergrams and Correlation Coefficients',
    content: String.raw`<p>Whenever a researcher conducts a <strong>correlational study</strong>—measuring <strong>two continuous co-variables</strong> on every participant (for example, Participant 1's hours of sleep AND Participant 1's alertness score)—each participant is plotted as <strong>one single dot $(x, y)$</strong> on a <strong>scattergram (scattergraph)</strong>! Study all three patterns in the verified textbook diagram below.</p>` +
    figure(
      'as-psych-l10-correlations.png',
      '2D textbook diagram showing three plotted Correlational Scattergrams side by side: Left Positive Correlation (blue points sloping upward bottom-left to top-right: both variables increase together), Middle Negative Correlation (red points sloping downward top-left to bottom-right: as X increases, Y decreases), and Right Zero Correlation (grey points scattered randomly with no linear relationship).',
      'Interpreting correlational scattergrams. Direction is shown by upward vs downward slope; strength is shown by how tightly points cluster along an imaginary line of best fit.'
    ) +
    String.raw`<h4>Interpreting Direction AND Strength ($r$ from $-1.0$ to $+1.0$)</h4>
<p>Statistically, correlations are summarised by a <strong>correlation coefficient ($r$)</strong> that ALWAYS lies between <strong>$-1.00$ and $+1.00$</strong> (if you ever calculate $r = +2.4$, check your maths immediately—that is impossible!):</p>
<ul>
<li><strong>The SIGN ($+$ or $-$) tells you DIRECTION:</strong>
  <ul><li><strong>Positive ($+$):</strong> Both co-variables move together—as $X$ increases, $Y$ increases (e.g. hours of revision and exam score: $r = +0.78$).</li>
  <li><strong>Negative ($-$):</strong> Inverse relationship—as $X$ increases, $Y$ decreases (e.g. blood alcohol concentration and driving accuracy: $r = -0.82$).</li></ul>
</li>
<li><strong>The NUMBER ($0.00$ to $1.00$, ignoring the sign!) tells you STRENGTH:</strong>
  <ul><li>$\pm 1.00$: Perfect linear correlation (every dot sits dead on a straight line).</li>
  <li>$\pm 0.70\text{ to }\pm 0.99$: Strong correlation (tight cigar-shaped cluster).</li>
  <li>$\pm 0.35\text{ to }\pm 0.69$: Moderate correlation.</li>
  <li>$\pm 0.01\text{ to }\pm 0.34$: Weak correlation; $0.00$: Zero correlation (random cloud!).</li></ul>
</li>
</ul>` +
    callout('misconception', 'Favourite WJEC trick question:', 'Which correlation is STRONGER: r = +0.62 or r = -0.85? Answer: r = -0.85 is MUCH stronger! Minus (-) does NOT mean weaker—it just means downward slope, and 0.85 is much closer to 1.00 than 0.62 is!')
  },

  {
    order: 6,
    title: 'Normal vs Skewed Distributions (Bridge to Advanced Data Interpretation)',
    content: String.raw`<p>When you plot a histogram or smooth frequency curve of height, IQ or memory span across hundreds of people, what shape appears—and what happens when a test is way too easy or way too hard?</p>
` + figure(
      'as-psych-l10-distributions.png',
      'Three-panel 2D textbook plot comparing Normal Distribution (symmetrical bell curve with Mean = Median = Mode), Positive Skew (long right tail with Mode < Median < Mean), and Negative Skew (long left tail with Mean < Median < Mode).',
      'Comparing normal, positively skewed and negatively skewed frequency curves: notice how extreme tail scores pull the mean away from the mode.'
    ) + String.raw`<ul>
<li><strong>1. Normal Distribution (Symmetrical "Bell Curve"):</strong> Most people cluster right in the middle, tapering symmetrically into rare high and low tails. Crucially, in a pure normal distribution, the <strong>Mean, Median and Mode all sit at the EXACT same central peak</strong>!</li>
<li><strong>2. Positively Skewed Distribution (Long tail stretches RIGHT toward high numbers):</strong> Happens when a test is <strong>too difficult</strong> (e.g. a brutal Olympiad paper where almost everyone scores $10\text{–}25\%$, and two geniuses score $95\%$!). Those rare high outliers pull the Mean rightward toward the long tail: $\text{Mode} < \text{Median} < \text{Mean}$.</li>
<li><strong>3. Negatively Skewed Distribution (Long tail stretches LEFT toward zero):</strong> Happens when a test is <strong>too easy</strong> (e.g. an AS driving hazard test where most sixth-formers score $85\text{–}100\%$, and two sleepy students score $15\%$!). Those rare low scores pull the Mean leftward: $\text{Mean} < \text{Median} < \text{Mode}$.</li>
</ul>
<p><em>Memory trick that never fails:</em> Look where the skinny <strong>LONG TAIL</strong> points on the number line! Tail points toward <strong>$+$</strong> high right numbers = <strong>Positive skew</strong>; tail points toward <strong>$-$</strong> low left numbers = <strong>Negative skew</strong>!</p>` +
    practice(
      String.raw`In a memory test out of 30, the Mode is 28, the Median is 26 and the Mean is 21.4. State what type of skewed distribution this dataset shows, explain why the test produced it, and state which average is best to report.`,
      String.raw`<p>Because $\text{Mean }(21.4) < \text{Median }(26) < \text{Mode }(28)$, the distribution is <strong>negatively skewed</strong> (bulk of scores bunched at the high end around 26 to 28 with a long tail stretching left toward low outliers). This occurred because the memory test was <strong>too easy</strong> for most participants (a ceiling cluster), while a few low outliers pulled the mean down. The <strong>median ($26$)</strong> is the best central tendency measure to report because it resists distortion from the skewed low tail.</p>`
    )
  },

  {
    order: 7,
    title: 'Reliability: Internal and External Consistency + How to Assess and Improve Each!',
    content: String.raw`<p>Students lose easy marks by treating <strong>reliability</strong> and <strong>validity</strong> as synonyms—never mix them up! <strong>Reliability means CONSISTENCY and REPLICABILITY</strong>: if a bathroom scale weighs a $70\text{ kg}$ person as $75\text{ kg}$ every single morning without wavering, that scale is <strong>100% reliable</strong> (consistent!), even though it is invalid (off by $5\text{ kg}$)!</p>
` + figure(
      'as-psych-l10-reliability-validity.png',
      '2D textbook diagram comparing Reliability (Consistency: Test-Retest, Inter-Rater, Split-Half; r >= 0.80) and Validity (Accuracy: Internal, Ecological, Population, Concurrent).',
      'Distinguishing reliability (consistency across items, time or raters) from validity (accuracy and generalisability).'
    ) + String.raw`<h4>1. Internal Reliability (Consistency WITHIN a multi-item test/questionnaire)</h4>
<ul>
<li><strong>Meaning:</strong> Do all 20 items inside your "Academic Stress Questionnaire" consistently measure the same underlying construct?</li>
<li><strong>How to ASSESS it:</strong> The <strong>Split-Half Method</strong>: split the 20-item test into two halves (e.g. all 10 odd-numbered questions vs all 10 even-numbered questions) for every participant and correlate the two half-scores! A strong positive correlation ($r \ge +0.80$) proves high internal reliability.</li>
<li><strong>How to IMPROVE it:</strong> Delete or rewrite rogue items that fail to correlate with the rest of the scale, remove ambiguous wording, and use closed Likert scales rather than vague open essays.</li>
</ul>
<h4>2. External Reliability (Consistency ACROSS time or ACROSS observers)</h4>
<ul>
<li><strong>(a) Test-Retest Reliability (over time):</strong> Administer the exact same questionnaire or cognitive test to the <strong>same participants on two separate occasions</strong> (leaving enough gap—say 2 to 4 weeks—so they forget specific answers, yet not years so personality changes!) and correlate Time 1 and Time 2 scores ($r \ge +0.80$ = reliable!). <em>Improve by:</em> standardising instructions/environment and clarifying ambiguous items.</li>
<li><strong>(b) Inter-Rater / Inter-Observer Reliability (between two researchers):</strong> In observations (or content-analysing Kohlberg interviews!), <strong>two independent observers</strong> simultaneously watch and tally the <em>exact same</em> behaviour independently using the same grid, then correlate their totals ($r \ge +0.80$, or Cohen's kappa)! <em>Improve by:</em> operationalising mutually exclusive <strong>behavioural categories</strong> (replacing vague "hostility" with "number of pushes"), running joint <strong>pilot training</strong> on sample video clips, and filming behaviour so fast events can be replayed!</li>
</ul>` + checkpoint(
      'Two psychology students watch a nursery playground together to record "friendliness", and at the end of 20 minutes Student A has tallied 34 friendly acts while Student B has tallied 9! Which specific type of reliability is low, and what is the best practical way to improve it?',
      [
        { label: 'Low split-half internal reliability; fix it by testing a larger sample of nurseries', correct: false, feedback: 'Not quite. Split-half tests internal consistency of questionnaire items, and enlarging the sample will not stop the two observers disagreeing!' },
        { label: 'Low inter-observer (inter-rater) external reliability; fix it by operationalising concrete, non-overlapping behavioural categories (e.g. sharing a toy, smiling, inviting to play) and piloting them together until correlation reaches +0.80 or above', correct: true, feedback: '100% full-mark answer! Vague subjective categories like "friendliness" destroy inter-observer agreement; operationalised categories + joint pilot calibration fix it directly.' },
        { label: 'Low ecological validity; fix it by moving the children into a university fMRI scanner', correct: false, feedback: 'Moving into an fMRI scanner would LOWER ecological validity, and disagreement between two observers is a reliability issue!' },
        { label: 'Low test-retest reliability; fix it by using ABBA counterbalancing', correct: false, feedback: 'Both observers watched at the same time, so this is inter-observer reliability rather than test-retest.' }
      ]
    )
  },

  {
    order: 8,
    title: 'Validity: Internal, External, Concurrent, Predictive, Face and Construct Validity',
    content: String.raw`<p>While reliability asks <em>"Is the measurement consistent?"</em>, <strong>validity asks "Is the study or test genuinely measuring what it claims to measure, and can we trust its conclusions as true?"</strong> Know both experimental study validity and psychometric test validity:</p>
<h4>Part A: Validity of an Experimental Investigation</h4>
<ul>
<li><strong>1. Internal Validity:</strong> Was the observed change in the DV genuinely caused <strong>solely by your manipulated IV</strong>, rather than by confounding variables, order effects, demand characteristics (Orne & Holland critique of Milgram!) or investigator bias (Bowlby, 1944)?
  <ul><li><em>How to IMPROVE internal validity:</em> Random allocation / ABBA counterbalancing, standardised instructions, single-blind or double-blind procedures, realistic cover stories / filler items to disguise the hypothesis, and controlling extraneous situational variables!</li></ul>
</li>
<li><strong>2. External Validity (Generalisability beyond the study):</strong>
  <ul><li><strong>Ecological validity:</strong> Do findings from the study setting and task (<em>mundane realism</em>: does the task resemble everyday life?) generalise to real-world settings? (Remember Yuille & Cutshall, 1986 real shooting vs Loftus & Palmer, 1974 crash clips!) <em>Improve by:</em> conducting field experiments or using realistic everyday stimulus tasks.</li>
  <li><strong>Population validity:</strong> Do findings generalise from your sample (e.g. 40 US men or 45 undergraduates) to wider ages, genders and cultures? <em>Improve by:</em> stratified random sampling across diverse demographics!</li>
  <li><strong>Temporal (historical) validity:</strong> Do findings from the 1920s, 1940s or 1960s still hold true in the 2020s? (Burger, 2009 confirmed Milgram still held temporally at 70%!)</li></ul>
</li>
</ul>
<h4>Part B: Validity of a Psychological Test or Measure</h4>
<ul>
<li><strong>Face validity:</strong> On simple surface inspection ("at face value"), do the questions obviously look as though they measure the target construct? (Easy quick check, yet high face validity makes it easy for respondents to <em>fake good</em> via social desirability!)</li>
<li><strong>Concurrent validity (Gold-Standard Criterion Check!):</strong> Administer your <em>new</em> 10-question Anxiety Scale alongside an <strong>already well-established, validated gold-standard measure</strong> (such as the Beck Anxiety Inventory or clinician diagnosis) at the <strong>same time</strong>: if scores correlate strongly ($r \ge +0.80$), your new test has high concurrent validity!</li>
<li><strong>Predictive validity:</strong> Do scores on the test today accurately predict a relevant future outcome months or years later (e.g. do admissions aptitude scores predict final degree classification)?</li>
<li><strong>Construct validity:</strong> Does the measure capture all theoretical facets of a complex abstract psychological construct (like intelligence or Subjective Well-Being) rather than just one narrow slice?</li>
</ul>` +
    practice(
      'Explain clearly why a psychological test CAN be reliable without being valid, yet CANNOT be valid if it is totally unreliable.',
      '<p>A test can be <strong>reliable without being valid</strong> if it measures the <em>wrong</em> thing with high consistency—for example, measuring adult skull circumference in millimetres with a laser tape every week gives identical numbers ($r = +0.99$ test-retest reliability!), yet has zero validity as a measure of intelligence! Conversely, a test <strong>cannot be valid if it is completely unreliable</strong>: if a depression scale gives the exact same person scores of 4, 48 and 17 on three consecutive hours due to random chaotic wording, those erratic numbers cannot accurately measure their true level of depression.</p>'
    )
  },

  {
    order: 9,
    title: 'Qualitative vs Quantitative Data: Strengths, Weaknesses and Triangulation',
    content: String.raw`<p>WJEC frequently asks you to evaluate collecting <strong>quantitative data</strong> versus <strong>qualitative data</strong> in a given scenario—or why combining both (<strong>methodological triangulation</strong>, as in Milgram 1963 and Bowlby 1944!) gives the strongest research design:</p>
<table style="width:100%;border-collapse:collapse;margin:0.8rem 0;font-size:0.88rem;">
<thead>
<tr style="background:#eff6ff;border-bottom:2px solid #93c5fd;">
<th style="padding:0.55rem;text-align:left;">Data Type</th>
<th style="padding:0.55rem;text-align:left;">Strengths</th>
<th style="padding:0.55rem;text-align:left;">Limitations</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:0.55rem;font-weight:700;">Quantitative Data<br><em>(numerical: mph, volts, tallies, 1–5 scales)</em></td>
<td style="padding:0.55rem;">Objective, minimal scoring bias; fast to summarise via mean/SD and graphs; enables direct statistical comparisons across large samples (high replicability).</td>
<td style="padding:0.55rem;">Reductionist & narrow: strips away human context, personal meaning and emotion (knowing 65% pressed 450V alone hides whether they laughed coldly or wept in agony!).</td>
</tr>
<tr>
<td style="padding:0.55rem;font-weight:700;">Qualitative Data<br><em>(non-numerical words: diaries, open interviews, clinical notes)</em></td>
<td style="padding:0.55rem;">Rich, holistic idiographic depth & high explanatory validity; lets participants express unexpected insights in their own words without forced-choice boxes.</td>
<td style="padding:0.55rem;">Time-consuming to transcribe and analyse; vulnerable to subjective researcher interpretation bias and harder to compare statistically across big samples.</td>
</tr>
</tbody>
</table>`
  },

  {
    order: 10,
    title: 'Primary vs Secondary Data in Psychological Research',
    content: String.raw`<p>Distinguish cleanly between <strong>primary data</strong> and <strong>secondary data</strong> (and connect straight back to your Unit 1 & Unit 2 classic studies!):</p>
<ul>
<li><strong>Primary Data:</strong> First-hand original data collected directly from participants by the researcher specifically to test their own study aim (e.g. Raine et al., 1997 PET scans; Loftus & Palmer, 1974 crash questionnaires; Milgram, 1963 shock switches; Kohlberg, 1968 interviews).
  <ul><li><em>Strength:</em> Tailored 100% to the exact operationalised hypothesis, and the researcher directly controls standardisation and data quality!</li>
  <li><em>Weakness:</em> Expensive in time, equipment, participant fees and laboratory hours.</li></ul>
</li>
<li><strong>Secondary Data (including Meta-Analysis):</strong> Pre-existing data originally collected by someone else—government crime/health statistics, hospital archives, historical diaries, or pooling dozens of published studies in a <strong>meta-analysis</strong> (e.g. <strong>Myers and Diener, 1995</strong> synthesising Inglehart 16-nation surveys; Soomro et al., 2008 OCD SSRI review; Köhnken et al., 1999 Cognitive Interview review!).
  <ul><li><em>Strength:</em> Rapid, inexpensive access to massive cross-national sample sizes ($N > 100,000$) increasing statistical power and generalisability!</li>
  <li><em>Weakness:</em> Operational definitions may not match your exact research question, original methodological flaws carry over ("garbage in, garbage out"), and <strong>publication ("file-drawer") bias</strong> means unpublished null-result studies get left out of meta-analyses (as Kirsch et al., 2008 exposed in antidepressant trials!).</li></ul>
</li>
</ul>` + checkpoint(
      'What is "publication bias" (the file-drawer problem) as a specific limitation of secondary meta-analyses?',
      [
        { label: 'Academic journals preferentially publish studies finding statistically significant effects while studies finding no difference stay unpublished in researchers file drawers, potentially inflating apparent therapy effectiveness', correct: true, feedback: 'Spot on! Remember Irving Kirsch et al. (2008) from Lesson 1: once unpublished negative FDA trials were retrieved under Freedom of Information, apparent SSRI superiority in mild depression shrank noticeably!' },
        { label: 'Researchers forget how to calculate the mean when reading published papers', correct: false, feedback: 'Not quite. Meta-analysts use rigorous weighted effect-size statistics; the distortion stems from missing unpublished studies.' },
        { label: 'Secondary data is always limited to N = 1 case studies', correct: false, feedback: 'The opposite! Secondary data and meta-analyses typically pool thousands of participants.' },
        { label: 'Primary data never requires ethical consent', correct: false, feedback: 'Primary data requires full BPS ethical compliance.' }
      ]
    )
  },

  {
    order: 11,
    title: 'WJEC Unit 2 Section B Novel Scenario Design Blueprint (12-Mark "Design a Study" Questions)',
    content: String.raw`<p>One of the highest-scoring question types in WJEC Unit 2 Section B asks you to <strong>design a complete psychological investigation</strong> (experiment, observation, questionnaire or correlation) for a novel scenario. Memorise this <strong>7-Point Full-Marks Checklist</strong> so you never leave marks on the table:</p>
` + figure(
      'as-psych-l10-design-blueprint.png',
      'Four-step 2D textbook flowchart for Designing a Psychological Investigation: 1. Define Variables & Hypothesis -> 2. Select Method & Design -> 3. Sampling & Controls -> 4. BPS Ethics & Analysis.',
      'Structured visual blueprint for planning full-mark WJEC Unit 2 Section B novel study designs.'
    ) + String.raw`<ol>
<li><strong>Operationalised Hypothesis:</strong> State directional/non-directional $H_1$ (plus $H_0$ if helpful) with exact units!</li>
<li><strong>Method & Experimental Design (with brief justification):</strong> e.g. Lab experiment using independent groups (avoids order effects) or repeated measures with ABBA counterbalancing (eliminates IQ/memory participant differences).</li>
<li><strong>Sample & Sampling Method:</strong> Target population, exact sample size (e.g. $N = 40$) and step-by-step sampling procedure (e.g. stratified or random number generator from register).</li>
<li><strong>Materials & Standardised Step-by-Step Procedure:</strong> Exact timings, instructions read verbatim, room controls (extraneous variables held constant!) so another scientist could replicate your study tomorrow!</li>
<li><strong>Scoring & Descriptive Analysis:</strong> Level of measurement, which central tendency + dispersion (e.g. Mean + SD) and exact graph (e.g. Bar chart with gaps).</li>
<li><strong>Reliability / Validity Check:</strong> e.g. Pilot study beforehand; inter-observer correlation $\ge +0.80$ if observational!</li>
<li><strong>Explicit BPS Ethical Safeguards:</strong> Briefing/consent, right to withdraw, confidentiality codes and full debrief!</li>
</ol>`
  },

  {
    order: 12,
    title: 'Worked Full-Marks Novel Scenario Design: Designing an Observational Study',
    content: String.raw`<p>See how crisp and concrete a full-mark novel design looks in practice.</p>` +
    callout('case', 'Exam-Style Design Brief (10 marks):', 'A local council wants to know whether installing colourful recycling bins with cartoon eyes ("watching eyes" nudge) increases recycling behaviour in a sixth-form canteen compared with plain grey recycling bins. Design a field experiment using structured observation to test this. [10 marks]') +
    String.raw`<h4>Model Full-Mark Design [10/10]</h4>
<ul>
<li><strong>Directional Operationalised Hypothesis:</strong> "The percentage of empty drink cans/bottles placed into recycling bins (rather than general litter bins) during lunchtime (12:30–1:30 pm) will be significantly higher in the week with colourful 'watching-eyes' recycling bins than in the week with plain grey recycling bins" (directional justified by prior Bateson et al., 2006 watching-eyes pro-social research).</li>
<li><strong>Design & Location Controls:</strong> Naturalistic field experiment in the sixth-form canteen across two consecutive Tuesdays to Thursdays (12:30–1:30 pm) keeping bin positions, menu items and canteen footfall constant: Condition 1 = plain grey recycling bins; Condition 2 = identical-sized bins fitted with cartoon-eyes decals.</li>
<li><strong>Structured Covert Non-Participant Observation & Inter-Observer Reliability:</strong> Two trained researchers sit unobtrusively at corner tables (covert in a public canteen space avoids Hawthorne reactivity) using operationalised <strong>event-sampling</strong> behavioural categories: (1) <em>Item placed cleanly inside recycling bin</em> vs (2) <em>Recyclable bottle/can placed in general waste or left on table</em>. A 20-minute <strong>pilot observation</strong> calibrates categories first until inter-observer tally correlation reaches $r \ge +0.85$.</li>
<li><strong>Descriptive Presentation & Ethics:</strong> Calculate percentage recycled in each condition and display on a labelled <strong>bar chart</strong> (gaps between Condition 1 and Condition 2 bars). Ethically, college principal gatekeeper permission is obtained beforehand, only public canteen disposal is tallied with zero names/photos recorded (confidentiality/privacy), and a summary noticeboard debrief poster afterwards allows feedback.</li>
</ul>`
  },

  {
    order: 13,
    title: 'Worked Quantitative & Graph Critique Scenario (Unit 2 Section B Classic)',
    content: String.raw`<p>Practise spotting multiple errors in a researcher summary table and graph plan—a staple WJEC Unit 2 question!</p>` +
    callout('case', 'Scenario:', 'A researcher correlates Weekly Hours of Part-Time Paid Work (X) against Average Nightly Sleep in Minutes (Y) across 12 Year 12 students. She calculates a correlation coefficient of r = -1.34, concludes "Working part-time jobs directly destroys teenagers\' brain sleep centres!", and draws a histogram with gaps between bars to display each student\'s pair of scores.') +
    String.raw`<h4>Three Razor-Sharp Corrections</h4>
<ol>
<li><strong>Impossible correlation coefficient ($r = -1.34$):</strong> Mathematical error! Every correlation coefficient MUST lie between $-1.00$ and $+1.00$; $-1.34$ is impossible (she likely meant a strong negative correlation such as $r = -0.74$).</li>
<li><strong>Illegitimate causal conclusion from a correlation:</strong> Writing <em>"directly destroys..."</em> confuses correlation with causation! No IV was manipulated: an unmeasured third variable (such as household financial stress or late-night smartphone scrolling) could cause both longer work shifts and shorter sleep!</li>
<li><strong>Two graph errors at once!</strong> First, correlational pairs of continuous co-variables $(x, y)$ must be plotted on a <strong>scattergram</strong> (one dot per student), NOT a histogram! Second, even if plotting a single continuous distribution on a histogram, histogram bars <strong>touch with zero gaps</strong>!</li>
</ol>` +
    practice(
      'Write a precise, non-causal interpretation of what a genuine correlation of r = -0.74 between Weekly Hours of Part-Time Work and Nightly Sleep Minutes actually shows.',
      '<p>A correlation coefficient of $r = -0.74$ indicates a <strong>strong negative linear relationship</strong> between weekly part-time work hours and average nightly sleep duration: as the number of hours Year 12 students work in part-time jobs increases, their average nightly sleep in minutes tends consistently to decrease (though correlation alone cannot prove work hours directly cause the sleep reduction).</p>'
    )
  },

  {
    order: 14,
    title: 'Complete WJEC AS Psychology Exam Strategy: Pacing Unit 1 & Unit 2',
    content: String.raw`<p>Before sitting your mock or live WJEC AS papers, lock in this calm, marks-per-minute game plan across both 90-minute, 80-mark exams (~<strong>$1.1\text{ minutes per mark}$</strong>):</p>
<ul>
<li><strong>AS Unit 1 (Psychology: Past to Present: 1 hr 30 min, 80 marks):</strong>
  <ul>
  <li>Read the command words carefully: <em>"Describe" / "Explain"</em> = pure AO1/AO2 depth (mechanisms, exact study numbers, relationship application); <em>"Evaluate" / "Make judgements on" / "Compare"</em> = AO3 critical weighing!</li>
  <li>In <strong>relationship formation</strong> questions, name the exact assumption first, define it in one sentence, then trace step-by-step how it sparks or sustains romantic attraction (never drift into general therapy!).</li>
  <li>In <strong>classic evidence</strong> questions, quote exact sample sizes and numbers ($41\text{ vs }41$ in Raine; $12/14 = 86\%$ in Bowlby; $7\text{ pairings}$ in Watson; $40.8\text{ vs }31.8\text{ mph}$ & $32\%$ glass in Loftus; $35\% \rightarrow 32\%$ US wealth paradox in Myers & Diener).</li>
  </ul>
</li>
<li><strong>AS Unit 2 (Psychology: Using Psychological Concepts: 1 hr 30 min, 80 marks):</strong>
  <ul>
  <li>Ring-fence ~<strong>22 to 25 minutes</strong> for the <strong>Section A Contemporary Debate</strong>: explore BOTH sides using named studies + explicit ethical, social and economic implications (and NEVER forget children if EWT comes up!).</li>
  <li>In <strong>Section B Research Methods</strong>, <strong>contextualise every single sentence</strong>! Never write "the IV" or "participants" alone—write "whether bins had watching eyes" and "sixth-formers in the canteen"!</li>
  </ul>
</li>
</ul>`
  },

  {
    order: 15,
    title: 'Congratulations: Full WJEC AS Psychology Course Complete!',
    content: String.raw`<p>Outstanding achievement! You have completed all <strong>10 lessons (150 pages)</strong> of <strong>WJEC AS Psychology (Units 1 and 2)</strong>, building an unshakeable foundation both for your AS exams and for <strong>WJEC A2 Psychology (Units 3 and 4)</strong>!</p>
<ul>
<li><strong>Lesson 10 Recap:</strong>
  <ul>
  <li><em>Levels of Measurement:</em> Nominal (categories), Ordinal (ranks, unequal steps), Interval/Ratio (equal objective units).</li>
  <li><em>Central Tendency & Dispersion:</em> Mode, Median (outlier-proof!), Mean ($\bar{x} = \frac{\sum x}{n}$); Range vs Standard Deviation (small SD = tightly clustered consistency; large SD = wide spread).</li>
  <li><em>Graphs & Distributions:</em> Bar chart (gaps, discrete), Histogram (touching bars, continuous), Line graph, Pie chart ($\frac{f}{N} \times 360^\circ$), Scattergram ($r$ from $-1.0$ to $+1.0$); Normal vs Positive/Negative skew.</li>
  <li><em>Reliability & Validity:</em> Split-half, Test-retest & Inter-observer reliability ($r \ge +0.80$); Internal, Ecological, Population, Temporal, Face, Concurrent, Predictive & Construct validity.</li>
  </ul>
</li>
<li><strong>Next step:</strong> Test your recall across all <strong>10 interactive Unit Quizzes</strong> attached to this course!</li>
</ul>` + checkpoint(
      'Final Course Mastery Check: Which pair of correlation coefficient and reliability/validity test is 100% accurate?',
      [
        { label: 'r = -0.88 represents a stronger linear relationship than r = +0.54, and correlating a new anxiety scale against an established gold-standard clinical scale tests concurrent validity', correct: true, feedback: '100% distinction-level mastery! Strength is determined by closeness to 1.00 regardless of +/- sign (0.88 > 0.54), and comparing a new scale against a proven benchmark at the same time establishes concurrent validity. You are ready to ace WJEC AS Psychology!' },
        { label: 'r = +0.54 is stronger than r = -0.88 because positive numbers are bigger than negative numbers', correct: false, feedback: 'Remember the golden scattergram rule: the sign (+/-) shows only slope direction, while the magnitude (0.88 vs 0.54) shows strength!' },
        { label: 'Histograms always have wide gaps between bars and measure nominal categories', correct: false, feedback: 'That describes a bar chart! Histograms display continuous numerical intervals with touching bars and zero gaps.' },
        { label: 'The mean is completely unaffected by extreme anomalous outliers', correct: false, feedback: 'The MEDIAN and MODE resist extreme outliers; the MEAN is pulled strongly toward anomalous scores!' }
      ]
    )
  }
];