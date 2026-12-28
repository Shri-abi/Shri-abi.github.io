import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/* ---------- Content: one summary per project and role ---------- */
const EXPERIENCE = [
  { h: 'Cybersecurity Analyst Intern', m: 'KGS Technology Group / Remote / Nov. 2026 to Present', r: 'Investigates Cortex XDR and FortiEDR alerts, maps them to MITRE ATT&CK, and tests access control.', s: 'Investigates alerts in Palo Alto Cortex XDR and FortiEDR: rates severity, traces each threat to the affected device and its source, and maps it to MITRE ATT&CK. Finds and helps fix weaknesses using firewall vulnerability scans and Cortex XDR identity and cloud security. Also set the security requirements for an employee phishing simulation portal, wrote the security rule book it is built to, and created the test scenarios that check its login, user roles, and access control.' },
  { h: 'Graduate Research Assistant, AI Security', m: 'UT Dallas / Dallas, TX / Jan. 2026 to Oct. 2026', r: 'Got a robot AI past its safety monitor in 97% of simulated trials, then traced the root cause.', s: 'Studied how robots that run on AI models can be attacked through their sensors. Built a Python framework that ran 1,400 simulated trials of GPS and IMU spoofing across 7 test conditions. GPS spoofing hidden in normal sensor noise got a robot AI (NVIDIA GR00T N1.6) past its safety monitor in 97% of trials, while random noise of the same strength managed only 42.5%. The root cause was that the monitor trusted GPS alone. A stricter threshold cut noise-only bypasses below 1%, but the attack still worked 95% of the time. The work was published as a first-author demo paper at USENIX VehicleSec 2026.' },
  { h: 'IoT Intern', m: 'Techvolt Software / Coimbatore, India / Jun. 2023 to Jul. 2023', r: 'Two-factor access control on a smart lock, and spoofing protection for a traffic light override.', s: 'Worked on access control for connected devices. A smart door lock needed both a PIN and a registered RFID card, locked out and sounded an alarm on repeated PIN guesses, avoided plaintext credentials, and logged every entry. An emergency traffic light override was protected against spoofing with a vehicle ID allowlist and a secret key in each message.' }
];
const PROJECTS = [
  { h: 'SIEM Lab', m: 'Python, Kafka, Redis, PostgreSQL, FastAPI', r: 'Simulated events checked against live threat feeds, with alerts on a dashboard.', link: 'https://github.com/Shri-abi/siem-lab', s: 'A small SIEM built to learn how the parts fit together. Simulated events stream through Kafka, get checked against live threat feeds, and are stored in PostgreSQL, where a match becomes an alert. An Isolation Forest flags unusual events, and FastAPI serves the results to a dashboard. It also connects to a personal AI assistant that reports new alerts.' },
  { h: 'Aimbot Detection Reanalysis', m: 'Python, PyTorch, NumPy, SciPy / Ongoing', r: 'Cut honest games wrongly flagged from 14 to 1 of 30 in development tests.', link: 'https://github.com/Shri-abi/anti-cheat-aimbot-reanalysis', s: 'A study of why aimbot detectors flag honest players. A detector with a 1% false positive rate per shot still flags 14 of 30 honest games if any one shot counts. Scoring whole games cut that to 1 of 30 in development tests and caught all 33 scripted aimbots, but few of the AI-based ones. In 2 of 3 data collections the honest games always came first, so a model could learn play order instead of cheating.' },
  { h: 'LLM Threat Shield', m: 'Python, FastAPI, JavaScript, Presidio, Ollama / Two-person project', r: 'Checks risky pages and files, and removes personal data before logging.', link: 'https://github.com/Shri-abi/malware-analysis-and-pii-prevention-in-webapplication', s: 'A Chrome extension and local Python backend that score webpages and files for risk. Wrote most of the FastAPI backend and part of the extension, including static malware checks (SHA-256, entropy, suspicious strings) and a prototype fuzzy hash to catch modified files. It flags suspicious URLs and invalid TLS certificates and redacts personal data before anything is logged or sent to the language model. A local Llama 3.2 model, run through Ollama, explains each alert in plain language.' },
  { h: 'Blockchain Hash Algorithm Security Analysis', m: 'C, Cryptographic Hashing, Benchmarking', s: 'A study of how hash algorithms keep blockchain data tamper-evident, since changing any block breaks the chain. Benchmarks written in C measured cycles per byte, throughput, and hash rate on several desktop systems, to find which algorithms balance security and speed best for blockchains shared across many network nodes.' },
  { h: 'Zero-Trust Perimeter Defense Lab', m: 'Cisco IOS, Palo Alto NGFW, CIS, NIST CSF', s: 'A lab network built on zero-trust principles, where internal traffic is not trusted by default. It was built with Cisco IOS and Palo Alto NGFW and checked against CIS and NIST CSF.' },
  { h: 'GenAI Compliance Assessment for FinTech', m: 'GLBA, CCPA, NIST AI RMF, ISO 27001', s: 'A review of how financial technology companies use generative AI, measured against GLBA, CCPA, NIST AI RMF, and ISO 27001. It identified compliance gaps and ended with a roadmap for reducing the risks.' }
];
const AREAS = ['Alert investigation', 'Threat analysis', 'Vulnerability scanning', 'Access control testing', 'AI security', 'Malware analysis', 'Digital forensics'];
const TIMELINE = [
  { d: 'Nov. 2026 to Present', h: 'Cybersecurity Analyst Intern', m: 'KGS Technology Group', x: .47, y: .14, open: ['x', 0] },
  { d: 'Jan. 2026 to Oct. 2026', h: 'Graduate Research Assistant, AI Security', m: 'UT Dallas', x: .71, y: .29, open: ['x', 1] },
  { d: 'Aug. 2024 to May 2026', h: 'M.S., Cybersecurity, Technology & Policy', m: 'UT Dallas', x: .42, y: .44 },
  { d: 'Jun. to Jul. 2023', h: 'IoT Intern', m: 'Techvolt Software', x: .69, y: .59, open: ['x', 2] },
  { d: 'Nov. 2020 to May 2024', h: 'B.E., Electronics & Communication Engineering', m: 'R.M.K. Engineering College', x: .40, y: .74 }
];
const RESEARCH = [
  ['Sensor-Based Jailbreak Attacks Against Safety Policies in Physical AI Systems', 'Demo paper, USENIX VehicleSec 2026. Published Aug. 2026. First author.'],
  ['Research paper reviews', 'Reviewed research papers on SIEM, fileless malware, and phishing domain generation.'],
  ['Certifications', 'CompTIA Security+. Course: Cisco Introduction to Networks.']
];
const SKILLS = [
  { h: 'Detection and Security Operations', m: 'Cortex XDR, FortiEDR, SIEM, Log Analysis, MITRE ATT&CK', u: [['x', 0], ['p', 0]], s: 'Investigates Cortex XDR and FortiEDR alerts, finds the affected device and source, and maps each threat to MITRE ATT&CK. Built a SIEM lab with Kafka, Redis, and PostgreSQL to learn how detection pipelines work from the inside.' },
  { h: 'Vulnerability and Access Control Testing', m: 'Vulnerability Scans, Security Requirements, User Roles', u: [['x', 0], ['x', 2]], s: 'Finds and helps fix weaknesses using firewall vulnerability scans and Cortex XDR identity and cloud security. Writes security requirements and test scenarios for login, user roles, and access control.' },
  { h: 'AI Security', m: 'Sensor Spoofing, Jailbreak Attacks, NVIDIA GR00T', u: [['x', 1], ['r']], s: 'Tested GPS and IMU spoofing against an AI-controlled robot in simulation, measured how often each attack got past the safety monitor, and traced the root cause.' },
  { h: 'Threat Analysis', m: 'Static Malware Analysis, Entropy Checks, Ghidra', u: [['p', 2]], s: 'Wrote static malware checks using SHA-256 hashes, entropy, and suspicious strings, plus a prototype fuzzy hash to catch modified files. Tested the API with malformed inputs and scanned the code with Bandit and Ruff.' },
  { h: 'Digital Forensics', m: 'Autopsy, FTK Imager, Wireshark', s: 'Completed forensics labs in file recovery and in Windows, Linux, memory, mobile, and network forensics. Also solved MetaCTF challenges in web exploitation, reconnaissance, reverse engineering, and forensics, and competed in the 48-hour TexSAW 2025.' },
  { h: 'Programming and Systems', m: 'Python, SQL, Bash, JavaScript, C, FastAPI, PyTorch, Docker', u: [['x', 1], ['p', 0], ['p', 1], ['p', 2], ['p', 3]], s: 'Python is the main language, used for the attack framework, SIEM Lab, the aimbot study, and LLM Threat Shield, with FastAPI for the backends. C was used for the hash algorithm benchmarks.' },
  { h: 'Network Security and Compliance', m: 'Cisco IOS, Palo Alto NGFW, NIST CSF, CIS, ISO 27001', u: [['p', 4], ['p', 5]], s: 'Built a zero-trust lab network with Cisco IOS and Palo Alto NGFW and checked it against CIS and NIST CSF. Reviewed generative AI use in financial technology against GLBA, CCPA, NIST AI RMF, and ISO 27001.' }
];
const CONTACT = [
  ['Email', 'AT', '<a href="mailto:shriabi52@gmail.com">shriabi52@gmail.com</a>'],
  ['LinkedIn', 'IN', '<a href="https://linkedin.com/in/shriabijithmohanraj">linkedin.com/in/shriabijithmohanraj</a>'],
  ['GitHub', 'GH', '<a href="https://github.com/Shri-abi">github.com/Shri-abi</a>']
];
const SCHOLAR_URL = 'https://scholar.google.com/citations?user=JabqAHAAAAAJ&hl=en';
if (SCHOLAR_URL) CONTACT.push(['Scholar', 'GS', `<a href="${SCHOLAR_URL.replace(/&/g, '&amp;')}">Google Scholar profile</a>`]);
/* Contact logos drawn as particles. GitHub, LinkedIn and Google Scholar outlines: Simple Icons (CC0). */
const ICONS = {
  GH: { d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' },
  IN: { d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
  GS: { d: 'M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z' },
  AT: { stroke: ['M2.2 4.6h19.6v14.8H2.2z', 'M2.6 5.4l9.4 7.4 9.4-7.4'] }
};
function iconPts(ic) { const N = 120, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.scale(N / 24, N / 24); x.fillStyle = x.strokeStyle = '#fff'; if (ic.d) x.fill(new Path2D(ic.d)); else { x.lineWidth = 1.9; x.lineJoin = 'round'; ic.stroke.forEach((s) => x.stroke(new Path2D(s))); } const a = x.getImageData(0, 0, N, N).data, out = []; for (let y = 0; y < N; y++) for (let X = 0; X < N; X++) if (a[(y * N + X) * 4 + 3] > 128) out.push([X / N - .5, .5 - y / N]); return out; }
const ICON_PTS = Object.fromEntries(Object.entries(ICONS).map(([k, v]) => [k, iconPts(v)]));
const METRICS = [['97%', 'safety monitor bypassed'], ['1,400', 'simulated attack trials'], ['14 to 1', 'honest games flagged, of 30'], ['SHA-256', 'static analysis checks'], ['XDR + EDR', 'alerts investigated'], ['Security+', 'CompTIA certified'], ['ATT&CK', 'threats mapped']];

/* ---------- Page ---------- */
const $ = (s) => document.querySelector(s), params = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const itemBtn = (d, onOpen, i) => { const b = el('button', 'row'); b.type = 'button'; b.dataset.explore = '1'; const txt = el('span', 'row-txt'); txt.append(el('strong', '', d.h), el('span', 'row-meta', d.m)); if (d.r) txt.append(el('span', 'row-res', d.r)); b.append(el('span', 'row-no', '0' + (i + 1)), txt, el('span', 'row-plus')); b.addEventListener('click', () => onOpen(b)); return b; };
EXPERIENCE.forEach((d, i) => $('#xp').append(itemBtn({ h: d.h, m: d.m, r: d.r }, (b) => openPanel('Experience', EXPERIENCE[i], b), i)));
AREAS.forEach((a) => $('#areas').append(el('li', '', a)));
let project = 0;
PROJECTS.forEach((d, i) => { const b = itemBtn({ h: d.h, m: d.m, r: d.r }, (n) => { setProject(i); openPanel('Project', PROJECTS[i], n); }, i); b.addEventListener('pointerenter', () => setProject(i)); b.addEventListener('focus', () => setProject(i)); $('#pf').append(b); });
TIMELINE.forEach((e) => { const li = el('li'); li.style.left = (e.x * 100) + '%'; li.style.top = (e.y * 100) + '%'; const t = el('time', '', e.d); let title; if (e.open) { title = el('button', '', e.h); title.type = 'button'; title.dataset.explore = '1'; title.addEventListener('click', () => openPanel('Experience', EXPERIENCE[e.open[1]], title)); } else title = el('strong', '', e.h); li.append(t, title, el('span', '', e.m)); $('#tl').append(li); });
RESEARCH.forEach((r) => { const d = el('article', 'item'); d.append(el('strong', '', r[0]), el('span', '', r[1])); $('#pub').append(d); });
SKILLS.forEach((d, i) => $('#sk').append(itemBtn({ h: d.h, m: d.m }, (b) => openPanel('Skill', SKILLS[i], b), i)));
const LENSES = [
  { t: 'Detection', n: 'XDR + EDR', u: 'alerts traced and mapped to MITRE ATT&CK', p: 'Investigating Cortex XDR and FortiEDR alerts and tracing each threat to the affected device.', a: 4.8 },
  { t: 'Threat Analysis', n: 'SHA-256', u: 'hashing, entropy, and suspicious string checks', p: 'Checking suspicious files with static analysis, without running them.', a: 2.7 },
  { t: 'AI Security', n: '97%', u: 'of simulated trials got past the safety monitor', p: 'Testing how AI-controlled robots behave when their sensors are fed false data.', a: .6 }
];
let lens = 0, lensAuto = !reduced, lensAt = performance.now();
function setLens(i, user) { lens = i; lensAt = performance.now(); document.querySelectorAll('.lens-tabs').forEach((box) => { [...box.children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); }); const d = LENSES[i]; document.querySelectorAll('.lens-body').forEach((b) => { b.classList.remove('in'); void b.offsetWidth; b.classList.add('in'); b.querySelector('.lens-stat').textContent = d.n; b.querySelector('.lens-unit').textContent = d.u; b.querySelector('.lens-text').textContent = d.p; if (user) b.setAttribute('aria-live', 'polite'); }); state.lensP = 1; }
document.querySelectorAll('.lens-tabs').forEach((box) => LENSES.forEach((d, i) => { const b = el('button', 'lens-tab', d.t); b.type = 'button'; b.addEventListener('click', () => { lensAuto = false; setLens(i, true); }); b.addEventListener('pointerenter', () => { if (matchMedia('(hover:hover)').matches) { lensAuto = false; if (lens !== i) setLens(i, true); } }); box.append(b); }));
let tab = 0;
const drawTabs = () => { const box = $('#tabs'); box.replaceChildren(); CONTACT.forEach((c, i) => { const b = el('button', 'btn', c[0]); b.type = 'button'; b.setAttribute('aria-pressed', String(i === tab)); b.addEventListener('click', () => { tab = i; drawTabs(); retarget(true); }); box.append(b); }); $('#contact-line').innerHTML = CONTACT[tab][2]; };

const state = { lensP: 0, boost: 0, hoverEl: null, rockHit: false, night: 1, nightS: 1, c: 0, pf: 0, panel: false, px: -1e5, py: -1e5, hasMouse: false, mx: 0, my: 0 };
setLens(0, false);
document.querySelectorAll('.resume-btn').forEach((a) => { a.hidden = true; });
fetch('assets/resume.pdf', { method: 'HEAD' }).then((r) => { if (r.ok) document.querySelectorAll('.resume-btn').forEach((a) => { a.hidden = false; }); }).catch(() => {});

let lastFocus = null, scrambleT = 0, scrambleText = '';
const GL = '<>/\\|[]{}#%&+=*01';
const PAPER = { h: 'Sensor-Based Jailbreak Attacks Against Safety Policies in Physical AI Systems', m: 'USENIX VehicleSec 2026 demo paper / Aug. 2026 / First author', s: 'Robots that run on AI models depend on their sensors to understand the world around them. This paper shows that false GPS readings hidden in normal sensor noise got a simulated robot arm past its safety monitor in 97% of trials, which takes jailbreak attacks beyond text prompts and into physical sensors. The monitor relied only on GPS, so spoofing that one input was enough. First author, from attack design and experiments to writing the paper.', link: 'https://www.usenix.org/node/322898', lt: 'View at USENIX' };
const refOf = (r) => r[0] === 'p' ? ['Project', PROJECTS[r[1]]] : r[0] === 'x' ? ['Experience', EXPERIENCE[r[1]]] : ['Research', PAPER];
$('#paper-open').addEventListener('click', (e) => openPanel('Research', PAPER, e.currentTarget));
function openPanel(kind, d, from) {
  lastFocus = from || null; $('#panel-kind').textContent = '/// ' + kind + ' summary'; $('#panel-title').textContent = d.h; $('#panel-meta').textContent = d.m;
  scrambleText = d.s; scrambleT = reduced ? 1 : 0; $('#panel-summary').textContent = reduced ? d.s : ''; const a = $('#panel-link'); a.hidden = !d.link; if (d.link) { a.href = d.link; a.textContent = d.lt || 'View on GitHub'; }
  const used = $('#panel-used'); used.replaceChildren(); used.hidden = !d.u; if (d.u) { used.append(el('p', 'mono', 'Applied in')); const box = el('div', 'used-list'); d.u.forEach((r) => { const [k, v] = refOf(r), b = el('button', 'chip', v.h); b.type = 'button'; b.addEventListener('click', () => openPanel(k, v, from)); box.append(b); }); used.append(box); }
  const p = $('#panel'); p.hidden = false; requestAnimationFrame(() => p.classList.add('on')); state.panel = true; document.body.classList.add('panel-open'); $('#panel-close').focus({ preventScroll: true });
}
function closePanel() { const p = $('#panel'); p.classList.remove('on'); state.panel = false; document.body.classList.remove('panel-open'); setTimeout(() => { if (!state.panel) p.hidden = true; }, 450); if (lastFocus) lastFocus.focus({ preventScroll: true }); }
$('#panel-close').addEventListener('click', closePanel);
const cur = $('#cursor'); let cx = 0, cy = 0;
addEventListener('pointerover', (e) => { state.hoverEl = e.target.closest ? e.target.closest('[data-explore]') : null; });
addEventListener('focusin', (e) => { if (e.target.dataset && e.target.dataset.explore) state.hoverEl = e.target; });
addEventListener('focusout', () => { state.hoverEl = null; });
addEventListener('click', (e) => { if (state.panel || !state.rockHit || (e.target.closest && e.target.closest('a,button,video,figure'))) return; openPanel('Project', PROJECTS[project], null); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.panel) closePanel(); });
addEventListener('pointermove', (e) => { state.px = e.clientX; state.py = e.clientY; state.hasMouse = true; });
document.addEventListener('pointerleave', () => { state.hasMouse = false; });
const canvas = $('#gl'), ov = $('#overlay'), g2 = ov.getContext('2d');

/* ---------- Renderer ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { canvas.style.display = 'none'; ov.style.display = 'none'; drawTabs(); throw e; }
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 16 / 9, .1, 60); camera.position.set(0, 0, 10);
const loader = new THREE.TextureLoader();
const tex = (u, srgb = true) => new Promise((res, rej) => loader.load(u, (t) => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }, undefined, rej));
const [tNight, tServers, tMask, rockJson, rDiff, rNor, rArm] = await Promise.all([tex('assets/img/night.jpg'), tex('assets/img/servers.jpg'), tex('assets/img/mask.png', false), fetch('assets/rock/rock.json').then((r) => r.json()), tex('assets/rock/textures/boulder_01_diff_1k.jpg'), tex('assets/rock/textures/boulder_01_nor_gl_1k.jpg', false), tex('assets/rock/textures/boulder_01_arm_1k.jpg', false)]);
[tNight, tServers].forEach((t) => { t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; });
[rDiff, rNor, rArm].forEach((t) => { t.flipY = false; });

/* ---------- Background: real photographs, moving water, submerged servers ---------- */
const bgU = { tNight: { value: tNight }, tServers: { value: tServers }, tMask: { value: tMask }, uNight: { value: 1 }, uTime: { value: 0 }, uAspect: { value: 1.78 }, uPar: { value: new THREE.Vector2() }, uZoom: { value: 1 }, uPan: { value: new THREE.Vector2() }, uLod: { value: 0 }, uLevel: { value: -1 }, uDim: { value: 0 }, uRock: { value: new THREE.Vector3(.7,.1,.1) }, uOpen: { value: 0 } };
const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
  vertexShader: 'varying vec2 vS; void main(){ vS=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `
  varying vec2 vS; uniform sampler2D tNight,tServers,tMask; uniform float uNight,uTime,uAspect,uZoom,uLod,uLevel,uDim; uniform vec2 uPar,uPan; uniform vec3 uRock; uniform float uOpen;
  float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n(p); p=p*2.03+vec2(11.,7.); a*=.5; } return s; }
  vec2 cover(vec2 s,float img){ vec2 u=s-.5; if(uAspect>img) u.y*=img/uAspect; else u.x*=uAspect/img; return u; }
  float caustic(vec2 p,float t){ float c=0.; for(int i=0;i<3;i++){ float k=float(i); vec2 q=p*(1.+k*.55)+vec2(t*.13*(k+1.),-t*.1); float v=n(q+n(q*1.7+t*.15)*2.2); c+=pow(1.-abs(v*2.-1.),7.); } return c/1.7; }
  void main(){
    vec2 u=cover(vec2(vS),16./9.)/uZoom*.985+.5+uPan+uPar;
    vec4 m=texture2D(tMask,u); float water=m.r, sky=m.g;
    vec2 d=vec2(0.);
    if(water>.01){ float depth=clamp((.36-u.y)/.36,0.,1.); float w1=fbm(vec2(u.x*9.+uTime*.05,u.y*46.-uTime*.09)); float w2=fbm(vec2(u.x*22.-uTime*.07,u.y*95.+uTime*.11)); d+=water*vec2((w1-.5)*.0016,(w2-.5)*.0052)*(.2+depth*1.6); }
    if(sky>.01){ float q=fbm(u*4.+vec2(uTime*.018,0.)); d+=sky*(1.-uNight)*vec2(q-.5,fbm(u*5.-uTime*.012)-.5)*.018; }
    vec3 night=textureLod(tNight,u+d*.6,uLod).rgb;
    float tw=h(floor(u*vec2(2560.,1440.))); float star=smoothstep(.34,.75,dot(night,vec3(.33)));
    night*=1.+sky*star*.28*sin(uTime*(.8+tw*2.)+tw*50.);
    float shimmer=water*pow(fbm(vec2(u.x*50.,u.y*260.+uTime*.14)),6.)*1.4; night+=shimmer*vec3(.02,.035,.06);
    vec3 col=night;
    { vec2 rv=(vS-uRock.xy)*vec2(uAspect,1.); float sh=water*smoothstep(0.,1.,1.-clamp(length(rv/vec2(uRock.z*.8,uRock.z*1.25)),0.,1.)); col*=1.-sh*mix(.42,.6,uNight); col+=sh*uOpen*mix(vec3(.5,.34,.14),vec3(.22,.36,.5),uNight)*.8; }
    col*=1.-uDim;
    float wave=sin(vS.x*18.+uTime*1.4)*.009+sin(vS.x*42.-uTime)*.004;
    float mw=smoothstep(uLevel+wave-.002,uLevel+wave+.002,vS.y); mw=1.-mw;
    if(mw>.001){
      vec2 su=vS-.5; float img=1.277; if(uAspect>img) su.y*=img/uAspect; else su.x*=uAspect/img;
      su=su*1.02+.5; su.x-=.1; su.y+=.02;
      vec2 wob=vec2(fbm(su*8.+uTime*.24)-.5,fbm(su*9.-uTime*.2)-.5)*.018; su+=wob;
      vec3 s=textureLod(tServers,su,.25+length(vS-vec2(.72,.42))*1.5).rgb;
      float depthV=1.-vS.y;
      vec3 ab=mix(vec3(.46,.82,.88),vec3(.012,.09,.17),clamp(depthV*.95+.08,0.,1.));
      vec3 lit=dot(s,vec3(.3,.59,.11))*vec3(.2,.62,.76)*1.05+s*vec3(.34,.68,.8);
      float fog=clamp(.05+length((vS-vec2(.72,.42))*vec2(1.15,1.))*.74,0.,.9);
      vec3 wc=mix(lit,ab,fog);
      float ca=caustic(su*30.,uTime*.8); wc+=ca*vec3(.08,.18,.2)*(.1+.45*vS.y)*(1.-fog*.6);
      float rays=0.; for(int i=0;i<3;i++){ float fi=float(i); float sl=(vS.x-.5)*(1.+vS.y*.4)+(1.-vS.y)*.28; rays+=pow(n(vec2(sl*(10.+fi*7.)+fi*5.,uTime*.08*(fi+1.))),3.); }
      wc+=rays*pow(vS.y,1.6)*vec3(.2,.48,.54)*.42;
      vec3 deep=wc*mix(vec3(.5,.62,.76),vec3(1.12,1.14,1.1),1.-uNight);
      if(uNight>.5) deep*=vec3(.46,.62,.8);
      col=mix(col,deep,mw);
      float edge=1.-smoothstep(0.,.006,abs(vS.y-(uLevel+wave))); col+=edge*vec3(.7,.95,1.)*step(uLevel,1.05);
    }
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }` }));
bg.material.toneMapped = false; bg.frustumCulled = false; bg.renderOrder = -10;
// Colour stays linear until the output pass, so remove the conversion chunk from this shader.
bg.material.fragmentShader = bg.material.fragmentShader.replace('#include <colorspace_fragment>', '');
scene.add(bg);

/* ---------- Environment light from the photo for realistic reflections ---------- */
const pm = new THREE.PMREMGenerator(renderer);
const envOf = (t) => { const c = t.clone(); c.mapping = THREE.EquirectangularReflectionMapping; c.needsUpdate = true; const e = pm.fromEquirectangular(c).texture; return e; };
const envNight = envOf(tNight);

/* ---------- Scanned rock mass ---------- */
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rockJson.p), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(rockJson.n), 3)); geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(rockJson.u), 2)); geo.setIndex(rockJson.i);
const rockU = { uSnow: { value: .7 } };
const rockMat = new THREE.MeshStandardMaterial({ map: rDiff, normalMap: rNor, aoMap: rArm, roughnessMap: rArm, metalnessMap: rArm, metalness: 0, roughness: 1 });
rockMat.envMapIntensity = 1;
rockMat.onBeforeCompile = (s) => {
  s.uniforms.uSnow = rockU.uSnow;
  s.fragmentShader = 'uniform float uSnow;\n' + s.fragmentShader.replace('#include <lights_physical_fragment>', `
    vec3 wN=inverseTransformDirection(normal,viewMatrix);
    float lg=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(lg)*vec3(.9,.95,1.02),diffuseColor.rgb,.3)*.92;
    float sn=smoothstep(.52,.86,wN.y+(diffuseColor.r-.35)*.5)*uSnow;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.95),sn); roughnessFactor=mix(roughnessFactor,.82,sn);
    #include <lights_physical_fragment>`);
};
const COUNT = innerWidth < 760 ? 150 : 260, rocks = new THREE.InstancedMesh(geo, rockMat, COUNT); rocks.frustumCulled = false; rocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(rocks);
const rng = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function arrange(seed, topR, power, height) { const r = rng(seed), out = []; for (let i = 0; i < COUNT; i++) { const k = Math.pow(r(), .85), y = .55 * height - k * 1.7 * height, w = topR * Math.pow(1 - k * .94, power), a = r() * 6.283, q = Math.sqrt(r()) * w * (i % 4 === 0 ? .6 : 1); const big = .2 + r() * .17; out.push({ p: new THREE.Vector3(Math.sin(a) * q, y + (k < .15 ? r() * .05 : 0), Math.cos(a) * q), s: new THREE.Vector3(big * (1 + r() * .35), big * (k < .14 ? .5 : .78), big * (1 + r() * .35)) }); } return out; }
const LAYOUTS = [arrange(7, 1.75, .78, 1), arrange(21, 1.45, 1.3, 1.04), arrange(33, 1.15, .62, 1.14), arrange(44, 1.8, 1.65, .92), arrange(55, 1.28, 1.02, 1.08), arrange(66, 1.55, .92, 1), arrange(77, 1.4, .74, 1.1)];
const r0 = rng(99), chunks = Array.from({ length: COUNT }, (_, i) => ({ i, pos: LAYOUTS[0][i].p.clone(), scale: LAYOUTS[0][i].s.clone(), rot: new THREE.Euler(r0() * 6.28, r0() * 6.28, r0() * 6.28), ax: new THREE.Vector3(r0() - .5, r0() - .5, r0() - .5).normalize(), rand: r0(), t: 0, sx: 0, sy: 0, z: 0 }));
function setProject(i) { project = i; }
const mass = new THREE.Group(); scene.add(mass);
const key = new THREE.DirectionalLight(0xffffff, 2), fill = new THREE.DirectionalLight(0x9fc6ff, .35), core = new THREE.PointLight(0xfff0d0, 0, 12, 1.6); key.position.set(-4, 5, 6); fill.position.set(5, -1, 3); mass.add(core); scene.add(key, fill);

/* Light and network inside the rock */
const coreBall = new THREE.Mesh(new THREE.SphereGeometry(.34, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); mass.add(coreBall);
const nr = rng(5), netPts = Array.from({ length: 34 }, () => { const v = new THREE.Vector3(nr() - .5, nr() - .5, nr() - .5).normalize().multiplyScalar(.28 + nr() * .6); return v; });
const netLine = new THREE.BufferGeometry().setFromPoints(netPts.flatMap((a, i) => { const near = netPts.map((b, k) => [a.distanceTo(b), k]).sort((p, q) => p[0] - q[0]).slice(1, 4); return near.flatMap((n) => [a, netPts[n[1]]]); }));
const netMat = new THREE.LineBasicMaterial({ color: 0xfff6e0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); mass.add(new THREE.LineSegments(netLine, netMat));

/* ---------- Particle systems: gathered stars, submerged network ---------- */
const circle = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.3, 'rgba(255,255,255,.85)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; })();
const PN = innerWidth < 760 ? 1800 : 4200, partGeo = new THREE.BufferGeometry(), partP = new Float32Array(PN * 3), pr = rng(25), parts = Array.from({ length: PN }, () => ({ x: (pr() - .5) * 12, y: (pr() - .5) * 7, vx: 0, vy: 0, tx: 0, ty: 0, r: pr(), jx: pr(), jy: pr() })); partGeo.setAttribute('position', new THREE.BufferAttribute(partP, 3));
const partMat = new THREE.PointsMaterial({ map: circle, size: .05, transparent: true, opacity: 0, depthWrite: false, color: 0xffffff }); const partPts = new THREE.Points(partGeo, partMat); partPts.frustumCulled = false; scene.add(partPts);
function retarget(burst) { const pts = ICON_PTS[CONTACT[tab][1]], h = worldH(), s = h * (innerWidth < 760 ? .28 : .34); parts.forEach((p, i) => { const q = pts[(Math.imul(i, 2654435761) >>> 0) % pts.length]; p.tx = (q[0] + (p.jx - .5) * .01) * s; p.ty = (q[1] + (p.jy - .5) * .01) * s + h * .03; if (burst) { p.vx += (p.r - .5) * .55; p.vy += (p.jx - .25) * .55; } }); }

const under = new THREE.Group(); scene.add(under);
const ur = rng(77), uNodes = Array.from({ length: 64 }, () => new THREE.Vector3(ur() - .5, ur() - .5, ur() - .5).normalize().multiplyScalar(.72 + ur() * .55));
const uLine = new THREE.BufferGeometry().setFromPoints(uNodes.flatMap((a) => uNodes.map((b, k) => [a.distanceTo(b), k]).sort((p, q) => p[0] - q[0]).slice(1, 4).flatMap((n) => [a, uNodes[n[1]]])));
const uLineMat = new THREE.LineBasicMaterial({ color: 0x9df6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); under.add(new THREE.LineSegments(uLine, uLineMat));
const uNodeMat = new THREE.PointsMaterial({ color: 0xe6ffff, map: circle, size: .13, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); under.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(uNodes), uNodeMat));
const bubN = 240, bubGeo = new THREE.BufferGeometry(), bubP = new Float32Array(bubN * 3), br = rng(88), bubS = []; for (let i = 0; i < bubN; i++) { bubP[i * 3] = (br() - .5) * 12; bubP[i * 3 + 1] = (br() - .5) * 7; bubP[i * 3 + 2] = br() * 2; bubS.push(.25 + br()); } bubGeo.setAttribute('position', new THREE.BufferAttribute(bubP, 3));
const bubMat = new THREE.PointsMaterial({ color: 0xdffcff, map: circle, size: .035, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); const bubbles = new THREE.Points(bubGeo, bubMat); bubbles.frustumCulled = false; scene.add(bubbles);

/* ---------- Post-processing ---------- */
const composer = new EffectComposer(renderer), bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), .3, .7, .9); composer.addPass(new RenderPass(scene, camera)); composer.addPass(bloom); composer.addPass(new OutputPass());
function worldH() { return 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z; }
function resize() { const W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, W < 760 ? 1.5 : 2); renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); composer.setPixelRatio(dpr); composer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix(); bgU.uAspect.value = W / H; ov.width = W * dpr; ov.height = H * dpr; g2.setTransform(dpr, 0, 0, dpr, 0, 0); retarget(false); }
addEventListener('resize', resize); drawTabs(); resize();

/* ---------- Keyframes along the scroll journey ---------- */
const lerp = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const KEYS = [
  { x: .71, y: .4, s: .88, zoom: 1.0, px: 0, py: 0, lod: 0, dim: 0 },
  { x: 1.2, y: .3, s: .5, zoom: 1.08, px: .02, py: .03, lod: 2.4, dim: .3 },
  { x: .85, y: .36, s: .62, zoom: 1.12, px: .03, py: .05, lod: 2.2, dim: .24 },
  { x: 1.16, y: .1, s: .4, zoom: 1.5, px: .02, py: .17, lod: .3, dim: .05 },
  { x: .72, y: .52, s: 1.05, zoom: 1.22, px: -.05, py: .1, lod: 2.8, dim: .18 },
  { x: 1.2, y: .86, s: .5, zoom: 1.3, px: .1, py: -.09, lod: 3.4, dim: .34 },
  { x: .8, y: .46, s: .68, zoom: 1.16, px: .04, py: .03, lod: 1.8, dim: .22 },
  { x: 1.2, y: 1.4, s: .4, zoom: 1.08, px: -.02, py: -.03, lod: .3, dim: .12 }
];
const secs = [...document.querySelectorAll('.chapter')].filter((n) => !n.hidden), kv = {};
function sample(c) { const i = Math.min(KEYS.length - 2, Math.floor(c)), k = ss(0, 1, c - i), a = KEYS[i], b = KEYS[i + 1]; Object.keys(a).forEach((n) => { kv[n] = lerp(a[n], b[n], k); }); }

const clock = new THREE.Clock(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), V = new THREE.Vector3(), V2 = new THREE.Vector3(), S = new THREE.Vector3(), OUT = new THREE.Vector3(), E = new THREE.Euler();
const qa = params.get('hover') === '1';
if (params.get('ch')) secs[+params.get('ch')]?.scrollIntoView({ behavior: 'instant' });
if (params.get('open')) { const v = params.get('open'), i = +v.slice(1); openPanel(v[0] === 'x' ? 'Experience' : 'Project', v[0] === 'x' ? EXPERIENCE[i] : PROJECTS[i], null); }
document.body.dataset.ready = '1';

function tick() {
  requestAnimationFrame(tick);
  const t = reduced ? 8 : clock.getElapsedTime(), W = innerWidth, H = innerHeight;
  if (lensAuto && !state.panel && performance.now() - lensAt > 5200 && scrollY < innerHeight * .5) setLens((lens + 1) % LENSES.length, false);
  const top = scrollY; let c = 0; secs.forEach((s, i) => { if (top >= s.offsetTop - 1) c = i + Math.min(1, (top - s.offsetTop) / Math.max(1, s.offsetHeight)); }); c = Math.min(KEYS.length - 1, c); state.c += (c - state.c) * (reduced ? 1 : .12); sample(state.c); const compact = W < 760;
  state.nightS += (state.night - state.nightS) * .05; const night = state.nightS;
  const hx = compact ? W * .5 : kv.x * W, hy = compact ? H * lerp(.72, .78, Math.min(1, state.c)) : kv.y * H;
  const tgX = qa ? hx - 70 + Math.sin(t * .8) * 95 : state.px, tgY = qa ? hy - 20 + Math.cos(t * .7) * 70 : state.py, active = qa || state.hasMouse;
  if (active) { state.mx += (tgX - state.mx) * .1; state.my += (tgY - state.my) * .1; }
  const nx = active ? (state.mx - W / 2) / W : 0, ny = active ? (state.my - H / 2) / H : 0; state.nx = lerp(state.nx || 0, nx, .05); state.ny = lerp(state.ny || 0, ny, .05);
  bgU.uTime.value = t; bgU.uNight.value = night; bgU.uZoom.value = kv.zoom; bgU.uPan.value.set(kv.px, kv.py); bgU.uPar.value.set(state.nx * .012, -state.ny * .008); bgU.uLod.value = kv.lod; bgU.uDim.value = kv.dim; bgU.uRock.value.set(hx / W, Math.max(.07, .28 - (kv.y - .36) * .4), .24 * kv.s * (compact ? .7 : 1));
  state.pf += ((state.panel ? 1 : 0) - state.pf) * (reduced ? 1 : .045); bgU.uLevel.value = state.pf < .002 ? -.2 : lerp(-.1, 1.18, ss(0, 1, state.pf));
  scene.environment = envNight; scene.environmentIntensity = lerp(.9, .3, night);
  key.color.setHex(night > .5 ? 0xaec9ff : 0xfff3e0); key.intensity = lerp(2.6, .95, night); fill.intensity = lerp(.45, .25, night); rockU.uSnow.value = lerp(.72, .85, night);
  const dist = camera.position.z, wh = worldH(), ww = wh * camera.aspect, wx = (hx / W - .5) * ww, wy = (.5 - hy / H) * wh, scale = kv.s * (compact ? .62 : Math.min(1, H / 820)) * .92;
  mass.position.set(wx - state.nx * .22, wy + Math.sin(t * .6) * .045 - state.ny * .06, 0); mass.scale.setScalar(scale); mass.rotation.set(.09 + state.ny * .05, t * .045 + state.nx * .38, 0); mass.updateMatrixWorld(true); mass.visible = state.pf < .97 && hx < W * 1.3 && hy < H * 1.3; rocks.visible = mass.visible;
  state.lensP *= reduced ? 0 : .985; state.boost += ((state.hoverEl && state.hoverEl.classList.contains('row') && !state.panel ? 1 : 0) - state.boost) * .08; state.rockHit = !compact && !state.panel && active && Math.abs(state.c - 4) < .35 && Math.hypot(state.px - hx, state.py - hy) < 265 * kv.s && !(document.elementFromPoint(state.px, state.py)?.closest('a,button'));
  const proj = (v) => { V2.copy(v).project(camera); return [(V2.x * .5 + .5) * W, (.5 - V2.y * .5) * H]; };
  const layoutI = state.c > 3.45 && state.c < 4.6 ? project + 1 : 0, reach = active && !state.panel && (compact || kv.x < 1) && (state.c < .75 || (state.c > 3.65 && state.c < 4.35)); let open = 0; const layout = LAYOUTS[layoutI]; const rockM = rocks.matrixWorld;
  const placed = [];
  chunks.forEach((b) => {
    b.pos.lerp(layout[b.i].p, reduced ? 1 : .055); b.scale.lerp(layout[b.i].s, .055);
    V.copy(b.pos); OUT.copy(b.pos); if (OUT.lengthSq() < .001) OUT.set(0, 1, 0); OUT.normalize(); OUT.y *= .68;
    const base = V.clone().applyMatrix4(mass.matrixWorld), sc = proj(base), d = Math.hypot(sc[0] - state.mx, sc[1] - state.my), r = 300 * kv.s * (compact ? .62 : 1);
    const lensWake = state.c < .75 ? state.lensP * .62 * ss(.1, .8, Math.cos(Math.atan2(b.pos.x, b.pos.z) - LENSES[lens].a)) : 0, target = Math.max(reach ? ss(r, r * .22, d) * (.72 + .28 * Math.sin(t * 1.3 + b.rand * 9)) : 0, state.boost * (.22 + b.rand * .34), lensWake); b.t += (target - b.t) * (reduced ? 1 : .09); open = Math.max(open, b.t);
    V.addScaledVector(OUT, b.t * 1.3).applyMatrix4(mass.matrixWorld);
    Q.setFromEuler(b.rot); if (b.t > .002) { Q2.setFromAxisAngle(b.ax, b.t * 1.3 * (b.rand - .5) * 2); Q.premultiply(Q2); }
    Q2.setFromEuler(mass.rotation); Q.premultiply(Q2);
    S.copy(b.scale).multiplyScalar(scale); M.compose(V, Q, S); rocks.setMatrixAt(b.i, M); const pp = proj(V); b.sx = pp[0]; b.sy = pp[1]; b.z = V.z; if (b.t > .15) placed.push(b);
  }); rocks.instanceMatrix.needsUpdate = true;
  core.color.setHex(night > .5 ? 0xbfe8ff : 0xffe9c2); core.intensity = .6 + open * lerp(16, 12, night); coreBall.material.opacity = Math.min(.92, open * 1.3); coreBall.material.color.setHex(night > .5 ? 0xe2f7ff : 0xfff0ce); coreBall.scale.setScalar(.42 + open * .3 + Math.sin(t * 2) * .012); netMat.opacity = open * .9; bgU.uOpen.value = open;
  bloom.threshold = lerp(1.2, .92, night); bloom.strength = (lerp(.1, .22, night) + open * .16) * (state.pf > .5 ? .7 : 1); bloom.radius = .5;

  const co = ss(6.25, 6.88, state.c) * (1 - state.pf); partPts.visible = co > .005; if (partPts.visible) { partMat.opacity = co; partMat.color.setHex(night > .5 ? 0xf6f8ff : 0xffffff); partMat.blending = night > .5 ? THREE.AdditiveBlending : THREE.NormalBlending; const mwx = (state.mx / W - .5) * ww, mwy = (.5 - state.my / H) * wh, rep = wh * .13, a = partGeo.attributes.position.array; parts.forEach((p, i) => { p.vx += (p.tx - p.x) * .022 + Math.sin(t * .9 + p.r * 40) * .00018; p.vy += (p.ty - p.y) * .022 + Math.cos(t * .8 + p.r * 30) * .00018; if (active) { const dx = p.x - mwx, dy = p.y - mwy, q = Math.hypot(dx, dy); if (q < rep && q > .001) { const f = (1 - q / rep) * .022; p.vx += dx / q * f; p.vy += dy / q * f; } } p.vx *= .88; p.vy *= .88; p.x += p.vx; p.y += p.vy; a[i * 3] = p.x; a[i * 3 + 1] = p.y; a[i * 3 + 2] = (p.jy - .5) * .12; }); partGeo.attributes.position.needsUpdate = true; }

  const uAl = ss(.3, .85, state.pf), lightWater = night < .5; under.visible = uAl > .01; under.position.set(ww * (compact ? 0 : .23), wh * (compact ? -.25 : .08), .3); under.rotation.set(state.ny * .2, t * .08 + state.nx * .4, 0); under.scale.setScalar(wh * (compact ? .17 : .25)); uLineMat.opacity = uAl * (lightWater ? .95 : .58); uNodeMat.opacity = uAl; bubMat.opacity = uAl * .85; bubbles.visible = uAl > .01; if (bubbles.visible && !reduced) { const a = bubGeo.attributes.position.array; for (let i = 0; i < bubN; i++) { a[i * 3 + 1] += .0036 * bubS[i]; a[i * 3] += Math.sin(t * 1.1 + i) * .0014; if (a[i * 3 + 1] > 4) a[i * 3 + 1] = -4; } bubGeo.attributes.position.needsUpdate = true; }

  /* Overlay: thin connecting lines, marks, and real numbers */
  g2.clearRect(0, 0, W, H); const ink = night > .5 ? 'rgba(255,255,255,' : 'rgba(10,30,44,', dark = night > .5;
  if (placed.length && state.pf < .1) { const near = placed.filter((b) => b.z > -.45).sort((a, b) => Math.hypot(a.sx - state.mx, a.sy - state.my) - Math.hypot(b.sx - state.mx, b.sy - state.my)).slice(0, 5); const boxes = [], usedM = new Set(); g2.lineWidth = 1; g2.strokeStyle = ink + '.72)'; g2.beginPath(); near.forEach((a) => { near.filter((b) => b !== a).sort((b, e) => Math.hypot(a.sx - b.sx, a.sy - b.sy) - Math.hypot(a.sx - e.sx, a.sy - e.sy)).slice(0, 2).forEach((b) => { g2.moveTo(a.sx, a.sy); g2.lineTo(b.sx, b.sy); }); }); g2.stroke();
    near.forEach((a) => { const x = a.sx, y = a.sy, m = METRICS[a.i % METRICS.length]; g2.strokeStyle = ink + '.95)'; g2.beginPath(); g2.moveTo(x - 5, y); g2.lineTo(x + 5, y); g2.moveTo(x, y - 5); g2.lineTo(x, y + 5); g2.stroke(); if (compact || usedM.has(m[0]) || boxes.some((q) => Math.abs(q[0] - x) < 170 && Math.abs(q[1] - y) < 42)) return; usedM.add(m[0]); boxes.push([x, y]); g2.font = "500 13px 'JetBrains Mono', monospace"; const w = g2.measureText(m[0]).width; g2.font = "400 10.5px 'JetBrains Mono', monospace"; const w2 = g2.measureText(m[1]).width; g2.fillStyle = dark ? 'rgba(4,12,18,.74)' : 'rgba(246,250,252,.86)'; g2.fillRect(x + 8, y - 25, Math.max(w, w2) + 10, 34); g2.fillStyle = dark ? '#fff' : '#0f2233'; g2.font = "500 13px 'JetBrains Mono', monospace"; g2.fillText(m[0], x + 13, y - 11); g2.font = "400 10.5px 'JetBrains Mono', monospace"; g2.fillText(m[1], x + 13, y + 3); }); }
  const tA = 1 - Math.min(1, Math.abs(state.c - 3) * 2); if (tA > .01 && !compact) { const off = (3 - state.c) * H, pts = TIMELINE.map((e) => [e.x * W - 26, e.y * H + 34 + off]); g2.globalAlpha = tA; g2.strokeStyle = ink + '.82)'; g2.lineWidth = 1; g2.beginPath(); pts.forEach((p, i) => i ? g2.lineTo(p[0], p[1]) : g2.moveTo(p[0], p[1])); g2.stroke(); pts.forEach((p) => { g2.fillStyle = dark ? '#fff' : '#0a1e2c'; g2.shadowColor = dark ? '#cfe6ff' : 'transparent'; g2.shadowBlur = dark ? 16 : 0; g2.beginPath(); g2.arc(p[0], p[1], 3.5, 0, 7); g2.fill(); g2.shadowBlur = 0; g2.strokeStyle = ink + '.7)'; g2.beginPath(); g2.arc(p[0], p[1], 9, 0, 7); g2.stroke(); }); const q = (t * .35) % (pts.length - 1), qi = Math.floor(q), qk = q - qi, s0 = pts[qi], s1 = pts[qi + 1]; g2.fillStyle = dark ? '#fff' : '#0a1e2c'; g2.beginPath(); g2.arc(lerp(s0[0], s1[0], qk), lerp(s0[1], s1[1], qk), 2.2, 0, 7); g2.fill(); g2.globalAlpha = 1; }

  const he = state.hoverEl, heOn = he && he.classList.contains('row') && document.contains(he) && !state.panel && !compact && mass.visible && Math.abs(state.c - Math.round(state.c)) < .3;
  if (heOn) { const q = he.getBoundingClientRect(), x0 = q.right, y0 = q.top + q.height / 2, ex = hx - 60, ey = hy - 24; g2.strokeStyle = ink + '.8)'; g2.lineWidth = 1; g2.beginPath(); g2.moveTo(x0, y0); g2.lineTo(x0 + 40, y0); g2.lineTo(ex, ey); g2.stroke(); g2.beginPath(); g2.moveTo(ex - 6, ey); g2.lineTo(ex + 6, ey); g2.moveTo(ex, ey - 6); g2.lineTo(ex, ey + 6); g2.stroke(); }
  const wantCur = !compact && active && !state.panel && ((he && state.hoverEl.matches(':hover')) || state.rockHit); cx += (state.px - cx) * .22; cy += (state.py - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; cur.classList.toggle('on', !!wantCur);
  if (state.panel && scrambleT < 1) { scrambleT = Math.min(1, scrambleT + .016); const n = Math.floor(scrambleText.length * scrambleT); let out = scrambleText.slice(0, n); for (let i = n; i < scrambleText.length; i++) out += scrambleText[i] === ' ' ? ' ' : GL[(i * 7 + Math.floor(t * 16)) % GL.length]; $('#panel-summary').textContent = out; }
  composer.render();
}
tick();
