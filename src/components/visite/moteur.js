// Moteur de la visite 3D, repris de la maquette. Chargé seulement sur /visite (import dynamique).
// Il manipule le balisage de balisage.ts ; demarrer() rend la fonction qui arrête tout.
/* eslint-disable */
import * as THREE from 'three';

export function demarrer(racine){
let mort=false,nettoyer=()=>{};
const arret=new AbortController(),signal=arret.signal;
const style=getComputedStyle(racine),YOUNG=style.getPropertyValue('--font-display').trim()||'Georgia',INSTR=style.getPropertyValue('--font-instrument').trim()||'sans-serif';
const F=f=>f.replace(/Young(, Georgia)?(, serif)?/,YOUNG+', serif').replace(/Instr(, sans-serif)?/,INSTR+', sans-serif');
const $=i=>document.getElementById(i), RAPIDE=$('rapide').getAttribute('href'), calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa=t=>'https://wa.me/221783019983?text='+encodeURIComponent('Bonjour Mouhamadou,\n\n'+t);
document.querySelector('.wa').href=wa('J’ai visité votre portfolio.\n\nMon besoin : ');
const panne=()=>{$('attente').style.display='grid';$('attente').style.opacity=1;$('attente').innerHTML='<b>Diouf Builds</b><span>La visite ne peut pas s’ouvrir ici.</span><a class="bt plein" href="'+RAPIDE+'">Voir la version rapide</a>'};
visite().catch(e=>{if(mort)return;console.error(e);panne()});


async function visite(){
const {Vector3,Color}=THREE, V=(x,y,z)=>new Vector3(x,y,z);
const rendu=new THREE.WebGLRenderer({canvas:$('ciel'),antialias:true,powerPreference:'high-performance'});
nettoyer=()=>{rendu.dispose();rendu.forceContextLoss()};
let dpr=Math.min(devicePixelRatio||1,1.6);rendu.setPixelRatio(dpr);rendu.shadowMap.enabled=true;rendu.shadowMap.type=THREE.PCFSoftShadowMap;
$('ciel').addEventListener('webglcontextlost',e=>{e.preventDefault();panne()},{signal});
const sc=new THREE.Scene(), cam=new THREE.PerspectiveCamera(42,1,.1,220);sc.add(cam);
const C={ocre:new Color('#e9ab6e'),bleu:new Color('#0a5f7d'),sable:new Color('#f3d3ad'),nuit:new Color('#06455d'),terre:new Color('#7d3d1c'),foret:new Color('#1f5a41')};
sc.background=C.ocre.clone();sc.fog=new THREE.Fog(sc.background,30,120);
const ciel=new THREE.HemisphereLight('#ffffff','#b9804f',1.75);sc.add(ciel);
const soleil=new THREE.DirectionalLight('#fff6ea',2.1);soleil.position.set(-14,26,20);soleil.castShadow=true;soleil.shadow.mapSize.set(1024,1024);Object.assign(soleil.shadow.camera,{left:-24,right:24,top:24,bottom:-14,near:1,far:90});soleil.shadow.bias=-.002;soleil.shadow.normalBias=.05;sc.add(soleil,soleil.target);
const mat=(c,o={})=>new THREE.MeshLambertMaterial({color:c,...o});
const boite=(l,h,p,m,x,y,z,parent=sc)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(l,h,p),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;parent.add(b);return b};
const solM=mat('#dd9a5b'),sol=new THREE.Mesh(new THREE.PlaneGeometry(400,400),solM);sol.rotation.x=-Math.PI/2;sol.receiveShadow=true;sc.add(sol);

/* ---- bloc de claustra : un carré percé ---- */
const forme=new THREE.Shape([[-.49,-.49],[.49,-.49],[.49,.49],[-.49,.49]].map(a=>new THREE.Vector2(...a)));
forme.holes.push(new THREE.Path([[-.25,-.25],[-.25,.25],[.25,.25],[.25,-.25]].map(a=>new THREE.Vector2(...a))));
const geoBloc=new THREE.ExtrudeGeometry(forme,{depth:.8,bevelEnabled:true,bevelSize:.03,bevelThickness:.04,bevelSegments:1});geoBloc.translate(0,0,-.4);
const plan=(L,ox,oy)=>L.flatMap((l,j)=>[...l].flatMap((c,i)=>c==='#'?[[i+ox,(L.length-1-j)+.5+oy]]:[]));
const NOM=["###..#.####.#..#.####....","#..#.#.#..#.#..#.#.......","#..#.#.#..#.#..#.###.....","#..#.#.#..#.#..#.#.......","###..#.####.####.#.......",".........................","###..#..#.#.#...###..####","#..#.#..#.#.#...#..#.#...","###..#..#.#.#...#..#.####","#..#.#..#.#.#...#..#....#","###..####.#.###.###..####"];
const BASE=3, ZM=-16, cNom=plan(NOM,-12,BASE);
const MD=["#...#.###.","##.##.#..#","#.#.#.#..#","#...#.#..#","#...#.###."], cMD=plan(MD,-4.5,0).map(([x,y])=>[x*2.3,y*2.3+BASE]);
const nb=cNom.length, blocs=new THREE.InstancedMesh(geoBloc,mat('#ffe6c6'),nb);blocs.castShadow=blocs.receiveShadow=true;blocs.frustumCulled=false;sc.add(blocs);
for(let i=0;i<nb;i++)blocs.setColorAt(i,new Color('#fff').multiplyScalar(.88+((i*37)%10)/80));
const ob=new THREE.Object3D(), poserBloc=(m,i,x,y,z,s=1,rx=0,rz=0)=>{ob.position.set(x,y,z);ob.scale.setScalar(s);ob.rotation.set(rx,0,rz);ob.updateMatrix();m.setMatrixAt(i,ob.matrix)};
const cacher=()=>{for(let i=0;i<nb;i++)poserBloc(blocs,i,0,90,ZM,.001);blocs.instanceMatrix.needsUpdate=true};cacher();
const socle=boite(30,BASE-.05,3.2,mat('#b9652c'),0,(BASE-.05)/2,ZM);

/* ---- la porte ---- */
const facade=new THREE.Group();sc.add(facade);const enduit=mat('#e9ab6e');
boite(40,30,1,enduit,-22.1,15,0,facade);boite(40,30,1,enduit,22.1,15,0,facade);boite(4.2,23,1,enduit,0,18.4,0,facade);
const claustra=[];for(let j=0;j<4;j++)for(let i=0;i<3;i++)claustra.push([-4.9+i,3.6+j],[2.9+i,3.6+j]);
const deco=new THREE.InstancedMesh(geoBloc,mat('#ffe6c6'),claustra.length);claustra.forEach(([x,y],i)=>poserBloc(deco,i,x,y,.55));deco.castShadow=deco.receiveShadow=true;facade.add(deco);
const cadre=mat('#6b3214');boite(.3,7.1,1.3,cadre,-2.2,3.5,0,facade);boite(.3,7.1,1.3,cadre,2.2,3.5,0,facade);boite(4.7,.32,1.3,cadre,0,7.05,0,facade);boite(6,.35,3,mat('#c67f43'),0,.17,1.4,facade);
const gond=new THREE.Group();gond.position.set(-2.05,.35,.1);facade.add(gond);const bois=mat('#07506b'),boisC=mat('#0b6d8f');
boite(4.1,6.5,.26,bois,2.05,3.25,0,gond);for(const[y,h]of[[1.5,2.2],[4.6,3]])for(const x of[1.12,2.98])boite(1.4,h,.12,boisC,x,y,.16,gond);
const poignee=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),mat('#f3c25b'));poignee.position.set(3.75,3.1,.36);gond.add(poignee);
const anneau=new THREE.Mesh(new THREE.TorusGeometry(.3,.07,10,24),mat('#f3c25b'));anneau.position.set(2.05,4.75,.42);gond.add(anneau);
const fond=new THREE.Mesh(new THREE.PlaneGeometry(4.6,7.4),new THREE.MeshBasicMaterial({color:'#ffe9c8'}));fond.position.set(0,3.6,-1.4);facade.add(fond);

/* ---- lui ---- */
const charge=new THREE.TextureLoader(), tex=u=>new Promise((ok,non)=>charge.load(u,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;ok(t)},undefined,non));
const [modele,explique,montre]=await Promise.all(['modele','explique','montre'].map(p=>tex(`/visite/img/${p}.webp`)));
const T={modele,explique,montre};
const lui=new THREE.Mesh(new THREE.PlaneGeometry(.75,1),new THREE.MeshBasicMaterial({map:modele,transparent:true,fog:false,depthWrite:false}));lui.geometry.translate(0,.5,0);lui.visible=false;lui.renderOrder=5;cam.add(lui);
const corde=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1,8),new THREE.MeshBasicMaterial({color:'#6b3214',fog:false,transparent:true}));corde.geometry.translate(0,.5,0);corde.visible=false;corde.renderOrder=4;cam.add(corde);
let pose='modele',saut=1;const poser=p=>{if(pose===p||!T[p])return;pose=p;lui.material.map=T[p];saut=0};

/* ---- outils pour les décors ---- */
const tex2d=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
for(const f of['40px Young','700 16px Instr','16px Instr'])await document.fonts.load(F(f)).catch(()=>{});
if(mort)return;
const rond=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const feuille=(w,h,r,map)=>{const g=new THREE.ShapeGeometry(rond(w,h,r),6),q=g.attributes.position,u=g.attributes.uv;for(let i=0;i<q.count;i++)u.setXY(i,q.getX(i)/w+.5,q.getY(i)/h+.5);return new THREE.Mesh(g,new THREE.MeshBasicMaterial({map,fog:false}))};
const plaque=(w,h,ep,r,m)=>{const g=new THREE.ExtrudeGeometry(rond(w,h,r),{depth:ep,bevelEnabled:false,curveSegments:6});g.translate(0,0,-ep);const o=new THREE.Mesh(g,m);o.castShadow=true;return o};
const poseA=(o,x,y,z,parent)=>{o.position.set(x,y,z);parent.add(o);return o};
const noir=mat('#10191d'),carton=mat('#c98d55'),terre=mat('#6b3214'),orM=mat('#f3c25b'),blocM=mat('#f1bd86'),sarcelle=mat('#0b6d8f');
const telephone=(map,parent,x,s=1)=>{const g=new THREE.Group();g.add(plaque(5.35,11.1,.45,.6,noir));poseA(feuille(4.95,10.66,.45,map),0,0,.02,g);g.scale.setScalar(s);poseA(g,x,5.75*s+.5,1,parent);return g};
const cadreBlocs=parent=>{const c=new THREE.InstancedMesh(geoBloc,blocM,46);let k=0;for(let i=0;i<14;i++){poserBloc(c,k++,i-6.5,1.5,0);poserBloc(c,k++,i-6.5,11.5,0)}for(let j=0;j<9;j++){poserBloc(c,k++,-6.5,2.5+j,0);poserBloc(c,k++,6.5,2.5+j,0)}c.castShadow=true;parent.add(c)};
const disque=(r,fond,f)=>{const g=new THREE.Group(),c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.34,36),mat(fond));c.rotation.x=Math.PI/2;c.castShadow=true;g.add(c);const t=tex2d(256,256,x=>{x.fillStyle=fond;x.fillRect(0,0,256,256);x.textAlign='center';x.textBaseline='middle';f(x)});const d=new THREE.Mesh(new THREE.CircleGeometry(r*.97,36),new THREE.MeshBasicMaterial({map:t,fog:false}));d.position.z=.18;g.add(d);textures.push(t);return g};
const textures=[];
const titre=(a,b,parent)=>{const k=document.createElement('canvas');k.width=1024;k.height=300;const c=k.getContext('2d'),t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;textures.push(t);const m=new THREE.Mesh(new THREE.PlaneGeometry(14,4.1),new THREE.MeshBasicMaterial({map:t,transparent:true,fog:false}));poseA(m,0,14.4,0,parent);const L=[[a,70,86],[b,112,226]];L.forEach(l=>{c.font=F(l[1]+'px Young, Georgia, serif');const w=c.measureText(l[0]).width;if(w>1000)l[1]*=1000/w});let vu=-1;
 return q=>{const n=Math.round(q*(a.length+b.length));if(n===vu)return;vu=n;c.clearRect(0,0,1024,300);c.fillStyle='#fff';let r=n;for(const[l,s,y]of L){c.font=F(s+'px Young, Georgia, serif');const w=c.measureText(l).width;c.fillText(l.slice(0,Math.max(0,r)),512-w/2,y);r-=l.length}t.needsUpdate=true}};
const rebond=x=>1+2.2*(x-1)**3+1.2*(x-1)**2;

/* ---- les images de l'application : école d'exemple ---- */
if(mort)return;
const [sitePC,elR,elJ,elB,foR,...affiches]=await Promise.all(['liggeyo-pc','el-rouge','el-jaune','el-bleu','fo-rouge','v-github','v-dakar','v-agace','v-zero'].map(n=>tex(`/visite/img/${n}.webp`)));
textures.push(sitePC,elR,elJ,elB,foR,...affiches,modele,explique,montre);

/* ---- chaque décor sort du sol à l'arrivée ---- */
const decor={};const nouveau=(id,f)=>{const g=new THREE.Group();g.visible=false;sc.add(g);const d={g,e:0,...(f(g)||{})};decor[id]=d;return d};

let allume=false;const lampe=new THREE.Group(),table=new THREE.Group(),lueur=new THREE.PointLight('#ffcf80',0,26,1.5);sc.add(lueur);
const abatM=mat('#f3c25b',{emissive:'#ffb43a',emissiveIntensity:0});abatM.side=THREE.DoubleSide;
nouveau('intro',g=>{cadreBlocs(g);poseA(new THREE.Mesh(new THREE.PlaneGeometry(12.1,9),new THREE.MeshBasicMaterial({color:'#fdf6f0',fog:false})),0,6.5,-.12,g);poseA(new THREE.Mesh(new THREE.PlaneGeometry(12.1,8.13),new THREE.MeshBasicMaterial({map:sitePC,fog:false})),0,6.5,-.1,g);
 boite(4,.3,2,mat('#e5a467'),0,2,0,table);boite(.25,2,1.6,mat('#e5a467'),-1.7,1,0,table);boite(.25,2,1.6,mat('#e5a467'),1.7,1,0,table);boite(1.4,.08,1,mat('#fff'),-.9,2.2,.1,table);
 boite(.9,.14,.9,terre,0,.07,0,lampe);boite(.12,1.9,.12,terre,0,1,0,lampe);poseA(new THREE.Mesh(new THREE.CylinderGeometry(.45,.95,1,20,1,true),abatM),0,2.2,0,lampe);poseA(lampe,.9,2.15,0,table);poseA(table,4.4,0,5,g);
 return{t:titre('J’ai créé','Liggeyo Campus.',g)}});

nouveau('pourquoi',g=>{const face=tex2d(700,440,(c,w,h)=>{const d=c.createLinearGradient(0,0,w,h);d.addColorStop(0,'#8e9ba0');d.addColorStop(1,'#5f6d73');c.fillStyle=d;c.fillRect(0,0,w,h);c.fillStyle='#e7c987';c.fillRect(60,120,100,76);c.fillStyle='#fff';c.font=F('700 46px Instr, sans-serif');c.fillText('Carte bancaire',60,78);c.font=F('44px Instr, sans-serif');c.fillText('••••  ••••  ••••  ••••',60,290);c.strokeStyle='#d5402b';c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(500,120);c.lineTo(630,250);c.moveTo(630,120);c.lineTo(500,250);c.stroke()});textures.push(face);
 const carte=new THREE.Group();carte.add(plaque(10,6.28,.25,.55,mat('#5f6d73')));poseA(feuille(10,6.28,.55,face),0,0,.02,carte);poseA(carte,0,8.6,0,g);
 const wave=disque(2.25,'#1dc4ff',c=>{c.fillStyle='#062a3a';c.font=F('700 66px Instr, sans-serif');c.fillText('Wave',128,130)}),om=disque(2.25,'#ff7900',c=>{c.fillStyle='#1d0d00';c.font=F('700 50px Instr, sans-serif');c.fillText('Orange',128,102);c.fillText('Money',128,158)});poseA(wave,-2.7,2.7,3,g);poseA(om,2.7,2.7,3,g);
 return{t:titre('Pourquoi','je l’ai créé',g),tic:(e,t)=>{carte.rotation.z=-.1+Math.sin(t*.9)*.02;carte.rotation.y=Math.sin(t*.6)*.12;for(const[o,d]of[[wave,.35],[om,.55]]){const q=rebond(fx((e-d)/.45));o.scale.setScalar(Math.max(.001,q));o.position.y=2.7+Math.abs(Math.sin(t*1.6+d*4))*.22;o.rotation.y=Math.sin(t+d*3)*.25}}}});

const COUL={Bordeaux:[elR,'#8c1a4b'],Jaune:[elJ,'#ffe26a'],Bleu:[elB,'#1d4ed8']};
const ecole=nouveau('ecole',g=>{const tel=telephone(elR,g,0,1),barre=boite(12,.5,3,mat('#8c1a4b'),0,.25,-.5,g);return{t:titre('Son école,','à ses couleurs',g),tel,barre,tour:0,tic:(e,t,dt,d)=>{d.tour*=Math.exp(-dt*5);tel.rotation.y=Math.sin(t*.7)*.16+d.tour}}});
const teindre=n=>{const[m,c]=COUL[n];clic();ecole.tour=Math.PI*2;setTimeout(()=>{ecole.tel.children[1].material.map=m;ecole.barre.material.color.set(c)},calme?0:90);document.querySelectorAll('.teinte').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n))};

nouveau('paiement',g=>{const a=telephone(elR,g,-3.25,.84),b=telephone(foR,g,3.25,.84),piece=disque(1.05,'#f3c25b',c=>{c.fillStyle='#6b3214';c.font=F('130px Young, serif');c.fillText('F',128,136)}),ok=disque(1.3,'#12804f',c=>{c.strokeStyle='#fff';c.lineWidth=30;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(72,134);c.lineTo(112,174);c.lineTo(188,88);c.stroke()});g.add(piece);poseA(ok,-3.25,5.6,2.2,g);let dep=0,vu=0;
 return{t:titre('Le paiement va','au formateur',g),tic:(e,t)=>{if(e<.7){dep=t;vu=0}const k=(t-dep)%5,q=doux(fx((k-.5)/1.1));piece.visible=k<2.9;piece.position.set(-3.25+6.5*q,5+Math.sin(q*Math.PI)*4.6,2.6);piece.rotation.y=q*Math.PI*4;piece.scale.setScalar(Math.max(.001,fx(k/.4)*(1-fx((k-2.5)/.4))));b.position.y=5.33+Math.sin(fx((k-1.6)/.4)*Math.PI)*.5;ok.scale.setScalar(Math.max(.001,rebond(fx((k-2.7)/.45))*(1-fx((k-4.6)/.3))));const v=k>2.7?2:k>1.6?1:0;if(v!==vu&&e>.9){vu=v;if(v===1)bruit(880,.16,.22,1320);if(v===2)bruit(520,.2,.25,1040)}}}});

nouveau('essai',g=>{cadreBlocs(g);const cert=tex2d(1024,760,(c,w,h)=>{c.fillStyle='#fffaf2';c.fillRect(0,0,w,h);c.strokeStyle='#6b3214';c.lineWidth=6;c.strokeRect(34,34,w-68,h-68);c.fillStyle='#0b2028';c.textAlign='center';c.font=F('46px Instr, sans-serif');c.fillText('Certificat d’exemple',w/2,190);c.font=F('112px Young, serif');c.fillText('Votre prénom',w/2,365);c.font=F('46px Instr, sans-serif');c.fillText('a terminé « Premiers pas en couture »',w/2,480);c.fillStyle='#e5a467';c.beginPath();c.arc(w/2,612,58,0,7);c.fill()});textures.push(cert);const f=poseA(new THREE.Mesh(new THREE.PlaneGeometry(12.1,9),new THREE.MeshBasicMaterial({map:cert,fog:false})),0,6.5,-.1,g);return{t:titre('À vous','d’essayer',g)}});

/* une tour de quatre couches qui se séparent */
const tour=(id,couches,l1='Comment',l2='c’est construit')=>nouveau(id,g=>{const D=couches.map(([a,b,c,enc],i)=>{const o=new THREE.Group();const m=boite(12.4,2.1,4,mat(c),0,0,0,o);const t=tex2d(1240,210,x=>{x.fillStyle=c;x.fillRect(0,0,1240,210);x.fillStyle=enc;x.font=F('74px Young, serif');x.fillText(a,44,88);x.font=F('51px Instr, sans-serif');x.fillText(b,46,164)});textures.push(t);poseA(new THREE.Mesh(new THREE.PlaneGeometry(12.4,2.1),new THREE.MeshBasicMaterial({map:t,fog:false})),0,0,2.02,o);poseA(o,0,0,0,g);return o});
 return{t:titre(l1,l2,g),tic:(e,t)=>D.forEach((o,i)=>{const q=doux(fx((e-.55)/.45)),r=3-i;o.position.y=1.25+r*(2.12+q*.62);o.position.x=Math.sin(t*.8+i)*.12*q;o.rotation.y=(1-q)*(i%2?.5:-.5)})}});
tour('lig-fait',[['L’écran','Next.js, React et TypeScript','#f3d3ad','#0b2028'],['Les données','chaque école a les siennes, à part','#e5a467','#0b2028'],['Les paiements','Wave et Orange Money','#b9502b','#ffffff'],['Les contrôles','plus de 1 400 tests automatiques','#022c3b','#ffffff']]);
tour('ndi-fait',[['L’écran','React et TypeScript','#f3d3ad','#0b2028'],['Les données','Supabase','#e5a467','#0b2028'],['Les alertes','reçues même application fermée','#0a5f7d','#ffffff'],['Les contrôles','plus de 1 500 tests automatiques','#022c3b','#ffffff']]);

/* ---- trois portes : on choisit la suite ---- */
const portes=[];nouveau('choix',g=>{[['Mes vidéos','videos'],['NDIMBEUL','ndi-pourquoi'],['Votre projet','besoin']].forEach(([n,id],i)=>{const o=new THREE.Group(),x=(i-1)*4.7;boite(.3,8.3,1.2,terre,-1.95,4.15,0,o);boite(.3,8.3,1.2,terre,1.95,4.15,0,o);boite(4.2,.32,1.2,terre,0,8.3,0,o);poseA(new THREE.Mesh(new THREE.PlaneGeometry(3.7,8),new THREE.MeshBasicMaterial({color:'#ffe9c8'})),0,4.1,-.9,o).name='jour';const v=new THREE.Group();v.position.set(-1.8,0,.1);boite(3.6,8,.24,mat('#e5a467'),1.8,4.1,0,v);for(const[y,h]of[[2.2,2.8],[6,3.4]])for(const a of[.98,2.62])boite(1.25,h,.1,mat('#f3c795'),a,y,.15,v);poseA(new THREE.Mesh(new THREE.SphereGeometry(.17,14,10),terre),3.25,4,.35,v);o.add(v);
  const t=tex2d(512,130,c=>{c.fillStyle='#fff';c.textAlign='center';c.font=F('76px Young, serif');const w=c.measureText(n).width;if(w>500)c.font=F(76*500/w+'px Young, serif');c.fillText(n,256,92)});textures.push(t);poseA(new THREE.Mesh(new THREE.PlaneGeometry(4.5,1.14),new THREE.MeshBasicMaterial({map:t,transparent:true,fog:false})),0,9.4,.2,o);poseA(o,x,0,0,g);portes.push({o,v,id,jour:o.children[3]})});
 return{t:titre('Curieux de voir','autre chose ?',g),tic:(e,t)=>portes.forEach((q,i)=>{const ouv=i===1?fx((p-S.choix.fin-.1)/.7):0,s=survol===q.id?.35:0;q.angle=(q.angle||0)+((ouv?ouv*2:s)-(q.angle||0))*.12;q.v.rotation.y=-q.angle;q.jour.visible=!(i===1&&ouv>.15)})}});let survol='';

/* ---- NDIMBEUL ---- */
const pile=[];const stock=nouveau('ndi-pourquoi',g=>{[[-4.2,0],[-1.4,0],[1.4,0],[4.2,0],[-2.8,1],[0,1],[2.8,1],[-1.4,2],[1.4,2],[0,3]].forEach(([x,e],i)=>{const o=new THREE.Group();boite(2.6,2.4,2.6,carton,0,0,0,o);boite(.5,2.42,2.62,mat('#e9c79c'),0,0,0,o);poseA(o,x,0,0,g);pile.push({o,y:1.25+e*2.42,i})});
 return{t:titre('NDIMBEUL','Vendre sans stock',g),part:0,tic:(e,t,dt,d)=>{if(e<.05)d.part=0;for(const b of pile){const q=fx((e-.3-b.i*.055)/.2);b.o.position.y=b.y+(1-chute(q))*18+doux(fx(d.part*1.8-(9-b.i)*.08))*30;b.o.rotation.z=d.part*(b.i%2?1:-1)}}}});
const vider=async()=>{for(let i=0;i<4;i++)setTimeout(()=>bruit(300+i*90,.12,.25,700),i*70);await va(.8,x=>{stock.part=x},x=>x);aller('ndi-choisit')};
const etiquette=(t,w,h,fond,enc,taille=88)=>{const m=tex2d(Math.round(w*110),Math.round(h*110),(c,a,b)=>{c.fillStyle=fond;c.fillRect(0,0,a,b);c.fillStyle=enc;c.textAlign='center';c.textBaseline='middle';c.font=F(taille+'px Young, serif');t.split('|').forEach((l,i,L)=>c.fillText(l,a/2,b/2+(i-(L.length-1)/2)*taille*1.1))});textures.push(m);return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:m,fog:false}))};
const choisis=[];nouveau('ndi-choisit',g=>{cadreBlocs(g);boite(12,.3,2.4,terre,0,5.1,0,g);boite(12,.3,2.4,terre,0,8.2,0,g);const T=['#0b6d8f','#f3d3ad','#b9502b','#f3c25b'];for(let j=0;j<3;j++)for(let i=0;i<4;i++){if(j===1&&i===2)continue;boite(1.9,1.9-(i+j)%2*.45,1.7,mat(T[(i+j*2)%4]),-4.4+i*2.93,[3,6.2,9.3][j]-(i+j)%2*.22,0,g)}const o=boite(1.9,1.9,1.7,carton,1.46,6.2,0,g);choisis.push(o);return{t:titre('Le vendeur choisit','un produit',g),tic:(e,t)=>{const q=doux(fx((e-.7)/.3));o.position.z=q*3.4;o.position.y=6.2+Math.sin(t*2)*.12*q;o.rotation.y=q*Math.sin(t*.8)*.5}}});
nouveau('ndi-livre',g=>{const v=new THREE.Group();g.add(v);boite(8.2,6.2,4,mat('#f3d3ad'),-1.6,5,0,v);boite(3.4,4.2,4,sarcelle,4.2,4,0,v);boite(2.1,1.7,4.06,mat('#bfe3ee'),4.5,4.9,0,v);boite(12,.5,4.1,terre,.1,1.8,0,v);const R=[];for(const x of[-3.6,3.7]){const r=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.35,.8,24),noir);r.rotation.x=Math.PI/2;poseA(r,x,1.35,2,v);const m=new THREE.Mesh(new THREE.BoxGeometry(1.5,.84,.3),mat('#e9e2d6'));r.add(m);R.push(r)}poseA(etiquette('Paiement|à la livraison',7,3.6,'#f3d3ad','#6b3214',98),-1.6,5.3,2.03,v);
 return{t:titre('Le client paie','à la livraison',g),tic:(e,t)=>{const q=1-(1-fx((e-.2)/.8))**3;v.position.x=-(1-q)*26;v.position.y=Math.abs(Math.sin(t*9))*.05*(1-q)+Math.sin(t*2)*.02;R.forEach(r=>r.rotation.y=(1-q)*18)}}});
let gain=4000;const pieces=new THREE.InstancedMesh(new THREE.CylinderGeometry(1.25,1.25,.42,28),orM,20);nouveau('ndi-gain',g=>{const c=new THREE.Group();c.add(boite(7,7.4,.6,mat('#fffaf2'),0,0,0));boite(7,1.9,.66,sarcelle,0,2.76,.02,c);const v=etiquette('vendredi',6.6,1.6,'#0b6d8f','#ffffff',120);poseA(v,0,2.76,.37,c);poseA(etiquette('Jour|de paie',6,3.6,'#fffaf2','#0b2028',150),0,-.9,.32,c);poseA(c,-2.7,5,0,g);pieces.castShadow=true;pieces.frustumCulled=false;g.add(pieces);let h=0;return{t:titre('Son gain tombe','chaque vendredi',g),tic:(e,t,dt)=>{h+=(gain/500*fx((e-.6)/.4)-h)*Math.min(1,dt*9);for(let i=0;i<20;i++){const q=fx(h-i);poserBloc(pieces,i,4+Math.sin(i*2.1)*.09,.25+i*.45+(1-q)*3,1.5,q?Math.max(.001,q):.001)}pieces.instanceMatrix.needsUpdate=true;c.rotation.z=Math.sin(t)*.015}}});

tour('auryntix',[['Le site de l’agence','refonte, réservation, articles, candidatures','#f3d3ad','#0b2028'],['L’administration','contacts, clients, projets, équipe','#e5a467','#0b2028'],['MCE Sénégal','refonte, de WordPress à Next.js','#b9502b','#ffffff'],['Le cadrage','comprendre le besoin avant de coder','#022c3b','#ffffff']],'Chez Auryntix,','ce que je fais');

/* ---- lui, en quatre marches ---- */
const ajuste=(c,txt,x,y,taille,max,police='Young, serif')=>{c.font=F(taille+'px '+police);const w=c.measureText(txt).width;if(w>max)c.font=F(taille*max/w+'px '+police);c.fillText(txt,x,y)};
nouveau('moi',g=>{const M=[['2025','Licence, statistiques','et informatique, BEM Dakar','#e5a467','#0b2028'],['2025','Liggeyo Campus','mon produit','#f3d3ad','#0b2028'],['2026','Développeur et Data Analyst','junior, chez Auryntix, à Dakar','#b9502b','#ffffff'],['2027','Master Data Science et IA','Swiss UMEF, fin prévue en 2027','#f3c25b','#0b2028']].map(([an,a,b,c,enc],i)=>{const o=new THREE.Group();boite(12.8,2.5,2.4,mat(c),0,0,0,o);const m=tex2d(1280,250,x=>{x.fillStyle=c;x.fillRect(0,0,1280,250);x.fillStyle=enc;x.font=F('112px Young, serif');x.fillText(an,40,162);ajuste(x,a,310,108,66,i<2?600:930);ajuste(x,b,310,188,54,i<2?600:930,'Instr, sans-serif')});textures.push(m);poseA(new THREE.Mesh(new THREE.PlaneGeometry(12.8,2.5),new THREE.MeshBasicMaterial({map:m,fog:false})),0,0,1.22,o);if(!i)boite(12.8,.8,2.4,mat('#b9652c'),0,-1.65,0,o);poseA(o,0,0,2-i*2,g);return o});
 return{t:titre('Qui je suis,','marche par marche',g),tic:e=>M.forEach((o,i)=>{const q=rebond(fx((e-.35-i*.13)/.26));o.position.y=2.05+i*2.52-(1-q)*14})}});

/* ---- l'assistant : il cherche dans des fiches, il n'invente pas ---- */
const FICHES=[
 ['Liggeyo','Liggeyo Campus est mon produit, créé en 2025. Chaque formateur a son école en ligne et se fait payer par Wave ou Orange Money.','liggeyo campus formateur formation cours ecole eleve wave orange money produit'],
 ['NDIMBEUL','Un projet d’équipe : je suis le développeur. Le vendeur choisit au catalogue sans acheter de stock, et le client paie à la livraison.','ndimbeul vendeur vendre boutique catalogue stock livraison livrer commande equipe'],
 ['Études','Licence de statistiques et informatique décisionnelle à BEM Dakar, en 2025. Master Data Science et IA à Swiss UMEF Dakar, en cours.','etude etudes etudiant diplome licence master universite bem umef parcours formation'],
 ['Travail','Développeur et Data Analyst junior chez Auryntix, une agence IA et web à Dakar, depuis juin 2026.','travail emploi poste entreprise auryntix agence experience salarie metier'],
 ['Services','Des sites, des applications web, des tableaux de bord, des assistants et des automatisations avec l’IA. Outils : Next.js, React, Supabase, Python.','service services faire proposer site application tableau automatisation automatiser creer developper offre outils technologie langage python react next supabase typescript'],
 ['Délais','Environ 2 semaines pour un site, 3 à 5 semaines pour une première application. C’est indicatif.','delai temps duree semaine jours longtemps rapide quand'],
 ['Prix','Sur devis, après étude du besoin. Le premier échange est gratuit, et je ne commence qu’après votre accord.','prix tarif cout coute couter cher devis budget montant payer argent gratuit combien'],
 ['Contact','WhatsApp ou e-mail. Je réponds sous 24 h, depuis Dakar, à l’heure GMT. Je travaille aussi à distance.','contact contacter ecrire joindre appeler whatsapp mail email distance dakar senegal repondre horaire remote habiter habites ville situe base'],
 ['IA','Deuxième sur neuf équipes au bootcamp IA GalsenAI × Umef, avec SénéCare AI.','ia intelligence artificielle bootcamp galsenai senecare concours assistant machine learning']];
const cartes=[];const biblio=nouveau('assistant',g=>{FICHES.forEach(([n,x],i)=>{const m=tex2d(736,520,c=>{c.scale(1.6,1.6);c.fillStyle='#fffaf2';c.fillRect(0,0,460,325);c.fillStyle=['#e5a467','#b9502b','#f3c25b'][i%3];c.fillRect(0,0,460,14);c.fillStyle='#0b2028';c.font=F('62px Young, serif');c.fillText(n,22,78);c.font=F('32px Instr, sans-serif');let l='',y=126;for(const w of x.split(' ')){if(c.measureText(l+w).width>416){c.fillText(l,22,y);y+=38;l=''}l+=w+' '}c.fillText(l,22,y)});textures.push(m);const o=new THREE.Group();const dos=boite(4.6,3.25,.22,mat('#e9d9c2'),0,0,0,o),f=new THREE.Mesh(new THREE.PlaneGeometry(4.6,3.25),new THREE.MeshBasicMaterial({map:m,fog:false}));poseA(f,0,0,.13,o);g.add(o);cartes.push({o,f,dos,x:(i%3-1)*4.85,y:9.75-Math.floor(i/3)*3.55,q:0,l:1})});
 return{t:titre('Demandez','à mes fiches',g),choix:-1,cherche:0,tic:(e,t,dt,d)=>{d.cherche=Math.max(0,d.cherche-dt);const k=1-Math.exp(-dt*7);cartes.forEach((c,i)=>{const scan=d.cherche>0&&Math.floor(t*13)%9===i,moi=d.choix===i&&!d.cherche;c.q+=((moi?1:0)-c.q)*k;const L=d.cherche>0?(scan?1:.5):d.choix===-1?1:moi?1:.42;c.l+=(L-c.l)*(scan?1:k);c.f.material.color.setScalar(c.l);const s=1+c.q*1.5;c.o.scale.setScalar(s);c.o.position.set(c.x*(1-c.q),c.y+(6.2-c.y)*c.q+Math.sin(t*1.3+i)*.05,c.q*4+(scan?.7:0));c.o.rotation.y=Math.sin(c.q*Math.PI)*.5})}}});
const norme=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(m=>m.length>1);
const VIDES=new Set('vous votre vos avec pour dans est ce que qui quoi les des une un la le de du et en au aux sur par plus peut pouvez faites fait moi mon ma mes tu ton ta tes il elle on nous je suis etes sont sera etre avoir avez aimez aime comment pourquoi quel quelle quels quelles'.split(' '));
const chercher=q=>{const M=norme(q).filter(m=>!VIDES.has(m));let best=-1,s0=0;FICHES.forEach(([n,x,cles],i)=>{const C=norme(cles),X=norme(x),pareil=(a,b)=>a===b||(a.length>4&&b.length>4&&a.slice(0,5)===b.slice(0,5));const s=M.reduce((s,m)=>s+(C.some(c=>pareil(c,m))?2:X.some(c=>pareil(c,m))?1:0),0);if(s>s0){s0=s;best=i}});return s0>1?best:-1};
const demander=async q=>{if(ici()!=='assistant')return;const j=++jeton;biblio.choix=-1;biblio.cherche=calme?0:1.1;$('dit').textContent='Je cherche…';$('actes').innerHTML='';for(let i=0;i<5;i++)setTimeout(()=>bruit(640+i*50,.04,.09,500),i*170);await new Promise(r=>setTimeout(r,calme?50:1150));if(j!==jeton||ici()!=='assistant')return;const n=chercher(q);biblio.choix=n<0?-2:n;bruit(n<0?200:520,.16,.22,n<0?140:1040);
 const encore=['Autre question',()=>{biblio.choix=-1;DIT.assistant()}];
 if(n<0)dire('Ce n’est pas dans mes fiches, et je n’invente pas. Demandez-moi directement.',[['Demander sur WhatsApp',wa('J’ai une question :\n\n'+q),1],encore],pas('assistant'));
 else dire(`« ${FICHES[n][1]} » Fiche ${FICHES[n][0]}.`,[[...encore,1],['Suite',apresAssistant]],pas('assistant'))};
const apresAssistant=()=>qui==='recruteur'?sauter('intro'):aller('besoin');
const ecrireQ=()=>{scene('<h3>Votre question</h3><form id="fq"><label>En quelques mots<input id="laq" maxlength="120" autocomplete="off" placeholder="Vous travaillez à distance ?"></label><button class="bt plein">Chercher</button></form><p>La recherche se fait sur cette page. Rien n’est envoyé.</p>');$('ecole').querySelector('.haut span').textContent='Mes fiches';$('ecole').showModal();$('fq').onsubmit=e=>{e.preventDefault();const q=$('laq').value.trim();if(!q)return;$('ecole').close();demander(q)}};

/* ---- votre projet : chaque réponse pose un étage ---- */
const QUESTIONS=[['Que voulez-vous faire ?',['Vendre en ligne','Donner des cours','Gérer mon activité','Me faire connaître','Autre chose'],''],['Aujourd’hui, vous utilisez quoi ?',['WhatsApp','Excel ou papier','WhatsApp et Excel','Un site, une appli','Rien encore'],'Avant : '],['Qui va s’en servir ?',['Mes clients','Mon équipe','Mes élèves','Moi seul'],'Pour : '],['C’est pour quand ?',['Dès que possible','D’ici 3 mois','Plus tard','Je me renseigne'],'']];
const rep=[],etages=[];nouveau('besoin',g=>{const geoToit=new THREE.ExtrudeGeometry(new THREE.Shape([[-6.4,0],[6.4,0],[4.1,2.7],[-4.1,2.7]].map(a=>new THREE.Vector2(...a))),{depth:5.6,bevelEnabled:false});geoToit.translate(0,-1.35,-2.8);
 [[13.4,3,6,1.5,'#b9652c','#fff',9],[11.6,2.9,5,4.45,'#f3d3ad','#0b2028',6.9],[10.4,2.7,4.6,7.25,'#e5a467','#0b2028',5.9],[0,2.7,5.6,9.95,'#0b6d8f','#fff',7.6]].forEach(([l,h,pr,y,c,enc,lt],i)=>{const o=new THREE.Group(),geo=l?new THREE.BoxGeometry(l,h,pr):geoToit,m=new THREE.Mesh(geo,mat(c));m.castShadow=m.receiveShadow=true;o.add(m);
  if(i===1||i===2)for(const s of[-1,1]){const f=new THREE.Mesh(geoBloc,blocM);f.scale.setScalar(1.7);poseA(f,s*(l/2-1.15),0,pr/2-.3,o)}
  const k=document.createElement('canvas');k.width=lt*90;k.height=150;const x=k.getContext('2d'),tx=new THREE.CanvasTexture(k);tx.colorSpace=THREE.SRGBColorSpace;textures.push(tx);poseA(new THREE.Mesh(new THREE.PlaneGeometry(lt,150/90),new THREE.MeshBasicMaterial({map:tx,fog:false})),i?0:-1.9,i?0:.35,pr/2+.02,o);
  const ecrire=s=>{x.fillStyle=c;x.fillRect(0,0,k.width,150);x.fillStyle=enc;x.textAlign='center';ajuste(x,s,k.width/2,102,88,k.width-16);tx.needsUpdate=true};ecrire('');
  const trait=new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:'#f3c795',transparent:true,opacity:.55,fog:false}));poseA(trait,0,y,0,g);poseA(o,0,y,0,g);o.visible=false;etages.push({o,trait,ecrire,y,q:0})});
 return{t:titre('Votre projet,','étage par étage',g),tic:(e,t,dt)=>etages.forEach((s,i)=>{if(rep[i]===undefined){s.q=0;s.o.visible=false;s.trait.visible=true;s.trait.material.opacity=.4+(i===rep.length?Math.sin(t*4)*.3+.2:0);return}
  const av=s.q;s.q=calme?1:Math.min(1,s.q+dt*2.1);s.o.visible=true;s.trait.visible=s.q<1;s.o.position.y=s.y+(1-chute(s.q))*15;if(av<.62&&s.q>=.62&&!calme){boum();secousse=.4;nuage(S.besoin.x,s.y-1,S.besoin.z+3,11)}})}});
const PLANS=[['une boutique avec un catalogue, les commandes et leur suivi','3 à 5 semaines','ndi-pourquoi'],['Liggeyo Campus : il existe déjà, vous pouvez y ouvrir votre école','','intro'],['une application pour vos commandes, votre stock et vos livraisons','3 à 5 semaines','ndi-livre'],['un site de 4 à 6 pages, que vous modifiez vous-même','2 semaines environ','lig-fait'],['un premier échange de 15 minutes, gratuit, pour bien comprendre','','']];
const monBesoin=()=>rep.length?'Mon projet : '+QUESTIONS[0][1][rep[0]]+(rep[1]>=0?'\nAujourd’hui : '+QUESTIONS[1][1][rep[1]]:'')+(rep[2]>=0?'\nPour : '+QUESTIONS[2][1][rep[2]]:'')+(rep[3]>=0?'\nQuand : '+QUESTIONS[3][1][rep[3]]:'')+'\n\nEn détail : ':'Mon projet : ';
const questionner=()=>{const n=rep.length;if(n<4){const[q,L,av]=QUESTIONS[n];return dire(`${n+1} sur 4. ${q}`,L.map((l,i)=>[l,()=>{clic();rep.push(i);etages[n].ecrire(av+(av==='Pour : '?l[0].toLowerCase()+l.slice(1):l));questionner()}]),pas('besoin'))}
 const[quoi,delai,ex]=PLANS[rep[0]];dire(`Merci. Je commencerais par ${quoi}.${delai?` Délai indicatif : ${delai}.`:''}`,[['Envoyer sur WhatsApp',wa(monBesoin()),1],...(ex&&rep[0]!==3?[['Voir un exemple',()=>sauter(ex)]]:[]),['Prix et délais',()=>aller('tarifs')],['Recommencer',()=>{rep.length=0;clic();questionner()}]],pas('besoin'))};

/* ---- prix et délais : la proposition écrite ---- */
const OFFRES={'Page de vente':['Une page claire','Formulaire ou paiement','Mise en ligne comprise','environ 5 jours'],Site:['4 à 6 pages','Vous le modifiez vous-même','Référencement de base','environ 2 semaines'],Application:['Comptes et données','2 ou 3 fonctions clés','Mise en ligne comprise','3 à 5 semaines'],IA:['Assistant ou automatisation','Relié à votre produit','Ses limites, par écrit','1 à 2 semaines'],Données:['Analyse de vos chiffres','Tableau de bord commenté','Mes recommandations','environ 1 semaine']};
let offre='Site';const devis=nouveau('tarifs',g=>{const k=document.createElement('canvas');k.width=1000;k.height=1000;const c=k.getContext('2d'),m=new THREE.CanvasTexture(k);m.colorSpace=THREE.SRGBColorSpace;m.anisotropy=4;textures.push(m);
 const ecrire=()=>{const L=OFFRES[offre];c.fillStyle='#fffaf2';c.fillRect(0,0,1000,1000);c.fillStyle='#e5a467';c.fillRect(0,0,1000,26);c.fillStyle='#0b2028';ajuste(c,offre,70,150,104,860);c.font=F('62px Instr, sans-serif');L.slice(0,3).forEach((l,i)=>{const y=278+i*100;c.strokeStyle='#12804f';c.lineWidth=13;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(74,y-20);c.lineTo(94,y);c.lineTo(130,y-42);c.stroke();ajuste(c,l,164,y,62,770,'Instr, sans-serif')});c.fillStyle='#b9c8c9';c.fillRect(70,552,860,5);c.fillStyle='#0b2028';c.fillText('Délai indicatif',70,650);c.font=F('700 62px Instr, sans-serif');c.fillText(L[3],70,732);c.font=F('62px Instr, sans-serif');c.fillText('Montant',70,850);c.font=F('700 62px Instr, sans-serif');c.fillText('détaillé, sur devis',70,932);m.needsUpdate=true};ecrire();
 const f=new THREE.Group();boite(11.4,11.4,.2,mat('#e9d9c2'),0,0,-.14,f);poseA(new THREE.Mesh(new THREE.PlaneGeometry(11.4,11.4),new THREE.MeshBasicMaterial({map:m,fog:false})),0,0,0,f);poseA(f,0,6.1,0,g);
 const sceau=disque(1.75,'#12804f',x=>{x.fillStyle='#fff';x.font=F('56px Young, serif');x.fillText('Votre',128,88);x.fillText('accord',128,140);x.font=F('34px Instr, sans-serif');x.fillText('d’abord',128,186)});poseA(sceau,1.9,3.3,.5,f);sceau.position.y=-2;
 return{t:titre('Prix et délais,','par écrit',g),ecrire,tour:0,tic:(e,t,dt,d)=>{d.tour*=Math.exp(-dt*5);f.rotation.y=Math.sin(t*.6)*.05+d.tour;f.rotation.z=-.015;const q=rebond(fx((e-.8)/.2));sceau.scale.setScalar(Math.max(.001,q));sceau.rotation.z=-.12}}});
const offres={html:()=>Object.keys(OFFRES).map(n=>`<button type="button" class="teinte" data-n="${n}" aria-pressed="${n===offre}">${n==='Page de vente'?'Page':n}</button>`).join(''),pret:z=>z.querySelectorAll('button').forEach(b=>b.onclick=()=>{offre=b.dataset.n;clic();devis.tour=calme?0:Math.PI*2;setTimeout(devis.ecrire,calme?0:90);z.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))})};

/* ---- les vidéos : on passe de l'une à l'autre ---- */
const PROFIL='https://www.tiktok.com/@mouha.m.10';
const LISTE=[['github','Le code caché sous la glace',''],['dakar','Construire depuis Dakar, sérieux ?','7723322034041654549'],['agace','Ce qui m’agace dans l’IA','7723303442915118342'],['zero','Mon IA m’a dit zéro. J’en avais 39.','7722155072276385076']];
const videoVide=document.createElement('video'),matFilm=new THREE.MeshBasicMaterial({map:new THREE.VideoTexture(videoVide),fog:false});matFilm.map.colorSpace=THREE.SRGBColorSpace;const gFilm=new THREE.Group();gFilm.visible=false;sc.add(gFilm);
const films=LISTE.map(([f,t,id],i)=>{const g=new THREE.Group();g.add(plaque(3.5,6.05,.34,.3,noir));const e=feuille(3.24,5.76,.2,affiches[i]);e.position.z=.02;g.add(e);g.visible=false;gFilm.add(g);return{g,e,mat:e.material,y:26,v:0,etat:0,x:(i-1.5)*4,z:0,r:0,s:1}});
let cur=0,ecoute=false;const lect=[];
const preparer=async i=>{if(lect[i])return;lect[i]={};try{const r=await fetch(`/visite/clips/${LISTE[i][0]}.mp4`,{signal});if(!r.ok)throw r.status;const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.src=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'video/mp4'}));const t=new THREE.VideoTexture(v);t.colorSpace=THREE.SRGBColorSpace;lect[i]={v,t};if(i===cur&&ici()==='videos')jouer()}catch(e){lect[i]=null}};
const jouer=async()=>{films.forEach((f,i)=>{if(i!==cur){f.e.material=f.mat;lect[i]?.v?.pause()}});const l=lect[cur];if(!l?.v){preparer(cur);return}const moi=cur;l.v.muted=!ecoute;try{await l.v.play()}catch{l.v.muted=true;ecoute=false;try{await l.v.play()}catch{return}}if(moi!==cur||ici()!=='videos'){l.v.pause();return}matFilm.map=l.t;films[cur].e.material=matFilm};
const arreter=()=>{lect.forEach(l=>l?.v?.pause());films.forEach(f=>f.e.material=f.mat)};
const changer=d=>{cur=(cur+d+4)%4;clic();presenter();jouer();preparer((cur+1)%4)};
const presenter=()=>dire(`« ${LISTE[cur][1]} »`,[['Suivante',()=>changer(1),1],['Précédente',()=>changer(-1)],[ecoute?'Couper le son':'Écouter',e=>{ecoute=!ecoute;e.currentTarget.textContent=ecoute?'Couper le son':'Écouter';jouer()}],['Voir en entier',LISTE[cur][2]?PROFIL+'/video/'+LISTE[cur][2]:PROFIL]],pas('videos'));

/* ---- la sortie ---- */
const FIN=["#...#.####.#..#.####..###.","#...#.#..#.#..#.#.....#..#",".#.#..#..#.#..#.####....#.",".#.#..#..#.#..#....#......","..#...####.####.####...#.."], cFin=plan(FIN,-12.5,4);
const sortie=new THREE.Group();sortie.visible=false;sc.add(sortie);const fin=new THREE.InstancedMesh(geoBloc,mat('#ffe6c6'),cFin.length);cFin.forEach(([x,y],i)=>poserBloc(fin,i,x,y,0));fin.castShadow=true;sortie.add(fin);boite(30,4,3.2,mat('#0a5f7d'),0,2,0,sortie);

/* ---- poussière ---- */
const NP=70,pg=new THREE.BufferGeometry(),pp=new Float32Array(NP*3),pv=[];for(let i=0;i<NP;i++)pv.push(V());pg.setAttribute('position',new THREE.BufferAttribute(pp,3));const pm=new THREE.PointsMaterial({color:'#fff0d8',size:.7,transparent:true,opacity:0,depthWrite:false}),pous=new THREE.Points(pg,pm);pous.frustumCulled=false;sc.add(pous);
const nuage=(x,y,z,l)=>{for(let i=0;i<NP;i++){pp[i*3]=x+(Math.random()-.5)*l;pp[i*3+1]=y;pp[i*3+2]=z+Math.random()*3;pv[i].set((Math.random()-.5)*9,Math.random()*7,Math.random()*7)}pm.opacity=.85};

/* ---- son, fabriqué sur place ---- */
let ac=null,son=true;const bruit=(f,d,vol,f2)=>{if(!son||!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2||f*.5,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)};
const toc=()=>{bruit(210,.1,.7,90);bruit(900,.03,.16,300)},boum=()=>{bruit(95,.65,.95,30);bruit(180,.14,.5,50)},clic=()=>bruit(520,.04,.12,400);
$('son').onclick=()=>{son=!son;$('son').textContent='Son : '+(son?'oui':'non');$('son').setAttribute('aria-pressed',son)};

/* ---- taille, stations et caméra ---- */
/* Une seule liste pour toute la visite : ajouter une étape ici suffit, les positions se calculent. */
let W=1,H=1,A=1,tanV=.4,portrait=false;const recul=l=>l/(tanV*A);
var p=0,etape=-1;const regard=V(),oeil=V(),S={};let cles=[],dec=0,decx=.13;
const cadrer=()=>{if(!dec)cam.clearViewOffset();else cam.setViewOffset(W,H,portrait?0:W*decx*dec,(portrait?.06:.07*fx(decx/.13))*H*dec,W,H)};
const ZL=-54,ZN=-104,ZV=-156,ZQ=-206,ZP=-256,ZF=-318,PAS=34,LIG='Liggeyo Campus',NDI='NDIMBEUL';
const ROUTE=[
 {id:'nom',salle:'Mon nom',x:0,z:ZM,tenue:.4,voyage:2.1,fond:C.ocre,pose:'explique',seul:1},
 {id:'intro',salle:LIG,x:0,z:ZL,fond:C.bleu,pose:'montre'},{id:'pourquoi',salle:LIG,x:PAS,z:ZL,fond:C.bleu,pose:'explique'},{id:'ecole',salle:LIG,x:PAS*2,z:ZL,fond:C.bleu,pose:'montre'},{id:'paiement',salle:LIG,x:PAS*3,z:ZL,fond:C.bleu,pose:'explique'},{id:'essai',salle:LIG,x:PAS*4,z:ZL,fond:C.bleu,pose:'modele'},{id:'lig-fait',salle:LIG,x:PAS*5,z:ZL,fond:C.bleu,pose:'montre'},
 {id:'choix',salle:'La suite',x:PAS*6,z:ZL,voyage:1.7,fond:C.bleu,pose:'explique',seul:1},
 {id:'ndi-pourquoi',salle:NDI,x:PAS*6,z:ZN,fond:C.terre,pose:'explique'},{id:'ndi-choisit',salle:NDI,x:PAS*7,z:ZN,fond:C.terre,pose:'montre'},{id:'ndi-livre',salle:NDI,x:PAS*8,z:ZN,fond:C.terre,pose:'explique'},{id:'ndi-gain',salle:NDI,x:PAS*9,z:ZN,fond:C.terre,pose:'modele'},{id:'ndi-fait',salle:NDI,x:PAS*10,z:ZN,voyage:1.5,fond:C.terre,pose:'montre'},
 {id:'videos',salle:'Mes vidéos',x:PAS*10,z:ZV,tenue:.7,voyage:1.5,fond:C.sable,pose:'explique',seul:1},
 {id:'moi',salle:'Qui je suis',x:PAS*10,z:ZQ,fond:C.foret,pose:'montre'},{id:'auryntix',salle:'Qui je suis',x:PAS*11,z:ZQ,fond:C.foret,pose:'explique'},{id:'assistant',salle:'Mes fiches',x:PAS*12,z:ZQ,voyage:1.5,fond:C.nuit,pose:'explique',seul:1},
 {id:'besoin',salle:'Votre projet',x:PAS*11,z:ZP,fond:C.terre,pose:'explique'},{id:'tarifs',salle:'Votre projet',x:PAS*12,z:ZP,voyage:1.5,fond:C.terre,pose:'montre'},
 {id:'fin',salle:'Contact',x:PAS*12,z:ZF,fond:C.nuit,pose:'modele',seul:1}];
{let c=0;ROUTE.forEach((s,i)=>{s.i=i;s.tenue??=.45;s.voyage??=.95;s.debut=c;s.fin=c+s.tenue;s.but=i?i===ROUTE.length-1?s.fin:c+s.tenue/2:0;c=s.fin+s.voyage;S[s.id]=s;const d=decor[s.id];if(d)d.g.position.set(s.x,0,s.z)})}
const TOTAL=S.fin.fin;$('route').style.height=(TOTAL+1)*100+'vh';gFilm.position.set(S.videos.x,0,ZV);sortie.position.set(S.fin.x,0,ZF);
const ici=()=>ROUTE[etape]?.id;
const taille=()=>{W=innerWidth;H=$('ciel').clientHeight||innerHeight;A=W/H;portrait=A<.9;cam.fov=portrait?60:42;tanV=Math.tan(cam.fov*Math.PI/360);cam.aspect=A;cam.updateProjectionMatrix();rendu.setSize(W,H,false);
 const g=portrait?1:1.42,dN=Math.max(portrait?0:27,recul(13.6)*g),dS=portrait?recul(7.9):Math.max(8.9/tanV,recul(20.5)),dV=portrait?recul(6.9):Math.max(8/tanV,recul(16.5)),dF=Math.max(portrait?0:27,recul(portrait?15.2:13.8)*g),b=portrait?-dN*.13:-1.2;
 S.porte=[V(0,3.7,portrait?recul(3.9):13.5),V(0,portrait?2.5:3.4,0)];S.vueNom=[V(0,7,ZM+dN),V(0,8.5+b,ZM)];cles=[];
 for(const s of ROUTE){const k=(q,e,r,x,w=0)=>cles.push([q,e,r,x,w]);
  if(s.id==='nom'){const hy=BASE+8.5,v=s.fin,l=s.voyage;k(0,...S.vueNom,.13);k(v,...S.vueNom,.13);k(v+l*.4,V(-3.5,hy,ZM+7),V(-3.5,hy,ZM-10),.06);k(v+l*.58,V(-3.5,hy,ZM-4),V(-3.5,hy-.5,ZM-20),0)}
  else if(s.id==='videos'){for(const q of[s.debut,s.fin])k(q,V(s.x,6,ZV+dV),V(s.x,portrait?4.6:6.6,ZV),-.062)}
  else if(s.id==='fin'){k(s.debut,V(s.x,7.5,ZF+dF),V(s.x,portrait?-6:4.6,ZF),.13);k(s.fin,V(s.x,7.2,ZF+dF*.97),V(s.x,portrait?-6:4.8,ZF),.13)}
  else{const y=portrait?6.9:7.9;k(s.debut,V(s.x-.8,8.4,s.z+dS),V(s.x,y,s.z),-.062,1);k(s.fin,V(s.x+.8,8.2,s.z+dS*(portrait?1:.97)),V(s.x,y,s.z),-.062,1);
   if(s.id==='choix'){k(s.fin+s.voyage*.45,V(s.x,4.8,ZL+3),V(s.x,4.8,ZL-14),0);k(s.fin+s.voyage*.58,V(s.x,5,ZL-4),V(s.x,5.4,ZL-26),0)}}}
 const x=portrait?-4.4:4.4;table.position.x=x;lueur.position.set(x+.9,4.75,ZL+5.8);
 placerLui();cadrer()};
/* Il est accroché à la caméra : le guide reste à côté du visiteur */
const place={x:0,y:0,z:-6,h:3},cible={...place};
const placerLui=()=>{const vh=12*tanV,st=acte==='visite'?ici():'nom';cible.h=portrait?vh*(st==='videos'?.19:st==='nom'||st==='fin'||!st?.33:.22):Math.min(vh*.66,vh*A*.36);cible.x=portrait?vh*A*.5-cible.h*.36:vh*A*.5-cible.h*.4;if(!portrait)cible.x+=vh*A*decx*dec;const bu=portrait&&$('bulle').classList.contains('la')?($('bulle').offsetHeight+13)/H:0;const tete=portrait&&bu&&acte==='visite'&&st!=='nom'&&st!=='fin'?cible.h*.36:0;cible.y=-vh/2-tete+(portrait?(bu-.06)*vh:-vh*.07*fx(decx/.13)-vh*.01);cible.z=-6};

/* ---- petites animations : une promesse par mouvement ---- */
const anims=new Set(), va=(d,f,e=x=>1-(1-x)**3)=>new Promise(ok=>anims.add({t:0,d:calme?Math.min(d,.05):d,f,e,ok})), pause=d=>va(d,()=>{});
let secousse=0,vite=1;addEventListener('pointerdown',e=>{if((acte==='nom'||acte==='entre')&&!e.target.closest('header'))vite=3},{signal});const fx=x=>Math.max(0,Math.min(1,x)), doux=x=>x*x*(3-2*x), chute=x=>x<.62?(x/.62)**2:1-Math.sin((x-.62)/.38*Math.PI)*.06*(1-x);

/* ---- la parole ---- */
let jeton=0;const dire=async(t,actes=[],pas='')=>{const j=++jeton;t=t.replace(/ ([:?!;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (F|h)(?![a-z])/g,'$1\u00a0$2').replace(/(\d) (\d{3})/g,'$1\u00a0$2');$('bulle').classList.add('la');$('pas').innerHTML=pas;$('actes').innerHTML='';
 for(const a of actes){if(a.html){const z=document.createElement('div');z.className='zone';z.innerHTML=a.html();$('actes').append(z);a.pret(z);continue}const[l,q,p]=a;const b=document.createElement(typeof q==='string'?'a':'button');b.className='bt'+(p?' plein':'');b.textContent=l;if(typeof q==='string')b.href=q;else{b.type='button';b.onclick=q}$('actes').append(b)}
 if(calme){$('dit').textContent=t;return}
 $('dit').innerHTML='<span class="lu"></span><span aria-hidden="true"></span><span aria-hidden="true" class="reste"></span>';const[lu,vis,reste]=$('dit').children;lu.textContent=t;for(let i=0;i<t.length+2;i+=2){if(j!==jeton)return;vis.textContent=t.slice(0,i);reste.textContent=t.slice(i);await new Promise(r=>setTimeout(r,17))}};

/* ---- acte 1 : la porte ---- */
var acte='porte',qui='curieux',nomV='';
const frapper=async()=>{if(acte!=='porte')return;acte='attend';$('porte').style.display='none';jeton++;$('bulle').classList.remove('la');try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch{}
 for(let i=0;i<2;i++){toc();$('toc').classList.remove('la');void $('toc').offsetWidth;$('toc').classList.add('la');await va(.26,x=>{anneau.rotation.x=-Math.sin(x*Math.PI)*.9;gond.position.z=.1-Math.sin(x*Math.PI)*.07})}
 await pause(.35);dire('Qui est là ?',[['Un client',()=>entrer('client'),1],['Un recruteur',()=>entrer('recruteur')],['Un curieux',()=>entrer('curieux')]])};
$('porte').onclick=frapper;
const entrer=async q=>{if(acte!=='attend')return;acte='entre';qui=q;jeton++;$('bulle').classList.remove('la');clic();
 lui.visible=true;Object.assign(place,surPorte());
 va(1,x=>{gond.rotation.y=-x*1.9});await pause(.45);
 await va(.55,x=>{place.y=surPorte().y-(1-x)*3.2},x=>1+2.2*(x-1)**3+1.2*(x-1)**2);
 await dire(q==='recruteur'?'Bienvenue ! Moi, c’est Mouhamadou Diouf, développeur web et IA à Dakar. Mon CV est en haut. Venez voir ce que j’ai construit.':'Bienvenue ! Moi, c’est Mouhamadou Diouf, développeur web et IA à Dakar. Entrez, je vous fais visiter.');
 await pause(q==='recruteur'?1.6:1.1);jeton++;$('bulle').classList.remove('la');nommer()};
const surPorte=()=>{const p=V(0,.4,-.9);cam.updateMatrixWorld();cam.worldToLocal(p);return{x:p.x,y:p.y,z:p.z,h:5.7}};

/* ---- acte 2 : il tire, ça tombe ---- */
const tirer=async n=>{poser('montre');corde.visible=true;for(let i=0;i<n;i++)await va(.24,x=>{traction=Math.sin(x*Math.PI)},x=>x);traction=0};let traction=0,tombe=false;
const nommer=async()=>{acte='nom';placerLui();const p0={...place},a=S.porte;
 await va(1.5,x=>{const e=doux(x);oeil.lerpVectors(a[0],V(0,4.2,-3),e);regard.lerpVectors(a[1],V(0,4.6,ZM),e);for(const k of['x','y','z','h'])place[k]=p0[k]+(cible[k]-p0[k])*Math.min(1,e*1.25)},x=>x);
 facade.visible=false;const d=V(0,4.2,-3),r=V(0,4.6,ZM);
 await va(.9,x=>{oeil.lerpVectors(d,S.vueNom[0],x);regard.lerpVectors(r,S.vueNom[1],x);dec=x;cadrer()},doux);
 await tirer(2);
 const n=cMD.length;await va(.62,x=>{const y=(1-chute(x))*34;for(let i=0;i<n;i++)poserBloc(blocs,i,cMD[i][0],cMD[i][1]+y,ZM,2.3);blocs.instanceMatrix.needsUpdate=true;if(x>=.62&&!tombe){tombe=true;boum();secousse=1;nuage(0,BASE,ZM+1,24)}},x=>x);
 await pause(.65);await tirer(2);
 /* les blocs du MD se rangent, les autres pleuvent */
 let coups=0;await va(1.55,x=>{for(let i=0;i<nb;i++){const[x1,y1]=cNom[i];if(i<n){const e=doux(fx(x*2.2-i/n*.5));poserBloc(blocs,i,cMD[i][0]+(x1-cMD[i][0])*e,cMD[i][1]+(y1-cMD[i][1])*e+Math.sin(e*Math.PI)*3,ZM+Math.sin(e*Math.PI)*4,2.3-1.3*e,e*Math.PI*2)}else{const q=fx(x*2-(i-n)/(nb-n)*.95);poserBloc(blocs,i,x1,y1+(1-chute(q))*30,ZM,1)}}blocs.instanceMatrix.needsUpdate=true;const c=Math.floor(x*9);if(c>coups){coups=c;if(c>2)bruit(150+c*12,.09,.35,60)}},x=>x);
 boum();secousse=.8;nuage(0,BASE,ZM+1,26);corde.visible=false;poser('explique');
 vite=1;acte='visite';$('rapide').hidden=true;$('plan').hidden=false;racine.classList.remove('fige');scrollTo(0,0);p=0;etape=-1};

/* ---- acte 3 : le défilement ---- */
const defil=()=>Math.max(1,$('route').offsetHeight-innerHeight), haut=id=>S[id].but/TOTAL*defil();
const aller=id=>scrollTo({top:haut(id),behavior:calme?'auto':'smooth'});
/* sauter une salle : un voile court, sinon la caméra traverserait tout à grande vitesse */
let vole=false,origine=null;const sauter=async(id,retour)=>{if(vole)return;vole=true;origine=retour?null:{de:ici(),vers:id};arreter();$('voile').classList.add('la');clic();await new Promise(r=>setTimeout(r,260));scrollTo({top:haut(id),behavior:'instant'});p=S[id].but;etape=-1;for(const k in decor)if(k!==id)decor[k].e=0;await new Promise(r=>setTimeout(r,90));$('voile').classList.remove('la');vole=false};
const ouvrir=(id,retour)=>Math.abs(S[id].i-etape)===1?aller(id):sauter(id,retour);
const pas=id=>{const s=S[id],L=ROUTE.filter(x=>x.salle===s.salle),apres=ROUTE.slice(s.i+1).find(x=>x.salle!==s.salle);const de=origine?.vers===id&&origine.de&&origine.de!==id?origine.de:s.i?ROUTE[s.i-1].id:'';return`<span>${s.salle}${s.seul?'':` · ${L.indexOf(s)+1} sur ${L.length}`}</span>`+(de?`<button type="button" data-a="${de}" data-r="1">Revenir</button>`:'')+(apres&&s.id!=='choix'&&s.id!=='nom'?`<button type="button" data-a="${apres.id}">${s.id==='videos'?'Continuer':'Passer'}</button>`:'')};
$('pas').onclick=e=>{const b=e.target.closest('[data-a]');if(b)ouvrir(b.dataset.a,!!b.dataset.r)};
const LIEUX=[['intro','Liggeyo Campus','mon produit, pour les formateurs'],['ndi-pourquoi','NDIMBEUL','vendre sans stock'],['videos','Mes vidéos','un outil, une histoire'],['moi','Qui je suis','études et travail'],['auryntix','Auryntix','mon travail à l’agence'],['assistant','Mes fiches','posez une question'],['besoin','Votre projet','quatre questions'],['tarifs','Prix et délais','ce que vous recevez'],['fin','Contact','WhatsApp, CV']];
$('liste').innerHTML=LIEUX.map(([id,a,b])=>`<button type="button" data-l="${id}">${a}<span>${b}</span></button>`).join('')+`<a href="${RAPIDE}">Version rapide<span>tout sur une page, sans 3D</span></a>`;
$('plan').onclick=()=>$('lieux').showModal();$('fermerPlan').onclick=()=>$('lieux').close();$('liste').onclick=e=>{const b=e.target.closest('[data-l]');if(b){$('lieux').close();sauter(b.dataset.l)}};
const suite=(id,l='Suite')=>[l,()=>aller(id),1];
const francs=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u202f')+' F';
const teintes={html:()=>Object.entries(COUL).map(([n,[m,c]])=>`<button type="button" class="teinte" data-n="${n}" aria-pressed="${ecole.tel.children[1].material.map===m}"><i style="background:${c}"></i>${n}</button>`).join(''),pret:z=>z.querySelectorAll('.teinte').forEach(b=>b.onclick=()=>teindre(b.dataset.n))};
let prixV=10000;const prixZone={html:()=>`<label class="prixv">Le vendeur vend à <b id="pv">${francs(prixV)}</b><input id="prixvente" type="range" min="6500" max="15000" step="500" value="${prixV}"></label><p class="gain">Le vendeur gagne <b id="gv">${francs(prixV-6000)}</b> par vente</p>`,pret:z=>{z.querySelector('input').oninput=e=>{prixV=+e.target.value;gain=prixV-6000;$('pv').textContent=francs(prixV);$('gv').textContent=francs(gain);bruit(500+gain/12,.05,.14,700+gain/12)}}};
const CV='/CV-Mouhamadou-Diouf.pdf';
const DIT={
 nom:()=>dire(qui==='client'?'Diouf Builds, c’est chez moi. Dites-moi votre besoin, ou entrez : on passe à travers le mur.':qui==='recruteur'?'Diouf Builds, c’est chez moi. Qui je suis d’abord, ou mes projets ?':'Diouf Builds, c’est chez moi. Entrez : on passe à travers le mur.',qui==='client'?[['Dire mon besoin',()=>sauter('besoin'),1],['Entrer',()=>aller('intro')]]:qui==='recruteur'?[['Qui êtes-vous ?',()=>sauter('moi'),1],['Entrer',()=>aller('intro')]]:[suite('intro','Entrer'),['Vos vidéos',()=>sauter('videos')]],pas('nom')),
 intro:()=>dire('C’est ma plateforme pour les formateurs. Chacun ouvre sa propre école en ligne. Touchez la lampe, on y voit mieux.',[suite('pourquoi','Pourquoi ?')],pas('intro')),
 pourquoi:()=>dire('Un formateur sait enseigner. Mais pour vendre en ligne, beaucoup de plateformes demandent une carte bancaire. Ici, on paie avec Wave ou Orange Money.',[suite('ecole','Et alors ?')],pas('pourquoi')),
 ecole:()=>dire('Alors chaque formateur a son école : son nom, ses couleurs, ses cours. Essayez une couleur.',[teintes,suite('paiement')],pas('ecole')),
 paiement:()=>dire('L’élève paie, puis envoie le numéro du reçu. Le formateur vérifie et ouvre le cours. Liggeyo ne prend rien sur ses ventes.',[suite('essai')],pas('paiement')),
 essai:()=>dire('Vous voulez essayer ? Vous serez l’élève, puis le formateur. Sinon, on continue.',[['Essayer',eleve,1],['Continuer',()=>aller('lig-fait')],qui==='recruteur'?['Lire mon CV',CV]:['Je veux mon école en ligne',wa('J’ai visité Liggeyo Campus sur votre portfolio. Je voudrais la même chose pour mes formations.\n\nCe que j’enseigne : ')]],pas('essai')),
 'lig-fait':()=>dire(''+(qui==='recruteur'?'Next.js et Supabase, depuis 2025':'Je l’ai créé en 2025')+'. Mon choix : le paiement par téléphone plutôt que la carte, et des données séparées pour chaque école.',[suite('choix'),['Voir le site','https://liggeyo.com']],pas('lig-fait')),
 choix:()=>dire('Curieux de voir autre chose ? Touchez une porte.',[['Vos vidéos',()=>sauter('videos')],['NDIMBEUL',()=>aller('ndi-pourquoi'),1],['J’ai un projet',()=>sauter('besoin')],['Qui êtes-vous ?',()=>sauter('moi')]],pas('choix')),
 'ndi-pourquoi':()=>dire('Un projet d’équipe : je suis le développeur. Pour vendre, il faut d’abord acheter du stock. S’il ne part pas, l’argent dort.',[['Enlever le stock',vider,1]],pas('ndi-pourquoi')),
 'ndi-choisit':()=>dire('Ici, le vendeur n’achète rien d’avance. Il choisit dans un catalogue, avec le prix de gros et un prix conseillé.',[suite('ndi-livre')],pas('ndi-choisit')),
 'ndi-livre':()=>dire('Il note la commande de son client. Un livreur l’apporte et reçoit l’argent.',[suite('ndi-gain','Et son gain ?')],pas('ndi-livre')),
 'ndi-gain':()=>dire('Exemple : un produit à 6 000 F en gros, livraison payée par le client. À vous de fixer le prix.',[prixZone,suite('ndi-fait'),['Je veux ma boutique',wa('J’ai visité NDIMBEUL sur votre portfolio. Je voudrais faire développer ma boutique en ligne.\n\nCe que je veux vendre : ')]],pas('ndi-gain')),
 'ndi-fait':()=>dire('Voilà ce qu’il y a derrière. Encore curieux ?',[suite('videos','Oui, vos vidéos'),['Voir le site','https://ndimbeul.app']],pas('ndi-fait')),
 videos:()=>presenter(),
 moi:()=>dire(qui==='recruteur'?'Développeur et Data Analyst junior chez Auryntix, en Master Data Science et IA, et créateur de Liggeyo. Sur place à Dakar, ou à distance.':'C’est moi, en quatre marches. Je travaille chez Auryntix, j’étudie la data et l’IA, et Liggeyo est mon propre produit.',[suite('auryntix','Chez Auryntix'),['Posez-moi une question',()=>sauter('assistant')],['Mon CV',CV],['LinkedIn','https://www.linkedin.com/in/mouhamadoudiouf']],pas('moi')),
 auryntix:()=>dire('Chez Auryntix, je cadre les besoins et je développe.',[suite('assistant','Posez-moi une question'),['Voir le site','https://www.auryntix.com']],pas('auryntix')),
 assistant:()=>{biblio.choix=-1;dire(qui==='recruteur'?'La première étape d’un RAG : retrouver la bonne fiche avant de rédiger. Ici, une recherche par mots-clés, sans modèle.':'Un assistant doit d’abord trouver la bonne page. Voici cette étape, sur neuf fiches que j’ai écrites.',[...['À distance ?','Combien de temps ?','Votre plat préféré ?'].map(q=>[q,()=>demander(q)]),['Écrire ma question',ecrireQ,1]],pas('assistant'))},
 besoin:()=>questionner(),
 tarifs:()=>dire('Le prix dépend de votre besoin. Premier échange gratuit, puis une proposition chiffrée. Je commence après votre accord.',[offres,['Demander un prix',wa('Je voudrais une proposition chiffrée.\n\n'+monBesoin()),1],['Contact',()=>aller('fin')]],pas('tarifs')),
 fin:()=>dire(qui==='recruteur'?'Et votre équipe ? Je suis disponible à Dakar ou à distance.':'Et vous, quel est votre projet ? Le premier échange est gratuit.',qui==='recruteur'?[['M’écrire sur WhatsApp',wa('Je vous écris pour un poste.\n\nLe poste : '),1],['Lire mon CV',CV],['Voir mes projets',()=>sauter('intro')]]:[['M’écrire sur WhatsApp',wa('J’ai visité votre portfolio.\n\n'+monBesoin()),1],...(rep.length?[]:[['Quatre questions',()=>sauter('besoin')]]),['Tous mes projets',RAPIDE]],pas('fin'))};

/* ---- toucher la scène : lampe, portes, vidéos ---- */
const rayon=new THREE.Raycaster();const vise=e=>{if(acte!=='visite')return;rayon.setFromCamera(new THREE.Vector2(e.clientX/W*2-1,-(e.clientY/H)*2+1),cam);const l=ici(),t=o=>rayon.intersectObject(o,true).length;
 if(l==='intro'&&rayon.ray.distanceToPoint(lampe.getWorldPosition(V()).add(V(0,1.6,0)))<1.9)return()=>{allume=!allume;clic()};
 if(l==='choix'){const q=portes.find(q=>t(q.o));survol=q?.id||'';if(q)return()=>q.id==='ndi-pourquoi'?aller(q.id):sauter(q.id)}
 if(l==='videos'){const i=films.findIndex(f=>t(f.g));if(i===cur)return()=>{const v=lect[cur]?.v;if(v)v.paused?jouer():v.pause()};if(i>=0)return()=>changer((i-cur+4)%4)}};
let dep=null,glissade=false;$('ciel').addEventListener('pointerdown',e=>{dep=[e.clientX,e.clientY];glissade=false});
$('ciel').addEventListener('pointerup',e=>{if(!dep||ici()!=='videos')return;const x=e.clientX-dep[0],y=e.clientY-dep[1];dep=null;if(Math.abs(x)>38&&Math.abs(x)>Math.abs(y)*1.3){glissade=true;changer(x<0?1:-1)}});
$('ciel').addEventListener('click',e=>{if(glissade){glissade=false;return}vise(e)?.()});$('ciel').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')$('ciel').style.cursor=vise(e)?'pointer':''});
addEventListener('keydown',e=>{if(ici()==='videos'&&!$('ecole').open&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))changer(e.key==='ArrowRight'?1:-1)},{signal});

/* ---- essayer : l'élève, puis le formateur ---- */
const scene=(h)=>{$('scene').innerHTML=h;$('scene').querySelector('button,input')?.focus({preventScroll:true})};
function eleve(){$('ecole').querySelector('.haut span').textContent='Démonstration';scene('<p class="demo">Paiement fictif : rien n’est débité.</p><h3 style="margin-top:14px">Vous êtes l’élève</h3><p>Vous voulez suivre « Premiers pas en couture », un cours d’exemple.</p><div class="prix"><span>Prix d’exemple</span><b>5 000 F</b></div><button class="bt wave" data-e="paye">Payer avec Wave</button><button class="bt om" data-e="paye">Payer avec Orange Money</button>');$('ecole').showModal()}
$('scene').onclick=async e=>{const b=e.target.closest('[data-e]');if(!b)return;const k=b.dataset.e;clic();
 if(k==='paye')scene('<h3>C’est payé</h3><p>Vous envoyez le numéro du reçu à votre formateur.</p><div class="prix"><span>Reçu d’exemple</span><b>A-1027</b></div><button class="bt plein" data-e="envoie">Envoyer le numéro</button>');
 if(k==='envoie')scene('<p class="demo">Vous changez de place.</p><h3 style="margin-top:14px">Vous êtes le formateur</h3><p>Un élève a envoyé son numéro de reçu. Vous regardez votre téléphone : l’argent est-il arrivé ?</p><div class="prix"><span>Reçu, A-1027</span><b>5 000 F</b></div><button class="bt plein" data-e="ouvre">Oui, ouvrir le cours</button>');
 if(k==='ouvre'){bruit(520,.2,.25,1040);scene('<h3>Le cours est ouvert</h3><p>Vous redevenez l’élève. Leçon 1 : avant de couper le tissu, que fait-on ?</p><button class="bt" data-e="non">On coud le bouton</button><button class="bt" data-e="oui">On mesure deux fois</button><button class="bt" data-e="non">On repasse le fil</button><p id="avis" role="status"></p>')}
 if(k==='non')$('avis').textContent='Pas encore. Une fois coupé, le tissu ne revient pas : pensez aux mesures.';
 if(k==='oui')scene('<h3>Exact.</h3><p>Quiz réussi. Le certificat est prêt.</p><label>Votre prénom, si vous voulez<input id="prenom" maxlength="24" autocomplete="off"></label><button class="bt plein" data-e="fin">Voir le certificat</button>');
 if(k==='fin'){nomV=($('prenom').value||'').trim()||'Vous';boum();scene('<div class="diplome">Certificat d’exemple<strong></strong>a terminé « Premiers pas en couture »</div><p class="demo" style="margin-top:14px">Démonstration, sans valeur. Votre prénom n’est pas gardé.</p><button class="bt plein" data-e="sortir">Continuer la visite</button><a class="bt" href="https://liggeyo.com">Ouvrir le vrai Liggeyo</a>');$('scene').querySelector('strong').textContent=nomV}
 if(k==='sortir'){$('ecole').close();aller('lig-fait')}};
$('fermer').onclick=()=>$('ecole').close();

/* ---- chaque image ---- */
const h1=new THREE.Clock();let lent=0,vus=0,temps=0,glisse=0;
const aj={m:1,y:0};const ajuster=dt=>{const s=ROUTE[etape];if(!portrait||!s||!decor[s.id])return;const haut=$('bulle').offsetTop,u=W/15.8,v=Math.min(u,(haut-106)/16.9),k=1-Math.exp(-dt*7);aj.m+=(u/v-aj.m)*k;aj.y+=(-.75+(haut-.44*H)/v-aj.y)*k};
const chemin=q=>{let i=0;while(i<cles.length-2&&q>cles[i+1][0])i++;const[a,b]=[cles[i],cles[i+1]],e=doux(fx((q-a[0])/(b[0]-a[0])));oeil.lerpVectors(a[1],b[1],e);regard.lerpVectors(a[2],b[2],e);if(portrait&&aj.y){const w=(a[4]||0)+((b[4]||0)-(a[4]||0))*e;if(w){oeil.z+=recul(7.9)*(aj.m-1)*w;regard.y+=(aj.y-6.9)*w}}const x=a[3]+(b[3]-a[3])*e;if(x!==decx){decx=x;cadrer()}};
/* quand le décor monte, quand il rentre dans le sol (en part de voyage) */
const MONTE={intro:[.75,.2],'ndi-pourquoi':[.5,.08],moi:[.5,.08],besoin:[.5,.08]},RENTRE={choix:[.62,.74],'ndi-fait':[.04,.34],assistant:[.04,.34],tarifs:[.04,.34]};
const image=()=>{const dt=Math.min(h1.getDelta(),.05);temps+=dt;
 for(const a of[...anims]){a.t+=dt*vite;const x=fx(a.t/a.d);a.f(a.e(x));if(x>=1){anims.delete(a);a.ok()}}
 if(acte==='visite'){const but=fx(scrollY/defil())*TOTAL;p+=(but-p)*(calme?1:1-Math.exp(-dt*6));if(Math.abs(but-p)<.002)p=but;ajuster(dt);chemin(p);
  let n=-1,cache=false;ROUTE.forEach((s,i)=>{const av=i?ROUTE[i-1].voyage:0;if(p>=s.debut-.2*av&&p<=s.fin+.18*s.voyage)n=i;const t=(p-s.fin)/s.voyage;if((s.id==='nom'&&t>.18&&t<.72)||(s.id==='choix'&&t>.2&&t<.72))cache=true;if(t>=0&&t<=1&&ROUTE[i+1])sc.background.lerpColors(s.fond,ROUTE[i+1].fond,doux(fx((t-.32)/.36)));else if(p>=s.debut&&p<=s.fin)sc.background.copy(s.fond);
   const d=decor[s.id];if(!d)return;const m=MONTE[s.id]||[.62,.12],r=RENTRE[s.id]||[.14,.66];const e=p<s.debut?1-fx(((s.debut-p)/av-m[1])/(m[0]-m[1])):1-fx((t-r[0])/(r[1]-r[0]));const v=dt*1.7;d.e+=Math.max(-v*1.5,Math.min(v,e-d.e));if(calme)d.e=e;
   d.g.visible=d.e>.002;if(!d.g.visible){d.pose=false;return}d.g.position.y=(1-rebond(doux(d.e)))*-17.5;if(d.e>.97&&!d.pose){d.pose=true;bruit(120,.16,.4,55)}d.t?.(fx((d.e-.55)/.45));d.tic?.(d.e,temps,dt,d)});
  if(n!==etape){const av=ici();etape=n;if(av==='videos')arreter();if(n<0){jeton++;$('bulle').classList.remove('la')}else{poser(ROUTE[n].pose);DIT[ROUTE[n].id]();if(ici()==='videos')jouer()}}
  sc.fog.color.copy(sc.background);solM.color.copy(sc.background).multiplyScalar(.88);const L=sc.background;racine.classList.toggle('nuit',L.r*.3+L.g*.6+L.b*.1<.24);
  glisse+=((cache?1:0)-glisse)*Math.min(1,dt*7);
  blocs.visible=socle.visible=p<S.nom.fin+S.nom.voyage*.7;sortie.visible=p>S.fin.debut-S.tarifs.voyage*.6;
  const pv=p-S.videos.debut,vh=portrait?1.72:1.55;const parti=(p-S.videos.fin)/S.videos.voyage;if(pv>-2&&!lect[cur]&&parti<.5)preparer(cur);gFilm.position.y=-18*doux(fx(parti/.34));
  gFilm.visible=pv>-.75&&parti<.36;films.forEach((f,i)=>{let d=(i-cur+4)%4;if(d===3)d=-1;const a=Math.abs(d),X=d*(portrait?6.6:6.4)*(d===2?1.05:1),Z=-a*2.6,R=-d*.32,K=a?vh*.72:vh,q=1-Math.exp(-dt*9);f.x+=(X-f.x)*q;f.z+=(Z-f.z)*q;f.r+=(R-f.r)*q;f.s+=(K-f.s)*q;
   if(pv>-.5+i*.09&&!f.etat){f.etat=1;f.y=26;f.v=0;f.x=X;f.z=Z}if(pv<-.75&&f.etat)f.etat=0;f.g.visible=f.etat>0;
   if(f.etat===1){f.v-=70*dt;f.y+=f.v*dt;if(f.y<=0){f.y=0;if(f.v<-9){boum();secousse=.45;nuage(S.videos.x+f.x,0,ZV+f.z+1,4);f.v*=-.28}else{f.v=0;f.etat=2}}}
   f.g.position.set(f.x,f.y+3.05*f.s,f.z);f.g.rotation.set(0,f.r,f.etat===1?(i%2?-1:1)*.05*Math.min(1,f.y):0);f.g.scale.setScalar(f.s)});
  sol.position.x=oeil.x;sol.position.z=oeil.z;
 }
 if(acte==='visite'||!facade.visible){soleil.position.set(oeil.x-13,20,oeil.z+2);soleil.target.position.set(oeil.x,2,oeil.z-28)}
 const lum=allume&&decor.intro.e>.8;lueur.intensity+=((lum?90:0)-lueur.intensity)*Math.min(1,dt*12);abatM.emissiveIntensity+=((lum?1.1:0)-abatM.emissiveIntensity)*Math.min(1,dt*12);
 secousse*=Math.exp(-dt*7);cam.position.copy(oeil);if(!calme){cam.position.x+=Math.sin(temps*71)*secousse*.35;cam.position.y+=Math.sin(temps*93)*secousse*.35+Math.sin(temps*.8)*.04}cam.lookAt(regard);
 if(acte==='visite'){placerLui();for(const k of['y','h'])place[k]+=(cible[k]-place[k])*(1-Math.exp(-dt*11));place.x=cible.x;place.z=cible.z}
 if(acte==='entre'&&gond.rotation.y<-1.85&&!anims.size)Object.assign(place,surPorte());
 saut=Math.min(1,saut+dt*4);const k=1-Math.sin(saut*Math.PI)*.05;
 lui.material.depthTest=acte==='entre';lui.position.set(place.x,place.y-glisse*place.h*1.3-traction*.16,place.z);lui.scale.set(place.h*(2-k),place.h*k*(1+Math.sin(temps*1.5)*.004),1);
 if(corde.visible){corde.position.set(place.x-place.h*.75*.35,place.y+place.h*.55-traction*.16,place.z-.02);corde.scale.y=8}
 if(pm.opacity>.01){pm.opacity*=Math.exp(-dt*2.6);for(let i=0;i<NP;i++){pp[i*3]+=pv[i].x*dt;pp[i*3+1]=Math.max(0,pp[i*3+1]+pv[i].y*dt);pp[i*3+2]+=pv[i].z*dt;pv[i].y-=9*dt}pg.attributes.position.needsUpdate=true}
 pous.visible=pm.opacity>.01;
 /* si ça peine, on allège sans rien dire */
 if(dt>.034)lent++;if(++vus===90){if(lent>45&&dpr>1){dpr=1;rendu.setPixelRatio(1);rendu.setSize(W,H,false);rendu.shadowMap.enabled=false;soleil.castShadow=false}vus=lent=0}
 rendu.render(sc,cam)};
taille();addEventListener('resize',()=>{const l=innerWidth;if(l!==W||Math.abs(innerHeight-H)>140)taille();if(acte==='porte'||acte==='attend'){oeil.copy(S.porte[0]);regard.copy(S.porte[1])}},{signal});
oeil.copy(S.porte[0]);regard.copy(S.porte[1]);soleil.position.set(-9,15,16);soleil.target.position.set(0,2,-6);
/* tout préparer pendant l'attente, pour ne rien figer en route */
textures.forEach(x=>rendu.initTexture(x));for(const k in decor)decor[k].t?.(1);
{const essaiFilm=new THREE.Mesh(new THREE.PlaneGeometry(1,1),matFilm);sc.add(essaiFilm);const caches=[],coupes=[];sc.traverse(o=>{if(!o.visible){caches.push(o);o.visible=true}if(o.frustumCulled){coupes.push(o);o.frustumCulled=false}});rendu.compile(sc,cam);rendu.render(sc,cam);caches.forEach(o=>o.visible=false);coupes.forEach(o=>o.frustumCulled=true);sc.remove(essaiFilm)}
rendu.setAnimationLoop(image);$('attente').style.opacity=0;setTimeout(()=>$('attente').style.display='none',400);
dire('Il y a quelqu’un ? Touchez la porte pour frapper.');
document.addEventListener('visibilitychange',()=>{rendu.setAnimationLoop(document.hidden?null:image);if(ici()==='videos')document.hidden?lect[cur]?.v?.pause():jouer()},{signal});
nettoyer=()=>{jeton=-1e9;rendu.setAnimationLoop(null);anims.clear();lect.forEach(l=>{if(l?.v){l.v.pause();URL.revokeObjectURL(l.v.src);l.v.removeAttribute('src');l.t.dispose()}});textures.forEach(t=>t.dispose());sc.traverse(o=>{o.geometry?.dispose();for(const m of[].concat(o.material||[]))m.dispose()});rendu.dispose();rendu.forceContextLoss();ac?.close()};
}
return()=>{mort=true;arret.abort();nettoyer()};
}
