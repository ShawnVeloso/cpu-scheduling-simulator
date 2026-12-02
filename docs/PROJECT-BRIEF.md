# PROJECT-BRIEF.md

Distilled from `docs/reference/OS Final Project Mechanics.pdf` (CS 3104N Operating Systems —
Final Term Project, University of San Carlos). **Read this instead of the PDF.** If the two
ever disagree, the PDF wins and this file must be corrected.

---

## 1. Project

**CPU Scheduling Simulator** — demonstrate how the short-term CPU scheduler picks processes
from the ready queue and allocates the CPU to maximize utilization and minimize waiting time.

**Group 12:** Veloso, Shawn · Martinez, Rev (2 members).

## 2. Algorithm quota (2-member group)

- At least **3** algorithms.
- At least **1 preemptive** and **1 non-preemptive**.

Permitted: FCFS, SJF (non-preemptive), SRTF (preemptive SJF), Priority (preemptive and
non-preemptive), Round Robin, Multilevel Queue (MLQ), Multilevel Feedback Queue (MLFQ).

Our choice: see `docs/DECISIONS.md` D1.

## 3. Functional requirements

| Area | Requirement |
| :--- | :--- |
| Input | Dynamic entry **or** file upload of Process ID, Arrival Time, CPU Burst Time |
| Input | Algorithm-specific inputs: priority levels, time quantum (RR/MLFQ) |
| Gantt chart | Clear, color-coded execution timeline |
| Gantt chart | Must show **process switches, idle time, and preemption points** |
| Metrics | Per-process table + system averages |
| Metrics | **TAT = Completion − Arrival** · **WT = TAT − Burst** |
| Stack | Any language; browser GUI, windowed GUI, or terminal ASCII all allowed |
| AI use | Allowed for scaffolding and UI, but **every member must defend the scheduling core line by line** |

## 4. Defense (final presentation)

Source: `docs/reference/defense-schedule-2026-12.pdf` (cross-day defense schedule and peer
evaluation form, posted 2026-11-30).

**Group 12 presents: Thursday, 2026-12-03, 1:55 - 2:15 PM.** Our QA evaluator is Group 5
(Arcilla, Escartin). Attendance on both days is mandatory.

**Group 12 evaluates: Tuesday, 2026-12-01, 2:15 - 2:35 PM, Group 5** (FCFS, RR, SRTF). The
pairing is symmetric: G5 evaluates us on Day 2. A submitted peer evaluation form is the
attendance and class participation credit for the non-presenting day.

The 20-minute slot:

| Part | Time | Content |
| :--- | ---: | :--- |
| Setup | 2 min | The next group is already plugged into the projector. No slide deck. |
| Live demo | 8 min | The instructor's predefined dataset, for **all three** algorithms: Gantt chart, per-process WT/TAT, averages |
| Code defense | 7 min | Each member explains the part they built and answers individual questions |
| QA challenge | 3 min | Group 5 and the class verify the outputs, ask a technical question, or test an edge case |

- The predefined dataset holds **edge cases**: non-zero arrival times and idle CPU gaps.
  The instructor posted it (`docs/reference/instructor-dataset-2026-12.png`), as
  PID/arrival/burst/priority, lower number = higher priority:
  P1 0/3/3, P2 5/6/2, P3 6/2/4, P4 7/4/1, P5 10/3/5. It has no queue and no quantum
  (`docs/DECISIONS.md` D5).
- Justify the algorithmic implementation.
- Expect questions on **tie-breaking rules, queue updates, context switches**, dispatching,
  and preemption.
- Bring a backup laptop, and keep the code reachable on GitHub.

**QA evaluator duty on Day 1.** Verify the Group 5 WT/TAT against expected scheduling
behaviour, and prepare at least one technical question or edge-case input. See
`docs/DEFENSE-PLAN.md`.

## 5. Rubric (100)

| Criterion | Pts | What earns it |
| :--- | ---: | :--- |
| Algorithmic Correctness | 35 | Correct tie-breaking, queue updates, preemptive context switches; exact WT, TAT, averages |
| GUI & Visualization | 25 | Responsive UI; Gantt accurately maps time slices, preemption, idle intervals |
| Code Defense & Mastery | 25 | Live demo + individual oral defense of dispatching and preemption |
| System Robustness | 15 | Meets quota; no critical errors; handles invalid input and edge cases |

## 6. Progress reports (4 in total)

Source: `docs/reference/Progress Report No. 1.pdf` and
`docs/reference/progress-report-1-instructions.png`. One member submits a **PDF** on Canvas.

**Progress Report No. 1: Foundation & Design.** No working code required. Needs a clear plan,
a **finalized tech stack**, and a **UI wireframe**. Template sections:

1. Group Information: group number, members
2. Project Specifications: chosen algorithms, technology stack
3. Task Delegation: who does what
4. Accomplishments & Wireframe: current progress, plus a wireframe image (embedded or attached)

The wireframe must clearly place the **input table** (PID, Arrival, Burst), the **performance
metrics** (WT, TAT, averages), and the **Gantt chart**.

## 7. Schedule

| Date | Item |
| :--- | :--- |
| 2026-10-30 23:59 | Progress Report No. 1 due (template on Canvas) |
| 2026-11-03 | Progress Report No. 2 due |
| 2026-11-05 | Face-to-face session |
| 2026-11-17 | Class session is work time for the simulator |
| 2026-11-19 | Pre-Final Exam, room LB447TC, Chapters 7, 8, and 9 (not part of the project) |
| 2026-12-01 12:30 - 15:00 | Defense Day 1. Groups 1-7 present. **Group 12 evaluates Group 5 at 2:15 PM.** |
| 2026-12-03 12:30 - 15:00 | Defense Day 2. **Group 12 presents at 1:55 PM.** |
| TBD | Progress Report No. 4 (no date and no template in the repository yet) |

**Before 2026-12-01:** the schedule PDF lists Group 12 as "Pending confirmation" for the
chosen algorithms. The class sign-up document already holds our three algorithms, so the
list only needs a confirmation message to the instructor.

Sources: `docs/reference/announcement-2026-10-26.png`,
`docs/reference/announcement-2026-11-17.png`, and the defense schedule PDF
(instructor: Doriz Roa). Consultations: during scheduled class time, Tuesday and Thursday.
