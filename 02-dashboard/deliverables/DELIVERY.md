# Your 2026 sales: cleaned data, dashboard and correct total

**Your total revenue for 2026 is Rs 5,95,980.**

## What's in the folder
- **sales-dashboard-2026.html**: double-click to open it in your browser. It works offline.
- **tapri-twelve-sales-2026-CLEANED.xlsx**: the cleaned sales, the 25 double entries, a list of every change, and your original sheet untouched.

## The short answers
- **Best branch:** Koramangala, Rs 2,07,520. It is only 3% ahead of HSR Layout (Rs 2,00,940). Indiranagar made Rs 1,87,520.
- **Best item:** Cold Coffee, Rs 1,34,160.
- **Lowest item:** Samosa, Rs 31,860. It sells about as many units as everything else, but it is your cheapest item.
- **Best month:** June, Rs 54,185. **Lowest:** December, Rs 42,245.

## Why you and your accountant got different numbers
| | Rs |
|---|---|
| Your sheet's own total | 6,00,575 |
| Add 15 rows that had no price, so they counted as zero | + 7,190 |
| Take out 25 sales entered twice | − 11,785 |
| **Correct total** | **5,95,980** |

If your accountant has one of these numbers, this is probably why:
- **6,00,575:** added up the sheet as it was.
- **6,07,765:** filled in the prices but left the double entries in.
- **5,98,655:** used Excel's "Remove Duplicates". That finds only 5 of the 25, because the other 20 have the date or name written differently.

## What I changed
- **Item names:** 162 rows (spelling, capitals, stray spaces). 17 spellings became 8 items.
- **Branch names:** 65 rows in capitals. 6 spellings became 3 branches.
- **Missing prices:** 15 rows. Each item has the same price in every other row of the year, so I used that price.
- **Dates:** all 1,420 rows were text in three different styles. They are now real dates, read as day/month/year.
- **Double entries:** 25 rows taken out, leaving 1,395 sales.

## Please check these three things
1. **Were all 25 repeats really mistakes?** I took out a row when the date, branch, item and quantity all matched another row. Two real sales can match like that. By my estimate, around 9 of the 25 could be chance matches, and the log can't show which. If you know one was real, change it to "Keep" on the "Double entries" sheet, and the Summary sheet updates. If all 25 were real, the total would be Rs 6,07,765. The best and lowest branch, item and month stay the same either way.
2. **Are the last few days of December real?** I worked on this on 27 December, but the log already has 15 sales dated 28 to 31 December, worth Rs 7,135. I left them in the total. If they are test rows or wrong dates, tell me and I'll take them out.
3. **Is the log complete?** It averages about 4 rows and Rs 1,630 a day for all three branches together, which looks low for three cafés. My total is right for what is in this file, but I can't see sales that were never logged. Compare one month with your POS or bank deposits before using it for tax.

The dashboard is a snapshot. It won't change if you edit the spreadsheet, so send me any corrections and I'll update it.

I checked the spreadsheet's totals with a separate calculation, but I didn't have Excel here to open it in. If anything looks odd when you open it, tell me.
