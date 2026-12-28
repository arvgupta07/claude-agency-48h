# Changing the text or colours

Everything is in **`source/config.js`**, which opens in any text editor.

1. **Edit** `config.js`.
   - Colours: the three hex codes at the top. Every tint and shadow is worked out from them.
   - Text: change the words between the quotes. `|` starts a new line, `*stars*` highlight a word.
   - Amounts: change a payment and the round-ups, totals and goal update themselves. Amounts must be whole rupees not ending in 0, so there is something to round up.
   - Web address: put it in `url` and it appears under the button.
2. **Preview:** double-click `source/index.html` (opens in Chrome), then press Play or drag the slider.
3. **Export:** in a terminal inside `source`, run `node render.mjs`. It writes a new `bachat-labs-explainer.mp4` in that folder in a minute or two.

Export needs Node 22+, Google Chrome and ffmpeg (all free). Previewing needs only a browser.

**Good to know**
- Long text shrinks to fit. Keep headlines close to their current length so there is time to read them.
- If you change the ₹72 example, also check the headline that says "for lunch".
- The font is Segoe UI Variable, which comes with Windows 11. Other computers use a similar font, so export on Windows 11 to match exactly, or put your brand font's name in `font`.
- The music is `source/music.wav`. `make_music.py` is the script that generates it (needs Python with numpy and scipy). The rising notes are timed to the eight ₹1 coins of the ₹72 example.
