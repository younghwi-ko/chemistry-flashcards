import type {Card} from './cards'

// Each row compares values from the same lecture example.
const tables: [string, string, string[]][] = [
 ['21-157 21-158','d 블록의 위치',['주기|채움|범위','4|3d|Sc–Zn','5|4d|Y–Cd','6|5d|교안 Lu–Hg']],
 ['21-159 21-160 21-161','표 21.2 · 대표값 비교',['성질|Fe|Cu','원자 반지름 (pm)|126|128','1차 IE (eV)|7.87|7.73','3차 IE (eV)|30.65|36.83','환원 전위 (V)|−0.44|+0.34','녹는점 (°C)|1530|1083','밀도 (g/cm³)|7.86|8.92','상대 전도도|17|97']],
 ['21-162 21-163','첫 전이 계열 · 성질과 용도',['원소|핵심 특징','Sc|란타넘족과 유사','Ti|가벼운 구조재','V · Co|합금','Cr · Ni|내식성·도금','Mn|강철 경도 증가','Fe|철강의 주성분','Cu|배관·전선','Zn|강철 보호']],
 ['21-164 21-165 21-166 21-069 21-139 21-140','금속 산화수와 화합물 예',['금속|산화수|화합물','Cr|+3 / +6|Cr₂O₃ / CrO₃','Mn|+4 / +7|MnO₂ / KMnO₄','Fe|+2 / +3|FeO / Fe₂O₃','Co|+2 / +3|CoO / Co₂O₃','Ni|+2|NiCl₂','Cu|+1 / +2|Cu₂O / CuO']],
 ['21-167','구리 함유 합금 · 교안 질량비',['합금|주요 성분','황동|Cu와 Zn','청동|Cu와 Sn','Sterling silver|Ag 92.5%, Cu 7.5%','18K / 14K|Au 약 75% / 58%']],
 ['21-168 21-016','Werner 실험 · Co(III)',['배위권|바깥 Cl⁻|이온 수','[Co(NH₃)₆]³⁺|3|4','[Co(NH₃)₅Cl]²⁺|2|3','[Co(NH₃)₄Cl₂]⁺|1|2','[Co(NH₃)₃Cl₃]|0|0']],
 ['21-018 21-080','배위수와 기하 · 국소 모형',['배위수|구조|혼성','2|직선|sp','4|사면체|sp³','4|평면 사각형|dsp²','6|팔면체|d²sp³']],
 ['21-170','교안식 명명 예시',['화학식|영어 명칭','K₄[Fe(CN)₆]|Potassium hexacyanoferrate(II)','K₃[Fe(CN)₆]|Potassium hexacyanoferrate(III)','Fe(CO)₅|Pentacarbonyliron(0)','K₃[Co(NO₂)₆]|Potassium hexanitrocobaltate(III)','[Co(NH₃)₅CO₃]Cl|Pentaamminecarbonatocobalt(III) chloride','[Cr(H₂O)₄Cl₂]Cl|Tetraaquadichlorochromium(III) chloride','[Pt(en)₃]Br₄|Tris(ethylenediamine)platinum(IV) bromide','K₂[CuCl₄]|Potassium tetrachlorocuprate(II)']],
 ['21-171 21-036','팔면체 · 같은 리간드 사이 각도',['배열|각도','cis / trans|90° / 180°','fac|90°, 90°, 90°','mer|90°, 90°, 180°']],
 ['21-174','표 21.17 · Cr(III) 착이온의 관찰색',['착이온|색','[Cr(H₂O)₆]³⁺|보라','[Cr(H₂O)₅Cl]²⁺|청록','[Cr(H₂O)₄Cl₂]⁺|초록','[Cr(NH₃)₆]³⁺|노랑','[Cr(NH₃)₅Cl]²⁺|자주','[Cr(NH₃)₄Cl₂]⁺|보라']],
 ['21-176 21-059 21-087','높은 준위에서 낮은 준위 순 · 교안 모형',['배위장|에너지 순서','구형|다섯 준위가 같음','사면체|t₂ > e','팔면체|eᵍ > t₂g','평면 사각형|dx²−y² > dxy > dz² > (dxz, dyz)','선형 z축|dz² > (dxz, dyz) > (dxy, dx²−y²)']],
 ['21-177 21-153 21-154','표 21.18 · 교안에 소개된 예',['금속|관련 기능','Sc · Ti · V|인체 기능 미제시','Cr|교안의 인슐린 관련 예','Mn|효소 작용','Fe|산소·전자 전달','Co|비타민 B₁₂','Ni|일부 생물의 urease','Cu|효소와 철 대사','Zn|인슐린 저장과 효소']],
 ['21-089 21-178','Myoglobin · 철 배위 자리',['자리|리간드','적도면 1~4|Porphyrin의 N 네 개','축 5|근위 histidine의 N','축 6|산소 결합 자리']],
 ['21-184','고로의 환원 과정 · 위에서 아래로',['단계|반응식','1|3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂','2|Fe₃O₄ + CO → 3FeO + CO₂','3|FeO + CO → Fe + CO₂','CO 재생|CO₂ + C → 2CO','슬래그|CaO + SiO₂ → CaSiO₃']],
 ['22-238 22-227 22-228 22-229 22-230','표 22.1 · 직쇄 알케인과 같은 분자식의 구조 수',['탄소|녹는점 / 끓는점 °C|구조 수','1|−182 / −162|1','2|−183 / −89|1','3|−187 / −42|1','4|−138 / 0|2','5|−130 / 36|3','6|−95 / 68|5','7|−91 / 98|9','8|−57 / 126|18','9|−54 / 151|35','10|−30 / 174|75']],
 ['22-249 22-029','작용기와 대표 구조',['계열|구조','Haloalkane|R–X','Alcohol|R–OH','Ether|R–O–R′','Aldehyde|R–CHO','Ketone|R–CO–R′','Acid|R–COOH','Ester|R–COOR′','Amine|R–NH₂, R₂NH, R₃N','Amide|R–CONH₂ 등']],
 ['22-217','같은 탄소 수의 대표 끓는점 (°C)',['탄소|에터|알코올','2|−25|79','3|11|97','4|35|117','5|64|138','6|91|157']],
 ['22-231','교안의 2019년 비율',['종류|비율','PE|38%','PP|25%','ABS|4%','PC|2%','PET|8%','PS|5%','PVC|18%']],
 ['22-205 22-206 22-056','표 22.7 · 단량체와 용도',['고분자|단량체|용도','PE|Ethene|필름','PP|Propene|카펫','PVC|Vinyl chloride|배관','PAN|Acrylonitrile|섬유','PTFE|CF₂=CF₂|절연재','PS|Styrene|단열재','PB|Butadiene|타이어','SBR|Styrene + butadiene|합성고무']],
 ['22-267 22-266','이당류의 결합',['당|구성|결합','Sucrose|Glc + Fru|α1↔β2','Lactose|Gal + Glc|β1→4','Maltose|Glc + Glc|α1→4']],
 ['22-088 22-089','포도당 중합체',['종류|주사슬|가지','Amylose|α1→4|거의 없음','Amylopectin|α1→4|α1→6','Glycogen|α1→4|더 잦은 α1→6','Cellulose|β1→4|없음']]
]
const byId = new Map(tables.flatMap(([ids,title,rows]) =>
  ids.split(' ').map(id => ['ch'+id, {title, rows, werner:ids.startsWith('21-168 ')}] as const)
))
export function ReviewTable({card}:{card:Card}) {
  const table = byId.get(card.id)
  if (!table) return null
  return <span className="visual extra-visual">
    <span role="table" aria-label={table.title} className="cfse-table">
      <span className="cfse-title">{table.title}</span>
      {table.rows.map((row,i) => {
        const cells = row.split('|')
        return <span key={row} role="row" className={i ? 'cfse-row' : 'cfse-row cfse-header'}
          style={{gridTemplateColumns:table.werner ? 'minmax(max-content, 1.7fr) 1fr 1fr' : 'repeat('+cells.length+', minmax(0,1fr))',overflowWrap:'anywhere',gap:4}}>
          {cells.map((value,j) => <span role={i?'cell':'columnheader'} key={j}
            style={table.werner && j===0 ? {whiteSpace:'nowrap'} : undefined}>{value}</span>)}
        </span>
      })}
    </span>
  </span>
}
