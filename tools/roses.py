# 庭園玫瑰品種：cut/gr-*.png 淨留一朵花，去枝葉花蕾，直接輸出 gardenrose-*.webp
import sys,glob,os,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops
out=sys.argv[1]
def smooth(im,pts):
    m=Image.new("L",im.size,0);ImageDraw.Draw(m).polygon(pts,fill=255);r=im.size[0]/70
    return m.filter(ImageFilter.GaussianBlur(r)).point(lambda v:max(0,min(255,(v-120)*8))).filter(ImageFilter.GaussianBlur(1.5))
def big(k,pts):
    im=Image.open(f"raw/big-{k}.jpg").convert("RGBA");w,h=im.size;s=.9*w/690
    im.putalpha(smooth(im,[(.05*w+x*s,.1*h+y*s) for x,y in pts]));return im
def one(im,at):   # 收縮→揀主花→還原，幼枝同碎屑會甩走
    w,h=im.size;q=300/max(w,h);a=im.getchannel("A");s=a.resize((int(w*q),int(h*q))).point(lambda v:255*(v>120))
    e=Image.new("L",(s.width+40,s.height+40),0);e.paste(s,(20,20));e=e.filter(ImageFilter.MinFilter(21));p=e.load();x0,y0=at[0]*s.width+20,at[1]*s.height+20
    x,y=min(((x,y) for x in range(e.width) for y in range(e.height) if p[x,y]),key=lambda t:(t[0]-x0)**2+(t[1]-y0)**2)
    ImageDraw.floodfill(e,(x,y),128);e=e.point(lambda v:255*(v==128)).filter(ImageFilter.MaxFilter(25)).crop((20,20,20+s.width,20+s.height))
    im.putalpha(ImageChops.multiply(a,e.resize((w,h),Image.BICUBIC).filter(ImageFilter.GaussianBlur(2))));return im
P={"caramel":[(358,320),(372,290),(410,272),(455,268),(505,275),(535,300),(542,345),(543,395),(525,430),(490,455),(462,473),(430,462),(390,440),(368,405),(352,365)],
"romantic":[(306,370),(310,325),(325,295),(345,268),(375,253),(412,254),(435,272),(462,300),(472,335),(470,385),(462,425),(432,466),(400,460),(365,442),(325,425),(308,400)]}
CROP={"eden":(.375,0,1,1),"olivia":(0,.235,1,1),"falstaff":(.25,0,1,.78)};AT={"alexandra":(.7,.5)}
ERASE={"eden":[(0,0),(.35,0),(.2,.17),(.1,.3),(.04,.5),(0,.5)],"olivia":[(0,0),(.32,0),(.24,.1),(.2,.25),(.1,.33),(0,.33)],"rededen":[(0,0),(1,0),(1,.1),(.6,.2),(.2,.215),(0,.3)],"pat":[(0,.885),(1,.885),(1,1),(0,1)]}
for f in sorted(glob.glob("cut/gr-*.png")):
    k=os.path.basename(f)[3:-4]
    if k in P:im=big(k,P[k])
    else:
        im=Image.open(f).convert("RGBA")
        if k in CROP:a,b,c,d=CROP[k];w,h=im.size;im=im.crop((int(a*w),int(b*h),int(c*w),int(d*h)))
        im=one(im,AT.get(k,(.5,.5)))
    a=im.getchannel("A").filter(ImageFilter.MinFilter(3));im.putalpha(a);im=im.crop(a.point(lambda v:255*(v>60)).getbbox())
    if k in ERASE:
        w,h=im.size;m=Image.new("L",im.size,255);ImageDraw.Draw(m).polygon([(x*w,y*h) for x,y in ERASE[k]],fill=0);im.putalpha(ImageChops.multiply(im.getchannel("A"),m.filter(ImageFilter.GaussianBlur(3))));im=im.crop(im.getchannel("A").point(lambda v:255*(v>60)).getbbox())
    im.thumbnail((420,420),Image.LANCZOS)
    im.save(f"{out}/gardenrose-{k}.webp",quality=82,method=6)
