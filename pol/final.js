// Итоговые вопросы к экзамену. Основа — раздел 4 силлабуса (13 примерных заданий) + вопросы по всем темам курса.
// Ответы лежат в pol/final/<id>.js и грузятся, только когда их открыли.
registerFinal('pol',{
intro:{ru:`<p>Экзамен письменный. В силлабусе (раздел 4, Final assessment) даны 13 <b>примерных</b> заданий: 4 по политологии, 4 по социологии и 5 по культурологии. Это образцы, а не закрытый список, поэтому сюда добавлены вопросы того же типа по всем темам курса.</p>
<p>Темы 13–15 силлабуса (западная культура, современная культура, казахская культура) тоже вошли сюда. Каждый вариант — 3 вопроса: по одному из политологии, социологии и культурологии. Вопросы с пометкой «из силлабуса» взяты дословно из раздела 4.</p>`,
en:`<p>The exam is written. Section 4 of the syllabus (Final assessment) gives 13 <b>example</b> tasks: 4 in political science, 4 in sociology and 5 in cultural studies. They are samples, not a closed list, so questions of the same kind on every course topic were added here.</p>
<p>Syllabus topics 13–15 (Western culture, modern culture, Kazakh culture) are included too. Each variant has 3 questions: one from political science, one from sociology and one from cultural studies. Questions marked "from the syllabus" are taken word for word from section 4.</p>`},
criteria:{ru:`<p>По силлабусу каждый письменный ответ оценивается из 100 баллов, по 20 за каждый критерий:</p>
<ol><li>Содержательная и чёткая постановка проблемы.</li><li>Владение теорией и фактами, научная терминология.</li><li>Умение анализировать факты и процессы, раскрыть причины и следствия.</li><li>Правильность и логичность изложения.</li><li>Обоснованность выводов.</li></ol>
<p>Отсюда структура каждого ответа ниже: постановка проблемы → понятия и теория → анализ и примеры (в том числе Казахстан) → вывод. Грамматические ошибки в английском на оценку не влияют.</p>`,
en:`<p>Under the syllabus each written answer is graded out of 100 points, 20 for each criterion:</p>
<ol><li>Meaningful and clear problem statement.</li><li>Mastery of theoretical and factual material; use of scientific terminology.</li><li>Ability to analyse facts and processes; disclosure of cause-and-effect relations.</li><li>Correctness of presentation, logical consistency.</li><li>Reasonableness of conclusions.</li></ol>
<p>Hence the structure of every answer below: problem statement → concepts and theory → analysis and examples (including Kazakhstan) → conclusion. Grammar mistakes in English do not affect the grade.</p>`},
blocks:[
 {id:'pol',title:{ru:'Политология',en:'Political science'}},
 {id:'soc',title:{ru:'Социология',en:'Sociology'}},
 {id:'cult',title:{ru:'Культурология',en:'Cultural studies'}}
],
questions:[
 {id:'p1',block:'pol',syl:1,q:{ru:'Опишите роль политологии в изучении общественного развития.',en:'Describe the role of political science in the study of social development.'},links:[['t01',3],['t01',4]]},
 {id:'p2',block:'pol',syl:2,q:{ru:'Охарактеризуйте основные методы и функции политологии.',en:'Characterize the basic methods and functions of political science.'},links:[['t01',3]]},
 {id:'p3',block:'pol',syl:3,q:{ru:'Охарактеризуйте основные предпосылки возникновения политологии.',en:'Characterize the basic prerequisites for the emergence of political science.'},links:[['t01',1],['t01',2]]},
 {id:'p4',block:'pol',syl:4,q:{ru:'Раскройте особенности различных видов политологических исследований.',en:'Disclose the features of different types of political science research.'},links:[['t01',3],['t07',4]],extra:true},
 {id:'p5',block:'pol',q:{ru:'Политическая власть: сущность, источники, структура и механизмы реализации. Принцип разделения властей.',en:'Political power: its essence, sources, structure and mechanisms of realization. The principle of separation of powers.'},links:[['t02',1],['t02',2],['t02',4],['t02',5]]},
 {id:'p6',block:'pol',q:{ru:'Государство: признаки и функции. Правовое государство и гражданское общество, их взаимосвязь.',en:'The state: its features and functions. The rule-of-law state and civil society and how they are connected.'},links:[['t03',1],['t03',2],['t03',3]]},
 {id:'p7',block:'pol',q:{ru:'Политический режим: понятие и типы. Сравните демократию, авторитаризм и тоталитаризм.',en:'Political regime: concept and types. Compare democracy, authoritarianism and totalitarianism.'},links:[['t03',4]]},
 {id:'p8',block:'pol',q:{ru:'Политические партии: функции, типы и партийные системы. Политический кризис.',en:'Political parties: functions, types and party systems. Political crisis.'},links:[['t04',1],['t04',2],['t04',3],['t04',4]]},
 {id:'p9',block:'pol',q:{ru:'Выборы и избирательные системы как условие демократии. Политическая идеология и политическая культура.',en:'Elections and electoral systems as a condition of democracy. Political ideology and political culture.'},links:[['t05',1],['t05',2],['t05',3]]},
 {id:'p10',block:'pol',q:{ru:'Внешняя политика Казахстана: многовекторность, участие в международных организациях, приоритеты.',en:'Foreign policy of Kazakhstan: multi-vector approach, membership in international organizations, priorities.'},links:[['t06',1],['t06',2],['t06',3],['t06',4],['t06',5]]},

 {id:'s1',block:'soc',syl:5,q:{ru:'Опишите роль социологии в изучении развития социальной структуры.',en:'Describe the role of sociology in studies of the development of social structure.'},links:[['t07',1],['t07',4],['t08',1]]},
 {id:'s2',block:'soc',syl:6,q:{ru:'Охарактеризуйте основные методы и функции социологии.',en:'Characterize the basic methods and functions of sociology.'},links:[['t07',1],['t07',4],['t07',5]]},
 {id:'s3',block:'soc',syl:7,q:{ru:'Охарактеризуйте основные предпосылки возникновения социологии.',en:'Characterize the basic prerequisites for the emergence of sociology.'},links:[['t07',2],['t07',3]]},
 {id:'s4',block:'soc',syl:8,q:{ru:'Раскройте особенности различных видов социологических исследований.',en:'Disclose the features of different types of sociological research.'},links:[['t07',4]],extra:true},
 {id:'s5',block:'soc',q:{ru:'Социальная структура и социальная стратификация общества. Социальное неравенство и мобильность.',en:'Social structure and social stratification of society. Social inequality and mobility.'},links:[['t08',1],['t08',2]]},
 {id:'s6',block:'soc',q:{ru:'Социальное государство: понятие, признаки, модели. Социальное государство в Казахстане.',en:'The social (welfare) state: concept, features, models. The social state in Kazakhstan.'},links:[['t08',3]]},
 {id:'s7',block:'soc',q:{ru:'Этнос и нация: соотношение понятий. Национализм и строительство нации. Национальная политика Казахстана.',en:'Ethnos and nation: how the concepts relate. Nationalism and nation-building. National policy of Kazakhstan.'},links:[['t09',1],['t09',2],['t09',3]]},
 {id:'s8',block:'soc',q:{ru:'Глобализация как социальное явление: определения, история, аргументы сторонников и критиков.',en:'Globalization as a social phenomenon: definitions, history, arguments of supporters and critics.'},links:[['t10',1],['t10',2],['t10',3]]},
 {id:'s9',block:'soc',q:{ru:'Миграционные процессы: виды, причины и последствия миграции для общества.',en:'Migration processes: types, causes and consequences of migration for society.'},links:[['t10',4]]},
 {id:'s10',block:'soc',q:{ru:'Религия как социальный институт. Социальное развитие, социальные изменения и модернизация.',en:'Religion as a social institution. Social development, social change and modernization.'},links:[['t11',1],['t11',2]]},

 {id:'c1',block:'cult',syl:9,q:{ru:'Охарактеризуйте основные функции науки о культуре.',en:'Characterize the main functions of the science of culture.'},links:[['t12',4],['t12',5]]},
 {id:'c2',block:'cult',syl:10,q:{ru:'Охарактеризуйте культуру как систему знаков.',en:'Characterize culture as a system of signs.'},links:[['t12',6],['t12',1]],extra:true},
 {id:'c3',block:'cult',syl:11,q:{ru:'Раскройте сущность культурологии как науки.',en:'Disclose the essence of cultural studies as a science.'},links:[['t12',5]]},
 {id:'c4',block:'cult',syl:12,q:{ru:'Охарактеризуйте сущность категории «семиотика культуры».',en:'Characterize the essence of the category "semiotics of culture".'},links:[['t12',6]],extra:true},
 {id:'c5',block:'cult',syl:13,q:{ru:'Раскройте формы культуры: миф, искусство.',en:'Disclose the forms of culture: myth, art.'},links:[['t12',2]],extra:true},
 {id:'c6',block:'cult',q:{ru:'Понятие и сущность культуры. Материальная и нематериальная культура.',en:'The concept and essence of culture. Material and non-material culture.'},links:[['t12',1],['t12',2]]},
 {id:'c7',block:'cult',q:{ru:'Основные признаки (характеристики) культуры.',en:'The main characteristics of culture.'},links:[['t12',3]]},
 {id:'c8',block:'cult',q:{ru:'Язык и культура: как они связаны и почему эта связь важна.',en:'Language and culture: how they are connected and why the connection matters.'},links:[['t12',6]]},
 {id:'c9',block:'cult',q:{ru:'Культура и цивилизация: соотношение понятий.',en:'Culture and civilization: how the concepts relate.'},links:[['t12',1],['t13',1],['t13',2]],extra:true},
 {id:'c10',block:'cult',q:{ru:'Казахская национальная культура: проблемы возрождения и развития в условиях глобализации.',en:'Kazakh national culture: problems of revival and development in the context of globalization.'},links:[['t12',6],['t10',3],['t13',4]],extra:true},
 {id:'c11',block:'cult',q:{ru:'Западная культура: исторические корни, основные ценности и критика.',en:'Western culture: historical roots, core values and criticism.'},links:[['t13',1],['t13',2],['t13',3],['t13',4],['t13',5]]},
 {id:'c12',block:'cult',q:{ru:'Модернизм и постмодернизм: сравните два направления в культуре XX века.',en:'Modernism and postmodernism: compare the two movements in twentieth-century culture.'},links:[['t14',1],['t14',2],['t14',3]]}
],
variants:[
 ['p1','s5','c8'],['p2','s6','c11'],['p3','s7','c12'],['p4','s8','c6'],['p5','s9','c7'],
 ['p6','s10','c1'],['p7','s1','c2'],['p8','s2','c3'],['p9','s3','c4'],['p10','s4','c5']
]
});
