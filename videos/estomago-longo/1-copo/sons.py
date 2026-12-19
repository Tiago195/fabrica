"""Quando cada efeito toca. Só usa cenas (S) e marcos, nunca palavras."""
seg=lambda a,b:max(.15,(b-a)/30)
def grilos(d):
    t=t_(d); return np.sin(2*np.pi*4200*t)*(np.sin(2*np.pi*28*t)>0)*((t*1.4)%1<.35)*np.minimum(1,t*3)*np.minimum(1,(d-t)*3)
# 1 hospital à noite
E_(0,vento(seg(0,S['c1b'])),.2,'vento'); E_(0,grilos(seg(0,S['c1b'])),.035,'grilos',.5); E_(0,tom(95,45,1.8,2.5),.4,'grave'); E_(marco('australia')+9,carimbo(),.5,'carimbo')
# 2 o copo
E_(S['c1b'],whoosh(.3),.3,'w'); E_(S['c1b']+3,tom(1900,1500,.04,6),.3,'luz'); E_(marco('copo')-10,whoosh(.4,2500),.3,'braco'); E_(marco('copo')+6,sino(1650,.6),.22,'vidro')
for i in range(4): E_(marco('copo')+14+i*9,bolha(),.28,'bolha',.2)
# 3 bactérias
E_(S['c1c'],whoosh(.35),.4,'w')
for i in range(11): E_(marco('bacterias')-10+i*3,bolha(),.38,'bacteria',-.5+.1*i)
for i in range(6): E_(S['c1c']+8+i*8,bolha(),.18,'bolha',-.2)
E_(marco('paciente')-14,whoosh(.35,3000),.42,'foto',.5); E_(marco('paciente')+5,carimbo(),.5,'carimbo',.3)
# 4 respira e bebe: quase silêncio antes do gole
E_(S['c1d'],whoosh(.3),.3,'w'); E_(marco('respira'),nz(max(.4,seg(marco('respira'),marco('bebe')-8)),500,3200,'sobe'),.2,'inspira')
E_(marco('bebe')-6,whoosh(.25),.35,'copo')
for i in range(3): E_(marco('bebe')+5+i*10,gole(),.6,'gole')
E_(marco('tudo')+5,carimbo(),.6,'carimbo')
# 5 segredo
E_(S['c1e'],whoosh(.3),.35,'w'); E_(marco('mandou')+4,nz(.55,3000,9000,'sino'),.2,'shh',-.4); E_(marco('mandou')+6,pop(420),.35,'pop',-.4)
E_(marco('sabia')-28,whoosh(.45,3000),.4,'divide',.3); E_(marco('sabia')-16,grilos(seg(marco('sabia')-16,S['c1f'])),.04,'grilos',.5); E_(marco('sabia'),pop(560),.45,'pop',.4)
# 6 por quê?
E_(S['c1f'],baque(),.5,'baque')
for i in range(9): E_(S['c1f']+2+i*2,pop(380+60*i),.28,'pergunta',-.8+.2*i)
# 7 ninguém levava a sério
E_(S['c1g'],whoosh(.3),.35,'w'); E_(marco('provar')-4,pop(480),.4,'quadro')
for i in range(5): E_(marco('provar')+2+i*4,nz(.09,2000,7000,'sino'),.22,'giz',-.2)
for i in range(3): E_(marco('serio')-9+i*5,carimbo(),.42,'sera',.2+.25*i)
E_(marco('serio')+8,tom(330,200,.5,2),.25,'murcha')
# 8 cortina
E_(S['c1h'],rasga(),.45,'rasgo')
d0=marco('estranha')-18
for k in range(int((d0-S['c1h']-8)/3)): E_(S['c1h']+8+k*3,tambor(),.08+.0075*k,'rufo')
E_(d0,whoosh(.9,3500),.5,'cortina'); E_(d0+24,corneta(523,.12),.22,'fanfarra'); E_(d0+28,corneta(784,.35),.24,'fanfarra')
# 9 não come você?
E_(S['c1i'],baque(),.6,'baque'); E_(marco('come')+5,carimbo(),.5,'carimbo'); E_(marco('come')+12,espada(),.3,'garfo',.1); E_(marco('come')+22,dentes(min(1.6,seg(marco('come')+22,S['c1j']-6))),.22,'dentes',.6)
# 10 título
E_(S['c1j'],whoosh(.35),.4,'w'); E_(S['c1j']+8,tom(1200,900,.06,5),.35,'capacete',-.5); E_(S['c1j']+11,carimbo(),.5,'placa',.3); E_(marco('literal')-3,gosma(),.45,'gosma',-.4); E_(marco('literal')+5,carimbo(),.65,'placa',.3)
for i,n in enumerate((784,988,1175,1568)): E_(marco('literal')+12+i*3,sino(n,.7),.16,'brilho')
