// The Crew: five agents as five boxes. Each box shows who it is, whether it is
// working or at home, what it is doing, and what it needs back from you.
// Agents write their own card to ~/agent-board/agent-N.md (see ../3-agents).

import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { agents, theme, run, home, exec, readTextFile, watchFolder } from "herdr";

const CREW = [
  { n: 1, name: "Maya",   role: "Lead",     color: "#f5b942" },
  { n: 2, name: "Jordan", role: "Shopify",  color: "#4cc9a6" },
  { n: 3, name: "Alex",   role: "Benefits", color: "#6aa9ff" },
  { n: 4, name: "Riley",  role: "Identity", color: "#ff7a90" },
  { n: 5, name: "Sam",    role: "Files",    color: "#c08bff" },
];
const LIVE = {
  working: "Working",
  blocked: "Waiting on you",
  done: "Finished",
  idle: "At home",
};

const dir = () => `${home()}/agent-board`;

// "DOING: text" lines into { doing, need, updated }.
function parse(text) {
  const out = {};
  for (const line of (text ?? "").split("\n")) {
    const m = /^(DOING|NEED FROM YOU|UPDATED)\s*:\s*(.*)$/i.exec(line.trim());
    if (m) out[m[1].toUpperCase()] = m[2].trim();
  }
  return { doing: out["DOING"], need: out["NEED FROM YOU"], updated: out["UPDATED"] };
}

const nothing = (s) => !s || /^(nothing|none|n\/a|-)\.?$/i.test(s);

export default class Crew extends View {
  cards = {};
  started = false;

  async load() {
    for (const c of CREW) this.cards[c.n] = parse(await readTextFile(`${dir()}/agent-${c.n}.md`));
  }

  start(cx) {
    if (this.started) return;
    this.started = true;
    cx.spawn(async (cx) => {
      try { await exec("mkdir", ["-p", dir()]); } catch {}
      for (;;) {
        try { await this.load(); cx.notify(); } catch {}
        // Wake on a change; fall back to a 5 s timer if the folder can't be watched.
        try { await watchFolder(dir()); } catch { try { await exec("sleep", ["5"]); } catch {} }
      }
    });
  }

  box(t, c, live, card) {
    const status = live ? LIVE[live.status] : "Not started";
    const urgent = live?.status === "blocked" || !nothing(card?.need);
    const dot = live ? (t[live.status] ?? t.accent) : t.dim;
    return v_flex()
      .id(`crew-${c.n}`)
      .gap(8)
      .p(12)
      .rounded(14)
      .bg(t.raised)
      .border_1()
      .border_color(urgent ? t.accent : t.border)
      .cursor_pointer()
      .hover((s) => s.bg(t.hover))
      .on_click(() => { if (live) run("tab.select", { id: live.tab }); })
      .child(
        h_flex().gap(10).items_center()
          .child(div().size(36).rounded(18).flex_none().bg(c.color).flex().items_center().justify_center()
            .text_size(16).font_semibold().text_color("#12102a").child(c.name[0]))
          .child(v_flex().flex_1().min_w(0)
            .child(div().font_semibold().text_size(14).text_color(t.foreground).child(`${c.name} · ${c.role}`))
            .child(div().text_size(11.5).text_color(t.muted).child(`Agent ${c.n}`)))
          .child(h_flex().gap(6).items_center().flex_none()
            .child(live?.status === "working"
              ? div().w(10).text_size(12).text_color(dot).frames(["◐", "◓", "◑", "◒"], 160)
              : div().size(8).rounded(4).bg(dot))
            .child(div().text_size(12).text_color(t.muted).child(status))),
      )
      .child(div().text_size(12.5).text_color(t.foreground)
        .child(card?.doing ? `Doing: ${card.doing}` : "Doing: nothing yet, waiting for Maya"))
      .child(
        div().px(10).py(8).rounded(10)
          .bg(urgent ? "#f5b94222" : "#ffffff08")
          .border_1().border_color(urgent ? t.accent : "#00000000")
          .text_size(12.5).text_color(urgent ? t.accent : t.dim)
          .child(nothing(card?.need) ? "Nothing needed from you" : `I need from you: ${card.need}`),
      )
      .when(Boolean(card?.updated), (el) => el.child(div().text_size(11).text_color(t.dim).child(`Updated ${card.updated}`)));
  }

  render(cx) {
    this.start(cx);
    const t = theme();
    const live = agents();
    const find = (n) => live.find((a) => new RegExp(`^Agent ${n}\\b`).test(a.tab_name ?? ""));
    const waiting = CREW.filter((c) => find(c.n)?.status === "blocked" || !nothing(this.cards[c.n]?.need)).length;
    return v_flex().size_full().p(12).gap(10)
      .child(h_flex().items_center().gap(8)
        .child(div().flex_1().font_semibold().text_size(15).text_color(t.foreground).child("The Crew"))
        .child(div().text_size(12).text_color(waiting ? t.accent : t.muted)
          .child(waiting ? `${waiting} need you` : "All clear")))
      .child(v_flex().flex_1().gap(10).overflow_y_scroll()
        .children(CREW.map((c) => this.box(t, c, find(c.n), this.cards[c.n]))));
  }
}
