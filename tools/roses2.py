# Juliet / Patience / Keira / Miranda（Flickr CC 相）：照輪廓剪出單朵 → gardenrose-*.webp
import sys,numpy as np
from PIL import Image,ImageChops,ImageDraw,ImageFilter
out=sys.argv[1]
def t(s,ox,oy,L):return [(x/s+ox,y/s+oy) for x,y in L]
P={"juliet":t(1.207,240,90,[(104,330),(100,250),(118,170),(150,115),(200,72),(260,46),(330,40),(400,54),(425,62),(447,48),(490,60),(550,92),(588,132),(622,175),(643,240),(645,310),(625,370),(590,430),(550,475),(500,512),(440,538),(380,544),(310,534),(240,516),(180,492),(140,455),(108,405)]),
"miranda":t(1.296,400,80,[(25,370),(22,320),(35,265),(45,215),(70,180),(118,150),(130,110),(165,72),(210,62),(245,45),(290,28),(340,25),(390,38),(440,40),(490,62),(535,85),(560,125),(600,160),(635,205),(655,260),(660,310),(662,360),(640,400),(640,440),(600,465),(560,490),(520,490),(470,500),(420,508),(340,510),(260,508),(190,498),(120,482),(70,455),(45,415)]),
"patience":t(2.8,190,0,[(35,300),(45,240),(70,180),(80,130),(130,90),(165,50),(200,15),(240,4),(400,4),(470,20),(540,50),(575,90),(590,150),(605,220),(600,290),(565,350),(555,410),(520,470),(450,530),(380,555),(300,562),(200,565),(150,530),(95,480),(60,410),(45,350)]),
"keira":t(4,40,180,[(180,350),(185,300),(180,258),(240,240),(290,225),(298,175),(340,130),(410,112),(470,92),(540,68),(605,98),(630,135),(690,150),(722,205),(722,290),(745,335),(768,385),(765,450),(790,490),(770,545),(730,590),(690,610),(640,636),(560,660),(500,664),(430,652),(385,640),(330,622),(290,612),(230,628),(185,600),(200,560),(188,510),(190,450),(180,390)])}
for k,p in P.items():
    im=Image.open(f"raw/fl-{k}.jpg").convert("RGB")
    if k=="miranda": # 花蕾擋住嘅位，用同一朵花嘅花瓣補
        def patch(src,box,poly):
            global im
            m=Image.new("L",im.size,0);ImageDraw.Draw(m).polygon(poly,fill=255);m=m.filter(ImageFilter.GaussianBlur(5));im=Image.composite(src,im,m)
        cx=672;w,h=im.size;mir=im.transpose(Image.FLIP_LEFT_RIGHT);s=Image.new("RGB",im.size);s.paste(mir,(2*cx-w,0))
        patch(s,0,[(498,310),(512,295),(545,285),(555,290),(600,285),(618,320),(622,400),(605,445),(600,500),(560,500),(545,450),(505,430),(500,370)])
        u=Image.new("RGB",im.size);u.paste(im,(-62,0));patch(u,0,[(715,470),(722,410),(738,375),(752,380),(750,430),(735,480)])
        u=Image.new("RGB",im.size);u.paste(im,(0,55));patch(u,0,[(560,470),(600,462),(700,462),(750,462),(760,560),(560,560)])
    z=3 if k in("patience","keira") else 1
    im=im.resize((im.width*z,im.height*z),Image.LANCZOS);p=[(x*z,y*z) for x,y in p]
    xs=[x for x,_ in p];r=(max(xs)-min(xs))/75
    m=Image.new("L",im.size,0);ImageDraw.Draw(m).polygon(p,fill=255)
    m=m.filter(ImageFilter.GaussianBlur(r)).point(lambda v:max(0,min(255,(v-130)*8))).filter(ImageFilter.GaussianBlur(1.3))
    # 邊緣位嘅深色／綠色背景碎片甩走
    a=np.asarray(im,float);core=np.asarray(m.filter(ImageFilter.GaussianBlur(r*3)))>225
    bad=((a.mean(2)<(95 if k!="juliet" else 60))|(a[...,1]>a[...,0]+6))&~core&(k!="juliet")
    if k=="miranda":bad[440:,480:800]=False
    b=Image.fromarray((bad*255).astype("uint8")).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5));m=ImageChops.multiply(m,ImageChops.invert(b))
    if k=="juliet":im=Image.fromarray(np.clip(255*(np.asarray(im,float)*(1,1,1.08)/255)**.8,0,255).astype("uint8")) # 輕微提亮
    im=im.convert("RGBA");im.putalpha(m);im=im.crop(m.point(lambda v:255*(v>60)).getbbox());im.thumbnail((420,420),Image.LANCZOS);im.save(f"{out}/gardenrose-{k}.webp",quality=84,method=6)
