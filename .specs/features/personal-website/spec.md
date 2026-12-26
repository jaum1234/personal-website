# Personal Website Specification

**Approved**: 2026-12-26 - user: "approved"

## Problem Statement

João Vítor de Souza Coura needs a personal website that communicates his backend development experience to technical and nontechnical visitors. The experience should evoke a terminal without requiring terminal knowledge.

## Goals

- Present João's background, skills, experience, education, academic project, and contact links in Portuguese and English.
- Provide an accessible, responsive terminal-inspired experience that can be deployed as a static site.

## Out of Scope

| Feature | Reason |
| --- | --- |
| AI chatbot and AI integrations | Deferred to a future specification. |
| Contact forms, accounts, analytics, and backend services | Not needed for the MVP. |
| Deployment to a hosting provider | Hosting and external publication require a separate decision and authorization. |

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Present invented biographical claims as fact. | SITE-03 |
| N2 | Execute visitor input as operating-system commands or send it to a server. | SITE-15 |
| N3 | Require command knowledge to access the profile. | SITE-04 |

The user confirmed all three safeguards; see Q9 in Answers.

## External behavior

None - the website does not call a third-party service; profile and email links are ordinary visitor-initiated links.

## Assumptions & Open Questions

**Open questions:** none.

## Answers

- Q1 Name: "João Vítor de Souza Coura" - criteria SITE-01.
- Q2 Languages: "Both." - criteria SITE-09, SITE-10.
- Q3 Email: "joaovitorsouzacoura@gmail.com" - criteria SITE-11.
- Q4 Simplicity and future chatbot: "Keep it simple, so we can deploy it quickly. Later on, on a future spec, i want to add a chatbot where users may ask AI informations about me (but again, thats for a future work, not for this MVP)." - Out of Scope; criteria SITE-15, SITE-17.
- Q5 Earlier defaults: "Agreed with all open questions." - criteria SITE-03, SITE-04, SITE-09, SITE-12, SITE-13, SITE-14, SITE-15, SITE-17.
- Q6 Browser tests: "ok" - criteria SITE-05, SITE-07, SITE-10, SITE-13.
- Q8 Academic background: "Bacharelado , Sistemas de informacao", "jun. de 2021 – ago. de 2026", "Desenvolvi como TCC o Siscollab, uma aplicação web completa no formato de rede social, utilizando Node.js com NestJS, React.js e PostgreSQL, atuando no desenvolvimento do frontend, backend e deployment do app." - criteria SITE-18, SITE-19.
- Q9 No invented claims: "1. confirmed." - criteria SITE-03.
- Q10 No operating-system execution or server submission: "2. confirmed." - criteria SITE-15.
- Q11 No terminal knowledge required: "3. confirmed." - criteria SITE-04.
- Q12 Viewport test targets: "y" - criteria SITE-07.

## User Stories

### P1: Understand João's profile

**User Story**: As a visitor, I want to understand João's background and accomplishments so that I can assess his experience.

**Why P1**: The profile is the primary purpose of the site.

**Acceptance Criteria**:

1. **SITE-01** The website SHALL display the name João Vítor de Souza Coura and identify him as a backend developer.
2. **SITE-02** The website SHALL present an about section and skills based on the supplied biography.
3. **SITE-03** The website SHALL present the supplied Oliveira Trust and STUDIO VS roles and selected accomplishments without inventing claims.
4. **SITE-18** The website SHALL present João's bachelor's degree in Information Systems at Universidade Federal do Estado do Rio de Janeiro, from June 2021 to August 2026.
5. **SITE-19** The website SHALL present Siscollab as João's academic capstone and describe its supplied technologies and selected development, deployment, testing and CI/CD work.

**Independent Test**: Open the site and inspect the profile and experience sections against the supplied biography.

### P1: Explore without terminal knowledge

**User Story**: As any visitor, I want clear controls and readable content so that I can explore the website without using commands.

**Why P1**: The terminal aesthetic must not prevent ordinary navigation.

**Acceptance Criteria**:

1. **SITE-04** The website SHALL provide visible links to the about, skills, experience, education and contact sections.
2. **SITE-05** WHEN a visitor activates a section link THEN the website SHALL navigate to its corresponding section.
3. **SITE-06** The website SHALL make navigation, language controls and command input operable by keyboard with visible focus indicators.
4. **SITE-07** The website SHALL present content without horizontal page overflow at viewport widths of 320, 768 and 1440 CSS pixels.
5. **SITE-08** The website SHALL respect a visitor's reduced-motion preference by disabling nonessential animation.
6. **SITE-17** IF JavaScript is unavailable THEN the website SHALL retain readable Portuguese profile content and working section and contact links.

**Independent Test**: Navigate all sections using only the keyboard and inspect the site at all three specified widths.

### P1: Choose a language and contact João

**User Story**: As a Portuguese- or English-speaking visitor, I want translated content and direct contact links.

**Why P1**: Both languages and contact options are explicitly requested.

**Acceptance Criteria**:

1. **SITE-09** The website SHALL initially display Portuguese content.
2. **SITE-10** WHEN a visitor selects English or Portuguese THEN the website SHALL display navigation, profile content, command guidance and contact labels in the selected language.
3. **SITE-11** The website SHALL provide links to the supplied LinkedIn, GitHub and GitLab profiles and a mailto link to joaovitorsouzacoura@gmail.com.

**Independent Test**: Switch languages and inspect each section and contact destination.

### P2: Explore through commands

**User Story**: As a terminal-minded visitor, I want to use a simple command prompt as an alternative way to navigate.

**Why P2**: It enhances the terminal experience but is not required to access content.

**Acceptance Criteria**:

1. **SITE-12** WHEN a visitor submits `help` THEN the website SHALL display the available commands.
2. **SITE-13** WHEN a visitor submits `about`, `skills`, `experience`, `education` or `contact` THEN the website SHALL navigate to the corresponding section.
3. **SITE-14** IF a visitor submits an unrecognized nonempty command THEN the website SHALL show an error and suggest `help`.
4. **SITE-15** The website SHALL process commands locally without executing operating-system commands or sending input to a server.
5. **SITE-16** IF the command input is empty THEN the website SHALL leave the current section unchanged.

**Independent Test**: Submit each supported command and an unknown command, and verify the resulting navigation or message.

## Implicit Requirements

- Input: only the listed local commands are recognized; empty and unknown inputs are handled as specified.
- State transitions: language and command interactions update only the current page session.
- External dependencies: external profile and email links are ordinary links; profile content is not fetched at runtime.
- Persistence, authentication, payments, concurrency, retries, data expiry and observability: N/A because the MVP has no backend, accounts, stored data or runtime external API calls.

## Success Criteria

- A visitor can read the profile, switch languages, navigate without commands, and reach the supplied contact links.
- A visitor can use the documented commands without any server-side execution.
- The website can be served as static files.

## Sources

- The user's messages in this conversation: biography, work history, education, project details, and profile links.
- OpenCode and Laravel Ward: visual inspiration, not binding captures; user: "I recently had experienced the opencode and laravel ward UI and i really liked it."
