// ─────────────────────────────────────────────────────────────
//  BACHAT LABS EXPLAINER: everything you are likely to change
//  Edit, save, refresh index.html to preview, then run render.mjs
// ─────────────────────────────────────────────────────────────
//  *stars*  = highlighted words      |  = new line
//  Numbers in {curly brackets} are worked out for you:
//    {pay} hero payment      {round} rounded-up amount   {save} spare change
//    {spent} total of all payments    {daily} total spare change in one day
//    {goal} daily savings x days      {goalName} the goal's name
// ─────────────────────────────────────────────────────────────
window.CONFIG = {
  colors: {
    green:  "#0E5C4A",
    yellow: "#F5C542",
    paper:  "#FBF8EF",   // off-white background
  },

  font: '"Segoe UI Variable Display", "Segoe UI", "Helvetica Neue", Arial, sans-serif',

  // Exactly 5 payments. icon: chai | auto | lunch | snack | bag
  payments: [
    { name: "Chai",      time: "9:10 am", amount: 15,  icon: "chai"  },
    { name: "Auto",      time: "9:40 am", amount: 48,  icon: "auto"  },
    { name: "Lunch",     time: "1:15 pm", amount: 72,  icon: "lunch" },
    { name: "Snacks",    time: "5:30 pm", amount: 36,  icon: "snack" },
    { name: "Groceries", time: "8:05 pm", amount: 133, icon: "bag"   },
  ],
  heroPayment: 2,          // which payment is explained (0 = first, 2 = Lunch)
  startBalance: 500,
  days: 100,               // length of the time-lapse
  goalName: "Weekend trip",

  text: {
    problem1:     "Small payments,|all day long.",
    balance:      "Your balance",
    problem2:     "Where did|*{spent}* go?",
    how1:         "You pay *{pay}* for lunch",
    paid:         "Paid",
    how2:         "We round it up to *{round}*",
    how3:         "*{save}* goes into savings",
    toShop:       "to the restaurant",
    toSavings:    "to your goal",
    result1:      "Every payment|adds a little",
    savedToday:   "saved today",
    result2:      "Watch your|goal fill up",
    day:          "Day",
    ofGoal:       "of {goal}",
    result3:      "Goal|reached!",
    smallPrint:   "Example figures",
    end1:         "Bachat Labs:",
    end2:         "save without thinking",
    button:       "Join the waitlist",
    url:          "",      // optional, e.g. "yourdomain.com" (shown under the button)
  },
};
