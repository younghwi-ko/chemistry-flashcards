"""Generate the five hexane isomer drawings. Requires RDKit for Python."""
from pathlib import Path
from rdkit import Chem
from rdkit.Chem import Draw, rdMolDescriptors

isomers = {'hexane': 'CCCCCC', '2-methylpentane': 'CC(C)CCC',
           '3-methylpentane': 'CCC(C)CC', '2,2-dimethylbutane': 'CC(C)(C)CC',
           '2,3-dimethylbutane': 'CC(C)C(C)C'}
canonical = set()
for name, smiles in isomers.items():
    molecule = Chem.MolFromSmiles(smiles)
    assert molecule and rdMolDescriptors.CalcMolFormula(molecule) == 'C6H14'
    canonical.add(Chem.MolToSmiles(molecule))
    drawer = Draw.MolDraw2DSVG(380, 180)
    drawer.drawOptions().padding = .12
    drawer.DrawMolecule(molecule)
    drawer.FinishDrawing()
    Path('public/structures', f'isomer-{name}.svg').write_text(drawer.GetDrawingText(), encoding='utf-8')
assert len(canonical) == 5
