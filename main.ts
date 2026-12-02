import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',J=Math,E=Date.UTC(1899,11,30);
const F=c=>({e:c}),Q=v=>v&&typeof v.e=='string',R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:Q(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:F('#VALUE!'))(R.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':Q(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:Q(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:F('#VALUE!'))(v.toUpperCase());
const f=x=>Number.isFinite(x)?x:F('#NUM!');
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Y=(a,b)=>{a=a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;b=b===null?(typeof a=='number'?0:typeof a=='string'?'':false):b;let r=K(a),s=K(b);if(r!==s)return r<s?-1:1;if(r===1){let x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}let x=+a,y=+b;return x<y?-1:x>y?1:0};
const D=(y,m,d)=>J.round((Date.UTC(y,m-1,d)-E)/864e5);
const C=s=>{let d=new Date(E+864e5*s);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let cells;
function parse(s){let t=[],m,i=0;X.lastIndex=0;while(X.lastIndex<s.length&&(m=X.exec(s)))t.push(m);const o=v=>t[i]?.[5]===v,b=(n,w)=>()=>{let a=n();while(t[i]&&w.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},p=()=>{let q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];if(q[3]){let[a,z=a]=q[3].replaceAll('$','').split(':').map(at);return['g',[J.min(a[0],z[0]),J.min(a[1],z[1]),J.max(a[0],z[0]),J.max(a[1],z[1])],a===z]}if(q[4]){let w=q[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['N',w];for(i++;!o(')');o(',')&&i++)a.push(cmp());i++;return['f',w,a]}let e=cmp();i++;return e},u=()=>o('-')||o('+')?['n',t[i++][5],u()]:p(),g=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},cmp=b(b(b(b(b(g,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cmp()}
const get=(c,r)=>{let x=cells.get(r*32+c);if(!x)return null;if(x.v!==undefined||!x.a)return x.v;if(x.s)return F('#CIRC!');x.s=1;let v=ev(x.a);x.s=0;return x.v=v===null?0:v===undefined?F('#VALUE!'):v};
const ev=n=>{let k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?get(n[1][0],n[1][1]):F('#VALUE!');if(k==='N')return F('#NAME?');if(k==='n'){let v=ev(n[2]);if(n[1]==='+')return v;let x=N(v);return Q(x)?x:x===0?0:-x}if(k==='p'){let x=N(ev(n[1]));return Q(x)?x:x/100}if(k==='f'){let h=G[n[1]];return h?h(n[2]):F('#NAME?')}return Z(n[1],ev(n[2]),ev(n[3]))};
const Z=(o,a,b)=>{if(o==='&'){let s=T(a);if(Q(s))return s;let t=T(b);return Q(t)?t:s+t}if('=<><><=>='.includes(o)){if(Q(a))return a;if(Q(b))return b;let d=Y(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}let x=N(a);if(Q(x))return x;let y=N(b);if(Q(y))return y;if(o==='+')return f(x+y);if(o==='-')return f(x-y);if(o==='*')return f(x*y);if(o==='/')return y===0?F('#DIV/0!'):f(x/y);if(x===0)return y===0?F('#NUM!'):y<0?F('#DIV/0!'):0;let p=J.pow(x,y);return Number.isNaN(p)?F('#NUM!'):f(p)};
const Rr=n=>n[0]==='g'?n[1]:null;
const A=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const M=a=>{let o=[];for(let n of a){let q=Rr(n);if(q){for(let v of A(q)){if(Q(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(ev(n));if(Q(v))return v;o.push(v)}}return o};
const L=(v,l,t)=>{let z=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||v===null||Q(x)||Q(v)||K(x)!==K(v))continue;let d=Y(x,v);if(t===0){if(d===0)return k}else if(t===1?d<=0:d>=0)z=k;else break}return z};
const W=v=>Q(v)?v:J.trunc(v);
const H=(a,l,h)=>a.length<l||a.length>h?F('#VALUE!'):0;
const U=(a,l)=>{let e=H(a,1,2);if(e)return e;let t=T(ev(a[0]));if(Q(t))return t;let n=a.length===2?W(N(ev(a[1]))):1;if(Q(n))return n;if(n<0)return F('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
const V=(a,k)=>{let e=H(a,1,1);if(e)return e;let n=N(ev(a[0]));if(Q(n))return n;n=J.floor(n);return n<61||n>2958465?F('#NUM!'):C(n)[k]};
const S2=(a,g)=>{let x=M(a);return Q(x)?x:g(x)};
const G={
SUM:a=>S2(a,x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>S2(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):F('#DIV/0!')),
MIN:a=>S2(a,x=>x.length?J.min(...x):0),
MAX:a=>S2(a,x=>x.length?J.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=Rr(x);if(q){for(let v of A(q))if(typeof v=='number')n++;continue}let v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!Q(N(v))))n++}return n},
IF:a=>{let e=H(a,2,3);if(e)return e;let c=B(ev(a[0]));return Q(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{let e=H(a,3,4);if(e)return e;let v=ev(a[0]);if(Q(v))return v;if(v===null)return F('#N/A');let q=Rr(a[1]);if(!q)return F('#VALUE!');let c=W(N(ev(a[2])));if(Q(c))return c;let p=a.length===4?B(ev(a[3])):true;if(Q(p))return p;if(c<1)return F('#VALUE!');if(c>q[2]-q[0]+1)return F('#REF!');let k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?F('#N/A'):get(q[0]+c-1,q[1]+k)},
INDEX:a=>{let e=H(a,2,3);if(e)return e;let q=Rr(a[0]);if(!q)return F('#VALUE!');let r=W(N(ev(a[1])));if(Q(r))return r;let c=1;if(a.length===3){c=W(N(ev(a[2])));if(Q(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return F('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F('#REF!');return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{let e=H(a,2,3);if(e)return e;let v=ev(a[0]);if(Q(v))return v;if(v===null)return F('#N/A');let q=Rr(a[1]);if(!q)return F('#VALUE!');let t=1;if(a.length===3){t=W(N(ev(a[2])));if(Q(t))return t;t=J.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return F('#N/A');let k=L(v,A(q),t);return k<0?F('#N/A'):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=Rr(x);for(let v of q?A(q):[ev(x)]){let t=T(v);if(Q(t))return t;s+=t}}return s},
LEFT:a=>U(a,1),RIGHT:a=>U(a,0),
LEN:a=>{let e=H(a,1,1);if(e)return e;let t=T(ev(a[0]));return Q(t)?t:t.length},
DATE:a=>{let e=H(a,3,3);if(e)return e;let p=[];for(let x of a){let v=W(N(ev(x)));if(Q(v))return v;p.push(v)}let[y,m,d]=p;if(y<1900||y>9999)return F('#NUM!');let s=D(y,m,1)+d-1;return s<61||s>2958465?F('#NUM!'):s},
YEAR:a=>V(a,0),MONTH:a=>V(a,1),DAY:a=>V(a,2)};
const fmt=v=>Q(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
function wb(t){cells=new Map();let ord=[];for(let l of t.trim().split('\n')){let i=l.indexOf('\t'),r=l.slice(0,i),s=l.slice(i+1),[c,rr]=at(r),x={};if(s[0]==='='){x.a=parse(s.slice(1));ord.push([r,c,rr])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(rr*32+c,x)}return ord.map(([r,c,rr])=>r+'\t'+fmt(get(c,rr))+'\n').join('')}
for(let id of d(I).sort()){let p=O+'/'+id;k(p,{recursive:true});w(p+'/values.txt',wb(r(I+'/'+id+'/workbook.txt','utf8')))}
