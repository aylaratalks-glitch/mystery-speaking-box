# 🎁 Mystery Speaking Box

A fun speaking game for English class. Players pick a colourful mystery box,
it opens to reveal a speaking task, and they talk about it!

Built with **React** + **TypeScript** + **Vite**. Made to be hosted free on **Vercel**.

---

## ✏️ How to change the speaking prompts (the only thing you need to edit)

Open the file **`src/prompts.ts`** and change the text inside the quotation marks.
That's it — the boxes update automatically. No other file needs touching.

---

## ▶️ How to run the game on your computer

You only do step 1 **once**, ever.

1. **Install Node.js** — go to <https://nodejs.org>, download the big green
   **"LTS"** button, and install it like any other Mac app (double-click, click
   Continue/Agree). This is the engine that runs the game.

2. **Open the Terminal app** and go to this folder. The easiest way:
   type `cd ` (with a space), then drag this project folder onto the Terminal
   window and press **Enter**.

3. **Install the game's parts** (only needed the first time, and after changes):
   ```
   npm install
   ```

4. **Start the game:**
   ```
   npm run dev
   ```
   It will print a link like `http://localhost:5173`. Hold **Cmd** and click it,
   or copy it into your browser. 🎉

   To stop the game, click the Terminal and press **Ctrl + C**.

---

## 🌍 How to put it online (Vercel) — share a link with your class

See the step-by-step guide your assistant gives you, or in short:

1. Make a free account at <https://github.com> and at <https://vercel.com>.
2. Put this project on GitHub.
3. In Vercel, click **"Add New Project"**, pick this GitHub project, and click
   **Deploy**. Vercel gives you a public web link. Done!
