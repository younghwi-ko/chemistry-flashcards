import pathlib
from rdkit import Chem
from rdkit.Chem import Draw, rdMolDescriptors
items={
'glycine':('NCC(=O)O','C2H5NO2'),'alanine':('CC(N)C(=O)O','C3H7NO2'),'valine':('CC(C)C(N)C(=O)O','C5H11NO2'),'leucine':('CC(C)CC(N)C(=O)O','C6H13NO2'),'isoleucine':('CCC(C)C(N)C(=O)O','C6H13NO2'),'methionine':('CSCCC(N)C(=O)O','C5H11NO2S'),'phenylalanine':('NC(Cc1ccccc1)C(=O)O','C9H11NO2'),'tyrosine':('NC(Cc1ccc(O)cc1)C(=O)O','C9H11NO3'),'tryptophan':('NC(Cc1c[nH]c2ccccc12)C(=O)O','C11H12N2O2'),'serine':('NC(CO)C(=O)O','C3H7NO3'),'threonine':('CC(O)C(N)C(=O)O','C4H9NO3'),'cysteine':('NC(CS)C(=O)O','C3H7NO2S'),'selenocysteine':('NC(C[SeH])C(=O)O','C3H7NO2Se'),'asparagine':('NC(CC(=O)N)C(=O)O','C4H8N2O3'),'glutamine':('NC(CCC(=O)N)C(=O)O','C5H10N2O3'),'aspartic acid':('NC(CC(=O)O)C(=O)O','C4H7NO4'),'glutamic acid':('NC(CCC(=O)O)C(=O)O','C5H9NO4'),'lysine':('NCCCCC(N)C(=O)O','C6H14N2O2'),'arginine':('N=C(N)NCCCC(N)C(=O)O','C6H14N4O2'),'histidine':('NC(Cc1cnc[nH]1)C(=O)O','C6H9N3O2'),'proline':('O=C(O)C1CCCN1','C5H9NO2')}
for name,(smiles,expected) in items.items():
 m=Chem.MolFromSmiles(smiles)
 assert m is not None, name
 formula=rdMolDescriptors.CalcMolFormula(m)
 assert formula==expected,(name,formula,expected)
 drawer=Draw.MolDraw2DSVG(480,260)
 drawer.drawOptions().padding=0.1
 drawer.DrawMolecule(m)
 drawer.FinishDrawing()
 pathlib.Path('public/structures',name.replace(' ','-')+'.svg').write_text(drawer.GetDrawingText(),encoding='utf-8')
 print(name,formula)
