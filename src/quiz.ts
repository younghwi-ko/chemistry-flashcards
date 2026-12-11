import {cards, type Card} from './cards';

export interface QuizItem {card:Card; choices:string[]; correct:string}
// 오답은 카드 내용을 그대로 무작위로 섞지 않고, 각 문항에 맞게 작성합니다.
const definitions: Array<[string,string,string,string,string]> = [
 ['What is a transition metal?','부분적으로 채워진 d 부껍질을 가진 원자 또는 그런 양이온을 만들 수 있는 원소','항상 d 전자가 하나도 없는 원소','원자가 반드시 +1만 되는 원소','비금속 원소만을 뜻한다'],
 ['What is the electron configuration of Cr?','[Ar] 3d⁵ 4s¹','[Ar] 3d⁴ 4s²','[Ar] 3d⁶ 4s⁰','[Ar] 3d³ 4s³'],
 ['Which electrons leave first when a 3d metal forms a cation?','4s 전자','3d 전자','3p 전자','1s 전자'],
 ['What is the electron configuration of Mn²⁺?','[Ar] 3d⁵','[Ar] 3d³ 4s²','[Ar] 3d⁷','[Ar] 3d⁴ 4s¹'],
 ['What is coordination number?','금속에 직접 결합한 donor atom의 수','착물의 총 전하','금속에 결합한 리간드 분자의 수만을 뜻한다','금속의 원자번호'],
 ['What is the denticity of EDTA?','Hexadentate: 최대 여섯 자리','Monodentate: 한 자리','Bidentate: 두 자리','Tridentate: 세 자리'],
 ['What are the names of coordinated NH₃, H₂O and CO?','Ammine, aqua, carbonyl','Amine, hydroxo, carbonate','Nitro, aqua, carbonato','Ammine, oxo, cyano'],
 ['How is the metal named in an anionic complex?','금속 이름에 -ate를 붙인다','금속 이름에 -ium을 붙인다','금속 산화수를 쓰지 않는다','리간드 이름 뒤에 -ide만 붙인다'],
 ['How do cis and trans isomers differ?','Cis는 인접하고 trans는 마주 본다','Cis는 마주 보고 trans는 인접한다','두 형태는 결합된 원자의 종류가 다르다','Cis와 trans는 언제나 거울상 이성질체다'],
 ['What are enantiomers?','서로 겹치지 않는 거울상 한 쌍','서로 다른 분자식을 가진 화합물','언제나 cis와 trans 관계인 화합물','결합 순서가 다른 구조 이성질체'],
 ['When is an octahedral complex low spin?','Δₒ가 짝지음 에너지보다 커 낮은 오비탈에서 먼저 짝지어진다','Δₒ가 작아 다섯 오비탈을 먼저 하나씩 채운다','d 전자가 반드시 없다','리간드가 반드시 여섯 종류다'],
 ['What is paramagnetism?','홀전자가 있어 자기장에 끌리는 성질','모든 전자가 짝지어진 상태만의 성질','빛을 전혀 흡수하지 않는 성질','금속 산화수가 0이라는 뜻'],
 ['How is absorbed wavelength related to splitting?','Δ = hc/λ이므로 갈라짐이 커지면 흡수 파장은 짧아진다','갈라짐이 커지면 흡수 파장은 반드시 길어진다','흡수 에너지는 파장과 관계없다','갈라짐은 흡수 파장과 항상 같다'],
 ['What is a hydrocarbon?','탄소와 수소로만 이루어진 화합물','산소와 수소로만 이루어진 화합물','반드시 질소를 포함하는 화합물','금속과 리간드로만 이루어진 화합물'],
 ['What is an alkane and its general formula?','비고리형 포화 탄화수소, CₙH₂ₙ₊₂','비고리형 단일 이중결합 탄화수소, CₙH₂ₙ','비고리형 단일 삼중결합 탄화수소, CₙH₂ₙ₋₂','방향족 탄화수소, CₙHₙ'],
 ['What is the hybridization and geometry of methane carbon?','sp³, 정사면체, 약 109.5°','sp², 평면 삼각형, 120°','sp, 선형, 180°','d²sp³, 팔면체, 90°'],
 ['What are the bonds and hybridization in ethene?','각 탄소는 sp²이고 C=C는 σ 하나와 π 하나','각 탄소는 sp이고 C=C는 π 둘','각 탄소는 sp³이고 C=C는 σ 둘','각 탄소는 sp²이고 C=C는 π 둘'],
 ['What is the hybridization of alkyne carbons?','sp, 선형이며 삼중결합은 σ 하나와 π 둘','sp², 평면 삼각형이며 σ 하나와 π 하나','sp³, 정사면체이며 σ 결합만 셋','dsp², 정사각 평면'],
 ['What do ortho, meta and para mean?','각각 1,2; 1,3; 1,4 치환 위치','각각 1,4; 1,3; 1,2 치환 위치','각각 탄소 원자 2개, 3개, 4개','각각 단일, 이중, 삼중 결합'],
 ['What is the structure of an ether?','R–O–R′','R–C(=O)–R′','R–COOH','R–NH₂'],
 ['What is the structure and suffix of an aldehyde?','R–CHO, 접미사 -al','R–CO–R′, 접미사 -one','R–OH, 접미사 -ol','R–COOH, 접미사 -oic acid'],
 ['What does secondary alcohol oxidation produce?','Ketone','Alkane','Ether','Amine'],
 ['What are the monomer and repeat unit of PVC?','CH₂=CHCl → [–CH₂–CHCl–]ₙ','CH₂=CH₂ → [–CH₂–CH₂–]ₙ','CF₂=CF₂ → [–CF₂–CF₂–]ₙ','CH₂=CHCH₃ → [–CH₂–CH(CH₃)–]ₙ'],
 ['What is vulcanization?','주로 황을 이용해 고무 사슬 사이에 가교를 만든다','물을 첨가하여 단량체를 완전히 분해한다','에텐을 에탄으로 수소화한다','단백질의 펩타이드 결합을 가수분해한다'],
 ['What is a peptide bond?','아미노산 사이에 형성된 amide 결합','단당류 두 고리 사이의 glycosidic 결합','DNA 염기 사이의 수소 결합','고무 사슬 사이의 황 가교'],
 ['What is protein primary structure?','폴리펩타이드 사슬의 아미노산 서열','서로 다른 단백질 소단위체의 배열','α-나선과 β-병풍 구조','한 사슬의 전체 3차원 접힘'],
 ['Which monosaccharides form sucrose?','Glucose + fructose','Glucose + galactose','Glucose + glucose','Fructose + galactose'],
 ['Which monosaccharides form lactose?','Galactose + glucose','Glucose + fructose','Glucose + glucose','Fructose + fructose'],
 ['What are the three components of a nucleotide?','오탄당, 질소 염기, 인산기','아미노산, 지방산, 인산기','포도당, 아미노기, 금속 이온','지방산, 글리세롤, 염기'],
 ['What are the complementary DNA base pairs?','A–T와 G–C','A–C와 G–T','A–G와 C–T','A–U와 G–C'],
];
export const quizItems:QuizItem[] = definitions.map(([question,correct,...wrong])=>{const card=cards.find(c=>c.question===question);if(!card) throw new Error(`Quiz card missing: ${question}`);return {card,correct,choices:[correct,...wrong]};});
export function shuffle<T>(items:T[]):T[]{const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
