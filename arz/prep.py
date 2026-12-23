from PIL import Image, ImageFilter
import numpy as np
im=Image.open('grid.png').convert('RGB')
boxes=[(0,0,542,358),(544,0,1086,358),(0,360,542,721),(544,360,1086,721),(0,723,542,1036),(544,723,1086,1036),(0,1038,1086,1448)]
def grade(a):
    a=a/255.0
    lum=(0.3*a[...,0]+0.59*a[...,1]+0.11*a[...,2])[...,None]
    a=lum+(a-lum)*0.92                         # less saturated
    a=np.clip(a*0.88,0,1)**1.1                # darker, crushed shadows
    sh=np.clip(1-lum*1.8,0,1)                  # teal-blue in the shadows
    a=a*(1-sh*0.35)+sh*0.35*a*np.array([0.72,0.9,1.25])
    hi=np.clip((lum-0.55)*2.5,0,1)             # keep the sun and skin warm
    a=a*(1-hi*0.5)+hi*0.5*np.clip(a*np.array([1.35,1.05,0.8])*1.2,0,1)
    h,w=a.shape[:2]; y,x=np.mgrid[0:h,0:w]; d=np.sqrt(((x-w/2)/(w/2))**2+((y-h/2)/(h/2))**2)
    a=a*np.clip(1.12-0.25*d,0.6,1)[...,None]   # vignette
    return (np.clip(a,0,1)*255).astype(np.uint8)
for i,b in enumerate(boxes):
    p=im.crop(b); p=p.resize((p.width*2,p.height*2),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,80,2))
    g=p
    g.save(f'panels/p{i}.jpg',quality=92)
    # feathered top/bottom edges for the foreground copy
    al=np.ones((g.height,g.width)); f=int(g.height*0.14)
    for y in range(f): al[y]=al[-1-y]=(y/f)**1.5
    rgba=g.convert('RGBA'); rgba.putalpha(Image.fromarray((al*255).astype(np.uint8))); rgba.save(f'panels/f{i}.png')
    print(i,g.size)
