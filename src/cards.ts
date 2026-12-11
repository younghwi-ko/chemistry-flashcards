import { rows21 } from './data21';
import { rows22 } from './data22';
export interface Card { id:string; chapter:'21'|'22'; section:string; priority:'높음'|'보통'|'낮음'; question:string; translation:string; answer:string; source:string; page:string }
function parse(chapter:'21'|'22', rows:string):Card[] { return rows.trim().split('\n').map((line,index)=>{const [section,page,priority,question,translation,answer]=line.split('|'); if(!answer) throw new Error(`Invalid card ${chapter}-${index+1}`); return {id:`ch${chapter}-${String(index+1).padStart(3,'0')}`,chapter,section,priority:priority as Card['priority'],question,translation,answer,source:`Ch${chapter}_2026.pdf`,page};}); }
export const cards:Card[] = [...parse('21',rows21),...parse('22',rows22)];
