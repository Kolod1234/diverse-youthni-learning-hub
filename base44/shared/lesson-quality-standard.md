# Lesson quality standard — all subjects (persistent authoring guidance)

This file stores the master authoring standard supplied by the app owner. Apply it
whenever creating, expanding, revising or auditing lessons in this application,
across every subject, curriculum and qualification level.

## 1. Curriculum and coverage
- Identify subject, learner age, qualification, awarding body, course and intended
  outcomes before authoring; check the current official specification.
- Do not confuse stages, units or prerequisites. Label enrichment/extension
  material accurately.
- Map required outcomes to chapters; preserve useful developed content; verify
  facts, terminology, formulas, procedures and data against authoritative
  sources. Never invent evidence, sources, quotations or exam provenance.

## 2. Complete textbook teaching
- Write coherent textbook chapters, not presentation notes. A first-time learner
  must follow without a tutor supplying omitted reasoning.
- Teach purpose, prior knowledge, definitions, principles, mechanisms, examples,
  conditions, exceptions, applications and misconceptions. Define terms before
  depending on them. Explain what happens and why.
- Connected explanatory prose is the main form; lists only where steps,
  conditions or comparisons genuinely benefit; callouts only for precise
  definitions, key relationships, safety or misconceptions.
- Follow the established page format of the target course (e.g. 15 substantive
  pages for GCSE Single Award Science), split at meaningful conceptual
  boundaries. No filler. Consistent heading hierarchy, typography, notation,
  captions, example and answer presentation.

## 3. Explain intermediate reasoning in every subject
- Show every step: no "clearly", "simply", "solve similarly".
- Maths/quantitative: define symbols and domains; show substitutions, algebra,
  conversions, units, signs, checks; exact vs approximate; proper rendered
  notation with stacked fractions.
- Biology/chemistry/physics: identify structures, substances, locations,
  starting conditions; explain each event and causal link; check bonds,
  charges, units, state symbols, scales; explain model limitations.
- English/languages: provide the passage or extract; explain terminology through
  exact words; model writing; distinguish plausible from unsupported readings;
  use licensed/original texts.
- Humanities/social sciences: context, sequence, causation, evidence, competing
  explanations, limitations; accurate maps, timelines, data.
- Computing/business/arts/vocational: worked examples of the actual process;
  test runnable code where feasible; assessment criteria for open work.
- Practical activities: apparatus, preparation, method, variables, measurements,
  risks, analysis, uncertainty, improvements — not decorative flowcharts.

## 4. Worked examples, practice and answers
- Teach before testing. Every worked example: complete problem, justified
  approach, intermediate reasoning, checked result.
- Every practice question has a complete worked answer/model response (hidden
  behind a reveal control in this app). Open-ended questions acknowledge
  defensible alternatives.
- Match command words and difficulty to the qualification; never present
  questions as official examination material.
- Check linked topic quizzes for stale content after revising a lesson; never
  alter learner progress or submit answers to test pages.

## 5. Professional image production (required for every image)
- Visual brief per asset: exact lesson and page, teaching purpose, required
  content, source/data, labels, layout. Plan visuals during lesson planning.
- Production method per content: precise plotting for graphs; accurate technical
  illustration for structures/apparatus; properly licensed authentic images where
  the lesson depends on real evidence; generation tools only for suitable
  original illustration (never as authentic evidence).
- All final images: purposeful composition, crisp lines, resolution sharp at
  largest display size, correctly spelled labels, consistent typography and
  colour conventions, adequate contrast, accurate structures/arrows/leader
  lines, no overlapping labels, clipping, artefacts or misleading perspective.
- Prefer clear 2D textbook diagrams for technical explanations.
- Create the actual final PNG or JPEG asset (no SVG lesson diagrams or
  placeholder paths). Descriptive alt text and a caption with teaching point
  for each image.
- (Owner's instruction was truncated by the platform at section 5; sections
  above capture the full received text. General principles that follow:
  verify final assets visually before publication, audit for label overlaps and
  artefacts, and keep British English spelling throughout.)

## 6. Interactive tutor writing style (owner's standing requirement, Sept 2026)
- Lessons must read as a one-to-one tutoring session, not academic prose. Address
  the student as "you"; weave in a short thinking or prediction question roughly
  every 150 to 250 words ("Pause and predict...", "Your turn...", "Quick check...")
  and let the following text answer it. Vary the phrasing; never repeat the same
  prompt twice; do not convert teaching pages into quizzes.
- Never join or bracket clauses with an em dash (—) or en dash (–). Use full
  stops, commas, colons or brackets. Rewrite ranges as "1945 to 1955".
- No bold UPPERCASE labels run into a paragraph. Every label becomes a proper
  sentence-case <h4> subheading on its own line, followed by the paragraph.
- Short clear sentences (12 to 25 words), one idea per paragraph, no paragraph
  over ~110 words. British English throughout.
- These rules apply to all subjects from the 15-page AS/A-level and GCSE sets
  onward; sociology lessons are being converted via the interactiveSociologyRewrite
  function, which validates every rewritten page (image tags, classes, styles,
  length, key names, question count, zero em dashes) before saving.

## 7. Interactive tutor checkpoint dialogues (owner's standing requirement, Sept 2026)
- Directly after a block that finishes teaching a concept, definition, study or
  finding, insert a small "Tutor check-in" dialogue box: a multiple-choice
  question in the tutor's voice (e.g. "Which of these do you think is not
  material culture?") with 4 options, exactly one correct, drawn from the page's
  material or common misconceptions.
- The widget answers the student instantly: a correct choice earns warm praise
  plus a one-to-two-sentence explanation of why it is right; every wrong choice
  gets its own "Not quite." feedback naming the correct option and explaining
  both why the chosen one is wrong and why the right one is right.
- Checkpoints sit alongside, and never replace, the page's thinking questions,
  practice questions and worked answers. One or two per page, only after new
  concepts have actually been taught; no checkpoints on pages that are purely
  practice, answers or diagrams without new teaching.
- Implementation in this app: the insertTutorCheckpoints function splices
  validated `.tutor-checkpoint` blocks into the lesson HTML at block boundaries
  (existing content, images and answers are never altered), and the front end
  renders them as interactive dialogue boxes via the delegated handler in
  src/components/lesson/tutorCheckpoint.js. New lessons in all subsequent
  courses must include checkpoints in this format from the start.

## Course status: WJEC AS Psychology (Units 1 & 2 — Complete, 10 lessons)
- Qualification: WJEC GCE AS Psychology (1290) (Unit 1: Psychology: Past to Present; Unit 2: Psychology: Using Psychological Concepts). Course ID: `6aaafa7af29e87f59815dcb4`.
- Outline and lessons live in `src/scripts/wjec-as-psych/` (10 lessons × 15 pages = 150 pages, ~50,000 words): Lessons 1–5 cover all five Unit 1 approaches (Biological, Psychodynamic, Behaviourist, Cognitive, Positive), relationship-formation applications, therapies and classic studies (Raine et al., 1997; Bowlby, 1944; Watson & Rayner, 1920; Loftus & Palmer, 1974; Myers & Diener, 1995); Lessons 6–7 cover all five Unit 2 Section A Contemporary Debates across ethical, social and economic implications; Lessons 8–10 cover Unit 2 Section B Principles of Research (Milgram, 1963; Kohlberg, 1968) and full Research Methods, accompanied by 69 page-level vision-audited 2D schematic textbook figures (`lesson-markup.cjs`, with Lessons 1–4 expanded to 12–13 illustrated pages out of 15 and Lessons 5, 9 and 10 enriched; Lessons 5–10 remaining pages and A2 Psychology page-level expansion queued next) and 10 ten-question unit quizzes (`quizzes.cjs`).

## Course status: WJEC A2 Psychology (Units 3 & 4 — Complete, 14 lessons)
- Qualification: WJEC GCE A2 Psychology (Unit 3: Implications in the Real World;
  Unit 4: Applied Research Methods). Course ID: `6aaafa7af2774c68d1a04fb1`.
- Outline lives in `scripts/wjec-a2-psych/outline.cjs` (14 lessons: Lessons 1–6
  cover all six Unit 3 Section A behaviours — Addictive, Autistic Spectrum,
  Bullying, Criminal, Schizophrenia, Stress; Lessons 7–9 cover all five Unit 3
  Section B controversies — Cultural Bias, Sexism, Ethical Costs, Non-Human
  Animals, Scientific Status; Lessons 10–14 cover Unit 4 Applied Research
  Methods — Personal Investigations, Descriptive Statistics & Graphs,
  Inferential Non-Parametric Tests, Novel Scenarios & Reliability/Validity, and
  Full Units 3 & 4 Exam Practice).
- Every lesson has 15 substantive pages (7,000–8,700 words per lesson),
  interactive `.tutor-checkpoint` blocks, hidden-answer practice questions, and
  3 publication-grade 2D textbook diagrams per lesson (42 verified PNGs in
  total, mapped in `src/scripts/wjec-a2-psych/lesson-markup.cjs` under
  `TEXTBOOK_ASSET_URLS` and vision-audited for accurate arrows, British English
  spelling and zero duplicate labels).

## Course plan: WJEC A2 Criminology (Diploma Extension, from Sept 2026)
- Qualification: WJEC Level 3 Applied Diploma in Criminology, Diploma
  Extension course (Units 3 and 4). Unit 3 Crime Scene to Courtroom is
  internally assessed (controlled assignment); Unit 4 Crime and Punishment is
  externally examined. Author against the current WJEC specification PDF
  (wjec-applied-diploma-in-criminology-spec).
- Lesson outline lives in scripts/wjec-a2-crim/outline.cjs (16 lessons:
  8 for Unit 3, 8 for Unit 4). Lessons follow the 15-page structure
  (6,000+ words), tutor voice, thinking questions, hand-authored
  .tutor-checkpoint blocks (markup per section 7), hidden-answer practice,
  and Canvas PNG diagrams in public/lesson-assets/wjec-a2-criminology/
  rendered via scripts/wjec-a2-crim/diagram-helpers.cjs + render-unit3-lN.cjs.
- Apply lesson pages to the course with the scripts/wjec-a2-crim/lN-pages-M.cjs
  files (never regenerate authored pages with the LLM).

## Checkpoint: Part B complete — all access rules (Oct 2026)
- Part B (row-level security hardening) is complete. Every platform entity now
  carries explicit RLS rules applied in batches 1 to 8:
  - Batch 1: Attendance, SiteContent, LMSIntegration, Lesson, ContactInfo,
    AudioNote, Enrollment, FileUpload, PathEnrollment, QuizAttempt, StudyStreak,
    UserProgress, Certificate, ReviewSchedule, Annotation, LessonAnnotation,
    LessonHighlight, SavedSearch, UserPreferences.
  - Batch 2: LessonSnippet, GroupProject, CollaborativeWorkspace,
    CourseEnrollment, ProgramParticipant, PeerReview, WorkbookProgress,
    ScheduledMessage, FileShare, AcademyEnrollment, EventRSVP,
    LessonProgress, PathwayProgress, QuizPerformance.
  - Batch 3: SCORMSession, SCORMSuspendData, Logbook, Rota,
    YouthWorkAttendance, SessionParticipant, CoordinatorRequest,
    CourseTeachingRequest, GroupSessionCalendarSync, LessonBookmark,
    NotificationPreference, TutorOnboarding, TutorRequest, SupportMessage.
  - Batch 4: UserLibraryRole, StudyGroupMessage, Notification,
    SessionReminder, ChatRoom, LearningImpactMetric, LessonMetrics,
    FileActivity, LessonFeedback, xAPIStatement, LessonUnlockKey,
    LMSReportingData, AIAnswerFeedback, SCORMErrorLog.
  - Batch 5: SlideAnalytics, SessionChat, StudyGroupMember, Activity,
    Program, LibraryResource, KahootGame, LiveSession, VideoSession,
    Academy, AssetLibrary, Assignment, BlogPost, Competency.
  - Batch 6: ContentReview, ContentVersion, Course, Event,
    ExpertContentTemplate, InteractiveSimulation, KnowledgeBaseItem,
    LearningPath, LearningPathway, MediaLibrary, PathwayResource, Quiz,
    ReminderConfig, SCORMPackage.
  - Batch 7: Template, YouthWorkQualification, SessionRecording,
    AppVersion, CarouselImage, DailyFact, DiscoverContent,
    InspirationalQuote, LibraryRole, PageSection, PageSectionVariant,
    PartnerLogo, RSSFeed, StudentOfMonth.
  - Batch 8: Achievement, ChallengeParticipant, CommunityPost, Discussion,
    FileComment, LessonDifficulty, LessonQuestion, Review, Challenge,
    ArtGallery, GroupStudySession, SessionQuestion, StudyGroup,
    TutorAvailability.
- Rules follow the owner-supplied templates verbatim (read/create/update/delete
  per entity, using created_by, data.<field> and user_condition role/is_tutor/
  is_coordinator as specified). No rules were merged or simplified.
- Field-level RLS on User (account_banned, ban_reason, banned_at,
  course_access_granted, coordinator_access_granted, deletion_requested_at)
  remains admin-only.
- Next: verify no entity was missed by diffing the entity directory against the
  batches above; re-audit any entity whose rules diverge from the template.

## Course status: CCEA GCE Health and Social Care (Single Award and Double Award separated across AS and A2)
- Single Award and Double Award are strictly separated in accordance with the official CCEA GCE Health and Social Care (2016) specification:
  - `CCEA AS Health and Social Care: Single Award` (`6b12fdf788b06d92ad09d7e1`, Cash-in S9805, 180 GLH): 4 lessons covering compulsory AS 1 Promoting Quality Care (internal portfolio, 25% AS / 10% A Level), AS 2 Communication in Health, Social Care and Early Years Settings (internal portfolio, 25% AS / 10% A Level) and AS 3 Health and Well-Being (2-hour external exam, 50% AS / 20% A Level). Excludes Double Award units AS 4 to AS 7.
  - `CCEA AS Health and Social Care: Double Award` (`6aaafa7a158c971ed927eefb`, Cash-in S9807, 360 GLH): five compulsory units AS 1, AS 2, AS 3, AS 4 Safeguarding Children (internal portfolio including PIES norms aged 1 to 8, 12.5% AS / 5% A Level) and AS 6 Holistic Therapies (internal portfolio, 12.5% AS / 5% A Level), plus one 2-hour external exam option from AS 5 Adult Service Users or AS 7 Understanding the Physiology of Health and Illness (cells, nervous, endocrine, digestive and urinary systems, 25% AS / 10% A Level).
  - `CCEA A2 Health and Social Care: Single Award` (`6b12f4eeaa4ed9f436c042cb`, Cash-in A9808, 180 A2 GLH / 360 total GLH): 5 lessons (22 substantive pages per unit = 110 pages) and 5 quizzes covering compulsory Unit A2 3 Providing Services (2-hour pre-release exam, 30% A Level) plus the four internal portfolio options A2 1, A2 2, A2 4 and A2 5 (candidates choose two, 15% A Level each). Excludes Double Award units A2 6 and A2 7.
  - `CCEA A2 Health and Social Care: Double Award` (`6aaafa7a3307a5d991baded9`, 360 A2 GLH / 720 total GLH): 7 lessons (22 substantive pages per unit = 154 pages) and 7 quizzes covering all five compulsory units A2 1, A2 2, A2 3, A2 4 and A2 5 (7.5% each for portfolios; 15% for A2 3) plus one 2-hour external exam option chosen from A2 6 Understanding Human Behaviour or A2 7 Human Nutrition and Health (15% A Level).
- Assets and scripts: 31 publication-grade 2D textbook diagram figures (clean flat vector-style educational textbook diagrams on a pure white background plus peer-reviewed OpenStax *Anatomy and Physiology 2e* plates — never hand-drawn `@napi-rs/canvas` geometric stick shapes and never generic stock photos; every single diagram strictly vision-audited with `gemini_3_1_pro` for zero misdirected pointers/leader lines, accurate valve/chamber/arrow orientation, British English spelling and zero duplicate labels) hosted on permanent public storage, 154 authored lesson pages (22 per unit) across `src/scripts/ccea-a2-hsc/` (using `String.raw` template literals so LaTeX `\text`, `\times`, `\rightarrow`, `\mu`, `\ge` and `^\circ` never suffer JS backslash control-character corruption), and 7 ten-question unit quizzes in `src/scripts/ccea-a2-hsc/quizzes.cjs`.
- Owner's standing visual rule across all subjects (Dec 2026): whenever creating images on a topic, always produce this exact style — clean, publication-grade 2D illustrated/schematic textbook diagrams on a pure white background with crisp vector-style graphics, clear visual hierarchy and British English sans-serif labels — and audit every label, arrow direction and leader-line endpoint with vision before publishing so no label is ever wrongly directed or inaccurate.

## App conventions
- Course: GCSE Single Award Science (CCEA) — 15 substantive pages per lesson,
  exam-style practice with hidden answers, misconception callouts, custom
  Canvas-plotted PNG diagrams at high resolution (white background, no edge
  clipping), saved under public/lesson-assets/sas-biology/ and referenced with
  alt text + captions. Lessons ~90 minutes. British English spelling
  (fertilisation, oestrogen, colour).