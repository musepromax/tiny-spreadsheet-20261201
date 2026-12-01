import fs from'node:fs';
const V={e:'#VALUE!'},N={e:'#NUM!'},D={e:'#DIV/0!'},R={e:'#REF!'},NA={e:'#N/A'},NM={e:'#NAME?'},CI={e:'#CIRC!'};
const fin=x=>isFinite(x)?x:N,isn=v=>typeof v=='number',iss=v=>typeof v=='string',isb=v=>typeof v=='boolean',mn=Math.min,mx=Math.max;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const TF=[v=>+v,v=>v.slice(1,-1).replaceAll('""','"'),v=>v.replaceAll('$',''),v=>v.toUpperCase(),v=>v];
function tk(s){const o=[];let a=0;while(1){TR.lastIndex=a;const m=TR.exec(s);if(!m)break;a=TR.lastIndex;
let k=0;while(!m[++k]);o.push([k-1,TF[k-1](m[k])])}return o}
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=tk(s);let i=0;const Sg=[],Rg=[],O=v=>t[i]&&t[i][0]==4&&t[i][1]==v,X=()=>{if(!O(')'))throw 0;i++};
const B=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][1])){a=[7,t[i++][1],a,n()]}return a};
const P=()=>{let x=t[i++];if(!x)throw 0;if(x[0]<2)return[0,x[1]];
if(x[0]==2){let p=x[1].split(':'),a=co(p[0]);if(!p[1])return Sg[Sg.push([1,a[0],a[1]])-1];let q=co(p[1]);return Rg[Rg.push([2,mn(a[0],q[0]),mn(a[1],q[1]),mx(a[0],q[0]),mx(a[1],q[1])])-1]}
if(x[0]==3){if(O('(')){i++;let A=[];if(!O(')'))do{A.push(C())}while(O(',')&&i++);X();return[6,x[1],A]}return x[1]=='TRUE'||x[1]=='FALSE'?[0,x[1]=='TRUE']:[3,x[1]]}
const e=C();X();return e};
const U=()=>O('-')||O('+')?[4,t[i++][1],U()]:P(),Q=()=>{let a=U();while(O('%')){i++;a=[5,a]}return a};
const C=B(B(B(B(B(Q,'^'),'*/'),'+-'),'&'),'<><=>=');
const r=C();if(t[i])throw 0;return[r,Sg,Rg]}
const cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const EP=Date.UTC(1899,11,30);
function S(cl){const at={};
const fs2=[];for(const c of cl){const f=c.content[0]=='=';c.f=f;c.a=f?ps(c.content.slice(1)):null;if(!f)c.v=cf(c.content);at[c.r*32+c.c]=c;if(f)fs2.push(c)}
for(const f of fs2){f.dp=[];
for(const s of f.a[1]){const g=at[s[2]*32+s[1]];if(g&&g.f)f.dp.push(g)}
for(const q of f.a[2])for(const g of fs2)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])f.dp.push(g)}
const cyc=(f,s=[f],t=f)=>{for(const w of f.dp)if(w===t||!s.includes(w)&&s.push(w)&&cyc(w,s,t))return 1;return 0};
for(const f of fs2)if(cyc(f))f.ci=1;
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=(v,m=NT.exec(v))=>isn(v)?v:v==null?0:v?.e?v:isb(v)?v?1:0:m?m[4]?+m[1]/100:+m[1]:V;
const toT=v=>iss(v)?v:v==null?'':v?.e?v:isb(v)?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const toB=v=>isb(v)?v:v?.e?v:v==null?!1:isn(v)?v!==0:/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:V;
const rk=v=>isn(v)?0:iss(v)?1:2;
function ord(a,b){a??=isn(b)?0:iss(b)?'':!1;b??=isn(a)?0:iss(a)?'':!1;
const r=rk(a),s=rk(b);if(r!=s)return r<s?-1:1;if(r==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.ci)return CI;return x.v==undefined?x.v=ev(x.a[0])??0:x.v};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nums=A=>{const o=[];const ph=v=>{if(v?.e)throw v;if(isn(v))o.push(v)};for(const a of A){const q=rc(a);for(const v of q?cs(q):[toN(ev(a))])ph(v)}return o};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x==null||x?.e||rk(x)!=rk(v))continue;const o=ord(x,v);
if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const W=(f,l,h)=>A=>A.length>=l&&A.length<=h?f(A):V;
const wn=a=>{const v=toN(ev(a));if(v?.e)throw v;return Math.trunc(v)};
function sd(A,l){const t=toT(ev(A[0]));if(t?.e)return t;const n=A.length==2?wn(A[1]):1;if(n<0)return V;return l?t.slice(0,n):t.slice(t.length-n)}
function pt(A,k){const n=wn(A[0]);if(n<61||n>2958465)return N;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const g0=A=>{const v=ev(A[0]);if(v?.e)return v;if(v==null)return NA;const q=rc(A[1]);return q?[v,q]:V};
const F={__proto__:null,
SUM:A=>fin(nums(A).reduce((s,v)=>s+v,0)),
AVERAGE:A=>{const x=nums(A);return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D},
MIN:A=>{const x=nums(A);return x.reduce((m,v)=>v<m?v:m,1/0)||0},
MAX:A=>{const x=nums(A);return x.reduce((m,v)=>v>m?v:m,-1/0)||0},
COUNT:A=>{let n=0;for(const a of A){const q=rc(a);if(q)for(const v of cs(q))n+=isn(v);else{const v=ev(a);n+=isn(v)||isb(v)||iss(v)&&NT.test(v)}}return n},
IF:W(A=>{const c=toB(ev(A[0]));if(c?.e)return c;return c?ev(A[1]):A.length==3?ev(A[2]):!1},2,3),
VLOOKUP:W(A=>{const g=g0(A);if(g?.e)return g;const[v,q]=g;const col=wn(A[2]);const ap=A.length==4?toB(ev(A[3])):!0;if(ap?.e)return ap;
if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return NA;return cv(q[1]+col-1,q[2]+k)},3,4),
INDEX:W(A=>{const q=rc(A[0]);if(!q)return V;let row=wn(A[1]);let col=1;
if(A.length==3)col=wn(A[2]);else if(q[2]==q[4]&&q[3]>q[1])col=row,row=1;
if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;return cv(q[1]+col-1,q[2]+row-1)},2,3),
MATCH:W(A=>{const g=g0(A);if(g?.e)return g;const[v,q]=g;let t=1;
if(A.length==3)t=Math.sign(wn(A[2]));if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},2,3),
CONCAT:A=>{let s='';for(const a of A){const q=rc(a);for(const v of q?cs(q):[ev(a)]){const t=toT(v);if(t?.e)return t;s+=t}}return s},
LEFT:W(A=>sd(A,1),1,2),RIGHT:W(A=>sd(A,0),1,2),
LEN:W(A=>{const t=toT(ev(A[0]));return t?.e?t:t.length},1,1),
DATE:W(A=>{const[y,m,d]=A.map(wn);if(y<1900||y>9999)return N;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s<61||s>2958465?N:s},3,3),
YEAR:W(A=>pt(A,0),1,1),MONTH:W(A=>pt(A,1),1,1),DAY:W(A=>pt(A,2),1,1)};
function ev(n){if(n[0]<2)return n[0]?cv(n[1],n[2]):n[1];switch(n[0]){case 2:return V;case 3:return NM;
case 4:{const v=ev(n[2]),x=toN(v);return n[1]=='+'?v:x?.e?x:-x||0}
case 5:{const x=toN(ev(n[1]));return x?.e?x:x/100}
case 6:try{return F[n[1]]?F[n[1]](n[2]):NM}catch(e){return e}
case 7:{const op=n[1],a=ev(n[2]),b=ev(n[3]);if(op=='&')return((s,t)=>s?.e?s:t?.e?t:s+t)(toT(a),toT(b))
if('<><=>='.includes(op)){if(a?.e)return a;if(b?.e)return b;const o=ord(a,b);
return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=toN(a),y=toN(b);if(x?.e)return x;if(y?.e)return y;
if(op!=='^')return op=='/'?(y==0?D:fin(x/y)):fin({'+':x+y,'-':x-y,'*':x*y}[op]);
if(x==0)return y==0?N:y<0?D:0;const p=x**y;return p!=p?N:fin(p)}}throw 0}
return[cv,fs2]}
const fm=v=>v?.e??(isb(v)?v?'TRUE':'FALSE':iss(v)?JSON.stringify(v):''+v);
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I)){const cs=[];for(const l of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;
const q=l.indexOf('\t'),h=l.slice(0,q),[c0,r0]=co(h);cs.push({ref:h,c:c0,r:r0,content:l.slice(q+1)})}
const[v,fl]=S(cs);fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',fl.map(x=>x.ref+'\t'+fm(v(x.c,x.r))+'\n').join(''))}
