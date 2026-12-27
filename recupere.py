#!/usr/bin/env python3
"""Copie les pages et images du menu dans contenu/ et renouvelle le cache. Usage : python recupere.py"""
import os,re,json,time,hashlib,html,urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin,urlsplit,quote,unquote
os.chdir(os.path.dirname(os.path.abspath(__file__)))
S=os.environ.get('SITE','https://craies.pages.dev/')
PAGES=re.findall(r":([\w/\-]+/)(?=[|'])",open('data.js',encoding='utf-8').read())
IMG=('.jpg','.jpeg','.png','.gif','.webp','.svg')
VIDE={'br','hr','img','source','input','meta','link','area','col','embed','wbr'}
GARDE={'p','br','hr','h1','h2','h3','h4','h5','h6','ul','ol','li','a','img','figure','figcaption','table','thead','tbody','tr','td','th','strong','b','em','i','u','sup','sub','blockquote','div','span','pre','dl','dt','dd','caption'}
nom=lambda c:c.strip('/').replace('/','_')+'.html'
def lit(u):
    u=quote(u,safe=':/?&=%#')
    with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=60) as r:return r.read()
manques=[]
def image(u,fichier=None):
    f=fichier or 'contenu/img/'+hashlib.md5(u.encode()).hexdigest()[:8]+'-'+re.sub(r'[^\w.\-]','_',unquote(urlsplit(u).path).split('/')[-1])
    if not os.path.exists(f):
        try:
            d=lit(u);open(f,'wb').write(d)
        except Exception as e:
            manques.append(f'{u} ({e})');return u
    return f
class Extrait(HTMLParser):
    def __init__(s,base):
        super().__init__();s.base,s.n,s.saute,s.out=base,0,0,[]
    def handle_starttag(s,t,a):
        a=dict(a)
        if not s.n:
            if 'entry-content' in (a.get('class') or '').split():s.n=1
            return
        if t not in VIDE:s.n+=1
        if t in('script','style','form','nav') and not s.saute:s.saute=s.n
        if s.saute:return
        if t in('iframe','video','source') and a.get('src'):
            s.out.append(f'<a href="{html.escape(urljoin(s.base,a["src"]))}" target="_blank">Voir la vidéo ou le document</a>');return
        if t not in GARDE:return
        att={k:a[k] for k in('alt','colspan','rowspan') if a.get(k)}
        if t=='img' and a.get('src'):
            u=urljoin(s.base,a['src']);att['src']=image(u) if u.startswith(S) else u;att['loading']='lazy'
        if t=='a' and a.get('href'):
            u=urljoin(s.base,a['href']);chemin=u[len(S):].split('#')[0] if u.startswith(S) else None
            if chemin in PAGES:att['href']='#p/'+chemin
            elif u.startswith(('http:','https:','mailto:')):
                att['href']=image(u) if chemin and u.lower().endswith(IMG) else u;att['target']='_blank'
        s.out.append('<'+t+''.join(f' {k}="{html.escape(v)}"' for k,v in att.items())+'>')
    def handle_endtag(s,t):
        if not s.n or t in VIDE:return
        if not s.saute and t in GARDE and s.n>1:s.out.append(f'</{t}>')
        if s.saute==s.n:s.saute=0
        s.n-=1
    def handle_data(s,d):
        if s.n and not s.saute:s.out.append(html.escape(d,quote=False))
os.makedirs('contenu/img',exist_ok=True)
for i,c in enumerate(PAGES,1):
    print(f'{i}/{len(PAGES)} {c}',flush=True)
    try:
        e=Extrait(urljoin(S,c));e.feed(lit(e.base).decode('utf-8','replace'))
        if not ''.join(e.out).strip():raise ValueError('contenu vide')
        open('contenu/'+nom(c),'w',encoding='utf-8').write(''.join(e.out))
    except Exception as x:manques.append(f'{c} ({x})')
image(S+'wp-content/uploads/Cap-Fagnet-2.jpg','contenu/img/accueil.jpg')
f=sorted(os.path.join(d,n).replace('\\','/') for d,_,l in os.walk('contenu') for n in l if n!='liste.json')
json.dump(f,open('contenu/liste.json','w'))
sw=open('sw.js',encoding='utf-8').read()
open('sw.js','w',encoding='utf-8').write(re.sub(r"craie-cache-v[\w\-]+",f'craie-cache-v{int(time.time())}',sw))
print(f'{len(f)} fichiers. Manques : {len(manques)}',*manques,sep='\n')
