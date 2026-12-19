"""Quando cada efeito toca. Só usa cenas (S) e marcos, nunca palavras."""
seg=lambda a,b:max(.15,(b-a)/30)
# 1 fogo e frio
E_(0,fogo(seg(0,S['c1b'])),.34,'fogo'); E_(1,whoosh(.4),.5,'zoom'); E_(marco('fogo'),baque(),.6,'baque'); E_(marco('fogo')-20,riser(.66),.22,'riser'); E_(marco('fogo')+2,chiado(.35),.22,'estouro')
E_(S['c1b'],sino(1700,.6),.2,'gelo'); E_(S['c1b'],vento(seg(S['c1b'],S['c2a'])),.3,'vento'); E_(marco('treme'),dentes(seg(marco('treme'),S['c2a'])),.3,'dentes'); E_(marco('treme')+5,carimbo(),.6,'carimbo')
# 2 de propósito
E_(S['c2a'],whoosh(.3),.4,'w')
for i in range(3): E_(S['c2a']+3+i*4,pop(420+90*i),.35,'pop',-.5+.2*i)
E_(marco('defeito')-14,pop(520),.4,'pop'); E_(marco('defeito'),nz(.22,1500,8000,'sino'),.5,'risco'); E_(marco('defeito')+3,baque(),.35,'baque')
E_(S['c2b'],whoosh(.3),.35,'w'); E_(marco('liga')-3,alavanca(),.85,'alavanca'); E_(marco('liga')+6,fogo(seg(marco('liga')+6,S['c3a'])),.28,'fogo'); E_(marco('liga')+7,whoosh(.5,3000),.5,'acende')
# 3 castelo
E_(S['c3a'],rasga(),.5,'rasgo'); E_(marco('castelo')-2,corneta(392,.16),.2,'corneta'); E_(marco('castelo')+3,corneta(523,.3),.2,'corneta'); E_(marco('castelo')+5,carimbo(),.5,'carimbo')
for i in range(7): E_(marco('castelo')-4+i*4,tom(180+20*i,90,.16,3),.3,'invasor',-.6 if i%2 else .6)
for k in range(3):
    if marco('invadido')+6+k*9<S['c3b']: E_(marco('invadido')+6+k*9,tambor(),.45,'tambor')
E_(S['c3b'],whoosh(.3),.4,'w'); E_(marco('guarda'),pop(480),.4,'pop'); E_(marco('guarda')+8,alarme(seg(marco('guarda')+8,marco('aumenta')-2)),.1,'alarme')
for k in range(10): E_(marco('aumenta')+k*2,tom(1500+90*k,1300,.03,4),.3,'catraca')
E_(marco('aumenta')+20,sino(980,.8),.32,'plim'); E_(marco('aumenta')+2,riser(.66),.18,'riser')
# 4 tremor
E_(S['c4a'],whoosh(.3),.4,'w'); E_(S['c4a']+5,pop(620),.35,'pop'); E_(S['c4a']+14,pop(420),.35,'pop'); E_(marco('gelado'),sino(1500,.7),.25,'gelo'); E_(marco('gelado')+2,dentes(seg(marco('gelado')+2,S['c4b'])),.24,'dentes'); E_(marco('gelado'),vento(seg(marco('gelado'),S['c4b'])),.28,'vento')
E_(S['c4b'],fogo(seg(S['c4b'],S['c5a'])),.3,'fogo'); E_(S['c4b'],whoosh(.3),.35,'w'); E_(marco('tremer')+5,carimbo(),.55,'carimbo')
for k in range(int((S['c5a']-marco('tremer')-14)/12)+1): E_(marco('tremer')+14+k*12,tom(240,110,.1,3)+.4*tom(900,500,.1,6),.38,'lenha',.2); E_(marco('tremer')+4+k*12,whoosh(.18,2500),.2,'pa',-.5)
# 5 batalha
E_(S['c5a'],whoosh(.35),.4,'w')
for i in range(5): E_(S['c5a']+[2,13,20,48,56][i],bolha(),.4,'multiplica',[0,-.6,.6,-.3,.3][i])
E_(marco('invasores'),tom(520,130,1.1,1.2),.22,'cansaco'); E_(marco('devagar'),pop(330),.5,'pop'); E_(marco('devagar')+1,tom(300,90,.6,2),.28,'lento')
E_(S['c5b'],corneta(523,.12),.22,'corneta'); E_(S['c5b']+5,corneta(659,.12),.22,'corneta'); E_(S['c5b']+10,corneta(784,.3),.24,'corneta'); E_(marco('soldados')+5,carimbo(),.5,'carimbo')
for k in range(int((S['c6a']-S['c5b'])/8)): E_(S['c5b']+k*8,tambor(),.42,'marcha')
E_(marco('melhor')-2,whoosh(.25),.5,'golpe'); E_(marco('melhor')+3,espada(),.4,'espada'); E_(marco('melhor')+3,baque(),.7,'baque')
# 6 freio e alerta: som mais contido
E_(S['c6a'],rasga(),.45,'rasgo'); E_(marco('heroina'),pop(560),.45,'pop')
for i,n in enumerate((784,988,1175)): E_(marco('heroina')+2+i*4,sino(n*1.5,.5),.14,'brilho')
E_(marco('quase'),tom(420,300,.22,2),.3,'duvida')
E_(S['c6b'],fogo(seg(S['c6b'],S['c6c'])),.42,'fogo'); E_(marco('queima')-24,riser(.8),.28,'riser'); E_(marco('queima'),whoosh(.6,2500),.6,'labareda'); E_(marco('queima')+2,baque(),.6,'baque')
E_(S['c6c'],whoosh(.3),.35,'w')
for i,m in enumerate(('alta','passa','bebe')): E_(S['c6c']+3 if m=='alta' else marco(m)-4,tom(330-25*i,165,.2,3)+.3*nz(.2,800,4000,'cai'),.5,'cartao',-.5+.5*i)
E_(marco('medico')-8,whoosh(.4,3000),.35,'w'); E_(marco('medico')+5,carimbo(),.5,'carimbo')
# 7 malária
E_(S['c7a'],rasga(),.45,'rasgo'); E_(S['c7a']+4,tom(95,38,1.4,3.5),.42,'grave'); E_(S['c7a']+14,mosquito(seg(S['c7a']+14,S['c7b']-2)),.13,'mosquito',.4)
for q in range(S['c7a']+30,S['c7b']-8,30): E_(q,tom(75,45,.16,3),.42,'coracao'); E_(q+6,tom(65,40,.16,3),.28,'coracao')
E_(marco('malaria'),sino(220,.7),.35,'tam'); E_(marco('malaria')+1,pop(380),.35,'pop'); E_(marco('causar'),whoosh(.3,2500),.35,'chama'); E_(S['c7b']-20,riser(.66),.3,'riser')
for i,(n,d) in enumerate(((523,.09),(659,.09),(784,.09),(1047,.42))): E_(S['c7b']+i*3,corneta(n,d),.26,'fanfarra')
E_(marco('nobel')+5,carimbo(),.5,'carimbo')
for k in range(8): E_(S['c7b']+4+k*3,sino(1400+r.uniform(0,900),.3),.07,'confete',r.uniform(-.8,.8))
E_(S['c7c'],whoosh(.3),.4,'w'); E_(S['c7c']+5,pop(450),.45,'pop'); E_(marco('completo'),baque(),.5,'baque'); E_(marco('completo')+9,sino(1250,.8),.25,'plim')
for k in range(3): E_(marco('completo')+10+k*19,pop(600),.25,'seta')
