import re,os,json,sys
import xml.etree.ElementTree as ET
ns={'wp':'http://wordpress.org/export/1.2/','content':'http://purl.org/rss/1.0/modules/content/'}
X='wordpress-export/chinovalleymayorsprayerbreakfast.WordPress.2026-12-17.xml'
U='wordpress-export/unpacked/wp-content'
r=ET.parse(X).getroot().find('channel')
att={}
for i in r.findall('item'):
    if i.findtext('wp:post_type',namespaces=ns)=='attachment':
        att[i.findtext('wp:post_id',namespaces=ns)]=(i.findtext('wp:attachment_url',namespaces=ns),i.findtext('title') or '')
out={}
for i in r.findall('item'):
    if i.findtext('wp:post_type',namespaces=ns)!='page': continue
    slug=i.findtext('wp:post_name',namespaces=ns)
    m=re.match(r'(\d{4})-event-photos',slug)
    if not m or m.group(1)=='2026': continue
    y=m.group(1); b=i.findtext('content:encoded',namespaces=ns) or ''
    ids=[x.strip() for x in re.search(r'\[gallery[^\]]*ids="([^"]+)"',b).group(1).split(',') if x.strip()]
    best={}
    for n,pid in enumerate(ids):
        if pid not in att: continue
        url,title=att[pid]; rel=url.split('wp-content/')[1]; p=f'{U}/{rel}'
        if not os.path.exists(p): continue
        key=re.sub(r'(-\d)?$','',os.path.splitext(os.path.basename(rel))[0].lower())
        key=re.sub(r'-\d$','',key)
        sz=os.path.getsize(p)
        if key not in best or sz>best[key][2]: best[key]=(n,p,sz,title)
    out[y]=[{'src':p,'name':re.sub(r'[^a-z0-9]+','-',key),'order':n,'title':t} for key,(n,p,sz,t) in sorted(best.items(),key=lambda kv:kv[1][0])]
    print(y,'ids',len(ids),'unique found',len(out[y]),'MB',round(sum(os.path.getsize(e['src']) for e in out[y])/1e6))
g=f'{U}/uploads/ngg-originals/61480c0f3c3979271117e784f64b113b/3'
fs=sorted(f for f in os.listdir(g) if f.endswith('_backup'))
out['2026']=[{'src':f'{g}/{f}','name':re.sub(r'[^a-z0-9]+','-',os.path.splitext(f[:-7])[0].lower()),'order':n,'title':f[:-7]} for n,f in enumerate(fs)]
print('2026',len(out['2026']),'MB',round(sum(os.path.getsize(e['src']) for e in out['2026'])/1e6))
g1=f'{U}/uploads/ngg-originals/61480c0f3c3979271117e784f64b113b/1'
fs=sorted(f for f in os.listdir(g1) if f.endswith('_backup'))
out['past-events']=[{'src':f'{g1}/{f}','name':re.sub(r'[^a-z0-9]+','-',os.path.splitext(f[:-7])[0].lower()),'order':n,'title':f[:-7]} for n,f in enumerate(fs)]
print('past-events',len(out['past-events']),'MB',round(sum(os.path.getsize(e['src']) for e in out['past-events'])/1e6))
json.dump(out,open(sys.argv[1],'w'),indent=0)
