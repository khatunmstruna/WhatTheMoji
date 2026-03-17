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

# Final exhaustive list to push well past 1000
new_emojis_metadata = [
    # --- MORE NATURE & WEATHER ---
    ("🦕", "Sauropod", "Animals", "Long-necked dinosaur like a Brachiosaurus.", "Nature, history, prehistoric times", "“Giant herbivore 🦕”; “Dino lover 🦕”"),
    ("🦖", "T-Rex", "Animals", "Tyrannosaurus Rex.", "Power, history, museums", "“Rawr! 🦖”; “King of dinosaurs 🦖”"),
    ("🐢", "Turtle", "Animals", "Green sea or land turtle.", "Slow pace, wisdom, nature", "“Slow and steady 🐢”; “Sea turtle 🐢”"),
    ("🐊", "Crocodile", "Animals", "Green crocodile or alligator.", "Danger, swamps, nature", "“See ya later 🐊”; “Powerful jaws 🐊”"),
    ("🐍", "Snake", "Animals", "Coiled green snake.", "Mystery, danger, shedding skin", "“Sneaky snake 🐍”; “Serpent 🐍”"),
    ("🦎", "Lizard", "Animals", "Small green lizard or gecko.", "Nature, reptiles, quickness", "“Leaping lizard 🦎”; “Garden visitor 🦎”"),
    ("🐸", "Frog", "Animals", "Green frog face.", "Nature, ponds, jumping", "“Ribbit! 🐸”; “Prince charming 🐸”"),
    ("🦋", "Butterfly", "Animals", "Colorful flying butterfly.", "Beauty, change, spring", "“Social butterfly 🦋”; “Metamorphosis 🦋”"),
    ("🐌", "Snail", "Animals", "Spiral shell snail.", "Slow pace, garden, cute", "“Snail mail 🐌”; “Slow morning 🐌”"),
    ("🐞", "Lady Beetle", "Animals", "Red spotted ladybug.", "Luck, spring, garden", "“Lucky ladybug 🐞”; “Garden friend 🐞”"),
    ("🐜", "Ant", "Animals", "Small hardworking ant.", "Teamwork, small things, picnic", "“Team ant 🐜”; “Busy worker 🐜”"),
    ("🦗", "Cricket", "Animals", "Green jumping insect.", "Nature, night sounds, luck", "“Night song 🦗”; “Cricket sounds 🦗”"),
    ("🕷️", "Spider", "Animals", "Eight-legged spider.", "Spooky vibes, nature, cobwebs", "“Itsy bitsy 🕷️”; “Don’t look 🕷️”"),
    ("🕸️", "Spider Web", "Animals", "Intricate spider web.", "Mystery, spooky, connections", "“Web of secrets 🕸️”; “Halloween 🕸️”"),
    ("🦂", "Scorpion", "Animals", "Stinging desert scorpion.", "Danger, intense, zodiac", "“Sting like a scorpion 🦂”; “Desert life 🦂”"),
    ("🦟", "Mosquito", "Animals", "Small biting insect.", "Summer annoyance, health, nature", "“Buzz off 🦟”; “Itchy bite 🦟”"),
    ("🦠", "Microbe", "Animals", "Technical microbe or germ.", "Science, health, invisible world", "“Science lab 🦠”; “Stay healthy 🦠”"),

    # --- MORE FRUITS & VEGGIES ---
    ("🍈", "Melon", "Food", "Green honeydew melon.", "Fresh food, summer snack, fruit", "“Sweet melon 🍈”; “Fresh fruit 🍈”"),
    ("🍉", "Watermelon", "Food", "Juicy red watermelon slice.", "Summer, beach, refreshing", "“Watermelon sugar 🍉”; “Summer treat 🍉”"),
    ("🍊", "Tangerine", "Food", "Small orange citrus fruit.", "Energy, vitamin C, snacks", "“Fresh tangerine 🍊”; “Citrus joy 🍊”"),
    ("🍋", "Lemon", "Food", "Sour yellow lemon.", "Sour taste, cooking, cleaning", "“When life gives you lemons 🍋”; “Zesty 🍋”"),
    ("🍌", "Banana", "Food", "Peeling yellow banana.", "Potassium, morning snack, fruit", "“Banana break 🍌”; “Healthy snack 🍌”"),
    ("🍍", "Pineapple", "Food", "Tropical spiky pineapple.", "Tropical vibes, summer, sweetness", "“Piña colada 🍍”; “Summer fruit 🍍”"),
    ("🥭", "Mango", "Food", "Sweet tropical mango.", "Tropical goodness, summer, exotic", "“Mango smoothie 🥭”; “Sweet mango 🥭”"),
    ("🍎", "Red Apple", "Food", "Classic red apple.", "Health, education, nutrition", "“One a day 🍎”; “For the teacher 🍎”"),
    ("🍏", "Green Apple", "Food", "Crisp green apple.", "Health, tart taste, fresh", "“Tart and sweet 🍏”; “Green apple snack 🍏”"),
    ("🍐", "Pear", "Food", "Sweet green pear.", "Health, snacks, baking", "“Sweet pear 🍐”; “Healthy eating 🍐”"),
    ("🍑", "Peach", "Food", "Soft fuzzy peach.", "Sweetness, summer, skin care vibes", "“Peachy keen 🍑”; “Sweet treat 🍑”"),
    ("🍒", "Cherries", "Food", "Pair of red cherries.", "Sweetness, pair, snacks", "“Top it with a cherry 🍒”; “Sweet berries 🍒”"),
    ("🍓", "Strawberry", "Food", "Sweet red strawberry.", "Summer, berries, dessert", "“Strawberry field 🍓”; “Fresh berries 🍓”"),
    ("🫐", "Blueberries", "Food", "Healthy blue berries.", "Superfood, breakfast, nutrition", "“Berry bowl 🫐”; “Superfood snacks 🫐”"),
    ("🥝", "Kiwi Fruit", "Food", "Fuzzy green kiwi.", "Vitamin C, exotic snacks, fruit", "“Fresh kiwi 🥝”; “Tropical mix 🥝”"),
    ("🍅", "Tomato", "Food", "Ripe red tomato.", "Cooking, salad, healthy", "“Fresh from the garden 🍅”; “Salad topper 🍅”"),
    ("🫒", "Olive", "Food", "Single green olive.", "Mediterranean food, oil, health", "“Martini olive 🫒”; “Healthy fats 🫒”"),
    ("🥥", "Coconut", "Food", "Cracked brown coconut.", "Tropical, milk, water", "“Coconut water 🥥”; “Island flavors 🥥”"),
    ("🍆", "Eggplant", "Food", "Deep purple eggplant.", "Cooking, vegetables, healthy eating", "“Roasted eggplant 🍆”; “Healthy dinner 🍆”"),
    ("🥔", "Potato", "Food", "Brown earthy potato.", "Staple food, cooking, fries", "“Mashed potatoes 🥔”; “Comfort food 🥔”"),
    ("🥕", "Carrot", "Food", "Bright orange carrot.", "Health, vision, snacks", "“Eat your carrots 🥕”; “Crunchy snack 🥕”"),
    ("🌽", "Ear of Corn", "Food", "Yellow corn on the cob.", "Summer BBQ, farming, harvest", "“Corn on the cob 🌽”; “Harvest time 🌽”"),
    ("🌶️", "Hot Pepper", "Food", "Spicy red chili pepper.", "Heat, spicy food, flavor", "“Feeling spicy 🌶️”; “Extra heat 🌶️”"),
    ("🫑", "Bell Pepper", "Food", "Sweet green or red pepper.", "Cooking, crunch, healthy", "“Stuffed peppers 🫑”; “Fresh crunch 🫑”"),
    ("🥒", "Cucumber", "Food", "Fresh green cucumber.", "Salads, refreshing, spa vibes", "“Cool as a cucumber 🥒”; “Fresh salad 🥒”"),
    ("🥬", "Leafy Green", "Food", "Green lettuce or kale.", "Health, salads, vitamin-rich", "“Eat your greens 🥬”; “Fresh lettuce 🥬”"),
    ("🥦", "Broccoli", "Food", "Miniature green 'trees'.", "Superfood, health, dinner", "“Brain food 🥦”; “Steamed broccoli 🥦”"),
    ("🧄", "Garlic", "Food", "Pungent white garlic bulb.", "Flavor, cooking, health", "“Extra garlic please 🧄”; “Aromatics 🧄”"),
    ("🧅", "Onion", "Food", "Strong white or red onion.", "Cooking, flavor, base", "“Sautéed onions 🧅”; “Building flavor 🧅”"),
    ("🍄", "Mushroom", "Food", "Earthy brown or white mushroom.", "Cooking, pizza topping, nature", "“Sautéed mushrooms 🍄”; “Forest finds 🍄”"),

    # --- MORE OBJECTS & TOOLS ---
    ("⚖️", "Balance Scale", "Objects", "Traditional weight scale.", "Justice, balance, fairness", "“Fair and square ⚖️”; “Seeking justice ⚖️”"),
    ("⛓️", "Chains", "Objects", "Metal links connected.", "Strength, link, confinement", "“Strong links ⛓️”; “Chained up ⛓️”"),
    ("🪝", "Hook", "Objects", "Strong metal hook.", "Fishing, hanging, utility", "“Hooked on you 🪝”; “Industrial utility 🪝”"),
    ("🧰", "Toolbox", "Objects", "Red professional toolbox.", "Repair, handyman, skill", "“Fix it day 🧰”; “Grab the tools 🧰”"),
    ("🧲", "Magnet", "Objects", "U-shaped red magnet.", "Attraction, science, tech", "“Magnetically attracted 🧲”; “Science rules 🧲”"),
    ("🪜", "Ladder", "Objects", "Wooden or metal ladder.", "Reaching goals, construction, home", "“Climb the ladder 🪜”; “Reach high 🪜”"),
    ("🧪", "Test Tube", "Objects", "Scientific glass tube.", "Chemistry, innovation, research", "“In the lab 🧪”; “Scientific breakthrough 🧪”"),
    ("🧫", "Petri Dish", "Objects", "Laboratory culture dish.", "Biology, science, growth", "“Growing culture 🧫”; “Lab experiment 🧫”"),
    ("🧬", "DNA", "Objects", "Double helix life code.", "Genetics, science, origins", "“It’s in our DNA 🧬”; “Genetic science 🧬”"),
    ("🔭", "Telescope", "Objects", "Astronomy tool for stars.", "Outer space, future, vision", "“Look at the stars 🔭”; “Long distance vision 🔭”"),
    ("🔬", "Microscope", "Objects", "Scientific tool for tiny things.", "Research, biology, detail", "“A closer look 🔬”; “Small details 🔬”"),
    ("🕳️", "Hole", "Objects", "Simple black void hole.", "Mystery, empty space, trap", "“Falling in 🕳️”; “Void 🕳️”"),
    ("💊", "Pill", "Objects", "Medical capsule.", "Health, medicine, treatment", "“Take your vitamins 💊”; “Medical help 💊”"),
    ("💉", "Syringe", "Objects", "Medical injection tool.", "Health, vaccines, blood", "“Stay protected 💉”; “Medical check 💉”"),
    ("🩹", "Adhesive Bandage", "Objects", "Plaster for small cuts.", "Healing, minor injury, care", "“Fixed it 🩹”; “Minor scrape 🩹”"),
    ("🩺", "Stethoscope", "Objects", "Doctor's tool for hearing.", "Health, heartbeat, medical professional", "“Doctor check 🩺”; “Listen closely 🩺”"),
    ("🚪", "Door", "Objects", "Simple wooden door.", "Opportunity, transitions, home", "“Opening doors 🚪”; “Enter here 🚪”"),
    ("🪞", "Mirror", "Objects", "Reflective glass mirror.", "Reflection, vanity, self-image", "“Mirror mirror 🪞”; “Reflection 🪞”"),
    ("🪟", "Window", "Objects", "Glass pane window.", "Perspective, looking out, home", "“Look outside 🪟”; “New perspective 🪟”"),
    ("🛏️", "Bed", "Objects", "Comfortable sleeping setup.", "Sleep, home, relaxation", "“Bedtime 🛏️”; “Finally home 🛏️”"),
    ("🛋️", "Couch", "Objects", "Living room sofa.", "Home, comfort, relax", "“Chill vibes 🛋️”; “Movie night 🛋️”"),
    ("🪑", "Chair", "Objects", "Simple furniture chair.", "Rest, sitting, office", "“Take a seat 🪑”; “New office chair 🪑”"),
    ("🚿", "Shower", "Objects", "Bathroom shower head.", "Cleanliness, routine, morning", "“Fresh shower 🚿”; “Clean up 🚿”"),
    ("🛀", "Bathtub", "Objects", "Tub for relaxing baths.", "Self care, warm water, home", "“Bubble bath 🛀”; “Relaxing soak 🛀”"),
    ("🛁", "Bathtub with Bubbles", "Objects", "Detailed bubble bath setup.", "Extreme relaxation, spa vibes", "“Spa day 🛁”; “Stress relief 🛁”"),
    ("🧼", "Soap", "Objects", "Bar of soap with suds.", "Cleanliness, hand washing, health", "“Keep hands clean 🧼”; “Fresh scent 🧼”"),
    ("🪥", "Toothbrush", "Objects", "Dental hygiene brush.", "Healthy smile, routine, morning", "“Brush twice 🪥”; “Healthy teeth 🪥”"),
    ("🪒", "Razor", "Objects", "Personal grooming razor.", "Shaving, sharp, grooming", "“Smooth shave 🪒”; “Morning routine 🪒”"),
    ("🧺", "Basket", "Objects", "Woven laundry or picnic basket.", "Chores, storage, outdoor fun", "“Laundry time 🧺”; “Picnic ready 🧺”"),
    ("🧻", "Toilet Paper", "Objects", "Essential paper roll.", "Home needs, cleanliness, hygiene", "“Restocked 🧻”; “Essential supplies 🧻”"),
    ("🧹", "Broom", "Objects", "Cleaning broom tool.", "Chores, tidying up, magic", "“Sweep the floor 🧹”; “Cleaning day 🧹”"),

    # --- CLOCK FACES (Symbols) ---
    ("🕧", "Twelve-Thirty", "Symbols", "Clock face showing half-past twelve.", "Lunch time ending, time passing", "“Meetings over 🕧”; “Half past twelve 🕧”"),
    ("🕜", "One-Thirty", "Symbols", "Clock face showing half-past one.", "Afternoon start, time passing", "“Afternoon session 🕜”; “One thirty 🕜”"),
    ("🕝", "Two-Thirty", "Symbols", "Clock face showing half-past two.", "Time passing", "“School's almost out 🕝”; “Two thirty 🕝”"),
    ("🕞", "Three-Thirty", "Symbols", "Clock face showing half-past three.", "Afternoon tea, break", "“Tea time 🕞”; “Three thirty 🕞”"),
    ("🕟", "Four-Thirty", "Symbols", "Clock face showing half-past four.", "Work ending soon, time passing", "“Almost done 🕟”; “Four thirty 🕟”"),
    ("🕠", "Five-Thirty", "Symbols", "Clock face showing half-past five.", "Commuting, dinner prep", "“Commute time 🕠”; “Five thirty 🕠”"),
    ("🕡", "Six-Thirty", "Symbols", "Clock face showing half-past six.", "Dinner time, evening", "“Eat dinner 🕡”; “Six thirty 🕡”"),
    ("🕢", "Seven-Thirty", "Symbols", "Clock face showing half-past seven.", "Evening news, relaxation", "“Relaxing night 🕢”; “Seven thirty 🕢”"),
    ("🕣", "Eight-Thirty", "Symbols", "Clock face showing half-past eight.", "Night time, movies", "“Movie starting 🕣”; “Eight thirty 🕣”"),
    ("🕤", "Nine-Thirty", "Symbols", "Clock face showing half-past nine.", "Late night, reading", "“Reading time 🕤”; “Nine thirty 🕤”"),
    ("🕥", "Ten-Thirty", "Symbols", "Clock face showing half-past ten.", "Bedtime approaching", "“Getting sleepy 🕥”; “Ten thirty 🕥”"),
    ("🕦", "Eleven-Thirty", "Symbols", "Clock face showing half-past eleven.", "Late night, midnight soon", "“Almost midnight 🕦”; “Eleven thirty 🕦”"),

    # --- FLAGS & MISC SIGNS ---
    ("🏁", "Chequered Flag", "Activities", "Flag used to signal race end.", "Victory, finishing, speed", "“Across the line 🏁”; “Race over 🏁”"),
    ("🚩", "Triangular Flag", "Symbols", "Marking a point or target.", "Goals, targets, warnings", "“Target reached 🚩”; “Red flag 🚩”"),
    ("🎌", "Crossed Flags", "Symbols", "Celebratory crossed Japanese flags.", "Friendship, celebration, travel", "“Grand opening 🎌”; “Festival 🎌”"),
    ("🏴", "Black Flag", "Symbols", "Solid black flag.", "Pirates, protest, dark style", "“Under the black flag 🏴”; “Deep shadow 🏴”"),
    ("🏳️", "White Flag", "Symbols", "Solid white flag.", "Surrender, peace, truce", "“I surrender 🏳️”; “Truce called 🏳️”"),
    ("🪁", "Kite", "Activities", "Flying toy on a string.", "Freedom, wind, play", "“High flyer 🪁”; “Kite day 🪁”"),
    ("🧶", "Yarn", "Activities", "Ball of knitting wool.", "Hobbies, cozy, creativity", "“Knitting night 🧶”; “Staying cozy 🧶”"),
    ("🧵", "Thread", "Activities", "Spool of sewing thread.", "Fixing, sewing, detail", "“Mending clothes 🧵”; “Sewing project 🧵”"),
    ("🎨", "Artist Palette", "Activities", "Paint board for mixing colors.", "Creativity, hobby, talent", "“Creation time 🎨”; “Paint the world 🎨”"),
    ("🎸", "Guitar", "Activities", "Musical string instrument.", "Music, rock, hobby", "“Rock on 🎸”; “Learn to play 🎸”"),
    ("🥁", "Drum", "Activities", "Percussion instrument.", "Rhythm, bands, energy", "“Beat the drum 🥁”; “Join the band 🥁”"),
    ("🎹", "Keyboard", "Activities", "Piano keys.", "Music, talent, practice", "“Piano chords 🎹”; “Musical skill 🎹”"),
]

# Ensure uniqueness again
current_unicodes = set(e['unicode'] for e in emojis)
added_count = 0

for data in new_emojis_metadata:
    emoji = data[0]
    if emoji in current_unicodes:
        continue
        
    name, cat_raw, meaning, usage, examples = data[1:]
    category = cat_raw
    
    obj = {
        "unicode": emoji,
        "name": name,
        "explanation": meaning,
        "usage": usage,
        "example": examples,
        "category": category,
        "related": []
    }
    emojis.append(obj)
    current_unicodes.add(emoji)
    added_count += 1

# Update related for EVERYTHING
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

print(f"✅ Final Push: Added {added_count} new entries. Total DB Size: {len(emojis)} base emojis.")
