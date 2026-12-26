/* ENVIRONNEMENTS HOLOGRAPHIQUES
   Un décor 3D autour de chaque hologramme : sol en courbes de niveau, végétation, glace, corail, particules.
   Tout est fabriqué par le code (aucun modèle à télécharger) et mis à l'échelle de l'animal :
   la taille réelle en mètres fixe celle des arbres, des herbes et des rochers. */

/* milieu, taille réelle en mètres du plus grand côté du modèle, posé au sol ou non.
   Calé sur la hauteur ou la longueur connue de l'animal, dans la pose du modèle. */
export const HABITATS={
  loxodonta_africana:['savane',3.6,1],giraffa_camelopardalis:['savane',4.8,1],panthera_leo:['savane',1.4,1],struthio_camelus:['savane',2.4,1],ceratotherium_simum:['savane',3.9,1],
  smutsia_temminckii:['savane',.95,1],acinonyx_jubatus:['savane',1.95,1],equus_quagga:['savane',2.35,1],myrmecophaga_tridactyla:['cerrado',1.9,1],varanus_komodoensis:['ile',2.1,1],
  vulpes_zerda:['desert',.62,1],suricata_suricatta:['desert',.3,1],osphranter_rufus:['outback',2.1,1],saiga_tatarica:['steppe',1.2,1],rhinoceros_unicornis:['hautes_herbes',3.3,1],
  pongo_abelii:['jungle',1.3,1],panthera_tigris:['jungle',1.5,1],panthera_onca:['jungle',1.55,1],pan_troglodytes:['jungle',.85,1],okapia_johnstoni:['jungle',2.1,1],apteryx_australis:['jungle',.48,1],
  bradypus_variegatus:['canopee',.75,0],harpia_harpyja:['canopee',.95,1],buceros_bicornis:['canopee',.95,1],
  canis_simensis:['hauts_plateaux',1,1],ursus_arctos:['foret',1.5,1],canis_lupus:['foret',1.2,1],procyon_lotor:['foret',.85,1],anser_caerulescens:['toundra',.75,1],gulo_gulo:['toundra',.72,1],
  crocodylus_niloticus:['berge',4.2,1],hippopotamus_amphibius:['berge',2.3,1],balaeniceps_rex:['berge',1.2,1],alcedo_atthis:['berge',.25,0],phoenicopterus_roseus:['lagune',1.35,1],limulus_polyphemus:['plage',.5,1],
  ursus_maritimus:['banquise_terre',2.4,1],monodon_monoceros:['banquise',6.2,0],orcinus_orca:['banquise',5.6,0],
  megaptera_novaeangliae:['large',10.5,0],physeter_macrocephalus:['large',15,0],rhincodon_typus:['large',9,0],mola_mola:['large',2.4,0],thunnus_thynnus:['large',2.4,0],tursiops_truncatus:['large',2.2,0],
  sphyrna_mokarran:['recif',3.2,0],odontodactylus_scyllarus:['recif',.14,1],amphiprion_ocellaris:['anemones',.08,0],octopus_vulgaris:['rochers',.8,1],hippocampus_hippocampus:['herbier',.11,0],
  melanocetus_johnsonii:['nuit',.13,0],opisthoteuthis:['abysses',.3,0],salmo_salar:['riviere',.65,0],plecoglossus_altivelis:['riviere',.2,0],acipenser_nudiventris:['riviere',1.6,0],ornithorhynchus_anatinus:['riviere',.35,0],ambystoma_mexicanum:['canal',.23,0],
  ramphastos_toco:['canopee',.95,0],birgus_latro:['plage',.9,1],
  casuarius_casuarius:['jungle',1.75,1],hydrochoerus_hydrochaeris:['berge',1.2,1],orycteropus_afer:['savane',1.75,1],lycaon_pictus:['savane',1.2,1],dasypus_novemcinctus:['jardin',.6,1],camelus_dromedarius:['desert',2.9,1],castor_canadensis:['berge',1.1,1],crocuta_crocuta:['savane',1.5,1],gorilla_gorilla:['jungle',1.5,1],
  felis_catus:['ville',.62,1],canis_familiaris:['jardin',1.2,1],capra_hircus:['jardin',1.25,1],equus_caballus:['steppe',2.3,1],phascolarctos_cinereus:['eucalyptus',.68,0],mus_musculus:['jardin',.17,1],
  cynomys_gunnisoni:['desert',.33,1],elephas_maximus:['jungle',3.2,1],rattus_norvegicus:['ville',.27,1],alces_alces:['foret',2.7,1],cervus_elaphus:['foret',2.1,1],antilocapra_americana:['steppe',1.4,1],lynx_lynx:['foret',1.1,1],
  gallus_gallus:['jardin',.6,1],erithacus_rubecula:['jardin',.21,0],haliaeetus_leucocephalus:['foret',2.1,0],columba_livia:['ville',.33,1],passer_domesticus:['ville',.16,1],anas_platyrhynchos:['berge',.56,1],dryocopus_pileatus:['foret',.62,1],
  chelonia_mydas:['recif',1.3,0],agalychnis_callidryas:['grande_feuille',.07,1],carcharodon_carcharias:['large',4.5,0],coenobita_clypeatus:['plage',.09,1],cyprinus_carpio:['riviere',.65,0],
  apis_mellifera:['corolle',.013,0],danaus_plexippus:['fleurs',.095,0],mantis_religiosa:['fleurs',.065,1],musca_domestica:['sucre',.009,1]};

const TEINTE={savane:'#ffb964',cerrado:'#ffb964',desert:'#ffc98a',steppe:'#e9cf86',hautes_herbes:'#b9e07a',jungle:'#6fe39a',hauts_plateaux:'#b7d98f',foret:'#7fdcae',toundra:'#bfe3e8',
  berge:'#a9d98c',plage:'#ffd9a0',banquise:'#bfeaff',large:'#4fc8f2',recif:'#ff9fb2',abysses:'#5b8dff',riviere:'#67dcd0',canal:'#86dba0',herbier:'#7fe0a0',anemones:'#ff9fb2',rochers:'#a99cff',outback:'#ff9a5c',fleurs:'#ffd45e',jardin:'#a8e07f',ville:'#ffc98a',eucalyptus:'#8fe0b0',grande_feuille:'#7de08f',corolle:'#ffd45e',sucre:'#dfeef2',canopee:'#6fe39a',ile:'#e8b765',lagune:'#ff9fb8',nuit:'#5b8dff',banquise_terre:'#bfeaff'};

const RAYON=2.45; // rayon du décor, en unités de la scène

const COMMUN=`uniform float uT,uRev,uDist,uA;uniform vec3 uCol,uCol2;varying vec3 vP,vN,vV;varying float vC,vD;`;
const VS=`${COMMUN}attribute float aS,aC;uniform float uAmp;
void main(){vec3 p=position;float w=aS*uAmp;
  p.x+=w*(sin(uT*1.1+position.x*1.7+position.z*1.3)+.35*sin(uT*2.7+position.z*4.));p.z+=w*.6*cos(uT*.9+position.x*2.1);
  vP=position;vC=aC;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);vV=normalize(-mv.xyz);vD=uDist+mv.z;gl_Position=projectionMatrix*mv;}`;
/* bord du disque qui s'efface, apparition du centre vers le bord, objets du premier plan rendus presque transparents */
const FONDU=`float r=length(vP.xz);float bord=1.-smoothstep(${(RAYON*.74).toFixed(2)},${RAYON.toFixed(2)},r);float haut=1.-smoothstep(1.35,2.05,vP.y);
  float app=smoothstep(r-.25,r,uRev*${(RAYON+.3).toFixed(2)});float front=exp(-18.*pow(max(0.,abs(r-uRev*${(RAYON+.3).toFixed(2)})),2.))*step(uRev,.995);
  float devant=mix(1.,.1,smoothstep(.35,1.5,vD));`;
const FS_OBJ=`${COMMUN}void main(){${FONDU}
  float f=pow(clamp(1.-abs(dot(normalize(vN),normalize(vV))),0.,1.),1.5);float l=smoothstep(.6,1.,sin(vP.y*70.-uT*3.))*.22;
  vec3 c=mix(uCol,uCol2,vC);gl_FragColor=vec4(c*(f*.95+.09+l+front*1.4)*mix(1.,.55,vC)*bord*haut*app*devant*uA,1.);}`;
const FS_FIL=`${COMMUN}void main(){${FONDU}gl_FragColor=vec4(mix(uCol,uCol2,vC)*(.62+front)*bord*haut*app*devant*uA,1.);}`;
const FS_SOL=`${COMMUN}uniform float uN,uCau,uCs;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
vec2 vo(vec2 x){vec2 n=floor(x),f=fract(x);float a=8.,b=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j));vec2 o=vec2(h2(n+g),h2(n+g+17.));o=.5+.45*sin(uT*.55+6.283*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
void main(){float r=length(vP.xz);float bord=1.-smoothstep(${(RAYON*.8).toFixed(2)},${RAYON.toFixed(2)},r);float app=smoothstep(r-.2,r,uRev*${(RAYON+.3).toFixed(2)});
  float e=vP.y*uN,w=max(fwidth(e),1e-4);float c=1.-smoothstep(0.,1.5,abs(fract(e-.5)-.5)/w);
  float a=atan(vP.z,vP.x)*24./3.14159,ra=r*9.;float pt=(1.-smoothstep(.06,.16,length(vec2(fract(a)-.5,fract(ra)-.5)*vec2(min(1.,r*1.2),1.))))*.38;
  float ca=0.;if(uCau>0.){vec2 v=vo(vP.xz*uCs);ca=pow(clamp(1.-(v.y-v.x)*2.6,0.,1.),4.)*uCau;}
  float an=1.-smoothstep(0.,.02,abs(r-${(RAYON*.93).toFixed(2)}));float fr=exp(-18.*pow(abs(r-uRev*${(RAYON+.3).toFixed(2)}),2.))*step(uRev,.995);
  gl_FragColor=vec4((uCol*(c*.42+pt+.045+fr)+uCol2*ca*.5)*bord*app*uA+uCol*an*.28*app*uA,1.);}`;
/* surface vue du dessous : eau qui ondule, ou plaques de banquise fissurées */
const FS_SURF=`${COMMUN}uniform float uIce,uSs;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
vec2 vo(vec2 x){vec2 n=floor(x),f=fract(x);float a=8.,b=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j));vec2 o=vec2(h2(n+g),h2(n+g+17.));o=mix(.5+.45*sin(uT*.6+6.283*o),.15+.7*o,uIce);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
void main(){float r=length(vP.xz);float bord=1.-smoothstep(${(RAYON*.6).toFixed(2)},${RAYON.toFixed(2)},r);float app=smoothstep(r-.2,r,uRev*${(RAYON+.3).toFixed(2)});
  vec2 v=vo(vP.xz*uSs);float e=v.y-v.x;float k=mix(pow(clamp(1.-e*2.4,0.,1.),3.)*.75,(1.-smoothstep(.03,.1,e))*.95+.1*step(.1,e)+.12*(1.-smoothstep(.1,.32,e)),uIce);
  gl_FragColor=vec4(uCol2*k*bord*app*uA,1.);}`;
const VS_PT=`${COMMUN}attribute float aS,aC;uniform float uVit,uHt,uPx,uDer;
void main(){vec3 p=position;p.y=mod(p.y+uT*uVit*(.5+aS)+uHt*.5,uHt)-uHt*.5;p.x+=sin(uT*.35+aS*40.)*uDer;p.z+=cos(uT*.3+aS*23.)*uDer;
  vP=p;vC=aC;vN=vec3(0.);vV=vec3(0.);vec4 mv=modelViewMatrix*vec4(p,1.);vD=uDist+mv.z;gl_PointSize=uPx*(.5+aS)*6./-mv.z;gl_Position=projectionMatrix*mv;}`;
const FS_PT=`${COMMUN}void main(){float d=length(gl_PointCoord-.5);${FONDU}float s=.6+.4*sin(uT*2.+vP.x*9.);gl_FragColor=vec4(mix(uCol,uCol2,vC)*(1.-smoothstep(.1,.5,d))*s*bord*app*uA,1.);}`;
const FS_RAI=`${COMMUN}void main(){float y=clamp((vP.y+1.25)/2.6,0.,1.);float b=.55+.45*sin(uT*.5+vP.x*3.+vP.z*2.);gl_FragColor=vec4(uCol2*pow(vC,1.6)*y*b*smoothstep(.3,1.,uRev)*uA,1.);}`;
/* banc de poissons : chaque poisson tourne autour de l'animal, sans calcul côté JavaScript */
const VS_BANC=`${COMMUN}attribute vec4 aO;attribute float aS,aC;
void main(){float a=aO.y+uT*aO.w,c=cos(a),s=sin(a);vec3 q=position;q.x+=sin(uT*9.+aO.y*20.+q.z*30.)*.012*step(q.z,0.)*aC;
  vec3 p=vec3(c*aO.x+c*q.x-s*q.z,aO.z+q.y+sin(uT*.8+aO.y*3.)*.05,s*aO.x+s*q.x+c*q.z);vP=p;vC=aS;vN=vec3(0.);vV=vec3(0.);vec4 mv=modelViewMatrix*vec4(p,1.);vD=uDist+mv.z;gl_Position=projectionMatrix*mv;}`;

export function buildEnv(THREE,id,o={}){
  const H=HABITATS[id];if(!H)return null;const [type,taille,sol]=H,u=2.15/taille; // u : unités de scène par mètre
  let gr=0;for(const c of id)gr=(gr*31+c.charCodeAt(0))>>>0;
  const rnd=()=>{gr=(gr+0x6D2B79F5)>>>0;let t=gr;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;},R=(a,b)=>a+(b-a)*rnd();
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),bas=sol?-(o.hauteur||1)/2:type==='corolle'?-.98:type==='anemones'?-1.32:-1.22;
  const n2=(x,z)=>Math.sin(x*1.7+1.3)*Math.cos(z*1.5-.4)*.5+Math.sin(x*3.1-z*2.3)*.28+Math.cos(z*4.7+x*3.9)*.13;
  /* relief : plat sous l'animal, plus marqué sur les bords */
  const plat=(x,z)=>{const r=Math.hypot(x,z),t=Math.min(1,Math.max(0,(r-.85)/1.3));return t*t*(3-2*t);};
  const REL={savane:.16,cerrado:.2,desert:.46,steppe:.16,hautes_herbes:.12,jungle:.24,hauts_plateaux:.5,foret:.3,toundra:.12,berge:.26,plage:.14,banquise:.3,large:.34,recif:.3,abysses:.26,riviere:.24,canal:.2,herbier:.18,anemones:.3,rochers:.42,outback:.2,fleurs:.16,jardin:.1,ville:.0,eucalyptus:.1,grande_feuille:.0,corolle:.0,sucre:.0,canopee:.1,ile:.24,lagune:.08,nuit:.05,banquise_terre:.3}[type];
  const alt=(x,z)=>{const q=plat(x,z);let h=type==='desert'?(Math.abs(Math.sin(x*1.25+z*.55+Math.sin(z*1.3)*.6))*1.5-.55):type==='berge'?(Math.tanh((x+.2)*1.6)*-.9+n2(x,z)*.3):type==='plage'?(-x*.55+n2(x,z)*.18):n2(x,z);
    let y=h*REL*q;if(type==='desert')y+=Math.sin((x*.8+z*.35)*16+Math.sin(z*3)*1.2)*.008;return bas+y;};
  /* ---- fabriques : tout est fusionné en deux gros objets (volumes et fils) ---- */
  const S={p:[],n:[],s:[],c:[]},F={p:[],s:[],c:[]};
  const tri=(a,b,c,sa,sb,sc,k)=>{const nn=V(0,0,0).subVectors(b,a).cross(V(0,0,0).subVectors(c,a)).normalize();[[a,sa],[b,sb],[c,sc]].forEach(([v,w])=>{S.p.push(v.x,v.y,v.z);S.n.push(nn.x,nn.y,nn.z);S.s.push(w);S.c.push(k);});};
  const poser=(g,m,k=0,sw=0)=>{const q=g.index?g.toNonIndexed():g;q.applyMatrix4(m);const P=q.attributes.position,N=q.attributes.normal;for(let i=0;i<P.count;i++){S.p.push(P.getX(i),P.getY(i),P.getZ(i));S.n.push(N.getX(i),N.getY(i),N.getZ(i));S.s.push(typeof sw==='function'?sw(P.getY(i)):sw);S.c.push(k);}};
  const M=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
  const blob=(d,am)=>{const g=new THREE.IcosahedronGeometry(1,d),P=g.attributes.position,f=R(0,9);for(let i=0;i<P.count;i++){const v=V(P.getX(i),P.getY(i),P.getZ(i)),k=1+am*(Math.sin(v.x*3+f)*Math.cos(v.y*2.7+f*.7)+.5*Math.sin(v.z*5+f*1.3));P.setXYZ(i,v.x*k,v.y*k,v.z*k);}g.computeVertexNormals();return g;};
  const tube=(pts,rs,k=0,sw=0,cot=7)=>{const c=new THREE.CatmullRomCurve3(pts),nb=Math.max(5,pts.length*3),fr=c.computeFrenetFrames(nb),anneau=i=>{const t=i/nb,P=c.getPointAt(t),r=rs[0]+(rs[1]-rs[0])*t,A=[];for(let j=0;j<=cot;j++){const a=j/cot*Math.PI*2,d=V(0,0,0).addScaledVector(fr.normals[i],Math.cos(a)).addScaledVector(fr.binormals[i],Math.sin(a));A.push([P.clone().addScaledVector(d,r),d]);}return A;};
    let A=anneau(0);for(let i=1;i<=nb;i++){const B=anneau(i),w0=sw*(i-1)/nb,w1=sw*i/nb;for(let j=0;j<cot;j++)for(const [q,w] of [[A[j],w0],[B[j],w1],[B[j+1],w1],[A[j],w0],[B[j+1],w1],[A[j+1],w0]]){S.p.push(q[0].x,q[0].y,q[0].z);S.n.push(q[1].x,q[1].y,q[1].z);S.s.push(w);S.c.push(k);}A=B;}};
  const fil=(a,b,sa=0,sb=0,k=0)=>{F.p.push(a.x,a.y,a.z,b.x,b.y,b.z);F.s.push(sa,sb);F.c.push(k,k);};
  /* points au hasard en couronne, sans masquer l'animal */
  const autour=(nb,r0,r1,fn,ec=0)=>{const L=[];for(let i=0,e=0;i<nb&&e<nb*14;e++){const a=R(0,Math.PI*2),r=Math.sqrt(R(r0*r0,r1*r1)),x=Math.cos(a)*r,z=Math.sin(a)*r;if(ec&&L.some(q=>Math.hypot(q[0]-x,q[1]-z)<ec))continue;L.push([x,z]);fn(x,z,a,r,i);i++;}};
  const herbe=(nb,h,k=0,r0=.2,r1=RAYON,touffe=5)=>autour(nb,r0,r1,(x,z)=>{for(let j=0;j<touffe;j++){const a=R(0,6.28),l=h*R(.55,1.15),p=V(x+Math.cos(a)*l*.08,0,z+Math.sin(a)*l*.08);p.y=alt(p.x,p.z);const m=V(p.x+Math.cos(a)*l*.16,p.y+l*.6,p.z+Math.sin(a)*l*.16),e=V(p.x+Math.cos(a)*l*.42,p.y+l,p.z+Math.sin(a)*l*.42);fil(p,m,0,.35*l,k);fil(m,e,.35*l,l,k);}});
  const roche=(x,z,t,k=0,ap=.75)=>poser(blob(2,.2),M(x,alt(x,z)+t*.25,z,0,R(0,6),R(-.2,.2),t*R(.8,1.25),t*ap,t*R(.8,1.25)),k);
  const acacia=(x,z,h)=>{const y=alt(x,z),d=R(-.25,.25)*h,e=R(-.25,.25)*h,c=V(x+d,y+h*.78,z+e);tube([V(x,y,z),V(x+d*.2,y+h*.35,z+e*.2),V(x+d*.7,y+h*.6,z+e*.7)],[h*.04,h*.024]);
    for(let i=0;i<5;i++){const a=i*1.256+R(0,.6),l=h*R(.26,.44),t=V(c.x+Math.cos(a)*l,c.y+h*R(.03,.13),c.z+Math.sin(a)*l);tube([V(x+d*.7,y+h*.6,z+e*.7),V((c.x+t.x)/2,c.y-h*.02,(c.z+t.z)/2),t],[h*.018,h*.006],0,0,5);poser(blob(2,.16),M(t.x,t.y+h*.04,t.z,0,R(0,6),0,h*.25,h*.055,h*.25),1);}poser(blob(2,.14),M(c.x,c.y+h*.14,c.z,0,0,0,h*.36,h*.07,h*.36),1);};
  const sapin=(x,z,h)=>{const y=alt(x,z);tube([V(x,y,z),V(x,y+h*.3,z)],[h*.032,h*.026]);const nb=6;for(let i=0;i<nb;i++){const t=i/nb,rr=h*.24*(1-t*.86);poser(new THREE.ConeGeometry(rr,h*.27,11,1,true),M(x,y+h*(.28+t*.68),z,0,R(0,3),0),1);}};
  const grandArbre=(x,z,r,k=0)=>{const y=alt(x,z),p=R(-.12,.12);tube([V(x,y,z),V(x+p*.4,y+1.2,z),V(x+p,y+3.2,z+p)],[r,r*.72],k,0,9);for(let i=0;i<5;i++){const a=i*1.256+R(0,.5),l=r*R(2,3.1);const A=V(x+Math.cos(a)*r*.7,y+r*3.4,z+Math.sin(a)*r*.7),B=V(x+Math.cos(a)*l,alt(x+Math.cos(a)*l,z+Math.sin(a)*l),z+Math.sin(a)*l),C=V(x,y,z);tri(A,B,C,0,0,0,k);}};
  const feuille=(o0,a,l,la,tomb,k=1,sw=.03)=>{const nb=6;let pg=null;for(let i=0;i<=nb;i++){const t=i/nb,d=l*t*(1-tomb*.25*t),yy=l*(t*.75-tomb*t*t),w=la*Math.sin(Math.PI*Math.min(1,t*.93+.05)),c=V(o0.x+Math.cos(a)*d,o0.y+yy,o0.z+Math.sin(a)*d),s=V(-Math.sin(a)*w,0,Math.cos(a)*w),g=c.clone().add(s),q=c.clone().sub(s);if(pg){const s0=sw*(i-1)/nb,s1=sw*t;tri(pg[0],g,pg[2],s0,s1,s0,k);tri(pg[2],g,c,s0,s1,s1,k);tri(pg[2],c,pg[1],s0,s1,s0,k);tri(pg[1],c,q,s0,s1,s1,k);fil(pg[2],c,s0,s1,k);}pg=[g,q,c];}};
  const fougere=(x,z,l,nb=7,k=1)=>{const y=alt(x,z);for(let i=0;i<nb;i++)feuille(V(x,y,z),i/nb*6.28+R(0,.5),l*R(.75,1.15),l*.13,R(.55,.95),k);};
  const ruban=(x,z,h,la,k=0,sw=.2)=>{const y=alt(x,z),a=R(0,3.14),nb=8,cx=Math.cos(a)*la,cz=Math.sin(a)*la,p1=R(0,6);let p=null;for(let i=0;i<=nb;i++){const t=i/nb,w=1-t*t*.85,dx=Math.sin(p1+t*3)*h*.06,A=V(x+cx*w+dx,y+h*t,z+cz*w),B=V(x-cx*w+dx,y+h*t,z-cz*w);if(p){const s0=sw*((i-1)/nb)**1.5,s1=sw*t**1.5;tri(p[0],p[1],A,s0,s0,s1,k);tri(p[1],B,A,s0,s1,s1,k);}p=[A,B];}};
  const ruban2=(x,y,z,t,i)=>{const a=i*1.57,nb=9;let p=null;for(let j=0;j<=nb;j++){const w=t*.13*(1-j/nb),d=t*.22+Math.sin(j*1.1+i)*t*.1,A=V(x+Math.cos(a)*d-Math.sin(a)*w,y-j*t*.2,z+Math.sin(a)*d+Math.cos(a)*w),B=V(x+Math.cos(a)*d+Math.sin(a)*w,y-j*t*.2,z+Math.sin(a)*d-Math.cos(a)*w);if(p){const s0=.06+(j-1)*.03,s1=.06+j*.03;tri(p[0],p[1],A,s0,s0,s1,1);tri(p[1],B,A,s0,s1,s1,1);}p=[A,B];}};
  const corail=(x,z,h,k=1)=>{const br=(P,d,l,r,n)=>{const E=P.clone().addScaledVector(d,l);tube([P,P.clone().addScaledVector(d,l*.5).add(V(R(-.05,.05)*l,0,R(-.05,.05)*l)),E],[r,r*.72],k,0,6);if(n)for(let i=0;i<(n>2?3:2);i++)br(E,V(d.x+R(-.75,.75),d.y+R(0,.4),d.z+R(-.75,.75)).normalize(),l*R(.62,.85),r*.72,n-1);};br(V(x,alt(x,z),z),V(R(-.15,.15),1,R(-.15,.15)).normalize(),h*.34,h*.06,3);};
  const cerveau=(x,z,t,k=0)=>{poser(blob(3,.05),M(x,alt(x,z)+t*.25,z,0,R(0,6),0,t,t*.72,t),k);const y=alt(x,z)+t*.25;for(let j=1;j<6;j++){const la=j/6*1.45;let q=null;for(let i=0;i<=40;i++){const a=i/40*6.283,rr=t*1.03*(1+.045*Math.sin(a*9+j*2)),p=V(x+Math.cos(a)*Math.cos(la)*rr,y+Math.sin(la)*rr*.72,z+Math.sin(a)*Math.cos(la)*rr);if(q)fil(q,p,0,0,k);q=p;}}};
  const gorgone=(x,z,h,k=1)=>{const y=alt(x,z),a=R(0,3.14),f=(px,py)=>V(x+Math.cos(a)*px,y+py,z+Math.sin(a)*px),br=(px,py,an,l,n)=>{const ex=px+Math.sin(an)*l,ey=py+Math.cos(an)*l;fil(f(px,py),f(ex,ey),py*.05,ey*.05,k);if(n)for(const d of [-.42,.05,.45])br(ex,ey,an+d+R(-.1,.1),l*R(.68,.86),n-1);};for(const d of [-.5,0,.5])br(0,0,d,h*.25,4);};
  const anemone=(x,z,t,nb,k=1)=>{const y=alt(x,z);poser(blob(2,.06),M(x,y+t*.16,z,0,0,0,t*.62,t*.3,t*.62),k);for(let i=0;i<nb;i++){const a=i*2.39996,q=Math.sqrt(i/nb),r0=t*.55*q,r1=t*(.6+.75*q)*q,l=t*R(.75,1.05)*(1.1-.3*q);const A=V(x+Math.cos(a)*r0,y+t*.34,z+Math.sin(a)*r0),C=V(x+Math.cos(a)*r1,y+t*.34+l,z+Math.sin(a)*r1),B=V((A.x+C.x)/2,(A.y+C.y)/2+l*.1,(A.z+C.z)/2);tube([A,B,C],[t*.05,t*.042],k,t*.12,5);poser(new THREE.SphereGeometry(t*.06,6,5),M(C.x,C.y,C.z),k,t*.12);}};
  const termitiere=(x,z,h)=>{const y=alt(x,z);poser(blob(3,.2),M(x,y+h*.42,z,0,R(0,6),0,h*.27,h*.58,h*.24),1);poser(blob(2,.2),M(x+h*.2,y+h*.18,z,0,0,0,h*.16,h*.32,h*.15),1);};
  const cyl=(a,b,r0,r1,k=0)=>tube([a,a.clone().lerp(b,.5).add(V(0,.01,0)),b],[r0,r1],k,0,9);
  const lobelie=(x,z,h)=>{const y=alt(x,z);tube([V(x,y,z),V(x,y+h*.4,z)],[h*.05,h*.045]);for(let j=0;j<3;j++)for(let i=0;i<12;i++)feuille(V(x,y+h*(.38+j*.04),z),i/12*6.28+j*.3,h*(.34-j*.06),h*.026,.35-j*.25,1,.004);poser(new THREE.ConeGeometry(h*.075,h*.62,10,1,true),M(x,y+h*.72,z),1);for(let i=0;i<46;i++){const t=i/46,a=i*2.4,rr=h*.075*(1-t)+h*.012;const p=V(x+Math.cos(a)*rr,y+h*(.42+t*.58),z+Math.sin(a)*rr);fil(p,V(p.x+Math.cos(a)*h*.045,p.y+h*.015,p.z+Math.sin(a)*h*.045),0,0,1);}};
  const roseau=(nb,h,test)=>autour(nb,.9,RAYON,(x,z)=>{if(test&&!test(x,z))return;const y=alt(x,z),l=h*R(.7,1.15),d=R(-.08,.08)*l,A=V(x,y,z),B=V(x+d,y+l,z+d);fil(A,B,0,l*.07);if(rnd()<.45)poser(new THREE.CylinderGeometry(l*.018,l*.018,l*.17,6),M(B.x,B.y-l*.09,B.z),1,l*.065);feuille(V(x,y,z),R(0,6.28),l*.62,l*.016,.25,0,.04);});
  const lianes=nb=>autour(nb,1,RAYON*.9,(x,z)=>{const x2=x+R(-.8,.8),z2=z+R(-.8,.8),b=R(.1,.9);tube([V(x,2.1,z),V((x+x2)/2,b,(z+z2)/2),V(x2,2.1,z2)],[.013,.013],1,0,5);});
  const iceberg=(x,z,t,y)=>{const g=new THREE.IcosahedronGeometry(1,1),P=g.attributes.position,f=R(0,9);for(let i=0;i<P.count;i++){const a=P.getX(i),b=P.getY(i),c=P.getZ(i),k=1+.3*Math.sin(a*4.1+f)*Math.cos(c*3.7+f*2)+.12*Math.sin(b*6+f);P.setXYZ(i,a*k,(b>0?b*.35:b*1.15)*k,c*k);}g.computeVertexNormals();poser(g,M(x,y,z,0,R(0,6),0,t,t*1.1,t),1);};

  let eau=0,glace=0,banc=0,poisson=.25,caust=0,niv=11,pts=null,fond=1; // surface, glace, bancs, longueur des poissons, reflets, courbes, particules, force du sol
  const m=x=>x*u,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),RM=(a,b)=>m(R(a,b)); // mètres → scène
  const HAUT=2.15; // au-dessus, le décor s'efface
  /* tronc qui sort du cadre : diamètre réel, écorce en fils */
  const tronc=(x,z,rm,cour=.1,k=0)=>{const y=alt(x,z),rr=m(rm),p=R(-cour,cour),q=R(-cour,cour),pt=t=>V(x+p*t,y+t*3.4,z+q*t);tube([pt(0),pt(.35),pt(.7),pt(1)],[rr*1.12,rr*.86],k,0,rr>.3?14:9);
    const nb=rr>.2?9:5;for(let i=0;i<nb;i++){const a=i/nb*6.283+R(0,.4);let o0=null;for(let j=0;j<=9;j++){const c=pt(j/9*.95),w=rr*1.03*(1.1-.2*j/9),e=V(c.x+Math.cos(a+Math.sin(j+i)*.12)*w,c.y,c.z+Math.sin(a+Math.sin(j+i)*.12)*w);if(o0)fil(o0,e,0,0,k);o0=e;}}
    for(let i=0;i<5;i++){const a=i*1.256+R(0,.5),l=rr*R(1.7,2.3),A=V(x+Math.cos(a)*rr*.95,y+rr*1.7,z+Math.sin(a)*rr*.95),X=x+Math.cos(a)*l,Z=z+Math.sin(a)*l;tube([A,V((A.x+X)/2,y+rr*.45,(A.z+Z)/2),V(X,alt(X,Z)+.01,Z)],[rr*.3,rr*.1],k,0,5);}};
  /* buisson épineux */
  const buisson=(x,z,h,k=1)=>{const y=alt(x,z);for(let i=0;i<7;i++){const a=i*.9+R(0,.6),l=h*R(.3,.55);const T=V(x+Math.cos(a)*l,y+h*R(.65,1),z+Math.sin(a)*l);tube([V(x,y,z),V(x+Math.cos(a)*l*.45,y+h*.45,z+Math.sin(a)*l*.45),T],[h*.022,h*.006],0,h*.01,5);poser(blob(2,.28),M(T.x,T.y,T.z,0,R(0,6),0,h*.19,h*.1,h*.19),k,h*.01);for(let j=0;j<4;j++)fil(T,V(T.x+R(-.2,.2)*h,T.y+R(-.05,.16)*h,T.z+R(-.2,.2)*h),0,h*.01,k);}};
  const pierres=(nb,a,b,r0=.95,k=0,ap=.7,ec=0)=>autour(nb,r0,2.25,(x,z)=>{const t=RM(a,b)*.5;if(t>.018)roche(x,z,Math.min(t,.8),k,ap);},ec);
  const litiere=(nb,a,b)=>{if(m(b)<.05)return;autour(nb,.25,2.35,(x,z)=>{const l=RM(a,b),an=R(0,6.28),y=alt(x,z)+.012,c=V(x,y,z),e=V(x+Math.cos(an)*l,y+l*R(0,.12),z+Math.sin(an)*l),p=V((x+e.x)/2-Math.sin(an)*l*.25,y+l*.06,(z+e.z)/2+Math.cos(an)*l*.25),q=V((x+e.x)/2+Math.sin(an)*l*.25,y+l*.06,(z+e.z)/2-Math.cos(an)*l*.25);tri(c,p,e,0,0,0,1);tri(c,e,q,0,0,0,1);fil(c,e,0,0,1);});};
  const oursin=(x,z,t)=>{const y=alt(x,z)+t*.7;poser(new THREE.IcosahedronGeometry(t*.55,1),M(x,y,z),1);for(let i=0;i<20;i++){const d=V(R(-1,1),R(-.1,1),R(-1,1)).normalize();fil(V(x,y,z).addScaledVector(d,t*.55),V(x,y,z).addScaledVector(d,t*1.7),0,0,1);}};
  const branche=(A,B,C,rr,k=0)=>{tube([A,B,C],[rr,rr*.72],k,0,12);const c=new THREE.CatmullRomCurve3([A,B,C]);for(let i=0;i<7;i++){const a=i/7*6.283;let o0=null;for(let j=0;j<=16;j++){const p=c.getPointAt(j/16),w=rr*1.02*(1-.28*j/16),e=V(p.x,p.y+Math.sin(a+j*.06)*w,p.z+Math.cos(a+j*.06)*w);if(o0)fil(o0,e,0,0,k);o0=e;}}};
  const palmee=(P,l,a0,nb=9)=>{for(let i=0;i<nb;i++){const a=a0+(i-(nb-1)/2)*(5/nb);feuille(P,a,l*R(.85,1.05),l*.11,.55,1,.05);}};
  const blob3=(x,y,z,t,k=1)=>poser(blob(2,.2),M(x,y,z,0,R(0,6),0,t,t*.8,t),k);
  switch(type){
    case'savane':{const H=lim(2.35/u,2.6,5.5),haut=m(H)>2.75; // jeune acacia de 2,6 à 5,5 m
      if(!haut)autour(4,1.55,2.15,(x,z)=>acacia(x,z,m(H*R(.88,1.06))),1.3);
      else{autour(2,1.95,2.25,(x,z)=>tronc(x,z,.13,.35),2.2);const b=lim(1.75/u,.6,1.7);autour(4,1.45,2.2,(x,z)=>buisson(x,z,m(b*R(.75,1))),1.05);}
      if(u>.9)autour(1,1.6,2,(x,z)=>termitiere(x,z,Math.min(1.7,RM(.9,1.6))));
      herbe(120,RM(.14,.2),0,.25,1.15,4);herbe(230,Math.min(1.15,m(.65)),0,1.1,RAYON,5);pierres(9,.05,.35);pts=['poussiere',90];break;}
    case'cerrado':termitiere(-1.6,-.75,m(1.5));termitiere(1.4,-1.4,m(1));termitiere(1.75,.95,m(.6));autour(1,2,2.25,(x,z)=>tronc(x,z,.11,.6));autour(2,1.6,2.2,(x,z)=>buisson(x,z,m(1.3)),1.4);herbe(110,m(.18),0,.25,1.1,4);herbe(210,m(.6),0,1.05,RAYON,5);pierres(7,.05,.25);pts=['poussiere',80];break;
    case'ile':autour(3,1.75,2.25,(x,z)=>{tronc(x,z,.17,.25);const y=alt(x,z),rr=m(.18);for(let j=1;j<14;j++){let o0=null;for(let i=0;i<=14;i++){const a=i/14*6.283,p=V(x+Math.cos(a)*rr,y+j*m(.14),z+Math.sin(a)*rr);if(o0)fil(o0,p,0,0,0);o0=p;}}},1.5);pierres(16,.1,.7,1,0,.75,.3);autour(3,1.4,2.2,(x,z)=>buisson(x,z,m(.9)),1);herbe(120,m(.12),0,.25,1.1,4);herbe(190,m(.45),0,1.05,RAYON,5);pts=['poussiere',80];break;
    case'desert':{niv=16;const g=taille<.45?.28:.42;autour(taille<.45?4:3,1.35,2.15,(x,z)=>{for(let i=0;i<20;i++)feuille(V(x,alt(x,z),z),R(0,6.28),RM(g*.55,g),m(.0022)+.004,R(.05,.45),1,.05);},1);pierres(16,.015,.08,.7,0,.6);
      if(taille<.45)for(const [x,z] of [[1.25,.75],[-1.5,-1.05]]){const y=alt(x,z),rr=m(.075);for(let k=0;k<6;k++){let o0=null;for(let i=0;i<=34;i++){const a=i/34*6.283,q=rr*(1+k*.22),p=V(x+Math.cos(a)*q,y+(k?.13*Math.exp(-((k-1.6)**2)/1.6):-.1),z+Math.sin(a)*q*.85);if(o0)fil(o0,p,0,0,k<2?1:0);o0=p;}}} // terriers de 15 cm
      pts=['poussiere',160];break;}
    case'outback':niv=15;autour(17,1,2.3,(x,z)=>{const y=alt(x,z),h=RM(.28,.5);for(let i=0;i<54;i++){const a=i*2.4,q=Math.sqrt(i/54),d=V(Math.cos(a)*q,1.05-q*.72,Math.sin(a)*q);fil(V(x+d.x*h*.12,y,z+d.z*h*.12),V(x+d.x*h,y+d.y*h,z+d.z*h),0,.02,0);}},.55); // touffes de spinifex, 60 cm à 1 m de large
      autour(2,1.95,2.25,(x,z)=>tronc(x,z,.09,.7),2.4);autour(1,1.6,2.1,(x,z)=>buisson(x,z,m(1.5)));pierres(10,.08,.6,1,0,.6);pts=['poussiere',90];break;
    case'steppe':herbe(330,m(.22),0,.22,1.3,5);herbe(300,m(.36),0,1.2,RAYON,5);autour(110,1.05,RAYON,(x,z)=>{const y=alt(x,z),l=RM(.45,.65),d=R(-.06,.06),A=V(x,y,z),B=V(x+d,y+l,z);fil(A,B,0,l*.12,1);for(let i=0;i<5;i++)fil(B,V(B.x+R(-.03,.08)*l,B.y+R(-.13,.05)*l,B.z+R(-.06,.06)*l),l*.12,l*.13,1);});pierres(7,.04,.2);pts=['poussiere',70];break;
    case'hautes_herbes':herbe(170,m(.3),0,.25,1.25,4);herbe(300,m(2.5),0,1.28,RAYON,6);autour(2,2,2.25,(x,z)=>tronc(x,z,.2,.2),2.4);pts=['poussiere',60];break; // herbes à éléphant de 2 à 3 m
    case'jungle':{const f=lim(1.7/u,.35,1.1);autour(5,1.7,2.3,(x,z,a,r,i)=>tronc(x,z,Math.min([.42,.2,.13,.26,.16][i],.62/u)),1.15);
      autour(5,1.05,2.2,()=>{});lianes(5);autour(9,1.2,2.25,(x,z)=>fougere(x,z,m(f*R(.55,.95)),8),.55);
      autour(4,1.45,2.15,(x,z)=>{for(let i=0;i<4;i++){const a=R(0,6.28),h=Math.min(2,RM(.5,1.3)),p=V(x+Math.cos(a)*.1,alt(x,z)+h,z+Math.sin(a)*.1);fil(V(x,alt(x,z),z),p,0,.02);feuille(p,a,Math.min(1.1,RM(.3,.6)),Math.min(.3,RM(.09,.16)),.75);}},.9);
      herbe(90,m(.1),0,.3,RAYON,4);litiere(46,.07,.16);pierres(6,.04,.25);pts=['lucioles',90];break;}
    case'canopee':{fond=.22;const g=Math.min(.3,m(sol?.13:.055)),yb=sol?bas-g*.98:1.0;branche(V(-2.4,yb-.12,-.12),V(0,yb,0),V(2.4,yb+.2,.1),g);
      if(sol){branche(V(-.9,yb-.02,0),V(-1.5,yb+.5,.7),V(-1.9,yb+1.3,1.3),g*.5);branche(V(1.1,yb+.05,.05),V(1.6,yb+.45,-.7),V(2,yb+1.4,-1.3),g*.45);}
      autour(4,1.75,2.3,(x,z,a,r,i)=>tronc(x,z,Math.min([.22,.14,.3,.1][i],.55/u)),1.4);
      const nf=sol?16:7;for(let i=0;i<nf;i++){const a=i/nf*6.283+R(-.2,.2),d=R(1.25,2.1),y=sol?R(-1.1,1.4):R(-.7,1.5),P=V(Math.cos(a)*d,y,Math.sin(a)*d);if(sol){for(let j=0;j<6;j++)feuille(V(P.x+R(-.2,.2),P.y+R(-.12,.12),P.z+R(-.2,.2)),R(0,6.28),RM(.1,.2),RM(.028,.05),R(.5,1),1,.04);}else palmee(P,RM(.2,.3),a);} // feuilles de cecropia, 40 à 60 cm de large
      lianes(6);pts=['lucioles',110];break;}
    case'hauts_plateaux':niv=9;autour(4,1.45,2.2,(x,z)=>lobelie(x,z,m(R(1.5,2.4))),1.3);autour(4,1.35,2.25,(x,z)=>{const y=alt(x,z),h=RM(.22,.36);for(let j=0;j<3;j++)for(let i=0;i<13;i++)feuille(V(x,y+h*.1*j,z),i/13*6.28+j*.3,h*(.95-j*.2),h*.075,.5-j*.3,1,.004);},.75);pierres(13,.05,.34,1,0,.75,.25);herbe(330,m(.13),0,.2,RAYON,5);pts=['poussiere',60];break;
    case'foret':{const j=lim(1.9/u,.7,2.4);autour(3,1.95,2.28,(x,z,a,r,i)=>tronc(x,z,Math.min([.24,.17,.3][i],.55/u),.05),1.9);autour(5,1.5,2.25,(x,z)=>sapin(x,z,m(j*R(.7,1.1))),.85);
      const t=m(.15);cyl(V(-1.7,alt(-1.7,.8)+t*.9,.8),V(.1,alt(.1,1.75)+t*.9,1.75),t,t*.82);autour(9,1.05,2.2,(x,z)=>fougere(x,z,RM(.32,.6),7),.5);pierres(8,.06,.45);
      autour(12,.95,2.1,(x,z)=>{const y=alt(x,z),h=RM(.06,.12);fil(V(x,y,z),V(x,y+h,z));poser(new THREE.SphereGeometry(h*.55,9,5,0,6.283,0,1.57),M(x,y+h*.8,z,0,0,0,1,.75,1),1);});litiere(30,.05,.1);herbe(130,m(.12),0,.3,RAYON,4);pts=['lucioles',70];break;}
    case'toundra':niv=20;herbe(430,m(.12),0,.2,RAYON,5);autour(80,.8,RAYON,(x,z)=>{const y=alt(x,z),h=RM(.2,.38),p=V(x,y+h,z);fil(V(x,y,z),p,0,.03);poser(new THREE.IcosahedronGeometry(m(.014),1),M(p.x,p.y+m(.008),p.z),1,.03);}); // linaigrettes, houppe de 3 cm
      for(const [x,z,t] of [[1.5,.8,.62],[-1.55,-.85,.75]]){for(let k=1;k<=5;k++){let q=null;for(let i=0;i<=50;i++){const a=i/50*6.283,rr=t*k/5*(1+.13*Math.sin(a*3+x)),p=V(x+Math.cos(a)*rr,bas+.03,z+Math.sin(a)*rr*.75);if(q)fil(q,p,0,0,k===5?1:0);q=p;}}}pierres(6,.03,.16);pts=['neige',90];break;
    case'berge':{const h=lim(m(2.1),0,2.6);roseau(120,h,(x,z)=>x>-1.1&&(x>.75||Math.abs(z)>1.35));pierres(12,Math.min(.05,.15/u),Math.min(.35,.5/u),1,0,.65,.3);herbe(150,Math.min(.6,m(.3)),0,1.1,RAYON,4);
      for(let j=0;j<13;j++){const z=-2+j*.33;let q=null;for(let i=0;i<=22;i++){const x=-2.35+i*.06,p=V(x,bas+.26,z+Math.sin(i*.9+j)*.035);if(q&&p.x<-.95&&Math.hypot(p.x,p.z)<RAYON)fil(q,p,.012,.012,1);q=p;}}pts=['lucioles',50];break;}
    case'lagune':{niv=24;caust=.5;for(let k=1;k<9;k++){const rr=.25*k+.05*(k%2);let q=null;for(let i=0;i<=70;i++){const a=i/70*6.283,p=V(Math.cos(a)*rr,bas+.05+.012*Math.sin(a*6+k*2),Math.sin(a)*rr);if(q)fil(q,p,.02,.02,k%3?0:1);q=p;}} // eau peu profonde
      autour(6,1.15,2.15,(x,z)=>{const y=alt(x,z),h=RM(.25,.4),w=h*.75;poser(new THREE.CylinderGeometry(w*.62,w,h,14,1,true),M(x,y+h/2,z),0);for(let j=0;j<4;j++){let q=null;for(let i=0;i<=20;i++){const a=i/20*6.283,rr=w*(1-.38*j/3)*(1+.03*Math.sin(a*5+j)),p=V(x+Math.cos(a)*rr,y+h*j/3,z+Math.sin(a)*rr);if(q)fil(q,p,0,0,1);q=p;}}},.8);pierres(6,.03,.12);pts=['poussiere',50];break;} // nids de boue, 25 à 40 cm
    case'jardin':{const pl=Math.min(.42,m(.095)),pas=pl*1.55,h=Math.min(2.5,m(.95)),ep=Math.max(.012,m(.02)); // barrière de 95 cm, pâquerettes
      for(let x=-1.85;x<=1.85;x+=pas){const z=-Math.sqrt(Math.max(.1,4.1-x*x*.55)),y=alt(x,z),hh=h*R(.94,1.04);poser(new THREE.BoxGeometry(pl,hh,ep),M(x,y+hh/2,z,0,R(-.03,.03),R(-.025,.025)),1);const a=V(x-pl/2,y+hh,z),b=V(x,y+hh+pl*.5,z),c=V(x+pl/2,y+hh,z);tri(a,b,c,0,0,0,1);tri(c,b,a,0,0,0,1);fil(a,b,0,0,1);fil(b,c,0,0,1);}
      for(const q of [.28,.74]){let o0=null;for(let x=-1.95;x<=1.96;x+=.13){const p=V(x,bas+h*q,-Math.sqrt(Math.max(.1,4.1-x*x*.55))-ep*1.6);if(o0)cyl(o0,p,Math.min(.05,m(.028)),Math.min(.05,m(.028)),1);o0=p;}}
      const g=Math.min(.75,m(.09));herbe(150,g*.6,0,.2,1.1,4);herbe(250,g,0,1.05,RAYON,5);
      autour(u>5?9:26,.85,2.2,(x,z)=>{const y=alt(x,z),h2=Math.min(1.7,RM(.1,.17)),t=Math.min(.24,m(.012)),e=V(x+R(-.05,.05),y+h2,z);fil(V(x,y,z),e,0,.03);poser(new THREE.IcosahedronGeometry(t*.45,1),M(e.x,e.y,e.z),1,.03);for(let i=0;i<9;i++)feuille(e,i/9*6.283,t*1.25,t*.24,.25,1,.03);},.2);
      autour(u>5?2:5,1.3,2.1,(x,z)=>roche(x,z,Math.min(.24,RM(.04,.14)*.5),0));pts=['poussiere',60];break;}
    case'ville':{niv=0;const p=lim(m(.12),.13,.85),n=Math.ceil(2.35/p); // pavés de 12 cm, trottoir et réverbère
      for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const x=(i+(j%2?.5:0))*p,z=j*p*.86;if(Math.hypot(x,z)>2.3||z<-1.35)continue;const w=p*R(.4,.45),d=p*.86*R(.38,.44),y=bas+R(.004,.02),A=V(x-w,y,z-d*.8),B=V(x-w*.8,y,z-d),C=V(x+w*.8,y,z-d),D=V(x+w,y,z-d*.8),E=V(x+w,y,z+d*.8),G=V(x+w*.8,y,z+d),H=V(x-w*.8,y,z+d),I=V(x-w,y,z+d*.8),c=rnd()<.16?1:0;const L=[A,B,C,D,E,G,H,I];L.forEach((q,k)=>fil(q,L[(k+1)%8],0,0,c));if(rnd()<.3)for(let k=1;k<7;k++)tri(L[0],L[k+1],L[k],0,0,0,c);}
      const b=lim(m(.13),.09,.75);for(let x=-1.75;x<1.7;x+=.72)poser(new THREE.BoxGeometry(.69,b,.2),M(x+.36,bas+b/2,-1.5,0,R(-.01,.01)),0);
      const rr=Math.min(.24,m(.055)),x0=-1.25,z0=-1.95;tube([V(x0,bas+b,z0),V(x0,bas+b+1,z0),V(x0,bas+3.3,z0)],[rr,rr*.8],1,0,12);for(const [y,k] of [[.05,2],[.16,1.6],[.3,1.75],[.42,1.3]])cyl(V(x0,bas+b+y*Math.min(1.6,m(.55)),z0),V(x0,bas+b+(y+.08)*Math.min(1.6,m(.55)),z0),rr*k,rr*k*.92,1);
      const c0=Math.min(.5,m(.03));autour(7,.9,2,(x,z)=>{if(z>-1.2){const a=R(0,6.28);feuille(V(x,bas+.02,z),a,c0*R(1.2,2),c0*.5,.4,1,0);}},.4);pts=['poussiere',70];break;}
    case'grande_feuille':{fond=.12;const L=2.3,W=1.15,n=26,P=(t,q)=>{const x=-L+2*L*t,w=W*Math.pow(Math.sin(Math.PI*Math.min(1,t*.96+.02)),.62);return V(x,bas-.02-.34*Math.pow(Math.abs(t-.5)*2,2.4)-Math.abs(q)*.13*Math.sin(t*3.14)+.06*q*q,q*w);}; // l'animal dort sur une feuille large comme une main
      for(let i=0;i<n;i++)for(const q of [-1,1])for(let j=0;j<3;j++){const a=P(i/n,q*j/3),b=P((i+1)/n,q*j/3),c=P((i+1)/n,q*(j+1)/3),d=P(i/n,q*(j+1)/3);if(q>0){tri(a,d,b,0,0,0,0);tri(b,d,c,0,0,0,0);}else{tri(a,b,d,0,0,0,0);tri(b,c,d,0,0,0,0);}}
      for(let i=0;i<n;i++){for(const q of [-1,0,1])fil(P(i/n,q),P((i+1)/n,q),0,0,q?0:1);if(i%2)for(const q of [-1,1]){let o0=P(i/n,0);for(let j=1;j<=4;j++){const p=P(Math.min(.99,i/n+j*.022),q*j/4);fil(o0,p,0,0,1);o0=p;}}}
      tube([P(1,0),V(2.5,bas-.75,0),V(2.55,bas-1.7,-.2)],[.045,.06],0,0,7);
      for(const [x,z,h] of [[-1.55,-1.5,2.3],[1.35,-1.75,1.7],[-.2,-2.1,2.6],[1.95,.9,1.1]]){const y=bas-.8;tube([V(x,y,z),V(x*.97,y+h*.55,z*.97),V(x*.92,y+h,z*.92)],[.035,.02],0,.03,6);for(let j=0;j<4;j++)feuille(V(x*.95,y+h*(.4+j*.18),z*.95),j*1.9+x,R(.55,.85),.13,.75,1,.05);}
      autour(16,1,2.2,(x,z)=>{poser(new THREE.IcosahedronGeometry(R(.02,.045),1),M(x,bas+R(.4,1.9),z),1,.05);});pts=['lucioles',70];break;}
    case'eucalyptus':{fond=.2;const zt=.5,xt=-.74,rr=m(.07); // le tronc que l'animal serre, l'écorce qui pèle, les feuilles qui pendent
      tube([V(xt+.02,-2.4,zt+.05),V(xt,-.8,zt),V(xt+.02,.7,zt-.03),V(xt-.1,2.5,zt-.2)],[rr*1.12,rr*.86],0,0,16);
      for(let i=0;i<9;i++){const a=i/9*6.283;let q=null;for(let j=0;j<=16;j++){const y=-2.2+j*.27,w=rr*1.02,p=V(xt+.02+Math.cos(a+Math.sin(j*.8+i)*.16)*w,y,zt+Math.sin(a+Math.sin(j*.8+i)*.16)*w);if(q)fil(q,p);q=p;}}
      branche(V(xt,1.25,zt),V(.35,1.55,zt-.6),V(1.8,1.75,zt-.9),rr*.4);branche(V(xt,-1.3,zt),V(-1.3,-1.0,zt+.1),V(-2.1,-.4,zt+.2),rr*.45);
      const T=[];for(let i=0;i<11;i++)T.push(V(.35+i*.14,1.45+R(-.05,.3),zt-.7+R(-.4,.4)));for(let i=0;i<8;i++)T.push(V(-1.2-i*.12,-.85+i*.07+R(0,.3),zt+R(-.3,.4)));
      T.forEach(P=>{for(let j=0;j<5;j++){const a=R(0,6.28),l=RM(.1,.16),e=V(P.x+Math.cos(a)*l*.45,P.y-l*.9,P.z+Math.sin(a)*l*.45);feuille(P,a,l,l*.11,1.5,1,.05);fil(P,e,.02,.06,1);}});
      autour(3,1.9,2.3,(x,z,a,r,i)=>tronc(x,z,[.09,.13,.07][i],.12),1.6);pts=['lucioles',60];break;}
    case'plage':niv=22;autour(30,.8,2.25,(x,z)=>{const t=Math.min(.24,RM(.018,.05)*.6);poser(blob(1,.1),M(x,alt(x,z)+t*.2,z,0,R(0,6),R(-.3,.3),t*1.3,t*.45,t),rnd()<.5?1:0);});autour(5,1.2,2.2,(x,z)=>{for(let i=0;i<8;i++)feuille(V(x,alt(x,z),z),R(0,6.28),Math.min(1.1,RM(.08,.16)),Math.min(.05,m(.006)),R(.6,.95),0,.01);},.8);
      for(let j=0;j<9;j++){let q=null;for(let i=0;i<=40;i++){const z=-2.3+i*.115,x=1.05+j*.17+Math.sin(z*2.2+j*.8)*.09,p=V(x,alt(x,z)+.03,z);if(q&&Math.hypot(p.x,p.z)<RAYON)fil(q,p,.02,.02,1);q=p;}}pts=['poussiere',60];break;
    case'banquise_terre':{niv=9;autour(8,1.35,2.25,(x,z)=>iceberg(x,z,RM(.25,.8)*.7,alt(x,z)+.06),.6);
      for(let k=0;k<9;k++){const a0=k/9*6.283+.2;let q=null,a=a0;for(let i=0;i<16;i++){const rr=.55+i*.12;a+=R(-.1,.1);const p=V(Math.cos(a)*rr,0,Math.sin(a)*rr);p.y=alt(p.x,p.z)+.012;if(q)fil(q,p,0,0,1);q=p;}}for(const rr of [.95,1.55,2.05]){let q=null;for(let i=0;i<=46;i++){const a=i/46*6.283,w=rr*(1+.09*Math.sin(a*7+rr*5)),p=V(Math.cos(a)*w,0,Math.sin(a)*w);p.y=alt(p.x,p.z)+.012;if(q)fil(q,p,0,0,1);q=p;}}pts=['neige',190];break;}
    case'banquise':glace=1;autour(9,1.2,2.25,(x,z)=>iceberg(x,z,RM(.35,1.3),1.36),.6);niv=8;pierres(7,.2,1,1.1);banc=120;poisson=.25;pts=['plancton',150];break;
    case'large':eau=1;niv=7;if(taille>6){banc=330;poisson=.28;}else{banc=130;poisson=.3;
        for(const [x,y,z] of [[-1.55,.35,-.7],[1.5,-.35,-.95],[1.25,.75,.9],[-1.2,-.55,1.05],[-.4,.85,-1.75]]){const t=RM(.11,.18);const g=new THREE.SphereGeometry(t,18,9,0,6.2832,0,1.75);poser(g,M(x,y,z,0,0,R(-.25,.25),1,.8,1),0,.06); // méduses, ombrelle de 25 à 35 cm
          for(let i=0;i<12;i++){const a=i/12*6.283;let q=V(x+Math.cos(a)*t*.9,y-t*.12,z+Math.sin(a)*t*.9);for(let j=1;j<8;j++){const p=V(x+Math.cos(a)*t*(.9-j*.05)+Math.sin(j*.9+i)*t*.09,y-t*(.12+j*.34),z+Math.sin(a)*t*(.9-j*.05));fil(q,p,.06+(j-1)*.05,.06+j*.05,1);q=p;}}for(let i=0;i<4;i++)ruban2(x,y-t*.1,z,t,i);}}
      pts=['plancton',210];break;
    case'recif':if(taille>1){eau=1;caust=1;banc=130;poisson=.16;autour(20,.9,2.25,(x,z)=>corail(x,z,RM(.35,.95)),.34);autour(12,.85,2.25,(x,z)=>cerveau(x,z,RM(.12,.42)),.35);autour(9,1,2.25,(x,z)=>gorgone(x,z,RM(.5,1.2)),.5);autour(5,1,2.1,(x,z)=>anemone(x,z,m(.2),20),.7);pierres(16,.08,.4);}
      else{banc=12;poisson=.03;autour(5,1.6,2.25,(x,z)=>corail(x,z,RM(.1,.17)),1);autour(2,1.8,2.25,(x,z)=>cerveau(x,z,RM(.022,.034)),1.3);autour(2,1.7,2.2,(x,z)=>gorgone(x,z,RM(.12,.17)),1.5);pierres(34,.006,.035,.6,0,.65,.12);} // gravats de corail
      pts=['plancton',90];break;
    case'anemones':{banc=16;poisson=.022; // une seule anémone de 30 cm occupe tout le sol
      for(let i=0;i<210;i++){const a=i*2.39996,q=Math.sqrt(i/210)*2.3,x=Math.cos(a)*q,z=Math.sin(a)*q,l=m(.045)*R(.8,1.1)*lim(.2+q*.36,.24,1),y=bas,dx=R(-.2,.2)+Math.cos(a)*.12*q,dz=R(-.2,.2)+Math.sin(a)*.12*q,A=V(x,y,z),C=V(x+dx,y+l,z+dz);tube([A,V(x+dx*.3,y+l*.55,z+dz*.3),C],[m(.0027),m(.0022)],1,.16,6);poser(new THREE.SphereGeometry(m(.0033),7,5),M(C.x,C.y,C.z),0,.16);}
      pts=['plancton',90];break;}
    case'rochers':eau=0;caust=.7;banc=40;poisson=.1;pierres(15,.1,.42,1.2,0,.75,.42);pierres(16,.02,.08,.6);autour(30,1.05,2.25,(x,z)=>ruban(x,z,RM(.18,.5),m(.012),1,.09));autour(9,.95,2.1,(x,z)=>oursin(x,z,m(.035)));pts=['plancton',90];break;
    case'herbier':banc=14;poisson=.025;caust=0;autour(105,1.1,RAYON,(x,z)=>{for(let i=0;i<2;i++)ruban(x+R(-.12,.12),z+R(-.12,.12),RM(.12,.26),m(.0032),rnd()<.25?1:0,.2);});autour(14,.45,.95,(x,z)=>ruban(x,z,RM(.03,.07),m(.003),0,.1));pierres(16,.004,.02,.4);pts=['plancton',80];break; // zostères, 6 mm de large
    case'canal':caust=.5;banc=9;poisson=.04;autour(26,1.05,RAYON,(x,z)=>{const h=Math.min(3,RM(.16,.4)),y=alt(x,z),w=m(.014);tube([V(x,y,z),V(x+R(-.08,.08),y+h*.5,z+R(-.08,.08)),V(x,y+h,z)],[m(.0018),m(.001)],0,.1,5);const nj=Math.round(h/m(.017));for(let j=1;j<nj;j++)for(let i=0;i<6;i++){const a=i*1.047+j,p=V(x,y+h*j/nj,z);fil(p,V(p.x+Math.cos(a)*w,p.y+w*.4,p.z+Math.sin(a)*w),.1*j/nj,.11*j/nj,1);}});
      autour(6,1.4,2.2,(x,z)=>{let p=V(x,1.75,z);for(let i=0;i<4;i++){const q=V(p.x+R(-.2,.2),p.y-R(.3,.55),p.z+R(-.2,.2));tube([p,p.clone().lerp(q,.5).add(V(R(-.04,.04),0,R(-.04,.04))),q],[m(.009-i*.0018),m(.0072-i*.0018)],1,0,7);p=q;}},.8);pierres(26,.008,.045,.6,0,.6);pts=['plancton',90];break;
    case'riviere':{eau=taille>.5?1:0;caust=1;const A=lim(.05/u,.015,.05),B=lim(.75/u,.06,.4);pierres(74,A,B*.55,.45,0,.6,.15);pierres(9,B*.7,B*1.25,1.35,1,.6,.55);autour(26,1.1,2.3,(x,z)=>ruban(x,z,Math.min(1.9,RM(.15,.4)),m(.005)+.008,0,.14));
      for(let j=0;j<34;j++){const y=R(-.75,1.05),z=R(-2,2),x0=R(-2.2,1.4),l=R(.35,.95);let q=null;for(let i=0;i<=8;i++){const p=V(x0+l*i/8,y+Math.sin(i*.8+j)*.018,z);if(q)fil(q,p,.05,.05,1);q=p;}}banc=taille<.5?18:40;poisson=.06;pts=['courant',110];break;}
    case'nuit':{fond=.12;for(const [x,y,z,n] of [[-1.5,.9,-.6,26],[1.6,.5,-1.1,20]]){let q=V(x,y,z);for(let i=0;i<n;i++){const p=V(x+Math.sin(i*.35+x)*.3,y-i*m(.0055),z+Math.cos(i*.3)*.2);fil(q,p,.03+i*.004,.034+i*.004,1);if(i<9)poser(new THREE.SphereGeometry(m(.0045),9,7),M(p.x+(i%2?.07:-.07),p.y,p.z,0,0,0,.8,1.2,.8),1,.03+i*.004);else for(let j=0;j<3;j++)fil(p,V(p.x+R(-.35,.35),p.y-R(.2,.6),p.z+R(-.35,.35)),.03+i*.004,.2,0);q=p;}} // siphonophores
      banc=7;poisson=.03;pts=['neige_marine',420];break;}
    case'abysses':niv=13;autour(5,1.45,2.2,(x,z)=>{const y=alt(x,z),h=RM(.16,.28);tube([V(x,y,z),V(x+.05,y+h*.5,z),V(x,y+h,z+.04)],[m(.003),m(.002)],0,.05,6);for(let i=0;i<10;i++){const a=i/10*6.283,l=m(.045);let q=V(x,y+h,z);for(let j=1;j<5;j++){const p=V(x+Math.cos(a)*l*j/4,y+h+l*Math.sin(j/4*2.2)*.8,z+Math.sin(a)*l*j/4);fil(q,p,.05,.06,1);for(const e of [-1,1])fil(p,V(p.x-Math.sin(a)*e*l*.14,p.y+l*.05,p.z+Math.cos(a)*e*l*.14),.05,.06,1);q=p;}}},.9);pierres(26,.015,.06,.7,0,.55);
      autour(5,.95,2,(x,z)=>{for(let i=0;i<5;i++){const a=i*1.256+x;let q=V(x,alt(x,z)+.015,z);for(let j=1;j<8;j++){const d=j*m(.008),p=V(x+Math.cos(a+Math.sin(j+z)*.25)*d,0,z+Math.sin(a+Math.sin(j+z)*.25)*d);p.y=alt(p.x,p.z)+.015;fil(q,p,0,0,1);q=p;}}poser(new THREE.SphereGeometry(m(.007),9,6),M(x,alt(x,z)+.02,z,0,0,0,1,.5,1),1);},.9);pts=['neige_marine',330];break;
    case'fleurs':{const g=taille>.08;autour(g?8:4,g?1.05:1.6,2.2,(x,z)=>{const y=alt(x,z),k=RM(.026,.036),h=g?Math.min(2.2,R(.75,1.95)):R(1.7,2.6),dx=R(-.12,.12),T=V(x+dx,y+h,z);tube([V(x,y,z),V(x+dx*.3,y+h*.5,z),T],[m(.0024),m(.0018)],0,.05,7);for(let j=0;j<2;j++)feuille(V(x+dx*.2,y+h*(.2+j*.25),z),R(0,6.28),RM(.035,.06),m(.008),.7,0,.03); // capitules de 5 à 7 cm
        poser(new THREE.SphereGeometry(k*.34,14,8,0,6.283,0,1.7),M(T.x,T.y,T.z,0,0,0,1,.75,1),0,.05);for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt(i/26)*k*.32;poser(new THREE.SphereGeometry(k*.035,5,4),M(T.x+Math.cos(a)*q,T.y+k*.25*(1-(q/k)**2*4),T.z+Math.sin(a)*q),1,.05);}
        for(let i=0;i<15;i++){const a=i/15*6.283;let pg=null;for(let q=0;q<=5;q++){const t=q/5,d=k*(.3+t*.72),w=k*.13*Math.sin(Math.PI*(.12+t*.8)),Y=T.y+k*(.1*Math.sin(t*2.6)-.1*t),A=V(T.x+Math.cos(a)*d-Math.sin(a)*w,Y,T.z+Math.sin(a)*d+Math.cos(a)*w),B=V(T.x+Math.cos(a)*d+Math.sin(a)*w,Y,T.z+Math.sin(a)*d-Math.cos(a)*w);if(pg){tri(pg[0],pg[1],A,.05,.05,.05,1);tri(pg[1],B,A,.05,.05,.05,1);}pg=[A,B];}}},g?.95:1.5);
      autour(46,1.05,RAYON,(x,z)=>ruban(x,z,RM(.05,.12),m(.0018),0,.14));autour(20,.3,1.1,(x,z)=>ruban(x,z,RM(.008,.02),m(.0016),0,.06));pierres(12,.003,.01,.5);pts=['lucioles',110];break;}
    case'corolle':{fond=.35; // l'abeille au-dessus d'une seule fleur : fleurons de 1,5 mm, puis les pétales
      for(let i=0;i<330;i++){const a=i*2.39996,q=Math.sqrt(i/330)*1.28,x=Math.cos(a)*q,z=Math.sin(a)*q,y=bas+.2*(1-(q/1.28)**2),h=m(.0013)*(q>1?1.5:1),rr=m(.00042);poser(new THREE.CylinderGeometry(rr*1.25,rr*.8,h,6,1,true),M(x,y+h/2,z,Math.sin(a)*q*.16,0,-Math.cos(a)*q*.16),0,.01);if(q>.8){for(let j=0;j<5;j++){const b=j*1.256;fil(V(x,y+h,z),V(x+Math.cos(b)*rr*2,y+h+.05,z+Math.sin(b)*rr*2),.01,.02,1);}}else poser(new THREE.SphereGeometry(rr*.9,6,4),M(x,y+h,z),1,.01);}
      for(let i=0;i<19;i++){const a=i/19*6.283;let pg=null;for(let q=0;q<=6;q++){const t=q/6,d=1.28+t*.98,w=.27*Math.sin(Math.PI*(.2+t*.55)),Y=bas+.02+.2*Math.sin(t*2)-.12*t+(i%2)*.05,A=V(Math.cos(a)*d-Math.sin(a)*w,Y,Math.sin(a)*d+Math.cos(a)*w),B=V(Math.cos(a)*d+Math.sin(a)*w,Y,Math.sin(a)*d-Math.cos(a)*w),C=V(Math.cos(a)*d,Y-.04,Math.sin(a)*d);if(pg){for(const [p0,p1,q0,q1] of [[pg[0],pg[2],A,C],[pg[2],pg[1],C,B]]){tri(p0,p1,q0,.02,.02,.02,1);tri(p1,q1,q0,.02,.02,.02,1);}fil(pg[2],C,.02,.02,1);fil(pg[0],A,.02,.02,1);fil(pg[1],B,.02,.02,1);}pg=[A,B,C];}}
      pts=['lucioles',130];break;}
    case'sucre':{fond=.6;autour(190,.3,2.35,(x,z)=>{const t=RM(.0003,.0008);poser(new THREE.BoxGeometry(t,t*R(.7,1.3),t*R(.7,1.2)),M(x,bas+t*.45,z,R(-.5,.5),R(0,3),R(-.5,.5)),rnd()<.4?1:0);});autour(5,1.4,2.1,(x,z)=>{for(let i=0;i<22;i++){const t=RM(.0004,.0008),d=R(0,.32);poser(new THREE.BoxGeometry(t,t,t),M(x+R(-1,1)*d,bas+R(.02,.42)*(1-d*2.2),z+R(-1,1)*d,R(0,3),R(0,3),0),rnd()<.4?1:0);}},.9);pts=['poussiere',40];break;} // grains de sucre de 0,3 à 0,8 mm
  }
  /* règle graduée à côté de l'animal : elle donne la mesure du décor */
  const PAS=[.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5],lg=PAS.filter(p=>m(p)<=1.15).pop();
  /* ---- assemblage ---- */
  const G=new THREE.Group();G.name='env';const mats=[],col=new THREE.Color(TEINTE[type]),col2=col.clone().lerp(new THREE.Color(type==='recif'||type==='anemones'?'#7fe9ff':'#eafcff'),type==='recif'||type==='anemones'?.55:.42);
  /* gros volumes proches : on baisse la lumière pour que l'animal reste le plus clair */
  const gain=({jungle:.6,foret:u>1.6?.5:.62,canopee:.62,hauts_plateaux:.5,anemones:.42,rochers:.45,herbier:.55,hautes_herbes:.75,toundra:.75,cerrado:.8,canal:.7,sucre:.36,corolle:.55,fleurs:.7,plage:.9,berge:u>3?.6:1,jardin:u>5?.6:.8,ville:.55,eucalyptus:.62,grande_feuille:.5}[type]||(type==='savane'?(u>1.2?.58:.8):type==='recif'&&taille<1?.5:1));
  const base={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide};
  const mat=(vs,fs,un={})=>{const q=new THREE.ShaderMaterial({...base,vertexShader:vs,fragmentShader:fs,uniforms:{uT:{value:0},uRev:{value:0},uDist:{value:7.2},uA:{value:1},uAmp:{value:.3},uCol:{value:col},uCol2:{value:col2}}});for(const k in un)q.uniforms[k]={value:un[k]};mats.push(q);return q;};
  const geo=a=>{const g=new THREE.BufferGeometry();for(const [k,v,n] of a)g.setAttribute(k,new THREE.Float32BufferAttribute(v,n));return g;};
  const add=x=>{x.frustumCulled=false;G.add(x);return x;};
  const zeros=n=>new Float32Array(n);
  { // sol
    const nr=46,na=120,P=[],I=[];for(let i=0;i<=nr;i++)for(let j=0;j<na;j++){const r=RAYON*i/nr,a=j/na*6.28319,x=Math.cos(a)*r,z=Math.sin(a)*r;P.push(x,alt(x,z),z);}
    for(let i=0;i<nr;i++)for(let j=0;j<na;j++){const a=i*na+j,b=i*na+(j+1)%na,c=a+na,d=b+na;I.push(a,c,b,b,c,d);}
    const n=P.length/3,g=geo([['position',P,3],['aS',zeros(n),1],['aC',zeros(n),1]]);g.setIndex(I);g.computeVertexNormals();add(new THREE.Mesh(g,mat(VS,FS_SOL,{uN:niv,uCau:caust,uAmp:0,uCs:lim(1/m(.35),.55,3.6),uA:fond})));}
  if(S.p.length)add(new THREE.Mesh(geo([['position',S.p,3],['normal',S.n,3],['aS',S.s,1],['aC',S.c,1]]),mat(VS,FS_OBJ,{uA:.8*gain})));
  if(F.p.length)add(new THREE.LineSegments(geo([['position',F.p,3],['normal',zeros(F.p.length),3],['aS',F.s,1],['aC',F.c,1]]),mat(VS,FS_FIL,{uA:.62*Math.min(1,gain*1.15)})));
  if(eau||glace){const g=new THREE.CircleGeometry(RAYON,72);g.rotateX(Math.PI/2);g.translate(0,1.36,0);const n=g.attributes.position.count;g.setAttribute('aS',new THREE.BufferAttribute(zeros(n),1));g.setAttribute('aC',new THREE.BufferAttribute(zeros(n),1));add(new THREE.Mesh(g,mat(VS,FS_SURF,{uIce:glace,uAmp:0,uSs:glace?lim(1/m(3.4),.5,1.6):lim(1/m(1.1),.7,3.4),uA:type==='large'?.85:.6})));}
  if((eau&&type!=='canal')||glace){const P=[],C=[];for(let i=0;i<9;i++){const x=R(-1.7,1.7),z=R(-1.7,1),l=R(.1,.26),d=R(.25,.6),H0=1.36,B0=-1.25;const v=[[x-l*.5,H0,0],[x,H0,1],[x+l*.5,H0,0],[x-l+d,B0,0],[x+d,B0,1],[x+l+d,B0,0]];for(const k of [0,3,1,1,3,4,1,4,2,2,4,5]){P.push(v[k][0],v[k][1],z);C.push(v[k][2]);}}
    const n=P.length;add(new THREE.Mesh(geo([['position',P,3],['normal',zeros(n),3],['aS',zeros(n/3),1],['aC',C,1]]),mat(VS,FS_RAI,{uAmp:0,uA:type==='large'?.2:.13})));}
  if(banc){const P=[],O=[],C=[],K=[];for(let i=0;i<banc;i++){const nu=i%3,l=lim(m(poisson)*R(.75,1.2)/2.15,.014,.3),q=[R(1.3,2.25),nu*2.1+R(-.55,.55),(nu-1)*.55+R(-.28,.28),.16+nu*.03],k=rnd()<.3?1:0;
      for(const [v,w] of [[[0,0,l],0],[[0,l*.26,0],0],[[0,-l*.26,0],0],[[0,l*.26,0],0],[[0,0,-l*.7],1],[[0,-l*.26,0],0],[[0,0,-l*.6],1],[[0,l*.24,-l*1.15],1],[[0,-l*.24,-l*1.15],1]]){P.push(...v);O.push(...q);C.push(k);K.push(w);}}
    add(new THREE.Mesh(geo([['position',P,3],['normal',zeros(P.length),3],['aO',O,4],['aS',C,1],['aC',K,1]]),mat(VS_BANC,FS_FIL,{uA:.95})));}
  if(pts){const [k,nb]=pts,D={poussiere:[.02,.18,3.2,.55],lucioles:[.03,.2,5,.75],neige:[-.16,.12,4.2,.8],plancton:[.025,.1,3,.7],neige_marine:[-.07,.06,3.6,.95],courant:[.02,.3,2.6,.6]}[k],P=[],A=[],C=[];
    for(let i=0;i<nb;i++){const a=R(0,6.283),r=Math.sqrt(rnd())*RAYON;P.push(Math.cos(a)*r,R(-1.25,1.35),Math.sin(a)*r);A.push(rnd());C.push(rnd()<.3?1:0);}
    add(new THREE.Points(geo([['position',P,3],['normal',zeros(P.length),3],['aS',A,1],['aC',C,1]]),mat(VS_PT,FS_PT,{uVit:D[0],uDer:D[1],uPx:D[2]*(o.px||1),uHt:2.6,uA:D[3]})));}
  { // la règle ne tourne pas avec l'animal
    const L=m(lg),X=-1.36,P=[],seg=(a,b,c,d)=>{const e=.0085,v=a===c;const [A,B,C,D]=v?[[a-e,b],[a+e,b],[c+e,d],[c-e,d]]:[[a,b-e],[c,d-e],[c,d+e],[a,b+e]];for(const q of [A,B,C,A,C,D])P.push(q[0],q[1],0);};seg(X,bas,X,bas+L);for(let i=0;i<=10;i++){const w=i%10===0?.13:i===5?.09:.05;seg(X,bas+L*i/10,X+w,bas+L*i/10);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const rg=new THREE.Group();rg.name='regle';rg.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#fff3d2',transparent:true,opacity:0,depthWrite:false,depthTest:false,side:THREE.DoubleSide})));
    const txt=lg>=1?lg+' m':lg>=.01?Math.round(lg*100)+' cm':Math.round(lg*1000)+' mm',c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='600 40px "JetBrains Mono",monospace';x.fillStyle='#fff';x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillText(txt,4,34);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),color:'#fff3d2',transparent:true,opacity:0,depthWrite:false,depthTest:false}));sp.center.set(0,.5);sp.scale.set(.78,.195,1);sp.position.set(X-.02,bas+L+.1,0);sp.renderOrder=6;rg.children[0].renderOrder=6;rg.add(sp);G.regle=rg;}
  G.userData={type,taille,sol:!!sol,bas,regle:G.regle,
    tick(t,rev,dist){for(const q of mats){q.uniforms.uT.value=t;q.uniforms.uRev.value=rev;if(dist)q.uniforms.uDist.value=dist;}G.regle.children.forEach(q=>{q.material.opacity=.85*Math.max(0,rev*1.6-.6);});},
    libere(){G.traverse(x=>{x.geometry&&x.geometry.dispose();x.material&&x.material.dispose();});}};
  return G;
}
