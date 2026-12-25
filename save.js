// Сохранение: копия на устройстве + личная запись в аккаунте Claude (видна только самому игроку).
// Побеждает сохранение, где заработано больше, поэтому новое устройство не затрёт старый прогресс.
const SKEYS=['salonSer','salonCoins','salonLamp','salonHall','salonSeen','salonHero','salonOwn','salonSkill','salonGiftD','salonGiftN','salonT'],LKEYS=['salonBoss','salonDry','salonMute','salonVol','salonMus'];
const TGX=typeof TGA!='undefined'&&TGA?TGA:null,PX=TGX&&TGUID?'tg'+TGUID+'_':'';
const mem={};let disk=true;
try{for(const k of[...SKEYS,...LKEYS]){const v=localStorage.getItem(PX+k);if(v!=null)mem[k]=v}localStorage.setItem('salonOk','1');if(!mem.salonT&&SKEYS.some(k=>mem[k]!=null)){mem.salonT='1';localStorage.setItem(PX+'salonT','1')}}catch(e){disk=false}
const put=(k,v)=>{mem[k]=v;try{localStorage.setItem(PX+k,v)}catch(e){}};
const LS=new Proxy(mem,{set(m,k,v){v=String(v);if(m[k]!==v){put(k,v);if(SKEYS.includes(k)){put('salonT',String(Date.now()));CLOUD.later()}}return true}});
const CLOUD={doc:null,mode:'wait',worth:()=>0,adopt:null,busy:false,again:false,tm:0,
later(){clearTimeout(this.tm);this.tm=setTimeout(()=>this.sync(),700)},
pack(){const s={};for(const k of SKEYS)if(mem[k]!=null)s[k]=mem[k];return s},
async sync(){if(!this.doc)return;if(this.busy){this.again=true;return}this.busy=true;try{
const snap=await this.doc.get();if(snap.metadata&&snap.metadata.fromCache)throw 0;
const d=snap.exists?snap.data():null,r={};if(d&&d.s)for(const k of SKEYS)if(typeof d.s[k]=='string')r[k]=d.s[k];
const l=this.pack(),wr=this.worth(r),wl=this.worth(l),tr=+r.salonT||0,tl=+l.salonT||0;
if(d&&(wr>wl||wr==wl&&tr>tl))this.adopt&&this.adopt(r);
else if(tl&&tl!=tr)await this.doc.set({s:l});
this.mode='acct'}catch(e){if(this.mode=='wait')this.mode='retry';clearTimeout(this.tm);this.tm=setTimeout(()=>this.sync(),15000)}
this.busy=false;if(this.again){this.again=false;this.later()}},
async start(){try{if(TGX){if(!TGDOC){this.mode='dev';return}this.doc=TGDOC;await this.sync();return}if(!window.claude||!claude.use){this.mode='dev';return}const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]),id=db&&user?await user.id():null;if(!id){this.mode='dev';return}this.doc=db.doc('data/users/'+id+'/salon');await this.sync()}catch(e){this.mode='dev'}}};
