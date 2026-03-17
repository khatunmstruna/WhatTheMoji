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

# Final list of new emojis to cross the 1000 mark
new_emojis_metadata = [
    # --- TRANSPORT & VEHICLES (Travel) ---
    ("🚅", "Bullet Train", "Travel", "High-speed shinkansen or bullet train.", "Fast travel, technology, commuting", "“Tokyo to Osaka in hours 🚅”; “High speed travel 🚅”"),
    ("🚈", "Light Rail", "Travel", "Modern city light rail or tram.", "City commute, public transport, green travel", "“Take the light rail 🚈”; “City transit 🚈”"),
    ("🚉", "Station", "Travel", "A train or subway station.", "Arrival, departure, hub", "“Meeting at the station 🚉”; “Railway hub 🚉”"),
    ("🚃", "Railway Car", "Travel", "Single passenger or freight railway car.", "Trains, travel, industry", "“Railway travel 🚃”; “Boxcar 🚃”"),
    ("🚞", "Mountain Railway", "Travel", "Train designed for steep mountain slopes.", "Scenic travel, mountains, adventure", "“Mountain views 🚞”; “Steep climb 🚞”"),
    ("🚋", "Tram Car", "Travel", "Streetcar or trolley.", "Vintage travel, city streets, tourism", "“Ride the trolley 🚋”; “Historic streetcar 🚋”"),
    ("🚌", "Bus", "Travel", "Standard city or travel bus.", "Public transport, travel, group trips", "“Take the bus 🚌”; “Tour bus 🚌”"),
    ("🚍", "Oncoming Bus", "Travel", "Front view of a bus.", "Bus station, commuting, arrival", "“Bus arriving 🚍”; “Front of the bus 🚍”"),
    ("🚎", "Trolleybus", "Travel", "Electric bus with overhead wires.", "Green transit, city life, electric power", "“Electric transit 🚎”; “Trolleybus route 🚎”"),
    ("🚐", "Minibus", "Travel", "Small passenger van or minibus.", "Shuttles, small groups, airport transfers", "“Airport shuttle 🚐”; “Group van 🚐”"),
    ("🚑", "Ambulance", "Travel", "Emergency medical vehicle.", "Emergency, health, quick response", "“Emergency call 🚑”; “Stay safe 🚑”"),
    ("🚒", "Fire Engine", "Travel", "Firefighting truck with ladder.", "Emergency, bravery, fire safety", "“Fire brigade 🚒”; “To the rescue 🚒”"),
    ("🚓", "Police Car", "Travel", "Standard law enforcement vehicle.", "Police, safety, laws", "“Law enforcement 🚓”; “Patrol car 🚓”"),
    ("🚔", "Oncoming Police Car", "Travel", "Front view of a police car with lights.", "Police presence, emergency, safety", "“Patrol arriving 🚔”; “Police alert 🚔”"),
    ("🚖", "Oncoming Taxi", "Travel", "Front view of a yellow taxi.", "Hailing a cab, arrival, city life", "“Taxi is here 🚖”; “Need a ride 🚖”"),
    ("🚘", "Oncoming Automobile", "Travel", "Front view of a car.", "Driving, traffic, arrival", "“New car 🚘”; “Arrival 🚘”"),
    ("🚙", "Recreational Vehicle", "Travel", "SUV or sport utility vehicle.", "Road trips, family travel, driving", "“Off roading 🚙”; “Family SUV 🚙”"),
    ("🛻", "Pickup Truck", "Travel", "Truck with an open bed.", "Work, hauling, rural life", "“Heavy lifting 🛻”; “Truck life 🛻”"),
    ("🚚", "Delivery Truck", "Travel", "Closed delivery or moving truck.", "Shipping, moving house, logistics", "“Delivery arriving 🚚”; “Package is here 🚚”"),
    ("🚛", "Articulated Lorry", "Travel", "Large semi-truck or trailer.", "Logistics, long-haul driving, trade", "“Long haul 🚛”; “Trucking 🚛”"),
    ("🚜", "Tractor", "Travel", "Farm tractor for agriculture.", "Farming, harvest, rural life", "“Harvest time 🚜”; “On the farm 🚜”"),
    ("🏎️", "Racing Car", "Travel", "Formula style racing car.", "Speed, Formula 1, competition", "“Race day 🏎️”; “Fast as lightning 🏎️”"),
    ("🏍️", "Motorcycle", "Travel", "Sport or street motorcycle.", "Freedom, speed, biking", "“Ride free 🏍️”; “Motorcycle trip 🏍️”"),
    ("🛵", "Motor Scooter", "Travel", "Casual moped or scooter.", "City travel, Europe, casual ride", "“Scooter life 🛵”; “City exploration 🛵”"),
    ("🚲", "Bicycle", "Travel", "Pedal bike for exercise or travel.", "Exercise, commute, green living", "“Bike commute 🚲”; “Cycling 🚲”"),
    ("🚜", "Tractor", "Travel", "Strong agricultural vehicle.", "Farming, rural life, building", "“On the farm 🚜”; “Rural work 🚜”"),
    ("🛸", "UFO", "Travel", "Unidentified flying object.", "Mystery, space, futuristic", "“Are we alone? 🛸”; “Spaced out 🛸”"),
    ("🛰️", "Satellite", "Travel", "Modern orbiting satellite.", "Technology, connection, global", "“Global connection 🛰️”; “GPS found 🛰️”"),

    # --- MORE NATURE & WEATHER (Animals/Travel) ---
    ("🍂", "Fallen Leaf", "Animals", "Autumnal brown or orange leaf.", "Autumn, change, nature", "“Fall is here 🍂”; “Changing seasons 🍂”"),
    ("🍃", "Leaf Fluttering in Wind", "Animals", "Green leaf blowing.", "Spring, fresh air, nature", "“Breezy day 🍃”; “Nature vibes 🍃”"),
    ("🍄", "Mushroom", "Animals", "Red-capped fungus.", "Forest, cooking, fantasy", "“Magic forest 🍄”; “Cooking dinner 🍄”"),
    ("🌾", "Sheaf of Rice", "Animals", "Harvested rice or wheat.", "Farming, harvest, food", "“Great harvest 🌾”; “Grains 🌾”"),
    ("🌿", "Herb", "Animals", "Green sprig of herbs.", "Cooking, healing, nature", "“Fresh herbs 🌿”; “Natural remedy 🌿”"),
    ("☘️", "Shamrock", "Animals", "Three-leaved clover.", "Luck, Ireland, Saint Patrick's Day", "“Good luck ☘️”; “Irish pride ☘️”"),
    ("🍀", "Four Leaf Clover", "Animals", "Rare lucky clover.", "Luck, rare finds, blessings", "“Found one! 🍀”; “Super lucky 🍀”"),
    ("🌵", "Cactus", "Animals", "Spiky desert plant.", "Arid beauty, heat, resilience", "“Stay sharp 🌵”; “Desert heat 🌵”"),
    ("🌴", "Palm Tree", "Animals", "Tropical palm tree.", "Vacation, beach, paradise", "“Island life 🌴”; “Tropical breeze 🌴”"),
    ("🌲", "Evergreen Tree", "Animals", "Pine or fir tree.", "Forest, winter, nature", "“Deep woods 🌲”; “Evergreen 🌲”"),
    ("🌳", "Deciduous Tree", "Animals", "Broadleaf leafy tree.", "Shade, summer, parks", "“Under the tree 🌳”; “Nature walks 🌳”"),
    ("🪵", "Wood", "Animals", "Single log of wood.", "Firewood, building, nature", "“Firewood ready 🪵”; “Natural building 🪵”"),
    ("🐚", "Spiral Shell", "Animals", "Sea shell from the beach.", "Ocean, collection, summer", "“Beach find 🐚”; “Sea memories 🐚”"),
    ("🪸", "Coral", "Animals", "Undersea coral reef.", "Ocean life, beauty, scuba diving", "“Reef protection 🪸”; “Underwater beauty 🪸”"),
    ("🌋", "Volcano", "Travel", "Erupting mountain.", "Heat, power, Earth science", "“Magma eruption 🌋”; “Destructive power 🌋”"),
    ("🏔️", "Snow-Capped Mountain", "Travel", "Tall mountain peak.", "Hiking, winter, challenges", "“Peak reached 🏔️”; “Mountain air 🏔️”"),
    ("⛰️", "Mountain", "Travel", "Rugged rocky mountain.", "Hiking, climbing, outdoors", "“Hills and valleys ⛰️”; “Into the wild ⛰️”"),
    ("🏕️", "Camping", "Travel", "Tent and tree in nature.", "Outdoor living, camping, getaway", "“Weekend camping 🏕️”; “Into the woods 🏕️”"),
    ("⛺", "Tent", "Travel", "Single camping tent.", "Sleeping outside, festivals, adventure", "“Tent city ⛺”; “Starry night ⛺”"),
    ("🏜️", "Desert", "Travel", "Hot sandy desert.", "Heat, isolation, adventure", "“Across the dunes 🏜️”; “Extreme heat 🏜️”"),
    ("🏟️", "Stadium", "Travel", "Large sports arena.", "Sports, concerts, big events", "“Game night! 🏟️”; “Concert ready 🏟️”"),
    ("🏛️", "Classical Building", "Travel", "Ancient style Greek building.", "History, museums, law", "“Museum trip 🏛️”; “Historic architecture 🏛️”"),

    # --- MORE OFFICE & TOOLS (Objects) ---
    ("🏷️", "Label", "Objects", "Simple tag or label.", "Pricing, naming, identification", "“New tag 🏷️”; “Price label 🏷️”"),
    ("📂", "Open File Folder", "Objects", "Folder for documents.", "Organization, work, filing", "“Project files 📂”; “Organized 📂”"),
    ("📁", "File Folder", "Objects", "Closed document folder.", "Storage, work, hierarchy", "“Save the file 📁”; “Filing cabinet 📁”"),
    ("📎", "Paperclip", "Objects", "Classic metal paper clip.", "Office work, linking, attachments", "“Clip them together 📎”; “Office supplies 📎”"),
    ("📌", "Pushpin", "Objects", "Classic red push pin.", "Reminders, maps, notice boards", "“Pin it up 📌”; “Don’t forget 📌”"),
    ("📍", "Round Pushpin", "Objects", "Map marker pin.", "Locations, navigation, planning", "“Meet me here 📍”; “Pinned location 📍”"),
    ("📏", "Straight Ruler", "Objects", "Measuring ruler.", "Accuracy, school, metrics", "“Measure twice 📏”; “School supplies 📏”"),
    ("📐", "Triangular Ruler", "Objects", "Geometry triangle ruler.", "Math, architecture, engineering", "“Geometry class 📐”; “Drafting tools 📐”"),
    ("📒", "Ledger", "Objects", "Spiral bound yellow notebook.", "Accounting, notes, bookkeeping", "“New ledger 📒”; “Expense tracking 📒”"),
    ("📔", "Notebook with Decorative Cover", "Objects", "Fancy journal or notebook.", "Journaling, secrets, writing", "“My journal 📔”; “Class notes 📔”"),
    ("📕", "Closed Book", "Objects", "Red bound book.", "Reading, library, education", "“Good read 📕”; “Chapter one 📕”"),
    ("📘", "Blue Book", "Objects", "Blue bound book.", "Manuals, education, research", "“Blueprints 📘”; “Research book 📘”"),
    ("📙", "Orange Book", "Objects", "Orange bound book.", "Reference, reading, hobby", "“Orange cover 📙”; “Textbook 📙”"),
    ("📚", "Books", "Objects", "Stack of colorful books.", "Knowledge, library, studying", "“Study session 📚”; “Library trip 📚”"),
    ("🖊️", "Pen", "Objects", "Classic writing pen.", "Note taking, signing, work", "“Sign here 🖊️”; “Ink flows 🖊️”"),
    ("🖌️", "Paintbrush", "Objects", "Artist's paintbrush.", "Art, creativity, DIY", "“Paint the town 🖌️”; “Masterpiece 🖌️”"),
    ("🖍️", "Crayon", "Objects", "Wax drawing crayon.", "Kids art, coloring, childhood", "“Coloring time 🖍️”; “Wax art 🖍️”"),
    ("📝", "Memo", "Objects", "Handwritten note on paper.", "Reminders, tests, checklists", "“Take notes 📝”; “Note to self 📝”"),

    # --- GEOMETRIC SHAPES (Symbols) ---
    ("🟥", "Red Square", "Symbols", "Solid red block.", "Warning, color, basic shape", "“Red alert 🟥”; “Square shape 🟥”"),
    ("🟦", "Blue Square", "Symbols", "Solid blue block.", "Calm, tech, color", "“Blue sky 🟦”; “Data block 🟦”"),
    ("🟧", "Orange Square", "Symbols", "Solid orange block.", "Vibrant, focus, color", "“Bright orange 🟧”; “Build it up 🟧”"),
    ("🟨", "Yellow Square", "Symbols", "Solid yellow block.", "Caution, bright, color", "“Yellow zone 🟨”; “Sunshine square 🟨”"),
    ("🟩", "Green Square", "Symbols", "Solid green block.", "Go, environment, success", "“Green light 🟩”; “Organic 🟩”"),
    ("🟪", "Purple Square", "Symbols", "Solid purple block.", "Royalty, luxury, mystery", "“Purple haze 🟪”; “Midnight square 🟪”"),
    ("🟫", "Brown Square", "Symbols", "Solid brown block.", "Earthy, wood, neutral", "“Earthy 🟫”; “Neutral block 🟫”"),
    ("⬛", "Black Large Square", "Symbols", "Large black architectural square.", "Void, dark aesthetic, structure", "“Deep space ⬛”; “Noir ⬛”"),
    ("⬜", "White Large Square", "Symbols", "Large white architectural square.", "Clarity, space, minimalism", "“Blank slate ⬜”; “Minimalist ⬜”"),
    ("🔘", "Radio Button", "Symbols", "Selection circle in UI.", "Choice, settings, technical", "“Make a selection 🔘”; “UI design 🔘”"),
    ("🔲", "Black Square Button", "Symbols", "Inverted square button.", "Controls, tech, interface", "“Click here 🔲”; “System button 🔲”"),
    ("🔳", "White Square Button", "Symbols", "Standard square button.", "Controls, tech, interface", "“Push to start 🔳”; “App button 🔳”"),
    ("🔴", "Red Circle", "Symbols", "Solid red circle.", "Stop, record, alert", "“🔴 Recording...”; “Stop! 🔴”"),
    ("🔵", "Blue Circle", "Symbols", "Solid blue circle.", "Peace, trust, water", "“Calm waters 🔵”; “Blue planet 🔵”"),
    ("🟢", "Green Circle", "Symbols", "Solid green circle.", "Go, success, verified", "“Verified 🟢”; “Go ahead! 🟢”"),
    ("🟡", "Yellow Circle", "Symbols", "Solid yellow circle.", "Caution, sunny, bright", "“Caution 🟡”; “Sun 🟡”"),
    ("⚪", "White Circle", "Symbols", "Hollow white circle.", "Peace, empty, simple", "“Peaceful ⚪”; “Blank circle ⚪”"),
    ("⚫", "Black Circle", "Symbols", "Solid black circle.", "Night, void, heavy", "“Midnight ⚫”; “Focus on the center ⚫”"),

    # --- ARROWS & CONTROLS (Symbols) ---
    ("⬅️", "Left Arrow", "Symbols", "Simple arrow pointing left.", "Back, direction, navigation", "“Go left ⬅️”; “Previous ⬅️”"),
    ("➡️", "Right Arrow", "Symbols", "Simple arrow pointing right.", "Forward, direction, next", "“Next step ➡️”; “Go right ➡️”"),
    ("⬆️", "Up Arrow", "Symbols", "Simple arrow pointing up.", "Upwards, growth, top", "“Look up ⬆️”; “To the top ⬆️”"),
    ("⬇️", "Down Arrow", "Symbols", "Simple arrow pointing down.", "Downwards, decline, bottom", "“Go down ⬇️”; “Bottom page ⬇️”"),
    ("↗️", "Up-Right Arrow", "Symbols", "Diagonal arrow pointing up-right.", "Growth, direction, exit", "“Scaling up ↗️”; “Upper right ↗️”"),
    ("↘️", "Down-Right Arrow", "Symbols", "Diagonal arrow pointing down-right.", "Direction, landing, down", "“Landing ↘️”; “Bottom right ↘️”"),
    ("↙️", "Down-Left Arrow", "Symbols", "Diagonal arrow pointing down-left.", "Direction, bottom left", "“Exit here ↙️”; “Bottom left ↙️”"),
    ("↖️", "Up-Left Arrow", "Symbols", "Diagonal arrow pointing up-left.", "Direction, top left", "“Go back up ↖️”; “Top left ↖️”"),
    ("⤴️", "Right Arrow Curving Up", "Symbols", "Curved directional arrow.", "Alternate route, deviation", "“Turn up ⤴️”; “Rerouting ⤴️”"),
    ("⤵️", "Right Arrow Curving Down", "Symbols", "Curved directional arrow.", "Alternate route, descent", "“Turn down ⤵️”; “Descending ⤵️”"),
    ("◀️", "Reverse Button", "Symbols", "Left pointing triangle.", "Back, play reverse, direction", "“Backwards ◀️”; “Rewind ◀️”"),
    ("▶️", "Play Button", "Symbols", "Right pointing triangle.", "Start, next, growth", "“Push play ▶️”; “Moving forward ▶️”"),
    ("⏩", "Fast-Forward Button", "Symbols", "Double right triangle.", "Speed up, move fast, future", "“Skiping ahead ⏩”; “Fast forward ⏩”"),
    ("⏪", "Fast Reverse Button", "Symbols", "Double left triangle.", "Move back fast, history", "“Go back ⏪”; “Rewind fast ⏪”"),
    ("⏫", "Fast Up Button", "Symbols", "Double up triangle.", "Go up fast, top", "“Straight to the top ⏫”; “Ascending ⏫”"),
    ("⏬", "Fast Down Button", "Symbols", "Double down triangle.", "Go down fast, bottom", "“Straight to the bottom ⏬”; “Descending ⏬”"),
    ("⏸️", "Pause Button", "Symbols", "Vertical bars.", "Wait, stop, interval", "“Take a break ⏸️”; “Hold on ⏸️”"),
    ("⏹️", "Stop Button", "Symbols", "Square button.", "End, finish, stop", "“Stop! ⏹️”; “Finish the job ⏹️”"),
    ("⏺️", "Record Button", "Symbols", "Circle inside a square.", "Recording, capturing, history", "“Recording started ⏺️”; “Capture the moment ⏺️”"),

    # --- CLOCKS (Symbols) ---
    ("🕛", "Twelve O'clock", "Symbols", "Clock face showing noon or midnight.", "Lunch time, midnight, deadline", "“Meet at noon 🕛”; “Midnight 🕛”"),
    ("🕒", "Three O'clock", "Symbols", "Clock face showing 3 PM or AM.", "Afternoon tea, break, time", "“See you at three 🕒”; “Three PM 🕒”"),
    ("🕕", "Six O'clock", "Symbols", "Clock face showing 6 PM or AM.", "Dinner time, morning, finishing work", "“Dinner at six 🕕”; “Quitting time 🕕”"),
    ("🕘", "Nine O'clock", "Symbols", "Clock face showing 9 PM or AM.", "Bedtime, starting work, morning", "“Nine AM start 🕘”; “Bedtime 🕘”"),
    ("🕐", "One O'clock", "Symbols", "Clock face showing 1 PM or AM.", "Lunch, time", "“One PM 🕐”; “Late night 🕐”"),
    ("🕑", "Two O'clock", "Symbols", "Clock face showing 2 PM or AM.", "Time passing", "“See you at two 🕑”; “Almost afternoon 🕑”"),
    ("🕓", "Four O'clock", "Symbols", "Clock face showing 4 PM or AM.", "Time passing", "“Four PM 🕓”; “Late afternoon 🕓”"),
    ("🕔", "Five O'clock", "Symbols", "Clock face showing 5 PM or AM.", "Happy hour, quitting time", "“It’s five o’clock 🕔”; “Quitting time 🕔”"),
    ("🕖", "Seven O'clock", "Symbols", "Clock face showing 7 PM or AM.", "Dinner, morning", "“Seven PM 🕖”; “Early bird 🕖”"),
    ("🕗", "Eight O'clock", "Symbols", "Clock face showing 8 PM or AM.", "Breakfast, time", "“Eight AM 🕗”; “Start of the day 🕗”"),
    ("🕙", "Ten O'clock", "Symbols", "Clock face showing 10 PM or AM.", "Work, late night", "“Ten PM 🕙”; “Work mode 🕙”"),
    ("🕚", "Eleven O'clock", "Symbols", "Clock face showing 11 PM or AM.", "Late night, deadline", "“Almost midnight 🕚”; “Late night 🕚”"),

    # --- SIGNS & WARNINGS (Symbols) ---
    ("⚠️", "Warning", "Symbols", "Yellow caution triangle.", "Danger, alert, be careful", "“Danger ahead! ⚠️”; “Attention ⚠️”"),
    ("🚫", "Prohibited", "Symbols", "Red circle with a slash.", "No, stop, banned", "“Banned 🚫”; “No entry 🚫”"),
    ("⛔", "No Entry", "Symbols", "No entry traffic sign.", "Forbidden, stop, private", "“Keep out ⛔”; “No access ⛔”"),
    ("🛑", "Stop Sign", "Symbols", "Octagon stop sign.", "Stop, yield, full halt", "“Stop here 🛑”; “Full halt 🛑”"),
    ("☣️", "Biohazard", "Symbols", "Warning of biological danger.", "Hazards, science, danger", "“Stay away ☣️”; “Biohazard alert ☣️”"),
    ("☢️", "Radioactive", "Symbols", "Warning of radiation.", "Danger, science, tech", "“Danger: Radiation ☢️”; “Stay clear ☢️”"),
    ("♨️", "Hot Springs", "Symbols", "Steam or hot food sign.", "Hot food, spa, steamy", "“Fresh food ♨️”; “Spa day ♨️”"),
    ("🚭", "No Smoking", "Symbols", "Cigarette with slash.", "Rules, health, public", "“Smoke free zone 🚭”; “No smoking 🚭”"),

    # --- MORE GESTURES (Emotions) ---
    ("🤌", "Pinched Fingers", "Emotions", "Italian-style hand gesture.", "Wait, why, frustration, emphasis", "“What are you saying? 🤌”; “Ehi! 🤌”"),
    ("🫵", "Index Pointing at the Viewer", "Emotions", "Pointing finger directed at you.", "You, accusation, focus", "“It’s you 🫵”; “Focus 🫵”"),
    ("🫶", "Heart Hands", "Emotions", "Two hands forming a heart.", "Love, appreciation, friendship", "“Love you 🫶”; “Together 🫶”"),
    ("🫱", "Rightwards Hand", "Emotions", "Open hand pointing right.", "Handshake attempt, direction", "“This way 🫱”; “Give me five 🫱”"),
    ("🫲", "Leftwards Hand", "Emotions", "Open hand pointing left.", "Handshake attempt, direction", "“Offer help 🫲”; “Stay left 🫲”"),
]

# Filtering duplicates already added in previous step (massive_expansion.py)
current_unicodes = set(e['unicode'] for e in emojis)
added_count = 0

for data in new_emojis_metadata:
    emoji = data[0]
    if emoji in current_unicodes:
        continue
        
    name, cat_raw, meaning, usage, examples = data[1:]
    category = cat_raw # No mapping needed here as I used final categories
    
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

# FINAL Related Update for ALL 1000+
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

print(f"✅ Final Expansion: Added {added_count} new entries. Total DB Size: {len(emojis)} base emojis.")
