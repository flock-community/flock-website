# Editing the Flock website with Claude

You change the website by asking Claude Code in plain words. Claude does the technical work and
keeps every change safe until you decide to publish it.

## Opening Claude

1. Open the **Terminal** app.
2. Type `cd ~/flock-website` and press Enter. (Ask a developer to adjust this
   path if the folder is elsewhere.)
3. Type `claude` and press Enter.

The first time, Claude may ask you to log in to GitHub. It will tell you exactly what to type.

## How a change goes

There are four words Claude uses. You'll see them all the time:

| Word | What it means |
| --- | --- |
| **Change** | One piece of work, such as "new blog post" or "new photo on the team page". Each change is kept separate until it's published. |
| **Preview** | See what the change looks like. The **local preview** is a link that only works on your computer (`http://localhost:4321/...`) and updates as Claude edits. The **online preview** is a link anyone can open. |
| **Save** | Store the change safely on GitHub and make the online preview. Saving doesn't publish anything. |
| **Publish** | Add the change to the main version of the site. Claude only does this when you ask, and only after the automatic checks pass. |

A typical session:

1. *"I want to add a blog post about the Hack Days. Here's the text: …"*
2. Claude says what it will do, makes the edit, and gives you a local preview link.
3. You look and ask for adjustments: *"make the title shorter"*, *"use this photo instead"*.
4. *"Looks good, save it."* Claude gives you an online preview link to share.
5. *"Publish it."* Claude runs the checks, shows a summary and asks for a final yes.

You can stop halfway. Next time you open Claude, it'll tell you which change you were working on.

## Pointing at things on the page

On the local preview you can leave notes on the page itself instead of describing where
something is. It only works on the local preview (`http://localhost:4321/...`), not online.

1. Open the local preview link Claude gave you. A small bar of icons sits at the bottom of the
   page.
2. Hold the **Option (⌥)** key. Whatever is under your mouse gets a purple outline.
3. Still holding Option, click the thing you want changed. A small box opens.
4. Type what you want (*"make this button yellow"*, *"this text is out of date"*) and press
   **Enter**. A purple dot marks the spot. Click the dot to change or delete the note.
5. Repeat on as many things and pages as you like. The notes stay put if you reload.
6. When you're done, click the **tag icon** in the bar at the bottom, then
   **Copy … annotations**.
7. Go back to Claude, paste (**⌘V**) and press Enter.

Copying clears the notes from the page, so paste them right away.

Tip: if holding Option is awkward, click the tag icon first. Then every click leaves a note until
you press **Esc**.

## Tips

- Say which page you mean, or paste its link.
- To add images, drag the file into the Terminal window or give its location. For videos, use
  YouTube.
- Not sure what's going on? Ask *"where are we?"* or *"what did you change?"*.
- If Claude says something "needs a developer", it's hit a safety rule on purpose. Ask a
  developer at Flock.
