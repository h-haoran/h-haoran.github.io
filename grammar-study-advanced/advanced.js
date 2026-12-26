// Context-based tasks for each unit. Keep the original questions for practice.
const advancedBank = {
  skeleton: [
    ['The fresh bread smells wonderful. 哪個分析正確？','SV＋副詞|SVC，wonderful 是主詞補語|SVO，wonderful 是受詞|SVOC',1,'smell 在此是連綴動詞，形容詞描述主詞。','連綴動詞'],
    ['下列哪一句是 SVOC？','Mia gave Leo a pen.|Mia feels tired.|Mia keeps her room clean.|Mia reads a book.',2,'clean 描述受詞 her room 的狀態。','受詞補語'],
    ['The teacher calls the boy Ben. Ben 的功能是？','直接受詞|受詞補語|主詞補語|副詞',1,'Ben 是對 the boy 的命名。','受詞補語'],
    ['哪句需要介系詞才能正確表達？','We discuss the plan.|We enter the room.|We listen music.|We reach the station.',2,'listen 是不及物動詞，接對象用 listen to。','不及物動詞'],
    ['The baby sleeps quietly. quietly 的作用是？','描述 baby 的身分|描述 sleeps 的方式|作受詞|作主詞補語',1,'副詞 quietly 修飾動作 sleeps。','詞類'],
    ['哪一組是相同基本句型？','She seems calm. / He looks tired.|She reads books. / He sleeps.|She gives me flowers. / He makes me happy.|She is ready. / He opens doors.',0,'兩句都是 SVC。','基本句型']
  ],
  'be-there-have': [
    ['The furniture ___ new, and the chairs ___ comfortable.','are / is|is / are|is / is|are / are',1,'furniture 為不可數名詞，chairs 是複數。','be'],
    ['There ___ some juice in the fridge, but the bottles ___ empty.','are / are|is / is|is / are|are / is',2,'juice 不可數用 is，bottles 複數用 are。','there be'],
    ['哪句最適合第一次介紹房間內的物品？','There are two desks in the room.|The two desks are student.|There is two desks.|There have desks.',0,'there are 用於介紹複數事物的存在。','there be'],
    ['My sister and I ___ at home. Our father ___ at work.','am / are|are / is|is / is|are / are',1,'my sister and I 是複數，father 是單數。','be'],
    ['There ___ a lot of traffic near the school.','are|be|is|have',2,'traffic 是不可數名詞。','there be'],
    ['The keys ___ in my bag; the bag ___ under the desk.','is / are|are / are|are / is|is / is',2,'keys 配 are，bag 配 is。','be']
  ],
  nouns: [
    ['I need ___ information and ___ useful book.','an / an|some / a|a / a|some / an',1,'information 不可數；useful 開頭是子音音素。','冠詞與可數性'],
    ['We need ___ sugar, but we have ___ eggs left.','a few / a little|many / much|a little / a few|few / little',2,'sugar 不可數，eggs 可數複數。','數量詞'],
    ['She is ___ honest person and ___ university student.','a / an|an / a|an / an|a / a',1,'honest 的 h 不發音；university 開頭是 /j/。','冠詞'],
    ['There is ___ time left. We must hurry.','a few|many|little|few',2,'little 表示幾乎沒有時間。','數量詞'],
    ['___ water is essential for life.','A|An|The|不加冠詞',3,'泛指不可數名詞時不加冠詞。','零冠詞'],
    ['I see a dog and a cat. ___ dog is black.','A|An|The|不加冠詞',2,'再次提到已知對象時使用 the。','冠詞']
  ],
  pronouns: [
    ['Leo and I share a room. This desk is ___, and that desk is ___.','my / his|mine / his|me / him|mine / him',1,'兩個所有格代名詞皆獨立使用。','所有格'],
    ['Mia tells ___ brother about ___ new job.','she / her|her / herself|her / her|hers / she',2,'brother 與 job 前需要所有格形容詞。','所有格'],
    ['The children make lunch by ___.','them|their|theirs|themselves',3,'by themselves 表示獨自完成。','反身代名詞'],
    ['___ shoes are mine; ___ over there are yours.','This / that|These / those|These / that|This / those',1,'shoes 為複數，近處 these，遠處 those。','指示詞'],
    ['The dog likes ___ new bed.','it’s|its|it|itself',1,'its 為所有格形容詞。','its'],
    ['This is the ___ room.（多位學生共用）','students’|student’s|students|student',0,'規則複數名詞以 s 結尾，只加撇號。','名詞所有格']
  ],
  present: [
    ['My brother ___ two jobs and usually ___ home late.','have / come|has / comes|has / come|have / comes',1,'第三人稱單數 has、comes。','第三人稱'],
    ['One of my friends ___ English every morning.','study|studys|studies|studying',2,'主詞核心 One 是單數；study 變 studies。','第三人稱'],
    ['哪句頻率副詞位置正確？','She often is tired.|She walks often to school.|She is usually ready.|She never is here.',2,'通常將頻率副詞放在 be 後。','頻率副詞'],
    ['The library ___ at nine every weekday.','open|opens|opening|are open',1,'固定時間表使用現在簡單式。','時刻表'],
    ['Mia ___ the answer but her friends ___ more time.','knows / need|know / needs|knows / needs|know / need',0,'Mia 單數，friends 複數。','第三人稱'],
    ['My parents rarely ___ breakfast at home.','eats|eat|eating|are eat',1,'parents 複數，使用原形 eat。','頻率副詞']
  ],
  questions: [
    ['___ your sister and her friend ___ a car?','Does / have|Do / has|Are / have|Do / have',3,'並列主詞為複數，用 do，have 保持原形。','疑問句'],
    ['哪一句正確？','Does Mia tired?|Is Mia work here?|Does Mia need help?|Do Mia needs help?',2,'need 是一般動詞，Mia 用 does。','be 或 do'],
    ['The shop doesn’t ___ at eight, but it ___ open now.','opens / is|open / is|open / does|opens / does',1,'doesn’t 後原形，open 作形容詞時用 be。','否定句'],
    ['—Are your parents at work? —No, ___.','they don’t|they aren’t|they isn’t|they doesn’t',1,'Are 問句簡答沿用 are。','簡短回答'],
    ['She has a bike. 正確否定與疑問組合？','She hasn’t a bike. / Does she has a bike?|She doesn’t have a bike. / Does she have a bike?|She isn’t have a bike. / Is she have a bike?|She don’t have a bike. / Do she have a bike?',1,'普通 have 使用 does，主要動詞恢復原形。','have'],
    ['___ the children hungry, or ___ they need water?','Do / are|Are / do|Is / does|Are / are',1,'hungry 是形容詞，need 是一般動詞。','be 或 do']
  ],
  wh: [
    ['___ teaches you English? — Mr. Lee.','Who does|Who|Whose|Who do',1,'who 作主詞，直接接 teaches。','主詞提問'],
    ['___ does Mr. Lee teach? — English.','Who|Where|What|Whose',2,'詢問動詞 teach 的內容。','疑問詞'],
    ['___ do you visit the library? — Twice a week.','How long|How often|How far|How much',1,'twice a week 表示頻率。','頻率提問'],
    ['___ milk do we need? — Two litres.','How many|How much|How often|How far',1,'milk 不可數，用 how much。','數量提問'],
    ['___ bag is on the chair? — Mia’s.','Who|Whose|Where|What time',1,'whose 詢問所有關係。','whose'],
    ['哪個問題詢問受詞？','Who lives here?|Who likes Leo?|Who does Leo like?|Who teaches English?',2,'Leo 是主詞，who 是 like 的受詞。','受詞提問']
  ],
  'present-cont': [
    ['I usually ___ coffee, but today I ___ tea.','drink / am drinking|am drinking / drink|drinks / drink|drink / drinking',0,'習慣用簡單式，今天的暫時動作用進行式。','時態對比'],
    ['Listen! Someone ___ at the door.','knock|knocks every day|is knocking|are knocking',2,'此刻的動作用 is knocking。','現在進行式'],
    ['Which sentence is natural?','I am knowing her.|I am wanting a rest.|I know her.|I am believing you.',2,'know 通常是狀態動詞。','狀態動詞'],
    ['She ___ lunch right now, so she cannot answer.','makes usually|is makeing|is making|making',2,'make 去 e 加 ing。','ing拼寫'],
    ['We ___ with friends this week, but we normally ___ alone.','stay / are living|are staying / live|are stay / live|stays / lives',1,'this week 為暫時安排，normally 為長期習慣。','時態對比'],
    ['—What ___? —I’m writing an email.','do you do|are you doing|you are doing|does you do',1,'詢問此刻動作，用現在進行式。','疑問句']
  ],
  adjadv: [
    ['The soup tastes ___, but she cooks ___.','good / well|well / good|good / good|well / well',0,'連綴動詞後接形容詞；副詞 well 修飾 cooks。','形容詞與副詞'],
    ['The film is ___, so the children are ___.','excited / exciting|exciting / excited|exciting / exciting|excited / excited',1,'事物引發感受用 -ing，感受者用 -ed。','ing-ed'],
    ['She speaks ___ than her brother.','clear|clearest|more clearly|most clearly',2,'副詞比較級使用 more clearly。','比較級'],
    ['This is ___ book in the shop.','more expensive|the most expensive|expensiver|most expensive than',1,'範圍內最高使用 the most。','最高級'],
    ['The new student is very ___.','friendlily|friendly|friendliness|friend',1,'friendly 雖以 -ly 結尾，仍是形容詞。','詞類'],
    ['Her idea sounds ___, and she explains it ___.','interesting / clearly|interestingly / clear|interested / clearly|interesting / clear',0,'sound 後形容詞，explain 用副詞修飾方式。','連綴動詞']
  ],
  prepositions: [
    ['We meet ___ the station ___ Friday ___ 6 p.m.','in / at / on|at / on / at|on / in / at|at / in / on',1,'地點點位、星期、時刻分別用 at/on/at。','介系詞'],
    ['The cat jumps ___ the box and is now ___ it.','in / into|into / in|on / into|at / across',1,'into 表示進入，in 表示內部位置。','方向介系詞'],
    ['We walk ___ the bridge to reach the other side.','through|between|across|into',2,'across 表示由一側到另一側。','方向介系詞'],
    ['Which is correct?','in next week|on every Monday|at last night|next week',3,'next、every、last 前通常無介系詞。','零介系詞'],
    ['The picture is ___ the wall, above the sofa.','at|on|into|through',1,'牆面上的物體用 on。','地點介系詞'],
    ['We walk ___ the tunnel and then ___ the road.','through / along|between / into|on / under|at / in',0,'through 表示穿過內部，along 表示沿著。','方向介系詞']
  ],
  past: [
    ['She ___ her keys yesterday, so she ___ a spare set.','lose / takes|lost / took|lost / take|loses / took',1,'兩個已結束事件使用不規則過去式。','過去式'],
    ['Why ___ you ___ the meeting yesterday?','did / miss|do / missed|were / miss|did / missed',0,'did 後使用原形 miss。','疑問句'],
    ['The shops ___ open, but we ___ any bread.','was / didn’t buy|were / didn’t bought|were / didn’t buy|did / weren’t buy',2,'複數主詞用 were，didn’t 後原形。','否定句'],
    ['I ___ to like coffee, but now I drink it every day.','didn’t used|didn’t use|wasn’t use|don’t used',1,'didn’t use to 表示過去沒有的習慣。','used to'],
    ['Mia ___ the door, ___ inside and sat down.','opened / walked|opens / walked|opened / walk|open / walks',0,'連續完成的過去動作使用過去式。','敘事'],
    ['Which sentence is correct?','Did he bought it?|He didn’t saw her.|Were they at home?|Was you tired?',2,'they 搭配 were，直接提前形成問句。','be過去式']
  ],
  'past-cont': [
    ['I ___ home when I ___ an old friend.','walked / was seeing|was walking / saw|was walk / saw|am walking / see',1,'walking 是背景過程，saw 是短事件。','時態對比'],
    ['While the children ___, their parents ___ dinner.','were playing / were making|was playing / made now|played now / are making|are playing / make',0,'兩個過去同時進行的動作用 were + ing。','同時動作'],
    ['At nine last night, the lights went out while we ___.','study|studied every day|were studying|are studying',2,'while 引出過去持續背景。','背景動作'],
    ['—What ___ when the phone rang? —I was cooking.','did you doing|were you doing|was you doing|you were doing',1,'you 用 were，疑問句提前 were。','疑問句'],
    ['She ___ when I arrived; she was reading.','didn’t sleeping|wasn’t sleeping|isn’t sleeping|weren’t sleep',1,'was not + ing。','否定句'],
    ['Which event interrupts a background action?','I was walking when the rain started.|I was walking and he was walking.|I walk every day.|I am walking now.',0,'started 表示突然發生的事件。','背景動作']
  ],
  future: [
    ['Look at those dark clouds! It ___ rain.','will raining|is going to|going to|will to',1,'眼前證據支持 be going to。','be going to'],
    ['—I forgot my wallet. —Don’t worry, I ___ pay.','am going|will|am|will to',1,'說話當下作出決定使用 will。','will'],
    ['The tickets are booked. We ___ to Osaka tomorrow.','fly every day|are flying|flew|will flying',1,'已安排好的個人活動可使用現在進行式。','未來安排'],
    ['The bus ___ at 7 tomorrow according to the timetable.','leaves|will leaves|is leave|left',0,'固定時刻表用現在簡單式。','時刻表'],
    ['I’ll text you when I ___ home.','will get|get|got tomorrow|am get',1,'時間子句中用現在簡單式表未來。','時間子句'],
    ['I think the weather ___ better next week.','will be|will is|is going be|will being',0,'一般預測用 will + 原形。','will']
  ],
  modals: [
    ['This is a hospital. You ___ smoke here.','don’t have to|mustn’t|might|should',1,'mustn’t 表示禁止。','禁止'],
    ['The meeting is optional. You ___ attend.','mustn’t|can’t|don’t have to|must',2,'don’t have to 表示不必。','不必'],
    ['She has a fever. She ___ see a doctor.','should|can’t to|shoulds|may to',0,'should 提出建議，後接原形。','建議'],
    ['The lights are off. They ___ be at home, but I’m not sure.','must to|might not|shoulds|don’t can',1,'might not 表示可能不在。','推測'],
    ['Which is a polite request?','Could you open the door?|Could you opens the door?|Do you can open it?|You could to open it?',0,'Could + 主詞 + 原形。','請求'],
    ['Let’s ___ now, and remember: don’t ___ your keys.','leaving / forgetting|leave / forget|to leave / forget|leave / forgot',1,'Let’s 與 don’t 都接原形。','祈使句']
  ],
  perfect: [
    ['I ___ my passport yesterday, but I ___ it again.','have lost / found yesterday|lost / have found|lost / have find|have lost / have found yesterday',1,'yesterday 用過去式；未指定時間且結果與現在相關用完成式。','時態對比'],
    ['She ___ here ___ 2020. She still lives here.','has lived / since|lived / for|has live / since|is lived / for',0,'完成式表示持續到現在，since 接起點。','since-for'],
    ['Have you ever ___ to Taiwan?','went|go|been|going',2,'have + 過去分詞；been to 表示去過。','過去分詞'],
    ['He hasn’t finished the report ___.','already|yet|last night|ago',1,'yet 常用於完成式否定句。','完成式副詞'],
    ['___ your sister got a laptop? — Yes, she ___.','Does / does|Has / has|Have / have|Is / is',1,'have got 問句直接提前 has。','have got'],
    ['Which sentence is correct?','Does she have got a bike?|Has she got a bike?|Has she have a bike?|Does she has a bike?',1,'have got 與普通 have 的問句結構不同。','have got']
  ],
  nonfinite: [
    ['We decided ___ early to avoid ___ in traffic.','leaving / to wait|to leave / waiting|leave / wait|to leaving / waiting',1,'decide 後不定詞；avoid 後動名詞。','動詞搭配'],
    ['Please remember ___ the door before you leave.','locking|to lock|lock|locked',1,'remember to do 指記得要做的事。','意義差異'],
    ['I remember ___ this film when I was a child.','to watch|watch|watching|watched',2,'remember doing 表示記得曾經做過。','意義差異'],
    ['We stopped ___ some water because we were thirsty.','to buy|buying|buy|bought',0,'stop to do 表示停下原動作去做另一件事。','意義差異'],
    ['She is interested in ___ French.','learn|to learning|learning|learned',2,'介系詞 in 後用動名詞。','動名詞'],
    ['He works hard ___ enough money for his trip.','saving|save|to save|saved',2,'不定詞表示目的。','目的']
  ],
  clauses: [
    ['___ it was raining, we went for a walk.','Because of|Although|So|Or',1,'儘管下雨仍去散步，表示讓步。','讓步'],
    ['We stayed home ___ the heavy rain.','because|although|because of|so',2,'because of 後接名詞片語。','原因'],
    ['If you ___ ice, it ___.','heat / melts|will heat / melts|heat / will melted|heated / melts',0,'零條件句表示規律，兩邊用現在簡單式。','零條件句'],
    ['If she ___ early tomorrow, we ___ together.','will arrive / eat|arrives / will eat|arrived / eat|arrive / will eats',1,'第一條件句 if 子句用現在簡單式，主要子句用 will。','第一條件句'],
    ['Which sentence is correct?','Although I was tired, but I worked.|Because I was tired, so I rested.|I rested because I was tired.|Because of I was tired, I rested.',2,'because 直接連接完整原因子句。','連接詞'],
    ['Call me as soon as you ___ the station.','will reach|reaches|reach|reached tomorrow',2,'時間子句的未來意思用現在簡單式表達。','時間子句']
  ],
  passive: [
    ['The bridge ___ in 1998.','built|was built|is built yesterday|has build',1,'明確過去時間搭配 was + 過去分詞。','過去式被動'],
    ['The results ___ tomorrow.','will announce|will be announced|will announced|are announce',1,'未來被動：will be + 過去分詞。','未來式被動'],
    ['The report ___ already. We can send it now.','has finished|has been finished|has been finish|was being finish',1,'完成式被動為 has been + 過去分詞。','完成式被動'],
    ['People speak English here. 被動句為？','English speaks here.|English is spoken here.|English was speak here.|English is speaking here.',1,'English 成為主詞，現在式被動 is spoken。','主動轉被動'],
    ['Which sentence is passive?','Mia is reading.|The door opened.|The door was opened by Mia.|Mia opened the door.',2,'was opened 為 be + 過去分詞。','被動語態'],
    ['Every morning, the rooms ___ by staff.','clean|are cleaned|were cleaning|are clean by staff',1,'複數主詞的現在式被動用 are cleaned。','現在式被動']
  ],
  relative: [
    ['The woman ___ daughter is in my class lives nearby.','who|whose|which|where',1,'whose 表示女兒與女性的所有關係。','whose'],
    ['Which relation word can be omitted?','The boy who called.|The film that won.|The book that I bought.|The dog which barked.',2,'that 在 I bought 中作受詞，可省略。','關係詞省略'],
    ['Could you tell me where ___?','does the bank open|the bank is|is the bank|the bank does be',1,'間接問句內部使用直述句語序。','間接問句'],
    ['My brother, ___ lives in Taipei, is a teacher.','that|which|who|where',2,'非限制性關係子句指人使用 who。','非限制性子句'],
    ['Do you know ___ this shop accepts cards?','does|whether|what|whose',1,'嵌入 Yes/No 問句使用 whether 或 if。','if-whether'],
    ['The café ___ we first met is near the station.','who|whose|where|which person',2,'where 修飾地點 café。','where']
  ]
};

for (const chapter of COURSE) {
  chapter.advancedQs = advancedBank[chapter.id].map(([prompt, options, answer, why, tag]) =>
    q(prompt, options, answer, why, tag)
  );
}
