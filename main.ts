import*as fs from'node:fs';
const E=process.env,K={i:E.MAKEFUN_INPUT_DIR??'/input',o:E.MAKEFUN_OUTPUT_DIR??'/output'};
const validate=r=>/^[A-Z][1-9]\d?\d?$/.test(r);
const[eD,eV,eR,eN,eA,eU,eC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(Symbol);
const e2=v=>typeof v=='symbol',fin=x=>isFinite(x)?x:eU;
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const tok=s=>[...s.matchAll(/(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.])|(\d*\.?\d+)|"((?:[^"]|"")*)"|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/g)].map(m=>m[1]?['r',m[1].replaceAll('$','')]:m[2]?['n',+m[2]]:m[3]?['s',m[3].replaceAll('""','"')]:m[4]?['w',m[4]]:['o',m[5]]);
function parse(src){const ts=tok(src);let p=0;const op=()=>ts[p]?.[0]=='o'?ts[p][1]:null,nx=v=>{if(op()!=v)throw 0;p++},ex=bp=>{let a,o=op();if(o=='-'||o=='+'){p++;const oo=o,u=ex(6);a=()=>bn(oo,0,u())}else{const t=ts[p++];if(!t)throw 0;if(t[0]=='n'||t[0]=='s')a=()=>t[1];if(t[0]=='r'){const q=t[1].split(':'),A=cl(q[0]),B=cl(q[1]||q[0]),Q=[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])],f=()=>q[1]?eV:val(A[0],A[1]);f.q=Q;a=f}if(t[0]=='w'){const w=t[1].toUpperCase();if(op()=='('){p++;const g=[];while(op()!=')'){g.push(ex(0));if(op()!=',')break;p++}nx(')');const f=F[w];a=()=>f?f(g):eN}else a=()=>({TRUE:true,FALSE:false}[w]??eN)}if(t[0]=='o'){const e=ex(0);nx(')');a=e}if(!a)throw 0}while(o=op()){if(o=='%'){p++;const u=a;a=()=>bn('/',u(),100);continue}const b='=<>'.includes(o[0])?1:o=='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o=='^'?5:0;if(!b||b<bp)break;p++;const oo=o,l=a,r=ex(b+1);a=()=>bn(oo,l(),r())}return a},tr=ex(0);if(p<ts.length)throw 0;return tr}
let at={},fm=[];
function sheet(ls){at={};fm=[];for(const l of ls){if(!l)continue;const[s,ct]=l.split('\t');if(!validate(s))continue;const[c,r]=cl(s),f=ct[0]=='=',x={c,r,s};if(f){x.a=parse(ct.slice(1));fm.push(x)}else x.v=ct[0]=="'"?ct.slice(1):{'TRUE':true,'FALSE':false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);at[r<<5|c]=x}}
const NR=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;const n2=v=>typeof v=='number'?v:v===null?0:e2(v)?v:typeof v=='boolean'?+v:(m=NR.exec(v))?+m[1]/(m[2]?100:1):eV;
const t2=v=>typeof v=='string'?v:v===null?'':e2(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const b2=v=>typeof v=='boolean'?v:e2(v)?v:v===null?false:typeof v=='number'?!!v:{'TRUE':true,'FALSE':false}[v=v.toUpperCase()]??eV;
const rk=v=>({number:0,string:1}[typeof v]??2);
const bl=(v,t)=>v===null?({number:0,string:''}[typeof t]??false):v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const wh=v=>e2(v)?v:Math.trunc(v),ac=(a,l,h)=>a.length<l||a.length>h?eV:null,wi=f=>wh(n2(f())),cn=v=>typeof v=='string'?!e2(n2(v))?1:0:v!==null&&typeof v!='symbol'?1:0;
const val=(c,r)=>{const x=at[r<<5|c];if(!x)return null;if(!x.a)return x.v;if(x.v==null){x.v=eC;x.v=x.a()??0}return x.v};
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const ag=(a,k)=>{let s=0,n=0,l=1/0,h=-1/0;const u=v=>{s+=v;n++;l=v<l?v:l;h=v>h?v:h};for(const f of a){const q=f.q;if(q){for(const v of cs(q)){if(e2(v))return v;if(typeof v=='number')u(v)}}else{const v=n2(f());if(e2(v))return v;u(v)}}return k==0?fin(s):k==1?n?fin(s/n):eD:k==2?(n?l:0):n?h:0};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||e2(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}return f};
function sd(a,l){const z=ac(a,1,2);if(z)return z;const t=t2(a[0]());if(e2(t))return t;const n=a[1]?wi(a[1]):1;if(e2(n))return n;if(n<0)return eV;return l?t.slice(0,n):t.slice(-n||1/0)}
function pt(a,k){const z=ac(a,1,1);if(z)return z;const n=n2(a[0]());if(e2(n))return n;if(n<61||n>2958465)return eU;const d=new Date(((n|0)-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT(a){let n=0;for(const f of a){const q=f.q;if(q){for(const v of cs(q))n+=typeof v=='number';continue}n+=cn(f())}return n},
IF(a){const z=ac(a,2,3);if(z)return z;const c=b2(a[0]());if(e2(c))return c;return c?a[1]():a[2]?a[2]():false},
VLOOKUP(a){const z=ac(a,3,4);if(z)return z;const v=a[0]();if(e2(v))return v;if(v===null)return eA;const q=a[1].q;if(!q)return eV;const c=wi(a[2]);if(e2(c))return c;const p=a[3]?b2(a[3]()):true;if(e2(p))return p;if(c<1)return eV;if(c>q[2]-q[0]+1)return eR;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?eA:val(q[0]+c-1,q[1]+k)},
INDEX(a){const z=ac(a,2,3);if(z)return z;const q=a[0].q;if(!q)return eV;let r=wi(a[1]);if(e2(r))return r;let c=1;if(a[2]){c=wi(a[2]);if(e2(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return eR;return val(q[0]+c-1,q[1]+r-1)},
MATCH(a){const z=ac(a,2,3);if(z)return z;const v=a[0]();if(e2(v))return v;if(v===null)return eA;const q=a[1].q;if(!q)return eV;let t=1;if(a[2]){t=wi(a[2]);if(e2(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return eA;const k=lk(v,cs(q),t);return k<0?eA:k+1},
CONCAT(a){let s='';for(const f of a){const q=f.q;for(const v of q?cs(q):[f()]){const t=t2(v);if(e2(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN(a){const z=ac(a,1,1);if(z)return z;const t=t2(a[0]());return e2(t)?t:t.length},
DATE(a){const z=ac(a,3,3);if(z)return z;const[y,m,d]=a.map(wi);for(const v of[y,m,d])if(e2(v))return v;if(y<1900||y>9999)return eU;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:eU},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(o,a,b){if(o=='&'){const s=t2(a),t=t2(b);return e2(s)?s:e2(t)?t:s+t}if('=<>'.includes(o[0])){if(e2(a))return a;if(e2(b))return b;const r=ord(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const x=n2(a),y=n2(b);if(e2(x))return x;if(e2(y))return y;if(o!='/'&&o!='^')return fin(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y?fin(x/y):eD;if(x==0)return y==0?eU:y<0?eD:0;return isNaN(x**y)?eU:fin(x**y)}
const fv=v=>e2(v)?v.description:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v??0);
for(const id of fs.readdirSync(K.i)){const w=fs.readFileSync(K.i+'/'+id+'/workbook.txt','utf8');sheet(w.split('\n'));const d=K.o+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',fm.map(f=>f.s+'\t'+fv(val(f.c,f.r))+'\n').join(''))}
