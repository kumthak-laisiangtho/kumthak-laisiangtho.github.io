// 201 bibelverser:
// Svenska: Svenska Folkbibeln 2015 (SFB15) © Stiftelsen Svenska Folkbibeln
// English: New King James Version (NKJV) © 1982 Thomas Nelson
// Zopau: Tedim Bible Revision 2017 (TBR17) © Bible Society of Myanmar
// Varje vers kan bara dras en gång per session (id är unik).
// verse_ref i databasen lagrar id; texten visas på valt språk.
export const verseVersions = { sv: 'SFB15', en: 'NKJV', zo: 'TBR17' }
export const verses = [
  {
    id: "rev-21-5",
    ref: { sv: "Uppenbarelseboken 21:5", en: "Revelation 21:5", zo: "Revelation 21:5" },
    text: { sv: "Och han som satt på tronen sade: \"Se, jag gör allting nytt.\" Och han sade: \"Skriv, för dessa ord är trovärdiga och sanna.\"", en: "Then He who sat on the throne said, “Behold, I make all things new.” And He said to me, “Write, for these words are true and faithful.”", zo: "Tua ciangin tokhom tungah a tupa in, “Tu-in na khempeuh a thakin ka bawl hi,” ci hi. Tua ciangin, “Hih thute thumanin muantaak ahih manin lai ah gelh in,” hong ci lai hi." },
  },
  {
    id: "lam-3-22",
    ref: { sv: "Klagovisorna 3:22–23", en: "Lamentations 3:22\u201323", zo: "Lamentations 3:22\u201323" },
    text: { sv: "Det är HERRENS nåd att det inte är ute med oss, att det inte är slut med hans barmhärtighet. Den är ny varje morgon, stor är din trofasthet.", en: "Through the LORD’s mercies we are not consumed, Because His compassions fail not. They are new every morning; Great is Your faithfulness.", zo: "A bei thei lo Topaʼ hong itna le a hehpihna a kizom paisuak hi a, zing nisuak bangin thaksuak tawntung a, ni a hong suah pelmawh mah tawh a kibang ahi hi." },
  },
  {
    id: "phil-4-6",
    ref: { sv: "Filipperbrevet 4:6", en: "Philippians 4:6", zo: "Philippians 4:6" },
    text: { sv: "Bekymra er inte för något, utan låt Gud få veta alla era önskningar genom bön och åkallan med tacksägelse.", en: "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God", zo: "Thu khat peuhpeuh ah lunghimawh lua kei unla, na kisap bangbang uh, lungdamna tawh Pasian kiangah na ngen un." },
  },
  {
    id: "phil-4-13",
    ref: { sv: "Filipperbrevet 4:13", en: "Philippians 4:13", zo: "Philippians 4:13" },
    text: { sv: "Allt förmår jag i honom som ger mig kraft.", en: "I can do all things through Christ who strengthens me.", zo: "Khris in a hong piak vangliatna tawh hihte khempeuh nawk zawh nading thahatna a nei ka hi hi." },
  },
  {
    id: "ps-23-1",
    ref: { sv: "Psaltaren 23:1", en: "Psalm 23:1", zo: "Psalm 23:1" },
    text: { sv: "HERREN är min herde, mig ska inget fattas.", en: "The LORD is my shepherd; I shall not want.", zo: "Topa pen tuucin bangin hong cing hi a, kisapna teng kicing ta hi." },
  },
  {
    id: "prov-3-5",
    ref: { sv: "Ordspråksboken 3:5", en: "Proverbs 3:5", zo: "Proverbs 3:5" },
    text: { sv: "Förtrösta på HERREN av hela ditt hjärta, förlita dig inte på ditt förstånd.", en: "Trust in the LORD with all your heart, And lean not on your own understanding", zo: "Na lungsim khempeuh tawh Topa muang inla, nangʼ theihna suang kei in." },
  },
  {
    id: "jer-29-11",
    ref: { sv: "Jeremia 29:11", en: "Jeremiah 29:11", zo: "Jeremiah 29:11" },
    text: { sv: "Jag vet vilka tankar jag har för er, säger HERREN, nämligen fridens tankar och inte ofärdens för att ge er en framtid och ett hopp.", en: "For I know the thoughts that I think toward you, says the LORD, thoughts of peace and not of evil, to give you a future and a hope.", zo: "Bang hang hiam cih leh Topa in kong cih in ah, mai lamah lametna kong piak ding, note siat nading hi loin na nopsak nading uh geelna ka neihte kei bek in ka thei hi." },
  },
  {
    id: "ps-46-11",
    ref: { sv: "Psaltaren 46:11", en: "Psalm 46:10", zo: "Psalm 46:10" },
    text: { sv: "\"Bli stilla och besinna att jag är Gud, upphöjd bland folken, upphöjd på jorden.\"", en: "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth!", zo: "“Om hithiat unla, Pasian ka hihna thei un. Minamte lakah keimah hong kisangsak a, leitung khempeuh ah ka min hong kithangsak hi,” a ci hi." },
  },
  {
    id: "isa-41-10",
    ref: { sv: "Jesaja 41:10", en: "Isaiah 41:10", zo: "Isaiah 41:10" },
    text: { sv: "Var inte rädd, för jag är med dig, se dig inte ängsligt om, för jag är din Gud. Jag styrker dig, jag hjälper dig, jag stöder dig med min rättfärdighets högra hand.", en: "Fear not, for I am with you; Be not dismayed, for I am your God. I will strengthen you, Yes, I will help you, I will uphold you with My righteous right hand.’", zo: "nang hong ompih ka hih manin lau kei in. Na Pasian ka hih manin lungkia kei in. Nang hong tha khauhsakin kong huh dinga, nang hong huhin ka hong hon khia ding hi." },
  },
  {
    id: "isa-40-31",
    ref: { sv: "Jesaja 40:31", en: "Isaiah 40:31", zo: "Isaiah 40:31" },
    text: { sv: "Men de som hoppas på HERREN får ny kraft, de lyfter med vingar som örnar. De springer utan att mattas, de vandrar utan att bli trötta.", en: "But those who wait on the LORD Shall renew their strength; They shall mount up with wings like eagles, They shall run and not be weary, They shall walk and not faint.", zo: "Ahih hangin Topa a muang mite a tha uh dimkik dinga, muvanlai bangin kha tawh leeng to-in, amaute tai napi-un tawl lo ding uh a, amaute lam pai napi-un gim lo ding uh hi." },
  },
  {
    id: "ps-55-23",
    ref: { sv: "Psaltaren 55:23", en: "Psalm 55:22", zo: "Psalm 55:22" },
    text: { sv: "Kasta din börda på HERREN, han ska uppehålla dig. Han ska aldrig låta den rättfärdige vackla.", en: "Cast your burden on the LORD, And He shall sustain you; He shall never permit the righteous to be moved.", zo: "Topa tungah na van gik nga in, amah in hong huh ding hi. Amah in mi thumante kiliingsak ngei lo ding hi." },
  },
  {
    id: "mark-9-23",
    ref: { sv: "Markusevangeliet 9:23", en: "Mark 9:23", zo: "Mark 9:23" },
    text: { sv: "Jesus sade till honom: \"Om du kan? Allt är möjligt för den som tror.\"", en: "Jesus said to him, “If you can believe, all things are possible to him who believes.”", zo: "Jesu in, “Bang hangin na hih theih leh, ci na hi hiam? A umte adingin na khempeuh hi thei hi lo ahi hiam?” a ci hi." },
  },
  {
    id: "john-14-27",
    ref: { sv: "Johannesevangeliet 14:27", en: "John 14:27", zo: "John 14:27" },
    text: { sv: "Frid lämnar jag åt er. Min frid ger jag er. Jag ger er inte det som världen ger. Låt inte era hjärtan oroas och var inte modlösa.", en: "Peace I leave with you, My peace I give to you; not as the world gives do I give to you. Let not your heart be troubled, neither let it be afraid.", zo: "Note tungah keima neih bang lungnopna kong pia ding hi. Tua ka hong piak ding lungnopna pen leitung mite in a piak theih a kip lo lungnopnate pawl hi lo hi. Tua ahih manin lau kei unla, zong lungkham kei un." },
  },
  {
    id: "matt-28-20",
    ref: { sv: "Matteusevangeliet 28:20", en: "Matthew 28:20", zo: "Matthew 28:20" },
    text: { sv: "och lär dem att hålla allt som jag befallt er. Och se, jag är med er alla dagar till tidens slut.\"", en: "Teaching them to observe all things that I have commanded you; and lo, I am with you always, even to the end of the age.” Amen.", zo: "Tua ciangin note tungah kong gen thute khempeuh a zuih nadingun na hilh un. Hun bei dongin note a hong ompih tawntung ding ka hihna thu phawk ta un,” a ci hi." },
  },
  {
    id: "rom-12-12",
    ref: { sv: "Romarbrevet 12:12", en: "Romans 12:12", zo: "Romans 12:12" },
    text: { sv: "Var glada i hoppet, tåliga i lidandet, uthålliga i bönen.", en: "Rejoicing in hope, patient in tribulation, continuing steadfastly in prayer", zo: "Lamet na neihna hangun lungdamin om tawntung unla, lungkhamna na thuak uh ciangin lungduai-in thu na ngen tawntung un." },
  },
  {
    id: "col-3-23",
    ref: { sv: "Kolosserbrevet 3:23", en: "Colossians 3:23", zo: "Colossians 3:23" },
    text: { sv: "Vad ni än gör, gör det av hjärtat, som för Herren och inte för människor.", en: "And whatever you do, do it heartily, as to the Lord and not to men", zo: "Miteʼ nasem bangin kingaihsun loin, Pasianʼ nasem bangin kingaihsun unla, na sep peuhpeuh uh lungsim takpi tawh lawpin sem un." },
  },
  {
    id: "2tim-1-7",
    ref: { sv: "Andra Timoteusbrevet 1:7", en: "2 Timothy 1:7", zo: "2 Timothy 1:7" },
    text: { sv: "Gud har inte gett oss modlöshetens ande, utan kraftens, kärlekens och självbehärskningens Ande.", en: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.", zo: "Bang hang hiam cih leh Pasian in eite tungah meidawina lungsim hong guan lo a, thahatna, ki-itna, pumpi ki-uk zawhna lungsim hong guan hizaw hi." },
  },
  {
    id: "john-14-1",
    ref: { sv: "Johannesevangeliet 14:1", en: "John 14:1", zo: "John 14:1" },
    text: { sv: "Låt inte era hjärtan oroas. Tro på Gud och tro på mig.", en: "“Let not your heart be troubled; you believe in God, believe also in Me.", zo: "Tua ciangin Jesu in a nungzuite kiangah, “Note lunghimawh kei un. Pasian um unla, kei zong hong um un." },
  },
  {
    id: "ps-121-8",
    ref: { sv: "Psaltaren 121:8", en: "Psalm 121:8", zo: "Psalm 121:8" },
    text: { sv: "HERREN ska bevara din utgång och din ingång, från nu och till evig tid.", en: "The LORD shall preserve your going out and your coming in From this time forth, and even forevermore.", zo: "Topa in tua kipan a tawntungin na vak suk na vak tohna ah nang hong kem ding hi." },
  },
  {
    id: "rom-15-13",
    ref: { sv: "Romarbrevet 15:13", en: "Romans 15:13", zo: "Romans 15:13" },
    text: { sv: "Må nu hoppets Gud fylla er med all glädje och frid i tron, så att ni överflödar i hoppet genom den helige Andes kraft.", en: "Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope by the power of the Holy Spirit.", zo: "Kha Siangthoʼ huhna tawh noteʼ lametna a khan semsem theih nadingin, lametna a hong pia thei Pasian in, amah na upna uh hangin lungdamna le nopsakna tawh note hong kidimsak tahen." },
  },
  {
    id: "josh-1-9",
    ref: { sv: "Josua 1:9", en: "Joshua 1:9", zo: "Joshua 1:9" },
    text: { sv: "Har jag inte befallt dig att vara stark och frimodig? Var inte rädd eller förfärad, för HERREN din Gud är med dig vart än du går.\"", en: "Have I not commanded you? Be strong and of good courage; do not be afraid, nor be dismayed, for the LORD your God is with you wherever you go.”", zo: "Thu hong pia khin hi lo ka hi hiam? Thahat inla hang in. Lau kei inla lungkia kei in; bang hang hiam cih leh na paina peuhpeuh ah Topa na Pasian nang tawh hong om hi,” a ci hi." },
  },
  {
    id: "ps-118-24",
    ref: { sv: "Psaltaren 118:24", en: "Psalm 118:24", zo: "Psalm 118:24" },
    text: { sv: "Detta är dagen som HERREN har gjort, låt oss jubla och glädjas i den!", en: "This is the day the LORD has made; We will rejoice and be glad in it.", zo: "Hih ni pen Topaʼ hong piak ni hi a, eite lungdamin i kipak ding hi." },
  },
  {
    id: "num-6-24",
    ref: { sv: "Fjärde Moseboken 6:24–26", en: "Numbers 6:24\u201326", zo: "Numbers 6:24\u201326" },
    text: { sv: "HERREN välsigne dig och bevare dig. HERREN låte sitt ansikte lysa över dig och vare dig nådig. HERREN vände sitt ansikte till dig och give dig frid.", en: "“The LORD bless you and keep you; The LORD make His face shine upon you, And be gracious to you; The LORD lift up His countenance upon you, And give you peace.” ’", zo: "Topa in note thupha hong pia-in hong kem tahen. Topa in note tungah a maitang hong taangsakin note hong ompih tahen. Topa in note tungah a maipha hong pia henla, note tungah nopsakna hong pia tahen,’ ci-in thupha pia uh hen." },
  },
  {
    id: "isa-43-19",
    ref: { sv: "Jesaja 43:19", en: "Isaiah 43:19", zo: "Isaiah 43:19" },
    text: { sv: "Se, jag gör något nytt. Redan nu visar det sig. Märker ni det inte? Jag ska göra en väg i vildmarken och strömmar i öknen.", en: "Behold, I will do a new thing, Now it shall spring forth; Shall you not know it? I will even make a road in the wilderness And rivers in the desert.", zo: "Tu-in a thak na khat ka bawl a, tu-in hong piang khia hi. Note in thei lo na hi uh hiam? Gamlak ah lam lianpi khat ka bawl dinga, sehnel gam sungah gunte ka luangsak ding hi." },
  },
  {
    id: "ps-37-5",
    ref: { sv: "Psaltaren 37:5", en: "Psalm 37:5", zo: "Psalm 37:5" },
    text: { sv: "Anförtro din väg åt HERREN och lita på honom, han ska göra det.", en: "Commit your way to the LORD, Trust also in Him, And He shall bring it to pass.", zo: "Topa tungah na vai teng ap in. Amah muang in; amah in hong sem ding hi." },
  },
  {
    id: "matt-11-28",
    ref: { sv: "Matteusevangeliet 11:28", en: "Matthew 11:28", zo: "Matthew 11:28" },
    text: { sv: "Kom till mig, alla ni som arbetar och är tyngda av bördor, så ska jag ge er vila.", en: "Come to Me, all you who labor and are heavy laden, and I will give you rest.", zo: "“Na semin van gik pua-in a gim mite khempeuh aw, ka kiangah hong pai ta un. Note tungah lungsim tawldamna kong pia ding hi." },
  },
  {
    id: "gal-5-22",
    ref: { sv: "Galaterbrevet 5:22", en: "Galatians 5:22", zo: "Galatians 5:22" },
    text: { sv: "Andens frukt däremot är kärlek, glädje, frid, tålamod, vänlighet, godhet, trohet", en: "But the fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness, faithfulness", zo: "Ahi zongin Kha Siangthoʼ sawlna bangin gamtatnate pen: Itna, lungdamna, lungnopna, lungduaina, migitna, hoihna, cihtakna," },
  },
  {
    id: "heb-11-1",
    ref: { sv: "Hebreerbrevet 11:1", en: "Hebrews 11:1", zo: "Hebrews 11:1" },
    text: { sv: "Tron är en övertygelse om det man hoppas, en visshet om ting som man inte ser.", en: "Now faith is the substance of things hoped for, the evidence of things not seen.", zo: "Upna nei i cih ciangin i muh theih nai loh i lamette ngah takpi ding, ci-in muanna lungsim neihna ahi hi." },
  },
  {
    id: "ps-19-15",
    ref: { sv: "Psaltaren 19:15", en: "Psalm 19:14", zo: "Psalm 19:14" },
    text: { sv: "Låt min muns ord och mitt hjärtas tankar vara till behag inför dig, HERRE, min klippa och min återlösare.", en: "Let the words of my mouth and the meditation of my heart Be acceptable in Your sight, O LORD, my strength and my Redeemer.", zo: "Topa, ka belh suangpi le keimah hong tan khia pa aw, ka kammal le ka lungsim ngaihsutnate nangma muhna ah a sanhuai suaksak ta in!" },
  },
  {
    id: "1cor-13-13",
    ref: { sv: "Första Korintierbrevet 13:13", en: "1 Corinthians 13:13", zo: "1 Corinthians 13:13" },
    text: { sv: "Så består nu tro, hopp och kärlek, dessa tre, och störst av dem är kärleken.", en: "And now abide faith, hope, love, these three; but the greatest of these is love.", zo: "Tu laitakin a om lai thu thumte pen upna, lametna le itna hi a, tua thumte sung panin itna mah a thu lian pen ahi hi." },
  },
  {
    id: "ps-90-12",
    ref: { sv: "Psaltaren 90:12", en: "Psalm 90:12", zo: "Psalm 90:12" },
    text: { sv: "Lär oss att våra dagar är räknade, så att vi får visa hjärtan.", en: "So teach us to number our days, That we may gain a heart of wisdom.", zo: "Tua ahih ciangin pilna lungsim ka ngah theih nadingun ka nuntak hun uh a tomlam ka theih nadingun hong hilh in." },
  },
  {
    id: "deut-31-8",
    ref: { sv: "Femte Moseboken 31:8", en: "Deuteronomy 31:8", zo: "Deuteronomy 31:8" },
    text: { sv: "HERREN går själv framför dig och han ska vara med dig. Han ska inte lämna dig eller överge dig. Var inte rädd eller förfärad.\"", en: "And the LORD, He is the One who goes before you. He will be with you, He will not leave you nor forsake you; do not fear nor be dismayed.”", zo: "Na mai ah a pai pa pen Topa ahi hi. Amah in nang hong ompih dinga, nang hong cimawhsak loin, zong hong nusia lo ding hi. Lau kei inla, lungkia kei in,” a ci hi." },
  },
  {
    id: "john-8-12",
    ref: { sv: "Johannesevangeliet 8:12", en: "John 8:12", zo: "John 8:12" },
    text: { sv: "Jesus talade till dem igen och sade: \"Jag är världens ljus. Den som följer mig ska inte vandra i mörkret utan ha livets ljus.\"", en: "Then Jesus spoke to them again, saying, “I am the light of the world. He who follows Me shall not walk in darkness, but have the light of life.”", zo: "Tua khit ciangin Jesu in mihonte kiangah a thugenna khat ah, “Kei pen leitung khuavak ka hi hi. Kei hong zuite in khuavak nuntakna nei ding uh a, khuamial gamtatna nei lo ding uh hi,” a ci hi." },
  },
  {
    id: "ps-27-1",
    ref: { sv: "Psaltaren 27:1", en: "Psalm 27:1", zo: "Psalm 27:1" },
    text: { sv: "HERREN är mitt ljus och min frälsning. Vem skulle jag frukta? HERREN försvarar mitt liv. Vem skulle jag vara rädd för?", en: "The LORD is my light and my salvation; Whom shall I fear? The LORD is the strength of my life; Of whom shall I be afraid?", zo: "Topa, ka khuavak le hong honpa ahi hi. Kua kihta ding ka hi hiam? Topa, kei adingin mun muanhuai ahi hi. Bang lau pih ding ka hi hiam?" },
  },
  {
    id: "rom-8-28",
    ref: { sv: "Romarbrevet 8:28", en: "Romans 8:28", zo: "Romans 8:28" },
    text: { sv: "Vi vet att allt samverkar till det bästa för dem som älskar Gud, dem som är kallade efter hans beslut.", en: "And we know that all things work together for good to those who love God, to those who are the called according to His purpose.", zo: "Ama deihna bang a sem dingin Pasian in a hong sap, amah a it eite adingin piangsak hi, ci-in i thei hi." },
  },
  {
    id: "isa-26-3",
    ref: { sv: "Jesaja 26:3", en: "Isaiah 26:3", zo: "Isaiah 26:3" },
    text: { sv: "Den som är fast i sitt sinne bevarar du i frid, i frid, för han förtröstar på dig.", en: "You will keep him in perfect peace, Whose mind is stayed on You, Because he trusts in You.", zo: "Topa aw, nang hong muang a, nangma tungah a lungsim khempeuh a koih mipa lungnopna kicing pia ta in." },
  },
  {
    id: "ps-100-5",
    ref: { sv: "Psaltaren 100:5", en: "Psalm 100:5", zo: "Psalm 100:5" },
    text: { sv: "Ty HERREN är god. Evig är hans nåd, hans trofasthet varar från släkte till släkte.", en: "For the LORD is good; His mercy is everlasting, And His truth endures to all generations.", zo: "Bang hang hiam cih leh Topa hoih hi. Ama itna kipin kho tawntung a, ama thumanna a khangkhangin kip hi." },
  },
  {
    id: "mic-6-8",
    ref: { sv: "Mika 6:8", en: "Micah 6:8", zo: "Micah 6:8" },
    text: { sv: "Han har sagt dig, du människa, vad som är gott. Vad begär HERREN av dig annat än att du gör det rätta, älskar barmhärtighet och vandrar i ödmjukhet med din Gud?", en: "He has shown you, O man, what is good; And what does the LORD require of you But to do justly, To love mercy, And to walk humbly with your God?", zo: "Mun khempeuh ah a om no mihingte aw, Topa in a hoih nate hong gen khinzo hi. Topa in note tung panin hong kalh thu in: Thuman thutang sem dinga, itna kip nei tawntungin, kiniamkhiatna tawh Pasianʼ thu man ding ahi hi." },
  },
  {
    id: "eph-3-20",
    ref: { sv: "Efesierbrevet 3:20", en: "Ephesians 3:20", zo: "Ephesians 3:20" },
    text: { sv: "Han som kan göra långt mycket mer än allt vi ber om eller tänker oss genom den kraft som verkar i oss", en: "Now to Him who is able to do exceedingly abundantly above all that we ask or think, according to the power that works in us", zo: "Eite adingin na a hong sepsak, eiteʼ ngetzah val le i ngaihsut zawh loh zah dongin a vangliatna tawh tampi tak a hong hihsak thei" },
  },
  {
    id: "ps-65-12",
    ref: { sv: "Psaltaren 65:12", en: "Psalm 65:11", zo: "Psalm 65:11" },
    text: { sv: "Du kröner året med ditt goda, dina spår dryper av fetma.", en: "You crown the year with Your goodness, And Your paths drip with abundance.", zo: "Nangma hauhna tawh kum na phasak a, na leeng paina khempeuh ah sathau a taak hi." },
  },
  {
    id: "gen-1-27",
    ref: { sv: "Första Moseboken 1:27", en: "Genesis 1:27", zo: "Genesis 1:27" },
    text: { sv: "Och Gud skapade människan till sin avbild, till Guds avbild skapade han henne, till man och kvinna skapade han dem.", en: "So God created man in His own image; in the image of God He created him; male and female He created them.", zo: "Tua ahih ciangin Pasian in ama lim bangin mihing piangsakin, Pasianʼ lim bangin amah a piangsak hi. Amah in numei le pasal a piangsak hi." },
  },
  {
    id: "gen-12-2",
    ref: { sv: "Första Moseboken 12:2", en: "Genesis 12:2", zo: "Genesis 12:2" },
    text: { sv: "Där ska jag göra dig till ett stort folk. Jag ska välsigna dig och göra ditt namn stort, och du ska bli en välsignelse.", en: "I will make you a great nation; I will bless you And make your name great; And you shall be a blessing.", zo: "Minam lian in kong bawl dinga, thupha hong pia-in, na min liansak ding ka hih manin midangteʼ adingin thupha na hi ding hi." },
  },
  {
    id: "gen-50-20",
    ref: { sv: "Första Moseboken 50:20", en: "Genesis 50:20", zo: "Genesis 50:20" },
    text: { sv: "Ni menade ont mot mig, men Gud har menat något gott genom det, för att bevara många människor vid liv.", en: "But as for you, you meant evil against me; but God meant it for good, in order to bring it about as it is this day, to save many people alive.", zo: "Note in ahihleh, keiʼ tungah a sia dingin na ngaihsun uh hi. Ahih hangin Pasian in tu hun a mah bangin mi tampite a nuntak theihna a pian nadingin a hoih dingin a ngaihsut ahi hi." },
  },
  {
    id: "exo-14-14",
    ref: { sv: "Andra Moseboken 14:14", en: "Exodus 14:14", zo: "Exodus 14:14" },
    text: { sv: "Herren ska strida för er, och ni ska hålla er stilla.", en: "The LORD will fight for you, and you shall hold your peace.”", zo: "Topa in note adingin hong dosak dinga, note na hih uh leh na om hithiat ding bek uh ahi hi,” a ci hi." },
  },
  {
    id: "exo-33-14",
    ref: { sv: "Andra Moseboken 33:14", en: "Exodus 33:14", zo: "Exodus 33:14" },
    text: { sv: "Herren sade: ”Min närvaro ska gå med dig och låta dig få ro.”", en: "And He said, “My Presence will go with you, and I will give you rest.”", zo: "Topa in Moses kiangah, “Nang tawh kong pai dinga, lungsim tawlngakna hun nang kong pia ding hi,” a ci hi." },
  },
  {
    id: "lev-26-12",
    ref: { sv: "Tredje Moseboken 26:12", en: "Leviticus 26:12", zo: "Leviticus 26:12" },
    text: { sv: "Jag ska vandra bland er och vara er Gud, och ni ska vara mitt folk.", en: "I will walk among you and be your God, and you shall be My people.", zo: "Keimah, noteʼ lakah omin noteʼ Pasian ka hi dinga, note, keima mite na hi ding uh hi." },
  },
  {
    id: "deu-7-9",
    ref: { sv: "Femte Moseboken 7:9", en: "Deuteronomy 7:9", zo: "Deuteronomy 7:9" },
    text: { sv: "Så ska du veta att endast HERREN din Gud är Gud, den trofaste Guden som håller fast vid sitt förbund och sin nåd i tusen släktled när man älskar honom och håller hans bud.", en: "“Therefore know that the LORD your God, He is God, the faithful God who keeps covenant and mercy for a thousand generations with those who love Him and keep His commandments", zo: "Tua ahih ciangin Topa na Pasian uh amah bek ahi Pasian hi a, amah itin a thupiakna a zuite tungah khang tul khat dongin thuciamna le itna kip lenin a thuman Pasian," },
  },
  {
    id: "deu-28-12",
    ref: { sv: "Femte Moseboken 28:12", en: "Deuteronomy 28:12", zo: "Deuteronomy 28:12" },
    text: { sv: "Herren ska öppna för dig sitt rika förrådshus, himlen, för att ge regn i rätt tid åt ditt land och välsigna alla dina händers verk. Du ska ge lån åt många hednafolk men själv ska du inte låna av någon.", en: "The LORD will open to you His good treasure, the heavens, to give the rain to your land in its season, and to bless all the work of your hand. You shall lend to many nations, but you shall not borrow.", zo: "Noteʼ leitang ah ama hunin guah a zusak ding le na sepna khempeuh uh thupha a pia dingin Topa in a na hoih kholna vantung note hong hon ding hi. Note in minam tampite tungah leitawi na pia ding uh a, ahih hangin note in leitawi na la kei ding uh hi." },
  },
  {
    id: "jos-1-5",
    ref: { sv: "Josua 1:5", en: "Joshua 1:5", zo: "Joshua 1:5" },
    text: { sv: "Ingen ska kunna stå emot dig under alla dina livsdagar. Så som jag var med Mose, så ska jag också vara med dig. Jag ska inte lämna dig eller överge dig.", en: "No man shall be able to stand before you all the days of your life; as I was with Moses, so I will be with you. I will not leave you nor forsake you.", zo: "Na nuntak sung tawntung kuamah in na mai hong khak zo lo ding hi. Moses tawh ka om mah bangin nang tawh zong kong om ding hi. Nang kong tamasak kei dinga, kong nusia kei ding hi." },
  },
  {
    id: "jos-24-15",
    ref: { sv: "Josua 24:15", en: "Joshua 24:15", zo: "Joshua 24:15" },
    text: { sv: "Men om ni inte vill tjäna HERREN, så välj i dag vem ni vill tjäna, antingen de gudar som era fäder tjänade på andra sidan floden eller de gudar som dyrkas av amoreerna i vilkas land ni bor. Men jag och mitt hus, vi vill tjäna HERREN.”", en: "And if it seems evil to you to serve the LORD, choose for yourselves this day whom you will serve, whether the gods which your fathers served that were on the other side of the River, or the gods of the Amorites, in whose land you dwell. But as for me and my house, we will serve the LORD.”", zo: "Topaʼ na na sepnop kei uh leh, Gun gal khat a, a na na sepsak uh na pu na pate uh pasian ahi a, noteʼ teenna gam Amor miteʼ pasian ahi zongin, a na na sepsak ding peuhpeuh uh tu ni-in teel un. Ahih hangin kei le ka innkuanpihte in ka hih uh leh Topaʼ na ka sem ding uh hi,” a ci hi." },
  },
  {
    id: "1sa-16-7",
    ref: { sv: "Första Samuelsboken 16:7", en: "1 Samuel 16:7", zo: "1 Samuel 16:7" },
    text: { sv: "Men Herren sade till Samuel: ”Se inte på hans yttre och hans resliga gestalt. Jag har förkastat honom, för det går inte efter vad en människa ser. En människa ser det som är för ögonen, men Herren ser till hjärtat.”", en: "But the LORD said to Samuel, “Do not look at his appearance or at his physical stature, because I have refused him. For the LORD does not see as man sees; for man looks at the outward appearance, but the LORD looks at the heart.”", zo: "Ahih hangin Topa in Samuel kiangah, “A tungtham hitaleh a tun sanna hitaleh en kei in. Bang hang hiam cih leh amah ka nolh hi. Topa in mihingteʼ muh bangin mu lo hi. Mihingte in a pualam a kilangte en a, ahih hangin Topa in a lungsim en hi,” a ci hi." },
  },
  {
    id: "2sa-22-31",
    ref: { sv: "Andra Samuelsboken 22:31", en: "2 Samuel 22:31", zo: "2 Samuel 22:31" },
    text: { sv: "Guds väg är fullkomlig, Herrens ord är rent. Han är en sköld för alla som flyr till honom.", en: "As for God, His way is perfect; The word of the LORD is proven; He is a shield to all who trust in Him.", zo: "Hih Pasian a thu kicing a, Topaʼ kamciamna a manna kilang hi. Amah a beelte khempeuh adingin kidalna lum ahi hi." },
  },
  {
    id: "1ki-8-57",
    ref: { sv: "Första Kungaboken 8:57", en: "1 Kings 8:57", zo: "1 Kings 8:57" },
    text: { sv: "Må då Herren vår Gud vara med oss, så som han har varit med våra fäder. Må han inte överge oss eller lämna oss", en: "May the LORD our God be with us, as He was with our fathers. May He not leave us nor forsake us", zo: "I pu i pate a ompih mah bangin Topa i Pasian in eite hong ompih henla, eite hong nusia kei henla, hong taisan kei hen." },
  },
  {
    id: "1ch-16-34",
    ref: { sv: "Första Krönikeboken 16:34", en: "1 Chronicles 16:34", zo: "1 Chronicles 16:34" },
    text: { sv: "Tacka Herren, för han är god, evig är hans nåd.", en: "Oh, give thanks to the LORD, for He is good! For His mercy endures forever.", zo: "Amah hoih ahih manin Topaʼ tungah lungdamna ko un; bang hang hiam cih leh ama itna kip a tawntungin a kho hi!" },
  },
  {
    id: "1ch-28-20",
    ref: { sv: "Första Krönikeboken 28:20", en: "1 Chronicles 28:20", zo: "1 Chronicles 28:20" },
    text: { sv: "David sade till sin son Salomo: ”Var stark och frimodig och gå till verket. Var inte rädd eller modlös, för Herren Gud, min Gud, ska vara med dig. Han ska inte lämna dig och inte överge dig, ända tills allt arbete för tjänstgöringen i Herrens hus är avslutat.", en: "And David said to his son Solomon, “Be strong and of good courage, and do it; do not fear nor be dismayed, for the LORD God—my God—will be with you. He will not leave you nor forsake you, until you have finished all the work for the service of the house of the LORD.", zo: "Tua ciangin David in a tapa Solomon kiangah, “Thakhauhin hang inla sem in. Lau kei in; bang hang hiam cih leh Topa Pasian, keima Pasian nangawn nang tawh hong om hi. Topaʼ biakinn sung nasepna khempeuh a kizawh matengin amah in nang hong tamasak lo dinga, hong nusia lo ding hi." },
  },
  {
    id: "2ch-15-7",
    ref: { sv: "Andra Krönikeboken 15:7", en: "2 Chronicles 15:7", zo: "2 Chronicles 15:7" },
    text: { sv: "Men var nu starka och låt inte modet falla, för ert arbete ska få sin lön.”", en: "But you, be strong and do not let your hands be weak, for your work shall be rewarded!”", zo: "Ahih hangin nang, hang in! Na nasepna thaman hong kipia ding ahih manin na khut zawsak kei in,” a ci hi." },
  },
  {
    id: "2ch-16-9",
    ref: { sv: "Andra Krönikeboken 16:9", en: "2 Chronicles 16:9", zo: "2 Chronicles 16:9" },
    text: { sv: "För Herrens ögon sveper över hela jorden för att stärka dem som med sina hjärtan ger sig hän åt honom. I detta har du handlat dåraktigt. Därför ska du från och med nu ha ständiga strider.”", en: "For the eyes of the LORD run to and fro throughout the whole earth, to show Himself strong on behalf of those whose heart is loyal to Him. In this you have done foolishly; therefore from now on you shall have wars.”", zo: "Bang hang hiam cih leh ama lamah a lungsim a paubaang lo miteʼ tangin ama vangliatna a lak dingin Topaʼ mit in leitung khempeuh en kawikawi hi. Hih thu ah na hai gamtat khin hi; bang hang hiam cih leh tu a kipan gal na do ding hi,” a ci hi." },
  },
  {
    id: "neh-8-10",
    ref: { sv: "Nehemja 8:10", en: "Nehemiah 8:10", zo: "Nehemiah 8:10" },
    text: { sv: "Och han sade till dem: ”Gå och ät er bästa mat och drick ert sötaste vin. Och skicka gåvor av mat till dem som inte har något färdigt, för denna dag är helgad åt vår Gud. Var inte bedrövade, för glädje i Herren är er styrka.”", en: "Then he said to them, “Go your way, eat the fat, drink the sweet, and send portions to those for whom nothing is prepared; for this day is holy to our Lord. Do not sorrow, for the joy of the LORD is your strength.”", zo: "Tua ciangin amah in amaute kiangah, “Tu-in ciah un. Anlim tuilim ne-in thadim unla, a nei zo lote zong va kholh un; bang hang hiam cih leh i Topa adingin tu ni pen biakna ni siangtho ni ahi hi; dah kei un, bang hang hiam cih leh Topaʼ hong piak lungdamna in note hong thahatsak ding hi,” a ci hi." },
  },
  {
    id: "job-19-25",
    ref: { sv: "Job 19:25", en: "Job 19:25", zo: "Job 19:25" },
    text: { sv: "Men jag vet att min återlösare lever, att han till sist ska träda fram över stoftet.", en: "For I know that my Redeemer lives, And He shall stand at last on the earth", zo: "“Ahi zongin a tawpna ah kei hong panpih ding a nungta tawntung khat vantungah a omna thu ka thei hi." },
  },
  {
    id: "psa-1-3",
    ref: { sv: "Psaltaren 1:3", en: "Psalm 1:3", zo: "Psalm 1:3" },
    text: { sv: "Han är som ett träd, planterat vid vattenbäckar, som bär sin frukt i rätt tid och vars löv inte vissnar. Och allt han gör, det lyckas väl.", en: "He shall be like a tree Planted by the rivers of water, That brings forth its fruit in its season, Whose leaf also shall not wither; And whatever he does shall prosper.", zo: "Amah pen luitui luang gei-a a kisuan, ama gah hunin gah a, a teh a vul ngei lo, singkung tawh kibang hi. Ama hihna khempeuh ah a maa pai mahmah hi." },
  },
  {
    id: "psa-4-8",
    ref: { sv: "Psaltaren 4:9", en: "Psalm 4:8", zo: "Psalm 4:8" },
    text: { sv: "I frid kan jag lägga mig ner och sova, för bara du, Herre, låter mig bo i trygghet.", en: "I will both lie down in peace, and sleep; For You alone, O LORD, make me dwell in safety.", zo: "Nuam takin lumin ka ihmu ta ding hi; bang hang hiam cih leh Topa aw, nangmah bek in lungmuanna munah na hong omsak hi." },
  },
  {
    id: "psa-9-10",
    ref: { sv: "Psaltaren 9:11", en: "Psalm 9:10", zo: "Psalm 9:10" },
    text: { sv: "De som känner ditt namn litar på dig, för du överger inte dem som söker dig, Herre.", en: "And those who know Your name will put their trust in You; For You, LORD, have not forsaken those who seek You.", zo: "Topa aw, nang a hong zongte nusia lo na hih manin, na min a theite in nang hong muang uh hi." },
  },
  {
    id: "psa-18-2",
    ref: { sv: "Psaltaren 18:3", en: "Psalm 18:2", zo: "Psalm 18:2" },
    text: { sv: "Herre mitt bergfäste, min borg och min räddare, min Gud, min klippa och min tillflykt, min sköld och min frälsnings horn, mitt värn!", en: "The LORD is my rock and my fortress and my deliverer; My God, my strength, in whom I will trust; My shield and the horn of my salvation, my stronghold.", zo: "Topa pen keima suangpi, ka munkip muanhuai, kei a hong hon khia pa, ka Pasian, ka suangpi, ka belh pa, ka lum, ka kihotkhiatna ki, ka munkip ahi hi." },
  },
  {
    id: "psa-20-4",
    ref: { sv: "Psaltaren 20:5", en: "Psalm 20:4", zo: "Psalm 20:4" },
    text: { sv: "Må han ge dig vad ditt hjärta önskar och fullborda alla dina planer.", en: "May He grant you according to your heart’s desire, And fulfill all your purpose.", zo: "Na lungsimʼ deihna amah in hong pia henla, na geelna khempeuh hong tangtungsak tahen!" },
  },
  {
    id: "psa-23-4",
    ref: { sv: "Psaltaren 23:4", en: "Psalm 23:4", zo: "Psalm 23:4" },
    text: { sv: "Även om jag vandrar i dödsskuggans dal fruktar jag inget ont, för du är med mig. Din käpp och stav, de tröstar mig.", en: "Yea, though I walk through the valley of the shadow of death, I will fear no evil; For You are with me; Your rod and Your staff, they comfort me.", zo: "Topa aw, kei hong ompih na hih manin khuamial thukpi ka nawk hangin ka lau kei hi. Na molhtum le na ciangkhut in kei hong hu hi." },
  },
  {
    id: "psa-24-5",
    ref: { sv: "Psaltaren 24:5", en: "Psalm 24:5", zo: "Psalm 24:5" },
    text: { sv: "Han får välsignelse från Herren och rättfärdighet från sin frälsnings Gud.", en: "He shall receive blessing from the LORD, And righteousness from the God of his salvation.", zo: "Tua bang mite in Topaʼ tung panin thupha ngah ding uh a, amaute a hon khia Pasianʼ kiang panin diksakna ngah ding uh hi." },
  },
  {
    id: "psa-25-10",
    ref: { sv: "Psaltaren 25:10", en: "Psalm 25:10", zo: "Psalm 25:10" },
    text: { sv: "Alla Herrens vägar är nåd och sanning för dem som håller hans förbund och vittnesbörd.", en: "All the paths of the LORD are mercy and truth, To such as keep His covenant and His testimonies.", zo: "Ama thuciamna le a thupiak a zuite adingin Topaʼ lampi pen itna kip le cihtakna ahi hi." },
  },
  {
    id: "psa-28-7",
    ref: { sv: "Psaltaren 28:7", en: "Psalm 28:7", zo: "Psalm 28:7" },
    text: { sv: "Herren är min styrka och min sköld. På honom litar mitt hjärta, jag får hjälp och mitt hjärta jublar. Honom vill jag tacka med min sång.", en: "The LORD is my strength and my shield; My heart trusted in Him, and I am helped; Therefore my heart greatly rejoices, And with my song I will praise Him.", zo: "Topa, ka hatna le ka lum hi a, amah ka muang hi. Tua ahih manin kei hong kihuh a, lungdamin ka diang a, ka lasakna tawh ama tungah lungdamna ka ko hi." },
  },
  {
    id: "psa-31-24",
    ref: { sv: "Psaltaren 31:25", en: "Psalm 31:24", zo: "Psalm 31:24" },
    text: { sv: "Var starka och modiga i era hjärtan, alla ni som hoppas på Herren!", en: "Be of good courage, And He shall strengthen your heart, All you who hope in the LORD.", zo: "Topa a ngak mi khempeuh aw, na tha uh khauhsak unla, na lungsim uh hangsak ta un!" },
  },
  {
    id: "psa-32-8",
    ref: { sv: "Psaltaren 32:8", en: "Psalm 32:8", zo: "Psalm 32:8" },
    text: { sv: "Jag vill lära dig och undervisa dig om den väg du ska vandra, jag vill ge dig råd och låta mitt öga vaka över dig.", en: "I will instruct you and teach you in the way you should go; I will guide you with My eye.", zo: "Na pai nading lampi lakin kong hilh dinga, ka mit tawh hong enin thu kong hilh ding hi." },
  },
  {
    id: "psa-34-8",
    ref: { sv: "Psaltaren 34:9", en: "Psalm 34:8", zo: "Psalm 34:8" },
    text: { sv: "Smaka och se att Herren är god! Salig är den som flyr till honom.", en: "Oh, taste and see that the LORD is good; Blessed is the man who trusts in Him!", zo: "Topa tawh kikhawl phot unla, ama hoihna thei un! Amah a beel mite mi lungdam ahi uh hi." },
  },
  {
    id: "psa-34-18",
    ref: { sv: "Psaltaren 34:19", en: "Psalm 34:18", zo: "Psalm 34:18" },
    text: { sv: "Herren är nära dem som har ett förkrossat hjärta och frälser dem som har en bedrövad ande.", en: "The LORD is near to those who have a broken heart, And saves such as have a contrite spirit.", zo: "Lungsim kitamzante kiangah Topa hong om a, lungsim zan gawpte a hon hi." },
  },
  {
    id: "psa-36-5",
    ref: { sv: "Psaltaren 36:6", en: "Psalm 36:5", zo: "Psalm 36:5" },
    text: { sv: "Herre, till himlen räcker din nåd, din trofasthet ända till skyarna.", en: "Your mercy, O Lord, is in the heavens; Your faithfulness reaches to the clouds.", zo: "Topa aw, na itna kip in vantung ban a, na cihtakna in vanpi dong ban to hi." },
  },
  {
    id: "psa-37-23",
    ref: { sv: "Psaltaren 37:23", en: "Psalm 37:23", zo: "Psalm 37:23" },
    text: { sv: "Med Herren blir en mans steg fasta och han gläds över hans väg.", en: "The steps of a good man are ordered by the LORD, And He delights in his way.", zo: "Topa in mi a lam pai nading lak a, ama lungkim bangin a gamta pa amah in a kipsak hi." },
  },
  {
    id: "psa-40-2",
    ref: { sv: "Psaltaren 40:3", en: "Psalm 40:2", zo: "Psalm 40:2" },
    text: { sv: "Han drog mig upp ur fördärvets grop, upp ur den djupa dyn. Han ställde mina fötter på klippan och gjorde mina steg fasta,", en: "He also brought me up out of a horrible pit, Out of the miry clay, And set my feet upon a rock, And established my steps.", zo: "Dahna dum sung, buannawng panin kei hong kai khia-in suangpi tungah ka khete nga a, ka khesikna mun a muanhuaisak hi." },
  },
  {
    id: "psa-51-10",
    ref: { sv: "Psaltaren 51:10", en: "Psalm 51:10", zo: "Psalm 51:10" },
    text: { sv: "Låt mig höra fröjd och glädje, låt de ben du har krossat få jubla.", en: "Create in me a clean heart, O God, And renew a steadfast spirit within me.", zo: "Pasian aw, keima sungah lungsim siangtho hong piangsak inla, a thak a man ngaihsutna ka sungah hong guan in." },
  },
  {
    id: "psa-56-3",
    ref: { sv: "Psaltaren 56:4", en: "Psalm 56:3", zo: "Psalm 56:3" },
    text: { sv: "När fruktan fyller mig litar jag på dig.", en: "Whenever I am afraid, I will trust in You.", zo: "Kei ka lau ciangin nangmah kong muang hi." },
  },
  {
    id: "psa-62-8",
    ref: { sv: "Psaltaren 62:9", en: "Psalm 62:8", zo: "Psalm 62:8" },
    text: { sv: "Lita alltid på honom, du folk, utgjut era hjärtan för honom. Gud är vår tillflykt. Sela", en: "Trust in Him at all times, you people; Pour out your heart before Him; God is a refuge for us. Selah", zo: "Mite aw, amah muang tawntung unla, na lungkhamna teng uh ama tungah gen un. Pasian, eiteʼ bukna ahi hi." },
  },
  {
    id: "psa-84-11",
    ref: { sv: "Psaltaren 84:12", en: "Psalm 84:11", zo: "Psalm 84:11" },
    text: { sv: "För Herren Gud är sol och sköld, Herren ger nåd och ära. Inget gott nekar han dem som vandrar i fullkomlighet.", en: "For the LORD God is a sun and shield; The LORD will give grace and glory; No good thing will He withhold From those who walk uprightly.", zo: "Bang hang hiam cih leh Topa Pasian pen eite a hong hupa a minthang i kumpi hi a, maipha le pahtawina a hong pia pa ahi hi. Thumanin a gamta mite tungah Topa in na hoih bangmah siit lo hi." },
  },
  {
    id: "psa-86-15",
    ref: { sv: "Psaltaren 86:15", en: "Psalm 86:15", zo: "Psalm 86:15" },
    text: { sv: "Men du, Herre, är en barmhärtig och nådig Gud, sen till vrede och stor i nåd och sanning.", en: "But You, O Lord, are a God full of compassion, and gracious, Longsuffering and abundant in mercy and truth.", zo: "Ahih hangin Topa aw, nang pen a hehpih thei, a dik Pasian na hi a, heh hak mahmah in, itna kip le thumanna tawh a kidim na hi hi." },
  },
  {
    id: "psa-91-1",
    ref: { sv: "Psaltaren 91:1", en: "Psalm 91:1", zo: "Psalm 91:1" },
    text: { sv: "Den som sitter under den Högstes beskydd och vilar under den Allsmäktiges skugga", en: "He who dwells in the secret place of the Most High Shall abide under the shadow of the Almighty.", zo: "Sangpen paʼ liahna sung, Vanglian paʼ liim sungah a om mi khempeuh in" },
  },
  {
    id: "psa-91-4",
    ref: { sv: "Psaltaren 91:4", en: "Psalm 91:4", zo: "Psalm 91:4" },
    text: { sv: "Med sina fjädrar täcker han dig, under hans vingar finner du tillflykt. Hans trofasthet är sköld och skärm.", en: "He shall cover you with His feathers, And under His wings you shall take refuge; His truth shall be your shield and buckler.", zo: "Amah in a khate tawh nang hong tuam dinga, ama khateʼ nuai ah bukna ding na mu ding hi. Ama thumanna in nang hong dalin hong hu ding hi." },
  },
  {
    id: "psa-91-11",
    ref: { sv: "Psaltaren 91:11", en: "Psalm 91:11", zo: "Psalm 91:11" },
    text: { sv: "För han ska befalla sina änglar att bevara dig på alla dina vägar.", en: "For He shall give His angels charge over you, To keep you in all your ways.", zo: "Bang hang hiam cih leh nangmah a hong cing dingin amah in ama vantungmi nang hong kemsak ding hi." },
  },
  {
    id: "psa-94-19",
    ref: { sv: "Psaltaren 94:19", en: "Psalm 94:19", zo: "Psalm 94:19" },
    text: { sv: "När mitt inre är fullt av bekymmer, då gläder din tröst min själ.", en: "In the multitude of my anxieties within me, Your comforts delight my soul.", zo: "Ka lungsim ngaihsutna a tam mahmah ciangin kei na hong hehnem a, na hong lungdamsak hi." },
  },
  {
    id: "psa-103-2",
    ref: { sv: "Psaltaren 103:2", en: "Psalm 103:2", zo: "Psalm 103:2" },
    text: { sv: "Lova Herren, min själ, och glöm inte allt gott han gör –", en: "Bless the LORD, O my soul, And forget not all His benefits", zo: "Topa ka phat dinga, ama migitna ka mangngilh kei ding hi." },
  },
  {
    id: "psa-103-12",
    ref: { sv: "Psaltaren 103:13", en: "Psalm 103:12", zo: "Psalm 103:12" },
    text: { sv: "Så långt som öster är från väster, så långt avlägsnar han våra synder från oss.", en: "As far as the east is from the west, So far has He removed our transgressions from us.", zo: "Nisuahna pen nitumna panin a gamlat mah bangin i mawhna hangin gimnate eiteʼ kiang panin gamlapi ah a nil khia hi." },
  },
  {
    id: "psa-107-1",
    ref: { sv: "Psaltaren 107:1", en: "Psalm 107:1", zo: "Psalm 107:1" },
    text: { sv: "Tacka Herren, för han är god, evig är hans nåd!", en: "Oh, give thanks to the LORD, for He is good! For His mercy endures forever.", zo: "“ Topa tungah lungdam ko un; bang hang hiam cih leh amah hoih a, ama itna kip tawntung!”" },
  },
  {
    id: "psa-116-7",
    ref: { sv: "Psaltaren 116:7", en: "Psalm 116:7", zo: "Psalm 116:7" },
    text: { sv: "Vänd om till din ro, min själ, för Herren har varit god mot dig.", en: "Return to your rest, O my soul, For the LORD has dealt bountifully with you.", zo: "Lungmuang takin ka om ding hi; bang hang hiam cih leh keima tungah Topa hong thunuam hi." },
  },
  {
    id: "psa-118-6",
    ref: { sv: "Psaltaren 118:6", en: "Psalm 118:6", zo: "Psalm 118:6" },
    text: { sv: "Herren är med mig, jag är inte rädd. Vad kan en människa göra mig?", en: "The LORD is on my side; I will not fear. What can man do to me?", zo: "Topa in kei hong ompih hi. Bangmah ka kihta kei ding hi. Mihingte in kei, bang hong cih zo ding ahi uh hiam?" },
  },
  {
    id: "psa-119-105",
    ref: { sv: "Psaltaren 119:105", en: "Psalm 119:105", zo: "Psalm 119:105" },
    text: { sv: "Ditt ord är mina fötters lykta och ett ljus på min stig.", en: "Your word is a lamp to my feet And a light to my path.", zo: "Nangma thu pen lam hong lak ding meivak hi a, ka paina lampi ah khuavak ahi hi." },
  },
  {
    id: "psa-119-114",
    ref: { sv: "Psaltaren 119:114", en: "Psalm 119:114", zo: "Psalm 119:114" },
    text: { sv: "Du är mitt skydd och min sköld, jag hoppas på ditt ord.", en: "You are my hiding place and my shield; I hope in Your word.", zo: "Nang pen keima bukna mun le kei hong hupa na hi hi. Na thuciamna ka muang hi." },
  },
  {
    id: "psa-121-5",
    ref: { sv: "Psaltaren 121:5", en: "Psalm 121:5", zo: "Psalm 121:5" },
    text: { sv: "Herren bevarar dig, Herren är ditt skydd på din högra sida.", en: "The LORD is your keeper; The LORD is your shade at your right hand.", zo: "Topa in nang hong cing dinga, nangmah a hong hu dingin na kiangah hong om hi." },
  },
  {
    id: "psa-124-8",
    ref: { sv: "Psaltaren 124:9", en: "Psalm 124:8", zo: "Psalm 124:8" },
    text: { sv: "Vår hjälp är i Herrens namn, han som har gjort himmel och jord.", en: "Our help is in the name of the LORD, Who made heaven and earth.", zo: "Vanlelei a bawl Topaʼ tung panin eite huhna hong pai hi." },
  },
  {
    id: "psa-126-5",
    ref: { sv: "Psaltaren 126:6", en: "Psalm 126:5", zo: "Psalm 126:5" },
    text: { sv: "Gråtande går de och bär sitt utsäde, jublande kommer de och bär sina kärvar.", en: "Those who sow in tears Shall reap in joy.", zo: "Khitui tawh khai a tuhte lungdamin kikona tawh an la sak ta in." },
  },
  {
    id: "psa-138-8",
    ref: { sv: "Psaltaren 138:9", en: "Psalm 138:8", zo: "Psalm 138:8" },
    text: { sv: "Herren ska fullborda sitt verk för mig. Herre, evig är din nåd. Överge inte dina händers verk!", en: "The LORD will perfect that which concerns me; Your mercy, O LORD, endures forever; Do not forsake the works of Your hands.", zo: "Topa in kei adingin a ngaihsutte hong tungsak ding hi. Topa aw, na itna kip tawntung hi. Na sep sa na maban hong tun ta in." },
  },
  {
    id: "psa-139-23",
    ref: { sv: "Psaltaren 139:23", en: "Psalm 139:23", zo: "Psalm 139:23" },
    text: { sv: "Rannsaka mig, Gud, och känn mitt hjärta, pröva mig och känn mina tankar.", en: "Search me, O God, and know my heart; Try me, and know my anxieties", zo: "Pasian aw, kei hong en tel inla, ka lungsim hong thei in. Kei hong sit inla, ka ngaihsutnate hong thei in." },
  },
  {
    id: "psa-147-3",
    ref: { sv: "Psaltaren 147:3", en: "Psalm 147:3", zo: "Psalm 147:3" },
    text: { sv: "Han helar dem som har förkrossade hjärtan och förbinder deras sår.", en: "He heals the brokenhearted And binds up their wounds.", zo: "Amah in lungsim kitamte damsak a, amauʼ meimate a tuamsak hi." },
  },
  {
    id: "psa-150-6",
    ref: { sv: "Psaltaren 150:6", en: "Psalm 150:6", zo: "Psalm 150:6" },
    text: { sv: "Allt som andas ska prisa Herren! Halleluja!", en: "Let everything that has breath praise the LORD. Praise the LORD!", zo: "Husang thei khempeuh in Topa phat un. Topa phat un." },
  },
  {
    id: "pro-3-6",
    ref: { sv: "Ordspråksboken 3:6", en: "Proverbs 3:6", zo: "Proverbs 3:6" },
    text: { sv: "Räkna med honom på alla dina vägar, så ska han jämna dina stigar.", en: "In all your ways acknowledge Him, And He shall direct your paths.", zo: "Na hihna khempeuh ah amah phawk in. Tua hileh lampi man amah in hong lak ding hi." },
  },
  {
    id: "pro-4-23",
    ref: { sv: "Ordspråksboken 4:23", en: "Proverbs 4:23", zo: "Proverbs 4:23" },
    text: { sv: "Mer än allt som ska bevaras, bevara ditt hjärta, för därifrån utgår livet.", en: "Keep your heart with all diligence, For out of it spring the issues of life.", zo: "Na lungsim ngaihsutnate nuntakna nak hi a, na neihsa a manpha pen bangin na kep ding ahi hi." },
  },
  {
    id: "pro-15-1",
    ref: { sv: "Ordspråksboken 15:1", en: "Proverbs 15:1", zo: "Proverbs 15:1" },
    text: { sv: "Ett mjukt svar stillar vrede, sårande ord väcker harm.", en: "A soft answer turns away wrath, But a harsh word stirs up anger.", zo: "Kam nemin dawnna in hehna damsak a, kam khauh in hehna piangsak hi." },
  },
  {
    id: "pro-16-3",
    ref: { sv: "Ordspråksboken 16:3", en: "Proverbs 16:3", zo: "Proverbs 16:3" },
    text: { sv: "Anförtro dina verk åt Herren, så har dina planer framgång.", en: "Commit your works to the LORD, And your thoughts will be established.", zo: "Na geelnate khempeuh Topa ap in; tua hileh na geelna bangin tangtung ding hi." },
  },
  {
    id: "pro-17-22",
    ref: { sv: "Ordspråksboken 17:22", en: "Proverbs 17:22", zo: "Proverbs 17:22" },
    text: { sv: "Glatt hjärta ger god läkedom, brutet mod suger märgen ur benen.", en: "A merry heart does good, like medicine, But a broken spirit dries the bones.", zo: "Maitaina in cidamsak a, maigum tawntungna in guhtui teep kang hi." },
  },
  {
    id: "pro-18-10",
    ref: { sv: "Ordspråksboken 18:10", en: "Proverbs 18:10", zo: "Proverbs 18:10" },
    text: { sv: "Herrens namn är ett starkt torn, den rättfärdige skyndar dit och får skydd.", en: "The name of the LORD is a strong tower; The righteous run to it and are safe.", zo: "Topaʼ min pen tausang muanhuai tawh kibang a, thuman mite in belin lungmuangin om thei uh hi." },
  },
  {
    id: "pro-22-1",
    ref: { sv: "Ordspråksboken 22:1", en: "Proverbs 22:1", zo: "Proverbs 22:1" },
    text: { sv: "Gott namn är mer värt än stor rikedom, gott anseende bättre än silver och guld.", en: "A good name is to be chosen rather than great riches, Loving favor rather than silver and gold.", zo: "Hauhna sangin min hoihna deihhuai zaw a, kham le ngun sangin miʼ hong thusimna deihhuai zaw hi." },
  },
  {
    id: "pro-23-18",
    ref: { sv: "Ordspråksboken 23:18", en: "Proverbs 23:18", zo: "Proverbs 23:18" },
    text: { sv: "Förvisso har du då en framtid, och ditt hopp blir inte om intet.", en: "For surely there is a hereafter, And your hope will not be cut off.", zo: "Tua bang hi lecin lametna om a, cithei-in na khansau ding hi." },
  },
  {
    id: "pro-28-1",
    ref: { sv: "Ordspråksboken 28:1", en: "Proverbs 28:1", zo: "Proverbs 28:1" },
    text: { sv: "De gudlösa flyr fast ingen förföljer dem, de rättfärdiga är trygga som lejon.", en: "The wicked flee when no one pursues, But the righteous are bold as a lion.", zo: "Kuama delh lohpi-in migilote tai mang a, mi thumante ahihleh humpinelkai bangin a hang uh hi." },
  },
  {
    id: "pro-29-25",
    ref: { sv: "Ordspråksboken 29:25", en: "Proverbs 29:25", zo: "Proverbs 29:25" },
    text: { sv: "Människofruktan blir en snara, men den som förtröstar på Herren blir beskyddad.", en: "The fear of man brings a snare, But whoever trusts in the LORD shall be safe.", zo: "Midangte kihtakna in hong lunghimawhsak a, Topa muanna in hong lungmuangsak hi." },
  },
  {
    id: "ecc-3-11",
    ref: { sv: "Predikaren 3:11", en: "Ecclesiastes 3:11", zo: "Ecclesiastes 3:11" },
    text: { sv: "Allt har han gjort skönt i sin tid. Även evigheten har han lagt i människornas hjärtan. Ändå kan de inte förstå Guds verk från början till slut.", en: "He has made everything beautiful in its time. Also He has put eternity in their hearts, except that no one can find out the work that God does from beginning to end.", zo: "Amah in na khempeuh amauʼ hun ciat tawh a kituak dingin a bawl hi. Amah in mailam thu theihnopna lungsim eite tungah hong guan a, ahi zongin ama sepnate a cing a theih zawh nading hong guan lo hi." },
  },
  {
    id: "ecc-12-13",
    ref: { sv: "Predikaren 12:13", en: "Ecclesiastes 12:13", zo: "Ecclesiastes 12:13" },
    text: { sv: "Detta är slutsatsen, när allt blivit hört: Frukta Gud och håll hans bud, det gäller alla människor.", en: "Let us hear the conclusion of the whole matter: Fear God and keep His commandments, For this is man’s all.", zo: "Hih thute khempeuh banah gen ding thu khat bek om hi. Mihing hong kipiansakna a thu bulpi pen in: Pasian zahtakna le a thupiakte manna ahi hi." },
  },
  {
    id: "isa-12-2",
    ref: { sv: "Jesaja 12:2", en: "Isaiah 12:2", zo: "Isaiah 12:2" },
    text: { sv: "Se, Gud är min frälsning, jag är trygg och inte rädd, för HERREN HERREN är min styrka och min lovsång. Han har blivit min frälsning.\"", en: "Behold, God is my salvation, I will trust and not be afraid; ‘For YAH, the LORD, is my strength and song; He also has become my salvation.’ ”", zo: "En in, Pasian pen kei a hong hon khia pa ahi hi. Amah ka muang dinga, ka lau kei ding hi. Bang hang hiam cih leh Topa Pasian in thahatna le vangliatna hong pia a, amah pen kei a hong hon khia pa ahi hi,” a cih hun uh hong tung ding hi." },
  },
  {
    id: "isa-26-4",
    ref: { sv: "Jesaja 26:4", en: "Isaiah 26:4", zo: "Isaiah 26:4" },
    text: { sv: "Förtrösta på Herren för evigt, för Herren Herren är en evig klippa.", en: "Trust in the LORD forever, For in YAH, the LORD, is everlasting strength.", zo: "Topa Pasian in eite khempeuh hong hu tawntung ahih manin Topa muang tawntung un." },
  },
  {
    id: "isa-30-15",
    ref: { sv: "Jesaja 30:15", en: "Isaiah 30:15", zo: "Isaiah 30:15" },
    text: { sv: "För så säger Herren Gud, Israels Helige: \"Om ni vänder om och är stilla blir ni frälsta. Genom stillhet och tillit blir ni starka.\" Men ni vill inte.", en: "For thus says the Lord GOD, the Holy One of Israel: “In returning and rest you shall be saved; In quietness and confidence shall be your strength.” But you would not", zo: "Bang hang hiam cih leh Israel-teʼ Siangtho Pa, Topa Pasian in, “Kiheikikna le khawlna bek tawh note in suahtakna na ngah ding uh hi. Daitakin omna le muanna pen nomauʼ thahatna hi ding hi,” a ci hi. Ahih hangin note na tua ci kei uh a," },
  },
  {
    id: "isa-35-4",
    ref: { sv: "Jesaja 35:4", en: "Isaiah 35:4", zo: "Isaiah 35:4" },
    text: { sv: "Säg till oroliga hjärtan: \"Var starka, var inte rädda!\" Se, er Gud är här! Han kommer med hämnd, med vedergällning från Gud. Han kommer själv och frälser er.", en: "Say to those who are fearful-hearted, “Be strong, do not fear! Behold, your God will come with vengeance, With the recompense of God; He will come and save you.”", zo: "Lungsim patau-in, a lauthawng mite kiangah, “Thakhauh un, lau kei un! En un, na galte uh tungah phu hong laksak dingin Pasian hong pai dinga, amah in note hong hon khia ding hi,” ci un." },
  },
  {
    id: "isa-40-28",
    ref: { sv: "Jesaja 40:28", en: "Isaiah 40:28", zo: "Isaiah 40:28" },
    text: { sv: "Vet du inte? Har du inte hört att Herren är en evig Gud som har skapat jordens ändar? Han blir inte trött och mattas inte, hans förstånd kan inte utforskas.", en: "Have you not known? Have you not heard? The everlasting God, the LORD, The Creator of the ends of the earth, Neither faints nor is weary. His understanding is unsearchable.", zo: "Thei nai lo a, za nai lo na hi hiam? Topa pen tawntung Pasian hi a, leitung mong khempeuh dong a Piangsak pa ahi hi. Amah gim lo a, zong tawl lo hi. Ama thu theihtelna kigen zo lo hi." },
  },
  {
    id: "isa-43-2",
    ref: { sv: "Jesaja 43:2", en: "Isaiah 43:2", zo: "Isaiah 43:2" },
    text: { sv: "Om du går genom vatten är jag med dig, eller genom strömmar så ska de inte dränka dig. Om du går genom eld ska du inte bli svedd, lågan ska inte bränna dig.", en: "When you pass through the waters, I will be with you; And through the rivers, they shall not overflow you. When you walk through the fire, you shall not be burned, Nor shall the flame scorch you.", zo: "Tuite na kantan ciangin nang kong ompih dinga, gunte na kantan ciangin tui in hong tuum lo ding hi. Mei kantanin na pai ciangin na kaang kei dinga, meikuangte in nang hong kaang tum lo ding hi." },
  },
  {
    id: "isa-43-18",
    ref: { sv: "Jesaja 43:18", en: "Isaiah 43:18", zo: "Isaiah 43:18" },
    text: { sv: "Tänk inte på det som har hänt, bry er inte om det som var förr.", en: "“Do not remember the former things, Nor consider the things of old.", zo: "“Masa lam a nate ciamteh kei unla, a beisa hun nate ngaihsun kei un." },
  },
  {
    id: "isa-46-4",
    ref: { sv: "Jesaja 46:4", en: "Isaiah 46:4", zo: "Isaiah 46:4" },
    text: { sv: "Jag Är densamme tills ni blir gamla, och jag ska bära er ända tills ni blir grå. Jag har gjort det förut, och jag kommer att lyfta, bära och rädda er.", en: "Even to your old age, I am He, And even to gray hairs I will carry you! I have made, and I will bear; Even I will carry, and will deliver you.", zo: "Na teek dongun kei pen Amah ka hi a, na sam uh a kanʼ hun dongin note kong kem ding hi. Ka hong bawl khin a, ka hong don ding hi. Keimah in hong tawi-in ka hong hon khia ding hi." },
  },
  {
    id: "isa-49-15",
    ref: { sv: "Jesaja 49:15", en: "Isaiah 49:15", zo: "Isaiah 49:15" },
    text: { sv: "Kan en mor glömma sitt lilla barn, att förbarma sig över sin livsfrukt? Och även om hon skulle glömma, så glömmer jag inte dig.", en: "“Can a woman forget her nursing child, And not have compassion on the son of her womb? Surely they may forget, Yet I will not forget you.", zo: "Ahih hangin Topa in, “Ama sung panin a suak a tapa a hehpih lo ding zahin nupi khat in ama nawi a teep naungek mangngilh thei ding ahi hiam? Hihte nangawn in mangngilh kha thei dinga, ahi zongin keimah in kong mangngilh kei ding hi." },
  },
  {
    id: "isa-52-12",
    ref: { sv: "Jesaja 52:12", en: "Isaiah 52:12", zo: "Isaiah 52:12" },
    text: { sv: "Ni ska inte dra ut med hast och inte gå bort som flyktingar, för Herren går framför er och Israels Gud är sist i ert tåg.", en: "For you shall not go out with haste, Nor go by flight; For the LORD will go before you, And the God of Israel will be your rear guard.", zo: "Noteʼ mai ah Topa pai dinga, Israel Pasian pen noteʼ nungah hong cing pa hi ding ahih manin note galtai-in paikhia loin, a kinawh sa-in na paikhia kei ding uh hi." },
  },
  {
    id: "isa-54-10",
    ref: { sv: "Jesaja 54:10", en: "Isaiah 54:10", zo: "Isaiah 54:10" },
    text: { sv: "Även om bergen viker bort och höjderna vacklar, så ska min nåd inte vika från dig eller mitt fridsförbund vackla, säger Herren din förbarmare.", en: "For the mountains shall depart And the hills be removed, But My kindness shall not depart from you, Nor shall My covenant of peace be removed,” Says the LORD, who has mercy on you.", zo: "Bang hang hiam cih leh mual liante kihemin, mual neute a kikhiin zongin nang kiang panin ka itna kip paikhia ngei lo dinga, na nopsak nading ka thuciamna kin lo ding hi, nang a hong hehpih Topa in ci hi." },
  },
  {
    id: "isa-55-8",
    ref: { sv: "Jesaja 55:8", en: "Isaiah 55:8", zo: "Isaiah 55:8" },
    text: { sv: "Mina tankar är inte era tankar, och era vägar är inte mina vägar, säger HERREN.", en: "“For My thoughts are not your thoughts, Nor are your ways My ways,” says the LORD.", zo: "Bang hang hiam cih leh keima ngaihsutnate nomauʼ ngaihsutna bang hi lo a, keima pai ziate nomauʼ paizia bang hi lo hi, Topa in ci hi." },
  },
  {
    id: "isa-57-15",
    ref: { sv: "Jesaja 57:15", en: "Isaiah 57:15", zo: "Isaiah 57:15" },
    text: { sv: "För så säger den höge och upphöjde, han som tronar för evigt och heter \"den Helige\": Jag bor i det höga och heliga men också hos den som är förkrossad och har en ödmjuk ande, för att ge liv åt de ödmjukas ande, för att ge liv åt de förkrossades hjärtan.", en: "For thus says the High and Lofty One Who inhabits eternity, whose name is Holy: “I dwell in the high and holy place, With him who has a contrite and humble spirit, To revive the spirit of the humble, And to revive the heart of the contrite ones.", zo: "Bang hang hiam cih leh a sang, a lian, a nungta tawntung Pa, ama min Siangtho ahi pa in hih bangin ci hi: “Kei pen a sangna mun le a siangtho munah ka om a, a kiniamkhiat miteʼ lungsim le a kisik miteʼ lungsim a thakhauhsakkik dingin kisikna le kiniamkhiatna lungsim a neite tawh zong kei ka om khawm hi." },
  },
  {
    id: "isa-58-11",
    ref: { sv: "Jesaja 58:11", en: "Isaiah 58:11", zo: "Isaiah 58:11" },
    text: { sv: "Och Herren ska alltid leda dig, han ska mätta dig i ödemarken och ge styrka åt benen i din kropp. Du ska vara som en vattenrik trädgård och likna en källa vars vatten aldrig sinar.", en: "The LORD will guide you continually, And satisfy your soul in drought, And strengthen your bones; You shall be like a watered garden, And like a spring of water, whose waters do not fail.", zo: "Tua ciangin note lam kong lak tawntung dinga, na hoihte tawh kong lungkimsak ding hi. A cidam a thahatin kong omsak ding hi. Tui tampi a ngah tawntung huan, a kang ngei lo ciktui tawh na kibang ding uh hi." },
  },
  {
    id: "isa-61-1",
    ref: { sv: "Jesaja 61:1", en: "Isaiah 61:1", zo: "Isaiah 61:1" },
    text: { sv: "Herren GUDS Ande är över mig, för HERREN har smort mig till att förkunna glädjens budskap för de ödmjuka. Han har sänt mig att förbinda dem som har förkrossade hjärtan, att utropa frihet för de fångna och befrielse för de bundna", en: "“The Spirit of the Lord GOD is upon Me, Because the LORD has anointed Me To preach good tidings to the poor; He has sent Me to heal the brokenhearted, To proclaim liberty to the captives, And the opening of the prison to those who are bound", zo: "Gimna a thuak mite tungah thuhoih a puak dingin Topa in kei hong teelin hong sawl ahih manin keima sungah Topa Pasian ’ kha hong om hi. Lungsim kitamzante a damsak ding, salin a kimante tungah suahtakna thu a gen ding, a kikhum mite adingin thong kong a hong ding," },
  },
  {
    id: "isa-64-4",
    ref: { sv: "Jesaja 64:4", en: "Isaiah 64:4", zo: "Isaiah 64:4" },
    text: { sv: "Aldrig har någon hört, inget öra har uppfattat, inget öga har sett en annan Gud än dig, som gör sådant för dem som väntar på honom.", en: "For since the beginning of the world Men have not heard nor perceived by the ear, Nor has the eye seen any God besides You, Who acts for the one who waits for Him.", zo: "Amah a ngakte adingin na a sem paʼ thu tanglai pek panin kuamah in thei ngei lo, kuama bil in za ngei lo a, kuama mit in nang sim loh Pasian dang mu ngei lo uh hi." },
  },
  {
    id: "jer-17-7",
    ref: { sv: "Jeremia 17:7", en: "Jeremiah 17:7", zo: "Jeremiah 17:7" },
    text: { sv: "Men välsignad är den som litar till Herren och har Herren till sin trygghet.", en: "“Blessed is the man who trusts in the LORD, And whose hope is the LORD.", zo: "“Topa muangin amah a beel mi in thupha a ngah ahi hi." },
  },
  {
    id: "jer-32-27",
    ref: { sv: "Jeremia 32:27", en: "Jeremiah 32:27", zo: "Jeremiah 32:27" },
    text: { sv: "”Se, jag är Herren, allt kötts Gud. Skulle något vara omöjligt för mig?", en: "“Behold, I am the LORD, the God of all flesh. Is there anything too hard for Me?", zo: "“En in, kei pen Topa ka hi a, mi khempeuhteʼ Pasian zong ka hi hi. Kei adingin a haksa lua bang om ahi hiam?" },
  },
  {
    id: "jer-33-3",
    ref: { sv: "Jeremia 33:3", en: "Jeremiah 33:3", zo: "Jeremiah 33:3" },
    text: { sv: "Ropa till mig, så ska jag svara dig och låta dig höra om stora och ofattbara ting som du inte känner till.", en: "‘Call to Me, and I will answer you, and show you great and mighty things, which you do not know.’", zo: "Kei nong sap leh kong dawngkik dinga, na theih ngei nai loh a ki-imcip thu lianpite kong gen ding hi." },
  },
  {
    id: "ezk-36-26",
    ref: { sv: "Hesekiel 36:26", en: "Ezekiel 36:26", zo: "Ezekiel 36:26" },
    text: { sv: "Jag ska ge er ett nytt hjärta och låta en ny ande komma in i er. Jag ska ta bort stenhjärtat ur er kropp och ge er ett hjärta av kött.", en: "I will give you a new heart and put a new spirit within you; I will take the heart of stone out of your flesh and give you a heart of flesh.", zo: "Note sungah lungtang thak le lungsim thak kong guan dinga, na suang lungtang uh hong lak khiatsakin mihing lungtang kong guan ding hi." },
  },
  {
    id: "dan-10-19",
    ref: { sv: "Daniel 10:19", en: "Daniel 10:19", zo: "Daniel 10:19" },
    text: { sv: "Han sade: ”Var inte rädd, du högt älskade man! Frid vare med dig, var stark, ja, var stark!” När han talade med mig kände jag mig styrkt och sade: ”Tala, min herre, för du har styrkt mig.”", en: "And he said, “O man greatly beloved, fear not! Peace be to you; be strong, yes, be strong!” So when he spoke to me I was strengthened, and said, “Let my lord speak, for you have strengthened me.”", zo: "Amah in, “Lunghimawh kei inla, lau kei in. Kihangsak in. Pasian in nang hong it hi,” a hong ci hi. Tua teng a hong gen khit ciangin ka tha hong khauh zaw a, “Topa aw, na gen ding peuhpeuh hong gen in; tu-in ka ci a hong dam zaw diak hi,” ka ci hi." },
  },
  {
    id: "jol-2-25",
    ref: { sv: "Joel 2:25", en: "Joel 2:25", zo: "Joel 2:25" },
    text: { sv: "Jag ska gottgöra er för åren som åts upp av gräshopporna och gräsbitarna, av gräsätarna och gräsgnagarna, den stora här som jag sände ut mot er.", en: "“So I will restore to you the years that the swarming locust has eaten, The crawling locust, The consuming locust, And the chewing locust, My great army which I sent among you.", zo: "Note a hong sim dingin ka hong sawl kauphe honpi, a tuan kauphe, a susia kauphe, a pettan kauphe, hih ka galkap honte in a hong neksak kum sungin a piang ding teng tang kong piakik ding hi." },
  },
  {
    id: "amo-5-24",
    ref: { sv: "Amos 5:24", en: "Amos 5:24", zo: "Amos 5:24" },
    text: { sv: "Men låt rätten flöda fram som vatten och rättfärdigheten som en ständigt rinnande ström.", en: "But let justice run down like water, And righteousness like a mighty stream.", zo: "Thutang, tui bangin luang khiasak unla, thuman, a kang ngei lo tui bangin luangsak un." },
  },
  {
    id: "mic-7-7",
    ref: { sv: "Mika 7:7", en: "Micah 7:7", zo: "Micah 7:7" },
    text: { sv: "Men jag ska skåda efter Herren, jag ska hoppas på min frälsnings Gud. Min Gud ska höra mig.", en: "Therefore I will look to the LORD; I will wait for the God of my salvation; My God will hear me.", zo: "Ahi zongin keʼn ka hih leh Topa mah ka en dinga, kei hong suaktasak Pasian ka ngak ding hi. Ka Pasian in ka thu hong ngai ding hi." },
  },
  {
    id: "zep-3-17",
    ref: { sv: "Sefanja 3:17", en: "Zephaniah 3:17", zo: "Zephaniah 3:17" },
    text: { sv: "Herren din Gud bor i dig, en hjälte som frälser. Han gläder sig över dig med lust, han tiger stilla i sin kärlek, han fröjdas över dig med jubel.”", en: "The LORD your God in your midst, The Mighty One, will save; He will rejoice over you with gladness, He will quiet you with His love, He will rejoice over you with singing.”", zo: "Topa na Pasian un note hong ompih a, ama vangliatna in hong gualzosak hi. Note tungah Topa lungkim dinga, ama hong itna tawh hong thakbawl ding hi. Noteʼ hangin Topa lungdamin la sa dinga," },
  },
  {
    id: "hag-1-13",
    ref: { sv: "Haggai 1:13", en: "Haggai 1:13", zo: "Haggai 1:13" },
    text: { sv: "Då sade Haggai, Herrens sändebud, genom ett budskap från Herren till folket: ”Jag är med er, säger Herren.”", en: "Then Haggai, the LORD’s messenger, spoke the LORD’s message to the people, saying, “I am with you, says the LORD.”", zo: "Tua ciangin Topaʼ kamtai Haggai in mite tungah Topaʼ thugente gen sawn a, “ Topa in note kong ompih hi,” ci hi, ci-in a gen hi." },
  },
  {
    id: "mal-3-10",
    ref: { sv: "Malaki 3:10", en: "Malachi 3:10", zo: "Malachi 3:10" },
    text: { sv: "Bär in fullt tionde i förrådshuset så att det finns mat i mitt hus. Pröva mig nu i det här, säger HERREN Sebaot, om jag inte kommer att öppna himlens fönster för er och ösa ut välsignelse över er i rikt mått.", en: "Bring all the tithes into the storehouse, That there may be food in My house, And try Me now in this,” Says the LORD of hosts, “If I will not open for you the windows of heaven And pour out for you such blessing That there will not be room enough to receive it.", zo: "Ka biakinn ah an a om theih nadingin sawm-ah-khat a kimin hong paipih un. Kei hong ze-et un; vantung kongkhakte hongin, note adingin na hoih tampi kong piakna na mu ding uh hi." },
  },
  {
    id: "mat-5-16",
    ref: { sv: "Matteusevangeliet 5:16", en: "Matthew 5:16", zo: "Matthew 5:16" },
    text: { sv: "På samma sätt ska ert ljus lysa för människorna, så att de ser era goda gärningar och prisar er Far i himlen.", en: "Let your light so shine before men, that they may see your good works and glorify your Father in heaven.", zo: "Midangte in na gamtatna hoihte uh a muh ciangin vantungah a om na Pa uh min a phat theih nadingun mite mai ah na gamtat hoihna uh khuavak bangin na kilangsak un." },
  },
  {
    id: "mat-7-7",
    ref: { sv: "Matteusevangeliet 7:7", en: "Matthew 7:7", zo: "Matthew 7:7" },
    text: { sv: "Be, och ni ska få. Sök, och ni ska finna. Bulta, och dörren ska öppnas för er.", en: "“Ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you.", zo: "“Ngen un; na nget uh leh hong kipia ding hi. Zong un; na zon uh leh na mu ding uh hi. Kongkhak na kiu un; na kiuh uh leh hong kihon ding hi." },
  },
  {
    id: "mat-11-29",
    ref: { sv: "Matteusevangeliet 11:29", en: "Matthew 11:29", zo: "Matthew 11:29" },
    text: { sv: "Ta på er mitt ok och lär av mig, för jag är mild och ödmjuk i hjärtat. Då ska ni finna ro för era själar", en: "Take My yoke upon you and learn from Me, for I am gentle and lowly in heart, and you will find rest for your souls.", zo: "Keima hakkol zamin kisuan unla, kei kiangah hong kisin dih un. Kei pen kiniamkhiatin nem hithiat ka hih manin ka kiangah na tawl uh a dam ding hi." },
  },
  {
    id: "mat-22-37",
    ref: { sv: "Matteusevangeliet 22:37", en: "Matthew 22:37", zo: "Matthew 22:37" },
    text: { sv: "Han svarade: \"Du ska älska Herren din Gud av hela ditt hjärta och av hela din själ och av hela ditt förstånd.", en: "Jesus said to him, “‘You shall love the LORD your God with all your heart, with all your soul, and with all your mind.’", zo: "Jesu in, “Na Topa Pasian na lungsim khempeuh, na nuntakna khempeuh le na pilna khempeuh tawh na it ding hi, cihna ahi hi." },
  },
  {
    id: "mrk-10-27",
    ref: { sv: "Markusevangeliet 10:27", en: "Mark 10:27", zo: "Mark 10:27" },
    text: { sv: "Jesus såg på dem och sade: \"För människor är det omöjligt, men inte för Gud. För Gud är allting möjligt.\"", en: "But Jesus looked at them and said, “With men it is impossible, but not with God; for with God all things are possible.”", zo: "Jesu in amaute enin, “Mihingte adingin hi zo lo mah hi; ahi zongin Pasian adingin ahi mawh thu hi lo hi; Pasian adingin na khempeuh hi thei hi,” a ci hi." },
  },
  {
    id: "luk-1-37",
    ref: { sv: "Lukasevangeliet 1:37", en: "Luke 1:37", zo: "Luke 1:37" },
    text: { sv: "För ingenting är omöjligt för Gud.\"", en: "For with God nothing will be impossible.”", zo: "Tua ahih manin Pasian in a bawl theih loh khat zong om lo hi,” ci-in a dawng hi." },
  },
  {
    id: "luk-6-38",
    ref: { sv: "Lukasevangeliet 6:38", en: "Luke 6:38", zo: "Luke 6:38" },
    text: { sv: "Ge, så ska ni få. Ett gott mått, packat, skakat och rågat, ska ni få i er famn. Med det mått som ni mäter med ska det mätas upp åt er.\"", en: "Give, and it will be given to you: good measure, pressed down, shaken together, and running over will be put into your bosom. For with the same measure that you use, it will be measured back to you.”", zo: "Midangte tungah pia un. Tua hileh Pasian in note tungah zong hong pia ding hi. Bang hang hiam cih leh midangte na piakna uh tawh kizui-in a henhen, a tahtah, a dimletin Pasian in note tungah hong pia ding hi,” a ci hi." },
  },
  {
    id: "luk-11-9",
    ref: { sv: "Lukasevangeliet 11:9", en: "Luke 11:9", zo: "Luke 11:9" },
    text: { sv: "Och jag säger er: Be, och ni ska få. Sök, och ni ska finna. Bulta, och dörren ska öppnas för er.", en: "“So I say to you, ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you.", zo: "Tua ahih manin note kiangah kong cih in ah: Ngen un; na ngah ding uh hi. Zong un; na mu ding uh hi. Kiu un; kongkhak hong kihon ding hi." },
  },
  {
    id: "luk-18-27",
    ref: { sv: "Lukasevangeliet 18:27", en: "Luke 18:27", zo: "Luke 18:27" },
    text: { sv: "Han svarade: \"Det som är omöjligt för människor är möjligt för Gud.\"", en: "But He said, “The things which are impossible with men are possible with God.”", zo: "Ahi zongin Jesu in, “Mihingteʼ hih zawh loh pen Pasian in hih zo hi,” ci-in a dawng hi." },
  },
  {
    id: "jhn-1-12",
    ref: { sv: "Johannesevangeliet 1:12", en: "John 1:12", zo: "John 1:12" },
    text: { sv: "Men åt alla som tog emot honom gav han rätten att bli Guds barn, åt dem som tror på hans namn.", en: "But as many as received Him, to them He gave the right to become children of God, to those who believe in His name", zo: "Tua bang hitaseleh ama thu ngai-in amah a um mite khempeuh tungah Pasianʼ tate suah theih nading thu a pia hi." },
  },
  {
    id: "jhn-6-35",
    ref: { sv: "Johannesevangeliet 6:35", en: "John 6:35", zo: "John 6:35" },
    text: { sv: "Jesus svarade: \"Jag är livets bröd. Den som kommer till mig ska aldrig hungra, och den som tror på mig ska aldrig någonsin törsta.", en: "And Jesus said to them, “I am the bread of life. He who comes to Me shall never hunger, and he who believes in Me shall never thirst.", zo: "Tua ciangin Jesu in, “Kei pen nuntakna an ka hi hi. Ka kiangah hong paite gilkial ngei nawn lo dinga, kei hong umte dangtak ngei nawn lo ding hi." },
  },
  {
    id: "jhn-8-32",
    ref: { sv: "Johannesevangeliet 8:32", en: "John 8:32", zo: "John 8:32" },
    text: { sv: "Ni ska lära känna sanningen, och sanningen ska göra er fria.\"", en: "And you shall know the truth, and the truth shall make you free.”", zo: "Tua ciangin thuman na thei ding uh a, tua thuman in note hong suaktasak ding hi,” a cih leh" },
  },
  {
    id: "jhn-11-25",
    ref: { sv: "Johannesevangeliet 11:25", en: "John 11:25", zo: "John 11:25" },
    text: { sv: "Jesus sade: \"Jag är uppståndelsen och livet. Den som tror på mig ska leva om han än dör", en: "Jesus said to her, “I am the resurrection and the life. He who believes in Me, though he may die, he shall live.", zo: "Tua ciangin Jesu in, “Keimah in a si sa mite thosakin a hingsak thei pa ka hi hi. Kei hong um mi peuhmah a sih hangin nungta ding hi." },
  },
  {
    id: "jhn-14-6",
    ref: { sv: "Johannesevangeliet 14:6", en: "John 14:6", zo: "John 14:6" },
    text: { sv: "Jesus sade till honom: \"Jag är vägen, sanningen och livet. Ingen kommer till Fadern utom genom mig.", en: "Jesus said to him, “I am the way, the truth, and the life. No one comes to the Father except through Me.", zo: "Jesu in ama kiangah, “Keimah in Lampi ka hi a, Thuman le Nuntakna zong ka hi hi. Kei hong suang loin Pa kiangah kuamah tung thei lo ding hi." },
  },
  {
    id: "jhn-15-11",
    ref: { sv: "Johannesevangeliet 15:11", en: "John 15:11", zo: "John 15:11" },
    text: { sv: "Detta har jag sagt er för att min glädje ska vara i er och för att er glädje ska bli fullkomlig.", en: "“These things I have spoken to you, that My joy may remain in you, and that your joy may be full.", zo: "Note hangin kei ka lungdam theih nading le noteʼ lungdamna a cingtaak a suah theih nadingin hih thute a hong gen ka hi hi." },
  },
  {
    id: "jhn-16-33",
    ref: { sv: "Johannesevangeliet 16:33", en: "John 16:33", zo: "John 16:33" },
    text: { sv: "Detta har jag sagt er för att ni ska ha frid i mig. I världen får ni lida, men var frimodiga: jag har övervunnit världen.\"", en: "These things I have spoken to you, that in Me you may have peace. In the world you will have tribulation; but be of good cheer, I have overcome the world.”", zo: "Keimah tawh na hong kipawlna uh hangin lungnopna na neih theih nadingun hih thu a hong gen ka hi hi. Leitung gimna na thuak ding uh hi. Ahi zongin keimah in leitung nate zo khinta ka hih manin lungnuamin om un,” a ci hi." },
  },
  {
    id: "act-2-38",
    ref: { sv: "Apostlagärningarna 2:38", en: "Acts 2:38", zo: "Acts 2:38" },
    text: { sv: "Petrus svarade dem: \"Omvänd er och låt er alla döpas i Jesu Kristi namn, så att era synder blir förlåtna. Då får ni den helige Ande som gåva.", en: "Then Peter said to them, “Repent, and let every one of you be baptized in the name of Jesus Christ for the remission of sins; and you shall receive the gift of the Holy Spirit.", zo: "Tua ciangin Peter in amaute kiangah, “Na mawhna uh kisik unla, na mawhna uh hong kimaisak theih nadingin Jesu Khris min tawh tui kiphum ciat un. Tua hileh Pasianʼ piakkhong Kha Siangtho na ngah ding uh hi." },
  },
  {
    id: "act-4-12",
    ref: { sv: "Apostlagärningarna 4:12", en: "Acts 4:12", zo: "Acts 4:12" },
    text: { sv: "Hos ingen annan finns frälsningen, och under himlen finns inget annat namn som människor fått genom vilket vi blir frälsta.\"", en: "Nor is there salvation in any other, for there is no other name under heaven given among men by which we must be saved.”", zo: "Ama hang bek tawh hotkhiatna kingah thei ding hi. Bang hang hiam cih leh eite in hotkhiatna i ngah theih nadingin leitung khempeuh ah Pasian in hong piak min dang khat zong om lo hi,” ci-in a gen hi." },
  },
  {
    id: "act-16-31",
    ref: { sv: "Apostlagärningarna 16:31", en: "Acts 16:31", zo: "Acts 16:31" },
    text: { sv: "De svarade: \"Tro på Herren Jesus så blir du frälst, du och din familj.\"", en: "So they said, “Believe on the Lord Jesus Christ, and you will be saved, you and your household.”", zo: "Amaute in, “Topa Jesu um in. Tua hileh nang le na innkuanpihte in hotkhiatna na ngah ding uh hi,” ci-in a dawng uh hi." },
  },
  {
    id: "rom-5-8",
    ref: { sv: "Romarbrevet 5:8", en: "Romans 5:8", zo: "Romans 5:8" },
    text: { sv: "Men Gud bevisar sin kärlek till oss genom att Kristus dog för oss medan vi ännu var syndare.", en: "But God demonstrates His own love toward us, in that while we were still sinners, Christ died for us.", zo: "Ahi zongin eite mawhna nei ihih laitakin eite adingin Khris hong si ahih manin Pasian in eite hong it mahmahna thu hong lak khin hi." },
  },
  {
    id: "rom-6-23",
    ref: { sv: "Romarbrevet 6:23", en: "Romans 6:23", zo: "Romans 6:23" },
    text: { sv: "Syndens lön är döden, men Guds gåva är evigt liv i Kristus Jesus, vår Herre.", en: "For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.", zo: "Bang hang hiam cih leh mawhna in thaman hong piak pen sihna hi a, ahi zongin i Topa Jesu tawh i kipawl manin Pasianʼ hong piakkhong pen nuntak tawntungna ahi hi." },
  },
  {
    id: "rom-8-37",
    ref: { sv: "Romarbrevet 8:37", en: "Romans 8:37", zo: "Romans 8:37" },
    text: { sv: "Men i allt detta vinner vi en överväldigande seger genom honom som har älskat oss.", en: "Yet in all these things we are more than conquerors through Him who loved us.", zo: "Eite a hong it paʼ hangin hih thu khempeuh ah a gualzo pente ihi hi." },
  },
  {
    id: "rom-8-38",
    ref: { sv: "Romarbrevet 8:38", en: "Romans 8:38", zo: "Romans 8:38" },
    text: { sv: "För jag är viss om att varken död eller liv, varken änglar eller furstar, varken något som nu är eller något som ska komma, varken makter,", en: "For I am persuaded that neither death nor life, nor angels nor principalities nor powers, nor things present nor things to come", zo: "Bangmah in ama hong itna tawh hong kikhensak zo het lo ding hi, ci-in ka thei hi. Sihna, nuntakna, vantung mite, vantung vangliatnate, tu hun nate le a hong tung ding nate," },
  },
  {
    id: "rom-12-2",
    ref: { sv: "Romarbrevet 12:2", en: "Romans 12:2", zo: "Romans 12:2" },
    text: { sv: "Och anpassa er inte efter den här världen, utan låt er förvandlas genom förnyelsen av ert sinne så att ni kan pröva vad som är Guds vilja: det som är gott och fullkomligt och behagar honom.", en: "And do not be conformed to this world, but be transformed by the renewing of your mind, that you may prove what is that good and acceptable and perfect will of God.", zo: "Leitung mihingteʼ gamtat bangin gamta kei unla, na lungsim uh kikheelin Pasian kipuahphasak un. Tua hileh a hoih nate bang hi a, bangte in amah lungkimsakin, bangte a kicing hiam ci-in thei-in Pasianʼ deihna na phawk thei ding uh hi." },
  },
  {
    id: "rom-12-21",
    ref: { sv: "Romarbrevet 12:21", en: "Romans 12:21", zo: "Romans 12:21" },
    text: { sv: "Låt dig inte besegras av det onda, utan besegra det onda med det goda.", en: "Do not be overcome by evil, but overcome evil with good.", zo: "Tua ahih manin gitlohna kizosak kei unla, a pha gamtatna tawh gitlohnate a zo na hi ta un." },
  },
  {
    id: "rom-15-5",
    ref: { sv: "Romarbrevet 15:5", en: "Romans 15:5", zo: "Romans 15:5" },
    text: { sv: "Må uthållighetens och tröstens Gud hjälpa er att vara eniga med varandra efter Kristi Jesu vilja,", en: "Now may the God of patience and comfort grant you to be like-minded toward one another, according to Christ Jesus", zo: "Note in lungsim kikhatin i Topa Jesu Khrisʼ Pa ahi Pasian na phatkhawm theih nadingun Pasian in thuak zawhna le thahatna hong pia henla, Jesu Khris deihna bangin gamta-in khatlekhat kithutuak takin hong omsak tahen." },
  },
  {
    id: "1co-2-9",
    ref: { sv: "Första Korintierbrevet 2:9", en: "1 Corinthians 2:9", zo: "1 Corinthians 2:9" },
    text: { sv: "Men som Skriften säger: Vad ögat inte sett och örat inte hört och människans hjärta inte anat, det har Gud berett åt dem som älskar honom.", en: "But as it is written: “Eye has not seen, nor ear heard, Nor have entered into the heart of man The things which God has prepared for those who love Him.”", zo: "Tua ahih manin Lai Siangtho sungah, “Kuamah in a muh ngei loh, a zak ngei loh, piang thei dingin zong a ngaihsut loh uh thu pen Pasian in amah a it mite adingin a bawl kholh sak sa ahi hi,” ci-in na kigelh hi." },
  },
  {
    id: "1co-13-4",
    ref: { sv: "Första Korintierbrevet 13:4", en: "1 Corinthians 13:4", zo: "1 Corinthians 13:4" },
    text: { sv: "Kärleken är tålig och mild. Kärleken avundas inte, den skryter inte, den är inte uppblåst.", en: "Love suffers long and is kind; love does not envy; love does not parade itself, is not puffed up", zo: "Itna neite a lungduai-in migi hi. Itna neite in hazatna lungsim nei loin, zong kisathei lo hi." },
  },
  {
    id: "1co-15-58",
    ref: { sv: "Första Korintierbrevet 15:58", en: "1 Corinthians 15:58", zo: "1 Corinthians 15:58" },
    text: { sv: "Stå därför fasta och orubbliga, mina älskade bröder, och arbeta alltid hängivet för Herren. Ni vet ju att er möda i Herren inte är förgäves.", en: "Therefore, my beloved brethren, be steadfast, immovable, always abounding in the work of the Lord, knowing that your labor is not in vain in the Lord.", zo: "Tua ahih ciangin ka hong it sanggamte aw, Topaʼ hangin na nasepnate uh a mawkna hi ngei het lo hi, ci-in na theih uh mah bangin Topa adingin a tawntungin na sem unla, liing het loin lungsim kip takin na om ta un." },
  },
  {
    id: "2co-4-16",
    ref: { sv: "Andra Korintierbrevet 4:16", en: "2 Corinthians 4:16", zo: "2 Corinthians 4:16" },
    text: { sv: "Därför ger vi inte upp. Även om vår yttre människa bryts ner, förnyas vår inre människa dag för dag.", en: "Therefore we do not lose heart. Even though our outward man is perishing, yet the inward man is being renewed day by day.", zo: "Tua thu hangin ka lungkia tuan kei uh hi. Koteʼ leitung pumpi in damdamin muat lam a manawh ahi zongin ka kha nuntakna uh a nini-in thaksuak semsem hi." },
  },
  {
    id: "2co-5-7",
    ref: { sv: "Andra Korintierbrevet 5:7", en: "2 Corinthians 5:7", zo: "2 Corinthians 5:7" },
    text: { sv: "Vi lever här i tro, utan att se.", en: "For we walk by faith, not by sight.", zo: "Muhna hang tawh lungmuangin a om hi loin upna hang tawh lungmuang takin a om ka hi uh hi." },
  },
  {
    id: "2co-5-17",
    ref: { sv: "Andra Korintierbrevet 5:17", en: "2 Corinthians 5:17", zo: "2 Corinthians 5:17" },
    text: { sv: "Om någon är i Kristus är han alltså en ny skapelse. Det gamla är förbi, något nytt har kommit.", en: "Therefore, if anyone is in Christ, he is a new creation; old things have passed away; behold, all things have become new.", zo: "Tua ahih manin mi khatpeuh, Khris tawh a kipawl ciangin mi thak suak a, a mi lui ngeina bei-in a mi thak ngeina a nei ta ahi hi." },
  },
  {
    id: "2co-12-9",
    ref: { sv: "Andra Korintierbrevet 12:9", en: "2 Corinthians 12:9", zo: "2 Corinthians 12:9" },
    text: { sv: "Men han svarade mig: \"Min nåd är nog för dig, för min kraft fullkomnas i svaghet.\" Därför vill jag hellre berömma mig av min svaghet, för att Kristi kraft ska vila över mig.", en: "And He said to me, “My grace is sufficient for you, for My strength is made perfect in weakness.” Therefore most gladly I will rather boast in my infirmities, that the power of Christ may rest upon me.", zo: "Ahi zongin Topa in kei kiangah, “Na tha a nem ciangin keima vangliatna hat mahmah ahih manin nangma kisapna pen keima hehpihna hi bek hi,” ci-in hong dawng hi. Tua ahih manin keima sungah Khris vangliatna hong om theih nadingin lungdam takin ka thaneemna ka kisialh pih semsem hi." },
  },
  {
    id: "gal-2-20",
    ref: { sv: "Galaterbrevet 2:20", en: "Galatians 2:20", zo: "Galatians 2:20" },
    text: { sv: "Och nu lever inte längre jag, utan Kristus lever i mig. Och det liv jag nu lever i min kropp, det lever jag i tron på Guds Son som har älskat mig och utgett sig för mig.", en: "I have been crucified with Christ; it is no longer I who live, but Christ lives in me; and the life which I now live in the flesh I live by faith in the Son of God, who loved me and gave Himself for me.", zo: "Tua ahih manin tu hun a ka nuntakna zia pen kei hang hi nawn loin ka sungah a hong om Khris hang ahi hi. Tua hi a, keimah hong itin, keima adingin a nuntakna a hong pia Pasianʼ Tapa ka muanna tawh tu laitakin a nungta ka hi hi." },
  },
  {
    id: "gal-6-9",
    ref: { sv: "Galaterbrevet 6:9", en: "Galatians 6:9", zo: "Galatians 6:9" },
    text: { sv: "Låt oss inte tröttna på att göra gott, för när tiden är inne får vi skörda om vi inte ger upp.", en: "And let us not grow weary while doing good, for in due season we shall reap if we do not lose heart.", zo: "Tua ahih manin na hoih sep ding cimtak kei ni. Lungkia loin i sep nakleh a hun ciangin thaman i ngah ding hi." },
  },
  {
    id: "eph-2-8",
    ref: { sv: "Efesierbrevet 2:8", en: "Ephesians 2:8", zo: "Ephesians 2:8" },
    text: { sv: "Av nåden är ni frälsta genom tron, inte av er själva. Guds gåva är det,", en: "For by grace you have been saved through faith, and that not of yourselves; it is the gift of God", zo: "Noteʼ upna hangin Pasianʼ hong hehpihna tawh hotkhiatna a ngah na hi uh hi. Noteʼ thalawhna hangin a ngah hi loin Pasianʼ hong piakkhong ahi hi." },
  },
  {
    id: "eph-4-32",
    ref: { sv: "Efesierbrevet 4:32", en: "Ephesians 4:32", zo: "Ephesians 4:32" },
    text: { sv: "Var i stället goda och barmhärtiga mot varandra och förlåt varandra, så som Gud i Kristus har förlåtit er.", en: "And be kind to one another, tenderhearted, forgiving one another, even as God in Christ forgave you.", zo: "Khatlekhat kihehpihin, lungsim nem tawh na kiho zaw unla, Khrisʼ hangin Pasian in noteʼ mawhna hong maisak mah bangin khatlekhat na mawhna uh na kimaisak ta un." },
  },
  {
    id: "eph-6-10",
    ref: { sv: "Efesierbrevet 6:10", en: "Ephesians 6:10", zo: "Ephesians 6:10" },
    text: { sv: "Till sist, bli starka i Herren och i hans väldiga kraft.", en: "Finally, my brethren, be strong in the Lord and in the power of His might.", zo: "Tu a kipanin Topa tawh na kipawlna uh le ama vangliatna hangin na tha uh khauhsak ta un." },
  },
  {
    id: "php-2-13",
    ref: { sv: "Filipperbrevet 2:13", en: "Philippians 2:13", zo: "Philippians 2:13" },
    text: { sv: "För det är Gud som verkar i er, både vilja och gärning, för att hans goda vilja ska ske.", en: "For it is God who works in you both to will and to do for His good pleasure.", zo: "Bang hang hiam cih leh note in utna lungsim na neih nading uh le ama deihna na zuih zawh nadingun note sungah Pasian in a tawntungin na a hong sem ahi hi." },
  },
  {
    id: "php-4-4",
    ref: { sv: "Filipperbrevet 4:4", en: "Philippians 4:4", zo: "Philippians 4:4" },
    text: { sv: "Gläd er alltid i Herren. Än en gång säger jag: gläd er!", en: "Rejoice in the Lord always. Again I will say, rejoice!", zo: "Topa sungah lungdam tawntung un, ka hong cih sa bangin tu-in zong lungdam un, ka hong cikik hi." },
  },
  {
    id: "php-4-19",
    ref: { sv: "Filipperbrevet 4:19", en: "Philippians 4:19", zo: "Philippians 4:19" },
    text: { sv: "Så ska min Gud efter sin rikedom på ett härligt sätt i Kristus Jesus ge er allt ni behöver.", en: "And my God shall supply all your need according to His riches in glory by Christ Jesus.", zo: "A na ka sep i Topa Pasian in ama hauhna tawh kizui-in Khris Jesu hangin noteʼ kitangsapna khempeuh hong pia ding hi." },
  },
  {
    id: "col-3-2",
    ref: { sv: "Kolosserbrevet 3:2", en: "Colossians 3:2", zo: "Colossians 3:2" },
    text: { sv: "Tänk på det som är där ovan, inte på det som är på jorden.", en: "Set your mind on things above, not on things on the earth.", zo: "Vantungah a om thute ngaihsutin nei unla, leitungah a om thute ngaihsutin nei kei un." },
  },
  {
    id: "col-3-15",
    ref: { sv: "Kolosserbrevet 3:15", en: "Colossians 3:15", zo: "Colossians 3:15" },
    text: { sv: "Låt Kristi frid regera i era hjärtan, den frid ni är kallade till i en och samma kropp. Och var tacksamma.", en: "And let the peace of God rule in your hearts, to which also you were called in one body; and be thankful.", zo: "Note pum khat suakin a lungdam khawm dingin Pasian in a hong sap ahih mah bangin Khris hong piak nopsakna in noteʼ lungsim hong uk ta henla, lungdamin om ta un." },
  },
  {
    id: "1th-5-16",
    ref: { sv: "Första Thessalonikerbrevet 5:16", en: "1 Thessalonians 5:16", zo: "1 Thessalonians 5:16" },
    text: { sv: "Var alltid glada,", en: "Rejoice always", zo: "Lungdam tawntungin," },
  },
  {
    id: "1th-5-18",
    ref: { sv: "Första Thessalonikerbrevet 5:18", en: "1 Thessalonians 5:18", zo: "1 Thessalonians 5:18" },
    text: { sv: "Och tacka Gud i allt. Detta är Guds vilja med er i Kristus Jesus.", en: "In everything give thanks; for this is the will of God in Christ Jesus for you.", zo: "Bangbang hong piang taleh na lungdamna uh Pasian tungah ko tawntung un. Khris Jesu tawh kipawlin na nuntakna sung uh ah hih bangzia-in na om ding uh Pasian in a hong deih ahi hi." },
  },
  {
    id: "1ti-4-12",
    ref: { sv: "Första Timoteusbrevet 4:12", en: "1 Timothy 4:12", zo: "1 Timothy 4:12" },
    text: { sv: "Ingen får förakta dig för att du är ung, utan var ett föredöme för de troende i ord och gärning, i kärlek, tro och renhet.", en: "Let no one despise your youth, but be an example to the believers in word, in conduct, in love, in spirit, in faith, in purity.", zo: "Khangno lai na hihna thu hangin miteʼ simmawh dingin na om kei inla, kampauna, gamtatna, itna, upna le sianthona ah thu um miteʼ etteh dingin na om in." },
  },
  {
    id: "2ti-1-12",
    ref: { sv: "Andra Timoteusbrevet 1:12", en: "2 Timothy 1:12", zo: "2 Timothy 1:12" },
    text: { sv: "Det är därför jag får lida allt detta. Men jag skäms inte, för jag vet vem jag tror på, och jag är övertygad om att han har makt att fram till den dagen bevara det som anförtrotts mig.", en: "For this reason I also suffer these things; nevertheless I am not ashamed, for I know whom I have believed and am persuaded that He is able to keep what I have committed to Him until that Day.", zo: "Tua ahih manin hih bang teng a thuak ka hi hi. Ahi zongin ka up pa ka thei a, ama tungah ka apte tua Ni dong hong kepsak zo ding hi, ci-in thei ka hih manin ka maizum het kei hi." },
  },
  {
    id: "2ti-4-7",
    ref: { sv: "Andra Timoteusbrevet 4:7", en: "2 Timothy 4:7", zo: "2 Timothy 4:7" },
    text: { sv: "Jag har kämpat den goda kampen, jag har fullbordat loppet, jag har bevarat tron.", en: "I have fought the good fight, I have finished the race, I have kept the faith.", zo: "Kidemna ah ka hat tawpin ka hih khin a, a mong dongin ka tai khin a, upna thu kho takin lenin ka zo khin hi." },
  },
  {
    id: "tit-2-11",
    ref: { sv: "Titusbrevet 2:11", en: "Titus 2:11", zo: "Titus 2:11" },
    text: { sv: "Guds nåd har uppenbarats till frälsning för alla människor.", en: "For the grace of God that brings salvation has appeared to all men", zo: "Bang hang hiam cih leh mi khempeuh in hotkhiatna a ngah theih nadingun Pasian in ama hehpihna hong lak khinzo hi." },
  },
  {
    id: "heb-6-19",
    ref: { sv: "Hebreerbrevet 6:19", en: "Hebrews 6:19", zo: "Hebrews 6:19" },
    text: { sv: "Detta hopp har vi som ett tryggt och säkert själens ankare som når innanför förhänget.", en: "This hope we have as an anchor of the soul, both sure and steadfast, and which enters the Presence behind the veil", zo: "I lungsim a hong kipsak dingin tu-a bang lametna a nei ihi hi. Tua i lametna kician mahmah a, vantung biakinn siangtho tawngnung sung ciang dong tung khinta hi." },
  },
  {
    id: "heb-10-23",
    ref: { sv: "Hebreerbrevet 10:23", en: "Hebrews 10:23", zo: "Hebrews 10:23" },
    text: { sv: "Låt oss orubbligt hålla fast vid hoppets bekännelse, för han som har gett oss löftet är trofast.", en: "Let us hold fast the confession of our hope without wavering, for He who promised is faithful.", zo: "Pasian in piak dingin a hong ciam thu muang ngam ihih manin i lametna thu kip takin len ni." },
  },
  {
    id: "heb-13-5",
    ref: { sv: "Hebreerbrevet 13:5", en: "Hebrews 13:5", zo: "Hebrews 13:5" },
    text: { sv: "Lev inte för pengar, utan nöj er med vad ni har. Gud har själv sagt: Jag ska aldrig lämna dig eller överge dig.", en: "Let your conduct be without covetousness; be content with such things as you have. For He Himself has said, “I will never leave you nor forsake you.”", zo: "Sum deih luatna tawh na kipelh nadingun na nuntakna uh ah kikem unla, na neihzah uh tawh lungkim un. Pasian in, “Note ka hong nusia ngei kei dinga, ka hong tamasak ngei kei ding hi,” hong ci hi." },
  },
  {
    id: "heb-13-8",
    ref: { sv: "Hebreerbrevet 13:8", en: "Hebrews 13:8", zo: "Hebrews 13:8" },
    text: { sv: "Jesus Kristus är densamme i går och i dag och i evighet.", en: "Jesus Christ is the same yesterday, today, and forever.", zo: "Jesu Khris pen zani, tu ni, a tawntungin kibang ngitnget hi." },
  },
  {
    id: "jas-1-5",
    ref: { sv: "Jakobs brev 1:5", en: "James 1:5", zo: "James 1:5" },
    text: { sv: "Om någon av er brister i vishet ska han be till Gud, som ger åt alla villigt och utan att kritisera, och han ska få.", en: "If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.", zo: "Pilna kisam na om uh leh Pasian kiangah ngen un. Mi khempeuh tungah Pasian dikin cingh mahmah ahih manin hong pia ding hi." },
  },
  {
    id: "jas-4-8",
    ref: { sv: "Jakobs brev 4:8", en: "James 4:8", zo: "James 4:8" },
    text: { sv: "Närma er Gud, så ska han närma sig er. Rena era händer, ni syndare, och rena era hjärtan, ni splittrade.", en: "Draw near to God and He will draw near to you. Cleanse your hands, you sinners; and purify your hearts, you double-minded.", zo: "Pasian kiang nai un. Amah in zong hong nai ding hi. Mawhneite in na khut uh sil siang unla, a kineihkhemte in na lungsim uh siangsak un." },
  },
  {
    id: "1pe-3-15",
    ref: { sv: "Första Petrusbrevet 3:15", en: "1 Peter 3:15", zo: "1 Peter 3:15" },
    text: { sv: "Herren Kristus ska ni hålla helig i era hjärtan. Var ständigt beredda att svara var och en som ber er förklara det hopp ni har.", en: "But sanctify the Lord God in your hearts, and always be ready to give a defense to everyone who asks you a reason for the hope that is in you, with meekness and fear", zo: "Na lungsim sung uh ah Khris zahtak bawl unla, amah Topa-in nei un. Noteʼ lametna thu a hong dong a om khak leh hoihtakin a gen thei dingin kiging tawntung unla, ahi zongin lungnemna le zahtakna lim tawh gen un." },
  },
  {
    id: "1pe-5-10",
    ref: { sv: "Första Petrusbrevet 5:10", en: "1 Peter 5:10", zo: "1 Peter 5:10" },
    text: { sv: "Efter en liten tids lidande ska all nåds Gud, som har kallat er till sin eviga härlighet i Kristus, upprätta, stödja, styrka och befästa er.", en: "But may the God of all grace, who called us to His eternal glory by Christ Jesus, after you have suffered a while, perfect, establish, strengthen, and settle you.", zo: "Tawl khat na thuak khit uh ciangin, Khris tawh na kipawlna hangun tawntung minthanna a ngah dingin note a hong sam, hehpihna kicingin a nei Pasian in note a cingtaakin hong bawl dinga, kipna, thahatna, bulkip kician hong pia ding hi." },
  },
  {
    id: "2pe-3-9",
    ref: { sv: "Andra Petrusbrevet 3:9", en: "2 Peter 3:9", zo: "2 Peter 3:9" },
    text: { sv: "Herren dröjer inte med att uppfylla sitt löfte, så som en del menar. Nej, han har tålamod med er, eftersom han inte vill att någon ska gå förlorad utan att alla ska få tid att omvända sig.", en: "The Lord is not slack concerning His promise, as some count slackness, but is longsuffering toward us, not willing that any should perish but that all should come to repentance.", zo: "Mi pawl khatteʼ ngaihsut bangin Topa in a kamciamna a hong tungsak hak hi zenzen lo hi. Note khat beek in siatna na thuakkhak ding uh deih loin na vekpi-un na kisik ding uh deih ahih manin hong pai nai lohna pen note hong khualna hizaw hi." },
  },
  {
    id: "1jn-4-7",
    ref: { sv: "Första Johannesbrevet 4:7", en: "1 John 4:7", zo: "1 John 4:7" },
    text: { sv: "Mina älskade, låt oss älska varandra, för kärleken kommer från Gud. Var och en som älskar är född av Gud och känner Gud.", en: "Beloved, let us love one another, for love is of God; and everyone who loves is born of God and knows God.", zo: "Ka it lawmte aw, Pasian pen itna hong pian khiatna bulpi ahih manin eite khatlekhat ki-it ni. Itna a nei mi peuhmah, Pasianʼ tate hi a, Pasian a thei uh hi." },
  },
  {
    id: "1jn-4-19",
    ref: { sv: "Första Johannesbrevet 4:19", en: "1 John 4:19", zo: "1 John 4:19" },
    text: { sv: "Vi älskar därför att han först har älskat oss.", en: "We love Him because He first loved us.", zo: "Pasian in eite hong it masa ahih manin eite in itna i nei thei hi." },
  },
  {
    id: "jud-1-24",
    ref: { sv: "Judas brev 1:24", en: "Jude 1:24", zo: "Jude 1:24" },
    text: { sv: "Han som har makt att bevara er från fall och föra fram er fläckfria och jublande inför sin härlighet –", en: "Now to Him who is able to keep you from stumbling, And to present you faultless Before the presence of His glory with exceeding joy", zo: "Ama minthanna mai ah paubaanna om het loin lungdam takin a hong paipih theih nadingin note na puk khak nading panun a hong kem," },
  },
  {
    id: "rev-1-8",
    ref: { sv: "Uppenbarelseboken 1:8", en: "Revelation 1:8", zo: "Revelation 1:8" },
    text: { sv: "Jag är A och O, säger Herren Gud, han som är och som var och som kommer, den Allsmäktige.", en: "“I am the Alpha and the Omega, the Beginning and the End,” says the Lord, “who is and who was and who is to come, the Almighty.”", zo: "A beisa hun, tuhun le mailam hunah zong a om tawntung ding a Vanglian Topa Pasian in, “Kei pen na khempeuh a Kipatna le a Tawpna ka hi hi,” a ci hi." },
  },
  {
    id: "rev-21-4",
    ref: { sv: "Uppenbarelseboken 21:4", en: "Revelation 21:4", zo: "Revelation 21:4" },
    text: { sv: "Och han ska torka alla tårar från deras ögon. Döden ska inte finnas mer, och ingen sorg och ingen gråt och ingen plåga, för det som förr var är borta.\"", en: "And God will wipe away every tear from their eyes; there shall be no more death, nor sorrow, nor crying. There shall be no more pain, for the former things have passed away.”", zo: "Amauteʼ mit panin khitui khempeuh nulsak ding hi. Thu lui sate maimang khinta ahih manin sihna, dahna le na sa a kahna cihte om nawn lo ding hi,” a ci hi." },
  },
  {
    id: "rev-22-13",
    ref: { sv: "Uppenbarelseboken 22:13", en: "Revelation 22:13", zo: "Revelation 22:13" },
    text: { sv: "Jag är A och O, den förste och den siste, begynnelsen och änden.", en: "I am the Alpha and the Omega, the Beginning and the End, the First and the Last.”", zo: "Kei pen a masa le a nunung, a kipatna le a tawpna a cihnopna ahi Alfa le Omega ka hi hi,” a hong ci hi." },
  },
]

// Hitta versens text/referens på valt språk utifrån lagrat id
// (faller tillbaka på lagrad text för äldre sessioner).
export function localizeVerse(participant, lang) {
  const verse = verses.find((v) => v.id === participant?.verse_ref)
  if (!verse) return { text: participant?.verse_text ?? '', ref: participant?.verse_ref ?? '' }
  const raw = verse.text[lang] ?? verse.text.sv
  // Some translations include their own quote marks; the UI adds its own.
  return { text: raw.replace(/^[“”"']+/, '').replace(/[“”"']+$/, ''), ref: verse.ref[lang] ?? verse.ref.sv }
}
