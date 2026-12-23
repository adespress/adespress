/**
 * The Wind in the Willows (1908) — Offline Preset Adventures, Visits, Essays, Sample Stories & AI Upgrade Copy
 * Standalone-ready classic script (works on web servers, GitHub Pages, local file://, and Node unit tests).
 */
(function (global) {
    'use strict';

    function detectChoiceIndex(userMessage, keywordGroups) {
        const raw = String(userMessage || '').trim();
        const lower = raw.toLowerCase();
        const leadingNum = raw.match(/^\s*([1-5])(?:[\.\)\:\s]|$)/);
        if (leadingNum) {
            const idx = parseInt(leadingNum[1], 10) - 1;
            if (idx >= 0 && idx < 5) return idx;
        }
        if (Array.isArray(keywordGroups)) {
            for (let i = 0; i < keywordGroups.length; i++) {
                const words = keywordGroups[i] || [];
                if (words.some(w => lower.includes(w))) return i;
            }
        }
        return -1;
    }

    // ==========================================
    // 1. MULTI-TURN INTERACTIVE CHARACTER VISITS (Turns 2 & 3 after initial greeting)
    // ==========================================
    const OFFLINE_VISIT_ARCS = {
        'visit-badger': {
            companion: 'Badger',
            plateKey: 'badger_stronghold',
            keywordGroups: [
                ['shelter', 'fire', 'evening', 'kitchen', 'hearth', 'warm', 'tea', 'cocoa'],
                ['tree', 'water', 'wild wood', 'ancient', 'roman', 'roots', 'faring'],
                ['crumpet', 'parcel', 'news', 'riverbank', 'gift', 'toad', 'ratty']
            ],
            turn2: [
                {
                    location: "Mr. Badger's Red-Brick Kitchen",
                    plateKey: 'badger_stronghold',
                    discovered: ['wild_wood', 'badger_stronghold'],
                    rapportBoost: { Badger: { trust: 1, warmth: 1, sentiment: 'Warm & Welcoming' } },
                    itemGranted: 'Mug of Spiced Blackberry Cordial',
                    markdown: `### Beside Badger's Great Red-Brick Hearth\n\n**SCENE:** Indoor — Mr. Badger's red-brick underground kitchen — First-person eye-level across the scrubbed elm table as Mr. Badger sets down two steaming pewter mugs beside the roaring hearth.\n\n"Come right in, come right in—shut the draught behind you," rumbles Mr. Badger, ushering you down the low brick passage into the grand, glowing cavern of his kitchen. A stout wood fire roars behind bright steel bars, casting warm amber light across hanging hams, dried meadow herbs, and polished copper kettles. Badger pours two generous mugs of spiced blackberry cordial, slides one across the scrubbed elm table, and settles heavily into his high-backed armchair.\n\n"The wind's got a sharp edge out by the beeches tonight," he murmurs, eyeing you kindly over his spectacles. "Tell me—what brings you through the Wild Wood at this hour?"\n\n**Your Options:**\n1. Ask Mr. Badger to tell you about the ancient Roman ruins beneath his floorboards\n2. Share your concern about Mr. Toad's latest reckless plans down at Toad Hall\n3. Warm your paws by the fire and ask Badger's advice on reading the woods safely`
                },
                {
                    location: "Mr. Badger's Ancient Study & Vaults",
                    plateKey: 'badger_stronghold',
                    discovered: ['wild_wood', 'badger_stronghold'],
                    rapportBoost: { Badger: { trust: 1, warmth: 1, sentiment: 'Respectful' } },
                    itemGranted: 'Charcoal Sketch of the Hidden Wood-Paths',
                    markdown: `### Roots, Springs & Deep Memory\n\n**SCENE:** Indoor — Mr. Badger's vaulted study — First-person eye-level beside an oak worktable spread with rolled county maps as Mr. Badger points with his pipe-stem at a charcoal boundary chart.\n\nBadger's eyes brighten at the question, and he leads you past the kitchen hearth into a quiet brick vault lined with old county maps and pressed beech-leaves. "A sensible question—rare enough these days," he grunts approvingly, unrolling a charcoal chart upon the oak table. "The beeches are holding firm, though the winter springs ran high after the rains. Folk above ground think a wood is only timber, when half its real life lies down here in the cool clay and the old Roman drains."\n\nHe taps a small bundle of folded sketches and slides one into your hand. "Take this chart of the dry footpaths. Stick to the high gravel ridge when the dusk whistles start."\n\n**Your Options:**\n1. Ask Mr. Badger how the stoats and weasels have been behaving near the border\n2. Inquire about his favorite quiet season in the Wild Wood\n3. Thank him warmly and offer to help mend the fallen willow branches by the brook`
                },
                {
                    location: "Mr. Badger's Red-Brick Kitchen",
                    plateKey: 'badger_stronghold',
                    discovered: ['wild_wood', 'badger_stronghold'],
                    rapportBoost: { Badger: { trust: 1, warmth: 2, sentiment: 'Delighted' } },
                    itemGranted: "Badger's Brass Pocket-Lantern",
                    markdown: `### Crumpets & News of the Riverbank\n\n**SCENE:** Indoor — Mr. Badger's red-brick kitchen — First-person eye-level across the warm hearth table where toasted crumpets steam on a blue stoneware plate beside Badger's teapot.\n\nAt the sight of the warm parcel of crumpets, Mr. Badger's gruff frown melts instantly into a broad, unmistakable smile. "Well now! That's proper manners—just the sort of sensible thoughtfulness I expect from good Riverbank folk," he declares, setting a blue stoneware plate down on the fender to keep them crisp while the kettle sings.\n\nBetween generous bites of buttered crumpet, Badger listens closely to every scrap of Riverbank gossip—nodding gravely at word of Ratty's skiff, chuckling fondly at Mole's spring-cleaning, and thumping the table with one heavy paw whenever Mr. Toad's name comes up.\n\n**Your Options:**\n1. Ask Mr. Badger how you can all keep Mr. Toad out of mischief this season\n2. Ask to see the secret stone passage Badger once spoke of to Ratty\n3. Pour a second cup of tea and listen to Badger's tales of old Riverbank winters`
                }
            ],
            turn3: {
                location: "Mr. Badger's Oak Door — Lantern-Lit Farewell",
                plateKey: 'badger_stronghold',
                rapportBoost: { Badger: { trust: 1, warmth: 1, sentiment: 'Steadfast Friend' } },
                markdown: `### A Steadfast Friend Beneath the Beeches\n\n**SCENE:** Indoor — Mr. Badger's brick vestibule — First-person eye-level as Mr. Badger holds up a warm brass lantern beside the bolted oak door, nodding with quiet approval.\n\nMr. Badger leans back in his elm armchair and lets the quiet crackle of the logs fill the room before answering. "You've got a good head on your shoulders, my friend—and a steady heart too, which matters far more when the snow blows sideways or Toad starts talking about motor-cars. Whatever trouble brews between the Wild Wood and Toad Hall, remember that my latch is never barred to honest friends."\n\nHe walks you back to the heavy oak door and trims the wick of a stout brass lantern so the footpath home shines bright beneath the roots. *"Come back whenever you wish for a deeper council,"* Badger rumbles with a warm nod. *"There is plenty more to plan before the season turns."*`
            }
        },

        'visit-ratty': {
            companion: 'Ratty',
            plateKey: 'riverbank',
            keywordGroups: [
                ['row', 'boat', 'skiff', 'willow', 'reaches', 'river'],
                ['reed', 'vole', 'health', 'whisper', 'water', 'current'],
                ['parlor', 'inside', 'tea', 'poetry', 'verse', 'cottage']
            ],
            turn2: [
                {
                    location: "Ratty's Blue-and-White Skiff on the Thames",
                    plateKey: 'riverbank',
                    discovered: ['riverbank', 'open_meadows'],
                    rapportBoost: { Ratty: { trust: 1, warmth: 1, sentiment: 'Jolly & Spirited' } },
                    itemGranted: 'Wicker Hamper Cup of Ginger Beer',
                    markdown: `### Drifting Beneath the Weeping Willows\n\n**SCENE:** Outdoor — Water-level view from the stern cushions of Ratty's painted blue-and-white skiff as Water Rat pulls smoothly on wooden sculls under trailing green willows.\n\n"Splendid idea! There is nothing—absolutely nothing—half so much worth doing on a morning like this!" cries Ratty, handing you down into the cushioned stern before untying the painter with a practiced flick. A single crisp stroke of the sculls glides the blue-and-white skiff out into the sunlit current, where trailing willow-tips brush the gunwale and turquoise dragonflies dart above the purple loosestrife.\n\nRatty rests on his oars in a quiet backwater where yellow duck-bills bob upside-down among the rushes. "Listen to that chuckling eddy," he says softly, uncorking a cool stoneware bottle of ginger beer. "Every bend of the river has its own song if you stop hurrying long enough to hear it."\n\n**Your Options:**\n1. Ask Ratty to recite a verse of his favorite riverbank poetry\n2. Offer to take a turn at the sculls and test your Rivercraft\n3. Ask whether Otter or Mole have been spotted upstream today`
                },
                {
                    location: "The Whispering Reed-Bed & Backwater",
                    plateKey: 'riverbank',
                    discovered: ['riverbank'],
                    rapportBoost: { Ratty: { trust: 1, warmth: 1, sentiment: 'Thoughtful & Warm' } },
                    itemGranted: 'Hand-Drawn Backwater Sounding Chart',
                    markdown: `### What the Reeds Are Whispering\n\n**SCENE:** Outdoor — Ratty's wooden landing-stage beside the whispering reeds — First-person eye-level as Water Rat kneels on the jetty pointing out clean ripples and darting minnows.\n\nRatty sets down his coil of hempen rope and kneels at the edge of the jetty, dipping one neat paw into the clear, cool current. "The river's in fine spirits today, though she's been talking loudly since the upper weir opened," he murmurs, nodding toward a bright clump of meadowsweet and swaying bulrushes. "Old Otter passed by at dawn and said the trout are rising nicely below the mill—provided nobody lets Mr. Toad launch another rattling contraption into the shallows."\n\nHe pulls a folded square of oiled parchment from his tweed pocket and hands it over. "Here—I sketched all the quiet eddies and shaded willow bends on this sounding chart. Good company always deserves a proper map."\n\n**Your Options:**\n1. Ask Ratty how the willow roots keep the riverbank strong against floods\n2. Suggest rowing up toward the weir pool to greet Otter and little Portly\n3. Step indoors for a pot of tea and hear Ratty's newest river verses`
                },
                {
                    location: "Ratty's Cozy Riverside Parlor",
                    plateKey: 'riverbank',
                    discovered: ['riverbank'],
                    rapportBoost: { Ratty: { trust: 1, warmth: 2, sentiment: 'Warm & Poetic' } },
                    itemGranted: "Ratty's Signed Riverbank Notebook Page",
                    markdown: `### Tea & Ink in Ratty's Parlor\n\n**SCENE:** Indoor — Ratty's cozy riverside parlor — First-person eye-level across a low wooden table with a blue teapot, buttered toast, and an ink-stained verse notebook as Water Rat pours tea.\n\n"Right this way—mind the spare boat-hook in the hall!" laughs Ratty, swinging open the painted door to his sunlit riverside parlor. Oars and brass lanterns hang neatly along the panelled walls, a small bright fire crackles on the hearth, and the window looks directly out over the sparkling Thames.\n\nIn minutes a blue porcelain teapot is steaming beside a plate of warm buttered toast and potted shrimp. Ratty taps an ink-stained verse book with a shy grin. "I've been wrestling with a rhyme for *water-lilies* all morning—perhaps a fresh pair of ears by the fireside is just what the poem needs!"\n\n**Your Options:**\n1. Help Ratty finish his riverbank poem with a cheerful rhyme\n2. Ask Ratty about the unforgettable day he first met Mole\n3. Invite Ratty to pack the wicker hamper for a longer afternoon expedition`
                }
            ],
            turn3: {
                location: "Ratty's Landing-Stage in Golden Light",
                plateKey: 'riverbank',
                rapportBoost: { Ratty: { trust: 1, warmth: 1, sentiment: 'Kindred Spirit' } },
                markdown: `### Kindred Spirits of the River\n\n**SCENE:** Outdoor — Ratty's timber landing-stage — First-person eye-level as Water Rat ties the skiff neatly beside the reeds and waves warmly beneath the willow boughs.\n\nRatty laughs with genuine delight, tapping his paws lightly on the gunwale as the afternoon sun turns the ripples to hammered gold. "Well! I must say, you have the true Riverbank temperament—unhurried, observant, and fond of good company. Mole and I always say a day spent messing about beside the water adds a full week to one's spirits."\n\nHe stows the sculls neatly inside the boathouse and shakes your hand firmly. *"Whenever you'd like to embark on a full improvised voyage—or trade verses and news across every bend of the Thames—my skiff is always ready at the jetty!"*`
            }
        },

        'visit-moley': {
            companion: 'Mole',
            plateKey: 'mole_end',
            keywordGroups: [
                ['compliment', 'snug', 'warmth', 'tea', 'cup', 'home', 'parlor'],
                ['compost', 'winter', 'store', 'larder', 'pantry', 'garden', 'bulb'],
                ['stroll', 'twilight', 'walk', 'riverbank', 'outside', 'meadow']
            ],
            turn2: [
                {
                    location: "Mole End Underground Parlor",
                    plateKey: 'mole_end',
                    discovered: ['mole_end'],
                    rapportBoost: { Mole: { trust: 1, warmth: 2, sentiment: 'Glowing with Pride' } },
                    itemGranted: 'Warm Tin of Shortbread Biscuits',
                    markdown: `### Kettle on the Hob at Mole End\n\n**SCENE:** Indoor — Mole End underground parlor — First-person eye-level beside a glowing brick fireplace with a humming copper kettle and whitewashed plaster statuettes in wall niches as Mole serves tea.\n\nMole's black velvet whiskers quiver with quiet delight as he hurries to lift the singing copper kettle from the hob. "Oh, how kind of you to say so! It is only a humble little place compared to Toad Hall or even Ratty's fine river-view—just whitewash and honest earth—yet there is nowhere else quite so snug when the hearth is lit."\n\nHe sets out two mismatching willow-pattern teacups, a pot of clover honey, and a tin of freshly baked shortbread, gesturing fondly toward his little plaster statuettes of Garibaldi and Queen Victoria gleaming on their bracket. "Do take the armchair nearest the fender—and tell me every bit of news from up in the sunlit meadow!"\n\n**Your Options:**\n1. Ask Mole about the thrilling spring morning he flung down his whitewash brush\n2. Admire his neat larder and ask about his favorite winter supper\n3. Ask whether the caroling field-mice still stop by Mole End's forecourt`
                },
                {
                    location: "Mole End Root Cellar & Seed Shelf",
                    plateKey: 'mole_end',
                    discovered: ['mole_end'],
                    rapportBoost: { Mole: { trust: 1, warmth: 1, sentiment: 'Eager & Proud' } },
                    itemGranted: 'Packet of Heirloom Cowslip & Meadow Seeds',
                    markdown: `### Tidiness, Leaf-Mould & Stored Sunshine\n\n**SCENE:** Indoor — Mole End's neat root-cellar — First-person eye-level as Mole holds a brass candlestick beside tidy wooden shelves of seed packets, stoneware jars, and dried meadow herbs.\n\n"Oh, do come see!" cries Mole, lifting a polished brass candlestick and ushering you into his immaculately swept pantry and root-cellar. Along the plank shelves stand labeled stoneware jars of pickled walnuts, bundles of dried thyme, and small brown-paper packets of wildflower seeds gathered from the upper meadow.\n\n"Badger taught me how rich leaf-mould keeps the hedgerow roots sweet all winter," Mole explains earnestly, tucking a neat paper packet of cowslip and meadowsweet seeds into your palm. "A little care in the quiet seasons makes the spring meadow twice as bright for everyone!"\n\n**Your Options:**\n1. Promise to sow the cowslip seeds along the sunlit riverbank bend\n2. Ask Mole how he learned to navigate the Wild Wood after his first snowy adventure\n3. Return to the parlor hearth for toasted sardines and warm spiced cider`
                },
                {
                    location: "The Hawthorn Lane Above Mole End",
                    plateKey: 'mole_end',
                    discovered: ['mole_end', 'riverbank'],
                    rapportBoost: { Mole: { trust: 1, warmth: 1, sentiment: 'Cheerful & Adventurous' } },
                    itemGranted: "Mole's Brass Pocket-Comb & Ribbon",
                    markdown: `### Twilight Along the Hawthorn Lane\n\n**SCENE:** Outdoor — Sun-dappled hawthorn lane outside Mole End — First-person eye-level as Mole buttons his black velvet coat and gestures down the mossy footpath toward the gleaming River Thames.\n\nMole brightens at once, reaching for his brushed velvet coat and a stout hazel walking-stick beside the umbrella stand. "What a capital notion! A gentle turn down the lane before the dew settles will do us both a world of good."\n\nStepping out past the little gravel forecourt, the cool evening breeze carries the unmistakable scent of damp river-mint and blooming hawthorn. Mole pauses on the crest of the meadow where the silver ribbon of the Thames gleams below. "Even after all our voyages, I still feel a little thrill every time the sunlit grass opens out before me."\n\n**Your Options:**\n1. Stroll down to Ratty's landing-stage to see if his lantern is lit\n2. Pause by the hedge to listen to the thrushes and share quiet reflections\n3. Ask Mole which companion has taught him the most since spring`
                }
            ],
            turn3: {
                location: "Mole End Forecourt — Warm Farewell",
                plateKey: 'mole_end',
                rapportBoost: { Mole: { trust: 1, warmth: 1, sentiment: 'Devoted Companion' } },
                markdown: `### Dulce Domum — Home's Gentle Warmth\n\n**SCENE:** Indoor — Mole End doorway — First-person eye-level as Mole stands beneath his glowing doorway lantern holding a warm teacup, beaming with heartfelt gratitude.\n\nMole listens with shining eyes, patting the arm of his chair with quiet contentment. "You know, I used to think a creature had to choose between loving one's own cozy home and venturing out into the great green world. Ratty and Badger showed me you need both—a brave heart for the open river, and a warm hearth to welcome friends back to when dusk falls."\n\nHe walks you to the little whitewashed entrance with a freshly trimmed lantern and both paws extended in farewell. *"Please come back whenever you'd like a longer heart-to-heart—Mole End's kettle is always on the hob for you!"*`
            }
        },

        'visit-toad': {
            companion: 'Toad',
            plateKey: 'toad_hall',
            keywordGroups: [
                ['scheme', 'latest', 'magnificent', 'motor', 'car', 'caravan', 'tell'],
                ['garden', 'regenerative', 'permaculture', 'redirect', 'estate', 'pond'],
                ['ratty', 'badger', 'approve', 'contraption', 'warn', 'trouble']
            ],
            turn2: [
                {
                    location: "Toad Hall Coach-House & Courtyard",
                    plateKey: 'toad_hall',
                    discovered: ['toad_hall', 'open_meadows'],
                    rapportBoost: { Toad: { trust: 1, warmth: 2, sentiment: 'Ecstatic & Boastful' } },
                    itemGranted: "Toad's Brass Motoring Horn (Miniature)",
                    markdown: `### Inside the Grand Coach-House of Toad Hall\n\n**SCENE:** Outdoor — Cobblestone courtyard outside Toad Hall's brick coach-house — First-person eye-level as Mr. Toad sweeps a canvas sheet aside with theatrical pride in his canary waistcoat.\n\n"Aha! At last—a guest of unmistakable taste and discernment!" booms Mr. Toad, seizing you enthusiastically by the elbow and steering you across the gravel courtyard toward the mellow-brick coach-house. "Never mind those stuffy old sticks-in-the-mud down by the river—wait until you lay eyes on *Toad's Latest Masterpiece!*"\n\nWith a dramatic flourish, he whisks away a billowing canvas dust-sheet to reveal a gleaming brass-and-mahogany contraption sporting three striped awnings, a brass tea-urn bolted to the dashboard, and a colossal rubber horn. "I call it the *Toad-Mobile Touring Salon*! Wait till you hear the *Poop-poop!*—it will be heard all the way to Oxford!"\n\n**Your Options:**\n1. Gently suggest testing the brakes on the lawn before going anywhere near the high road\n2. Praise the tea-urn while steering Toad toward hosting a harmless riverside picnic instead\n3. Warn Toad that the village constable—and Mr. Badger—will spot those striped awnings a mile away`
                },
                {
                    location: "Toad Hall South Lawn & Kitchen Gardens",
                    plateKey: 'toad_hall',
                    discovered: ['toad_hall'],
                    rapportBoost: { Toad: { trust: 1, warmth: 1, sentiment: 'Intrigued & Ambitious' } },
                    itemGranted: 'Silk Ribbon of the Toad Hall Botanical Society',
                    markdown: `### The Grandest Garden in Berkshire!\n\n**SCENE:** Outdoor — Sunlit Tudor terrace overlooking Toad Hall's sweeping riverside lawns — First-person eye-level as Mr. Toad gestures grandly across the overgrown orchard with a silver-topped cane.\n\nMr. Toad blinks twice in astonishment—then his round face breaks into a dazzling, theatrical grin as the notion seizes his imagination at full gallop. "A regenerative botanical estate?! Why—*brilliant!* Utterly visionary! Think of the headlines in the county papers: *Toad the Great Steward! Finest Willow-Beds and Heirloom Orchards in All England!*"\n\nBefore you can draw breath, Toad is pacing briskly across the sunlit south lawn, waving his silver-topped cane at the lily-pond and sketching impossible terraced water-gardens in the air. "We shall plant three hundred apple trees before luncheon—no, *five* hundred! And Badger will be positively speechless!"\n\n**Your Options:**\n1. Keep Toad grounded by proposing one modest, lovely reed-bed by the boathouse first\n2. Offer to invite Mole and Ratty to help draw a sensible planting plan over tea\n3. Chuckle at Toad's grandiosity and ask how he plans to hold a spade in velvet gauntlets`
                },
                {
                    location: "Toad Hall Oak Banqueting Hall",
                    plateKey: 'toad_hall',
                    discovered: ['toad_hall'],
                    rapportBoost: { Toad: { trust: 1, warmth: 1, sentiment: 'Blustering yet Fond' } },
                    itemGranted: 'Invitation Card to Toad Hall High Tea',
                    markdown: `### "Badger? Oh, Dear Old Stick-in-the-Mud!"\n\n**SCENE:** Indoor — Toad Hall's oak-panelled banqueting hall — First-person eye-level beside a gleaming sideboard with silver salvers and portrait paintings as Mr. Toad puffs out his waistcoat.\n\nAt the mention of Ratty and Badger, Mr. Toad puffs out his cheeks indignantly, though a flicker of unmistakable fondness softens his round eyes. "Approve?! My dear fellow, great pioneers are *never* approved of in advance! Dear old Ratty thinks nothing beats a damp punt, and Badger—bless his gruff old heart—would keep me locked in my bedroom eating plain toast if he had his way!"\n\nHe lowers his voice suddenly with a comical sideways glance at the portraits of his ancestors. "Though between ourselves... Badger *does* carry a remarkably stout ash cudgel. Perhaps we might keep this particular surprise quiet until teatime, eh?"\n\n**Your Options:**\n1. Remind Toad warmly how fiercely Ratty, Mole, and Badger stood by him when it mattered\n2. Suggest inviting all three friends for a modest, humble high tea—no boasting allowed\n3. Ask Toad to sing just one quiet stanza of his famous victory song`
                }
            ],
            turn3: {
                location: "Toad Hall Marble Steps — Grand Farewell",
                plateKey: 'toad_hall',
                rapportBoost: { Toad: { trust: 1, warmth: 1, sentiment: 'Boisterous Friend' } },
                markdown: `### A Promise from the Master of Toad Hall\n\n**SCENE:** Outdoor — Carved stone front steps of Toad Hall — First-person eye-level as Mr. Toad bows with theatrical courtesy beneath the sunlit Tudor gable, tipping his checkered cap.\n\nMr. Toad pauses mid-flourish, visibly touched—and for three whole seconds remarkably humble. "You know... you talk a surprising amount of good sense, much like Moley when he puts his foot down. Very well! For *your* sake, I shall postpone any reckless racing until after tea—and I shall even ask Ratty's opinion first!"\n\nHe escorts you down the wide marble steps with a sweeping bow and presses a wax-sealed invitation card into your hand. *"Do return soon for a full unscripted adventure at Toad Hall—there is never a dull afternoon when Toad of Toad Hall is host!"*`
            }
        },

        'roleplay-visitor': {
            companion: 'Ratty',
            plateKey: 'riverbank',
            keywordGroups: [
                ['introduce', 'peaceful', 'traveler', 'another time', 'love', 'river'],
                ['pocket-watch', 'watch', 'show', 'stories', 'hearth', 'modern'],
                ['fared', 'season', 'riverbank', 'news', 'changing', 'badger', 'toad']
            ],
            turn2: [
                {
                    location: "Ratty's Lantern-Lit Riverside Parlor",
                    plateKey: 'riverbank',
                    discovered: ['riverbank'],
                    rapportBoost: { Ratty: { trust: 1, warmth: 2, sentiment: 'Enchanted & Curious' } },
                    itemGranted: 'Warm Cup of Riverbank Mint Tea',
                    markdown: `### Welcome Across the Years\n\n**SCENE:** Indoor — Ratty's lantern-lit riverside parlor — First-person eye-level across the glowing hearth as Water Rat sets down two steaming teacups and leans forward with wide, fascinated eyes.\n\nRatty lowers his brass lantern gently, his brief caution melting away at your calm tone. "Another time, you say? Well, the river itself has seen Roman barges and medieval mills pass these very reeds, so I suppose a polite traveler from tomorrow ought not to shock a sensible Water Rat too deeply! Step inside before the river-mist chills you."\n\nSoon the kettle is singing and two cups of fragrant riverbank mint tea steam between you. Ratty folds his paws eagerly upon the table. "Tell me truthfully—in this distant age of yours, do folk still know how to sit quietly beneath a willow and watch the water-lilies drift by?"\n\n**Your Options:**\n1. Reassure Ratty that people still treasure quiet rivers—and still read *The Wind in the Willows*\n2. Describe a quiet modern marvel (like pocket-sized libraries of music and books) in gentle 1908 terms\n3. Ask Ratty to introduce you to Mole and Badger before dusk falls`
                },
                {
                    location: "Ratty's Cozy Fireside Table",
                    plateKey: 'riverbank',
                    discovered: ['riverbank'],
                    rapportBoost: { Ratty: { trust: 1, warmth: 1, sentiment: 'Awestruck' } },
                    itemGranted: "Ratty's Pressed Reed Bookmark",
                    markdown: `### Ticking Brass & Quiet Wonder\n\n**SCENE:** Indoor — Ratty's cozy riverside parlor — First-person eye-level looking down at your open brass pocket-watch on the wooden table as Water Rat peers closely at the spinning gears with bright whiskers.\n\nRatty leans forward over the wooden table as you open the brass pocket-watch, tilting one ear close to its crisp, steady ticking. "Bless my soul—what neat craftsmanship! Not a hint of Toad's noisy petrol-smoke, just steady, polite little gears keeping faith with the sun."\n\nHe reaches to his narrow bookshelf, draws out a pressed river-reed bookmark, and offers it in courteous exchange. "We don't get many visitors from beyond the Wide World who arrive with gentle manners. Tell me—what sort of boats do people mess about in where you come from?"\n\n**Your Options:**\n1. Tell Ratty that wooden skiffs and quiet canoes remain just as beloved as ever\n2. Explain gently how the modern world rushes too fast, and why you longed for the Riverbank\n3. Ask Ratty what he thinks Mr. Toad would make of modern flying machines`
                },
                {
                    location: "Ratty's River-View Window Bench",
                    plateKey: 'riverbank',
                    discovered: ['riverbank', 'mole_end'],
                    rapportBoost: { Ratty: { trust: 1, warmth: 1, sentiment: 'Warm & Candid' } },
                    itemGranted: 'Hand-Sketched Map of the 1908 Thames',
                    markdown: `### Seasons Along the 1908 Thames\n\n**SCENE:** Indoor — Ratty's window bench overlooking the twilight Thames — First-person eye-level as Water Rat gestures through the paned glass toward the silver bend and willow shadows.\n\nRatty pulls up two rush-bottomed chairs beside the window where the evening Thames gleams silver between dark willow-boughs. "The Riverbank keeps its steady rhythm, thank goodness—cowslips in spring, drowsy weir-music in midsummer, and cozy firesides when the Wild Wood snows blow in. Only Mr. Toad insists on hurrying the century along with his dreadful goggles and motor-horns!"\n\nHe chuckles fondly and taps a neat map pinned beside his barometer. "Badger says every age thinks its own noise is permanent, while the river simply keeps flowing beneath the bridges. You've arrived on a wonderfully peaceful evening to see it."\n\n**Your Options:**\n1. Ask Ratty to teach you the unwritten etiquette of the Riverbank\n2. Confess gently that you came hoping to meet Mole, Badger, and Toad in person\n3. Share a quiet toast to the River and the timeless fellowship of the bank`
                }
            ],
            turn3: {
                location: "Ratty's Doorway Beneath the Stars",
                plateKey: 'riverbank',
                rapportBoost: { Ratty: { trust: 1, warmth: 1, sentiment: 'Trusted Confidant' } },
                markdown: `### A Guest of the 1908 Riverbank\n\n**SCENE:** Outdoor — Ratty's cottage doorway beside the starlit river — First-person eye-level as Water Rat holds his brass lantern warm beside the latch, smiling gently at his time-traveling guest.\n\nRatty listens in hushed wonder as the hearth embers settle into a deep crimson glow. "So the Riverbank lives on in people's hearts long after our own summers pass? Well... that may be the finest news any traveler has ever carried to my door. Mole will be moved to tears, Badger will pretend not to be pleased, and Toad will immediately demand to know whether his portrait hangs in the National Gallery!"\n\nHe lifts his lantern beside the river-door and offers a warm paw. *"Stay as long as you wish—whenever you connect Live AI, every companion on the Riverbank will remember your modern tales and react in their own 1908 voice!"*`
            }
        }
    };

    // ==========================================
    // 2. WORKING FOLLOW-UP CHOICES FOR ALL 8 LITERARY / ESSAY PROMPTS (24 CURATED RESPONSES)
    // ==========================================
    const OFFLINE_ESSAY_FOLLOWUPS = {
        'about-book': [
            {
                keywords: ['mole', 'spring', 'awakening', 'voyage', 'river'],
                plateKey: 'riverbank',
                markdown: `### Mole's Spring Awakening & First Voyage\n\nChapter I opens with one of the most exhilarating rebellions in English literature: Mole abandoning his pail of whitewash, crying *"Hang spring-cleaning!"*, and scrambling straight up into sunlit meadow grass. Kenneth Grahame frames Mole's emergence almost like a rebirth—moving from dusty subterranean routine into sensory abundance, bird-song, and the dazzling discovery of the River.\n\nMeeting Water Rat transforms Mole's solitary excursion into lifelong fellowship. Through Ratty's generous tutelage—from packing the famous overflowing wicker hamper to gently forgiving Mole when eagerness capsizes the skiff—Grahame establishes the book's central rhythm: curiosity tempered by kindness, and adventure anchored by loyalty.\n\n**Your Options:**\n1. /ww-extract B — Read Ratty's famous speech on "Simply Messing About in Boats"\n2. /ww-extract C — Read Grahame's lyrical description of "The Voice of the River"\n3. Explore Mr. Toad's motor-car mania and the battle for Toad Hall`
            },
            {
                keywords: ['toad', 'motor', 'battle', 'toad hall', 'infatuation'],
                plateKey: 'toad_hall',
                markdown: `### Mr. Toad's Motor-Mania & The Battle for Toad Hall\n\nIf Mole and Ratty embody the contemplative heart of *The Wind in the Willows*, Mr. Toad provides its irrepressible comic engine. Fickle, boastful, and gloriously theatrical, Toad cycles from punts and houseboats to a canary-yellow gypsy caravan—until a roaring, dust-clouded motor-car shatters the caravan into a ditch and ignites his consuming obsession with speed.\n\nYet Grahame refuses to treat Toad as a mere clown. Toad's reckless hubris leads to real consequences: a twenty-year prison sentence, comic escapes disguised as a washerwoman, and the occupation of ancestral Toad Hall by the stoats and weasels of the Wild Wood. Only when Badger, Ratty, and Mole risk everything to reclaim his home does Toad discover true humility—proving that friendship can redeem even the loudest ego.\n\n**Your Options:**\n1. /ww-extract D — Read Toad's ecstatic "Poop-poop!" awakening to the motor-car\n2. /ww-verse toad_conceited — Read all five stanzas of Toad's Conceited Song\n3. Discover the deeper meaning of "The Piper at the Gates of Dawn"`
            },
            {
                keywords: ['piper', 'pan', 'dawn', 'mysterious', 'meaning'],
                plateKey: 'riverbank',
                markdown: `### The Deeper Meaning of "The Piper at the Gates of Dawn"\n\nSitting quietly at the exact center of the novel (Chapter VII), *"The Piper at the Gates of Dawn"* lifts the story from pastoral comedy into hushed classical myth. Rowing by moonlight to search for Otter's missing little son Portly, Ratty and Mole follow an unearthly thread of reed-music to a silver-lit island beside the roaring weir.\n\nThere they behold the ancient Friend and Helper—the horned woodland god Pan—sheltering little Portly safely between his hooves. Crucially, Pan grants the two companions the gift of *gentle forgetfulness*, knowing that mortal memory could never bear the aching beauty of that vision without growing dissatisfied with everyday joy. It is Grahame's most sacred tribute to the hidden protective grace of the living natural world.\n\n**Your Options:**\n1. /ww-extract G — Read the hushed encounter passage from Chapter VII\n2. /ww-verse reed — Read the full "Reed-Song of Pan"\n3. /ww-chapter 7 roleplay — Step inside the moonlit weir island scene`
            }
        ],

        'book-period': [
            {
                keywords: ['toad', 'motor', 'technology', '20th', 'automobile'],
                plateKey: 'open_meadows',
                markdown: `### Mr. Toad & Early 20th-Century Technology\n\nIn 1908, the motor-car was still a startling, controversial newcomer on unpaved English country lanes. Wealthy enthusiasts thundered through quiet Berkshire villages in open touring cars, leaving pedestrians, horse-traps, and hedgerows smothered in chalk dust—sparking fierce letters in *The Times* and strict magistrate fines.\n\nThrough Toad's goggles, gauntlet gloves, and ecstatic *"Poop-poop!"*, Kenneth Grahame captures both the genuine thrill of modern speed and its blindness to local community. Unlike Ratty's boat—which moves in harmony with the current—Toad's motor-car skips villages and flattens landscapes into *"always somebody else's horizon."* It remains one of literature's wittiest satires of unchecked technological mania.\n\n**Your Options:**\n1. /ww-extract D — Read Toad's motor-car rapture verbatim\n2. Explore the contrast between the Riverbank and the Wild Wood\n3. Examine Kenneth Grahame's years at the Bank of England`
            },
            {
                keywords: ['contrast', 'riverbank', 'wild wood', 'restless', 'class'],
                plateKey: 'wild_wood',
                markdown: `### The Peaceful Riverbank vs. The Restless Wild Wood\n\nGrahame's landscape maps neatly onto Edwardian hopes and anxieties. The **Riverbank** represents civic harmony: self-reliant yet neighborly creatures who respect boundaries, share hampers, and uphold unspoken gentlemanly courtesy. Beyond the meadow fence lies the **Wild Wood**—tangled, shadowy, and unpredictable, home to watchful stoats, ferrets, and weasels who resent the comfort of the great estates.\n\nSignificantly, Mr. Badger lives right at the heart of the Wild Wood atop buried Roman ruins, reminding readers that ancient stewardship predates every human class quarrel. When the Wild Wooders invade Toad Hall, Grahame turns social unease into high-spirited mock-heroic comedy—ending not in vengeance, but in restored order and generous hospitality.\n\n**Your Options:**\n1. /ww-extract E — Read Badger's timeless speech on ancient endurance\n2. /ww-chapter 3 extract — Read our Chapter III Wild Wood literary study\n3. Examine Kenneth Grahame's career at the Bank of England`
            },
            {
                keywords: ['bank', 'england', 'berkshire', 'career', 'escape'],
                plateKey: 'riverbank',
                markdown: `### From the Bank of England to Berkshire's Riverbanks\n\nFor nearly thirty years (1879–1908), Kenneth Grahame balanced two starkly different worlds. By day he walked the marble corridors of Threadneedle Street in London, rising to become Secretary of the Bank of England—one of the highest administrative offices in Victorian and Edwardian finance. By weekend and holiday, he escaped back to the willow-fringed Thames at Cookham Dean and Pangbourne.\n\nAfter surviving a frightening encounter with an armed intruder at the Bank in 1903 and growing weary of London pressures, Grahame retired to Berkshire in June 1908—just four months before *The Wind in the Willows* appeared. Mole's cry of *"Hang spring-cleaning!"* echoes Grahame's own deep longing to trade ledgers and ink-blotted desks for sunlit water and unhurried fellowship.\n\n**Your Options:**\n1. /ww-extract A — Read Mole's joyous escape into the spring meadow\n2. /ww-verse ducks — Read Ratty's "Ducks' Ditty"\n3. Step into a live Riverbank visit with Ratty or Mole`
            }
        ],

        'grahame-works': [
            {
                keywords: ['dragon', 'reluctant', 'peace', 'poetry', 'dream days'],
                plateKey: 'open_meadows',
                markdown: `### "The Reluctant Dragon" — Wit, Peace & Poetry\n\nFirst published in *Dream Days* (1898), *"The Reluctant Dragon"* is Kenneth Grahame's sparkling comedic precursor to *The Wind in the Willows*. On the Berkshire Downs, a bookish shepherd's son discovers a gentle, purring dragon who has zero appetite for devouring villages—preferring instead to lounge in his chalk cave composing bad-to-passable verse and chatting about literature.\n\nWhen anxious villagers summon St. George to slay the beast, the Boy introduces the knight and the dragon over tea, and the pair stage a gloriously theatrical mock-battle so everyone's honor is satisfied before sitting down to a village banquet. Its playful inversion of heroic clichés directly anticipates Ratty's poetry and Toad's mock-epic *"Return of Ulysses."*\n\n**Your Options:**\n1. Explore how Cookham Dean & the Thames shaped the novel's geography\n2. Discover the story behind Grahame's bedtime letters to his son Alastair\n3. /ww-extract B — Read Ratty's philosophy of boats`
            },
            {
                keywords: ['cookham', 'thames', 'geography', 'inspired', 'berkshire'],
                plateKey: 'riverbank',
                markdown: `### Cookham Dean, Pangbourne & The Geography of the Book\n\nNearly every landmark in *The Wind in the Willows* has a living ancestor along the middle reaches of the River Thames between Pangbourne, Mapledurham, and Cookham Dean in Berkshire. Raised by his grandmother at The Mount in Cookham Dean, young Kenneth roamed the steep beech slopes of **Quarry Woods**—the unmistakable blueprint for the shadowy **Wild Wood**.\n\nDown on the water, the broad meadows, willow backwaters, and tumbling timber weirs near **Pangbourne** and **Hardwick House** (alongside Mapledurham House) inspired **Toad Hall** and **Ratty's boathouse**. Even today, walking the Thames towpath past Cookham Lock feels like stepping directly inside Ernest H. Shepard's 1931 pen-and-ink sketches.\n\n**Your Options:**\n1. /ww-extract C — Read Grahame's portrait of the living River\n2. Discover the bedtime letters written to Grahame's son Alastair\n3. /ww-chapter 1 roleplay — Step directly onto the spring River Bank`
            },
            {
                keywords: ['alastair', 'letters', 'son', 'mouse', 'bedtime'],
                plateKey: 'mole_end',
                markdown: `### The Bedtime Letters to Alastair ("Mouse")\n\n*The Wind in the Willows* began not as a publisher's commission, but as tender oral tales told by Kenneth Grahame to his young son Alastair—affectionately nicknamed *"Mouse."* When Alastair went to the seaside at Littlehampton in May 1907 with his governess, he refused to leave until his father promised to continue the adventures of Mr. Toad by post.\n\nBetween May and August 1907, Grahame posted fifteen lively, hand-written letters recounting Toad's motor-car disasters, prison escape as a washerwoman, locomotive flight, and canal misadventures. Wisely, Alastair's governess Miss Naomi Stott saved every single envelope—providing the sparkling spine around which Grahame wove the gentler chapters of Mole, Ratty, and Badger.\n\n**Your Options:**\n1. /ww-chapter 8 extract — Read our study of Toad's castle escape\n2. /ww-verse toad_last — Read Toad's Last Little Song from Chapter XII\n3. /ww-extract F — Read Mole's tender homecoming in "Dulce Domum"`
            }
        ],

        'extract': [
            {
                keywords: ['messing', 'boats', 'ratty', 'passage', 'famous'],
                extractKey: 'B'
            },
            {
                keywords: ['rhythm', 'alliteration', 'prose', 'style', 'sensory'],
                plateKey: 'riverbank',
                markdown: `### Sensory Rhythm & Alliteration in Grahame's Prose\n\nNotice how Kenneth Grahame turns prose into physical motion in Chapter I. When Mole digs toward the sunlit meadow, Grahame stacks playful, percussive verbs—*"scraped and scratched and scrabbled and scrooged"*—and then reverses the exact cadence on the way out so the reader literally feels Mole's paws churning through warm earth.\n\nThroughout the novel, Grahame pairs crisp Anglo-Saxon action verbs with lush Romantic music: the river is a *"sleek, sinuous, full-bodied animal"* full of *"glints and gleams and sparkles, rustle and swirl, chatter and bubble."* Reading any passage aloud reveals why *The Wind in the Willows* remains one of the finest read-aloud books in the English language.\n\n**Your Options:**\n1. /ww-extract B — Read Ratty's famous "messing about in boats" passage\n2. /ww-extract C — Read "The Voice of the River" verbatim\n3. /ww-verse ducks — Recite Ratty's rhythmic "Ducks' Ditty"`
            },
            {
                keywords: ['winter', 'badger', 'door', 'snow', 'journey'],
                extractKey: 'E'
            }
        ],

        'theme-symbolism': [
            {
                keywords: ['dulce', 'domum', 'home', 'mole', 'tearful', 'return'],
                plateKey: 'mole_end',
                markdown: `### "Dulce Domum" — The Ache & Grace of Home\n\nChapter V (*"Dulce Domum"*, Latin for *"Sweet Home"*) is the emotional heart of the novel. Walking past his old snowy lane after leaving Badger's grand subterranean halls, Mole is suddenly ambushed by faint, invisible scents rising from his neglected little burrow. Overwhelmed by guilt that he abandoned his humble home for Ratty's glittering river, Mole breaks down in quiet tears.\n\nWhat elevates the scene to greatness is Ratty's response. Without a trace of condescension, Ratty turns back through the bitter cold, lights Mole's stove, praises every modest shelf and plaster statuette, and welcomes the shivering field-mice carolers to a makeshift feast of sardines and mulled ale—teaching Mole that home's worth is measured by warmth and welcome, never by grandeur.\n\n**Your Options:**\n1. /ww-extract F — Read the verbatim "Dulce Domum" passage\n2. /ww-verse carol — Read all 5 stanzas of the Carol of the Field-Mice\n3. /ww-chapter 5 roleplay — Step into Mole End on a frosty December night`
            },
            {
                keywords: ['river', 'wild wood', 'wide world', 'contrast', 'geography'],
                plateKey: 'wild_wood',
                markdown: `### The Three Realms: River, Wild Wood & Wide World\n\nGrahame builds his world as three concentric rings of meaning:\n- **The Riverbank** is fellowship, craft, and rhythmic contentment—a sanctuary where small creatures live in harmony with water and seasons.\n- **The Wild Wood** is the threshold of uncertainty, shadow, and ancient history, where terror yields to courage once Badger's underground hearth is found.\n- **The Wide World** beyond the meadows is the tempting realm of motor-cars, railways, prisons, and southern ports—a thrilling place to glimpse, yet one that threatens to sever Ratty and Toad from the loyal friends who know them best.\n\n**Your Options:**\n1. /ww-extract E — Read Badger on the enduring Wild Wood\n2. /ww-chapter 9 extract — Read our study of "Wayfarers All" & the Sea Rat\n3. Explore the mystical presence of Pan in Chapter VII`
            },
            {
                keywords: ['pan', 'piper', 'dawn', 'mystical', 'presence'],
                plateKey: 'riverbank',
                markdown: `### Pan & Sacred Reverence in "The Piper at the Gates of Dawn"\n\nUnlike conventional moral fables, *The Wind in the Willows* treats wild nature as spiritually alive. In Chapter VII, the classical figure of Pan appears not as a terrifying deity of chaos, but as the quiet *"Friend and Helper"* who guards lost little creatures through the night.\n\nWhen Mole whispers *"Are you afraid?"* and Ratty replies that he feels both *"unutterable love"* and trembling awe, Grahame captures the classic Romantic sublime—a moment of transcendent beauty so luminous that the reed-wind must gently veil it in forgetfulness so the companions can return peacefully to rowing, picnics, and everyday kindness.\n\n**Your Options:**\n1. /ww-extract G — Read the verbatim Chapter VII encounter\n2. /ww-verse reed — Read the full Reed-Song of Pan\n3. /ww-chapter 7 roleplay — Enter the moonlit weir island scene`
            }
        ],

        'compare-style': [
            {
                keywords: ['potter', 'beatrix', 'lakeland', 'portraiture', 'rabbit'],
                plateKey: 'mole_end',
                markdown: `### Kenneth Grahame vs. Beatrix Potter\n\nBeatrix Potter (1866–1943) and Kenneth Grahame (1859–1932) are the twin pillars of Edwardian animal storytelling, yet their brushstrokes could scarcely be more distinct. Potter writes with brisk, unsentimental precision: her Peter Rabbit, Jemima Puddle-Duck, and Mrs. Tiggy-Winkle remain firmly animal-sized, inhabiting real Lake District kitchen gardens where pies, traps, and laundry-baskets keep danger crisp and close.\n\nGrahame, by contrast, writes like a nostalgic essayist and poet. His animals expand and contract playfully in scale—small enough to curl in a burrow one moment, tall enough to drive a touring car or argue with a magistrate the next—allowing Grahame to blend fairy-tale snugness with grand mock-epic satire and lyrical nature hymnody.\n\n**Your Options:**\n1. Examine how Grahame blends slapstick comedy with Romantic poetry\n2. Discuss Grahame's influence on A.A. Milne and C.S. Lewis\n3. /ww-extract C — Read Grahame's lyrical "Voice of the River"`
            },
            {
                keywords: ['slapstick', 'comedy', 'romantic', 'poetry', 'blend'],
                plateKey: 'toad_hall',
                markdown: `### Blending Slapstick Comedy with Romantic Nature Poetry\n\nOne of Grahame's rarest gifts is his fearless tonal range. In a single novel he moves seamlessly from Toad splashing headlong into a canal in a washerwoman's bonnet to the hushed, hymn-like pre-dawn stillness of the weir island in Chapter VII.\n\nRather than clashing, the two halves strengthen each other. Toad's absurd bluster keeps the book's pastoral tenderness from ever turning overly sweet, while Mole and Ratty's quiet reverence for seasons, starlight, and hearth-fires gives Toad's comic misadventures real emotional stakes when his home is lost and won back.\n\n**Your Options:**\n1. /ww-verse toad_conceited — Read Toad's uproarious Conceited Song\n2. /ww-verse reed — Contrast it with the hushed Reed-Song of Pan\n3. Discuss Grahame's legacy in A.A. Milne and C.S. Lewis`
            },
            {
                keywords: ['milne', 'lewis', 'influence', 'narnia', 'pooh'],
                plateKey: 'riverbank',
                markdown: `### Legacy: A.A. Milne, C.S. Lewis & Beyond\n\nKenneth Grahame's riverbank left indelible footprints across 20th-century British imagination. **A.A. Milne** adored *The Wind in the Willows* so deeply that he adapted it for the London stage as *Toad of Toad Hall* (1929), and his own *Winnie-the-Pooh* (1926)—illustrated by the very same **Ernest H. Shepard**—inherits Grahame's gentle humor, woodland loyalty, and beloved eccentric friends.\n\n**C.S. Lewis** likewise praised Grahame's fusion of cozy domesticity and transcendent awe, echoing Badger's warm underground tea-table in Mr. Tumnus's lamp-lit cave and Mr. and Mrs. Beaver's snug dam in *The Lion, the Witch and the Wardrobe*. Generations of pastoral fantasy, from *Redwall* to *The Hobbit*'s cosy Shire, trace their hearthlight straight back to Mole End.\n\n**Your Options:**\n1. /ww-extract F — Read Mole's homecoming at Mole End\n2. /ww-chapter 12 extract — Read our study of "The Return of Ulysses"\n3. Begin the playable Riverbank Adventure as Moley`
            }
        ],

        'historical-context': [
            {
                keywords: ['motor', 'craze', '1903', 'speed', 'automobile'],
                plateKey: 'open_meadows',
                markdown: `### The Real-Life Edwardian "Motor-Car Craze"\n\nFollowing Britain's Motor Car Act of 1903—which raised the speed limit from 14 to 20 miles per hour and introduced license plates—motoring became an electrifying, polarizing status symbol. Early motor-cars were loud, open-topped, temperamental machines requiring heavy goggles, leather gauntlets, and brass bulb-horns to scatter horses and poultry.\n\nRural magistrates routinely levied heavy fines for furious driving, while newspapers debated *"road hogs"* every week. When Toad gazes in trance at a crimson touring car and declares *"Villages skipped, towns and cities jumped!"*, 1908 readers immediately recognized the flamboyant Edwardian motorist who had rattled past their own garden hedges that very summer.\n\n**Your Options:**\n1. /ww-extract D — Read Toad's motor-car awakening verbatim\n2. Discuss Victorian & Edwardian Thames boating culture\n3. Examine English country houses and Toad Hall`
            },
            {
                keywords: ['boating', 'thames', 'leisure', 'skiff', 'victorian'],
                plateKey: 'riverbank',
                markdown: `### Thames Boating Culture in Victorian & Edwardian Leisure\n\nBy the 1890s and 1900s, the upper River Thames had become England's favorite summer sanctuary. Aided by railway links out of Paddington Station, clerks, poets, and families hired varnished wooden skiffs, punts, and Canadian canoes from boatyards at Henley, Marlow, and Pangbourne—packing elaborate wicker luncheon hampers just like Ratty's famous basket of cold chicken, cress sandwiches, and ginger beer.\n\nJerome K. Jerome's *Three Men in a Boat* (1889) celebrated the comic mishaps of this Thames craze, while Grahame distilled its deeper magic: the quiet freedom of locks, backwaters, timber weirs, and unhurried days where *"nothing seems really to matter, that's the charm of it."*\n\n**Your Options:**\n1. /ww-extract B — Read Ratty's famous praise of messing about in boats\n2. /ww-verse ducks — Read Ratty's "Ducks' Ditty"\n3. Visit Ratty's Riverside Jetty in interactive mode`
            },
            {
                keywords: ['country house', 'estate', 'toad hall', 'mansion', 'tudor'],
                plateKey: 'toad_hall',
                markdown: `### English Country Houses & The Pride of Toad Hall\n\nToad Hall—a *"handsome, dignified old house of mellowed red brick, with well-kept lawns reaching down to the water's edge"*—mirrors the grand Tudor and Jacobean riverside estates of Berkshire and Oxfordshire, such as **Mapledurham House** and **Hardwick House**. In 1908, many traditional English estates were under mounting financial strain from agricultural shifts and rising death duties.\n\nGrahame treats Toad Hall with affectionate irony: Toad inherits all the splendor of his father's house without yet earning its stewardship. Only after losing the hall to the stoats and weasels—and winning it back shoulder-to-shoulder with Badger, Ratty, and Mole—does Toad grow into a gracious host worthy of the estate.\n\n**Your Options:**\n1. /ww-chapter 12 extract — Read our study of the recapture of Toad Hall\n2. /ww-verse toad_last — Read Toad's triumphant private song\n3. Visit Toad Hall and knock on the carved oak doors`
            }
        ],

        'nature-themes': [
            {
                keywords: ['willow', 'spiling', 'reed', 'protect', 'riverbank', 'filter'],
                plateKey: 'riverbank',
                markdown: `### Living Willow Spiling & Reed-Beds on the Thames\n\nLong before modern concrete retaining walls, English riverside craftspeople protected eroding bends with **living willow spiling**—driving freshly cut willow stakes into the damp toe of the bank and weaving supple green osier rods horizontally between them. Within a single spring, the woven rods sprout living roots and leafy shoots, binding the soil naturally while creating shaded nurseries for trout, roach, and water-voles.\n\nPaired with **reed-beds and sedge margins**, these gentle living structures slow floodwater, trap agricultural silt, and keep the river clear and oxygen-rich—the exact sort of patient, hand-crafted stewardship Ratty and Mole would applaud.\n\n**Your Options:**\n1. Discuss Mr. Badger's ancient woodland wisdom and habitat stewardship\n2. Examine how the four seasons shape the novel's moods\n3. /ww-extract C — Read Grahame's "Voice of the River"`
            },
            {
                keywords: ['badger', 'woodland', 'wisdom', 'stewardship', 'coppic'],
                plateKey: 'badger_stronghold',
                markdown: `### Mr. Badger's Woodland Wisdom & Deep Time\n\nMr. Badger embodies ecological patience. Living deep beneath ancient beech roots atop mossy Roman ruins, Badger thinks in centuries rather than hasty seasons. In English woodland stewardship, traditional **rotational hazel coppicing** mirrors Badger's ethos: cutting small glades in calm winter rotation lets sunlight reach spring bluebells and dormice while renewing strong straight poles for centuries without ever felling the forest.\n\nBadger's underground earth-sheltered kitchen—cool in high summer, snug in deep snow—likewise reflects quiet harmony with the land's natural rhythms rather than fighting them.\n\n**Your Options:**\n1. /ww-extract E — Read Badger's famous words on enduring patience\n2. Examine how the four seasons shape the characters' adventures\n3. Visit Badger's Oak Door in the Wild Wood`
            },
            {
                keywords: ['season', 'four', 'mood', 'spring', 'winter', 'autumn'],
                plateKey: 'mole_end',
                markdown: `### How the Four Seasons Shape the Riverbank\n\n*The Wind in the Willows* is structured around the turning English year:\n- **Spring** brings Mole's restless emergence, budding osiers, and joyous exploration on the Thames.\n- **Summer** brings dusty open roads, Toad's reckless escapades, and the breathless silver stillness of midsummer night in *"The Piper at the Gates of Dawn."*\n- **Autumn** brings gathering swallows, amber fields, and Ratty's wistful wanderlust when the Sea Rat pauses by the meadow fence.\n- **Winter** brings snowdrifts in the Wild Wood, Badger's blazing red-brick hearth, and the glowing lantern-light of caroling field-mice outside Mole End.\n\nTry switching the **Season** selector in the Riverbank toolbar at any time to see the whole Folio shift its atmosphere!\n\n**Your Options:**\n1. /ww-extract A — Spring: Mole bolts into the sunlit meadow\n2. /ww-extract G — Midsummer: The Piper at the Gates of Dawn\n3. /ww-verse carol — Winter: Carol of the Field-Mice`
            }
        ]
    };

    // ==========================================
    // 3. PLAYABLE 3-CHAPTER FREE SAMPLE STORIES (for `new-story` & `personalised-story`)
    // ==========================================
    const OFFLINE_SAMPLE_STORIES = {
        meadow: {
            id: 'meadow',
            title: 'The Restored Cowslip Meadow',
            keywords: ['meadow', 'spring', 'flood', 'willow', 'spiling', 'ratty', 'mole', 'wildflower', 'bend'],
            chapters: [
                {
                    num: 1,
                    plateKey: 'riverbank',
                    markdown: `### Chapter 1: The Washed-Out Bend & The Bundle of Osiers\n\n**SCENE:** Outdoor — Sunlit Thames bend in spring — Water-level view of Mole and Water Rat unloading freshly cut green willow rods from their blue-and-white skiff beside an eroded mossy bank.\n\nThe spring current ran brisk and silver past the little landing-stage as Mole and Ratty rowed steadily upstream, their painted skiff riding low with bundles of supple green willow rods, a wooden mallet, and a plump wicker luncheon basket tucked safely beneath the thwarts. Overnight rains from the chalk hills had swollen the backwater, nibbling a crescent bite out of the lower cowslip meadow where the meadow-voles raised their spring nests.\n\n"Look there, Moley," said Ratty softly, shipping his sculls against the soft eddy. "A week more of this spate and the whole grassy terrace will slip into the channel—and take half the cowslip roots with it!"\n\nMole rolled up his black velvet cuffs with cheerful determination. "Then we'd best begin weaving before noon, Ratty! If we drive stakes along the quiet toe of the bend and weave the osiers tight, the river itself will tuck fresh silt right back behind them." Just as the first hazel mallet rang musically across the water, a rustle in the hawthorn hedge announced an unexpected visitor—Old Mr. Rabbit, peering anxiously over his spectacles with a rolled parish scroll tucked beneath his arm.\n\n*Would you like to continue to Chapter 2?*\n\n**Your Options:**\n1. Yes — Continue to Chapter 2: The Council by the Cowslip Hedge\n2. Export this opening chapter or explore another Riverbank story seed`
                },
                {
                    num: 2,
                    plateKey: 'mole_end',
                    markdown: `### Chapter 2: The Council by the Cowslip Hedge\n\n**SCENE:** Outdoor — The cowslip meadow above the Thames — Mid-shot of Mole, Water Rat, Otter, and Mr. Badger examining woven green willow spiling along the water's edge under bright spring clouds.\n\nOld Mr. Rabbit had come prepared to quote three dusty parish bylaws about tampering with the towpath—until Otter surfaced smoothly beside the reeds with a mouthful of water-cress and Mr. Badger himself strolled down from the high beech ridge, leaning calmly on his stout ash walking-stick.\n\n"Good workmanship, Rat; steady paws, Mole," rumbled Badger, testing a freshly driven willow stake with one heavy boot. "My grandfather wove spiling along this very curve fifty winters ago. Keep the weave low enough for the summer moorhens to step ashore, and leave a pocket of gravel behind it for Mole's cowslip seeds."\n\nBy early afternoon, the whole meadow hummed with cheerful industry. Otter towed drifting driftwood cleanly away from the eddies, Ratty plaited osier shoots with the effortless grace of a seasoned boatman, and Mole—stopping only to pour cool stoneware mugs of ginger beer—pressed plump brown-paper packets of cowslip, clover, and meadowsweet seed gently into the damp rich earth behind the woven fence. Even Old Mr. Rabbit tucked away his rulebook and offered to hold the twine.\n\n*Would you like to continue to Chapter 3 — The Conclusion?*\n\n**Your Options:**\n1. Yes — Continue to Chapter 3: Golden Blossoms Along the Water's Edge\n2. Pause here to save or export your story so far`
                },
                {
                    num: 3,
                    plateKey: 'riverbank',
                    markdown: `### Chapter 3 — The Conclusion: Golden Blossoms Along the Water's Edge\n\n**SCENE:** Outdoor — The restored Thames willow bend in late spring — Warm golden afternoon view of Mole, Ratty, Badger, and Otter sharing a checkered riverbank picnic beside sprouting green willow spiling and blooming yellow cowslips.\n\nSix weeks later, when May sunlight lay warm and golden across the valley, Mole and Ratty drifted quietly back around the upper willow bend—and Mole drew in his breath with quiet wonder. Every woven osier rod had taken root in the cool river clay, sending up a feathery curtain of bright green leaves that dipped softly into the passing ripples. Behind the living bank, hundreds of yellow cowslips nodded in the breeze, bees hummed through fresh clover, and a bright flash of turquoise announced a returning kingfisher perched squarely atop their corner stake.\n\nRatty tied the blue-and-white skiff to a mossy stump and spread a checkered cloth upon the firm, sweet-scented grass where Badger and Otter were already unpacking cold tongue, crusty bread, and blackberry cordial.\n\n"You see, Moley," murmured Ratty, raising his stoneware cup toward the sparkling water, "the river never asks for grand monuments—only a little patience, woven twigs, and friends who notice when a bend needs mending."\n\n*Story complete! You can download this full three-chapter tale anytime using the **Export Story (.md)** button, or connect an AI key in Settings to craft unlimited custom three-chapter novellas with your own plot twists.*`
                }
            ]
        },

        wildwood: {
            id: 'wildwood',
            title: 'The Autumn Lantern Mystery of the Wild Wood',
            keywords: ['autumn', 'mystery', 'wild wood', 'badger', 'water-table', 'counsel', 'forest', 'beech'],
            chapters: [
                {
                    num: 1,
                    plateKey: 'wild_wood',
                    markdown: `### Chapter 1: Three Blinking Lanterns Beneath the Beeches\n\n**SCENE:** Outdoor — Misty russet beech-glade in the Wild Wood at autumn dusk — Mole in a warm wool scarf walking beside Mr. Badger along mossy flagstones as faint amber lantern-light flickers between distant trunks.\n\nOctober mist curled in slow silver ribbons through the bronze beech-boughs when Mole tapped anxiously at Mr. Badger's oak door with troubling news from the borderland hedgehogs. For three twilight evenings in a row, faint amber lanterns had blinked rhythmically along the buried Roman causeway—not the raucous campfire glow of boastful weasels, but deliberate, silent signals moving toward the old drainage vaults.\n\nMr. Badger reached calmly for his stout ash stick and dark storm-lantern. "Weasels never keep quiet for three minutes running, Mole," he muttered, stepping out into the crisp leaf-mould. "If someone is signaling silently along my old flagstones, we had better see who—and why."\n\nFollowing the mossy kerb-stones through the hushed twilight, Mole spotted a single bright trail beside an overturned acorn-basket: narrow mud-prints, a dropped brass waistcoat button, and the unmistakable sweet aroma of spiced blackberry cordial drifting from a half-hidden stone culvert.\n\n*Would you like to continue to Chapter 2?*\n\n**Your Options:**\n1. Yes — Continue to Chapter 2: Footsteps in the Roman Culvert\n2. Pause here to inspect your notes or try another story seed`
                },
                {
                    num: 2,
                    plateKey: 'badger_stronghold',
                    markdown: `### Chapter 2: Footsteps in the Roman Culvert\n\n**SCENE:** Indoor — Ancient moss-lined Roman stone culvert beneath the Wild Wood — Mr. Badger raising his hooded lantern to illuminate two startled young hedgehogs and a nervous ferret holding salvaged pantry jars.\n\nKeeping their lantern shuttered to a narrow golden slit, Badger and Mole slipped quietly beneath the arched Roman stonework where rainwater trickled softly over ancient brick. Around the first bend, hushed whispering echoed off the vault—followed by a startled squeak as Badger threw back the lantern shutter.\n\nThere sat Billy and Tommy Hedgehogs, trembling in oversized wool comforters beside three stoneware jugs of blackberry cordial—and standing protectively beside them was a surprisingly sheepish young border-ferret holding a mended brass horn-lantern!\n\n"Don't hit him, Mr. Badger!" piped Billy Hedgehog breathlessly. "A rough gang of stoats tried to raid our winter pantry while the fog rolled in, and young Pip here helped us carry our stores down into the old culvert so they'd stay dry until we could fetch you!"\n\nMr. Badger lowered his ash cudgel slowly, studying the earnest little ferret from beneath his white-striped brows. "Well now," rumbled Badger at last. "Honesty in the Wild Wood is rarer than gold—and worth twice as much."\n\n*Would you like to continue to Chapter 3 — The Conclusion?*\n\n**Your Options:**\n1. Yes — Continue to Chapter 3: The Autumn Hearth Truce\n2. Pause here to export your chapters so far`
                },
                {
                    num: 3,
                    plateKey: 'badger_stronghold',
                    markdown: `### Chapter 3 — The Conclusion: The Autumn Hearth Truce\n\n**SCENE:** Indoor — Mr. Badger's warm red-brick underground kitchen — Badger pouring steaming mugs of spiced cider at the scrubbed elm table for Mole, Billy & Tommy Hedgehogs, and young Pip the ferret beneath glowing hearthlight.\n\nBefore the mist turned to autumn frost, Badger led the whole curious procession straight back to his blazing red-brick kitchen. The rescued blackberry cordial was stowed safely on the high pantry shelves, plates of hot buttered toast and roasted chestnuts vanished with astonishing speed, and Mole—glowing with quiet pride—sketched a new map of safe lantern-posts linking the hedgehogs' burrow to Badger's outer oak door.\n\nWhen young Pip rose shyly to depart, Badger pressed a warm woollen scarf and a clean brass lantern into his paws. "The Wild Wood grows calmer one good neighbor at a time," Badger said simply. "Keep that wick trimmed, and remember my bell-pull if those stoats bother your hollow again."\n\nWalking back beneath the crisp autumn stars toward Mole End, Mole reflected that even the darkest forest hides unexpected kindness for those brave enough to carry a steady light.\n\n*Story complete! You can download this full three-chapter tale anytime using the **Export Story (.md)** button, or connect an AI key in Settings to craft unlimited custom three-chapter novellas.*`
                }
            ]
        },

        toad: {
            id: 'toad',
            title: "Mr. Toad's Magnificent Permaculture Folly",
            keywords: ['toad', 'permaculture', 'garden', 'ecological', 'invention', 'humorous', 'toad hall'],
            chapters: [
                {
                    num: 1,
                    plateKey: 'toad_hall',
                    markdown: `### Chapter 1: The Patent Steam-Composter of Toad Hall\n\n**SCENE:** Outdoor — Toad Hall's sunny gravel terrace — Mr. Toad in a canary waistcoat and brass-rimmed goggles gesturing proudly at a towering copper-and-mahogany contraption while Mole and Ratty look on in alarm.\n\nWhen Mole and Ratty arrived at Toad Hall expecting a quiet glass of lemonade on the lawn, they found Mr. Toad standing atop a velvet-draped crate directing six bewildered rabbits around an astonishing brass contraption fitted with bellows, twin watering-spouts, and a gleaming mahogany funnel.\n\n"Behold!" cried Mr. Toad, puffing out his canary-yellow waistcoat until the buttons strained. "Motor-cars are utterly yesterday! From this morning forward, I am **Toad the Great Agriculturalist**! This is my *Self-Propelled Steam-Driven Super-Composter and Automatic Pumpkin Launcher*—guaranteed to double the cabbages of Berkshire before teatime!"\n\nRatty exchanged a long, hopeless look with Mole as a faint whistling hiss began to rise from the copper boiler. "Toad, old fellow," Ratty said cautiously, edging three paces backward toward the rose-hedge, "where exactly does the compost go when you pull that brass lever?"\n\n*Would you like to continue to Chapter 2?*\n\n**Your Options:**\n1. Yes — Continue to Chapter 2: The Great Cabbage-Patch Eruption\n2. Pause here to save or explore another sample story`
                },
                {
                    num: 2,
                    plateKey: 'open_meadows',
                    markdown: `### Chapter 2: The Great Cabbage-Patch Eruption\n\n**SCENE:** Outdoor — Toad Hall's kitchen garden — Mr. Toad perched hilariously amidst a gentle snowfall of flying marigold petals, carrot-tops, and leaf-mould while Ratty shields the tea-tray and Badger arrives sternly.\n\n"Stand back for scientific triumph!" shouted Mr. Toad, yanking the shiny brass lever with a theatrical bow. For two glorious seconds the copper bellows sighed softly—then the entire contraption gave a thunderous *WHUMP!*, spun twice on its red-painted wheels, and lofted a magnificent fountain of damp leaf-mould, marigold petals, and carrot-tops thirty feet into the sunlit summer sky.\n\nRatty dived heroically to save the cucumber sandwiches while a gentle brown rain settled squarely over Toad's checkered cap, leaving two bright marigold blossoms perched neatly behind his ears. At that exact unfortunate instant, the garden wicket clicked open and Mr. Badger marched into the kitchen garden, halting dead in his tracks at the sight of Toad dripping richly with organic mulch.\n\n"I can explain everything, Badger!" Toad squeaked, sliding hastily behind a wheelbarrow. "It is... rapid top-dressing! Strictly modern!"\n\n*Would you like to continue to Chapter 3 — The Conclusion?*\n\n**Your Options:**\n1. Yes — Continue to Chapter 3: Quiet Spades & The Finest Strawberries on the Thames\n2. Pause here to export your chapters so far`
                },
                {
                    num: 3,
                    plateKey: 'toad_hall',
                    markdown: `### Chapter 3 — The Conclusion: Quiet Spades & The Finest Strawberries on the Thames\n\n**SCENE:** Outdoor — Toad Hall's sunny terraced kitchen garden — Mr. Toad in a neat linen apron proudly presenting a bowl of bright red strawberries to Badger, Ratty, and Mole beneath the summer pergola.\n\nTo everyone's surprise, Mr. Badger did not deliver a lecture—he simply unscrewed the boiler-whistle, rolled the copper contraption briskly into the coach-house under lock and key, and handed Toad an honest wooden spade and a packet of Mole's heirloom runner-beans. "Earth doesn't care for brass horns, Toad," Badger rumbled mildly. "Try patience for a month and see what answers back."\n\nWith Mole teaching him the quiet rhythm of mulching beds and Ratty leading a gentle trickle of rainwater from the roof-spouts into a mossy frog-pond, Toad discovered a pride even sweeter than motor-horns. By late summer, when Toad invited all three friends beneath the sunlit pergola to taste the plumpest red strawberries and crispiest radishes in Berkshire, he only boasted *twice* before pouring the cream—and Badger himself asked politely for a second helping.\n\n*Story complete! You can download this full three-chapter tale anytime using the **Export Story (.md)** button, or connect an AI key in Settings to craft unlimited custom three-chapter novellas.*`
                }
            ]
        }
    };

    function pickOfflineSampleStory(userMessage) {
        const idx = detectChoiceIndex(userMessage, [
            OFFLINE_SAMPLE_STORIES.meadow.keywords,
            OFFLINE_SAMPLE_STORIES.wildwood.keywords,
            OFFLINE_SAMPLE_STORIES.toad.keywords
        ]);
        if (idx === 1) return OFFLINE_SAMPLE_STORIES.wildwood;
        if (idx === 2) return OFFLINE_SAMPLE_STORIES.toad;
        return OFFLINE_SAMPLE_STORIES.meadow;
    }

    // ==========================================
    // 4. OFFLINE RIVERBANK MAP LANDMARK VIGNETTES
    // ==========================================
    const OFFLINE_LANDMARK_VIGNETTES = {
        mole_end: {
            location: 'Mole End Underground Parlor',
            plateKey: 'mole_end',
            markdown: `### Arriving at Mole End\n\n**SCENE:** Indoor — Mole End's cozy underground parlor — Warm brick hearthlight flickering over whitewashed walls, plaster statuettes in neat niches, and a humming copper kettle.\n\nYou follow the quiet hawthorn lane and step down past the little gravel forecourt into **Mole End**. The air smells of clean whitewash, warm hearth-earth, and toasted bread; brass candlesticks gleam along the mantelshelf, and the kettle murmurs softly on the hob as if expecting friendly company at any moment.\n\n**Your Options:**\n1. Step inside for tea and conversation with Mole\n2. /ww-extract F — Read Mole's homecoming passage from "Dulce Domum"\n3. /ww-verse carol — Hear the Carol of the Field-Mice`
        },
        riverbank: {
            location: "Ratty's Boathouse & The River Bank",
            plateKey: 'riverbank',
            markdown: `### Arriving at Ratty's Boathouse & The River Bank\n\n**SCENE:** Outdoor — Ratty's wooden landing-stage beside the sunlit Thames — Painted blue-and-white rowing skiff rocking gently among purple loosestrife and trailing green willow-boughs.\n\nThe chuckle and swirl of the Thames greets you before the footpath even clears the meadow-grass. Down by **Ratty's Boathouse**, the painted blue-and-white skiff tugs gently at its hempen painter while dragonflies skim above the lily-pads and yellow duck-bills bob upside-down in the shaded backwater.\n\n**Your Options:**\n1. Knock at Ratty's riverside door for a row or a pot of tea\n2. /ww-extract B — Read Ratty's famous tribute to "simply messing about in boats"\n3. /ww-verse ducks — Recite "Ducks' Ditty"`
        },
        wild_wood: {
            location: 'Snow-Dappled Paths of the Wild Wood',
            plateKey: 'wild_wood',
            markdown: `### Stepping Beneath the Canopies of the Wild Wood\n\n**SCENE:** Outdoor — Winding footpath beneath gnarled ancient beech-trees in the Wild Wood — Tangled mossy roots, hushed shadows, and crisp woodland light filtering through overhead boughs.\n\nThe bright meadow breeze drops to a hush as you cross the boundary ditch into **The Wild Wood**. Massive gnarled beeches twist upward from velvet leaf-mould, twigs snap faintly in the brambles, and somewhere deep beneath these ancient roots lies the hidden iron door-scraper leading to Mr. Badger's warm red-brick halls.\n\n**Your Options:**\n1. Follow the high gravel ridge straight to Mr. Badger's oak door\n2. /ww-chapter 3 extract — Read our literary study of Chapter III: The Wild Wood\n3. /ww-extract E — Read Badger's words on the enduring wood`
        },
        badger_stronghold: {
            location: "Mr. Badger's Red-Brick Hearth",
            plateKey: 'badger_stronghold',
            markdown: `### Before Mr. Badger's Underground Stronghold\n\n**SCENE:** Indoor — Mr. Badger's vast red-brick kitchen — Bright wood fire crackling behind polished steel fire-bars, scrubbed elm settles, hanging hams, and ancient Roman brickwork overhead.\n\nA warm glow spills across the worn flagstones of **Badger's Hearth**, where ancient Roman foundations shelter the snuggiest kitchen in the entire countryside. Dried herbs hang from the oak beams, cocoa steams beside the fender, and rolled county maps wait patiently upon the long table.\n\n**Your Options:**\n1. Pull the iron bell-chain and visit Mr. Badger by his fire\n2. /ww-extract E — Read Badger's timeless reflection on the Wild Wood\n3. /ww-chapter 4 roleplay — Step directly into Chapter IV: Mr. Badger`
        },
        toad_hall: {
            location: 'Grand Terrace & Doors of Toad Hall',
            plateKey: 'toad_hall',
            markdown: `### Approaching the Mellow Brick of Toad Hall\n\n**SCENE:** Outdoor — Sweeping riverside lawns and carved oak entrance of Toad Hall — Mellow Elizabethan red brick glowing in the sun beside neatly trimmed yew hedges and the boathouse terrace.\n\nAcross the emerald lawns rises **Toad Hall**, the finest red-brick country house on the entire length of the Thames. From somewhere behind the coach-house gables comes the faint, unmistakable sound of hammering, theatrical humming, and an experimental brass *"Poop-poop!"*\n\n**Your Options:**\n1. Knock upon the carved oak doors to visit Mr. Toad\n2. /ww-verse toad_last — Read Toad's triumphant "Last Little Song"\n3. /ww-chapter 12 extract — Read our study of "The Return of Ulysses"`
        },
        open_meadows: {
            location: 'The Open Meadows & Dusty High Road',
            plateKey: 'open_meadows',
            markdown: `### Out Along the Open Meadows & High Road\n\n**SCENE:** Outdoor — Sun-warmed English meadow lane lined with flowering hawthorn hedges, distant chalk hills, and a sunlit signpost pointing toward the canal towpath and village inn.\n\nSkylarks spiral high above **The Open Meadows**, where buttercups brush the hedgerows and the dusty high road winds past the Red Lion Inn, the placid canal lock, and the distant puff of a country steam locomotive. It is the threshold of the Wide World—inviting, bright, and always just a mile or two from the quiet safety of the Thames.\n\n**Your Options:**\n1. /ww-extract D — Read Toad's ecstatic vision of the Open Road\n2. /ww-verse toad_conceited — Read Toad's Conceited Song\n3. /ww-chapter 2 roleplay — Step directly into Chapter II: The Open Road`
        }
    };

    // ==========================================
    // 5. OFFLINE KNAPSACK ITEM REACTIONS (EXAMINE / USE / GIFT)
    // ==========================================
    function resolveOfflineKnapsackAction(actionType, itemName, targetCompanion) {
        const cleanItem = String(itemName || 'keepsake').trim();
        const lower = cleanItem.toLowerCase();
        const comp = String(targetCompanion || 'Ratty').trim();

        if (actionType === 'examine') {
            let detail = `You turn the **${cleanItem}** over carefully in your paws. Even the smallest possession along the 1908 Thames carries the scent of meadow air, honest craftsmanship, and good company waiting just around the next bend.`;
            if (lower.includes('basket') || lower.includes('hamper')) {
                detail = `You unbuckle the willow clasp of the **${cleanItem}** and peek beneath the checkered napkin: cold chicken, crisp watercress sandwiches, pickled gherkins, and stoneware bottles of ginger beer—packed with Ratty's unmistakable insistence that no voyage should ever go hungry.`;
            } else if (lower.includes('map') || lower.includes('chart')) {
                detail = `You unroll the **${cleanItem}** across your knee. Fine sepia ink traces every winding reach of the Thames—from Mole End's hawthorn lane and Ratty's landing-stage up past the roaring weir, the brooding Wild Wood, and the red-brick gables of Toad Hall.`;
            } else if (lower.includes('watch') || lower.includes('coin')) {
                detail = `You hold the **${cleanItem}** toward the light. Its brisk modern polish looks wonderfully curious against the willow-shadows of 1908—bound to make Ratty lean in with fascinated whiskers and Toad demand to purchase six of them at once.`;
            } else if (lower.includes('lantern') || lower.includes('candle')) {
                detail = `You check the wick and brass latch of the **${cleanItem}**. Its warm golden light is a comforting promise against any dusk mist rising off the weir or deep winter shadows beneath the Wild Wood beeches.`;
            } else if (lower.includes('crumpet') || lower.includes('toast') || lower.includes('tart') || lower.includes('peppermint') || lower.includes('ginger') || lower.includes('shortbread') || lower.includes('cordial')) {
                detail = `You lift the **${cleanItem}** and catch a mouth-watering Edwardian aroma—the very sort of generous hearthside treat that turns even the gruffest woodland council into a joyful gathering.`;
            }
            return {
                markdown: `### Examining: ${cleanItem}\n\n${detail}`,
                rapportBoost: null
            };
        }

        if (actionType === 'use') {
            let usage = `You bring out the **${cleanItem}** and put it to practical use right where you stand—drawing an appreciative nod from the Riverbank air around you. *(Connect an AI key in Settings for live Games Master consequences, Aptitude checks, and dynamic scene twists whenever you use knapsack gear!)*`;
            if (lower.includes('basket') || lower.includes('crumpet') || lower.includes('toast') || lower.includes('ginger') || lower.includes('cordial') || lower.includes('shortbread')) {
                usage = `You share a quick, cheerful refreshment from your **${cleanItem}**. Spirits lift immediately—nothing steadies a traveler's paws on the Thames quite like proper Edwardian provisions!`;
            } else if (lower.includes('map') || lower.includes('chart')) {
                usage = `You spread out the **${cleanItem}** and take your bearings by the willow-boughs and distant weir-sound, confirming every safe footpath and landing-stage ahead.`;
            } else if (lower.includes('lantern') || lower.includes('candle')) {
                usage = `You strike a match and light the **${cleanItem}**, casting a warm amber circle across the path and chasing every lingering shadow back into the hedgerow.`;
            } else if (lower.includes('twine') || lower.includes('willow') || lower.includes('seed')) {
                usage = `You put the **${cleanItem}** to careful, handy riverbank work—tidying a loose painter-knot and leaving the bank just a little sturdier than you found it.`;
            }
            return {
                markdown: `### Using: ${cleanItem}\n\n${usage}`,
                rapportBoost: null
            };
        }

        // Gift action — personalized per companion!
        const giftReplies = {
            Badger: `Mr. Badger accepts the **${cleanItem}** with a gruff nod and a rare, unmistakable twinkle beneath his striped brows. *"Thoughtful gesture—very sensible indeed. Set it right here by the hearth, and pour yourself a mug while the kettle's hot."*`,
            Ratty: `Ratty's whiskers twitch with immediate delight as he takes the **${cleanItem}**. *"Oh, how splendidly kind! Just the thing for our next lazy afternoon by the willow-reaches—I shall have to compose a short stanza in your honor!"*`,
            Mole: `Mole clasps the **${cleanItem}** carefully in both black velvet paws, his eyes shining with gratitude. *"For me? Oh, you are far too generous! It shall have pride of place right on the mantelshelf at Mole End!"*`,
            Toad: `Mr. Toad sweeps the **${cleanItem}** aloft with an extravagant bow. *"Magnificent! A tribute truly worthy of Toad of Toad Hall! I shall display it in the banqueting hall—right beside my finest portraits!"*`,
            Otter: `Otter grins broadly, whisking a few river-drops from his whiskers as he admires the **${cleanItem}**. *"Capital! Wait till little Portly sees this down by the weir—you've always got a friend along the backwater!"*`
        };

        const reply = giftReplies[comp] || `**${comp}** receives the **${cleanItem}** with genuine Riverbank warmth and gratitude.`;
        const rapportBoost = {};
        if (['Badger', 'Ratty', 'Mole', 'Toad', 'Otter'].includes(comp)) {
            rapportBoost[comp] = { trust: 0, warmth: 1, sentiment: 'Touched by Gift' };
        }
        return {
            markdown: `### A Gift for ${comp}: ${cleanItem}\n\n${reply}`,
            rapportBoost
        };
    }

    // ==========================================
    // 6. SMART AI-ACTIVATION UPGRADE / RESTART PROMPT CONTEXT
    // ==========================================
    const AREA_LABELS = {
        'text-adventure': 'the Riverbank Adventure',
        'visit-badger': "your visit to Mr. Badger's Hearth",
        'visit-ratty': "your visit to Ratty's Boathouse",
        'visit-moley': 'your visit to Mole End',
        'visit-toad': 'your visit to Toad Hall',
        'roleplay-visitor': 'the Modern Visitor Roleplay',
        'new-story': 'the Original Story Generator',
        'personalised-story': 'the Custom 3-Chapter Story Workshop',
        'about-book': 'your Book Overview',
        'book-period': 'your Edwardian Era Study',
        'grahame-works': 'your Kenneth Grahame Study',
        'extract': 'your 1908 Extract Reading',
        'theme-symbolism': 'your Themes & Symbolism Study',
        'compare-style': 'your Literary Style Comparison',
        'historical-context': 'your 1908 Historical Context Study',
        'nature-themes': 'your Nature & Stewardship Study'
    };

    function getAiUpgradeContext(optionKey, opts) {
        const cfg = opts || {};
        const key = String(optionKey || '').trim();
        let areaLabel = AREA_LABELS[key] || 'your current session';
        if (key.startsWith('chapter-')) {
            const chNum = parseInt(key.replace('chapter-', ''), 10);
            areaLabel = isNaN(chNum) ? 'this Chapter Roleplay' : `Chapter ${chNum} Roleplay`;
        }

        const isAdventure = key === 'text-adventure';
        const isVisitOrRoleplay = ['visit-badger', 'visit-ratty', 'visit-moley', 'visit-toad', 'roleplay-visitor'].includes(key) || key.startsWith('chapter-');
        const isStory = key === 'new-story' || key === 'personalised-story';
        const hasStatTracking = isAdventure || isVisitOrRoleplay;
        const canContinue = Boolean(cfg.hasProgress) && (isAdventure || isVisitOrRoleplay);

        const primaryLabel = key
            ? `Restart ${areaLabel} with Full AI`
            : 'Start Full AI Riverbank Adventure';

        const headline = 'Live AI Activated — Restart Recommended for Full Tracking';
        let explanation = '';
        if (isAdventure) {
            explanation = 'You started this Riverbank Adventure using the free offline prelude. Restarting from Turn 1 with Live AI ensures all dynamic stats—Companion Diaries, Trust & Warmth, World Clocks (Toad Mania & Wild Wood Watch), Law Heat, Aptitudes, and Narrative-Locked Scene Paintings—track accurately from the very beginning.';
        } else if (isVisitOrRoleplay) {
            explanation = `You began ${areaLabel} in offline preset mode. Restarting from the doorway with Live AI unlocks unscripted 1908 conversation, live Companion Rapport & Knapsack tracking, dynamic World State updates, and custom Scene Paintings from Turn 1.`;
        } else if (isStory) {
            explanation = `You were reading the free sample tale in ${areaLabel}. Restarting with Live AI lets the storyteller craft a completely original, personalized 3-chapter Kenneth Grahame novella from your own ideas with bespoke illustrations.`;
        } else if (key) {
            explanation = `You were viewing the offline reading for ${areaLabel}. Restarting with Live AI unlocks full interactive literary essays, tailored follow-ups, and live scene paintings—or jump straight into the full AI Riverbank Adventure.`;
        } else {
            explanation = 'Your AI provider is connected and verified. Begin a fresh Live AI Adventure, Character Visit, or Custom Story so all stats, diaries, and scene illustrations track from Turn 1.';
        }

        return {
            optionKey: key,
            areaLabel,
            headline,
            explanation,
            primaryLabel,
            canContinue,
            continueLabel: isAdventure ? 'Continue Current Progress with AI' : 'Stay Here & Send Next Turn with AI',
            hasStatTracking,
            showAdventureJump: !isAdventure
        };
    }

    // ==========================================
    // 7. UNIFIED OFFLINE TURN RESOLVER (Pure function for easy unit-testing)
    // ==========================================
    function resolveOfflineVisitTurn(optionKey, currentStage, userMessage) {
        const arc = OFFLINE_VISIT_ARCS[optionKey];
        if (!arc) return null;

        if (currentStage === 0) {
            const idx = detectChoiceIndex(userMessage, arc.keywordGroups);
            const picked = idx >= 0 && arc.turn2[idx] ? arc.turn2[idx] : arc.turn2[0];
            return {
                nextStage: 1,
                isFinalTurn: false,
                location: picked.location,
                plateKey: picked.plateKey || arc.plateKey,
                discovered: picked.discovered || [],
                rapportBoost: picked.rapportBoost || null,
                itemGranted: picked.itemGranted || null,
                markdown: picked.markdown
            };
        }

        if (currentStage === 1) {
            return {
                nextStage: 2,
                isFinalTurn: true,
                location: arc.turn3.location,
                plateKey: arc.turn3.plateKey || arc.plateKey,
                discovered: [],
                rapportBoost: arc.turn3.rapportBoost || null,
                itemGranted: null,
                markdown: arc.turn3.markdown
            };
        }

        return {
            nextStage: 2,
            isFinalTurn: true,
            exhausted: true
        };
    }

    function resolveOfflineEssayFollowup(optionKey, userMessage) {
        const entries = OFFLINE_ESSAY_FOLLOWUPS[optionKey];
        if (!Array.isArray(entries) || entries.length === 0) return null;
        const idx = detectChoiceIndex(userMessage, entries.map(e => e.keywords || []));
        if (idx < 0 || !entries[idx]) return null;
        return entries[idx];
    }

    function resolveOfflineChapterRoleplayTurn(chapterObj, currentStage, userMessage) {
        if (!chapterObj || currentStage >= 1) {
            return { nextStage: 1, isFinalTurn: true, exhausted: currentStage >= 1 };
        }
        const lead = (chapterObj.companions && chapterObj.companions[0]) || 'your companion';
        const lower = String(userMessage || '').toLowerCase();
        let beat = `${lead} turns warmly at your words, nodding with unmistakable 1908 Riverbank courtesy as the atmosphere of **${chapterObj.location}** deepens around you. Every familiar detail of Kenneth Grahame's *Chapter ${chapterObj.roman} ("${chapterObj.title}")* comes alive—the scent of the ${chapterObj.seasonLabel.toLowerCase()} air, the steady rhythm of the Thames valley, and the unspoken fellowship binding the companions together.`;
        if (lower.includes('look') || lower.includes('detail') || lower.includes('around')) {
            beat = `Pausing to take in **${chapterObj.location}**, you notice every lovingly rendered Edwardian detail—worn timber and polished brass, the shifting ${chapterObj.seasonLabel.toLowerCase()} light, and ${lead} watching with bright, expectant eyes as the pivotal moment of *Chapter ${chapterObj.roman}* unfolds.`;
        } else if (lower.includes('news') || lower.includes('ask') || lower.includes('riverbank')) {
            beat = `${lead} leans in with a knowing expression and brings you swiftly up to date on the whispers travelling along the towpath—setting the exact stage for the events of *Chapter ${chapterObj.roman}: "${chapterObj.title}"* (${chapterObj.summary}).`;
        }
        return {
            nextStage: 1,
            isFinalTurn: true,
            location: chapterObj.location,
            plateKey: chapterObj.landmark || 'riverbank',
            markdown: `### Inside Chapter ${chapterObj.roman}: *${chapterObj.title}*\n\n${beat}\n\n*You have reached the end of the free offline preview for Chapter ${chapterObj.roman}. Configure a Gemini or OpenRouter key in Settings to roleplay the entire chapter unscripted—or read the verified 1908 chapter reading right now via \`/ww-chapter ${chapterObj.num} extract\`!*`
        };
    }

    const exported = {
        OFFLINE_VISIT_ARCS,
        OFFLINE_ESSAY_FOLLOWUPS,
        OFFLINE_SAMPLE_STORIES,
        OFFLINE_LANDMARK_VIGNETTES,
        AREA_LABELS,
        detectChoiceIndex,
        pickOfflineSampleStory,
        resolveOfflineVisitTurn,
        resolveOfflineEssayFollowup,
        resolveOfflineChapterRoleplayTurn,
        resolveOfflineKnapsackAction,
        getAiUpgradeContext
    };

    global.WILLOWS_OFFLINE = exported;
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = exported;
    }
})(typeof window !== 'undefined' ? window : globalThis);
