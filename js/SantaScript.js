// Get the current date
let currentDate = new Date();
let cDay = currentDate.getDate();
let cMonth = currentDate.getMonth() + 1;
let cYear = currentDate.getFullYear();

// JSON varaibles
let over_the_hill_JSON = {
    "person": [
        {
            "name": "Brenda",
            "assigned": "Robert",
            "ignore": ["David", "Morgan", "Lilly", "Izzy", "Mikey"],
            "history": "Melody",
            "link": "https://www.amazon.com/hz/wishlist/ls/2KVZA4434Y4LT"
        },
        {
            "name": "David",
            "assigned": "Imran",
            "ignore": ["Brenda", "Morgan", "Lilly", "Izzy", "Mikey"],
            "history": "Jeff",
            "link": "https://www.amazon.com/hz/wishlist/ls/8YPVRU8AU63M?type=wishlist"
        },
        {
            "name": "Jackie",
            "assigned": "Trystan",
            "ignore": ["Sam", "Erin", "Imran", "Aidan", "Ayla", "Aslan"],
            "history": "Mikey",
            "link": "https://www.amazon.com/hz/wishlist/ls/36UDARP2M10ZQ?ref_=wl_share"
        },
        {
            "name": "Sam",
            "assigned": "Eric",
            "ignore": ["Jackie", "Erin", "Imran", "Aidan", "Ayla", "Aslan"],
            "history": "David",
            "link": ""
        },
        {
            "name": "Annette",
            "assigned": "Sam",
            "ignore": ["Henry", "Robert", "Melody", "Jeff", "Eric", "Aria"],
            "history": "Cindy",
            "link": "https://www.amazon.com/registries/gl/guest-view/2EQLX3BJERLIR?ref_=cm_sw_r_cp_ud_ggr-subnav-share_2BDRKQ1EX5HNAMNVHREE"
        },
        {
            "name": "Robert",
            "assigned": "Morgan",
            "ignore": ["Henry", "Annette", "Melody", "Jeff", "Eric", "Aria"],
            "history": "Trystan",
            "link": ""
        },
        {
            "name": "Joe",
            "assigned": "Annette",
            "ignore": ["Cindy", "Mikayla"],
            "history": "Lilly",
            "link": "https://www.amazon.com/hz/wishlist/ls/98ZEB8VPNK6D?ref_=wl_share"
        },
        {
            "name": "Cindy",
            "assigned": "Lilly",
            "ignore": ["Joe", "Mikayla"],
            "history": "Sam",
            "link": "https://www.amazon.com/hz/wishlist/ls/45542NYYP0KO?ref_=wl_share"
        },
        {
            "name": "Eric",
            "assigned": "David",
            "ignore": ["Henry", "Robert", "Annette", "Melody", "Jeff", "Aria"],
            "history": "Joe",
            "link": "https://www.amazon.com/registries/gl/guest-view/3L2IRM8WFNWWA"
        },
        {
            "name": "Erin",
            "assigned": "Mikey",
            "ignore": ["Imran", "Jackie", "Sam", "Aidan", "Ayla", "Aslan"],
            "history": "Eric",
            "link": "https://www.amazon.com/registries/gl/guest-view/39SGMJKKUOTKX"
        },
        {
            "name": "Imran",
            "assigned": "Melody",
            "ignore": ["Erin", "Jackie", "Sam", "Aidan", "Ayla", "Aslan"],
            "history": "Brenda",
            "link": ""
        },
        {
            "name": "Jeff",
            "assigned": "Jackie",
            "ignore": ["Henry", "Robert", "Annette", "Melody", "Eric", "Aria"],
            "history": "Mikayla",
            "link": "https://www.amazon.com/hz/wishlist/ls/2BI9NMK0ZTYX3?ref_=wl_share"
        },
        {
            "name": "Melody",
            "assigned": "Brenda",
            "ignore": ["Henry", "Robert", "Annette", "Jeff", "Eric", "Aria"],
            "history": "Imran",
            "link": "https://www.amazon.com/hz/wishlist/ls/RJX3PDJ6XB8S?ref_=wl_share"
        },
        {
            "name": "Mikayla",
            "assigned": "Jeff",
            "ignore": ["Cindy", "Joe"],
            "history": "Morgan",
            "link": "https://www.amazon.com/hz/wishlist/ls/2GJV6MB1EZB9Z?ref_=wl_share"
        },
        {
            "name": "Morgan",
            "assigned": "Mikayla",
            "ignore": ["David", "Brenda", "Lilly", "Izzy", "Trystan", "Mikey"],
            "history": "Jackie",
            "link": "https://www.amazon.com/hz/wishlist/ls/U52SDC73CKFW?ref_=wl_share"
        },
        {
            "name": "Lilly",
            "assigned": "Cindy",
            "ignore": ["David", "Morgan", "Brenda", "Izzy", "Trystan", "Mikey"],
            "history": "Annette",
            "link": "https://www.amazon.com/registries/gl/guest-view/23Y4OEFRPLK6Z?ref_=cm_sw_r_apin_ggr-subnav-share_KEYDQ6HQFRGZ9WQTX9SP&language=en-US"
        },
        {
            "name": "Trystan",
            "assigned": "Erin",
            "ignore": ["Lilly", "Morgan", "David", "Brenda", "Izzy", "Mikey"],
            "history": "Robert",
            "link": ""
        },
        {
            "name": "Mikey",
            "assigned": "Joe",
            "ignore": ["David", "Trystan", "Morgan", "Lilly", "Izzy", "Brenda"],
            "history": "Erin",
            "link": "https://www.amazon.com/hz/wishlist/ls/3Q58Z88ZHNE6Y?ref=cm_sw_sm_r_un_un_pLxxKqB5yIQir"
        }
    ]
};

let littles_JSON = {
    "person": [
        {
            "name": "Aidan",
            "assigned": "Henry",
            "ignore": ["Imran", "Erin", "Jackie", "Sam", "Ayla", "Aslan"],
            "history": "Izzy",
            "link": "https://www.amazon.com/hz/wishlist/ls/1CSZFNNW942G8?ref=cm_sw_sm_r_un_un_U7DzFV0nopuBA"
        },
        {
            "name": "Ayla",
            "assigned": "Izzy",
            "ignore": ["Aidan", "Imran", "Erin", "Jackie", "Sam", "Aslan"],
            "history": "Aria",
            "link": "https://www.amazon.com/registries/gl/guest-view/2Z62GSZWETSQ2?ref_=cm_sw_r_apin_ggr-subnav-share_509QZ09DV816KAHAFJBV&language=en-US"
        },
        {
            "name": "Aslan",
            "assigned": "Aria",
            "ignore": ["Aidan", "Imran", "Erin", "Jackie", "Sam", "Ayla"],
            "history": "Henry",
            "link": ""
        },
        {
            "name": "Henry",
            "assigned": "Ayla",
            "ignore": ["Annette", "Melody", "Jeff", "Aria"],
            "history": "Aslan",
            "link": "https://www.amazon.com/hz/wishlist/ls/EYCB04U0H7MY/ref=nav_wishlist_lists_3?_encoding=UTF8&type=wishlist"
        },
        {
            "name": "Aria",
            "assigned": "Aslan",
            "ignore": ["Annette", "Melody", "Jeff", "Henry"],
            "history": "Aidan",
            "link": "https://www.amazon.com/hz/wishlist/ls/2IFD7ALJ45TJM?ref_=wl_share"
        },
        {
            "name": "Izzy",
            "assigned": "Aidan",
            "ignore": ["David", "Morgan", "Lilly", "Brenda", "Mikey"],
            "history": "Ayla",
            "link": ""
        }
    ]
};

/* ==========================================================================
 * Shuffle rules
 * ==========================================================================
 * Never allowed:
 *   - drawing yourself
 *   - drawing anyone on your "ignore" list (any length)
 *   - drawing the person you have this year ("assigned")
 *
 * Avoided whenever possible (only broken when a group is too small to avoid it,
 * and the page says so when that happens):
 *   - drawing someone you had in the last YEARS_TO_REMEMBER years ("history")
 *   - two people drawing each other
 */
const YEARS_TO_REMEMBER = 2;

// Lock the live lists so nothing on the site can change them.
// Every shuffle starts again from these, no matter how many times it is clicked.
deepFreeze(over_the_hill_JSON);
deepFreeze(littles_JSON);

// Results of the latest shuffle, waiting to be saved.
let shuffled = { overTheHill: null, littles: null };

// Show this year's list (only on pages that have the columns for it)
displayGroup(over_the_hill_JSON, ["santa_favs", "naughty_list"], true);
displayGroup(littles_JSON, ["nice_list"], true);
showListYear();

function deepFreeze(obj) {
    Object.values(obj).forEach(value => {
        if (value && typeof value === "object") deepFreeze(value);
    });
    return Object.freeze(obj);
}

/**
 * The year a new shuffle is for. Names get reshuffled on Christmas for the next
 * year, so from Dec 25 on a new list belongs to next year.
 */
function listYear(date = new Date()) {
    const isAfterChristmas = date.getMonth() === 11 && date.getDate() >= 25;
    return date.getFullYear() + (isAfterChristmas ? 1 : 0);
}

/**
 * Past picks, most recent first. Older lists stored a single name as a string,
 * newer ones store a list, so accept either.
 */
function pastPicks(person) {
    return [].concat(person.history || []).filter(Boolean);
}

// Fisher-Yates shuffle: every order is equally likely (unlike sort(() => Math.random() - 0.5))
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * drawNames
 * Makes a new draw for one group without touching the group itself.
 * @param {*} group a family object ({ person: [...] })
 * @returns { group, broken } where group is the new list to save and broken lists
 *          any "avoid if possible" rules that had to be broken, or null if no draw
 *          is possible at all (check the ignore lists).
 */
function drawNames(group) {
    const people = group.person;
    const n = people.length;
    const names = people.map(p => p.name);

    // canGet[i][j]: giver i is allowed to draw person j at all
    // avoid[i][j]:  giver i had person j recently, so avoid it if possible
    const canGet = people.map(p => {
        const never = new Set([p.name, p.assigned, ...p.ignore]);
        return names.map(name => !never.has(name));
    });
    const avoid = people.map(p => {
        const recent = new Set(pastPicks(p).slice(0, YEARS_TO_REMEMBER - 1));
        return names.map(name => recent.has(name));
    });

    const receivers = perfectDraw(n, canGet, avoid) || leastBadDraw(n, canGet, avoid);
    if (!receivers) return null;

    const broken = [];
    receivers.forEach((j, i) => {
        if (avoid[i][j]) broken.push(names[i] + " has " + names[j] + " again (had them within the last " + YEARS_TO_REMEMBER + " years)");
        if (receivers[j] === i && i < j) broken.push(names[i] + " and " + names[j] + " have each other");
    });

    const newGroup = {
        person: people.map((p, i) => ({
            name: p.name,
            assigned: names[receivers[i]],
            ignore: [...p.ignore],
            history: [p.assigned, ...pastPicks(p)].slice(0, YEARS_TO_REMEMBER),
            link: p.link
        }))
    };

    return { group: newGroup, broken: broken };
}

/**
 * Try random draws until one follows every rule. Each try is a fair shuffle, so
 * every valid draw is equally likely. Takes a few milliseconds for the big group.
 * Returns null if it gives up (the group is too tight to follow every rule).
 */
function perfectDraw(n, canGet, avoid, maxTries = 200000) {
    const order = [...Array(n).keys()];

    for (let attempt = 0; attempt < maxTries; attempt++) {
        const receivers = shuffleArray(order.slice());
        let ok = true;

        for (let i = 0; i < n && ok; i++) {
            const j = receivers[i];
            ok = canGet[i][j] && !avoid[i][j] && receivers[j] !== i;
        }
        if (ok) return receivers;
    }
    return null;
}

/**
 * For groups too small to follow every rule: look through every possible draw and
 * pick at random among the ones that break the fewest "avoid if possible" rules.
 * Returns null if no draw is possible at all.
 */
function leastBadDraw(n, canGet, avoid, maxSteps = 2000000) {
    // Fill in the givers with the fewest options first, it narrows the search fastest.
    const givers = shuffleArray([...Array(n).keys()])
        .sort((a, b) => canGet[a].filter(Boolean).length - canGet[b].filter(Boolean).length);

    const receivers = new Array(n).fill(-1);
    const giverOf = new Array(n).fill(-1);
    let fewestBroken = Infinity;
    let pick = null;
    let tied = 0;
    let steps = 0;

    (function search(k, brokenSoFar) {
        if (brokenSoFar > fewestBroken || steps++ > maxSteps) return;

        if (k === n) {
            if (brokenSoFar < fewestBroken) {
                fewestBroken = brokenSoFar;
                tied = 0;
            }
            // Keep one of the tied draws, each with equal chance
            tied++;
            if (Math.random() < 1 / tied) pick = receivers.slice();
            return;
        }

        const i = givers[k];
        for (const j of shuffleArray([...Array(n).keys()])) {
            if (!canGet[i][j] || giverOf[j] !== -1) continue;

            const cost = (avoid[i][j] ? 1 : 0) + (receivers[j] === i ? 1 : 0);
            receivers[i] = j;
            giverOf[j] = i;
            search(k + 1, brokenSoFar + cost);
            receivers[i] = -1;
            giverOf[j] = -1;
        }
    })(0, 0);

    return pick;
}

/*
 * Runs a new shuffle for both groups and shows it. This is the main function.
 */
function runShuffle() {
    const started = performance.now();
    const groups = [
        { key: "overTheHill", label: "Over the hill", data: over_the_hill_JSON, columns: ["column_0", "column_1"] },
        { key: "littles", label: "Littles", data: littles_JSON, columns: ["column_2"] }
    ];
    const notes = [];

    groups.forEach(g => {
        const result = drawNames(g.data);
        shuffled[g.key] = result ? result.group : null;

        if (!result) {
            notes.push(g.label + ": no draw is possible. Check the ignore lists.");
            g.columns.forEach(id => setColumn(id, []));
            return;
        }
        displayGroup(result.group, g.columns, false);
        if (result.broken.length > 0) {
            notes.push(g.label + " is too small to follow every rule this time: " + result.broken.join("; ") + ".");
        }
    });

    showNotes(notes);
    console.log("Shuffle took " + Math.round(performance.now() - started) + " ms");
}

/**
 * displayGroup
 * Splits a group evenly across its columns and shows who has who.
 * @param {*} group the family object containing the list of names and assigned people.
 * @param {*} columnIds ids of the elements to fill, in order.
 * @param {*} withLinks true for the main page (wishlist buttons), false for the reshuffle page.
 */
function displayGroup(group, columnIds, withLinks) {
    const people = group.person;
    const perColumn = Math.ceil(people.length / columnIds.length);

    columnIds.forEach((id, c) => {
        const slice = people.slice(c * perColumn, (c + 1) * perColumn);
        setColumn(id, slice.map(p => withLinks ? pairWithLink(group, p) : pairText(p)));
    });
}

function setColumn(id, items) {
    const el = document.getElementById(id);
    if (!el) return; // this page doesn't have that column

    const list = document.createElement("ul");
    list.className = "pair-list";
    items.forEach(item => list.appendChild(item));
    el.replaceChildren(list);
}

/**
 * pairWithLink
 * "Giver ➡ Assigned" plus a button to the assigned person's wishlist,
 * or a gray button if they haven't shared one yet.
 */
function pairWithLink(group, person) {
    const li = document.createElement("li");
    li.append(person.name + " ➡ " + person.assigned, document.createElement("br"));

    const link = getLink(group, person.assigned);
    const button = document.createElement(link ? "a" : "span");
    button.textContent = person.assigned + "'s wishlist";

    if (link) {
        button.className = "btn-jolly";
        button.href = link;
        button.target = "_blank";
        button.rel = "noopener";
    } else {
        button.className = "btn-jolly-dead";
        button.title = person.assigned + " hasn't shared a wishlist yet";
    }
    li.appendChild(button);
    return li;
}

function pairText(person) {
    const li = document.createElement("li");
    li.textContent = person.name + " now gets " + person.assigned;
    return li;
}

/**
 * getLink
 * Exactly how it sounds. This function gets the link from the person that is assigned
 * @param {*} group the family object containing the list of names and assigned people.
 * @param {*} name the person assigned to the gift giver.
 * @returns a link of the assigned person's wishlist or a blank ""
 */
function getLink(group, name) {
    const person = group.person.find(p => p.name === name);
    return person ? person.link : "";
}

// Reshuffle page: say which year a new shuffle is for
function showListYear() {
    document.querySelectorAll(".list-year").forEach(el => el.textContent = listYear());
}

function showNotes(notes) {
    const el = document.getElementById("shuffle-notes");
    if (!el) return;
    el.textContent = notes.join(" ");
    el.hidden = notes.length === 0;
}

/**
 * Save the latest shuffle as a JSON file, named for the year the list is for.
 * @param {*} key "overTheHill" or "littles"
 */
function saveShuffle(key) {
    const group = shuffled[key];
    if (!group) {
        alert("Shuffle first, then save.");
        return;
    }
    // Matches the files in json/, e.g. 2027_Adults.json and 2027_kids.json
    const fileName = listYear() + (key === "littles" ? "_kids.json" : "_Adults.json");
    const file = new Blob([JSON.stringify(group, null, 4)], { type: "application/json" });
    const a = document.createElement("a");

    a.href = URL.createObjectURL(file);
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
