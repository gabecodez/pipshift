// Reuse the office's walking, typing, social and break animations on the homepage.
// Script just the demo events so even a short visit includes a conversation.
export function showcase(agents, seconds) {
  const [orca, open, pi, claude] = agents;
  const t = seconds % 40;
  for (const worker of [orca, open, pi, claude]) {
    worker.state = "working";
    worker.output = worker.summary = worker.question = "";
    delete worker.talkingTo;
    delete worker.meeting;
    delete worker.outing;
  }
  if (t < 4) {
    pi.state = "thinking";
    pi.summary = "What ships first?";
    open.state = "help";
    open.question = "Sunrise or starry sky?";
  }
  if (t >= 1 && t < 9) {
    // Leave Orca free to fetch its wandering minis during the first chat.
    claude.talkingTo = pi.id;
    if (t >= 4 && t < 6) claude.output = "Ready to ship?";
    if (t >= 6) pi.output = "One last test!";
  }
  if (t >= 5 && t < 15)
    open.outing = { kind: "snack", id: "snack-" + Math.floor(seconds / 40) };
  if (t >= 10 && t < 14) {
    claude.state = "thinking";
    claude.summary = "Try mobile too…";
  }
  if (t >= 14 && t < 18) {
    claude.state = "done";
    claude.output = "Tests passed!";
  }
  if (t >= 18 && t < 27) {
    for (const a of [orca, pi, claude]) a.meeting = "review";
    if (t >= 21 && t < 24) pi.output = "All set?";
    if (t >= 24) claude.output = "Let's ship!";
  }
  if (t >= 24 && t < 35)
    open.outing = { kind: "water", id: "water-" + Math.floor(seconds / 40) };
  if (t >= 30 && t < 33) orca.output = "It's live!";
  if (t >= 32 && t < 38) {
    orca.talkingTo = pi.id;
    if (t >= 35) orca.output = "Nice work!";
  }
}

// The homepage renders these looks from Pi's wardrobe. They are only
// suggestions until a visitor chooses "Wear it" in the interactive demo.
export const previewLooks = {
  kitty: {
    outfit: "Overalls",
    color: "Sky",
    hat: "Kitty ears",
    accessory: "Glasses",
  },
  winter: {
    outfit: "Hoodie",
    color: "Mint",
    hat: "Beanie",
    accessory: "Scarf",
  },
  studio: {
    outfit: "Cardigan",
    color: "Grape",
    hat: "Headphones",
    accessory: "Bow tie",
  },
  royal: { outfit: "Sailor", color: "Ink", hat: "Crown", accessory: "None" },
};
