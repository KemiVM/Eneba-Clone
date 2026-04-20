/**
 * GRIFFTERZ - APP LOGIC & STATE
 */

// SVG Icon Helpers for Platforms (Original Vectors with aesthetic colors)
const ICONS = {
    pc: `<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:#66c0f4;filter:drop-shadow(0 0 3px #66c0f4)"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/></svg>`,
    ps: `<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:#00439c;filter:drop-shadow(0 0 3px #00439c)"><path d="M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z"/></svg>`,
    xbox: `<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:#107c10;filter:drop-shadow(0 0 3px #107c10)"><path d="M4.102 21.033C6.211 22.881 8.977 24 12 24c3.026 0 5.789-1.119 7.902-2.967 1.877-1.912-4.316-8.709-7.902-11.417-3.582 2.708-9.779 9.505-7.898 11.417zm11.16-14.406c2.5 2.961 7.484 10.313 6.076 12.912C23.002 17.48 24 14.861 24 12.004c0-3.34-1.365-6.362-3.57-8.536 0 0-.027-.022-.082-.042-.063-.022-.152-.045-.281-.045-.592 0-1.985.434-4.805 3.246zM3.654 3.426c-.057.02-.082.041-.086.042C1.365 5.642 0 8.664 0 12.004c0 2.854.998 5.473 2.661 7.533-1.401-2.605 3.579-9.951 6.08-12.91-2.82-2.813-4.216-3.245-4.806-3.245-.131 0-.223.021-.281.046v-.002zM12 3.551S9.055 1.828 6.755 1.746c-.903-.033-1.454.295-1.521.339C7.379.646 9.659 0 11.984 0H12c2.334 0 4.605.646 6.766 2.085-.068-.046-.615-.372-1.52-.339C14.946 1.828 12 3.545 12 3.545v.006z"/></svg>`,
    sw: `<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:#e60012;filter:drop-shadow(0 0 3px #e60012)"><path d="M14.176 24h3.674c3.376 0 6.15-2.774 6.15-6.15V6.15C24 2.775 21.226 0 17.85 0H14.1c-.074 0-.15.074-.15.15v23.7c-.001.076.075.15.226.15zm4.574-13.199c1.351 0 2.399 1.125 2.399 2.398 0 1.352-1.125 2.4-2.399 2.4-1.35 0-2.4-1.049-2.4-2.4-.075-1.349 1.05-2.398 2.4-2.398zM11.4 0H6.15C2.775 0 0 2.775 0 6.15v11.7C0 21.226 2.775 24 6.15 24h5.25c.074 0 .15-.074.15-.149V.15c.001-.076-.075-.15-.15-.15zM9.676 22.051H6.15c-2.326 0-4.201-1.875-4.201-4.201V6.15c0-2.326 1.875-4.201 4.201-4.201H9.6l.076 20.102zM3.75 7.199c0 1.275.975 2.25 2.25 2.25s2.25-.975 2.25-2.25c0-1.273-.975-2.25-2.25-2.25s-2.25.977-2.25 2.25z"/></svg>`
};

/* =======================================================
   BASE DE DATOS DE INVENTARIO (30 JUEGOS)
   Las URLs utilizan Steam Static como CDN principal
   ======================================================= */
const inventory = [
    { id: 991, title: 'Pokémon Leyendas: Z-A', price: 59.99, coverUrl: 'https://upload.wikimedia.org/wikipedia/en/2/2d/Pokemon_Legends_Z-A_Key_Art_Logo.png', heroBgUrl: 'images/pokemon_za.png', screenshots: ['images/pokemon_za.png'], rating: 4.9, platforms:['sw'], genres:['adventure', 'rpg'] },
    { id: 992, title: 'Resident Evil 9', price: 69.99, rating: 4.8, platforms:['pc', 'ps', 'xbox'], genres:['action', 'horror', 'survival'], steamId: 3764200, coverUrl: 'https://cdn2.steamgriddb.com/grid/ac64da6a91773c886600862aea6fce25.png' },
    { id: 993, title: 'Absolum', price: 27.99, rating: 4.6, platforms:['pc'], genres:['action', 'adventure', 'indie'], steamId: 1904480 },
    { id: 1, title: "Cyberpunk 2077", price: 29.99, platforms: ["pc", "ps", "xbox"], genres: ["action", "rpg", "shooter"], rating: 4.5, steamId: 1091500 },
    { id: 2, title: "Elden Ring", price: 39.99, platforms: ["pc", "ps", "xbox"], genres: ["action", "rpg"], rating: 4.9, steamId: 1245620 },
    { id: 3, title: "Baldur's Gate 3", price: 59.99, platforms: ["pc", "ps", "xbox"], genres: ["rpg", "strategy"], rating: 4.9, steamId: 1086940 },
    { id: 4, title: "Hogwarts Legacy", price: 59.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "adventure", "rpg"], rating: 4.7, steamId: 990080 },
    { id: 5, title: "DOOM Eternal", price: 19.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "shooter"], rating: 4.8, steamId: 782330 },
    { id: 6, title: "Sekiro: Shadows Die Twice", price: 59.99, platforms: ["pc", "ps", "xbox"], genres: ["action", "adventure"], rating: 4.8, steamId: 814380 },
    { id: 7, title: "TEKKEN 8", price: 69.99, platforms: ["pc", "ps", "xbox"], genres: ["fighting"], rating: 4.6, steamId: 1778820 },
    { id: 8, title: "Persona 5 Royal", price: 59.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["rpg"], rating: 4.9, steamId: 1687950 },
    { id: 9, title: "Street Fighter 6", price: 59.99, platforms: ["pc", "ps", "xbox"], genres: ["fighting"], rating: 4.8, steamId: 1364780 },
    { id: 10, title: "The Witcher 3: Wild Hunt", price: 29.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "adventure", "rpg"], rating: 4.8, steamId: 292030 },
    { id: 11, title: "Red Dead Redemption 2", price: 59.99, platforms: ["pc", "ps", "xbox"], genres: ["action", "adventure", "shooter"], rating: 4.9, steamId: 1174180 },
    { id: 12, title: "God of War", price: 49.99, platforms: ["pc", "ps"], genres: ["action", "adventure"], rating: 4.9, steamId: 1593500 },
    { id: 13, title: "Horizon Zero Dawn", price: 49.99, platforms: ["pc", "ps"], genres: ["action", "adventure", "rpg"], rating: 4.8, steamId: 1151640 },
    { id: 14, title: "Spider-Man Remastered", price: 59.99, platforms: ["pc", "ps"], genres: ["action", "adventure"], rating: 4.9, steamId: 1817040, coverUrl: "https://upload.wikimedia.org/wikipedia/en/2/21/Marvel%27s_Spider-Man_-_Remastered_cover_art.jpg" },
    { id: 15, title: "Resident Evil 4", price: 39.99, platforms: ["pc", "ps", "xbox"], genres: ["action", "horror", "survival"], rating: 4.8, steamId: 2050650 },
    { id: 16, title: "Monster Hunter: World", price: 29.99, platforms: ["pc", "ps", "xbox"], genres: ["action", "rpg"], rating: 4.7, steamId: 582010 },
    { id: 17, title: "Starfield", price: 69.99, platforms: ["pc", "xbox"], genres: ["rpg", "shooter", "adventure"], rating: 4.0, steamId: 1716740 },
    { id: 18, title: "Forza Horizon 5", price: 59.99, platforms: ["pc", "xbox"], genres: ["sports", "racing"], rating: 4.8, steamId: 1551360 },
    { id: 19, title: "Halo Infinite", price: 59.99, platforms: ["pc", "xbox"], genres: ["action", "shooter"], rating: 4.5, steamId: 1240440 },
    { id: 20, title: "Death Stranding", price: 39.99, platforms: ["pc", "ps"], genres: ["action", "adventure", "survival"], rating: 4.6, steamId: 1850570 },
    { id: 21, title: "Stardew Valley", price: 14.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["rpg", "indie", "strategy"], rating: 4.9, steamId: 413150 },
    { id: 22, title: "Hades", price: 24.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "rpg", "indie"], rating: 4.9, steamId: 1145360 },
    { id: 23, title: "Celeste", price: 19.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "platformer", "indie"], rating: 4.9, steamId: 504230 },
    { id: 24, title: "Hollow Knight", price: 14.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "adventure", "indie", "platformer"], rating: 4.9, steamId: 367520 },
    { id: 25, title: "Dead Cells", price: 24.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "indie", "platformer"], rating: 4.8, steamId: 588650 },
    { id: 26, title: "No Man's Sky", price: 59.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "adventure", "survival"], rating: 4.5, steamId: 275850 },
    { id: 27, title: "Terraria", price: 9.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["action", "adventure", "survival", "indie"], rating: 4.9, steamId: 105600 },
    { id: 28, title: "Left 4 Dead 2", price: 9.99, platforms: ["pc", "xbox"], genres: ["action", "shooter", "horror", "survival"], rating: 4.9, steamId: 550 },
    { id: 29, title: "Portal 2", price: 9.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["puzzle", "adventure", "strategy"], rating: 4.9, steamId: 620 },
    { id: 30, title: "Half-Life: Alyx", price: 59.99, platforms: ["pc"], genres: ["action", "shooter", "adventure"], rating: 4.9, steamId: 546560 },
    { id: 31, title: "The Legend of Zelda: Tears of the Kingdom", price: 69.99, platforms: ["sw"], genres: ["action", "adventure", "rpg"], rating: 5.0, coverUrl: "https://placehold.co/600x900/e60012/white?text=Zelda:+Tears+of+the+Kingdom", desc: "Embárcate en una aventura épica que te llevará a los cielos y a las profundidades de Hyrule. Usa nuevas habilidades para construir vehículos y resolver puzles.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Zelda:+Tears+of+the+Kingdom", "https://placehold.co/1920x1080/e60012/white?text=Zelda:+Tears+of+the+Kingdom"] },
    { id: 32, title: "Super Mario Bros. Wonder", price: 59.99, platforms: ["sw"], genres: ["platformer", "action"], rating: 4.9, coverUrl: "https://placehold.co/600x900/e60012/white?text=Super+Mario+Bros.+Wonder", desc: "La evolución de la diversión de Super Mario está aquí. Salta al Reino Flor y maravíllate con los efectos impredecibles de las Flores Maravilla.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Super+Mario+Bros.+Wonder", "https://placehold.co/1920x1080/e60012/white?text=Super+Mario+Bros.+Wonder"] },
    { id: 33, title: "Mario Kart 8 Deluxe", price: 59.99, platforms: ["sw"], genres: ["racing"], rating: 4.8, coverUrl: "https://placehold.co/600x900/e60012/white?text=Mario+Kart+8+Deluxe", desc: "¡Calienta motores en la versión definitiva de Mario Kart 8! Juega en multijugador local o en línea con todos los personajes y pistas de la franquicia.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Mario+Kart+8+Deluxe", "https://placehold.co/1920x1080/e60012/white?text=Mario+Kart+8+Deluxe"] },
    { id: 34, title: "Animal Crossing: New Horizons", price: 59.99, platforms: ["sw"], genres: ["indie", "strategy"], rating: 4.9, coverUrl: "https://placehold.co/600x900/e60012/white?text=Animal+Crossing:+New+Horizons", desc: "Escapa a una isla desierta y crea tu propio paraíso mientras exploras, creas y personalizas tu vida isleña. Haz nuevos amigos y disfruta al máximo.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Animal+Crossing:+New+Horizons", "https://placehold.co/1920x1080/e60012/white?text=Animal+Crossing:+New+Horizons"] },
    { id: 35, title: "Super Smash Bros. Ultimate", price: 59.99, platforms: ["sw"], genres: ["fighting", "action"], rating: 4.9, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/50/Super_Smash_Bros._Ultimate.jpg", desc: "¡Todos están aquí! El mayor crossover de los videojuegos se reúne en un combate de lucha espectacular con decenas de personajes icónicos.", screenshots: ["https://upload.wikimedia.org/wikipedia/en/5/50/Super_Smash_Bros._Ultimate.jpg", "https://upload.wikimedia.org/wikipedia/en/5/50/Super_Smash_Bros._Ultimate.jpg"] },
    { id: 36, title: "Splatoon 3", price: 59.99, platforms: ["sw"], genres: ["shooter", "action"], rating: 4.8, coverUrl: "https://placehold.co/600x900/e60012/white?text=Splatoon+3", desc: "¡Entra en la región de Tintelia y pringa a tus rivales en frenéticos combates territoriales 4v4! Sumérgete en su modo historia o cooperativo.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Splatoon+3", "https://placehold.co/1920x1080/e60012/white?text=Splatoon+3"] },
    { id: 37, title: "Metroid Dread", price: 59.99, platforms: ["sw"], genres: ["action", "adventure", "platformer"], rating: 4.9, coverUrl: "https://placehold.co/600x900/e60012/white?text=Metroid+Dread", desc: "Samus Aran se enfrenta a una terrorífica amenaza mecánica en el planeta ZDR. Explora un laberinto implacable en esta esperada secuela 2D.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Metroid+Dread", "https://placehold.co/1920x1080/e60012/white?text=Metroid+Dread"] },
    { id: 38, title: "Xenoblade Chronicles 3", price: 59.99, platforms: ["sw"], genres: ["rpg", "adventure"], rating: 4.8, coverUrl: "https://placehold.co/600x900/e60012/white?text=Xenoblade+Chronicles+3", desc: "Únete a Noah, Mio y sus amigos en su viaje a través de enormes paisajes, batallas espectaculares y una conmovedora historia en el mundo de Aionios.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Xenoblade+Chronicles+3", "https://placehold.co/1920x1080/e60012/white?text=Xenoblade+Chronicles+3"] },
    { id: 39, title: "Fire Emblem Engage", price: 59.99, platforms: ["sw"], genres: ["strategy", "rpg"], rating: 4.7, coverUrl: "https://placehold.co/600x900/e60012/white?text=Fire+Emblem+Engage", desc: "Invoca a héroes legendarios de entregas pasadas para detener al Dragón Caído en combates tácticos desafiantes y altamente estratégicos.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Fire+Emblem+Engage", "https://placehold.co/1920x1080/e60012/white?text=Fire+Emblem+Engage"] },
    { id: 40, title: "Pikmin 4", price: 59.99, platforms: ["sw"], genres: ["strategy", "puzzle", "adventure"], rating: 4.8, coverUrl: "https://placehold.co/600x900/e60012/white?text=Pikmin+4", desc: "Guía a estas simpáticas criaturas vegetales y rescata a exploradores perdidos mientras organizas expediciones en un planeta misterioso.", screenshots: ["https://placehold.co/1920x1080/e60012/white?text=Pikmin+4", "https://placehold.co/1920x1080/e60012/white?text=Pikmin+4"] },
    { id: 41, title: "Sid Meier's Civilization VI", price: 59.99, platforms: ["pc"], genres: ["strategy"], rating: 4.8, steamId: 289070 },
    { id: 42, title: "Age of Empires II: Definitive Edition", price: 19.99, platforms: ["pc", "xbox"], genres: ["strategy"], rating: 4.9, steamId: 813780 },
    { id: 43, title: "XCOM 2", price: 49.99, platforms: ["pc", "ps", "xbox"], genres: ["strategy", "rpg"], rating: 4.8, steamId: 268500 },
    { id: 44, title: "Stellaris", price: 39.99, platforms: ["pc", "ps", "xbox"], genres: ["strategy"], rating: 4.8, steamId: 281990 },
    { id: 45, title: "Crusader Kings III", price: 49.99, platforms: ["pc", "ps", "xbox"], genres: ["strategy", "rpg"], rating: 4.9, steamId: 1158310 },
    { id: 46, title: "Destiny 2", price: 0.00, platforms: ["pc", "ps", "xbox"], genres: ["shooter", "action", "rpg"], rating: 4.5, steamId: 1085660 },
    { id: 47, title: "Apex Legends", price: 0.00, platforms: ["pc", "ps", "xbox", "sw"], genres: ["shooter", "action"], rating: 4.6, steamId: 1172470 },
    { id: 48, title: "Tom Clancy's Rainbow Six Siege", price: 19.99, platforms: ["pc", "ps", "xbox"], genres: ["shooter", "strategy"], rating: 4.7, steamId: 359550 },
    { id: 49, title: "Call of Duty", price: 69.99, platforms: ["pc", "ps", "xbox"], genres: ["shooter", "action"], rating: 4.0, steamId: 1938090 },
    { id: 50, title: "HELLDIVERS 2", price: 39.99, platforms: ["pc", "ps"], genres: ["shooter", "action"], rating: 4.9, steamId: 2535030 },
    { id: 51, title: "EA SPORTS FC 24", price: 69.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["sports"], rating: 4.2, steamId: 2195250 },
    { id: 52, title: "NBA 2K24", price: 59.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["sports"], rating: 4.0, steamId: 2338770 },
    { id: 53, title: "Rocket League", price: 0.00, platforms: ["pc", "ps", "xbox", "sw"], genres: ["sports", "racing"], rating: 4.8, steamId: 252950 },
    { id: 54, title: "Assetto Corsa", price: 19.99, platforms: ["pc", "ps", "xbox"], genres: ["racing", "sports"], rating: 4.8, steamId: 244210 },
    { id: 55, title: "DiRT Rally 2.0", price: 19.99, platforms: ["pc", "ps", "xbox"], genres: ["racing", "sports"], rating: 4.8, steamId: 690790 },
    { id: 56, title: "Need for Speed Heat", price: 59.99, platforms: ["pc", "ps", "xbox"], genres: ["racing", "action"], rating: 4.6, steamId: 1222680 },
    { id: 57, title: "BeamNG.drive", price: 24.99, platforms: ["pc"], genres: ["racing", "indie"], rating: 4.9, steamId: 284160 },
    { id: 58, title: "Mortal Kombat 1", price: 69.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["fighting", "action"], rating: 4.6, steamId: 1971870 },
    { id: 59, title: "Guilty Gear -Strive-", price: 39.99, platforms: ["pc", "ps", "xbox"], genres: ["fighting", "action"], rating: 4.8, steamId: 1384160 },
    { id: 60, title: "DRAGON BALL FighterZ", price: 59.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["fighting", "action"], rating: 4.8, steamId: 678950 },
    { id: 61, title: "Brawlhalla", price: 0.00, platforms: ["pc", "ps", "xbox", "sw"], genres: ["fighting", "indie", "platformer"], rating: 4.8, steamId: 341050 },
    { id: 62, title: "Injustice 2", price: 49.99, platforms: ["pc", "ps", "xbox"], genres: ["fighting", "action"], rating: 4.7, steamId: 627270 },
    { id: 63, title: "Outlast", price: 19.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["horror", "adventure"], rating: 4.8, steamId: 238320 },
    { id: 64, title: "Amnesia: The Dark Descent", price: 19.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["horror", "puzzle"], rating: 4.8, steamId: 57300 },
    { id: 65, title: "Phasmophobia", price: 13.99, platforms: ["pc", "ps", "xbox"], genres: ["horror", "indie", "survival"], rating: 4.9, steamId: 739630 },
    { id: 66, title: "Dead Space (2023)", price: 59.99, platforms: ["pc", "ps", "xbox"], genres: ["horror", "action", "shooter"], rating: 4.9, steamId: 1693980 },
    { id: 67, title: "Rust", price: 39.99, platforms: ["pc", "ps", "xbox"], genres: ["survival", "action", "shooter"], rating: 4.8, steamId: 252490 },
    { id: 68, title: "ARK: Survival Evolved", price: 14.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["survival", "action", "adventure"], rating: 4.6, steamId: 346110 },
    { id: 69, title: "The Forest", price: 19.99, platforms: ["pc", "ps"], genres: ["survival", "horror", "adventure"], rating: 4.8, steamId: 242760 },
    { id: 70, title: "Subnautica", price: 29.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["survival", "adventure", "indie"], rating: 4.9, steamId: 264710 },
    { id: 71, title: "Ori and the Will of the Wisps", price: 29.99, platforms: ["pc", "xbox", "sw"], genres: ["platformer", "adventure", "indie"], rating: 4.9, steamId: 1057090 },
    { id: 72, title: "Cuphead", price: 19.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["platformer", "indie", "action"], rating: 4.9, steamId: 268910 },
    { id: 73, title: "Crash Bandicoot N. Sane Trilogy", price: 39.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["platformer", "action"], rating: 4.8, steamId: 731490 },
    { id: 74, title: "Spelunky 2", price: 19.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["platformer", "indie"], rating: 4.8, steamId: 418530 },
    { id: 75, title: "The Witness", price: 39.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["puzzle", "indie", "adventure"], rating: 4.7, steamId: 210970 },
    { id: 76, title: "Baba Is You", price: 14.99, platforms: ["pc", "sw"], genres: ["puzzle", "indie"], rating: 4.9, steamId: 736260 },
    { id: 77, title: "The Talos Principle 2", price: 29.99, platforms: ["pc", "ps", "xbox"], genres: ["puzzle", "adventure"], rating: 4.9, steamId: 835960 },
    { id: 78, title: "Unpacking", price: 19.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["puzzle", "indie"], rating: 4.8, steamId: 1135690 },
    { id: 79, title: "Undertale", price: 9.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["indie", "rpg"], rating: 4.9, steamId: 391540 },
    { id: 80, title: "Slay the Spire", price: 24.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["indie", "strategy", "rpg"], rating: 4.9, steamId: 646570 },
    { id: 81, title: "Disco Elysium", price: 39.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["indie", "rpg", "adventure"], rating: 4.9, steamId: 632470 },
    { id: 82, title: "Outer Wilds", price: 24.99, platforms: ["pc", "ps", "xbox", "sw"], genres: ["indie", "adventure", "puzzle"], rating: 4.9, steamId: 1032750 },
    { id: 83, title: "Factorio", price: 35.00, platforms: ["pc", "sw"], genres: ["indie", "strategy", "survival"], rating: 4.9, steamId: 427520 }
];

// Helper to construct Steam image URLs
inventory.forEach(game => {
    if(game.steamId) {
        // Only set default if not already provided (allows manual override for tricky unreleased titles)
        if(!game.coverUrl) {
            game.coverUrl = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.steamId}/library_600x900.jpg`;
        }
        if(!game.heroBgUrl) {
            game.heroBgUrl = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.steamId}/library_hero.jpg`;
        }
        // Falsified screenshots for gallery UI mapping back to the same game ID using steam assets
        if(!game.screenshots || game.screenshots.length === 0) {
            game.screenshots = [
                `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.steamId}/library_hero.jpg`,
                `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.steamId}/page_bg_generated_v6b.jpg`,
                `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.steamId}/header.jpg`,
                `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.steamId}/capsule_616x353.jpg`
            ];
        }
    }
});


/* =======================================================
   ESTADO GLOBAL
   ======================================================= */
let cart = [];
let currentCarouselIndex = 0;
let carouselInterval;

// DATA CACHING LOCAL
let steamDataLocal = {};
fetch('steam_data.json')
    .then(r => r.json())
    .then(d => { steamDataLocal = d; console.log("Steam cache loaded."); })
    .catch(e => console.warn('Missing local steam data', e));

/* DOM ELEMENTS */
const gameGrid = document.getElementById('gameGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartCount = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const gameModal = document.getElementById('gameModal');
const gameModalBody = document.getElementById('gameModalBody');
const globalLightbox = document.getElementById('globalLightbox');
const lightboxImg = document.getElementById('lightboxImg');

document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    renderGrid(inventory);
    setupFilters();
    setupModals();
    injectSidebarIcons();
    setupUserProfile();
});

/* =======================================================
   SISTEMA DE NOTIFICACIONES TOAST
   ======================================================= */
function showNotification(title, message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Iconos según tipo
    const icons = {
        success: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
        info: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
        warning: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
        error: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'
    };

    toast.innerHTML = `
        <div class="toast-icon" style="display:flex; align-items:center;">${icons[type] || '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>'}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-msg">${message}</div>
        </div>
    `;

    container.appendChild(toast);

    // Click para cerrar
    toast.addEventListener('click', () => {
        toast.style.animation = 'toastOut 0.5s forwards';
        setTimeout(() => toast.remove(), 500);
    });

    // Auto cerrar
    setTimeout(() => {
        if(toast.parentElement) {
            toast.style.animation = 'toastOut 0.5s forwards';
            setTimeout(() => toast.remove(), 500);
        }
    }, 5000);
}

function setupUserProfile() {
    const profileBtn = document.getElementById('loginBtn');
    const dropdown = document.getElementById('profileDropdown');
    
    profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });

    // Mock Login notification
    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('authModal').classList.remove('active');
            showNotification('¡Bienvenido de nuevo!', 'Has iniciado sesión correctamente.');
        });
    }
}

function injectSidebarIcons() {
    document.querySelectorAll('.filter-plat').forEach(input => {
        const parent = input.parentElement;
        parent.style.display = 'flex';
        parent.style.alignItems = 'center';
        parent.style.gap = '8px';
        const textNode = Array.from(parent.childNodes).find(n => n.nodeType === 3 && n.textContent.trim().length > 0);
        if(textNode) {
            const span = document.createElement('span');
            span.innerHTML = ICONS[input.value] + ' <span style="margin-top:2px;">' + textNode.textContent.trim() + '</span>';
            span.style.display = 'flex';
            span.style.alignItems = 'center';
            span.style.gap = '8px';
            textNode.remove();
            parent.appendChild(span);
        }
    });
}

/* =======================================================
   1. MÓDULO RENDERIZADO CUADRÍCULA
   ======================================================= */
function renderGrid(games) {
    gameGrid.innerHTML = '';
    if(games.length === 0) {
        gameGrid.innerHTML = '<h3 style="color:#666; width:100%; grid-column:1/-1;">No hay resultados encontrados.</h3>';
        return;
    }
    
    games.forEach(game => {
        const card = document.createElement('article');
        card.className = 'game-card';
        card.innerHTML = `
            <img src="${game.coverUrl}" alt="${game.title}" class="cover" onerror="this.src='https://placehold.co/600x900/1a1a24/white?text=No+Cover'">
            <div class="card-rating">
                <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ${game.rating}
            </div>
            <div class="card-info">
                <div>
                    <h3>${game.title}</h3>
                    <div class="plat-icons">
                        ${game.platforms.map(p => ICONS[p]).join('')}
                    </div>
                </div>
                <div class="card-bottom">
                    <span class="price">${game.price}€</span>
                    <button class="btn-buy-icon click-catch" data-id="${game.id}">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14m-7-7h14"/></svg>
                    </button>
                </div>
            </div>
        `;
        // Allow clicking the card (but avoid firing twice if clicking the (+) button)
        card.addEventListener('click', (e) => {
            if(e.target.closest('.click-catch')) {
                addToCart(game.id);
            } else {
                openGameModal(game);
            }
        });
        gameGrid.appendChild(card);
    });
}

/* =======================================================
   2. MÓDULO FILTROS
   ======================================================= */
function setupFilters() {
    const checkPlat = document.querySelectorAll('.filter-plat');
    const checkGen = document.querySelectorAll('.filter-gen');
    const radioPrices = document.querySelectorAll('input[name="price"]');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');

    const executeFilter = () => {
        const plats = Array.from(checkPlat).filter(c => c.checked).map(c => c.value);
        const gens = Array.from(checkGen).filter(c => c.checked).map(c => c.value);
        const pLevel = document.querySelector('input[name="price"]:checked').value;
        const q = searchInput.value.toLowerCase();
        const sort = sortSelect.value;
        
        // Filter logic
        let filtered = inventory.filter(g => {
            const mPlat = plats.length === 0 || plats.some(p => g.platforms.includes(p));
            const mGen = gens.length === 0 || gens.some(gen => g.genres.includes(gen));
            const mSearch = q === '' || g.title.toLowerCase().includes(q);
            
            let mPrice = true;
            if(pLevel === 'under20') mPrice = g.price < 20;
            if(pLevel === 'under40') mPrice = g.price < 40;
            if(pLevel === 'over40') mPrice = g.price >= 40;
            
            return mPlat && mGen && mSearch && mPrice;
        });

        // Sort logic
        if(sort === 'cheap') filtered.sort((a,b) => a.price - b.price);
        if(sort === 'expensive') filtered.sort((a,b) => b.price - a.price);

        renderGrid(filtered);
    };

    checkPlat.forEach(el => el.addEventListener('change', executeFilter));
    checkGen.forEach(el => el.addEventListener('change', executeFilter));
    radioPrices.forEach(el => el.addEventListener('change', executeFilter));
    searchInput.addEventListener('input', executeFilter);
    sortSelect.addEventListener('change', executeFilter); // Sorting changes
}

/* =======================================================
   3. MÓDULO CARRUSEL HERO
   ======================================================= */
function initCarousel() {
    const parent = document.getElementById('heroCarousel');
    const dotsContainer = document.getElementById('carouselDots');
    
    const heroGames = [];

    // Setup Local Games First
    const localHeroIDs = [991, 992, 993];
    const localTags = ["EXCLUSIVA NINTENDO", "NUEVO LANZAMIENTO", "INDIE REVELACIÓN"];
    const localColors = ["#e60012", "#10b981", "#8b5cf6"];
    const localDescs = [
        "Vuelve a la misteriosa y tecnológica región de Luminalia. Experimenta un desarrollo urbano pionero y entabla lazos con criaturas de leyenda.",
        "El survival horror más puro regresa de la mano de Capcom. Una atmósfera asfixiante que coronará definitivamente a la saga del miedo.",
        "Una aventura críptica e inolvidable con un diseño artístico impecable que te consumirá la mente y el alma en cada nivel."
    ];
    
    localHeroIDs.forEach((id, idx) => {
        const gameItem = inventory.find(i => i.id === id);
        if (gameItem) {
            heroGames.push({
                ...gameItem,
                // Override background specifically for carousel to use local 16:9 images
                heroBgUrl: id === 991 ? 'images/pokemon_za.png' : (id === 992 ? 'images/re9.png' : 'images/absolum.png'),
                heroTag: localTags[idx],
                heroColor: localColors[idx],
                heroDesc: localDescs[idx]
            });
        }
    });

    const extraHeroIDs = [1, 2, 3, 12]; // Cyberpunk, Elden Ring, BG3, God of War
    const extraTags = ["RECOMENDADO", "JUEGO DEL AÑO", "RPG DEFINITIVO", "EN OFERTA"];
    const extraColors = ["#f59e0b", "#fbbf24", "#3b82f6", "#dc2626"];
    const extraDescs = [
        "Regresa a Night City con el mayor descuento de la temporada. Experimenta la redención definitiva de CD Projekt con un gunplay inigualable.",
        "Álzate, Sinluz, frente al mayor desafío jamás creado por Miyazaki y George R.R. Martin. Un mundo inabarcable te aguarda.",
        "Reúne a tu grupo. Tu aventura en Dungeons & Dragons soñada y GOTY indiscutible ya está disponible para coronar tu biblioteca.",
        "Embárcate hacia el norte helado en una épica y emotiva historia de supervivencia que rompe barreras entrañables."
    ];

    extraHeroIDs.forEach((id, idx) => {
        const gameItem = inventory.find(i => i.id === id);
        if (gameItem) {
            heroGames.push({
                ...gameItem,
                heroTag: extraTags[idx],
                heroColor: extraColors[idx],
                heroDesc: extraDescs[idx]
            });
        }
    });
    
    parent.innerHTML = '';
    dotsContainer.innerHTML = '';

    heroGames.forEach((game, index) => {
        const slide = document.createElement('div');
        slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        slide.innerHTML = `
            <div class="carousel-bg" style="background-image: url('${game.heroBgUrl}')"></div>
            <div class="hero-card" style="background-image: url('${game.heroBgUrl}')">
                <div class="hero-content">
                    <span class="hero-tag" style="background: ${game.heroColor}; box-shadow: 0 0 10px ${game.heroColor}">
                        ${game.heroTag}
                    </span>
                    <h2>${game.title}</h2>
                    <p>${game.heroDesc}</p>
                    <button class="btn btn-primary" onclick="addToCart(${game.id})" style="background: ${game.heroColor}; box-shadow: 0 5px 15px ${game.heroColor}80">
                        Añadir por ${game.price}€
                    </button>
                </div>
            </div>
        `;
        parent.appendChild(slide);

        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => setCarouselSlide(index));
        dotsContainer.appendChild(dot);
    });

    startCarousel(heroGames.length);
    document.getElementById('nextSlide').addEventListener('click', () => setCarouselSlide((currentCarouselIndex+1)%heroGames.length));
    document.getElementById('prevSlide').addEventListener('click', () => setCarouselSlide((currentCarouselIndex-1+heroGames.length)%heroGames.length));
}

function setCarouselSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    if(!slides.length) return;
    slides[currentCarouselIndex].classList.remove('active');
    dots[currentCarouselIndex].classList.remove('active');
    
    currentCarouselIndex = index;
    
    slides[currentCarouselIndex].classList.add('active');
    dots[currentCarouselIndex].classList.add('active');
    
    clearInterval(carouselInterval);
    startCarousel(slides.length);
}

function startCarousel(length) {
    carouselInterval = setInterval(() => {
        setCarouselSlide((currentCarouselIndex + 1) % length);
    }, 6000);
}

/* =======================================================
   4. MODALES, LIGHTBOX Y AUTENTICACIÓN
   ======================================================= */
function setupModals() {
    // Escuchar cierres globales
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal-overlay').classList.remove('active');
        });
    });

    // Cerrar si se clica fuera del contenido
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if(e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    // Auth logic
    const authModal = document.getElementById('authModal');
    document.getElementById('loginBtn').addEventListener('click', () => authModal.classList.add('active'));
    document.getElementById('authForm').addEventListener('submit', (e) => {
        e.preventDefault();
        authModal.classList.remove('active');
        document.getElementById('loginBtn').innerText = "Mi Perfil (Conectado)";
        document.getElementById('loginBtn').style.color = "var(--accent-red)";
    });

    // Cart Drawer Toggle
    document.getElementById('cartBtn').addEventListener('click', () => cartDrawer.classList.add('open'));
    document.getElementById('closeCart').addEventListener('click', () => cartDrawer.classList.remove('open'));
    
    // Lightbox
    document.querySelector('.lightbox-close').addEventListener('click', () => globalLightbox.classList.remove('active'));
}

window.openGameModal = function(game) {
    let desc = game.desc || ("Descubre un mundo épico de posibilidades en " + game.title + ". Disfruta de la experiencia definitiva en consolas de nueva generación o PC con tasas de fotogramas altísimas y un apartado visual soberbio que corta el aliento. ¡No esperes a que te lo cuenten y sumérgete hoy mismo!");
    let finalScreenshots = game.screenshots || [];

    if (game.steamId && steamDataLocal[game.steamId]) {
        desc = steamDataLocal[game.steamId].desc;
        finalScreenshots = steamDataLocal[game.steamId].screenshots;
    }

    gameModalBody.innerHTML = `
        <div class="m-cover">
            <img src="${game.coverUrl}" alt="${game.title}" onerror="this.src='https://placehold.co/600x900/1a1a24/white?text=No+Cover'">
        </div>
        <div class="m-info">
            <h2>${game.title}</h2>
            <div class="m-badge-row">
                <span class="m-badge">⭐ ${game.rating}/5</span>
                ${game.platforms.map(p => `<span class="m-badge" style="display:inline-flex; align-items:center; gap:6px;">${ICONS[p]} ${p.toUpperCase()}</span>`).join('')}
                ${game.genres.map(g => `<span class="m-badge">${g.toUpperCase()}</span>`).join('')}
            </div>
            
            <p class="m-desc">${desc}</p>
            
            <h4 style="margin-bottom:10px; color:white;">Artes y Capturas:</h4>
            <div class="m-gallery">
                ${finalScreenshots.map(s => `<img src="${s}" alt="screenshot" onclick="openLightbox('${s}')" onerror="this.style.display='none'">`).join('')}
            </div>

            <div class="m-buy-box">
                <span class="m-price">${game.price}€</span>
                <button class="btn btn-primary m-buy-btn" onclick="addToCart(${game.id})">Añadir a Carrito</button>
            </div>
        </div>
    `;
    gameModal.classList.add('active');
}

window.openLightbox = function(src) {
    // Si es un thumb, previsualizamos tamaño original aproximado en steam
    lightboxImg.src = src.replace('192x108', '1920x1080'); 
    globalLightbox.classList.add('active');
}


/* =======================================================
   5. MÓDULO CARRITO DE COMPRAS
   ======================================================= */
window.addToCart = function(id) {
    const g = inventory.find(i => i.id === id);
    if(g) {
        cart.push(g);
        renderCart();
        
        showNotification('Agregado al Carrito', `${g.title} se ha añadido correctamente.`);

        // Shake feedback
        const cartBtn = document.getElementById('cartBtn');
        cartBtn.style.transform = 'scale(1.2)';
        setTimeout(() => cartBtn.style.transform = 'scale(1)', 200);
    }
}

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    renderCart();
}

function renderCart() {
    cartCount.innerText = cart.length;
    
    if(cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="cart-empty">Tú carrito está triste y vacío.</div>';
        cartTotalPrice.innerText = '0.00€';
        return;
    }

    let itemsHtml = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        itemsHtml += `
            <div class="cart-item">
                <img src="${item.coverUrl}" alt="${item.title}" onerror="this.src='https://placehold.co/600x900/1a1a24/white?text=No+Cover'">
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <p>${item.price}€</p>
                </div>
                <button class="cart-remove" onclick="removeFromCart(${index})">Eliminar</button>
            </div>
        `;
    });
    cartItemsContainer.innerHTML = itemsHtml;
    cartTotalPrice.innerText = total.toFixed(2) + '€';

    // Checkout button notification
    const checkoutBtn = document.querySelector('.btn-checkout');
    if(checkoutBtn) {
        checkoutBtn.onclick = () => {
            if(cart.length > 0) {
                cart = [];
                renderCart();
                cartDrawer.classList.remove('open');
                showNotification('¡Compra Finalizada!', 'Gracias por confiar en Griffterz. Recibirás tus claves pronto.', 'success');
            }
        };
    }
}
