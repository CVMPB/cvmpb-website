import json,re
p='src/data/years.json'; d=json.load(open(p,encoding='utf8'))
def J(L,*i): return re.sub(r'\s+([.,])',r'\1',' '.join(L[k] for k in i)).strip()
def build(y,L):
    B=[]
    h=lambda t:B.append({'k':'h','t':t}); pp=lambda t:B.append({'k':'p','t':t})
    if y=='2023':
        h(L[0]); pp(L[1]); B.append({'k':'quote','t':L[2].strip('"“”'),'c':L[3].lstrip('- ').strip()})
        for i in (4,5,6,7): pp(L[i])
    elif y=='2024':
        h(L[0]); pp(L[1]); pp(J(L,2,3)); pp(L[4])
        B.append({'k':'list','t':'2024 sponsorship levels','items':L[5:12]})
        pp(L[12]); B.append({'k':'quote','t':L[13].strip('"“”'),'c':f'{L[14]}, {L[15]}'}); pp(L[16])
    elif y=='2025':
        B.append({'k':'meta','t':'In the news: '+L[1]}); h(L[2]); B.append({'k':'meta','t':L[3]+' · '+L[4]}); B.append({'k':'h3','t':L[5]})
        for i in (6,7,8): pp(L[i])
        h(L[9]); pp(L[10]); pp(L[11]); pp(J(L,*range(12,19))); pp(L[19]); pp(J(L,20,21))
    elif y=='2026':
        h(L[0]); B.append({'k':'details','items':[L[2],L[3],L[4]]}); pp(L[5]); pp(L[6])
        h(L[7]); [pp(L[i]) for i in (8,9,10)]; h(L[11]); pp(L[12]); pp(L[13])
    return B
for y in d:
    L=d[y].pop('text',None)
    if L: d[y]['blocks']=build(y,L)
json.dump(d,open(p,'w',encoding='utf8'),indent=1,ensure_ascii=False)
for y in d: print(y,len(d[y].get('blocks',[])))
