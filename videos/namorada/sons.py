"""Quando cada efeito toca."""
for i in range(2,53): E_(S[f'c{i}a'],pop(420) if i%2 else pop(520),.22,f'balao{i}')
for c in ['c7a', 'c28a', 'c32a', 'c50a']: E_(S[c],whoosh(.4),.3,'vira'+c)
for c in ['c18a', 'c27a', 'c38a', 'c45a']: E_(S[c],baque(),.35,'baque'+c)
E_(S['c6a']+20,sino(1175,.7),.25,'msg')
