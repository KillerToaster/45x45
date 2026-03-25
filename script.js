//Game Data
const categories = [
    {
      name: "Apples",
      items: [
        "Honeycrisp",
        "Golden Delicious",
        "Granny Smith",
        "Red Delicious",
        "Gala",
        "Cosmic Crisp",
        "Envy",
        "Jazz",
        "Pink Lady",
        "SugarBee",
        "Braeburn",
        "Pink Pearl",
        "EverCrisp",
        "SweeTango",
        "Kanzi",
        "Lucy Glo",
        "Opal",
        "Wild Twist",
        "SnapDragon",
        "Rave",
        "Ludacrisp",
        "Kssabel Rouge",
        "Aura",
        "King David",
        "Ambrosia",
        "Candy Crisp",
        "Ruby Frost",
        "Cripps Red",
        "Empire",
        "WineCrisp",
        "Juici",
        "Macoun",
        "Lemonade",
        "SnowSweet",
        "Blondee",
        "Pazazz",
        "Ruby Jon",
        "Sunrise Magic",
        "Green Dragon",
        "Rockit",
        "Jonagold",
        "Fuji",
        "Cortland",
        "McIntosh",
        "Baldwin"
      ]
    },
    {
        name: "DC Characters",
        items: [
          "Batman",
          "Superman",
          "Nightwing",
          "Wonder Woman",
          "Green Lantern",
          "Martian Manhunter",
          "The Flash",
          "Commissioner Gordon",
          "Lois Lane",
          "Robin",
          "Black Canary",
          "Batgirl",
          "Aquaman",
          "Cyborg",
          "Joker",
          "Green Arrow",
          "Lex Luthor",
          "Jimmy Olsen",
          "Power Girl",
          "Catwoman",
          "Atom",
          "Starfire",
          "Beast Boy",
          "John Constantine",
          "Arsenal",
          "Harvey Bullock",
          "Hawkman",
          "Elongated Man",
          "Penguin",
          "Zatanna",
          "Raven",
          "Booster Gold",
          "Darkseid",
          "Supergirl",
          "Two-Face",
          "Huntress",
          "Poison Ivy",
          "Harley Quinn",
          "Plastic Man",
          "Hawkgirl",
          "Blue Beetle",
          "Scarecrow",
          "Mr. Terrific",
          "Mr. Miracle",
          "Big Barda"
        ]
      },
      {
        name: "Grape Varieties",
        items: [
          "Cabernet Sauvignon",
          "Bordeaux",
          "Pinot Noir",
          "Sangiovese",
          "Riesling",
          "Chardonnay",
          "Nebbiolo",
          "Sauvignon Blanc",
          "Gamay",
          "Albarino",
          "Barbera",
          "Bual",
          "Dolcetto",
          "Edelzwicker",
          "Fiano",
          "Furmint",
          "Grüner Veltliner",
          "Inzolia",
          "Irsay Oliver",
          "Juhfark",
          "Kerner",
          "Lagrein",
          "Loureiro",
          "Malbec",
          "Merlot",
          "Nero d'Avola",
          "Orange Muscat",
          "Pecorino",
          "Primitivo",
          "Quagliano",
          "Roussanne",
          "Syrah",
          "Trebbiano",
          "Uva di Troia",
          "Vermentino",
          "Viognier",
          "Welschriesling",
          "Xinomavro",
          "Zenit",
          "Zinfandel",
          "Zweigelt",
          "Pinot Grigio",
          "Lambrusco",
          "Barbarossa",
          "Rioja"
        ]
      },
      {
        name: "Languages",
        items: [
            "Mandarin",
            "Spanish",
            "English",
            "Hindi",
            "Portuguese",
            "Bengali",
            "Russian",
            "Japanese",
            "Punjabi",
            "Vietnamese",
            "Arabic",
            "Turkish",
            "Korean",
            "Urdu",
            "German",
            "Indonesian",
            "French",
            "Javanese",
            "Italian",
            "Tagalog",
            "Farsi",
            "Cantonese",
            "Swahili",
            "Telugu",
            "Hausa",
            "Catalan",
            "Quechua",
            "Armenian",
            "Greek",
            "Latin",
            "Romanian",
            "Danish",
            "Hebrew",
            "Albanian",
            "Latvian",
            "Malagasy",
            "Maltese",
            "Mongolian",
            "Serbian",
            "Polish",
            "Thai",
            "Bosnian",
            "Icelandic",
            "Esperanto",
            "Maori"
        ]
    },
    {
        name: "Sherlock Holmes Stories",
        items: [
            "A Study in Scarlet",
            "The Sign of the Four",
            "The Hound of the Baskervilles",
            "The Valley of Fear",
            "A Scandal in Bohemia",
            "The Red-Handed League",
            "A Case of Identity",
            "The Boscombe Valley Mystery",
            "The Five Orange Pips",
            "The Man with the Twisted Lip",
            "The Problem of Thor Bridge",
            "The Blue Carbuncle",
            "The Speckled Band",
            "The Engineer's Thumb",
            "The Noble Bachelor",
            "The Beryl Coronet",
            "The Copper Beeches",
            "Silver Blaze",
            "The Cardboard Box",
            "The Yellow Face",
            "The Stockbroker's Clerk",
            "The Gloria Scott",
            "The Musgrave Ritual",
            "The Reigate Squire",
            "The Crooked Man",
            "The Resident Patient",
            "The Greek Interpreter",
            "The Naval Treaty",
            "The Final Problem",
            "The Empty House",
            "The Norwood Builder",
            "The Dancing Men",
            "The Solitary Cyclist",
            "The Priory School",
            "Black Peter",
            "Charles Augustus Milverton",
            "The Six Napoleons",
            "The Three Students",
            "The Golden Pince-Nez",
            "The Missing Three-Quarter",
            "The Abbey Grange",
            "The Second Stain",
            "Wisteria Lodge",
            "The Red Circle",
            "The Dying Detective"
        ]
    },
    {
        name: "Dinosaurs",
        items: [
            "Argentinosaurus",
            "Tyrannosaurus rex",
            "Velociraptor",
            "Stegosaurus",
            "Triceratops",
            "Brachiosaurus",
            "Allosaurus",
            "Diplodocus",
            "Spinosaurus",
            "Carnotaurus",
            "Oviraptor",
            "Ankylosaurus",
            "Parasaurolophus",
            "Ceratosaurus",
            "Dilophosaurus",
            "Caudipteryx",
            "Herrerasaurus",
            "Pachycephalosaurus",
            "Microraptor",
            "Chasmosaurus",
            "Deinonychus",
            "Megalosaurus",
            "Kosmoceratops",
            "Archaeopteryx",
            "Maiasura",
            "Corythosaurus",
            "Daspletosaurus",
            "Einiosaurus",
            "Lesothosaurus",
            "Ornithomimus",
            "Therizinosaurus",
            "Nodosaurus",
            "Cryolophosaurus",
            "Oryctodromeus",
            "Rhabdodon",
            "Riojasaurus",
            "Sauroposeidon",
            "Jaxartosaurus",
            "Kentosaurus",
            "Stygimoloch",
            "Styracosaurus",
            "Sinotyrannus",
            "Hadrosaurus",
            "Saurornitholestes",
            "Heterodontosaurus"
        ]
    },
    {
        name: "Pokémon",
        items: [
            "Flygon",
            "Cyndaquil",
            "Squirtle",
            "Snorlax",
            "Eevee",
            "Tyranitar",
            "Gyarados",
            "Lucario",
            "Gengar",
            "Bulbasaur",
            "Pikachu",
            "Charizard",
            "Bellsprout",
            "Ponyta",
            "Chikorita",
            "Marowak",
            "Mareep",
            "Sudowoodo",
            "Mudkip",
            "Ludicolo",
            "Cacnea",
            "Barboach",
            "Chimecho",
            "Relicanth",
            "Turtwig",
            "Bastiodon",
            "Musharna",
            "Archeops",
            "Minccino",
            "Chandelure",
            "Haxorus",
            "Druddigon",
            "Volcarona",
            "Pidgey",
            "Vulpix",
            "Arcanine",
            "Machamp",
            "Farfetch'd",
            "Rhyhorn",
            "Porygon",
            "Dratini",
            "Noctowl",
            "Xatu",
            "Wooper",
            "Joltik"
        ]
    },
    {
        name: "Greek Gods",
        items: [
            "Zeus",
            "Hera",
            "Athena",
            "Apollo",
            "Poseidon",
            "Ares",
            "Artemis",
            "Demeter",
            "Aphrodite",
            "Dionysus",
            "Hermes",
            "Hephaestus",
            "Kronos",
            "Charon",
            "Asclepius",
            "Aeolus",
            "Boreas",
            "Eros",
            "Erebus",
            "Hades",
            "Helios",
            "Hypnos",
            "Kratos",
            "Morpheus",
            "Priapus",
            "Thanatos",
            "Zephyrus",
            "Pan",
            "Paean",
            "Momus",
            "Iapetus",
            "Hymenaios",
            "Eurus",
            "Deimos",
            "Alastor",
            "Hestia",
            "Persephone",
            "Limos",
            "Tethys",
            "Leto",
            "Thetis",
            "Gaia",
            "Nyx",
            "Iris",
            "Nike"
        ]
    },
    {
        name: "Condiments",
        items: [
            "Ketchup",
            "Mustard",
            "Mayonnaise",
            "Relish",
            "BBQ Sauce",
            "Hot Sauce",
            "Soy Sauce",
            "Worcestershire Sauce",
            "Steak Sauce",
            "Tartar Sauce",
            "Ranch Dressing",
            "Blue Cheese Dressing",
            "Thousand Island Dressing",
            "Honey Mustard",
            "Sriracha",
            "Chili Oil",
            "Hoisin Sauce",
            "Oyster Sauce",
            "Teriyaki Sauce",
            "Fish Sauce",
            "Au Jus",
            "Hummus",
            "Tzatziki",
            "Pesto",
            "Chimichurri",
            "Aioli",
            "Alfredo",
            "Harissa",
            "Sambal",
            "Gochujang",
            "Mango Chutney",
            "Wasabi",
            "Salsa",
            "Pico de Gallo",
            "Guacamole",
            "Gravy",
            "Honey",
            "Malt Vinegar",
            "Cocktail Sauce",
            "XO Sauce",
            "Balsamic Vinegar",
            "Brown Sauce",
            "Hollandaise",
            "Marinara",
            "Béarnaise"
        ]
    },
    {
        name: "Landforms",
        items: [
            "Archipelago",
            "Atoll",
            "Arch",
            "Bay",
            "Beach",
            "Channel",
            "Cape",
            "Cliff",
            "Cove",
            "Estuary",
            "Fjord",
            "Gulf",
            "Inlet",
            "Island",
            "Isthmus",
            "Lagoon",
            "Peninsula",
            "Shoal",
            "Sound",
            "Strait",
            "Canyon",
            "Cave",
            "Ridge",
            "Gulch",
            "Mesa",
            "Butte",
            "Valley",
            "Arroyo",
            "Waterfall",
            "River",
            "Basin",
            "Crater",
            "Lake",
            "Mountain",
            "Glacier",
            "Hill",
            "Esker",
            "Ravine",
            "Volcano",
            "Sinkhole",
            "Plain",
            "Ocean",
            "Bayou",
            "Nunatak",
            "Abyssal Fan"
        ]
    },
    {
        name: "Rivers",
        items: [
            "Nile",
            "Amazon",
            "Yangtze",
            "Yenisey",
            "Huang He",
            "Ob-Irtysh",
            "Congo",
            "Amur-Argun",
            "Lena",
            "Mississippi",
            "Río de la Plata",
            "Mekong",
            "Mackenzie",
            "Niger",
            "Brahmaputra",
            "Murray",
            "Tocantins",
            "Volga",
            "Shatt al-Arab",
            "Euphrates",
            "Tigris",
            "Madeira",
            "Purús",
            "Yukon",
            "Indus",
            "São Francisco",
            "Syr Darya",
            "Salween",
            "Saint Lawrence",
            "Rio Grande",
            "Lower Tunguska",
            "Colorado",
            "Danube",
            "Irrawaddy River",
            "Zambezi",
            "Vilyuy",
            "Ganges",
            "Limpopo",
            "Platte",
            "Rhine",
            "Wu",
            "Gambia",
            "Tennessee",
            "Gila",
            "Senegal"
        ]
    },
    {
        name: "Board Games",
        items: [
            "Chess",
            "Monopoly",
            "Scrabble",
            "Risk",
            "Settlers of Catan",
            "Clue",
            "Ticket to Ride",
            "Uno",
            "Battleship",
            "Apples to Apples",
            "Dominion",
            "Puerto Rico",
            "Yahtzee",
            "Trivial Pursuit",
            "Stratego",
            "Checkers",
            "Sorry!",
            "Agricola",
            "Carcassonne",
            "Pictionary",
            "Pandemic",
            "Connect Four",
            "Go",
            "Backgammon",
            "Codenames",
            "The Game of Life",
            "Candyland",
            "Cosmic Encounter",
            "Small World",
            "Chinese Checkers",
            "Cranium",
            "Don't Break the Ice",
            "Scattergories",
            "Dixit",
            "Mahjong",
            "Dominoes",
            "Cards Against Humanity",
            "Guess Who?",
            "Othello",
            "Mancala",
            "Chutes-And-Ladders",
            "Operation",
            "Wits & Wagers",
            "Root",
            "Munchkin"
        ]
    },
    {
        name: "Artists",
        items: [
            "Max Ernst",
            "Joan Miró",
            "Alexander Calder",
            "Pierre-Auguste Renoir",
            "Salvador Dalí",
            "Frida Kahlo",
            "Jackson Pollock",
            "Andy Warhol",
            "Jackson Pollock",
            "Caravaggio",
            "Sandro Botticelli",
            "Hieronymus Bosch",
            "Leonardo da Vinci",
            "Edgar Degas",
            "Artemisia Gentileschi",
            "Michelangelo",
            "Titian",
            "Raphael",
            "Joseph Mallord Turner",
            "Pieter Bruegel the Elder",
            "Edvard Munch",
            "Peter Paul Rubens",
            "Diego Velázquez",
            "Rembrandt",
            "Johannes Vermeer",
            "John Singer Sargent",
            "Paul Klee",
            "Thomas Gainsborough",
            "Francisco de Goya",
            "Gustave Courbet",
            "Édouard Manet",
            "Claude Monet",
            "Vincent van Gogh",
            "Georges Seurat",
            "Gustav Klimt",
            "Wassily Kandinsky",
            "Henri Matisse",
            "John William Waterhouse",
            "Pablo Picasso",
            "Edward Hopper",
            "Camille Pissarro",
            "Marc Chagall",
            "Marcel Duchamp",
            "Paul Cézanne",
            "Jacques-Louis David"
        ]
    },
    {
        name: "Video Games",
        items: [
            "Super Mario Bros.",
            "The Legend of Zelda",
            "Bioshock",
            "Asteroids",
            "Tetris",
            "GoldenEye 007",
            "World of Warcraft",
            "Doom",
            "Portal",
            "Donkey Kong",
            "Half-Life",
            "Ms. Pac-Man",
            "Grand Theft Auto V",
            "Street Fighter",
            "Pong",
            "Batman: Arkham City",
            "Skyrim: Oblivion",
            "Counter-Strike",
            "Super Metroid",
            "Halo",
            "Metal Gear Solid",
            "Sonic the Hedgehog",
            "Flappy Bird",
            "Angry Birds",
            "Deus Ex",
            "Kingdom Hearts",
            "Pokemon Yellow",
            "Gauntlet",
            "Civilization III",
            "Minecraft",
            "Candy Crush",
            "Wii Sports",
            "Silent Hill",
            "Left 4 Dead",
            "The Sims",
            "Galaga",
            "Guitar Hero II",
            "Burgertime",
            "Fortnite",
            "Kirby's Dream Land",
            "Fable",
            "Scribblenauts",
            "Team Fortress 2",
            "Just Dance",
            "Animal Crossing"
        ]
    },
    {
        name: "National Parks",
        items: [
            "Acadia",
            "Yosemite",
            "Arches",
            "Badlands",
            "Biscayne",
            "Big Bend",
            "Bryce Canyon",
            "Canyonlands",
            "Capitol Reef",
            "Carlsbad Caverns",
            "Congaree",
            "Channel Islands",
            "Dry Tortugas",
            "Everglades",
            "Glacier Bay",
            "Crater Lake",
            "Death Valley",
            "Cuyahoga Valley",
            "Gates of the Arctic",
            "Grand Canyon",
            "Grand Teton",
            "Great Basin",
            "Great Sand Dunes",
            "Great Smoky Mountains",
            "Guadalupe Mountains",
            "Haleakalā",
            "Hawai'i Volcanoes",
            "Indiana Dunes",
            "Isle Royale",
            "Joshua Tree",
            "Kenai Fjords",
            "Katmai",
            "Kobuk Valley",
            "Kings Canyon",
            "Lake Clark",
            "Mammoth Cave",
            "Mesa Verde",
            "Mt. Rainier",
            "North Cascades",
            "Pinnacles",
            "Petrified Forest",
            "Redwood",
            "Saguaro",
            "Shenandoah",
            "Yellowstone"
        ]
    },
    {
        name: "Emoticons",
        items: [
            "¯\\_(ツ)_/¯",
            ":)",
            ":(",
            ":D",
            ":'(",
            ">:)",
            ":O",
            ":3",
            ":-*",
            ";)",
            ":P",
            ":/",
            ":|",
            ":X",
            "8===D",
            "<3",
            "><>",
            "\\o",
            "o7",
            "x_x",
            "T_T",
            "O_o",
            ">.<",
            "o/\\o",
            "( ͡° ͜ʖ ͡°)",
            "(◕‿◕✿)",
            "ʕ •ᴥ•ʔ",
            "(・_・;)",
            "(-_-)zzz",
            "(?_?)",
            "(@_@)",
            "(；一_一)",
            "（ ﾟ Дﾟ)",
            "<コ:彡",
            "=D",
            ";(",
            "XD",
            "DX",
            "XP",
            "',:^I",
            ">;3",
            "B)",
            ";^)",
            ">_>",
            "ಠ_ಠ"
        ]
    },
    {
        name: "Candy",
        items: [
            "Kit Kat",
            "M&Ms",
            "Lifesavers",
            "Reese's Peanut Butter Cups",
            "Hot Tamales",
            "Hershey Kisses",
            "Candy Canes",
            "Snickers",
            "Candy Corn",
            "Tootsie Rolls",
            "Butterfinger",
            "Skittles",
            "Nerds",
            "Sour Patch Kids",
            "Twix",
            "Hershey's Chocolate Bar",
            "Circus Peanuts",
            "Smarties",
            "Twizzlers",
            "Baby Ruth",
            "Whatchamacallit",
            "5th Avenue",
            "Mike and Ikes",
            "100 Grand",
            "3 Musketeers",
            "Milky Way",
            "Milk Duds",
            "Rolos",
            "Starbursts",
            "Sweet Tarts",
            "York",
            "Whoppers",
            "Jolly Ranchers",
            "Hi-Chew",
            "Toblerone",
            "Cadbury Eggs",
            "Haribo Gold-Bears",
            "Gummy Worms",
            "Ferrero Rocher",
            "Mr. Goodbar",
            "Pez",
            "Dots",
            "Peach Rings",
            "War Heads",
            "Jujubes"
        ]
    },
    {
        name: "Types of Rock",
        items: [
            "Flint",
            "Shale",
            "Limestone",
            "Travertine",
            "Sandstone",
            "Mudstone",
            "Ironstone",
            "Coal",
            "Chalk",
            "Dolomite",
            "Gneiss",
            "Quartzite",
            "Marble",
            "Phyllite",
            "Schist",
            "Slate",
            "Soapstone",
            "Tectonite",
            "Amphibolite",
            "Eclogite",
            "Mylonite",
            "Serpentinite",
            "Skarn",
            "Granulite",
            "Cataclasite",
            "Coquina",
            "Siltstone",
            "Turbidite",
            "Wackestone",
            "Marl",
            "Sylvinite",
            "Tillite",
            "Tufa",
            "Obsidian",
            "Andesite",
            "Basalt",
            "Diorite",
            "Granite",
            "Pumice",
            "Tephrite",
            "Tuff",
            "Monzonite",
            "Gabbro",
            "Icelandite",
            "Gyserite"
        ]
    },
    {
        name: "Youtubers",
        items: [
            "PewDiePie",
            "Smosh",
            "MrBeast",
            "Markiplier",
            "Dude Perfect",
            "Zach King",
            "TheOdd1sOut",
            "Jacksepticeye",
            "DanTDM",
            "Mark Rober",
            "GameTheory",
            "Doctor Mike",
            "Jaiden Animations",
            "Rhett and Link",
            "Liza Koshy",
            "Rosanna Pansino",
            "Jenna Marbles",
            "The Try Guys",
            "Dhar Mann",
            "Game Grumps",
            "TwoSetViolin",
            "Ms. Rachel",
            "AmazingPhil",
            "Dan Howell",
            "Logan Paul",
            "TommyInnit",
            "Eddsworld",
            "Fine Bros.",
            "Vsauce",
            "CaptainSparklez",
            "Zoella",
            "The Yogscast",
            "CinemaSins",
            "Nigahiga",
            "Nigel Ng",
            "SSSniperWolf",
            "Ray William Johnson",
            "KSI",
            "Jake Paul",
            "FRED",
            "Shane Dawson",
            "Annoying Orange",
            "FilmCow",
            "WatchMojo",
            "Technoblade"
        ]
    },
    {
        name: "Holidays",
        items: [
            "New Year's Day",
            "Groundhog Day",
            "Martin Luther King Day",
            "Valentine's Day",
            "Presidents Day",
            "Mardi Gras Carnival",
            "St. Patrick's Day",
            "April Fool's Day",
            "Good Friday",
            "Easter",
            "Earth Day",
            "Cinco de Mayo",
            "Mother's Day",
            "Flag Day",
            "Juneteenth",
            "Father's Day",
            "Independence Day",
            "Labor Day",
            "Halloween",
            "Veterans' Day",
            "Thanksgiving",
            "Black Friday",
            "Cyber Monday",
            "Christmas",
            "New Year's Eve",
            "Pentecost",
            "Eid al-Fitr",
            "César Chávez Day",
            "Passover",
            "Shavuot",
            "Bastille Day",
            "Pioneer Day",
            "Raksha Bandhan",
            "Rosh Hashana",
            "Ganesh Chaturthi",
            "Yom Kippur",
            "Leif Erikson Day",
            "All Saints' Day",
            "Diwali",
            "All Souls' Day",
            "Chanukah",
            "Kwanzaa",
            "Dussehra",
            "Día de Muertos",
            "Indigenous People's Day"
        ]
    },
    {
        name: "Text Speak",
        items: [
            "LOL",
            "LMAO",
            "AFAIK",
            "AFK",
            "ATM",
            "ASAP",
            "B4",
            "BC",
            "BRB",
            "BTW",
            "DIY",
            "DM",
            "EOD",
            "ETA",
            "FAQ",
            "GF",
            "GG",
            "GOAT",
            "GR8",
            "HMU",
            "IDC",
            "IDK",
            "IKR",
            "ILY",
            "IMHO",
            "IMO",
            "IRL",
            "ISTG",
            "JK",
            "WYD",
            "L84",
            "LMK",
            "NBD",
            "NGL",
            "NP",
            "NSFW",
            "NVM",
            "OMG",
            "OMW",
            "RN",
            "ROFL",
            "SMH",
            "STFU",
            "TBH",
            "TTYL"
        ]
    },
    {
        name: "Websites",
        items: [
            "google.com",
            "youtube.com",
            "facebook.com",
            "instagram.com",
            "x.com",
            "reddit.com",
            "wikipedia.com",
            "whatsapp.com",
            "bing.com",
            "myspace.com",
            "yahoo.com",
            "yandex.ru",
            "amazon.com",
            "baidu.com",
            "bet.br",
            "linkedin.com",
            "netflix.com",
            "naver.com",
            "microsoft.com",
            "weather.com",
            "twitch.tv",
            "fandom.com",
            "duckduckgo.com",
            "samsung.com",
            "ebay.com",
            "paypal.com",
            "github.com",
            "msn.com",
            "pinterest.com",
            "apple.com",
            "imdb.com",
            "quora.com",
            "nytimes.com",
            "espn.com",
            "archiveofourown.org",
            "bbc.co.uk",
            "dailymotion.com",
            "steampowered.com",
            "ecosia.org",
            "wildberries.com",
            "coolmathgames.com",
            "tumblr.com",
            "accuweather.com",
            "usps.com",
            "irhutchinson.com"
        ]
    },
    {
        name: "Roman Emperors",
        items: [
            "Caesar Augustus",
            "Tiberius",
            "Caligula",
            "Claudius",
            "Nero",
            "Galba",
            "Otho",
            "Vitellius",
            "Vespasian",
            "Titus",
            "Domitian",
            "Nerva",
            "Trajan",
            "Hadrian",
            "Antoninus Pius",
            "Marcus Aurelius",
            "Lucius Verus",
            "Commodus",
            "Septimius Severus",
            "Geta",
            "Caracalla",
            "Severus Alexander",
            "Valerian",
            "Diocletian",
            "Elagbalus",
            "Decius",
            "Pertinax",
            "Didius Julianus",
            "Macrinus",
            "Maximinus I",
            "Gordian I",
            "Gordian II",
            "Pupienus",
            "Balbinus",
            "Gordian III",
            "Philip I",
            "Trabonianus Gallus",
            "Aemilianus",
            "Silbannacus",
            "Gallienus",
            "Claudius II",
            "Quintillus",
            "Aurelian",
            "Tacitus",
            "Florianus"
        ]
    },
    {
        name: "Herbs and Spices",
        items: [
            "Allspice",
            "Aniseed",
            "Angelica",
            "Basil",
            "Cardamom",
            "Cilantro",
            "Cayenne",
            "Chervil",
            "Chicory",
            "Bay Leaf",
            "Chives",
            "Cinnamon",
            "Dill",
            "Ginger",
            "Jasmine",
            "Curry Powder",
            "Clove",
            "Coriander",
            "Cumin",
            "Juniper Berry",
            "Lavender",
            "Lemon Balm",
            "Licorice",
            "Marjoram",
            "Mustard Powder",
            "Nutmeg",
            "Oregano",
            "Safflower",
            "Parsley",
            "Black Pepper",
            "White Pepper",
            "Garlic Powder",
            "Paprika",
            "Herbes de Provence",
            "Rosemary",
            "Saffron",
            "Sage",
            "Star Anise",
            "Tarragon",
            "Thyme",
            "Turmeric",
            "Vanilla Extract",
            "Onion Powder",
            "Sesame Seed",
            "Celery Seed"
        ]
    },
    {
        name: "Soft Drinks",
        items: [
            "Barq's Root Beer",
            "Coca-Cola",
            "Fanta",
            "Fresca",
            "Inca Kola",
            "Mr. Pibb",
            "Powerade",
            "Sprite",
            "Tab",
            "Gatorade",
            "Mountain Dew",
            "Mug Root Beer",
            "Pepsi",
            "Rockstar Energy",
            "Sierra Mist",
            "Starry",
            "7 Up",
            "A&W Root Beer",
            "Canada Dry",
            "Crush",
            "Dr. Pepper",
            "Hawaiian Punch",
            "IBC Root Beer",
            "RC Cola",
            "Schweppes",
            "Squirt",
            "Sunkist",
            "La Croix",
            "Jarritos",
            "Dr Brown's",
            "Monster Energy",
            "Nehi",
            "Orangina",
            "Ramune",
            "San Pellegrino",
            "Kool-Aid",
            "Yoo-hoo",
            "Mello Yello",
            "Mirinda",
            "Seaman's",
            "Cactus Cooler",
            "Big Red",
            "Delaware Punch",
            "Hi-C",
            "Minute Maid Lemonade"
        ]
    },
    {
        name: "Toys",
        items: [
            "Lego",
            "Transformers",
            "Action Man",
            "Etch-A-Sketch",
            "Teddy Bear",
            "Rubix Cube",
            "Play-Doh",
            "Matchbox",
            "Roller Skates",
            "Yo-Yo",
            "Chemistry Set",
            "Hot Wheels",
            "Frisbee",
            "Barbie",
            "Playmobil",
            "Slinky",
            "Super Soaker",
            "Tamagotchi",
            "Space Hopper",
            "My Little Pony",
            "Mr. Potato Head",
            "Care Bears",
            "Hula Hoop",
            "Buzz Lightyear",
            "Polly Pocket",
            "Beanie Babies",
            "Furby",
            "Simon",
            "Cabbage Patch Kids",
            "Trolls",
            "Tickle Me Elmo",
            "Stretch Armstrong",
            "Beyblades",
            "Bratz",
            "Kites",
            "Pogs",
            "Littlest Pet Shop",
            "Lincoln Logs",
            "Magic 8 Ball",
            "Zhu Zhu Pets",
            "Echo Mic",
            "Doodle Bear",
            "G.I. Joe",
            "Sock Monkey",
            "Chinese Finger Trap"
        ]
    },
    {
        name: "Dessert",
        items: [
            "Cake Pop",
            "Cheesecake",
            "Linzer Torte",
            "Meringue",
            "Macarons",
            "Macaroons",
            "Fruit Tart",
            "Cream Puff",
            "Streusel",
            "Swiss Roll",
            "Tiramisu",
            "Boston Cream Pie",
            "Belgian Waffles",
            "Fudge",
            "Sugar Cookies",
            "Black and White Cookie",
            "Chocolate Chip Cookie",
            "Snickerdoodle",
            "Whoopie Pie",
            "Chocolate Pudding",
            "Banana Pudding",
            "Vanilla Pudding",
            "Berliner",
            "Apple Pie",
            "Crème brûlée",
            "Crème Caramel",
            "Flan",
            "Egg Tart",
            "Custard Pie",
            "Eclairs",
            "Frozen Yogurt",
            "Souffle",
            "Spotted Dick",
            "Beignets",
            "Jelly Donut",
            "Bear Claw",
            "Churro",
            "Crullers",
            "Funnel Cake",
            "Baked Alaska",
            "Shaved Ice",
            "Soft Serve",
            "Popsicle",
            "Affogato",
            "Baklava"
        ]
    },
    {
        name: "Animated Shows",
        items: [
            "The Simpsons",
            "Looney Tunes",
            "South Park",
            "Beavis and Butt-Head",
            "Family Guy",
            "Futurama",
            "The Flintstones",
            "Neon Genesis Evangelion",
            "Rocky and Bullwinkle",
            "Cowboy Bebop",
            "SpongeBob Squarepants",
            "Animaniacs",
            "Ducktales",
            "Justice League Unlimited",
            "Star Wars: The Clone Wars",
            "King of the Hill",
            "Speed Racer",
            "Robot Chicken",
            "School House Rock",
            "Avatar: The Last Airbender",
            "Naruto",
            "Batman Beyond",
            "The Power Puff Girls",
            "Samurai Jack",
            "Gargoyles",
            "The Jetsons",
            "Death Note",
            "Pinky and the Brain",
            "Thundercats",
            "Freakazoid!",
            "Inspector Gadget",
            "Teenage Mutant Ninja Turtles",
            "The Venture Bros.",
            "Invader Zim",
            "He-Man and the Masters of the Universe",
            "Tom and Jerry",
            "The Pink Panther Show",
            "Popeye",
            "Johnny Bravo",
            "The Boondocks",
            "Fullmetal Alchemist",
            "The Smurfs",
            "Rugrats",
            "Foster's Home for Imaginary Friends",
            "Dragon Ball Z"
        ]
    },
    {
        name: "Paintings",
        items: [
            "Mona Lisa",
            "The Old Guitarist",
            "The Last Supper",
            "The School of Athens",
            "Christina's World",
            "Whistler's Mother",
            "Cafe Terrace at Night",
            "Happy Accident on the Swing",
            "The Beheading of John the Baptist",
            "Olympia",
            "The Great Wave off Kanagawa",
            "No. 5",
            "Portrait of Madame X",
            "American Gothic",
            "The Lady of Shalott",
            "The Son of Man",
            "The Lovers",
            "The Persistence of Memory",
            "The Raft of Medusa",
            "The Birth of Venus",
            "A Sunday Afternoon on the Island of La Grande Jatte",
            "Rain's Rustle",
            "The Scream",
            "Nighthawks",
            "Liberty Leading the People",
            "The Flower Carrier",
            "Dogs Playing Poker",
            "The Creation of Adam",
            "Wanderer Above the Sea of Fog",
            "Composition II in Red, Blue, and Yellow",
            "The Kiss",
            "Girl With a Pearl Earring",
            "The Starry Night",
            "Flaming June",
            "The Treachery Of Images",
            "Lady With an Ermine",
            "The Laughing Cavalier",
            "The Storm on the Sea of Galilee",
            "Pollice Verso",
            "Water Lilies",
            "The Gleaners",
            "Napoleon Crossing the Alps",
            "The Sleeping Gypsy",
            "Washington Crossing the Delaware",
            "St. George and the Dragon"
        ]
    },
    {
        name: "Clothes",
        items: [
            "Apron",
            "Bathrobe",
            "Bell Bottoms",
            "Beret",
            "Bermuda Shorts",
            "Blazer",
            "Blouse",
            "Bomber Jacket",
            "Boots",
            "Burka",
            "Business Suit",
            "Denim Jacket",
            "Duster",
            "Flannel Shirt",
            "Flip Flops",
            "Gloves",
            "Bathing Suit",
            "Halter Top",
            "Habit",
            "Hanbok",
            "Hawaiian Shirt",
            "Hoodie",
            "Jeans",
            "Hoop Skirt",
            "Kilt",
            "Kimono",
            "Yarmulke",
            "Cocktail Dress",
            "Leather Jacket",
            "Lederhosen",
            "Leggings",
            "Miniskirt",
            "Overalls",
            "Pajamas",
            "Night Gown",
            "Palazzo Pants",
            "Parachute Pants",
            "Parka",
            "Ponchos",
            "Pinafore",
            "Sari",
            "Socks",
            "T-Shirt",
            "Sarong",
            "Shawl"
        ]
    },
    {
        name: "Prescription Drugs",
        items: [
            "Amoxicillin",
            "Atropine",
            "Alprazolam",
            "Brompheniramine",
            "Benzocaine",
            "Celecoxib",
            "Cetirizine",
            "Diazepam",
            "Dimenhydrinate",
            "Duloxetine",
            "Diphenhydramine",
            "Escitalopram",
            "Eszopiclone",
            "Erythromycin",
            "Empagliflozin",
            "Fexofenadine",
            "Fluoxetine",
            "Fluticasone",
            "Flunitrazepam",
            "Gabapentin",
            "Hydrocodone",
            "Ibuprofen",
            "Ketoconazole",
            "Lamotrigine",
            "Levocetirizine",
            "Lidocaine",
            "Linaclotide",
            "Loratadine",
            "Lumateperone",
            "Methylphenidate",
            "Morphine",
            "Mupirocin",
            "Mometasone",
            "Naloxone",
            "Naproxen",
            "Oxycodone",
            "Paracetamol",
            "Propofol",
            "Risankizumab",
            "Sertraline",
            "Ubrogepant",
            "Xylometazoline",
            "Zufrenopril",
            "Zopiclone",
            "Acetaminophen"
        ]
    },
    {
        name: "Roller Coasters",
        items: [
            "Banshee",
            "Abyss",
            "Afterburn",
            "Falcons Flight",
            "Apollo's Chariot",
            "Avalancha",
            "Behemoth",
            "The Beast",
            "Bizzaro",
            "Black Diamond",
            "Boulder Dash",
            "California Screamin'",
            "Colossos",
            "Crazy Coaster",
            "Cu Chulainn",
            "Desperado",
            "Diamondback",
            "Dodonpa",
            "Dragon Khan",
            "El Toro",
            "Expedition Geforce",
            "Flight of the Phoenix",
            "Formula Rossa",
            "Fujiyama",
            "Full Throttle",
            "Fury 325",
            "Gatekeeper",
            "Goliath",
            "Gold Striker",
            "Gravity Max",
            "Griffon",
            "Insane",
            "Intimidator",
            "Kingda Ka",
            "Leviathan",
            "Lightning Racer",
            "Mamba",
            "Matterhorn Bobsleds",
            "Millennium Force",
            "Outlaw Run",
            "VelociCoaster",
            "Rock 'N' Roller Coaster",
            "Shambhala",
            "Wicked Cyclone",
            "Vanish"
        ]
    },
    {
        name: "Classical Composers",
        items: [
            "Ludwig van Beethoven",
            "Wolfgang Amadeus Mozart",
            "Johann Sebastian Bach",
            "Pyotr Illyich Tchaikovsky",
            "Frédéric Chopin",
            "Johannes Brahms",
            "Antonio Vivaldi",
            "Franz Schubert",
            "Claude Debussy",
            "Sergei Rachmaninoff",
            "George Frideric Handel",
            "Richard Wagner",
            "Antonín Dvořák",
            "Felix Mendelssohn",
            "Giuseppe Verdi",
            "Franz Liszt",
            "Dmitri Shostakovich",
            "Joseph Haydn",
            "Igor Stravinsky",
            "Gustav Mahler",
            "Richard Strauss",
            "Robert Schumann",
            "Maurice Ravel",
            "Giacomo Puccini",
            "Edvard Grieg",
            "Jean Sibelius",
            "Sergei Prokofiev",
            "Camille Saint-Saëns",
            "Gioachino Rossini",
            "Béla Bartók",
            "Johann Strauss II",
            "Nikolai Rimsky-Korsakov",
            "Erik Satie",
            "Gabriel Fauré",
            "Claudio Monteverdi",
            "Edward Elgar",
            "Hector Berlioz",
            "Arnold Schoenberg",
            "Modest Mussorgsky",
            "Georges Bizet",
            "George Gershwin",
            "Johann Pachelbel",
            "Gustav Holst",
            "Niccoló Paganini",
            "Luigi Boccherini"
        ]
    },
    {
        name: "Computers",
        items: [
            "Apple III",
            "Amstrad/Schneider CPC6128",
            "Atari ST 1040",
            "Texas Instruments TI-99/4A",
            "BBC Micro",
            "Atari ST 520",
            "Commodore PET",
            "Commodore 4032",
            "Apple Lisa",
            "Atari 800",
            "Commodore SX-64",
            "Commodore C16",
            "Sinclair ZX81",
            "Apple Macintosh Classic",
            "Robotron KC85",
            "Acorn Archimedes",
            "IBM 7070",
            "Color Genie EG 2000",
            "Philips G 7000",
            "Univac 9300",
            "Commodore Plus/4",
            "Atari 400",
            "Commodore Amiga 4000",
            "Hewlett-Packard Mini Computer HP-3000",
            "SGI Indigo",
            "Sinclair ZX Spectrum",
            "Sun SPARCstation 1",
            "Sinclair QL",
            "Honeywell Series 16",
            "IBM MS-DOS PC",
            "Spectravideo SV 318 MK II",
            "Radio Shack Tandy TRS-80",
            "Zuse Z22",
            "Nixdorf System 820",
            "Sony Hit Bit HB-75",
            "Dick Smith Electronics VZ200",
            "Imsai 8080",
            "Osborne 1",
            "Zenith Z-100",
            "Dragon 32",
            "Tatung Einstein",
            "A&T UNIX PC",
            "Franklin ACE 2100",
            "Toshiba HX-10",
            "Apple iMac G3"
        ]
    },
    {
        name: "Art Supplies",
        items: [
            "Graphite Pencils",
            "Colored Pencils",
            "Charcoal Sticks",
            "Compressed Charcoal",
            "Pastels",
            "Oil Pastels",
            "Crayons",
            "Ink Pens",
            "Brush Pens",
            "Fountain Pens",
            "Dip Pens",
            "India Ink",
            "Acrylic Paint",
            "Oil Paint",
            "Watercolor Paint",
            "Gouache",
            "Ink Wash",
            "Paint Brushes",
            "Fan Brushes",
            "Palette Knives",
            "Paint Palettes",
            "Tracing Paper",
            "Stretched Canvas",
            "Watercolor Paper",
            "Sketchbook",
            "Drawing Paper",
            "Kneaded Eraser",
            "Vinyl Eraser",
            "Pencil Sharpener",
            "Blending Stump",
            "Fixative Spray",
            "Masking Fluid",
            "Painter's Tape",
            "Ruler",
            "T-squares",
            "Compass",
            "Stencil",
            "Easel",
            "Spray Paint",
            "Airbrush Kit",
            "Alcohol Marker",
            "Glue",
            "Washi Tape",
            "Pastel Pencils",
            "Cutting Mat"
        ]
    },
    {
        name: "Toiletries",
        items: [
            "Shampoo",
            "Conditioner",
            "Body Wash",
            "Bar Soap",
            "Face Wash",
            "Tweezers",
            "Moisturizer",
            "Body Lotion",
            "Sunscreen",
            "Toothpaste",
            "Toothbrush",
            "Dental Floss",
            "Mouthwash",
            "Deodorant",
            "Antiperspirant",
            "Perfume",
            "Cologne",
            "Hair Gel",
            "Hair Mousse",
            "Hair Spray",
            "Dry Shampoo",
            "Hair Oil",
            "Beard Oil",
            "Shaving Cream",
            "Shaving Gel",
            "Razor",
            "Aftershave",
            "Makeup Remover",
            "Cotton Pads",
            "Q-Tips",
            "Nail Clippers",
            "Nail File",
            "Hand Sanitizer",
            "Lip Balm",
            "Hand Cream",
            "Foot Cream",
            "Bath Salts",
            "Bubble Bath",
            "Loofah",
            "Shower Sponge",
            "Comb",
            "Hairbrush",
            "Shower Cap",
            "Makeup",
            "Nail Brush"
        ]
    },
    {
        name: "Sausage",
        items: [
            "Alheiras De Mirandela",
            "Alheira de Winhais",
            "Andouille",
            "Bahur",
            "Battered Pork Sausage",
            "Beer Brats",
            "Black Pudding",
            "Blood Sausage",
            "Blutwurst",
            "Bockwurst",
            "Boerewors",
            "Botifarra",
            "Braadworst",
            "Bratwurst",
            "Braunschweiger",
            "Bregenwurst",
            "Caltabos",
            "Cârnaţi De Pleşcoi",
            "Cervelat",
            "Češnjovka",
            "Chistorra",
            "Chorizo",
            "Cotechino",
            "Cumberland Sausages",
            "Diot",
            "Drisheen",
            "Farinheira",
            "Frankfurter",
            "Hotdog",
            "Gelbwurst",
            "Hurka",
            "Isterband",
            "Kielbasa",
            "Knockwurst",
            "Liverwurst",
            "Lyoner Sausage",
            "Mettwurst",
            "Rookworst",
            "Sobraddada",
            "Weißwürste",
            "Zungenwurst",
            "Saucisse De Toulouse",
            "Saveloy",
            "Salami",
            "Salsiccia Di Bra"
        ]
    },
    {
        name: "Saints",
        items: [
            "St. Agnes",
            "St. Agatha",
            "St. Cecilia",
            "St. Scholastica",
            "St. Monica",
            "St. Symphna",
            "St. Brigid of Ireland",
            "St. Joan of Arc",
            "St. Catherine of Siena",
            "St. Elizabeth of Hungary",
            "St. Margaret Mary",
            "St. Clare",
            "St. Teresa of Avila",
            "St. Teresa de Jesus",
            "St. Bernadette Soubirous",
            "St. Catherine Laboure",
            "St. Elizabeth Ann Seton",
            "St. Rose of Lima",
            "St. Frances Xavier Cabrini",
            "St. Mary Faustina",
            "St. Edith Stein",
            "St. Maria Goretti",
            "St. Katherine Drexel",
            "St. Teresa of Calcutta",
            "St. Benedict",
            "St. Peter Damian",
            "St. Augustine of Canterbury",
            "St. Sylvester",
            "St. Francis of Assisi",
            "St. Augustine of Hippo",
            "St. Francis Xavier",
            "St. Nicholas of Myra",
            "St. Gianna Beretta Molla",
            "St. Padre Pio",
            "St. Josephine Bakhita",
            "St. André Bessette",
            "St. Maximilian Kolbe",
            "St. Patrick",
            "St. Dominic",
            "St. Thomas Aquinas",
            "St. Jude",
            "St. Ignatius of Loyola",
            "St. Hildegard of Bingen",
            "St. Oscar Romero",
            "St. Perpetua"
        ]
    },
    {
        name: "Colors",
        items: [
            "Red",
            "Blue",
            "Yellow",
            "Green",
            "Orange",
            "Purple",
            "Chartreuse",
            "Orchid",
            "Crimson",
            "Garnet",
            "Gray",
            "Periwinkle",
            "Scarlet",
            "Amaranth",
            "Onyx",
            "Viridian",
            "Alabaster",
            "Azure",
            "Charcoal",
            "Cream",
            "Fuchsia",
            "Blush",
            "Rose",
            "Blood Orange",
            "Marigold",
            "Amber",
            "Coral",
            "Tan",
            "Beige",
            "Sepia",
            "Goldenrod ",
            "Gold",
            "Maroon",
            "Emerald",
            "Bistre",
            "Taupe",
            "Teal",
            "Navy",
            "Violet",
            "Mauve",
            "Pink",
            "Magenta",
            "Brown",
            "Black",
            "White"
        ]
    },
    {
        name: "Exclamations",
        items: [
            "Ah",
            "Aha",
            "Ahem",
            "Alas",
            "Amen",
            "Aw",
            "Awesome",
            "Baloney",
            "Big Deal",
            "Boo",
            "Bingo",
            "Booyah",
            "Bravo",
            "Cheers",
            "Come On",
            "Dang",
            "Darn",
            "Duh",
            "Finally",
            "Gee Whiz",
            "Good Grief",
            "Hey",
            "Hooray",
            "Ick",
            "Jeez",
            "Kapow",
            "Mamma Mia",
            "My Goodness",
            "Nah",
            "No Way",
            "Oh",
            "Ouch",
            "Ow",
            "Shh",
            "Super",
            "Well Well Well",
            "Whoop-De-Doo",
            "Woo-Hoo",
            "Wow",
            "Yippee",
            "Bah",
            "Cool",
            "Ha",
            "Golly",
            "Gosh"
        ]
    },
    {
        name: "Swords",
        items: [
            "Bastard Sword",
            "Zweihander",
            "Broadsword",
            "Cutlass",
            "Tanto",
            "Wakizashi",
            "Gladius",
            "Carolingian Sword",
            "Longsword",
            "Claymore",
            "Rapier",
            "Saber",
            "Butterfly Sword",
            "Jian",
            "Katana",
            "Ninjato",
            "Xiphos",
            "Falcata",
            "Spatha",
            "Knightly Sword",
            "Crusader Sword",
            "Falchion",
            "Excalibur",
            "Zulfiqar",
            "Scimitar",
            "Shamshir",
            "Marine Officer's Sword - Model 1825",
            "Machete",
            "DaDao",
            "MiaoDao",
            "Odachi",
            "Talwar",
            "Khopesh",
            "Kukri",
            "Seax",
            "Flamberge",
            "Cane Sword",
            "Szabla",
            "Fencing Foil",
            "Hook Sword",
            "Ram Dao",
            "Mambele",
            "Akrafena",
            "Falx",
            "Estoc"
        ]
    },
    {
        name: "Star Names",
        items: [
            "Rigel",
            "Sun",
            "Rigil Kentaurus",
            "Sirius",
            "Altair",
            "Vega",
            "Regulus",
            "Spica",
            "Pollux",
            "Castor",
            "Arcturus",
            "Aldebaran",
            "Polaris",
            "Gacrux",
            "Canopus",
            "Deneb",
            "Capella",
            "Procyon",
            "Achernar",
            "Betelgeuse",
            "Hadar",
            "Acrux",
            "Antares",
            "Mimosa",
            "Bellatrix",
            "Shaula",
            "Sargas",
            "Adhara",
            "Miaplacidus",
            "Alnair",
            "Alioth",
            "Atria",
            "Algol",
            "Peacock",
            "Menkar",
            "Avior",
            "Wezen",
            "Hamal",
            "Rasalhague",
            "Suhail",
            "Caph",
            "R136a1",
            "Pistol Star",
            "R99",
            "Peony Star"
        ]
    },
    {
        name: "Horses",
        items: [
            "Mustang",
            "Appaloosa",
            "Shire Horse",
            "Pony",
            "Friesian Horse",
            "Exmoor Pony",
            "Arabian Horse",
            "Thoroughbred",
            "New Forest Pony",
            "Cleveland Bay",
            "Andalusian",
            "Welsh Cob",
            "Irish Draught",
            "Fjord",
            "Belgian",
            "Percheron",
            "Clydesdale",
            "Quarter Horse",
            "Gypsy Vanner",
            "Mangalarga Marchador",
            "American Paint",
            "Lipizzan",
            "Danish Warmblood",
            "Belgian Warmblood",
            "Dutch Warmblood",
            "Caspian",
            "Thoroughbred",
            "Cob",
            "Hackney",
            "Barb",
            "Haflinger",
            "Azteca",
            "Falabella",
            "Curly",
            "Peruvian Paso",
            "Dutch Draft",
            "Missouri Fox Trotter",
            "Mountain Pleasure",
            "Breton",
            "Pinto",
            "Highland Pony",
            "Lusitano Horse",
            "Marwari",
            "AraAppaloosa",
            "Florida Cracker"
        ]
    },
    {
        name: "Soups",
        items: [
            "Broccoli Cheddar Soup",
            "Cabbage Soup",
            "Bouillabaisse",
            "Borscht",
            "Butternut Squash Soup",
            "Caldo Verde",
            "Cazuela",
            "Chicken Noodle Soup",
            "Cioppino",
            "Clam Chowder",
            "Consommé",
            "Corn Chowder",
            "Cream of Chicken",
            "Cream of Mushroom",
            "French Onion Soup",
            "Gazpacho",
            "Wonton Soup",
            "Gumbo",
            "Ham and Bean Soup",
            "Split Pea Soup",
            "Tomato Soup",
            "Lemon Chicken Orzo Soup",
            "Lentil Soup",
            "Lobster Bisque",
            "La Potée",
            "Manhattan Clam Chowder",
            "Matzah Ball Soup",
            "Menudo",
            "Minestrone",
            "Miso Soup",
            "Oxtail Soup",
            "Peanut Soup",
            "Pea Soup",
            "Pozole",
            "Pho",
            "Potato and Leek Soup",
            "Pot-au-Feu",
            "Pumpkin Soup",
            "Ramen",
            "Saimin",
            "Sopa de Ajo",
            "Sopa Negra",
            "Shrimp Bisque",
            "Beef and Barley Soup",
            "Italian Wedding Soup"
        ]
    },
    {
        name: "Mountains",
        items: [
            "Himalayas",
            "Andes",
            "Rocky Mountains",
            "Alps",
            "Caucasus Mountains",
            "Atlas Mountains",
            "Karakoram",
            "Hindu Kush",
            "Ural Mountains",
            "Appalachian Mountains",
            "Carpathian Mountains",
            "Pyrenees",
            "Sierra Nevada",
            "Tian Shan",
            "Altai Mountains",
            "Dinaric Alps",
            "Scandinavian Mountains",
            "Alaska Range",
            "Zagros Mountains",
            "Kunlun Mountains",
            "Great Dividing Range",
            "Pamir Mountains",
            "Drakensberg",
            "Cantabrian Mountains",
            "Andes of Venezuela",
            "Sayan Mountains",
            "Brooks Range",
            "Verkhoyansk Range",
            "Coast Mountains",
            "Western Ghats",
            "Transantarctic Mountains",
            "Sudetes",
            "Cascade Range",
            "Ethiopian Highlands",
            "Southern Alps",
            "Sierra Madre",
            "Apennines",
            "Hengduan Mountains",
            "Andes of Tierra del Fuego",
            "Hijaz Mountains",
            "Barisan Mountains",
            "Rwenzori Mountains",
            "Taurus Mountains",
            "Virunga Mountains",
            "Cordillera Central"
        ]
    }
  ];

//Game info content
const infoContent = `
  <h1>Too Many Things to Match Game!</h1>
  <h2>How to Play</h2>
  <p>Your job is to match the 45 matching items together in 45 distinct categories! Discover the categories by perusing the cards on the screen.</p>
  <p>The cards you have selected will be higlighted in green. If you cause a mismatch, the cards will flash red.</p>
  <p>Correct matches will cause the cards to combine into one card. Keep combining until you only have 45 cards!</p>
  <p>To assist you in making matches, you have the option to color code any card. You have color buttons on your toolbar. To exit color mode, click the currently selected color again.
  To delete a color, click the transparent button then any card with a color to clear it.</p>
  <h2>Credits</h2>
  <p>This game is based on "2025" by Thomas Colthurst! <a href="https://thomaswc.com/2025.html">Please check out the original</a> for 45 more categories to match. Thanks for giving me inspiration to get back into coding! I had a great time picking a few new features for this game.
`;

//set up game board
const container = document.getElementById("container"); 

//instance fields
let selectionA = null;
let selectionB = null;
let score = 0;
let mistakes = 0;
let finished = false; 
let isResolving = false;
let startTime = Date.now();
let timerInterval = null;
let selectedColor = undefined;

//set up data --> change to JSON and load in?? nah
let groupIdCounter = 0;

let groups = categories.flatMap(category =>
    category.items.map(item => ({
      id: groupIdCounter++,
      category: category.name,
      color: null,
      items: [
        { name: item }
      ]
    }))
  );

//create grid layout
const TOTAL_CELLS = 45*45;
let cells = []

for(let idx = 0; idx < TOTAL_CELLS; idx++){
    const cell = document.createElement("div");
    cell.classList.add("grid-cell");

    container.appendChild(cell);
    cells.push(cell);
}

//create buttons
groups.forEach((group, idx) => {
    const button = createButton(group);
    group.element = button;
    group.cellIndex = idx;
    cells[idx].appendChild(button);
});

//mix it up
shuffleGrid();

//start game timer
timerInterval = setInterval(updateTimer, 100);


//=====================================
//FUNCTIONS
//=====================================

//Creates a button from a group
function createButton(group) {
    const button = document.createElement("button");
    button.classList.add("group-button");
    button.textContent = group.items.map(i => i.name).join(", ");
  
    button.addEventListener("click", () => {
      handleSelection(group);
    });
  
    return button;
}

//shuffles the data structure
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
}

//place groups in the board structure
function placeGroupsInGrid() {
    // Clear all cells
    cells.forEach(cell => cell.innerHTML = "");
  
    // Place groups into cells
    groups.forEach((group, idx) => {
      if (!cells[idx]) return;
  
      group.cellIndex = idx;
      cells[idx].appendChild(group.element);
    });
}

//shuffle only active groups
function shuffleGrid() {
    const activeGroups = groups.filter(g => g.element);
    shuffleArray(activeGroups);
    // overwrite original order
    groups = activeGroups;
    placeGroupsInGrid();
}

// Check if groups can merge
function canMerge(a, b) {
    return a.category === b.category;
}

//removes a group from the structure
function removeGroup(group) {
    const cell = cells[group.cellIndex];
    cell.innerHTML = "";
}

// merge the groups
function mergeGroups(groupA, groupB) {
    // Create one big group in group A
    groupA.items = [...groupA.items, ...groupB.items];

    // Award points for a match based on mistakes
    const basePoints = 100;
    const earnedPoints = Math.floor(basePoints * getScoreMultiplier());
    score += earnedPoints;

    // Award points if its a total category match
    if (groupA.items.length === 45) {
        score += 500;
    }

    //display the score
    updateScoreDisplay();

    // update the display card
    updateButtonDisplay(groupA.element, groupA);

    // handle card color logic
    if (groupA.color !== groupB.color) {
        groupA.color = groupA.color || groupB.color;
    }

    groupA.element.style.backgroundColor = groupA.color || "";

    // Remove the unmerged card
    removeGroup(groupB);

    // remove redundant data from structure
    groups = groups.filter(g => g.id !== groupB.id);

    // Check win condition
    if (!finished && checkWinCondition()) {
        finished = true;
        const elapsedTime = (Date.now() - startTime) / 1000; 
        clearInterval(timerInterval);

        // More points for a shorter time
        const maxTimeBonus = 10000;
        const minTimeBonus = maxTimeBonus * 0.2;

        let timeMultiplier = Math.exp(-elapsedTime / 5500);
        if (timeMultiplier < 0.5) timeMultiplier = 0.5;

        const timeBonus = Math.floor(maxTimeBonus * timeMultiplier);
        score += timeBonus;
        updateScoreDisplay();

        showWinOverlay(elapsedTime, score);
    }
}

//handle all button clicks
function handleSelection(group) {
    if (isResolving) return;

    if(finished) return;

    if (selectedColor !== undefined) {
        if (selectedColor === null) {
            group.color = null;
            group.element.style.backgroundColor = "";
        } else {
            group.color = selectedColor;
            group.element.style.backgroundColor = selectedColor;
        }
        return;
    }

    const button = group.element;

    // Deselect if clicking the same button
    if (selectionA === group) {
        button.classList.remove("selected");
        selectionA = null;
        return;
    }

    // First selection
    if (!selectionA) {
        selectionA = group;
        button.classList.add("selected");
        return;
    }

    // Prevent double-click same as selectionA
    if (selectionA === group) return;

    // If already have second selection, ignore
    if (selectionB) return;

    // Second selection
    selectionB = group;
    button.classList.add("selected");

    // Lock input while resolving
    isResolving = true;

    // Check for merge possibility
    if (canMerge(selectionA, selectionB)) {
        mergeGroups(selectionA, selectionB);

        // Remove highlight from merged button
        if (selectionA.element) selectionA.element.classList.remove("selected");
        
        clearSelections(); // reset variables
        isResolving = false;

    } else {
        mistakes++;
        updateMistakesDisplay();

        // Show mismatch effect
        selectionA.element.classList.add("mismatch");
        selectionB.element.classList.add("mismatch");

        setTimeout(() => {
            selectionA.element.classList.remove("selected", "mismatch");
            selectionB.element.classList.remove("selected", "mismatch");

            clearSelections(); // reset variables
            isResolving = false;
        }, 400);
    }
}

//remove current selections
function clearSelections() {
    document.querySelectorAll(".group-button.selected, .group-button.mismatch")
      .forEach(btn => btn.classList.remove("selected", "mismatch"));
    selectionA = null;
    selectionB = null;
    isResolving = false;
}

//handle data and visuals
function mergeSelections() {
    if (!selectionA || !selectionB) return;
  
    if (!canMerge(selectionA, selectionB)) {
  
      // Remove highlight after mismatch
      setTimeout(() => {
        selectionA.element.classList.remove("selected", "mismatch");
        selectionB.element.classList.remove("selected", "mismatch");
        selectionA = null;
        selectionB = null;
      }, 400);
  
      return;
    }
  
    // Merge items in the data
    selectionA.items = [...selectionA.items, ...selectionB.items];
  
    updateButtonDisplay(selectionA.element, selectionA);
  
    const cell = cells[selectionB.cellIndex];
    cell.innerHTML = "";
  
    // Remove the merged group from the data
    groups = groups.filter(g => g.id !== selectionB.id);
  
    selectionA.element.classList.remove("selected");
    selectionA = null;
    selectionB = null;
}

//Update buttons and list logic
function updateButtonDisplay(button, group) {
    button.innerHTML = "";

    const showCount = group.items.length > 1; 

    button.classList.toggle("has-count", showCount);

    if (showCount) {
        const countEl = document.createElement("div");
        countEl.className = "count";
        countEl.textContent = group.items.length;
        button.appendChild(countEl);
    }

    const itemsEl = document.createElement("div");
    itemsEl.className = "items";
    itemsEl.textContent = group.items.map(i => i.name).join(", ");
    button.appendChild(itemsEl);
}

//Check if game is won
function checkWinCondition() {
    if (groups.length !== 45) return false;
  
    return groups.every(group => group.items.length === 45);
}

//Timer display logic
function updateTimer() {
    if (finished) return;

    const now = Date.now();
    const elapsedMs = now - startTime;

    const totalSeconds = elapsedMs / 1000;

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const fraction = Math.floor((totalSeconds % 1) * 10);

    const formatted = 
        `${hours.toString().padStart(2, "0")}:` +
        `${minutes.toString().padStart(2, "0")}:` +
        `${seconds.toString().padStart(2, "0")}.` +
        `${fraction}`;

    document.getElementById("timer").textContent = `Time: ${formatted}`;
}

//coloring logic
function setColorMode(color) {
    // Toggle color mode if clicking same color
    if (selectedColor === color) {
        selectedColor = undefined; // back to normal selection mode
    } else {
        selectedColor = color;
    }

    clearSelections();

    document.querySelectorAll(".color-button").forEach(btn => {
        btn.classList.remove("active-color");
    });

    if (selectedColor !== undefined) {
        const btn = document.querySelector(`.color-button[data-color="${selectedColor || ''}"]`);
        if (btn) btn.classList.add("active-color");
    }
}

//Update score in the toolbar
function updateScoreDisplay() {
    document.getElementById("scoreDisplay").textContent = `Score: ${score}`;
}

//scoring logic math helper function
function getScoreMultiplier() {
    const penaltyPerMistake = 0.02;
    const minMultiplier = 0.5;

    return Math.max(minMultiplier, 1 - (mistakes * penaltyPerMistake));
}

//Update mistakes display in the toolbar
function updateMistakesDisplay() {
    const display = document.getElementById("mistakesDisplay");
    display.textContent = `Mistakes: ${mistakes}`;
}

//Shows the instructinal and credit pop up
function showPopup(content) {
    const popupOverlay = document.getElementById("popupOverlay");
    const popupBody = document.getElementById("popupBody");
  
    // Set content
    popupBody.innerHTML = infoContent;
  
    popupOverlay.style.display = "flex";
}
  
//closes the instructions pop up
function hidePopup() {
    document.getElementById("popupOverlay").style.display = "none";
}

//When the game is won, display the win animation, score, and time
function showWinOverlay(elapsedTime, score) {
    const overlay = document.getElementById("winOverlay");
  
    // Update text
    document.getElementById("finalScore").textContent = "Score: " + score;
  
    const minutes = Math.floor(elapsedTime / 60);
    const seconds = (elapsedTime % 60).toFixed(2);
    document.getElementById("finalTime").textContent =
      `Time: ${minutes}:${seconds.padStart(5, "0")}`;
  
    overlay.style.display = "flex";
  
    startConfetti();
}

//confetti animation, generated
function startConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
  
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  
    const pieces = [];
  
    for (let i = 0; i < 150; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 6 + 4,
        speed: Math.random() * 3 + 2,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`
      });
    }
  
    function update() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  
      pieces.forEach(p => {
        p.y += p.speed;
  
        if (p.y > canvas.height) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
  
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
  
      requestAnimationFrame(update);
    }
  
    update();
}