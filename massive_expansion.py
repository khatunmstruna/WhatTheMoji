import json
import os
import random

db_file = 'custom_emojis.json'

if os.path.exists(db_file):
    with open(db_file, 'r', encoding='utf-8') as f:
        emojis = json.load(f)
else:
    print("Database not found!")
    exit()

# Large list of new emojis with metadata
# Format: (unicode, name, category, explanation, usage, example)
new_emojis_metadata = [
    # --- CLOTHING & ACCESSORIES (Objects/Fashion) ---
    ("👔", "Necktie", "Objects", "A formal necktie worn with a suit or dress shirt.", "Business, formal events, professionalism", "“Dress for the interview 👔”; “Looking sharp 👔”"),
    ("👕", "T-Shirt", "Objects", "Classic short-sleeved t-shirt.", "Casual wear, everyday life, summer clothing", "“New favorite shirt 👕”; “Casual Friday 👕”"),
    ("👖", "Jeans", "Objects", "Denim trousers or jeans.", "Casual clothing, fashion, shopping", "“Found the perfect pair 👖”; “Denim day 👖”"),
    ("🧣", "Scarf", "Objects", "Winter scarf for warmth.", "Cold weather, winter fashion, cozy vibes", "“Wrap up warm 🧣”; “Snowy walk 🧣”"),
    ("🧤", "Gloves", "Objects", "Pair of winter gloves.", "Winter, cold hands, skiing, protection", "“Don’t forget your gloves 🧤”; “Cold hands 🧤”"),
    ("🧥", "Coat", "Objects", "Heavy winter coat or jacket.", "Winter, staying warm, outdoor fashion", "“New winter coat 🧥”; “Stay warm out there 🧥”"),
    ("🧦", "Socks", "Objects", "Comfortable pair of socks.", "Clothing, cozy feet, laundry", "“New fuzzy socks 🧦”; “Drying laundry 🧦”"),
    ("👗", "Dress", "Objects", "One-piece dress for women.", "Formal events, fashion, summer wear", "“Beautiful dress 👗”; “Wedding outfit 👗”"),
    ("👘", "Kimono", "Objects", "Traditional Japanese garment.", "Culture, Japanese tradition, formal dress", "“Beautiful kimono 👘”; “Japanese culture 👘”"),
    ("🥻", "Sari", "Objects", "Traditional South Asian garment.", "Indian culture, formal wear, elegance", "“Draping a sari 🥻”; “Wedding celebration 🥻”"),
    ("👙", "Bikini", "Objects", "Two-piece swimsuit.", "Beach, swimming, summer vacation", "“Ready for the pool 👙”; “Beach day 👙”"),
    ("👚", "Women's Clothing", "Objects", "A blouse or top for women.", "Fashion, shopping, clothing", "“New blouse 👚”; “Shopping trip 👚”"),
    ("👛", "Purse", "Objects", "A small coin purse or wallet.", "Money, shopping, accessories", "“Got my purse 👛”; “Shopping spree 👛”"),
    ("👜", "Handbag", "Objects", "A stylish handbag or purse.", "Fashion, accessories, work", "“Fancy handbag 👜”; “Ready to go 👜”"),
    ("👝", "Clutch Bag", "Objects", "A small pouch or clutch bag.", "Formal events, evening wear, fashion", "“Evening clutch 👝”; “Party ready 👝”"),
    ("🎒", "Backpack", "Objects", "School or travel backpack.", "School, hiking, travel, everyday carry", "“School starts tomorrow 🎒”; “Packing for the trip 🎒”"),
    ("👞", "Man's Shoe", "Objects", "Formal leather shoe.", "Business, weddings, dressy occasions", "“New dress shoes 👞”; “Formal look 👞”"),
    ("👟", "Running Shoe", "Objects", "Athletic sneaker or runner.", "Exercise, sports, casual wear", "“Time for a run 👟”; “Comfy shoes 👟”"),
    ("🥾", "Hiking Boot", "Objects", "Sturdy boot for hiking.", "Outdoors, adventure, trekking", "“Hitting the trails 🥾”; “New hiking boots 🥾”"),
    ("👠", "High-Heeled Shoe", "Objects", "Fashionable high-heel shoe.", "Formal events, fashion, night out", "“Party shoes 👠”; “Elegant heels 👠”"),
    ("👡", "Woman's Sandal", "Objects", "Summer sandal for women.", "Beach, warm weather, casual summer", "“Beach sandals 👡”; “Summer vibes 👡”"),
    ("👢", "Woman's Boot", "Objects", "Stylish boot for women.", "Autumn fashion, winter wear, style", "“Boot season 👢”; “New boots 👢”"),
    ("👑", "Crown", "Objects", "Royal crown with jewels.", "Royalty, winning, being a 'king/queen'", "“Queen of the world 👑”; “Victory 👑”"),
    ("👒", "Woman's Hat", "Objects", "Wide-brimmed sun hat.", "Beach, summer, protection from sun", "“Sunny day hat 👒”; “Summer fashion 👒”"),
    ("🎩", "Top Hat", "Objects", "Formal top hat.", "Magic, weddings, high class, formal", "“Magic trick 🎩”; “Formal event 🎩”"),
    ("🎓", "Graduation Cap", "Objects", "Mortarboard graduation cap.", "Education, finishing school, achievement", "“Class of 2024 🎓”; “Finally graduated 🎓”"),
    ("🧢", "Billed Cap", "Objects", "Casual baseball cap.", "Sun protection, sports, casual look", "“Favorite team cap 🧢”; “Sunny day 🧢”"),

    # --- WEATHER & NATURE (Travel/Animals) ---
    ("🌑", "New Moon", "Travel", "The first phase of the lunar cycle.", "Moon phases, astronomy, night sky", "“New moon tonight 🌑”; “Eclipse 🌑”"),
    ("🌓", "First Quarter Moon", "Travel", "Moon showing half its surface.", "Moon phases, night sky, time passing", "“First quarter 🌓”; “Sky watching 🌓”"),
    ("🌕", "Full Moon", "Travel", "A completely illuminated moon.", "Spooky vibes, night beauty, lunar calendar", "“Full moon party 🌕”; “Beautiful sky 🌕”"),
    ("🌗", "Last Quarter Moon", "Travel", "The final half-moon of the cycle.", "Night sky, moon phases", "“Last quarter 🌗”; “Late night 🌗”"),
    ("🌙", "Crescent Moon", "Travel", "A thin sliver of the moon.", "Dreamy vibes, night, bedtime", "“Goodnight 🌙”; “Sweet dreams 🌙”"),
    ("🌚", "New Moon Face", "Travel", "Personified dark moon face.", "Sassy, sneaky, or night vibes", "“I see you 🌚”; “Sneaky 🌚”"),
    ("🌝", "Full Moon Face", "Travel", "Personified bright moon face.", "Happy night, kindness, glow", "“Bright moon 🌝”; “Glowing 🌝”"),
    ("🌞", "Sun with Face", "Travel", "Personified bright sun.", "Happiness, sunny weather, summer", "“Hello sunshine 🌞”; “Summer joy 🌞”"),
    ("🪐", "Ringed Planet", "Travel", "A planet with rings like Saturn.", "Space, science, outer world", "“Cosmic journey 🪐”; “Exploring space 🪐”"),
    ("🌟", "Glowing Star", "Symbols", "A bright, sparkling star.", "Excellence, beauty, magic", "“You’re a star 🌟”; “Magic night 🌟”"),
    ("🌠", "Shooting Star", "Symbols", "A falling star in the sky.", "Wishes, luck, rare moments", "“Make a wish 🌠”; “Caught a falling star 🌠”"),
    ("🌌", "Milky Way", "Travel", "The galaxy in the night sky.", "Space, infinite beauty, night", "“Stunning galaxy 🌌”; “Infinite space 🌌”"),
    ("☁️", "Cloud", "Travel", "A simple white cloud.", "Weather, sky, feeling 'cloudy'", "“Overcast today ☁️”; “Sky watching ☁️”"),
    ("⛅", "Sun Behind Cloud", "Travel", "Sun partially hidden by clouds.", "Partly sunny weather, mild day", "“A bit of sun ⛅”; “Nice day ⛅”"),
    ("⛈️", "Cloud with Lightning and Rain", "Travel", "Stormy weather with both rain and bolts.", "Severe weather, rain, fear", "“Heavy storm ⛈️”; “Scary night ⛈️”"),
    ("🌤️", "Sun Behind Small Cloud", "Travel", "Mostly sunny weather.", "Good weather, outdoor plans", "“Perfect day 🌤️”; “Enjoying the sun 🌤️”"),
    ("🌥️", "Sun Behind Large Cloud", "Travel", "Mostly cloudy weather.", "Dark sky, potentially rain", "“Cloudy afternoon 🌥️”; “Stay inside 🌥️”"),
    ("🌦️", "Sun Behind Rain Cloud", "Travel", "Rain while the sun is out.", "Sunshowers, rainbows, odd weather", "“Sunshower! 🌦️”; “Magical rain 🌦️”"),
    ("🌧️", "Cloud with Rain", "Travel", "Consistent rainy weather.", "Rainy days, sad vibes, plants growing", "“Rainy morning 🌧️”; “Bring an umbrella 🌧️”"),
    ("🌨️", "Cloud with Snow", "Travel", "Snowy weather conditions.", "Winter, cold, snow fun", "“It’s snowing! 🌨️”; “Winter wonderland 🌨️”"),
    ("🌩️", "Cloud with Lightning", "Travel", "Thunderstorm without visible rain.", "Power, danger, storm alert", "“Lightning strike 🌩️”; “Powerful storm 🌩️”"),
    ("🌪️", "Tornado", "Travel", "A powerful swirling tornado.", "Destruction, danger, high wind", "“Tornado warning 🌪️”; “High winds 🌪️”"),
    ("🌫️", "Fog", "Travel", "Low lying clouds or mist.", "Low visibility, mystery, cold morning", "“Foggy drive 🌫️”; “Mysterious vibes 🌫️”"),
    ("🌬️", "Wind Face", "Travel", "Personified wind blowing.", "Breezy day, cold wind, travel", "“Breezy out there 🌬️”; “Winter wind 🌬️”"),
    ("🌈", "Rainbow", "Symbols", "Colorful arc in the sky.", "Hope, luck, diversity, pride", "“After the storm 🌈”; “Beautiful colors 🌈”"),
    ("⚡", "High Voltage", "Symbols", "Fast lightning bolt.", "Energy, speed, shock", "“Fast as lightning ⚡”; “Electric energy ⚡”"),
    ("❄️", "Snowflake", "Symbols", "Unique crystal of ice.", "Cold, winter, uniqueness", "“Stay cool ❄️”; “Snowy day ❄️”"),
    ("🔥", "Fire", "Symbols", "Hot burning flame.", "Heat, passion, 'lit', danger", "“On fire! 🔥”; “Stay warm 🔥”"),
    ("💧", "Droplet", "Symbols", "Single drop of water.", "Water, sweat, thirst", "“Stay hydrated 💧”; “A drop of rain 💧”"),
    ("🌊", "Water Wave", "Travel", "Powerful ocean wave.", "Ocean, surfing, nature's power", "“Catch a wave 🌊”; “Powerful sea 🌊”"),

    # --- MORE FOOD & DRINK (Food) ---
    ("🥞", "Pancakes", "Food", "Fluffy stack of pancakes.", "Breakfast, weekend brunch, syrup", "“Pancake Saturday 🥞”; “Extra syrup 🥞”"),
    (" waffle", "Waffle", "Food", "Criss-cross patterned waffle.", "Breakfast, dessert, brunch", "“Belgian waffles 🧇”; “Yum! 🧇”"),
    ("🥓", "Bacon", "Food", "Strips of fried bacon.", "Breakfast, savory food, salty", "“Crispy bacon 🥓”; “Morning fuel 🥓”"),
    ("🌭", "Hot Dog", "Food", "Sausage in a bun.", "Fast food, baseball games, BBQ", "“Grab a hot dog 🌭”; “Game day food 🌭”"),
    ("🍔", "Hamburger", "Food", "Juicy burger with toppings.", "Fast food, dinner, grilling", "“Craving a burger 🍔”; “BBQ time 🍔”"),
    ("🍟", "French Fries", "Food", "Salty potato fries.", "Snacks, fast food side, potato", "“Extra fries 🍟”; “Salty snack 🍟”"),
    ("🍕", "Pizza", "Food", "Slice of pepperoni pizza.", "Party food, Italian cuisine, dinner", "“Pizza night 🍕”; “Cheese pizza 🍕”"),
    ("🥪", "Sandwich", "Food", "Deli-style sandwich.", "Lunch, quick bite, picnic", "“Lunch break 🥪”; “Picnic time 🥪”"),
    ("🌮", "Taco", "Food", "Traditional Mexican taco.", "Mexican food, Taco Tuesday, dinner", "“Taco Tuesday 🌮”; “Extra salsa 🌮”"),
    ("🌯", "Burrito", "Food", "Large wrapped burrito.", "Mexican food, big meal, comfort", "“Huge burrito 🌯”; “Lunch to go 🌯”"),
    ("🥘", "Shallow Pan of Food", "Food", "Cooked meal in a pan.", "Cooking, dinner, home-made", "“Home-cooked meal 🥘”; “What’s for dinner? 🥘”"),
    ("🍲", "Pot of Food", "Food", "Steaming pot of soup or stew.", "Cozy dinner, soup, winter food", "“Hearty stew 🍲”; “Cozy night 🍲”"),
    ("🥗", "Green Salad", "Food", "Healthy bowl of greens.", "Health, diet, lunch", "“Healthy lunch 🥗”; “Eat your greens 🥗”"),
    ("🍿", "Popcorn", "Food", "Butter-flavored popcorn.", "Movies, snacks, cinema", "“Movie night 🍿”; “Fresh popcorn 🍿”"),
    ("🍛", "Curry Rice", "Food", "Hot plate of curry and rice.", "Dinner, Asian cuisine, spices", "“Spicy curry 🍛”; “Comfort food 🍛”"),
    ("🍱", "Bento Box", "Food", "Japanese tray of food.", "Lunch, Japanese cuisine, variety", "“Bento for lunch 🍱”; “Healthy variety 🍱”"),
    ("🥟", "Dumpling", "Food", "Small dough packet with filling.", "Asian snacks, dim sum, appetizers", "“Gyoza time 🥟”; “Handmade dumplings 🥟”"),
    ("🥨", "Pretzel", "Food", "Twisted salty pretzel.", "Snacks, bars, travel", "“Oktoberfest 🥨”; “Salty snack 🥨”"),
    ("🥯", "Bagel", "Food", "Breakfast bread with a hole.", "Morning meal, coffee, carbs", "“Bagel and coffee 🥯”; “New York bagel 🥯”"),
    ("🥑", "Avocado", "Food", "Sliced healthy green fruit.", "Brunch, healthy, avocado toast", "“Guacamole 🥑”; “Healthy fats 🥑”"),
    ("🥐", "Croissant", "Food", "Buttery flaky pastry.", "Breakfast, French style, bakery", "“Fresh croissant 🥐”; “Bakery trip 🥐”"),
    ("🥖", "Baguette", "Food", "Long French bread loaf.", "Bakery, sandwiches, dinner", "“Fresh baguette 🥖”; “Bread lover 🥖”"),
    ("🧀", "Cheese Wedge", "Food", "Triangle slice of cheese.", "Snacks, topping, pizza", "“Cheese lover 🧀”; “Add extra cheese 🧀”"),
    ("🥩", "Cut of Meat", "Food", "Raw or cooked steak.", "Dinner, BBQ, protein", "“Steak dinner 🥩”; “Grilling tonight 🥩”"),
    ("🍖", "Meat on Bone", "Food", "Classic cartoon style meat.", "Hunger, BBQ, caveman style", "“Hungry! 🍖”; “Feast time 🍖”"),
    ("🍗", "Poultry Leg", "Food", "Fried or roasted chicken leg.", "Dinner, snacks, fast food", "“Fried chicken 🍗”; “Roast dinner 🍗”"),
    ("🥧", "Pie", "Food", "Freshly baked pie.", "Dessert, holiday, baking", "“Apple pie 🥧”; “Freshly baked 🥧”"),
    ("🥮", "Moon Cake", "Food", "Traditional Chinese pastry.", "Culture, Mid-Autumn festival, sweet", "“Harvest moon 🥮”; “Sweet treat 🥮”"),
    ("🥡", "Takeout Box", "Food", "Chinese style takeout box.", "Quick dinner, delivery, leftover", "“Order takeout 🥡”; “Chinese food night 🥡”"),
    ("🥣", "Bowl with Spoon", "Food", "Bowl for soup, cereal, or snacks.", "Breakfast, soup, simple meal", "“Cereal time 🥣”; “Warm soup 🥣”"),
    ("🥤", "Cup with Straw", "Food", "Soda or drink in a cup.", "Soda, fast food, staying refreshed", "“Grab a drink 🥤”; “Cool down 🥤”"),
    ("🥃", "Tumbler Glass", "Food", "Short glass for whiskey or drinks.", "Drinks, bars, relax", "“Nightcap 🥃”; “On the rocks 🥃”"),
    ("🍷", "Wine Glass", "Food", "Glass of red wine.", "Dinner, celebration, relaxation", "“Wine o’clock 🍷”; “Toast to that 🍷”"),
    ("🍸", "Cocktail Glass", "Food", "Martini or cocktail glass.", "Party, night out, celebration", "“Martini please 🍸”; “Friday night 🍸”"),
    ("🍹", "Tropical Drink", "Food", "Colorful drink with fruit.", "Vacation, beach, party", "“Beach vibes 🍹”; “Tropical getaway 🍹”"),

    # --- MORE ANIMALS (Animals) ---
    ("🦝", "Raccoon", "Animals", "Masked nocturnal mammal.", "Trash pandas, mischief, night", "“Sneaky raccoon 🦝”; “Trash panda 🦝”"),
    ("🦙", "Llama", "Animals", "Fluffy Andean pack animal.", "Cute, fluff, mountain life", "“Fluffy llama 🦙”; “No drama llama 🦙”"),
    ("🦛", "Hippopotamus", "Animals", "Large semi-aquatic mammal.", "Big, water, power", "“Hungry hippo 🦛”; “Water giant 🦛”"),
    ("🦏", "Rhinoceros", "Animals", "Large horned mammal.", "Strength, protection, safari", "“Powerful rhino 🦏”; “Wildlife 🦏”"),
    ("🦣", "Mammoth", "Animals", "Extinct prehistoric elephant.", "History, ice age, ancient", "“Ice age giant 🦣”; “Prehistoric 🦣”"),
    ("🦫", "Beaver", "Animals", "Dam-building rodent.", "Hard work, building, Canada", "“Busy beaver 🦫”; “Building 🦫”"),
    ("🦧", "Orangutan", "Animals", "Long-armed orangey ape.", "Intelligence, jungle life, wildlife", "“Forest dweller 🦧”; “Smart ape 🦧”"),
    ("🦍", "Gorilla", "Animals", "Largest primate on earth.", "Strength, power, leadership", "“King of the jungle 🦍”; “Powerful 🦍”"),
    ("🦮", "Guide Dog", "Animals", "Service dog for the blind.", "Help, loyalty, accessibility", "“Working hard 🦮”; “Good dog 🦮”"),
    ("🐕", "Dog", "Animals", "Classic pet dog.", "Loyalty, pets, family member", "“Mans best friend 🐕”; “Love my dog 🐕”"),
    ("🐈", "Cat", "Animals", "Independent house pet.", "Pets, humor, mystery", "“Meow! 🐈”; “Cat lover 🐈”"),
    ("🦓", "Zebra", "Animals", "Black and white striped horse.", "Unique, safari, patterns", "“Safari day 🦓”; “Show your stripes 🦓”"),
    ("🦌", "Deer", "Animals", "Graceful forest animal.", "Nature, woods, gentleness", "“Forest deer 🦌”; “Gentle soul 🦌”"),
    ("🐂", "Ox", "Animals", "Strong working bull.", "Strength, lunar zodiac, hard work", "“Strong as an ox 🐂”; “Hard worker 🐂”"),
    ("🐃", "Water Buffalo", "Animals", "Large horned cattle in water.", "Farming, nature, strength", "“Water buffalo 🐃”; “Wild life 🐃”"),
    ("🐄", "Cow", "Animals", "Classic farm dairy animal.", "Farming, milk, peaceful fields", "“Moo! 🐄”; “On the farm 🐄”"),
    ("🐖", "Pig", "Animals", "Friendly farm animal.", "Farming, food, cute pink animal", "“Oink! 🐖”; “Farm life 🐖”"),
    ("🐏", "Ram", "Animals", "Male sheep with curved horns.", "Strength, determination, zodiac", "“Head on 🐏”; “Strong ram 🐏”"),
    ("🐑", "Sheep", "Animals", "Fluffy white farm animal.", "Fluff, sleep, knitting", "“Baa! 🐑”; “Soft wool 🐑”"),
    ("🐐", "Goat", "Animals", "Sure-footed mountain animal.", "G.O.A.T., hiking, survival", "“Greatest of all time 🐐”; “Mountain climber 🐐”"),
    ("🐪", "Dromedary Camel", "Animals", "One-humped desert animal.", "Travel, desert, heat", "“Desert trip 🐪”; “Steady traveler 🐪”"),
    ("🐫", "Bactrian Camel", "Animals", "Two-humped desert animal.", "History, Silk Road, survival", "“Across the dunes 🐫”; “Strong camel 🐫”"),
    ("🦒", "Giraffe", "Animals", "Long-necked tall animal.", "Height, perspective, safari", "“Head above the rest 🦒”; “Tall friend 🦒”"),
    ("🐘", "Elephant", "Animals", "Largest land mammal on earth.", "Memory, strength, wisdom", "“Wise giant 🐘”; “Safari adventures 🐘”"),
    ("🐹", "Hamster", "Animals", "Small cute rodent pet.", "Pets, cuteness, small things", "“Tiny hamster 🐹”; “Cuteness overload 🐹”"),
    ("🐇", "Rabbit", "Animals", "Long-eared hopping animal.", "Spring, luck, kids pets", "“Hop along 🐇”; “Lucky rabbit 🐇”"),
    ("🐿️", "Chipmunk", "Animals", "Small striped forest rodent.", "Nature, forest, gathering", "“Busy gathering 🐿️”; “Tiny neighbor 🐿️”"),
    ("🦔", "Hedgehog", "Animals", "Spiky little garden animal.", "Cuteness, protection, garden friend", "“Stay sharp 🦔”; “Cute spikes 🦔”"),

    # --- INSTRUMENTS & ARTS (Activities) ---
    ("🎹", "Musical Keyboard", "Activities", "Piano keys or synthesizer.", "Music, playing, hobby", "“Piano practice 🎹”; “New song 🎹”"),
    ("🥁", "Drum", "Activities", "Classic drum with sticks.", "Rhythm, bands, energy", "“Beat the drum 🥁”; “Join the band 🥁”"),
    ("🎷", "Saxophone", "Activities", "Jazz brass instrument.", "Jazz, music, cool vibes", "“Jazz night 🎷”; “Smooth sounds 🎷”"),
    ("🎺", "Trumpet", "Activities", "High pitch brass instrument.", "Bands, alerts, celebration", "“Trumpet blast 🎺”; “Join the parade 🎺”"),
    ("🎻", "Violin", "Activities", "Classical string instrument.", "Orchestra, sad beauty, talent", "“Beautiful violin 🎻”; “Practice session 🎻”"),
    ("🎨", "Artist Palette", "Activities", "Classic paint board.", "Creativity, art, painting", "“Art project 🎨”; “Unleash creativity 🎨”"),
    ("🎬", "Clapper Board", "Activities", "Film production tool.", "Movies, acting, Hollywood", "“Lights, camera, action! 🎬”; “Movie night 🎬”"),
    ("🎭", "Performing Arts", "Activities", "Comedy and tragedy masks.", "Theater, drama, acting", "“Show time 🎭”; “Thespian life 🎭”"),
    ("🎤", "Microphone", "Activities", "Singing or speaking tool.", "Singing, karaoke, podcasts", "“Mic check 🎤”; “Let’s sing! 🎤”"),
    ("🎧", "Headphones", "Activities", "Modern audio headphones.", "Privacy, music, focus", "“In the zone 🎧”; “New playlist 🎧”"),
    ("🎼", "Musical Score", "Activities", "Written music notes.", "Composing, sheet music, serious study", "“Writing a masterpiece 🎼”; “Classical music 🎼”"),
    ("🎟️", "Admission Tickets", "Activities", "Entry tickets for events.", "Shows, concerts, movies", "“Got my tickets! 🎟️”; “Event ready 🎟️”"),
    ("🎫", "Ticket", "Activities", "Generic single ticket.", "Entry, travel, sports", "“Entry ticket 🎫”; “Winner 🎫”"),

    # --- ZODIAC & SYMBOLS (Symbols) ---
    ("♈", "Aries", "Symbols", "The Ram zodiac sign.", "Horoscopes, personality, astrology", "“Proud Aries ♈”; “Zodiac vibes ♈”"),
    ("♉", "Taurus", "Symbols", "The Bull zodiac sign.", "Reliability, nature, astrology", "“Taurus energy ♉”; “Stable and strong ♉”"),
    (" Gemini", "Gemini", "Symbols", "The Twins zodiac sign.", "Dual nature, social, astrology", "“Twin power ♊”; “Gemini season ♊”"),
    ("♋", "Cancer", "Symbols", "The Crab zodiac sign.", "Emotional, loyal, astrology", "“Cancer moon ♋”; “Protective ♋”"),
    ("♌", "Leo", "Symbols", "The Lion zodiac sign.", "Courage, pride, astrology", "“King Leo ♌”; “Be confident ♌”"),
    ("♍", "Virgo", "Symbols", "The Maiden zodiac sign.", "Detail, organized, astrology", "“Virgo life ♍”; “Analytical ♍”"),
    ("♎", "Libra", "Symbols", "The Scales zodiac sign.", "Balance, beauty, astrology", "“Find balance ♎”; “Libra vibes ♎”"),
    ("♏", "Scorpio", "Symbols", "The Scorpion zodiac sign.", "Intensity, mystery, astrology", "“Scorpio rising ♏”; “Mysterious ♏”"),
    ("♐", "Sagittarius", "Symbols", "The Archer zodiac sign.", "Travel, growth, astrology", "“Adventure seeker ♐”; “Sagittarius sun ♐”"),
    ("♑", "Capricorn", "Symbols", "The Goat zodiac sign.", "Discipline, success, astrology", "“Working hard ♑”; “Capricorn life ♑”"),
    ("♒", "Aquarius", "Symbols", "The Water Bearer zodiac sign.", "Innovation, social causes, astrology", "“Modern Aquarius ♒”; “Creative ♒”"),
    ("♓", "Pisces", "Symbols", "The Fish zodiac sign.", "Dreams, empathy, astrology", "“Pisces dreams ♓”; “Feeling deep ♓”"),
    ("⚕️", "Medical Symbol", "Symbols", "Rod of Asclepius.", "Doctor, health, hospital", "“Health check ⚕️”; “Medical aid ⚕️”"),
    ("♻️", "Recycling Symbol", "Symbols", "Three green arrows in a cycle.", "Environment, reuse, future", "“Go green ♻️”; “Recycle today ♻️”"),
    ("⚜️", "Fleur-de-lis", "Symbols", "Stylized floral symbol.", "Heraldry, scout, French history", "“Classic decor ⚜️”; “History ⚜️”"),
    ("🔱", "Trident Emblem", "Symbols", "The three-pronged spear.", "Power, sea god, authority", "“Lord of the sea 🔱”; “Powerful symbol 🔱”"),
    ("📛", "Name Badge", "Symbols", "Red bordered name tag.", "Introductions, meetings, identity", "“Hello, I am... 📛”; “Badge for the event 📛”"),
    ("⭕", "Hollow Red Circle", "Symbols", "Large red circle.", "Correctness, focus, Japanese school grade", "“Perfect score ⭕”; “Focus here ⭕”"),
    ("✅", "Check Mark Button", "Symbols", "White check in a green box.", "Done, correct, success", "“Task completed ✅”; “Approved ✅”"),
    ("☑️", "Check Box with Check", "Symbols", "Simple checkbox check.", "Voting, lists, confirmation", "“Choice made ☑️”; “Confirmed ☑️”"),
    ("✔️", "Check Mark", "Symbols", "Simple black check mark.", "Success, correct, validated", "“Verified ✔️”; “Looks good ✔️”"),
    ("❌", "Cross Mark", "Symbols", "Large red X.", "Wrong, cancel, stop", "“Error detected ❌”; “Order cancelled ❌”"),
    ("❎", "Cross Mark Button", "Symbols", "White cross in a green/gray box.", "Delete, close, wrong", "“Close window ❎”; “Remove ❎”"),
    ("🚻", "Restroom", "Symbols", "Male and female figures on a sign.", "Lavatory, public service, location", "“Restroom nearby 🚻”; “Public sign 🚻”"),
    ("🚺", "Women's Room", "Symbols", "Female figure sign.", "Location, service, female", "“Powder room 🚺”; “Ladies only 🚺”"),
    ("🚹", "Men's Room", "Symbols", "Male figure sign.", "Location, service, male", "“Gents room 🚹”; “Men only 🚹”"),
    ("♿", "Wheelchair Symbol", "Symbols", "Standard accessibility sign.", "Access, help, inclusion", "“Accessible ramp ♿”; “Inclusive ♿”"),
    ("🚭", "No Smoking", "Symbols", "Cigarette with a red slash.", "Public rules, health, air quality", "“Smoke free zone 🚭”; “No smoking please 🚭”"),
    ("🚯", "No Littering", "Symbols", "Person throwing trash with red slash.", "Public property, environment, rules", "“Keep it clean 🚯”; “Don’t litter 🚯”"),

    # --- MORE GESTURES & HEARTS (Emotions) ---
    ("🫰", "Hand with Index Finger and Thumb Crossed", "Emotions", "The 'finger heart' popular in K-pop.", "Love, appreciation, K-pop vibes", "“Love ya 🫰”; “Finger heart 🫰”"),
    ("🤙", "Call Me Hand", "Emotions", "Hand with thumb and pinky extended.", "Hang loose, call me, surfing", "“Call me 🤙”; “Hang loose 🤙”"),
    ("🖖", "Vulcan Salute", "Emotions", "Classic sci-fi hand gesture.", "Sci-fi, logic, greeting", "“Live long and prosper 🖖”; “Sci-fi geek 🖖”"),
    ("🤞", "Crossed Fingers", "Emotions", "Index and middle fingers crossed.", "Luck, hope, wishing", "“Fingers crossed 🤞”; “Good luck 🤞”"),
    ("🤏", "Pinching Hand", "Emotions", "Hand with two fingers close together.", "Small amount, tiny bit, a little", "“Just a little 🤏”; “Tiny bit 🤏”"),
    ("✍️", "Writing Hand", "Emotions", "Hand holding a pen.", "Writing, exams, journal", "“Dear diary ✍️”; “Study hard ✍️”"),
    ("🤳", "Selfie", "Emotions", "Hand holding a phone.", "Taking photos, social media, update", "“Selfie Sunday 🤳”; “New look 🤳”"),
    ("💅", "Nail Polish", "Emotions", "Hand being painted.", "Self care, fashion, feeling fancy", "“Nail day 💅”; “Feeling pretty 💅”"),
    ("🤝", "Handshake", "Emotions", "Two hands shaking.", "Agreement, teamwork, deal", "“Deal! 🤝”; “Nice to meet you 🤝”"),
    ("🤲", "Palms Up Together", "Emotions", "Two hands held together upwards.", "Prayer, request, giving", "“Humble request 🤲”; “Giving back 🤲”"),
    ("❤️‍🩹", "Mending Heart", "Emotions", "Heart with a bandage.", "Healing, recovery, staying strong", "“Getting better ❤️‍🩹”; “Stay strong ❤️‍🩹”"),
    ("❤️‍🔥", "Heart on Fire", "Emotions", "Burning heart.", "Passion, intense love, burning desire", "“Burning love ❤️‍🔥”; “Passion tonight ❤️‍🔥”"),
    ("🩷", "Pink Heart", "Emotions", "Modern flat pink heart.", "Love, sweetness, friendship", "“Best friend 🩷”; “Pretty pink 🩷”"),
    ("🧡", "Orange Heart", "Emotions", "Standard orange heart.", "Care, friendship, warm vibes", "“Warm hugs 🧡”; “Good friend 🧡”"),
    ("💛", "Yellow Heart", "Emotions", "Standard yellow heart.", "Happiness, friendship, joy", "“Always happy 💛”; “Sunny day 💛”"),
    ("💚", "Green Heart", "Emotions", "Standard green heart.", "Nature, health, organic love", "“Stay natural 💚”; “Healthy vibes 💚”"),
    ("💙", "Blue Heart", "Emotions", "Standard blue heart.", "Calm, trust, ocean love", "“Trust me 💙”; “Blue sky 💙”"),
    ("💜", "Purple Heart", "Emotions", "Standard purple heart.", "Luxury, compassion, royalty", "“You’re royalty 💜”; “Compassion 💜”"),
    ("🖤", "Black Heart", "Emotions", "Standard black heart.", "Dark aesthetic, shadow, deep love", "“Void 🖤”; “Black style 🖤”"),
    ("🩶", "Grey Heart", "Emotions", "Modern grey heart.", "Neutrality, balance, calm", "“Stay neutral 🩶”; “Calm 🩶”"),
    ("🤍", "White Heart", "Emotions", "Standard white heart.", "Pure love, peace, clarity", "“Pure bliss 🤍”; “Peaceful 🤍”"),
    ("🤎", "Brown Heart", "Emotions", "Standard brown heart.", "Comfort, nature, earthy", "“Chocolate love 🤎”; “Earthy vibes 🤎”"),

    # --- MORE HOUSEHOLD & TECH (Objects) ---
    ("🛋️", "Couch and Lamp", "Objects", "Living room furniture.", "Home, comfort, relax", "“Chill day 🛋️”; “Movie night 🛋️”"),
    ("🛌", "Person in Bed", "Objects", "Sleeping setup.", "Sleep, tired, home", "“Bedtime 🛌”; “Finally sleeping 🛌”"),
    ("🚿", "Shower", "Objects", "Running shower head.", "Cleanliness, routine, morning", "“Morning shower 🚿”; “Clean up 🚿”"),
    ("🛀", "Person Taking Bath", "Objects", "Tub with bubbles.", "Self care, relaxation, bath", "“Bubble bath 🛀”; “Relax 🛀”"),
    ("🚽", "Toilet", "Objects", "Standard bathroom toilet.", "Service, home, quick break", "“Need the toilet 🚽”; “Bathroom break 🚽”"),
    ("🧴", "Lotion Bottle", "Objects", "Pump bottle of lotion.", "Self care, skin, beauty", "“Skin care 🧴”; “Stay soft 🧴”"),
    ("🧹", "Broom", "Objects", "Cleaning broom.", "Cleaning, chores, witches", "“Sweep up 🧹”; “Chore day 🧹”"),
    ("🧺", "Basket", "Objects", "Woven basket for laundry or storage.", "Laundry, storage, picnic", "“Laundry day 🧺”; “Storage bins 🧺”"),
    ("🧻", "Roll of Paper", "Objects", "Toilet paper or paper towels.", "Household, cleaning, panic buying", "“Grab extra paper 🧻”; “Household list 🧻”"),
    ("🧼", "Soap", "Objects", "Bar of soap with bubbles.", "Cleanliness, hand washing, smell good", "“Wash your hands 🧼”; “Soap and water 🧼”"),
    ("🧽", "Sponge", "Objects", "Cleaning sponge.", "Scrubbing, dishes, cleanliness", "“Scrub away 🧽”; “Dish washing 🧽”"),
    ("🪣", "Bucket", "Objects", "Heeavy duty bucket.", "Cleaning, garden, beach", "“Mop the floor 🪣”; “Sand castle 🪣”"),
    ("🪒", "Razor", "Objects", "Personal grooming razor.", "Shaving, grooming, sharp", "“Morning shave 🪒”; “New razor 🪒”"),
    ("🪥", "Toothbrush", "Objects", "Dental hygiene brush.", "Healthy teeth, morning routine, smile", "“Brush well 🪥”; “Dental check 🪥”"),
    ("🧱", "Brick", "Objects", "Single construction brick.", "Building, growth, foundations", "“One brick at a time 🧱”; “New wall 🧱”"),
    ("⛓️", "Chains", "Objects", "Interlinking metal chains.", "Strength, bondage, linking", "“Link them up ⛓️”; “Stronger together ⛓️”"),
    ("🪜", "Ladder", "Objects", "Portable step ladder.", "Reaching higher, work, home repair", "“Climb high 🪜”; “Reach the top 🪜”"),
    ("🧰", "Toolbox", "Objects", "Filled metal tool box.", "Repair, handyman, skills", "“Fix it day 🧰”; “Grab the tools 🧰”"),
    ("🏠", "House", "Travel", "Simple residential house.", "Home, family, living", "“Home sweet home 🏠”; “New house 🏠”"),
    ("🏢", "Office Building", "Travel", "Talle city building.", "Work, corporate, city life", "“Office day 🏢”; “Big city 🏢”"),
    ("🏥", "Hospital", "Travel", "Medical building.", "Health, emergency, care", "“Stay safe 🏥”; “Quick recovery 🏥”"),
    ("🏫", "School", "Travel", "Educational building.", "Education, students, learning", "“Back to school 🏫”; “School day 🏫”"),
    ("🛒", "Shopping Cart", "Objects", "Standard grocery cart.", "Shopping, retail therapy, household needs", "“Grocery list 🛒”; “Shopping cart full 🛒”"),
]

ui_category_map = {
    "Emotions": "Emotions",
    "Animals": "Animals",
    "Food": "Food",
    "Travel": "Travel",
    "Objects": "Objects",
    "Symbols": "Symbols",
    "Activities": "Activities"
}

added_count = 0
for data in new_emojis_metadata:
    # Hack for the "waffle" entry which had a weird string
    if data[0].strip() == "waffle":
        emoji = "🧇"
    else:
        emoji = data[0]
        
    name, cat_raw, meaning, usage, examples = data[1:]
    category = ui_category_map.get(cat_raw, cat_raw)
    
    existing = next((e for e in emojis if e['unicode'] == emoji), None)
    obj = {
        "unicode": emoji,
        "name": name,
        "explanation": meaning,
        "usage": usage,
        "example": examples,
        "category": category,
        "related": []
    }
    if existing:
        existing.update(obj)
    else:
        emojis.append(obj)
        added_count += 1

# Final Related Update
grouped_by_cat = {}
for e in emojis:
    cat = e['category']
    if cat not in grouped_by_cat:
        grouped_by_cat[cat] = []
    grouped_by_cat[cat].append(e['unicode'])

for emj in emojis:
    cat = emj['category']
    same_cat = grouped_by_cat.get(cat, [])
    if len(same_cat) > 1:
        k = min(9, len(same_cat))
        sample = random.sample(same_cat, k)
        related = [x for x in sample if x != emj['unicode']]
        emj['related'] = related[:8]

with open(db_file, 'w', encoding='utf-8') as f:
    json.dump(emojis, f, indent=2, ensure_ascii=False)

with open('emojis.js', 'w', encoding='utf-8') as f:
    f.write('const EMOJI_DATA = ' + json.dumps(emojis, indent=2, ensure_ascii=False) + ';\n')

print(f"✅ Massive Expansion: Added {added_count} new entries. Total DB Size: {len(emojis)} base emojis.")
