"""Efeitos discretos por baixo da voz do Peter."""
for c in ('a2','a3','a4','b1','b2','b3','c1','c2','d1','d2','e1','e2','e3','f1','g1','g2','g3','h1','i1','i2'): E_(S[c]-3,whoosh(.25),.16,'corte')
m=marco
E_(m('morro')-20,whoosh(.5,2500),.3,'sonda'); E_(m('morro'),baque(),.4,'pousa'); E_(m('barco')-4,riser(.8),.12,'risca')
E_(m('bateu'),baque(),.6,'toc'); E_(m('bateu')+1,martelo(),.35,'toc'); E_(m('madeira'),sino(1175,.8),.2,'brilho')
E_(m('arca')-8,riser(.4),.2,'arca'); E_(m('arca')+2,carimbo(),.45,'arca'); E_(m('semana'),pop(420),.3,'cal')
E_(m('m1959'),carimbo(),.35,'1959'); E_(m('fotos'),whoosh(.6,3000),.3,'aviao'); E_(m('casco'),sino(784,.7),.18,'casco')
E_(m('metros'),carimbo(),.45,'157')
E_(m('zero'),carimbo(),.5,'zero'); 
for k in range(5): E_(m('fama')+k*3,pop(300+60*k),.28,'jornal',-.6+.3*k)
E_(m('natural'),carimbo(),.45,'natural'); E_(m('fim')-12,whoosh(.4,1500),.3,'cortina'); E_(m('naofoi'),rasga(),.45,'abre'); E_(m('m2026'),carimbo(),.45,'2026')
E_(m('ultrassom'),sino(1568,.6),.16,'eco'); E_(m('angulo'),pop(500),.35,'angulo'); E_(m('compartimentos'),pop(380),.3,'comodo')
E_(m('quarenta'),carimbo(),.4,'40'); E_(m('cavidades'),bolha(),.35,'cav'); E_(m('agua'),splash(),.3,'agua')
E_(m('dura')-10,broca(1.2),.3,'broca'); E_(m('quebrou'),baque(),.6,'quebra'); E_(m('quebrou'),espada(),.3,'quebra')
E_(m('drone'),broca(1.5),.08,'drone'); E_(m('nao'),carimbo(),.55,'nao'); E_(m('cientificamente'),carimbo(),.45,'sem')
E_(S['fim']-74,whoosh(.4,2500),.35,'parte2'); E_(S['fim']-66,baque(),.4,'parte2'); E_(S['fim']-64,sino(1047,1),.22,'parte2')
