import re, os, sys
ROOT='src'
files=[]
for d,_,fs in os.walk(ROOT):
    for f in fs:
        if f.endswith(('.ts','.tsx','.js','.jsx','.css','.mjs')): files.append(os.path.join(d,f))
texts={f:open(f,encoding='utf-8').read() for f in files}
G='src/app/globals.css'
def count(pat, include_globals=False):
    r=re.compile(pat); n=0; fl=set()
    for f,t in texts.items():
        if f==G and not include_globals: continue
        c=len(r.findall(t))
        if c: n+=c; fl.add(f)
    return n,len(fl)
PFX=r'(?<![\w-])(?:[\w\[\]&:.-]*:)?!?-?(?:bg|text|border(?:-[trblxyse])?|ring(?:-offset)?|fill|stroke|from|via|to|outline|decoration|divide|placeholder|caret|accent|shadow|inset-shadow)-'
css=open(G).read()
theme=css[css.index('@theme inline'):css.index('/* Image depth')]
names=re.findall(r'--([\w\\.-]+):',theme)
out=[]
for n in names:
    raw=n.replace('\\','')
    nm=re.escape(raw)
    if raw.startswith('color-'):
        c=raw[6:]
        u=count(PFX+re.escape(c)+r'(?![\w-])')
        v=count(r'var\(--'+nm+r'\)', True)
    elif raw=='font-sans': u=count(r'(?<![\w-])font-sans(?![\w-])'); v=count(r'var\(--font-sans\)',True)
    elif raw.startswith('font-size-'): u=count(r'(?<![\w-])(?:\w+:)*text-'+re.escape(raw[10:])+r'(?![\w-])'); v=(0,0)
    elif raw=='shadow-customShadow': u=count(r'shadow-customShadow'); v=(0,0)
    elif raw=='inset-shadow-border-glow': u=count(r'inset-shadow-border-glow'); v=(0,0)
    elif raw=='radius-4xl': u=count(r'(?<![\w-])(?:\w+:)*rounded(?:-[trblse]{1,2})?-4xl(?![\w-])'); v=(0,0)
    elif raw=='radius': u=(0,0); v=count(r'var\(--radius\)',True)
    elif raw=='max-width-2.5xl': u=count(r'max-w-2\.5xl'); v=(0,0)
    elif raw=='container-8xl': u=count(r'(?<![\w-])(?:\w+:)*(?:max-w|w|@container)-8xl(?![\w-])'); v=(0,0)
    elif raw=='breakpoint-3xl': u=count(r'(?<![\w-])3xl:'); v=(0,0)
    elif raw.startswith('animate-'): u=count(r'(?<![\w-])(?:\w+:)*'+nm+r'(?![\w-])'); v=(0,0)
    else: u=(0,0); v=(0,0)
    out.append((raw,u,v))
for raw,u,v in out: print(f"THEME\t--{raw}\t{u[0]}\t{u[1]}\t{v[0]}")
root=css[css.index(':root {'):css.index('/* Dark mode')]
for n in re.findall(r'--([\w-]+):',root):
    v=count(r'var\(--'+n+r'\)')
    vg=count(r'var\(--'+n+r'\)',True)
    print(f"ROOT\t--{n}\t{v[0]}\t{v[1]}\t{vg[0]-v[0]}")
for cls in ['corner-squircle','image-depth-outline','shadow-soft-edge','shadow-soft-edge-hover','video-shimmer','surface-lock-dark','theme-transition']:
    u=count(r'(?<![\w-])(?:[\w\[\]&-]*:)*'+re.escape(cls)+r'(?![\w-])')
    print(f"CLASS\t.{cls}\t{u[0]}\t{u[1]}")
for k in ['shimmer','aurora']:
    print(f"KEYFR\t{k}\t", count(r'(?<![\w-])'+k+r'(?![\w-])'))
