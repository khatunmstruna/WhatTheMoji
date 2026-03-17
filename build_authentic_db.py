import json
import urllib.request
import random
import os

url = 'https://raw.githubusercontent.com/github/gemoji/master/db/emoji.json'
print("Fetching authentic emoji database from gemoji...")
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode('utf-8'))
except Exception as e:
    print(f"Error fetching data: {e}")
    exit(1)

emoji_list = []

for item in data:
    emoji = item.get('emoji')
    if not emoji:
        continue # Skip if no character
    
    version = item.get('unicode_version', '15.0')
    if not version:
        version = '15.0'
    try:
        v_float = float(str(version).split('.')[0] + '.' + str(version).split('.')[1]) if '.' in str(version) else float(version)
        if v_float > 15.0:
            continue
    except ValueError:
        pass

    desc = item.get('description', '').title()
    category = item.get('category', 'Symbols')
    tags = item.get('tags', [])
    aliases = item.get('aliases', [])
    
    mapped_category = "Symbols"
    if any(k in category for k in ['Smileys', 'Emotion', 'People', 'Body']):
        mapped_category = "Emotions"
    elif any(k in category for k in ['Food', 'Drink']):
        mapped_category = "Food"
    elif any(k in category for k in ['Animals', 'Nature']):
        mapped_category = "Animals"
    elif any(k in category for k in ['Objects']):
        mapped_category = "Objects"

    # Create authentic, grammatically correct explanations based on metadata tags
    explanation = f"The {desc} emoji."
    if tags:
        if len(tags) > 1:
            explanation += f" It generally represents concepts and sentiments closely related to {', '.join(tags[:-1])}, and {tags[-1]}."
        else:
            explanation += f" It generally represents concepts closely related to {tags[0]}."
    elif aliases:
        explanation += f" It is also commonly referenced by the alias '{aliases[0]}'."

    # Construct intelligent usage instructions based on real category context
    usage = f"Typically used in digital conversations when referring to {desc.lower()}."
    if mapped_category == "Emotions" and tags:
        usage = f"Commonly used to express interpersonal feelings, especially those related to {tags[0]}."
    elif mapped_category == "Food" and tags:
        usage = f"Used when discussing or craving food, specifically {tags[0]}."
    elif mapped_category == "Animals":
        animal_trait = tags[0] if tags else desc.lower()
        usage = f"Used in discussions concerning wildlife, nature, or anything involving the {animal_trait}."

    emoji_list.append({
        "unicode": emoji,
        "name": desc,
        "explanation": explanation,
        "usage": usage,
        "category": mapped_category,
        "related": []
    })

# Precompute related emojis for the "Related" section in the UI
grouped_by_cat = {}
for e in emoji_list:
    cat = e['category']
    if cat not in grouped_by_cat:
        grouped_by_cat[cat] = []
    grouped_by_cat[cat].append(e['unicode'])

for emj in emoji_list:
    cat = emj['category']
    same_cat = grouped_by_cat[cat]
    
    k = min(9, len(same_cat))
    sample = random.sample(same_cat, k)
    
    related = [x for x in sample if x != emj['unicode']]
    emj['related'] = related[:8]

output_file = 'emojis.js'
with open(output_file, 'w', encoding='utf-8') as f:
    f.write('const EMOJI_DATA = ' + json.dumps(emoji_list, indent=2) + ';\n')

print(f"Successfully generated {output_file} with {len(emoji_list)} highly authentic base emojis.")
