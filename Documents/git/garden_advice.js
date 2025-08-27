/**
 * garden_advice.js
 * 
 * Provides gardening tips based on the month of the year.
 * 
 * TODO: In future, consider loading advice dynamically from a JSON or API
 * instead of hardcoding values here.
 */

/**
 * Returns gardening advice based on the given month.
 * 
 * @param {string} month - name of month (e.g., "January").
 * @returns {string} Gardening advice for the month.
 */
function getAdviceByMonth(month) {
  switch (month.toLowerCase()) {
    case "january":
      return "Plan your garden layout for the year ahead.";
    case "february":
      return "Start seeds indoors for early spring planting.";
    case "march":
      return "Prepare soil and begin planting cool-season crops.";
    case "april":
      return "Plant a variety of vegetables and flowers.";
    case "may":
      return "Maintain your garden and monitor for pests.";
    case "june":
      return "Harvest early crops and water regularly.";
    case "july":
      return "Keep weeding and harvesting mid-summer produce.";
    case "august":
      return "Preserve your harvest and continue watering.";
    case "september":
      return "Plant fall crops and enjoy cooler gardening days.";
    case "october":
      return "Prepare your garden for winter by mulching.";
    case "november":
      return "Clean tools and plan for the upcoming year.";
    case "december":
      return "Review gardening successes and prepare for spring.";
    default:
      return "Please enter a valid month.";
  }
}

// Example usage:
console.log(getAdviceByMonth("March")); // Output: Prepare soil and begin planting cool-season crops.
