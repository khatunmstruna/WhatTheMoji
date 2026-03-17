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

# The final 100+ to guarantee we cross 1000
new_emojis_metadata = [
    # --- PROFESSIONS & PEOPLE (Emotions/People) ---
    ("🧑‍⚕️", "Health Worker", "Emotions", "Generic health professional or doctor.", "Medicine, health, care", "“Seeing the doctor 🧑‍⚕️”; “Health check 🧑‍⚕️”"),
    ("🧑‍🎓", "Student", "Emotions", "Generic student in a graduation cap.", "Education, school, graduation", "“Proud student 🧑‍🎓”; “Learning every day 🧑‍🎓”"),
    ("🧑‍🏫", "Teacher", "Emotions", "Generic teacher in front of a board.", "Education, teaching, knowledge", "“Best teacher 🧑‍🏫”; “Back to school 🧑‍🏫”"),
    ("🧑‍⚖️", "Judge", "Emotions", "Generic judge with a gavel.", "Law, justice, court", "“Justice is served 🧑‍⚖️”; “In court 🧑‍⚖️”"),
    ("🧑‍🌾", "Farmer", "Emotions", "Generic farmer with a pitchfork.", "Agriculture, food, rural life", "“Hard at work 🧑‍🌾”; “Farm life 🧑‍🌾”"),
    ("🧑‍🍳", "Cook", "Emotions", "Generic chef or cook.", "Cooking, food, kitchen", "“Chef’s special 🧑‍🍳”; “Dinner time 🧑‍🍳”"),
    ("🧑‍🔧", "Mechanic", "Emotions", "Generic repair person with a wrench.", "Repairs, cars, hard work", "“Fixing the car 🧑‍🔧”; “Handyman 🧑‍🔧”"),
    ("🧑‍🏭", "Factory Worker", "Emotions", "Generic factory or industrial worker.", "Industry, manufacturing, work", "“On the line 🧑‍🏭”; “Industrial work 🧑‍🏭”"),
    ("🧑‍💼", "Office Worker", "Emotions", "Generic business professional.", "Work, corporate, office life", "“Office hours 🧑‍💼”; “Corporate life 🧑‍💼”"),
    ("🧑‍🔬", "Scientist", "Emotions", "Generic scientist with a flask.", "Science, research, discovery", "“In the lab 🧑‍🔬”; “New discovery 🧑‍🔬”"),
    ("🧑‍💻", "Technologist", "Emotions", "Generic person working on a laptop.", "Coding, tech, remote work", "“Coding session 🧑‍💻”; “Tech life 🧑‍💻”"),
    ("🧑‍🎤", "Singer", "Emotions", "Generic singer with a microphone.", "Music, talent, performance", "“On stage 🧑‍🎤”; “Rock star 🧑‍🎤”"),
    ("🧑‍🎨", "Artist", "Emotions", "Generic artist with a palette.", "Creativity, painting, art", "“Painting a masterpiece 🧑‍🎨”; “Creative soul 🧑‍🎨”"),
    ("🧑‍✈️", "Pilot", "Emotions", "Generic airplane pilot.", "Travel, aviation, flying", "“Captain speaking 🧑‍✈️”; “Ready for takeoff 🧑‍✈️”"),
    ("🧑‍🚀", "Astronaut", "Emotions", "Generic person in a spacesuit.", "Space, science, exploration", "“Moon mission 🧑‍🚀”; “Deep space 🧑‍🚀”"),
    ("🧑‍🚒", "Firefighter", "Emotions", "Generic firefighter in gear.", "Brave, safety, emergency", "“Fire brigade 🧑‍🚒”; “To the rescue 🧑‍🚒”"),
    ("👮", "Police Officer", "Emotions", "Generic police officer.", "Safety, law, order", "“Serve and protect 👮”; “Police presence 👮”"),
    ("🕵️", "Detective", "Emotions", "Person in a trench coat with a magnifying glass.", "Mystery, investigation, secrets", "“Case closed 🕵️”; “Investigating 🕵️”"),
    ("💂", "Guard", "Emotions", "Generic royal guard with a tall hat.", "Duty, protection, tradition", "“Royal guard 💂”; “On duty 💂”"),
    ("👷", "Construction Worker", "Emotions", "Generic worker in a hard hat.", "Building, growth, work site", "“Under construction 👷”; “Hard hat zone 👷”"),

    # --- OFFICE & DATA SYMBOLS (Symbols) ---
    ("📈", "Chart Increasing", "Symbols", "Graph with an upward trend.", "Growth, success, business", "“Profits are up 📈”; “Going to the moon 📈”"),
    ("📉", "Chart Decreasing", "Symbols", "Graph with a downward trend.", "Loss, decline, cooling off", "“Market is down 📉”; “Cooling off 📉”"),
    ("📊", "Bar Chart", "Symbols", "Simple vertical bar graph.", "Data, statistics, analysis", "“Look at the stats 📊”; “Analysis complete 📊”"),
    ("📅", "Calendar", "Symbols", "Generic daily calendar.", "Dates, planning, time", "“Save the date 📅”; “Mark your calendar 📅”"),
    ("📆", "Tear-off Calendar", "Symbols", "Spiral or tear-off calendar.", "Events, schedule, planning", "“Check the date 📆”; New event 📆”"),
    ("🗓️", "Spiral Calendar", "Symbols", "Detailed spiral calendar.", "Planning, deadlines, time", "“Busy month 🗓️”; “Stay organized 🗓️”"),
    ("📇", "Card Index", "Symbols", "Professional card index or Rolodex.", "Contacts, networking, data", "“My connections 📇”; “Finding contacts 📇”"),
    ("🗃️", "Card File Box", "Symbols", "Storage box for index cards.", "Archive, organization, memory", "“Archive files 🗃️”; “Keeping records 🗃️”"),
    ("🗄️", "File Cabinet", "Symbols", "Vertical office file cabinet.", "Work, corporate, structure", "“Filing it away 🗄️”; “Office storage 🗄️”"),
    ("📋", "Clipboard", "Symbols", "Writing board with a clip.", "Lists, checking, tasks", "“Checklist done 📋”; “Task list 📋”"),
    ("🔚", "End Arrow", "Symbols", "Arrow with 'END' text.", "Finish, conclusion, direction", "“At the end 🔚”; “The finish line 🔚”"),
    ("🔙", "Back Arrow", "Symbols", "Arrow with 'BACK' text.", "Return, history, reversing", "“Go back 🔙”; “Historical context 🔙”"),
    ("🔛", "On! Arrow", "Symbols", "Two-way arrow with 'ON!' text.", "Ready, active, operational", "“It’s on! 🔛”; “System active 🔛”"),
    ("🔝", "Top Arrow", "Symbols", "Arrow with 'TOP' text.", "Peak, best, highest", "“At the top 🔝”; “Best of the best 🔝”"),
    ("🔜", "Soon Arrow", "Symbols", "Arrow with 'SOON' text.", "Future, coming, waiting", "“Coming soon 🔜”; “Almost there 🔜”"),

    # --- MORE SYMBOLS & MEDIA ---
    ("🔊", "Speaker High Volume", "Symbols", "Speaker with sound waves.", "Loud music, alert, noise", "“Turn it up! 🔊”; “Loud and proud 🔊”"),
    ("🔉", "Speaker Medium Volume", "Symbols", "Speaker with one sound wave.", "Music, volume, audio", "“Hearing clear 🔉”; “Adjusting sound 🔉”"),
    ("🔈", "Speaker Low Volume", "Symbols", "Speaker without sound waves.", "Soft music, quiet, audio", "“Stay quiet 🔈”; “Low volume 🔈”"),
    ("🔇", "Muted Speaker", "Symbols", "Speaker with a red slash.", "Silence, no sound, quiet", "“Keep quiet 🔇”; “Muted 🔇”"),
    ("🎚️", "Level Slider", "Symbols", "Professional audio mixer slider.", "Control, tech, adjustment", "“Fine tuning 🎚️”; “Mixer settings 🎚️”"),
    ("🎛️", "Control Knobs", "Symbols", "Audio mixer control knobs.", "Adjustment, tech, professional", "“Dialing it in 🎛️”; “Control center 🎛️”"),
    ("🎙️", "Studio Microphone", "Symbols", "Professional recording microphone.", "Podcast, radio, recording", "“On the air 🎙️”; “Recording session 🎙️”"),
    ("📻", "Radio", "Symbols", "Vintage style radio.", "Music, news, old school", "“Listen to the radio 📻”; “Classic vibes 📻”"),
    ("📯", "Postal Horn", "Symbols", "European style post horn.", "Mail, alerts, tradition", "“The horn sounds 📯”; “Traditional alert 📯”"),
    ("🔔", "Bell", "Symbols", "Golden ringing bell.", "Alerts, notifications, sound", "“Ding dong! 🔔”; “Notification 🔔”"),
    ("🔕", "Bell with Slash", "Symbols", "No sound or notifications bell.", "Silence, focus, do not disturb", "“Do not disturb 🔕”; “Silence please 🔕”"),

    # --- MORE NATURE ---
    ("🌕", "Full Moon", "Travel", "A bright, fully illuminated moon.", "Spooky vibes, night beauty, lunar calendar", "“Full moon party 🌕”; “Beautiful sky 🌕”"),
    ("🌙", "Crescent Moon", "Travel", "A thin sliver of the moon.", "Dreamy vibes, night, bedtime", "“Goodnight 🌙”; “Sweet dreams 🌙”"),
    ("🌚", "New Moon Face", "Travel", "Personified dark moon face.", "Sassy, sneaky, or night vibes", "“I see you 🌚”; “Sneaky 🌚”"),
    ("🌟", "Glowing Star", "Symbols", "A bright, sparkling star.", "Excellence, beauty, magic", "“You’re a star 🌟”; “Magic night 🌟”"),
    ("🌠", "Shooting Star", "Symbols", "A falling star in the sky.", "Wishes, luck, rare moments", "“Make a wish 🌠”; “Caught a falling star 🌠”"),
    ("☁️", "Cloud", "Travel", "A simple white cloud.", "Weather, sky, feeling 'cloudy'", "“Overcast today ☁️”; “Sky watching ☁️”"),
    ("⛅", "Sun Behind Cloud", "Travel", "Sun partially hidden by clouds.", "Partly sunny weather, mild day", "“A bit of sun ⛅”; “Nice day ⛅”"),
    ("🌈", "Rainbow", "Symbols", "Colorful arc in the sky.", "Hope, luck, diversity, pride", "“After the storm 🌈”; “Beautiful colors 🌈”"),
    ("⚡", "High Voltage", "Symbols", "Fast lightning bolt.", "Energy, speed, shock", "“Fast as lightning ⚡”; “Electric energy ⚡”"),
    ("❄️", "Snowflake", "Symbols", "Unique crystal of ice.", "Cold, winter, uniqueness", "“Stay cool ❄️”; “Snowy day ❄️”"),
    ("🔥", "Fire", "Symbols", "Hot burning flame.", "Heat, passion, 'lit', danger", "“On fire! 🔥”; “Stay warm 🔥”"),
    ("💧", "Droplet", "Symbols", "Single drop of water.", "Water, sweat, thirst", "“Stay hydrated 💧”; “A drop of rain 💧”"),
    ("🌊", "Water Wave", "Travel", "Powerful ocean wave.", "Ocean, surfing, nature's power", "“Catch a wave 🌊”; “Powerful sea 🌊”"),

    # --- MORE ACTIVITIES & HOBBIES ---
    ("🪕", "Banjo", "Activities", "Folk musical instrument.", "Music, country vibes, talent", "“Bluegrass music 🪕”; “Banjo session 🪕”"),
    ("🪘", "Long Drum", "Activities", "Conga or traditional long drum.", "Rhythm, world music, energy", "“Tribal beat 🪘”; “Drum circle 🪘”"),
    ("🪁", "Kite", "Activities", "Flying toy on a string.", "Freedom, wind, childhood", "“Fly high 🪁”; “Kite day 🪁”"),
    ("🧶", "Yarn", "Activities", "Ball of knitting wool.", "Hobbies, cozy, creativity", "“Knitting project 🧶”; “Staying cozy 🧶”"),
    ("🧵", "Thread", "Activities", "Spool of sewing thread.", "Fixing, sewing, detail", "“Mending clothes 🧵”; “Sewing project 🧵”"),
    ("🎨", "Artist Palette", "Activities", "Paint board for mixing colors.", "Creativity, hobby, talent", "“Creation time 🎨”; “Paint the world 🎨”"),
    ("🎭", "Performing Arts", "Activities", "Comedy and tragedy masks.", "Theater, drama, acting", "“Show time 🎭”; “Thespian life 🎭”"),
    ("🎤", "Microphone", "Activities", "Singing or speaking tool.", "Singing, karaoke, podcasts", "“Mic check 🎤”; “Let’s sing! 🎤”"),
    ("🎧", "Headphones", "Activities", "Modern audio headphones.", "Privacy, music, focus", "“In the zone 🎧”; “New playlist 🎧”"),
    ("🎬", "Clapper Board", "Activities", "Film production tool.", "Movies, acting, Hollywood", "“Lights, camera, action! 🎬”; “Movie night 🎬”"),
    ("🎼", "Musical Score", "Activities", "Written music notes.", "Composing, sheet music, serious study", "“Writing a masterpiece 🎼”; “Classical music 🎼”"),
    ("🎹", "Keyboard", "Activities", "Piano keys.", "Music, talent, practice", "“Piano chords 🎹”; “Musical skill 🎹”"),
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
