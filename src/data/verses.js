// 40 bibelverser från bible.com:
// Svenska: Svenska Folkbibeln 2015 (SFB15) © Stiftelsen Svenska Folkbibeln
// English: New King James Version (NKJV) © 1982 Thomas Nelson
// Zopau: Tedim Bible (TDB) © Bible Society of Myanmar
// Varje vers kan bara dras en gång per session (id är unik).
// verse_ref i databasen lagrar id; texten visas på valt språk.
export const verseVersions = { sv: 'SFB15', en: 'NKJV', zo: 'TDB' }
export const verses = [
  {
    id: "rev-21-5",
    ref: { sv: "Uppenbarelseboken 21:5", en: "Revelation 21:5", zo: "Revelation 21:5" },
    text: { sv: "Och han som satt på tronen sade: \"Se, jag gör allting nytt.\" Och han sade: \"Skriv, för dessa ord är trovärdiga och sanna.\"", en: "Then He who sat on the throne said, “Behold, I make all things new.” And He said to me, “Write, for these words are true and faithful.”", zo: "Tua ciangin tokhom tungah a tupa in, “Tu-in na khempeuh a thakin ka bawl hi,” ci hi. Tua ciangin, “Hih thute thumanin muantaak ahih manin lai-ah gelh in,” hong ci lai hi." },
  },
  {
    id: "lam-3-22",
    ref: { sv: "Klagovisorna 3:22–23", en: "Lamentations 3:22\u201323", zo: "Lamentations 3:22\u201323" },
    text: { sv: "Det är HERRENS nåd att det inte är ute med oss, att det inte är slut med hans barmhärtighet. Den är ny varje morgon, stor är din trofasthet.", en: "Through the LORD’s mercies we are not consumed, Because His compassions fail not. They are new every morning; Great is Your faithfulness.", zo: "A bei thei lo TOPA’ hong itna le a hehpihna a kizom paisuak hi a, zing nisuak bangin thaksuak tawntung a, ni a hong suah pelmawh mah tawh a kibang ahi hi." },
  },
  {
    id: "phil-4-6",
    ref: { sv: "Filipperbrevet 4:6", en: "Philippians 4:6", zo: "Philippians 4:6" },
    text: { sv: "Bekymra er inte för något, utan låt Gud få veta alla era önskningar genom bön och åkallan med tacksägelse.", en: "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God", zo: "Thu khat peuhpeuhah lunghimawh lua kei unla, na kisap bangbang uh, lungdamna tawh Pasian kiangah na ngen un." },
  },
  {
    id: "phil-4-13",
    ref: { sv: "Filipperbrevet 4:13", en: "Philippians 4:13", zo: "Philippians 4:13" },
    text: { sv: "Allt förmår jag i honom som ger mig kraft.", en: "I can do all things through Christ who strengthens me.", zo: "Khrih in a hong piak vangliatna tawh hihte khempeuh nawkzawh nading thahatna a nei ka hi hi." },
  },
  {
    id: "ps-23-1",
    ref: { sv: "Psaltaren 23:1", en: "Psalm 23:1", zo: "Psalm 23:1" },
    text: { sv: "HERREN är min herde, mig ska inget fattas.", en: "The LORD is my shepherd; I shall not want.", zo: "TOPA pen tuucin bangin hong cing hi a, kisapna teng kicing ta hi." },
  },
  {
    id: "prov-3-5",
    ref: { sv: "Ordspråksboken 3:5", en: "Proverbs 3:5", zo: "Proverbs 3:5" },
    text: { sv: "Förtrösta på HERREN av hela ditt hjärta, förlita dig inte på ditt förstånd.", en: "Trust in the LORD with all your heart, And lean not on your own understanding", zo: "Na lungsim khempeuh tawh TOPA muang inla, nang’ theihna suang kei in." },
  },
  {
    id: "jer-29-11",
    ref: { sv: "Jeremia 29:11", en: "Jeremiah 29:11", zo: "Jeremiah 29:11" },
    text: { sv: "Jag vet vilka tankar jag har för er, säger HERREN, nämligen fridens tankar och inte ofärdens för att ge er en framtid och ett hopp.", en: "For I know the thoughts that I think toward you, says the LORD, thoughts of peace and not of evil, to give you a future and a hope.", zo: "Bang hang hiam cih leh TOPA in kong cihin-ah, mai lamah lametna note kong piakkik ding, na siatna ding uh hi loin na phattuamna ding uh geelna ka neihte kei bek in ka thei hi." },
  },
  {
    id: "ps-46-11",
    ref: { sv: "Psaltaren 46:11", en: "Psalm 46:10", zo: "Psalm 46:10" },
    text: { sv: "\"Bli stilla och besinna att jag är Gud, upphöjd bland folken, upphöjd på jorden.\"", en: "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth!", zo: "“Om hithiat unla, Pasian ka hihna thei un. Minamte lakah keimah hong kisangsak a, leitung khempeuhah ka min hong kithangsak hi,” a ci hi." },
  },
  {
    id: "isa-41-10",
    ref: { sv: "Jesaja 41:10", en: "Isaiah 41:10", zo: "Isaiah 41:10" },
    text: { sv: "Var inte rädd, för jag är med dig, se dig inte ängsligt om, för jag är din Gud. Jag styrker dig, jag hjälper dig, jag stöder dig med min rättfärdighets högra hand.", en: "Fear not, for I am with you; Be not dismayed, for I am your God. I will strengthen you, Yes, I will help you, I will uphold you with My righteous right hand.’", zo: "Nang hong ompih ka hih manin lau kei in. Na Pasian ka hih manin lungkia kei in. Nang hong thakhauhsakin ka hong huh ding a, nang hong huhin ka hong honkhia ding hi." },
  },
  {
    id: "isa-40-31",
    ref: { sv: "Jesaja 40:31", en: "Isaiah 40:31", zo: "Isaiah 40:31" },
    text: { sv: "Men de som hoppas på HERREN får ny kraft, de lyfter med vingar som örnar. De springer utan att mattas, de vandrar utan att bli trötta.", en: "But those who wait on the LORD Shall renew their strength; They shall mount up with wings like eagles, They shall run and not be weary, They shall walk and not faint.", zo: "Ahih hangin TOPA a muang mite a tha uh dimkik ding a, muvanlai bangin kha tawh leengto-in, amaute tai napi-un tawl lo ding uh a, amaute lam pai napi-un gim lo ding uh hi." },
  },
  {
    id: "ps-55-23",
    ref: { sv: "Psaltaren 55:23", en: "Psalm 55:22", zo: "Psalm 55:22" },
    text: { sv: "Kasta din börda på HERREN, han ska uppehålla dig. Han ska aldrig låta den rättfärdige vackla.", en: "Cast your burden on the LORD, And He shall sustain you; He shall never permit the righteous to be moved.", zo: "TOPA tungah na vangik nga in, amah in hong huh ding hi. Amah in mi thumante kilingsak ngei lo ding hi." },
  },
  {
    id: "mark-9-23",
    ref: { sv: "Markusevangeliet 9:23", en: "Mark 9:23", zo: "Mark 9:23" },
    text: { sv: "Jesus sade till honom: \"Om du kan? Allt är möjligt för den som tror.\"", en: "Jesus said to him, “If you can believe, all things are possible to him who believes.”", zo: "Jesuh in, “Bang hangin na hihtheih leh, ci na hi hiam? A umte a dingin na khempeuh hithei hi lo ahi hiam?” a ci hi." },
  },
  {
    id: "john-14-27",
    ref: { sv: "Johannesevangeliet 14:27", en: "John 14:27", zo: "John 14:27" },
    text: { sv: "Frid lämnar jag åt er. Min frid ger jag er. Jag ger er inte det som världen ger. Låt inte era hjärtan oroas och var inte modlösa.", en: "Peace I leave with you, My peace I give to you; not as the world gives do I give to you. Let not your heart be troubled, neither let it be afraid.", zo: "Note tungah keima neih bang lungnopna ka hong pia ding hi. Tua ka hong piak ding lungnopna pen leitung mite in a piaktheih a kip lo lungnopnate pawl hi lo hi. Tua ahih manin lau kei unla, zong lungkham kei un." },
  },
  {
    id: "matt-28-20",
    ref: { sv: "Matteusevangeliet 28:20", en: "Matthew 28:20", zo: "Matthew 28:20" },
    text: { sv: "och lär dem att hålla allt som jag befallt er. Och se, jag är med er alla dagar till tidens slut.\"", en: "Teaching them to observe all things that I have commanded you; and lo, I am with you always, even to the end of the age.” Amen.", zo: "Tua ciangin note tungah ka hong gen thute khempeuh a zuih nadingun na hilh un. Hun bei dongin note a hong ompih tawntung ding ka hihna thu phawk ta un,” a ci hi." },
  },
  {
    id: "rom-12-12",
    ref: { sv: "Romarbrevet 12:12", en: "Romans 12:12", zo: "Romans 12:12" },
    text: { sv: "Var glada i hoppet, tåliga i lidandet, uthålliga i bönen.", en: "Rejoicing in hope, patient in tribulation, continuing steadfastly in prayer", zo: "Lamet na neihna hangun lungdamin om tawntung unla, lungkhamna na thuak uh ciangin lungduai-in thu na ngen tawntung un." },
  },
  {
    id: "col-3-23",
    ref: { sv: "Kolosserbrevet 3:23", en: "Colossians 3:23", zo: "Colossians 3:23" },
    text: { sv: "Vad ni än gör, gör det av hjärtat, som för Herren och inte för människor.", en: "And whatever you do, do it heartily, as to the Lord and not to men", zo: "Mite’ nasem bangin kingaihsun loin, Pasian’ nasem bangin kingaihsun unla, na sep peuhpeuh uh lungsim takpi tawh lawpin sem un." },
  },
  {
    id: "2tim-1-7",
    ref: { sv: "Andra Timoteusbrevet 1:7", en: "2 Timothy 1:7", zo: "2 Timothy 1:7" },
    text: { sv: "Gud har inte gett oss modlöshetens ande, utan kraftens, kärlekens och självbehärskningens Ande.", en: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.", zo: "Bang hang hiam cih leh Pasian in eite tungah meidawina lungsim hong guan lo a, thahatna, ki-itna, pumpi ki-ukzawhna lungsim hong guan hizaw hi." },
  },
  {
    id: "john-14-1",
    ref: { sv: "Johannesevangeliet 14:1", en: "John 14:1", zo: "John 14:1" },
    text: { sv: "Låt inte era hjärtan oroas. Tro på Gud och tro på mig.", en: "“Let not your heart be troubled; you believe in God, believe also in Me.", zo: "Tua ciangin Jesuh in a nungzuite kiangah, “Note lunghimawh kei un. Pasian um unla, kei zong hong um un." },
  },
  {
    id: "ps-121-8",
    ref: { sv: "Psaltaren 121:8", en: "Psalm 121:8", zo: "Psalm 121:8" },
    text: { sv: "HERREN ska bevara din utgång och din ingång, från nu och till evig tid.", en: "The LORD shall preserve your going out and your coming in From this time forth, and even forevermore.", zo: "TOPA in tua kipan a tawntungin na vaksuk na vaktohna-ah nang hong kem ding hi." },
  },
  {
    id: "rom-15-13",
    ref: { sv: "Romarbrevet 15:13", en: "Romans 15:13", zo: "Romans 15:13" },
    text: { sv: "Må nu hoppets Gud fylla er med all glädje och frid i tron, så att ni överflödar i hoppet genom den helige Andes kraft.", en: "Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope by the power of the Holy Spirit.", zo: "Kha Siangtho’ huhna tawh note’ lametna a khan semsem theih nadingin, lametna a hong piathei Pasian in, amah na upna uh hangin lungdamna le nopsakna tawh note hong kidimsak tahen." },
  },
  {
    id: "josh-1-9",
    ref: { sv: "Josua 1:9", en: "Joshua 1:9", zo: "Joshua 1:9" },
    text: { sv: "Har jag inte befallt dig att vara stark och frimodig? Var inte rädd eller förfärad, för HERREN din Gud är med dig vart än du går.\"", en: "Have I not commanded you? Be strong and of good courage; do not be afraid, nor be dismayed, for the LORD your God is with you wherever you go.”", zo: "Thu hong pia khin hi lo ka hi hiam? Thahat inla hang in. Lau kei inla lungkia kei in; bang hang hiam cih leh na paina peuhpeuhah TOPA na Pasian nang tawh hong om hi,” a ci hi." },
  },
  {
    id: "ps-118-24",
    ref: { sv: "Psaltaren 118:24", en: "Psalm 118:24", zo: "Psalm 118:24" },
    text: { sv: "Detta är dagen som HERREN har gjort, låt oss jubla och glädjas i den!", en: "This is the day the LORD has made; We will rejoice and be glad in it.", zo: "Hih ni pen TOPA’ hong piak ni hi a, eite lungdamin i kipak ding hi." },
  },
  {
    id: "num-6-24",
    ref: { sv: "Fjärde Moseboken 6:24–26", en: "Numbers 6:24\u201326", zo: "Numbers 6:24\u201326" },
    text: { sv: "HERREN välsigne dig och bevare dig. HERREN låte sitt ansikte lysa över dig och vare dig nådig. HERREN vände sitt ansikte till dig och give dig frid.", en: "“The LORD bless you and keep you; The LORD make His face shine upon you, And be gracious to you; The LORD lift up His countenance upon you, And give you peace.” ’", zo: "TOPA in note thupha hong pia-in hong kem tahen. TOPA in note tungah a maitang hong taangsakin note hong ompih tahen. TOPA in note tungah a maipha hong pia hen la, note tungah nopsakna hong pia ta hen,’ ci-in thupha pia uh hen." },
  },
  {
    id: "isa-43-19",
    ref: { sv: "Jesaja 43:19", en: "Isaiah 43:19", zo: "Isaiah 43:19" },
    text: { sv: "Se, jag gör något nytt. Redan nu visar det sig. Märker ni det inte? Jag ska göra en väg i vildmarken och strömmar i öknen.", en: "Behold, I will do a new thing, Now it shall spring forth; Shall you not know it? I will even make a road in the wilderness And rivers in the desert.", zo: "Tu-in a thak na khat ka bawl a, tu-in hong piangkhia hi. Note in thei lo na hi uh hiam? Gamlakah lam lianpi khat ka bawl ding a, sehnel gam sungah gunte ka luangsak ding hi." },
  },
  {
    id: "ps-37-5",
    ref: { sv: "Psaltaren 37:5", en: "Psalm 37:5", zo: "Psalm 37:5" },
    text: { sv: "Anförtro din väg åt HERREN och lita på honom, han ska göra det.", en: "Commit your way to the LORD, Trust also in Him, And He shall bring it to pass.", zo: "TOPA tungah na vai teng ap in. Amah muang in; amah in hong sem ding hi." },
  },
  {
    id: "matt-11-28",
    ref: { sv: "Matteusevangeliet 11:28", en: "Matthew 11:28", zo: "Matthew 11:28" },
    text: { sv: "Kom till mig, alla ni som arbetar och är tyngda av bördor, så ska jag ge er vila.", en: "Come to Me, all you who labor and are heavy laden, and I will give you rest.", zo: "“Na semin vangik pua-in a gim mite khempeuh aw, ka kiangah hong pai ta un. Note tungah lungsim tawldamna ka hong pia ding hi." },
  },
  {
    id: "gal-5-22",
    ref: { sv: "Galaterbrevet 5:22", en: "Galatians 5:22", zo: "Galatians 5:22" },
    text: { sv: "Andens frukt däremot är kärlek, glädje, frid, tålamod, vänlighet, godhet, trohet", en: "But the fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness, faithfulness", zo: "Ahi zongin Kha Siangtho’ sawlna bangin gamtatnate pen: Itna, lungdamna, lungnopna, lungduaina, migitna, hoihna, cihtakna" },
  },
  {
    id: "heb-11-1",
    ref: { sv: "Hebreerbrevet 11:1", en: "Hebrews 11:1", zo: "Hebrews 11:1" },
    text: { sv: "Tron är en övertygelse om det man hoppas, en visshet om ting som man inte ser.", en: "Now faith is the substance of things hoped for, the evidence of things not seen.", zo: "Upna nei i cih ciangin i muhtheih nai loh i lamette ngah takpi ding, ci-in muanna lungsim neihna ahi hi." },
  },
  {
    id: "ps-19-15",
    ref: { sv: "Psaltaren 19:15", en: "Psalm 19:14", zo: "Psalm 19:14" },
    text: { sv: "Låt min muns ord och mitt hjärtas tankar vara till behag inför dig, HERRE, min klippa och min återlösare.", en: "Let the words of my mouth and the meditation of my heart Be acceptable in Your sight, O LORD, my strength and my Redeemer.", zo: "TOPA, ka belh suangpi le keimah hong tankhia pa aw, ka kammal le ka lungsim ngaihsutnate nangma muhna-ah a sanhuai suaksak ta in!" },
  },
  {
    id: "1cor-13-13",
    ref: { sv: "Första Korintierbrevet 13:13", en: "1 Corinthians 13:13", zo: "1 Corinthians 13:13" },
    text: { sv: "Så består nu tro, hopp och kärlek, dessa tre, och störst av dem är kärleken.", en: "And now abide faith, hope, love, these three; but the greatest of these is love.", zo: "Tu laitakin a omlai thu thumte pen upna, lametna, le itna hi a, tua thumte sung panin itna mah a thu lianpen ahi hi." },
  },
  {
    id: "ps-90-12",
    ref: { sv: "Psaltaren 90:12", en: "Psalm 90:12", zo: "Psalm 90:12" },
    text: { sv: "Lär oss att våra dagar är räknade, så att vi får visa hjärtan.", en: "So teach us to number our days, That we may gain a heart of wisdom.", zo: "Tua ahih ciangin pilna lungsim ka ngah theih nadingun ka nuntak hun uh a tomlam ka theih nadingun hong hilh in." },
  },
  {
    id: "deut-31-8",
    ref: { sv: "Femte Moseboken 31:8", en: "Deuteronomy 31:8", zo: "Deuteronomy 31:8" },
    text: { sv: "HERREN går själv framför dig och han ska vara med dig. Han ska inte lämna dig eller överge dig. Var inte rädd eller förfärad.\"", en: "And the LORD, He is the One who goes before you. He will be with you, He will not leave you nor forsake you; do not fear nor be dismayed.”", zo: "Na mai-ah a pai pa pen TOPA ahi hi. Amah in nang hong ompih ding a, nang hong cimawhsak loin, zong hong nusia lo ding hi. Lau kei inla, lungkia kei in,” a ci hi." },
  },
  {
    id: "john-8-12",
    ref: { sv: "Johannesevangeliet 8:12", en: "John 8:12", zo: "John 8:12" },
    text: { sv: "Jesus talade till dem igen och sade: \"Jag är världens ljus. Den som följer mig ska inte vandra i mörkret utan ha livets ljus.\"", en: "Then Jesus spoke to them again, saying, “I am the light of the world. He who follows Me shall not walk in darkness, but have the light of life.”", zo: "Tua khit ciangin Jesuh in mihonte kiangah a thugenna khatah, “Kei pen leitung khuavak ka hi hi. Kei hong zuite in khuavak nuntakna nei ding uh a, khuamial gamtatna nei lo ding uh hi,” a ci hi." },
  },
  {
    id: "ps-27-1",
    ref: { sv: "Psaltaren 27:1", en: "Psalm 27:1", zo: "Psalm 27:1" },
    text: { sv: "HERREN är mitt ljus och min frälsning. Vem skulle jag frukta? HERREN försvarar mitt liv. Vem skulle jag vara rädd för?", en: "The LORD is my light and my salvation; Whom shall I fear? The LORD is the strength of my life; Of whom shall I be afraid?", zo: "TOPA, ka khuavak le hong honpa ahi hi. Kua kihta ding ka hi hiam? TOPA, kei a dingin munmuanhuai ahi hi. Bang laupih ding ka hi hiam?" },
  },
  {
    id: "rom-8-28",
    ref: { sv: "Romarbrevet 8:28", en: "Romans 8:28", zo: "Romans 8:28" },
    text: { sv: "Vi vet att allt samverkar till det bästa för dem som älskar Gud, dem som är kallade efter hans beslut.", en: "And we know that all things work together for good to those who love God, to those who are the called according to His purpose.", zo: "Ama deihna bang a sem dingin Pasian in a hong sap, amah a it eite a dingin na khempeuh a hoihlamin piangsak hi, ci-in i thei hi." },
  },
  {
    id: "isa-26-3",
    ref: { sv: "Jesaja 26:3", en: "Isaiah 26:3", zo: "Isaiah 26:3" },
    text: { sv: "Den som är fast i sitt sinne bevarar du i frid, i frid, för han förtröstar på dig.", en: "You will keep him in perfect peace, Whose mind is stayed on You, Because he trusts in You.", zo: "TOPA aw, nang hong muang a, nangma tungah a lungsim khempeuh a koih mipa lungnopna kicing pia ta in." },
  },
  {
    id: "ps-100-5",
    ref: { sv: "Psaltaren 100:5", en: "Psalm 100:5", zo: "Psalm 100:5" },
    text: { sv: "Ty HERREN är god. Evig är hans nåd, hans trofasthet varar från släkte till släkte.", en: "For the LORD is good; His mercy is everlasting, And His truth endures to all generations.", zo: "Bang hang hiam cih leh Topa hoih hi. Ama itna kipin kho tawntung a, ama thumanna a khang khangin kip hi." },
  },
  {
    id: "mic-6-8",
    ref: { sv: "Mika 6:8", en: "Micah 6:8", zo: "Micah 6:8" },
    text: { sv: "Han har sagt dig, du människa, vad som är gott. Vad begär HERREN av dig annat än att du gör det rätta, älskar barmhärtighet och vandrar i ödmjukhet med din Gud?", en: "He has shown you, O man, what is good; And what does the LORD require of you But to do justly, To love mercy, And to walk humbly with your God?", zo: "Mun khempeuh-a om no mihingte aw, Topa in a hoih nate hong gen khin zo hi. Topa in note tung panin hong kalh nate in: thuman thute sem ding a, itna kip nei tawntungin, kiniamkhiatna tawh Pasian’ thu man’ ding ahi hi." },
  },
  {
    id: "eph-3-20",
    ref: { sv: "Efesierbrevet 3:20", en: "Ephesians 3:20", zo: "Ephesians 3:20" },
    text: { sv: "Han som kan göra långt mycket mer än allt vi ber om eller tänker oss genom den kraft som verkar i oss", en: "Now to Him who is able to do exceedingly abundantly above all that we ask or think, according to the power that works in us", zo: "Eite a dingin na a hong sepsak, eite’ ngetzah val, le i ngaihsut zawh loh zah dongin a vangliatna tawh tampi tak a hong hihsak thei Pasian tungah minthan’na om ta hen." },
  },
  {
    id: "ps-65-12",
    ref: { sv: "Psaltaren 65:12", en: "Psalm 65:11", zo: "Psalm 65:11" },
    text: { sv: "Du kröner året med ditt goda, dina spår dryper av fetma.", en: "You crown the year with Your goodness, And Your paths drip with abundance.", zo: "Nangma hauhna tawh kum na phasak a, na leeng paina khempeuhah sathau a taak hi." },
  },
]

// Hitta versens text/referens på valt språk utifrån lagrat id
// (faller tillbaka på lagrad text för äldre sessioner).
export function localizeVerse(participant, lang) {
  const verse = verses.find((v) => v.id === participant?.verse_ref)
  if (!verse) return { text: participant?.verse_text ?? '', ref: participant?.verse_ref ?? '' }
  return { text: verse.text[lang] ?? verse.text.sv, ref: verse.ref[lang] ?? verse.ref.sv }
}
