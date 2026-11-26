const OUTPUT_PER_RUN = 3819.2;
const SOULS_PER_RUN = 62;
const EXTRACTS_PER_RUN = 62;
const CATALYSTS_PER_RUN = 3819.2;
const GE_TAX = 0.02;

const ids = [
    "aether-price",
    "soul-price",
    "extract-price",
    "catalyst-price",
    "runs-hour",
];

const get = (id) => Number(document.getElementById(id).value);

const money = (value) =>
    Number.isFinite(value)
        ? Math.round(value).toLocaleString("en-US") + " GP"
        : "—";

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
        extractPrice,
        catalystPrice,
        runsHour,
    ] = prices;

    // Revenue and GE tax
    const gross = aetherPrice * OUTPUT_PER_RUN;
    const tax = gross * GE_TAX;
    const net = gross - tax;

    // Resource costs per run
    const soulCost = soulPrice * SOULS_PER_RUN;
    const extractCost = extractPrice * EXTRACTS_PER_RUN;
    const catalystCost = catalystPrice * CATALYSTS_PER_RUN;

    const inputs = soulCost + extractCost + catalystCost;

    // Profit calculations
    const profit = net - inputs;
    const hourlyProfit = profit * runsHour;

    // Update the per-run breakdown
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
}

// Recalculate whenever an input changes
ids.forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalculator);
});

// Calculate initial values
updateCalculator();
