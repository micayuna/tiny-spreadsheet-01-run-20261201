import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>v&&typeof v=='object';
function toN(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;let m=v.trim().match(/^([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/);if(!m)throw E('#VALUE!');let n=+m[1];return m[2]?n/100:n}
function toT(v){if(typeof v=='string')return v;if(v===null)return '';if(typeof v=='boolean')return v?'TRUE':'FALSE';return+v.toPrecision(15)+''}
function toB(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;v=v.toLowerCase();if(v=='true'||v=='false')return v=='true';throw E('#VALUE!')}
function z(v,o){return v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v}
function cmp(a,b){a=z(a,b);b=z(b,a);let x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function T(s){let t=[],m,r=/("[^"]*(?:""[^"]*)*")|(\d+(?:\.\d+)?|\.\d+)|(\$?[A-Za-z]+\$?\d*)|(<=|>=|<>|\S)/g;while((m=r.exec(s))){t.push(m[1]?['s',m[1].slice(1,-1).replace(/""/g,'"')]:m[2]?['n',+m[2]]:m[3]?['w',m[3]]:['o',m[4]])}return t}
let K=[],P=0;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function op(){let t=K[P];return t&&t[0]=='o'?t[1]:0}
function e(m){let l=eUn();for(;;){let o=op(),p=PR[o];if(!p||p<m)break;P++;l=['o',o,l,e(p+1)]}return l}
function eUn(){if(op()=='-'||op()=='+'){let o=op();P++;return['u',o,eUn()]}return ePf()}
function ePf(){let l=ePr();while(op()=='%'){P++;l=['p',l]}return l}
function rf(w){let m=w.match(/^\$?([A-Za-z])\$?(\d+)$/);return m?m[1].toUpperCase()+m[2]:null}
function ePr(){let t=K[P++];if(t[0]=='n'||t[0]=='s')return[t[0],t[1]];if(t[0]=='w'){let w=t[1],u=w.toUpperCase();if(u=='TRUE'||u=='FALSE')return['b',u=='TRUE'];let r=rf(w);if(r){if(op()==':'){P++;return['g',r,rf(K[P++][1])]}return['r',r]}if(op()=='('){P++;let a=[];while(op()!=')'){a.push(e(1));if(op()==',')P++}P++;return['f',u,a]}return['e','#NAME?']}if(t[1]=='('){let l=e(1);P++;return l}return['e','#VALUE!']}
let cell;
function ev(n){let t=n[0];if('nsb'.includes(t))return n[1];if(t=='e')throw E(n[1]);if(t=='r')return cell(n[1]);if(t=='g')throw E('#VALUE!');if(t=='u'){let v=ev(n[2]);if(n[1]=='+')return v;let r=-toN(v);if(!isFinite(r))throw E('#NUM!');return r}if(t=='p'){let r=toN(ev(n[1]))/100;if(!isFinite(r))throw E('#NUM!');return r}if(t=='o')return bin(n[1],ev(n[2]),ev(n[3]));return fn(n[1],n[2])}
function bin(o,a,b){if(o=='&')return toT(a)+toT(b);if(PR[o]==1){let c=cmp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}let x=toN(a),y=toN(b);if(o!='^'){if(o=='/'&&y==0)throw E('#DIV/0!');let r={'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o];if(!isFinite(r))throw E('#NUM!');return r}if(x==0){if(y==0)throw E('#NUM!');if(y<0)throw E('#DIV/0!')}let r=Math.pow(x,y);if(!isFinite(r))throw E('#NUM!');return r}
function rc(r){return[+r.slice(1),r.charCodeAt(0)-65]}
function rect(n){if(n[0]!='r'&&n[0]!='g')return null;let a=rc(n[1]),b=n[2]?rc(n[2]):a;return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
function QR(n){let q=rect(n);if(!q)throw E('#VALUE!');return q}
function RC(n){let q=rect(n);if(!q)return null;let L=[];for(let r=q[0];r<=q[2];r++)for(let c=q[1];c<=q[3];c++)L.push(String.fromCharCode(65+c)+r);return L}
function refsOf(n,o){let t=n[0];if(t=='r'||t=='g'){for(let x of RC(n))o.push(x);return}let c=t=='f'?n[2]:t=='o'?[n[2],n[3]]:t=='u'?[n[2]]:t=='p'?[n[1]]:[];for(let a of c)refsOf(a,o)}
function lk(t,v,L){let f=-1;for(let i=0;i<L.length;i++){let c=L[i];if(typeof c!=typeof v)continue;let d=cmp(c,v);if(!t){if(!d)return i}else{if(d*(t>0?1:-1)>0)break;f=i}}return f}
function agg(A,k){let s=0,c=0,a=1/0,b=-1/0,t='';
for(let x of A){let R=x[0]=='r'||x[0]=='g',vs;
if(R)vs=RC(x).map(k==4?get:cell);
else{let v;try{v=ev(x)}catch(e){if(k==4)continue;throw e}vs=[v]}
for(let v of vs){
if(k==4){if(typeof v=='number')c++;else if(!R&&typeof v=='boolean')c++;else if(!R&&typeof v=='string'){try{toN(v);c++}catch(e){}}continue}
if(k==5){t+=toT(v);continue}
let n=R?(typeof v=='number'?v:NaN):toN(v);if(!isNaN(n)){s+=n;c++;if(n<a)a=n;if(n>b)b=n}}}
if(k==5)return t;if(k==4)return c;if(!k){if(!isFinite(s))throw E('#NUM!');return s}if(k==1){if(!c)throw E('#DIV/0!');let r=s/c;if(!isFinite(r))throw E('#NUM!');return r}return c?(k==2?a:b):0}
function ia(v){return Math.trunc(toN(v))}
function A1(r,c){return String.fromCharCode(65+c)+r}
const D0=Date.UTC(1899,11,30);
function fn(n,A){
if(!A.length)throw E('#VALUE!');
if(n=='IF'){if(A.length<2||A.length>3)throw E('#VALUE!');return toB(ev(A[0]))?ev(A[1]):A.length==3?ev(A[2]):false}
if(n=='SUM')return agg(A,0);
if(n=='AVERAGE')return agg(A,1);
if(n=='MIN')return agg(A,2);
if(n=='MAX')return agg(A,3);
if(n=='COUNT')return agg(A,4);
if(n=='CONCAT')return agg(A,5);
if(n=='LEFT'||n=='RIGHT'||n=='LEN'){if(A.length>2||(n=='LEN'&&A.length!=1))throw E('#VALUE!');let s=toT(ev(A[0]));if(n=='LEN')return s.length;let m=1;if(A.length==2)m=ia(ev(A[1]));if(m<0)throw E('#VALUE!');return n=='LEFT'?s.slice(0,m):m?s.slice(-m):''}
if(n=='DATE'){if(A.length!=3)throw E('#VALUE!');let y=ia(ev(A[0])),mo=ia(ev(A[1])),d=ia(ev(A[2]));if(y<1900||y>9999)throw E('#NUM!');let s=(Date.UTC(y,mo-1,d)-D0)/864e5;if(s<61||s>2958465)throw E('#NUM!');return s}
if(n=='YEAR'||n=='MONTH'||n=='DAY'){if(A.length!=1)throw E('#VALUE!');let s=Math.floor(toN(ev(A[0])));if(s<61||s>2958465)throw E('#NUM!');let d=new Date(D0+s*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
if(n=='VLOOKUP'){if(A.length<3||A.length>4)throw E('#VALUE!');let v=ev(A[0]);if(v===null)throw E('#N/A');let q=QR(A[1]);let c=ia(ev(A[2])),ap=true;if(A.length==4)ap=toB(ev(A[3]));if(c<1)throw E('#VALUE!');if(c>q[3]-q[1]+1)throw E('#REF!');let L=[];for(let r=q[0];r<=q[2];r++)L.push(get(A1(r,q[1])));let i=lk(ap?1:0,v,L);if(i<0)throw E('#N/A');let w=get(A1(q[0]+i,q[1]+c-1));if(isE(w))throw w;return w}
if(n=='INDEX'){if(A.length<2||A.length>3)throw E('#VALUE!');let q=QR(A[0]);let h=q[2]-q[0]+1,w=q[3]-q[1]+1,rw,cl;let a=ia(ev(A[1]));if(A.length==2){if(h==1&&w>1){cl=a;rw=1}else{rw=a;cl=1}}else{rw=a;cl=ia(ev(A[2]))}if(rw<1||cl<1)throw E('#VALUE!');if(rw>h||cl>w)throw E('#REF!');let z=get(A1(q[0]+rw-1,q[1]+cl-1));if(isE(z))throw z;return z}
if(n=='MATCH'){if(A.length<2||A.length>3)throw E('#VALUE!');let v=ev(A[0]);if(v===null)throw E('#N/A');let q=QR(A[1]);if(q[2]>q[0]&&q[3]>q[1])throw E('#N/A');let ty=1;if(A.length==3){let t=ia(ev(A[2]));ty=t>0?1:t<0?-1:0}let i=lk(ty,v,RC(A[1]).map(get));if(i<0)throw E('#N/A');return i+1}
throw E('#NAME?')}
let C={},F={},V={},CY=new Set();
function get(r){try{return cell(r)}catch(e){return e}}
cell=r=>{if(r in V){let v=V[r];if(isE(v))throw v;return v}let c=C[r];if(!c)return null;if(!c.f)return V[r]=c.v;let v;try{v=ev(c.a)}catch(e){v=e}V[r]=v;if(isE(v))throw v;return v};
function onCyc(r,t,s){if(r==t)return 1;if(s.has(r))return 0;s.add(r);for(let x of F[r]){if(F[x]&&onCyc(x,t,s))return 1}return 0}
for(let id of D(I).sort()){
C={};F={};V={};CY=new Set();
for(let l of R(`${I}/${id}/workbook.txt`,'utf8').split('\n')){let[t,c]=l.split('\t');if(!c)continue;if(c[0]=='='){K=T(c.slice(1));P=0;let a=e(1);refsOf(a,F[t]=[]);C[t]={f:1,a}}else C[t]={v:c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}}
for(let r in F)for(let x of F[r])if(F[x]&&onCyc(x,r,new Set())){CY.add(r);break}
for(let r of CY)V[r]=E('#CIRC!');
let o=[];
for(let r in F){let v=get(r);o.push(r+'\t'+(v===null?'0':isE(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v+''))}
M(`${O}/${id}`,{recursive:true});
W(`${O}/${id}/values.txt`,o.length?o.join('\n')+'\n':'')}
