import { base44 } from '@/api/base44Client';

// Higher-reasoning model for deeper, specification-accurate explanations while keeping language plain.
export const EXPLAIN_MODEL = 'gemini_3_1_pro';

export function stripSlideContext(html, maxChars = 2200) {
  if (!html) return '';
  return String(html)
    .replace(/<div class="tutor-checkpoint[\s\S]*?<\/div>\s*<\/div>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxChars);
}

export const LEVELS = [
  {
    label: 'Clear step-by-step explanation',
    instruction: 'Use plain, everyday words that even a bright 10-year-old can follow effortlessly, while keeping the full academic accuracy, logic and exact distinctions of the course. Whenever you use a technical term or symbol, explain what it means straight away in simple words, then show WHY the rule or mechanism works and HOW it applies on a concrete real example from the topic.'
  },
  {
    label: 'Simpler & smaller steps',
    instruction: 'The learner found the previous explanation hard to follow. Break the logic into even smaller micro-steps using simpler everyday words and one concrete worked example with real values or a real situation from the lesson. Never repeat the exact wording of a textbook definition without unpacking every piece.'
  },
  {
    label: 'Build from zero',
    instruction: 'Assume zero prior knowledge. Start from the most basic everyday idea first, define every single specialist word or symbol in plain English before using it, and build up step by step to the full lesson concept.'
  }
];

export const MATHS_SOLVER_LEVELS = [
  { label: 'Step-by-step maths', instruction: 'Break the maths logic down into small, simple steps — one single algebraic or numerical operation per step, with no unnecessary words.' },
  { label: 'Smaller steps', instruction: 'Break every calculation and rearrangement into even smaller, simpler mathematical steps — show each arithmetic move, sign change, expansion and cancellation on its own step, with no unnecessary words.' },
  { label: 'Smallest micro-steps', instruction: 'Show the smallest possible mathematical micro-steps from the formula to the result — one tiny arithmetic or algebraic action per step, naming only the operation and showing the resulting expression.' }
];

// Shared by the explanation and the follow-up chat: simple words first, analogies only when they truly fit.
const PLAIN_LANGUAGE_RULES = `- Simple must still be correct: keep the real meaning of the subject, just say it in easy words.
- Explain the actual thing directly. Do NOT use analogies or "think of it like…" / "imagine…" comparisons by default — most explanations need none.
- Only use a comparison if it matches how the real thing works step for step and genuinely makes it clearer. Never use one that is only loosely related, made-up or could give the wrong idea.
- When an example helps, prefer a real one from the topic itself (for example real numbers, a real object or a real situation from the lesson) instead of an analogy.`;

const EXPLANATION_SCHEMA = {
  type: 'object',
  properties: {
    formula_to_use: { type: 'string' },
    steps: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string' },
    key_terms: {
      type: 'array',
      items: {
        type: 'object',
        properties: { term: { type: 'string' }, meaning: { type: 'string' } },
        required: ['term', 'meaning']
      }
    },
    visual: {
      type: 'object',
      properties: {
        kind: { type: 'string', enum: ['none', 'graph', 'diagram'] },
        title: { type: 'string' },
        caption: { type: 'string' },
        drawing_brief: { type: 'string' },
        chart_type: { type: 'string', enum: ['line', 'bar', 'scatter'] },
        x_label: { type: 'string' },
        y_label: { type: 'string' },
        series: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              points: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: { x: { type: 'number' }, y: { type: 'number' } },
                  required: ['x', 'y']
                }
              }
            },
            required: ['name', 'points']
          }
        }
      }
    },
    maths_breakdown: {
      type: 'object',
      properties: {
        equation: { type: 'string' },
        symbol_meanings: { type: 'array', items: { type: 'object', properties: { symbol: { type: 'string' }, meaning: { type: 'string' } }, required: ['symbol', 'meaning'] } },
        worked_steps: { type: 'array', items: { type: 'string' } },
        check_line: { type: 'string' }
      }
    }
  },
  required: ['steps', 'summary']
};

function buildCourseContextBlock({ courseTitle, qualification, subject, pageTitle, pageContext, questionContext }) {
  const meta = [
    courseTitle && `Course: ${courseTitle}`,
    qualification && `Qualification: ${qualification}`,
    subject && `Subject: ${subject}`,
    pageTitle && `Current page: ${pageTitle}`,
  ].filter(Boolean).join(' | ');
  const cleanSlide = stripSlideContext(pageContext);
  return [
    meta && `Context (${meta})`,
    questionContext && `Original question:\n"""${questionContext.slice(0, 1200)}"""`,
    cleanSlide && `Surrounding lesson page text (use this to resolve symbols, variables and exact curriculum context, while focusing your explanation on what the learner highlighted):\n"""${cleanSlide}"""`
  ].filter(Boolean).join('\n\n');
}

export function requestExplanation({
  text,
  lessonTitle,
  pageTitle = '',
  pageContext = '',
  courseTitle = '',
  subject = '',
  qualification = '',
  level = 0,
  conciseMaths = false,
  questionContext = ''
}) {
  if (conciseMaths) {
    const mathsLevel = MATHS_SOLVER_LEVELS[level] || MATHS_SOLVER_LEVELS[0];
    return base44.integrations.Core.InvokeLLM({
      model: EXPLAIN_MODEL,
      prompt: `You are explaining a Mathematics past paper solution step or full solution for "${lessonTitle}".

${questionContext ? `Original question:\n"""${questionContext.slice(0, 1200)}"""\n\n` : ''}Highlighted maths to explain:
"""${text}"""

${mathsLevel.instruction}

Rules — FOLLOW STRICTLY:
- This is pure mathematics logic: NO unnecessary explanation, NO wordy prose, NO analogies, NO stories, NO filler sentences.
- British English spelling throughout.
- Write EVERY mathematical symbol, number, variable, fraction, formula and equation in LaTeX wrapped in single dollar signs ($...$). Never write raw plain-text maths like "x^2" or "a/b" — use $x^2$ and $\\frac{a}{b}$.
- Inside JSON strings, escape every LaTeX backslash as a double backslash (for example \\\\frac, \\\\times, \\\\sqrt, \\\\pi, \\\\theta).
- formula_to_use (REQUIRED — MUST ALWAYS BE STATED): State the exact mathematical formula, identity, theorem or algebraic rule used (for example, "Quadratic formula: $x = \\\\frac{-b \\\\pm \\\\sqrt{b^2 - 4ac}}{2a}$", "Area of a trapezium: $A = \\\\frac{1}{2}(a + b)h$", "Index law: $a^m \\\\div a^n = a^{m-n}$", or "Linear equation balance rule: perform the same inverse operation on both sides"). Never leave formula_to_use blank.
- steps: Break the working into small, simple steps in logical order (up to 10 steps as needed).
  - ONE single operation per step (identify given values, substitute into the formula, evaluate one power/bracket, rearrange one term, simplify, state result).
  - Never combine two algebraic or arithmetic moves into a single step.
  - Format each step concisely as: "<2–6 word action>: $<mathematical line>$" — for example: "Substitute $u = 4$, $a = 3$, $t = 5$: $v = 4 + 3 \\\\times 5$", then "Multiply $3 \\\\times 5$: $v = 4 + 15$", then "Add $4 + 15$: $v = 19$".
- summary: State ONLY the final mathematical result concisely in $...$ LaTeX (with units or rounding if relevant), with no extra chatty words.
- Leave key_terms empty ([]) and omit maths_breakdown (since formula_to_use and steps already carry the full mathematical working).
- Set visual.kind to "graph" ONLY if plotting a coordinate function/curve directly represents the equation; otherwise set visual.kind to "none".`,
      response_json_schema: EXPLANATION_SCHEMA
    });
  }

  const contextBlock = buildCourseContextBlock({ courseTitle, qualification, subject, pageTitle, pageContext, questionContext });

  return base44.integrations.Core.InvokeLLM({
    model: EXPLAIN_MODEL,
    prompt: `You are an expert, deeply insightful subject tutor helping a learner master the lesson "${lessonTitle}".

${contextBlock ? `${contextBlock}\n\n` : ''}The learner highlighted this exact part and wants it explained properly:
"""${text}"""

${(LEVELS[level] || LEVELS[0]).instruction}

Rules:
- British English spelling throughout.
${PLAIN_LANGUAGE_RULES}
- Teach with genuine intellectual depth, never vague one-line paraphrases or empty truisms:
  1. Unpack WHAT each concept, rule or symbol in the highlight actually means in plain English.
  2. Explain WHY it works that way or WHEN a student must choose/apply it (the exact condition, cause-and-effect link, or decision rule).
  3. Show HOW it works on a concrete, specific example from the highlighted text or lesson topic (with real variables, numbers, or a real scenario — never abstract placeholders).
  4. If the highlight contrasts two or more terms (for example $H_0$ vs $H_1$, directional vs non-directional, reliability vs validity, mitosis vs meiosis), explicitly pinpoint the exact difference and the classic mistake learners must avoid.
- Explain the ENTIRE highlighted text, even if it is long — do not stop after the first sentence or idea. Use 3 to 8 crisp, logical steps as needed.
- Every mathematical or statistical symbol, subscript, superscript, variable, inequality, fraction or equation MUST be written in LaTeX wrapped in single dollar signs (for example $H_0$, $H_1$, $p \\le 0.05$, $r_s$, $8 - (-3)$, $\\frac{a}{b}$) across steps, summary and key_terms. Never write raw plain-text notation like "H_0", "x^2" or "1/2".
- Your reply is JSON: inside every JSON string, write each LaTeX backslash as a double backslash (for example \\\\frac, \\\\times, \\\\le, \\\\theta) so the commands survive JSON parsing intact.
- Break the explanation into clear, numbered-list steps: one distinct idea, causal link, or calculation move per step (1 to 3 short, clear sentences per step).
- State the reason BEFORE any algebra, calculation or technical move, and never chain two calculations into one step.
- summary ("In short"): Write one or two sharp, memorable sentences that capture the exact core rule or takeaway (not a vague restatement).
- key_terms: Include the 2 to 5 most important specialist terms or symbols from the highlight. For each:
  - term: the term or LaTeX symbol (wrap symbols in $...$, e.g. "$H_0$ (Null hypothesis)" or "Directional hypothesis").
  - meaning: a precise, plain-English definition stating both what it is and what it does in this topic (not a truncated fragment).
- If the highlighted text contains an equation, formula, calculation or quantitative working (not merely a standalone symbol label like $H_0$), also fill in maths_breakdown:
  - equation: the main equation or formula only, written in LaTeX and wrapped in single dollar signs, for example $T = \\\\frac{1}{f}$. No words outside the dollar signs.
  - symbol_meanings: EVERY symbol or term in that equation, each with its meaning in plain everyday words. The "symbol" field is the bare LaTeX symbol with no dollar signs around it (for example "\\\\theta" or "v"); the "meaning" field explains it in plain words.
  - worked_steps: work the maths through in tiny steps. Each step states ONE single move in plain words first (why you do it), then shows the result in LaTeX between single dollar signs. Show EVERY intermediate line — never skip, merge or jump ahead. If the highlight only states a formula, apply it to one simple worked example using realistic values from the lesson, saying each substitution separately.
  - check_line: one plain-English sentence checking the final result makes sense (right size, right units, sensible).
  - If there is no equation, formula or calculation, omit maths_breakdown.
- Then decide whether a picture would make this much easier to understand:
  - If a graph or chart of numbers would help (for example a trend, distribution, correlation, or group comparison), set visual.kind to "graph" and provide chart_type ("line", "bar" or "scatter"), plain-text x_label and y_label, and series with 3-6 numbered points each using realistic values consistent with the lesson.
  - Otherwise, if a labelled 2D textbook diagram or flowchart would help the learner see a structure, mechanism or decision tree, set visual.kind to "diagram" and write a detailed drawing_brief describing the exact boxes/structures, British English labels and arrow directions.
  - If no picture would genuinely help, set visual.kind to "none".`,
    response_json_schema: EXPLANATION_SCHEMA
  });
}

// Splits a highlight into its sentences so the learner can pick one to discuss.
export function splitIntoParts(text) {
  const parts = String(text || '')
    .replace(/([.!?])\s+(?=[A-Z0-9$("'“‘])/g, '$1\u2063')
    .split('\u2063')
    .map(part => part.trim())
    .filter(part => part.length > 2);
  return parts.length > 1 ? parts.slice(0, 8) : [];
}

function describeExplanation(explanation) {
  if (!explanation) return '(not shown yet)';
  const maths = explanation.maths_breakdown;
  return [
    explanation.formula_to_use && `Formula to use: ${explanation.formula_to_use}`,
    ...(explanation.steps || []).map((step, index) => `Step ${index + 1}: ${step}`),
    maths?.equation && `Equation: ${maths.equation}`,
    ...(maths?.symbol_meanings || []).map(item => `${item.symbol} means ${item.meaning}`),
    ...(maths?.worked_steps || []).map((step, index) => `Maths step ${index + 1}: ${step}`),
    explanation.summary && `Summary: ${explanation.summary}`
  ].filter(Boolean).join('\n');
}

// One tutor reply in the follow-up discussion. Plain text (not JSON), so LaTeX backslashes stay intact.
export async function requestFollowUp({
  selectionText,
  lessonTitle,
  pageTitle = '',
  pageContext = '',
  courseTitle = '',
  subject = '',
  qualification = '',
  explanation,
  level,
  focus,
  history,
  question,
  conciseMaths = false
}) {
  const conversation = history
    .slice(-10)
    .map(m => `${m.role === 'user' ? 'Learner' : 'Tutor'}${m.about ? ` (about ${m.about})` : ''}: ${m.text}`)
    .join('\n\n');

  const replyInstruction = conciseMaths
    ? `How to reply (Mathematics past paper logic — concise and direct):
- State the Formula / Rule to use first if a formula or algebraic rule applies.
- Break the mathematical working into small, simple numbered steps (1., 2., 3., ...), one single operation per step, showing every intermediate line.
- NO unnecessary prose, NO analogies, NO chatty filler — keep wording to short action labels plus the maths.
- Write all maths in LaTeX between single dollar signs, e.g. $x = \\frac{8}{2} = 4$. Never write plain-text maths like x^2 or 1/2.
- If the learner suggests a working or answer, state directly whether it is correct and show the exact step where any slip occurred.
- Plain text only: no Markdown headings, no bold markers, no code blocks.`
    : `How to reply:
- ${LEVELS[level]?.instruction || LEVELS[0].instruction}
- British English spelling throughout.
${PLAIN_LANGUAGE_RULES}
- Answer exactly what they asked and link it back to the highlighted lesson text. If they are still confused, explain it a different way from before (smaller steps, simpler words, or a worked example with real values from the lesson) rather than repeating the same words.
- Put each step of reasoning on its own line, numbered when there is more than one step. State the reason before each calculation and show every intermediate line.
- Write all maths in LaTeX between single dollar signs, for example $T = \\frac{1}{f}$. Never write maths as plain text such as 1/f or x^2.
- If they give their own answer or reasoning, tell them clearly whether it is right and why.
- If the question has nothing to do with this lesson, say so kindly in one sentence and steer back to the highlighted topic.
- Keep it under 180 words unless a calculation genuinely needs more.
- Finish with one short question that checks they followed, unless they have said they understand.
- Plain text only: no Markdown headings, no bold markers, no code blocks.`;

  const contextBlock = buildCourseContextBlock({ courseTitle, qualification, subject, pageTitle, pageContext });

  const reply = await base44.integrations.Core.InvokeLLM({
    model: EXPLAIN_MODEL,
    prompt: `You are an expert, patient subject tutor continuing a conversation with a learner about "${lessonTitle}".

${contextBlock ? `${contextBlock}\n\n` : ''}The learner highlighted this part:
"""${selectionText}"""

You already explained it like this:
${describeExplanation(explanation)}
${focus ? `\nThe learner is asking specifically about this part (${focus.label}):\n"""${focus.text}"""\n` : ''}
Conversation so far:
${conversation || '(this is their first follow-up question)'}

The learner's new message:
"""${question}"""

${replyInstruction}`
  });

  return String(reply ?? '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^#+\s*/gm, '')
    .trim();
}