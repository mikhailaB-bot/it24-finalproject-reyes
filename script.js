// ==========================================
// TRAILTREK PH
// MINDANAO MOUNTAIN HIKING PLANNER
// ==========================================

const RAW_MOUNTAINS = [
    // ==========================================
    // 1. EASY (1/9 – 3/9)
    // ==========================================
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
    ["Mt. Dinagsaan", "Davao Oriental · 760 MASL", "easy", 6.9700, 126.0100, 1],
    ["Mt. Mambutig", "Tarragona, Davao Oriental", "easy", 6.9500, 126.4000, 1],
    ["Mt. Matiao", "Mati City, Davao Oriental", "easy", 6.9000, 126.2000, 1],

    ["Panimahawa Ridge", "Impasug-ong, Bukidnon", "easy", 8.3000, 125.0000, 1],
    ["Mt. Alig", "Talakag, Bukidnon", "easy", 8.2300, 124.6000, 1],
    ["Musuan Peak", "Maramag, Bukidnon", "easy", 7.8786, 125.0644, 0],
    ["Capistrano Hill", "Malaybalay, Bukidnon", "easy", 8.1600, 125.1200, 1],
    ["Mt. Baclasan", "Malaybalay, Bukidnon", "easy", 8.1200, 125.1500, 1],
    ["Mt. Palaopao", "Sumilao, Bukidnon", "easy", 8.3300, 124.9700, 1],
    ["Abiogan Ridge", "Bukidnon", "easy", 8.1000, 125.0000, 1],
    ["Mt. Kibuwa", "Bukidnon", "easy", 8.0000, 125.0000, 1],
    ["Mt. Pinulutan", "Bukidnon", "easy", 8.0000, 125.0000, 1],
    ["Mt. Mimbilisan", "Misamis Oriental", "easy", 8.5000, 124.5000, 1],
    ["Mt. Anggas", "Gitagum, Misamis Oriental", "easy", 8.5800, 124.4000, 1],
    ["Mt. Sipaka", "Talisayan, Misamis Oriental", "easy", 8.5500, 124.8500, 1],
    ["Mount Agad-Agad", "Iligan City, Lanao del Norte", "easy", 8.2100, 124.2900, 1],

    ["Sanchez Peak", "General Santos City, South Cotabato", "easy", 6.1500, 125.2000, 1],
    ["Buko-Buko Peak", "General Santos City, South Cotabato", "easy", 6.1200, 125.1800, 1],
    ["Kolon Peak", "South Cotabato · 714 MASL", "easy", 6.3000, 124.9500, 1],
    ["The Grand La Palmera Mountain Ridge", "Columbio, Sultan Kudarat", "easy", 6.7700, 124.9000, 1],
    ["Sumalili Peak / Hugot Mountain", "Arakan, North Cotabato", "easy", 7.3700, 125.1700, 1],
    ["Nangkaan Ridge", "North Cotabato · 620 MASL", "easy", 7.1000, 124.9500, 1],
    ["Mount Mayapay", "Butuan City, Agusan del Norte", "easy", 8.9500, 125.5400, 1],
    ["Mt. Magdiwata", "San Francisco, Agusan del Sur", "easy", 8.5000, 125.9700, 1],
    ["Linabo Peak", "Dipolog City, Zamboanga del Norte", "easy", 8.5800, 123.3400, 1],
    ["Mt. Ilihan", "Zamboanga del Norte · 500 MASL", "easy", 8.5500, 123.3500, 1],
    ["Mt. Tapi", "Zamboanga del Norte · 700 MASL", "easy", 8.4500, 123.2500, 1],
    ["Mt. Dupungan", "Zamboanga del Sur · 396 MASL", "easy", 7.9000, 123.4000, 1],
    ["Mt. Pulong Bato", "Zamboanga City", "easy", 6.9500, 122.0800, 1],
    ["Mt. Pasonanca", "Pasonanca Natural Park, Zamboanga City", "easy", 7.1000, 122.0500, 1],
    ["Mt. Minandar", "Datu Odin Sinsuat, Maguindanao del Norte", "easy", 7.2000, 124.4000, 1],
    ["Bud Bongao", "Bongao, Tawi-Tawi", "easy", 5.0333, 119.7667, 0],

    // ==========================================
    // 2. INTERMEDIATE (4/9 – 6/9)
    // ==========================================
    ["Mt. Loay Nature Park", "Santa Cruz, Davao del Sur", "intermediate", 6.8300, 125.4000, 1],
    ["Mt. Dinor", "Santa Cruz, Davao del Sur", "intermediate", 6.8500, 125.3800, 1],
    ["Bamboo Peak / Buntod ta Laya", "Santa Cruz, Davao del Sur", "intermediate", 6.8300, 125.4000, 1],
    ["Mt. Tipolog", "Tamayong, Davao City", "intermediate", 7.1800, 125.4500, 1],
    ["Mt. Sibulan", "Santa Cruz, Davao del Sur", "intermediate", 6.8800, 125.4000, 1],
    ["Mt. Mayo", "Davao Oriental · 1,738 MASL", "intermediate", 7.2500, 126.2500, 1],
    ["Mt. Kalumotan", "Davao de Oro", "intermediate", 7.4000, 126.1000, 1],
    ["Posto Pierro", "Davao de Oro", "intermediate", 7.4000, 126.0000, 1],
    ["Mount Monkeyawa", "Santa Maria, Davao Occidental", "intermediate", 6.5500, 125.4500, 1],

    ["Mt. Kulago", "Impasug-ong, Bukidnon", "intermediate", 8.3000, 125.0000, 1],
    ["Mt. Kiamo", "Malaybalay, Bukidnon", "intermediate", 8.0000, 125.1000, 1],
    ["Mt. Tangkulangan", "Bukidnon · 1,678 MASL", "intermediate", 7.8500, 124.7500, 1],
    ["Mt. Kaatoan", "Bukidnon", "intermediate", 8.0000, 125.0000, 1],
    ["Mt. Kalo-Kalo", "Bukidnon", "intermediate", 8.0000, 125.0000, 1],
    ["Mt. Pigngalngalan", "Bukidnon", "intermediate", 8.0000, 125.0000, 1],
    ["Mt. Inayawan", "Lanao del Norte", "intermediate", 8.1500, 124.0000, 1],
    ["Mount Hibok-Hibok", "Mambajao, Camiguin", "intermediate", 9.2000, 124.6747, 0],
    ["Mount Timpoong", "Camiguin", "intermediate", 9.1667, 124.7000, 1],
    ["Mt. Mambajao", "Camiguin", "intermediate", 9.2500, 124.7200, 1],

    ["Mount Parker / Melibengoy – Lake Holon", "T'boli, South Cotabato", "intermediate", 6.1167, 124.8667, 1],
    ["Landayao Peak", "Tupi, South Cotabato", "intermediate", 6.3300, 125.0300, 1],
    ["Bulldog Peak", "South Cotabato · 1,673 MASL", "intermediate", 6.2000, 124.9000, 1],
    ["Kafok Peak", "South Cotabato · 1,047 MASL", "intermediate", 6.2500, 124.9500, 1],
    ["Mt. Three Kings", "South Cotabato", "intermediate", 6.1000, 124.9000, 1],
    ["Mt. Latian", "Sarangani", "intermediate", 6.3000, 125.1000, 1],
    ["Ugis Peak", "Sultan Kudarat · 930 MASL", "intermediate", 6.5500, 124.7000, 1],
    ["Mt. Sinaka", "Arakan, North Cotabato", "intermediate", 7.3700, 125.1500, 1],

    ["Kasunugan Peak", "Agusan del Norte · 350 MASL", "intermediate", 8.9500, 125.5500, 1],
    ["Mt. Palhi", "Dinagat Islands · 730 MASL", "intermediate", 9.9500, 125.6500, 1],
    ["Mt. Kambinlio", "Dinagat Islands, Surigao del Norte", "intermediate", 10.1000, 125.6000, 1],
    ["Mt. Redondo", "Dinagat Islands, Surigao del Norte", "intermediate", 10.2000, 125.6000, 1],
    ["Mount Dapiak", "Zamboanga del Norte", "intermediate", 8.4000, 123.3000, 1],
    ["Mt. Ampiro", "Zamboanga del Norte / Misamis Occidental", "intermediate", 8.4000, 123.6000, 1],
    ["Mt. Sugar Loaf", "Zamboanga del Sur", "intermediate", 7.8000, 123.4000, 1],
    ["Mt. Timolan", "Zamboanga del Sur · 1,177 MASL", "intermediate", 7.9500, 123.4500, 1],
    ["Mt. Murok", "Zamboanga del Sur · 1,300 MASL", "intermediate", 7.9000, 123.5000, 1],
    ["Mt. Pinukis", "Zamboanga del Sur · 1,532 MASL", "intermediate", 7.9500, 123.4500, 1],
    ["Mount Sining Capan", "Basilan", "intermediate", 6.5500, 122.0000, 1],

    // ==========================================
    // 3. MAJOR / TECHNICAL (7/9 – 9/9)
    // ==========================================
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
    ["Mt. Tago Range", "Bukidnon", "major", 8.4000, 125.1000, 1],

    ["Mount Balatukan", "Gingoog / Claveria, Misamis Oriental · 2,450 MASL", "major", 8.6000, 125.1000, 1],
    ["Mount Malindang", "Misamis Occidental · 2,404 MASL", "major", 8.2167, 123.6333, 0],
    ["Mount Lumot", "Gingoog / Claveria, Misamis Oriental · 2,253 MASL", "major", 8.5800, 125.0500, 1],
    ["Mount Sumagaya", "Claveria, Misamis Oriental / Pantaron Range · 2,247 MASL", "major", 8.5500, 125.1000, 1],
    ["Mt. Iniaoan", "Nunungan, Lanao del Norte · 2,204 MASL", "major", 7.8300, 123.9500, 1],

    ["Mount Matutum", "Tupi, South Cotabato · 2,286 MASL", "major", 6.3667, 125.0000, 0],
    ["Mt. Busa", "Sarangani / South Cotabato · 2,083 MASL", "major", 5.9700, 125.1000, 1],
    ["Mt. Pitot Kalabaw", "Sultan Kudarat · 1,503 MASL", "major", 6.5500, 124.6500, 1],
    ["Mt. Daguma", "Daguma Range, Sultan Kudarat / South Cotabato", "major", 6.5000, 124.7000, 1],
    ["Mount Hilong-Hilong", "Agusan del Norte / Surigao del Sur · 2,012 MASL", "major", 9.1000, 125.7000, 1],
    ["Mt. Mabaho", "Agusan del Norte · 1,860 MASL", "major", 9.1000, 125.5000, 1],
    ["Mt. Agutuganon", "Agusan del Sur", "major", 8.7000, 126.2000, 1],
    ["Mt. Pasian", "Agusan del Sur", "major", 8.6000, 126.1000, 1],
    ["Mt. Legaspi", "Surigao del Norte · 1,170 MASL", "major", 9.7800, 125.4900, 1],
    ["Mt. Kanytagtiw", "Surigao del Norte · 1,027 MASL", "major", 9.7500, 125.4500, 1],
    ["Mount Piapayungan / Blue Mountain", "Lanao del Sur / Cotabato · 2,815 MASL", "major", 7.5500, 124.3000, 1],
    ["Mt. Butig", "Lanao del Sur", "major", 7.7500, 124.3000, 1],
    ["Mount Ragang / Makaturing", "Lanao del Sur / Cotabato · Restricted access", "major", 7.6914, 124.5058, 0]
];

// ==========================================
// RICH TRAIL METADATA & WAYPOINTS (ALL PEAKS)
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
        jumpOff: "Sitio Bol-ogan, Brgy. Songco, Lantapan, Bukidnon",
        duration: "2D1N (11–14 hrs total)",
        distanceKm: 14.0,
        overnight: true,
        waterAvailability: "Water point at Manny's Garden / Langkayugan; limited near summit.",
        permits: "PAMB clearance, Talaandig tribal ritual coordination, and mandatory local guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 7.9680, lon: 124.9480, ele: 1480, label: "Bol-ogan / Songco Jump-off" },
            { lat: 7.9790, lon: 124.9390, ele: 1960, label: "Manny's Garden / Camp" },
            { lat: 7.9910, lon: 124.9300, ele: 2510, label: "Mossy Cloud Ridge" },
            { lat: 8.0000, lon: 124.9200, ele: 2938, label: "Mt. Dulang-Dulang Summit" }
        ]
    },
    "mount kalatungan": {
        jumpOff: "Brgy. Mendis, Pangantucan / Brgy. Miarayon, Talakag, Bukidnon",
        duration: "2D1N – 3D2N (12–16 hrs total)",
        distanceKm: 15.4,
        overnight: true,
        waterAvailability: "Stream near mid-trail / Dwarf Bamboo Camp; carry extra water for upper ridge.",
        permits: "LGU / Tourism advance booking, ID, seedling fee, and Talaandig ritual items + accredited guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 7.9320, lon: 124.8380, ele: 1460, label: "Mendis Basecamp" },
            { lat: 7.9395, lon: 124.8265, ele: 1907, label: "Kikikoka Peak" },
            { lat: 7.9465, lon: 124.8145, ele: 2470, label: "Sako Campsite" },
            { lat: 7.9550, lon: 124.8025, ele: 2880, label: "Mt. Kalatungan Summit" }
        ]
    },
    "mount maagnaw": {
        jumpOff: "Sitio Bul-ogan, Lantapan, Bukidnon",
        duration: "2D1N – 3D2N (14–20 hrs total)",
        distanceKm: 17.5,
        overnight: true,
        waterAvailability: "Forest water points along lower/mid trail; carry extra water for exposed summit push.",
        permits: "DENR-PAMB / Lantapan tourism clearance, tribal coordination, and accredited guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 7.9740, lon: 124.9020, ele: 1520, label: "Lantapan Jump-off" },
            { lat: 7.9830, lon: 124.8940, ele: 2050, label: "Mossy Ridge Camp" },
            { lat: 7.9920, lon: 124.8890, ele: 2450, label: "High Saddle" },
            { lat: 8.0000, lon: 124.8800, ele: 2742, label: "Mt. Maagnaw Summit" }
        ]
    },
    "mount kilakron": {
        jumpOff: "Sitio Cambangon, Brgy. Lilingayon, Valencia City, Bukidnon",
        duration: "2D1N – 3D2N (12–16 hrs total)",
        distanceKm: 14.8,
        overnight: true,
        waterAvailability: "Streams along forest approach; treat/filter water before drinking.",
        permits: "Valencia / Bukidnon LGU & DENR coordination plus accredited local guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 7.9780, lon: 125.0200, ele: 1210, label: "Cambangon Jump-off" },
            { lat: 7.9860, lon: 125.0130, ele: 1680, label: "Forest Camp" },
            { lat: 7.9935, lon: 125.0065, ele: 2040, label: "Upper Ridge" },
            { lat: 8.0000, lon: 125.0000, ele: 2329, label: "Mt. Kilakron Summit" }
        ]
    },
    "mount tuminungan": {
        jumpOff: "Sitio Kibanton, Impasug-ong, Bukidnon",
        duration: "3D2N (16–22 hrs total)",
        distanceKm: 19.0,
        overnight: true,
        waterAvailability: "Forest streams at lower/mid camps; carry 3L+ for technical ridge sections.",
        permits: "DENR-PAMB, Impasug-ong LGU, and indigenous community clearance with experienced guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 7.9820, lon: 125.0240, ele: 1280, label: "Kibanton Jump-off" },
            { lat: 7.9885, lon: 125.0160, ele: 1790, label: "Salimpukaw / Mid Camp" },
            { lat: 7.9945, lon: 125.0080, ele: 2240, label: "Upper Forest Ridge" },
            { lat: 8.0000, lon: 125.0000, ele: 2400, label: "Mt. Tuminungan Summit" }
        ]
    },
    "panimahawa ridge": {
        jumpOff: "Brgy. Impalutao, Impasug-ong, Bukidnon (via Sayre Highway)",
        duration: "Dayhike or 2D1N (2–4 hrs roundtrip)",
        distanceKm: 7.0,
        overnight: false,
        waterAvailability: "Carry 2L water from Impalutao; limited trail water on exposed ridge.",
        permits: "Register at Impalutao jump-off / Impasug-ong Tourism and coordinate with local guides.",
        bestMonths: "January – May, October – December",
        waypoints: [
            { lat: 8.2880, lon: 125.0120, ele: 720, label: "Impalutao Jump-off" },
            { lat: 8.2940, lon: 125.0080, ele: 640, label: "River Ravine Crossing" },
            { lat: 8.2975, lon: 125.0040, ele: 770, label: "Steep Ridge Assault" },
            { lat: 8.3000, lon: 125.0000, ele: 840, label: "Panimahawa Ridge" }
        ]
    },
    "mount kulago": {
        jumpOff: "Brgy. Bontongon / Communal Ranch area, Impasug-ong, Bukidnon",
        duration: "2D1N or Dayhike (4–6 hrs to camp/viewpoint)",
        distanceKm: 9.5,
        overnight: true,
        waterAvailability: "Water source near campsite/river area; bring 2.5L+ for exposed grassland ascent.",
        permits: "Impasug-ong Tourism registration, environmental/balsa/guide fees, and local guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 8.2850, lon: 124.9850, ele: 620, label: "Bontongon Jump-off" },
            { lat: 8.2960, lon: 124.9920, ele: 590, label: "River Crossing" },
            { lat: 8.3040, lon: 124.9960, ele: 790, label: "Grassland Campsite" },
            { lat: 8.3000, lon: 125.0000, ele: 913, label: "Mt. Kulago Viewpoint" }
        ]
    },
    "mount kiamo": {
        jumpOff: "Brgy. Kibalabag / Can-ayan corridor, Malaybalay City, Bukidnon",
        duration: "Dayhike or 2D1N (6–9 hrs)",
        distanceKm: 11.2,
        overnight: true,
        waterAvailability: "River crossing near lower trail; carry 2.5L+ and treat/filter any water.",
        permits: "Barangay / Malaybalay Tourism coordination and accredited local guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 7.9860, lon: 125.0860, ele: 1130, label: "Kibalabag Jump-off" },
            { lat: 7.9910, lon: 125.0910, ele: 1380, label: "Forest Line Entry" },
            { lat: 7.9955, lon: 125.0955, ele: 1620, label: "Pitcher Plant Ridge" },
            { lat: 8.0000, lon: 125.1000, ele: 1823, label: "Mt. Kiamo Summit" }
        ]
    },
    "mount palaopao": {
        jumpOff: "Sitio Palaopao / Brgy. Kisolon, Sumilao, Bukidnon",
        duration: "Dayhike (2–3 hrs roundtrip)",
        distanceKm: 4.2,
        overnight: false,
        waterAvailability: "No reliable water on the hill; carry 1.5–2L from Sumilao.",
        permits: "Coordinate with barangay/purok officials in Sumilao and secure a local guide.",
        bestMonths: "January – May, October – December",
        waypoints: [
            { lat: 8.3180, lon: 124.9620, ele: 560, label: "Palaopao Jump-off" },
            { lat: 8.3245, lon: 124.9665, ele: 710, label: "Upper Grassland Slope" },
            { lat: 8.3300, lon: 124.9700, ele: 836, label: "Mt. Palaopao Summit" }
        ]
    },
    "capistrano hill": {
        jumpOff: "Brgy. Managok / Simaya area, Malaybalay City, Bukidnon",
        duration: "Dayhike (2–3 hrs roundtrip)",
        distanceKm: 3.8,
        overnight: false,
        waterAvailability: "Carry 1.5L water; no water source on the rocky summit.",
        permits: "Register locally in Malaybalay / barangay and observe cliff safety rules.",
        bestMonths: "January – May, October – December",
        waypoints: [
            { lat: 8.1520, lon: 125.1120, ele: 440, label: "Highway / Base Jump-off" },
            { lat: 8.1565, lon: 125.1165, ele: 545, label: "Rocky Ascent" },
            { lat: 8.1600, lon: 125.1200, ele: 610, label: "Capistrano Hill Summit" }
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
    "mount lumot": {
        jumpOff: "Sitio Harrohay, Brgy. Lunotan, Gingoog City, Misamis Oriental",
        duration: "2D1N – 3D2N (12–16 hrs total)",
        distanceKm: 15.0,
        overnight: true,
        waterAvailability: "Forest streams near lower/mid camps; carry extra water for upper ridge.",
        permits: "DENR / LGU clearance and local guide coordination in Gingoog / Claveria.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 8.5680, lon: 125.0380, ele: 1120, label: "Lunotan Jump-off" },
            { lat: 8.5725, lon: 125.0425, ele: 1620, label: "Forest Camp" },
            { lat: 8.5765, lon: 125.0465, ele: 1980, label: "Balatucan Ridge" },
            { lat: 8.5800, lon: 125.0500, ele: 2253, label: "Mt. Lumot Summit" }
        ]
    },
    "mount sumagaya": {
        jumpOff: "Claveria, Misamis Oriental / Pantaron Range corridor",
        duration: "2D1N – 3D2N (14–18 hrs total)",
        distanceKm: 16.5,
        overnight: true,
        waterAvailability: "Streams along lower trail; treat/filter all water and carry 3L+.",
        permits: "LGU / DENR and indigenous/local guide clearance prior to departure.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 8.5380, lon: 125.0880, ele: 1080, label: "Claveria Jump-off" },
            { lat: 8.5435, lon: 125.0925, ele: 1540, label: "Pantaron Forest Camp" },
            { lat: 8.5475, lon: 125.0965, ele: 1920, label: "Mossy Ridge" },
            { lat: 8.5500, lon: 125.1000, ele: 2247, label: "Mt. Sumagaya Summit" }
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
        jumpOff: "Ardent Hot Spring Trailhead / Brgy. Yumbing, Mambajao, Camiguin",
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
    "mount hamiguitan": {
        jumpOff: "Brgy. La Union, San Isidro, Davao Oriental",
        duration: "3D2N (16–20 hrs total)",
        distanceKm: 26.0,
        overnight: true,
        waterAvailability: "Water points at designated lower/mid sanctuary camps; limited in upper bonsai forest.",
        permits: "Advance DENR-PAMB / PASu climb permit, government ID, medical certificate, trekking fee, and mandatory guide.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 6.7420, lon: 126.1420, ele: 240, label: "La Union Sanctuary Gate" },
            { lat: 6.7320, lon: 126.1510, ele: 860, label: "Lower Forest Camp" },
            { lat: 6.7235, lon: 126.1590, ele: 1240, label: "Bonsai / Pygmy Forest" },
            { lat: 6.7167, lon: 126.1667, ele: 1620, label: "Mt. Hamiguitan Summit" }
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
    "mount parker melibengoy lake holon": {
        jumpOff: "Brgy. Salacafe / Sitio Kule, T'boli, South Cotabato",
        duration: "Dayhike or 2D1N (3–4 hrs to lake; 5–7 hrs loop)",
        distanceKm: 7.8,
        overnight: true,
        waterAvailability: "Lake Holon crater lake and trail water points available; filter or boil before drinking.",
        permits: "Register at T'boli Municipal Tourism Office for briefing, environmental/cultural fees, and accredited guide.",
        bestMonths: "January – May, September – November",
        waypoints: [
            { lat: 6.1360, lon: 124.8920, ele: 1180, label: "Salacafe Jump-off" },
            { lat: 6.1285, lon: 124.8810, ele: 1450, label: "Sitio Kule / Mid-Trail" },
            { lat: 6.1215, lon: 124.8720, ele: 1750, label: "Crater Rim View Deck" },
            { lat: 6.1167, lon: 124.8667, ele: 1490, label: "Lake Holon / Parker Basin" }
        ]
    },
    "mount mayapay": {
        jumpOff: "Brgy. Bonbon / Silongan, Butuan City, Agusan del Norte",
        duration: "Dayhike (4–6 hrs roundtrip)",
        distanceKm: 6.8,
        overnight: false,
        waterAvailability: "Carry 2L water from Butuan; limited/unverified water along upper trail.",
        permits: "Register at Barangay / Butuan Tourism desk and coordinate with local guides.",
        bestMonths: "February – May",
        waypoints: [
            { lat: 8.9380, lon: 125.5280, ele: 120, label: "Bonbon Jump-off" },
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

// ==========================================
// HELPERS & DATA NORMALIZATION
// ==========================================

function normalize(str = "") {
    return str
        .toLowerCase()
        .replace(/\bmt\.?\b/g, "mount")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}

function parseMountains(raw) {
    return raw.map(([name, locationStr, level, lat, lon, approx], idx) => {
        const parts = locationStr.split("·").map(s => s.trim());
        const region = parts[0] || locationStr;
        const elevation = parts[1] || null;
        return {
            id: `mtn-${idx}`,
            name,
            locationStr,
            region,
            elevation,
            level,
            lat,
            lon,
            approxCoords: Boolean(approx),
            restricted: /restricted/i.test(locationStr)
        };
    });
}

const MOUNTAINS = parseMountains(RAW_MOUNTAINS);

function buildMountainMetadata(mountain) {
    const key = normalize(mountain.name);
    if (TRAIL_PROFILES[key]) return TRAIL_PROFILES[key];

    const maslMatch = mountain.elevation ? parseInt(mountain.elevation.replace(/,/g, ""), 10) : null;
    const summitEle = maslMatch || (
        mountain.level === "major" ? 2150 :
        mountain.level === "intermediate" ? 1280 : 640
    );

    const isRidge = /ridge/i.test(mountain.name);
    const isPeakOrHill = /peak|hill|bongao/i.test(mountain.name) && mountain.level === "easy";
    const overnight = mountain.level === "major" || (!isPeakOrHill && mountain.level === "intermediate" && summitEle >= 1200);

    const baseEle = Math.max(60, Math.round(summitEle * (isRidge ? 0.58 : 0.34)));
    const mid1Ele = Math.round(baseEle + (summitEle - baseEle) * 0.42);
    const mid2Ele = Math.round(baseEle + (summitEle - baseEle) * 0.76);

    const durationByLevel = {
        easy: summitEle >= 700 ? "Dayhike (3–5 hrs roundtrip)" : "Dayhike (2–4 hrs roundtrip)",
        intermediate: overnight ? "2D1N or Long Dayhike (7–10 hrs)" : "Dayhike (5–8 hrs roundtrip)",
        major: summitEle >= 2500 ? "2D1N – 3D2N (14–20 hrs total)" : "2D1N (10–15 hrs total)"
    };

    const distanceByLevel = {
        easy: summitEle >= 700 ? 6.2 : 4.2,
        intermediate: overnight ? 11.5 : 8.0,
        major: summitEle >= 2500 ? 17.5 : 13.8
    };

    const waterByLevel = {
        easy: "Limited trail water; carry 1.5–2L from the jump-off barangay.",
        intermediate: "Seasonal streams or lower trail water; carry 2–2.5L and treat/filter before drinking.",
        major: "Designated lower/mid camp water points only; carry 3L+ and purify all water."
    };

    const permitByLevel = {
        easy: `Register at ${mountain.region} barangay/tourism desk; local guide recommended.`,
        intermediate: `Coordinate with ${mountain.region} LGU tourism / barangay and secure an accredited local guide.`,
        major: `DENR-PAMB / ${mountain.region} LGU clearance, medical check, and mandatory accredited guide required.`
    };

    const stepLat = mountain.level === "major" ? 0.014 : mountain.level === "intermediate" ? 0.010 : 0.006;
    const stepLon = mountain.level === "major" ? 0.014 : mountain.level === "intermediate" ? 0.010 : 0.006;

    const profile = {
        jumpOff: `${mountain.region} Jump-off`,
        duration: durationByLevel[mountain.level] || durationByLevel.easy,
        distanceKm: distanceByLevel[mountain.level] || distanceByLevel.easy,
        overnight,
        waterAvailability: waterByLevel[mountain.level] || waterByLevel.easy,
        permits: permitByLevel[mountain.level] || permitByLevel.easy,
        bestMonths: mountain.level === "major" ? "February – May" : "January – May, October – December",
        waypoints: [
            { lat: mountain.lat - stepLat * 3, lon: mountain.lon - stepLon * 3, ele: baseEle, label: `${mountain.region.split(",")[0].trim()} Jump-off` },
            { lat: mountain.lat - stepLat * 2, lon: mountain.lon - stepLon * 2, ele: mid1Ele, label: isRidge ? "Lower Ridge" : "Forest Approach" },
            { lat: mountain.lat - stepLat, lon: mountain.lon - stepLon, ele: mid2Ele, label: "Upper Ascent" },
            { lat: mountain.lat, lon: mountain.lon, ele: summitEle, label: `${mountain.name} Summit` }
        ]
    };

    TRAIL_PROFILES[key] = profile;
    return profile;
}

// ==========================================
// STATE & DOM REFERENCES
// ==========================================

const STORAGE_KEYS = {
    API_KEY: "trailtrek_owm_key",
    CHECKED: "trailtrek_checked_items"
};

const supabase = window.supabaseClient;
let currentUser = null;
let selectedMountain = null;
let currentWeather = null;
let activeTab = "overview";
let activePage = "home";
let highlightedIndex = -1;
let map = null;
let marker = null;
let trailLayer = null;
let trailVisible = true;
let checkedIds = new Set();

const el = {
    navHomeBtn: document.getElementById("navHomeBtn"),
    navPlannerBtn: document.getElementById("navPlannerBtn"),
    enterPlannerBtn: document.getElementById("enterPlannerBtn"),
    jumpSignInBtn: document.getElementById("jumpSignInBtn"),
    homePage: document.getElementById("homePage"),
    plannerWorkspace: document.getElementById("plannerWorkspace"),

    searchInput: document.getElementById("mountainSearch"),
    searchButton: document.getElementById("searchButton"),
    suggestions: document.getElementById("suggestions"),
    difficultyFilter: document.getElementById("difficultyFilter"),
    searchStatus: document.getElementById("searchStatus"),
    chips: document.querySelectorAll(".chip"),
    mountainInfo: document.getElementById("mountainInfo"),
    toggleTrailBtn: document.getElementById("toggleTrailBtn"),
    elevationPanel: document.getElementById("elevationPanel"),
    elevationTitle: document.getElementById("elevationTitle"),
    elevationSubtitle: document.getElementById("elevationSubtitle"),
    elevationStats: document.getElementById("elevationStats"),
    elevationChartWrap: document.getElementById("elevationChartWrap"),
    mapCaption: document.getElementById("mapCaption"),

    weatherLocation: document.getElementById("weatherLocation"),
    weatherRegion: document.getElementById("weatherRegion"),
    weatherLoading: document.getElementById("weatherLoading"),
    weatherData: document.getElementById("weatherData"),
    temperature: document.getElementById("temperature"),
    weatherDescription: document.getElementById("weatherDescription"),
    feelsLike: document.getElementById("feelsLike"),
    humidity: document.getElementById("humidity"),
    wind: document.getElementById("wind"),
    visibility: document.getElementById("visibility"),
    weatherUpdated: document.getElementById("weatherUpdated"),
    forecastList: document.getElementById("forecastList"),
    hikingStatus: document.getElementById("hikingStatus"),
    hikingReason: document.getElementById("hikingReason"),
    apiKeyInput: document.getElementById("apiKey"),
    saveKeyButton: document.getElementById("saveKeyButton"),

    checklistSubtitle: document.getElementById("checklistSubtitle"),
    checklistBadges: document.getElementById("checklistBadges"),
    checklistProgressText: document.getElementById("checklistProgressText"),
    checklistProgressFill: document.getElementById("checklistProgressFill"),
    resetChecklistBtn: document.getElementById("resetChecklistBtn"),
    checklistGrid: document.getElementById("checklistGrid")
};

const authEl = {
    form: document.getElementById("emailAuthForm"),
    emailInput: document.getElementById("authEmail"),
    passwordInput: document.getElementById("authPassword"),
    signUpBtn: document.getElementById("signUpEmailBtn"),
    googleBtn: document.getElementById("googleSignInBtn"),
    userBox: document.getElementById("authUserBox"),
    userLabel: document.getElementById("authUserLabel"),
    changeAccountBtn: document.getElementById("changeAccountBtn"),
    signOutBtn: document.getElementById("signOutBtn"),
    message: document.getElementById("authMessage")
};

// ==========================================
// PAGE NAVIGATION (HOME <-> PLANNER)
// ==========================================

function showPage(page) {
    activePage = page;
    const isPlanner = page === "planner";

    el.homePage?.classList.toggle("hidden", isPlanner);
    el.plannerWorkspace?.classList.toggle("hidden", !isPlanner);
    el.navHomeBtn?.classList.toggle("active", !isPlanner);
    el.navPlannerBtn?.classList.toggle("active", isPlanner);

    if (isPlanner && map) {
        setTimeout(() => map.invalidateSize(), 60);
    }
}

// ==========================================
// SUPABASE AUTH (SIGN IN / LOG OUT / CHANGE ACCOUNT)
// ==========================================

function getCheckedStorageKey() {
    const scope = currentUser ? currentUser.id : "guest";
    return `${STORAGE_KEYS.CHECKED}_${scope}`;
}

function loadCheckedSet() {
    return new Set(JSON.parse(localStorage.getItem(getCheckedStorageKey()) || "[]"));
}

function saveCheckedSet() {
    localStorage.setItem(getCheckedStorageKey(), JSON.stringify(Array.from(checkedIds)));
}

function setAuthMessage(text, isError = false) {
    if (!authEl.message) return;
    authEl.message.textContent = text;
    authEl.message.classList.toggle("error", isError);
}

function renderAuthUI() {
    if (!authEl.form || !authEl.userBox) return;
    if (currentUser) {
        authEl.form.classList.add("hidden");
        authEl.userBox.classList.remove("hidden");
        const displayName = currentUser.user_metadata?.full_name || currentUser.email || "Hiker";
        authEl.userLabel.textContent = `🥾 ${displayName}`;
    } else {
        authEl.form.classList.remove("hidden");
        authEl.userBox.classList.add("hidden");
        authEl.userLabel.textContent = "";
    }
}

async function handleEmailSignIn(e) {
    e.preventDefault();
    if (!supabase) return;

    const email = authEl.emailInput.value.trim();
    const password = authEl.passwordInput.value;
    setAuthMessage("Signing in...");

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
        setAuthMessage(error.message, true);
        return;
    }

    authEl.form.reset();
    setAuthMessage("Signed in.");
}

async function handleEmailSignUp() {
    if (!supabase) return;

    const email = authEl.emailInput.value.trim();
    const password = authEl.passwordInput.value;
    if (!email || !password) {
        setAuthMessage("Enter an email and password first.", true);
        return;
    }

    setAuthMessage("Creating account...");
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin + window.location.pathname }
    });

    if (error) {
        setAuthMessage(error.message, true);
        return;
    }

    if (!data.session) {
        setAuthMessage("Check your email to confirm your account, then sign in.");
    } else {
        authEl.form.reset();
        setAuthMessage("Account created and signed in.");
    }
}

async function handleGoogleSignIn() {
    if (!supabase) return;
    setAuthMessage("Redirecting to Google...");

    const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: window.location.origin + window.location.pathname
        }
    });

    if (error) {
        setAuthMessage(error.message, true);
    }
}

async function signOutCurrentSession(promptForNewAccount = false) {
    if (supabase) {
        const { error } = await supabase.auth.signOut();
        if (error) {
            setAuthMessage(error.message, true);
            return;
        }
    }

    currentUser = null;
    checkedIds = loadCheckedSet();
    renderAuthUI();
    renderChecklist();

    if (promptForNewAccount) {
        setAuthMessage("Signed out. Enter another account's credentials or choose Google.");
        authEl.emailInput?.focus();
    } else {
        setAuthMessage("Logged out.");
    }
}

function bindAuthEvents() {
    authEl.form?.addEventListener("submit", handleEmailSignIn);
    authEl.signUpBtn?.addEventListener("click", handleEmailSignUp);
    authEl.googleBtn?.addEventListener("click", handleGoogleSignIn);
    authEl.signOutBtn?.addEventListener("click", () => signOutCurrentSession(false));
    authEl.changeAccountBtn?.addEventListener("click", () => signOutCurrentSession(true));

    if (!supabase) return;

    supabase.auth.onAuthStateChange((_event, session) => {
        currentUser = session?.user || null;
        checkedIds = loadCheckedSet();
        renderAuthUI();
        renderChecklist();
    });
}

// ==========================================
// LEAFLET MAP
// ==========================================

function initMap() {
    map = L.map("map", { zoomControl: true }).setView([7.55, 125.0], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);
}

function renderMapForMountain(mountain, meta) {
    if (!map) return;

    if (marker) map.removeLayer(marker);
    if (trailLayer) map.removeLayer(trailLayer);

    marker = L.marker([mountain.lat, mountain.lon])
        .addTo(map)
        .bindPopup(`
            <div class="popup-title">${mountain.name}</div>
            <div class="popup-sub">${mountain.locationStr}</div>
        `)
        .openPopup();

    const coords = (meta.waypoints || []).map(wp => [wp.lat, wp.lon]);
    if (coords.length > 1) {
        trailLayer = L.polyline(coords, {
            color: "#527b59",
            weight: 4,
            opacity: trailVisible ? 0.9 : 0,
            dashArray: "6, 6"
        }).addTo(map);
        map.fitBounds(L.latLngBounds(coords).pad(0.25));
    } else {
        map.setView([mountain.lat, mountain.lon], 12);
    }

    el.toggleTrailBtn.classList.remove("hidden");
    el.mapCaption.textContent = `${mountain.name} (${mountain.lat.toFixed(4)}° N, ${mountain.lon.toFixed(4)}° E) — ${meta.jumpOff}`;
}

// ==========================================
// ELEVATION PROFILE
// ==========================================

function renderElevationProfile(mountain, meta) {
    const waypoints = meta.waypoints || [];
    if (waypoints.length < 2) {
        el.elevationPanel.classList.add("hidden");
        return;
    }

    el.elevationPanel.classList.remove("hidden");
    el.elevationTitle.textContent = `📈 ${mountain.name} — Elevation Profile`;
    el.elevationSubtitle.textContent = `${meta.jumpOff} · ~${meta.distanceKm} km`;

    const eles = waypoints.map(w => w.ele);
    const minEle = Math.min(...eles);
    const maxEle = Math.max(...eles);
    const gain = Math.max(0, maxEle - minEle);

    el.elevationStats.innerHTML = `
        <span>Min: <strong>${minEle}m</strong></span>
        <span>Max: <strong>${maxEle}m</strong></span>
        <span>Gain: <strong>+${gain}m</strong></span>
    `;

    const width = 640;
    const height = 135;
    const padX = 44;
    const padY = 22;
    const spanEle = Math.max(100, maxEle - minEle);

    const points = waypoints.map((wp, i) => {
        const x = padX + (i / (waypoints.length - 1)) * (width - padX * 2);
        const y = height - padY - ((wp.ele - minEle) / spanEle) * (height - padY * 2);
        return { ...wp, x, y };
    });

    const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(height - padY).toFixed(1)} L ${points[0].x.toFixed(1)} ${(height - padY).toFixed(1)} Z`;

    const circlesAndLabels = points.map(p => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#527b59" stroke="#fff" stroke-width="1.5" />
        <text x="${p.x.toFixed(1)}" y="${(p.y - 7).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#294b32">${p.ele}m</text>
        <text x="${p.x.toFixed(1)}" y="${height - 5}" text-anchor="middle" font-size="9" fill="#788477">${p.label.split("/")[0].trim()}</text>
    `).join("");

    el.elevationChartWrap.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" class="elevation-svg" role="img" aria-label="Elevation profile chart for ${mountain.name}">
            <path d="${areaPath}" fill="rgba(82, 123, 89, 0.18)" />
            <path d="${linePath}" fill="none" stroke="#527b59" stroke-width="2.5" />
            ${circlesAndLabels}
        </svg>
    `;
}

// ==========================================
// TABBED MOUNTAIN METADATA CARD
// ==========================================

function formatLevelBadge(level) {
    const mapLabel = {
        easy: "Easy (1/9–3/9)",
        intermediate: "Intermediate (4/9–6/9)",
        major: "Major / Technical (7/9–9/9)"
    };
    return mapLabel[level] || mapLabel.easy;
}

function renderMountainInfo(mountain, meta) {
    el.mountainInfo.classList.remove("hidden");

    const tabContent = {
        overview: `
            <div class="meta-grid">
                <div class="meta-stat-box">
                    <span>Duration</span>
                    <strong>${meta.duration}</strong>
                </div>
                <div class="meta-stat-box">
                    <span>Trail Distance</span>
                    <strong>~${meta.distanceKm} km</strong>
                </div>
            </div>
            <div class="meta-detail-block">
                <strong>Primary Jump-off</strong>
                <p>${meta.jumpOff}</p>
            </div>
            <div class="meta-detail-block">
                <strong>Best Climbing Season</strong>
                <p>${meta.bestMonths}</p>
            </div>
        `,
        logistics: `
            <div class="meta-detail-block">
                <strong>Water Sources</strong>
                <p>${meta.waterAvailability}</p>
            </div>
            <div class="meta-detail-block">
                <strong>Camp Style</strong>
                <p>${meta.overnight ? "Multi-day / Overnight camp recommended." : "Standard dayhike itinerary."}</p>
            </div>
            ${mountain.approxCoords ? `<p class="info-note">ℹ️ Map pin and waypoints use approximate barangay/range coordinates—verify exact trailhead GPS with your local guide.</p>` : ""}
        `,
        permits: `
            <div class="meta-detail-block">
                <strong>Permits & Guide Requirements</strong>
                <p>${meta.permits}</p>
            </div>
            <div class="permit-advisory-note">
                Always register at the barangay or municipal tourism office and secure an accredited local guide prior to entry.
            </div>
            ${mountain.restricted ? `<p class="info-note">⚠️ Access to this peak may be restricted or require special security clearance—confirm status before traveling.</p>` : ""}
        `
    };

    el.mountainInfo.innerHTML = `
        <h4>${mountain.name}</h4>
        <p class="mountain-region-sub">${mountain.locationStr}</p>
        <div class="info-tags">
            <span class="difficulty-pill" data-level="${mountain.level}">${formatLevelBadge(mountain.level)}</span>
            ${mountain.elevation ? `<span class="meta-pill">⛰️ ${mountain.elevation}</span>` : ""}
            <span class="meta-pill">${meta.overnight ? "🏕️ Overnight" : "🥾 Dayhike"}</span>
        </div>

        <div class="meta-tabs" role="tablist">
            <button type="button" class="meta-tab-btn ${activeTab === "overview" ? "active" : ""}" data-tab="overview">Overview</button>
            <button type="button" class="meta-tab-btn ${activeTab === "logistics" ? "active" : ""}" data-tab="logistics">Logistics</button>
            <button type="button" class="meta-tab-btn ${activeTab === "permits" ? "active" : ""}" data-tab="permits">Permits</button>
        </div>

        <div class="meta-tab-panel">
            ${tabContent[activeTab] || tabContent.overview}
        </div>
    `;
}

// ==========================================
// SEARCH & AUTOCOMPLETE SUGGESTIONS
// ==========================================

function getFilteredMountains() {
    const diff = el.difficultyFilter.value;
    const q = normalize(el.searchInput.value);
    return MOUNTAINS.filter(m => {
        const matchesDiff = diff === "all" || m.level === diff;
        if (!matchesDiff) return false;
        if (!q) return true;
        return normalize(m.name).includes(q) || normalize(m.locationStr).includes(q);
    });
}

function renderSuggestions() {
    highlightedIndex = -1;
    const q = el.searchInput.value.trim();
    if (!q) {
        el.suggestions.classList.add("hidden");
        return;
    }

    const allMatches = getFilteredMountains();
    if (!allMatches.length) {
        el.suggestions.innerHTML = `<div class="suggestion-empty">No matching Mindanao peaks found.</div>`;
        el.suggestions.classList.remove("hidden");
        return;
    }

    const visible = allMatches.slice(0, 8);
    const extraCount = allMatches.length - visible.length;

    el.suggestions.innerHTML =
        visible.map((m, idx) => `
            <button type="button" class="suggestion" data-id="${m.id}" data-idx="${idx}">
                <strong>${m.name}</strong>
                <small>${m.locationStr} · ${formatLevelBadge(m.level)}</small>
            </button>
        `).join("") +
        (extraCount > 0 ? `<div class="suggestion-more">+ ${extraCount} more matching peaks — refine your search</div>` : "");

    el.suggestions.classList.remove("hidden");
}

function updateSuggestionHighlight(items) {
    items.forEach((item, idx) => {
        item.classList.toggle("highlight", idx === highlightedIndex);
    });
}

function selectMountain(mountain) {
    showPage("planner");
    selectedMountain = mountain;
    activeTab = "overview";
    const meta = buildMountainMetadata(mountain);

    el.suggestions.classList.add("hidden");
    el.searchInput.value = mountain.name;
    el.searchStatus.classList.remove("error");
    el.searchStatus.textContent = `Showing ${mountain.name} (${formatLevelBadge(mountain.level)}).`;

    renderMountainInfo(mountain, meta);
    renderMapForMountain(mountain, meta);
    renderElevationProfile(mountain, meta);
    renderChecklist();

    el.weatherLocation.textContent = mountain.name;
    el.weatherRegion.textContent = mountain.locationStr;

    const key = el.apiKeyInput.value.trim() || localStorage.getItem(STORAGE_KEYS.API_KEY);
    if (key) {
        fetchWeather(mountain, key);
    } else {
        el.weatherLoading.classList.remove("hidden");
        el.weatherData.classList.add("hidden");
        el.weatherLoading.textContent = "Enter an OpenWeather API key below to load live weather and suitability.";
    }
}

function runSearch() {
    showPage("planner");
    const matches = getFilteredMountains();
    if (!matches.length) {
        el.searchStatus.classList.add("error");
        el.searchStatus.textContent = "No mountains matched your search and difficulty filter.";
        return;
    }
    selectMountain(matches[0]);
}

// ==========================================
// OPENWEATHER & HIKING SUITABILITY
// ==========================================

function getWeatherEmoji(condition = "") {
    const c = condition.toLowerCase();
    if (c.includes("thunder")) return "⛈️";
    if (c.includes("rain") || c.includes("drizzle")) return "🌧️";
    if (c.includes("cloud")) return "⛅";
    if (c.includes("clear")) return "☀️";
    return "🌤️";
}

async function fetchWeather(mountain, apiKey) {
    el.weatherLoading.classList.remove("hidden");
    el.weatherLoading.textContent = `Fetching forecast for ${mountain.name}...`;
    el.weatherData.classList.add("hidden");

    try {
        const baseUrl = "https://api.openweathermap.org/data/2.5";
        const [curRes, fcRes] = await Promise.all([
            fetch(`${baseUrl}/weather?lat=${mountain.lat}&lon=${mountain.lon}&units=metric&appid=${encodeURIComponent(apiKey)}`),
            fetch(`${baseUrl}/forecast?lat=${mountain.lat}&lon=${mountain.lon}&units=metric&appid=${encodeURIComponent(apiKey)}`)
        ]);

        if (!curRes.ok || !fcRes.ok) {
            throw new Error("Weather request failed. Check your OpenWeather API key.");
        }

        const cur = await curRes.json();
        const fc = await fcRes.json();

        currentWeather = {
            temp: Math.round(cur.main.temp),
            feelsLike: Math.round(cur.main.feels_like),
            humidity: cur.main.humidity,
            windKmh: Math.round((cur.wind.speed || 0) * 3.6),
            visibilityKm: ((cur.visibility || 10000) / 1000).toFixed(1),
            description: cur.weather?.[0]?.description || "Clear",
            mainCondition: (cur.weather?.[0]?.main || "").toLowerCase(),
            rainProb: Math.round(((fc.list?.[0]?.pop) || 0) * 100)
        };

        el.temperature.textContent = currentWeather.temp;
        el.weatherDescription.textContent = currentWeather.description.replace(/\b\w/g, c => c.toUpperCase());
        el.feelsLike.textContent = `Feels like ${currentWeather.feelsLike}°C`;
        el.humidity.textContent = `${currentWeather.humidity}%`;
        el.wind.textContent = `${currentWeather.windKmh} km/h`;
        el.visibility.textContent = `${currentWeather.visibilityKm} km`;
        el.weatherUpdated.textContent = `Updated ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;

        el.weatherLoading.classList.add("hidden");
        el.weatherData.classList.remove("hidden");

        renderForecast(fc.list || []);
        evaluateSuitability(currentWeather);
        renderChecklist();
    } catch (err) {
        el.weatherLoading.classList.remove("hidden");
        el.weatherData.classList.add("hidden");
        el.weatherLoading.textContent = err.message || "Unable to load weather data.";
        el.hikingStatus.textContent = "Weather Unavailable";
        el.hikingReason.textContent = "Verify your API key or try again later.";
    }
}

function renderForecast(list) {
    const byDay = new Map();
    for (const item of list) {
        const dayKey = item.dt_txt.split(" ")[0];
        if (!byDay.has(dayKey) || item.dt_txt.includes("12:00:00")) {
            byDay.set(dayKey, item);
        }
    }
    const days = Array.from(byDay.values()).slice(0, 5);
    if (!days.length) {
        el.forecastList.innerHTML = `<p class="forecast-empty">No forecast slots available.</p>`;
        return;
    }

    el.forecastList.innerHTML = days.map(d => {
        const dateLabel = new Date(d.dt * 1000).toLocaleDateString([], { weekday: "short", day: "numeric" });
        const desc = d.weather?.[0]?.main || "Clear";
        const temp = Math.round(d.main.temp);
        const pop = Math.round((d.pop || 0) * 100);
        return `
            <div class="forecast-day">
                <span>${dateLabel}</span>
                <div class="icon">${getWeatherEmoji(desc)}</div>
                <strong>${temp}°C</strong>
                <small>🌧 ${pop}%</small>
            </div>
        `;
    }).join("");
}

function evaluateSuitability(w) {
    const stormy = ["thunderstorm", "squall", "tornado"].includes(w.mainCondition);
    const rainy = ["rain", "drizzle"].includes(w.mainCondition) || w.rainProb >= 70;
    const windy = w.windKmh >= 40;

    if (stormy || windy) {
        el.hikingStatus.style.color = "#bd4545";
        el.hikingStatus.textContent = "Not Recommended";
        el.hikingReason.textContent = stormy
            ? "Thunderstorms or severe weather detected—avoid exposed ridges and summits."
            : `High winds (${w.windKmh} km/h) increase exposure risk on ridges and camps.`;
    } else if (rainy || w.rainProb >= 45 || w.windKmh >= 25) {
        el.hikingStatus.style.color = "#a86b15";
        el.hikingStatus.textContent = "Use Caution";
        el.hikingReason.textContent = `Moderate rain chance (${w.rainProb}%) or breeze (${w.windKmh} km/h)—pack rain gear and watch for slick trails.`;
    } else {
        el.hikingStatus.style.color = "#294b32";
        el.hikingStatus.textContent = "Favorable Conditions";
        el.hikingReason.textContent = `${w.temp}°C, ${w.windKmh} km/h wind, and ${w.rainProb}% rain probability look good for trekking.`;
    }
}

// ==========================================
// DYNAMIC PACKING CHECKLIST
// ==========================================

function buildChecklistItems(mountain, meta, weather) {
    const items = [
        { id: "water", cat: "Hydration & Nutrition", label: meta.overnight ? "3L+ water capacity + filter/purifier" : "2L water + electrolyte packets" },
        { id: "food", cat: "Hydration & Nutrition", label: meta.overnight ? "Trail meals, high-calorie snacks & camp stove/fuel" : "Trail snacks, lunch & energy bars" },
        { id: "shoes", cat: "Footwear & Apparel", label: "Broken-in trail shoes/boots with good grip + moisture-wicking socks" },
        { id: "headlamp", cat: "Navigation & Safety", label: "Headlamp or flashlight + spare batteries" },
        { id: "firstaid", cat: "Navigation & Safety", label: "Personal first-aid kit, blister care, medicated balm & ID/permit copies" },
        { id: "trash", cat: "Leave No Trace", label: "Resealable trash bag (pack out all waste & biodegradable items)" }
    ];

    if (mountain.level === "major" || mountain.level === "intermediate" || meta.overnight) {
        items.push({ id: "layers", cat: "Footwear & Apparel", label: "Thermal/fleece mid-layer & windbreaker for high-elevation chill" });
    }
    if (meta.overnight) {
        items.push(
            { id: "shelter", cat: "Overnight Camp", label: "Tent/hammock, rainfly, sleeping bag & insulated sleeping pad" },
            { id: "camp-light", cat: "Overnight Camp", label: "Camp slippers & power bank for multi-day navigation" }
        );
    }
    if (weather && (weather.rainProb >= 40 || ["rain", "drizzle", "thunderstorm"].includes(weather.mainCondition))) {
        items.push(
            { id: "rain-shell", cat: "Weather-Smart Gear", label: "Waterproof rain jacket/poncho & dry bag for electronics/clothes", weatherTag: "Rain Alert" },
            { id: "pack-cover", cat: "Weather-Smart Gear", label: "Backpack rain cover", weatherTag: "Rain Alert" }
        );
    }
    if (!weather || weather.temp >= 27) {
        items.push({ id: "sun-gear", cat: "Weather-Smart Gear", label: "Sun hat, sunglasses & sunscreen for exposed stretches", weatherTag: weather ? "Warm" : null });
    }
    if (mountain.level === "major") {
        items.push({ id: "poles", cat: "Navigation & Safety", label: "Trekking poles for steep ascents and descents" });
    }

    return items;
}

function renderChecklist() {
    if (!selectedMountain) {
        el.checklistGrid.innerHTML = `<p class="checklist-placeholder">Select any mountain in the explorer to generate a customized gear checklist.</p>`;
        el.checklistProgressText.textContent = "0 / 0 packed";
        el.checklistProgressFill.style.width = "0%";
        return;
    }

    const meta = buildMountainMetadata(selectedMountain);
    const items = buildChecklistItems(selectedMountain, meta, currentWeather);
    const isRainy = currentWeather && (currentWeather.rainProb >= 40 || ["rain", "drizzle", "thunderstorm"].includes(currentWeather.mainCondition));

    el.checklistSubtitle.textContent = `Tailored for ${selectedMountain.name} (${formatLevelBadge(selectedMountain.level)}) · ${meta.duration}.`;
    el.checklistBadges.innerHTML = `
        <span class="badge">⛰️ ${selectedMountain.name}</span>
        <span class="badge">${meta.overnight ? "🏕️ Overnight Ready" : "☀️ Dayhike Setup"}</span>
        ${currentWeather ? `<span class="badge ${isRainy ? "weather-alert" : ""}">🌡️ ${currentWeather.temp}°C · 🌧 ${currentWeather.rainProb}%</span>` : ""}
    `;

    const grouped = new Map();
    for (const item of items) {
        if (!grouped.has(item.cat)) grouped.set(item.cat, []);
        grouped.get(item.cat).push(item);
    }

    el.checklistGrid.innerHTML = Array.from(grouped.entries()).map(([cat, catItems]) => `
        <div class="gear-group">
            <h4>${cat}</h4>
            ${catItems.map(it => {
                const isChecked = checkedIds.has(it.id);
                return `
                    <label class="gear-item ${isChecked ? "checked" : ""}">
                        <input type="checkbox" data-id="${it.id}" ${isChecked ? "checked" : ""}>
                        <span>
                            ${it.label}
                            ${it.weatherTag ? `<span class="gear-tag">${it.weatherTag}</span>` : ""}
                        </span>
                    </label>
                `;
            }).join("")}
        </div>
    `).join("");

    updateChecklistProgress(items);
}

function updateChecklistProgress(items) {
    const total = items.length;
    const done = items.filter(i => checkedIds.has(i.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    el.checklistProgressText.textContent = `${done} / ${total} packed`;
    el.checklistProgressFill.style.width = `${pct}%`;
}

// ==========================================
// EVENT LISTENERS & INIT
// ==========================================

function bindEvents() {
    el.navHomeBtn?.addEventListener("click", () => showPage("home"));
    el.navPlannerBtn?.addEventListener("click", () => showPage("planner"));
    el.enterPlannerBtn?.addEventListener("click", () => showPage("planner"));
    el.jumpSignInBtn?.addEventListener("click", () => {
        if (currentUser) {
            signOutCurrentSession(true);
        } else {
            authEl.emailInput?.focus();
        }
    });

    el.searchInput.addEventListener("input", renderSuggestions);

    el.searchInput.addEventListener("keydown", e => {
        const items = Array.from(el.suggestions.querySelectorAll(".suggestion"));
        if (e.key === "ArrowDown" && items.length) {
            e.preventDefault();
            highlightedIndex = (highlightedIndex + 1) % items.length;
            updateSuggestionHighlight(items);
        } else if (e.key === "ArrowUp" && items.length) {
            e.preventDefault();
            highlightedIndex = (highlightedIndex - 1 + items.length) % items.length;
            updateSuggestionHighlight(items);
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (highlightedIndex >= 0 && items[highlightedIndex]) {
                const found = MOUNTAINS.find(m => m.id === items[highlightedIndex].dataset.id);
                if (found) selectMountain(found);
            } else {
                runSearch();
            }
        } else if (e.key === "Escape") {
            el.suggestions.classList.add("hidden");
        }
    });

    el.searchButton.addEventListener("click", runSearch);

    el.difficultyFilter.addEventListener("change", () => {
        renderSuggestions();
        const count = getFilteredMountains().length;
        el.searchStatus.classList.remove("error");
        el.searchStatus.textContent = `${count} mountain${count === 1 ? "" : "s"} in selected difficulty filter.`;
    });

    el.suggestions.addEventListener("click", e => {
        const btn = e.target.closest(".suggestion");
        if (!btn) return;
        const found = MOUNTAINS.find(m => m.id === btn.dataset.id);
        if (found) selectMountain(found);
    });

    el.mountainInfo.addEventListener("click", e => {
        const tabBtn = e.target.closest(".meta-tab-btn");
        if (!tabBtn || !selectedMountain) return;
        activeTab = tabBtn.dataset.tab;
        renderMountainInfo(selectedMountain, buildMountainMetadata(selectedMountain));
    });

    document.addEventListener("click", e => {
        if (!e.target.closest(".search-wrap")) {
            el.suggestions.classList.add("hidden");
        }
    });

    el.chips.forEach(chip => {
        chip.addEventListener("click", () => {
            el.difficultyFilter.value = "all";
            el.searchInput.value = chip.dataset.search || chip.textContent.trim();
            runSearch();
        });
    });

    el.toggleTrailBtn.addEventListener("click", () => {
        if (!trailLayer) return;
        trailVisible = !trailVisible;
        trailLayer.setStyle({ opacity: trailVisible ? 0.9 : 0 });
    });

    el.saveKeyButton.addEventListener("click", () => {
        const key = el.apiKeyInput.value.trim();
        if (!key) return;
        localStorage.setItem(STORAGE_KEYS.API_KEY, key);
        if (selectedMountain) {
            fetchWeather(selectedMountain, key);
        } else {
            el.weatherLoading.textContent = "API key saved. Search for a mountain to load its forecast.";
        }
    });

    el.checklistGrid.addEventListener("change", e => {
        const cb = e.target.closest("input[type='checkbox']");
        if (!cb) return;
        const id = cb.dataset.id;
        if (cb.checked) checkedIds.add(id);
        else checkedIds.delete(id);
        saveCheckedSet();
        renderChecklist();
    });

    el.resetChecklistBtn.addEventListener("click", () => {
        checkedIds.clear();
        saveCheckedSet();
        renderChecklist();
    });
}

(function init() {
    checkedIds = loadCheckedSet();
    initMap();
    bindEvents();
    bindAuthEvents();
    renderAuthUI();
    showPage("home");
    const savedKey = localStorage.getItem(STORAGE_KEYS.API_KEY);
    if (savedKey) el.apiKeyInput.value = savedKey;
    renderChecklist();
})();