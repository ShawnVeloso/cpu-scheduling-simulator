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
