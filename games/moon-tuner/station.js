'use strict';
const stages = [
  ['매표창의 불빛','221','020',2], ['빈 승강장','0220','1222',3],
  ['창문 너머','0221','1010',4], ['막차의 편지','20101','12100',5],
  ['새벽 신호','10210','20011',6], ['첫차의 노래','21200','10001',7]
];
const names = ['도','미','솔'], shapes = ['●','▲','◆'];
const $ = id => document.getElementById(id);
let stage, notes, history, shownHint, marked, selected, locked;
let stars = [], sound = false, context;
const timers = new Set(), voices = new Set();

function rotate(line, i) {
  const result = [...line];
  result[i] = (Number(result[i])+1)%3;
  result[i+1] = (Number(result[i+1])+2)%3;
  return result.join('');
}
function firstHint(line, goal) {
  const seen = new Set([line]), queue = [[line, null]];
  for (let j=0; j<queue.length; j++) {
    const [current, first] = queue[j];
    for (let i=0; i<current.length-1; i++) {
      const next = rotate(current,i);
      if (next === goal) return first ?? i;
      if (!seen.has(next)) { seen.add(next); queue.push([next, first ?? i]); }
    }
  }
}
function stopMusic() {
  for (const timer of timers) clearTimeout(timer);
  timers.clear();
  for (const voice of voices) voice.stop();
  voices.clear();
  document.querySelectorAll('.beat').forEach(el=>el.classList.remove('beat'));
}
function tone(note) {
  if (!sound || !context || context.state !== 'running') return;
  const osc=context.createOscillator(), gain=context.createGain(), now=context.currentTime;
  osc.type='triangle'; osc.frequency.value=[261.63,329.63,392][note];
  gain.gain.setValueAtTime(.001,now); gain.gain.exponentialRampToValueAtTime(.12,now+.014);
  gain.gain.exponentialRampToValueAtTime(.001,now+.20);
  osc.connect(gain); gain.connect(context.destination); voices.add(osc);
  osc.onended=()=>{voices.delete(osc);osc.disconnect();gain.disconnect();};
  osc.start(); osc.stop(now+.21);
}
function play(indices, whole=false) {
  stopMusic();
  if(document.hidden) return;
  let delay=0;
  function after(ms, fn) {
    const timer=setTimeout(()=>{timers.delete(timer);fn();},ms);
    timers.add(timer);
  }
  for(const index of indices) {
    [...stages[index][2]].forEach((note,i)=>{
      const el=whole ? $('ticket').children[index] : $('target').children[i];
      after(delay,()=>{el.classList.add('beat');tone(note);});
      after(delay+180,()=>el.classList.remove('beat'));
      delay+=240;
    });
    delay+=360;
  }
}
function announce(message) { $('status').textContent=message; }
function ticket() {
  $('ticket').replaceChildren(...stages.map((s,i)=>{
    const windowPane=document.createElement('span');
    if(stars[i]) windowPane.className='lit stamp';
    windowPane.title=s[0]+(stars[i]?' · '+stars[i]+'별':'');
    return windowPane;
  }));
  $('ticket').setAttribute('aria-label','완성한 마디 '+stars.length+'개');
}
function preview(i) {
  selected=i;
  const next=rotate(notes,i);
  $('preview').textContent=(i+1)+'번 회전 후  ·  '+shapes[next[i]]+' '+names[next[i]]+'  /  '+shapes[next[i+1]]+' '+names[next[i+1]];
}
function row(id,line,goal,changed) {
  $(id).replaceChildren(...[...line].map((n,i)=>{
    const cell=document.createElement('span'), matched=id==='current' && n===goal[i];
    cell.className='note'+(matched?' match':'')+(i===changed || i===changed+1?' turn':'');
    cell.innerHTML='<b>'+shapes[n]+'</b><small>'+names[n]+'</small>'+(matched?'<i aria-label="일치">✓</i>':'');
    return cell;
  }));
}
function render(changed=-3) {
  const [name,,goal]=stages[stage];
  $('scene').textContent=(stage+1)+'/6 · '+name;
  $('count').textContent=history.length+'수';
  $('work').style.setProperty('--n',notes.length);
  row('target',goal,goal,-3); row('current',notes,goal,changed);
  [...$('handles').children].forEach((button,i)=>{
    button.disabled=locked;
    button.classList.toggle('mark',i===marked);
  });
  $('undo').disabled=locked || !history.length;
  $('hint').disabled=$('reset').disabled=locked;
  $('next').hidden=!locked; preview(selected);
}
function begin(index) {
  stopMusic();stage=index;notes=stages[index][1];history=[];
  selected=0;marked=null;shownHint=false;locked=false;
  $('work').hidden=false;$('final').hidden=true;
  $('handles').replaceChildren(...Array.from({length:notes.length-1},(_,i)=>{
    const button=document.createElement('button');
    button.className='knob';button.textContent='↻'+(i+1)+'↺';
    button.setAttribute('aria-label',(i+1)+'번 손잡이, 왼쪽 음통 올리고 오른쪽 내리기');
    button.onfocus=()=>preview(i);button.onclick=()=>move(i);
    return button;
  }));
  render();ticket();announce('');
}
function move(i) {
  if(locked) return;
  stopMusic();history.push(notes);notes=rotate(notes,i);selected=i;marked=null;
  locked=notes===stages[stage][2];render(i);
  if(locked) {
    const extra=history.length-stages[stage][3];
    const score=Math.min(shownHint?2:3,extra===0?3:extra<=2?2:1);
    stars.push(score);ticket();
    announce(stages[stage][0]+' 완성 · '+score+'별');
    $('next').textContent=stage===5?'첫차 출발':'다음 마디';
    $('next').focus();play([stage]);
  } else announce((i+1)+'번 회전 · '+[...notes].map(n=>names[n]).join(', ')+' · '+history.length+'수');
}
$('undo').onclick=()=>{if(locked||!history.length)return;stopMusic();notes=history.pop();marked=null;render();announce('한 수 되감았습니다. '+history.length+'수');};
$('hint').onclick=()=>{if(locked)return;marked=firstHint(notes,stages[stage][2]);shownHint=true;render();announce('힌트 · '+(marked+1)+'번 손잡이를 돌려 보세요.');};
$('reset').onclick=()=>{begin(stage);$('handles').firstChild.focus();announce('이 마디를 다시 시작합니다.');};
$('next').onclick=()=>{
  if(!locked || $('work').hidden)return;
  if(stage<5){begin(stage+1);$('handles').firstChild.focus();return;}
  stopMusic();$('work').hidden=$('next').hidden=true;$('final').hidden=false;
  $('total').textContent='여섯 마디 완성 · '+stars.reduce((a,b)=>a+b,0)+' / 18별';
  announce('첫차가 역을 떠납니다.');$('song').focus();play(stages.map((_,i)=>i),true);
};
$('again').onclick=()=>{stars=[];begin(0);$('handles').firstChild.focus();};
$('listen').onclick=()=>play([stage]);
$('song').onclick=()=>play(stages.map((_,i)=>i),true);
$('sound').onclick=async()=>{
  stopMusic();sound=!sound;
  if(sound)try{context ||= new AudioContext();await context.resume();}
  catch{sound=false;announce('이 환경에서는 시각 박자로 재생합니다.');}
  $('sound').setAttribute('aria-pressed',String(sound));
  $('sound').textContent=sound?'소리 켜짐':'소리 꺼짐';
};
document.addEventListener('keydown',e=>{
  if(e.repeat && (e.key==='Enter'||e.key===' ')){e.preventDefault();return;}
  const buttons=[...$('handles').children],i=buttons.indexOf(e.target);
  if(i<0 || !['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();buttons[(i+buttons.length+(e.key==='ArrowRight'?1:-1))%buttons.length].focus();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMusic();});
window.addEventListener('pagehide',stopMusic);
begin(0);
