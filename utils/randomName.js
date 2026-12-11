const words1 = [
    "cats", "dogs", "frogs", "pigeons",
    "silly", "angry", "sleepy", "confused",
    "tiny", "funky", "cursed", "random",
    "opsec", "skibidi", "faah", "national",
    "goofy", "unemployed", "suspicious", "illegal",
    "microscopic", "gigantic", "feral", "unhinged",
    "quantum", "radioactive", "homeless", "crunchy",
    "aggressive", "emotional", "dramatic", "delusional",
    "toxic", "ancient", "medieval", "corporate",
    "wifi", "blurry", "rotating", "explosive",
    "certified", "premium", "discount", "expired",
    "government", "forgotten", "mysterious", "boneless",
    "sigma", "alpha", "beta", "omega",
    "goober", "blud", "bro", "chat",
    "skibidi", "rizz", "gyatt", "mewing",
    "potato", "onion", "cheese", "bread",
    "pookie", "shrek", "amongus", "minecraft",
    "windows", "linux", "google", "bing",
    "unpaid", "overcooked", "underpaid", "sleep",
    "saaransh", "probably", "definitely", "maybe"
];

const words2 = [
    "this", "that", "the", "my",
    "some", "another", "weird", "little",
    "demon", "toilet", "happy", "geography",
    "dogs", "certified", "professional", "illegal",
    "suspicious", "unlicensed", "forgotten", "ancient",
    "crusty", "wet", "dry", "crispy",
    "average", "ultimate", "final", "secret",
    "government", "corporate", "quantum", "radioactive",
    "emotional", "aggressive", "feral", "tiny",
    "big", "medium", "imaginary", "fake",
    "real", "probably", "definitely", "allegedly",
    "mysterious", "enchanted", "cursed", "blessed",
    "wifi", "discord", "minecraft", "skibidi",
    "sigma", "rizz", "amongus", "shrek",
    "tax evading", "sleep deprived", "chronically online",
    "unpaid", "overqualified", "underqualified", "homemade",
    "expired", "discount", "premium", "budget"
];

const words3 = [
    "thing", "machine", "moment", "creature",
    "folder", "potato", "incident", "whatever",
    "nonsense", "existence", "daniel", "apple",
    "orange", "mango", "toaster", "microwave",
    "government", "department", "organization", "corporation",
    "taxpayer", "employee", "landlord", "goblin",
    "gremlin", "goober", "creature", "entity",
    "phenomenon", "situation", "problem", "mistake",
    "accident", "disaster", "catastrophe", "revolution",
    "pigeon", "duck", "frog", "hamster",
    "sandwich", "cheese", "bread", "onion",
    "spaghetti", "lasagna", "noodle", "biscuit",
    "keyboard", "mouse", "monitor", "router",
    "server", "database", "firewall", "packet",
    "browser", "website", "404", "exception",
    "skillissue", "braincell", "thought", "neuron",
    "wifi", "password", "captcha", "algorithm",
    "minecraft", "creeper", "villager", "herobrine",
    "skibidi", "toilet", "sigma", "rizzler",
    "shrek", "amongus", "impostor", "backrooms",
    "economy", "inflation", "recession", "budget",
    "incident report", "side quest", "skill issue",
    "unemployment", "taxes", "lawsuit", "invoice"
];

// uhh camel case so it just can read better
function toCamelCase(words) {
    return words
        .split(/\s+/)
        .map((word, index) =>
            index === 0
                ? word.toLowerCase()
                : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join("");
}

function generateName() {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];

    return toCamelCase(
        `${pick(words1)} ${pick(words2)} ${pick(words3)}`
    );
}

module.exports = generateName;
