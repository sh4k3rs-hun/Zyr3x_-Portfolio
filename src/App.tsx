/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Gamepad2,
  Server,
  MessageSquare,
  Youtube,
  Mail,
  ChevronRight,
  ArrowRight,
  Search,
  X,
  Copy,
  Check,
  Music2,
  Star,
  Settings2,
  Puzzle,
  Layers,
  User,
  GraduationCap,
  Swords,
  Send,
  Sprout,
  Boxes,
  Mountain,
  Skull,
  Heart,
} from 'lucide-react';

const EMAIL = 'zyrexwastaken@gmail.com';
const DISCORD_USER = '@zyr3xyt.exe';
const DISCORD_SERVER = 'https://discord.gg/yzTTAeNArf';
const YOUTUBE = 'https://youtube.com/@zyr3xyt07';
const TIKTOK = 'https://www.tiktok.com/@zyr3xyt.exe';
const gmailCompose = (subject = '', body = '') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}` +
  (subject ? `&su=${encodeURIComponent(subject)}` : '') +
  (body ? `&body=${encodeURIComponent(body)}` : '');

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const skills = [
  { label: 'Server Development', desc: 'Building and running complete Minecraft servers and networks from scratch.', icon: Server },
  { label: 'Plugin Config Editing', desc: 'Tuning plugin configs so every feature behaves exactly how the server needs.', icon: Settings2 },
  { label: 'Plugin Editing', desc: 'Customizing plugins to add new mechanics and tailor them to each server.', icon: Puzzle },
  { label: 'Gamemode Design', desc: 'Designing fun, balanced gamemodes, from Lifesteal to Skyblock and PvP.', icon: Layers },
];

const gamemodes = [
  { label: 'Lifesteal', icon: Heart },
  { label: 'Survival', icon: Sprout },
  { label: 'Skyblock', icon: Mountain },
  { label: 'OneBlock', icon: Boxes },
  { label: 'PvP', icon: Swords },
  { label: 'BoxPvP', icon: Gamepad2 },
  { label: 'Prison', icon: Server },
  { label: 'SquidGame', icon: Skull },
];

const featured = [
  { title: 'HiveMC', desc: 'Full network with 5+ gamemodes: PvP, Survival, Lifesteal, Skyblock, OneBlock.', tags: ['PvP', 'Survival', 'Lifesteal', 'Skyblock', 'OneBlock'], featured: true },
  { title: 'HungerMC', desc: 'A Lifesteal server built to be fun with friends.', tags: ['Lifesteal'] },
  { title: 'HungerMC S2', desc: 'The second season of HungerMC, with more features.', tags: ['Lifesteal', 'Season 2'] },
  { title: 'RevengeMC', desc: 'A shop-based Survival SMP.', tags: ['Survival', 'Shop'] },
  { title: 'FruitsMC', desc: 'A custom Lifesteal SMP.', tags: ['Lifesteal', 'Custom'] },
  { title: 'BlockNet', desc: 'A custom server with a wide variety of gamemodes.', tags: ['Multi-gamemode', 'Custom'] },
  { title: 'ArcFlux', desc: 'A multi gamemode network: PvP, BoxPvP, Lifesteal, Survival, Prison, SquidGame.', tags: ['PvP', 'BoxPvP', 'Lifesteal', 'Survival', 'Prison', 'SquidGame'] },
];

// EcoMC was listed twice in the source info (#40 and #44); it is kept once, under Survival.
const serverGroups = [
  {
    category: 'Lifesteal',
    servers: [
      'PandaMC', 'PandaMC S2', 'SharkMC', 'OreoMC', 'BerryMC', 'JerryMC', 'LapataSMP', 'RuinMC',
      'RiftMC', 'FrostMC', 'ReaperMC', 'HellcoreMC', 'DoomXMC', 'ShadowMC', 'NightfallMC',
      'BloodlustMC', 'HemoraMC', 'SoulStealMC', 'CrimsonMC', 'BloodCore', 'NetherBlood', 'FatalMC',
      'LastMC', 'LostMC', 'FastMC', 'CrazyMC', 'KillerMC', 'HitManMC',
    ],
  },
  {
    category: 'Survival',
    servers: [
      'TerraMC', 'Wildora', 'EdenMC', 'CultivationMC', 'AxoraMC', 'HackerMC', 'RiceMC', 'FloatMC',
      'ForgeSMP', 'VelourMC', 'ColorMC', 'EcoMC',
    ],
  },
  {
    category: 'PvP / BoxPvP / Others',
    servers: [
      'HavocMC', 'WarMC', 'VeltrixMC', 'ZyroxMC', 'ZyperMC', 'VampireMC', 'WarriorMC', 'PowerNexMC',
      'AzadSMP',
    ],
  },
];

const totalMore = serverGroups.reduce((n, g) => n + g.servers.length, 0);

const stats = [
  { value: '55+', label: 'Servers Worked On', icon: Server },
  { value: '5+', label: 'Gamemodes on HiveMC', icon: Gamepad2 },
  { value: '7', label: 'Featured Projects', icon: Star },
  { value: '4', label: 'Core Skills', icon: Layers },
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

function SectionHead({ eyebrow, title, center = false }: { eyebrow: string; title: string; center?: boolean }) {
  return (
    <div className={center ? 'text-center' : ''}>
      <div className="text-xs font-semibold tracking-[0.2em] text-lime-400 uppercase">{eyebrow}</div>
      <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 font-display mt-2">{title}</h2>
    </div>
  );
}

export default function App() {
  const [showServers, setShowServers] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(key);
    setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
  };

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return serverGroups
      .map((g) => ({ ...g, servers: g.servers.filter((s) => s.toLowerCase().includes(q)) }))
      .filter((g) => g.servers.length > 0);
  }, [query]);
  const matchCount = filteredGroups.reduce((n, g) => n + g.servers.length, 0);

  useEffect(() => {
    if (!showServers) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShowServers(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [showServers]);

  const openServers = () => {
    setQuery('');
    setShowServers(true);
  };

  const sendForm = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`;
    window.open(gmailCompose(`Portfolio message from ${form.name || 'a visitor'}`, body), '_blank', 'noreferrer');
  };

  const btnPrimary =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-lime-400 text-zinc-950 text-sm font-bold tracking-wide uppercase hover:bg-lime-300 transition-colors shadow-[0_0_24px_rgba(163,230,53,0.25)]';
  const btnOutline =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-lime-400/60 text-lime-400 text-sm font-bold tracking-wide uppercase hover:bg-lime-400/10 transition-colors';
  const socialBtn =
    'w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-lime-400 hover:border-lime-400/60 transition-colors';
  const inputCls =
    'w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-lime-400/60';

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-lime-400/30">
      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5">
            <img src="/logo.jpg" alt="Zyr3xYT_ logo" className="w-8 h-8 rounded-lg object-cover ring-1 ring-lime-400/60" />
            <span className="font-display font-bold text-lg text-zinc-100">
              Zyr3x<span className="text-lime-400">YT_</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-xs font-semibold tracking-widest uppercase text-zinc-400 hover:text-lime-400 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <a href={gmailCompose()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-lime-400/60 text-lime-400 text-xs font-bold tracking-widest uppercase hover:bg-lime-400/10 transition-colors">
            Contact Me <Send className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden pt-16">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[60%] rounded-full bg-lime-500/10 blur-[140px]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[50%] rounded-full bg-lime-500/5 blur-[140px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-6 order-2 md:order-1">
            <pre className="hidden lg:block text-[11px] leading-5 text-zinc-600 font-mono select-none">
{`const developer = {
  name: 'Zyr3xYT_',
  role: 'Server Developer',
  student: true,
  gamemodes: ['Lifesteal', 'Survival',
    'Skyblock', 'OneBlock', 'PvP'],
};`}
            </pre>
            <div className="text-lg text-zinc-300">👋 Hello, I'm</div>
            <h1 className="text-5xl md:text-6xl font-bold text-zinc-100 font-display tracking-tight break-words">
              Zyr3x<span className="text-lime-400">YT_</span>
            </h1>
            <div className="text-sm md:text-base font-semibold tracking-[0.25em] text-zinc-100 uppercase">
              Minecraft Server Developer <span className="text-lime-400">| Student</span>
            </div>
            <p className="text-zinc-400 max-w-md leading-relaxed">
              Student developer specializing in Minecraft server development, plugin configuration, and plugin
              customization, with experience on 55+ servers across Lifesteal, Survival, Skyblock, OneBlock, PvP and more.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className={btnPrimary}>
                View My Work <ArrowRight className="w-4 h-4" />
              </a>
              <a href={gmailCompose()} target="_blank" rel="noreferrer" className={btnOutline}>
                Contact Me <Mail className="w-4 h-4" />
              </a>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">Find me on</span>
              <a href={DISCORD_SERVER} target="_blank" rel="noreferrer" aria-label="Discord server" className={socialBtn}><MessageSquare className="w-4 h-4" /></a>
              <a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube" className={socialBtn}><Youtube className="w-4 h-4" /></a>
              <a href={TIKTOK} target="_blank" rel="noreferrer" aria-label="TikTok" className={socialBtn}><Music2 className="w-4 h-4" /></a>
            </div>
          </motion.div>

          {/* Logo in place of the photo */}
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative order-1 md:order-2 flex justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              <div className="absolute -right-4 top-6 w-40 h-[110%] bg-lime-400 -skew-x-12 rounded-sm opacity-90" />
              <div className="absolute -inset-3 rounded-full border border-lime-400/30" />
              <img
                src="/logo.jpg"
                alt="Zyr3xYT_ logo"
                className="relative w-full h-full object-cover rounded-3xl border border-lime-400/40 shadow-[0_0_60px_rgba(163,230,53,0.25)]"
              />
              <div className="absolute -right-2 -bottom-4 sm:right-[-1.5rem] bg-zinc-950/90 border border-lime-400/50 rounded-lg px-4 py-3 backdrop-blur">
                <div className="text-3xl font-bold text-zinc-100 font-display">55<span className="text-lime-400">+</span></div>
                <div className="text-[10px] tracking-widest text-zinc-400 uppercase">Servers worked on</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-y border-zinc-900 bg-zinc-950">
        <motion.div {...fade} className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-lime-400 uppercase">About Me</div>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 font-display leading-tight">
              A student developer who loves building Minecraft servers.
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              I work on server setup, plugin configuration and plugin customization, and I design gamemodes that are
              fun to play. HiveMC alone runs 5+ gamemodes on one network.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { icon: User, k: 'Name', v: 'Zyr3xYT_' },
              { icon: GraduationCap, k: 'Status', v: 'Student' },
              { icon: Server, k: 'Experience', v: '55+ servers' },
              { icon: Gamepad2, k: 'Role', v: 'Server Developer' },
            ].map(({ icon: Icon, k, v }) => (
              <div key={k} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500">{k}</div>
                  <div className="text-sm font-medium text-zinc-100">{v}</div>
                </div>
              </div>
            ))}
            {/* Email + Discord with copy buttons */}
            {[
              { key: 'email', icon: Mail, k: 'Email', v: EMAIL },
              { key: 'discord', icon: MessageSquare, k: 'Discord', v: DISCORD_USER },
            ].map(({ key, icon: Icon, k, v }) => (
              <div key={key} className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-zinc-500">{k}</div>
                  <div className="text-sm font-medium text-zinc-100 truncate">{v}</div>
                </div>
                <button
                  onClick={() => copy(key, v)}
                  aria-label={`Copy ${k}`}
                  className="shrink-0 p-2 rounded-lg border border-zinc-800 hover:border-lime-400/60 hover:text-lime-400 transition-colors"
                >
                  {copied === key ? <Check className="w-4 h-4 text-lime-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20 space-y-10">
        <motion.div {...fade}><SectionHead center eyebrow="What I Do" title="My Skills" /></motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.label} {...fade} transition={{ duration: 0.5, delay: i * 0.08 }} className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/60 hover:border-lime-400/40 transition-colors">
                <div className="w-11 h-11 rounded-lg border border-lime-400/40 flex items-center justify-center text-lime-400 mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-zinc-100 mb-2">{s.label}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Gamemodes (tech stack row) */}
      <section className="border-y border-zinc-900">
        <motion.div {...fade} className="max-w-6xl mx-auto px-6 py-10">
          <div className="text-xs font-semibold tracking-[0.2em] text-lime-400 uppercase mb-6">Gamemodes</div>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {gamemodes.map(({ label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-zinc-400 hover:text-lime-400 transition-colors">
                <Icon className="w-8 h-8" />
                <span className="text-xs">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20 space-y-10">
        <motion.div {...fade} className="flex items-end justify-between gap-4">
          <SectionHead eyebrow="Featured Projects" title="Selected Work" />
          <button onClick={openServers} className="hidden sm:inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-lime-400 hover:text-lime-300 transition-colors">
            50+ more servers <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((p, i) => (
            <motion.div
              key={p.title}
              {...fade}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`group rounded-xl overflow-hidden border transition-colors ${
                p.featured
                  ? 'md:col-span-2 lg:col-span-3 border-lime-400/40 bg-gradient-to-br from-lime-900/20 to-zinc-900/60'
                  : 'border-zinc-800/60 bg-zinc-900/50 hover:border-lime-400/40'
              }`}
            >
              <div className={`${p.featured ? 'h-28' : 'h-24'} bg-gradient-to-br from-lime-500/20 via-zinc-900 to-zinc-950 flex items-center justify-center border-b border-zinc-800/60`}>
                <span className="text-3xl font-bold font-display text-lime-400/90 tracking-tight">{p.title}</span>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-zinc-100">{p.title}</h3>
                  {p.featured && <span className="text-[10px] font-bold tracking-widest uppercase text-lime-400 bg-lime-400/10 px-2.5 py-1 rounded-full">Featured</span>}
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-zinc-800/80 text-zinc-300">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          {...fade}
          onClick={openServers}
          className="group w-full p-6 rounded-xl bg-zinc-900/40 border border-dashed border-lime-400/40 hover:border-lime-400 hover:bg-lime-400/5 transition-colors flex items-center justify-between text-left"
        >
          <div>
            <h3 className="text-xl font-bold text-zinc-100">50+ more servers</h3>
            <p className="text-sm text-zinc-400 mt-1">View the full list of {totalMore} servers, with search.</p>
          </div>
          <ChevronRight className="w-6 h-6 text-lime-400 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </section>

      {/* Stats bar */}
      <section className="border-y border-zinc-900 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label, icon: Icon }) => (
            <motion.div key={label} {...fade} className="flex items-center gap-4 justify-center">
              <Icon className="w-9 h-9 text-lime-400 shrink-0" />
              <div>
                <div className="text-3xl font-bold text-zinc-100 font-display">{value}</div>
                <div className="text-xs text-zinc-400">{label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        <motion.div {...fade} className="space-y-6">
          <SectionHead eyebrow="Let's Work Together" title="Get In Touch" />
          <p className="text-zinc-400 leading-relaxed max-w-md">
            Need a server built, plugins configured or a gamemode designed? Send me a message.
          </p>
          <div className="space-y-4">
            {[
              { key: 'email', icon: Mail, v: EMAIL },
              { key: 'discord', icon: MessageSquare, v: DISCORD_USER },
            ].map(({ key, icon: Icon, v }) => (
              <div key={key} className="flex items-center justify-between gap-3 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/60">
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className="w-5 h-5 text-lime-400 shrink-0" />
                  <span className="text-zinc-200 truncate">{v}</span>
                </div>
                <button onClick={() => copy(`c-${key}`, v)} aria-label={`Copy ${key}`} className="shrink-0 p-2 rounded-lg border border-zinc-700 hover:border-lime-400/60 hover:text-lime-400 transition-colors">
                  {copied === `c-${key}` ? <Check className="w-4 h-4 text-lime-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
            <a href={DISCORD_SERVER} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-lime-400 hover:text-lime-300">
              Join my Discord server <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        <motion.form {...fade} onSubmit={sendForm} className="space-y-4">
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Name" className={inputCls} />
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Your Email" className={inputCls} />
          <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Your Message" className={inputCls} />
          <button type="submit" className={`${btnPrimary} w-full`}>
            Send Message <Send className="w-4 h-4" />
          </button>
          <p className="text-xs text-zinc-500">Opens a Gmail compose window addressed to me.</p>
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 py-10 grid sm:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img src="/logo.jpg" alt="" className="w-8 h-8 rounded-lg object-cover ring-1 ring-lime-400/60" />
              <span className="font-display font-bold text-lg text-zinc-100">Zyr3x<span className="text-lime-400">YT_</span></span>
            </div>
            <p className="text-sm text-zinc-500">Building Minecraft servers, one gamemode at a time.</p>
          </div>
          <div>
            <div className="text-xs font-semibold tracking-widest text-zinc-100 uppercase mb-3">Quick Links</div>
            <ul className="space-y-2 text-sm text-zinc-400">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} className="hover:text-lime-400 transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold tracking-widest text-zinc-100 uppercase mb-3">Follow Me</div>
            <div className="flex gap-3">
              <a href={DISCORD_SERVER} target="_blank" rel="noreferrer" aria-label="Discord server" className={socialBtn}><MessageSquare className="w-4 h-4" /></a>
              <a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube" className={socialBtn}><Youtube className="w-4 h-4" /></a>
              <a href={TIKTOK} target="_blank" rel="noreferrer" aria-label="TikTok" className={socialBtn}><Music2 className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-900 py-5 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} Zyr3xYT_. All rights reserved.
        </div>
      </footer>

      {/* Full server list modal */}
      <AnimatePresence>
        {showServers && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowServers(false)}
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="All servers"
              className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl"
            >
              <div className="flex items-center justify-between p-5 border-b border-zinc-800">
                <h3 className="text-xl font-bold text-zinc-100 font-display">
                  More servers <span className="text-lime-400">({totalMore})</span>
                </h3>
                <button onClick={() => setShowServers(false)} aria-label="Close" className="p-2 rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-zinc-100 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 pb-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search servers..." className={`${inputCls} pl-11`} />
                </div>
                {query && <p className="text-xs text-zinc-500 mt-2">{matchCount} result{matchCount === 1 ? '' : 's'}</p>}
              </div>
              <div className="overflow-y-auto p-5 pt-2 space-y-6">
                {filteredGroups.length === 0 && <p className="text-center text-zinc-500 py-10">No servers match "{query}".</p>}
                {filteredGroups.map((g) => (
                  <div key={g.category}>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-lime-400 mb-3">{g.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {g.servers.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-full text-sm bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-lime-400/50 hover:text-lime-400 transition-colors">{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
