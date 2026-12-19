"""Quando cada efeito toca. Só usa cenas (S) e marcos, nunca palavras."""
seg=lambda a,b:max(.15,(b-a)/30)
def ferve(d,n=9):
    x=np.zeros(int(d*sr)+sr)
    for k in range(int(d*n)):
        b=bolha(); i=int(r.uniform(0,d)*sr); x[i:i+len(b)]+=b*r.uniform(.4,1)
    return x[:int(d*sr)]
def tesoura(): x=np.zeros(int(.16*sr)); a=nz(.05,3500,11000,'cai'); b=.8*sino(3100,.1); x[:len(a)]+=a; i=int(.05*sr); x[i:i+len(b)]+=b[:len(x)-i]; return x
# 1 panela na barriga
E_(0,whoosh(.4),.35,'w'); E_(marco('panela')-3,pop(440),.55,'pop'); E_(marco('panela')+1,sino(880,.5),.22,'panela'); E_(marco('panela')+4,ferve(seg(marco('panela')+4,S['c2b'])),.3,'ferve')
# 2 fogo apaga, ácido entra
E_(S['c2b'],whoosh(.3),.35,'w'); E_(S['c2b'],fogo(seg(S['c2b'],marco('fogo')+4)),.38,'fogo'); E_(marco('fogo')+2,chiado(.7),.3,'apaga')
E_(marco('acido')-1,baque(),.65,'tampa'); E_(marco('acido'),splash(),.5,'acido'); E_(marco('acido')+1,sino(620,.9),.3,'tampa'); E_(marco('acido')+3,ferve(seg(marco('acido')+3,S['c2c']),14),.4,'ferve')
# 3 lâmina
E_(S['c2c'],whoosh(.3),.35,'w'); E_(marco('forte')+6,splash(),.5,'cai'); E_(marco('forte')+7,sino(1900,.5),.25,'metal'); E_(marco('forte')+18,carimbo(),.42,'carimbo',-.5)
E_(marco('corroer')-4,chiado(seg(marco('corroer')-4,S['c2d'])),.26,'corroi'); E_(marco('corroer'),ferve(seg(marco('corroer'),S['c2d']),12),.35,'ferve')
# 4 tesourinhas chegam
E_(S['c2d'],whoosh(.3),.35,'w')
for i in range(5): E_(marco('equipe')-8+i*5,whoosh(.25,3500),.28,'chega',-.3+.25*i); E_(marco('equipe')+8+i*5,tesoura(),.42,'tesoura',-.3+.25*i)
for k in range(int((marco('pepsina')-marco('equipe')-36)/11)): E_(marco('equipe')+36+k*11,tesoura(),.22,'tesoura',r.uniform(-.5,.7))
E_(marco('pepsina')+5,carimbo(),.55,'carimbo'); E_(marco('pepsina')+2,corneta(659,.12),.18,'corneta'); E_(marco('pepsina')+6,corneta(880,.3),.18,'corneta')
# 5 picando
E_(S['c2e']+8,splash(),.6,'bife'); E_(S['c2e']+12,ferve(seg(S['c2e']+12,S['c2f']),9),.3,'ferve'); E_(marco('amolece'),gosma(),.35,'amolece')
for k in range(int((S['c2f']-marco('picam'))/5)): E_(marco('picam')+k*5,tesoura(),.42,'pica',-.6 if k%2 else .6)
E_(marco('picam')+5,carimbo(),.5,'carimbo')
# 6 sopa
E_(S['c2f'],whoosh(.3),.35,'w')
for k in range(int((marco('sopa')-marco('horas'))/4)+1): E_(marco('horas')-4+k*4,tom(1500 if k%2 else 1200,1000,.03,5),.32,'relogio',-.5)
E_(marco('sopa')-2,splash(),.4,'sopa',.3); E_(marco('sopa')+2,sino(1320,.8),.3,'plim',.3)
# 7 o problema
E_(S['c2g'],rasga(),.45,'rasgo'); E_(marco('problema')-2,alarme(.75),.14,'alarme'); E_(marco('problema')-1,baque(),.5,'baque')
for i in range(6): E_(marco('feito')-4+i*3,pop(360+50*i),.3,'pergunta',-.7+.28*i)
E_(marco('feito')+4,tom(420,230,.5,2),.2,'duvida')
# 8 três cartões
for i,m in enumerate(('musculo','celulas','proteina')): E_(marco(m)-5,whoosh(.2,3500),.3,'cartao',-.6+.6*i); E_(marco(m)-2,baque(),.4+.1*i,'cartao',-.6+.6*i); E_(marco(m)+7,carimbo(),.35,'nome',-.6+.6*i)
E_(marco('proteina')+3,tom(110,50,1.0,3),.45,'tcham')
# 9 parecidos
E_(S['c2i'],whoosh(.3),.35,'w'); E_(marco('voce')+5,carimbo(),.6,'carimbo'); E_(marco('parecidos')-2,pop(520),.45,'igual'); E_(marco('parecidos')+3,tom(520,300,.35,2),.25,'ops')
# 10 fogo na caixa
E_(S['c2j'],rasga(),.45,'rasgo'); E_(marco('guardar')+8,baque(),.55,'cai'); E_(marco('guardar')+8,fogo(seg(marco('guardar')+8,S['c2k'])),.34,'fogo'); E_(marco('errado')-30,riser(.66),.22,'riser'); E_(marco('errado')-8,whoosh(.6,2500),.55,'labareda'); E_(marco('errado')-4,chiado(.8),.22,'queima')
# 11 almoça, janta
E_(S['c2k'],whoosh(.3),.35,'w'); E_(S['c2k']+3,sino(1250,.5),.22,'sol',.5); E_(marco('almoca')+3,sino(2300,.18),.2,'talher'); E_(marco('almoca')+9,sino(2600,.15),.18,'talher')
E_(marco('janta')-4,pop(300),.45,'noite',.5); E_(marco('janta')+4,sino(2300,.18),.2,'talher'); E_(marco('janta')+10,sino(2600,.15),.18,'talher')
E_(marco('inteiro')-3,corneta(523,.1),.18,'viva'); E_(marco('inteiro')+1,corneta(784,.22),.18,'viva')
for i in range(4): E_(marco('como')+i*2,pop(420+80*i),.35,'como',-.6+.4*i)
# 12 ferro cai, gosma entra
E_(marco('armadura')-4,baque(),.6,'armadura'); E_(marco('armadura')-2,espada(),.35,'armadura')
q=marco('ferro')+3; E_(q,tom(700,200,.4,2),.25,'solta')
for i,(a,h) in enumerate(((13,760),(16,980))): E_(q+a,sino(h,.45),.34-.05*i,'lata',-.2+.15*i)
E_(q+13,baque(),.45,'lata'); E_(marco('gosma')-10,riser(.36),.25,'riser'); E_(marco('gosma'),gosma(),.7,'gosma'); E_(marco('gosma')+1,splash(),.45,'gosma'); E_(marco('gosma')+5,carimbo(),.6,'carimbo')
# 13 na cabeça
E_(S['c2m'],whoosh(.3),.35,'w'); E_(marco('guarda')-2,tom(900,350,.25,1.5),.2,'cai',-.3); E_(marco('guarda')+6,gosma(),.65,'ploft',-.3); E_(marco('guarda')+6,baque(),.3,'ploft',-.3)
E_(marco('bacteria')-6,whoosh(.4,2500),.4,'bacteria',.4); E_(marco('bacteria')-1,tom(95,38,1.2,3),.45,'grave'); E_(marco('furar'),broca(seg(marco('furar'),S['fim']-4)),.3,'broca',.3)
