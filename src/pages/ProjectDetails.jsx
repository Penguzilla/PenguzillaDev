
import { Link, useParams } from "react-router-dom";

const projects = {
    "fishing-diving": {
        title: "Fishing & Diving System",
        category: "FiveM Development",
        status: "Developed",
        description:
            "An immersive fishing and diving experience designed to bring more depth, exploration and progression to your FiveM server.",
        technologies: ["Lua", "FiveM", "Qbox", "ox_inventory"],
        video: "https://www.youtube-nocookie.com/embed/BhESNpPF9CQ",

        overview: [
            "Take your underwater adventures to the next level with Penguzilla Fishing & Diving, an immersive fishing and diving experience designed to bring more depth, exploration, and progression to your FiveM server.",
            "This feature-rich script combines recreational fishing, underwater exploration, progression systems, and interactive activities to create an engaging experience for civilians and players looking for something different to do.",
        ],

        featureSections: [
            {
                icon: "🎣",
                title: "Fishing System",
                subtitle: "Explore different environments and discover new catches.",
                layout: "featured",
                features: [
                    "Interactive fishing gameplay with dedicated fishing locations.",
                    "Multiple fish species to discover and catch.",
                    "Different fishing environments, including ponds, rivers, and deep-sea locations.",
                    "A progression and XP system where players gain experience as they fish.",
                    "Level-based progression that rewards dedication and improves the fishing experience.",
                    "Rare and special catches to make fishing more rewarding.",
                    "Fishing-related rewards and items that give players a reason to explore different locations.",
                ],
            },
            {
                icon: "🤿",
                title: "Diving System",
                subtitle: "Discover what lies beneath the surface.",
                layout: "cards",
                features: [
                    "Underwater exploration and diving activities.",
                    "Discover underwater locations and explore beneath the surface.",
                    "Opportunities to find valuable items and rewards.",
                    "Dedicated diving gameplay that adds another recreational activity to the server.",
                    "Encourages players to explore the ocean and discover what lies beneath.",
                ],
            },
            {
                icon: "🏆",
                title: "Progression & Rewards",
                subtitle: "Give players reasons to keep developing their skills.",
                layout: "cards",
                features: [
                    "XP-based progression system.",
                    "Player levels and experience tracking.",
                    "Tablet-based interface for accessing fishing information and progression.",
                    "Rewards that encourage players to continue developing their skills.",
                    "Configurable gameplay elements to suit your server's economy and roleplay environment.",
                ],
            },
            {
                icon: "🌊",
                title: "Designed for Roleplay",
                subtitle: "More activities, exploration and opportunities for players.",
                layout: "featured",
                features: [
                    "Penguzilla Fishing & Diving is more than just another job script. It provides players with additional recreational activities, opportunities to earn rewards, and reasons to explore the world around them.",
                    "Whether players prefer relaxing at a quiet fishing spot or heading out into the deep sea, there's always something waiting to be discovered.",
                ],
            },
        ],

        tebex: "https://mr-speeb-scripts.tebex.io/package/7865182",
    },


    "alcohol-making": {
        title: "Penguzilla Alcohol Making",
        category: "FiveM Development",
        status: "Developed",
        description:
            "An advanced FiveM alcohol production, brewing and distilling system that transforms alcohol manufacturing into an interactive, rewarding and player-driven profession.",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_lib",
            "ox_target",
            "Custom NUI",
        ],
        video: "https://www.youtube-nocookie.com/embed/lGweY-MPY-g",

        overview: [
            "Build it. Brew it. Age it. Bottle it. Sell it. Penguzilla Alcohol Making takes alcohol production to an entirely new level with a feature-rich FiveM resource designed around a complete, interactive production experience.",
            "Forget simple one-click crafting systems. Players harvest ingredients, operate dedicated production equipment, complete skill-based minigames, manage fermentation and ageing, prepare bottles, and sell their finished creations.",
            "Whether players prefer casual home brewing, traditional distilling or building a production business, every batch offers opportunities for progression, trade and roleplay.",
        ],

        featureSections: [
            {
                icon: "🍷",
                title: "A Wide Variety of Alcoholic Products",
                subtitle: "Explore different recipes, production methods and flavours.",
                layout: "cards",
                features: [
                    "Wine production, including red wine, white wine and sparkling wine.",
                    "Beer brewing, including Purple Label Beer.",
                    "Traditional spirits, including rum and tequila.",
                    "Fruit mampoer in cherry, peach and mango varieties.",
                    "Flavoured spirits using peppermint, cinnamon, ginger, chilli, vanilla and orange infusions across six different spirit types.",
                    "A broad selection of finished products for players to produce, trade and sell.",
                ],
            },
            {
                icon: "🌱",
                title: "Ingredient Harvesting & Sourcing",
                subtitle: "Gather the raw materials needed for production.",
                layout: "featured",
                features: [
                    "Travel around the map to discover ingredient harvesting locations.",
                    "Gather raw ingredients for different alcohol recipes.",
                    "Create opportunities to source ingredients through player-owned food businesses.",
                    "Encourage player-to-player trading and additional roleplay opportunities.",
                ],
            },
            {
                icon: "⚗️",
                title: "Interactive Production & Minigames",
                subtitle: "Take part in the production process instead of simply pressing craft.",
                layout: "cards",
                features: [
                    "Dedicated production equipment, including crushers, cookers, stills, fermentation vats, oak barrels and production racks.",
                    "Interactive crushing and cooking challenges.",
                    "Distilling minigames that make production an active process.",
                    "Sediment handling and bottle preparation challenges.",
                    "Skill-based interactions that reward player participation and brewing experience.",
                ],
            },
            {
                icon: "⏳",
                title: "Fermentation & Ageing",
                subtitle: "Give every production batch the time and attention it needs.",
                layout: "featured",
                features: [
                    "Manage production batches through fermentation and ageing stages.",
                    "Use dedicated fermentation containers and oak barrels.",
                    "Monitor production progress and stages.",
                    "Persistent production progress that continues across server restarts.",
                    "Interactive production management throughout the process.",
                ],
            },
            {
                icon: "🧴",
                title: "Bottle Cleaning & Packaging",
                subtitle: "Prepare bottles before your finished alcohol is ready for sale.",
                layout: "cards",
                features: [
                    "Clean and sterilise bottles before use.",
                    "Complete an interactive bottle preparation process.",
                    "Package finished alcohol using bottles and caps.",
                    "Support the use of recycled bottles and bottlecaps.",
                    "Integrate bottle preparation into the wider production workflow.",
                ],
            },
            {
                icon: "🪵",
                title: "Placeable Racks & Persistent Production",
                subtitle: "Organise and manage production equipment in the world.",
                layout: "featured",
                features: [
                    "Placeable production racks for fermentation containers, barrels and riddling bottles.",
                    "Store production batches in dedicated rack slots.",
                    "Monitor fermentation and ageing progress.",
                    "Retrieve containers when they are ready for their next production stage.",
                    "Collect empty racks and return them to inventory.",
                    "Persistent rack and production data across server restarts.",
                ],
            },
            {
                icon: "📱",
                title: "The Brewer's Tablet",
                subtitle: "Keep your brewing operations organised through a dedicated interface.",
                layout: "cards",
                features: [
                    "Browse available recipes and production requirements.",
                    "View active production batches.",
                    "Monitor fermentation and ageing progress.",
                    "Track production stages and completion.",
                    "Manage racks and production equipment.",
                    "Follow brewing progression and experience.",
                ],
            },
            {
                icon: "🏪",
                title: "NPC Liquor Shop & Player-Driven Economy",
                subtitle: "Create a liquor market supplied by the players themselves.",
                layout: "featured",
                features: [
                    "Interact with a dedicated liquor shop NPC to obtain brewing supplies and sell completed alcohol.",
                    "Craftable alcohol becomes available for NPC resale when players supply it to the shop.",
                    "Available shop stock decreases as customers purchase products.",
                    "Player-supplied stock creates supply-and-demand opportunities.",
                    "Encourages production businesses, trading and economic roleplay.",
                ],
            },
            {
                icon: "🏆",
                title: "Brewing Progression",
                subtitle: "Develop your character's brewing abilities through experience.",
                layout: "cards",
                features: [
                    "Gain experience through hands-on production.",
                    "Develop brewing skills as production activities are completed.",
                    "Production challenges and skill requirements evolve as players progress.",
                    "Reward continued participation and mastery of the brewing process.",
                ],
            },
            {
                icon: "🛠️",
                title: "Technical Features & Integrations",
                subtitle: "Built to integrate with modern Qbox FiveM servers.",
                layout: "cards",
                features: [
                    "Designed for the Qbox framework.",
                    "ox_inventory integration.",
                    "ox_lib integration.",
                    "ox_target interactions.",
                    "Custom NUI interfaces and interactive minigames.",
                    "Persistent production and rack data.",
                    "Server-side production validation.",
                    "Player-to-player batch ownership transfers.",
                    "Configurable recipes and economic settings.",
                    "Player-supplied NPC alcohol inventory.",
                ],
            },
            {
                icon: "🧪",
                title: "Separate Intoxication System",
                subtitle: "Alcohol production and consumption effects are handled independently.",
                layout: "featured",
                features: [
                    "Alcohol manufacturing and the production economy are handled by Penguzilla Alcohol Making.",
                    "Alcohol consumption and drunkenness effects are provided separately through Penguzilla Intoxication.",
                    "Penguzilla Intoxication is an independent resource and is not required for the core alcohol production mechanics.",
                ],
            },
        ],

        tebex: "https://mr-speeb-scripts.tebex.io/package/7865190",
    },


    "plakkie": {
        title: "Penguzilla Plakkie Script",
        category: "FiveM Development",
        status: "Developed",
        description:
            "A hilarious South African-inspired FiveM resource that brings the legendary plakkie into GTA V roleplay. When words aren't enough, send the plakkie flying!",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "Player Interactions",
        ],
        video: "https://www.youtube-nocookie.com/embed/8Dj9DCAvr6A",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865186",

        overview: [
            "When words aren't enough... send the plakkie flying! The Penguzilla Plakkie Script brings a proper South African classic into the world of GTA V roleplay.",
            "Players can launch an oversized flip-flop at another player, sending them tumbling to the ground for a few seconds. Whether it's a friendly disagreement, a playful warning or just a little harmless chaos, nothing says 'behave yourself!' quite like a flying plakkie.",
            "It might be a small resource, but it delivers a big dose of humour and personality to any FiveM server.",

            "A LITTLE BACKSTORY",
            "This script holds a special place in the Penguzilla Development journey because it was the very first FiveM script I ever developed.",
            "What started as a funny little idea became my first step into the world of FiveM development. Since then, I've gone on to create much larger and more advanced systems, but I'll always have a soft spot for this one.",
            "Sometimes the simplest ideas bring the biggest laughs!",
        ],

        
        featureSections: [
            {
                icon: "🩴",
                title: "The Flying Plakkie",
                subtitle: "A South African classic, FiveM style",
                layout: "cards",
                features: [
                    "Launch an oversized plakkie at another player for a ridiculous roleplay interaction.",
                    "A successful hit sends the targeted player tumbling to the ground for a few seconds.",
                    "Add a little humour to disagreements, friendly rivalries and everyday server interactions.",
                ],
            },
            {
                icon: "❤️",
                title: "The First Penguzilla Script",
                subtitle: "Where the FiveM development journey began",
                layout: "cards",
                features: [
                    "The very first FiveM script developed under the Penguzilla journey.",
                    "A simple, funny idea that helped spark a much bigger journey into FiveM development.",
                    "A reminder that not every great roleplay resource needs to be a massive system.",
                ],
            },
        ],

    },


    "iconix-collectables": {
        title: "Iconix Collectables",
        category: "FiveM Development",
        status: "Developed",
        description:
            "A custom-built FiveM trading card system created exclusively for Iconix RP, celebrating the characters, gangs, businesses and stories that make the city unique.",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_lib",
            "ox_target",
            "Custom NUI",
        ],
        video: "https://www.youtube-nocookie.com/embed/hSCTFz2wvvo",

        overview: [
            "Collect it. Trade it. Play it. Iconix Collectables brings the excitement of collectible trading cards into the world of FiveM roleplay.",
            "Created exclusively for Iconix RP, every collection is inspired by the people, places and stories that make the city unique. From familiar citizens and notorious gangs to player-owned businesses, heist locations and city activities, every card represents a little piece of Iconix history.",
            "Players can purchase card packs, discover rare collectibles, organise their cards into binders, trade with other players and even challenge each other to a game of High-Low.",
            "This is more than a generic card collecting resource. It is a custom server-specific project developed through a collaboration between Penguzilla Development and Iconix Development, built around the identity and community of Iconix RP.",
        ],

        featureSections: [
            {
                icon: "🃏",
                title: "Custom Iconix Trading Cards",
                subtitle: "Collect the people, places and stories of the city.",
                layout: "cards",
                features: [
                    "Collectible cards featuring real player characters from Iconix RP.",
                    "Cards representing gangs and organisations within the city.",
                    "Player-owned businesses featured in dedicated collections.",
                    "Iconix-themed collections and special cards.",
                    "Cards representing heist locations and city activities.",
                    "Unique collectibles inspired by the evolving Iconix RP community.",
                ],
            },
            {
                icon: "🏪",
                title: "NPC Card Shop",
                subtitle: "Purchase packs and discover what is inside.",
                layout: "featured",
                features: [
                    "Visit a dedicated NPC card shop.",
                    "Purchase collectible trading card packs.",
                    "Open packs to discover your new cards.",
                    "Discover different rarity levels, from common cards to rare and elusive mythic cards.",
                    "Keep collecting in the hunt for those missing cards.",
                ],
            },
            {
                icon: "📚",
                title: "Collectible Card Binders",
                subtitle: "Organise your collection and complete your sets.",
                layout: "cards",
                features: [
                    "Organise collectible cards into binders.",
                    "Work towards completing individual collections.",
                    "Keep your favourite cards together.",
                    "Track the progress of your collections and discover which cards are still missing.",
                ],
            },
            {
                icon: "🤝",
                title: "Player-to-Player Trading",
                subtitle: "Build your collection together with other players.",
                layout: "featured",
                features: [
                    "Trade collectible cards directly with other players.",
                    "Exchange duplicate cards for cards you are missing.",
                    "Negotiate trades and make collection deals.",
                    "Encourage player interaction and a trading community.",
                    "Give rare cards additional value through player-driven trading.",
                ],
            },
            {
                icon: "💰",
                title: "Binder Trade-In System",
                subtitle: "Turn completed collections back into money.",
                layout: "cards",
                features: [
                    "Trade in binders containing collectible cards.",
                    "Receive a portion of your money back when trading in eligible binders.",
                    "Choose whether to keep collecting, trade with others or cash in.",
                    "Add another decision-making element to the collecting experience.",
                ],
            },
            {
                icon: "🎮",
                title: "High-Low Card Game",
                subtitle: "Put your collectible cards to the test.",
                layout: "featured",
                features: [
                    "Challenge other players to a game of High-Low.",
                    "Use collectible cards as part of the game.",
                    "Introduce friendly competition between collectors.",
                    "Give players another way to interact with their collections.",
                ],
            },
            {
                icon: "🌆",
                title: "A Collection That Belongs to the City",
                subtitle: "Every card represents part of the Iconix RP community.",
                layout: "cards",
                features: [
                    "Collections inspired by the actual Iconix RP community.",
                    "Real player characters, gangs and businesses rather than generic placeholders.",
                    "Cards that celebrate the people and locations that make the city special.",
                    "A collection that can evolve alongside the server and its community.",
                ],
            },
            {
                icon: "🛠️",
                title: "Custom Development & Collaboration",
                subtitle: "Built specifically for Iconix RP.",
                layout: "featured",
                features: [
                    "Custom FiveM resource developed exclusively for Iconix RP.",
                    "Collaborative development between Penguzilla Development and Iconix Development.",
                    "Custom gameplay mechanics built around the server's identity.",
                    "A server-specific project rather than a generic public script release.",
                ],
            },
        ],
    },


    "litter-collection": {
        title: "Penguzilla Litter Collection",
        category: "FiveM Development",
        status: "Developed",
        description:
            "A simple but immersive FiveM cleanup job that gives players a reason to keep the city clean while earning useful resources and a little extra cash.",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_target",
        ],
        video: "https://www.youtube-nocookie.com/embed/Agny0g6bRmY",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865174",

        overview: [
            "Keep the city clean and get paid for it! Penguzilla Litter Collection introduces an interactive cleanup job for FiveM, giving players the opportunity to collect litter around designated beach and highway locations.",
            "Once a job is started, players must search the selected area and collect 20 litter items scattered throughout the location. Each collected item rewards the player with useful resources added directly to their inventory.",
            "Complete the full cleanup job to receive an additional cash payout. It's a straightforward but immersive activity that works particularly well for community service roleplay, casual side jobs and everyday civilian gameplay.",
        ],

        featureSections: [
            {
                icon: "🗺️",
                title: "Multiple Cleanup Locations",
                subtitle: "Take the cleanup job to different parts of the city.",
                layout: "cards",
                features: [
                    "Multiple designated job locations.",
                    "Beach cleanup areas.",
                    "Highway cleanup areas.",
                    "Players search the selected location for scattered litter.",
                ],
            },
            {
                icon: "🗑️",
                title: "Interactive Litter Collection",
                subtitle: "Find and collect all 20 litter items.",
                layout: "featured",
                features: [
                    "20 litter items spawn at the selected job location.",
                    "Players explore the area to find the scattered rubbish.",
                    "Collect litter items as part of the cleanup activity.",
                    "Complete the full collection objective to finish the job.",
                ],
            },
            {
                icon: "🎒",
                title: "Inventory Rewards",
                subtitle: "Turn collected litter into useful resources.",
                layout: "cards",
                features: [
                    "Collecting litter rewards players with resources.",
                    "Rewards are added directly to the player's inventory.",
                    "Provides another way for players to gather useful crafting materials.",
                ],
            },
            {
                icon: "💵",
                title: "Job Completion Payout",
                subtitle: "Earn a little extra for cleaning up the city.",
                layout: "featured",
                features: [
                    "Receive a small cash payout after completing the full cleanup job.",
                    "Rewards players for finishing the collection objective.",
                    "Combines resource gathering with a straightforward legal income opportunity.",
                ],
            },
            {
                icon: "🌱",
                title: "Community Service & Civilian Roleplay",
                subtitle: "A useful activity for more grounded roleplay.",
                layout: "cards",
                features: [
                    "Ideal for community service roleplay.",
                    "Provides an additional legal side job for civilians.",
                    "Creates an immersive activity beyond traditional job systems.",
                    "Encourages players to explore and interact with different areas of the map.",
                ],
            },
        ],
    },


    "grave-robbing": {
        title: "Penguzilla Grave Robbing",
        category: "FiveM Development",
        status: "Developed",
        description:
            "An immersive and advanced FiveM grave robbing system where players uncover buried treasures, recover valuable items and organs, encounter paranormal events and take risks for potentially substantial rewards.",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_lib",
            "ox_target",
            "Custom Minigames",
        ],
        video: "https://www.youtube-nocookie.com/embed/G0g9VvlUgu8",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865100",

        overview: [
            "Some secrets are better left buried... but where's the profit in that? Penguzilla Grave Robbing takes players into the darker side of Los Santos, where every grave holds a mystery, every mistake carries a risk, and some things should never be disturbed!",
            "Grab your shovel, head into the graveyard and prepare to uncover valuable treasures, forbidden secrets and perhaps something far more terrifying than you bargained for.",
            "Players must work through interactive digging and recovery minigames to successfully rob graves. Failed attempts can attract police attention, while different grave types offer different potential rewards.",
            "From modest discoveries in a Poor Man's Grave to the unpredictable dangers of a Cursed Grave, every expedition brings a new risk-versus-reward decision.",
            "Recovered goods and organs can be sold to the Black Market Doctor, with special pricing opportunities for EMS members. Whether you're supplying the underground market, hunting rare loot or investigating paranormal encounters, every grave has a story to tell.",
        ],

        featureSections: [
            {
                icon: "⚰️",
                title: "Dig Your Way to Fortune",
                subtitle: "Explore graveyards and uncover what lies beneath.",
                layout: "featured",
                features: [
                    "Explore graveyards across the map.",
                    "Use a shovel to begin digging into graves.",
                    "Complete interactive minigames to successfully break into graves.",
                    "Recover buried valuables and other items.",
                    "Turn successful discoveries into opportunities for profit.",
                ],
            },
            {
                icon: "🎮",
                title: "Interactive Digging & Recovery",
                subtitle: "Grave robbing takes more than simply pressing a button.",
                layout: "cards",
                features: [
                    "Interactive digging challenges.",
                    "Multiple minigames throughout the grave robbing process.",
                    "Carefully recover valuables and organs from the deceased.",
                    "Skill, patience and a little luck are needed to complete a successful grave robbery.",
                ],
            },
            {
                icon: "🚨",
                title: "Police Notifications & Risk",
                subtitle: "Every failed attempt could bring unwanted attention.",
                layout: "featured",
                features: [
                    "Failed grave robbing attempts carry a chance of alerting the police.",
                    "Create opportunities for police investigations and responses.",
                    "Add tension and risk to every attempt.",
                    "Players must weigh the potential rewards against the possibility of being caught.",
                ],
            },
            {
                icon: "🪦",
                title: "Four Unique Grave Types",
                subtitle: "Not every grave contains the same discoveries.",
                layout: "cards",
                features: [
                    "Poor Man's Grave: Lower-value discoveries and modest rewards.",
                    "Normal Grave: A balanced selection of potential loot.",
                    "Rich Person's Grave: Opportunities to uncover more valuable items and rewards.",
                    "Cursed Grave: An unpredictable grave with two possible outcomes.",
                ],
            },
            {
                icon: "👻",
                title: "The Cursed Grave",
                subtitle: "Will you discover a fortune or wish you had never dug?",
                layout: "featured",
                features: [
                    "Disturbing a cursed grave can trigger a terrifying jump scare.",
                    "Experience unsettling effects that continue to haunt your character for a time.",
                    "Alternatively, discover a hidden Mafia stash containing a substantial amount of valuable loot.",
                    "Two very different outcomes make every cursed grave encounter unpredictable.",
                ],
            },
            {
                icon: "🔍",
                title: "Special Items & Grave Discovery",
                subtitle: "Knowledge and preparation can influence your discoveries.",
                layout: "cards",
                features: [
                    "Certain items can influence which grave types players encounter.",
                    "Special items can increase the chance of discovering particular grave types.",
                    "Some items or grave locations can guarantee specific outcomes.",
                    "Encourage exploration and strategic decisions before choosing where to dig.",
                ],
            },
            {
                icon: "🩺",
                title: "Black Market Doctor",
                subtitle: "Turn your recovered goods into money.",
                layout: "featured",
                features: [
                    "Visit a Black Market Doctor to sell recovered stolen goods.",
                    "Sell organs recovered during grave robbing activities.",
                    "Create an underground market for valuable discoveries.",
                    "Give criminal players another opportunity to earn money through risky activities.",
                ],
            },
            {
                icon: "🚑",
                title: "EMS Roleplay Integration",
                subtitle: "A questionable business opportunity for medical professionals.",
                layout: "cards",
                features: [
                    "EMS members can receive higher prices when selling recovered organs to the Black Market Doctor.",
                    "Create opportunities for underground medical supply arrangements.",
                    "Encourage questionable partnerships between criminals and medical professionals.",
                    "Introduce additional roleplay possibilities involving EMS corruption.",
                ],
            },
            {
                icon: "📍",
                title: "Multiple Graveyard Locations",
                subtitle: "Discover burial grounds throughout the map.",
                layout: "cards",
                features: [
                    "Los Santos city graveyard.",
                    "Church graveyard in Sandy Shores.",
                    "Cayo Perico graveyard.",
                    "The mysterious Ghost Girl's Grave.",
                    "Multiple locations offering opportunities for exploration and discovery.",
                ],
            },
            {
                icon: "🌙",
                title: "Built for Immersive Roleplay",
                subtitle: "A darker criminal activity with plenty of roleplay opportunities.",
                layout: "featured",
                features: [
                    "Criminal activities and underground businesses.",
                    "Police investigations and responses.",
                    "Black market trading.",
                    "EMS corruption and medical roleplay.",
                    "Rare loot hunting.",
                    "Paranormal encounters.",
                    "Risk-versus-reward gameplay.",
                ],
            },
        ],
    },

    "haircare-system": {
        title: "Penguzilla Haircare",
        category: "FiveM Development",
        status: "Developed",
        description:
            "A stylish and interactive FiveM hair customisation system that allows players to experiment with temporary hair dye, browse custom hairstyles, save personal favourites and switch between different looks on the go.",

        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_lib",
            "ox_target",
            "NUI",
            "Custom Hairstyle Support",
        ],

        video: "https://youtu.be/zvA0HHhtELo?si=Xo2N4SiFbeDLk5P3",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865081",

        overview: [
            "Introducing Penguzilla Haircare, a stylish and interactive hair customisation system for FiveM, developed by Penguzilla Development!",
            "Why stick to one hairstyle when you can change your look to match your mood?",
            "Whether you're getting ready for a night out, experimenting with bold colours, or switching to your favourite everyday hairstyle, Penguzilla Haircare brings a whole new level of personalisation to your FiveM experience!",
        ],

        featureSections: [
            {
                icon: "🎨",
                title: "Temporary Hair Dye",
                subtitle: "Experiment with colour without permanently changing your character.",
                layout: "featured",
                features: [
                    "Choose from 12 different hair dye colours.",
                    "Change your character's hair colour instantly using inventory items.",
                    "Experiment with new looks without permanently changing your character's appearance.",
                    "Restore your original hair colour by washing out the temporary dye.",
                    "Enjoy the freedom to change your look whenever the mood strikes.",
                ],
            },
            {
                icon: "🚿",
                title: "Interactive Hair Washing",
                subtitle: "Ready for a fresh start? Wash away your temporary hair colour.",
                layout: "cards",
                features: [
                    "Approach a suitable water source.",
                    "Use Third Eye to access the Wash Out Hair Dye interaction.",
                    "Remove your temporary hair dye through an interactive washing system.",
                    "Return to your character's original hair colour.",
                ],
            },
            {
                icon: "👜",
                title: "Hair Accessories Bag",
                subtitle: "Take your hairstyle collection with you wherever you go.",
                layout: "featured",
                features: [
                    "Use a reusable Hair Accessories Bag to access your hairstyle collection.",
                    "Browse available hairstyles using numerical style IDs.",
                    "Supports custom hairstyle packs.",
                    "Preview hairstyles on your character before applying them.",
                    "Experiment with different looks without visiting a hair salon.",
                ],
            },
            {
                icon: "💜",
                title: "Six Personal Favourite Hairstyles",
                subtitle: "Keep your favourite looks close at hand.",
                layout: "cards",
                features: [
                    "Save up to six personal favourite hairstyles in Quick Style slots.",
                    "Switch between saved hairstyles whenever you like.",
                    "Replace existing favourites with new hairstyles.",
                    "Remove saved favourites whenever you want.",
                    "Favourite selections are saved individually for each character.",
                ],
            },
            {
                icon: "✨",
                title: "Custom Neon-Purple Interface",
                subtitle: "A stylish interface designed to make customisation enjoyable.",
                layout: "featured",
                features: [
                    "Modern, interactive NUI with custom neon-purple styling.",
                    "Smooth hairstyle browsing experience.",
                    "Live character previews while exploring hairstyles.",
                    "Easy-to-use controls for browsing and applying styles.",
                    "Quick Style slots for convenient access to personal favourites.",
                ],
            },
            {
                icon: "💇",
                title: "Custom Hairstyle Support",
                subtitle: "Bring even more variety to your character customisation.",
                layout: "cards",
                features: [
                    "Supports custom hairstyle collections.",
                    "Browse hairstyles through their numerical style IDs.",
                    "Preview available hairstyles before applying them.",
                    "Designed to support male and female freemode characters.",
                    "Expand hairstyle choices through compatible custom hairstyle packs.",
                ],
            },
            {
                icon: "⚙️",
                title: "Framework & Integrations",
                subtitle: "Built around popular FiveM resources and frameworks.",
                layout: "featured",
                features: [
                    "Qbox framework integration.",
                    "ox_inventory integration for hair dye and accessories.",
                    "ox_lib integration.",
                    "ox_target integration for interactive hair washing.",
                    "Supports male and female freemode characters.",
                    "Designed for compatibility with custom hairstyle collections.",
                ],
            },
            {
                icon: "🌟",
                title: "Designed for Everyday Roleplay",
                subtitle: "Personalise your character and change your style whenever you want.",
                layout: "cards",
                features: [
                    "Experiment with temporary hair colours.",
                    "Browse and preview hairstyles on the go.",
                    "Keep six favourite hairstyles ready in Quick Style slots.",
                    "Change your appearance without relying on permanent character edits.",
                    "Enjoy more freedom and personalisation in everyday roleplay.",
                ],
            },
        ],
    },


    "our-adventure": {
        title: "Our Adventure — 23rd Anniversary Game",
        category: "Application Development",
        status: "Completed",
        description:
            "A personalised adventure game created as a 23rd anniversary gift, combining Python game development, interactive minigames, personal memories and storytelling.",

        technologies: [
            "Python",
            "Kivy",
            "Game Development",
            "Interactive Storytelling",
        ],

        video: "https://www.youtube-nocookie.com/embed/H7CdCm-nZjs",

        overview: [
            "23 Years. Countless Memories. One Love Story.",
            "Not every game is made to be sold. Some are made simply because someone means the world to you.",
            "For our 23rd anniversary, I wanted to give my husband something a little different: something personal, meaningful and completely unique to us. With just three days to create it, I decided to build him his very own anniversary game using Python and Kivy.",
            "And that's how Our Adventure was born.",
            "This isn't your typical adventure game. It's a little digital journey through our relationship, filled with memories, meaningful moments and personal surprises celebrating the life we've built together.",
            "Every detail was created with one person in mind — my husband.",
        ],

        featureSections: [
            {
                icon: "❤️",
                title: "A Game Built From Our Memories",
                subtitle: "A personal journey through 23 years together.",
                layout: "featured",
                features: [
                    "A personalised adventure inspired by our relationship.",
                    "Locations and experiences based on meaningful moments from our lives.",
                    "Personal photographs and memories incorporated into the game.",
                    "Interactive storytelling designed around one very special person.",
                    "A unique gaming experience that celebrates our journey together.",
                ],
            },
            {
                icon: "⭕",
                title: "Custom Tic-Tac-Toe",
                subtitle: "A sweet twist on a classic minigame.",
                layout: "cards",
                features: [
                    "A personalised version of the classic Tic-Tac-Toe game.",
                    "Hearts and kisses replace the traditional X's and O's.",
                    "An interactive challenge incorporated into the adventure.",
                ],
            },
            {
                icon: "🔤",
                title: "Personalised Hangman",
                subtitle: "Words and clues that mean something to us.",
                layout: "cards",
                features: [
                    "Custom words inspired by our relationship.",
                    "Personalised clues connected to shared memories.",
                    "A familiar classic transformed into a personal challenge.",
                    "Encourages players to remember meaningful moments from our years together.",
                ],
            },
            {
                icon: "🎮",
                title: "Interactive Adventures",
                subtitle: "Discover memories through gameplay.",
                layout: "featured",
                features: [
                    "Explore a personalised adventure through different locations.",
                    "Interact with characters and objects throughout the game.",
                    "Complete challenges inspired by our relationship.",
                    "Unlock new memories and surprises as the adventure progresses.",
                ],
            },
            {
                icon: "💌",
                title: "Rewards That Money Can't Buy",
                subtitle: "Every completed challenge unlocks something meaningful.",
                layout: "cards",
                features: [
                    "Personal love letters written especially for my husband.",
                    "Photographs from throughout our relationship.",
                    "Memories from the years we've spent together.",
                    "Little surprises celebrating our love story.",
                    "Rewards that carry sentimental value rather than coins or equipment.",
                ],
            },
            {
                icon: "⏱️",
                title: "Built in Just Three Days",
                subtitle: "A personal project created through determination and creativity.",
                layout: "featured",
                features: [
                    "Designed and developed in only three days.",
                    "Built from the ground up using Python and Kivy.",
                    "Combined interactive gameplay with personal storytelling.",
                    "Demonstrates rapid development, problem-solving and creative implementation.",
                ],
            },
            {
                icon: "💜",
                title: "More Than Just a Development Project",
                subtitle: "Sometimes the best reason to code is to make someone smile.",
                layout: "featured",
                features: [
                    "Created as a personal 23rd anniversary gift.",
                    "Not designed for commercial release.",
                    "A project demonstrating how software development can create meaningful personal experiences.",
                    "A reminder that technology can bring memories and stories to life.",
                ],
            },
        ],
    },



    "pengu-planner": {
        title: "Pengu Planner",
        category: "Application Development",
        status: "In Development",
        description:
            "A personal productivity application concept for managing tasks, projects, ideas and notes across devices.",
        technologies: ["Python", "Kivy"],
        overview: [
            "Pengu Planner is a personal productivity application concept designed to help organise tasks, projects, ideas and notes.",
            "The application is planned to support Windows and Android, with cloud synchronisation and offline support.",
            "This project is currently in development, with the goal of creating a simple, intuitive and effective productivity tool for personal use.",
            "Video demonstrations and further details will be provided as development progresses.",
        ],
        featureSections: [],
    },
};

function ProjectDetails() {
    const { projectId } = useParams();
    const project = projects[projectId];

    if (!project) {
        return (
            <section className="section container">
                <div className="project-not-found glass-card">
                    <h1>Project Not Found</h1>
                    <p>We couldn't find the project you were looking for.</p>
                    <Link to="/projects" className="neon-button">
                        Back to Projects
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="section container project-details-page">

            <Link to="/projects" className="back-link">
                <span>←</span> Back to Projects
            </Link>

            {/* PROJECT HEADER */}
            <header className="project-details-header">
                <div className="project-details-heading">
                    <span className="project-category">
                        {project.category}
                    </span>

                    <h1>
                        {project.title}
                    </h1>

                    <p>{project.description}</p>

                    <span className="project-status">
                        <span className="status-dot"></span>
                        {project.status}
                    </span>
                </div>
            </header>

            {/* VIDEO SHOWCASE */}
            {project.video && (
                <section className="project-showcase">
                    <div className="project-section-heading">
                        <span className="section-label">PROJECT SHOWCASE</span>
                        <h2>
                            See It In <span className="gradient-text">Action</span>
                        </h2>
                    </div>

                    <div className="project-details-video">
                        <iframe
                            src={project.video}
                            title={`${project.title} showcase`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            loading="lazy"
                        ></iframe>
                    </div>
                </section>
            )}

            {/* PROJECT CONTENT AND SIDEBAR */}
            <div className="project-details-layout">

                <div className="project-main-content">

                    {/* OVERVIEW */}
                    <section className="project-overview glass-card">
                        <span className="section-label">OVERVIEW</span>

                        <h2>
                            About This <span className="gradient-text">Project</span>
                        </h2>

                        {project.overview.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </section>

                    {/* FEATURES */}
                    {project.featureSections.length > 0 && (
                        <section className="project-features">
                            <div className="project-section-heading">
                                <span className="section-label">WHAT'S INCLUDED</span>
                                <h2>
                                    Features & <span className="gradient-text">Capabilities</span>
                                </h2>
                            </div>

                            <div className="feature-sections">
                                {project.featureSections.map((section, index) => (
                                    <article
                                        className={`feature-section ${section.layout === "cards" ? "feature-section-cards" : "feature-section-wide"}`}
                                        key={section.title}
                                    >
                                        <div className="feature-section-header">
                                            <div className="feature-icon">
                                                {section.icon}
                                            </div>

                                            <div>
                                                <h3>{section.title}</h3>
                                                <p>{section.subtitle}</p>
                                            </div>
                                        </div>

                                        <div className="feature-list">
                                            {section.features.map((feature, featureIndex) => (
                                                <div
                                                    className="feature-item"
                                                    key={featureIndex}
                                                >
                                                    <span className="feature-check">✦</span>
                                                    <p>{feature}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* PROJECT SIDEBAR */}
                <aside className="project-details-sidebar">

                    <div className="project-sidebar-card glass-card">
                        <span className="section-label">PROJECT INFO</span>
                        <h3>Details</h3>

                        <div className="project-info-row">
                            <span>Category</span>
                            <strong>{project.category}</strong>
                        </div>

                        <div className="project-info-row">
                            <span>Status</span>
                            <strong>{project.status}</strong>
                        </div>

                        <div className="project-info-row">
                            <span>Developer</span>
                            <strong>Penguzilla Dev</strong>
                        </div>
                    </div>

                    <div className="project-sidebar-card glass-card">
                        <span className="section-label">BUILT WITH</span>
                        <h3>Technologies</h3>

                        <div className="project-technologies">
                            {project.technologies.map((technology) => (
                                <span key={technology}>
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Enable this when a Tebex link is available */}
                    {project.tebex && (
                        <div className="project-sidebar-card glass-card">
                            <h3>Get This Resource</h3>
                            <p>Interested in this project for your server?</p>
                            <a
                                href={project.tebex}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="neon-button"
                            >
                                View on Tebex
                            </a>
                        </div>
                    )}

                </aside>
            </div>

            {/* BOTTOM NAVIGATION */}
            <div className="project-details-footer">
                <Link to="/projects" className="neon-button secondary">
                    ← Explore More Projects
                </Link>
            </div>

        </section>
    );
}

export default ProjectDetails;
