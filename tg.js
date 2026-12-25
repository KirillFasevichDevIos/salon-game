// Мост к Telegram. Вне Telegram (просто браузер) TGA = null, и игра работает как обычная страница.
const TGW=window.Telegram&&window.Telegram.WebApp,TGA=TGW&&TGW.initData?TGW:null,TGPUB=true;
const TGUID=TGA&&TGA.initDataUnsafe&&TGA.initDataUnsafe.user?String(TGA.initDataUnsafe.user.id):'';
const tgHas=v=>TGA&&TGA.isVersionAtLeast(v);
window.INS={t:0,b:0};
function tgInsets(){const a=TGA.safeAreaInset||{},c=TGA.contentSafeAreaInset||{},f=TGA.isFullscreen;window.INS={t:f?(a.top||0)+(c.top||0):0,b:(a.bottom||0)+(c.bottom||0)};if(window.refit)window.refit()}
if(TGA){try{TGA.ready();TGA.expand();
if(tgHas('6.1')){TGA.setHeaderColor('#24030c');TGA.setBackgroundColor('#24030c')}
if(tgHas('7.10'))TGA.setBottomBarColor('#24030c');
if(tgHas('7.7'))TGA.disableVerticalSwipes();
if(tgHas('8.0')){for(const e of['safeAreaChanged','contentSafeAreaChanged','fullscreenChanged','fullscreenFailed'])TGA.onEvent(e,tgInsets);
if(['ios','android','android_x'].includes(TGA.platform)){TGA.requestFullscreen();TGA.lockOrientation&&TGA.lockOrientation()}}
TGA.onEvent('viewportChanged',()=>window.refit&&window.refit());tgInsets()}catch(e){}}
// облако Telegram: одна запись на игрока, до 4096 знаков
const tgCall=(m,...a)=>new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('timeout')),6000);TGA.CloudStorage[m](...a,(e,v)=>{clearTimeout(t);e?no(new Error(e)):ok(v)})});
const TGDOC=tgHas('6.9')&&TGUID?{async get(){const v=await tgCall('getItem','save');let d=null;if(v)try{d=JSON.parse(v)}catch(e){}return{exists:!!d,data:()=>d}},async set(d){const s=JSON.stringify(d);if(s.length>4096)throw new Error('big');await tgCall('setItem','save',s)}}:null;
const tgBuzz=k=>{if(tgHas('6.1'))try{k=='ok'?TGA.HapticFeedback.notificationOccurred('success'):k=='err'?TGA.HapticFeedback.notificationOccurred('error'):TGA.HapticFeedback.impactOccurred('light')}catch(e){}};
// кнопка «Назад» и вопрос перед закрытием во время смены
function tgStart(back,canBack,inShift){if(!TGA)return;let b=null,s=null;if(tgHas('6.1'))TGA.BackButton.onClick(back);
if(tgHas('8.0'))TGA.onEvent('deactivated',()=>window.gameSleep&&window.gameSleep());
setInterval(()=>{const nb=canBack(),ns=inShift();if(tgHas('6.1')&&nb!==b){b=nb;nb?TGA.BackButton.show():TGA.BackButton.hide()}if(tgHas('6.2')&&ns!==s){s=ns;ns?TGA.enableClosingConfirmation():TGA.disableClosingConfirmation()}},250)}
