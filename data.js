const DISHES = [
  {
    "name": "Alfalfa Baked Eggs",
    "type": "Buff",
    "effect": "Increases Critical Damage by 7% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Alfalfa",
      "1 Egg",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Barbecue Scallop",
    "type": "Buff",
    "effect": "Increases Critical Damage by 16% for 30 seconds.",
    "station": null,
    "method": null,
    "ingredients": null,
    "recipe": "Purchased as a prepared dish; no cooking recipe is listed."
  },
  {
    "name": "Beef Noodles",
    "type": "Buff",
    "effect": "Increases Defense by 26% for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Meat",
      "1 Flour",
      "1 Soy Sauce"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes, or discovered through cooking experimentation."
  },
  {
    "name": "Beef Tacos",
    "type": "Buff",
    "effect": "Increases Critical Damage by 9% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Meat",
      "1 Flour",
      "1 Egg",
      "1 Sand Leek"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Braised BBQ Ribs",
    "type": "Buff",
    "effect": "Increases Attack Damage by 67 for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Rib Meat",
      "1 Soy Sauce",
      "1 Sugar",
      "1 Five Spice Powder"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Braised Meat",
    "type": "Buff",
    "effect": "Increases Attack Damage by 5% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Meat",
      "1 Potato",
      "1 Sugar",
      "1 Sand Leek"
    ],
    "recipe": "Purchased from Owen through Talk Recipes, or discovered through cooking experimentation."
  },
  {
    "name": "Bread",
    "type": "Buff",
    "effect": "Increases Critical Rate by 6% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Flour",
      "1 Egg",
      "1 Sugar"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes, or discovered through cooking experimentation."
  },
  {
    "name": "Cheese Sandwich",
    "type": "Buff",
    "effect": "Increases Critical Rate by 4% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Flour",
      "1 Yakmel Milk",
      "1 Egg",
      "1 Tomato"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Chestnut Fish-heads",
    "type": "Buff",
    "effect": "Increases Defense by 25% for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Bullhead",
      "1 Chestnut",
      "1 Chili",
      "1 Garlic"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Chestnut Pork",
    "type": "Buff",
    "effect": "Increases Attack Damage by 27% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Chestnut",
      "1 Meat",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Chilly Sandrice Noodles",
    "type": "Buff",
    "effect": "Increases Defense by 24 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Sandrice",
      "1 Flour",
      "1 Soy Sauce",
      "1 Chili"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Curry Beef",
    "type": "Buff",
    "effect": "Increases Defense by 6% for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Meat",
      "1 Potato",
      "1 Curry Powder"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Drool With Joy Noodles",
    "type": "Buff",
    "effect": "Increases Attack Damage by 15% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Flour",
      "1 Meat",
      "1 Rib Meat",
      "1 Alfalfa",
      "1 Seesai Pepper Blend"
    ],
    "recipe": "Discover this recipe for the Mysterious Man's Iron Chef Free Cities mission; Seesai Pepper Blend is available from him during the mission."
  },
  {
    "name": "Farmer's Stew",
    "type": "Buff",
    "effect": "Increases Defense by 11% for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Meat",
      "1 Desert Mushroom",
      "1 Potato",
      "1 Flour",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Beef Noodles",
    "type": "Buff",
    "effect": "Increases Defense by 56 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Meat",
      "1 Flour",
      "1 Soy Sauce",
      "1 Cilantro"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Braised Meat",
    "type": "Buff",
    "effect": "Increases Attack Damage by 12% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Meat",
      "1 Cistanche",
      "1 Sugar",
      "1 Five Spice Powder"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Fish Porridge",
    "type": "Buff",
    "effect": "Increases Attack Damage by 85 for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Crucian Carp",
      "1 Rice",
      "1 Sand Leek",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Hot and Sour Fish",
    "type": "Buff",
    "effect": "Increases Defense by 39 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Wolf Eel",
      "1 Vinegar",
      "1 Chili"
    ],
    "recipe": "Purchased from Owen through Talk Recipes."
  },
  {
    "name": "Fine Pepper Fish",
    "type": "Buff",
    "effect": "Increases Attack Damage by 35% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Desert Mudfish",
      "1 Chili",
      "1 Seesai Pepper",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Sandfish with Secret Sauce",
    "type": "Buff",
    "effect": "Increases Critical Rate by 12% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Crucian Carp",
      "1 Chili",
      "1 Garlic",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Tomato Fish",
    "type": "Buff",
    "effect": "Increases Defense by 85 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Tomato",
      "1 Crucian Carp",
      "1 Egg",
      "1 Sand Leek"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fish Porridge",
    "type": "Buff",
    "effect": "Increases Attack Damage by 31% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Sand Carp",
      "1 Rice",
      "1 Sand Leek",
      "1 Soy Sauce"
    ],
    "recipe": "Purchased from Owen through Talk Recipes, or found in a Treasure chest in Eufaula Desert, within the largest skeleton."
  },
  {
    "name": "Five Spice Steak",
    "type": "Buff",
    "effect": "Increases Critical Damage by 19% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Rib Meat",
      "1 Potato",
      "1 Five Spice Powder",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Hashbrown",
    "type": "Buff",
    "effect": "Increases Critical Damage by 8% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Potato",
      "1 Flour",
      "1 Egg",
      "1 Sand Leek"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Honey Barbecued Pork",
    "type": "Buff",
    "effect": "Increases Critical Damage by 16% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Meat",
      "1 Ant Honey",
      "1 Five Spice Powder",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Hot and Sour Fish",
    "type": "Buff",
    "effect": "Increases Defense by 23 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Sandacuda",
      "1 Vinegar",
      "1 Chili"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Lasagna",
    "type": "Buff",
    "effect": "Increases Critical Rate by 5% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Flour",
      "1 Yakmel Milk",
      "1 Tomato",
      "1 Meat"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Macaroni",
    "type": "Buff",
    "effect": "Increases Defense by 15% for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Flour",
      "1 Tomato",
      "1 Egg"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Marinated Steak",
    "type": "Buff",
    "effect": "Increases Critical Damage by 21% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Rib Meat",
      "1 Sea Salt",
      "1 Five Spice Powder",
      "1 Seesai Pepper"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Meaty Cactus Stew",
    "type": "Buff",
    "effect": "Increases Defense by 7.5% for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Meat",
      "1 Cactus Leaf",
      "1 Garlic",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Melon Mousse",
    "type": "Buff",
    "effect": "Increases Critical Rate by 9% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Cantaloupe",
      "1 Flour",
      "1 Egg"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Mushroom Soup",
    "type": "Buff",
    "effect": "Increases Defense by 27 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Desert Mushroom",
      "1 Sea Salt",
      "1 Sand Leek"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Pepper Fish",
    "type": "Buff",
    "effect": "Increases Attack Damage by 8% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Lungfish",
      "1 Chili",
      "1 Seesai Pepper",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Pizza",
    "type": "Buff",
    "effect": "Increases Critical Rate by 4% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Flour",
      "1 Yakmel Milk",
      "1 Meat",
      "1 Egg"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Roasted Sweet Potato",
    "type": "Buff",
    "effect": "Increases Critical Rate by 4% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Sweet Potato"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sand Roll",
    "type": "Buff",
    "effect": "Restores 48 Endurance over 30 seconds.",
    "station": null,
    "method": null,
    "ingredients": null,
    "recipe": "Bought at the Wandering Y Store during the Day of Memories; no cooking recipe is listed."
  },
  {
    "name": "Sand Tea Beef",
    "type": "Buff",
    "effect": "Increases Attack Damage by 74 for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Meat",
      "1 Tea Leaves",
      "1 Cilantro",
      "1 Five Spice Powder"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sand Tea Noodles",
    "type": "Buff",
    "effect": "Increases Attack Damage by 3% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Flour",
      "1 Sand Leek",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sandberry Egg Soup",
    "type": "Buff",
    "effect": "Increases Attack Damage by 14% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Sandberry",
      "1 Egg",
      "1 Sand Leek"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sandfish with Secret Sauce",
    "type": "Buff",
    "effect": "Increases Critical Rate by 6% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Sand Carp",
      "1 Chili",
      "1 Garlic",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Spicy Bean Paste",
    "type": "Buff",
    "effect": "Increases Defense by 23 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Potato",
      "1 Meat",
      "1 Chili"
    ],
    "recipe": "Found in a Treasure chest in Mt. Rocksand, under the tree. The chest contains the recipe and one dish."
  },
  {
    "name": "Sweet Potato Pie",
    "type": "Buff",
    "effect": "Increases Critical Damage by 5% for 30 seconds.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Sweet Potato",
      "1 Flour",
      "1 Egg"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Tea Egg",
    "type": "Buff",
    "effect": "Increases Attack Damage by 22% for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Egg",
      "1 Tea Leaves",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Tea Porridge",
    "type": "Buff",
    "effect": "Increases Defense by 4.5% for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Tea Leaves",
      "1 Rice"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Tomato and Egg Soup",
    "type": "Buff",
    "effect": "Increases Attack Damage by 17 for 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Tomato",
      "1 Egg",
      "1 Sand Leek"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Tomato Beef Brisket",
    "type": "Buff",
    "effect": "Increases Defense by 4% for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Tomato",
      "1 Meat",
      "1 Sea Salt"
    ],
    "recipe": "Purchased from Owen through Talk Recipes."
  },
  {
    "name": "Tomato Fish",
    "type": "Buff",
    "effect": "Increases Defense by 31 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Tomato",
      "1 Sand Carp",
      "1 Egg",
      "1 Sand Leek"
    ],
    "recipe": "Purchased from Owen through Talk Recipes."
  },
  {
    "name": "Tomato Soup",
    "type": "Buff",
    "effect": "Increases Defense by 18 for 60 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Tomato",
      "1 Garlic",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Alfalfa Salad",
    "type": "Health",
    "effect": "Restores 152 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Alfalfa",
      "1 Sea Salt",
      "1 Chili"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Chopped Pepper Fish Head",
    "type": "Health",
    "effect": "Restores 1040 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Bullhead",
      "1 Flour",
      "1 Garlic",
      "1 Chili"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Churros",
    "type": "Health",
    "effect": "Restores 50 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Flour",
      "1 Sugar"
    ],
    "recipe": "Found in a Treasure chest in Eufaula Desert, in the bushes near a large skeleton."
  },
  {
    "name": "Cilantro Omelet",
    "type": "Health",
    "effect": "Restores 220 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Cilantro",
      "1 Egg",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Cold Cactus",
    "type": "Health",
    "effect": "Restores 203 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Cactus Leaf",
      "1 Garlic",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Egg Custard",
    "type": "Health",
    "effect": "Restores 48 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Egg",
      "1 Sea Salt"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Fine Sandfishsticks",
    "type": "Health",
    "effect": "Restores 6% of max HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Wolf Eel",
      "1 Flour",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Sweet and Sour Sandfish",
    "type": "Health",
    "effect": "Restores 10% of max HP instantly, then 638 HP.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Desert Mudfish",
      "1 Vinegar",
      "1 Ant Honey"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fried Meat with Chili",
    "type": "Health",
    "effect": "Restores 203 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Meat",
      "1 Chili",
      "1 Garlic"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Highwind Fried Rice",
    "type": "Health",
    "effect": "Restores 4% of max HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Rice",
      "1 Potato",
      "1 Egg",
      "1 Soy Sauce"
    ],
    "recipe": "Purchased from Owen through Talk Recipes, or received in a letter from Ma."
  },
  {
    "name": "Honey Avocado",
    "type": "Health",
    "effect": "Restores 368 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Avocado",
      "1 Ant Honey"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Honey Sambo",
    "type": "Health",
    "effect": "Restores 304 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sandberry",
      "1 Cactus Leaf",
      "1 Cantaloupe",
      "1 Ant Honey"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Master Chef Omelet",
    "type": "Health",
    "effect": "Restores 46 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Egg",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Meat Stuffed Mushroom",
    "type": "Health",
    "effect": "Restores 384 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Desert Mushroom",
      "1 Meat",
      "1 Soy Sauce"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes, received from Owen during Bring a Smile, or discovered through cooking experimentation."
  },
  {
    "name": "Melon and Beef",
    "type": "Health",
    "effect": "Restores 8% of max HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Cantaloupe",
      "1 Meat",
      "1 Sugar",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Milk Chestnut",
    "type": "Health",
    "effect": "Restores 152 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Yakmel Milk",
      "1 Chestnut",
      "1 Sugar"
    ],
    "recipe": "Found in a Treasure chest in the Outskirts, under the wooden bridge."
  },
  {
    "name": "Milk Steamed Egg",
    "type": "Health",
    "effect": "Restores 80 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Yakmel Milk",
      "1 Egg"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Mush",
    "type": "Health",
    "effect": "Restores 300 HP instantly.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Sandrice",
      "1 Sea Salt"
    ],
    "recipe": "Received from Burgess during Bring a Smile or discovered through cooking experimentation."
  },
  {
    "name": "Omelet",
    "type": "Health",
    "effect": "Restores 100 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Egg",
      "1 Yakmel Milk",
      "1 Flour"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Rib Gumbo",
    "type": "Health",
    "effect": "Restores 816 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Rib Meat",
      "1 Rice",
      "1 Avocado"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Rice Omelet",
    "type": "Health",
    "effect": "Restores 139 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Egg",
      "1 Rice",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sandberry Sponge Cake",
    "type": "Health",
    "effect": "Restores 80 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sandberry",
      "1 Rice"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sandfishsticks",
    "type": "Health",
    "effect": "Restores 4% of max HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Sandacuda",
      "1 Flour",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sandrice Sushi",
    "type": "Health",
    "effect": "Restores 208 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sandrice",
      "1 Meat",
      "1 Vinegar"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes."
  },
  {
    "name": "Spicy and Sour Potato",
    "type": "Health",
    "effect": "Restores 109 HP instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Potato",
      "1 Vinegar",
      "1 Chili"
    ],
    "recipe": "Purchased from Owen through Talk Recipes."
  },
  {
    "name": "Steamed Sweet Potato",
    "type": "Health",
    "effect": "Restores 32 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sweet Potato"
    ],
    "recipe": "Purchased from Owen through Talk Recipes."
  },
  {
    "name": "Sweet and Sour Sandfish",
    "type": "Health",
    "effect": "Restores 141 HP instantly, then an additional 3% of max HP.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Lungfish",
      "1 Vinegar",
      "1 Sugar"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sweet Potato with Meat",
    "type": "Health",
    "effect": "Restores 272 HP over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sweet Potato",
      "1 Meat",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Bitter Bean Cake",
    "type": "Stamina",
    "effect": "Restores 16 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Bitter Beans",
      "1 Rice",
      "1 Sugar"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Cilantro Meatloaf",
    "type": "Stamina",
    "effect": "Restores 43 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Meat",
      "1 Cilantro",
      "1 Flour",
      "1 Five Spice Powder"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Delicious Avocado",
    "type": "Stamina",
    "effect": "Restores 36 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Avocado",
      "1 Chili",
      "1 Seesai Pepper"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Delicious Mushroom",
    "type": "Stamina",
    "effect": "Restores 22 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Desert Mushroom",
      "1 Garlic",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Elsie's Love Cake",
    "type": "Stamina",
    "effect": "Restores 60 Stamina instantly.",
    "station": "Advanced Cooking Station",
    "method": "Oven",
    "ingredients": [
      "1 Flour",
      "1 Avocado",
      "1 Yakmel Milk",
      "1 Egg"
    ],
    "recipe": "Elsie gives the recipe after her Recipe for Love mission; it cannot be discovered through cooking experimentation."
  },
  {
    "name": "Fine Delicious Avocado",
    "type": "Stamina",
    "effect": "Restores 47 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Avocado",
      "1 Yakmel Milk",
      "1 Garlic",
      "1 Five Spice Powder"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Di Sanxian",
    "type": "Stamina",
    "effect": "Restores 15% of max Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Cistanche",
      "1 Desert Mushroom",
      "1 Alfalfa",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Mushroom Forest Cake",
    "type": "Stamina",
    "effect": "Restores 64 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Desert Mushroom",
      "1 Egg",
      "1 Cistanche"
    ],
    "recipe": "Found in a Treasure chest in Moisture Farm, on the wingtip over the canyon."
  },
  {
    "name": "Fine Sandberry Zongzi",
    "type": "Stamina",
    "effect": "Restores 32 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sandberry",
      "1 Sandrice",
      "1 Meat",
      "1 Ant Honey"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fine Steamed Sandfish",
    "type": "Stamina",
    "effect": "Restores 64 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Crucian Carp",
      "1 Sea Salt",
      "1 Sand Leek"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fried Alfalfa",
    "type": "Stamina",
    "effect": "Restores 20 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Alfalfa",
      "1 Sea Salt",
      "1 Garlic"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Fruit Salad",
    "type": "Stamina",
    "effect": "Restores 33 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Cactus Leaf",
      "1 Sandberry",
      "1 Cantaloupe"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Mapo Tofu",
    "type": "Stamina",
    "effect": "Restores 30 Stamina instantly.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Soybean",
      "1 Seesai Pepper",
      "1 Spicy Bean Paste (ingredient)"
    ],
    "recipe": "Received during Fragrant Memories or discovered through cooking experimentation."
  },
  {
    "name": "Meat Bun",
    "type": "Stamina",
    "effect": "Restores 32 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Meat",
      "1 Flour",
      "1 Sand Leek"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes, or discovered through cooking experimentation."
  },
  {
    "name": "Mushroom Forest Cake",
    "type": "Stamina",
    "effect": "Restores 32 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Desert Mushroom",
      "1 Egg",
      "1 Sugar"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Onion Cake",
    "type": "Stamina",
    "effect": "Restores 12 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Flour",
      "1 Sand Leek",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Roast Rutabaga",
    "type": "Stamina",
    "effect": "Restores 41 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Rutabaga",
      "1 Sea Salt",
      "1 Chili",
      "1 Alfalfa"
    ],
    "recipe": "Obtained during Mission Unpossible."
  },
  {
    "name": "Sandberry Zongzi",
    "type": "Stamina",
    "effect": "Restores 16 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sandberry",
      "1 Rice",
      "1 Sugar"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes, or discovered through cooking experimentation."
  },
  {
    "name": "Sandrice Cake",
    "type": "Stamina",
    "effect": "Restores 16 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sandrice",
      "1 Sugar"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes, obtained during Bring a Smile, or discovered through cooking experimentation."
  },
  {
    "name": "Steak Surprise",
    "type": "Stamina",
    "effect": "Restores 13% of max Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Rib Meat",
      "1 Avocado",
      "1 Chili",
      "1 Seesai Pepper"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Steamed Meat Pie with Salty Eggs",
    "type": "Stamina",
    "effect": "Restores 32 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Meat",
      "1 Rice",
      "1 Soy Sauce"
    ],
    "recipe": "Found in a Treasure chest on the Back Street, hanging from the rock above Golden Goose."
  },
  {
    "name": "Steamed Sandfish",
    "type": "Stamina",
    "effect": "Restores 32 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Steamer",
    "ingredients": [
      "1 Sand Carp",
      "1 Sea Salt",
      "1 Sand Leek"
    ],
    "recipe": "Purchased from Owen through Talk Recipes, or discovered through cooking experimentation."
  },
  {
    "name": "Stewed Eagle Cistanche",
    "type": "Stamina",
    "effect": "Restores 64 Stamina over 30 seconds.",
    "station": "Apprentice Cooking Station or better",
    "method": "Cooking Pot",
    "ingredients": [
      "1 Cistanche",
      "1 Chestnut",
      "1 Meat",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sugar Fried Chestnut",
    "type": "Stamina",
    "effect": "Restores 12 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Chestnut",
      "1 Sugar"
    ],
    "recipe": "Found in a Treasure chest in Moisture Farm area, located under the wing joint. It can also be discovered through cooking experimentation."
  },
  {
    "name": "Sweet and Sour Pork",
    "type": "Stamina",
    "effect": "Restores 18 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Meat",
      "1 Flour",
      "1 Sugar"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sweet and Sour Pork Ribs",
    "type": "Stamina",
    "effect": "Restores 8% of max Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Rib Meat",
      "1 Sugar",
      "1 Vinegar"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Sweet Potato Bake",
    "type": "Stamina",
    "effect": "Restores 9 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Sweet Potato",
      "1 Flour"
    ],
    "recipe": "Purchased from Mabel through Talk Recipes, or discovered through cooking experimentation."
  },
  {
    "name": "Tomato Scrambled Egg",
    "type": "Stamina",
    "effect": "Restores 15 Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Tomato",
      "1 Egg",
      "1 Sea Salt"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  },
  {
    "name": "Veggie Stir-fry",
    "type": "Stamina",
    "effect": "Restores 10% of max Stamina instantly.",
    "station": "Chef's Cooking Station or better",
    "method": "Wok",
    "ingredients": [
      "1 Alfalfa",
      "1 Desert Mushroom",
      "1 Cilantro",
      "1 Soy Sauce"
    ],
    "recipe": "Cooking experimentation at a cooking station."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = DISHES;
}
