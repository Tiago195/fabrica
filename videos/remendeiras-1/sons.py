"""Quando cada efeito toca. Só usa cenas (S) e marcos, nunca palavras."""
seg=lambda a,b:max(.15,(b-a)/30)
def grilos(d): t=t_(d); return np.sin(2*np.pi*4200*t)*(np.sin(2*np.pi*28*t)>0)*((t*1.4)%1<.35)*np.minimum(1,t*3)*np.minimum(1,(d-t)*3)
def tesoura(): x=np.zeros(int(.16*sr)); a=nz(.05,3500,11000,'cai'); b=.8*sino(3100,.1); x[:len(a)]+=a; i=int(.05*sr); x[i:i+len(b)]+=b[:len(x)-i]; return x
def abismo(d): t=t_(d); return (np.sin(2*np.pi*46*t)+.6*np.sin(2*np.pi*69.5*t+np.sin(2*np.pi*.4*t)*2)+.5*nz(d,60,240,'sino',.3))*np.minimum(1,t*2)*np.minimum(1,(d-t)*3)
def asas(d): t=t_(d); return nz(d,120,900,'sino',.3)*(.15+.85*np.maximum(0,np.sin(2*np.pi*5*t))**2)
def rugido(): t=t_(1.3); f=95-35*t; x=np.tanh(3*np.sin(2*np.pi*np.cumsum(f*(1+.12*np.sin(2*np.pi*31*t)))/sr)); return filt(x+.5*r.normal(0,1,len(t)),60,1400)*np.minimum(1,t*12)*np.exp(-1.8*t)
def ponto(): return .5*nz(.07,2000,8000,'cai')+tom(900,1500,.07,5)
# ambiente: noite, dia e o lado de fora
E_(0,vento(seg(0,S['r2a'])),.16,'noite'); E_(0,grilos(seg(0,marco('rasgar'))),.05,'grilos',.4)
E_(S['r3b'],vento(seg(S['r3b'],S['r4a'])),.15,'noite'); E_(S['r4a'],vento(seg(S['r4a'],S['r6b'])),.3,'ventania')
# 1 o céu rasga
q=marco('rasgar')-4; E_(q,rasga(),1.0,'rasgo'); E_(q+3,rasga(),.7,'rasgo',.4); E_(q,baque(),.7,'rasgo'); E_(q+6,abismo(seg(q+6,S['r1b'])),.35,'abismo')
# 2 os três
for i in range(3): E_(marco('tres')-4+i*4,whoosh(.2,3500),.35,'entra',-.6+.6*i); E_(marco('tres')+2+i*4,tambor(),.8,'pisa',-.6+.6*i)
E_(marco('odeiam')-3,nz(.35,1500,9000,'cai'),.6,'raio'); E_(marco('odeiam')-3,tom(1800,300,.2,3),.35,'raio'); E_(marco('odeiam')+5,tom(330,165,.5,2),.3,'humpf')
# 3 a 5 apresentações
E_(S['r2a'],whoosh(.3),.45,'w'); E_(S['r2a']+5,carimbo(),.5,'nome',-.4); E_(marco('agulha')-4,espada(),.7,'agulha',.4); E_(marco('agulha')+2,sino(2200,1.0),.35,'brilho',.4)
E_(S['r2b'],whoosh(.3),.45,'w'); E_(S['r2b']+5,carimbo(),.5,'nome',-.4)
for k in range(5): E_(marco('tesoura')-2+k*6,tesoura(),.75,'tesoura',.4)
E_(S['r2c'],whoosh(.3),.45,'w'); E_(marco('dora')+2,carimbo(),.5,'nome'); E_(marco('carretel')-4,pop(620),.6,'carretel',.3); E_(marco('carretel')+1,sino(1320,.6),.3,'carretel',.3)
for k in range(14): E_(marco('acaba')-14+k*2.4,tom(500+60*k,560+60*k,.05,4),.28,'desenrola',-.6+.09*k)
# 6 de dia
E_(S['r3a'],rasga(),.5,'troca')
for k in range(5): E_(S['r3a']+8+k*11,tom(2300+200*(k%3),3100,.09,3),.14,'passaro',.6 if k%2 else -.6); E_(S['r3a']+11+k*11,tom(2900,2400,.07,3),.12,'passaro',.6 if k%2 else -.6)
E_(marco('fingem')-4,whoosh(.3,2500),.35,'vira')
for k in range(5): E_(marco('fingem')+6+k*8,tom((880,988,784,988,1046)[k],(900,1010,790,1000,1060)[k],.2,1.2),.16,'assobio',-.5)
# 7 armadura
E_(S['r3b'],whoosh(.35),.4,'w'); E_(marco('aparece')-4,rasga(),.75,'rasgo'); E_(marco('vira')-24,riser(.8),.45,'riser')
for k in range(9): E_(marco('vira')-22+k*2.4,ponto(),.4,'costura',r.uniform(-.7,.7))
E_(marco('vira'),baque(),.9,'armadura'); E_(marco('vira'),sino(660,1.1),.35,'armadura')
for i,n in enumerate((392,523,659,784)): E_(marco('vira')+3+i*3,corneta(n,.12 if i<3 else .5),.26,'heroi')
E_(marco('vira')+5,carimbo(),.6,'titulo')
# 8 o maior rasgo
m=marco('maior')-5; E_(S['r4a'],rasga(),.5,'troca'); E_(m,rasga(),1.0,'rasgo',-.4); E_(m+4,rasga(),1.0,'rasgo',.4); E_(m+8,rasga(),.7,'rasgo'); E_(m,tom(90,32,1.5,2),.9,'grave'); E_(m+6,abismo(seg(m+6,S['r4b'])),.5,'abismo')
# 9 a traça
E_(S['r4b'],abismo(seg(S['r4b'],marco('saindo'))),.5,'abismo')
for i in range(2): E_(marco('coisa')-4+i*4,pop(240-40*i),.7,'olho',-.3+.6*i)
E_(marco('saindo')-18,riser(.55),.4,'riser'); E_(marco('saindo')-3,baque(),1.0,'sai'); E_(marco('saindo')-2,rugido(),.8,'rugido'); E_(marco('saindo'),asas(seg(marco('saindo'),S['r5a'])),.5,'asas')
# 10 o plano
E_(S['r5a'],whoosh(.3),.4,'w'); E_(S['r5a'],asas(seg(S['r5a'],S['r5b'])),.22,'asas',.5); E_(marco('grita')-4,pop(500),.6,'balao',-.4)
for k in range(4): E_(marco('grita')+k*5,tom((520,640,580,700)[k],(600,560,690,600)[k],.12,2),.35,'grito',-.4)
for k in range(5): E_(marco('escuta')-8+k*5,tesoura(),.5,'tesoura',.5)
E_(marco('escuta')-4,whoosh(.6,3500),.7,'corre',.5)
# 11 Dora some: puf e quase silêncio
E_(marco('some')-2,nz(.5,200,3800,'cai'),.9,'puf'); E_(marco('some')-2,pop(380),.5,'puf'); E_(marco('some')+3,tom(400,1500,.55,1.2),.28,'fio sobe')
E_(marco('some')+20,sino(523,1.4),.2,'vazio'); E_(marco('some')+32,sino(392,1.6),.2,'vazio')
# 12 a mãozinha
E_(S['r6a'],rasga(),.45,'troca'); E_(S['r6a']+6,abismo(seg(S['r6a']+6,S['r6b'])),.42,'abismo'); E_(marco('alto')-6,whoosh(1.6,1500),.35,'sobe')
h=marco('maozinha')-4; E_(h,pop(520),.6,'mao',.3); E_(h+3,tambor(),.5,'agarra',.3)
for k in range(5): E_(h+14+k*9,tom(130+12*k,120,.1,3),.4,'range',.3)
# 13 do lado de fora
E_(S['r6b'],abismo(seg(S['r6b'],S['fim'])),.7,'abismo'); E_(marco('fora')-2,sino(294,2.0),.25,'vazio')
v=marco('fora')+14; E_(v-12,riser(.4),.35,'riser')
for i in range(2): E_(v+i*2,baque(),1.0,'olhos',-.4+.8*i)
E_(v,tom(82,30,1.8,1.6),1.0,'grave'); E_(v+3,rugido(),.45,'rugido'); E_(v+18,carimbo(),.55,'continua')
