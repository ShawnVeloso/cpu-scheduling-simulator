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
