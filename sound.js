/* সময় সোপান — নরম শব্দ: পেজ খোলার ঝংকার (প্রতি সেশনে একবার) ও পরীক্ষার সময় শান্ত সুর।
   সব শব্দ ব্রাউজারেই তৈরি হয় (কোনো অডিও ফাইল নেই)। একটি সুইচে দুটোই চালু/বন্ধ হয়। */
(function () {
  "use strict";
  var KEY = "ss_snd", VKEY = "ss_sndv", CKEY = "ss_chime";
  var ac = null, master = null, voices = [], timer = 0, playing = false, step = 0;
  var listeners = [], chimeWait = false;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function enabled() { return lsGet(KEY) !== "0"; }
  function volume() { var v = parseFloat(lsGet(VKEY)); return isFinite(v) && v >= 0 && v <= 1 ? v : 0.5; }

  function ctx() {
    if (!ac) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { ac = new C(); } catch (e) { return null; }
    }
    return ac;
  }
  function unlock() {
    var c = ctx();
    if (c && c.state === "suspended") { try { c.resume(); } catch (e) {} }
    return c;
  }

  /* ----- ঝংকার ----- */
  function chimeNow(c) {
    var t = c.currentTime, g = c.createGain(), vol = 0.05 + 0.09 * volume();
    g.connect(c.destination);
    [[659.25, 0], [880, 0.16], [1318.5, 0.34]].forEach(function (n, i) {
      var o = c.createOscillator(), og = c.createGain();
      o.type = "sine"; o.frequency.value = n[0];
      og.gain.setValueAtTime(0.0001, t + n[1]);
      og.gain.exponentialRampToValueAtTime(vol * (i === 2 ? 0.6 : 1), t + n[1] + 0.03);
      og.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.55);
      o.connect(og); og.connect(g); o.start(t + n[1]); o.stop(t + n[1] + 0.6);
    });
    ssSet(CKEY, "1");
  }
  function chime() {
    if (!enabled() || ssGet(CKEY) === "1") return;
    var c = ctx(); if (!c) return;
    if (c.state === "running") return chimeNow(c);
    if (chimeWait) return;
    chimeWait = true;
    var evs = ["pointerdown", "touchstart", "keydown", "click"];
    var go = function () {
      evs.forEach(function (e) { document.removeEventListener(e, go, true); });
      chimeWait = false;
      if (!enabled() || ssGet(CKEY) === "1") return;
      var cc = unlock(); if (!cc) return;
      var p = cc.resume ? cc.resume() : null;
      if (p && p.then) p.then(function () { if (cc.state === "running") chimeNow(cc); }, function () {});
      else chimeNow(cc);
    };
    evs.forEach(function (e) { document.addEventListener(e, go, true); });
  }

  /* ----- পরীক্ষার সুর ----- */
  var CHORDS = [
    [110, 164.81, 196, 261.63],      // Am7
    [87.31, 130.81, 220, 329.63],    // Fmaj7
    [130.81, 196, 246.94, 329.63],   // Cmaj7
    [98, 146.83, 196, 293.66]        // G (sus)
  ];
  function setMaster(v, tc) { if (master && ac) master.gain.setTargetAtTime(v, ac.currentTime, tc || 0.8); }
  function chordIn() {
    var c = ac, ch = CHORDS[step++ % CHORDS.length], now = c.currentTime, old = voices;
    voices = [];
    old.forEach(function (v) { v.g.gain.setTargetAtTime(0, now, 2.2); setTimeout(function () { try { v.o.stop(); } catch (e) {} }, 11000); });
    ch.forEach(function (f, i) {
      var o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      o.type = i === 0 ? "sine" : "triangle"; o.frequency.value = f; o.detune.value = (i - 1.5) * 4;
      g.gain.value = 0.0001; g.gain.setTargetAtTime(i === 0 ? 0.2 : 0.11, now, 2.4);
      lfo.frequency.value = 0.07 + i * 0.03; lg.gain.value = 0.03;       // ধীর ঢেউ
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(master); o.start(now); lfo.start(now);
      voices.push({ o: o, g: g, lfo: lfo });
    });
  }
  function musicStart() {
    if (!enabled() || playing) return;
    var c = unlock(); if (!c) return;
    if (!master) {
      master = c.createGain(); master.gain.value = 0.0001;
      var f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900; f.Q.value = 0.4;
      master.connect(f); f.connect(c.destination);
    }
    playing = true; step = 0;
    chordIn(); setMaster(0.5 * volume() + 0.04, 1.6);
    timer = setInterval(function () { if (playing && ac && ac.state === "running") chordIn(); }, 12000);
  }
  function musicStop() {
    if (!playing) return;
    playing = false; clearInterval(timer);
    setMaster(0.0001, 0.35);
    var old = voices; voices = [];
    setTimeout(function () { old.forEach(function (v) { try { v.o.stop(); v.lfo.stop(); } catch (e) {} }); }, 2500);
  }
  function music(on) { if (on) musicStart(); else musicStop(); refresh(); }

  /* ----- সুইচ ----- */
  function toggle() {
    var on = !enabled();
    lsSet(KEY, on ? "1" : "0");
    if (on) { unlock(); if (api.examOn) musicStart(); } else musicStop();
    refresh();
    return on;
  }
  function refresh() {
    var on = enabled();
    var b = document.getElementById("ssSndBtn");
    if (b) { b.textContent = on ? "🔔" : "🔕"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.title = on ? "শব্দ বন্ধ করুন" : "শব্দ চালু করুন"; b.setAttribute("aria-label", b.title); }
    var e = document.getElementById("exSnd");
    if (e) { e.textContent = on ? "🎵" : "🔇"; e.title = on ? "সুর বন্ধ করুন" : "সুর চালু করুন"; e.setAttribute("aria-label", e.title); }
  }
  var api = window.SS_SND = {
    unlock: unlock, chime: chime, music: music, toggle: toggle, enabled: enabled, refresh: refresh, examOn: false,
    setVolume: function (v) { v = Math.max(0, Math.min(1, +v || 0)); lsSet(VKEY, String(v)); if (playing) setMaster(0.5 * v + 0.04, 0.3); }
  };
  var origMusic = music;
  api.music = function (on) { api.examOn = !!on; origMusic(on); };

  document.addEventListener("visibilitychange", function () {
    if (!ac) return;
    if (document.hidden) { try { ac.suspend(); } catch (e) {} }
    else if (playing || chimeWait) { try { ac.resume(); } catch (e) {} }
  });

  function mount() {
    if (document.getElementById("ssSndBtn")) return;
    var b = document.createElement("button");
    b.type = "button"; b.id = "ssSndBtn";
    b.style.cssText = "position:fixed;left:16px;bottom:92px;z-index:45;width:38px;height:38px;border-radius:50%;border:1px solid #cbd5e1;background:rgba(255,255,255,.92);box-shadow:0 2px 8px rgba(0,0,0,.15);font-size:18px;line-height:1;cursor:pointer;opacity:.85";
    b.addEventListener("click", function () { var on = toggle(); if (on) { var c = ctx(); if (c && c.state === "running") { ssSet(CKEY, ""); chimeNow(c); } } });
    document.body.appendChild(b);
    refresh();
  }
  document.addEventListener("click", function (ev) {       // পরীক্ষার ভেতরের বোতাম
    if (ev.target.closest && ev.target.closest("#exSnd")) toggle();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { mount(); chime(); });
  else { mount(); chime(); }
})();
