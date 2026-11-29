import test from 'node:test';
import assert from 'node:assert/strict';
import {buildContextReport,reportHTML} from '../src/behavior-lab-core.mjs';
const base={species:'dog',consent:true,source:'text',petName:'보리',caseContext:'visitor',before:'초인종이 울리고 방문객이 왔다',during:'현관에서 세 번 짖었다',after:'스스로 냄새를 맡고 방석으로 갔다',triggerKnown:true,bodyState:'loose',approach:'voluntary',recovery:'returned',recoverySeconds:60,durationSeconds:8,repetitions:3,soundIdentity:'same_dog',usualChange:'unknown'};
test('visitor report grounds competing explanations in actual owner evidence and counterevidence',()=>{
 const r=buildContextReport(base);assert.equal(r.explanations.length,3);assert.ok(r.evidence.some(e=>e.value.includes('60초')));assert.ok(r.explanations.some(h=>h.support.some(x=>x.includes(base.after))));assert.ok(r.explanations.some(h=>h.against.some(x=>x.includes('자발적 접근'))));assert.ok(r.explanations.every(h=>h.check&&h.missing.length));assert.equal(r.emotion,null);assert.equal(r.intent,null);assert.equal(r.model_analysis,false);
});
test('numeric context is measured input, not inferred from prose, and missing baseline yields no trend',()=>{
 const r=buildContextReport(base);assert.ok(r.measurements.some(x=>x.value==='8초'));assert.ok(r.measurements.some(x=>x.value==='3회'));assert.match(r.baseline,/비교 자료/);
 const missing=buildContextReport({...base,durationSeconds:null,repetitions:null,recoverySeconds:null});assert.ok(missing.measurements.every(x=>x.value==='미입력'));assert.throws(()=>buildContextReport({...base,durationSeconds:-1}));assert.throws(()=>buildContextReport({...base,recoverySeconds:'60'}));assert.throws(()=>buildContextReport({...base,bodyState:'calm-as-diagnosed'}));
});
test('scenario-specific plans differ and unknown context or unconfirmed audio cannot produce a generic causal answer',()=>{
 const alone=buildContextReport({...base,caseContext:'alone',approach:'unknown',recovery:'ongoing',bodyState:'tense',recoverySeconds:null});assert.ok(alone.explanations.some(x=>x.title.includes('혼자')));assert.notDeepEqual(alone.observationPlan,buildContextReport(base).observationPlan);
 const unknown=buildContextReport({...base,caseContext:'unknown'});assert.equal(unknown.explanations.length,0);assert.ok(unknown.questions.some(x=>x.includes('상황')));
 assert.equal(buildContextReport({...base,source:'audio',soundIdentity:'uncertain'}).explanations.length,0);
});
test('health concerns suppress psychological hypotheses and observation experiments',()=>{
 const r=buildContextReport({...base,healthConcern:true});assert.equal(r.explanations.length,0);assert.equal(r.priority,'professional_review');assert.match(r.observationPlan.join(' '),/중단|상담/);assert.ok(r.actions.every(x=>!x.includes('반복해서 노출')));
});
test('rich export includes evidence, alternatives, interpretation limits, a usable observation plan and no injected markup',()=>{
 const h=reportHTML(buildContextReport({...base,before:'<script>evil()</script>'}));for(const text of ['판단 요약','자료와 근거','대안 설명','심리·의도','관찰 계획','평소와 비교','일반 참고 근거'])assert.ok(h.includes(text),text);assert.ok(h.includes('&lt;script&gt;'));assert.ok(!h.includes('<script>'));
});
test('all five selected contexts have distinct comparison and observation content without diagnosing a state',()=>{
 const sets=new Set();for(const caseContext of ['visitor','alone','walk','play','rest']){const r=buildContextReport({...base,caseContext});sets.add(r.explanations.map(h=>h.title).join('|'));assert.equal(r.explanations.length,3);assert.equal(r.emotion,null);assert.equal(r.intent,null);assert.ok(r.observationPlan.length>=3);}assert.equal(sets.size,5);
 assert.match(buildContextReport(base).workingAssessment,/자발적 접근/);
});
