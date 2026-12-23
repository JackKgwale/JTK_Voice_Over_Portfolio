"use strict";
{
  const $ = (id) => document.getElementById(id);
  const make = (tag, props = {}, ...kids) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids);
    return el;
  };
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  const PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';
  const clock = (s) => Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";

  /* A row of rounded bars. Each peak is 0 to 1. */
  const bars = (peaks) => {
    const rects = peaks.map((p, i) => {
      const h = Math.max(4, p * 100);
      return `<rect x="${i * 10 + 2}" y="${((100 - h) / 2).toFixed(1)}" width="6" height="${h.toFixed(1)}"/>`;
    }).join("");
    return `<svg class="bars" viewBox="0 0 ${peaks.length * 10} 100" preserveAspectRatio="none" aria-hidden="true">${rects}</svg>`;
  };
  /* Speech-like pattern, used as decoration and where a recording has no measured peaks */
  const pattern = (n, seed = 1) => Array.from({ length: n }, (_, i) =>
    0.08 + 0.92 * Math.abs(Math.sin(i * 0.13 + seed) * Math.sin(i * 0.71 + seed * 2) * Math.cos(i * 0.037 + seed)));

  /* ---------- Hero wave ---------- */
  const heroWave = $("heroWave");
  const narrow = matchMedia("(max-width: 820px)");
  const drawHero = () => {
    const first = (window.RECORDINGS || []).find((r) => r.peaks);
    let peaks = first ? first.peaks : pattern(120, 1.3);
    if (narrow.matches) peaks = peaks.slice(0, 48);
    heroWave.setAttribute("viewBox", `0 0 ${peaks.length * 10} 100`);
    heroWave.innerHTML = bars(peaks);
  };
  drawHero();
  narrow.addEventListener("change", drawHero);

  /* ---------- Menu ---------- */
  const nav = document.querySelector(".nav");
  const menu = document.querySelector(".menu");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "Close" : "Menu";
  };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $("menu").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
  });

  /* Highlight the section in view. An observer costs nothing while scrolling. */
  const links = [...$("menu").querySelectorAll("a:not(.pill)")];
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = links.find((a) => a.hash === `#${e.target.id}`);
      if (!link) continue;
      if (e.isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-45% 0px -54% 0px" });
  document.querySelectorAll("main > section").forEach((s) => spy.observe(s));

  /* ---------- Player ----------
     Nothing is downloaded until the visitor presses play, and only one
     recording exists on the page at a time, so two can never overlap. */
  const list = window.RECORDINGS || [];
  const stage = $("stage");
  const help = $("help");
  let current = 0;
  let mode = ""; /* empty until the visitor picks Watch or Listen */

  const canWatch = (r) => Boolean(r.video || r.drive);
  const modeFor = (r) => r.audio && ((mode || r.start) === "listen" || !canWatch(r)) ? "listen" : "watch";

  const clearStage = () => {
    stage.querySelectorAll("audio, video").forEach((m) => { m.pause(); m.removeAttribute("src"); m.load(); });
    stage.replaceChildren();
    help.replaceChildren();
  };

  const failed = () => {
    help.textContent = "This recording didn't load. Check your connection, then press play again.";
  };

  const showPoster = (r) => {
    clearStage();
    const poster = make("button", { type: "button", className: "poster", innerHTML: `${bars(r.peaks || pattern(64, current + 1))}<span class="play">${PLAY}</span>` });
    poster.setAttribute("aria-label", `Play ${r.title}, ${r.language}`);
    if (r.poster) {
      const img = make("img", { src: r.poster, alt: "", loading: "lazy", decoding: "async" });
      img.addEventListener("error", () => { img.remove(); poster.classList.remove("pictured"); });
      poster.querySelector(".bars").after(img);
      poster.classList.add("pictured");
    }
    poster.addEventListener("click", () => { play(r); });
    stage.append(poster);
  };

  const playDrive = (r) => {
    const frame = make("iframe", {
      src: `https://drive.google.com/file/d/${encodeURIComponent(r.drive)}/preview`,
      title: `${r.title}, ${r.language}`,
      allow: "autoplay; fullscreen; encrypted-media; picture-in-picture",
      allowFullscreen: true
    });
    stage.append(make("p", { className: "loading", textContent: "Loading the video" }), frame);
    help.append("Video not showing? ", make("a", {
      href: `https://drive.google.com/file/d/${encodeURIComponent(r.drive)}/view`,
      target: "_blank", rel: "noopener", textContent: "Open it on Google Drive"
    }));
  };

  const playVideo = (r) => {
    const video = make("video", { src: r.video, controls: true, playsInline: true, preload: "auto" });
    if (r.poster) video.poster = r.poster;
    video.addEventListener("error", () => {
      if (!video.isConnected) return;
      if (r.drive) { clearStage(); playDrive(r); } else { showPoster(r); failed(); }
    });
    stage.append(video);
    video.focus();
    video.play().catch(() => {});
  };

  const playAudio = (r) => {
    const audio = make("audio", { src: r.audio, preload: "auto" });
    const wave = bars(r.peaks || pattern(90, current + 1));
    const seek = make("div", { className: "seek", innerHTML: wave + wave });
    const range = make("input", { type: "range", min: 0, max: 100, step: 0.1, value: 0 });
    range.setAttribute("aria-label", "Position in recording");
    seek.append(range);
    const toggle = make("button", { type: "button", className: "toggle" });
    const at = make("span", { textContent: "0:00" });
    const total = make("span", { textContent: "0:00" });

    const paint = () => {
      const share = audio.duration ? audio.currentTime / audio.duration * 100 : 0;
      range.value = share;
      seek.style.setProperty("--p", `${share}%`);
      at.textContent = clock(audio.currentTime);
      range.setAttribute("aria-valuetext", `${at.textContent} of ${total.textContent}`);
    };
    const icon = () => {
      toggle.innerHTML = audio.paused ? PLAY : PAUSE;
      toggle.setAttribute("aria-label", audio.paused ? "Play" : "Pause");
    };
    toggle.addEventListener("click", () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });
    range.addEventListener("input", () => {
      if (audio.duration) { audio.currentTime = range.value / 100 * audio.duration; paint(); }
    });
    audio.addEventListener("loadedmetadata", () => { total.textContent = clock(audio.duration); });
    audio.addEventListener("timeupdate", paint);
    for (const e of ["play", "pause", "ended"]) audio.addEventListener(e, icon);
    audio.addEventListener("error", () => { if (audio.isConnected) { showPoster(r); failed(); } });

    icon();
    stage.append(make("div", { className: "sound" }, toggle, seek, make("div", { className: "clock" }, at, total), audio));
    toggle.focus({ preventScroll: true });
    audio.play().catch(() => {});
  };

  const play = (r) => {
    clearStage();
    if (modeFor(r) === "listen") playAudio(r);
    else if (r.video) playVideo(r);
    else playDrive(r);
  };

  const describe = () => {
    const r = list[current];
    $("nowTitle").textContent = r.title;
    $("nowAbout").textContent = `${r.about}. ${r.language}.`;
    $("modes").hidden = !(r.audio && canWatch(r));
    $("modes").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === modeFor(r)));
    $("tracks").querySelectorAll("button").forEach((b) => {
      if (Number(b.dataset.i) === current) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
  };

  if (list.length) {
    list.forEach((r, i) => {
      const words = make("span", {}, make("strong", { textContent: r.title }), make("small", { textContent: r.about }));
      const b = make("button", { type: "button" }, make("i", { innerHTML: PLAY }), words, make("em", { textContent: r.language }));
      b.dataset.i = i;
      b.addEventListener("click", () => {
        current = i;
        describe();
        play(r);
        /* On phones the list sits below the player, so bring the player back into view */
        const box = stage.getBoundingClientRect();
        if (box.top < 64 || box.bottom > innerHeight) stage.scrollIntoView({ block: "center" });
      });
      $("tracks").append(make("li", {}, b));
    });

    const languages = ["All", ...new Set(list.map((r) => r.language))];
    languages.forEach((name) => {
      const b = make("button", { type: "button", textContent: name });
      b.setAttribute("aria-pressed", name === "All");
      b.addEventListener("click", () => {
        $("filters").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        [...$("tracks").children].forEach((li, i) => { li.hidden = name !== "All" && list[i].language !== name; });
      });
      $("filters").append(b);
    });

    $("modes").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.getAttribute("aria-pressed") === "true") return;
      mode = b.dataset.mode;
      describe();
      play(list[current]);
    });

    describe();
    showPoster(list[0]);
  }

  /* ---------- Contact form ---------- */
  const form = $("contactForm");
  const status = $("formStatus");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    button.textContent = "Sending";
    status.textContent = "";
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = "Thank you, your message was sent. I'll get back to you soon.";
    } catch {
      status.textContent = "Your message wasn't sent. Try again, or email me at jackteekgwale@gmail.com.";
    } finally {
      button.disabled = false;
      button.textContent = "Send message";
    }
  });
}
