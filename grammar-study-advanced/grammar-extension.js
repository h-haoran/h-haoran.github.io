// Grammar extension before the PTE skills units. Existing chapter IDs remain stable.
const grammarExtension = [
 {
  id:'grammar-agreement',title:'進階主詞與動詞一致',focus:'找出真正的主詞，判斷單複數',
  sections:[
   section('1. 主詞核心與干擾詞','動詞依主詞核心而非最近的名詞變化。',['介系詞片語中的名詞通常不決定主要動詞。','one of + 複數名詞的主詞核心是 one。','a number of + 複數名詞表示許多；the number of 指數量本身。'],[['The list of items is long.','核心為單數 list。'],['One of the students has a question.','one 是單數。'],['A number of students are absent.','許多學生，複數。'],['The number of students is increasing.','數量本身，單數。']]),
   section('2. 特殊主詞','根據主詞的文法和意思決定動詞。',['each、every、everyone 通常配單數動詞。','and 連接兩個獨立主詞通常配複數。','either ... or / neither ... nor 常依較接近動詞的主詞決定。'],[['Each student has a book.','each 配單數。'],['Mia and Leo are ready.','並列主詞配複數。'],['Neither the teacher nor the students are ready.','靠近動詞的是 students。']])
  ],
  words:[['quantity','n. 數量'],['majority','n. 多數'],['each','det. 每一個'],['neither','conj./pron. 兩者皆不']],
  questions:[
   ['The quality of these products ___ improved significantly since 2020.','have|has|are|were',1,'quality 是單數核心；since 2020 提示現在完成式。','主詞核心'],
   ['One of the reasons ___ the cost.','are|is|have|were',1,'one 是單數。','主詞核心'],
   ['Every student ___ access to the library.','have|has|are having|haves',1,'every student 配單數。','特殊主詞'],
   ['The teacher and the assistant ___ present.','is|am|are|be',2,'兩位獨立的人，複數。','並列主詞'],
   ['A number of researchers ___ working on the project.','is|are|has|was',1,'a number of 表示許多，配複數。','數量片語'],
   ['The number of applicants ___ risen.','have|has|are|were',1,'the number 是單數。','數量片語'],
   ['Neither the manager nor the employees ___ available.','is|are|has|be',1,'較靠近動詞的是 employees。','並列主詞'],
   ['Yesterday, each of the samples ___ tested separately.','were|have|was|are',2,'each 為單數。','特殊主詞']
  ]
 },
 {
  id:'grammar-noun-clauses',title:'名詞子句與嵌入式問句',focus:'that、whether、wh 子句作名詞成分',
  sections:[
   section('1. that 名詞子句','整個子句可以作主詞、受詞或補語。',['that 引導陳述內容，子句內維持直述句語序。','作動詞受詞的 that 常可省略。','作主詞的 that 子句通常不省略 that。'],[['I believe that the plan will work.','子句作 believe 的受詞。'],['That costs are rising is clear.','子句作主詞；正式語體中常見，也可寫 It is clear that costs are rising。'],['The problem is that we lack data.','子句作主詞補語。']]),
   section('2. whether 與 wh 名詞子句','嵌入問句在大句中作名詞成分。',['whether / if 引導是否；whether 可用在介系詞後。','wh 子句一般使用直述句語序，不使用直接問句的 do/does/did 倒裝；wh 本身作主詞時直接接動詞。','what 可代表「所……的事物」；that 只引導內容。'],[['We discussed whether the plan was feasible.','whether 表示是否。'],['I know where she works.','she works 為直述句語序。'],['What he said was important.','what he said 整體作主詞。'],['I wonder who called.','who 本身作主詞。'],['I know that he spoke.','that 引導完整的陳述內容。']])
  ],
  words:[['feasible','adj. 可行的'],['claim','v./n. 聲稱'],['whether','conj. 是否'],['uncertain','adj. 不確定的']],
  questions:[
   ['The report suggests ___ demand will rise.','what|that|whether or|where is',1,'that 引導陳述內容。','that 子句'],
   ['I do not know where ___.','does she live|she lives|lives she|she does lives',1,'嵌入問句用直述句語序。','嵌入問句'],
   ['___ he said about the cost was surprising.','That|What|Whether or|Where is',1,'what he said 表示他所說的話。','what 子句'],
   ['The question is ___ the method is reliable.','that what|whether|what is|does',1,'whether 表示是否。','whether 子句'],
   ['We are uncertain about ___ the data are accurate.','that|whether|if does|what are',1,'介系詞 about 後用 whether。','whether 子句'],
   ['選出作主詞的名詞子句。','The man who called is here.|That the experiment failed is unfortunate.|She works where I live.|The book is red.',1,'That the experiment failed 是主詞。','名詞子句'],
   ['Could you explain why ___?','did the price rise|the price rose|rose the price|does the price rose',1,'嵌入 why 子句用直述句語序。','嵌入問句'],
   ['She believes ___ the findings are valid.','that|what|who|whose',0,'believe that + 完整子句。','that 子句']
  ]
 },
 {
  id:'grammar-adverbial',title:'進階副詞子句與邏輯關係',focus:'原因、讓步、目的、結果及條件',
  sections:[
   section('1. 讓步與原因','區分完整子句和名詞片語。',['although / even though + 主詞與動詞。','despite / in spite of + 名詞或動名詞。','because + 子句；because of / due to + 名詞片語。'],[['Although it rained, we continued.','although 後完整子句。'],['Despite the rain, we continued.','despite 後名詞。'],['The train was delayed because of heavy rain.','because of 後名詞片語。']]),
   section('2. 目的、結果與條件','依邏輯關係選擇連接結構。',['so that + 子句表示目的；so ... that 表示程度造成結果。','such + 名詞片語 + that 表示結果。','unless 表示 if ... not；as long as 表示只要。'],[['She spoke slowly so that everyone could understand.','目的。'],['The lecture was so long that we felt tired.','程度與結果。'],['You can borrow the book as long as you return it.','條件。'],['It was such a useful book that I bought a copy.','such + a + 形容詞 + 單數可數名詞。'],['You cannot enter unless you have a ticket.','unless = if you do not。']])
  ],
  words:[['despite','prep. 儘管'],['unless','conj. 除非'],['whereas','conj. 然而'],['consequently','adv. 因此']],
  questions:[
   ['___ the high cost, the project was approved.','Although|Despite|Because|Even though',1,'despite 後接名詞片語。','讓步'],
   ['___ the project was expensive, it was approved.','Despite|Due to|Although|In spite of',2,'although 後接完整子句。','讓步'],
   ['She left early ___ her illness.','because|because of|although|so that',1,'because of 接名詞。','原因'],
   ['He explained the process slowly ___ everyone could follow it.','so that|despite|unless|because of',0,'so that 引導目的。','目的'],
   ['The results were ___ surprising that we repeated the test.','such|so|too|enough',1,'so + 形容詞 + that。','結果'],
   ['It was ___ a useful study that many researchers cited it.','so|such|very|too',1,'such + 名詞片語 + that。','結果'],
   ['You cannot enter ___ you have a ticket.','unless|despite|whereas|so that',0,'unless 表示如果沒有。','條件'],
   ['___ the team collected more data, the findings remained uncertain.','Because of|Despite|Even though|Due to',2,'even though 接完整讓步子句。','讓步']
  ]
 },
 {
  id:'grammar-participles',title:'現在分詞、過去分詞與分詞構句',focus:'主動、被動與簡化修飾結構',
  sections:[
   section('1. 分詞修飾名詞','先確認被修飾名詞與動作的關係。',['現在分詞 -ing 常表示名詞主動執行動作。','過去分詞常表示被動或完成狀態。','分詞片語可放在名詞後，簡化關係子句。'],[['The students waiting outside are new.','students 主動等待。'],['The data collected yesterday are useful.','data 被蒐集。'],['A broken window needs repair.','broken 表示破損狀態。']]),
   section('2. 分詞構句','分詞構句通常與主要子句共用主詞。',['主動用 -ing；被動常用過去分詞。','Having + 過去分詞可表示較早完成的動作。','避免懸垂分詞：分詞動作的執行者應與主要子句主詞一致。'],[['Walking home, I saw a friend.','I 是 walking 的執行者。'],['Written in plain English, the guide is easy to read.','guide 被撰寫。'],['Having finished the report, Mia went home.','先完成再回家。']])
  ],
  words:[['collect','v. 蒐集'],['publish','v. 發表'],['reduce','v. 減少'],['identify','v. 辨識']],
  questions:[
   ['Students ___ for the exam online right now should check their details.','registering|register|are register|to registered',0,'students 主動報名。','現在分詞'],
   ['The report ___ by the research team last month is available online.','publishing|published|publish|was publish',1,'report 被發表。','過去分詞'],
   ['The woman who is speaking is our lecturer. 簡化後？','The woman spoken is our lecturer.|The woman speaking is our lecturer.|The woman speaks is our lecturer.|The woman speak is our lecturer.',1,'主動關係子句簡化為 speaking。','關係子句簡化'],
   ['___ the results, the researchers wrote a summary.','Analyse|Analysing|Analysed by|To analysed',1,'researchers 主動分析。','分詞構句'],
   ['___ in 2005, the building is still in use.','Building|Built|Build|Being build',1,'building 被建造。','分詞構句'],
   ['___ the assignment the previous evening, she submitted it online the next morning.','Having completed|Having complete|Completed by|Has completed',0,'having completed 表示先完成。','完成分詞'],
   ['哪句避免懸垂分詞？','Walking to class, the rain started.|Walking to class, I saw dark clouds.|Walking to class, the road was wet.|Walking to class, the bell rang.',1,'walking 的執行者為 I。','懸垂分詞'],
   ['The samples ___ by the laboratory were contaminated.','testing|tested|test|to testing',1,'samples 是被檢驗者。','過去分詞']
  ]
 },
 {
  id:'grammar-perfect-advanced',title:'進階完成式：現在、過去與未來',focus:'持續時間、先後順序與時間參照點',
  sections:[
   section('1. 現在完成進行式','have / has been + V-ing 強調持續的動作或近期活動。',['for + 時間長度；since + 起點。','靜態動詞通常使用現在完成式。','現在完成式可著重結果或數量，完成進行式著重活動過程。'],[['I have been waiting for an hour.','強調持續等待。'],['She has written three pages.','強調完成的數量。'],['We have known each other since 2018.','know 通常不用進行式。']]),
   section('2. 過去完成式與未來完成式','比較兩個時間點。',['had + 過去分詞表示某過去參照點以前的動作。','had been + V-ing 強調此前持續的過程。','will have + 過去分詞表示未來某時間以前的完成；will have been + V-ing 強調到未來參照點的持續時間。'],[['The train had left when we arrived.','火車先離開。'],['She had been studying for hours before the test.','考前持續學習。'],['By next July, I will have been working here for five years.','未來完成進行式：到未來參照點時已持續五年。'],['By Friday, I will have finished the report.','週五前完成。']])
  ],
  words:[['previously','adv. 先前'],['duration','n. 持續時間'],['ongoing','adj. 持續的'],['deadline','n. 截止期限']],
  questions:[
   ['I ___ for two hours and I am still waiting.','waited|have been waiting|had waited|will wait',1,'持續到現在的動作用完成進行式。','完成進行式'],
   ['She ___ five chapters so far.','has read|has been read|reads yesterday|had read tomorrow',0,'五章強調完成數量。','完成式對比'],
   ['We ___ each other for years.','have been knowing|have known|are knowing|know since',1,'know 通常用完成式。','狀態動詞'],
   ['When I arrived, the meeting ___ already ___.','has / ended|had / ended|was / end|will / end',1,'較早的過去事件用過去完成式。','過去完成式'],
   ['They were exhausted because they ___ all night.','had been working|have worked tomorrow|work|are working',0,'過去參照點前的持續活動。','過去完成進行式'],
   ['By next June, she ___ the course.','will have completed|has completed yesterday|had completing|will completing',0,'未來期限前完成用 will have completed。','未來完成式'],
   ['The road is wet because it ___ recently.','had rain yesterday|has been raining|rains tomorrow|will rain',1,'近期持續活動與當前結果相關。','完成進行式'],
   ['He could not enter because he ___ his key at home.','leaves|has leave|had left|was leave',2,'忘帶鑰匙先於無法進入。','過去完成式']
  ]
 },
 {
  id:'grammar-conditionals',title:'假設語氣與進階條件句',focus:'第二、第三條件句與 wish',
  sections:[
   section('1. 現在或未來的假設','if + 過去式，would + 原形，表示現在的反事實或未來較不可能的假設。',['be 常用 were，尤其是 If I were you。','could / might 可表示能力或可能性。','wish + 過去式表示希望目前情況不同。'],[['If I had more time, I would study abroad.','假設現在有更多時間。'],['If I won the competition tomorrow, I would celebrate.','也可表達未來較不可能的假設。'],['If I were you, I would apply.','給建議。'],['I wish I knew the answer.','希望現在知道答案。']]),
   section('2. 與過去事實相反的假設','if + had + 過去分詞，would have + 過去分詞。',['用於想像另一種過去結果。','wish + 過去完成式表示對過去的遺憾。','先判斷假設時間，再選形式。'],[['If she had studied, she would have passed.','過去未發生的假設。'],['We could have arrived earlier if we had left at six.','假設過去的可能結果。'],['I wish I had saved the file.','對過去的遺憾。']])
  ],
  words:[['hypothetical','adj. 假設的'],['regret','n./v. 遺憾'],['alternative','n. 替代方案'],['otherwise','adv. 否則']],
  questions:[
   ['If I ___ more money, I would travel.','have|had|will have|had had yesterday',1,'第二條件句 if + 過去式。','第二條件句'],
   ['If I were you, I ___ the offer.','would accept|will accepts|accepted yesterday|have accept',0,'would + 原形。','第二條件句'],
   ['I wish I ___ the answer now.','know|knew|had knew|will know',1,'wish + 過去式表示現在願望。','wish'],
   ['If they had left earlier, they ___ the train.','would catch|would have caught|will catch|had caught',1,'第三條件句結果用 would have + p.p.。','第三條件句'],
   ['I wish I ___ the report before the deadline yesterday.','finish|had finished|will finish|have finish',1,'過去遺憾用 had + p.p.。','wish'],
   ['If the weather ___ better now, we could go out.','were|had been yesterday|will be|is being tomorrow',0,'現在反事實假設用 were。','第二條件句'],
   ['If we had checked the data, we ___ the error.','would have noticed|would notice yesterday|will noticed|had notice',0,'假設過去結果用 would have noticed。','第三條件句'],
   ['If she ___ the instructions yesterday, she would not have made that mistake.','reads|had read|would read|has reading',1,'if 子句使用過去完成式。','第三條件句']
  ]
 },
 {
  id:'grammar-nominalisation',title:'學術文法：名詞化與複合名詞片語',focus:'詞形轉換、修飾語與學術句型',
  sections:[
   section('1. 名詞化','將動作或性質用名詞表達，適合學術摘要。',['動詞 → 名詞：develop → development；analyse → analysis。','形容詞 → 名詞：accurate → accuracy；significant → significance。','名詞化後重新安排限定詞與介系詞。'],[['The economy developed rapidly. → The rapid development of the economy.','develop 變 development，副詞 rapidly 變形容詞 rapid。'],['Researchers analysed the data. → The analysis of the data.','analyse 變 analysis。'],['The results are accurate. → The accuracy of the results.','accurate 變 accuracy。']]),
   section('2. 複合名詞片語','先找核心名詞，再閱讀前後修飾。',['形容詞與名詞修飾語通常放在核心名詞之前。','介系詞片語、分詞、關係子句可放在核心名詞之後。','避免不必要的名詞化，確保句意清楚。'],[['A significant increase in energy prices.','核心為 increase。'],['The research findings published last year.','核心 findings，published 片語修飾。'],['The long-term effects of air pollution.','核心 effects，of 片語補充對象。']])
  ],
  words:[['development','n. 發展'],['accuracy','n. 準確性'],['significance','n. 重要性'],['evaluation','n. 評估']],
  questions:[
   ['The rapid ___ of technology has changed education.','develop|developing|development|developed',2,'名詞 development 放在形容詞 rapid 後。','名詞化'],
   ['The ___ of the results is important.','accurate|accurately|accuracy|accurateful',2,'the ... of 結構需要名詞 accuracy。','詞形轉換'],
   ['Researchers evaluated the policy. 正確名詞片語？','The evaluate of the policy|The evaluation of the policy|The evaluated of policy|The policy evaluationed',1,'evaluate 名詞化為 evaluation。','名詞化'],
   ['The long-term effects of climate change ___ significant.','is|are|has|was',1,'核心名詞 effects 為複數。','名詞片語'],
   ['The rapid expansion of cities. rapid 修飾什麼？','cities|of|expansion|the',2,'rapid 修飾核心名詞 expansion。','修飾語'],
   ['A ___ reduction in costs was observed.','significantly|significance|significant|signify',2,'reduction 前需要形容詞 significant。','詞類'],
   ['The findings published in the journal ___ reliable.','are|is|has|be',0,'findings 為複數，published 片語修飾。','複合名詞片語'],
   ['The company improved efficiency. 哪項名詞化正確？','The improvement in efficiency|The improve of efficient|The efficiently improvemented|The improvedly efficiency',0,'improvement in efficiency 為自然搭配。','名詞化']
  ]
 },
 {
  id:'grammar-parallel',title:'平行結構、比較與強調',focus:'並列一致、比較對象與倒裝',
  sections:[
   section('1. 平行結構','同一層級的並列成分應有一致的文法形式。',['and / or 連接同類詞或片語。','both ... and、either ... or、not only ... but also 需保持平行。','比較的對象應屬同一類。'],[['She enjoys reading, writing and painting.','三個動名詞平行。'],['The course is both useful and affordable.','兩個形容詞平行。'],['The population of Taipei is larger than that of the town.','比較兩地人口。'],['She aims to collect data, analyse results and draw conclusions.','共享 to 的三個原形動詞平行。'],['The policy aims not only to reduce waste but also to improve efficiency.','兩個 to 不定詞平行。']]),
   section('2. 強調與否定詞倒裝','正式語篇中可用特定結構強調資訊。',['It is / was ... that / who ... 為強調句。','Never、Rarely、Not until 等否定或限制副詞置於句首時常用助動詞倒裝。','一般直述句保持主詞在動詞前。'],[['It was Mia who presented the report.','強調 Mia。'],['Rarely do we see such results.','Rarely 置首，do 倒裝。'],['Not until Friday did we receive the results.','主句 did 倒裝。']])
  ],
  words:[['parallel','adj. 平行的'],['contrast','n./v. 對比'],['emphasise','v. 強調'],['rarely','adv. 很少']],
  questions:[
   ['She enjoys reading, writing and ___.','to paint|painting|painted|paint',1,'三個動名詞平行。','平行結構'],
   ['The approach is both efficient and ___.','affordability|affordable|affordably|afford',1,'both ... and 連接形容詞。','平行結構'],
   ['The cost of this plan is lower than ___ of the alternative.','it|that|those|them',1,'that 代替單數 cost。','比較對象'],
   ['She aims to collect data, analyse results and ___ conclusions.','drawing|draw|drew|drawn',1,'三個原形動詞平行。','平行結構'],
   ['It was the researcher ___ identified the error.','which|who|where|what',1,'強調人使用 who。','強調句'],
   ['Rarely ___ such a clear explanation.','we hear|do we hear|we do hear|hear we do',1,'Rarely 置首時助動詞倒裝。','倒裝'],
   ['Not until yesterday ___ the results.','we received|we did receive|did we receive|received we',2,'Not until 置首，主句 did 倒裝。','倒裝'],
   ['The policy aims not only to reduce waste but also to ___ efficiency.','improving|improves|improve|improved',2,'兩個 to 不定詞平行。','平行結構']
  ]
 },
 {
  id:'grammar-reported',title:'間接引述與學術轉述',focus:'報導動詞、時態轉換與語氣',
  sections:[
   section('1. 直接與間接引述','轉述時依語境調整代名詞、時間和時態。',['過去報導動詞後，現在式常移為過去式，will 常移為 would。','若內容仍為事實，可保留現在式。','say + that 子句；tell + 人 + that 子句。'],[['She said, “I am busy.” → She said that she was busy.','代名詞與時態調整。'],['He told me that he would arrive later.','tell 後有受詞 me。'],['The teacher said that water boils at 100°C.','客觀事實可保留現在式。']]),
   section('2. 學術報導動詞','報導動詞可表示證據強度與作者立場。',['suggest、indicate 表示提示或顯示；claim 表示聲稱。','report、state、argue 後常接 that 子句。','ask + 人 + whether / wh 子句；advise + 人 + to do。'],[['The study suggests that sleep affects learning.','審慎描述研究結果。'],['The author argues that policy changes are needed.','轉述作者主張。'],['She asked whether the results were reliable.','間接問句。'],['The doctor advised me to rest.','advise + 人 + to do。']])
  ],
  words:[['report','v./n. 報告'],['suggest','v. 顯示；建議'],['argue','v. 主張'],['state','v. 陳述']],
  questions:[
   ['He said, “I am tired.” → He said that he ___ tired.','is yesterday|was|were|be',1,'過去報導動詞後 am 常變 was。','時態轉換'],
   ['She told ___ that the meeting was cancelled.','I|me|my|mine',1,'tell + 人 + that 子句，使用受格 me。','報導動詞'],
   ['Mia said, “I will call.” → Mia said that she ___ call.','will yesterday|would|shall yesterday|had',1,'will 常變 would。','時態轉換'],
   ['The lecturer asked where ___.','did we live|we lived|lived we|do we lived',1,'間接問句使用直述句語序。','間接引述'],
   ['The study ___ that the method may be effective.','suggests|suggests to us that that|says us|tells that to',0,'suggests that 自然引出研究發現。','學術轉述'],
   ['The doctor advised me ___ more water.','drink|drinking|to drink|drank',2,'advise + 人 + to do。','報導動詞'],
   ['He asked ___ the library was open.','whether|that what|does|where is',0,'whether 表示是否。','間接引述'],
   ['Which is the most cautious academic statement?','The study proves everything.|The study suggests a possible association.|The study is definitely perfect.|The study never has limitations.',1,'suggests a possible association 保留不確定性。','學術語氣']
  ]
 }
];
for(const unit of grammarExtension){
 const questions=unit.questions.map(args=>q(...args));
 COURSE.push({...unit,no:String(COURSE.length+1).padStart(2,'0'),phase:'階段七 · B1–B2 進階文法',level:'B1–B2',desc:unit.focus+'，透過學術語境練習。',rules:unit.sections.flatMap(s=>s.points),examples:unit.sections.flatMap(s=>s.examples),memory:[{title:'本課常用詞彙',columns:['單字','詞類與意思'],rows:unit.words}],qs:questions.slice(0,4),advancedQs:questions.slice(4)});
}
