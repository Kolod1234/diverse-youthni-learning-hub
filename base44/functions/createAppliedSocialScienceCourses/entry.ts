import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';

const urls = {
  criminology: 'https://www.wjec.co.uk/media/21xjkr24/wjec-applied-diploma-in-criminology-spec-e-22-06-22-1.pdf',
  psychology: 'https://www.wjec.co.uk/media/y1nk51u4/as-a-level-psychology-specification.pdf',
  health: 'https://ccea.org.uk/downloads/docs/Specifications/GCE/GCE%20Health%20and%20Social%20Care%20%282016%29/GCE%20Health%20and%20Social%20Care%20%282016%29-specification-Standard_3.pdf',
};

const curricula = {
  criminology_certificate: {
    course: ['WJEC Level 3 Applied Certificate in Criminology', 'WJEC', 'criminology', 'as', 180, 'The official 180 GLH Applied Certificate route. This is the first half of the Diploma and is equivalent in size to one AS level; it is not titled AS by WJEC.'],
    lessons: [
      ['Unit 1: Changing Awareness of Crime — Mandatory, internally assessed', 'Changing Awareness of Crime', 'Types of crime; reasons crime is unreported; consequences of unreported crime; media representation; public perception; campaigns for change; planning and justifying a campaign.'],
      ['Unit 2: Criminological Theories — Mandatory, externally assessed', 'Criminological Theories', 'Social construction of criminality; biological, individualistic and sociological theories; evaluating evidence; applying theories to crime; policy development; 90-minute external assessment.'],
    ],
  },
  criminology_diploma: {
    course: ['WJEC Level 3 Applied Diploma in Criminology — Diploma Extension', 'WJEC', 'criminology', 'a2', 180, 'The second 180 GLH of the official Applied Diploma. Learners complete this after Certificate Units 1 and 2; WJEC does not title this stage A2.'],
    lessons: [
      ['Unit 3: Crime Scene to Courtroom — Mandatory, internally assessed', 'Crime Scene to Courtroom', 'Personnel and techniques in criminal investigations; processing evidence; rights of individuals; prosecution; trial processes; rules of evidence; validity of information; drawing conclusions and reviewing verdicts.'],
      ['Unit 4: Crime and Punishment — Mandatory, externally assessed', 'Crime and Punishment', 'Law making; organisation and roles of criminal justice agencies; models of criminal justice; aims and forms of punishment; effectiveness; social control; policy evaluation; 90-minute external assessment.'],
    ],
  },
  psychology_as: {
    course: ['WJEC AS Psychology', 'WJEC', 'psychology', 'as', 180, 'Official WJEC AS Psychology covering Units 1 and 2, including the five approaches, classic evidence, debates and research methods.'],
    lessons: [
      ['AS Unit 1: Psychology — Past to Present', 'Psychology: Past to Present', 'Biological, psychodynamic, behaviourist, cognitive and positive approaches; assumptions, therapies, classic research, strengths, weaknesses, comparisons and conclusions.'],
      ['AS Unit 2: Psychology — Using Psychological Concepts', 'Using Psychological Concepts', 'Contemporary debates; principles of research; social and developmental psychology; applying research methods to novel scenarios; ethics, reliability, validity and data handling.'],
    ],
  },
  psychology_a2: {
    course: ['WJEC A2 Psychology', 'WJEC', 'psychology', 'a2', 180, 'Official WJEC A2 Psychology covering real-world behaviours, controversies, personal investigations and advanced research methods.'],
    lessons: [
      ['A2 Unit 3: Psychology — Implications in the Real World', 'Implications in the Real World', 'Study of behaviours: addictive, autistic spectrum, bullying, criminal, schizophrenia and stress; biological, individual-differences and social explanations; methods of modifying behaviour; controversies in psychology.'],
      ['A2 Unit 4: Psychology — Applied Research Methods', 'Applied Research Methods', 'Personal investigations using current WJEC titles; planning, conducting and evaluating investigations; inferential and descriptive analysis; applying research methods to novel scenarios; scientific reporting and ethics.'],
    ],
  },
  health_as_single: {
    course: ['CCEA AS Health and Social Care: Single Award', 'CCEA', 'health_social_care', 'as', 180, 'Official CCEA GCE AS Health and Social Care Single Award (S9805, 180 GLH). Covers all three compulsory units: AS 1 Promoting Quality Care (internal portfolio, 25% of AS / 10% of A Level), AS 2 Communication in Health, Social Care and Early Years Settings (internal portfolio, 25% of AS / 10% of A Level) and AS 3 Health and Well-Being (2-hour external examination, 50% of AS / 20% of A Level).'],
    lessons: [
      ['Unit AS 1: Promoting Quality Care (Compulsory, Internal Portfolio, 25% of AS / 10% of A Level)', 'Unit AS 1: Promoting Quality Care', 'Values of care; UNCRC, SENDO/SEND Act NI 2016, Safeguarding Vulnerable Groups NI Order 2007, Human Rights Act 1998, DDA 1995/2006, Mental Health NI Order 1986, Health and Safety at Work NI Order 1978 (COSHH and RIDDOR); setting policies; poor-practice investigation; internal portfolio assessment.'],
      ['Unit AS 2: Communication in Health, Social Care and Early Years Settings (Compulsory, Internal Portfolio, 25% of AS / 10% of A Level)', 'Unit AS 2: Communication in Health, Social Care and Early Years Settings', 'Verbal, non-verbal, written and electronic communication; positive factors; barriers and overcoming them; observing team communication; critically evaluating an interaction; internal portfolio assessment.'],
      ['Unit AS 3: Health and Well-Being (Compulsory, External 2-hour Exam, 50% of AS / 20% of A Level)', 'Unit AS 3: Health and Well-Being', 'Concepts of health and well-being; PIES needs; biological, lifestyle and socio-economic factors; anti-discriminatory practice; health promotion approaches (medical, social change, educational, behaviour change, fear arousal) and organisations; 2-hour external examination.'],
    ],
  },
  health_as_double: {
    course: ['CCEA AS Health and Social Care: Double Award', 'CCEA', 'health_social_care', 'as', 360, 'Official CCEA GCE AS Health and Social Care Double Award (S9807, 360 GLH). Candidates complete five compulsory units (AS 1, AS 2, AS 3, AS 4 and AS 6) and choose one 2-hour external examination option (either AS 5 Adult Service Users or AS 7 Understanding the Physiology of Health and Illness).'],
    lessons: [
      ['Unit AS 1: Promoting Quality Care (Compulsory, Internal Portfolio, 12.5% of AS / 5% of A Level)', 'Unit AS 1: Promoting Quality Care', 'Values of care; NI statutory framework including COSHH and RIDDOR; setting policies; poor-practice investigation; internal portfolio assessment.'],
      ['Unit AS 2: Communication in Health, Social Care and Early Years Settings (Compulsory, Internal Portfolio, 12.5% of AS / 5% of A Level)', 'Unit AS 2: Communication in Health, Social Care and Early Years Settings', 'Communication types, factors, barriers and adaptations; team observation and critical evaluation of an interaction; internal portfolio assessment.'],
      ['Unit AS 3: Health and Well-Being (Compulsory, External 2-hour Exam, 25% of AS / 10% of A Level)', 'Unit AS 3: Health and Well-Being', 'Concepts of health and well-being; factors affecting health; discrimination; five approaches to health promotion and NI organisations; 2-hour external examination.'],
      ['Unit AS 4: Safeguarding Children (Compulsory, Internal Portfolio, 12.5% of AS / 5% of A Level)', 'Unit AS 4: Safeguarding Children', 'PIES developmental norms for a child aged 1 to 8 in an early years setting; caring for children; types and indicators of abuse and vulnerability; Children (NI) Order 1995 and safeguarding policies/procedures; responding to disclosure; internal portfolio assessment.'],
      ['Unit AS 5: Adult Service Users (Double Award Option: choose AS 5 or AS 7, External 2-hour Exam, 25% of AS / 10% of A Level)', 'Unit AS 5: Adult Service Users', 'PIES needs of adults across disability, mental health and older age; informal carers; statutory, voluntary and private provision; NI legislation, values of care and care planning; 2-hour external examination.'],
      ['Unit AS 6: Holistic Therapies (Compulsory, Internal Portfolio, 12.5% of AS / 5% of A Level)', 'Unit AS 6: Holistic Therapies', 'Three holistic therapies (history, uses, treatment and safety); comparative analysis of medical treatments and holistic therapies across cost, availability, duration and side effects; current trends; application in a care setting; internal portfolio assessment.'],
      ['Unit AS 7: Understanding the Physiology of Health and Illness (Double Award Option: choose AS 5 or AS 7, External 2-hour Exam, 25% of AS / 10% of A Level)', 'Unit AS 7: Understanding the Physiology of Health and Illness', 'Cells, tissues and homeostasis; nervous system (CNS/PNS/autonomic/somatic); endocrine system and nervous-endocrine links; digestive system (mouth to large intestine, villi, pancreas, liver, gall bladder); urinary system (nephron filtration, reabsorption, secretion, ADH osmoregulation); disorders of these four systems and holistic impacts; 2-hour external examination.'],
    ],
  },
  health_a2_single: {
    course: ['CCEA A2 Health and Social Care: Single Award', 'CCEA', 'health_social_care', 'a2', 180, 'Official CCEA GCE A2 Health and Social Care Single Award (A9808, 180 A2 GLH / 360 total GLH). Candidates complete compulsory Unit A2 3 Providing Services (2-hour pre-release external exam, 30% of A Level) and choose two internal portfolio units from A2 1, A2 2, A2 4 and A2 5 (15% of A Level each). Units A2 6 and A2 7 are Double Award only and excluded here.'],
    lessons: [
      ['Unit A2 1: Applied Research (Single Award Option: choose 2 from A2 1, A2 2, A2 4, A2 5, Internal Portfolio, 15% of A Level)', 'Unit A2 1: Applied Research', 'Research process in health, social care and early years; aims, literature review, primary methods, piloting, sampling, ethics, data presentation, analysis, evaluation and recommendations; internal portfolio assessment.'],
      ['Unit A2 2: Body Systems and Physiological Disorders (Single Award Option: choose 2 from A2 1, A2 2, A2 4, A2 5, Internal Portfolio, 15% of A Level)', 'Unit A2 2: Body Systems and Physiological Disorders', 'Structure, function and control of the circulatory and respiratory systems; monitoring pulse, blood pressure, breathing rate and peak flow around exercise; investigating one circulatory or respiratory disorder and holistic PIES impacts; internal portfolio assessment.'],
      ['Unit A2 3: Providing Services (Compulsory, External 2-hour Pre-Release Exam, 30% of A Level)', 'Unit A2 3: Providing Services', 'Service provision in Northern Ireland; legislation and policy; statutory, voluntary, private and informal sectors; care planning cycle; access barriers; practitioner roles, MDTs and quality assurance; compulsory 2-hour pre-release external examination.'],
      ['Unit A2 4: Public Health and Health Promotion (Single Award Option: choose 2 from A2 1, A2 2, A2 4, A2 5, Internal Portfolio, 15% of A Level)', 'Unit A2 4: Public Health and Health Promotion', 'Public health priorities and health inequalities in Northern Ireland; PHA and Making Life Better; approaches (medical, social change, educational, behaviour change, fear arousal, empowerment); planning, preparing evaluation tools for, delivering and evaluating a health promotion activity; internal portfolio assessment.'],
      ['Unit A2 5: Supporting the Family (Single Award Option: choose 2 from A2 1, A2 2, A2 4, A2 5, Internal Portfolio, 15% of A Level)', 'Unit A2 5: Supporting the Family', 'Changing family structures; caring for vulnerable members; statutory and voluntary family services; significant family issues (poverty, domestic abuse, substance misuse, breakdown, illness and bereavement); internal portfolio assessment.'],
    ],
  },
  health_a2_double: {
    course: ['CCEA A2 Health and Social Care: Double Award', 'CCEA', 'health_social_care', 'a2', 360, 'Official CCEA GCE A2 Health and Social Care Double Award (360 A2 GLH / 720 total GLH). Candidates complete all five compulsory units (A2 1, A2 2, A2 3, A2 4 and A2 5) and choose one 2-hour external examination option: either Unit A2 6 Understanding Human Behaviour or Unit A2 7 Human Nutrition and Health.'],
    lessons: [
      ['Unit A2 1: Applied Research (Compulsory, Internal Portfolio, 7.5% of A Level)', 'Unit A2 1: Applied Research', 'Research process in health, social care and early years; aims, literature review, primary methods, piloting, sampling, ethics, data presentation, analysis, evaluation and recommendations; internal portfolio assessment.'],
      ['Unit A2 2: Body Systems and Physiological Disorders (Compulsory, Internal Portfolio, 7.5% of A Level)', 'Unit A2 2: Body Systems and Physiological Disorders', 'Circulatory and respiratory systems; monitoring pulse, blood pressure, breathing rate and peak flow around exercise; circulatory or respiratory disorder and holistic impacts; internal portfolio assessment.'],
      ['Unit A2 3: Providing Services (Compulsory, External 2-hour Pre-Release Exam, 15% of A Level)', 'Unit A2 3: Providing Services', 'Northern Ireland service provision, policy and legislation; mixed economy of care; care planning cycle; overcoming barriers; MDT roles and quality assurance; compulsory 2-hour pre-release external examination.'],
      ['Unit A2 4: Public Health and Health Promotion (Compulsory, Internal Portfolio, 7.5% of A Level)', 'Unit A2 4: Public Health and Health Promotion', 'NI public health priorities, inequalities and PHA; campaign analysis and approaches; planning, delivering and evaluating a practical health promotion activity; internal portfolio assessment.'],
      ['Unit A2 5: Supporting the Family (Compulsory, Internal Portfolio, 7.5% of A Level)', 'Unit A2 5: Supporting the Family', 'Family structures, caring for vulnerable members, statutory and voluntary support, and family issues; internal portfolio assessment.'],
      ['Unit A2 6: Understanding Human Behaviour (Double Award Option: choose A2 6 or A2 7, External 2-hour Exam, 15% of A Level)', 'Unit A2 6: Understanding Human Behaviour', 'Psychodynamic, behaviourist, social learning/social, cognitive, humanistic and biological perspectives; derived clinical therapies; socio-economic and life-event influences; 2-hour external examination.'],
      ['Unit A2 7: Human Nutrition and Health (Double Award Option: choose A2 6 or A2 7, External 2-hour Exam, 15% of A Level)', 'Unit A2 7: Human Nutrition and Health', 'Macro- and micronutrients; UK SACN DRVs and energy balance; life-stage nutrition; diet-related disorders, allergies and intolerances; socio-cultural food choice; food safety and HACCP; 2-hour external examination.'],
    ],
  },
};

const responseSchema = {
  type: 'object', properties: { lessons: { type: 'array', items: { type: 'object', properties: {
    title: { type: 'string' }, description: { type: 'string' }, learning_objectives: { type: 'array', items: { type: 'string' } },
    slides: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' }, content: { type: 'string' } }, required: ['title', 'content'] } },
  }, required: ['title', 'description', 'learning_objectives', 'slides'] } } }, required: ['lessons'],
};

function courseRecord(key) {
  const item = curricula[key];
  const [title, board, category, stage, hours, description] = item.course;
  return { title, description, qualification_type: 'alevel', alevel_stage: stage, category, level: 'advanced', exam_board: board,
    duration_hours: hours, total_lessons: item.lessons.length, price: 0, is_featured: false,
    tags: [board, category === 'health_social_care' ? 'Health and Social Care' : category[0].toUpperCase() + category.slice(1), stage === 'as' ? 'Year 1' : 'Year 2', 'Official specification'],
    syllabus_url: category === 'criminology' ? urls.criminology : category === 'psychology' ? urls.psychology : urls.health };
}

function promptFor(key, selected) {
  const course = curricula[key].course;
  return `Write complete textbook-quality lessons for learners aged 16–19 following ${course[0]} (${course[1]}). Use the exact official unit scope supplied. Do not rename the qualification or present WJEC Criminology as an AS/A2 qualification.

For EACH requested lesson return exactly one lesson with the exact title and 7 substantive navigation pages: 1 orientation, prior knowledge and precise definitions; 2 connected core teaching; 3 processes, causes and intermediate reasoning; 4 theories, professional practice or evidence compared; 5 an authentic applied case study with limitations and safeguarding/ethical context where relevant; 6 one complete original assessment-style task with annotated model response; 7 varied original practice questions with complete model answers and transparent criteria. Write at least 280 words per page and 1,900 words per lesson; check the completed word count before returning the response. Teach before testing. Distinguish evidence from inference and correlation from causation. Use Northern Ireland context for CCEA and Wales/England jurisdiction accurately for WJEC. Never fabricate studies, law, quotations, statistics or official questions. Label original assessment practice as original. British English. Accessible HTML only: h2, h3, p, ul, ol, table, strong, em, blockquote, details, summary. No markdown, scripts, SVG, images or placeholders.

${selected.map((x, i) => `${i + 1}. SECTION: ${x[0]}\nEXACT TITLE: ${x[1]}\nOFFICIAL SCOPE: ${x[2]}`).join('\n\n')}`;
}

export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') return Response.json({ error: 'Admin access required' }, { status: 403 });
    const body = await req.json();
    const key = String(body.course || '');
    if (!curricula[key]) return Response.json({ error: 'Unknown course', courses: Object.keys(curricula) }, { status: 400 });
    const start = Math.max(0, Number(body.start) || 0);
    const count = Math.min(2, Math.max(1, Number(body.count) || 1));
    const selected = curricula[key].lessons.slice(start, start + count);
    if (!body.confirm) return Response.json({ course: key, start, count: selected.length, total: curricula[key].lessons.length, outline: selected });
    if (!selected.length) return Response.json({ error: 'Batch is outside the course outline' }, { status: 400 });

    const data = courseRecord(key);
    const matches = await base44.asServiceRole.entities.Course.filter({ title: data.title });
    const course = matches[0] || await base44.asServiceRole.entities.Course.create(data);
    const existing = await base44.asServiceRole.entities.Lesson.filter({ course_id: course.id }, 'order', 100);
    const missing = selected.filter(item => !existing.some(lesson => lesson.title === item[1]));
    if (!missing.length) return Response.json({ success: true, course_id: course.id, created: 0, skipped: selected.length });

    const generated = await base44.asServiceRole.integrations.Core.InvokeLLM({ prompt: promptFor(key, missing), response_json_schema: responseSchema, model: 'automatic' });
    if (!generated?.lessons || generated.lessons.length !== missing.length) throw new Error('Lesson generation returned an incomplete batch');
    const records = generated.lessons.map((lesson, index) => {
      const outline = missing[index];
      if (lesson.title !== outline[1] || !Array.isArray(lesson.slides) || lesson.slides.length !== 7) throw new Error(`Lesson validation failed for ${outline[1]}`);
      const words = lesson.slides.reduce((n, slide) => n + slide.content.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length, 0);
      if (words < 1200) throw new Error(`Lesson is too short for publication: ${outline[1]} (${words} words)`);
      return { course_id: course.id, title: lesson.title, description: lesson.description, learning_objectives: lesson.learning_objectives,
        section: outline[0], order: curricula[key].lessons.findIndex(item => item[1] === outline[1]) + 1, content_type: 'richtext', duration_minutes: 90,
        is_preview: start === 0 && index === 0, resources: [{ name: `Official ${data.exam_board} specification`, url: data.syllabus_url, type: 'specification' }],
        slides: lesson.slides.map((slide, slideIndex) => ({ title: slide.title, content: slide.content, order: slideIndex + 1 })) };
    });
    await base44.asServiceRole.entities.Lesson.bulkCreate(records);
    await base44.asServiceRole.entities.Course.update(course.id, { total_lessons: curricula[key].lessons.length });
    return Response.json({ success: true, course_id: course.id, course: data.title, created: records.length, total: curricula[key].lessons.length, titles: records.map(x => x.title) });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}