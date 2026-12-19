"""Quando cada efeito toca. Só usa cenas (S) e marcos, nunca palavras."""
seg=lambda a,b:max(.15,(b-a)/30)
def ferve(d,n=9):
    x=np.zeros(int(d*sr)+sr)
    for k in range(int(d*n)):
        b=bolha(); i=int(r.uniform(0,d)*sr); x[i:i+len(b)]+=b*r.uniform(.4,1)
    return x[:int(d*sr)]
import json as _j
O=_j.load(open(__import__('pathlib').Path(__file__).with_name('original.json')))
og=lambda t:(t+(O['a'] if t<O['corte'] else O['b']))*30
toque_=lambda: tom(210,90,.09,5)+.3*nz(.09,900,5000,'cai')
def rival(t,p): E_(og(t)-16,whoosh(.4,3500),.35,'entra',p); E_(og(t)-1,baque(),.35,'pousa',p); E_(og(t),tom(240,620,.4,1),.2,'sobe'); E_(og(t)+6,sino(1320,.5),.22,'ganha'); E_(og(t)+7,tom(420,220,.35,2),.16,'perde',p)
def graos(d,n=45):
    x=np.zeros(int(d*sr)+sr)
    for k in range(int(d*n)):
        b=nz(.025,2500,9000,'cai'); i=int(r.uniform(0,d)*sr); x[i:i+len(b)]+=b*r.uniform(.3,1)
    return x[:int(d*sr)]
E_(0,graos(seg(0,S['q2'])),.5,'graos'); E_(marco('surpreender')-4,pop(480),.5,'pula'); E_(marco('surpreender')-2,sino(1175,.5),.22,'pula')
E_(S['q2'],whoosh(.3),.32,'w'); E_(marco('corpo')-14,pop(330),.5,'janela'); E_(marco('corpo')-12,baque(),.3,'janela')
E_(S['q3'],whoosh(.3),.32,'w')
for i in range(7): E_(marco('dias')-27+i*4,pop(380+55*i),.36,'dia',-.5+.16*i)
E_(S['q6'],whoosh(.3),.3,'w'); E_(marco('absorver')-6,ferve(seg(marco('absorver')-6,S['q7']),12),.4,'bebe')
for i in range(2): E_(marco('absorver')+i*14,gole(),.35,'gole')
E_(marco('gel')-3,gosma(),.55,'gel'); E_(marco('gel')-3,pop(260),.4,'gel'); E_(marco('estomago')-8,whoosh(.4,3000),.35,'entra'); E_(marco('estomago')+2,gosma(),.35,'pousa')
E_(S['q11'],fogo(seg(S['q11'],marco('inflamacao')+4)),.32,'fogo',.4); E_(marco('inflamacao')-14,chiado(seg(marco('inflamacao')-14,S['q12'])),.3,'apaga',.2)
for k in range(5): E_(S['q15']+k*5,tom(160,120,.06,4)+.3*nz(.06,1000,5000,'cai'),.34,'trilho')
E_(S['q15'],whoosh(1.0,3000),.35,'desce'); E_(marco('glicemia')+14,sino(784,.8),.2,'calmo'); E_(marco('glicemia')+20,sino(988,.8),.18,'calmo')
for k in range(int((S['q17']-S['q16'])/14)): E_(S['q16']+k*14,tom(70,42,.14,4),.55,'coracao'); E_(S['q16']+5+k*14,tom(62,40,.12,4),.4,'coracao')
for k in range(6): E_(marco('colesterol')+k*3,pop(300+50*k),.28,'limpa',-.6+.24*k)
E_(S['q18'],whoosh(.3),.3,'w'); E_(marco('comida')-10,graos(.6),.5,'graos'); E_(og(36.8),whoosh(.4,3500),.4,'troca');
E_(S['q19'],whoosh(.3),.3,'w'); E_(S['q19']+4,graos(.4,60),.4,'graos'); E_(marco('crua')-4,pop(560),.42,'pula')

# cortes secos, nos mesmos quadros do original
for c in ('q2','q4','q6','q7','q9','q11','q12','q14','q14b','q15','q17','q18','q20','q20b','q21'): E_(S[c]-2,whoosh(.2),.14,'corte')
rival(6.95,-.5); rival(8.95,.5); rival(21.5,-.5); rival(23.6,.5)
for m in (og(6.95)+5,og(8.95)-1,og(21.5)+5,og(23.6)-5): E_(m,carimbo(),.35,'etiqueta')
a=marco('satisfeito'); E_(a-8,whoosh(.4,3000),.3,'relogio',.5); E_(a+6,nz(.16,900,6000,'cai'),.32,'risca',.5); E_(a+10,nz(.16,900,6000,'cai'),.32,'risca',.5)
for k in range(int((S['q9']-a-2)/6)): E_(a+2+k*6,tom(1500 if k%2 else 1200,1000,.03,5),.22,'relogio',.5)
E_(og(15.75),pop(420),.35,'ovo',.4); E_(og(16.0),tom(130,260,.3,2),.35,'levanta',-.3); E_(og(16.0)+8,sino(520,.6),.28,'ferro',-.3); E_(og(16.0)+6,carimbo(),.35,'etiqueta'); E_(og(17.5),whoosh(.4,4000),.42,'voa',.5)
E_(og(17.95),splash(),.4,'salmao',.5); E_(og(17.95)+3,carimbo(),.35,'etiqueta')
for k in range(3): E_(og(17.95)+16+k*12,toque_(),.35,'peixe',.4)
E_(S['q14']+1,whoosh(.3,3500),.3,'colher',-.4); E_(S['q14']+8,sino(1900,.45),.22,'colher'); E_(S['q14b'],graos(.8,70),.55,'graos')
for k in range(3): E_(S['q14b']+20+k*9,gosma(),.25,'digere')
E_(og(36.8)+12,sino(1568,.7),.22,'doce',.4)
h=marco('hidratar')-6; E_(h,tom(800,260,.3,1.5),.22,'cai'); E_(h+6,splash(),.6,'tchibum'); E_(h+10,ferve(seg(h+10,S['q20b']),8),.28,'banho'); E_(marco('vinte')+1,carimbo(),.4,'etiqueta',-.3)
for k in range(4): E_(marco('vinte')+3+k*4,tom(1500 if k%2 else 1200,1000,.03,5),.28,'relogio',.4)
E_(S['q20b']+1,sino(1047,.8),.28,'plim'); E_(S['q20b']+5,sino(1568,.9),.22,'plim')
g=marco('segue')-4; E_(g,whoosh(.3,3500),.35,'cresce'); E_(og(49.05)+5,pop(300),.35,'oculos'); E_(og(49.05)+9,carimbo(),.42,'perfil'); E_(og(49.05)+11,sino(1320,1.1),.26,'fim')