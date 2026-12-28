# Tapri Twelve Café website

Hi! Your site is ready. It is one fast page with your home section, full menu, WhatsApp ordering and location.

## What's in the folder

- `website/`: the site. Upload everything inside this folder to your host.
- `tapri-twelve-website.zip`: the same files zipped, for hosts that take a zip.
- `screenshots/`: phone and laptop views. Open `phone-1-home.png` first.

## How it works

- **Look:** a street-chai stall and a Bangalore auto, drawn for you, with hand-drawn sign lettering made for this site. No photos are used. From 6.30pm to 6am the top of the page switches to evening colours.
- **WhatsApp:** the button opens a chat with a ready message. I also added something small: customers can tap Add on menu items, and the message lists them with the total. It takes no payment and needs no login.
- **Speed:** the whole page is about 41 KB, smaller than one typical photo. It loads nothing from other websites.

## Before you go live

1. **WhatsApp number.** The placeholder +91 90000 00000 is still in place. In `index.html`, replace every `919000000000` with your number (country code first, no + or spaces), and also `90000 00000` where it is shown under the order button. **Orders won't reach you until you do this.**
2. **Opening day.** The top line says "Opening soon". When you open, change `data-opened="no"` to `data-opened="yes"` near the top of `index.html`. It will then show "Open now" or "Closed now" by itself, on India time.
3. **Link preview.** Once you have a web address, put it in front of `share.png` in `index.html` (there is a note at the spot). Without this, WhatsApp may not show the preview picture when someone shares your link.

To change a price or item name, edit it in the menu part of `index.html`. The WhatsApp order picks it up.

## Please check

- **Hours:** I wrote "Open every day", since you didn't mention a day off. Is that right?
- **Kannada line:** "ಬನ್ನಿ, ಚಹಾ ಕುಡಿಯೋಣ!" is meant to say "Come, let's have chai!" Please have a Kannada reader confirm it.
- **Directions:** the button searches Google Maps for your name and address. Once your Google Maps listing is live, send me its link and I'll point the button straight to it.

## What I tested

I checked the page in Chrome at phone, tablet and laptop sizes, down to the smallest phones (320px wide), including the order messages and totals. I have not tested it on a physical iPhone or Android phone, or sent a real WhatsApp message, because the number is a placeholder. Please try one order on your own phone after you add your number.
