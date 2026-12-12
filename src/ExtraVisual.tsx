import {ReviewTable} from './ReviewTables';
import type {Card} from './cards';

type Kind='sugars'|'anomers'|'alkene'|'tacticity'|'branching'|'colors'|'chain'|'amino';
const groups:Record<Exclude<Kind,'amino'>,string[]>={
 sugars:['How does the Fischer projection of D-galactose differ from D-glucose?'],
 anomers:['What are α and β anomers of glucose?','How do anomers differ from enantiomers?'],
 alkene:['Why can alkenes show cis–trans isomerism?','Which has alkene cis–trans isomers: 2,3-dimethyl-2-butene or 3-methyl-2-pentene?'],
 tacticity:['What is isotactic polypropylene?','What is syndiotactic polypropylene?','What is atactic polypropylene?'],
 branching:['How do LDPE and HDPE differ?'],
 colors:['How is observed color related to absorbed light?','What observed color is associated with absorbing approximately 600 nm orange light in the lecture table?','What observed color is associated with absorbing approximately 650 nm red light in the lecture table?'],
 chain:['What is the correct name for the structure called 3-methyl-4-isopropylpentane?']
};
const lookup=new Map(Object.entries(groups).flatMap(([kind,qs])=>qs.map(q=>[q,kind as Kind] as const)));
const amino:Record<string,string>={glycine:'H',alanine:'CH₃',valine:'CH(CH₃)₂',leucine:'CH₂–CH(CH₃)₂',isoleucine:'CH(CH₃)–CH₂–CH₃',methionine:'CH₂–CH₂–S–CH₃',phenylalanine:'CH₂–C₆H₅',tyrosine:'CH₂–C₆H₄–OH (para)',tryptophan:'CH₂–indol-3-yl',serine:'CH₂–OH',threonine:'CH(OH)–CH₃',cysteine:'CH₂–SH',selenocysteine:'CH₂–SeH',asparagine:'CH₂–CONH₂',glutamine:'CH₂–CH₂–CONH₂','aspartic acid':'CH₂–COOH','glutamic acid':'CH₂–CH₂–COOH',lysine:'(CH₂)₄–NH₂',arginine:'(CH₂)₃–NH–C(=NH)–NH₂',histidine:'CH₂–imidazolyl',proline:'N과 α-탄소 사이를 –(CH₂)₃–가 연결'};
const hexaneIsomers=['hexane','2-methylpentane','3-methylpentane','2,2-dimethylbutane','2,3-dimethylbutane'];
function HexaneStructures({names}:{names:string[]}){return <span className="isomer-gallery">{names.map(name=><span className="isomer-item" key={name}><img src={`${import.meta.env.BASE_URL}structures/isomer-${name}.svg`} alt={`${name}의 골격 구조식`}/><span>{name}</span></span>)}</span>}
const lectureStructures:Record<string,string[]>={
 "Which functional groups can you recognize in naproxen?":["naproxen"],
 "What is the repeat unit of PMMA from methyl methacrylate?":["methyl-methacrylate"],
 "What are the two constitutional isomers of butane?":["butane", "2-methylpropane"],
 "How many constitutional isomers does pentane have?":["pentane", "2-methylbutane", "2-2-dimethylpropane"],
 "Why is the bent six-carbon path in the second example the parent chain?":["3-methylhexane", "3-ethylhexane"],
 "How is the methylcyclopentene example numbered?":["but-1-ene", "but-2-ene", "4-methylcyclopent-1-ene"],
 "What is the name of CH₃CH₂CH(CH₃)CH=CHCH₃ with the larger carbon substituents on opposite sides?":["E-4-methylhex-2-ene"],
 "What is the name of CH₃CH=CHCH(CH₃)CH₂CH₃?":["4-methylhex-2-ene"],
 "What is the name of CH₃CH₂CH(CH₃)CH=CHCH(CH₃)CH₃?":["2-5-dimethylhept-3-ene"],
 "What is the product of Br₂ addition to pent-1-ene?":["1-2-dibromopentane"],
 "What is formed when benzene undergoes methyl substitution with CH₃Cl?":["toluene"],
 "How many distinct tetramethylbenzene substitution patterns exist?":["1-2-3-4-tetramethylbenzene", "1-2-3-5-tetramethylbenzene", "1-2-4-5-tetramethylbenzene"],
 "What is a polyhydroxyl alcohol?":["ethylene-glycol"],
 "Which two products result from the cumene process?":["cumene", "phenol", "acetone"],
 "What is the systematic name of butyraldehyde?":["butanal"],
 "Which ester is associated with orange aroma in the lecture?":["octyl-ethanoate"],
 "Which analgesic in the comparison contains an amide?":["aspirin", "acetaminophen", "ibuprofen"],
 "Which amide corresponds to acetic acid and dimethylamine?":["N-N-dimethylacetamide"],
 "Why is CH₂=CHCH₂N(CH₃)₂ a tertiary amine?":["N-N-dimethylallylamine"],
 "Why is 2-chlorobutane chiral?":["R-2-chlorobutane", "S-2-chlorobutane"],
 "What is the repeat unit of PET?":["ethylene-glycol", "terephthalic-acid"],

 'What is the condensed structure of 4-ethyl-3,5-dimethylnonane?':['4-ethyl-3-5-dimethylnonane'],
 'What is the condensed structure of 4-tert-butylheptane?':['4-tert-butylheptane'],
 'What are the three isomers of C₂H₂Br₂?':['1-1-dibromoethene','cis-1-2-dibromoethene','trans-1-2-dibromoethene'],
 'What are naphthalene, anthracene and phenanthrene?':['naphthalene','anthracene','phenanthrene'],
 'How do the ring arrangements of anthracene and phenanthrene differ?':['anthracene','phenanthrene'],
 'What are the structures of ortho-, meta- and para-xylene?':['o-xylene','m-xylene','p-xylene'],
 'What do ortho, meta and para mean?':['o-xylene','m-xylene','p-xylene'],
 'What functional groups are present in aspirin?':['aspirin'],
 'What is phenol?':['phenol'],
 'How is a benzene ring numbered in 1-bromo-3-nitrobenzene?':['1-bromo-3-nitrobenzene'],
 'Which methylheptanes are distinct constitutional isomers of C₈H₁₈?':['2-methylheptane','3-methylheptane','4-methylheptane'],
 'Which nucleobases are purines?':['adenine','guanine'],
 'Which nucleobases are pyrimidines?':['cytosine','thymine','uracil'],
 'How are primary, secondary and tertiary amines classified?':['methylamine','dimethylamine','trimethylamine'],
 'What type of amine is methylamine?':['methylamine'],
 'What type of amine is dimethylamine?':['dimethylamine'],
 'What type of amine is trimethylamine?':['trimethylamine'],
 'What is aniline?':['aniline'],
 'What is diphenylamine?':['diphenylamine'],
 'What is the donor atom in ethylenediamine (en)?':['ethylenediamine'],
 'What is the structure of diethylenetriamine (dien)?':['diethylenetriamine'],
 'What is the denticity of diethylenetriamine (dien)?':['diethylenetriamine'],
 'What is the denticity of oxalate when it acts as a chelating ligand?':['oxalate'],
 'Which atoms of EDTA coordinate to a metal ion?':['edta-acid']
 ,'What is the name of cyclohexane with isopropyl and methyl groups at positions 1 and 3?':['1-isopropyl-3-methylcyclohexane']
 ,'What is the name of cyclobutane with adjacent ethyl and propyl groups?':['1-ethyl-2-propylcyclobutane']
 ,'What is the name and classification of CH₃CH(OH)CH₂CH₃?':['butan-2-ol']
 ,'What is the name and classification of ClCH₂CH₂CH₂OH?':['3-chloropropan-1-ol']
 ,'What is the name and classification of CH₃C(OH)(CH₃)CH₂CH₂CH₂CH₂Br?':['6-bromo-2-methylhexan-2-ol']
 ,'What is the name of CH₃CH₂C≡CCH(CH₂CH₃)CH₂CH₃?':['5-ethylhept-3-yne']
 ,'Which aldehyde is responsible for the smell of cinnamon?':['cinnamaldehyde']
 ,'Which aldehyde contributes to the aroma of vanilla?':['vanillin']
};
const labels:Record<string,string> = {
  "methyl-methacrylate": "methyl methacrylate",
  "2-2-dimethylpropane": "2,2-dimethylpropane",
  "E-4-methylhex-2-ene": "(E)-4-methylhex-2-ene",
  "2-5-dimethylhept-3-ene": "2,5-dimethylhept-3-ene",
  "1-2-dibromopentane": "1,2-dibromopentane",
  "1-2-3-4-tetramethylbenzene": "1,2,3,4-tetramethylbenzene",
  "1-2-3-5-tetramethylbenzene": "1,2,3,5-tetramethylbenzene",
  "1-2-4-5-tetramethylbenzene": "1,2,4,5-tetramethylbenzene",
  "ethylene-glycol": "ethylene glycol",
  "octyl-ethanoate": "octyl ethanoate",
  "N-N-dimethylacetamide": "N,N-dimethylacetamide",
  "N-N-dimethylallylamine": "N,N-dimethylallylamine",
  "R-2-chlorobutane": "(R)-2-chlorobutane",
  "S-2-chlorobutane": "(S)-2-chlorobutane",
  "terephthalic-acid": "terephthalic acid"
};
const structureLabel = (name:string) => labels[name] ?? name.replace(/(\d)-(\d)/g,'$1,$2');
function LectureStructures({names}:{names:string[]}){return <span className="isomer-gallery">{names.map(name=><span className="isomer-item" key={name}><img src={`${import.meta.env.BASE_URL}structures/lecture-${name}.svg`} alt={`${structureLabel(name)}의 구조식`}/><span>{name==='edta-acid'?'EDTA 산형 (배위 시 탈양성자화 가능)':structureLabel(name)}</span></span>)}</span>}
const cfseQuestions=['What is crystal field stabilization energy (CFSE)?','What are the octahedral crystal-field energies of one t₂g and one eᵍ electron?','How is octahedral CFSE calculated from orbital occupancy?','What is the octahedral CFSE for high-spin d⁶?','What is the octahedral CFSE for low-spin d⁶?','What are the high-spin and low-spin octahedral CFSE values for d⁵?'];
function CfseTable(){const high=['−0.4','−0.8','−1.2','−0.6','0','−0.4','−0.8','−1.2','−0.6','0'];const low=['−0.4','−0.8','−1.2','−1.6','−2.0','−2.4','−1.8','−1.2','−0.6','0'];return <span className="cfse-table" role="table" aria-label="팔면체 CFSE, Δₒ 단위. 짝지음 에너지 제외"><span className="cfse-title">팔면체 CFSE / Δₒ</span><span className="cfse-row cfse-header" role="row"><span role="columnheader">전자 수</span><span role="columnheader">High spin</span><span role="columnheader">Low spin</span></span>{high.map((value,i)=><span className="cfse-row" role="row" key={i}><span role="cell">d<sup>{i+1}</sup></span><span role="cell">{value}</span><span role="cell">{low[i]}</span></span>)}<span className="cfse-note">평균 에너지 기준 · 짝지음 에너지 P 제외</span></span>}
const fischerSugars:Record<string,{title:string;centers:number;left:number[];ketone?:boolean}>={
 'What is the Fischer projection of D-mannose?':{title:'D-Mannose',centers:4,left:[2,3]},
 'What is the Fischer projection of D-ribose?':{title:'D-Ribose',centers:3,left:[]},
 'What is the Fischer projection of D-arabinose?':{title:'D-Arabinose',centers:3,left:[2]},
 'What is the Fischer projection of D-fructose?':{title:'D-Fructose',centers:3,left:[3],ketone:true},
 'What is the Fischer projection of D-ribulose?':{title:'D-Ribulose',centers:2,left:[],ketone:true}
};
function SugarProjection({s}:{s:{title:string;centers:number;left:number[];ketone?:boolean}}){const start=s.ketone?3:2;const firstY=s.ketone?112:72;const lastY=firstY+(s.centers-1)*42;const bottom=lastY+53;return <svg viewBox={`0 0 300 ${bottom+45}`} role="img" aria-label={`${s.title}의 사슬형 Fischer 투영식`}><text x="150" y="24" textAnchor="middle" className="orbital-label">{s.title}</text><text x="150" y="48" textAnchor="middle" className="chem-text">{s.ketone?'CH₂OH':'CHO'}</text><line x1="150" y1="54" x2="150" y2={bottom-16} className="chem-lines"/>{s.ketone&&<g><rect x="140" y="65" width="20" height="25" fill="var(--bg)"/><text x="132" y="88" textAnchor="end" className="chem-text">O=</text><text x="150" y="88" textAnchor="middle" className="chem-text">C</text></g>}{Array.from({length:s.centers},(_,i)=>{const n=start+i,y=firstY+i*42,left=s.left.includes(n);return <g key={n}><line x1="115" y1={y} x2="185" y2={y} className="chem-lines"/><circle cx="150" cy={y} r="3" fill="currentColor"/><text x="108" y={y+6} textAnchor="end" className="chem-text">{left?'OH':'H'}</text><text x="192" y={y+6} className="chem-text">{left?'H':'OH'}</text><text x="155" y={y-5} className="chem-note">{n}</text></g>})}<text x="150" y={bottom} textAnchor="middle" className="chem-text">CH₂OH</text></svg>}
function Fischer({x,title,leftOH}:{x:number;title:string;leftOH:number[]}){return <g><text x={x} y="24" textAnchor="middle" className="orbital-label">{title}</text><text x={x} y="55" textAnchor="middle" className="chem-text">CHO</text><line x1={x} y1="62" x2={x} y2="227" className="chem-lines"/>{[2,3,4,5].map((n,i)=>{const y=88+i*42;const left=leftOH.includes(n);return <g key={n}><line x1={x-35} y1={y} x2={x+35} y2={y} className="chem-lines"/><circle cx={x} cy={y} r="3" fill="currentColor"/><text x={x-43} y={y+6} textAnchor="end" className="chem-text">{left?'OH':'H'}</text><text x={x+43} y={y+6} className="chem-text">{left?'H':'OH'}</text><text x={x+4} y={y-6} className="chem-note">{n}</text></g>})}<text x={x} y="257" textAnchor="middle" className="chem-text">CH₂OH</text></g>}
function Sugars(){return <svg viewBox="0 0 600 300" role="img" aria-label="D-glucose와 D-galactose의 Fischer 구조: C2 OH 오른쪽, C3 왼쪽, C5 오른쪽은 같고 C4 OH만 각각 오른쪽과 왼쪽"><Fischer x={150} title="D-Glucose" leftOH={[3]}/><Fischer x={450} title="D-Galactose" leftOH={[3,4]}/><text x="300" y="287" textAnchor="middle" className="chem-note">C4의 OH 방향이 다른 epimer</text></svg>}
function Ring({x,up}:{x:number;up:boolean}){return <g><polygon className="chem-lines" points={`${x-65},78 ${x-28},55 ${x+28},55 ${x+65},78 ${x+28},126 ${x-28},126`}/><rect x={x+18} y="43" width="22" height="22" fill="var(--bg)"/><text x={x+29} y="61" textAnchor="middle" className="orbital-label">O</text><g className="chem-lines"><line x1={x-28} y1="55" x2={x-28} y2="29"/><line x1={x+65} y1="78" x2={x+65} y2={up?52:105}/><line x1={x+28} y1="126" x2={x+28} y2="148"/><line x1={x-28} y1="126" x2={x-28} y2="103"/><line x1={x-65} y1="78" x2={x-65} y2="103"/></g><g className="chem-note" textAnchor="middle"><text x={x-28} y="22">CH₂OH ↑</text><text x={x+65} y={up?45:120}>OH</text><text x={x+28} y="164">OH</text><text x={x-28} y="98">OH</text><text x={x-65} y="119">OH</text></g></g>}
function Anomers(){return <svg viewBox="0 0 600 240" role="img" aria-label="알파와 베타 D 글루코스 피라노스 Haworth 투영: C1의 OH는 알파에서 아래, 베타에서 위, C5의 CH2OH는 위"><text x="150" y="20" textAnchor="middle" className="orbital-label">α-D-glucose</text><text x="450" y="20" textAnchor="middle" className="orbital-label">β-D-glucose</text><g transform="translate(0 28)"><Ring x={150} up={false}/><Ring x={450} up={true}/></g><text x="300" y="227" textAnchor="middle" className="chem-note">아노머 탄소(C1)의 OH 방향만 다름 · H 생략</text></svg>}
function Alkene(){return <svg viewBox="0 0 540 205" role="img" aria-label="cis-2-butene은 두 CH3가 같은 쪽이고 trans-2-butene은 반대쪽"><g className="chem-lines"><path d="M105 85H175 M105 93H175 M100 78L72 50 M100 100L72 128 M180 78L208 50 M180 100L208 128 M365 85H435 M365 93H435 M360 78L332 50 M360 100L332 128 M440 78L468 50 M440 100L468 128"/></g><g className="chem-text" textAnchor="middle"><text x="95" y="97">C</text><text x="185" y="97">C</text><text x="60" y="45">CH₃</text><text x="220" y="45">CH₃</text><text x="60" y="151">H</text><text x="220" y="151">H</text><text x="355" y="97">C</text><text x="445" y="97">C</text><text x="320" y="45">CH₃</text><text x="480" y="45">H</text><text x="320" y="151">H</text><text x="480" y="151">CH₃</text></g><text x="140" y="184" textAnchor="middle" className="orbital-label">cis-2-butene</text><text x="400" y="184" textAnchor="middle" className="orbital-label">trans-2-butene</text></svg>}
function Tacticity(){return <svg viewBox="0 0 540 250" role="img" aria-label="폴리프로필렌 입체규칙성의 개략도: isotactic 치환기 같은 쪽, syndiotactic 교대, atactic 불규칙"><g className="chem-lines">{[60,135,210].map(y=><line key={y} x1="170" y1={y} x2="470" y2={y}/>)}{[210,270,330,390,450].map(x=><line key={'a'+x} x1={x} y1="60" x2={x} y2="37"/>)}{[210,270,330,390,450].map((x,i)=><line key={'b'+x} x1={x} y1="135" x2={x} y2={i%2?158:112}/>)}{[210,270,330,390,450].map((x,i)=><line key={'c'+x} x1={x} y1="210" x2={x} y2={[187,187,233,187,233][i]}/>)}</g><g className="chem-note"><text x="10" y="65">Isotactic</text><text x="10" y="140">Syndiotactic</text><text x="10" y="215">Atactic</text></g><g fill="var(--accent)">{[210,270,330,390,450].map(x=><circle key={'a'+x} cx={x} cy="32" r="6"/>)}{[210,270,330,390,450].map((x,i)=><circle key={'b'+x} cx={x} cy={i%2?163:107} r="6"/>)}{[210,270,330,390,450].map((x,i)=><circle key={'c'+x} cx={x} cy={[182,182,238,182,238][i]} r="6"/>)}</g><text x="350" y="247" textAnchor="middle" className="chem-note">● = CH₃ 곁가지 · 배열의 개략도</text></svg>}
function Branching(){return <svg viewBox="0 0 540 190" role="img" aria-label="HDPE는 주로 직선 사슬이고 LDPE는 더 많은 가지를 갖는다"><text x="35" y="45" className="orbital-label">HDPE</text><text x="35" y="126" className="orbital-label">LDPE</text><g className="chem-lines"><path d="M135 39l35 -15 35 15 35 -15 35 15 35 -15 35 15 35 -15 35 15"/><path d="M135 120l35 -15 35 15 35 -15 35 15 35 -15 35 15 35 -15 35 15 M205 120l-12 30 M275 120l14 28 M345 120l-12 30"/></g><text x="270" y="177" textAnchor="middle" className="chem-note">사슬 모양의 개략도 · 실제 분자 축척 아님</text></svg>}
function Colors(){const rows=[['400 violet','연두빛 노랑'],['450 blue','노랑'],['490 blue-green','빨강'],['570 yellow-green','보라'],['580 yellow','진한 파랑'],['600 orange','파랑'],['650 red','초록']];return <svg viewBox="0 0 500 265" role="img" aria-label="흡수 파장과 관찰색의 교안상 대략적인 대응표"><text x="25" y="26" className="orbital-label">흡수 파장 / 색</text><text x="280" y="26" className="orbital-label">관찰색</text>{rows.map(([a,b],i)=><g key={a}><line x1="20" x2="480" y1={38+i*29} y2={38+i*29} className="table-line"/><text x="25" y={59+i*29} className="chem-note">{a} nm</text><text x="280" y={59+i*29} className="chem-note">{b}</text></g>)}<text x="250" y="258" textAnchor="middle" className="chem-note">교안의 근사값 · 실제 색은 흡수 스펙트럼에 따라 달라짐</text></svg>}
function Amino({name}:{name:string}){return <span className="amino-structure"><img src={`${import.meta.env.BASE_URL}structures/${name.replaceAll(' ','-')}.svg`} alt={`${name}의 중성형 골격 구조. 곁사슬: ${amino[name]}`}/><span>중성형 골격 · 입체화학 생략 · 실제 전하는 pH에 따라 달라짐</span></span>}
function ChainName(){return <svg viewBox="0 0 700 170" role="img" aria-label="2,3,4-trimethylhexane: CH3 CH(CH3) CH(CH3) CH(CH3) CH2 CH3"><text x="350" y="65" textAnchor="middle" className="chain-text">CH₃–CH(CH₃)–CH(CH₃)–CH(CH₃)–CH₂–CH₃</text><text x="350" y="110" textAnchor="middle" className="chem-note">주사슬 C2, C3, C4에 각각 CH₃ 치환</text><text x="350" y="145" textAnchor="middle" className="orbital-label">2,3,4-Trimethylhexane</text></svg>}
export function ExtraVisual({card}:{card:Card}){if(cfseQuestions.includes(card.question))return <span className="visual extra-visual"><CfseTable/><span className="visual-caption">짝지음 에너지를 제외한 결정장 안정화 에너지 · 출처 {card.source}, PDF {card.page}쪽</span></span>;const lecture=lectureStructures[card.question],sugar=fischerSugars[card.question];if(lecture||sugar)return <span className="visual extra-visual">{lecture?<LectureStructures names={lecture}/>:<SugarProjection s={sugar}/>}<span className="visual-caption">학습용 구조식 · 출처 {card.source}, PDF {card.page}쪽</span></span>;const singleIsomer=hexaneIsomers.find(name=>card.question===`What is the condensed structure of ${name}?`);const isomerList=card.question==='How many constitutional isomers does C₆H₁₄ have?'?hexaneIsomers:singleIsomer?[singleIsomer]:null;if(isomerList)return <span className="visual extra-visual"><HexaneStructures names={isomerList}/><span className="visual-caption">골격식에서 선의 끝과 꺾이는 점은 탄소 · 출처 {card.source}, PDF {card.page}쪽</span></span>;const match=card.question.match(/^What is the side chain of (.+)\?$/);const aminoName=match?.[1];const kind=lookup.get(card.question)||(aminoName&&amino[aminoName]?'amino':null);if(!kind)return <ReviewTable card={card}/>;let figure;if(kind==='sugars')figure=<Sugars/>;else if(kind==='anomers')figure=<Anomers/>;else if(kind==='alkene')figure=<Alkene/>;else if(kind==='tacticity')figure=<Tacticity/>;else if(kind==='branching')figure=<Branching/>;else if(kind==='colors')figure=<Colors/>;else if(kind==='chain')figure=<ChainName/>;else figure=<Amino name={aminoName!}/>;return <span className="visual extra-visual" data-visual={kind}>{figure}<span className="visual-caption">학습용 도식 · 출처 {card.source}, PDF {card.page}쪽</span></span>}
