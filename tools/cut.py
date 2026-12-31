import sys,os,numpy as np,onnxruntime as ort,time
from PIL import Image,ImageDraw
so=ort.SessionOptions();so.intra_op_num_threads=max(1,(os.cpu_count() or 4)//2)
S=ort.InferenceSession("model/isnet-general-use.onnx",so);N=S.get_inputs()[0].name
os.makedirs("cut",exist_ok=True);t0=time.time()
for f in sorted(os.listdir("raw")):
    k=f[:-4]
    if k in("gyp","euca") or os.path.exists(f"cut/{k}.png"):continue
    if time.time()-t0>50:print("left",k);continue
    im=Image.open("raw/"+f).convert("RGB")
    a=np.asarray(im.resize((1024,1024),Image.LANCZOS),np.float32)/255-.5
    m=S.run(None,{N:a.transpose(2,0,1)[None]})[0][0,0];m=(m-m.min())/(m.max()-m.min()+1e-6)
    al=Image.fromarray((np.clip((m-.1)/.8,0,1)*255).astype("uint8")).resize(im.size,Image.LANCZOS)
    im.putalpha(al);bb=al.point(lambda v:255*(v>40)).getbbox();im.crop(bb).save(f"cut/{k}.png");print(k,bb,im.size)
