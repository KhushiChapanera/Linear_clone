let items = document.querySelectorAll(".nav-menus > li");

items.forEach(function (items) {
    let link = items.querySelector("a");

    if (!link) return;

    let name = link.textContent.trim();

    if (name == "Product" || name == "Resources") {
        let card = document.createElement("div");
        card.classList.add("hover-menu");
        if (name == "Resources") card.classList.add("narrow"); 

        if (name == "Product") {
            card.innerHTML = `
            <div class="hover-grid">
        <div>
            <small>Plan</small>
            <a href="#"><b>Planning</b><span>Roadmaps and priorities</span></a>
            <a href="#"><b>Workspace</b><span>One place for every task</span></a>
        </div>
        <div>
            <small>Build</small>
            <a href="#"><b>Workbench</b><span>A smarter space for your work</span></a>
            <a href="#"><b>AI Agent</b><span>Your AI project partner</span></a>
        </div>
        <div>
            <small>Review</small>
            <a href="#"><b>Smart Review</b><span>Review every task</span></a>
            <a href="#"><b>Insights</b><span>Analytics and dashboards</span></a>
        </div>
        <div>
            <small>Other</small>
            <a href="#"><b>Integrations</b></a>
            <a href="#"><b>Security</b></a>
            <a href="#"><b>Changelog</b></a>
        </div>
    </div>
    <div class="hover-bottom">
        <span><b>New</b> &nbsp; Autopilot updates</span>
        <span>Learn more →</span>
    </div>
             `;
        } else {
            card.innerHTML = `
           <div class="hover-grid">
        <div>
            <small>Learn</small>
            <a href="#"><b>Documentation</b><span>Guides and how-tos</span></a>
            <a href="#"><b>Tutorials</b><span>Get started step by step</span></a>
        </div>
        <div>
            <small>Explore</small>
            <a href="#"><b>Blog</b><span>News and stories</span></a>
            <a href="#"><b>Changelog</b><span>What's new in TASKOR</span></a>
        </div>
        <div>
            <small>Support</small>
            <a href="#"><b>Help Center</b><span>Answers and support</span></a>
            <a href="#"><b>Developer API</b><span>Build on top of TASKOR</span></a>
        </div>
    </div>
  `;
        }

        items.classList.add("hover-perent");
        items.appendChild(card);

        items.addEventListener("mouseenter", function(){
            card.classList.add("show");
        });

        items.addEventListener("mouseleave", function(){
            card.classList.remove("show");
        });
    }
});




const $ = s => document.querySelector(s), sleep = ms => new Promise(r => setTimeout(r, ms));
let view = "dashboard";
const res = [];

async function wait(ms) {
    await sleep(ms);
    while (view !== "dashboard")
        await new Promise(r => res.push(r))
}

const U = {
    A: ['AK', '#9B8CFF'],
    M: ['MR', '#6FB8FF'],
    S: ['SL', '#FFC46B'],
    J: ['JP', '#5EE0A0']
};

const av = k =>
    `<div class="av" style="background:${U[k][1]}">${U[k][0]}</div>`;

const T = [
    ['Redesign onboarding flow', 'high', ['A', 'M'], 'TSK-101', 0],
    ['Realtime sync engine', 'high', ['S'], 'TSK-102', 35],
    ['Command palette search', 'med', ['J', 'A'], 'TSK-103', 0],
    ['Billing webhooks', 'low', ['M'], 'TSK-104', 60],
    ['Dark mode tokens', 'med', ['S', 'J'], 'TSK-105', 0]
];

const P = {
    high: 'High',
    med: 'Medium',
    low: 'Low'
};

const cols = [0, 1, 2].map(i => $('#c' + i)), lists = cols.map(c => c.querySelector('.list'));

const cards = [], stage = [0, 1, 0, 1, 0];

function count() {
    cols.forEach((c, i) => {
        const e = c.querySelector('em'),
            n = lists[i].children.length;
        if (+e.textContent !== n) {
            e.textContent = n;
            e.classList.remove('bump');
            void e.offsetWidth;
            e.classList.add('bump')
        }
    })
}

function build(t, i, col) {
    const d = document.createElement('div');
    d.className = 'card' + (col == 2 ? ' done' : '');
    d.style.animationDelay = i * .12 + 's';
    d.innerHTML = `<div class="row"><span class="tag ${t[1]}">${P[t[1]]}</span><span class="id">${t[3]}</span></div><h4>${t[0]}</h4><div class="row"><div class="avs">${t[2].map(av).join('')}</div><span class="pc">0%</span></div><div class="bar"><i></i></div>`;
    d._p = 0;
    lists[col].appendChild(d);
    return d
}

function prog(d, v, ms) {
    const b = d.querySelector('.bar i');
    b.style.transitionDuration = ms + 'ms';
    b.style.width = v + '%';
    const s = d._p,
        t0 = performance.now();
    d._p = v;
    const pc = d.querySelector('.pc');
    (function f(n) {
        const k = Math.min(1, (n - t0) / ms);
        pc.textContent = Math.round(s + (v - s) * k) + '%';
        if (k < 1) requestAnimationFrame(f)
    })(t0)
}

function feed(who, html, q) {
    const e = document.createElement('div');
    e.className = 'ev';
    e.innerHTML = `${av(who)}<div><div><b>${U[who][0]}</b> ${html}</div>${q ? `<q>${q}</q>` : ''}<small>just now</small></div>`;
    $('#fl').prepend(e);
    while ($('#fl').children.length > 7) $('#fl').lastChild.remove()
}

function badge(id, d) {
    const b = $(id);
    b.textContent = Math.max(0, +b.textContent + d);
    b.style.display = +b.textContent ? '' : 'none';
    b.classList.remove('pop');
    void b.offsetWidth;
    b.classList.add('pop')
}

async function move(d, to) {
    const a = d.getBoundingClientRect(),
        ar = $('.app').getBoundingClientRect(),
        cu = $('#cur'),
        z = $('.app').currentCSSZoom || 1;
    cu.style.transform = `translate(${(a.left - ar.left + a.width * .6) / z}px,${(a.top - ar.top + a.height * .5) / z}px)`;
    cu.style.opacity = 1;
    await wait(700);
    d.classList.add('lift');
    cols[to].classList.add('glow');
    await wait(350);
    const c = cols[to].getBoundingClientRect();
    cu.style.transform = `translate(${(c.left - ar.left + c.width * .6) / z}px,${(c.top - ar.top) / z + 70}px)`;

    const sibs = [...lists[d.parentNode === lists[0] ? 0 : d.parentNode === lists[1] ? 1 : 2].children].filter(x => x !== d);
    const old = sibs.map(x =>
        [x, x.getBoundingClientRect().top]
    );

    lists[to].appendChild(d);
    d.style.animation = 'none';
    const b = d.getBoundingClientRect();
    d.style.transition = 'none';
    d.style.transform = `translate(${(a.left - b.left) / z}px,${(a.top - b.top) / z}px)`;
    old.forEach(([x, t]) => {
        x.style.transition = 'none';
        x.style.transform = `translateY(${(t - x.getBoundingClientRect().top) / z}px)`
    }
    );
    void d.offsetWidth;
    [d, ...sibs].forEach(x => {
        x.style.transition = '';
        x.style.transform = ''
    }
    );
    await wait(700);
    d.classList.remove('lift');
    cols[to].classList.remove('glow');
    d.classList.toggle('done', to == 2);
    count();
    cu.style.opacity = 0
}

async function run() {
    lists.forEach(l => l.innerHTML = '');
    $('#fl').innerHTML = '';
    $('#vel').textContent = '0';
    $('#ib').textContent = 3;
    $('#mb').textContent = 5;
    cards.length = 0;

    T.forEach((t, i) =>
        cards.push(build(t, i, stage[i]))
    );
    count();
    await wait(900);

    cards.forEach((d, i) => {
        if (T[i][4])
            prog(d, T[i][4], 1600)
    });

    feed('S', 'updated <b>Realtime sync engine</b> to 35%');
    await wait(1800);

    prog(cards[1], 80, 2200);
    feed('M', 'commented on <b>Billing webhooks</b>', 'Stripe retries look solid ✨');
    badge('#ib', 1);
    await wait(2200);

    await move(cards[0], 1);
    prog(cards[0], 30, 1600);
    feed('A', 'moved <b>Redesign onboarding</b> to In Progress');
    badge('#mb', 1);
    await wait(1800);

    prog(cards[1], 100, 1400);
    await wait(1200);

    await move(cards[1], 2);
    feed('S', 'completed <b>Realtime sync engine</b> 🎉');
    $('#vel').textContent = '21';
    badge('#ib', 1);
    await wait(1500);

    prog(cards[3], 100, 1400);
    prog(cards[0], 65, 1800);
    feed('J', 'commented on <b>Command palette</b>', 'Fuzzy match is blazing fast ⚡');
    await wait(1800);

    await move(cards[3], 2);
    feed('M', 'shipped <b>Billing webhooks</b> to production');
    $('#vel').textContent = '34';
    badge('#mb', -1);
    await wait(1500);

    await move(cards[2], 1);
    prog(cards[2], 40, 1500);
    feed('A', 'assigned <b>Dark mode tokens</b> to J. P.');
    badge('#ib', 1);
    await wait(3200);

    cards.forEach(c => {
        c.style.transition = 'opacity .8s';
        c.style.opacity = 0
    });
    await wait(900);
    run()
}


const IC = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>',
    issues: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    projects: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    roadmap: '<path d="M4 6h10M4 12h16M4 18h8"/>',
    cycles: '<path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/>',
    reports: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M17 11a3 3 0 0 0 0-6M19 14c1.5.8 2.5 2.5 2.5 6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'
};

const NAV = [
    ['Workspace'],
    ['dashboard', 'Dashboard'],
    ['inbox', 'Inbox', 'ib', 3],
    ['issues', 'My Issues', 'mb', 5],
    ['projects', 'Projects'],
    ['activity', 'Activity'],
    ['Plan'],
    ['roadmap', 'Roadmap'],
    ['cycles', 'Cycles'],
    ['reports', 'Reports'],
    ['Teams'],
    ['team', 'Members'],
    ['settings', 'Settings']
];

$('#nv').innerHTML = NAV.map(n =>
    n.length == 1 ? `<div class="grp">${n[0]}</div>` : `<div class="nav${n[0] == 'dashboard' ? ' on' : ''}" data-v="${n[0]}" tabindex="0"><svg viewBox="0 0 24 24">${IC[n[0]]}</svg><span>${n[1]}</span>${n[2] ? `<b class="badge" id="${n[2]}">${n[3]}</b>` : ''}</div>`).join('');

const VT = {
    inbox: ['Inbox', 'Notifications and mentions'],
    issues: ['My Issues', 'Assigned to you'],
    projects: ['Projects', '4 active projects'],
    activity: ['Activity', 'Everything happening in Nova'],
    roadmap: ['Roadmap', 'Nov – Feb plan'],
    cycles: ['Cycles', 'Sprint history'],
    reports: ['Reports', 'Last 8 weeks'],
    team: ['Members', '4 people'],
    settings: ['Settings', 'Workspace preferences']
};

const SC = {
    Todo: '#8A8DA0', 'In Progress': '#9B8CFF',
    Done: '#5EE0A0'
};
let flt = 'All';

const ISS = [
    ['TSK-101', 'Redesign onboarding flow', 'high', 'Todo', 'A', 'Dec 3'],
    ['TSK-102', 'Realtime sync engine', 'high', 'Done', 'S', 'Nov 27'],
    ['TSK-103', 'Command palette search', 'med', 'In Progress', 'A', 'Dec 5'],
    ['TSK-104', 'Billing webhooks', 'low', 'Done', 'M', 'Nov 28'],
    ['TSK-105', 'Dark mode tokens', 'med', 'In Progress', 'A', 'Dec 6'],
    ['TSK-106', 'Mobile push notifications', 'high', 'Todo', 'A', 'Dec 9'],
    ['TSK-107', 'Audit log export', 'low', 'Todo', 'M', 'Dec 12'],
    ['TSK-108', 'Keyboard shortcut sheet', 'med', 'Todo', 'A', 'Dec 10']
];

const INB = [
    ['M', 'commented on <b>Billing webhooks</b>', 'Stripe retries look solid', '2m'],
    ['S', 'mentioned you in <b>Realtime sync engine</b>', '@AK can you review the diff?', '14m'],
    ['J', 'assigned <b>Command palette search</b> to you', '', '1h'],
    ['M', 'changed priority of <b>Audit log export</b> to Low', '', '3h'],
    ['S', 'finished reviewing <b>Dark mode tokens</b>', '', '5h'],
    ['J', 'commented on <b>Mobile push</b>', 'Need the APNs keys', '1d']
];

const PR = [
    ['Orbit', 'Sprint 24 core product', 72, 'A', 'Dec 14'],
    ['Nebula API', 'Public REST + webhooks', 48, 'M', 'Jan 20'],
    ['Pulse Mobile', 'iOS and Android apps', 31, 'J', 'Feb 10'],
    ['Atlas Docs', 'Docs and help center', 89, 'S', 'Dec 2']
];

const ACT = [
    ['S', 'completed <b>Realtime sync engine</b>', '1h'],
    ['M', 'shipped <b>Billing webhooks</b> to production', '2h'],
    ['A', 'created project <b>Pulse Mobile</b>', '4h'],
    ['J', 'commented on <b>Command palette</b>', '5h'],
    ['M', 'opened <b>Audit log export</b>', 'Yesterday'],
    ['S', 'closed cycle <b>Sprint 23</b>', 'Yesterday'],
    ['A', 'invited <b>Jay P.</b> to the workspace', '2d'],
    ['J', 'moved <b>Dark mode tokens</b> to In Progress', '2d']
];

const RM = [
    ['Onboarding v2', 0, 38],
    ['Realtime sync', 10, 40],
    ['Billing', 30, 34],
    ['Mobile apps', 45, 48],
    ['Public API', 60, 36]
];

const CY = [
    ['Sprint 24', 68, 'Active'],
    ['Sprint 23', 100, 'Done'],
    ['Sprint 22', 94, 'Done'],
    ['Sprint 21', 100, 'Done']
];

const TM = [
    ['A', 'Aarav K.', 'Product design', 64],
    ['M', 'Meera R.', 'Backend', 82],
    ['S', 'Sahil L.', 'Platform', 47],
    ['J', 'Jay P.', 'Frontend', 71]
];

const bar = w => `<div class="bar"><i data-w="${w}"></i></div>`;
const VR = {
    inbox() {
        const n = +$('#ib').textContent;
        return '<div class="chips"><button class="chip" id="mark">Mark all read</button></div><div class="list2">' + INB.map(
            (e, i) => `<div class="it" data-i="${i}"
             style="animation-delay:${i * .06}s">${av(e[0])}
             <div class="t"><div>${e[1]}</div>${e[2] ? `<span>${e[2]}</span>` : ''}
             </div><small class="id">${e[3]}</small>${i < n ? '<i class="un"></i>' : ''}
             </div>`).join('') + '</div>'
    },

    issues() {
        return '<div class="chips">' +
            ['All', 'Todo', 'In Progress', 'Done'].map(x =>
                `<button class="chip${x == flt ? ' on' : ''}" 
            data-f="${x}">${x}</button>`).join('') + '</div><div class="list2">' + ISS.filter(x => x[4] == 'A' && (flt == 'All' || x[3] == flt)).map((x, i) => `<div class="it" style="animation-delay:${i * .06}s"><span class="id">${x[0]}</span><div class="t">${x[1]}</div><span class="tag ${x[2]}">${P[x[2]]}</span><span class="tag" style="background:rgba(255,255,255,.06);color:${SC[x[3]]}">${x[3] == 'In Progress' ? '<i class="sp"></i>' : ''}${x[3]}</span><small class="id">${x[5]}</small></div>`).join('') + '</div>'
    },

    projects() {
        return '<div class="grid">' + PR.map((p, i) =>
            `<div class="box${i ? '' : ' hot'}" 
         style="animation-delay:${i * .08}s">
         <div class="row"><h4>${p[0]}</h4>${av(p[3])}
         </div><p>${p[1]}</p><div class="row" style="margin-top:12px"><span class="pc"><span data-n="${p[2]}" 
         data-s="%">0%</span> complete</span><span class="id">Due ${p[4]}
         </span></div>${bar(p[2])}</div>`).join('') + '</div>'
    },

    activity() {
        return '<div class="list2" style="gap:14px">' + ACT.map((e, i) =>
            `<div class="ev" style="animation-delay:${i * .07}s">${av(e[0])}
        <div><div><b>${U[e[0]][0]}</b> ${e[1]}</div><small>${e[2]}
        </small></div></div>`).join('') + '</div>'
    },

    roadmap() {
        return '<div class="box"><div class="mo"><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span></div><div style="position:relative"><i class="tdy"></i>' + RM.map((r, i) => `<div class="gt"><i style="left:${r[1]}%;transition-delay:${.2 + i * .15}s" data-w="${r[2]}">${r[0]}</i></div>`).join('') + '</div></div>'
    },

    cycles() {
        return '<div class="grid">' + CY.map((c, i) =>
            `<div class="box" style="animation-delay:${i * .08}s">
        <div class="row"><h4>${c[0]}</h4><span class="tag ${c[2] == 'Active' ? 'med' : 'low'}">${c[2]}</span></div><p><span data-n="${c[1]}" data-s="%">0%</span> of scope done</p>${bar(c[1])}</div>`).join('') + '</div><div class="box" style="margin-top:12px"><h4>Sprint 24 burndown</h4><svg viewBox="0 0 300 100" style="width:100%;height:auto;max-height:150px;margin-top:8px"><path d="M0 10L300 92" stroke="rgba(255,255,255,.18)" stroke-dasharray="4 5" fill="none"/><path class="dl" pathLength="1" d="M0 10L40 16L80 30L120 33L160 52L200 57L240 74L270 80"/><circle class="dt" cx="270" cy="80" r="4"/></svg></div>'
    },

    reports() {
        return '<div class="grid">' + [
            ['Completed', 128, ''],
            ['Avg cycle time', 3.2, 'd', 1],
            ['Velocity', 34, ''],
            ['Open bugs', 9, '']
        ].map((t, i) =>
            `<div class="box" style="animation-delay:${i * .07}s"><p>${t[0]}</p>
            <div class="n" data-n="${t[1]}" data-s="${t[2]}"${t[3] ? ' data-d="1"' : ''}>0</div></div>`
        ).join('') + '</div><div class="box" style="margin-top:12px"><h4>Issues closed per week</h4><div class="cols">' + [40, 55, 48, 70, 62, 85, 78, 95].map((h, i) => `<div><i data-h="${h}" style="transition-delay:${i * .1}s"></i>W${i + 1}</div>`).join('') + '</div></div>'
    },
    team() {
        return '<div class="grid">' + TM.map((m, i) => `<div class="box" style="animation-delay:${i * .08}s"><div class="row" style="justify-content:flex-start;gap:10px"><span class="pr">${av(m[0])}</span><div><h4>${m[1]}</h4><p>${m[2]}</p></div></div><div class="row" style="margin-top:12px"><span class="pc">Workload</span><span class="pc" data-n="${m[3]}" data-s="%">0%</span></div>${bar(m[3])}</div>`).join('') + '</div>'
    },

    settings() {
        return '<div class="list2">' + [
            ['Desktop notifications', 1],
            ['Weekly email digest', 0],
            ['Auto-archive completed issues', 1],
            ['Compact cards', 0]].map(s =>
                `<div class="it"><div class="t">${s[0]}</div>
                <div class="sw${s[1] ? ' on' : ''}"></div></div>`).join('') + '</div>'
    }
};

function mount() {
    cnt($('#vb'));
    document.querySelectorAll('#vb [data-w]').forEach(e =>
        setTimeout(() =>
            e.style.width = e.dataset.w + '%',
            80));
    document.querySelectorAll('#vb [data-h]').forEach(e =>
        setTimeout(() =>
            e.style.height = e.dataset.h + '%',
            80))
}
function paint() {
    $('#vb').innerHTML = VR[view]();
    mount()
}

function go(v) {
    view = v;
    document.querySelectorAll('.nav').forEach(n =>
        n.classList.toggle('on', n.dataset.v == v));

    const d = v == 'dashboard',
        x = $('#vx'); $('#v-dashboard').classList.toggle('on', d);
    x.classList.toggle('on', !d);
    clearInterval(lv);
    if (d) {
        res.splice(0).forEach(r => r());
        return
    }
    x.innerHTML = `<div class="top"><div><h1>${VT[v][0]}</h1><small>${VT[v][1]}</small></div></div><div class="vi" id="vb"></div>`;
    paint();
    live(v)
}

$('#nv').addEventListener(
    'click', e => {
        const n = e.target.closest('.nav');
        if (n) go(n.dataset.v)
    });

$('#nv').addEventListener(
    'keydown', e => {
        const n = e.target.closest('.nav');
        if (n && (e.key == 'Enter' || e.key == ' ')) {
            e.preventDefault(); go(n.dataset.v)
        }
    });

$('#vx').addEventListener(
    'click', e => {
        const t = e.target,
            c = t.closest('.chip[data-f]');

        if (c) {
            flt = c.dataset.f;
            return paint()
        }
        if (t.closest('#mark')) {
            const n = +$('#ib').textContent;
            if (n)
                badge('#ib', -n);
            toast('All caught up ✓');
            return paint()
        }
        const it = t.closest('.it[data-i]'),
            u = it && it.querySelector('.un');
        if (u) {
            u.remove();
            badge('#ib', -1)
        }

        const s = t.closest('.sw');
        if (s) {
            s.classList.toggle('on');
            toast(s.classList.contains('on') ? 'Enabled ✓' : 'Disabled')
        }
    });

let lv, k = 0;
function cnt(r) {
    r.querySelectorAll('[data-n]').forEach(e => {
        const n = +e.dataset.n,
            sf = e.dataset.s || '',
            dc = e.dataset.d ? 1 : 0,
            t0 = performance.now();
        (function f(t) {
            const q = Math.min(1, (t - t0) / 1300),
                v = n * (1 - Math.pow(1 - q, 3));
            e.textContent = v.toFixed(dc) + sf;
            if (q < 1) requestAnimationFrame(f)
        })(t0)
    })
}

function toast(m) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = m;
    $('.app').appendChild(t);
    setTimeout(() =>
        t.remove(), 1900)
}

const NI = [
    ['J', 'commented on <b>Mobile push</b>', 'APNs keys added 🔑'],
    ['S', 'mentioned you in <b>Audit log export</b>', '@AK quick look?'],
    ['M', 'moved <b>Billing</b> to Done', ''],
    ['A', 'reacted 🎉 to <b>Realtime sync</b>', '']
];

const NA = [
    ['M', 'pushed 3 commits to <b>Nebula API</b>'],
    ['J', 'commented on <b>Pulse Mobile</b>'],
    ['S', 'opened <b>Perf budget</b>'],
    ['A', 'completed <b>Dark mode tokens</b>'],
    ['M', 'started cycle <b>Sprint 25</b>']
];

function drift(f) {
    document.querySelectorAll('#vb .box').forEach(b => {
        const i = b.querySelector('[data-w]'),
            t = b.querySelector('.pc [data-n],.pc[data-n]');
        if (!i || !t) return;
        const n = Math.min(98, Math.max(30, Math.round(f(+i.dataset.w))));
        i.dataset.w = n; i.style.transitionDuration = '1s';
        i.style.width = n + '%'; t.textContent = n + '%'
    })
}
function live(v) {
    const l = () => $('#vb .list2');
    if (v == 'inbox')
        lv = setInterval(() => {
            const L = l();
            if (!L)
                return;
            const e = NI[k++ % NI.length],
                d = document.createElement('div');
            d.className = 'it'; d.dataset.i = 'n';
            d.innerHTML = `${av(e[0])}<div class="t"><div>${e[1]}</div>${e[2] ? `<span>${e[2]}</span>` : ''}</div><small class="id">now</small><i class="un"></i>`;
            L.prepend(d);
            while (L.children.length > 8)
                L.lastChild.remove();
            badge('#ib', 1)
        }, 3800);

    if (v == 'activity')
        lv = setInterval(() => {
            const L = l();
            if (!L)
                return;
            const e = NA[k++ % NA.length],
                d = document.createElement('div');
            d.className = 'ev new';
            d.innerHTML = `${av(e[0])}<div><div><b>${U[e[0]][0]}</b> ${e[1]}</div><small>just now</small></div>`;
            L.prepend(d);
            while (L.children.length > 9)
                L.lastChild.remove()
        }, 3000);

    if (v == 'team')
        lv = setInterval(() =>
            drift(x => x + Math.random() * 16 - 8),
            2400);

    if (v == 'projects')
        lv = setInterval(() =>
            drift(x => x + Math.random() * 3),
            2600)
}

run();