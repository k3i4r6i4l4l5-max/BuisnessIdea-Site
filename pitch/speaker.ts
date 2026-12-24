type Session = { win: Window; update: (i: number) => void };
export function presenter(
  old: Session | undefined,
  notes: { title: string; text: string; cue: string }[],
  prev: () => void,
  next: () => void,
): Session | undefined {
  if (old && !old.win.closed) {
    old.win.focus();
    return old;
  }
  const win = window.open("", "_blank", "popup,width=720,height=700");
  if (!win) return;
  const doc = win.document;
  doc.title = "AdFAB · Докладчик";
  doc.body.innerHTML = `<style>body{background:#141716;color:#f3f5f0;font:22px/1.45 system-ui;padding:20px}button{font:inherit;font-size:18px;background:#252c28;color:white;border:1px solid #66756c;padding:9px;cursor:pointer}output{color:#49d9a0;font:bold 64px monospace}small{color:#49d9a0}h2{line-height:1.1}</style><output></output><br><button>Старт / пауза</button> <button>Речь · 3 мин</button> <button>Демо · 30 с</button> <button>Вопросы · 2 мин</button><h2></h2><p></p><small></small><hr><button>← Назад</button> <button>Вперёд →</button>`;
  const out = doc.querySelector("output")!;
  let remaining = 180000,
    deadline = 0,
    saved = remaining;
  function tick() {
    if (deadline) remaining = Math.max(0, deadline - Date.now());
    const sec = Math.ceil(remaining / 1000);
    out.textContent =
      Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
    out.style.color = sec <= 10 ? "#ef7777" : "";
  }
  function reset(ms: number) {
    deadline = 0;
    remaining = ms;
    tick();
  }
  const controls = [
    () => {
      tick();
      deadline = deadline ? 0 : Date.now() + remaining;
    },
    () => reset(180000),
    () => {
      tick();
      saved = remaining;
      reset(30000);
      deadline = Date.now() + remaining;
    },
    () => reset(120000),
    prev,
    next,
  ];
  doc.querySelectorAll("button").forEach((el, i) => (el.onclick = controls[i]));
  win.onkeydown = (ev) => {
    if (ev.code === "ArrowRight") next();
    if (ev.code === "ArrowLeft") prev();
  };
  const resume = doc.createElement("button");
  resume.textContent = "Продолжить речь";
  resume.onclick = () => {
    reset(saved);
    deadline = Date.now() + remaining;
  };
  doc.body.append(" ", resume);
  tick();
  win.setInterval(tick, 200);
  return {
    win,
    update(i) {
      if (win.closed) return;
      doc.querySelector("h2")!.textContent = i + 1 + " / 8 · " + notes[i].title;
      doc.querySelector("p")!.textContent = notes[i].text;
      doc.querySelector("small")!.textContent = notes[i].cue;
    },
  };
}
