/* Раунд «Покажи». Строка: фраза|перевод|буквальный перевод, если это идиома.
   В [скобках] слова, которые команда должна назвать. #easy: простые действия, #hard: идиомы. */
WORDS.act = `
#easy
[brush] your [teeth]|чистить зубы
[take] a [shower]|принимать душ
[make] the [bed]|заправлять кровать
[wash] the [dishes]|мыть посуду
[iron] a [shirt]|гладить рубашку
[peel] a [banana]|чистить банан
[chop] an [onion]|резать лук
[fry] an [egg]|жарить яйцо
[open] a [jar]|открывать банку
[eat] hot [soup]|есть горячий суп
[eat] a [lemon]|есть лимон
[drink] hot [tea]|пить горячий чай
[put on] tight [jeans]|натягивать узкие джинсы
[take off] your [boots]|снимать сапоги
[try on] a [hat]|примерять шляпу
[tie] your [shoes]|завязывать шнурки
[tie] a [tie]|завязывать галстук
[look for] your [keys]|искать ключи
[look for] your [glasses]|искать очки
[wake up] late|проспать
[turn off] the [alarm]|выключать будильник
[fall asleep] at work|заснуть на работе
[get up] early|рано вставать
[take] a [selfie]|делать селфи
[take out] the [trash]|выносить мусор
[walk] the [dog]|выгуливать собаку
[wash] a [cat]|мыть кота
[feed] the [fish]|кормить рыбок
[catch] a [fish]|поймать рыбу
[catch] a [fly]|ловить муху
[run away] from a [bear]|убегать от медведя
[milk] a [cow]|доить корову
[ride] a [horse]|ехать верхом
[ride] a [bike]|ехать на велосипеде
[drive] a [car]|вести машину
[push] a broken [car]|толкать сломанную машину
[change] a [tire]|менять колесо
[climb] a [ladder]|лезть по стремянке
[climb] a [tree]|лезть на дерево
[row] a [boat]|грести в лодке
[swim] in [cold] water|плавать в холодной воде
[lift] heavy [weights]|поднимать тяжести
[do] [push-ups]|отжиматься
[jump] over a [puddle]|перепрыгивать лужу
[skip] [rope]|прыгать через скакалку
[play] the [violin]|играть на скрипке
[play] the [drums]|играть на барабанах
[play] [chess]|играть в шахматы
[play] [hide-and-seek]|играть в прятки
[play] [video games]|играть в видеоигры
[throw] a [snowball]|бросать снежок
[build] a [snowman]|лепить снеговика
[slip] on the [ice]|поскользнуться на льду
[slip] on a [banana] peel|поскользнуться на банановой кожуре
[blow out] the [candles]|задувать свечи
[blow up] a [balloon]|надувать воздушный шарик
[open] a [present]|открывать подарок
[open] [champagne]|открывать шампанское
[cut] the [cake]|резать торт
[dance] at a [wedding]|танцевать на свадьбе
[propose] to someone|делать предложение руки и сердца
[write] a love [letter]|писать любовное письмо
[read] a [newspaper]|читать газету
[watch] a [horror] movie|смотреть фильм ужасов
[cry] at the [movies]|плакать в кино
[walk] on the [moon]|ходить по луне
[fly] a [kite]|запускать воздушного змея
[fly] a [plane]|управлять самолётом
[jump] with a [parachute]|прыгать с парашютом
[pack] a [suitcase]|собирать чемодан
[wait] for a [bus]|ждать автобус
[get on] a full [bus]|влезать в переполненный автобус
[miss] the [train]|опоздать на поезд
[get] [lost]|заблудиться
[ask] for [directions]|спрашивать дорогу
[pay] the [bill]|платить по счёту
[rob] a [bank]|грабить банк
[break] a [window]|разбить окно
[paint] the [wall]|красить стену
[hang] a [picture]|вешать картину
[change] a [light bulb]|менять лампочку
[vacuum] the [carpet]|пылесосить ковёр
[clean] the [windows]|мыть окна
[water] the [plants]|поливать цветы
[plant] a [tree]|сажать дерево
[dig] a [hole]|копать яму
[cut] the [grass]|стричь газон
[shave] your [face]|брить лицо
[wash] your [hair]|мыть голову
[dry] your [hair]|сушить волосы
[put on] [makeup]|краситься
[paint] your [nails]|красить ногти
[look] in the [mirror]|смотреться в зеркало
[go] to the [dentist]|идти к стоматологу
[take] a [pill]|принимать таблетку
[change] a [diaper]|менять подгузник
[rock] a [baby]|укачивать младенца
[hold] an [umbrella]|держать зонт
[walk] in the [rain]|идти под дождём
[sit] on a [cactus]|сесть на кактус
[step] on a [toy]|наступить на игрушку
[burn] your [tongue]|обжечь язык
[bite] your [nails]|грызть ногти
[pick up] the [phone]|брать трубку
[lose] your [phone]|потерять телефон
[type] with two [fingers]|печатать двумя пальцами
[fix] a [computer]|чинить компьютер
[shake] [hands]|пожимать руки
[wave] [goodbye]|махать на прощание
[sneak] into the [kitchen] at night|прокрасться ночью на кухню
#hard
[let] the [cat] out of the [bag]|проболтаться|выпустить кота из мешка
it's [raining] [cats] and [dogs]|льёт как из ведра|идёт дождь из кошек и собак
[break] a [leg]!|ни пуха ни пера!|сломай ногу!
[break] the [ice]|разрядить обстановку|разбить лёд
[spill] the [beans]|выдать секрет|рассыпать бобы
[pull] someone's [leg]|разыгрывать кого-то|тянуть кого-то за ногу
[cost] an [arm] and a [leg]|стоить бешеных денег|стоить руки и ноги
when [pigs] [fly]|когда рак на горе свистнет|когда свиньи полетят
[hit] the [books]|засесть за учёбу|ударить по книгам
[hit] the [road]|отправиться в путь|ударить по дороге
[kick] the [bucket]|сыграть в ящик (умереть)|пнуть ведро
a [piece] of [cake]|проще простого|кусок торта
have [butterflies] in your [stomach]|волноваться до дрожи|бабочки в животе
get [cold] [feet]|струсить в последний момент|холодные ноги
[bite] your [tongue]|промолчать|прикусить язык
[bite] the [bullet]|стиснуть зубы и сделать|кусать пулю
[bite] off more than you can [chew]|взять на себя слишком много|откусить больше, чем можешь прожевать
[cry] over spilled [milk]|плакать о том, чего не исправить|плакать над пролитым молоком
the [elephant] in the [room]|проблема, о которой все молчат|слон в комнате
[kill] two [birds] with one [stone]|убить двух зайцев одним выстрелом|убить двух птиц одним камнем
[open] a [can] of [worms]|нажить кучу проблем|открыть банку червей
[put] all your [eggs] in one [basket]|поставить всё на одну карту|сложить все яйца в одну корзину
[walk] on [eggshells]|бояться сказать лишнее|ходить по яичной скорлупе
have a [bee] in your [bonnet]|помешаться на какой-то идее|пчела в чепчике
[hold] your [horses]!|не торопись!|придержи лошадей!
[beat] a [dead] [horse]|тратить силы зря|бить мёртвую лошадь
straight from the [horse's] [mouth]|из первых рук|прямо изо рта лошади
[take] the [bull] by the [horns]|действовать решительно|взять быка за рога
a [bull] in a [china] shop|слон в посудной лавке|бык в магазине фарфора
a [wolf] in [sheep's] clothing|волк в овечьей шкуре|волк в овечьей одежде
[cry] [wolf]|поднимать ложную тревогу|кричать «волк»
[play] [possum]|притворяться спящим или мёртвым|играть опоссума
[drop] the [ball]|напортачить, подвести|уронить мяч
[jump] on the [bandwagon]|делать то, что стало модным|запрыгнуть в фургон с оркестром
[jump] the [gun]|поторопиться|рвануть раньше выстрела
[sit] on the [fence]|не принимать ничью сторону|сидеть на заборе
[burn] [bridges]|сжигать мосты|сжигать мосты
[burn] the [midnight] [oil]|работать до поздней ночи|жечь полуночное масло
[add] [fuel] to the [fire]|подливать масла в огонь|добавлять топлива в огонь
[play] with [fire]|играть с огнём|играть с огнём
out of the [frying pan] into the [fire]|из огня да в полымя|со сковородки в огонь
have a [skeleton] in the [closet]|постыдная тайна|держать скелет в шкафу
[twist] someone's [arm]|уговорить, надавить|выкрутить кому-то руку
[give] someone a [hand]|помочь|дать кому-то руку
[keep] an [eye] on something|присматривать за чем-то|держать глаз на чём-то
[turn] a [blind] [eye]|закрывать глаза на что-то|повернуться слепым глазом
in the [blink] of an [eye]|в мгновение ока|за одно моргание
[head] over [heels] in love|влюблён по уши|голова выше пяток
[keep] your [fingers] [crossed]|скрестить пальцы на удачу|держать пальцы скрещёнными
[see] the [light] at the end of the [tunnel]|видеть свет в конце туннеля|видеть свет в конце туннеля
have your [head] in the [clouds]|витать в облаках|голова в облаках
be on [cloud] [nine]|быть на седьмом небе|быть на девятом облаке
[steal] someone's [thunder]|перетянуть чужую славу на себя|украсть чужой гром
a [storm] in a [teacup]|буря в стакане воды|буря в чайной чашке
be in [hot] [water]|влипнуть в неприятности|быть в горячей воде
[make] a [mountain] out of a [molehill]|делать из мухи слона|делать гору из кротовой кучки
[needle] in a [haystack]|иголка в стоге сена|иголка в стоге сена
[think] outside the [box]|мыслить нестандартно|думать вне коробки
[throw] in the [towel]|сдаться|бросить полотенце
be in the same [boat]|быть в одинаковом положении|сидеть в одной лодке
[miss] the [boat]|упустить шанс|опоздать на лодку
[rock] the [boat]|раскачивать лодку|раскачивать лодку
[sleep] like a [log]|спать как убитый|спать как бревно
[eat] like a [horse]|есть за троих|есть как лошадь
[cool] as a [cucumber]|спокоен как удав|прохладный как огурец
[busy] as a [bee]|занят по горло|занятой как пчела
[monkey] [business]|шалости, тёмные делишки|обезьяньи дела
[teach] an old [dog] new [tricks]|переучивать старика|учить старую собаку новым трюкам
[tie] the [knot]|пожениться|завязать узел
[wear] your [heart] on your [sleeve]|не скрывать чувств|носить сердце на рукаве
[swallow] your [pride]|наступить на горло своей гордости|проглотить гордость
[pour] your [heart] out|излить душу|вылить сердце
`;
