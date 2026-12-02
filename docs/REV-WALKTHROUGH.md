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
