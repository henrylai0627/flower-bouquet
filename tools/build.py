import sys,os,json,numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageChops
from concurrent.futures import ThreadPoolExecutor
out=sys.argv[1]
M1=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]])
M2=np.array([[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.4072456426-.0+.3754,-.8086757660]])
M2[2]=[.0259040371,.7827717662,-.8086757660]
def lab(rgb):
    c=np.where(rgb<=.04045,rgb/12.92,((rgb+.055)/1.055)**2.4);return np.cbrt(c@M1.T)@M2.T
I1,I2=np.linalg.inv(M1),np.linalg.inv(M2)
def rgb(l):
    c=np.clip(((l@I2.T)**3)@I1.T,0,1);return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
def hexlab(h):return lab(np.array([[int(h[i:i+2],16)/255 for i in(1,3,5)]]))[0]
def fit(im,s):
    im=im.crop(im.getchannel("A").point(lambda v:255*(v>30)).getbbox());im.thumbnail((s,s),Image.LANCZOS);return im
def erode(im):   # trim 1px fringe
    im.putalpha(im.getchannel("A").filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.6)));return im
def recolor(im,h,hue,gain):
    a=np.asarray(im,np.float64)/255;L=lab(a[...,:3]);A=a[...,3]>.6
    C=np.hypot(L[...,1],L[...,2]);H=np.arctan2(L[...,2],L[...,1])
    if hue is None: w=np.ones_like(C); 
    elif hue=="low": w=np.clip((.075-C)/.03,0,1)*np.clip((L[...,0]-.45)/.2,0,1)
    else:
        d=np.abs((H-np.radians(hue[0])+np.pi)%(2*np.pi)-np.pi);w=np.clip((np.radians(hue[1])-d)/.2+.5,0,1)
        w=np.where(C<.02,np.clip((L[...,0]-.45)/.15,0,1),w)
    w*=np.clip((L[...,0]-.18)/.12,0,1)
    m=A&(w>.5);Lm=np.median(L[...,0][m]);Cm=max(np.median(C[m]),1e-3);t=hexlab(h);tc=np.hypot(t[1],t[2])
    n=np.empty_like(L);dl=(L[...,0]-Lm)*gain
    if t[0]<.62: dl=np.where(dl>0,dl*.5,dl)  # 深色花：唔好俾高光變灰
    n[...,0]=np.clip(t[0]+dl,0.05,.985)
    # deeper chroma in shadows, softer in highlights
    k=np.clip(1-dl*(.35 if t[0]<.62 else 1.1),.45,1.7)*(np.clip(C/Cm,.55,1.25) if Cm>.03 else 1)
    n[...,1]=t[1]*k;n[...,2]=t[2]*k
    r=rgb(L*(1-w[...,None])+n*w[...,None])
    return Image.fromarray((np.dstack([r,a[...,3]])*255).round().astype("uint8"),"RGBA")
def wipe(im,x0,y0,x1,y1,f=10):   # 抹走一忽(比例座標)，邊位羽化
    w,h=im.size;m=Image.new("L",im.size,255);m.paste(0,(int(x0*w),int(y0*h),int(x1*w),int(y1*h)));m=m.filter(ImageFilter.GaussianBlur(f))
    im.putalpha(ImageChops.multiply(im.getchannel("A"),m));return im
def keep(im,x,y,t=150):          # 只留低 seed 所在嗰一嚿
    w,h=im.size;m=im.getchannel("A").point(lambda v:255*(v>t)).filter(ImageFilter.MinFilter(5));sx,sy=int(x*w),int(y*h)
    ImageDraw.floodfill(m,(sx,sy),128);m=m.point(lambda v:255*(v==128)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1))
    im.putalpha(ImageChops.multiply(im.getchannel("A"),m));return im
def load(k,crop=None):
    im=Image.open(f"cut/{k}.png")
    if k=="daisy": im.putalpha(im.getchannel("A").point(lambda v:min(255,int(v*2.2))))
    if k=="ammi": im.putalpha(im.getchannel("A").point(lambda v:min(255,int(v*1.9))))
    if k=="scabiosa":   # 相入面有隻甲蟲，用另一邊花瓣遮返
        w,h=im.size;b=(int(.53*w),int(.76*h),int(.76*w),int(.93*h));q=im.transpose(Image.FLIP_LEFT_RIGHT).crop(b)
        m=Image.new("L",q.size,0);m.paste(255,(8,8,q.size[0]-8,q.size[1]-8));im.paste(q,b[:2],m.filter(ImageFilter.GaussianBlur(5)))
    if k=="celosia":
        w,h=im.size;m=Image.new("L",im.size,0);ImageDraw.Draw(m).rounded_rectangle((int(.09*w),int(.42*h),int(.478*w),int(1.05*h)),int(.09*w),fill=255)
        im.putalpha(ImageChops.multiply(im.getchannel("A"),m.filter(ImageFilter.GaussianBlur(2))));im=keep(wipe(im,.452,.74,1,1,3),.30,.66)
    if k=="hyacinth":im=wipe(im,.66,0,1,.045,5)
    if k=="snap":im=wipe(im,.60,0,1,.42);im=wipe(im,.86,0,1,1);im=wipe(im,.45,0,.62,.13)
    if k=="fern":im=wipe(im,.79,.50,1,.72,4);im=wipe(im,0,.80,.10,1,4);im=wipe(im,.27,.08,.40,.2,3)
    if k=="gladiolus":
        w,h=im.size;m=Image.new("L",im.size,0);ImageDraw.Draw(m).ellipse((int(.33*w),0,int(1.02*w),int(.34*h)),fill=255);m.paste(255,(0,int(.15*h),w,h));im.putalpha(ImageChops.multiply(im.getchannel("A"),m.filter(ImageFilter.GaussianBlur(4))))
    if k=="hyper":
        a=np.asarray(im,np.float64)/255;L=lab(a[...,:3]);C=np.hypot(L[...,1],L[...,2]);h_=np.degrees(np.arctan2(L[...,2],L[...,1]))
        y=(C>.125)&(h_>78)&(h_<116)&(L[...,0]>.55);m=Image.fromarray((255*~y).astype("uint8")).filter(ImageFilter.MinFilter(9))
        im.putalpha(ImageChops.multiply(im.getchannel("A"),m));im=keep(im,.70,.46)
    if k in("scabiosa","fern","snap"):   # 清走唔連住主體嘅碎屑
        a=im.getchannel("A");m=a.point(lambda v:255*(v>110)).filter(ImageFilter.MaxFilter(5));w,h=im.size;px=m.load()
        y=int(h*.55);x=min((x for x in range(w) if px[x,y]),key=lambda x:abs(x-w*.5));ImageDraw.floodfill(m,(x,y),128)
        im.putalpha(ImageChops.multiply(a,m.point(lambda v:255*(v==128)).filter(ImageFilter.GaussianBlur(1))))
    if crop:w,h=im.size;im=im.crop((int(crop[0]*w),int(crop[1]*h),int(crop[2]*w),int(crop[3]*h)))
    if k=="dusty":im=im.rotate(68,expand=True,resample=Image.BICUBIC)
    if k=="astilbe":im=im.rotate(38,expand=True,resample=Image.BICUBIC)
    if k=="ruscus":im=im.transpose(Image.FLIP_TOP_BOTTOM)
    return erode(fit(im,560 if k in TALL else 460))
TALL={"x-willow","x-olive","x-monstera","x-salal","x-aspidistra","x-tea","x-wheat","x-goldenrod","gladiolus","hyacinth","stock","snap","fern","ivy","wax","eryngium","ammi","astilbe","dusty"}
# id:(source,crop,(hue centre,width) of petals,gain,{variant:hex or None=original})
S={
"rose":("rose",None,None,.85,{"red":"#b3142b","pink":"#f08fae","lilac":None,"white":"#f3ece0","champagne":"#ecc9a4","yellow":"#f4cd4a","orange":"#ee7a3c","burgundy":"#6b1024","hotpink":"#d62f74","blush":"#f6cdd4","coral":"#f0705e","peach":"#f5ae8a","purple":"#7a3f93","blue":"#4a72c4","green":"#c3d19a","latte":"#c9a08a"}),
"gardenrose":("gardenrose",None,(5,42),.8,{"pink":None,"white":"#f4ebe2","peach":"#f4b691","lilac":"#c79ad0","red":"#b01c34","yellow":"#f3cf62","blush":"#f6cfd3"}),
"ranunculus":("ranunculus",None,None,.8,{"red":None,"pink":"#f3a3b8","white":"#f3eadb","yellow":"#f5c63d","orange":"#f08a4b"}),
"gerbera-red":("gerbera_r",None,None,1,{"red":None}),"gerbera-yellow":("gerbera_y",None,None,1,{"yellow":None}),
"gerbera-orange":("gerbera_o",None,None,1,{"orange":None}),"gerbera-pink":("gerbera_p",(0,0,1,.575),None,1,{"pink":None}),
"dahlia":("dahlia",(0,0,1,.86),(0,60),.85,{"pink":None,"burgundy":"#7a1532","white":"#f3e9e2","peach":"#f3ab86"}),
"peony":("peony",(.35,0,1,1),(350,60),.85,{"pink":None,"blush":"#f4bccb","white":"#f5ece6","coral":"#f0806f"}),
"carnation":("carnation",None,None,1.15,{"white":None,"pink":"#ee8fae","red":"#c01c30","champagne":"#eccfae"}),
"tulip":("tulip2",None,None,1.5,{"red":"#c9202c","pink":"#f08fb0","white":"#f2eddf","yellow":"#f5c531","purple":"#7d3f8c"}),
"hydrangea":("hydrangea",None,None,.85,{"blue":None,"pink":"#e79ab8","white":"#eef0e6","purple":"#9a76c0","green":"#bccb8c"}),
"sunflower":("sunflower",None,None,1,{"yellow":None}),
"lily":("lily",None,(55,60),.9,{"orange":None,"white":"#f5efe6","pink":"#ee9db8"}),
"lisianthus":("lisianthus",(.37,0,1,1),"low",1,{"white":None,"pink":"#efa3bb","champagne":"#ecd0ac","green":"#ccd9a2"}),
"lisianthus-purple":("lisianthus3",None,None,1,{"purple":None}),"lisianthus-picotee":("lisianthus2",None,None,1,{"picotee":None}),
"calla":("calla",None,"low",1.1,{"white":None,"pink":"#e98fae","yellow":"#f3c93c","purple":"#6a2a5e"}),
"mum":("mum2",(.06,0,1,1),None,.95,{"peach":None,"white":"#f5f0e6","pink":"#eda0bd","yellow":"#f3c93f","green":"#bfd07a","burgundy":"#7c1a30"}),
"orchid":("orchid",(0,0,1,.965),(342,34),1,{"pink":None,"white":"#f6f1ef","yellow":"#f1d873"}),
"alstroemeria":("alstro",None,(15,36),1,{"pink":None,"white":"#f5ece4","orange":"#ef8a45","purple":"#a86bb5"}),
"protea-pink":("protea",None,None,1,{"pink":None}),
"delphinium":("delph",None,(255,60),1,{"blue":None,"white":"#eef0f3","pink":"#eaa2c0","purple":"#7b5cc0"}),
"daisy-white":("daisy",None,None,1,{"white":None}),
"poppy":("poppy",None,(35,40),1,{"red":None,"pink":"#f3a2ac","yellow":"#f5c94a","white":"#f4eee6"}),
"statice":("statice",None,(300,80),1,{"white":None,"purple":"#7d5bbd","pink":"#e18db4","yellow":"#ecc94b"}),
"anthurium":("anthurium",None,(25,38),.9,{"red":None,"pink":"#ee8fa6","white":"#f3efe8","green":"#b7cd83"}),
"strelitzia-orange":("strelitzia",(.12,0,.93,1),None,1,{"orange":None}),
"gladiolus":("gladiolus",None,(100,24),1,{"yellow":None,"pink":"#ee93ae","white":"#f4f1e8","red":"#c42434"}),
"celosia":("celosia",(.12,.5,.52,1),None,1.1,{"red":None,"pink":"#d94b8a","yellow":"#e9b534","orange":"#e8703a"}),
"hyacinth":("hyacinth",(0,0,1,.80),(265,55),1,{"blue":None,"pink":"#eb8db2","white":"#f1f0f2","purple":"#8455b4"}),
"stock":("stock",(0,.03,.97,.9),(350,50),1,{"pink":None,"white":"#f5f0ec","purple":"#8b5bb8","peach":"#f2b595"}),
"snapdragon":("snap",(0,.12,1,1),(0,60),1,{"pink":None,"white":"#f5f1ea","yellow":"#f3cd4f","red":"#b8283c"}),
"gomphrena":("gomphrena",None,(325,38),1,{"purple":None,"pink":"#ee9cbc","white":"#f3eeea"}),
"scabiosa":("scabiosa",None,(285,60),1,{"blue":None,"white":"#f2f0f3","pink":"#e99fbd"}),
"camellia":("camellia",None,(20,38),1,{"red":None,"pink":"#ef9db2","white":"#f5f0ea"}),
"leucospermum-orange":("leuco",None,None,1,{"orange":None}),
"leucadendron-orange":("leucad",(0,0,.57,1),None,1,{"orange":None}),
"craspedia-yellow":("craspedia",None,None,1,{"yellow":None}),
"cotton-white":("cotton",None,None,1,{"white":None}),
"hypericum-red":("hyper",(.45,.3,1,.80),None,1,{"red":None}),
"lagurus":("bunny",None,None,1,{"cream":None,"pink":"#e2a3ad","brown":"#b98a63"}),
"eryngium-blue":("eryngium",None,None,1,{"blue":None}),
"ammi-white":("ammi",None,None,1,{"white":None}),
"waxflower":("wax",None,(330,50),1,{"purple":None,"white":"#f3eef0","pink":"#ee9dbb"}),
"astilbe":("astilbe",(.2,0,1,.6),(0,65),1,{"pink":None,"white":"#f2ebe2","red":"#a92742"}),
"fern-green":("fern",None,None,1,{"green":None}),
"ivy-green":("ivy",None,None,1,{"green":None}),
"dusty-silver":("dusty",None,None,1,{"silver":None}),
"ruscus-green":("ruscus",None,None,1,{"green":None}),
"willow-silver":("x-willow",None,None,1,{"silver":None}),
"olive-green":("x-olive",None,None,1,{"green":None}),
"monstera-green":("x-monstera",None,None,1,{"green":None}),
"salal-green":("x-salal",None,None,1,{"green":None}),
"aspidistra-green":("x-aspidistra",None,None,1,{"green":None}),
"tea-green":("x-tea",None,None,1,{"green":None}),
"wheat-gold":("x-wheat",None,None,1,{"gold":None}),
"goldenrod-yellow":("x-goldenrod",None,None,1,{"yellow":None}),
"anemone":("anemone",None,(28,40),1.3,{"red":None,"white":"#f1eef0","purple":"#7a55b0","pink":"#ec8fb4"}),
}
def job(k):
    src,crop,hue,g,v=S[k];b=load(src,crop);r=[]
    for c,h in v.items():
        n=k if "-" in k else f"{k}-{c}";im=b if h is None else recolor(b,h,hue,g)
        im.save(f"{out}/{n}.webp",quality=86,method=4);r.append((n,im.size))
    return r
def filler():
    im=Image.open("raw/gyp.jpg").convert("RGB");a=np.asarray(im,np.float64)/255;l=a.max(2)
    al=np.clip((l-.13)/.17,0,1);al[:, :150]=0;al[:470,:330]=0;al[470:680,:290]=0;al[770:,:]*=np.clip((np.arange(1280)-380)/20,0,1)
    c=np.clip(a*1.15+.03,0,1);stem=((c.max(2)<.55)[...,None]);c=np.where(stem,c*np.array([.95,1.35,.85]),c)
    im=Image.fromarray((np.dstack([np.clip(c,0,1),al])*255).astype("uint8"),"RGBA").rotate(62,expand=True,resample=Image.BICUBIC)
    fit(im,560).save(f"{out}/gypsophila-white.webp",quality=88)
    im=Image.open("raw/euca.jpg").convert("RGB");a=np.asarray(im,np.float64)/255;l=a.mean(2);g=a[...,1]-a[...,2]
    k=np.clip(np.maximum((.865-l)/.09,np.minimum((g+.004)/.03,(.95-l)/.05)),0,1)
    m=Image.fromarray((k*255).astype("uint8")).filter(ImageFilter.MedianFilter(5))
    m=m.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(.8))
    al=np.asarray(m,np.float64)/255;al[:120]*=(np.arange(120)/120)[:,None]
    fit(Image.fromarray((np.dstack([np.clip(a**1.25*.95,0,1),al])*255).astype("uint8"),"RGBA"),760).save(f"{out}/eucalyptus-green.webp",quality=88)
filler()
with ThreadPoolExecutor(4) as e:
    for r in e.map(job,S):print(r)
