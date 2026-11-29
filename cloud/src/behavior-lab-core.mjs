import {detailReport} from './behavior-report-detail.mjs';
export const VERSION='guardian-context-traits-v1';
export const AXES=[
 {id:'social',name:'사람과의 거리',high:'다가감 선호',low:'거리 선호',letters:['S','C'],items:[['익숙한 방문객에게 스스로 다가가 냄새를 확인했다.',false],['보호자 외의 익숙한 사람 옆에서 편하게 머물렀다.',false],['먼저 다가갈 수 있을 때도 사람과 거리를 유지했다.',true],['상호작용이 끝난 뒤 다시 사람 가까이 왔다.',false],['사람이 있는 자리보다 조용히 떨어진 자리를 선택했다.',true],['원할 때 물러날 수 있는 상황에서 사람과의 접촉을 선택했다.',false]]},
 {id:'activity',name:'일상 활동',high:'활동 선호',low:'휴식 선호',letters:['A','R'],items:[['건강 상태에 맞는 일상에서 스스로 놀이를 시작했다.',false],['편히 쉴 수 있을 때도 주변을 움직이며 살폈다.',false],['놀이가 가능해도 쉬는 자리를 선택했다.',true],['짧은 놀이가 끝난 뒤 다시 참여했다.',false],['평소 깨어 있는 시간에 누워 지내는 편이었다.',true],['보호자와의 활동에 자발적으로 참여했다.',false]]},
 {id:'novelty',name:'새로움 탐색',high:'탐색 선호',low:'익숙함 선호',letters:['E','F'],items:[['스스로 거리를 정할 수 있을 때 새로운 물건의 냄새를 확인했다.',false],['안전한 낯선 길에서 자발적으로 주변을 살폈다.',false],['낯선 장소에서는 익숙한 자리로 돌아가려 했다.',true],['새로운 놀이 도구를 천천히 살펴보았다.',false],['새 물건보다 익숙한 물건을 반복해 선택했다.',true],['선택할 수 있을 때 새로운 공간을 탐색했다.',false]]},
 {id:'settling',name:'자극 뒤 진정',high:'비교적 빠른 진정',low:'진정에 시간 필요',letters:['Q','T'],items:[['일상적인 작은 자극이 사라진 뒤 쉬던 행동으로 돌아갔다.',false],['가벼운 흥분 뒤 평소 호흡과 움직임으로 돌아왔다.',false],['평소의 작은 자극이 끝나도 주변을 오래 살폈다.',true],['방문객과의 만남 뒤 편한 자리에서 쉬었다.',false],['일상 활동이 끝나도 오래 서성이거나 발성을 이어갔다.',true],['방해가 없는 편한 공간에서 스스로 휴식을 선택했다.',false]]}
];
export const QUESTIONS=AXES.flatMap(a=>a.items.map(([text,reverse],i)=>({id:a.id+'_'+i,axis:a.id,text,reverse})));
function bounded(value,max,required=false){const s=String(value??'').trim();if(s.length>max||(required&&!s))throw new Error(`입력은 ${max}자 이내로 작성해 주세요.`);return s;}
function dogOnly(species){if(species!=='dog')throw new Error('현재는 반려견만 지원합니다.');}
export function scoreTraits({answers={},days=0,contexts=0,species='dog'}={}){
 dogOnly(species);if(!Number.isInteger(days)||days<0||days>3650||!Number.isInteger(contexts)||contexts<0||contexts>10)throw new Error('관찰 기간과 상황 수를 확인하세요.');
 if(!answers||typeof answers!=='object'||Array.isArray(answers))throw new Error('설문 응답 형식을 확인하세요.');
 if(Object.keys(answers).some(id=>!QUESTIONS.some(q=>q.id===id)))throw new Error('알 수 없는 설문 항목입니다.');
 const axes=AXES.map(axis=>{
  const qs=QUESTIONS.filter(q=>q.axis===axis.id);const values=[];
  for(const q of qs){const v=answers[q.id];if(v==null)continue;if(!Number.isInteger(v)||v<0||v>4)throw new Error('설문은 0~4 또는 관찰 기회 없음으로 응답하세요.');values.push(q.reverse?4-v:v);}
  const enough=values.length>=5;const score=enough?Math.round(values.reduce((a,b)=>a+b,0)/values.length*25):null;
  const letter=score==null?'?':score>=63?axis.letters[0]:score<=37?axis.letters[1]:'X';
  return {id:axis.id,name:axis.name,high:axis.high,low:axis.low,answered:values.length,total:6,score,letter,label:score==null?'관찰 부족':letter==='X'?'중간·상황에 따라 다름':score>=63?axis.high:axis.low};
 });
 const ready=days>=14&&contexts>=2&&axes.every(a=>a.score!==null);
 return {version:VERSION,kind:'guardian_reported_traits',validated:false,days,contexts,axes,type:ready?axes.map(a=>a.letter).join(''):null,status:ready?'descriptive_only':'insufficient_observation',notice:'자체 작성 설문 베타입니다. MBTI·C-BARQ 검사나 진단이 아니며, 점수는 확률·정상/비정상·현재 감정이 아닙니다.'};
}
export function buildContextReport(input,traits=null){
 dogOnly(input.species??'dog');if(input.consent!==true)throw new Error('기기 내 기록 처리에 동의해 주세요.');
 if(!['text','video','audio','cctv'].includes(input.source))throw new Error('입력 경로를 확인하세요.');
 for(const key of ['triggerKnown','healthConcern','biteRisk'])if(input[key]!=null&&typeof input[key]!=='boolean')throw new Error('확인 항목의 형식을 확인하세요.');
 const petName=bounded(input.petName,40,true),before=bounded(input.before,2000),during=bounded(input.during,2000,true),after=bounded(input.after,2000);
 const sourceNames={text:'직접 상황 설명',video:'휴대폰 영상 참고',audio:'음성 참고',cctv:'펫CCTV 장면을 보호자가 확인'};
 const observations=[['행동 전',before],['보이는 행동·들리는 소리',during],['행동 후',after]].filter(([,value])=>value).map(([label,value])=>({label,value,source:'guardian_report'}));
 const priority=input.healthConcern||input.biteRisk?'professional_review':'more_observation';
 const actions=priority==='professional_review'?['안전한 거리를 확보하고 행동을 재현하거나 개를 자극하지 마세요.','갑작스러운 건강 변화·통증 우려는 수의사에게, 물림 위험·반복 행동은 자격을 확인한 전문가에게 상담하세요.']:[];
 const report={version:VERSION,kind:'guardian_context_report',created_at:new Date().toISOString(),petName,source:input.source,sourceLabel:sourceNames[input.source],model_analysis:false,training_approved:false,emotion:null,intent:null,priority,observations,actions,traits,notice:'보호자 보고와 선택한 상황에 연결한 미검증 규칙 기반 리포트 · AI 모델 분석 아님. 파일 내용 자동 인식·현재 심리 진단·의도 번역을 하지 않았습니다.'};
 return {...report,...detailReport(input,report)};
}
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function reportSections(r){
 const p=text=>({type:'paragraph',text}),list=items=>({type:'list',items}),caption=text=>({type:'caption',text}),sub=text=>({type:'subheading',text});
 return [
  {title:'1. 판단 요약',blocks:[p(r.summary),sub('이번 입력에서 구분에 중요한 점'),p(r.workingAssessment),caption(`입력 자료 ${r.coverage.reported}/${r.coverage.total}항목 · 입력 충족도이며 분석 정확도나 확률이 아닙니다.`),{type:'table',columns:['이번 사건 · 보호자 입력','값'],rows:r.measurements.map(x=>[x.label,x.value])},p(r.baseline)]},
  {title:'2. 자료와 근거',blocks:[caption('각 E번호는 설명 후보가 참조하는 입력입니다. 보호자 보고를 독립 검증한 사실로 표시하지 않습니다.'),{type:'table',columns:['근거','관찰 항목','보고 내용'],rows:r.evidence.map(x=>[x.id,x.label,x.value])}]},
  {title:'3. 대안 설명 비교',blocks:r.explanations.length?r.explanations.flatMap(h=>[sub(h.title),p(h.meaning),caption('검증 전 가설 · 우열이나 확률을 계산하지 않음'),sub('검토하게 하는 자료'),list(h.support),sub('반대 단서와 판단 한계'),list(h.against),sub('해석을 바꿀 수 있는 정보'),list(h.missing),p('확인 방법: '+h.check)]):[p('설명 후보 생성 보류 · 상황/직전 변화/주체를 확인하거나 건강·안전 우려를 먼저 해결해야 합니다.')]},
  {title:'4. 심리·의도에 대해 말할 수 있는 범위',blocks:r.interpretation.map(p)},
  {title:'5. 우선 확인할 질문',blocks:[list(r.questions)]},
  {title:'6. 지금 할 일과 다음 관찰 계획',blocks:[sub('지금의 안전한 대응'),list(r.actions),sub('자료를 더 얻는 방법'),list(r.observationPlan),caption('관찰 횟수를 채우기 위해 불편한 상황을 재현하지 마세요. 건강·안전 우려가 있으면 기록을 더 모으기보다 상담을 우선합니다.')]},
  {title:'7. 평소와 비교 · 성향의 활용 한계',blocks:[p(r.baseline),...r.traitsContext.map(p),...(r.traits?[caption(r.traits.notice),p('자체 설문 요약 코드: '+(r.traits.type??'관찰 부족'))]:[])]},
  {title:'8. 일반 참고 근거와 이 보고서의 한계',blocks:[list(r.limitations),...r.references.map(x=>p(x.title+' · '+x.url)),caption('참고 문헌은 정보 수집/안전 원칙의 일반 근거입니다. 이 사례의 원인·심리 또는 자체 규칙의 정확도를 검증한 자료가 아닙니다. 전문가 검수·자동 학습·서버 저장을 하지 않았습니다.')]}
 ];
}
export function reportHTML(report){
 const block=b=>b.type==='list'?'<ul>'+b.items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':b.type==='table'?'<table><thead><tr>'+b.columns.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':b.type==='subheading'?'<h3>'+esc(b.text)+'</h3>':b.type==='caption'?'<p class="caption">'+esc(b.text)+'</p>':'<p>'+esc(b.text)+'</p>';
 const time=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'medium',timeStyle:'short'}).format(new Date(report.created_at));
 return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>PetSense 상세 관찰 리포트</title><style>body{max-width:940px;margin:30px auto;padding:24px;font:15px/1.7 system-ui;color:#203e33}h1,h2{color:#35664a}h1{font-size:32px}h2{font-size:22px;border-bottom:1px solid #dce7df;padding-bottom:9px}h3{font-size:16px;margin:19px 0 6px}section{padding:15px 0;margin:16px 0}p,li,td{overflow-wrap:anywhere;white-space:pre-wrap}.caption,small{color:#53675c;font-size:12px}table{border-collapse:collapse;width:100%;font-size:13px;margin:18px 0}th,td{border:1px solid #dbe5da;padding:10px;text-align:left;vertical-align:top}th{background:#edf4e9}li{margin:6px 0}header{border-top:5px solid #4f7b56;padding-top:18px}header p{font-size:13px}@media print{body{font-size:13px;padding:5px;margin:0}h2,h3{break-after:avoid}tr{break-inside:avoid}thead{display:table-header-group}section{margin:8px 0}table{font-size:12px}}</style></head><body><header><p>PetSense AI · 보호자 상세 관찰 리포트</p><h1>${esc(report.petName)}의 행동을 이해하기</h1><small>생성: ${esc(time)} KST · ${esc(report.sourceLabel)} · ${esc(report.report_version)}</small><p>${esc(report.notice)}</p></header>${reportSections(report).map(s=>'<section><h2>'+esc(s.title)+'</h2>'+s.blocks.map(block).join('')+'</section>').join('')}<footer><p class="caption">내보낸 사본은 기기에서 직접 관리하세요. 이 보고서는 진단서나 전문가 판정서가 아닙니다.</p></footer></body></html>`;
}
