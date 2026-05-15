const meals = [
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.4 ,
    reviews: 198  ,
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800&q=80",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper."
    ],
    nutrition: { calories: "320 kcal", protein: "12g", carbs: "18g", fat: "22g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    difficulty: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 512,
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    ingredients: [
      "2 cups all-purpose flour",
      "1 tsp active dry yeast",
      "3/4 cup warm water",
      "1 tsp salt",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "2 tbsp olive oil"
    ],
    instructions: [
      "Mix flour, yeast, and salt. Add warm water and olive oil, knead for 8 minutes.",
      "Cover dough and let rise for 1 hour until doubled in size.",
      "Preheat oven to 250°C (480°F) with pizza stone if available.",
      "Stretch dough into a thin round on a floured surface.",
      "Spread tomato sauce evenly, leaving 1 cm border.",
      "Tear mozzarella and distribute over sauce.",
      "Bake for 10-12 minutes until crust is golden and cheese bubbles.",
      "Add fresh basil leaves right after removing from oven."
    ],
    nutrition: { calories: "560 kcal", protein: "24g", carbs: "68g", fat: "20g", fiber: "4g", sodium: "890mg" },
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture"
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Tender chicken in a rich, spiced tomato cream sauce",
    difficulty: "Intermediate",
    cuisine: "Indian",
    rating: 4.7,
    reviews: 834,
    prepTime: 30,
    cookTime: 35,
    servings: 4,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80",
    ingredients: [
      "700g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala spice",
      "1 can crushed tomatoes",
      "1/2 cup heavy cream",
      "1 large onion, diced",
      "4 garlic cloves, minced",
      "1 tbsp ginger paste",
      "Fresh cilantro to garnish"
    ],
    instructions: [
      "Marinate chicken in yogurt and half the spices for at least 30 minutes.",
      "Grill or pan-fry chicken until charred. Set aside.",
      "Saute onion in oil until golden, add garlic and ginger.",
      "Add remaining spices and cook for 2 minutes.",
      "Add crushed tomatoes and simmer 15 minutes.",
      "Stir in cream and add chicken. Simmer 10 more minutes.",
      "Garnish with fresh cilantro and serve with basmati rice or naan."
    ],
    nutrition: { calories: "480 kcal", protein: "38g", carbs: "22g", fat: "26g", fiber: "5g", sodium: "740mg" },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Char the chicken well before adding to sauce",
      "Use full-fat yogurt for richer marinade",
      "Balance heat with a pinch of sugar if too spicy"
    ]
  },
  {
    name: "Beef Tacos",
    description: "Juicy seasoned beef in crispy taco shells with fresh toppings",
    difficulty: "Easy",
    cuisine: "Mexican",
    rating: 4.6,
    reviews: 421,
    prepTime: 15,
    cookTime: 20,
    servings: 3,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 packet taco seasoning",
      "1 cup shredded cheese",
      "1 cup lettuce, shredded",
      "2 tomatoes, diced",
      "1/2 cup sour cream",
      "1 avocado, sliced",
      "Salsa to taste"
    ],
    instructions: [
      "Brown ground beef in a skillet over medium-high heat.",
      "Drain excess fat. Add taco seasoning and 1/3 cup water.",
      "Simmer for 5 minutes until sauce thickens.",
      "Warm taco shells in oven for 3 minutes.",
      "Fill shells with beef, cheese, lettuce, and tomato.",
      "Top with sour cream, avocado, and salsa. Serve immediately."
    ],
    nutrition: { calories: "420 kcal", protein: "28g", carbs: "32g", fat: "21g", fiber: "6g", sodium: "620mg" },
    tips: [
      "Drain beef well to avoid soggy shells",
      "Warm shells for extra crunch",
      "Make fresh pico de gallo instead of store-bought salsa",
      "Add jalapenos for extra heat"
    ]
  },
  {
    name: "Spaghetti Carbonara",
    description: "Creamy Roman pasta with eggs, pancetta and parmesan",
    difficulty: "Intermediate",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 693,
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
    ingredients: [
      "200g spaghetti",
      "100g pancetta or guanciale",
      "3 large eggs",
      "1 cup pecorino romano, grated",
      "2 garlic cloves",
      "Black pepper, freshly ground",
      "Salt for pasta water"
    ],
    instructions: [
      "Cook spaghetti in heavily salted boiling water until al dente.",
      "Fry pancetta in a pan until crispy. Add garlic for 1 minute then discard.",
      "Whisk eggs with grated pecorino and plenty of black pepper.",
      "Reserve 1 cup pasta water before draining spaghetti.",
      "Off heat, add spaghetti to pancetta pan. Pour egg mixture over.",
      "Toss quickly, adding pasta water gradually to create creamy sauce.",
      "Serve immediately topped with more pecorino and black pepper."
    ],
    nutrition: { calories: "640 kcal", protein: "30g", carbs: "62g", fat: "30g", fiber: "3g", sodium: "820mg" },
    tips: [
      "Never add cream - eggs make it creamy naturally",
      "Work off the heat to avoid scrambled eggs",
      "Use pasta water to control sauce consistency",
      "Freshly ground pepper makes a big difference"
    ]
  },
  {
    name: "Spicy Tomato Soup",
    description: "Rich creamy tomato soup with herbs and chili peppers",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.5,
    reviews: 312,
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80",
    ingredients: [
      "6 tomatoes",
      "1 onion",
      "2 garlic cloves",
      "2 cups vegetable broth",
      "1/2 cup cream",
      "Fresh basil",
      "Salt and pepper"
    ],
    instructions: [
      "Saute onion and garlic.",
      "Add tomatoes and cook until soft.",
      "Pour broth and simmer 20 minutes.",
      "Blend until smooth.",
      "Add cream and seasonings.",
      "Serve hot with basil."
    ],
    nutrition: { calories: "220 kcal", protein: "5g", carbs: "18g", fat: "12g" ,fiber: "5g", sodium: "850mg"},
    tips: [
      "Use fresh tomatoes for better flavor",
      "Blend carefully while hot"
    ]
  },
  
  {
    name: "Chicken Sandwich",
    description: "Toasted chicken sandwich with fresh vegetables",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.4,
    reviews: 287,
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80",
    ingredients: [
      "2 bread rolls",
      "Chicken breast",
      "Lettuce",
      "Tomatoes",
      "Cheese",
      "Mayonnaise"
    ],
    instructions: [
      "Cook chicken breast thoroughly.",
      "Toast bread lightly.",
      "Assemble sandwich with vegetables and cheese.",
      "Serve warm."
    ],
    nutrition: { calories: "450 kcal", protein: "29g", carbs: "35g", fat: "18g" ,fiber: "30g", sodium: "80mg" },
    tips: [
      "Use crispy bread for better texture",
      "Add extra sauce if desired"
    ]
  },

  {
    name: "Healthy Buddha Bowl",
    description: "Nutritious bowl with vegetables, grains, and protein",
    difficulty: "Easy",
    cuisine: "Healthy",
    rating: 4.7,
    reviews: 410,
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    ingredients: [
      "Rice",
      "Avocado",
      "Cherry tomatoes",
      "Spinach",
      "Chicken",
      "Olive oil"
    ],
    instructions: [
      "Cook rice according to instructions.",
      "Prepare vegetables and protein.",
      "Arrange ingredients in a bowl.",
      "Drizzle olive oil on top."
    ],
    nutrition: { calories: "360 kcal", protein: "20g", carbs: "28g", fat: "15g" ,fiber: "9g", sodium: "30mg"},
    tips: [
      "Use fresh vegetables",
      "Add seeds for crunch"
    ]
  },

  {
    name: "Fresh Salad",
    description: "Light fresh salad with vegetables and herbs",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.3,
    reviews: 199,
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80",
    ingredients: [
      "Lettuce",
      "Cucumber",
      "Tomatoes",
      "Olive oil",
      "Lemon juice",
      "Feta cheese"
    ],
    instructions: [
      "Wash and chop vegetables.",
      "Mix dressing ingredients.",
      "Toss salad with dressing.",
      "Serve chilled."
    ],
    nutrition: { calories: "180 kcal", protein: "6g", carbs: "12g", fat: "10g" ,fiber: "76g", sodium: "13mg" },
    tips: [
      "Serve immediately after mixing",
      "Keep vegetables cold"
    ]
  },

  {
    name: "Creamy Tomato Pasta",
    description: "Classic creamy pasta with tomato sauce",
    difficulty: "Medium",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 632,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80",
    ingredients: [
      "Spaghetti",
      "Tomato sauce",
      "Cream",
      "Garlic",
      "Parmesan cheese",
      "Olive oil"
    ],
    instructions: [
      "Cook pasta until al dente.",
      "Prepare creamy tomato sauce.",
      "Mix pasta with sauce.",
      "Top with parmesan cheese."
    ],
    nutrition: { calories: "510 kcal", protein: "16g", carbs: "62g", fat: "20g" ,fiber: "88g", sodium: "53mg"},
    tips: [
      "Save pasta water for sauce",
      "Use fresh parmesan"
    ]
  },

  {
    name: "Shrimp Tacos",
    description: "Crispy shrimp tacos with fresh toppings",
    difficulty: "Easy",
    cuisine: "Mexican",
    rating: 4.7,
    reviews: 356,
    prepTime: 15,
    cookTime: 12,
    servings: 3,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
    ingredients: [
      "Shrimp",
      "Taco shells",
      "Lettuce",
      "Lime",
      "Avocado",
      "Sour cream"
    ],
    instructions: [
      "Season and cook shrimp.",
      "Warm taco shells.",
      "Fill shells with shrimp and toppings.",
      "Serve with lime wedges."
    ],
    nutrition: { calories: "390 kcal", protein: "25g", carbs: "30g", fat: "16g",fiber: "43g", sodium: "8mg" },
    tips: [
      "Do not overcook shrimp",
      "Serve immediately"
    ]
  },

  {
    name: "Butter Chicken",
    description: "Creamy Indian butter chicken with naan bread",
    difficulty: "Medium",
    cuisine: "Indian",
    rating: 4.9,
    reviews: 720,
    prepTime: 20,
    cookTime: 35,
    servings: 4,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80",
    ingredients: [
      "Chicken",
      "Butter",
      "Tomato puree",
      "Cream",
      "Indian spices",
      "Naan bread"
    ],
    instructions: [
      "Cook chicken with spices.",
      "Prepare creamy tomato sauce.",
      "Combine chicken with sauce.",
      "Serve with naan bread."
    ],
    nutrition: { calories: "610 kcal", protein: "35g", carbs: "26g", fat: "38g" ,fiber: "41g", sodium: "11mg"},
    tips: [
      "Marinate chicken overnight",
      "Serve with rice or naan"
    ]
  },

  {
    name: "Classic Cheeseburger",
    description: "Juicy beef burger with melted cheese",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 845,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    ingredients: [
      "Ground beef",
      "Burger buns",
      "Cheddar cheese",
      "Lettuce",
      "Tomato",
      "Burger sauce"
    ],
    instructions: [
      "Shape beef patties.",
      "Cook patties on grill.",
      "Melt cheese on top.",
      "Assemble burger and serve."
    ],
    nutrition: { calories: "650 kcal", protein: "34g", carbs: "40g", fat: "36g" ,fiber: "0g", sodium: "20mg" },
    tips: [
      "Use high-fat beef for juicy burgers",
      "Toast buns lightly"
    ]
  }
];

function getRandomMeal() {
    const randomIndex = Math.floor(Math.random() * meals.length);
    return meals[randomIndex];
}

function renderMeal(meal) {
    document.getElementById("recipe-name").textContent = meal.name;
    document.getElementById("recipe-description").textContent = meal.description;
    document.getElementById("recipe-img").src = meal.image;
    document.getElementById("recipe-rating").textContent = meal.rating;
    document.getElementById("recipe-cuisine").textContent = meal.cuisine;
    document.getElementById("recipe-difficulty").textContent = meal.difficulty;


    document.getElementById("recipe-reviews").textContent = meal.reviews + " reviews";
    document.getElementById("prep-time").textContent = meal.prepTime + " min";
    document.getElementById("cook-time").textContent = meal.cookTime + " min";
    document.getElementById("servings").textContent = meal.servings + " people";

    for (let i = 0; i < meal.ingredients.length; i++) {

    const textEl = document.getElementById("ing-text-" + (i + 1));

    if (textEl) {
        textEl.textContent = meal.ingredients[i];
    }
}

    
    document.getElementById("nut-calories").textContent = meal.nutrition.calories;
    document.getElementById("nut-protein").textContent = meal.nutrition.protein;
    document.getElementById("nut-carbs").textContent = meal.nutrition.carbs;
    document.getElementById("nut-fat").textContent = meal.nutrition.fat;
    document.getElementById("nut-fiber").textContent = meal.nutrition.fiber;
    document.getElementById("nut-sodium").textContent = meal.nutrition.sodium;

for (let i = 0; i < meal.instructions.length; i++) {

    const stepEl = document.getElementById("step-text-" + (i + 1));

    if (stepEl) {
        stepEl.textContent = meal.instructions[i];
    }
}

    for (let i = 0; i < meal.tips.length; i++) {

    const tipEl = document.getElementById("tip-text-" + (i + 1));

    if (tipEl) {
        tipEl.textContent = meal.tips[i];
    }
}

    
    const alertEl = document.getElementById("alert-prep");
    if (meal.prepTime > 45) {
        alertEl.style.display = "flex";
    } else {
        alertEl.style.display = "none";
    }
}


function loadRandomMeal() {
    const selectedMeal = getRandomMeal();
    renderMeal(selectedMeal);
}


document.querySelectorAll('.recipe-tabs .nav-link').forEach(button => {
    button.addEventListener('click', () => {
        
        document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(panel => panel.style.display = 'none');
        
        
        button.classList.add('active');
        const tabId = "tab-" + button.getAttribute('data-tab');
        document.getElementById(tabId).style.display = 'block';
    });
});


loadRandomMeal();