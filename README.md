# NOM-035 en 10 minutos (SCORM 1.2 microlearning demo)

A gamified microlearning course on Mexico's **NOM-035-STPS-2018** (psychosocial risk factors at work), built as a portfolio sample. Course language: **Spanish (Mexico)**.

**[▶ Try it live](https://victoriaandradetalent-max.github.io/nom035-microlearning-demo/)** (demo mode, no LMS needed)

## Design decisions
- **Audience:** general workforce. **Duration:** about 10 minutes, in 3-5 minute micro-lessons.
- **Structure:** initial diagnostic (pre-test) → Unit 1: what the standard is → Unit 2: workplace violence, how to recognize and report it → final challenge (post-test).
- **Active practice:** most screens are interactive: multiple choice, true/false, classification, sequencing and branching scenarios, each with specific feedback for every wrong answer.
- **Gamification:** XP, streaks, badges per unit, progress bar, and hearts only in the final challenge (no penalty while learning).
- **Tone:** plain Spanish, short sentences, no victim-blaming, and a support line in the sensitive lesson.
- **Scope:** awareness and information for workers. It does not replace the risk identification and evaluation each workplace must carry out.

## Impact metrics (reported to the LMS)
- Pre-test vs. post-test score, so knowledge gain can be measured.
- Per-question results as SCORM interactions, plus a topic map (standard, risk factors, violence, reporting) to spot weak areas.
- Completion, score and resume point (`lesson_status`, `score.raw`, `lesson_location`, `suspend_data`).

## Technical notes
- Pure HTML/CSS/JS, no external libraries or network calls.
- SCORM 1.2 single SCO, mastery score 80. Runs without an LMS in demo mode.
- Mobile-first, buttons of at least 44 px, keyboard accessible.
- **Per-client customization:** edit `data/cliente.js` (company name, complaint channel, HR contact) and repackage. No code changes.

## Use it
- **In an LMS:** upload `nom035-microlearning-demo.zip` as a SCORM 1.2 package.
- **On the web:** served with GitHub Pages from `main`.

## Files
`index.html` · `imsmanifest.xml` · `css/estilos.css` · `js/player.js` · `js/scorm-api.js` · `data/curso.js` (content) · `data/cliente.js` (client settings)

All content is original and generic, created for this portfolio.
