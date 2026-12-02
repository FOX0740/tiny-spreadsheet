import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',Z={e:'#DIV/0!'},Y={e:'#VALUE!'},X={e:'#REF!'},W={e:'#NAME?'},Q={e:'#N/A'},J={e:'#NUM!'},H={e:'#CIRC!'},F=v=>v&&typeof v=='object';
const n=x=>isFinite(x)?x:J;
const R=/^\s*([+-]?(?:\d*\.?\d+|\d+\.)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!='string')return F(v)?v:+v;const q=R.exec(v);return q?+q[1]/(q[2]?100:1):Y;};
const S=v=>typeof v=='string'?v:v==null?'':F(v)?v:v===true?'TRUE':v===false?'FALSE':+(v.toPrecision(15))+'';
const B=v=>{if(typeof v=='boolean')return v;if(F(v))return v;if(v==null)return false;if(v===+v)return!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??Y;};
const K=v=>v===+v?0:typeof v=='string'?1:2;
const D=[0,'',false];
const U=(a,b)=>{a=a??D[K(b)];b=b??D[K(a)];const x=K(a),y=K(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/g;
function k(s){return[...s.matchAll(TR)].map(m=>{const[,u,v,w,x,y]=m;return u?[0,+u]:v?[1,v.slice(1,-1).replace(/""/g,'"')]:w?[2,w.replace(/\$/g,'')]:x?[3,x.toUpperCase()]:[4,y];});}
const c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function p(s){const t=k(s),rl=[];let i=0;const o=v=>t[i]?.[0]==4&&v.includes(t[i][1]);
const b=(n,l)=>()=>{let a=n();while(o(l))a=['X',t[i++][1],a,n()];return a;};
const r=()=>{const y=t[i++];if(y[0]<2)return['L',y[1]];if(y[0]==2){const A=c(y[1]);let z;if(o(':')){i++;const B=c(t[i++][1]);z=['G',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];}else z=['R',A[0],A[1]];rl.push(z);return z;}if(y[0]==3){if(o('(')){i++;const g=[];while(!o(')')){g.push(m());o(',')&&i++;}i++;return['Z',y[1],g];}const u=y[1];return u=='TRUE'?['L',true]:u=='FALSE'?['L',false]:['N',u];}const e=m();i++;return e;};
const u=()=>{let a;if(o('-')||o('+'))a=['V',t[i++][1],u()];else a=r();while(o('%')){i++;a=['T',a];}return a;};
let m=u;for(const l of['^','*/','+-','&','= <> < > <= >='])m=b(m,l);
const a=m();a.r=rl;return a;}
function sh(l){
const at={},fs=[];
for(const[c,r,t]of l){const f=t[0]=='=';const y={c,r,f,a:f?p(t.slice(1)):0,v:f?null:t[0]=="'"?t.slice(1):({'TRUE':true,'FALSE':false}[t]??(/^-?\d+(\.\d+)?$/.test(t)?+t:t))};at[r*32+c]=y;if(f)fs.push(y);}
for(const x of fs){const o=new Set();for(const n of x.a.r){if(n[0]=='R'){const g=at[n[2]*32+n[1]];if(g?.f)o.add(g);}else for(const g of fs)if(!(g.c<n[1]||g.c>n[3]||g.r<n[2]||g.r>n[4]))o.add(g);}x.d=o;}
const ci=new Set();
const cy=(s,x,seen)=>{for(const w of x.d){if(w===s)return true;if(!seen.has(w)&&seen.add(w)&&cy(s,w,seen))return true;}return false;};
for(const s of fs)if(cy(s,s,new Set([s])))ci.add(s);
const cvl=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f||ci.has(x))return x.f?H:x.v;if(x.v==null&&(x.v=ev(x.a))==null)x.v=0;return x.v;};
const rc=n=>n[0]=='R'?['G',n[1],n[2],n[1],n[2]]:n[0]=='G'?n:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cvl(c,r));return o;};
const wn=a=>{const v=N(ev(a));return F(v)?v:Math.trunc(v);};
const g=(a,x,y)=>a.length<x||a.length>y;
const nums=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?cs(q):[N(ev(x))]){if(F(v))return v;if(v===+v)o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||F(x)||K(x)!=K(v))continue;const o=U(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const sd=(a,l)=>{if(g(a,1,2))return Y;const t=S(ev(a[0])),q=a[1]?wn(a[1]):1;if(F(t))return t;if(F(q))return q;if(q<0)return Y;return l?t.slice(0,q):t.slice(-q||1e9);};
const pt=(a,k)=>{if(g(a,1,1))return Y;let q=N(ev(a[0]));if(F(q))return q;q=Math.floor(q);if(q<61||q>2958465)return J;const d=new Date((q-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const FN={
SUM:a=>{const x=nums(a);return x.e?x:n(x.reduce((s,v)=>s+v,0));},
AVERAGE:a=>{const x=nums(a);if(x.e)return x;if(!x.length)return Z;return n(x.reduce((s,v)=>s+v,0)/x.length);},
MIN:a=>{const x=nums(a);return x.e?x:x.length?Math.min(...x):0;},
MAX:a=>{const x=nums(a);return x.e?x:x.length?Math.max(...x):0;},
COUNT:a=>{let q=0;for(const x of a){const r=rc(x);if(r){q+=cs(r).filter(v=>v===+v).length;continue;}const v=ev(x);if(v===+v||typeof v=='boolean')q++;else if(v!=null&&!F(v)&&!F(N(v)))q++;}return q;},
IF:a=>{if(g(a,2,3))return Y;const c=B(ev(a[0]));return F(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{if(g(a,3,4))return Y;const v=ev(a[0]),q=rc(a[1]);if(F(v))return v;if(v==null)return Q;if(!q)return Y;const col=wn(a[2]),ap=a[3]?B(ev(a[3])):true;if(F(col))return col;if(F(ap))return ap;if(col<1)return Y;if(col>q[3]-q[1]+1)return X;const k=lk(v,cs(['G',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return Q;return cvl(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(g(a,2,3))return Y;let q=rc(a[0]),r=wn(a[1]),c=a[2]?wn(a[2]):1;if(!q)return Y;if(F(r))return r;if(F(c))return c;if(!a[2]&&q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)return Y;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return X;return cvl(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(g(a,2,3))return Y;const v=ev(a[0]),q=rc(a[1]);if(F(v))return v;if(v==null)return Q;if(!q)return Y;let t=a[2]?wn(a[2]):1;if(F(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return Q;const k=lk(v,cs(q),t);return k<0?Q:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=S(v);if(F(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(g(a,1,1))return Y;const t=S(ev(a[0]));return F(t)?t:t.length;},
DATE:a=>{if(g(a,3,3))return Y;const[y,m,d]=a.map(wn);for(const v of[y,m,d])if(F(v))return v;if(y<1900||y>9999)return J;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:J;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(t){const k=t[0];
if(k<'S')return k=='L'?t[1]:k=='R'?cvl(t[1],t[2]):k=='G'?Y:W;
if(k=='V'){const v=ev(t[2]);if(t[1]=='+')return v;const x=N(v);return F(x)?x:-x;}
if(k=='T'){const x=N(ev(t[1]));return F(x)?x:x/100;}
if(k=='Z'){const q=FN[t[1]];return q?q(t[2]):W;}
const op=t[1],a=ev(t[2]),b=ev(t[3]);
if(op=='&'){const s=S(a),u=S(b);return F(s)?s:F(u)?u:s+u;}
if('=<>'.includes(op[0])){if(F(a))return a;if(F(b))return b;const o=U(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a),y=N(b);if(F(x))return x;if(F(y))return y;
return{'+':n(x+y),'-':n(x-y),'*':n(x*y),'/':y==0?Z:n(x/y),'^':x==0?(y==0?J:y<0?Z:0):(x**y)!==(x**y)?J:n(x**y)}[op];}
return cvl;
}
const fv=v=>F(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
for(const id of fs.readdirSync(I).sort()){
const ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(Boolean);
const cells=[],fm=[];
for(const ln of ls){const[rf,ct]=ln.split('\t');cells.push([...c(rf),ct]);if(ct[0]=='=')fm.push(rf);}
const s=sh(cells),d=O+'/'+id;
fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/values.txt',fm.map(r=>r+'\t'+fv(s(...c(r)))+'\n').join(''));
}
