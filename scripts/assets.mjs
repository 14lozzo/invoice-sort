import {mkdirSync,cpSync,readdirSync} from 'node:fs';
mkdirSync('public/ocr/lang',{recursive:true});mkdirSync('public/pdf',{recursive:true});
cpSync('node_modules/tesseract.js/dist/worker.min.js','public/ocr/worker.min.js');
for(const f of readdirSync('node_modules/tesseract.js-core'))if(/lstm\.wasm(\.js)?$/.test(f))cpSync('node_modules/tesseract.js-core/'+f,'public/ocr/'+f);
for(const l of ['por','eng'])cpSync('node_modules/@tesseract.js-data/'+l+'/4.0.0_best_int/'+l+'.traineddata.gz','public/ocr/lang/'+l+'.traineddata.gz');
for(const d of ['cmaps','standard_fonts'])cpSync('node_modules/pdfjs-dist/'+d,'public/pdf/'+d,{recursive:true});
