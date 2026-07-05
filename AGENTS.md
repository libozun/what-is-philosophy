# Philosophy Learning Workspace

## Purpose

This workspace is for building a durable, source-backed philosophy learning system. It should help the learner form a framework view before moving into original texts, specialist debates, or applied essays.

## Privacy

- Keep personal background, preferences, notes, and learning records local to this workspace.
- Do not copy private user profile details into external services, public artifacts, commits, or logs.
- Public-facing artifacts should contain only philosophy learning content unless the user explicitly asks otherwise.

## Structure

- `MISSION.md`: the learning mission and success criteria.
- `RESOURCES.md`: trusted sources and communities for future lessons.
- `reference/*.md`: compressed reference documents, maps, glossaries, and reading frameworks.
- `lessons/*.html`: self-contained visual lessons. Name files as `0001-kebab-case-title.html`.
- `assets/*`: shared CSS, JavaScript, or reusable visual components.
- `learning-records/*.md`: learning records only when the user demonstrates understanding or the mission changes.

## Content Rules

- Default language is Chinese. Keep commands, filenames, variables, and code in English.
- Start with conclusions, then give reasons.
- Prefer high-trust sources such as SEP, IEP, university courses, primary texts, and peer-reviewed references.
- Factual claims about philosophers, dates, schools, and concepts should include citations or be traceable through `RESOURCES.md`.
- Avoid exhaustive encyclopedia writing. Build maps that clarify structure, causality, and tradeoffs.
- Do not add unrelated files or broad refactors.

## Visual Lesson Rules

- Lessons should be useful as the first screen, not landing pages.
- Keep typography readable, layouts responsive, and controls stable.
- Use cards only for individual items, not nested sections.
- Keep components reusable through `assets/`.

## Validation

Run these checks after edits:

```sh
python3 -c "from html.parser import HTMLParser; from pathlib import Path; [HTMLParser().feed(p.read_text(encoding='utf-8')) for p in Path('lessons').glob('*.html')]; print('html parse ok')"
```

```sh
python3 -c "from pathlib import Path; missing=[str(p) for p in Path('.').glob('**/*.md') if '.git' not in p.parts and not p.read_text(encoding='utf-8').strip()]; assert not missing, missing; print('markdown ok')"
```

