// Содержание адвента. Чтобы поменять задание, правьте этот файл.
// listen: b = текст до пропуска, w = ответ, a = текст после.  talk: s = кто говорит.
// words = слова дня с переводом, ask = вопрос для разговора на уроке.
const DAYS = [

{type:'fil', title:'Филворд: цели и привычки', key:'fil1',
 words:[['effort','усилие'],['purpose','цель, предназначение'],['achieve','достигать'],['inspire','вдохновлять'],['decision','решение'],['resist','сопротивляться, удерживаться'],['accept','принимать'],['solution','решение (проблемы)']],
 clues:['the energy you need to do something difficult','the reason why you do something','to get what you worked hard for','to give someone new ideas and energy','you make it when you choose something','to stop yourself from doing something you want to do','to say yes to something','the answer to a problem'],
 ask:'What did you achieve this year? What helped you?'},

{type:'listen', title:'Послушайте и впишите: в поездке',
 items:[
 {b:'We booked our tickets',w:'in advance',a:'.'},
 {b:'Please',w:'fasten',a:'your seatbelts.'},
 {b:'Smoking on the plane is strictly',w:'prohibited',a:'.'},
 {b:'You can leave your bags in the baggage',w:'storage',a:'.'},
 {b:'We would like to',w:'extend',a:'our stay for one more night.'},
 {b:'If you have any questions, do not',w:'hesitate',a:'to ask.'}],
 words:[['in advance','заранее'],['fasten a seatbelt','пристегнуть ремень'],['strictly prohibited','строго запрещено'],['baggage storage','камера хранения'],['extend','продлить'],['do not hesitate to ask','не стесняйтесь спрашивать']],
 ask:'Where would you like to go next year? What will you book in advance?'},

{type:'build', title:'Соберите предложения: каждый день',
 items:[
 ['I','am looking forward','to','the winter holidays.'],
 ['She','managed','to finish','her homework','in time.'],
 ['I','don\'t mind','helping','my neighbours.'],
 ['This exhibition','is','really','worth','visiting.'],
 ['Could you','do me','a favour','and turn off','the lights?'],
 ['My little brother','never takes','responsibility','for his','mistakes.']],
 words:[['look forward to','ждать с нетерпением'],['manage to do','суметь, успеть сделать'],['don\'t mind doing','не возражать'],['be worth doing','стоить того'],['do someone a favour','сделать одолжение'],['take responsibility for','брать ответственность за']],
 ask:'What are you looking forward to right now? Give three examples.'},

{type:'talk', title:'Подслушанный разговор: после контрольной',
 lines:[
 {s:'Lily',b:'You look tired. Are you OK?'},
 {s:'Max',b:'I pulled an',w:'all-nighter',a:'before the history test.'},
 {s:'Lily',b:'Again? How did it go?'},
 {s:'Max',b:'Terrible. I got a low mark, and now I feel',w:'guilty',a:'.'},
 {s:'Lily',b:'Hey, don\'t take it too',w:'personally',a:'. It\'s just one test.'},
 {s:'Max',b:'I',w:'suppose',a:'you\'re right.'},
 {s:'Lily',b:'Come to the cinema with us tonight. It will',w:'cheer you up',a:'!'},
 {s:'Max',b:'Deal. But I\'m going to sleep first.'}],
 words:[['pull an all-nighter','сидеть всю ночь за учёбой'],['feel guilty','чувствовать себя виноватым'],['take sth personally','принимать на свой счёт'],['suppose','полагать'],['cheer sb up','подбодрить кого-то']],
 ask:'What cheers you up after a bad day at school?'},

{type:'cross', title:'Кроссворд: какой это человек?', key:'cross1',
 words:[['tidy','аккуратный, опрятный'],['messy','неаккуратный, в беспорядке'],['independent','независимый'],['thoughtful','продуманный; внимательный к другим'],['artistic','творческий'],['competitive','соревновательный, азартный'],['delighted','в восторге'],['anxious','тревожный'],['fluent','беглый (о речи)'],['elderly','пожилой']],
 ask:'Which three words from the crossword describe you? Give examples.'},

{type:'text', title:'No phone after nine',
 text:'Last autumn, Kate noticed that she spent almost five hours a day on her phone. She was scrolling the feed at breakfast, on the way home and even in bed. So she set a goal: no phone after nine in the evening. The first week was hard. She got distracted, felt bored and almost gave up. But she stuck to her plan, and gradually it became easier. Now she reads, draws or listens to music before bed. "I don\'t feel that I\'m missing out," she says. "I sleep better, and I have more time for my friends."',
 q:[{q:'What was Kate\'s goal?',o:['To delete all her apps','To stop using her phone after nine','To wake up earlier'],a:1},
    {q:'True or false? It was easy for Kate from the first day.',o:['True','False'],a:1}],
 fill:{b:'It didn\'t happen in one day: the new habit became easier',w:'gradually',a:'.'},
 words:[['notice','замечать'],['scroll the feed','листать ленту'],['on the way home','по пути домой'],['set a goal','поставить цель'],['stick to a plan','придерживаться плана'],['gradually','постепенно'],['miss out on','упускать что-то интересное']],
 ask:'Could you live without your phone after nine? What would you do?'},

{type:'listen', title:'Послушайте и впишите: друзья и семья',
 items:[
 {b:'You can always',w:'count on',a:'me.'},
 {b:'Could you do me a',w:'favour',a:', please?'},
 {b:'She doesn\'t',w:'care about',a:'other people\'s opinions.'},
 {b:'My sister and I had an',w:'argument',a:'about music.'},
 {b:'Let\'s get a coffee and',w:'catch up',a:'this weekend.'},
 {b:'My brother sometimes gets on my',w:'nerves',a:'.'}],
 words:[['count on sb','рассчитывать на кого-то'],['do sb a favour','сделать одолжение'],['care about','беспокоиться о, придавать значение'],['have an argument','поссориться'],['catch up','встретиться и обменяться новостями'],['get on sb\'s nerves','действовать на нервы']],
 ask:'Who can you always count on? Tell a story about this person.'},

{type:'emoji', title:'Какое слово загадано?',
 items:[
 {e:'🛋️ 🥔 📺',o:['couch potato','flight attendant','servant'],a:0},
 {e:'🎢 😭 😂',o:['a water flosser','an emotional roller coaster','a traffic light'],a:1},
 {e:'☃️ ☀️ 💧',o:['freeze','pour','melt'],a:2},
 {e:'⏰ ❌ 😴 🕚',o:['sleep in','set an alarm','hit the town'],a:0},
 {e:'🕯️ 🍝 🕯️',o:['whipped cream','candlelit dinner','food leftovers'],a:1},
 {e:'☕ ☕ ☕ 😍',o:['stranger','crew','coffee addict'],a:2}],
 words:[['couch potato','лежебока'],['emotional roller coaster','эмоциональные качели'],['melt','таять'],['sleep in','спать подольше'],['candlelit dinner','ужин при свечах'],['coffee addict','кофеман']],
 ask:'Make your own emoji riddle with any word from your list. Your teacher will guess it.'},

{type:'post', title:'Восстановите пост', who:'Sonya tidies up', head:'My wardrobe challenge',
 text:'I\'m not a {0}, but I really have too much {1}. Last weekend I finally opened my wardrobe and found a huge {2} of clothes I never wear. It was hard to {3} some of them go, but I did it! I gave three bags to {4}, and now my room looks twice as big. Have you ever tried it?',
 tags:'#wardrobechallenge #lessismore', likes:'1 208',
 gaps:[{o:['witness','minimalist','stranger'],a:1},{o:['stuff','staff','silence'],a:0},{o:['nap','bridge','pile'],a:2},{o:['let','keep','turn'],a:0},{o:['traffic','charity','satisfaction'],a:1}],
 words:[['minimalist','минималист'],['stuff','вещи (staff = персонал!)'],['pile','куча, стопка'],['let sth go','отпускать что-то'],['charity','благотворительность']],
 ask:'What thing in your room is hard to let go? Why?'},

{type:'listen', title:'Послушайте и впишите: учёба и цели',
 items:[
 {b:'Don\'t',w:'give up',a:': you\'re almost there!'},
 {b:'I want to',w:'take up',a:'tennis next year.'},
 {b:'It\'s hard to',w:'resist',a:'chocolate cake.'},
 {b:'I\'m finally getting',w:'used to',a:'my new timetable.'},
 {b:'Study at your own',w:'pace',a:'.'},
 {b:'We need to find a',w:'solution',a:'to this problem.'}],
 words:[['give up','сдаваться; бросать'],['take up','начать заниматься чем-то'],['resist','удерживаться от'],['get used to','привыкать к'],['at your own pace','в своём темпе'],['a solution to a problem','решение проблемы']],
 ask:'What new hobby would you like to take up? What do you need for it?'},

{type:'right', title:'Отметьте только правильные предложения',
 items:[
 {s:'I\'m looking forward to seeing you.',ok:1},
 {s:'She is responsible of this project.',fix:'She is responsible for this project.'},
 {s:'This film is worth watching.',ok:1},
 {s:'It depends from the weather.',fix:'It depends on the weather.'},
 {s:'I listen music every day.',fix:'I listen to music every day.'},
 {s:'This book belongs to my sister.',ok:1},
 {s:'I keep to make the same mistake.',fix:'I keep making the same mistake. (keep doing)'},
 {s:'I managed to do everything in time.',ok:1}],
 words:[['be responsible for','отвечать за'],['depend on','зависеть от'],['listen to','слушать'],['belong to','принадлежать'],['keep doing','продолжать делать'],['in time','вовремя, успеть']],
 ask:'Finish the sentences: "I keep…", "It depends on…", "I\'m responsible for…"'},

{type:'talk', title:'Подслушанный разговор: день рождения',
 lines:[
 {s:'Amy',b:'What are you doing for your birthday?'},
 {s:'Jack',b:'I\'m having a party with a photobooth and a',w:'disco ball',a:'!'},
 {s:'Amy',b:'Sounds amazing! How many people are you going to',w:'invite',a:'?'},
 {s:'Jack',b:'I don\'t know yet.',w:'Approximately',a:'twenty.'},
 {s:'Amy',b:'Twenty? Won\'t your neighbours',w:'complain',a:'about the noise?'},
 {s:'Jack',b:'Good point. I\'ll talk to them in advance.'},
 {s:'Amy',b:'And what about the cake?'},
 {s:'Jack',b:'Chocolate, with whipped cream and',w:'sprinkles',a:'. You have to come!'}],
 words:[['disco ball','диско-шар'],['invite','приглашать'],['approximately','примерно'],['complain about','жаловаться на'],['neighbour','сосед'],['whipped cream','взбитые сливки'],['sprinkles','посыпка']],
 ask:'Describe your perfect birthday party.'},

{type:'fil', title:'Филворд: люди и чувства', key:'fil2',
 words:[['stranger','незнакомец'],['silence','тишина'],['argument','ссора, спор'],['relief','облегчение'],['crowd','толпа'],['polite','вежливый'],['passion','страсть, увлечение'],['grateful','благодарный']],
 clues:['a person you don\'t know','when there is no sound at all','an angry conversation between people','what you feel when a problem is over','a lot of people in one place','always saying "please" and "thank you"','something you love doing very much','wanting to say thank you for something'],
 ask:'What is your passion? When did it start?'},

{type:'build', title:'Соберите предложения: истории',
 items:[
 ['You','helped me','to make','my dream','come true.'],
 ['It','turned out','that','we lived','in the same street.'],
 ['I','took','an umbrella','just','in case.'],
 ['We','haven\'t seen','each other','for ages.'],
 ['I was running','to school','when I','bumped into','my teacher.'],
 ['She','came up','with','a great idea','for our project.']],
 words:[['make a dream come true','осуществить мечту'],['it turned out that','оказалось, что'],['just in case','на всякий случай'],['for ages','очень долго, сто лет'],['bump into','столкнуться с'],['come up with an idea','придумать идею']],
 ask:'Tell a short story. Start with: "It turned out that…"'},

{type:'listen', title:'Послушайте и впишите: здоровье',
 items:[
 {b:'I can\'t sing today: I have a',w:'sore throat',a:'.'},
 {b:'You should make an',w:'appointment',a:'with a doctor.'},
 {b:'I woke up with a',w:'stiff neck',a:'.'},
 {b:'You need a',w:'prescription',a:'to buy this medicine.'},
 {b:'I\'m so tired. I\'m going to take a',w:'nap',a:'.'},
 {b:'I think I\'ve caught a',w:'bug',a:'.'}],
 words:[['sore throat','больное горло'],['make an appointment','записаться на приём'],['stiff neck','затёкшая шея'],['prescription','рецепт на лекарство'],['take a nap','вздремнуть'],['catch a bug','подхватить вирус']],
 ask:'What do you usually do when you catch a bug?'},

{type:'cross', title:'Кроссворд: город, дом и не только', key:'cross2',
 words:[['pedestrian','пешеход'],['backpack','рюкзак'],['pillow','подушка'],['furniture','мебель (неисчисляемое)'],['disappear','исчезать'],['survive','выживать'],['torch','фонарик'],['bridge','мост'],['groceries','продукты'],['novel','роман (книга)']],
 ask:'Describe your neighbourhood. What do you like about it?'},

{type:'emoji', title:'Какое выражение загадано?',
 items:[
 {e:'🎂 🍒 👌',o:['the icing on the cake','food leftovers','a magic remedy'],a:0},
 {e:'👀 ❌ 🧠 ❌',o:['a sense of humour','out of sight, out of mind','a view of someone'],a:1},
 {e:'📖 🌀 😱',o:['an open-air party','a gas pedal','a plot twist'],a:2},
 {e:'🌙 📚 ☕ 🌅',o:['pull an all-nighter','take a nap','raise money'],a:0},
 {e:'🏙️ 💃 🕺',o:['get lazy','hit the town','fall off a bike'],a:1},
 {e:'💰 🤝 ❤️',o:['pay rent','save money','raise money for charity'],a:2}],
 words:[['the icing on the cake','вишенка на торте'],['out of sight, out of mind','с глаз долой, из сердца вон'],['plot twist','сюжетный поворот'],['pull an all-nighter','не спать всю ночь'],['hit the town','пойти развлекаться в город'],['raise money for charity','собирать деньги на благотворительность']],
 ask:'What was the best plot twist in a film, a series or a book you know?'},

{type:'talk', title:'Подслушанный разговор: зимняя прогулка',
 lines:[
 {s:'Eva',b:'Careful! The road is really',w:'slippery',a:'.'},
 {s:'Dan',b:'Thanks, I nearly fell. Look at those lights!'},
 {s:'Eva',b:'Beautiful! It\'s like a',w:'fairytale',a:'.'},
 {s:'Dan',b:'Shall we',w:'grab',a:'a hot chocolate?'},
 {s:'Eva',b:'Yes, please! I\'m freezing.'},
 {s:'Dan',b:'So, have you',w:'set',a:'any goals for next year?'},
 {s:'Eva',b:'Yes. I want to get my driving',w:'licence',a:'when I turn eighteen.'},
 {s:'Dan',b:'Cool! Then you can give me a',w:'lift',a:'to school!'}],
 words:[['slippery','скользкий'],['fairytale','сказка'],['grab a coffee','взять кофе на ходу'],['set a goal','поставить цель'],['driving licence','водительские права'],['turn eighteen','исполниться 18 лет'],['give sb a lift','подвезти кого-то']],
 ask:'What do you want to do when you turn eighteen?'},

{type:'text', title:'The best present',
 text:'My grandmother has an old typewriter. It is heavy, noisy and takes up half of her table, so last year we decided to give her a laptop for New Year. She said thank you, smiled and put it in a drawer. A month later I received a letter, a real one, from that old typewriter. "I appreciate your present," she wrote, "but I can do without it. This typewriter belonged to my father. What I really need is your letters." Since then, we have written to each other every month. It turned out that the most valuable present doesn\'t cost any money.',
 q:[{q:'Why didn\'t the grandmother use the laptop?',o:['Her old typewriter was important to her','The laptop was broken','She wanted a different present'],a:0},
    {q:'True or false? They write to each other regularly now.',o:['True','False'],a:0}],
 fill:{b:'The typewriter',w:'belonged',a:'to the grandmother\'s father.'},
 words:[['typewriter','печатная машинка'],['drawer','ящик (стола)'],['receive','получать'],['appreciate','ценить, быть благодарным'],['do without','обходиться без'],['belong to','принадлежать'],['valuable','ценный']],
 ask:'What is the most valuable present you have ever received?'},

{type:'post', title:'Восстановите пост', who:'Nika looks back', head:'My year in five sentences',
 text:'This year was an emotional {0}. I was anxious about exams, had an argument with my best friend and lost my favourite {1}. But there was a lot of {2} too! I took up drawing, met new people and learned to {3} small things. I don\'t {4} anything. Thank you, this year!',
 tags:'#mygoodyear #goodbye2026', likes:'3 154',
 gaps:[{o:['gas pedal','plug','roller coaster'],a:2},{o:['headphones','pond','century'],a:0},{o:['guilt','joy','ink'],a:1},{o:['complain','erase','appreciate'],a:2},{o:['regret','pour','extend'],a:0}],
 words:[['anxious about','тревожиться из-за'],['joy','радость'],['take up drawing','начать рисовать'],['appreciate','ценить'],['regret','жалеть, сожалеть']],
 ask:'Describe your year in five sentences. Use at least three words from the calendar.'},

{type:'listen', title:'Новогодний выпуск',
 items:[
 {b:'I hope all your dreams',w:'come true',a:'.'},
 {b:'May this year bring you a lot of',w:'joy',a:'.'},
 {b:'Set big',w:'goals',a:'and don\'t be afraid of mistakes.'},
 {b:'Be',w:'grateful',a:'for every small victory.'},
 {b:'Always be ready to',w:'explore',a:'new things.'},
 {b:'Remember: you can',w:'achieve',a:'a lot. Happy New Year!'}],
 words:[['come true','сбываться'],['joy','радость'],['set a goal','поставить цель'],['be grateful for','быть благодарным за'],['explore','исследовать, открывать новое'],['achieve','достигать']],
 ask:'Write three New Year wishes for your best friend. Use words from the calendar.'}
];
