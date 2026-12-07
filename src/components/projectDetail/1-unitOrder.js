// Orders units the way a building reads: by building, then ground → first → second →
// annex, then the unit's own letter/number inside the floor. Handles the two code
// styles in use: 117-1A / 117-2B (plot, floor number, unit letter) and
// 203-G1 / 203-F2 / 203-S1 / 203-ANN (building, floor letter), plus 559-A (no floor
// in the code, sorted by its letter inside the building).
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

function splitCode(code) {
  const raw = String(code || '').trim();
  const dash = raw.indexOf('-');
  if (dash === -1) return { building: '', rest: raw };
  return { building: raw.slice(0, dash).trim(), rest: raw.slice(dash + 1).trim() };
}

function floorRank(rest) {
  const token = rest.toUpperCase();
  if (/^(ANN|ANX|ROOF|RF)/.test(token)) return 4;
  if (/^G/.test(token)) return 1;
  if (/^F/.test(token)) return 2;
  if (/^S/.test(token)) return 3;
  const leadingNumber = token.match(/^(\d+)/);
  if (leadingNumber) return Number(leadingNumber[1]);
  return 0;
}

function buildingKey(building) {
  const leadingNumber = building.match(/^(\d+)/);
  return {
    numeric: leadingNumber ? Number(leadingNumber[1]) : Number.POSITIVE_INFINITY,
    text: building.toLowerCase(),
  };
}

export function compareUnitCodes(a, b) {
  const left = splitCode(a);
  const right = splitCode(b);

  const leftBuilding = buildingKey(left.building);
  const rightBuilding = buildingKey(right.building);
  if (leftBuilding.numeric !== rightBuilding.numeric) return leftBuilding.numeric - rightBuilding.numeric;
  if (leftBuilding.text !== rightBuilding.text) return collator.compare(leftBuilding.text, rightBuilding.text);

  const leftFloor = floorRank(left.rest);
  const rightFloor = floorRank(right.rest);
  if (leftFloor !== rightFloor) return leftFloor - rightFloor;

  return collator.compare(left.rest, right.rest);
}

export function sortUnitsForDisplay(units) {
  return [...(units || [])].sort((left, right) => compareUnitCodes(left?.unitCode, right?.unitCode));
}
