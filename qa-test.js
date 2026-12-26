const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/compostkit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){}}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// default: veg2 leaves1 coffee.5 news.5 -> C .88875 N .024507 CN36.26 moist50.6 vol18.9 yield1.6
ok($('rCN').textContent==='36','CN '+$('rCN').textContent);
ok($('statCN').textContent==='36 : 1','statCN');
ok($('rMoist').textContent.startsWith('51%'),'moist '+$('rMoist').textContent);
ok($('rMass').textContent==='4.0 kg','mass');
ok($('rVol').textContent==='19 litres','vol '+$('rVol').textContent);
ok($('rYield').textContent==='1.6 kg','yield');
ok($('rGB').textContent==='2.5 kg : 1.5 kg','gb '+$('rGB').textContent);
ok($('rVerdict').textContent.includes('little brown'),'verdict');
ok($('rFix').textContent.includes('1.7 kg'),'fix '+$('rFix').textContent);
ok(d.querySelectorAll('#presetChips .chip').length===4,'presets');
ok(d.querySelectorAll('#rows .row').length===4,'rows');
ok(d.querySelectorAll('#checkList .check').length===8,'checks');
ok(d.querySelectorAll('#guideGrid .guide').length===6,'guides');
ok(d.querySelectorAll('#savedList .proj').length===2,'sample piles');
ok(d.querySelectorAll('#inSymptom option').length===6,'symptoms');
// intro/coach
$('intro').click();ok($('intro').classList.contains('gone'),'intro gone');
ok($('coach').style.display==='block','coach shown');
$('coachNext').click();ok($('coachStep').textContent==='Tip 2 of 3','coach2');
$('coachDismiss').click();ok($('coach').style.display==='none','coach dismissed');
// preset family: veg5 fruit2 leaves4 card1 mass12
d.querySelector('[data-preset="1"]').click();
ok($('rMass').textContent==='12.0 kg','family mass '+$('rMass').textContent);
ok($('rYield').textContent==='4.8 kg','family yield');
// back balcony, add row
d.querySelector('[data-preset="0"]').click();$('addRow').click();
ok(d.querySelectorAll('#rows .row').length===5,'add row');
ok($('rMass').textContent==='5.0 kg','mass after add');
// delete last row
d.querySelector('[data-del="4"]').click();ok($('rMass').textContent==='4.0 kg','mass after del');
// change kg veg to 10 -> too green?
const kg=d.querySelector('[data-kg="0"]');kg.value='10';fire(kg);
ok($('rMass').textContent==='12.0 kg','kg change');
console.log('CN after veg10',$('rCN').textContent,$('rVerdict').textContent,$('rFix').textContent);
kg.value='2';fire(kg);ok($('rCN').textContent==='36','restore CN');
// bin default 4 people 45d hot: greens .8 browns .4 total54 litres154 bin160 harvest22 weeks6
ok($('bGreens').textContent==='0.8 kg/day','bGreens '+$('bGreens').textContent);
ok($('bBrowns').textContent==='0.4 kg/day','bBrowns');
ok($('bTotal').textContent==='54 kg','bTotal '+$('bTotal').textContent);
ok($('bBin').textContent.startsWith('160 litres'),'bBin '+$('bBin').textContent);
ok($('bHarvest').textContent==='22 kg finished compost','bHarvest '+$('bHarvest').textContent);
ok($('bWeeks').textContent.includes('6 weeks'),'bWeeks');
ok($('bSchedule').textContent.includes('Turn every 3 days'),'schedule');
$('inPeople').value='2';fire($('inPeople'));
ok($('bGreens').textContent==='0.4 kg/day','2 people greens');
ok($('bTotal').textContent==='27 kg','2 people total');
$('inMethod').value='vermi';fire($('inMethod'));
ok($('bWeeks').textContent.includes('10 weeks'),'vermi weeks');
ok($('bSchedule').textContent.includes('Worms'),'vermi schedule');
// checklist
const c=d.querySelector('[data-check="0"]');c.checked=true;c.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('checkMsg').textContent.startsWith('1 of 8'),'check msg '+$('checkMsg').textContent);
// trouble
$('inSymptom').value='3';fire($('inSymptom'));
ok($('tCause').textContent.includes('Too wet'),'trouble cause');
// save pile
$('pileName').value='Test pile';$('savePile').click();
ok(d.querySelectorAll('#savedList .proj').length===3,'save pile');
ok($('savedList').textContent.includes('Test pile'),'pile name');
// quiz answer all correctly
const answers=[0,1,1,1,2,1];
answers.forEach((a,i)=>{d.querySelector('[data-opt="'+a+'"]').click();$('quizNext').click();});
ok($('quizQ').textContent==='Quiz complete','quiz complete');
ok($('quizMsg').textContent.includes('6 of 6'),'quiz score '+$('quizMsg').textContent);
// copy
$('copyBtn').click();ok($('copyMsg').textContent.includes('copied'),'copy msg');
// erase two-tap
$('eraseBtn').click();ok($('eraseBtn').textContent.includes('again'),'erase arm');
$('eraseBtn').click();ok(d.querySelectorAll('#savedList .proj').length===0,'erased piles');
ok(errors.length===0,'errors '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' passed');
process.exit(fail?1:0);
