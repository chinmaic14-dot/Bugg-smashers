function analyzeNutrition() {
    let deficiencies = [];
    let score = 0;

    // Inputs (checkbox IDs)
    const noFruits = document.getElementById("noFruits").checked;
    const noVegetables = document.getElementById("noVegetables").checked;
    const noDairy = document.getElementById("noDairy").checked;
    const junkFood = document.getElementById("junkFood").checked;
    const lowWater = document.getElementById("lowWater").checked;

    // Logic
    if (noFruits) {
        deficiencies.push({
            name: "Vitamin C Deficiency",
            foods: "Oranges, lemons, guava"
        });
        score += 20;
    }

    if (noVegetables) {
        deficiencies.push({
            name: "Iron Deficiency",
            foods: "Spinach, beans, broccoli"
        });
        score += 25;
    }

    if (noDairy) {
        deficiencies.push({
            name: "Calcium Deficiency",
            foods: "Milk, yogurt, cheese"
        });
        score += 20;
    }

    if (junkFood) {
        deficiencies.push({
            name: "General Nutrient Imbalance",
            foods: "Balanced home-cooked meals"
        });
        score += 15;
    }

    if (lowWater) {
        deficiencies.push({
            name: "Dehydration Risk",
            foods: "Drink more water, fruits like watermelon"
        });
        score += 10;
    }

    // Risk Level
    let riskLevel = "";
    if (score < 20) {
        riskLevel = "Low";
    } else if (score < 50) {
        riskLevel = "Medium";
    } else {
        riskLevel = "High";
    }

    // Output
    let resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `
        <h3>Risk Score: ${score}</h3>
        <h3>Risk Level: ${riskLevel}</h3>
        <h4>Possible Deficiencies:</h4>
        <ul>
            ${deficiencies.map(d => `<li><b>${d.name}</b> → Eat: ${d.foods}</li>`).join("")}
        </ul>
        ;

    }