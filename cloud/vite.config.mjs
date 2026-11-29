import {defineConfig} from 'vite';
import {cp,mkdir,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
export default defineConfig({build:{rollupOptions:{input:{main:fileURLToPath(new URL('./index.html',import.meta.url)),behavior:fileURLToPath(new URL('./behavior-lab/index.html',import.meta.url))}}},plugins:[{name:'existing-local-video-review',async closeBundle(){
 const source=fileURLToPath(new URL('../backend/static/video/',import.meta.url));
 const target=fileURLToPath(new URL('./dist/video-review/',import.meta.url));
 await mkdir(fileURLToPath(new URL('./dist/behavior-lab/',import.meta.url)),{recursive:true});
 await cp(fileURLToPath(new URL('../docs/BEHAVIOR_INTAKE_TRAITS_REPORT_DESIGN.md',import.meta.url)),fileURLToPath(new URL('./dist/behavior-lab/design-report.md',import.meta.url)));
 await mkdir(target,{recursive:true});await cp(source,target,{recursive:true});
 const html=await readFile(target+'index.html','utf8');await writeFile(target+'index.html',html.replace('href="/app"','href="/"').replace('href="/understand?lang=ko"','href="/#observe"'));
}}]});
