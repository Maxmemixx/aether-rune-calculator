// Base resource quantities per run
const OUTPUT_PER_RUN = 3819.2;
const SOULS_PER_RUN = 62;
const EXTRACTS_PER_RUN = 62;
const CATALYSTS_PER_RUN = 3819.2;

// Fixed resource prices
const EXTRACT_PRICE = 24000;
const EXTRACT_BONUS_PER_EXTRACT = 60;

// Abyssal lantern bonus
const LANTERN_BONUS = 0.10;

// GE tax
const GE_TAX = 0.02;

// Editable input fields
const ids = [
    "aether-price",
    "soul-price",
    "catalyst-price",
    "runs-hour",
];

// Read an input value
const get = (id) => Number(document.getElementById(id).value);

// Format GP values
const money = (value) =>
    Number.isFinite(value)
        ? Math.round(value).toLocaleString("en-US") + " GP"
        : "—";

// Update a displayed result
const set = (id, value) => {
    document.getElementById(id).textContent = money(value);
};

function updateCalculator() {
    const prices = ids.map(get);

    if (prices.some((value) => !Number.isFinite(value) || value < 0)) {
        return;
    }

    const [
        aetherPrice,
        soulPrice,
        catalystPrice,
        runsHour,
    ] = prices;

    // Check abyssal lantern toggle
    const lanternEnabled =
        document.getElementById("lantern-toggle").checked;

    // Calculate base rune output
    const extractBonus = EXTRACTS_PER_RUN * EXTRACT_BONUS_PER_EXTRACT;
    const baseOutput = OUTPUT_PER_RUN - extractBonus;

    // Lantern only increases base rune output
    const lanternBonus = lanternEnabled
        ? baseOutput * LANTERN_BONUS
        : 0;

    // Total rune output, including scarred extract bonus
    const runeOutput = OUTPUT_PER_RUN + lanternBonus;

    // Catalyst consumption increases with actual rune output
    const catalystQuantity = CATALYSTS_PER_RUN + lanternBonus;

    // Revenue and GE tax
    const gross = aetherPrice * runeOutput;
    const tax = gross * GE_TAX;
    const net = gross - tax;

    // Resource costs per run
    const soulCost = soulPrice * SOULS_PER_RUN;
    const extractCost = EXTRACT_PRICE * EXTRACTS_PER_RUN;
    const catalystCost = catalystPrice * catalystQuantity;

    // Total input costs
    const inputs = soulCost + extractCost + catalystCost;

    // Profit calculations
    const profit = net - inputs;
    const hourlyProfit = profit * runsHour;

    // Update breakdown
    set("gross", gross);
    set("tax", tax);
    set("net", net);
    set("soul-cost", soulCost);
    set("extract-cost", extractCost);
    set("catalyst-cost", catalystCost);
    set("inputs", inputs);

    // Update profit results
    set("run-profit", profit);
    set("hour-profit", hourlyProfit);

    // Highlight negative profit
    document
        .getElementById("run-profit")
        .classList.toggle("negative", profit < 0);

    document
        .getElementById("hour-profit")
        .classList.toggle("negative", hourlyProfit < 0);

    // Update hourly detail
    document.getElementById("hour-detail").textContent =
        `${runsHour.toLocaleString("en-US")} runs per hour`;

    // Update rune output
    document.getElementById("average-output").textContent =
        `${runeOutput.toLocaleString("en-US")} aether runes / run`;

    // Update catalyst quantity
    document.getElementById("catalyst-quantity").textContent =
        `${catalystQuantity.toLocaleString("en-US")} × price`;

    // Update catalyst quantity in assumptions
    document.getElementById("assumption-catalysts").textContent =
        catalystQuantity.toLocaleString("en-US");
}

// Recalculate whenever an editable input changes
ids.forEach((id) => {
    document
        .getElementById(id)
        .addEventListener("input", updateCalculator);
});

// Recalculate when abyssal lantern is toggled
document
    .getElementById("lantern-toggle")
    .addEventListener("change", updateCalculator);

// Calculate initial values
updateCalculator();