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

# List of missing emojis across various categories
missing_emojis_data = [
    # Emotions / Faces / People
    ("🥹", "Pleading Face", "Emotions", "Face with large, shiny eyes. Represents being touched, begging, or pleading for something.", "Expressing gratitude, feeling touched, or asking for a favor", "“Thank you so much 🥹”; “Please? 🥹”"),
    ("🫠", "Melting Face", "Emotions", "Smiling face melting into a puddle. Represents embarrassment, extreme heat, or feeling overwhelmed.", "Saying it's too hot, or being embarrassed", "“It’s 100 degrees 🫠”; “I can’t believe I said that 🫠”"),
    ("🫣", "Face with Peeking Eye", "Emotions", "Face with hands over eyes, one peeking through. Represents curiosity or fright while trying to hide.", "Watching a scary movie, seeing something awkward but curious", "“I can’t look! 🫣”; “Did that really happen? 🫣”"),
    ("🫡", "Saluting Face", "Emotions", "Face with a salute gesture. Represents respect, acknowledgment, or following orders.", "Saying 'yes sir', 'understands', or showing respect", "“Yes, boss 🫡”; “Respect 🫡”"),
    ("🫶", "Heart Hands", "Emotions", "Two hands forming a heart shape. Represents love, support, or friendship.", "Showing love or appreciation", "“Love you! 🫶”; “Supporting you 🫶”"),
    ("🫦", "Biting Lip", "Emotions", "A mouth biting its bottom lip. Represents flirtation, anxiety, or anticipation.", "Teasing, feeling nervous, or excited", "“Thinking of you 🫦”; “So nervous 🫦”"),
    ("🫧", "Bubbles", "Emotions", "Floating soap bubbles. Represents cleanliness, dreams, or something light and airy.", "Talking about a bath, or something ethereal", "“Bath time 🫧”; “Floating 🫧”"),

    # Animals & Nature
    ("🦄", "Unicorn", "Animals", "Mythical unicorn head. Represents magic, uniqueness, or fantasy.", "Magic, being special, girls' interests", "“Magic exists 🦄”; “You’re a unicorn 🦄”"),
    ("🐉", "Dragon", "Animals", "Legendary green dragon. Represents power, strength, or East Asian culture.", "Power, coolness, Chinese New Year", "“Fear the dragon 🐉”; “Power 🐉”"),
    ("🦖", "T-Rex", "Animals", "Tyrannosaurus Rex. Represents prehistoric times, dinosaurs, or raw power.", "History, museums, being a 'beast'", "“Dinosaur park 🦖”; “Rawr! 🦖”"),
    ("🦈", "Shark", "Animals", "Great white shark. Represents oceans, danger, or being a 'shark' in business.", "Beach, swimming, being aggressive in business", "“Shark week 🦈”; “Business shark 🦈”"),
    ("🦩", "Flamingo", "Animals", "Pink flamingo standing on one leg. Represents grace, exotic places, or being unique.", "Summer, beach, Florida vibes", "“Stay pink 🦩”; “Summer vibes 🦩”"),
    ("🦥", "Sloth", "Animals", "Three-toed sloth. Represents slowness, relaxation, or being lazy.", "Being tired, slow mornings, relaxation", "“I’m a sloth today 🦥”; “Slow down 🦥”"),
    ("🦦", "Otter", "Animals", "Cute otter floating on its back. Represents playfulness, family, or water life.", "Cuteness, water activities, holding hands", "“Otterly adorable 🦦”; “Water baby 🦦”"),
    ("🦨", "Skunk", "Animals", "Black and white skunk. Represents stinking, distinct appearance, or forest animals.", "Bad smells, being 'stinky', forest life", "“Something smells 🦨”; “Stay away 🦨”"),

    # Food & Drink
    ("🌮", "Taco", "Food", "Hard shell taco with meat and lettuce. Represents Mexican cuisine, Taco Tuesday, or snacks.", "Dinner, Mexican food, hunger", "“Taco Tuesday 🌮”; “Extra salsa 🌮”"),
    ("🍣", "Sushi", "Food", "Nigiri sushi. Represents Japanese cuisine, seafood, or refined dining.", "Eating out, Japanese food, seafood", "“Date night 🍣”; “I love sushi 🍣”"),
    ("🍜", "Ramen", "Food", "Steaming bowl of ramen noodles. Represents Japanese soul food, comfort, or student life.", "Lunch, noodles, cozy vibes", "“Noodle time 🍜”; “Cozy dinner 🍜”"),
    ("🥟", "Dumpling", "Food", "Steamed dumpling or gyoza. Represents Asian snacks, dim sum, or comfort food.", "Snacks, Asian food, family dinners", "“Dim sum 🥟”; “Handmade dumplings 🥟”"),
    ("🥨", "Pretzel", "Food", "Twisted knot pretzel. Represents snacks, Oktoberfest, or salty treats.", "Snacks, bars, travel", "“Salty pretzel 🥨”; “Oktoberfest 🥨”"),
    ("🥯", "Bagel", "Food", "Plain bagel with a hole. Represents breakfast, New York, or carbs.", "Breakfast, coffee, deli food", "“Cream cheese bagel 🥯”; “New York breakfast 🥯”"),
    ("🥑", "Avocado", "Food", "Sliced avocado with pit. Represents health, brunch, or modern food trends.", "Healthy eating, toast, guacamole", "“Avocado toast 🥑”; “Healthy fats 🥑”"),
    ("🧋", "Bubble Tea", "Food", "Milk tea with tapioca pearls. Represents boba culture, sweet drinks, or hanging out.", "Drinks, treats, cafe dates", "“Boba time 🧋”; “Pearl milk tea 🧋”"),

    # Travel & Places
    ("🛸", "Flying Saucer", "Travel", "Classic UFO. Represents aliens, outer space, or mystery.", "Sci-fi, mystery, aliens", "“They are here 🛸”; “Spaced out 🛸”"),
    ("🚀", "Rocket", "Travel", "Space rocket taking off. Represents space travel, speed, or 'to the moon' (stocks/crypto).", "Growth, speed, space", "“Launch day 🚀”; “To the moon! 🚀”"),
    ("🏝️", "Desert Island", "Travel", "Lonely island with a palm tree. Represents vacation, isolation, or tropical paradise.", "Vacation planning, summer, remote work", "“Dream island 🏝️”; “Escape 🏝️”"),
    ("🌋", "Volcano", "Travel", "Erupting volcano. Represents intense heat, nature's power, or an explosion of emotion.", "Heat, anger, nature", "“Nature’s power 🌋”; “Hot magma 🌋”"),
    ("🏔️", "Snow-Capped Mountain", "Travel", "Tall mountain with snow on top. Represents hiking, winter, or challenges.", "Outdoors, hiking, achievement", "“Peak performance 🏔️”; “Mountain air 🏔️”"),
    ("⛺", "Tent", "Travel", "Camping tent. Represents outdoor adventure, overnight trips, or festival life.", "Camping, festivals, nature", "“Under the stars ⛺”; “Camping trip ⛺”"),

    # Objects
    ("💻", "Laptop", "Objects", "Open laptop computer. Represents work, technology, coding, or modern life.", "Working, study, internet", "“Coding all day 💻”; “New laptop 💻”"),
    ("📱", "Mobile Phone", "Objects", "Smartphone with a screen. Represents communication, social media, or being online.", "Messaging, calls, tech", "“Call me 📱”; “Scroll time 📱”"),
    ("🎮", "Video Game", "Objects", "Game controller. Represents gaming, hobbies, or digital entertainment.", "Playing games, e-sports, hobby", "“Level up 🎮”; “Game night 🎮”"),
    ("🎸", "Guitar", "Objects", "Electric or acoustic guitar. Represents music, creativity, or rock and roll.", "Playing music, bands, creativity", "“Rock on 🎸”; “New riff 🎸”"),
    ("📸", "Camera", "Objects", "Classic photo camera. Represents photography, memories, or social media.", "Taking photos, memories, sight-seeing", "“Say cheese! 📸”; “Photo dump 📸”"),
    ("🔭", "Telescope", "Objects", "Optical telescope. Represents astronomy, looking far ahead, or curiosity.", "Space, stars, future planning", "“Star gazing 🔭”; “Look closer 🔭”"),
    ("🛰️", "Satellite", "Objects", "Orbiting satellite. Represents communication, GPS, or advanced tech.", "Tech, communication, connectivity", "“Signal found 🛰️”; “High tech 🛰️”"),
    ("🧬", "DNA", "Objects", "Double helix of DNA. Represents biology, genetics, or life itself.", "Science, medicine, origins", "“Genetic code 🧬”; “Science rules 🧬”"),

    # Symbols
    ("⚡", "High Voltage", "Symbols", "Yellow lightning bolt. Represents electricity, speed, or a 'spark'.", "Energy, speed, quick response", "“Fast as lightning ⚡”; “Electric vibes ⚡”"),
    ("💎", "Gem Stone", "Symbols", "Blue diamond. Represents wealth, brilliance, or 'shining like a diamond'.", "Expensive things, beauty, crypto gains", "“Shine bright 💎”; “Diamond hands 💎”"),
    ("🌈", "Rainbow", "Symbols", "Colorful rainbow arc. Represents hope, luck, or LGBTQ+ pride.", "Positivity, luck, pride", "“After the rain 🌈”; “Pride 🌈”"),
    ("❄️", "Snowflake", "Symbols", "Unique crystal snowflake. Represents winter, cold, or being 'one of a kind'.", "Winter, cold weather, unique", "“Winter wonderland ❄️”; “Stay cool ❄️”"),
    ("🪐", "Ringed Planet", "Symbols", "Planet like Saturn. Represents outer space, the universe, or astrology.", "Universal, giant, space", "“Out of this world 🪐”; “Cosmic 🪐”"),
    ("🧿", "Nazar Amulet", "Symbols", "Blue eye amulet. Represents protection from the 'evil eye' or protection in general.", "Protection, good luck, tradition", "“Protected 🧿”; “Good vibes only 🧿”"),
    ("🌀", "Cyclone", "Symbols", "Blue spiral. Represents a storm, dizziness, or a cycle.", "Chaos, storms, feeling dizzy", "“Storm is coming 🌀”; “Spinning 🌀”"),

    # Activities
    ("🎳", "Bowling", "Activities", "Bowling pins and ball. Represents competitive or casual bowling.", "Games, competition, leisure", "“Strike! 🎳”; “Bowling night 🎳”"),
    ("🪁", "Kite", "Activities", "Colorful flying kite. Represents wind, freedom, or childhood play.", "Spring, wind, outdoors", "“Fly high 🪁”; “Kite flying 🪁”"),
    ("🎨", "Artist Palette", "Activities", "Palette with paint. Represents painting, creativity, or art.", "Creativity, hobby, art class", "“Painting today 🎨”; “Masterpiece 🎨”"),
    ("🎬", "Clapper Board", "Activities", "Film clapper. Represents movies, acting, or content creation.", "Hollywood, acting, making videos", "“Action! 🎬”; “Movie night 🎬”"),
    ("🧘", "Person in Lotus Position", "Activities", "Person meditating. Represents zen, relaxation, or yoga.", "Meditation, yoga, mental health", "“Namaste 🧘”; “Zen moment 🧘”"),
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

for emoji, name, cat_raw, meaning, usage, examples in missing_emojis_data:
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

# Update related for all (global)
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

print(f"✅ Added {len(missing_emojis_data)} new emojis. Total DB Size: {len(emojis)} base emojis.")
