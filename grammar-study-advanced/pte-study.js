// Vocabulary progress is independent of the original grammar progress.
const pteWordKey='grammarPathPteWords';
let pteWordProgress=JSON.parse(localStorage.getItem(pteWordKey)||'{}');
let pteFilter='all';
let pteMode='cards';
let pteIndex=0;
const pteDictation=[
 'The students submitted their reports before the deadline.',
 'The lecture begins at nine every Monday.',
 'Researchers collected data from several different sources.',
 'The laboratory equipment is available for student use.',
 'The results indicate a significant decline in demand.',
 'The university provides resources for independent learning.'
];
function pteSpeak(value) {
 if(!('speechSynthesis' in window)){toast('此瀏覽器不支援語音朗讀。');return;}
 speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(value);
 utterance.lang='en-AU';
 utterance.rate=0.88;
 speechSynthesis.speak(utterance);
}
function pteSaveWord(w){
 if(!state.vocab.some(v=>v.word===w.word)){
  state.vocab.push({word:w.word,meaning:w.meaning,chapter:w.topic,added:Date.now()});
  save();
 }
 toast('已加入單字本');
}
function pteRecord(word,correct){
 const previous=pteWordProgress[word]||{streak:0,attempts:0};
 pteWordProgress[word]={streak:correct?previous.streak+1:0,attempts:previous.attempts+1};
 localStorage.setItem(pteWordKey,JSON.stringify(pteWordProgress));
}
function pteRender(){
 session=null;navActive('pte-vocab');title('PTE Academic','學術單字與聽寫');
 const topics=[...new Set(PTE_VOCAB.map(w=>w.topic))];
 const words=PTE_VOCAB.filter(w=>pteFilter==='all'||(pteFilter==='review'?(pteWordProgress[w.word]?.streak||0)<2:w.topic===pteFilter));
 const learned=PTE_VOCAB.filter(w=>(pteWordProgress[w.word]?.streak||0)>=2).length;
 const w=words[pteIndex%Math.max(words.length,1)];
 const sentence=pteDictation[pteIndex%pteDictation.length];
 content.innerHTML=`<section class="lesson-paper pte-study"><h2>學術詞彙訓練</h2><p>共 ${PTE_VOCAB.length} 詞 · 已熟悉 ${learned} 詞（連續答對兩次）</p><div class="pte-controls"><button class="btn secondary" data-pte-mode="cards">單字卡</button><button class="btn secondary" data-pte-mode="meaning">意思測驗</button><button class="btn secondary" data-pte-mode="spelling">單字聽寫</button><button class="btn secondary" data-pte-mode="dictation">句子聽寫</button></div><label>主題 <select id="pte-filter"><option value="all">全部</option><option value="review">待複習</option>${topics.map(t=>`<option value="${t}">${t}</option>`).join('')}</select></label><div class="pte-card">${pteMode==='dictation'?`<h3>Write from Dictation 練習 ${pteIndex%pteDictation.length+1} / ${pteDictation.length}</h3><button class="btn secondary" id="pte-audio">▶ 播放句子</button><p>聽完輸入完整句子，注意每個單字及順序。</p><textarea id="pte-answer" rows="3" placeholder="Type the sentence here"></textarea><button class="btn" id="pte-check">檢查答案</button>`:!w?`<p>這個主題已全部熟悉，請選擇其他主題。</p>`:pteMode==='cards'?`<h2>${w.word}</h2><p>${w.meaning}</p><p><b>${w.collocation}</b></p><p>${w.example}</p><button class="btn secondary" id="pte-audio">▶ 發音</button><button class="btn secondary" id="pte-save">＋ 單字本</button>`:pteMode==='meaning'?`<h2>${w.word}</h2><p>選擇正確的中文意思。</p><div class="options">${shuffle([w,...shuffle(PTE_VOCAB.filter(x=>x.word!==w.word)).slice(0,3)]).map(x=>`<button data-pte-answer="${x.word}">${x.meaning}</button>`).join('')}</div>`:`<h3>聽讀音，拼出單字</h3><button class="btn secondary" id="pte-audio">▶ 播放單字</button><p>${w.meaning}</p><input id="pte-answer" autocomplete="off" spellcheck="false"><button class="btn" id="pte-check">檢查答案</button>`}<div id="pte-feedback" aria-live="polite"></div><button class="btn secondary" id="pte-next">下一題 / 單字 →</button></div><p><small>語音由瀏覽器英文語音合成，聽寫以文字比對練習；非 Pearson 官方評分。</small></p></section>`;
 $('#pte-filter').value=pteFilter;
 $('#pte-filter').onchange=e=>{pteFilter=e.target.value;pteIndex=0;pteRender();};
 $$('[data-pte-mode]').forEach(b=>b.onclick=()=>{pteMode=b.dataset.pteMode;pteIndex=0;pteRender();});
 $('#pte-next').onclick=()=>{pteIndex++;pteRender();};
 if($('#pte-audio'))$('#pte-audio').onclick=()=>pteSpeak(pteMode==='dictation'?sentence:w.word);
 if($('#pte-save'))$('#pte-save').onclick=()=>pteSaveWord(w);
 const feedback=(correct,answer)=>{$('#pte-feedback').innerHTML=`<div class="feedback ${correct?'good':'bad'}"><b>${correct?'回答正確':'再複習一下'}</b><p>${answer}</p></div>`;};
 $$('[data-pte-answer]').forEach(b=>b.onclick=()=>{const correct=b.dataset.pteAnswer===w.word;pteRecord(w.word,correct);feedback(correct,w.meaning+' · '+w.example);$$('[data-pte-answer]').forEach(x=>x.disabled=true);});
 if($('#pte-check'))$('#pte-check').onclick=()=>{
  const normalize=s=>s.toLowerCase().replace(/[.,!?;:]/g,'').trim().replace(/\s+/g,' ');
  const target=pteMode==='dictation'?sentence:w.word;
  const correct=normalize($('#pte-answer').value)===normalize(target);
  if(pteMode!=='dictation')pteRecord(w.word,correct);
  feedback(correct,target);$('#pte-check').disabled=true;$('#pte-answer').disabled=true;
 };
}
document.querySelector('[data-view="pte-vocab"]').onclick=pteRender;
