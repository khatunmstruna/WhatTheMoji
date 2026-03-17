import json
import os

db_file = 'custom_emojis.json'

if os.path.exists(db_file):
    with open(db_file, 'r', encoding='utf-8') as f:
        emojis = json.load(f)
else:
    print("Database not found!")
    exit()

background_set = {'😂', '❤️', '🔥', '✨', '🍎', '🐱', '🎈', '🍕', '🚀', '🌈', '🌟', '🎵', '🍒', '🌻', '🎉', '🍔', '🍦', '🚗', '✈️', '🏔️', '💡', '🎮', '🍩', '🍣', '🚲', '⚡', '💎', '🦄', '🌮', '🪐'}

updated_count = 0
for e in emojis:
    if e['unicode'] in background_set:
        e['category'] = 'Background'
        updated_count += 1

with open(db_file, 'w', encoding='utf-8') as f:
    json.dump(emojis, f, indent=2, ensure_ascii=False)

with open('emojis.js', 'w', encoding='utf-8') as f:
    f.write('const EMOJI_DATA = ' + json.dumps(emojis, indent=2, ensure_ascii=False) + ';\n')

print(f"✅ Updated {updated_count} emojis to 'Background' category.")
