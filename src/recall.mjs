// A whistle only changes where the avatars go. The bridge's meeting,
// message and task records stay intact while everyone returns.
export class DeskRecall {
  active = false;

  ring() {
    this.age = this.settled = 0;
    this.active = true;
  }

  tick(actors, dt) {
    if (!this.active) return;
    this.age += dt;
    const away = Array.from(actors.values()).some(a =>
      a.visible && (a.leg || a.visit || !a.position.equals(a.home)));
    this.settled = away ? 0 : this.settled + dt;
    // Give the last arrival a breather. A stream of new arrivals must
    // never lock the rest of the office at their desks indefinitely.
    if (this.settled >= 8 || this.age >= 60) this.active = false;
  }
}
