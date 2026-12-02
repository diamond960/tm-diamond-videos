// First virtual machine: check virtualization in Task Manager, download + install VirtualBox, download Ubuntu, New VM wizard, start the VM.
const CB = (c) => `<div class="cbx"><svg width="10" height="10"><path d="M0 5.5h10" stroke="${c}"/></svg><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" fill="none" stroke="${c}"/></svg><svg width="10" height="10"><path d="M0 0l10 10M10 0L0 10" stroke="${c}"/></svg></div>`;
const DD = (id, v, w) => `<div class="ddk" id="${id}" style="min-width:${w || 230}px"><span class="ddv">${v}</span><span>&#8964;</span></div>`;
const WINS = { tm: "w_tm", br: "w_br", in: "w_in", vb: "w_vb", wz: "w_wz", vm: "w_vm" };
const WINPAGES = { tm: [null], br: [null], in: [null], vb: [null], wz: [null], vm: [null] };
const LIGHTWIN = new Set(["br", "in", "vb", "wz"]);
const FRAME = { tm: { x: 800, y: 480, z: 0.88 }, br: { x: 800, y: 485, z: 0.78 }, in: { x: 800, y: 480, z: 1.25 }, vb: { x: 800, y: 490, z: 0.78 }, wz: { x: 800, y: 470, z: 1.2 }, vm: { x: 800, y: 480, z: 0.92 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/;
const ROWX = /^zz_$/;
const MAXZ = 1.3;
const pageShow = p => [p];
const SV = (s, vb, inner, w) => `<svg width="${w || s}" height="${s}" viewBox="${vb}">${inner}</svg>`;
const I_WIN = (s, c = "#3b9cff") => SV(s, "0 0 24 24", `<path fill="${c}" d="M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z"/>`);
const I_FOLD = s => SV(s, "0 0 24 24", `<path d="M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#e8a82e"/><path d="M2 9h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#ffcf4d"/>`);
const I_GLOBE = s => SV(s, "0 0 24 24", `<circle cx="12" cy="12" r="10" fill="#1d8cf8"/><path d="M2 12h20M12 2c3.2 3 3.2 17 0 20M12 2c-3.2 3-3.2 17 0 20" stroke="#fff" stroke-width="1.4" fill="none"/>`);
const I_BIN = s => SV(s, "0 0 24 24", `<path d="M5 7h14l-1.3 13.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z" fill="#c9d6e6"/><rect x="3.5" y="4.5" width="17" height="2.8" rx="1" fill="#e9f0f8"/>`);
const I_PC = s => SV(s, "0 0 24 24", `<rect x="2" y="3.5" width="20" height="13" rx="1.6" fill="#2b88d8"/><rect x="3.5" y="5" width="17" height="10" fill="#7fc6ff"/><path d="M9 20.5h6M12 16.5v4" stroke="#c9d6e6" stroke-width="2"/>`);
const I_SRCH = (s, c = "#aab") => SV(s, "0 0 24 24", `<circle cx="10" cy="10" r="6.5" fill="none" stroke="${c}" stroke-width="2.2"/><path d="M15 15l5 5" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`);
const I_BOX = s => SV(s, "0 0 24 24", `<path d="M12 2l9 5v10l-9 5-9-5V7z" fill="#1f6fd1"/><path d="M12 2l9 5-9 5-9-5z" fill="#5aa4ff"/><path d="M12 12v10l-9-5V7z" fill="#174f9c"/>`);
const I_TM = s => SV(s, "0 0 24 24", `<rect x="2" y="3" width="20" height="18" rx="3" fill="#2fb36c"/><path d="M5 15l4-4 3 3 6-7" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`);
const SUN = s => SV(s, "0 0 24 24", `<circle cx="12" cy="12" r="5" fill="#fbbf24"/>`);
const GRAPH = (w, h, seed) => { let p = "", y = h * 0.8; for (let i = 0; i <= 60; i++) { y = Math.max(h * 0.12, Math.min(h * 0.95, y + Math.sin(i * 1.7 + seed) * h * 0.08 + Math.cos(i * 0.6 + seed) * h * 0.05)); p += `${i ? "L" : "M"}${(i / 60 * w).toFixed(1)} ${y.toFixed(1)}`; } return `<svg width="${w}" height="${h}"><path d="${p} L${w} ${h} L0 ${h}z" fill="rgba(76,194,255,.18)"/><path d="${p}" stroke="#4cc2ff" stroke-width="2" fill="none"/></svg>`; };
function desk() {
 const di = (ic, n) => `<div class="dic"><div class="dii">${ic}</div><span>${n}</span></div>`;
 return `<div id="wall"></div><div id="dico">${di(I_BIN(52), "Recycle Bin")}${di(I_PC(52), "This PC")}${di(I_FOLD(52), "Documents")}<div class="dic" id="d_vb" style="visibility:hidden"><div class="dii">${I_BOX(52)}</div><span>VirtualBox</span></div></div>`;
}
function taskbar() {
 const ti = (id, ic) => `<div class="mti" id="${id}">${ic}<i></i></div>`;
 return `<div id="mtb"><div id="tb_left"><div id="tb_wid">${SUN(26)}<div><b>75&#176;F</b><span>Sunny</span></div></div></div>` +
  `<div id="mtbc">${ti("tbi_start", I_WIN(24))}<div class="mts">${I_SRCH(15, "#c8ccd4")}Search</div>${ti("tbi_fe", I_FOLD(26))}${ti("tbi_br", I_GLOBE(26))}${ti("tbi_tm", I_TM(24))}${ti("tbi_vb", I_BOX(26))}${ti("tbi_vm", I_PC(26))}</div>` +
  `<div id="mtr"><span style="font-size:14px">&#8963;</span><div id="mt_clk">2:14 PM<br>12/2/2026</div></div></div>`;
}
// ---------- Task Manager (Processes -> Performance > CPU) ----------
function tmWin() {
 const rail = `<div class="tmrail">${[["Processes", "tm_proc"], ["Performance", "tm_perf"], ["App history"], ["Startup apps"], ["Users"], ["Details"], ["Services"]].map(([t, id]) => `<div class="tmri"${id ? ` id="${id}"` : ""}><span class="tmic"></span>${t}</div>`).join("")}</div>`;
 const procs = [["Microsoft Edge", "1.2%", "412.6 MB"], ["File Explorer", "0.4%", "96.1 MB"], ["Settings", "0%", "38.4 MB"], ["Task Manager", "1.1%", "54.7 MB"], ["Windows Security", "0%", "12.9 MB"]];
 const pProc = `<div class="tmpg" id="tmp_proc"><div class="tmhd">Processes</div><div class="tmcols"><span>Name</span><span>CPU</span><span>Memory</span></div>${procs.map(([n, c, m]) => `<div class="tmrow"><span>${n}</span><span>${c}</span><span>${m}</span></div>`).join("")}</div>`;
 const res = [["tm_cpu", "CPU", "9%  2.10 GHz", 1], [null, "Memory", "6.1/15.7 GB (39%)"], [null, "Disk 0 (C:)", "SSD  1%"], [null, "Wi-Fi", "S: 0  R: 32.0 Kbps"], [null, "GPU 0", "Intel(R) Iris(R) Xe  2%"]];
 const kv = (k, v, id) => `<div class="tmkv"${id ? ` id="${id}"` : ""}><span>${k}</span><b>${v}</b></div>`;
 const pPerf = `<div class="tmpg" id="tmp_perf"><div class="tmhd">Performance</div><div class="tmres">${res.map(([id, n, s, on], i) => `<div class="tmrs${on ? " on" : ""}"${id ? ` id="${id}"` : ""}><div class="tmspark">${GRAPH(70, 40, i)}</div><div><b>${n}</b><i>${s}</i></div></div>`).join("")}</div>` +
  `<div class="tmdet"><div class="tmcpu"><b>CPU</b><span>Intel(R) Core(TM) i5-1235U</span></div><div class="tmgl">% Utilization over 60 seconds</div><div class="tmgraph">${GRAPH(680, 226, 3)}</div>` +
  `<div class="tmstats"><div class="tmbig"><div><i>Utilization</i><b>9%</b></div><div><i>Speed</i><b>2.10 GHz</b></div><div><i>Processes</i><b>214</b></div><div><i>Threads</i><b>2,871</b></div><div><i>Handles</i><b>98,402</b></div><div><i>Up time</i><b>0:03:12:44</b></div></div>` +
  `<div class="tmkvs">${kv("Base speed:", "1.30 GHz")}${kv("Sockets:", "1")}${kv("Cores:", "10")}${kv("Logical processors:", "12")}${kv("Virtualization:", "Enabled", "tm_virt")}${kv("L1 cache:", "928 KB")}${kv("L2 cache:", "6.5 MB")}${kv("L3 cache:", "12.0 MB")}</div></div></div></div>`;
 return `<div class="win dk" id="w_tm" style="left:220px;top:80px;width:1160px;height:800px;transform-origin:50% 50%"><div class="tbar">${I_TM(18)}<span>Task Manager</span><div style="flex:1"></div>${CB("#fff")}</div>${rail}<div class="tmmain">${pProc}${pPerf}</div></div>`;
}
// ---------- Browser (VirtualBox site, Ubuntu site, downloads) ----------
function brWin() {
 const side = ["About", "Screenshots", "Downloads", "Documentation", "End-user docs", "Technical docs", "Contribute", "Community"].map(t => `<div${t === "Downloads" ? ' id="vb_dlnav"' : ""}>${t}</div>`).join("");
 const vbHome = `<div class="bpg" id="bp_vbh"><div class="vbside">${side}</div><div class="vbmain"><h1>Welcome to VirtualBox.org!</h1><p>VirtualBox is a powerful virtualization product for home and business use, and it's freely available as Open Source Software.</p><div class="vbbig">Download<br>VirtualBox 7.2</div></div></div>`;
 const pk = [["vb_win", "Windows hosts"], [0, "macOS / Intel hosts"], [0, "macOS / Apple Silicon hosts"], [0, "Linux distributions"], [0, "Solaris hosts"], [0, "Solaris 11 IPS hosts"]];
 const vbDl = `<div class="bpg" id="bp_vbd"><div class="vbside">${side}</div><div class="vbmain"><h1>Download VirtualBox</h1><p>Here you will find links to VirtualBox binaries and its source code.</p><h2>VirtualBox binaries</h2><p>VirtualBox 7.2 platform packages</p><ul>${pk.map(([id, t]) => `<li><span${id ? ` id="${id}"` : ""}>&#8658; ${t}</span></li>`).join("")}</ul></div></div>`;
 const ub = `<div class="bpg" id="bp_ub"><div class="ubnav"><b>Ubuntu</b><span>Enterprise</span><span>Developer</span><span>Community</span><span class="on">Download</span></div><div class="ubhero" id="ub_hero"><h1>Download Ubuntu Desktop</h1><p>The free, open-source operating system for your PC. Easy to use, secure and fast.</p><div class="ubrow"><div class="ubcard"><b>Ubuntu Desktop (LTS)</b><i>Long-term support release with 5 years of free security updates</i><div class="ubbtn" id="ub_dl">Download</div><em>For PCs with Intel or AMD processors</em></div></div></div></div>`;
 const dl = `<div id="dlp"><div class="dlh">Downloads</div><div class="dli" id="dl1"><span class="dlic">${I_BOX(26)}</span><div><b>VirtualBox-7.2-Win.exe</b><span id="dl_open">Open file</span></div></div><div class="dli" id="dl2"><span class="dlic dliso">ISO</span><div><b>ubuntu-desktop-amd64.iso</b><span>Done &#183; 5.8 GB</span></div></div></div>`;
 return `<div class="win lt" id="w_br" style="left:150px;top:60px;width:1300px;height:850px;transform-origin:50% 50%"><div class="btabs"><div class="btab on"><span class="btic">${I_GLOBE(16)}</span><span class="btn2" id="br_tabt">New tab</span><span class="btx">&#10005;</span></div><span class="bplus">+</span><div style="flex:1"></div>${CB("#333")}</div>` +
  `<div class="btool"><span>&#8592;</span><span>&#8594;</span><span>&#8635;</span><div class="baddr"><span id="br_url"></span><span class="car" id="br_urlcar"></span><span id="br_url2"></span></div><span>&#9734;</span><span id="br_dlb">&#11015;</span></div>` +
  `<div class="bbody"><div class="bpg" id="bp_new"><div class="bnew">${I_SRCH(22, "#777")}<span>Search or type a web address</span></div></div>${vbHome}${vbDl}${ub}${dl}</div></div>`;
}
// ---------- VirtualBox installer + Windows Security driver prompt ----------
function inWin() {
 const btn = (t, id, acc, dis) => `<div class="ibt${acc ? " acc" : ""}${dis ? " dis" : ""}"${id ? ` id="${id}"` : ""}>${t}</div>`;
 const pg = (id, h, p, btns, extra) => `<div class="ipg" id="${id}"><div class="ihead"><div><b>${h}</b><i>${p}</i></div>${I_BOX(54)}</div><div class="ibody">${extra || ""}</div><div class="ifoot">${btns}</div></div>`;
 return `<div class="win lt" id="w_in" style="left:470px;top:230px;width:660px;height:500px;transform-origin:50% 50%"><div class="itb"><span>VirtualBox 7.2 Setup</span><div style="flex:1"></div>${CB("#333")}</div>` +
  pg("ip1", "Welcome to the VirtualBox 7.2 Setup Wizard", "The Setup Wizard will install VirtualBox on your computer.", btn("&lt; Back", 0, 0, 1) + btn("Next &gt;", "in_next", 1) + btn("Cancel"), "<p>Click Next to continue or Cancel to exit the Setup Wizard.</p>") +
  pg("ip2", "Ready to Install", "The Setup Wizard is ready to begin the installation.", btn("&lt; Back") + btn("Install", "in_inst", 1) + btn("Cancel"), "<p>Click Install to begin the installation.</p>") +
  pg("ip3", "Installing VirtualBox 7.2", "Please wait while the Setup Wizard installs VirtualBox.", btn("&lt; Back", 0, 0, 1) + btn("Next &gt;", 0, 1, 1) + btn("Cancel"), `<p>Status: Installing drivers</p><div class="ibar"><i id="in_prog"></i></div>`) +
  pg("ip4", "VirtualBox installation is complete.", "Click the Finish button to exit the Setup Wizard.", btn("&lt; Back", 0, 0, 1) + btn("Finish", "in_fin", 1) + btn("Cancel", 0, 0, 1), `<p class="ick"><span>&#10003;</span> Start VirtualBox after installation</p>`) + `</div>`;
}
function drvPrompt() {
 return `<div id="o_drv"><div class="dvt">Windows Security</div><div class="dvb"><b>Would you like to install this device software?</b><div class="dvi"><span class="dvic">&#9881;</span><div>Name: Oracle Corporation Universal Serial Bus<br>Publisher: Oracle Corporation</div></div>` +
  `<div class="dvf"><span class="dvck"></span>Always trust software from "Oracle Corporation"<div style="flex:1"></div><div class="ibt acc" id="drv_inst">Install</div><div class="ibt">Don't Install</div></div></div></div>`;
}
// ---------- VirtualBox Manager + New VM wizard ----------
function vbWin() {
 const tb = [["vb_new", "New", "&#10133;"], [0, "Add", "&#128194;"], [0, "Settings", "&#9881;"], [0, "Discard", "&#8617;"], ["vb_start", "Start", "&#10148;"]].map(([id, t, ic]) => `<div class="vbt"${id ? ` id="${id}"` : ""}><span class="vbti${t === "Start" ? " go" : ""}">${ic}</span>${t}</div>`).join("");
 const det = `<div id="vb_det"><div class="vbdh">${I_PC(22)}<b>Ubuntu</b></div>` +
  [["General", [["Name:", "Ubuntu"], ["Operating System:", "Ubuntu (64-bit)"]]], ["System", [["Base Memory:", "4096 MB"], ["Processors:", "2"]]], ["Storage", [["Controller: SATA", ""], ["SATA Port 0:", "Ubuntu.vdi (Normal, 25.00 GB)"]]], ["Network", [["Adapter 1:", "Intel PRO/1000 MT Desktop (NAT)"]]]]
   .map(([h, rows]) => `<div class="vbsec"><b>${h}</b>${rows.map(([k, v]) => `<div><span>${k}</span>${v}</div>`).join("")}</div>`).join("") + `<div class="vbprev"><span>Preview</span><div id="vb_prevs"></div></div></div>`;
 return `<div class="win lt" id="w_vb" style="left:140px;top:70px;width:1320px;height:840px;transform-origin:50% 50%"><div class="itb">${I_BOX(18)}<span style="margin-left:8px">Oracle VirtualBox Manager</span><div style="flex:1"></div>${CB("#333")}</div><div class="vbmenu"><span>File</span><span>Machine</span><span>Help</span></div>` +
  `<div class="vbleft"><div class="vbhome on">&#8962; Home</div><div class="vblh">Machines</div><div id="vb_item"><span class="vbic">${I_PC(30)}</span><div><b>Ubuntu</b><i id="vb_state">Powered Off</i></div></div></div>` +
  `<div class="vbright"><div class="vbtools">${tb}</div><div id="vb_welcome"><h2>Welcome to VirtualBox!</h2><p>The left part of the application window contains global tools and lists all virtual machines on your computer. Click New to create your first virtual machine.</p></div>${det}</div></div>`;
}
function wzWin() {
 const row = (lab, html, id) => `<div class="wzr"${id ? ` id="${id}"` : ""}><span class="wzl">${lab}</span><div class="wzv">${html}</div></div>`;
 const inp = (html, w) => `<div class="wzin" style="width:${w || 430}px">${html}</div>`;
 const sld = (id, lo, hi, gs, ge) => `<div class="wzsl" id="${id}"><div class="wzsb"><i style="left:${gs}%;width:${ge - gs}%" class="g"></i><i style="left:${ge}%;width:${100 - ge}%" class="r"></i></div><b id="${id}_k"></b><div class="wzsm"><span>${lo}</span><span>${hi}</span></div></div>`;
 const p1 = `<div class="wzp" id="wzp1"><h3>Virtual machine Name and Operating System</h3>` +
  row("VM Name:", inp(`<span id="wz_name"></span><span class="car" id="wz_namecar"></span>`), "wz_r_name") + row("VM Folder:", inp("C:\\Users\\TM\\VirtualBox VMs")) +
  row("ISO Image:", DD("wz_iso", "&lt;not selected&gt;", 430), "wz_r_iso") + row("OS:", inp(`<span class="wzos">Linux</span>`, 260)) + row("OS Distribution:", inp(`<span class="wzos">Ubuntu</span>`, 260)) + row("OS Version:", inp(`<span class="wzos">Ubuntu (64-bit)</span>`, 260)) +
  `<div class="wzck" id="wz_un"><span class="wzbox">&#10003;</span>Install OS Using Unattended Installation</div></div>`;
 const p2 = `<div class="wzp" id="wzp2"><h3>Set up unattended guest OS installation</h3>` +
  row("User Name:", inp(`<span id="wz_userd">vboxuser</span><span id="wz_user"></span><span class="car" id="wz_usercar"></span>`), "wz_r_user") +
  row("Password:", inp(`<span id="wz_pwd">&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;</span><span id="wz_pw"></span><span class="car" id="wz_pwcar"></span>`), "wz_r_pw") +
  row("Repeat Password:", inp(`<span id="wz_pw2">&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;</span>`)) + row("Host Name:", inp("Ubuntu")) + row("Domain Name:", inp("myguest.virtualbox.org")) +
  `<div class="wzck"><span class="wzbox">&#10003;</span>Install Guest Additions</div></div>`;
 const p3 = `<div class="wzp" id="wzp3"><h3>Specify virtual hardware</h3>` + row("Base Memory:", sld("wz_mem", "4 MB", "16384 MB", 0, 50) + `<div class="wzval" id="wz_memv">2048 MB</div>`, "wz_r_mem") +
  row("Processors:", sld("wz_cpu", "1 CPU", "12 CPUs", 0, 50) + `<div class="wzval" id="wz_cpuv">1</div>`, "wz_r_cpu") + `<div class="wzck"><span class="wzbox"></span>Use EFI (special OSes only)</div></div>`;
 const p4 = `<div class="wzp" id="wzp4"><h3>Specify virtual hard disk</h3><div class="wzck"><span class="wzrad"></span>Create a Virtual Hard Disk Now</div>` +
  row("Disk Size:", sld("wz_dsk", "4.00 MB", "2.00 TB", 0, 100) + `<div class="wzval" id="wz_dskv">25.00 GB</div>`, "wz_r_dsk") + `<div class="wzck"><span class="wzbox"></span>Pre-allocate Full Size</div></div>`;
 const p5 = `<div class="wzp" id="wzp5"><h3>Summary</h3><div class="wzsum">${[["Machine Name:", "Ubuntu"], ["ISO Image:", "ubuntu-desktop-amd64.iso"], ["Guest OS Type:", "Ubuntu (64-bit)"], ["Base Memory:", "4096 MB"], ["Processors:", "2"], ["Disk Size:", "25.00 GB"]].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join("")}</div></div>`;
 return `<div class="win lt" id="w_wz" style="left:390px;top:140px;width:820px;height:660px;transform-origin:50% 50%"><div class="itb"><span>Create Virtual Machine</span><div style="flex:1"></div>${CB("#333")}</div>${p1}${p2}${p3}${p4}${p5}` +
  `<div class="wzf"><div class="ibt">Help</div><div style="flex:1"></div><div class="ibt">Back</div><div class="wzpair"><div class="ibt acc" id="wz_next">Next</div><div class="ibt acc" id="wz_fin">Finish</div></div><div class="ibt">Cancel</div></div></div>`;
}
// ---------- the virtual machine window ----------
function vmWin() {
 const dock = ["#e95420", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#64748b"].map(c => `<i style="background:${c}"></i>`).join("");
 return `<div class="win dk" id="w_vm" style="left:250px;top:90px;width:1100px;height:780px;transform-origin:50% 50%"><div class="tbar">${I_PC(18)}<span>Ubuntu [Running] - Oracle VirtualBox</span><div style="flex:1"></div>${CB("#fff")}</div><div class="vmmenu"><span>File</span><span>Machine</span><span>View</span><span>Input</span><span>Devices</span><span>Help</span></div>` +
  `<div class="vmscr" id="vm_scr"><div class="vms" id="vm_boot"><div class="vmspin" id="vm_spin"></div><span>Starting Ubuntu...</span></div>` +
  `<div class="vms" id="vm_inst"><div class="vmib"><b>Installing Ubuntu</b><i>Copying files... this takes a few minutes</i><div class="ibar"><i id="vm_prog"></i></div></div></div>` +
  `<div class="vms" id="vm_login"><div class="vmav">P</div><b>prince</b><div class="vmpw"><span id="vm_pw"></span><span class="car" id="vm_pwcar"></span></div></div>` +
  `<div class="vms" id="vm_desk"><div class="vmtop"><span>Activities</span><b>Dec 2  2:31 PM</b><span>&#128266; &#9211;</span></div><div class="vmdock">${dock}</div><div class="vmwel"><b>Welcome to Ubuntu</b><i>Your new computer is ready.</i></div></div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who's scared to break their laptop", badge: "&#127881; SAFE!", bw: "playground" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128553;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() { $("wins").innerHTML = desk() + tmWin() + brWin() + inWin() + vbWin() + wzWin() + vmWin() + taskbar() + drvPrompt(); const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh); }
const SET0 = { tmp: "proc", brp: "new", dl: "0", inp: "1", drv: "0", vbm: "0", wz: "1", wzos: "0", mem: "0", cpu: "0", dsk: "0", vm: "desk" };
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const SETF = {
 tmp: v => { VIS("tmp_proc", v === "proc"); VIS("tmp_perf", v === "perf"); $("tm_proc").classList.toggle("on", v === "proc"); $("tm_perf").classList.toggle("on", v === "perf"); },
 brp: v => { ["new", "vbh", "vbd", "ub"].forEach(k => VIS("bp_" + k, v === k)); $("br_tabt").textContent = { new: "New tab", vbh: "Oracle VirtualBox", vbd: "Downloads - Oracle VirtualBox", ub: "Download Ubuntu Desktop" }[v]; $("br_url2").textContent = v === "vbd" ? "/wiki/Downloads" : v === "ub" ? "/download/desktop" : ""; },
 dl: v => { VIS("dlp", v !== "0"); VIS("dl1", v !== "0"); VIS("dl2", v === "2"); },
 inp: v => { ["1", "2", "3", "4"].forEach(k => VIS("ip" + k, v === k)); },
 vbm: v => { VIS("vb_item", v !== "0"); VIS("vb_det", v !== "0"); VIS("vb_welcome", v === "0"); $("vb_state").textContent = v === "run" ? "Running" : "Powered Off"; $("vb_state").classList.toggle("run", v === "run"); },
 wz: v => { ["1", "2", "3", "4", "5"].forEach(k => VIS("wzp" + k, v === k)); VIS("wz_next", v !== "5"); VIS("wz_fin", v === "5"); },
 wzos: v => document.querySelectorAll("#w_wz .wzos").forEach(e => e.style.visibility = v === "1" ? "inherit" : "hidden"),
 vm: v => { ["boot", "inst", "login", "desk"].forEach(k => VIS("vm_" + k, v === k)); }
};
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
function evPrev(k, e) { const L2 = EV.set[k] || []; const i = L2.indexOf(e); return i > 0 ? L2[i - 1] : null; }
function fadeQ(k, onv, t, din = 0.22, dout = 0.15) {
 const isOn = v => onv instanceof Array ? onv.includes(v) : v === onv;
 const e = evAt(k, t); if (!e) return 0; const p = evPrev(k, e), was = p && isOn(p.v);
 if (isOn(e.v)) return was ? 1 : eo(clamp((t - e.t) / din));
 return was ? 1 - clamp((t - e.t) / dout) : 0;
}
function showQ(id, q, tr) { const el = $(id); el.style.visibility = q > 0.001 ? "inherit" : "hidden"; el.style.opacity = q; if (tr !== undefined) el.style.transform = tr; }
const SLD = { mem: ["wz_mem", "wz_memv", 2048, 4096, 16384, v => Math.round(v) + " MB"], cpu: ["wz_cpu", "wz_cpuv", 1, 2, 12, v => String(Math.round(v))], dsk: ["wz_dsk", "wz_dskv", 25, 25, 100, v => v.toFixed(2) + " GB"] };
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const top = topWin(t); Object.keys(WINS).forEach(w => { const el = $("tbi_" + w); if (!el) return; const o = isOpen(w, t); el.classList.toggle("op", o); el.classList.toggle("act", o && w === top); }); }
 // typing carets + default text hidden once the user types
 ["br_url", "wz_name", "wz_user", "wz_pw", "vm_pw"].forEach(k => { const L2 = EV.type[k] || []; const on = L2.some(q => t >= q.a - 0.2 && t < q.b + 0.6); if (!on) $(k + "car").style.visibility = "hidden"; });
 { const L2 = EV.type["wz_user"] || []; VIS("wz_userd", !L2.some(q => t >= q.a)); }
 { const L2 = EV.type["wz_pw"] || []; VIS("wz_pwd", !L2.some(q => t >= q.a)); }
 { const e = (EV.set["inp"] || []).find(q => q.v === "4"); VIS("d_vb", !!e && t >= e.t); }
 // sliders
 Object.entries(SLD).forEach(([k, [id, vid, a, b, max, fmt]]) => { const e = evAt(k, t), p = e && e.v === "1" ? eio(clamp((t - e.t) / 0.7)) : 0, v = a + (b - a) * p;
  const frac = k === "dsk" ? Math.log(v / 0.004) / Math.log(2048 / 0.004) : (k === "cpu" ? (v - 1) / (max - 1) : (v - 4) / (max - 4));
  $(id + "_k").style.left = (frac * 100) + "%"; $(vid).textContent = fmt(v); });
 // installer progress
 { const e = evAt("inp", t); $("in_prog").style.width = (e && e.v === "3" ? clamp((t - e.t) / 1.6) * 100 : 0) + "%"; }
 // driver prompt
 { const q = fadeQ("drv", "1", t, 0.18, 0.15); showQ("o_drv", q, `scale(${lerp(0.94, 1, q)})`); }
 // VM screens
 { const e = evAt("vm", t); if (e && e.v === "inst") $("vm_prog").style.width = (clamp((t - e.t) / 3.2) * 100) + "%"; $("vm_spin").style.transform = `rotate(${(t * 360) % 360}deg)`; }
 // share card
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta");
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F629}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
