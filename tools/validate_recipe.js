// Validates vanta.yaml without running txAdmin.
//   node tools/validate_recipe.js            structure and local files only
//   node tools/validate_recipe.js --remote   also checks every repo, branch, URL and file on GitHub (needs the gh CLI)
//
// The parser only understands the subset of YAML this recipe uses: top-level `key: value`, a `tasks:` list of
// `- action:` maps with `key: value` fields, and `file:` given as a value or as a `- item` list.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const remote = process.argv.includes('--remote');
const errors = [];
const fail = (msg) => errors.push(msg);

function unquote(v) {
    v = v.trim();
    if ((v.startsWith("'") && v.endsWith("'")) || (v.startsWith('"') && v.endsWith('"'))) return v.slice(1, -1);
    return v.replace(/\s+#.*$/, '');
}

// ── parse ──
const lines = fs.readFileSync(path.join(root, 'vanta.yaml'), 'utf8').split(/\r?\n/);
const header = {};
const tasks = [];
let inTasks = false, task = null, listKey = null;
lines.forEach((raw, i) => {
    const n = i + 1;
    if (/^\s*(#.*)?$/.test(raw)) return;
    if (/\t/.test(raw)) fail(`line ${n}: tab character`);
    let m;
    if (!inTasks) {
        if (raw === 'tasks:') { inTasks = true; return; }
        if ((m = raw.match(/^([$\w]+):\s*(.*)$/))) { header[m[1]] = unquote(m[2]); return; }
        return fail(`line ${n}: unexpected header line: ${raw}`);
    }
    if ((m = raw.match(/^  - action:\s*(\S+)/))) { task = { action: m[1], line: n }; tasks.push(task); listKey = null; return; }
    if (!task) return fail(`line ${n}: content before first task`);
    if ((m = raw.match(/^    (\w+):\s*(.*)$/))) {
        const value = unquote(m[2]);
        if (value === '') { listKey = m[1]; task[m[1]] = []; } else { listKey = null; task[m[1]] = value; }
        return;
    }
    if ((m = raw.match(/^      - (.+)$/)) && listKey) { task[listKey].push(unquote(m[1])); return; }
    fail(`line ${n}: unexpected indentation or syntax: ${raw}`);
});

// ── structure ──
for (const key of ['$engine', 'name', 'version', 'author', 'description']) {
    if (!header[key]) fail(`header: missing ${key}`);
}
const required = {
    download_github: ['src', 'dest'],
    download_file: ['url', 'path'],
    unzip: ['src', 'dest'],
    move_path: ['src', 'dest'],
    remove_path: ['path'],
    waste_time: ['seconds'],
    replace_string: ['file', 'search', 'replace'],
    connect_database: [],
    query_database: ['file'],
};
for (const t of tasks) {
    if (!required[t.action]) { fail(`line ${t.line}: unknown action ${t.action}`); continue; }
    for (const k of required[t.action]) if (t[k] === undefined) fail(`line ${t.line}: ${t.action} is missing ${k}`);
    if (t.action === 'replace_string' && t.mode && !['template', 'all_vars', 'literal'].includes(t.mode)) fail(`line ${t.line}: bad mode ${t.mode}`);
}

// ── ordering and paths ──
const downloads = tasks.filter((t) => t.action === 'download_github');
const downloadIndex = (p) => {
    const idx = tasks.findIndex((t) => t.action === 'download_github' && (p === t.dest || p.startsWith(t.dest + '/')));
    return idx;
};
const dests = new Set();
for (const d of downloads) {
    if (dests.has(d.dest)) fail(`line ${d.line}: ${d.dest} downloaded twice`);
    dests.add(d.dest);
}
const connectIdx = tasks.findIndex((t) => t.action === 'connect_database');
const cleanupIdx = tasks.findIndex((t) => t.action === 'remove_path' && t.path === './tmp');
tasks.forEach((t, i) => {
    const files = t.action === 'replace_string' ? [].concat(t.file) : t.action === 'query_database' ? [t.file] : [];
    for (const f of files) {
        const d = downloadIndex(f);
        if (d === -1) fail(`line ${t.line}: ${f} is not inside any downloaded folder`);
        else if (d > i) fail(`line ${t.line}: ${f} is used before it is downloaded`);
        if (cleanupIdx !== -1 && cleanupIdx < i && f.startsWith('./tmp/')) fail(`line ${t.line}: ${f} is used after ./tmp is removed`);
    }
    if (t.action === 'query_database' && (connectIdx === -1 || connectIdx > i)) fail(`line ${t.line}: query_database before connect_database`);
});

// files the recipe takes from its own repo (./tmp/vanta) must exist locally
const self = downloads.find((d) => d.dest === './tmp/vanta');
for (const t of tasks) {
    for (const f of [].concat(t.file || [], t.src || [])) {
        if (typeof f === 'string' && f.startsWith('./tmp/vanta/') && !fs.existsSync(path.join(root, f.slice('./tmp/vanta/'.length)))) {
            fail(`line ${t.line}: ${f} is not in this repository`);
        }
    }
}
if (!self) fail('recipe does not download its own repository to ./tmp/vanta');

// ── remote checks ──
function gh(args) {
    return execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}
function repoOf(url) {
    const m = url.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)$/);
    return m && m[1];
}
function rawFile(repo, ref, file) {
    try { return gh(['api', `repos/${repo}/contents/${file}?ref=${ref}`, '-H', 'Accept: application/vnd.github.raw']); } catch { return null; }
}

let remoteChecked = 0;
if (remote) {
    const branchOf = new Map();
    for (const d of downloads) {
        const repo = repoOf(d.src);
        if (!repo) { fail(`line ${d.line}: not a github.com repo URL: ${d.src}`); continue; }
        if (d.dest === './tmp/vanta') continue; // this repository: checked locally above
        let ref = d.ref;
        try {
            if (!ref) ref = gh(['api', `repos/${repo}`, '-q', '.default_branch']).trim();
            // a branch, or a tag (txAdmin downloads any git ref; pinned releases use tags)
            try { gh(['api', `repos/${repo}/branches/${ref}`, '-q', '.name']); }
            catch { gh(['api', `repos/${repo}/git/ref/tags/${ref}`, '-q', '.ref']); }
            branchOf.set(d.dest, { repo, ref });
            remoteChecked++;
        } catch { fail(`line ${d.line}: ${repo} has no branch or tag ${ref}`); }
    }

    for (const t of tasks.filter((x) => x.action === 'download_file')) {
        try {
            const code = execFileSync('curl', ['-s', '-o', process.platform === 'win32' ? 'NUL' : '/dev/null', '-w', '%{http_code}', '-L', '-I', t.url], { encoding: 'utf8' }).trim();
            if (code !== '200') fail(`line ${t.line}: ${t.url} returned HTTP ${code}`);
            remoteChecked++;
        } catch { fail(`line ${t.line}: could not reach ${t.url}`); }
    }

    const locate = (f) => {
        const d = downloads[downloads.findIndex((x) => f.startsWith(x.dest + '/'))];
        const b = d && branchOf.get(d.dest);
        return b && { ...b, file: f.slice(d.dest.length + 1) };
    };

    const patched = new Set();
    for (const t of tasks.filter((x) => x.action === 'replace_string')) {
        for (const f of [].concat(t.file)) {
            const loc = locate(f);
            if (!loc) continue;
            const body = rawFile(loc.repo, loc.ref, loc.file);
            if (body === null) fail(`line ${t.line}: ${loc.repo}/${loc.file} does not exist`);
            else if (!body.includes(t.search)) fail(`line ${t.line}: ${loc.repo}/${loc.file} does not contain ${t.search}`);
            patched.add(f);
            remoteChecked++;
        }
    }

    for (const t of tasks.filter((x) => x.action === 'query_database')) {
        const loc = locate(t.file);
        if (!loc) continue;
        if (rawFile(loc.repo, loc.ref, loc.file) === null) fail(`line ${t.line}: ${loc.repo}/${loc.file} does not exist`);
        remoteChecked++;
    }

    // every downloaded resource that still loads files from qb-core by path must be patched
    for (const [dest, b] of branchOf) {
        const manifest = rawFile(b.repo, b.ref, 'fxmanifest.lua');
        if (manifest === null) continue; // not a resource root (cfx-server-data, map packs)
        const refs = manifest.match(/@qb-core\/[^'"]+/g) || [];
        const file = `${dest}/fxmanifest.lua`;
        for (const r of refs) {
            if (r !== '@qb-core/shared/locale.lua') fail(`${b.repo}: fxmanifest loads ${r}, which the recipe does not patch`);
            else if (!patched.has(file)) fail(`${b.repo}: fxmanifest loads ${r} but ${file} is not in the replace_string list`);
        }
        remoteChecked++;
    }
}

const summary = `${tasks.length} tasks, ${downloads.length} downloads` + (remote ? `, ${remoteChecked} remote checks` : '');
if (errors.length) {
    errors.forEach((e) => console.log('FAIL ' + e));
    console.log(`${summary}: ${errors.length} problem(s)`);
    process.exit(1);
}
console.log(`${summary}: OK`);
