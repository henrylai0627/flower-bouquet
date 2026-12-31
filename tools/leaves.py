# 葉材預處理：由 cut/ 去背圖描出單塊葉、轉正(枝腳向下)，輸出返 cut/x-*.png，再俾 build.py 用
from PIL import Image,ImageDraw,ImageFilter,ImageChops
def poly(im,pts,holes=()):
    w,h=im.size;m=Image.new("L",(w,h),0);d=ImageDraw.Draw(m);f=lambda q:[(x/10*w,y/10*h) for x,y in q];d.polygon(f(pts),fill=255)
    for q in holes:d.polygon(f(q),fill=0)
    m=m.filter(ImageFilter.GaussianBlur(7)).point(lambda v:max(0,min(255,(v-110)*6))).filter(ImageFilter.GaussianBlur(1))
    im=im.copy();im.putalpha(ImageChops.multiply(im.getchannel("A"),m));return im
def crop(im,a,b,c,d):w,h=im.size;return im.crop((int(a*w),int(b*h),int(c*w),int(d*h)))
def out(im,n,ang=0):
    if ang:im=im.rotate(ang,expand=True,resample=Image.BICUBIC)
    im.crop(im.getchannel("A").point(lambda v:255*(v>40)).getbbox()).save(f"cut/x-{n}.png")
o=lambda k:Image.open(f"cut/{k}.png").convert("RGBA")
out(poly(o("monstera"),[(3.1,.22),(3.85,.5),(4.12,1.1),(4.3,1.7),(4.95,2.4),(5.1,2.4),(5.5,1.5),(5.9,.95),(6.6,.6),(7.5,.8),(8.1,1.3),(8.45,1.9),(8.55,2.3),(8.85,3),(9.15,4.2),(9.1,5),(8.85,5.6),(8.6,5),(8,4.35),(7.2,3.8),(6.62,3.68),(6.6,3.85),(7.2,4.3),(7.9,4.9),(8.6,5.7),(8.78,6.1),(8.65,6.8),(8.05,7.8),(7.85,7.4),(7.45,6.6),(6.7,5.65),(6.05,4.98),(5.95,5.25),(5.65,5.65),(5.9,6.2),(6.15,7.3),(6.25,8.38),(5.3,8.5),(4.4,8.55),(3.85,8.85),(3.45,9.2),(3.2,8.8),(2.7,8.42),(2.08,8),(2.9,7.05),(3.5,6.1),(3.8,5.62),(3.65,5.4),(3.2,5.45),(2.2,6.05),(1.5,6.65),(.95,7.3),(.62,6.9),(.52,6.4),(.8,5.85),(1.6,5.4),(2.3,5),(3.2,4.5),(3.33,4.12),(2.4,4.3),(1.3,4.95),(.6,5.6),(.08,4.8),(.12,4.02),(.6,3.62),(1.5,3.28),(2.6,3.07),(3.25,2.92),(3.1,2.76),(1.9,2.83),(1,2.87),(.4,3.25),(.17,3.5),(.14,2.6),(.52,1.7),(1.12,.95),(2,.42)],[[(6.4,2.58),(7.3,2.55),(7.95,2.8),(8.1,3),(7.3,2.8)]]),"monstera",180)
out(poly(crop(o("aspi2"),.35,0,1,.62),[(6.2,2.58),(6.1,3),(5.35,4.3),(4.45,5.3),(3.4,6.1),(2.75,6.6),(2.5,7.1),(2.72,7.95),(2.2,7.5),(1.75,6.4),(1.72,5.5),(2.08,4.5),(2.9,3.6),(4,2.92),(5,2.7)]),"aspidistra",32)
w=poly(o("wheat"),[(4.4,-.1),(4.95,-.1),(5.05,1.4),(4.95,2.7),(4.3,4.2),(3.8,5.8),(2.9,6.6),(2,8.2),(-.1,8.2),(-.1,5)]);out(w,"wheat",205)
out(o("willow"),"willow",-38);out(crop(o("goldenrod"),0,0,1,.72),"goldenrod");out(o("tealeaf"),"tea",180);out(o("olive"),"olive");out(o("salal"),"salal")
