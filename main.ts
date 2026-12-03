import*as S from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>v&&typeof v=='object';
const X=c=>{throw E(c)}
function toN(v){if(typeof v!='string')return typeof v=='number'?v:+v;let m=v.trim().match(/^([+-]?(?:\d*\.?\d+)(?:[eE][+-]?\d+)?)(%?)$/);if(!m)X('#VALUE!');let n=+m[1];return m[2]?n/100:n}
function toT(v){return typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+''}
function toB(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;v=v.toLowerCase();return v=='true'?true:v=='false'?false:X('#VALUE!')}
function z(v,o){return v===null?({number:0,string:''}[typeof o]??false):v}
function cmp(a,b){a=z(a,b);b=z(b,a);let x=({number:0,string:1})[typeof a]??2,y=({number:0,string:1})[typeof b]??2;if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function T(s){let t=[],m,r=/("[^"]*(?:""[^"]*)*")|(\d*\.?\d+)|(\$?[A-Za-z]+\$?\d*)|(<=|>=|<>|\S)/g;while((m=r.exec(s))){t.push(m[1]?['s',m[1].slice(1,-1).replace(/""/g,'"')]:m[2]?['n',+m[2]]:m[3]?['w',m[3]]:['o',m[4]])}return t}
let K=[],P=0;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const op=()=>K[P]&&K[P][0]=='o'?K[P][1]:0
function e(m){let l=eUn();for(;;){let o=op(),p=PR[o];if(!p||p<m)break;P++;l=['o',o,l,e(p+1)]}return l}
function eUn(){if('+-'.includes(op())){let o=op();P++;return['u',o,eUn()]}return ePf()}
function ePf(){let l=ePr();while(op()=='%'){P++;l=['p',l]}return l}
function rf(w){let m=w.match(/^\$?([A-Za-z])\$?(\d+)$/);return m?m[1].toUpperCase()+m[2]:null}
function ePr(){let t=K[P++];if(t[0]=='n'||t[0]=='s')return[t[0],t[1]];if(t[0]=='w'){let w=t[1],u=w.toUpperCase();if(u=='TRUE'||u=='FALSE')return['b',u=='TRUE'];let r=rf(w);if(r){if(op()==':'){P++;return['g',r,rf(K[P++][1])]}return['r',r]}if(op()=='('){P++;let a=[];while(op()!=')'){a.push(e(1));if(op()==',')P++}P++;return['f',u,a]}return['e','#NAME?']}if(t[1]=='('){let l=e(1);P++;return l}return['e','#VALUE!']}
let cell;
function ev(n){let t=n[0];if('nsb'.includes(t))return n[1];if(t=='e')X(n[1]);if(t=='r')return cell(n[1]);if(t=='g')X('#VALUE!');if(t=='u'){let v=ev(n[2]);if(n[1]=='+')return v;let r=-toN(v);if(!isFinite(r))X('#NUM!');return r}if(t=='p'){let r=toN(ev(n[1]))/100;if(!isFinite(r))X('#NUM!');return r}if(t=='o')return bin(n[1],ev(n[2]),ev(n[3]));return fn(n[1],n[2])}
function bin(o,a,b){if(o=='&')return toT(a)+toT(b);if(PR[o]==1){let c=cmp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}let x=toN(a),y=toN(b);if(o!='^'){if(o=='/'&&y==0)X('#DIV/0!');let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y;if(!isFinite(r))X('#NUM!');return r}if(x==0){if(y==0)X('#NUM!');if(y<0)X('#DIV/0!')}let r=x**y;if(!isFinite(r))X('#NUM!');return r}
function rc(r){return[+r.slice(1),r.charCodeAt(0)-65]}
function rect(n){if(!'rg'.includes(n[0]))return null;let a=rc(n[1]),b=n[2]?rc(n[2]):a;return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
function QR(n){let q=rect(n);if(!q)X('#VALUE!');return q}
function RC(n){let q=rect(n);if(!q)return null;let L=[];for(let r=q[0];r<=q[2];r++)for(let c=q[1];c<=q[3];c++)L.push(A1(r,c));return L}
function refsOf(n,o){let t=n[0];if(t=='r'||t=='g'){for(let x of RC(n))o.push(x);return}let c=t=='f'?n[2]:t=='o'?[n[2],n[3]]:t=='u'?[n[2]]:t=='p'?[n[1]]:[];for(let a of c)refsOf(a,o)}
function lk(t,v,L){if(!t)return L.findIndex(c=>!cmp(c,v));let f=-1;for(let i=0;i<L.length;i++){let d=cmp(L[i],v);if(d*(t>0?1:-1)>0)break;f=i}return f}
function agg(A,k){let s=0,c=0,a=1/0,b=-1/0,t='';
for(let x of A){let R=x[0]=='r'||x[0]=='g',vs=R?RC(x).map(k==4?get:cell):(()=>{try{return[ev(x)]}catch(e){if(k==4)return[];throw e}})();
for(let v of vs){
if(k==4){if(typeof v=='number')c++;else if(!R&&typeof v=='boolean')c++;else if(!R&&typeof v=='string'){try{toN(v);c++}catch(e){}}continue}
if(k==5){t+=toT(v);continue}
let n=R?(typeof v=='number'?v:NaN):toN(v);if(!isNaN(n)){s+=n;c++;if(n<a)a=n;if(n>b)b=n}}}
if(k==5)return t;if(k==4)return c;if(!k){if(!isFinite(s))X('#NUM!');return s}if(k==1){if(!c)X('#DIV/0!');let r=s/c;if(!isFinite(r))X('#NUM!');return r}return c?(k==2?a:b):0}
function ia(v){return Math.trunc(toN(v))}
function A1(r,c){return String.fromCharCode(65+c)+r}
const D0=Date.UTC(1899,11,30);
const AG={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4,CONCAT:5};
const R6=s=>{if(s<61||s>2958465)X('#NUM!')};
function fn(n,A){
if(!A.length)X('#VALUE!');
if(n=='IF'){if(A.length<2||A.length>3)X('#VALUE!');return toB(ev(A[0]))?ev(A[1]):A.length==3?ev(A[2]):false}
if(AG[n]!==undefined)return agg(A,AG[n]);
if(n=='LEFT'||n=='RIGHT'||n=='LEN'){if(A.length>2||(n=='LEN'&&A.length!=1))X('#VALUE!');let s=toT(ev(A[0]));if(n=='LEN')return s.length;let m=A.length==2?ia(ev(A[1])):1;if(m<0)X('#VALUE!');return n=='LEFT'?s.slice(0,m):m?s.slice(-m):''}
if(n=='DATE'){if(A.length!=3)X('#VALUE!');let y=ia(ev(A[0])),mo=ia(ev(A[1])),d=ia(ev(A[2]));if(y<1900||y>9999)X('#NUM!');let s=(Date.UTC(y,mo-1,d)-D0)/864e5;R6(s);return s}
if(n=='YEAR'||n=='MONTH'||n=='DAY'){if(A.length!=1)X('#VALUE!');let s=Math.floor(toN(ev(A[0])));R6(s);let d=new Date(D0+s*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
if(n=='VLOOKUP'){if(A.length<3||A.length>4)X('#VALUE!');let v=ev(A[0]);if(v===null)X('#N/A');let q=QR(A[1]);let c=ia(ev(A[2])),ap=A.length==4?toB(ev(A[3])):true;if(c<1)X('#VALUE!');if(c>q[3]-q[1]+1)X('#REF!');let L=RC(['g',A1(q[0],q[1]),A1(q[2],q[1])]).map(get);let i=lk(ap?1:0,v,L);if(i<0)X('#N/A');let w=get(A1(q[0]+i,q[1]+c-1));if(isE(w))throw w;return w}
if(n=='INDEX'){if(A.length<2||A.length>3)X('#VALUE!');let q=QR(A[0]);let h=q[2]-q[0]+1,w=q[3]-q[1]+1;let rw=ia(ev(A[1])),cl=A.length==2?(h==1&&w>1?rw:1):ia(ev(A[2]));if(A.length==2&&h==1&&w>1)rw=1;if(rw<1||cl<1)X('#VALUE!');if(rw>h||cl>w)X('#REF!');let z=get(A1(q[0]+rw-1,q[1]+cl-1));if(isE(z))throw z;return z}
if(n=='MATCH'){if(A.length<2||A.length>3)X('#VALUE!');let v=ev(A[0]);if(v===null)X('#N/A');let q=QR(A[1]);if(q[2]>q[0]&&q[3]>q[1])X('#N/A');let t=A.length==3?ia(ev(A[2])):1,ty=t>0?1:t<0?-1:0;let i=lk(ty,v,RC(A[1]).map(get));if(i<0)X('#N/A');return i+1}
X('#NAME?')}
let C={},F={},V={},CY=new Set();
function get(r){try{return cell(r)}catch(e){return e}}
cell=r=>{if(r in V){let v=V[r];if(isE(v))throw v;return v}let c=C[r];if(!c)return null;if(!c.f)return V[r]=c.v;let v;try{v=ev(c.a)}catch(e){v=e}V[r]=v;if(isE(v))throw v;return v};
function onCyc(r,t,s){if(r==t)return 1;if(s.has(r))return 0;s.add(r);return F[r].some(x=>F[x]&&onCyc(x,t,s))?1:0}
for(let id of S.readdirSync(I).sort()){
C={};F={};V={};CY=new Set();
for(let l of S.readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n')){let[t,c]=l.split('\t');if(!c)continue;if(c[0]=='='){K=T(c.slice(1));P=0;let a=e(1);refsOf(a,F[t]=[]);C[t]={f:1,a}}else C[t]={v:c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c}}
for(let r in F)for(let x of F[r])if(F[x]&&onCyc(x,r,new Set())){CY.add(r);break}
for(let r of CY)V[r]=E('#CIRC!');
let o=[];
for(let r in F){let v=get(r);o.push(r+'\t'+(v===null?'0':isE(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v))}
S.mkdirSync(`${O}/${id}`,{recursive:true});
S.writeFileSync(`${O}/${id}/values.txt`,o.length?o.join('\n')+'\n':'')}
