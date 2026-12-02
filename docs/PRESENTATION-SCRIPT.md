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

The instructor gave no queue and no time quantum. Our proposal is in `docs/DECISIONS.md` D5:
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
