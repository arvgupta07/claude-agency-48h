// Renders the film to MP4.   node render.mjs            -> bachat-labs-explainer.mp4
//                            node render.mjs still 12.5 -> still-12.5.png (one frame at 12.5 s)
// Needs: Node 22+, Google Chrome, ffmpeg. No npm install.
import {spawn} from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {fileURLToPath,pathToFileURL} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url)), FPS=30;
const chrome=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome'].find(p=>p&&fs.existsSync(p));
if(!chrome) throw new Error('Chrome not found. Set the CHROME environment variable to its path.');
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'bachat-')), sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cp=spawn(chrome,['--headless=new','--remote-debugging-port=0','--no-first-run',`--user-data-dir=${prof}`,'about:blank'],{stdio:'ignore'});
const pf=path.join(prof,'DevToolsActivePort'); while(!fs.existsSync(pf)||!fs.readFileSync(pf,'utf8').includes('\n')) await sleep(100);
const port=fs.readFileSync(pf,'utf8').split('\n')[0];
const tab=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==='page');
const ws=new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
let id=0; const wait=new Map(); ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){wait.get(d.id)(d);wait.delete(d.id);}};
const send=(method,params={})=>new Promise(r=>{wait.set(++id,r);ws.send(JSON.stringify({id,method,params}));});
const run=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw new Error(r.result.exceptionDetails.exception?.description);return r.result.result.value;};
const frame=async t=>Buffer.from((await run(`drawFrame(x,${t});document.getElementById('cv').toDataURL('image/png').slice(22)`)),'base64');
try{
  await send('Page.navigate',{url:pathToFileURL(path.join(dir,'index.html')).href});
  for(let i=0;!(await run(`typeof drawFrame==='function'&&typeof x!=='undefined'&&document.readyState==='complete'`));i++){if(i>100)throw new Error('The page did not load. Open index.html in Chrome and check config.js for a missing comma or quote.');await sleep(100);}
  const [mode,...a]=process.argv.slice(2);
  if(mode==='still'){for(const t of a)fs.writeFileSync(path.join(process.env.OUT||dir,`still-${t}.png`),await frame(+t));}
  else{ const out=path.join(process.env.OUT||dir,'bachat-labs-explainer.mp4'), N=30*FPS;
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','png','-i','-','-i',path.join(dir,'music.wav'),
      '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slow','-crf','14','-profile:v','high','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-color_range','tv',
      '-c:a','aac','-b:a','256k','-ar','48000','-t','30','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
    const done=new Promise((r,j)=>{ff.on('close',k=>k?j(new Error('ffmpeg failed')):r());ff.on('error',()=>j(new Error('ffmpeg not found')));});
    for(let f=0;f<N;f++){if(!ff.stdin.write(await frame(f/FPS)))await new Promise(r=>ff.stdin.once('drain',r));if(f%90===0)console.log(`${Math.round(f/N*100)}%`);}
    ff.stdin.end();await done;console.log('Done:',out);}
}finally{ws.close();cp.kill();await sleep(500);try{fs.rmSync(prof,{recursive:true,force:true});}catch{}}
