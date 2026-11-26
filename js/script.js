(() => {
  const fields = {
    aether: document.getElementById('aether-price'),
    soul: document.getElementById('soul-price'),
    extract: document.getElementById('extract-price'),
    catalyst: document.getElementById('catalyst-price'),
    runs: document.getElementById('runs-per-hour')
  };

  const output = {
    perRun: document.getElementById('profit-per-run'),
    perHour: document.getElementById('profit-per-hour'),
    revenue: document.getElementById('aether-revenue'),
    soulCost: document.getElementById('soul-cost'),
    extractCost: document.getElementById('extract-cost'),
    catalystCost: document.getElementById('catalyst-cost')
  };

  const number = input => Math.max(0, Number(input.value) || 0);
  const format = value => Math.round(Math.abs(value)).toLocaleString('en-US');
  const money = value => `${value < 0 ? '−' : ''}${format(value)} gp`;

  function calculate() {

    // Input taken from fields to plug into the calculation
    const aetherPrice = number(fields.aether);
    const soulPrice = number(fields.soul);
    const extractPrice = number(fields.extract);
    const catalystPrice = number(fields.catalyst);
    const runsPerHour = number(fields.runs);

    // Variables to calculate profit
    const aetherRevenue = aetherPrice * 3819.2 * 0.98;
    const soulCost = soulPrice * 62;
    const extractCost = extractPrice * 62;
    const catalystCost = catalystPrice * 3819.2;

    const profitPerRun = aetherRevenue - (soulCost + extractCost + catalystCost);
    const profitPerHour = profitPerRun * runsPerHour;

    output.perRun.textContent = money(profitPerRun);
    output.perHour.textContent = `${money(profitPerHour)}/h`;
    output.perRun.classList.toggle('negative', profitPerRun < 0);
    output.perHour.classList.toggle('negative', profitPerHour < 0);

    output.revenue.textContent = money(aetherRevenue);
    output.soulCost.textContent = `−${format(soulCost)} gp`;
    output.extractCost.textContent = `−${format(extractCost)} gp`;
    output.catalystCost.textContent = `−${format(catalystCost)} gp`;
  }

  Object.values(fields).forEach(field => field.addEventListener('input', calculate));
  calculate();
})();
