// SPDX-License-Identifier: AGPL-3.0-or-later
// Sassy Scandal for Linux: GTK 3, run with GJS. Copyright (C) 2026 Carol and Josh (jhdrummer3).
// 3,200 word searches for blind and sighted players. The puzzles, pages, sounds and letters are
// shared with the phone, Windows and web app (in ../www).
imports.gi.versions.Gtk = "3.0";
imports.gi.versions.Gdk = "3.0";
imports.gi.versions.Atk = "1.0";
const { Gtk, Gdk, GLib, Gio, Atk } = imports.gi;
const System = imports.system;
let Gst = null;
try { imports.gi.versions.Gst = "1.0"; Gst = imports.gi.Gst; Gst.init(null); } catch (e) { Gst = null; }

const APP_ID = "org.sona.SassyScandal";
const NAME = "Sassy Scandal";
const HERE = GLib.path_get_dirname(System.programPath || System.programInvocationName);
const WWW = GLib.getenv("SASSY_SCANDAL_WWW") || GLib.build_filenamev([HERE, "..", "www"]);
const SILENT = !!GLib.getenv("SASSY_SCANDAL_SILENT");   // tests: no speech, no sound
const FAKE_SINK = !!GLib.getenv("SASSY_SCANDAL_FAKE_SINK");   // tests: the voices are made and played, but not to the speakers
function readText(path) { const [, bytes] = GLib.file_get_contents(path); return new TextDecoder().decode(bytes); }
const FILES = ["words.js", "engine.js", "pages.js", "facts.js", "games.js", "sounds.js", "voice.js"];
const NS = (0, eval)(FILES.map(f => readText(GLib.build_filenamev([WWW, f]))).join("\n;\n") +
  "\n;({ VERSION, LEVELS, THEMES, PAGES, WELCOME, HELP_KEYS, newSave, fixSave, Game, sayText, resultSpec, WordGame, WORD_GAMES, gameResult, totalStars, plural, SK, SassyVoice })");

// ---- Settings and players ---------------------------------------------------------------
const CONFIG_DIR = GLib.build_filenamev([GLib.get_user_config_dir(), "sassy-scandal"]);
const PROFILES = GLib.build_filenamev([CONFIG_DIR, "profiles.json"]);
const DEFAULTS = { speech: true, speakMenus: null, voice: "kristin", rate: 165, sounds: true, effectsVolume: 80, music: true, musicVolume: 25,
  sass: true, places: false, large: false, contrast: false };
function loadStore() { try { const st = JSON.parse(readText(PROFILES)); st.users = st.users || {}; return st; } catch (e) { return { last: null, users: {} }; } }
function saveStore(st) { try { GLib.mkdir_with_parents(CONFIG_DIR, 0o700); GLib.file_set_contents(PROFILES, JSON.stringify(st)); GLib.chmod(PROFILES, 0o600); } catch (e) { /* not saved */ } }
function hashPin(pin, salt) { return GLib.compute_checksum_for_string(GLib.ChecksumType.SHA256, salt + ":" + pin, -1); }
function screenReaderRunning() { try { const [, out] = GLib.spawn_command_line_sync("pgrep -f -i -c /linda-|orca"); return parseInt(new TextDecoder().decode(out), 10) > 0; } catch (e) { return false; } }
function fillSettings(s) {
  s = s || {};
  for (const k in DEFAULTS) if (!(k in s)) s[k] = DEFAULTS[k];
  for (const k of Object.keys(s)) if (!(k in DEFAULTS)) delete s[k];
  // Instructions are always spoken (unless the voice is off). Reading each button
  // as you move is on, unless a screen reader already does that.
  if (s.speakMenus === null) s.speakMenus = !screenReaderRunning();
  if (!NS.SassyVoice.VOICES[s.voice]) s.voice = "kristin";
  return s;
}

// ---- Speech and sound ---------------------------------------------------------------------
// The voices: voice_helper.py makes each piece with Piper, and one player plays them in order.
class Speaker {
  constructor(settings) {
    this.settings = settings; this.id = 0; this.queue = []; this.now = null; this.said = []; this.failed = 0; this.kind = "";
    if ((SILENT && !FAKE_SINK) || !Gst) return;
    try {
      this.dir = GLib.dir_make_tmp("sassy-scandal-XXXXXX");
      let argv = ["python3", GLib.build_filenamev([HERE, "voice_helper.py"]), this.dir];
      try { const c = {}; readText(GLib.build_filenamev([HERE, "natural_voices.cfg"])).split("\n").forEach(l => { const i = l.indexOf("="); if (i > 0) c[l.slice(0, i)] = l.slice(i + 1); }); if (c.helper) argv = [c.helper, this.dir, c.kristin, c.joe]; } catch (e) { /* no Piper here: eSpeak talks */ }
      this.proc = Gio.Subprocess.new(argv, Gio.SubprocessFlags.STDIN_PIPE | Gio.SubprocessFlags.STDOUT_PIPE);
      this.pipe = this.proc.get_stdin_pipe(); this.lines = new Gio.DataInputStream({ base_stream: this.proc.get_stdout_pipe() }); this.listen();
      this.pb = Gst.ElementFactory.make("playbin", null); if (FAKE_SINK) this.pb.set_property("audio-sink", Gst.ElementFactory.make("fakesink", null));
      this.bus = this.pb.get_bus(); this.bus.add_signal_watch();
      this.bus.connect("message", (_b, m) => { if (m.type === Gst.MessageType.EOS || m.type === Gst.MessageType.ERROR) { if (m.type === Gst.MessageType.ERROR) this.failed++; this.pb.set_state(Gst.State.NULL); if (this.now) this.said.push(this.now.text); if (this.said.length > 200) this.said.shift(); this.now = null; this.next(); } });
    } catch (e) { logError(e); this.pipe = null; }
  }
  listen() {
    this.lines.read_line_async(0, null, (src, res) => {
      let line = null; try { [line] = src.read_line_finish_utf8(res); } catch (e) { return; }
      if (line === null || this.closed) return;
      try { const m = JSON.parse(line); if (m.voices) this.kind = m.voices; else { const q = this.queue.find(q => q.id === m.id); if (q) { q.path = m.path; q.ready = true; this.next(); } } } catch (e) { logError(e); }
      this.listen();
    });
  }
  next() {
    if (this.now || !this.queue.length || !this.queue[0].ready) return;
    const q = this.queue.shift(); if (!q.path) { this.failed++; this.next(); return; }
    this.now = q; this.pb.set_property("uri", GLib.filename_to_uri(q.path, null)); this.pb.set_state(Gst.State.PLAYING);
  }
  send(o) { if (!this.pipe) return; try { this.pipe.write_all(new TextEncoder().encode(JSON.stringify(o) + "\n"), null); } catch (e) { this.pipe = null; } }
  // parts: a text, or a list of texts and letters ({ l: "CAT" }). rate: 165 is normal.
  say(parts, urgent, rate) {
    if (!this.pb) return; if (urgent) this.stop();
    const who = this.settings().voice;
    for (const t of NS.SassyVoice.pieces(parts)) {
      const q = { id: ++this.id, text: t.letter || t.text }; this.queue.push(q);
      if (t.letter) { q.path = GLib.build_filenamev([WWW, "letters", who, t.letter + ".wav"]); q.ready = true; }
      else if (this.pipe) this.send({ id: q.id, who: who, speed: Math.round((rate || 165) / 1.65), text: t.text }); else q.ready = true;
    }
    this.next();
  }
  stop() { if (!this.pb) return; this.queue = []; this.now = null; this.pb.set_state(Gst.State.NULL); this.send({ drop: this.id }); }
  close() { this.stop(); this.closed = true; if (this.bus) this.bus.remove_signal_watch(); if (this.pipe) try { this.pipe.close(null); } catch (e) { /* gone */ } }
}
class Audio {
  constructor(settings) {
    this.settings = settings; this.players = []; this.count = 0; this.musicBin = null; this.song = null; this.wait = 0;
    this.dir = GLib.build_filenamev([GLib.get_user_cache_dir(), "sassy-scandal", "sounds-" + NS.VERSION]);
    this.ok = Gst !== null && Gst.ElementFactory.find("playbin") !== null;
    if (this.ok) { if (SILENT) this.ok = false; try { this.maker = Gio.Subprocess.new(["gjs", GLib.build_filenamev([HERE, "makesounds.js"]), this.dir, WWW], Gio.SubprocessFlags.NONE); } catch (e) { this.maker = null; } }
  }
  path(name) { return GLib.build_filenamev([this.dir, name + ".wav"]); }
  has(name) { return GLib.file_test(this.path(name), GLib.FileTest.EXISTS); }
  bin(name, vol) {
    const pb = Gst.ElementFactory.make("playbin", null); if (!pb) return null;
    pb.set_property("uri", GLib.filename_to_uri(this.path(name), null)); pb.set_property("volume", Math.max(0, Math.min(1.5, vol))); return pb;
  }
  // A few players, used again and again. (A new one for every sound leaks open files, and after a while the app goes silent.)
  player() {
    let p = this.players.find(q => !q.busy);
    if (!p && this.players.length < 10) {
      const pb = Gst.ElementFactory.make("playbin", null); if (!pb) return null;
      p = { pb: pb, busy: false, at: 0, pan: Gst.ElementFactory.make("audiopanorama", null), bus: pb.get_bus() };
      if (p.pan) pb.set_property("audio-filter", p.pan);
      const me = p; p.bus.add_signal_watch();
      p.bus.connect("message", (_b, msg) => { if (msg.type === Gst.MessageType.EOS || msg.type === Gst.MessageType.ERROR) { me.pb.set_state(Gst.State.NULL); me.busy = false; } });
      this.players.push(p);
    }
    return p || this.players.reduce((a, b) => (a.at < b.at ? a : b));   // all are playing: take the oldest
  }
  play(name, pan, vol) {
    if (!this.ok || !this.settings.sounds || !this.has(name)) return;
    const p = this.player(); if (!p) return;
    p.pb.set_state(Gst.State.NULL); p.busy = true; p.at = ++this.count;
    p.pb.set_property("uri", GLib.filename_to_uri(this.path(name), null)); p.pb.set_property("volume", Math.max(0, Math.min(1.5, (vol === undefined ? 1 : vol) * this.settings.effectsVolume / 100)));
    if (p.pan) p.pan.set_property("panorama", Math.max(-1, Math.min(1, pan || 0)));
    p.pb.set_state(Gst.State.PLAYING);
  }
  // loud: a song the player chose to hear, not music in the background.
  music(name, loud) {
    if (!this.ok) return;
    if (this.song === name && this.musicBin) return;
    this.stopMusic(); this.song = name; this.loud = !!loud;
    if (!name || !this.settings.music) return;
    if (!this.has("music_" + name)) { if (!this.wait) this.wait = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 700, () => { this.wait = 0; const s = this.song; this.song = null; if (s) this.music(s, this.loud); return false; }); return; }
    const pb = this.bin("music_" + name, Math.max(this.settings.musicVolume, this.loud ? 80 : 0) / 100); if (!pb) return;
    const bus = pb.get_bus(); bus.add_signal_watch();
    bus.connect("message", (_b, msg) => { if (msg.type === Gst.MessageType.EOS) pb.seek_simple(Gst.Format.TIME, Gst.SeekFlags.FLUSH, 0); });
    this.musicBin = pb; this.musicBus = bus; pb.set_state(Gst.State.PLAYING);
  }
  musicVolume() { if (this.musicBin) this.musicBin.set_property("volume", this.settings.musicVolume / 100); }
  stopMusic() { if (this.musicBin) { this.musicBin.set_state(Gst.State.NULL); this.musicBus.remove_signal_watch(); this.musicBin = null; } }
  refreshMusic() { const s = this.song; this.stopMusic(); this.song = null; if (s) this.music(s, this.loud); }
  stopAll() { this.ok = false; if (this.wait) { GLib.source_remove(this.wait); this.wait = 0; } for (const p of this.players) { p.pb.set_state(Gst.State.NULL); p.bus.remove_signal_watch(); } this.players = []; this.stopMusic(); if (this.maker) this.maker.force_exit(); }
}
const FOUND_COLORS = [[1, 0.78, 0.36], [0.62, 0.88, 0.62], [0.99, 0.69, 0.82], [0.62, 0.83, 0.98], [0.85, 0.76, 0.98], [0.98, 0.9, 0.45], [0.56, 0.9, 0.85], [0.98, 0.74, 0.62]];

// ---- The window --------------------------------------------------------------------------------
class Win {
  constructor(app) {
    this.store = loadStore(); this.user = null; this.signedIn = false; this.guestSave = NS.newSave();
    this.settings = this.fresh();
    this.speaker = new Speaker(() => this.settings); this.audio = new Audio(this.settings);
    this.win = new Gtk.ApplicationWindow({ application: app, title: NAME, default_width: 1000, default_height: 780 });
    this.css = new Gtk.CssProvider();
    Gtk.StyleContext.add_provider_for_screen(Gdk.Screen.get_default(), this.css, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION);
    const outer = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL });
    this.stack = new Gtk.Stack({ vexpand: true });
    this.status = new Gtk.Label({ label: "", wrap: true, xalign: 0, margin: 8, selectable: true });
    this.status.get_style_context().add_class("status");
    outer.pack_start(this.stack, true, true, 0); outer.pack_start(this.status, false, false, 0);
    this.win.add(outer);
    this.win.connect("key-press-event", (_w, ev) => this.onKey(ev));
    this.win.connect("set-focus", (_w, widget) => this.onFocus(widget));
    this.win.connect("delete-event", () => { this.quit(); return false; });
    this.applyStyle();
    this.signInPage(true);
    this.win.show_all();
  }
  // text: words, or a list of words and letters. short: what the line at the bottom shows instead.
  say(text, urgent, short) {
    if (!text || !text.length) return;
    const plain = typeof text === "string" ? text : NS.sayText(text);
    this.status.set_text(short || plain);
    if (!this.settings.speech) { if (this.G || (this.W && !this.stay)) this.tellReader(plain); return; }
    this.speaker.say(text, urgent, this.settings.rate);
  }
  name(widget, name, desc) {
    const acc = widget.get_accessible();
    if (acc) { if (name) Atk.Object.prototype.set_name.call(acc, name); if (desc) Atk.Object.prototype.set_description.call(acc, desc); }
    if (desc) widget.set_tooltip_text(desc);
    return widget;
  }
  button(label, fn, desc, spoken) {
    const b = Gtk.Button.new_with_mnemonic(label);
    b.connect("clicked", () => { this.audio.play("click", 0, 0.5); fn(); });
    this.name(b, spoken || label.replace(/_/g, ""), desc);
    return b;
  }
  // A button whose words come from the game or the save: no mnemonic underscores.
  plain(label, fn, desc) { return this.button(label.replace(/_/g, "__"), fn, desc, label); }
  label(text, cls) { const l = new Gtk.Label({ label: text, wrap: true, xalign: 0 }); if (cls) l.get_style_context().add_class(cls); return l; }
  page(id, title, widgets, focus) {
    this.stopGame();
    const old = this.stack.get_child_by_name(id); if (old) this.stack.remove(old);
    const box = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL, spacing: 8, margin: 18 });
    box.pack_start(this.label(title, "title"), false, false, 0);
    this.readerCombo = null; this.notes = [0, 1].map(() => { const w = new Gtk.DrawingArea({ can_focus: false, height_request: 1 }); w.get_accessible().set_role(Atk.Role.LABEL); box.pack_start(w, false, false, 0); return w; });
    for (const w of widgets) if (w) box.pack_start(w, false, false, 0);
    const scroll = new Gtk.ScrolledWindow({ hscrollbar_policy: Gtk.PolicyType.NEVER }); scroll.add(box);
    this.stack.add_named(scroll, id); scroll.show_all(); this.stack.set_visible_child_name(id);
    for (const n of this.stack.get_children()) if (n !== scroll) this.stack.remove(n);
    this.pageCount = (this.pageCount || 0) + 1; this.pageId = id; this.backFn = null; this.win.set_title(title.startsWith(NAME) ? title : title + " - " + NAME);
    if (focus) { this.quiet = true; focus.grab_focus(); this.quiet = false; }
  }
  onFocus(widget) {
    if (!widget || this.quiet || !this.settings.speech || !this.settings.speakMenus) return;
    const acc = widget.get_accessible(); let text = acc ? Atk.Object.prototype.get_name.call(acc) || "" : "";
    if (widget instanceof Gtk.CheckButton) text += widget.get_active() ? ", on" : ", off";
    if (widget instanceof Gtk.Scale) text += ", " + Math.round(widget.get_value());
    if (widget instanceof Gtk.ComboBox && widget.get_active_text) text += ", " + (widget.get_active_text() || "");
    const desc = acc ? Atk.Object.prototype.get_description.call(acc) : ""; if (desc) text += ". " + desc;
    if (text) { this.audio.play("click", 0, 0.3); this.speaker.say(text, true, this.settings.rate); }
  }
  applyStyle() {
    const size = this.settings.large ? 24 : 17;
    const colors = this.settings.contrast
      ? "window, scrolledwindow, viewport, box, label { background: #000; color: #fff; } button { background: #000; color: #ff0; border: 3px solid #ff0; } button:focus { background: #ff0; color: #000; } button label { background: transparent; color: inherit; }"
      : "window, viewport { background: #fbf4fb; } button { background: #ffffff; border: 2px solid #7a2a8f; border-radius: 14px; } button:focus { background: #ffe7a3; outline: 4px solid #1c71d8; } .status { background: #f0dcf3; }";
    this.css.load_from_data(`* { font-size: ${size}px; } .title { font-size: ${size + 10}px; font-weight: bold; } button { padding: 10px; } .big { font-size: ${size + 4}px; font-weight: bold; } button.word { padding: 6px; } button.done { opacity: 0.75; } button.picked { background: ${this.settings.contrast ? "#ff0; color: #000" : "#ffb84d"}; } ${colors}`);
  }
  persist() { if (this.user) saveStore(this.store); }
  profile() { return this.user ? this.store.users[this.user] : null; }
  save() { const p = this.profile(); if (!p) return this.guestSave; p.save = NS.fixSave(p.save); return p.save; }
  entry(labelText, secret) {
    const box = new Gtk.Box({ spacing: 8 }), e = new Gtk.Entry({ visibility: !secret }), l = Gtk.Label.new_with_mnemonic(labelText);
    l.set_mnemonic_widget(e); this.name(e, labelText.replace(/_/g, "").replace(/:$/, ""));
    box.pack_start(l, false, false, 0); box.pack_start(e, true, true, 0); return [box, e];
  }
  combo(labelText, options, value, onChange) {
    const box = new Gtk.Box({ spacing: 8 }), c = new Gtk.ComboBoxText(), l = Gtk.Label.new_with_mnemonic(labelText);
    options.forEach(o => c.append_text(o)); c.set_active(value); l.set_mnemonic_widget(c); this.name(c, labelText.replace(/_/g, "").replace(/:$/, ""));
    c.connect("changed", () => onChange(c.get_active()));
    box.pack_start(l, false, false, 0); box.pack_start(c, false, false, 0); return [box, c];
  }
  // ---- pages shared with the phone and web app (pages.js)
  show(spec, here) {
    this.persist(); this.here = here;
    const text = spec.lines.map(l => { const w = this.label(l.head || l, l.head ? "big" : null); if (spec.reading) w.set_selectable(true); return w; });
    const buttons = spec.buttons.map(b => this.plain(b.label, () => this.doButton(b), b.desc));
    this.page(spec.id || here[0], spec.title, text.concat(buttons), buttons[0]);
    this.backFn = spec.back ? () => this.open(...spec.back) : spec.backAct ? () => this.job(spec.backAct) : null;
    if (spec.music !== undefined) this.audio.music(spec.music);
    this.say(spec.say, true, spec.short);
  }
  open(name, ...args) { if (name === "home") this.homePage(); else this.show(NS.PAGES[name](this.save(), ...args), [name, ...args]); }
  job(name) { if (name === "account") this.accountPage(); else if (name === "settings") this.settingsPage(); else this.signInPage(); }
  doButton(b) {
    if (b.go) this.open(...b.go); else if (b.play) this.startGame(...b.play); else if (b.game) this.startWords(...b.game); else if (b.act) this.job(b.act);
  }
  homePage(greet) { this.show(NS.PAGES.home(this.save(), this.user, greet), ["home"]); this.backFn = null; }
  // ---- sign in
  nameTaken(n, except) { return Object.keys(this.store.users).some(k => k !== except && k.toLowerCase() === n.toLowerCase()); }
  badName(n, except) { return !n ? "Please type a name first." : n === "__proto__" || n.length > 40 ? "Please choose a shorter name." : this.nameTaken(n, except) ? "There is already a player called " + n + ". Choose another name, or sign in as " + n + "." : ""; }
  problem(text, entry) { this.audio.play("wrong"); if (entry) { this.quiet = true; entry.grab_focus(); this.quiet = false; } this.note(text); }
  signInPage(first) {
    this.signedIn = false; this.user = null; this.settings = Object.assign({}, this.settings, { speech: !this.store.reader }); this.audio.music("strut");
    const names = Object.keys(this.store.users).sort((a, b) => (b === this.store.last) - (a === this.store.last) || a.localeCompare(b));
    const people = names.map(n => this.plain("Sign in as " + n, () => this.signIn(n), (this.store.users[n].salt ? "Has a password. " : "") + NS.plural(NS.totalStars(NS.fixSave(this.store.users[n].save)), "star")));
    const fresh = this.button("_Sign up: make a new player", () => this.newPlayerPage(), "Your progress and settings are saved"), how = names.length ? "Sign in with your name, sign up as a new player, or play as a guest." : "Sign up to save your progress, or play as a guest.";
    this.page("signin", "Welcome to " + NAME, [this.label(NS.WELCOME), this.label(how), ...people, fresh, this.button("Play as a _guest", () => this.useProfile(null), "Nothing is saved"), this.button("_Help", () => this.helpPage()), this.button("_Quit", () => this.quit())], people[0] || fresh);
    this.say((first ? NAME + ". " + NS.WELCOME + " " : "") + how + " Use Tab or the arrow keys to move, and Enter to choose.", !first);
  }
  signIn(name) {
    const u = this.store.users[name]; if (!u.salt) { this.useProfile(name); return; }
    const [box, e] = this.entry("_Password:", true);
    const go = () => { if (hashPin(e.get_text(), u.salt) === u.hash) this.useProfile(name); else { e.set_text(""); this.problem("That password is not right. Try again.", e); } };
    e.connect("activate", go);
    this.page("password", "Password for " + name, [box, this.button("_Sign in", go), this.button("_Back", () => this.signInPage())], e); this.backFn = () => this.signInPage();
    this.say("Type the password for " + name + ", then press Enter.", true);
  }
  newPlayerPage(keepGuest) {
    const [nb, nm] = this.entry("Your _name:"), [pb, pin] = this.entry("_Password (you can leave it empty):", true), [pb2, pin2] = this.entry("_Type the password again:", true); nm.set_max_length(40);
    const back = () => this.signedIn ? this.accountPage() : this.signInPage();
    const go = () => {
      const n = nm.get_text().trim().replace(/\s+/g, " "), err = this.badName(n);
      if (err) { this.problem(err, nm); return; }
      if (pin.get_text() !== pin2.get_text()) { this.problem("The two passwords are not the same.", pin); return; }
      const salt = pin.get_text() ? GLib.uuid_string_random() : "";
      this.store.users[n] = { salt: salt, hash: salt ? hashPin(pin.get_text(), salt) : "", settings: keepGuest ? this.settings : this.fresh(), save: keepGuest ? this.guestSave : NS.newSave() };
      this.useProfile(n, true);
    };
    for (const e of [nm, pin, pin2]) e.connect("activate", go);
    this.page("newplayer", "Sign up", [this.label("Your progress is saved on this computer only. If you forget a password, it cannot be found again."), nb, pb, pb2, this.button("_Make my player", go), this.button("_Back", back)], nm); this.backFn = back;
    this.say("Sign up. Type your name. A password is only needed if you want one. Then press Enter.", true);
  }
  changeNamePage() {
    const [nb, nm] = this.entry("New _name:"); nm.set_max_length(40); nm.set_text(this.user);
    const go = () => {
      const n = nm.get_text().trim().replace(/\s+/g, " "); if (n === this.user) { this.accountPage(); return; }
      const err = this.badName(n, this.user); if (err) { this.problem(err, nm); return; }
      this.store.users[n] = this.store.users[this.user]; delete this.store.users[this.user]; this.store.last = this.user = n; this.persist(); this.accountPage("Your name is now " + n + ".");
    };
    nm.connect("activate", go);
    this.page("rename", "Change my name", [nb, this.button("_Use this name", go), this.button("_Back", () => this.accountPage())], nm); this.backFn = () => this.accountPage();
    this.say("Type your new name, then press Enter.", true);
  }
  useProfile(name, fresh) {
    this.user = name; this.signedIn = true;
    if (name) { const u = this.store.users[name]; u.settings = fillSettings(u.settings); u.save = NS.fixSave(u.save); this.settings = u.settings; this.store.last = name; this.persist(); }
    else { this.settings = this.fresh(); this.guestSave = NS.newSave(); }
    this.audio.settings = this.settings; this.audio.refreshMusic(); this.applyStyle(); this.audio.play("hello");
    this.homePage(name ? (fresh ? "Welcome, " + name + "!" : "Welcome back, " + name + "!") : "Hello, guest! Your progress will not be saved.");
  }
  // ---- a puzzle
  startGame(level, n) {
    this.stopGame();
    const G = new NS.Game(level, n, { save: this.save(), sass: this.settings.sass, places: this.settings.places });
    // The picture of the letters. Two tiny things above it take the keyboard focus: with the app's own voice the
    // focus stays on one of them, and for a screen reader it hops between the two, so each letter is read (braille too).
    const da = new Gtk.DrawingArea({ width_request: 540, height_request: 560, hexpand: true });
    da.add_events(Gdk.EventMask.BUTTON_PRESS_MASK | Gdk.EventMask.BUTTON_RELEASE_MASK | Gdk.EventMask.BUTTON_MOTION_MASK);
    da.connect("draw", (_w, cr) => { this.drawGrid(cr); cr.$dispose(); return false; });
    da.connect("button-press-event", (_w, ev) => { const c = this.cellAt(ev); if (c && this.G) { this.toGrid(); this.drag = { from: c, to: c }; this.area.queue_draw(); } return true; });
    da.connect("motion-notify-event", (_w, ev) => { const c = this.cellAt(ev); if (c && this.drag) { this.drag.to = c; this.area.queue_draw(); } return true; });
    da.connect("button-release-event", () => { const d = this.drag; this.drag = null; if (!d || !this.G) return true;
      if (d.from[0] === d.to[0] && d.from[1] === d.to[1]) { this.G.r = d.to[0]; this.G.c = d.to[1]; this.run(this.G.mark()); } else this.run(this.G.choose(...d.from, ...d.to, true)); return true; });
    this.spots = [0, 1].map(i => { const w = new Gtk.DrawingArea({ can_focus: i === 0, height_request: 1 }); w.get_accessible().set_role(Atk.Role.LABEL); w.connect("focus-in-event", () => { da.queue_draw(); return false; }); w.connect("focus-out-event", () => { da.queue_draw(); return false; }); return w; });
    this.name(this.spots[0], "Letters, " + G.p.size + " by " + G.p.size); this.spot = 0;
    const left = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL, hexpand: true }); for (const w of this.spots) left.pack_start(w, false, false, 0); left.pack_start(da, false, false, 0);
    const words = new Gtk.Grid({ row_spacing: 6, column_spacing: 6, column_homogeneous: true }); words.get_accessible().set_role(Atk.Role.PANEL); this.name(words, "Words to look for");
    this.wordButtons = G.p.words.map((w, i) => {
      const b = new Gtk.Button({ hexpand: true }), l = new Gtk.Label({ label: w.show, wrap: true }); b.add(l); b._text = l; b._w = w; b.connect("clicked", () => { if (this.G) this.run(this.G.hint(w)); });
      b.get_style_context().add_class("word"); words.attach(b, i % 2, Math.floor(i / 2), 1, 1); return b;
    });
    const right = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL, spacing: 8, width_request: 300 });
    this.leftLabel = this.label("", "big"); right.pack_start(this.leftLabel, false, false, 0); right.pack_start(words, false, false, 0);
    for (const b of [this.button("_Hint", () => this.run(this.G.hint()), "Key 8"), this.button("How to _play", () => this.keysHelp(), "Key 9"), this.button("_Leave the puzzle", () => this.leaveGame(), "Escape. What you found is kept")]) right.pack_start(b, false, false, 0);
    const row = new Gtk.Box({ spacing: 16 }); row.pack_start(left, true, true, 0); row.pack_start(right, false, false, 0);
    this.page("play", G.title(), [this.label("Theme: " + G.p.about + ". " + NS.LEVELS[level].how), row]);
    this.backFn = () => this.leaveGame(); this.area = da; this.drag = null; this.G = G; this.audio.music(null);
    this.persist(); this.quiet = true; this.spots[0].grab_focus(); this.quiet = false; this.refresh(); this.run(G.intro());
  }
  toGrid() { if (!this.spots.includes(this.win.get_focus())) { this.quiet = true; this.spots[this.spot].grab_focus(); this.quiet = false; } }
  // For a screen reader: put the words on the other spot, and go there.
  // A short message on a page of buttons. With a screen reader it takes the focus for a moment, so that it is read; Tab goes on.
  note(text) {
    this.say(text, true); if (this.settings.speech || this.G || this.W) return;
    const [a, b] = this.notes; this.notes = [b, a]; this.name(a, text); a.set_can_focus(true); this.quiet = true; a.grab_focus(); this.quiet = false; b.set_can_focus(false);
  }
  tellReader(text) {
    const old = this.spots[this.spot]; this.spot = 1 - this.spot; const now = this.spots[this.spot];
    this.name(now, text); now.set_can_focus(true); this.quiet = true; now.grab_focus(); this.quiet = false; old.set_can_focus(false);
  }
  run(evs) {
    let first = true;
    for (const e of evs) { if (e.sound) this.audio.play(e.sound, e.pan); if (e.say) { this.say(e.say, first, e.short); first = false; } }
    this.refresh();
    const G = this.G; if (G && G.over && !this.ending) { this.ending = true; this.persist(); GLib.timeout_add(GLib.PRIORITY_DEFAULT, 2200, () => { if (this.G === G) this.resultPage(G); return false; }); }
  }
  refresh() {
    const G = this.G; if (!G) return; const n = G.left().length;
    this.leftLabel.set_text(n ? NS.plural(n, "word") + " to find" : "All found!");
    for (const b of this.wordButtons) {
      const f = !!G.found[b._w.w]; if (b._done === f) continue; b._done = f;
      if (f) { b._text.set_markup("<s>" + b._w.show + "</s>"); b.get_style_context().add_class("done"); }
      this.name(b, b._w.show + (f ? ", found" : ""), f ? null : "Press for a hint"); if (f) b.set_tooltip_text("Found");
    }
    this.area.queue_draw();
  }
  geometry() { const w = this.area.get_allocated_width(), h = this.area.get_allocated_height(), n = this.G.p.size, s = Math.floor((Math.min(w, h) - 16) / n); return { s: s, x: Math.floor((w - s * n) / 2), y: 8 }; }
  cellAt(ev) { if (!this.G) return null; const [, x, y] = ev.get_coords(), g = this.geometry(), c = Math.floor((x - g.x) / g.s), r = Math.floor((y - g.y) / g.s), n = this.G.p.size; return r >= 0 && c >= 0 && r < n && c < n ? [r, c] : null; }
  drawGrid(cr) {
    const G = this.G; if (!G) return; const g = this.geometry(), s = g.s, n = G.p.size, hc = this.settings.contrast, at = (r, c) => [g.x + (c + 0.5) * s, g.y + (r + 0.5) * s];
    const pill = (r0, c0, r1, c1, color, line) => {   // a rounded band over a word
      const [x0, y0] = at(r0, c0), [x1, y1] = at(r1, c1), a = Math.atan2(y1 - y0, x1 - x0), q = s * 0.4; cr.newSubPath(); cr.arc(x1, y1, q, a - Math.PI / 2, a + Math.PI / 2); cr.arc(x0, y0, q, a + Math.PI / 2, a + Math.PI * 1.5); cr.closePath();
      cr.setSourceRGBA(...color); if (line) { cr.setLineWidth(line); cr.stroke(); } else cr.fill(); };
    cr.setSourceRGB(...(hc ? [0, 0, 0] : [1, 1, 1])); cr.rectangle(g.x - 6, g.y - 6, s * n + 12, s * n + 12); cr.fillPreserve(); cr.setSourceRGB(...(hc ? [1, 1, 0] : [0.48, 0.16, 0.56])); cr.setLineWidth(3); cr.stroke();
    G.p.words.forEach((w, i) => { if (G.found[w.w]) pill(w.r, w.c, w.r + w.dr * (w.w.length - 1), w.c + w.dc * (w.w.length - 1), hc ? [0.35, 0.9, 1, 1] : [...FOUND_COLORS[i % 8], 0.8], hc ? 3 : 0); });
    const band = G.band(this.drag); if (band) pill(...band, hc ? [1, 1, 0, 1] : [0.85, 0.1, 0.5, 1], 4);
    const focus = this.spots.includes(this.win.get_focus()), [cx, cy] = at(G.r, G.c);
    if (focus) { cr.setSourceRGB(...(hc ? [1, 1, 0] : [0.11, 0.44, 0.85])); cr.rectangle(cx - s / 2 + 2, cy - s / 2 + 2, s - 4, s - 4); if (hc) cr.fill(); else { cr.setLineWidth(4); cr.stroke(); } }
    cr.selectFontFace("Sans", 0, 1); cr.setFontSize(s * 0.56);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const t = G.p.grid[r][c], e = cr.textExtents(t), [x, y] = at(r, c), on = focus && hc && r === G.r && c === G.c; cr.setSourceRGB(...(on ? [0, 0, 0] : hc ? [1, 1, 1] : [0.16, 0.06, 0.2])); cr.moveTo(x - e.width / 2 - e.xBearing, y + s * 0.2); cr.showText(t); }
  }
  // ---- a word or trivia game
  startWords(id, level, n) {
    this.stopGame();
    const W = new NS.WordGame(id, level, { save: this.save(), sass: this.settings.sass, n: n });
    this.spots = [0, 1].map(() => { const w = new Gtk.DrawingArea({ can_focus: false, height_request: 1 }); w.get_accessible().set_role(Atk.Role.LABEL); return w; }); this.spot = 0;
    this.wStatus = this.label(""); this.wPrompt = this.label("", "big"); this.wLines = this.label(""); this.wGrid = new Gtk.Grid({ row_spacing: 8, column_spacing: 8, column_homogeneous: true });
    const [box, e] = this.entry("Your _guess:"); this.wEntry = e; this.wBox = new Gtk.Box({ spacing: 8 }); this.wBox.pack_start(box, true, true, 0);
    const go = () => { const t = e.get_text(); e.set_text(""); if (this.W) this.runWords(this.W.guess(t)); }; e.connect("activate", go); this.wBox.pack_start(this.button("_Guess", go), false, false, 0);
    const row = new Gtk.Box({ spacing: 8 });
    for (const b of [this.button("_Repeat", () => this.runWords([{ say: this.W.tell() }]), "Key R"), W.hintable ? this.button("_Hint", () => this.runWords(this.W.hint()), "Key H") : null, this.button("_Leave the game", () => this.leaveWords(), "Escape")]) if (b) row.pack_start(b, false, false, 0);
    this.page("words", W.title, [this.wStatus, this.wPrompt, this.wLines, ...this.spots, this.wGrid, this.wBox, row]);
    this.backFn = () => this.leaveWords(); this.W = W; this.wBtns = []; this.cardAt = 0; this.audio.music(null); this.refreshWords(); this.runWords(W.intro());
  }
  leaveWords() { const w = this.W; this.stopGame(); if (w) this.open("gamelevel", w.id, w.level); else this.open("games"); }
  runWords(evs) {
    const W = this.W; if (!W) return; let first = true;
    if (W.over) { for (const e of evs) if (e.sound) this.audio.play(e.sound); this.persist(); this.show(NS.gameResult(this.save(), W, !!this.user), ["result"]); return; }
    const on = this.wBtns.indexOf(this.win.get_focus()); if (on >= 0) this.cardAt = on;
    this.refreshWords(); const f = this.win.get_focus(); this.stay = !!(f && f._b && f._b.toggle) || f === this.wEntry && !W.lines.length;
    for (const e of evs) { if (e.sound) this.audio.play(e.sound, e.pan); if (e.say) { this.say(e.say, first); first = false; } }
  }
  refreshWords() {
    const W = this.W; this.wStatus.set_text(W.status()); this.wPrompt.set_text(W.prompt); this.wLines.set_text(W.lines.join("\n")); this.wLines.set_visible(W.lines.length > 0);
    const old = this.wBtns, f = this.win.get_focus(), had = f && f._b ? f._b.id : null; let focus = null;
    if (old.length === W.buttons.length && old.every((w, i) => w._b.id === W.buttons[i].id && (w._b.card || w._b.label === W.buttons[i].label))) old.forEach((w, i) => { w._b = W.buttons[i]; this.paintCard(w); });
    else {
      for (const w of old) this.wGrid.remove(w); const many = W.buttons.some(b => b.toggle), cards = W.buttons.some(b => b.card), cols = cards ? 4 : many ? W.size : 1;
      this.wBtns = W.buttons.map((b, i) => {
        const w = b.toggle ? new Gtk.ToggleButton({ hexpand: true, height_request: 50 }) : new Gtk.Button({ hexpand: true, height_request: b.card ? 58 : -1 }), l = new Gtk.Label({ label: b.card ? b.show : b.label, wrap: true }); w.add(l); w._text = l; w._b = b; this.name(w, b.label); this.paintCard(w);
        w.connect("clicked", () => { if (this.W && !this.painting) this.runWords(this.W.press(w._b.id)); });
        this.wGrid.attach(w, b.toggle || cards ? i % cols : 0, b.toggle || cards ? Math.floor(i / cols) : 100, b.toggle || cards ? 1 : cols, 1); if (!many && !cards) this.wGrid.child_set_property(w, "top-attach", i); return w;
      });
      this.wGrid.show_all(); focus = this.wBtns.find(w => w._b.id === had) || this.wBtns[0];
    }
    this.wBox.set_visible(W.entry); if (W.entry) focus = this.wEntry;
    if (focus && focus !== this.win.get_focus()) { this.quiet = true; focus.grab_focus(); this.quiet = false; }
  }
  paintCard(w) {
    const B = w._b; if (B.card) {   // a flipped card changes in place, so that the focus stays on it
      if (w._text.get_text() !== B.show) { w._text.set_text(B.show); this.name(w, B.label); } const c = w.get_style_context(); for (const [n, on] of [["picked", B.up], ["done", B.done]]) if (on) c.add_class(n); else c.remove_class(n); return;
    }
    if (!B.toggle) return; this.painting = true; w.set_active(!!w._b.on); this.painting = false; const c = w.get_style_context(); if (w._b.on) c.add_class("picked"); else c.remove_class("picked"); w._text.set_text(w._b.label + (w._b.on ? " (picked)" : "")); }
  wordKey(name) {   // a key in a word game; true if it was used
    const W = this.W, k = name.replace(/^KP_/, "").toLowerCase(); if (this.win.get_focus() === this.wEntry) return false;
    // Cards: the arrows go to the card next to this one. With a screen reader the result is read from a spot, and the arrows go on from the card.
    const cards = W.buttons.length && W.buttons[0].card, here = this.win.get_focus(), spot = this.spots.includes(here), at = spot ? this.cardAt : this.wBtns.indexOf(here), m = { up: -4, down: 4, left: -1, right: 1 }[k];
    if (cards && at >= 0) {
      if (m) { const to = at + m; if (to >= 0 && to < this.wBtns.length && (Math.abs(m) === 4 || Math.floor(to / 4) === Math.floor(at / 4))) { this.cardAt = to; this.wBtns[to].grab_focus(); } else { this.audio.play("bump"); this.say({ up: "Top row.", down: "Bottom row.", left: "Left edge.", right: "Right edge." }[k], true); } return true; }
      if (spot && /^(space|return|enter)$/.test(k)) { this.runWords(W.press(W.buttons[at].id)); return true; }
    }
    if (k === "r") this.runWords([{ say: W.tell() }]); else if (k === "h") this.runWords(W.hint()); else if (k === "c" && W.id === "clique") this.runWords(W.press("check")); else if (k === "n") this.runWords(W.press("next"));
    else if (/^[1-9]$/.test(k)) { const b = W.buttons[k - 1]; if (b) this.runWords(W.press(b.id)); } else return false;
    return true;
  }
  stopGame() { this.W = null; const G = this.G; if (G) { G.pause(); this.G = null; } this.ending = false; this.drag = null; }
  resultPage(G) { this.persist(); this.show(NS.resultSpec(this.save(), G, !!this.user), ["result"]); }
  leaveGame() { const G = this.G; this.stopGame(); this.open("level", G.level); }
  keysHelp() { this.toGrid(); this.say(NS.HELP_KEYS.join(" "), true, "Reading the keys. Press Escape to leave the puzzle, or any other key to go on."); }
  // The word list: W opens it, the arrows go from word to word, W or Escape goes back to the letters.
  // With the app's voice off the screen reader reads the word that has the focus.
  inWords() { return !!this.G && !this.G.over && this.wordButtons.includes(this.win.get_focus()); }
  toWord(w, open) {
    const ev = this.G.look(open ? null : w), b = this.wordButtons.find(x => x._w === w); this.quiet = true; b.grab_focus(); this.quiet = false;
    if (this.settings.speech) this.run(ev); else this.status.set_text(NS.sayText(ev[0].say));
  }
  leaveWordList() { const ev = this.G.go(this.G.r, this.G.c, true); this.toGrid(); this.run(ev); }
  wordListKey(k) {   // true if it was used
    if (k === "w") { this.leaveWordList(); return true; }
    const to = { Down: 1, Right: 1, Up: -1, Left: -1, Home: "first", End: "last" }[k]; if (!to) return false;
    const w = this.G.nextWord(this.win.get_focus()._w, to); if (w) this.toWord(w);
    else { const t = to > 0 ? "Last word." : "First word."; this.audio.play("bump"); if (this.settings.speech) this.say(t, true); else this.status.set_text(t); }
    return true;
  }
  key(name, shift) {   // a key in a puzzle; true if it was used
    const G = this.G, k = name.replace(/^KP_/, ""), m = { Up: [-1, 0], Down: [1, 0], Left: [0, -1], Right: [0, 1] }[k], isW = k.toLowerCase() === "w"; let ev = null;
    if (G.over && isW) return true;
    if (this.inWords() && this.wordListKey(isW ? (shift ? "" : "w") : k)) return true;
    if (m) ev = G.move(...m);
    else if (/^(space|Return|Enter)$/.test(k)) { if (!this.spots.includes(this.win.get_focus())) return false; ev = G.mark(); }
    else if (k === "Home") ev = G.go(G.r, 0); else if (k === "End") ev = G.go(G.r, G.p.size - 1);
    else if (k === "Page_Up" || k === "Prior") ev = G.go(0, G.c); else if (k === "Page_Down" || k === "Next") ev = G.go(G.p.size - 1, G.c);
    else if (k === "BackSpace") ev = G.cancel();
    else if (k === "9") { this.keysHelp(); return true; }
    else if (/^[0-8]$/.test(k)) ev = [() => G.spell(), () => G.line("row"), () => G.line("column"), () => G.line("down"), () => G.line("up"), () => G.around(), () => G.where(), () => G.list(), () => G.hint()][+k]();
    else if (isW && !shift) { this.toWord(G.left()[0], true); return true; }
    else if (/^[a-zA-Z]$/.test(k)) ev = G.jump(k, shift);
    if (!ev) return false;
    if (G.over) return true;
    this.toGrid(); this.run(ev); return true;
  }
  // ---- account, settings, help
  accountPage(note) {
    const items = []; let text;
    if (this.user) {
      text = "You are signed in as " + this.user + ". Your progress saves by itself.";
      items.push(this.button("_Save now", () => { this.persist(); this.audio.play("saved"); this.note("Saved!"); }), this.button("Change my _name", () => this.changeNamePage()), this.button("_Change my password", () => this.passwordPage()), this.button("S_witch player", () => this.signInPage()), this.button("_Make a new player", () => this.newPlayerPage()));
    } else {
      text = "You are playing as a guest, so nothing is saved yet. Make a player to keep your progress.";
      items.push(this.button("_Make a player and keep my progress", () => this.newPlayerPage(true)), this.button("Sign _in", () => this.signInPage()));
    }
    items.push(this.button("_Back", () => this.homePage()));
    this.page("account", "Sign in and save progress", [this.label(text), ...items], items[0]); this.backFn = () => this.homePage();
    if (note && !this.settings.speech) this.note(note); else this.say((note ? note + " " : "") + "Sign in and save progress. " + text, true);
  }
  passwordPage() {
    const u = this.store.users[this.user];
    const [ob, old] = this.entry("_Old password:", true), [pb, pin] = this.entry("_New password (empty for none):", true), [pb2, pin2] = this.entry("_Type the new password again:", true);
    const ok = this.button("C_hange password", () => {
      if (u.salt && hashPin(old.get_text(), u.salt) !== u.hash) { this.audio.play("wrong"); this.say("The old password is not right.", true); return; }
      if (pin.get_text() !== pin2.get_text()) { this.audio.play("wrong"); this.say("The two new passwords are not the same.", true); return; }
      u.salt = pin.get_text() ? GLib.uuid_string_random() : ""; u.hash = u.salt ? hashPin(pin.get_text(), u.salt) : "";
      saveStore(this.store); this.accountPage(u.salt ? "Your new password is saved." : "Your password is removed.");
    });
    this.page("password2", "Change my password", (u.salt ? [ob] : []).concat([pb, pb2, ok, this.button("_Back", () => this.accountPage())]), u.salt ? old : pin); this.backFn = () => this.accountPage();
    this.say("Change your password. " + (u.salt ? "Type your old password first." : "Type a new password, twice."), true);
  }
  settingsPage() {
    const st = this.settings;
    const check = (label, key, after) => { const c = Gtk.CheckButton.new_with_mnemonic(label); c.set_active(!!st[key]); this.name(c, label.replace(/_/g, "")); c.connect("toggled", () => { st[key] = c.get_active(); this.persist(); if (after) after(); this.audio.play("click"); }); return c; };
    const scale = (label, key, lo, hi, after) => { const box = new Gtk.Box({ spacing: 8 }), sc = Gtk.Scale.new_with_range(Gtk.Orientation.HORIZONTAL, lo, hi, 5); sc.set_value(st[key]); sc.set_hexpand(true);
      const l = Gtk.Label.new_with_mnemonic(label); l.set_mnemonic_widget(sc); this.name(sc, label.replace(/_/g, "").replace(/:$/, ""));
      sc.connect("value-changed", () => { st[key] = Math.round(sc.get_value()); this.persist(); if (after) after(); }); box.pack_start(l, false, false, 0); box.pack_start(sc, true, true, 0); return box; };
    const who = Object.keys(NS.SassyVoice.VOICES), [vbox] = this.combo("Piper v_oice:", who.map(k => NS.SassyVoice.VOICES[k]), who.indexOf(st.voice), v => { st.voice = who[v]; this.persist(); this.say("Hello, my name is " + NS.SassyVoice.VOICES[st.voice].split(",")[0] + ". I will read to you.", true); });
    const [rbox, rc] = this.combo("Who _reads to me:", ["The Piper voice in this app", "My screen reader"], st.speech ? 0 : 1, v => this.setReader(v === 1));
    this.page("settings", "Settings", [rbox, vbox, scale("Piper voice s_peed:", "rate", 90, 300), check("Read _buttons aloud as I move", "speakMenus"), check("_Sassy comments", "sass"), check("Say the r_ow and column with every letter", "places"),
      check("Sound _effects", "sounds"), scale("Effects _volume:", "effectsVolume", 0, 100), check("_Music", "music", () => this.audio.refreshMusic()), scale("M_usic volume:", "musicVolume", 0, 100, () => this.audio.musicVolume()),
      check("_Large text", "large", () => this.applyStyle()), check("_High contrast", "contrast", () => this.applyStyle()),
      this.label(this.user ? "Settings are saved for " + this.user + "." : "You are a guest: only who reads to you is remembered. Sign in to save all settings."), this.button("S_ign in and save progress", () => this.accountPage()), this.button("_Back", () => this.homePage())], rc); this.readerCombo = rc; this.backFn = () => this.homePage();
    this.say("Settings. First: who reads to you, the Piper voice or your screen reader. Then sassy comments, sounds, music and text size. Press Escape when you are done.", true);
  }
  helpPage() { this.show(NS.PAGES.help(this.save(), !this.signedIn), ["help"]); }
  // Who reads: the Piper voice in the app, or the screen reader. Remembered for the sign in page, guests and new players too.
  setReader(on) {
    const st = this.settings; if (on !== st.speech) return; st.speech = !on; this.store.reader = on; saveStore(this.store); if (this.readerCombo) this.readerCombo.set_active(on ? 1 : 0);
    if (!on) { this.say("The Piper voice reads to you now.", true); return; }
    const t = "Your screen reader reads to you now. The Piper voice is off. Press F2 to bring it back." + (screenReaderRunning() ? "" : " I did not find a screen reader that is running."); this.speaker.stop(); this.speaker.say(t, true, st.rate); this.status.set_text(t);
  }
  fresh() { return fillSettings({ speech: !this.store.reader }); }
  // ---- keys
  keyName(ev) { return Gdk.keyval_name(ev.get_keyval()[1]) || ""; }
  onKey(ev) {
    const name = this.keyName(ev), st = this.settings;
    if (name === "F1") { if (this.pageId !== "help") this.helpPage(); return true; }
    if (name === "F2") { this.setReader(st.speech); return true; }
    if (name === "F3") { st.sounds = !st.sounds; this.persist(); this.say(st.sounds ? "Sound effects on." : "Sound effects off.", true); return true; }
    if (name === "F4") { st.music = !st.music; this.persist(); this.audio.refreshMusic(); this.say(st.music ? "Music on." : "Music off.", true); return true; }
    if (name === "Escape") {
      this.speaker.stop(); if (this.inWords()) { this.leaveWordList(); return true; } if (this.backFn) this.backFn();
      return true;
    }
    if (this.win.get_focus() instanceof Gtk.Entry) return false;
    if (this.pageId === "words" && this.W && !(ev.get_state()[1] & (Gdk.ModifierType.CONTROL_MASK | Gdk.ModifierType.MOD1_MASK))) return this.wordKey(name);
    if (this.pageId === "play" && this.G) {
      const state = ev.get_state()[1]; if (state & (Gdk.ModifierType.CONTROL_MASK | Gdk.ModifierType.MOD1_MASK)) return false;
      return this.key(name, !!(state & Gdk.ModifierType.SHIFT_MASK));
    }
    return false;
  }
  quit() { this.stopGame(); this.audio.stopAll(); this.speaker.close(); this.persist(); this.win.destroy(); }
}

// A check for tests, on a hidden screen: open every kind of page, play puzzles, then quit.
function selfTest(w) {
  const fail = m => { printerr("SELFTEST FAIL " + m); System.exit(3); }, part = GLib.getenv("SASSY_SCANDAL_SELFTEST"), shots = GLib.getenv("SASSY_SCANDAL_SHOTS");
  const settle = () => { while (Gtk.events_pending()) Gtk.main_iteration(); }; let n = 0;
  const shot = name => { if (!shots) return; for (let i = 0; i < 12; i++) { settle(); GLib.usleep(25000); } const d = w.win.get_window(); Gdk.pixbuf_get_from_window(d, 0, 0, d.get_width(), d.get_height()).savev(shots + "/" + name + ".png", "png", [], []); };
  const focusName = () => Atk.Object.prototype.get_name.call(w.win.get_focus().get_accessible());
  try {
    w.useProfile(null);
    if (part === "pages") {
      const seen = new Set(), todo = [["home"]], count = {};
      while (todo.length) {
        const go = todo.pop(), id = JSON.stringify(go); if (seen.has(id)) continue; seen.add(id); count[go[0]] = (count[go[0]] || 0) + 1; if (count[go[0]] > 3) continue;
        w.open(...go); settle(); n++; for (const b of NS.PAGES[go[0]](w.save(), ...go.slice(1)).buttons) if (b.go) todo.push(b.go);
      }
      for (const k in NS.PAGES) if (!count[k]) fail("page never opened: " + k);
      w.homePage(); shot("home"); w.open("level", "easy"); shot("level"); w.open("topics"); shot("topics"); w.helpPage(); shot("help");
    } else if (part === "play") {
      for (const l of ["easy", "medium", "hard", "challenging"]) {
        w.startGame(l, 7); settle(); const G = w.G;
        for (const k of ["Right", "Down", "Left", "Up", "Up", "End", "Page_Down", "Home", "Page_Up", "e", "E", "1", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "0", "space", "BackSpace"]) if (!w.key(k, k === "E") && k !== "Up") fail("key " + k);
        const ws = G.left(); ws.slice(0, -1).forEach((v, i) => { w.toGrid(); if (i % 2) w.run(G.choose(v.r, v.c, v.r + v.dr * (v.w.length - 1), v.c + v.dc * (v.w.length - 1), true)); else { G.r = v.r; G.c = v.c; w.key("space"); for (let j = 1; j < v.w.length; j++) { if (v.dr) w.key(v.dr > 0 ? "Down" : "Up"); if (v.dc) w.key(v.dc > 0 ? "Right" : "Left"); } w.key("Return"); } if (!G.found[v.w]) fail("not found " + v.w); });
        w.key("Right"); G.start = { r: 2, c: 2 }; shot(l); if (l === "medium") { w.settings.contrast = true; w.applyStyle(); w.area.queue_draw(); shot("contrast"); w.settings.contrast = false; w.applyStyle(); }
        // With the app's voice off every letter goes to the screen reader, by the focus.
        w.settings.speech = false; G.start = null; G.r = 3; G.c = 3; w.key("Right"); if (focusName() !== G.letter()) fail("reader letter: " + focusName()); w.key("Down"); if (focusName() !== G.letter()) fail("reader letter 2"); w.key("1"); if (!focusName().startsWith("Row 5. ")) fail("reader row: " + focusName()); w.settings.speech = true;
        // The word list, with the app's voice and with a screen reader.
        for (const v of [true, false]) {
          w.settings.speech = v; w.toGrid(); const two = G.left().length > 1, on = () => w.win.get_focus()._w; w.key("w"); if (on() !== G.left()[0] || !w.status.get_text().startsWith("Words to look for, ")) fail("word list");
          if (!v && !focusName().startsWith(G.left()[0].show)) fail("reader on the word list: " + focusName());
          const at = G.r * 100 + G.c; w.key("Down"); if (on() !== G.left()[two ? 1 : 0]) fail("next word"); w.key("End"); w.key("Down"); if (on() !== G.left()[G.left().length - 1] || w.status.get_text() !== "Last word.") fail("last word"); w.key("Home"); if (on() !== G.left()[0]) fail("first word");
          w.key("w"); if (!w.spots.includes(w.win.get_focus()) || G.r * 100 + G.c !== at) fail("back to the letters"); if (!v && !focusName().startsWith(G.letter())) fail("reader back on the letters: " + focusName());
          w.key("W", true); if (!w.spots.includes(w.win.get_focus())) fail("Shift and W"); w.key("w"); w.key("e"); if (!w.spots.includes(w.win.get_focus())) fail("a letter leaves the list");
        }
        w.settings.speech = true;
        const last = ws[ws.length - 1]; w.wordButtons.find(b => b._w === last).grab_focus(); for (let i = 0; i < 3; i++) w.run(G.hint(last)); if (!G.over) fail("not over"); settle();
        w.resultPage(G); settle(); if (w.save().done[l][7].s !== 1 && l !== "easy") { if (w.save().done[l][7].s !== 2) fail("stars"); } if (l === "easy") shot("result"); n++;
      }
      for (const g of NS.WORD_GAMES) for (const l of ["easy", "medium", "hard", "challenging"]) {
        w.startWords(g.id, l); settle(); const W = w.W; let snapped = 0;
        for (let i = 0; !W.over; i++) {
          if (i > 300) fail("game never ends " + g.id); if (w.wBtns.length !== W.buttons.length) fail("buttons " + g.id); if (i === 1 || (g.id === "clique" && i === 2)) { if (l === "medium") shot("g_" + g.id); }
          if (W.entry) { if (w.win.get_focus() !== w.wEntry) fail("number field has no focus"); w.wEntry.set_text(String(i % 2 ? W.card.n : 1)); w.wEntry.activate(); }
          else if (g.id === "clique" && !W.warm && W.phase !== "told") { const q = W.groups.find(x => !x.done); for (const c of q.words) { const b = w.wBtns.find(x => x._b.id === "w" + c); b.grab_focus(); b.clicked(); if (!w.wBtns.find(x => x._b.id === "w" + c).get_active()) fail("card not picked"); } if (l === "medium" && !snapped++) shot("g_clique"); w.wordKey("c"); }
          else if (W.phase === "told") { const f = w.win.get_focus(); if (!f || !f._b || f._b.id !== "next") fail("Next has no focus in " + g.id); if (i % 2) f.clicked(); else w.wordKey("n"); }
          else if (g.id === "match") {   // one miss, and then every pair, with the arrows and the buttons
            const d = W.deck, a = d.findIndex(x => !x.done), b = d.findIndex((x, j) => j > a && (i ? x.word === d[a].word : x.word !== d[a].word)), text = j => w.wBtns[j]._text.get_text();
            w.wBtns[0].grab_focus(); let p = 0; while (p + 4 <= a) { w.wordKey("Down"); p += 4; } while (p < a) { w.wordKey("Right"); p++; } if (w.win.get_focus() !== w.wBtns[a]) fail("arrows on cards");
            w.wBtns[a].clicked(); if (!text(a).startsWith(d[a].word) || w.win.get_focus() !== w.wBtns[a]) fail("card not flipped"); w.wBtns[b].grab_focus(); w.wBtns[b].clicked(); if (W.phase !== "told" && !text(b).startsWith(d[b].word)) fail("second card");
            if (l === "medium" && i === 3) { w.wBtns[d.findIndex(x => !x.done)].clicked(); shot("g_match"); w.wBtns[d.findIndex(x => !x.done && !x.up)].clicked(); }
          }
          else if (g.id === "first" && !W.warm) { const k = W.buttons.findIndex(b => b.e === W.order[W.put.length]); if (i % 2) w.wordKey(String(k + 1)); else w.wBtns[k].clicked(); }
          else w.wordKey("1"); settle();
        }
        if (w.pageId !== "result") fail("no result"); if (g.id === "fib" && l === "easy") shot("g_result"); n++;
      }
      w.settings.speech = false; w.startWords("match", "easy"); w.wBtns[1].grab_focus(); w.wBtns[1].clicked(); if (!focusName().includes("Card 2, " + w.W.deck[1].word)) fail("reader on cards: " + focusName()); w.wordKey("Down"); if (w.win.get_focus() !== w.wBtns[5]) fail("arrows after the reader"); w.wBtns[5].clicked(); if (!/match/.test(focusName())) fail("reader on the second card: " + focusName()); w.settings.speech = true; w.leaveWords();
      w.settings.speech = false; w.startWords("saying", "medium"); while (w.W.phase !== "told") w.wordKey("1"); if (!focusName().includes("belong to the theme")) fail("reader in the theme round: " + focusName()); w.wordKey("n"); w.wordKey("2"); if (!focusName().includes(" means ")) fail("reader in word games: " + focusName()); w.settings.speech = true; w.leaveWords(); if (w.pageId !== "gamelevel") fail("leave words");
      w.startGame("easy", 9); const v = w.G.left()[0]; w.run(w.G.choose(v.r, v.c, v.r + v.dr * (v.w.length - 1), v.c + v.dc * (v.w.length - 1))); w.leaveGame(); if (w.pageId !== "level") fail("leave"); w.startGame("easy", 9); if (!w.G.again) fail("started puzzle not kept"); w.key("w"); if (w.win.get_focus()._w !== w.G.left()[0]) fail("found words are not in the list"); w.key("w"); w.leaveGame();
    } else {
      w.accountPage(); w.settingsPage(); shot("settings"); if (!w.settings.speech) fail("Piper is not on at first"); w.readerCombo.set_active(1); if (w.settings.speech || !loadStore().reader) fail("screen reader not chosen"); w.useProfile(null); if (w.settings.speech) fail("the choice is not kept for a guest"); w.newPlayerPage(); w.problem("Please type a name first.", null); if (focusName() !== "Please type a name first.") fail("reader does not get messages: " + focusName()); w.signInPage(); if (w.settings.speech) fail("sign in page talks over the reader"); w.useProfile(null); w.settingsPage(); w.setReader(false); if (w.readerCombo.get_active() !== 0 || !w.settings.speech || loadStore().reader) fail("Piper not chosen"); shot("settings"); w.helpPage(); w.newPlayerPage(true); w.signInPage(); shot("signin");
      // A real player with a password, saved and read back.
      w.store.users["Test Person"] = { salt: "s", hash: hashPin("pw", "s"), settings: {}, save: NS.newSave() }; w.signInPage(); w.signIn("Test Person"); w.useProfile("Test Person"); w.startGame("easy", 1); while (!w.G.over) { const v = w.G.left()[0]; w.G.choose(v.r, v.c, v.r + v.dr * (v.w.length - 1), v.c + v.dc * (v.w.length - 1)); } w.resultPage(w.G); w.changeNamePage(); w.passwordPage(); w.accountPage();
      const back = loadStore().users["Test Person"]; if (!back || back.save.done.easy[1].s !== 3) fail("not saved"); n = 8;
    }
    print("SELFTEST OK " + part + " " + n);
    w.quit();
  } catch (e) { fail(e + "\n" + e.stack); }
}
// A second check: the real voices and letters, played into nowhere.
function voiceTest(w) {
  const sp = w.speaker, t0 = () => GLib.get_monotonic_time() / 1000, began = t0(); let step = 0, t = 0, letter = 0;
  GLib.timeout_add(GLib.PRIORITY_DEFAULT, 10, () => {
    const fail = m => { print("VOICE FAILED " + m + " said " + JSON.stringify(sp.said)); w.quit(); return false; };
    if (t0() - began > 45000) return fail("too slow, step " + step);
    if (step === 0 && sp.kind) { if (sp.kind !== "natural") return fail("not Piper"); w.settings.voice = "joe"; sp.said = []; sp.say(["Row 3.", { l: "CAT" }, "Joe reads a whole sentence after the letters."], true); step = 1; }
    else if (step === 1 && sp.said.length === 5) { if (sp.said.join("|") !== "Row 3!|c|a|t|Joe reads a whole sentence after the letters.") return fail("wrong order"); w.settings.voice = "kristin"; sp.said = []; for (let i = 0; i < 60; i++) sp.say([{ l: "B" }, "Row " + i + ", column 2."], true); t = t0(); sp.say([{ l: "Q" }], true); step = 2; }
    else if (step === 2 && sp.said.includes("q")) { letter = t0() - t; if (sp.said.length > 3) return fail("old lines were not dropped"); sp.said = []; w.settings.speech = true; w.useProfile(null); w.startGame("easy", 1); step = 3; }
    else if (step === 3 && sp.said.length && !sp.queue.length && !sp.now) { if (sp.failed) return fail(sp.failed + " pieces failed"); print("VOICE OK Piper, both voices, a letter starts and ends in " + Math.round(letter) + " ms; intro: " + sp.said.join(" / ")); w.quit(); return false; }
    return true;
  });
}
const app = new Gtk.Application({ application_id: APP_ID, flags: Gio.ApplicationFlags.FLAGS_NONE });
let main = null;
app.connect("activate", () => {
  if (main) { main.win.present(); return; }
  main = new Win(app);
  if (GLib.getenv("SASSY_SCANDAL_VOICETEST")) voiceTest(main);
  if (GLib.getenv("SASSY_SCANDAL_SELFTEST")) GLib.timeout_add(GLib.PRIORITY_DEFAULT, 500, () => { selfTest(main); return false; });
});
app.run([System.programInvocationName].concat(ARGV));
