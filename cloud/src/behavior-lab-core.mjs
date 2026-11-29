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
 const questions=[];
 if(!before)questions.push('행동 직전에 사람·소리·거리·환경에 어떤 변화가 있었나요?');
 if(!after)questions.push('자극이 사라진 뒤 무엇을 했고, 평소 상태로 돌아왔나요?');
 questions.push('지속시간·반복 횟수와 평소 대비 변화는 어떠했나요?','같은 개가 낸 소리인가요? 화면 밖 사람·동물·TV 소리는 없었나요?');
 if(input.source==='audio')questions.push('소리만으로는 자세와 발성 주체를 확인할 수 없습니다. 당시 몸의 움직임을 보셨나요?');
 if(input.source==='cctv')questions.push('사각지대·시간 오차·마이크 거리와 영상 전후 구간을 확인하셨나요?');
 if(input.source==='text')questions.push('감정 해석을 덧붙이기 전, 직접 본 움직임과 들은 소리를 구체적으로 적어 주세요.');
 const priority=input.healthConcern||input.biteRisk?'professional_review':'more_observation';
 const explanations=[];
 if(priority!=='professional_review'&&input.triggerKnown===true&&before){
  explanations.push({title:'직전 상황과 관련된 반응 가능성',status:'unvalidated_hypothesis',support:['보호자가 직전 변화와 행동을 함께 기록했습니다.'],against:['시간상 먼저 일어났다는 사실만으로 원인을 증명하지 않습니다.','그 변화가 없었던 상황과 아직 비교하지 않았습니다.']},
   {title:'습관·기대 또는 관찰하지 못한 맥락 가능성',status:'unvalidated_hypothesis',support:['동일 행동에는 여러 설명이 가능합니다.'],against:['반복 기록과 행동 후 변화가 부족해 설명을 선택할 수 없습니다.']});
 }
 const actions=priority==='professional_review'?['안전한 거리를 확보하고 행동을 재현하거나 개를 자극하지 마세요.','갑작스러운 건강 변화·통증 우려는 수의사에게, 물림 위험·반복 행동은 자격을 확인한 전문가에게 상담하세요.']:['자연스럽게 발생한 상황에서 전·중·후를 함께 기록해 주세요.','불편한 반응을 다시 만들거나 벌을 주지 말고 편히 물러나 쉴 수 있게 해 주세요.'];
 return {version:VERSION,kind:'guardian_context_report',created_at:new Date().toISOString(),petName,source:input.source,sourceLabel:sourceNames[input.source],model_analysis:false,training_approved:false,emotion:null,intent:null,priority,observations,explanations,questions,actions,traits,notice:'보호자 보고를 구조화한 미검증 규칙 기반 리포트 · AI 모델 분석 아님. 파일 내용 자동 인식·현재 심리 진단·의도 번역을 하지 않았습니다.'};
}
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function reportHTML(report){
 const list=values=>'<ul>'+values.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
 const traits=report.traits;
 return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>PetSense 관찰 리포트</title><style>body{max-width:850px;margin:40px auto;padding:24px;font:16px/1.8 system-ui;color:#203e33}h1,h2{color:#35664a}section{border:1px solid #dce7df;padding:22px;margin:20px 0;border-radius:16px}p,li{white-space:pre-wrap;overflow-wrap:anywhere}small{color:#53675c}@media print{section{break-inside:avoid}body{margin:0}}</style></head><body><p>PetSense AI · 보호자 관찰 리포트</p><h1>${esc(report.petName)}의 그 순간</h1><small>${esc(report.created_at)} · ${esc(report.sourceLabel)} · ${esc(report.version)}</small><p>${esc(report.notice)}</p><section><h2>1. 보호자가 관찰한 사실</h2>${report.observations.map(o=>'<h3>'+esc(o.label)+'</h3><p>'+esc(o.value)+'</p><small>출처: 보호자 보고</small>').join('')}</section><section><h2>2. 가능한 설명과 판단 한계</h2>${report.explanations.length?report.explanations.map(h=>'<h3>'+esc(h.title)+'</h3><small>검증 전 가설</small>'+list(h.support)+list(h.against)).join(''):'<p>판단 유보 · 추가 정보 또는 전문가 확인이 필요합니다.</p>'}<p>현재 감정·의도: 판단 유보. 점수와 확률을 생성하지 않았습니다.</p></section><section><h2>3. 다음 확인과 안전한 행동</h2>${list(report.questions)}${list(report.actions)}</section><section><h2>4. 보호자 설문 성향 카드</h2>${traits?'<p>'+esc(traits.notice)+'</p><p>유형: '+esc(traits.type??'관찰 부족')+'</p>'+list(traits.axes.map(a=>a.name+': '+a.label+' · '+(a.score??'미산출')+'/100 · 응답 '+a.answered+'/6')):'<p>설문 미실시 · 현재 심리와 성향은 별개입니다.</p>'}</section><p>내보낸 사본은 기기에서 직접 관리하세요. 서버 저장·자동 학습·전문가 검수를 수행하지 않았습니다.</p></body></html>`;
}
