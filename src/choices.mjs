export const colors = {
  mint: 0x6acdb2,
  coral: 0xf48694,
  lilac: 0xb199ed,
  sky: 0x72b9ee,
  lemon: 0xffcd55,
  peach: 0xffab76,
};
const decor = [
  "plant",
  "lamp",
  "flowers",
  "rocket",
  "aquarium",
  "cat",
  "planet",
  "arcade",
  "none",
];
const names = Object.keys(colors);
export function styleFor(a) {
  if (!a) return { color: "mint", mug: "sky", item: "none" };
  const hash = Array.from(String(a.harness || a.name) + ":" + a.id).reduce(
    (n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0,
    0,
  );
  const prefs = a.desk || {};
  return {
    color: Object.hasOwn(colors, prefs.color)
      ? prefs.color
      : names[hash % names.length],
    mug: Object.hasOwn(colors, prefs.mug)
      ? prefs.mug
      : names[(hash + 2) % names.length],
    item: decor.includes(prefs.item) ? prefs.item : decor[hash % 5],
  };
}

// The simulated team can change one part of its look between tasks.
const combinations = [
  { outfit: "Hoodie", color: "Sky", hat: "Headphones", accessory: "None" },
  { outfit: "Cardigan", color: "Grape", hat: "Ribbon", accessory: "None" },
  { outfit: "Overalls", color: "Mint", hat: "Kitty ears", accessory: "None" },
  { outfit: "Sailor", color: "Ink", hat: "None", accessory: "Bow tie" },
  { outfit: "Hoodie", color: "Honey", hat: "Beanie", accessory: "Scarf" },
  { outfit: "Cardigan", color: "Berry", hat: "None", accessory: "Glasses" },
];
export function demoStyle(a, random = Math.random) {
  const pick = (choices) => choices[Math.floor(random() * choices.length)];
  a.look = pick(combinations.filter((c) => c !== a.look));
  if (a.parentId == null) {
    a.desk = {
      color: pick(names),
      mug: pick(names),
      item: pick(decor.filter((d) => d !== "none" && d !== a.desk?.item)),
    };
  }
}

// Demo decisions are local to each worker. Live integrations supply their own actions.
export function demoMind(
  agents,
  log,
  random = Math.random,
  upgrades = { conference: true, kitchen: true },
) {
  const workers = agents.filter((a) => a.parentId == null);
  const preferences = [
    ["mint", "coral", "arcade"],
    ["lilac", "lemon", "flowers"],
    ["coral", "lilac", "cat"],
    ["sky", "mint", "planet"],
  ];
  agents.forEach((a, i) => {
    a.look = combinations[i % combinations.length];
  });
  let nextStyle = 12;
  const plans = workers.map((agent, i) => {
    const [color, mug, item] = preferences[i % preferences.length];
    agent.desk = { color, mug, item };
    return {
      agent,
      reviewAt: agent.progress + 2 + Math.floor(random() * 5),
      breakAt: 19 + random() * 24,
      nextChat: 5 + random() * 14,
      thirst: random() > 0.5,
    };
  });
  let reviewCount = 0,
    gathering = null,
    lastChat = -10,
    lastBreak = -15,
    lastMeeting = -10;
  let exercising;
  function available(a) {
    return (
      !a.question &&
      a.id !== exercising &&
      !a.dispute &&
      !a.outing &&
      !a.meeting &&
      a.talkingTo == null &&
      a.state === "idle"
    );
  }
  function finish(t) {
    for (const a of gathering.members) {
      if (a.demoChat) delete a.output;
      delete a.demoChat;
      delete a.meeting;
      delete a.venue;
      delete a.host;
      delete a.talkingTo;
    }
    lastChat = t;
    gathering = null;
  }
  return function decide(t, gymVisitor) {
    exercising = gymVisitor;
    for (const a of workers)
      if (a.outing && (a.state !== "idle" || !upgrades.kitchen || t >= a.outing.end || a.question))
        delete a.outing;
    if (gathering) {
      const { members, start } = gathering;
      const age = t - start;
      if (
        (!upgrades.conference &&
          members.some((a) => a.venue && a.venue !== "hall")) ||
        age >= (members[0].meeting ? 22 : 11) ||
        members.some((a) => a.question || a.state !== "idle")
      )
        finish(t);
      else {
        const index = (age - (members[0].meeting ? 13 : 4)) / 2;
        if (Number.isInteger(index) && members[index]) {
          const a = members[index];
          const line =
            index === 0
              ? members.length === 2
                ? "Ready to review?"
                : "Team check-in?"
              : [
                  "Header is ready!",
                  "Artwork is ready!",
                  "Updating the roadmap.",
                  "Tests look good!",
                ][a.id];
          a.output = line;
          log(a.name + " · " + line);
        }
      }
    }
    if (t >= nextStyle) {
      const ready = agents.filter(
        (a) => !a.managed && available(a) && !gathering?.members.includes(a),
      );
      if (ready.length) {
        const a = ready[Math.floor(random() * ready.length)];
        const pick = (choices) =>
          choices[Math.floor(random() * choices.length)];
        if (a.parentId != null || random() < 0.5) {
          a.look = pick(combinations.filter((c) => c !== a.look));
          log(a.name + " picked a new outfit.");
        } else {
          a.desk = {
            ...a.desk,
            item: pick(decor.filter((d) => d !== a.desk.item && d !== "none")),
            mug: pick(names),
          };
          log(
            a.name + " changed their desk decoration to " + a.desk.item + ".",
          );
        }
        nextStyle = t + 35 + Math.floor(45 * random());
      }
    }
    for (const plan of plans) {
      const a = plan.agent;
      if (!available(a) || gathering?.members.includes(a)) continue;
      const peers = workers.filter((b) => b !== a && available(b));
      const review =
        a.progress >= plan.reviewAt &&
        t - lastMeeting >= 25 &&
        peers.length >= 2;
      if (
        !gathering &&
        t - lastChat >= 5 &&
        peers.length &&
        (review || t >= plan.nextChat)
      ) {
        const members = [
          a,
          ...(review ? peers : [peers[Math.floor(random() * peers.length)]]),
        ];
        gathering = { members, start: t };
        if (review) {
          const order = upgrades.conference
            ? upgrades.extraRooms
              ? ["a", "b", "hall"]
              : ["a", "hall"]
            : ["hall"];
          const start = reviewCount++ % order.length;
          const venue = order
            .slice(start)
            .concat(order.slice(0, start))
            .find((key) => !agents.some((b) => b.venue === key));
          if (!venue) {
            gathering = null;
            break;
          }
          if (venue === "a" && !upgrades.extraRooms && members.length >= 3) {
            const rival = members.find(
              (b) => b.project && a.project && b.project !== a.project,
            );
            if (rival) {
              members.splice(members.indexOf(rival), 1);
              rival.dispute = {
                id: "review-" + t,
                host: a.id,
                venue,
                end: t + 22,
              };
            }
          }
          for (const b of members) {
            b.venue = venue;
            b.meeting = "review-" + t;
            b.host = a.id;
          }
          lastMeeting = t;
          plan.reviewAt = a.progress + 12;
        } else a.talkingTo = members[1].id;
        for (const b of members) b.demoChat = true;
        plan.nextChat = t + 40 + random() * 25;
        log(
          review
            ? a.name + " called a group review."
            : a.name + " went to chat with " + members[1].name + ".",
        );
        break;
      }
      if (
        upgrades.kitchen &&
        exercising == null &&
        t >= plan.breakAt &&
        t - lastBreak >= 15
      ) {
        a.outing = {
          id: "break-" + t,
          kind: plan.thirst ? "water" : "snack",
          end: t + 12,
        };
        lastBreak = t;
        plan.breakAt = t + 45 + random() * 30;
        plan.thirst = !plan.thirst;
      }
    }
  };
}
