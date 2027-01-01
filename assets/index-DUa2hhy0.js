(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Xc="harmony3d_muted_v1";class nd{ctx=null;noiseBuffer=null;ambientGain=null;ambientFilter=null;ambientSource=null;currentWeather="leaves";muted;constructor(){try{this.muted=localStorage.getItem(Xc)==="1"}catch{this.muted=!1}}get isMuted(){return this.muted}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(Xc,this.muted?"1":"0")}catch{}return this.unlock(),this.syncAmbientGain(),this.muted||this.playClick(),this.muted}unlock(){if(!this.muted)try{if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.createNoiseBuffer(),this.startAmbientLoop()}this.ctx.state==="suspended"&&this.ctx.resume()}catch{}}createNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate*2.5,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);let i=0,r=0,a=0;for(let o=0;o<e;o++){const c=Math.random()*2-1;i=.997*i+c*.029,r=.985*r+c*.032,a=.95*a+c*.048,n[o]=Math.max(-1,Math.min(1,(i+r+a+c*.05)*1.8))}this.noiseBuffer=t}startAmbientLoop(){if(!this.ctx||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=600,t.Q.value=.6;const n=this.ctx.createGain();n.gain.value=0,e.connect(t),t.connect(n),n.connect(this.ctx.destination),e.start(),this.ambientSource=e,this.ambientFilter=t,this.ambientGain=n,this.applyWeatherAmbience(this.currentWeather)}setWeatherAmbience(e){this.currentWeather=e,!(!this.ctx||!this.ambientFilter||!this.ambientGain)&&this.applyWeatherAmbience(e)}applyWeatherAmbience(e){if(!this.ctx||!this.ambientFilter||!this.ambientGain)return;const t=this.ctx.currentTime;let n=480,i=.035;e==="rain"?(n=1700,i=.075):e==="fireflies"?(n=380,i=.026):e==="mist_dust"&&(n=640,i=.032),this.ambientFilter.frequency.setTargetAtTime(n,t,.45),this.ambientGain.gain.setTargetAtTime(this.muted?0:i,t,.45)}syncAmbientGain(){!this.ctx||!this.ambientGain||this.applyWeatherAmbience(this.currentWeather)}playTone(e,t,n,i,r="sine",a=0){if(!(this.muted||!this.ctx))try{const o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=r,c.frequency.setValueAtTime(e,o),t!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(40,t),o+n),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(i,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l),l.connect(this.ctx.destination),c.start(o),c.stop(o+n+.02)}catch{}}playNoiseBurst(e,t,n,i){if(!(this.muted||!this.ctx||!this.noiseBuffer))try{const r=this.ctx.currentTime,a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=e,o.Q.value=t;const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(i,r+.01),c.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(o),o.connect(c),c.connect(this.ctx.destination),a.start(r,Math.random()*1.2,n+.02)}catch{}}playClick(){this.unlock(),this.playTone(540,420,.06,.05,"triangle")}playPlaceToken(e,t){this.unlock();const n=Math.pow(1.12,Math.max(0,t-1));switch(e){case"water":this.playTone(390*n,680*n,.14,.1,"sine"),this.playTone(520*n,820*n,.12,.04,"sine",.04);break;case"soil":this.playTone(170*n,95,.11,.13,"triangle"),this.playNoiseBurst(340,1.4,.08,.06);break;case"tree":this.playNoiseBurst(1200,.9,.14,.08),this.playTone(330*n,440*n,.14,.07,"sine");break;case"field":this.playNoiseBurst(2100,1.1,.16,.07),this.playTone(523*n,587*n,.14,.05,"triangle");break;case"mountain":this.playTone(135*n,72,.16,.16,"triangle"),this.playNoiseBurst(260,1.6,.12,.08);break;case"building":this.playTone(260*n,180,.09,.12,"triangle"),this.playTone(523*n,523*n,.12,.06,"sine",.03);break}}playPlaceAnimal(){this.unlock(),this.playTone(523.25,523.25,.22,.11,"sine",0),this.playTone(659.25,659.25,.26,.1,"sine",.07),this.playTone(783.99,783.99,.3,.06,"triangle",.13)}playArchiveCard(){this.unlock(),[523.25,659.25,783.99,987.77,1174.66].forEach((t,n)=>{this.playTone(t,t,.55,.075,"sine",n*.065)})}playTakeCard(){this.unlock(),this.playNoiseBurst(1600,1,.1,.05),this.playTone(440,554.37,.14,.07,"sine")}playEndTurn(){this.unlock(),this.playTone(392,440,.16,.08,"sine",0),this.playTone(523.25,523.25,.22,.07,"sine",.08)}playUndo(){this.unlock(),this.playTone(420,310,.1,.07,"triangle")}playEndgame(){this.unlock(),[392,493.88,587.33,783.99].forEach((t,n)=>{this.playTone(t,t,.72,.08,"sine",n*.11)})}dispose(){try{this.ambientSource?.stop(),this.ctx?.close()}catch{}this.ctx=null}}const id="1.1.0",sd="solo",rd=!1,ad=4,od=5,cd=3,ld=3,hd=2,ud={water:23,mountain:23,soil:21,tree:19,field:19,building:15},dd={water:"水（蓝）",field:"田野（黄）",soil:"泥土/树基（棕）",tree:"树冠（绿）",mountain:"山脉（灰）",building:"建筑（红）"},fd={"":["water","field","soil","tree","mountain","building"],water:[],field:[],soil:["soil","tree","building"],"soil,soil":["tree"],tree:[],"soil,tree":[],"soil,soil,tree":[],mountain:["mountain","building"],"mountain,mountain":["mountain"],"mountain,mountain,mountain":[],building:["building"],"soil,building":[],"mountain,building":[],"building,building":[]},pd={treeByHeight:{1:1,2:3,3:7},mountainAdjacentByHeight:{1:1,2:3,3:7},fieldClusterMinSize:2,fieldClusterPoints:5,buildingMinDistinctNeighborColors:3,buildingPoints:5,riverLengthPoints:{1:0,2:2,3:5,4:8,5:11,6:15},riverExtraPerHexAbove6:4},md={version:id,mode:sd,allowMirror:rd,maxPersonalCards:ad,publicCardDisplayCount:od,soloPublicTokenGroups:cd,tokensPerGroup:ld,endgameEmptyHexThreshold:hd,tokenBag:ud,tokenLabels:dd,stackWhitelist:fd,scoringSideA:pd},gd={editableGridRadius:4,minActiveHexes:12,maxActiveHexes:61,maxStartingTokens:6},_d=[{id:"standard_23",name:"经典林地（标准 23 格）",description:"100% 还原原版 A 面 5-4-5-4-5 布局，最平衡的标准单人体验。",hexes:[{q:-2,r:-1},{q:-2,r:0},{q:-2,r:1},{q:-2,r:2},{q:-2,r:3},{q:-1,r:-1},{q:-1,r:0},{q:-1,r:1},{q:-1,r:2},{q:0,r:-2},{q:0,r:-1},{q:0,r:0},{q:0,r:1},{q:0,r:2},{q:1,r:-2},{q:1,r:-1},{q:1,r:0},{q:1,r:1},{q:2,r:-3},{q:2,r:-2},{q:2,r:-1},{q:2,r:0},{q:2,r:1}]},{id:"compact_19",name:"紧凑盆景（19 格）",description:"对称六边形小盆地，空间紧凑、节奏更快，适合 5-8 分钟短局。",hexes:[{q:-2,r:0},{q:-2,r:1},{q:-2,r:2},{q:-1,r:-1},{q:-1,r:0},{q:-1,r:1},{q:-1,r:2},{q:0,r:-2},{q:0,r:-1},{q:0,r:0},{q:0,r:1},{q:0,r:2},{q:1,r:-2},{q:1,r:-1},{q:1,r:0},{q:1,r:1},{q:2,r:-2},{q:2,r:-1},{q:2,r:0}]},{id:"spacious_31",name:"广袤森林（31 格）",description:"更大建造空间，适合构筑超长溪流与大型复合生态。",hexes:[{q:-3,r:0},{q:-3,r:1},{q:-3,r:2},{q:-3,r:3},{q:-2,r:-1},{q:-2,r:0},{q:-2,r:1},{q:-2,r:2},{q:-2,r:3},{q:-1,r:-1},{q:-1,r:0},{q:-1,r:1},{q:-1,r:2},{q:0,r:-2},{q:0,r:-1},{q:0,r:0},{q:0,r:1},{q:0,r:2},{q:1,r:-2},{q:1,r:-1},{q:1,r:0},{q:1,r:1},{q:2,r:-3},{q:2,r:-2},{q:2,r:-1},{q:2,r:0},{q:2,r:1},{q:3,r:-3},{q:3,r:-2},{q:3,r:-1},{q:3,r:0}]},{id:"valley_21",name:"狭长河谷（21 格）",description:"带状地形轮廓，天然引导河流与山脊沿纵向延展。",hexes:[{q:-3,r:0},{q:-3,r:1},{q:-3,r:2},{q:-2,r:-1},{q:-2,r:0},{q:-2,r:1},{q:-2,r:2},{q:-1,r:-1},{q:-1,r:0},{q:-1,r:1},{q:0,r:-2},{q:0,r:-1},{q:0,r:0},{q:0,r:1},{q:1,r:-2},{q:1,r:-1},{q:1,r:0},{q:2,r:-3},{q:2,r:-2},{q:2,r:-1},{q:2,r:0}]},{id:"grand_37",name:"辽阔群原（37 格）",description:"半径 3 完整大六边形，适合长线规划超大河流与多动物共生。",hexes:[{q:-3,r:0},{q:-3,r:1},{q:-3,r:2},{q:-3,r:3},{q:-2,r:-1},{q:-2,r:0},{q:-2,r:1},{q:-2,r:2},{q:-2,r:3},{q:-1,r:-2},{q:-1,r:-1},{q:-1,r:0},{q:-1,r:1},{q:-1,r:2},{q:-1,r:3},{q:0,r:-3},{q:0,r:-2},{q:0,r:-1},{q:0,r:0},{q:0,r:1},{q:0,r:2},{q:0,r:3},{q:1,r:-3},{q:1,r:-2},{q:1,r:-1},{q:1,r:0},{q:1,r:1},{q:1,r:2},{q:2,r:-3},{q:2,r:-2},{q:2,r:-1},{q:2,r:0},{q:2,r:1},{q:3,r:-3},{q:3,r:-2},{q:3,r:-1},{q:3,r:0}]}],vd={customEditor:gd,presets:_d},xd=[{id:"fox",name:"红狐",artUrl:"./cards/fox.webp",scoreSteps:[4,9,14],pattern:[{dq:0,dr:0,require:["soil","tree"],isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1}]},{id:"frog",name:"青蛙",artUrl:"./cards/frog.webp",scoreSteps:[3,7,11],pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:0,dr:1,require:["tree"],isTarget:!1}]},{id:"rabbit",name:"野兔",artUrl:"./cards/rabbit.webp",scoreSteps:[3,6,10],pattern:[{dq:0,dr:0,require:["field"],isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1}]},{id:"owl",name:"林鸮",artUrl:"./cards/owl.webp",scoreSteps:[5,11],pattern:[{dq:0,dr:0,require:["soil","soil","tree"],isTarget:!0},{dq:1,dr:0,require:["soil","tree"],isTarget:!1}]},{id:"bear",name:"棕熊",artUrl:"./cards/bear.webp",scoreSteps:[6,13],pattern:[{dq:0,dr:0,require:["mountain","mountain"],isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:0,dr:1,require:["soil","tree"],isTarget:!1}]},{id:"deer",name:"梅花鹿",artUrl:"./cards/deer.webp",scoreSteps:[4,8,13],pattern:[{dq:0,dr:0,require:["tree"],isTarget:!0},{dq:1,dr:0,require:["soil","tree"],isTarget:!1},{dq:1,dr:-1,require:["field"],isTarget:!1}]},{id:"eagle",name:"金雕",artUrl:"./cards/eagle.webp",scoreSteps:[7,15],pattern:[{dq:0,dr:0,require:["mountain","mountain","mountain"],isTarget:!0},{dq:1,dr:0,require:["mountain"],isTarget:!1}]},{id:"duck",name:"绿头鸭",artUrl:"./cards/duck.webp",scoreSteps:[3,7,12],pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1}]},{id:"cat",name:"村落橘猫",artUrl:"./cards/cat.webp",scoreSteps:[4,9,14],pattern:[{dq:0,dr:0,requireTop:"building",requireHeight:2,isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1}]},{id:"squirrel",name:"松鼠",artUrl:"./cards/squirrel.webp",scoreSteps:[4,8,12],pattern:[{dq:0,dr:0,require:["soil","soil","tree"],isTarget:!0},{dq:1,dr:0,require:["tree"],isTarget:!1}]},{id:"stork",name:"白鹳",artUrl:"./cards/stork.webp",scoreSteps:[5,11],pattern:[{dq:0,dr:0,requireTop:"building",requireHeight:2,isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:0,dr:1,require:["water"],isTarget:!1}]},{id:"goat",name:"岩羊",artUrl:"./cards/goat.webp",scoreSteps:[5,10,15],pattern:[{dq:0,dr:0,require:["mountain","mountain"],isTarget:!0},{dq:1,dr:0,require:["mountain"],isTarget:!1},{dq:0,dr:1,require:["field"],isTarget:!1}]},{id:"otter",name:"水獭",artUrl:"./cards/otter.webp",scoreSteps:[4,9,15],pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:0,dr:1,require:["water"],isTarget:!1}]},{id:"kingfisher",name:"翠鸟",artUrl:"./cards/kingfisher.webp",scoreSteps:[3,7,11,16],pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["soil","tree"],isTarget:!1}]},{id:"beaver",name:"河狸",artUrl:"./cards/beaver.webp",scoreSteps:[4,9,14],pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["soil"],isTarget:!1},{dq:0,dr:1,require:["tree"],isTarget:!1}]},{id:"koi",name:"锦鲤",artUrl:"./cards/koi.webp",scoreSteps:[5,11],pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:-1,dr:0,require:["water"],isTarget:!1}]},{id:"flamingo",name:"火烈鸟",artUrl:"./cards/flamingo.webp",scoreSteps:[4,9,14],pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1},{dq:1,dr:-1,require:["field"],isTarget:!1}]},{id:"wolf",name:"灰狼",artUrl:"./cards/wolf.webp",scoreSteps:[5,11,18],pattern:[{dq:0,dr:0,require:["soil","tree"],isTarget:!0},{dq:1,dr:0,require:["mountain"],isTarget:!1},{dq:0,dr:1,require:["soil","tree"],isTarget:!1}]},{id:"hedgehog",name:"刺猬",artUrl:"./cards/hedgehog.webp",scoreSteps:[2,5,9,13],pattern:[{dq:0,dr:0,require:["tree"],isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1}]},{id:"raccoon",name:"浣熊",artUrl:"./cards/raccoon.webp",scoreSteps:[6,13],pattern:[{dq:0,dr:0,require:["soil","tree"],isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:0,dr:1,requireTop:"building",requireHeight:2,isTarget:!1}]},{id:"boar",name:"野猪",artUrl:"./cards/boar.webp",scoreSteps:[4,9,14],pattern:[{dq:0,dr:0,require:["soil"],isTarget:!0},{dq:1,dr:0,require:["tree"],isTarget:!1},{dq:0,dr:1,require:["field"],isTarget:!1}]},{id:"woodpecker",name:"啄木鸟",artUrl:"./cards/woodpecker.webp",scoreSteps:[6,13],pattern:[{dq:0,dr:0,require:["soil","soil","tree"],isTarget:!0},{dq:1,dr:0,require:["soil","soil","tree"],isTarget:!1}]},{id:"panda",name:"大熊猫",artUrl:"./cards/panda.webp",scoreSteps:[5,11,18],pattern:[{dq:0,dr:0,require:["soil","soil","tree"],isTarget:!0},{dq:1,dr:0,require:["tree"],isTarget:!1},{dq:0,dr:1,require:["tree"],isTarget:!1}]},{id:"bat",name:"洞穴蝙蝠",artUrl:"./cards/bat.webp",scoreSteps:[4,8,13],pattern:[{dq:0,dr:0,require:["mountain","mountain"],isTarget:!0},{dq:1,dr:0,require:["tree"],isTarget:!1}]},{id:"bee",name:"蜜蜂",artUrl:"./cards/bee.webp",scoreSteps:[3,7,12],pattern:[{dq:0,dr:0,require:["field"],isTarget:!0},{dq:1,dr:0,require:["tree"],isTarget:!1},{dq:1,dr:-1,require:["field"],isTarget:!1}]},{id:"pheasant",name:"环颈雉",artUrl:"./cards/pheasant.webp",scoreSteps:[2,5,8,12],pattern:[{dq:0,dr:0,require:["field"],isTarget:!0},{dq:1,dr:0,require:["soil"],isTarget:!1}]},{id:"marmot",name:"土拨鼠",artUrl:"./cards/marmot.webp",scoreSteps:[4,9,14],pattern:[{dq:0,dr:0,require:["field"],isTarget:!0},{dq:1,dr:0,require:["mountain"],isTarget:!1},{dq:0,dr:1,require:["mountain"],isTarget:!1}]},{id:"ladybug",name:"七星瓢虫",artUrl:"./cards/ladybug.webp",scoreSteps:[4,8,13],pattern:[{dq:0,dr:0,require:["tree"],isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1},{dq:0,dr:1,require:["water"],isTarget:!1}]},{id:"snow_leopard",name:"雪豹",artUrl:"./cards/snow_leopard.webp",scoreSteps:[8,17],pattern:[{dq:0,dr:0,require:["mountain","mountain","mountain"],isTarget:!0},{dq:1,dr:0,require:["mountain","mountain"],isTarget:!1},{dq:0,dr:1,require:["soil","soil","tree"],isTarget:!1}]},{id:"raven",name:"渡鸦",artUrl:"./cards/raven.webp",scoreSteps:[5,11],pattern:[{dq:0,dr:0,require:["mountain","mountain"],isTarget:!0},{dq:1,dr:0,requireTop:"building",requireHeight:2,isTarget:!1}]},{id:"sparrow",name:"家雀",artUrl:"./cards/sparrow.webp",scoreSteps:[3,7,11,16],pattern:[{dq:0,dr:0,requireTop:"building",requireHeight:2,isTarget:!0},{dq:1,dr:0,require:["tree"],isTarget:!1}]},{id:"swallow",name:"家燕",artUrl:"./cards/swallow.webp",scoreSteps:[5,11,17],pattern:[{dq:0,dr:0,requireTop:"building",requireHeight:2,isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:0,dr:1,require:["field"],isTarget:!1}]}],yd={cards:xd},bd=[{id:"sunny_breeze",name:"晴朗微风",skyColor:"#DCEEF4",fogColor:"#E6F0EC",fogNear:34,fogFar:96,sunColor:"#FFF6E3",sunIntensity:1.42,hemiSky:"#E5F5FA",hemiGround:"#8AA876",particleType:"leaves",particleDensity:24},{id:"soft_rain",name:"柔光细雨",skyColor:"#C4D6DC",fogColor:"#CFDCE0",fogNear:28,fogFar:78,sunColor:"#E8F2F6",sunIntensity:.96,hemiSky:"#CCE0E8",hemiGround:"#6D8563",particleType:"rain",particleDensity:130},{id:"golden_sunset",name:"暖金日落",skyColor:"#F5D4B2",fogColor:"#F2D8BC",fogNear:32,fogFar:88,sunColor:"#FFBC78",sunIntensity:1.5,hemiSky:"#FCDFC4",hemiGround:"#8D7B5E",particleType:"fireflies",particleDensity:36},{id:"morning_mist",name:"林间晨雾",skyColor:"#DCE9E4",fogColor:"#E1ECE7",fogNear:26,fogFar:82,sunColor:"#F6FBF6",sunIntensity:1.12,hemiSky:"#E8F4F0",hemiGround:"#7E9973",particleType:"mist_dust",particleDensity:30}],Sd={presets:bd},Md=[{id:"spirit_turtle",name:"玄龟之灵",color:"#6FC2BE",bonusText:"棋盘每有 1 格溪水 +2 分",sunModifier:1,ruleType:"water_count",ruleValue:2,pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:0,dr:1,require:["field"],isTarget:!1}]},{id:"spirit_dragonfly",name:"蜻蜓之灵",color:"#5DAEA8",bonusText:"每条长度 ≥2 的独立水系 +7 分",sunModifier:1,ruleType:"river_group_ge2",ruleValue:7,pattern:[{dq:0,dr:0,require:["water"],isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1},{dq:0,dr:1,require:["tree"],isTarget:!1}]},{id:"spirit_cat",name:"灵猫之灵",color:"#CA6049",bonusText:"每片独立建筑群（≥1格）+4 分",sunModifier:1,ruleType:"building_cluster",ruleValue:4,pattern:[{dq:0,dr:0,requireTop:"building",requireHeight:2,isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1}]},{id:"spirit_crane",name:"仙鹤之灵",color:"#C9614B",bonusText:"每片规模 ≥2 的连通建筑群 +6 分",sunModifier:0,ruleType:"building_cluster_ge2",ruleValue:6,pattern:[{dq:0,dr:0,requireTop:"building",requireHeight:2,isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1}]},{id:"spirit_butterfly",name:"彩蝶之灵",color:"#ECC04C",bonusText:"每片独立田野（≥1格即可）+5 分",sunModifier:0,ruleType:"field_cluster_ge1",ruleValue:5,pattern:[{dq:0,dr:0,require:["field"],isTarget:!0},{dq:1,dr:0,require:["tree"],isTarget:!1}]},{id:"spirit_lion",name:"金狮之灵",color:"#D9A73E",bonusText:"每片规模 ≥3 的大田野额外 +8 分",sunModifier:1,ruleType:"field_cluster_ge3",ruleValue:8,pattern:[{dq:0,dr:0,require:["field"],isTarget:!0},{dq:1,dr:0,require:["field"],isTarget:!1},{dq:0,dr:1,require:["field"],isTarget:!1}]},{id:"spirit_beaver",name:"山狸之灵",color:"#919591",bonusText:"1–2层山各 +3 分，3层山各 +1 分",sunModifier:0,ruleType:"mountain_low_high",ruleValue:3,pattern:[{dq:0,dr:0,require:["mountain"],isTarget:!0},{dq:1,dr:0,require:["water"],isTarget:!1}]},{id:"spirit_goat",name:"岩灵之灵",color:"#7F8480",bonusText:"每座高度 ≥2 的山峰额外 +4 分",sunModifier:0,ruleType:"mountain_ge2",ruleValue:4,pattern:[{dq:0,dr:0,require:["mountain","mountain"],isTarget:!0},{dq:1,dr:0,require:["mountain"],isTarget:!1}]},{id:"spirit_owl",name:"森鸮之灵",color:"#73A652",bonusText:"1–2层树各 +3 分，3层巨松各 +1 分",sunModifier:0,ruleType:"tree_low_high",ruleValue:3,pattern:[{dq:0,dr:0,require:["soil","tree"],isTarget:!0},{dq:1,dr:0,require:["tree"],isTarget:!1}]},{id:"spirit_deer",name:"青鹿之灵",color:"#5C8F3F",bonusText:"每株高度 ≥2 的树木额外 +4 分",sunModifier:0,ruleType:"tree_ge2",ruleValue:4,pattern:[{dq:0,dr:0,require:["soil","soil","tree"],isTarget:!0},{dq:1,dr:0,require:["soil","tree"],isTarget:!1}]}],Td={spirits:Md},Ed=[{id:"sanc_moss_stream",name:"苔溪圣地",colors:["water","tree"],pointsPerAdjacent:3,requireStack:["water","tree"]},{id:"sanc_gold_shore",name:"金岸圣地",colors:["water","field"],pointsPerAdjacent:3,requireStack:["water","field"]},{id:"sanc_mist_peak",name:"雾峰圣地",colors:["mountain","water"],pointsPerAdjacent:3,requireStack:["mountain","water"]},{id:"sanc_pine_rock",name:"松岩圣地",colors:["mountain","tree"],pointsPerAdjacent:3,requireStack:["mountain","tree"]},{id:"sanc_sun_meadow",name:"暖原圣地",colors:["field","tree"],pointsPerAdjacent:3,requireStack:["field","tree"]},{id:"sanc_hearth_brook",name:"溪庐圣地",colors:["building","water"],pointsPerAdjacent:3,requireStack:["building","water"]},{id:"sanc_hill_farm",name:"丘麦圣地",colors:["soil","field"],pointsPerAdjacent:3,requireStack:["soil","field"]},{id:"sanc_stone_field",name:"石田圣地",colors:["mountain","field"],pointsPerAdjacent:3,requireStack:["mountain","field"]},{id:"sanc_garden_home",name:"林居圣地",colors:["tree","building"],pointsPerAdjacent:3,requireStack:["tree","building"]},{id:"sanc_wheat_inn",name:"麦舍圣地",colors:["field","building"],pointsPerAdjacent:3,requireStack:["field","building"]}],wd=[{id:"wh_coral",name:"微光珊瑚",desc:"每个与动物相邻的溪水格 +3 分",ruleType:"water_adj_animal",points:3},{id:"wh_mushroom",name:"林荫菌菇",desc:"每个与动物相邻的树木格 +2 分",ruleType:"tree_adj_animal",points:2},{id:"wh_crystal",name:"山魄晶簇",desc:"每座 ≥2 层山脉与水相邻 +4 分",ruleType:"high_mtn_adj_water",points:4},{id:"wh_blossom",name:"风信繁花",desc:"每片与树木相邻的田野格 +2 分",ruleType:"field_adj_tree",points:2},{id:"wh_firefly",name:"夏夜萤火",desc:"每放置 1 只动物额外 +2 分",ruleType:"total_animals",points:2},{id:"wh_lantern",name:"庭院风灯",desc:"每座达标建筑额外 +4 分",ruleType:"scoring_building",points:4},{id:"wh_moss",name:"溪石青苔",desc:"每 2 个山脉格 +3 分",ruleType:"mountain_pairs",points:3},{id:"wh_shell",name:"汐音贝壳",desc:"棋盘边缘每有 1 格水 +2 分",ruleType:"edge_water",points:2},{id:"wh_acorn",name:"金橡果实",desc:"每个 3 层巨松额外 +4 分",ruleType:"tall_tree",points:4},{id:"wh_reed",name:"晚风芦苇",desc:"每对相邻的田野与水 +3 分",ruleType:"field_water_pairs",points:3}],Ad={sanctuaries:Ed,whispers:wd},Et=md,Yt=vd,Sn=yd,es=Sd,qr=Td,ti=Ad,Cd=1,Rd=Math.sqrt(3),Pd=[{q:1,r:0},{q:0,r:1},{q:-1,r:1},{q:-1,r:0},{q:0,r:-1},{q:1,r:-1}];function bt(s,e){return`${s},${e}`}function jc(s){const[e,t]=s.split(",");return{q:Number(e),r:Number(t)}}function Zt(s,e){return Pd.map(t=>({q:s+t.q,r:e+t.r}))}function Mi(s,e,t=Cd){return{x:t*Rd*(e+s/2),z:-t*1.5*s}}function Kc(s,e,t){const n=(t%6+6)%6;let i=s,r=e;for(let a=0;a<n;a++){const o=-r,c=i+r;i=o,r=c}return{q:i,r}}function Yc(s,e){return{q:s,r:-s-e}}function Bh(s){const e=[];for(let t=-s;t<=s;t++){const n=Math.max(-s,-t-s),i=Math.min(s,-t+s);for(let r=n;r<=i;r++)e.push({q:t,r})}return e}function Id(s,e){if(e.require){if(s.stack.length!==e.require.length)return!1;for(let t=0;t<e.require.length;t++)if(s.stack[t]!==e.require[t])return!1}return!(e.requireTop!==void 0&&(s.stack.length===0||s.stack[s.stack.length-1]!==e.requireTop)||e.requireHeight!==void 0&&s.stack.length!==e.requireHeight)}function Os(s,e,t=Et){const n=e.pattern.find(a=>a.isTarget);if(!n)return[];const i=t.allowMirror?[!1,!0]:[!1],r=new Map;for(const a of Object.values(s)){if(a.animalId!==null)continue;const o=bt(a.q,a.r);let c=!1;for(const l of i){if(c)break;for(let h=0;h<6;h++){const u=[];let d=!0;const f=l?Yc(n.dq,n.dr):{q:n.dq,r:n.dr},g=Kc(f.q,f.r,h);for(const _ of e.pattern){const m=l?Yc(_.dq,_.dr):{q:_.dq,r:_.dr},p=Kc(m.q,m.r,h),S=a.q+(p.q-g.q),b=a.r+(p.r-g.r),v=bt(S,b),R=s[v];if(!R||!Id(R,_)){d=!1;break}u.push(v)}if(d){r.set(o,{targetKey:o,rotationSteps:h,footprintKeys:u}),c=!0;break}}}}return Array.from(r.values())}function Ks(s){return s.join(",")}function ea(s,e,t=Et){if(s.animalId!==null)return!1;const n=Ks(s.stack),i=t.stackWhitelist[n];return i?i.includes(e):!1}function zh(s,e,t=Et){const n=[];for(const i of Object.keys(s)){const r=s[i];ea(r,e,t)&&n.push(i)}return n}const Ld={"":"hex_base",water:"water_1",field:"field_1",soil:"soil_1","soil,soil":"soil_2",tree:"tree_1","soil,tree":"tree_2","soil,soil,tree":"tree_3",mountain:"mountain_1","mountain,mountain":"mountain_2","mountain,mountain,mountain":"mountain_3",building:"building_1","building,building":"building_2_red","soil,building":"building_2_soil","mountain,building":"building_2_mountain"};function Zc(s){return Ld[Ks(s)]??"hex_base"}const Dd={"":.2,water:.14,field:.25,soil:.5,"soil,soil":.78,tree:.62,"soil,tree":1.24,"soil,soil,tree":1.78,mountain:.56,"mountain,mountain":1.04,"mountain,mountain,mountain":1.54,building:.86,"building,building":1.22,"soil,building":1.15,"mountain,building":1.22};function Nd(s){return Dd[Ks(s)]??.2}const Ud={"":.215,water:.215,field:.26,soil:.51,"soil,soil":.79,tree:.215,"soil,tree":.51,"soil,soil,tree":.79,mountain:.215,"mountain,mountain":.215,"mountain,mountain,mountain":.215,building:.215,"building,building":.215,"soil,building":.51,"mountain,building":.54};function on(s){return Ud[Ks(s)]??.215}const Od={owl:"bird",eagle:"bird",duck:"bird",stork:"bird",kingfisher:"bird",flamingo:"bird",woodpecker:"bird",pheasant:"bird",raven:"bird",sparrow:"bird",swallow:"bird",frog:"amphibian",koi:"fish",bee:"insect",ladybug:"insect",bat:"bat",fox:"mammal",wolf:"mammal",bear:"mammal",deer:"mammal",rabbit:"mammal",cat:"mammal",squirrel:"mammal",raccoon:"mammal",boar:"mammal",panda:"mammal",hedgehog:"mammal",marmot:"mammal",goat:"mammal",snow_leopard:"mammal",otter:"mammal",beaver:"mammal"},kd={mammal:"animal_mammal",bird:"animal_bird",amphibian:"animal_amphibian",fish:"animal_fish",insect:"animal_insect",bat:"animal_bat"};function ta(s){return Od[s]??"mammal"}function ha(s){return kd[ta(s)]}function er(s,e){const t=Ks(s),n=ta(e),i=n==="bird"||n==="insect"||n==="bat";switch(t){case"":return{x:0,y:.2,z:.04,scale:.96,yawOffset:0};case"water":return n==="fish"?{x:0,y:.11,z:.06,scale:.88,yawOffset:.45}:n==="amphibian"?{x:.04,y:.135,z:.08,scale:.86,yawOffset:.1}:{x:.02,y:.14,z:.08,scale:.86,yawOffset:-.15};case"field":return n==="insect"?{x:.06,y:.36,z:.2,scale:.82,yawOffset:.2}:{x:.06,y:.22,z:.26,scale:.82,yawOffset:-.18};case"soil":return{x:0,y:.5,z:.04,scale:.88,yawOffset:0};case"soil,soil":return{x:0,y:.78,z:.04,scale:.8,yawOffset:0};case"tree":return n==="insect"?{x:.24,y:.38,z:.34,scale:.78,yawOffset:.25}:n==="bird"?{x:.3,y:.2,z:.46,scale:.74,yawOffset:-.22}:{x:.28,y:.2,z:.48,scale:.74,yawOffset:-.18};case"soil,tree":return n==="bird"?{x:.22,y:.5,z:.34,scale:.68,yawOffset:-.2}:n==="insect"?{x:.28,y:.82,z:.32,scale:.72,yawOffset:.2}:{x:.24,y:.5,z:.32,scale:.72,yawOffset:-.15};case"soil,soil,tree":return n==="bird"?{x:.22,y:1.21,z:.24,scale:.62,yawOffset:-.25}:{x:0,y:.45,z:.65,scale:.6,yawOffset:.08};case"mountain":return i?{x:.12,y:.48,z:.24,scale:.72,yawOffset:-.15}:{x:.12,y:.2,z:.52,scale:.74,yawOffset:-.12};case"mountain,mountain":return n==="bird"||n==="bat"?{x:.26,y:.72,z:.2,scale:.7,yawOffset:-.22}:{x:.12,y:.42,z:.46,scale:.7,yawOffset:-.15};case"mountain,mountain,mountain":return n==="bird"?{x:.02,y:1.4,z:.08,scale:.66,yawOffset:-.08}:{x:.26,y:.64,z:.36,scale:.66,yawOffset:-.2};case"building":return{x:.48,y:.2,z:.28,scale:.66,yawOffset:-.35};case"building,building":return{x:.46,y:.2,z:.34,scale:.64,yawOffset:-.3};case"soil,building":return{x:.64,y:.2,z:.48,scale:.62,yawOffset:-.36};case"mountain,building":return{x:.64,y:.2,z:.48,scale:.62,yawOffset:-.36};default:return{x:0,y:Nd(s),z:.04,scale:.8,yawOffset:0}}}const Tn={boardSide:"A",enableSpirits:!1,enableCrescendo:!1,crescendoSanctuaries:!1,crescendoWhispers:!1},lc=["water","field","soil","tree","mountain","building"];let Fd=1;function Jt(s,e="info"){return{id:Fd++,message:s,kind:e}}function Ti(s,e=Math.random){const t=[...s];for(let n=t.length-1;n>0;n--){const i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function Hh(s=Et,e=Math.random){const t=[];for(const n of lc){const i=s.tokenBag[n]??0;for(let r=0;r<i;r++)t.push(n)}return Ti(t,e)}function na(s){const e={};for(const t of s){const n=bt(t.q,t.r);e[n]={q:t.q,r:t.r,stack:[],animalId:null,spiritId:null,isArid:!1,sanctuaryId:null}}return e}function Li(s){const e={};for(const[t,n]of Object.entries(s))e[t]={q:n.q,r:n.r,stack:[...n.stack],animalId:n.animalId,spiritId:n.spiritId??null,isArid:n.isArid??!1,sanctuaryId:n.sanctuaryId??null};return e}function Ci(s){return s.map(e=>({card:e.card,placedCount:e.placedCount}))}function hc(s){return{board:Li(s.board),handTokens:[...s.handTokens],publicTokenGroups:s.publicTokenGroups.map(e=>e?[...e]:null),selectedGroupIndex:s.selectedGroupIndex,selectedGroupThisTurn:s.selectedGroupThisTurn,personalCards:Ci(s.personalCards),archivedCards:Ci(s.archivedCards),discardedTokensCount:s.discardedTokensCount}}function Gh(s){let e=0;for(const t of Object.values(s))t.stack.length===0&&(e+=1);return e}function Ur(s,e=Et){return s.chosenSpirit?Math.max(1,e.maxPersonalCards-1):e.maxPersonalCards}function Vh(s,e=Et){const t=e.soloPublicTokenGroups*e.tokensPerGroup;if(s.length<t)return{groups:[],remainingBag:[...s]};const n=[...s],i=[];for(let r=0;r<e.soloPublicTokenGroups;r++)i.push(n.splice(0,e.tokensPerGroup));return{groups:i,remainingBag:n}}function Wh(s,e,t){const n=[...s],i=[...e];for(;n.length<t.publicCardDisplayCount&&i.length>0;)n.push(i.shift());return{publicCards:n,deck:i}}function uc(s,e=Et){const t=[],n=[];for(const i of s.handTokens)zh(s.board,i,e).length===0?(t.push(e.tokenLabels[i]??i),s.discardedTokensCount+=1):n.push(i);return s.handTokens=n,s.handTokens.length===0?s.selectedHandIndex=null:(s.selectedHandIndex===null||s.selectedHandIndex>=s.handTokens.length)&&(s.selectedHandIndex=0),t}function Bd(s){const e=Yt.presets.find(t=>t.id===s)??Yt.presets[0];return{phase:"setup",endgameReason:null,turnNumber:1,presetId:e.id,options:{...Tn},board:na(e.hexes),bag:[],discardedTokensCount:0,publicTokenGroups:[],selectedGroupIndex:null,selectedGroupThisTurn:!1,handTokens:[],selectedHandIndex:null,animalDeck:[],publicCards:[],personalCards:[],archivedCards:[],tookCardThisTurn:!1,activeAnimalCardId:null,spiritChoices:[],chosenSpirit:null,spiritPlacedKey:null,activeSpiritMode:!1,sanctuaryDeck:[],publicSanctuaries:[],personalSanctuaries:[],tookSanctuaryThisTurn:!1,activeSanctuaryId:null,whisperDeck:[],publicWhispers:[],personalWhispers:[],tookWhisperThisTurn:!1,undoStack:[],undoBlockedByCardDraw:!1,lastNotification:null}}function zd(s=Et){const e=Yt.presets[0].hexes,t=na(e);t["0,0"].stack=["soil"],t["0,1"].stack=["field"],t["1,-1"].stack=["water"];const n=Hh(s);for(const f of["soil","field","water"]){const g=n.indexOf(f);g!==-1&&n.splice(g,1)}const i=[["tree","water","soil"],["field","mountain","building"],["tree","mountain","water"]];for(const f of i)if(f)for(const g of f){const _=n.indexOf(g);_!==-1&&n.splice(_,1)}const r=Sn.cards.find(f=>f.id==="fox"),a=Sn.cards.find(f=>f.id==="duck"),o=Sn.cards.find(f=>f.id==="kingfisher"),c=Sn.cards.find(f=>f.id==="rabbit"),l=Sn.cards.find(f=>f.id==="frog"),h=[r,a,o,c,l],u=new Set(h.map(f=>f.id)),d=Ti(Sn.cards.filter(f=>!u.has(f.id)));return{phase:"playing",endgameReason:null,turnNumber:1,presetId:"standard_23",options:{...Tn},board:t,bag:n,discardedTokensCount:0,publicTokenGroups:i,selectedGroupIndex:null,selectedGroupThisTurn:!1,handTokens:[],selectedHandIndex:null,animalDeck:d,publicCards:h,personalCards:[],archivedCards:[],tookCardThisTurn:!1,activeAnimalCardId:null,spiritChoices:[],chosenSpirit:null,spiritPlacedKey:null,activeSpiritMode:!1,sanctuaryDeck:[],publicSanctuaries:[],personalSanctuaries:[],tookSanctuaryThisTurn:!1,activeSanctuaryId:null,whisperDeck:[],publicWhispers:[],personalWhispers:[],tookWhisperThisTurn:!1,undoStack:[],undoBlockedByCardDraw:!1,lastNotification:null}}function Hd(s="base",e=Et){if(s==="base")return zd(e);const t=Yt.presets[0].hexes,n=na(t);if(s==="side_b"){n["0,-2"].stack=["water"],n["0,-1"].stack=["water"],n["0,1"].stack=["water"],n["0,2"].stack=["water"],n["-1,0"].stack=["tree"],n["1,0"].stack=["field"];const u=Or(t,"standard_23",Math.random,e,Sn.cards,{},{...Tn,boardSide:"B"});return u.board=n,u.publicTokenGroups=[["water","field","tree"],["soil","mountain","building"],["water","soil","tree"]],u}if(s==="spirits"){n["0,0"].stack=["water"],n["1,0"].stack=["water"],n["0,1"].stack=["field"],n["-1,0"].stack=["soil","tree"];const u=qr.spirits.find(g=>g.id==="spirit_turtle"),d=qr.spirits.find(g=>g.id==="spirit_deer"),f=Or(t,"standard_23",Math.random,e,Sn.cards,{},{...Tn,boardSide:"A",enableSpirits:!0});return f.board=n,f.spiritChoices=[u,d],f.publicTokenGroups=[["water","water","tree"],["soil","field","mountain"],["building","soil","water"]],f}n["0,0"].stack=["water"],n["1,0"].stack=["field"],n["0,1"].stack=["water"],n["0,1"].animalId="duck",n["-1,0"].stack=["soil","tree"];const i=ti.sanctuaries.find(u=>u.id==="sanc_gold_shore"),r=ti.sanctuaries.find(u=>u.id==="sanc_moss_stream"),a=ti.sanctuaries.find(u=>u.id==="sanc_mist_peak"),o=ti.whispers.find(u=>u.id==="wh_firefly"),c=ti.whispers.find(u=>u.id==="wh_coral"),l=ti.whispers.find(u=>u.id==="wh_reed"),h=Or(t,"standard_23",Math.random,e,Sn.cards,{},{...Tn,boardSide:"A",enableSpirits:!1,enableCrescendo:!0,crescendoSanctuaries:!0,crescendoWhispers:!0});return h.board=n,h.publicSanctuaries=[i,r,a],h.publicWhispers=[o,c,l],h.publicTokenGroups=[["field","water","tree"],["soil","mountain","building"],["water","field","soil"]],h}function Or(s,e=null,t=Math.random,n=Et,i=Sn.cards,r={},a=Tn){const o={...Tn,...a,crescendoSanctuaries:a.enableCrescendo&&a.crescendoSanctuaries,crescendoWhispers:a.enableCrescendo&&a.crescendoWhispers},c=o.boardSide==="C"?s.filter(A=>!(A.q===0&&A.r===0)):s,l=na(c);if(o.boardSide==="D"){const A=Ti(Object.keys(l),t),P=Math.min(4,Math.max(3,Math.floor(A.length*.16)));for(let M=0;M<P;M++)l[A[M]].isArid=!0}const h=Hh(n,t);for(const[A,P]of Object.entries(r)){const M=l[A];if(!(!M||!P||P.length===0)){for(const x of P)if(ea(M,x,n)){M.stack.push(x);const L=h.indexOf(x);L!==-1&&h.splice(L,1)}}}const{groups:u,remainingBag:d}=Vh(h,n),f=Ti(i,t),{publicCards:g,deck:_}=Wh([],f,n),m=o.enableSpirits?Ti(qr.spirits,t).slice(0,2):[],p=o.crescendoSanctuaries?Ti(ti.sanctuaries,t):[],S=p.slice(0,3),b=p.slice(3),v=o.crescendoWhispers?Ti(ti.whispers,t):[],R=v.slice(0,3),C=v.slice(3);return{phase:"playing",endgameReason:null,turnNumber:1,presetId:e,options:o,board:l,bag:d,discardedTokensCount:0,publicTokenGroups:u,selectedGroupIndex:null,selectedGroupThisTurn:!1,handTokens:[],selectedHandIndex:null,animalDeck:_,publicCards:g,personalCards:[],archivedCards:[],tookCardThisTurn:!1,activeAnimalCardId:null,spiritChoices:m,chosenSpirit:null,spiritPlacedKey:null,activeSpiritMode:!1,sanctuaryDeck:b,publicSanctuaries:S,personalSanctuaries:[],tookSanctuaryThisTurn:!1,activeSanctuaryId:null,whisperDeck:C,publicWhispers:R,personalWhispers:[],tookWhisperThisTurn:!1,undoStack:[],undoBlockedByCardDraw:!1,lastNotification:null}}function Gd(s,e){if(!s.options.enableSpirits||s.chosenSpirit)return s;const t=s.spiritChoices[e];return t?{...s,chosenSpirit:t,spiritChoices:[],lastNotification:Jt(`已选择自然之灵「${t.name}」`,"success")}:s}function lo(s,e){if(!e)return[];const t={id:e.id,name:e.name,pattern:e.pattern};return Os(s,t).map(n=>n.targetKey)}function Vd(s){return!s.chosenSpirit||s.spiritPlacedKey?s:{...s,activeSpiritMode:!s.activeSpiritMode,activeAnimalCardId:null,activeSanctuaryId:null}}function Wd(s,e){if(!s.chosenSpirit||s.spiritPlacedKey)return s;const t=s.board[e];if(!t||t.spiritId||!lo(s.board,s.chosenSpirit).includes(e))return s;const i=Li(s.board);return i[e].spiritId=s.chosenSpirit.id,{...s,board:i,spiritPlacedKey:e,activeSpiritMode:!1,lastNotification:Jt(`已唤醒「${s.chosenSpirit.name}」灵晶！`,"success")}}function qd(s,e){if(!s.options.crescendoSanctuaries||s.tookSanctuaryThisTurn||s.personalSanctuaries.length>=4)return s;const t=s.publicSanctuaries[e];if(!t)return s;const n=[...s.publicSanctuaries];return n.splice(e,1),{...s,publicSanctuaries:n,personalSanctuaries:[...s.personalSanctuaries,{def:t,completed:!1,completedHexKey:null}],tookSanctuaryThisTurn:!0,lastNotification:Jt(`已领取圣地「${t.name}」`,"success")}}function ho(s,e){const[t,n]=e.requireStack,i=[];for(const[r,a]of Object.entries(s)){if(a.sanctuaryId||a.stack.length===0)continue;const o=a.stack[a.stack.length-1];if(o!==t&&o!==n)continue;const c=o===t?n:t;Zt(a.q,a.r).some(h=>{const u=s[bt(h.q,h.r)];return u&&u.stack.length>0&&u.stack[u.stack.length-1]===c})&&i.push(r)}return i}function $d(s,e){return e?s.personalSanctuaries.find(n=>n.def.id===e&&!n.completed)?{...s,activeSanctuaryId:s.activeSanctuaryId===e?null:e,activeAnimalCardId:null,activeSpiritMode:!1}:s:{...s,activeSanctuaryId:null}}function Xd(s,e,t){const n=s.personalSanctuaries.findIndex(c=>c.def.id===e&&!c.completed);if(n===-1)return s;const i=s.personalSanctuaries[n];if(!ho(s.board,i.def).includes(t))return s;const a=Li(s.board);a[t].sanctuaryId=i.def.id;const o=s.personalSanctuaries.map((c,l)=>l===n?{...c,completed:!0,completedHexKey:t}:c);return{...s,board:a,personalSanctuaries:o,activeSanctuaryId:null,lastNotification:Jt(`圣地「${i.def.name}」共鸣完成！`,"success")}}function jd(s,e){if(!s.options.crescendoWhispers||s.tookWhisperThisTurn||s.personalWhispers.length>=2)return s;const t=s.publicWhispers[e];if(!t)return s;const n=[...s.publicWhispers];return n.splice(e,1),{...s,publicWhispers:n,personalWhispers:[...s.personalWhispers,t],tookWhisperThisTurn:!0,lastNotification:Jt(`已聆听低语「${t.name}」`,"success")}}function Kd(s,e,t=Et){if(s.phase!=="playing"||s.selectedGroupThisTurn)return s;const n=s.publicTokenGroups[e];if(!n||n.length===0)return s;const i={...s,board:Li(s.board),publicTokenGroups:s.publicTokenGroups.map((a,o)=>o===e?null:a?[...a]:null),selectedGroupIndex:e,selectedGroupThisTurn:!0,handTokens:[...n],selectedHandIndex:0,activeAnimalCardId:null,activeSpiritMode:!1,activeSanctuaryId:null,undoStack:[...s.undoStack,hc(s)],lastNotification:null},r=uc(i,t);return r.length>0&&(i.lastNotification=Jt(`无合法落点已自动弃置：${r.join("、")}`,"warning")),i}function Yd(s,e){return s.phase!=="playing"||e<0||e>=s.handTokens.length?s:{...s,selectedHandIndex:e,activeAnimalCardId:null,activeSpiritMode:!1,activeSanctuaryId:null}}function Zd(s,e,t,n=Et){if(s.phase!=="playing")return s;const i=s.selectedHandIndex;if(i===null||i<0||i>=s.handTokens.length)return s;const r=s.handTokens[i],a=s.board[e];if(!a||!ea(a,r,n))return s;const o=Li(s.board);o[e].stack.push(r);const c=[...s.handTokens];c.splice(i,1);const l={...s,board:o,handTokens:c,selectedHandIndex:c.length>0?Math.min(i,c.length-1):null,activeAnimalCardId:null,undoStack:[...s.undoStack,hc(s)],lastNotification:null},h=uc(l,n);return h.length>0&&(l.lastNotification=Jt(`无合法落点已自动弃置：${h.join("、")}`,"warning")),l}function Jc(s,e,t=Et){if(s.phase!=="playing"||s.tookCardThisTurn||s.personalCards.length>=Ur(s,t)||e<0||e>=s.publicCards.length)return s;const n=s.publicCards[e],i=[...s.publicCards];return i.splice(e,1),{...s,publicCards:i,personalCards:[...Ci(s.personalCards),{card:n,placedCount:0}],tookCardThisTurn:!0,undoStack:[],undoBlockedByCardDraw:!0,lastNotification:Jt(`已收入动物卡「${n.name}」`,"success")}}function Qc(s,e){return s.phase!=="playing"?s:e===null?{...s,activeAnimalCardId:null,selectedHandIndex:s.handTokens.length>0?s.selectedHandIndex??0:null}:s.personalCards.some(t=>t.card.id===e)?{...s,activeAnimalCardId:s.activeAnimalCardId===e?null:e,activeSpiritMode:!1,activeSanctuaryId:null}:s}function Jd(s,e,t,n=Et){if(s.phase!=="playing")return s;const i=s.personalCards.findIndex(d=>d.card.id===e);if(i===-1)return s;const r=s.personalCards[i];if(r.placedCount>=r.card.scoreSteps.length||!Os(s.board,r.card,n).some(d=>d.targetKey===t))return s;const a=Li(s.board);a[t].animalId=r.card.id;const o=Ci(s.personalCards),c=Ci(s.archivedCards);o[i].placedCount+=1;let l=!1;if(o[i].placedCount>=o[i].card.scoreSteps.length){const[d]=o.splice(i,1);c.push(d),l=!0}const h={...s,board:a,personalCards:o,archivedCards:c,activeAnimalCardId:l?null:s.activeAnimalCardId,undoStack:[...s.undoStack,hc(s)],lastNotification:Jt(l?`「${r.card.name}」栖息地全部完成，已归档腾出卡位！`:`已安置「${r.card.name}」`,"success")},u=uc(h,n);return u.length>0&&(h.lastNotification=Jt(`无合法落点已自动弃置：${u.join("、")}`,"warning")),h}function qh(s){return s.phase==="playing"&&s.undoStack.length>0}function Qd(s){if(!qh(s))return s;const e=[...s.undoStack],t=e.pop();return{...s,board:Li(t.board),handTokens:[...t.handTokens],selectedHandIndex:t.handTokens.length>0?0:null,publicTokenGroups:t.publicTokenGroups.map(n=>n?[...n]:null),selectedGroupIndex:t.selectedGroupIndex,selectedGroupThisTurn:t.selectedGroupThisTurn,personalCards:Ci(t.personalCards),archivedCards:Ci(t.archivedCards),discardedTokensCount:t.discardedTokensCount,activeAnimalCardId:null,activeSpiritMode:!1,activeSanctuaryId:null,undoStack:e,lastNotification:Jt("已撤销上一步操作","info")}}function $h(s){return s.phase==="playing"&&s.selectedGroupThisTurn&&s.handTokens.length===0}function ef(s,e=Et){if(!$h(s))return s;let t=s.discardedTokensCount;for(const f of s.publicTokenGroups)f&&(t+=f.length);if(Gh(s.board)<=e.endgameEmptyHexThreshold)return{...s,phase:"ended",endgameReason:"board_full",discardedTokensCount:t,publicTokenGroups:[],undoStack:[],activeAnimalCardId:null,lastNotification:Jt("林地已近满盈，进入终局结算","info")};const i=e.soloPublicTokenGroups*e.tokensPerGroup;if(s.bag.length<i)return{...s,phase:"ended",endgameReason:"bag_depleted",discardedTokensCount:t,publicTokenGroups:[],undoStack:[],activeAnimalCardId:null,lastNotification:Jt("地形资源袋余量不足 9 枚，进入终局结算","info")};const{groups:r,remainingBag:a}=Vh(s.bag,e),{publicCards:o,deck:c}=Wh(s.publicCards,s.animalDeck,e),l=[...s.publicSanctuaries],h=[...s.sanctuaryDeck];for(;l.length<3&&h.length>0;)l.push(h.shift());const u=[...s.publicWhispers],d=[...s.whisperDeck];for(;u.length<3&&d.length>0;)u.push(d.shift());return{...s,turnNumber:s.turnNumber+1,bag:a,discardedTokensCount:t,publicTokenGroups:r,selectedGroupIndex:null,selectedGroupThisTurn:!1,handTokens:[],selectedHandIndex:null,publicCards:o,animalDeck:c,publicSanctuaries:l,sanctuaryDeck:h,publicWhispers:u,whisperDeck:d,tookCardThisTurn:!1,tookSanctuaryThisTurn:!1,tookWhisperThisTurn:!1,activeAnimalCardId:null,activeSpiritMode:!1,activeSanctuaryId:null,undoStack:[],undoBlockedByCardDraw:!1,lastNotification:null}}function Tt(s){return!s||s.stack.length===0?null:s.stack[s.stack.length-1]}function Xh(s,e){return s.isArid?Zt(s.q,s.r).some(t=>Tt(e[bt(t.q,t.r)])==="water"):!0}function tf(s,e){if(s.length<=1)return s.length;if(s.length<=18){let n=1;const i=s.length,r=new Set,a=(c,l)=>{if(l>n&&(n=l),n!==i){for(const h of e.get(c)??[])if(!r.has(h)&&(r.add(h),a(h,l+1),r.delete(h),n===i))return}},o=[...s].sort((c,l)=>(e.get(c)?.length??0)-(e.get(l)?.length??0));for(const c of o)if(r.add(c),a(c,1),r.delete(c),n===i)break;return n}let t=1;for(const n of s){const i=new Map;i.set(n,1);const r=[n];let a=0;for(;a<r.length;){const o=r[a++],c=i.get(o);c>t&&(t=c);for(const l of e.get(o)??[])i.has(l)||(i.set(l,c+1),r.push(l))}}return t}function nf(s,e=Et){return s<=1?e.scoringSideA.riverLengthPoints[1]??0:s<=6?e.scoringSideA.riverLengthPoints[String(s)]??0:(e.scoringSideA.riverLengthPoints[6]??15)+(s-6)*e.scoringSideA.riverExtraPerHexAbove6}function Ei(s,e){const t=[],n=new Set;for(const i of s){if(n.has(i))continue;const r=[i];n.add(i);let a=0;for(;r.length>0;){const o=r.shift();a+=1;const c=e[o];for(const l of Zt(c.q,c.r)){const h=bt(l.q,l.r);s.has(h)&&!n.has(h)&&(n.add(h),r.push(h))}}t.push(a)}return t}function sf(s,e,t,n,i,r){if(!s||!e)return 0;switch(s.ruleType){case"water_count":return n.size*s.ruleValue;case"river_group_ge2":return Ei(n,t).filter(a=>a>=2).length*s.ruleValue;case"building_cluster":return Ei(r,t).length*s.ruleValue;case"building_cluster_ge2":return Ei(r,t).filter(a=>a>=2).length*s.ruleValue;case"field_cluster_ge1":return Ei(i,t).length*s.ruleValue;case"field_cluster_ge3":return Ei(i,t).filter(a=>a>=3).length*s.ruleValue;case"mountain_low_high":{let a=0;for(const o of Object.values(t))Tt(o)==="mountain"&&(a+=o.stack.length<=2?3:1);return a}case"mountain_ge2":{let a=0;for(const o of Object.values(t))Tt(o)==="mountain"&&o.stack.length>=2&&(a+=1);return a*s.ruleValue}case"tree_low_high":{let a=0;for(const o of Object.values(t))Tt(o)==="tree"&&(a+=o.stack.length<=2?3:1);return a}case"tree_ge2":{let a=0;for(const o of Object.values(t))Tt(o)==="tree"&&o.stack.length>=2&&(a+=1);return a*s.ruleValue}default:return 0}}function rf(s,e,t){let n=0;const i=Object.values(e);for(const r of s)switch(r.ruleType){case"water_adj_animal":n+=i.filter(a=>Tt(a)==="water"&&Zt(a.q,a.r).some(o=>e[bt(o.q,o.r)]?.animalId!==null)).length*r.points;break;case"tree_adj_animal":n+=i.filter(a=>Tt(a)==="tree"&&Zt(a.q,a.r).some(o=>e[bt(o.q,o.r)]?.animalId!==null)).length*r.points;break;case"high_mtn_adj_water":n+=i.filter(a=>Tt(a)==="mountain"&&a.stack.length>=2&&Zt(a.q,a.r).some(o=>Tt(e[bt(o.q,o.r)])==="water")).length*r.points;break;case"field_adj_tree":n+=i.filter(a=>Tt(a)==="field"&&Zt(a.q,a.r).some(o=>Tt(e[bt(o.q,o.r)])==="tree")).length*r.points;break;case"total_animals":n+=i.filter(a=>a.animalId!==null).length*r.points;break;case"scoring_building":n+=t*r.points;break;case"mountain_pairs":{const a=i.filter(o=>Tt(o)==="mountain").length;n+=Math.floor(a/2)*r.points;break}case"edge_water":n+=i.filter(a=>Tt(a)==="water"&&Zt(a.q,a.r).some(o=>!e[bt(o.q,o.r)])).length*r.points;break;case"tall_tree":n+=i.filter(a=>Tt(a)==="tree"&&a.stack.length===3).length*r.points;break;case"field_water_pairs":{let a=0;for(const o of i)if(Tt(o)==="field")for(const c of Zt(o.q,o.r))Tt(e[bt(c.q,c.r)])==="water"&&(a+=1);n+=a*r.points;break}}return n}function af(s,e){let t=0;for(const n of s){if(!n.completed||!n.completedHexKey)continue;const i=e[n.completedHexKey];if(i)for(const r of Zt(i.q,i.r)){const a=Tt(e[bt(r.q,r.r)]);a&&(a===n.def.colors[0]||a===n.def.colors[1])&&(t+=n.def.pointsPerAdjacent)}}return t}function ua(s,e,t,n=Et,i){const r=n.scoringSideA,a=i?.options??Tn;let o=0,c=0,l=0,h=0,u=0,d=0;const f=[],g=new Set,_=new Set,m=new Set,p=new Set;for(const[O,B]of Object.entries(s)){const W=Tt(B);if(W!=="water"&&_.add(O),!W)continue;const V=Xh(B,s);if(W==="tree"&&V&&(c+=1,o+=r.treeByHeight[String(B.stack.length)]??0),W==="mountain"&&Zt(B.q,B.r).some(D=>Tt(s[bt(D.q,D.r)])==="mountain")&&(h+=1,l+=r.mountainAdjacentByHeight[String(B.stack.length)]??0),W==="building"&&(p.add(O),B.stack.length===2&&V)){const X=new Set;for(const D of Zt(B.q,B.r)){const K=Tt(s[bt(D.q,D.r)]);K&&X.add(K)}a.boardSide==="C"?X.size>=4&&(d+=1,u+=8):X.size>=r.buildingMinDistinctNeighborColors&&(d+=1,u+=r.buildingPoints)}W==="water"&&(f.push(O),g.add(O)),W==="field"&&V&&m.add(O)}let S=0,b=0;for(const O of Ei(m,s))O>=r.fieldClusterMinSize&&(b+=1,S+=r.fieldClusterPoints);let v=0,R=0,C=0;if(a.boardSide==="B")C=Ei(_,s).length,R=C*5;else{const O=new Map;for(const W of f){const V=s[W],X=[];for(const D of Zt(V.q,V.r)){const K=bt(D.q,D.r);g.has(K)&&X.push(K)}O.set(W,X)}const B=new Set;for(const W of f){if(B.has(W))continue;const V=[],X=[W];for(B.add(W);X.length>0;){const K=X.shift();V.push(K);for(const te of O.get(K)??[])B.has(te)||(B.add(te),X.push(te))}const D=tf(V,O);D>v&&(v=D)}R=nf(v,n)}const A=[...e,...t];let P=0;const M=[];for(const O of A){const B=Math.min(O.placedCount,O.card.scoreSteps.length)-1,W=B>=0?O.card.scoreSteps[B]:0;P+=W,(O.placedCount>0||e.includes(O))&&M.push({id:O.card.id,name:O.card.name,placed:O.placedCount,totalSlots:O.card.scoreSteps.length,score:W})}const x=sf(i?.chosenSpirit??null,!!i?.spiritPlacedKey,s,g,m,p),L=i?.personalSanctuaries?af(i.personalSanctuaries,s):0,z=i?.personalWhispers?rf(i.personalWhispers,s,d):0;return{trees:o,mountains:l,fields:S,buildings:u,river:R,riverLongestLength:v,islandCount:C,animals:P,spirit:x,sanctuaries:L,whispers:z,total:o+l+S+u+R+P+x+L+z,details:{treeCount:c,mountainScoringCount:h,fieldClusterCount:b,buildingScoringCount:d,animalEntries:M}}}const dc="harmony3d_autosave_v1",jh="harmony3d_best_score_v1",of="harmony3d_tutorial_done_v1";function el(){try{localStorage.setItem(of,"1")}catch{}}function cf(s){try{if(s.state.phase!=="playing")return;localStorage.setItem(dc,JSON.stringify(s))}catch{}}function da(){try{const s=localStorage.getItem(dc);if(!s)return null;const e=JSON.parse(s);return!e?.state||e.state.phase!=="playing"||!e.state.board||Object.keys(e.state.board).length<12?null:e}catch{return null}}function lf(){try{localStorage.removeItem(dc)}catch{}}function kr(){try{const s=Number(localStorage.getItem(jh)??"0");return Number.isFinite(s)&&s>0?s:0}catch{return 0}}function hf(s){try{const e=kr();return s>e?(localStorage.setItem(jh,String(s)),!0):!1}catch{return!1}}function uf(s,e){let t=0;s>=160?t=8:s>=150?t=7:s>=140?t=6:s>=130?t=5:s>=110?t=4:s>=90?t=3:s>=70?t=2:s>=40&&(t=1);const n=!e?.boardSide||e.boardSide==="A"?1:0,i=e?.hasSpirit?e.spiritSunModifier??0:2,r=t+n+i;let a="森林初见";return r>=9?a="自然传奇":r>=7?a="和谐大师":r>=5?a="生机盎然":r>=3&&(a="林间行者"),{title:a,suns:r,baseSuns:t,sideBonus:n,spiritBonus:i}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fc="174",ts={ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},df=0,tl=1,ff=2,Kh=1,Yh=2,Bn=3,Wn=0,Qt=1,zt=2,oi=0,ns=1,nl=2,il=3,sl=4,pf=5,wi=100,mf=101,gf=102,_f=103,vf=104,xf=200,yf=201,bf=202,Sf=203,uo=204,fo=205,Mf=206,Tf=207,Ef=208,wf=209,Af=210,Cf=211,Rf=212,Pf=213,If=214,po=0,mo=1,go=2,as=3,_o=4,vo=5,xo=6,yo=7,Zh=0,Lf=1,Df=2,ci=0,Nf=1,Uf=2,Of=3,Jh=4,kf=5,Ff=6,Bf=7,rl="attached",zf="detached",Qh=300,os=301,cs=302,bo=303,So=304,ia=306,ls=1e3,ri=1001,$r=1002,$t=1003,eu=1004,Ns=1005,sn=1006,Fr=1007,Hn=1008,qn=1009,tu=1010,nu=1011,Gs=1012,pc=1013,Ri=1014,yn=1015,Ys=1016,mc=1017,gc=1018,hs=1020,iu=35902,su=1021,ru=1022,un=1023,au=1024,ou=1025,is=1026,us=1027,_c=1028,vc=1029,cu=1030,xc=1031,yc=1033,Br=33776,zr=33777,Hr=33778,Gr=33779,Mo=35840,To=35841,Eo=35842,wo=35843,Ao=36196,Co=37492,Ro=37496,Po=37808,Io=37809,Lo=37810,Do=37811,No=37812,Uo=37813,Oo=37814,ko=37815,Fo=37816,Bo=37817,zo=37818,Ho=37819,Go=37820,Vo=37821,Vr=36492,Wo=36494,qo=36495,lu=36283,$o=36284,Xo=36285,jo=36286,Vs=2300,Ws=2301,fa=2302,al=2400,ol=2401,cl=2402,Hf=2500,Gf=0,hu=1,Ko=2,Vf=3200,Wf=3201,uu=0,qf=1,ii="",Nt="srgb",Xt="srgb-linear",Xr="linear",ot="srgb",Ui=7680,ll=519,$f=512,Xf=513,jf=514,du=515,Kf=516,Yf=517,Zf=518,Jf=519,Yo=35044,hl="300 es",Gn=2e3,jr=2001;class Di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ul=1234567;const ks=Math.PI/180,ds=180/Math.PI;function dn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[s&255]+kt[s>>8&255]+kt[s>>16&255]+kt[s>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function We(s,e,t){return Math.max(e,Math.min(t,s))}function bc(s,e){return(s%e+e)%e}function Qf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ep(s,e,t){return s!==e?(t-s)/(e-s):0}function Fs(s,e,t){return(1-t)*s+t*e}function tp(s,e,t,n){return Fs(s,e,1-Math.exp(-t*n))}function np(s,e=1){return e-Math.abs(bc(s,e*2)-e)}function ip(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function sp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function rp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ap(s,e){return s+Math.random()*(e-s)}function op(s){return s*(.5-Math.random())}function cp(s){s!==void 0&&(ul=s);let e=ul+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lp(s){return s*ks}function hp(s){return s*ds}function up(s){return(s&s-1)===0&&s!==0}function dp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pp(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const fu={DEG2RAD:ks,RAD2DEG:ds,generateUUID:dn,clamp:We,euclideanModulo:bc,mapLinear:Qf,inverseLerp:ep,lerp:Fs,damp:tp,pingpong:np,smoothstep:ip,smootherstep:sp,randInt:rp,randFloat:ap,randFloatSpread:op,seededRandom:cp,degToRad:lp,radToDeg:hp,isPowerOfTwo:up,ceilPowerOfTwo:dp,floorPowerOfTwo:fp,setQuaternionFromProperEuler:pp,normalize:rt,denormalize:vn};class re{constructor(e=0,t=0){re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,i,r,a,o,c,l){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],S=i[1],b=i[4],v=i[7],R=i[2],C=i[5],A=i[8];return r[0]=a*_+o*S+c*R,r[3]=a*m+o*b+c*C,r[6]=a*p+o*v+c*A,r[1]=l*_+h*S+u*R,r[4]=l*m+h*b+u*C,r[7]=l*p+h*v+u*A,r[2]=d*_+f*S+g*R,r[5]=d*m+f*b+g*C,r[8]=d*p+f*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pa.makeScale(e,t)),this}rotate(e){return this.premultiply(pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new Ve;function pu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mp(){const s=qs("canvas");return s.style.display="block",s}const dl={};function bi(s){s in dl||(dl[s]=!0,console.warn(s))}function gp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _p(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vp(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const fl=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){const s={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?Xr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xt]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),s}const Ze=xp();function Vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Oi;class yp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oi===void 0&&(Oi=qs("canvas")),Oi.width=e.width,Oi.height=e.height;const n=Oi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Oi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bp=0;class Sc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ma(i[a].image)):r.push(ma(i[a]))}else r=ma(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ma(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sp=0;class Lt extends Di{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=ri,i=ri,r=sn,a=Hn,o=un,c=qn,l=Lt.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=dn(),this.name="",this.source=new Sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Qh;Lt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(f+1)/2,R=(p+1)/2,C=(h+d)/4,A=(u+_)/4,P=(g+m)/4;return b>v&&b>R?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=C/n,r=A/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=C/i,r=P/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=P/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mp extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Lt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Sc(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends Mp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class mu extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tp extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*_,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const R=Math.sqrt(b),C=Math.atan2(R,p*S);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}const v=o*S;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ga=new I,ml=new wn;class $n{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),nr.subVectors(this.max,Ts),ki.subVectors(e.a,Ts),Fi.subVectors(e.b,Ts),Bi.subVectors(e.c,Ts),Xn.subVectors(Fi,ki),jn.subVectors(Bi,Fi),fi.subVectors(ki,Bi);let t=[0,-Xn.z,Xn.y,0,-jn.z,jn.y,0,-fi.z,fi.y,Xn.z,0,-Xn.x,jn.z,0,-jn.x,fi.z,0,-fi.x,-Xn.y,Xn.x,0,-jn.y,jn.x,0,-fi.y,fi.x,0];return!_a(t,ki,Fi,Bi,nr)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,ki,Fi,Bi,nr))?!1:(ir.crossVectors(Xn,jn),t=[ir.x,ir.y,ir.z],_a(t,ki,Fi,Bi,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Dn=[new I,new I,new I,new I,new I,new I,new I,new I],mn=new I,tr=new $n,ki=new I,Fi=new I,Bi=new I,Xn=new I,jn=new I,fi=new I,Ts=new I,nr=new I,ir=new I,pi=new I;function _a(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){pi.fromArray(s,r);const o=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),c=e.dot(pi),l=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ep=new $n,Es=new I,va=new I;class Cn{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ep.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Es,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(va)),this.expandByPoint(Es.copy(e.center).sub(va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new I,xa=new I,sr=new I,Kn=new I,ya=new I,rr=new I,ba=new I;class vs{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xa.copy(e).add(t).multiplyScalar(.5),sr.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(xa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(sr),o=Kn.dot(this.direction),c=-Kn.dot(sr),l=Kn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xa).addScaledVector(sr,d),f}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);const n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,i,r){ya.subVectors(t,e),rr.subVectors(n,e),ba.crossVectors(ya,rr);let a=this.direction.dot(ba),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);const c=o*this.direction.dot(rr.crossVectors(Kn,rr));if(c<0)return null;const l=o*this.direction.dot(ya.cross(Kn));if(l<0||c+l>a)return null;const h=-o*Kn.dot(ba);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wp,e,Ap)}lookAt(e,t,n){const i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Yn.crossVectors(n,tn),Yn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Yn.crossVectors(n,tn)),Yn.normalize(),ar.crossVectors(tn,Yn),i[0]=Yn.x,i[4]=ar.x,i[8]=tn.x,i[1]=Yn.y,i[5]=ar.y,i[9]=tn.y,i[2]=Yn.z,i[6]=ar.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],b=n[7],v=n[11],R=n[15],C=i[0],A=i[4],P=i[8],M=i[12],x=i[1],L=i[5],z=i[9],O=i[13],B=i[2],W=i[6],V=i[10],X=i[14],D=i[3],K=i[7],te=i[11],ne=i[15];return r[0]=a*C+o*x+c*B+l*D,r[4]=a*A+o*L+c*W+l*K,r[8]=a*P+o*z+c*V+l*te,r[12]=a*M+o*O+c*X+l*ne,r[1]=h*C+u*x+d*B+f*D,r[5]=h*A+u*L+d*W+f*K,r[9]=h*P+u*z+d*V+f*te,r[13]=h*M+u*O+d*X+f*ne,r[2]=g*C+_*x+m*B+p*D,r[6]=g*A+_*L+m*W+p*K,r[10]=g*P+_*z+m*V+p*te,r[14]=g*M+_*O+m*X+p*ne,r[3]=S*C+b*x+v*B+R*D,r[7]=S*A+b*L+v*W+R*K,r[11]=S*P+b*z+v*V+R*te,r[15]=S*M+b*O+v*X+R*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+_*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,b=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,v=h*_*l-g*u*l+g*o*f-a*_*f-h*o*p+a*u*p,R=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,C=t*S+n*b+i*v+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=S*A,e[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*A,e[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*p+n*c*p)*A,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*A,e[4]=b*A,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*A,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*A,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*A,e[8]=v*A,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*A,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*A,e[12]=R*A,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*A,e[14]=(g*o*i-a*_*i-g*n*c+t*_*c+a*n*m-t*o*m)*A,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,S=c*l,b=c*h,v=c*u,R=n.x,C=n.y,A=n.z;return i[0]=(1-(_+p))*R,i[1]=(f+v)*R,i[2]=(g-b)*R,i[3]=0,i[4]=(f-v)*C,i[5]=(1-(d+p))*C,i[6]=(m+S)*C,i[7]=0,i[8]=(g+b)*A,i[9]=(m-S)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=zi.set(i[0],i[1],i[2]).length();const a=zi.set(i[4],i[5],i[6]).length(),o=zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],gn.copy(this);const l=1/r,h=1/a,u=1/o;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Gn){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===Gn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===jr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Gn){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,f=(n+i)*h;let g,_;if(o===Gn)g=(a+r)*u,_=-2*u;else if(o===jr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zi=new I,gn=new He,wp=new I(0,0,0),Ap=new I(1,1,1),Yn=new I,ar=new I,tn=new I,gl=new He,_l=new wn;class An{constructor(e=0,t=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _l.setFromEuler(this),this.setFromQuaternion(_l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cp=0;const vl=new I,Hi=new wn,Un=new He,or=new I,ws=new I,Rp=new I,Pp=new wn,xl=new I(1,0,0),yl=new I(0,1,0),bl=new I(0,0,1),Sl={type:"added"},Ip={type:"removed"},Gi={type:"childadded",child:null},Sa={type:"childremoved",child:null};class pt extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new I,t=new An,n=new wn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new Ve}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(yl,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(yl,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?or.copy(e):or.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(ws,or,this.up):Un.lookAt(or,ws,this.up),this.quaternion.setFromRotationMatrix(Un),i&&(Un.extractRotation(i.matrixWorld),Hi.setFromRotationMatrix(Un),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sl),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sl),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}pt.DEFAULT_UP=new I(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new I,On=new I,Ma=new I,kn=new I,Vi=new I,Wi=new I,Ml=new I,Ta=new I,Ea=new I,wa=new I,Aa=new tt,Ca=new tt,Ra=new tt;class xn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_n.subVectors(e,t),i.cross(_n);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_n.subVectors(i,t),On.subVectors(n,t),Ma.subVectors(e,t);const a=_n.dot(_n),o=_n.dot(On),c=_n.dot(Ma),l=On.dot(On),h=On.dot(Ma),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(a,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Aa.setScalar(0),Ca.setScalar(0),Ra.setScalar(0),Aa.fromBufferAttribute(e,t),Ca.fromBufferAttribute(e,n),Ra.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Ca,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(e,t,n,i){return _n.subVectors(n,t),On.subVectors(e,t),_n.cross(On).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),On.subVectors(this.a,this.b),_n.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Vi.subVectors(i,n),Wi.subVectors(r,n),Ta.subVectors(e,n);const c=Vi.dot(Ta),l=Wi.dot(Ta);if(c<=0&&l<=0)return t.copy(n);Ea.subVectors(e,i);const h=Vi.dot(Ea),u=Wi.dot(Ea);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Vi,a);wa.subVectors(e,r);const f=Vi.dot(wa),g=Wi.dot(wa);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Wi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ml.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Ml,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Vi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Pa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=bc(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pa(a,r,e+1/3),this.g=Pa(a,r,e),this.b=Pa(a,r,e-1/3)}return Ze.toWorkingColorSpace(this,i),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){const n=gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return Ze.fromWorkingColorSpace(Ft.copy(this),e),Math.round(We(Ft.r*255,0,255))*65536+Math.round(We(Ft.g*255,0,255))*256+Math.round(We(Ft.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,i=Ft.g,r=Ft.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Nt){Ze.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,i=Ft.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(cr);const n=Fs(Zn.h,cr.h,t),i=Fs(Zn.s,cr.s,t),r=Fs(Zn.l,cr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Pe;Pe.NAMES=gu;let Lp=0;class En extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=ns,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uo&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class It extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new I,lr=new re;let Dp=0;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yo&&(e.usage=this.usage),e}}class _u extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Np=0;const cn=new He,Ia=new pt,qi=new I,nn=new $n,As=new $n,Pt=new I;class Ut extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pu(e)?vu:_u)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Ia.lookAt(e),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(nn.min,As.min),nn.expandByPoint(Pt),Pt.addVectors(nn.max,As.max),nn.expandByPoint(Pt)):(nn.expandByPoint(As.min),nn.expandByPoint(As.max))}nn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pt.fromBufferAttribute(o,l),c&&(qi.fromBufferAttribute(e,l),Pt.add(qi)),i=Math.max(i,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new I,c[P]=new I;const l=new I,h=new I,u=new I,d=new re,f=new re,g=new re,_=new I,m=new I;function p(P,M,x){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(_),o[M].add(_),o[x].add(_),c[P].add(m),c[M].add(m),c[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,M=S.length;P<M;++P){const x=S[P],L=x.start,z=x.count;for(let O=L,B=L+z;O<B;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new I,v=new I,R=new I,C=new I;function A(P){R.fromBufferAttribute(i,P),C.copy(R);const M=o[P];b.copy(M),b.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(C,M);const L=v.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,L)}for(let P=0,M=S.length;P<M;++P){const x=S[P],L=x.start,z=x.count;for(let O=L,B=L+z;O<B;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tl=new He,mi=new vs,hr=new Cn,El=new I,ur=new I,dr=new I,fr=new I,La=new I,pr=new I,wl=new I,mr=new I;class ue extends pt{constructor(e=new Ut,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(La.fromBufferAttribute(u,e),a?pr.addScaledVector(La,h):pr.addScaledVector(La.sub(t),h))}t.add(pr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(hr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(hr,El)===null||mi.origin.distanceToSquared(El)>(e.far-e.near)**2))&&(Tl.copy(r).invert(),mi.copy(e.ray).applyMatrix4(Tl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,R=b;v<R;v+=3){const C=o.getX(v),A=o.getX(v+1),P=o.getX(v+2);i=gr(this,p,e,n,l,h,u,C,A,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=gr(this,a,e,n,l,h,u,S,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,R=b;v<R;v+=3){const C=v,A=v+1,P=v+2;i=gr(this,p,e,n,l,h,u,C,A,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,b=m+1,v=m+2;i=gr(this,a,e,n,l,h,u,S,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Up(s,e,t,n,i,r,a,o){let c;if(e.side===Qt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Wn,o),c===null)return null;mr.copy(o),mr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(mr);return l<t.near||l>t.far?null:{distance:l,point:mr.clone(),object:s}}function gr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,ur),s.getVertexPosition(c,dr),s.getVertexPosition(l,fr);const h=Up(s,e,t,n,ur,dr,fr,wl);if(h){const u=new I;xn.getBarycoord(wl,ur,dr,fr,u),i&&(h.uv=xn.getInterpolatedAttribute(i,o,c,l,u,new re)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,c,l,u,new re)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new I,materialIndex:0};xn.getNormal(ur,dr,fr,d.normal),h.face=d,h.barycoord=u}return h}class bn extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(_,m,p,S,b,v,R,C,A,P,M){const x=v/A,L=R/P,z=v/2,O=R/2,B=C/2,W=A+1,V=P+1;let X=0,D=0;const K=new I;for(let te=0;te<V;te++){const ne=te*L-O;for(let pe=0;pe<W;pe++){const Ue=pe*x-z;K[_]=Ue*S,K[m]=ne*b,K[p]=B,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=C>0?1:-1,h.push(K.x,K.y,K.z),u.push(pe/A),u.push(1-te/P),X+=1}}for(let te=0;te<P;te++)for(let ne=0;ne<A;ne++){const pe=d+ne+W*te,Ue=d+ne+W*(te+1),q=d+(ne+1)+W*(te+1),ie=d+(ne+1)+W*te;c.push(pe,Ue,ie),c.push(Ue,q,ie),D+=6}o.addGroup(f,D,M),f+=D,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Wt(s){const e={};for(let t=0;t<s.length;t++){const n=fs(s[t]);for(const i in n)e[i]=n[i]}return e}function Op(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const kp={clone:fs,merge:Wt};var Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yu extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new I,Al=new re,Cl=new re;class qt extends yu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Al,Cl),t.subVectors(Cl,Al)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $i=-90,Xi=1;class zp extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qt($i,Xi,e,t);i.layers=this.layers,this.add(i);const r=new qt($i,Xi,e,t);r.layers=this.layers,this.add(r);const a=new qt($i,Xi,e,t);a.layers=this.layers,this.add(a);const o=new qt($i,Xi,e,t);o.layers=this.layers,this.add(o);const c=new qt($i,Xi,e,t);c.layers=this.layers,this.add(c);const l=new qt($i,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bu extends Lt{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:os,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hp extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new bu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new bn(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:oi});r.uniforms.tEquirect.value=t;const a=new ue(i,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=sn),new zp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class ft extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gp={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Kr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new Kr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Vp extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yo,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new I;class Tc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Rl=new I,Pl=new tt,Il=new tt,qp=new I,Ll=new He,_r=new I,Na=new Cn,Dl=new He,Ua=new vs;class $p extends ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rl,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_r),this.boundingBox.expandByPoint(_r)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_r),this.boundingSphere.expandByPoint(_r)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),e.ray.intersectsSphere(Na)!==!1&&(Dl.copy(i).invert(),Ua.copy(e.ray).applyMatrix4(Dl),!(this.boundingBox!==null&&Ua.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ua)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Pl.fromBufferAttribute(i.attributes.skinIndex,e),Il.fromBufferAttribute(i.attributes.skinWeight,e),Rl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Il.getComponent(r);if(a!==0){const o=Pl.getComponent(r);Ll.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(qp.copy(Rl).applyMatrix4(Ll),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Su extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Mu extends Lt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=$t,h=$t,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nl=new He,Xp=new He;class Ec{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Xp;Nl.multiplyMatrices(o,t[r]),Nl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ec(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Mu(t,e,e,un,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Su),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Zo extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ji=new He,Ul=new He,vr=[],Ol=new $n,jp=new He,Cs=new ue,Rs=new Cn;class Kp extends ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Ol.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(Ol)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Rs.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ji),Ul.multiplyMatrices(n,ji),Cs.matrixWorld=Ul,Cs.raycast(e,vr);for(let a=0,o=vr.length;a<o;a++){const c=vr[a];c.instanceId=r,c.object=this,t.push(c)}vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mu(new Float32Array(i*this.count),i,this.count,_c,yn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Oa=new I,Yp=new I,Zp=new Ve;class ni{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Oa.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Oa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zp.getNormalMatrix(e),i=this.coplanarPoint(Oa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Cn,xr=new I;class wc{constructor(e=new ni,t=new ni,n=new ni,i=new ni,r=new ni,a=new ni){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],S=i[13],b=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,m-f,v-p).normalize(),n[1].setComponents(c+r,d+l,m+f,v+p).normalize(),n[2].setComponents(c+a,d+h,m+g,v+S).normalize(),n[3].setComponents(c-a,d-h,m-g,v-S).normalize(),n[4].setComponents(c-o,d-u,m-_,v-b).normalize(),t===Gn)n[5].setComponents(c+o,d+u,m+_,v+b).normalize();else if(t===jr)n[5].setComponents(o,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(xr.x=i.normal.x>0?e.max.x:e.min.x,xr.y=i.normal.y>0?e.max.y:e.min.y,xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tu extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yr=new I,Zr=new I,kl=new He,Ps=new vs,yr=new Cn,ka=new I,Fl=new I;class Ac extends pt{constructor(e=new Ut,t=new Tu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yr.fromBufferAttribute(t,i-1),Zr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yr.distanceTo(Zr);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(i),yr.radius+=r,e.ray.intersectsSphere(yr)===!1)return;kl.copy(i).invert(),Ps.copy(e.ray).applyMatrix4(kl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),S=h.getX(_+1),b=br(this,e,Ps,c,p,S,_);b&&t.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=br(this,e,Ps,c,_,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=br(this,e,Ps,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=br(this,e,Ps,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function br(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(Yr.fromBufferAttribute(o,i),Zr.fromBufferAttribute(o,r),t.distanceSqToSegment(Yr,Zr,ka,Fl)>n)return;ka.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ka);if(!(l<e.near||l>e.far))return{distance:l,point:Fl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Bl=new I,zl=new I;class Jp extends Ac{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Bl.fromBufferAttribute(t,i),zl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bl.distanceTo(zl);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qp extends Ac{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Eu extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hl=new He,Jo=new vs,Sr=new Cn,Mr=new I;class em extends pt{constructor(e=new Ut,t=new Eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=r,e.ray.intersectsSphere(Sr)===!1)return;Hl.copy(i).invert(),Jo.copy(e.ray).applyMatrix4(Hl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Mr.fromBufferAttribute(u,m),Gl(Mr,m,c,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Mr.fromBufferAttribute(u,g),Gl(Mr,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gl(s,e,t,n,i,r,a){const o=Jo.distanceSqToPoint(s);if(o<t){const c=new I;Jo.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wu extends Lt{constructor(e,t,n,i,r,a,o,c,l,h=is){if(h!==is&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===is&&(n=Ri),n===void 0&&h===us&&(n=hs),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new re:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],r=[],a=[],o=new I,c=new He;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(We(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(We(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Cc extends Rn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class tm extends Cc{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Rc(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Tr=new I,Fa=new Rc,Ba=new Rc,za=new Rc;class Au extends Rn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Tr.subVectors(i[0],i[1]).add(i[0]),l=Tr);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Tr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Fa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),Ba.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),za.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ba.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),za.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Fa.calc(c),Ba.calc(c),za.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vl(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function nm(s,e){const t=1-s;return t*t*e}function im(s,e){return 2*(1-s)*s*e}function sm(s,e){return s*s*e}function Bs(s,e,t,n){return nm(s,e)+im(s,t)+sm(s,n)}function rm(s,e){const t=1-s;return t*t*t*e}function am(s,e){const t=1-s;return 3*t*t*s*e}function om(s,e){return 3*(1-s)*s*s*e}function cm(s,e){return s*s*s*e}function zs(s,e,t,n,i){return rm(s,e)+am(s,t)+om(s,n)+cm(s,i)}class Cu extends Rn{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(e,i.x,r.x,a.x,o.x),zs(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lm extends Rn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(e,i.x,r.x,a.x,o.x),zs(e,i.y,r.y,a.y,o.y),zs(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ru extends Rn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hm extends Rn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends Rn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,i.x,r.x,a.x),Bs(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class um extends Rn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,i.x,r.x,a.x),Bs(e,i.y,r.y,a.y),Bs(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iu extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Vl(o,c.x,l.x,h.x,u.x),Vl(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new re().fromArray(i))}return this}}var Qo=Object.freeze({__proto__:null,ArcCurve:tm,CatmullRomCurve3:Au,CubicBezierCurve:Cu,CubicBezierCurve3:lm,EllipseCurve:Cc,LineCurve:Ru,LineCurve3:hm,QuadraticBezierCurve:Pu,QuadraticBezierCurve3:um,SplineCurve:Iu});class dm extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Qo[i.type]().fromJSON(i))}return this}}class ec extends dm{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ru(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Pu(this.currentPoint.clone(),new re(e,t),new re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new Cu(this.currentPoint.clone(),new re(e,t),new re(n,i),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Iu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){const l=new Cc(e,t,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _t extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;S(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function S(){const v=new I,R=new I;let C=0;const A=(t-e)/n;for(let P=0;P<=r;P++){const M=[],x=P/r,L=x*(t-e)+e;for(let z=0;z<=i;z++){const O=z/i,B=O*c+o,W=Math.sin(B),V=Math.cos(B);R.x=L*W,R.y=-x*n+m,R.z=L*V,u.push(R.x,R.y,R.z),v.set(W,A,V).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-x),M.push(g++)}_.push(M)}for(let P=0;P<i;P++)for(let M=0;M<r;M++){const x=_[M][P],L=_[M+1][P],z=_[M+1][P+1],O=_[M][P+1];(e>0||M!==0)&&(h.push(x,L,O),C+=3),(t>0||M!==r-1)&&(h.push(L,z,O),C+=3)}l.addGroup(p,C,0),p+=C}function b(v){const R=g,C=new re,A=new I;let P=0;const M=v===!0?e:t,x=v===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const L=g;for(let z=0;z<=i;z++){const B=z/i*c+o,W=Math.cos(B),V=Math.sin(B);A.x=M*V,A.y=m*x,A.z=M*W,u.push(A.x,A.y,A.z),d.push(0,x,0),C.x=W*.5+.5,C.y=V*.5*x+.5,f.push(C.x,C.y),g++}for(let z=0;z<i;z++){const O=R+z,B=L+z;v===!0?h.push(B,B+1,O):h.push(B+1,B,O),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class At extends _t{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new At(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sa extends Ut{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const b=new I,v=new I,R=new I;for(let C=0;C<t.length;C+=3)f(t[C+0],b),f(t[C+1],v),f(t[C+2],R),c(b,v,R,S)}function c(S,b,v,R){const C=R+1,A=[];for(let P=0;P<=C;P++){A[P]=[];const M=S.clone().lerp(v,P/C),x=b.clone().lerp(v,P/C),L=C-P;for(let z=0;z<=L;z++)z===0&&P===C?A[P][z]=M:A[P][z]=M.clone().lerp(x,z/L)}for(let P=0;P<C;P++)for(let M=0;M<2*(C-P)-1;M++){const x=Math.floor(M/2);M%2===0?(d(A[P][x+1]),d(A[P+1][x]),d(A[P][x])):(d(A[P][x+1]),d(A[P+1][x+1]),d(A[P+1][x]))}}function l(S){const b=new I;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(S),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){const S=new I;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const v=m(S)/2/Math.PI+.5,R=p(S)/Math.PI+.5;a.push(v,1-R)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const b=a[S+0],v=a[S+2],R=a[S+4],C=Math.max(b,v,R),A=Math.min(b,v,R);C>.9&&A<.1&&(b<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),R<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,b){const v=S*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function g(){const S=new I,b=new I,v=new I,R=new I,C=new re,A=new re,P=new re;for(let M=0,x=0;M<r.length;M+=9,x+=6){S.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),C.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),P.set(a[x+4],a[x+5]),R.copy(S).add(b).add(v).divideScalar(3);const L=m(R);_(C,x+0,S,L),_(A,x+2,b,L),_(P,x+4,v,L)}}function _(S,b,v,R){R<0&&S.x===1&&(a[b]=S.x-1),v.x===0&&v.z===0&&(a[b]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.vertices,e.indices,e.radius,e.details)}}class si extends ec{constructor(e){super(e),this.uuid=dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ec().fromJSON(i))}return this}}class fm{static triangulate(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let a=Lu(e,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let c,l,h,u,d,f,g;if(i&&(a=vm(e,t,a,n)),e.length>80*n){c=h=e[0],l=u=e[1];for(let _=n;_<r;_+=n)d=e[_],f=e[_+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-c,u-l),g=g!==0?32767/g:0}return $s(a,o,n,c,l,g,0),o}}function Lu(s,e,t,n,i){let r,a;if(i===Rm(s,e,t,n)>0)for(r=e;r<t;r+=n)a=Wl(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=Wl(r,s[r],s[r+1],a);return a&&ra(a,a.next)&&(js(a),a=a.next),a}function Ii(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ra(t,t.next)||vt(t.prev,t,t.next)===0)){if(js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Mm(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?mm(s,n,i,r):pm(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),js(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=gm(Ii(s),e,t),$s(s,e,t,n,i,r,2)):a===2&&_m(s,e,t,n,i,r):$s(Ii(s),e,t,n,i,r,1);break}}}function pm(s){const e=s.prev,t=s,n=s.next;if(vt(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=i>r?i>a?i:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ji(i,o,r,c,a,l,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mm(s,e,t,n){const i=s.prev,r=s,a=s.next;if(vt(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=tc(f,g,e,t,n),S=tc(_,m,e,t,n);let b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=S;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&Ji(o,h,c,u,l,d,b.x,b.y)&&vt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Ji(o,h,c,u,l,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&Ji(o,h,c,u,l,d,b.x,b.y)&&vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Ji(o,h,c,u,l,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gm(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!ra(i,r)&&Du(i,n,n.next,r)&&Xs(i,r)&&Xs(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),js(n),js(n.next),n=s=r),n=n.next}while(n!==s);return Ii(n)}function _m(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wm(a,o)){let c=Nu(a,o);a=Ii(a,a.next),c=Ii(c,c.next),$s(a,e,t,n,i,r,0),$s(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function vm(s,e,t,n){const i=[];let r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Lu(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Em(l));for(i.sort(xm),r=0;r<i.length;r++)t=ym(i[r],t);return t}function xm(s,e){return s.x-e.x}function ym(s,e){const t=bm(s,e);if(!t)return e;const n=Nu(t,s);return Ii(n,n.next),Ii(t,t.next)}function bm(s,e){let t=e,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Ji(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Xs(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Sm(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function Sm(s,e){return vt(s.prev,s,e.prev)<0&&vt(e.next,s,s.next)<0}function Mm(s,e,t,n){let i=s;do i.z===0&&(i.z=tc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Tm(i)}function Tm(s){let e,t,n,i,r,a,o,c,l=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(a>1);return s}function tc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Em(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ji(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function wm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Am(s,e)&&(Xs(s,e)&&Xs(e,s)&&Cm(s,e)&&(vt(s.prev,s,e.prev)||vt(s,e.prev,e))||ra(s,e)&&vt(s.prev,s,s.next)>0&&vt(e.prev,e,e.next)>0)}function vt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ra(s,e){return s.x===e.x&&s.y===e.y}function Du(s,e,t,n){const i=wr(vt(s,e,t)),r=wr(vt(s,e,n)),a=wr(vt(t,n,s)),o=wr(vt(t,n,e));return!!(i!==r&&a!==o||i===0&&Er(s,t,e)||r===0&&Er(s,n,e)||a===0&&Er(t,s,n)||o===0&&Er(t,e,n))}function Er(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function wr(s){return s>0?1:s<0?-1:0}function Am(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Du(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Xs(s,e){return vt(s.prev,s,s.next)<0?vt(s,e,s.next)>=0&&vt(s,s.prev,e)>=0:vt(s,e,s.prev)<0||vt(s,s.next,e)<0}function Cm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Nu(s,e){const t=new nc(s.i,s.x,s.y),n=new nc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wl(s,e,t,n){const i=new nc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function js(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nc(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rm(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class li{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return li.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];ql(e),$l(n,e);let a=e.length;t.forEach(ql);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,$l(n,t[c]);const o=fm.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function ql(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function $l(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Pc extends Ut{constructor(e=new si([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Pm;let b,v=!1,R,C,A,P;p&&(b=p.getSpacedPoints(h),v=!0,d=!1,R=p.computeFrenetFrames(h,!1),C=new I,A=new I,P=new I),d||(m=0,f=0,g=0,_=0);const M=o.extractPoints(l);let x=M.shape;const L=M.holes;if(!li.isClockWise(x)){x=x.reverse();for(let J=0,Z=L.length;J<Z;J++){const E=L[J];li.isClockWise(E)&&(L[J]=E.reverse())}}const O=li.triangulateShape(x,L),B=x;for(let J=0,Z=L.length;J<Z;J++){const E=L[J];x=x.concat(E)}function W(J,Z,E){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(Z,E)}const V=x.length,X=O.length;function D(J,Z,E){let Se,Q,he;const ce=J.x-Z.x,Ie=J.y-Z.y,de=E.x-J.x,w=E.y-J.y,y=ce*ce+Ie*Ie,F=ce*w-Ie*de;if(Math.abs(F)>Number.EPSILON){const j=Math.sqrt(y),se=Math.sqrt(de*de+w*w),Y=Z.x-Ie/j,Re=Z.y+ce/j,ge=E.x-w/se,Me=E.y+de/se,je=((ge-Y)*w-(Me-Re)*de)/(ce*w-Ie*de);Se=Y+ce*je-J.x,Q=Re+Ie*je-J.y;const oe=Se*Se+Q*Q;if(oe<=2)return new re(Se,Q);he=Math.sqrt(oe/2)}else{let j=!1;ce>Number.EPSILON?de>Number.EPSILON&&(j=!0):ce<-Number.EPSILON?de<-Number.EPSILON&&(j=!0):Math.sign(Ie)===Math.sign(w)&&(j=!0),j?(Se=-Ie,Q=ce,he=Math.sqrt(y)):(Se=ce,Q=Ie,he=Math.sqrt(y/2))}return new re(Se/he,Q/he)}const K=[];for(let J=0,Z=B.length,E=Z-1,Se=J+1;J<Z;J++,E++,Se++)E===Z&&(E=0),Se===Z&&(Se=0),K[J]=D(B[J],B[E],B[Se]);const te=[];let ne,pe=K.concat();for(let J=0,Z=L.length;J<Z;J++){const E=L[J];ne=[];for(let Se=0,Q=E.length,he=Q-1,ce=Se+1;Se<Q;Se++,he++,ce++)he===Q&&(he=0),ce===Q&&(ce=0),ne[Se]=D(E[Se],E[he],E[ce]);te.push(ne),pe=pe.concat(ne)}for(let J=0;J<m;J++){const Z=J/m,E=f*Math.cos(Z*Math.PI/2),Se=g*Math.sin(Z*Math.PI/2)+_;for(let Q=0,he=B.length;Q<he;Q++){const ce=W(B[Q],K[Q],Se);le(ce.x,ce.y,-E)}for(let Q=0,he=L.length;Q<he;Q++){const ce=L[Q];ne=te[Q];for(let Ie=0,de=ce.length;Ie<de;Ie++){const w=W(ce[Ie],ne[Ie],Se);le(w.x,w.y,-E)}}}const Ue=g+_;for(let J=0;J<V;J++){const Z=d?W(x[J],pe[J],Ue):x[J];v?(A.copy(R.normals[0]).multiplyScalar(Z.x),C.copy(R.binormals[0]).multiplyScalar(Z.y),P.copy(b[0]).add(A).add(C),le(P.x,P.y,P.z)):le(Z.x,Z.y,0)}for(let J=1;J<=h;J++)for(let Z=0;Z<V;Z++){const E=d?W(x[Z],pe[Z],Ue):x[Z];v?(A.copy(R.normals[J]).multiplyScalar(E.x),C.copy(R.binormals[J]).multiplyScalar(E.y),P.copy(b[J]).add(A).add(C),le(P.x,P.y,P.z)):le(E.x,E.y,u/h*J)}for(let J=m-1;J>=0;J--){const Z=J/m,E=f*Math.cos(Z*Math.PI/2),Se=g*Math.sin(Z*Math.PI/2)+_;for(let Q=0,he=B.length;Q<he;Q++){const ce=W(B[Q],K[Q],Se);le(ce.x,ce.y,u+E)}for(let Q=0,he=L.length;Q<he;Q++){const ce=L[Q];ne=te[Q];for(let Ie=0,de=ce.length;Ie<de;Ie++){const w=W(ce[Ie],ne[Ie],Se);v?le(w.x,w.y+b[h-1].y,b[h-1].x+E):le(w.x,w.y,u+E)}}}q(),ie();function q(){const J=i.length/3;if(d){let Z=0,E=V*Z;for(let Se=0;Se<X;Se++){const Q=O[Se];Ee(Q[2]+E,Q[1]+E,Q[0]+E)}Z=h+m*2,E=V*Z;for(let Se=0;Se<X;Se++){const Q=O[Se];Ee(Q[0]+E,Q[1]+E,Q[2]+E)}}else{for(let Z=0;Z<X;Z++){const E=O[Z];Ee(E[2],E[1],E[0])}for(let Z=0;Z<X;Z++){const E=O[Z];Ee(E[0]+V*h,E[1]+V*h,E[2]+V*h)}}n.addGroup(J,i.length/3-J,0)}function ie(){const J=i.length/3;let Z=0;me(B,Z),Z+=B.length;for(let E=0,Se=L.length;E<Se;E++){const Q=L[E];me(Q,Z),Z+=Q.length}n.addGroup(J,i.length/3-J,1)}function me(J,Z){let E=J.length;for(;--E>=0;){const Se=E;let Q=E-1;Q<0&&(Q=J.length-1);for(let he=0,ce=h+m*2;he<ce;he++){const Ie=V*he,de=V*(he+1),w=Z+Se+Ie,y=Z+Q+Ie,F=Z+Q+de,j=Z+Se+de;ze(w,y,F,j)}}}function le(J,Z,E){c.push(J),c.push(Z),c.push(E)}function Ee(J,Z,E){be(J),be(Z),be(E);const Se=i.length/3,Q=S.generateTopUV(n,i,Se-3,Se-2,Se-1);De(Q[0]),De(Q[1]),De(Q[2])}function ze(J,Z,E,Se){be(J),be(Z),be(Se),be(Z),be(E),be(Se);const Q=i.length/3,he=S.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);De(he[0]),De(he[1]),De(he[3]),De(he[1]),De(he[2]),De(he[3])}function be(J){i.push(c[J*3+0]),i.push(c[J*3+1]),i.push(c[J*3+2])}function De(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Im(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qo[i.type]().fromJSON(i)),new Pc(n,e.options)}}const Pm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new re(r,a),new re(o,c),new re(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new re(a,1-c),new re(l,1-u),new re(d,1-g),new re(_,1-p)]:[new re(o,1-c),new re(h,1-u),new re(f,1-g),new re(m,1-p)]}};function Im(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hn extends sa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hn(e.radius,e.detail)}}class Ic extends sa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ic(e.radius,e.detail)}}class ps extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let b=0;b<l;b++){const v=b*u-r;g.push(v,-S,0),_.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const b=S+l*p,v=S+l*(p+1),R=S+1+l*(p+1),C=S+1+l*p;f.push(b,v,C),f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lc extends Ut{constructor(e=new si([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new lt(i,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(a,2));function l(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;li.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const S=g[m];li.isClockWise(S)===!0&&(g[m]=S.reverse())}const _=li.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){const S=f[m];i.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,p=_.length;m<p;m++){const S=_[m],b=S[0]+u,v=S[1]+u,R=S[2]+u;n.push(b,v,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Lm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const a=t[e.shapes[i]];n.push(a)}return new Lc(n,e.curveSegments)}}function Lm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Jr extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],b=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const C=R/t;u.x=-e*Math.cos(i+C*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+C*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+v,1-b),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const b=h[p][S+1],v=h[p][S],R=h[p+1][S],C=h[p+1][S+1];(p!==0||a>0)&&f.push(b,v,C),(p!==n-1||c<Math.PI)&&f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dc extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,S=(i+1)*f+g;a.push(_,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Qe extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pn extends Qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Dm extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nm extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ar(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Um(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Om(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Xl(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Uu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class Zs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class km extends Zs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=e,o=2*t-n;break;case cl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ol:a=e,c=2*n-t;break;case cl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+S*a[l+R]+b*a[c+R]+v*a[u+R];return r}}class Fm extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}}class Bm extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class In{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new km(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Um(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fa,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ws;class xs extends In{constructor(e,t,n){super(e,t,n)}}xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Vs;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ou extends In{}Ou.prototype.ValueTypeName="color";class ms extends In{}ms.prototype.ValueTypeName="number";class zm extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)wn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class gs extends In{InterpolantFactoryMethodLinear(e){return new zm(this.times,this.values,this.getValueSize(),e)}}gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;class ys extends In{constructor(e,t,n){super(e,t,n)}}ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Vs;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;class _s extends In{}_s.prototype.ValueTypeName="vector";class Hm{constructor(e="",t=-1,n=[],i=Hf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=dn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Vm(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Om(c);c=Xl(c,1,h),l=Xl(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ms(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];Uu(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let S=0;S!==d[g].morphTargets.length;++S){const b=d[g];m.push(b.time),p.push(b.morphTarget===_?1:0)}i.push(new ms(".morphTargetInfluence["+_+"]",m,p))}c=f.length*a}else{const f=".bones["+t[u].name+"]";n(_s,f+".position",d,"pos",i),n(gs,f+".quaternion",d,"rot",i),n(_s,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Gm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return _s;case"color":return Ou;case"quaternion":return gs;case"bool":case"boolean":return xs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Vm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Gm(s.type);if(s.times===void 0){const t=[],n=[];Uu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Wm{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const qm=new Wm;class bs{constructor(e){this.manager=e!==void 0?e:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}bs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fn={};class $m extends Error{constructor(e,t){super(e),this.response=t}}class ku extends bs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ai.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fn[e]!==void 0){Fn[e].push({onLoad:t,onProgress:n,onError:i});return}Fn[e]=[],Fn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Fn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){S();function S(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{_+=v.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let C=0,A=h.length;C<A;C++){const P=h[C];P.onProgress&&P.onProgress(R)}p.enqueue(v),S()}},b=>{p.error(b)})}}});return new Response(m)}else throw new $m(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ai.add(e,l);const h=Fn[e];delete Fn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Fn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Fn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Xm extends bs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ai.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=qs("img");function c(){h(),ai.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class jm extends bs{constructor(e){super(e)}load(e,t,n,i){const r=new Lt,a=new Xm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class aa extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Km extends aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ha=new He,jl=new I,Kl=new I;class Nc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(jl),Kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kl),t.updateMatrixWorld(),Ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ym extends Nc{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ds*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Zm extends aa{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ym}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Yl=new He,Is=new I,Ga=new I;class Jm extends Nc{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Is.setFromMatrixPosition(e.matrixWorld),n.position.copy(Is),Ga.copy(n.position),Ga.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ga),n.updateMatrixWorld(),i.makeTranslation(-Is.x,-Is.y,-Is.z),Yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl)}}class Qm extends aa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Uc extends yu{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class eg extends Nc{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new eg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class tg extends bs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ai.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ai.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ai.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(e,c),r.manager.itemStart(e)}}class ng extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Oc="\\[\\]\\.:\\/",ig=new RegExp("["+Oc+"]","g"),kc="[^"+Oc+"]",sg="[^"+Oc.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",kc),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),lg=new RegExp("^"+rg+ag+og+cg+"$"),hg=["material","materials","bones","map"];class ug{constructor(e,t,n){const i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class at{constructor(e,t,n){this.path=t,this.parsedPath=n||at.parseTrackName(t),this.node=at.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new at.Composite(e,t,n):new at(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(e){const t=lg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=at.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}at.Composite=ug;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Zl=new He;class dg{constructor(e,t,n=0,i=1/0){this.ray=new vs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zl),this}intersectObject(e,t=!0,n=[]){return sc(e,this,n,t),n.sort(Jl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)sc(e[i],this,n,t);return n.sort(Jl),n}}function Jl(s,e){return s.distance-e.distance}function sc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)sc(r[a],e,t,!0)}}class Ql{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fg extends Di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function eh(s,e,t,n){const i=pg(n);switch(t){case su:return s*e;case au:return s*e;case ou:return s*e*2;case _c:return s*e/i.components*i.byteLength;case vc:return s*e/i.components*i.byteLength;case cu:return s*e*2/i.components*i.byteLength;case xc:return s*e*2/i.components*i.byteLength;case ru:return s*e*3/i.components*i.byteLength;case un:return s*e*4/i.components*i.byteLength;case yc:return s*e*4/i.components*i.byteLength;case Br:case zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case To:case wo:return Math.max(s,16)*Math.max(e,8)/4;case Mo:case Eo:return Math.max(s,8)*Math.max(e,8)/2;case Ao:case Co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vr:case Wo:case qo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case lu:case $o:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Xo:case jo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pg(s){switch(s){case qn:case tu:return{byteLength:1,components:1};case Gs:case nu:case Ys:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ri:case pc:case yn:return{byteLength:4,components:1};case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fu(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function mg(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$g="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,c0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,p0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,E0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,e_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,t_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,i_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,r_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,l_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,p_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,S_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,M_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,T_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,N_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,O_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,k_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,z_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,W_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,X_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,j_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:gg,alphahash_pars_fragment:_g,alphamap_fragment:vg,alphamap_pars_fragment:xg,alphatest_fragment:yg,alphatest_pars_fragment:bg,aomap_fragment:Sg,aomap_pars_fragment:Mg,batching_pars_vertex:Tg,batching_vertex:Eg,begin_vertex:wg,beginnormal_vertex:Ag,bsdfs:Cg,iridescence_fragment:Rg,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ng,color_fragment:Ug,color_pars_fragment:Og,color_pars_vertex:kg,color_vertex:Fg,common:Bg,cube_uv_reflection_fragment:zg,defaultnormal_vertex:Hg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Vg,emissivemap_fragment:Wg,emissivemap_pars_fragment:qg,colorspace_fragment:$g,colorspace_pars_fragment:Xg,envmap_fragment:jg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:Yg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:c0,envmap_vertex:Jg,fog_vertex:Qg,fog_pars_vertex:e0,fog_fragment:t0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:l0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:_0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:b0,map_fragment:S0,map_pars_fragment:M0,map_particle_fragment:T0,map_particle_pars_fragment:E0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:A0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:U0,normal_pars_vertex:O0,normal_vertex:k0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:G0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:q0,project_vertex:$0,dithering_fragment:X0,dithering_pars_fragment:j0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:Q0,shadowmask_pars_fragment:e_,skinbase_vertex:t_,skinning_pars_vertex:n_,skinning_vertex:i_,skinnormal_vertex:s_,specularmap_fragment:r_,specularmap_pars_fragment:a_,tonemapping_fragment:o_,tonemapping_pars_fragment:c_,transmission_fragment:l_,transmission_pars_fragment:h_,uv_pars_fragment:u_,uv_pars_vertex:d_,uv_vertex:f_,worldpos_vertex:p_,background_vert:m_,background_frag:g_,backgroundCube_vert:__,backgroundCube_frag:v_,cube_vert:x_,cube_frag:y_,depth_vert:b_,depth_frag:S_,distanceRGBA_vert:M_,distanceRGBA_frag:T_,equirect_vert:E_,equirect_frag:w_,linedashed_vert:A_,linedashed_frag:C_,meshbasic_vert:R_,meshbasic_frag:P_,meshlambert_vert:I_,meshlambert_frag:L_,meshmatcap_vert:D_,meshmatcap_frag:N_,meshnormal_vert:U_,meshnormal_frag:O_,meshphong_vert:k_,meshphong_frag:F_,meshphysical_vert:B_,meshphysical_frag:z_,meshtoon_vert:H_,meshtoon_frag:G_,points_vert:V_,points_frag:W_,shadow_vert:q_,shadow_frag:$_,sprite_vert:X_,sprite_frag:j_},fe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Mn={basic:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Wt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Wt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Wt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Wt([fe.points,fe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Wt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Wt([fe.common,fe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Wt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Wt([fe.sprite,fe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Wt([fe.common,fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Wt([fe.lights,fe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Mn.physical={uniforms:Wt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Cr={r:0,b:0,g:0},_i=new An,K_=new He;function Y_(s,e,t,n,i,r,a){const o=new Pe(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1;const R=g(b);R===null?p(o,c):R&&R.isColor&&(p(R,1),v=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===ia)?(h===void 0&&(h=new ue(new bn(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:fs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_i.copy(v.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(_i)),h.material.toneMapped=Ze.getTransfer(R.colorSpace)!==ot,(u!==R||d!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new ue(new ps(2,2),new hi({name:"BackgroundMaterial",uniforms:fs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(R.colorSpace)!==ot,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(Cr,xu(s)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,v,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:_,addToRenderList:m,dispose:S}}function Z_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(x,L,z,O,B){let W=!1;const V=u(O,z,L);r!==V&&(r=V,l(r.object)),W=f(x,O,z,B),W&&g(x,O,z,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(x,L,z,O),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,L,z){const O=z.wireframe===!0;let B=n[x.id];B===void 0&&(B={},n[x.id]=B);let W=B[L.id];W===void 0&&(W={},B[L.id]=W);let V=W[O];return V===void 0&&(V=d(c()),W[O]=V),V}function d(x){const L=[],z=[],O=[];for(let B=0;B<t;B++)L[B]=0,z[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,L,z,O){const B=r.attributes,W=L.attributes;let V=0;const X=z.getAttributes();for(const D in X)if(X[D].location>=0){const te=B[D];let ne=W[D];if(ne===void 0&&(D==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),D==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor)),te===void 0||te.attribute!==ne||ne&&te.data!==ne.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(x,L,z,O){const B={},W=L.attributes;let V=0;const X=z.getAttributes();for(const D in X)if(X[D].location>=0){let te=W[D];te===void 0&&(D==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),D==="instanceColor"&&x.instanceColor&&(te=x.instanceColor));const ne={};ne.attribute=te,te&&te.data&&(ne.data=te.data),B[D]=ne,V++}r.attributes=B,r.attributesNum=V,r.index=O}function _(){const x=r.newAttributes;for(let L=0,z=x.length;L<z;L++)x[L]=0}function m(x){p(x,0)}function p(x,L){const z=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;z[x]=1,O[x]===0&&(s.enableVertexAttribArray(x),O[x]=1),B[x]!==L&&(s.vertexAttribDivisor(x,L),B[x]=L)}function S(){const x=r.newAttributes,L=r.enabledAttributes;for(let z=0,O=L.length;z<O;z++)L[z]!==x[z]&&(s.disableVertexAttribArray(z),L[z]=0)}function b(x,L,z,O,B,W,V){V===!0?s.vertexAttribIPointer(x,L,z,B,W):s.vertexAttribPointer(x,L,z,O,B,W)}function v(x,L,z,O){_();const B=O.attributes,W=z.getAttributes(),V=L.defaultAttributeValues;for(const X in W){const D=W[X];if(D.location>=0){let K=B[X];if(K===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){const te=K.normalized,ne=K.itemSize,pe=e.get(K);if(pe===void 0)continue;const Ue=pe.buffer,q=pe.type,ie=pe.bytesPerElement,me=q===s.INT||q===s.UNSIGNED_INT||K.gpuType===pc;if(K.isInterleavedBufferAttribute){const le=K.data,Ee=le.stride,ze=K.offset;if(le.isInstancedInterleavedBuffer){for(let be=0;be<D.locationSize;be++)p(D.location+be,le.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let be=0;be<D.locationSize;be++)m(D.location+be);s.bindBuffer(s.ARRAY_BUFFER,Ue);for(let be=0;be<D.locationSize;be++)b(D.location+be,ne/D.locationSize,q,te,Ee*ie,(ze+ne/D.locationSize*be)*ie,me)}else{if(K.isInstancedBufferAttribute){for(let le=0;le<D.locationSize;le++)p(D.location+le,K.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let le=0;le<D.locationSize;le++)m(D.location+le);s.bindBuffer(s.ARRAY_BUFFER,Ue);for(let le=0;le<D.locationSize;le++)b(D.location+le,ne/D.locationSize,q,te,ne*ie,ne/D.locationSize*le*ie,me)}}else if(V!==void 0){const te=V[X];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(D.location,te);break;case 3:s.vertexAttrib3fv(D.location,te);break;case 4:s.vertexAttrib4fv(D.location,te);break;default:s.vertexAttrib1fv(D.location,te)}}}}S()}function R(){P();for(const x in n){const L=n[x];for(const z in L){const O=L[z];for(const B in O)h(O[B].object),delete O[B];delete L[z]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const z in L){const O=L[z];for(const B in O)h(O[B].object),delete O[B];delete L[z]}delete n[x.id]}function A(x){for(const L in n){const z=n[L];if(z[x.id]===void 0)continue;const O=z[x.id];for(const B in O)h(O[B].object),delete O[B];delete z[x.id]}}function P(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function J_(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Q_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==qn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yn&&!P)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:C}}function ev(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new ni,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const S=r?0:n,b=S*4;let v=p.clippingState||null;c.value=v,v=h(g,d,b,f);for(let R=0;R!==b;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)a.copy(u[b]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function tv(s){let e=new WeakMap;function t(a,o){return o===bo?a.mapping=os:o===So&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===bo||o===So)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Hp(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Qi=4,th=[.125,.215,.35,.446,.526,.582],Ai=20,Va=new Uc,nh=new Pe;let Wa=null,qa=0,$a=0,Xa=!1;const Si=(1+Math.sqrt(5))/2,Ki=1/Si,ih=[new I(-Si,Ki,0),new I(Si,Ki,0),new I(-Ki,0,Si),new I(Ki,0,Si),new I(0,Si,-Ki),new I(0,Si,Ki),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],nv=new I;class sh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=nv}=r;Wa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wa,qa,$a),this._renderer.xr.enabled=Xa,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Ys,format:un,colorSpace:Xt,depthBuffer:!1},i=rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,e,t)}return i}_compileMaterial(e){const t=new ue(this._lodPlanes[0],e);this._renderer.compile(t,Va)}_sceneToCubeUV(e,t,n,i,r){const c=new qt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(nh),u.toneMapping=ci,u.autoClear=!1;const g=new It({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),_=new ue(new bn,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(nh),m=!0);for(let S=0;S<6;S++){const b=S%3;b===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):b===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));const v=this._cubeSize;Rr(i,b*v,S>2?v:0,v,v),u.setRenderTarget(i),m&&u.render(_,c),u.render(e,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===os||e.mapping===cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Rr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Va)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ih[(i-r-1)%ih.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ue(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ai-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ai;m>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const p=[];let S=0;for(let A=0;A<Ai;++A){const P=A/_,M=Math.exp(-P*P/2);p.push(M),A===0?S+=M:A<m&&(S+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const v=this._sizeLods[i],R=3*v*(i>b-Qi?i-b+Qi:0),C=4*(this._cubeSize-v);Rr(t,R,C,3*v,2*v),c.setRenderTarget(t),c.render(u,Va)}}function iv(s){const e=[],t=[],n=[];let i=s;const r=s-Qi+1+th.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Qi?c=th[a-s+Qi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){const A=C%3*2/3-1,P=C>2?0:-1,M=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];S.set(M,_*g*C),b.set(d,m*g*C);const x=[C,C,C,C,C,C];v.set(x,p*g*C)}const R=new Ut;R.setAttribute("position",new Ht(S,_)),R.setAttribute("uv",new Ht(b,m)),R.setAttribute("faceIndex",new Ht(v,p)),e.push(R),i>Qi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rh(s,e,t){const n=new Pi(s,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function sv(s,e,t){const n=new Float32Array(Ai),i=new I(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function ah(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function oh(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Fc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function rv(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===bo||c===So,h=c===os||c===cs;if(l||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new sh(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new sh(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function av(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&bi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ov(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let b=0,v=S.length;b<v;b+=3){const R=S[b+0],C=S[b+1],A=S[b+2];d.push(R,C,C,A,A,R)}}else if(g!==void 0){const S=g.array;_=g.version;for(let b=0,v=S.length/3-1;b<v;b+=3){const R=b+0,C=b+1,A=b+2;d.push(R,C,C,A,A,R)}}else return;const m=new(pu(d)?vu:_u)(d,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function cv(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hv(s,e,t){const n=new WeakMap,i=new tt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let R=o.attributes.position.count*v,C=1;R>e.maxTextureSize&&(C=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const A=new Float32Array(R*C*4*u),P=new mu(A,R,C,u);P.type=yn,P.needsUpdate=!0;const M=v*4;for(let L=0;L<u;L++){const z=p[L],O=S[L],B=b[L],W=R*C*4*L;for(let V=0;V<z.count;V++){const X=V*M;g===!0&&(i.fromBufferAttribute(z,V),A[W+X+0]=i.x,A[W+X+1]=i.y,A[W+X+2]=i.z,A[W+X+3]=0),_===!0&&(i.fromBufferAttribute(O,V),A[W+X+4]=i.x,A[W+X+5]=i.y,A[W+X+6]=i.z,A[W+X+7]=0),m===!0&&(i.fromBufferAttribute(B,V),A[W+X+8]=i.x,A[W+X+9]=i.y,A[W+X+10]=i.z,A[W+X+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new re(R,C)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function uv(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Bu=new Lt,ch=new wu(1,1),zu=new mu,Hu=new Tp,Gu=new bu,lh=[],hh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function Ss(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=lh[i];if(r===void 0&&(r=new Float32Array(i),lh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Rt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function oa(s,e){let t=hh[e];t===void 0&&(t=new Int32Array(e),hh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function dv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Rt(t,e)}}function pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Rt(t,e)}}function mv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Rt(t,e)}}function gv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;fh.set(n),s.uniformMatrix2fv(this.addr,!1,fh),Rt(t,n)}}function _v(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;dh.set(n),s.uniformMatrix3fv(this.addr,!1,dh),Rt(t,n)}}function vv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;uh.set(n),s.uniformMatrix4fv(this.addr,!1,uh),Rt(t,n)}}function xv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Rt(t,e)}}function bv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Rt(t,e)}}function Sv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Rt(t,e)}}function Mv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Tv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Rt(t,e)}}function Ev(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Rt(t,e)}}function wv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Rt(t,e)}}function Av(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ch.compareFunction=du,r=ch):r=Bu,t.setTexture2D(e||r,i)}function Cv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hu,i)}function Rv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gu,i)}function Pv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zu,i)}function Iv(s){switch(s){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return bv;case 35669:case 35673:return Sv;case 5125:return Mv;case 36294:return Tv;case 36295:return Ev;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Lv(s,e){s.uniform1fv(this.addr,e)}function Dv(s,e){const t=Ss(e,this.size,2);s.uniform2fv(this.addr,t)}function Nv(s,e){const t=Ss(e,this.size,3);s.uniform3fv(this.addr,t)}function Uv(s,e){const t=Ss(e,this.size,4);s.uniform4fv(this.addr,t)}function Ov(s,e){const t=Ss(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kv(s,e){const t=Ss(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Fv(s,e){const t=Ss(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Bv(s,e){s.uniform1iv(this.addr,e)}function zv(s,e){s.uniform2iv(this.addr,e)}function Hv(s,e){s.uniform3iv(this.addr,e)}function Gv(s,e){s.uniform4iv(this.addr,e)}function Vv(s,e){s.uniform1uiv(this.addr,e)}function Wv(s,e){s.uniform2uiv(this.addr,e)}function qv(s,e){s.uniform3uiv(this.addr,e)}function $v(s,e){s.uniform4uiv(this.addr,e)}function Xv(s,e,t){const n=this.cache,i=e.length,r=oa(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Bu,r[a])}function jv(s,e,t){const n=this.cache,i=e.length,r=oa(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Hu,r[a])}function Kv(s,e,t){const n=this.cache,i=e.length,r=oa(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Gu,r[a])}function Yv(s,e,t){const n=this.cache,i=e.length,r=oa(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||zu,r[a])}function Zv(s){switch(s){case 5126:return Lv;case 35664:return Dv;case 35665:return Nv;case 35666:return Uv;case 35674:return Ov;case 35675:return kv;case 35676:return Fv;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Wv;case 36295:return qv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Yv}}class Jv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}}class Qv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zv(t.type)}}class ex{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function ph(s,e){s.seq.push(e),s.map[e.id]=e}function tx(s,e,t){const n=s.name,i=n.length;for(ja.lastIndex=0;;){const r=ja.exec(n),a=ja.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){ph(t,l===void 0?new Jv(o,s,e):new Qv(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new ex(o),ph(t,u)),t=u}}}class Wr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);tx(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function mh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const nx=37297;let ix=0;function sx(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const gh=new Ve;function rx(s){Ze._getMatrix(gh,Ze.workingColorSpace,s);const e=`mat3( ${gh.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case Xr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _h(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+sx(s.getShaderSource(e),a)}else return i}function ax(s,e){const t=rx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ox(s,e){let t;switch(e){case Nf:t="Linear";break;case Uf:t="Reinhard";break;case Of:t="Cineon";break;case Jh:t="ACESFilmic";break;case Ff:t="AgX";break;case Bf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pr=new I;function cx(){Ze.getLuminanceCoefficients(Pr);const s=Pr.x.toFixed(4),e=Pr.y.toFixed(4),t=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function hx(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ux(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Us(s){return s!==""}function vh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(s){return s.replace(dx,px)}const fx=new Map;function px(s,e){let t=$e[e];if(t===void 0){const n=fx.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}const mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(s){return s.replace(mx,gx)}function gx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _x(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function vx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case os:case cs:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function yx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Zh:e="ENVMAP_BLENDING_MULTIPLY";break;case Lf:e="ENVMAP_BLENDING_MIX";break;case Df:e="ENVMAP_BLENDING_ADD";break}return e}function bx(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sx(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=_x(t),l=vx(t),h=xx(t),u=yx(t),d=bx(t),f=lx(t),g=hx(r),_=i.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?$e.tonemapping_pars_fragment:"",t.toneMapping!==ci?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,ax("linearToOutputTexel",t.outputColorSpace),cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),a=rc(a),a=vh(a,t),a=xh(a,t),o=rc(o),o=vh(o,t),o=xh(o,t),a=yh(a),o=yh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=S+m+a,v=S+p+o,R=mh(i,i.VERTEX_SHADER,b),C=mh(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,C),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(L){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(C).trim();let W=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,C);else{const X=_h(i,R,"vertex"),D=_h(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+X+`
`+D)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||B==="")&&(V=!1);V&&(L.diagnostics={runnable:W,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(R),i.deleteShader(C),P=new Wr(i,_),M=ux(i,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,nx)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ix++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let Mx=0;class Tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ex(e),t.set(e,n)),n}}class Ex{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}}function wx(s,e,t,n,i,r,a){const o=new Mc,c=new Tx,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,L,z,O){const B=z.fog,W=O.geometry,V=M.isMeshStandardMaterial?z.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),D=X&&X.mapping===ia?X.image.height:null,K=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ne=te!==void 0?te.length:0;let pe=0;W.morphAttributes.position!==void 0&&(pe=1),W.morphAttributes.normal!==void 0&&(pe=2),W.morphAttributes.color!==void 0&&(pe=3);let Ue,q,ie,me;if(K){const st=Mn[K];Ue=st.vertexShader,q=st.fragmentShader}else Ue=M.vertexShader,q=M.fragmentShader,c.update(M),ie=c.getVertexShaderID(M),me=c.getFragmentShaderID(M);const le=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),ze=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,De=!!M.map,J=!!M.matcap,Z=!!X,E=!!M.aoMap,Se=!!M.lightMap,Q=!!M.bumpMap,he=!!M.normalMap,ce=!!M.displacementMap,Ie=!!M.emissiveMap,de=!!M.metalnessMap,w=!!M.roughnessMap,y=M.anisotropy>0,F=M.clearcoat>0,j=M.dispersion>0,se=M.iridescence>0,Y=M.sheen>0,Re=M.transmission>0,ge=y&&!!M.anisotropyMap,Me=F&&!!M.clearcoatMap,je=F&&!!M.clearcoatNormalMap,oe=F&&!!M.clearcoatRoughnessMap,we=se&&!!M.iridescenceMap,Oe=se&&!!M.iridescenceThicknessMap,ke=Y&&!!M.sheenColorMap,Ae=Y&&!!M.sheenRoughnessMap,Ye=!!M.specularMap,qe=!!M.specularColorMap,ht=!!M.specularIntensityMap,N=Re&&!!M.transmissionMap,_e=Re&&!!M.thicknessMap,$=!!M.gradientMap,ee=!!M.alphaMap,ye=M.alphaTest>0,xe=!!M.alphaHash,Ge=!!M.extensions;let xt=ci;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(xt=s.toneMapping);const Ot={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:Ue,fragmentShader:q,defines:M.defines,customVertexShaderID:ie,customFragmentShaderID:me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:ze,instancingColor:ze&&O.instanceColor!==null,instancingMorph:ze&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Xt,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:J,envMap:Z,envMapMode:Z&&X.mapping,envMapCubeUVHeight:D,aoMap:E,lightMap:Se,bumpMap:Q,normalMap:he,displacementMap:d&&ce,emissiveMap:Ie,normalMapObjectSpace:he&&M.normalMapType===qf,normalMapTangentSpace:he&&M.normalMapType===uu,metalnessMap:de,roughnessMap:w,anisotropy:y,anisotropyMap:ge,clearcoat:F,clearcoatMap:Me,clearcoatNormalMap:je,clearcoatRoughnessMap:oe,dispersion:j,iridescence:se,iridescenceMap:we,iridescenceThicknessMap:Oe,sheen:Y,sheenColorMap:ke,sheenRoughnessMap:Ae,specularMap:Ye,specularColorMap:qe,specularIntensityMap:ht,transmission:Re,transmissionMap:N,thicknessMap:_e,gradientMap:$,opaque:M.transparent===!1&&M.blending===ns&&M.alphaToCoverage===!1,alphaMap:ee,alphaTest:ye,alphaHash:xe,combine:M.combine,mapUv:De&&_(M.map.channel),aoMapUv:E&&_(M.aoMap.channel),lightMapUv:Se&&_(M.lightMap.channel),bumpMapUv:Q&&_(M.bumpMap.channel),normalMapUv:he&&_(M.normalMap.channel),displacementMapUv:ce&&_(M.displacementMap.channel),emissiveMapUv:Ie&&_(M.emissiveMap.channel),metalnessMapUv:de&&_(M.metalnessMap.channel),roughnessMapUv:w&&_(M.roughnessMap.channel),anisotropyMapUv:ge&&_(M.anisotropyMap.channel),clearcoatMapUv:Me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:je&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&_(M.sheenRoughnessMap.channel),specularMapUv:Ye&&_(M.specularMap.channel),specularColorMapUv:qe&&_(M.specularColorMap.channel),specularIntensityMapUv:ht&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:_e&&_(M.thicknessMap.channel),alphaMapUv:ee&&_(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(he||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(De||ee),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:pe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:Ie&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===zt,flipSided:M.side===Qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)x.push(L),x.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(S(x,M),b(x,M),x.push(s.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function S(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const x=g[M.type];let L;if(x){const z=Mn[x];L=kp.clone(z.uniforms)}else L=M.uniforms;return L}function R(M,x){let L;for(let z=0,O=h.length;z<O;z++){const B=h[z];if(B.cacheKey===x){L=B,++L.usedTimes;break}}return L===void 0&&(L=new Sx(s,x,M,r),h.push(L)),L}function C(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:P}}function Ax(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Cx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Cx),n.length>1&&n.sort(d||Sh),i.length>1&&i.sort(d||Sh)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Rx(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Mh,s.set(n,[a])):i>=r.length?(a=new Mh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Px(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Ix(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Lx=0;function Dx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Nx(s){const e=new Px,t=Ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new He,a=new He;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,b=0,v=0,R=0,C=0,A=0;l.sort(Dx);for(let M=0,x=l.length;M<x;M++){const L=l[M],z=L.color,O=L.intensity,B=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*O,u+=z.g*O,d+=z.b*O;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],O);A++}else if(L.isDirectionalLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,D=t.get(L);D.shadowIntensity=X.intensity,D.shadowBias=X.bias,D.shadowNormalBias=X.normalBias,D.shadowRadius=X.radius,D.shadowMapSize=X.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=V,f++}else if(L.isSpotLight){const V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(z).multiplyScalar(O),V.distance=B,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[_]=V;const X=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,X.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=X.matrix,L.castShadow){const D=t.get(L);D.shadowIntensity=X.intensity,D.shadowBias=X.bias,D.shadowNormalBias=X.normalBias,D.shadowRadius=X.radius,D.shadowMapSize=X.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=W,v++}_++}else if(L.isRectAreaLight){const V=e.get(L);V.color.copy(z).multiplyScalar(O),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=V,m++}else if(L.isPointLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const X=L.shadow,D=t.get(L);D.shadowIntensity=X.intensity,D.shadowBias=X.bias,D.shadowNormalBias=X.normalBias,D.shadowRadius=X.radius,D.shadowMapSize=X.mapSize,D.shadowCameraNear=X.camera.near,D.shadowCameraFar=X.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=V,g++}else if(L.isHemisphereLight){const V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(O),V.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==R||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=R,P.numLightProbes=A,n.version=Lx++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const b=l[p];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Th(s){const e=new Nx(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ux(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Th(s),e.set(i,[o])):r>=a.length?(o=new Th(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fx(s,e,t){let n=new wc;const i=new re,r=new re,a=new tt,o=new Dm({depthPacking:Wf}),c=new Nm,l={},h=t.maxTextureSize,u={[Wn]:Qt,[Qt]:Wn,[zt]:zt},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Ox,fragmentShader:kx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let p=this.type;this.render=function(C,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const M=s.getRenderTarget(),x=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),z=s.state;z.setBlending(oi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=p!==Bn&&this.type===Bn,B=p===Bn&&this.type!==Bn;for(let W=0,V=C.length;W<V;W++){const X=C[W],D=X.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const K=D.getFrameExtents();if(i.multiply(K),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,D.mapSize.y=r.y)),D.map===null||O===!0||B===!0){const ne=this.type!==Bn?{minFilter:$t,magFilter:$t}:{};D.map!==null&&D.map.dispose(),D.map=new Pi(i.x,i.y,ne),D.map.texture.name=X.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const te=D.getViewportCount();for(let ne=0;ne<te;ne++){const pe=D.getViewport(ne);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),z.viewport(a),D.updateMatrices(X,ne),n=D.getFrustum(),v(A,P,D.camera,X,this.type)}D.isPointLightShadow!==!0&&this.type===Bn&&S(D,P),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,x,L)};function S(C,A){const P=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Pi(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(A,null,P,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(A,null,P,f,_,null)}function b(C,A,P,M){let x=null;const L=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)x=L;else if(x=P.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=x.uuid,O=A.uuid;let B=l[z];B===void 0&&(B={},l[z]=B);let W=B[O];W===void 0&&(W=x.clone(),B[O]=W,A.addEventListener("dispose",R)),x=W}if(x.visible=A.visible,x.wireframe=A.wireframe,M===Bn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const z=s.properties.get(x);z.light=P}return x}function v(C,A,P,M,x){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Bn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const O=e.update(C),B=C.material;if(Array.isArray(B)){const W=O.groups;for(let V=0,X=W.length;V<X;V++){const D=W[V],K=B[D.materialIndex];if(K&&K.visible){const te=b(C,K,M,x);C.onBeforeShadow(s,C,A,P,O,te,D),s.renderBufferDirect(P,null,O,te,C,D),C.onAfterShadow(s,C,A,P,O,te,D)}}}else if(B.visible){const W=b(C,B,M,x);C.onBeforeShadow(s,C,A,P,O,W,null),s.renderBufferDirect(P,null,O,W,C,null),C.onAfterShadow(s,C,A,P,O,W,null)}}const z=C.children;for(let O=0,B=z.length;O<B;O++)v(z[O],A,P,M,x)}function R(C){C.target.removeEventListener("dispose",R);for(const P in l){const M=l[P],x=C.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Bx={[po]:mo,[go]:xo,[_o]:yo,[as]:vo,[mo]:po,[xo]:go,[yo]:_o,[vo]:as};function zx(s,e){function t(){let N=!1;const _e=new tt;let $=null;const ee=new tt(0,0,0,0);return{setMask:function(ye){$!==ye&&!N&&(s.colorMask(ye,ye,ye,ye),$=ye)},setLocked:function(ye){N=ye},setClear:function(ye,xe,Ge,xt,Ot){Ot===!0&&(ye*=xt,xe*=xt,Ge*=xt),_e.set(ye,xe,Ge,xt),ee.equals(_e)===!1&&(s.clearColor(ye,xe,Ge,xt),ee.copy(_e))},reset:function(){N=!1,$=null,ee.set(-1,0,0,0)}}}function n(){let N=!1,_e=!1,$=null,ee=null,ye=null;return{setReversed:function(xe){if(_e!==xe){const Ge=e.get("EXT_clip_control");_e?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const xt=ye;ye=null,this.setClear(xt)}_e=xe},getReversed:function(){return _e},setTest:function(xe){xe?le(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(xe){$!==xe&&!N&&(s.depthMask(xe),$=xe)},setFunc:function(xe){if(_e&&(xe=Bx[xe]),ee!==xe){switch(xe){case po:s.depthFunc(s.NEVER);break;case mo:s.depthFunc(s.ALWAYS);break;case go:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case vo:s.depthFunc(s.GEQUAL);break;case xo:s.depthFunc(s.GREATER);break;case yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ee=xe}},setLocked:function(xe){N=xe},setClear:function(xe){ye!==xe&&(_e&&(xe=1-xe),s.clearDepth(xe),ye=xe)},reset:function(){N=!1,$=null,ee=null,ye=null,_e=!1}}}function i(){let N=!1,_e=null,$=null,ee=null,ye=null,xe=null,Ge=null,xt=null,Ot=null;return{setTest:function(st){N||(st?le(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(st){_e!==st&&!N&&(s.stencilMask(st),_e=st)},setFunc:function(st,fn,Ln){($!==st||ee!==fn||ye!==Ln)&&(s.stencilFunc(st,fn,Ln),$=st,ee=fn,ye=Ln)},setOp:function(st,fn,Ln){(xe!==st||Ge!==fn||xt!==Ln)&&(s.stencilOp(st,fn,Ln),xe=st,Ge=fn,xt=Ln)},setLocked:function(st){N=st},setClear:function(st){Ot!==st&&(s.clearStencil(st),Ot=st)},reset:function(){N=!1,_e=null,$=null,ee=null,ye=null,xe=null,Ge=null,xt=null,Ot=null}}}const r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,b=null,v=null,R=null,C=null,A=new Pe(0,0,0),P=0,M=!1,x=null,L=null,z=null,O=null,B=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,X=0;const D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(D)[1]),V=X>=1):D.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),V=X>=2);let K=null,te={};const ne=s.getParameter(s.SCISSOR_BOX),pe=s.getParameter(s.VIEWPORT),Ue=new tt().fromArray(ne),q=new tt().fromArray(pe);function ie(N,_e,$,ee){const ye=new Uint8Array(4),xe=s.createTexture();s.bindTexture(N,xe),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<$;Ge++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(_e+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return xe}const me={};me[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),me[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),me[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(s.DEPTH_TEST),a.setFunc(as),Q(!1),he(tl),le(s.CULL_FACE),E(oi);function le(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ee(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function ze(N,_e){return u[N]!==_e?(s.bindFramebuffer(N,_e),u[N]=_e,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=_e),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function be(N,_e){let $=f,ee=!1;if(N){$=d.get(_e),$===void 0&&($=[],d.set(_e,$));const ye=N.textures;if($.length!==ye.length||$[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Ge=ye.length;xe<Ge;xe++)$[xe]=s.COLOR_ATTACHMENT0+xe;$.length=ye.length,ee=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,ee=!0);ee&&s.drawBuffers($)}function De(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const J={[wi]:s.FUNC_ADD,[mf]:s.FUNC_SUBTRACT,[gf]:s.FUNC_REVERSE_SUBTRACT};J[_f]=s.MIN,J[vf]=s.MAX;const Z={[xf]:s.ZERO,[yf]:s.ONE,[bf]:s.SRC_COLOR,[uo]:s.SRC_ALPHA,[Af]:s.SRC_ALPHA_SATURATE,[Ef]:s.DST_COLOR,[Mf]:s.DST_ALPHA,[Sf]:s.ONE_MINUS_SRC_COLOR,[fo]:s.ONE_MINUS_SRC_ALPHA,[wf]:s.ONE_MINUS_DST_COLOR,[Tf]:s.ONE_MINUS_DST_ALPHA,[Cf]:s.CONSTANT_COLOR,[Rf]:s.ONE_MINUS_CONSTANT_COLOR,[Pf]:s.CONSTANT_ALPHA,[If]:s.ONE_MINUS_CONSTANT_ALPHA};function E(N,_e,$,ee,ye,xe,Ge,xt,Ot,st){if(N===oi){_===!0&&(Ee(s.BLEND),_=!1);return}if(_===!1&&(le(s.BLEND),_=!0),N!==pf){if(N!==m||st!==M){if((p!==wi||v!==wi)&&(s.blendEquation(s.FUNC_ADD),p=wi,v=wi),st)switch(N){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nl:s.blendFunc(s.ONE,s.ONE);break;case il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,b=null,R=null,C=null,A.set(0,0,0),P=0,m=N,M=st}return}ye=ye||_e,xe=xe||$,Ge=Ge||ee,(_e!==p||ye!==v)&&(s.blendEquationSeparate(J[_e],J[ye]),p=_e,v=ye),($!==S||ee!==b||xe!==R||Ge!==C)&&(s.blendFuncSeparate(Z[$],Z[ee],Z[xe],Z[Ge]),S=$,b=ee,R=xe,C=Ge),(xt.equals(A)===!1||Ot!==P)&&(s.blendColor(xt.r,xt.g,xt.b,Ot),A.copy(xt),P=Ot),m=N,M=!1}function Se(N,_e){N.side===zt?Ee(s.CULL_FACE):le(s.CULL_FACE);let $=N.side===Qt;_e&&($=!$),Q($),N.blending===ns&&N.transparent===!1?E(oi):E(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ee=N.stencilWrite;o.setTest(ee),ee&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){x!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),x=N)}function he(N){N!==df?(le(s.CULL_FACE),N!==L&&(N===tl?s.cullFace(s.BACK):N===ff?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),L=N}function ce(N){N!==z&&(V&&s.lineWidth(N),z=N)}function Ie(N,_e,$){N?(le(s.POLYGON_OFFSET_FILL),(O!==_e||B!==$)&&(s.polygonOffset(_e,$),O=_e,B=$)):Ee(s.POLYGON_OFFSET_FILL)}function de(N){N?le(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function w(N){N===void 0&&(N=s.TEXTURE0+W-1),K!==N&&(s.activeTexture(N),K=N)}function y(N,_e,$){$===void 0&&(K===null?$=s.TEXTURE0+W-1:$=K);let ee=te[$];ee===void 0&&(ee={type:void 0,texture:void 0},te[$]=ee),(ee.type!==N||ee.texture!==_e)&&(K!==$&&(s.activeTexture($),K=$),s.bindTexture(N,_e||me[N]),ee.type=N,ee.texture=_e)}function F(){const N=te[K];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function je(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(N){Ue.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Ue.copy(N))}function Ae(N){q.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function Ye(N,_e){let $=l.get(_e);$===void 0&&($=new WeakMap,l.set(_e,$));let ee=$.get(N);ee===void 0&&(ee=s.getUniformBlockIndex(_e,N.name),$.set(N,ee))}function qe(N,_e){const ee=l.get(_e).get(N);c.get(_e)!==ee&&(s.uniformBlockBinding(_e,ee,N.__bindingPointIndex),c.set(_e,ee))}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,te={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,b=null,v=null,R=null,C=null,A=new Pe(0,0,0),P=0,M=!1,x=null,L=null,z=null,O=null,B=null,Ue.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ee,bindFramebuffer:ze,drawBuffers:be,useProgram:De,setBlending:E,setMaterial:Se,setFlipSided:Q,setCullFace:he,setLineWidth:ce,setPolygonOffset:Ie,setScissorTest:de,activeTexture:w,bindTexture:y,unbindTexture:F,compressedTexImage2D:j,compressedTexImage3D:se,texImage2D:we,texImage3D:Oe,updateUBOMapping:Ye,uniformBlockBinding:qe,texStorage2D:je,texStorage3D:oe,texSubImage2D:Y,texSubImage3D:Re,compressedTexSubImage2D:ge,compressedTexSubImage3D:Me,scissor:ke,viewport:Ae,reset:ht}}function Hx(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):qs("canvas")}function _(w,y,F){let j=1;const se=de(w);if((se.width>F||se.height>F)&&(j=F/Math.max(se.width,se.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Y=Math.floor(j*se.width),Re=Math.floor(j*se.height);u===void 0&&(u=g(Y,Re));const ge=y?g(Y,Re):u;return ge.width=Y,ge.height=Re,ge.getContext("2d").drawImage(w,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Y+"x"+Re+")."),ge}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){s.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(w,y,F,j,se=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=y;if(y===s.RED&&(F===s.FLOAT&&(Y=s.R32F),F===s.HALF_FLOAT&&(Y=s.R16F),F===s.UNSIGNED_BYTE&&(Y=s.R8)),y===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.R8UI),F===s.UNSIGNED_SHORT&&(Y=s.R16UI),F===s.UNSIGNED_INT&&(Y=s.R32UI),F===s.BYTE&&(Y=s.R8I),F===s.SHORT&&(Y=s.R16I),F===s.INT&&(Y=s.R32I)),y===s.RG&&(F===s.FLOAT&&(Y=s.RG32F),F===s.HALF_FLOAT&&(Y=s.RG16F),F===s.UNSIGNED_BYTE&&(Y=s.RG8)),y===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RG8UI),F===s.UNSIGNED_SHORT&&(Y=s.RG16UI),F===s.UNSIGNED_INT&&(Y=s.RG32UI),F===s.BYTE&&(Y=s.RG8I),F===s.SHORT&&(Y=s.RG16I),F===s.INT&&(Y=s.RG32I)),y===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),F===s.UNSIGNED_INT&&(Y=s.RGB32UI),F===s.BYTE&&(Y=s.RGB8I),F===s.SHORT&&(Y=s.RGB16I),F===s.INT&&(Y=s.RGB32I)),y===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),F===s.UNSIGNED_INT&&(Y=s.RGBA32UI),F===s.BYTE&&(Y=s.RGBA8I),F===s.SHORT&&(Y=s.RGBA16I),F===s.INT&&(Y=s.RGBA32I)),y===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),y===s.RGBA){const Re=se?Xr:Ze.getTransfer(j);F===s.FLOAT&&(Y=s.RGBA32F),F===s.HALF_FLOAT&&(Y=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Y=Re===ot?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(w,y){let F;return w?y===null||y===Ri||y===hs?F=s.DEPTH24_STENCIL8:y===yn?F=s.DEPTH32F_STENCIL8:y===Gs&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ri||y===hs?F=s.DEPTH_COMPONENT24:y===yn?F=s.DEPTH_COMPONENT32F:y===Gs&&(F=s.DEPTH_COMPONENT16),F}function R(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==$t&&w.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function C(w){const y=w.target;y.removeEventListener("dispose",C),P(y),y.isVideoTexture&&h.delete(y)}function A(w){const y=w.target;y.removeEventListener("dispose",A),x(y)}function P(w){const y=n.get(w);if(y.__webglInit===void 0)return;const F=w.source,j=d.get(F);if(j){const se=j[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(w),Object.keys(j).length===0&&d.delete(F)}n.remove(w)}function M(w){const y=n.get(w);s.deleteTexture(y.__webglTexture);const F=w.source,j=d.get(F);delete j[y.__cacheKey],a.memory.textures--}function x(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let se=0;se<y.__webglFramebuffer[j].length;se++)s.deleteFramebuffer(y.__webglFramebuffer[j][se]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const F=w.textures;for(let j=0,se=F.length;j<se;j++){const Y=n.get(F[j]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[j])}n.remove(w)}let L=0;function z(){L=0}function O(){const w=L;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),L+=1,w}function B(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function W(w,y){const F=n.get(w);if(w.isVideoTexture&&ce(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){const j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,w,y);return}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+y)}function V(w,y){const F=n.get(w);if(w.version>0&&F.__version!==w.version){q(F,w,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+y)}function X(w,y){const F=n.get(w);if(w.version>0&&F.__version!==w.version){q(F,w,y);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+y)}function D(w,y){const F=n.get(w);if(w.version>0&&F.__version!==w.version){ie(F,w,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+y)}const K={[ls]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[$r]:s.MIRRORED_REPEAT},te={[$t]:s.NEAREST,[eu]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Fr]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},ne={[$f]:s.NEVER,[Jf]:s.ALWAYS,[Xf]:s.LESS,[du]:s.LEQUAL,[jf]:s.EQUAL,[Zf]:s.GEQUAL,[Kf]:s.GREATER,[Yf]:s.NOTEQUAL};function pe(w,y){if(y.type===yn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===sn||y.magFilter===Fr||y.magFilter===Ns||y.magFilter===Hn||y.minFilter===sn||y.minFilter===Fr||y.minFilter===Ns||y.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,K[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,K[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,K[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,te[y.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,te[y.minFilter]),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$t||y.minFilter!==Ns&&y.minFilter!==Hn||y.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ue(w,y){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",C));const j=y.source;let se=d.get(j);se===void 0&&(se={},d.set(j,se));const Y=B(y);if(Y!==w.__cacheKey){se[Y]===void 0&&(se[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),se[Y].usedTimes++;const Re=se[w.__cacheKey];Re!==void 0&&(se[w.__cacheKey].usedTimes--,Re.usedTimes===0&&M(y)),w.__cacheKey=Y,w.__webglTexture=se[Y].texture}return F}function q(w,y,F){let j=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=s.TEXTURE_3D);const se=Ue(w,y),Y=y.source;t.bindTexture(j,w.__webglTexture,s.TEXTURE0+F);const Re=n.get(Y);if(Y.version!==Re.__version||se===!0){t.activeTexture(s.TEXTURE0+F);const ge=Ze.getPrimaries(Ze.workingColorSpace),Me=y.colorSpace===ii?null:Ze.getPrimaries(y.colorSpace),je=y.colorSpace===ii||ge===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let oe=_(y.image,!1,i.maxTextureSize);oe=Ie(y,oe);const we=r.convert(y.format,y.colorSpace),Oe=r.convert(y.type);let ke=b(y.internalFormat,we,Oe,y.colorSpace,y.isVideoTexture);pe(j,y);let Ae;const Ye=y.mipmaps,qe=y.isVideoTexture!==!0,ht=Re.__version===void 0||se===!0,N=Y.dataReady,_e=R(y,oe);if(y.isDepthTexture)ke=v(y.format===us,y.type),ht&&(qe?t.texStorage2D(s.TEXTURE_2D,1,ke,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,ke,oe.width,oe.height,0,we,Oe,null));else if(y.isDataTexture)if(Ye.length>0){qe&&ht&&t.texStorage2D(s.TEXTURE_2D,_e,ke,Ye[0].width,Ye[0].height);for(let $=0,ee=Ye.length;$<ee;$++)Ae=Ye[$],qe?N&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ae.width,Ae.height,we,Oe,Ae.data):t.texImage2D(s.TEXTURE_2D,$,ke,Ae.width,Ae.height,0,we,Oe,Ae.data);y.generateMipmaps=!1}else qe?(ht&&t.texStorage2D(s.TEXTURE_2D,_e,ke,oe.width,oe.height),N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe.width,oe.height,we,Oe,oe.data)):t.texImage2D(s.TEXTURE_2D,0,ke,oe.width,oe.height,0,we,Oe,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){qe&&ht&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,ke,Ye[0].width,Ye[0].height,oe.depth);for(let $=0,ee=Ye.length;$<ee;$++)if(Ae=Ye[$],y.format!==un)if(we!==null)if(qe){if(N)if(y.layerUpdates.size>0){const ye=eh(Ae.width,Ae.height,y.format,y.type);for(const xe of y.layerUpdates){const Ge=Ae.data.subarray(xe*ye/Ae.data.BYTES_PER_ELEMENT,(xe+1)*ye/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,xe,Ae.width,Ae.height,1,we,Ge)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,oe.depth,we,Ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,ke,Ae.width,Ae.height,oe.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,oe.depth,we,Oe,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,$,ke,Ae.width,Ae.height,oe.depth,0,we,Oe,Ae.data)}else{qe&&ht&&t.texStorage2D(s.TEXTURE_2D,_e,ke,Ye[0].width,Ye[0].height);for(let $=0,ee=Ye.length;$<ee;$++)Ae=Ye[$],y.format!==un?we!==null?qe?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Ae.width,Ae.height,we,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,$,ke,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?N&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ae.width,Ae.height,we,Oe,Ae.data):t.texImage2D(s.TEXTURE_2D,$,ke,Ae.width,Ae.height,0,we,Oe,Ae.data)}else if(y.isDataArrayTexture)if(qe){if(ht&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,ke,oe.width,oe.height,oe.depth),N)if(y.layerUpdates.size>0){const $=eh(oe.width,oe.height,y.format,y.type);for(const ee of y.layerUpdates){const ye=oe.data.subarray(ee*$/oe.data.BYTES_PER_ELEMENT,(ee+1)*$/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,we,Oe,ye)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,Oe,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,oe.width,oe.height,oe.depth,0,we,Oe,oe.data);else if(y.isData3DTexture)qe?(ht&&t.texStorage3D(s.TEXTURE_3D,_e,ke,oe.width,oe.height,oe.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,Oe,oe.data)):t.texImage3D(s.TEXTURE_3D,0,ke,oe.width,oe.height,oe.depth,0,we,Oe,oe.data);else if(y.isFramebufferTexture){if(ht)if(qe)t.texStorage2D(s.TEXTURE_2D,_e,ke,oe.width,oe.height);else{let $=oe.width,ee=oe.height;for(let ye=0;ye<_e;ye++)t.texImage2D(s.TEXTURE_2D,ye,ke,$,ee,0,we,Oe,null),$>>=1,ee>>=1}}else if(Ye.length>0){if(qe&&ht){const $=de(Ye[0]);t.texStorage2D(s.TEXTURE_2D,_e,ke,$.width,$.height)}for(let $=0,ee=Ye.length;$<ee;$++)Ae=Ye[$],qe?N&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,we,Oe,Ae):t.texImage2D(s.TEXTURE_2D,$,ke,we,Oe,Ae);y.generateMipmaps=!1}else if(qe){if(ht){const $=de(oe);t.texStorage2D(s.TEXTURE_2D,_e,ke,$.width,$.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,Oe,oe)}else t.texImage2D(s.TEXTURE_2D,0,ke,we,Oe,oe);m(y)&&p(j),Re.__version=Y.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ie(w,y,F){if(y.image.length!==6)return;const j=Ue(w,y),se=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+F);const Y=n.get(se);if(se.version!==Y.__version||j===!0){t.activeTexture(s.TEXTURE0+F);const Re=Ze.getPrimaries(Ze.workingColorSpace),ge=y.colorSpace===ii?null:Ze.getPrimaries(y.colorSpace),Me=y.colorSpace===ii||Re===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const je=y.isCompressedTexture||y.image[0].isCompressedTexture,oe=y.image[0]&&y.image[0].isDataTexture,we=[];for(let ee=0;ee<6;ee++)!je&&!oe?we[ee]=_(y.image[ee],!0,i.maxCubemapSize):we[ee]=oe?y.image[ee].image:y.image[ee],we[ee]=Ie(y,we[ee]);const Oe=we[0],ke=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type),Ye=b(y.internalFormat,ke,Ae,y.colorSpace),qe=y.isVideoTexture!==!0,ht=Y.__version===void 0||j===!0,N=se.dataReady;let _e=R(y,Oe);pe(s.TEXTURE_CUBE_MAP,y);let $;if(je){qe&&ht&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,Ye,Oe.width,Oe.height);for(let ee=0;ee<6;ee++){$=we[ee].mipmaps;for(let ye=0;ye<$.length;ye++){const xe=$[ye];y.format!==un?ke!==null?qe?N&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,xe.width,xe.height,ke,xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,Ye,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,xe.width,xe.height,ke,Ae,xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,Ye,xe.width,xe.height,0,ke,Ae,xe.data)}}}else{if($=y.mipmaps,qe&&ht){$.length>0&&_e++;const ee=de(we[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,Ye,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,we[ee].width,we[ee].height,ke,Ae,we[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,we[ee].width,we[ee].height,0,ke,Ae,we[ee].data);for(let ye=0;ye<$.length;ye++){const Ge=$[ye].image[ee].image;qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,Ge.width,Ge.height,ke,Ae,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,Ye,Ge.width,Ge.height,0,ke,Ae,Ge.data)}}else{qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,Ae,we[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,ke,Ae,we[ee]);for(let ye=0;ye<$.length;ye++){const xe=$[ye];qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,ke,Ae,xe.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,Ye,ke,Ae,xe.image[ee])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),Y.__version=se.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function me(w,y,F,j,se,Y){const Re=r.convert(F.format,F.colorSpace),ge=r.convert(F.type),Me=b(F.internalFormat,Re,ge,F.colorSpace),je=n.get(y),oe=n.get(F);if(oe.__renderTarget=y,!je.__hasExternalTextures){const we=Math.max(1,y.width>>Y),Oe=Math.max(1,y.height>>Y);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,Y,Me,we,Oe,y.depth,0,Re,ge,null):t.texImage2D(se,Y,Me,we,Oe,0,Re,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),he(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,se,oe.__webglTexture,0,Q(y)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,se,oe.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(w,y,F){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer){const j=y.depthTexture,se=j&&j.isDepthTexture?j.type:null,Y=v(y.stencilBuffer,se),Re=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=Q(y);he(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,Y,y.width,y.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,Y,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Y,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,w)}else{const j=y.textures;for(let se=0;se<j.length;se++){const Y=j[se],Re=r.convert(Y.format,Y.colorSpace),ge=r.convert(Y.type),Me=b(Y.internalFormat,Re,ge,Y.colorSpace),je=Q(y);F&&he(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,je,Me,y.width,y.height):he(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je,Me,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Me,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);const se=j.__webglTexture,Y=Q(y);if(y.depthTexture.format===is)he(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(y.depthTexture.format===us)he(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ze(w){const y=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const j=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",se)};j.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=j}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ee(y.__webglFramebuffer,w)}else if(F){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=s.createRenderbuffer(),le(y.__webglDepthbuffer[j],w,!1);else{const se=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),le(y.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function be(w,y,F){const j=n.get(w);y!==void 0&&me(j.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&ze(w)}function De(w){const y=w.texture,F=n.get(w),j=n.get(y);w.addEventListener("dispose",A);const se=w.textures,Y=w.isWebGLCubeRenderTarget===!0,Re=se.length>1;if(Re||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=y.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[ge]=[];for(let Me=0;Me<y.mipmaps.length;Me++)F.__webglFramebuffer[ge][Me]=s.createFramebuffer()}else F.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let ge=0;ge<y.mipmaps.length;ge++)F.__webglFramebuffer[ge]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Re)for(let ge=0,Me=se.length;ge<Me;ge++){const je=n.get(se[ge]);je.__webglTexture===void 0&&(je.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&he(w)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ge=0;ge<se.length;ge++){const Me=se[ge];F.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ge]);const je=r.convert(Me.format,Me.colorSpace),oe=r.convert(Me.type),we=b(Me.internalFormat,je,oe,Me.colorSpace,w.isXRRenderTarget===!0),Oe=Q(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,we,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,F.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),le(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),pe(s.TEXTURE_CUBE_MAP,y);for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0)for(let Me=0;Me<y.mipmaps.length;Me++)me(F.__webglFramebuffer[ge][Me],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else me(F.__webglFramebuffer[ge],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(y)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ge=0,Me=se.length;ge<Me;ge++){const je=se[ge],oe=n.get(je);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture),pe(s.TEXTURE_2D,je),me(F.__webglFramebuffer,w,je,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,0),m(je)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),pe(ge,y),y.mipmaps&&y.mipmaps.length>0)for(let Me=0;Me<y.mipmaps.length;Me++)me(F.__webglFramebuffer[Me],w,y,s.COLOR_ATTACHMENT0,ge,Me);else me(F.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,ge,0);m(y)&&p(ge),t.unbindTexture()}w.depthBuffer&&ze(w)}function J(w){const y=w.textures;for(let F=0,j=y.length;F<j;F++){const se=y[F];if(m(se)){const Y=S(w),Re=n.get(se).__webglTexture;t.bindTexture(Y,Re),p(Y),t.unbindTexture()}}}const Z=[],E=[];function Se(w){if(w.samples>0){if(he(w)===!1){const y=w.textures,F=w.width,j=w.height;let se=s.COLOR_BUFFER_BIT;const Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(w),ge=y.length>1;if(ge)for(let Me=0;Me<y.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Me=0;Me<y.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Me]);const je=n.get(y[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,je,0)}s.blitFramebuffer(0,0,F,j,0,0,F,j,se,s.NEAREST),c===!0&&(Z.length=0,E.length=0,Z.push(s.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Z.push(Y),E.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,E)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<y.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Me]);const je=n.get(y[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Q(w){return Math.min(i.maxSamples,w.samples)}function he(w){const y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ce(w){const y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function Ie(w,y){const F=w.colorSpace,j=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Xt&&F!==ii&&(Ze.getTransfer(F)===ot?(j!==un||se!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function de(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=D,this.rebindTextures=be,this.setupRenderTarget=De,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=me,this.useMultisampledRTT=he}function Gx(s,e){function t(n,i=ii){let r;const a=Ze.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return s.BYTE;if(n===nu)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===pc)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Ys)return s.HALF_FLOAT;if(n===su)return s.ALPHA;if(n===ru)return s.RGB;if(n===un)return s.RGBA;if(n===au)return s.LUMINANCE;if(n===ou)return s.LUMINANCE_ALPHA;if(n===is)return s.DEPTH_COMPONENT;if(n===us)return s.DEPTH_STENCIL;if(n===_c)return s.RED;if(n===vc)return s.RED_INTEGER;if(n===cu)return s.RG;if(n===xc)return s.RG_INTEGER;if(n===yc)return s.RGBA_INTEGER;if(n===Br||n===zr||n===Hr||n===Gr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===To||n===Eo||n===wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===Co)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Oo||n===ko||n===Fo||n===Bo||n===zo||n===Ho||n===Go||n===Vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vr||n===Wo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vr)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===$o||n===Xo||n===jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class qx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Lt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new hi({vertexShader:Vx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ue(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $x extends Di{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=new qx,m=t.getContextAttributes();let p=null,S=null;const b=[],v=[],R=new re;let C=null;const A=new qt;A.viewport=new tt;const P=new qt;P.viewport=new tt;const M=[A,P],x=new ng;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=b[q];return ie===void 0&&(ie=new Da,b[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=b[q];return ie===void 0&&(ie=new Da,b[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=b[q];return ie===void 0&&(ie=new Da,b[q]=ie),ie.getHandSpace()};function O(q){const ie=v.indexOf(q.inputSource);if(ie===-1)return;const me=b[ie];me!==void 0&&(me.update(q.inputSource,q.frame,l||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",W);for(let q=0;q<b.length;q++){const ie=v[q];ie!==null&&(v[q]=null,b[q].disconnect(ie))}L=null,z=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,S=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,le=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?us:is,le=m.stencil?hs:Ri);const ze={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Pi(d.textureWidth,d.textureHeight,{format:un,type:qn,depthTexture:new wu(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Pi(f.framebufferWidth,f.framebufferHeight,{format:un,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ue.setContext(i),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(q){for(let ie=0;ie<q.removed.length;ie++){const me=q.removed[ie],le=v.indexOf(me);le>=0&&(v[le]=null,b[le].disconnect(me))}for(let ie=0;ie<q.added.length;ie++){const me=q.added[ie];let le=v.indexOf(me);if(le===-1){for(let ze=0;ze<b.length;ze++)if(ze>=v.length){v.push(me),le=ze;break}else if(v[ze]===null){v[ze]=me,le=ze;break}if(le===-1)break}const Ee=b[le];Ee&&Ee.connect(me)}}const V=new I,X=new I;function D(q,ie,me){V.setFromMatrixPosition(ie.matrixWorld),X.setFromMatrixPosition(me.matrixWorld);const le=V.distanceTo(X),Ee=ie.projectionMatrix.elements,ze=me.projectionMatrix.elements,be=Ee[14]/(Ee[10]-1),De=Ee[14]/(Ee[10]+1),J=(Ee[9]+1)/Ee[5],Z=(Ee[9]-1)/Ee[5],E=(Ee[8]-1)/Ee[0],Se=(ze[8]+1)/ze[0],Q=be*E,he=be*Se,ce=le/(-E+Se),Ie=ce*-E;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ie),q.translateZ(ce),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ee[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const de=be+ce,w=De+ce,y=Q-Ie,F=he+(le-Ie),j=J*De/w*de,se=Z*De/w*de;q.projectionMatrix.makePerspective(y,F,j,se,de,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ie=q.near,me=q.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(me=_.depthFar)),x.near=P.near=A.near=ie,x.far=P.far=A.far=me,(L!==x.near||z!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,z=x.far),A.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,x.layers.mask=A.layers.mask|P.layers.mask;const le=q.parent,Ee=x.cameras;K(x,le);for(let ze=0;ze<Ee.length;ze++)K(Ee[ze],le);Ee.length===2?D(x,A,P):x.projectionMatrix.copy(A.projectionMatrix),te(q,x,le)};function te(q,ie,me){me===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ds*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let ne=null;function pe(q,ie){if(h=ie.getViewerPose(l||a),g=ie,h!==null){const me=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let le=!1;me.length!==x.cameras.length&&(x.cameras.length=0,le=!0);for(let be=0;be<me.length;be++){const De=me[be];let J=null;if(f!==null)J=f.getViewport(De);else{const E=u.getViewSubImage(d,De);J=E.viewport,be===0&&(e.setRenderTargetTextures(S,E.colorTexture,d.ignoreDepthValues?void 0:E.depthStencilTexture),e.setRenderTarget(S))}let Z=M[be];Z===void 0&&(Z=new qt,Z.layers.enable(be),Z.viewport=new tt,M[be]=Z),Z.matrix.fromArray(De.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(De.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(J.x,J.y,J.width,J.height),be===0&&(x.matrix.copy(Z.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),le===!0&&x.cameras.push(Z)}const Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const be=u.getDepthInformation(me[0]);be&&be.isValid&&be.texture&&_.init(e,be,i.renderState)}}for(let me=0;me<b.length;me++){const le=v[me],Ee=b[me];le!==null&&Ee!==void 0&&Ee.update(le,ie,l||a)}ne&&ne(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Ue=new Fu;Ue.setAnimationLoop(pe),this.setAnimationLoop=function(q){ne=q},this.dispose=function(){}}}const vi=new An,Xx=new He;function jx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),b=S.envMap,v=S.envMapRotation;b&&(m.envMap.value=b,vi.copy(v),vi.x*=-1,vi.y*=-1,vi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(vi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kx(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){const v=b.program;n.uniformBlockBinding(S,v)}function l(S,b){let v=i[S.id];v===void 0&&(g(S),v=h(S),i[S.id]=v,S.addEventListener("dispose",m));const R=b.program;n.updateUBOMapping(S,R);const C=e.render.frame;r[S.id]!==C&&(d(S),r[S.id]=C)}function h(S){const b=u();S.__bindingPointIndex=b;const v=s.createBuffer(),R=S.__size,C=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const b=i[S.id],v=S.uniforms,R=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let C=0,A=v.length;C<A;C++){const P=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,x=P.length;M<x;M++){const L=P[M];if(f(L,C,M,R)===!0){const z=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let W=0;W<O.length;W++){const V=O[W],X=_(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,z+B,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,b,v,R){const C=S.value,A=b+"_"+v;if(R[A]===void 0)return typeof C=="number"||typeof C=="boolean"?R[A]=C:R[A]=C.clone(),!0;{const P=R[A];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return R[A]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(S){const b=S.uniforms;let v=0;const R=16;for(let A=0,P=b.length;A<P;A++){const M=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,L=M.length;x<L;x++){const z=M[x],O=Array.isArray(z.value)?z.value:[z.value];for(let B=0,W=O.length;B<W;B++){const V=O[B],X=_(V),D=v%R,K=D%X.boundary,te=D+K;v+=K,te!==0&&R-te<X.storage&&(v+=R-te),z.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=X.storage}}}const C=v%R;return C>0&&(v+=R-C),S.__size=v,S.__cache={},this}function _(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){const b=S.target;b.removeEventListener("dispose",m);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Yx{constructor(e={}){const{canvas:t=mp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=ci,this.toneMappingExposure=1;const v=this;let R=!1,C=0,A=0,P=null,M=-1,x=null;const L=new tt,z=new tt;let O=null;const B=new Pe(0);let W=0,V=t.width,X=t.height,D=1,K=null,te=null;const ne=new tt(0,0,V,X),pe=new tt(0,0,V,X);let Ue=!1;const q=new wc;let ie=!1,me=!1;this.transmissionResolutionScale=1;const le=new He,Ee=new He,ze=new I,be=new tt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function Z(){return P===null?D:1}let E=n;function Se(T,U){return t.getContext(T,U)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fc}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),E===null){const U="webgl2";if(E=Se(U,T),E===null)throw Se(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,he,ce,Ie,de,w,y,F,j,se,Y,Re,ge,Me,je,oe,we,Oe,ke,Ae,Ye,qe,ht,N;function _e(){Q=new av(E),Q.init(),qe=new Gx(E,Q),he=new Q_(E,Q,e,qe),ce=new zx(E,Q),he.reverseDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),Ie=new lv(E),de=new Ax,w=new Hx(E,Q,ce,de,he,qe,Ie),y=new tv(v),F=new rv(v),j=new mg(E),ht=new Z_(E,j),se=new ov(E,j,Ie,ht),Y=new uv(E,se,j,Ie),ke=new hv(E,he,w),oe=new ev(de),Re=new wx(v,y,F,Q,he,ht,oe),ge=new jx(v,de),Me=new Rx,je=new Ux(Q),Oe=new Y_(v,y,F,ce,Y,f,c),we=new Fx(v,Y,he),N=new Kx(E,Ie,he,ce),Ae=new J_(E,Q,Ie),Ye=new cv(E,Q,Ie),Ie.programs=Re.programs,v.capabilities=he,v.extensions=Q,v.properties=de,v.renderLists=Me,v.shadowMap=we,v.state=ce,v.info=Ie}_e();const $=new $x(v,E);this.xr=$,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(T){T!==void 0&&(D=T,this.setSize(V,X,!1))},this.getSize=function(T){return T.set(V,X)},this.setSize=function(T,U,H=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,X=U,t.width=Math.floor(T*D),t.height=Math.floor(U*D),H===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(V*D,X*D).floor()},this.setDrawingBufferSize=function(T,U,H){V=T,X=U,D=H,t.width=Math.floor(T*H),t.height=Math.floor(U*H),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(ne)},this.setViewport=function(T,U,H,G){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,U,H,G),ce.viewport(L.copy(ne).multiplyScalar(D).round())},this.getScissor=function(T){return T.copy(pe)},this.setScissor=function(T,U,H,G){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,U,H,G),ce.scissor(z.copy(pe).multiplyScalar(D).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){ce.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){te=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,H=!0){let G=0;if(T){let k=!1;if(P!==null){const ae=P.texture.format;k=ae===yc||ae===xc||ae===vc}if(k){const ae=P.texture.type,ve=ae===qn||ae===Ri||ae===Gs||ae===hs||ae===mc||ae===gc,Te=Oe.getClearColor(),Ce=Oe.getClearAlpha(),Fe=Te.r,Be=Te.g,Le=Te.b;ve?(g[0]=Fe,g[1]=Be,g[2]=Le,g[3]=Ce,E.clearBufferuiv(E.COLOR,0,g)):(_[0]=Fe,_[1]=Be,_[2]=Le,_[3]=Ce,E.clearBufferiv(E.COLOR,0,_))}else G|=E.COLOR_BUFFER_BIT}U&&(G|=E.DEPTH_BUFFER_BIT),H&&(G|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Oe.dispose(),Me.dispose(),je.dispose(),de.dispose(),y.dispose(),F.dispose(),Y.dispose(),ht.dispose(),N.dispose(),Re.dispose(),$.dispose(),$.removeEventListener("sessionstart",zc),$.removeEventListener("sessionend",Hc),ui.stop()};function ee(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=Ie.autoReset,U=we.enabled,H=we.autoUpdate,G=we.needsUpdate,k=we.type;_e(),Ie.autoReset=T,we.enabled=U,we.autoUpdate=H,we.needsUpdate=G,we.type=k}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){const U=T.target;U.removeEventListener("dispose",Ge),xt(U)}function xt(T){Ot(T),de.remove(T)}function Ot(T){const U=de.get(T).programs;U!==void 0&&(U.forEach(function(H){Re.releaseProgram(H)}),T.isShaderMaterial&&Re.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,H,G,k,ae){U===null&&(U=De);const ve=k.isMesh&&k.matrixWorld.determinant()<0,Te=Yu(T,U,H,G,k);ce.setMaterial(G,ve);let Ce=H.index,Fe=1;if(G.wireframe===!0){if(Ce=se.getWireframeAttribute(H),Ce===void 0)return;Fe=2}const Be=H.drawRange,Le=H.attributes.position;let Je=Be.start*Fe,nt=(Be.start+Be.count)*Fe;ae!==null&&(Je=Math.max(Je,ae.start*Fe),nt=Math.min(nt,(ae.start+ae.count)*Fe)),Ce!==null?(Je=Math.max(Je,0),nt=Math.min(nt,Ce.count)):Le!=null&&(Je=Math.max(Je,0),nt=Math.min(nt,Le.count));const St=nt-Je;if(St<0||St===1/0)return;ht.setup(k,G,Te,H,Ce);let yt,et=Ae;if(Ce!==null&&(yt=j.get(Ce),et=Ye,et.setIndex(yt)),k.isMesh)G.wireframe===!0?(ce.setLineWidth(G.wireframeLinewidth*Z()),et.setMode(E.LINES)):et.setMode(E.TRIANGLES);else if(k.isLine){let Ne=G.linewidth;Ne===void 0&&(Ne=1),ce.setLineWidth(Ne*Z()),k.isLineSegments?et.setMode(E.LINES):k.isLineLoop?et.setMode(E.LINE_LOOP):et.setMode(E.LINE_STRIP)}else k.isPoints?et.setMode(E.POINTS):k.isSprite&&et.setMode(E.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)bi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ne=k._multiDrawStarts,Dt=k._multiDrawCounts,it=k._multiDrawCount,pn=Ce?j.get(Ce).bytesPerElement:1,Ni=de.get(G).currentProgram.getUniforms();for(let en=0;en<it;en++)Ni.setValue(E,"_gl_DrawID",en),et.render(Ne[en]/pn,Dt[en])}else if(k.isInstancedMesh)et.renderInstances(Je,St,k.count);else if(H.isInstancedBufferGeometry){const Ne=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Dt=Math.min(H.instanceCount,Ne);et.renderInstances(Je,St,Dt)}else et.render(Je,St)};function st(T,U,H){T.transparent===!0&&T.side===zt&&T.forceSinglePass===!1?(T.side=Qt,T.needsUpdate=!0,Qs(T,U,H),T.side=Wn,T.needsUpdate=!0,Qs(T,U,H),T.side=zt):Qs(T,U,H)}this.compile=function(T,U,H=null){H===null&&(H=T),p=je.get(H),p.init(U),b.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==H&&T.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const G=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ae=k.material;if(ae)if(Array.isArray(ae))for(let ve=0;ve<ae.length;ve++){const Te=ae[ve];st(Te,H,k),G.add(Te)}else st(ae,H,k),G.add(ae)}),p=b.pop(),G},this.compileAsync=function(T,U,H=null){const G=this.compile(T,U,H);return new Promise(k=>{function ae(){if(G.forEach(function(ve){de.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){k(T);return}setTimeout(ae,10)}Q.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let fn=null;function Ln(T){fn&&fn(T)}function zc(){ui.stop()}function Hc(){ui.start()}const ui=new Fu;ui.setAnimationLoop(Ln),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(T){fn=T,$.setAnimationLoop(T),T===null?ui.stop():ui.start()},$.addEventListener("sessionstart",zc),$.addEventListener("sessionend",Hc),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(U),U=$.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,U,P),p=je.get(T,b.length),p.init(U),b.push(p),Ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ee),me=this.localClippingEnabled,ie=oe.init(this.clippingPlanes,me),m=Me.get(T,S.length),m.init(),S.push(m),$.enabled===!0&&$.isPresenting===!0){const ae=v.xr.getDepthSensingMesh();ae!==null&&ca(ae,U,-1/0,v.sortObjects)}ca(T,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(K,te),J=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,J&&Oe.addToRenderList(m,T),this.info.render.frame++,ie===!0&&oe.beginShadows();const H=p.state.shadowsArray;we.render(H,T,U),ie===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,k=m.transmissive;if(p.setupLights(),U.isArrayCamera){const ae=U.cameras;if(k.length>0)for(let ve=0,Te=ae.length;ve<Te;ve++){const Ce=ae[ve];Vc(G,k,T,Ce)}J&&Oe.render(T);for(let ve=0,Te=ae.length;ve<Te;ve++){const Ce=ae[ve];Gc(m,T,Ce,Ce.viewport)}}else k.length>0&&Vc(G,k,T,U),J&&Oe.render(T),Gc(m,T,U);P!==null&&A===0&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,U),ht.resetDefaultState(),M=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],ie===!0&&oe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ca(T,U,H,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){G&&be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ee);const ve=Y.update(T),Te=T.material;Te.visible&&m.push(T,ve,Te,H,be.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const ve=Y.update(T),Te=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),be.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),be.copy(ve.boundingSphere.center)),be.applyMatrix4(T.matrixWorld).applyMatrix4(Ee)),Array.isArray(Te)){const Ce=ve.groups;for(let Fe=0,Be=Ce.length;Fe<Be;Fe++){const Le=Ce[Fe],Je=Te[Le.materialIndex];Je&&Je.visible&&m.push(T,ve,Je,H,be.z,Le)}}else Te.visible&&m.push(T,ve,Te,H,be.z,null)}}const ae=T.children;for(let ve=0,Te=ae.length;ve<Te;ve++)ca(ae[ve],U,H,G)}function Gc(T,U,H,G){const k=T.opaque,ae=T.transmissive,ve=T.transparent;p.setupLightsView(H),ie===!0&&oe.setGlobalState(v.clippingPlanes,H),G&&ce.viewport(L.copy(G)),k.length>0&&Js(k,U,H),ae.length>0&&Js(ae,U,H),ve.length>0&&Js(ve,U,H),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Vc(T,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Pi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Ys:qn,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const ae=p.state.transmissionRenderTarget[G.id],ve=G.viewport||L;ae.setSize(ve.z*v.transmissionResolutionScale,ve.w*v.transmissionResolutionScale);const Te=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(B),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),J&&Oe.render(H);const Ce=v.toneMapping;v.toneMapping=ci;const Fe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ie===!0&&oe.setGlobalState(v.clippingPlanes,G),Js(T,H,G),w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Le=0,Je=U.length;Le<Je;Le++){const nt=U[Le],St=nt.object,yt=nt.geometry,et=nt.material,Ne=nt.group;if(et.side===zt&&St.layers.test(G.layers)){const Dt=et.side;et.side=Qt,et.needsUpdate=!0,Wc(St,H,G,yt,et,Ne),et.side=Dt,et.needsUpdate=!0,Be=!0}}Be===!0&&(w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae))}v.setRenderTarget(Te),v.setClearColor(B,W),Fe!==void 0&&(G.viewport=Fe),v.toneMapping=Ce}function Js(T,U,H){const G=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ae=T.length;k<ae;k++){const ve=T[k],Te=ve.object,Ce=ve.geometry,Fe=G===null?ve.material:G,Be=ve.group;Te.layers.test(H.layers)&&Wc(Te,U,H,Ce,Fe,Be)}}function Wc(T,U,H,G,k,ae){T.onBeforeRender(v,U,H,G,k,ae),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,U,H,G,T,ae),k.transparent===!0&&k.side===zt&&k.forceSinglePass===!1?(k.side=Qt,k.needsUpdate=!0,v.renderBufferDirect(H,U,G,k,T,ae),k.side=Wn,k.needsUpdate=!0,v.renderBufferDirect(H,U,G,k,T,ae),k.side=zt):v.renderBufferDirect(H,U,G,k,T,ae),T.onAfterRender(v,U,H,G,k,ae)}function Qs(T,U,H){U.isScene!==!0&&(U=De);const G=de.get(T),k=p.state.lights,ae=p.state.shadowsArray,ve=k.state.version,Te=Re.getParameters(T,k.state,ae,U,H),Ce=Re.getProgramCacheKey(Te);let Fe=G.programs;G.environment=T.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(T.isMeshStandardMaterial?F:y).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Ge),Fe=new Map,G.programs=Fe);let Be=Fe.get(Ce);if(Be!==void 0){if(G.currentProgram===Be&&G.lightsStateVersion===ve)return $c(T,Te),Be}else Te.uniforms=Re.getUniforms(T),T.onBeforeCompile(Te,v),Be=Re.acquireProgram(Te,Ce),Fe.set(Ce,Be),G.uniforms=Te.uniforms;const Le=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=oe.uniform),$c(T,Te),G.needsLights=Ju(T),G.lightsStateVersion=ve,G.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.lightProbe.value=k.state.probe,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.directionalShadowMap.value=k.state.directionalShadowMap,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotShadowMap.value=k.state.spotShadowMap,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMap.value=k.state.pointShadowMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Be,G.uniformsList=null,Be}function qc(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Wr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function $c(T,U){const H=de.get(T);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Yu(T,U,H,G,k){U.isScene!==!0&&(U=De),w.resetTextureUnits();const ae=U.fog,ve=G.isMeshStandardMaterial?U.environment:null,Te=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Xt,Ce=(G.isMeshStandardMaterial?F:y).get(G.envMap||ve),Fe=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!H.morphAttributes.position,Je=!!H.morphAttributes.normal,nt=!!H.morphAttributes.color;let St=ci;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(St=v.toneMapping);const yt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=yt!==void 0?yt.length:0,Ne=de.get(G),Dt=p.state.lights;if(ie===!0&&(me===!0||T!==x)){const Gt=T===x&&G.id===M;oe.setState(G,T,Gt)}let it=!1;G.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Dt.state.version||Ne.outputColorSpace!==Te||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==Ce||G.fog===!0&&Ne.fog!==ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==Be||Ne.morphTargets!==Le||Ne.morphNormals!==Je||Ne.morphColors!==nt||Ne.toneMapping!==St||Ne.morphTargetsCount!==et)&&(it=!0):(it=!0,Ne.__version=G.version);let pn=Ne.currentProgram;it===!0&&(pn=Qs(G,U,k));let Ni=!1,en=!1,Ms=!1;const dt=pn.getUniforms(),rn=Ne.uniforms;if(ce.useProgram(pn.program)&&(Ni=!0,en=!0,Ms=!0),G.id!==M&&(M=G.id,en=!0),Ni||x!==T){ce.buffers.depth.getReversed()?(le.copy(T.projectionMatrix),_p(le),vp(le),dt.setValue(E,"projectionMatrix",le)):dt.setValue(E,"projectionMatrix",T.projectionMatrix),dt.setValue(E,"viewMatrix",T.matrixWorldInverse);const jt=dt.map.cameraPosition;jt!==void 0&&jt.setValue(E,ze.setFromMatrixPosition(T.matrixWorld)),he.logarithmicDepthBuffer&&dt.setValue(E,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&dt.setValue(E,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,en=!0,Ms=!0)}if(k.isSkinnedMesh){dt.setOptional(E,k,"bindMatrix"),dt.setOptional(E,k,"bindMatrixInverse");const Gt=k.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),dt.setValue(E,"boneTexture",Gt.boneTexture,w))}k.isBatchedMesh&&(dt.setOptional(E,k,"batchingTexture"),dt.setValue(E,"batchingTexture",k._matricesTexture,w),dt.setOptional(E,k,"batchingIdTexture"),dt.setValue(E,"batchingIdTexture",k._indirectTexture,w),dt.setOptional(E,k,"batchingColorTexture"),k._colorsTexture!==null&&dt.setValue(E,"batchingColorTexture",k._colorsTexture,w));const an=H.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ke.update(k,H,pn),(en||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,dt.setValue(E,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(rn.envMap.value=Ce,rn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),en&&(dt.setValue(E,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&Zu(rn,Ms),ae&&G.fog===!0&&ge.refreshFogUniforms(rn,ae),ge.refreshMaterialUniforms(rn,G,D,X,p.state.transmissionRenderTarget[T.id]),Wr.upload(E,qc(Ne),rn,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Wr.upload(E,qc(Ne),rn,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&dt.setValue(E,"center",k.center),dt.setValue(E,"modelViewMatrix",k.modelViewMatrix),dt.setValue(E,"normalMatrix",k.normalMatrix),dt.setValue(E,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Gt=G.uniformsGroups;for(let jt=0,la=Gt.length;jt<la;jt++){const di=Gt[jt];N.update(di,pn),N.bind(di,pn)}}return pn}function Zu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Ju(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,U,H){de.get(T.texture).__webglTexture=U,de.get(T.depthTexture).__webglTexture=H;const G=de.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const H=de.get(T);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const Qu=E.createFramebuffer();this.setRenderTarget=function(T,U=0,H=0){P=T,C=U,A=H;let G=!0,k=null,ae=!1,ve=!1;if(T){const Ce=de.get(T);if(Ce.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(E.FRAMEBUFFER,null),G=!1;else if(Ce.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(Ce.__hasExternalTextures)w.rebindTextures(T,de.get(T.texture).__webglTexture,de.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Le=T.depthTexture;if(Ce.__boundDepthTexture!==Le){if(Le!==null&&de.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}const Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ve=!0);const Be=de.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?k=Be[U][H]:k=Be[U],ae=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?k=de.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?k=Be[H]:k=Be,L.copy(T.viewport),z.copy(T.scissor),O=T.scissorTest}else L.copy(ne).multiplyScalar(D).floor(),z.copy(pe).multiplyScalar(D).floor(),O=Ue;if(H!==0&&(k=Qu),ce.bindFramebuffer(E.FRAMEBUFFER,k)&&G&&ce.drawBuffers(T,k),ce.viewport(L),ce.scissor(z),ce.setScissorTest(O),ae){const Ce=de.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ce.__webglTexture,H)}else if(ve){const Ce=de.get(T.texture),Fe=U;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ce.__webglTexture,H,Fe)}else if(T!==null&&H!==0){const Ce=de.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ce.__webglTexture,H)}M=-1},this.readRenderTargetPixels=function(T,U,H,G,k,ae,ve){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=de.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){ce.bindFramebuffer(E.FRAMEBUFFER,Te);try{const Ce=T.texture,Fe=Ce.format,Be=Ce.type;if(!he.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&H>=0&&H<=T.height-k&&E.readPixels(U,H,G,k,qe.convert(Fe),qe.convert(Be),ae)}finally{const Ce=P!==null?de.get(P).__webglFramebuffer:null;ce.bindFramebuffer(E.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,U,H,G,k,ae,ve){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=de.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){const Ce=T.texture,Fe=Ce.format,Be=Ce.type;if(!he.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-G&&H>=0&&H<=T.height-k){ce.bindFramebuffer(E.FRAMEBUFFER,Te);const Le=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Le),E.bufferData(E.PIXEL_PACK_BUFFER,ae.byteLength,E.STREAM_READ),E.readPixels(U,H,G,k,qe.convert(Fe),qe.convert(Be),0);const Je=P!==null?de.get(P).__webglFramebuffer:null;ce.bindFramebuffer(E.FRAMEBUFFER,Je);const nt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await gp(E,nt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Le),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ae),E.deleteBuffer(Le),E.deleteSync(nt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,H=0){T.isTexture!==!0&&(bi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const G=Math.pow(2,-H),k=Math.floor(T.image.width*G),ae=Math.floor(T.image.height*G),ve=U!==null?U.x:0,Te=U!==null?U.y:0;w.setTexture2D(T,0),E.copyTexSubImage2D(E.TEXTURE_2D,H,0,0,ve,Te,k,ae),ce.unbindTexture()};const ed=E.createFramebuffer(),td=E.createFramebuffer();this.copyTextureToTexture=function(T,U,H=null,G=null,k=0,ae=null){T.isTexture!==!0&&(bi("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],U=arguments[2],ae=arguments[3]||0,H=null),ae===null&&(k!==0?(bi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=k,k=0):ae=0);let ve,Te,Ce,Fe,Be,Le,Je,nt,St;const yt=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(H!==null)ve=H.max.x-H.min.x,Te=H.max.y-H.min.y,Ce=H.isBox3?H.max.z-H.min.z:1,Fe=H.min.x,Be=H.min.y,Le=H.isBox3?H.min.z:0;else{const an=Math.pow(2,-k);ve=Math.floor(yt.width*an),Te=Math.floor(yt.height*an),T.isDataArrayTexture?Ce=yt.depth:T.isData3DTexture?Ce=Math.floor(yt.depth*an):Ce=1,Fe=0,Be=0,Le=0}G!==null?(Je=G.x,nt=G.y,St=G.z):(Je=0,nt=0,St=0);const et=qe.convert(U.format),Ne=qe.convert(U.type);let Dt;U.isData3DTexture?(w.setTexture3D(U,0),Dt=E.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Dt=E.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Dt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,U.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,U.unpackAlignment);const it=E.getParameter(E.UNPACK_ROW_LENGTH),pn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ni=E.getParameter(E.UNPACK_SKIP_PIXELS),en=E.getParameter(E.UNPACK_SKIP_ROWS),Ms=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,yt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,yt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Fe),E.pixelStorei(E.UNPACK_SKIP_ROWS,Be),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Le);const dt=T.isDataArrayTexture||T.isData3DTexture,rn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const an=de.get(T),Gt=de.get(U),jt=de.get(an.__renderTarget),la=de.get(Gt.__renderTarget);ce.bindFramebuffer(E.READ_FRAMEBUFFER,jt.__webglFramebuffer),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,la.__webglFramebuffer);for(let di=0;di<Ce;di++)dt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,de.get(T).__webglTexture,k,Le+di),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,de.get(U).__webglTexture,ae,St+di)),E.blitFramebuffer(Fe,Be,ve,Te,Je,nt,ve,Te,E.DEPTH_BUFFER_BIT,E.NEAREST);ce.bindFramebuffer(E.READ_FRAMEBUFFER,null),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||de.has(T)){const an=de.get(T),Gt=de.get(U);ce.bindFramebuffer(E.READ_FRAMEBUFFER,ed),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,td);for(let jt=0;jt<Ce;jt++)dt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,an.__webglTexture,k,Le+jt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,an.__webglTexture,k),rn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Gt.__webglTexture,ae,St+jt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Gt.__webglTexture,ae),k!==0?E.blitFramebuffer(Fe,Be,ve,Te,Je,nt,ve,Te,E.COLOR_BUFFER_BIT,E.NEAREST):rn?E.copyTexSubImage3D(Dt,ae,Je,nt,St+jt,Fe,Be,ve,Te):E.copyTexSubImage2D(Dt,ae,Je,nt,Fe,Be,ve,Te);ce.bindFramebuffer(E.READ_FRAMEBUFFER,null),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else rn?T.isDataTexture||T.isData3DTexture?E.texSubImage3D(Dt,ae,Je,nt,St,ve,Te,Ce,et,Ne,yt.data):U.isCompressedArrayTexture?E.compressedTexSubImage3D(Dt,ae,Je,nt,St,ve,Te,Ce,et,yt.data):E.texSubImage3D(Dt,ae,Je,nt,St,ve,Te,Ce,et,Ne,yt):T.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ae,Je,nt,ve,Te,et,Ne,yt.data):T.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ae,Je,nt,yt.width,yt.height,et,yt.data):E.texSubImage2D(E.TEXTURE_2D,ae,Je,nt,ve,Te,et,Ne,yt);E.pixelStorei(E.UNPACK_ROW_LENGTH,it),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,pn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ni),E.pixelStorei(E.UNPACK_SKIP_ROWS,en),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ms),ae===0&&U.generateMipmaps&&E.generateMipmap(Dt),ce.unbindTexture()},this.copyTextureToTexture3D=function(T,U,H=null,G=null,k=0){return T.isTexture!==!0&&(bi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,T=arguments[2],U=arguments[3],k=arguments[4]||0),bi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,H,G,k)},this.initRenderTarget=function(T){de.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){C=0,A=0,P=null,ce.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const Vu=[{id:"forest",name:"苍翠林谷",desc:"松林溪谷与远山"},{id:"ocean",name:"碧海群岛",desc:" turquoise 碧海、沙礁与帆船"},{id:"autumn",name:"金秋枫林",desc:"金黄白桦与红枫丘陵"},{id:"snow",name:"雪域冰湖",desc:"皑皑雪原、冰湖与雪松"}];Vu[1].desc="碧海浅滩、离岛与帆船";function Zx(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Eh(s,e,t,n){const i=new ft,r=new ue(new _t(.08,.14,.68,5),e);r.position.y=.34,r.castShadow=!0,i.add(r);const a=new ue(new At(.58,.96,6),t[Math.floor(s()*t.length)]);a.position.y=.96,a.castShadow=!0;const o=new ue(new At(.44,.84,6),t[Math.floor(s()*t.length)]);if(o.position.y=1.5,o.rotation.y=Math.PI/6,o.castShadow=!0,i.add(a,o),n){const c=new ue(new At(.28,.42,6),n);c.position.y=1.78,c.rotation.y=Math.PI/6,i.add(c)}return i}function Jx(s,e,t){const n=new ft,i=new ue(new _t(.09,.15,.8,5),e);i.position.y=.4,i.castShadow=!0,n.add(i);const r=t[Math.floor(s()*t.length)],a=new ue(new hn(.52,0),r);a.position.y=1.08,a.scale.set(1.06,.94,1.02),a.rotation.set(s()*.4,s()*Math.PI,0),a.castShadow=!0,n.add(a);const o=new ue(new hn(.32,0),t[Math.floor(s()*t.length)]);return o.position.set(s()<.5?.34:-.34,.92,(s()-.5)*.25),o.castShadow=!0,n.add(o),n}function Qx(s){const e=new ft,t=new Qe({color:9396798,roughness:.82,flatShading:!0}),n=new Qe({color:16249576,roughness:.78,flatShading:!0}),i=new Qe({color:s()<.5?13197643:6203812,roughness:.78,flatShading:!0}),r=new ue(new bn(.56,.2,1.18),t);r.position.y=.08,r.castShadow=!0,e.add(r);const a=new ue(new _t(.03,.035,.96,5),t);a.position.set(0,.56,-.05),e.add(a);const o=new At(.42,.78,3);o.scale(.12,1,1);const c=new ue(o,n);c.position.set(.05,.62,.14),c.castShadow=!0,e.add(c);const l=new ue(new bn(.04,.1,.24),i);return l.position.set(0,.98,.12),e.add(l),e}function ey(s,e,t){const n=new ft,i=[],r=Zx(e),a=Math.max(7.6,t+1.15);if(s==="ocean"){const D=new ps(140,140,38,38);D.rotateX(-Math.PI/2);const K=D.attributes.position;for(let De=0;De<K.count;De++){const J=K.getX(De),Z=K.getZ(De);K.setY(De,-.18+Math.sin(J*.22+e)*Math.cos(Z*.19)*.09)}D.computeVertexNormals();const te=new Qe({color:6470082,roughness:.22,metalness:.06,flatShading:!0}),ne=new ue(D,te);ne.receiveShadow=!0,n.add(ne),i.push({obj:ne,baseY:0,phase:0,amp:.045,speed:1.1});const pe=new Qe({color:9426899,roughness:.28,metalness:.02,flatShading:!0}),Ue=new ue(new _t(a+.65,a+1.45,.08,28),pe);Ue.position.y=-.13,Ue.receiveShadow=!0,n.add(Ue);const q=new Qe({color:15390900,roughness:.9,flatShading:!0}),ie=new ue(new _t(a-.15,a+.45,.11,24),q);ie.position.y=-.05,ie.receiveShadow=!0,n.add(ie);const me=new Qe({color:9353325,roughness:.88,flatShading:!0}),le=new Qe({color:10067353,roughness:.88,flatShading:!0}),Ee=new Qe({color:8411706,roughness:.9,flatShading:!0}),ze=[new Qe({color:6263122,roughness:.86,flatShading:!0}),new Qe({color:8171618,roughness:.85,flatShading:!0})],be=12+Math.floor(r()*5);for(let De=0;De<be;De++){const J=Math.PI*2*De/be+(r()-.5)*.35,Z=a+2.6+r()*14,E=Math.cos(J)*Z,Se=Math.sin(J)*Z,Q=1.2+r()*2.4,he=new ft;he.position.set(E,-.12,Se);const ce=new ue(new _t(Q*.92,Q*1.15,.28,7),q);ce.position.y=.08,ce.receiveShadow=!0,he.add(ce);const Ie=new ue(new _t(Q*.72,Q*.88,.24,7),me);if(Ie.position.y=.26,Ie.receiveShadow=!0,he.add(Ie),r()<.78){const de=1+Math.floor(r()*3);for(let w=0;w<de;w++){const y=Eh(r,Ee,ze,null);y.position.set((r()-.5)*Q*.7,.36,(r()-.5)*Q*.7),y.scale.setScalar(.62+r()*.45),he.add(y)}}else{const de=new ue(new At(Q*.58,Q*.95,6),le);de.position.y=.62,de.rotation.y=r()*Math.PI,he.add(de)}n.add(he)}for(let De=0;De<6;De++){const J=Math.PI*2*De/6+r()*.45,Z=a+18+r()*9,E=4.5+r()*5.2,Se=3.2+r()*2.6,Q=new ue(new At(Se,E,7),le);Q.position.set(Math.cos(J)*Z,E*.42-.6,Math.sin(J)*Z),Q.rotation.y=r()*Math.PI,n.add(Q)}for(let De=0;De<3;De++){const J=r()*Math.PI*2,Z=a+2.2+r()*6.5,E=Qx(r),Se=Math.cos(J)*Z,Q=Math.sin(J)*Z;E.position.set(Se,-.1,Q),E.rotation.y=r()*Math.PI*2,n.add(E),i.push({obj:E,baseY:-.1,phase:De*2.1,amp:.055,speed:1.6})}return{group:n,animatedMeshes:i,disposables:[]}}const o=s==="autumn"?{cLow:11642987,cMid:10195546,cHigh:13217902,clearing:10657121,river:8175033,trunk:7030573,pines:[7243076,8688456],leaves:[13922624,15249991,12079673,14651968],rock:9407106,snowCap:!1,hasIcePatches:!1}:s==="snow"?{cLow:14476776,cMid:13556445,cHigh:16054265,clearing:14148582,river:10212064,trunk:6244924,pines:[5011548,4155728],leaves:[14542568,12834264],rock:9344409,snowCap:!0,hasIcePatches:!0}:{cLow:10140027,cMid:9087084,cHigh:11717012,clearing:9218924,river:8703433,trunk:7753521,pines:[6328133,7907414],leaves:[9025122,7314767],rock:9869715,snowCap:!1,hasIcePatches:!1},c=new ps(130,130,48,48);c.rotateX(-Math.PI/2);const l=c.attributes.position,h=new Float32Array(l.count*3),u=new Pe(o.cLow),d=new Pe(o.cMid),f=new Pe(o.cHigh),g=new Pe,_=r()*6,m=r()*6,p=e*.1,S=(D,K)=>{const te=Math.hypot(D,K),ne=Math.max(0,Math.min(1,(te-(a+.8))/14)),pe=Math.sin(D*.14+_)*Math.cos(K*.13+m)*1.9+Math.sin(D*.065-K*.085+p)*3.1+Math.max(0,(te-(a+12))*.16);return-.02+ne*pe};for(let D=0;D<l.count;D++){const K=l.getX(D),te=l.getZ(D),ne=S(K,te);l.setY(D,ne);const pe=Math.max(0,Math.min(1,(ne+.3)/5.8));pe<.5?g.copy(d).lerp(u,pe*2):g.copy(u).lerp(f,(pe-.5)*2),h[D*3]=g.r,h[D*3+1]=g.g,h[D*3+2]=g.b}c.setAttribute("color",new Ht(h,3)),c.computeVertexNormals();const b=new Qe({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0}),v=new ue(c,b);v.receiveShadow=!0,n.add(v);const R=new Qe({color:o.clearing,roughness:.94,metalness:0,flatShading:!0}),C=new ue(new _t(a-.3,a+.9,.06,26),R);C.position.y=-.025,C.receiveShadow=!0,n.add(C);const A=new Qe({color:o.river,roughness:s==="snow"?.12:.2,metalness:s==="snow"?.16:.04,transparent:!0,opacity:s==="snow"?.88:.82,flatShading:!0,side:zt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),P=[];if(o.hasIcePatches)for(let D=0;D<5;D++){const K=Math.PI*2*D/5+r()*.45,te=a+4.2+r()*8.5,ne=Math.cos(K)*te,pe=Math.sin(K)*te,Ue=S(ne,pe),q=1.8+r()*1.4,ie=new ue(new _t(q,q+.2,.12,9),A);ie.position.set(ne,Ue+.06,pe),ie.scale.set(1.3,1,.85),ie.rotation.y=r()*Math.PI,ie.receiveShadow=!0,n.add(ie),P.push({x:ne,z:pe})}else{const D=r()*Math.PI*2,K=[new I(-28,0,-18),new I(-14,0,-11),new I(-(a+1.8),0,-3.5),new I(-(a+3.2),0,4),new I(-8.5,0,a+4.5),new I(2.5,0,a+13)].map(Ee=>{const ze=Ee.applyAxisAngle(new I(0,1,0),D);return ze.y=S(ze.x,ze.z)+.14,ze}),te=new Au(K),ne=48,pe=.88,Ue=[],q=[],ie=new I(0,1,0);for(let Ee=0;Ee<=ne;Ee++){const ze=Ee/ne,be=te.getPoint(ze);P.push({x:be.x,z:be.z});const De=te.getTangent(ze).setY(0).normalize(),J=new I().crossVectors(ie,De).normalize().multiplyScalar(pe),Z=be.x-J.x,E=be.z-J.z,Se=be.x+J.x,Q=be.z+J.z;if(Ue.push(Z,S(Z,E)+.14,E),Ue.push(Se,S(Se,Q)+.14,Q),Ee<ne){const he=Ee*2;q.push(he,he+1,he+2,he+1,he+3,he+2)}}const me=new Ut;me.setAttribute("position",new lt(Ue,3)),me.setIndex(q),me.computeVertexNormals();const le=new ue(me,A);n.add(le)}const M=new Qe({color:16185850,roughness:.82,flatShading:!0}),x=new Qe({color:o.rock,roughness:.9,flatShading:!0}),L=[],z=7;for(let D=0;D<z;D++){const K=Math.PI+(D-(z-1)/2)*.48+(r()-.5)*.2,te=a+15.5+r()*6.5,ne=Math.sin(K)*te,pe=Math.cos(K)*te,Ue=4.6+r()*2.8,q=5.4+r()*4.4;L.push({x:ne,z:pe,r:Ue,h:q,yaw:r()*Math.PI,snow:s==="snow"||r()<.45})}const O=(D,K,te=0)=>{for(const ne of P){const pe=o.hasIcePatches?3.2:1.75;if(Math.hypot(D-ne.x,K-ne.z)<pe+te)return!0}for(const ne of L)if(Math.hypot(D-ne.x,K-ne.z)<ne.r*.95+te)return!0;return!1},B=new Qe({color:o.trunk,roughness:.9,flatShading:!0}),W=o.pines.map(D=>new Qe({color:D,roughness:.85,flatShading:!0})),V=o.leaves.map(D=>new Qe({color:D,roughness:.84,flatShading:!0})),X=128;for(let D=0;D<X;D++){const K=Math.PI*2*D/X+(r()-.5)*.28,te=a+1.4+r()*17,ne=Math.cos(K)*te,pe=Math.sin(K)*te;if(pe>a-.5&&Math.abs(ne)<6.2&&te<a+9.5||O(ne,pe,.35))continue;const Ue=S(ne,pe),q=.72+r()*.98,me=(s==="snow"?r()<.88:s==="autumn"?r()<.35:r()<.62)?Eh(r,B,W,o.snowCap?M:null):Jx(r,B,V);me.position.set(ne,Ue-.08,pe),me.scale.setScalar(q),me.rotation.y=r()*Math.PI*2,n.add(me)}for(let D=0;D<18;D++){const K=r()*Math.PI*2,te=a+1.2+r()*12,ne=Math.cos(K)*te,pe=Math.sin(K)*te;if(pe>a-.5&&Math.abs(ne)<5.6||O(ne,pe,.2))continue;const Ue=.42+r()*.45,q=S(ne,pe),ie=new ue(new hn(Ue,0),x);ie.position.set(ne,q+Ue*.22,pe),ie.scale.set(1.2,.72,1),ie.rotation.y=r()*Math.PI,ie.castShadow=!0,ie.receiveShadow=!0,n.add(ie)}for(const D of L){const K=S(D.x,D.z),te=new ft;te.position.set(D.x,K-.85,D.z);const ne=new ue(new At(D.r,D.h,7),x);if(ne.position.y=D.h*.5,ne.rotation.y=D.yaw,te.add(ne),D.snow){const pe=new ue(new At(D.r*.36,D.h*.36,7),M);pe.position.y=D.h*.84,pe.rotation.y=D.yaw,te.add(pe)}n.add(te)}return{group:n,animatedMeshes:i,disposables:[]}}const wh={type:"change"},Bc={type:"start"},Wu={type:"end"},Ir=new vs,Ah=new ni,ty=Math.cos(70*fu.DEG2RAD),wt=new I,Kt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ka=1e-6;class ny extends fg{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new wn,this._lastTargetPosition=new I,this._quat=new wn().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ql,this._sphericalDelta=new Ql,this._scale=1,this._panOffset=new I,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new I,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sy.bind(this),this._onPointerDown=iy.bind(this),this._onPointerUp=ry.bind(this),this._onContextMenu=dy.bind(this),this._onMouseWheel=cy.bind(this),this._onKeyDown=ly.bind(this),this._onTouchStart=hy.bind(this),this._onTouchMove=uy.bind(this),this._onMouseDown=ay.bind(this),this._onMouseMove=oy.bind(this),this._interceptControlDown=fy.bind(this),this._interceptControlUp=py.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wh),this.update(),this.state=ct.NONE}update(e=null){const t=this.object.position;wt.copy(t).sub(this.target),wt.applyQuaternion(this._quat),this._spherical.setFromVector3(wt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Kt:n>Math.PI&&(n-=Kt),i<-Math.PI?i+=Kt:i>Math.PI&&(i-=Kt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(wt.setFromSpherical(this._spherical),wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=wt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ir.origin.copy(this.object.position),Ir.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ir.direction))<ty?this.object.lookAt(this.target):(Ah.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ir.intersectPlane(Ah,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ka||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ka||this._lastTargetPosition.distanceToSquared(this.target)>Ka?(this.dispatchEvent(wh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kt/60*this.autoRotateSpeed*e:Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){wt.setFromMatrixColumn(t,0),wt.multiplyScalar(-e),this._panOffset.add(wt)}_panUp(e,t){this.screenSpacePanning===!0?wt.setFromMatrixColumn(t,1):(wt.setFromMatrixColumn(t,0),wt.crossVectors(this.object.up,wt)),wt.multiplyScalar(e),this._panOffset.add(wt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;wt.copy(i).sub(this.target);let r=wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function iy(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function sy(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ry(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wu),this.state=ct.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ay(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ct.DOLLY;break;case ts.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ct.ROTATE}break;case ts.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Bc)}function oy(s){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function cy(s){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(s.preventDefault(),this.dispatchEvent(Bc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Wu))}function ly(s){this.enabled!==!1&&this._handleKeyDown(s)}function hy(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ct.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ct.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Bc)}function uy(s){switch(this._trackPointer(s),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ct.NONE}}function dy(s){this.enabled!==!1&&s.preventDefault()}function fy(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function py(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const my={fox:{fox_orange:13395011,fox_cream:15985111,fox_dark:4863276},wolf:{fox_orange:9278875,fox_cream:15133420,fox_dark:4278349},bear:{fox_orange:8081972,fox_cream:13149315,fox_dark:3876119},deer:{fox_orange:12158290,fox_cream:15918281,fox_dark:6045220},rabbit:{fox_orange:15722197,fox_cream:16775922,fox_dark:14264221},cat:{fox_orange:14652486,fox_cream:16248540,fox_dark:10574120},squirrel:{fox_orange:12085305,fox_cream:15521982,fox_dark:6436637},raccoon:{fox_orange:8356485,fox_cream:15263199,fox_dark:3158837},boar:{fox_orange:6901827,fox_cream:14668734,fox_dark:3352095},panda:{fox_orange:16118766,fox_cream:16777215,fox_dark:2500650},hedgehog:{fox_orange:9071954,fox_cream:15259582,fox_dark:4995627},marmot:{fox_orange:11110499,fox_cream:15390910,fox_dark:5718573},goat:{fox_orange:15066075,fox_cream:16316144,fox_dark:7038813},snow_leopard:{fox_orange:14475490,fox_cream:16185593,fox_dark:6186346},otter:{fox_orange:8871748,fox_cream:14601141,fox_dark:4665121},beaver:{fox_orange:8146994,fox_cream:13609610,fox_dark:4204055},kingfisher:{bird_teal:5219745,bird_amber:15050058,bird_cream:15985887,bird_beak:13591627,bird_dark:3095354},owl:{bird_teal:9136970,bird_amber:14137746,bird_cream:16050904,bird_beak:12946748,bird_dark:4864039},eagle:{bird_teal:6704180,bird_amber:9201732,bird_cream:15920089,bird_beak:15119683,bird_dark:3877404},duck:{bird_teal:4095580,bird_amber:9268818,bird_cream:14604748,bird_beak:14592574,bird_dark:4997171},stork:{bird_teal:15921129,bird_amber:15394527,bird_cream:16777215,bird_beak:13591627,bird_dark:2895664},flamingo:{bird_teal:15044738,bird_amber:15774372,bird_cream:16441816,bird_beak:4603197,bird_dark:13069665},woodpecker:{bird_teal:3488059,bird_amber:15592162,bird_cream:16381938,bird_beak:13193792,bird_dark:2237734},pheasant:{bird_teal:4097130,bird_amber:12154947,bird_cream:15458503,bird_beak:13195842,bird_dark:6044711},raven:{bird_teal:3685442,bird_amber:4936025,bird_cream:5922921,bird_beak:2566702,bird_dark:1974308},sparrow:{bird_teal:10054987,bird_amber:14470066,bird_cream:15919840,bird_beak:7297607,bird_dark:5061164},swallow:{bird_teal:4218242,bird_amber:15394008,bird_cream:16249576,bird_beak:3488837,bird_dark:2834007},frog:{frog_green:7185485,frog_dark:4880947,frog_belly:15722190,frog_cheek:14456450},koi:{koi_white:16051424,koi_red:13391936,koi_gold:15450712},bee:{bee_gold:15581512,bee_dark:4602933,bee_wing:16054521},ladybug:{bee_gold:13324605,bee_dark:2894636,bee_wing:14448226},bat:{bat_body:8023682,bat_wing:5984355,bat_ear:14660002,bat_belly:13090505}};function Ch(s,e){if(e===Gf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ko||e===hu){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Ko)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class gy extends bs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new by(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new vy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Uy(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Hs.extractUrlBase(e);a=Hs.resolveURL(l,this.path)}else a=Hs.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ku(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===qu){try{a[Xe.KHR_BINARY_GLTF]=new Oy(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Xe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Ky(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Xe.KHR_MATERIALS_UNLIT:a[u]=new xy;break;case Xe.KHR_DRACO_MESH_COMPRESSION:a[u]=new ky(r,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:a[u]=new Fy;break;case Xe.KHR_MESH_QUANTIZATION:a[u]=new By;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function _y(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class vy{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Xt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ic(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Qm(h),l.distance=u;break;case"spot":l=new Zm(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),zn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class xy{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){const i=[];e.color=new Pe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(i)}}class yy{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class by{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(o,o)}return Promise.all(r)}}class Sy{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class My{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Ty{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Xt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Nt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Ey{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class wy{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(o[0],o[1],o[2],Xt),Promise.all(r)}}class Ay{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Cy{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(o[0],o[1],o[2],Xt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Nt)),Promise.all(r)}}class Ry{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Py{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Iy{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Ly{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Dy{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Ny{constructor(e){this.name=Xe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Uy{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==ln.TRIANGLES&&l.mode!==ln.TRIANGLE_STRIP&&l.mode!==ln.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const _=new He,m=new I,p=new wn,S=new I(1,1,1),b=new Kp(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&S.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,_.compose(m,p,S));for(const v in c)if(v==="_COLOR_0"){const R=c[v];b.instanceColor=new Zo(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);pt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const qu="glTF",Ls=12,Rh={JSON:1313821514,BIN:5130562};class Oy{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ls),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ls,r=new DataView(e,Ls);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Rh.JSON){const l=new Uint8Array(e,Ls+a,o);this.content=n.decode(l)}else if(c===Rh.BIN){const l=Ls+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ky{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=ac[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=ac[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=rs[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},o,l,Xt,d)})})}}class Fy{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class By{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}}class $u extends Zs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,S=1-m,b=p-d+u;for(let v=0;v!==o;v++){const R=a[_+v+o],C=a[_+v+c]*h,A=a[g+v+o],P=a[g+v]*h;r[v]=S*R+b*C+m*A+p*P}return r}}const zy=new wn;class Hy extends $u{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return zy.fromArray(r).normalize().toArray(r),r}}const ln={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ph={9728:$t,9729:sn,9984:eu,9985:Fr,9986:Ns,9987:Hn},Ih={33071:ri,33648:$r,10497:ls},Ya={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ac={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gy={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Vs},Za={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),s.DefaultMaterial}function xi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function qy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $y(s){let e;const t=s.extensions&&s.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ja(t.attributes):e=s.indices+":"+Ja(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ja(s.targets[n]);return e}function Ja(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function oc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jy=new He;class Ky{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _y,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new jm(this.options.manager):this.textureLoader=new tg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ku(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return xi(r,o,i),zn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(Hs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Ya[i.type],o=rs[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Ht(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Ya[i.type],l=rs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(S);b||(_=new l(o,p*f,i.count*f/h),b=new Wp(_,f/h),t.cache.add(S,b)),m=new Tc(b,c,d%f/h,g)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),m=new Ht(_,c,g);if(i.sparse!==void 0){const p=Ya.SCALAR,S=rs[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new S(a[1],b,i.sparse.count*p),C=new l(a[2],v,i.sparse.count*c);o!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,P=R.length;A<P;A++){const M=R[A];if(m.setX(M,C[A*c]),c>=2&&m.setY(M,C[A*c+1]),c>=3&&m.setZ(M,C[A*c+2]),c>=4&&m.setW(M,C[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Ph[d.magFilter]||sn,h.minFilter=Ph[d.minFilter]||Hn,h.wrapS=Ih[d.wrapS]||ls,h.wrapT=Ih[d.wrapT]||ls,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==sn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Lt(_);m.needsUpdate=!0,d(m)}),t.load(Hs.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),zn(u,a),u.userData.mimeType=a.mimeType||Xy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Xe.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Eu,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Tu,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qe}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[Xe.KHR_MATERIALS_UNLIT]){const u=i[Xe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Xt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=zt);const h=r.alphaMode||Za.OPAQUE;if(h===Za.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Za.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==It&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==It&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==It){const u=r.emissiveFactor;o.emissive=new Pe().setRGB(u[0],u[1],u[2],Xt)}return r.emissiveTexture!==void 0&&a!==It&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),zn(u,r),t.associations.set(u,{materials:e}),r.extensions&&xi(i,u,r),u})}createUniqueName(e){const t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Lh(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=$y(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Lh(new Ut,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?Vy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=a[f];let p;const S=l[f];if(m.mode===ln.TRIANGLES||m.mode===ln.TRIANGLE_STRIP||m.mode===ln.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new $p(_,S):new ue(_,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ln.TRIANGLE_STRIP?p.geometry=Ch(p.geometry,hu):m.mode===ln.TRIANGLE_FAN&&(p.geometry=Ch(p.geometry,Ko));else if(m.mode===ln.LINES)p=new Jp(_,S);else if(m.mode===ln.LINE_STRIP)p=new Ac(_,S);else if(m.mode===ln.LINE_LOOP)p=new Qp(_,S);else if(m.mode===ln.POINTS)p=new em(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&qy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),zn(p,r),m.extensions&&xi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&xi(i,u[0],r),u[0];const d=new ft;r.extensions&&xi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(fu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Uc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ec(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let S=0,b=d.length;S<b;S++){const v=d[S],R=f[S],C=g[S],A=_[S],P=m[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const M=n._createAnimationTracks(v,R,C,A,P);if(M)for(let x=0;x<M.length;x++)p.push(M[x])}return new Hm(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,jy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Su:l.length>1?h=new ft:l.length===1?h=l[0]:h=new pt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),zn(h,r),r.extensions&&xi(n,h,r),r.matrix!==void 0){const u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new ft;n.name&&(r.name=i.createUniqueName(n.name)),zn(r,n),n.extensions&&xi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof En||d instanceof Lt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];Qn[r.path]===Qn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Qn[r.path]){case Qn.weights:l=ms;break;case Qn.rotation:l=gs;break;case Qn.position:case Qn.scale:l=_s;break;default:switch(n.itemSize){case 1:l=ms;break;case 2:case 3:default:l=_s;break}break}const h=i.interpolation!==void 0?Gy[i.interpolation]:Ws,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+Qn[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=oc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof gs?Hy:$u;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Yy(s,e,t){const n=e.attributes,i=new $n;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){const h=oc(rs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=oc(rs[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Cn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Lh(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=ac[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ze.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),zn(s,e),Yy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Wy(s,e.targets,t):s})}const Qa=["hex_base","water_1","field_1","soil_1","soil_2","tree_1","tree_2","tree_3","mountain_1","mountain_2","mountain_3","building_1","building_2_red","building_2_soil","building_2_mountain","animal_token","animal_mammal","animal_bird","animal_amphibian","animal_fish","animal_insect","animal_bat"],ut={grass:10404221,earth:13083515,soilDark:10384460,soilTop:12095077,water:9229006,sand:15259315,wheat:15450712,trunk:8016692,foliageLight:8958820,foliageDeep:7248208,rockLight:10856098,rockDark:8619394,snow:16054264,wall:15721416,roofRed:13197643};function mt(s,e=.85,t=1){return new Qe({color:s,roughness:e,metalness:0,flatShading:!0,transparent:t<1,opacity:t})}function Bt(s=ut.grass){const e=new ft,t=new _t(1,1,.14,6);t.rotateY(Math.PI/6);const n=new ue(t,mt(ut.earth));n.position.y=.07,e.add(n);const i=new _t(1,1,.06,6);i.rotateY(Math.PI/6);const r=new ue(i,mt(s));return r.position.y=.17,e.add(r),e}function ei(s,e,t,n,i=ut.soilDark){const r=e-s,a=new _t(n,t,r,8),o=new ue(a,mt(i));return o.position.y=s+r/2,o}function Ds(s,e=1){const t=new ft,n=new ue(new bn(.68*e,.34*e,.56*e),mt(ut.wall));n.position.y=.17*e,t.add(n);const i=new ue(new At(.55*e,.36*e,4),mt(ut.roofRed));return i.rotation.y=Math.PI/4,i.position.y=.5*e,t.add(i),t.position.y=s,t}function Dh(s){const e=new ft;if(s.startsWith("animal_")){const n={animal_mammal:13395011,animal_token:13395011,animal_bird:5219745,animal_amphibian:7185485,animal_fish:13391936,animal_insect:15581512,animal_bat:8023682}[s]??13395011,i=new ue(new _t(.24,.24,.045,10),mt(14205861,.78));i.position.y=.022,e.add(i);const r=new ue(new hn(.15,0),mt(n,.72));r.position.y=.22,e.add(r);const a=new ue(new hn(.11,0),mt(n,.72));return a.position.set(0,.39,-.02),e.add(a),e}switch(s){case"hex_base":return Bt(ut.grass);case"water_1":{e.add(Bt(ut.sand));const t=new ue(new bn(1.75,.05,.85),mt(ut.water,.15,.78));return t.position.y=.19,e.add(t),e}case"field_1":{e.add(Bt(ut.wheat));const t=new ue(new _t(.1,.1,.22,8),mt(ut.wheat));return t.rotation.z=Math.PI/2,t.position.set(-.2,.3,.15),e.add(t),e}case"soil_1":return e.add(Bt()),e.add(ei(.2,.5,.78,.58)),e;case"soil_2":return e.add(Bt()),e.add(ei(.2,.45,.82,.66)),e.add(ei(.45,.78,.58,.44,ut.soilTop)),e;case"tree_1":{e.add(Bt());const t=new ue(new hn(.24,1),mt(ut.foliageLight));t.position.set(-.08,.38,.1);const n=new ue(new hn(.18,1),mt(ut.foliageDeep));return n.position.set(.2,.33,-.1),e.add(t,n),e}case"tree_2":{e.add(Bt()),e.add(ei(.2,.5,.78,.58));const t=new ue(new _t(.06,.11,.52,6),mt(ut.trunk));t.position.y=.74;const n=new ue(new hn(.36,1),mt(ut.foliageLight));return n.position.y=1.24,e.add(t,n),e}case"tree_3":{e.add(Bt()),e.add(ei(.2,.45,.82,.66)),e.add(ei(.45,.78,.58,.44));const t=new ue(new _t(.06,.1,.36,6),mt(ut.trunk));t.position.y=.92;const n=new ue(new At(.46,.44,6),mt(ut.foliageDeep));n.position.y=1.22;const i=new ue(new At(.36,.42,6),mt(ut.foliageLight));i.position.y=1.5;const r=new ue(new At(.26,.42,6),mt(ut.foliageDeep));return r.position.y=1.76,e.add(t,n,i,r),e}case"mountain_1":{e.add(Bt());const t=new ue(new hn(.35,1),mt(ut.rockLight));return t.scale.set(1.2,.85,1),t.position.y=.36,e.add(t),e}case"mountain_2":{e.add(Bt());const t=new ue(new At(.55,.85,7),mt(ut.rockLight));t.position.set(-.15,.62,.08);const n=new ue(new At(.42,.6,6),mt(ut.rockDark));return n.position.set(.26,.5,-.05),e.add(t,n),e}case"mountain_3":{e.add(Bt());const t=new ue(new At(.72,1.32,8),mt(ut.rockDark));t.position.y=.84;const n=new ue(new At(.26,.42,8),mt(ut.snow));return n.position.y=1.32,e.add(t,n),e}case"building_1":return e.add(Bt()),e.add(Ds(.2,1)),e;case"building_2_red":return e.add(Bt()),e.add(Ds(.2,.9)),e.add(Ds(.58,.62)),e;case"building_2_soil":return e.add(Bt()),e.add(ei(.2,.5,.78,.58)),e.add(Ds(.5,.85)),e;case"building_2_mountain":return e.add(Bt()),e.add(ei(.2,.52,.8,.6,ut.rockLight)),e.add(Ds(.52,.85)),e;default:return Bt(ut.grass)}}function Nh(s,e){s.traverse(t=>{if(t instanceof ue){t.castShadow=e!=="hex_base",t.receiveShadow=!0;const i=(Array.isArray(t.material)?t.material:[t.material]).map(r=>{if(r instanceof Qe){const a=r.clone();return a.flatShading=!0,a.name==="mat_water"||t.name.toLowerCase().includes("water")?(a.transparent=!0,a.opacity=.78,a.roughness=.16,a.metalness=.02,a.depthWrite=!1,t.castShadow=!1,t.userData.isWater=!0):(a.roughness=Math.max(a.roughness,.78),a.metalness=0),a.needsUpdate=!0,a}return r});t.material=Array.isArray(t.material)?i:i[0]}})}class Zy{loader=new gy;templates=new Map;isRealGlb=new Set;basePath;onLoadedCallback=null;loadedCount=0;constructor(e="./models"){this.basePath=e;for(const t of Qa){const n=Dh(t);Nh(n,t),this.templates.set(t,n)}}get progress(){return{loaded:this.loadedCount,total:Qa.length}}hasRealGlb(e){return this.isRealGlb.has(e)}getClone(e){const n=(this.templates.get(e)??Dh(e)).clone(!0);return n.traverse(i=>{i instanceof ue&&i.userData.isWater&&(i.userData.baseY=i.position.y)}),n}preloadAll(e){this.onLoadedCallback=e??null;const t=Qa.map(n=>this.loadOne(n));return Promise.all(t).then(()=>{this.onLoadedCallback?.()})}loadOne(e){const t=`${this.basePath}/${e}.glb`;return new Promise(n=>{this.loader.load(t,i=>{Nh(i.scene,e),this.templates.set(e,i.scene),this.isRealGlb.add(e),this.loadedCount+=1,n()},void 0,()=>{this.loadedCount+=1,n()})})}}const Jy=Math.sqrt(3)/2,Qy=new Qe({color:13083515,roughness:.88,metalness:0,flatShading:!0}),eo=new Qe({color:10404221,roughness:.86,metalness:0,flatShading:!0}),Uh=new Qe({color:15259315,roughness:.9,metalness:0,flatShading:!0}),Oh=new Qe({color:8835017,roughness:.14,metalness:.03,transparent:!0,opacity:.86,flatShading:!0}),eb=new Qe({color:11645870,roughness:.88,metalness:0,flatShading:!0});function to(s,e=1){const t=Math.PI/3*s+Math.PI/6;return new re(e*Math.cos(t),e*Math.sin(t))}function Yi(s,e,t,n,i=!0,r=!1){const a=new Pc(s,{depth:e,bevelEnabled:!1,curveSegments:10});a.rotateX(-Math.PI/2);const o=new ue(a,n);return o.position.y=t,o.receiveShadow=i,o.castShadow=r,o}function no(s,e=1){const t=new ft,n=[],i=new si;for(let g=0;g<6;g++){const _=to(g,1);g===0?i.moveTo(_.x,_.y):i.lineTo(_.x,_.y)}i.closePath(),t.add(Yi(i,.105,0,Qy,!0,!1)),t.add(Yi(i,.027,.105,Uh,!0,!1));const r=g=>{for(const _ of s){let m=g-_;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;if(Math.abs(m)<.35)return!0}return!1};for(let g=0;g<6;g++){const _=to(g,1),m=to((g+1)%6,1),p=_.clone().add(m).multiplyScalar(.5),S=Math.atan2(p.y,p.x);if(r(S)){const v=_.clone().lerp(m,.24),R=m.clone().lerp(_,.24),C=.56,A=_.clone().multiplyScalar(C+.06),P=m.clone().multiplyScalar(C+.06),M=new si;M.moveTo(_.x,_.y),M.lineTo(v.x,v.y),M.lineTo(A.x,A.y),M.closePath(),t.add(Yi(M,.068,.132,eo,!0,!1));const x=new si;x.moveTo(m.x,m.y),x.lineTo(P.x,P.y),x.lineTo(R.x,R.y),x.closePath(),t.add(Yi(x,.068,.132,eo,!0,!1))}else{const b=_.clone().multiplyScalar(.62),v=m.clone().multiplyScalar(.62),R=new si;R.moveTo(_.x,_.y),R.lineTo(m.x,m.y),R.lineTo(v.x,v.y),R.lineTo(b.x,b.y),R.closePath(),t.add(Yi(R,.068,.132,eo,!0,!1));const C=_.clone().multiplyScalar(.62),A=m.clone().multiplyScalar(.62),P=_.clone().multiplyScalar(.49),M=m.clone().multiplyScalar(.49),x=new si;x.moveTo(C.x,C.y),x.lineTo(A.x,A.y),x.lineTo(M.x,M.y),x.lineTo(P.x,P.y),x.closePath(),t.add(Yi(x,.036,.132,Uh,!0,!1))}}const a=new _t(.52,.5,.024,14),o=new ue(a,Oh);o.position.y=.158,o.userData.baseY=.158,o.userData.isWater=!0,o.receiveShadow=!0,t.add(o),n.push(o);const c=.52,l=.4,h=Jy+.004,u=h-l,d=(l+h)*.5;for(const g of s){const _=new bn(u,.02,c),m=new ue(_,Oh),p=Math.cos(g),S=-Math.sin(g);m.position.set(p*d,.155,S*d),m.rotation.y=g,m.userData.baseY=.155,m.userData.isWater=!0,m.receiveShadow=!0,t.add(m),n.push(m)}const f=e*1.7%6*(Math.PI/3)+Math.PI/6;if(!r(f)){const g=new ue(new hn(.055,0),eb);g.scale.set(1.25,.55,.95),g.position.set(Math.cos(f)*.56,.175,-Math.sin(f)*.56),g.castShadow=!0,g.receiveShadow=!0,t.add(g)}return{group:t,waterMeshes:n}}class tb{scene;sunLight;hemiLight;particleGroup=new ft;activePreset;targetSky;targetFogColor;targetSunColor;targetHemiSky;targetHemiGround;items=[];elapsed=0;constructor(e,t,n,i){this.scene=e,this.sunLight=t,this.hemiLight=n,this.scene.add(this.particleGroup);const r=es.presets.find(a=>a.id===i)??es.presets[0];this.activePreset=r,this.targetSky=new Pe(r.skyColor),this.targetFogColor=new Pe(r.fogColor),this.targetSunColor=new Pe(r.sunColor),this.targetHemiSky=new Pe(r.hemiSky),this.targetHemiGround=new Pe(r.hemiGround),this.scene.background=this.targetSky.clone(),this.scene.fog=new Kr(this.targetFogColor.clone(),r.fogNear,r.fogFar),this.sunLight.color.copy(this.targetSunColor),this.sunLight.intensity=r.sunIntensity,this.hemiLight.color.copy(this.targetHemiSky),this.hemiLight.groundColor.copy(this.targetHemiGround),this.rebuildParticles(r)}get preset(){return this.activePreset}setPreset(e){const t=es.presets.find(n=>n.id===e);return!t||t.id===this.activePreset.id?this.activePreset:(this.activePreset=t,this.targetSky.set(t.skyColor),this.targetFogColor.set(t.fogColor),this.targetSunColor.set(t.sunColor),this.targetHemiSky.set(t.hemiSky),this.targetHemiGround.set(t.hemiGround),this.rebuildParticles(t),t)}clearParticles(){for(const e of this.items){this.particleGroup.remove(e.mesh),e.mesh.geometry.dispose();const t=e.mesh.material;Array.isArray(t)?t.forEach(n=>n.dispose()):t.dispose()}this.items=[]}rebuildParticles(e){this.clearParticles();const t=e.particleDensity;for(let n=0;n<t;n++){let i,r;const a=new I,o=new I;let c=Math.random()*10+1;const l=(Math.random()-.5)*24,h=(Math.random()-.5)*24;if(e.particleType==="rain")i=new bn(.02,.55,.02),r=new It({color:14478581,transparent:!0,opacity:.48}),a.set(-1.3,-11.5-Math.random()*3,.4);else if(e.particleType==="fireflies")i=new Jr(.055+Math.random()*.03,6,6),r=new It({color:Math.random()<.5?16770202:16760435,transparent:!0,opacity:.85}),c=.6+Math.random()*4.4,a.set((Math.random()-.5)*.35,(Math.random()-.5)*.2,(Math.random()-.5)*.35);else if(e.particleType==="mist_dust")i=new Jr(.045+Math.random()*.04,5,5),r=new It({color:16055287,transparent:!0,opacity:.45}),c=.5+Math.random()*5,a.set(.28+Math.random()*.2,.04,(Math.random()-.5)*.15);else{i=new At(.08,.16,3);const d=[10404221,8958820,15450712,13083515];r=new It({color:d[n%d.length],transparent:!0,opacity:.82}),a.set(.65+Math.random()*.55,-.55-Math.random()*.35,(Math.random()-.5)*.4),o.set((Math.random()-.5)*3,(Math.random()-.5)*2.5,(Math.random()-.5)*3)}const u=new ue(i,r);u.position.set(l,c,h),e.particleType==="rain"&&(u.rotation.z=-.14),this.particleGroup.add(u),this.items.push({mesh:u,vel:a,phase:Math.random()*Math.PI*2,baseX:l,baseZ:h,rotSpeed:o})}}update(e){const t=Math.min(e,.05);this.elapsed+=t;const n=Math.min(1,t*2.8);this.scene.background instanceof Pe&&this.scene.background.lerp(this.targetSky,n),this.scene.fog instanceof Kr&&(this.scene.fog.color.lerp(this.targetFogColor,n),this.scene.fog.near+=(this.activePreset.fogNear-this.scene.fog.near)*n,this.scene.fog.far+=(this.activePreset.fogFar-this.scene.fog.far)*n),this.sunLight.color.lerp(this.targetSunColor,n),this.sunLight.intensity+=(this.activePreset.sunIntensity-this.sunLight.intensity)*n,this.hemiLight.color.lerp(this.targetHemiSky,n),this.hemiLight.groundColor.lerp(this.targetHemiGround,n);const i=this.activePreset.particleType;for(const r of this.items){const a=r.mesh.position;if(i==="fireflies"){a.x=r.baseX+Math.sin(this.elapsed*.6+r.phase)*1.1,a.z=r.baseZ+Math.cos(this.elapsed*.5+r.phase*1.3)*1.1,a.y+=Math.sin(this.elapsed*1.4+r.phase)*.18*t,a.y<.4&&(a.y=.4),a.y>5.4&&(a.y=5.4);const o=.35+.65*(.5+.5*Math.sin(this.elapsed*2.8+r.phase)),c=r.mesh.material;c.opacity=o*.9;const l=.75+o*.5;r.mesh.scale.setScalar(l)}else i==="rain"?(a.addScaledVector(r.vel,t),a.y<-.2&&(a.y=10+Math.random()*4,a.x=(Math.random()-.5)*22,a.z=(Math.random()-.5)*22)):i==="mist_dust"?(a.addScaledVector(r.vel,t),a.y+=Math.sin(this.elapsed*.7+r.phase)*.12*t,a.x>13&&(a.x=-13)):(a.x+=(r.vel.x+Math.sin(this.elapsed*1.1+r.phase)*.35)*t,a.y+=r.vel.y*t,a.z+=(r.vel.z+Math.cos(this.elapsed*.8+r.phase)*.25)*t,r.mesh.rotation.x+=r.rotSpeed.x*t,r.mesh.rotation.y+=r.rotSpeed.y*t,r.mesh.rotation.z+=r.rotSpeed.z*t,(a.y<.1||a.x>14)&&(a.y=7+Math.random()*4,a.x=-12+Math.random()*20,a.z=(Math.random()-.5)*20))}}}function io(s,e){const t=my[e];t&&s.traverse(n=>{if(n instanceof ue){const r=(Array.isArray(n.material)?n.material:[n.material]).map(a=>{if(a instanceof Qe){const o=t[a.name];if(o!==void 0){const c=a.clone();return c.color.setHex(o),c.needsUpdate=!0,c}}return a});n.material=Array.isArray(n.material)?r:r[0]}})}function so(s,e,t){const n=Math.PI/2,i=Math.abs(e*31+t*17+e*t*7);switch(s){case"tree_1":case"tree_2":case"tree_3":case"mountain_1":case"mountain_2":case"mountain_3":case"field_1":case"hex_base":return n+i%6*(Math.PI/3);default:return n}}function nb(){const s=[{q:2,r:-3,stack:["mountain","mountain","mountain"],animalId:"eagle"},{q:2,r:-2,stack:["mountain","mountain"],animalId:"snow_leopard"},{q:2,r:-1,stack:["soil","soil","tree"],animalId:"owl"},{q:2,r:0,stack:["soil","tree"],animalId:null},{q:2,r:1,stack:["tree"],animalId:"deer"},{q:1,r:-2,stack:["mountain"],animalId:null},{q:1,r:-1,stack:["water"],animalId:"frog"},{q:1,r:0,stack:["soil","tree"],animalId:"fox"},{q:1,r:1,stack:["field"],animalId:"bee"},{q:0,r:-2,stack:["water"],animalId:"koi"},{q:0,r:-1,stack:["water"],animalId:null},{q:0,r:0,stack:["building","building"],animalId:"cat"},{q:0,r:1,stack:["field"],animalId:"rabbit"},{q:0,r:2,stack:["soil","building"],animalId:null},{q:-1,r:-1,stack:["soil","soil","tree"],animalId:"panda"},{q:-1,r:0,stack:["water"],animalId:null},{q:-1,r:1,stack:["field"],animalId:null},{q:-1,r:2,stack:["mountain","building"],animalId:"stork"},{q:-2,r:-1,stack:["soil","tree"],animalId:"wolf"},{q:-2,r:0,stack:["tree"],animalId:null},{q:-2,r:1,stack:["water"],animalId:"duck"},{q:-2,r:2,stack:["field"],animalId:null},{q:-2,r:3,stack:["mountain","mountain"],animalId:"bat"}],e={};for(const t of s)e[bt(t.q,t.r)]={q:t.q,r:t.r,stack:[...t.stack],animalId:t.animalId};return e}const ro=new I(0,.2,-.2);function ao(s,e){const t=new si;for(let r=0;r<6;r++){const a=Math.PI/3*r+Math.PI/6,o=e*Math.cos(a),c=e*Math.sin(a);r===0?t.moveTo(o,c):t.lineTo(o,c)}t.closePath();const n=new ec;for(let r=0;r<6;r++){const a=Math.PI/3*r+Math.PI/6,o=s*Math.cos(a),c=s*Math.sin(a);r===0?n.moveTo(o,c):n.lineTo(o,c)}n.closePath(),t.holes.push(n);const i=new Lc(t);return i.rotateX(-Math.PI/2),i}class ib{assets;weather;container;renderer;scene;camera;controls;sunLight;hemiLight;boardGroup=new ft;setupGridGroup=new ft;outerForestGroup=new ft;tileVisuals=new Map;setupMeshes=new Map;raycaster=new dg;pointer=new re;sharedRingGeo=ao(.89,.96);sharedHaloGeo=ao(.78,.94);sharedHitGeo;sharedSubtleTrimGeo=ao(.955,1.005);sharedTrimMat=new It({color:7310165,transparent:!0,opacity:.42,side:zt,depthWrite:!1});sharedTrayGeo;sharedTrayMat=new Qe({color:12558461,roughness:.88,metalness:0,flatShading:!0});highlights={legalKeys:new Set,legalMode:"none",habitatFootprintKeys:new Set,hoveredKey:null};mode="title";activeSetupKeys=new Set;lastBoardRef={};titleOrbitAngle=0;currentBiome="forest";currentEnvSeed=202701;currentClearingRadius=6.2;envAnimated=[];setupTokenGroup=new ft;lastSetupStartingStacks={};rafId=0;lastTime=performance.now();elapsed=0;camLerpActive=!1;pointerDownPos=null;onHexClick=null;onHexHover=null;constructor(e,t){this.container=e,this.scene=new Vp,this.renderer=new Yx({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Yh,this.renderer.toneMapping=Jh,this.renderer.toneMappingExposure=1.05,e.appendChild(this.renderer.domElement);const n=(e.clientWidth||window.innerWidth)/Math.max(1,e.clientHeight||window.innerHeight);this.camera=new qt(38,n,.2,240),this.camera.position.copy(this.getTargetCamPos()),this.controls=new ny(this.camera,this.renderer.domElement),this.controls.target.copy(ro),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.enablePan=!0,this.controls.minDistance=5.5,this.controls.maxDistance=30,this.controls.maxPolarAngle=Math.PI*.43,this.controls.minPolarAngle=Math.PI*.14,this.controls.addEventListener("start",()=>{this.camLerpActive=!1}),this.controls.update(),this.hemiLight=new Km(14676727,9152118,.92),this.scene.add(this.hemiLight),this.sunLight=new ic(16774624,1.35),this.sunLight.position.set(10.5,16,9),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=2048,this.sunLight.shadow.mapSize.height=2048,this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=42;const i=12;this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.03,this.scene.add(this.sunLight);const r=new ic(13953269,.42);r.position.set(-12,8,-10),this.scene.add(r),this.sharedHitGeo=new _t(.98,.98,.55,6),this.sharedTrayGeo=new _t(1.06,1.09,.14,6),this.weather=new tb(this.scene,this.sunLight,this.hemiLight,t),this.assets=new Zy("./models"),this.scene.add(this.outerForestGroup),this.scene.add(this.boardGroup),this.scene.add(this.setupGridGroup),this.setupGridGroup.add(this.setupTokenGroup),this.setEnvironment(this.currentBiome,this.currentEnvSeed,this.currentClearingRadius),this.bindEvents(),this.assets.preloadAll(()=>{this.rebuildAllTileModels(),this.rebuildSetupStartingTokens()}),this.animate()}setCallbacks(e){this.onHexClick=e.onHexClick,this.onHexHover=e.onHexHover??null}setEnvironment(e,t,n){for(this.currentBiome=e,this.currentEnvSeed=t,n!==void 0&&(this.currentClearingRadius=n);this.outerForestGroup.children.length>0;)this.outerForestGroup.remove(this.outerForestGroup.children.pop());const i=ey(this.currentBiome,this.currentEnvSeed,this.currentClearingRadius);this.outerForestGroup.add(i.group),this.envAnimated=i.animatedMeshes}get environment(){return{biome:this.currentBiome,seed:this.currentEnvSeed}}resetCamera(){this.camLerpActive=!0}getTargetCamPos(){const e=Math.max(1,this.currentClearingRadius/6.2);return new I(0,10.6*e,14.4*e)}projectHexToScreen(e){const t=this.tileVisuals.get(e);if(!t)return null;const n=new I;t.root.getWorldPosition(n),n.y+=(t.animalBaseY||.4)+.55,n.project(this.camera);const i=this.renderer.domElement.getBoundingClientRect();return{x:i.left+(n.x*.5+.5)*i.width,y:i.top+(-n.y*.5+.5)*i.height}}setMode(e){const t=this.mode;this.mode=e,this.setupGridGroup.visible=e==="setup",this.boardGroup.visible=e!=="setup",this.controls.enableRotate=e!=="title",this.controls.enableZoom=e!=="title",e==="title"?this.syncBoard(nb()):e==="setup"?this.resetCamera():t==="title"&&this.resetCamera()}syncSetupPreview(e,t={}){this.activeSetupKeys=new Set(e),this.lastSetupStartingStacks=t,this.setupMeshes.size===0&&this.buildSetupPreviewDisk();let n=5.4;for(const[i,r]of this.setupMeshes.entries()){const a=this.activeSetupKeys.has(i),o=r.material;if(a){const c=Math.hypot(r.position.x,r.position.z)+1.05;c>n&&(n=c),o.color.setHex(10404221),o.opacity=1,o.transparent=!1,r.position.y=.12,r.scale.set(.985,1,.985)}else o.color.setHex(14213843),o.opacity=.28,o.transparent=!0,r.position.y=.04,r.scale.set(.92,.42,.92);o.needsUpdate=!0}Math.abs(n-this.currentClearingRadius)>.6&&this.setEnvironment(this.currentBiome,this.currentEnvSeed,n),this.rebuildSetupStartingTokens()}rebuildSetupStartingTokens(){for(;this.setupTokenGroup.children.length>0;)this.setupTokenGroup.remove(this.setupTokenGroup.children.pop());for(const[e,t]of Object.entries(this.lastSetupStartingStacks)){if(!this.activeSetupKeys.has(e)||!t||t.length===0)continue;const n=this.setupMeshes.get(e);if(!n)continue;const i=Zc(t),r=i==="water_1"?no([],1).group:this.assets.getClone(i);i!=="water_1"&&(r.rotation.y=Math.PI/2),r.position.set(n.position.x,.08,n.position.z),this.setupTokenGroup.add(r)}}syncBoard(e){this.lastBoardRef=e;const t=new Set(Object.keys(e));let n=5.4;for(const i of Object.values(e)){const r=Mi(i.q,i.r),a=Math.hypot(r.x,r.z)+1.05;a>n&&(n=a)}Math.abs(n-this.currentClearingRadius)>.65&&this.setEnvironment(this.currentBiome,this.currentEnvSeed,n);for(const[i,r]of this.tileVisuals.entries())t.has(i)||(this.boardGroup.remove(r.root),this.tileVisuals.delete(i));for(const[i,r]of Object.entries(e)){const a=Zc(r.stack),o=a==="water_1"?this.getWaterNeighborAngles(r,e):[],c=a==="water_1"?o.map(h=>h.toFixed(2)).sort().join(","):"";let l=this.tileVisuals.get(i);if(!l)l=this.createTileVisual(i,r,a,o,c),this.tileVisuals.set(i,l),this.boardGroup.add(l.root);else{if(l.modelKey!==a||a==="water_1"&&l.waterSignature!==c){if(l.root.remove(l.modelObj),a==="water_1"){const g=no(o,Math.abs(r.q*7+r.r*13));l.root.add(g.group),l.modelObj=g.group,l.waterMeshes=g.waterMeshes}else{const g=this.assets.getClone(a);g.rotation.y=so(a,r.q,r.r),l.root.add(g),l.modelObj=g,l.waterMeshes=this.extractWaterMeshes(g)}const f=l.modelKey!==a;l.modelKey=a,l.waterSignature=c,f&&(l.popProgress=0)}if(l.animalId!==r.animalId){if(l.animalObj&&(l.root.remove(l.animalObj),l.animalObj=null),l.animalId=r.animalId,r.animalId){const f=er(r.stack,r.animalId),g=this.assets.getClone(ha(r.animalId));io(g,r.animalId),g.position.set(f.x,f.y,f.z),g.scale.setScalar(f.scale),g.rotation.y=f.yawOffset,l.root.add(g),l.animalObj=g,l.animalTargetScale=f.scale,l.animalBaseY=f.y,l.animalPopProgress=0}}else if(l.animalObj&&r.animalId){const f=er(r.stack,r.animalId);l.animalObj.position.set(f.x,f.y,f.z),l.animalTargetScale=f.scale,l.animalBaseY=f.y,l.animalObj.rotation.y=f.yawOffset}l.ringMesh.position.y=on(r.stack),l.habitatHaloMesh.position.y=on(r.stack)-.004;const u=r.spiritId??null;l.spiritId!==u&&(l.spiritObj&&(l.root.remove(l.spiritObj),l.spiritObj=null),l.spiritId=u,u&&(l.spiritObj=this.makeSpiritCrystal(u),l.spiritObj.position.set(-.36,on(r.stack)+.34,.24),l.root.add(l.spiritObj))),l.sanctuaryId=r.sanctuaryId??null,l.sanctuaryRing.visible=!!l.sanctuaryId,l.sanctuaryRing.position.y=on(r.stack)+.01;const d=!!r.isArid&&!Xh(r,e);l.aridRing.visible=d,l.aridRing.position.y=on(r.stack)+.006}}this.applyHighlights()}makeSpiritCrystal(e){const t=qr.spirits.find(o=>o.id===e),n=new Pe(t?.color??"#8cd2ce"),i=new ft,r=new ue(new Ic(.18,0),new Qe({color:n,emissive:n,emissiveIntensity:.38,roughness:.12,metalness:.1,transparent:!0,opacity:.88,flatShading:!0}));i.add(r);const a=new ue(new Dc(.24,.018,6,16),new It({color:16777215,transparent:!0,opacity:.72}));return a.rotation.x=Math.PI/2,i.add(a),i}isWaterHex(e){return!!(e&&e.stack.length>0&&e.stack[e.stack.length-1]==="water")}getWaterNeighborAngles(e,t){const n=Mi(e.q,e.r),i=[];for(const r of Zt(e.q,e.r)){const a=t[bt(r.q,r.r)];if(this.isWaterHex(a)){const o=Mi(r.q,r.r);i.push(Math.atan2(-(o.z-n.z),o.x-n.x))}}return i}setHighlights(e){this.highlights=e,this.applyHighlights()}applyHighlights(){for(const[e,t]of this.tileVisuals.entries()){const n=this.highlights.legalKeys.has(e),i=this.highlights.habitatFootprintKeys.has(e),r=this.highlights.hoveredKey===e,a=t.ringMesh.material;n?(t.ringMesh.visible=!0,this.highlights.legalMode==="animal"?(a.color.setHex(r?16774100:16768910),a.opacity=r?.96:.78):this.highlights.legalMode==="spirit"?(a.color.setHex(r?16777215:8054240),a.opacity=r?.98:.82):this.highlights.legalMode==="sanctuary"?(a.color.setHex(r?16775392:16042084),a.opacity=r?.98:.82):(a.color.setHex(r?16777215:16054760),a.opacity=r?.92:.42)):r&&this.mode==="playing"?(t.ringMesh.visible=!0,a.color.setHex(16777215),a.opacity=.22):t.ringMesh.visible=!1,t.habitatHaloMesh.visible=i&&!n,t.hitMesh.position.y=on(this.lastBoardRef[e]?.stack??[])*.5+.1}}extractWaterMeshes(e){const t=[];return e.traverse(n=>{n.userData.isWater&&t.push(n)}),t}createTileVisual(e,t,n,i=[],r=""){const a=new ft,o=Mi(t.q,t.r);a.position.set(o.x,.08,o.z);const c=new ue(this.sharedTrayGeo,this.sharedTrayMat);c.position.y=-.04,c.receiveShadow=!0,c.castShadow=!0,a.add(c);let l,h;if(n==="water_1"){const P=no(i,Math.abs(t.q*7+t.r*13));l=P.group,h=P.waterMeshes}else l=this.assets.getClone(n),l.rotation.y=so(n,t.q,t.r),h=this.extractWaterMeshes(l);a.add(l);const u=new ue(this.sharedSubtleTrimGeo,this.sharedTrimMat);u.position.y=.204,a.add(u);const d=new It({visible:!1}),f=new ue(this.sharedHitGeo,d);f.position.y=.25,f.userData.hexKey=e,a.add(f);const g=new It({color:16777215,transparent:!0,opacity:.42,side:zt,depthWrite:!1}),_=new ue(this.sharedRingGeo,g);_.position.y=on(t.stack),_.visible=!1,a.add(_);const m=new It({color:16770209,transparent:!0,opacity:.36,side:zt,depthWrite:!1}),p=new ue(this.sharedHaloGeo,m);p.position.y=on(t.stack)-.004,p.visible=!1,a.add(p);let S=null,b=1,v=.2;if(t.animalId){const P=er(t.stack,t.animalId);S=this.assets.getClone(ha(t.animalId)),io(S,t.animalId),S.position.set(P.x,P.y,P.z),S.scale.setScalar(P.scale),S.rotation.y=P.yawOffset,b=P.scale,v=P.y,a.add(S)}const R=new ue(this.sharedHaloGeo,new It({color:16042084,transparent:!0,opacity:.78,side:zt,depthWrite:!1}));R.position.y=on(t.stack)+.01,R.visible=!!t.sanctuaryId,a.add(R);const C=new ue(this.sharedRingGeo,new It({color:13930060,transparent:!0,opacity:.78,side:zt,depthWrite:!1}));C.position.y=on(t.stack)+.006,C.visible=!!t.isArid,a.add(C);let A=null;return t.spiritId&&(A=this.makeSpiritCrystal(t.spiritId),A.position.set(-.36,on(t.stack)+.34,.24),a.add(A)),{key:e,coord:{q:t.q,r:t.r},root:a,modelKey:n,modelObj:l,animalId:t.animalId,animalObj:S,animalTargetScale:b,animalBaseY:v,spiritId:t.spiritId??null,spiritObj:A,sanctuaryId:t.sanctuaryId??null,sanctuaryRing:R,aridRing:C,hitMesh:f,ringMesh:_,habitatHaloMesh:p,waterMeshes:h,waterSignature:r,popProgress:1,animalPopProgress:1,baseY:0}}rebuildAllTileModels(){for(const e of this.tileVisuals.values()){const t=this.lastBoardRef[e.key];if(e.modelKey!=="water_1"){e.root.remove(e.modelObj);const n=this.assets.getClone(e.modelKey);n.rotation.y=t?so(e.modelKey,t.q,t.r):Math.PI/2,e.root.add(n),e.modelObj=n,e.waterMeshes=this.extractWaterMeshes(n)}if(e.animalId){e.animalObj&&e.root.remove(e.animalObj);const n=t?.stack??[],i=er(n,e.animalId),r=this.assets.getClone(ha(e.animalId));io(r,e.animalId),r.position.set(i.x,i.y,i.z),r.scale.setScalar(i.scale),r.rotation.y=i.yawOffset,e.root.add(r),e.animalObj=r,e.animalTargetScale=i.scale,e.animalBaseY=i.y}}}buildSetupPreviewDisk(){const e=Bh(Yt.customEditor.editableGridRadius),t=new _t(.97,.97,.24,6);for(const n of e){const i=bt(n.q,n.r),r=Mi(n.q,n.r),a=new Qe({color:10404221,roughness:.85,metalness:0,flatShading:!0}),o=new ue(t,a);o.position.set(r.x,.12,r.z),o.receiveShadow=!0,o.castShadow=!0,o.userData.hexKey=i,this.setupMeshes.set(i,o),this.setupGridGroup.add(o)}}pickHex(e,t){const n=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e-n.left)/n.width*2-1,this.pointer.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const i=this.mode==="setup"?Array.from(this.setupMeshes.values()):Array.from(this.tileVisuals.values()).map(a=>a.hitMesh),r=this.raycaster.intersectObjects(i,!1);return r.length===0?null:r[0].object.userData.hexKey??null}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",t=>{this.pointerDownPos={x:t.clientX,y:t.clientY}}),e.addEventListener("pointermove",t=>{const n=this.pickHex(t.clientX,t.clientY);n!==this.highlights.hoveredKey&&(this.highlights={...this.highlights,hoveredKey:n},this.applyHighlights(),this.onHexHover?.(n),e.style.cursor=n&&(this.mode==="setup"||this.highlights.legalKeys.has(n))?"pointer":"grab")}),e.addEventListener("pointerup",t=>{if(!this.pointerDownPos)return;const n=Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y);if(this.pointerDownPos=null,n<=6){const i=this.pickHex(t.clientX,t.clientY);i&&this.onHexClick&&this.onHexClick(i)}}),window.addEventListener("resize",this.handleResize)}handleResize=()=>{const e=this.container.clientWidth||window.innerWidth,t=Math.max(1,this.container.clientHeight||window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};animate=()=>{this.rafId=requestAnimationFrame(this.animate);const e=performance.now(),t=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.elapsed+=t,this.mode==="title"){this.titleOrbitAngle+=t*.14;const i=14.8;this.camera.position.set(Math.sin(this.titleOrbitAngle)*i,8.1+Math.sin(this.titleOrbitAngle*.7)*.45,Math.cos(this.titleOrbitAngle)*i),this.controls.target.set(0,-1.25,.85)}else if(this.camLerpActive){const i=this.getTargetCamPos(),r=Math.min(1,t*4.5);this.camera.position.lerp(i,r),this.controls.target.lerp(ro,r),this.camera.position.distanceTo(i)<.05&&this.controls.target.distanceTo(ro)<.05&&(this.camLerpActive=!1)}this.controls.update(),this.weather.update(t);for(const i of this.envAnimated)i.obj.position.y=i.baseY+Math.sin(this.elapsed*i.speed+i.phase)*i.amp,i.amp>.05&&(i.obj.rotation.z=Math.sin(this.elapsed*i.speed*.8+i.phase)*.045);const n=.5+.5*Math.sin(this.elapsed*3.2);for(const i of this.tileVisuals.values()){if(i.popProgress<1){i.popProgress=Math.min(1,i.popProgress+t*4.2);const r=i.popProgress,a=1+Math.sin(r*Math.PI)*.14*(1-r);i.modelObj.scale.set(1,a,1),i.modelObj.position.y=(1-r)*(1-r)*.22}else i.modelObj.scale.set(1,1,1),i.modelObj.position.y=0;if(i.animalObj&&i.animalId){const r=i.animalTargetScale;if(i.animalPopProgress<1){i.animalPopProgress=Math.min(1,i.animalPopProgress+t*4);const o=i.animalPopProgress,c=r*(.3+.7*o+Math.sin(o*Math.PI)*.22*(1-o));i.animalObj.scale.setScalar(c)}else i.animalObj.scale.setScalar(r);const a=ta(i.animalId);a==="insect"?i.animalObj.position.y=i.animalBaseY+Math.sin(this.elapsed*3.4+i.coord.q)*.032:a==="fish"?i.animalObj.position.y=i.animalBaseY+Math.sin(this.elapsed*2.1+i.coord.r)*.012:i.animalObj.position.y=i.animalBaseY}for(const r of i.waterMeshes){const a=r.userData.baseY??r.position.y;r.position.y=a+Math.sin(this.elapsed*1.9+i.coord.q*.9+i.coord.r*.6)*.008}if(i.spiritObj&&(i.spiritObj.rotation.y+=t*1.4,i.spiritObj.position.y=on(this.lastBoardRef[i.key]?.stack??[])+.34+Math.sin(this.elapsed*2.5+i.coord.q)*.06),i.ringMesh.visible&&this.highlights.legalKeys.has(i.key)){const r=i.ringMesh.material;this.highlights.hoveredKey===i.key?r.opacity=.94:this.highlights.legalMode==="animal"?r.opacity=.56+n*.34:r.opacity=.28+n*.2}if(i.habitatHaloMesh.visible){const r=i.habitatHaloMesh.material;r.opacity=.22+n*.2}}this.renderer.render(this.scene,this.camera)};dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.controls.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}const gt={water:{color:"#6FC2BE",stroke:"#3D8985",glyphColor:"#FFFFFF",short:"水",name:"溪水"},field:{color:"#ECC04C",stroke:"#AE841E",glyphColor:"#5B4006",short:"田",name:"田野"},soil:{color:"#A5754A",stroke:"#6E4826",glyphColor:"#FFF5E8",short:"土",name:"泥土"},tree:{color:"#73A652",stroke:"#446D2A",glyphColor:"#FFFFFF",short:"树",name:"树冠"},mountain:{color:"#919591",stroke:"#585C58",glyphColor:"#FFFFFF",short:"山",name:"山脉"},building:{color:"#CA6049",stroke:"#8B3726",glyphColor:"#FFFFFF",short:"屋",name:"建筑"}};function cc(s,e){switch(s){case"water":return`<path d="M12 3.8C12 3.8 6 10.6 6 14.8a6 6 0 0 0 12 0C18 10.6 12 3.8 12 3.8Z" fill="${e}" fill-opacity="0.95"/>
              <path d="M9.6 15.1c.2 1.3 1.2 2.2 2.4 2.4" stroke="${gt.water.stroke}" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.55"/>`;case"field":return`<path d="M12 19.8V5.2" stroke="${e}" stroke-width="1.9" stroke-linecap="round"/>
              <path d="M12 9.4 7.8 6.8M12 9.4l4.2-2.6M12 13.1l-4.6-2.7M12 13.1l4.6-2.7M12 16.8l-4-2.3M12 16.8l4-2.3" stroke="${e}" stroke-width="1.8" stroke-linecap="round"/>`;case"soil":return`<path d="M4.2 17.5h15.6l-2.6-8.2H6.8l-2.6 8.2Z" fill="${e}" fill-opacity="0.95"/>
              <path d="M8.5 13.4h7" stroke="${gt.soil.stroke}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>`;case"tree":return`<path d="M12 3.5 6.4 11h3.1l-4 6h13l-4-6h3.1L12 3.5Z" fill="${e}" fill-opacity="0.96"/>
              <rect x="10.8" y="16.8" width="2.4" height="3.7" rx="0.6" fill="${e}"/>`;case"mountain":return`<path d="M3.2 18.8 10.6 5.2l4.2 6.8 2.2-3.4 3.8 10.2H3.2Z" fill="${e}" fill-opacity="0.95"/>
              <path d="M10.6 5.2 8.2 9.7l1.8-.9 1.3 1.2 1.5-1.1-2.2-3.7Z" fill="${gt.mountain.stroke}" fill-opacity="0.28"/>`;case"building":return`<path d="M3.5 11.4 12 4.2l8.5 7.2h-2.1v8.2H5.6v-8.2H3.5Z" fill="${e}" fill-opacity="0.96"/>
              <rect x="10.1" y="13.5" width="3.8" height="6.1" rx="0.7" fill="${gt.building.stroke}"/>`;case"any":return`<text x="12" y="16.4" text-anchor="middle" font-size="13.5" font-weight="800" fill="${e}" font-family="system-ui, sans-serif">?</text>`}}function Qr(s,e=20,t="circle"){const n=s==="any",i=n?"#E5DDD0":gt[s].color,r=n?"#8D8478":gt[s].stroke,a=n?"#5C544B":gt[s].glyphColor,o=n?' stroke-dasharray="2.5 2"':"",c=t==="hex"?`<polygon points="22.2,12 17.1,20.8 6.9,20.8 1.8,12 6.9,3.2 17.1,3.2" fill="${i}" stroke="${r}" stroke-width="1.7"${o} stroke-linejoin="round"/>`:`<circle cx="12" cy="12" r="10.3" fill="${i}" stroke="${r}" stroke-width="1.6"${o}/>`;return`<svg class="token-badge-svg" width="${e}" height="${e}" viewBox="0 0 24 24" aria-hidden="true">
    ${c}
    <g transform="translate(2.4,2.4) scale(0.8)">${cc(s,a)}</g>
  </svg>`}function yi(s,e=24){return Qr(s,e,"circle")}function sb(s,e,t){const n=[];for(let i=0;i<6;i++){const r=Math.PI/3*i+Math.PI/6;n.push(`${(s+t*Math.cos(r)).toFixed(2)},${(e+t*Math.sin(r)).toFixed(2)}`)}return n.join(" ")}function Xu(s){if(s.require&&s.require.length>0)return[...s.require];if(s.requireTop){const e=s.requireHeight??1,t=[];for(let n=0;n<e-1;n++)t.push("any");return t.push(s.requireTop),t}return["any"]}function kh(s){return s==="any"?"#DDD4C6":gt[s].color}function rb(s){return s==="any"?"#8D8478":gt[s].stroke}function Fh(s){return s==="any"?"#5C544B":gt[s].glyphColor}function ab(s){return s==="any"?"任":gt[s].short}function Lr(s,e=!1){const t=e?22:26,n=s.pattern.map(d=>{const f=Mi(d.dq,d.dr,t);return{req:d,x:f.x,y:f.z}}),i=t+(e?7:9);let r=1/0,a=-1/0,o=1/0,c=-1/0;for(const d of n)r=Math.min(r,d.x-i),a=Math.max(a,d.x+i),o=Math.min(o,d.y-i),c=Math.max(c,d.y+i);const l=Math.max(76,a-r),h=Math.max(54,c-o),u=n.map(({req:d,x:f,y:g})=>{const _=Xu(d),m=_[_.length-1],p=d.isTarget?"#B74832":"rgba(65,78,68,0.42)",S=d.isTarget?e?2.4:2.8:1.3;let b="";if(_.length===1){const C=_[0],A=e?1.02:1.22,P=(f-12*A).toFixed(1),M=(g-12*A).toFixed(1);b=`<g transform="translate(${P},${M}) scale(${A.toFixed(2)})">${cc(C,Fh(C))}</g>`}else{const C=_.length,A=e?C===3?6:7.2:C===3?7.2:8.6,P=e?C===3?11.4:14:C===3?13.6:16.5,M=g+(C-1)*P/2;b=_.map((x,L)=>{const z=M-L*P,O=x==="any"?' stroke-dasharray="2 1.5"':"",B=A*1.48/24,W=(f-12*B).toFixed(1),V=(z-12*B).toFixed(1);return`<circle cx="${f.toFixed(1)}" cy="${z.toFixed(1)}" r="${A.toFixed(1)}" fill="${kh(x)}" stroke="${rb(x)}" stroke-width="1.2"${O}/>
                    <g transform="translate(${W},${V}) scale(${B.toFixed(3)})">${cc(x,Fh(x))}</g>`}).join("")}const v=d.isTarget?`<circle cx="${(f+t*.62).toFixed(1)}" cy="${(g-t*.56).toFixed(1)}" r="${e?6:7}" fill="#FFF9EC" stroke="#B74832" stroke-width="1.6"/>
           <circle cx="${(f+t*.62).toFixed(1)}" cy="${(g-t*.56).toFixed(1)}" r="${e?2.4:2.9}" fill="#C9614B"/>`:"",R=_.length>1?`<circle cx="${(f-t*.6).toFixed(1)}" cy="${(g+t*.5).toFixed(1)}" r="${e?5.6:6.4}" fill="rgba(255,255,255,0.95)" stroke="rgba(45,58,48,0.34)" stroke-width="0.9"/>
             <text x="${(f-t*.6).toFixed(1)}" y="${(g+t*.5+(e?2.9:3.3)).toFixed(1)}" text-anchor="middle" font-size="${e?8.2:9.4}" font-weight="800" fill="#2A372D">${_.length}</text>`:"";return`<g>
        <polygon points="${sb(f,g,t-.9)}" fill="${kh(m)}" fill-opacity="${_.length===1?"0.86":"0.26"}" stroke="${p}" stroke-width="${S}" stroke-linejoin="round"/>
        ${b}
        ${v}
        ${R}
      </g>`}).join("");return`<svg class="pattern-svg" viewBox="${r.toFixed(1)} ${o.toFixed(1)} ${l.toFixed(1)} ${h.toFixed(1)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${u}</svg>`}function oo(s){return`<div class="recipe-row">${[...s.pattern].sort((n,i)=>Number(i.isTarget)-Number(n.isTarget)).map(n=>{const i=Xu(n),r=i.map(c=>Qr(c,13,"circle")).join('<span class="recipe-plus">+</span>'),a=n.requireTop?`任意底座(${n.requireHeight??2}层)顶层为${gt[n.requireTop].name}`:i.map(c=>c==="any"?"任意":gt[c].name).join(" → "),o=i.map(ab).join("");return`<span class="recipe-chip ${n.isTarget?"is-target":""}" title="${Ke(n.isTarget?`放置动物格：${a}`:`邻格需求：${a}`)}">${r}<span class="recipe-txt">${o}</span></span>`}).join("")}</div>`}function Dr(){return`<div class="token-legend" aria-label="方块标志图例">
    ${lc.map(e=>`<span class="legend-item">${Qr(e,16,"circle")}<span>${gt[e].short}</span></span>`).join("")}
    <span class="legend-sep"></span>
    <span class="legend-item"><span class="legend-target-dot"></span><span>落点</span></span>
    <span class="legend-item">${Qr("any",16,"circle")}<span>任意底</span></span>
  </div>`}function ob(s){return[...s.pattern].sort((t,n)=>Number(n.isTarget)-Number(t.isTarget)).map(t=>{const n=t.isTarget?'<span class="rule-badge target">落点格</span>':'<span class="rule-badge">邻格</span>';let i="";if(t.requireTop){const r=t.requireHeight??2,a=gt[t.requireTop].name;i=`<strong>${r} 层${a}</strong>（下层可为任意底座：泥土 / 山脉 / 建筑，顶层为${a}）`}else if(t.require&&t.require.length>0){const r=t.require.map(a=>gt[a].name).join(" → ");i=t.require.length===1?`<strong>1 层${r}</strong>`:`<strong>${t.require.length} 层叠放</strong>：${r}`}return`<li class="rule-line">${n}<span class="rule-desc">${i}</span></li>`}).join("")}function Ke(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const co=[{id:"base",label:"原版核心教程",badge:"必读",summary:"6 步快速上手《自然和弦 / Harmonies》单人模式全部核心规则。",steps:[{title:"1. 游戏目标与地形画卷",body:"你的目标是在 5-4-5-4-5 的六边形土地上铺设溪水、麦田、泥土、树木、山脉与建筑，构建动物偏爱的立体栖息地。终局总分 = 地形景观分 + 动物卡分（+ 可选扩展分）。",tips:["拖拽画面可自由旋转视角，滚轮/双指可缩放。","左上角总分胶囊点击可随时展开实时计分明细。","右上/顶栏的「纯净观赏」按钮可一键隐藏界面欣赏森林画卷。"]},{title:"2. 每回合行动流程（支持穿插）",body:"每回合点击底部「拿取地形」，从 3 组公共方块中任选 1 组（3 枚）逐枚放置。放置第 1、2 枚途中，你随时可以穿插「拿取 1 张动物卡」或「放置动物」。放完 3 枚后点击「结束回合」，其余未选的 2 组（6 枚）将被弃置。",tips:["每回合最多拿取 1 张动物卡，个人卡栏上限 4 张。","放完动物后若出现新匹配，同一回合放置动物次数不限！","点击「结束回合」前支持「撤销」；但拿取新的公共动物卡后撤销栈会截断至此节点，防止刷牌。"]},{title:"3. 硬性堆叠白名单（关键！）",body:"地形方块不是随便叠的，程序严格按规则表校验：高亮光环出现的格子才是合法落点。且只要某格已放置了动物，就永远不能再往上叠任何方块！",tips:["空地：可放 6 种任意方块。","泥土（1层）：可叠泥土、树冠、建筑；泥土（2层）：仅可叠树冠（长成 3 层巨松！）。","山脉（1层）：可叠山脉、建筑；山脉（2层）：仅可叠山脉（合成 3 层雪山！）。","建筑（1层）：仅可叠建筑（2层红顶楼）；水 / 田野 / 绿树冠 / 3层山 / 2层建筑：均已封顶，不可再叠。"]},{title:"4. 动物栖息地卡与 6 方向旋转",body:"每张动物卡展示一种立体地形构型。程序会自动识别全部 6 个平面旋转方向（每次 60°），但不支持镜像翻转！满足构型时，右侧个人卡会泛起金色呼吸光并显示「可落位 ×N」。",tips:["点击立绘或「放大」按钮可查看超清大图与完整中文摆放规则。","红圈标志代表最终放置动物的那一格，其他邻格即使已有动物也能复用参与判定！","卡片上所有分值槽全部放满后自动归档，腾出 1 个个人卡位。"]},{title:"5. A 面五大地形计分规则",body:"树木按高度计分（1/3/7，裸泥土 0 分）；山脉必须与至少 1 座山相邻才计分（1/3/7，孤山 0 分）；田野按连通块计算（≥2 格每片得 5 分）；2 层建筑周围 ≥3 种不同顶层颜色得 5 分；河流按最长连续水路计分（2/3/4/5/6 格 = 2/5/8/11/15 分，超过 6 格每多 1 格 +4 分）。",tips:["记住：孤山得 0 分，单格田野得 0 分，未封绿顶的裸泥土得 0 分！","建筑必须升到 2 层（土+屋 / 山+屋 / 屋+屋），1 层小屋本身不得分。"]},{title:"6. 终局触发与太阳评级",body:"当回合末补池时资源袋剩余不足 9 枚，或棋盘剩余空地格 ≤ 2 格时，即刻进入终局结算。总分按官方单人太阳表换算（40/70/90/110/130/140/150/160 分对应 1–8 ☀，叠加 A 面 +1☀、未带自然之灵 +2☀ 修正）。",tips:["如果手牌某枚块在全盘没有任何合法落点，系统会自动提示弃置防止死锁。","进度会自动保存，下次打开可在主页直接点击「继续对局」。"]}]},{id:"side_b",label:"B 面 · 岛屿模式",badge:"原版 B 面",summary:"河流不再按长度计分，而是化作分隔大陆的海洋！",steps:[{title:"用溪水切割出多座独立岛屿",body:"在 B 面（岛屿模式）下，其他地形与动物规则完全不变，唯独水域计分变为：每一片被「水」完全隔开的独立陆地连通块（哪怕只有 1 格！）统一得 5 分。",tips:["尽量用纤细的水链将棋盘切成 3–5 座小岛，收益往往远超 A 面单条长河！","B 面太阳评级修正为 +0☀（因为合理切岛上限更高）。"]}]},{id:"spirits",label:"自然之灵",badge:"原版进阶",summary:"共 10 张灵卡，开局 2 选 1，解锁专属终局全局加成！",steps:[{title:"1. 开局 2 选 1（占用 1 个卡位）",body:"开启「自然之灵」后，进入对局会先从 10 张灵卡中随机抽出 2 张供你挑选 1 张。注意：自然之灵会占用你 4 个个人卡位中的 1 个（剩余最多同时持有 3 张普通动物卡）。"},{title:"2. 达成构型唤醒灵晶",body:"当棋盘满足灵卡上的构型时，点击顶栏或右侧的灵卡并放到目标格上，即可召唤一枚悬浮发光的透明灵晶（该灵晶不阻碍动物得分，一旦放置即锁定解锁终局加分）。",tips:["未放置灵晶时，该灵卡终局加分为 0 分，请务必提前规划构型！","常见加成示例：玄龟（每水+2）、蜻蜓（≥2水系各+7）、彩蝶（≥1田各+5）、灵猫（建筑群各+4）、青鹿（≥2层树各+4）。"]}]},{id:"crescendo_sanctuary",label:"共鸣 · 圣地板块",badge:"扩展包",summary:"《共鸣渐强》圣地模块：建立双色共鸣圣地，按邻格同色计分。",steps:[{title:"1. 领取与激活圣地",body:"开启「圣地板块」后，底部出现「扩展」入口，每回合可从 3 张公开圣地中领取 1 张（个人上限 4 张）。当棋盘上存在某格与邻格恰好组成该圣地的双色相邻组合时，点击圣地卡即可在该格点亮金色圣地光环！"},{title:"2. 圣地终局计分",body:"已完成的圣地会根据它 6 个邻格中「顶层颜色与圣地双色之一相同」的地块数量计分：每相邻 1 格 +3 分（最高可达 +18 分！）。",tips:["圣地放在双色交汇的中心枢纽位置得分最高。"]}]},{id:"crescendo_whisper",label:"共鸣 · 低语生物",badge:"扩展包",summary:"《共鸣渐强》低语模块：收集生态协同目标，放大构筑收益。",steps:[{title:"聆听自然低语获得协同加分",body:"开启「低语生物」后，每回合可从公开池领取 1 张低语协同卡（上限 2 张）。这些微小生物会实时评估你的整个森林并自动累加额外分数！",tips:["示例：微光珊瑚（与动物相邻的每个水格 +3）、林荫菌菇（与动物相邻的每个树格 +2）、夏夜萤火（每只动物 +2）、金橡果实（每株 3 层巨松 +4）。","随时打开左上角分数明细可查看当前低语得分贡献。"]}]},{id:"crescendo_boards",label:"共鸣 · C / D 面板块",badge:"扩展包",summary:"全新挑战布局：中央圣庭（C 面）与干旱荒原（D 面）。",steps:[{title:"C 面：中央镂空圣庭",body:"棋盘正中央 (0,0) 格被镂空移除，形成环形建造体验。同时建筑规则升级：2 层建筑必须被 ≥4 种不同顶层颜色包围，达标后每座直接得 8 分（3 种不再得分）！"},{title:"D 面：干旱荒原与灌溉",body:"开局棋盘会随机生成 3–4 个橙褐色虚环标注的「干旱格」。在干旱格上建造树木、田野或建筑时暂时不得分——只要在其任意相邻 6 格内放置 1 格「溪水」完成灌溉，橙环即刻消失并恢复正常计分！"}]}],cb={mammal:"兽类",bird:"鸟类",amphibian:"两栖",fish:"鱼类",insect:"昆虫",bat:"翼手"},Nr={A:{label:"A 溪流",tip:"最长连续溪流计分（经典）",tutorial:"base"},B:{label:"B 岛屿",tip:"被水隔开的每座岛屿 +5 分",tutorial:"side_b"},C:{label:"C 圣庭",tip:"中央镂空，4色邻格建筑 +8 分",tutorial:"crescendo_boards"},D:{label:"D 干旱",tip:"干旱格需邻水灌溉才得分",tutorial:"crescendo_boards"}};class lb{uiRoot;scene;sound=new nd;screen="title";state;customHexKeys=new Set;selectedPresetId;selectedBiome="forest";envSeed=Math.floor(Math.random()*9e5)+1e4;setupEditMode="terrain";setupBrush="water";startingStacks={};gameOptions={...Tn};terrainDrawerOpen=!1;animalModalOpen=!1;expansionModalOpen=!1;expansionTab="sanctuaries";scorePopoverOpen=!1;dockCollapsed=!1;zenView=!1;hoveredCardId=null;zoomedCard=null;startModalOpen=!1;coachActive=!1;coachKind="base";coachStep=0;tutorialOpen=!1;tutorialTopic="base";portraitDismissed=!1;isNewBest=!1;activeToastId=null;toastTimer=null;visibleToast=null;popupLayer;constructor(e,t){this.uiRoot=t,this.scene=new ib(e,es.presets[0].id),this.sound.setWeatherAmbience(es.presets[0].particleType);const n=da(),i=Yt.presets[0];this.selectedPresetId=n?.selectedPresetId??i.id,this.selectedBiome=n?.biome??"forest",this.envSeed=n?.envSeed??Math.floor(Math.random()*9e5)+1e4,this.customHexKeys=new Set(n?.customHexKeys??i.hexes.map(r=>bt(r.q,r.r))),this.state=Bd(i.id),this.scene.setEnvironment(this.selectedBiome,this.envSeed),this.popupLayer=document.createElement("div"),this.popupLayer.className="popup-layer",document.body.appendChild(this.popupLayer),this.scene.setMode("title"),this.scene.setCallbacks({onHexClick:r=>this.handleHexClick(r)}),this.bindUiDelegation(),window.addEventListener("keydown",r=>{r.key==="Escape"&&(this.zoomedCard?(this.zoomedCard=null,this.render()):this.tutorialOpen?(this.tutorialOpen=!1,this.render()):this.expansionModalOpen?(this.expansionModalOpen=!1,this.render()):this.animalModalOpen&&(this.animalModalOpen=!1,this.render()))}),this.render()}scoreExtras(){return{options:this.state.options,chosenSpirit:this.state.chosenSpirit,spiritPlacedKey:this.state.spiritPlacedKey,personalSanctuaries:this.state.personalSanctuaries,personalWhispers:this.state.personalWhispers}}computeCurrentScore(){return ua(this.state.board,this.state.personalCards,this.state.archivedCards,Et,this.scoreExtras())}spawnScorePopup(e,t,n="score"){const i=this.scene.projectHexToScreen(e);if(!i)return;const r=document.createElement("div");r.className=`score-popup ${n}`,r.textContent=t,r.style.left=`${i.x}px`,r.style.top=`${i.y}px`,this.popupLayer.appendChild(r),window.setTimeout(()=>r.remove(),1250)}showToastIfNew(){const e=this.state.lastNotification;!e||e.id===this.activeToastId||(this.activeToastId=e.id,this.visibleToast={message:e.message,kind:e.kind},this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.visibleToast=null,this.render()},3e3))}countStartingTokens(){let e=0;for(const[t,n]of Object.entries(this.startingStacks))this.customHexKeys.has(t)&&(e+=n.length);return e}getMaxStartingTokens(){return Yt.customEditor.maxStartingTokens}paintStartingHex(e){if(!this.customHexKeys.has(e)){this.visibleToast={message:"请先在「编辑地块」启用此格",kind:"warning"},this.scheduleToastClear(),this.render();return}if(this.setupBrush==="erase"){this.startingStacks[e]?.length&&(delete this.startingStacks[e],this.sound.playUndo(),this.scene.syncSetupPreview(this.customHexKeys,this.startingStacks),this.render());return}const t=this.getMaxStartingTokens();if(this.countStartingTokens()>=t){this.visibleToast={message:`开局预设最多放置 ${t} 枚方块`,kind:"warning"},this.scheduleToastClear(),this.render();return}const n=this.startingStacks[e]?[...this.startingStacks[e]]:[],i=jc(e);if(!ea({q:i.q,r:i.r,stack:n,animalId:null},this.setupBrush)){this.visibleToast={message:"该叠放组合不符合规则白名单",kind:"warning"},this.scheduleToastClear(),this.render();return}n.push(this.setupBrush),this.startingStacks[e]=n,this.sound.playPlaceToken(this.setupBrush,n.length),this.scene.syncSetupPreview(this.customHexKeys,this.startingStacks),this.render()}toggleSetupHex(e){if(this.setupEditMode==="starting"){this.paintStartingHex(e);return}const t=Yt.customEditor.minActiveHexes,n=Yt.customEditor.maxActiveHexes;if(this.customHexKeys.has(e)){if(this.customHexKeys.size<=t){this.visibleToast={message:`至少保留 ${t} 个地块`,kind:"warning"},this.scheduleToastClear(),this.render();return}this.customHexKeys.delete(e),delete this.startingStacks[e]}else{if(this.customHexKeys.size>=n){this.visibleToast={message:`最多包含 ${n} 个地块`,kind:"warning"},this.scheduleToastClear(),this.render();return}this.customHexKeys.add(e)}this.sound.playClick(),this.selectedPresetId="custom",this.scene.syncSetupPreview(this.customHexKeys,this.startingStacks),this.render()}scheduleToastClear(){this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.visibleToast=null,this.render()},2200)}handleHexClick(e){if(this.screen!=="title"){if(this.screen==="setup"){this.toggleSetupHex(e);return}if(this.screen==="playing"){if(this.state.activeSpiritMode){const t=Wd(this.state,e);if(t!==this.state){this.sound.playArchiveCard(),this.spawnScorePopup(e,"灵晶唤醒!","archive"),this.commitState(t);return}}if(this.state.activeSanctuaryId){const t=Xd(this.state,this.state.activeSanctuaryId,e);if(t!==this.state){this.sound.playArchiveCard(),this.spawnScorePopup(e,"圣地共鸣!","archive"),this.commitState(t);return}}if(this.state.activeAnimalCardId){const t=this.computeCurrentScore().total,n=this.state.archivedCards.length,i=Jd(this.state,this.state.activeAnimalCardId,e);if(i!==this.state){const a=ua(i.board,i.personalCards,i.archivedCards,Et,{options:i.options,chosenSpirit:i.chosenSpirit,spiritPlacedKey:i.spiritPlacedKey,personalSanctuaries:i.personalSanctuaries,personalWhispers:i.personalWhispers}).total-t;i.archivedCards.length>n?(this.sound.playArchiveCard(),this.spawnScorePopup(e,a>0?`+${a} 归档!`:"归档!","archive")):(this.sound.playPlaceAnimal(),a>0&&this.spawnScorePopup(e,`+${a}`,"score")),this.commitState(i);return}}if(this.state.selectedHandIndex!==null&&this.state.handTokens.length>0){const t=this.state.handTokens[this.state.selectedHandIndex],n=Zd(this.state,e);if(n!==this.state){const i=n.board[e]?.stack.length??1;this.sound.playPlaceToken(t,i),this.commitState(n)}}}}}commitState(e){this.state=e,this.screen=e.phase,this.hoveredCardId=null;const t=this.computeCoachStep(e);if(this.coachActive&&t>this.coachStep&&(this.coachStep=t,this.coachStep>=7&&el()),this.showToastIfNew(),this.syncSceneHighlights(),this.scene.setMode(this.screen),(this.screen==="playing"||this.screen==="ended")&&this.scene.syncBoard(this.state.board),this.screen==="playing")cf({state:this.state,weatherId:this.scene.weather.preset.id,customHexKeys:Array.from(this.customHexKeys),selectedPresetId:this.selectedPresetId,biome:this.selectedBiome,envSeed:this.envSeed,savedAt:Date.now()});else if(this.screen==="ended"){lf();const n=this.computeCurrentScore().total;this.isNewBest=hf(n),this.sound.playEndgame(),this.terrainDrawerOpen=!1,this.animalModalOpen=!1,this.expansionModalOpen=!1,this.scorePopoverOpen=!1}this.render()}syncSceneHighlights(){if(this.screen!=="playing"){this.scene.setHighlights({legalKeys:new Set,legalMode:"none",habitatFootprintKeys:new Set,hoveredKey:null});return}if(this.state.activeSpiritMode&&this.state.chosenSpirit){const t=new Set(lo(this.state.board,this.state.chosenSpirit));this.scene.setHighlights({legalKeys:t,legalMode:"spirit",habitatFootprintKeys:new Set,hoveredKey:null});return}if(this.state.activeSanctuaryId){const t=this.state.personalSanctuaries.find(n=>n.def.id===this.state.activeSanctuaryId);if(t){const n=new Set(ho(this.state.board,t.def));this.scene.setHighlights({legalKeys:n,legalMode:"sanctuary",habitatFootprintKeys:new Set,hoveredKey:null});return}}const e=this.hoveredCardId??this.state.activeAnimalCardId;if(e){const t=this.state.personalCards.find(n=>n.card.id===e);if(t){const n=Os(this.state.board,t.card),i=new Set(n.map(a=>a.targetKey)),r=new Set;for(const a of n)for(const o of a.footprintKeys)r.add(o);this.scene.setHighlights({legalKeys:i,legalMode:"animal",habitatFootprintKeys:r,hoveredKey:null});return}}if(this.state.selectedHandIndex!==null&&this.state.handTokens.length>0){const t=this.state.handTokens[this.state.selectedHandIndex];if(this.coachActive&&this.coachKind==="base"&&t==="tree"&&this.state.board["0,0"]?.stack.join(",")==="soil"){this.scene.setHighlights({legalKeys:new Set(["0,0"]),legalMode:"animal",habitatFootprintKeys:new Set(["0,1"]),hoveredKey:null});return}if(this.coachActive&&this.coachKind==="side_b"&&t==="water"&&this.state.board["0,0"]?.stack.length===0){this.scene.setHighlights({legalKeys:new Set(["0,0"]),legalMode:"spirit",habitatFootprintKeys:new Set,hoveredKey:null});return}const n=new Set(zh(this.state.board,t));this.scene.setHighlights({legalKeys:n,legalMode:"terrain",habitatFootprintKeys:new Set,hoveredKey:null});return}this.scene.setHighlights({legalKeys:new Set,legalMode:"none",habitatFootprintKeys:new Set,hoveredKey:null})}resolveTutorialKindForOptions(e){return e.enableCrescendo&&(e.crescendoSanctuaries||e.crescendoWhispers)?"crescendo":e.enableSpirits?"spirits":e.boardSide==="B"?"side_b":"base"}getTutorialKindLabel(e){switch(e){case"side_b":return"B面岛屿实战教学（切岛 +5 分）";case"spirits":return"自然之灵实战教学（2选1 + 唤醒灵晶加分）";case"crescendo":return"共鸣渐强实战教学（圣地板块 + 低语生物）";default:return"原版基础实战教学（拿块、叠放、动物落位）"}}computeCoachStep(e){if(!this.coachActive)return 0;if(this.coachKind==="side_b")return e.board["0,0"]?.stack.includes("water")?3:e.selectedGroupThisTurn?2:this.terrainDrawerOpen?1:0;if(this.coachKind==="spirits")return e.chosenSpirit?e.spiritPlacedKey?3:e.activeSpiritMode?2:1:0;if(this.coachKind==="crescendo"){const r=e.personalSanctuaries.length>0,a=e.personalSanctuaries.some(c=>c.completed),o=e.personalWhispers.length>0;return r?a?o?5:this.expansionModalOpen?4:3.5:e.activeSanctuaryId?3:2:this.expansionModalOpen?1:0}if(e.turnNumber>=2)return 7;if(!e.selectedGroupThisTurn)return this.terrainDrawerOpen?1:0;const t=!!(e.board["0,0"]?.animalId==="fox"||e.personalCards.some(r=>r.card.id==="fox"&&r.placedCount>0));return!(e.board["0,0"]?.stack.join(",")==="soil,tree")&&!t?2:e.personalCards.some(r=>r.card.id==="fox")||t?t?e.handTokens.length>0?6:7:5:this.animalModalOpen?4:3}getCoachPrompt(){if(!this.coachActive||this.screen!=="playing")return null;const e=this.state;if(this.coachKind==="side_b")return e.board["0,0"]?.stack.includes("water")?{stepLabel:"完成",text:"看！一格水就把棋盘切成了 2 座独立岛屿，总分里的「岛屿分」已从 5 涨到 10（每座岛 +5 分）！点「结束回合」或开启新局吧。",isDone:!0}:e.selectedGroupThisTurn?{stepLabel:"3/3",text:"把「水」放到正中央金色缺口格，立刻一分为二形成 2 座独立岛屿（+10 分）！"}:this.terrainDrawerOpen?{stepLabel:"2/3",text:"选第 1 组「水 · 田 · 树」，我们用来切岛！",target:"group-0"}:{stepLabel:"1/3",text:"欢迎来到 B 面岛屿模式！先点「拿取地形」，准备用溪水切开陆地。",target:"terrain-btn"};if(this.coachKind==="spirits")return e.chosenSpirit?e.spiritPlacedKey?{stepLabel:"完成",text:"灵晶已唤醒！点左上角总分明细可看到「自然之灵 +4」。之后每多放 1 格水，终局都会额外 +2 分！",isDone:!0}:e.activeSpiritMode?{stepLabel:"3/3",text:"太好了！点棋盘上泛青光的溪水格，召唤悬浮灵晶解锁「每水 +2 分」！"}:{stepLabel:"2/3",text:"棋盘已备好 2 格水 + 1 格田！点右侧发光的「玄龟之灵」卡准备唤醒。",target:"spirit-card"}:{stepLabel:"1/3",text:"开启「自然之灵」后先 2 选 1（注意会占 1 个个人卡位）。点选「玄龟之灵」看看！",target:"spirit-pick-0"};if(this.coachKind==="crescendo"){const n=e.personalSanctuaries.length>0,i=e.personalSanctuaries.some(a=>a.completed),r=e.personalWhispers.length>0;return n?i?r?{stepLabel:"完成",text:"恭喜掌握《共鸣渐强》！圣地（邻格同色+3）与低语（生态协同）已实时计入左上角总分明细，快来试试吧！",isDone:!0}:this.expansionModalOpen&&this.expansionTab==="whispers"?{stepLabel:"4/5",text:"聆听「夏夜萤火（每只动物 +2 分）」，看看和棋盘上小鸭的协同加分！",target:"wh-take-0"}:this.expansionModalOpen?{stepLabel:"4/5",text:"圣地已激活！切到「低语生物」标签页体验生态协同卡。",target:"exp-tab-wh"}:{stepLabel:"4/5",text:"圣地激活成功！点「扩展」去领取 1 张「低语生物」协同卡。",target:"exp-btn"}:e.activeSanctuaryId?{stepLabel:"3/5",text:"回到棋盘！点金色高亮的水格，点亮圣地共鸣光环（立刻获得邻格同色 +3 分）！"}:this.expansionModalOpen?{stepLabel:"3/5",text:"棋盘已有「水+田」相邻！点下方「金岸圣地」的「共鸣激活」。",target:"sanc-act"}:{stepLabel:"3/5",text:"再点「扩展」去激活刚才领取的「金岸圣地」！",target:"exp-btn"}:this.expansionModalOpen?{stepLabel:"2/5",text:"在「圣地板块」中领取「金岸圣地（水+田）」——邻格每有水或田 +3 分！",target:"sanc-take-0"}:{stepLabel:"1/5",text:"共鸣渐强教学！先点底部发光的「扩展」按钮打开圣地与低语面板。",target:"exp-btn"}}let t=this.coachStep;switch(e.turnNumber>=2?t=7:e.selectedGroupThisTurn?e.board["0,0"]?.stack.join(",")!=="soil,tree"&&!e.board["0,0"]?.animalId?t=2:!e.personalCards.some(n=>n.card.id==="fox")&&!e.board["0,0"]?.animalId?t=this.animalModalOpen?4:3:e.board["0,0"]?.animalId?e.handTokens.length>0?t=6:t=7:t=5:t=this.terrainDrawerOpen?1:0,this.coachStep=t,t){case 0:return{stepLabel:"1/7",text:"先点底部发光的「拿取地形」，挑一组地形方块。",target:"terrain-btn"};case 1:return{stepLabel:"2/7",text:"点第 1 组「树 · 水 · 土」，收入本回合手牌！",target:"group-0"};case 2:return{stepLabel:"3/7",text:"点发光的棕色泥土格，把「树」种在土上长成 2 层树！"};case 3:return{stepLabel:"4/7",text:"放块中途也能拿卡！点底部「拿取动物」看看有哪些动物。",target:"animal-btn"};case 4:return{stepLabel:"5/7",text:"「红狐」刚好喜欢泥土+树和旁边的麦田，点它「收入卡栏」。",target:"fox-pick"};case 5:return e.activeAnimalCardId==="fox"?{stepLabel:"6/7",text:"现在点棋盘上金色呼吸光的树格，把红狐请到树下吧！"}:{stepLabel:"6/7",text:"右侧「红狐」亮金光了！先点一下这张卡，准备安置它。",target:"fox-card"};case 6:return{stepLabel:"7/7",text:"太棒了！把剩下的「水」连到已有溪水旁试试，再放完「土」。"};default:return e.turnNumber>=2?{stepLabel:"完成",text:"恭喜学会全部核心玩法！你可以继续这局，或随时开启正式新局。",isDone:!0}:{stepLabel:"收尾",text:"点「结束回合」，未选的 2 组会自动弃置并进入下一轮！",target:"end-turn",isDone:!1}}}async requestLandscapeFullscreen(e=!1){const t=document.documentElement,n=!!(document.fullscreenElement||document.webkitFullscreenElement);try{n||(typeof t.requestFullscreen=="function"?await t.requestFullscreen({navigationUI:"hide"}):typeof t.webkitRequestFullscreen=="function"&&await t.webkitRequestFullscreen())}catch{}const i=screen.orientation;try{if(i&&typeof i.lock=="function"){await i.lock("landscape"),this.portraitDismissed=!1,this.render();return}}catch{}e||(this.visibleToast={message:"若未自动旋转，请关闭手机竖屏锁定并横拿屏幕（或添加到主屏幕启动）",kind:"info"},this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.visibleToast=null,this.render()},3600),this.render())}maybeAutoLandscape(){window.innerHeight>window.innerWidth&&window.innerWidth<=920&&this.requestLandscapeFullscreen(!0)}startGuidedTutorial(e="base"){this.maybeAutoLandscape(),this.sound.playEndTurn(),this.coachActive=!0,this.coachKind=e,this.coachStep=0,this.startModalOpen=!1,this.tutorialOpen=!1,this.terrainDrawerOpen=!1,this.animalModalOpen=!1,this.expansionModalOpen=!1,this.expansionTab="sanctuaries",this.scorePopoverOpen=!1,this.zenView=!1,this.selectedBiome=e==="side_b"?"ocean":"forest",this.scene.setEnvironment(this.selectedBiome,e==="side_b"?202721:202708);const t=Hd(e);this.gameOptions={...t.options},this.commitState(t)}launchNewMatch(e=!1){if(e){this.startGuidedTutorial();return}this.coachActive=!1,this.maybeAutoLandscape(),this.sound.playEndTurn(),this.envSeed=Math.floor(Math.random()*9e5)+1e4,this.scene.setEnvironment(this.selectedBiome,this.envSeed);const t=Array.from(this.customHexKeys).map(jc),n=Or(t,this.selectedPresetId==="custom"?null:this.selectedPresetId,Math.random,Et,void 0,this.startingStacks,this.gameOptions);this.isNewBest=!1,this.startModalOpen=!1,this.terrainDrawerOpen=!1,this.animalModalOpen=!1,this.expansionModalOpen=!1,this.expansionTab="sanctuaries",this.scorePopoverOpen=!1,this.zenView=!1,this.commitState(n)}bindUiDelegation(){let e=null,t=null,n=!1;const i=()=>{e!==null&&(window.clearTimeout(e),e=null),t=null};this.uiRoot.addEventListener("pointerdown",r=>{if(i(),r.target.closest("button, .zoom-pip-btn"))return;const a=r.target.closest(".personal-card[data-id]"),o=r.target.closest(".public-animal-card[data-id]"),c=a??o;if(!c)return;t={x:r.clientX,y:r.clientY};const l=c.dataset.id,h=a?"personal":"public",u=c.dataset.index!==void 0?Number(c.dataset.index):void 0;e=window.setTimeout(()=>{if(e=null,n=!0,this.sound.playClick(),typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(18)}catch{}this.zoomedCard={cardId:l,source:h,publicIndex:u},this.render()},420)}),this.uiRoot.addEventListener("pointermove",r=>{t&&Math.hypot(r.clientX-t.x,r.clientY-t.y)>10&&i()}),this.uiRoot.addEventListener("pointerup",i),this.uiRoot.addEventListener("pointercancel",i),this.uiRoot.addEventListener("pointerleave",i),this.uiRoot.addEventListener("pointerover",r=>{if(this.screen!=="playing")return;const o=r.target.closest(".personal-card[data-id]")?.dataset.id??null;o!==this.hoveredCardId&&(this.hoveredCardId=o,this.syncSceneHighlights())}),this.uiRoot.addEventListener("pointerout",r=>{if(this.screen!=="playing"||!this.hoveredCardId)return;const a=r.relatedTarget;(!a||!a.closest(".personal-card[data-id]"))&&(this.hoveredCardId=null,this.syncSceneHighlights())}),this.uiRoot.addEventListener("click",r=>{if(n){n=!1,r.preventDefault(),r.stopPropagation();return}this.sound.unlock();const a=r.target.closest("[data-action]");if(!a){r.target.classList.contains("modal-backdrop")&&(this.zoomedCard?(this.zoomedCard=null,this.render()):this.tutorialOpen?(this.tutorialOpen=!1,this.render()):this.startModalOpen?(this.startModalOpen=!1,this.render()):this.expansionModalOpen?(this.expansionModalOpen=!1,this.render()):this.animalModalOpen&&(this.animalModalOpen=!1,this.render()));return}switch(a.dataset.action){case"quick-start":this.sound.playClick(),this.startModalOpen=!0,this.render();break;case"close-start-modal":this.sound.playClick(),this.startModalOpen=!1,this.render();break;case"confirm-start-match":this.launchNewMatch(!1);break;case"start-context-tutorial":this.startGuidedTutorial(this.resolveTutorialKindForOptions(this.gameOptions));break;case"start-live-tutorial":{const c=a.dataset.kind??"base";this.startGuidedTutorial(c);break}case"apply-rule-preset":{this.sound.playClick();const c=a.dataset.tier;c==="beginner"?this.gameOptions={boardSide:"A",enableSpirits:!1,enableCrescendo:!1,crescendoSanctuaries:!1,crescendoWhispers:!1}:c==="intermediate"?this.gameOptions={boardSide:"B",enableSpirits:!0,enableCrescendo:!1,crescendoSanctuaries:!1,crescendoWhispers:!1}:this.gameOptions={...this.gameOptions,enableSpirits:!0,enableCrescendo:!0,crescendoSanctuaries:!0,crescendoWhispers:!0},this.render();break}case"dismiss-coach":this.sound.playClick(),this.coachActive=!1,el(),this.render();break;case"start-game":case"play-again":this.launchNewMatch(!1);break;case"force-landscape":this.sound.playClick(),this.requestLandscapeFullscreen(!1);break;case"dismiss-portrait":this.sound.playClick(),this.portraitDismissed=!0,this.render();break;case"continue-game":{const c=da();if(c){this.maybeAutoLandscape(),this.sound.playEndTurn(),this.selectedPresetId=c.selectedPresetId,this.customHexKeys=new Set(c.customHexKeys),this.selectedBiome=c.biome??"forest",this.envSeed=c.envSeed??this.envSeed,this.scene.setEnvironment(this.selectedBiome,this.envSeed);const l=this.scene.weather.setPreset(c.weatherId);this.sound.setWeatherAmbience(l.particleType);const h={...c.state,options:c.state.options??{...Tn},spiritChoices:c.state.spiritChoices??[],chosenSpirit:c.state.chosenSpirit??null,spiritPlacedKey:c.state.spiritPlacedKey??null,activeSpiritMode:!1,sanctuaryDeck:c.state.sanctuaryDeck??[],publicSanctuaries:c.state.publicSanctuaries??[],personalSanctuaries:c.state.personalSanctuaries??[],tookSanctuaryThisTurn:c.state.tookSanctuaryThisTurn??!1,activeSanctuaryId:null,whisperDeck:c.state.whisperDeck??[],publicWhispers:c.state.publicWhispers??[],personalWhispers:c.state.personalWhispers??[],tookWhisperThisTurn:c.state.tookWhisperThisTurn??!1};this.gameOptions={...h.options},this.zenView=!1,this.commitState(h)}break}case"open-setup":case"back-to-setup":{this.sound.playClick(),this.startModalOpen=!1,this.coachActive=!1,this.screen="setup",this.scene.setMode("setup"),this.scene.setEnvironment(this.selectedBiome,this.envSeed),this.scene.syncSetupPreview(this.customHexKeys,this.startingStacks),this.terrainDrawerOpen=!1,this.animalModalOpen=!1,this.expansionModalOpen=!1,this.scorePopoverOpen=!1,this.zenView=!1,this.render();break}case"back-to-title":{this.sound.playClick(),this.startModalOpen=!1,this.coachActive=!1,this.screen="title",this.scene.setMode("title"),this.terrainDrawerOpen=!1,this.animalModalOpen=!1,this.expansionModalOpen=!1,this.scorePopoverOpen=!1,this.zenView=!1,this.render();break}case"open-tutorial":{r.stopPropagation(),this.sound.playClick(),this.tutorialTopic=a.dataset.topic??"base",this.tutorialOpen=!0,this.render();break}case"set-tutorial-topic":{this.sound.playClick(),this.tutorialTopic=a.dataset.topic??"base",this.render();break}case"close-tutorial":{this.sound.playClick(),this.tutorialOpen=!1,this.render();break}case"set-board-side":{this.sound.playClick(),this.gameOptions={...this.gameOptions,boardSide:a.dataset.side},this.render();break}case"toggle-opt":{this.sound.playClick();const c=a.dataset.opt;if(c==="enableSpirits")this.gameOptions={...this.gameOptions,enableSpirits:!this.gameOptions.enableSpirits};else if(c==="enableCrescendo"){const l=!this.gameOptions.enableCrescendo;this.gameOptions={...this.gameOptions,enableCrescendo:l,crescendoSanctuaries:!!l,crescendoWhispers:!!l}}else c==="crescendoSanctuaries"?this.gameOptions={...this.gameOptions,crescendoSanctuaries:!this.gameOptions.crescendoSanctuaries,enableCrescendo:!0}:c==="crescendoWhispers"&&(this.gameOptions={...this.gameOptions,crescendoWhispers:!this.gameOptions.crescendoWhispers,enableCrescendo:!0});this.render();break}case"pick-spirit":{this.sound.playTakeCard();const c=Number(a.dataset.index);this.commitState(Gd(this.state,c));break}case"toggle-spirit-mode":{this.sound.playClick(),this.commitState(Vd(this.state));break}case"toggle-expansion-modal":{this.sound.playClick(),this.expansionModalOpen=!this.expansionModalOpen,this.expansionModalOpen&&(this.expansionTab=this.state.options.crescendoSanctuaries?"sanctuaries":"whispers"),this.animalModalOpen=!1,this.terrainDrawerOpen=!1,this.render();break}case"close-expansion-modal":{this.sound.playClick(),this.expansionModalOpen=!1,this.render();break}case"set-expansion-tab":{this.sound.playClick(),this.expansionTab=a.dataset.tab??"sanctuaries",this.render();break}case"take-sanctuary":{const c=qd(this.state,Number(a.dataset.index));c!==this.state&&(this.sound.playTakeCard(),this.commitState(c));break}case"activate-sanctuary":{this.sound.playClick(),this.expansionModalOpen=!1,this.commitState($d(this.state,a.dataset.id));break}case"take-whisper":{const c=jd(this.state,Number(a.dataset.index));c!==this.state&&(this.sound.playTakeCard(),this.commitState(c));break}case"set-biome":{this.sound.playClick(),this.selectedBiome=a.dataset.biome,this.envSeed=Math.floor(Math.random()*9e5)+1e4,this.scene.setEnvironment(this.selectedBiome,this.envSeed),this.render();break}case"shuffle-env":{this.sound.playClick(),this.envSeed=Math.floor(Math.random()*9e5)+1e4,this.scene.setEnvironment(this.selectedBiome,this.envSeed),this.render();break}case"set-setup-mode":{this.sound.playClick(),this.setupEditMode=a.dataset.mode??"terrain",this.render();break}case"set-setup-brush":{this.sound.playClick(),this.setupBrush=a.dataset.brush??"water",this.setupEditMode="starting",this.render();break}case"clear-starting":{this.sound.playUndo(),this.startingStacks={},this.scene.syncSetupPreview(this.customHexKeys,this.startingStacks),this.render();break}case"select-preset":{this.sound.playClick();const c=Yt.presets.find(l=>l.id===a.dataset.id);if(c){this.selectedPresetId=c.id,this.customHexKeys=new Set(c.hexes.map(l=>bt(l.q,l.r)));for(const l of Object.keys(this.startingStacks))this.customHexKeys.has(l)||delete this.startingStacks[l];this.scene.syncSetupPreview(this.customHexKeys,this.startingStacks),this.render()}break}case"toggle-setup-hex":this.toggleSetupHex(a.dataset.key);break;case"set-weather":{this.sound.playClick();const c=this.scene.weather.setPreset(a.dataset.id);this.sound.setWeatherAmbience(c.particleType),this.render();break}case"toggle-sound":this.sound.toggleMute(),this.render();break;case"reset-camera":this.sound.playClick(),this.scene.resetCamera();break;case"toggle-zen":this.sound.playClick(),this.zenView=!this.zenView,this.terrainDrawerOpen=!1,this.animalModalOpen=!1,this.expansionModalOpen=!1,this.scorePopoverOpen=!1,this.render();break;case"toggle-score":this.sound.playClick(),this.scorePopoverOpen=!this.scorePopoverOpen,this.render();break;case"toggle-terrain-drawer":this.sound.playClick(),this.terrainDrawerOpen=!this.terrainDrawerOpen,this.animalModalOpen=!1,this.expansionModalOpen=!1,this.render();break;case"pick-group":{this.sound.playClick();const c=Kd(this.state,Number(a.dataset.index));this.terrainDrawerOpen=!1,this.commitState(c);break}case"select-hand":this.sound.playClick(),this.commitState(Yd(this.state,Number(a.dataset.index)));break;case"toggle-animal-modal":this.sound.playClick(),this.animalModalOpen=!this.animalModalOpen,this.terrainDrawerOpen=!1,this.expansionModalOpen=!1,this.render();break;case"close-animal-modal":this.sound.playClick(),this.animalModalOpen=!1,this.render();break;case"zoom-card":{r.stopPropagation(),this.sound.playClick(),this.zoomedCard={cardId:a.dataset.id,source:a.dataset.source??"personal",publicIndex:a.dataset.index!==void 0?Number(a.dataset.index):void 0},this.render();break}case"close-zoom":this.sound.playClick(),this.zoomedCard=null,this.render();break;case"zoom-primary-action":{if(!this.zoomedCard)break;const c=this.zoomedCard;if(this.zoomedCard=null,c.source==="public"&&c.publicIndex!==void 0){const l=Jc(this.state,c.publicIndex);if(l!==this.state){this.sound.playTakeCard(),this.animalModalOpen=!1,this.commitState(l);break}}else if(c.source==="personal"){this.sound.playClick(),this.commitState(Qc(this.state,c.cardId));break}this.render();break}case"pick-animal-card":{const c=Jc(this.state,Number(a.dataset.index));c!==this.state&&(this.sound.playTakeCard(),this.animalModalOpen=!1,this.commitState(c));break}case"toggle-personal-card":this.sound.playClick(),this.commitState(Qc(this.state,a.dataset.id));break;case"toggle-dock":this.sound.playClick(),this.dockCollapsed=!this.dockCollapsed,this.render();break;case"undo":this.sound.playUndo(),this.commitState(Qd(this.state));break;case"end-turn":this.sound.playEndTurn(),this.commitState(ef(this.state));break}})}renderSoundIcon(){return this.sound.isMuted?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>':'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'}renderPortraitGuard(){return this.portraitDismissed?"":`<div class="portrait-guard interactive" role="dialog" aria-modal="true" aria-label="建议横屏游玩">
      <div class="portrait-card glass">
        <div class="rotate-phone-icon" aria-hidden="true">
          <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <rect x="14" y="6" width="20" height="36" rx="4"/>
            <line x1="22" y1="36" x2="26" y2="36"/>
          </svg>
        </div>
        <h2>建议横屏全屏游玩</h2>
        <p>本游戏为横屏 3D 棋盘设计，点击下方按钮可尝试自动切换全屏横屏，或直接把手机横过来。</p>
        <button class="start-btn" data-action="force-landscape">一键全屏横屏</button>
        <button class="portrait-skip-btn" data-action="dismiss-portrait">先继续竖屏看看</button>
        <div class="portrait-pwa-tip">提示：浏览器菜单「添加到主屏幕」后打开可默认全屏横屏</div>
      </div>
    </div>`}renderTitleScreen(){const e=da(),t=kr(),n=e?ua(e.state.board,e.state.personalCards,e.state.archivedCards).total:0;return`
      <div class="title-top-controls interactive">
        ${this.renderWeatherBar()}
        <button class="icon-pill glass mobile-only-btn" data-action="force-landscape" title="全屏横屏">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
        </button>
        <button class="icon-pill glass" data-action="toggle-sound" title="${this.sound.isMuted?"开启音效":"静音"}">${this.renderSoundIcon()}</button>
      </div>
      <div class="title-overlay">
        <div class="title-hero">
          <div class="title-kicker">SOLO 3D ECOLOGY STRATEGY</div>
          <h1 class="title-logo">自然和弦</h1>
          <div class="title-en">HARMONY 3D</div>
          ${t>0?`<div class="best-badge glass">历史最佳 · ${t} 分</div>`:""}
          <div class="title-actions interactive">
            <button class="title-btn primary" data-action="quick-start">开始游戏</button>
            ${e?`<button class="title-btn glass" data-action="continue-game">继续对局<span class="save-meta">第 ${e.state.turnNumber} 回合 · ${n} 分</span></button>`:""}
            <button class="title-btn glass" data-action="start-live-tutorial">手把手教学</button>
            <button class="title-btn glass" data-action="open-setup">世界设置</button>
          </div>
        </div>
      </div>
      ${this.renderStartConfigModal()}
      ${this.renderTutorialModal()}
      ${this.renderPortraitGuard()}
    `}renderStartConfigModal(){if(!this.startModalOpen)return"";const e=this.gameOptions.boardSide==="A"&&!this.gameOptions.enableSpirits&&!this.gameOptions.enableCrescendo,t=this.gameOptions.boardSide==="B"&&this.gameOptions.enableSpirits&&!this.gameOptions.enableCrescendo,n=this.gameOptions.enableSpirits&&this.gameOptions.enableCrescendo&&this.gameOptions.crescendoSanctuaries&&this.gameOptions.crescendoWhispers,i=this.resolveTutorialKindForOptions(this.gameOptions);return`<div class="modal-backdrop interactive lightbox-backdrop">
      <div class="start-config-modal glass" role="dialog" aria-modal="true" aria-label="开始游戏推荐设置">
        <div class="modal-header">
          <div>
            <h2>准备开始 · 推荐配置</h2>
            <p class="start-modal-sub">第一次玩？建议先关闭进阶扩展，体验最纯粹的原版乐趣！</p>
          </div>
          <div class="setup-head-actions">
            <button class="home-inline-btn" data-action="open-setup">地图/生态</button>
            <button class="close-btn" data-action="close-start-modal">×</button>
          </div>
        </div>

        <div class="modal-scroll-body">
          <div class="tier-grid">
            <button class="tier-card ${e?"active":""}" data-action="apply-rule-preset" data-tier="beginner">
              <div class="tier-top"><strong>新手推荐</strong><span class="rec-tag">建议首次</span></div>
              <div class="tier-desc">A 面溪流 · 纯净原版<br/>不开自然之灵与扩展</div>
            </button>
            <button class="tier-card ${t?"active":""}" data-action="apply-rule-preset" data-tier="intermediate">
              <div class="tier-top"><strong>进阶挑战</strong></div>
              <div class="tier-desc">B 面岛屿 · 开启自然之灵<br/>暂不开共鸣渐强</div>
            </button>
            <button class="tier-card ${n?"active":""}" data-action="apply-rule-preset" data-tier="full">
              <div class="tier-top"><strong>完全体验</strong></div>
              <div class="tier-desc">全开自然之灵 + 共鸣渐强<br/>（圣地板块 + 低语生物）</div>
            </button>
          </div>

          <div class="start-switch-box">
            <div class="start-side-row">
              <span class="sw-label">板块规则面</span>
              <div class="side-pills">
                ${["A","B","C","D"].map(r=>`<button class="biome-chip ${this.gameOptions.boardSide===r?"active":""}" data-action="set-board-side" data-side="${r}">${Nr[r].label}</button>`).join("")}
              </div>
            </div>
            <div class="toggle-row">
              <button class="toggle-pill ${this.gameOptions.enableSpirits?"on":""}" data-action="toggle-opt" data-opt="enableSpirits">
                <span>自然之灵（10 灵卡）<em class="sw-hint">首次建议关</em></span>
                <span class="switch-dot">${this.gameOptions.enableSpirits?"开":"关"}</span>
              </button>
              <button class="q-btn" data-action="open-tutorial" data-topic="spirits">?</button>
            </div>
            <div class="toggle-row">
              <button class="toggle-pill ${this.gameOptions.enableCrescendo?"on":""}" data-action="toggle-opt" data-opt="enableCrescendo">
                <span>共鸣渐强扩展包<em class="sw-hint">熟悉原版后再开</em></span>
                <span class="switch-dot">${this.gameOptions.enableCrescendo?"开":"关"}</span>
              </button>
              <button class="q-btn" data-action="open-tutorial" data-topic="crescendo_sanctuary">?</button>
            </div>
            ${this.gameOptions.enableCrescendo?`<div class="sub-toggle-row">
                    <button class="sub-toggle ${this.gameOptions.crescendoSanctuaries?"on":""}" data-action="toggle-opt" data-opt="crescendoSanctuaries">圣地板块 ${this.gameOptions.crescendoSanctuaries?"✓":"×"}</button>
                    <button class="sub-toggle ${this.gameOptions.crescendoWhispers?"on":""}" data-action="toggle-opt" data-opt="crescendoWhispers">低语生物 ${this.gameOptions.crescendoWhispers?"✓":"×"}</button>
                  </div>`:""}
            <div class="matched-tut-note">点击下方「教学」将直接进入：<strong>${this.getTutorialKindLabel(i)}</strong></div>
          </div>
        </div>

        <div class="start-modal-foot two-btn">
          <button class="start-tut-btn glass" data-action="start-context-tutorial">教学</button>
          <button class="start-btn start-go-btn" data-action="confirm-start-match">开始游戏</button>
        </div>
      </div>
    </div>`}renderCoachBubble(){const e=this.getCoachPrompt();return e?`<div class="coach-bubble glass interactive" role="status" aria-live="polite">
      <div class="coach-head">
        <span class="coach-tag">手把手引导 · ${e.stepLabel}</span>
        <button class="mini-zoom-link" data-action="${e.isDone?"open-tutorial":"dismiss-coach"}">${e.isDone?"其他教学":"跳过"}</button>
      </div>
      <div class="coach-text">${Ke(e.text)}</div>
      ${e.isDone?`<div class="coach-done-actions">
              <button class="turn-action-btn glass" data-action="dismiss-coach">继续这局</button>
              <button class="pick-card-btn" data-action="play-again">开始正式新局</button>
            </div>`:""}
    </div>`:""}renderMiniHexEditor(){const e=Bh(Yt.customEditor.editableGridRadius),t=13.5;let n=1/0,i=-1/0,r=1/0,a=-1/0;const c=e.map(l=>{const h=Mi(l.q,l.r,t);return n=Math.min(n,h.x-t-3),i=Math.max(i,h.x+t+3),r=Math.min(r,h.z-t-3),a=Math.max(a,h.z+t+3),{c:l,x:h.x,y:h.z,k:bt(l.q,l.r)}}).map(({c:l,x:h,y:u,k:d})=>{const f=this.gameOptions.boardSide==="C"&&l.q===0&&l.r===0,g=!f&&this.customHexKeys.has(d),_=g?this.startingStacks[d]:void 0,m=_&&_.length>0?_[_.length-1]:null,p=[];for(let R=0;R<6;R++){const C=Math.PI/3*R+Math.PI/6;p.push(`${(h+(t-1.1)*Math.cos(C)).toFixed(1)},${(u+(t-1.1)*Math.sin(C)).toFixed(1)}`)}const S=f?"rgba(130,130,130,0.22)":m?gt[m].color:g?"#9EC17D":"rgba(205,216,198,0.38)",b=m?gt[m].stroke:g?"#6E9950":"rgba(91,107,94,0.24)",v=f?`<text x="${h.toFixed(1)}" y="${(u+3.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#666" pointer-events="none">×</text>`:_&&_.length>0?`<text x="${h.toFixed(1)}" y="${(u+3.6).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${m==="field"?"#5B4006":"#FFFFFF"}" pointer-events="none">${_.length>1?_.length:gt[m].short}</text>`:"";return`<g><polygon class="mini-hex" data-action="toggle-setup-hex" data-key="${d}" points="${p.join(" ")}" fill="${S}" stroke="${b}" stroke-width="1.2"/>${v}</g>`}).join("");return`<svg class="mini-hex-svg" viewBox="${n.toFixed(1)} ${r.toFixed(1)} ${(i-n).toFixed(1)} ${(a-r).toFixed(1)}" aria-label="自定义地图编辑器">${c}</svg>`}renderSetup(){const e=Yt.customEditor.minActiveHexes,t=Yt.customEditor.maxActiveHexes,n=this.getMaxStartingTokens(),i=this.countStartingTokens(),r=Vu.map(l=>`<button class="biome-chip ${this.selectedBiome===l.id?"active":""}" data-action="set-biome" data-biome="${l.id}" title="${Ke(l.desc)}">${Ke(l.name)}</button>`).join(""),a=["A","B","C","D"].map(l=>`<button class="biome-chip ${this.gameOptions.boardSide===l?"active":""}" data-action="set-board-side" data-side="${l}" title="${Nr[l].tip}">${Nr[l].label}</button>`).join(""),o=Yt.presets.map(l=>`<button class="preset-btn ${this.selectedPresetId===l.id?"active":""}" data-action="select-preset" data-id="${l.id}">
          <div class="p-name">${Ke(l.name)}</div>
          <div class="p-desc">${Ke(l.description)}</div>
        </button>`).join(""),c=this.setupEditMode==="starting"?`<div class="brush-bar">
            ${lc.map(l=>`<button class="brush-btn ${this.setupBrush===l?"active":""}" data-action="set-setup-brush" data-brush="${l}" title="${gt[l].name}">${yi(l,17)}<span>${gt[l].short}</span></button>`).join("")}
            <button class="brush-btn erase ${this.setupBrush==="erase"?"active":""}" data-action="set-setup-brush" data-brush="erase" title="清除单格预设">清</button>
          </div>`:"";return`
      <aside class="setup-panel glass interactive">
        <div class="setup-head">
          <div class="brand-title">世界设置</div>
          <div class="setup-head-actions">
            <button class="home-inline-btn" data-action="open-tutorial" data-topic="base">教程</button>
            <button class="home-inline-btn" data-action="back-to-title">‹ 主页</button>
          </div>
        </div>

        <div class="setup-section-label">
          <span>规则板块面</span>
          <button class="mini-zoom-link" data-action="open-tutorial" data-topic="${Nr[this.gameOptions.boardSide].tutorial}">查看规则</button>
        </div>
        <div class="biome-grid">${a}</div>

        <div class="setup-section-label"><span>扩展与进阶模块（均可独立开关）</span></div>
        <div class="toggle-group">
          <div class="toggle-row">
            <button class="toggle-pill ${this.gameOptions.enableSpirits?"on":""}" data-action="toggle-opt" data-opt="enableSpirits">
              <span>自然之灵（10 灵卡）</span><span class="switch-dot">${this.gameOptions.enableSpirits?"开":"关"}</span>
            </button>
            <button class="q-btn" data-action="open-tutorial" data-topic="spirits" title="自然之灵教程">?</button>
          </div>
          <div class="toggle-row">
            <button class="toggle-pill ${this.gameOptions.enableCrescendo?"on":""}" data-action="toggle-opt" data-opt="enableCrescendo">
              <span>共鸣渐强扩展包</span><span class="switch-dot">${this.gameOptions.enableCrescendo?"开":"关"}</span>
            </button>
            <button class="q-btn" data-action="open-tutorial" data-topic="crescendo_sanctuary" title="共鸣渐强教程">?</button>
          </div>
          ${this.gameOptions.enableCrescendo?`<div class="sub-toggle-row">
                  <button class="sub-toggle ${this.gameOptions.crescendoSanctuaries?"on":""}" data-action="toggle-opt" data-opt="crescendoSanctuaries">圣地板块 ${this.gameOptions.crescendoSanctuaries?"✓":"×"}</button>
                  <button class="q-btn sm" data-action="open-tutorial" data-topic="crescendo_sanctuary">?</button>
                  <button class="sub-toggle ${this.gameOptions.crescendoWhispers?"on":""}" data-action="toggle-opt" data-opt="crescendoWhispers">低语生物 ${this.gameOptions.crescendoWhispers?"✓":"×"}</button>
                  <button class="q-btn sm" data-action="open-tutorial" data-topic="crescendo_whisper">?</button>
                </div>`:""}
        </div>

        <div class="setup-section-label">
          <span>外围环境风格</span>
          <button class="mini-zoom-link" data-action="shuffle-env">换一处风景</button>
        </div>
        <div class="biome-grid">${r}</div>

        <div class="setup-section-label"><span>地图预设</span></div>
        <div class="preset-list">${o}</div>

        <div class="mini-editor-wrap">
          <div class="setup-mode-tabs">
            <button class="mode-tab ${this.setupEditMode==="terrain"?"active":""}" data-action="set-setup-mode" data-mode="terrain">编辑地块 (${this.customHexKeys.size}/${t})</button>
            <button class="mode-tab ${this.setupEditMode==="starting"?"active":""}" data-action="set-setup-mode" data-mode="starting">开局方块 (${i}/${n})</button>
          </div>
          ${c}
          ${this.renderMiniHexEditor()}
          <div class="mini-editor-foot">
            <span>限 ${e}–${t} 格 · 预设从袋中扣除</span>
            ${i>0?'<button class="mini-zoom-link" data-action="clear-starting">清空</button>':""}
          </div>
        </div>
        <button class="start-btn" data-action="start-game">进入世界开始对局</button>
      </aside>
      <div class="setup-hint glass">可直接拖拽旋转 3D 预览，或点击 3D 地块${this.setupEditMode==="starting"?"摆放开局方块":"增删轮廓"}</div>
      ${this.renderTutorialModal()}
      ${this.renderCoachBubble()}
      ${this.renderPortraitGuard()}
      ${this.renderToast()}
    `}renderWeatherBar(){const e=this.scene.weather.preset.id;return`<div class="weather-bar glass interactive" role="group" aria-label="天气切换">
      ${es.presets.map(t=>`<button class="weather-btn ${t.id===e?"active":""}" data-action="set-weather" data-id="${t.id}">${Ke(t.name)}</button>`).join("")}
    </div>`}renderScorePopover(){if(!this.scorePopoverOpen)return"";const e=this.computeCurrentScore(),t=kr(),n=this.state.options.boardSide==="B"?`🏝 岛屿（${e.islandCount} 座 ×5）`:`💧 河流（最长 ${e.riverLongestLength} 格）`;return`<div class="score-popover glass interactive">
      <h3><span>${this.state.options.boardSide} 面计分明细</span><span>空地 ${Gh(this.state.board)} 格</span></h3>
      <div class="score-row"><span>🌳 树木（${e.details.treeCount} 株）</span><span class="val">${e.trees}</span></div>
      <div class="score-row"><span>⛰ 山脉（${e.details.mountainScoringCount} 座相邻）</span><span class="val">${e.mountains}</span></div>
      <div class="score-row"><span>🌾 田野（${e.details.fieldClusterCount} 片连通）</span><span class="val">${e.fields}</span></div>
      <div class="score-row"><span>🏠 建筑（${e.details.buildingScoringCount} 座达标）</span><span class="val">${e.buildings}</span></div>
      <div class="score-row"><span>${n}</span><span class="val">${e.river}</span></div>
      <div class="score-row"><span>🦊 动物栖息地</span><span class="val">${e.animals}</span></div>
      ${this.state.options.enableSpirits?`<div class="score-row"><span>✦ 自然之灵</span><span class="val">${e.spirit}</span></div>`:""}
      ${this.state.options.crescendoSanctuaries?`<div class="score-row"><span>◈ 圣地板块</span><span class="val">${e.sanctuaries}</span></div>`:""}
      ${this.state.options.crescendoWhispers?`<div class="score-row"><span>✿ 低语生物</span><span class="val">${e.whispers}</span></div>`:""}
      <div class="score-total-row"><span>当前总分</span><span class="score-num">${e.total}</span></div>
      ${t>0?`<div class="score-best-hint">历史最佳 ${t} 分</div>`:""}
    </div>`}renderPersonalDock(){const e=this.getCoachPrompt()?.target,t=this.state.chosenSpirit?(()=>{const r=this.state.chosenSpirit,a=!!this.state.spiritPlacedKey,o=a?[]:lo(this.state.board,r),c=e==="spirit-card"?"coach-focus":"";return`<div class="personal-card spirit-card glass ${this.state.activeSpiritMode?"selected-spirit":""} ${!a&&o.length>0?"match-ready-spirit":""} ${c}" data-action="toggle-spirit-mode">
            <div class="card-header">
              <span class="card-name">✦ ${Ke(r.name)}</span>
              <span class="spirit-badge">${a?"已唤醒":o.length>0?`可唤醒×${o.length}`:"灵卡"}</span>
            </div>
            <div class="spirit-bonus-txt">${Ke(r.bonusText)}</div>
          </div>`})():"",n=this.state.personalCards.length===0?'<div class="empty-dock-hint glass">点击下方「拿取动物」收入栖息地卡</div>':this.state.personalCards.map(r=>{const a=Os(this.state.board,r.card),o=this.state.activeAnimalCardId===r.card.id,c=a.length>0,l=e==="fox-card"&&r.card.id==="fox"?"coach-focus":"",h=r.card.scoreSteps.map((d,f)=>`<span class="step-slot ${f<r.placedCount?"filled":""}">${d}</span>`).join(""),u=r.card.artUrl?`<div class="card-art-wrap compact">
                    <img class="card-art" src="${Ke(r.card.artUrl)}" alt="${Ke(r.card.name)}" loading="lazy" decoding="async" draggable="false" onerror="this.parentElement.style.display='none'" />
                    <button class="zoom-pip-btn" data-action="zoom-card" data-source="personal" data-id="${r.card.id}" title="放大查看立绘与规则" aria-label="放大 ${Ke(r.card.name)}">⤢</button>
                  </div>`:"";return`<div class="personal-card glass ${o?"selected":""} ${c&&!o?"match-ready":""} ${l}" data-action="toggle-personal-card" data-id="${r.card.id}" title="单击选择高亮 · 长按或点 ⤢ 放大查看">
                ${u}
                <div class="card-header">
                  <span class="card-name">${Ke(r.card.name)}</span>
                  ${c?`<span class="ready-badge">可落位 ×${a.length}</span>`:`<button class="mini-zoom-link" data-action="zoom-card" data-source="personal" data-id="${r.card.id}" title="放大规则">放大</button>`}
                </div>
                <div class="pattern-box">${Lr(r.card,!0)}</div>
                ${oo(r.card)}
                <div class="score-steps">${h}</div>
              </div>`}).join(""),i=this.state.archivedCards.length>0?`<div class="archived-pill glass">已归档 ${this.state.archivedCards.length} 张动物卡</div>`:"";return`<aside class="right-dock interactive">
      <button class="dock-collapse-btn glass" data-action="toggle-dock" title="${this.dockCollapsed?"展开动物栏":"收起动物栏"}">${this.dockCollapsed?"‹":"›"}</button>
      ${this.dockCollapsed?"":`<div class="personal-card-list">${t}${n}${i}</div>`}
    </aside>`}renderBottomDock(){const e=!this.state.selectedGroupThisTurn,t=Ur(this.state),n=!this.state.tookCardThisTurn&&this.state.personalCards.length<t&&this.state.publicCards.length>0,i=this.state.options.crescendoSanctuaries||this.state.options.crescendoWhispers,r=this.getCoachPrompt()?.target;let a="";e?a=`<button class="dual-btn glass ${this.terrainDrawerOpen?"active-open":""} ${r==="terrain-btn"?"coach-focus":""}" data-action="toggle-terrain-drawer">拿取地形</button>`:this.state.handTokens.length>0?a=`<div class="hand-tray glass">
        ${this.state.handTokens.map((l,h)=>`<button class="hand-token-btn ${this.state.selectedHandIndex===h&&!this.state.activeAnimalCardId&&!this.state.activeSpiritMode&&!this.state.activeSanctuaryId?"selected":""}" data-action="select-hand" data-index="${h}">
              ${yi(l,20)}<span>${gt[l].short}</span>
            </button>`).join("")}
      </div>`:a=`<button class="turn-action-btn glass end-turn ${r==="end-turn"?"coach-focus":""}" data-action="end-turn" ${$h(this.state)?"":"disabled"}>结束回合</button>`;const o=qh(this.state)?'<button class="turn-action-btn glass" data-action="undo">撤销</button>':"",c=i?`<button class="dual-btn glass ${this.expansionModalOpen?"active-open":""} ${r==="exp-btn"?"coach-focus":""}" data-action="toggle-expansion-modal">扩展</button>`:"";return`<div class="bottom-dock interactive">
      ${a}
      <button class="dual-btn glass ${this.animalModalOpen?"active-open":""} ${r==="animal-btn"?"coach-focus":""}" data-action="toggle-animal-modal" ${n?"":"disabled"}>
        拿取动物${this.state.personalCards.length>0||this.state.chosenSpirit?` (${this.state.personalCards.length}/${t})`:""}
      </button>
      ${c}
      ${o}
    </div>`}renderTerrainDrawer(){if(!this.terrainDrawerOpen||this.state.selectedGroupThisTurn)return"";const e=this.getCoachPrompt()?.target;return`<div class="terrain-drawer glass interactive">
      <div class="drawer-title">任选 1 组（3 枚）地形块，其余 2 组将于回合末弃置</div>
      <div class="group-row">${this.state.publicTokenGroups.map((n,i)=>n?`<button class="token-group-card ${e==="group-0"&&i===0?"coach-focus":""}" data-action="pick-group" data-index="${i}">
          <div class="group-dots">${n.map(a=>yi(a,28)).join("")}</div>
          <div class="group-labels">${n.map(a=>gt[a].short).join(" · ")}</div>
        </button>`:"").join("")}</div>
      ${Dr()}
    </div>`}renderAnimalModal(){if(!this.animalModalOpen)return"";const e=Ur(this.state),t=this.state.tookCardThisTurn||this.state.personalCards.length>=e,n=this.state.publicCards.map((i,r)=>{const a=i.scoreSteps.map(c=>`<span class="step-slot">${c}</span>`).join(""),o=i.artUrl?`<div class="card-art-wrap">
              <img class="card-art" src="${Ke(i.artUrl)}" alt="${Ke(i.name)}" decoding="async" draggable="false" onerror="this.parentElement.style.display='none'" />
              <button class="zoom-pip-btn" data-action="zoom-card" data-source="public" data-id="${i.id}" data-index="${r}" title="放大查看立绘与规则" aria-label="放大 ${Ke(i.name)}">⤢</button>
            </div>`:"";return`<div class="public-animal-card ${t?"is-disabled":""}" data-id="${i.id}" data-index="${r}">
          ${o}
          <div class="card-header">
            <span class="card-name">${Ke(i.name)}</span>
            <button class="mini-zoom-link" data-action="zoom-card" data-source="public" data-id="${i.id}" data-index="${r}">放大</button>
          </div>
          <div class="pattern-box">${Lr(i,!1)}</div>
          ${oo(i)}
          <div class="score-steps">${a}</div>
          <button class="pick-card-btn ${this.getCoachPrompt()?.target==="fox-pick"&&i.id==="fox"?"coach-focus":""}" data-action="pick-animal-card" data-index="${r}" ${t?"disabled":""}>${t?"暂不可拿取":"收入卡栏"}</button>
        </div>`}).join("");return`<div class="modal-backdrop interactive">
      <div class="animal-modal glass" role="dialog" aria-modal="true" aria-label="公共动物栖息地卡">
        <div class="modal-header">
          <h2>公共动物栖息地卡（每回合限拿 1 张 · 上限 ${e} 张）</h2>
          <button class="close-btn" data-action="close-animal-modal" aria-label="关闭">×</button>
        </div>
        <div class="public-cards-grid">${n}</div>
        ${Dr()}
        <div class="modal-footnote">提示：6 方向旋转自动识别（不镜像）；红圈表示落点格；长按卡片或点「⤢ / 放大」查看高清大图</div>
      </div>
    </div>`}renderSpiritPickModal(){if(!this.state.options.enableSpirits||this.state.chosenSpirit||this.state.spiritChoices.length===0)return"";const e=this.getCoachPrompt()?.target;return`<div class="modal-backdrop interactive">
      <div class="spirit-modal glass" role="dialog" aria-modal="true" aria-label="选择自然之灵">
        <div class="modal-header">
          <h2>✦ 选择你的自然之灵（开局 2 选 1）</h2>
          <button class="home-inline-btn" data-action="open-tutorial" data-topic="spirits">查看教程</button>
        </div>
        <div class="spirit-pick-grid">${this.state.spiritChoices.map((n,i)=>`<button class="spirit-pick-card ${e==="spirit-pick-0"&&i===0?"coach-focus":""}" data-action="pick-spirit" data-index="${i}">
          <div class="spirit-orb" style="background:${n.color}">✦</div>
          <h3>${Ke(n.name)}</h3>
          <div class="spirit-bonus-pill">${Ke(n.bonusText)}</div>
          <div class="pattern-box">${Lr({id:n.id,name:n.name,pattern:n.pattern},!1)}</div>
          <div class="spirit-sun-note">太阳修正 +${n.sunModifier}☀ · 占 1 个个人卡位</div>
        </button>`).join("")}</div>
      </div>
    </div>`}renderExpansionModal(){if(!this.expansionModalOpen)return"";const e=this.state.options.crescendoSanctuaries,t=this.state.options.crescendoWhispers,n=this.getCoachPrompt()?.target;let i="";if(this.expansionTab==="sanctuaries"&&e){const r=this.state.publicSanctuaries.map((o,c)=>`<div class="exp-item">
            <div class="exp-title">◈ ${Ke(o.name)}</div>
            <div class="exp-icons">${yi(o.colors[0],20)} <span>+</span> ${yi(o.colors[1],20)}</div>
            <div class="exp-desc">双色相邻即可激活 · 邻格每同色 +${o.pointsPerAdjacent} 分</div>
            <button class="pick-card-btn ${n==="sanc-take-0"&&c===0?"coach-focus":""}" data-action="take-sanctuary" data-index="${c}" ${this.state.tookSanctuaryThisTurn||this.state.personalSanctuaries.length>=4?"disabled":""}>领取</button>
          </div>`).join(""),a=this.state.personalSanctuaries.map(o=>{const c=o.completed?[]:ho(this.state.board,o.def);return`<div class="exp-item mine">
            <div class="exp-title">◈ ${Ke(o.def.name)} ${o.completed?"（已完成）":""}</div>
            <div class="exp-icons">${yi(o.def.colors[0],18)} + ${yi(o.def.colors[1],18)}</div>
            ${o.completed?'<span class="ready-badge">计分中</span>':`<button class="pick-card-btn ${n==="sanc-act"?"coach-focus":""}" data-action="activate-sanctuary" data-id="${o.def.id}" ${c.length===0?"disabled":""}>${c.length>0?`共鸣激活 (×${c.length})`:"待凑齐双色相邻"}</button>`}
          </div>`}).join("");i=`<div class="exp-section"><h4>公共圣地池（每回合限领 1 张）</h4><div class="exp-grid">${r||'<span class="muted">暂无可领</span>'}</div></div>
              <div class="exp-section"><h4>我的圣地（${this.state.personalSanctuaries.length}/4）</h4><div class="exp-grid">${a||'<span class="muted">尚未领取</span>'}</div></div>`}else if(t){const r=this.state.publicWhispers.map((o,c)=>`<div class="exp-item">
            <div class="exp-title">✿ ${Ke(o.name)}</div>
            <div class="exp-desc">${Ke(o.desc)}</div>
            <button class="pick-card-btn ${n==="wh-take-0"&&c===0?"coach-focus":""}" data-action="take-whisper" data-index="${c}" ${this.state.tookWhisperThisTurn||this.state.personalWhispers.length>=2?"disabled":""}>聆听</button>
          </div>`).join(""),a=this.state.personalWhispers.map(o=>`<div class="exp-item mine"><div class="exp-title">✿ ${Ke(o.name)}</div><div class="exp-desc">${Ke(o.desc)}</div></div>`).join("");i=`<div class="exp-section"><h4>公共低语池（每回合限领 1 张）</h4><div class="exp-grid">${r||'<span class="muted">暂无可领</span>'}</div></div>
              <div class="exp-section"><h4>我的低语（${this.state.personalWhispers.length}/2）</h4><div class="exp-grid">${a||'<span class="muted">尚未聆听</span>'}</div></div>`}return`<div class="modal-backdrop interactive">
      <div class="exp-modal glass" role="dialog" aria-modal="true" aria-label="共鸣渐强扩展">
        <div class="modal-header">
          <h2>共鸣渐强 · 扩展面板</h2>
          <div class="setup-head-actions">
            <button class="home-inline-btn" data-action="open-tutorial" data-topic="${this.expansionTab==="sanctuaries"?"crescendo_sanctuary":"crescendo_whisper"}">教程</button>
            <button class="close-btn" data-action="close-expansion-modal">×</button>
          </div>
        </div>
        <div class="exp-tabs">
          ${e?`<button class="mode-tab ${this.expansionTab==="sanctuaries"?"active":""}" data-action="set-expansion-tab" data-tab="sanctuaries">圣地板块</button>`:""}
          ${t?`<button class="mode-tab ${this.expansionTab==="whispers"?"active":""} ${n==="exp-tab-wh"?"coach-focus":""}" data-action="set-expansion-tab" data-tab="whispers">低语生物</button>`:""}
        </div>
        <div class="modal-scroll-body">${i}</div>
      </div>
    </div>`}renderTutorialModal(){if(!this.tutorialOpen)return"";const e=co.find(i=>i.id===this.tutorialTopic)??co[0],t=co.map(i=>`<button class="tut-tab ${i.id===e.id?"active":""}" data-action="set-tutorial-topic" data-topic="${i.id}"><span>${Ke(i.label)}</span><span class="tut-badge">${Ke(i.badge)}</span></button>`).join(""),n=e.steps.map(i=>`<div class="tut-step">
          <h3>${Ke(i.title)}</h3>
          <p>${Ke(i.body)}</p>
          ${i.tips?`<ul>${i.tips.map(r=>`<li>${Ke(r)}</li>`).join("")}</ul>`:""}
        </div>`).join("");return`<div class="modal-backdrop interactive lightbox-backdrop">
      <div class="tutorial-modal glass" role="dialog" aria-modal="true" aria-label="新手教程">
        <div class="modal-header">
          <h2>📖 规则与新手教程</h2>
          <button class="close-btn" data-action="close-tutorial">×</button>
        </div>
        <div class="live-tut-bar">
          <span class="live-tut-label">一键实战演练：</span>
          <button class="live-tut-btn" data-action="start-live-tutorial" data-kind="base">原版 A 面</button>
          <button class="live-tut-btn" data-action="start-live-tutorial" data-kind="side_b">B 面岛屿</button>
          <button class="live-tut-btn" data-action="start-live-tutorial" data-kind="spirits">自然之灵</button>
          <button class="live-tut-btn" data-action="start-live-tutorial" data-kind="crescendo">共鸣渐强</button>
        </div>
        <div class="tut-tabs">${t}</div>
        <div class="modal-scroll-body">
          <div class="tut-summary">${Ke(e.summary)}</div>
          <div class="tut-body">${n}</div>
          ${e.id==="base"?Dr():""}
        </div>
      </div>
    </div>`}renderZoomLightbox(){if(!this.zoomedCard)return"";const{cardId:e,source:t,publicIndex:n}=this.zoomedCard,i=this.state.personalCards.find(g=>g.card.id===e),r=this.state.archivedCards.find(g=>g.card.id===e),a=this.state.publicCards.find(g=>g.id===e),o=i?.card??a??r?.card;if(!o)return"";const c=i?.placedCount??r?.placedCount??0,l=cb[ta(o.id)]??"动物",h=o.scoreSteps.map((g,_)=>`<span class="step-slot lg ${_<c?"filled":""}">${g}</span>`).join(""),u=Ur(this.state),d=t==="public"&&n!==void 0&&!this.state.tookCardThisTurn&&this.state.personalCards.length<u;let f="";if(t==="public"&&n!==void 0)f=`<button class="start-btn zoom-action" data-action="zoom-primary-action" ${d?"":"disabled"}>${d?"收入我的卡栏":"本回合暂不可拿取"}</button>`;else if(t==="personal"&&i){const g=this.state.activeAnimalCardId===o.id,_=Os(this.state.board,o);f=`<button class="start-btn zoom-action" data-action="zoom-primary-action">${g?"取消棋盘高亮":_.length>0?`高亮可落位（×${_.length}）`:"在棋盘预览构型"}</button>`}return`<div class="modal-backdrop interactive lightbox-backdrop">
      <div class="card-lightbox glass" role="dialog" aria-modal="true" aria-label="${Ke(o.name)} 详情">
        <button class="close-btn lightbox-close" data-action="close-zoom">×</button>
        <div class="lightbox-art-col">${o.artUrl?`<img class="lightbox-art" src="${Ke(o.artUrl)}" alt="${Ke(o.name)}" />`:""}</div>
        <div class="lightbox-info-col">
          <div class="lightbox-title-row">
            <h2>${Ke(o.name)}</h2><span class="cat-pill">${l}</span>
            ${t==="personal"?`<span class="progress-pill">已放 ${c}/${o.scoreSteps.length}</span>`:""}
          </div>
          <div class="lightbox-pattern-box">${Lr(o,!1)}</div>
          ${oo(o)}
          <ul class="rule-list">${ob(o)}</ul>
          <div class="lightbox-scores"><span class="score-label">阶梯分值</span><div class="score-steps">${h}</div></div>
          ${Dr()}
          <div class="lightbox-foot"><span class="zoom-tip">6 方向旋转自动识别 · 不可镜像</span>${f}</div>
        </div>
      </div>
    </div>`}renderEndgameModal(){const e=this.computeCurrentScore(),t=uf(e.total,{boardSide:this.state.options.boardSide,hasSpirit:!!this.state.chosenSpirit,spiritSunModifier:this.state.chosenSpirit?.sunModifier??0}),n=kr(),i="☀".repeat(Math.min(10,t.suns)),r=this.state.endgameReason==="board_full"?"林地剩余空地 ≤ 2 格":"地形资源袋余量不足 9 枚",a=this.state.options.boardSide==="B"?`🏝 岛屿（${e.islandCount} 座）`:`💧 溪流长度（${e.riverLongestLength} 格）`;return`<div class="modal-backdrop interactive">
      <div class="endgame-card glass" role="dialog" aria-modal="true" aria-label="对局结算">
        <h2>对局完成 · 自然和弦</h2>
        <div class="rank-row">
          <span class="rank-suns">${i}</span>
          <span class="rank-title">${t.title} · ${t.suns}☀</span>
          ${this.isNewBest?'<span class="new-best-pill">新纪录!</span>':""}
        </div>
        <div class="sun-breakdown">基础 ${t.baseSuns}☀ + ${this.state.options.boardSide}面 ${t.sideBonus}☀ + 灵卡修正 ${t.spiritBonus}☀</div>
        <div class="endgame-total">${e.total}</div>
        <div class="endgame-sub">${r} · 共 ${this.state.turnNumber} 回合 · 最佳 ${n}</div>
        <div class="endgame-score-grid modal-scroll-body">
          <div class="score-row"><span>🌳 树木景观</span><span class="val">${e.trees}</span></div>
          <div class="score-row"><span>⛰ 山脉群落</span><span class="val">${e.mountains}</span></div>
          <div class="score-row"><span>🌾 田野连通</span><span class="val">${e.fields}</span></div>
          <div class="score-row"><span>🏠 村落建筑</span><span class="val">${e.buildings}</span></div>
          <div class="score-row"><span>${a}</span><span class="val">${e.river}</span></div>
          <div class="score-row"><span>🦊 动物栖息地</span><span class="val">${e.animals}</span></div>
          ${this.state.options.enableSpirits?`<div class="score-row"><span>✦ 自然之灵</span><span class="val">${e.spirit}</span></div>`:""}
          ${this.state.options.crescendoSanctuaries?`<div class="score-row"><span>◈ 圣地板块</span><span class="val">${e.sanctuaries}</span></div>`:""}
          ${this.state.options.crescendoWhispers?`<div class="score-row"><span>✿ 低语生物</span><span class="val">${e.whispers}</span></div>`:""}
        </div>
        <div class="endgame-actions">
          <button class="turn-action-btn glass" data-action="back-to-title">返回主页</button>
          <button class="turn-action-btn glass" data-action="back-to-setup">调整地图</button>
          <button class="start-btn" data-action="play-again">再来一局</button>
        </div>
      </div>
    </div>`}renderToast(){return this.visibleToast?`<div class="toast glass ${this.visibleToast.kind}">${Ke(this.visibleToast.message)}</div>`:""}render(){if(this.zenView&&this.screen!=="setup"&&this.screen!=="title"){this.uiRoot.innerHTML=`<button class="icon-pill glass interactive zen-restore-btn" data-action="toggle-zen" title="恢复界面">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      </button>`;return}if(this.screen==="title"){this.uiRoot.innerHTML=this.renderTitleScreen();return}if(this.screen==="setup"){this.uiRoot.innerHTML=this.renderSetup();return}const e=this.computeCurrentScore(),t=`<header class="top-left-hud">
      <button class="hud-pill glass interactive home-pill" data-action="back-to-title" title="返回开始界面">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        <span>主页</span>
      </button>
      <button class="hud-pill glass interactive" data-action="toggle-score" title="展开计分明细">
        <span>${this.state.options.boardSide}面</span><span class="bag-sep"></span>
        <span>总分</span><span class="score-num">${e.total}</span><span class="bag-sep"></span>
        <span>袋余 ${this.state.bag.length}</span><span class="bag-sep"></span>
        <span>第 ${this.state.turnNumber} 回合</span>
      </button>
      ${this.renderWeatherBar()}
      <button class="icon-pill glass interactive" data-action="toggle-sound" title="${this.sound.isMuted?"开启音效":"静音"}">${this.renderSoundIcon()}</button>
      <button class="icon-pill glass interactive" data-action="reset-camera" title="回正视角">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
      </button>
      <button class="icon-pill glass interactive" data-action="open-tutorial" data-topic="base" title="新手教程">?</button>
      <button class="icon-pill glass interactive mobile-only-btn" data-action="force-landscape" title="全屏横屏">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
      </button>
      <button class="icon-pill glass interactive" data-action="toggle-zen" title="纯净观赏模式">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
      </button>
    </header>`;this.uiRoot.innerHTML=`
      ${t}
      ${this.renderScorePopover()}
      ${this.renderPersonalDock()}
      ${this.renderTerrainDrawer()}
      ${this.renderBottomDock()}
      ${this.renderAnimalModal()}
      ${this.renderSpiritPickModal()}
      ${this.renderExpansionModal()}
      ${this.screen==="ended"?this.renderEndgameModal():""}
      ${this.renderZoomLightbox()}
      ${this.renderTutorialModal()}
      ${this.renderCoachBubble()}
      ${this.renderPortraitGuard()}
      ${this.renderToast()}
    `}}const ju=document.getElementById("canvas-root"),Ku=document.getElementById("ui-root");if(!ju||!Ku)throw new Error("Missing #canvas-root or #ui-root mount elements.");new lb(ju,Ku);
