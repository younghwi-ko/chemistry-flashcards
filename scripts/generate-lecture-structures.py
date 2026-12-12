from pathlib import Path
from rdkit import Chem
from rdkit.Chem import Draw, rdMolDescriptors
items={
 'naproxen':('COc1ccc2cc([C@H](C)C(=O)O)ccc2c1', 'C14H14O3'),
 'methyl-methacrylate':('C=C(C)C(=O)OC', 'C5H8O2'),
 'butane':('CCCC', 'C4H10'),
 '2-methylpropane':('CC(C)C', 'C4H10'),
 'pentane':('CCCCC', 'C5H12'),
 '2-methylbutane':('CC(C)CC', 'C5H12'),
 '2-2-dimethylpropane':('CC(C)(C)C', 'C5H12'),
 '3-methylhexane':('CCC(C)CCC', 'C7H16'),
 '3-ethylhexane':('CCC(CC)CCC', 'C8H18'),
 'but-1-ene':('C=CCC', 'C4H8'),
 'but-2-ene':('CC=CC', 'C4H8'),
 '4-methylcyclopent-1-ene':('C1=CCC(C)C1', 'C6H10'),
 'E-4-methylhex-2-ene':('C/C=C/C(C)CC', 'C7H14'),
 '4-methylhex-2-ene':('CC=CC(C)CC', 'C7H14'),
 '2-5-dimethylhept-3-ene':('CC(C)C=CC(C)CC', 'C9H18'),
 '1-2-dibromopentane':('BrCC(Br)CCC', 'C5H10Br2'),
 'toluene':('Cc1ccccc1', 'C7H8'),
 '1-2-3-4-tetramethylbenzene':('Cc1c(C)c(C)c(C)cc1', 'C10H14'),
 '1-2-3-5-tetramethylbenzene':('Cc1c(C)c(C)cc(C)c1', 'C10H14'),
 '1-2-4-5-tetramethylbenzene':('Cc1c(C)cc(C)c(C)c1', 'C10H14'),
 'ethylene-glycol':('OCCO', 'C2H6O2'),
 'cumene':('CC(C)c1ccccc1', 'C9H12'),
 'acetone':('CC(=O)C', 'C3H6O'),
 'butanal':('CCCC=O', 'C4H8O'),
 'octyl-ethanoate':('CC(=O)OCCCCCCCC', 'C10H20O2'),
 'acetaminophen':('CC(=O)Nc1ccc(O)cc1', 'C8H9NO2'),
 'ibuprofen':('CC(C)Cc1ccc(C(C)C(=O)O)cc1', 'C13H18O2'),
 'N-N-dimethylacetamide':('CC(=O)N(C)C', 'C4H9NO'),
 'N-N-dimethylallylamine':('C=CCN(C)C', 'C5H11N'),
 'R-2-chlorobutane':('C[C@@H](Cl)CC', 'C4H9Cl'),
 'S-2-chlorobutane':('C[C@H](Cl)CC', 'C4H9Cl'),
 'terephthalic-acid':('O=C(O)c1ccc(C(=O)O)cc1', 'C8H6O4'),

 '4-ethyl-3-5-dimethylnonane':('CCC(C)C(CC)C(C)CCCC','C13H28'),
 '4-tert-butylheptane':('CCCC(C(C)(C)C)CCC','C11H24'),
 '1-1-dibromoethene':('C=C(Br)Br','C2H2Br2'),
 'cis-1-2-dibromoethene':('Br/C=C\\Br','C2H2Br2'),
 'trans-1-2-dibromoethene':('Br/C=C/Br','C2H2Br2'),
 '1-isopropyl-3-methylcyclohexane':('CC(C)C1CC(C)CCC1','C10H20'),
 '1-ethyl-2-propylcyclobutane':('CCC1C(CCC)CC1','C9H18'),
 'butan-2-ol':('CC(O)CC','C4H10O'),
 '3-chloropropan-1-ol':('ClCCCO','C3H7ClO'),
 '6-bromo-2-methylhexan-2-ol':('CC(O)(C)CCCCBr','C7H15BrO'),
 '5-ethylhept-3-yne':('CCC#CC(CC)CC','C9H16'),
 'vanillin':('COc1cc(C=O)ccc1O','C8H8O3'),
 'cinnamaldehyde':('O=CC=Cc1ccccc1','C9H8O'),
 'methylamine':('CN','CH5N'),
 'dimethylamine':('CNC','C2H7N'),
 'trimethylamine':('CN(C)C','C3H9N'),
 'aniline':('Nc1ccccc1','C6H7N'),
 'diphenylamine':('c1ccc(Nc2ccccc2)cc1','C12H11N'),
 'ethylenediamine':('NCCN','C2H8N2'),
 'diethylenetriamine':('NCCNCCN','C4H13N3'),
 'oxalate':('[O-]C(=O)C(=O)[O-]','C2O4-2'),
 'edta-acid':('O=C(O)CN(CC(=O)O)CCN(CC(=O)O)CC(=O)O','C10H16N2O8'),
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
assert len({canonical[n] for n in ('1-1-dibromoethene','cis-1-2-dibromoethene','trans-1-2-dibromoethene')})==3
for name, config in [('naproxen','S'),('R-2-chlorobutane','R'),('S-2-chlorobutane','S')]:
 assert Chem.FindMolChiralCenters(Chem.MolFromSmiles(items[name][0]))[0][1] == config
for name, config in [('cis-1-2-dibromoethene','STEREOZ'),('trans-1-2-dibromoethene','STEREOE'),('E-4-methylhex-2-ene','STEREOE')]:
 assert any(str(b.GetStereo()) == config for b in Chem.MolFromSmiles(items[name][0]).GetBonds())
assert len({v for k,v in canonical.items() if k.endswith('tetramethylbenzene')}) == 3
print(f'{len(items)} lecture structures: formulas and isomer uniqueness checked')
