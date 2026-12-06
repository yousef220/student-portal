# Student Portal

A small student portal: sign in, see your courses and grades, and work out your GPA.

**Live site:** https://yousef220.github.io/student-portal/

## What it does

| Page | What is on it |
| --- | --- |
| `index.html` | The sign-in form (student number, email, password, level), the checks it makes, and the grade scale the GPA uses |
| `dashboard.html` | Your courses in a table, three summary cards, and the GPA calculator |

The sign-in checks four things in the browser: the student number is 9 digits, the
email has the shape of an email, the password is at least 8 characters, and a level
is chosen. When all four pass, the dashboard opens with the name and level you gave.
Sign out clears them again.

The GPA calculator takes a grade and a credit hours value for each course and returns
the weighted GPA out of 4.00:

```
GPA = sum(grade points x credit hours) / sum(credit hours)
```

## Files

```
index.html      the sign-in page and the grade scale
dashboard.html  the courses table and the GPA calculator
style.css       every color, border and space on the site
script.js       the form check, the password toggle, the GPA maths
logo.png        the logo in the header
hero.png        the picture of the dashboard on the sign-in page
```

## What it does not do

There is no server and no database. Nothing typed into the form is sent anywhere, no
account is created, and the password is never stored or compared with a real record.
The dashboard shows sample grades that come with the page.

## Run it

Open `index.html` in any browser. No installation, no build step and no internet
connection needed.

## Team

- Yousef Mohamed Elsayed
- Shahd Elshahat Gamal
