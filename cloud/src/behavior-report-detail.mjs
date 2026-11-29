// Product hypotheses, not a validated behavioral or clinical decision model.
export const CONTEXTS={unknown:'상황 미확인',visitor:'방문객·초인종',alone:'혼자 있는 상황',walk:'산책·외부 자극',play:'놀이·상호작용',rest:'휴식 중 변화'};
const LABELS={bodyState:{unknown:'미확인',loose:'몸이 비교적 느슨함',tense:'몸이 굳거나 긴장함',retreat:'몸을 낮추거나 물러남'},approach:{unknown:'미확인',voluntary:'자발적 접근',avoided:'접근을 피함'},recovery:{unknown:'미확인',returned:'평소 행동·휴식으로 복귀',ongoing:'반응이 아직 이어짐'},soundIdentity:{uncertain:'발성 주체 미확인',same_dog:'같은 개의 소리로 보호자가 확인',other:'다른 주체의 소리'},usualChange:{unknown:'평소 비교 자료 없음',usual:'평소와 비슷하다는 보호자 보고',new:'처음 관찰했다는 보호자 보고',increased:'평소보다 늘었다는 보호자 보고'}};
const SCENARIOS={
 visitor:[
  ['orientation','방문자 변화에 대한 주변 확인 반응','문·소리·사람의 변화에 주의를 돌린 반응인지 살펴볼 수 있습니다. 짖음 자체로 경계나 적대 의도를 확정하지 않습니다.','이전에 자연스럽게 방문객이 왔을 때도 같은 순서였나요?','기존 기록에서 초인종/문 열림/사람 접근 중 무엇이 먼저 있었는지 비교합니다. 확인을 위해 초인종을 다시 울리지 않습니다.'],
  ['contact','사회적 접근·상호작용 기대 가능성','보리가 스스로 가까이 가고 접촉을 선택했는지가 중요합니다. 접근했다고 반드시 즐겁거나 만져도 된다는 뜻은 아닙니다.','개가 먼저 다가갔나요, 사람이 다가오자 거리를 좁힌 것인가요?','자연스러운 만남에서 접근과 물러남을 자유롭게 선택했는지, 그때 몸의 긴장이 어땠는지 기록합니다.'],
  ['distance','낯선 대상과 거리 조절이 필요했을 가능성','물러남·굳은 몸·접근 회피가 함께 있는지 확인합니다. 뒤에 접근하거나 쉬었다는 사실도 앞선 불편함을 완전히 배제하지 않습니다.','처음 반응할 때와 냄새를 맡을 때의 몸·거리는 같았나요?','같은 사건 안에서 사람과의 거리가 달라질 때 행동이 어떻게 바뀌었는지 이미 관찰한 내용을 나눠 적습니다.']
 ],
 alone:[
  ['alone','혼자 있는 상황의 불편함 가능성','보호자 부재와 행동의 시작/종료가 반복해서 연결되는지 확인해야 합니다. 한 번의 발성으로 분리불안을 진단할 수 없습니다.','외출 뒤 언제 시작했고, 쉬거나 먹는 행동도 관찰됐나요?','이미 확보된 자연스러운 부재 기록에서 시작 지연·지속·휴식 여부를 확인합니다. 촬영을 위해 혼자 두는 시간을 늘리지 않습니다.'],
  ['environment','주변 소리·움직임에 대한 반응 가능성','보호자가 없더라도 복도 소리·차량·다른 동물 같은 자극이 있을 수 있습니다. 부재 자체가 원인이라는 가정을 분리합니다.','같은 시각 복도·창밖·TV에서 소리가 있었나요?','기존 영상의 발성 직전 환경 소리와 개의 방향을 확인하고 사각지대는 미확인으로 남깁니다.'],
  ['access','접근 제한·생활 기대와 관련된 반응 가능성','문이나 울타리 쪽 행동이 접근 시도와 연결되는지 확인할 수 있습니다. 목적을 단정하거나 강제로 제한해 시험하지 않습니다.','문·출입구에 머물렀나요, 공간 전체를 움직였나요?','같은 기록에서 위치와 이후 휴식·활동을 확인하고 생활 일정을 함께 적습니다.']
 ],
 walk:[
  ['activity','산책 활동에 대한 기대·각성 가능성','리드줄 준비·밖으로 나감 등 활동 신호와 행동이 연결되는지 비교합니다. 높은 활동성 설문 점수가 이번 행동의 원인을 증명하지는 않습니다.','외출 준비 때부터였나요, 특정 대상을 본 뒤였나요?','이미 발생한 산책에서 준비 단계와 외부 자극 이후를 구분해 기록합니다.'],
  ['contact','외부 대상에게 접근하려는 반응 가능성','관심 대상과 자발적 접근 여부를 확인합니다. 앞으로 향한 움직임만으로 친화/공격 중 하나를 선택하지 않습니다.','무엇을 바라봤고, 거리가 달라진 뒤에도 반응했나요?','안전을 확보한 일상 기록에서 대상 종류·대략적 거리·뒤의 변화를 적고 접근을 강요하지 않습니다.'],
  ['distance','외부 자극과 거리가 필요한 반응 가능성','굳음·회피·뒤로 물러남이 함께 기록되는지 확인합니다. 실제 안전 위험은 별도로 판단해야 합니다.','피할 수 있었나요? 몸이 굳거나 뒤로 빠졌나요?','불편한 대상을 재현하지 않고 이미 관찰한 거리/방향/회복 정보를 정리합니다.']
 ],
 play:[
  ['activity','놀이 흐름의 각성·참여 반응 가능성','발성이나 빠른 움직임이 자발적 참여와 함께 있었는지 확인합니다. 놀이 상황이라는 이름만으로 모두 편안하다고 가정하지 않습니다.','둘 다 스스로 다시 참여했나요? 멈출 수 있었나요?','자연스러운 놀이 기록에서 중단·재참여·서로 물러날 기회가 있었는지 확인합니다.'],
  ['contact','상호작용을 이어가려는 행동 가능성','개가 다시 다가가거나 도구를 가져오는 행동이 있었는지 확인합니다. 보호자의 기대를 개의 의도 정답으로 바꾸지 않습니다.','쉬는 선택지가 있을 때 무엇을 선택했나요?','기존 사건에서 누가 다시 시작했는지와 그때의 자세를 적습니다.'],
  ['distance','중단·거리 확보가 필요했을 가능성','굳음·회피·자리를 벗어남이 있었다면 놀이 지속만으로 해석하지 않습니다. 물림/건강 우려는 전문가 확인이 우선입니다.','피하거나 멈추려는 행동이 무시되지는 않았나요?','불편한 상황을 반복하지 말고 중단 전후 변화와 회복을 정리합니다.']
 ],
 rest:[
  ['environment','휴식 중 환경 변화에 대한 반응 가능성','주변 소리·움직임이 휴식을 방해했는지 먼저 확인합니다. 보이지 않는 자극을 없었다고 채우지 않습니다.','소리·사람 접근·자리 변화가 직전에 있었나요?','이미 관찰한 사건의 전후 환경과 개의 위치를 정리하고 휴식을 방해해 재현하지 않습니다.'],
  ['access','생활 일정·상호작용 기대와 관련될 가능성','식사·이동·보호자 활동의 변화와 연결되는지 확인할 수 있습니다. 발성만으로 배고픔을 번역하지 않습니다.','평소 일정과 같은 시각이었나요? 이후 어떤 행동을 선택했나요?','기존 일지에서 같은 시간대의 상황·활동을 비교하고 기록이 없으면 미확인으로 남깁니다.'],
  ['discomfort','신체 불편 등 다른 설명을 확인할 필요','갑작스럽거나 반복되는 휴식 중 변화는 건강 이력과 함께 수의사에게 확인할 수 있습니다. 이 앱은 통증 여부를 판별하지 않습니다.','최근 움직임·식사·수면·접촉 반응에도 변화가 있나요?','건강 변화가 의심되면 추가 관찰을 기다리지 말고 상담하며, 불편한 부위를 눌러 시험하지 않습니다.']
 ]};
function choice(input,key,labels,fallback){const value=input[key]??fallback;if(!Object.hasOwn(labels,value))throw new Error('추가 관찰 항목을 확인하세요: '+key);return value;}
function number(input,key,max,integer=false){const v=input[key];if(v==null||v==='')return null;if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>max||(integer&&!Number.isInteger(v)))throw new Error('시간·횟수 입력을 확인하세요.');return v;}
export function detailReport(input,base){
 const kind=choice(input,'caseContext',CONTEXTS,'unknown');const d={};for(const [key,labels] of Object.entries(LABELS))d[key]=choice(input,key,labels,key==='soundIdentity'?'uncertain':'unknown');
 const duration=number(input,'durationSeconds',3600),recovery=number(input,'recoverySeconds',3600),repetitions=number(input,'repetitions',1000,true);
 if(recovery!==null&&d.recovery!=='returned')throw new Error('복귀 시간을 입력하려면 평소 행동·휴식 복귀를 확인해 주세요.');
 const before=base.observations.find(x=>x.label==='행동 전')?.value??'',during=base.observations.find(x=>x.label==='보이는 행동·들리는 소리')?.value??'',after=base.observations.find(x=>x.label==='행동 후')?.value??'';
 const evidence=[];const add=(label,value,present=true)=>{const row={id:'E'+(evidence.length+1),label,value:present?value:'미입력 / 미확인',status:present?'guardian_report':'missing',source:'보호자 입력 · 독립 확인 안 됨'};evidence.push(row);return row;};
 add('상황 선택',CONTEXTS[kind],kind!=='unknown');add('행동 전',before,!!before);add('관찰한 행동',during,true);add('행동 후',after,!!after);add('몸의 상태',LABELS.bodyState[d.bodyState],d.bodyState!=='unknown');add('접근/회피',LABELS.approach[d.approach],d.approach!=='unknown');add('이후 회복',LABELS.recovery[d.recovery]+(recovery===null?'':` · ${recovery}초`),d.recovery!=='unknown');add('발성 주체',LABELS.soundIdentity[d.soundIdentity],d.soundIdentity!=='uncertain');add('행동 지속',duration+'초',duration!==null);add('발성/행동 반복',repetitions+'회',repetitions!==null);add('평소와 비교',LABELS.usualChange[d.usualChange],d.usualChange!=='unknown');
 const ref=id=>{const e=evidence.find(e=>e.id===id);return `${e.id} ${e.label}: “${e.value}”`;};
 const safety=base.priority==='professional_review';const attributionMissing=d.soundIdentity==='other'||(base.source==='audio'&&d.soundIdentity!=='same_dog');
 const ready=!safety&&kind!=='unknown'&&input.triggerKnown===true&&!!before&&!attributionMissing;
 const explanations=ready?SCENARIOS[kind].map(([id,title,meaning,question,check])=>{
  const support=[ref('E1'),ref('E2'),ref('E3')],against=[];
  if(after)support.push(ref('E4'));
  if(['contact','activity','access'].includes(id)){
   if(d.approach==='voluntary')support.push('자발적 접근이 보고됐습니다. '+ref('E6'));
   if(d.bodyState==='loose')support.push('느슨한 몸 상태가 보고됐습니다. '+ref('E5'));
   if(d.approach==='avoided'||['tense','retreat'].includes(d.bodyState))against.push('접근 회피 또는 긴장 단서가 있어 상호작용 기대만으로 해석하기 어렵습니다. '+ref('E5')+' / '+ref('E6'));
  }
  if(['distance','alone','discomfort'].includes(id)){
   if(['tense','retreat'].includes(d.bodyState)||d.approach==='avoided')support.push('거리/불편 관련 단서를 추가 확인할 이유가 있습니다. '+ref('E5')+' / '+ref('E6'));
   if(d.bodyState==='loose'&&d.approach==='voluntary')against.push('느슨한 몸·자발적 접근 보고는 지속적인 회피만으로 설명하기 어려운 단서입니다. 불편함을 배제하지는 않습니다. '+ref('E5')+' / '+ref('E6'));
  }
  if(d.recovery==='returned'){if(['distance','alone','discomfort'].includes(id))against.push('이후 평소 행동·휴식으로 돌아왔다는 보고는 지속적인 불편함만으로 설명하기 어려운 단서입니다. 앞선 불편함까지 배제하지는 않습니다. '+ref('E7'));else support.push('사건 뒤 평소 행동·휴식 복귀가 보고됐습니다. 이 변화도 설명을 비교할 때 확인할 자료입니다. '+ref('E7'));}
  if(d.recovery==='ongoing')against.push('반응이 아직 이어진다는 보고가 있어 일시적 반응이라고 단순화할 수 없습니다. '+ref('E7'));
  against.push('직전에 산책 준비·소리·사람 접근 등 여러 변화가 겹쳤다면 어느 변화와 관련됐는지 아직 분리되지 않았습니다.','하나의 사건과 보호자 입력만으로 인과관계·감정·의도를 확정할 수 없습니다.');
  return {id,title,meaning,status:'unvalidated_hypothesis',support,against,missing:[question,'자연스럽게 발생했던 다른 기록에서도 같은 순서였는지 확인해야 합니다.'],check};
 }):[];
 const questions=[];
 if(kind==='unknown')questions.push('방문객·혼자 있음·산책·놀이·휴식 중 어느 상황인지 직접 선택해 주세요.');
 if(!before||input.triggerKnown!==true)questions.push('직전 변화가 무엇이었는지 실제로 확인했나요? 모르면 원인 해석을 보류합니다.');
 if(d.bodyState==='unknown')questions.push('행동 당시 몸이 느슨했나요, 굳었나요, 물러났나요? 관찰하지 못했다면 미확인으로 남겨 주세요.');
 if(d.approach==='unknown')questions.push('개가 스스로 접근했나요, 피했나요? 사람과 개 중 누가 먼저 거리를 좁혔나요?');
 if(d.recovery==='unknown')questions.push('이후 평소 행동·휴식으로 돌아왔나요? 아직 이어진다면 복귀로 입력하지 마세요.');
 if(d.soundIdentity!=='same_dog')questions.push(`소리를 낸 개가 ${base.petName}인가요? 화면 밖 개·사람·TV와 구분했나요?`);
 if(d.usualChange==='unknown')questions.push('평소 비슷한 상황의 기록이 있나요? 없으면 변화량·정상 범위를 계산할 수 없습니다.');
 if(duration===null||repetitions===null)questions.push('가능한 경우 지속시간과 횟수를 직접 기록해 주세요. 문장에서 숫자를 자동 추출하지 않습니다.');
 if(d.bodyState==='retreat'&&d.approach==='voluntary')questions.unshift('물러남과 자발적 접근이 함께 선택됐습니다. 각각 어느 시점이었는지 전후로 나눠 확인해 주세요.');
 if(!questions.length)questions.push('기록한 시점·관찰 조건이 맞는지 확인하고, 다음 자연 발생 사례와 비교해 주세요.');
 const plans={visitor:['기존 방문 기록이 있다면 소리/문/사람 변화와 반응의 순서를 적습니다. 새 자극을 만들어 시험하지 않습니다.','다음에 자연스럽게 만남이 생겼을 때 누가 먼저 접근했는지, 몸의 긴장·피할 선택권을 기록합니다.','사건 종료 뒤 휴식 복귀 여부와 시간을 기록합니다. 이 몇 건만으로 정상/비정상이나 개선율을 정하지 않습니다.'],alone:['이미 확보된 자연스러운 부재 기록에서 외출 시각과 첫 반응 시각을 구분합니다.','화면 밖 자극·활동·휴식 구간을 함께 적고, 촬영하려고 혼자 두는 시간을 늘리지 않습니다.','부재 중 식사·활동·휴식 변화가 반복되거나 안전 우려가 있으면 전문가 상담 자료로 정리합니다.'],walk:['기존 산책 기록에서 준비 단계와 특정 대상 이후 반응을 구분합니다.','자연스럽게 발생한 사례의 대상·거리·회피 선택권·뒤의 변화를 기록합니다.','반응을 보기 위해 대상을 더 가까이 만나게 하지 말고 안전한 거리와 이동 가능성을 확보합니다.'],play:['자연스러운 놀이 기록에서 누가 시작하고 멈췄는지 적습니다.','개가 물러나거나 중단할 수 있었는지와 자발적 재참여 여부를 확인합니다.','불편한 반응을 반복시키지 말고 중단 후 평소 행동으로 돌아오는지 기록합니다.'],rest:['휴식 중 변화 직전의 소리·움직임·생활 일정을 기존 기록과 대조합니다.','같은 사건의 행동 전후와 이후 휴식을 기록하되 자고 있는 개를 깨워 시험하지 않습니다.','갑작스러운 변화나 건강 우려가 함께 있으면 기록을 더 모으기보다 수의사에게 상담합니다.'],unknown:['먼저 실제 상황과 행동 전후를 보완합니다.','관찰하지 못한 자세·주체·시간을 추측해서 채우지 않습니다.','설명 후보를 확인하려고 불편한 상황을 재현하지 않습니다.']};
 const observationPlan=safety?['추가 관찰 실험은 중단하고 안전한 거리를 확보하세요.','건강 변화는 수의사, 물림·반복 행동 우려는 자격을 확인한 전문가에게 상담하세요.','이미 있는 전후 기록과 변화 시점만 정리하고, 상담을 위해 위험한 행동을 재현하지 마세요.']:plans[kind];
 const actions=safety?base.actions:[kind==='visitor'?'방문객과 접촉을 강요하지 말고 개가 스스로 거리를 두거나 편히 쉴 수 있게 해 주세요.':kind==='alone'?'기록을 위해 부재 시간을 늘리지 말고, 불편함이 반복되면 생활 조건과 함께 전문가에게 상담하세요.':kind==='walk'?'반응을 시험하려고 대상을 가까이하지 말고 안전하게 거리를 확보해 주세요.':kind==='play'?'중단하거나 물러날 선택권을 주고 불편한 반응이 보이면 상호작용을 멈춰 주세요.':'개가 쉴 수 있는 환경을 유지하고 갑작스러운 변화는 건강 이력과 함께 확인하세요.','벌·강제 접촉·자극 재현을 피하세요. 위험이나 건강 우려가 있으면 앱의 설명을 기다리지 마세요.'];
 const summary=safety?'건강·안전 우려가 선택돼 행동·심리 설명보다 전문가 확인이 우선입니다.':!ready?'현재는 원인을 비교할 기본 정보 또는 발성 주체가 확인되지 않아 설명을 유보합니다. 아래 부족한 항목을 먼저 보완해 주세요.':`${CONTEXTS[kind]} 상황에서 “${during}”라고 보고했습니다. ${after?'행동 후에는 “'+after+'”라고 기록했습니다.':'행동 후 변화는 아직 기록되지 않았습니다.'} 이 순서를 토대로 세 가지 설명을 비교하되, 어떤 마음이었는지 하나로 확정하지 않습니다.`;
 const workingAssessment=!ready?'현재는 비교에 필요한 상황/주체/안전 정보를 먼저 확인해야 합니다.':(['visitor','walk','play'].includes(kind)&&d.bodyState==='loose'&&d.approach==='voluntary'&&d.recovery==='returned')?'이번 입력에는 느슨한 몸·자발적 접근·휴식 복귀가 함께 보고됐습니다. 지속적인 회피만으로 요약하기에는 맞지 않는 단서가 있으므로, 주변 확인과 접근 관련 설명을 구분할 정보가 중요합니다. 반가움이나 경계의 확정 판정은 아닙니다.':(d.bodyState==='tense'||d.approach==='avoided')?'긴장 또는 접근 회피가 보고돼 접촉 기대만으로 요약하기 어렵습니다. 편하게 거리를 둘 수 있었는지와 반응 종료 여부를 먼저 확인해야 합니다. 두려움·공격 의도·특정 질환의 확정 판정은 아닙니다.':'현재 자료만으로 설명 하나를 우선 선택할 근거가 부족합니다. 아래에서 어떤 관찰이 각 설명을 지지하거나 약화시키는지 비교해 주세요.';
 const interpretation=safety?['현재 심리·의도 해석을 중단합니다. 기록을 더 모으느라 상담을 늦추지 마세요.']:!ready?['심리·의도: 판단 유보. 자료가 부족하다는 사실을 평온함이나 문제 없음으로 바꾸지 않습니다.']:[
  `몸의 상태는 “${LABELS.bodyState[d.bodyState]}”, 접근/회피는 “${LABELS.approach[d.approach]}”로 입력됐습니다. 이 조합은 각 설명을 비교하는 단서이며 감정을 직접 측정한 결과가 아닙니다.`,
  d.bodyState==='loose'&&d.approach==='voluntary'?'다가감과 느슨한 몸 보고는 접근 관련 설명을 더 확인할 단서입니다. 즐거움·친화 의도 또는 만져도 된다는 허락을 확정하지 않습니다.':d.bodyState==='tense'||d.approach==='avoided'?'긴장·회피 관련 입력이 있어 거리 확보의 필요성을 확인할 이유가 있습니다. 두려움·공격 의도 또는 특정 진단을 확정하지 않습니다.':'현재 단서로 접근 기대와 불편함 중 어느 쪽인지 선택할 수 없습니다. 몸의 변화와 선택 가능한 거리를 추가로 확인해야 합니다.',
  d.recovery==='returned'?`이후 복귀${recovery===null?'':`까지 ${recovery}초`}가 보고됐습니다. 반응 종료를 살필 단서지만, 평소 자료가 없어 빠른/느린 회복인지 판정하지 않습니다.`:'반응이 끝났는지와 평소 상태로 돌아왔는지가 확인되지 않으면 일시적 흥분이라고 결론낼 수 없습니다.',
  '행동의 기능은 주의·접근·거리 조절 등 여러 맥락에서 검토합니다. 개의 말을 문장으로 번역하거나 소리 하나로 요구를 확정하지 않습니다.'
 ];
 const traitsContext=base.traits?.status==='descriptive_only'?base.traits.axes.map(a=>`${a.name}은 보호자 설문에서 “${a.label}”(${a.score}/100, ${a.answered}/6문항)입니다. ${a.id==='social'?'평소 접근 선호가 있어도 지금 접촉을 원하는지 별도 확인해야 합니다.':a.id==='settling'?'이번 회복 시간의 정상 범위나 현재 감정을 결정하지 않습니다.':a.id==='novelty'?'이번 대상이 낯설었는지와 선택 가능한 거리를 따로 확인합니다.':'현재 건강·나이·활동 조건이 같은지 확인할 추가 맥락입니다.'}`):['성향 설문이 없거나 관찰 조건이 부족합니다. 성향을 사건의 원인·심리 정답으로 사용하지 않습니다.'];
 return {report_version:'guardian-evidence-v2',caseContext:kind,contextLabel:CONTEXTS[kind],summary,workingAssessment,evidence,coverage:{reported:evidence.filter(e=>e.status==='guardian_report').length,total:evidence.length,meaning:'입력 충족 항목 수이며 정확도·확률이 아님'},measurements:[{label:'행동 지속',value:duration===null?'미입력':duration+'초'},{label:'반복 횟수',value:repetitions===null?'미입력':repetitions+'회'},{label:'휴식·평소 행동 복귀',value:recovery===null?'미입력':recovery+'초'}],baseline:'이번 사건의 보호자 입력만 있습니다. 독립적인 평소 비교 자료가 없어 정상 범위·개선율·증가율은 산출하지 않습니다. '+LABELS.usualChange[d.usualChange],explanations,questions,actions,interpretation,traitsContext,observationPlan,limitations:['모든 사실은 보호자 보고이며 영상·음성 모델이 독립 확인하지 않았습니다.','자유문장 의미를 AI가 분석하거나 문장에서 시간·횟수를 추출하지 않았습니다. 선택한 상황과 추가 입력에 연결한 미검증 제품 규칙입니다.','한 사건으로 원인·감정·의도·질환을 확정할 수 없으며, 미입력 항목은 계속 미확인입니다.'],references:[{title:'Merck Veterinary Manual · 행동 평가에 필요한 이력과 맥락',url:'https://www.merckvetmanual.com/dog-owners/behavior-of-dogs/diagnosing-behavior-problems-in-dogs'},{title:'AVSAB · 인도적·보상 기반 접근 원칙',url:'https://avsab.org/resources/position-statements/'}]};
}
