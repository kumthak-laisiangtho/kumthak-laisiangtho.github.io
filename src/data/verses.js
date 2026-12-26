// 40 bibelverser på svenska, engelska och Zopau.
// Redigera fritt. Varje vers kan bara dras en gång per session (id är unik).
// OBS: Zopau-texterna är ett utkast som ska korrigeras av En.
// verse_ref i databasen lagrar id; texten visas på valt språk.
export const verses = [
  {
    id: "rev-21-5",
    ref: { sv: "Uppenbarelseboken 21:5", en: "Revelation 21:5", zo: "Revelation 21:5" },
    text: { sv: "Se, jag gör allting nytt.", en: "Behold, I make all things new.", zo: "En in, na khempeuh a thak in ka bawl hi." },
  },
  {
    id: "lam-3-22",
    ref: { sv: "Klagovisorna 3:22–23", en: "Lamentations 3:22\u201323", zo: "Lamentations 3:22\u201323" },
    text: { sv: "Herrens nåd är det att det icke är ute med oss, ty det är icke slut med hans barmhärtighet. Var morgon är den ny, ja, stor är din trofasthet.", en: "It is because of the LORD's loving kindnesses that we are not consumed, because his compassion doesn't fail. They are new every morning. Great is your faithfulness.", zo: "Topa itna hangin eite a kisia lo hi hang, bang hang hiam cih leh ama hehpihna a bei ngei lo hi. Zingsang sim in a thak hi a, na muanhuaina lian mahmah hi." },
  },
  {
    id: "phil-4-6",
    ref: { sv: "Filipperbrevet 4:6", en: "Philippians 4:6", zo: "Philippians 4:6" },
    text: { sv: "Varen icke bekymrade för något, utan låten i allting edra önskningar bliva kunniga inför Gud.", en: "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.", zo: "Bangmah lungkham kei un, ahih hangin thungetna leh ngetna tawh lungdam kohna tawh na ngetnate Pasian tungah theisak un." },
  },
  {
    id: "phil-4-13",
    ref: { sv: "Filipperbrevet 4:13", en: "Philippians 4:13", zo: "Philippians 4:13" },
    text: { sv: "Jag förmår allt i honom som giver mig kraft.", en: "I can do all things through Christ, who strengthens me.", zo: "Kei hong hatsakpa Khris hangin na khempeuh ka hihthei hi." },
  },
  {
    id: "ps-23-1",
    ref: { sv: "Psaltaren 23:1", en: "Psalm 23:1", zo: "Psalm 23:1" },
    text: { sv: "Herren är min herde, mig skall intet fattas.", en: "The LORD is my shepherd; I shall lack nothing.", zo: "Topa pen kei a hong cingpa hi a, bangmah ka tasam kei ding hi." },
  },
  {
    id: "prov-3-5",
    ref: { sv: "Ordspråksboken 3:5", en: "Proverbs 3:5", zo: "Proverbs 3:5" },
    text: { sv: "Förtrösta på Herren av allt ditt hjärta, och förlita dig icke på ditt förstånd.", en: "Trust in the LORD with all your heart, and don't lean on your own understanding.", zo: "Na lungsim khempeuh tawh Topa muang inla, nangma theihna tungah kinga kei in." },
  },
  {
    id: "jer-29-11",
    ref: { sv: "Jeremia 29:11", en: "Jeremiah 29:11", zo: "Jeremiah 29:11" },
    text: { sv: "Ty jag vet väl, vilka tankar jag har för eder, säger Herren, nämligen fridens tankar och icke ofärdens, till att giva eder en framtid och ett hopp.", en: "For I know the thoughts that I think toward you, says the LORD, thoughts of peace, and not of evil, to give you hope and a future.", zo: "Bang hang hiam cih leh note a ding ka ngaihsutnate ka thei hi, Topa in ci hi, siatna a ding hi lo in, nopsakna a ding ngaihsutna hi a, lametna leh mailam hun hong pia ding hi." },
  },
  {
    id: "ps-46-11",
    ref: { sv: "Psaltaren 46:11", en: "Psalm 46:10", zo: "Psalm 46:10" },
    text: { sv: "Varen stilla och besinnen att jag är Gud.", en: "Be still, and know that I am God.", zo: "Dai unla, kei Pasian ka hihna thei un." },
  },
  {
    id: "isa-41-10",
    ref: { sv: "Jesaja 41:10", en: "Isaiah 41:10", zo: "Isaiah 41:10" },
    text: { sv: "Frukta icke, ty jag är med dig; var ej försagd, ty jag är din Gud. Jag styrker dig, jag hjälper dig ock.", en: "Don't you be afraid, for I am with you. Don't be dismayed, for I am your God. I will strengthen you. Yes, I will help you.", zo: "Lau kei in, bang hang hiam cih leh kei nang tawh ka om hi. Lunghimawh kei in, bang hang hiam cih leh kei na Pasian ka hi hi. Kong hatsak ding a, kong huh ding hi." },
  },
  {
    id: "isa-40-31",
    ref: { sv: "Jesaja 40:31", en: "Isaiah 40:31", zo: "Isaiah 40:31" },
    text: { sv: "Men de som vänta efter Herren hämta ny kraft, de få nya vingfjädrar såsom örnarna.", en: "But those who wait for the LORD will renew their strength. They will mount up with wings like eagles.", zo: "Ahih hangin Topa a ngakte in hatna thak ngah ding uh a, muvanlai bangin kha tawh a lengto ding uh hi." },
  },
  {
    id: "ps-55-23",
    ref: { sv: "Psaltaren 55:23", en: "Psalm 55:22", zo: "Psalm 55:22" },
    text: { sv: "Kasta din börda på Herren, han skall uppehålla dig.", en: "Cast your burden on the LORD, and he will sustain you.", zo: "Na van gik Topa tungah koih inla, amah in hong kem ding hi." },
  },
  {
    id: "mark-9-23",
    ref: { sv: "Markusevangeliet 9:23", en: "Mark 9:23", zo: "Mark 9:23" },
    text: { sv: "Allt förmår den som tror.", en: "All things are possible to him who believes.", zo: "A um mi a ding na khempeuh a piang thei hi." },
  },
  {
    id: "john-14-27",
    ref: { sv: "Johannesevangeliet 14:27", en: "John 14:27", zo: "John 14:27" },
    text: { sv: "Frid lämnar jag efter mig åt eder, min frid giver jag eder.", en: "Peace I leave with you. My peace I give to you.", zo: "Nopsakna note kiangah ka nusia a, ka nopsakna note kong pia hi." },
  },
  {
    id: "matt-28-20",
    ref: { sv: "Matteusevangeliet 28:20", en: "Matthew 28:20", zo: "Matthew 28:20" },
    text: { sv: "Se, jag är med eder alla dagar intill tidens ände.", en: "Behold, I am with you always, even to the end of the age.", zo: "En un, hun bei dongin ni khempeuh note tawh ka om hi." },
  },
  {
    id: "rom-12-12",
    ref: { sv: "Romarbrevet 12:12", en: "Romans 12:12", zo: "Romans 12:12" },
    text: { sv: "Glädjen eder i hoppet, varen tåliga i bedrövelsen, varen uthålliga i bönen.", en: "Rejoicing in hope; enduring in troubles; continuing steadfastly in prayer.", zo: "Lametna ah lungdam un, haksatna ah thuak un, thungetna ah kiptakin om un." },
  },
  {
    id: "col-3-23",
    ref: { sv: "Kolosserbrevet 3:23", en: "Colossians 3:23", zo: "Colossians 3:23" },
    text: { sv: "Allt vad I gören, det gören av hjärtat, såsom för Herren och icke för människor.", en: "Whatever you do, work heartily, as for the Lord, and not for men.", zo: "Na hihna khempeuh lungsim takpi tawh, mite a ding hi lo in, Topa a ding bangin hih un." },
  },
  {
    id: "2tim-1-7",
    ref: { sv: "Andra Timoteusbrevet 1:7", en: "2 Timothy 1:7", zo: "2 Timothy 1:7" },
    text: { sv: "Gud har icke givit oss en försagdhets ande, utan kraftens, kärlekens och tuktighetens ande.", en: "For God didn't give us a spirit of fear, but of power, love, and self-control.", zo: "Bang hang hiam cih leh Pasian in eite launa kha hong pia lo a, hatna, itna leh ki-ukna kha hong pia hi." },
  },
  {
    id: "john-14-1",
    ref: { sv: "Johannesevangeliet 14:1", en: "John 14:1", zo: "John 14:1" },
    text: { sv: "Låt ditt hjärta icke oroas; tro på Gud, och tro på mig.", en: "Don't let your heart be troubled. Believe in God. Believe also in me.", zo: "Na lungsim lungkham kei in; Pasian um inla, kei zong hong um in." },
  },
  {
    id: "ps-121-8",
    ref: { sv: "Psaltaren 121:8", en: "Psalm 121:8", zo: "Psalm 121:8" },
    text: { sv: "Herren skall bevara din utgång och din ingång, från nu och till evig tid.", en: "The LORD will keep your going out and your coming in, from this time on, and forevermore.", zo: "Topa in na paikhia leh na lutna, tu panin a tawntung dong hong kem ding hi." },
  },
  {
    id: "rom-15-13",
    ref: { sv: "Romarbrevet 15:13", en: "Romans 15:13", zo: "Romans 15:13" },
    text: { sv: "Må hoppets Gud uppfylla eder med all glädje och frid i tron.", en: "Now may the God of hope fill you with all joy and peace in believing.", zo: "Lametna Pasian in upna sungah lungdamna leh nopsakna khempeuh tawh note hong dimsak ta hen." },
  },
  {
    id: "josh-1-9",
    ref: { sv: "Josua 1:9", en: "Joshua 1:9", zo: "Joshua 1:9" },
    text: { sv: "Var frimodig och oförfärad; ty Herren, din Gud, är med dig varthelst du går.", en: "Be strong and courageous, for the LORD your God is with you wherever you go.", zo: "Hat inla, hangsan in; bang hang hiam cih leh na paina peuhpeuh ah Topa na Pasian nang tawh a om hi." },
  },
  {
    id: "ps-118-24",
    ref: { sv: "Psaltaren 118:24", en: "Psalm 118:24", zo: "Psalm 118:24" },
    text: { sv: "Detta är den dag som Herren har gjort; låt oss fröjdas och vara glada på den.", en: "This is the day that the LORD has made. We will rejoice and be glad in it!", zo: "Hih ni pen Topa in a bawl ni hi a, eite lungdam in i nuam ding uh hi." },
  },
  {
    id: "num-6-24",
    ref: { sv: "Fjärde Moseboken 6:24–26", en: "Numbers 6:24\u201326", zo: "Numbers 6:24\u201326" },
    text: { sv: "Herren välsigne dig och bevare dig. Herren låte sitt ansikte lysa över dig och vare dig nådig. Herren vände sitt ansikte till dig och give dig frid.", en: "The LORD bless you, and keep you. The LORD make his face shine on you, and be gracious to you. The LORD lift up his face toward you, and give you peace.", zo: "Topa in thupha hong pia henla, hong kem hen. Topa in a mai na tungah tangsak henla, hehpihna hong pia hen. Topa in a mai nang lamah nga henla, nopsakna hong pia hen." },
  },
  {
    id: "isa-43-19",
    ref: { sv: "Jesaja 43:19", en: "Isaiah 43:19", zo: "Isaiah 43:19" },
    text: { sv: "Se, jag gör något nytt. Redan nu visar det sig; märken I det icke?", en: "Behold, I will do a new thing. It springs out now. Don't you know it?", zo: "En un, na thak khat ka bawl ding hi. Tu in hong piang khin a, na thei kei uh hiam?" },
  },
  {
    id: "ps-37-5",
    ref: { sv: "Psaltaren 37:5", en: "Psalm 37:5", zo: "Psalm 37:5" },
    text: { sv: "Befall din väg åt Herren och förtrösta på honom; han skall göra det.", en: "Commit your way to the LORD. Trust also in him, and he will do this.", zo: "Na lampi Topa tungah ap inla, amah muang in; amah in hih ding hi." },
  },
  {
    id: "matt-11-28",
    ref: { sv: "Matteusevangeliet 11:28", en: "Matthew 11:28", zo: "Matthew 11:28" },
    text: { sv: "Kommen till mig, I alla som arbeten och ären betungade, så skall jag giva eder ro.", en: "Come to me, all you who labor and are heavily burdened, and I will give you rest.", zo: "Na semgim leh van gik a pua mi khempeuh, kei kiangah hong pai unla, tawlngakna kong pia ding hi." },
  },
  {
    id: "gal-5-22",
    ref: { sv: "Galaterbrevet 5:22", en: "Galatians 5:22", zo: "Galatians 5:22" },
    text: { sv: "Andens frukt åter är kärlek, glädje, frid, tålamod, mildhet, godhet, trofasthet.", en: "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith.", zo: "Ahih hangin Kha gah pen itna, lungdamna, nopsakna, thuakna, migitna, hoihna, upna ahi hi." },
  },
  {
    id: "heb-11-1",
    ref: { sv: "Hebreerbrevet 11:1", en: "Hebrews 11:1", zo: "Hebrews 11:1" },
    text: { sv: "Men tron är en fast tillförsikt om det som man hoppas, en övertygelse om ting som man icke ser.", en: "Now faith is assurance of things hoped for, proof of things not seen.", zo: "Upna pen i lamette a piang taktak ding hi ci-in muanna hi a, i muh lohte a om taktak hi ci-in theihna ahi hi." },
  },
  {
    id: "ps-19-15",
    ref: { sv: "Psaltaren 19:15", en: "Psalm 19:14", zo: "Psalm 19:14" },
    text: { sv: "Låt min muns ord och mitt hjärtas tankar vara dig till behag, Herre, min klippa och min förlossare.", en: "Let the words of my mouth and the meditation of my heart be acceptable in your sight, LORD, my rock, and my redeemer.", zo: "Topa, ka suangpi leh kei hong tankhiapa aw, ka kam panin a paikhia thute leh ka lungsim ngaihsutnate na mai ah a hoih hi ta hen." },
  },
  {
    id: "1cor-13-13",
    ref: { sv: "Första Korintierbrevet 13:13", en: "1 Corinthians 13:13", zo: "1 Corinthians 13:13" },
    text: { sv: "Så bliva de då beståndande, tron, hoppet, kärleken, dessa tre; men störst bland dem är kärleken.", en: "But now faith, hope, and love remain—these three. The greatest of these is love.", zo: "Tu in upna, lametna, itna, hih thumte a om hi; hihte lak panin a lian pen itna ahi hi." },
  },
  {
    id: "ps-90-12",
    ref: { sv: "Psaltaren 90:12", en: "Psalm 90:12", zo: "Psalm 90:12" },
    text: { sv: "Lär oss att så räkna våra dagar, att vi få visa hjärtan.", en: "So teach us to number our days, that we may gain a heart of wisdom.", zo: "Pilna lungsim ka ngah theih nadingun ka nite uh sim ding hong hilh in." },
  },
  {
    id: "deut-31-8",
    ref: { sv: "Femte Moseboken 31:8", en: "Deuteronomy 31:8", zo: "Deuteronomy 31:8" },
    text: { sv: "Herren går själv framför dig, han skall vara med dig; han skall icke lämna dig eller övergiva dig. Frukta icke och var icke förfärad.", en: "The LORD himself goes before you. He will be with you. He will not fail you nor forsake you. Don't be afraid. Don't be discouraged.", zo: "Topa mahmah na mai ah pai a, nang tawh a om ding hi. Amah in hong nusia kei ding a, hong taisan kei ding hi. Lau kei inla, lunghimawh kei in." },
  },
  {
    id: "john-8-12",
    ref: { sv: "Johannesevangeliet 8:12", en: "John 8:12", zo: "John 8:12" },
    text: { sv: "Jag är världens ljus. Den som följer mig skall icke vandra i mörkret, utan skall hava livets ljus.", en: "I am the light of the world. He who follows me will not walk in the darkness, but will have the light of life.", zo: "Kei pen leitung a vakna ka hi hi. Kei hong zui mi in mialna sungah pai kei ding a, nuntakna vakna a nei ding hi." },
  },
  {
    id: "ps-27-1",
    ref: { sv: "Psaltaren 27:1", en: "Psalm 27:1", zo: "Psalm 27:1" },
    text: { sv: "Herren är mitt ljus och min frälsning; för vem skulle jag frukta?", en: "The LORD is my light and my salvation. Whom shall I fear?", zo: "Topa pen ka vakna leh ka hotkhiatna hi a, kua ka lau ding hiam?" },
  },
  {
    id: "rom-8-28",
    ref: { sv: "Romarbrevet 8:28", en: "Romans 8:28", zo: "Romans 8:28" },
    text: { sv: "Vi veta att för dem som älska Gud samverkar allt till det bästa.", en: "We know that all things work together for good for those who love God.", zo: "Pasian a it mite a ding na khempeuh a hoih dingin a semkhawm hi, cih i thei hi." },
  },
  {
    id: "isa-26-3",
    ref: { sv: "Jesaja 26:3", en: "Isaiah 26:3", zo: "Isaiah 26:3" },
    text: { sv: "Den som är fast i sitt sinne bevarar du i frid, i frid, ty på dig förtröstar han.", en: "You will keep whoever's mind is steadfast in perfect peace, because he trusts in you.", zo: "A lungsim a kiptak mi pen nopsakna kicing sungah na kem hi, bang hang hiam cih leh amah in nang hong muang hi." },
  },
  {
    id: "ps-100-5",
    ref: { sv: "Psaltaren 100:5", en: "Psalm 100:5", zo: "Psalm 100:5" },
    text: { sv: "Ty Herren är god, hans nåd varar evinnerligen och hans trofasthet från släkte till släkte.", en: "For the LORD is good. His loving kindness endures forever, his faithfulness to all generations.", zo: "Bang hang hiam cih leh Topa a hoih hi; ama itna a tawntungin om a, ama muanhuaina khang simin a om hi." },
  },
  {
    id: "mic-6-8",
    ref: { sv: "Mika 6:8", en: "Micah 6:8", zo: "Micah 6:8" },
    text: { sv: "Det är dig sagt, o människa, vad gott är och vad Herren av dig begär: att du gör det rätta, älskar barmhärtighet och vandrar i ödmjukhet inför din Gud.", en: "He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?", zo: "Mihing aw, a hoih pen nang tungah hong kilak khin hi. Topa in nang kiang panin bang hong deih hiam? Thumaan hih ding, hehpihna it ding, na Pasian tawh kiniamkhiatna tawh pai ding ahi hi." },
  },
  {
    id: "eph-3-20",
    ref: { sv: "Efesierbrevet 3:20", en: "Ephesians 3:20", zo: "Ephesians 3:20" },
    text: { sv: "Men honom som förmår göra långt mer än allt vad vi bedja eller tänka, honom vare ära.", en: "Now to him who is able to do exceedingly abundantly above all that we ask or think, to him be the glory.", zo: "I nget leh i ngaihsut khempeuh sangin a tamzaw a hih thei Pa tungah minthanna om ta hen." },
  },
  {
    id: "ps-65-12",
    ref: { sv: "Psaltaren 65:12", en: "Psalm 65:11", zo: "Psalm 65:11" },
    text: { sv: "Du kröner året med ditt goda, och dina spår drypa av fetma.", en: "You crown the year with your bounty. Your carts overflow with abundance.", zo: "Na hoihna tawh kum na lukhu sak a, na lampite hauhnate tawh a dim hi." },
  },
]

// Hitta versens text/referens på valt språk utifrån lagrat id
// (faller tillbaka på lagrad text för äldre sessioner).
export function localizeVerse(participant, lang) {
  const verse = verses.find((v) => v.id === participant?.verse_ref)
  if (!verse) return { text: participant?.verse_text ?? '', ref: participant?.verse_ref ?? '' }
  return { text: verse.text[lang] ?? verse.text.sv, ref: verse.ref[lang] ?? verse.ref.sv }
}
