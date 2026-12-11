# On the Line

An interactive demo of a voice AI operator for a small food delivery service.

## Run it

Open the project folder in VS Code, choose **Terminal → New Terminal** and run this command from the project root:

```powershell
py -m http.server 4173
```

If the `py` command is not found, use `python -m http.server 4173`. Then open [http://localhost:4173](http://localhost:4173). Stop the server with **Ctrl+C** in the terminal.

No build step or extra installs are needed. For voice input, let the browser use the microphone.

## Demo

- Look at the call summary, the log, the standard answers, and the line settings.
- Try the scripted voice or text chat, confirm an order, and send it to the manager in the demo.

All data is made up. The answers are fixed; no real AI and no real phone number are connected. Voice output and speech recognition depend on the browser; the browser may process speech through its own services. Do not enter personal data.

Brand icon: the "A" mark from the brand image, with a transparent background — `favicon.ico`, `favicon.png`, `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png`. It shows in the browser tab.

## Documents

Idea and guesses: docs/IDEA.md. Decisions and pilot budget: docs/PLAN.md. Publishing the demo: docs/owner-todo.
