// Група: "# назва | підказка". Дієслово: V1|V2|V3|IPA1|IPA2|IPA3|переклад|приклад
// Кілька правильних варіантів розділені "/". Транскрипція британська.
// Порядок у списку = порядок вивчення: спершу основні, далі менш уживані (групи повторюються).
const RAW = `
# Не змінюються | Усі три форми однакові
cut|cut|cut|kʌt|kʌt|kʌt|різати|She cut the bread.
put|put|put|pʊt|pʊt|pʊt|класти|He put the keys on the table.
let|let|let|let|let|let|дозволяти|They let me in.
set|set|set|set|set|set|встановлювати|I set the alarm for six.
shut|shut|shut|ʃʌt|ʃʌt|ʃʌt|зачиняти|He shut the door.
hit|hit|hit|hɪt|hɪt|hɪt|вдаряти|The ball hit the wall.
hurt|hurt|hurt|hɜːt|hɜːt|hɜːt|завдавати болю|I hurt my knee.
cost|cost|cost|kɒst|kɒst|kɒst|коштувати|The ticket cost ten pounds.
# Звук /ɔːt/ | Друга й третя форми римуються: -ought, -aught
bring|brought|brought|brɪŋ|brɔːt|brɔːt|приносити|She brought some cake.
buy|bought|bought|baɪ|bɔːt|bɔːt|купувати|We bought a car.
think|thought|thought|θɪŋk|θɔːt|θɔːt|думати|I thought about you.
fight|fought|fought|faɪt|fɔːt|fɔːt|боротися|They fought for freedom.
catch|caught|caught|kætʃ|kɔːt|kɔːt|ловити|He caught the ball.
teach|taught|taught|tiːtʃ|tɔːt|tɔːt|навчати|She taught me English.
# i – a – u | Голосна змінюється: /ɪ/ – /æ/ – /ʌ/
sing|sang|sung|sɪŋ|sæŋ|sʌŋ|співати|They sang all night.
ring|rang|rung|rɪŋ|ræŋ|rʌŋ|дзвонити|The phone rang twice.
drink|drank|drunk|drɪŋk|dræŋk|drʌŋk|пити|He drank some water.
swim|swam|swum|swɪm|swæm|swʌm|плавати|We swam in the lake.
begin|began|begun|bɪˈɡɪn|bɪˈɡæn|bɪˈɡʌn|починати|The film began at eight.
sink|sank|sunk|sɪŋk|sæŋk|sʌŋk|тонути|The ship sank slowly.
# Перша = третя | Змінюється лише друга форма
come|came|come|kʌm|keɪm|kʌm|приходити|She came home late.
become|became|become|bɪˈkʌm|bɪˈkeɪm|bɪˈkʌm|ставати|He became a doctor.
run|ran|run|rʌn|ræn|rʌn|бігти|I ran to the station.
# -ew, -own | Друга форма на -ew, третя на -n
know|knew|known|nəʊ|njuː|nəʊn|знати|I knew the answer.
grow|grew|grown|ɡrəʊ|ɡruː|ɡrəʊn|рости|The tree grew fast.
throw|threw|thrown|θrəʊ|θruː|θrəʊn|кидати|He threw the ball.
blow|blew|blown|bləʊ|bluː|bləʊn|дути|The wind blew hard.
fly|flew|flown|flaɪ|fluː|fləʊn|літати|We flew to Rome.
draw|drew|drawn|drɔː|druː|drɔːn|малювати|She drew a horse.
# o + -en | Друга форма з /əʊ/, третя додає -n
break|broke|broken|breɪk|brəʊk|ˈbrəʊkən|ламати|He broke the window.
speak|spoke|spoken|spiːk|spəʊk|ˈspəʊkən|говорити|She spoke very quietly.
steal|stole|stolen|stiːl|stəʊl|ˈstəʊlən|красти|Someone stole my bike.
choose|chose|chosen|tʃuːz|tʃəʊz|ˈtʃəʊzən|вибирати|I chose the blue one.
freeze|froze|frozen|friːz|frəʊz|ˈfrəʊzən|замерзати|The lake froze last night.
wake|woke|woken|weɪk|wəʊk|ˈwəʊkən|прокидатися|I woke up early.
# i – o – i | /aɪ/ – /əʊ/ – /ɪ/
write|wrote|written|raɪt|rəʊt|ˈrɪtən|писати|She wrote a letter.
drive|drove|driven|draɪv|drəʊv|ˈdrɪvən|водити авто|He drove to work.
ride|rode|ridden|raɪd|rəʊd|ˈrɪdən|їздити верхи|I rode my bike.
rise|rose|risen|raɪz|rəʊz|ˈrɪzən|підніматися|The sun rose at five.
# d → t | Кінцеве -d стає -t
send|sent|sent|send|sent|sent|надсилати|I sent you a message.
spend|spent|spent|spend|spent|spent|витрачати|We spent all the money.
lend|lent|lent|lend|lent|lent|позичати комусь|She lent me a book.
build|built|built|bɪld|bɪlt|bɪlt|будувати|They built a house.
# Довге /iː/ → коротке /e/ | Голосна коротшає
keep|kept|kept|kiːp|kept|kept|зберігати|He kept the secret.
sleep|slept|slept|sliːp|slept|slept|спати|I slept very well.
feel|felt|felt|fiːl|felt|felt|відчувати|She felt tired.
leave|left|left|liːv|left|left|залишати|They left at noon.
mean|meant|meant|miːn|ment|ment|означати|I meant something else.
meet|met|met|miːt|met|met|зустрічати|We met in Kyiv.
read|read|read|riːd|red|red|читати|I read that book last year.
lead|led|led|liːd|led|led|вести|She led the team.
feed|fed|fed|fiːd|fed|fed|годувати|He fed the cat.
# -ore, -orn | wear – wore – worn
wear|wore|worn|weə|wɔː|wɔːn|носити (одяг)|She wore a red dress.
tear|tore|torn|teə|tɔː|tɔːn|рвати|He tore the paper.
swear|swore|sworn|sweə|swɔː|swɔːn|присягатися|He swore to tell the truth.
# Третя на -en | Третя форма отримує -n або -en
take|took|taken|teɪk|tʊk|ˈteɪkən|брати|I took a photo.
shake|shook|shaken|ʃeɪk|ʃʊk|ˈʃeɪkən|трясти|He shook his head.
give|gave|given|ɡɪv|ɡeɪv|ˈɡɪvən|давати|She gave me a pen.
eat|ate|eaten|iːt|eɪt|ˈiːtən|їсти|We ate pizza.
fall|fell|fallen|fɔːl|fel|ˈfɔːlən|падати|The glass fell down.
see|saw|seen|siː|sɔː|siːn|бачити|I saw a fox.
forget|forgot|forgotten|fəˈɡet|fəˈɡɒt|fəˈɡɒtən|забувати|I forgot his name.
hide|hid|hidden|haɪd|hɪd|ˈhɪdən|ховати|She hid the present.
bite|bit|bitten|baɪt|bɪt|ˈbɪtən|кусати|The dog bit him.
# Друга = третя | Одна нова форма на двох
say|said|said|seɪ|sed|sed|казати|She said hello.
pay|paid|paid|peɪ|peɪd|peɪd|платити|I paid by card.
sell|sold|sold|sel|səʊld|səʊld|продавати|He sold his car.
tell|told|told|tel|təʊld|təʊld|розповідати|She told me a story.
find|found|found|faɪnd|faʊnd|faʊnd|знаходити|I found my keys.
hold|held|held|həʊld|held|held|тримати|He held my hand.
stand|stood|stood|stænd|stʊd|stʊd|стояти|We stood in the rain.
understand|understood|understood|ˌʌndəˈstænd|ˌʌndəˈstʊd|ˌʌndəˈstʊd|розуміти|I understood everything.
hear|heard|heard|hɪə|hɜːd|hɜːd|чути|I heard a noise.
make|made|made|meɪk|meɪd|meɪd|робити, створювати|She made a cake.
have|had|had|hæv|hæd|hæd|мати|We had a dog.
lose|lost|lost|luːz|lɒst|lɒst|губити, програвати|I lost my phone.
win|won|won|wɪn|wʌn|wʌn|вигравати|Our team won the game.
sit|sat|sat|sɪt|sæt|sæt|сидіти|He sat near the window.
get|got|got/gotten|ɡet|ɡɒt|ɡɒt|отримувати|I got a new job.
# Особливі | Їх варто просто запам'ятати
be|was/were|been|biː|wɒz, wɜː|biːn|бути|It was cold.
go|went|gone|ɡəʊ|went|ɡɒn|іти, їхати|She went to school.
do|did|done|duː|dɪd|dʌn|робити|I did my homework.
# Не змінюються
bet|bet|bet|bet|bet|bet|битися об заклад|He bet ten pounds on the race.
quit|quit|quit|kwɪt|kwɪt|kwɪt|кидати, припиняти|She quit her job.
split|split|split|splɪt|splɪt|splɪt|розділяти|We split the bill.
spread|spread|spread|spred|spred|spred|поширювати, намазувати|The news spread quickly.
burst|burst|burst|bɜːst|bɜːst|bɜːst|лопатися|The balloon burst.
upset|upset|upset|ʌpˈset|ʌpˈset|ʌpˈset|засмучувати|The news upset him.
cast|cast|cast|kɑːst|kɑːst|kɑːst|кидати, відливати|The tree cast a long shadow.
broadcast|broadcast|broadcast|ˈbrɔːdkɑːst|ˈbrɔːdkɑːst|ˈbrɔːdkɑːst|транслювати|They broadcast the match live.
forecast|forecast|forecast|ˈfɔːkɑːst|ˈfɔːkɑːst|ˈfɔːkɑːst|прогнозувати|They forecast rain yesterday.
reset|reset|reset|ˌriːˈset|ˌriːˈset|ˌriːˈset|скидати, встановлювати знову|I reset my password.
shed|shed|shed|ʃed|ʃed|ʃed|скидати, проливати|The tree shed its leaves.
bid|bid|bid|bɪd|bɪd|bɪd|пропонувати ціну|She bid fifty pounds for the vase.
thrust|thrust|thrust|θrʌst|θrʌst|θrʌst|штовхати, встромляти|He thrust the note into my hand.
slit|slit|slit|slɪt|slɪt|slɪt|розрізати вздовж|She slit the envelope open.
rid|rid|rid|rɪd|rɪd|rɪd|позбавляти, звільняти|They rid the house of mice.
knit|knit/knitted|knit/knitted|nɪt|nɪt, ˈnɪtɪd|nɪt, ˈnɪtɪd|в'язати|She knitted a scarf.
wed|wed/wedded|wed/wedded|wed|wed, ˈwedɪd|wed, ˈwedɪd|одружуватися|They wed in June last year.
input|input|input|ˈɪnpʊt|ˈɪnpʊt|ˈɪnpʊt|вводити дані|He input the wrong number.
offset|offset|offset|ˌɒfˈset|ˌɒfˈset|ˌɒfˈset|компенсувати|Lower costs offset the losses.
undercut|undercut|undercut|ˌʌndəˈkʌt|ˌʌndəˈkʌt|ˌʌndəˈkʌt|збивати ціну|They undercut every other shop.
sublet|sublet|sublet|ˌsʌbˈlet|ˌsʌbˈlet|ˌsʌbˈlet|здавати в суборенду|He sublet his flat last summer.
outbid|outbid|outbid|ˌaʊtˈbɪd|ˌaʊtˈbɪd|ˌaʊtˈbɪd|перебивати ціну|Someone outbid me.
recast|recast|recast|ˌriːˈkɑːst|ˌriːˈkɑːst|ˌriːˈkɑːst|переробляти, змінювати акторів|They recast the main role.
beset|beset|beset|bɪˈset|bɪˈset|bɪˈset|обступати, переслідувати|Problems beset the project.
# Звук /ɔːt/
seek|sought|sought|siːk|sɔːt|sɔːt|шукати|She sought advice.
rethink|rethought|rethought|ˌriːˈθɪŋk|ˌriːˈθɔːt|ˌriːˈθɔːt|переосмислювати|We rethought the plan.
# i – a – u
shrink|shrank|shrunk|ʃrɪŋk|ʃræŋk|ʃrʌŋk|зменшуватися, сідати|My jumper shrank in the wash.
spring|sprang|sprung|sprɪŋ|spræŋ|sprʌŋ|стрибати|The cat sprang onto the table.
stink|stank|stunk|stɪŋk|stæŋk|stʌŋk|смердіти|The old cheese stank.
# Перша = третя
overcome|overcame|overcome|ˌəʊvəˈkʌm|ˌəʊvəˈkeɪm|ˌəʊvəˈkʌm|долати|She overcame her fear.
rerun|reran|rerun|ˌriːˈrʌn|ˌriːˈræn|ˌriːˈrʌn|запускати повторно|We reran the test.
overrun|overran|overrun|ˌəʊvəˈrʌn|ˌəʊvəˈræn|ˌəʊvəˈrʌn|перевищувати час, заполоняти|The meeting overran by an hour.
# -ew, -own
withdraw|withdrew|withdrawn|wɪðˈdrɔː|wɪðˈdruː|wɪðˈdrɔːn|знімати гроші, відкликати|I withdrew some cash.
overthrow|overthrew|overthrown|ˌəʊvəˈθrəʊ|ˌəʊvəˈθruː|ˌəʊvəˈθrəʊn|повалити владу|They overthrew the king.
outgrow|outgrew|outgrown|ˌaʊtˈɡrəʊ|ˌaʊtˈɡruː|ˌaʊtˈɡrəʊn|виростати з|He outgrew his shoes.
redraw|redrew|redrawn|ˌriːˈdrɔː|ˌriːˈdruː|ˌriːˈdrɔːn|перемальовувати|She redrew the map.
slay|slew|slain|sleɪ|sluː|sleɪn|убивати (книжне)|The knight slew the dragon.
# o + -en
awake|awoke|awoken|əˈweɪk|əˈwəʊk|əˈwəʊkən|прокидатися (книжне)|He awoke at dawn.
weave|wove|woven|wiːv|wəʊv|ˈwəʊvən|ткати, плести|She wove a basket.
# i – o – i
arise|arose|arisen|əˈraɪz|əˈrəʊz|əˈrɪzən|виникати|A new problem arose.
rewrite|rewrote|rewritten|ˌriːˈraɪt|ˌriːˈrəʊt|ˌriːˈrɪtən|переписувати|I rewrote the letter.
override|overrode|overridden|ˌəʊvəˈraɪd|ˌəʊvəˈrəʊd|ˌəʊvəˈrɪdən|скасовувати, переважати|The boss overrode our decision.
strive|strove/strived|striven/strived|straɪv|strəʊv, straɪvd|ˈstrɪvən, straɪvd|прагнути, старатися|She strove to be fair.
stride|strode|stridden|straɪd|strəʊd|ˈstrɪdən|крокувати|He strode across the room.
underwrite|underwrote|underwritten|ˌʌndəˈraɪt|ˌʌndəˈrəʊt|ˌʌndəˈrɪtən|гарантувати фінансово|The bank underwrote the project.
smite|smote|smitten|smaɪt|sməʊt|ˈsmɪtən|уражати (застаріле)|The hero smote his enemy.
# d → t
bend|bent|bent|bend|bent|bent|згинати|He bent the wire.
rebuild|rebuilt|rebuilt|ˌriːˈbɪld|ˌriːˈbɪlt|ˌriːˈbɪlt|відбудовувати|They rebuilt the bridge.
overspend|overspent|overspent|ˌəʊvəˈspend|ˌəʊvəˈspent|ˌəʊvəˈspent|витрачати забагато|We overspent last month.
misspend|misspent|misspent|ˌmɪsˈspend|ˌmɪsˈspent|ˌmɪsˈspent|марнувати гроші|They misspent the money.
rend|rent|rent|rend|rent|rent|роздирати (книжне)|A scream rent the air.
# Довге /iː/ → коротке /e/
deal|dealt|dealt|diːl|delt|delt|мати справу|She dealt with the problem.
sweep|swept|swept|swiːp|swept|swept|підмітати|He swept the floor.
bleed|bled|bled|bliːd|bled|bled|кровоточити|His finger bled a lot.
creep|crept|crept|kriːp|krept|krept|крастися|The cat crept closer.
weep|wept|wept|wiːp|wept|wept|плакати|She wept with joy.
kneel|knelt/kneeled|knelt/kneeled|niːl|nelt, niːld|nelt, niːld|ставати на коліна|He knelt by the bed.
breed|bred|bred|briːd|bred|bred|розводити тварин|They bred horses.
speed|sped/speeded|sped/speeded|spiːd|sped, ˈspiːdɪd|sped, ˈspiːdɪd|мчати|The car sped away.
flee|fled|fled|fliː|fled|fled|тікати|They fled the city.
mislead|misled|misled|ˌmɪsˈliːd|ˌmɪsˈled|ˌmɪsˈled|вводити в оману|The advert misled people.
misread|misread|misread|ˌmɪsˈriːd|ˌmɪsˈred|ˌmɪsˈred|неправильно прочитати|I misread the sign yesterday.
reread|reread|reread|ˌriːˈriːd|ˌriːˈred|ˌriːˈred|перечитувати|She reread the letter last night.
proofread|proofread|proofread|ˈpruːfriːd|ˈpruːfred|ˈpruːfred|вичитувати текст|He proofread my essay last week.
oversleep|overslept|overslept|ˌəʊvəˈsliːp|ˌəʊvəˈslept|ˌəʊvəˈslept|проспати|I overslept this morning.
overfeed|overfed|overfed|ˌəʊvəˈfiːd|ˌəʊvəˈfed|ˌəʊvəˈfed|перегодовувати|She overfed the fish.
# -t або -ed | Обидва варіанти правильні: burnt і burned
learn|learnt/learned|learnt/learned|lɜːn|lɜːnt, lɜːnd|lɜːnt, lɜːnd|вчити, дізнаватися|I learned a new word.
dream|dreamt/dreamed|dreamt/dreamed|driːm|dremt, driːmd|dremt, driːmd|мріяти, бачити сон|I dreamt about the sea.
burn|burnt/burned|burnt/burned|bɜːn|bɜːnt, bɜːnd|bɜːnt, bɜːnd|горіти, палити|He burnt the toast.
smell|smelt/smelled|smelt/smelled|smel|smelt, smeld|smelt, smeld|пахнути, нюхати|The soup smelled good.
spell|spelt/spelled|spelt/spelled|spel|spelt, speld|spelt, speld|писати по літерах|She spelt my name wrong.
spill|spilt/spilled|spilt/spilled|spɪl|spɪlt, spɪld|spɪlt, spɪld|проливати|I spilled my coffee.
spoil|spoilt/spoiled|spoilt/spoiled|spɔɪl|spɔɪlt, spɔɪld|spɔɪlt, spɔɪld|псувати|The rain spoilt our trip.
lean|leant/leaned|leant/leaned|liːn|lent, liːnd|lent, liːnd|спиратися, нахилятися|He leaned against the wall.
leap|leapt/leaped|leapt/leaped|liːp|lept, liːpt|lept, liːpt|стрибати|She leapt over the fence.
misspell|misspelt/misspelled|misspelt/misspelled|ˌmɪsˈspel|ˌmɪsˈspelt, ˌmɪsˈspeld|ˌmɪsˈspelt, ˌmɪsˈspeld|писати з помилкою|He misspelled the word.
dwell|dwelt/dwelled|dwelt/dwelled|dwel|dwelt, dweld|dwelt, dweld|мешкати (книжне)|They dwelt in the forest.
# Звук /ʌ/ | Друга й третя форми з /ʌ/: stick – stuck – stuck
stick|stuck|stuck|stɪk|stʌk|stʌk|приклеювати, застрягати|I stuck a stamp on the letter.
hang|hung|hung|hæŋ|hʌŋ|hʌŋ|вішати, висіти|She hung her coat up.
dig|dug|dug|dɪɡ|dʌɡ|dʌɡ|копати|The dog dug a hole.
strike|struck|struck|straɪk|strʌk|strʌk|вдаряти, страйкувати|Lightning struck the tree.
swing|swung|swung|swɪŋ|swʌŋ|swʌŋ|гойдатися|The door swung open.
spin|spun|spun|spɪn|spʌn|spʌn|крутитися, прясти|The wheel spun fast.
sting|stung|stung|stɪŋ|stʌŋ|stʌŋ|жалити|A bee stung me.
cling|clung|clung|klɪŋ|klʌŋ|klʌŋ|чіплятися|The child clung to her mother.
fling|flung|flung|flɪŋ|flʌŋ|flʌŋ|жбурляти|He flung the door open.
sling|slung|slung|slɪŋ|slʌŋ|slʌŋ|закидати, перекидати|She slung the bag over her shoulder.
string|strung|strung|strɪŋ|strʌŋ|strʌŋ|нанизувати, натягувати|They strung lights across the street.
wring|wrung|wrung|rɪŋ|rʌŋ|rʌŋ|викручувати|He wrung out the towel.
slink|slunk|slunk|slɪŋk|slʌŋk|slʌŋk|прокрадатися|The fox slunk away.
overhang|overhung|overhung|ˌəʊvəˈhæŋ|ˌəʊvəˈhʌŋ|ˌəʊvəˈhʌŋ|нависати|Trees overhung the path.
# -ore, -orn
bear|bore|borne/born|beə|bɔː|bɔːn|терпіти, народжувати|She bore the pain bravely.
forbear|forbore|forborne|fɔːˈbeə|fɔːˈbɔː|fɔːˈbɔːn|утримуватися (книжне)|He forbore to comment.
forswear|forswore|forsworn|fɔːˈsweə|fɔːˈswɔː|fɔːˈswɔːn|зрікатися (книжне)|They forswore violence.
# Третя на -en
beat|beat|beaten|biːt|biːt|ˈbiːtən|бити, перемагати|We beat them last week.
forgive|forgave|forgiven|fəˈɡɪv|fəˈɡeɪv|fəˈɡɪvən|пробачати|She forgave him.
mistake|mistook|mistaken|mɪˈsteɪk|mɪˈstʊk|mɪˈsteɪkən|помилково сприймати|I mistook her for my sister.
forbid|forbade|forbidden|fəˈbɪd|fəˈbæd|fəˈbɪdən|забороняти|They forbade smoking there.
overtake|overtook|overtaken|ˌəʊvəˈteɪk|ˌəʊvəˈtʊk|ˌəʊvəˈteɪkən|обганяти|A bus overtook us.
undertake|undertook|undertaken|ˌʌndəˈteɪk|ˌʌndəˈtʊk|ˌʌndəˈteɪkən|братися за|He undertook a hard task.
retake|retook|retaken|ˌriːˈteɪk|ˌriːˈtʊk|ˌriːˈteɪkən|перескладати|She retook the exam.
partake|partook|partaken|pɑːˈteɪk|pɑːˈtʊk|pɑːˈteɪkən|брати участь (книжне)|We partook in the feast.
foresee|foresaw|foreseen|fɔːˈsiː|fɔːˈsɔː|fɔːˈsiːn|передбачати|Nobody foresaw the crisis.
oversee|oversaw|overseen|ˌəʊvəˈsiː|ˌəʊvəˈsɔː|ˌəʊvəˈsiːn|наглядати|She oversaw the work.
tread|trod|trodden|tred|trɒd|ˈtrɒdən|ступати|He trod on my foot.
forsake|forsook|forsaken|fəˈseɪk|fəˈsʊk|fəˈseɪkən|покидати (книжне)|He forsook his old friends.
befall|befell|befallen|bɪˈfɔːl|bɪˈfel|bɪˈfɔːlən|спіткати (книжне)|A disaster befell the town.
beget|begot|begotten|bɪˈɡet|bɪˈɡɒt|bɪˈɡɒtən|породжувати (застаріле)|Violence begot more violence.
# -ed, потім -n | Друга форма правильна, третя зазвичай на -n
show|showed|shown/showed|ʃəʊ|ʃəʊd|ʃəʊn, ʃəʊd|показувати|He showed me the way.
prove|proved|proven/proved|pruːv|pruːvd|ˈpruːvən, pruːvd|доводити|She proved her point.
swell|swelled|swollen/swelled|swel|sweld|ˈswəʊlən, sweld|набрякати|My ankle swelled up.
sew|sewed|sewn/sewed|səʊ|səʊd|səʊn, səʊd|шити|She sewed a button on.
sow|sowed|sown/sowed|səʊ|səʊd|səʊn, səʊd|сіяти|They sowed the seeds in spring.
mow|mowed|mown/mowed|məʊ|məʊd|məʊn, məʊd|косити|He mowed the lawn.
saw|sawed|sawn/sawed|sɔː|sɔːd|sɔːn, sɔːd|пиляти|He sawed the log in half.
shear|sheared|shorn/sheared|ʃɪə|ʃɪəd|ʃɔːn, ʃɪəd|стригти овець|They sheared the sheep.
strew|strewed|strewn/strewed|struː|struːd|struːn, struːd|розкидати|They strewed flowers on the path.
hew|hewed|hewn/hewed|hjuː|hjuːd|hjuːn, hjuːd|рубати, тесати|They hewed the stone by hand.
# Друга = третя
lay|laid|laid|leɪ|leɪd|leɪd|класти, стелити|She laid the table.
shoot|shot|shot|ʃuːt|ʃɒt|ʃɒt|стріляти, знімати кіно|They shot the film in Spain.
shine|shone|shone|ʃaɪn|ʃɒn|ʃɒn|світити|The sun shone all day.
light|lit/lighted|lit/lighted|laɪt|lɪt, ˈlaɪtɪd|lɪt, ˈlaɪtɪd|запалювати|He lit a candle.
slide|slid|slid|slaɪd|slɪd|slɪd|ковзати|The car slid on the ice.
spit|spat|spat|spɪt|spæt|spæt|плювати|He spat on the ground.
bind|bound|bound|baɪnd|baʊnd|baʊnd|зв'язувати|They bound his hands.
grind|ground|ground|ɡraɪnd|ɡraʊnd|ɡraʊnd|молоти|She ground the coffee.
wind|wound|wound|waɪnd|waʊnd|waʊnd|намотувати, звиватися|He wound the rope around the tree.
babysit|babysat|babysat|ˈbeɪbisɪt|ˈbeɪbisæt|ˈbeɪbisæt|доглядати дітей|I babysat for my neighbours.
misunderstand|misunderstood|misunderstood|ˌmɪsʌndəˈstænd|ˌmɪsʌndəˈstʊd|ˌmɪsʌndəˈstʊd|неправильно розуміти|I misunderstood the question.
overhear|overheard|overheard|ˌəʊvəˈhɪə|ˌəʊvəˈhɜːd|ˌəʊvəˈhɜːd|випадково почути|I overheard their conversation.
mishear|misheard|misheard|ˌmɪsˈhɪə|ˌmɪsˈhɜːd|ˌmɪsˈhɜːd|недочути|I misheard your name.
repay|repaid|repaid|rɪˈpeɪ|rɪˈpeɪd|rɪˈpeɪd|повертати борг|He repaid the loan.
overpay|overpaid|overpaid|ˌəʊvəˈpeɪ|ˌəʊvəˈpeɪd|ˌəʊvəˈpeɪd|переплачувати|We overpaid for the tickets.
retell|retold|retold|ˌriːˈtel|ˌriːˈtəʊld|ˌriːˈtəʊld|переказувати|She retold the story.
foretell|foretold|foretold|fɔːˈtel|fɔːˈtəʊld|fɔːˈtəʊld|провіщати|She foretold the future.
resell|resold|resold|ˌriːˈsel|ˌriːˈsəʊld|ˌriːˈsəʊld|перепродавати|He resold the tickets.
outsell|outsold|outsold|ˌaʊtˈsel|ˌaʊtˈsəʊld|ˌaʊtˈsəʊld|продаватися краще за|The book outsold all the others.
remake|remade|remade|ˌriːˈmeɪk|ˌriːˈmeɪd|ˌriːˈmeɪd|переробляти|They remade the film.
rewind|rewound|rewound|ˌriːˈwaɪnd|ˌriːˈwaʊnd|ˌriːˈwaʊnd|перемотувати назад|I rewound the tape.
unwind|unwound|unwound|ˌʌnˈwaɪnd|ˌʌnˈwaʊnd|ˌʌnˈwaʊnd|розмотувати, розслаблятися|She unwound the bandage.
withhold|withheld|withheld|wɪðˈhəʊld|wɪðˈheld|wɪðˈheld|утримувати, приховувати|They withheld the truth.
uphold|upheld|upheld|ʌpˈhəʊld|ʌpˈheld|ʌpˈheld|підтримувати рішення|The court upheld the decision.
withstand|withstood|withstood|wɪðˈstænd|wɪðˈstʊd|wɪðˈstʊd|витримувати|The house withstood the storm.
behold|beheld|beheld|bɪˈhəʊld|bɪˈheld|bɪˈheld|споглядати (книжне)|They beheld a strange sight.
mislay|mislaid|mislaid|ˌmɪsˈleɪ|ˌmɪsˈleɪd|ˌmɪsˈleɪd|покласти не туди|I mislaid my glasses.
# Особливі
lie|lay|lain|laɪ|leɪ|leɪn|лежати|He lay on the sofa.
undo|undid|undone|ʌnˈduː|ʌnˈdɪd|ʌnˈdʌn|скасовувати, розстібати|She undid her coat.
redo|redid|redone|ˌriːˈduː|ˌriːˈdɪd|ˌriːˈdʌn|переробляти|I redid my homework.
overdo|overdid|overdone|ˌəʊvəˈduː|ˌəʊvəˈdɪd|ˌəʊvəˈdʌn|перестаратися|He overdid the salt.
outdo|outdid|outdone|ˌaʊtˈduː|ˌaʊtˈdɪd|ˌaʊtˈdʌn|перевершувати|She outdid everyone.
undergo|underwent|undergone|ˌʌndəˈɡəʊ|ˌʌndəˈwent|ˌʌndəˈɡɒn|зазнавати, проходити|He underwent an operation.
forgo|forwent|forgone|fɔːˈɡəʊ|fɔːˈwent|fɔːˈɡɒn|відмовлятися (книжне)|She forwent dessert.
underlie|underlay|underlain|ˌʌndəˈlaɪ|ˌʌndəˈleɪ|ˌʌndəˈleɪn|лежати в основі|The same idea underlay both plans.
`;
const GROUPS = [], VERBS = [];
let group = 0;
for (const line of RAW.trim().split("\n")) {
  if (line[0] === "#") {
    const [name, hint] = line.slice(1).split("|").map(s => s.trim());
    group = GROUPS.findIndex(g => g.name === name);
    if (group < 0) group = GROUPS.push({ name, hint }) - 1;
  } else {
    const p = line.split("|");
    VERBS.push({ id: p[0], forms: p.slice(0, 3), ipa: p.slice(3, 6), uk: p[6], ex: p[7], g: group });
  }
}
// Слова, які звучать однаково: розпізнавач може написати будь-яке з них.
const SOUNDS_LIKE = {
  won: ["one", "1"], ate: ["eight", "8"], threw: ["through"], knew: ["new"], know: ["no"], blew: ["blue"],
  rode: ["road", "rowed"], write: ["right"], sent: ["cent", "scent"], meet: ["meat"], see: ["sea", "c"],
  seen: ["scene"], buy: ["by", "bye"], be: ["bee", "b"], been: ["bean"], wore: ["war"], worn: ["warn"],
  led: ["lead"], ring: ["wring"], rung: ["wrung"], break: ["brake"], steal: ["steel"], made: ["maid"],
  heard: ["herd"], hear: ["here"], thrown: ["throne"], blown: ["blone"], rose: ["rows"], bore: ["boar"],
  tear: ["tare"], wear: ["where", "ware"], do: ["due"], caught: ["court"], fought: ["fort"], taught: ["taut"],
  grown: ["groan"], flew: ["flu"], flown: ["flone"], saw: ["sore"], sell: ["cell"], read: ["reed", "red"],
  sink: ["sync"], find: ["fined"], build: ["billed"]
};
for (const [w, same] of Object.entries({
  bred: ["bread"], lain: ["lane"], lay: ["ley"], wring: ["ring"], wrung: ["rung"], sew: ["so", "sow"], sow: ["so", "sew"],
  sewed: ["sowed"], sowed: ["sewed"], sewn: ["sown"], sown: ["sewn"], bore: ["boar"], borne: ["born"], bear: ["bare"],
  flee: ["flea"], shear: ["sheer"], leant: ["lent"], lent: ["leant"], hew: ["hue", "hugh"], hewed: ["hued"], mown: ["moan"],
  slay: ["sleigh"], weave: ["weve"], beat: ["beet"], seek: ["sikh"], bet: ["bett"], wind: ["whined", "wined"], rend: ["wrend"],
  knit: ["nit"], cast: ["caste"], overdo: ["overdue"], undo: ["undue"], forgo: ["forego"], forwent: ["forewent"],
  forgone: ["foregone"], sawed: ["sword"], misread: ["misred"], reread: ["rered"], proofread: ["proofred"], kneel: ["neil"],
  saw: ["soar"], bid: ["bidd"], tread: ["tred"]
})) SOUNDS_LIKE[w] = [...(SOUNDS_LIKE[w] || []), ...same];
// Одне написання, два звучання: ці дієслова озвучуємо за транскрипцією, а не за буквами.
const BY_IPA = ["read", "misread", "reread", "proofread", "tear", "wind", "rewind", "unwind", "sow"];
// Для перевірки вимови: як записати форму, щоб написання однозначно передавало звук.
const EARS = { read: ["reed", "red", "red"], misread: ["misreed", "misred", "misred"], reread: ["rereed", "rered", "rered"], proofread: ["proofreed", "proofred", "proofred"] };
const plainIpa = s => s.split(",")[0].replace(/[ˈˌ\s]/g, "");
function distance(a, b) {
  let row = [...b].map((_, i) => i + 1); row.unshift(0);
  [...a].forEach((x, i) => { let diag = row[0]; row[0] = i + 1; for (let j = 1; j <= b.length; j++) { const t = row[j]; row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diag + (x === b[j - 1] ? 0 : 1)); diag = t; } });
  return row[b.length];
}
// Варіанти запису потрібної форми та найсхожіші за звучанням суперники.
function soundCheck(v, i, n = 6) {
  const spell = (x, k) => EARS[x.id] ? [EARS[x.id][k]] : x.forms[k].split("/");
  const good = spell(v, i).flatMap(w => [w, ...(SOUNDS_LIKE[w] || []).filter(s => /^[a-z]{2,}$/.test(s))]);
  const mine = v.ipa[i].split(",").map(plainIpa), seen = new Set(mine), list = [];
  for (const x of VERBS) for (let k = 0; k < 3; k++) {
    const ipa = plainIpa(x.ipa[k]), w = spell(x, k)[0];
    if (seen.has(ipa) || good.includes(w)) continue;
    seen.add(ipa); list.push({ w, d: distance(ipa, mine[0]) / Math.max(ipa.length, mine[0].length) - (x === v ? 1 : 0) });
  }
  return { good: [...new Set(good)], rivals: list.sort((a, b) => a.d - b.d).slice(0, n).map(x => x.w) };
}
