# 3D 絲帶：python ribbon.py <輸出資料夾>
# 每個檔左半係明暗、右半係反光(灰階)，app.js 喺瀏覽器上色
import sys,numpy as np
from PIL import Image,ImageFilter
out=sys.argv[1];SS=2;K=2.4*SS;X0,X1,Y0,Y1=-160,160,-95,225
W,H=int((X1-X0)*K),int((Y1-Y0)*K)
Z=SH=SP=CO=None;MAT='satin'
def clear():
    global Z,SH,SP,CO
    Z=np.full(W*H,-1e9);SH=np.zeros(W*H);SP=np.zeros(W*H);CO=np.ones(W*H)
nrm=lambda a:a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
L=nrm(np.array([-.45,-.75,.62]));V=np.array([0,0,1.]);HV=nrm(L+V)
def bump(u,v,seed,le):
    r=np.random.default_rng(seed);o=0
    for _ in range(7):
        o=o+r.uniform(.3,1)*np.sin(u*le*r.uniform(.02,.07)+v*r.uniform(-2.2,2.2)+r.uniform(0,6.3))
    return o/7
def put(P,sh,sp,al,ok,lift):
    x=((P[...,0]-X0)*K).astype(int);y=((P[...,1]-Y0)*K).astype(int);ok=ok&(x>=0)&(x<W)&(y>=0)&(y<H)
    i=(y*W+x)[ok];z=P[...,2][ok]+lift;o=np.argsort(z,kind="stable");i,z=i[o],z[o]
    c=np.zeros(W*H);c[i]=al[ok][o];CO[:]=CO*(1-c)
    q=z>=Z[i];i=i[q];Z[i]=z[q];SH[i]=sh[ok][o][q];SP[i]=sp[ok][o][q]
def strip(cen,hw,wid,le,seed,gather,cut=None,wr=1.6,lift=0):
    if MAT=="jute":return twine(cen,hw,wid,le,seed,lift)
    nu,nv=int(le*K*1.35),int(2*np.max(hw(np.linspace(0,1,50)))*K*1.35)
    u,v=np.meshgrid(np.linspace(0,1,nu),np.linspace(-1,1,nv),indexing="ij")
    C=cen(u);B=nrm(wid(u));P=C+(v*hw(u))[...,None]*B
    def grads(P):return np.gradient(P,axis=0),np.gradient(P,axis=1)
    a,b=grads(P);N=nrm(np.cross(a,b))
    r=np.random.default_rng(seed);ph=r.uniform(0,6.3,3);g=gather(u)*(1.15 if MAT=="organza" else .8 if MAT in("velvet","rib") else 1)
    f=g*(np.cos(v*7.5+ph[0]+u*2)*.6+np.cos(v*13+ph[1]-u*3)*.3+np.cos(v*4+ph[2])*.4)+wr*bump(u,v,seed+9,le)
    P=P+N*f[...,None];a,b=grads(P);N=nrm(np.cross(a,b));N=np.where(N[...,2:]<0,-N,N);T=nrm(a)
    lam=N@L;nh=np.clip(N@HV,0,1);nv_=np.clip(N[...,2],0,1);th=T@HV
    thr=np.convolve(np.random.default_rng(seed+3).normal(0,1,nv),np.ones(3)/3,"same")[None]*.016
    edge=np.clip((1-np.abs(v))*hw(u)/1.5,0,1);al=np.ones_like(u)
    sh=(np.clip(lam*.62+.38,0,1)+thr)*(.86+.14*edge);sp=.55*np.clip(1-th**2,0,1)**14*nh**5+.35*nh**38
    if MAT=="velvet":      # 絨毛：側面反光，正面深色
        n=np.random.default_rng(seed).normal(0,.035,u.shape)
        sh=np.clip(.16+.34*np.clip(lam,0,1)+.62*(1-nv_)**1.6+n,0,1);sp=.10*(1-nv_)**2
    if MAT=="rib":         # 羅紋：橫向坑紋
        w=np.sin(u*le*2*np.pi/2.3);sh=np.clip(lam*.6+.36,0,1)*(.88+.13*w)*(.8+.2*edge);sp=.07*nh**8*(w>0)
    if MAT=="organza":     # 雪紗：半透明，邊位有線
        e=np.abs(v)>1-1.3/hw(u);al=np.where(e,.92,.40+.35*(1-nv_)+.05*np.sin(u*le*3)*np.sin(v*hw(u)*3))
        sh=np.clip(sh*.6+.42+e*.05,0,1.1);sp=sp*1.1
    put(P,sh,sp,al,np.ones_like(u,bool) if cut is None else cut(u,v),lift)
def twine(cen,hw,wid,le,seed,lift):   # 麻繩：三條扭紋繩
    rg=np.random.default_rng(seed)
    for q in(-.62,.02,.6):
        nu,nv=int(le*K*1.4),40;u,t=np.meshgrid(np.linspace(0,1-abs(q)*.05,nu),np.linspace(0,2*np.pi,nv),indexing="ij")
        B=nrm(wid(u));C=cen(u)+(np.minimum(hw(u),19)*q)[...,None]*B;C[...,1]+=1.6*np.sin(u*le*.05+q*9+seed)
        T=nrm(np.gradient(C,axis=0));B=nrm(B-(np.sum(B*T,-1,keepdims=True))*T);M=np.cross(T,B)
        w=np.sin(u*le*1.15+t*2);N=np.cos(t)[...,None]*B+np.sin(t)[...,None]*M
        P=C+N*(2.5+.45*w+rg.normal(0,.16,u.shape))[...,None]
        sh=np.clip((N@L)*.5+.45,0,1)*(.80+.24*w)+rg.normal(0,.05,u.shape);put(P,np.clip(sh,.03,1.1),0*u,1+0*u,np.ones_like(u,bool),lift)
def vec(x,y,z):x,y,z=np.broadcast_arrays(x,y,z);return np.stack([x,y,z],-1).astype(float)
def loop(s,Ln,Dp,dr,seed,tau=40,rot=0,back=0,wd=22):
    tau=np.radians(tau);ca,sa=np.cos(np.radians(rot)),np.sin(np.radians(rot))
    R=lambda p:np.stack([p[...,0]*ca-p[...,1]*sa*s,p[...,0]*sa*s+p[...,1]*ca,p[...,2]-back],-1)
    def c(u):
        x=Ln*np.sin(np.pi*u)**1.15;d=-Dp*np.sin(2*np.pi*u)*(.55+.45*np.sin(np.pi*u))
        return R(vec(s*x,d*np.sin(tau)-14*np.sin(np.pi*u)+dr*(x/Ln)**2,d*np.cos(tau)))
    strip(c,lambda u:11+wd*sm(np.sin(np.pi*u),.05,.85),lambda u:R(vec(s*.10*np.sin(np.pi*u),np.cos(tau),-np.sin(tau)))+np.array([0,0,back]),Ln*2.5,seed,lambda u:4.6*(1-sm(np.sin(np.pi*u),.0,.8))+.5)
def tail(s,ex,ey,seed,ph=0,wd=14):
    def c(u):return vec(ex*(u**.8)+s*11*np.sin(u*5.6+ph),ey*u,-14+13*np.sin(u*6.2+s+ph))
    def w(u):a=.55*np.sin(u*5+s*.8+ph);return vec(np.cos(a),-.30*s*np.ones_like(u)*(1-.3*u),np.sin(a))
    strip(c,lambda u:9+wd*sm(u,0,.42),w,ey*1.14,seed,lambda u:4.2*(1-sm(u,.05,.6))+.35,cut=lambda u,v:u<1-.115*(1-np.abs(v)),wr=1.9,lift=-20)
def knot(big=1):
    strip(lambda u:vec(-39*np.cos(np.pi*u),1.5*np.sin(np.pi*u),26*np.sin(np.pi*u)-34),lambda u:0*u+15,lambda u:vec(0*u,1,0),100,5,lambda u:0*u+1.3,wr=.8)
    strip(lambda u:vec(1.5*np.sin(u*3),-23*big*np.cos(np.pi*u),30*np.sin(np.pi*u)+8),lambda u:(15+4.5*np.sin(np.pi*u))*big,lambda u:vec(1,.1+0*u,0*u),85,6,lambda u:0*u+2.0,wr=1.1,lift=12)
def classic():
    loop(-1,132,47,10,1);loop(1,126,50,16,2);tail(-1,-84,196,3);tail(1,72,204,4);knot()
def double():
    loop(-1,120,40,4,11,rot=-24,back=26,wd=17);loop(1,122,42,2,12,rot=-22,back=26,wd=17)
    loop(-1,112,44,14,13,rot=10,wd=18);loop(1,116,42,14,14,rot=12,wd=18);tail(-1,-78,180,15);tail(1,86,190,16);tail(1,-12,205,17,1.2,11);knot(1.05)
def long():
    loop(-1,80,36,12,21,wd=13);loop(1,84,34,16,22,wd=13);tail(-1,-46,214,23,0,9);tail(1,38,220,24,.6,9);tail(1,92,196,25,1.7,8);tail(-1,-100,178,26,2.2,8);knot(.8)
def simple():
    tail(-1,-58,118,31,0,11);tail(1,66,108,32,.5,11);knot(1.1)
def gauss(a,r):
    k=np.exp(-.5*(np.arange(-int(3*r),int(3*r)+1)/r)**2);k/=k.sum()
    a=np.apply_along_axis(np.convolve,0,a,k,"same");return np.apply_along_axis(np.convolve,1,a,k,"same")
def job(a):
    global MAT
    st,MAT=a;clear();globals()[st]();A=1-CO.reshape(H,W);on=Z.reshape(H,W)>-1e8;z=np.where(on,Z.reshape(H,W),-70)
    ao=np.ones_like(z);q=.45 if MAT=="organza" else 1
    for r,m in((3*SS,.30),(9*SS,.42)):ao*=1-q*m*np.clip((gauss(z,r)-z)/(16 if r<8*SS else 26),0,1)
    ch=[np.clip(SH.reshape(H,W)*ao/1.2,0,1),np.clip(SP.reshape(H,W)*ao**1.5,0,1)]
    w,h=W//SS,H//SS;dn=lambda c:c[:h*SS,:w*SS].reshape(h,SS,w,SS).mean((1,3));al=dn(A);cov=np.maximum(dn(on*1.),1e-3)
    g=np.hstack([dn(c*on)/cov for c in ch]);g8=(g*255).round().astype("uint8");a8=(np.hstack([al,al])*255).round().astype("uint8")
    Image.fromarray(np.dstack([g8,g8,g8,a8]),"RGBA").save(f"{out}/bow-{st}-{MAT}.webp",quality=82);return st,MAT
if __name__=="__main__":
    from multiprocessing import Pool
    js=[(s,m) for s in("classic","double","long","simple") for m in("satin","velvet","rib","organza","jute")]
    with Pool(4) as p:print(p.map(job,js,chunksize=1),W//SS,H//SS)
