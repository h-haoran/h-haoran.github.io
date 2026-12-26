// Original PTE-oriented skill-building content. These are practice items, not official test items.
const pteUnits = [
 {
  id:'pte-word-forms', title:'PTE 學術詞彙與詞類', focus:'詞形、搭配與語境填空（FIB）',
  desc:'依句子位置與上下文選擇正確詞形及常用學術搭配。',
  sections:[
   section('1. 詞族與空格位置','先辨認空格需要的詞類，再確認意思。',['限定詞後可接名詞；形容詞常修飾名詞。','副詞常修飾動詞或形容詞；情態助動詞後用原形。'],[['The analysis is accurate.','analysis 名詞；accurate 形容詞。'],['Researchers analyse the data carefully.','analyse 動詞；carefully 副詞。'],['The results are significant.','significant 作主詞補語。']]),
   section('2. 學術搭配','把單字和常見搭配一起記。',['conduct research、collect data、draw a conclusion。','make a decision、raise awareness、pose a challenge。'],[['The team conducted research.','conduct research 進行研究。'],['The evidence supports the conclusion.','support a conclusion 支持結論。'],['The policy poses a challenge.','pose a challenge 帶來挑戰。']])
  ],
  words:[['analyse','v. 分析','analyse data','Researchers analyse survey data.'],['analysis','n. 分析','detailed analysis','The report includes a detailed analysis.'],['significant','adj. 顯著的','significant change','The study found a significant change.'],['significantly','adv. 顯著地','increase significantly','Costs increased significantly.'],['evidence','n. 證據','strong evidence','The evidence supports the claim.'],['conduct','v. 進行','conduct research','The university conducts research.'],['conclusion','n. 結論','draw a conclusion','We can draw a conclusion from the results.'],['challenge','n. 挑戰','pose a challenge','The shortage poses a challenge.']],
  questions:[
   ['The researchers conducted a detailed ___ of the data.','analyse|analysis|analytical|analytically',1,'a detailed 後需要名詞 analysis。','詞類'],
   ['The population increased ___ over ten years.','significance|significant|significantly|signify',2,'修飾動詞 increased 使用副詞。','詞形'],
   ['The university plans to ___ research on climate change.','do a|conduct|make|take',1,'固定搭配 conduct research。','搭配'],
   ['The findings provide strong ___ for the theory.','evident|evidence|evidently|evidences',1,'provide strong evidence 為常見搭配。','搭配'],
   ['This change may ___ a serious challenge.','pose|put|do|take',0,'pose a challenge 意為帶來挑戰。','搭配'],
   ['It is difficult to ___ a conclusion without data.','draw|take|build|receive',0,'draw a conclusion 為常用搭配。','搭配'],
   ['The results were ___ different from earlier studies.','significant|significantly|significance|signify',1,'副詞修飾形容詞 different。','詞形'],
   ['The report offers a ___ explanation of the problem.','clearly|clarify|clear|clarity',2,'名詞 explanation 前需要形容詞。','詞類']
  ]
 },
 {
  id:'pte-reading', title:'PTE 閱讀：語篇與段落排序', focus:'閱讀理解、段落銜接與推論',
  desc:'練習 FIB、Reorder Paragraphs 與閱讀選擇題所需的語篇線索。',
  sections:[
   section('1. 段落邏輯','先找主題句，接著找指涉詞和時間順序。',['this、these、such 前通常已有指涉對象。','however 表轉折；therefore 表結果；for example 引出實例。'],[['Solar power is renewable. This technology is widely used.','This technology 指 solar power。'],['The project was expensive. However, it was successful.','however 表轉折。'],['The sample was small. Therefore, the findings are limited.','therefore 表結果。']]),
   section('2. 主旨與證據','區分文章主要主張和細節。',['以整段內容支持答案；避免把可能誤讀為必然。','辨識同義改寫，如 reduce = decrease。'],[['The study suggests a link.','suggests 表示研究結果提供可能關聯。'],['Costs decreased.','與 costs fell 意思接近。'],['Most participants agreed.','most 並不等於 all。']])
  ],
  words:[['however','adv. 然而','however, ...','The task was difficult. However, we completed it.'],['therefore','adv. 因此','therefore, ...','Demand fell. Therefore, prices declined.'],['whereas','conj. 然而；相較之下','whereas costs rose','Sales fell, whereas costs rose.'],['indicate','v. 顯示','indicate a trend','The figures indicate a trend.'],['decline','v./n. 下降','a sharp decline','The city saw a sharp decline in traffic.'],['contrast','n./v. 對比','in contrast','In contrast, rural areas grew slowly.'],['assumption','n. 假設','make an assumption','The model makes an assumption.'],['context','n. 語境','in context','Read the term in context.']],
  questions:[
   ['The method is cheap. ___, it requires considerable time.','Therefore|However|For example|Similarly',1,'成本低與耗時形成轉折。','篇章銜接'],
   ['排序：A. These findings surprised the team. B. Researchers tested a new battery. C. It lasted twice as long.','A-B-C|B-C-A|C-A-B|B-A-C',1,'先引介 battery，再說結果，最後以 findings 指涉結果。','段落排序'],
   ['The survey suggests that flexible hours may improve satisfaction. 哪個推論合理？','Flexible hours always work.|All employees agree.|Flexible hours could improve satisfaction.|The survey proves causation.',2,'suggests 與 may 表示可能性。','推論'],
   ['Demand declined; ___, the company reduced output.','however|therefore|whereas|although',1,'降低產量是需求下降的結果。','篇章銜接'],
   ['排序：A. For example, buses carry many passengers. B. Public transport can reduce congestion. C. This reduces the number of cars on roads.','B-A-C|A-C-B|C-B-A|A-B-C',0,'主題句先出現，接著例子與結果。','段落排序'],
   ['The report focuses on access to education, particularly in remote areas. 主旨是？','The price of books|Access to education|School architecture|Urban traffic',1,'主要主題是教育可及性。','主旨'],
   ['The method reduced waste, ___ the alternative produced more waste.','therefore|whereas|because of|such as',1,'whereas 連接對比子句。','篇章銜接'],
   ['The phrase “a sharp decline” means ___.','a rapid decrease|a slow increase|no change|a forecast',0,'decline 意為下降；sharp 表幅度明顯。','學術詞彙']
  ]
 },
 {
  id:'pte-writing', title:'PTE 寫作：摘要與論述', focus:'Summarize Written Text 與 Write Essay',
  desc:'練習改寫、摘要主旨、文法正確性與論述結構。',
  sections:[
   section('1. 一句摘要','SWT 需以一個完整句子概括原文，5–75 字。',['保留主旨和必要關係，刪除不重要例子。','使用連接詞或關係子句整合資訊，避免逗號直接拼接完整句。'],[['The study found lower costs, but further research is needed.','以 but 整合發現與限制。'],['Although costs fell, demand remained stable.','保留轉折。'],['The report argues that public investment improves access.','以 that 子句轉述主旨。']]),
   section('2. 論述與自我檢查','Write Essay 通常要求 200–300 字，重視內容、結構、文法、詞彙和拼字。',['先表達立場，再提出理由、例子與結論。','檢查句子完整性、主詞動詞一致、冠詞、時態與拼字。'],[['One advantage is that online courses offer flexibility.','提出理由。'],['For instance, students can review recorded lessons.','用例子支持。'],['Overall, the benefits depend on how technology is used.','總結立場。']])
  ],
  words:[['argue','v. 主張','argue that','The author argues that investment is necessary.'],['benefit','n./v. 益處；受益','potential benefits','The policy has potential benefits.'],['limitation','n. 限制','a major limitation','The sample size is a major limitation.'],['effective','adj. 有效的','an effective approach','This is an effective approach.'],['contribute','v. 促成','contribute to','Education contributes to growth.'],['justify','v. 證明合理','justify a decision','Evidence can justify a decision.'],['consequence','n. 後果','long-term consequences','Consider the long-term consequences.'],['coherent','adj. 連貫的','a coherent argument','The essay presents a coherent argument.']],
  questions:[
   ['哪句最符合 SWT 的一句摘要要求？','The costs fell. Demand grew.|Costs fell, demand grew.|Costs fell while demand grew.|Falling costs and growing demand.',2,'while 連接兩個完整子句，形成一個句子。','摘要句型'],
   ['原文：Online learning offers flexibility, but some students lack reliable internet. 最佳摘要？','Online learning solves every problem.|Online learning is flexible, although internet access remains a barrier.|Students never study online.|Internet is useful for everyone.',1,'摘要保留優點與限制。','摘要內容'],
   ['哪一句文法正確？','Technology improve education.|Technology improves education.|Technology improving education.|Technology are improve education.',1,'technology 作單數主詞，動詞加 s。','寫作文法'],
   ['A strong essay paragraph should begin with ___.','an unrelated example|a claim supporting the thesis|random vocabulary|a repeated conclusion',1,'段落主題句應支持論點。','論述結構'],
   ['Which sentence uses an academic register?','This stuff is super good.|The approach offers substantial benefits.|It is kinda nice.|This thing rocks.',1,'substantial benefits 是清楚正式的表達。','學術語域'],
   ['Which is correctly spelled?','enviroment|environment|envirnoment|enviornment',1,'environment 是正確拼字。','拼字'],
   ['Which revision avoids a sentence fragment?','Although it is expensive.|Although it is expensive, the method is effective.|Because of it is expensive.|The effective method although.',1,'讓步子句須有主要子句。','句子完整性'],
   ['The policy may contribute ___ economic growth.','for|with|to|at',2,'contribute to 為固定搭配。','搭配']
  ]
 },
 {
  id:'pte-listening', title:'PTE 聽力：拼字與聽寫', focus:'Listening FIB、Write from Dictation 與摘要',
  desc:'訓練聽出關鍵詞、詞尾、單複數和拼字；另有單字及句子聽寫。',
  sections:[
   section('1. 聽寫細節','注意冠詞、弱讀、複數及動詞詞尾。',['先記住意群，再檢查每個單字的拼字與順序。','留意 -s、-ed 與 a、the 等短詞。'],[['The students submitted their reports.','students、reports 都是複數。'],['The lecture begins at nine.','begins 有第三人稱 s。'],['She collected the data yesterday.','collected 有過去式 ed。']]),
   section('2. 聽力摘要','Summarize Spoken Text 要整理主旨與關鍵訊息；50–70 字為目標範圍。',['以簡短筆記記錄主題、原因、結果。','完成後核對內容、拼字、語法和字數。'],[['The lecturer discusses renewable energy.','記錄主題。'],['Solar power reduces emissions.','記錄主要優點。'],['Storage remains a challenge.','記錄重要限制。']])
  ],
  words:[['lecture','n. 講座','attend a lecture','The lecture begins at nine.'],['submit','v. 提交','submit a report','Please submit the report by Friday.'],['available','adj. 可取得的','available resources','The resources are available online.'],['necessary','adj. 必要的','necessary changes','The team made necessary changes.'],['equipment','n. 設備','laboratory equipment','The laboratory equipment is expensive.'],['schedule','n./v. 時程；安排','a busy schedule','The schedule is available online.'],['assignment','n. 作業','complete an assignment','Students must complete the assignment.'],['resource','n. 資源','learning resources','The library provides learning resources.']],
  questions:[
   ['Which spelling is correct?','neccessary|necessary|necesary|nessessary',1,'necessary 的拼字為一個 c、兩個 s。','拼字'],
   ['The ___ submitted their ___.','student / report|students / reports|students / reportes|student / reports',1,'their 與複數 students、reports 在此搭配。','聽寫文法'],
   ['Which spelling is correct?','equippment|equipement|equipment|equipmant',2,'equipment 正確拼字。','拼字'],
   ['The lecture ___ at nine every Monday.','begin|begins|beginning|began yesterday',1,'固定時刻與單數主詞用 begins。','詞尾'],
   ['Which is a suitable listening-summary note?','Every filler word|Topic + main points + key details|Only the speaker’s accent|An unrelated opinion',1,'摘要需要主題與關鍵細節。','摘要內容'],
   ['The information ___ available online.','are|is|have|be',1,'information 不可數，搭配 is。','單複數'],
   ['Which spelling is correct?','assigment|assignement|assignment|asignment',2,'assignment 正確拼字。','拼字'],
   ['Students must ___ the assignment before Friday.','submits|submitted|submit|submitting',2,'must 後接原形 submit。','詞形']
  ]
 },
 {
  id:'pte-speaking', title:'PTE 口說：描述、重述與情境', focus:'RA、RS、DI、RL、SGD 與 RTS 的語言組織',
  desc:'練習意群、圖表描述、講座／討論重述與適切的情境回應。',
  sections:[
   section('1. 清楚表達與意群','朗讀及重複句子時重視可理解的發音與流暢度。',['按意思分組，保持自然停頓與語速。','圖表描述先說主題，再說主要趨勢與重要比較。'],[['The number of visitors / increased steadily / over the period.','依意義切分意群。'],['The chart compares three energy sources.','圖表主題。'],['Solar energy rose, while coal declined.','描述對比趨勢。']]),
   section('2. 討論摘要與情境回應','Summarize Group Discussion 要整理各方觀點與關係；Respond to a Situation 要完成指定溝通目的。',['重述討論時區分不同發言者及共同點。','回應情境時明確說明需求，選擇合適語氣。'],[['The first speaker supports the plan, whereas the second raises concerns.','呈現兩方觀點。'],['Both speakers agree that costs matter.','指出共識。'],['Could we reschedule the meeting? I have a class at that time.','禮貌提出請求並說明原因。']])
  ],
  words:[['steadily','adv. 穩定地','increase steadily','The number increased steadily.'],['fluctuate','v. 波動','fluctuate over time','Prices fluctuate over time.'],['proportion','n. 比例','a large proportion','A large proportion of students agreed.'],['approximately','adv. 大約','approximately half','Approximately half of the group agreed.'],['perspective','n. 觀點','a different perspective','She offers a different perspective.'],['concern','n. 疑慮','raise a concern','The speaker raised a concern.'],['reschedule','v. 重新安排','reschedule a meeting','Could we reschedule the meeting?'],['clarify','v. 釐清','clarify a point','Could you clarify that point?']],
  questions:[
   ['A line rises from 20 to 40. Which description is accurate?','It declined by half.|It doubled.|It remained constant.|It fluctuated around zero.',1,'數值由 20 增到 40，為原本兩倍。','圖表描述'],
   ['Which phrase introduces a chart naturally?','The chart compares three groups.|I think the chart is nice.|There is stuff here.|The chart is comparing yesterday always.',0,'先清楚交代圖表主題。','圖表描述'],
   ['Two speakers disagree about costs. Best summary?','Everyone agrees.|The speakers discuss costs from different perspectives.|They speak about weather.|Costs do not matter.',1,'摘要應保留分歧。','討論摘要'],
   ['You need an extension on an assignment. Best response?','Give me more time now.|I wonder if I could have an extension because I have been ill.|I will not submit anything.|The assignment is bad.',1,'表達禮貌請求及理由。','情境回應'],
   ['Which expression conveys approximation?','exactly all|approximately half|never|every single person',1,'approximately 表示大約。','口說詞彙'],
   ['Prices move up and down repeatedly. Which verb fits?','remain|double|fluctuate|vanish',2,'fluctuate 指反覆波動。','圖表詞彙'],
   ['Which phrase presents a contrast?','Both speakers agree.|The second speaker, however, disagrees.|For example, both agree.|As a result, both agree.',1,'however 引出不同觀點。','討論摘要'],
   ['You did not understand a lecturer’s instruction. Which response fits?','Could you clarify the last instruction, please?|I refuse to listen.|You must stop.|No instructions exist.',0,'禮貌要求進一步釐清。','情境回應']
  ]
 }
];

for (const unit of pteUnits) {
 const questions=unit.questions.map(args=>q(...args));
 COURSE.push({...unit,no:String(COURSE.length+1).padStart(2,'0'),phase:'階段八 · PTE Academic 學術英語',level:'PTE A2–B2',rules:unit.sections.map(s=>s.intro),examples:unit.sections.flatMap(s=>s.examples),words:unit.words.map(w=>w.slice(0,2)),memory:[{title:'學術詞彙與搭配',columns:['單字','詞類與意思','搭配','例句'],rows:unit.words}],qs:questions.slice(0,4),advancedQs:questions.slice(4)});
}

const PTE_VOCAB = pteUnits.flatMap(unit=>unit.words.map(([word,meaning,collocation,example])=>({word,meaning,collocation,example,topic:unit.title})));
