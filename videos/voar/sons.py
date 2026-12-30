"""Quando cada efeito toca. Só usa cenas (S) e marcos, nunca palavras."""
m=marco
# 1 bicicleta vira voo
E_(0,whoosh(.4),.3,'w'); E_(m('bicicleta')-3,pop(520),.5,'asas'); E_(m('bicicleta'),sino(1175,.6),.22,'asas'); E_(m('aprende')-8,whoosh(.6,3500),.3,'sobe')
# 2 aula
E_(S['c2a'],whoosh(.3),.3,'w'); E_(m('cinco')-3,pop(380),.4,'cinco',-.5); E_(m('capacete')-4,carimbo(),.35,'capacete'); E_(m('mae')-5,pop(300),.4,'mae',.4); E_(m('telhado')-4,corneta(523,.18),.2,'alerta'); E_(m('telhado'),baque(),.25,'alerta')
# 3 tombo
E_(S['c3a'],tom(1400,240,max(.2,(m('tombo')+5-S['c3a'])/30),2),.2,'cai'); E_(m('tombo')+5,baque(),.6,'tombo'); E_(m('tombo')+9,sino(1900,.5),.16,'estrelas')
for k in range(3): E_(m('colchao')-6+k*28,pop(230),.4,'pula'); E_(m('colchao')+4+k*28,tom(240,520,.2,1.5),.16,'mola')
# 4 cansa
E_(S['c4a'],whoosh(.3),.3,'w')
for k in range(4): E_(S['c4a']+k*13,whoosh(.18,1800),.22,'bate')
E_(m('cansa')-3,tom(600,240,.35,2),.22,'descarrega',.5); E_(m('muito')-3,tom(420,160,.35,2),.22,'descarrega',.5)
for k in range(8): E_(m('escada')-3+k*6,tom(150,100,.07,4),.4,'degrau',-.4+.1*k)
# 5 café
E_(S['c5a'],whoosh(.3),.3,'w')
for i in range(3): E_(m('pratos')-6+i*6+4,pop(330+80*i),.45,'prato',-.5+.5*i)
E_(m('morrendo')-14,whoosh(.3),.3,'w'); E_(m('morrendo')-2,tom(95,55,.5,3),.6,'ronco'); E_(m('morrendo')+9,tom(80,48,.4,3),.45,'ronco')
# 6 cidade
E_(S['c6a'],whoosh(.3),.3,'w'); E_(m('teto')-8,pop(440),.45,'porta'); E_(m('teto'),sino(988,.6),.2,'porta')
E_(m('forte')-42,whoosh(.3),.28,'w'); E_(m('forte')-2,carimbo(),.45,'forte'); E_(m('nada')-26,whoosh(.7,3000),.35,'por cima')
# 7 cortina
E_(S['c7a'],whoosh(.3),.3,'w'); E_(m('cortina')-5,whoosh(.3,5000),.45,'cortina'); E_(m('cortina')+3,baque(),.3,'cortina')
# 8 trânsito
E_(S['c8a'],whoosh(.3),.3,'w'); E_(m('transito')-2,carimbo(),.4,'zero'); E_(m('nadar')-11,whoosh(.3),.3,'w'); E_(m('mar')-4,tom(240,520,.2,1.5),.16,'agua'); E_(m('tanto')-14,whoosh(.3),.3,'w')
for k in range(5): E_(m('correr')-30+k*9,tom(150,100,.07,4),.3,'passo',.4)
E_(m('quem')-14,whoosh(.3),.3,'w'); E_(m('quem'),pop(300),.35,'asa oferecida',.4); E_(m('quisesse')-2,carimbo(),.45,'nao')
# 9 frio
E_(S['c9a'],tom(300,900,max(.2,(m('dez')-S['c9a'])/30),1),.07,'subindo'); E_(m('frio')-4,sino(2093,.8),.14,'gelo'); E_(m('seis')-4,pop(300),.4,'menos seis',.4); E_(m('dez')-2,carimbo(),.35,'dez'); E_(m('dez'),sino(2637,.9),.12,'gelo')
# 10 campeonato e tio
E_(S['c10a'],whoosh(.5,3500),.35,'mergulho'); E_(m('mergulho')-8,sino(1320,.7),.2,'trofeu',-.5); E_(m('tio')-12,whoosh(.3),.3,'w'); E_(m('tio')-6,pop(280),.4,'balao'); E_(m('pousar')-12,whoosh(.8,2500),.22,'voa')
# 11 1988
E_(S['c11a'],whoosh(.3),.3,'w'); E_(m('perto')-6,sino(880,.6),.2,'perto'); E_(m('ano')-4,carimbo(),.45,'ano')
for k in range(int((m('cento')-m('ano'))/5)): E_(m('ano')+k*5,tom(1400,900,.02,5),.12,'helice',.3)
E_(m('pedal')-4,pop(600),.35,'pedal'); E_(m('cento')-5,whoosh(.4),.3,'mapa'); E_(m('cento')-2,sino(1047,.8),.22,'km'); E_(S['c12a']-6,pop(440),.3,'chega')
# 12 fim
E_(S['c12a'],whoosh(.3),.3,'w'); E_(m('asa')-4,baque(),.3,'sem asa'); E_(m('asa')-2,tom(420,220,.35,2),.16,'sem asa')
for k in range(4): E_(m('construir')+k*8,tom(900,700,.05,4),.3,'martelo',-.4)
E_(m('construir')-6,sino(1175,.8),.2,'ideia'); E_(m('chao')-26,whoosh(.35),.3,'w'); E_(m('chao')-6,pop(300),.4,'pergunta'); E_(m('chao'),sino(1320,1.1),.26,'fim')
