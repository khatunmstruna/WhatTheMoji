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

# Final 20 to cross 1000 for sure
new_emojis_metadata = [
    ("0️⃣", "Keycap Digit Zero", "Symbols", "Number zero symbol.", "Numbers, counting, lists", "“Number zero 0️⃣”; “Starting point 0️⃣”"),
    ("1️⃣", "Keycap Digit One", "Symbols", "Number one symbol.", "Numbers, winning, first place", "“Number one 1️⃣”; “First place 1️⃣”"),
    ("2️⃣", "Keycap Digit Two", "Symbols", "Number two symbol.", "Numbers, options, second place", "“Number two 2️⃣”; “Option two 2️⃣”"),
    ("3️⃣", "Keycap Digit Three", "Symbols", "Number three symbol.", "Numbers, lists, third place", "“Number three 3️⃣”; “Step three 3️⃣”"),
    ("4️⃣", "Keycap Digit Four", "Symbols", "Number four symbol.", "Numbers, counting", "“Number four 4️⃣”; “Four items 4️⃣”"),
    ("5️⃣", "Keycap Digit Five", "Symbols", "Number five symbol.", "Numbers, counting, high five vibes", "“Number five 5️⃣”; “Top five 5️⃣”"),
    ("6️⃣", "Keycap Digit Six", "Symbols", "Number six symbol.", "Numbers, counting", "“Number six 6️⃣”; “Rule six 6️⃣”"),
    ("7️⃣", "Keycap Digit Seven", "Symbols", "Number seven symbol.", "Numbers, luck, counting", "“Lucky seven 7️⃣”; “Number seven 7️⃣”"),
    ("8️⃣", "Keycap Digit Eight", "Symbols", "Number eight symbol.", "Numbers, counting", "“Number eight 8️⃣”; “Eight ball 8️⃣”"),
    ("9️⃣", "Keycap Digit Nine", "Symbols", "Number nine symbol.", "Numbers, counting", "“Number nine 9️⃣”; “Final countdown 9️⃣”"),
    ("🔟", "Keycap Digit Ten", "Symbols", "Number ten symbol.", "Numbers, perfect score, top ten", "“Perfect ten 🔟”; “Top ten 🔟”"),
    ("🏧", "ATM Sign", "Symbols", "Automated Teller Machine sign.", "Money, banking, cash", "“Need an ATM 🏧”; “Cash machine 🏧”"),
    ("🚮", "Litter in Bin Sign", "Symbols", "Sign for throwing trash away.", "Cleanliness, rules, environment", "“Trash bin 🚮”; “Keep it clean 🚮”"),
    ("🚰", "Potable Water", "Symbols", "Sign for drinking water.", "Thirst, hydration, utilities", "“Drinking water 🚰”; “Hydration station 🚰”"),
    ("♿", "Wheelchair Symbol", "Symbols", "Accessibility symbol.", "Access, help, inclusion", "“Accessible ramp ♿”; “Support ♿”"),
    ("🚹", "Men's Room", "Symbols", "Men's bathroom sign.", "Location, service, public", "“Men’s room 🚹”; “Gentlemen 🚹”"),
    ("🚺", "Women's Room", "Symbols", "Women's bathroom sign.", "Location, service, public", "“Women’s room 🚺”; “Ladies 🚺”"),
    ("🚻", "Restroom", "Symbols", "Generic restroom sign.", "Location, service, public", "“Restrooms 🚻”; “Public service 🚻”"),
    ("🚼", "Baby Symbol", "Symbols", "Sign for babies or changing room.", "Family, baby, service", "“Changing station 🚼”; “Baby zone 🚼”"),
    ("🚭", "No Smoking", "Symbols", "No smoking sign.", "Rules, health, clean air", "“No smoking 🚭”; “Smoke free 🚭”"),
]

# Guarantee uniqueness again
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

print(f"✅ Final Push: Added {added_count} new entries. Total DB Size: {len(emojis)} base emojis.")
