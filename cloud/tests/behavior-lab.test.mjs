import test from 'node:test';
import assert from 'node:assert/strict';
import {QUESTIONS,scoreTraits,buildContextReport,reportHTML} from '../src/behavior-lab-core.mjs';
const aligned=Object.fromEntries(QUESTIONS.map(q=>[q.id,q.reverse?0:4]));
const profile=answers=>scoreTraits({answers,days:21,contexts:3});
const intake={consent:true,species:'dog',petName:'보리',caseContext:'visitor',source:'text',during:'현관으로 이동해 세 번 짖었다',before:'초인종이 울렸다',after:'냄새를 맡고 조용해졌다',triggerKnown:true};
test('trait scores retain polarity and never manufacture an MBTI type from missing or neutral answers',()=>{
 assert.equal(profile(aligned).type,'SAEQ');assert.ok(profile(aligned).axes.every(x=>x.score===100));
 const neutral=profile(Object.fromEntries(QUESTIONS.map(q=>[q.id,2])));assert.equal(neutral.type,'XXXX');
 const empty=profile({});assert.equal(empty.type,null);assert.ok(empty.axes.every(x=>x.score===null));
 assert.equal(scoreTraits({answers:aligned,days:2,contexts:1}).type,null);
});
test('unknown answers are excluded and each axis needs five of six observations',()=>{
 const partial={...aligned};for(const q of QUESTIONS.slice(0,2))partial[q.id]=null;
 assert.equal(profile(partial).type,null);assert.equal(profile(partial).axes[0].score,null);
 assert.throws(()=>profile({...aligned,[QUESTIONS[0].id]:'4'}));
 assert.throws(()=>profile({...aligned,unknown:2}));
 assert.throws(()=>scoreTraits({species:'cat',answers:aligned,days:21,contexts:3}));
});
test('text-only reports work and never assert intent/emotion or convert trait scores into confidence',()=>{
 const r=buildContextReport(intake,profile(aligned));assert.equal(r.model_analysis,false);assert.equal(r.training_approved,false);assert.equal(r.emotion,null);assert.equal(r.intent,null);assert.equal(r.explanations.length,3);assert.ok(r.explanations.every(x=>x.status==='unvalidated_hypothesis'));assert.equal(r.observations.length,3);assert.equal(r.traits.type,'SAEQ');
 const insufficient=buildContextReport({...intake,triggerKnown:false,before:'',after:''});assert.equal(insufficient.explanations.length,0);assert.ok(insufficient.questions.length>2);
});
test('safety flags take precedence and invalid or excessive inputs are rejected',()=>{
 const r=buildContextReport({...intake,healthConcern:true});assert.equal(r.explanations.length,0);assert.equal(r.priority,'professional_review');
 assert.throws(()=>buildContextReport({...intake,consent:false}));assert.throws(()=>buildContextReport({...intake,species:'cat'}));assert.throws(()=>buildContextReport({...intake,source:'rtsp://private-camera'}));assert.throws(()=>buildContextReport({...intake,during:'x'.repeat(2001)}));
});
test('downloadable report is escaped, script-free and states source/unknowns rather than a diagnosis',()=>{
 const r=buildContextReport({...intake,petName:'<img src=x onerror=alert(1)>',during:'<script>alert(1)</script>'});const h=reportHTML(r);
 assert.ok(h.includes('&lt;script&gt;'));assert.ok(!h.includes('<script>'));assert.ok(!h.includes('<img '));assert.ok(h.includes('보호자 보고'));assert.ok(h.includes('AI 모델 분석 아님'));assert.ok(h.includes('성향'));assert.ok(!h.includes('<script>'));assert.ok(!h.includes('src="https://'));
});
