var meals = [
    {
        name: "Koshari",
        category: "Lunch",
        ingredients: ["Rice", "Pasta", "Lentils", "Tomato Sauce"]
    },

    {
        name: "Hawawshi",
        category: "Dinner",
        ingredients: ["Minced Meat", "Bread", "Onion", "Pepper"]
    },

    {
        name: "Pasta",
        category: "Lunch",
        ingredients: ["Pasta", "Tomato Sauce", "Garlic"]
    },

    {
        name: "Chicken Shawarma",
        category: "Dinner",
        ingredients: ["Chicken", "Bread", "Garlic Sauce"]
    },

    {
        name: "Pizza",
        category: "Dinner",
        ingredients: ["Dough", "Tomato Sauce", "Mozzarella", "Olives"]
    },

    {
        name: "Grilled Chicken",
        category: "Lunch",
        ingredients: ["Chicken", "Rice", "Garlic", "Spices"]
    }
];


var mealResult = document.getElementById('mealResult');


function getRandomMeal() {

    var randomIndex = Math.floor(Math.random() * meals.length);

    return meals[randomIndex];

}


function displayRandomMeal() {

    var selectedMeal = getRandomMeal();

    var ingredientsList = "";

    selectedMeal.ingredients.forEach(function (ingredient) {

        ingredientsList += `<li>${ingredient}</li>`;

    });


    mealResult.innerHTML = `
        <h2>${selectedMeal.name}</h2>

        <p><strong>Category:</strong> ${selectedMeal.category}</p>

        <h3>Ingredients:</h3>

        <ul>
            ${ingredientsList}
        </ul>
    `;

}