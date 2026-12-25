// Фоновая музыка «Салон LUXIO»: собственная мелодия, синтезируется на лету. 16 тактов по кругу, около 42 секунд.
const MUSIC=(()=>{
const BEAT=60/92,SW=.6,hz=n=>440*Math.pow(2,(n-69)/12);
// [бас, аккорд]
const CH=[[41,[57,60,64,67]],[38,[57,60,64,65]],[43,[58,62,65,69]],[36,[58,62,64,69]],[45,[55,60,64,67]],[38,[54,60,63,69]],[43,[58,62,65,69]],[36,[58,62,64,67]]];
// мелодия по тактам: [доля, нота, длина]
const ML=[[[0,72,1],[1.5,76,.5],[2,79,1.5]],[[.5,77,.5],[1,76,1],[2.5,72,1.5]],[[0,74,1],[1.5,77,.5],[2,81,1.5]],[[.5,79,.5],[1,76,2]],[[0,79,1],[1.5,76,.5],[2,72,1.5]],[[1,75,.5],[1.5,74,.5],[2,72,1.5]],[[0,70,1],[1,74,1],[2,77,1.5]],[[0,76,3]],
[],[[2,81,.5],[2.5,79,.5],[3,77,1]],[[0,74,2]],[[2,76,.5],[2.5,79,.5],[3,82,1]],[[0,84,1.5],[2,79,1.5]],[[0,78,1],[1.5,75,.5],[2,74,1.5]],[[.5,70,.5],[1,72,.5],[1.5,74,.5],[2,77,1.5]],[[0,72,3]]];
const at=b=>{const i=Math.floor(b),f=b-i;return(i+(f==.5?SW:f))*BEAT};
let nb=null;
function tone(c,o,f,t,d,g,type='sine',a=.008){const s=c.createOscillator(),v=c.createGain();s.type=type;s.frequency.value=f;v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(g,t+a);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(v).connect(o);s.start(t);s.stop(t+d+.02)}
const keys=(c,o,n,t,d,g)=>{tone(c,o,hz(n),t,d,g);tone(c,o,hz(n)*2,t,d*.5,g*.22);tone(c,o,hz(n)*4,t,.12,g*.08)};
const bell=(c,o,n,t,d,g)=>{tone(c,o,hz(n),t,d+.7,g);tone(c,o,hz(n)*4,t,.35,g*.16)};
function brush(c,o,t,g){if(!nb||nb.sampleRate!=c.sampleRate){nb=c.createBuffer(1,c.sampleRate*.1|0,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}const s=c.createBufferSource(),h=c.createBiquadFilter(),v=c.createGain();s.buffer=nb;h.type='highpass';h.frequency.value=6500;v.gain.value=g;s.connect(h).connect(v).connect(o);s.start(t)}
function bar(c,o,i,t){const[b,ch]=CH[i%8],B=x=>t+at(x);
tone(c,o,hz(b),B(0),BEAT*1.6,.34,'triangle',.015);tone(c,o,hz(b+7),B(2),BEAT*1.1,.24,'triangle',.015);tone(c,o,hz(b+12),B(3.5),BEAT*.5,.14,'triangle',.015);
for(const x of i%2?[.5,2,3.5]:[0,1.5,3])ch.forEach((n,k)=>keys(c,o,n,B(x)+k*.012,BEAT*1.5,.075));
for(const[x,n,d]of ML[i%16])bell(c,o,n,B(x),d*BEAT,.17);
for(const x of[0,1,1.5,2,3,3.5])brush(c,o,B(x),x==1||x==3?.16:.07)}
return{BAR:BEAT*4,bar}})();
