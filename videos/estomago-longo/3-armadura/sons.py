"""Quando cada efeito toca. Só usa cenas (S) e marcos, nunca palavras."""
seg=lambda a,b:max(.15,(b-a)/30)
def ferve(d,n=9):
    x=np.zeros(int(d*sr)+sr)
    for k in range(int(d*n)):
        b=bolha(); i=int(r.uniform(0,d)*sr); x[i:i+len(b)]+=b*r.uniform(.4,1)
    return x[:int(d*sr)]
def trovao(d=1.3): t=t_(d); x=filt(r.normal(0,1,len(t)),40,320); x/=abs(x).max(); return x*np.exp(-2.6*t)*(.7+.3*np.sin(2*np.pi*7*t))*np.minimum(1,t*60)
def chuva(d): t=t_(d); return nz(d,900,7000,'sino',.2)*np.minimum(1,t*4)*np.minimum(1,(d-t)*4)
# 1 muco cobre a parede
E_(0,ferve(seg(0,S['c3b']),6),.22,'ferve'); E_(marco('parede')+18,gosma(),.4,'gosma',-.4); E_(marco('muco')-8,gosma(),.5,'gosma',.2); E_(marco('muco')+4,carimbo(),.5,'carimbo')
# 2 meleca
E_(S['c3b'],whoosh(.3),.35,'w'); E_(marco('meleca')-2,gosma(),.55,'meleca'); E_(marco('meleca')+14,tom(500,180,.6,1.5),.2,'escorre'); E_(marco('grudenta')-2,tom(160,520,.32,1.5),.35,'bolha'); E_(marco('grudenta')+6,pop(300),.4,'bolha')
# 3 nojento, mas protege
E_(S['c3c'],whoosh(.3),.35,'w'); E_(marco('nojento')+2,gosma(),.4,'eca'); q=marco('protege')-4; E_(q,whoosh(.4,3000),.45,'capa'); E_(q+3,corneta(523,.12),.18,'heroi'); E_(q+7,corneta(784,.3),.18,'heroi'); E_(q+9,carimbo(),.55,'carimbo')
for i in range(int((S['c3d']-q-12)/4)+1): E_(q+12+i*4,pop(260+40*(i%3)),.26,'quica',-.6 if i%2==0 else .6)
# 4 o ácido ataca
E_(S['c3d'],rasga(),.45,'rasgo'); E_(marco('assim')+12,chuva(seg(marco('assim')+12,S['c3e'])),.16,'chuva')
for m in (-2,10): E_(marco('ataca')+m,trovao(),.6,'trovao',-.4 if m<0 else .5)
E_(marco('ataca')-8,carimbo(),.45,'carimbo')
for i in range(int((S['c3e']-marco('assim')-17)/6)): E_(marco('assim')+17+i*6,pop(220+50*(i%4)),.2,'pingo',r.uniform(-.8,.8))
# 5 bicarbonato
E_(S['c3e'],whoosh(.3),.35,'w')
for i in range(13): E_(marco('soltam')-4+((i*5)%13)*2,pop(520+45*(i%6)),.26,'solta',-.8+.13*i)
E_(marco('bicarbonato')+3,carimbo(),.45,'carimbo')
# 6 limão
E_(S['c3f'],whoosh(.3),.3,'w'); E_(S['c3f']+3,sino(1700,.35),.2,'pote',-.5); b=marco('borbulha')-3; E_(b-6,gosma(),.22,'espreme'); E_(b+2,chiado(seg(b+2,S['c3g'])),.32,'efervesce'); E_(b+2,ferve(seg(b+2,S['c3g']),18),.4,'borbulha')
# 7 puf
E_(S['c3g'],whoosh(.35,2500),.3,'w'); E_(marco('gotinha')-4,tom(900,300,.7,1.2),.16,'desce')
for i in range(6): E_(S['c3g']+4+i*3,pop(560+40*i),.2,'bicarbonato',-.6+.24*i)
E_(marco('puf')-22,riser(.7),.2,'riser'); E_(marco('puf'),nz(.55,200,3500,'cai'),.75,'puf'); E_(marco('puf'),baque(),.45,'puf'); E_(marco('puf')+6,sino(1175,.9),.24,'calmo'); E_(marco('perde')+2,sino(1568,.9),.18,'calmo')
# 8 tempestade, depois quase silêncio
c=marco('coladinho'); E_(S['c3h'],chuva(seg(S['c3h'],c+10)),.3,'chuva'); E_(S['c3h'],vento(seg(S['c3h'],c+10)),.3,'vento')
for m in (S['c3h']+5,marco('tempestade')+2,marco('tempestade')+16):
    if m<c: E_(m,trovao(),.65,'trovao',r.uniform(-.5,.5))
E_(c-6,whoosh(.8,1800),.35,'mergulha')
for i,n in enumerate((784,659,523)): E_(marco('calmaria')-2+i*9,sino(n,1.1),.16,'ninar',-.3+.3*i)
# 9 a bactéria queria
E_(marco('bacteria')-8,whoosh(.4,2500),.4,'bacteria',-.5); E_(marco('bacteria')-2,tom(95,38,1.1,3),.42,'grave'); E_(marco('queria')-2,pop(420),.4,'sonho',.4); E_(marco('queria')+3,sino(988,.8),.2,'sonho',.4)
# 10 azulejo e rejunte
E_(S['c3j'],rasga(),.45,'rasgo'); E_(marco('apertadas')-4,whoosh(.35,3000),.4,'aperta'); E_(marco('apertadas')+5,baque(),.65,'aperta')
z=marco('azulejo')-2
for k in range(3): E_(z+k*5,nz(.2,700,3500,'sino'),.35,'espatula',-.7+.7*k)
E_(z+7,carimbo(),.55,'carimbo'); E_(z+20,sino(1568,.7),.22,'brilho')
# 11 não passa
E_(S['c3k'],whoosh(.3),.35,'w'); E_(S['c3k']+4,tom(700,330,.35,2),.2,'cai'); E_(marco('passa')-3,tom(140,330,.35,2.5),.5,'quica'); E_(marco('passa')-3,baque(),.4,'quica'); E_(marco('passa')+14,tom(180,300,.2,3),.25,'quica')
# 12 desgasta
E_(S['c3l'],chuva(seg(S['c3l'],S['c3m'])),.2,'chuva'); E_(S['c3l'],whoosh(.3),.3,'w')
for i in range(6): E_(marco('desgasta')-14+i*3,nz(.08,900,6000,'cai')+.5*tom(300,120,.08,5),.42,'racha',-.7+.28*i)
E_(marco('desgasta'),tom(260,120,.7,2),.25,'triste')
# 13 obra
E_(S['c3m'],whoosh(.35),.4,'w'); E_(S['c3m']+6,baque(),.45,'andaime'); E_(marco('obra')+5,carimbo(),.55,'carimbo')
for k in range(int((S['c3n']-S['c3m']-14)/7)): E_(S['c3m']+14+k*7,martelo(),.32 if k%4 else .4,'martelo',r.uniform(-.7,.7))
for k in range(9): E_(marco('nascem')+k*max(3,(marco('dias')-marco('nascem'))/9),pop(480+45*k),.24,'nasce',r.uniform(-.8,.8))
# 14 fotos
E_(S['c3n']+2,whoosh(.25,3500),.35,'foto',.5); E_(S['c3n']+5,baque(),.35,'foto',.5); E_(marco('hoje')+1,carimbo(),.45,'hoje',.5); E_(marco('passada')-16,whoosh(.25,3500),.35,'foto',-.5); E_(marco('passada')-13,baque(),.35,'foto',-.5); E_(marco('passada')-6,carimbo(),.4,'passada',-.5)
# 15 três proteções
E_(S['c3o'],rasga(),.4,'rasgo')
for i,(m,n) in enumerate((('gosma',784),('rejunte',988),('reforma',1175))): E_(marco(m)-3,pop(440+80*i),.45,m,(-.5,.5,-.5)[i]); E_(marco(m)+4,sino(n,.7),.24,'certo',(-.5,.5,-.5)[i])
E_(marco('perfeito')-3,corneta(523,.1),.18,'viva'); E_(marco('perfeito')+1,corneta(659,.1),.18,'viva'); E_(marco('perfeito')+5,corneta(784,.3),.2,'viva')
# 16 estavam errados
E_(S['c3p'],whoosh(.3),.35,'w'); E_(marco('nenhuma')-3,carimbo(),.55,'placa',.6); e=marco('errados')-4
E_(e-24,riser(.8),.3,'riser'); E_(e,baque(),.75,'susto',.2); E_(e,tom(110,36,1.3,2.5),.55,'grave'); E_(e+2,tom(650,180,.4,2),.22,'placa',.5); E_(e+17,sino(420,.5),.35,'placa',.5)
