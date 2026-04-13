/**
 * Environmental Impact Calculator
 * Estimates ecological benefits from plastic recycling
 */

// ── Impact Constants ───────────────────────────────────
const IMPACT_FACTORS = {
  CO2_PER_KG_PLASTIC: 1.5,        // kg CO₂ saved per kg plastic recycled
  TREES_CO2_PER_YEAR: 22,         // kg CO₂ absorbed by 1 tree per year
  WATER_LITERS_PER_KG: 100,       // liters of water saved per kg recycled
  ENERGY_KWH_PER_KG: 5.77,        // kWh of energy saved per kg recycled
  OIL_LITERS_PER_KG: 1.8,         // liters of oil saved per kg recycled
  LANDFILL_VOLUME_PER_KG: 0.003,  // cubic meters of landfill saved per kg
};

/**
 * Calculate environmental impact from plastic recycled
 * @param {number} totalPlasticKg - Total plastic recycled in kg
 * @returns {Object} Impact metrics
 */
const calculateImpact = (totalPlasticKg) => {
  return {
    co2SavedKg: Math.round(totalPlasticKg * IMPACT_FACTORS.CO2_PER_KG_PLASTIC * 100) / 100,
    treesEquivalent: Math.round((totalPlasticKg * IMPACT_FACTORS.CO2_PER_KG_PLASTIC / IMPACT_FACTORS.TREES_CO2_PER_YEAR) * 100) / 100,
    waterSavedLiters: Math.round(totalPlasticKg * IMPACT_FACTORS.WATER_LITERS_PER_KG),
    energySavedKwh: Math.round(totalPlasticKg * IMPACT_FACTORS.ENERGY_KWH_PER_KG * 100) / 100,
    oilSavedLiters: Math.round(totalPlasticKg * IMPACT_FACTORS.OIL_LITERS_PER_KG * 100) / 100,
    landfillSavedM3: Math.round(totalPlasticKg * IMPACT_FACTORS.LANDFILL_VOLUME_PER_KG * 1000) / 1000,
    oceanWastePreventedKg: totalPlasticKg
  };
};

module.exports = { calculateImpact, IMPACT_FACTORS };
