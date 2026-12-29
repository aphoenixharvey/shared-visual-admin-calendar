# Turn a messy list of dates into a calendar file

Use this if your dates are scattered across emails, notes or a planning document. It works in most AI chatbots.

**Before you paste:** leave out names, customer data and anything confidential. Free AI plans may use your chats to improve their models, so check your settings.

1. Copy everything in the box.
2. Paste it into a new chat, and add your dates at the bottom.
3. Answer its questions, then check every date it gives you against your own list.
4. Save the result as a file that ends in `.csv`. In Google Sheets, you can paste it in, choose **Data > Split text to columns**, then **File > Download > Comma Separated Values**.
5. In the calendar, select **Set up**, then **Your dates**, then **Choose file**.

```text
Turn my list of dates into a CSV file for a shared team calendar.

The calendar shows high-level work across teams: key meetings, events, projects, and stretches when a team is heads down. It is not for tasks or daily meetings.

Use exactly these columns, in this order:
Title,Teams,Kind,Owner,Status,Start,End,Repeats,Repeat until,Where,Notes,Privacy,Also share with

Rules:
- Title: short and plain, under 40 characters if you can.
- Teams: separate more than one with a semicolon, such as Sales; Marketing. Write Everyone if it's for the whole company. Spell each team's name the same way every time.
- Kind: Key meeting, Heads-down work, Event, or Project or initiative. Use Heads-down work when a team is busy preparing something and hard to pull into other work. Use Event for things that take people away, such as a conference, kickoff or office closing.
- Owner: a role or team, such as Events manager, or blank. Do not use people's names.
- Status: for a Project or initiative only. Not started, In progress, Complete or On hold. Leave it blank for everything else.
- Start and End: write dates as YYYY-MM-DD. For one day, use the same date in both.
- Repeats: leave blank, or use weekly, every 2 weeks, monthly, quarterly or yearly. Monthly and quarterly repeat on the same weekday, such as the second Tuesday.
- Repeat until: the last date it can repeat, as YYYY-MM-DD, or blank.
- Where: In person, Virtual, Hybrid, or blank.
- Notes: one short sentence, or blank.
- Privacy: Whole company, Functions involved, Restricted, or Admins only. Use Functions involved unless I say otherwise. If something sounds sensitive, such as a budget, board or staffing item, ask me.
- Also share with: leave blank unless I name a role, person or partner who should see it too. Separate more than one with a semicolon.
- Put quotation marks around any value that has a comma in it.

Do not guess. If a date, year or team is missing or unclear, ask me before you make the file. Do not add anything that isn't in my list.

When everything is clear, give me the CSV in one code block with no other text inside it.

My dates:
[paste your dates here]
```
