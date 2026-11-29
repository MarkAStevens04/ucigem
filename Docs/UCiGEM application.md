# UC Irvine iGEM 2027 Application (Tally Spec)

Nov 24, 2026 · @Mark Stevens

## Overview

One Tally form that takes about 15 to 20 minutes. It has 3 core short answers, 1 question for the applicant's first-choice division, and quick multiple-choice fields for availability. Leadership interest is a single question; leadership itself is tested at interviews.

Every written question is designed to show at least one of the traits we're screening for:

| Trait | Where it shows up |
| --- | --- |
| Thrives when instructions aren't fully clear | C1 Week one (deliberately loose), C2 No instructions (past experience) |
| Looks for solutions, not problems | C1, C2, division question |
| Thinks outside the box | C1, C3 Rabbit hole, division question |
| Enthusiasm | C3, plus the care taken across the whole form |
| Division fit | Page 5 division question |
| Realistic commitment | Page 3 availability fields |

Left out on purpose: GPA, a required resume, and a "Why iGEM?" essay. That essay mostly gets polished boilerplate; C1 shows motivation better, and interviews can ask it directly.

## Building it in Tally

Six pages, one conditional section, and every field required unless marked optional.

- **Pages:** put a page break between each of the six pages below and turn on the progress bar. Short pages feel faster than one long scroll.
- **Conditional logic:** on Page 5, show only the block that matches the answer to field 7 (first-choice division). Everyone answers exactly one division question.
- **Length limits:** set a maximum character count on each long answer. About 6 characters per word works: 150 words ≈ 900 characters, 100 ≈ 600, 75 ≈ 450. Repeat the word guide in each field's help text.
- **Track channels without asking:** add a hidden field called `ref` and share a different link per channel (`?ref=instagram`, `?ref=flyer`, `?ref=infosession`). Marketing gets recruitment data with zero extra questions.
- **Reviewing:** connect the form to Google Sheets and add score columns for two reviewers. Hide the name, email and year columns while scoring.
- **Close date:** set the form to close automatically at the deadline.

## Page 1: About you

**Welcome text (top of the form):**

> Help build UC Irvine's first-ever iGEM team. This takes about 15 to 20 minutes. No research experience needed, and every major is welcome. Some questions are open-ended on purpose, so answer them in whatever way best shows us how you think.

| # | Field | Tally block | Notes |
| --- | --- | --- | --- |
| 1 | Full name | Short answer |  |
| 2 | UCI email | Email |  |
| 3 | Year | Multiple choice: 1st, 2nd, 3rd, 4th, 5th+ |  |
| 4 | Major(s) | Short answer |  |
| 5 | Expected graduation | Dropdown: Spring 2027 through Spring 2030 | Shows who can return in 2028. Anyone finishing Spring 2027 leaves mid-season, so bring that up at the interview. |
| 6 | Resume or LinkedIn (optional) | Link or file upload | Context only; not scored |

## Page 2: Division and leadership

| # | Field | Tally block | Notes |
| --- | --- | --- | --- |
| 7 | First-choice division | Multiple choice, with the one-line descriptions below | Decides which question shows on Page 5 |
| 8 | Second-choice division | Dropdown: the six divisions + "No second choice" | Asked about at the interview, not scored |
| 9 | Are you interested in a director position? | Multiple choice: Yes, Division Director · Yes, Co-President · Yes, either · Not right now | Help text: "We'll talk about leadership at the interview. Saying no won't count against you." |
|  |  |  |  |

**Division descriptions for field 7:**

- **Wet Lab:** build and test our designs at the bench
- **Dry Lab:** modeling, protein design and data
- **Human Practices:** talk with the people our project affects, and make it responsible
- **Venture:** fundraising, finances and the path to a startup
- **Marketing:** our brand, content and recruiting
- **Web Development:** our website and the competition wiki

## Page 3: Availability

All multiple choice, so it takes under a minute. We're looking for a schedule that holds together, not the biggest number of hours.

| # | Field | Tally block | Options |
| --- | --- | --- | --- |
| 10 | Hours per week you can realistically give in Winter and Spring 2027 | Dropdown | Under 3 · 3–5 · 5–8 · 8+ |
| 11 | Will you be in the Irvine area in Summer 2027? | Multiple choice | All summer · Part of the summer · No · Not sure yet |
| 12 | Hours per week in Summer 2027 | Dropdown (hidden if field 11 = No) | Under 10 · 10–20 · 20–30 · 30+ |
| 13 | What else is on your plate in 2027? | Checkboxes | Full course load · Part-time job · Research lab · Leading another club · Internship · MCAT/GRE/LSAT prep · Study abroad · None of these · Other |
| 14 | Anything we should plan around? (optional) | Short answer |  |

Fields 10–13 together are the reality check. Someone promising 30 summer hours on top of an internship and MCAT prep isn't rejected for it, but that plan gets questioned at the interview.

## Page 4: Core short answers

Everyone answers all three, which takes about 10 minutes. Reviewers see the notes under each prompt; applicants see only the prompt and the length guide.

### C1 · Week one (field 15, up to 150 words)

> It's week one of UC Irvine iGEM. There's no lab protocol, no logo, no sponsors and no playbook yet. What's one thing you'd make happen, and how?

**What it's getting at:** initiative when a lot is unknown. The prompt is loose on purpose: they don't know their division, budget or rules, so how they scope the problem is the signal.

- **Strong:** picks one thing; gives concrete first steps; names who or what they'd use; doable in a week; helps the team
- **Weak:** lists problems instead of moves; would wait to be told; ten vague ideas; asks for permission before starting anything
- Don't mark anyone down for choosing something outside their division. That's often a good sign.

### C2 · No instructions (field 16, up to 150 words)

> Tell us about a time you had to figure something out without clear instructions or anyone to ask. What did you do? Any part of life counts.

**What it's getting at:** a real record of handling ambiguity and pushing through, to back up what C1 claims.

- **Strong:** a specific situation; what they tried first; what failed; how they adjusted; how it turned out
- **Weak:** blames the missing instructions; someone else solved it; stays general

### C3 · Rabbit hole (field 17, up to 75 words)

> What's something you've gone down a rabbit hole on recently? Anything counts.

**What it's getting at:** real curiosity and enthusiasm, which are the hardest traits to fake. It also makes an easy interview opener.

- **Strong:** specific, full of energy, shows they dig into things on their own
- Score the depth and energy, not the topic. A deep dive on sourdough beats a vague line about CRISPR.

## Page 5: Division question

Each applicant sees one block, matched to their first choice (field 7). Each question is a small open-ended problem, not a skills checklist, so it also tests problem-solving in that division's own setting.

### Wet Lab (field 18a, up to 150 words)

> You run a PCR and the gel shows no band where you expected one. What would you check, and in what order? No lab experience yet? Tell us how you'd figure it out.

- **Shows:** troubleshooting logic, and resourcefulness for beginners
- **Strong:** checks the cheapest and most likely causes first (ladder, positive control, template, primers, annealing temperature) and changes one thing at a time; a beginner has a sensible plan for finding out
- **Weak:** "I'd just run it again," with no reasoning

### Dry Lab (field 18b, up to 150 words, plus an optional link)

> We've designed 500 enzyme variants and can afford to test 20 in the lab. How would you choose which 20? (Optional: link a computational project you've worked on.)

- **Shows:** judgment under limited resources; works for CS, math or physics majors with no biology
- **Strong:** weighs top predictions against variety and how much the model can be trusted; includes the original enzyme as a baseline; checks with Wet Lab on what's feasible; plans to learn from the results for the next round
- **Weak:** one rule with no reason behind it
- This assumes the enzyme-engineering project. Swap it if the project changes.

### Human Practices (field 18c, up to 150 words)

> Pick a technology in the news. Who might it help or harm, who would you interview first, and what would you ask them?

- **Shows:** seeing several sides and taking practical first steps
- **Strong:** includes critics as well as supporters; names a specific role to interview; asks a question whose answer could change the design (this is what iGEM's Gold criterion rewards)
- **Weak:** benefits only or harms only; "I'd survey the public"

### Venture (field 18d, up to 100 words)

> Our project isn't chosen yet. Write the subject line and first three sentences of an email asking a biotech company to sponsor us.

- **Shows:** persuasive writing, and turning a gap into a pitch
- **Strong:** names a specific company; makes a clear ask; gives a reason that company would care; makes the founding-year story a selling point
- **Weak:** generic, or apologizes for not having a project

### Marketing (fields 18e and 18f)

> (e) Share 1 to 3 samples of your work: design, writing, video or social. (Link or upload)
>
> (f) UC Irvine iGEM has no brand yet. Pitch our first Instagram post announcing the team. (Up to 75 words)

- **Shows:** craft, plus original ideas on a blank page
- **Strong:** polished samples; a post idea that would stop a scroll and fits a science team

### Web Development (fields 18g and 18h)

> (g) Link a site or repo you built.
>
> (h) What was the hardest part, and how did you get past it? (Up to 100 words)

- **Shows:** shipped work and how they debug
- **Strong:** a real, working project; a specific technical problem and the path to solving it

## Page 6: Wrap-up

| # | Field | Tally block | Notes |
| --- | --- | --- | --- |
| 19 | Anything else you want us to know? (optional) | Long answer, up to 75 words | Sometimes this tells you the most. Not scored. |
| 20 | I understand the iGEM season runs through the Grand Jamboree in fall 2027 and includes substantial summer work. | Required checkbox | One tick, and fewer surprised dropouts in June |

**Thank-you page text:**

> Thanks for applying to UC Irvine iGEM! We'll review applications after the deadline and email interview invitations by \[date\]. Questions? Reach us at \[team email\].

## Scoring written applications

Two reviewers score each application from 1 to 4 on five criteria. Availability is a flag, not a score. Use a 4-point scale with no middle option, so every score is a decision.

| Criterion | Read from | A 4 looks like | A 1 looks like | Weight |
| --- | --- | --- | --- | --- |
| Acts when things are unclear | C1, C2 | Scopes the problem, acts, adjusts | Waits for direction | High |
| Solutions over problems | C1, C2, division question | Every obstacle comes with a next step | Obstacles end the story | High |
| Division fit | Division question | Meets the division's must-haves in the org doc, or has a clear path there | No connection to the work | High |
| Creative thinking | C1, C3, division question | An idea we hadn't thought of that still works | Generic or copied | Medium |
| Enthusiasm | C3, care across the form | Specific, full of energy, went deep | Boilerplate | Medium |
| Availability | Fields 10–13, 20 | (Flag only) | Unavailable all summer, or a plan that doesn't add up | Flag for the interview |

**Process**

1. Score with the name, email and year columns hidden.
2. Average the two reviewers' scores. If they differ by 2 or more on any criterion, the two reviewers talk it over and agree a score.
3. Interview roughly two people for every open seat in each division.
4. Leadership interest (field 9) plays no part in this round; it only decides who gets the extended interview.

## Interview: leadership section

This is about 10 extra minutes at the end, only for applicants who said yes to field 9. It moves the org doc's leadership questions out of the form and adds one live scenario, so you see how they solve problems in real time.

**Everyone on the leadership track:**

1. Tell us about a time you led peers who didn't have to listen to you. What worked and what didn't?
2. **Live scenario:** It's July. Wet Lab is waiting on Dry Lab's designs, Dry Lab is waiting on Wet Lab's data, and the wiki freeze is 8 weeks away. What do you do this week?

**Division Director candidates:**

3. A member of your division has gone quiet and a deadline slips because of it. What do you do?

**Co-President candidates:**

4. What should UC Irvine iGEM look like in three years, and what would you do this year to get there?
5. You're running a 20-person team. What do you hand off, and what do you keep doing yourself?

Score these on the org doc's Leadership row. Use the results to choose among its three leadership paths, and record who fits Director versus Co-President.

## Before launch

- [ ] Set the open and close dates and the interview window, then fill in the thank-you page
- [ ] Confirm eligibility: undergrads only? Students graduating in Spring 2027?
- [ ] Confirm the Dry Lab question still fits once the 2027 project is chosen
- [ ] Line up at least two reviewers so every application gets two scores
- [ ] Ask 2 or 3 friends to test-run the form and time it; trim anything that pushes it past 20 minutes
