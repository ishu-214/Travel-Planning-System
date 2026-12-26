// Run from the project folder (where package.json is):  node download-photos.mjs
// Needs Node 18 or newer. Photos come from Wikimedia Commons.
import { mkdir, writeFile, appendFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const AGENT = { 'User-Agent': 'TravelAI-student-demo/1.0 (local project photo setup)' };
const API = 'https://commons.wikimedia.org/w/api.php';

// id: [first search, backup search]
const PHOTOS = {
    places: {
        amalfi: ['Positano coast', 'Amalfi'],
        phuket: ['Phuket beach', 'Phuket'],
        goa: ['Palolem beach Goa', 'Goa beach'],
        manali: ['Manali Himachal', 'Rohtang Pass'],
        banff: ['Moraine Lake', 'Banff'],
        tokyo: ['Tokyo Tower', 'Shibuya'],
        singapore: ['Marina Bay Singapore', 'Singapore skyline'],
        munnar: ['Munnar tea plantation', 'Munnar'],
        queenstown: ['Lake Wakatipu', 'Remarkables mountains'],
        dubai: ['Dubai skyline', 'Dubai'],
        'bora-bora': ['Bora Bora lagoon', 'Bora Bora'],
    },
    hotels: {
        'hotel-aegean-blue': ['Santorini hotel pool', 'Santorini villa'],
        'hotel-lagoon-haven': ['Maldives water villa', 'Maldives resort'],
        'hotel-alpine-crest': ['Interlaken hotel', 'Swiss chalet'],
        'hotel-emerald-ubud': ['Ubud villa pool', 'Bali villa'],
        'hotel-seine-grand': ['Paris hotel facade', 'Paris hotel'],
        'hotel-amalfi-vista': ['Positano hotel', 'Amalfi villa'],
        'hotel-phuket': ['Phuket resort pool', 'Phuket hotel'],
        'hotel-goa': ['Goa resort', 'Goa villa'],
        'hotel-manali': ['Manali homestay', 'Manali hotel'],
        'hotel-banff': ['Banff Springs Hotel', 'Banff lodge'],
        'hotel-tokyo': ['Tokyo hotel room', 'Tokyo hotel'],
        'hotel-singapore': ['Marina Bay Sands hotel', 'Singapore hotel'],
        'hotel-munnar': ['Munnar resort', 'Kerala homestay'],
        'hotel-queenstown': ['Queenstown lodge', 'Queenstown hotel'],
        'hotel-dubai': ['Burj Al Arab', 'Dubai hotel'],
        'hotel-bora-bora': ['Bora Bora overwater bungalow', 'overwater bungalow'],
    },
    activities: {
        'act-catamaran': ['catamaran sunset Santorini', 'catamaran cruise'],
        'act-reef-dive': ['snorkeling Maldives', 'snorkeling coral reef'],
        'act-alpine-rail': ['Jungfraubahn train', 'Swiss mountain train'],
        'act-rice-wellness': ['Tegallalang rice terrace', 'Bali spa'],
        'act-seine-dining': ['Seine cruise boat', 'Louvre museum'],
        'act-amalfi-lemon': ['cooking class pasta', 'making pasta'],
        'act-phuket': ['Phi Phi boat tour', 'longtail boat Phuket'],
        'act-goa': ['Goa spice plantation', 'Basilica of Bom Jesus'],
        'act-manali': ['Solang Valley paragliding', 'Solang Valley'],
        'act-banff': ['Lake Louise canoe', 'Lake Louise'],
        'act-tokyo': ['Tsukiji market food', 'Japanese street food'],
        'act-singapore': ['Gardens by the Bay night', 'Gardens by the Bay'],
        'act-munnar': ['tea picking Munnar', 'tea tasting'],
        'act-queenstown': ['Milford Sound cruise', 'Milford Sound'],
        'act-dubai': ['Dubai desert safari', 'dune bashing'],
        'act-bora-bora': ['snorkeling Bora Bora', 'snorkeling lagoon'],
    },
};

// Used when both searches find nothing
const GENERAL = {
    places: ['tropical beach', 'mountain landscape', 'city skyline'],
    hotels: ['resort swimming pool', 'resort villa', 'homestay house', 'hotel room'],
    activities: ['boat tour tourists', 'hiking trekking', 'cooking class', 'tourists sightseeing'],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const used = new Set(); // so two items never get the same photo

// If the server says "too many requests" (429), wait and try again
async function politeFetch(url) {
    for (let attempt = 1; ; attempt++) {
        await sleep(4000);
        const res = await fetch(url, { headers: AGENT });
        if (res.status !== 429 || attempt === 4) return res;
        const wait = Number(res.headers.get('retry-after')) || attempt * 30;
        console.log(`     busy, waiting ${wait}s...`);
        await sleep(wait * 1000);
    }
}

async function findPhoto(query) {
    const params = new URLSearchParams({
        action: 'query', format: 'json', generator: 'search', gsrnamespace: '6',
        gsrsearch: `${query} filetype:bitmap`, gsrlimit: '50',
        prop: 'imageinfo', iiprop: 'url|mime', iiurlwidth: '1280',
    });
    const res = await politeFetch(`${API}?${params}`);
    if (!res.ok) throw new Error(`search failed (${res.status})`);
    const data = await res.json();
    return Object.values(data.query?.pages ?? {})
        .sort((a, b) => a.index - b.index)
        .map((p) => p.imageinfo?.[0])
        .find((i) => i?.mime === 'image/jpeg' && !used.has(i.thumburl));
}

const credits = [];

for (const [folder, items] of Object.entries(PHOTOS)) {
    await mkdir(`src/assets/${folder}`, { recursive: true });
    for (const [id, queries] of Object.entries(items)) {
        if (existsSync(`src/assets/${folder}/${id}.jpg`)) continue; // already downloaded
        try {
            let photo;
            for (const query of [...queries, ...GENERAL[folder]]) {
                photo = await findPhoto(query);
                if (photo) break;
            }
            if (!photo) throw new Error('no photo found');
            const res = await politeFetch(photo.thumburl);
            if (!res.ok) throw new Error(`download failed (${res.status})`);
            await writeFile(`src/assets/${folder}/${id}.jpg`, Buffer.from(await res.arrayBuffer()));
            used.add(photo.thumburl);
            credits.push(`${id}: ${photo.descriptionurl}`);
            console.log('OK  ', id);
        } catch (err) {
            console.log('SKIP', id, '-', err.message);
        }
    }
}

await appendFile('photo-credits.txt', credits.join('\n') + '\n');
console.log(`Done: ${credits.length} photos saved.`);