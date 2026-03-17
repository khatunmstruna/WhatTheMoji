import json
import os
import random

db_file = 'custom_emojis.json'

if os.path.exists(db_file):
    with open(db_file, 'r', encoding='utf-8') as f:
        emojis = json.load(f)
else:
    emojis = []

# New data for Sports & Activities
new_data = """| ⚽     | Soccer Ball               | Sports & Activities | Standard black-and-white football. Represents the sport of soccer/football, teamwork, or sports in general. | Talking about soccer games, playing, or watching | “Let’s play ⚽”; “Soccer match ⚽”       |
| 🏀    | Basketball                | Sports & Activities | Orange ball with black lines. Represents basketball sport, athleticism, or games.                           | Playing basketball, sports                       | “Basketball game 🏀”; “Shoot hoops 🏀” |
| 🏈    | American Football         | Sports & Activities | Brown football with white stripes. Represents NFL, sports, or athletic events.                              | Watching games, playing                          | “Football game 🏈”; “Touchdown 🏈”     |
| ⚾     | Baseball                  | Sports & Activities | White ball with red stitching. Represents baseball sport or games.                                          | Playing, watching baseball                       | “Baseball match ⚾”; “Hit a home run ⚾” |
| 🥎    | Softball                  | Sports & Activities | Yellow ball similar to baseball. Represents softball sport or practice.                                     | Sports, games                                    | “Softball game 🥎”; “Practice 🥎”      |
| 🏐    | Volleyball                | Sports & Activities | White ball with pattern. Represents volleyball, teamwork, or beach sports.                                  | Playing volleyball, beach games                  | “Beach volleyball 🏐”; “Spike 🏐”      |
| 🏉    | Rugby Football            | Sports & Activities | Oval ball. Represents rugby sport or games.                                                                 | Rugby, sports                                    | “Rugby match 🏉”; “Try 🏉”             |
| 🎾    | Tennis                    | Sports & Activities | Green tennis ball. Represents tennis sport, outdoor activity, or competition.                               | Tennis matches, playing                          | “Tennis match 🎾”; “Serve 🎾”          |
| 🏓    | Ping Pong                 | Sports & Activities | Small paddle ball. Represents table tennis or casual indoor games.                                          | Playing ping pong                                | “Ping pong 🏓”; “Game night 🏓”        |
| 🏸    | Badminton                 | Sports & Activities | Shuttlecock and racket. Represents badminton sport or indoor/outdoor play.                                  | Sports, games                                    | “Badminton match 🏸”; “Play 🏸”        |
| 🥅    | Goal Net                  | Sports & Activities | Soccer or hockey net. Represents scoring, goals, or sports.                                                 | Sports discussions, scoring                      | “Score 🥅”; “Goal 🥅”                  |
| 🏒    | Ice Hockey                | Sports & Activities | Hockey stick and puck. Represents ice hockey sport or winter activities.                                    | Sports, ice hockey                               | “Hockey game 🏒”; “Puck 🏒”            |
| 🏑    | Field Hockey              | Sports & Activities | Field hockey stick and ball. Represents hockey sport on field.                                              | Sports, games                                    | “Field hockey 🏑”; “Match 🏑”          |
| 🥍    | Lacrosse                  | Sports & Activities | Lacrosse stick and ball. Represents lacrosse sport or team games.                                           | Sports, lacrosse                                 | “Lacrosse match 🥍”; “Play 🥍”         |
| 🏏    | Cricket                   | Sports & Activities | Bat and ball. Represents cricket sport, international games.                                                | Cricket match, sport                             | “Cricket game 🏏”; “Score 🏏”          |
| 🥊    | Boxing Glove              | Sports & Activities | Represents boxing, combat sports, or fitness.                                                               | Boxing, fighting, exercise                       | “Training 🥊”; “Boxing match 🥊”       |
| 🥋    | Martial Arts Uniform      | Sports & Activities | Represents judo, karate, taekwondo, or martial arts.                                                        | Martial arts, self-discipline                    | “Karate class 🥋”; “Dojo 🥋”           |
| 🥌    | Curling Stone             | Sports & Activities | Stone used in curling. Represents winter sport or competitions.                                             | Curling, winter sports                           | “Curling 🥌”; “Slide 🥌”               |
| 🛷    | Sled                      | Sports & Activities | Represents sledding or winter fun.                                                                          | Winter, snow, recreation                         | “Sledding 🛷”; “Snow fun 🛷”           |
| ⛷️    | Skier                     | Sports & Activities | Person skiing. Represents winter sports, skiing or slopes.                                                  | Skiing, winter vacations                         | “Ski trip ⛷️”; “Hit the slopes ⛷️”     |
| 🏂    | Snowboarder               | Sports & Activities | Person snowboarding. Represents winter sports or adventure.                                                 | Snowboarding, skiing                             | “Snowboard 🏂”; “Snow slopes 🏂”       |
| 🏋️   | Weight Lifter             | Sports & Activities | Person lifting weights. Represents fitness, gym, or strength.                                               | Exercise, training                               | “Gym time 🏋️”; “Lift weights 🏋️”     |
| 🤼    | People Wrestling          | Sports & Activities | Two people wrestling. Represents combat sport, competition, or strength.                                    | Wrestling, sports                                | “Wrestling match 🤼”; “Competition 🤼” |
| 🤸    | Person Cartwheeling       | Sports & Activities | Person performing a cartwheel. Represents gymnastics, flexibility, or fun.                                  | Gymnastics, playful activity                     | “Cartwheel 🤸”; “Gym fun 🤸”           |
| ⛹️    | Person Bouncing Ball      | Sports & Activities | Represents playing basketball or sport activity.                                                            | Sports, play                                     | “Basketball ⛹️”; “Game ⛹️”             |
| 🤾    | Person Playing Handball   | Sports & Activities | Represents playing handball, active games, or exercise.                                                     | Sports, team games                               | “Handball 🤾”; “Match 🤾”              |
| 🏌️   | Golfer                    | Sports & Activities | Person swinging golf club. Represents golf sport, leisure, or precision.                                    | Golfing, recreation                              | “Golf time 🏌️”; “Swing 🏌️”           |
| 🏇    | Horse Racing              | Sports & Activities | Person riding horse in a race. Represents equestrian sports or racing.                                      | Horse racing, sports                             | “Race day 🏇”; “Horse riding 🏇”       |
| 🧗    | Climber                   | Sports & Activities | Person climbing a rock or mountain. Represents adventure, sport, or challenge.                              | Climbing, outdoor activity                       | “Rock climbing 🧗”; “Adventure 🧗”     |
| 🚣    | Person Rowing Boat        | Sports & Activities | Rowing a boat. Represents water sport, exercise, or leisure.                                                | Rowing, boating                                  | “Row the boat 🚣”; “Exercise 🚣”       |
| 🏊    | Swimmer                   | Sports & Activities | Person swimming. Represents swimming sport or leisure activity.                                             | Pool, beach, exercise                            | “Swimming 🏊”; “Pool time 🏊”          |
| 🤽    | Person Playing Water Polo | Sports & Activities | Water sport activity. Represents water polo or athletic play.                                               | Sports, water games                              | “Water polo 🤽”; “Team game 🤽”        |
| 🚴    | Bicyclist                 | Sports & Activities | Person riding bicycle. Represents cycling, exercise, or travel.                                             | Exercise, commute                                | “Bike ride 🚴”; “Cycle 🚴”             |
| 🚵    | Mountain Biker            | Sports & Activities | Person riding mountain bike. Represents outdoor adventure or sports.                                        | Cycling, outdoors                                | “Mountain biking 🚵”; “Trail ride 🚵”  |
| 🤹    | Person Juggling           | Sports & Activities | Represents juggling, skill, or entertainment.                                                               | Circus, fun, skill                               | “Juggling 🤹”; “Perform 🤹”            |
| 🏹    | Bow and Arrow             | Sports & Activities | Represents archery, hunting, or precision sports.                                                           | Archery, sport, target                           | “Archery 🏹”; “Aim 🏹”                 |
| 🎣    | Fishing Pole              | Sports & Activities | Rod with hook. Represents fishing, outdoor activity, or leisure.                                            | Fishing, relaxation                              | “Fishing 🎣”; “Catch fish 🎣”          |
| 🤿    | Diving Mask               | Sports & Activities | Scuba diving or snorkeling mask. Represents underwater sports or exploration.                               | Diving, snorkeling                               | “Dive 🤿”; “Underwater 🤿”             |
| 🏆    | Trophy                    | Sports & Activities | Award cup. Represents achievement, victory, or competitions.                                                | Winning, achievements                            | “Champion 🏆”; “Victory 🏆”            |
| 🥇    | Gold Medal                | Sports & Activities | First place medal. Represents top achievement, competition, or excellence.                                  | Winning, contests                                | “Gold medal 🥇”; “First place 🥇”      |
| 🥈    | Silver Medal              | Sports & Activities | Second place award. Represents achievement, contests, or sports.                                            | Recognition, contests                            | “Silver medal 🥈”; “Runner up 🥈”      |
| 🥉    | Bronze Medal              | Sports & Activities | Third place award. Represents achievement, contests, or sports.                                             | Recognition, contests                            | “Bronze medal 🥉”; “Achievement 🥉”    |
| 🏅    | Sports Medal              | Sports & Activities | Generic medal. Represents athletic accomplishment or award.                                                 | Sports, contests                                 | “Earned a medal 🏅”; “Achievement 🏅”  |
| 🎖️   | Military Medal            | Sports & Activities | Award medal for honor or achievement. Represents recognition or merit.                                      | Awards, honors                                   | “Awarded 🎖️”; “Achievement 🎖️”       |
| 🎗️   | Reminder Ribbon           | Sports & Activities | Awareness ribbon. Represents remembrance, support, or causes.                                               | Awareness, causes                                | “Support 🎗️”; “Remember 🎗️”          |
| 🏵️   | Rosette                   | Sports & Activities | Decorative badge. Represents honor, achievements, or awards.                                                | Awards, decoration                               | “Winner 🏵️”; “Achievement 🏵️”        |
| 🎫    | Ticket                    | Sports & Activities | Admission ticket. Represents events, entertainment, or entry.                                               | Concerts, sports events                          | “Got a ticket 🎫”; “Event 🎫”          |
| 🎟️   | Admission Tickets         | Sports & Activities | Multiple tickets. Represents attending events, shows, or sports.                                            | Entry, events                                    | “Tickets 🎟️”; “Concert 🎟️”           |"""

# Simplified category mapping
ui_category_map = {
    "Smileys & Emotion": "Emotions",
    "People & Body": "Emotions",
    "Animals & Nature": "Animals",
    "Food & Drink": "Food",
    "Beverages & Sweets": "Food",
    "Objects": "Objects",
    "Activities & Sports": "Activities",
    "Sports & Activities": "Activities",
    "Travel & Places": "Travel"
}

lines = new_data.strip().split('\n')
for line in lines:
    if not line.strip().startswith('|'): continue
    parts = [p.strip() for p in line.split('|')]
    if len(parts) < 6: continue
    emoji = parts[1]
    name = parts[2]
    category_raw = parts[3]
    meaning = parts[4]
    usage = parts[5]
    examples = parts[6]
    
    if emoji == 'Emoji' or emoji.startswith('---') or emoji == '': continue
    
    category = ui_category_map.get(category_raw, "Activities")
    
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

# Update related
grouped_by_cat = {}
for e in emojis:
    cat = e['category']
    if cat not in grouped_by_cat:
        grouped_by_cat[cat] = []
    grouped_by_cat[cat].append(e['unicode'])

for emj in emojis:
    cat = emj['category']
    same_cat = grouped_by_cat[cat]
    k = min(9, len(same_cat))
    sample = random.sample(same_cat, k)
    related = [x for x in sample if x != emj['unicode']]
    emj['related'] = related[:8]

with open(db_file, 'w', encoding='utf-8') as f:
    json.dump(emojis, f, indent=2, ensure_ascii=False)

with open('emojis.js', 'w', encoding='utf-8') as f:
    f.write('const EMOJI_DATA = ' + json.dumps(emojis, indent=2, ensure_ascii=False) + ';\n')

print(f"✅ Extracted and updated database with Detailed Sports & Activities. Total DB Size: {len(emojis)} base emojis.")
