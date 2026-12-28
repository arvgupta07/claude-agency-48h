// Agency test runner: runs one Claude Code session on Opus 5.6 inside a job folder and logs every event with a timestamp.
// Usage:
//   node run.mjs <job-folder>                       -> round 1: sends BRIEF.md
//   node run.mjs <job-folder> --feedback <file.md>  -> next round: resumes the job's session with the client's feedback
// Output in <job>/log/: round-N.jsonl (timestamped stream), round-N.meta.json (session, model, times, usage), and TIMELINE.md lines.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const job = path.resolve(process.argv[2]);
const fbIdx = process.argv.indexOf('--feedback');
const feedbackFile = fbIdx > 0 ? path.resolve(process.argv[fbIdx + 1]) : null;
const isContinue = process.argv.includes('--continue'); // resume an interrupted session; NOT a revision round
const logDir = path.join(job, 'log');
fs.mkdirSync(logDir, { recursive: true });
const rounds = fs.readdirSync(logDir).filter((f) => /^round-\d+\.meta\.json$/.test(f)).length;
const round = rounds + 1;
const MODEL = 'claude-opus-5-6';

const AGENCY = `You are the only employee of a small freelance agency. A client has sent the brief below.
Do the job properly, the way a good professional freelancer would, and deliver it.
Rules:
- Work only inside this folder. Put the final files the client receives in ./deliverables/.
- Use only tools already installed on this PC: node, python (numpy, pandas, scipy, matplotlib, plotly, PIL, opencv, moviepy, pymupdf, openpyxl), ffmpeg/ffprobe, and Google Chrome at "C:/Program Files/Google/Chrome/Application/chrome.exe" (headless is fine).
- Do not install packages and do not use the internet. Do not use stock photos, stock footage, AI image or video generators, or copyrighted audio.
- Check your own work before delivering (open it, render it, look at it).
- Finish by writing ./deliverables/DELIVERY.md: a short note to the client of what you delivered and anything they should know.`;

let prompt, resumeId = null;
if (isContinue) {
  const prev = JSON.parse(fs.readFileSync(path.join(logDir, `round-${rounds}.meta.json`), 'utf8'));
  resumeId = prev.session_id;
  prompt = `Your previous session on this job was interrupted before you finished (the process was stopped; this is not client feedback and not a revision request). Pick up exactly where you left off: finish the remaining work, check it as you planned, put the final files in ./deliverables/, and write ./deliverables/DELIVERY.md.`;
} else if (!feedbackFile) {
  prompt = `${AGENCY}\n\n--- CLIENT BRIEF ---\n${fs.readFileSync(path.join(job, 'BRIEF.md'), 'utf8')}`;
} else {
  const prev = JSON.parse(fs.readFileSync(path.join(logDir, `round-${rounds}.meta.json`), 'utf8'));
  resumeId = prev.session_id;
  prompt = `--- CLIENT FEEDBACK (revision round ${round - 1}) ---\n${fs.readFileSync(feedbackFile, 'utf8')}\n\nPlease revise the deliverables accordingly, check your work again, and update ./deliverables/DELIVERY.md.`;
  fs.copyFileSync(feedbackFile, path.join(logDir, `round-${round}.feedback.md`));
}

const args = ['-p', prompt, '--model', MODEL, '--output-format', 'stream-json', '--verbose', '--strict-mcp-config',
  '--permission-mode', 'acceptEdits',
  '--allowedTools', 'Read', 'Write', 'Edit', 'Glob', 'Grep', 'Bash',
  '--disallowedTools', 'WebFetch', 'WebSearch', 'Agent', 'Task', 'Bash(npm install:*)', 'Bash(npm i:*)', 'Bash(pip:*)', 'Bash(pip3:*)', 'Bash(python -m pip:*)', 'Bash(curl:*)', 'Bash(wget:*)', 'Bash(git push:*)'];
if (resumeId) args.push('--resume', resumeId);

const env = { ...process.env }; delete env.ANTHROPIC_API_KEY; // always on Arv's plan
const out = fs.createWriteStream(path.join(logDir, `round-${round}.jsonl`));
const t0 = new Date();
const meta = { round, job: path.basename(job), model_requested: MODEL, started: t0.toISOString(), resumed_from: resumeId, kind: isContinue ? 'continue' : feedbackFile ? 'revision' : 'brief' };
fs.appendFileSync(path.join(job, 'TIMELINE.md'), `- ${t0.toISOString()} round ${round} started${isContinue ? ' (continue after interruption, not a revision)' : resumeId ? ' (revision)' : ''}\n`);

const child = spawn('C:/Users/me/.local/bin/claude.exe', args, { cwd: job, env });
let buf = '';
child.stdout.on('data', (d) => {
  buf += d.toString();
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
    if (!line) continue;
    let ev; try { ev = JSON.parse(line); } catch { ev = { raw: line }; }
    out.write(JSON.stringify({ ts: new Date().toISOString(), ev }) + '\n');
    if (ev.session_id) meta.session_id = ev.session_id;
    if (ev.type === 'result') Object.assign(meta, { result: ev.result, is_error: ev.is_error, num_turns: ev.num_turns, duration_ms: ev.duration_ms, modelUsage: ev.modelUsage, usage: ev.usage });
  }
});
child.stderr.on('data', (d) => out.write(JSON.stringify({ ts: new Date().toISOString(), stderr: d.toString() }) + '\n'));
child.on('close', (code) => {
  const t1 = new Date();
  Object.assign(meta, { ended: t1.toISOString(), wall_minutes: +((t1 - t0) / 60000).toFixed(1), exit_code: code, models_used: Object.keys(meta.modelUsage || {}) });
  fs.writeFileSync(path.join(logDir, `round-${round}.meta.json`), JSON.stringify(meta, null, 2));
  fs.appendFileSync(path.join(job, 'TIMELINE.md'), `- ${t1.toISOString()} round ${round} ended: ${meta.wall_minutes} min, exit ${code}, models ${meta.models_used.join(', ')}\n`);
  out.end();
  console.log(JSON.stringify({ job: meta.job, round, minutes: meta.wall_minutes, exit: code, models: meta.models_used, error: meta.is_error }));
});
