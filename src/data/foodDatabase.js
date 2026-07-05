export const FOOD_DATABASE = [
  // ═══════════════════════════════════════════
  // PROTEINS
  // ═══════════════════════════════════════════
  {
    id: "chicken_breast", name: "Chicken Breast (skinless)", category: "Protein",
    defaultServing: 170, servingLabel: "1 breast (170g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 120, protein: 22.5, carbs: 0, fat: 2.6, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 } },
      baked: { label: "Baked", per100g: { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 } },
      fried: { label: "Pan-Fried", per100g: { calories: 195, protein: 29, carbs: 1, fat: 7.5, fiber: 0 } },
    },
  },
  {
    id: "chicken_thigh", name: "Chicken Thigh (skinless)", category: "Protein",
    defaultServing: 130, servingLabel: "1 thigh (130g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 119, protein: 19.5, carbs: 0, fat: 4.3, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 177, protein: 26, carbs: 0, fat: 8, fiber: 0 } },
      baked: { label: "Baked", per100g: { calories: 180, protein: 25.5, carbs: 0, fat: 8.2, fiber: 0 } },
    },
  },
  {
    id: "chicken_thigh_skin", name: "Chicken Thigh (with skin)", category: "Protein",
    defaultServing: 150, servingLabel: "1 thigh (150g)",
    methods: {
      grilled: { label: "Grilled", per100g: { calories: 218, protein: 24, carbs: 0, fat: 13, fiber: 0 } },
      baked: { label: "Baked", per100g: { calories: 220, protein: 23.5, carbs: 0, fat: 13.5, fiber: 0 } },
    },
  },
  {
    id: "chicken_drumstick", name: "Chicken Drumstick", category: "Protein",
    defaultServing: 95, servingLabel: "1 drumstick (95g)",
    methods: {
      baked: { label: "Baked", per100g: { calories: 172, protein: 26, carbs: 0, fat: 7, fiber: 0 } },
      fried: { label: "Fried", per100g: { calories: 225, protein: 24, carbs: 6, fat: 11, fiber: 0 } },
    },
  },
  {
    id: "ground_turkey_93", name: "Ground Turkey (93% lean)", category: "Protein",
    defaultServing: 112, servingLabel: "4 oz (112g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 150, protein: 20, carbs: 0, fat: 7.7, fiber: 0 } },
      browned: { label: "Cooked", per100g: { calories: 190, protein: 27, carbs: 0, fat: 9, fiber: 0 } },
    },
  },
  {
    id: "turkey_breast", name: "Turkey Breast (skinless)", category: "Protein",
    defaultServing: 140, servingLabel: "1 serving (140g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 104, protein: 23.5, carbs: 0, fat: 0.7, fiber: 0 } },
      roasted: { label: "Roasted", per100g: { calories: 135, protein: 30, carbs: 0, fat: 0.7, fiber: 0 } },
    },
  },
  {
    id: "ground_beef_90", name: "Ground Beef (90/10)", category: "Protein",
    defaultServing: 112, servingLabel: "4 oz (112g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 176, protein: 20, carbs: 0, fat: 10, fiber: 0 } },
      browned: { label: "Pan-Cooked", per100g: { calories: 217, protein: 26.5, carbs: 0, fat: 12, fiber: 0 } },
    },
  },
  {
    id: "ground_beef_80", name: "Ground Beef (80/20)", category: "Protein",
    defaultServing: 112, servingLabel: "4 oz (112g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 254, protein: 17, carbs: 0, fat: 20, fiber: 0 } },
      browned: { label: "Pan-Cooked", per100g: { calories: 286, protein: 24.5, carbs: 0, fat: 20.5, fiber: 0 } },
    },
  },
  {
    id: "sirloin_steak", name: "Sirloin Steak", category: "Protein",
    defaultServing: 170, servingLabel: "6 oz steak (170g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 150, protein: 22, carbs: 0, fat: 6.5, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 205, protein: 30, carbs: 0, fat: 9, fiber: 0 } },
    },
  },
  {
    id: "ribeye_steak", name: "Ribeye Steak", category: "Protein",
    defaultServing: 225, servingLabel: "8 oz steak (225g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 225, protein: 18, carbs: 0, fat: 17, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 280, protein: 25, carbs: 0, fat: 19.5, fiber: 0 } },
    },
  },
  {
    id: "flank_steak", name: "Flank Steak", category: "Protein",
    defaultServing: 170, servingLabel: "6 oz (170g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 145, protein: 23, carbs: 0, fat: 5.5, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 192, protein: 29, carbs: 0, fat: 8, fiber: 0 } },
    },
  },
  {
    id: "pork_chop", name: "Pork Chop (boneless)", category: "Protein",
    defaultServing: 140, servingLabel: "1 chop (140g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 143, protein: 21, carbs: 0, fat: 6, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 187, protein: 28, carbs: 0, fat: 8, fiber: 0 } },
      baked: { label: "Baked", per100g: { calories: 190, protein: 27.5, carbs: 0, fat: 8.5, fiber: 0 } },
    },
  },
  {
    id: "pork_tenderloin", name: "Pork Tenderloin", category: "Protein",
    defaultServing: 140, servingLabel: "1 serving (140g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 120, protein: 21, carbs: 0, fat: 3.5, fiber: 0 } },
      roasted: { label: "Roasted", per100g: { calories: 165, protein: 29, carbs: 0, fat: 4.5, fiber: 0 } },
    },
  },
  {
    id: "bacon", name: "Bacon", category: "Protein",
    defaultServing: 28, servingLabel: "2 slices (28g)",
    methods: {
      cooked: { label: "Pan-Fried", per100g: { calories: 541, protein: 37, carbs: 1.4, fat: 42, fiber: 0 } },
    },
  },
  {
    id: "salmon_fillet", name: "Salmon (Atlantic)", category: "Protein",
    defaultServing: 170, servingLabel: "1 fillet (170g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 208, protein: 20, carbs: 0, fat: 13, fiber: 0 } },
      baked: { label: "Baked", per100g: { calories: 206, protein: 28.5, carbs: 0, fat: 9.5, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 210, protein: 29, carbs: 0, fat: 10, fiber: 0 } },
    },
  },
  {
    id: "tuna_steak", name: "Tuna Steak (Ahi)", category: "Protein",
    defaultServing: 140, servingLabel: "1 steak (140g)",
    methods: {
      raw: { label: "Raw/Seared", per100g: { calories: 130, protein: 28.5, carbs: 0, fat: 1.2, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 150, protein: 30, carbs: 0, fat: 2.5, fiber: 0 } },
    },
  },
  {
    id: "tuna_canned", name: "Tuna (canned in water)", category: "Protein",
    defaultServing: 85, servingLabel: "1 can drained (85g)",
    methods: {
      canned: { label: "Canned", per100g: { calories: 86, protein: 19.4, carbs: 0, fat: 0.8, fiber: 0 } },
    },
  },
  {
    id: "tilapia", name: "Tilapia", category: "Protein",
    defaultServing: 115, servingLabel: "1 fillet (115g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 96, protein: 20, carbs: 0, fat: 1.7, fiber: 0 } },
      baked: { label: "Baked", per100g: { calories: 128, protein: 26, carbs: 0, fat: 2.7, fiber: 0 } },
      fried: { label: "Pan-Fried", per100g: { calories: 185, protein: 24, carbs: 5, fat: 7, fiber: 0 } },
    },
  },
  {
    id: "cod", name: "Cod (Atlantic)", category: "Protein",
    defaultServing: 140, servingLabel: "1 fillet (140g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 82, protein: 18, carbs: 0, fat: 0.7, fiber: 0 } },
      baked: { label: "Baked", per100g: { calories: 105, protein: 23, carbs: 0, fat: 1, fiber: 0 } },
    },
  },
  {
    id: "shrimp", name: "Shrimp", category: "Protein",
    defaultServing: 100, servingLabel: "10 large (100g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 85, protein: 20, carbs: 0.2, fat: 0.5, fiber: 0 } },
      boiled: { label: "Boiled/Steamed", per100g: { calories: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0 } },
      grilled: { label: "Grilled", per100g: { calories: 110, protein: 24, carbs: 0, fat: 1.5, fiber: 0 } },
      fried: { label: "Fried", per100g: { calories: 206, protein: 18, carbs: 10, fat: 10.4, fiber: 0 } },
    },
  },
  {
    id: "eggs_whole", name: "Whole Egg (large)", category: "Protein",
    defaultServing: 50, servingLabel: "1 large egg (50g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 143, protein: 12.6, carbs: 0.7, fat: 9.5, fiber: 0 } },
      boiled: { label: "Hard-Boiled", per100g: { calories: 155, protein: 12.6, carbs: 1.1, fat: 10.6, fiber: 0 } },
      scrambled: { label: "Scrambled", per100g: { calories: 149, protein: 10.2, carbs: 1.6, fat: 11, fiber: 0 } },
      fried: { label: "Fried", per100g: { calories: 196, protein: 13.6, carbs: 0.8, fat: 15, fiber: 0 } },
    },
  },
  {
    id: "egg_whites", name: "Egg Whites", category: "Protein",
    defaultServing: 100, servingLabel: "3 large whites (100g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 52, protein: 11, carbs: 0.7, fat: 0.2, fiber: 0 } },
      cooked: { label: "Cooked", per100g: { calories: 52, protein: 11, carbs: 0.7, fat: 0.2, fiber: 0 } },
    },
  },
  {
    id: "tofu_firm", name: "Tofu (firm)", category: "Protein",
    defaultServing: 126, servingLabel: "1/2 block (126g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 76, protein: 8, carbs: 1.9, fat: 4.2, fiber: 0.3 } },
      fried: { label: "Pan-Fried", per100g: { calories: 145, protein: 11.5, carbs: 3, fat: 10, fiber: 0.3 } },
      baked: { label: "Baked", per100g: { calories: 110, protein: 12, carbs: 2, fat: 6, fiber: 0.3 } },
    },
  },
  {
    id: "tempeh", name: "Tempeh", category: "Protein",
    defaultServing: 85, servingLabel: "3 oz (85g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 195, protein: 20, carbs: 7.6, fat: 11, fiber: 0 } },
      fried: { label: "Pan-Fried", per100g: { calories: 225, protein: 21, carbs: 8, fat: 13, fiber: 0 } },
    },
  },
  {
    id: "deli_turkey", name: "Deli Turkey Breast", category: "Protein",
    defaultServing: 56, servingLabel: "2 oz (56g)",
    methods: {
      deli: { label: "Sliced", per100g: { calories: 104, protein: 18, carbs: 3.5, fat: 1.6, fiber: 0 } },
    },
  },
  {
    id: "ground_chicken", name: "Ground Chicken", category: "Protein",
    defaultServing: 112, servingLabel: "4 oz (112g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 143, protein: 17.5, carbs: 0, fat: 8.1, fiber: 0 } },
      browned: { label: "Cooked", per100g: { calories: 189, protein: 25, carbs: 0, fat: 9.5, fiber: 0 } },
    },
  },
  {
    id: "lamb_chop", name: "Lamb Chop", category: "Protein",
    defaultServing: 100, servingLabel: "1 chop (100g)",
    methods: {
      grilled: { label: "Grilled", per100g: { calories: 258, protein: 25.5, carbs: 0, fat: 16.5, fiber: 0 } },
    },
  },
  {
    id: "bison", name: "Ground Bison", category: "Protein",
    defaultServing: 112, servingLabel: "4 oz (112g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 146, protein: 20.2, carbs: 0, fat: 7, fiber: 0 } },
      browned: { label: "Cooked", per100g: { calories: 191, protein: 28, carbs: 0, fat: 8.5, fiber: 0 } },
    },
  },
  {
    id: "cottage_cheese", name: "Cottage Cheese (2%)", category: "Protein",
    defaultServing: 113, servingLabel: "1/2 cup (113g)",
    methods: {
      raw: { label: "As-is", per100g: { calories: 86, protein: 11.8, carbs: 4.3, fat: 2.3, fiber: 0 } },
    },
  },
  {
    id: "greek_yogurt", name: "Greek Yogurt (plain, 0%)", category: "Protein",
    defaultServing: 170, servingLabel: "1 container (170g)",
    methods: {
      raw: { label: "As-is", per100g: { calories: 59, protein: 10, carbs: 3.6, fat: 0.4, fiber: 0 } },
    },
  },
  {
    id: "greek_yogurt_full", name: "Greek Yogurt (full fat)", category: "Protein",
    defaultServing: 170, servingLabel: "1 container (170g)",
    methods: {
      raw: { label: "As-is", per100g: { calories: 97, protein: 9, carbs: 3.9, fat: 5, fiber: 0 } },
    },
  },

  // ═══════════════════════════════════════════
  // CARB SOURCES
  // ═══════════════════════════════════════════
  {
    id: "white_rice", name: "White Rice", category: "Carbs",
    defaultServing: 186, servingLabel: "1 cup cooked (186g)",
    methods: {
      dry: { label: "Dry/Uncooked", per100g: { calories: 360, protein: 6.6, carbs: 80, fat: 0.6, fiber: 1.3 } },
      cooked: { label: "Cooked", per100g: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 } },
    },
  },
  {
    id: "brown_rice", name: "Brown Rice", category: "Carbs",
    defaultServing: 195, servingLabel: "1 cup cooked (195g)",
    methods: {
      dry: { label: "Dry/Uncooked", per100g: { calories: 370, protein: 7.5, carbs: 77, fat: 2.7, fiber: 3.4 } },
      cooked: { label: "Cooked", per100g: { calories: 123, protein: 2.7, carbs: 26, fat: 1, fiber: 1.6 } },
    },
  },
  {
    id: "jasmine_rice", name: "Jasmine Rice", category: "Carbs",
    defaultServing: 186, servingLabel: "1 cup cooked (186g)",
    methods: {
      cooked: { label: "Cooked", per100g: { calories: 129, protein: 2.4, carbs: 28.5, fat: 0.2, fiber: 0.3 } },
    },
  },
  {
    id: "pasta", name: "Pasta (spaghetti)", category: "Carbs",
    defaultServing: 140, servingLabel: "1 cup cooked (140g)",
    methods: {
      dry: { label: "Dry/Uncooked", per100g: { calories: 371, protein: 13, carbs: 75, fat: 1.5, fiber: 3.2 } },
      cooked: { label: "Cooked", per100g: { calories: 158, protein: 5.8, carbs: 31, fat: 0.9, fiber: 1.8 } },
    },
  },
  {
    id: "oats", name: "Oats (rolled)", category: "Carbs",
    defaultServing: 40, servingLabel: "1/2 cup dry (40g)",
    methods: {
      dry: { label: "Dry", per100g: { calories: 379, protein: 13.2, carbs: 67.7, fat: 6.5, fiber: 10.1 } },
      cooked: { label: "Cooked (water)", per100g: { calories: 71, protein: 2.5, carbs: 12, fat: 1.5, fiber: 1.7 } },
    },
  },
  {
    id: "sweet_potato", name: "Sweet Potato", category: "Carbs",
    defaultServing: 150, servingLabel: "1 medium (150g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3 } },
      baked: { label: "Baked", per100g: { calories: 90, protein: 2, carbs: 21, fat: 0.1, fiber: 3.3 } },
      boiled: { label: "Boiled", per100g: { calories: 76, protein: 1.4, carbs: 18, fat: 0.1, fiber: 2.5 } },
    },
  },
  {
    id: "potato", name: "Russet Potato", category: "Carbs",
    defaultServing: 170, servingLabel: "1 medium (170g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 79, protein: 2.1, carbs: 17, fat: 0.1, fiber: 1.3 } },
      baked: { label: "Baked", per100g: { calories: 93, protein: 2.5, carbs: 21, fat: 0.1, fiber: 2.2 } },
      boiled: { label: "Boiled", per100g: { calories: 87, protein: 1.9, carbs: 20, fat: 0.1, fiber: 1.8 } },
      fried: { label: "French Fries", per100g: { calories: 312, protein: 3.4, carbs: 41, fat: 15, fiber: 3.8 } },
    },
  },
  {
    id: "bread_white", name: "White Bread", category: "Carbs",
    defaultServing: 30, servingLabel: "1 slice (30g)",
    methods: {
      raw: { label: "As-is", per100g: { calories: 265, protein: 9, carbs: 49, fat: 3.2, fiber: 2.7 } },
      toasted: { label: "Toasted", per100g: { calories: 293, protein: 10, carbs: 54, fat: 3.7, fiber: 3 } },
    },
  },
  {
    id: "bread_wheat", name: "Whole Wheat Bread", category: "Carbs",
    defaultServing: 32, servingLabel: "1 slice (32g)",
    methods: {
      raw: { label: "As-is", per100g: { calories: 247, protein: 13, carbs: 41, fat: 3.4, fiber: 7 } },
    },
  },
  {
    id: "tortilla_flour", name: "Flour Tortilla (8\")", category: "Carbs",
    defaultServing: 49, servingLabel: "1 tortilla (49g)",
    methods: {
      raw: { label: "As-is", per100g: { calories: 306, protein: 8, carbs: 50, fat: 8, fiber: 2 } },
    },
  },
  {
    id: "quinoa", name: "Quinoa", category: "Carbs",
    defaultServing: 185, servingLabel: "1 cup cooked (185g)",
    methods: {
      dry: { label: "Dry", per100g: { calories: 368, protein: 14, carbs: 64, fat: 6, fiber: 7 } },
      cooked: { label: "Cooked", per100g: { calories: 120, protein: 4.4, carbs: 21, fat: 1.9, fiber: 2.8 } },
    },
  },
  {
    id: "bagel", name: "Bagel (plain)", category: "Carbs",
    defaultServing: 105, servingLabel: "1 bagel (105g)",
    methods: {
      raw: { label: "As-is", per100g: { calories: 275, protein: 10.5, carbs: 53, fat: 1.7, fiber: 2.3 } },
    },
  },
  {
    id: "banana", name: "Banana", category: "Carbs",
    defaultServing: 118, servingLabel: "1 medium (118g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6 } },
    },
  },
  {
    id: "cream_of_rice", name: "Cream of Rice", category: "Carbs",
    defaultServing: 40, servingLabel: "1/4 cup dry (40g)",
    methods: {
      dry: { label: "Dry", per100g: { calories: 370, protein: 6, carbs: 82, fat: 0.5, fiber: 1 } },
      cooked: { label: "Cooked (water)", per100g: { calories: 52, protein: 0.8, carbs: 11.5, fat: 0.1, fiber: 0.1 } },
    },
  },
  {
    id: "couscous", name: "Couscous", category: "Carbs",
    defaultServing: 157, servingLabel: "1 cup cooked (157g)",
    methods: {
      cooked: { label: "Cooked", per100g: { calories: 112, protein: 3.8, carbs: 23, fat: 0.2, fiber: 1.4 } },
    },
  },
  {
    id: "rice_cakes", name: "Rice Cakes", category: "Carbs",
    defaultServing: 9, servingLabel: "1 cake (9g)",
    methods: {
      raw: { label: "As-is", per100g: { calories: 387, protein: 8, carbs: 85, fat: 2.8, fiber: 1.2 } },
    },
  },

  // ═══════════════════════════════════════════
  // FATS & OILS
  // ═══════════════════════════════════════════
  {
    id: "olive_oil", name: "Olive Oil", category: "Fats",
    defaultServing: 14, servingLabel: "1 tbsp (14g)",
    methods: { raw: { label: "As-is", per100g: { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0 } } },
  },
  {
    id: "coconut_oil", name: "Coconut Oil", category: "Fats",
    defaultServing: 14, servingLabel: "1 tbsp (14g)",
    methods: { raw: { label: "As-is", per100g: { calories: 862, protein: 0, carbs: 0, fat: 100, fiber: 0 } } },
  },
  {
    id: "butter", name: "Butter", category: "Fats",
    defaultServing: 14, servingLabel: "1 tbsp (14g)",
    methods: { raw: { label: "As-is", per100g: { calories: 717, protein: 0.9, carbs: 0.1, fat: 81, fiber: 0 } } },
  },
  {
    id: "avocado", name: "Avocado", category: "Fats",
    defaultServing: 150, servingLabel: "1 whole (150g)",
    methods: { raw: { label: "Raw", per100g: { calories: 160, protein: 2, carbs: 8.5, fat: 14.7, fiber: 6.7 } } },
  },
  {
    id: "almonds", name: "Almonds", category: "Fats",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 579, protein: 21, carbs: 22, fat: 50, fiber: 12.5 } },
      roasted: { label: "Dry Roasted", per100g: { calories: 598, protein: 21, carbs: 19, fat: 53, fiber: 11 } },
    },
  },
  {
    id: "peanuts", name: "Peanuts", category: "Fats",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 567, protein: 26, carbs: 16, fat: 49, fiber: 8.5 } },
      roasted: { label: "Dry Roasted", per100g: { calories: 585, protein: 24, carbs: 21, fat: 49, fiber: 8 } },
    },
  },
  {
    id: "walnuts", name: "Walnuts", category: "Fats",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: { raw: { label: "Raw", per100g: { calories: 654, protein: 15, carbs: 14, fat: 65, fiber: 6.7 } } },
  },
  {
    id: "cashews", name: "Cashews", category: "Fats",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 553, protein: 18, carbs: 30, fat: 44, fiber: 3.3 } },
      roasted: { label: "Roasted", per100g: { calories: 574, protein: 15, carbs: 32, fat: 46, fiber: 3 } },
    },
  },
  {
    id: "peanut_butter", name: "Peanut Butter", category: "Fats",
    defaultServing: 32, servingLabel: "2 tbsp (32g)",
    methods: { raw: { label: "As-is", per100g: { calories: 588, protein: 25, carbs: 20, fat: 50, fiber: 6 } } },
  },
  {
    id: "almond_butter", name: "Almond Butter", category: "Fats",
    defaultServing: 32, servingLabel: "2 tbsp (32g)",
    methods: { raw: { label: "As-is", per100g: { calories: 614, protein: 21, carbs: 19, fat: 56, fiber: 10.5 } } },
  },
  {
    id: "chia_seeds", name: "Chia Seeds", category: "Fats",
    defaultServing: 14, servingLabel: "1 tbsp (14g)",
    methods: { raw: { label: "Dry", per100g: { calories: 486, protein: 17, carbs: 42, fat: 31, fiber: 34 } } },
  },
  {
    id: "flax_seeds", name: "Flax Seeds (ground)", category: "Fats",
    defaultServing: 10, servingLabel: "1 tbsp (10g)",
    methods: { raw: { label: "Ground", per100g: { calories: 534, protein: 18, carbs: 29, fat: 42, fiber: 27 } } },
  },
  {
    id: "mixed_nuts", name: "Mixed Nuts", category: "Fats",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: { roasted: { label: "Roasted", per100g: { calories: 607, protein: 20, carbs: 21, fat: 54, fiber: 7 } } },
  },
  {
    id: "dark_chocolate", name: "Dark Chocolate (70-85%)", category: "Fats",
    defaultServing: 30, servingLabel: "1 oz (30g)",
    methods: { raw: { label: "As-is", per100g: { calories: 598, protein: 8, carbs: 46, fat: 43, fiber: 11 } } },
  },
  {
    id: "cream_cheese", name: "Cream Cheese", category: "Fats",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: { raw: { label: "As-is", per100g: { calories: 342, protein: 6, carbs: 4, fat: 34, fiber: 0 } } },
  },

  // ═══════════════════════════════════════════
  // DAIRY & SUPPLEMENTS
  // ═══════════════════════════════════════════
  {
    id: "whole_milk", name: "Whole Milk", category: "Dairy",
    defaultServing: 244, servingLabel: "1 cup (244ml)",
    methods: { raw: { label: "As-is", per100g: { calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0 } } },
  },
  {
    id: "skim_milk", name: "Skim Milk", category: "Dairy",
    defaultServing: 244, servingLabel: "1 cup (244ml)",
    methods: { raw: { label: "As-is", per100g: { calories: 34, protein: 3.4, carbs: 5, fat: 0.1, fiber: 0 } } },
  },
  {
    id: "cheddar_cheese", name: "Cheddar Cheese", category: "Dairy",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: { raw: { label: "As-is", per100g: { calories: 403, protein: 25, carbs: 1.3, fat: 33, fiber: 0 } } },
  },
  {
    id: "mozzarella", name: "Mozzarella (part-skim)", category: "Dairy",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: { raw: { label: "As-is", per100g: { calories: 254, protein: 24, carbs: 2.8, fat: 16, fiber: 0 } } },
  },
  {
    id: "parmesan", name: "Parmesan Cheese", category: "Dairy",
    defaultServing: 10, servingLabel: "1 tbsp grated (10g)",
    methods: { raw: { label: "Grated", per100g: { calories: 431, protein: 38, carbs: 4, fat: 29, fiber: 0 } } },
  },
  {
    id: "whey_protein", name: "Whey Protein Powder", category: "Dairy",
    defaultServing: 31, servingLabel: "1 scoop (31g)",
    methods: { raw: { label: "Powder", per100g: { calories: 387, protein: 77.5, carbs: 10, fat: 3.2, fiber: 0 } } },
  },
  {
    id: "casein_protein", name: "Casein Protein Powder", category: "Dairy",
    defaultServing: 33, servingLabel: "1 scoop (33g)",
    methods: { raw: { label: "Powder", per100g: { calories: 363, protein: 73, carbs: 12, fat: 1.5, fiber: 0 } } },
  },
  {
    id: "mass_gainer", name: "Mass Gainer Shake", category: "Dairy",
    defaultServing: 165, servingLabel: "1 serving (165g)",
    methods: { raw: { label: "Powder", per100g: { calories: 400, protein: 15, carbs: 75, fat: 5, fiber: 3 } } },
  },
  {
    id: "creatine", name: "Creatine Monohydrate", category: "Dairy",
    defaultServing: 5, servingLabel: "1 tsp (5g)",
    methods: { raw: { label: "Powder", per100g: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 } } },
  },

  // ═══════════════════════════════════════════
  // VEGETABLES
  // ═══════════════════════════════════════════
  {
    id: "broccoli", name: "Broccoli", category: "Vegetables",
    defaultServing: 91, servingLabel: "1 cup chopped (91g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6 } },
      steamed: { label: "Steamed", per100g: { calories: 35, protein: 2.4, carbs: 7, fat: 0.4, fiber: 3.3 } },
      sauteed: { label: "Sauteed", per100g: { calories: 65, protein: 2.5, carbs: 7, fat: 3.5, fiber: 2.6 } },
    },
  },
  {
    id: "spinach", name: "Spinach", category: "Vegetables",
    defaultServing: 30, servingLabel: "1 cup raw (30g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2 } },
      steamed: { label: "Steamed", per100g: { calories: 23, protein: 3, carbs: 3.8, fat: 0.3, fiber: 2.4 } },
      sauteed: { label: "Sauteed", per100g: { calories: 56, protein: 3, carbs: 3.8, fat: 3.5, fiber: 2.2 } },
    },
  },
  {
    id: "kale", name: "Kale", category: "Vegetables",
    defaultServing: 67, servingLabel: "1 cup chopped (67g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 49, protein: 4.3, carbs: 9, fat: 0.9, fiber: 3.6 } },
      sauteed: { label: "Sauteed", per100g: { calories: 80, protein: 4, carbs: 9, fat: 3.5, fiber: 3.6 } },
    },
  },
  {
    id: "bell_pepper", name: "Bell Pepper", category: "Vegetables",
    defaultServing: 150, servingLabel: "1 medium (150g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 31, protein: 1, carbs: 6, fat: 0.3, fiber: 2.1 } },
      roasted: { label: "Roasted", per100g: { calories: 35, protein: 1, carbs: 7, fat: 0.3, fiber: 1.8 } },
      sauteed: { label: "Sauteed", per100g: { calories: 55, protein: 1, carbs: 6, fat: 3, fiber: 2.1 } },
    },
  },
  {
    id: "asparagus", name: "Asparagus", category: "Vegetables",
    defaultServing: 134, servingLabel: "1 cup (134g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 20, protein: 2.2, carbs: 3.9, fat: 0.1, fiber: 2.1 } },
      steamed: { label: "Steamed", per100g: { calories: 22, protein: 2.4, carbs: 4, fat: 0.2, fiber: 2 } },
      grilled: { label: "Grilled", per100g: { calories: 35, protein: 2.4, carbs: 4, fat: 1.5, fiber: 2 } },
    },
  },
  {
    id: "green_beans", name: "Green Beans", category: "Vegetables",
    defaultServing: 100, servingLabel: "1 cup (100g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 31, protein: 1.8, carbs: 7, fat: 0.1, fiber: 3.4 } },
      steamed: { label: "Steamed", per100g: { calories: 35, protein: 1.9, carbs: 8, fat: 0.3, fiber: 3.2 } },
      sauteed: { label: "Sauteed", per100g: { calories: 60, protein: 1.8, carbs: 7, fat: 3, fiber: 3.4 } },
    },
  },
  {
    id: "zucchini", name: "Zucchini", category: "Vegetables",
    defaultServing: 124, servingLabel: "1 medium (124g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 17, protein: 1.2, carbs: 3.1, fat: 0.3, fiber: 1 } },
      sauteed: { label: "Sauteed", per100g: { calories: 45, protein: 1.2, carbs: 3.1, fat: 3, fiber: 1 } },
      grilled: { label: "Grilled", per100g: { calories: 30, protein: 1.2, carbs: 3.1, fat: 1.5, fiber: 1 } },
    },
  },
  {
    id: "mushrooms", name: "Mushrooms (white)", category: "Vegetables",
    defaultServing: 70, servingLabel: "1 cup sliced (70g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3, fiber: 1 } },
      sauteed: { label: "Sauteed", per100g: { calories: 55, protein: 3.5, carbs: 3.5, fat: 3, fiber: 1.5 } },
    },
  },
  {
    id: "onion", name: "Onion", category: "Vegetables",
    defaultServing: 110, servingLabel: "1 medium (110g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7 } },
      sauteed: { label: "Sauteed", per100g: { calories: 75, protein: 1.1, carbs: 9.5, fat: 3.5, fiber: 1.5 } },
      caramelized: { label: "Caramelized", per100g: { calories: 95, protein: 1, carbs: 13, fat: 4, fiber: 1.4 } },
    },
  },
  {
    id: "tomato", name: "Tomato", category: "Vegetables",
    defaultServing: 123, servingLabel: "1 medium (123g)",
    methods: { raw: { label: "Raw", per100g: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2 } } },
  },
  {
    id: "cucumber", name: "Cucumber", category: "Vegetables",
    defaultServing: 150, servingLabel: "1/2 large (150g)",
    methods: { raw: { label: "Raw", per100g: { calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5 } } },
  },
  {
    id: "carrots", name: "Carrots", category: "Vegetables",
    defaultServing: 61, servingLabel: "1 medium (61g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 41, protein: 0.9, carbs: 10, fat: 0.2, fiber: 2.8 } },
      steamed: { label: "Steamed", per100g: { calories: 35, protein: 0.8, carbs: 8, fat: 0.2, fiber: 3 } },
    },
  },
  {
    id: "corn", name: "Corn (sweet)", category: "Vegetables",
    defaultServing: 90, servingLabel: "1 ear (90g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 86, protein: 3.3, carbs: 19, fat: 1.2, fiber: 2 } },
      boiled: { label: "Boiled", per100g: { calories: 96, protein: 3.4, carbs: 21, fat: 1.5, fiber: 2.4 } },
    },
  },
  {
    id: "edamame", name: "Edamame", category: "Vegetables",
    defaultServing: 155, servingLabel: "1 cup (155g)",
    methods: { boiled: { label: "Boiled/Steamed", per100g: { calories: 121, protein: 11.9, carbs: 8.9, fat: 5.2, fiber: 5.2 } } },
  },
  {
    id: "cauliflower", name: "Cauliflower", category: "Vegetables",
    defaultServing: 107, servingLabel: "1 cup (107g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2 } },
      steamed: { label: "Steamed", per100g: { calories: 23, protein: 1.8, carbs: 4.1, fat: 0.5, fiber: 2.1 } },
      roasted: { label: "Roasted", per100g: { calories: 50, protein: 2, carbs: 5, fat: 2.5, fiber: 2 } },
    },
  },
  {
    id: "brussels_sprouts", name: "Brussels Sprouts", category: "Vegetables",
    defaultServing: 88, servingLabel: "1 cup (88g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 43, protein: 3.4, carbs: 9, fat: 0.3, fiber: 3.8 } },
      roasted: { label: "Roasted", per100g: { calories: 70, protein: 3.5, carbs: 9, fat: 2.5, fiber: 3.5 } },
    },
  },
  {
    id: "lettuce_romaine", name: "Romaine Lettuce", category: "Vegetables",
    defaultServing: 47, servingLabel: "1 cup shredded (47g)",
    methods: { raw: { label: "Raw", per100g: { calories: 17, protein: 1.2, carbs: 3.3, fat: 0.3, fiber: 2.1 } } },
  },
  {
    id: "cabbage", name: "Cabbage (green)", category: "Vegetables",
    defaultServing: 89, servingLabel: "1 cup shredded (89g)",
    methods: {
      raw: { label: "Raw", per100g: { calories: 25, protein: 1.3, carbs: 6, fat: 0.1, fiber: 2.5 } },
      sauteed: { label: "Sauteed", per100g: { calories: 52, protein: 1.3, carbs: 6, fat: 2.5, fiber: 2 } },
    },
  },
  {
    id: "celery", name: "Celery", category: "Vegetables",
    defaultServing: 40, servingLabel: "1 stalk (40g)",
    methods: { raw: { label: "Raw", per100g: { calories: 14, protein: 0.7, carbs: 3, fat: 0.2, fiber: 1.6 } } },
  },

  // ═══════════════════════════════════════════
  // FRUITS
  // ═══════════════════════════════════════════
  {
    id: "apple", name: "Apple", category: "Fruits",
    defaultServing: 182, servingLabel: "1 medium (182g)",
    methods: { raw: { label: "Raw", per100g: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4 } } },
  },
  {
    id: "blueberries", name: "Blueberries", category: "Fruits",
    defaultServing: 148, servingLabel: "1 cup (148g)",
    methods: { raw: { label: "Raw", per100g: { calories: 57, protein: 0.7, carbs: 14.5, fat: 0.3, fiber: 2.4 } } },
  },
  {
    id: "strawberries", name: "Strawberries", category: "Fruits",
    defaultServing: 152, servingLabel: "1 cup (152g)",
    methods: { raw: { label: "Raw", per100g: { calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, fiber: 2 } } },
  },
  {
    id: "grapes", name: "Grapes", category: "Fruits",
    defaultServing: 92, servingLabel: "1 cup (92g)",
    methods: { raw: { label: "Raw", per100g: { calories: 69, protein: 0.7, carbs: 18, fat: 0.2, fiber: 0.9 } } },
  },
  {
    id: "orange", name: "Orange", category: "Fruits",
    defaultServing: 131, servingLabel: "1 medium (131g)",
    methods: { raw: { label: "Raw", per100g: { calories: 47, protein: 0.9, carbs: 12, fat: 0.1, fiber: 2.4 } } },
  },
  {
    id: "mango", name: "Mango", category: "Fruits",
    defaultServing: 165, servingLabel: "1 cup diced (165g)",
    methods: { raw: { label: "Raw", per100g: { calories: 60, protein: 0.8, carbs: 15, fat: 0.4, fiber: 1.6 } } },
  },
  {
    id: "pineapple", name: "Pineapple", category: "Fruits",
    defaultServing: 165, servingLabel: "1 cup chunks (165g)",
    methods: { raw: { label: "Raw", per100g: { calories: 50, protein: 0.5, carbs: 13, fat: 0.1, fiber: 1.4 } } },
  },
  {
    id: "watermelon", name: "Watermelon", category: "Fruits",
    defaultServing: 286, servingLabel: "2 cups diced (286g)",
    methods: { raw: { label: "Raw", per100g: { calories: 30, protein: 0.6, carbs: 7.6, fat: 0.2, fiber: 0.4 } } },
  },
  {
    id: "dates", name: "Dates (Medjool)", category: "Fruits",
    defaultServing: 24, servingLabel: "1 date (24g)",
    methods: { raw: { label: "Dried", per100g: { calories: 277, protein: 1.8, carbs: 75, fat: 0.2, fiber: 6.7 } } },
  },
  {
    id: "raisins", name: "Raisins", category: "Fruits",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: { raw: { label: "Dried", per100g: { calories: 299, protein: 3.1, carbs: 79, fat: 0.5, fiber: 3.7 } } },
  },

  // ═══════════════════════════════════════════
  // LEGUMES
  // ═══════════════════════════════════════════
  {
    id: "black_beans", name: "Black Beans", category: "Legumes",
    defaultServing: 172, servingLabel: "1 cup cooked (172g)",
    methods: { canned: { label: "Canned/Cooked", per100g: { calories: 132, protein: 8.9, carbs: 24, fat: 0.5, fiber: 8.7 } } },
  },
  {
    id: "chickpeas", name: "Chickpeas", category: "Legumes",
    defaultServing: 164, servingLabel: "1 cup cooked (164g)",
    methods: { canned: { label: "Canned/Cooked", per100g: { calories: 164, protein: 8.9, carbs: 27, fat: 2.6, fiber: 7.6 } } },
  },
  {
    id: "lentils", name: "Lentils", category: "Legumes",
    defaultServing: 198, servingLabel: "1 cup cooked (198g)",
    methods: { cooked: { label: "Cooked", per100g: { calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9 } } },
  },
  {
    id: "kidney_beans", name: "Kidney Beans", category: "Legumes",
    defaultServing: 177, servingLabel: "1 cup cooked (177g)",
    methods: { canned: { label: "Canned/Cooked", per100g: { calories: 127, protein: 8.7, carbs: 22.8, fat: 0.5, fiber: 6.4 } } },
  },

  // ═══════════════════════════════════════════
  // PREPARED FOODS
  // ═══════════════════════════════════════════
  {
    id: "protein_bar", name: "Protein Bar (avg)", category: "Prepared",
    defaultServing: 60, servingLabel: "1 bar (60g)",
    methods: { raw: { label: "As-is", per100g: { calories: 367, protein: 33, carbs: 38, fat: 12, fiber: 5 } } },
  },
  {
    id: "granola_bar", name: "Granola Bar", category: "Prepared",
    defaultServing: 35, servingLabel: "1 bar (35g)",
    methods: { raw: { label: "As-is", per100g: { calories: 471, protein: 6, carbs: 66, fat: 20, fiber: 3.5 } } },
  },
  {
    id: "trail_mix", name: "Trail Mix", category: "Prepared",
    defaultServing: 40, servingLabel: "1/4 cup (40g)",
    methods: { raw: { label: "As-is", per100g: { calories: 462, protein: 13, carbs: 45, fat: 29, fiber: 4 } } },
  },
  {
    id: "pizza_cheese", name: "Pizza (cheese, thin crust)", category: "Prepared",
    defaultServing: 107, servingLabel: "1 slice (107g)",
    methods: { raw: { label: "As-is", per100g: { calories: 266, protein: 11, carbs: 33, fat: 10, fiber: 2 } } },
  },
  {
    id: "burrito_chicken", name: "Chicken Burrito", category: "Prepared",
    defaultServing: 300, servingLabel: "1 burrito (300g)",
    methods: { raw: { label: "As-is", per100g: { calories: 173, protein: 10, carbs: 20, fat: 6, fiber: 2 } } },
  },
  {
    id: "sushi_california", name: "California Roll", category: "Prepared",
    defaultServing: 180, servingLabel: "6 pieces (180g)",
    methods: { raw: { label: "As-is", per100g: { calories: 150, protein: 5.5, carbs: 22, fat: 4.5, fiber: 1 } } },
  },
  {
    id: "oatmeal_packet", name: "Instant Oatmeal (flavored)", category: "Prepared",
    defaultServing: 43, servingLabel: "1 packet (43g)",
    methods: { raw: { label: "Dry", per100g: { calories: 395, protein: 8, carbs: 73, fat: 7.5, fiber: 6.5 } } },
  },
  {
    id: "granola", name: "Granola", category: "Prepared",
    defaultServing: 55, servingLabel: "1/2 cup (55g)",
    methods: { raw: { label: "As-is", per100g: { calories: 471, protein: 10, carbs: 64, fat: 20, fiber: 5.5 } } },
  },
  {
    id: "hummus", name: "Hummus", category: "Prepared",
    defaultServing: 30, servingLabel: "2 tbsp (30g)",
    methods: { raw: { label: "As-is", per100g: { calories: 166, protein: 8, carbs: 14, fat: 10, fiber: 6 } } },
  },
  {
    id: "guacamole", name: "Guacamole", category: "Prepared",
    defaultServing: 30, servingLabel: "2 tbsp (30g)",
    methods: { raw: { label: "As-is", per100g: { calories: 150, protein: 2, carbs: 8, fat: 13, fiber: 5 } } },
  },
  {
    id: "chicken_nuggets", name: "Chicken Nuggets", category: "Prepared",
    defaultServing: 90, servingLabel: "5 pieces (90g)",
    methods: {
      fried: { label: "Fried", per100g: { calories: 296, protein: 15, carbs: 18, fat: 18, fiber: 1 } },
      baked: { label: "Baked", per100g: { calories: 245, protein: 16, carbs: 16, fat: 13, fiber: 1 } },
    },
  },
  {
    id: "beef_jerky", name: "Beef Jerky", category: "Prepared",
    defaultServing: 28, servingLabel: "1 oz (28g)",
    methods: { raw: { label: "As-is", per100g: { calories: 325, protein: 52, carbs: 11, fat: 8, fiber: 0 } } },
  },

  // ═══════════════════════════════════════════
  // BEVERAGES
  // ═══════════════════════════════════════════
  {
    id: "orange_juice", name: "Orange Juice", category: "Beverages",
    defaultServing: 248, servingLabel: "1 cup (248ml)",
    methods: { raw: { label: "As-is", per100g: { calories: 45, protein: 0.7, carbs: 10.4, fat: 0.2, fiber: 0.2 } } },
  },
  {
    id: "protein_shake", name: "Protein Shake (premade)", category: "Beverages",
    defaultServing: 330, servingLabel: "1 bottle (330ml)",
    methods: { raw: { label: "As-is", per100g: { calories: 67, protein: 9, carbs: 4.5, fat: 1.5, fiber: 0.3 } } },
  },
  {
    id: "coconut_water", name: "Coconut Water", category: "Beverages",
    defaultServing: 240, servingLabel: "1 cup (240ml)",
    methods: { raw: { label: "As-is", per100g: { calories: 19, protein: 0.7, carbs: 3.7, fat: 0.2, fiber: 1.1 } } },
  },
  {
    id: "almond_milk", name: "Almond Milk (unsweetened)", category: "Beverages",
    defaultServing: 240, servingLabel: "1 cup (240ml)",
    methods: { raw: { label: "As-is", per100g: { calories: 13, protein: 0.4, carbs: 0.3, fat: 1.1, fiber: 0.2 } } },
  },
  {
    id: "oat_milk", name: "Oat Milk", category: "Beverages",
    defaultServing: 240, servingLabel: "1 cup (240ml)",
    methods: { raw: { label: "As-is", per100g: { calories: 50, protein: 1, carbs: 7, fat: 1.5, fiber: 0.8 } } },
  },
  {
    id: "chocolate_milk", name: "Chocolate Milk (whole)", category: "Beverages",
    defaultServing: 240, servingLabel: "1 cup (240ml)",
    methods: { raw: { label: "As-is", per100g: { calories: 83, protein: 3.2, carbs: 12, fat: 2.3, fiber: 0.5 } } },
  },

  // ═══════════════════════════════════════════
  // CONDIMENTS & SAUCES
  // ═══════════════════════════════════════════
  {
    id: "honey", name: "Honey", category: "Condiments",
    defaultServing: 21, servingLabel: "1 tbsp (21g)",
    methods: { raw: { label: "As-is", per100g: { calories: 304, protein: 0.3, carbs: 82, fat: 0, fiber: 0.2 } } },
  },
  {
    id: "maple_syrup", name: "Maple Syrup", category: "Condiments",
    defaultServing: 20, servingLabel: "1 tbsp (20g)",
    methods: { raw: { label: "As-is", per100g: { calories: 260, protein: 0, carbs: 67, fat: 0.1, fiber: 0 } } },
  },
  {
    id: "soy_sauce", name: "Soy Sauce", category: "Condiments",
    defaultServing: 15, servingLabel: "1 tbsp (15g)",
    methods: { raw: { label: "As-is", per100g: { calories: 53, protein: 8.1, carbs: 4.9, fat: 0.6, fiber: 0.8 } } },
  },
  {
    id: "bbq_sauce", name: "BBQ Sauce", category: "Condiments",
    defaultServing: 33, servingLabel: "2 tbsp (33g)",
    methods: { raw: { label: "As-is", per100g: { calories: 172, protein: 0.8, carbs: 41, fat: 0.6, fiber: 0.5 } } },
  },
  {
    id: "ketchup", name: "Ketchup", category: "Condiments",
    defaultServing: 17, servingLabel: "1 tbsp (17g)",
    methods: { raw: { label: "As-is", per100g: { calories: 112, protein: 1.7, carbs: 26, fat: 0.3, fiber: 0.3 } } },
  },
  {
    id: "mayo", name: "Mayonnaise", category: "Condiments",
    defaultServing: 15, servingLabel: "1 tbsp (15g)",
    methods: { raw: { label: "As-is", per100g: { calories: 680, protein: 1, carbs: 0.6, fat: 75, fiber: 0 } } },
  },
  {
    id: "ranch_dressing", name: "Ranch Dressing", category: "Condiments",
    defaultServing: 30, servingLabel: "2 tbsp (30g)",
    methods: { raw: { label: "As-is", per100g: { calories: 448, protein: 1, carbs: 5, fat: 47, fiber: 0 } } },
  },
];

export const FOOD_CATEGORIES = [
  'All', 'Protein', 'Carbs', 'Fats', 'Dairy', 'Vegetables', 'Fruits',
  'Legumes', 'Prepared', 'Beverages', 'Condiments',
];
