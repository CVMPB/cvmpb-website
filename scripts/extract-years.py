import re,html,json,sys
base=sys.argv[1]
def lines(f):
    t=open(f'{base}/{f}.html',encoding='utf8',errors='ignore').read()
    t=re.sub(r'(?s)<(script|style|noscript)[^>]*>.*?</\1>',' ',t)
    t=re.sub(r'(?i)<(br|/p|/h\d|/li|/div|/section|/a)[^>]*>','\n',t)
    t=html.unescape(re.sub(r'<[^>]+>',' ',t))
    t=t.replace('\u00ef\u00bf\u00bd','\u2019').replace('\ufffd','\u2019')
    return [re.sub(r'\s+',' ',l).strip() for l in t.split('\n') if l.strip()]
def between(L,a,b):
    i=next(k for k,l in enumerate(L) if a in l); j=next((k for k in range(i+1,len(L)) if b in L[k]),len(L)); return L[i:j]
URL=re.compile(r'^(https?://|www\.|fb\.com|[\w-]+\.(com|org|net|realtor))',re.I)
def norm(s): return re.sub(r'[^a-z0-9]','',html.unescape(s).lower().replace('&','and'))
def anchors(f):
    raw=open(f'{base}/{f}.html',encoding='utf8',errors='ignore').read()
    m={}
    for h,inner in re.findall(r'(?s)<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>',raw):
        txt=' '.join(re.sub(r'<[^>]+>',' ',html.unescape(inner)).split())
        if txt and h.startswith('http') and 'cvmayorsbreakfast.com' not in h and 'example.com' not in h: m.setdefault(norm(txt),h)
    return m
def sponsors(f,year):
    L=lines(f)
    try: S=between(L,f'Thank you to our {year} event sponsors','Past Events')
    except StopIteration: return {}
    out={};tier=None;AM=anchors(f);last=None
    for l in S[1:]:
        if l.startswith('©') or l.startswith('Chino Valley Mayor') or 'Event Photos' in l: break
        if re.search(r'Sponsor$',l): break
        if re.search(r'Sponsor(s|ship)?s?$',l) and len(l)<40: tier=l;out[tier]=[];continue
        if URL.match(l) and tier is not None:
            if last is not None and 'example.com' not in l:
                last['u']=AM.get(norm(l)) or ('https://'+l if not l.startswith('http') else l)
            continue
        if tier is None: continue
        if all(x['n']!=l for x in out[tier]):
            last={'n':l}; out[tier].append(last)
            if AM.get(norm(l)): last['u']=AM[norm(l)]
    return out
D={}
FIX2023={'Skin_Perfect_Logo_Centered_02 (1)':'Skin Perfect','VVS-LogowWDRD-2':'Valley Vista Services','Waste-Management-Logo':'Waste Management','C2C LOGO 1':'C2C Industries','Good Shephard Presbyterian Church logo':'Good Shephard Presbyterian Church','LewisGroupOfCompanies Blue_square_smaller':'Lewis Group Of Companies','Lillestrand_leadership_logo':'Lillestrand Leadership','Remax Top Producers':'RE/MAX Top Producers','Vertical computers':'Vertical Computers','MICHAEL & SAMANTHA PEREZ':'Michael and Samantha Perez'}
def sponsors2023():
    raw=open(f'{base}/2023-event-photos_.html',encoding='utf8',errors='ignore').read()
    seg=raw[raw.find('Thank you to our 2023 event sponsors'):]
    tok=re.compile(r'(Premium Plus Sponsors|Platinum Sponsors|Gold Sponsors|Silver Sponsors)|data-image-title="([^"]*)"|bdt-logo-carousel-link" href="([^"]*)"',re.S)
    out={};tier=None;last=None
    for m in tok.finditer(seg):
        if m.group(1): tier=m.group(1);out[tier]=[];last=None;continue
        if m.group(2) is not None:
            n=html.unescape(html.unescape(m.group(2))).strip(); n=FIX2023.get(n,n)
            if 'CVMPB' in n: break
            if tier is None or not n: last=None; continue
            ex=[x for x in out[tier] if x['n']==n]
            last=ex[0] if ex else {'n':n}
            if not ex: out[tier].append(last)
            continue
        h=m.group(3)
        if last is not None and h.startswith('http') and 'cvmayorsbreakfast.com' not in h and 'u' not in last: last['u']=h
    return out
for y,f in [(2026,'home'),(2025,'2025-event-photos_'),(2024,'2024-event-photos_'),(2023,'2023-event-photos_')]:
    D[y]={'sponsors':sponsors(f,y)}
D[2023]['sponsors']=sponsors2023()
json.dump(D,open(sys.argv[2],'w',encoding='utf8'),indent=1,ensure_ascii=False)
for y in D: print(y,{k:(len(v),sum('u' in x for x in v)) for k,v in D[y]['sponsors'].items()})

SKIP={'Purchase Tickets','Sponsor Now','Purchase 2027 Event Tickets','Click here to view photos of our 2023 event.'}
def section(f,a,b):
    L=lines(f); S=between(L,a,b); return [l for l in S if l not in SKIP]
T={
 2023:section('speaker_','Prayer: Your Weapon of Warfare','Premium Plus Sponsors'),
 2024:section('chino-valley-2024-mayor-breakfast_','Our Mission','Thank you to our 2024 event sponsors'),
 2025:section('chino-valley-2025-mayors-prayer-breakfast_','View the 2025 Event Photos','Titanium'),
 2026:section('home',"You're Invited",'Sponsors'),
}
for y,v in T.items(): D[y]['text']=v
json.dump(D,open(sys.argv[2],'w',encoding='utf8'),indent=1,ensure_ascii=False)
for y,v in T.items(): print(y,len(v),sum(map(len,v)))
