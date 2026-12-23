/**
 * The Wind in the Willows (1908) — Verified Canon Library & World Reference Data
 * Standalone-ready classic script (works on web servers, GitHub Pages, and local file:// folders).
 */
(function (global) {
    'use strict';

    const CHAPTERS = [
        {
            num: 1, roman: 'I', title: 'The River Bank', season: 'spring', seasonLabel: 'Spring',
            location: "The River Bank & Ratty's Blue-and-White Skiff", landmark: 'riverbank',
            companions: ['Mole', 'Ratty', 'Otter'], extractKey: 'A', songKey: null,
            summary: 'Mole abandons spring-cleaning, meets Ratty, learns the magic of "messing about in boats," meets Otter and Badger briefly, and capsizes the boat out of eagerness.',
            roleplayOpening: 'Spring air rushes across the meadow as you step down to the chuckling River Thames. Across the water, a dark little hole in the bank frames the bright eyes and neat whiskers of the Water Rat, while a small blue-and-white painted boat bobs gently against the landing-stage with a plump wicker hamper waiting beside it.'
        },
        {
            num: 2, roman: 'II', title: 'The Open Road', season: 'summer', seasonLabel: 'Early Summer',
            location: 'Toad Hall Stable-Yard & The Dusty High Road', landmark: 'open_meadows',
            companions: ['Mole', 'Ratty', 'Toad'], extractKey: 'D', songKey: 'ducks',
            summary: "Mole and Ratty visit Toad Hall; Toad sweeps them off in a canary-colored gypsy caravan until a roaring motor-car wrecks it in a ditch, igniting Toad's automobile obsession.",
            roleplayOpening: 'Early summer sunlight gilds the mellow-red brick of Toad Hall. Beside the coach-house gleams a brand-new gipsy caravan painted canary-yellow with green and red wheels, and Mr. Toad—flourishing a huge map—insists the open road and the dusty highway await you at once.'
        },
        {
            num: 3, roman: 'III', title: 'The Wild Wood', season: 'winter', seasonLabel: 'Winter',
            location: 'Snowbound Paths of the Wild Wood', landmark: 'wild_wood',
            companions: ['Mole', 'Ratty'], extractKey: 'H', songKey: null,
            summary: "Mole ventures alone into the eerie Wild Wood hoping to meet Badger, gets lost in the snow, is rescued by Ratty, and they stumble upon Badger's buried door-scraper.",
            roleplayOpening: 'Dusk settles swiftly beneath the gnarled winter beeches of the Wild Wood. Soft snow begins to drift over twisted roots and dark hollows, where tiny sharp whistling sounds ripple from behind the tree-trunks—and somewhere beneath the snowdrifts lies a solid iron door-scraper.'
        },
        {
            num: 4, roman: 'IV', title: 'Mr. Badger', season: 'winter', seasonLabel: 'Winter',
            location: "Mr. Badger's Red-Brick Underground Kitchen", landmark: 'badger_stronghold',
            companions: ['Badger', 'Mole', 'Ratty'], extractKey: 'E', songKey: null,
            summary: "Warm sanctuary in Badger's vast underground kitchen atop ancient Roman ruins; Badger vows to reform Toad come spring.",
            roleplayOpening: "A great wood fire crackles behind the bright steel bars of Mr. Badger's vast red-brick kitchen, warming rows of scrubbed elm settles and hanging hams. Badger, in his long dressing-gown and slippers, pours steaming cocoa while snow sighs softly against the ancient roots overhead."
        },
        {
            num: 5, roman: 'V', title: 'Dulce Domum', season: 'winter', seasonLabel: 'December Winter',
            location: 'Mole End Underground Parlor', landmark: 'mole_end',
            companions: ['Mole', 'Ratty'], extractKey: 'F', songKey: 'carol',
            summary: 'Walking home in snow, Mole catches the aching scent of Mole End; Ratty kindly insists they return, lighting the hearth and welcoming caroling field-mice.',
            roleplayOpening: 'Frost sparkles along the lane in the December twilight when a sudden, unmistakable waft of hearth-earth and home tugs at the heart. Just beyond the hawthorn hedge waits the little forecourt of Mole End, its whitewashed statuettes dusted with snow and a brass lantern ready to be lit inside.'
        },
        {
            num: 6, roman: 'VI', title: 'Mr. Toad', season: 'summer', seasonLabel: 'Early Summer',
            location: "Mr. Toad's Bedroom at Toad Hall", landmark: 'toad_hall',
            companions: ['Toad', 'Badger', 'Ratty', 'Mole'], extractKey: 'I', songKey: null,
            summary: 'Badger, Ratty, and Mole lock Toad in his bedroom to cure his motor-mania; Toad feigns illness, escapes, steals a motor-car, and is sentenced to twenty years in prison.',
            roleplayOpening: "The bright early-summer morning streams into Mr. Toad's stately bedroom, where Toad sits tucked suspiciously high under the eiderdown groaning in a theatrical whisper. Badger has left strict orders not to let him out of sight—yet Toad's eyes dart craftily toward the tied bedsheets and the open window."
        },
        {
            num: 7, roman: 'VII', title: 'The Piper at the Gates of Dawn', season: 'summer', seasonLabel: 'Midsummer Night',
            location: 'Moonlit Weir Island on the Upper Thames', landmark: 'riverbank',
            companions: ['Ratty', 'Mole', 'Otter'], extractKey: 'G', songKey: 'reed',
            summary: "Ratty and Mole row to search for Otter's lost son Portly, hearing unearthly reed-pipes and beholding the Friend and Helper (Pan), who grants gentle forgetfulness so the memory will not ache.",
            roleplayOpening: 'A hushed midsummer moon rides low above the silver-pale Thames as the skiff glides past willow-draped bends in search of little Portly. Faint on the cool pre-dawn air drifts an unearthly thread of reed-music—so clear, so ancient, and so tender that the very water seems to hold its breath.'
        },
        {
            num: 8, roman: 'VIII', title: "Toad's Adventures", season: 'summer', seasonLabel: 'Summer',
            location: 'Castle Keep Dungeon & The Country Railway', landmark: 'open_meadows',
            companions: ['Toad'], extractKey: 'J', songKey: null,
            summary: "Aided by the compassionate gaoler's daughter, Toad escapes dressed as a washerwoman, flees by locomotive with a sympathetic engine-driver, and dodges pursuers.",
            roleplayOpening: "In the cool stone quiet of the grim Castle Keep, the iron bolt scrapes softly and the kind-hearted gaoler's daughter slips through with a steaming cup of tea—and a folded cotton print gown, apron, and rusty black bonnet tucked beneath her arm."
        },
        {
            num: 9, roman: 'IX', title: 'Wayfarers All', season: 'autumn', seasonLabel: 'Late Summer / Autumn',
            location: 'Sun-Warmed Meadow Fence Above the River', landmark: 'riverbank',
            companions: ['Ratty', 'Mole'], extractKey: 'K', songKey: null,
            summary: 'In restless autumn, Ratty meets the Sea Rat, whose tales of southern seas nearly bewitch him away from the River until Mole gently anchors him back to verse and home.',
            roleplayOpening: 'Swallows wheel in restless flocks across the amber September sky, and the fields lie shorn and golden. Seated against the dusty lane bank is a lean, bronze-furred seafaring Rat with gold ear-rings and a blue canvas bundle, speaking softly of sunlit southern harbors and salt wind.'
        },
        {
            num: 10, roman: 'X', title: 'The Further Adventures of Toad', season: 'summer', seasonLabel: 'Summer',
            location: 'The Canal Towpath & Sunlit Country Lane', landmark: 'open_meadows',
            companions: ['Toad', 'Ratty'], extractKey: 'L', songKey: 'toad_conceited',
            summary: "Toad quarrels with a barge-woman, steals her horse, sells it to a gypsy, gets a lift from the very motor-car he once stole, crashes it into a pond, and reaches Ratty's bank.",
            roleplayOpening: 'Sunlight shimmers along the placid canal towpath where a stout barge-horse plods beside a brightly painted narrowboat. Down the lane struts a very damp, remarkably self-satisfied Toad in a crumpled cotton print gown, humming a conceited little tune under his breath.'
        },
        {
            num: 11, roman: 'XI', title: '"Like Summer Tempests Came His Tears"', season: 'autumn', seasonLabel: 'Summer / Autumn',
            location: "Ratty's Parlor by the Riverbank", landmark: 'riverbank',
            companions: ['Ratty', 'Badger', 'Mole', 'Toad'], extractKey: 'M', songKey: null,
            summary: "Ratty breaks the news that stoats, ferrets, and weasels have seized Toad Hall; Badger reveals a secret underground passage leading straight to the butler's pantry.",
            roleplayOpening: "Rain taps lightly on Ratty's parlor window as grave news settles over the hearth: stoats, ferrets, and weasels have occupied Toad Hall and post armed sentries at every gate. Mr. Badger taps his walking-stick calmly on the floorboards and lowers his voice to speak of an old secret passage beneath the riverbank."
        },
        {
            num: 12, roman: 'XII', title: 'The Return of Ulysses', season: 'autumn', seasonLabel: 'Autumn',
            location: 'The Secret Passage & Banquet Hall of Toad Hall', landmark: 'toad_hall',
            companions: ['Badger', 'Ratty', 'Mole', 'Toad'], extractKey: 'N', songKey: 'toad_last',
            summary: "Armed with cudgels and cutlasses, Badger, Ratty, Mole, and Toad storm the Wild Wooders' banquet, reclaim Toad Hall, and Toad—truly humbled at last—holds a quiet, gracious feast.",
            roleplayOpening: "Lanterns hooded and ash cudgels gripped tight, Badger, Ratty, Mole, and Toad creep single-file through the damp earthy tunnel beneath Toad Hall. Just beyond the wooden pantry door rises the raucous clinking of glasses and the Chief Weasel's boasting birthday speech."
        }
    ];

    const EXTRACTS = {
        A: {
            key: 'A', chapter: 1, title: 'Spring-Cleaning & Emergence', chapterLabel: 'Chapter I: The River Bank',
            keywords: ['spring', 'cleaning', 'whitewash', 'mole', 'bother', 'tunnel', 'emergence', 'chap1', 'chapter 1'],
            plate: 'mole_end',
            text: `The Mole had been working very hard all the morning, spring-cleaning his little home. First with brooms, then with dusters; then on ladders and steps and chairs, with a brush and a pail of whitewash; till he had dust in his throat and eyes, and splashes of whitewash all over his black fur, and an aching back and weary arms. Spring was moving in the air above and in the earth below and around him, penetrating even his dark and lowly little house with its spirit of divine discontent and longing. It was small wonder, then, that he suddenly flung down his brush on the floor, said “Bother!” and “O blow!” and also “Hang spring-cleaning!” and bolted out of the house without even waiting to put on his coat. Something up above was calling him imperiously, and he made for the steep little tunnel which answered in his case to the gravelled carriage-drive owned by animals whose residences are nearer to the sun and air.`
        },
        B: {
            key: 'B', chapter: 1, title: 'Simply Messing About in Boats', chapterLabel: 'Chapter I: The River Bank',
            keywords: ['boats', 'messing', 'ratty', 'rat', 'sculling', 'row', 'skiff'],
            plate: 'riverbank',
            text: `“Believe me, my young friend, there is *nothing*—absolute nothing—half so much worth doing as simply messing about in boats. Simply messing,” he went on dreamily: “messing—about—in—boats; messing——”\n\n“Look ahead, Rat!” cried the Mole suddenly.\n\nIt was too late. The boat struck the bank full tilt. The dreamer, the joyous oarsman, lay on his back at the bottom of the boat, his heels in the air.\n\n“—about in boats—or *with* boats,” the Rat went on composedly, picking himself up with a pleasant laugh. “In or out of ’em, it doesn’t matter. Nothing seems really to matter, that’s the charm of it. Whether you get away, or whether you don’t; whether you arrive at your destination or whether you reach somewhere else, or whether you never get anywhere at all, you’re always busy, and you never do anything in particular; and when you’ve done it there’s always something else to do, and you can do it if you like, but you’d much better not.”`
        },
        C: {
            key: 'C', chapter: 1, title: 'The Voice of the River', chapterLabel: 'Chapter I: The River Bank',
            keywords: ['river', 'voice', 'water', 'sinuous', 'sparkle', 'chatter', 'bubble'],
            plate: 'riverbank',
            text: `Never in his life had he seen a river before—this sleek, sinuous, full-bodied animal, chasing and chuckling, gripping things with a gurgle and leaving them with a laugh, to fling itself on fresh playmates that shook themselves free, and were caught and held again. All was a-shake and a-shiver—glints and gleams and sparkles, rustle and swirl, chatter and bubble. The Mole was bewitched, entranced, fascinated.`
        },
        D: {
            key: 'D', chapter: 2, title: "Toad's Awakening to the Motor-Car", chapterLabel: 'Chapter II: The Open Road',
            keywords: ['toad', 'motor', 'car', 'poop', 'road', 'caravan', 'chap2', 'chapter 2'],
            plate: 'open_meadows',
            text: `“Glorious, stirring sight!” murmured Toad, never offering to move. “The poetry of motion! The *real* way to travel! The *only* way to travel! Here to-day—in next week to-morrow! Villages skipped, towns and cities jumped—always somebody else’s horizon! O bliss! O poop-poop! O my! O my!”`
        },
        E: {
            key: 'E', chapter: 4, title: 'Badger on the Wild Wood', chapterLabel: 'Chapter IV: Mr. Badger',
            keywords: ['badger', 'wild wood', 'roman', 'city', 'enduring', 'patient', 'chap4', 'chapter 4'],
            plate: 'badger_stronghold',
            text: `“People come—they stay for a while, they flourish, they build—and they go. It is their way. But we remain. There were badgers here, I’ve been told, long before that same city ever came to be. And now there are badgers here again. We are an enduring lot, and we may move out for a time, but we wait, and are patient, and back we come. And so it will ever be.”`
        },
        F: {
            key: 'F', chapter: 5, title: "Dulce Domum / Home's Quiet Call", chapterLabel: 'Chapter V: Dulce Domum',
            keywords: ['dulce', 'domum', 'home', 'mole end', 'scent', 'winter', 'chap5', 'chapter 5'],
            plate: 'mole_end',
            text: `Home! That was what they meant, those caressing appeals, those soft touches wafted through the air, those invisible little hands pulling and tugging, all one way! Why, it must be quite close by him at that moment, his old home that he had hurriedly forsaken and never sought again, that day when he first found the river! And now it was sending out its scouts and its messengers to capture him and bring him in.`
        },
        G: {
            key: 'G', chapter: 7, title: 'The Piper at the Gates of Dawn', chapterLabel: 'Chapter VII: The Piper at the Gates of Dawn',
            keywords: ['piper', 'pan', 'dawn', 'gates', 'afraid', 'portly', 'worship', 'chap7', 'chapter 7'],
            plate: 'riverbank',
            text: `“Rat!” he found breath to whisper, shaking. “Are you afraid?”\n\n“Afraid?” murmured the Rat, his eyes shining with unutterable love. “Afraid! Of *Him?* O, never, never! And yet—and yet—O, Mole, I am afraid!”\n\nThen the two animals, crouching to the earth, bowed their heads and did worship.`
        },
        H: {
            key: 'H', chapter: 3, title: 'Dusk, Whistling & The Buried Scraper', chapterLabel: 'Chapter III: The Wild Wood',
            isStudyReading: true,
            keywords: ['wild wood', 'snow', 'whistling', 'scraper', 'lost', 'chap3', 'chapter 3'],
            plate: 'wild_wood',
            text: `In Chapter III, Kenneth Grahame shifts the novel's bright riverside daylight into eerie woodland suspense. Determined to meet the reclusive Mr. Badger on a still winter afternoon, Mole slips away while Ratty dozes by the fire and steps beneath the dense canopy of the Wild Wood. At first the crooked stumps and tangled roots feel playful, yet as twilight closes in, the forest seems to draw tight around him: unseen watchers peer from dark hollows, sharp little whistles ripple from tree to tree, and soft pattering footsteps echo through the gathering chill.\n\nJust as terror overwhelms Mole inside a hollow beech-tree, loyal Ratty arrives through the falling snow with stout cudgel and pistols in his belt. Together they trudge through knee-deep drifts that erase every landmark—until Mole trips painfully over something hard and iron beneath the snow. Scraping away the white crust, they uncover a clean brass-trimmed door-scraper, a woven door-mat, and finally a solid green door bearing a bright brass plate engraved simply: **MR. BADGER**.`
        },
        I: {
            key: 'I', chapter: 6, title: 'The Bedroom Guard & Twenty Years', chapterLabel: 'Chapter VI: Mr. Toad',
            isStudyReading: true,
            keywords: ['bedroom', 'guard', 'prison', 'magistrate', 'motor', 'chap6', 'chapter 6'],
            plate: 'toad_hall',
            text: `With summer returning in full glory, Badger marches to Ratty's cottage and announces that the hour has come to cure Toad of his reckless motor-car craze once and for all. Finding Toad strutting in motoring goggles and gauntlets beside a gleaming new vehicle, the three friends strip away his finery, lock him firmly inside his handsome upstairs bedroom, and keep rotating watch—certain that quiet reflection will bring him to his senses.\n\nYet Toad's vanity proves as slippery as ever. Left alone with tender-hearted Ratty, Toad feigns a sudden, pitiful collapse and begs for a doctor and a lawyer. The instant Ratty hurries downstairs for help, Toad leaps briskly from the counterpane, knots his bedsheets into a rope, climbs out the window, and strolls straight to the Red Lion Inn—where the unmistakable throb of an unattended motor-car undoes every promise he ever made, landing him before the stern country magistrate with a staggering twenty-year sentence.`
        },
        J: {
            key: 'J', chapter: 8, title: 'The Washerwoman & The Country Engine', chapterLabel: "Chapter VIII: Toad's Adventures",
            isStudyReading: true,
            keywords: ['dungeon', 'gaoler', 'washerwoman', 'train', 'locomotive', 'chap8', 'chapter 8'],
            plate: 'open_meadows',
            text: `Cast into the remotest stone dungeon of the medieval Castle Keep, Toad initially sinks into theatrical despair, refusing his meals until the warm-hearted gaoler's daughter takes pity on the wretched little creature. Winning her sympathy with tales of Toad Hall—and a generous purse of gold—Toad agrees to an ingenious exchange with her aunt, the castle washerwoman: a cotton print gown, stout apron, shawl, and rusty black bonnet in return for an unassuming escape right past the unsuspecting sentries.\n\nOnce outside the massive gates, Toad's relief turns swiftly to panic when he realizes his pockets and money were left behind in his waistcoat. Reaching the country railway station just as a steam train prepares to depart, he throws himself upon the mercy of a bluff, good-humored engine-driver who hides the breathless "washerwoman" on the footplate—racing through the moonlit shires ahead of a pursuing locomotive packed with waving constables until Toad leaps safely into a shadowy wood.`
        },
        K: {
            key: 'K', chapter: 9, title: 'Autumn Restlessness & The Sea Rat', chapterLabel: 'Chapter IX: Wayfarers All',
            isStudyReading: true,
            keywords: ['sea rat', 'wayfarers', 'autumn', 'swallows', 'south', 'chap9', 'chapter 9'],
            plate: 'riverbank',
            text: `Chapter IX stands alongside "The Piper at the Gates of Dawn" as one of Grahame's most lyrical meditations on longing and belonging. As late summer ripens into amber autumn, swallows gather along the wires and field-mice bundle their stores, awakening a strange, aching restlessness in Ratty that he cannot name. Along a sun-baked lane he encounters a lean, bronze-furred seafaring Rat wearing gold ear-rings and carrying a blue canvas satchel.\n\nSeated beside the dusty hedge, the Wayfarer paints intoxicating visions of bright southern harbors, olive groves, painted fishing smacks, and whitewashed quays where life flows to the rhythm of salt tides. So completely does the spell take hold that Ratty returns home in a trance and begins packing a knapsack to abandon the Thames forever—until Mole gently bars the doorway, wrestles the enchantment down with quiet devotion, and lays pen, ink, and clean writing-paper before his friend until Ratty's own riverbank verse breaks the spell.`
        },
        L: {
            key: 'L', chapter: 10, title: 'Barge-Woman, Gypsy & Horse-Pond', chapterLabel: 'Chapter X: The Further Adventures of Toad',
            isStudyReading: true,
            keywords: ['barge', 'canal', 'gypsy', 'stew', 'horse', 'pond', 'chap10', 'chapter 10'],
            plate: 'open_meadows',
            text: `Waking cold-toed inside a hollow tree, Toad sets out along a placid canal towpath and strikes up a bargain with a formidable narrowboat barge-woman for a ride—and a plate of steaming bacon—in exchange for doing her washing. When Toad's clumsiness with soapsuds exposes his boastful disguise, the furious barge-woman pitches him headlong into the canal; retaliating in high dudgeon, Toad unhooks her stout barge-horse and gallops clumsily across the countryside.\n\nStarving by midday, Toad trades the horse to a shrewd, pipe-smoking gypsy for six shillings and a rich bowl of roadside stew, then struts down the high road singing conceited ballads of his own greatness. Fate delivers one final comic twist: the passing motor-car that offers the "poor washerwoman" a lift turns out to be the very vehicle Toad stole weeks earlier. Unable to resist seizing the wheel, Toad races wildly through the lanes, splashes straight into a horse-pond, and flees cross-country until he tumbles breathless into the Thames beside Ratty's door.`
        },
        M: {
            key: 'M', chapter: 11, title: 'Bitter News & The Secret Passage', chapterLabel: 'Chapter XI: "Like Summer Tempests Came His Tears"',
            isStudyReading: true,
            keywords: ['tempests', 'stoats', 'weasels', 'passage', 'pantry', 'chap11', 'chapter 11'],
            plate: 'riverbank',
            text: `Hauled dripping and weed-streaked out of the river by Ratty's neat brown paw, Toad dries off in fresh clothes and immediately launches into loud, self-congratulatory tales of his escapes—until Ratty gently puts down his toast and delivers the devastating truth. During Toad's long absence, the scheming stoats, ferrets, and weasels of the Wild Wood marched down in the dead of night, evicted Badger and Mole from the house, and seized Toad Hall as their own noisy garrison.\n\nRefusing to believe his grand estate could truly be barred against him, Toad rows indignantly to the lawn only to have a stoat sentry drop a large stone straight through his skiff. Chastened and weeping like a summer tempest, Toad returns to Ratty's parlor where Badger and Mole arrive with a daring plan: Mole has already bluffed the nervous Wild Wood sentries in Toad's old washerwoman bonnet, and Badger reveals an ancient, forgotten underground tunnel known only to Toad's late father—leading directly from the riverbank up into the butler's pantry of Toad Hall.`
        },
        N: {
            key: 'N', chapter: 12, title: 'The Pantry Raid & The Humbled Hero', chapterLabel: 'Chapter XII: The Return of Ulysses',
            isStudyReading: true,
            keywords: ['ulysses', 'banquet', 'cudgel', 'battle', 'humble', 'chap12', 'chapter 12'],
            plate: 'toad_hall',
            text: `As dusk deepens over the river, Ratty outfits the four companions in earnest adventure gear—belts, cutlasses, ash cudgels, lanterns, and flasks—before Badger leads them silently single-file along the earthy secret passage beneath Toad Hall. Pausing beneath the floorboards while the Chief Weasel rises inside the banquet hall to boast over Toad's own silver and wine, Badger flings open the pantry door and the four friends burst into the dining room with a roar that sends stoats, ferrets, and weasels tumbling through windows in comic rout.\n\nIn the quiet morning after victory, Badger insists upon one final trial harder than any battle: a grand celebratory banquet at which Toad must neither boast nor sing his own praises. After locking himself alone in his bedroom for one last triumphant private song to the chairs, Toad descends the stairs genuinely altered—gracious, attentive, and generous to every friend—bringing Kenneth Grahame's pastoral classic to a warm and enduring close.`
        }
    };

    const SONGS = {
        ducks: {
            key: 'ducks', title: "Ducks' Ditty", chapter: 2, chapterLabel: "Chapter II — Ratty's Riverbank Song",
            intro: 'Ratty pauses by the whispering rushes, taps his oars lightly against the gunwale, and recites his favorite riverside verse:',
            plate: 'riverbank',
            lyrics: `All along the backwater,\nThrough the rushes tall,\nDucks are a-dabbling,\nUp tails all!\nDucks’ tails, drakes’ tails,\nYellow feet a-quiver,\nYellow bills all out of sight\nBusy in the river!\n\nSlushy green undergrowth\nWhere the roach swim—\nHere we keep our larder,\nCool and full and dim.\n\nEveryone for what he likes!\n*We* like to be\nHeads down, tails up,\nDabbling free!\n\nHigh in the blue above\nSwifts whirl and call—\n*We* are down a-dabbling\nUptails all!`
        },
        carol: {
            key: 'carol', title: 'Carol of the Field-Mice', chapter: 5, chapterLabel: 'Chapter V: Dulce Domum — Full 5 Stanzas',
            intro: 'Out in the snowy forecourt of Mole End, eight or ten little field-mice hold up their red woollen comforters and horn-lantern, lifting their clear voices into the frosty December night:',
            plate: 'mole_end',
            lyrics: `Villagers all, this frosty tide,\nLet your doors swing open wide,\nThough wind may follow, and snow beside,\nYet draw us in by your fire to bide;\n    Joy shall be yours in the morning!\n\nHere we stand in the cold and the sleet,\nBlowing fingers and stamping feet,\nCome from far away you to greet—\nYou by the fire and we in the street—\n    Bidding you joy in the morning!\n\nFor ere one half of the night was gone,\nSudden a star has led us on,\nRaining bliss and benison—\nBliss to-morrow and more anon,\n    Joy for every morning!\n\nGoodman Joseph toiled through the snow—\nSaw the star o’er a stable low;\nMary she might not further go—\nWelcome thatch, and litter below!\n    Joy was hers in the morning!\n\nAnd then they heard the angels tell\n“Who were the first to cry *Nowell?*\nAnimals all, as it befell,\nIn the stable where they did dwell!\n    Joy shall be theirs in the morning!”`
        },
        reed: {
            key: 'reed', title: 'The Reed-Song of Pan', chapter: 7, chapterLabel: 'Chapter VII: The Piper at the Gates of Dawn',
            intro: 'As the golden light breaks over the silent weir island, the Wind moves softly through the river-reeds and whispers the gentle song of forgetfulness:',
            plate: 'riverbank',
            lyrics: `*Lest the awe should dwell—*\n*And turn your frolic to fret—*\n*You shall look on my power at the helping hour—*\n*But then you shall forget!*\n\n*Lest limbs be reddened and rent—*\n*I spring the trap that is set—*\n*As I loose the snare you may glimpse me there—*\n*For surely you shall forget!*\n\n*Helper and healer, I cheer—*\n*Small waifs in the woodland wet—*\n*Strays I find in it, wounds I bind in it—*\n*Bidding them all forget!*`
        },
        toad_conceited: {
            key: 'toad_conceited', title: "Toad's Conceited Song", chapter: 10, chapterLabel: 'Chapter X — Full 5 Stanzas',
            intro: 'Strutting briskly down the dusty country lane with his chest puffed out, Mr. Toad clears his throat and bursts into the proudest ballad ever composed on the Riverbank:',
            plate: 'open_meadows',
            lyrics: `The world has held great Heroes,\n    As history-books have showed;\nBut never a name to go down to fame\n    Compared with that of Toad!\n\nThe clever men at Oxford\n    Know all that there is to be knowed.\nBut they none of them know one half as much\n    As intelligent Mr. Toad!\n\nThe animals sat in the Ark and cried,\n    Their tears in torrents flowed.\nWho was it said, ‘There’s land ahead?’\n    Encouraging Mr. Toad!\n\nThe army all saluted\n    As they marched along the road.\nWas it the King? Or Kitchener?\n    No. It was Mr. Toad.\n\nThe Queen and her Ladies-in-waiting\n    Sat at the window and sewed.\nShe cried, ‘Look! who’s that *handsome* man?’\n    They answered, ‘Mr. Toad.’`
        },
        toad_motor: {
            key: 'toad_motor', title: "Toad's Motor-Car Verse", chapter: 10, chapterLabel: 'Chapter X — After the Horse-Pond',
            intro: 'Dripping with duckweed after steering his stolen motor-car straight into a country horse-pond, Mr. Toad pauses only long enough to celebrate his own ingenuity:',
            plate: 'open_meadows',
            lyrics: `The motor-car went Poop-poop-poop,\n    As it raced along the road.\nWho was it steered it into a pond?\n    Ingenious Mr. Toad!`
        },
        toad_last: {
            key: 'toad_last', title: "Toad's Last Little Song", chapter: 12, chapterLabel: 'Chapter XII: The Return of Ulysses — Full 4 Stanzas',
            intro: 'Alone in his bedroom before the great banquet—having promised Badger he will not sing at table—Mr. Toad locks the door, mounts a chair, and sings one final glorious song to the empty air:',
            plate: 'toad_hall',
            lyrics: `The Toad—came—home!\nThere was panic in the parlours and howling in the halls,\nThere was crying in the cow-sheds and shrieking in the stalls,\nWhen the Toad—came—home!\n\nWhen the Toad—came—home!\nThere was smashing in of window and crashing in of door,\nThere was chivvying of weasels that fainted on the floor,\nWhen the Toad—came—home!\n\nBang! go the drums!\nThe trumpeters are tooting and the soldiers are saluting,\nAnd the cannon they are shooting and the motor-cars are hooting,\nAs the—Hero—comes!\n\nShout—Hoo-ray!\nAnd let each one of the crowd try and shout it very loud,\nIn honour of an animal of whom you’re justly proud,\nFor it’s Toad’s—great—day!`
        }
    };

    const ADVENTURE_CHAPTERS = [
        {
            chapter: 1,
            title: 'The River Bank & The First Skiff',
            objective: 'Meet Ratty by the waterside and prepare the wicker luncheon basket',
            setpiece: 'The Capsizing Lesson — learning to scull with Ratty and resisting overconfidence to build Rivercraft (and stabilizing an undercut willow bend in Regenerative mode).',
            landmark: 'riverbank'
        },
        {
            chapter: 2,
            title: 'The Open Road & Toad Hall',
            objective: 'Visit Toad Hall, counsel Toad on his reckless fads, and take a guard shift',
            setpiece: 'The High Road & Toad\'s Bedroom Guard — surviving the canary caravan wreck and roaring motor-car, then watching Toad\'s bedroom when he feigns illness. (Hidden midsummer side-quest: "The Piper at the Gates of Dawn" — moonlit search for Otter\'s lost son Portly if warmth with Ratty is high.)',
            landmark: 'toad_hall'
        },
        {
            chapter: 3,
            title: 'The Wild Wood in the Snow',
            objective: "Brave the winter snow and watchful eyes of the Wild Wood to find Badger's door",
            setpiece: "The Buried Door-Scraper & Dulce Domum — surviving the whistling Wild Wood shadows, uncovering Badger's buried scraper/door-mat in the snow, and following Mole's aching scent-trail home to welcome caroling field-mice.",
            landmark: 'wild_wood'
        },
        {
            chapter: 4,
            title: "Sanctuary at Badger's Hearth",
            objective: "Confer in Badger's warm kitchen, gather intelligence on Toad Hall, and ready the tunnel",
            setpiece: "The Council & Mole's Washerwoman Bluff — planning Toad's rescue and the reclamation of Toad Hall, bluffing nervous stoat sentries, and inspecting Badger's secret underground river passage.",
            landmark: 'badger_stronghold'
        },
        {
            chapter: 5,
            title: 'The Battle for Toad Hall',
            objective: 'Infiltrate Toad Hall through the secret passage and restore peace to the Riverbank',
            setpiece: "The Butler's Pantry Raid — navigating the damp tunnel while keeping shivering Toad quiet, bursting into the Chief Weasel's banquet, and guiding Toad's final choice of humility at his feast.",
            landmark: 'toad_hall'
        }
    ];

    const LANDMARKS = {
        'mole_end': { name: 'Mole End', subtitle: "Moley's underground burrow & root cellar", defaultDiscovered: true },
        'riverbank': { name: "Ratty's Boathouse", subtitle: 'Riverside cottage with landing jetty', defaultDiscovered: true },
        'wild_wood': { name: 'The Wild Wood', subtitle: 'Gnarled beech forest & winter snows', defaultDiscovered: false },
        'badger_stronghold': { name: "Badger's Hearth", subtitle: 'Ancient Roman sunken fortress', defaultDiscovered: false },
        'toad_hall': { name: 'Toad Hall', subtitle: 'Grand Elizabethan stately manor', defaultDiscovered: false },
        'open_meadows': { name: 'The Open Meadows', subtitle: 'High road & sunlit countryside lanes', defaultDiscovered: false }
    };

    const TOAD_MANIA_TIERS = ['Calm', 'Restless', 'Reckless', 'Runaway Disaster'];
    const WILD_WOOD_TIERS = ['Hushed', 'Whispering', 'Bold', 'Encroaching'];
    const LAW_HEAT_TIERS = ['Respectable', 'Talk of the Towpath', 'Constables Watching', 'Wanted / Castle Keep Lockup'];
    const THAMES_WEATHER_TABLE = [
        'Bright Breeze',
        'Golden Meadow Sun',
        'Drifting Weir Fog',
        'Sudden River Squall',
        'Swollen Current',
        'Hushed Enchantment'
    ];
    const VALID_APTITUDE_TIERS = ['Green', 'Handy', 'Seasoned'];
    const ENDING_LABELS = {
        ulysses: 'The True Return of Ulysses (Classic Triumph)',
        quiet_riverbank: 'The Quiet Riverbank (Bittersweet Victory)',
        stewards_thames: "The Steward's Thames (Regenerative Triumph)",
        cold_burrow: 'The Cold Burrow (Loneliness Lose-State)'
    };

    const SEASONAL_LONGPLAY_EVENTS = {
        spring: [
            {
                id: 'spring_regatta',
                title: 'The Willow-Bend Skiff Regatta',
                companions: ['Ratty', 'Otter', 'Toad'],
                summary: 'Flags flutter along the backwater as Ratty and Otter prepare a friendly spring sculling race—while Toad unveils an alarming, brass-trimmed "unsinkable" racing craft.',
                regenHook: 'After the race, Ratty wants help weaving fresh living willow spiling along the undercut bank.'
            },
            {
                id: 'spring_housecleaning',
                title: 'Spring Cleaning & The Cowslip Picnic',
                companions: ['Mole', 'Ratty'],
                summary: 'Mole finishes whitewashing Mole End and invites his friends to a celebratory spring luncheon hamper among the new water-lilies and meadowsweet.',
                regenHook: 'Mole shares heirloom meadow seeds to re-sow the grazed embankment.'
            }
        ],
        summer: [
            {
                id: 'summer_portly_dawn',
                title: "Otter & Little Portly's Dawn Search",
                companions: ['Otter', 'Ratty', 'Mole'],
                summary: 'On a warm midsummer twilight, Otter waits anxiously at the ford for his missing little son Portly, drawing Ratty and Mole upstream by moonlight toward the mysterious weir.',
                regenHook: 'Clearer side-channels and reed-beds help guide the search safely through the backwater.'
            },
            {
                id: 'summer_wayfarer',
                title: 'The Sea-Rat & The Dusty High Road',
                companions: ['Ratty', 'Toad'],
                summary: 'A bronze-earringed Sea-Rat stops by the bridge with salt-wind tales of southern harbours, stirring Ratty’s wanderlust while Toad plans a grand midsummer lawn-fete at Toad Hall.',
                regenHook: 'A dry summer spell tests the river levels, prompting Badger and Ratty to check the shaded feeder brooks.'
            }
        ],
        autumn: [
            {
                id: 'autumn_harvest_truce',
                title: 'The Autumn Harvest Supper & Wild Wood Truce',
                companions: ['Badger', 'Mole', 'Otter'],
                summary: 'Swallows gather on the telegraph wires as Badger oversees the autumn pantry-stocking, blackberry wine pressing, and a tense parley with borderland hedgehogs and rabbits.',
                regenHook: 'Badger leads rotational hazel coppicing and leaf-mould gathering before the first frost.'
            },
            {
                id: 'autumn_lantern_fog',
                title: 'The Mist Over the Backwater',
                companions: ['Ratty', 'Badger'],
                summary: 'Silver autumn mists curl across the weir; strange lantern-signals blink near the old ferry landing, whispering of either mischievous stoats or Toad’s latest secret purchase.',
                regenHook: 'Checking the reed-bed bio-filters in the autumn mist reveals tracks of a returning kingfisher.'
            }
        ],
        winter: [
            {
                id: 'winter_carolers',
                title: 'Caroling by Lantern-Light at Mole End',
                companions: ['Mole', 'Ratty', 'Badger'],
                summary: 'Frost silvers the hedgerows and the little field-mice rehearse their five-stanza carol outside Mole End, longing for mulled ale, toasted sardines, and hearthside tales.',
                regenHook: 'Mole tests cozy moss-and-wool burrow insulation and shares saved charcoal and dried herbs.'
            },
            {
                id: 'winter_hearth_council',
                title: 'The Snowbound Council at Badger’s Hearth',
                companions: ['Badger', 'Toad', 'Mole', 'Ratty'],
                summary: 'Heavy drifts blanket the Wild Wood; all five friends gather in Badger’s ancient Roman brick kitchen to trade stories of past adventures, mend grievances, and keep Toad out of winter trouble.',
                regenHook: 'By the fireside, the companions sketch next spring’s willow-planting map on parchment.'
            }
        ]
    };

    const MICRO_LOCATIONS = [
        {
            id: 'ratty_boathouse',
            landmark: 'riverbank',
            name: "Ratty's Boathouse & Landing-Stage",
            sensory: 'tarred timber, linseed oil, varnished sculls, trailing purple loosestrife, and the gentle slap of ripples against the blue-and-white skiff',
            typicalNpcs: ['Ratty', 'Otter', 'Little Portly'],
            hook: 'A half-finished riverbank verse sits beside a freshly packed wicker hamper and a tin of brass polish.'
        },
        {
            id: 'willow_backwater',
            landmark: 'riverbank',
            name: 'The Backwater & Duck-Rushes',
            sensory: 'cool dim shade under weeping osiers, darting roach, yellow duck-bills dabbling upside-down, and silver dragonflies',
            typicalNpcs: ['Ratty', 'Otter', 'Old Mr. Rabbit'],
            hook: 'A bobbing drift-bottle or tangled fishing-line hints at mischief upstream.'
        },
        {
            id: 'weir_pool',
            landmark: 'riverbank',
            name: 'The Weir Pool & Moonlit Island',
            sensory: 'thunderous white foam tumbling over mossy timber sills, cool mist, meadowsweet, and hushed silver reeds',
            typicalNpcs: ['Otter', 'Little Portly', 'Ratty'],
            hook: 'In still twilight, faint reed-music seems to shimmer just beyond the mist.'
        },
        {
            id: 'mole_end_parlor',
            landmark: 'mole_end',
            name: 'Mole End Parlor & Forecourt',
            sensory: 'whitewashed plaster statuettes (Garibaldi and Queen Victoria), brass candlesticks, toasted sardines, and cozy earthy warmth',
            typicalNpcs: ['Mole', 'The Field-Mice Carolers', 'Ratty'],
            hook: 'A neighbourly knock at the gravel forecourt brings news, carols, or a borrowed lantern.'
        },
        {
            id: 'beech_hollow',
            landmark: 'wild_wood',
            name: 'The Gnarled Beech Hollow',
            sensory: 'knotted roots like crooked fingers, damp leaf-mould or crisp snowdrifts, sharp little whistles, and peering eyes in dark tree-holes',
            typicalNpcs: ['Chief Weasel', 'Badger'],
            hook: 'Fresh stoat tracks circle an old boundary stone marked with Roman chisel-lines.'
        },
        {
            id: 'stoat_outpost',
            landmark: 'wild_wood',
            name: 'The Ferret-Warren & Border Clearing',
            sensory: 'woodsmoke from a hasty campfire, overturned hampers, brass buttons won at dice, and nervous rustling in the brambles',
            typicalNpcs: ['Chief Weasel', 'Old Mr. Rabbit'],
            hook: 'Two argumentative ferrets are quarrelling over a stolen parcel stamped with Toad Hall wax.'
        },
        {
            id: 'roman_causeway',
            landmark: 'wild_wood',
            name: 'The Buried Roman Causeway',
            sensory: 'moss-velvet flagstones half-swallowed by roots, ancient carved kerb-stones, and hushed deep-wood echoes',
            typicalNpcs: ['Badger', 'Billy & Tommy Hedgehogs'],
            hook: 'Badger knows every hidden vent and shortcut linking the old city ruins to the river.'
        },
        {
            id: 'badger_kitchen',
            landmark: 'badger_stronghold',
            name: "Mr. Badger's Red-Brick Kitchen & Vaults",
            sensory: 'roaring hearth behind bright steel fire-bars, scrubbed elm settles, hanging hams, dried herbs, and steaming cocoa mugs',
            typicalNpcs: ['Badger', 'Billy & Tommy Hedgehogs', 'Mole'],
            hook: 'Rolled county maps on the oak table trace old passages beneath the estate.'
        },
        {
            id: 'toad_coach_house',
            landmark: 'toad_hall',
            name: 'Toad Hall Coach-House & Boathouse',
            sensory: 'smell of brass polish, varnish, petrol-cans, leather driving gauntlets, and discarded rowing trophies',
            typicalNpcs: ['Toad', 'Old Mr. Rabbit'],
            hook: 'Beneath a canvas dust-sheet hides Toad\'s latest reckless contraption or half-painted scheme.'
        },
        {
            id: 'toad_pantry_banquet',
            landmark: 'toad_hall',
            name: "The Butler's Pantry & Great Banquet Hall",
            sensory: 'polished silver salvers, oak panelling, clinking crystal decanters, portrait-lined walls, and the secret cellar trapdoor',
            typicalNpcs: ['Toad', 'Chief Weasel', 'Badger'],
            hook: 'Voices echo through the oak wainscot—either a grand feast in preparation or Wild Wooders plotting.'
        },
        {
            id: 'red_lion_high_road',
            landmark: 'open_meadows',
            name: 'The Red Lion Inn & Dusty High Road',
            sensory: 'chalk-white summer dust, flowering hawthorn hedges, carriage-bells, warm coaching-yard ale, and distant motor-horns',
            typicalNpcs: ['The Shrewd Gypsy', 'The Sea Rat', 'Toad'],
            hook: 'Country gossips by the horse-trough trade tales of speeding motor-cars and curious travellers.'
        },
        {
            id: 'canal_lock_railway',
            landmark: 'open_meadows',
            name: 'The Canal Towpath, Lock-Gate & Country Railway',
            sensory: 'painted narrowboats, coal-smoke curling from a puffing locomotive, clanking lock-paddles, and broad-backed barge-horses',
            typicalNpcs: ['The Stout Barge-Woman', 'The Sympathetic Engine-Driver', "The Gaoler's Daughter"],
            hook: 'A steaming kettle on a narrowboat cabin or a waiting siding whistle invites an unexpected detour.'
        }
    ];

    const MINOR_NPCS = [
        {
            name: 'Chief Weasel',
            home: 'wild_wood',
            role: 'Sly ringleader of the Wild Wood stoats and ferrets',
            voice: 'Smooth, theatrical, mocking politeness that turns cowardly the moment Badger\'s cudgel appears.',
            hook: 'Loves grand stolen banquets, boasting speeches, and testing whether the Riverbankers are watching.'
        },
        {
            name: 'The Sea Rat',
            home: 'riverbank',
            role: 'Lean, bronze-furred seafaring wayfarer with gold ear-rings',
            voice: 'Mesmerizing, salt-wind cadence filled with sunlit southern harbours, olives, sails, and distant tides.',
            hook: 'Stirs Ratty\'s autumn wanderlust whenever he rests by a bridge or meadow fence.'
        },
        {
            name: 'Little Portly',
            home: 'riverbank',
            role: "Otter's bold, curious young son",
            voice: 'Bright, tumbling questions and fearless riverbank curiosity.',
            hook: 'Forever chasing minnows or wandering a bend farther upstream than Otter expects.'
        },
        {
            name: "The Gaoler's Daughter",
            home: 'open_meadows',
            role: 'Warm-hearted, clever young woman at the Castle Keep',
            voice: 'Sensible, gently teasing, fond of animals and utterly unimpressed by pompous magistrates.',
            hook: 'Brings hot tea, crisp buttered toast, and practical disguise plans when trouble lands in Lockup.'
        },
        {
            name: 'The Sympathetic Engine-Driver',
            home: 'open_meadows',
            role: 'Soot-streaked, good-humoured country railway driver',
            voice: 'Hearty, bluff, briskly practical with a soft spot for a desperate runaway.',
            hook: 'Knows every branch-line siding and rural constable patrol between the Castle and the Thames.'
        },
        {
            name: 'The Stout Barge-Woman',
            home: 'open_meadows',
            role: 'Formidable narrowboat captain along the canal towpath',
            voice: 'Booming, forthright, fiercely proud of her barge-horse and spotless brasswork.',
            hook: 'Rewards honest help with hot stew, but tosses boasters straight into the canal.'
        },
        {
            name: 'The Shrewd Gypsy',
            home: 'open_meadows',
            role: 'Pipe-smoking roadside camp trader with a fragrant iron stew-pot',
            voice: 'Calm, observant, dryly amused, bargaining with sharp eyes and warm hospitality.',
            hook: 'Trades in horses, roadside news, herbal remedies, and bowls of rich rabbit-and-onion stew.'
        },
        {
            name: 'Billy & Tommy Hedgehogs',
            home: 'badger_stronghold',
            role: 'Two round, polite young hedgehogs who often lose their way in winter snow',
            voice: 'Shy, earnest, thrilled by plates of porridge and ham in Badger\'s warm kitchen.',
            hook: 'Notice small woodland clues—fallen snow-traps, loose gate-latches, and overheard weasel whispers.'
        },
        {
            name: 'Old Mr. Rabbit',
            home: 'open_meadows',
            role: 'Fussy, law-abiding meadow neighbour and self-appointed lane toll-collector',
            voice: 'Tutting, bustling, forever checking his pocket-watch and quoting parish bylaws.',
            hook: 'Spreads towpath gossip fast and warns when rural constables or stray motor-cars are about.'
        },
        {
            name: 'The Field-Mice Carolers',
            home: 'mole_end',
            role: 'A cheerful troupe of eight to ten lantern-bearing field-mice in red woollen comforters',
            voice: 'Clear, piping unison with earnest pride in their five-stanza winter carol.',
            hook: 'Gather outside warm burrows on frosty nights, happy to trade neighbourhood news for mulled ale and sardines.'
        }
    ];

    const ENCOUNTER_SEEDS = {
        spring: [
            { id: 'sp_bottle', landmark: 'riverbank', title: 'The Sealed River-Bottle', prompt: 'A green glass bottle corked with red wax drifts into Ratty\'s willow-bend carrying a damp map drawn in Toad\'s unmistakable sprawling ink.' },
            { id: 'sp_toll', landmark: 'open_meadows', title: "Old Mr. Rabbit's Toll-Gate Dispute", prompt: 'Old Mr. Rabbit has erected a tiny painted toll-bar across the cowslip lane to fine speeding caravans—and Toad is loudly refusing to pay sixpence.' },
            { id: 'sp_boat_build', landmark: 'riverbank', title: 'The Unsinkable Clockwork Skiff', prompt: 'Toad unveils a rattling brass-plated punt down at the boathouse that threatens to soak every picnicker between the weir and the bridge.' },
            { id: 'sp_hedge_tidy', landmark: 'mole_end', title: 'A Spring-Cleaning Discovery', prompt: 'While airing out Mole End\'s root-cellar, Mole uncovers a tarnished silver badge bearing the old crest of Toad Hall\'s former steward.' }
        ],
        summer: [
            { id: 'su_barge_race', landmark: 'open_meadows', title: 'Trouble at the Canal Lock', prompt: 'The Stout Barge-Woman\'s narrowboat is wedged at the lock-gate while a nervous barge-horse refuses to budge past a pile of Toad\'s discarded motoring goggles.' },
            { id: 'su_gypsy_stew', landmark: 'open_meadows', title: 'Campfire by the Hawthorn Hedge', prompt: 'The fragrant smoke of the Shrewd Gypsy\'s iron stew-pot drifts across the twilight meadow alongside word of a suspiciously cheap canary-yellow trap for sale.' },
            { id: 'su_portly_dare', landmark: 'riverbank', title: "Portly's Forbidden Weir-Pool Crossing", prompt: 'Little Portly slips away from Otter\'s watchful eye to investigate glowing water-lilies near the roaring weir, calling for a calm, nimble rescue.' },
            { id: 'su_garden_fete', landmark: 'toad_hall', title: "Toad's Midsummer Lawn Fete", prompt: 'Paper lanterns hang across Toad Hall\'s riverside terrace, yet a band of disguised stoats has slipped into the lemonade tent.' }
        ],
        autumn: [
            { id: 'au_searat_map', landmark: 'riverbank', title: 'Tales of the Southern Harbours', prompt: 'The bronze-earringed Sea Rat rests against the warm orchard wall, spinning salt-wind stories that leave Ratty staring dreamily south toward the sea.' },
            { id: 'au_roman_stone', landmark: 'wild_wood', title: 'The Uncovered Roman Milestone', prompt: 'Heavy autumn rains wash away leaf-mould along the Wild Wood causeway, revealing an ancient vaulted drain leading toward the riverbank.' },
            { id: 'au_cider_theft', landmark: 'badger_stronghold', title: 'Missing Blackberry Cordial', prompt: 'Three stoneware jugs from Badger\'s autumn larder vanish overnight, leaving a trail of muddy ferret prints and a single brass waistcoat button.' },
            { id: 'au_mist_ferry', landmark: 'riverbank', title: 'Lanterns in the Weir Fog', prompt: 'Thick silver fog rolls across the backwater; an unscheduled punting lantern glides silently past the reeds with muffled chuckling aboard.' }
        ],
        winter: [
            { id: 'wi_lost_hedgehogs', landmark: 'wild_wood', title: 'Lost Hedgehogs in the Drift', prompt: 'Billy and Tommy Hedgehogs lose the footpath in a sudden squall near the Beech Hollow and need guiding safely to Badger\'s warm kitchen.' },
            { id: 'wi_carol_rehearsal', landmark: 'mole_end', title: 'The Frosted Horn-Lantern', prompt: 'The Field-Mice Carolers arrive at Mole End shivering and hoarse after a stoat prank blew out their lantern and hid their sheet-music.' },
            { id: 'wi_frozen_lock', landmark: 'open_meadows', title: 'The Iced-In Narrowboat', prompt: 'A hard frost locks the canal narrowboat fast in thin ice; the Stout Barge-Woman welcomes brave hands with hot cocoa and warm timber wedges.' },
            { id: 'wi_hearth_riddle', landmark: 'badger_stronghold', title: "Badger's Old Estate Ledger", prompt: 'Snowed in by the red-brick fire, Badger produces an antique estate ledger revealing a forgotten secret alcove inside Toad Hall.' }
        ]
    };

    function getLoreContextForScene(opts) {
        const cfg = opts || {};
        const season = ['spring', 'summer', 'autumn', 'winter'].includes(String(cfg.season || '').toLowerCase())
            ? String(cfg.season).toLowerCase()
            : 'spring';
        const locLower = String(cfg.location || '').toLowerCase();
        const msgLower = String(cfg.userMessage || '').toLowerCase();
        const landmarkKey = String(cfg.landmarkKey || 'riverbank').toLowerCase();
        const combinedQuery = `${locLower} ${msgLower}`;

        // Pick 1-2 best matching micro-locations for current landmark or keywords
        const scoredLocations = MICRO_LOCATIONS.map(ml => {
            let score = ml.landmark === landmarkKey ? 3 : 0;
            const nameTokens = ml.name.toLowerCase().split(/[^a-z]+/).filter(w => w.length >= 4);
            for (const tok of nameTokens) {
                if (combinedQuery.includes(tok)) score += 4;
            }
            return { ml, score };
        }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

        const pickedLocations = (scoredLocations.length > 0 ? scoredLocations : MICRO_LOCATIONS.slice(0, 2).map(ml => ({ ml })))
            .slice(0, 2)
            .map(x => x.ml);

        // Pick 2-3 relevant named minor NPCs
        const scoredNpcs = MINOR_NPCS.map(npc => {
            let score = npc.home === landmarkKey ? 2 : 0;
            const npcLower = npc.name.toLowerCase();
            if (combinedQuery.includes(npcLower) || npcLower.split(/\s+/).some(w => w.length >= 4 && combinedQuery.includes(w))) {
                score += 6;
            }
            if (pickedLocations.some(ml => (ml.typicalNpcs || []).includes(npc.name))) {
                score += 3;
            }
            return { npc, score };
        }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

        const pickedNpcs = scoredNpcs.slice(0, 3).map(x => x.npc);

        // Pick 1-2 fresh encounter seeds for the active season (preferring current landmark)
        const seasonSeeds = ENCOUNTER_SEEDS[season] || ENCOUNTER_SEEDS.spring;
        const turnOffset = Math.max(0, Number(cfg.turnCount || 0));
        const landmarkMatches = seasonSeeds.filter(s => s.landmark === landmarkKey);
        const others = seasonSeeds.filter(s => s.landmark !== landmarkKey);
        const orderedSeeds = [...landmarkMatches, ...others];
        const primarySeed = orderedSeeds[turnOffset % orderedSeeds.length];
        const secondarySeed = orderedSeeds.length > 1 ? orderedSeeds[(turnOffset + 1) % orderedSeeds.length] : null;
        const pickedSeeds = [primarySeed, secondarySeed].filter(Boolean);

        const lines = [];
        if (pickedLocations.length > 0) {
            lines.push('Nearby 1908 Micro-Locations & Sensory Anchors:');
            pickedLocations.forEach(ml => {
                lines.push(`• ${ml.name}: ${ml.sensory}. (${ml.hook})`);
            });
        }
        if (pickedNpcs.length > 0) {
            lines.push('Named 1908 Minor Folk Who May Appear Organically:');
            pickedNpcs.forEach(npc => {
                lines.push(`• ${npc.name} (${npc.role}): ${npc.voice} Hook: ${npc.hook}`);
            });
        }
        if (pickedSeeds.length > 0) {
            lines.push(`Fresh ${season.charAt(0).toUpperCase() + season.slice(1)} Encounter Seeds (weave lightly only if scene needs fresh momentum):`);
            pickedSeeds.forEach(s => {
                lines.push(`• ${s.title}: ${s.prompt}`);
            });
        }

        return lines.length > 0 ? `[LORE BIBLE CONTEXT FOR THIS SCENE]\n${lines.join('\n')}` : '';
    }

    const exported = {
        CHAPTERS,
        EXTRACTS,
        SONGS,
        ADVENTURE_CHAPTERS,
        LANDMARKS,
        TOAD_MANIA_TIERS,
        WILD_WOOD_TIERS,
        LAW_HEAT_TIERS,
        THAMES_WEATHER_TABLE,
        VALID_APTITUDE_TIERS,
        ENDING_LABELS,
        SEASONAL_LONGPLAY_EVENTS,
        MICRO_LOCATIONS,
        MINOR_NPCS,
        ENCOUNTER_SEEDS,
        getLoreContextForScene
    };

    global.WILLOWS_CANON = exported;
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = exported;
    }
})(typeof window !== 'undefined' ? window : globalThis);
