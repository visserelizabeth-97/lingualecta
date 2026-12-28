"""Building blocks for drawings in the house style (people, trees, tomatoes, clouds, smoke, maps from lon/lat, gradients).
Use: write a small script outside the project that imports this, builds the inside of an <svg>, and paste the result into FIG in a course.js."""
import math,random,re
def lg(i,*st,x2=0,y2=1): return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in st)+'</linearGradient>'
def rg(i,*st,cx='.4',cy='.35',r='.7'): return f'<radialGradient id="{i}" cx="{cx}" cy="{cy}" r="{r}">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in st)+'</radialGradient>'
def n(v): return f'{v:.1f}'.rstrip('0').rstrip('.')
def sh(x,y,rx,ry=None,o=.18): return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(rx)}" ry="{n(ry or rx*.2)}" fill="#2b1a10" opacity="{o}"/>'
def dark(c,k=.8):
    c=c.lstrip('#'); return '#'+''.join(f'{int(int(c[i:i+2],16)*k):02x}' for i in (0,2,4))
def person(x,y,s=1,skin='#c98d62',hair='#3a2618',top='#3f6f8a',low='#4a3a30',kind='man',arm=None,hat=None,apron=None,flip=1):
    """stands on (x,y); about 66 high"""
    t=dark(top,.82); o=f'<g transform="translate({n(x)} {n(y)}) scale({n(s*flip) if flip==1 else "-"+n(s)} {n(s)})">'+sh(0,0,13,3)
    if kind=='man':
        o+=f'<path d="M-7 -30 L-6 -2 H-1 L0 -24 L1 -2 H6 L7 -30Z" fill="{low}"/><path d="M0 -24 L1 -2 H6 L7 -30 H1Z" fill="{dark(low,.8)}"/><path d="M-8 0 q0 -4 7 -3 v3z M1 0 v-3 q8 0 8 3z" fill="#2b1c14"/>'
        o+=f'<path d="M-9 -47 Q-8 -52 0 -52 Q8 -52 9 -47 L8 -27 H-8Z" fill="{top}"/><path d="M2 -52 Q8 -52 9 -47 L8 -27 H3Z" fill="{t}"/>'
    else:
        o+=f'<path d="M-4 -3 h3 v3 h-4z M1 -3 h3 l1 3 h-4z" fill="#2b1c14"/><path d="M-6 -34 Q-10 -14 -12 -3 Q0 1 12 -3 Q10 -14 6 -34Z" fill="{low}"/><path d="M1 -34 Q3 -14 3 -1 Q8 -1.5 12 -3 Q10 -14 6 -34Z" fill="{dark(low,.84)}"/>'
        o+=f'<path d="M-8 -47 Q-7 -52 0 -52 Q7 -52 8 -47 L6 -33 H-6Z" fill="{top}"/><path d="M2 -52 Q7 -52 8 -47 L6 -33 H2Z" fill="{t}"/>'
    if apron: o+=f'<path d="M-5 -44 H5 L7 -14 Q0 -11 -7 -14Z" fill="{apron}"/><path d="M-6 -33 H6" stroke="{dark(apron,.85)}" stroke-width="1.4"/>'
    a=arm or 'M-9 -46 Q-13 -38 -10 -28 M9 -46 Q13 -38 10 -28'
    hands=re.findall(r'(-?[\d.]+) (-?[\d.]+)(?= M|$)',a)
    o+=f'<path d="{a}" fill="none" stroke="{t}" stroke-width="4.6" stroke-linecap="round"/>'+''.join(f'<circle cx="{p}" cy="{q}" r="2.5" fill="{skin}"/>' for p,q in hands)
    o+=f'<path d="M-2.4 -55 h4.8 v5 q-2.4 2 -4.8 0z" fill="{dark(skin,.85)}"/>'
    if kind!='man': o+=f'<path d="M-7 -60 Q-9 -48 -5 -49 H5 Q9 -48 7 -60Z" fill="{hair}"/>'
    o+=f'<ellipse cx="0" cy="-60" rx="5.6" ry="6.4" fill="{skin}"/><path d="M-6 -60 Q-7 -69 0 -69 Q7 -69 6 -60 Q4 -65 -1 -64.6 Q-5 -64.6 -6 -60Z" fill="{hair}"/>'
    if hat=='straw': o+='<ellipse cx="0" cy="-65" rx="13" ry="3.4" fill="#e2bd6c"/><path d="M-6 -65 Q-6 -74 0 -74 Q6 -74 6 -65Z" fill="#efd08a"/><path d="M-6 -66 q6 2 12 0" stroke="#b5532e" stroke-width="1.8" fill="none"/>'
    if hat=='cap': o+='<path d="M-6.5 -64 Q-6 -72 1 -71 Q7 -70 7 -64Z" fill="#8c3a1d"/><path d="M5 -65 h6" stroke="#6e2d16" stroke-width="2" stroke-linecap="round"/>'
    return o+'</g>'
def basil(x,y,s,r): return f'<g transform="translate({n(x)} {n(y)}) rotate({r}) scale({n(s)})"><path d="M-10 0 Q-4 -8 10 0 Q-2 8 -10 0Z" fill="#2f7a35"/><path d="M-10 0 Q-3 -6 10 0Z" fill="#58a350"/><path d="M-9 0 H8 M-3 0 l3 -3 M1 0 l3 -2.4" stroke="#24602b" stroke-width=".8" fill="none"/></g>'
def tomato(x,y,r,i='tomG'): return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="url(#{i})"/><path d="M{n(x)} {n(y-r*.8)} l{n(-r*.6)} {n(-r*.05)} l{n(r*.4)} {n(r*.15)} l{n(-r*.1)} {n(r*.35)} l{n(r*.3)} {n(-r*.25)} l{n(r*.3)} {n(r*.25)} l{n(-r*.1)} {n(-r*.35)} l{n(r*.4)} {n(-r*.15)}z" fill="#3f8a3a"/><path d="M{n(x)} {n(y-r*.75)} v{n(-r*.35)}" stroke="#2f6b2c" stroke-width="{n(max(1,r*.16))}"/>'
TOM=rg('tomG',(0,'#ff8a6b'),(.45,'#e0452f'),(1,'#a3261b'))
def tree(x,y,s,c='#4f7f43'): return f'<g transform="translate({n(x)} {n(y)}) scale({n(s)})"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="{c}"/><circle cx="-7" cy="-16" r="7.5" fill="{dark(c,.88)}"/><circle cx="7" cy="-16" r="8" fill="{dark(c,.8)}"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g>'
def cloud(x,y,s,o=.8): return f'<g transform="translate({n(x)} {n(y)}) scale({n(s)})" fill="#fff" opacity="{o}"><path d="M-26 6 Q-30 -4 -18 -5 Q-14 -16 -2 -12 Q8 -20 16 -9 Q28 -10 26 6Z"/></g>'
def land(pts,f):
    q=[f(*p) for p in pts]; m=len(q); d=f'M{n(q[0][0])} {n(q[0][1])}'
    for i in range(m):
        a,b,c,e=q[i-1],q[i],q[(i+1)%m],q[(i+2)%m]; k=7
        d+=f'C{n(b[0]+(c[0]-a[0])/k)} {n(b[1]+(c[1]-a[1])/k)} {n(c[0]-(e[0]-b[0])/k)} {n(c[1]-(e[1]-b[1])/k)} {n(c[0])} {n(c[1])}'
    return d+'Z'
def volcano(i,d,col='#8f7f8c'): return ''
def smoke(x,y,s=1): return f'<g transform="translate({x} {y}) scale({s})" fill="#fff"><circle cx="0" cy="0" r="6" opacity=".55"/><circle cx="7" cy="-9" r="8" opacity=".45"/><circle cx="17" cy="-18" r="10" opacity=".35"/><circle cx="32" cy="-24" r="12" opacity=".22"/></g>'
