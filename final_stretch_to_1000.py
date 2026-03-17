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

# Final exhaustive push for 1000+
new_emojis_metadata = [
    # --- RELIGIOUS & CULTURAL SYMBOLS (Symbols) ---
    ("☸️", "Wheel of Dharma", "Symbols", "Symbol of Buddhism.", "Spirituality, dharma, peace", "“Wheel of Dharma ☸️”; “Peaceful mind ☸️”"),
    ("🕉️", "Om", "Symbols", "Sacred sound and spiritual symbol in Hinduism.", "Meditation, spirituality, yoga", "“Om... 🕉️”; “Zen moment 🕉️”"),
    ("✡️", "Star of David", "Symbols", "Symbol of Jewish identity and Judaism.", "Judaism, Israel, faith", "“Star of David ✡️”; “Faith ✡️”"),
    ("🔯", "Dotted Six-Pointed Star", "Symbols", "Unique star symbol.", "Spirituality, magic, star", "“Mystic star 🔯”; “Ancient symbol 🔯”"),
    ("🕎", "Menorah", "Symbols", "Seven-branched candelabrum.", "Hanukkah, Judaism, light", "“Festival of lights 🕎”; “Hanukkah 🕎”"),
    ("☯️", "Yin Yang", "Symbols", "Balance of opposites in Chinese philosophy.", "Balance, peace, harmony", "“Finding balance ☯️”; “Harmony ☯️”"),
    ("✝️", "Latin Cross", "Symbols", "Symbol of Christianity.", "Faith, Christianity, church", "“Blessings ✝️”; “Faith ✝️”"),
    ("☪️", "Star and Crescent", "Symbols", "Symbol of Islam.", "Islam, faith, tradition", "“Ramadan Kareem ☪️”; “Faith ☪️”"),
    ("☦️", "Orthodox Cross", "Symbols", "Symbol of Orthodox Christianity.", "Faith, tradition, church", "“Orthodox faith ☦️”; “Ancient Cross ☦️”"),
    ("🛐", "Place of Worship", "Symbols", "A person kneeling under a roof.", "Prayer, respect, location", "“Place of prayer 🛐”; “Respectful silence 🛐”"),
    ("⛎", "Ophiuchus", "Symbols", "The thirteenth zodiac sign.", "Astrology, mystery, serpent bearer", "“The 13th sign ⛎”; “Mysterious Ophiuchus ⛎”"),

    # --- MARINE & WATER TRANSPORT (Travel) ---
    ("🛶", "Canoe", "Travel", "Small narrow boat.", "Outdoors, lake, paddling", "“Lake day 🛶”; “Paddling away 🛶”"),
    ("🚤", "Speedboat", "Travel", "Fast motor-driven boat.", "Summer fun, speed, ocean", "“Fast on the water 🚤”; “Lake trip 🚤”"),
    ("⛴️", "Ferry", "Travel", "Large passenger ferry.", "Commuting, travel, sea", "“Take the ferry ⛴️”; “Sea travel ⛴️”"),
    ("🛳️", "Passenger Ship", "Travel", "Large cruise or passenger liner.", "Vacation, cruise, luxury", "“On a cruise 🛳️”; “Ocean liner 🛳️”"),
    ("🛥️", "Motor Boat", "Travel", "Casual motor boat.", "Lake day, fishing, relaxing", "“Boat trip 🛥️”; “Fishing day 🛥️”"),
    ("🚢", "Ship", "Travel", "Generic large sea vessel.", "Shipping, travel, ocean", "“Cargo ship 🚢”; “Setting sail 🚢”"),
    ("⚓", "Anchor", "Travel", "Strong metal anchor.", "Stability, ocean, navy", "“Stay grounded ⚓”; “Nautical vibes ⚓”"),

    # --- MORE ANIMALS & NATURE (Animals) ---
    ("🦬", "Bison", "Animals", "Large North American bison or buffalo.", "Power, nature, wildlife", "“Great plains giant 🦬”; “Wildlife 🦬”"),
    ("🦭", "Seal", "Animals", "Sea dwelling pinniped.", "Cute, water life, nature", "“Barking seal 🦭”; “Ocean cutie 🦭”"),
    ("🦮", "Guide Dog", "Animals", "Service dog for the blind.", "Help, loyalty, accessibility", "“Working dog 🦮”; “Good boy 🦮”"),
    ("🦯", "White Cane", "Objects", "Cane for visually impaired people.", "Accessibility, independence, support", "“Navigating safely 🦯”; “Accessibility 🦯”"),
    ("🦲", "Bald", "Emotions", "Human hair style: bald.", "Identity, fashion, looks", "“Shaved head 🦲”; “Bold move 🦲”"),

    # --- TOOLS & HARDWARE (Objects) ---
    ("🔨", "Hammer", "Objects", "Classic construction hammer.", "Building, home repair, power", "“Hammer it in 🔨”; “Construction day 🔨”"),
    ("🪚", "Hand Saw", "Objects", "Saw for cutting wood.", "Woodworking, DIY, repair", "“Cutting wood 🪚”; “DIY project 🪚”"),
    ("🔩", "Nut and Bolt", "Objects", "Hexagonal metal bolt and nut.", "Engineering, hardware, maintenance", "“Tighten the bolts 🔩”; “Precision work 🔩”"),
    ("⚙️", "Gear", "Objects", "Large industrial gear.", "Technology, engineering, settings", "“Gears turning ⚙️”; “Settings ⚙️”"),
    ("🗜️", "Clamp", "Objects", "Tool for holding items together.", "DIY, repair, woodworking", "“Hold it tight 🗜️”; “Glueing 🗜️”"),
    ("⚖️", "Balance Scale", "Objects", "Mechanical scale for weighing.", "Justice, balance, metrics", "“Weighing the options ⚖️”; “Justice ⚖️”"),
    ("🔗", "Link", "Objects", "Two metal links connected.", "Connections, hyper-links, strength", "“Add a link 🔗”; “Strong connection 🔗”"),
    ("⛓️", "Chains", "Objects", "Multi-link metal chains.", "Strength, bondage, security", "“Heavy duty chains ⛓️”; “Linked up ⛓️”"),

    # --- MORE ACTIVITIES & HOBBIES ---
    ("🛹", "Skateboard", "Activities", "Four-wheeled board for skating.", "Urban sports, freedom, youth", "“Skate or die 🛹”; “Going to the park 🛹”"),
    ("🛼", "Roller Skate", "Activities", "Quad roller skates.", "Fun, retro, exercise", "“Retro skating 🛼”; “Park laps 🛼”"),
    ("🏂", "Snowboarder", "Activities", "Person on a snowboard.", "Winter sports, mountain, speed", "“Shredding the gnar 🏂”; “Powder day 🏂”"),
    ("⛷️", "Skier", "Activities", "Person on skis.", "Winter sports, vacation, speed", "“Hitting the slopes ⛷️”; “Ski trip ⛷️”"),
    ("🛷", "Sled", "Activities", "Winter sled or toboggan.", "Winter fun, snow, kids", "“Sledding time! 🛷”; “Snow day 🛷”"),

    # --- MISC CATEGORIES ---
    ("🕯️", "Candle", "Objects", "Burning wax candle.", "Light, memory, atmosphere", "“Cozy night 🕯️”; “In memory 🕯️”"),
    ("🚬", "Cigarette", "Objects", "Burning cigarette.", "Smoking, health warning, grit", "“Smoke break 🚬”; “Health alert 🚬”"),
    ("⚰️", "Coffin", "Objects", "Traditional burial coffin.", "Memory, spooky, loss", "“Rest in peace ⚰️”; “Halloween ⚰️”"),
    ("⚱️", "Funeral Urn", "Objects", "Vessel for ashes.", "Memory, loss, peace", "“Fond memories ⚱️”; “Resting place ⚱️”"),
    ("🗿", "Moai", "Travel", "Easter Island stone statue.", "Mystery, stoicism, travel", "“Grand Moai 🗿”; “Unsolved mystery 🗿”"),
    ("🧿", "Nazar Amulet", "Symbols", "Blue eye protection amulet.", "Protection, luck, tradition", "“Safe and sound 🧿”; “Good vibes 🧿”"),
    ("🪬", "Hamsa", "Symbols", "Hand of Fatima symbol.", "Protection, faith, tradition", "“Hamsa hand 🪬”; “Protected 🪬”"),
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

print(f"✅ Reaching Goal: Added {added_count} new entries. Total DB Size: {len(emojis)} base emojis.")
