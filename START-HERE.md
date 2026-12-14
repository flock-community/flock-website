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

## Tips

- Say which page you mean, or paste its link.
- To add images, drag the file into the Terminal window or give its location. For videos, use
  YouTube.
- Not sure what's going on? Ask *"where are we?"* or *"what did you change?"*.
- If Claude says something "needs a developer", it's hit a safety rule on purpose. Ask a
  developer at Flock.
