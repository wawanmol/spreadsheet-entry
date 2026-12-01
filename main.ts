import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const[VE,DE,RE,NE,AE,UE,CE]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const iE=v=>typeof v?.e=='string',fin=x=>Number.isFinite(x)?x:UE;
let m,u;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:iE(v)?v:typeof v=='boolean'?v?1:0:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:VE;
const T=v=>typeof v=='string'?v:v===null?'':iE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:iE(v)?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:VE;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const OD=(a,b)=>{
if(a===null||b===null){if(a===b)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}
const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const EP=-25569;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const h=s=>[s.charCodeAt(0)-64,+s.slice(1)],mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const P=s=>{
const t=[];let a=0;TR.lastIndex=0;
while(a<s.length){if(!s.slice(a).trim())break;TR.lastIndex=a;t.push(TR.exec(s));a=TR.lastIndex}
let i=0;
const o=v=>t[i]&&t[i][5]==v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5])){const p=t[i++][5];a=['b',p,a,n()]}return a};
const q=()=>{
const e=t[i++];
if(e[1]!==undefined)return['n',+e[1]];
if(e[2]!==undefined)return['n',e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]!==undefined){const p=e[3].replaceAll('$','').split(':'),g=h(p[0]);if(p.length==1)return['r',g[0],g[1]];const j=h(p[1]);return['R',mn(g[0],j[0]),mn(g[1],j[1]),mx(g[0],j[0]),mx(g[1],j[1])]}
if(e[4]!==undefined){const w=e[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(c());while(o(',')){i++;a.push(c())}}i++;return['f',w,a]}return w=='TRUE'?['n',true]:w=='FALSE'?['n',false]:['N',w]}
const y=c();i++;return y};
const un=()=>o('-')||o('+')?['u',t[i++][1],un()]:q();
const w=()=>{let a=un();while(o('%')){i++;a=['p',a]}return a};
const c=b(b(b(b(b(w,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c()};
const W=s=>{
const L=new Map(),d=[];
for(const l of s.split('\n')){
if(!l)continue;
const[f,x]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),o={c,r};
if(x[0]=='='){o.a=P(x.slice(1));o.f=1;d.push([f,c,r])}else o.v=x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;
L.set(r*32+c,o)}
const M=[...L.values()].filter(x=>x.f),D=new Map();
for(const f of M){
const S=new Set();
const w=n=>{
if(n[0]=='r'){const g=L.get(n[2]*32+n[1]);if(g&&g.f)S.add(g)}
else if(n[0]=='R'){for(const g of M)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])S.add(g)}
else if(n[0]=='b'){w(n[2]);w(n[3])}
else if(n[0]=='u')w(n[2]);
else if(n[0]=='p')w(n[1]);
else if(n[0]=='f')for(const a of n[2])w(a)};
w(f.a);D.set(f,S)}
const G=new Set();
for(const f of M){
const S=new Set(),t=[...D.get(f)];
while(t.length){const g=t.pop();if(g===f){G.add(f);break}if(!S.has(g)){S.add(g);for(const j of D.get(g))t.push(j)}}}
const vl=(c,r)=>{const x=L.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(G.has(x))return CE;if(x.v===undefined){x.v=ev(x.a);if(x.v===null)x.v=0}return x.v};
const rc=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const nb=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of co(q)){if(iE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(x));if(iE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||iE(x)||K(x)!==K(v))continue;const o=OD(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>iE(v)?v:Math.trunc(v),cl=(a,l,j)=>a.length<l||a.length>j;
const sd=(a,lf)=>{if(cl(a,1,2))return VE;const t=T(ev(a[0]));if(iE(t))return t;const n=a.length==2?wh(N(ev(a[1]))):1;if(iE(n))return n;if(n<0)return VE;return lf?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(cl(a,1,1))return VE;let n=N(ev(a[0]));if(iE(n))return n;n=F(n);if(n<61||n>2958465)return UE;const d=new Date((n+EP)*864e5);return k?k==1?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear()};
const sm=(a,dv)=>{const x=nb(a);if(iE(x))return x;if(!x.length&&dv)return DE;let s=0;for(const v of x)s+=v;return fin(s/(dv?x.length:1))};
const ex=(a,hi)=>{const x=nb(a);if(iE(x))return x;let e=x.length?x[0]:0;for(const v of x)if(hi?v>e:v<e)e=v;return e};
const FN={
SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!iE(N(v))))n++}return n},
IF:a=>{if(cl(a,2,3))return VE;const c=B(ev(a[0]));if(iE(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(cl(a,3,4))return VE;const v=ev(a[0]);if(iE(v))return v;if(v===null)return AE;const q=rc(a[1]);if(!q)return VE;const c=wh(N(ev(a[2])));if(iE(c))return c;const p=a.length==4?B(ev(a[3])):true;if(iE(p))return p;if(c<1)return VE;if(c>q[3]-q[1]+1)return RE;const k=lk(v,co(['R',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return AE;return vl(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(cl(a,2,3))return VE;const q=rc(a[0]);if(!q)return VE;let r=wh(N(ev(a[1])));if(iE(r))return r;let c=1;if(a.length==3){c=wh(N(ev(a[2])));if(iE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(cl(a,2,3))return VE;const v=ev(a[0]);if(iE(v))return v;if(v===null)return AE;const q=rc(a[1]);if(!q)return VE;let t=1;if(a.length==3){t=wh(N(ev(a[2])));if(iE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return AE;const k=lk(v,co(q),t);return k<0?AE:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=T(v);if(iE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(cl(a,1,1))return VE;const t=T(ev(a[0]));return iE(t)?t:t.length},
DATE:a=>{if(cl(a,3,3))return VE;const p=[];for(const x of a){const v=wh(N(ev(x)));if(iE(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return UE;const n=p[0]*12+p[1]-1,yy=F(n/12);if(yy<100||yy>9999)return UE;const s=Date.UTC(yy,n-yy*12,1)/864e5-EP+p[2]-1;return s<61||s>2958465?UE:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){
if(op=='&'){const s=T(a);if(iE(s))return s;const t=T(b);return iE(t)?t:s+t}
if('=<>'.includes(op[0])){if(iE(a))return a;if(iE(b))return b;const o=OD(a,b);return o<0?op[0]=='<':o>0?op[0]=='>'||op[1]=='>':op=='='||op[1]=='='}
const x=N(a);if(iE(x))return x;const y=N(b);if(iE(y))return y;
if(op!='/'&&op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y==0?DE:fin(x/y);
if(x==0&&y==0)return UE;if(x==0&&y<0)return DE;
const p=Math.pow(x,y);return Number.isNaN(p)?UE:fin(p)}
function ev(n){
switch(n[0]){
case'n':return n[1];
case'r':return vl(n[1],n[2]);
case'R':return VE;
case'N':return NE;
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return iE(x)?x:-x||0}
case'p':{const x=N(ev(n[1]));return iE(x)?x:x/100}
case'f':{const f=FN[n[1]];return f?f(n[2]):NE}
default:return bn(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>iE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return d.map(([f,c,r])=>f+'\t'+fm(vl(c,r))+'\n').join('')};
for(const id of fs.readdirSync(I).sort()){const p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
