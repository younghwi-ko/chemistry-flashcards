from pathlib import Path
from rdkit import Chem
from rdkit.Chem import Draw, rdMolDescriptors
items={
 'adenine':('Nc1ncnc2[nH]cnc12','C5H5N5'),
 'guanine':('Nc1nc2[nH]cnc2c(=O)[nH]1','C5H5N5O'),
 'cytosine':('C1=CN=C(NC1=O)N','C4H5N3O'),
 'thymine':('Cc1c[nH]c(=O)[nH]c1=O','C5H6N2O2'),
 'uracil':('O=c1cc[nH]c(=O)[nH]1','C4H4N2O2'),
 'naphthalene':('c1ccc2ccccc2c1','C10H8'),
 'anthracene':('c1ccc2cc3ccccc3cc2c1','C14H10'),
 'phenanthrene':('c1ccc2c(c1)ccc1ccccc12','C14H10'),
 'o-xylene':('Cc1ccccc1C','C8H10'),'m-xylene':('Cc1cccc(C)c1','C8H10'),'p-xylene':('Cc1ccc(C)cc1','C8H10'),
 'aspirin':('CC(=O)Oc1ccccc1C(=O)O','C9H8O4'),
 'phenol':('Oc1ccccc1','C6H6O'),
 '1-bromo-3-nitrobenzene':('O=[N+]([O-])c1cccc(Br)c1','C6H4BrNO2'),
 '2-methylheptane':('CC(C)CCCCC','C8H18'),
 '3-methylheptane':('CCC(C)CCCC','C8H18'),
 '4-methylheptane':('CCCC(C)CCC','C8H18')}
canonical={}
for name,(smiles,formula) in items.items():
 m=Chem.MolFromSmiles(smiles)
 assert m is not None and rdMolDescriptors.CalcMolFormula(m)==formula,(name,rdMolDescriptors.CalcMolFormula(m))
 canonical[name]=Chem.MolToSmiles(m)
 d=Draw.MolDraw2DSVG(380,200);d.drawOptions().padding=.14;d.DrawMolecule(m);d.FinishDrawing()
 Path('public/structures',f'lecture-{name}.svg').write_text(d.GetDrawingText(),encoding='utf8')
assert len({canonical[n] for n in ('anthracene','phenanthrene')})==2
assert len({canonical[n] for n in ('o-xylene','m-xylene','p-xylene')})==3
assert len({canonical[n] for n in ('2-methylheptane','3-methylheptane','4-methylheptane')})==3
print('17 lecture structures: formulas and isomer uniqueness checked')
