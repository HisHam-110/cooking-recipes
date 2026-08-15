export const heroRecipe = {
  id: 'spicy-delicious-chicken-wings',
  title: 'Spicy delicious chicken wings',
  description: 'Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim',
  time: '30 Minutes',
  prepTime: '15 Min',
  cookTime: '15 Min',
  category: 'Chicken',
  badge: 'Hot Recipes',
  author: {
    name: 'John Smith',
    date: '15 March 2022',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
  },
  image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=1000&auto=format&fit=crop&q=80',
  nutrition: {
    calories: '219.9 kcal',
    totalFat: '10.7 g',
    protein: '7.9 g',
    carbohydrate: '22.3 g',
    cholesterol: '37.4 mg',
    sodium: '120.3 mg'
  }
};

export const recipes = [
  {
    id: 'wagyu-beef-cheeseburger',
    title: 'Big and Juicy Wagyu Beef Cheeseburger',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Snack',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'John Smith',
      date: '15 March 2022',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
    },
    description: 'A mouthwatering gourmet burger crafted with premium marbled Wagyu beef, melted aged cheddar, crisp butter lettuce, and special homemade sauce on a toasted brioche bun.',
    nutrition: {
      calories: '420 kcal',
      totalFat: '24.5 g',
      protein: '28.0 g',
      carbohydrate: '34.0 g',
      cholesterol: '85.0 mg',
      sodium: '480.0 mg'
    },
    ingredients: {
      main: [
        '1 lb ground Wagyu beef (80/20 lean to fat)',
        '4 high-quality brioche burger buns',
        '4 thick slices of aged sharp cheddar cheese',
        '1 ripe beefsteak tomato, thickly sliced',
        '4 crisp butter lettuce leaves',
        '1 red onion, thinly sliced into rings'
      ],
      sauce: [
        '1/2 cup Japanese Kewpie mayonnaise',
        '2 tablespoons organic tomato paste or ketchup',
        '1 tablespoon Dijon mustard',
        '1 teaspoon smoked paprika',
        '1 clove garlic, finely grated'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Prepare the patties',
        text: 'Divide the Wagyu beef into 4 equal portions. Gently form each into a patty slightly larger than the buns. Season generously with sea salt and freshly cracked black pepper.'
      },
      {
        step: 2,
        title: 'Sear and melt',
        text: 'Heat a heavy cast-iron skillet over high heat. Sear the patties for 3-4 minutes per side. Add the cheddar cheese during the final minute and cover with a lid to melt completely.',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80'
      },
      {
        step: 3,
        title: 'Assemble and serve',
        text: 'Toast the brioche buns with a spread of butter. Smear the homemade burger sauce on both halves, then layer lettuce, burger patty with melted cheese, tomato, and red onion.'
      }
    ]
  },
  {
    id: 'roasted-salmon-ginger-sauce',
    title: 'Fresh Lime Roasted Salmon with Ginger Sauce',
    time: '30 Minutes',
    prepTime: '10 Min',
    cookTime: '20 Min',
    category: 'Fish',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&auto=format&fit=crop&q=80',
    isFavorite: true,
    author: {
      name: 'Sarah Connor',
      date: '12 March 2022',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Tender, flaky roasted Atlantic salmon fillets glazed with a zesty fresh lime and ginger reduction served alongside fragrant jasmine rice.',
    nutrition: {
      calories: '310 kcal',
      totalFat: '14.2 g',
      protein: '32.1 g',
      carbohydrate: '11.0 g',
      cholesterol: '62.0 mg',
      sodium: '290.0 mg'
    },
    ingredients: {
      main: [
        '4 wild Atlantic salmon fillets (6 oz each)',
        '2 fresh limes, juiced and zested',
        '2 tablespoons cold pressed extra virgin olive oil',
        '1 bunch fresh coriander / cilantro, chopped',
        '1 cup steamed baby bok choy or asparagus'
      ],
      sauce: [
        '3 tablespoons reduced-sodium soy sauce',
        '2 tablespoons fresh grated ginger',
        '1 tablespoon organic raw honey',
        '1 teaspoon sesame oil',
        '1 red chili, finely sliced'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Marinate salmon',
        text: 'Whisk together lime juice, lime zest, grated ginger, soy sauce, and honey. Pour half over the salmon fillets and let rest for 15 minutes.'
      },
      {
        step: 2,
        title: 'Roast to perfection',
        text: 'Preheat oven to 400°F (200°C). Place salmon skin-side down on a parchment-lined baking sheet and roast for 12 to 15 minutes until opaque and flaky.',
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80'
      },
      {
        step: 3,
        title: 'Glaze and garnish',
        text: 'Simmer remaining marinade in a small saucepan until slightly thickened. Drizzle warm glaze over roasted salmon and garnish with cilantro and sesame seeds.'
      }
    ]
  },
  {
    id: 'strawberry-oatmeal-pancake',
    title: 'Strawberry Oatmeal Pancake with Honey Syrup',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'Emily Davis',
      date: '10 March 2022',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Wholesome, fluffy rolled oat pancakes loaded with fresh sweet strawberries, a hint of cinnamon, and drizzled with warm golden honey.',
    nutrition: {
      calories: '265 kcal',
      totalFat: '5.4 g',
      protein: '9.2 g',
      carbohydrate: '45.1 g',
      cholesterol: '45.0 mg',
      sodium: '180.0 mg'
    },
    ingredients: {
      main: [
        '2 cups rolled old-fashioned oats (blended into oat flour)',
        '1 cup organic almond milk or oat milk',
        '2 ripe bananas, mashed',
        '2 large free-range eggs',
        '1 cup fresh strawberries, sliced',
        '1 teaspoon baking powder & pinch of cinnamon'
      ],
      sauce: [
        '1/3 cup raw wild honey or pure maple syrup',
        '1 tablespoon organic grass-fed butter',
        '1/2 teaspoon vanilla bean extract'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Blend the batter',
        text: 'Add oats, bananas, almond milk, eggs, baking powder, and cinnamon to a high-speed blender. Blend until smooth and velvety.'
      },
      {
        step: 2,
        title: 'Cook pancakes',
        text: 'Heat a non-stick skillet over medium-low heat. Pour 1/4 cup batter for each pancake. Cook until bubbles form on the surface, then flip and cook for another 2 minutes.',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop&q=80'
      },
      {
        step: 3,
        title: 'Stack & Serve',
        text: 'Stack warm pancakes high, layering with fresh strawberry slices, and generously pour the warm honey syrup over the top.'
      }
    ]
  },
  {
    id: 'healthy-mixed-mayonnaise-salad',
    title: 'Fresh and Healthy Mixed Mayonnaise Salad',
    time: '30 Minutes',
    prepTime: '20 Min',
    cookTime: '10 Min',
    category: 'Healthy',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'John Smith',
      date: '8 March 2022',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Crisp garden greens, cucumbers, cherry tomatoes, and hard-boiled eggs tossed in a creamy herbaceous light yogurt-mayo dressing.',
    nutrition: {
      calories: '185 kcal',
      totalFat: '8.2 g',
      protein: '6.4 g',
      carbohydrate: '14.1 g',
      cholesterol: '55.0 mg',
      sodium: '210.0 mg'
    },
    ingredients: {
      main: [
        '5 cups mixed baby greens and romaine lettuce',
        '1 cup sweet cherry tomatoes, halved',
        '1 English cucumber, sliced into ribbons',
        '2 hard-boiled free-range eggs, quartered',
        '1/2 cup pitted Kalamata olives',
        '1/4 cup toasted pumpkin seeds'
      ],
      sauce: [
        '3 tablespoons olive oil mayonnaise',
        '2 tablespoons Greek yogurt',
        '1 tablespoon freshly squeezed lemon juice',
        '1 tablespoon fresh dill and chives, minced',
        'Sea salt and cracked black pepper to taste'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Prep the vegetables',
        text: 'Wash, dry, and chop all fresh vegetables. Ensure greens are crisp and completely dry for maximum dressing adhesion.'
      },
      {
        step: 2,
        title: 'Whisk the dressing',
        text: 'In a small bowl, whisk mayonnaise, Greek yogurt, lemon juice, chopped herbs, salt, and pepper until silky and smooth.'
      },
      {
        step: 3,
        title: 'Toss and arrange',
        text: 'Gently fold the greens and vegetables with dressing. Top with egg quarters and toasted pumpkin seeds before serving.'
      }
    ]
  },
  {
    id: 'chicken-meatballs-cream-cheese',
    title: 'Chicken Meatballs with Cream Cheese',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Meat',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'Michael Chang',
      date: '5 March 2022',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Juicy, seasoned ground chicken meatballs simmered in a velvety garlic parmesan and cream cheese reduction.',
    nutrition: {
      calories: '340 kcal',
      totalFat: '18.5 g',
      protein: '26.4 g',
      carbohydrate: '8.2 g',
      cholesterol: '78.0 mg',
      sodium: '360.0 mg'
    },
    ingredients: {
      main: [
        '1.2 lbs lean ground chicken breast',
        '1/2 cup panko breadcrumbs or almond meal',
        '1 large egg, beaten',
        '3 cloves garlic, minced',
        '1/4 cup freshly grated Parmesan cheese',
        '2 tablespoons fresh Italian parsley, chopped'
      ],
      sauce: [
        '4 oz cream cheese, softened at room temperature',
        '1/2 cup low-sodium chicken broth',
        '2 tablespoons unsalted butter',
        '1/4 teaspoon ground nutmeg',
        'Fresh thyme sprigs'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Roll meatballs',
        text: 'Combine ground chicken, panko, egg, garlic, parmesan, parsley, salt, and pepper. Roll into 1.5-inch balls.'
      },
      {
        step: 2,
        title: 'Brown meatballs',
        text: 'In a wide skillet, heat butter over medium heat. Brown the meatballs on all sides for 6-8 minutes until golden.'
      },
      {
        step: 3,
        title: 'Simmer in sauce',
        text: 'Stir in chicken broth and cream cheese. Lower heat and simmer for 5-7 minutes until the sauce turns creamy and meatballs are cooked through.'
      }
    ]
  },
  {
    id: 'fruity-pancake-orange-blueberry',
    title: 'Fruity Pancake with Orange & Blueberry',
    time: '30 Minutes',
    prepTime: '10 Min',
    cookTime: '20 Min',
    category: 'Sweet',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&auto=format&fit=crop&q=80',
    isFavorite: true,
    author: {
      name: 'Emily Davis',
      date: '3 March 2022',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Fluffy citrus-infused buttermilk pancakes loaded with bursting fresh blueberries and topped with candied orange zest.',
    nutrition: {
      calories: '280 kcal',
      totalFat: '6.0 g',
      protein: '7.5 g',
      carbohydrate: '49.0 g',
      cholesterol: '40.0 mg',
      sodium: '190.0 mg'
    },
    ingredients: {
      main: [
        '2 cups unbleached all-purpose flour',
        '2 tablespoons organic cane sugar',
        '2 teaspoons baking powder',
        '1.5 cups buttermilk',
        '2 eggs',
        '1 cup fresh plump blueberries',
        'Zest of 1 large organic orange'
      ],
      sauce: [
        '1/2 cup fresh orange juice',
        '1/4 cup pure maple syrup',
        '1 tablespoon orange liqueur (optional)'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Mix batter',
        text: 'Whisk dry ingredients in one bowl and wet ingredients with orange zest in another. Gently fold together until just combined.'
      },
      {
        step: 2,
        title: 'Griddle with berries',
        text: 'Ladle batter onto a hot buttered griddle. Drop fresh blueberries directly into the wet batter before flipping.'
      },
      {
        step: 3,
        title: 'Serve with orange syrup',
        text: 'Stack high, garnish with fresh mint and orange wheels, and drizzle warm orange-infused maple syrup.'
      }
    ]
  },
  {
    id: 'easy-one-pot-chicken-rice',
    title: 'The Best Easy One Pot Chicken and Rice',
    time: '30 Minutes',
    prepTime: '10 Min',
    cookTime: '20 Min',
    category: 'Snack',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'John Smith',
      date: '1 March 2022',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Golden spiced chicken thighs braised over fluffy long-grain basmati rice with sweet peas and aromatic herbs in one single pot.',
    nutrition: {
      calories: '390 kcal',
      totalFat: '12.0 g',
      protein: '31.0 g',
      carbohydrate: '38.0 g',
      cholesterol: '70.0 mg',
      sodium: '410.0 mg'
    },
    ingredients: {
      main: [
        '4 boneless, skinless chicken thighs',
        '1.5 cups jasmine or basmati rice, rinsed',
        '2.5 cups chicken bone broth',
        '1 medium yellow onion, diced',
        '1 cup sweet green peas',
        '2 tablespoons olive oil'
      ],
      sauce: [
        '1 teaspoon ground turmeric',
        '1 teaspoon garlic powder',
        '1/2 teaspoon smoked paprika',
        'Salt and freshly cracked black pepper'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Sear chicken',
        text: 'Season chicken thighs with paprika and garlic powder. Sear in a deep Dutch oven until golden brown on both sides, then remove.'
      },
      {
        step: 2,
        title: 'Sauté and simmer',
        text: 'Sauté onions and turmeric. Add rice, stirring to toast grains for 1 minute. Pour in broth and return chicken.'
      },
      {
        step: 3,
        title: 'Steam to perfection',
        text: 'Cover and simmer over low heat for 18 minutes until liquid is absorbed. Fluff rice with a fork and stir in peas.'
      }
    ]
  },
  {
    id: 'creamy-non-dairy-chicken-stew',
    title: 'The Creamiest Creamy Non-Dairy Chicken Stew',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Noodles',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'Sarah Connor',
      date: '28 February 2022',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80'
    },
    description: 'A comforting, rich chicken and vegetable stew made luxuriously creamy using velvety coconut milk and cashew cream.',
    nutrition: {
      calories: '320 kcal',
      totalFat: '14.0 g',
      protein: '25.0 g',
      carbohydrate: '19.0 g',
      cholesterol: '52.0 mg',
      sodium: '310.0 mg'
    },
    ingredients: {
      main: [
        '1 lb chicken breast, cut into bite-sized cubes',
        '2 carrots, sliced into coins',
        '2 stalks celery, chopped',
        '1 cup baby yellow potatoes, halved',
        '1 yellow onion, diced'
      ],
      sauce: [
        '1 can (13.5 oz) full-fat coconut milk',
        '1.5 cups organic vegetable or chicken stock',
        '2 tablespoons cornstarch or arrowroot',
        'Fresh rosemary and thyme'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Sauté aromatics',
        text: 'Sauté onion, celery, and carrots in olive oil until fragrant and tender.'
      },
      {
        step: 2,
        title: 'Cook chicken & potatoes',
        text: 'Add chicken and potatoes. Pour in stock, cover and simmer for 12 minutes.'
      },
      {
        step: 3,
        title: 'Thicken stew',
        text: 'Stir in coconut milk and herbs. Simmer gently until thick, hearty, and aromatic.'
      }
    ]
  },
  {
    id: 'health-japanese-fried-rice',
    title: 'Health Japanese Fried Rice with Asparagus',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Healthy',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1000&auto=format&fit=crop&q=80',
    isFavorite: true,
    author: {
      name: 'John Smith',
      date: '15 March 2022',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
    },
    description: 'A nutritious, flavor-packed Japanese fried rice loaded with crisp green asparagus, diced chicken, organic eggs, and savory shoyu mirin glaze.',
    nutrition: {
      calories: '219.9 kcal',
      totalFat: '10.7 g',
      protein: '7.9 g',
      carbohydrate: '22.3 g',
      cholesterol: '37.4 mg',
      sodium: '120.3 mg'
    },
    ingredients: {
      main: [
        '4 cups cooked jasmine or sushi rice, chilled overnight',
        '2 tablespoons toasted sesame oil or cold-pressed oil',
        '2 boneless chicken breasts or firm tofu, cubed',
        '1 bunch fresh green asparagus, trimmed and sliced',
        '2 large free-range eggs, lightly beaten',
        '1/2 cup sweet corn kernels and green peas'
      ],
      sauce: [
        '3 tablespoons Japanese soy sauce (shoyu)',
        '1 tablespoon mirin (sweet Japanese cooking wine)',
        '1 teaspoon freshly grated ginger root',
        '1 clove garlic, minced',
        '1/2 teaspoon ground white pepper'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Prep the ingredients & wok',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
      },
      {
        step: 2,
        title: 'Sear chicken and asparagus',
        text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=800&auto=format&fit=crop&q=80'
      },
      {
        step: 3,
        title: 'Fold in rice and season',
        text: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
      }
    ]
  },
  {
    id: 'mixed-tropical-fruit-salad',
    title: 'Mixed Tropical Fruit Salad with Superfood Boosts',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '0 Min',
    category: 'Healthy',
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'Emily Davis',
      date: '25 February 2022',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Vibrant bowl of diced kiwi, ripe mango, blueberries, dragonfruit, and chia seeds dressed with fresh lime and passionfruit nectar.',
    nutrition: {
      calories: '160 kcal',
      totalFat: '1.8 g',
      protein: '3.2 g',
      carbohydrate: '36.0 g',
      cholesterol: '0.0 mg',
      sodium: '15.0 mg'
    },
    ingredients: {
      main: [
        '1 ripe mango, diced',
        '2 fresh kiwis, peeled and sliced',
        '1 cup fresh blueberries',
        '1 pink dragonfruit, cubed',
        '2 tablespoons chia seeds'
      ],
      sauce: [
        '2 tablespoons passionfruit pulp',
        '1 tablespoon lime juice',
        '1 tablespoon raw agave nectar'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Chop fruits',
        text: 'Carefully dice all fresh fruits into uniform bite-sized cubes.'
      },
      {
        step: 2,
        title: 'Dress and toss',
        text: 'Whisk passionfruit pulp and lime juice together, then toss gently over fruit.'
      },
      {
        step: 3,
        title: 'Superfood garnish',
        text: 'Sprinkle chia seeds and fresh mint leaves over the top before serving chilled.'
      }
    ]
  },
  {
    id: 'cauliflower-walnut-vegetarian-taco',
    title: 'Cauliflower Walnut Vegetarian Taco Meat',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Eastern',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'Michael Chang',
      date: '22 February 2022',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Spiced minced cauliflower and raw walnuts roasted to savory, crumbly perfection for authentic plant-based tacos.',
    nutrition: {
      calories: '240 kcal',
      totalFat: '16.0 g',
      protein: '6.5 g',
      carbohydrate: '18.0 g',
      cholesterol: '0.0 mg',
      sodium: '280.0 mg'
    },
    ingredients: {
      main: [
        '1 medium head cauliflower, riced',
        '1.5 cups raw walnut halves, finely chopped',
        '8 small warm corn tortillas',
        '1 avocado, sliced',
        'Fresh cilantro and lime wedges'
      ],
      sauce: [
        '2 tablespoons Mexican chili powder',
        '1 tablespoon ground cumin',
        '1 teaspoon smoked paprika',
        '2 tablespoons tamari or soy sauce'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Pulse walnuts and cauliflower',
        text: 'Pulse cauliflower florets and walnuts in a food processor until minced.'
      },
      {
        step: 2,
        title: 'Roast with spices',
        text: 'Spread onto a baking sheet, toss with chili spices and tamari, and roast at 375°F for 20 minutes until browned and crispy.'
      },
      {
        step: 3,
        title: 'Assemble tacos',
        text: 'Spoon into warm corn tortillas and top with sliced avocado and salsa.'
      }
    ]
  },
  {
    id: 'rainbow-chicken-salad',
    title: 'Rainbow Chicken Salad with Almond Honey Mustard Dressing',
    time: '30 Minutes',
    prepTime: '20 Min',
    cookTime: '10 Min',
    category: 'Healthy',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80',
    isFavorite: true,
    author: {
      name: 'John Smith',
      date: '20 February 2022',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Grilled chicken breast with shredded purple cabbage, yellow bell peppers, carrots, edamame, and toasted almonds in honey mustard vinaigrette.',
    nutrition: {
      calories: '295 kcal',
      totalFat: '11.0 g',
      protein: '29.5 g',
      carbohydrate: '16.0 g',
      cholesterol: '65.0 mg',
      sodium: '240.0 mg'
    },
    ingredients: {
      main: [
        '2 grilled chicken breasts, sliced',
        '2 cups shredded purple cabbage',
        '1 yellow bell pepper, julienned',
        '1 cup shredded carrots',
        '1/2 cup shelled edamame',
        '1/3 cup slivered toasted almonds'
      ],
      sauce: [
        '3 tablespoons olive oil',
        '1.5 tablespoons Dijon mustard',
        '1 tablespoon raw honey',
        '1 tablespoon apple cider vinegar'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Grill chicken',
        text: 'Season chicken breast with herbs and grill for 5-6 minutes per side.'
      },
      {
        step: 2,
        title: 'Chop veggies',
        text: 'Shred cabbage, carrots, and peppers into vibrant rainbow colors.'
      },
      {
        step: 3,
        title: 'Toss salad',
        text: 'Drizzle honey mustard dressing, arrange sliced chicken, and top with toasted almonds.'
      }
    ]
  },
  {
    id: 'barbeque-spicy-sandwiches',
    title: 'Barbeque Spicy Sandwiches with Chips',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Snack',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'Michael Chang',
      date: '18 February 2022',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Smoky slow-simmered barbecue shredded pork or jackfruit on toasted artisan rolls with spicy jalapeño slaw and golden kettle chips.',
    nutrition: {
      calories: '410 kcal',
      totalFat: '15.0 g',
      protein: '22.0 g',
      carbohydrate: '46.0 g',
      cholesterol: '50.0 mg',
      sodium: '520.0 mg'
    },
    ingredients: {
      main: [
        '3 cups pulled pork or shredded jackfruit',
        '4 artisan brioche or ciabatta rolls',
        '2 cups shredded coleslaw mix',
        '1 fresh jalapeño, sliced',
        '1 bag crunchy artisan potato chips'
      ],
      sauce: [
        '1 cup smoky Texas-style BBQ sauce',
        '1 tablespoon apple cider vinegar',
        '1 teaspoon chipotle powder'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Warm BBQ filling',
        text: 'Simmer pulled meat in rich smoky BBQ sauce until hot and bubbling.'
      },
      {
        step: 2,
        title: 'Prepare slaw',
        text: 'Toss cabbage slaw with vinegar, jalapeños, and a touch of mayo.'
      },
      {
        step: 3,
        title: 'Serve with chips',
        text: 'Pile high on toasted rolls and serve alongside crisp golden chips.'
      }
    ]
  },
  {
    id: 'firecracker-vegan-lettuce-wraps',
    title: 'Firecracker Vegan Lettuce Wraps - Spicy!',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80',
    isFavorite: false,
    author: {
      name: 'Sarah Connor',
      date: '14 February 2022',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80'
    },
    description: 'Crisp butter lettuce cups filled with spicy glazed crispy tofu, water chestnuts, scallions, and toasted sesame seeds.',
    nutrition: {
      calories: '220 kcal',
      totalFat: '9.0 g',
      protein: '14.0 g',
      carbohydrate: '21.0 g',
      cholesterol: '0.0 mg',
      sodium: '380.0 mg'
    },
    ingredients: {
      main: [
        '1 block (14 oz) extra firm organic tofu, pressed and crumbled',
        '1 head butter lettuce or bibb lettuce, leaves separated',
        '1 can (8 oz) water chestnuts, drained and diced',
        '3 green scallions, sliced'
      ],
      sauce: [
        '3 tablespoons sriracha or chili garlic sauce',
        '2 tablespoons tamari soy sauce',
        '1 tablespoon maple syrup',
        '1 teaspoon sesame oil'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Crisp tofu',
        text: 'Pan-fry crumbled tofu in sesame oil over medium-high heat until golden and crispy.'
      },
      {
        step: 2,
        title: 'Glaze with firecracker sauce',
        text: 'Pour spicy sriracha tamari sauce over tofu, add water chestnuts, and cook for 2 minutes.'
      },
      {
        step: 3,
        title: 'Assemble cups',
        text: 'Spoon into crisp lettuce cups and garnish with sliced scallions and sesame seeds.'
      }
    ]
  },
  {
    id: 'chicken-ramen-soup-egg',
    title: 'Chicken Ramen Soup with Soft-Boiled Egg',
    time: '30 Minutes',
    prepTime: '15 Min',
    cookTime: '15 Min',
    category: 'Japanese',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80',
    isFavorite: true,
    author: {
      name: 'Michael Chang',
      date: '10 February 2022',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80'
    },
    description: 'A comforting bowl of rich Japanese chicken ramen broth with springy noodles, tender chicken chashu, bok choy, and a perfect jammy soft-boiled marinated egg.',
    nutrition: {
      calories: '360 kcal',
      totalFat: '11.5 g',
      protein: '24.0 g',
      carbohydrate: '42.0 g',
      cholesterol: '95.0 mg',
      sodium: '540.0 mg'
    },
    ingredients: {
      main: [
        '2 packs fresh Japanese ramen noodles',
        '4 cups rich chicken stock or dashi',
        '2 cooked chicken breasts or thighs, sliced',
        '2 large soft-boiled eggs, marinated in soy',
        '2 baby bok choy, halved lengthwise',
        '1 sheet nori seaweed, cut into rectangles'
      ],
      sauce: [
        '2 tablespoons white miso paste or shoyu tare',
        '1 tablespoon toasted sesame oil',
        '1 tablespoon grated ginger and garlic',
        '1 teaspoon chili oil (optional)'
      ]
    },
    directions: [
      {
        step: 1,
        title: 'Prepare ramen broth',
        text: 'Whisk miso tare, garlic, ginger, and sesame oil into simmering chicken stock.'
      },
      {
        step: 2,
        title: 'Cook noodles & greens',
        text: 'Boil fresh ramen noodles for 2-3 minutes until al dente. Blanch baby bok choy in the same pot for 1 minute.'
      },
      {
        step: 3,
        title: 'Assemble ramen bowl',
        text: 'Divide noodles into bowls, pour piping hot broth, and arrange chicken slices, halved soft-boiled eggs, bok choy, nori, and scallions.'
      }
    ]
  }
];
