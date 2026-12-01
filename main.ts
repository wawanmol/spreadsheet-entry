import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,F=Math.floor;
const[VE,DE,RE,NE,AE,UE,CE]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const iE=v=>v?.e!=null,fin=x=>isFinite(x)?x:UE;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v==null?0:typeof v=='number'?v:iE(v)?v:typeof v=='boolean'?+v:NR.test(v)?+RegExp.$1/(RegExp.$3?100:1):VE;
const T=v=>typeof v=='string'?v:v==null?'':iE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:iE(v)?v:v==null?false:typeof v=='number'?!!v:/^true$/i.test(v)?true:/^false$/i.test(v)?false:VE;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const OD=(a,b)=>{a=a??z(b);b=b??z(a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const h=s=>[s.charCodeAt(0)-64,+s.slice(1)],mn=Math.min,mx=Math.max;
const P=s=>{
const t=[];TR.lastIndex=0;for(let a=0;s.slice(a).trim();){t.push(TR.exec(s));a=TR.lastIndex}
let i=0;
const o=v=>t[i]?.[5]==v;
const b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5])){a=['b',t[i++][5],a,n()]}return a};
const q=()=>{
const e=t[i++];
if(e[1]!=null)return['n',+e[1]];
if(e[2]!=null)return['n',e[2].slice(1,-1).replace(/""/g,'"')];
if(e[3]!=null){const p=e[3].replace(/\$/g,'').split(':'),g=h(p[0]),j=h(p[1]||p[0]);return p.length==1?['r',g[0],g[1]]:['R',mn(g[0],j[0]),mn(g[1],j[1]),mx(g[0],j[0]),mx(g[1],j[1])]}
if(e[4]!=null){const w=e[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')'))a.push(c()),o(',')&&i++;i++;return['f',w,a]}return w=='TRUE'|w=='FALSE'?['n',w=='TRUE']:['N',w]}
const y=c();return i++,y};
const un=()=>o('-')|o('+')?['u',i++,un()]:q();
const w=()=>{let a=un();while(o('%')){i++;a=['p',a]}return a};
const c=b(b(b(b(b(w,'^'),'*/'),'+-'),'&'),'<>=<=');
return c()};
const W=s=>{
const L=new Map(),d=[],M=[];
for(const l of s.split('\n')){
if(!l)continue;
const[f,x]=l.split('\t'),[c,r]=h(f),o={c,r,f};
if(x[0]=='='){o.a=P(x.slice(1));d.push(o);M.push(o)}else o.v=x[0]=="'"?x.slice(1):{TRUE:true,FALSE:false}[x]??(/^-?\d+(\.\d+)?$/.test(x)?+x:x);
L.set(r*32+c,o)}
const D=new Map();
for(const f of M){
const S=new Set();
const w=n=>{
if(n[0]=='r'){const g=L.get(n[2]*32+n[1]);if(g?.a)S.add(g)}
else if(n[0]=='R'){for(const g of M)if(g.c>=n[1]&g.c<=n[3]&g.r>=n[2]&g.r<=n[4])S.add(g)}
else for(const k of n)if(typeof k=='object')w(k)};
w(f.a);D.set(f,S)}
const G=new Set();
for(const f of M){
const S=new Set(),t=[...D.get(f)];
while(t.length){const g=t.pop();if(g===f){G.add(f);break}if(!S.has(g))S.add(g),t.push(...D.get(g))}}
const vl=(c,r)=>{const x=L.get(r*32+c);return!x?null:!x.a?x.v:G.has(x)?CE:x.v??(x.v=ev(x.a)??0)};
const rc=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const co=([,a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(vl(x,r));return o};
const nb=a=>{const o=[];for(const x of a){const q=rc(x),vs=q?co(q):[N(ev(x))];for(const v of vs)if(iE(v))return v;else typeof v=='number'&&o.push(v)}return o};
const lk=(v,l,t)=>{let f=-1,k=-1;const y=K(v);for(const x of l){k++;if(x===null|iE(x)|K(x)!==y)continue;const o=OD(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wh=v=>iE(v)?v:Math.trunc(v),cl=(a,l,j)=>a.length<l|a.length>j;
const sd=(a,lf)=>{if(cl(a,1,2))return VE;const t=T(ev(a[0]));if(iE(t))return t;const n=a[1]?wh(N(ev(a[1]))):1;if(iE(n))return n;if(n<0)return VE;return lf?t.slice(0,n):t.slice(t.length-n)};
const pt=(a,k)=>{if(cl(a,1,1))return VE;let n=N(ev(a[0]));if(iE(n))return n;if((n=F(n))<61|n>2958465)return UE;const d=new Date((n-25569)*864e5);return k?[d.getUTCMonth()+1,d.getUTCDate()][k-1]:d.getUTCFullYear()};
const sm=(a,dv)=>{const x=nb(a);if(iE(x))return x;if(!x.length&dv)return DE;return fin(x.reduce((s,v)=>s+v,0)/(dv?x.length:1))};
const ex=(a,hi)=>{const x=nb(a);if(iE(x))return x;return x.length?Math[hi?'max':'min'](...x):0};
const FN={
SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))n+=typeof v=='number'}else{const v=ev(x);n+=typeof v=='number'|typeof v=='boolean'|typeof v=='string'&!iE(N(v))}}return n},
IF:a=>{if(cl(a,2,3))return VE;const c=B(ev(a[0]));if(iE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(cl(a,3,4))return VE;const v=ev(a[0]);if(iE(v))return v;if(v==null)return AE;const q=rc(a[1]);if(!q)return VE;const c=wh(N(ev(a[2])));if(iE(c))return c;const p=a[3]?B(ev(a[3])):true;if(iE(p))return p;if(c<1|c>q[3]-q[1]+1)return c<1?VE:RE;const k=lk(v,co(['R',q[1],q[2],q[1],q[4]]),+p);if(k<0)return AE;return vl(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(cl(a,2,3))return VE;const q=rc(a[0]);if(!q)return VE;let r=wh(N(ev(a[1])));if(iE(r))return r;let c=1;if(a[2]){c=wh(N(ev(a[2])));if(iE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1|c<1|r>q[4]-q[2]+1|c>q[3]-q[1]+1)return r<1|c<1?VE:RE;return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(cl(a,2,3))return VE;const v=ev(a[0]);if(iE(v))return v;if(v==null)return AE;const q=rc(a[1]);if(!q)return VE;let t=1;if(a[2]){t=wh(N(ev(a[2])));if(iE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&q[1]!==q[3])return AE;const k=lk(v,co(q),t);return k<0?AE:k+1},
CONCAT:a=>{const vs=a.flatMap(x=>{const q=rc(x);return q?co(q):[ev(x)]}),ts=vs.map(T),e=ts.find(iE);return e||ts.join('')},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(cl(a,1,1))return VE;const t=T(ev(a[0]));return iE(t)?t:t.length},
DATE:a=>{if(cl(a,3,3))return VE;const p=a.map(x=>wh(N(ev(x)))),e=p.find(iE);if(e)return e;if(p[0]<1900|p[0]>9999)return UE;const n=p[0]*12+p[1]-1,yy=F(n/12);if(yy<100|yy>9999)return UE;const s=Date.UTC(yy,n-yy*12,1)/864e5+25569+p[2]-1;return s<61|s>2958465?UE:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){
if(op=='&'){const s=T(a),t=T(b);if(iE(s))return s;return iE(t)?t:s+t}
if(op>='<'&op<'^'){if(iE(a))return a;if(iE(b))return b;const o=OD(a,b);return o?op.includes(o<0?'<':'>'):op.includes('=')}
const x=N(a);if(iE(x))return x;const y=N(b);if(iE(y))return y;
if(op<'/')return fin(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y==0?DE:fin(x/y);
if(!x&&y<=0)return y<0?DE:UE;
const p=x**y;return p!=p?UE:fin(p)}
function ev(n){
switch(n[0]){
case'n':return n[1];
case'r':return vl(n[1],n[2]);
case'R':return VE;
case'N':return NE;
case'u':{const x=N(ev(n[2]));return iE(x)?x:-x||0}
case'p':{const x=N(ev(n[1]));return iE(x)?x:x/100}
case'f':return(FN[n[1]]||(()=>NE))(n[2]);
default:return bn(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>iE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
return d.map(o=>o.f+'\t'+fm(vl(o.c,o.r))+'\n').join('')};
for(const id of fs.readdirSync(I)){const p=O+'/'+id;fs.mkdirSync(p,{recursive:!0});fs.writeFileSync(p+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}