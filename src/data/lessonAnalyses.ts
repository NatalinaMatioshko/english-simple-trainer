export type AnalysisPair = { left: string; right: string };

export type AnalysisSection = {
  title: string;
  text: string;
  bullets?: string[];
  pairs?: AnalysisPair[];
  pairHead?: AnalysisPair;
  /** Visual accent on cards / gap blocks */
  tone?: "ok" | "warn" | "tip";
  /** Short student quote or key phrase */
  quote?: string;
};

export type LessonAnalysis = {
  id: string;
  title: string;
  topic: string;
  lessonPath: string;
  lead: string;
  /** One-line teacher signal under the lead */
  signal?: string;
  /** Topic chips: what the lesson touched */
  covered?: string[];
  result: string[];
  strengths: AnalysisSection[];
  gaps: AnalysisSection[];
  corrections: AnalysisSection[];
  teacherGood: string[];
  teacherImprove: string[];
  nextGoal: string;
  nextGrammar: string[];
  nextFlow: { time: string; title: string; text: string }[];
  homework: string[];
  takeaway: string;
  resultHeading?: string;
  takeawayHeading?: string;
};

export const lessonAnalyses: LessonAnalysis[] = [
  {
    id: "36",
    title: "Present Simple · daily verbs",
    topic: "listening · retelling · picture · there is/are",
    lessonPath: "/lesson-36",
    lead:
      "Сильний урок за змістом: listening, retelling, Present Simple, to + verb, опис картинки і there is/are. Петро добре зловив аудіо й описав кухню, але тем було забагато на один раз — когнітивно важко.",
    result: [
      "зрозумів короткі діалоги про routine і частково переказав їх англійською;",
      "розрізнив професії, daily activities і hobbies;",
      "описав кімнату: there is/are, рахунок предметів, люди, одяг, зовнішність;",
      "використав at the table, in the kitchen, at the library;",
      "сам помітив слабкі місця: -s, прийменники, опис людей.",
    ],
    strengths: [
      {
        title: "Listening",
        text: "Близько «5 із 5» для його A1: ловить хто / про що / робота / дія / like / місце. Деталі ще губляться — для рівня це нормально. Gist важливіший за дослівне повторення.",
      },
      {
        title: "Retelling",
        text: "Вже будує розповідь, не окремі слова: He works in a bike shop. He fixes and sells bikes. She eats lunch with her friends. He studies at the library. Закінчення й порядок слів ще падають.",
      },
      {
        title: "Питання про мову",
        text: "Сам питає: why to teach / want to share / at vs to the library / a kitchen → the kitchen / many vs much / glasses / quarter past. Пояснення давати, але дозувати.",
      },
      {
        title: "Picture description",
        text: "Пішов правильним шляхом: сцена → люди → предмети → місце → одяг → дія. I see a kitchen. There are two people. There is a fridge. She sits at the table. She wears glasses.",
      },
    ],
    gaps: [
      {
        title: "He/she/it + -s",
        text: "Знає правило, але автоматизму немає: He ask → asks, He sell → sells, She go → goes, He fix → fixes. Не пояснювати знову — 3–5 хв drill майже на кожному уроці.",
        pairHead: { left: "I", right: "He / She" },
        pairs: [
          { left: "I work", right: "He works" },
          { left: "I play", right: "She plays" },
          { left: "I fix bikes", right: "He fixes bikes" },
          { left: "I go to school", right: "She goes to school" },
          { left: "I study", right: "He studies" },
        ],
      },
      {
        title: "In / on / at / to",
        text: "Сам назвав головною проблемою. Тренувати chunks і контрастні пари, не «переклад прийменника». go to the library = рух; study at the library = дія там; in the kitchen = всередині; at the table = за столом; on the table = на поверхні.",
        pairHead: { left: "Chunk", right: "Значення" },
        pairs: [
          { left: "at home / at work / at school", right: "удома / на роботі / у школі" },
          { left: "at the library / at the table", right: "у бібліотеці / за столом" },
          { left: "in the kitchen / in the cupboard", right: "у кухні / у шафці" },
          { left: "on the table / on the wall", right: "на столі / на стіні" },
          { left: "go to work / school / bed", right: "іти на роботу / до школи / спати" },
        ],
      },
      {
        title: "To + verb vs -ing",
        text: "На уроці змішались різні «to / -ing». Розвести по уроках, не складати в одну купу.",
        bullets: [
          "Present Continuous: I am reading now.",
          "like/love + -ing: I like reading.",
          "want + to + verb: I want to read.",
          "go to + place: I go to school.",
        ],
      },
    ],
    corrections: [
      {
        title: "To не «робить слово дієсловом»",
        text: "eat уже дієслово. to eat — infinitive. I eat — Present Simple. I want to eat — want + to + verb. Не правило «що робити = to», а готові моделі.",
      },
      {
        title: "play без to — не іменник «гра»",
        text: "I play games — дієслово. a play — п’єса. game — гра. Для Петра зараз: game / play / to play. Тему не розширювати.",
      },
      {
        title: "I go to eat / I go to bed",
        text: "I go to eat без місця звучить неприродно. Краще: I go to the kitchen to eat. I have breakfast. Chunk: I go to bed at 11. (лягти) vs I go to sleep at 11. (заснути).",
      },
    ],
    teacherGood: [
      "Живий тон: жарти, ранок, кава; учень сам назвав, що хоче тренувати (-s, picture, in/on/at/to, час, adjectives).",
      "Багато типів практики: warm-up, gist/detail listening, retelling, noticing, vocab, picture, time, speaking, reflection.",
      "Граматика з контексту аудіо, професій, кухні й звичок учня — не ізольована теорія.",
      "Конкретна похвала: зрозумів аудіо, описав людей і кімнату, назвав час, ужив Present Simple.",
    ],
    teacherImprove: [
      "Звузити урок. Це був матеріал на два: 36A listening + Present Simple + -s + retell; 36B picture + there is/are + prepositions + clothes + time.",
      "Не розбирати I want you to do this / Complex Object на A1 — лише як цікавий приклад, без очікування засвоєння.",
      "У retelling дати 30–60 сек договорити, потім 2–3 помилки: he asks, she goes, he fixes bikes.",
      "Зафіксувати 5 кроків опису: In the picture I can see… → There is/are… → The people are… → They are wearing… → The objects are in/on/at…",
    ],
    nextGoal: "Describe people and pictures accurately.",
    nextGrammar: [
      "he/she/it + -s",
      "in / on / at",
      "there is / there are",
      "has got / wears",
      "прості прикметники",
      "8–10 предметів",
    ],
    nextFlow: [
      {
        time: "5 хв",
        title: "Warm-up",
        text: "I work — he works. I play — she plays. I go — he goes. I fix — she fixes. I study — he studies.",
      },
      {
        time: "8 хв",
        title: "Prepositions",
        text: "Тільки chunks: in the kitchen, on the table, at the table, at work, at home, go to work, go to the library.",
      },
      {
        time: "7 хв",
        title: "Model",
        text: "In the picture, I can see a kitchen. There are two people at the table. There is a fridge near the window. The woman has fair hair and wears glasses. The man wears a tie.",
      },
      {
        time: "10 хв",
        title: "Controlled speaking",
        text: "Інша картинка + шаблон: I can see… There is/are… has… wears… sits/stands… is in/on/at…",
      },
      {
        time: "10 хв",
        title: "Listening",
        text: "Коротке аудіо. Лише 4 речі: name, job, place, one habit.",
      },
      {
        time: "5 хв",
        title: "Reflection",
        text: "What was easy? What was difficult? What do you want to practise next time?",
      },
    ],
    homework: [
      "Одна картинка → 6–8 речень за шаблоном.",
      "Підкреслити he/she/it з -s і прийменники in/on/at.",
      "Voice message 30–45 сек з описом.",
    ],
    takeaway:
      "Петро вже розуміє контекст на слух і хоче пояснити, що почув. Далі потрібна автоматизація, не нові великі правила. Залишити listening + speaking + персоналізацію, але наступні уроки робити вужчими, щоб не тримати в голові Present Simple, infinitive, there is/are, articles, prepositions, appearance і time одночасно.",
  },
  {
    id: "39",
    title: "Have you got it?",
    topic: "have / has got · travel · short answers · possessives",
    lessonPath: "/lesson-39",
    lead:
      "Урок 39 був корисним і достатньо розмовним: ви повторили have got, питання та короткі відповіді, лексику для подорожей, possessive ’s і зв’язок між граматикою та професійним контекстом барбера. Але урок місцями розпадався на багато мікротем, тому Петро почав втрачати опору — особливо в have got, has got, артиклях і possessives.",
    result: [
      "головна тема have got / has got підібрана вдало: зовнішність, family, речі в сумці, подорож, предмети в роботі, питання про наявність;",
      "працював із моделями: I’ve got…, She’s got…, Have you got…?, Yes, I have / No, I haven’t, Has he got…?, What have you got in your bag?;",
      "це саме той функціональний рівень, який потрібен йому зараз.",
    ],
    strengths: [
      {
        title: "Базове значення have got",
        text: "Одразу згадав, що have got = «У мене є». Розуміє використання для зовнішності, сім’ї, речей, сумки, подорожі. Приклади: I’ve got green eyes and brown curly hair. I’ve got a mother. I’ve got a job. Sam has got a passport / a phone / money / tickets. Хороший фундамент.",
      },
      {
        title: "Питання Have you got…?",
        text: "Впізнав структуру з аудіо: Have you got your passport / camera / tickets? Has it got a restaurant? Поступово почав розуміти короткі відповіді: Yes, I have. No, I haven’t. Yes, he has. No, she hasn’t. Короткі відповіді — одна з найкращих вправ на автоматизацію have/has.",
      },
      {
        title: "Лексика для подорожей",
        text: "Практична: bottle of water, camera, coat, credit card, food, money, passport, phone, sunglasses, tickets, bag. Добре для speaking — може уявити себе в поїздці, а не лише механічно називати предмети.",
      },
      {
        title: "Просить більше питань",
        text: "Сам сказав, що хоче більше питань, перемішаних завдань, менш передбачуваної домашки й практики без очевидних підказок. Хороший знак: уже не хоче лише «впізнати» відповідь, а перевірити, чи може сам обрати структуру.",
      },
    ],
    gaps: [
      {
        title: "Have got, have і got змішуються",
        text: "Казав: Yes, I have ticket. Yes, I got phone. I got a water. I got a client’s hair. Структура ще не закріпилась як цілісний блок. На уроці не давати поруч I have / I have got / I’ve got / I got / I take / I will take / I would take — для A1 це легко змішується.",
        pairHead: { left: "Значення", right: "Форма" },
        pairs: [
          {
            left: "У мене є",
            right: "I have got a ticket. / I’ve got a ticket.",
          },
          { left: "Чи в тебе є?", right: "Have you got a ticket?" },
          { left: "Так (I)", right: "Yes, I have." },
          { left: "Ні (I)", right: "No, I haven’t." },
          {
            left: "У нього є",
            right: "He has got a ticket. / He’s got a ticket.",
          },
          { left: "Чи в нього є?", right: "Has he got a ticket?" },
          { left: "Так (he)", right: "Yes, he has." },
          { left: "Ні (he)", right: "No, he hasn’t." },
        ],
      },
      {
        title: "I got ≠ I’ve got",
        text: "I’ve got a phone. = У мене є телефон. I got a phone. = Я отримав / купив телефон у минулому. На Have you got a phone? не можна Yes, I got a phone. Краще: Yes, I have. / Yes, I’ve got a phone. Зробити окремою короткою вправою на наступному уроці.",
      },
      {
        title: "Would, will і Present Simple в одному блоці",
        text: "У travel speaking з’явились I would take / I will take / I take — усі можуть бути правильними, але означають різне. Для A1 не вводити умовність через would. Простіше: For a trip, I take a passport, money and my phone. або I need a passport, money and tickets.",
        pairHead: { left: "Форма", right: "Значення" },
        pairs: [
          {
            left: "I take a passport on trips.",
            right: "Я зазвичай беру паспорт у поїздки",
          },
          { left: "I will take a passport.", right: "Я візьму паспорт" },
          { left: "I would take a passport.", right: "Я б взяв паспорт" },
        ],
      },
      {
        title: "Have got не означає «взяти»",
        text: "Учень інтерпретував Have you got your ticket? як «Ти взяв квиток?». У контексті подорожі українською так іноді перекладають, але граматично: «У тебе є квиток із собою?» Розрізнити: Have you got…? / Did you take…? / Did you buy…? Для A1 один переклад: Have you got your ticket? = «Квиток із собою є?»",
      },
    ],
    corrections: [
      {
        title: "Hair — незлічуваний іменник",
        text: "Не тому що «множина», а тому що hair — маса волосся (як water). I’ve got brown hair. She has got long hair. I am cutting a client’s hair. Але: There is a hair on my shirt. I found two hairs on the table. — окремі волосини.",
      },
      {
        title: "A job vs a favourite job",
        text: "I have got a favourite job. граматично можливо, але неприродно. Краще: I have got a job. / I like my job. / I love my job. Мрія: My dream job is a barber.",
      },
      {
        title: "I have got a mother",
        text: "Граматично правильно, але в розмові звучить дивно. Краще: My mother’s name is… I have got one brother. I haven’t got any children. My mother is retired.",
      },
      {
        title: "Money і bottle of water",
        text: "Money — незлічуване: I have got money. I haven’t got any money. Have you got any money? Не a water, а a bottle of water (окрім замовлення напою в кафе).",
      },
      {
        title: "Possessive ’s — три моделі",
        text: "У блоці your sister / your sister’s camera / my mom’s cup учню стало складно через неоднозначні формулювання. Розділити: (1) possessive adjective — your sister; (2) possessive ’s — your sister’s camera; (3) question about possession — Has your sister got a camera? У родинному контексті природніше my/your/his/her sister.",
      },
    ],
    teacherGood: [
      "Почала з реальних помилок: написав → розібрали → зрозумів → повторив. Повернулась до I am cutting a client’s hair now і How many clients do you see every day? — професійно значущі речення.",
      "Listening у коротких блоках: passport, money, camera, phone, tickets — коротке, з повторюваною структурою, прогнозованою темою, простими питаннями й короткими відповідями.",
      "Багато speaking prompts і travel role-play: Have you got your passport / tickets / money / a bottle of water? What have you got in your bag?",
    ],
    teacherImprove: [
      "Не змішувати всі форми have на одному уроці. Обрати одну модель Have got = have і працювати лише з I’ve got… / Have you got…? / Yes, I have / No, I haven’t / Has he got…? Не додавати I got / I take / I will take / I would take / I want to take на тому самому занятті.",
      "Скоротити pronunciation focus: порівняння BE/AmE beard/girl/got цікаве, але відтягує фокус. Максимум два chunks: Have you got…? Yes, I have. / I’ve got… a bottle of water.",
      "Давати менш неоднозначні word-order tasks: you / got / a / ticket → Have you got a ticket? your sister / got / a / camera → Has your sister got a camera? what / you / got / in / your bag → What have you got in your bag?",
    ],
    nextGoal: "Have got consolidation — не нова граматика, а коротка автоматизація.",
    nextGrammar: [
      "I’ve got… / I haven’t got…",
      "Have you got…?",
      "Yes, I have / No, I haven’t",
      "Has he/she got…?",
      "Yes, he has / No, she hasn’t",
      "What have you got in your bag?",
    ],
    nextFlow: [
      {
        time: "5 хв",
        title: "Quick review",
        text: "I’ve got… / I haven’t got…",
      },
      {
        time: "10 хв",
        title: "Have you got…?",
        text: "Короткі відповіді: Yes, I have / No, I haven’t.",
      },
      {
        time: "10 хв",
        title: "Has he/she got…?",
        text: "Yes, he has / No, she hasn’t.",
      },
      {
        time: "10 хв",
        title: "What have you got in your bag?",
        text: "Учень говорить 4–5 речень. Обмежений словник: passport, phone, ticket, money, camera, bag, bottle of water, sunglasses.",
      },
      {
        time: "10 хв",
        title: "Travel role-play",
        text: "Airport / train station check.",
      },
      {
        time: "5 хв",
        title: "Exit check",
        text: "Без підказок: 4 твердження, 2 питання, 2 короткі відповіді.",
      },
    ],
    homework: [
      "8 слів: passport, phone, ticket, money, camera, bag, bottle of water, sunglasses.",
      "Написати 6–8 речень: I’ve got… / I haven’t got…",
      "3 питання Have you got…? і відповіді Yes, I have / No, I haven’t.",
      "Voice message 30–45 сек: What have you got in your bag?",
    ],
    takeaway:
      "Урок 39 мав хорошу основу й практичну тему. Учень уже розуміє, що have got — це «мати», може впізнати питання в аудіо і починає відповідати короткими формами. Але зараз йому потрібна не нова граматика, а багато коротких повторів однієї моделі: I’ve got… / I haven’t got… / Have you got…? / Yes, I have / No, I haven’t / Has he got…? / Yes, he has / No, he hasn’t. Якщо ця система стане автоматичною, він значно впевненіше описуватиме себе, сім’ю, зовнішність, речі, сумку, роботу й поїздки.",
  },
  {
    id: "40",
    title: "Dos and don'ts",
    topic: "articles · possessive ’s · imperatives · London · corrections",
    lessonPath: "/lesson-40",
    lead:
      "Урок 40 був корисним як урок корекції та закріплення, особливо для артиклів, possessive ’s, Present Simple/Continuous і базових imperatives. Учень добре працював із виправленням помилок і почав чіткіше розрізняти a client / the client / my client, але урок вийшов перевантаженим через різку зміну тем: corrections → article practice → imperatives → London reading → pronunciation → travel advice → професійні фрази.",
    result: [
      "почав усвідомлювати різницю: I’m cutting hair / a client’s hair / my client’s hair / the client’s hair;",
      "сам попросив більше вправ на a/an/the, де спочатку з’являється новий предмет, а далі він стає конкретним — правильний наступний крок;",
      "добре працював із error correction і почав співвідносити правило зі своїм письмом.",
    ],
    strengths: [
      {
        title: "Error correction",
        text: "Знаходив або приймав виправлення: I have got (не I hve got); She is a colourist; My friends’ names are Anna and Mykola; I love reading; I am from Sevastopol; assistant; I am a barber; They are working now; She sometimes drinks water; We are sitting now. Уже не лише слухає пояснення, а співвідносить правило з письмом.",
      },
      {
        title: "Логіка множини + possessive",
        text: "Розібрали My friends’ names are Anna and Mykola: friends — двоє; апостроф після s — імена належать багатьом; names — множина, бо два імені. Гарна інтеграція plural + possessive apostrophe + noun agreement.",
      },
      {
        title: "Have / has",
        text: "Згадав базову систему: I/you/we/they have; he/she/it has. Важливий місток від have got (урок 39) до базового have/has.",
      },
      {
        title: "Imperatives · London",
        text: "Практичні моделі: Visit the British Museum. Don’t take taxis. Go to Greenwich. Take photos. Try Indian food. Drink English tea. See a show. Take a coat. Base verb без you; негатив — don’t + base verb. Короткі ready-made chunks для travel English.",
      },
      {
        title: "Пам’ять на загальний зміст",
        text: "Повернувшись до порад для Лідії в Лондоні, згадав частину: Don’t take taxis. Go to Greenwich. Take photos. Try Indian food. Drink English tea. See a show. Тримав логіку: Lydia → London work trip → friends give travel advice.",
      },
    ],
    gaps: [
      {
        title: "Артиклі: правило знає, контекст ще ні",
        text: "Знає формулу: a/an — нове; the — конкретне; my/his/her — чий. Але важко автоматично в a client’s / my client’s / the client’s hair. Не давати десятки пояснень — одна модель за раз. Злічуваний іменник в однині не стоїть сам: потрібні a/an, the, my, his, this тощо.",
        bullets: [
          "I have a client. The client is waiting.",
          "I am cutting the client’s hair.",
          "My client has brown hair. I am cutting my client’s hair.",
          "I see a door. The door is green. / I have a phone. The phone is new.",
        ],
      },
      {
        title: "I’m living — відтінок тимчасовості",
        text: "I am living in a small town now — не помилка. Present Continuous із live можливий для тимчасової ситуації: I’m living with my sister this month. Але постійний факт природніше: I live in Sofiivska Borshchahivka. Не казати, що I’m living «не зовсім нормально» — нормально, але означає «around now».",
      },
      {
        title: "Hair знову неточно",
        text: "Hair — незлічуване, коли про волосся загалом: She has brown hair. I cut hair. A hair / two hairs — окремі волосини: There is a hair on the table. Не пов’язувати відсутність артикля з множиною — учень уже плутається в singular/plural.",
      },
      {
        title: "Work trip → business trip",
        text: "I have a work trip to London next week. зрозуміло, але природніше: I have a business trip to London next week. або I’m going to London for work next week.",
      },
      {
        title: "Pronunciation забрав забагато часу",
        text: "Багато повернень до really, taxi/taxis, there/they’re, very, museum, Greenwich, good, show, coat. Вимова конкурувала з головною метою. На одному уроці 2–3 targets, наприклад: Greenwich, museum, taxis. Решту прийняти як достатньо зрозуміле.",
      },
    ],
    corrections: [
      {
        title: "a / the / my client’s hair",
        text: "I’m cutting hair — загальна професійна дія. …a client’s hair — якогось одного клієнта. …my client’s hair — мого клієнта. …the client’s hair — того конкретного, про якого вже говоримо або якого обоє бачимо.",
      },
      {
        title: "✅ / ⚠️ / ❌ замість змішаних сигналів",
        text: "I’m living… — ✅ correct, але ⚠️ інший відтінок (тимчасовість). I have a favourite job — ⚠️ можливо, але неприродно. I work in a barbershop — ✅; at a barbershop часто природніше. Are clients friendly? — ✅; Are your clients friendly? точніше. Три позначки: Correct / Correct but different meaning or less natural / Incorrect.",
      },
      {
        title: "Imperatives — одна схема",
        text: "Пояснення розсіялося між вимовою, London vocab і перекладом. Потрібна одна таблиця: Visit the museum. / Don’t visit the museum. Take photos. / Don’t take photos. Imperative = base form без you; негатив = don’t + verb.",
        pairHead: { left: "Позитивна порада", right: "Негативна" },
        pairs: [
          { left: "Visit the museum.", right: "Don’t visit the museum." },
          { left: "Take photos.", right: "Don’t take photos." },
          { left: "Try Indian food.", right: "Don’t try it." },
          { left: "Drink tea.", right: "Don’t drink coffee." },
          { left: "Go to Greenwich.", right: "Don’t go to Oxford Street." },
        ],
      },
    ],
    teacherGood: [
      "Системно повернулась до помилок учня: Time to Fix It — помилки не «караються», а стають точками росту. Змусила побачити іменник, артикль, множину, possessive, Present Continuous, base form.",
      "Конкретний професійний контекст барбера: I cut hair. I am cutting a client’s hair. I work at a barbershop. I never work at a barbershop on Sundays. How many clients do you see every day? My clients are often funny.",
      "London text об’єднав city vocab, directions, imperatives, travel, adjectives, reading in chunks і speaking advice про Kyiv / Sofiivska Borshchahivka.",
      "Підтримувала, коли помилявся: можна пробувати й питати, не чекати «ідеальної» відповіді. Петро часто каже «не знаю» / «не можу» — йому потрібна ця безпечна атмосфера.",
    ],
    teacherImprove: [
      "Не перетворювати пояснення на довге «розмусолювання». Учень сам просив більше практики («Треба більш практики», «Можеш мені зробити пару речень?»). Після a client → the client → my client — одразу 5 коротких речень, потім підстановка client→friend, hair→beard, phone→camera.",
      "Чіткіше розділяти «правильно» і «природніше» позначками ✅ / ⚠️ / ❌, щоб він не думав, що все не-найкраще = неправильне.",
      "Imperatives подати як одну просту схему (позитив / don’t), не розсіювати між вимовою й London vocab.",
      "Не відволікатися на складні нюанси в момент втоми (the opera, capital letters, underground vs subway, uncountable, конкретний vs неконкретний barbershop). Завершити простим outcome: Give me three recommendations for Kyiv.",
    ],
    nextGoal:
      "Article + possessive practice — автоматично відрізняти a / the / my client і a/my/the client’s hair.",
    nextGrammar: [
      "a client → the client",
      "my / his / her",
      "possessive ’s",
      "a client’s / my client’s / the client’s hair",
    ],
    nextFlow: [
      {
        time: "8 хв",
        title: "Block 1: a → the",
        text: "I see a client. The client is waiting. The client has brown hair.",
      },
      {
        time: "8 хв",
        title: "Block 2: my / his / her",
        text: "My client is waiting. His hair is short. Her hair is long.",
      },
      {
        time: "10 хв",
        title: "Block 3: possessive ’s",
        text: "The client’s hair is short. My friend’s phone is new. My teacher’s bag is black. Лексика: client, hair, beard, phone, bag, ticket, friend, teacher.",
      },
      {
        time: "10 хв",
        title: "Block 4: speaking",
        text: "I have a client now. The client is sitting in the chair. I am cutting my client’s hair.",
      },
      {
        time: "5 хв",
        title: "Substitution drill",
        text: "Підставити: client → friend; hair → beard; client → sister; phone → camera.",
      },
    ],
    homework: [
      "6–8 слів: client, hair, beard, phone, bag, ticket, friend, teacher.",
      "Написати 8 речень: a → the → my / his / her.",
      "3 речення з possessive ’s: The client’s… / My friend’s… / My teacher’s…",
      "Voice message 30–45 сек: I have a client now… I am cutting my client’s hair.",
    ],
    takeaway:
      "Урок 40 добре виконав роль корекційного: учень повторив багато важливих помилок і почав бачити логіку артиклів та приналежності. Найсильніші частини — професійні фрази барбера, London imperatives і робота з already-made mistakes. Головне змінити далі: після короткого пояснення — більше швидких однотипних прикладів. Він уже не потребує ще десяти пояснень a/the; йому потрібно 15 коротких речень, де він сам вибере форму й одразу почує, чому вона правильна.",
  },
  {
    id: "41",
    title: "What's the time?",
    topic: "tell the time · days · schedules · listening · Present Simple",
    lessonPath: "/lesson-41",
    lead:
      "Урок 41 був корисним як повторення часу, днів тижня, Present Simple та розуміння коротких listening dialogues. Учень добре впорався з логікою розкладу й поступово став точніше використовувати works / doesn’t work / has, але наприкінці уроку тема змішалася з непройденими структурами на кшталт ask if / verb-ing after about, через що він закономірно заплутався.",
    result: [
      "повторив, як називати час: o’clock, past, to, half past, quarter past, quarter to;",
      "повторив What time is it? і почав розрізняти What time is it? / What time does the train leave? / What time does the lesson start/end?;",
      "повторив дні тижня; закріпив on Monday, in the morning, at night, at the weekend; краще зрозумів Monday to Friday;",
      "потренував Present Simple через work schedules; помітив has у She has history class on Wednesday;",
      "впізнавав основну інформацію у listening. Це хороший урок на закріплення A1-бази.",
    ],
    strengths: [
      {
        title: "Базова логіка часу",
        text: "Може впізнати або побудувати: It’s five past ten. It’s quarter past four. It’s half past eleven. It’s quarter to five. It’s five to five. It’s ten to seven. It’s three p.m. Розуміє орієнтири на годиннику: 12 → o’clock; 3 → quarter past; 6 → half past; 9 → quarter to. Це базова A1-система для називання часу.",
      },
      {
        title: "«Котра година?» vs «о котрій?»",
        text: "Важливий результат: What time is it? → It’s seven forty-five. What time does the train leave? → It leaves at 7:45. What time does the lesson start/end? → It starts/ends at…. Почув різницю: It’s 7:45 (поточний час) vs It’s at 7:45 (коли відбувається щось конкретне).",
      },
      {
        title: "Дні тижня",
        text: "Повторив Monday–Sunday, weekdays, the weekend. Почав використовувати on Monday / on Tuesday / on Fridays / at the weekend / Monday to Friday. Добре помітив у listening I work Monday to Friday і зрозумів: «з понеділка по п’ятницю».",
      },
      {
        title: "Третя особа в контексті",
        text: "Сильний момент: She doesn’t work on Wednesday. She sometimes works on Saturday. The woman has history class on Wednesday. Почув і відтворив doesn’t work / works / has — увага до -s зміцнюється.",
      },
      {
        title: "Listening gist",
        text: "Не завжди пам’ятав усі слова, але витягував головне: хто коли працює / навчається; хто грає в soccer; коли вихідний; чому не вчиться в неділю; що означає Monday to Friday. Добра ознака росту comprehension.",
      },
    ],
    gaps: [
      {
        title: "Час треба автоматизувати",
        text: "Знає елементи past / to / half past / quarter to, але в момент відповіді плутає порядок (11 half, ten seven…). Не додаткові пояснення — короткі швидкі drills від цифр до одного spoken variant.",
        pairHead: { left: "Цифри", right: "Сказати" },
        pairs: [
          { left: "6:15", right: "quarter past six" },
          { left: "6:30", right: "half past six" },
          { left: "6:45", right: "quarter to seven" },
          { left: "6:50", right: "ten to seven" },
        ],
      },
      {
        title: "On / in / at нестабільні",
        text: "Плутав at Tuesday, at the morning, on the morning, at weekend, on weekend. Одна стабільна таблиця + BrE at the weekend (AmE: on the weekend).",
        pairHead: { left: "Коли?", right: "Прийменник · приклад" },
        pairs: [
          { left: "День тижня", right: "on · on Monday" },
          { left: "Частина дня", right: "in · in the morning" },
          { left: "Ніч", right: "at · at night" },
          { left: "Точний час", right: "at · at 7:30" },
          { left: "Weekend (BrE)", right: "at the weekend" },
          { left: "Weekend (AmE)", right: "on the weekend" },
        ],
      },
      {
        title: "My week starts vs I work",
        text: "Намагався сказати щось на кшталт My week start at Tuesday. Розвести три моделі й питання.",
        pairHead: { left: "Питання", right: "Відповідь" },
        pairs: [
          {
            left: "When does your week start?",
            right: "My week starts on Tuesday.",
          },
          {
            left: "What days do you work?",
            right: "I work Tuesday to Thursday.",
          },
          {
            left: "When are your days off?",
            right: "My days off are Monday and Friday.",
          },
          {
            left: "When don’t you work?",
            right: "I don’t work on Mondays and Fridays.",
          },
        ],
        bullets: [
          "My week starts on Tuesday.",
          "I work from Tuesday to Thursday.",
          "I work on Tuesday and Thursday.",
          "My days off are Monday and Friday.",
        ],
      },
      {
        title: "Reported speech / -ing наприкінці",
        text: "З’явилось: He asks when she plays soccer. He asks if they can play soccer together at the weekend. He asks about playing soccer together. Це вже reported questions, if, can, gerund after about — для A1 занадто великий стрибок. Петро сказав «Незрозуміло» / «Треба більше домашки» / просив практику play / -ing. Це не провал простого правила — зіткнувся з темою, яку системно ще не проходили.",
      },
    ],
    corrections: [
      {
        title: "What time is our train?",
        text: "Фраза можлива в розмовній англійській, але для учня краще точніші моделі: What time is the train? What time does the train leave? What time does the train arrive? Для A1 найкраще: What time does the train leave? — It leaves at 7:45.",
      },
      {
        title: "the end vs the lesson ends",
        text: "Добре розвели іменник the end і дієслово the lesson ends. Але твердження «якщо немає артикля — автоматично дієслово» неточне: water / people / books / work залежать від ролі в реченні. Краще: артикль часто показує злічуваний іменник в однині; відсутність артикля ≠ автоматично дієслово — дивись роль слова.",
      },
      {
        title: "at the weekend",
        text: "Правильно дали BrE at the weekend. Корисно одразу сказати: on the weekend — AmE. Обидва зрозумілі; активним лишаємо at the weekend.",
      },
      {
        title: "on Saturday morning",
        text: "Правильно: She studies on Saturday morning — on, бо конкретний день + частина дня (on Tuesday afternoon / on Friday evening). Але: in the morning / in the evening / at night. Хороший матеріал для короткої практики наступного разу.",
      },
    ],
    teacherGood: [
      "Почала з уже знайомої теми: після articles / have got / possessives повернення до часу й days of the week дало відчуття «я вже щось знаю».",
      "Багато listening: короткі тематичні діалоги (work / study / sports schedule, days off, weekend) — Петро краще ловить мову в живому контексті, ніж у чистій таблиці.",
      "Конкретна похвала за doesn’t work / works / has — підкріплює, що він реально просувається.",
      "Адаптувала запити учня (змішана домашка, -ing, складніші речення): не кинулась у нову тему посеред уроку, але зафіксувала інтерес і 15–20 хв наступного разу.",
    ],
    teacherImprove: [
      "Менше фонетичних зупинок у середині meaning task (Tuesday, Saturday, really, taxi/taxis, there/they’re, Greenwich, together). Спочатку зміст → короткий правильний paraphrase → наприкінці 2–3 слова на вимову.",
      "Не розбирати непройдену граматику без рамки. Достатньо: «Це складніша конструкція. Сьогодні не запам’ятовуємо — лише розуміємо зміст: він питає, чи можуть вони грати разом.»",
      "На початку озвучувати один main topic: Today we have one main topic: time and schedules. Reported speech у аудіо — тільки gist, не окрема граматика.",
    ],
    nextGoal:
      "Days + time + routine speaking — без нової складної граматики. Коли працює / не працює / вихідні; о котрій починає й закінчує; що робить вранці / вдень / увечері.",
    nextGrammar: [
      "I work from… to… / on…",
      "I don’t work on…",
      "My days off are…",
      "I start / finish work at…",
      "on Thursday evening · at the weekend",
    ],
    nextFlow: [
      {
        time: "5 хв",
        title: "Warm-up · clock drills",
        text: "6:15 / 6:30 / 6:45 / 6:50 → quarter past / half past / quarter to / ten to.",
      },
      {
        time: "10 хв",
        title: "My schedule",
        text: "I work from Tuesday to Thursday. I work on Saturday and Sunday. I don’t work on Mondays and Fridays. My days off are Monday and Friday.",
      },
      {
        time: "10 хв",
        title: "Start / finish",
        text: "I start work at 10 a.m. I finish work at 8 p.m. I study English on Thursday evening. I play games at the weekend.",
      },
      {
        time: "10 хв",
        title: "Mini-dialogue",
        text: "What days do you work? When are your days off? What time do you start work? What do you do at the weekend?",
      },
      {
        time: "5 хв",
        title: "Exit check",
        text: "4 речення про свій тиждень без підказок + 2 питання What time…?",
      },
    ],
    homework: [
      "12 змішаних UA→EN речень без підказок:",
      "1. Я працюю з понеділка по п’ятницю.",
      "2. Я не працюю в неділю.",
      "3. Мої вихідні — понеділок і п’ятниця.",
      "4. Я починаю роботу о десятій.",
      "5. Я закінчую роботу о восьмій вечора.",
      "6. Я граю у відеоігри на вихідних.",
      "7. Вона навчається в суботу вранці.",
      "8. Він працює вночі.",
      "9. Ми зустрічаємося у вівторок увечері.",
      "10. О котрій починається урок?",
      "11. Урок починається о шостій п’ятнадцять.",
      "12. О котрій закінчується потяг? (учень має помітити й виправити на leave / arrive)",
    ],
    takeaway:
      "Урок 41 дав хороший результат у темах time, days, schedules і listening. Петро вже краще використовує works / doesn’t work, has, on Monday, in the morning, at night, at the weekend, Monday to Friday, starts / ends at…. Найбільший ризик — наприкінці зайшли в reported speech і -ing after prepositions раніше, ніж він готовий. Наступний урок краще використати для автоматизації вже зрозумілого: час + розклад + дні тижня + рутина.",
  },
  {
    id: "42",
    title: "My week · A long journey",
    topic: "routine · days · on/in/at · transport · listening",
    lessonPath: "/lesson-42",
    lead:
      "Урок 42 був корисним як системне повторення, але вийшов ширшим за план: час, daily routine, days, prepositions of time, reading, transport і homework. Петро добре розуміє Present Simple, але його запит зараз — не ще один великий review, а коротка автоматизація слабких місць і поступовий перехід до Past Simple.",
    signal:
      "Наприкінці він прямо сказав, що очікував Past Simple. Повторення потрібне — але компактніше, з чітким кроком у нову тему.",
    covered: [
      "telling the time",
      "o’clock · past · to · half · quarter",
      "morning · afternoon · evening · night · midnight",
      "daily routine",
      "Present Simple · he/she/it + -s",
      "days of the week",
      "on Monday · in the morning · at night · at the weekend",
      "Monday to Friday · days off",
      "Mari’s week reading",
      "short answers with are",
      "word stress",
      "go to work · walk home · cycle · drive · leave · arrive",
    ],
    result: [
      "повторив час, routine, days, on/in/at, робочий графік і транспортні chunks;",
      "сам почав помічати works / doesn’t work / has у listening;",
      "зрозумів Monday to Friday = з понеділка по п’ятницю;",
      "склав кілька справжніх речень про свій тиждень і шлях на роботу;",
      "сам назвав слабкі місця: at work / to work / go home / at school — конкретні блоки, не «все складно».",
    ],
    strengths: [
      {
        title: "Час · базова логіка",
        tone: "ok",
        text: "Упізнає й частково називає half past, quarter past / to, five to, ten to, twelve o’clock, midnight. Швидка відповідь ще плутається, але логіку «до / після» вже чує — і сам помічає, коли відповідь нелогічна (наприклад half past eleven ↔ 11:30).",
        bullets: [
          "half past seven",
          "quarter past… / quarter to…",
          "five to five · ten to seven",
          "twelve o’clock · midnight",
        ],
      },
      {
        title: "Listening · Present Simple -s",
        tone: "ok",
        quote:
          "She doesn’t work on Wednesday. · She sometimes works on Saturday. · The woman has history class on Wednesday.",
        text: "Почув doesn’t work / works / has і зрозумів, що в третій особі форми інші. Правило he/she/it + -s починає переходити зі свідомого знання в listening recognition.",
      },
      {
        title: "Monday to Friday",
        tone: "ok",
        text: "Спочатку сприйняв як «лише Monday and Friday». Після пояснення закріпив: Monday to Friday = з понеділка по п’ятницю — ключова конструкція для графіка.",
        bullets: [
          "I work Monday to Friday.",
          "I study from Tuesday to Thursday.",
          "My week starts on Tuesday and ends on Sunday.",
        ],
      },
      {
        title: "Самостійні речення",
        tone: "ok",
        text: "Уже комбінує знайомі слова, а не лише повторює готову фразу.",
        bullets: [
          "I study English on Mondays.",
          "On Tuesday, I go to university.",
          "I get up late on Saturdays.",
          "On Sundays, I watch TV.",
          "I work in a bookshop. · I go to work. · I walk home.",
          "I drive to my parents’ house.",
        ],
      },
      {
        title: "Самооцінка",
        tone: "tip",
        quote: "at work · to work · go home · at school · місця й напрямки",
        text: "Сам сформулював потребу: плутається в місцях і напрямках. Це цінно — не «мені все складно», а конкретні мовні блоки для наступного drill.",
      },
    ],
    gaps: [
      {
        title: "Час ще не автоматизований",
        tone: "warn",
        text: "Розуміє пояснення, але швидко сказати час важко: half past / quarter past / quarter to, цифри vs слова, at 7:45 vs it’s 7:45. Не великий блок теорії — 3–5 хв швидких drills на кожному уроці.",
        pairHead: { left: "Цифри", right: "Сказати" },
        pairs: [
          { left: "6:15", right: "quarter past six" },
          { left: "6:30", right: "half past six" },
          { left: "6:45", right: "quarter to seven" },
          { left: "6:50", right: "ten to seven" },
          { left: "7:00", right: "seven o’clock" },
        ],
      },
      {
        title: "In / on / at нестабільні",
        tone: "warn",
        text: "Плутав at Tuesday, on the morning, at weekend, in/at a bookshop, go home / go to home, arrive at / to work. Не одне правило «at = локація» — запам’ятовувати chunks.",
        pairHead: { left: "Chunk", right: "Значення" },
        pairs: [
          { left: "on Monday / on Fridays", right: "у понеділок / по п’ятницях" },
          { left: "in the morning / evening", right: "вранці / увечері" },
          { left: "at night · at 7 p.m.", right: "вночі · о 7 вечора" },
          { left: "at the weekend (BrE)", right: "на вихідних" },
          { left: "at work · at school", right: "на роботі · у школі" },
          { left: "in the bookshop", right: "всередині книгарні" },
          { left: "go to work · go home", right: "на роботу · додому" },
          { left: "arrive at work", right: "прибути на роботу" },
        ],
        bullets: [
          "З днями → on",
          "З частинами дня → in",
          "З точним часом і night → at",
        ],
      },
      {
        title: "go / walk / drive / cycle",
        tone: "warn",
        quote: "I go to walk. · I circle to work. · I go by car to… · I drive car…",
        text: "Спочатку стабілізувати 7–8 готових transport chunks, не просити багато власних варіантів.",
        bullets: [
          "I walk to work. · I walk home.",
          "I go to work by bus / by train.",
          "I cycle to work.",
          "I drive to my parents’ house.",
          "I take a taxi. · I take a boat.",
        ],
      },
      {
        title: "Short answers · множина",
        tone: "tip",
        quote: "Are the week and the weekend very different for her? → Yes, they are.",
        text: "Підмет — два елементи (the week + the weekend), тому they. Окремий mini-drill на are / they are / they aren’t.",
        pairHead: { left: "Питання", right: "Відповідь" },
        pairs: [
          {
            left: "Are Monday and Friday busy?",
            right: "Yes, they are.",
          },
          {
            left: "Are your days off Monday and Friday?",
            right: "Yes, they are.",
          },
          {
            left: "Are your parents at home?",
            right: "No, they aren’t.",
          },
          {
            left: "Is your week busy?",
            right: "Yes, it is.",
          },
        ],
      },
    ],
    corrections: [
      {
        title: "What time is our train?",
        tone: "tip",
        text: "Зрозуміла фраза, але для A1 кращі точні моделі: What time does the train leave? — It leaves at 7:45. What time does the train arrive? — It arrives at 10:30. What time is the train? можливе розмовно — не робити головною моделлю.",
      },
      {
        title: "the end vs the lesson ends",
        tone: "tip",
        text: "the end — іменник; the lesson ends — дієслово. Не казати «немає артикля → автоматично дієслово»: без артикля бувають water / books / Kyiv і дієслова. Краще: артикль часто показує один злічуваний іменник; роль слова видно з усього речення.",
      },
      {
        title: "in a bookshop · at a bookshop",
        tone: "ok",
        text: "Обидва правильні. at a bookshop — місце роботи як заклад; in a bookshop — робота всередині. Для A1 активний варіант: I work at a bookshop. in — правильна альтернатива, без щоразу вибирати.",
      },
      {
        title: "My week starts / ends",
        tone: "ok",
        bullets: [
          "My week starts on Tuesday.",
          "My week ends on Sunday.",
          "I work from Tuesday to Thursday.",
          "I work Tuesday to Thursday.",
          "I don’t work on Mondays and Fridays.",
        ],
        text: "Правильна модель графіка — варто тримати як готовий набір.",
      },
      {
        title: "at the weekend (BrE)",
        tone: "ok",
        text: "BrE: at the weekend. AmE: on the weekend. Для курсу активний: I play games at the weekend.",
      },
    ],
    teacherGood: [
      "Повторення прив’язане до реального життя: графік, вихідні, уроки англійської, як дістається роботи.",
      "Давала час самому думати: підмет, дієслово, works/doesn’t, прийменник, Monday to Friday — не лише копіювати фразу.",
      "Конкретна похвала за doesn’t work / works / has — мікроперемоги закріплюють прогрес.",
      "Підлаштувалась під запит: більше письма, самостійні переклади, менш передбачувані завдання без готових підказок.",
    ],
    teacherImprove: [
      "Урок занадто широкий: time + routine + days + reading + stress + short answers + transport + leave/arrive (+ preview Past). Фактично два уроки в одному. Далі: нова тема з короткого warm-up зі старого.",
      "Не пояснювати нове правило у втомі (ask if / -ing after about / indirect questions). Достатньо: «Складніша конструкція. Сьогодні не вчимо — лише зміст: він питає, чи можуть вони грати.»",
      "Після пояснення on/in/at — rapid drill (10 швидких відповідей), а не довгий теоретичний діалог: Monday → on Monday; morning → in the morning; 7 p.m. → at 7 p.m.; weekend → at the weekend; Friday evening → on Friday evening.",
    ],
    nextGoal:
      "Talk about yesterday · Past Simple of be + 5–6 regular verbs (без великого списку irregular).",
    nextGrammar: [
      "yesterday · last night · last weekend",
      "I was / I wasn’t · You were…",
      "I worked · watched · played · walked · cooked · studied · visited",
      "Today I work. → Yesterday I worked.",
    ],
    nextFlow: [
      {
        time: "5 хв",
        title: "Warm-up review",
        text: "What time is it? What days do you work? What do you do at the weekend? How do you go to work?",
      },
      {
        time: "8 хв",
        title: "Today ↔ Yesterday",
        text: "I am tired → I was tired. I work → I worked. I play games → I played games. I watch TV → I watched TV.",
      },
      {
        time: "12 хв",
        title: "Personal yesterday",
        text: "Yesterday I worked. I watched TV. I played a game. I cooked dinner. I went to bed late. Поки без складних питань із did — спершу was/were + regular.",
      },
      {
        time: "8 хв",
        title: "Speak · mini story",
        text: "Учень розповідає вчорашній день 4–6 реченнями. Учитель лише підказує chunks.",
      },
      {
        time: "5 хв",
        title: "Exit",
        text: "Yesterday: what did you do? — коротка відповідь без таблиці.",
      },
    ],
    homework: [
      "HW42: Parts of the day · day/week writing · gaps · UA→EN routine · on/at · word order · travel R4 + flashcards + 2b.",
      "Додатково (опційно): 6 речень Yesterday I… з worked / watched / played / walked / cooked / studied.",
      "Voice 30–40 сек: Yesterday I… (без вимог до did-питань).",
    ],
    resultHeading: "Що реально закріпилось",
    takeawayHeading: "Короткий review → Past Simple",
    takeaway:
      "Урок 42 був продуктивним для повторення: час, графік, дні, prepositions, listening. Але мотивація Петра вже просить рух уперед. Найкращий наступний крок: короткий review → Past Simple with yesterday → проста особиста історія. Так збережеш систему й він відчує новий рівень.",
  },
  {
    id: "43",
    title: "A long journey · Past Simple start",
    topic: "travel · Do you…? · Past Simple preview · yesterday",
    lessonPath: "/lessons/43",
    lead:
      "Урок 43 став реальним стартом Past Simple, на який Петро чекав: він порівняв I work / I worked, спробував розповісти про вчорашній день і впізнав кілька потрібних йому неправильних дієслів. Водночас значна частина заняття пішла на повторення транспорту, а в поясненні минулого часу з’явилися неточності, які варто виправити до наступного уроку.",
    signal:
      "Аналіз за наданою транскрипцією: деякі репліки передані нечітко, тому точність відповідей у вправах, яких повністю не видно, не оцінюється.",
    covered: [
      "transport · cycle · take a taxi · walk home · leave home",
      "Do you…? · listening",
      "arrive at work · go to work · go home",
      "Past Simple preview",
      "today / yesterday",
      "regular -ed · irregular verbs",
      "I was at work / I worked",
      "went · had · got up · played · watched",
    ],
    result: [
      "почав упізнавати й утворювати Past Simple з опорою (ще не самостійна швидка розповідь про вчора);",
      "переніс знайому дію в минуле: I work → I worked;",
      "з підказками дійшов до I went to work, I had breakfast, I played video games, I watched TV;",
      "розрізняє was і дію, якщо показати контраст I was at work / I worked;",
      "помітив особливості irregular: read → read, cut → cut, drink → drank;",
      "транспортні chunks частково тримаються, хоча ще плутає cycle/circle, work/walk і прийменники.",
    ],
    strengths: [
      {
        title: "Past Simple з опорою",
        tone: "ok",
        quote: "I work → I worked · I went to work · I had breakfast · I played video games · I watched TV",
        text: "Він уже переносить знайому дію в минуле. Це хороший початок, хоча самостійної швидкої розповіді про вчора ще не було.",
      },
      {
        title: "was vs дія",
        tone: "ok",
        quote: "I was at work / I worked",
        text: "Розрізняє was і дію, якщо показати контраст. Пара прямо пов’язана з його давньою проблемою — коли потрібне to be, а коли звичайне дієслово. Її варто зробити центральною на наступному уроці.",
      },
      {
        title: "Irregular · увага до форми",
        tone: "ok",
        text: "Реакція на read → read з іншою вимовою, cut → cut та drink → drank показує увагу до форми, а не лише до перекладу.",
      },
      {
        title: "Змістові питання",
        tone: "tip",
        text: "Ставить змістові питання: чому arrive at work, а не arrive to work; чи можна drive a boat. Це залученість, але також сигнал: коли таких питань багато, основна ціль уроку легко відсувається.",
      },
      {
        title: "Транспорт · частково тримається",
        tone: "tip",
        text: "У транспортному блоці вже впізнавав cycle to work, take a taxi, walk home, leave home, хоча ще плутав cycle/circle, work/walk і прийменники.",
      },
    ],
    gaps: [
      {
        title: "Past Simple ще з опорою",
        tone: "warn",
        text: "Прогрес є, але точніше сказати так: Петро почав упізнавати й утворювати Past Simple з опорою, а не вже засвоїв минулий час. Потрібна коротка самостійна історія про вчора без карток.",
      },
      {
        title: "Занадто широкий перший список дієслів",
        tone: "warn",
        text: "Урок дав і багато regular, і довгий ряд irregular, і згадку про третю форму. Для першого заняття вистачило б worked, played, watched, cooked плюс was/were, went, had, got up. Решту — як необов’язкові картки.",
      },
      {
        title: "Транспорт і питання з do зайняли час",
        tone: "warn",
        text: "Петро вже наприкінці попереднього уроку очікував минулий час. Цього разу транспорт, listening і питання з do зайняли стільки уваги, що до Past Simple перейшли, коли вже потрібно було пришвидшуватися. П’ятихвилинного повторення go to work / arrive at work / go home було б достатньо.",
      },
    ],
    corrections: [
      {
        title: "«Учора о 3-й — це Past Continuous»",
        tone: "warn",
        text: "Не обов’язково. Час at 3 сам по собі не визначає форму. Інакше Петро може вирішити, що будь-яка точна година автоматично вимагає Past Continuous.",
        pairHead: { left: "Past Simple", right: "Past Continuous" },
        pairs: [
          {
            left: "Yesterday at 3 p.m., I finished work.",
            right: "О третій я закінчив роботу.",
          },
          {
            left: "Yesterday at 3 p.m., I was working.",
            right: "О третій я ще працював.",
          },
        ],
        bullets: [
          "I finished work at 3 yesterday — дія відбулася в конкретний час.",
          "I was working at 3 yesterday — дія тривала в той момент.",
          "На наступному уроці коротко: «Другу форму (Continuous) пройдемо пізніше. Сьогодні — що сталося вчора.»",
        ],
      },
      {
        title: "Третя форма й I have gone",
        tone: "warn",
        text: "Не варто поки пояснювати третю форму як «почав іти о п’ятій і досі йду». Це не значення I have gone. Петрові зараз потрібні лише дві колонки: go → went, drink → drank. Третю форму краще відкласти.",
      },
      {
        title: "good / well / better",
        tone: "tip",
        text: "Це не послідовність «добре → краще → найкраще». Для його прикладу достатньо: I slept well — я добре спав; I felt better — я почувався краще.",
      },
      {
        title: "arrive to work",
        tone: "warn",
        text: "Правильно arrive at work; для міста — arrive in Kyiv; із home прийменник не потрібен: arrive home. Це сполучуваність слова arrive, а не загальне правило «якщо рух завершився, завжди at».",
        pairHead: { left: "Chunk", right: "Значення" },
        pairs: [
          { left: "arrive at work", right: "прибути на роботу" },
          { left: "arrive in Kyiv", right: "прибути в Київ" },
          { left: "arrive home", right: "прибути додому" },
        ],
      },
      {
        title: "I travel to work",
        tone: "tip",
        text: "Фраза можлива, але для звичайної щоденної дороги простіше й природніше: I go to work by taxi або I take a taxi to work.",
      },
      {
        title: "go to work / go home",
        tone: "ok",
        text: "Дві готові моделі. Home тут не потребує to: I went home. Так само I arrived home.",
        bullets: [
          "I go to work. → I went to work.",
          "I go home. → I went home.",
          "I arrived home.",
        ],
      },
    ],
    teacherGood: [
      "Взяла для Past Simple не випадкові слова, а вчорашній день Петра: прокинувся, поснідав, пішов на роботу, стриг клієнта, пограв, ліг спати — контекст із практичним сенсом.",
      "Добре спрацювали картки й контраст today / yesterday: для першого знайомства з правильними та неправильними дієсловами це зрозуміліше за великий список правил.",
    ],
    teacherImprove: [
      "Почати нову тему раніше: 5 хв повторення go to work / arrive at work / go home — і одразу Past Simple.",
      "Скоротити перший список дієслів: worked, played, watched, cooked + was/were, went, had, got up.",
      "Дати завершити одну коротку розповідь: «Скажи п’ять речень про вчора без карток.»",
      "Відділити вимову від значення: спочатку «що було вчора?»; -ed і read /red/ — окремим коротким блоком (кілька варіантів вимови -ed).",
    ],
    nextGoal:
      "What did you do yesterday? — вузький урок без нового транспорту й без Past Continuous.",
    nextGrammar: [
      "I am at work → I was at work · I work → I worked",
      "work → worked · play → played · watch → watched",
      "get up → got up · have → had · go → went",
      "Yesterday I got up… I had breakfast. I went to… I worked… In the evening, I…",
    ],
    nextFlow: [
      {
        time: "5 хв",
        title: "Контраст",
        text: "I am at work → I was at work; I work → I worked. Нехай Петро сам пояснить різницю між «був на роботі» та «працював».",
      },
      {
        time: "10 хв",
        title: "Шість активних дієслів",
        text: "work → worked; play → played; watch → watched; get up → got up; have → had; go → went. Для його життя цього вже достатньо.",
      },
      {
        time: "10 хв",
        title: "Контрольовані речення",
        text: "Ти кажеш every day → I work. Ти кажеш yesterday → I worked. Так само з play, watch, go.",
      },
      {
        time: "15 хв",
        title: "Історія про вчора",
        text: "Рамка: Yesterday I got up at… I had breakfast. I went to… I worked… In the evening, I… Спочатку з карткою, потім друга спроба з меншою опорою.",
      },
      {
        time: "10 хв",
        title: "Listening / reading",
        text: "Одна історія про вчора з трьома питаннями: When did he get up? Where did he go? What did he do in the evening? Питання з did поки для розуміння, не вимагати вільно будувати.",
      },
      {
        time: "5 хв",
        title: "Exit check",
        text: "Три самостійні речення про вчора: одне з was, одне з -ed, одне з неправильним дієсловом.",
      },
    ],
    homework: [
      "Не довгий список форм — шість перемішаних українських речень про вчора.",
      "Голосове 30–40 сек: «Мій учорашній день» без підказок.",
    ],
    resultHeading: "Успіхи Петра",
    takeawayHeading: "Підсумок",
    takeaway:
      "Ти нарешті дала Петру тему, до якої він прагнув, і вдало прив’язала її до його життя. Наступний крок — не розширювати Past Simple, а дати йому відчути перший успіх: самостійно розповісти коротку, зрозумілу історію про вчора.",
  },
  {
    id: "44",
    title: "Food and drink · Order in a café",
    topic: "food · drink · frequency · café order · Present Simple",
    lessonPath: "/lessons/44",
    lead:
      "Урок 44 був живим і дав Петру багато практики з темою Food and Drink: він називав продукти, слухав розмову про харчові звички, розповідав про Тома й розбирав діалог у кафе. Але як перший урок після введення Past Simple він змінив фокус: минулий час прозвучав на початку й у переказі замовлення, проте основну практику учень отримав у Present Simple, лексиці їжі та listening.",
    signal:
      "Наприкінці Петро сказав, що, на його відчуття, ви «нічого не встигли», хоча вправ було багато. Це не оцінка твоїх зусиль, а сигнал: йому потрібна одна зрозуміла ціль і відчутний власний результат наприкінці заняття.",
    covered: [
      "food and drink vocabulary",
      "Tom’s eating habits · listening",
      "frequency adverbs · always / usually / often / sometimes / never",
      "he/she + -s · doesn’t + base verb",
      "healthy / unhealthy",
      "café order · sandwich · coffee",
      "Past Simple · short bridge (woke up · order retell)",
      "warm-up video · jokes · wanna · is/are · everybody",
    ],
    result: [
      "переніс Past Simple у розмову: What time did you wake up? → I woke up at six;",
      "схопив загальний зміст аудіо про Тома (не п’є кави, п’є чай, без цукру, шоколад, часто м’ясо);",
      "почав будувати третю особу: Tom doesn’t drink coffee · Tom never drinks coffee · He always drinks tea;",
      "ставить уточнювальні питання (fish у множині; звичка vs «що Том сказав»);",
      "зрозумів ситуацію в кафе: сендвіч на білому хлібі й кава;",
      "ще часто потребує опори, щоб самостійно скласти повне речення.",
    ],
    strengths: [
      {
        title: "Past Simple · маленький перенос",
        tone: "ok",
        quote: "What time did you wake up? → I woke up at six.",
        text: "Невеликий, але справжній перенос матеріалу уроку 43 у розмову.",
      },
      {
        title: "Listening · Том",
        tone: "ok",
        text: "Схопив основну інформацію: Том не п’є кави, п’є чай, не додає цукру, їсть шоколад і часто їсть м’ясо. Під час переказу деталі ще змішувалися — успіх у розумінні загального змісту й окремих фактів, не впевнений переказ.",
        bullets: [
          "doesn’t drink coffee",
          "drinks tea · no sugar",
          "eats chocolate",
          "often eats meat",
        ],
      },
      {
        title: "Третя особа · -s / doesn’t",
        tone: "ok",
        quote:
          "Tom doesn’t drink coffee. · Tom never drinks coffee. · He always drinks tea.",
        text: "Цінна практика для давньої труднощі із закінченням -s. У Present Simple з he/she/it потрібне -s; після doesn’t основне дієслово лишається у базовій формі.",
      },
      {
        title: "Уточнювальні питання",
        tone: "tip",
        text: "Запитав про fish у множині й помітив різницю між короткою відповіддю про звичку та розповіддю про те, що Том «сказав». Не просто вгадує відповіді.",
      },
      {
        title: "Кафе · практичний контекст",
        tone: "ok",
        text: "Ситуацію загалом зрозумів: замовили сендвіч на білому хлібі й каву. Словник одразу має призначення.",
      },
    ],
    gaps: [
      {
        title: "«Нічого не встигли»",
        tone: "warn",
        quote: "на його відчуття, ви «нічого не встигли»",
        text: "Вправ було багато, але Петро не відчув одну навичку, яку тепер виконує краще. Speaking не варто оцінювати лише за відповідями після підказок — наприкінці потрібен його власний завершений результат.",
      },
      {
        title: "Занадто багато паралельних цілей",
        tone: "warn",
        text: "Середина уроку тримала кілька ліній одразу: food vocabulary, вимова голосних, healthy/unhealthy, frequency adverbs, третя особа, Past Simple у переказі, замовлення в кафе. Після уроку 43 він чекав продовження розмови про вчора — фокус розмився.",
      },
      {
        title: "Повні речення ще з опорою",
        tone: "warn",
        text: "Часто потребував твоєї опори, щоб самостійно скласти повне речення. Наступного разу — менше окремих активностей і більше часу на один діалог або розповідь без підказок.",
      },
    ],
    corrections: [
      {
        title: "Did you understand? → I understood",
        tone: "warn",
        text: "Якщо питання «Ти зрозумів?», коротка відповідь: Yes, I did. Або повна: Yes, I understood. Не змішувати ці дві моделі.",
        pairHead: { left: "Коротко", right: "Повністю" },
        pairs: [
          { left: "Yes, I did.", right: "Yes, I understood." },
        ],
      },
      {
        title: "hair — «це множина, бо волосся багато»",
        tone: "warn",
        text: "У значенні волосся загалом hair зазвичай незлічуване: She has brown hair. Окремі волосини — a hair, two hairs.",
      },
      {
        title: "fish — множина",
        tone: "tip",
        text: "Для звичайного рахування: one fish, two fish. Fishes існує (різні види); на A1 достатньо активної моделі two fish.",
      },
      {
        title: "everybody is",
        tone: "tip",
        text: "Не як «виняток із правила про всіх». Простіше: everybody = кожен окремо, тому Everybody is here.",
      },
      {
        title: "healthy / unhealthy як дві колонки",
        tone: "tip",
        text: "Краще питати: “Is it usually a healthy choice? Why?” Наприклад, сендвіч залежить від того, що в ньому — тоді учень говорить, а не шукає одну «правильну» колонку.",
      },
      {
        title: "Вартість замовлення 4.75 vs 47.75",
        tone: "warn",
        text: "У транскрипції сума звучить по-різному. Без чіткого аудіо не фіксуй конкретну цифру як правильну — перевір запис або ключ перед поверненням до вправи.",
      },
      {
        title: "Майбутнє = «просто додати will»",
        tone: "warn",
        text: "Поки не говори Петру, що майбутній час — це лише will. I will eat підходить до конкретного прикладу, але це не повна картина майбутнього; головне — вона не була метою цього уроку.",
      },
    ],
    teacherGood: [
      "Спробувала знизити страх перед складною англійською через гумор і відео.",
      "Дала не ізольований список продуктів, а кілька ситуацій: продукти на картинці, харчові звички Тома й замовлення в кафе.",
      "Для listening добре працює послідовність: спершу зрозуміти тему → шукати конкретні деталі → використати мову в розмові.",
    ],
    teacherImprove: [
      "Вступ розрісся: жарт, wanna, найдовше слово, is/are, everybody, прислівники й прикметники — зв’язок із Food and Drink неочевидний. Якщо лишаєш відео — одне, з однією простою ціллю на 3–4 хв; друге як бонус.",
      "Після корекції Tom never drink → Tom never drinks дай повторити ціле речення, потім ще два аналогічні: Tom often eats cakes. He usually eats chocolate.",
      "Наступного разу — одна основна speaking-ціль і відчутний exit без опори.",
    ],
    nextGoal:
      "Петро може розповісти про свої звичайні харчові звички й замовити напій та їжу в кафе.",
    nextGrammar: [
      "What did you eat yesterday? → I ate… · What did you drink? → I drank… · Where were you? → I was at work.",
      "I usually drink tea. · I sometimes eat fish. · I never have sugar in my tea.",
      "Petro usually… · he/she + -s · doesn’t + base",
      "Can I have…? · White or brown bread? · I’d like… · How much is that?",
    ],
    nextFlow: [
      {
        time: "5 хв",
        title: "Учора · місток до Past Simple",
        text: "Три запитання: What did you eat yesterday? What did you drink? Where were you? Не вводь новий список неправильних дієслів.",
      },
      {
        time: "8 хв",
        title: "Вибраний словник",
        text: "Лише 8–10 продуктів, які він реально замовляє або їсть. Великий список із картинками — як самостійна практика.",
      },
      {
        time: "10 хв",
        title: "Харчові звички",
        text: "I usually drink tea. I sometimes eat fish. I never have sugar in my tea. Потім третя особа: Petro usually…",
      },
      {
        time: "10 хв",
        title: "Одне listening у кафе",
        text: "Перше прослуховування: «Що замовили?» Друге: «Який хліб? Який напій? З молоком чи без?» Лише потім — точні фрази.",
      },
      {
        time: "12 хв",
        title: "Role-play двічі",
        text: "Спочатку ти продавчиня, Петро клієнт; потім поміняйтеся. Опора: Can I have…? / White or brown bread? / I’d like… / How much is that?",
      },
      {
        time: "5 хв",
        title: "Результат без опори",
        text: "Петро сам робить замовлення й каже три правдиві речення про свої харчові звички. Наприкінці назви конкретно, що вийшло.",
      },
    ],
    homework: [
      "Голосове замовлення в кафе ~30 секунд.",
      "5 змішаних речень про їжу: три про звички, два про вчора.",
    ],
    resultHeading: "Успіхи Петра",
    takeawayHeading: "Підсумок",
    takeaway:
      "Урок 44 не був порожнім — Петро слухав, аналізував і говорив про їжу в кількох контекстах. Але його відчуття наприкінці варто почути: наступного разу дай менше окремих активностей і більше часу на один завершений діалог або розповідь, яку він зможе повторити самостійно.",
  },
  {
    id: "45",
    title: "Good and bad habits",
    topic: "habits · Present Simple · frequency · reading chunks · daily routine",
    lessonPath: "/lessons/45",
    lead:
      "Урок 45 був змістовним і сильним у трьох речах: звички та Present Simple, reading chunks і читання довшого тексту про розклад дня. Але фокус знову трохи розширився: минулий час, вимова, прислівники частотності, транспорт, daily routine, reading strategy і навіть майбутня самостійна практика.",
    signal:
      "Найважливіший результат: Петро краще бачить Present Simple як мову звичок і починає читати не по одному слову, а смисловими блоками. Йому зараз потрібні не ще більше пояснень, а короткі повторювані практики з конкретною метою: один час, один словниковий блок, один фінальний speaking output.",
    covered: [
      "habits vs hobbies",
      "Present Simple · he/she/it + -s",
      "frequency adverbs · always / usually / often / sometimes / never",
      "time prepositions · in the morning / at night / at the weekend",
      "Tom’s food habits · listening",
      "reading chunks · Janet / daily routine",
      "pronunciation · th (довгий блок)",
      "food · café · transport · will (preview)",
    ],
    result: [
      "краще розрізняє звичку й дію зараз: I drink coffee every morning · I am working now;",
      "розуміє habit не як hobby: habit = повторювана дія; hobby = що любить у вільний час;",
      "бачить he/she/it + -s: she drinks · she watches · she goes · she doesn’t study;",
      "витягнув gist про Тома: never coffee · always tea · often cakes · usually chocolate · sometimes fish/salad · often meat;",
      "сам помітив: «Коли я читав чанками, я краще розумію»;",
      "у listening частіше ловить контекст (evening/night, routine, food, transport), а не кожне слово.",
    ],
    strengths: [
      {
        title: "Habit ≠ hobby",
        tone: "ok",
        text: "Спочатку сплутав habit і hobby, але після прикладів (I drink coffee every morning, I brush my teeth…) зрозумів різницю. Це важливий концепт для Present Simple.",
      },
      {
        title: "he/she/it + -s",
        tone: "ok",
        quote:
          "She drinks coffee. · She goes to bed. · She doesn’t watch TV.",
        text: "Не завжди дає форму одразу сам, але вже розуміє чому she drinks / watches / goes / studies / doesn’t study. Правило знав і раніше — тепер краще зв’язок із speaking.",
        bullets: [
          "He watches TV.",
          "She washes her hands.",
          "She takes the bus.",
          "She doesn’t study.",
        ],
      },
      {
        title: "Frequency adverbs · Том",
        tone: "ok",
        text: "У діалозі про Тома витягнув основний зміст і контекст для never / sometimes / often / usually / always.",
        bullets: [
          "never drinks coffee",
          "always drinks tea in the morning",
          "never has sugar in tea",
          "often eats cakes · usually eats chocolate",
          "sometimes eats fish or salad · often eats meat",
        ],
      },
      {
        title: "Reading chunks",
        tone: "ok",
        quote: "Коли я читав чанками, я краще розумію.",
        text: "Дуже цінна рефлексія: chunks допомагають не лише вимові, а розумінню. Уже може читати блоками: She wakes up. · She runs for an hour. · She goes to bed at nine.",
      },
      {
        title: "Listening · gist first",
        tone: "tip",
        text: "Почав ловити контекст замість дослівного перекладу: evening vs night, school/work/routine, food, transport, що на картинці. Для нього listening краще працює через gist first.",
      },
    ],
    gaps: [
      {
        title: "Відкрите «назвати звичку»",
        tone: "warn",
        text: "Коли питання надто відкрите (Can you name a good habit?), губиться. Краще вибір або 4 картинки: drink water / eat breakfast / sleep late / drink coffee before breakfast — спочатку обрати, потім сказати речення.",
      },
      {
        title: "Прийменники часу",
        tone: "warn",
        text: "Плутає in the night / at night, in the evening, at the weekend, on Wednesdays, every week. Потрібні готові pairs, не загальні пояснення.",
        pairHead: { left: "Правильно", right: "Не використовуємо тут" },
        pairs: [
          { left: "in the morning", right: "at the morning" },
          { left: "in the evening", right: "on the evening" },
          { left: "at night", right: "in the night" },
          { left: "on Monday", right: "at Monday" },
          { left: "at the weekend", right: "on the weekend (не основний BrE)" },
          { left: "every week", right: "every weeks" },
        ],
      },
      {
        title: "«Standard routine» vs власний досвід",
        tone: "tip",
        quote: "Я не йду в понеділок. · Може це вихідний.",
        text: "Він мислить реально — це не помилка. Для picture task задай рамку: “For this picture task, imagine a typical office worker. What does he usually do?” — опис персонажа, не тест його життя.",
      },
      {
        title: "Текст про Janet · занадто важкий для A1",
        tone: "warn",
        text: "Багато нової лексики (athlete, meditation, occasionally, typically, falls asleep…). Учень не може одночасно читати, розуміти, вимовляти, перекладати й аналізувати grammar. Краще 5–6 речень як core або extra reading.",
      },
      {
        title: "Занадто багато мікротем",
        tone: "warn",
        text: "Habits, Present Simple, frequency, time prepositions, th, daily routine, Tom, café, will, transport, endings, Janet… Навіть цікаві блоки не дають відчуття завершеного результату. Розділити на коротші уроки (45A habits+Tom · 45B routine+chunks · 45C café).",
      },
    ],
    corrections: [
      {
        title: "at night, не in the night",
        tone: "tip",
        text: "Активна A1-модель: in the morning / afternoon / evening · at night · I sleep at night. In the night можливе про конкретну ніч (I heard a noise in the night) — зараз не розширювати.",
      },
      {
        title: "every week, не every weeks",
        tone: "warn",
        text: "Every + однина: every day · every week · every month. He goes to the gym every week.",
      },
      {
        title: "Порядок frequency adverb",
        tone: "tip",
        text: "Subject + adverb + verb: Tom always drinks tea. · Tom never drinks coffee. З be — після: Tom is always tired.",
        pairs: [
          { left: "Tom never drinks coffee.", right: "Tom drinks never coffee." },
          { left: "Tom is always tired.", right: "Tom always is tired." },
        ],
      },
      {
        title: "I never have sugar in my tea",
        tone: "ok",
        text: "Природна A1-модель. Також: I never add sugar to my tea. / I don’t drink tea with sugar. Достатньо однієї активної фрази.",
      },
      {
        title: "fish",
        tone: "tip",
        text: "Як їжа: I eat fish. Рахунок: one fish / two fish. Fishes не вводити зараз.",
      },
      {
        title: "will як «просто додати»",
        tone: "warn",
        text: "Preview ок, але не як завершена система майбутнього. Краще: “Later we’ll study future. Today, if you need one simple sentence, I will eat — but we are not studying it today.”",
      },
    ],
    teacherGood: [
      "Тримаєш принцип «не перекладати дослівно» — chunks замість механічного перекладу кожного слова.",
      "Персональні приклади (вода, кава, барбершоп, графік) сильніші за абстрактні фрази з підручника.",
      "Стратегія reading chunks методично сильна; учню не треба перекладати кожен блок, якщо зміст уже зрозумілий.",
      "Підкреслила його власну рефлексію про chunks — це підвищує мотивацію.",
    ],
    teacherImprove: [
      "Менше нових мікротем на одному уроці; одна граматична ціль → короткий словник → одна speaking task → видимий результат.",
      "На початку прямо: “Today’s main goal: talk about habits with always, usually, often, sometimes, never.” Наприкінці: три звички (always / often / never).",
      "Не виправляти th надто довго — 3 chunks (the morning / evening / weekend) і далі; фонетику в окремі flashcards/shadowing.",
      "Не вводити future побіжно як «просту» систему, поки Past Simple ще нестабільний.",
    ],
    nextGoal:
      "Петро може сказати 5 правдивих речень: I always… · I usually… · I often… · I sometimes… · I never…",
    nextGrammar: [
      "I always drink water in the morning.",
      "I usually work at a barbershop.",
      "I often play video games in the evening.",
      "I sometimes study English at the weekend.",
      "I never drink coffee at night.",
    ],
    nextFlow: [
      {
        time: "5 хв",
        title: "Ціль уроку",
        text: "Озвучити мету: п’ять речень із always / usually / often / sometimes / never. Без нових часів.",
      },
      {
        time: "8 хв",
        title: "Маленький словник",
        text: "Лише: drink water/coffee · eat breakfast · go to bed late · watch TV · play video games · go to the gym · study English · walk · read.",
      },
      {
        time: "12 хв",
        title: "Drill + особисті речення",
        text: "Спочатку модель, потім його правда. Не відкриті «назвіть звичку» — вибір або картинки.",
      },
      {
        time: "10 хв",
        title: "Фінальний speaking без опори",
        text: "П’ять речень підряд. Підкреслити, що саме вийшло.",
      },
      {
        time: "5 хв",
        title: "Exit",
        text: "What was easy? What was difficult? Одне підсумкове речення + конкретне ДЗ.",
      },
    ],
    homework: [
      "5 правдивих речень: always / usually / often / sometimes / never.",
      "Коротке голосове: My good and bad habits (~30–40 с).",
    ],
    resultHeading: "Успіхи Петра",
    takeawayHeading: "Підсумок",
    takeaway:
      "Урок 45 не був невдалим: Петро працював із реальними темами, повторював Present Simple, упізнавав adverbs of frequency і покращував reading chunks. Відчуття «багато, але не все встигаємо» закономірне. Для нього менше різних вправ за урок, але більше повторення однієї моделі дадуть сильніший прогрес.",
  },
  {
    id: "46",
    title: "Jobs around the house",
    topic: "housework · Does he/she…? · Present Continuous contrast · listening",
    lessonPath: "/lessons/46",
    lead:
      "Урок 46 був корисним як housework + Present Simple questions, але без достатньо чіткої однієї фінальної speaking-цілі: лексика побутових справ, listening, do/does, Present Continuous, linked speech, артиклі, possessives і коротко попередні помилки. Учень зрозумів зміст і називав справи, але через поспіх наприкінці не встиг нормально закріпити speaking.",
    signal:
      "Найцінніша тема — не лише housework vocabulary, а розрізнення: What does she do around the house? (регулярно) · What is she doing now? (зараз). Потрібен другий короткий цикл, де він сам скаже 5–6 завершених речень.",
    covered: [
      "housework · clean / cook / feed / wash / laundry / dishes / beds",
      "Present Simple questions · do / does",
      "Present Continuous contrast · am/is/are + -ing",
      "listening · linked speech · What jobs does he do…?",
      "articles · the in chore chunks",
      "pronunciation · th",
      "possessives / extras наприкінці (розмитий фокус)",
    ],
    result: [
      "розуміє I clean (звичка) vs I am cleaning (зараз);",
      "впізнає/активує housework: cook dinner · clean the bathroom · feed the dog · do the laundry/washing · do the dishes · make the beds · go shopping · vacuum;",
      "бачить структуру питання: Do you…? · How often do you…? · після does — base verb (Does she clean? не cleans);",
      "починає ловити linked speech у What jobs around the house does he do?;",
      "формулює, що є неясності, навіть якщо питання «на потім»;",
      "не встиг відчути завершений speaking output про свої home jobs.",
    ],
    strengths: [
      {
        title: "Present Simple vs Continuous",
        tone: "ok",
        quote: "I clean. · I am cleaning.",
        text: "Побачив різницю звички/факту й дії зараз — хороший перенос попередніх уроків.",
      },
      {
        title: "Housework vocabulary",
        tone: "ok",
        text: "Швидко засвоїв або згадав основні фрази. Важливо, що міг сказати: у його житті справи можуть бути іншими, ніж у підручнику.",
        bullets: [
          "cook dinner",
          "clean the bathroom",
          "feed the dog",
          "do the laundry / washing",
          "do the dishes · make the beds",
        ],
      },
      {
        title: "Питання з do / does",
        tone: "ok",
        quote: "Does she clean? · How often do you talk to your friend?",
        text: "У моменті плутається, але принцип уже впізнає: після does — базове дієслово.",
      },
      {
        title: "Linked speech",
        tone: "tip",
        text: "Розбір What jobs around the house does he do? корисний: jobs around зливається. Йому потрібно ловити смислові блоки, а не чекати окремі слова.",
      },
    ],
    gaps: [
      {
        title: "Механічна PS → PC без контексту",
        tone: "warn",
        text: "Перетворення Does she clean…? → Is she cleaning…? без картинки/сценарію виглядає як перестановка слів. Давай контекст: sponge in her hand → What is she doing now? Потім: Every Saturday… Does she clean…?",
      },
      {
        title: "do the washing vs do the laundry",
        tone: "tip",
        text: "Обидва існують. Для активного словника залиш один основний: do the laundry (+ окремо do the dishes). Не вимагати обидва washing/laundry одночасно.",
      },
      {
        title: "Артиклі під кінець уроку",
        tone: "warn",
        text: "do the laundry — чому the? Краще як chunk: do the laundry · do the dishes · make the bed · clean the bathroom · feed the dog. Не відкривати довгий артиклевий розбір, коли часу вже мало.",
      },
      {
        title: "th знову забрав час",
        tone: "warn",
        text: "Для A1 достатньо зрозумілості й кількох chunks (the morning / evening / weekend / bathroom). Не зупиняти основну граматику й speaking на довгій фонетиці.",
      },
      {
        title: "Немає однієї speaking-цілі + поспіх наприкінці",
        tone: "warn",
        text: "Урок завершився ДЗ і «питання пізніше». Краще 3 хв на easy/difficult + один підсумковий sentence. Extras (clothes, possessives, phone call) уже не підтримували мету.",
      },
    ],
    corrections: [
      {
        title: "Homework 45 is complete",
        tone: "tip",
        text: "Природніше для учня: I have completed homework 45. або Homework 45 is finished. Homework 45 is complete можливе, але формальніше. Не правило «-ed = прикметник» (The door is open, не opened для стану).",
      },
      {
        title: "What jobs does he do around the house?",
        tone: "tip",
        text: "around the house уточнює jobs («які домашні справи»), а не «уточнення до does». Структура: What jobs · does · he · do · around the house?",
      },
      {
        title: "talk to a friend",
        tone: "ok",
        text: "Давати як chunk: talk to my friend / teacher / a client — без довгого розбору «говорити до».",
      },
      {
        title: "vacuum the floor",
        tone: "tip",
        text: "Правильно: I vacuum the floor. Для A1 також ок I clean the floor. Vacuum — корисне додаткове слово, не обов’язкове в активному speech одразу.",
      },
      {
        title: "Chore chunks з the",
        tone: "ok",
        text: "Some home expressions already come with the. Learn as one chunk: do the laundry, do the dishes, make the bed(s), clean the bathroom, feed the dog.",
      },
    ],
    teacherGood: [
      "Реальні приклади учня (готує / прибирає / миє / пере / собака) — правильний one-to-one вибір.",
      "Grammar + listening разом: do/does не лише з таблиці, а в природнішому темпі.",
      "Давала час подумати: підмет → do/does → дієслово → картинка → звичка vs зараз.",
    ],
    teacherImprove: [
      "На початку: “Today you will tell me what housework you usually do and what somebody is doing now.” Наприкінці — його 4–5 речень.",
      "Не вводити нову тему, коли вже мало часу; завершити role-play / speaking recap із housework.",
      "Нову лексику спочатку як chunks і speaking; артиклі — окремим review, коли фрази вже знайомі.",
      "Залишити ≥3 хв на exit: easy / difficult / один правильний sentence / конкретне ДЗ.",
    ],
    nextGoal:
      "Petro can say what he usually does at home, what he never does, and what another person is doing now.",
    nextGrammar: [
      "I usually cook dinner. · I sometimes do the dishes. · I never do the laundry.",
      "I clean the bathroom. · I make the bed. · I feed the dog.",
      "My friend does the washing. · She is cleaning the bathroom now. · He is feeding the dog now.",
    ],
    nextFlow: [
      {
        time: "15–20 хв",
        title: "Housework speaking review (урок 47 warm-up)",
        text: "Не нова велика тема. 4 картинки → Thomas cooks… · Isabella does the laundry… · Milada feeds the dog… · Right now, Thomas is doing the dishes.",
      },
      {
        time: "8 хв",
        title: "Про себе",
        text: "I usually… · I sometimes… · I never… · Right now, I am…",
      },
      {
        time: "5 хв",
        title: "Exit",
        text: "Підсумок без нових слів. Підкреслити 2–3 речення, які він уже вміє сказати сам.",
      },
    ],
    homework: [
      "5 правдивих речень: 2× usually/always · 2× sometimes/never · 1× Present Continuous.",
      "Коротке голосове: What do you do at home?",
    ],
    resultHeading: "Успіхи Петра",
    takeawayHeading: "Підсумок",
    takeaway:
      "Урок 46 логічний за матеріалом: housework дає знайомі дієслова, природні do/does і контраст із Present Continuous. Але потрібен другий короткий цикл без нових слів, де Петро сам говорить 5–6 завершених речень — щоб тема стала його мовою, а не списком у словнику.",
  },
  {
    id: "47",
    title: "Skills · can / can’t",
    topic: "ability · Can you…? · jobs & clubs · pronunciation side-tracks",
    lessonPath: "/lessons/47",
    lead:
      "Урок 47 добре виконав основну функцію: повторити can / can’t через реальні вміння, а не лише через вправи. Петро зрозумів базову модель can + base verb, зміг будувати короткі відповіді й почав переносити її на знайомі ситуації: cooking, swimming, driving, housework, sport, food club і computer club. Водночас урок став ширшим, ніж потрібно: make/cook/bake, одяг, BrE/AmE, шотландський акцент, відео з жартом, вимова -ing і кілька лексичних блоків — через це фінальний speaking outcome не був чітко закритий.",
    signal:
      "Головний результат є: I can… / I can’t… / Can you…? · Yes, I can. / No, I can’t. Далі — один фінальний monologue what I can / can’t do, без accent lesson усередині topic lesson.",
    covered: [
      "can / can’t · ability",
      "Can you…? · Yes, I can. / No, I can’t.",
      "can + base verb (без -s / -ing / to)",
      "skills · cook / swim / drive / draw / sew / play football",
      "jobs & clubs · taxi / hotel / sport / food / computer",
      "make / cook / bake (побічно)",
      "pronunciation · can vs can’t · BrE/AmE · -ing · extras",
    ],
    result: [
      "I can swim. · I can drive. · I can cook. · I can make a cake. · I can draw. · I can play football.",
      "I can’t sew.",
      "Can you drive? · Yes, I can. · No, I can’t.",
      "розуміє can = можу / вмію і Can I…? = можна мені;",
      "бачить правило: після can дієслово не змінюється;",
      "переносить can на професії й клуби;",
      "помічає слабке can у швидкій мові (listening).",
    ],
    strengths: [
      {
        title: "Два значення can",
        tone: "ok",
        quote: "can = можу / вмію · Can I…? = можна мені",
        text: "На початку сам згадав ability і permission/request. Для поточного рівня цього достатньо: I can swim. · Can I ask you something?",
      },
      {
        title: "Головна форма: can + base verb",
        tone: "ok",
        quote: "I can cook. · She can cook. · They can cook.",
        text: "Зрозумів найважливіше: після can не додаємо -s, -ing і to. Не She can cooks. · не I can cooking. · не He can to cook. Це також допомагає з попередніми труднощами he/she + -s, to + verb і -ing.",
      },
      {
        title: "Професії та життєві ситуації",
        tone: "ok",
        text: "Не залишилися на картинках: taxi driver, hotel worker, sport / food / computer club — хороша персоналізація й functional speaking.",
        bullets: [
          "що може taxi driver / hotel worker;",
          "що можна робити у sport / food / computer club.",
        ],
      },
      {
        title: "Listening: weak can",
        tone: "tip",
        quote: "What can you do? · You can actually…",
        text: "Помітив, що в швидкій мові can майже «пролітає». Корисно для listening: слова звучать не завжди як у словнику.",
      },
    ],
    gaps: [
      {
        title: "BrE / AmE can vs can’t",
        tone: "warn",
        text: "Блок вимови став заплутаним (американці «не кажуть t», can’t ≈ can, треба «обрати» акцент). Зараз не вимагати British vs American identity. Достатньо: can у ствердженні часто слабке · can’t у запереченні наголошене. Головне — щоб слухач чув різницю.",
        bullets: [
          "BrE can’t ≈ /kɑːnt/ («каант»)",
          "AmE can’t ≈ /kænt/ («кент»)",
          "I can swim. vs I can’t swim.",
        ],
      },
      {
        title: "Cook / make / bake",
        tone: "tip",
        text: "Правильно дати make a cake · bake a cake · cook dinner · boil potatoes. Не формулювати жорстко, що cook a cake «не кажуть взагалі» — менш природно, ніж make/bake, але в контексті можливе. Для A1 активні chunks достатньо.",
        bullets: [
          "I can cook dinner.",
          "I can make a cake. · I can bake a cake.",
          "I can boil potatoes.",
        ],
      },
      {
        title: "Занадто багато pronunciation на один урок",
        tone: "warn",
        text: "swim · white · very · close · -ing · train · Scottish accent · BrE/AmE — цікаво, але для can/can’t забагато. Ціль: I can swim, but I can’t drive. Вимову краще в короткий окремий блок або флеш-картки.",
      },
      {
        title: "Відкриті / неприродні питання для клубів",
        tone: "warn",
        quote: "Can you choose new employees?",
        text: "Такі питання гублять логіку. Краще чіткі реальні вміння.",
        bullets: [
          "Taxi: Can you drive? · use a map? · talk to people?",
          "Hotel: Can you speak English? · help guests? · answer the phone?",
          "Food club: Can you cook? · make a salad? · clean after cooking?",
          "Computer club: Can you use a computer? · play video games? · send an email?",
        ],
      },
      {
        title: "Немає чіткого фінального speaking output",
        tone: "warn",
        text: "Було багато хороших питань, але бракувало mini-task наприкінці: 5× I can… + 3× I can’t… + 3× Can you…? до вчителя. Без цього урок відчувається як відповіді на окремі питання, а не «я вмію говорити про skills».",
      },
    ],
    corrections: [
      {
        title: "Один орієнтир вимови, не «обери акцент»",
        tone: "tip",
        text: "Краще: ми орієнтуємося на British English у словнику, але ти маєш розуміти й American. Головне — говорити чітко, а не ідеально копіювати акцент. Не створювати тривогу «хто ти — British чи American».",
      },
      {
        title: "Accent / joke video = bonus 2′",
        tone: "tip",
        text: "Шотландський жарт і feather/steel веселі, але відводять від can/can’t. Лишати лише якщо основну speaking-ціль уже закрито.",
      },
      {
        title: "Активні food chunks",
        tone: "ok",
        text: "I can cook dinner. · I can make / bake a cake. · I can boil potatoes. Не розгортати окремий grammar урок про cook vs make.",
      },
    ],
    teacherGood: [
      "Урок комунікативний: can не як суха таблиця — одразу питання й відповіді про реальні вміння.",
      "Кілька разів повернулася до формули: після can нічого не змінюється — правильний пріоритет для Петра.",
      "Ролі й ситуації (taxi, hotel, clubs) — сильний матеріал; наступного разу краще одна ситуація глибше, ніж усі поверхнево.",
      "Почула запит на окремі pronunciation tasks і записала його.",
    ],
    teacherImprove: [
      "На початку: “Today you will say five things you can do and three things you can’t do. Then ask me three Can you…? questions.”",
      "Наприкінці — його monologue: I can cook / swim / cut hair / use a computer / speak a little English. I can’t drive / sew / ride a horse.",
      "Не змішувати topic lesson з accent lesson; відео — лише 2′ bonus після speaking-цілі.",
      "Менше про «правильний акцент»; більше про зрозумілість і один стабільний орієнтир.",
      "Не залишати speaking без завершення: один фінальний mini-task обов’язковий.",
    ],
    nextGoal:
      "Speaking project My Week and My Skills: розклад тижня + що вміє / не вміє + вихідні. Потім L49 — Yesterday (Past Simple story).",
    nextGrammar: [
      "I work from Tuesday to Thursday. · I work at a barbershop. · I usually start work at ten.",
      "My days off are Monday and Friday. · At the weekend, I sometimes play video games and study English.",
      "I can cut hair and cook dinner. · I can use a computer. · I can’t drive a car.",
    ],
    nextFlow: [
      {
        time: "L48 · 60′",
        title: "My Week and My Skills (speaking project)",
        text: "Не «ще один review». Фінал: тиждень + skills в одному monologue. Повторити Present Simple, days, frequency, at/on/in, can/can’t, jobs, hobbies, time.",
      },
      {
        time: "L49 · 60′",
        title: "Yesterday",
        text: "Коротка історія про вчора: was · got up · had · went · worked · played/watched. Один чіткий Past Simple outcome.",
      },
    ],
    homework: [
      "5× I can… і 3× I can’t… (правдиві).",
      "3 питання Can you…? для вчителя.",
      "Коротке голосове: What can you do?",
    ],
    resultHeading: "Головний результат",
    takeawayHeading: "Підсумок",
    takeaway:
      "Урок 47 був корисним і загалом успішним: Петро зрозумів базову граматику can/can’t, працював із питаннями й переносив їх на реальні вміння. Найбільший потенціал — role-play і speaking about skills. Основне покращення на майбутнє: одна граматична ціль + один словниковий блок + один фінальний speaking output. Для can/can’t цим output мав би бути короткий monologue: what I can do / what I can’t do.",
  },
  {
    id: "48",
    title: "Review · My week",
    topic: "Present Simple · week · WH-questions · do/does · speaking overload",
    lessonPath: "/lessons/48",
    lead:
      "Урок 48 добре виконав роль speaking-review: ви повторили Present Simple, days, frequency, work routine, WH-questions, do/does, Present Continuous і can. Найсильніша частина — персоналізовані питання про роботу, графік, звички й день. Але урок знову був перевантажений мікротемами (L47, timetable, at/on/in, how many, listen to, get, can, PC, ідіома, future preview, історія про ноутбук) — прогрес у moment-to-moment speaking є, а один чіткий фінальний монолог “My week” до кінця не сформувався.",
    signal:
      "WH-questions і реальний розклад уже краще. Далі — менше тем, більше завершеного output: 8 речень My week без підказок, потім L49 = Yesterday.",
    covered: [
      "Present Simple · work week · days off",
      "WH-questions · do / does",
      "frequency · time · at / on / in",
      "work vs job · barbershop routine",
      "Present Continuous questions (побічно)",
      "can · listen to · how many (мікротеми)",
      "idiom / travel / laptop story (стороннє)",
    ],
    result: [
      "швидше будує WH-questions з опорою: Where / What / When / Why / How often / What time / How many / How do they get…;",
      "починає відрізняти звичну дію й дію зараз: What do you…? vs What are you doing now?;",
      "розуміє Who is calling you? (who = підмет) хоча б через розбір;",
      "структура тижня: My week starts on Tuesday · ends on Sunday · I work from Tue to Thu · at the weekend · days off Mon & Fri · start/finish at…;",
      "work (дієслово) vs job (іменник): I am a barber · I work at a barbershop · I have a job · I start work at ten;",
      "швидша реакція в другій половині (напр. What time do you wake up?) — це теж прогрес.",
    ],
    strengths: [
      {
        title: "Більше правильних WH-questions",
        tone: "ok",
        text: "Найпомітніший прогрес: з опорою самостійно доходить до WH + auxiliary + subject + verb. Раніше плутав do/does, am/is/are з ordinary verbs і порядок слів.",
        bullets: [
          "Where do you live? · What do you usually eat for breakfast?",
          "When do they go to the gym? · Why does she study English?",
          "How often does he make coffee? · What time does your workday start?",
          "What music do you listen to? · How many books does she read a year?",
          "How do they get to work? · Where does your sister work?",
          "What are you doing now? · Why is she drinking coffee right now? · Who is calling you?",
        ],
      },
      {
        title: "Головний підмет у Who is calling you?",
        tone: "tip",
        quote: "Who is calling you?",
        text: "Спочатку тягнув питання навколо you, потім зрозумів: головний герой — who (невідома людина). Для A1 складно (немає do/does), але сам розбір — хороший крок. Далі — через 2–3 пари-приклади, без довгого аналізу «хто підмет».",
      },
      {
        title: "Структура тижня",
        tone: "ok",
        text: "Саме та speaking-ціль, яку планували для review: будні, вихідні, час початку/кінця роботи.",
        bullets: [
          "My week starts on Tuesday. · My week ends on Sunday.",
          "I work from Tuesday to Thursday. · I work at the weekend.",
          "My days off are Monday and Friday.",
          "I start work at ten. · I finish work at…",
        ],
      },
      {
        title: "work vs job",
        tone: "ok",
        text: "Розібрали: I am a barber. · I work at a barbershop. · I have a job. · I start work at ten. Це закриває помилки на кшталт I start job / I work a barber.",
      },
      {
        title: "Швидша реакція",
        tone: "ok",
        quote: "What time do you wake up?",
        text: "У другій половині питання йшли швидше. Важливо підкреслювати: швидкість реакції — теж прогрес, не лише «безпомилковість».",
      },
    ],
    gaps: [
      {
        title: "Days / days off / on ще не автоматичні",
        tone: "warn",
        text: "Плутає My day off is… / My days off are… · on Monday and Friday · Mondays · at the weekend · on the week · in a week / per week. Потрібна одна стабільна система.",
        pairHead: { left: "Хоче сказати", right: "Модель" },
        pairs: [
          { left: "один вихідний", right: "My day off is Monday." },
          { left: "два вихідні", right: "My days off are Monday and Friday." },
          { left: "не працюю по понеділках", right: "I don’t work on Mondays." },
          { left: "з вівторка по четвер", right: "I work from Tuesday to Thursday." },
          { left: "на вихідних (загалом)", right: "I work at the weekend." },
          { left: "скільки днів на тиждень?", right: "How many days a week do you work?" },
        ],
        bullets: [
          "I work at the weekend. ≠ I work every weekend. ≠ I work on Sundays.",
        ],
      },
      {
        title: "Порядок у довгих питаннях",
        tone: "warn",
        text: "Схему знає, але губиться на довгих питаннях. Не пояснювати всі WH знову — одна «доріжка»: Question word + do/does + subject + verb + extra.",
        bullets: [
          "What time + does + your workday + start?",
          "How often + does + he + make coffee?",
          "What music + do + you + listen to?",
        ],
      },
      {
        title: "listen to як chunk",
        tone: "tip",
        quote: "What music do you listen?",
        text: "Закріпити: listen to music · listen to me · listen to your teacher · What music do you listen to? Не пояснювати через «говорити до музики» — один словниковий блок.",
      },
      {
        title: "Who is calling you? — без надмірного аналізу",
        tone: "tip",
        text: "Достатньо: He is calling you. → Who is calling you? + 2–3 пари: Who is cooking? · Who is talking? · Who is calling Anna?",
      },
      {
        title: "Немає фінального монологу My week",
        tone: "warn",
        text: "Багато speaking moment-to-moment, але під кінець не було чіткого: «Ось твоя розповідь про тиждень без підказок» (8 речень).",
      },
    ],
    corrections: [
      {
        title: "finish work / finish cooking",
        tone: "warn",
        text: "Природно: What time do you finish work? · What time do they finish cooking? Finish to cook — не основна модель. Зараз не розводити правило «два дієслова + to/-ing» — він ще плутає to + verb і -ing.",
      },
      {
        title: "Pattern замість «хто головний?»",
        tone: "tip",
        text: "Для What time does your workday start? швидше: My workday starts at ten. → What time does your workday start? Техніка «хто головний?» інколи перетворює просте питання на довгий розбір.",
      },
      {
        title: "Сторонні блоки після speaking",
        tone: "tip",
        text: "Ідіома kill two birds with one stone і довга історія про ноутбук — теплий контакт, але краще останні 2′ після фінального speaking task.",
      },
    ],
    teacherGood: [
      "Реально ~70% speaking: тиждень, робочі дні, days off, час, барбер, звички, їжа, зал, музика, книги, сестра, дзвінки — напрям, якого просив учень.",
      "Використала його реальний розклад (Tue–Thu, barbershop, Mon & Fri off, start at ten) — ефективніше за абстрактного офісного працівника.",
      "Давала шанс спробувати ще раз («Спробуй ще раз» · «Хто тут головний?» · «Не поспішай» · «Ти почав правильно») — сильна сторона методики.",
      "Відмічала конкретний прогрес («Це було дуже швидко» · «Красавчик») — важливо, бо він часто сумнівається («не може так звучати»).",
    ],
    teacherImprove: [
      "Не починати review з великого L47 / jobs / friends / destination / how far… Одразу: “Today’s goal: tell me about your real week and ask me about mine.” Перші 10′ — 5 коротких питань про schedule.",
      "В одному уроці не повторювати «весь світ» (can, appearance, possessives, PC, idiom, travel, future preview, laptop). Під кінець — обов’язковий monologue без підказок.",
      "Менше «головного героя» на кожному питанні — більше готових pattern-пар.",
      "Не змішувати finish work / finish cooking / finish to cook зараз.",
      "Сторонні блоки — лише після фінального speaking.",
    ],
    nextGoal:
      "Закрити My week: 8 речень без підказок. Потім L49 — вузький Yesterday (Past Simple story), не великий review.",
    nextGrammar: [
      "My week starts on… · I work from… to… · I work at…",
      "I usually start work at… · I finish work at… · My days off are…",
      "At the weekend, I… · I usually / often / sometimes / never…",
    ],
    nextFlow: [
      {
        time: "Якщо ще L48",
        title: "Tell me about your week in 8 sentences",
        text: "Опора: starts on… · work from…to… · work at… · start/finish at… · days off… · weekend… · frequency. Потім лише 3 correction points: on Mondays / at the weekend · I work at a barbershop · What time does… start?",
      },
      {
        time: "L49 · 60′",
        title: "Yesterday (вузько)",
        text: "5′: What days do you work? What do you do at the weekend? → одразу What did you do yesterday? Фінал: got up · had · went · worked · watched/played · went to bed. Закрити дірку після L43–44: Past як історія, не окремі форми.",
      },
      {
        time: "Формула далі",
        title: "5 → 10 → 30 → 10",
        text: "5′ review → 10′ потрібні форми → 30′ speaking around one topic → 10′ final monologue → короткий feedback.",
      },
    ],
    homework: [
      "Написати 8 речень My week (підкреслити days / at·on·in / frequency).",
      "Voice 40–60 с: Tell me about your week.",
      "4 питання про тиждень учителя (What time / How often / Do you… / What do you…).",
    ],
    resultHeading: "Що учень уже вміє",
    takeawayHeading: "Підсумок",
    takeaway:
      "Урок 48 був хорошим за кількістю speaking: Петро говорив, ставив питання й пробував структури. Прогрес у WH-questions і do/does відчутний. Наступний крок — менше тем за урок, більше завершеного output. Найефективніша формула зараз: 5′ review → 10′ форми → 30′ speaking around one topic → 10′ final monologue → короткий feedback.",
  },
  {
    id: "61",
    title: "Gym · vocab start",
    topic: "gym vocabulary · song · picture · Present Simple start",
    lessonPath: "/lessons/61",
    lead:
      "Урок 61 відкрив тему gym і дав Петру багато нових слів через пісню, short і картки. Робота була жива й персоналізована, але більшість часу пішла на переклад пісні й розпізнавання лексики. Повний speaking-результат (монолог про зал або діалог із тренером) не з’явився — і це узгоджується з тим, що матеріал L61 свідомо перенесено на наступний урок.",
    signal:
      "Лексику вже ввели. Наступний урок — тільки speaking з уже знайомими gym-словами: 6–8 речень My gym / At the gym, без нових етимологій і без довгого line-by-line перекладу.",
    covered: [
      "Song · Petro's Morning Press (переклад рядків)",
      "Gym short · sets / reps / dumbbells / treadmill",
      "Flashcards · machine · weights · workout · stretch · warm up",
      "Picture · locker · treadmill · bench · exercise bike",
      "What does Petro do? (розбір питання)",
      "Poster labels · numbered items",
      "HW · flashcards (продовження на наступному уроці)",
    ],
    result: [
      "почув і впізнав багато gym-слів у пісні й short (сам сказав, що знайомі майже всі);",
      "добре переклав gist рядка Now we go and begin → «зараз починаємо»;",
      "почав описувати картинку: locker, He is running, train my legs, water bottle, close the locker;",
      "почув контраст fit / slim, healthy / health, stretch / warm up / workout;",
      "фінальний speaking-результат уроку ще не зібрано — свідомо продовжити на наступному занятті.",
    ],
    strengths: [
      {
        title: "Gist пісні й впізнавання слів",
        tone: "ok",
        quote: "Майже всі.",
        text: "Після прослуховування сказав, що впізнає майже всі слова, і пішов перекладати рядок за рядком. Для A1 це сильний listening-вхід: не дослівна точність, а «багато слів уже знайомі».",
      },
      {
        title: "Now we go and begin",
        tone: "ok",
        quote: "Зараз починаємо.",
        text: "Самостійно згорнув фразу в природний gist, без дослівного «зараз ми йдемо і починаємо». Це саме той тип розуміння, який варто хвалити.",
      },
      {
        title: "Картинка: дія зараз",
        tone: "ok",
        quote: "He is running.",
        text: "Коли питали, що Петро робить на картинці в даний момент, відповів Present Continuous. Для сцени «зараз» це правильна модель: He is running on the treadmill.",
      },
      {
        title: "Спроби повних дій з предметами",
        tone: "ok",
        text: "Уже тягнеться до коротких action-речень, навіть якщо форма ще нестабільна.",
        bullets: [
          "I take it in my hand and lift…",
          "I can train my legs on the exercise bike.",
          "And then I close the locker.",
          "Drink water. / water bottle",
        ],
      },
    ],
    gaps: [
      {
        title: "Активна лексика ще слабша за пасивну",
        tone: "warn",
        text: "Багато слів упізнає, але назвати сам важко: machine, dumbbells, kettlebells, gloves, clothes, membership. На наступному уроці — production, не ще один великий input.",
        pairHead: { left: "Було на уроці", right: "Модель для drill" },
        pairs: [
          { left: "машина / car?", right: "machine" },
          { left: "гантелі (важко згадати)", right: "dumbbells" },
          { left: "гирі → cattle bells", right: "kettlebells" },
          { left: "одяг → close / coat", right: "clothes · put my clothes in the locker" },
          { left: "wait / easy wait", right: "weights · light weights" },
        ],
      },
      {
        title: "Chunks для залу",
        tone: "warn",
        text: "Окремі слова є, сталих сполучень ще мало. Тренувати готові фрази, не етимологію.",
        pairHead: { left: "Хоче сказати", right: "Chunk" },
        pairs: [
          { left: "іти на тренування", right: "I go to the gym. / I work out." },
          { left: "робити workout", right: "I do a workout. / I have a workout." },
          { left: "бігати як хобі", right: "I go running." },
          { left: "розігрітися / розтягнутися", right: "I warm up. / I stretch." },
          { left: "на біговій доріжці", right: "on the treadmill" },
          { left: "у залі / на занятті", right: "at the gym" },
        ],
      },
      {
        title: "What does…? ще з опорою",
        tone: "tip",
        quote: "What does Petro do?",
        text: "Схему WH + does + subject + verb розбирали довго. Знає ідею he/she → does, але в говорінні ще потрібна коротка доріжка, без розбору «додаткове дієслово» щоразу.",
        bullets: [
          "What does Petro do at the gym?",
          "He runs. · He lifts weights. · He does a workout.",
        ],
      },
      {
        title: "Немає фінального speaking-результату",
        tone: "warn",
        text: "Було багато коротких відповідей і описів предметів, але не було завершеного: Tell me about the gym in 6–8 sentences або рольової гри з тренером. Це головна дірка уроку — і логічна ціль наступного.",
      },
    ],
    corrections: [
      {
        title: "kettlebells, не cattle bells",
        tone: "warn",
        text: "На уроці прозвучало cattle bells «як чайник». Правильно: kettlebell / kettlebells (від kettle = чайник). Ідея «форма як чайник» ок, написання — kettlebells. У матеріалі уроку вже так і записано.",
      },
      {
        title: "Картинка «зараз» → Present Continuous",
        tone: "warn",
        text: "Питання What does Petro do here? для сцени в моменті змішує Present Simple зі сценою now. Для A1 чіткіше: What is Petro doing? → He is running on the treadmill. Present Simple лишити для звички: What does he do at the gym? → He runs / He lifts weights.",
        pairHead: { left: "Звичка", right: "Зараз на картинці" },
        pairs: [
          {
            left: "What does he do at the gym?",
            right: "What is he doing?",
          },
          {
            left: "He runs. He lifts weights.",
            right: "He is running on the treadmill.",
          },
        ],
      },
      {
        title: "You are so strong",
        tone: "tip",
        text: "У прикладах прозвучало You so smart / You so strong. Для моделі з so потрібно be: You are so strong. · It’s so funny. Інакше учень закріпить форму без are/is.",
      },
      {
        title: "exercise / exercises / workout",
        tone: "tip",
        text: "На уроці вийшло майже «exercise = домашня зарядка, workout = зал». Для A1 простіше й точніше так: do exercise = фізична активність загалом; do exercises = окремі вправи; do a workout / work out = тренування (часто в залі). Exercise не лише «вдома».",
        pairHead: { left: "Модель", right: "Коли" },
        pairs: [
          { left: "I do exercise every day.", right: "активність загалом" },
          { left: "I do these exercises.", right: "конкретні рухи" },
          { left: "I do a workout at the gym.", right: "тренування" },
          { left: "I work out twice a week.", right: "дієслово work out" },
        ],
      },
      {
        title: "health / healthy · Health is wealth",
        tone: "tip",
        text: "У пісні Health is wealth. Health — іменник «здоров’я»; healthy — прикметник «здоровий». Feel healthy all day long. Багатий розбір rich vs wealth для A1 зайвий: достатньо «Health is wealth = здоров’я — це багатство».",
      },
      {
        title: "How many sets…?",
        tone: "tip",
        quote: "How much sets do you use?",
        text: "Sets — злічуване. Модель: How many sets do you do? · How many reps?",
      },
    ],
    teacherGood: [
      "Сильна персоналізація: пісня Petro's Morning Press одразу про учня — реакція була тепла («дуже класно»).",
      "Помітила вдалий gist Now we go and begin і назвала конкретно, що саме добре.",
      "Вчасно обрізала глибокий розбір пісні: «it's enough for now… дуже багато матеріалу» — правильне рішення.",
      "Давала шанс згадати слово перед карткою (machine, dumbbells, workout) і хвалила конкретні влучання (fit, healthy, membership).",
      "Чітке ДЗ: flashcards у homework; урок свідомо продовжується наступного разу.",
    ],
    teacherImprove: [
      "Пісню тримати як 3–5′ warm-up: listen → 5 ключових слів → chorus. Line-by-line переклад seek/wealth/power through the pain забрав час від speaking-цілі.",
      "Не змішувати на картинці What does he do? і «зараз». Окремо: habit = Present Simple; picture now = Present Continuous.",
      "Після кожної корекції — повне повторення учнем: I put my clothes in the locker. · I close the locker. · I work out at the gym.",
      "Наступний блок L61 вести як speaking-урок: 10′ vocab reactivation → 15′ picture sentences → 15′ My gym monologue / trainer dialogue. Без нових історій і етимологій.",
      "Перевірити написання перед тим, як учень записує нове слово (kettlebells).",
    ],
    nextGoal:
      "Закрити L61 speaking: Петро описує зал і коротку рутину (6–8 речень) або грає короткий діалог із тренером.",
    nextGrammar: [
      "at the gym · on the treadmill · on the bench",
      "I go to the gym. · I work out. · I go running.",
      "I warm up. · I stretch. · I lift weights. · I use dumbbells.",
      "What does he do at the gym? / What is he doing?",
    ],
    nextFlow: [
      {
        time: "5′",
        title: "Flashcard reactivation",
        text: "Тільки production: dumbbells, kettlebells, treadmill, bench, locker, stretch, warm up, workout. UA → EN, без пояснень.",
      },
      {
        time: "10′",
        title: "Picture sentences",
        text: "На poster: He is running on the treadmill. · The dumbbells are on the floor. · She puts her clothes in the locker. · He is lying on the bench.",
      },
      {
        time: "15′",
        title: "My gym · 6–8 sentences",
        text: "Опора: I go to the gym… · I warm up… · I run on the treadmill… · I lift… · I stretch… · I drink water… Потім без підказок.",
      },
      {
        time: "10′",
        title: "Mini dialogue with trainer",
        text: "Do you warm up? · How long do you run? · Do you lift weights? · Can you help me with this machine? Short answers + 1 full sentence.",
      },
      {
        time: "5′",
        title: "Feedback",
        text: "Лише 3 точки: at the gym / on the treadmill · dumbbells · I work out / I go running.",
      },
    ],
    homework: [
      "Flashcards HW61 щодня по 5–7 хв до наступного уроку.",
      "Написати 6 речень: At the gym I…",
      "Voice 40–60 с: Tell me about the gym.",
    ],
    resultHeading: "Що вже є після уроку 61",
    takeawayHeading: "Підсумок",
    takeaway:
      "Урок 61 добре відкрив тему gym і дав Петру великий пасивний словник, але speaking ще попереду. Найцінніше з уроку — персональна пісня, впізнавання слів і перші action-фрази з картинки. Наступний крок вузький: активувати вже введені слова в одному завершеному speaking-результаті, без нових глибоких пояснень.",
  },
  {
    id: "62",
    title: "Gym · again",
    topic: "gym recall · picture · can · Present Simple · membership",
    lessonPath: "/lessons/62",
    lead:
      "Урок 62 закрив матеріал залу за одну годину: Петро згадував слова з уроку 61, збирав речення по картинці, пройшов can і Present Simple і дограв обидва діалоги — лавка і абонемент. Темп йому підійшов. Вільний монолог My gym так і не прозвучав цілим шматком: речення були, але кожне з підказкою.",
    signal:
      "Зал як тема закритий достатньо, щоб іти в урок 63. На старті 63 — лише 5 хвилин трьох фраз, які сьогодні ще розсипались: twice a week · I am done · I want to be.",
    covered: [
      "Recall слів уроку 61 · dumbbells · set · reps · warm up",
      "Картинка · is running · treadmill · locker · yoga mat · exercise bike",
      "Imperatives · can/can't · Present Simple +/−/?",
      "True/False · towel / water bottle · on the treadmill",
      "Переклад · Monday · Sunday · twice a week · want to be",
      "Відео 8a · Are you done? · three more sets · share",
      "Відео 8b · membership · monthly · included · day pass",
    ],
    result: [
      "згадав сам або майже сам: dumbbells, set/sets, reps, light weights, train my legs, rest day, workout partner, treadmill, water bottle, towel, locker, membership, stretch, warm up;",
      "на картинці зловив «зараз»: Is running, і після підказки зібрав on the treadmill, get fit, warm up and stretch, bag in the locker;",
      "зібрав кілька повних моделей: He doesn't go to the gym on Sunday. · She loves running. · I want to be strong. · twice a week;",
      "дограв абонемент до кінця: monthly, €40, pool isn't included, sauna is extra, day pass €10, I'll take the monthly, fill out this form, at the entrance;",
      "сам сказав, що не чекав, що буде готовий, і що швидкий темп йому підійшов.",
    ],
    strengths: [
      {
        title: "Слова з минулого уроку вилізли",
        tone: "ok",
        quote: "Dumbbells. Set. Reps. Light weights.",
        text: "Це вже не перше знайомство. Dumbbells, set, reps, light weights, rest day, workout partner, treadmill, towel, locker, membership він дотягував сам, хай і через криву вимову. Для уроку 62 це був правильний старт.",
      },
      {
        title: "Картинка «зараз»",
        tone: "ok",
        quote: "Is running.",
        text: "Коли його зупинили на «Petro run», він сам перейшов у момент: is running. Далі з опорою: on the treadmill, The trainer helps him get fit, warm up and stretch, His mat is on the floor.",
      },
      {
        title: "Повні речення після однієї поправки",
        tone: "ok",
        text: "Кілька моделей він зібрав цілком, не окремим словом.",
        bullets: [
          "He doesn't go to the gym on Sunday.",
          "I go to the gym twice a week.",
          "She loves running.",
          "I want to be strong.",
          "I think I will take the monthly membership.",
        ],
      },
      {
        title: "Абонемент дограли",
        tone: "ok",
        quote: "Monthly, please.",
        text: "Рольова гра з рецепції пройшла від Hello до Enjoy your workout: monthly / yearly, що входить, басейн не входить, сауна extra, day pass, expensive, ID, форма, entrance, години роботи. Для A1 це завершений діалог, не набір слів.",
      },
      {
        title: "Темп",
        tone: "ok",
        quote: "I like we do it faster.",
        text: "Він прямо сказав, що не думав, що буде готовий, і що швидка робота без довгих пояснень йому підійшла. Урок закінчився рівно в час, матеріал уроку 62 пройдений.",
      },
    ],
    gaps: [
      {
        title: "Слово є, речення ще з діркою",
        tone: "warn",
        text: "Називає предмет, але збирає фразу криво. Це вже не «не знає слово», а дірка в chunk.",
        pairHead: { left: "Сказав", right: "Модель" },
        pairs: [
          { left: "twice on week", right: "twice a week" },
          { left: "I want be strong", right: "I want to be strong" },
          { left: "she loves run", right: "She loves running" },
          { left: "I done", right: "I am done" },
          { left: "my back in the locker", right: "my bag / my backpack" },
          { left: "at the team", right: "at the gym" },
          { left: "She like sport", right: "She likes sport" },
        ],
      },
      {
        title: "Three more ≠ more than three",
        tone: "warn",
        quote: "I still have three more sets.",
        text: "Він почув three more як «більше ніж три». На уроці це розібрали, але фраза ще не автоматична. Модель коротка: one more · two more sets · three more sets = ще один / ще два / ще три.",
      },
      {
        title: "Can + дієслово без -ing",
        tone: "warn",
        text: "Після can тягне stretching. Питання What can he do? → He can warm up and stretch. Так само: I can swim. · I can't lift heavy weights.",
      },
      {
        title: "Вільного монологу немає",
        tone: "tip",
        text: "Речень про зал було багато, але кожне виростало з питання або з українського речення. Цілого Tell me about your gym у 6–8 реченнях без підказки не було. Для уроку 63 це вже не окреме заняття: 5 хвилин на старті, і далі study habits.",
      },
    ],
    corrections: [
      {
        title: "Go ahead — це не «користуйся»",
        tone: "warn",
        text: "Go ahead = давай, починай. «Користуйся» = use: You can use it. · Can we share this machine? Якщо лишити українське «користуйся» на Go ahead, він запише не ту пару.",
      },
      {
        title: "Workout і do a workout",
        tone: "warn",
        text: "Він сказав do workout, і це прибрали до голого workout. Обидві робочі моделі краще лишити поруч, щоб не стерти правильну.",
        pairHead: { left: "Модель", right: "Коли" },
        pairs: [
          { left: "I work out at the gym.", right: "дієслово" },
          { left: "I do a workout.", right: "іменник, з a" },
          { left: "a workout partner", right: "партнер по тренуванню" },
        ],
      },
      {
        title: "I am done",
        tone: "warn",
        text: "Are you done with the bench? → Yes, I am done. Не I done і не I finish як єдина заміна. Done тут уже готовий шматок з am/are, без лекції про дієприкметник.",
      },
      {
        title: "Included і open — одним реченням",
        tone: "tip",
        text: "Пояснення «врахований / дієприкметник / пасив» у середині абонемента він не взяв: «щось ти кажеш». Йому вистачає двох готових рядків: The pool isn't included. · The sauna is extra. · We are open from 7 a.m. to 10 p.m.",
      },
      {
        title: "Fit — це форма, не тільки «накачаний»",
        tone: "tip",
        text: "Get fit = стати у формі, бути в хорошій фізичній формі. «Накачаний» звужує слово. The trainer helps him get fit.",
      },
      {
        title: "Warm і hot",
        tone: "tip",
        quote: "Warm up.",
        text: "Hot = гарячий. Warm = теплий. Warm up = розігрітися. Він їх змішав на початку і до кінця уроку вже казав warm up сам. Цю пару варто лишити як є.",
      },
    ],
    teacherGood: [
      "Почала з пригадування, а не з нового списку: dumbbells, set, reps, machine vs car, warm vs hot.",
      "Впіймала різницю, яку легко злити: battle rope і jump rope / skipping rope, car і machine, three more і more than three.",
      "Після промаху давала зібрати ціле речення: Sunday, twice a week, loves running, want to be, will take.",
      "Абонемент довели до кінця, а не зупинились на першій фразі.",
      "Темп збігся з тим, чого він просив: швидко, без довгої демагогії, усі завдання уроку встигли.",
    ],
    teacherImprove: [
      "«Користуйся» лишати для use. Go ahead окремо: давай, починай.",
      "Не прибирати do з do a workout. Показати дві моделі і зупинитись.",
      "I am done, isn't included, we are open — дати як фразу. Розбір дієприкметника в рольовій грі він не тримає.",
      "Після кожної поправки — його повне речення вголос, один раз: I put my bag in the locker. · She loves running. · I am done.",
      "На уроці 63 не відкривати зал заново. Три фрази на старті, далі why/because і Let's / Shall we.",
    ],
    nextGoal:
      "Урок 63: звички навчання (why / because) і пропозиції (Let's / Shall we). Зал лише п'ятьма хвилинами на старті.",
    nextGrammar: [
      "I go to the gym twice a week. · I want to be strong. · I am done.",
      "Why do you study English? · Because…",
      "Let's… · Shall we…? · That's a great idea. · Sorry, I don't like it.",
    ],
    nextFlow: [
      {
        time: "5′",
        title: "Три фрази із залу",
        text: "Тільки ці, без нових слів: I go to the gym twice a week. · I want to be strong. · Are you done? — I am done. Якщо сказав — одразу в урок 63.",
      },
      {
        time: "25′",
        title: "Study habits",
        text: "Картинки A–L, why і because, Bianca. Говоріння з учителем: Do you…? і відповідь із because.",
      },
      {
        time: "25′",
        title: "Suggestions",
        text: "Фото A–C, аудіо 9.16–9.18, розмова Olivia і Dylan удвох, шість справ на вихідні. Групової роботи немає.",
      },
      {
        time: "5′",
        title: "Одне речення на вихід",
        text: "Або Because I need English for my job. Або Let's go to the park on Saturday morning.",
      },
    ],
    homework: [
      "Те саме, що після уроку 61: картки залу 5–7 хв.",
      "Шість речень At the gym, з цими трьома всередині: twice a week · I want to be · my bag is in the locker.",
      "Voice 40–60 с: Tell me about the gym.",
    ],
    resultHeading: "Що вже є після уроку 62",
    takeawayHeading: "Підсумок",
    takeaway:
      "Урок 62 зробив те, чого не вистачало після 61: Петро діставав слова сам і збирав з них речення, включно з цілим діалогом про абонемент. Темп йому підійшов. Лишились не нові теми, а кілька кривих шматків: twice a week, I am done, I want to be, bag не back. Їх вистачить на п'ять хвилин. Далі — урок 63.",
  },
  {
    id: "64",
    title: "Study habits · again",
    topic: "word order · because · listening · Let's / Shall we",
    lessonPath: "/lessons/64",
    lead:
      "Урок 64 мав багато матеріалу й показав реальне розуміння: Петро правильно пояснив порядок слів у питаннях із be і do, зрозумів зміст діалогу й сам склав How often do you go…?. Але урок був надто швидкий і перевантажений, фінального speaking не було.",
    covered: [
      "Review · take an exam · pass/fail · do homework · dictionary · know the answer · can't remember · write on the board",
      "Речення зі вставними словами · вичитати й зрозуміти",
      "Порядок слів · why · is · do · because",
      "Listening 9.14–9.15 · переказ діалогу",
      "П'ять питань про study habits · опис фото · What can you do…?",
      "Let's… · Shall we…? · Where/When/What shall we…? · записи 9.16–9.18",
      "Домашка · впорядкувати речення з аудіо · без окремої speaking-цілі",
    ],
    result: [
      "сам пояснив питання: WH, далі to be, бо це питання, далі subject; для Why do you study English? розклав WH + do + subject + study + English;",
      "сам склав How often do you go in classroom? — виправити лишилось лише in → to;",
      "переказав діалог про Pierre та Ezma: подорожі, фільми, навчання через гру, в клас не ходить, бо зайнятий;",
      "розрізняє I went there last week і I was there;",
      "згадав do homework, go to the library, take an exam, pass an exam, use a dictionary; домашку не робив і одразу сказав I didn't.",
    ],
    resultHeading: "Що вже є після уроку 64",
    strengths: [
      {
        title: "Порядок слів у питаннях",
        tone: "ok",
        quote: "WH + do + subject + study + English.",
        text: "Найсильніша частина уроку. Він сам пояснив: питання починається з WH, далі to be, бо це питання, далі subject. Для Why do you study English? розклав WH + do + subject + study + English. Порівняно з уроком 48, де він часто плутав порядок, це справжній прогрес.",
      },
      {
        title: "Своє питання",
        tone: "ok",
        quote: "How often do you go in classroom?",
        text: "Структура How often + do + subject + verb уже правильна. Виправити треба було лише прийменник: to the classroom, не in classroom.",
      },
      {
        title: "Зміст слухання",
        tone: "ok",
        text: "Він переказав діалог про Pierre та Ezma: Ezma любить подорожі й користується англійською, Pierre хоче дивитися фільми, вчиться через гру і в клас не ходить, бо дуже зайнятий. Переказ прозвучав українською, хоча питання було what did you get from the dialogue?",
      },
      {
        title: "Минулий час і словник",
        tone: "ok",
        quote: "I was there. I didn't.",
        text: "На «я був там» сказав I was there і відділив це від I went there last week. Зі словника дістав do homework, go to the library, take an exam, pass an exam, use a dictionary. Домашку не робив і сказав це одразу: I didn't.",
      },
    ],
    gaps: [
      {
        title: "Артиклі і готові шматки",
        tone: "warn",
        text: "Слово є, але артикль або прийменник відпадає. Can't remember краще не розбирати, а дати одним chunk: Sorry, I can't remember the word.",
        pairHead: { left: "Сказав", right: "Модель" },
        pairs: [
          { left: "Take ex / Date of ex", right: "take an exam / the date of the exam" },
          { left: "Fail on exam", right: "fail an exam" },
          { left: "Don't remember word", right: "Sorry, I can't remember the word" },
          { left: "Now answer", right: "know the answer" },
          { left: "I can relax in living room", right: "I can relax in the living room" },
          { left: "Because it is my house", right: "Because it is near my house" },
        ],
      },
      {
        title: "Опис фото",
        tone: "warn",
        text: "Для картинки потрібен Present Continuous. See і watch він змішав. У фразі про їжу випали підмет і модальне дієслово, бо місце не було назване.",
        pairHead: { left: "Сказав", right: "Модель" },
        pairs: [
          { left: "People sit on restaurant", right: "People are sitting in a restaurant." },
          { left: "I can see a watch", right: "I can watch a film." },
          { left: "In restaurant eaty food", right: "I can eat tasty food in the restaurant." },
        ],
      },
      {
        title: "Питання за ключовим словом",
        tone: "warn",
        text: "Like він сприйняв як be, а do змішав із питанням про причину. Where і When шукав за словом, а не за тим, що треба запитати.",
        pairHead: { left: "Сказав", right: "Модель" },
        pairs: [
          { left: "What do you like that game?", right: "Why do you like that game? / Do you like that game?" },
          { left: "Where do you go to class? … When do you go…?", right: "Do you go to a class?" },
        ],
      },
      {
        title: "Let's / Shall we",
        tone: "warn",
        text: "Він назвав їх shell і пояснив Let's як речення з двома дієсловами. Після Let's стоїть дієслово без to, і цього він не побачив. «Я нічого не зрозумів» тут означає, що він не зловив вашу англійську, а не вирок темі. Фразу про те, що зробили більше ніж один урок, сказали ви.",
      },
      {
        title: "Говоріння без фіналу",
        tone: "tip",
        text: "Приблизно 25–30% уроку — його голос, і це короткі відповіді. Решта — читання, слухання, розбір і виправлення. Для цього уроку так можна, але до цілі «70% speaking» далеко. П'ять питань про study habits були лише стартом: він склав приблизно три. Цілих 5–6 речень про те, як він вчить англійську, не було. Важко також вставити пропущене слово в діалог без підказки.",
      },
    ],
    corrections: [
      {
        title: "Shall — два шаблони, без суперечностей",
        tone: "warn",
        text: "На уроці прозвучало кілька різних формул: «Let's go — це напрямок», «to go — це напрямок», «Shall we go something?». Для цього рівня достатньо двох фраз. Після Let's і Shall we дієслово без to. Тег Let's go, shall we? тут допустимий, але вводити його додатково не потрібно.",
        pairHead: { left: "Фраза", right: "Що це" },
        pairs: [
          { left: "Let's go to the cinema.", right: "пропозиція" },
          { left: "Shall we go to the cinema?", right: "те саме питанням" },
        ],
      },
      {
        title: "Can't remember і don't remember",
        tone: "warn",
        text: "Пояснення було плутаним. Обидва варіанти правильні. Can't remember підкреслює, що не вдається пригадати саме зараз. Йому достатньо одного chunk: Sorry, I can't remember the word.",
      },
      {
        title: "Фрази, які він може повторити за вами",
        tone: "warn",
        text: "Він повторює те, що чує від вас. На уроці прозвучало Did you got it?, a study habit і do you just have two days off per week in a week?",
        pairHead: { left: "Прозвучало", right: "Краще" },
        pairs: [
          { left: "Did you got it?", right: "Did you get it?" },
          { left: "a study habit", right: "study habits" },
          { left: "two days off per week in a week", right: "two days off a week" },
        ],
      },
    ],
    teacherGood: [
      "Схема «WH-слово → допоміжне дієслово → підмет → основне дієслово» спрацювала: він сам застосував її в Why do you study English?",
      "Кілька разів відсилали до сенсу речення: «що вона знає?», «хто тут головний?». Він знаходив відповідь сам.",
      "Because показали як нове речення зі своїм підметом і дієсловом, і його відповіді це підтвердили.",
      "Інтонація з піднесенням і німі літери (answer, know) були вчасними.",
      "Коли він не пам'ятав слово, давали контекст, а не готову відповідь.",
    ],
    teacherImprove: [
      "За один урок було забагато: словник, речення, WH, because, listening 14–15, speaking, Let's / Shall we, listening 16–18 і домашка. Краще було зупинитись після порядку слів і because, а suggestions лишити на наступний.",
      "Shall пояснити двома фразами і зупинитись. Не змішувати «напрямок» і Shall we go something?",
      "Can't remember не розбирати довго. Один chunk: Sorry, I can't remember the word.",
      "Стежити за своїми фразами: Did you get it? · study habits · two days off a week.",
      "П'ять питань про study habits довести до 5–6 його речень про те, як він вчить англійську.",
      "Коли він каже «я нічого не зрозумів», він не зловив вашу англійську. Повторити ту саму думку простіше, не лишати репліку.",
      "Звук не був спільний, довелось перемикати демонстрацію, були перебої зі світлом. Це не помилка пояснення, але ритм рветься. Після такої паузи — коротка зупинка, щоб повернути фокус.",
    ],
    nextGoal: "Одна ціль: Why do you study English? How do you study?",
    nextGrammar: [
      "Why + do/does + subject + verb.",
      "I study English because…",
      "Let's go to the cinema. · Shall we go to the cinema?",
      "Sorry, I can't remember the word.",
    ],
    nextFlow: [
      {
        time: "5′",
        title: "Шість–вісім фраз",
        text: "Проговорити вголос: take an exam, pass an exam, fail an exam, do homework, can't remember the word, use a dictionary.",
      },
      {
        time: "10′",
        title: "Питання з why",
        text: "Ще раз схема: Why + do/does + subject + verb. Чотири речення на переклад з української.",
      },
      {
        time: "10′",
        title: "Because",
        text: "Три власні відповіді: I study English because….",
      },
      {
        time: "15′",
        title: "Speaking",
        text: "Він розповідає про себе: чому вчить, як вчить, як часто, де. Ви ставите уточнювальні питання.",
      },
      {
        time: "10′",
        title: "Let's і Shall we",
        text: "Лише два шаблони і один міні-діалог: він пропонує, ви відповідаєте Great idea або Sorry, I don't like it.",
      },
      {
        time: "5′",
        title: "Підсумок",
        text: "Ще раз коротка розповідь про своє навчання. Три виправлення, не більше.",
      },
    ],
    homework: [
      "Те, що вже задано: впорядкувати репліки з аудіо 9.18, Olivia і Dylan. Це стоїть на HW64.",
      "Нову письмову купу не додавати. 5–6 речень про своє навчання мають прозвучати на наступному уроці, не вдома.",
    ],
    takeawayHeading: "Підсумок",
    takeaway:
      "Урок 64 показав, що порядок слів у питаннях уже його: він сам розклав Why do you study English? і зібрав How often do you go…?. Слухання він зрозумів. Не вистачило фіналу — цілої розповіді про те, як він вчить англійську — і зупинки на shall. Наступного разу одна ціль: Why do you study English? How do you study?",
  },
  {
    id: "65",
    title: "Cozy Christmas",
    topic: "Christmas words · picture · there is/are · listening",
    lessonPath: "/lessons/65",
    lead:
      "Головне на уроці 65 — що саме сказав Петро. Правильно прозвучали I like winter, but I don't like Christmas, I see a sofa, There is a big tree in my room, There are not many people і I don't like cold weather. Поруч багато зламаних фраз: I did like, I see peoples, the socks under TV, I like warm, December 25 of December, There are the lights on tree, I am у пропуску про mulled wine, It has got як Is it God?. Окремо — як ви вели урок: питання Do you like Christmas? він назвав некоректним, а частину ваших моделей теж треба поправити.",
    covered: [
      "Старт · How are you? · Do you like Christmas? · I liked / I used to like",
      "Три фото · ялинка, стіл, сніжна вулиця · опис кімнати",
      "Do you like winter? · дата Різдва · кольори",
      "Слова з карток · tree, star, lights, candle, ornament, snowflake, turkey, gingerbread, mulled wine, present, sleigh, cozy, snowy",
      "Моделі · There is / There are · I like · word order · пропуски",
      "Додаткове відео · hot chocolate · mulled wine",
      "Listening · день Анни · переказ українською · It has got",
      "Домашка · слова і речення з пам’яті в Telegram",
    ],
    result: [
      "правильно сказав сам: I like winter, but I don't like Christmas; I like winter when I see snow; I don't like cold;",
      "на фото правильно: I see a sofa. I see a table. I see a plant. Christmas tree. Fireplace. The TV is above. There are not many people. On the street. There are people on the street;",
      "у моделях правильно: There is a big tree in my room. I don't like cold weather. I give presents to my friends. There are candles on the table;",
      "після правки повторив I liked, але своє речення лишилось кривим: I like when as a child, as a kid;",
      "більшість нових слів повторив за вами, а не дістав сам: ornament, mulled wine, sleigh, turkey, gingerbread;",
      "слухання переказав українською; англійською після розбору зібрав It has got і I feel so happy.",
    ],
    resultHeading: "Що Петро сказав правильно",
    strengths: [
      {
        title: "Present Simple і like / don't like",
        tone: "ok",
        quote: "I like winter, but I don't like Christmas.",
        text: "Це правильне речення: like + іменник, don't like, but. Так само правильно: I like winter when I see snow. I don't like cold weather — після того, як склав модель. I give presents to my friends теж правильне. I like Christmas with my friends and my girlfriend граматично зібране, але час теперішній: якщо він має на увазі раніше, треба I liked Christmas with…",
      },
      {
        title: "I see + предмет",
        tone: "ok",
        quote: "I see a sofa. I see a table. I see a plant.",
        text: "Коли він ставить артикль a, фраза правильна. I see a plant — ок. Fireplace після підказки повторив правильно. The TV is above — коротко, але граматика ок, якщо далі зрозуміло above the socks.",
      },
      {
        title: "There is / There are у готовій моделі",
        tone: "ok",
        quote: "There is a big tree in my room.",
        text: "Порядок правильний: There is + a + прикметник + іменник + місце. There are candles on the table у пропуску теж правильно. There are not many people і There are people on the street — правильні після вашої моделі. Сам із нуля There are він на фото майже не ставив.",
      },
      {
        title: "Окремі правильні шматки",
        tone: "ok",
        text: "Правильно або майже правильно прозвучали: I liked після вашої правки; I did it once; in front of після підказки; corner; living room; a present / a gift; I feel so happy; watching. Christmas tree, star, lights, candle він упізнав.",
        pairHead: { left: "Сказав", right: "Оцінка" },
        pairs: [
          { left: "I liked.", right: "правильно" },
          { left: "I did it once.", right: "правильно" },
          { left: "There are not many people.", right: "правильно" },
          { left: "There are people on the street.", right: "правильно" },
          { left: "I feel so happy.", right: "правильно" },
          { left: "I don't like cold weather.", right: "правильно" },
        ],
      },
    ],
    gaps: [
      {
        title: "Past Simple від like",
        tone: "warn",
        text: "Він хотів сказати, що подобалось раніше, і зібрав I did like. У ствердженні did не потрібен. Після правки сказав I liked, але наступне речення знову без часу і без it.",
        pairHead: { left: "Сказав", right: "Правильно" },
        pairs: [
          { left: "I did like.", right: "I liked it." },
          { left: "I did like when I was…", right: "I liked it when I was a kid." },
          { left: "I like when as a child, as a kid.", right: "I liked it when I was a child." },
        ],
      },
      {
        title: "Артикль a / the на фото",
        tone: "warn",
        text: "Без артикля фраза розсипається. Small tree, TV, socks, fireplace він часто каже як список слів. The Christmas is in the corner — пропало tree.",
        pairHead: { left: "Сказав", right: "Правильно" },
        pairs: [
          { left: "I see TV. Plasma TV.", right: "I see a TV. A plasma TV." },
          { left: "I see small tree on table.", right: "I see a small tree on the table." },
          { left: "It's Christmas tree.", right: "It's a Christmas tree." },
          { left: "A plant on right side.", right: "There's a plant on the right." },
          { left: "The Christmas is in the corner.", right: "The Christmas tree is in the corner." },
        ],
      },
      {
        title: "There is / There are і to be",
        tone: "warn",
        text: "Він змішав there, the і are. Socks — множина, тому are, не is. Fireplace і TV — однина, there is. Сам він це на фото не зібрав.",
        pairHead: { left: "Сказав", right: "Правильно" },
        pairs: [
          { left: "it is the socks", right: "There are socks." },
          { left: "the socks under TV and below fire", right: "The socks are under the TV, above the fireplace." },
          { left: "Socks below TV.", right: "The socks are below the TV." },
          { left: "There is fireplace.", right: "There is a fireplace." },
          { left: "The fireplace is below socks.", right: "The fireplace is below the socks." },
          { left: "There is a TV a socks.", right: "There is a TV above the socks." },
        ],
      },
      {
        title: "Прийменники місця",
        tone: "warn",
        text: "In front of він забув і сказав next to. Below / under / above плутав, коли описував шкарпетки і камін. On the street прийняв після пояснення, але сам сказав, що at / in / on йому досі незрозумілі.",
        pairHead: { left: "Сказав", right: "Правильно" },
        pairs: [
          { left: "The small table is next to…", right: "The coffee table is in front of the fireplace." },
          { left: "behind the table", right: "The tree is behind the table. — фраза ок, якщо є The tree is" },
          { left: "on a Christmas street", right: "on the snowy street" },
        ],
      },
      {
        title: "People, кольори, warm, дата",
        tone: "warn",
        text: "People уже множина, peoples не можна. Warm — прикметник, після like потрібен іменник weather або конструкція when it's warm. Кольори не ставлять через there are … colors. Дату він зібрав через of December.",
        pairHead: { left: "Сказав", right: "Правильно" },
        pairs: [
          { left: "I see peoples.", right: "I see people." },
          { left: "I like warm. / I like warming.", right: "I like warm weather." },
          { left: "There are blue, yellow, purple colors.", right: "I see blue, yellow and purple." },
          { left: "25 of December / December 25", right: "the 25th of December / December 25th" },
        ],
      },
      {
        title: "Моделі, які він зламав",
        tone: "warn",
        text: "У збірці він додав зайве the і змінив tree на trees. Замість family сказав presents. У пропуску I ___ mulled wine поставив I am, не I like. Light on the Christmas trees — немає s у lights і tree має бути однина, якщо ялинка одна.",
        pairHead: { left: "Сказав", right: "Правильно" },
        pairs: [
          { left: "There are the lights on trees / on tree.", right: "There are lights on the tree." },
          { left: "I usually celebrate with my presents.", right: "I usually celebrate with my family. — так було в моделі; краще нейтральне I usually stay at home." },
          { left: "I am … mulled wine.", right: "I like mulled wine." },
          { left: "Light on the Christmas trees.", right: "lights on the Christmas tree" },
          { left: "I put present.", right: "I put the presents under the tree." },
        ],
      },
      {
        title: "Слухання: що він сказав англійською",
        tone: "warn",
        text: "Переказ був українською. Англійські шматки, які він сам видав, треба розкласти окремо. I never learn — теперішній час замість минулого. It is God / Is it God — не те, що сказала Анна. A Santa — зайвий артикль.",
        pairHead: { left: "Сказав або почув", right: "Правильно" },
        pairs: [
          { left: "I never learn.", right: "I never learned. / I've never learned." },
          { left: "Is it God? / It is God.", right: "It has got a carrot nose." },
          { left: "a Christmas movie with a Santa", right: "a Christmas movie with Santa" },
          { left: "skate = скейт", right: "ice skate" },
        ],
      },
      {
        title: "Старт англійською",
        tone: "tip",
        text: "На How are you? він відповів українською і англійською зібрав What the stupid question? Питання про like теж не зміг переформулювати.",
        pairHead: { left: "Сказав", right: "Правильно" },
        pairs: [
          { left: "What the stupid question?", right: "What a stupid question." },
          { left: "Did you like better to ask you like it?", right: "Would it be better to ask Do you like it?" },
        ],
      },
    ],
    corrections: [
      {
        title: "Ваша англійська: що сказати точніше",
        tone: "warn",
        text: "Це не його помилки, а ваші формулювання на уроці. Їх варто поправити, бо він повторює те, що чує.",
        pairHead: { left: "Прозвучало", right: "Краще" },
        pairs: [
          { left: "How would you say in correct way?", right: "What's the correct way to say it?" },
          { left: "Say New Year Eve.", right: "Say New Year's Eve." },
          { left: "There is a TV a socks.", right: "There is a TV above the socks." },
          { left: "The fireplace is below socks.", right: "The fireplace is below the socks." },
          { left: "25 of December or December 25.", right: "the 25th of December / December 25th" },
          { left: "Have a good good day.", right: "Have a good day." },
        ],
      },
      {
        title: "Пояснення I liked",
        tone: "ok",
        text: "Тут ви сказали правильно: I did like — не ствердження. Правильно I liked. Можна було одразу дати ціле речення I liked it when I was a kid і попросити повторити його, а не лише слово I liked.",
      },
      {
        title: "Пояснення It has got",
        tone: "warn",
        text: "Сенс ви дали правильно: вона сказала It has got, швидко, майже без H. Але в розборі змішались It is God, It has God і скорочення. Йому треба одна модель: It has got = у нього є. It's got — коротка форма, не It is God.",
        pairHead: { left: "Краще сказати", right: "Навіщо" },
        pairs: [
          { left: "It has got a carrot nose.", right: "повна форма" },
          { left: "It's got a carrot nose.", right: "так вона сказала швидко" },
        ],
      },
      {
        title: "On the street / in the street",
        tone: "ok",
        text: "Пояснення загалом правильне: у британській нормі on the street, у деяких американських фразах буває in the street. Для його рівня досить однієї форми: There are people on the street. Довгий розбір at / in / on посеред опису фото не потрібен.",
      },
      {
        title: "Дата Різдва",
        tone: "warn",
        text: "Він спочатку сказав, що не знає дату, потім December 25. Ви прийняли 25 грудня. Для України варто дати обидві дати: 25 December і 7 January. Інакше він іде з уроку з однією датою як з єдиною правильною.",
      },
      {
        title: "Present і gift",
        tone: "ok",
        text: "Тут ви сказали правильно: a present і a gift — одне й те саме, подарунок. Present як «презентувати» — інше слово, і це ви теж розділили вірно.",
      },
    ],
    teacherGood: [
      "I did like ви зупинили одразу і дали правильну форму I liked. Це точна граматична правка.",
      "На фото ви вимагали речення, не список слів: socks are, there are, below, above. Саме там він найбільше говорив англійською.",
      "I see peoples ви не пропустили. People без -s — правильна корекція.",
      "I like warm ви довели до warm weather. Питання «що саме ти любиш?» було доречне.",
      "Слухання розібрали по шматках. Без цього він лишився б на Is it God? і «фанта».",
      "Of у даті відклали. Для цього уроку це правильне рішення.",
      "Після його відповіді про свято ви не сперечались.",
    ],
    teacherImprove: [
      "Урок загалом можна вести, але старт був невдалий. How are you? він уже сприйняв як тиск. Потім Do you like Christmas? — і він прямо сказав, що питання некоректне. Після фото ви спитали це ще раз.",
      "Пояснення теми пішло через сім’ю, яка з’їжджається, і подарунки дітям. Для нього це не нейтральний фон, а якраз те, чого зараз немає.",
      "Моделі I usually celebrate with my family і I give presents to my friends він прочитав як речення про себе. Для цього учня краще There is a tree і I like mulled wine.",
      "Коли він сказав I liked, треба було одразу взяти ціле речення. Інакше лишилось I like when as a child.",
      "На фото частина його фраз лишилась без повторної правильної моделі вголос: I see small tree on table, It's Christmas tree, The Christmas is in the corner.",
      "Модель There is a TV a socks не можна давати навіть як чернетку. Одразу There is a TV above the socks.",
      "Дату December 25 не варто лишати як єдину для України.",
      "Вимова reorder / drag / room і мем про крісла забрали час. Граматику його фраз це не закрило.",
      "Додаткове відео про какао можна лишити лише після слів уроку. Діалог, порядок картинок і його 4 речення про фото в транскрипції так і не прозвучали.",
      "Наступного разу після кожної його кривої фрази — одна правильна модель і його повтор. Не нове правило.",
    ],
    nextGoal: "Одна ціль: слова уроку 65 з пам’яті, потім короткий опис фото.",
    nextGrammar: [
      "I liked it when I was a kid.",
      "I see a small tree on the table.",
      "There are socks below the TV. There is a fireplace.",
      "I see people. I like warm weather.",
      "There are lights on the tree. I like mulled wine.",
    ],
    nextFlow: [
      {
        time: "8′",
        title: "Картки словами",
        text: "Українською → англійською: ялинка, гірлянди, зірка, свічка, прикраса, сніжинка, індичка, глінтвейн, подарунок, сани, затишний. Без питання, чи подобається йому свято.",
      },
      {
        time: "8′",
        title: "Домашка з Telegram",
        text: "Він читає, що записав із пам’яті. Ви додаєте лише ті слова, яких немає. Нову письмову купу не даєте.",
      },
      {
        time: "10′",
        title: "Одне фото",
        text: "There is / There are і below / above / in front of. Чотири речення про ялинку або вулицю. People, не peoples.",
      },
      {
        time: "12′",
        title: "Слухання ще раз",
        text: "Той самий день Анни. Спочатку порядок: chocolate, skate, carols, shopping, snowman, film. Потім It has got.",
      },
      {
        time: "10′",
        title: "Новий рік як слова",
        text: "Лише якщо слова Різдва вже звучать: New Year's Eve, midnight, fireworks. Плани — I'm going to stay at home. Не питати, з ким.",
      },
      {
        time: "5′",
        title: "Вихід",
        text: "П’ять слів і два речення про фото. Три виправлення, не більше.",
      },
    ],
    homework: [
      "Те, що вже задано: у Telegram написати з пам’яті слова і речення уроку, англійською те, що пам’ятає, українською те, що пам’ятає лише українською, і що хоче додати наступного разу.",
      "Окреме письмо My Christmas не додавати. Наступного разу ті самі слова мають прозвучати вголос.",
    ],
    takeawayHeading: "Підсумок",
    takeaway:
      "Петро вже правильно каже I like / I don't like, I see a sofa, There is a big tree in my room і There are people on the street. Ламається інше: I did like, артиклі, there/the/are, peoples, I like warm, дата через of December, I am замість I like, It has got. Урок ви провели з сильною роботою по фото і слуханню, але старт із Do you like Christmas? і кілька ваших моделей треба змінити. Наступного разу брати кожну його фразу: правильно чи ні, і одразу правильна модель.",
  },
];

export function getLessonAnalysis(id: string): LessonAnalysis | undefined {
  return lessonAnalyses.find((item) => item.id === id);
}

export function hasLessonAnalysis(id: string): boolean {
  return lessonAnalyses.some((item) => item.id === id);
}
