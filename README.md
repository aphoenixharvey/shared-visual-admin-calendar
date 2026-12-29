<p align="center">
  <img src="assets/social-preview.png" width="100%" alt="12 Days of Christmas for Marketers Who Build, day 3: Visual Shared Administrative Calendar. A cream ornament with the number 3 hangs from a coral paper-ring garland, with snowflakes on soft navy and the Phoenix Harvey wordmark.">
</p>

# Visual Shared Administrative Calendar

<sub>12 Days of Christmas for Marketers Who Build · Day 3 · December 28, 2026</sub>

## What it does

The Visual Shared Administrative Calendar helps you more easily plan meetings and projects with a clear view into high level work for stakeholders across functional areas.

It is not designed to get down to the nitty gritty task level of meeting details or serve as a project management tool.

## Who it's for

Anyone who's ever felt that coordinating collaborative work around everyone's schedules and meetings could be a job in and of itself.

People who work in highly cross-functional organizations. The provided sample calendar includes Finance, Leadership, Marketing, People, Product, and Sales.

## Demo

It works just by providing details of your stakeholders' key meeting dates (e.g. Company-wide Town Halls) and major, recurring work patterns (Marketing Campaign Planning, Waterline Meetings, Annual Performance Review period).

<img src="assets/calendar-demo.gif" width="100%" alt="The calendar in use. Cards for one month gain more detail and switch to a calendar. The calendar narrows to Marketing and Sales, becomes a timeline for the quarter and then the year, and ends with a preview of what Marketing sees.">

**Cards.** The view people see first. One, two or three dots add more detail.

<img src="assets/card-view.png" width="100%" alt="Cards for October 2027 for an invented company. Each card shows dates, a title, the functions involved, the type of work and an owner. The Gift wrap program card is marked On hold.">

**Calendar.** The same dates by week, month or quarter.

<img src="assets/month-view.png" width="100%" alt="Calendar for October 2027 for an invented company. Sales business planning and benefits enrollment stretch across several weeks, with single-day meetings below them.">

**Timeline.** A row for each function.

<img src="assets/year-view.png" width="100%" alt="Timeline of 2027 for an invented company. Each function has a row across 12 months, with striped bars for heads-down work, solid bars for events, outlined bars for projects and dots for key meetings.">

**Who sees what.** Preview anyone's view before you share it.

<img src="assets/who-sees-what.png" width="100%" alt="A preview of March 2027 with a banner that says: You're seeing what Marketing sees, 15 of 29 entries. A button goes back to the admin view.">

**Date check.** See what each function has going on before you invite people.

<img src="assets/date-check.png" width="100%" alt="Date check for October 12 to 14, 2027. Leadership, People and Sales are heads down, Marketing and Product have a key meeting, and Finance has nothing on the calendar.">

Everything in the demo is invented. The pictures use Phoenix Harvey's colors. Your calendar opens in pink, ready for your own brand.

### What the bars mean

The bars at the top show how busy the year is at a glance.

- Each month has four bars: days 1 to 7, 8 to 14, 15 to 21, and 22 to the end of the month.
- A taller bar means more entries touch those days, compared with the busiest week of the year.
- Bars count entries, not hours. A short meeting counts the same as a week of planning.
- Highlighted bars are the dates on screen. Select a month to open it.
- If you filter by function, the bars count only those functions.

## Setup

There are two ways to use it. You don't need to write any code for either one.

| | Online for your company | On your own computer |
|---|---|---|
| **Best for** | A calendar everyone can open at one link | Trying it out, or keeping it to yourself |
| **How others see it** | They sign in and see only the projects or meetings they're allowed to | You send them a saved copy |

### What you'll need

**To put it online**

- A Google Workspace account at your company. A personal Gmail account can't limit the calendar to your company.
- Permission to publish a Google Apps Script web app. Most accounts have it. If yours doesn't, ask your IT team.
- A computer with a web browser

**To use it on your own computer**

- A web browser

**Helpful to have ready, but optional**

- Your logo (PNG, JPG, SVG or WebP) and brand colors. You can also pick from ready-made colors
- Your key dates, or a spreadsheet of them
- An employee roster with names, email addresses and functions, if you're putting it online

You don't need a Google Sheet but it can be an efficient way to upload multiple meetings and projects at one go. If you'd rather keep your dates in one, see [Use a Google Sheet](#use-a-google-sheet-optional). The app provides a template for you that works well with the setup process.

### Put it online

Never built a script before? That's fine. You'll copy two files, paste them into Google and select a few buttons. You only do this once.

The two files go in as two different types:

| File on this page | What it does | Type in Google | Name in Google |
|---|---|---|---|
| `apps-script/Code.gs` | Runs the calendar behind the scenes | **Script** | `Code`, with a capital C. It's already there |
| `index.html` | The calendar people see | **HTML** | `index`, all lowercase. You add it |

Google adds the endings `.gs` and `.html` for you, so don't type them.

**Step 1. Make a project**

1. Sign in to your work Google account and go to [script.google.com](https://script.google.com).
2. Select **New project**. An editor opens, with a list of files on the left. It has one file, `Code.gs`.
3. Select **Untitled project** at the top and give it a name, such as `Shared calendar`.

**Step 2. Add the script**

1. On this GitHub page, open the `apps-script` folder, then `Code.gs`. Select the **Copy raw file** icon above the code.
2. Go back to your project and select `Code.gs`. Click inside the code and select everything: **Command+A** on a Mac, **Ctrl+A** on Windows.
3. Paste. The first line should now be `/**`.

**Step 3. Add the calendar page**

1. In your project, select **+** next to **Files**, then **HTML**. Don't choose **Script** this time.
2. Type `index`, all lowercase, and press **Enter**. It shows in the list as `index.html`.
3. On this GitHub page, open `index.html` and select the **Copy raw file** icon. It's a long file, and that's normal.
4. Go back to your project and select `index.html`. Select everything in it and paste. The first line should now be `<!DOCTYPE html>`.
5. Select the **Save** icon.

Your file list should show exactly two files: `Code.gs` and `index.html`.

**Step 4. Launch it**

1. Select **Deploy**, then **New deployment**.
2. Next to **Select type**, select the gear, then **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone within** your company. Don't choose a wider option.
5. Select **Deploy**. When Google asks for access, choose your work account and allow it.
6. Copy the **Web app** link and open it.

You'll land on the calendar, filled with sample cards. You're the first admin, and only admins can open it until you start your setup.

**Step 5. Set it up**

Select **Start setup** in the welcome window and [make it yours](#make-it-yours). The sample cards are deleted when you start. When you're ready, select **Share** to find the link for your company.

### If something goes wrong

| What you see | What to do |
|---|---|
| "The calendar page is missing" | Check that the second file is an **HTML** file named `index`. If it shows as `index.gs`, delete it and add it again as **HTML** |
| "The index file isn't right" | Copy all of `index.html` again and paste it over everything in that file |
| An error when you save | The calendar page may be pasted into `Code.gs`. Check that `Code.gs` starts with `/**` |
| You fixed something, but the link looks the same | Save, then publish a new version, as shown below |
| "You don't have access to this calendar" | Open the link with the account that set it up, or ask an admin to add you |

**To publish a new version** after changing either file, select **Deploy**, then **Manage deployments**, then the pencil icon. Under **Version**, choose **New version**, then select **Deploy**. The link stays the same. You never need this for changing dates.

### Choose people

This is for the online version. Select **Set up**, then **Who sees what**.

- **Who can open it:** choose everyone at your company, or only people you give access to.
- **Add your roster:** upload a CSV file with Name, Email and Function columns. Anyone whose function matches one on your calendar gets that function's view.
- **Give someone a view:** select **People** next to a view, then search by name or email address.
- **Add admins:** select **Choose admins**. Admins see and change everything.

People see changes when they open or reload the calendar. Partners outside your company can't open the link, so send them a [saved copy](#share-it).

Don't share the Apps Script project itself. Anyone who can open it can reach every date.

### Use a Google Sheet (optional)

Choose this if you want to edit dates in a Sheet, or connect a roster you already keep in one.

Follow the same steps, but start from a Sheet. In Step 1, create a new Google Sheet, then select **Extensions**, then **Apps Script**, instead of going to script.google.com. The calendar saves to that Sheet after your first change.

- Share the Sheet only with admins. It holds every date, including private ones.
- You can type dates into the **Dates** tab. Keep the columns in the same order.
- To connect a roster, add a tab named `Roster`. In its first cell, enter this with your roster's link and tab name, then select **Allow access**:

```text
=IMPORTRANGE("paste your roster's link here", "Sheet1!A:C")
```

### Use it on your own computer

1. On this page, select the green **Code** button, then **Download ZIP**. Unpack the ZIP file.
2. Double-click `index.html`. The calendar opens in your browser, filled with sample cards.
3. Select **Start setup** in the welcome window and [make it yours](#make-it-yours). The sample cards are deleted when you start.

## Make it yours

The welcome window takes you to setup. You can also open it any time with **Set up**. There are three steps:

- **Your brand:** add your calendar's name and logo, then choose colors. Pick one of eight ready-made color sets, or choose **My own brand colors** to enter yours. Text colors adjust so everything stays easy to read.
- **Your dates:** choose the default view and the month your year starts, then add your dates.
- **Who sees what:** add the roles, people and partners you'll share with.

### Add your dates

- **One at a time:** select **Add a date**, or use **Add** at the top of the page.
- **From a spreadsheet:** select **Get a blank template**, fill it in, save it as a CSV file, then select **Choose file**. If a row has a problem, you'll see which one and why.
- **From messy notes:** use [this prompt](prompt/dates-to-calendar-prompt.md) with an AI chatbot to make the file.

Only Title, Teams and Start are required.

| Column | What to put in it |
|---|---|
| Title | A short name, such as `Board meeting prep` |
| Teams | The functions involved, such as `Sales; Marketing`, or `Everyone` |
| Kind | `Key meeting`, `Heads-down work`, `Event` or `Project or initiative` |
| Owner | A role or team, such as `Events manager` |
| Status | For projects: `Not started`, `In progress`, `Complete` or `On hold` |
| Start, End | `2027-03-16` or `3/16/2027` (month first). Leave End blank for one day |
| Repeats | `weekly`, `every 2 weeks`, `monthly`, `quarterly` or `yearly` |
| Repeat until | The last date it can repeat |
| Where | `In person`, `Virtual` or `Hybrid` |
| Notes | Anything short that helps people plan |
| Privacy | One of the four levels below. Blank means `Functions involved` |
| Also share with | Anyone else who should see it, by their name in **Who sees what** |

### Choose who sees what

You're the admin, so you see everything. Each entry has a privacy level:

| Level | Who else sees it |
|---|---|
| Whole company | Everyone |
| Functions involved | The functions on the entry |
| Restricted | Only viewers you clear for restricted entries |
| Admins only | Nobody |

The whole company and each function get their own view automatically.

### Share it

- **Online:** everyone uses the same link and sees only their own view.
- **On your computer, or for outside partners:** select **Share**, choose who it's for, then **Save their copy**. You get one web page to send them. Dates they can't see are left out of the file. When dates change, send a new copy.

**A saved copy has no password.** Anyone who gets the file can open it.

### Back it up

Online, your dates are saved with your Apps Script project, or in your Google Sheet if you use one. On your computer, they stay in your browser, and clearing your browser data erases them.

To keep a backup either way, select **Share**, then **Save spreadsheet**. The spreadsheet and the admin copy include private entries, so keep them with admins.

## How to adapt it

Change the calendar to reflect the functional areas whose departmental obligations you need visibility into for planning purposes.

- **Your functions:** use your own names in the Teams column. Each one gets its own row, color and view.
- **Your brand:** if you'd like help choosing colors, use [this prompt](prompt/brand-setup-prompt.md) with an AI assistant.
- **Your own features:** the calendar is in `index.html`, and the online version adds `apps-script/Code.gs`. Both have notes that explain each part. After you change the online version, [publish a new version](#if-something-goes-wrong).

Ideas for building on it (not included):

- Adding a Google Calendar integration
- Form submission workflows that would allow non-admins to recommend additions to the calendar

## License

Copyright (c) 2026 Phoenix Harvey. This is not open source. It's shared under the [PolyForm Internal Use License](LICENSE).

- **You can** use it and change it for work inside your own company, and send the copies you save with **Share** to the people and partners they're for.
- **You can't** sell it, republish it or pass the tool along to others. Send them the link to this page instead.

The license covers the code, prompts, instructions and pictures. The Figtree font has its own [open license](LICENSE-figtree.txt). The Phoenix Harvey name, wordmark and typewriter key aren't included.

---

<sub>Part of the [12 Days of Christmas](https://github.com/aphoenixharvey) series by Phoenix Harvey.</sub>
