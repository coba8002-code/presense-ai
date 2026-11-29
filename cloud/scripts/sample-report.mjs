// Synthetic demonstration only. No customer data, model inference or training.
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {QUESTIONS,scoreTraits,buildContextReport,reportHTML} from '../src/behavior-lab-core.mjs';
const output=resolve(process.argv[2]||'artifacts/behavior-lab-v2');await mkdir(output,{recursive:true});
const targets={social:3,activity:3,novelty:1,settling:2};
const answers=Object.fromEntries(QUESTIONS.map(q=>[q.id,q.reverse?4-targets[q.axis]:targets[q.axis]]));
const traits=scoreTraits({answers,days:21,contexts:3});
const report=buildContextReport({species:'dog',consent:true,petName:'보리',source:'text',caseContext:'visitor',triggerKnown:true,before:'오후 산책을 준비하던 중 초인종이 울렸고, 처음 보는 방문객이 문 앞에 있었습니다.',during:'현관으로 달려가 약 8초 동안 세 번 짖고 문 쪽을 바라보았습니다.',after:'방문객이 앉은 뒤 보리가 스스로 다가가 냄새를 맡았고, 약 1분 후 방석으로 이동해 쉬었습니다.',bodyState:'loose',approach:'voluntary',recovery:'returned',recoverySeconds:60,durationSeconds:8,repetitions:3,soundIdentity:'same_dog',usualChange:'unknown',healthConcern:false,biteRisk:false},traits);
report.example=true;
const html=reportHTML(report).replace('<body>','<body><section style="background:#edf4e9;padding:20px;border:1px solid #b5cbb2;border-radius:12px"><strong>설명용 가상 사례 · 실제 개의 AI 분석 결과가 아닙니다.</strong><p>행동 8초·3회·복귀 60초와 자세·접근·설문은 모두 예시 입력입니다. 실제 수집·모델 관찰·전문가 진단이 아닙니다.</p></section>');
await writeFile(resolve(output,'sample-report-v2.html'),html,{flag:'wx'});
await writeFile(resolve(output,'sample-report-v2.json'),JSON.stringify(report,null,2),{flag:'wx'});
console.log(JSON.stringify({output,example:true,sections:8,model_analysis:false}));
