# Group 12 defense pack: CPU Scheduling Simulator

Shawn Veloso and Rev Martinez. Defense: Thursday 2026-12-03, 1:55 - 2:15 PM.
Generated from commit aad51ff. Code listings show the real line numbers.


======== FILE: docs/PRESENTATION-SCRIPT.md ========

# PRESENTATION-SCRIPT.md

Group 12 script for **Thursday, 2026-12-03, 1:55 - 2:15 PM**. It uses the instructor's dataset.
Say the quoted lines in your own words. Do not read them from a phone.

---

## 1. The flow

| Clock | Part | Who speaks | Who uses the computer |
| :-- | :-- | :-- | :-- |
| 1:55 - 1:57 | Setup | nobody | Rev |
| 1:57 - 1:58 | Opening and the dataset | Rev | Rev |
| 1:58 - 2:00 | Demo 1: Priority, non-preemptive | Shawn | Rev |
| 2:00 - 2:02 | Demo 2: Priority, preemptive | Shawn | Rev |
| 2:02 - 2:05 | Demo 3: Multilevel Queue | Rev | Rev |
| 2:05 - 2:08:30 | Code: the scheduling core | Shawn | Shawn |
| 2:08:30 - 2:12 | Code: the interface | Rev | Rev |
| 2:12 - 2:15 | QA challenge from Group 5 | both | Rev |

There is no slide deck. The simulator is the presentation.

Each member speaks for 7 minutes 30 seconds before the QA challenge. Shawn has 4 minutes of the
demo, and Rev has 4 minutes. Each member has 3 minutes 30 seconds of the code.

## 2. The dataset and the answers (keep this page open)

| PID | Arrival | Burst | Priority | Queue (our choice) |
| :-- | --: | --: | --: | --: |
| P1 | 0 | 3 | 3 | 1 |
| P2 | 5 | 6 | 2 | **2** |
| P3 | 6 | 2 | 4 | 1 |
| P4 | 7 | 4 | 1 | 1 |
| P5 | 10 | 3 | 5 | 1 |

The instructor gave no queue and no time quantum. Our decision is in `docs/DECISIONS.md` D5:
**a burst of 4 or less is interactive (queue 1), a longer burst is batch (queue 2), and the
quantum is 2.** Arrival, burst, and priority are the instructor's values. Do not change them.

**Timelines**

| Algorithm | Timeline |
| :-- | :-- |
| Priority, non-preemptive | P1 0-3, IDLE 3-5, P2 5-11, P4 11-15, P3 15-17, P5 17-20 |
| Priority, preemptive | P1 0-3, IDLE 3-5, P2 5-7, **P4 7-11**, P2 11-15, P3 15-17, P5 17-20 |
| MLQ, quantum 2 | P1 0-3, IDLE 3-5, P2 5-6, P3 6-8, P4 8-10, P5 10-12, P4 12-14, P5 14-15, P2 15-20 |

**Completion / TAT / WT**

| PID | Priority, non-preemptive | Priority, preemptive | MLQ, quantum 2 |
| :-- | :-- | :-- | :-- |
| P1 | 3 / 3 / 0 | 3 / 3 / 0 | 3 / 3 / 0 |
| P2 | 11 / 6 / 0 | 15 / 10 / 4 | 20 / 15 / 9 |
| P3 | 17 / 11 / 9 | 17 / 11 / 9 | 8 / 2 / 0 |
| P4 | 15 / 8 / 4 | 11 / 4 / 0 | 14 / 7 / 3 |
| P5 | 20 / 10 / 7 | 20 / 10 / 7 | 15 / 5 / 2 |
| **Average TAT** | 38 ÷ 5 = **7.60** | 38 ÷ 5 = **7.60** | 32 ÷ 5 = **6.40** |
| **Average WT** | 20 ÷ 5 = **4.00** | 20 ÷ 5 = **4.00** | 14 ÷ 5 = **2.80** |

CPU utilization is 18 ÷ 20 = **90%** in all three.

> **The trap: the two Priority averages are the same.** This is correct. The class will think
> the preemption does not work. Say the reason before they ask: P4 waits 4 units less, and P2
> waits 4 units more. The two changes cancel in the average.

## 3. Setup, 2 minutes (Rev)

1. Open <https://shawnveloso.github.io/cpu-scheduling-simulator/>. Use one tab only.
2. Load the dataset. Use **Upload File** with `samples/instructor-dataset.csv`.
   Without the file: push **Reset**, push **+ Add Process** four times, and type the table.
3. Open the GitHub repository in a second tab, for the code part.
4. Set the browser zoom so the last row can read the chart.

Two things to remember:

- **Push Run Simulation after each change.** A new algorithm or a new file does not redraw
  the chart. The old chart stays until you push the button.
- **Do not push Load Sample.** It replaces the instructor's dataset with our sample.

If the internet fails, see the start options in `docs/DEFENSE-PLAN.md` section 3.1.

## 4. Live demo, 8 minutes

### 4.1 Opening (Rev, 1 minute)

> "Good afternoon. We are Group 12, Rev Martinez and Shawn Veloso. Our CPU Scheduling
> Simulator has three algorithms: Priority non-preemptive, Priority preemptive, and Multilevel
> Queue."
>
> "This is the dataset that Ma'am Roa gave. It has five processes. A lower number is a higher
> priority, so P4 is the highest and P5 is the lowest. Our program uses the same rule."
>
> "The Multilevel Queue also needs a queue for each process. We put short bursts, 4 or less,
> in queue 1 as interactive work. P2 has a burst of 6, so it is batch work in queue 2."

### 4.2 Priority, non-preemptive (Shawn, 2 minutes)

*Rev: select **Priority Scheduling (Non-preemptive)**. Push Run.*

> "P1 arrives at 0 and runs to 3. The next arrival is at 5. Nothing is ready from 3 to 5, so
> the chart shows an IDLE block."
>
> "P2 arrives at 5 and gets the CPU. P4 arrives at 7 with priority 1, which is higher. But this
> version is non-preemptive, so P2 keeps the CPU until 11."
>
> "At 11, P3, P4, and P5 are all ready. P4 has priority 1, so it runs first. Then P3 with
> priority 4, then P5 with priority 5."

*Rev: scroll to the metrics table and point at the P4 row.*

> "For P4, the turnaround time is completion minus arrival: 15 minus 7 is 8. The waiting time
> is turnaround minus burst: 8 minus 4 is 4. The average turnaround time is 7.60, and the
> average waiting time is 4.00."

### 4.3 Priority, preemptive (Shawn, 2 minutes)

*Rev: select **Priority Scheduling (Preemptive)**. Push Run. Point at the red marker.*

> "The start is the same. The difference is at time 7."
>
> "At 6, P3 arrives with priority 4. P2 has priority 2, so P3 does not preempt."
>
> "At 7, P4 arrives with priority 1. This is strictly higher than 2, so P4 takes the CPU at
> once. P2 goes back to the ready set with 4 units left. The event list below the chart says
> the same thing."
>
> "P4 ends at 11. P2 then resumes, because priority 2 is better than 4 and 5."

*Rev: scroll to the metrics.*

> "The averages are the same as before, 7.60 and 4.00. This is not an error. P4 now waits 0 and
> not 4. P2 now waits 4 and not 0. The changes cancel in the average. Preemption did not
> improve the average here. It helped the most important process. Rev continues with the
> Multilevel Queue."

### 4.4 Multilevel Queue (Rev, 3 minutes)

*Rev: select **Multilevel Queue**. Check that the quantum is 2. Push Run.*

> "Queue 1 is Round Robin with a quantum of 2. Queue 2 is FCFS. Queue 2 runs only
> when queue 1 is empty."
>
> "At 2, the quantum of P1 ends. P1 is the only process, so it continues. That is why the
> marker is in the middle of one P1 block."
>
> "At 5, only P2 is ready. It is in queue 2, and queue 1 is empty, so P2 runs. At 6, P3
> arrives in queue 1 and preempts P2 at once. P2 goes to the front of queue 2 with 5 left."
>
> "At 10, two things occur at the same time. The quantum of P4 ends, and P5 arrives. Our rule
> is that the new arrival enters the queue first. So P5 runs, then P4."
>
> "Queue 1 is empty at 15. P2 resumes and ends at 20."

*Rev: scroll to the metrics.*

> "The average turnaround time is 6.40, and the average waiting time is 2.80. These
> are the lowest of the three. The cost is P2: it waits 9 units, because batch work waits for
> interactive work."
>
> "All three charts end at 20, with 18 busy units. So the CPU utilization is 90 percent in each
> one. Now we explain the code. Shawn starts with the scheduling core."

## 5. Code defense, 7 minutes

### 5.1 Shawn, 3 minutes 30 seconds: `src/core/`

| Open | Say |
| :-- | :-- |
| `priority.js` line 22, `isBetter()` | "This is the tie-break: lower priority number, then earlier arrival, then lower PID." |
| `priority.js` line 32, `pickProcess()` | "The ready set is each process that arrived and still has work. Line 41 holds the CPU unless the new process is strictly better. An equal priority does not preempt." |
| `priority.js` line 69 | "One function does both versions. The non-preemptive version decides only when the CPU is free. The preemptive version decides at each time unit. This line is the only difference." |
| `priority.js` lines 88 and 96 | "With nothing ready, we record IDLE. In the other case, the process runs for one unit and its remaining burst drops by 1." |
| `mlq.js` lines 57 to 93 | "There are four steps at each time unit. New arrivals join. Then the quantum-expired process joins. Then queue 1 can preempt queue 2. Then we dispatch." |
| `mlq.js` line 81 | "`unshift` puts the preempted process at the **front** of queue 2, so FCFS order stays correct." |
| `timeline.js` line 48, `buildMetrics()` | "TAT is completion minus arrival. WT is TAT minus burst." |

Connect the code to Rev's demo: "Steps 1 and 2 are why P5 ran before P4 at time 10."

### 5.2 Rev, 3 minutes 30 seconds: `src/ui/` and `validate.js`

`docs/REV-WALKTHROUGH.md` has the full detail. Use only these points, because the 7 minutes
are for both members.

| Open | Say |
| :-- | :-- |
| `src/ui/app.js` line 370, `runAndDraw()` | "The screen collects text, the core makes a result, and the screen draws it. The interface never calculates a schedule." |
| `app.js` line 92, `readRows()` | "I read each table row into one object. The values are still text. The core does the checks." |
| `src/core/validate.js` line 30 | "This checks for whole numbers, a burst more than 0, and no duplicate PID. It returns all the messages together." |
| `app.js` line 186, `drawGantt()` | "Each block is as wide as its time. An IDLE block has a hatched pattern. A red marker is a preemption, and an amber marker is the end of a quantum." |
| `app.js` line 302, `drawMetrics()` | "This prints the values from the core and the formulas below the table." |

Then show one error: type a burst of `-2` for P1 and push Run.

> "The page lists the problem and draws nothing. It does not crash."

**Put the burst of P1 back to 3.** Group 5 needs the correct data next.

## 6. QA challenge, 3 minutes

Shawn answers the questions about Priority and the core code. Rev answers the questions about
the MLQ chart and the interface, and types the input from Group 5. Shawn helps with the MLQ. The general answers are in `docs/DEFENSE-PLAN.md` sections 3.4 and 3.5.
These questions fit this dataset:

| Question | Answer |
| :-- | :-- |
| Why are the two Priority averages equal? | P4 waits 4 less, P2 waits 4 more, and the total stays 20. |
| Why does P3 not preempt P2 at time 6? | In Priority, 4 is lower than 2. In the MLQ it does preempt, because P3 is in queue 1 and P2 is in queue 2. |
| What if P4 enters the queue before P5 at time 10? | Then P4 runs 8-12 and P5 runs 12-15. The averages are 6.00 and 2.40. We chose "new arrival first" and use it each time. |
| Who chose the queues? | We did, because the dataset has no queue column. The rule is the burst length. The Queue column can change in the table. |
| Does the MLQ use the priority number? | No. The queue decides. Inside queue 1 it is Round Robin, and inside queue 2 it is FCFS. |
| Which process can starve? | P5 in Priority, because it has the lowest priority. P2 in the MLQ, because it is in queue 2. Aging is the usual answer. We did not add it. |
| Why is there no tie on priority? | The five priorities are all different. To show a tie, set P3 to priority 5: P3 still runs before P5, because it arrived first. |

### If the instructor gives a different queue or quantum

Change the values and push Run. The program calculates the answer. Use this table to check it.

| Queue 1 | Queue 2 | Quantum | Average TAT | Average WT |
| :-- | :-- | --: | --: | --: |
| P1, P3, P4, P5 (our choice) | P2 | 1 | 6.60 | 3.00 |
| P1, P3, P4, P5 (our choice) | P2 | **2** | **6.40** | **2.80** |
| P1, P3, P4, P5 (our choice) | P2 | 3 | 6.40 | 2.80 |
| P1, P3, P4, P5 (our choice) | P2 | 4 | 6.00 | 2.40 |
| P2, P4 (priority 1 and 2) | P1, P3, P5 | 2 | 8.00 | 4.40 |
| P2, P4 (priority 1 and 2) | P1, P3, P5 | 3 | 8.20 | 4.60 |
| P1, P2, P4 (priority 1 to 3) | P3, P5 | 2 | 8.00 | 4.40 |
| P1, P2, P4 (priority 1 to 3) | P3, P5 | 3 | 8.20 | 4.60 |
| all five (Round Robin) | none | 2 | 8.00 | 4.40 |
| all five (Round Robin) | none | 3 | 8.00 | 4.40 |
| none | all five (FCFS) | any | 7.20 | 3.60 |

## 7. Closing line (Shawn)

> "Thank you. The code is on GitHub, and the simulator is online, so you can test it."

## 8. What was tested (2026-12-02)

- The browser page (local server) ran `samples/instructor-dataset.csv` through the upload box
  for all three algorithms. There was no console error.
- The three results in section 2 agree with a hand calculation.
- The rows in section 6 come from the program. Only the quantum 2 rows for our choice and for
  "priority 1 and 2" were also checked by hand.
- The published source files are the same as the local files.
- `node tests/run-tests.js`: 76 tests pass. The tests do not include this dataset.
- **Not tested:** a school computer, the projector, and Rev's laptop.


======== FILE: docs/DECISIONS.md ========

# DECISIONS.md

One entry per decision. Status: `OPEN` (needs the team), `DECIDED` (date + who), or
`SUPERSEDED` (link the replacement). Tie-breaking rules live here because they are graded
(Algorithmic Correctness, 35 pts) and asked about in the defense.

---

## D1. Algorithms — DECIDED 2026-10-29 (user delegated the choice to Claude)

1. **Priority, non-preemptive** (non-preemptive ✓)
2. **Priority, preemptive** (preemptive ✓)
3. **Multilevel Queue (MLQ)**, 2 levels, fixed-priority preemptive between queues:
   - Q1 (foreground / interactive): Round Robin, user-set time quantum
   - Q2 (background / batch): FCFS
   - Each process is permanently assigned to Q1 or Q2 by a `Queue` input column.
   - Q2 runs only while Q1 is empty. A Q1 arrival preempts a running Q2 process at once.

Why this set:
- **Not generic.** As of 2026-10-29, 7 of 11 groups chose FCFS/SJF/RR, with or without SRTF,
  and no group chose MLQ.
- **Easy.** Algorithms 1 and 2 are one function with a `preemptive` flag: pick the
  highest-priority ready process, then either run it to completion or re-check at every
  arrival. MLQ reuses plain RR and FCFS inside its two queues, so no new selection logic is
  needed.
- **One story for the defense.** Priority grows from a single ready queue (1 and 2) to
  separate queue classes (3). One input form covers all three: PID, Arrival, Burst,
  Priority, Queue, Quantum.
- **Meets the quota with margin.** Two preemptive algorithms, one non-preemptive.

Action: fill in the Group 12 row of the class table in the project mechanics document.

## D2. Tech stack — DECIDED 2026-10-29 (user accepted Claude's recommendation)

Vanilla **HTML + CSS + JavaScript**, no frameworks and no build step. The Gantt chart is
HTML/CSS blocks, and file upload uses CSV/TXT through `FileReader`. Git is the version
control. Keep the scheduling core in its own JS file(s) with no DOM access (`CLAUDE.md` §3).

**Amendment 2026-11-08.** The core is written as ES modules, because the Node test runner
and the browser must import the same files. A browser blocks ES modules that are opened
with `file://`, so the page is served by a static server instead:

```
python -m http.server 8000     # then open http://localhost:8000/
```

This is still not a build step. Nothing is compiled or bundled. The alternative, a global
`<script>` namespace, would stop Node from importing the core and would end the automated
tests, so we kept the modules.

**Amendment 2026-11-30 (Shawn accepted Claude's proposal).** `tools/build-standalone.js`
writes `backup/simulator-standalone.html`, one file that runs with no server and no internet.
Shawn works on a desktop computer, so the defense runs on a school computer or on Rev's
laptop. The published address needs the internet, and a copy on a disk does not run, because
a browser blocks modules on a `file://` address. The one file closes that gap.

The file is a **backup only**, and it changes no decision:

- It is generated. The script removes the module syntax from the same source files and joins
  them in dependency order. No scheduling rule exists twice.
- The defense uses `src/`. The demo and the code walkthrough never open the generated file.
- Rebuild it after any change to the core or the interface, or it shows the old program.

## D3. Tie-breaking and queue rules — DECIDED 2026-10-29 (user accepted as proposed)

Fix these before any algorithm is written, then apply them the same way everywhere and cover
them with tests. These are the standard textbook (Silberschatz) conventions:

1. **Priority direction:** a lower number means higher priority (1 beats 5).
2. **Equal priority:** earlier arrival wins, then lower PID.
3. **Preemptive Priority:** an arrival preempts only when its priority is **strictly** higher.
   An equal-priority arrival does not preempt.
4. **The preempted process** goes back into the ready set with its remaining burst. Its
   original arrival time is used for rule 2.
5. **MLQ, Q1 (RR):** when a new arrival and a quantum-expired process reach the queue at the
   same instant, **the new arrival is enqueued first**.
6. **MLQ, Q2 preempted by Q1:** the Q2 process stays at the **front** of Q2 and resumes when
   Q1 empties. Its quantum is not reset because Q2 is FCFS and has none.
7. **Idle CPU:** with nothing ready, jump to the next arrival and draw an IDLE block.
8. **Context-switch overhead:** 0.

**Clarification — DECIDED 2026-11-17 (Shawn accepted Claude's proposal).** In rule 2, "lower PID" means
the lower process number: P2 is lower than P10. The code compared the PIDs as text until
this date, which put P10 before P2. `src/core/pid-order.js` now holds the one comparison,
and both `priority.js` and `mlq.js` use it. The same order decides which of two processes
that arrive together enters an MLQ queue first.

## D4. Task delegation — DECIDED 2026-10-29

- **Shawn Veloso:** scheduling core (all three algorithms, queues, tie-breaking) and metrics.
- **Rev Martinez:** UI, input table and file upload, validation, Gantt rendering.
- **Both:** edge-case datasets, hand-checked results, reviewing each other's code for the
  defense.

## D5. Queue and quantum for the instructor's dataset — DECIDED 2026-12-02 (Shawn and Rev agreed)

The instructor's dataset (`samples/instructor-dataset.csv`) has PID, arrival, burst, and
priority. It has no queue column and no time quantum, and the MLQ needs both. The decision:

- **Queue:** a burst of 4 or less is interactive (Q1). A longer burst is batch (Q2). Only P2
  goes to Q2.
- **Quantum:** 2.

Why: the rule is easy to defend, and one run shows rule 5 (t = 10), rule 6 (t = 6), and rule 7
(t = 3 to 5). A queue from the priority number (1 and 2 in Q1) never preempts a Q2 process on
this dataset. If the instructor gives her own values, use them.


======== FILE: docs/DEFENSE-PLAN.md ========

# DEFENSE-PLAN.md

The plan for the two defense days. Source: `docs/reference/defense-schedule-2026-12.pdf`.
Requirements and the slot times are in `docs/PROJECT-BRIEF.md` section 4.

- **Day 1 — Tuesday, 2026-12-01, 12:30 - 15:00.** Group 12 is the QA evaluator for
  **Group 5** (Arcilla, Escartin) at 2:15 - 2:35 PM. Attendance is mandatory.
- **Day 2 — Thursday, 2026-12-03, 1:55 - 2:15 PM.** Group 12 presents. Group 5 evaluates us.

---

## 1. Before Day 1

- [ ] **Confirm the algorithms to the instructor.** The schedule PDF shows Group 12 as
      "Pending confirmation". The class sign-up document already holds our three algorithms,
      so send a short confirmation message: Priority (non-preemptive), Priority (preemptive),
      Multilevel Queue.
- [ ] Print **7 peer evaluation forms** for Day 1, or open the Google Form. One form per
      presenting group. The submitted forms are the participation credit.
- [ ] Push the code to GitHub. The remote is
      `https://github.com/ShawnVeloso/cpu-scheduling-simulator`.
- [ ] Test the backup laptop: Python 3 must start the server, and the browser must open
      `http://localhost:8000/`.

## 2. Day 1 — the QA evaluator duty

Group 5 presents **FCFS, Round Robin, and SRTF**. The duty is to verify their numbers and to
ask one technical question or give one edge-case input.

### 2.1 What to check while they demonstrate

1. The Gantt chart covers every time unit. An idle CPU must show an IDLE block, not a gap.
2. TAT = Completion − Arrival, and WT = TAT − Burst, for each process.
3. The averages divide by the number of processes.
4. SRTF preempts at an **arrival**, not at the end of a time unit only.
5. Round Robin sends a process to the **back** of the queue when the quantum ends.

### 2.2 The prepared edge-case input

Give them this table. It starts with an idle CPU, holds an idle gap in the middle, and makes
Round Robin show its queue order. Use **quantum = 2**.

| PID | Arrival | Burst |
| :-- | ------: | ----: |
| P1  | 2       | 4     |
| P2  | 3       | 1     |
| P3  | 10      | 3     |

Expected results:

| Algorithm | Timeline | Avg TAT | Avg WT |
| :-- | :-- | ---: | ---: |
| FCFS | IDLE 0-2, P1 2-6, P2 6-7, IDLE 7-10, P3 10-13 | 3.67 | 1.00 |
| SRTF | IDLE 0-2, P1 2-3, P2 3-4, P1 4-7, IDLE 7-10, P3 10-13 | 3.00 | 0.33 |
| RR (q=2) | IDLE 0-2, P1 2-4, P2 4-5, P1 5-7, IDLE 7-10, P3 10-13 | 3.33 | 0.67 |

The FCFS and RR rows were verified with our own simulator (Priority with equal priorities is
FCFS, and MLQ with every process in Q1 is Round Robin). The SRTF row was calculated by hand.

### 2.3 The prepared questions

1. **Round Robin queue order.** "At t = 4 the quantum of P1 ends, and P2 is already waiting.
   Which process enters the ready queue first, and why?" A correct answer puts the waiting
   process before the quantum-expired process, or states a different rule and keeps it.
2. **SRTF tie.** "A process arrives with a remaining time equal to the running process. Does
   your scheduler preempt?" The usual rule preempts only when the new time is **strictly**
   smaller, because an equal-time preemption adds a context switch for no gain.
3. **Idle CPU.** "Your first arrival is at t = 2. Is the CPU utilization 100%?" The busy time
   must exclude the idle blocks.

## 3. Day 2 — our 20 minutes

**The instructor posted the dataset. Follow `docs/PRESENTATION-SCRIPT.md`** for the flow, the
spoken lines, and the expected results. This section keeps the start options and the general
answers.

### 3.1 Setup, 2 minutes

Plug in during the group before us. Start the server, then open the page. The page opens on
sample data and draws a chart at once, so the projector never shows an empty form.

```
python -m http.server 8000
```

**The live address.** The simulator is published, so any browser at school can open it.
Nothing is installed, and no server is started.

<https://shawnveloso.github.io/cpu-scheduling-simulator/>

**Use one tab for the instructor's dataset.** Load the data once, then change the dropdown.
The addresses below open on our own sample data. Use them only to show a sample.

```
https://shawnveloso.github.io/cpu-scheduling-simulator/?algorithm=priority-np
https://shawnveloso.github.io/cpu-scheduling-simulator/?algorithm=priority-p
https://shawnveloso.github.io/cpu-scheduling-simulator/?algorithm=mlq&quantum=2
```

**How to start it, in order of preference.**

1. **The live address above**, on a school computer. It needs the internet.
2. **Rev's laptop**, with the repository and Python. It works without the internet. This is
   the backup laptop the mechanics ask for.

```
git clone https://github.com/ShawnVeloso/cpu-scheduling-simulator.git
cd cpu-scheduling-simulator
python -m http.server 8000
```

3. **`backup/simulator-standalone.html` on a USB disk.** It is one file. Double-click it.
   It needs no server, no internet, and no installation. Use it only if options 1 and 2 fail.

Option 3 holds a generated copy of the program. Rebuild it after any code change:

```
node tools/build-standalone.js
```

The source files themselves do not run from a disk, because a browser blocks ES modules on a
`file://` address. Open the repository on `github.com` in a second tab for the code
walkthrough. The file view needs no sign-in.

Test Rev's laptop before Day 1. Do not test it in the 2-minute setup.

### 3.2 Live demo, 8 minutes

The speakers and the times are in `docs/PRESENTATION-SCRIPT.md` section 1.

1. Type the instructor's dataset into the input table, or upload it.
2. **Priority (non-preemptive).** Point at the IDLE block and at one process switch. Read one
   row of the metrics table aloud and show the formula.
3. **Priority (preemptive).** Point at the red preemption marker and read the scheduler event
   line: which process preempted which, and the remaining time.
4. **Multilevel Queue.** Set the quantum. Show a quantum marker, then show the moment a Q1
   arrival preempts the Q2 process.

**If the instructor's dataset has only PID, Arrival, and Burst:** our priority algorithms need
a priority column and the MLQ needs a queue column. Say this aloud, then fill the two columns
in the table before the run. Without it, every priority is equal and the two priority
algorithms give the same timeline, which looks like a bug. A file with three columns still
loads: the parser fills priority 1 and queue 1.

### 3.3 Code defense, 7 minutes

Per `docs/DECISIONS.md` D4:

- **Shawn:** `src/core/` — the time-unit loop, the ready set, the selection rule, the
  preemption check, `timeline.js`, and the metrics.
- **Rev:** `src/ui/` — the input table, the file parser, `validate.js`, and the Gantt drawing.
  His script, with line numbers and the expected questions, is in `docs/REV-WALKTHROUGH.md`.

### 3.4 Expected questions, with the short answer

| Question | Answer |
| :-- | :-- |
| Priority direction | A lower number is a higher priority (D3.1). |
| Equal priority | The earlier arrival runs first, then the lower PID (D3.2). |
| "Lower PID" | The number, not the text: P2 is before P10 (`src/core/pid-order.js`). |
| When does an arrival preempt? | Only when its priority is **strictly** higher (D3.3). |
| Where does a preempted process go? | Back into the ready set with its remaining burst. Its original arrival time still decides the tie (D3.4). |
| MLQ, same instant | The new arrival enters Q1 before the quantum-expired process (D3.5). |
| MLQ, interrupted Q2 process | It stays at the **front** of Q2. Q2 is FCFS and has no quantum (D3.6). |
| Idle CPU | Jump to the next arrival and draw an IDLE block (D3.7). |
| Context-switch cost | 0 (D3.8). State that a real system pays for the switch. |
| Starvation | Preemptive Priority can starve a low-priority process. Aging is the usual answer. |

### 3.5 QA challenge, 3 minutes

Group 5 may give an edge-case input. The safe answers:

- **One process:** the timeline is one block, and WT is 0.
- **All processes arrive together:** the tie-break decides, not the arrival time.
- **Invalid input:** the page lists one message per problem and runs nothing.
- **A large arrival time:** the input limit is 100000, because the core steps one time unit at
  a time.

## 4. Verified before the defense

- `node tests/run-tests.js` — 76 tests pass (2026-11-30).
- `node tools/demo.js` — the console output agrees with the hand calculation.
- The browser page runs all three algorithms with no console error (2026-11-30).


======== FILE: docs/PROJECT-BRIEF.md ========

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


======== FILE: docs/REV-WALKTHROUGH.md ========

# REV-WALKTHROUGH.md

**The 7 minutes are for both members, so Rev has about 3 minutes 30 seconds.** Use the short
list in `docs/PRESENTATION-SCRIPT.md` section 5.2 on the day. Study this file for the detail.

Rev's script for the code defense. Read it once, then run the program and follow the
same path on the screen. The line numbers are for `src/ui/app.js`.

Per `docs/DECISIONS.md` D4, Rev owns the user interface: the input table, the file upload,
the input checks, and the Gantt drawing. Shawn owns `src/core/` and answers the questions
about the core code. Rev also presents the Multilevel Queue chart in the demo.

---

## 1. Run it on your own machine first (10 minutes)

Do this before you read the code. You must see the program work.

```
git clone https://github.com/ShawnVeloso/cpu-scheduling-simulator.git
cd cpu-scheduling-simulator
python -m http.server 8000
```

Then open `http://localhost:8000/` in a browser.

The page needs a web server, because the code uses ES modules. A browser refuses to load a
module from a `file://` address. Nothing is compiled. The server only sends the files.

Push **Run Simulation**, change the algorithm, and upload `samples/sample-edge-cases.csv`.

## 2. The one sentence that holds the whole interface together

**The screen collects text, the core turns it into a result, and the screen draws the
result.** The interface never calculates a schedule.

The path of the data, in order:

```
input table  ->  readRows()  ->  runSimulation()  ->  drawGantt()
(the HTML)      (line 92)       (Shawn's core)       drawMetrics()
                                                     (lines 186, 302)
```

`runAndDraw()` at line 370 is that sentence in code. Open it first. It is 15 lines, and it
calls every other part.

## 3. The full walk (study version, 7 minutes)

### Part 1 — the input table (about 2 minutes)

- **`addRow()`, line 66.** One table row is five text boxes. Each box carries a
  `data-field` name: `pid`, `arrival`, `burst`, `priority`, `queue`. The name is how the row
  is read back later. A new row starts with `P<n>`, arrival 0, burst 1, priority 1, queue 1,
  so a user never runs an empty row by mistake.
- **`readRows()`, line 92.** It walks the table rows and builds one plain object per row from
  the `data-field` names. Every value is still **text** here. The interface does no checking.
- **`applyColumnState()`, line 109.** It greys out the columns the chosen algorithm ignores.
  Priority Scheduling does not use the Queue column. The Multilevel Queue does not use
  Priority, and it needs the Time Quantum box. Say this aloud and change the dropdown on
  screen. The change is easy to see on the projector.

*Say:* "The table is the only input. I keep every value as text and let the core decide if it
is valid."

### Part 2 — the input checks (about 2 minutes)

Open `src/core/validate.js`. It is shared, so the browser and the tests check in one way.

- A field must be a **whole number**. `toInteger()` accepts a number or a string, because the
  text boxes always give strings.
- The rules: the burst must be more than 0, the arrival must be 0 or more, a PID must not
  repeat, and the PID `IDLE` is reserved. `IDLE` is the label of the idle CPU on the chart.
  A process with that name would be counted as idle time, and the CPU utilization would be
  wrong.
- The checks collect **all** the messages, then return them together. The user sees every
  problem at once, not the first one only.
- `showErrors()` at line 176 lists the messages, and `clearOutput()` at line 361 empties the
  chart. A bad input never draws an old result.

*Demonstrate:* type a burst of `-2` and push Run. The error card opens. Nothing crashes.

### Part 3 — the Gantt chart (about 2 minutes)

Open `drawGantt()` at line 186.

- The core returns **blocks**. One block holds a label, a start, and an end. The chart gives
  each block a `flex` value equal to its length, so a block of 4 time units is four times as
  wide as a block of 1.
- An **IDLE** block gets the `idle` class and a hatched pattern, not a colour.
- The **markers** above the chart come from the core's event list. A red marker is a
  preemption. An amber marker is the end of a time quantum. Each marker is placed by percent,
  so it stays above the right point when the chart is wider than the card.
- The **axis** labels every block boundary and drops a label only when it would overlap the
  one before it.
- The **event list** below the chart turns each event into a sentence, for example
  "t = 1: P2 preempts P1. P1 has 3 time units left." This is what the evaluators read when
  they check our output.

### Part 4 — the metrics table (about 1 minute)

Open `drawMetrics()` at line 302. The core calculates. This function only prints.

- Three tiles: average turnaround time, average waiting time, CPU utilization.
- The table holds one row per process, and a last row with the two averages.
- The footer prints the formulas: TAT = Completion − Arrival, WT = TAT − Burst.

*Say:* "I print the formulas under the table, so anyone can check a row by hand."

## 4. Questions you will be asked

| Question | Your answer |
| :-- | :-- |
| Why does the page need a server? | The code uses ES modules. A browser blocks a module on a `file://` address. The same files then run in Node for the tests. |
| Where is the calculation? | In `src/core/`. The interface sends text and draws the answer. Shawn explains the rules. |
| How do you stop a crash on bad input? | `validate.js` checks every field, returns all the messages, and the page draws nothing until the input is correct. |
| How does the chart show a preemption? | The core marks the block as cut and records an event. The chart draws a red marker at that time and a sentence below the chart. |
| How does the chart show idle time? | The core adds an IDLE block. Every time unit belongs to exactly one block, so the chart has no gaps. |
| What file formats does the upload accept? | `.csv` or `.txt`, with a comma, a semicolon, or a tab. It skips blank lines, `#` comments, and one header line. |
| What if a column is missing from the file? | The parser fills priority 1 and queue 1. We then set the real values in the table before the run. |
| Did you use AI? | Yes, for scaffolding, which the mechanics allow. Then answer the next question about the code without hesitating. |

## 5. Two rules for the day

1. **Do not explain Shawn's half of the code.** In the demo, you explain the Multilevel Queue
   chart (`docs/PRESENTATION-SCRIPT.md` section 4.4), so answer the questions about that chart.
   If a question is about the Priority rules or the code in `src/core/`, say "that is the core,
   Shawn built it" and hand over. The instructor grades each member on their own part.
2. **Point at the screen while you talk.** Open the file, scroll to the function, and read the
   comment above it. Every function in `app.js` has one.


======== FILE: REV-START-HERE.md ========

# Rev: start here

**We present on Thursday, December 3, 2026, 1:55 - 2:15 PM.** Do the parts in order. Tick each
box when it is done. Parts 1 to 4 are for tonight and take about 1 hour 45 minutes.

---

## Part 1: Get the files (5 minutes, needs the internet)

- [ ] Download the ZIP:
      <https://github.com/ShawnVeloso/cpu-scheduling-simulator/archive/refs/heads/main.zip>
- [ ] Right-click the ZIP and select **Extract All**. Do not work inside the ZIP.
- [ ] Open the extracted folder until you see `index.html`. Windows can put one folder inside
      another folder with the same name.

## Part 2: Run it without the internet (15 minutes)

**Turn Wi-Fi off first.** If it works now, it works at school with no internet.

### Way A: double-click

- [ ] Open the `backup` folder.
- [ ] Double-click `simulator-standalone.html`. A chart must appear.

This way needs no Python, no server, and no internet.

### Way B: local server

This way needs Python 3. The server runs on your laptop only, so it needs no internet.

- [ ] Open the folder that contains `index.html`.
- [ ] Click the address bar of the folder window. Type `powershell` and press Enter.
- [ ] Type this command and press Enter. Keep the window open.

```
python -m http.server 8000
```

- [ ] Open <http://localhost:8000/> in the browser. A chart must appear.

| Problem | Do this |
| :-- | :-- |
| `python` is not found, or the Microsoft Store opens | Type `py -m http.server 8000`. |
| `py` also fails | Use Way A. You do not need Python for the demo. |
| The port is in use | Type `python -m http.server 8001`. Open `http://localhost:8001/`. |
| The page opens, but the buttons do nothing | You opened `index.html` directly. Use Way A or Way B. |

### Check the results

Do this in Way A. If Way B works, do it there too.

- [ ] Push **Upload File** and select `samples/instructor-dataset.csv`.
- [ ] Set **Time Quantum** to 2.
- [ ] Select each algorithm and push **Run Simulation** each time. Compare the averages:

| Algorithm | Average TAT | Average WT |
| :-- | --: | --: |
| Priority (Non-preemptive) | 7.60 | 4.00 |
| Priority (Preemptive) | 7.60 | 4.00 |
| Multilevel Queue, quantum 2 | 6.40 | 2.80 |

The two Priority averages are the same. This is correct, not an error.

- [ ] **Send Shawn a message:** "Way A works" or "Way A fails", and the same for Way B.

## Part 3: Learn your part of the code (45 minutes)

You explain the interface and the input checks. You have about 3 minutes 30 seconds.

- [ ] Read [docs/REV-WALKTHROUGH.md](docs/REV-WALKTHROUGH.md) once. Open the code beside it.
- [ ] Find these five places in the code. Explain each one aloud in your own words:

| Open | The idea |
| :-- | :-- |
| `src/ui/app.js` line 370, `runAndDraw()` | The screen collects text, the core makes a result, and the screen draws it. |
| `src/ui/app.js` line 92, `readRows()` | Each table row becomes one object. The values are still text. |
| `src/core/validate.js` line 30, `validateInput()` | It checks every field and returns all the messages together. |
| `src/ui/app.js` line 186, `drawGantt()` | Each block is as wide as its time. Red is a preemption. Amber is the end of a quantum. |
| `src/ui/app.js` line 302, `drawMetrics()` | It prints the values from the core and the formulas. |

- [ ] Cover the answers in section 4 of the walkthrough. Answer each question aloud.

The instructor can ask about any part. Read section 5.1 of the
[presentation script](docs/PRESENTATION-SCRIPT.md) too, so you can follow Shawn's part.

## Part 4: Practice the demo (40 minutes)

You use the computer in the demo. You speak in the opening and in **all of Demo 3, the
Multilevel Queue**. Shawn speaks in Demo 1 and Demo 2.

- [ ] Read [docs/PRESENTATION-SCRIPT.md](docs/PRESENTATION-SCRIPT.md), sections 1 to 4.
- [ ] Practice your opening (section 4.1, 1 minute) and the Multilevel Queue (section 4.4,
      3 minutes). Use your own words.
- [ ] Run the Multilevel Queue and point at time 2, 5, 6, 10, and 15 on the chart. Say what
      occurs at each time, and why.
- [ ] Read the answers in section 6 of the script. You answer the questions about the
      Multilevel Queue chart.
- [ ] Practice the clicks: upload the file, select an algorithm, push Run, scroll to the metrics.
- [ ] Practice the error: type a burst of `-2` for P1 and push Run. The page must list the
      problem and draw no chart. **Then put the burst back to 3.**
- [ ] Do one full practice with Shawn on a call. Use a timer.

**Two traps:**

1. **Push Run Simulation after each change.** The old chart stays until you push it.
2. **Do not push Load Sample.** It replaces the instructor's dataset.

## Part 5: Prepare your bag tonight

- [ ] Laptop, fully charged, and its charger.
- [ ] HDMI cable or adapter for the projector, if your laptop needs one.
- [ ] USB drive with the full extracted folder.
- [ ] The extracted folder on the laptop, not only the ZIP.

## Part 6: Thursday, before 1:55 PM

- [ ] Turn off notifications and sleep mode. Plug in the charger.
- [ ] Start the simulator during the group before us. Use the first way that works:
  1. The live page: <https://shawnveloso.github.io/cpu-scheduling-simulator/>
  2. Way B on your laptop.
  3. Way A, from the laptop or the USB drive.
- [ ] Upload `samples/instructor-dataset.csv`. Set the quantum to 2.
- [ ] Open the code in a second tab: <https://github.com/ShawnVeloso/cpu-scheduling-simulator>.
      With no internet, open `src` in VS Code or Notepad.
- [ ] Zoom in (Ctrl and +) so the last row can read the chart.

---

**Tested on 2026-12-02, on Shawn's computer:** Way A ran the upload and all three algorithms
in Chrome with every web address blocked. **Not tested:** Rev's laptop and the projector. Parts
2 and 6 are those tests.


======== FILE: src/core/index.js ========

````
     1	// index.js - the one entry point into the scheduling core.
     2	//
     3	// The GUI and the console demo both call runSimulation(). Nothing in this
     4	// folder touches the DOM, reads a file, or uses a random number, so the
     5	// core is testable on its own. (CLAUDE.md section 3)
     6	
     7	import { validateInput } from './validate.js';
     8	import { schedulePriority } from './priority.js';
     9	import { scheduleMLQ } from './mlq.js';
    10	
    11	export { validateInput } from './validate.js';
    12	export { schedulePriority } from './priority.js';
    13	export { scheduleMLQ } from './mlq.js';
    14	export { timelineIsContinuous, IDLE } from './timeline.js';
    15	
    16	export const ALGORITHM_NAMES = {
    17	  'priority-np': 'Priority Scheduling (Non-preemptive)',
    18	  'priority-p': 'Priority Scheduling (Preemptive)',
    19	  mlq: 'Multilevel Queue (Q1 = Round Robin, Q2 = FCFS)',
    20	};
    21	
    22	/**
    23	 * Check the input, then run the selected algorithm.
    24	 * @param {object[]} rows - raw rows from the GUI or from a file
    25	 * @param {{algorithm: string, quantum?: number}} options
    26	 * @returns {{ok: boolean, errors: string[], simulation: object|null}}
    27	 */
    28	export function runSimulation(rows, options) {
    29	  const checked = validateInput(rows, options);
    30	  if (!checked.ok) {
    31	    return { ok: false, errors: checked.errors, simulation: null };
    32	  }
    33	
    34	  const { processes, options: clean } = checked;
    35	  let simulation;
    36	
    37	  switch (clean.algorithm) {
    38	    case 'priority-np':
    39	      simulation = schedulePriority(processes, { preemptive: false });
    40	      break;
    41	    case 'priority-p':
    42	      simulation = schedulePriority(processes, { preemptive: true });
    43	      break;
    44	    case 'mlq':
    45	      simulation = scheduleMLQ(processes, { quantum: clean.quantum });
    46	      break;
    47	    default:
    48	      return { ok: false, errors: ['Unknown algorithm.'], simulation: null };
    49	  }
    50	
    51	  return {
    52	    ok: true,
    53	    errors: [],
    54	    simulation: {
    55	      algorithm: clean.algorithm,
    56	      algorithmName: ALGORITHM_NAMES[clean.algorithm],
    57	      quantum: clean.quantum,
    58	      ...simulation,
    59	    },
    60	  };
    61	}

````


======== FILE: src/core/mlq.js ========

````
     1	// mlq.js - Multilevel Queue with two fixed levels.
     2	//
     3	//   Queue 1 (foreground): Round Robin with a user-set time quantum.
     4	//   Queue 2 (background): FCFS.
     5	//
     6	// The scheduling between the queues is fixed-priority and preemptive:
     7	// queue 2 runs only while queue 1 is empty, and a queue 1 arrival takes the
     8	// CPU from a queue 2 process at once.
     9	//
    10	// Queue rules (docs/DECISIONS.md D3):
    11	//   5. In queue 1, a new arrival enters the queue before a process whose
    12	//      time quantum expired at the same time unit.
    13	//   6. A queue 2 process that loses the CPU goes back to the FRONT of
    14	//      queue 2. Queue 2 is FCFS, so it has no quantum to reset.
    15	//   7. With both queues empty, the CPU is idle until the next arrival.
    16	//
    17	// Both queues are plain arrays used as FIFO queues: push() to the back and
    18	// shift() from the front.
    19	
    20	import { TimelineBuilder, buildMetrics, IDLE } from './timeline.js';
    21	import { comparePid } from './pid-order.js';
    22	
    23	/**
    24	 * Run the Multilevel Queue over a validated process list.
    25	 * @param {object[]} inputProcesses - pid, arrival, burst, priority, queue
    26	 * @param {{quantum: number}} options
    27	 * @returns {{blocks, results, averages, events}}
    28	 */
    29	export function scheduleMLQ(inputProcesses, { quantum }) {
    30	  // Work on copies, and keep the input order for equal arrival times.
    31	  const processes = inputProcesses.map((p) => ({
    32	    ...p,
    33	    remaining: p.burst,
    34	    completion: null,
    35	    enqueued: false,
    36	  }));
    37	
    38	  // Arrivals enter their queue in order of arrival time, then of PID. The
    39	  // PID order is the same one that Priority Scheduling uses (D3, rule 2).
    40	  const byArrival = [...processes].sort(
    41	    (a, b) => a.arrival - b.arrival || comparePid(a.pid, b.pid),
    42	  );
    43	
    44	  const queue1 = []; // foreground, Round Robin
    45	  const queue2 = []; // background, FCFS
    46	  const timeline = new TimelineBuilder();
    47	  const events = [];
    48	
    49	  let time = 0;
    50	  let finished = 0;
    51	  let running = null;
    52	  let runningLevel = 0; // 1 or 2, so we know which rule applies
    53	  let sliceLeft = 0;    // time units left in the Round Robin quantum
    54	  let expired = null;   // a queue 1 process whose quantum ran out
    55	
    56	  while (finished < processes.length) {
    57	    // Step 1: every process that arrives now joins the back of its queue.
    58	    for (const p of byArrival) {
    59	      if (!p.enqueued && p.arrival <= time) {
    60	        p.enqueued = true;
    61	        (p.queue === 1 ? queue1 : queue2).push(p);
    62	      }
    63	    }
    64	
    65	    // Step 2: rule 5 - the quantum-expired process enters AFTER the arrivals.
    66	    if (expired !== null) {
    67	      queue1.push(expired);
    68	      expired = null;
    69	    }
    70	
    71	    // Step 3: a queue 1 arrival takes the CPU from a queue 2 process at once.
    72	    if (running !== null && runningLevel === 2 && queue1.length > 0) {
    73	      events.push({
    74	        time,
    75	        type: 'preempt',
    76	        from: running.pid,
    77	        to: queue1[0].pid,
    78	        remaining: running.remaining,
    79	      });
    80	      timeline.markPreempted();
    81	      queue2.unshift(running); // rule 6: back to the FRONT of queue 2
    82	      running = null;
    83	    }
    84	
    85	    // Step 4: dispatch. Queue 2 runs only while queue 1 is empty.
    86	    if (running === null) {
    87	      if (queue1.length > 0) {
    88	        running = queue1.shift();
    89	        runningLevel = 1;
    90	        sliceLeft = quantum;
    91	      } else if (queue2.length > 0) {
    92	        running = queue2.shift();
    93	        runningLevel = 2;
    94	        sliceLeft = Infinity; // FCFS runs until it ends or queue 1 takes over
    95	      }
    96	    }
    97	
    98	    if (running === null) {
    99	      // Rule 7: both queues are empty, so the CPU idles for this time unit.
   100	      timeline.add(IDLE, time);
   101	      time += 1;
   102	      continue;
   103	    }
   104	
   105	    // The process on the CPU holds it for one time unit.
   106	    timeline.add(running.pid, time);
   107	    running.remaining -= 1;
   108	    sliceLeft -= 1;
   109	    time += 1;
   110	
   111	    if (running.remaining === 0) {
   112	      running.completion = time;
   113	      finished += 1;
   114	      running = null;
   115	    } else if (runningLevel === 1 && sliceLeft === 0) {
   116	      // The quantum ran out. The process waits for step 2 of the next loop,
   117	      // so any process arriving at this same time unit queues ahead of it.
   118	      events.push({
   119	        time,
   120	        type: 'quantum',
   121	        from: running.pid,
   122	        remaining: running.remaining,
   123	      });
   124	      expired = running;
   125	      running = null;
   126	    }
   127	  }
   128	
   129	  const blocks = timeline.build();
   130	  const { results, averages } = buildMetrics(processes, blocks);
   131	  return { blocks, results, averages, events };
   132	}

````


======== FILE: src/core/pid-order.js ========

````
     1	// pid-order.js - the one meaning of "lower PID" (docs/DECISIONS.md D3, rule 2).
     2	//
     3	// A plain text comparison puts "P10" before "P2", because it compares the
     4	// characters "1" and "2" and stops there. The lower PID must be the lower
     5	// process number, so this module compares the digits as a number.
     6	//
     7	// Every algorithm uses this function. The PID order is then the same in all
     8	// of them.
     9	
    10	/**
    11	 * Compare two PIDs.
    12	 * @returns a negative number when `a` is the lower PID, a positive number
    13	 *          when `b` is the lower PID, and 0 when the two are equal in order.
    14	 */
    15	export function comparePid(a, b) {
    16	  // `numeric: true` reads a run of digits as one number: 2 is before 10.
    17	  // The fixed locale 'en' gives the same order on every computer.
    18	  return a.localeCompare(b, 'en', { numeric: true });
    19	}

````


======== FILE: src/core/priority.js ========

````
     1	// priority.js - Priority Scheduling, non-preemptive and preemptive.
     2	//
     3	// The two algorithms share one function because they differ in one place
     4	// only: the non-preemptive version keeps the CPU until the process ends,
     5	// and the preemptive version makes a new dispatch decision every time unit.
     6	//
     7	// Tie-breaking (docs/DECISIONS.md D3):
     8	//   1. A lower priority number is a higher priority.
     9	//   2. Equal priority -> the earlier arrival wins, then the lower PID.
    10	//   3. A different process takes a running CPU only with a STRICTLY higher
    11	//      priority. An equal priority does not preempt.
    12	//   4. A preempted process keeps its remaining burst and its arrival time.
    13	//   7. With nothing ready, the CPU is idle until the next arrival.
    14	
    15	import { TimelineBuilder, buildMetrics, IDLE } from './timeline.js';
    16	import { comparePid } from './pid-order.js';
    17	
    18	/**
    19	 * Compare two ready processes with rules 1 and 2.
    20	 * @returns true when `a` must run before `b`.
    21	 */
    22	function isBetter(a, b) {
    23	  if (a.priority !== b.priority) return a.priority < b.priority; // rule 1
    24	  if (a.arrival !== b.arrival) return a.arrival < b.arrival;     // rule 2
    25	  return comparePid(a.pid, b.pid) < 0;                           // rule 2
    26	}
    27	
    28	/**
    29	 * Pick the process that must hold the CPU at time `time`.
    30	 * `running` is the process on the CPU, or null when the CPU is free.
    31	 */
    32	function pickProcess(processes, time, running) {
    33	  let best = null;
    34	  for (const p of processes) {
    35	    // The ready set: the process has arrived and still has work left.
    36	    if (p.arrival > time || p.remaining === 0) continue;
    37	    if (best === null || isBetter(p, best)) best = p;
    38	  }
    39	  if (best === null) return null;
    40	
    41	  // Rule 3: hold the CPU unless the best candidate is strictly better.
    42	  if (running !== null && running.remaining > 0 && best.priority >= running.priority) {
    43	    return running;
    44	  }
    45	  return best;
    46	}
    47	
    48	/**
    49	 * Run Priority Scheduling over a validated process list.
    50	 * @param {object[]} inputProcesses - pid, arrival, burst, priority, queue
    51	 * @param {{preemptive: boolean}} options
    52	 * @returns {{blocks, results, averages, events}}
    53	 */
    54	export function schedulePriority(inputProcesses, { preemptive }) {
    55	  // Work on copies. The caller's data must not change. (pure core)
    56	  const processes = inputProcesses.map((p) => ({
    57	    ...p,
    58	    remaining: p.burst,
    59	    completion: null,
    60	  }));
    61	
    62	  const timeline = new TimelineBuilder();
    63	  const events = [];
    64	  let time = 0;
    65	  let finished = 0;
    66	  let running = null;
    67	
    68	  while (finished < processes.length) {
    69	    if (preemptive || running === null) {
    70	      // Preemptive: decide again at every time unit, so an arrival can take
    71	      // the CPU at the exact moment it arrives.
    72	      const next = pickProcess(processes, time, running);
    73	      if (running !== null && next !== running) {
    74	        // The running process loses the CPU with burst left: a preemption.
    75	        events.push({
    76	          time,
    77	          type: 'preempt',
    78	          from: running.pid,
    79	          to: next === null ? IDLE : next.pid,
    80	          remaining: running.remaining,
    81	        });
    82	        timeline.markPreempted();
    83	      }
    84	      running = next;
    85	    }
    86	
    87	    if (running === null) {
    88	      // Rule 7: no process is ready, so the CPU idles for this time unit.
    89	      timeline.add(IDLE, time);
    90	      time += 1;
    91	      continue;
    92	    }
    93	
    94	    // Dispatch: the chosen process holds the CPU for one time unit.
    95	    timeline.add(running.pid, time);
    96	    running.remaining -= 1;
    97	    time += 1;
    98	
    99	    if (running.remaining === 0) {
   100	      running.completion = time;
   101	      finished += 1;
   102	      running = null; // the CPU is free, so the next loop dispatches again
   103	    }
   104	  }
   105	
   106	  const blocks = timeline.build();
   107	  const { results, averages } = buildMetrics(processes, blocks);
   108	  return { blocks, results, averages, events };
   109	}

````


======== FILE: src/core/timeline.js ========

````
     1	// timeline.js - the Gantt timeline and the performance metrics.
     2	//
     3	// The algorithms run the CPU one time unit at a time. Each unit is recorded
     4	// here. This module joins the units into blocks and calculates the metrics.
     5	// Every time unit from 0 to the last completion belongs to exactly one block.
     6	
     7	export const IDLE = 'IDLE';
     8	
     9	/**
    10	 * Collect one time unit at a time and join equal neighbours into one block.
    11	 */
    12	export class TimelineBuilder {
    13	  constructor() {
    14	    this.blocks = [];
    15	  }
    16	
    17	  /**
    18	   * Record that `label` held the CPU for the time unit [time, time + 1).
    19	   * The unit extends the last block when the same label ran just before it.
    20	   */
    21	  add(label, time) {
    22	    const last = this.blocks[this.blocks.length - 1];
    23	    if (last && last.label === label && last.end === time && !last.preempted) {
    24	      last.end = time + 1;
    25	      return;
    26	    }
    27	    this.blocks.push({ label, start: time, end: time + 1, preempted: false });
    28	  }
    29	
    30	  /**
    31	   * Mark the block that ends now as cut short. The Gantt chart draws a
    32	   * preemption marker at this point, so the block must not grow further.
    33	   */
    34	  markPreempted() {
    35	    const last = this.blocks[this.blocks.length - 1];
    36	    if (last) last.preempted = true;
    37	  }
    38	
    39	  build() {
    40	    return this.blocks;
    41	  }
    42	}
    43	
    44	/**
    45	 * Build the per-process table and the system averages.
    46	 * TAT = Completion - Arrival. WT = TAT - Burst. (CLAUDE.md invariant)
    47	 */
    48	export function buildMetrics(processes, blocks) {
    49	  const results = processes.map((p) => {
    50	    const turnaround = p.completion - p.arrival;
    51	    return {
    52	      pid: p.pid,
    53	      arrival: p.arrival,
    54	      burst: p.burst,
    55	      priority: p.priority,
    56	      queue: p.queue,
    57	      completion: p.completion,
    58	      turnaround,
    59	      waiting: turnaround - p.burst,
    60	    };
    61	  });
    62	
    63	  const count = results.length;
    64	  const totalTAT = results.reduce((sum, r) => sum + r.turnaround, 0);
    65	  const totalWT = results.reduce((sum, r) => sum + r.waiting, 0);
    66	
    67	  const totalTime = blocks.length === 0 ? 0 : blocks[blocks.length - 1].end;
    68	  const idleTime = blocks
    69	    .filter((b) => b.label === IDLE)
    70	    .reduce((sum, b) => sum + (b.end - b.start), 0);
    71	  const busyTime = totalTime - idleTime;
    72	
    73	  return {
    74	    results,
    75	    averages: {
    76	      avgTurnaround: count === 0 ? 0 : totalTAT / count,
    77	      avgWaiting: count === 0 ? 0 : totalWT / count,
    78	      totalTime,
    79	      busyTime,
    80	      idleTime,
    81	      cpuUtilization: totalTime === 0 ? 0 : (busyTime / totalTime) * 100,
    82	    },
    83	  };
    84	}
    85	
    86	/**
    87	 * Check the invariant: the blocks cover every time unit once, with no gap
    88	 * and no overlap. The tests and the GUI both call this.
    89	 */
    90	export function timelineIsContinuous(blocks) {
    91	  let expected = 0;
    92	  for (const block of blocks) {
    93	    if (block.start !== expected) return false;
    94	    if (block.end <= block.start) return false;
    95	    expected = block.end;
    96	  }
    97	  return true;
    98	}

````


======== FILE: src/core/validate.js ========

````
     1	// validate.js - input checks for the scheduling core.
     2	//
     3	// The core must never crash on bad input. This module turns a raw table of
     4	// rows into either a clean process list or a list of messages for the user.
     5	// It has no DOM access, so the CLI and the browser use the same checks.
     6	
     7	import { IDLE } from './timeline.js';
     8	
     9	const ALGORITHMS = ['priority-np', 'priority-p', 'mlq'];
    10	
    11	// The core runs the CPU one time unit at a time. A very large time value
    12	// makes the loop run too long and stops the page, so the input has a limit.
    13	export const MAX_TIME = 100000;
    14	
    15	// A field must be a whole number. The GUI gives strings, so accept both.
    16	function toInteger(value) {
    17	  if (typeof value === 'number') {
    18	    return Number.isInteger(value) ? value : null;
    19	  }
    20	  if (typeof value !== 'string') return null;
    21	  const text = value.trim();
    22	  if (!/^-?\d+$/.test(text)) return null;
    23	  return Number.parseInt(text, 10);
    24	}
    25	
    26	/**
    27	 * Check one table of processes and one set of parameters.
    28	 * @returns {{ok: boolean, errors: string[], processes: object[], options: object}}
    29	 */
    30	export function validateInput(rows, options = {}) {
    31	  const errors = [];
    32	  const algorithm = options.algorithm;
    33	
    34	  if (!ALGORITHMS.includes(algorithm)) {
    35	    errors.push(`Unknown algorithm "${algorithm}".`);
    36	  }
    37	
    38	  if (!Array.isArray(rows) || rows.length === 0) {
    39	    errors.push('Add at least one process.');
    40	    return { ok: false, errors, processes: [], options: {} };
    41	  }
    42	
    43	  const processes = [];
    44	  const seenPids = new Set();
    45	
    46	  rows.forEach((rawRow, index) => {
    47	    const row = rawRow ?? {}; // a missing row must give messages, not a crash
    48	    const line = `Row ${index + 1}`;
    49	    const pid = String(row.pid ?? '').trim();
    50	
    51	    if (pid === '') {
    52	      errors.push(`${line}: the Process ID is empty.`);
    53	    } else if (pid.toUpperCase() === IDLE) {
    54	      // The timeline uses this label for the idle CPU. A process with the
    55	      // same name would count as idle time and make the utilization wrong.
    56	      errors.push(`${line}: the Process ID "${pid}" is reserved for the idle CPU.`);
    57	    } else if (seenPids.has(pid)) {
    58	      errors.push(`${line}: the Process ID "${pid}" is a duplicate.`);
    59	    } else {
    60	      seenPids.add(pid);
    61	    }
    62	
    63	    const arrival = toInteger(row.arrival);
    64	    if (arrival === null) {
    65	      errors.push(`${line}: the arrival time must be a whole number.`);
    66	    } else if (arrival < 0) {
    67	      errors.push(`${line}: the arrival time must be 0 or more.`);
    68	    } else if (arrival > MAX_TIME) {
    69	      errors.push(`${line}: the arrival time must be ${MAX_TIME} or less.`);
    70	    }
    71	
    72	    const burst = toInteger(row.burst);
    73	    if (burst === null) {
    74	      errors.push(`${line}: the burst time must be a whole number.`);
    75	    } else if (burst <= 0) {
    76	      errors.push(`${line}: the burst time must be more than 0.`);
    77	    } else if (burst > MAX_TIME) {
    78	      errors.push(`${line}: the burst time must be ${MAX_TIME} or less.`);
    79	    }
    80	
    81	    // Both priority algorithms need a priority. MLQ ignores it.
    82	    let priority = toInteger(row.priority);
    83	    if (algorithm === 'priority-np' || algorithm === 'priority-p') {
    84	      if (priority === null) {
    85	        errors.push(`${line}: the priority must be a whole number.`);
    86	      } else if (priority < 1) {
    87	        errors.push(`${line}: the priority must be 1 or more. A lower number is a higher priority.`);
    88	      }
    89	    } else if (priority === null) {
    90	      priority = 0;
    91	    }
    92	
    93	    // Only MLQ uses the queue column.
    94	    let queue = toInteger(row.queue);
    95	    if (algorithm === 'mlq') {
    96	      if (queue === null) {
    97	        errors.push(`${line}: the queue must be 1 or 2.`);
    98	      } else if (queue !== 1 && queue !== 2) {
    99	        errors.push(`${line}: the queue must be 1 (foreground) or 2 (background).`);
   100	      }
   101	    } else if (queue === null) {
   102	      queue = 1;
   103	    }
   104	
   105	    processes.push({ pid, arrival, burst, priority, queue });
   106	  });
   107	
   108	  // Round Robin in queue 1 of the MLQ needs a time quantum.
   109	  let quantum = null;
   110	  if (algorithm === 'mlq') {
   111	    quantum = toInteger(options.quantum);
   112	    if (quantum === null) {
   113	      errors.push('The Multilevel Queue needs a time quantum.');
   114	    } else if (quantum <= 0) {
   115	      errors.push('The time quantum must be more than 0.');
   116	    }
   117	  }
   118	
   119	  if (errors.length > 0) {
   120	    return { ok: false, errors, processes: [], options: {} };
   121	  }
   122	  return { ok: true, errors: [], processes, options: { algorithm, quantum } };
   123	}

````


======== FILE: src/ui/app.js ========

````
     1	// app.js - the browser user interface.
     2	//
     3	// This file reads the form, calls the scheduling core, and draws the result.
     4	// It holds no scheduling logic. All the scheduling decisions happen in
     5	// src/core/, which never touches the DOM.
     6	
     7	import { runSimulation, IDLE } from '../core/index.js';
     8	import { parseProcessFile } from './parse-file.js';
     9	
    10	// One colour for each process, in the order the rows appear.
    11	const COLORS = [
    12	  '#4f8fd6', '#e07a5f', '#5fae7f', '#9b7ad1', '#d99a2b',
    13	  '#4aa8b0', '#c2608f', '#7a8b9c', '#7f9f3a', '#b5563f',
    14	];
    15	
    16	// One sample set for each algorithm. Each set holds the edge cases we test:
    17	// a non-zero arrival, an idle gap, and either equal keys or a preemption.
    18	const SAMPLES = {
    19	  'priority-np': [
    20	    { pid: 'P1', arrival: 0, burst: 5, priority: 2, queue: 1 },
    21	    { pid: 'P2', arrival: 1, burst: 3, priority: 1, queue: 1 },
    22	    { pid: 'P3', arrival: 2, burst: 4, priority: 3, queue: 2 },
    23	    { pid: 'P4', arrival: 3, burst: 2, priority: 3, queue: 2 },
    24	    { pid: 'P5', arrival: 16, burst: 3, priority: 2, queue: 1 },
    25	  ],
    26	  'priority-p': [
    27	    { pid: 'P1', arrival: 0, burst: 4, priority: 3, queue: 1 },
    28	    { pid: 'P2', arrival: 1, burst: 3, priority: 1, queue: 1 },
    29	    { pid: 'P3', arrival: 2, burst: 2, priority: 4, queue: 2 },
    30	    { pid: 'P4', arrival: 10, burst: 2, priority: 2, queue: 2 },
    31	  ],
    32	  mlq: [
    33	    { pid: 'P1', arrival: 0, burst: 4, priority: 1, queue: 2 },
    34	    { pid: 'P2', arrival: 3, burst: 3, priority: 1, queue: 1 },
    35	    { pid: 'P3', arrival: 4, burst: 2, priority: 1, queue: 1 },
    36	    { pid: 'P4', arrival: 10, burst: 3, priority: 1, queue: 2 },
    37	  ],
    38	};
    39	
    40	const el = (id) => document.getElementById(id);
    41	const algorithmBox = el('algorithm');
    42	const quantumBox = el('quantum');
    43	const inputBody = el('input-body');
    44	const errorCard = el('errors');
    45	const errorList = el('error-list');
    46	const ganttArea = el('gantt-area');
    47	const metricsArea = el('metrics-area');
    48	
    49	let rowCount = 0;
    50	
    51	// ---------------------------------------------------------------------------
    52	// Input table
    53	// ---------------------------------------------------------------------------
    54	
    55	function cell(value, name, extraClass) {
    56	  const td = document.createElement('td');
    57	  if (extraClass) td.className = extraClass;
    58	  const input = document.createElement('input');
    59	  input.type = 'text';
    60	  input.value = value;
    61	  input.dataset.field = name;
    62	  td.append(input);
    63	  return td;
    64	}
    65	
    66	function addRow(process = {}) {
    67	  rowCount += 1;
    68	  const tr = document.createElement('tr');
    69	  tr.append(
    70	    cell(process.pid ?? 'P' + rowCount, 'pid'),
    71	    cell(process.arrival ?? 0, 'arrival'),
    72	    cell(process.burst ?? 1, 'burst'),
    73	    cell(process.priority ?? 1, 'priority', 'priority-col'),
    74	    cell(process.queue ?? 1, 'queue', 'queue-col'),
    75	  );
    76	
    77	  const action = document.createElement('td');
    78	  const remove = document.createElement('button');
    79	  remove.type = 'button';
    80	  remove.className = 'del';
    81	  remove.textContent = '✕';
    82	  remove.title = 'Remove this process';
    83	  remove.addEventListener('click', () => tr.remove());
    84	  action.append(remove);
    85	  tr.append(action);
    86	
    87	  inputBody.append(tr);
    88	  applyColumnState();
    89	}
    90	
    91	/** Read the table into plain rows. The core does the checking, not the UI. */
    92	function readRows() {
    93	  return [...inputBody.rows].map((tr) => {
    94	    const row = {};
    95	    for (const input of tr.querySelectorAll('input')) {
    96	      row[input.dataset.field] = input.value;
    97	    }
    98	    return row;
    99	  });
   100	}
   101	
   102	function setRows(processes) {
   103	  inputBody.replaceChildren();
   104	  rowCount = 0;
   105	  processes.forEach((p) => addRow(p));
   106	}
   107	
   108	/** Grey out the columns the selected algorithm does not use. */
   109	function applyColumnState() {
   110	  const algorithm = algorithmBox.value;
   111	  const usesPriority = algorithm === 'priority-np' || algorithm === 'priority-p';
   112	  const usesQueue = algorithm === 'mlq';
   113	
   114	  quantumBox.disabled = !usesQueue;
   115	  for (const node of document.querySelectorAll('.priority-col')) {
   116	    node.classList.toggle('col-off', !usesPriority);
   117	  }
   118	  for (const node of document.querySelectorAll('.queue-col')) {
   119	    node.classList.toggle('col-off', !usesQueue);
   120	  }
   121	}
   122	
   123	// ---------------------------------------------------------------------------
   124	// Drawing the result
   125	// ---------------------------------------------------------------------------
   126	
   127	// Each time unit gets at least this many pixels, so a block of one time unit
   128	// still shows its label. A long timeline becomes wider than its card, and the
   129	// card then scrolls sideways.
   130	const UNIT_MIN_PX = 30;
   131	// A very long timeline stops growing at this width. Its blocks shrink instead.
   132	const CHART_MAX_PX = 12000;
   133	
   134	function colorOf(pid, results) {
   135	  const index = Math.max(0, results.findIndex((r) => r.pid === pid));
   136	  if (index < COLORS.length) return COLORS[index];
   137	  // The table holds more processes than the list holds colours. Make a colour
   138	  // from the row number. A step of 47 degrees keeps neighbours different.
   139	  return 'hsl(' + ((index * 47) % 360) + ', 45%, 42%)';
   140	}
   141	
   142	/** Write a duration in words: "1 time unit" or "3 time units". */
   143	function units(count) {
   144	  return count + (count === 1 ? ' time unit' : ' time units');
   145	}
   146	
   147	/** Keep the count and the noun in agreement: "1 preemption", "2 preemptions". */
   148	function plural(count, noun) {
   149	  return count + ' ' + noun + (count === 1 ? '' : 's');
   150	}
   151	
   152	/** Describe one scheduler event in a sentence, for the list and the tooltips. */
   153	function describeEvent(event) {
   154	  if (event.type === 'preempt') {
   155	    return 't = ' + event.time + ': ' + event.to + ' preempts ' + event.from + '. ' +
   156	      event.from + ' has ' + units(event.remaining) + ' left.';
   157	  }
   158	  return 't = ' + event.time + ': the time quantum of ' + event.from + ' ends. ' +
   159	    event.from + ' goes to the back of queue 1 with ' + units(event.remaining) + ' left.';
   160	}
   161	
   162	/**
   163	 * Make one table row from plain values. textContent keeps each value as text,
   164	 * so a PID that holds HTML characters cannot change the page.
   165	 */
   166	function tableRow(values, tag) {
   167	  const tr = document.createElement('tr');
   168	  for (const value of values) {
   169	    const node = document.createElement(tag);
   170	    node.textContent = String(value);
   171	    tr.append(node);
   172	  }
   173	  return tr;
   174	}
   175	
   176	function showErrors(messages) {
   177	  errorList.replaceChildren();
   178	  for (const message of messages) {
   179	    const li = document.createElement('li');
   180	    li.textContent = message;
   181	    errorList.append(li);
   182	  }
   183	  errorCard.hidden = messages.length === 0;
   184	}
   185	
   186	function drawGantt(sim) {
   187	  const total = sim.averages.totalTime;
   188	  const percent = (time) => (time / total) * 100;
   189	  ganttArea.replaceChildren();
   190	
   191	  // The markers, the blocks, and the axis share one box, so they stay aligned.
   192	  // The box is never narrower than UNIT_MIN_PX for each time unit.
   193	  const scroller = document.createElement('div');
   194	  scroller.className = 'gantt-scroll';
   195	  const inner = document.createElement('div');
   196	  inner.className = 'gantt-inner';
   197	  inner.style.minWidth = Math.min(total * UNIT_MIN_PX, CHART_MAX_PX) + 'px';
   198	  scroller.append(inner);
   199	  ganttArea.append(scroller);
   200	
   201	  // Row of markers above the chart: one for each preemption (red) and one
   202	  // for each end of a time quantum (amber). The event list below the chart
   203	  // gives the details, so two markers that are near do not hide their text.
   204	  const marks = document.createElement('div');
   205	  marks.className = 'marks';
   206	  for (const event of sim.events) {
   207	    const mark = document.createElement('div');
   208	    mark.className = 'mark' + (event.type === 'quantum' ? ' quantum' : '');
   209	    mark.style.left = percent(event.time) + '%';
   210	    mark.textContent = '▼';
   211	    mark.title = describeEvent(event);
   212	    marks.append(mark);
   213	  }
   214	  inner.append(marks);
   215	
   216	  // The blocks. Each block grows with the number of time units it covers.
   217	  const chart = document.createElement('div');
   218	  chart.className = 'gantt';
   219	  for (const block of sim.blocks) {
   220	    const node = document.createElement('div');
   221	    node.className = 'blk' + (block.label === IDLE ? ' idle' : '') + (block.preempted ? ' cut' : '');
   222	    node.style.flex = String(block.end - block.start);
   223	    if (block.label !== IDLE) node.style.background = colorOf(block.label, sim.results);
   224	    node.textContent = block.label;
   225	    node.title = block.label + ': ' + block.start + ' to ' + block.end;
   226	    chart.append(node);
   227	  }
   228	  inner.append(chart);
   229	
   230	  // The time axis. Every block boundary gets a label. A label is left out
   231	  // only when it would lie on top of the label before it. That occurs only
   232	  // on a timeline that reached CHART_MAX_PX.
   233	  const axis = document.createElement('div');
   234	  axis.className = 'axis';
   235	  const pixelsPerUnit = chart.getBoundingClientRect().width / total;
   236	  const times = [0, ...sim.blocks.map((b) => b.end)];
   237	  let lastLabelEnd = -Infinity; // the right edge of the last label, in pixels
   238	  for (const time of times) {
   239	    const center = time * pixelsPerUnit;
   240	    const halfWidth = (String(time).length * 7 + 6) / 2; // about 7 px a digit
   241	    if (center - halfWidth < lastLabelEnd) continue;
   242	    lastLabelEnd = center + halfWidth;
   243	
   244	    const tick = document.createElement('span');
   245	    tick.style.left = percent(time) + '%';
   246	    tick.textContent = String(time);
   247	    axis.append(tick);
   248	  }
   249	  inner.append(axis);
   250	
   251	  // The legend, with one entry for each process.
   252	  const legend = document.createElement('div');
   253	  legend.className = 'legend';
   254	  for (const r of sim.results) {
   255	    const item = document.createElement('span');
   256	    const swatch = document.createElement('i');
   257	    swatch.className = 'swatch';
   258	    swatch.style.background = colorOf(r.pid, sim.results);
   259	    item.append(swatch, r.pid);
   260	    legend.append(item);
   261	  }
   262	  const idleItem = document.createElement('span');
   263	  idleItem.innerHTML = '<i class="swatch idle"></i>CPU idle';
   264	  legend.append(idleItem);
   265	  const cutItem = document.createElement('span');
   266	  cutItem.className = 'key-preempt';
   267	  cutItem.textContent = '▼ preemption point';
   268	  legend.append(cutItem);
   269	  if (sim.algorithm === 'mlq') {
   270	    const quantumItem = document.createElement('span');
   271	    quantumItem.className = 'key-quantum';
   272	    quantumItem.textContent = '▼ time quantum ends';
   273	    legend.append(quantumItem);
   274	  }
   275	  ganttArea.append(legend);
   276	
   277	  // The event list: every preemption and every end of a time quantum, in
   278	  // time order. It shows why each process switch in the chart occurs.
   279	  const logTitle = document.createElement('h3');
   280	  logTitle.className = 'log-title';
   281	  logTitle.textContent = 'Scheduler events';
   282	  ganttArea.append(logTitle);
   283	
   284	  if (sim.events.length === 0) {
   285	    const none = document.createElement('p');
   286	    none.className = 'placeholder';
   287	    none.textContent = 'No preemption occurs in this run.';
   288	    ganttArea.append(none);
   289	    return;
   290	  }
   291	  const log = document.createElement('ul');
   292	  log.className = 'event-log';
   293	  for (const event of sim.events) {
   294	    const li = document.createElement('li');
   295	    li.className = event.type;
   296	    li.textContent = describeEvent(event);
   297	    log.append(li);
   298	  }
   299	  ganttArea.append(log);
   300	}
   301	
   302	function drawMetrics(sim) {
   303	  const a = sim.averages;
   304	  const usesQueue = sim.algorithm === 'mlq';
   305	  metricsArea.replaceChildren();
   306	
   307	  const info = document.createElement('p');
   308	  info.className = 'run-info';
   309	  info.textContent = 'Algorithm: ' + sim.algorithmName +
   310	    (usesQueue ? '  |  Time quantum: ' + sim.quantum : '') +
   311	    '  |  ' + sim.results.length +
   312	    (sim.results.length === 1 ? ' process' : ' processes') + '  |  ' +
   313	    plural(sim.events.filter((e) => e.type === 'preempt').length, 'preemption');
   314	  metricsArea.append(info);
   315	
   316	  const tiles = document.createElement('div');
   317	  tiles.className = 'tiles';
   318	  const values = [
   319	    ['Average Turnaround Time', a.avgTurnaround.toFixed(2)],
   320	    ['Average Waiting Time', a.avgWaiting.toFixed(2)],
   321	    ['CPU Utilization', a.cpuUtilization.toFixed(2) + '%'],
   322	  ];
   323	  for (const [title, value] of values) {
   324	    const tile = document.createElement('div');
   325	    tile.className = 'tile';
   326	    tile.innerHTML = '<div>' + title + '</div><strong>' + value + '</strong>';
   327	    tiles.append(tile);
   328	  }
   329	  metricsArea.append(tiles);
   330	
   331	  const table = document.createElement('table');
   332	  const head = document.createElement('thead');
   333	  head.append(tableRow([
   334	    'PID', 'Arrival', 'Burst', usesQueue ? 'Queue' : 'Priority',
   335	    'Completion', 'Turnaround (TAT)', 'Waiting (WT)',
   336	  ], 'th'));
   337	  table.append(head);
   338	
   339	  const body = document.createElement('tbody');
   340	  for (const r of sim.results) {
   341	    body.append(tableRow([
   342	      r.pid, r.arrival, r.burst, usesQueue ? r.queue : r.priority,
   343	      r.completion, r.turnaround, r.waiting,
   344	    ], 'td'));
   345	  }
   346	  table.append(body);
   347	
   348	  const foot = document.createElement('tfoot');
   349	  foot.innerHTML = '<tr><td colspan="4">Average</td><td></td><td>' +
   350	    a.avgTurnaround.toFixed(2) + '</td><td>' + a.avgWaiting.toFixed(2) + '</td></tr>';
   351	  table.append(foot);
   352	  metricsArea.append(table);
   353	
   354	  const formula = document.createElement('p');
   355	  formula.className = 'formula';
   356	  formula.textContent = 'TAT = Completion − Arrival  ·  WT = TAT − Burst  ·  ' +
   357	    'CPU Utilization = busy time ÷ total time (' + a.busyTime + ' ÷ ' + a.totalTime + ')';
   358	  metricsArea.append(formula);
   359	}
   360	
   361	function clearOutput(message) {
   362	  ganttArea.innerHTML = '<p class="placeholder">' + message + '</p>';
   363	  metricsArea.innerHTML = '<p class="placeholder">The results table appears here after a run.</p>';
   364	}
   365	
   366	// ---------------------------------------------------------------------------
   367	// Events
   368	// ---------------------------------------------------------------------------
   369	
   370	function runAndDraw() {
   371	  const output = runSimulation(readRows(), {
   372	    algorithm: algorithmBox.value,
   373	    quantum: quantumBox.value,
   374	  });
   375	
   376	  if (!output.ok) {
   377	    showErrors(output.errors);
   378	    clearOutput('Correct the input errors, then run the simulation again.');
   379	    return;
   380	  }
   381	  showErrors([]);
   382	  drawGantt(output.simulation);
   383	  drawMetrics(output.simulation);
   384	}
   385	
   386	el('run').addEventListener('click', runAndDraw);
   387	
   388	el('reset').addEventListener('click', () => {
   389	  setRows([{}]);
   390	  showErrors([]);
   391	  clearOutput('Push Run Simulation to draw the timeline.');
   392	});
   393	
   394	el('add-row').addEventListener('click', () => addRow());
   395	el('load-sample').addEventListener('click', () => {
   396	  setRows(SAMPLES[algorithmBox.value]);
   397	  showErrors([]);
   398	});
   399	
   400	algorithmBox.addEventListener('change', applyColumnState);
   401	
   402	el('upload').addEventListener('change', (event) => {
   403	  const file = event.target.files[0];
   404	  if (!file) return;
   405	  const reader = new FileReader();
   406	  reader.onload = () => {
   407	    const processes = parseProcessFile(String(reader.result));
   408	    if (processes.length === 0) {
   409	      showErrors(['The file holds no process data.']);
   410	      return;
   411	    }
   412	    setRows(processes);
   413	    showErrors([]);
   414	  };
   415	  reader.onerror = () => showErrors(['The file could not be read.']);
   416	  reader.readAsText(file);
   417	  event.target.value = ''; // let the user upload the same file again
   418	});
   419	
   420	// The page can open on a chosen algorithm, for example
   421	// index.html?algorithm=mlq&quantum=2. Without the parameters it opens on the
   422	// preemptive priority sample.
   423	const params = new URLSearchParams(window.location.search);
   424	if (SAMPLES[params.get('algorithm')]) algorithmBox.value = params.get('algorithm');
   425	if (params.get('quantum')) quantumBox.value = params.get('quantum');
   426	
   427	// Start with the sample data and its result, so the page is never empty.
   428	setRows(SAMPLES[algorithmBox.value]);
   429	runAndDraw();

````


======== FILE: src/ui/parse-file.js ========

````
     1	// parse-file.js - read uploaded process data.
     2	//
     3	// Format: one process per line, "pid,arrival,burst,priority,queue".
     4	// A semicolon or a tab also separates the fields. The parser skips empty
     5	// lines, comment lines that start with #, and one header line.
     6	//
     7	// This file has no DOM access, so the tests can call it directly. It does no
     8	// checking of the values. The core does that work.
     9	
    10	export function parseProcessFile(text) {
    11	  const processes = [];
    12	  for (const rawLine of String(text).split(/\r?\n/)) {
    13	    const line = rawLine.trim();
    14	    if (line === '' || line.startsWith('#')) continue;
    15	
    16	    const parts = line.split(/[,;\t]+/).map((part) => part.trim());
    17	    if (/^p(id)?$/i.test(parts[0]) || /^process/i.test(parts[0])) continue;
    18	
    19	    processes.push({
    20	      pid: parts[0] ?? '',
    21	      arrival: parts[1] ?? '',
    22	      burst: parts[2] ?? '',
    23	      priority: parts[3] ?? '1',
    24	      queue: parts[4] ?? '1',
    25	    });
    26	  }
    27	  return processes;
    28	}

````


======== FILE: samples/instructor-dataset.csv ========

````
     1	# CPU Scheduling Simulator - the instructor's dataset for the defense
     2	# Arrival, burst, and priority are the instructor's values. Do not change them.
     3	# The dataset has no queue column. The queue values below are our choice:
     4	# a burst of 4 or less is interactive (queue 1), a longer burst is batch (queue 2).
     5	# For the Multilevel Queue, use a time quantum of 2.
     6	# Columns: pid,arrival,burst,priority,queue
     7	pid,arrival,burst,priority,queue
     8	P1,0,3,3,1
     9	P2,5,6,2,2
    10	P3,6,2,4,1
    11	P4,7,4,1,1
    12	P5,10,3,5,1

````
