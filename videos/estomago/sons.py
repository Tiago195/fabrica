"""Quando cada efeito toca. Só usa cenas (S) e marcos, nunca palavras."""
# cena 1
E_(1,whoosh(.4),.5,'zoom'); E_(14,pop(500),.35,'pop');
for k in range(8): E_(6+k*6,bolha(),.22,'bolha',r.uniform(-.5,.5))
B=S['s1b']; E_(B-18,whoosh(.65,8000),.75,'mergulho'); E_(B+1,baque(),.35,'x'); E_(B+2,tom(1500,500,.3,1.5),.14,'queda'); E_(B+11,splash(),.6,'splash'); E_(marco('corroi'),chiado(1.2),.34,'chiado'); E_(marco('corroi')+5,carimbo(),.6,'carimbo')
# 2
E_(S['s2a'],whoosh(.3),.35,'w'); E_(marco('desmancha'),splash(),.6,'splash'); E_(marco('desmancha')+6,chiado(1.7),.3,'chiado')
for k in range(12): E_(B+22+k*8,bolha(),.2,'bolha',r.uniform(-.6,.6))
E_(S['s2b'],pop(420),.45,'pop'); E_(marco('eu_tambem'),pop(650),.4,'pop'); E_(marco('carne_tambem'),sino(310,.5),.35,'tam'); E_(marco('carne_tambem')+3,gole(),.95,'gole'); E_(S['s2c'],whoosh(.3),.45,'w')
for i,q in zip((0,1,3,4,5,6),GR('pergunta')[:-1]): E_(q,pop(450+60*i),.35,'pop')
E_(marco('derrete'),carimbo(),.6,'carimbo'); E_(marco('derrete')+2,riser(.75),.22,'riser')
# 3
E_(S['s3a'],rasga(),.5,'rasgo'); E_(marco('armadura')-12,whoosh(.45),.4,'w'); E_(marco('armadura'),gosma(),.8,'gosma'); E_(marco('armadura')+1,baque(),.6,'baque'); E_(marco('gosma')+5,carimbo(),.55,'carimbo')
for i,q in enumerate((10,15,20)): E_(marco('armadura')+q,sino(1500+i*380,.5),.13,'brilho')
E_(S['s3b'],gosma(),.45,'gosma'); E_(S['s3b']+2,whoosh(1.0,2500),.3,'w'); E_(marco('muco'),pop(520),.45,'pop'); E_(marco('parede'),pop(700),.45,'pop')
for k in range(int((S['s4a']-S['s3c'])/5)+1):
    q=S['s3c']-8+k*5+15; pan=((110+(k*367)%880)/540-1)*.7
    if q<S['s4a']-8: E_(q,sino(1000+120*(k%5),.3) if q>=marco('neutraliza') else tom(420,180,.12,3),.16 if q>=marco('neutraliza') else .34,'gota',pan)
E_(marco('segura')+2,pop(480),.4,'pop'); E_(marco('neutraliza'),sino(1300,.6),.28,'plim')
# 4
for k in range(int((S['s4b']-S['s4a'])/2.15)): E_(S['s4a']+k*2.1,tom(r.uniform(350,520),170,.1,3),.24,'gota',r.uniform(-.8,.8))
E_(S['s4a'],whoosh(.3),.4,'w'); E_(marco('sem_folga'),carimbo(),.5,'carimbo'); E_(S['s4b'],whoosh(.3),.4,'w')
for k in range(int((S['s4c']-S['s4b']-3)/5)): E_(S['s4b']+6+k*5,martelo(),.15,'martelo',-.6 if k%2 else .6)
for d in range(5): E_(marco('troca')+d*(marco('dias')-marco('troca'))/4,pop(480+70*d),.42,'dia')
for k in range(int((S['s5a']-S['s4c']-3)/5.5)): E_(S['s4c']+2+k*5.5,tom(2100 if k%2 else 1700,1500,.035,4),.3,'tique'); 
E_(S['s4c'],whoosh(.3),.4,'w'); E_(marco('sem_fim')+5,carimbo(),.6,'carimbo')
# 5
E_(S['s5a'],rasga(),.5,'rasgo'); E_(S['s5a']+4,tom(95,38,1.6,3),.75,'grave'); E_(marco('bacteria')-10,whoosh(.5,3000),.5,'w'); E_(marco('bacteria')+4,tom(220,110,.5,2)*np.sign(np.sin(2*np.pi*14*t_(.5))),.28,'vilao')
E_(marco('broca_liga'),broca((S['s5b']-marco('broca_liga'))/30),.42,'broca'); E_(marco('broca_liga')+4,alarme((S['s5b']-marco('broca_liga')-6)/30),.13,'alarme'); E_(S['s5b'],whoosh(1.5,3000),.5,'zoom')
for k in range(22): E_(marco('multidao')+k*1.6,pop(300+k*38),.13,'pops',r.uniform(-.8,.8))
E_(marco('bilhoes')+5,carimbo(),.6,'carimbo'); E_(S['s5c'],pop(500),.3,'pop')
for k,n in enumerate((784,988,880,1175,988,1319)): t=t_(.17); E_(S['s5c']+4+k*7,np.sin(2*np.pi*n*t+.6*np.sin(2*np.pi*6*t))*np.sin(np.pi*t/.17)**.5,.13,'assobio',.5)
E_(marco('desconfia')+2,tom(160,75,.7,2.5),.5,'suspense')
# 6
E_(S['s6a'],broca((S['s6b']-S['s6a'])/30),.36,'broca'); E_(marco('racha')-4,nz(.35,600,7000,'cai'),.6,'racha'); E_(marco('racha')-3,baque(),.7,'baque'); E_(S['s6b'],whoosh(.3),.35,'w'); E_(marco('bebeu'),sino(1900,.6),.2,'copo')
for q in [S['s6b']+x for x in (6,34,60,82,108,134) if x<S['s6c']-S['s6b']-12]: E_(q,tom(75,45,.16,3),.75,'coracao'); E_(q+5,tom(65,40,.16,3),.5,'coracao')
E_(marco('descobrir')+5,carimbo(),.5,'carimbo'); E_(S['s6c']-min(53,S['s6c']-S['s6b']),riser(min(53,S['s6c']-S['s6b'])/30),.3,'riser')
E_(S['s6c'],tom(900,90,.28,1.2),.35,'corte'); E_(S['s6c']+6,pop(450),.5,'pop'); E_(marco('completo'),carimbo(),.5,'carimbo'); E_(marco('completo')+9,sino(1250,.8),.25,'plim')
for k in range(3): E_(marco('completo')+22+k*19,pop(600),.25,'seta')
