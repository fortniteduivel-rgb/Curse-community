const guides = [
    {
        id: "damage-guide",
        category: "Builds",
        title: "Damage Guide",
        shortDescription: "Damage targets, best specs, rerolls, Haki, and upgrade order.",
        description: "Damage benchmarks, best specs, rerolls, Haki progression, and the cleanest upgrade order for stronger builds.",
        docFile: "guide-docs/damage-guide.txt",
        sourceUrl: "https://docs.google.com/document/d/1nVCeUKGko3G-FEOhJrSktvJ2DejXqVPVd3c-OwISQzU/edit?usp=sharing",
        searchText: "damage guide builds crit haki rerolls specs artifacts passives",
        highlights: [
            { label: "Damage target", value: "Around 1,000%" },
            { label: "Crit chance", value: "80% to 100%" },
            { label: "Crit damage", value: "240% to 300%" }
        ],
        sections: [
            {
                type: "list",
                title: "Core priorities",
                items: [
                    "Reach max level first and put stat points into the route that matches your build.",
                    "Use a strong boss-drop title once you unlock one for an easy damage bump.",
                    "Pick the best spec for your weapon type and use the F move when that spec gains bonus damage from it.",
                    "Upgrade Blessings, Enchantments, Haki, Runes, and the Skill Tree before chasing tiny min-max rolls.",
                    "Leave passive, power, and artifact min-maxing until your foundation is already strong."
                ]
            },
            {
                type: "table",
                title: "Best specs by build",
                columns: ["Build", "Best options", "Notes"],
                rows: [
                    ["Melee", "Moon Slayer / Strongest Shinobi", "Use the F move when the spec gets the extra 30% damage bonus."],
                    ["Sword", "Ice Queen / Atomic / True Manipulator", "Use the F move when the spec gets the extra 30% damage bonus."],
                    ["General rule", "Stay on one damage route", "Do not mix melee-only and sword-only scaling unless the build clearly benefits."]
                ]
            },
            {
                type: "cards",
                title: "Permanent systems worth upgrading early",
                cards: [
                    {
                        title: "Blessings",
                        text: "Upgrade your spec at Shibuya Station. B10 is the top rank and one of the cleanest power spikes."
                    },
                    {
                        title: "Enchantments",
                        text: "Upgrade boss-drop armor at Shibuya Station. E10 is the best rank for stronger damage and survivability."
                    },
                    {
                        title: "Stat NPC",
                        text: "Use the Sailor Island Stat NPC for Damage, Crit Chance, and Crit Damage. Z is the best tier if you can afford it."
                    },
                    {
                        title: "Haki progression",
                        text: "Armament is the biggest direct damage boost, Observation unlocks Conqueror, and Conqueror adds more late-game damage."
                    }
                ]
            },
            {
                type: "table",
                title: "Best rerolls",
                columns: ["System", "Best for melee", "Best for sword", "Fallback"],
                rows: [
                    ["Trait", "Emperor", "Emperor", "Keep rerolling until the trait matches your build."],
                    ["Race", "Warlord", "Swordblessed", "Luckborn is usable, but pure sword damage is stronger for sword builds."],
                    ["Clan", "Upper", "Frostbane", "Eminence is fine for melee and Pride works if you miss Frostbane."]
                ]
            },
            {
                type: "list",
                title: "Recommended upgrade order",
                items: [
                    "Reach max level and place stat points correctly.",
                    "Lock in the right spec and title for your build.",
                    "Level Armament first, then Observation, then Conqueror Haki.",
                    "Upgrade Blessings, Enchantments, the Stat NPC, and the Skill Tree.",
                    "Finish Trait, Race, and Clan rerolls.",
                    "Farm stronger runes and level them up.",
                    "Roll better Spec Passive and Power stats.",
                    "Finish artifact min-maxing last."
                ]
            }
        ]
    },
    {
        id: "materials-guide",
        category: "Loot",
        title: "Materials",
        shortDescription: "Boss drops, crafting materials, and utility items worth tracking.",
        description: "Boss drops, crafting materials, keys, rerolls, and high-demand items worth tracking during farming routes.",
        docFile: "guide-docs/materials.txt",
        sourceUrl: "https://docs.google.com/document/d/11KK-lUzCK9yLj8Q2t8JwEtMrT7aW9NG-qUCkIwXOXP4/edit?usp=sharing",
        searchText: "materials drops crafting bosses relics cores shards rings tickets",
        highlights: [
            { label: "Best for", value: "Crafting + boss checks" },
            { label: "Useful during", value: "Farm routes" },
            { label: "Includes", value: "Drops, keys, and rerolls" }
        ],
        sections: [
            {
                type: "table",
                title: "High-demand materials",
                columns: ["Item", "Rarity", "How to get"],
                rows: [
                    ["Adamantite", "Mythical", "Under 1% drop from Snow Island, Shibuya Station, and Hollow Island enemies."],
                    ["Ancient Shard", "Legendary", "4.5% to 6.5% drop from King of Heroes."],
                    ["Atomic Core", "Mythical", "0.75% to 3% drop from Shadow."],
                    ["Battle Shard", "Epic", "16% drop from Ice Queen."],
                    ["Blood Ring", "Mythical", "2% drop from Vampire King."],
                    ["Blue Singularity", "Legendary", "2% to 3% drop from Strongest of Today."],
                    ["Cursed Flesh", "Mythical", "0.65% to 0.9% drop from Strongest in History."],
                    ["Dark Ring", "Legendary", "7% drop from Solo Hunter."],
                    ["Frost Brand", "Mythical", "1% drop from Ice Queen."],
                    ["Glacier Remnant", "Legendary", "5% drop from Ice Queen."],
                    ["Hogyoku Fragment", "Mythical", "1.2% drop from Manipulator."],
                    ["Ice Core", "Mythical", "0.5% drop from Ice Queen."],
                    ["Infinity Essence", "Mythical", "0.65% to 0.9% drop from Strongest of Today."],
                    ["Imperial Seal", "Mythical", "2% drop from Qin Shi."]
                ]
            },
            {
                type: "cards",
                title: "Utility items worth remembering",
                cards: [
                    {
                        title: "Boss Ticket",
                        text: "Used for boss-related progression and often needed alongside direct boss drops."
                    },
                    {
                        title: "Dungeon Token",
                        text: "Rewarded for clearing dungeons and worth holding if you are on multiple upgrade paths."
                    },
                    {
                        title: "Babylon Key",
                        text: "Craft it at the Babylon Key Crafter rather than waiting for a standard enemy drop."
                    },
                    {
                        title: "Clan Reroll",
                        text: "Very low enemy drop rate, so do not count on finding many during normal leveling."
                    }
                ]
            },
            {
                type: "list",
                title: "Fast material notes",
                items: [
                    "Ice Queen and the strongest boss routes feed several endgame weapon and build upgrades at the same time.",
                    "Manipulator, Shadow, King of Heroes, and Strongest bosses are worth revisiting because their drops overlap with multiple progression paths.",
                    "Keep rare rings, cores, and fragments instead of spending them early if you still plan to push ascension, weapons, or forms.",
                    "The original community sheet is grouped alphabetically, so use the source guide when you need the full item list."
                ]
            }
        ]
    },
    {
        id: "runes-guide",
        category: "Boosts",
        title: "Runes & Accessories",
        shortDescription: "Rune tiers, stat effects, and accessory drop locations.",
        description: "Rune tiers, stat effects, and accessory drops for quick loadout checks and farming priorities.",
        docFile: "guide-docs/runes-accessories.txt",
        sourceUrl: "https://docs.google.com/document/d/1uxl9dCrW3Is4rota-jrFZh3Si2t044VbfucNTHQJIE0/edit?usp=sharing",
        searchText: "runes accessories drops tier primordial radiant havoc fortune accessory",
        highlights: [
            { label: "S+ runes", value: "Primordial + Radiant" },
            { label: "Best damage", value: "Primordial / Havoc" },
            { label: "Best farming", value: "Radiant / Fortune" }
        ],
        sections: [
            {
                type: "table",
                title: "Rune tier list",
                columns: ["Tier", "Runes"],
                rows: [
                    ["S+", "Primordial Rune, Radiant Rune"],
                    ["S", "Havoc Rune, Wrath Rune, Fortune Rune"],
                    ["A", "Destruction Rune"],
                    ["B", "Inferno Rune, Blood Rune"],
                    ["C", "Frost Rune, Guardian Rune, Suppression Rune"]
                ]
            },
            {
                type: "table",
                title: "Rune effects",
                columns: ["Rune", "Stat effect"],
                rows: [
                    ["Primordial Rune", "+84% to 120% damage"],
                    ["Radiant Rune", "+16% to 25% luck"],
                    ["Havoc Rune", "+55% to 82% damage"],
                    ["Wrath Rune", "+40% to 59% damage"],
                    ["Fortune Rune", "+10% to 15% luck"],
                    ["Destruction Rune", "+25% to 37% damage"],
                    ["Blood Rune", "+65% to 97% damage"],
                    ["Guardian Rune", "+39% to 59% max HP"],
                    ["Suppression Rune", "10% to 15% damage reduction"]
                ]
            },
            {
                type: "table",
                title: "Accessory drops to remember",
                columns: ["Accessory", "How to get"],
                rows: [
                    ["Solo Hunter Cape", "Drop from Solo Hunter boss."],
                    ["Dragon Slayer Sigil", "Drop from Dragon Slayer boss."],
                    ["Manipulator Haori", "Drop from Manipulator boss."],
                    ["Shadow Cloak", "Drop from Shadow boss."],
                    ["Divine Wheel", "Drop from Strongest in History boss."],
                    ["Limitless Sorcerer Haori", "Drop from Strongest of Today boss."],
                    ["King of Heroes Armor", "Drop from King of Heroes boss."],
                    ["Monarch Armor", "Drop from Shadow Monarch boss."],
                    ["Atomic Outfit", "Drop from Atomic boss."],
                    ["Abyssal Outfit", "Buy from the Tower Shop for 900 Tower Tokens."],
                    ["Moon Outfit", "Drop from Moon Slayer."],
                    ["Ice Outfit", "Drop from Ice Queen."]
                ]
            },
            {
                type: "cards",
                title: "Quick loadout picks",
                cards: [
                    {
                        title: "Pure damage",
                        text: "Start with Primordial, then swap to Havoc or Wrath if you need a strong backup damage rune."
                    },
                    {
                        title: "Farming and luck",
                        text: "Radiant and Fortune are the easiest picks when your goal is better farming value instead of raw DPS."
                    },
                    {
                        title: "Defensive setup",
                        text: "Guardian or Suppression can help survivability, but they are behind damage runes if clear speed is the goal."
                    }
                ]
            }
        ]
    },
    {
        id: "artifacts-guide",
        category: "Gear",
        title: "Artifacts Guide",
        shortDescription: "Best sets, main stats, sub-stat ranges, and build templates.",
        description: "Best artifact sets, main stats, sub-stat ranges, and build templates for damage, sustain, and progression.",
        docFile: "guide-docs/artifacts-guide.txt",
        sourceUrl: "https://docs.google.com/document/d/1nfeC-2qMQ7kYK2u5T6ukk9PNE_QjWzdNYWXykrthDKs/edit?usp=sharing",
        searchText: "artifacts sets abyssal crown celestial rupture void reaver black horizon stats",
        highlights: [
            { label: "Best DPS set", value: "Abyssal Crown" },
            { label: "Best all-round", value: "Celestial Rupture" },
            { label: "Best transition", value: "Void Reaver" }
        ],
        sections: [
            {
                type: "cards",
                title: "Quick picks",
                cards: [
                    {
                        title: "Abyssal Crown",
                        text: "Best max-damage set for endgame burst builds."
                    },
                    {
                        title: "Void Reaver",
                        text: "Best easier transition set while you are still working toward endgame rolls."
                    },
                    {
                        title: "Black Horizon",
                        text: "Good crit-focused alternative when your sub-stat rolls are already strong."
                    },
                    {
                        title: "Fast stat priority",
                        text: "For DPS, chase Crit Chance first, then Crit Damage, then Damage."
                    }
                ]
            },
            {
                type: "table",
                title: "Main stats by slot",
                columns: ["Slot", "Best main stats"],
                rows: [
                    ["Helmet", "HP% or Flat HP"],
                    ["Body", "Crit Chance or Crit Damage"],
                    ["Gloves", "Damage"],
                    ["Boots", "Damage"]
                ]
            },
            {
                type: "table",
                title: "Sub-stat ranges",
                columns: ["Sub-stat", "Minimum", "Maximum", "Best use"],
                rows: [
                    ["Crit Chance", "6%", "10.5%", "Top DPS stat"],
                    ["Crit Damage", "11%", "18%", "Top DPS stat"],
                    ["Damage", "4%", "9%", "Top DPS stat"],
                    ["Defense", "8%", "15%", "Tank or balanced builds"],
                    ["Damage Reduction", "2%", "4%", "Very strong survival stat"],
                    ["Lifesteal", "0.5%", "1.5%", "Best sustain stat"],
                    ["HP Regen", "7.5%", "15%", "Comfort and sustain"]
                ]
            },
            {
                type: "table",
                title: "Best artifact sets",
                columns: ["Set", "Best for", "Why it stands out", "Where to farm"],
                rows: [
                    ["Abyssal Crown", "Max DPS / burst", "Best current max-damage recommendation with CD or DMG mains and CC/CD/DMG subs.", "Ninja Island and Lawless Island mobs"],
                    ["Celestial Rupture", "Endgame all-round", "Strong damage plus lifesteal, so it works well when you want both damage and sustain.", "Shinjuku, Slime, Soul Dominion, Academy, and Judgement Island"],
                    ["Void Reaver", "Early to mid progression", "Smooth stepping-stone set while farming for final endgame rolls.", "Shibuya, Hollow Island bosses, and Yamato on Judgement Island"],
                    ["Black Horizon", "Crit-focused builds", "Good alternative if you want to lean hard into crit scaling.", "Shibuya Station and Hollow Island mobs"]
                ]
            },
            {
                type: "table",
                title: "Build templates",
                columns: ["Build", "Main-stat focus", "Sub-stat priority", "Recommended set"],
                rows: [
                    ["Damage / bossing", "Body: Crit Damage or Crit Chance • Gloves: Damage • Boots: Damage", "Crit Chance → Crit Damage → Damage", "Abyssal Crown"],
                    ["Safer farming", "Helmet / Boots: Defense or Flat Defense", "Damage Reduction → Lifesteal → HP Regen", "Void Reaver or Celestial Rupture"]
                ]
            }
        ]
    },
    {
        id: "weapons-guide",
        category: "Weapons",
        title: "Weapons Guide",
        shortDescription: "Weapon routes, costs, title requirements, and tier picks.",
        description: "Weapon tiers, upgrade paths, title requirements, and material costs from starter routes to endgame swords.",
        docFile: "guide-docs/weapons-guide.txt",
        sourceUrl: "https://docs.google.com/document/d/1YKONl175Vh1eIj7s2GPLIxSB6e4nXovq9S7L0wTZy-c/edit?usp=sharing",
        searchText: "weapons katana dark blade ice queen atomic shadow monarch yamato sword tier",
        highlights: [
            { label: "S+ weapons", value: "Ice Queen, Atomic, Shadow Monarch" },
            { label: "Tower pick", value: "Abyssal Empress" },
            { label: "Starter route", value: "Katana to Dark Blade" }
        ],
        sections: [
            {
                type: "table",
                title: "Weapon tier list",
                columns: ["Tier", "Weapons"],
                rows: [
                    ["S+", "Ice Queen, Atomic, Shadow Monarch"],
                    ["S", "Abyssal Empress, True Aizen, Yamato, Escanor, Rimuru, Shadow"],
                    ["A", "Ichigo, Aizen, Ragna"],
                    ["B", "Jinwoo, Saber"],
                    ["C", "Gryphon, Dark Blade, Katana"]
                ]
            },
            {
                type: "table",
                title: "Key weapons and requirements",
                columns: ["Weapon", "Location", "How to get"],
                rows: [
                    ["Katana", "Starter Island", "Buy from the Katana Seller for 2,500 money."],
                    ["Dark Blade", "Snow Island", "Buy for 250,000 money and 150 gems."],
                    ["Gryphon", "Shibuya Station", "Buy from the Gryphon Seller NPC for 650,000 money and 650 gems."],
                    ["Excalibur Sword", "Boss Island", "Low-chance Knight drop or exchange 65 Boss Tickets."],
                    ["Solo Hunter", "Sailor Island", "Finish Jinwoo trainer quests and buy it for 2.5M money."],
                    ["True Manipulator", "Soul Dominion", "Needs Transcendent Being title, Aizen Sword, Evolution Fragment, and other rare materials."],
                    ["Yamato", "Judgement Island", "Needs Blade Sovereign title, Soul Bless race, and high-end materials."],
                    ["Shadow Monarch", "Dungeon Island", "Needs King of Shadows title, Solo Hunter sword, and Monarch materials."],
                    ["Atomic Sword", "Lawless Island", "Needs Eminence Incarnate title, Shadow Sword, 45,000 gems, and rare materials."],
                    ["Ice Queen", "Boss Island", "Needs Frost Empress title, Ice Core, Frozen Brand, Glacier Remnant, Battle Shard, Frost Relic, and 40,000 gems."]
                ]
            },
            {
                type: "list",
                title: "Simple progression path",
                items: [
                    "Start with Wooden Sword or Katana on Starter Island.",
                    "Move into Dark Blade or Gryphon once you have enough money and gems.",
                    "Use Solo Hunter, Dragon Slayer Sword, or Soul Reaper Sword as stronger mid-game paths.",
                    "Push into Shadow Sword, True Manipulator, or Yamato once your titles and materials are ready.",
                    "Finish on Ice Queen, Atomic Sword, or Shadow Monarch if you are aiming for top-end power."
                ]
            }
        ]
    },
    {
        id: "forms-guide",
        category: "Forms",
        title: "Units & Forms",
        shortDescription: "Upgrade materials for major forms plus a fast tier list.",
        description: "Major form upgrades, material requirements, consume notes, and a fast tier list for unit planning.",
        docFile: "guide-docs/units-forms.txt",
        sourceUrl: "https://docs.google.com/document/d/17uhWxcPDwq4uOMGVtOKlWJrfNXBi7UxLL07vmUKFls0/edit?usp=sharing",
        searchText: "forms units upgrades strongest in history strongest of today gilgamesh anos moon slayer shinobi",
        highlights: [
            { label: "S+ forms", value: "Moon Slayer, Strongest Shinobi" },
            { label: "S forms", value: "Anos, Corrupted Excalibur, Gilgamesh" },
            { label: "Needs", value: "Boss mats + rare consumes" }
        ],
        sections: [
            {
                type: "table",
                title: "Form tier list",
                columns: ["Tier", "Forms"],
                rows: [
                    ["S+", "Moon Slayer, Strongest Shinobi"],
                    ["S", "Anos, Corrupted Excalibur, Gilgamesh, Strongest in History"],
                    ["A", "Strongest of Today, Madoka, Alucard, Qin Shi"],
                    ["B", "Sukuna, Gojo, Yuji"],
                    ["C", "Combat"]
                ]
            },
            {
                type: "table",
                title: "Major form upgrades",
                columns: ["Unit / form", "Materials needed", "Consume / note"],
                rows: [
                    ["Strongest In History", "1 Cursed Flesh, 3 Malevolent Soul, 7 Vessel Ring", "Consumes 20 Awakened Cursed Finger"],
                    ["Strongest Of Today", "1 Infinity Essence, 3 Blue Singularity, 9 Reversal Pulse", "Consumes 6 Six Eye"],
                    ["Gilgamesh", "12 Throne Remnant, 6 Ancient Shard, 3 Golden Essence, 1 Phantasm Core", "No extra consume listed"],
                    ["Anos", "65 Calamity Seal, 12 Demonic Fragment, 6 Demonic Shard, 2 Destruction Eye, 1 Imperial Mark", "High material wall"],
                    ["Blessed Maiden", "25 Tempest Relic, 14 Tide Remnant, 8 Gale Essence, 3 Aero Core, 1 Celestial Mark", "No extra consume listed"],
                    ["Alter Saber", "25 Dark Grail, 15 Morgan Remnant, 8 Alter Essence, 3 Corruption Core, 1 Corrupted Crown", "No extra consume listed"],
                    ["Madara", "1 Path Fragment, 3 Eternal Core, 8 Battle Sigil, 15 Power Remnant", "No extra consume listed"],
                    ["Kokushibo", "1 Moon Crest, 4 Crescent Shard, 9 Lunar Essence, 16 Demon Remnant, 25 Upper Seal", "No extra consume listed"]
                ]
            },
            {
                type: "list",
                title: "Upgrade reminders",
                items: [
                    "Some top forms need both normal upgrade materials and extra consume items, so double-check both before farming.",
                    "Strongest In History and Strongest Of Today are easy to misjudge because of their consume requirements.",
                    "Late-game forms like Anos, Alter Saber, and Kokushibo need multiple boss routes, so it helps to plan their farms alongside materials and ascension."
                ]
            }
        ]
    },
    {
        id: "ascension-guide",
        category: "Progress",
        title: "Ascension Guide",
        shortDescription: "Level targets, dungeon checks, material gates, and buffs from A1 to A10.",
        description: "Full A1 to A10 path with level targets, dungeon checks, material gates, and buff rewards.",
        docFile: "guide-docs/ascension-guide.txt",
        sourceUrl: "https://docs.google.com/document/d/1GuY7ukUzlWGMFVFQohNbl8xONJrAFJ-AsJUvJJFcYnw/edit?usp=sharing",
        searchText: "ascension guide levels dungeons buffs a1 a10 progression",
        highlights: [
            { label: "Start", value: "A1 at level 2,500" },
            { label: "Finish", value: "A10 at level 13,000" },
            { label: "Main rewards", value: "Money, gems, luck, CDR" }
        ],
        sections: [
            {
                type: "table",
                title: "Ascension path",
                columns: ["Tier", "Level target", "Combat checks", "Dungeon checks", "Materials"],
                rows: [
                    ["A1", "2,500", "Kill 125 NPCs, kill 10 bosses, deal 10M damage", "None", "None"],
                    ["A2", "5,000", "Kill 400 NPCs, kill 25 bosses, deal 50M damage, use abilities 150 times", "None", "5 Void Fragment, 2 Limitless Ring"],
                    ["A3", "6,000", "Kill 500 NPCs, kill 50 bosses, use abilities 500 times, deal 250M damage", "Clear Shadow Dungeon (Easy) 10 times", "7 Dismantle Fang, 5 Dark Ring"],
                    ["A4", "7,000", "Kill 625 NPCs, kill 50 bosses, use abilities 500 times, deal 1B damage", "Clear Shadow Dungeon (Medium) 10 times", "4 Reiatsu Core, 1 Blood Ring"],
                    ["A5", "8,000", "Kill 750 NPCs, kill 150 bosses, use abilities 750 times, deal 5B damage", "Clear Shadow Dungeon (Hard) 10 times", "2 Hog Fragment, 2 Atomic Core"],
                    ["A6", "8,500", "Kill 850 NPCs, kill 250 bosses, deal 20B damage, use abilities 850 times", "Clear Rune Dungeons (Medium) 10 times and Shadow Dungeons (Medium) 5 times", "3 Blood Ring, 3 Soul Flame"],
                    ["A7", "9,000", "Kill 1,000 NPCs, kill 350 bosses, deal 75B damage, use abilities 1,000 times", "Clear Rune Dungeons (Hard) 10 times and Shadow Dungeons (Hard) 10 times", "2 Cursed Flesh, 2 Infinity Essence"],
                    ["A8", "10,000", "Kill 1,250 NPCs, kill 500 bosses, deal 350B damage, use abilities 1,200 times", "Clear Rune Dungeons (Hard) 10 times and Shadow Dungeons (Hard) 10 times", "2 Phantasm Core, 3 Slime Core"],
                    ["A9", "11,500", "Kill 1,500 NPCs, kill 700 bosses, deal 1000B damage, use abilities 1,500 times", "Hard Rune and Shadow dungeons plus 15 Medium+ Boss Rush clears", "2 Azure Heart, 2 Evolution Fragment"],
                    ["A10", "13,000", "Kill 2,000 NPCs, kill 1,000 bosses, deal 7500B damage, use abilities 2,000 times", "Hard Rune and Shadow dungeons plus Floor 75+ twice in Infinite Tower", "2 Path Fragment, 3 Corrupt Crown"]
                ]
            },
            {
                type: "cards",
                title: "Buff pattern",
                cards: [
                    {
                        title: "A1 to A5",
                        text: "Each tier gives +10% Money, +10% Gems, +2% CDR, and +5% Luck."
                    },
                    {
                        title: "A6 to A9",
                        text: "These tiers shift to +10% Money, +10% Gems, and +5% Luck."
                    },
                    {
                        title: "A10",
                        text: "Returns to +10% Money, +10% Gems, +2% CDR, and +5% Luck."
                    }
                ]
            },
            {
                type: "list",
                title: "Prep checklist before pushing higher ascension",
                items: [
                    "Save rare materials like Blood Ring, Soul Flame, Infinity Essence, Slime Core, Azure Heart, and Evolution Fragment before you hit the later tiers.",
                    "Do not wait until the last minute on Shadow and Rune Dungeon clears because they become repeating requirements.",
                    "Boss Rush and Infinite Tower become important late, so start building those clears before A9 and A10."
                ]
            }
        ]
    }
];

const state = {
    activeGuideId: guides[0].id,
    visibleGuides: [...guides],
    sourceRequestId: 0
};

const elements = {
    guideSearchInput: document.getElementById("guide-search-input"),
    guideCount: document.getElementById("guide-count"),
    guideList: document.getElementById("guide-list"),
    emptyState: document.getElementById("empty-state"),
    guideKicker: document.getElementById("guide-kicker"),
    guideTitle: document.getElementById("guide-title"),
    guideDescription: document.getElementById("guide-description"),
    guideSourceLink: document.getElementById("guide-source-link"),
    guideHighlights: document.getElementById("guide-highlights"),
    guideSections: document.getElementById("guide-sections")
};

const sourceSectionCache = new Map();

const KNOWN_TABLE_HEADERS = new Set([
    "accessory",
    "artifact set",
    "best for",
    "best for melee",
    "best for sword",
    "best main stats",
    "best options",
    "best use",
    "buffs",
    "build",
    "build type",
    "combat checks",
    "combat requirements",
    "consume note",
    "dungeon checks",
    "dungeon requirements",
    "fallback",
    "fallback option",
    "how to get",
    "how to level",
    "how to obtain",
    "haki",
    "item",
    "items",
    "level target",
    "location",
    "location source",
    "main stat focus",
    "materials",
    "materials needed",
    "max level",
    "maximum",
    "minimum",
    "notes",
    "rarity",
    "recommended set",
    "rune",
    "set",
    "slot",
    "source",
    "stat effect",
    "sub stat",
    "sub stat priority",
    "system",
    "tier",
    "unit form",
    "use priority",
    "weapon",
    "weapons",
    "where to farm",
    "why it matters",
    "why it stands out"
]);

function normalizeGuideSourceText(text) {
    return text
        .replace(/^\uFEFF/, "")
        .replace(/\r\n/g, "\n")
        .trim();
}

function normalizeHeaderCell(text) {
    return text
        .toLowerCase()
        .replace(/[/-]+/g, " ")
        .replace(/[^a-z0-9%/+&-]+/g, " ")
        .trim();
}

function cleanSourceCell(text) {
    return text
        .replace(/^\t+/, "")
        .replace(/\s+/g, " ")
        .trim();
}

function getNextNonEmptyLine(lines, startIndex) {
    for (let index = startIndex; index < lines.length; index += 1) {
        if (lines[index].trim()) {
            return {
                index,
                raw: lines[index],
                trimmed: lines[index].trim()
            };
        }
    }

    return null;
}

function isBulletLine(text) {
    return /^[·•*-]\s+/.test(text);
}

function isNumberedHeading(text) {
    return /^\d+\s*[.)]\s+/.test(text);
}

function cleanSectionTitle(text) {
    return text
        .replace(/^\d+\s*[.)]\s*/, "")
        .replace(/\s+/g, " ")
        .trim();
}

function looksLikeDocTitle(text, guide) {
    const normalizedLine = cleanSectionTitle(text).toLowerCase();
    const normalizedGuide = guide.title.toLowerCase().replace(/\s*&\s*/g, " ");

    return normalizedLine.includes("sailor piece")
        || normalizedGuide === normalizedLine
        || normalizedGuide.includes(normalizedLine)
        || normalizedLine.includes(normalizedGuide);
}

function isHeadingCandidate(lines, index) {
    const raw = lines[index];
    const text = raw.trim();
    const nextLine = getNextNonEmptyLine(lines, index + 1);

    if (!text || isBulletLine(text)) {
        return false;
    }

    if (nextLine && /^\t+/.test(nextLine.raw) && !isNumberedHeading(text)) {
        return false;
    }

    if (isNumberedHeading(text)) {
        return true;
    }

    if (!/[a-z]/i.test(text) || text.length > 72 || text.split(/\s+/).length > 8) {
        return false;
    }

    if (/[.!?]$/.test(text)) {
        return false;
    }

    return true;
}

function isTableStart(lines, index) {
    const text = lines[index].trim();
    const nextLine = getNextNonEmptyLine(lines, index + 1);

    return Boolean(
        text
        && !isBulletLine(text)
        && nextLine
        && /^\t+/.test(nextLine.raw)
    );
}

function scoreHeaderLabel(text) {
    const normalized = normalizeHeaderCell(text);

    if (!normalized) {
        return -10;
    }

    let score = KNOWN_TABLE_HEADERS.has(normalized) ? 4 : 0;

    if (/^[a-z]+(?: [a-z0-9/+&-]+){0,3}$/i.test(normalized) && normalized.length <= 28) {
        score += 1;
    }

    if (/[.!?]/.test(text) || /drop|buy|requires|reward|default|under \d|around \d|clear |kill |deal /i.test(normalized)) {
        score -= 4;
    }

    if (/^(s\+|s|a|b|c|a\d+|[0-9x%]+)$/i.test(normalized)) {
        score -= 3;
    }

    if (/[,;]/.test(text)) {
        score -= 1;
    }

    return score;
}

function inferColumnCount(cells) {
    let bestColumnCount = 2;
    let bestScore = Number.NEGATIVE_INFINITY;
    const maxColumnCount = Math.min(6, Math.floor(cells.length / 2));

    for (let columnCount = 2; columnCount <= maxColumnCount; columnCount += 1) {
        if (cells.length % columnCount !== 0) {
            continue;
        }

        const rowCount = cells.length / columnCount;
        const headerScores = cells.slice(0, columnCount).map(scoreHeaderLabel);
        const strongHeaders = headerScores.filter(score => score >= 4).length;
        const secondRowScores = cells.slice(columnCount, columnCount * 2).map(scoreHeaderLabel);
        const secondRowPenalty = secondRowScores.reduce((sum, score) => sum + Math.max(score, 0), 0);
        const totalScore = headerScores.reduce((sum, score) => sum + score, 0)
            + strongHeaders * 2
            + rowCount
            - secondRowPenalty;

        if (totalScore > bestScore) {
            bestScore = totalScore;
            bestColumnCount = columnCount;
        }
    }

    return bestColumnCount;
}

function inferTableTitle(guide, columns, sectionIndex) {
    const key = columns.map(column => normalizeHeaderCell(column)).join("|");

    if (key.startsWith("weapon|rarity|location|how to get")) {
        return "Full weapon list";
    }

    if (key.startsWith("unit form|materials needed|consume note")) {
        return "Full unit upgrade list";
    }

    if (key.startsWith("tier|level target")) {
        return "Full ascension table";
    }

    if (key.startsWith("item|rarity|how to obtain")) {
        return "Complete item list";
    }

    if (key.startsWith("rune|stat effect")) {
        return "Rune effects";
    }

    if (key.startsWith("accessory|how to get")) {
        return "Accessory list";
    }

    if (key.startsWith("tier|items")) {
        return "Community tier list";
    }

    if (key.startsWith("build type|best options|notes")) {
        return "Build comparison";
    }

    if (key.startsWith("haki|location|max level")) {
        return "Haki progression";
    }

    if (key.startsWith("slot|best main stats")) {
        return "Main stat slots";
    }

    if (key.startsWith("sub stat|minimum|maximum|best use")) {
        return "Sub-stat ranges";
    }

    if (key.startsWith("set|best for|why it stands out")) {
        return "Artifact set breakdown";
    }

    return sectionIndex === 1
        ? `${guide.title} details`
        : `More ${guide.title.toLowerCase()} details`;
}

function looksLikeEmbeddedTableStart(lines, index, currentCells) {
    if (!/^\t+/.test(lines[index]) || currentCells.length < 4) {
        return false;
    }

    const currentColumnCount = inferColumnCount(currentCells);
    if (currentCells.length % currentColumnCount !== 0) {
        return false;
    }

    const candidateHeaders = [];
    let probeIndex = index;

    while (probeIndex < lines.length && candidateHeaders.length < 4) {
        const raw = lines[probeIndex];
        const text = raw.trim();

        if (!text || !/^\t+/.test(raw)) {
            break;
        }

        candidateHeaders.push(cleanSourceCell(text));
        probeIndex += 1;
    }

    if (candidateHeaders.length < 2) {
        return false;
    }

    const strongHeaderCount = candidateHeaders
        .slice(0, 4)
        .filter(label => scoreHeaderLabel(label) >= 4)
        .length;

    return strongHeaderCount >= 2 && scoreHeaderLabel(candidateHeaders[0]) >= 4;
}

function parseTableBlock(lines, startIndex) {
    const cells = [cleanSourceCell(lines[startIndex])];
    let currentCellIndex = 0;
    let index = startIndex + 1;

    while (index < lines.length) {
        const raw = lines[index];
        const text = raw.trim();
        const nextLine = getNextNonEmptyLine(lines, index + 1);

        if (!text) {
            break;
        }

        if (/^\t+/.test(raw)) {
            if (looksLikeEmbeddedTableStart(lines, index, cells)) {
                break;
            }

            cells.push(cleanSourceCell(text));
            currentCellIndex = cells.length - 1;
            index += 1;
            continue;
        }

        if (cells.length > 1 && nextLine && /^\t+/.test(nextLine.raw)) {
            break;
        }

        if (cells.length > 1 && isHeadingCandidate(lines, index)) {
            break;
        }

        cells[currentCellIndex] = `${cells[currentCellIndex]}\n${cleanSourceCell(text)}`;
        index += 1;
    }

    const columnCount = inferColumnCount(cells);
    const rows = [];

    for (let cellIndex = 0; cellIndex < cells.length; cellIndex += columnCount) {
        rows.push(cells.slice(cellIndex, cellIndex + columnCount));
    }

    return {
        block: {
            type: "table",
            columns: rows[0],
            rows: rows.slice(1)
        },
        nextIndex: index
    };
}

function parseListBlock(lines, startIndex) {
    const items = [];
    let currentItem = "";
    let index = startIndex;

    while (index < lines.length) {
        const raw = lines[index];
        const text = raw.trim();

        if (!text) {
            break;
        }

        if (isBulletLine(text)) {
            if (currentItem) {
                items.push(currentItem);
            }

            currentItem = text.replace(/^[·•*-]\s*/, "").trim();
            index += 1;
            continue;
        }

        if (isHeadingCandidate(lines, index) || isTableStart(lines, index)) {
            break;
        }

        currentItem = currentItem
            ? `${currentItem} ${cleanSourceCell(text)}`
            : cleanSourceCell(text);
        index += 1;
    }

    if (currentItem) {
        items.push(currentItem);
    }

    return {
        block: {
            type: "list",
            items
        },
        nextIndex: index
    };
}

function parseParagraphBlock(lines, startIndex) {
    const parts = [];
    let index = startIndex;

    while (index < lines.length) {
        const text = lines[index].trim();

        if (!text) {
            break;
        }

        if (parts.length > 0 && (isHeadingCandidate(lines, index) || isTableStart(lines, index) || isBulletLine(text))) {
            break;
        }

        parts.push(cleanSourceCell(text));
        index += 1;
    }

    return {
        block: {
            type: "paragraph",
            text: parts.join(" ")
        },
        nextIndex: index
    };
}

function inferAutoSectionTitle(guide, block, sectionIndex) {
    if (block.type === "table") {
        return inferTableTitle(guide, block.columns, sectionIndex);
    }

    return sectionIndex === 1
        ? "Guide overview"
        : `More ${guide.title.toLowerCase()} details`;
}

function parseGuideSourceIntoSections(text, guide) {
    const lines = normalizeGuideSourceText(text)
        .split("\n")
        .map(line => line.replace(/\u00a0/g, " ").trimEnd());

    const sections = [];
    let currentSection = null;
    let autoSectionCount = 0;
    let index = 0;
    let sawBlank = false;

    while (index < lines.length && !lines[index].trim()) {
        index += 1;
    }

    if (index < lines.length && looksLikeDocTitle(lines[index].trim(), guide) && !isTableStart(lines, index)) {
        index += 1;
    }

    function pushCurrentSection() {
        if (!currentSection || currentSection.blocks.length === 0) {
            return;
        }

        sections.push({
            type: "rich",
            title: currentSection.title,
            blocks: currentSection.blocks
        });
        currentSection = null;
    }

    function appendBlock(block) {
        const lastBlock = currentSection && currentSection.blocks[currentSection.blocks.length - 1];
        const shouldStartFreshAutoSection = currentSection
            && !currentSection.explicit
            && currentSection.blocks.length > 0
            && (sawBlank || (lastBlock && lastBlock.type === "table" && block.type === "table"));

        if (!currentSection || shouldStartFreshAutoSection) {
            if (shouldStartFreshAutoSection) {
                pushCurrentSection();
            }

            autoSectionCount += 1;
            currentSection = {
                title: inferAutoSectionTitle(guide, block, autoSectionCount),
                blocks: [block],
                explicit: false
            };
            sawBlank = false;
            return;
        }

        currentSection.blocks.push(block);
        sawBlank = false;
    }

    while (index < lines.length) {
        const text = lines[index].trim();

        if (!text) {
            sawBlank = true;
            index += 1;
            continue;
        }

        if (isHeadingCandidate(lines, index)) {
            pushCurrentSection();
            currentSection = {
                title: cleanSectionTitle(text),
                blocks: [],
                explicit: true
            };
            sawBlank = false;
            index += 1;
            continue;
        }

        if (isTableStart(lines, index)) {
            const { block, nextIndex } = parseTableBlock(lines, index);
            appendBlock(block);
            index = nextIndex;
            continue;
        }

        if (isBulletLine(text)) {
            const { block, nextIndex } = parseListBlock(lines, index);
            appendBlock(block);
            index = nextIndex;
            continue;
        }

        const { block, nextIndex } = parseParagraphBlock(lines, index);
        appendBlock(block);
        index = nextIndex;
    }

    pushCurrentSection();
    return sections;
}

function createGuideButton(guide) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.guideId = guide.id;

    button.className = "guide-button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "guide-panel");
    button.innerHTML = `
        <div class="guide-button-top">
            <span>${guide.category}</span>
        </div>
        <strong>${guide.title}</strong>
        <p>${guide.shortDescription}</p>
    `;

    button.addEventListener("click", () => setActiveGuide(guide.id, true));
    return button;
}

function renderGuideList() {
    const buttons = state.visibleGuides.map(guide => createGuideButton(guide));
    elements.guideList.replaceChildren(...buttons);
    elements.emptyState.hidden = buttons.length > 0;
}

function renderGuideCount() {
    const visible = state.visibleGuides.length;
    const total = guides.length;
    elements.guideCount.textContent = visible === total
        ? `Showing all ${total} guides`
        : `Showing ${visible} of ${total} guides`;
}

function updateButtonState() {
    const allButtons = document.querySelectorAll("[data-guide-id]");
    allButtons.forEach(button => {
        const isActive = button.dataset.guideId === state.activeGuideId;
        button.classList.toggle("is-active", isActive && button.classList.contains("guide-button"));
        if (button.classList.contains("guide-button")) {
            button.setAttribute("aria-selected", String(isActive));
            button.setAttribute("tabindex", isActive ? "0" : "-1");
        }
    });
}

function renderHighlights(guide) {
    const cards = guide.highlights.map(highlight => {
        const card = document.createElement("article");
        card.className = "highlight-card";
        card.innerHTML = `
            <span>${highlight.label}</span>
            <strong>${highlight.value}</strong>
        `;
        return card;
    });

    elements.guideHighlights.replaceChildren(...cards);
}

function appendSectionBlock(container, block) {
    if (block.type === "paragraph") {
        const paragraph = document.createElement("p");
        paragraph.className = "section-paragraph";
        paragraph.textContent = block.text;
        container.appendChild(paragraph);
        return;
    }

    if (block.type === "list") {
        const list = document.createElement("ul");
        list.className = "section-list";

        block.items.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);
        });

        container.appendChild(list);
        return;
    }

    if (block.type === "cards") {
        const grid = document.createElement("div");
        grid.className = "section-grid";

        block.cards.forEach(card => {
            const item = document.createElement("div");
            item.className = "mini-panel";
            item.innerHTML = `
                <strong>${card.title}</strong>
                <p>${card.text}</p>
            `;
            grid.appendChild(item);
        });

        container.appendChild(grid);
        return;
    }

    if (block.type === "table") {
        const wrap = document.createElement("div");
        wrap.className = "table-wrap";

        const table = document.createElement("table");
        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        block.columns.forEach(column => {
            const th = document.createElement("th");
            th.textContent = column;
            headerRow.appendChild(th);
        });

        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");
        block.rows.forEach(row => {
            const tr = document.createElement("tr");
            row.forEach(cellValue => {
                const td = document.createElement("td");
                td.textContent = cellValue;
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });

        table.appendChild(tbody);
        wrap.appendChild(table);
        container.appendChild(wrap);
    }
}

function createSection(section) {
    const article = document.createElement("article");
    article.className = "section-card";

    const title = document.createElement("h3");
    title.textContent = section.title;
    article.appendChild(title);

    if (section.type === "rich") {
        const body = document.createElement("div");
        body.className = "section-body";

        section.blocks.forEach(block => appendSectionBlock(body, block));
        article.appendChild(body);
        return article;
    }

    appendSectionBlock(article, section);
    return article;
}

async function renderSections(guide) {
    const requestId = ++state.sourceRequestId;
    const baseSections = guide.sections.map(createSection);
    const cachedSourceSections = sourceSectionCache.get(guide.docFile);

    if (cachedSourceSections) {
        const allSections = [...guide.sections, ...cachedSourceSections].map(createSection);
        elements.guideSections.replaceChildren(...allSections);
        return;
    }

    const loadingSection = createSection({
        type: "rich",
        title: "More community details",
        blocks: [
            {
                type: "paragraph",
                text: "Loading the full community guide into this tab..."
            }
        ]
    });
    elements.guideSections.replaceChildren(...baseSections, loadingSection);

    try {
        const response = await fetch(guide.docFile);
        if (!response.ok) {
            throw new Error(`Failed to load ${guide.docFile}`);
        }

        const sourceSections = parseGuideSourceIntoSections(await response.text(), guide);
        sourceSectionCache.set(guide.docFile, sourceSections);

        if (requestId !== state.sourceRequestId || state.activeGuideId !== guide.id) {
            return;
        }

        const allSections = [...guide.sections, ...sourceSections].map(createSection);
        elements.guideSections.replaceChildren(...allSections);
    } catch (_error) {
        if (requestId !== state.sourceRequestId || state.activeGuideId !== guide.id) {
            return;
        }

        elements.guideSections.replaceChildren(...baseSections);
    }
}

function setActiveGuide(guideId, updateHash) {
    const guide = guides.find(item => item.id === guideId);
    if (!guide) {
        return;
    }

    state.activeGuideId = guide.id;
    elements.guideKicker.textContent = guide.category;
    elements.guideTitle.textContent = guide.title;
    elements.guideDescription.textContent = guide.description;
    elements.guideSourceLink.href = guide.sourceUrl;

    renderHighlights(guide);
    renderSections(guide);
    updateButtonState();

    if (updateHash) {
        window.history.replaceState(null, "", `#${guide.id}`);
    }
}

function jumpToGuide(guideId) {
    setActiveGuide(guideId, true);
    document.getElementById("guides")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function applySearchFilter() {
    const query = elements.guideSearchInput.value.trim().toLowerCase();

    state.visibleGuides = guides.filter(guide => {
        return `${guide.title} ${guide.category} ${guide.shortDescription} ${guide.searchText}`.toLowerCase().includes(query);
    });

    if (!state.visibleGuides.some(guide => guide.id === state.activeGuideId)) {
        state.activeGuideId = state.visibleGuides[0]?.id ?? guides[0].id;
    }

    renderGuideList();
    renderGuideCount();
    updateButtonState();

    if (state.visibleGuides.length > 0) {
        setActiveGuide(state.activeGuideId, false);
    } else {
        elements.guideKicker.textContent = "Guide search";
        elements.guideTitle.textContent = "No matching guide";
        elements.guideDescription.textContent = "Search by damage, materials, runes, weapons, forms, or ascension.";
        elements.guideSourceLink.href = "#guides";
        elements.guideHighlights.replaceChildren();
        elements.guideSections.replaceChildren();
    }
}

function getInitialGuideId() {
    const hash = window.location.hash.replace(/^#/, "");
    return guides.some(guide => guide.id === hash) ? hash : guides[0].id;
}

function init() {
    renderGuideList();
    renderGuideCount();

    state.activeGuideId = getInitialGuideId();
    setActiveGuide(state.activeGuideId, false);

    elements.guideSearchInput.addEventListener("input", applySearchFilter);

    document.querySelectorAll("[data-guide-jump]").forEach(button => {
        button.addEventListener("click", () => {
            jumpToGuide(button.dataset.guideJump);
        });
    });

    window.addEventListener("hashchange", () => {
        const guideId = getInitialGuideId();
        if (!state.visibleGuides.some(guide => guide.id === guideId)) {
            elements.guideSearchInput.value = "";
            applySearchFilter();
        }
        setActiveGuide(guideId, false);
    });
}

init();
