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
    delete worker.venue;
    delete worker.outing;
    delete worker.host;
    delete worker.dispute;
  }
  if (t < 4) {
    pi.state = "thinking";
    pi.summary = "What ships first?";
    open.state = "help";
    open.question = "Sunrise or starry sky?";
  }
  if (t >= 1 && t < 9) {
    orca.state = "idle";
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
  if (t >= 18 && t < 36) {
    for (const a of [orca, claude]) {
      a.meeting = "review";
      a.venue = "a";
      a.host = orca.id;
    }
    if (t >= 19)
      pi.dispute = {
        id: "reserve-" + Math.floor(seconds / 40),
        host: orca.id,
        venue: "a",
      };
    if (t >= 34) claude.output = "Let's ship!";
  }
  if (t >= 17 && t < 39)
    open.outing = {
      kind: Math.floor(seconds / 40) % 2 ? "water" : "gym",
      id: "visit-" + Math.floor(seconds / 40),
    };
  if (open.outing) open.state = "idle";
  for (const mini of agents.slice(4))
    mini.state = orca.state === "idle" ? "idle" : "working";
  if (t >= 36) orca.state = claude.state = pi.state = "idle";
  if (t >= 37 && t < 40) {
    orca.state = "active";
    orca.output = "It's live!";
  }
}

// A single desk has enough room for a report, but no aisles to wander into.
export function deskShowcase([lead, helper, sibling], seconds) {
  const t = seconds % 20;
  for (const worker of [lead, helper, sibling]) {
    worker.state = "working";
    worker.output = worker.summary = "";
  }
  if (t < 3) {
    lead.state = "thinking";
    lead.summary = "Checking the layout…";
  } else if (t >= 6 && t < 13) {
    lead.state = helper.state = "active";
    helper.output = "Mobile fits!";
  } else if (t >= 15 && t < 19) {
    lead.state = "done";
    lead.output = "Tests passed!";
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
