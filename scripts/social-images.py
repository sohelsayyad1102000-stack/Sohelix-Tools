"""Generate original Sohelix social cards and WebP blog covers.
Run from the repository root after installing Pillow: python scripts/social-images.py.
Set SOHELIX_FONT_DIR to a directory containing Inter_400Regular.ttf and Inter_700Bold.ttf
(or let the script use DejaVu Sans). Output assets are checked into the repo.
"""
import json, os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parent.parent
W,H=1200,630
COLORS={"image-tools":("#60a5fa","#2563eb"),"pdf-tools":("#fda4af","#be123c"),"text-tools":("#c4b5fd","#7c3aed"),"seo-tools":("#67e8f9","#0891b2"),"utilities":("#a5b4fc","#4f46e5"),"calculator-tools":("#fcd34d","#b45309"),"finance-tools":("#6ee7b7","#047857")}
fontdir=Path(os.getenv("SOHELIX_FONT_DIR","/usr/share/fonts/truetype/artifacts/inter"))
def font(size,bold=False):
    f=fontdir/("Inter_700Bold.ttf" if bold else "Inter_400Regular.ttf")
    return ImageFont.truetype(str(f) if f.exists() else ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"),size)
def rgb(s):return tuple(int(s[i:i+2],16) for i in (1,3,5))
def lines(draw, text, f, width):
    out=[]; current=""
    for w in text.split():
        candidate=(current+" "+w).strip()
        if current and draw.textlength(candidate,font=f)>width:
            out.append(current); current=w
        else: current=candidate
    return out+[current] if current else out
def symbol(d,cat,accent,cx,cy):
    white="#edf5ff"; lw=12
    if cat=="image-tools":
        d.rounded_rectangle((cx-92,cy-77,cx+92,cy+77),radius=18,outline=white,width=lw)
        d.ellipse((cx+34,cy-48,cx+63,cy-19),fill=accent)
        d.line([(cx-77,cy+54),(cx-30,cy-8),(cx+3,cy+34),(cx+30,cy+3),(cx+77,cy+54)],fill=accent,width=lw,joint="curve")
    elif cat=="pdf-tools":
        d.rounded_rectangle((cx-67,cy-92,cx+67,cy+92),radius=14,outline=white,width=lw)
        d.line([(cx+15,cy-88),(cx+15,cy-39),(cx+61,cy-39)],fill=white,width=lw)
        d.text((cx,cy+13),"PDF",font=font(38,True),fill=accent,anchor="mm")
    elif cat=="text-tools":
        d.text((cx,cy-14),"Aa",font=font(85,True),fill=white,anchor="mm")
        for yy,ww in [(cy+52,145),(cy+80,104)]:d.rounded_rectangle((cx-72,yy,cx-72+ww,yy+9),radius=4,fill=accent)
    elif cat=="seo-tools":
        d.ellipse((cx-72,cy-73,cx+42,cy+41),outline=white,width=lw)
        d.line([(cx+23,cy+23),(cx+78,cy+78)],fill=accent,width=20)
        d.line([(cx-43,cy+1),(cx-11,cy-32),(cx+12,cy-14)],fill=accent,width=9)
    elif cat=="calculator-tools":
        d.rounded_rectangle((cx-70,cy-92,cx+70,cy+92),radius=15,outline=white,width=lw)
        d.rounded_rectangle((cx-49,cy-68,cx+49,cy-25),radius=8,fill=accent)
        for xx in [-42,0,42]:
            for yy in [3,37,70]:d.rounded_rectangle((cx+xx-10,cy+yy-10,cx+xx+10,cy+yy+10),radius=5,fill=white)
    elif cat=="finance-tools":
        d.line([(cx-87,cy+77),(cx-87,cy-74)],fill=white,width=9)
        d.line([(cx-87,cy+77),(cx+87,cy+77)],fill=white,width=9)
        for i,hh in enumerate([48,79,124]):d.rounded_rectangle((cx-60+i*49,cy+66-hh,cx-27+i*49,cy+66),radius=6,fill=accent)
        d.line([(cx-54,cy-8),(cx-10,cy-42),(cx+36,cy-30),(cx+78,cy-83)],fill=white,width=9,joint="curve")
    else:
        d.line([(cx-37,cy-50),(cx-88,cy),(cx-37,cy+50)],fill=white,width=lw,joint="curve")
        d.line([(cx+37,cy-50),(cx+88,cy),(cx+37,cy+50)],fill=white,width=lw,joint="curve")
        d.line([(cx+20,cy-65),(cx-20,cy+65)],fill=accent,width=lw)
BACKGROUND={}
def make(entry):
    accent,dark=COLORS[entry["style"]]
    if dark not in BACKGROUND:
        ar=rgb(dark); bg=Image.new("RGB",(300,158)); px=bg.load()
        for y in range(158):
            for x in range(300):
                t=max(0,1-((4*x-1040)**2+(4*y-260)**2)**.5/880)
                px[x,y]=tuple(int(base+(a-base)*t*.37) for base,a in zip((10,20,39),ar))
        BACKGROUND[dark]=bg.resize((W,H),Image.Resampling.BILINEAR)
    im=BACKGROUND[dark].copy()
    d=ImageDraw.Draw(im)
    # Restrained grid and right-hand illustration make a distinct, legible brand system.
    for x in range(774,1200,45):
        for y in range(58,580,45):d.ellipse((x,y,x+2,y+2),fill="#536078")
    d.rounded_rectangle((70,64,126,120),radius=14,fill="#2563eb")
    d.text((98,92),"S",font=font(38,True),fill="#ffffff",anchor="mm")
    d.text((145,92),"Sohelix",font=font(35,True),fill="#ffffff",anchor="lm")
    d.rounded_rectangle((70,168,70+int(d.textlength(entry["category"].upper(),font=font(21,True)))+35,208),radius=20,fill="#1f304c")
    d.text((87,188),entry["category"].upper(),font=font(21,True),fill=accent,anchor="lm")
    size=71
    while size>42:
        f=font(size,True); tl=lines(d,entry["title"],f,650)
        if len(tl)<=3 and len(tl)*(size+9)<=234:break
        size-=3
    yy=242
    for line in tl:
        d.text((70,yy),line,font=f,fill="#ffffff"); yy+=size+9
    sf=font(29)
    for line in lines(d,entry["subtitle"],sf,650)[:3]:
        d.text((73,yy+15),line,font=sf,fill="#d2dff1"); yy+=37
    d.rounded_rectangle((790,155,1130,475),radius=43,fill="#182b49",outline=accent,width=3)
    d.rounded_rectangle((813,178,1107,452),radius=29,outline="#435574",width=2)
    symbol(d,entry["style"],accent,960,315)
    d.line((70,554,1130,554),fill="#435574",width=2)
    d.text((72,582),"sohelix.com",font=font(25,True),fill="#ffffff",anchor="lm")
    d.text((1128,582),"SOHELIX GUIDES" if entry["blog"] else "FREE ONLINE TOOLS",font=font(22,True),fill=accent,anchor="rm")
    return im
def main():
    manifest=json.loads((ROOT/"scripts/social-images.json").read_text())
    (ROOT/"public/og").mkdir(parents=True,exist_ok=True)
    (ROOT/"public/blog-images").mkdir(parents=True,exist_ok=True)
    for e in manifest:
        im=make(e)
        im.save(ROOT/"public/og"/(e["slug"]+".png"),optimize=True)
        if e["blog"]:im.save(ROOT/"public/blog-images"/(e["slug"]+".webp"),quality=85,method=4)
    print(f"Generated {len(manifest)} PNG cards and {sum(e['blog'] for e in manifest)} WebP covers")
if __name__=="__main__": main()

