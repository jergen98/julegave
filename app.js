(function () {
  const q = window.SPORSMAAL;
  const $ = (id) => document.getElementById(id);
  let i = 0;
  let last = false;

  function vis(id) {
    document.querySelectorAll(".skjerm").forEach((s) => s.classList.remove("aktiv"));
    $(id).classList.add("aktiv");
  }

  function sno() {
    const el = $("snow");
    for (let n = 0; n < 30; n++) {
      const f = document.createElement("span");
      f.className = "flak";
      f.textContent = "❄";
      f.style.left = Math.random() * 100 + "%";
      f.style.fontSize = 10 + Math.random() * 14 + "px";
      f.style.animationDuration = 6 + Math.random() * 8 + "s";
      f.style.animationDelay = -Math.random() * 12 + "s";
      el.appendChild(f);
    }
  }

  function visSporsmaal() {
    const s = q[i];
    $("teller").textContent = "Spørsmål " + (i + 1) + " av " + q.length;
    $("bar").style.width = (i / q.length) * 100 + "%";
    $("sporsmaal").textContent = s.tekst;
    $("tilbake").textContent = "";
    last = false;
    const boks = $("svar");
    boks.innerHTML = "";
    s.svar.forEach((tekst, idx) => {
      const b = document.createElement("button");
      b.className = "valg";
      b.textContent = tekst;
      b.onclick = () => velg(b, idx);
      boks.appendChild(b);
    });
  }

  function velg(knapp, idx) {
    if (last) return;
    if (idx === q[i].riktig) {
      last = true;
      knapp.classList.add("riktig");
      $("tilbake").textContent = "Riktig! 🎉";
      setTimeout(() => {
        i++;
        if (i >= q.length) {
          $("bar").style.width = "100%";
          vis("seier");
        } else visSporsmaal();
      }, 900);
    } else {
      knapp.classList.add("feil");
      $("tilbake").textContent = "Feil, prøv igjen!";
      setTimeout(() => knapp.classList.remove("feil"), 450);
    }
  }

  async function spillAv() {
    const v = $("video");
    v.src = window.VIDEO_FIL;
    $("spiller").classList.add("aapen");
    try {
      if (screen.orientation && screen.orientation.lock) {
        await document.documentElement.requestFullscreen?.();
        await screen.orientation.lock("landscape");
      }
    } catch (e) { /* iOS støtter ikke dette; brukeren vrir telefonen selv */ }
    v.play().catch(() => {});
  }

  function lukk() {
    const v = $("video");
    v.pause();
    $("spiller").classList.remove("aapen");
    screen.orientation?.unlock?.();
    if (document.fullscreenElement) document.exitFullscreen();
  }

  $("antall").textContent = q.length;
  $("startKnapp").onclick = () => { i = 0; vis("quiz"); visSporsmaal(); };
  $("videoKnapp").onclick = spillAv;
  $("lukk").onclick = lukk;
  sno();
})();
