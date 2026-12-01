// ==========================================
// TRAILTREK PH
// MINDANAO MOUNTAIN HIKING PLANNER
// ==========================================

const RAW_MOUNTAINS = [
    // ---------- EASY ----------
    ["Viper's Peak", "Toril, Davao City", "easy", 6.9900, 125.4500, 1],
    ["Layag Peak", "Toril, Davao City", "easy", 6.9700, 125.4400, 1],
    ["Green Mountain View", "Tugbok, Davao City", "easy", 7.1000, 125.5000, 1],
    ["Mt. Karilongan", "Davao City", "easy", 7.1200, 125.4200, 1],
    ["Mt. Puting Bato", "Samal Island, Davao del Norte", "easy", 7.0700, 125.7200, 1],
    ["Kanaan Ridge / Labuto Peak", "Samal Island, Davao del Norte", "easy", 7.0500, 125.7200, 1],
    ["Mt. Megatong", "Talaingod, Davao del Norte", "easy", 7.5500, 125.8000, 1],
    ["Linantao Peak", "New Corella, Davao del Norte", "easy", 7.6000, 125.8000, 1],
    ["Bong Bato Peak", "Matanao, Davao del Sur", "easy", 6.7200, 125.2300, 1],
    ["Kagan Dinagsaan Peak", "Banaybanay, Davao Oriental", "easy", 6.9700, 126.0100, 1],
    ["Mt. Mambutig", "Tarragona, Davao Oriental", "easy", 6.9500, 126.4000, 1],

    ["Panimahawa Ridge", "Impasug-ong, Bukidnon", "easy", 8.3000, 125.0000, 1],
    ["Mt. Alig", "Talakag, Bukidnon", "easy", 8.2300, 124.6000, 1],
    ["Musuan Peak", "Maramag, Bukidnon", "easy", 7.8786, 125.0644, 0],
    ["Capistrano Hill", "Malaybalay, Bukidnon", "easy", 8.1600, 125.1200, 1],
    ["Mt. Baclasan", "Malaybalay, Bukidnon", "easy", 8.1200, 125.1500, 1],
    ["Mt. Palaopao", "Sumilao, Bukidnon", "easy", 8.3300, 124.9700, 1],
    ["Mt. Anggas", "Gitagum, Misamis Oriental", "easy", 8.5800, 124.4000, 1],
    ["Mt. Sipaka", "Talisayan, Misamis Oriental", "easy", 8.5500, 124.8500, 1],
    ["Mount Agad-Agad", "Iligan City, Lanao del Norte", "easy", 8.2100, 124.2900, 1],

    ["Sanchez Peak", "General Santos City, South Cotabato", "easy", 6.1500, 125.2000, 1],
    ["Buko-Buko Peak", "General Santos City, South Cotabato", "easy", 6.1200, 125.1800, 1],
    ["The Grand La Palmera Mountain Ridge", "Columbio, Sultan Kudarat", "easy", 6.7700, 124.9000, 1],
    ["Sumalili Peak / Hugot Mountain", "Arakan, North Cotabato", "easy", 7.3700, 125.1700, 1],
    ["Mount Mayapay", "Butuan City, Agusan del Norte", "easy", 8.9500, 125.5400, 1],
    ["Mt. Magdiwata", "San Francisco, Agusan del Sur", "easy", 8.5000, 125.9700, 1],
    ["Linabo Peak", "Dipolog City, Zamboanga del Norte", "easy", 8.5800, 123.3400, 1],
    ["Mt. Pulong Bato", "Zamboanga City", "easy", 6.9500, 122.0800, 1],
    ["Mt. Minandar", "Datu Odin Sinsuat, Maguindanao del Norte", "easy", 7.2000, 124.4000, 1],
    ["Bud Bongao", "Bongao, Tawi-Tawi", "easy", 5.0333, 119.7667, 0],

    // ---------- INTERMEDIATE ----------
    ["Mt. Loay Nature Park", "Santa Cruz, Davao del Sur", "intermediate", 6.8300, 125.4000, 1],
    ["Mt. Dinor", "Santa Cruz, Davao del Sur", "intermediate", 6.8500, 125.3800, 1],
    ["Bamboo Peak / Buntod ta Laya", "Santa Cruz, Davao del Sur", "intermediate", 6.8300, 125.4000, 1],
    ["Mt. Tipolog", "Tamayong, Davao City", "intermediate", 7.1800, 125.4500, 1],
    ["Mt. Sibulan", "Santa Cruz, Davao del Sur", "intermediate", 6.8800, 125.4000, 1],

    ["Mt. Kulago", "Impasug-ong, Bukidnon", "intermediate", 8.3000, 125.0000, 1],
    ["Mt. Kiamo", "Malaybalay, Bukidnon", "intermediate", 8.0000, 125.1000, 1],
    ["Mount Hibok-Hibok", "Mambajao, Camiguin", "intermediate", 9.2000, 124.6747, 0],
    ["Mount Timpoong", "Camiguin", "intermediate", 9.1667, 124.7000, 1],
    ["Mt. Mambajao", "Camiguin", "intermediate", 9.2500, 124.7200, 1],

    ["Mount Parker / Melibengoy – Lake Holon", "T'boli, South Cotabato", "intermediate", 6.1167, 124.8667, 1],
    ["Landayao Peak", "Tupi, South Cotabato", "intermediate", 6.3300, 125.0300, 1],
    ["Mt. Sinaka", "Arakan, North Cotabato", "intermediate", 7.3700, 125.1500, 1],
    ["Mount Dapiak", "Zamboanga del Norte", "intermediate", 8.4000, 123.3000, 1],
    ["Mt. Ampiro", "Zamboanga del Norte / Misamis Occidental", "intermediate", 8.4000, 123.6000, 1],
    ["Mt. Sugar Loaf", "Zamboanga del Sur", "intermediate", 7.8000, 123.4000, 1],

    // ---------- MAJOR / TECHNICAL ----------
    ["Mount Apo", "Davao del Sur / North Cotabato · 2,954 MASL", "major", 6.9873, 125.2704, 0],
    ["Mt. Talomo", "Davao City / Davao del Sur · 2,674 MASL", "major", 6.9800, 125.2200, 1],
    ["Mt. Tagubud", "Maragusan / New Bataan, Davao de Oro · 2,670 MASL", "major", 7.3000, 126.0800, 1],
    ["Mt. Candalaga", "Maragusan, Davao de Oro · 2,402 MASL", "major", 7.3000, 126.1000, 1],
    ["Mt. Kampalili", "Davao de Oro / Davao Oriental · 2,396 MASL", "major", 7.2833, 126.3333, 1],
    ["Mt. Pandadagsakan", "Davao de Oro", "major", 7.4500, 126.1500, 1],
    ["Mount Hamiguitan", "Davao Oriental · 1,620 MASL", "major", 6.7167, 126.1667, 0],

    ["Mount Dulang-Dulang", "Lantapan, Bukidnon · 2,938 MASL", "major", 8.0000, 124.9200, 0],
    ["Mount Kitanglad", "Impasug-ong, Bukidnon · 2,899 MASL", "major", 8.1333, 124.9000, 0],
    ["Mount Kalatungan", "Pangantucan, Bukidnon · 2,880 MASL", "major", 7.9500, 124.8200, 0],
    ["Mount Wiji / Lumpanag", "Pangantucan, Bukidnon · 2,819 MASL", "major", 7.8300, 124.8300, 1],
    ["Mt. Maagnaw", "Lantapan, Bukidnon · 2,742 MASL", "major", 8.0000, 124.8800, 1],
    ["Mt. Lumuluyaw", "Bukidnon · 2,612 MASL", "major", 8.0500, 124.9000, 1],
    ["Mt. Tuminungan", "Bukidnon · 2,400 MASL", "major", 8.0000, 125.0000, 1],
    ["Mount Kilakron", "Bukidnon · 2,329 MASL", "major", 8.0000, 125.0000, 1],
    ["Mt. Mangaban", "Bukidnon", "major", 7.9000, 125.0000, 1],

    ["Mount Balatukan", "Gingoog / Claveria, Misamis Oriental · 2,450 MASL", "major", 8.6000, 125.1000, 1],
    ["Mount Malindang", "Misamis Occidental · 2,404 MASL", "major", 8.2167, 123.6333, 0],
    ["Mount Lumot", "Gingoog / Claveria, Misamis Oriental · 2,253 MASL", "major", 8.5800, 125.0500, 1],
    ["Mount Sumagaya", "Claveria, Misamis Oriental / Pantaron Range · 2,247 MASL", "major", 8.5500, 125.1000, 1],
    ["Mt. Iniaoan", "Nunungan, Lanao del Norte · 2,204 MASL", "major", 7.8300, 123.9500, 1],
    ["Mount Matutum", "Tupi, South Cotabato · 2,286 MASL", "major", 6.3667, 125.0000, 0],
    ["Mt. Busa", "Sarangani / South Cotabato · 2,083 MASL", "major", 5.9700, 125.1000, 1],
    ["Mount Hilong-Hilong", "Agusan del Norte / Surigao del Sur · 2,012 MASL", "major", 9.1000, 125.7000, 1],
    ["Mt. Mabaho", "Agusan del Norte · 1,860 MASL", "major", 9.1000, 125.5000, 1],
    ["Mt. Legaspi", "Surigao del Norte · 1,170 MASL", "major", 9.7800, 125.4900, 1],
    ["Mount Piapayungan / Blue Mountain", "Lanao del Sur / Cotabato · 2,815 MASL", "major", 7.5500, 124.3000, 1],
    ["Mount Ragang / Makaturing", "Lanao del Sur / Cotabato · Restricted access", "major", 7.6914, 124.5058, 0],

    // ---------- ADDITIONAL UNRATED PEAKS ----------
    ["Abiogan Ridge", "Bukidnon", "unrated", 8.1000, 125.0000, 1],
    ["Mt. Kaatoan", "Bukidnon", "unrated", 8.0000, 125.0000, 1],
    ["Mt. Kalo-Kalo", "Bukidnon", "unrated", 8.0000, 125.0000, 1],
    ["Mt. Kibuwa", "Bukidnon", "unrated", 8.0000, 125.0000, 1],
    ["Mt. Pinulutan", "Bukidnon", "unrated", 8.0000, 125.0000, 1],
    ["Mt. Pigngalngalan", "Bukidnon", "unrated", 8.0000, 125.0000, 1],
    ["Mt. Kalumotan", "Davao de Oro", "unrated", 7.4000, 126.1000, 1],
    ["Posto Pierro", "Davao de Oro", "unrated", 7.4000, 126.0000, 1],
    ["Mount Monkeyawa", "Santa Maria, Davao Occidental", "unrated", 6.5500, 125.4500, 1],
    ["Mount Sining Capan", "Basilan", "unrated", 6.5500, 122.0000, 1],
    ["Mt. Kambinlio", "Dinagat Islands, Surigao del Norte", "unrated", 10.1000, 125.6000, 1],
    ["Mt. Redondo", "Dinagat Islands, Surigao del Norte", "unrated", 10.2000, 125.6000, 1],
    ["Mt. Pasonanca", "Pasonanca Natural Park, Zamboanga City", "unrated", 7.1000, 122.0500, 1],
    ["Mt. Matiao", "Mati City, Davao Oriental", "unrated", 6.9000, 126.2000, 1],
    ["Mt. Mimbilisan", "Misamis Oriental", "unrated", 8.5000, 124.5000, 1],
    ["Mt. Daguma", "Daguma Range, Sultan Kudarat / South Cotabato", "unrated", 6.5000, 124.7000, 1],

    // AGUSAN AND CARAGA
    ["Kasunugan Peak", "Agusan del Norte · 350 MASL", "intermediate", 8.9500, 125.5500, 1],
    ["Mt. Palhi", "Dinagat Islands · 730 MASL", "intermediate", 9.9500, 125.6500, 1],
    ["Mt. Kanytagtiw", "Surigao del Norte · 1,027 MASL", "major", 9.7500, 125.4500, 1],
    ["Mt. Agutuganon", "Agusan del Sur · UNRATED", "unrated", 8.7000, 126.2000, 1],
    ["Mt. Pasian", "Agusan del Sur · UNRATED", "unrated", 8.6000, 126.1000, 1],

    // BUKIDNON AND NORTHERN MINDANAO
    ["Mt. Tangkulangan", "Bukidnon · 1,678 MASL", "intermediate", 7.8500, 124.7500, 1],
    ["Mt. Inayawan", "Lanao del Norte · UNRATED", "unrated", 8.1500, 124.0000, 1],
    ["Mt. Tago Range", "Bukidnon · UNRATED", "unrated", 8.4000, 125.1000, 1],

    // DAVAO REGION
    ["Mt. Mayo", "Davao Oriental · 1,738 MASL", "intermediate", 7.2500, 126.2500, 1],
    ["Mt. Dinagsaan", "Davao Oriental · 760 MASL", "easy", 6.9700, 126.0100, 1],

    // SOCCSKSARGEN
    ["Bulldog Peak", "South Cotabato · 1,673 MASL", "intermediate", 6.2000, 124.9000, 1],
    ["Kafok Peak", "South Cotabato · 1,047 MASL", "intermediate", 6.2500, 124.9500, 1],
    ["Kolon Peak", "South Cotabato · 714 MASL", "easy", 6.3000, 124.9500, 1],
    ["Nangkaan Ridge", "North Cotabato · 620 MASL", "easy", 7.1000, 124.9500, 1],
    ["Mt. Pitot Kalabaw", "Sultan Kudarat · 1,503 MASL", "major", 6.5500, 124.6500, 1],
    ["Ugis Peak", "Sultan Kudarat · 930 MASL", "intermediate", 6.5500, 124.7000, 1],

    // ZAMBOANGA PENINSULA
    ["Mt. Ilihan", "Zamboanga del Norte · 500 MASL", "easy", 8.5500, 123.3500, 1],
    ["Mt. Tapi", "Zamboanga del Norte · 700 MASL", "easy", 8.4500, 123.2500, 1],
    ["Mt. Timolan", "Zamboanga del Sur · 1,177 MASL", "intermediate", 7.9500, 123.4500, 1],
    ["Mt. Dupungan", "Zamboanga del Sur · 396 MASL", "easy", 7.9000, 123.4000, 1],
    ["Mt. Murok", "Zamboanga del Sur · 1,300 MASL", "intermediate", 7.9000, 123.5000, 1],
    ["Mt. Pinukis", "Zamboanga del Sur · 1,532 MASL", "intermediate", 7.9500, 123.4500, 1],

    // LANAO DEL SUR
    ["Mt. Butig", "Lanao del Sur · UNRATED", "unrated", 7.7500, 124.3000, 1],

    // SARANGANI AND SOUTHERN MINDANAO
    ["Mt. Latian", "Sarangani · UNRATED", "unrated", 6.3000, 125.1000, 1],
    ["Mt. Three Kings", "South Cotabato · UNRATED", "unrated", 6.1000, 124.9000, 1]
];

// ==========================================
// RICH TRAIL METADATA & WAYPOINTS
// ==========================================

const TRAIL_PROFILES = {
    "mount apo": {
        jumpOff: "Brgy. Kapatagan, Digos / Sta. Cruz, Davao del Sur",
        duration: "2D1N – 3D2N (14–18 hrs total)",
        distanceKm: 18.5,
        overnight: true,
        waterAvailability: "Reliable streams at Camp 1 & Lake Venado (treat/filter before drinking).",
        permits: "Mandatory DENR-PAMB advance booking, medical certificate, and accredited local guide/porter.",
        bestMonths: "March – May, October – November",
        waypoints: [
            { lat: 6.9495, lon: 125.3180, ele: 1120, label: "Kapatagan Jump-off" },
            { lat: 6.9610, lon: 125.3035, ele: 1580, label: "Tumpis / Paradise Camp" },
            { lat: 6.9735, lon: 125.2890, ele: 2150, label: "Boulder Face Base" },
            { lat: 6.9820, lon: 125.2785, ele: 2620, label: "Sulfur Vents Ridge" },
            { lat: 6.9873, lon: 125.2704, ele: 2954, label: "Mt. Apo Summit" }
        ]
    },
    "mount kitanglad": {
        jumpOff: "Sitio Intavas, Brgy. La Fortuna, Impasug-ong, Bukidnon",
        duration: "2D1N (10–13 hrs total)",
        distanceKm: 13.2,
        overnight: true,
        waterAvailability: "Water available at Bunkhouse / Ranger Station; carry 2.5L for summit push.",
        permits: "DENR Protected Area Management Board (PAMB) permit + Barangay & Tribal Ritual Fee.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 8.1680, lon: 124.9380, ele: 1350, label: "Intavas Jump-off" },
            { lat: 8.1560, lon: 124.9250, ele: 1820, label: "Mossy Forest Entry" },
            { lat: 8.1440, lon: 124.9120, ele: 2350, label: "Monkey-Eating Eagle Ridge" },
            { lat: 8.1333, lon: 124.9000, ele: 2899, label: "Mt. Kitanglad Summit" }
        ]
    },
    "mount dulang dulang": {
        jumpOff: "Brgy. Songco, Lantapan, Bukidnon",
        duration: "2D1N (11–14 hrs total)",
        distanceKm: 14.0,
        overnight: true,
        waterAvailability: "Water point at Manny's Garden / Langkayugan; limited near summit.",
        permits: "PAMB clearance, Talaandig tribal ritual coordination, and mandatory local guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 7.9680, lon: 124.9480, ele: 1480, label: "Songco Jump-off" },
            { lat: 7.9790, lon: 124.9390, ele: 1960, label: "Bol-ogan Camp" },
            { lat: 7.9910, lon: 124.9300, ele: 2510, label: "Cloud Forest Ridge" },
            { lat: 8.0000, lon: 124.9200, ele: 2938, label: "Mt. Dulang-Dulang Summit" }
        ]
    },
    "mount kalatungan": {
        jumpOff: "Brgy. Mendis, Pangantucan, Bukidnon",
        duration: "2D1N – 3D2N (12–16 hrs total)",
        distanceKm: 15.4,
        overnight: true,
        waterAvailability: "Stream near mid-trail / Dwarf Bamboo Camp; carry extra water for upper ridge.",
        permits: "Pangantucan LGU / Tourism advance booking, ID, seedling fee, and Talaandig ritual items (live chicken, wine, coins, cloth strips) + accredited guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 7.9320, lon: 124.8380, ele: 1460, label: "Mendis Basecamp" },
            { lat: 7.9395, lon: 124.8265, ele: 1907, label: "Kikikoka Peak" },
            { lat: 7.9465, lon: 124.8145, ele: 2470, label: "Sako Campsite" },
            { lat: 7.9550, lon: 124.8025, ele: 2880, label: "Mt. Kalatungan Summit" }
        ]
    },
    "mount parker melibengoy lake holon": {
        jumpOff: "Brgy. Salacafe, T'boli, South Cotabato (via T'boli Proper)",
        duration: "Dayhike or 2D1N (3–4 hrs to lake; 5–7 hrs loop)",
        distanceKm: 7.8,
        overnight: true,
        waterAvailability: "Lake Holon crater lake and trail water points available; filter or boil before drinking.",
        permits: "Register at T'boli Municipal Tourism Office for briefing, environmental/cultural fees, and accredited T'boli guide/habal-habal.",
        bestMonths: "January – May, September – November",
        waypoints: [
            { lat: 6.1360, lon: 124.8920, ele: 1180, label: "Salacafe Jump-off" },
            { lat: 6.1285, lon: 124.8810, ele: 1450, label: "Sitio Kule / Mid-Trail" },
            { lat: 6.1215, lon: 124.8720, ele: 1750, label: "Crater Rim View Deck" },
            { lat: 6.1167, lon: 124.8667, ele: 1490, label: "Lake Holon / Parker Basin" }
        ]
    },
    "mount hamiguitan": {
        jumpOff: "Brgy. La Union, San Isidro, Davao Oriental",
        duration: "3D2N (16–20 hrs total)",
        distanceKm: 26.0,
        overnight: true,
        waterAvailability: "Water points at designated lower/mid sanctuary camps; limited in upper bonsai forest.",
        permits: "Advance DENR-PAMB / PASu climb permit, government ID, medical certificate, trekking fee, and mandatory guide/porter ratio (1:5).",
        bestMonths: "February – May",
        waypoints: [
            { lat: 6.7420, lon: 126.1420, ele: 240, label: "La Union Sanctuary Gate" },
            { lat: 6.7320, lon: 126.1510, ele: 860, label: "Lower Forest Camp" },
            { lat: 6.7235, lon: 126.1590, ele: 1240, label: "Bonsai / Pygmy Forest" },
            { lat: 6.7167, lon: 126.1667, ele: 1620, label: "Mt. Hamiguitan Summit" }
        ]
    },
    "mount malindang": {
        jumpOff: "Misamis Occidental (Don Victoriano / Ozamiz / Gingoog routes)",
        duration: "2D1N – 3D2N (12–16 hrs total)",
        distanceKm: 16.0,
        overnight: true,
        waterAvailability: "Reliable forest streams and Lake Duminagat near camp areas; boil/filter before use.",
        permits: "DENR-PAMB protected area permit coordinated through LGU / Tourism Office and local guides.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 8.1920, lon: 123.6120, ele: 980, label: "Park Entry Trailhead" },
            { lat: 8.2030, lon: 123.6210, ele: 1560, label: "Lake Duminagat Camp" },
            { lat: 8.2110, lon: 123.6290, ele: 2040, label: "Mossy Ridge Ascent" },
            { lat: 8.2167, lon: 123.6333, ele: 2404, label: "Mt. Malindang Summit" }
        ]
    },
    "mount hibok hibok": {
        jumpOff: "Ardent Hot Spring Trailhead, Mambajao, Camiguin",
        duration: "Dayhike (6–8 hrs roundtrip)",
        distanceKm: 8.4,
        overnight: false,
        waterAvailability: "No reliable water sources on trail; bring at least 2–3L from Mambajao.",
        permits: "DENR CENRO Mambajao permit required prior to climb + accredited local guide.",
        bestMonths: "March – June",
        waypoints: [
            { lat: 9.2185, lon: 124.6930, ele: 280, label: "Ardent Jump-off" },
            { lat: 9.2120, lon: 124.6865, ele: 680, label: "Mossy Forest Station" },
            { lat: 9.2055, lon: 124.6805, ele: 1050, label: "Crater Rim Ascent" },
            { lat: 9.2000, lon: 124.6747, ele: 1332, label: "Mt. Hibok-Hibok Summit" }
        ]
    },
    "mount matutum": {
        jumpOff: "Sitio Glandang, Brgy. Kablon, Tupi, South Cotabato",
        duration: "Dayhike or 2D1N (8–11 hrs)",
        distanceKm: 10.6,
        overnight: false,
        waterAvailability: "Last refill at Sitio Glandang jump-off; zero water along steep crater trail.",
        permits: "Tupi Municipal Tourism Office registration, environmental fee, and local guide.",
        bestMonths: "January – May",
        waypoints: [
            { lat: 6.3420, lon: 125.0280, ele: 890, label: "Sitio Glandang Jump-off" },
            { lat: 6.3510, lon: 125.0185, ele: 1380, label: "Camp 1 / Rope Segment" },
            { lat: 6.3595, lon: 125.0090, ele: 1860, label: "Camp 2" },
            { lat: 6.3667, lon: 125.0000, ele: 2286, label: "Mt. Matutum Summit" }
        ]
    },
    "musuan peak": {
        jumpOff: "Central Mindanao University (CMU) Area, Maramag, Bukidnon",
        duration: "Dayhike (1.5–2.5 hrs roundtrip)",
        distanceKm: 3.2,
        overnight: false,
        waterAvailability: "No water source on the peak; carry 1–1.5L from Maramag.",
        permits: "Check local barangay / university access rules and weather advisory before ascending.",
        bestMonths: "January – May, October – December",
        waypoints: [
            { lat: 7.8710, lon: 125.0580, ele: 340, label: "Maramag Base" },
            { lat: 7.8748, lon: 125.0612, ele: 510, label: "Lower Grassy Slope" },
            { lat: 7.8786, lon: 125.0644, ele: 646, label: "Musuan Peak" }
        ]
    },
    "mount mayapay": {
        jumpOff: "Brgy. Silongan / Bonbon, Butuan City, Agusan del Norte",
        duration: "Dayhike (4–6 hrs roundtrip)",
        distanceKm: 6.8,
        overnight: false,
        waterAvailability: "Carry 2L water from Butuan; limited/unverified water along upper trail.",
        permits: "Register at Barangay / Butuan Tourism desk and coordinate with local guides.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 8.9380, lon: 125.5280, ele: 120, label: "Butuan Jump-off" },
            { lat: 8.9435, lon: 125.5360, ele: 360, label: "Forest Trail Entry" },
            { lat: 8.9480, lon: 125.5450, ele: 540, label: "Ridge Trail" },
            { lat: 8.9500, lon: 125.5400, ele: 675, label: "Mt. Mayapay Peak" }
        ]
    },
    "bud bongao": {
        jumpOff: "Brgy. Pasiagan Trailhead, Bongao, Tawi-Tawi",
        duration: "Dayhike (2–3 hrs roundtrip)",
        distanceKm: 3.4,
        overnight: false,
        waterAvailability: "Stores at trailhead base; bring 1.5L for humid coastal ascent.",
        permits: "Barangay / Tourism desk log-in at base; observe sacred site & macaque etiquette.",
        bestMonths: "Year-round (best February – May)",
        waypoints: [
            { lat: 5.0255, lon: 119.7595, ele: 45, label: "Pasiagan Base" },
            { lat: 5.0285, lon: 119.7625, ele: 140, label: "Concrete Steps" },
            { lat: 5.0310, lon: 119.7648, ele: 245, label: "Tampat Shrine" },
            { lat: 5.0333, lon: 119.7667, ele: 342, label: "Bud Bongao Peak" }
        ]
    }
};

function buildMountainMetadata(mountain) {
    const key = normalize(mountain.name);
    const custom = TRAIL_PROFILES[key];
    if (custom) return custom;

    const maslMatch = mountain.elevation ? parseInt(mountain.elevation.replace(/,/g, ""), 10) : null;
    const summitEle = maslMatch || (
        mountain.level === "major" ? 2150 :
        mountain.level === "intermediate" ? 1280 : 640
    );
    const baseEle = Math.max(80, Math.round(summitEle * 0.34));
    const mid1Ele = Math.round(baseEle + (summitEle - baseEle) * 0.42);
    const mid2Ele = Math.round(baseEle + (summitEle - baseEle) * 0.76);

    const defaultsByLevel = {
        easy: {
            duration: "Dayhike (2–4 hrs roundtrip)",
            distanceKm: 4.5,
            overnight: false,
            waterAvailability: "Limited trail water; carry 1.5–2L from the jump-off barangay.",
            permits: "Barangay / LGU Tourism log-in & environmental fee; local guide recommended.",
            bestMonths: "February – May, October – December"
        },
        intermediate: {
            duration: "Dayhike or 2D1N (5–8 hrs)",
            distanceKm: 8.2,
            overnight: false,
            waterAvailability: "Seasonal streams mid-trail; carry at least 2.5L from jump-off.",
            permits: "Municipal Tourism / DENR registration and accredited local guide required.",
            bestMonths: "February – May"
        },
        major: {
            duration: "2D1N – 3D2N (10–16 hrs total)",
            distanceKm: 13.5,
            overnight: true,
            waterAvailability: "Campsite water sources vary by season; verify with guide before ascent.",
            permits: "Mandatory DENR-PAMB / LGU permit, waiver, and accredited mountain guide.",
            bestMonths: "February – May"
        },
        unrated: {
            duration: "Half-day to Overnight (Verify locally)",
            distanceKm: 6.5,
            overnight: false,
            waterAvailability: "Unverified trail water; carry full supply (2–3L) from jump-off.",
            permits: "Coordinate with local Barangay / Municipal Tourism Office prior to climb.",
            bestMonths: "Dry months (February – May)"
        }
    };

    const base = defaultsByLevel[mountain.level] || defaultsByLevel.unrated;
    const { lat, lon } = mountain.coordinates;

    return {
        jumpOff: `${mountain.region} Trailhead`,
        duration: base.duration,
        distanceKm: base.distanceKm,
        overnight: base.overnight,
        waterAvailability: base.waterAvailability,
        permits: mountain.note
            ? `${mountain.note}. Secure clearance from LGU / DENR before visiting.`
            : base.permits,
        bestMonths: base.bestMonths,
        waypoints: [
            { lat: +(lat - 0.024).toFixed(4), lon: +(lon - 0.022).toFixed(4), ele: baseEle, label: "Jump-off" },
            { lat: +(lat - 0.015).toFixed(4), lon: +(lon - 0.014).toFixed(4), ele: mid1Ele, label: "Station 1" },
            { lat: +(lat - 0.007).toFixed(4), lon: +(lon - 0.006).toFixed(4), ele: mid2Ele, label: "Ridge Camp" },
            { lat, lon, ele: summitEle, label: "Summit" }
        ]
    };
}

// ==========================================
// NORMALIZE MOUNTAIN DATABASE
// ==========================================

function normalize(value) {
    return String(value)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\bmt\b\.?/g, "mount")
        .replace(/[^a-z0-9 ]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

const mountains = RAW_MOUNTAINS.map(
    ([name, region, level, lat, lon, approx]) => {
        const normalizedLevel = String(level).toLowerCase();
        const elevationMatch = region.match(/([\d,]+)\s*MASL/);

        const mountainObj = {
            name,
            region: region.split("·")[0].trim(),
            elevation: elevationMatch ? elevationMatch[1] + " MASL" : null,
            note: region.includes("Restricted") ? "Restricted access" : null,
            level: normalizedLevel,
            coordinates: { lat, lon },
            approximate: approx === 1,
            key: normalize(name + " " + region)
        };

        mountainObj.meta = buildMountainMetadata(mountainObj);
        return mountainObj;
    }
);

// ==========================================
// STATE & DOM ELEMENTS
// ==========================================

let map = null;
let activeMarker = null;
let trailLayerGroup = null;
let trailVisible = true;
let selectedMountain = null;
let latestWeatherSummary = null;
let activeMetaTab = "overview";
let checkedGearSet = new Set();
let weatherRequest = 0;
let suggestionItems = [];
let activeSuggestion = -1;

const searchInput = document.getElementById("mountainSearch");
const difficultyFilter = document.getElementById("difficultyFilter");
const suggestionBox = document.getElementById("suggestions");
const infoBox = document.getElementById("mountainInfo");

// ==========================================
// HELPERS
// ==========================================

function showStatus(message, isError = false) {
    const status = document.getElementById("searchStatus");
    status.textContent = message;
    status.classList.toggle("error", isError);
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function formatCoordinates(lat, lon) {
    return Math.abs(lat).toFixed(4) +
        "°" + (lat >= 0 ? "N" : "S") + ", " +
        Math.abs(lon).toFixed(4) +
        "°" + (lon >= 0 ? "E" : "W");
}

function getDifficulty(level) {
    const labels = {
        easy: "Easy · 1/9–3/9",
        intermediate: "Intermediate · 4/9–6/9",
        major: "Major / Technical · 7/9–9/9",
        unrated: "Additional / Unrated"
    };
    return labels[level] || "Unrated";
}

// ==========================================
// SEARCH & SUGGESTIONS
// ==========================================

function findMatches(query) {
    const q = normalize(query);
    if (q.length < 2) return [];

    const tokens = q.split(" ");
    const difficulty = difficultyFilter.value;

    return mountains
        .filter(mountain =>
            (difficulty === "all" || mountain.level === difficulty) &&
            tokens.every(token => mountain.key.includes(token))
        )
        .map(mountain => {
            const name = normalize(mountain.name);
            let score = 2;
            if (name.startsWith(q)) score = 0;
            else if (name.includes(q)) score = 1;
            return { mountain, score };
        })
        .sort((a, b) => a.score - b.score || a.mountain.name.localeCompare(b.mountain.name))
        .map(item => item.mountain);
}

function closeSuggestions() {
    suggestionBox.classList.add("hidden");
    suggestionBox.innerHTML = "";
    suggestionItems = [];
    activeSuggestion = -1;
}

function renderSuggestions() {
    const query = searchInput.value;
    if (normalize(query).length < 2) {
        closeSuggestions();
        return;
    }

    const results = findMatches(query);
    suggestionItems = results.slice(0, 8);
    activeSuggestion = -1;
    suggestionBox.innerHTML = "";

    if (suggestionItems.length === 0) {
        suggestionBox.innerHTML =
            '<p class="suggestion-empty">Not in our list — press Enter to search OpenStreetMap.</p>';
        suggestionBox.classList.remove("hidden");
        return;
    }

    suggestionItems.forEach(mountain => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "suggestion";
        button.dataset.level = mountain.level;
        button.innerHTML = `
            <strong>🏔️ ${escapeHTML(mountain.name)}</strong>
            <small>📍 ${escapeHTML(mountain.region)}</small>
        `;
        button.addEventListener("click", () => selectMountain(mountain));
        suggestionBox.appendChild(button);
    });

    if (results.length > suggestionItems.length) {
        const more = document.createElement("p");
        more.className = "suggestion-more";
        more.textContent = `+${results.length - suggestionItems.length} more — keep typing to narrow down.`;
        suggestionBox.appendChild(more);
    }

    suggestionBox.classList.remove("hidden");
}

function moveSuggestion(step) {
    const buttons = suggestionBox.querySelectorAll(".suggestion");
    if (buttons.length === 0) return;

    activeSuggestion = (activeSuggestion + step + buttons.length) % buttons.length;
    buttons.forEach((button, index) => {
        button.classList.toggle("highlight", index === activeSuggestion);
    });
    buttons[activeSuggestion].scrollIntoView({ block: "nearest" });
}

// ==========================================
// 1. RICH TABBED MOUNTAIN METADATA CARD
// ==========================================

function showMountainInfo(mountain) {
    const meta = mountain.meta;
    const coords = mountain.coordinates;
    const summitEle = meta.waypoints[meta.waypoints.length - 1]?.ele;

    infoBox.innerHTML = `
        <h4>🏔️ ${escapeHTML(mountain.name)}</h4>
        <p class="mountain-region-sub">📍 ${escapeHTML(mountain.region)}</p>

        <div class="info-tags">
            <span class="difficulty-pill" data-level="${mountain.level}">
                ${getDifficulty(mountain.level)}
            </span>
            <span class="meta-pill">
                ⛰️ ${mountain.elevation ? escapeHTML(mountain.elevation) : `~${summitEle.toLocaleString()} MASL`}
            </span>
            <span class="meta-pill">
                🥾 ${meta.overnight ? "Overnight" : "Dayhike"}
            </span>
        </div>

        <div class="meta-tabs" role="tablist">
            <button type="button" class="meta-tab-btn ${activeMetaTab === "overview" ? "active" : ""}" data-tab="overview">
                Overview
            </button>
            <button type="button" class="meta-tab-btn ${activeMetaTab === "logistics" ? "active" : ""}" data-tab="logistics">
                Trail & Water
            </button>
            <button type="button" class="meta-tab-btn ${activeMetaTab === "permits" ? "active" : ""}" data-tab="permits">
                Permits & Guide
            </button>
        </div>

        <!-- TAB 1: OVERVIEW -->
        <div class="meta-tab-panel ${activeMetaTab === "overview" ? "" : "hidden"}" data-panel="overview">
            <div class="meta-grid">
                <div class="meta-stat-box">
                    <span>Est. Duration</span>
                    <strong>${escapeHTML(meta.duration)}</strong>
                </div>
                <div class="meta-stat-box">
                    <span>Trail Distance</span>
                    <strong>~${meta.distanceKm} km</strong>
                </div>
            </div>
            <div class="meta-detail-block">
                <strong>🧭 Coordinates</strong>
                <p>${formatCoordinates(coords.lat, coords.lon)}</p>
            </div>
            <div class="meta-detail-block">
                <strong>☀️ Best Climbing Window</strong>
                <p>${escapeHTML(meta.bestMonths)}</p>
                <div class="meta-tab-panel ${activeMetaTab === "overview" ? "" : "hidden"}" data-panel="overview">
            <div class="meta-detail-block">
                <strong>🚐 Jump-Off Point</strong>
                <p>${escapeHTML(meta.jumpOff)}</p>
            </div>
            <div class="meta-grid">
                <div class="meta-stat-box">
                    <span>Est. Duration</span>
                    <strong>${escapeHTML(meta.duration)}</strong>
                </div>
                <div class="meta-stat-box">
                    <span>Trail Distance</span>
                    <strong>~${meta.distanceKm} km</strong>
                </div>
            </div>
            <div class="meta-detail-block">
                <strong>🧭 Coordinates</strong>
                <p>${formatCoordinates(coords.lat, coords.lon)}</p>
            </div>
            <div class="meta-detail-block">
                <strong>☀️ Best Climbing Window</strong>
                <p>${escapeHTML(meta.bestMonths)}</p>
            </div>
        </div>
            </div>
        </div>

        <!-- TAB 2: LOGISTICS & WATER -->
        <div class="meta-tab-panel ${activeMetaTab === "logistics" ? "" : "hidden"}" data-panel="logistics">
            <div class="meta-detail-block">
                <strong>🚐 Jump-Off Point</strong>
                <p>${escapeHTML(meta.jumpOff)}</p>
            </div>
            <div class="meta-detail-block">
                <strong>💧 Water Availability</strong>
                <p>${escapeHTML(meta.waterAvailability)}</p>
            </div>
        </div>

        <!-- TAB 3: PERMITS & GUIDE -->
        <div class="meta-tab-panel ${activeMetaTab === "permits" ? "" : "hidden"}" data-panel="permits">
            <div class="meta-detail-block">
                <strong>📋 Permit & Guide Notes</strong>
                <p>${escapeHTML(meta.permits)}</p>
            </div>
            <p class="permit-advisory-note">
                Local LGU/DENR permit rules, fees, and trail closures in Mindanao can change seasonally — confirm current entry requirements directly with the municipal tourism office or DENR-PAMB before departing.
            </p>
        </div>

        ${mountain.approximate
            ? `<p class="info-note">Trail route & coordinates reflect the general mountain area.</p>`
            : ""}
    `;

    infoBox.querySelectorAll(".meta-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            activeMetaTab = btn.dataset.tab;
            showMountainInfo(mountain);
        });
    });

    infoBox.classList.remove("hidden");
}

// ==========================================
// 2. LEAFLET MAP + TRAIL PATH + ELEVATION PROFILE
// ==========================================

function initializeMap() {
    if (typeof L === "undefined") {
        showStatus("Leaflet could not load. Check your internet connection.", true);
        return;
    }

    map = L.map("map").setView([7.8, 124.8], 7);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    trailLayerGroup = L.layerGroup().addTo(map);
}

function renderTrailAndElevation(mountain) {
    if (!map || !trailLayerGroup) return;

    trailLayerGroup.clearLayers();
    if (activeMarker) {
        map.removeLayer(activeMarker);
        activeMarker = null;
    }

    const waypoints = mountain.meta.waypoints;
    const latLngs = waypoints.map(pt => [pt.lat, pt.lon]);

    const polyline = L.polyline(latLngs, {
        color: "#d97706",
        weight: 4,
        opacity: 0.9,
        dashArray: "6, 6"
    });

    const startPt = waypoints[0];
    const startMarker = L.circleMarker([startPt.lat, startPt.lon], {
        radius: 6,
        color: "#294b32",
        fillColor: "#527b59",
        fillOpacity: 1,
        weight: 2
    }).bindPopup(`<strong>🚩 ${escapeHTML(startPt.label || "Jump-off")}</strong><br>${startPt.ele} MASL`);

    const endPt = waypoints[waypoints.length - 1];
    activeMarker = L.marker([endPt.lat, endPt.lon]).bindPopup(`
        <div class="popup-title">🏔️ ${escapeHTML(mountain.name)}</div>
        <div class="popup-sub">${escapeHTML(mountain.region)}</div>
        <div class="popup-sub">${getDifficulty(mountain.level)} · ${endPt.ele.toLocaleString()} MASL</div>
    `);

    if (trailVisible) {
        polyline.addTo(trailLayerGroup);
        startMarker.addTo(trailLayerGroup);
    }
    activeMarker.addTo(map);
    activeMarker.openPopup();

    document.getElementById("toggleTrailBtn").classList.remove("hidden");

    if (trailVisible && latLngs.length > 1) {
        map.fitBounds(polyline.getBounds(), { padding: [45, 45], maxZoom: 13 });
    } else {
        map.flyTo([endPt.lat, endPt.lon], 12, { duration: 1 });
    }

    renderElevationChart(mountain, waypoints);
}

function renderElevationChart(mountain, waypoints) {
    const panel = document.getElementById("elevationPanel");
    const chartWrap = document.getElementById("elevationChartWrap");
    const statsBox = document.getElementById("elevationStats");
    const titleEl = document.getElementById("elevationTitle");
    const subEl = document.getElementById("elevationSubtitle");

    if (!waypoints || waypoints.length < 2) {
        panel.classList.add("hidden");
        return;
    }

    const elevations = waypoints.map(w => w.ele);
    const minEle = Math.min(...elevations);
    const maxEle = Math.max(...elevations);
    const totalGain = elevations.reduce((acc, ele, idx) => {
        if (idx === 0) return 0;
        const diff = ele - elevations[idx - 1];
        return acc + (diff > 0 ? diff : 0);
    }, 0);

    titleEl.textContent = `📈 Elevation Profile — ${mountain.name}`;
    subEl.textContent = "Jump-off to Summit route profile";
    statsBox.innerHTML = `
        <span>Base: <strong>${minEle.toLocaleString()}m</strong></span>
        <span>Peak: <strong>${maxEle.toLocaleString()}m</strong></span>
        <span>Gain: <strong>+${totalGain.toLocaleString()}m</strong></span>
    `;

    const width = 620;
    const height = 135;
    const padL = 42;
    const padR = 18;
    const padT = 18;
    const padB = 26;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const spanEle = Math.max(maxEle - minEle, 50);

    const coords = waypoints.map((pt, i) => {
        const x = padL + (i / (waypoints.length - 1)) * plotW;
        const y = padT + plotH - ((pt.ele - minEle) / spanEle) * plotH;
        return { x, y, pt };
    });

    const linePoints = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const areaPoints = `${padL},${padT + plotH} ${linePoints} ${padL + plotW},${padT + plotH}`;

    const dotsSVG = coords.map((c, idx) => {
        const showLabel = idx === 0 || idx === coords.length - 1 || coords.length <= 6;
        return `
            <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="#294b32" stroke="#ffffff" stroke-width="1.5">
                <title>${escapeHTML(c.pt.label || `Point ${idx + 1}`)}: ${Math.round(c.pt.ele)} MASL</title>
            </circle>
            ${showLabel ? `
                <text x="${c.x.toFixed(1)}" y="${height - 7}" font-size="9" fill="#788477" text-anchor="${idx === 0 ? "start" : idx === coords.length - 1 ? "end" : "middle"}">
                    ${escapeHTML((c.pt.label || "").slice(0, 14))}
                </text>
            ` : ""}
        `;
    }).join("");

    chartWrap.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" class="elevation-svg" role="img" aria-label="Trail elevation chart">
            <defs>
                <linearGradient id="eleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#527b59" stop-opacity="0.45"/>
                    <stop offset="100%" stop-color="#527b59" stop-opacity="0.05"/>
                </linearGradient>
            </defs>
            <line x1="${padL}" y1="${padT}" x2="${padL + plotW}" y2="${padT}" stroke="#e1e8dc" stroke-dasharray="3,3"/>
            <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#cfdccf"/>
            <text x="${padL - 6}" y="${padT + 4}" font-size="9" fill="#788477" text-anchor="end">${maxEle}m</text>
            <text x="${padL - 6}" y="${padT + plotH}" font-size="9" fill="#788477" text-anchor="end">${minEle}m</text>
            <polygon points="${areaPoints}" fill="url(#eleGrad)"/>
            <polyline points="${linePoints}" fill="none" stroke="#294b32" stroke-width="2.5" stroke-linejoin="round"/>
            ${dotsSVG}
        </svg>
    `;

    panel.classList.remove("hidden");
}

// ==========================================
// 3. DYNAMIC PACKING CHECKLIST
// ==========================================

function generatePackingList(mountain, weather) {
    const meta = mountain.meta;
    const isMajor = mountain.level === "major";
    const isIntermediate = mountain.level === "intermediate";
    const isOvernight = meta.overnight;

    const temp = weather?.temp ?? null;
    const isCold = temp !== null ? temp <= 15 : (isMajor || mountain.elevation?.includes("2,"));
    const isHot = temp !== null ? temp >= 31 : mountain.level === "easy";
    const isRainy = weather?.rainLikely ?? false;
    const isWindy = weather?.windy ?? false;

    const groups = [
        {
            title: "💧 Hydration & Trail Nutrition",
            items: [
                { id: "water", label: isMajor || isIntermediate ? "2.5L – 3L drinking water + electrolytes" : "1.5L – 2L drinking water" },
                { id: "filter", label: "Water filter or purification tablets", tag: isOvernight ? "Essential" : null },
                { id: "trailfood", label: "High-energy trail snacks (nuts, jelly, chocolate)" },
                { id: "packedmeal", label: isOvernight ? "2–3 camp meals + stove/cookset" : "Packed trail lunch" }
            ]
        },
        {
            title: "🧥 Clothing & Weather Protection",
            items: [
                { id: "dri-fit", label: "Moisture-wicking trekking shirt & hiking pants/shorts" },
                { id: "rain-gear", label: "Packable rain jacket / poncho & pack cover", tag: isRainy ? "Rain Forecast" : "Mindanao Weather" },
                ...(isCold ? [
                    { id: "fleece", label: "Insulated fleece / down jacket & thermal layer", tag: temp !== null ? `${Math.round(temp)}°C Summit` : "Cold Peak" },
                    { id: "beanie", label: "Bonnet / beanie & lightweight gloves", tag: "Cold Protection" }
                ] : []),
                ...(isWindy ? [
                    { id: "windbreaker", label: "Windproof outer shell for exposed ridges", tag: "High Wind" }
                ] : []),
                ...(isHot ? [
                    { id: "sun-gear", label: "Sun hat, UV sunglasses & SPF 50+ sunscreen", tag: "Heat/UV" }
                ] : []),
                { id: "extra-socks", label: "Extra trekking socks + dry clothes in dry bag" }
            ]
        },
        {
            title: "🧭 Navigation, Safety & Camp",
            items: [
                { id: "headlamp", label: "Headlamp with spare batteries (mandatory even on dayhikes)" },
                { id: "firstaid", label: "Personal first-aid kit, blister plasters & emergency whistle" },
                { id: "permits-id", label: "Valid ID, DENR/LGU permit copy & emergency cash" },
                { id: "gpx-phone", label: "Fully charged phone, offline trail map & power bank" },
                ...(isMajor || isIntermediate ? [
                    { id: "poles", label: "Trekking poles & gaiters (for muddy/steep mossy trails)", tag: "Technical Trail" }
                ] : []),
                ...(isOvernight ? [
                    { id: "camp-shelter", label: "4-season/wind-rated tent, sleeping bag (5°C) & sleeping pad", tag: "Overnight" }
                ] : []),
                { id: "trashbag", label: "Leave No Trace garbage zip-bag" }
            ]
        }
    ];

    return { groups, flags: { isCold, isRainy, isWindy, isHot, isOvernight } };
}

function renderPackingChecklist() {
    const grid = document.getElementById("checklistGrid");
    const badgesEl = document.getElementById("checklistBadges");
    const subtitleEl = document.getElementById("checklistSubtitle");

    if (!selectedMountain) return;

    const { groups, flags } = generatePackingList(selectedMountain, latestWeatherSummary);

    subtitleEl.textContent = `Customized gear list for ${selectedMountain.name} (${getDifficulty(selectedMountain.level)})`;

    const badges = [
        `🏔️ ${selectedMountain.name}`,
        flags.isOvernight ? "⛺ Overnight / Multi-Day" : "☀️ Dayhike",
        flags.isCold ? "🥶 Cold-Weather Layering" : null,
        flags.isRainy ? "🌧️ Rain Gear Priority" : null,
        flags.isWindy ? "💨 Wind Protection" : null,
        flags.isHot ? "🧴 Heat & Sun Prep" : null
    ].filter(Boolean);

    badgesEl.innerHTML = badges
        .map((b, idx) => `<span class="badge ${idx > 1 ? "weather-alert" : ""}">${escapeHTML(b)}</span>`)
        .join("");

    let totalItems = 0;
    grid.innerHTML = groups.map(group => {
        const itemsHTML = group.items.map(item => {
            totalItems++;
            const uniqueKey = `${selectedMountain.name}::${item.id}`;
            const isChecked = checkedGearSet.has(uniqueKey);
            return `
                <label class="gear-item ${isChecked ? "checked" : ""}">
                    <input type="checkbox" data-gear-key="${escapeHTML(uniqueKey)}" ${isChecked ? "checked" : ""}>
                    <span>
                        ${escapeHTML(item.label)}
                        ${item.tag ? `<em class="gear-tag">${escapeHTML(item.tag)}</em>` : ""}
                    </span>
                </label>
            `;
        }).join("");

        return `
            <div class="gear-group">
                <h4>${escapeHTML(group.title)}</h4>
                ${itemsHTML}
            </div>
        `;
    }).join("");

    grid.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.addEventListener("change", () => {
            const key = cb.dataset.gearKey;
            if (cb.checked) checkedGearSet.add(key);
            else checkedGearSet.delete(key);
            cb.closest(".gear-item").classList.toggle("checked", cb.checked);
            updateChecklistProgress(totalItems);
        });
    });

    updateChecklistProgress(totalItems);
}

function updateChecklistProgress(totalItems) {
    if (!selectedMountain) return;
    const prefix = `${selectedMountain.name}::`;
    const packedCount = Array.from(checkedGearSet).filter(k => k.startsWith(prefix)).length;
    const pct = totalItems > 0 ? Math.round((packedCount / totalItems) * 100) : 0;

    document.getElementById("checklistProgressText").textContent = `${packedCount} / ${totalItems} packed`;
    document.getElementById("checklistProgressFill").style.width = `${pct}%`;
}

// ==========================================
// SELECT MOUNTAIN
// ==========================================

function selectMountain(mountain) {
    selectedMountain = mountain;
    latestWeatherSummary = null;
    searchInput.value = mountain.name;
    closeSuggestions();

    document.getElementById("weatherLocation").textContent = mountain.name;
    document.getElementById("weatherRegion").textContent = mountain.region;

    showMountainInfo(mountain);
    renderTrailAndElevation(mountain);
    renderPackingChecklist();

    showStatus("Location found: " + mountain.name);
    loadWeather(mountain);
}

// ==========================================
// OPENSTREETMAP FALLBACK SEARCH
// ==========================================

const MINDANAO_BOUNDS = { south: 4, north: 10.8, west: 119, east: 128.8 };

async function searchOpenStreetMap(query) {
    const url =
        "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=10&countrycodes=ph&q=" +
        encodeURIComponent(query + ", Mindanao");

    const response = await fetch(url);
    if (!response.ok) throw new Error("Location search failed. Please try again.");

    const results = await response.json();
    const inMindanao = results.filter(place =>
        Number(place.lat) >= MINDANAO_BOUNDS.south &&
        Number(place.lat) <= MINDANAO_BOUNDS.north &&
        Number(place.lon) >= MINDANAO_BOUNDS.west &&
        Number(place.lon) <= MINDANAO_BOUNDS.east
    );

    return inMindanao.find(place => ["peak", "volcano", "mountain"].includes(place.type)) || inMindanao[0];
}

async function searchOnline(query) {
    showStatus("Searching OpenStreetMap for this Mindanao location...");
    try {
        const result = await searchOpenStreetMap(query);
        if (!result) throw new Error("No matching Mindanao location was found.");

        const addressParts = (result.display_name || "").split(",").map(part => part.trim());
        const customMountain = {
            name: result.name || query,
            region: addressParts.slice(1, 3).join(", ") || "Mindanao",
            elevation: null,
            note: null,
            level: "unrated",
            coordinates: { lat: Number(result.lat), lon: Number(result.lon) },
            approximate: false
        };
        customMountain.meta = buildMountainMetadata(customMountain);

        selectMountain(customMountain);
        showStatus("Found on OpenStreetMap: " + customMountain.name);
    } catch (error) {
        showStatus(error.message, true);
    }
}

function searchMountain() {
    const query = searchInput.value.trim();
    if (normalize(query).length < 2) {
        showStatus("Enter at least two characters.", true);
        return;
    }

    if (activeSuggestion >= 0 && suggestionItems[activeSuggestion]) {
        selectMountain(suggestionItems[activeSuggestion]);
        return;
    }

    const results = findMatches(query);
    if (results.length > 0) {
        selectMountain(results[0]);
        if (results.length > 1) {
            showStatus(`Showing the best match for "${query}" (${results.length - 1} other result(s)).`);
        }
        return;
    }

    searchOnline(query);
}

// ==========================================
// WEATHER & SUITABILITY
// ==========================================

function showWeatherMessage(message) {
    const loading = document.getElementById("weatherLoading");
    loading.textContent = message;
    loading.classList.remove("hidden");
    document.getElementById("weatherData").classList.add("hidden");
    document.getElementById("forecastList").innerHTML = `<p class="forecast-empty">${escapeHTML(message)}</p>`;
}

function getWeatherIcon(code) {
    if (!code) return "☁️";
    if (code.startsWith("01")) return "☀️";
    if (code.startsWith("02")) return "🌤️";
    if (code.startsWith("03") || code.startsWith("04")) return "☁️";
    if (code.startsWith("09")) return "🌧️";
    if (code.startsWith("10")) return "🌦️";
    if (code.startsWith("11")) return "⛈️";
    if (code.startsWith("13")) return "❄️";
    if (code.startsWith("50")) return "🌫️";
    return "☁️";
}

async function loadWeather(mountain) {
    const apiKey = document.getElementById("apiKey").value.trim();
    const requestId = ++weatherRequest;

    if (!mountain.coordinates) {
        showWeatherMessage("Select a mountain with a confirmed location first.");
        return;
    }

    if (!apiKey) {
        showWeatherMessage("Mountain located! Enter your OpenWeather API key below to see live weather.");
        return;
    }

    showWeatherMessage("Loading current weather and forecast...");
    const { lat, lon } = mountain.coordinates;
    const key = encodeURIComponent(apiKey);

    const currentURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric`;
    const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${key}&units=metric`;

    try {
        const [currentResponse, forecastResponse] = await Promise.all([
            fetch(currentURL),
            fetch(forecastURL)
        ]);

        if (requestId !== weatherRequest) return;

        if (currentResponse.status === 401 || forecastResponse.status === 401) {
            throw new Error("Invalid API key. Please check your OpenWeather key.");
        }
        if (!currentResponse.ok || !forecastResponse.ok) {
            throw new Error("Weather service is unavailable. Check your connection and try again.");
        }

        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();

        if (requestId !== weatherRequest) return;

        checkHikingSuitability(currentData, forecastData);
        displayCurrentWeather(currentData);
        displayForecast(forecastData.list);

        const next12Hours = (forecastData.list || []).slice(0, 4);
        latestWeatherSummary = {
            temp: currentData.main?.temp ?? null,
            windy: ((currentData.wind?.speed || 0) * 3.6) >= 28,
            rainLikely:
                (currentData.weather?.[0]?.id >= 200 && currentData.weather?.[0]?.id < 600) ||
                next12Hours.some(item => (item.pop || 0) >= 0.45 || (item.rain?.["3h"] || 0) > 0)
        };
        renderPackingChecklist();

    } catch (error) {
        if (requestId !== weatherRequest) return;
        showWeatherMessage(error.message);
    }
}

function displayCurrentWeather(data) {
    document.getElementById("weatherLoading").classList.add("hidden");
    document.getElementById("weatherData").classList.remove("hidden");

    document.getElementById("temperature").textContent = Math.round(data.main.temp);
    document.getElementById("feelsLike").textContent = "Feels like " + Math.round(data.main.feels_like) + "°C";
    document.getElementById("humidity").textContent = data.main.humidity + "%";
    document.getElementById("wind").textContent = (data.wind.speed * 3.6).toFixed(1) + " km/h";
    document.getElementById("visibility").textContent =
        data.visibility != null ? (data.visibility / 1000).toFixed(1) + " km" : "N/A";
    document.getElementById("weatherLocation").textContent = selectedMountain.name;
    document.getElementById("weatherUpdated").textContent = "Updated: " + new Date().toLocaleTimeString();
    document.getElementById("weatherDescription").textContent =
        getWeatherIcon(data.weather[0].icon) + " " + data.weather[0].description;
}

function displayForecast(list) {
    const forecastContainer = document.getElementById("forecastList");
    forecastContainer.innerHTML = "";
    const dailyForecast = new Map();

    list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dateKey = date.toLocaleDateString("en-CA");
        const distanceFromNoon = Math.abs(date.getHours() - 12);
        const existing = dailyForecast.get(dateKey);

        if (!existing || distanceFromNoon < existing.distance) {
            dailyForecast.set(dateKey, { item, distance: distanceFromNoon });
        }
    });

    const days = Array.from(dailyForecast.values()).slice(0, 5);

    days.forEach(({ item }) => {
        const date = new Date(item.dt * 1000);
        const card = document.createElement("div");
        card.className = "forecast-day";
        card.innerHTML = `
            <span>${date.toLocaleDateString("en-US", { weekday: "short" })}</span>
            <span class="icon">${getWeatherIcon(item.weather[0].icon)}</span>
            <strong>${Math.round(item.main.temp)}°C</strong>
            <small>${escapeHTML(item.weather[0].description)}</small>
        `;
        forecastContainer.appendChild(card);
    });

    if (days.length === 0) {
        forecastContainer.innerHTML = "<p>No forecast data available.</p>";
    }
}

function connectWeather() {
    const apiKey = document.getElementById("apiKey").value.trim();
    if (apiKey.length < 10) {
        showWeatherMessage("Please enter a valid-looking OpenWeather API key.");
        return;
    }
    if (!selectedMountain) {
        showWeatherMessage("Please select a mountain first.");
        return;
    }
    loadWeather(selectedMountain);
}

function checkHikingSuitability(current, forecast) {
    const weatherId = current.weather?.[0]?.id || 800;
    const windSpeed = (current.wind?.speed || 0) * 3.6;
    const visibility = current.visibility ?? 10000;
    const feelsLike = current.main?.feels_like ?? 0;
    const next12Hours = (forecast.list || []).slice(0, 4);

    const hasThunderstorm =
        (weatherId >= 200 && weatherId < 300) ||
        next12Hours.some(item => item.weather?.some(w => w.id >= 200 && w.id < 300));
    const heavyRain = next12Hours.some(item => (item.rain?.["3h"] || 0) >= 7.5);
    const highRainChance = next12Hours.some(item => (item.pop || 0) >= 0.70);
    const strongWind = windSpeed >= 40;
    const veryPoorVisibility = visibility < 1000;
    const poorVisibility = visibility < 3000;
    const extremeHeat = feelsLike >= 38;

    let status = "Suitable for Hiking";
    let reason = "Weather conditions appear generally favorable. Stay prepared for sudden changes.";
    let color = "#16834a";
    let icon = "🟢";

    if (hasThunderstorm || heavyRain || strongWind || veryPoorVisibility) {
        status = "Not Suitable for Hiking";
        color = "#dc2626";
        icon = "🔴";

        if (hasThunderstorm) reason = "Thunderstorm conditions are detected or forecast. Postpone your hike.";
        else if (heavyRain) reason = "Heavy rainfall is forecast. Wet trails and possible flooding can be dangerous.";
        else if (strongWind) reason = "Strong winds may make exposed mountain trails dangerous.";
        else reason = "Visibility is very poor. Navigation may be difficult.";
    } else if (highRainChance || windSpeed >= 30 || poorVisibility || extremeHeat) {
        status = "Hike with Caution";
        color = "#d97706";
        icon = "🟡";

        if (highRainChance) reason = "Rain is likely in the next 12 hours. Check the forecast and trail conditions.";
        else if (windSpeed >= 30) reason = "Winds are relatively strong. Be careful on exposed ridges.";
        else if (poorVisibility) reason = "Visibility is reduced. Prepare for possible fog or poor visibility.";
        else reason = "High heat may increase the risk of dehydration and heat exhaustion.";
    }

    const statusElement = document.getElementById("hikingStatus");
    const reasonElement = document.getElementById("hikingReason");
    if (statusElement && reasonElement) {
        statusElement.textContent = `${icon} ${status}`;
        statusElement.style.color = color;
        reasonElement.textContent = reason;
    }
}

// ==========================================
// EVENT LISTENERS
// ==========================================

document.getElementById("searchButton").addEventListener("click", searchMountain);
searchInput.addEventListener("input", renderSuggestions);

searchInput.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") {
        event.preventDefault();
        if (suggestionBox.classList.contains("hidden")) renderSuggestions();
        moveSuggestion(1);
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveSuggestion(-1);
    } else if (event.key === "Enter") {
        event.preventDefault();
        searchMountain();
    } else if (event.key === "Escape") {
        closeSuggestions();
    }
});

difficultyFilter.addEventListener("change", renderSuggestions);

document.addEventListener("click", event => {
    if (!event.target.closest(".search-wrap")) closeSuggestions();
});

document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
        searchInput.value = chip.dataset.search;
        searchMountain();
    });
});

document.getElementById("saveKeyButton").addEventListener("click", connectWeather);
document.getElementById("apiKey").addEventListener("keydown", event => {
    if (event.key === "Enter") connectWeather();
});

document.getElementById("toggleTrailBtn").addEventListener("click", () => {
    trailVisible = !trailVisible;
    if (selectedMountain) renderTrailAndElevation(selectedMountain);
});

document.getElementById("resetChecklistBtn").addEventListener("click", () => {
    if (!selectedMountain) return;
    const prefix = `${selectedMountain.name}::`;
    Array.from(checkedGearSet).forEach(k => {
        if (k.startsWith(prefix)) checkedGearSet.delete(k);
    });
    renderPackingChecklist();
});

// ==========================================
// START WEBSITE
// ==========================================

initializeMap();