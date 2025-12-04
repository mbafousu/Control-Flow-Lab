// Declare constants 
const PI = 3.1415;
const radius = 5;                
const plantSpace = 0.8;          
const startingPlants = 20;        
const gardenArea = PI * radius * radius;
const maxCapacity = gardenArea / plantSpace;

const initialPlants = 20;

function getPlantCount(weeks, startingPlants = initialPlants) {
  return startingPlants * (2 ** weeks);
}

function getRecommendation(plantCount) {
  const utilization = plantCount / maxCapacity; 

  if (utilization > 0.8) {
    return "Prune"; 
  } else if (utilization >= 0.5) {
    return "Monitor"; 
  } else {
    return "Plant";
  }
}

// Part 1: Growing Pains

function runPart1() {
  console.log(`Garden area: ${gardenArea.toFixed(2)} m²`);
  console.log(`Max capacity: ${maxCapacity.toFixed(2)} plants\n`);

  const weeksToTest = [1, 2, 3];

  weeksToTest.forEach((weeks) => {
    const plants = getPlantCount(weeks);
    const recommendation = getRecommendation(plants);

    console.log(
      `After ${weeks} week(s):` +
      `\n  Plants: ${plants}` +
      `\n  Recommendation: ${recommendation}\n`
    );
  });
}

// Part 2: Thinking Bigger
function runPart2() {
  console.log("thinking bigger");

  const startingPlantsBig = 100;
  const weeksNoPrune = 10;

  const plantsAfter10Weeks = getPlantCount(weeksNoPrune, startingPlantsBig);
  const spaceNeeded = plantsAfter10Weeks * plantSpace;        
  const additionalSpace = spaceNeeded - gardenArea;          
  const expandedRadius = Math.sqrt(spaceNeeded / PI);       

  console.log(`Starting with ${startingPlantsBig} plants, after ${weeksNoPrune} weeks:`);
  console.log(`  Plant count: ${plantsAfter10Weeks}`);
  console.log(`  Space needed: ${spaceNeeded.toFixed(2)} m²`);
  console.log(`  Original garden area: ${gardenArea.toFixed(2)} m²`);
  console.log(`  Additional space required: ${additionalSpace.toFixed(2)} m²`);
  console.log(`  Radius of expanded garden: ${expandedRadius.toFixed(2)} m\n`);
}

// Part 3: Errors in Judgement
function runPart3() {
  console.log("Errors in judgement");

  try {
    const startingPlantsBadIdea = 100;
    const spaceNeededNow = startingPlantsBadIdea * plantSpace;

    console.log(`Trying to start with ${startingPlantsBadIdea} plants...`);
    console.log(`  Space needed: ${spaceNeededNow.toFixed(2)} m²`);
    console.log(`  Space available: ${gardenArea.toFixed(2)} m²`);

    if (spaceNeededNow > gardenArea) {
      // Throw an error if we don't have enough space
      throw new Error(
        `Too many plants! Required area (${spaceNeededNow.toFixed(2)} m²)` +
        ` exceeds available area (${gardenArea.toFixed(2)} m²).`
      );
    }

    console.log("The plants fit in the garden. No problem!");

  } catch (error) {
    console.error("Error in plant planning:", error.message);
  }
}


function main() {
  runPart1();
  runPart2();
  runPart3();
}

main();
