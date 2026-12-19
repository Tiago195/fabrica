"""Efeitos presos às ações do vídeo original (segundos do original)."""
import json as _j
O=_j.load(open(RAIZ/'videos/chia-2/original.json')) if 'RAIZ' in globals() else _j.load(open(__import__('pathlib').Path(__file__).with_name('original.json')))
q=lambda t:(t+(O['a'] if t<O['corte'] else O['b']))*30
def graos(d,n=45):
    x=np.zeros(int(d*sr)+sr)
    for k in range(int(d*n)):
        b=nz(.025,2500,9000,'cai'); i=int(r.uniform(0,d)*sr); x[i:i+len(b)]+=b*r.uniform(.3,1)
    return x[:int(d*sr)]
def derrama(d): t=t_(d); return nz(d,500,3500,'sino',.25)*(.7+.3*np.sin(2*np.pi*11*t))*np.minimum(1,t*8)
def estica(d,a=160,b=420): t=t_(d); f=a*(b/a)**(t/d)*(1+.02*np.sin(2*np.pi*30*t)); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.minimum(1,t*20)*np.minimum(1,(d-t)*10)
toque=lambda: tom(210,90,.09,5)+.3*nz(.09,900,5000,'cai')
E_(q(.4),graos(1.35,70),.6,'graos',-.2)
E_(q(1.75),gosma(),.4,'massa'); E_(q(1.95),estica(1.0,140,260),.14,'estica'); E_(q(2.3),pop(420),.42,'oculos',.2)
for k in range(6): E_(q(3.3)+k*10,nz(.07,900,5500,'cai'),.42,'mastiga')
E_(q(4.4),whoosh(.2),.22,'vira'); E_(q(4.7),whoosh(.2),.22,'vira')
E_(q(6.45),whoosh(.35,3500),.35,'entra',-.5); E_(q(6.95),toque(),.6,'leite',-.4); E_(q(8.4),whoosh(.35,3500),.35,'entra',.5); E_(q(8.95),toque(),.6,'aveia',.4)
E_(q(9.7),pop(520),.35,'seringa',-.3); E_(q(10.85),chiado(1.2),.2,'esguicho'); 
for k in range(7): E_(q(10.95)+k*5,bolha(),.22,'agua')
E_(q(12.2),gosma(),.5,'gel',-.2); E_(q(12.7),gosma(),.35,'gel',-.2); E_(q(13.7),toque(),.2,'pinga')
E_(q(15.9),whoosh(.22),.28,'ovo',-.4); E_(q(16.1),pop(600),.4,'ovo',-.2); E_(q(17.5),whoosh(.4,4000),.45,'joga',.2); E_(q(17.95),whoosh(.25),.25,'mao',.3)
for k in range(7): E_(q(18.35)+k*1.7,tom(1500+90*k,1100,.04,5),.3,'capsula',-.4+.13*k)
E_(q(19.15),estica(1.0,180,620),.2,'elastico'); E_(q(20.15),tom(620,300,.4,1.5),.16,'elastico')
E_(q(21.2),whoosh(.22),.28,'tomate',-.4); E_(q(21.5),pop(440),.42,'tomate',-.3); E_(q(23.3),whoosh(.25),.3,'banana',.4); E_(q(23.6),pop(560),.42,'banana',.3)
E_(q(25.0),sino(1900,.45),.22,'colher',-.2)
E_(q(26.4),gosma(),.45,'aperta'); E_(q(26.75),estica(.7,110,240),.2,'estica'); E_(q(27.1),gosma(),.4,'aperta')
E_(q(27.85),derrama(2.8),.3,'derrama'); 
for k in range(16): E_(q(27.95)+k*5,tom(260+22*k,(260+22*k)*1.6,.07,3),.16,'enche')
E_(q(29.5),pop(420),.42,'oculos',.2); E_(q(30.1),sino(1320,.5),.18,'sorriso')
E_(q(31.05),derrama(1.5),.2,'oleo'); 
for k in range(5): E_(q(31.1)+k*9,bolha(),.22,'oleo')
E_(q(32.55),pop(300),.35,'fecha',-.4)
E_(q(33.45),nz(.06,1500,7000,'cai')+tom(700,500,.06,5),.5,'pregador',.2); E_(q(33.5),pop(480),.3,'pacote',-.2)
E_(q(35.5),nz(.5,700,3500,'sino'),.22,'arrasta',.5); E_(q(36.15),toque(),.35,'prato',.3); E_(q(36.75),nz(.4,500,2600,'sino'),.24,'arrasta',-.5); E_(q(37.2),toque(),.45,'cumbuca',-.3)
E_(q(38.95),whoosh(.2),.28,'gesto',-.3); E_(q(39.35),whoosh(.2),.25,'gesto',-.3)
E_(q(41.02),graos(1.0,90),.65,'graos'); 
for k in range(10): E_(q(41.2)+k*2.6,bolha(),.3,'mergulha')
E_(q(42.22),pop(500),.28,'prato')
for k in range(12): E_(q(45.6)+k*10,sino(1500+120*(k%3),.12),.13,'mexe',-.1)
E_(q(47.45),whoosh(.2),.22,'vira'); E_(q(49.05),pop(420),.42,'oculos',.2); E_(q(49.2),carimbo(),.4,'perfil'); E_(q(49.35),sino(1320,1.0),.22,'fim')
