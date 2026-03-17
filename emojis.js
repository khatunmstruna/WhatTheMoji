const EMOJI_DATA = [
  {
    "unicode": "😀",
    "name": "Grinning Face",
    "explanation": "Represents a broadly smiling face showing teeth. Expresses general happiness, friendliness, excitement, or positivity.",
    "usage": "Greeting someone, showing joy, softening messages",
    "category": "Emotions",
    "related": [
      "👇",
      "🫶",
      "🏃♀️",
      "🕺",
      "😪",
      "😝",
      "🧑‍🔧",
      "😠"
    ],
    "example": "“Great to see you today 😀”; “I finally finished the project 😀”"
  },
  {
    "unicode": "😃",
    "name": "Grinning Face With Big Eyes",
    "explanation": "A face with a big open smile and wide eyes, showing excitement or enthusiasm. Slightly more energetic than 😀.",
    "usage": "Expressing excitement, joy, or positive surprise",
    "category": "Emotions",
    "related": [
      "👶",
      "😀",
      "🧑🏭",
      "👾",
      "✍️",
      "😙",
      "👲",
      "🧑‍✈️"
    ],
    "example": "“I aced the test 😃”; “So happy to hear this 😃”"
  },
  {
    "unicode": "😄",
    "name": "Grinning Face With Smiling Eyes",
    "explanation": "A happy face with eyes smiling, showing genuine happiness or pleasure.",
    "usage": "Sharing good news, responding to humor",
    "category": "Emotions",
    "related": [
      "🧑‍💻",
      "🥹",
      "🧑‍🎤",
      "😘",
      "😑",
      "😜",
      "👧",
      "🤖"
    ],
    "example": "“Loved your message 😄”; “This is amazing 😄”"
  },
  {
    "unicode": "😁",
    "name": "Beaming Face With Smiling Eyes",
    "explanation": "Shows a wide, beaming grin with closed smiling eyes. Represents extreme happiness, satisfaction, or excitement.",
    "usage": "Celebrating, showing delight, enthusiastic response",
    "category": "Emotions",
    "related": [
      "🧑‍🎓",
      "🫲",
      "🧑💼",
      "🤨",
      "👺",
      "😄",
      "☝️",
      "🤞"
    ],
    "example": "“I got the job 😁”; “Best day ever 😁”"
  },
  {
    "unicode": "😆",
    "name": "Grinning Squinting Face",
    "explanation": "Face grinning with tightly closed eyes, often showing laughter or playful delight.",
    "usage": "Reacting to jokes, teasing, laughing",
    "category": "Emotions",
    "related": [
      "🧕",
      "👫",
      "🧑🎓",
      "🫠",
      "😀",
      "💪",
      "🫶",
      "🤫"
    ],
    "example": "“That joke was hilarious 😆”; “Stop it 😆”"
  },
  {
    "unicode": "😅",
    "name": "Grinning Face With Sweat",
    "explanation": "Smiling face with a sweat drop, expressing relief, nervousness, or mild embarrassment.",
    "usage": "Lightly embarrassed, relieved, awkward situations",
    "category": "Emotions",
    "related": [
      "🫰",
      "🧒",
      "🧍",
      "🧑🎓",
      "🥵",
      "💅",
      "👻",
      "😗"
    ],
    "example": "“Finally submitted the report 😅”; “Oops 😅”"
  },
  {
    "unicode": "😂",
    "name": "Face With Tears of Joy",
    "explanation": "Laughing face with tears streaming from eyes. Represents uncontrollable laughter or something extremely funny.",
    "usage": "Reacting to jokes, memes, or hilarious situations",
    "category": "Background",
    "related": [
      "🧑‍💼",
      "❤️‍🔥",
      "👇",
      "🥹",
      "😒",
      "👈",
      "🥱",
      "🥳"
    ],
    "example": "“That video was hilarious 😂”; “I can't stop laughing 😂”"
  },
  {
    "unicode": "🤣",
    "name": "Rolling on the Floor Laughing",
    "explanation": "Exaggerated laughing face, representing extreme amusement. Often used for very funny content.",
    "usage": "Intense laughter, jokes, memes",
    "category": "Emotions",
    "related": [
      "🧑💻",
      "💛",
      "🧑‍💼",
      "😠",
      "🧑‍🚀",
      "🧍",
      "😾",
      "👵"
    ],
    "example": "“This is the funniest thing ever 🤣”; “I’m crying 🤣”"
  },
  {
    "unicode": "😇",
    "name": "Smiling Face With Halo",
    "explanation": "Innocent or angelic expression.",
    "usage": "Innocence, good behavior, playful sarcasm",
    "category": "Emotions",
    "related": [
      "😘",
      "😶",
      "🏃♂️",
      "🤳",
      "👮",
      "🧑🔬",
      "😴",
      "🧑🏫"
    ],
    "example": "“I didn’t do it 😇”; “Feeling angelic 😇”"
  },
  {
    "unicode": "🙂",
    "name": "Slightly Smiling Face",
    "explanation": "A subtle smile expressing mild happiness or friendliness. Often neutral or polite.",
    "usage": "Soft greeting, polite response",
    "category": "Emotions",
    "related": [
      "🧑✈️",
      "😵",
      "🤩",
      "🤕",
      "👹",
      "🤔",
      "✊",
      "🤯"
    ],
    "example": "“Hi 🙂”; “Thanks 🙂”"
  },
  {
    "unicode": "🙃",
    "name": "Upside-Down Face",
    "explanation": "Smiling upside down; playful sarcasm, silliness",
    "usage": "Light teasing, joking, or ironic comments",
    "category": "Emotions",
    "related": [
      "🤜",
      "👦",
      "👭",
      "🧑💻",
      "😈",
      "👇",
      "🤡",
      "🧑🚒"
    ],
    "example": "“Sure, that makes sense 🙃”; “I’ll do it later 🙃”"
  },
  {
    "unicode": "😉",
    "name": "Winking Face",
    "explanation": "Smiling with one eye closed; playful or flirtatious",
    "usage": "Flirting, joking, indicating sarcasm or light teasing",
    "category": "Emotions",
    "related": [
      "🖐️",
      "💀",
      "🧑🌾",
      "👾",
      "🧑‍🌾",
      "👬",
      "😑",
      "🫧"
    ],
    "example": "“See you tonight 😉”; “Just kidding 😉”"
  },
  {
    "unicode": "😌",
    "name": "Relieved Face",
    "explanation": "Face with closed eyes and slight smile. Shows contentment, relief, or peace.",
    "usage": "Relief, satisfaction, calm moments",
    "category": "Emotions",
    "related": [
      "🤚",
      "🧍",
      "😂",
      "🧑🔬",
      "🤐",
      "🙌",
      "🏃",
      "🧑"
    ],
    "example": "“Finally done 😌”; “All good 😌”"
  },
  {
    "unicode": "😍",
    "name": "Smiling Face With Heart-Eyes",
    "explanation": "Happy face with heart-shaped eyes. Shows love, infatuation, or strong admiration.",
    "usage": "Expressing love, admiration, or excitement about something",
    "category": "Emotions",
    "related": [
      "🧑‍🏭",
      "😑",
      "🖐️",
      "👭",
      "👏",
      "🧑‍💼",
      "😈",
      "👵"
    ],
    "example": "“I love this song 😍”; “Your outfit 😍”"
  },
  {
    "unicode": "🥰",
    "name": "Smiling Face With Hearts",
    "explanation": "Smiling face surrounded by hearts. Represents affection, love, and warmth.",
    "usage": "Sending love, appreciation, or romantic feelings",
    "category": "Emotions",
    "related": [
      "🤛",
      "🤯",
      "😍",
      "😁",
      "🧑‍🎨",
      "🤫",
      "🦵",
      "🧑‍🔬"
    ],
    "example": "“Thinking of you 🥰”; “So sweet 🥰”"
  },
  {
    "unicode": "😘",
    "name": "Face Blowing a Kiss",
    "explanation": "Winking face blowing a heart-shaped kiss. Shows affection, flirtation, or gratitude.",
    "usage": "Romantic or friendly affection, saying thanks",
    "category": "Emotions",
    "related": [
      "🤟",
      "🦲",
      "🩶",
      "🦾",
      "🖖",
      "👪",
      "😛",
      "👺"
    ],
    "example": "“Goodnight 😘”; “Thanks for your help 😘”"
  },
  {
    "unicode": "😗",
    "name": "Kissing Face",
    "explanation": "Neutral kiss face without heart. Shows affection or greeting.",
    "usage": "Friendly or affectionate gesture",
    "category": "Emotions",
    "related": [
      "🧑🎤",
      "🤮",
      "🕺",
      "👉",
      "👲",
      "🤪",
      "🫰",
      "😿"
    ],
    "example": "“Hello 😗”; “Take care 😗”"
  },
  {
    "unicode": "😙",
    "name": "Kissing Face With Smiling Eyes",
    "explanation": "Smiling eyes with puckered lips. Expresses affection or happiness while kissing.",
    "usage": "Friendly or romantic affection",
    "category": "Emotions",
    "related": [
      "👹",
      "👺",
      "😫",
      "🧑🔬",
      "🤮",
      "😋",
      "😭",
      "🧑⚕️"
    ],
    "example": "“Miss you 😙”; “Love you 😙”"
  },
  {
    "unicode": "😚",
    "name": "Kissing Face With Closed Eyes",
    "explanation": "Closed eyes with kiss. Shows deep affection, love, or tenderness.",
    "usage": "Romantic gestures, close friends",
    "category": "Emotions",
    "related": [
      "😉",
      "❤️‍🩹",
      "💀",
      "🦵",
      "👊",
      "💙",
      "🤚",
      "💑"
    ],
    "example": "“Goodnight 😚”; “Hugs 😚”"
  },
  {
    "unicode": "😋",
    "name": "Face Savoring Food",
    "explanation": "Tongue out; delicious food or playful teasing",
    "usage": "Reacting to food, showing excitement or mischief",
    "category": "Emotions",
    "related": [
      "🫣",
      "🤯",
      "🤮",
      "🥱",
      "😷",
      "🦾",
      "🙃",
      "😒"
    ],
    "example": "“Yum, this cake is amazing 😋”; “Can’t wait to eat 😋”"
  },
  {
    "unicode": "😛",
    "name": "Face With Tongue",
    "explanation": "Face sticking out tongue. Represents playfulness, joking, or silliness.",
    "usage": "Making jokes, teasing, being lighthearted",
    "category": "Emotions",
    "related": [
      "🧑‍💼",
      "🤘",
      "😋",
      "😘",
      "😴",
      "😶🌫️",
      "🧑",
      "🙃"
    ],
    "example": "“Just kidding 😛”; “Silly me 😛”"
  },
  {
    "unicode": "😜",
    "name": "Winking Face With Tongue",
    "explanation": "Face winking with tongue out. Playful, mischievous, or joking.",
    "usage": "Flirty jokes, sarcasm, playful teasing",
    "category": "Emotions",
    "related": [
      "🧑‍🎨",
      "👩❤️👩",
      "👷",
      "😼",
      "👲",
      "🏃",
      "😴",
      "🤏"
    ],
    "example": "“Gotcha 😜”; “Just joking 😜”"
  },
  {
    "unicode": "🤪",
    "name": "Zany Face",
    "explanation": "Crazy face with one eye larger and tongue out. Represents wild silliness or eccentric fun.",
    "usage": "Expressing zaniness, wild excitement",
    "category": "Emotions",
    "related": [
      "👎",
      "👷",
      "😚",
      "🧑🚀",
      "🤤",
      "😏",
      "🖕",
      "🤝"
    ],
    "example": "“Feeling crazy 🤪”; “Party time 🤪”"
  },
  {
    "unicode": "😝",
    "name": "Squinting Face With Tongue",
    "explanation": "Eyes closed, tongue out. Extreme silliness or exaggerated joking.",
    "usage": "Funny reactions, teasing",
    "category": "Emotions",
    "related": [
      "🤝",
      "😶🌫️",
      "👨❤️👨",
      "🙏",
      "🥱",
      "🦲",
      "😫",
      "😍"
    ],
    "example": "“No way 😝”; “Stop that 😝”"
  },
  {
    "unicode": "🤑",
    "name": "Money-Mouth Face",
    "explanation": "Face with dollar signs in eyes and money tongue. Represents greed, wealth, or excitement about money.",
    "usage": "Talking about money, sales, profit",
    "category": "Emotions",
    "related": [
      "👪",
      "😹",
      "🤔",
      "🧑🚀",
      "🧑🤝🧑",
      "👶",
      "🧑‍🌾",
      "👉"
    ],
    "example": "“Getting rich 🤑”; “Big sale 🤑”"
  },
  {
    "unicode": "🤗",
    "name": "Hugging Face",
    "explanation": "Face with open hands, giving a virtual hug. Shows support, warmth, or affection.",
    "usage": "Offering comfort or congratulations",
    "category": "Emotions",
    "related": [
      "💛",
      "🫧",
      "😐",
      "🤛",
      "👩",
      "🦾",
      "🧑🎨",
      "😨"
    ],
    "example": "“Sending hugs 🤗”; “You’re amazing 🤗”"
  },
  {
    "unicode": "🤭",
    "name": "Face With Hand Over Mouth",
    "explanation": "Face covering mouth. Represents shock, embarrassment, or surprise.",
    "usage": "Responding to secrets, embarrassment, or mischief",
    "category": "Emotions",
    "related": [
      "💅",
      "👺",
      "😗",
      "🕵️",
      "🤳",
      "☠️",
      "🫶",
      "🧑✈️"
    ],
    "example": "“Oops 🤭”; “I didn’t say that 🤭”"
  },
  {
    "unicode": "🤫",
    "name": "Shushing Face",
    "explanation": "Finger over lips. Represents secrecy, quiet, or asking someone to hush.",
    "usage": "Telling secrets, being quiet",
    "category": "Emotions",
    "related": [
      "🧑‍🔬",
      "👊",
      "🏃♀️",
      "😺",
      "🤳",
      "💂",
      "😹",
      "🤯"
    ],
    "example": "“Shh 🤫”; “Keep it secret 🤫”"
  },
  {
    "unicode": "🤔",
    "name": "Thinking Face",
    "explanation": "Face with hand on chin. Represents thinking, pondering, or confusion.",
    "usage": "Questioning, brainstorming, curiosity",
    "category": "Emotions",
    "related": [
      "🤧",
      "🏃",
      "😐",
      "😒",
      "👻",
      "🤭",
      "🤡",
      "😑"
    ],
    "example": "“Hmm 🤔”; “Not sure 🤔”"
  },
  {
    "unicode": "🤐",
    "name": "Zipper-Mouth Face",
    "explanation": "Face with a zipper for a mouth. Represents silence or keeping a secret.",
    "usage": "Keeping quiet, confidential situations",
    "category": "Emotions",
    "related": [
      "☠️",
      "🏃♂️",
      "🧔",
      "👾",
      "👩❤️👨",
      "😐",
      "💙",
      "✌️"
    ],
    "example": "“I won’t say a word 🤐”; “Top secret 🤐”"
  },
  {
    "unicode": "🤨",
    "name": "Face With Raised Eyebrow",
    "explanation": "Skeptical or disapproving face with one eyebrow raised.",
    "usage": "Doubt, disbelief, suspicion",
    "category": "Emotions",
    "related": [
      "😴",
      "😄",
      "👌",
      "😵💫",
      "💙",
      "☠️",
      "✌️",
      "🤛"
    ],
    "example": "“Really? 🤨”; “Are you serious? 🤨”"
  },
  {
    "unicode": "😐",
    "name": "Neutral Face",
    "explanation": "Expressionless face. Represents neutrality, indifference, or mild frustration.",
    "usage": "Showing no reaction, mild annoyance",
    "category": "Emotions",
    "related": [
      "😍",
      "👾",
      "🧑‍🎓",
      "🤲",
      "🤒",
      "🤗",
      "💛",
      "🧑‍🎨"
    ],
    "example": "“I don’t know 😐”; “Okay 😐”"
  },
  {
    "unicode": "😑",
    "name": "Expressionless Face",
    "explanation": "Flat-line mouth, no expression. Indicates deadpan or stoic emotion.",
    "usage": "Silence, no emotion, frustration",
    "category": "Emotions",
    "related": [
      "🧔",
      "😬",
      "🤠",
      "😃",
      "🥵",
      "💏",
      "🤬",
      "😚"
    ],
    "example": "“Meh 😑”; “Speechless 😑”"
  },
  {
    "unicode": "😶",
    "name": "Face Without Mouth",
    "explanation": "Face with no mouth. Represents silence, being speechless, or anonymity.",
    "usage": "Keeping quiet, awkward situations",
    "category": "Emotions",
    "related": [
      "🧑‍🎤",
      "🤒",
      "🫶",
      "👏",
      "😨",
      "🧑‍🌾",
      "😚",
      "🦾"
    ],
    "example": "“I have nothing to say 😶”; “Silent 😶”"
  },
  {
    "unicode": "😏",
    "name": "Smirking Face",
    "explanation": "Face with a sly smile. Shows smugness, flirtation, or mischief.",
    "usage": "Flirty, sarcastic, sly comment",
    "category": "Emotions",
    "related": [
      "🤪",
      "👺",
      "😹",
      "🧑⚕️",
      "🤓",
      "🦵",
      "👦",
      "👐"
    ],
    "example": "“I knew it 😏”; “Feeling clever 😏”"
  },
  {
    "unicode": "😒",
    "name": "Unamused Face",
    "explanation": "Face with a straight mouth, looking unimpressed.",
    "usage": "Showing disapproval, boredom, or annoyance",
    "category": "Emotions",
    "related": [
      "😛",
      "😝",
      "🧑‍🔬",
      "👉",
      "🧑‍💻",
      "🧑‍🚒",
      "😌",
      "🧑🎤"
    ],
    "example": "“Really? 😒”; “Not impressed 😒”"
  },
  {
    "unicode": "🙄",
    "name": "Face With Rolling Eyes",
    "explanation": "Face rolling eyes in frustration or disbelief.",
    "usage": "Expressing exasperation, sarcasm",
    "category": "Emotions",
    "related": [
      "🫣",
      "❤️‍🔥",
      "🥸",
      "🧑🔬",
      "😿",
      "🤌",
      "😌",
      "🧑⚖️"
    ],
    "example": "“Seriously? 🙄”; “Ugh 🙄”"
  },
  {
    "unicode": "😬",
    "name": "Grimacing Face",
    "explanation": "Face showing clenched teeth. Indicates discomfort, awkwardness, or nervousness.",
    "usage": "Nervous, awkward, or tense situations",
    "category": "Emotions",
    "related": [
      "🏃♂️",
      "👐",
      "😑",
      "👶",
      "🫲",
      "👹",
      "✌️",
      "😵"
    ],
    "example": "“Awkward 😬”; “Not again 😬”"
  },
  {
    "unicode": "👋",
    "name": "Waving Hand",
    "explanation": "Hand waving side to side. Represents hello, goodbye, or friendly acknowledgment.",
    "usage": "Greeting, farewell",
    "category": "Emotions",
    "related": [
      "💙",
      "🕵️",
      "🧑‍🏭",
      "🧑🚀",
      "👬",
      "🥶",
      "✍️",
      "👨❤️👨"
    ],
    "example": "“Hi 👋”; “Bye 👋”"
  },
  {
    "unicode": "🤚",
    "name": "Raised Back of Hand",
    "explanation": "Hand with palm facing outward. Indicates stop, greeting, or attention.",
    "usage": "Saying hello, “stop”, or waving",
    "category": "Emotions",
    "related": [
      "🤳",
      "🤙",
      "🧑🎨",
      "😵",
      "🧑‍🍳",
      "👦",
      "👫",
      "☝️"
    ],
    "example": "“Hi there 🤚”; “Wait 🤚”"
  },
  {
    "unicode": "🖐️",
    "name": "Hand With Fingers Splayed",
    "explanation": "Open hand with fingers spread. Expresses a greeting, openness, or high-five.",
    "usage": "Waving, high-five, friendly gesture",
    "category": "Emotions",
    "related": [
      "🤍",
      "👬",
      "🧑‍🏭",
      "😾",
      "🧑🚒",
      "☝️",
      "😪",
      "🦲"
    ],
    "example": "“Hello 🖐️”; “High-five 🖐️”"
  },
  {
    "unicode": "✋",
    "name": "Raised Hand",
    "explanation": "Open palm facing forward. Often represents stop, pledge, or greeting.",
    "usage": "Participation, greeting, stop",
    "category": "Emotions",
    "related": [
      "💏",
      "👶",
      "🧑🏫",
      "😂",
      "💃",
      "😷",
      "🧑‍💼",
      "👋"
    ],
    "example": "“I volunteer ✋”; “Stop ✋”"
  },
  {
    "unicode": "🖖",
    "name": "Vulcan Salute",
    "explanation": "Classic sci-fi hand gesture.",
    "usage": "Sci-fi, logic, greeting",
    "category": "Emotions",
    "related": [
      "😵💫",
      "❤️‍🔥",
      "🧑‍✈️",
      "🧑‍🏭",
      "👻",
      "🤎",
      "🧑🎓",
      "😅"
    ],
    "example": "“Live long and prosper 🖖”; “Sci-fi geek 🖖”"
  },
  {
    "unicode": "👌",
    "name": "OK Hand",
    "explanation": "Thumb and index finger forming a circle, other fingers raised. Symbolizes “OK” or perfection.",
    "usage": "Approval, “perfect”, agreement",
    "category": "Emotions",
    "related": [
      "🤪",
      "👋",
      "🥱",
      "💃",
      "🧑‍🚀",
      "🦵",
      "😨",
      "🤟"
    ],
    "example": "“All good 👌”; “Perfect 👌”"
  },
  {
    "unicode": "🤏",
    "name": "Pinching Hand",
    "explanation": "Hand with two fingers close together.",
    "usage": "Small amount, tiny bit, a little",
    "category": "Emotions",
    "related": [
      "🖤",
      "🤲",
      "🤣",
      "🤒",
      "🤑",
      "🤗",
      "🙌",
      "🦶"
    ],
    "example": "“Just a little 🤏”; “Tiny bit 🤏”"
  },
  {
    "unicode": "✌️",
    "name": "Victory Hand",
    "explanation": "Index and middle fingers raised in a V-shape. Symbolizes peace or victory.",
    "usage": "Peace, success, greetings",
    "category": "Emotions",
    "related": [
      "😢",
      "🧑🍳",
      "😍",
      "🤯",
      "😧",
      "😶🌫️",
      "😸",
      "🧒"
    ],
    "example": "“Peace ✌️”; “We won ✌️”"
  },
  {
    "unicode": "🤞",
    "name": "Crossed Fingers",
    "explanation": "Index and middle fingers crossed.",
    "usage": "Luck, hope, wishing",
    "category": "Emotions",
    "related": [
      "😌",
      "😆",
      "💛",
      "😃",
      "🧔",
      "🖐️",
      "❤️‍🔥",
      "👪"
    ],
    "example": "“Fingers crossed 🤞”; “Good luck 🤞”"
  },
  {
    "unicode": "🤟",
    "name": "Love-You Gesture",
    "explanation": "Hand gesture with thumb, index, and pinky extended. Sign language for “I love you.”",
    "usage": "Love, affection, support",
    "category": "Emotions",
    "related": [
      "🥳",
      "😩",
      "🧑‍🚒",
      "💂",
      "🙌",
      "😶🌫️",
      "🤭",
      "🤜"
    ],
    "example": "“Love you 🤟”; “You got this 🤟”"
  },
  {
    "unicode": "🤘",
    "name": "Sign of the Horns",
    "explanation": "Rock-on hand gesture, index and pinky extended. Represents rock culture, excitement, or rebellion.",
    "usage": "Music, excitement, rebelliousness",
    "category": "Emotions",
    "related": [
      "🏃♂️",
      "😜",
      "🤞",
      "😃",
      "🧑",
      "🦵",
      "🦶",
      "🫧"
    ],
    "example": "“Rock on 🤘”; “Party time 🤘”"
  },
  {
    "unicode": "🤙",
    "name": "Call Me Hand",
    "explanation": "Hand with thumb and pinky extended.",
    "usage": "Hang loose, call me, surfing",
    "category": "Emotions",
    "related": [
      "🧑‍🌾",
      "😸",
      "🥶",
      "🧑💻",
      "😠",
      "👌",
      "👨",
      "🏃"
    ],
    "example": "“Call me 🤙”; “Hang loose 🤙”"
  },
  {
    "unicode": "👈",
    "name": "Backhand Index Pointing Left",
    "explanation": "Pointing gesture",
    "usage": "Indicating direction, referencing something",
    "category": "Emotions",
    "related": [
      "🏃♂️",
      "😜",
      "😄",
      "😈",
      "🤖",
      "✊",
      "🧓",
      "👳"
    ],
    "example": "“Look here 👈”; “Check this out 👈”"
  },
  {
    "unicode": "👉",
    "name": "Backhand Index Pointing Right",
    "explanation": "Pointing gesture",
    "usage": "Indicating direction, referencing something",
    "category": "Emotions",
    "related": [
      "🧑‍🎤",
      "🤖",
      "🤧",
      "👩❤️👩",
      "🧓",
      "😎",
      "🧑‍💼",
      "🧒"
    ],
    "example": "“See this 👉”; “Don’t forget 👉”"
  },
  {
    "unicode": "👆",
    "name": "Backhand Index Pointing Up",
    "explanation": "Pointing up",
    "usage": "Highlighting, referencing above",
    "category": "Emotions",
    "related": [
      "🧑",
      "🦶",
      "😜",
      "👩❤️👩",
      "🏃♂️",
      "🤕",
      "❤️‍🔥",
      "🤫"
    ],
    "example": "“Check this out 👆”; “Note 👆”"
  },
  {
    "unicode": "🖕",
    "name": "Middle Finger",
    "explanation": "Hand with middle finger raised. Strong gesture of anger or insult.",
    "usage": "Expressing frustration or insult",
    "category": "Emotions",
    "related": [
      "🙄",
      "🧑🔧",
      "🥰",
      "😉",
      "🧑🎤",
      "😃",
      "✊",
      "🦾"
    ],
    "example": "“No way 🖕”; “Back off 🖕”"
  },
  {
    "unicode": "👇",
    "name": "Backhand Index Pointing Down",
    "explanation": "Pointing down",
    "usage": "Indicating something below",
    "category": "Emotions",
    "related": [
      "👩",
      "🖐️",
      "💑",
      "😋",
      "💛",
      "🤤",
      "🤚",
      "✊"
    ],
    "example": "“See below 👇”; “Details 👇”"
  },
  {
    "unicode": "☝️",
    "name": "Index Pointing Up",
    "explanation": "One finger up; attention or priority",
    "usage": "Emphasizing a point",
    "category": "Emotions",
    "related": [
      "❤️‍🔥",
      "🖕",
      "👵",
      "🩷",
      "💅",
      "😋",
      "😎",
      "😫"
    ],
    "example": "“Important ☝️”; “Note this ☝️”"
  },
  {
    "unicode": "👍",
    "name": "Thumbs Up",
    "explanation": "Hand gesture showing approval, agreement, or encouragement. Generally indicates something is good or supported.",
    "usage": "Approving an idea, confirming something, encouragement",
    "category": "Emotions",
    "related": [
      "🧑🔬",
      "🧑✈️",
      "👽",
      "😿",
      "🤨",
      "🤟",
      "🦵",
      "👮"
    ],
    "example": "“Sounds good 👍”; “Great job 👍”"
  },
  {
    "unicode": "👎",
    "name": "Thumbs Down",
    "explanation": "Hand gesture showing disapproval or rejection. Indicates dislike or disagreement.",
    "usage": "Disagreeing, expressing dislike",
    "category": "Emotions",
    "related": [
      "🤤",
      "🧑🌾",
      "😭",
      "🧑‍🏭",
      "🤍",
      "😉",
      "🖤",
      "🧑‍🔧"
    ],
    "example": "“I don’t like it 👎”; “Not approved 👎”"
  },
  {
    "unicode": "✊",
    "name": "Raised Fist",
    "explanation": "Fist raised in solidarity or power. Symbolizes strength, resistance, or protest.",
    "usage": "Empowerment, activism, solidarity",
    "category": "Emotions",
    "related": [
      "😗",
      "👎",
      "🏃♂️",
      "🧑🎤",
      "🖕",
      "🧎",
      "👧",
      "🤭"
    ],
    "example": "“We can do it ✊”; “Power ✊”"
  },
  {
    "unicode": "👊",
    "name": "Oncoming Fist",
    "explanation": "Fist pointing forward. Represents strength, solidarity, or friendly greeting (fist bump).",
    "usage": "Fighting spirit, fist bump, encouragement",
    "category": "Emotions",
    "related": [
      "😜",
      "😺",
      "👇",
      "🧑🏭",
      "🤟",
      "🤨",
      "👪",
      "🖐️"
    ],
    "example": "“Let’s do this 👊”; “Fist bump 👊”"
  },
  {
    "unicode": "🤛",
    "name": "Left-Facing Fist",
    "explanation": "Fist facing left. Often used for gestures like punching or friendly fist bumps.",
    "usage": "Playful punches, greetings",
    "category": "Emotions",
    "related": [
      "😧",
      "👩",
      "☝️",
      "🧑🏫",
      "🧑🎨",
      "👌",
      "🧑🚀",
      "🤏"
    ],
    "example": "“Hey 🤛”; “Boom 🤛”"
  },
  {
    "unicode": "🤜",
    "name": "Right-Facing Fist",
    "explanation": "Fist facing right. Complementary to 🤛, used for fist bump or punch.",
    "usage": "Friendly gesture, strength",
    "category": "Emotions",
    "related": [
      "😃",
      "🥳",
      "👵",
      "😸",
      "😒",
      "🏃♀️",
      "🖖",
      "🧑💼"
    ],
    "example": "“High five 🤜”; “Got this 🤜”"
  },
  {
    "unicode": "🤲",
    "name": "Palms Up Together",
    "explanation": "Two hands held together upwards.",
    "usage": "Prayer, request, giving",
    "category": "Emotions",
    "related": [
      "🤨",
      "💅",
      "🧑‍🏫",
      "😏",
      "🤜",
      "👩",
      "🕺",
      "😢"
    ],
    "example": "“Humble request 🤲”; “Giving back 🤲”"
  },
  {
    "unicode": "👐",
    "name": "Open Hands",
    "explanation": "Two hands open facing outward. Represents openness, welcome, or hug.",
    "usage": "Offering a hug, welcoming gesture",
    "category": "Emotions",
    "related": [
      "🕵️",
      "🤨",
      "🧐",
      "😵💫",
      "🥵",
      "👨❤️👨",
      "🧑🤝🧑",
      "✋"
    ],
    "example": "“Come here 👐”; “Big hug 👐”"
  },
  {
    "unicode": "🙌",
    "name": "Raising Hands",
    "explanation": "Two hands raised in celebration. Symbolizes joy, success, or praise.",
    "usage": "Celebration, excitement",
    "category": "Emotions",
    "related": [
      "😫",
      "🤬",
      "🦲",
      "👪",
      "🤢",
      "👻",
      "🤐",
      "💂"
    ],
    "example": "“We did it 🙌”; “Hooray 🙌”"
  },
  {
    "unicode": "🤝",
    "name": "Handshake",
    "explanation": "Two hands shaking.",
    "usage": "Agreement, teamwork, deal",
    "category": "Emotions",
    "related": [
      "🧑‍💻",
      "😒",
      "🧑‍🎓",
      "🧑🎤",
      "🤥",
      "😵💫",
      "☠️",
      "🥴"
    ],
    "example": "“Deal! 🤝”; “Nice to meet you 🤝”"
  },
  {
    "unicode": "🙏",
    "name": "Folded Hands",
    "explanation": "Hands pressed together. Represents prayer, gratitude, or request.",
    "usage": "Thanking, praying, requesting",
    "category": "Emotions",
    "related": [
      "🥹",
      "😅",
      "👆",
      "🤠",
      "💀",
      "😨",
      "👹",
      "😺"
    ],
    "example": "“Thank you 🙏”; “Prayers 🙏”"
  },
  {
    "unicode": "✍️",
    "name": "Writing Hand",
    "explanation": "Hand holding a pen.",
    "usage": "Writing, exams, journal",
    "category": "Emotions",
    "related": [
      "😑",
      "😛",
      "👐",
      "🧑🏫",
      "🧑⚖️",
      "👿",
      "👳",
      "🧎"
    ],
    "example": "“Dear diary ✍️”; “Study hard ✍️”"
  },
  {
    "unicode": "👶",
    "name": "Baby",
    "explanation": "Represents an infant or newborn. Symbolizes youth, innocence, or new beginnings.",
    "usage": "Talking about babies, cuteness, or starting something new",
    "category": "Emotions",
    "related": [
      "👫",
      "🫧",
      "😝",
      "🤩",
      "🤞",
      "☝️",
      "🤑",
      "🤢"
    ],
    "example": "“Look at this baby 👶”; “So cute 👶”"
  },
  {
    "unicode": "🧒",
    "name": "Child",
    "explanation": "Represents a young child.",
    "usage": "Discussing kids, youth activities, or childhood",
    "category": "Emotions",
    "related": [
      "🧑🚀",
      "😅",
      "🧑‍🎨",
      "😀",
      "✋",
      "👦",
      "🤒",
      "🧑🎤"
    ],
    "example": "“The child is playing 🧒”; “Little one 🧒”"
  },
  {
    "unicode": "👦",
    "name": "Boy",
    "explanation": "Represents a boy child.",
    "usage": "Talking about boys or male children",
    "category": "Emotions",
    "related": [
      "👐",
      "😏",
      "😒",
      "😎",
      "🧕",
      "😔",
      "🧑💻",
      "🏃"
    ],
    "example": "“My son 👦”; “Young boy 👦”"
  },
  {
    "unicode": "👧",
    "name": "Girl",
    "explanation": "Represents a girl child.",
    "usage": "Talking about girls or female children",
    "category": "Emotions",
    "related": [
      "🫰",
      "🧑‍🏭",
      "🤘",
      "🕺",
      "😍",
      "🙂",
      "😫",
      "🤙"
    ],
    "example": "“My daughter 👧”; “Little girl 👧”"
  },
  {
    "unicode": "🧑",
    "name": "Person",
    "explanation": "Generic adult person emoji.",
    "usage": "Neutral reference to an adult",
    "category": "Emotions",
    "related": [
      "😶🌫️",
      "💏",
      "😶",
      "😤",
      "🙃",
      "😴",
      "👵",
      "👹"
    ],
    "example": "“Someone is here 🧑”; “Person 🧑”"
  },
  {
    "unicode": "👱",
    "name": "Person: Blond Hair",
    "explanation": "Person with blond hair.",
    "usage": "Describing appearance",
    "category": "Emotions",
    "related": [
      "🦾",
      "🙀",
      "☠️",
      "🤎",
      "😭",
      "👧",
      "😃",
      "💙"
    ],
    "example": "“Blond hair 👱”; “Blond person 👱”"
  },
  {
    "unicode": "👨",
    "name": "Man",
    "explanation": "Adult male person.",
    "usage": "Talking about men",
    "category": "Emotions",
    "related": [
      "😬",
      "🧑🚒",
      "🙀",
      "👏",
      "👾",
      "🫱",
      "🫣",
      "👱"
    ],
    "example": "“My dad 👨”; “He is happy 👨”"
  },
  {
    "unicode": "👩",
    "name": "Woman",
    "explanation": "Adult female person.",
    "usage": "Talking about women",
    "category": "Emotions",
    "related": [
      "🕺",
      "😍",
      "🧑🎨",
      "🧑‍⚖️",
      "🧑🔧",
      "😘",
      "🫧",
      "🖐️"
    ],
    "example": "“My mom 👩”; “She is working 👩”"
  },
  {
    "unicode": "🧓",
    "name": "Older Adult",
    "explanation": "Generic older adult.",
    "usage": "Referring to seniors",
    "category": "Emotions",
    "related": [
      "🏃♀️",
      "😪",
      "🤓",
      "😸",
      "👍",
      "🫠",
      "🤳",
      "🤛"
    ],
    "example": "“Older adult 🧓”; “Senior 🧓”"
  },
  {
    "unicode": "👴",
    "name": "Older Man",
    "explanation": "Elderly man. Represents age, wisdom, or grandfatherly figure.",
    "usage": "Talking about elderly men, grandfathers",
    "category": "Emotions",
    "related": [
      "🧑",
      "❤️‍🔥",
      "🫰",
      "🫣",
      "❤️‍🩹",
      "🤤",
      "👎",
      "🫶"
    ],
    "example": "“Grandpa 👴”; “Wise man 👴”"
  },
  {
    "unicode": "👵",
    "name": "Older Woman",
    "explanation": "Elderly woman. Represents age, wisdom, or grandmotherly figure.",
    "usage": "Talking about elderly women, grandmothers",
    "category": "Emotions",
    "related": [
      "🧑🤝🧑",
      "😉",
      "👎",
      "🤗",
      "🤝",
      "👿",
      "😶🌫️",
      "🤛"
    ],
    "example": "“Grandma 👵”; “Wise woman 👵”"
  },
  {
    "unicode": "🧔",
    "name": "Person: Beard",
    "explanation": "Adult person with a beard.",
    "usage": "Describing someone with facial hair",
    "category": "Emotions",
    "related": [
      "🧑🔬",
      "😿",
      "😼",
      "🧐",
      "😈",
      "🤧",
      "🧑‍🔧",
      "😛"
    ],
    "example": "“He has a beard 🧔”; “Bearded man 🧔”"
  },
  {
    "unicode": "👲",
    "name": "Man With Chinese Cap",
    "explanation": "Man wearing traditional Chinese cap.",
    "usage": "Cultural reference",
    "category": "Emotions",
    "related": [
      "💀",
      "😈",
      "✊",
      "🤎",
      "👋",
      "💑",
      "🤛",
      "🧔"
    ],
    "example": "“Traditional outfit 👲”; “Celebration 👲”"
  },
  {
    "unicode": "🧕",
    "name": "Woman With Headscarf",
    "explanation": "Woman wearing headscarf",
    "usage": "Cultural, religious, or fashion context",
    "category": "Emotions",
    "related": [
      "🤢",
      "😔",
      "🤐",
      "😐",
      "🥱",
      "🧑‍⚖️",
      "💪",
      "✋"
    ],
    "example": "“Respect 👧🧕”; “Stylish 👧🧕”"
  },
  {
    "unicode": "👳",
    "name": "Man With Turban",
    "explanation": "Man wearing a turban.",
    "usage": "Cultural representation",
    "category": "Emotions",
    "related": [
      "👨",
      "🧎",
      "🧑‍🔬",
      "☝️",
      "🫧",
      "🧍",
      "💚",
      "🖕"
    ],
    "example": "“Hello 👳”; “Tradition 👳”"
  },
  {
    "unicode": "🧑⚕️",
    "name": "Health Worker",
    "explanation": "Medical professional emoji.",
    "usage": "Discussing doctors, nurses, or healthcare",
    "category": "Emotions",
    "related": [
      "🧑‍💼",
      "🤪",
      "😸",
      "👺",
      "🤭",
      "🏃",
      "😷",
      "💚"
    ],
    "example": "“Doctor appointment 🧑⚕️”; “Thank you nurses 🧑⚕️”"
  },
  {
    "unicode": "🧑🎓",
    "name": "Student",
    "explanation": "Person wearing graduation cap.",
    "usage": "Talking about students or graduation",
    "category": "Emotions",
    "related": [
      "😏",
      "👻",
      "🧑",
      "🧑‍🎓",
      "🤜",
      "🧑‍💻",
      "👦",
      "😵"
    ],
    "example": "“Graduated 🧑🎓”; “Learning 🧑🎓”"
  },
  {
    "unicode": "🧑🏫",
    "name": "Teacher",
    "explanation": "Educator emoji.",
    "usage": "Talking about teachers, school, or learning",
    "category": "Emotions",
    "related": [
      "🧑🌾",
      "😍",
      "😈",
      "🫡",
      "🤌",
      "💙",
      "🖤",
      "🤨"
    ],
    "example": "“Class time 🧑🏫”; “Thanks teacher 🧑🏫”"
  },
  {
    "unicode": "🧑⚖️",
    "name": "Judge",
    "explanation": "Person in judicial robe",
    "usage": "Legal contexts",
    "category": "Emotions",
    "related": [
      "💑",
      "🧍",
      "🧔",
      "💀",
      "👦",
      "🤖",
      "🖕",
      "🧎"
    ],
    "example": "“Court 🧑⚖️”; “Judge ruling 🧑⚖️”"
  },
  {
    "unicode": "🧑🌾",
    "name": "Farmer",
    "explanation": "Person working in agriculture",
    "usage": "Farming, gardening, outdoors",
    "category": "Emotions",
    "related": [
      "🤳",
      "❤️‍🔥",
      "🤝",
      "🥳",
      "🧒",
      "🧑🍳",
      "😻",
      "👈"
    ],
    "example": "“Farmer 🧑🌾”; “Harvest time 🧑🌾”"
  },
  {
    "unicode": "🧑🍳",
    "name": "Cook",
    "explanation": "Person cooking. Represents culinary work or hobbies.",
    "usage": "Cooking, chefs, food prep",
    "category": "Emotions",
    "related": [
      "✋",
      "🧑‍🌾",
      "🫣",
      "👽",
      "👨❤️👨",
      "💑",
      "👿",
      "😜"
    ],
    "example": "“Making dinner 🧑🍳”; “Chef 🧑🍳”"
  },
  {
    "unicode": "🧑🔧",
    "name": "Mechanic",
    "explanation": "Person fixing or working on machinery.",
    "usage": "Representing trades, work, repairs",
    "category": "Emotions",
    "related": [
      "👳",
      "👐",
      "👺",
      "🫦",
      "👫",
      "🤏",
      "😤",
      "😶"
    ],
    "example": "“Fixing car 🧑🔧”; “Mechanic 🧑🔧”"
  },
  {
    "unicode": "🧑🏭",
    "name": "Factory Worker",
    "explanation": "Person working in industrial setting.",
    "usage": "Manufacturing, industrial jobs",
    "category": "Emotions",
    "related": [
      "😄",
      "🤠",
      "😐",
      "🕺",
      "👧",
      "👮",
      "🧑⚕️",
      "🙃"
    ],
    "example": "“Factory shift 🧑🏭”; “Working 🧑🏭”"
  },
  {
    "unicode": "🧑💼",
    "name": "Office Worker",
    "explanation": "Person in office attire.",
    "usage": "Representing work, office tasks, business",
    "category": "Emotions",
    "related": [
      "👍",
      "😆",
      "🫰",
      "🤜",
      "😅",
      "😬",
      "🧎",
      "🧍"
    ],
    "example": "“Working today 🧑💼”; “Meeting 🧑💼”"
  },
  {
    "unicode": "🧑🔬",
    "name": "Scientist",
    "explanation": "Person with lab coat or microscope",
    "usage": "Science, research",
    "category": "Emotions",
    "related": [
      "💀",
      "😸",
      "❤️‍🩹",
      "👏",
      "😂",
      "👾",
      "👱",
      "💑"
    ],
    "example": "“Experiment 🧑🔬”; “Lab work 🧑🔬”"
  },
  {
    "unicode": "🧑💻",
    "name": "Technologist",
    "explanation": "Person at computer",
    "usage": "IT, coding, technology",
    "category": "Emotions",
    "related": [
      "👏",
      "🫱",
      "🤩",
      "🕵️",
      "🤫",
      "🤳",
      "💂",
      "🤧"
    ],
    "example": "“Coding 🧑💻”; “Tech work 🧑💻”"
  },
  {
    "unicode": "🧑🎤",
    "name": "Singer",
    "explanation": "Person performing music.",
    "usage": "Singing, concerts, performances",
    "category": "Emotions",
    "related": [
      "☠️",
      "💜",
      "👫",
      "🧡",
      "😙",
      "🧑‍🔧",
      "😑",
      "🧕"
    ],
    "example": "“Singing 🧑🎤”; “Concert 🧑🎤”"
  },
  {
    "unicode": "🧑🎨",
    "name": "Artist",
    "explanation": "Person painting or creating art.",
    "usage": "Creative work, art",
    "category": "Emotions",
    "related": [
      "🤠",
      "🤏",
      "😡",
      "😆",
      "👪",
      "😢",
      "🖖",
      "👌"
    ],
    "example": "“Painting 🧑🎨”; “Artist 🧑🎨”"
  },
  {
    "unicode": "🧑✈️",
    "name": "Pilot",
    "explanation": "Person flying a plane.",
    "usage": "Aviation, travel, pilots",
    "category": "Emotions",
    "related": [
      "😡",
      "🤑",
      "😔",
      "❤️‍🩹",
      "🫦",
      "😘",
      "🧑‍💼",
      "🧐"
    ],
    "example": "“Flying today 🧑✈️”; “Pilot 🧑✈️”"
  },
  {
    "unicode": "🧑🚀",
    "name": "Astronaut",
    "explanation": "Person in space suit. Represents space exploration or science fiction.",
    "usage": "Space travel, astronauts",
    "category": "Emotions",
    "related": [
      "🏃♂️",
      "😹",
      "😢",
      "💏",
      "🫵",
      "✋",
      "🙌",
      "❤️‍🔥"
    ],
    "example": "“NASA mission 🧑🚀”; “To the moon 🧑🚀”"
  },
  {
    "unicode": "🧑🚒",
    "name": "Firefighter",
    "explanation": "Person fighting fires.",
    "usage": "Firefighting, safety, emergencies",
    "category": "Emotions",
    "related": [
      "🥸",
      "🧑‍🏫",
      "😉",
      "😩",
      "👻",
      "🤩",
      "💜",
      "🧑‍🚀"
    ],
    "example": "“Firefighter 🧑🚒”; “Brave hero 🧑🚒”"
  },
  {
    "unicode": "👮",
    "name": "Police Officer",
    "explanation": "Person in police uniform.",
    "usage": "Law enforcement, authority",
    "category": "Emotions",
    "related": [
      "🤞",
      "🧑‍⚕️",
      "🤠",
      "🧑🔧",
      "👈",
      "🤛",
      "🤍",
      "🫦"
    ],
    "example": "“Police 👮”; “Security 👮”"
  },
  {
    "unicode": "👷",
    "name": "Construction Worker",
    "explanation": "Person with hard hat",
    "usage": "Building, construction",
    "category": "Emotions",
    "related": [
      "🧑🏭",
      "🤖",
      "😈",
      "🧡",
      "😾",
      "🏃♂️",
      "👬",
      "😜"
    ],
    "example": "“Worksite 👷”; “Construction 👷”"
  },
  {
    "unicode": "💂",
    "name": "Guard",
    "explanation": "Person in ceremonial uniform.",
    "usage": "Representing security, ceremony, or tradition",
    "category": "Emotions",
    "related": [
      "🤧",
      "😷",
      "🧕",
      "🤮",
      "💪",
      "🖐️",
      "👆",
      "🧑‍🚀"
    ],
    "example": "“Guard on duty 💂”; “Royal ceremony 💂”"
  },
  {
    "unicode": "🕵️",
    "name": "Detective",
    "explanation": "Person wearing a hat and magnifying glass. Represents investigation or mystery.",
    "usage": "Investigation, solving, mystery",
    "category": "Emotions",
    "related": [
      "🙀",
      "😈",
      "🤣",
      "💛",
      "👭",
      "🤡",
      "💀",
      "💂"
    ],
    "example": "“Detective at work 🕵️”; “Looking closely 🕵️”"
  },
  {
    "unicode": "👩❤️👨",
    "name": "Couple With Heart",
    "explanation": "Romantic couple",
    "usage": "Love, relationship",
    "category": "Emotions",
    "related": [
      "🧑🏭",
      "😶🌫️",
      "😫",
      "🤘",
      "🏃♀️",
      "🥹",
      "👵",
      "☠️"
    ],
    "example": "“Happy together 👩❤️👨”; “Date night 👩❤️👨”"
  },
  {
    "unicode": "👩❤️👩",
    "name": "Couple With Heart: Woman & Woman",
    "explanation": "Same-sex female couple",
    "usage": "Love, relationship",
    "category": "Emotions",
    "related": [
      "👴",
      "😤",
      "🤩",
      "🧑💼",
      "🤓",
      "🤝",
      "😭",
      "😒"
    ],
    "example": "“Love them 👩❤️👩”; “Cute couple 👩❤️👩”"
  },
  {
    "unicode": "👨❤️👨",
    "name": "Couple With Heart: Man & Man",
    "explanation": "Same-sex male couple",
    "usage": "Love, relationship",
    "category": "Emotions",
    "related": [
      "😃",
      "🤯",
      "😍",
      "🖐️",
      "🤝",
      "❤️‍🔥",
      "😆",
      "👭"
    ],
    "example": "“They’re perfect together 👨❤️👨”; “Love wins 👨❤️👨”"
  },
  {
    "unicode": "👪",
    "name": "Family",
    "explanation": "Family emoji.",
    "usage": "Representing family or loved ones",
    "category": "Emotions",
    "related": [
      "🤥",
      "😃",
      "🤘",
      "😔",
      "🧑‍🎨",
      "🧑💼",
      "👲",
      "👨"
    ],
    "example": "“Family time 👪”; “Home 👪”"
  },
  {
    "unicode": "🧑🤝🧑",
    "name": "People Holding Hands",
    "explanation": "Generic people holding hands.",
    "usage": "Unity, friendship, teamwork",
    "category": "Emotions",
    "related": [
      "🙃",
      "👊",
      "🤘",
      "🫰",
      "🥶",
      "😪",
      "😛",
      "🤡"
    ],
    "example": "“Together 🧑🤝🧑”; “Teamwork 🧑🤝🧑”"
  },
  {
    "unicode": "🐶",
    "name": "Dog Face",
    "explanation": "Cute dog face emoji. Represents pets, loyalty, playfulness, and companionship.",
    "usage": "Talking about dogs, pets, cuteness",
    "category": "Animals",
    "related": [
      "🦬",
      "🐙",
      "🦛",
      "🐸",
      "🐬",
      "🐴",
      "🐖",
      "🦠"
    ],
    "example": "“Look at this dog 🐶”; “I love my dog 🐶”"
  },
  {
    "unicode": "🐱",
    "name": "Cat Face",
    "explanation": "Cat face emoji. Represents independence, cuteness, curiosity, or affection.",
    "usage": "Discussing cats, pets, or playfulness",
    "category": "Background",
    "related": [
      "🦨",
      "🐕",
      "🐵",
      "🐖",
      "🦫",
      "🌸",
      "🐠",
      "🕸️"
    ],
    "example": "“My cat is adorable 🐱”; “Cute kitty 🐱”"
  },
  {
    "unicode": "🐭",
    "name": "Mouse Face",
    "explanation": "Mouse face. Small, cute rodent. Symbolizes shyness or playfulness.",
    "usage": "Talking about mice or small pets",
    "category": "Animals",
    "related": [
      "🦛",
      "🐈",
      "🦗",
      "☘️",
      "🦮",
      "🐯",
      "🦎",
      "🦑"
    ],
    "example": "“Tiny mouse 🐭”; “Cute little thing 🐭”"
  },
  {
    "unicode": "🐹",
    "name": "Hamster",
    "explanation": "Small cute rodent pet.",
    "usage": "Pets, cuteness, small things",
    "category": "Animals",
    "related": [
      "🥀",
      "🐆",
      "🐒",
      "🦍",
      "🐳",
      "🐂",
      "🌺",
      "🐺"
    ],
    "example": "“Tiny hamster 🐹”; “Cuteness overload 🐹”"
  },
  {
    "unicode": "🐰",
    "name": "Rabbit Face",
    "explanation": "Rabbit face. Symbolizes cuteness, fertility, or Easter.",
    "usage": "Talking about rabbits, pets, or playful situations",
    "category": "Animals",
    "related": [
      "🦐",
      "🐂",
      "🦄",
      "🐝",
      "🐒",
      "🦮",
      "🐊",
      "🐞"
    ],
    "example": "“Happy Easter 🐰”; “So soft 🐰”"
  },
  {
    "unicode": "🦊",
    "name": "Fox Face",
    "explanation": "Fox face. Represents cunning, cleverness, or nature.",
    "usage": "Describing cleverness, animals",
    "category": "Animals",
    "related": [
      "🐗",
      "🐴",
      "🐨",
      "🦩",
      "🐑",
      "🐱",
      "🐠",
      "🎄"
    ],
    "example": "“Sneaky 🦊”; “Fox 🦊”"
  },
  {
    "unicode": "🐻",
    "name": "Bear Face",
    "explanation": "Bear face. Symbolizes strength, nature, or cuteness.",
    "usage": "Talking about bears, wildlife, or strength",
    "category": "Animals",
    "related": [
      "🦑",
      "🌷",
      "🕊️",
      "🐅",
      "🐌",
      "🐘",
      "🦇",
      "🐿️"
    ],
    "example": "“Big bear 🐻”; “Cute teddy 🐻”"
  },
  {
    "unicode": "🐼",
    "name": "Panda Face",
    "explanation": "Panda face. Represents cuteness, gentleness, or endangered animals.",
    "usage": "Talking about pandas, wildlife, or adorable animals",
    "category": "Animals",
    "related": [
      "🦀",
      "🐏",
      "🦄",
      "🐫",
      "💐",
      "🦅",
      "🐟",
      "🐮"
    ],
    "example": "“So cute 🐼”; “Panda love 🐼”"
  },
  {
    "unicode": "🐨",
    "name": "Koala",
    "explanation": "Koala face. Represents Australian wildlife, calmness, and cuteness.",
    "usage": "Wildlife, Australia, relaxation",
    "category": "Animals",
    "related": [
      "🐟",
      "🦂",
      "🐻",
      "🪵",
      "🦖",
      "🦕",
      "🐱",
      "🦋"
    ],
    "example": "“Koala 🐨”; “Sleepy koala 🐨”"
  },
  {
    "unicode": "🐯",
    "name": "Tiger Face",
    "explanation": "Tiger face. Represents strength, fierceness, and courage.",
    "usage": "Describing power, bravery, or wildlife",
    "category": "Animals",
    "related": [
      "🦃",
      "🌾",
      "🪸",
      "🐍",
      "🐺",
      "🐝",
      "🐽",
      "🦜"
    ],
    "example": "“Fierce tiger 🐯”; “Wild 🐯”"
  },
  {
    "unicode": "🦁",
    "name": "Lion Face",
    "explanation": "Lion face. Represents courage, leadership, or royalty.",
    "usage": "Bravery, pride, wild animals",
    "category": "Animals",
    "related": [
      "🦩",
      "🐯",
      "🦈",
      "🐍",
      "🦫",
      "🦕",
      "🐗",
      "🕊️"
    ],
    "example": "“King of the jungle 🦁”; “Roar 🦁”"
  },
  {
    "unicode": "🐮",
    "name": "Cow Face",
    "explanation": "Cow face. Symbolizes farm life, gentleness, or dairy animals.",
    "usage": "Talking about cows, farms, or milk",
    "category": "Animals",
    "related": [
      "🐇",
      "🌵",
      "🐏",
      "💐",
      "🦒",
      "🌹",
      "🦝",
      "🦣"
    ],
    "example": "“Happy cow 🐮”; “Moo 🐮”"
  },
  {
    "unicode": "🐷",
    "name": "Pig Face",
    "explanation": "Pig face. Represents pigs, cuteness, or indulgence.",
    "usage": "Farming, food, humor",
    "category": "Animals",
    "related": [
      "🐜",
      "🐥",
      "🦆",
      "🐪",
      "🍀",
      "🦬",
      "🌸",
      "🐊"
    ],
    "example": "“Cute pig 🐷”; “Snack time 🐷”"
  },
  {
    "unicode": "🐽",
    "name": "Pig Nose",
    "explanation": "Pig nose emoji. Focuses on the snout, often playful.",
    "usage": "Talking about pigs, playfulness",
    "category": "Animals",
    "related": [
      "🦮",
      "🦕",
      "🦛",
      "🐁",
      "🌼",
      "🐞",
      "🦝",
      "🐑"
    ],
    "example": "“Oink 🐽”; “Silly pig 🐽”"
  },
  {
    "unicode": "🐸",
    "name": "Frog Face",
    "explanation": "Frog face. Represents amphibians, nature, or playfulness.",
    "usage": "Talking about frogs, nature, or memes",
    "category": "Animals",
    "related": [
      "🍂",
      "🐭",
      "🦐",
      "🦡",
      "🐑",
      "🐣",
      "🦊",
      "🐶"
    ],
    "example": "“Frog 🐸”; “Ribbit 🐸”"
  },
  {
    "unicode": "🐵",
    "name": "Monkey Face",
    "explanation": "Monkey face. Represents playfulness, mischief, or fun.",
    "usage": "Talking about monkeys, joking, or mischief",
    "category": "Animals",
    "related": [
      "🦂",
      "🦬",
      "🕸️",
      "🐄",
      "🐴",
      "🦐",
      "🦕",
      "🐟"
    ],
    "example": "“Cheeky monkey 🐵”; “LOL 🐵”"
  },
  {
    "unicode": "🐒",
    "name": "Monkey",
    "explanation": "Full monkey. Playful or mischievous behavior.",
    "usage": "Joking, playful situations",
    "category": "Animals",
    "related": [
      "🐝",
      "🦊",
      "🐨",
      "🍂",
      "🕊️",
      "🌸",
      "🦈",
      "🐥"
    ],
    "example": "“Monkeys 🐒”; “Silly 🐒”"
  },
  {
    "unicode": "🦍",
    "name": "Gorilla",
    "explanation": "Largest primate on earth.",
    "usage": "Strength, power, leadership",
    "category": "Animals",
    "related": [
      "🦨",
      "🦣",
      "🐦",
      "🦇",
      "🐫",
      "🐯",
      "🦊",
      "🦜"
    ],
    "example": "“King of the jungle 🦍”; “Powerful 🦍”"
  },
  {
    "unicode": "🦧",
    "name": "Orangutan",
    "explanation": "Long-armed orangey ape.",
    "usage": "Intelligence, jungle life, wildlife",
    "category": "Animals",
    "related": [
      "🦑",
      "🕷️",
      "🐯",
      "🦎",
      "🐟",
      "🌺",
      "🐓",
      "🐢"
    ],
    "example": "“Forest dweller 🦧”; “Smart ape 🦧”"
  },
  {
    "unicode": "🐔",
    "name": "Chicken",
    "explanation": "Chicken face or full body. Represents poultry, farm life, or humor.",
    "usage": "Talking about chickens, food, or jokes",
    "category": "Animals",
    "related": [
      "🦇",
      "💐",
      "🐘",
      "🐏",
      "🐹",
      "🦡",
      "🦘",
      "🦊"
    ],
    "example": "“Cluck cluck 🐔”; “Farm animal 🐔”"
  },
  {
    "unicode": "🐤",
    "name": "Baby Chick",
    "explanation": "Newly hatched chick. Symbolizes new beginnings, cuteness.",
    "usage": "Easter, spring, or small animals",
    "category": "Animals",
    "related": [
      "🐔",
      "🦏",
      "🦚",
      "🌸",
      "🐿️",
      "🐵",
      "🐣",
      "🐹"
    ],
    "example": "“Chick 🐤”; “Cute little chick 🐤”"
  },
  {
    "unicode": "🐣",
    "name": "Hatching Chick",
    "explanation": "Chick emerging from egg",
    "usage": "Birth, new beginnings",
    "category": "Animals",
    "related": [
      "🌷",
      "🦓",
      "🦌",
      "🐸",
      "🦆",
      "🐨",
      "🦁",
      "🦇"
    ],
    "example": "“New life 🐣”; “Baby chick hatching 🐣”"
  },
  {
    "unicode": "🐥",
    "name": "Front-Facing Chick",
    "explanation": "Front-view baby chick. Cute and innocent.",
    "usage": "Baby animals, spring, playfulness",
    "category": "Animals",
    "related": [
      "🦧",
      "🐏",
      "🐖",
      "🌿",
      "🐍",
      "🍀",
      "🦣",
      "🪸"
    ],
    "example": "“Look 🐥”; “Tiny chick 🐥”"
  },
  {
    "unicode": "🐦",
    "name": "Bird",
    "explanation": "Generic bird face. Represents wildlife, freedom, or nature.",
    "usage": "Talking about birds or nature",
    "category": "Animals",
    "related": [
      "🐊",
      "🐅",
      "🐛",
      "🐈",
      "🐖",
      "🐆",
      "🦁",
      "🐒"
    ],
    "example": "“Bird 🐦”; “Tweet 🐦”"
  },
  {
    "unicode": "🐧",
    "name": "Penguin",
    "explanation": "Penguin face. Represents Antarctica, cuteness, or cold climates.",
    "usage": "Cold, cuteness, wildlife",
    "category": "Animals",
    "related": [
      "🌿",
      "🦮",
      "🐅",
      "🍁",
      "🐢",
      "🐜",
      "🐟",
      "🦦"
    ],
    "example": "“Penguin 🐧”; “So cute 🐧”"
  },
  {
    "unicode": "🐢",
    "name": "Turtle",
    "explanation": "Turtle. Represents slowness, patience, or ocean life.",
    "usage": "Patience, slow progress, sea life",
    "category": "Animals",
    "related": [
      "🌼",
      "🪵",
      "💐",
      "🕸️",
      "🦓",
      "🐓",
      "🎄",
      "🕊️"
    ],
    "example": "“Slow 🐢”; “Turtle 🐢”"
  },
  {
    "unicode": "🐍",
    "name": "Snake",
    "explanation": "Snake. Represents danger, wisdom, or sneaky behavior.",
    "usage": "Reptiles, caution, slyness",
    "category": "Animals",
    "related": [
      "🌸",
      "🦋",
      "🕷️",
      "🦐",
      "🐱",
      "🐊",
      "🪸",
      "🦄"
    ],
    "example": "“Snake 🐍”; “Watch out 🐍”"
  },
  {
    "unicode": "🦎",
    "name": "Lizard",
    "explanation": "Lizard face. Represents reptiles, nature, or small wildlife.",
    "usage": "Reptiles, wildlife",
    "category": "Animals",
    "related": [
      "🦩",
      "🐥",
      "🐯",
      "🐘",
      "🦥",
      "🦕",
      "🍃",
      "🐷"
    ],
    "example": "“Lizard 🦎”; “Nature 🦎”"
  },
  {
    "unicode": "🐙",
    "name": "Octopus",
    "explanation": "Eight-legged sea creature. Represents intelligence, mystery, or ocean life.",
    "usage": "Sea animals, ocean, seafood, playful",
    "category": "Animals",
    "related": [
      "🦀",
      "🐘",
      "🐈",
      "🌿",
      "🐢",
      "🦉",
      "🦭",
      "🦂"
    ],
    "example": "“Octopus 🐙”; “Deep sea 🐙”"
  },
  {
    "unicode": "🦑",
    "name": "Squid",
    "explanation": "Squid; sea creatures, food",
    "usage": "Talking about seafood or ocean",
    "category": "Animals",
    "related": [
      "🐑",
      "🐽",
      "🦬",
      "🦠",
      "🐻",
      "🐳",
      "🐍",
      "🐇"
    ],
    "example": "“Squid 🦑 in the ocean”; “Calamari 🦑”"
  },
  {
    "unicode": "🦐",
    "name": "Shrimp",
    "explanation": "Shrimp; seafood, small crustaceans",
    "usage": "Talking about shrimp dishes",
    "category": "Animals",
    "related": [
      "🥀",
      "🐹",
      "🦋",
      "🦂",
      "🌲",
      "🐍",
      "🌷",
      "🦎"
    ],
    "example": "“Shrimp 🦐 for dinner”; “Tiny 🦐”"
  },
  {
    "unicode": "🦀",
    "name": "Crab",
    "explanation": "Crab; beach, sea, or food",
    "usage": "Talking about crabs or seaside",
    "category": "Animals",
    "related": [
      "🌿",
      "🦓",
      "🐞",
      "🦡",
      "🐘",
      "🌻",
      "🦔",
      "🦘"
    ],
    "example": "“Crab 🦀 on the beach”; “Seafood 🦀”"
  },
  {
    "unicode": "🐡",
    "name": "Blowfish",
    "explanation": "Pufferfish. Represents ocean life, caution, or curiosity.",
    "usage": "Sea animals, pufferfish, danger",
    "category": "Animals",
    "related": [
      "🐒",
      "🦧",
      "🦒",
      "🌹",
      "🦡",
      "🐃",
      "🌸",
      "🌻"
    ],
    "example": "“Pufferfish 🐡”; “Watch out 🐡”"
  },
  {
    "unicode": "🐠",
    "name": "Tropical Fish",
    "explanation": "Small colorful fish. Represents aquarium pets or tropical oceans.",
    "usage": "Fish, ocean, aquatic life",
    "category": "Animals",
    "related": [
      "🦑",
      "🐱",
      "🦚",
      "🐍",
      "🍃",
      "🕸️",
      "🐗",
      "🐽"
    ],
    "example": "“Tropical fish 🐠”; “Aquarium 🐠”"
  },
  {
    "unicode": "🐟",
    "name": "Fish",
    "explanation": "Generic fish. Symbolizes seafood, fishing, or nature.",
    "usage": "Food, pets, ocean",
    "category": "Animals",
    "related": [
      "🐷",
      "🐍",
      "🐏",
      "🐅",
      "🐁",
      "🦗",
      "☘️",
      "🪵"
    ],
    "example": "“Fresh fish 🐟”; “Fishing 🐟”"
  },
  {
    "unicode": "🐬",
    "name": "Dolphin",
    "explanation": "Dolphin. Represents intelligence, playfulness, or ocean life.",
    "usage": "Fun, ocean, marine life",
    "category": "Animals",
    "related": [
      "🦌",
      "🦒",
      "🐸",
      "🐼",
      "🐪",
      "🐟",
      "🕊️",
      "🦘"
    ],
    "example": "“Dolphin 🐬”; “Jumping 🐬”"
  },
  {
    "unicode": "🐳",
    "name": "Spouting Whale",
    "explanation": "Whale with spout of water. Symbolizes ocean grandeur and wildlife.",
    "usage": "Marine life, big creatures",
    "category": "Animals",
    "related": [
      "🐐",
      "🐈",
      "🍁",
      "💐",
      "🌸",
      "🐤",
      "🦎",
      "🐞"
    ],
    "example": "“Whale 🐳”; “Ocean 🐳”"
  },
  {
    "unicode": "🐋",
    "name": "Whale",
    "explanation": "Whale face. Represents large sea animals or marine majesty.",
    "usage": "Ocean life, sea mammals",
    "category": "Animals",
    "related": [
      "🦋",
      "🐱",
      "🐮",
      "🐺",
      "🐖",
      "🌺",
      "🐻",
      "🐞"
    ],
    "example": "“Giant whale 🐋”; “Big ocean 🐋”"
  },
  {
    "unicode": "🦈",
    "name": "Shark",
    "explanation": "Great white shark. Represents oceans, danger, or being a 'shark' in business.",
    "usage": "Beach, swimming, being aggressive in business",
    "category": "Animals",
    "related": [
      "🐤",
      "🐚",
      "🦍",
      "🌵",
      "🐖",
      "🐅",
      "🦧",
      "🪵"
    ],
    "example": "“Shark week 🦈”; “Business shark 🦈”"
  },
  {
    "unicode": "🐊",
    "name": "Crocodile",
    "explanation": "Crocodile face. Represents strength, danger, or reptiles.",
    "usage": "Wildlife, fierce animals",
    "category": "Animals",
    "related": [
      "🦗",
      "🐵",
      "🌲",
      "🐀",
      "🐰",
      "🦬",
      "🥀",
      "🦥"
    ],
    "example": "“Watch out 🐊”; “Croc 🐊”"
  },
  {
    "unicode": "🐅",
    "name": "Tiger",
    "explanation": "Tiger face. Represents strength, wildness, or courage.",
    "usage": "Wildlife, bravery",
    "category": "Animals",
    "related": [
      "🐼",
      "🦖",
      "🐹",
      "🦕",
      "🦫",
      "🦅",
      "🌱",
      "🦟"
    ],
    "example": "“Fierce tiger 🐅”; “Wild 🐅”"
  },
  {
    "unicode": "🐆",
    "name": "Leopard",
    "explanation": "Leopard face. Represents stealth, elegance, and wild animals.",
    "usage": "Jungle animals, elegance",
    "category": "Animals",
    "related": [
      "🪵",
      "🐖",
      "🐭",
      "🕊️",
      "🌻",
      "🐸",
      "🌼",
      "🌸"
    ],
    "example": "“Leopard 🐆”; “Spot pattern 🐆”"
  },
  {
    "unicode": "🦓",
    "name": "Zebra",
    "explanation": "Black and white striped horse.",
    "usage": "Unique, safari, patterns",
    "category": "Animals",
    "related": [
      "🐒",
      "🐿️",
      "🐙",
      "🌹",
      "🌻",
      "🪵",
      "🐌",
      "🐧"
    ],
    "example": "“Safari day 🦓”; “Show your stripes 🦓”"
  },
  {
    "unicode": "🐘",
    "name": "Elephant",
    "explanation": "Largest land mammal on earth.",
    "usage": "Memory, strength, wisdom",
    "category": "Animals",
    "related": [
      "🪵",
      "🐃",
      "🦦",
      "🐽",
      "🐂",
      "🦇",
      "🌴",
      "🎄"
    ],
    "example": "“Wise giant 🐘”; “Safari adventures 🐘”"
  },
  {
    "unicode": "🦛",
    "name": "Hippopotamus",
    "explanation": "Large semi-aquatic mammal.",
    "usage": "Big, water, power",
    "category": "Animals",
    "related": [
      "🦦",
      "🦂",
      "🐳",
      "🪸",
      "🐓",
      "🐌",
      "🐊",
      "🌹"
    ],
    "example": "“Hungry hippo 🦛”; “Water giant 🦛”"
  },
  {
    "unicode": "🦏",
    "name": "Rhinoceros",
    "explanation": "Large horned mammal.",
    "usage": "Strength, protection, safari",
    "category": "Animals",
    "related": [
      "🦬",
      "🐪",
      "🐺",
      "🐨",
      "🦑",
      "🐳",
      "🎄",
      "🪵"
    ],
    "example": "“Powerful rhino 🦏”; “Wildlife 🦏”"
  },
  {
    "unicode": "🐪",
    "name": "Dromedary Camel",
    "explanation": "One-humped desert animal.",
    "usage": "Travel, desert, heat",
    "category": "Animals",
    "related": [
      "🦅",
      "🦈",
      "🪸",
      "🦎",
      "🦉",
      "🦗",
      "🐐",
      "🐄"
    ],
    "example": "“Desert trip 🐪”; “Steady traveler 🐪”"
  },
  {
    "unicode": "🐫",
    "name": "Bactrian Camel",
    "explanation": "Two-humped desert animal.",
    "usage": "History, Silk Road, survival",
    "category": "Animals",
    "related": [
      "🐹",
      "🦓",
      "🦭",
      "🐻",
      "🐰",
      "🦏",
      "🦨",
      "🕊️"
    ],
    "example": "“Across the dunes 🐫”; “Strong camel 🐫”"
  },
  {
    "unicode": "🦒",
    "name": "Giraffe",
    "explanation": "Long-necked tall animal.",
    "usage": "Height, perspective, safari",
    "category": "Animals",
    "related": [
      "🌷",
      "🦛",
      "🐻",
      "🦆",
      "🐄",
      "🐨",
      "🐪",
      "🌿"
    ],
    "example": "“Head above the rest 🦒”; “Tall friend 🦒”"
  },
  {
    "unicode": "🦘",
    "name": "Kangaroo",
    "explanation": "Australian marsupial. Symbolizes hopping, strength, and wildlife.",
    "usage": "Travel, Australia, wildlife",
    "category": "Animals",
    "related": [
      "🦉",
      "🦅",
      "🪸",
      "🐮",
      "🦂",
      "🌵",
      "🌻",
      "🐶"
    ],
    "example": "“Kangaroo 🦘”; “Jump 🦘”"
  },
  {
    "unicode": "🦡",
    "name": "Badger",
    "explanation": "Small burrowing animal. Represents tenacity or nature.",
    "usage": "Wildlife, forests",
    "category": "Animals",
    "related": [
      "🐏",
      "🐯",
      "🦮",
      "🐮",
      "🐺",
      "🦇",
      "🦏",
      "🌷"
    ],
    "example": "“Badger 🦡”; “Cute animal 🦡”"
  },
  {
    "unicode": "🍏",
    "name": "Green Apple",
    "explanation": "Fresh green apple. Represents health, freshness, or fruits.",
    "usage": "Talking about food, healthy eating, school (teacher symbol)",
    "category": "Food",
    "related": [
      "🧁",
      "🍊",
      "🫑",
      "🥚",
      "🥨",
      "🍛",
      "🥙",
      "🥖"
    ],
    "example": "“Eating an apple 🍏”; “Healthy snack 🍏”"
  },
  {
    "unicode": "🍎",
    "name": "Red Apple",
    "explanation": "Classic red apple. Symbolizes health, education, or temptation.",
    "usage": "Discussing food, teachers, or nutrition",
    "category": "Background",
    "related": [
      "🍋",
      "🥬",
      "🍈",
      "🥮",
      "🥖",
      "🧀",
      "🍚",
      "🥭"
    ],
    "example": "“Red apple 🍎”; “Teacher gift 🍎”"
  },
  {
    "unicode": "🍐",
    "name": "Pear",
    "explanation": "Sweet green pear. Represents fruit, freshness, and nature.",
    "usage": "Fruit, healthy snacks",
    "category": "Food",
    "related": [
      "🍻",
      "🍹",
      "🍍",
      "🧇",
      "🥤",
      "🍺",
      "🫒",
      "🍇"
    ],
    "example": "“Fresh pear 🍐”; “Snack time 🍐”"
  },
  {
    "unicode": "🍊",
    "name": "Tangerine",
    "explanation": "Small citrus fruit. Represents freshness, sweetness, or vitamin C.",
    "usage": "Fruit, healthy foods, juicing",
    "category": "Food",
    "related": [
      "🍘",
      "🍚",
      "🫔",
      "🍪",
      "🍤",
      "🫒",
      "🥙",
      "🧃"
    ],
    "example": "“Juicy orange 🍊”; “Citrus 🍊”"
  },
  {
    "unicode": "🍋",
    "name": "Lemon",
    "explanation": "Yellow citrus fruit. Represents sour taste, freshness, or cooking.",
    "usage": "Drinks, cooking, flavor",
    "category": "Food",
    "related": [
      "🍌",
      "🥧",
      "🥬",
      "🧇",
      "🍓",
      "🥦",
      "🥛",
      "🧂"
    ],
    "example": "“Lemon juice 🍋”; “Sour taste 🍋”"
  },
  {
    "unicode": "🍌",
    "name": "Banana",
    "explanation": "Banana fruit. Symbolizes energy, tropical fruits, or humor.",
    "usage": "Breakfast, snacks, jokes",
    "category": "Food",
    "related": [
      "🍸",
      "🍐",
      "🥒",
      "🧋",
      "🍣",
      "🍬",
      "🍯",
      "🥤"
    ],
    "example": "“Banana 🍌”; “Monkey food 🍌”"
  },
  {
    "unicode": "🍉",
    "name": "Watermelon",
    "explanation": "Juicy summer fruit. Represents freshness, summer, or sweetness.",
    "usage": "Summer, picnics, fruit",
    "category": "Food",
    "related": [
      "🫖",
      "🥡",
      "🥔",
      "🥯",
      "🧄",
      "🍭",
      "🫐",
      "🫔"
    ],
    "example": "“Watermelon 🍉”; “Summer vibes 🍉”"
  },
  {
    "unicode": "🍇",
    "name": "Grapes",
    "explanation": "Bunch of purple grapes. Symbolizes fruit, wine, or abundance.",
    "usage": "Snacking, wine, harvest",
    "category": "Food",
    "related": [
      "🫑",
      "🍠",
      "🍵",
      "🍺",
      "🍳",
      "🍫",
      "🧅",
      "🥝"
    ],
    "example": "“Grapes 🍇”; “Wine time 🍇”"
  },
  {
    "unicode": "🍓",
    "name": "Strawberry",
    "explanation": "Red strawberry. Represents sweetness, freshness, or dessert.",
    "usage": "Fruit, desserts, romantic symbols",
    "category": "Food",
    "related": [
      "🧅",
      "🍠",
      "🍧",
      "🥓",
      "🍹",
      "🍏",
      "🍺",
      "🍇"
    ],
    "example": "“Strawberries 🍓”; “Yummy 🍓”"
  },
  {
    "unicode": "🫐",
    "name": "Blueberries",
    "explanation": "Small blue berries. Represents antioxidants, health, and fruit.",
    "usage": "Breakfast, smoothie, snacks",
    "category": "Food",
    "related": [
      "🍏",
      "🥨",
      "🥭",
      "🥂",
      "🫒",
      "🍟",
      "🍣",
      "🍕"
    ],
    "example": "“Blueberries 🫐”; “Healthy 🫐”"
  },
  {
    "unicode": "🍈",
    "name": "Melon",
    "explanation": "Sweet melon fruit. Represents freshness and tropical taste.",
    "usage": "Fruit, summer",
    "category": "Food",
    "related": [
      "🫐",
      "🌭",
      "🍳",
      "🥫",
      "🧅",
      "🧁",
      "🧂",
      "🫑"
    ],
    "example": "“Melon 🍈”; “Tasty 🍈”"
  },
  {
    "unicode": "🍒",
    "name": "Cherries",
    "explanation": "Pair of red cherries. Symbolizes sweetness, summer, or romance.",
    "usage": "Desserts, summer fruit",
    "category": "Background",
    "related": [
      "🥐",
      "🌶️",
      "🍻",
      "🥕",
      "🫑",
      "🍣",
      "🫓",
      "🥔"
    ],
    "example": "“Cherries 🍒”; “Sweet treat 🍒”"
  },
  {
    "unicode": "🍑",
    "name": "Peach",
    "explanation": "Peach fruit. Represents sweetness, summer, or playful symbolism.",
    "usage": "Food, flirtation, freshness",
    "category": "Food",
    "related": [
      "🥦",
      "🍯",
      "🍬",
      "🥬",
      "🌯",
      "🌭",
      "🥤",
      "🍳"
    ],
    "example": "“Peach 🍑”; “So cute 🍑”"
  },
  {
    "unicode": "🍍",
    "name": "Pineapple",
    "explanation": "Tropical fruit. Represents sweetness, hospitality, or summer vibes.",
    "usage": "Tropical drinks, decoration",
    "category": "Food",
    "related": [
      "🍟",
      "🧄",
      "🥧",
      "🧁",
      "🍬",
      "🫓",
      "🥘",
      "🍯"
    ],
    "example": "“Pineapple 🍍”; “Vacation 🍍”"
  },
  {
    "unicode": "🥭",
    "name": "Mango",
    "explanation": "Tropical sweet mango. Symbolizes freshness, summer, or exotic fruit.",
    "usage": "Tropical foods, smoothies",
    "category": "Food",
    "related": [
      "🌰",
      "🥔",
      "🍧",
      "🧀",
      "🍺",
      "🥮",
      "🥜",
      "🍕"
    ],
    "example": "“Mango 🥭”; “Juicy 🥭”"
  },
  {
    "unicode": "🥥",
    "name": "Coconut",
    "explanation": "Coconut fruit. Represents tropical drinks, summer, or nature.",
    "usage": "Tropical cocktails, desserts",
    "category": "Food",
    "related": [
      "🥣",
      "🥭",
      "🍙",
      "🍅",
      "🍝",
      "🍵",
      "🍰",
      "🥕"
    ],
    "example": "“Coconut 🥥”; “Summer 🥥”"
  },
  {
    "unicode": "🥝",
    "name": "Kiwi",
    "explanation": "Green kiwi fruit. Represents vitamin C, tropical fruit, or freshness.",
    "usage": "Breakfast, health",
    "category": "Food",
    "related": [
      "🍊",
      "🥠",
      "🍓",
      "🫐",
      "🍷",
      "☕",
      "🍇",
      "🍎"
    ],
    "example": "“Kiwi 🥝”; “Healthy 🥝”"
  },
  {
    "unicode": "🍅",
    "name": "Tomato",
    "explanation": "Red tomato. Represents vegetables, salads, or cooking.",
    "usage": "Food prep, gardening",
    "category": "Food",
    "related": [
      "🍥",
      "🧇",
      "🍰",
      "🥤",
      "🥐",
      "🥬",
      "🍊",
      "🥘"
    ],
    "example": "“Tomato 🍅”; “Cooking 🍅”"
  },
  {
    "unicode": "🥑",
    "name": "Avocado",
    "explanation": "Sliced healthy green fruit.",
    "usage": "Brunch, healthy, avocado toast",
    "category": "Food",
    "related": [
      "🌯",
      "🧂",
      "🍬",
      "🫒",
      "🍿",
      "🥓",
      "🥯",
      "🥣"
    ],
    "example": "“Guacamole 🥑”; “Healthy fats 🥑”"
  },
  {
    "unicode": "🍆",
    "name": "Eggplant",
    "explanation": "Purple eggplant. Represents vegetables or playful symbolism.",
    "usage": "Cooking, humor",
    "category": "Food",
    "related": [
      "🥟",
      "🧄",
      "🥠",
      "🍫",
      "🥪",
      "🫒",
      "🥧",
      "🍯"
    ],
    "example": "“Eggplant 🍆”; “Emoji joke 🍆”"
  },
  {
    "unicode": "🥔",
    "name": "Potato",
    "explanation": "Brown root vegetable. Represents cooking, comfort food, or farming.",
    "usage": "Food, cooking",
    "category": "Food",
    "related": [
      "🥣",
      "🍋",
      "🍤",
      "🥦",
      "🍶",
      "🌽",
      "🍳",
      "🥚"
    ],
    "example": "“Potato 🥔”; “Mashed 🥔”"
  },
  {
    "unicode": "🥕",
    "name": "Carrot",
    "explanation": "Orange root vegetable. Symbolizes health, nutrition, or gardening.",
    "usage": "Cooking, vegetables",
    "category": "Food",
    "related": [
      "🥬",
      "🍙",
      "🍩",
      "🍇",
      "🍾",
      "🍳",
      "🥫",
      "🍆"
    ],
    "example": "“Carrot 🥕”; “Vitamin A 🥕”"
  },
  {
    "unicode": "🌽",
    "name": "Ear of Corn",
    "explanation": "Corn on the cob. Represents food, harvest, or farming.",
    "usage": "Food, BBQ, harvest",
    "category": "Food",
    "related": [
      "🥘",
      "🍤",
      "🍾",
      "🍺",
      "🍲",
      "🍨",
      "🍢",
      "🥒"
    ],
    "example": "“Corn 🌽”; “Grill 🌽”"
  },
  {
    "unicode": "🌶️",
    "name": "Hot Pepper",
    "explanation": "Red chili pepper. Symbolizes spiciness, heat, or boldness.",
    "usage": "Spicy food, cooking",
    "category": "Food",
    "related": [
      "🍶",
      "🥛",
      "🍓",
      "🥬",
      "🥒",
      "🍷",
      "🍖",
      "🍲"
    ],
    "example": "“Hot 🌶️”; “Spicy dish 🌶️”"
  },
  {
    "unicode": "🥒",
    "name": "Cucumber",
    "explanation": "Fresh cucumber. Represents cooking, salads, or hydration.",
    "usage": "Food, health",
    "category": "Food",
    "related": [
      "🍎",
      "🥞",
      "🍚",
      "🥘",
      "🌮",
      "🥤",
      "🍑",
      "🥚"
    ],
    "example": "“Cucumber 🥒”; “Cool snack 🥒”"
  },
  {
    "unicode": "🥬",
    "name": "Leafy Green",
    "explanation": "Leafy vegetable. Represents salads, health, or freshness.",
    "usage": "Healthy meals, vegetables",
    "category": "Food",
    "related": [
      "🧀",
      "🍟",
      "🥮",
      "🧅",
      "🍩",
      "🫔",
      "🍜",
      "🍶"
    ],
    "example": "“Salad 🥬”; “Veggies 🥬”"
  },
  {
    "unicode": "🥦",
    "name": "Broccoli",
    "explanation": "Green vegetable. Represents health, vitamins, and cooking.",
    "usage": "Healthy eating, cooking",
    "category": "Food",
    "related": [
      "🧋",
      "🍢",
      "🍋",
      "🥤",
      "🍈",
      "🥨",
      "🥘",
      "🍱"
    ],
    "example": "“Broccoli 🥦”; “Eat greens 🥦”"
  },
  {
    "unicode": "🧄",
    "name": "Garlic",
    "explanation": "Garlic; seasoning, cooking",
    "usage": "Recipes, cooking",
    "category": "Food",
    "related": [
      "🍋",
      "🫑",
      "🍌",
      "🥥",
      "🥫",
      "🥃",
      "🍒",
      "🍵"
    ],
    "example": "“Garlic 🧄 for pasta”; “Flavor 🧄”"
  },
  {
    "unicode": "🧅",
    "name": "Onion",
    "explanation": "Onion; cooking ingredient",
    "usage": "Meals, recipes",
    "category": "Food",
    "related": [
      "🍎",
      "🫑",
      "🥖",
      "🍜",
      "🍉",
      "🥒",
      "🍌",
      "🍈"
    ],
    "example": "“Chop onion 🧅”; “Cooking 🧅”"
  },
  {
    "unicode": "🥜",
    "name": "Peanuts",
    "explanation": "Peanuts; snack, protein",
    "usage": "Snacks, cooking",
    "category": "Food",
    "related": [
      "🥑",
      "🥧",
      "🥗",
      "🌶️",
      "🍛",
      "🍓",
      "🍥",
      "🧃"
    ],
    "example": "“Roasted peanuts 🥜”; “Healthy 🥜”"
  },
  {
    "unicode": "🌰",
    "name": "Chestnut",
    "explanation": "Chestnut; seasonal food",
    "usage": "Autumn, cooking",
    "category": "Food",
    "related": [
      "🍧",
      "🥐",
      "🍟",
      "🍜",
      "🥃",
      "🍙",
      "🫔",
      "🍳"
    ],
    "example": "“Roasted chestnuts 🌰”; “Snack 🌰”"
  },
  {
    "unicode": "🍞",
    "name": "Bread",
    "explanation": "Loaf of bread. Symbolizes baking, meals, or comfort.",
    "usage": "Food, sandwiches",
    "category": "Food",
    "related": [
      "🍧",
      "🍤",
      "🍟",
      "🍣",
      "🍹",
      "🍚",
      "🍩",
      "🫔"
    ],
    "example": "“Bread 🍞”; “Toast 🍞”"
  },
  {
    "unicode": "🥐",
    "name": "Croissant",
    "explanation": "Buttery flaky pastry.",
    "usage": "Breakfast, French style, bakery",
    "category": "Food",
    "related": [
      "🍺",
      "🥮",
      "🍒",
      "🥠",
      "🥓",
      "🍲",
      "🌰",
      "🍨"
    ],
    "example": "“Fresh croissant 🥐”; “Bakery trip 🥐”"
  },
  {
    "unicode": "🥖",
    "name": "Baguette",
    "explanation": "Long French bread loaf.",
    "usage": "Bakery, sandwiches, dinner",
    "category": "Food",
    "related": [
      "🥒",
      "🥯",
      "🥐",
      "🥙",
      "🍱",
      "🥝",
      "🍏",
      "🥡"
    ],
    "example": "“Fresh baguette 🥖”; “Bread lover 🥖”"
  },
  {
    "unicode": "🥨",
    "name": "Pretzel",
    "explanation": "Twisted salty pretzel.",
    "usage": "Snacks, bars, travel",
    "category": "Food",
    "related": [
      "🍸",
      "🥚",
      "🍱",
      "🍚",
      "🍒",
      "🍔",
      "🥐",
      "🥙"
    ],
    "example": "“Oktoberfest 🥨”; “Salty snack 🥨”"
  },
  {
    "unicode": "🥯",
    "name": "Bagel",
    "explanation": "Breakfast bread with a hole.",
    "usage": "Morning meal, coffee, carbs",
    "category": "Food",
    "related": [
      "🥝",
      "🌭",
      "🌶️",
      "🧃",
      "🥤",
      "🍯",
      "🍈",
      "🥦"
    ],
    "example": "“Bagel and coffee 🥯”; “New York bagel 🥯”"
  },
  {
    "unicode": "🥞",
    "name": "Pancakes",
    "explanation": "Fluffy stack of pancakes.",
    "usage": "Breakfast, weekend brunch, syrup",
    "category": "Food",
    "related": [
      "🥮",
      "🍋",
      "🥥",
      "🍑",
      "🍊",
      "🫔",
      "🍠",
      "🥝"
    ],
    "example": "“Pancake Saturday 🥞”; “Extra syrup 🥞”"
  },
  {
    "unicode": "🧇",
    "name": "Waffle",
    "explanation": "Criss-cross patterned waffle.",
    "usage": "Breakfast, dessert, brunch",
    "category": "Food",
    "related": [
      "🥝",
      "🍎",
      "🥭",
      "🍲",
      "🍰",
      "🥨",
      "🍛",
      "🍝"
    ],
    "example": "“Belgian waffles 🧇”; “Yum! 🧇”"
  },
  {
    "unicode": "🧈",
    "name": "Butter",
    "explanation": "Dairy butter. Represents cooking, breakfast, or baking.",
    "usage": "Cooking, spread",
    "category": "Food",
    "related": [
      "🍆",
      "🍒",
      "🍕",
      "🍐",
      "🍺",
      "🍔",
      "🥝",
      "🍗"
    ],
    "example": "“Butter 🧈”; “Toast 🧈”"
  },
  {
    "unicode": "🥩",
    "name": "Cut of Meat",
    "explanation": "Raw or cooked steak.",
    "usage": "Dinner, BBQ, protein",
    "category": "Food",
    "related": [
      "🍨",
      "🧈",
      "🍻",
      "🍳",
      "🥥",
      "🫓",
      "🫖",
      "🥞"
    ],
    "example": "“Steak dinner 🥩”; “Grilling tonight 🥩”"
  },
  {
    "unicode": "🍗",
    "name": "Poultry Leg",
    "explanation": "Fried or roasted chicken leg.",
    "usage": "Dinner, snacks, fast food",
    "category": "Food",
    "related": [
      "🌭",
      "🍛",
      "🥫",
      "🌶️",
      "🥡",
      "🍝",
      "🥘",
      "🍧"
    ],
    "example": "“Fried chicken 🍗”; “Roast dinner 🍗”"
  },
  {
    "unicode": "🍖",
    "name": "Meat on Bone",
    "explanation": "Classic cartoon style meat.",
    "usage": "Hunger, BBQ, caveman style",
    "category": "Food",
    "related": [
      "🍟",
      "🍯",
      "🍢",
      "🥤",
      "🌰",
      "🫔",
      "🍨",
      "🧈"
    ],
    "example": "“Hungry! 🍖”; “Feast time 🍖”"
  },
  {
    "unicode": "🥓",
    "name": "Bacon",
    "explanation": "Strips of fried bacon.",
    "usage": "Breakfast, savory food, salty",
    "category": "Food",
    "related": [
      "🍵",
      "🍖",
      "🍐",
      "🫐",
      "🌮",
      "🥣",
      "🍊",
      "🍔"
    ],
    "example": "“Crispy bacon 🥓”; “Morning fuel 🥓”"
  },
  {
    "unicode": "🍔",
    "name": "Hamburger",
    "explanation": "Juicy burger with toppings.",
    "usage": "Fast food, dinner, grilling",
    "category": "Background",
    "related": [
      "🍊",
      "🍙",
      "🥜",
      "🍢",
      "🌽",
      "🍬",
      "🍋",
      "🧂"
    ],
    "example": "“Craving a burger 🍔”; “BBQ time 🍔”"
  },
  {
    "unicode": "🍟",
    "name": "French Fries",
    "explanation": "Salty potato fries.",
    "usage": "Snacks, fast food side, potato",
    "category": "Food",
    "related": [
      "🌭",
      "🍏",
      "🌰",
      "🥞",
      "🍢",
      "🍖",
      "🍨",
      "🍥"
    ],
    "example": "“Extra fries 🍟”; “Salty snack 🍟”"
  },
  {
    "unicode": "🍕",
    "name": "Pizza",
    "explanation": "Slice of pepperoni pizza.",
    "usage": "Party food, Italian cuisine, dinner",
    "category": "Background",
    "related": [
      "🌽",
      "🥥",
      "🍅",
      "🧄",
      "🍑",
      "🥣",
      "🍧",
      "🍈"
    ],
    "example": "“Pizza night 🍕”; “Cheese pizza 🍕”"
  },
  {
    "unicode": "🌭",
    "name": "Hot Dog",
    "explanation": "Sausage in a bun.",
    "usage": "Fast food, baseball games, BBQ",
    "category": "Food",
    "related": [
      "🫐",
      "🧅",
      "🍞",
      "🥜",
      "🍤",
      "🥝",
      "🍆",
      "🌶️"
    ],
    "example": "“Grab a hot dog 🌭”; “Game day food 🌭”"
  },
  {
    "unicode": "🥪",
    "name": "Sandwich",
    "explanation": "Deli-style sandwich.",
    "usage": "Lunch, quick bite, picnic",
    "category": "Food",
    "related": [
      "🧁",
      "🍧",
      "🥙",
      "🥑",
      "🥃",
      "🌭",
      "🧈",
      "🫐"
    ],
    "example": "“Lunch break 🥪”; “Picnic time 🥪”"
  },
  {
    "unicode": "🌮",
    "name": "Taco",
    "explanation": "Traditional Mexican taco.",
    "usage": "Mexican food, Taco Tuesday, dinner",
    "category": "Background",
    "related": [
      "🍷",
      "🌰",
      "🍬",
      "🍖",
      "🍩",
      "🍚",
      "🍪",
      "🍎"
    ],
    "example": "“Taco Tuesday 🌮”; “Extra salsa 🌮”"
  },
  {
    "unicode": "🌯",
    "name": "Burrito",
    "explanation": "Large wrapped burrito.",
    "usage": "Mexican food, big meal, comfort",
    "category": "Food",
    "related": [
      "🍟",
      "🍏",
      "🌭",
      "🍤",
      "🥜",
      "🍳",
      "🌶️",
      "🍝"
    ],
    "example": "“Huge burrito 🌯”; “Lunch to go 🌯”"
  },
  {
    "unicode": "🥙",
    "name": "Stuffed Flatbread",
    "explanation": "Wrap or sandwich",
    "usage": "Meal, lunch",
    "category": "Food",
    "related": [
      "🍘",
      "🧋",
      "🥥",
      "🌽",
      "🥓",
      "🧁",
      "🥐",
      "🍭"
    ],
    "example": "“Falafel wrap 🥙”; “Lunch 🥙”"
  },
  {
    "unicode": "🥚",
    "name": "Egg",
    "explanation": "Raw or cooked egg. Represents breakfast, cooking, or food prep.",
    "usage": "Breakfast, cooking",
    "category": "Food",
    "related": [
      "🍐",
      "🌽",
      "🍨",
      "🍻",
      "🧈",
      "🍭",
      "🍲",
      "🥘"
    ],
    "example": "“Egg 🥚”; “Boil 🥚”"
  },
  {
    "unicode": "🍳",
    "name": "Cooking",
    "explanation": "Egg in pan; breakfast",
    "usage": "Cooking, meal prep",
    "category": "Food",
    "related": [
      "🍐",
      "🧄",
      "🥣",
      "🍪",
      "🥓",
      "🍱",
      "🍋",
      "🍑"
    ],
    "example": "“Frying eggs 🍳”; “Breakfast 🍳”"
  },
  {
    "unicode": "🥘",
    "name": "Shallow Pan of Food",
    "explanation": "Cooked meal in a pan.",
    "usage": "Cooking, dinner, home-made",
    "category": "Food",
    "related": [
      "🍼",
      "🍨",
      "🍙",
      "🍗",
      "🥕",
      "🍇",
      "🥨",
      "🥞"
    ],
    "example": "“Home-cooked meal 🥘”; “What’s for dinner? 🥘”"
  },
  {
    "unicode": "🍲",
    "name": "Pot of Food",
    "explanation": "Steaming pot of soup or stew.",
    "usage": "Cozy dinner, soup, winter food",
    "category": "Food",
    "related": [
      "🌭",
      "🍑",
      "🧄",
      "🍛",
      "🍚",
      "🍦",
      "🍭",
      "🍕"
    ],
    "example": "“Hearty stew 🍲”; “Cozy night 🍲”"
  },
  {
    "unicode": "🥣",
    "name": "Bowl with Spoon",
    "explanation": "Bowl for soup, cereal, or snacks.",
    "usage": "Breakfast, soup, simple meal",
    "category": "Food",
    "related": [
      "🍔",
      "🧀",
      "🧅",
      "🥙",
      "🧁",
      "🍇",
      "🍨",
      "🍜"
    ],
    "example": "“Cereal time 🥣”; “Warm soup 🥣”"
  },
  {
    "unicode": "🥗",
    "name": "Green Salad",
    "explanation": "Healthy bowl of greens.",
    "usage": "Health, diet, lunch",
    "category": "Food",
    "related": [
      "🥫",
      "🍞",
      "🍹",
      "🫒",
      "🥬",
      "🌽",
      "🥛",
      "🍙"
    ],
    "example": "“Healthy lunch 🥗”; “Eat your greens 🥗”"
  },
  {
    "unicode": "🍿",
    "name": "Popcorn",
    "explanation": "Butter-flavored popcorn.",
    "usage": "Movies, snacks, cinema",
    "category": "Food",
    "related": [
      "🥕",
      "🍫",
      "🍚",
      "🥓",
      "🍎",
      "🍲",
      "🥛",
      "🥖"
    ],
    "example": "“Movie night 🍿”; “Fresh popcorn 🍿”"
  },
  {
    "unicode": "🧂",
    "name": "Salt",
    "explanation": "Container of salt. Represents cooking, seasoning, or flavor.",
    "usage": "Cooking, seasoning",
    "category": "Food",
    "related": [
      "🍔",
      "☕",
      "🥖",
      "🥤",
      "🍯",
      "🍌",
      "🍿",
      "🍨"
    ],
    "example": "“Add salt 🧂”; “Flavor 🧂”"
  },
  {
    "unicode": "🥫",
    "name": "Canned Food",
    "explanation": "Preserved food",
    "usage": "Pantry, convenience",
    "category": "Food",
    "related": [
      "🥩",
      "🍙",
      "🧁",
      "🍎",
      "🫔",
      "🌰",
      "🍪",
      "🥠"
    ],
    "example": "“Canned beans 🥫”; “Quick meal 🥫”"
  },
  {
    "unicode": "🍱",
    "name": "Bento Box",
    "explanation": "Japanese tray of food.",
    "usage": "Lunch, Japanese cuisine, variety",
    "category": "Food",
    "related": [
      "🥙",
      "🥝",
      "🥡",
      "🍢",
      "🧈",
      "🥣",
      "🍊",
      "🥂"
    ],
    "example": "“Bento for lunch 🍱”; “Healthy variety 🍱”"
  },
  {
    "unicode": "🍘",
    "name": "Rice Cracker",
    "explanation": "Snack, Japanese food",
    "usage": "Snack or treat",
    "category": "Food",
    "related": [
      "🍸",
      "🍢",
      "🍪",
      "🍍",
      "🍟",
      "🍆",
      "🥭",
      "🍧"
    ],
    "example": "“Rice cracker 🍘”; “Crunchy 🍘”"
  },
  {
    "unicode": "🍙",
    "name": "Rice Ball",
    "explanation": "Japanese onigiri",
    "usage": "Snack, lunch",
    "category": "Food",
    "related": [
      "🧁",
      "🥓",
      "🍘",
      "🍓",
      "🥣",
      "🌮",
      "🍖",
      "🍬"
    ],
    "example": "“Rice ball 🍙”; “Lunch 🍙”"
  },
  {
    "unicode": "🍚",
    "name": "Cooked Rice",
    "explanation": "Steamed rice; staple food",
    "usage": "Meal, cooking",
    "category": "Food",
    "related": [
      "🍈",
      "🍝",
      "🍒",
      "🥖",
      "🍆",
      "🥂",
      "🧂",
      "🥒"
    ],
    "example": "“Steamed rice 🍚”; “Dinner 🍚”"
  },
  {
    "unicode": "🍛",
    "name": "Curry Rice",
    "explanation": "Hot plate of curry and rice.",
    "usage": "Dinner, Asian cuisine, spices",
    "category": "Food",
    "related": [
      "🫔",
      "🥔",
      "🥚",
      "🍹",
      "🍨",
      "🥕",
      "🥦",
      "🍐"
    ],
    "example": "“Spicy curry 🍛”; “Comfort food 🍛”"
  },
  {
    "unicode": "🍜",
    "name": "Ramen",
    "explanation": "Steaming bowl of ramen noodles. Represents Japanese soul food, comfort, or student life.",
    "usage": "Lunch, noodles, cozy vibes",
    "category": "Food",
    "related": [
      "🧃",
      "🍝",
      "🥖",
      "🥃",
      "🧀",
      "🍢",
      "🥗",
      "☕"
    ],
    "example": "“Noodle time 🍜”; “Cozy dinner 🍜”"
  },
  {
    "unicode": "🍝",
    "name": "Spaghetti",
    "explanation": "Plate of pasta with sauce. Represents Italian food or meals.",
    "usage": "Dinner, Italian cuisine",
    "category": "Food",
    "related": [
      "🍗",
      "🥔",
      "🍅",
      "🥦",
      "🥠",
      "🍿",
      "🥒",
      "🍘"
    ],
    "example": "“Spaghetti 🍝”; “Yummy 🍝”"
  },
  {
    "unicode": "🍠",
    "name": "Roasted Sweet Potato",
    "explanation": "Sweet potato. Symbolizes comfort food, autumn, or cooking.",
    "usage": "Autumn, cooking",
    "category": "Food",
    "related": [
      "🫑",
      "🌰",
      "🍑",
      "🍚",
      "🥤",
      "🥧",
      "🥪",
      "🌽"
    ],
    "example": "“Sweet potato 🍠”; “Yum 🍠”"
  },
  {
    "unicode": "🍢",
    "name": "Oden",
    "explanation": "Japanese food on skewers",
    "usage": "Snack, meal",
    "category": "Food",
    "related": [
      "🥩",
      "🍛",
      "🥘",
      "🥓",
      "🧅",
      "🥖",
      "🍝",
      "🥬"
    ],
    "example": "“Oden 🍢”; “Winter snack 🍢”"
  },
  {
    "unicode": "🍣",
    "name": "Sushi",
    "explanation": "Nigiri sushi. Represents Japanese cuisine, seafood, or refined dining.",
    "usage": "Eating out, Japanese food, seafood",
    "category": "Background",
    "related": [
      "🍗",
      "🍅",
      "🍐",
      "🍩",
      "🧋",
      "🍵",
      "🍾",
      "🍧"
    ],
    "example": "“Date night 🍣”; “I love sushi 🍣”"
  },
  {
    "unicode": "🍤",
    "name": "Fried Shrimp",
    "explanation": "Fried seafood",
    "usage": "Meal, seafood",
    "category": "Food",
    "related": [
      "🍈",
      "🌯",
      "🍖",
      "🍟",
      "🥟",
      "🍦",
      "🍢",
      "🍣"
    ],
    "example": "“Tempura shrimp 🍤”; “Dinner 🍤”"
  },
  {
    "unicode": "🍥",
    "name": "Fish Cake With Swirl",
    "explanation": "Japanese food; ramen topping",
    "usage": "Cooking, Japanese meals",
    "category": "Food",
    "related": [
      "🍤",
      "🥕",
      "🍘",
      "🍙",
      "🥯",
      "🍜",
      "🍢",
      "🥤"
    ],
    "example": "“Naruto 🍥”; “Ramen topping 🍥”"
  },
  {
    "unicode": "🥮",
    "name": "Moon Cake",
    "explanation": "Traditional Chinese pastry.",
    "usage": "Culture, Mid-Autumn festival, sweet",
    "category": "Food",
    "related": [
      "🧇",
      "🥙",
      "🌰",
      "🌯",
      "🥫",
      "🫖",
      "🥠",
      "🥣"
    ],
    "example": "“Harvest moon 🥮”; “Sweet treat 🥮”"
  },
  {
    "unicode": "🥟",
    "name": "Dumpling",
    "explanation": "Small dough packet with filling.",
    "usage": "Asian snacks, dim sum, appetizers",
    "category": "Food",
    "related": [
      "🍭",
      "🍰",
      "🍿",
      "🍌",
      "🧃",
      "🍪",
      "🍾",
      "🍥"
    ],
    "example": "“Gyoza time 🥟”; “Handmade dumplings 🥟”"
  },
  {
    "unicode": "🥠",
    "name": "Fortune Cookie",
    "explanation": "Crisp cookie with fortune inside. Represents luck, fun, or dessert.",
    "usage": "Desserts, luck",
    "category": "Food",
    "related": [
      "🥣",
      "🥫",
      "🍍",
      "🍊",
      "🍺",
      "🫒",
      "🍋",
      "🥖"
    ],
    "example": "“Fortune cookie 🥠”; “Lucky 🥠”"
  },
  {
    "unicode": "🥡",
    "name": "Takeout Box",
    "explanation": "Chinese style takeout box.",
    "usage": "Quick dinner, delivery, leftover",
    "category": "Food",
    "related": [
      "🥚",
      "🍏",
      "🥠",
      "🧃",
      "🫒",
      "🥖",
      "🧀",
      "🥜"
    ],
    "example": "“Order takeout 🥡”; “Chinese food night 🥡”"
  },
  {
    "unicode": "☕",
    "name": "Hot Beverage",
    "explanation": "Cup of hot coffee or tea. Represents warmth, caffeine, relaxation, or morning routine.",
    "usage": "Coffee breaks, morning greetings, relaxing",
    "category": "Food",
    "related": [
      "🍧",
      "🍔",
      "🥟",
      "🥨",
      "🍶",
      "🍋",
      "🧄",
      "🥃"
    ],
    "example": "“Coffee time ☕”; “Need caffeine ☕”"
  },
  {
    "unicode": "🫖",
    "name": "Teapot",
    "explanation": "Pot used for brewing tea. Represents tea drinking, hospitality, or relaxation.",
    "usage": "Tea time, afternoon breaks",
    "category": "Food",
    "related": [
      "🍊",
      "🍈",
      "🍌",
      "🍬",
      "🍝",
      "🥤",
      "🍐",
      "🥣"
    ],
    "example": "“Tea’s ready 🫖”; “Relaxing 🫖”"
  },
  {
    "unicode": "🍵",
    "name": "Teacup Without Handle",
    "explanation": "Cup of tea or matcha. Represents calmness, tea culture, or serenity.",
    "usage": "Drinking tea, Japanese tea ceremonies",
    "category": "Food",
    "related": [
      "🧂",
      "🫓",
      "🍔",
      "🍣",
      "🍼",
      "🌰",
      "🍜",
      "🍆"
    ],
    "example": "“Green tea 🍵”; “Relax 🍵”"
  },
  {
    "unicode": "🥤",
    "name": "Cup with Straw",
    "explanation": "Soda or drink in a cup.",
    "usage": "Soda, fast food, staying refreshed",
    "category": "Food",
    "related": [
      "🍛",
      "🥭",
      "🥃",
      "🧄",
      "🧂",
      "🥘",
      "🥐",
      "🍌"
    ],
    "example": "“Grab a drink 🥤”; “Cool down 🥤”"
  },
  {
    "unicode": "🧃",
    "name": "Juice Box",
    "explanation": "Small juice container. Represents children’s drinks, sweetness, or casual refreshment.",
    "usage": "Kids, snacks, casual drinks",
    "category": "Food",
    "related": [
      "🍬",
      "🍩",
      "🥧",
      "🥬",
      "🍸",
      "🍪",
      "🥡",
      "🍱"
    ],
    "example": "“Juice 🧃”; “Snack time 🧃”"
  },
  {
    "unicode": "🥛",
    "name": "Glass of Milk",
    "explanation": "Glass filled with milk. Represents nutrition, breakfast, or health.",
    "usage": "Breakfast, health",
    "category": "Food",
    "related": [
      "🫖",
      "🍹",
      "🌶️",
      "🧁",
      "🍝",
      "🫒",
      "🥥",
      "🥬"
    ],
    "example": "“Milk 🥛”; “Morning 🥛”"
  },
  {
    "unicode": "🧋",
    "name": "Bubble Tea",
    "explanation": "Milk tea with tapioca pearls. Represents boba culture, sweet drinks, or hanging out.",
    "usage": "Drinks, treats, cafe dates",
    "category": "Food",
    "related": [
      "🍍",
      "🍇",
      "🍫",
      "☕",
      "🍒",
      "🍯",
      "🫐",
      "🍲"
    ],
    "example": "“Boba time 🧋”; “Pearl milk tea 🧋”"
  },
  {
    "unicode": "🍺",
    "name": "Beer Mug",
    "explanation": "Filled mug of beer. Symbolizes social drinking, parties, or relaxation.",
    "usage": "Bars, parties, celebrations",
    "category": "Food",
    "related": [
      "🧁",
      "🥚",
      "🍥",
      "🥫",
      "🍜",
      "🍇",
      "🥖",
      "🥥"
    ],
    "example": "“Cheers 🍺”; “Beer time 🍺”"
  },
  {
    "unicode": "🍻",
    "name": "Clinking Beer Mugs",
    "explanation": "Two beer mugs clinking together. Symbolizes friendship, celebration, or toasting.",
    "usage": "Celebrations, parties, socializing",
    "category": "Food",
    "related": [
      "🥞",
      "🍷",
      "🍢",
      "🥣",
      "🧅",
      "🥬",
      "🍈",
      "🍳"
    ],
    "example": "“Cheers 🍻”; “Party 🍻”"
  },
  {
    "unicode": "🥂",
    "name": "Clinking Glasses",
    "explanation": "Two champagne flutes clinking. Represents celebrations, weddings, or achievements.",
    "usage": "Toasting, success, weddings",
    "category": "Food",
    "related": [
      "🫓",
      "🎂",
      "🍌",
      "🥥",
      "☕",
      "🥃",
      "🥝",
      "🍒"
    ],
    "example": "“Congrats 🥂”; “Cheers 🥂”"
  },
  {
    "unicode": "🍷",
    "name": "Wine Glass",
    "explanation": "Glass of red wine.",
    "usage": "Dinner, celebration, relaxation",
    "category": "Food",
    "related": [
      "🎂",
      "🍍",
      "🥛",
      "🥔",
      "🥠",
      "🍏",
      "🥓",
      "🍰"
    ],
    "example": "“Wine o’clock 🍷”; “Toast to that 🍷”"
  },
  {
    "unicode": "🥃",
    "name": "Tumbler Glass",
    "explanation": "Short glass for whiskey or drinks.",
    "usage": "Drinks, bars, relax",
    "category": "Food",
    "related": [
      "🧋",
      "🌭",
      "🍶",
      "🧇",
      "🥑",
      "🧈",
      "🧃",
      "🌶️"
    ],
    "example": "“Nightcap 🥃”; “On the rocks 🥃”"
  },
  {
    "unicode": "🍸",
    "name": "Cocktail Glass",
    "explanation": "Martini or cocktail glass.",
    "usage": "Party, night out, celebration",
    "category": "Food",
    "related": [
      "🍠",
      "🫖",
      "🍲",
      "🍱",
      "🍪",
      "🥫",
      "🥤",
      "🍓"
    ],
    "example": "“Martini please 🍸”; “Friday night 🍸”"
  },
  {
    "unicode": "🍹",
    "name": "Tropical Drink",
    "explanation": "Colorful drink with fruit.",
    "usage": "Vacation, beach, party",
    "category": "Food",
    "related": [
      "🥗",
      "🥚",
      "🌮",
      "🥣",
      "🍺",
      "🍲",
      "🍅",
      "🍞"
    ],
    "example": "“Beach vibes 🍹”; “Tropical getaway 🍹”"
  },
  {
    "unicode": "🍾",
    "name": "Bottle With Popping Cork",
    "explanation": "Champagne; celebrations",
    "usage": "Toasts, special occasions",
    "category": "Food",
    "related": [
      "🥤",
      "🍖",
      "🍱",
      "🧈",
      "🥟",
      "🍣",
      "🥃",
      "🍼"
    ],
    "example": "“Celebration 🍾”; “Party time 🍾”"
  },
  {
    "unicode": "🍼",
    "name": "Baby Bottle",
    "explanation": "Bottle with milk or formula. Represents babies, feeding, or nurturing.",
    "usage": "Baby care, infants",
    "category": "Food",
    "related": [
      "🍜",
      "🍋",
      "🥘",
      "🥡",
      "🍩",
      "🧃",
      "🍌",
      "🍒"
    ],
    "example": "“Feeding 🍼”; “Baby time 🍼”"
  },
  {
    "unicode": "🍩",
    "name": "Doughnut",
    "explanation": "Sweet pastry",
    "usage": "Dessert, snack, indulgence",
    "category": "Background",
    "related": [
      "🧀",
      "🍈",
      "🥧",
      "🍑",
      "🌭",
      "🧁",
      "🍾",
      "🥣"
    ],
    "example": "“Chocolate doughnut 🍩”; “Snack 🍩”"
  },
  {
    "unicode": "🍪",
    "name": "Cookie",
    "explanation": "Cookie; sweet treat",
    "usage": "Dessert, snack",
    "category": "Food",
    "related": [
      "🌶️",
      "🧂",
      "🍞",
      "🍨",
      "🍳",
      "🍑",
      "🫐",
      "🥣"
    ],
    "example": "“Chocolate chip cookie 🍪”; “Yummy 🍪”"
  },
  {
    "unicode": "🎂",
    "name": "Birthday Cake",
    "explanation": "Decorated cake. Represents birthdays, celebrations, or parties.",
    "usage": "Birthdays, anniversaries",
    "category": "Food",
    "related": [
      "🥩",
      "🍧",
      "🍘",
      "🍍",
      "🍏",
      "🍥",
      "🍵",
      "🍼"
    ],
    "example": "“Happy birthday 🎂”; “Cake time 🎂”"
  },
  {
    "unicode": "🍰",
    "name": "Shortcake",
    "explanation": "Slice of cake. Represents dessert, sweetness, or indulgence.",
    "usage": "Dessert, celebrations",
    "category": "Food",
    "related": [
      "🍓",
      "🍔",
      "🍠",
      "🥪",
      "🥑",
      "🍕",
      "🥣",
      "🌽"
    ],
    "example": "“Dessert 🍰”; “Yummy 🍰”"
  },
  {
    "unicode": "🧁",
    "name": "Cupcake",
    "explanation": "Small frosted cake. Represents dessert, celebration, or sweetness.",
    "usage": "Birthdays, treats, dessert",
    "category": "Food",
    "related": [
      "🥕",
      "🍱",
      "🥮",
      "🌰",
      "🍞",
      "🥜",
      "🥤",
      "🍳"
    ],
    "example": "“Cupcake 🧁”; “Sweet 🧁”"
  },
  {
    "unicode": "🥧",
    "name": "Pie",
    "explanation": "Freshly baked pie.",
    "usage": "Dessert, holiday, baking",
    "category": "Food",
    "related": [
      "🥜",
      "🌽",
      "🍕",
      "🥬",
      "🍦",
      "🍅",
      "🍤",
      "🍰"
    ],
    "example": "“Apple pie 🥧”; “Freshly baked 🥧”"
  },
  {
    "unicode": "🍫",
    "name": "Chocolate Bar",
    "explanation": "Sweet chocolate bar. Represents dessert, indulgence, or gifts.",
    "usage": "Snacks, sweets, treats",
    "category": "Food",
    "related": [
      "🥝",
      "🍞",
      "🥕",
      "🍪",
      "🍳",
      "🍩",
      "🍨",
      "🧄"
    ],
    "example": "“Chocolate 🍫”; “Sweet tooth 🍫”"
  },
  {
    "unicode": "🍬",
    "name": "Candy",
    "explanation": "Wrapped candy. Symbolizes sweetness, treats, or fun.",
    "usage": "Halloween, sweets",
    "category": "Food",
    "related": [
      "🧇",
      "🥠",
      "🫔",
      "🥦",
      "🥜",
      "☕",
      "🥫",
      "🌰"
    ],
    "example": "“Candy 🍬”; “Treat 🍬”"
  },
  {
    "unicode": "🍭",
    "name": "Lollipop",
    "explanation": "Colorful lollipop. Represents fun, candy, or children.",
    "usage": "Kids, treats, playful",
    "category": "Food",
    "related": [
      "🍊",
      "🍲",
      "☕",
      "🥤",
      "🌽",
      "🍟",
      "🥒",
      "🍔"
    ],
    "example": "“Lollipop 🍭”; “Sweet 🍭”"
  },
  {
    "unicode": "🍯",
    "name": "Honey Pot",
    "explanation": "Jar of honey. Represents sweetness, cooking, or nature.",
    "usage": "Sweetness, food, bees",
    "category": "Food",
    "related": [
      "🍉",
      "🍛",
      "🍣",
      "🍼",
      "🥛",
      "🥂",
      "🍬",
      "🍇"
    ],
    "example": "“Honey 🍯”; “Sweet 🍯”"
  },
  {
    "unicode": "⌚",
    "name": "Watch",
    "explanation": "Wristwatch; timekeeping",
    "usage": "Talking about time, schedules, or fashion",
    "category": "Objects",
    "related": [
      "🔩",
      "🎛️",
      "📓",
      "🪆",
      "⚰️",
      "🚿",
      "👠",
      "🏍️"
    ],
    "example": "“Meeting at 3 ⌚”; “Nice watch ⌚”"
  },
  {
    "unicode": "📱",
    "name": "Mobile Phone",
    "explanation": "Smartphone with a screen. Represents communication, social media, or being online.",
    "usage": "Messaging, calls, tech",
    "category": "Objects",
    "related": [
      "🧲",
      "📘",
      "🧤",
      "📍",
      "🔑",
      "📒",
      "⛩️",
      "💸"
    ],
    "example": "“Call me 📱”; “Scroll time 📱”"
  },
  {
    "unicode": "📲",
    "name": "Mobile Phone With Arrow",
    "explanation": "Phone receiving or sending messages",
    "usage": "Texting, notifications",
    "category": "Objects",
    "related": [
      "🧻",
      "🛁",
      "🔗",
      "📻",
      "🎩",
      "⛓️",
      "⚙️",
      "🏌️♂️"
    ],
    "example": "“Message received 📲”; “Send me a text 📲”"
  },
  {
    "unicode": "💻",
    "name": "Laptop",
    "explanation": "Open laptop computer. Represents work, technology, coding, or modern life.",
    "usage": "Working, study, internet",
    "category": "Objects",
    "related": [
      "📓",
      "🚣♂️",
      "🪑",
      "📍",
      "🧤",
      "📑",
      "🔦",
      "🎚️"
    ],
    "example": "“Coding all day 💻”; “New laptop 💻”"
  },
  {
    "unicode": "🖥️",
    "name": "Desktop Computer",
    "explanation": "Represents computing, work, technology, or office setup.",
    "usage": "Work, tech discussions, computing",
    "category": "Objects",
    "related": [
      "👞",
      "🪘",
      "⌚",
      "🔦",
      "🪞",
      "🏮",
      "🚵♀️",
      "📁"
    ],
    "example": "“Working on the computer 🖥️”; “Tech setup 🖥️”"
  },
  {
    "unicode": "🖨️",
    "name": "Printer",
    "explanation": "Device for printing documents. Represents office work or document production.",
    "usage": "Printing, office tasks",
    "category": "Objects",
    "related": [
      "🖲️",
      "🧮",
      "📻",
      "📕",
      "💰",
      "🥻",
      "🛕",
      "📘"
    ],
    "example": "“Print this 🖨️”; “Office work 🖨️”"
  },
  {
    "unicode": "⌨️",
    "name": "Keyboard",
    "explanation": "Computer keyboard",
    "usage": "Typing, work, gaming",
    "category": "Objects",
    "related": [
      "📔",
      "🖨️",
      "💉",
      "🏌️♀️",
      "🚽",
      "📱",
      "🩹",
      "🏋️♂️"
    ],
    "example": "“Typing fast ⌨️”; “Work on keyboard ⌨️”"
  },
  {
    "unicode": "🖱️",
    "name": "Computer Mouse",
    "explanation": "Represents navigation, computers, or gaming.",
    "usage": "Computer use, tech",
    "category": "Objects",
    "related": [
      "📌",
      "🖊️",
      "🪛",
      "📁",
      "🛎️",
      "🖥️",
      "📂",
      "🚵♀️"
    ],
    "example": "“Click with mouse 🖱️”; “Computer 🖱️”"
  },
  {
    "unicode": "🖲️",
    "name": "Trackball",
    "explanation": "Input device for precise control. Represents technology or office tools.",
    "usage": "Tech, computer input",
    "category": "Objects",
    "related": [
      "👚",
      "🧢",
      "🛠️",
      "📐",
      "🔌",
      "🪞",
      "🧤",
      "💊"
    ],
    "example": "“Trackball 🖲️”; “Work setup 🖲️”"
  },
  {
    "unicode": "🕹️",
    "name": "Joystick",
    "explanation": "Gaming controller. Represents video games, gaming culture, or play.",
    "usage": "Games, arcade, fun",
    "category": "Objects",
    "related": [
      "🏄♀️",
      "💻",
      "🧺",
      "📺",
      "💊",
      "🚵♂️",
      "💒",
      "🪆"
    ],
    "example": "“Game on 🕹️”; “Play 🕹️”"
  },
  {
    "unicode": "🗜️",
    "name": "Clamp",
    "explanation": "Tool for holding objects",
    "usage": "Workshop, DIY",
    "category": "Objects",
    "related": [
      "🕯️",
      "🧴",
      "🏌️♂️",
      "🪕",
      "🪜",
      "🧗♀️",
      "🖲️",
      "🧗♂️"
    ],
    "example": "“Tighten 🗜️”; “Workshop 🗜️”"
  },
  {
    "unicode": "💽",
    "name": "Mini Disc",
    "explanation": "Media storage disc. Represents music, data, or technology.",
    "usage": "Music, storage",
    "category": "Objects",
    "related": [
      "🪔",
      "🖼️",
      "🤽♂️",
      "⚙️",
      "📰",
      "📄",
      "👒",
      "🧼"
    ],
    "example": "“Listen 💽”; “Old tech 💽”"
  },
  {
    "unicode": "💾",
    "name": "Floppy Disk",
    "explanation": "Legacy storage device. Represents saving, retro tech, or computing.",
    "usage": "Save files, retro tech",
    "category": "Objects",
    "related": [
      "🪤",
      "🩹",
      "🖲️",
      "🎛️",
      "👒",
      "🪑",
      "🧹",
      "🪣"
    ],
    "example": "“Save 💾”; “Old school 💾”"
  },
  {
    "unicode": "💿",
    "name": "Optical Disc",
    "explanation": "CD or DVD. Represents media, storage, or technology.",
    "usage": "Music, movies",
    "category": "Objects",
    "related": [
      "🛀",
      "🛒",
      "🧩",
      "🗼",
      "📀",
      "🦯",
      "🕳️",
      "👕"
    ],
    "example": "“CD collection 💿”; “Backup 💿”"
  },
  {
    "unicode": "📀",
    "name": "DVD",
    "explanation": "Disc for movies or data. Represents entertainment or storage.",
    "usage": "Movie, data",
    "category": "Objects",
    "related": [
      "🪗",
      "🏍️",
      "⛳",
      "📻",
      "🗼",
      "👑",
      "🧳",
      "🤽♀️"
    ],
    "example": "“Movie night 📀”; “Backup 📀”"
  },
  {
    "unicode": "🎥",
    "name": "Movie Camera",
    "explanation": "Filming or video recording",
    "usage": "Movies, videography",
    "category": "Objects",
    "related": [
      "⏲️",
      "trumpet",
      "🔧",
      "💽",
      "🏋️♀️",
      "🥾",
      "⏳",
      "🩹"
    ],
    "example": "“Filming 🎥”; “Record video 🎥”"
  },
  {
    "unicode": "🎬",
    "name": "Clapper Board",
    "explanation": "Film production tool.",
    "usage": "Movies, acting, Hollywood",
    "category": "Activities",
    "related": [
      "🥇",
      "🥋",
      "🏋️",
      "🎺",
      "🤾",
      "🏸",
      "🎗️",
      "🏇"
    ],
    "example": "“Lights, camera, action! 🎬”; “Movie night 🎬”"
  },
  {
    "unicode": "📷",
    "name": "Camera",
    "explanation": "Photography; pictures",
    "usage": "Taking photos, photography",
    "category": "Objects",
    "related": [
      "🚵♂️",
      "⚒️",
      "🖍️",
      "🪔",
      "⌚",
      "🪤",
      "⚙️",
      "🎚️"
    ],
    "example": "“Smile 📷”; “Photo time 📷”"
  },
  {
    "unicode": "📸",
    "name": "Camera",
    "explanation": "Classic photo camera. Represents photography, memories, or social media.",
    "usage": "Taking photos, memories, sight-seeing",
    "category": "Objects",
    "related": [
      "🎞️",
      "👝",
      "📝",
      "🤽♀️",
      "trumpet",
      "📰",
      "📎",
      "🏌️♀️"
    ],
    "example": "“Say cheese! 📸”; “Photo dump 📸”"
  },
  {
    "unicode": "📹",
    "name": "Video Camera",
    "explanation": "Recording video",
    "usage": "Filming, video content",
    "category": "Objects",
    "related": [
      "⚖️",
      "📂",
      "🎞️",
      "🔗",
      "🪞",
      "🧦",
      "🎥",
      "🖼️"
    ],
    "example": "“Recording 🎥”; “Event 📹”"
  },
  {
    "unicode": "🎞️",
    "name": "Film Frames",
    "explanation": "Film strip; cinema",
    "usage": "Movie, nostalgia",
    "category": "Objects",
    "related": [
      "🧳",
      "🎛️",
      "⚒️",
      "🧭",
      "⏱️",
      "💾",
      "📄",
      "📙"
    ],
    "example": "“Old movie 🎞️”; “Film 🎞️”"
  },
  {
    "unicode": "📺",
    "name": "Television",
    "explanation": "TV screen",
    "usage": "Watching TV, shows",
    "category": "Objects",
    "related": [
      "🧸",
      "🏄♀️",
      "📘",
      "👡",
      "🧮",
      "🏊♂️",
      "🛠️",
      "📗"
    ],
    "example": "“Binge watching 📺”; “News 📺”"
  },
  {
    "unicode": "📻",
    "name": "Radio",
    "explanation": "Device for listening to broadcasts. Represents music, news, or communication.",
    "usage": "Listening to news, music",
    "category": "Objects",
    "related": [
      "🖼️",
      "🤺",
      "👟",
      "🎙️",
      "🩺",
      "🪤",
      "🏄",
      "🧣"
    ],
    "example": "“Radio time 📻”; “Broadcast 📻”"
  },
  {
    "unicode": "🎙️",
    "name": "Studio Microphone",
    "explanation": "Professional microphone. Represents recording, podcasting, or singing.",
    "usage": "Recording, broadcasting",
    "category": "Objects",
    "related": [
      "🪆",
      "👚",
      "🛀",
      "⚰️",
      "👕",
      "🖱️",
      "🎩",
      "🕍"
    ],
    "example": "“Podcast 🎙️”; “Recording 🎙️”"
  },
  {
    "unicode": "🎚️",
    "name": "Level Slider",
    "explanation": "Represents adjustment, control, or audio mixing.",
    "usage": "Audio editing, volume control",
    "category": "Objects",
    "related": [
      "📷",
      "👝",
      "🚕",
      "🏮",
      "🧱",
      "⏲️",
      "📎",
      "📕"
    ],
    "example": "“Adjusting levels 🎚️”; “Mixing 🎚️”"
  },
  {
    "unicode": "🎛️",
    "name": "Control Knobs",
    "explanation": "Audio or device control interface. Represents adjustments or settings.",
    "usage": "Audio, electronics",
    "category": "Objects",
    "related": [
      "💰",
      "🖥️",
      "📚",
      "🕍",
      "🕹️",
      "🪛",
      "⚱️",
      "🛏️"
    ],
    "example": "“Turn the knobs 🎛️”; “Adjust settings 🎛️”"
  },
  {
    "unicode": "⏱️",
    "name": "Stopwatch",
    "explanation": "Time measuring device. Represents precision, sports, or timing.",
    "usage": "Timing, sports, work",
    "category": "Objects",
    "related": [
      "👖",
      "🚵♀️",
      "🧬",
      "👙",
      "🖌️",
      "🖱️",
      "⛪",
      "👗"
    ],
    "example": "“Timer ⏱️”; “Race ⏱️”"
  },
  {
    "unicode": "⏲️",
    "name": "Timer Clock",
    "explanation": "Kitchen or activity timer. Represents cooking, timing, or countdown.",
    "usage": "Cooking, timing tasks",
    "category": "Objects",
    "related": [
      "🪟",
      "🚣♂️",
      "🔬",
      "📹",
      "⚒️",
      "🔨",
      "🧲",
      "🛰️"
    ],
    "example": "“Set the timer ⏲️”; “Countdown ⏲️”"
  },
  {
    "unicode": "⏰",
    "name": "Alarm Clock",
    "explanation": "Represents waking up, time, or reminders.",
    "usage": "Morning, punctuality",
    "category": "Objects",
    "related": [
      "🧴",
      "👔",
      "🩺",
      "🚣♂️",
      "⌛",
      "🧼",
      "📄",
      "🚕"
    ],
    "example": "“Wake up ⏰”; “Alarm set ⏰”"
  },
  {
    "unicode": "🕰️",
    "name": "Mantelpiece Clock",
    "explanation": "Decorative clock. Represents timekeeping or antique style.",
    "usage": "Home decor, time",
    "category": "Objects",
    "related": [
      "🪥",
      "🧩",
      "🪒",
      "📑",
      "👖",
      "📗",
      "📃",
      "🏊♀️"
    ],
    "example": "“Old clock 🕰️”; “Time flies 🕰️”"
  },
  {
    "unicode": "🧭",
    "name": "Compass",
    "explanation": "Navigation tool. Represents direction, travel, or exploration.",
    "usage": "Travel, finding way",
    "category": "Objects",
    "related": [
      "🎮",
      "⌚",
      "🚬",
      "🧸",
      "🪣",
      "🚵♀️",
      "📍",
      "🪔"
    ],
    "example": "“Compass 🧭”; “Adventure 🧭”"
  },
  {
    "unicode": "🧱",
    "name": "Brick",
    "explanation": "Single construction brick.",
    "usage": "Building, growth, foundations",
    "category": "Objects",
    "related": [
      "💿",
      "🛁",
      "🚴♀️",
      "📓",
      "🩹",
      "👜",
      "🕯️",
      "🖌️"
    ],
    "example": "“One brick at a time 🧱”; “New wall 🧱”"
  },
  {
    "unicode": "⚙️",
    "name": "Gear",
    "explanation": "Machinery, settings",
    "usage": "Engineering, mechanics, settings",
    "category": "Objects",
    "related": [
      "🖥️",
      "🚴♀️",
      "🔌",
      "🛎️",
      "📁",
      "🧭",
      "🎚️",
      "⌚"
    ],
    "example": "“Adjust ⚙️”; “Settings ⚙️”"
  },
  {
    "unicode": "🪛",
    "name": "Screwdriver",
    "explanation": "Tool for screws. Represents repair, construction, or DIY.",
    "usage": "DIY, tools",
    "category": "Objects",
    "related": [
      "🚵♂️",
      "🎒",
      "🏄♀️",
      "🔗",
      "🧗♂️",
      "🛌",
      "🗂️",
      "⌛"
    ],
    "example": "“Screwdriver 🪛”; “Tighten 🪛”"
  },
  {
    "unicode": "🔧",
    "name": "Wrench",
    "explanation": "Tool for tightening bolts. Represents repair, fixing, or engineering.",
    "usage": "DIY, tools",
    "category": "Objects",
    "related": [
      "🏄♀️",
      "🛁",
      "🪜",
      "⌚",
      "👙",
      "⏲️",
      "🏌️♂️",
      "📚"
    ],
    "example": "“Fix it 🔧”; “Mechanical work 🔧”"
  },
  {
    "unicode": "🔨",
    "name": "Hammer",
    "explanation": "Tool for nailing or building. Represents construction, DIY, or repair.",
    "usage": "Building, projects",
    "category": "Objects",
    "related": [
      "🚽",
      "🏊♀️",
      "🛢️",
      "👒",
      "🎛️",
      "⛳",
      "👔",
      "🖊️"
    ],
    "example": "“Hammer 🔨”; “DIY 🔨”"
  },
  {
    "unicode": "⚒️",
    "name": "Hammer and Pick",
    "explanation": "Tool combination. Represents mining, work, or construction.",
    "usage": "Mining, labor, industry",
    "category": "Objects",
    "related": [
      "🛎️",
      "🧤",
      "👖",
      "🛋️",
      "👡",
      "🚽",
      "🚵♂️",
      "🧰"
    ],
    "example": "“Tools ⚒️”; “Work ⚒️”"
  },
  {
    "unicode": "🛠️",
    "name": "Hammer and Wrench",
    "explanation": "Crossed tools. Represents maintenance, repair, or engineering.",
    "usage": "DIY, repair, tools",
    "category": "Objects",
    "related": [
      "📏",
      "🪕",
      "🛕",
      "⌨️",
      "👖",
      "🤽♂️",
      "🧺",
      "👑"
    ],
    "example": "“Fixing things 🛠️”; “Workshop 🛠️”"
  },
  {
    "unicode": "🪚",
    "name": "Saw",
    "explanation": "Hand saw tool. Represents construction, woodworking, or cutting.",
    "usage": "DIY, carpentry",
    "category": "Objects",
    "related": [
      "📹",
      "👙",
      "📃",
      "🖊️",
      "🧯",
      "⛳",
      "🤽♂️",
      "🚴♀️"
    ],
    "example": "“Cutting wood 🪚”; “DIY 🪚”"
  },
  {
    "unicode": "🪓",
    "name": "Axe",
    "explanation": "Axe tool",
    "usage": "Chopping, woodwork",
    "category": "Objects",
    "related": [
      "🧬",
      "🪣",
      "🪑",
      "🗂️",
      "🕰️",
      "📍",
      "🎛️",
      "🏌️♀️"
    ],
    "example": "“Chop wood 🪓”; “Tool 🪓”"
  },
  {
    "unicode": "🔩",
    "name": "Bolt",
    "explanation": "Hardware bolt",
    "usage": "Construction, DIY",
    "category": "Objects",
    "related": [
      "🧦",
      "🏷️",
      "🎞️",
      "🪑",
      "📌",
      "🔋",
      "👞",
      "🤺"
    ],
    "example": "“Tighten 🔩”; “Assembly 🔩”"
  },
  {
    "unicode": "⚖️",
    "name": "Balance Scale",
    "explanation": "Measuring weight",
    "usage": "Justice, measurement",
    "category": "Objects",
    "related": [
      "🩺",
      "🛀",
      "🏮",
      "🥾",
      "🧩",
      "⛪",
      "🦯",
      "📸"
    ],
    "example": "“Court ⚖️”; “Fairness ⚖️”"
  },
  {
    "unicode": "🧰",
    "name": "Toolbox",
    "explanation": "Filled metal tool box.",
    "usage": "Repair, handyman, skills",
    "category": "Objects",
    "related": [
      "🪛",
      "🥾",
      "🧦",
      "🪆",
      "👛",
      "📚",
      "👔",
      "🧮"
    ],
    "example": "“Fix it day 🧰”; “Grab the tools 🧰”"
  },
  {
    "unicode": "🧲",
    "name": "Magnet",
    "explanation": "Magnet symbol. Represents attraction, science, or pulling things together.",
    "usage": "Physics, attraction",
    "category": "Objects",
    "related": [
      "🪓",
      "⚰️",
      "📙",
      "🕍",
      "🎥",
      "🧤",
      "🎒",
      "👠"
    ],
    "example": "“Magnet 🧲”; “Pull together 🧲”"
  },
  {
    "unicode": "🪀",
    "name": "Yo-Yo",
    "explanation": "Toy for play. Represents fun, childhood, or nostalgia.",
    "usage": "Play, toys",
    "category": "Objects",
    "related": [
      "🗜️",
      "🧳",
      "🖍️",
      "🛢️",
      "🗝️",
      "🖲️",
      "🏄♂️",
      "🕯️"
    ],
    "example": "“Playing 🪀”; “Fun 🪀”"
  },
  {
    "unicode": "🪁",
    "name": "Kite",
    "explanation": "Colorful flying kite. Represents wind, freedom, or childhood play.",
    "usage": "Spring, wind, outdoors",
    "category": "Activities",
    "related": [
      "🤹",
      "🎣",
      "🏵️",
      "🏐",
      "🥇",
      "🚴",
      "🏹",
      "🎗️"
    ],
    "example": "“Fly high 🪁”; “Kite flying 🪁”"
  },
  {
    "unicode": "🛒",
    "name": "Shopping Cart",
    "explanation": "Standard grocery cart.",
    "usage": "Shopping, retail therapy, household needs",
    "category": "Objects",
    "related": [
      "🛕",
      "🖥️",
      "👔",
      "🔑",
      "🛀",
      "📲",
      "🧬",
      "🗝️"
    ],
    "example": "“Grocery list 🛒”; “Shopping cart full 🛒”"
  },
  {
    "unicode": "💡",
    "name": "Light Bulb",
    "explanation": "Represents ideas, inspiration, or innovation. Symbolizes thinking, creativity, or new concepts.",
    "usage": "Sharing ideas, brainstorming, eureka moments",
    "category": "Background",
    "related": [
      "📂",
      "📷",
      "🗞️",
      "🚣♀️",
      "👛",
      "🪣",
      "🧪",
      "🧽"
    ],
    "example": "“I have an idea 💡”; “Lightbulb moment 💡”"
  },
  {
    "unicode": "🔦",
    "name": "Flashlight",
    "explanation": "Portable light source. Represents searching, exploration, or illumination.",
    "usage": "Exploring, looking for things, guidance",
    "category": "Objects",
    "related": [
      "🧥",
      "🪕",
      "👒",
      "📺",
      "🏊♀️",
      "🧺",
      "💉",
      "⛪"
    ],
    "example": "“Grab the flashlight 🔦”; “Let’s explore 🔦”"
  },
  {
    "unicode": "🕯️",
    "name": "Candle",
    "explanation": "Wax candle with flame. Represents light, warmth, meditation, or ceremonies.",
    "usage": "Relaxation, remembrance, ambiance",
    "category": "Objects",
    "related": [
      "⚱️",
      "🧲",
      "🕌",
      "🧫",
      "🎥",
      "🚬",
      "🏄♂️",
      "💿"
    ],
    "example": "“Candlelit dinner 🕯️”; “Meditation 🕯️”"
  },
  {
    "unicode": "🪔",
    "name": "Diya Lamp",
    "explanation": "Oil lamp used in Indian festivals. Symbolizes light, spirituality, and Diwali.",
    "usage": "Religious celebrations, light",
    "category": "Objects",
    "related": [
      "🗼",
      "🧗♀️",
      "🎒",
      "🔦",
      "🪆",
      "🪜",
      "⚰️",
      "📀"
    ],
    "example": "“Diya 🪔”; “Festival of Lights 🪔”"
  },
  {
    "unicode": "🏮",
    "name": "Red Paper Lantern",
    "explanation": "Traditional red lantern. Represents festivals, decorations, or Asian culture.",
    "usage": "Celebrations, festivals",
    "category": "Objects",
    "related": [
      "📹",
      "🪚",
      "🪅",
      "🧦",
      "🗞️",
      "🪞",
      "🛏️",
      "📁"
    ],
    "example": "“Festival 🏮”; “Decorative lantern 🏮”"
  },
  {
    "unicode": "🪑",
    "name": "Chair",
    "explanation": "Simple seating object. Represents furniture, comfort, or rest.",
    "usage": "Seating, home, office",
    "category": "Objects",
    "related": [
      "🖍️",
      "💒",
      "⏲️",
      "👝",
      "🎮",
      "🖨️",
      "🗞️",
      "⌛"
    ],
    "example": "“Sit here 🪑”; “Comfortable 🪑”"
  },
  {
    "unicode": "🛋️",
    "name": "Couch and Lamp",
    "explanation": "Living room furniture.",
    "usage": "Home, comfort, relax",
    "category": "Objects",
    "related": [
      "⌛",
      "👖",
      "🪅",
      "🗜️",
      "🩺",
      "💻",
      "⏱️",
      "💡"
    ],
    "example": "“Chill day 🛋️”; “Movie night 🛋️”"
  },
  {
    "unicode": "🛏️",
    "name": "Bed",
    "explanation": "Represents sleep, rest, or bedroom. Symbolizes relaxation, comfort, or night time.",
    "usage": "Sleep, bedroom, comfort",
    "category": "Objects",
    "related": [
      "👙",
      "⏱️",
      "📲",
      "🕌",
      "⌚",
      "🖍️",
      "📕",
      "🔬"
    ],
    "example": "“Time to sleep 🛏️”; “Good night 🛏️”"
  },
  {
    "unicode": "🪞",
    "name": "Mirror",
    "explanation": "Reflective object. Represents self-reflection, decor, or vanity.",
    "usage": "Bathroom, vanity",
    "category": "Objects",
    "related": [
      "🔧",
      "🚕",
      "🚪",
      "🧮",
      "🛌",
      "🛠️",
      "🧗♂️",
      "📺"
    ],
    "example": "“Look in the mirror 🪞”; “Reflect 🪞”"
  },
  {
    "unicode": "🖼️",
    "name": "Framed Picture",
    "explanation": "Artwork or photo",
    "usage": "Decoration, art",
    "category": "Objects",
    "related": [
      "🔭",
      "🪣",
      "🚴♂️",
      "🪀",
      "📃",
      "🚽",
      "🪕",
      "📁"
    ],
    "example": "“Hang picture 🖼️”; “Gallery 🖼️”"
  },
  {
    "unicode": "🪟",
    "name": "Window",
    "explanation": "Represents openness, view, or light. Symbolizes transparency or perspective.",
    "usage": "Home, outdoors, clarity",
    "category": "Objects",
    "related": [
      "🥾",
      "🪥",
      "🚣♀️",
      "🧭",
      "🔭",
      "📂",
      "💡",
      "🛢️"
    ],
    "example": "“Look out 🪟”; “Window view 🪟”"
  },
  {
    "unicode": "🚪",
    "name": "Door",
    "explanation": "Represents entrance, exit, or privacy. Symbolizes opportunities or closure.",
    "usage": "Opening, leaving, privacy",
    "category": "Objects",
    "related": [
      "🤽♀️",
      "💉",
      "🧬",
      "🏄♂️",
      "🏌️♀️",
      "🧸",
      "🎥",
      "🏷️"
    ],
    "example": "“Close the door 🚪”; “New opportunity 🚪”"
  },
  {
    "unicode": "🛎️",
    "name": "Bellhop Bell",
    "explanation": "Service bell",
    "usage": "Hotel, attention",
    "category": "Objects",
    "related": [
      "🩹",
      "👡",
      "🥻",
      "⌨️",
      "🪕",
      "🏋️♂️",
      "🧗♂️",
      "🏄♀️"
    ],
    "example": "“Ring bell 🛎️”; “Reception 🛎️”"
  },
  {
    "unicode": "🧳",
    "name": "Luggage",
    "explanation": "Suitcase. Represents travel, packing, or trips.",
    "usage": "Travel, vacation, trips",
    "category": "Objects",
    "related": [
      "🔩",
      "🩹",
      "⚰️",
      "📒",
      "🕯️",
      "📍",
      "👜",
      "🎛️"
    ],
    "example": "“Pack your bag 🧳”; “Travel 🧳”"
  },
  {
    "unicode": "⏳",
    "name": "Hourglass",
    "explanation": "Passage of time",
    "usage": "Waiting, patience",
    "category": "Objects",
    "related": [
      "📑",
      "👚",
      "🎸",
      "🧳",
      "💒",
      "📸",
      "🧗♀️",
      "🗞️"
    ],
    "example": "“Time is running ⏳”; “Patience ⏳”"
  },
  {
    "unicode": "⌛",
    "name": "Hourglass Done",
    "explanation": "Time up",
    "usage": "Deadline, waiting",
    "category": "Objects",
    "related": [
      "🪑",
      "🧽",
      "⏱️",
      "👟",
      "🛀",
      "🗞️",
      "🧼",
      "🏄♂️"
    ],
    "example": "“Time’s up ⌛”; “Deadline ⌛”"
  },
  {
    "unicode": "🚗",
    "name": "Car",
    "explanation": "Standard automobile. Represents driving, transportation, travel, or road trips.",
    "usage": "Talking about travel, driving, or commuting",
    "category": "Background",
    "related": [
      "🚦",
      "🚈",
      "🚘",
      "🏘️",
      "🌑",
      "🌤️",
      "🛣️",
      "🌞"
    ],
    "example": "“I’m driving 🚗”; “Road trip 🚗”"
  },
  {
    "unicode": "🚕",
    "name": "Taxi",
    "explanation": "Taxi cab; urban transport",
    "usage": "Hailing, traveling in city",
    "category": "Objects",
    "related": [
      "📙",
      "🪛",
      "📍",
      "🖍️",
      "🎒",
      "🔌",
      "💿",
      "👢"
    ],
    "example": "“Take a taxi 🚕”; “Cab ride 🚕”"
  },
  {
    "unicode": "🚙",
    "name": "Sport Utility Vehicle",
    "explanation": "SUV or crossover car. Represents family travel, outdoor trips, or road trips.",
    "usage": "Trips, adventure",
    "category": "Travel",
    "related": [
      "🌬️",
      "🏫",
      "🌞",
      "🌥️",
      "🏡",
      "🏛️",
      "🏨",
      "🚧"
    ],
    "example": "“Family SUV 🚙”; “Off-road 🚙”"
  },
  {
    "unicode": "🚌",
    "name": "Bus",
    "explanation": "Standard city bus. Represents public transportation, commuting, or travel.",
    "usage": "City travel, commuting",
    "category": "Travel",
    "related": [
      "🛼",
      "⛰️",
      "🌑",
      "🗾",
      "🛵",
      "🏝️",
      "🌗",
      "⛺"
    ],
    "example": "“Catch the bus 🚌”; “Travel 🚌”"
  },
  {
    "unicode": "🚎",
    "name": "Trolleybus",
    "explanation": "Electric bus on rails. Represents urban transport or public transit.",
    "usage": "Commuting, city transport",
    "category": "Travel",
    "related": [
      "🌍",
      "🚌",
      "🚞",
      "🚅",
      "🛤️",
      "🏣",
      "🚙",
      "🛵"
    ],
    "example": "“Ride the trolley 🚎”; “City travel 🚎”"
  },
  {
    "unicode": "🏎️",
    "name": "Racing Car",
    "explanation": "High-speed race car. Represents speed, racing, or excitement.",
    "usage": "Racing, cars, speed",
    "category": "Travel",
    "related": [
      "🌞",
      "🚓",
      "🛺",
      "🛣️",
      "🏬",
      "🌚",
      "🛤️",
      "🚁"
    ],
    "example": "“Fast car 🏎️”; “Race day 🏎️”"
  },
  {
    "unicode": "🚓",
    "name": "Police Car",
    "explanation": "Police vehicle. Represents law enforcement, emergencies, or safety.",
    "usage": "Police, security, emergency",
    "category": "Travel",
    "related": [
      "🛼",
      "🏢",
      "🗿",
      "🚐",
      "🌨️",
      "🏡",
      "🚍",
      "🌕"
    ],
    "example": "“Police car 🚓”; “Emergency 🚓”"
  },
  {
    "unicode": "🚑",
    "name": "Ambulance",
    "explanation": "Emergency medical vehicle. Represents health, help, or urgency.",
    "usage": "Medical emergencies",
    "category": "Travel",
    "related": [
      "🌬️",
      "🌝",
      "🌥️",
      "🚌",
      "🌗",
      "🗾",
      "🏣",
      "🚅"
    ],
    "example": "“Ambulance 🚑”; “Need help 🚑”"
  },
  {
    "unicode": "🚒",
    "name": "Fire Engine",
    "explanation": "Firefighting vehicle. Represents emergency services, safety, or fire response.",
    "usage": "Fire, emergencies",
    "category": "Travel",
    "related": [
      "🚔",
      "🛹",
      "🏚️",
      "🗽",
      "🏖️",
      "🚚",
      "⛰️",
      "🏛️"
    ],
    "example": "“Fire truck 🚒”; “Call emergency 🚒”"
  },
  {
    "unicode": "🚐",
    "name": "Minibus",
    "explanation": "Medium-sized passenger van. Represents group travel or transportation.",
    "usage": "Travel, group trips",
    "category": "Travel",
    "related": [
      "🏠",
      "🏝️",
      "🏚️",
      "⛰️",
      "🚒",
      "🚢",
      "🏢",
      "🌊"
    ],
    "example": "“Road trip 🚐”; “Group ride 🚐”"
  },
  {
    "unicode": "🛻",
    "name": "Pickup Truck",
    "explanation": "Utility truck. Represents work, transport, or outdoor activities.",
    "usage": "Hauling, outdoors, work",
    "category": "Travel",
    "related": [
      "🏝️",
      "🏘️",
      "🌎",
      "🛫",
      "⚓",
      "🌓",
      "🚓",
      "🏩"
    ],
    "example": "“Truck 🚛”; “Pickup 🛻”"
  },
  {
    "unicode": "🚚",
    "name": "Delivery Truck",
    "explanation": "Commercial delivery truck. Represents shipping, packages, or logistics.",
    "usage": "Delivery, shipping",
    "category": "Travel",
    "related": [
      "🚙",
      "🚧",
      "🌋",
      "⛴️",
      "🛻",
      "🏫",
      "🌌",
      "🚢"
    ],
    "example": "“Package arriving 🚚”; “Delivery truck 🚚”"
  },
  {
    "unicode": "🚛",
    "name": "Articulated Lorry",
    "explanation": "Large transport truck. Represents logistics, freight, or shipping.",
    "usage": "Transport, shipping",
    "category": "Travel",
    "related": [
      "🏪",
      "⛰️",
      "🏕️",
      "cable",
      "🏰",
      "⛅",
      "🚌",
      "🏛️"
    ],
    "example": "“Cargo truck 🚛”; “Freight 🚛”"
  },
  {
    "unicode": "🚜",
    "name": "Tractor",
    "explanation": "Agricultural tractor. Represents farming, rural life, or work.",
    "usage": "Farming, agriculture",
    "category": "Travel",
    "related": [
      "🚀",
      "🌍",
      "🏤",
      "🏝️",
      "🚛",
      "cable",
      "🏡",
      "🛸"
    ],
    "example": "“Tractor 🚜”; “Field work 🚜”"
  },
  {
    "unicode": "🏍️",
    "name": "Motorcycle",
    "explanation": "Motorcycle for travel",
    "usage": "Riding, adventure",
    "category": "Objects",
    "related": [
      "🧽",
      "🏊♀️",
      "🧗♂️",
      "📘",
      "🚴♀️",
      "🗼",
      "🎞️",
      "💰"
    ],
    "example": "“Motorcycle 🏍️ ride”; “Fast 🏍️”"
  },
  {
    "unicode": "🛵",
    "name": "Motor Scooter",
    "explanation": "Small motorbike. Represents urban travel, fun, or commuting.",
    "usage": "Scooters, city travel",
    "category": "Travel",
    "related": [
      "🏛️",
      "🌎",
      "🌌",
      "🛳️",
      "⛅",
      "⛈️",
      "🚀",
      "🌞"
    ],
    "example": "“Scooter 🛵”; “Commute 🛵”"
  },
  {
    "unicode": "🛺",
    "name": "Auto Rickshaw",
    "explanation": "Three-wheeled vehicle common in Asia. Represents city travel, taxis, or culture.",
    "usage": "Local travel, commuting",
    "category": "Travel",
    "related": [
      "🚟",
      "⛺",
      "🏯",
      "🏘️",
      "🚎",
      "🚗",
      "🚚",
      "🚀"
    ],
    "example": "“Rickshaw 🛺”; “City ride 🛺”"
  },
  {
    "unicode": "🚲",
    "name": "Bicycle",
    "explanation": "Two-wheeled pedal bike. Represents exercise, eco travel, or fun.",
    "usage": "Cycling, outdoors, commuting",
    "category": "Background",
    "related": [
      "🌋",
      "🏘️",
      "🚚",
      "🏛️",
      "🏤",
      "🚗",
      "🚀",
      "🚉"
    ],
    "example": "“Ride a bike 🚲”; “Morning exercise 🚲”"
  },
  {
    "unicode": "🛴",
    "name": "Kick Scooter",
    "explanation": "Small personal scooter. Represents short travel, fun, or urban transport.",
    "usage": "Fun, commuting",
    "category": "Travel",
    "related": [
      "⛰️",
      "taxi",
      "🌪️",
      "🏫",
      "🛣️",
      "⛴️",
      "🗽",
      "🚚"
    ],
    "example": "“Scoot around 🛴”; “Ride 🛴”"
  },
  {
    "unicode": "🛹",
    "name": "Skateboard",
    "explanation": "Skateboard for tricks and transport. Represents fun, youth, or sport.",
    "usage": "Skateboarding, tricks",
    "category": "Travel",
    "related": [
      "🛻",
      "🌗",
      "🏨",
      "🏭",
      "🌑",
      "🌩️",
      "🪐",
      "🚁"
    ],
    "example": "“Skateboard 🛹”; “Park 🛹”"
  },
  {
    "unicode": "🛼",
    "name": "Roller Skate",
    "explanation": "Quad roller skates. Represents retro fun, exercise, or leisure.",
    "usage": "Skating, recreation",
    "category": "Travel",
    "related": [
      "🏠",
      "🌕",
      "🚗",
      "🗾",
      "🏪",
      "🏦",
      "🏫",
      "🏭"
    ],
    "example": "“Roller skate 🛼”; “Fun 🛼”"
  },
  {
    "unicode": "🚏",
    "name": "Bus Stop",
    "explanation": "Represents a waiting place for public buses.",
    "usage": "Commuting, travel",
    "category": "Travel",
    "related": [
      "🏟️",
      "🛣️",
      "🚲",
      "🏰",
      "🛹",
      "🚌",
      "🚁",
      "🏦"
    ],
    "example": "“Wait at the bus stop 🚏”; “Next bus 🚏”"
  },
  {
    "unicode": "🗺️",
    "name": "World Map",
    "explanation": "Detailed map. Represents travel, planning, or exploration.",
    "usage": "Navigation, travel planning",
    "category": "Travel",
    "related": [
      "☁️",
      "🚃",
      "🚖",
      "🌫️",
      "🚧",
      "🛻",
      "🚏",
      "🌥️"
    ],
    "example": "“Check the map 🗺️”; “Adventure 🗺️”"
  },
  {
    "unicode": "🗾",
    "name": "Map of Japan",
    "explanation": "Represents Japan, geography, or travel.",
    "usage": "Travel, culture",
    "category": "Travel",
    "related": [
      "🚟",
      "🏰",
      "🛵",
      "🌨️",
      "🏖️",
      "🚜",
      "🌌",
      "🌧️"
    ],
    "example": "“Visit Japan 🗾”; “Map 🗾”"
  },
  {
    "unicode": "🏔️",
    "name": "Snow-Capped Mountain",
    "explanation": "Tall mountain with snow on top. Represents hiking, winter, or challenges.",
    "usage": "Outdoors, hiking, achievement",
    "category": "Background",
    "related": [
      "🌞",
      "🌧️",
      "🏜️",
      "🏪",
      "🌝",
      "🚍",
      "🛹",
      "🚏"
    ],
    "example": "“Peak performance 🏔️”; “Mountain air 🏔️”"
  },
  {
    "unicode": "⛰️",
    "name": "Mountain",
    "explanation": "Generic mountain. Represents nature, outdoors, or challenges.",
    "usage": "Hiking, nature",
    "category": "Travel",
    "related": [
      "🚙",
      "मोटरसाइकिल",
      "🛵",
      "⛈️",
      "🏗️",
      "🏡",
      "☁️",
      "🏪"
    ],
    "example": "“Hike ⛰️”; “Explore ⛰️”"
  },
  {
    "unicode": "🌋",
    "name": "Volcano",
    "explanation": "Erupting volcano. Represents intense heat, nature's power, or an explosion of emotion.",
    "usage": "Heat, anger, nature",
    "category": "Travel",
    "related": [
      "🏞️",
      "🚲",
      "🏗️",
      "🚌",
      "🚋",
      "🛼",
      "⛰️",
      "🚖"
    ],
    "example": "“Nature’s power 🌋”; “Hot magma 🌋”"
  },
  {
    "unicode": "🏕️",
    "name": "Camping",
    "explanation": "Tent in nature. Represents camping, outdoors, or vacations.",
    "usage": "Camping, adventure",
    "category": "Travel",
    "related": [
      "🌑",
      "🛹",
      "⛽",
      "🏗️",
      "🗿",
      "🏦",
      "🛫",
      "🌧️"
    ],
    "example": "“Camping trip 🏕️”; “Nature 🏕️”"
  },
  {
    "unicode": "🏖️",
    "name": "Beach With Umbrella",
    "explanation": "Beach scene. Represents summer, vacations, or relaxation.",
    "usage": "Summer, beach trips",
    "category": "Travel",
    "related": [
      "🛸",
      "🌋",
      "🌩️",
      "🚅",
      "🏡",
      "🚤",
      "🏯",
      "🏥"
    ],
    "example": "“Relax 🏖️”; “Vacation 🏖️”"
  },
  {
    "unicode": "🏜️",
    "name": "Desert",
    "explanation": "Arid desert scene. Represents heat, travel, or adventure.",
    "usage": "Travel, desert",
    "category": "Travel",
    "related": [
      "🚗",
      "🏪",
      "🏯",
      "🛳️",
      "🛣️",
      "🏔️",
      "🏨",
      "🗾"
    ],
    "example": "“Hot day 🏜️”; “Adventure 🏜️”"
  },
  {
    "unicode": "🏝️",
    "name": "Desert Island",
    "explanation": "Lonely island with a palm tree. Represents vacation, isolation, or tropical paradise.",
    "usage": "Vacation planning, summer, remote work",
    "category": "Travel",
    "related": [
      "🚢",
      "🚋",
      "🌦️",
      "🏛️",
      "🚍",
      "🚛",
      "🗿",
      "🛼"
    ],
    "example": "“Dream island 🏝️”; “Escape 🏝️”"
  },
  {
    "unicode": "🏞️",
    "name": "National Park",
    "explanation": "Scenic park or landscape. Represents nature, exploration, or sightseeing.",
    "usage": "Hiking, outdoors",
    "category": "Travel",
    "related": [
      "🚟",
      "cable",
      "🚧",
      "🏥",
      "🌙",
      "🌊",
      "🏭",
      "🌫️"
    ],
    "example": "“Visit the park 🏞️”; “Nature 🏞️”"
  },
  {
    "unicode": "🏟️",
    "name": "Stadium",
    "explanation": "Sports or concert venue. Represents events or competitions.",
    "usage": "Game, concert",
    "category": "Travel",
    "related": [
      "🌝",
      "🏠",
      "🌞",
      "🏤",
      "🚲",
      "🗽",
      "taxi",
      "🛩️"
    ],
    "example": "“Football game 🏟️”; “Event 🏟️”"
  },
  {
    "unicode": "🏛️",
    "name": "Classical Building",
    "explanation": "Represents museums, institutions, or classical architecture.",
    "usage": "Education, travel",
    "category": "Travel",
    "related": [
      "🚟",
      "🛵",
      "🏘️",
      "🏠",
      "🚜",
      "🏤",
      "cable",
      "🛺"
    ],
    "example": "“Visit museum 🏛️”; “Culture 🏛️”"
  },
  {
    "unicode": "🏗️",
    "name": "Building Construction",
    "explanation": "Construction site. Represents development, projects, or work.",
    "usage": "Construction, building",
    "category": "Travel",
    "related": [
      "🌗",
      "🛼",
      "🚃",
      "🌚",
      "🌨️",
      "🛤️",
      "🗾",
      "🌦️"
    ],
    "example": "“Under construction 🏗️”; “Build 🏗️”"
  },
  {
    "unicode": "🏘️",
    "name": "Houses",
    "explanation": "Cluster of houses. Represents neighborhoods, community, or real estate.",
    "usage": "Home, living area",
    "category": "Travel",
    "related": [
      "🏡",
      "🛸",
      "🚔",
      "🚈",
      "🏦",
      "taxi",
      "🌙",
      "🏚️"
    ],
    "example": "“Neighborhood 🏘️”; “Homes 🏘️”"
  },
  {
    "unicode": "🏚️",
    "name": "Derelict House",
    "explanation": "Abandoned house. Represents decay, danger, or mystery.",
    "usage": "Scary, abandoned",
    "category": "Travel",
    "related": [
      "🗺️",
      "✈️",
      "🌓",
      "🌩️",
      "⛴️",
      "🏔️",
      "☁️",
      "🏢"
    ],
    "example": "“Haunted 🏚️”; “Old house 🏚️”"
  },
  {
    "unicode": "🏠",
    "name": "House",
    "explanation": "Simple residential house.",
    "usage": "Home, family, living",
    "category": "Travel",
    "related": [
      "🚚",
      "🗺️",
      "🏝️",
      "🏫",
      "🏭",
      "🏕️",
      "🚲",
      "🏛️"
    ],
    "example": "“Home sweet home 🏠”; “New house 🏠”"
  },
  {
    "unicode": "🏡",
    "name": "House With Garden",
    "explanation": "Home with garden. Represents comfort, suburban life, or nature.",
    "usage": "Living, home",
    "category": "Travel",
    "related": [
      "🌪️",
      "🛸",
      "🚓",
      "🏢",
      "🏟️",
      "🛶",
      "🏤",
      "🌌"
    ],
    "example": "“My cozy home 🏡”; “Garden 🏡”"
  },
  {
    "unicode": "🏢",
    "name": "Office Building",
    "explanation": "Talle city building.",
    "usage": "Work, corporate, city life",
    "category": "Travel",
    "related": [
      "🛼",
      "🌚",
      "🌞",
      "🌕",
      "🏫",
      "🚙",
      "🛻",
      "🏩"
    ],
    "example": "“Office day 🏢”; “Big city 🏢”"
  },
  {
    "unicode": "🏬",
    "name": "Department Store",
    "explanation": "Large retail building. Represents shopping, commerce, or sales.",
    "usage": "Shopping, malls",
    "category": "Travel",
    "related": [
      "🚤",
      "🏜️",
      "🏚️",
      "🌍",
      "🚒",
      "🚈",
      "🛺",
      "🌫️"
    ],
    "example": "“Department store 🏬”; “Sale 🏬”"
  },
  {
    "unicode": "🏣",
    "name": "Japanese Post Office",
    "explanation": "Represents mail service in Japan.",
    "usage": "Mail, communication",
    "category": "Travel",
    "related": [
      "🚲",
      "🚅",
      "🌦️",
      "🚈",
      "🛸",
      "🌚",
      "⛴️",
      "🏛️"
    ],
    "example": "“Send mail 🏣”; “Post office 🏣”"
  },
  {
    "unicode": "🏤",
    "name": "Post Office",
    "explanation": "Generic post office. Represents sending mail, packages, or communication.",
    "usage": "Mail, logistics",
    "category": "Travel",
    "related": [
      "🌙",
      "🏭",
      "🌗",
      "⛺",
      "🚐",
      "✈️",
      "🚢",
      "🚌"
    ],
    "example": "“Drop letters 🏤”; “Post office 🏤”"
  },
  {
    "unicode": "🏥",
    "name": "Hospital",
    "explanation": "Medical building.",
    "usage": "Health, emergency, care",
    "category": "Travel",
    "related": [
      "🚚",
      "🌍",
      "मोटरसाइकिल",
      "🚟",
      "⚓",
      "🏛️",
      "⛽",
      "🏭"
    ],
    "example": "“Stay safe 🏥”; “Quick recovery 🏥”"
  },
  {
    "unicode": "🏦",
    "name": "Bank",
    "explanation": "Financial institution. Represents money, savings, or business.",
    "usage": "Finance, banking",
    "category": "Travel",
    "related": [
      "🏥",
      "🏩",
      "🚎",
      "🏭",
      "🚞",
      "🌥️",
      "🚍",
      "🏪"
    ],
    "example": "“Go to bank 🏦”; “Deposit 🏦”"
  },
  {
    "unicode": "🏨",
    "name": "Hotel",
    "explanation": "Accommodation building. Represents travel, lodging, or vacations.",
    "usage": "Booking, stay",
    "category": "Travel",
    "related": [
      "🌧️",
      "🛼",
      "🛺",
      "🚏",
      "🛩️",
      "🌚",
      "🌙",
      "🪐"
    ],
    "example": "“Hotel stay 🏨”; “Vacation 🏨”"
  },
  {
    "unicode": "🏩",
    "name": "Love Hotel",
    "explanation": "Short-stay hotel. Represents romance, relationships, or fun trips.",
    "usage": "Romantic trips",
    "category": "Travel",
    "related": [
      "🏠",
      "🏢",
      "🛶",
      "🚒",
      "🗺️",
      "🌌",
      "🛬",
      "🛸"
    ],
    "example": "“Date night 🏩”; “Stay 🏩”"
  },
  {
    "unicode": "💒",
    "name": "Wedding",
    "explanation": "Wedding chapel",
    "usage": "Marriage, celebration",
    "category": "Objects",
    "related": [
      "🪞",
      "🧗♂️",
      "💽",
      "📚",
      "📏",
      "🪝",
      "🛠️",
      "trumpet"
    ],
    "example": "“Wedding 💒”; “Big day 💒”"
  },
  {
    "unicode": "⛪",
    "name": "Church",
    "explanation": "Place of worship",
    "usage": "Religious events, architecture",
    "category": "Objects",
    "related": [
      "🎓",
      "💉",
      "🖌️",
      "🚴♂️",
      "🤽♀️",
      "📂",
      "🩹",
      "🕳️"
    ],
    "example": "“Sunday service ⛪”; “Wedding ⛪”"
  },
  {
    "unicode": "🕌",
    "name": "Mosque",
    "explanation": "Islamic place of worship",
    "usage": "Religion, culture",
    "category": "Objects",
    "related": [
      "🪤",
      "🧣",
      "🏄",
      "📕",
      "🗜️",
      "🎩",
      "🖼️",
      "🛠️"
    ],
    "example": "“Visit mosque 🕌”; “Prayer 🕌”"
  },
  {
    "unicode": "🛕",
    "name": "Hindu Temple",
    "explanation": "Temple for Hindu worship",
    "usage": "Culture, spirituality",
    "category": "Objects",
    "related": [
      "🧦",
      "🚴♀️",
      "🗞️",
      "👙",
      "👢",
      "🕳️",
      "💒",
      "🏋️♀️"
    ],
    "example": "“Hindu temple 🛕”; “Pilgrimage 🛕”"
  },
  {
    "unicode": "🕍",
    "name": "Synagogue",
    "explanation": "Jewish place of worship",
    "usage": "Religion, culture",
    "category": "Objects",
    "related": [
      "🚴♂️",
      "⚱️",
      "📐",
      "⚖️",
      "🪔",
      "🧺",
      "📙",
      "🚣♀️"
    ],
    "example": "“Synagogue 🕍 visit”; “Community 🕍”"
  },
  {
    "unicode": "⛩️",
    "name": "Shinto Shrine",
    "explanation": "Japanese shrine",
    "usage": "Travel, culture",
    "category": "Objects",
    "related": [
      "🏋️♀️",
      "🧺",
      "🧩",
      "⛳",
      "⚖️",
      "🪅",
      "💽",
      "🎓"
    ],
    "example": "“Visit shrine ⛩️”; “Festival ⛩️”"
  },
  {
    "unicode": "🗽",
    "name": "Statue of Liberty",
    "explanation": "Iconic New York landmark. Represents freedom, US, or travel.",
    "usage": "Tourism, US",
    "category": "Travel",
    "related": [
      "🏰",
      "🌪️",
      "🛵",
      "🌊",
      "🏝️",
      "🏖️",
      "⛰️",
      "🌕"
    ],
    "example": "“NYC trip 🗽”; “Freedom 🗽”"
  },
  {
    "unicode": "🗼",
    "name": "Tokyo Tower",
    "explanation": "Japanese landmark",
    "usage": "Travel, sightseeing",
    "category": "Objects",
    "related": [
      "🏋️♂️",
      "🪚",
      "🛠️",
      "🖲️",
      "👞",
      "🚴♀️",
      "📷",
      "🛒"
    ],
    "example": "“Tokyo Tower 🗼”; “Visit Japan 🗼”"
  },
  {
    "unicode": "🏰",
    "name": "Castle",
    "explanation": "Classic castle. Represents history, fantasy, or fairy tales.",
    "usage": "Tourism, fantasy",
    "category": "Travel",
    "related": [
      "🛵",
      "🛩️",
      "मोटरसाइकिल",
      "🏖️",
      "🌫️",
      "🌎",
      "🛴",
      "🏭"
    ],
    "example": "“Fairy tale 🏰”; “Castle 🏰”"
  },
  {
    "unicode": "🏯",
    "name": "Japanese Castle",
    "explanation": "Traditional Japanese castle. Represents history, culture, or travel.",
    "usage": "Travel, Japan",
    "category": "Travel",
    "related": [
      "🚁",
      "taxi",
      "🚙",
      "🛸",
      "⛈️",
      "🏡",
      "🛼",
      "✈️"
    ],
    "example": "“Visit Japan 🏯”; “Castle 🏯”"
  },
  {
    "unicode": "⚽",
    "name": "Soccer Ball",
    "explanation": "Standard black-and-white football. Represents the sport of soccer/football, teamwork, or sports in general.",
    "usage": "Talking about soccer games, playing, or watching",
    "category": "Activities",
    "related": [
      "⛷️",
      "🏈",
      "🎹",
      "🏉",
      "⛹️",
      "🏓",
      "🎭",
      "🏸"
    ],
    "example": "“Let’s play ⚽”; “Soccer match ⚽”"
  },
  {
    "unicode": "🏀",
    "name": "Basketball",
    "explanation": "Orange ball with black lines. Represents basketball sport, athleticism, or games.",
    "usage": "Playing basketball, sports",
    "category": "Activities",
    "related": [
      "🚴",
      "🛷",
      "🏏",
      "🎧",
      "🎫",
      "🚵",
      "🥇",
      "🎬"
    ],
    "example": "“Basketball game 🏀”; “Shoot hoops 🏀”"
  },
  {
    "unicode": "🏈",
    "name": "American Football",
    "explanation": "Brown football with white stripes. Represents NFL, sports, or athletic events.",
    "usage": "Watching games, playing",
    "category": "Activities",
    "related": [
      "🎻",
      "🏒",
      "🏏",
      "🎖️",
      "🚣",
      "🥅",
      "🤼",
      "⛹️"
    ],
    "example": "“Football game 🏈”; “Touchdown 🏈”"
  },
  {
    "unicode": "⚾",
    "name": "Baseball",
    "explanation": "White ball with red stitching. Represents baseball sport or games.",
    "usage": "Playing, watching baseball",
    "category": "Activities",
    "related": [
      "🎺",
      "🏏",
      "🏸",
      "🎟️",
      "🚵",
      "🏋️",
      "🏑",
      "🏓"
    ],
    "example": "“Baseball match ⚾”; “Hit a home run ⚾”"
  },
  {
    "unicode": "🥎",
    "name": "Softball",
    "explanation": "Yellow ball similar to baseball. Represents softball sport or practice.",
    "usage": "Sports, games",
    "category": "Activities",
    "related": [
      "🤽",
      "🥊",
      "🥋",
      "🏋️",
      "🎬",
      "🥍",
      "🧗",
      "🏊"
    ],
    "example": "“Softball game 🥎”; “Practice 🥎”"
  },
  {
    "unicode": "🏐",
    "name": "Volleyball",
    "explanation": "White ball with pattern. Represents volleyball, teamwork, or beach sports.",
    "usage": "Playing volleyball, beach games",
    "category": "Activities",
    "related": [
      "🤾",
      "🎺",
      "🎫",
      "🏉",
      "🚵",
      "🥌",
      "🏵️",
      "🏁"
    ],
    "example": "“Beach volleyball 🏐”; “Spike 🏐”"
  },
  {
    "unicode": "🏉",
    "name": "Rugby Football",
    "explanation": "Oval ball. Represents rugby sport or games.",
    "usage": "Rugby, sports",
    "category": "Activities",
    "related": [
      "🧗",
      "🤾",
      "🛷",
      "🎧",
      "⚾",
      "🎼",
      "🏒",
      "🏏"
    ],
    "example": "“Rugby match 🏉”; “Try 🏉”"
  },
  {
    "unicode": "🎾",
    "name": "Tennis",
    "explanation": "Green tennis ball. Represents tennis sport, outdoor activity, or competition.",
    "usage": "Tennis matches, playing",
    "category": "Activities",
    "related": [
      "🥍",
      "🏸",
      "🏂",
      "🎗️",
      "🎬",
      "🏑",
      "🏓",
      "🤼"
    ],
    "example": "“Tennis match 🎾”; “Serve 🎾”"
  },
  {
    "unicode": "🏓",
    "name": "Ping Pong",
    "explanation": "Small paddle ball. Represents table tennis or casual indoor games.",
    "usage": "Playing ping pong",
    "category": "Activities",
    "related": [
      "🎗️",
      "🎖️",
      "🧗",
      "🏁",
      "🥉",
      "🪁",
      "🎟️",
      "🎬"
    ],
    "example": "“Ping pong 🏓”; “Game night 🏓”"
  },
  {
    "unicode": "🏸",
    "name": "Badminton",
    "explanation": "Shuttlecock and racket. Represents badminton sport or indoor/outdoor play.",
    "usage": "Sports, games",
    "category": "Activities",
    "related": [
      "🥈",
      "🏊",
      "🥅",
      "🏌️",
      "🎳",
      "🥊",
      "🎾",
      "🤼"
    ],
    "example": "“Badminton match 🏸”; “Play 🏸”"
  },
  {
    "unicode": "🥅",
    "name": "Goal Net",
    "explanation": "Soccer or hockey net. Represents scoring, goals, or sports.",
    "usage": "Sports discussions, scoring",
    "category": "Activities",
    "related": [
      "🥈",
      "🚵",
      "🏉",
      "🪁",
      "🎫",
      "🤹",
      "🛷",
      "⚽"
    ],
    "example": "“Score 🥅”; “Goal 🥅”"
  },
  {
    "unicode": "🏒",
    "name": "Ice Hockey",
    "explanation": "Hockey stick and puck. Represents ice hockey sport or winter activities.",
    "usage": "Sports, ice hockey",
    "category": "Activities",
    "related": [
      "🏇",
      "🏵️",
      "🥈",
      "🧶",
      "🎹",
      "🤿",
      "🥍",
      "🤸"
    ],
    "example": "“Hockey game 🏒”; “Puck 🏒”"
  },
  {
    "unicode": "🏑",
    "name": "Field Hockey",
    "explanation": "Field hockey stick and ball. Represents hockey sport on field.",
    "usage": "Sports, games",
    "category": "Activities",
    "related": [
      "🪁",
      "🏉",
      "🎷",
      "🎤",
      "🎟️",
      "🤹",
      "🏌️",
      "🏓"
    ],
    "example": "“Field hockey 🏑”; “Match 🏑”"
  },
  {
    "unicode": "🥍",
    "name": "Lacrosse",
    "explanation": "Lacrosse stick and ball. Represents lacrosse sport or team games.",
    "usage": "Sports, lacrosse",
    "category": "Activities",
    "related": [
      "🤾",
      "⛷️",
      "🏂",
      "🥌",
      "🏏",
      "🤸",
      "🎤",
      "🏵️"
    ],
    "example": "“Lacrosse match 🥍”; “Play 🥍”"
  },
  {
    "unicode": "🏏",
    "name": "Cricket",
    "explanation": "Bat and ball. Represents cricket sport, international games.",
    "usage": "Cricket match, sport",
    "category": "Activities",
    "related": [
      "🪁",
      "🎟️",
      "🎹",
      "🚵",
      "🥎",
      "🏈",
      "🏆",
      "🥋"
    ],
    "example": "“Cricket game 🏏”; “Score 🏏”"
  },
  {
    "unicode": "🥊",
    "name": "Boxing Glove",
    "explanation": "Represents boxing, combat sports, or fitness.",
    "usage": "Boxing, fighting, exercise",
    "category": "Activities",
    "related": [
      "🤼",
      "🎬",
      "🎖️",
      "🏇",
      "🥈",
      "🎹",
      "🏑",
      "🥁"
    ],
    "example": "“Training 🥊”; “Boxing match 🥊”"
  },
  {
    "unicode": "🥋",
    "name": "Martial Arts Uniform",
    "explanation": "Represents judo, karate, taekwondo, or martial arts.",
    "usage": "Martial arts, self-discipline",
    "category": "Activities",
    "related": [
      "🤸",
      "🥈",
      "🎣",
      "🏒",
      "🏸",
      "🧵",
      "⛹️",
      "🥎"
    ],
    "example": "“Karate class 🥋”; “Dojo 🥋”"
  },
  {
    "unicode": "🥌",
    "name": "Curling Stone",
    "explanation": "Stone used in curling. Represents winter sport or competitions.",
    "usage": "Curling, winter sports",
    "category": "Activities",
    "related": [
      "🤿",
      "🎧",
      "🤼",
      "🧵",
      "🎖️",
      "🏁",
      "🎳",
      "🎣"
    ],
    "example": "“Curling 🥌”; “Slide 🥌”"
  },
  {
    "unicode": "⛳",
    "name": "Flag in Hole",
    "explanation": "Golf; hole on course",
    "usage": "Sports, golf",
    "category": "Objects",
    "related": [
      "👑",
      "💾",
      "🪝",
      "🖱️",
      "👠",
      "🖌️",
      "⚖️",
      "🎙️"
    ],
    "example": "“Golf day ⛳”; “Hole in one ⛳”"
  },
  {
    "unicode": "🏹",
    "name": "Bow and Arrow",
    "explanation": "Represents archery, hunting, or precision sports.",
    "usage": "Archery, sport, target",
    "category": "Activities",
    "related": [
      "🎼",
      "🏒",
      "🥎",
      "🤾",
      "🎧",
      "⛷️",
      "🏀",
      "🥋"
    ],
    "example": "“Archery 🏹”; “Aim 🏹”"
  },
  {
    "unicode": "🎣",
    "name": "Fishing Pole",
    "explanation": "Rod with hook. Represents fishing, outdoor activity, or leisure.",
    "usage": "Fishing, relaxation",
    "category": "Activities",
    "related": [
      "🏇",
      "🚵",
      "🥌",
      "🏀",
      "🥁",
      "🤸",
      "🎾",
      "🎻"
    ],
    "example": "“Fishing 🎣”; “Catch fish 🎣”"
  },
  {
    "unicode": "🤿",
    "name": "Diving Mask",
    "explanation": "Scuba diving or snorkeling mask. Represents underwater sports or exploration.",
    "usage": "Diving, snorkeling",
    "category": "Activities",
    "related": [
      "🥈",
      "🏵️",
      "🏇",
      "🏹",
      "🛷",
      "🎺",
      "🤼",
      "🏓"
    ],
    "example": "“Dive 🤿”; “Underwater 🤿”"
  },
  {
    "unicode": "🏊",
    "name": "Swimmer",
    "explanation": "Person swimming. Represents swimming sport or leisure activity.",
    "usage": "Pool, beach, exercise",
    "category": "Activities",
    "related": [
      "🏁",
      "🏋️",
      "🎷",
      "🧵",
      "🏂",
      "⚾",
      "🥅",
      "🏅"
    ],
    "example": "“Swimming 🏊”; “Pool time 🏊”"
  },
  {
    "unicode": "🤽",
    "name": "Person Playing Water Polo",
    "explanation": "Water sport activity. Represents water polo or athletic play.",
    "usage": "Sports, water games",
    "category": "Activities",
    "related": [
      "🏂",
      "🥈",
      "🏅",
      "🏵️",
      "🥅",
      "🎺",
      "🏑",
      "🚴"
    ],
    "example": "“Water polo 🤽”; “Team game 🤽”"
  },
  {
    "unicode": "🚣",
    "name": "Person Rowing Boat",
    "explanation": "Rowing a boat. Represents water sport, exercise, or leisure.",
    "usage": "Rowing, boating",
    "category": "Activities",
    "related": [
      "🎼",
      "🥍",
      "🥁",
      "⛷️",
      "🏌️",
      "🏇",
      "🎭",
      "🎫"
    ],
    "example": "“Row the boat 🚣”; “Exercise 🚣”"
  },
  {
    "unicode": "🧗",
    "name": "Climber",
    "explanation": "Person climbing a rock or mountain. Represents adventure, sport, or challenge.",
    "usage": "Climbing, outdoor activity",
    "category": "Activities",
    "related": [
      "🎣",
      "🏏",
      "🎗️",
      "🚵",
      "🏇",
      "🥇",
      "🏂",
      "🏌️"
    ],
    "example": "“Rock climbing 🧗”; “Adventure 🧗”"
  },
  {
    "unicode": "🚵",
    "name": "Mountain Biker",
    "explanation": "Person riding mountain bike. Represents outdoor adventure or sports.",
    "usage": "Cycling, outdoors",
    "category": "Activities",
    "related": [
      "🏊",
      "🤿",
      "⚽",
      "🎻",
      "🎟️",
      "🎳",
      "🚴",
      "🏹"
    ],
    "example": "“Mountain biking 🚵”; “Trail ride 🚵”"
  },
  {
    "unicode": "🚴",
    "name": "Bicyclist",
    "explanation": "Person riding bicycle. Represents cycling, exercise, or travel.",
    "usage": "Exercise, commute",
    "category": "Activities",
    "related": [
      "🧘",
      "🏁",
      "🏆",
      "🥁",
      "🎻",
      "🤾",
      "🥉",
      "🤿"
    ],
    "example": "“Bike ride 🚴”; “Cycle 🚴”"
  },
  {
    "unicode": "🤸",
    "name": "Person Cartwheeling",
    "explanation": "Person performing a cartwheel. Represents gymnastics, flexibility, or fun.",
    "usage": "Gymnastics, playful activity",
    "category": "Activities",
    "related": [
      "🏹",
      "🛷",
      "🎺",
      "🎟️",
      "🎼",
      "⚽",
      "🎭",
      "🎹"
    ],
    "example": "“Cartwheel 🤸”; “Gym fun 🤸”"
  },
  {
    "unicode": "🤹",
    "name": "Person Juggling",
    "explanation": "Represents juggling, skill, or entertainment.",
    "usage": "Circus, fun, skill",
    "category": "Activities",
    "related": [
      "🏌️",
      "🥈",
      "🤸",
      "🚴",
      "🧵",
      "🎗️",
      "🏀",
      "🛷"
    ],
    "example": "“Juggling 🤹”; “Perform 🤹”"
  },
  {
    "unicode": "🏋️",
    "name": "Weight Lifter",
    "explanation": "Person lifting weights. Represents fitness, gym, or strength.",
    "usage": "Exercise, training",
    "category": "Activities",
    "related": [
      "🏓",
      "🏊",
      "🎣",
      "🥍",
      "🏉",
      "🎤",
      "🏀",
      "🏁"
    ],
    "example": "“Gym time 🏋️”; “Lift weights 🏋️”"
  },
  {
    "unicode": "🏋️♀️",
    "name": "Woman Lifting Weights",
    "explanation": "Weightlifting by woman",
    "usage": "Fitness, strength",
    "category": "Objects",
    "related": [
      "📝",
      "💰",
      "🎸",
      "🔬",
      "🛏️",
      "🚣♀️",
      "🧺",
      "🪜"
    ],
    "example": "“Strong woman 🏋️♀️”; “Gym 🏋️♀️”"
  },
  {
    "unicode": "🏋️♂️",
    "name": "Man Lifting Weights",
    "explanation": "Weightlifting by man",
    "usage": "Fitness, strength",
    "category": "Objects",
    "related": [
      "📚",
      "📱",
      "trumpet",
      "🚪",
      "🔩",
      "⚖️",
      "💒",
      "🩹"
    ],
    "example": "“Workout 🏋️♂️”; “Gym session 🏋️♂️”"
  },
  {
    "unicode": "🤺",
    "name": "Fencer",
    "explanation": "Fencing sport",
    "usage": "Swordplay, competition",
    "category": "Objects",
    "related": [
      "🏍️",
      "🏋️♂️",
      "⌨️",
      "👝",
      "🧗♂️",
      "🧹",
      "📏",
      "👚"
    ],
    "example": "“Fencing 🤺 match”; “Practice 🤺”"
  },
  {
    "unicode": "🤾",
    "name": "Person Playing Handball",
    "explanation": "Represents playing handball, active games, or exercise.",
    "usage": "Sports, team games",
    "category": "Activities",
    "related": [
      "⚾",
      "🏉",
      "🥎",
      "🎷",
      "🏇",
      "🎧",
      "⛹️",
      "⚽"
    ],
    "example": "“Handball 🤾”; “Match 🤾”"
  },
  {
    "unicode": "🏌️",
    "name": "Golfer",
    "explanation": "Person swinging golf club. Represents golf sport, leisure, or precision.",
    "usage": "Golfing, recreation",
    "category": "Activities",
    "related": [
      "🚣",
      "🤸",
      "🏆",
      "🤾",
      "⛹️",
      "🧶",
      "🏵️",
      "🧘"
    ],
    "example": "“Golf time 🏌️”; “Swing 🏌️”"
  },
  {
    "unicode": "🏌️♀️",
    "name": "Woman Golfing",
    "explanation": "Woman playing golf",
    "usage": "Sport, recreation",
    "category": "Objects",
    "related": [
      "🩹",
      "🎓",
      "⛳",
      "👕",
      "🧸",
      "⚱️",
      "🧯",
      "🔋"
    ],
    "example": "“Golf day 🏌️♀️”; “Practice swing 🏌️♀️”"
  },
  {
    "unicode": "🏌️♂️",
    "name": "Man Golfing",
    "explanation": "Man playing golf",
    "usage": "Sport, recreation",
    "category": "Objects",
    "related": [
      "🪥",
      "💊",
      "🔭",
      "📌",
      "🖼️",
      "🧭",
      "👜",
      "📝"
    ],
    "example": "“Golfing 🏌️♂️ today”; “Tee off 🏌️♂️”"
  },
  {
    "unicode": "🏇",
    "name": "Horse Racing",
    "explanation": "Person riding horse in a race. Represents equestrian sports or racing.",
    "usage": "Horse racing, sports",
    "category": "Activities",
    "related": [
      "🎺",
      "⛷️",
      "🧗",
      "🏀",
      "🏁",
      "🎖️",
      "🎣",
      "🎼"
    ],
    "example": "“Race day 🏇”; “Horse riding 🏇”"
  },
  {
    "unicode": "🧘",
    "name": "Person in Lotus Position",
    "explanation": "Person meditating. Represents zen, relaxation, or yoga.",
    "usage": "Meditation, yoga, mental health",
    "category": "Activities",
    "related": [
      "🤿",
      "🎟️",
      "🎣",
      "🥌",
      "🎨",
      "🏑",
      "🎭",
      "🥉"
    ],
    "example": "“Namaste 🧘”; “Zen moment 🧘”"
  },
  {
    "unicode": "🏄",
    "name": "Surfer",
    "explanation": "Surfing activity",
    "usage": "Water sport, beach",
    "category": "Objects",
    "related": [
      "🛢️",
      "🚵♀️",
      "🪔",
      "🗂️",
      "🤽♂️",
      "🎩",
      "🏍️",
      "🧹"
    ],
    "example": "“Surfing 🏄 today”; “Catch waves 🏄”"
  },
  {
    "unicode": "🏄♀️",
    "name": "Woman Surfing",
    "explanation": "Woman surfing",
    "usage": "Beach activity, sport",
    "category": "Objects",
    "related": [
      "🚴♂️",
      "🕹️",
      "🎒",
      "⚱️",
      "👢",
      "📁",
      "📚",
      "🕰️"
    ],
    "example": "“Surfing 🏄♀️”; “Fun day 🏄♀️”"
  },
  {
    "unicode": "🏄♂️",
    "name": "Man Surfing",
    "explanation": "Man surfing",
    "usage": "Beach sport",
    "category": "Objects",
    "related": [
      "⛳",
      "🕯️",
      "📻",
      "trumpet",
      "📂",
      "📎",
      "🧻",
      "📱"
    ],
    "example": "“Surfing 🏄♂️”; “Wave ride 🏄♂️”"
  },
  {
    "unicode": "🏊♀️",
    "name": "Woman Swimming",
    "explanation": "Woman swimming",
    "usage": "Fitness, sport",
    "category": "Objects",
    "related": [
      "⛓️",
      "🛠️",
      "🔮",
      "🧼",
      "👟",
      "📏",
      "🪆",
      "🏄"
    ],
    "example": "“Swimming laps 🏊♀️”; “Pool 🏊♀️”"
  },
  {
    "unicode": "🏊♂️",
    "name": "Man Swimming",
    "explanation": "Man swimming",
    "usage": "Fitness, sport",
    "category": "Objects",
    "related": [
      "🪀",
      "🦯",
      "🕳️",
      "🧺",
      "⚙️",
      "🪥",
      "👟",
      "🧩"
    ],
    "example": "“Pool day 🏊♂️”; “Swim practice 🏊♂️”"
  },
  {
    "unicode": "🤽♀️",
    "name": "Woman Playing Water Polo",
    "explanation": "Water polo sport",
    "usage": "Team water sport",
    "category": "Objects",
    "related": [
      "🔨",
      "🛠️",
      "👞",
      "⚒️",
      "👗",
      "🧫",
      "🧺",
      "📍"
    ],
    "example": "“Water polo 🤽♀️”; “Match day 🤽♀️”"
  },
  {
    "unicode": "🤽♂️",
    "name": "Man Playing Water Polo",
    "explanation": "Water polo sport",
    "usage": "Team sport",
    "category": "Objects",
    "related": [
      "📘",
      "🔨",
      "🔌",
      "👠",
      "🎓",
      "🏋️♀️",
      "🖼️",
      "🪤"
    ],
    "example": "“Playing water polo 🤽♂️”; “Game 🤽♂️”"
  },
  {
    "unicode": "🚣♀️",
    "name": "Woman Rowing Boat",
    "explanation": "Rowing activity",
    "usage": "Sport, recreation",
    "category": "Objects",
    "related": [
      "📲",
      "⏲️",
      "🪣",
      "📚",
      "🔗",
      "🗂️",
      "🧦",
      "⚙️"
    ],
    "example": "“Rowing 🚣♀️”; “Team practice 🚣♀️”"
  },
  {
    "unicode": "🚣♂️",
    "name": "Man Rowing Boat",
    "explanation": "Rowing activity",
    "usage": "Sport, recreation",
    "category": "Objects",
    "related": [
      "🏮",
      "🧢",
      "💡",
      "👡",
      "🖊️",
      "🧩",
      "👟",
      "🏄"
    ],
    "example": "“Rowing 🚣♂️”; “Morning exercise 🚣♂️”"
  },
  {
    "unicode": "🧗♀️",
    "name": "Woman Climbing",
    "explanation": "Rock climbing",
    "usage": "Fitness, adventure",
    "category": "Objects",
    "related": [
      "🥻",
      "🩹",
      "🧸",
      "⏱️",
      "🧻",
      "👚",
      "🔭",
      "📁"
    ],
    "example": "“Climbing 🧗♀️ today”; “Outdoor 🧗♀️”"
  },
  {
    "unicode": "🧗♂️",
    "name": "Man Climbing",
    "explanation": "Rock climbing",
    "usage": "Adventure, sport",
    "category": "Objects",
    "related": [
      "👗",
      "🕰️",
      "🪅",
      "⛩️",
      "📂",
      "🔑",
      "🚴♂️",
      "📚"
    ],
    "example": "“Climbing 🧗♂️”; “Mountain 🧗♂️”"
  },
  {
    "unicode": "🚵♀️",
    "name": "Woman Mountain Biking",
    "explanation": "Mountain biking",
    "usage": "Outdoor sport, adventure",
    "category": "Objects",
    "related": [
      "⚒️",
      "👔",
      "👛",
      "trumpet",
      "💰",
      "🪞",
      "🧬",
      "🪘"
    ],
    "example": "“Trail ride 🚵♀️”; “Fun 🚵♀️”"
  },
  {
    "unicode": "🚵♂️",
    "name": "Man Mountain Biking",
    "explanation": "Mountain biking",
    "usage": "Outdoor adventure",
    "category": "Objects",
    "related": [
      "🖲️",
      "👝",
      "🪚",
      "🪒",
      "🧗♀️",
      "🏋️♂️",
      "⚖️",
      "🏊♂️"
    ],
    "example": "“Biking 🚵♂️ today”; “Trail 🚵♂️”"
  },
  {
    "unicode": "🚴♀️",
    "name": "Woman Bicyclist",
    "explanation": "Cycling",
    "usage": "Exercise, commute",
    "category": "Objects",
    "related": [
      "⚰️",
      "🛌",
      "🗞️",
      "🔨",
      "🧪",
      "🪆",
      "👙",
      "📰"
    ],
    "example": "“Morning ride 🚴♀️”; “Exercise 🚴♀️”"
  },
  {
    "unicode": "🚴♂️",
    "name": "Man Bicyclist",
    "explanation": "Cycling",
    "usage": "Sport, commute",
    "category": "Objects",
    "related": [
      "💾",
      "🥾",
      "🛰️",
      "🪤",
      "🧫",
      "🪘",
      "🏋️♂️",
      "👟"
    ],
    "example": "“Cycling 🚴♂️”; “Race 🚴♂️”"
  },
  {
    "unicode": "🤩",
    "name": "Star-Struck",
    "explanation": "Face with stars for eyes. Shows excitement, amazement, or being impressed.",
    "usage": "Expressing awe, admiration, or amazement",
    "example": "“I can’t believe it 🤩”; “This is incredible 🤩”",
    "category": "Emotions",
    "related": [
      "🤗",
      "😗",
      "😉",
      "🤤",
      "😔",
      "🧑‍✈️",
      "💛",
      "👾"
    ]
  },
  {
    "unicode": "🥳",
    "name": "Partying Face",
    "explanation": "Smiling face wearing a party hat, often with a confetti blower. Represents celebration and joy.",
    "usage": "Celebrating birthdays, achievements, or events",
    "example": "“Happy Birthday 🥳”; “We did it 🥳”",
    "category": "Emotions",
    "related": [
      "🧑‍🎤",
      "🧡",
      "🧒",
      "🧑🌾",
      "✌️",
      "👿",
      "🦲",
      "👱"
    ]
  },
  {
    "unicode": "😎",
    "name": "Smiling Face With Sunglasses",
    "explanation": "Cool face with sunglasses. Shows confidence, satisfaction, or “cool” vibes.",
    "usage": "Expressing style, success, or relaxation",
    "example": "“Feeling great 😎”; “Vacation mode 😎”",
    "category": "Emotions",
    "related": [
      "😈",
      "🤖",
      "🧑‍🚀",
      "🧑🚒",
      "🤣",
      "🏃♀️",
      "🤟",
      "😺"
    ]
  },
  {
    "unicode": "🤓",
    "name": "Nerd Face",
    "explanation": "Face with glasses and buck teeth. Represents nerdiness, intelligence, or studying.",
    "usage": "Talking about learning, geek culture, or jokes",
    "example": "“Studying hard 🤓”; “Math class 🤓”",
    "category": "Emotions",
    "related": [
      "😶🌫️",
      "👆",
      "😜",
      "👈",
      "🧑‍🎓",
      "🧑‍🎤",
      "💜",
      "🧑⚕️"
    ]
  },
  {
    "unicode": "😔",
    "name": "Pensive Face",
    "explanation": "Face with downcast eyes. Represents sadness, disappointment, or contemplation.",
    "usage": "Feeling thoughtful, regretful, or sad",
    "example": "“I miss you 😔”; “Feeling down 😔”",
    "category": "Emotions",
    "related": [
      "😿",
      "🤐",
      "🧑‍🚒",
      "🩷",
      "😀",
      "🧡",
      "🧑🏭",
      "🧑‍💻"
    ]
  },
  {
    "unicode": "😪",
    "name": "Sleepy Face",
    "explanation": "Face with closed eyes and drooping mouth. Represents tiredness or sleepiness.",
    "usage": "Expressing fatigue, sleepiness",
    "example": "“So tired 😪”; “Nap time 😪”",
    "category": "Emotions",
    "related": [
      "🤡",
      "🤥",
      "🧑‍🔧",
      "🤠",
      "😄",
      "🤳",
      "🧑⚕️",
      "🧑✈️"
    ]
  },
  {
    "unicode": "🤤",
    "name": "Drooling Face",
    "explanation": "Face with drool coming out of mouth. Shows desire, hunger, or admiration.",
    "usage": "Hungry, craving food, awe",
    "example": "“That pizza 🤤”; “Looks delicious 🤤”",
    "category": "Emotions",
    "related": [
      "🫰",
      "🫧",
      "🧑🎓",
      "😤",
      "😐",
      "🧑‍🚀",
      "🧑🏭",
      "🤜"
    ]
  },
  {
    "unicode": "😴",
    "name": "Sleeping Face",
    "explanation": "Face with closed eyes, indicating deep sleep.",
    "usage": "Sleep, rest, or boredom",
    "example": "“Time to sleep 😴”; “Nap 😴”",
    "category": "Emotions",
    "related": [
      "😝",
      "😨",
      "🫵",
      "🦶",
      "🦾",
      "🥹",
      "👈",
      "😶"
    ]
  },
  {
    "unicode": "😷",
    "name": "Face With Medical Mask",
    "explanation": "Face wearing a mask. Represents illness, medical situations, or protection.",
    "usage": "Sick, COVID-era protection, concern for health",
    "example": "“Feeling sick 😷”; “Wear your mask 😷”",
    "category": "Emotions",
    "related": [
      "🧑🎨",
      "🥹",
      "🧑✈️",
      "😍",
      "🙀",
      "🤌",
      "🫣",
      "🧑💼"
    ]
  },
  {
    "unicode": "🤒",
    "name": "Face With Thermometer",
    "explanation": "Face showing illness with thermometer.",
    "usage": "Sick, fever, unwell",
    "example": "“Feeling sick 🤒”; “Temperature 🤒”",
    "category": "Emotions",
    "related": [
      "🧑🏭",
      "😚",
      "🧑🎓",
      "🧑🔧",
      "😝",
      "🧑‍🎨",
      "🧑‍🍳",
      "😭"
    ]
  },
  {
    "unicode": "🤕",
    "name": "Face With Head-Bandage",
    "explanation": "Face with head bandage. Represents injury or recovery.",
    "usage": "Injured, recovering, medical attention",
    "example": "“Ouch 🤕”; “Headache 🤕”",
    "category": "Emotions",
    "related": [
      "🧑⚕️",
      "😵",
      "🧑🎤",
      "✊",
      "🥱",
      "😩",
      "🧑‍🎨",
      "💑"
    ]
  },
  {
    "unicode": "🤢",
    "name": "Nauseated Face",
    "explanation": "Face showing nausea or disgust.",
    "usage": "Feeling sick, disgust",
    "example": "“I feel sick 🤢”; “Gross 🤢”",
    "category": "Emotions",
    "related": [
      "🧑🎓",
      "🤌",
      "😝",
      "🤜",
      "🧑🔬",
      "🧎",
      "🏃♀️",
      "👷"
    ]
  },
  {
    "unicode": "🤮",
    "name": "Face Vomiting",
    "explanation": "Face vomiting. Indicates extreme disgust or sickness.",
    "usage": "Repulsion, disgust",
    "example": "“That’s horrible 🤮”; “I can’t watch 🤮”",
    "category": "Emotions",
    "related": [
      "👵",
      "👿",
      "👏",
      "👊",
      "😭",
      "😁",
      "😄",
      "😢"
    ]
  },
  {
    "unicode": "🤧",
    "name": "Sneezing Face",
    "explanation": "Face sneezing or catching a cold.",
    "usage": "Allergies, sickness",
    "example": "“Allergic 🤧”; “Caught a cold 🤧”",
    "category": "Emotions",
    "related": [
      "👈",
      "👿",
      "🧑⚕️",
      "😜",
      "🥴",
      "🧑‍🚒",
      "😛",
      "🤣"
    ]
  },
  {
    "unicode": "🥵",
    "name": "Hot Face",
    "explanation": "Flushed face indicating overheating or heat stress.",
    "usage": "Feeling hot, overwhelmed",
    "example": "“It’s so hot 🥵”; “Too spicy 🥵”",
    "category": "Emotions",
    "related": [
      "🧑‍🎤",
      "🤫",
      "🤝",
      "🤯",
      "🥹",
      "😗",
      "🤨",
      "🤍"
    ]
  },
  {
    "unicode": "🥶",
    "name": "Cold Face",
    "explanation": "Face showing coldness, freezing.",
    "usage": "Cold weather, shock",
    "example": "“Freezing 🥶”; “So cold 🥶”",
    "category": "Emotions",
    "related": [
      "🧒",
      "🤍",
      "🤯",
      "🤥",
      "💜",
      "🫡",
      "🧑🎓",
      "👦"
    ]
  },
  {
    "unicode": "🥴",
    "name": "Woozy Face",
    "explanation": "Dizzy, confused, or tipsy expression.",
    "usage": "Confusion, sickness, intoxication",
    "example": "“Feeling weird 🥴”; “Too much 🍷 🥴”",
    "category": "Emotions",
    "related": [
      "🤩",
      "👮",
      "💙",
      "🧑‍💼",
      "✍️",
      "🤠",
      "👫",
      "👳"
    ]
  },
  {
    "unicode": "🥱",
    "name": "Yawning Face",
    "explanation": "Face yawning.",
    "usage": "Sleepiness, boredom",
    "example": "“So tired 🥱”; “Boring 🥱”",
    "category": "Emotions",
    "related": [
      "🧑‍🏫",
      "💅",
      "🧑🎤",
      "🧑‍🚀",
      "🤤",
      "👨❤️👨",
      "👍",
      "😇"
    ]
  },
  {
    "unicode": "🤠",
    "name": "Cowboy Hat Face",
    "explanation": "Smiling face with cowboy hat. Fun, adventurous, playful expression.",
    "usage": "Playfulness, western style, cheerful mood",
    "example": "“Howdy 🤠”; “Let’s go 🤠”",
    "category": "Emotions",
    "related": [
      "🥱",
      "🏃♂️",
      "😆",
      "😿",
      "🧍",
      "🧑‍🏫",
      "😬",
      "😛"
    ]
  },
  {
    "unicode": "😡",
    "name": "Pouting Face",
    "explanation": "Red, angry face showing frustration or rage.",
    "usage": "Expressing anger or annoyance",
    "example": "“I’m so mad 😡”; “Not happy 😡”",
    "category": "Emotions",
    "related": [
      "🧑🎤",
      "🧑‍💻",
      "🙌",
      "👇",
      "😽",
      "😻",
      "🧑‍💼",
      "🫱"
    ]
  },
  {
    "unicode": "😠",
    "name": "Angry Face",
    "explanation": "Standard angry face, frowning with eyebrows down.",
    "usage": "Mild irritation, displeasure",
    "example": "“Stop it 😠”; “Not acceptable 😠”",
    "category": "Emotions",
    "related": [
      "💛",
      "🤌",
      "☠️",
      "😿",
      "😺",
      "👻",
      "🤒",
      "🧑🚒"
    ]
  },
  {
    "unicode": "🤬",
    "name": "Face With Symbols on Mouth",
    "explanation": "Censored angry face, swearing or extreme rage.",
    "usage": "Strong anger, frustration, or expletives",
    "example": "“I can’t believe this 🤬”; “So frustrating 🤬”",
    "category": "Emotions",
    "related": [
      "🧑🎤",
      "💏",
      "🧑‍🌾",
      "🧑‍🔬",
      "👩",
      "👴",
      "👇",
      "😩"
    ]
  },
  {
    "unicode": "😤",
    "name": "Face With Steam From Nose",
    "explanation": "Face with puffing steam, showing frustration or pride.",
    "usage": "Anger, annoyance, triumph",
    "example": "“I’m not mad 😤”; “Feeling victorious 😤”",
    "category": "Emotions",
    "related": [
      "🤳",
      "😼",
      "🫰",
      "👽",
      "🥸",
      "😵💫",
      "🧑‍💼",
      "🧑‍🚒"
    ]
  },
  {
    "unicode": "😧",
    "name": "Anguished Face",
    "explanation": "Face showing shock, pain, or stress.",
    "usage": "Expressing distress or fear",
    "example": "“I can’t believe it 😧”; “So scary 😧”",
    "category": "Emotions",
    "related": [
      "💃",
      "😘",
      "👷",
      "👏",
      "❤️‍🔥",
      "😠",
      "✌️",
      "😃"
    ]
  },
  {
    "unicode": "😨",
    "name": "Fearful Face",
    "explanation": "Wide-eyed, open-mouth expression of fear or panic.",
    "usage": "Shock, fear, or anxiety",
    "example": "“That was terrifying 😨”; “Oh no 😨”",
    "category": "Emotions",
    "related": [
      "😬",
      "🧑🏫",
      "🥰",
      "🩷",
      "😂",
      "🧑‍🏫",
      "🧑⚖️",
      "😶"
    ]
  },
  {
    "unicode": "😩",
    "name": "Weary Face",
    "explanation": "Face showing exhaustion, frustration, or stress.",
    "usage": "Feeling tired, overwhelmed",
    "example": "“Long day 😩”; “So drained 😩”",
    "category": "Emotions",
    "related": [
      "🧑‍🚒",
      "😈",
      "🤬",
      "🏃♂️",
      "🧔",
      "💏",
      "🙌",
      "🧒"
    ]
  },
  {
    "unicode": "😫",
    "name": "Tired Face",
    "explanation": "Expresses fatigue, sadness, or frustration.",
    "usage": "Exhaustion, struggle",
    "example": "“I can’t anymore 😫”; “Too tired 😫”",
    "category": "Emotions",
    "related": [
      "👈",
      "🤯",
      "👧",
      "🙃",
      "👌",
      "💏",
      "😽",
      "👨❤️👨"
    ]
  },
  {
    "unicode": "😭",
    "name": "Loudly Crying Face",
    "explanation": "Face with streams of tears. Shows extreme sadness or grief.",
    "usage": "Mourning, sadness, emotional events",
    "example": "“I can’t stop crying 😭”; “So sad 😭”",
    "category": "Emotions",
    "related": [
      "👦",
      "😇",
      "👨",
      "🧑🌾",
      "😐",
      "🫦",
      "🫵",
      "🫧"
    ]
  },
  {
    "unicode": "😢",
    "name": "Crying Face",
    "explanation": "Single tear falling from one eye. Represents mild sadness or disappointment.",
    "usage": "Sadness, sympathy",
    "example": "“I missed the concert 😢”; “That story made me emotional 😢”",
    "category": "Emotions",
    "related": [
      "🧑‍🎓",
      "😾",
      "🧑✈️",
      "👲",
      "😚",
      "😜",
      "🧍",
      "😔"
    ]
  },
  {
    "unicode": "😿",
    "name": "Crying Cat Face",
    "explanation": "Cat version of crying face.",
    "usage": "Expressing sadness in a cute or playful way",
    "example": "“My cat is sad 😿”; “Feeling down 😿”",
    "category": "Emotions",
    "related": [
      "🧑‍💼",
      "👩❤️👨",
      "👭",
      "🧑💻",
      "🤔",
      "😑",
      "😀",
      "✍️"
    ]
  },
  {
    "unicode": "😾",
    "name": "Pouting Cat Face",
    "explanation": "Angry cat face, showing displeasure.",
    "usage": "Frustration, annoyance",
    "example": "“Not happy 😾”; “Angry kitty 😾”",
    "category": "Emotions",
    "related": [
      "🥱",
      "😼",
      "✌️",
      "🤕",
      "🥴",
      "😃",
      "🧑",
      "🧑‍✈️"
    ]
  },
  {
    "unicode": "😼",
    "name": "Cat Face With Wry Smile",
    "explanation": "Mischievous cat face with a smirk.",
    "usage": "Playfulness, teasing",
    "example": "“Got you 😼”; “Cheeky 😼”",
    "category": "Emotions",
    "related": [
      "🤡",
      "😧",
      "😤",
      "😬",
      "😅",
      "❤️‍🩹",
      "🤨",
      "🧑‍🌾"
    ]
  },
  {
    "unicode": "😽",
    "name": "Kissing Cat Face",
    "explanation": "Cat version of a kissing face.",
    "usage": "Showing affection, love",
    "example": "“Love you 😽”; “Cute cat 😽”",
    "category": "Emotions",
    "related": [
      "😒",
      "😴",
      "👺",
      "🏃♀️",
      "👬",
      "☠️",
      "😶🌫️",
      "🫰"
    ]
  },
  {
    "unicode": "😻",
    "name": "Smiling Cat Face With Heart-Eyes",
    "explanation": "Cat face with hearts in eyes.",
    "usage": "Love, admiration",
    "example": "“Adorable 😻”; “So cute 😻”",
    "category": "Emotions",
    "related": [
      "🤟",
      "🫵",
      "🤪",
      "👷",
      "😀",
      "👺",
      "💚",
      "🫡"
    ]
  },
  {
    "unicode": "😹",
    "name": "Cat Face With Tears of Joy",
    "explanation": "Cat laughing with tears.",
    "usage": "Extreme amusement",
    "example": "“Funny cat 😹”; “LOL 😹”",
    "category": "Emotions",
    "related": [
      "💚",
      "🧑🚒",
      "🤙",
      "😋",
      "🖖",
      "👴",
      "😛",
      "😧"
    ]
  },
  {
    "unicode": "😺",
    "name": "Grinning Cat Face",
    "explanation": "Smiling cat face showing teeth.",
    "usage": "Happiness, positivity",
    "example": "“Happy cat 😺”; “Fun day 😺”",
    "category": "Emotions",
    "related": [
      "🧑🚀",
      "😘",
      "🧑‍🎓",
      "🧐",
      "🧓",
      "👧",
      "💀",
      "🦲"
    ]
  },
  {
    "unicode": "😸",
    "name": "Grinning Cat Face With Smiling Eyes",
    "explanation": "Smiling cat face with closed eyes, more cheerful than 😺.",
    "usage": "Joy, satisfaction",
    "example": "“Great day 😸”; “Loved it 😸”",
    "category": "Emotions",
    "related": [
      "🫦",
      "😀",
      "🙂",
      "🥴",
      "👹",
      "🧑🎨",
      "👭",
      "🫶"
    ]
  },
  {
    "unicode": "🤯",
    "name": "Exploding Head",
    "explanation": "Mind blown face. Represents shock, amazement, or surprise.",
    "usage": "Extreme surprise, amazement",
    "example": "“Wow 🤯”; “I can’t believe it 🤯”",
    "category": "Emotions",
    "related": [
      "🧎",
      "🤜",
      "🙂",
      "💏",
      "😐",
      "👩",
      "🧑✈️",
      "🧑‍🚒"
    ]
  },
  {
    "unicode": "😶🌫️",
    "name": "Face in Clouds",
    "explanation": "Face partly obscured by clouds. Represents confusion, fogginess, or being lost in thought.",
    "usage": "Confused, overwhelmed, unclear",
    "example": "“Brain fog 😶🌫️”; “Can’t think 😶🌫️”",
    "category": "Emotions",
    "related": [
      "🤤",
      "😶",
      "👧",
      "🧑🍳",
      "😇",
      "😋",
      "🧎",
      "🤢"
    ]
  },
  {
    "unicode": "😵",
    "name": "Dizzy Face",
    "explanation": "Face with crossed-out eyes, showing dizziness, shock, or confusion.",
    "usage": "Feeling faint, overwhelmed, or shocked",
    "example": "“Too much spinning 😵”; “Mind blown 😵”",
    "category": "Emotions",
    "related": [
      "🤳",
      "🦶",
      "😷",
      "🧑‍⚕️",
      "👈",
      "😃",
      "🧑🔬",
      "😭"
    ]
  },
  {
    "unicode": "😵💫",
    "name": "Face With Spiral Eyes",
    "explanation": "Face with spiraled eyes. Represents disorientation, dizziness, or being overwhelmed.",
    "usage": "Confused, dizzy, overwhelmed",
    "example": "“I can’t even 😵💫”; “Spinning 😵💫”",
    "category": "Emotions",
    "related": [
      "🩶",
      "🫵",
      "☝️",
      "👩",
      "😤",
      "👻",
      "🤌",
      "🏃"
    ]
  },
  {
    "unicode": "🤥",
    "name": "Lying Face",
    "explanation": "Face with long nose. Represents lying, dishonesty, or fibbing.",
    "usage": "Calling out lies, joking dishonesty",
    "example": "“I didn’t eat it 🤥”; “Stop lying 🤥”",
    "category": "Emotions",
    "related": [
      "👇",
      "👫",
      "🧑‍⚕️",
      "😂",
      "🤯",
      "🤩",
      "🫦",
      "👷"
    ]
  },
  {
    "unicode": "🥸",
    "name": "Disguised Face",
    "explanation": "Face wearing glasses and mustache disguise.",
    "usage": "Humor, playful disguise, sneaky fun",
    "example": "“In disguise 🥸”; “Just joking 🥸”",
    "category": "Emotions",
    "related": [
      "🧑‍🎤",
      "😻",
      "👊",
      "🥳",
      "👧",
      "👆",
      "🤎",
      "🖖"
    ]
  },
  {
    "unicode": "🧐",
    "name": "Face With Monocle",
    "explanation": "Face inspecting closely with monocle. Represents scrutiny, analysis, or sophistication.",
    "usage": "Analyzing, questioning, studying",
    "example": "“Looking closely 🧐”; “Inspecting 🧐”",
    "category": "Emotions",
    "related": [
      "🤎",
      "👆",
      "🦾",
      "🖕",
      "💪",
      "😅",
      "😪",
      "🤩"
    ]
  },
  {
    "unicode": "😈",
    "name": "Smiling Face With Horns",
    "explanation": "Mischievous or naughty expression with horns.",
    "usage": "Mischief, playful evil",
    "example": "“Plotting 😈”; “Teasing 😈”",
    "category": "Emotions",
    "related": [
      "🤚",
      "🤢",
      "🏃♀️",
      "🤑",
      "😾",
      "✊",
      "😨",
      "🫰"
    ]
  },
  {
    "unicode": "👿",
    "name": "Angry Face With Horns",
    "explanation": "Angry, devilish face. Shows malicious intent or extreme anger.",
    "usage": "Frustration, villainous joking",
    "example": "“I’m coming for you 👿”; “So mad 👿”",
    "category": "Emotions",
    "related": [
      "🤟",
      "😒",
      "🥰",
      "🤠",
      "🧑⚖️",
      "👨",
      "🧑🎤",
      "👈"
    ]
  },
  {
    "unicode": "👹",
    "name": "Ogre",
    "explanation": "Japanese ogre face. Represents fear, mischief, or fantasy.",
    "usage": "Playful scary, Halloween, folklore",
    "example": "“That scared me 👹”; “Ogre alert 👹”",
    "category": "Emotions",
    "related": [
      "🕺",
      "😙",
      "🧑‍💼",
      "💂",
      "🤨",
      "🫵",
      "🧑‍🎓",
      "🖤"
    ]
  },
  {
    "unicode": "👺",
    "name": "Goblin",
    "explanation": "Japanese goblin face. Mischievous, sneaky, or humorous.",
    "usage": "Playful mischief, folklore",
    "example": "“Watch out 👺”; “Tricky 👺”",
    "category": "Emotions",
    "related": [
      "👉",
      "😴",
      "😂",
      "😶",
      "👮",
      "🩶",
      "🤖",
      "😤"
    ]
  },
  {
    "unicode": "🤡",
    "name": "Clown Face",
    "explanation": "Face painted as a clown. Represents silliness, fun, or sometimes sarcasm/creepiness.",
    "usage": "Jokes, parties, creepy humor",
    "example": "“Clowning around 🤡”; “Scary 🤡”",
    "category": "Emotions",
    "related": [
      "🤬",
      "🏃♀️",
      "❤️‍🔥",
      "🤙",
      "🤥",
      "🧑‍🏭",
      "✍️",
      "💛"
    ]
  },
  {
    "unicode": "💀",
    "name": "Skull",
    "explanation": "Skull face. Represents death, danger, or humorously “dead” from laughter.",
    "usage": "Death, danger, exaggeration",
    "example": "“I’m dead 😂💀”; “Danger 💀”",
    "category": "Emotions",
    "related": [
      "🥰",
      "😷",
      "🤔",
      "🧎",
      "😀",
      "💑",
      "🤑",
      "😪"
    ]
  },
  {
    "unicode": "☠️",
    "name": "Skull and Crossbones",
    "explanation": "Skull with crossbones. Symbol of danger, poison, or death.",
    "usage": "Warning, hazard, dark humor",
    "example": "“Watch out ☠️”; “Toxic ☠️”",
    "category": "Emotions",
    "related": [
      "😤",
      "💀",
      "👹",
      "🫠",
      "😎",
      "🥴",
      "👷",
      "😴"
    ]
  },
  {
    "unicode": "👻",
    "name": "Ghost",
    "explanation": "Ghost face, playful or spooky.",
    "usage": "Halloween, joking, playful scares",
    "example": "“Boo 👻”; “Funny ghost 👻”",
    "category": "Emotions",
    "related": [
      "😎",
      "💪",
      "🧔",
      "🧒",
      "😏",
      "👳",
      "🤌",
      "💑"
    ]
  },
  {
    "unicode": "👽",
    "name": "Alien",
    "explanation": "Extraterrestrial face. Represents curiosity, weirdness, or sci-fi.",
    "usage": "Strange, unknown, playful",
    "example": "“That’s so alien 👽”; “Weird 👽”",
    "category": "Emotions",
    "related": [
      "😷",
      "🤲",
      "🤟",
      "🧑🏫",
      "🧑🎓",
      "😧",
      "😀",
      "🤗"
    ]
  },
  {
    "unicode": "👾",
    "name": "Alien Monster",
    "explanation": "Video game-style alien monster.",
    "usage": "Games, sci-fi, strange",
    "example": "“Gaming 👾”; “Monster 👾”",
    "category": "Emotions",
    "related": [
      "🤘",
      "🧑‍✈️",
      "🤯",
      "👱",
      "🤨",
      "🧑⚖️",
      "🤝",
      "😤"
    ]
  },
  {
    "unicode": "🤖",
    "name": "Robot",
    "explanation": "Robot face. Represents technology, AI, or mechanical nature.",
    "usage": "Tech, automation, futuristic",
    "example": "“AI 🤖”; “Robot 🤖”",
    "category": "Emotions",
    "related": [
      "😘",
      "🤓",
      "😈",
      "😁",
      "💜",
      "💚",
      "🙏",
      "👲"
    ]
  },
  {
    "unicode": "🙀",
    "name": "Weary Cat",
    "explanation": "Cat looking shocked or scared.",
    "usage": "Shock, disbelief",
    "example": "“No way 🙀”; “OMG 🙀”",
    "category": "Emotions",
    "related": [
      "😸",
      "🧑‍💻",
      "🥹",
      "☠️",
      "😢",
      "🥱",
      "👱",
      "💚"
    ]
  },
  {
    "unicode": "👏",
    "name": "Clapping Hands",
    "explanation": "Hands clapping together. Represents applause, praise, or appreciation.",
    "usage": "Congratulating, cheering",
    "example": "“Great job 👏”; “Well done 👏”",
    "category": "Emotions",
    "related": [
      "🤣",
      "🤓",
      "👎",
      "💏",
      "🕵️",
      "😡",
      "🧑🍳",
      "🦲"
    ]
  },
  {
    "unicode": "💪",
    "name": "Flexed Biceps",
    "explanation": "Arm showing strength. Represents power, determination, or fitness.",
    "usage": "Strength, encouragement",
    "example": "“You got this 💪”; “Strong 💪”",
    "category": "Emotions",
    "related": [
      "😤",
      "👨",
      "😽",
      "🥴",
      "✊",
      "🦵",
      "😜",
      "🧑‍⚖️"
    ]
  },
  {
    "unicode": "🦾",
    "name": "Mechanical Arm",
    "explanation": "Mechanical bionic arm. Symbolizes futuristic strength or cybernetic concept.",
    "usage": "Technology, fitness, sci-fi",
    "example": "“Upgrade 🦾”; “Powerful 🦾”",
    "category": "Emotions",
    "related": [
      "👉",
      "🦵",
      "💜",
      "🤣",
      "🧑💼",
      "🙃",
      "👿",
      "🏃♂️"
    ]
  },
  {
    "unicode": "🦵",
    "name": "Leg",
    "explanation": "Human leg. Represents movement, action, or anatomy.",
    "usage": "Kicking, running, fitness",
    "example": "“Let’s run 🦵”; “Kick it 🦵”",
    "category": "Emotions",
    "related": [
      "🖖",
      "🧑⚖️",
      "☝️",
      "🙂",
      "👱",
      "🤢",
      "😉",
      "🤳"
    ]
  },
  {
    "unicode": "🦶",
    "name": "Foot",
    "explanation": "Human foot. Represents walking, stepping, or anatomy.",
    "usage": "Travel, stepping, movement",
    "example": "“Step forward 🦶”; “Running 🦶”",
    "category": "Emotions",
    "related": [
      "🧑‍🔬",
      "🧑🤝🧑",
      "🤮",
      "🥰",
      "😘",
      "🤛",
      "🫧",
      "😩"
    ]
  },
  {
    "unicode": "🧍",
    "name": "Standing Person",
    "explanation": "Generic standing person.",
    "usage": "Neutral representation, posture",
    "example": "“Standing 🧍”; “Waiting 🧍”",
    "category": "Emotions",
    "related": [
      "🧑🚒",
      "🤡",
      "🤯",
      "✊",
      "🖐️",
      "☠️",
      "👍",
      "👨❤️👨"
    ]
  },
  {
    "unicode": "🧎",
    "name": "Kneeling Person",
    "explanation": "Person kneeling.",
    "usage": "Submission, proposal, exercise",
    "example": "“Proposal 🧎”; “Stretching 🧎”",
    "category": "Emotions",
    "related": [
      "🤞",
      "🙂",
      "💃",
      "🥳",
      "🤗",
      "✋",
      "👫",
      "🏃♂️"
    ]
  },
  {
    "unicode": "🏃",
    "name": "Person Running",
    "explanation": "Person in motion, running.",
    "usage": "Exercise, sports, hurry",
    "example": "“Jogging 🏃”; “Run fast 🏃”",
    "category": "Emotions",
    "related": [
      "🧑‍💼",
      "😿",
      "😈",
      "💛",
      "😀",
      "🙂",
      "😉",
      "👩"
    ]
  },
  {
    "unicode": "🏃♂️",
    "name": "Man Running",
    "explanation": "Male running emoji.",
    "usage": "Sports, fitness",
    "example": "“Running 🏃♂️”; “Morning jog 🏃♂️”",
    "category": "Emotions",
    "related": [
      "🤢",
      "🧑‍⚖️",
      "😔",
      "🤜",
      "🫲",
      "🧑‍🔧",
      "🕵️",
      "🦾"
    ]
  },
  {
    "unicode": "🏃♀️",
    "name": "Woman Running",
    "explanation": "Female running emoji.",
    "usage": "Sports, fitness",
    "example": "“Running 🏃♀️”; “Workout 🏃♀️”",
    "category": "Emotions",
    "related": [
      "👨",
      "🥰",
      "🧑🍳",
      "😶🌫️",
      "🫱",
      "😼",
      "☝️",
      "💀"
    ]
  },
  {
    "unicode": "💃",
    "name": "Woman Dancing",
    "explanation": "Person dancing, showing celebration or party mood.",
    "usage": "Celebrating, partying",
    "example": "“Dance time 💃”; “Let’s party 💃”",
    "category": "Emotions",
    "related": [
      "😠",
      "😪",
      "🧍",
      "🧑🔬",
      "🤣",
      "🖐️",
      "🤯",
      "🧑‍⚕️"
    ]
  },
  {
    "unicode": "🕺",
    "name": "Man Dancing",
    "explanation": "Male dancer, showing fun or celebration.",
    "usage": "Parties, fun, celebration",
    "example": "“Disco night 🕺”; “Dance floor 🕺”",
    "category": "Emotions",
    "related": [
      "🧑‍✈️",
      "🫡",
      "🥰",
      "👐",
      "😩",
      "🧑‍⚕️",
      "❤️‍🩹",
      "👾"
    ]
  },
  {
    "unicode": "👫",
    "name": "Man and Woman Holding Hands",
    "explanation": "Represents couple holding hands.",
    "usage": "Relationship, romance, friendship",
    "example": "“Together 👫”; “Love 👫”",
    "category": "Emotions",
    "related": [
      "🥶",
      "🧑🏭",
      "🦾",
      "🧑‍🏭",
      "🧑‍🏫",
      "👨❤️👨",
      "😵💫",
      "🧑✈️"
    ]
  },
  {
    "unicode": "👬",
    "name": "Two Men Holding Hands",
    "explanation": "Two men holding hands.",
    "usage": "Friendship, romantic relationship",
    "example": "“Best friends 👬”; “Couple 👬”",
    "category": "Emotions",
    "related": [
      "🧑‍💼",
      "😢",
      "☝️",
      "🧑‍🍳",
      "💏",
      "👳",
      "😴",
      "🧑🔬"
    ]
  },
  {
    "unicode": "👭",
    "name": "Two Women Holding Hands",
    "explanation": "Two women holding hands.",
    "usage": "Friendship, romantic relationship",
    "example": "“Close friends 👭”; “Couple 👭”",
    "category": "Emotions",
    "related": [
      "✍️",
      "👺",
      "🙀",
      "🧑💻",
      "👿",
      "🧑‍🚀",
      "👏",
      "🤭"
    ]
  },
  {
    "unicode": "💏",
    "name": "Kiss",
    "explanation": "Couple kissing.",
    "usage": "Romance, affection",
    "example": "“Love you 💏”; “Romantic 💏”",
    "category": "Emotions",
    "related": [
      "😂",
      "👻",
      "☝️",
      "😢",
      "💙",
      "🤒",
      "🧑💼",
      "👎"
    ]
  },
  {
    "unicode": "💑",
    "name": "Couple With Heart",
    "explanation": "Couple with a heart above.",
    "usage": "Love, relationship",
    "example": "“Soulmates 💑”; “Romantic 💑”",
    "category": "Emotions",
    "related": [
      "❤️‍🩹",
      "🧑‍🏭",
      "😚",
      "🦶",
      "👿",
      "😔",
      "❤️‍🔥",
      "🤍"
    ]
  },
  {
    "unicode": "🕊️",
    "name": "Dove",
    "explanation": "Dove. Symbol of peace, love, or spirituality.",
    "usage": "Peace, love, or calm",
    "example": "“Peace 🕊️”; “Love 🕊️”",
    "category": "Animals",
    "related": [
      "🦥",
      "🐔",
      "🦊",
      "🦎",
      "🐪",
      "🐅",
      "🦂",
      "🐓"
    ]
  },
  {
    "unicode": "🦆",
    "name": "Duck",
    "explanation": "Duck face or full body. Represents waterfowl, farm life, or cuteness.",
    "usage": "Ducks, water, humor",
    "example": "“Duck 🦆”; “Quack 🦆”",
    "category": "Animals",
    "related": [
      "🐿️",
      "🕊️",
      "🐂",
      "🐓",
      "🐪",
      "🍁",
      "🐃",
      "🍂"
    ]
  },
  {
    "unicode": "🦅",
    "name": "Eagle",
    "explanation": "Eagle face. Represents freedom, strength, and wildlife.",
    "usage": "Freedom, USA symbolism, wildlife",
    "example": "“Eagle 🦅”; “Soaring 🦅”",
    "category": "Animals",
    "related": [
      "🐸",
      "🦇",
      "🐗",
      "🦓",
      "🍃",
      "🐈",
      "🐇",
      "🦊"
    ]
  },
  {
    "unicode": "🦉",
    "name": "Owl",
    "explanation": "Owl face. Represents wisdom, night, or alertness.",
    "usage": "Wisdom, night-time, studying",
    "example": "“Wise owl 🦉”; “Night owl 🦉”",
    "category": "Animals",
    "related": [
      "💐",
      "🐲",
      "☘️",
      "🐷",
      "🐤",
      "🐫",
      "🐌",
      "🐛"
    ]
  },
  {
    "unicode": "🦇",
    "name": "Bat",
    "explanation": "Bat emoji. Represents nocturnal animals, Halloween, or mystery.",
    "usage": "Halloween, spooky, night",
    "example": "“Bat 🦇”; “Creepy 🦇”",
    "category": "Animals",
    "related": [
      "🐅",
      "🐺",
      "🐱",
      "🦭",
      "🦚",
      "🐫",
      "🦑",
      "🐈"
    ]
  },
  {
    "unicode": "🐺",
    "name": "Wolf",
    "explanation": "Wolf face. Represents wildness, independence, or pack behavior.",
    "usage": "Strength, wilderness, night",
    "example": "“Howl 🐺”; “Wolf 🐺”",
    "category": "Animals",
    "related": [
      "🐯",
      "🕷️",
      "🌻",
      "🦂",
      "🦏",
      "🐋",
      "🐀",
      "🌼"
    ]
  },
  {
    "unicode": "🐗",
    "name": "Boar",
    "explanation": "Wild boar face. Represents forest animals, wild nature.",
    "usage": "Wildlife, strength, forest",
    "example": "“Boar 🐗”; “Wild 🐗”",
    "category": "Animals",
    "related": [
      "🦊",
      "🐄",
      "🐠",
      "🐉",
      "🦫",
      "🦨",
      "🐺",
      "🦠"
    ]
  },
  {
    "unicode": "🐴",
    "name": "Horse Face",
    "explanation": "Horse face. Symbolizes strength, speed, or farm animals.",
    "usage": "Horses, speed, riding",
    "example": "“Horse 🐴”; “Gallop 🐴”",
    "category": "Animals",
    "related": [
      "🍀",
      "🌷",
      "🕸️",
      "🥀",
      "🐑",
      "🐃",
      "🦫",
      "🐨"
    ]
  },
  {
    "unicode": "🦄",
    "name": "Unicorn",
    "explanation": "Mythical unicorn head. Represents magic, uniqueness, or fantasy.",
    "usage": "Magic, being special, girls' interests",
    "example": "“Magic exists 🦄”; “You’re a unicorn 🦄”",
    "category": "Background",
    "related": [
      "🐚",
      "🐽",
      "🦘",
      "🐭",
      "🐋",
      "🕸️",
      "🐀",
      "🍁"
    ]
  },
  {
    "unicode": "🐝",
    "name": "Honeybee",
    "explanation": "Bee face. Represents nature, pollination, or hard work.",
    "usage": "Talking about bees, work, or nature",
    "example": "“Bee busy 🐝”; “Buzz 🐝”",
    "category": "Animals",
    "related": [
      "🌺",
      "🕊️",
      "🌱",
      "🐶",
      "🐯",
      "🐙",
      "🐔",
      "💐"
    ]
  },
  {
    "unicode": "🐛",
    "name": "Bug",
    "explanation": "Insect, often a caterpillar. Represents nature, growth, or annoyance.",
    "usage": "Insects, gardening, small creatures",
    "example": "“Caterpillar 🐛”; “Bug 🐛”",
    "category": "Animals",
    "related": [
      "🦬",
      "🐵",
      "💐",
      "🐐",
      "🐞",
      "🦅",
      "🦎",
      "🐶"
    ]
  },
  {
    "unicode": "🐌",
    "name": "Snail",
    "explanation": "Slow-moving snail. Symbolizes patience, slowness, or nature.",
    "usage": "Slow progress, nature",
    "example": "“Slow 🐌”; “Relax 🐌”",
    "category": "Animals",
    "related": [
      "🌳",
      "🦝",
      "🐸",
      "🐕",
      "🍃",
      "🦨",
      "🐹",
      "🐐"
    ]
  },
  {
    "unicode": "🐞",
    "name": "Lady Beetle",
    "explanation": "Ladybug face. Represents luck, nature, or beauty.",
    "usage": "Good luck, insects, nature",
    "example": "“Ladybug 🐞”; “Lucky 🐞”",
    "category": "Animals",
    "related": [
      "🦈",
      "🐽",
      "🐗",
      "🐃",
      "🦝",
      "🐀",
      "🌺",
      "🦦"
    ]
  },
  {
    "unicode": "🦋",
    "name": "Butterfly",
    "explanation": "Butterfly. Symbolizes transformation, beauty, or nature.",
    "usage": "Change, beauty, nature",
    "example": "“Beautiful 🦋”; “Transformation 🦋”",
    "category": "Animals",
    "related": [
      "🐰",
      "🐴",
      "🦆",
      "🦫",
      "🍂",
      "🦩",
      "🦖",
      "🐊"
    ]
  },
  {
    "unicode": "🦦",
    "name": "Otter",
    "explanation": "Cute otter floating on its back. Represents playfulness, family, or water life.",
    "usage": "Cuteness, water activities, holding hands",
    "example": "“Otterly adorable 🦦”; “Water baby 🦦”",
    "category": "Animals",
    "related": [
      "🐄",
      "🐪",
      "🦡",
      "🦌",
      "🐱",
      "🐴",
      "🦒",
      "🪸"
    ]
  },
  {
    "unicode": "🦥",
    "name": "Sloth",
    "explanation": "Three-toed sloth. Represents slowness, relaxation, or being lazy.",
    "usage": "Being tired, slow mornings, relaxation",
    "example": "“I’m a sloth today 🦥”; “Slow down 🦥”",
    "category": "Animals",
    "related": [
      "🕷️",
      "🦘",
      "🐥",
      "🌻",
      "🦮",
      "🐘",
      "🦕",
      "🐑"
    ]
  },
  {
    "unicode": "🦨",
    "name": "Skunk",
    "explanation": "Black and white skunk. Represents stinking, distinct appearance, or forest animals.",
    "usage": "Bad smells, being 'stinky', forest life",
    "example": "“Something smells 🦨”; “Stay away 🦨”",
    "category": "Animals",
    "related": [
      "🌴",
      "🐬",
      "🦥",
      "🦒",
      "🌵",
      "🦣",
      "🦛",
      "🦧"
    ]
  },
  {
    "unicode": "🦩",
    "name": "Flamingo",
    "explanation": "Pink flamingo standing on one leg. Represents grace, exotic places, or being unique.",
    "usage": "Summer, beach, Florida vibes",
    "example": "“Stay pink 🦩”; “Summer vibes 🦩”",
    "category": "Animals",
    "related": [
      "🦦",
      "🦭",
      "🪵",
      "🐯",
      "🐘",
      "🌹",
      "🌳",
      "🐏"
    ]
  },
  {
    "unicode": "🦚",
    "name": "Peacock",
    "explanation": "Colorful bird. Represents beauty, pride, and display.",
    "usage": "Fashion, beauty, wildlife",
    "example": "“Peacock 🦚”; “Show off 🦚”",
    "category": "Animals",
    "related": [
      "🦖",
      "🐸",
      "🌷",
      "🐋",
      "🌳",
      "🌹",
      "🌻",
      "🦫"
    ]
  },
  {
    "unicode": "🦜",
    "name": "Parrot",
    "explanation": "Colorful talking bird. Represents tropical wildlife, mimicry, or fun.",
    "usage": "Talking, fun, tropical",
    "example": "“Parrot 🦜”; “Squawk 🦜”",
    "category": "Animals",
    "related": [
      "🦊",
      "🦃",
      "🦋",
      "🦂",
      "🐗",
      "🌼",
      "🦬",
      "🍄"
    ]
  },
  {
    "unicode": "🐓",
    "name": "Rooster",
    "explanation": "Farm bird. Represents morning, alertness, or farm life.",
    "usage": "Morning, farm animals",
    "example": "“Cock-a-doodle 🐓”; “Wake up 🐓”",
    "category": "Animals",
    "related": [
      "🍂",
      "🐴",
      "🐷",
      "🌵",
      "🐲",
      "🐕",
      "🦗",
      "🦁"
    ]
  },
  {
    "unicode": "🦃",
    "name": "Turkey",
    "explanation": "Bird associated with Thanksgiving. Represents festive meals or wildlife.",
    "usage": "Holidays, Thanksgiving",
    "example": "“Turkey 🦃”; “Dinner 🦃”",
    "category": "Animals",
    "related": [
      "🐶",
      "🍀",
      "🐗",
      "🌲",
      "🐑",
      "🦂",
      "🍂",
      "🐣"
    ]
  },
  {
    "unicode": "🐇",
    "name": "Rabbit",
    "explanation": "Long-eared hopping animal.",
    "usage": "Spring, luck, kids pets",
    "example": "“Hop along 🐇”; “Lucky rabbit 🐇”",
    "category": "Animals",
    "related": [
      "🐳",
      "🥀",
      "🦭",
      "🐡",
      "🦈",
      "🐖",
      "🦛",
      "🌻"
    ]
  },
  {
    "unicode": "🐁",
    "name": "Mouse",
    "explanation": "Small rodent. Symbolizes shyness or small size.",
    "usage": "Talking about mice or small pets",
    "example": "“Mouse 🐁”; “Tiny 🐁”",
    "category": "Animals",
    "related": [
      "🐅",
      "🐢",
      "🦡",
      "🐒",
      "🐶",
      "🦣",
      "🐏",
      "🐞"
    ]
  },
  {
    "unicode": "🐀",
    "name": "Rat",
    "explanation": "Rat face. Represents cleverness or rodents.",
    "usage": "Rodents, cunning, wildlife",
    "example": "“Rat 🐀”; “Sneaky 🐀”",
    "category": "Animals",
    "related": [
      "🐗",
      "🦬",
      "🐰",
      "🌹",
      "🦈",
      "🐇",
      "🐪",
      "🐫"
    ]
  },
  {
    "unicode": "🐿️",
    "name": "Chipmunk",
    "explanation": "Small striped forest rodent.",
    "usage": "Nature, forest, gathering",
    "example": "“Busy gathering 🐿️”; “Tiny neighbor 🐿️”",
    "category": "Animals",
    "related": [
      "🦇",
      "🐮",
      "🐸",
      "🐯",
      "🌷",
      "🐁",
      "🐤",
      "🐄"
    ]
  },
  {
    "unicode": "🦔",
    "name": "Hedgehog",
    "explanation": "Spiky little garden animal.",
    "usage": "Cuteness, protection, garden friend",
    "example": "“Stay sharp 🦔”; “Cute spikes 🦔”",
    "category": "Animals",
    "related": [
      "🦁",
      "🦑",
      "🐦",
      "🦋",
      "🐌",
      "🦍",
      "🌸",
      "🐑"
    ]
  },
  {
    "unicode": "🐉",
    "name": "Dragon",
    "explanation": "Legendary green dragon. Represents power, strength, or East Asian culture.",
    "usage": "Power, coolness, Chinese New Year",
    "example": "“Fear the dragon 🐉”; “Power 🐉”",
    "category": "Animals",
    "related": [
      "🦄",
      "🌲",
      "🌻",
      "🦫",
      "🦧",
      "🐟",
      "🦑",
      "🐢"
    ]
  },
  {
    "unicode": "🐲",
    "name": "Dragon Face",
    "explanation": "Dragon face emoji. Represents mythical beasts, strength, and fantasy.",
    "usage": "Fantasy, Asian culture",
    "example": "“Dragon 🐲”; “Powerful 🐲”",
    "category": "Animals",
    "related": [
      "🌴",
      "🐢",
      "🦗",
      "🌳",
      "🐃",
      "🦅",
      "🐋",
      "🦈"
    ]
  },
  {
    "unicode": "🌵",
    "name": "Cactus",
    "explanation": "Desert plant. Symbolizes resilience or arid environments.",
    "usage": "Desert, tough situations",
    "example": "“Cactus 🌵”; “Desert 🌵”",
    "category": "Animals",
    "related": [
      "🐪",
      "🦟",
      "🐓",
      "🦑",
      "🦘",
      "🦓",
      "🐏",
      "🦂"
    ]
  },
  {
    "unicode": "🎄",
    "name": "Christmas Tree",
    "explanation": "Decorated pine tree. Represents Christmas, holidays, or celebration.",
    "usage": "Holiday season, Christmas",
    "example": "“Merry Xmas 🎄”; “Decorating 🎄”",
    "category": "Animals",
    "related": [
      "🐢",
      "🦊",
      "🌳",
      "🐿️",
      "🦘",
      "🦉",
      "🐤",
      "🦝"
    ]
  },
  {
    "unicode": "🌲",
    "name": "Evergreen Tree",
    "explanation": "Tall green tree. Symbolizes nature, forests, or outdoors.",
    "usage": "Forests, nature",
    "example": "“Hike 🌲”; “Nature 🌲”",
    "category": "Animals",
    "related": [
      "🦀",
      "🐘",
      "🐣",
      "🐡",
      "🐅",
      "🐙",
      "🐇",
      "🍃"
    ]
  },
  {
    "unicode": "🌳",
    "name": "Deciduous Tree",
    "explanation": "Tree with leafy canopy. Represents nature, parks, or environment.",
    "usage": "Parks, forests, eco-friendly",
    "example": "“Tree 🌳”; “Outdoors 🌳”",
    "category": "Animals",
    "related": [
      "🐳",
      "🐶",
      "🐢",
      "🦇",
      "🦎",
      "🐙",
      "🐔",
      "🐟"
    ]
  },
  {
    "unicode": "🌴",
    "name": "Palm Tree",
    "explanation": "Tropical palm tree. Represents beaches, vacation, or tropical climate.",
    "usage": "Vacation, tropical vibes",
    "example": "“Beach 🌴”; “Relax 🌴”",
    "category": "Animals",
    "related": [
      "🐚",
      "🦑",
      "🎄",
      "🐑",
      "🐀",
      "🐆",
      "🦍",
      "🐽"
    ]
  },
  {
    "unicode": "🌱",
    "name": "Seedling",
    "explanation": "Small plant sprouting. Symbolizes growth, hope, or new beginnings.",
    "usage": "Growth, start, hope",
    "example": "“New project 🌱”; “Spring 🌱”",
    "category": "Animals",
    "related": [
      "🐠",
      "🕊️",
      "🦊",
      "🦭",
      "🐭",
      "🦏",
      "🐤",
      "🐣"
    ]
  },
  {
    "unicode": "🌿",
    "name": "Herb",
    "explanation": "Small green plant. Represents herbs, cooking, or nature.",
    "usage": "Cooking, nature, gardening",
    "example": "“Mint 🌿”; “Fresh herbs 🌿”",
    "category": "Animals",
    "related": [
      "🪵",
      "🦩",
      "🥀",
      "🐫",
      "🐃",
      "🦆",
      "🦂",
      "🐒"
    ]
  },
  {
    "unicode": "☘️",
    "name": "Shamrock",
    "explanation": "Three-leaf clover. Symbolizes luck or Ireland.",
    "usage": "Luck, St. Patrick’s Day",
    "example": "“Lucky ☘️”; “Ireland ☘️”",
    "category": "Animals",
    "related": [
      "🐁",
      "🌵",
      "🐐",
      "🦋",
      "🐊",
      "🐄",
      "🦑",
      "🐬"
    ]
  },
  {
    "unicode": "🍀",
    "name": "Four-Leaf Clover",
    "explanation": "Rare clover with four leaves. Represents luck.",
    "usage": "Good luck, fortune",
    "example": "“Lucky day 🍀”; “Hope 🍀”",
    "category": "Animals",
    "related": [
      "🐴",
      "🦙",
      "🐫",
      "🦂",
      "🍂",
      "🦩",
      "🦄",
      "🥀"
    ]
  },
  {
    "unicode": "🍁",
    "name": "Maple Leaf",
    "explanation": "Red autumn leaf. Symbolizes fall, Canada, or nature.",
    "usage": "Fall, Canadian identity",
    "example": "“Autumn 🍁”; “Canada 🍁”",
    "category": "Animals",
    "related": [
      "🐜",
      "🦨",
      "🐔",
      "🐅",
      "🐐",
      "🦜",
      "🐱",
      "🌺"
    ]
  },
  {
    "unicode": "🍂",
    "name": "Fallen Leaf",
    "explanation": "Leaf falling from tree. Represents autumn, change, or decay.",
    "usage": "Fall, seasons",
    "example": "“Leaves 🍂”; “Autumn vibes 🍂”",
    "category": "Animals",
    "related": [
      "🌼",
      "🐜",
      "🍃",
      "🦣",
      "🦫",
      "🌺",
      "🌴",
      "🦐"
    ]
  },
  {
    "unicode": "🍃",
    "name": "Leaf Fluttering in Wind",
    "explanation": "Leaf blowing in the wind. Represents freshness, nature, or movement.",
    "usage": "Nature, wind, calm",
    "example": "“Fresh air 🍃”; “Breeze 🍃”",
    "category": "Animals",
    "related": [
      "🐸",
      "🕷️",
      "🦩",
      "🐰",
      "🪵",
      "🐉",
      "🐧",
      "🐑"
    ]
  },
  {
    "unicode": "🌾",
    "name": "Sheaf of Rice",
    "explanation": "Bundle of rice plants. Symbolizes harvest, agriculture, or food.",
    "usage": "Farming, harvest",
    "example": "“Harvest 🌾”; “Rice 🌾”",
    "category": "Animals",
    "related": [
      "🎄",
      "🐬",
      "🐠",
      "🐔",
      "🐣",
      "🦏",
      "🍂",
      "🦈"
    ]
  },
  {
    "unicode": "🌺",
    "name": "Hibiscus",
    "explanation": "Tropical flower. Represents beauty, tropical vibes, or nature.",
    "usage": "Flowers, vacation, beauty",
    "example": "“Hibiscus 🌺”; “Tropical 🌺”",
    "category": "Animals",
    "related": [
      "🦑",
      "🥀",
      "🍃",
      "🐺",
      "🦖",
      "🦝",
      "🍄",
      "🐊"
    ]
  },
  {
    "unicode": "🌻",
    "name": "Sunflower",
    "explanation": "Bright yellow flower. Symbolizes happiness, nature, and summer.",
    "usage": "Cheerful, sunny, flowers",
    "example": "“Sunflower 🌻”; “Bright day 🌻”",
    "category": "Background",
    "related": [
      "🍄",
      "🐂",
      "🐔",
      "🦌",
      "🐬",
      "🦛",
      "🌺",
      "🐿️"
    ]
  },
  {
    "unicode": "🌹",
    "name": "Rose",
    "explanation": "Red rose. Symbolizes love, romance, or beauty.",
    "usage": "Love, romance, special occasions",
    "example": "“I love you 🌹”; “Romantic 🌹”",
    "category": "Animals",
    "related": [
      "🦋",
      "🐐",
      "🦇",
      "🦣",
      "🐇",
      "🌺",
      "🐷",
      "🐝"
    ]
  },
  {
    "unicode": "🥀",
    "name": "Wilted Flower",
    "explanation": "Drooping flower. Represents sadness, decay, or loss.",
    "usage": "Sadness, end, gloom",
    "example": "“Feeling down 🥀”; “Wilted 🥀”",
    "category": "Animals",
    "related": [
      "🦊",
      "🐸",
      "🐃",
      "🦭",
      "🦬",
      "🌵",
      "🐇",
      "🐦"
    ]
  },
  {
    "unicode": "🌷",
    "name": "Tulip",
    "explanation": "Colorful spring flower. Represents beauty, spring, or elegance.",
    "usage": "Flowers, springtime",
    "example": "“Tulips 🌷”; “Spring 🌷”",
    "category": "Animals",
    "related": [
      "🐦",
      "🐝",
      "🍁",
      "🐼",
      "🍃",
      "🦟",
      "🐮",
      "🐰"
    ]
  },
  {
    "unicode": "🌼",
    "name": "Blossom",
    "explanation": "Generic flower. Represents spring, beauty, or nature.",
    "usage": "Happiness, beauty, nature",
    "example": "“Flower 🌼”; “Spring 🌼”",
    "category": "Animals",
    "related": [
      "🦆",
      "🦋",
      "🐭",
      "🐡",
      "🦄",
      "🦃",
      "🐏",
      "🦭"
    ]
  },
  {
    "unicode": "🌸",
    "name": "Cherry Blossom",
    "explanation": "Pink cherry blossom flower. Represents spring, beauty, and Japanese culture.",
    "usage": "Spring, nature, beauty",
    "example": "“Cherry blossom 🌸”; “Spring 🌸”",
    "category": "Animals",
    "related": [
      "🐄",
      "🦅",
      "🐙",
      "🐞",
      "🦦",
      "🐢",
      "🐃",
      "🦥"
    ]
  },
  {
    "unicode": "💐",
    "name": "Bouquet",
    "explanation": "Bouquet of flowers. Represents celebration, love, or congratulations.",
    "usage": "Gifts, celebrations",
    "example": "“Happy birthday 💐”; “Congrats 💐”",
    "category": "Animals",
    "related": [
      "🦝",
      "🐬",
      "🐝",
      "🦊",
      "🦒",
      "🐮",
      "🐪",
      "🦀"
    ]
  },
  {
    "unicode": "🫑",
    "name": "Bell Pepper",
    "explanation": "Sweet colored pepper. Represents cooking, vegetables, or freshness.",
    "usage": "Salads, meals",
    "example": "“Bell pepper 🫑”; “Healthy 🌶️”",
    "category": "Food",
    "related": [
      "🍦",
      "🫒",
      "🍓",
      "🍆",
      "🍒",
      "🍿",
      "🍙",
      "🥯"
    ]
  },
  {
    "unicode": "🫓",
    "name": "Flatbread",
    "explanation": "Round flatbread. Represents baking, meals, or ethnic cuisine.",
    "usage": "Cooking, food",
    "example": "“Flatbread 🫓”; “Snack 🫓”",
    "category": "Food",
    "related": [
      "🍛",
      "🍪",
      "🥧",
      "🥙",
      "🥡",
      "🍘",
      "🍰",
      "🥕"
    ]
  },
  {
    "unicode": "🫔",
    "name": "Tamale",
    "explanation": "Traditional wrapped food. Represents Mexican cuisine.",
    "usage": "Food, traditional meals",
    "example": "“Tamale 🫔”; “Festive 🫔”",
    "category": "Food",
    "related": [
      "🌶️",
      "🍔",
      "🍾",
      "🍅",
      "🥧",
      "🥯",
      "🧄",
      "🫓"
    ]
  },
  {
    "unicode": "🍶",
    "name": "Sake",
    "explanation": "Bottle of sake, Japanese rice wine. Represents Japanese culture, drinking, or celebrations.",
    "usage": "Alcohol, Japanese meals",
    "example": "“Sake 🍶”; “Cheers 🍶”",
    "category": "Food",
    "related": [
      "🥧",
      "🍨",
      "🌮",
      "🍻",
      "🍍",
      "🍚",
      "🧇",
      "🥯"
    ]
  },
  {
    "unicode": "🍦",
    "name": "Soft Ice Cream",
    "explanation": "Cone with soft-serve ice cream. Represents dessert, summer, or treats.",
    "usage": "Desserts, summer, ice cream",
    "example": "“Ice cream 🍦”; “Yum 🍦”",
    "category": "Background",
    "related": [
      "🥣",
      "🌰",
      "🍚",
      "🍬",
      "🥠",
      "🍯",
      "🧂",
      "🍶"
    ]
  },
  {
    "unicode": "🍨",
    "name": "Ice Cream",
    "explanation": "Bowl of ice cream. Represents dessert, sweetness, or indulgence.",
    "usage": "Treats, dessert, celebration",
    "example": "“Ice cream 🍨”; “Sweet 🍨”",
    "category": "Food",
    "related": [
      "🥔",
      "🥨",
      "🥖",
      "🍩",
      "🍝",
      "🥠",
      "🥃",
      "🌯"
    ]
  },
  {
    "unicode": "🍧",
    "name": "Shaved Ice",
    "explanation": "Bowl of shaved ice dessert. Represents summer treats, refreshing food.",
    "usage": "Summer, cold desserts",
    "example": "“Shaved ice 🍧”; “Summer 🍧”",
    "category": "Food",
    "related": [
      "🥘",
      "🍹",
      "🥟",
      "🥂",
      "🥐",
      "🍔",
      "🍅",
      "🥗"
    ]
  },
  {
    "unicode": "🧯",
    "name": "Fire Extinguisher",
    "explanation": "Safety device for putting out fires. Represents safety, preparedness, or emergency.",
    "usage": "Safety instructions, fire safety",
    "example": "“Keep it handy 🧯”; “Safety first 🧯”",
    "category": "Objects",
    "related": [
      "🕌",
      "👡",
      "📱",
      "⏰",
      "🧭",
      "📃",
      "🔬",
      "🧮"
    ]
  },
  {
    "unicode": "🛢️",
    "name": "Oil Drum",
    "explanation": "Barrel of oil. Represents fuel, industry, or storage.",
    "usage": "Energy, industry",
    "example": "“Oil drum 🛢️”; “Fuel storage 🛢️”",
    "category": "Objects",
    "related": [
      "👘",
      "🧻",
      "⛪",
      "🎛️",
      "🚬",
      "👛",
      "🕯️",
      "🗝️"
    ]
  },
  {
    "unicode": "💸",
    "name": "Money With Wings",
    "explanation": "Flying money. Represents spending, loss, or expenses.",
    "usage": "Money flying away, expenses",
    "example": "“I spent too much 💸”; “Bills 💸”",
    "category": "Objects",
    "related": [
      "🧯",
      "🎥",
      "🎸",
      "⏲️",
      "📓",
      "🔑",
      "🧲",
      "🧬"
    ]
  },
  {
    "unicode": "💰",
    "name": "Money Bag",
    "explanation": "Bag filled with money. Represents wealth, profit, or savings.",
    "usage": "Finance, success",
    "example": "“Profit 💰”; “Savings 💰”",
    "category": "Objects",
    "related": [
      "🗼",
      "🛎️",
      "📁",
      "🔩",
      "🕰️",
      "🚣♂️",
      "🖊️",
      "📌"
    ]
  },
  {
    "unicode": "💎",
    "name": "Gem Stone",
    "explanation": "Blue diamond. Represents wealth, brilliance, or 'shining like a diamond'.",
    "usage": "Expensive things, beauty, crypto gains",
    "example": "“Shine bright 💎”; “Diamond hands 💎”",
    "category": "Background",
    "related": [
      "🟦",
      "♻️",
      "🚯",
      "🔙",
      "🚭",
      "🟨",
      "🕟",
      "6️⃣"
    ]
  },
  {
    "unicode": "🔑",
    "name": "Key",
    "explanation": "Represents security, access, or solutions. Symbolizes unlocking, opening, or opportunity.",
    "usage": "Access, solutions, secrets",
    "example": "“Here’s the key 🔑”; “Unlock 🔑”",
    "category": "Objects",
    "related": [
      "🚴♂️",
      "🪜",
      "📝",
      "🔋",
      "🔭",
      "⏱️",
      "🏋️♂️",
      "🗞️"
    ]
  },
  {
    "unicode": "🗝️",
    "name": "Old Key",
    "explanation": "Antique key. Represents history, secrets, or unlocking.",
    "usage": "Symbolism, vintage, mystery",
    "example": "“Ancient key 🗝️”; “Unlock secrets 🗝️”",
    "category": "Objects",
    "related": [
      "⛓️",
      "🎥",
      "📕",
      "👠",
      "🗼",
      "📐",
      "🛢️",
      "🗞️"
    ]
  },
  {
    "unicode": "🏷️",
    "name": "Label",
    "explanation": "Price tag. Represents pricing, labeling, or identification.",
    "usage": "Sales, tags, organization",
    "example": "“Discount 🏷️”; “Label it 🏷️”",
    "category": "Objects",
    "related": [
      "🪆",
      "🎙️",
      "🗞️",
      "🗼",
      "👜",
      "🏊♀️",
      "🕌",
      "🗝️"
    ]
  },
  {
    "unicode": "🧩",
    "name": "Puzzle Piece",
    "explanation": "Piece of a puzzle. Represents problem-solving, logic, or fitting in.",
    "usage": "Puzzles, solutions, challenges",
    "example": "“Puzzle 🧩”; “Solve it 🧩”",
    "category": "Objects",
    "related": [
      "🪣",
      "🧥",
      "🪘",
      "🚴♀️",
      "🕰️",
      "🪕",
      "🪟",
      "🔬"
    ]
  },
  {
    "unicode": "🪅",
    "name": "Piñata",
    "explanation": "Colorful party object filled with candy. Represents celebrations, fun, and parties.",
    "usage": "Party, birthday",
    "example": "“Break the piñata 🪅”; “Candy time 🪅”",
    "category": "Objects",
    "related": [
      "📎",
      "🧺",
      "🖨️",
      "🪝",
      "🗼",
      "📂",
      "🦯",
      "🕌"
    ]
  },
  {
    "unicode": "🪆",
    "name": "Nesting Dolls",
    "explanation": "Russian matryoshka dolls. Represents tradition, culture, or family.",
    "usage": "Collectibles, culture",
    "example": "“Nesting dolls 🪆”; “Cultural decor 🪆”",
    "category": "Objects",
    "related": [
      "🕹️",
      "🚕",
      "🖌️",
      "🛒",
      "trumpet",
      "🪔",
      "⏳",
      "📍"
    ]
  },
  {
    "unicode": "🔮",
    "name": "Crystal Ball",
    "explanation": "Represents fortune-telling, magic, or mystery.",
    "usage": "Divination, mystical, prediction",
    "example": "“Fortune telling 🔮”; “Mystery 🔮”",
    "category": "Objects",
    "related": [
      "⌛",
      "⛪",
      "⏰",
      "🏮",
      "📌",
      "🔩",
      "🧻",
      "📁"
    ]
  },
  {
    "unicode": "🎮",
    "name": "Video Game",
    "explanation": "Game controller. Represents gaming, hobbies, or digital entertainment.",
    "usage": "Playing games, e-sports, hobby",
    "example": "“Level up 🎮”; “Game night 🎮”",
    "category": "Background",
    "related": [
      "🧫",
      "🔮",
      "🕍",
      "🧸",
      "🧾",
      "📸",
      "🪔",
      "🔋"
    ]
  },
  {
    "unicode": "🧸",
    "name": "Teddy Bear",
    "explanation": "Soft toy bear. Represents childhood, comfort, or affection.",
    "usage": "Gifts, kids, cute",
    "example": "“Teddy bear 🧸”; “Cuddly 🧸”",
    "category": "Objects",
    "related": [
      "💡",
      "📂",
      "👙",
      "🔧",
      "💊",
      "🪅",
      "🛒",
      "⏲️"
    ]
  },
  {
    "unicode": "🪤",
    "name": "Mouse Trap",
    "explanation": "Trap for catching mice. Represents caution or danger.",
    "usage": "Safety, caution",
    "example": "“Trap 🪤”; “Be careful 🪤”",
    "category": "Objects",
    "related": [
      "📲",
      "📍",
      "👜",
      "🔮",
      "🛠️",
      "⚱️",
      "⚙️",
      "👒"
    ]
  },
  {
    "unicode": "🎧",
    "name": "Headphones",
    "explanation": "Modern audio headphones.",
    "usage": "Privacy, music, focus",
    "example": "“In the zone 🎧”; “New playlist 🎧”",
    "category": "Activities",
    "related": [
      "🧵",
      "🚵",
      "⛷️",
      "🥅",
      "🧶",
      "🎫",
      "🎬",
      "🤽"
    ]
  },
  {
    "unicode": "🎤",
    "name": "Microphone",
    "explanation": "Singing or speaking tool.",
    "usage": "Singing, karaoke, podcasts",
    "example": "“Mic check 🎤”; “Let’s sing! 🎤”",
    "category": "Activities",
    "related": [
      "🎳",
      "🏋️",
      "🥎",
      "🧘",
      "🏊",
      "🎻",
      "🥌",
      "🥁"
    ]
  },
  {
    "unicode": "🎼",
    "name": "Musical Score",
    "explanation": "Written music notes.",
    "usage": "Composing, sheet music, serious study",
    "example": "“Writing a masterpiece 🎼”; “Classical music 🎼”",
    "category": "Activities",
    "related": [
      "🏏",
      "🎫",
      "🧗",
      "🥋",
      "🤹",
      "🏉",
      "⚽",
      "🥇"
    ]
  },
  {
    "unicode": "🎹",
    "name": "Musical Keyboard",
    "explanation": "Piano keys or synthesizer.",
    "usage": "Music, playing, hobby",
    "example": "“Piano practice 🎹”; “New song 🎹”",
    "category": "Activities",
    "related": [
      "🎬",
      "🎭",
      "🧵",
      "🧗",
      "🥅",
      "🏉",
      "🪁",
      "🏒"
    ]
  },
  {
    "unicode": "🥁",
    "name": "Drum",
    "explanation": "Classic drum with sticks.",
    "usage": "Rhythm, bands, energy",
    "example": "“Beat the drum 🥁”; “Join the band 🥁”",
    "category": "Activities",
    "related": [
      "🏋️",
      "🏅",
      "🏒",
      "🎹",
      "🥉",
      "⛹️",
      "🧶",
      "🥍"
    ]
  },
  {
    "unicode": "🎷",
    "name": "Saxophone",
    "explanation": "Jazz brass instrument.",
    "usage": "Jazz, music, cool vibes",
    "example": "“Jazz night 🎷”; “Smooth sounds 🎷”",
    "category": "Activities",
    "related": [
      "🏌️",
      "🥋",
      "🏇",
      "🚣",
      "🏒",
      "🎹",
      "🏂",
      "🎬"
    ]
  },
  {
    "unicode": "trumpet",
    "name": "Trumpet",
    "explanation": "Brass musical instrument. Represents music, performance, or celebrations.",
    "usage": "Music, bands, events",
    "example": "“Trumpet 🎺”; “Concert 🎺”",
    "category": "Objects",
    "related": [
      "🧯",
      "👗",
      "🩺",
      "🏊♀️",
      "🪤",
      "📷",
      "🎙️",
      "🔋"
    ]
  },
  {
    "unicode": "🎸",
    "name": "Guitar",
    "explanation": "Electric or acoustic guitar. Represents music, creativity, or rock and roll.",
    "usage": "Playing music, bands, creativity",
    "example": "“Rock on 🎸”; “New riff 🎸”",
    "category": "Objects",
    "related": [
      "👕",
      "🖥️",
      "🤽♂️",
      "🛕",
      "📃",
      "🪕",
      "🏄♀️",
      "📁"
    ]
  },
  {
    "unicode": "🪕",
    "name": "Banjo",
    "explanation": "String instrument associated with folk music. Represents music, culture, or fun.",
    "usage": "Music, folk, performance",
    "example": "“Playing banjo 🪕”; “Music 🪕”",
    "category": "Objects",
    "related": [
      "🏷️",
      "⏳",
      "🚴♂️",
      "📒",
      "🏍️",
      "🔨",
      "🏊♀️",
      "🧫"
    ]
  },
  {
    "unicode": "🎻",
    "name": "Violin",
    "explanation": "Classical string instrument.",
    "usage": "Orchestra, sad beauty, talent",
    "example": "“Beautiful violin 🎻”; “Practice session 🎻”",
    "category": "Activities",
    "related": [
      "⚽",
      "🏸",
      "🏂",
      "🎼",
      "🥍",
      "🏐",
      "🥋",
      "🏹"
    ]
  },
  {
    "unicode": "🪗",
    "name": "Accordion",
    "explanation": "Musical instrument. Represents folk music, performance, or culture.",
    "usage": "Music, festivals",
    "example": "“Playing accordion 🪗”; “Folk music 🪗”",
    "category": "Objects",
    "related": [
      "👘",
      "🛋️",
      "📒",
      "📎",
      "👝",
      "🏊♂️",
      "🗼",
      "🪤"
    ]
  },
  {
    "unicode": "🧮",
    "name": "Abacus",
    "explanation": "Counting device. Represents calculation, learning, or finance.",
    "usage": "Education, math",
    "example": "“Math practice 🧮”; “Counting 🧮”",
    "category": "Objects",
    "related": [
      "🖊️",
      "📝",
      "🔭",
      "🧥",
      "🎙️",
      "⛳",
      "⌚",
      "🏄♂️"
    ]
  },
  {
    "unicode": "🪘",
    "name": "Drum (Traditional)",
    "explanation": "Cultural percussion instrument. Represents music, dance, or celebrations.",
    "usage": "Festivals, music",
    "example": "“Traditional drum 🪘”; “Celebrate 🪘”",
    "category": "Objects",
    "related": [
      "📱",
      "🪀",
      "👑",
      "💻",
      "🪑",
      "📂",
      "💽",
      "🚵♀️"
    ]
  },
  {
    "unicode": "🔋",
    "name": "Battery",
    "explanation": "Energy storage device. Represents power, charge, or energy.",
    "usage": "Electronics, charging",
    "example": "“Battery low 🔋”; “Power up 🔋”",
    "category": "Objects",
    "related": [
      "📓",
      "🕹️",
      "🧪",
      "🔌",
      "🏷️",
      "👡",
      "🔭",
      "🪓"
    ]
  },
  {
    "unicode": "🔌",
    "name": "Electric Plug",
    "explanation": "Power plug. Represents connection, electricity, or electronics.",
    "usage": "Charging, devices",
    "example": "“Plug it in 🔌”; “Connected 🔌”",
    "category": "Objects",
    "related": [
      "🔑",
      "🛀",
      "🛎️",
      "🪤",
      "📹",
      "🧭",
      "🕯️",
      "💉"
    ]
  },
  {
    "unicode": "🧾",
    "name": "Receipt",
    "explanation": "Document of purchase. Represents transactions, records, or finance.",
    "usage": "Shopping, proof of purchase",
    "example": "“Receipt 🧾”; “Bought it 🧾”",
    "category": "Objects",
    "related": [
      "🧹",
      "🪗",
      "🔗",
      "📷",
      "⌚",
      "🔮",
      "🖥️",
      "📎"
    ]
  },
  {
    "unicode": "📄",
    "name": "Page Facing Up",
    "explanation": "Single sheet of paper. Represents documents, writing, or notes.",
    "usage": "Work, school, office",
    "example": "“Document 📄”; “Note 📄”",
    "category": "Objects",
    "related": [
      "👢",
      "🕯️",
      "🔨",
      "👝",
      "📑",
      "💰",
      "🪑",
      "⌛"
    ]
  },
  {
    "unicode": "📃",
    "name": "Page With Curl",
    "explanation": "Paper with corner curl. Represents document, writing, or office work.",
    "usage": "Writing, paperwork",
    "example": "“Write this 📃”; “Document 📃”",
    "category": "Objects",
    "related": [
      "🧢",
      "🔮",
      "🗞️",
      "🔌",
      "🧪",
      "🔭",
      "🕰️",
      "🪑"
    ]
  },
  {
    "unicode": "📑",
    "name": "Bookmark Tabs",
    "explanation": "Represents organization, notes, or reading.",
    "usage": "School, office, books",
    "example": "“Bookmark 📑”; “Organize 📑”",
    "category": "Objects",
    "related": [
      "🥻",
      "⛳",
      "🚴♂️",
      "🕯️",
      "👜",
      "📕",
      "🔩",
      "🚿"
    ]
  },
  {
    "unicode": "🗂️",
    "name": "Card Index Dividers",
    "explanation": "Divider for documents. Represents organization, office, or files.",
    "usage": "Organize, filing",
    "example": "“Sort files 🗂️”; “Organize 🗂️”",
    "category": "Objects",
    "related": [
      "🎞️",
      "🧹",
      "⛓️",
      "👞",
      "🚣♂️",
      "🛰️",
      "🧤",
      "🕳️"
    ]
  },
  {
    "unicode": "🗞️",
    "name": "Rolled-Up Newspaper",
    "explanation": "Newspaper. Represents news, information, or journalism.",
    "usage": "News, updates",
    "example": "“Read the news 🗞️”; “Breaking 🗞️”",
    "category": "Objects",
    "related": [
      "🚵♂️",
      "📃",
      "💽",
      "🪆",
      "🤺",
      "🪒",
      "🛏️",
      "🧫"
    ]
  },
  {
    "unicode": "📰",
    "name": "Newspaper",
    "explanation": "Open newspaper. Represents current events, journalism, or reading.",
    "usage": "Reading, news",
    "example": "“Morning news 📰”; “Update 📰”",
    "category": "Objects",
    "related": [
      "🖥️",
      "💽",
      "🧳",
      "👗",
      "📱",
      "⛓️",
      "🕹️",
      "⚰️"
    ]
  },
  {
    "unicode": "📓",
    "name": "Notebook",
    "explanation": "Closed notebook. Represents writing, school, or journaling.",
    "usage": "Notes, journaling",
    "example": "“Take notes 📓”; “Diary 📓”",
    "category": "Objects",
    "related": [
      "🗼",
      "🪣",
      "📌",
      "📍",
      "🚴♀️",
      "👒",
      "🕹️",
      "🧭"
    ]
  },
  {
    "unicode": "📔",
    "name": "Notebook With Decorative Cover",
    "explanation": "Notebook for writing. Represents organization, notes, or school.",
    "usage": "School, notes",
    "example": "“Journal 📔”; “Write ideas 📔”",
    "category": "Objects",
    "related": [
      "🛰️",
      "🚣♀️",
      "⛳",
      "🎛️",
      "🪆",
      "🪗",
      "📁",
      "👞"
    ]
  },
  {
    "unicode": "📒",
    "name": "Ledger",
    "explanation": "Accounting book. Represents finances, organization, or record-keeping.",
    "usage": "Accounting, work",
    "example": "“Finance ledger 📒”; “Records 📒”",
    "category": "Objects",
    "related": [
      "🧾",
      "🖌️",
      "⏱️",
      "🔩",
      "⛪",
      "💊",
      "👒",
      "🚿"
    ]
  },
  {
    "unicode": "📕",
    "name": "Closed Book",
    "explanation": "Represents reading, study, or knowledge.",
    "usage": "Education, reading",
    "example": "“Book time 📕”; “Learning 📕”",
    "category": "Objects",
    "related": [
      "📏",
      "🧢",
      "🖼️",
      "🪓",
      "💊",
      "🪔",
      "📁",
      "🕰️"
    ]
  },
  {
    "unicode": "📗",
    "name": "Green Book",
    "explanation": "Closed green book. Represents study, knowledge, or literature.",
    "usage": "Education, school",
    "example": "“Read 📗”; “Study 📗”",
    "category": "Objects",
    "related": [
      "🔋",
      "🪟",
      "💿",
      "🔭",
      "📺",
      "🪚",
      "🖲️",
      "🎩"
    ]
  },
  {
    "unicode": "📘",
    "name": "Blue Book",
    "explanation": "Closed blue book. Represents knowledge, school, or literature.",
    "usage": "Education, library",
    "example": "“Reference 📘”; “Study 📘”",
    "category": "Objects",
    "related": [
      "🧼",
      "🚴♂️",
      "📏",
      "👜",
      "trumpet",
      "🏋️♂️",
      "🪟",
      "🧾"
    ]
  },
  {
    "unicode": "📙",
    "name": "Orange Book",
    "explanation": "Closed orange book. Represents reading, organization, or school.",
    "usage": "Education, study",
    "example": "“Notebook 📙”; “Learn 📙”",
    "category": "Objects",
    "related": [
      "🗂️",
      "📘",
      "🧤",
      "⚙️",
      "🏄♂️",
      "🎸",
      "🪅",
      "🥻"
    ]
  },
  {
    "unicode": "taxi",
    "name": "Taxi",
    "explanation": "Yellow taxi cab. Represents city transportation, rides, or hailing a cab.",
    "usage": "City travel, commuting",
    "example": "“Call a taxi 🚕”; “Need a ride 🚕”",
    "category": "Travel",
    "related": [
      "🚲",
      "🏜️",
      "🏠",
      "🛻",
      "🏥",
      "🛸",
      "🌚",
      "🏪"
    ]
  },
  {
    "unicode": "मोटरसाइकिल",
    "name": "Motorcycle",
    "explanation": "Two-wheeled motor vehicle. Represents freedom, speed, or travel.",
    "usage": "Riding, biking",
    "example": "“Motorcycle 🏍️”; “Ride 🏍️”",
    "category": "Travel",
    "related": [
      "🚎",
      "🌤️",
      "🌩️",
      "🌙",
      "🏠",
      "⛽",
      "⛺",
      "🛶"
    ]
  },
  {
    "unicode": "🛣️",
    "name": "Motorway",
    "explanation": "Represents highways or long-distance roads.",
    "usage": "Travel, road trips",
    "example": "“Highway 🛣️”; “Long drive 🛣️”",
    "category": "Travel",
    "related": [
      "🌨️",
      "🏜️",
      "🚃",
      "🛹",
      "🏚️",
      "🚐",
      "🚡",
      "🌓"
    ]
  },
  {
    "unicode": "🛤️",
    "name": "Railway Track",
    "explanation": "Represents train tracks or railways.",
    "usage": "Train travel, commuting",
    "example": "“Train tracks 🛤️”; “Railway 🛤️”",
    "category": "Travel",
    "related": [
      "🌪️",
      "🚗",
      "🚍",
      "🚏",
      "⛽",
      "🚜",
      "🚟",
      "🛥️"
    ]
  },
  {
    "unicode": "🚦",
    "name": "Traffic Light",
    "explanation": "Represents stop/go signals in traffic.",
    "usage": "Driving, rules",
    "example": "“Traffic light 🚦”; “Wait 🚦”",
    "category": "Travel",
    "related": [
      "🛥️",
      "🚎",
      "🚏",
      "🌚",
      "🌫️",
      "🌎",
      "🏥",
      "🚧"
    ]
  },
  {
    "unicode": "🚧",
    "name": "Construction",
    "explanation": "Roadwork symbol. Represents caution, repairs, or construction zones.",
    "usage": "Warning, construction",
    "example": "“Roadwork 🚧”; “Detour 🚧”",
    "category": "Travel",
    "related": [
      "taxi",
      "🏢",
      "🚜",
      "🚟",
      "🏝️",
      "🛬",
      "🛳️",
      "🌬️"
    ]
  },
  {
    "unicode": "⛽",
    "name": "Fuel Pump",
    "explanation": "Gas station pump. Represents refueling vehicles or energy.",
    "usage": "Driving, refuel",
    "example": "“Gas station ⛽”; “Fill up ⛽”",
    "category": "Travel",
    "related": [
      "🚲",
      "🏘️",
      "🛹",
      "🏫",
      "🏜️",
      "🏢",
      "🪐",
      "🚋"
    ]
  },
  {
    "unicode": "🚢",
    "name": "Ship",
    "explanation": "Large water vessel. Represents travel, cruises, or maritime transport.",
    "usage": "Cruises, sea travel",
    "example": "“Cruise 🚢”; “Sail 🚢”",
    "category": "Travel",
    "related": [
      "🚀",
      "🏣",
      "🏩",
      "🛶",
      "🌬️",
      "🏘️",
      "🛻",
      "🪐"
    ]
  },
  {
    "unicode": "⛴️",
    "name": "Ferry",
    "explanation": "Medium ship for passengers. Represents transport or tourism.",
    "usage": "Travel, sea trips",
    "example": "“Take the ferry ⛴️”; “Island trip ⛴️”",
    "category": "Travel",
    "related": [
      "🚑",
      "🏦",
      "🗽",
      "🚓",
      "🌗",
      "🌥️",
      "🏘️",
      "🚀"
    ]
  },
  {
    "unicode": "🛳️",
    "name": "Passenger Ship",
    "explanation": "Large passenger ship. Represents cruises or luxury travel.",
    "usage": "Tourism, sea travel",
    "example": "“Cruise 🛳️”; “Vacation 🛳️”",
    "category": "Travel",
    "related": [
      "🏬",
      "🚉",
      "🌍",
      "🚲",
      "🚐",
      "🚞",
      "🛥️",
      "🚟"
    ]
  },
  {
    "unicode": "✈️",
    "name": "Airplane",
    "explanation": "Aircraft. Represents flying, travel, or trips abroad.",
    "usage": "Flights, travel",
    "example": "“Flight ✈️”; “Traveling ✈️”",
    "category": "Background",
    "related": [
      "🚲",
      "🏝️",
      "🏥",
      "⛰️",
      "🚁",
      "🚐",
      "🌦️",
      "🚃"
    ]
  },
  {
    "unicode": "🛩️",
    "name": "Small Airplane",
    "explanation": "Light aircraft. Represents personal flights or aviation.",
    "usage": "Private planes, fun",
    "example": "“Small plane 🛩️”; “Fly 🛩️”",
    "category": "Travel",
    "related": [
      "🌨️",
      "🛻",
      "🏪",
      "🛥️",
      "🏰",
      "🚐",
      "🛵",
      "🏫"
    ]
  },
  {
    "unicode": "🛫",
    "name": "Airplane Departure",
    "explanation": "Represents taking off or beginning a flight.",
    "usage": "Travel, airports",
    "example": "“Departing 🛫”; “Flight time 🛫”",
    "category": "Travel",
    "related": [
      "🚀",
      "🚎",
      "⛈️",
      "🛵",
      "🚤",
      "🚟",
      "🚔",
      "🏔️"
    ]
  },
  {
    "unicode": "🛬",
    "name": "Airplane Arrival",
    "explanation": "Represents landing of a plane.",
    "usage": "Airports, arrival",
    "example": "“Landing 🛬”; “Arrived 🛬”",
    "category": "Travel",
    "related": [
      "🏪",
      "🚦",
      "🛼",
      "🚌",
      "🏰",
      "🌑",
      "🚅",
      "🏔️"
    ]
  },
  {
    "unicode": "🚁",
    "name": "Helicopter",
    "explanation": "Rotorcraft. Represents quick transport, rescue, or aerial views.",
    "usage": "Travel, rescue, aerial",
    "example": "“Helicopter 🚁”; “Air view 🚁”",
    "category": "Travel",
    "related": [
      "🌬️",
      "🚟",
      "🛺",
      "🏕️",
      "🗺️",
      "🛩️",
      "🏖️",
      "🌑"
    ]
  },
  {
    "unicode": "🚟",
    "name": "Suspension Railway",
    "explanation": "Elevated train. Represents scenic or urban rail transport.",
    "usage": "Urban transport, travel",
    "example": "“Suspension train 🚟”; “Ride 🚟”",
    "category": "Travel",
    "related": [
      "🛶",
      "🌗",
      "⛺",
      "🛸",
      "🌪️",
      "🏕️",
      "🛥️",
      "🌫️"
    ]
  },
  {
    "unicode": "cable",
    "name": "Mountain Cableway",
    "explanation": "Cable car in mountains. Represents tourism, mountains, or fun rides.",
    "usage": "Travel, sightseeing",
    "example": "“Cable car 🚠”; “Mountain trip 🚠”",
    "category": "Travel",
    "related": [
      "🏡",
      "🌍",
      "🌧️",
      "🏫",
      "🚢",
      "🌞",
      "🚖",
      "🌕"
    ]
  },
  {
    "unicode": "🚡",
    "name": "Aerial Tramway",
    "explanation": "Aerial lift for travel. Represents adventure or sightseeing.",
    "usage": "Travel, mountains",
    "example": "“Tramway 🚡”; “View 🚡”",
    "category": "Travel",
    "related": [
      "🏫",
      "🏪",
      "✈️",
      "⚓",
      "🚔",
      "🏛️",
      "🚑",
      "🛳️"
    ]
  },
  {
    "unicode": "🚀",
    "name": "Rocket",
    "explanation": "Space rocket taking off. Represents space travel, speed, or 'to the moon' (stocks/crypto).",
    "usage": "Growth, speed, space",
    "example": "“Launch day 🚀”; “To the moon! 🚀”",
    "category": "Background",
    "related": [
      "🚞",
      "🌝",
      "🚧",
      "🚟",
      "🛹",
      "मोटरसाइकिल",
      "🗺️",
      "🛻"
    ]
  },
  {
    "unicode": "🛸",
    "name": "Flying Saucer",
    "explanation": "Classic UFO. Represents aliens, outer space, or mystery.",
    "usage": "Sci-fi, mystery, aliens",
    "example": "“They are here 🛸”; “Spaced out 🛸”",
    "category": "Travel",
    "related": [
      "🌌",
      "🚜",
      "🚙",
      "🏞️",
      "🌤️",
      "🚎",
      "🏢",
      "🚧"
    ]
  },
  {
    "unicode": "🪐",
    "name": "Ringed Planet",
    "explanation": "A planet with rings like Saturn.",
    "usage": "Space, science, outer world",
    "example": "“Cosmic journey 🪐”; “Exploring space 🪐”",
    "category": "Background",
    "related": [
      "🏰",
      "🚤",
      "🏝️",
      "🗺️",
      "🌪️",
      "🚦",
      "🌦️",
      "🛴"
    ]
  },
  {
    "unicode": "🌍",
    "name": "Earth Globe Europe-Africa",
    "explanation": "Represents the planet, global travel, or geography.",
    "usage": "Earth, travel, environment",
    "example": "“Earth 🌍”; “Travel the world 🌍”",
    "category": "Travel",
    "related": [
      "🏟️",
      "🚀",
      "🚦",
      "🏕️",
      "🚡",
      "🌏",
      "🌨️",
      "🚟"
    ]
  },
  {
    "unicode": "🌎",
    "name": "Earth Globe Americas",
    "explanation": "Represents global perspective, travel, or continents.",
    "usage": "Earth, travel, exploration",
    "example": "“Visit the Americas 🌎”; “Global 🌎”",
    "category": "Travel",
    "related": [
      "🌞",
      "🏜️",
      "🏨",
      "🏝️",
      "🏣",
      "✈️",
      "🏖️",
      "🌥️"
    ]
  },
  {
    "unicode": "🌏",
    "name": "Earth Globe Asia-Australia",
    "explanation": "Represents Asia-Pacific regions or world travel.",
    "usage": "Travel, global",
    "example": "“Asia trip 🌏”; “Explore 🌏”",
    "category": "Travel",
    "related": [
      "🚙",
      "🛩️",
      "🛹",
      "🌎",
      "🌞",
      "🏝️",
      "⛽",
      "⛴️"
    ]
  },
  {
    "unicode": "🏪",
    "name": "Convenience Store",
    "explanation": "Small store. Represents shopping, snacks, or essentials.",
    "usage": "Quick shopping, food",
    "example": "“Convenience store 🏪”; “Snack run 🏪”",
    "category": "Travel",
    "related": [
      "🌌",
      "✈️",
      "🚏",
      "⛺",
      "🚖",
      "🚍",
      "🌧️",
      "🏚️"
    ]
  },
  {
    "unicode": "🏫",
    "name": "School",
    "explanation": "Educational building.",
    "usage": "Education, students, learning",
    "example": "“Back to school 🏫”; “School day 🏫”",
    "category": "Travel",
    "related": [
      "🌝",
      "🚜",
      "🌍",
      "🌌",
      "🛸",
      "🚃",
      "🛴",
      "🏩"
    ]
  },
  {
    "unicode": "🏭",
    "name": "Factory",
    "explanation": "Industrial building. Represents production, industry, or work.",
    "usage": "Work, manufacturing",
    "example": "“Factory 🏭”; “Industry 🏭”",
    "category": "Travel",
    "related": [
      "🌬️",
      "🚟",
      "🛺",
      "🚚",
      "🌓",
      "🚛",
      "🚡",
      "⛈️"
    ]
  },
  {
    "unicode": "🗿",
    "name": "Moai",
    "explanation": "Easter Island statue. Represents history, mystery, or landmarks.",
    "usage": "Culture, statues",
    "example": "“Moai 🗿”; “Historic 🗿”",
    "category": "Travel",
    "related": [
      "🏠",
      "🏘️",
      "🚛",
      "🗾",
      "🚡",
      "🚅",
      "🚏",
      "🌫️"
    ]
  },
  {
    "unicode": "🛷",
    "name": "Sled",
    "explanation": "Represents sledding or winter fun.",
    "usage": "Winter, snow, recreation",
    "example": "“Sledding 🛷”; “Snow fun 🛷”",
    "category": "Activities",
    "related": [
      "🎖️",
      "🏐",
      "🥅",
      "🏑",
      "🏌️",
      "🥊",
      "🏹",
      "🎗️"
    ]
  },
  {
    "unicode": "⛷️",
    "name": "Skier",
    "explanation": "Person skiing. Represents winter sports, skiing or slopes.",
    "usage": "Skiing, winter vacations",
    "example": "“Ski trip ⛷️”; “Hit the slopes ⛷️”",
    "category": "Activities",
    "related": [
      "🥅",
      "🤽",
      "🎬",
      "🏂",
      "🎺",
      "🏁",
      "🤹",
      "🥇"
    ]
  },
  {
    "unicode": "🏂",
    "name": "Snowboarder",
    "explanation": "Person snowboarding. Represents winter sports or adventure.",
    "usage": "Snowboarding, skiing",
    "example": "“Snowboard 🏂”; “Snow slopes 🏂”",
    "category": "Activities",
    "related": [
      "🏓",
      "🥉",
      "🏁",
      "🤸",
      "🎖️",
      "🤼",
      "🥎",
      "🥊"
    ]
  },
  {
    "unicode": "🤼",
    "name": "People Wrestling",
    "explanation": "Two people wrestling. Represents combat sport, competition, or strength.",
    "usage": "Wrestling, sports",
    "example": "“Wrestling match 🤼”; “Competition 🤼”",
    "category": "Activities",
    "related": [
      "🎖️",
      "🛷",
      "🥁",
      "🏹",
      "🏐",
      "🏒",
      "⛷️",
      "🧵"
    ]
  },
  {
    "unicode": "⛹️",
    "name": "Person Bouncing Ball",
    "explanation": "Represents playing basketball or sport activity.",
    "usage": "Sports, play",
    "example": "“Basketball ⛹️”; “Game ⛹️”",
    "category": "Activities",
    "related": [
      "🎗️",
      "🛷",
      "🤹",
      "🎧",
      "🎳",
      "⚾",
      "🚴",
      "🎾"
    ]
  },
  {
    "unicode": "🏆",
    "name": "Trophy",
    "explanation": "Award cup. Represents achievement, victory, or competitions.",
    "usage": "Winning, achievements",
    "example": "“Champion 🏆”; “Victory 🏆”",
    "category": "Activities",
    "related": [
      "🎧",
      "🪁",
      "🎹",
      "⚾",
      "🥁",
      "🎖️",
      "🥉",
      "🏋️"
    ]
  },
  {
    "unicode": "🥇",
    "name": "Gold Medal",
    "explanation": "First place medal. Represents top achievement, competition, or excellence.",
    "usage": "Winning, contests",
    "example": "“Gold medal 🥇”; “First place 🥇”",
    "category": "Activities",
    "related": [
      "🎻",
      "⛹️",
      "🏌️",
      "🎬",
      "🎤",
      "🏑",
      "🏆",
      "🥌"
    ]
  },
  {
    "unicode": "🥈",
    "name": "Silver Medal",
    "explanation": "Second place award. Represents achievement, contests, or sports.",
    "usage": "Recognition, contests",
    "example": "“Silver medal 🥈”; “Runner up 🥈”",
    "category": "Activities",
    "related": [
      "🎹",
      "🎷",
      "🥉",
      "🧘",
      "🛷",
      "🧵",
      "🧶",
      "🏌️"
    ]
  },
  {
    "unicode": "🥉",
    "name": "Bronze Medal",
    "explanation": "Third place award. Represents achievement, contests, or sports.",
    "usage": "Recognition, contests",
    "example": "“Bronze medal 🥉”; “Achievement 🥉”",
    "category": "Activities",
    "related": [
      "🏌️",
      "🛷",
      "🤾",
      "🎗️",
      "🎧",
      "🪁",
      "🎷",
      "🥎"
    ]
  },
  {
    "unicode": "🏅",
    "name": "Sports Medal",
    "explanation": "Generic medal. Represents athletic accomplishment or award.",
    "usage": "Sports, contests",
    "example": "“Earned a medal 🏅”; “Achievement 🏅”",
    "category": "Activities",
    "related": [
      "🎾",
      "⚽",
      "🏂",
      "🥈",
      "🛷",
      "🎬",
      "🥁",
      "🏓"
    ]
  },
  {
    "unicode": "🎖️",
    "name": "Military Medal",
    "explanation": "Award medal for honor or achievement. Represents recognition or merit.",
    "usage": "Awards, honors",
    "example": "“Awarded 🎖️”; “Achievement 🎖️”",
    "category": "Activities",
    "related": [
      "🎳",
      "🤸",
      "🥁",
      "⛹️",
      "⛷️",
      "🏅",
      "🏁",
      "🎷"
    ]
  },
  {
    "unicode": "🎗️",
    "name": "Reminder Ribbon",
    "explanation": "Awareness ribbon. Represents remembrance, support, or causes.",
    "usage": "Awareness, causes",
    "example": "“Support 🎗️”; “Remember 🎗️”",
    "category": "Activities",
    "related": [
      "🎤",
      "🏸",
      "🧗",
      "⚽",
      "🥇",
      "🎷",
      "🏊",
      "🏉"
    ]
  },
  {
    "unicode": "🏵️",
    "name": "Rosette",
    "explanation": "Decorative badge. Represents honor, achievements, or awards.",
    "usage": "Awards, decoration",
    "example": "“Winner 🏵️”; “Achievement 🏵️”",
    "category": "Activities",
    "related": [
      "🏉",
      "🥋",
      "⛹️",
      "🎼",
      "🥇",
      "🤸",
      "🏁",
      "🧘"
    ]
  },
  {
    "unicode": "🎫",
    "name": "Ticket",
    "explanation": "Generic single ticket.",
    "usage": "Entry, travel, sports",
    "example": "“Entry ticket 🎫”; “Winner 🎫”",
    "category": "Activities",
    "related": [
      "🎻",
      "🏒",
      "🧵",
      "🛷",
      "🏈",
      "🏉",
      "🥇",
      "🏌️"
    ]
  },
  {
    "unicode": "🎟️",
    "name": "Admission Tickets",
    "explanation": "Entry tickets for events.",
    "usage": "Shows, concerts, movies",
    "example": "“Got my tickets! 🎟️”; “Event ready 🎟️”",
    "category": "Activities",
    "related": [
      "🤹",
      "🥈",
      "🎗️",
      "🤿",
      "🛷",
      "🎳",
      "🏁",
      "🏋️"
    ]
  },
  {
    "unicode": "🥹",
    "name": "Pleading Face",
    "explanation": "Face with large, shiny eyes. Represents being touched, begging, or pleading for something.",
    "usage": "Expressing gratitude, feeling touched, or asking for a favor",
    "example": "“Thank you so much 🥹”; “Please? 🥹”",
    "category": "Emotions",
    "related": [
      "🤓",
      "🤣",
      "😸",
      "😢",
      "🧑‍💻",
      "🏃",
      "🤙",
      "😿"
    ]
  },
  {
    "unicode": "🫠",
    "name": "Melting Face",
    "explanation": "Smiling face melting into a puddle. Represents embarrassment, extreme heat, or feeling overwhelmed.",
    "usage": "Saying it's too hot, or being embarrassed",
    "example": "“It’s 100 degrees 🫠”; “I can’t believe I said that 🫠”",
    "category": "Emotions",
    "related": [
      "💏",
      "👳",
      "😵💫",
      "🖤",
      "💚",
      "👪",
      "🧑🚀",
      "🧑🍳"
    ]
  },
  {
    "unicode": "🫣",
    "name": "Face with Peeking Eye",
    "explanation": "Face with hands over eyes, one peeking through. Represents curiosity or fright while trying to hide.",
    "usage": "Watching a scary movie, seeing something awkward but curious",
    "example": "“I can’t look! 🫣”; “Did that really happen? 🫣”",
    "category": "Emotions",
    "related": [
      "😄",
      "😧",
      "🫡",
      "😋",
      "🤔",
      "🧑🍳",
      "🧑‍🎓",
      "💚"
    ]
  },
  {
    "unicode": "🫡",
    "name": "Saluting Face",
    "explanation": "Face with a salute gesture. Represents respect, acknowledgment, or following orders.",
    "usage": "Saying 'yes sir', 'understands', or showing respect",
    "example": "“Yes, boss 🫡”; “Respect 🫡”",
    "category": "Emotions",
    "related": [
      "🤜",
      "🕵️",
      "🤡",
      "👫",
      "👈",
      "🤥",
      "🧑‍🚀",
      "😴"
    ]
  },
  {
    "unicode": "🫶",
    "name": "Heart Hands",
    "explanation": "Two hands forming a heart shape. Represents love, support, or friendship.",
    "usage": "Showing love or appreciation",
    "example": "“Love you! 🫶”; “Supporting you 🫶”",
    "category": "Emotions",
    "related": [
      "😼",
      "👳",
      "🫱",
      "👺",
      "👨",
      "🧑🚀",
      "👍",
      "🫡"
    ]
  },
  {
    "unicode": "🫦",
    "name": "Biting Lip",
    "explanation": "A mouth biting its bottom lip. Represents flirtation, anxiety, or anticipation.",
    "usage": "Teasing, feeling nervous, or excited",
    "example": "“Thinking of you 🫦”; “So nervous 🫦”",
    "category": "Emotions",
    "related": [
      "😬",
      "🧔",
      "🫵",
      "🤮",
      "😷",
      "💏",
      "💂",
      "🧑🎨"
    ]
  },
  {
    "unicode": "🫧",
    "name": "Bubbles",
    "explanation": "Floating soap bubbles. Represents cleanliness, dreams, or something light and airy.",
    "usage": "Talking about a bath, or something ethereal",
    "example": "“Bath time 🫧”; “Floating 🫧”",
    "category": "Emotions",
    "related": [
      "👻",
      "🦵",
      "😪",
      "😷",
      "💛",
      "🤢",
      "🧑🔬",
      "🤫"
    ]
  },
  {
    "unicode": "🦖",
    "name": "T-Rex",
    "explanation": "Tyrannosaurus Rex. Represents prehistoric times, dinosaurs, or raw power.",
    "usage": "History, museums, being a 'beast'",
    "example": "“Dinosaur park 🦖”; “Rawr! 🦖”",
    "category": "Animals",
    "related": [
      "🦒",
      "🦘",
      "🦑",
      "🌳",
      "🐮",
      "🦐",
      "🌺",
      "🦜"
    ]
  },
  {
    "unicode": "⛺",
    "name": "Tent",
    "explanation": "Camping tent. Represents outdoor adventure, overnight trips, or festival life.",
    "usage": "Camping, festivals, nature",
    "example": "“Under the stars ⛺”; “Camping trip ⛺”",
    "category": "Travel",
    "related": [
      "🚉",
      "🌧️",
      "🚙",
      "⛴️",
      "🛵",
      "🚐",
      "🌞",
      "🗽"
    ]
  },
  {
    "unicode": "🔭",
    "name": "Telescope",
    "explanation": "Optical telescope. Represents astronomy, looking far ahead, or curiosity.",
    "usage": "Space, stars, future planning",
    "example": "“Star gazing 🔭”; “Look closer 🔭”",
    "category": "Objects",
    "related": [
      "🏊♂️",
      "🧣",
      "💰",
      "🪚",
      "🪒",
      "🪑",
      "🚣♀️",
      "🪀"
    ]
  },
  {
    "unicode": "🛰️",
    "name": "Satellite",
    "explanation": "Orbiting satellite. Represents communication, GPS, or advanced tech.",
    "usage": "Tech, communication, connectivity",
    "example": "“Signal found 🛰️”; “High tech 🛰️”",
    "category": "Objects",
    "related": [
      "🖥️",
      "🚣♂️",
      "🚣♀️",
      "🪒",
      "🪜",
      "📐",
      "🪔",
      "⛓️"
    ]
  },
  {
    "unicode": "🧬",
    "name": "DNA",
    "explanation": "Double helix of DNA. Represents biology, genetics, or life itself.",
    "usage": "Science, medicine, origins",
    "example": "“Genetic code 🧬”; “Science rules 🧬”",
    "category": "Objects",
    "related": [
      "🕯️",
      "🧼",
      "⏲️",
      "🪗",
      "🧰",
      "📚",
      "👙",
      "🔑"
    ]
  },
  {
    "unicode": "⚡",
    "name": "High Voltage",
    "explanation": "Fast lightning bolt.",
    "usage": "Energy, speed, shock",
    "example": "“Fast as lightning ⚡”; “Electric energy ⚡”",
    "category": "Background",
    "related": [
      "🗓️",
      "🔚",
      "🟦",
      "📅",
      "💧",
      "🗃️",
      "🧿",
      "↗️"
    ]
  },
  {
    "unicode": "🌈",
    "name": "Rainbow",
    "explanation": "Colorful arc in the sky.",
    "usage": "Hope, luck, diversity, pride",
    "example": "“After the storm 🌈”; “Beautiful colors 🌈”",
    "category": "Background",
    "related": [
      "⤵️",
      "⭕",
      "🌀",
      "🕙",
      " Gemini",
      "⬛",
      "⤴️",
      "🔳"
    ]
  },
  {
    "unicode": "❄️",
    "name": "Snowflake",
    "explanation": "Unique crystal of ice.",
    "usage": "Cold, winter, uniqueness",
    "example": "“Stay cool ❄️”; “Snowy day ❄️”",
    "category": "Symbols",
    "related": [
      "🕜",
      "🔙",
      "❎",
      "⏸️",
      "🕥",
      "🔇",
      "⬅️",
      "🚺"
    ]
  },
  {
    "unicode": "🧿",
    "name": "Nazar Amulet",
    "explanation": "Blue eye amulet. Represents protection from the 'evil eye' or protection in general.",
    "usage": "Protection, good luck, tradition",
    "example": "“Protected 🧿”; “Good vibes only 🧿”",
    "category": "Symbols",
    "related": [
      "♌",
      "🚻",
      "🚺",
      "⚜️",
      "📈",
      "⏫",
      "⏬",
      "🕎"
    ]
  },
  {
    "unicode": "🌀",
    "name": "Cyclone",
    "explanation": "Blue spiral. Represents a storm, dizziness, or a cycle.",
    "usage": "Chaos, storms, feeling dizzy",
    "example": "“Storm is coming 🌀”; “Spinning 🌀”",
    "category": "Symbols",
    "related": [
      "📛",
      "🕐",
      "3️⃣",
      "5️⃣",
      "⭕",
      "🟥",
      "🕘",
      "♋"
    ]
  },
  {
    "unicode": "🎳",
    "name": "Bowling",
    "explanation": "Bowling pins and ball. Represents competitive or casual bowling.",
    "usage": "Games, competition, leisure",
    "example": "“Strike! 🎳”; “Bowling night 🎳”",
    "category": "Activities",
    "related": [
      "🏏",
      "🥉",
      "🤸",
      "🏈",
      "🧗",
      "🏐",
      "🎗️",
      "🥁"
    ]
  },
  {
    "unicode": "🎨",
    "name": "Artist Palette",
    "explanation": "Classic paint board.",
    "usage": "Creativity, art, painting",
    "example": "“Art project 🎨”; “Unleash creativity 🎨”",
    "category": "Activities",
    "related": [
      "🧗",
      "🏂",
      "🛷",
      "🥅",
      "🥁",
      "🏑",
      "🎾",
      "🥋"
    ]
  },
  {
    "unicode": "👔",
    "name": "Necktie",
    "explanation": "A formal necktie worn with a suit or dress shirt.",
    "usage": "Business, formal events, professionalism",
    "example": "“Dress for the interview 👔”; “Looking sharp 👔”",
    "category": "Objects",
    "related": [
      "🧥",
      "🪥",
      "💡",
      "🖱️",
      "👜",
      "🧱",
      "⛩️",
      "🪅"
    ]
  },
  {
    "unicode": "👕",
    "name": "T-Shirt",
    "explanation": "Classic short-sleeved t-shirt.",
    "usage": "Casual wear, everyday life, summer clothing",
    "example": "“New favorite shirt 👕”; “Casual Friday 👕”",
    "category": "Objects",
    "related": [
      "🔗",
      "🔨",
      "📏",
      "🧲",
      "🧾",
      "👙",
      "🏋️♀️",
      "🪟"
    ]
  },
  {
    "unicode": "👖",
    "name": "Jeans",
    "explanation": "Denim trousers or jeans.",
    "usage": "Casual clothing, fashion, shopping",
    "example": "“Found the perfect pair 👖”; “Denim day 👖”",
    "category": "Objects",
    "related": [
      "🎮",
      "🚕",
      "📐",
      "🏋️♂️",
      "🧰",
      "📰",
      "🧪",
      "🪤"
    ]
  },
  {
    "unicode": "🧣",
    "name": "Scarf",
    "explanation": "Winter scarf for warmth.",
    "usage": "Cold weather, winter fashion, cozy vibes",
    "example": "“Wrap up warm 🧣”; “Snowy walk 🧣”",
    "category": "Objects",
    "related": [
      "🥻",
      "👒",
      "👖",
      "📸",
      "🧦",
      "👕",
      "💊",
      "🏮"
    ]
  },
  {
    "unicode": "🧤",
    "name": "Gloves",
    "explanation": "Pair of winter gloves.",
    "usage": "Winter, cold hands, skiing, protection",
    "example": "“Don’t forget your gloves 🧤”; “Cold hands 🧤”",
    "category": "Objects",
    "related": [
      "📗",
      "🏌️♀️",
      "🧬",
      "🧭",
      "📹",
      "🖌️",
      "🛠️",
      "🔬"
    ]
  },
  {
    "unicode": "🧥",
    "name": "Coat",
    "explanation": "Heavy winter coat or jacket.",
    "usage": "Winter, staying warm, outdoor fashion",
    "example": "“New winter coat 🧥”; “Stay warm out there 🧥”",
    "category": "Objects",
    "related": [
      "📕",
      "🏌️♀️",
      "🧲",
      "👛",
      "💿",
      "💾",
      "🪥",
      "🛒"
    ]
  },
  {
    "unicode": "🧦",
    "name": "Socks",
    "explanation": "Comfortable pair of socks.",
    "usage": "Clothing, cozy feet, laundry",
    "example": "“New fuzzy socks 🧦”; “Drying laundry 🧦”",
    "category": "Objects",
    "related": [
      "🔮",
      "🎮",
      "🚪",
      "⚰️",
      "🧰",
      "⛩️",
      "🧺",
      "📔"
    ]
  },
  {
    "unicode": "👗",
    "name": "Dress",
    "explanation": "One-piece dress for women.",
    "usage": "Formal events, fashion, summer wear",
    "example": "“Beautiful dress 👗”; “Wedding outfit 👗”",
    "category": "Objects",
    "related": [
      "🕌",
      "💾",
      "🪝",
      "👕",
      "🛀",
      "🪘",
      "⚙️",
      "🛠️"
    ]
  },
  {
    "unicode": "👘",
    "name": "Kimono",
    "explanation": "Traditional Japanese garment.",
    "usage": "Culture, Japanese tradition, formal dress",
    "example": "“Beautiful kimono 👘”; “Japanese culture 👘”",
    "category": "Objects",
    "related": [
      "🪔",
      "⚒️",
      "🧴",
      "🧱",
      "🎙️",
      "🔩",
      "⏱️",
      "📑"
    ]
  },
  {
    "unicode": "🥻",
    "name": "Sari",
    "explanation": "Traditional South Asian garment.",
    "usage": "Indian culture, formal wear, elegance",
    "example": "“Draping a sari 🥻”; “Wedding celebration 🥻”",
    "category": "Objects",
    "related": [
      "🪛",
      "⏰",
      "🏄",
      "🧩",
      "📎",
      "🚬",
      "🕌",
      "🛕"
    ]
  },
  {
    "unicode": "👙",
    "name": "Bikini",
    "explanation": "Two-piece swimsuit.",
    "usage": "Beach, swimming, summer vacation",
    "example": "“Ready for the pool 👙”; “Beach day 👙”",
    "category": "Objects",
    "related": [
      "🛁",
      "📄",
      "⛳",
      "🛋️",
      "🧯",
      "⛩️",
      "🏷️",
      "📃"
    ]
  },
  {
    "unicode": "👚",
    "name": "Women's Clothing",
    "explanation": "A blouse or top for women.",
    "usage": "Fashion, shopping, clothing",
    "example": "“New blouse 👚”; “Shopping trip 👚”",
    "category": "Objects",
    "related": [
      "🕳️",
      "🚽",
      "🗂️",
      "🖌️",
      "📝",
      "🧦",
      "🔋",
      "🧼"
    ]
  },
  {
    "unicode": "👛",
    "name": "Purse",
    "explanation": "A small coin purse or wallet.",
    "usage": "Money, shopping, accessories",
    "example": "“Got my purse 👛”; “Shopping spree 👛”",
    "category": "Objects",
    "related": [
      "🚴♀️",
      "🏄♀️",
      "🎞️",
      "📚",
      "👡",
      "🪞",
      "🦯",
      "🖱️"
    ]
  },
  {
    "unicode": "👜",
    "name": "Handbag",
    "explanation": "A stylish handbag or purse.",
    "usage": "Fashion, accessories, work",
    "example": "“Fancy handbag 👜”; “Ready to go 👜”",
    "category": "Objects",
    "related": [
      "🧢",
      "💽",
      "🎞️",
      "📘",
      "🛁",
      "🪘",
      "🚽",
      "🔨"
    ]
  },
  {
    "unicode": "👝",
    "name": "Clutch Bag",
    "explanation": "A small pouch or clutch bag.",
    "usage": "Formal events, evening wear, fashion",
    "example": "“Evening clutch 👝”; “Party ready 👝”",
    "category": "Objects",
    "related": [
      "💡",
      "🛀",
      "📑",
      "🚬",
      "📃",
      "💽",
      "🔧",
      "🪞"
    ]
  },
  {
    "unicode": "🎒",
    "name": "Backpack",
    "explanation": "School or travel backpack.",
    "usage": "School, hiking, travel, everyday carry",
    "example": "“School starts tomorrow 🎒”; “Packing for the trip 🎒”",
    "category": "Objects",
    "related": [
      "🗂️",
      "📕",
      "⚱️",
      "🔑",
      "🪒",
      "🪤",
      "🏊♂️",
      "🔨"
    ]
  },
  {
    "unicode": "👞",
    "name": "Man's Shoe",
    "explanation": "Formal leather shoe.",
    "usage": "Business, weddings, dressy occasions",
    "example": "“New dress shoes 👞”; “Formal look 👞”",
    "category": "Objects",
    "related": [
      "🖱️",
      "🗝️",
      "🤽♂️",
      "🪒",
      "📺",
      "🚽",
      "⏳",
      "🧤"
    ]
  },
  {
    "unicode": "👟",
    "name": "Running Shoe",
    "explanation": "Athletic sneaker or runner.",
    "usage": "Exercise, sports, casual wear",
    "example": "“Time for a run 👟”; “Comfy shoes 👟”",
    "category": "Objects",
    "related": [
      "🚪",
      "💡",
      "🏄",
      "🧤",
      "⏳",
      "🤽♂️",
      "⛪",
      "🎚️"
    ]
  },
  {
    "unicode": "🥾",
    "name": "Hiking Boot",
    "explanation": "Sturdy boot for hiking.",
    "usage": "Outdoors, adventure, trekking",
    "example": "“Hitting the trails 🥾”; “New hiking boots 🥾”",
    "category": "Objects",
    "related": [
      "🧸",
      "🪘",
      "🎓",
      "🔧",
      "🛒",
      "📰",
      "🔮",
      "🚪"
    ]
  },
  {
    "unicode": "👠",
    "name": "High-Heeled Shoe",
    "explanation": "Fashionable high-heel shoe.",
    "usage": "Formal events, fashion, night out",
    "example": "“Party shoes 👠”; “Elegant heels 👠”",
    "category": "Objects",
    "related": [
      "🚽",
      "🔭",
      "👚",
      "🪣",
      "🚕",
      "📺",
      "👑",
      "🧼"
    ]
  },
  {
    "unicode": "👡",
    "name": "Woman's Sandal",
    "explanation": "Summer sandal for women.",
    "usage": "Beach, warm weather, casual summer",
    "example": "“Beach sandals 👡”; “Summer vibes 👡”",
    "category": "Objects",
    "related": [
      "🧬",
      "📐",
      "⚱️",
      "🔭",
      "🧤",
      "🧮",
      "📲",
      "⏱️"
    ]
  },
  {
    "unicode": "👢",
    "name": "Woman's Boot",
    "explanation": "Stylish boot for women.",
    "usage": "Autumn fashion, winter wear, style",
    "example": "“Boot season 👢”; “New boots 👢”",
    "category": "Objects",
    "related": [
      "👞",
      "📔",
      "🗼",
      "🖼️",
      "🚴♂️",
      "👖",
      "📌",
      "🖌️"
    ]
  },
  {
    "unicode": "👑",
    "name": "Crown",
    "explanation": "Royal crown with jewels.",
    "usage": "Royalty, winning, being a 'king/queen'",
    "example": "“Queen of the world 👑”; “Victory 👑”",
    "category": "Objects",
    "related": [
      "🚕",
      "🦯",
      "🏄♂️",
      "👡",
      "🏋️♂️",
      "🪣",
      "🏍️",
      "🧱"
    ]
  },
  {
    "unicode": "👒",
    "name": "Woman's Hat",
    "explanation": "Wide-brimmed sun hat.",
    "usage": "Beach, summer, protection from sun",
    "example": "“Sunny day hat 👒”; “Summer fashion 👒”",
    "category": "Objects",
    "related": [
      "🏷️",
      "📗",
      "🪛",
      "🧗♂️",
      "🖨️",
      "trumpet",
      "🕰️",
      "⛪"
    ]
  },
  {
    "unicode": "🎩",
    "name": "Top Hat",
    "explanation": "Formal top hat.",
    "usage": "Magic, weddings, high class, formal",
    "example": "“Magic trick 🎩”; “Formal event 🎩”",
    "category": "Objects",
    "related": [
      "🧗♂️",
      "⚒️",
      "🗝️",
      "🧽",
      "💡",
      "🔑",
      "🔨",
      "🛏️"
    ]
  },
  {
    "unicode": "🎓",
    "name": "Graduation Cap",
    "explanation": "Mortarboard graduation cap.",
    "usage": "Education, finishing school, achievement",
    "example": "“Class of 2024 🎓”; “Finally graduated 🎓”",
    "category": "Objects",
    "related": [
      "⚙️",
      "📸",
      "⚒️",
      "👡",
      "💡",
      "🖊️",
      "🚵♀️",
      "🏍️"
    ]
  },
  {
    "unicode": "🧢",
    "name": "Billed Cap",
    "explanation": "Casual baseball cap.",
    "usage": "Sun protection, sports, casual look",
    "example": "“Favorite team cap 🧢”; “Sunny day 🧢”",
    "category": "Objects",
    "related": [
      "🧺",
      "🏊♂️",
      "🖌️",
      "💉",
      "🔋",
      "🛢️",
      "📄",
      "🧣"
    ]
  },
  {
    "unicode": "🌑",
    "name": "New Moon",
    "explanation": "The first phase of the lunar cycle.",
    "usage": "Moon phases, astronomy, night sky",
    "example": "“New moon tonight 🌑”; “Eclipse 🌑”",
    "category": "Travel",
    "related": [
      "🌞",
      "🏝️",
      "🏢",
      "🏬",
      "🌎",
      "🚲",
      "🏯",
      "🛥️"
    ]
  },
  {
    "unicode": "🌓",
    "name": "First Quarter Moon",
    "explanation": "Moon showing half its surface.",
    "usage": "Moon phases, night sky, time passing",
    "example": "“First quarter 🌓”; “Sky watching 🌓”",
    "category": "Travel",
    "related": [
      "🛶",
      "🚙",
      "🚏",
      "🛼",
      "🌋",
      "🚅",
      "🏭",
      "🛴"
    ]
  },
  {
    "unicode": "🌕",
    "name": "Full Moon",
    "explanation": "A completely illuminated moon.",
    "usage": "Spooky vibes, night beauty, lunar calendar",
    "example": "“Full moon party 🌕”; “Beautiful sky 🌕”",
    "category": "Travel",
    "related": [
      "🏠",
      "🚏",
      "🌦️",
      "🚈",
      "🌤️",
      "🚧",
      "🛣️",
      "🏭"
    ]
  },
  {
    "unicode": "🌗",
    "name": "Last Quarter Moon",
    "explanation": "The final half-moon of the cycle.",
    "usage": "Night sky, moon phases",
    "example": "“Last quarter 🌗”; “Late night 🌗”",
    "category": "Travel",
    "related": [
      "🏣",
      "🚚",
      "🏥",
      "🏭",
      "🌍",
      "🏢",
      "🗾",
      "🌦️"
    ]
  },
  {
    "unicode": "🌙",
    "name": "Crescent Moon",
    "explanation": "A thin sliver of the moon.",
    "usage": "Dreamy vibes, night, bedtime",
    "example": "“Goodnight 🌙”; “Sweet dreams 🌙”",
    "category": "Travel",
    "related": [
      "🌤️",
      "🚍",
      "🚋",
      "🏭",
      "🚞",
      "मोटरसाइकिल",
      "🌓",
      "🛴"
    ]
  },
  {
    "unicode": "🌚",
    "name": "New Moon Face",
    "explanation": "Personified dark moon face.",
    "usage": "Sassy, sneaky, or night vibes",
    "example": "“I see you 🌚”; “Sneaky 🌚”",
    "category": "Travel",
    "related": [
      "🚑",
      "🏎️",
      "🚜",
      "🚐",
      "🌎",
      "🏠",
      "🗺️",
      "🌗"
    ]
  },
  {
    "unicode": "🌝",
    "name": "Full Moon Face",
    "explanation": "Personified bright moon face.",
    "usage": "Happy night, kindness, glow",
    "example": "“Bright moon 🌝”; “Glowing 🌝”",
    "category": "Travel",
    "related": [
      "🏗️",
      "🛻",
      "🌫️",
      "🏤",
      "🛣️",
      "🌧️",
      "🏬",
      "🚃"
    ]
  },
  {
    "unicode": "🌞",
    "name": "Sun with Face",
    "explanation": "Personified bright sun.",
    "usage": "Happiness, sunny weather, summer",
    "example": "“Hello sunshine 🌞”; “Summer joy 🌞”",
    "category": "Travel",
    "related": [
      "🏛️",
      "🚖",
      "🌦️",
      "🗾",
      "🌧️",
      "🚢",
      "🏩",
      "🚲"
    ]
  },
  {
    "unicode": "🌟",
    "name": "Glowing Star",
    "explanation": "A bright, sparkling star.",
    "usage": "Excellence, beauty, magic",
    "example": "“You’re a star 🌟”; “Magic night 🌟”",
    "category": "Background",
    "related": [
      "✡️",
      "🌈",
      " Gemini",
      "🕚",
      "◀️",
      "🚺",
      "🏧",
      "📊"
    ]
  },
  {
    "unicode": "🌠",
    "name": "Shooting Star",
    "explanation": "A falling star in the sky.",
    "usage": "Wishes, luck, rare moments",
    "example": "“Make a wish 🌠”; “Caught a falling star 🌠”",
    "category": "Symbols",
    "related": [
      "⛔",
      "🪬",
      "➡️",
      "☑️",
      "❎",
      "↖️",
      "♓",
      "✡️"
    ]
  },
  {
    "unicode": "🌌",
    "name": "Milky Way",
    "explanation": "The galaxy in the night sky.",
    "usage": "Space, infinite beauty, night",
    "example": "“Stunning galaxy 🌌”; “Infinite space 🌌”",
    "category": "Travel",
    "related": [
      "🗺️",
      "🚲",
      "🏤",
      "⛅",
      "🏞️",
      "🌩️",
      "🚗",
      "🛼"
    ]
  },
  {
    "unicode": "☁️",
    "name": "Cloud",
    "explanation": "A simple white cloud.",
    "usage": "Weather, sky, feeling 'cloudy'",
    "example": "“Overcast today ☁️”; “Sky watching ☁️”",
    "category": "Travel",
    "related": [
      "🏢",
      "🛹",
      "🚟",
      "🌚",
      "🌞",
      "🏭",
      "🚈",
      "🛺"
    ]
  },
  {
    "unicode": "⛅",
    "name": "Sun Behind Cloud",
    "explanation": "Sun partially hidden by clouds.",
    "usage": "Partly sunny weather, mild day",
    "example": "“A bit of sun ⛅”; “Nice day ⛅”",
    "category": "Travel",
    "related": [
      "🛸",
      "🏛️",
      "🏩",
      "🌤️",
      "🌬️",
      "🛹",
      "🌫️",
      "🚦"
    ]
  },
  {
    "unicode": "⛈️",
    "name": "Cloud with Lightning and Rain",
    "explanation": "Stormy weather with both rain and bolts.",
    "usage": "Severe weather, rain, fear",
    "example": "“Heavy storm ⛈️”; “Scary night ⛈️”",
    "category": "Travel",
    "related": [
      "🏞️",
      "🌨️",
      "🏝️",
      "🚉",
      "🌬️",
      "🪐",
      "🚏",
      "🚌"
    ]
  },
  {
    "unicode": "🌤️",
    "name": "Sun Behind Small Cloud",
    "explanation": "Mostly sunny weather.",
    "usage": "Good weather, outdoor plans",
    "example": "“Perfect day 🌤️”; “Enjoying the sun 🌤️”",
    "category": "Travel",
    "related": [
      "🚒",
      "🏢",
      "🏡",
      "🛣️",
      "🚔",
      "🏩",
      "🌥️",
      "⛺"
    ]
  },
  {
    "unicode": "🌥️",
    "name": "Sun Behind Large Cloud",
    "explanation": "Mostly cloudy weather.",
    "usage": "Dark sky, potentially rain",
    "example": "“Cloudy afternoon 🌥️”; “Stay inside 🌥️”",
    "category": "Travel",
    "related": [
      "⛴️",
      "🚛",
      "🛵",
      "🌦️",
      "🏩",
      "🌓",
      "🌨️",
      "🏖️"
    ]
  },
  {
    "unicode": "🌦️",
    "name": "Sun Behind Rain Cloud",
    "explanation": "Rain while the sun is out.",
    "usage": "Sunshowers, rainbows, odd weather",
    "example": "“Sunshower! 🌦️”; “Magical rain 🌦️”",
    "category": "Travel",
    "related": [
      "🚟",
      "🏩",
      "🏔️",
      "🏬",
      "🚗",
      "🌋",
      "🛼",
      "🏨"
    ]
  },
  {
    "unicode": "🌧️",
    "name": "Cloud with Rain",
    "explanation": "Consistent rainy weather.",
    "usage": "Rainy days, sad vibes, plants growing",
    "example": "“Rainy morning 🌧️”; “Bring an umbrella 🌧️”",
    "category": "Travel",
    "related": [
      "🚏",
      "🏚️",
      "🛺",
      "🏬",
      "🗺️",
      "🚀",
      "🌊",
      "🌓"
    ]
  },
  {
    "unicode": "🌨️",
    "name": "Cloud with Snow",
    "explanation": "Snowy weather conditions.",
    "usage": "Winter, cold, snow fun",
    "example": "“It’s snowing! 🌨️”; “Winter wonderland 🌨️”",
    "category": "Travel",
    "related": [
      "🏪",
      "🚘",
      "🌪️",
      "🚦",
      "🛬",
      "🏚️",
      "🚑",
      "🛹"
    ]
  },
  {
    "unicode": "🌩️",
    "name": "Cloud with Lightning",
    "explanation": "Thunderstorm without visible rain.",
    "usage": "Power, danger, storm alert",
    "example": "“Lightning strike 🌩️”; “Powerful storm 🌩️”",
    "category": "Travel",
    "related": [
      "🏗️",
      "🚁",
      "⚓",
      "🚏",
      "🛺",
      "🌦️",
      "🚍",
      "🚌"
    ]
  },
  {
    "unicode": "🌪️",
    "name": "Tornado",
    "explanation": "A powerful swirling tornado.",
    "usage": "Destruction, danger, high wind",
    "example": "“Tornado warning 🌪️”; “High winds 🌪️”",
    "category": "Travel",
    "related": [
      "🌍",
      "🚉",
      "🌚",
      "🚤",
      "🛸",
      "🌥️",
      "🏦",
      "🛣️"
    ]
  },
  {
    "unicode": "🌫️",
    "name": "Fog",
    "explanation": "Low lying clouds or mist.",
    "usage": "Low visibility, mystery, cold morning",
    "example": "“Foggy drive 🌫️”; “Mysterious vibes 🌫️”",
    "category": "Travel",
    "related": [
      "🌬️",
      "🚡",
      "🛸",
      "🏠",
      "🚍",
      "🚌",
      "🛶",
      "🚚"
    ]
  },
  {
    "unicode": "🌬️",
    "name": "Wind Face",
    "explanation": "Personified wind blowing.",
    "usage": "Breezy day, cold wind, travel",
    "example": "“Breezy out there 🌬️”; “Winter wind 🌬️”",
    "category": "Travel",
    "related": [
      "🏥",
      "🚛",
      "🏣",
      "🏕️",
      "🚡",
      "🌕",
      "🛩️",
      "🚎"
    ]
  },
  {
    "unicode": "🔥",
    "name": "Fire",
    "explanation": "Hot burning flame.",
    "usage": "Heat, passion, 'lit', danger",
    "example": "“On fire! 🔥”; “Stay warm 🔥”",
    "category": "Background",
    "related": [
      "📊",
      "🌟",
      "♐",
      "➡️",
      "🔵",
      "3️⃣",
      "↗️",
      "🟨"
    ]
  },
  {
    "unicode": "💧",
    "name": "Droplet",
    "explanation": "Single drop of water.",
    "usage": "Water, sweat, thirst",
    "example": "“Stay hydrated 💧”; “A drop of rain 💧”",
    "category": "Symbols",
    "related": [
      "📇",
      "4️⃣",
      "☦️",
      "🕚",
      "🚼",
      "⚡",
      "🔚",
      "⚫"
    ]
  },
  {
    "unicode": "🌊",
    "name": "Water Wave",
    "explanation": "Powerful ocean wave.",
    "usage": "Ocean, surfing, nature's power",
    "example": "“Catch a wave 🌊”; “Powerful sea 🌊”",
    "category": "Travel",
    "related": [
      "🏨",
      "🌦️",
      "🌫️",
      "🏔️",
      "⛈️",
      "🏬",
      "⛅",
      "🌪️"
    ]
  },
  {
    "unicode": "🧀",
    "name": "Cheese Wedge",
    "explanation": "Triangle slice of cheese.",
    "usage": "Snacks, topping, pizza",
    "example": "“Cheese lover 🧀”; “Add extra cheese 🧀”",
    "category": "Food",
    "related": [
      "🍳",
      "🍐",
      "🥑",
      "🥧",
      "🍍",
      "🍣",
      "🥣",
      "🍜"
    ]
  },
  {
    "unicode": "🦝",
    "name": "Raccoon",
    "explanation": "Masked nocturnal mammal.",
    "usage": "Trash pandas, mischief, night",
    "example": "“Sneaky raccoon 🦝”; “Trash panda 🦝”",
    "category": "Animals",
    "related": [
      "🦑",
      "🦫",
      "🐗",
      "🐇",
      "🐌",
      "🌾",
      "🪵",
      "🦀"
    ]
  },
  {
    "unicode": "🦙",
    "name": "Llama",
    "explanation": "Fluffy Andean pack animal.",
    "usage": "Cute, fluff, mountain life",
    "example": "“Fluffy llama 🦙”; “No drama llama 🦙”",
    "category": "Animals",
    "related": [
      "🦬",
      "🕊️",
      "🦧",
      "🐵",
      "🐯",
      "🐡",
      "🐨",
      "🦅"
    ]
  },
  {
    "unicode": "🦣",
    "name": "Mammoth",
    "explanation": "Extinct prehistoric elephant.",
    "usage": "History, ice age, ancient",
    "example": "“Ice age giant 🦣”; “Prehistoric 🦣”",
    "category": "Animals",
    "related": [
      "🐢",
      "🪸",
      "🐦",
      "🐮",
      "🐙",
      "🐚",
      "🦥",
      "🦡"
    ]
  },
  {
    "unicode": "🦫",
    "name": "Beaver",
    "explanation": "Dam-building rodent.",
    "usage": "Hard work, building, Canada",
    "example": "“Busy beaver 🦫”; “Building 🦫”",
    "category": "Animals",
    "related": [
      "🐵",
      "🌺",
      "🐔",
      "🍂",
      "🍀",
      "🐷",
      "🐄",
      "🕷️"
    ]
  },
  {
    "unicode": "🦮",
    "name": "Guide Dog",
    "explanation": "Service dog for the blind.",
    "usage": "Help, loyalty, accessibility",
    "example": "“Working hard 🦮”; “Good dog 🦮”",
    "category": "Animals",
    "related": [
      "🦑",
      "🐒",
      "🐅",
      "🕷️",
      "🐢",
      "🐽",
      "🐓",
      "🐝"
    ]
  },
  {
    "unicode": "🐕",
    "name": "Dog",
    "explanation": "Classic pet dog.",
    "usage": "Loyalty, pets, family member",
    "example": "“Mans best friend 🐕”; “Love my dog 🐕”",
    "category": "Animals",
    "related": [
      "🦮",
      "🦨",
      "🦈",
      "🦙",
      "🦅",
      "🦩",
      "🦭",
      "🦣"
    ]
  },
  {
    "unicode": "🐈",
    "name": "Cat",
    "explanation": "Independent house pet.",
    "usage": "Pets, humor, mystery",
    "example": "“Meow! 🐈”; “Cat lover 🐈”",
    "category": "Animals",
    "related": [
      "🌷",
      "🐭",
      "🐓",
      "🐸",
      "🐄",
      "🦉",
      "🦒",
      "🦌"
    ]
  },
  {
    "unicode": "🦌",
    "name": "Deer",
    "explanation": "Graceful forest animal.",
    "usage": "Nature, woods, gentleness",
    "example": "“Forest deer 🦌”; “Gentle soul 🦌”",
    "category": "Animals",
    "related": [
      "🐸",
      "🐴",
      "🐵",
      "🦥",
      "🦗",
      "🐱",
      "🦡",
      "🐈"
    ]
  },
  {
    "unicode": "🐂",
    "name": "Ox",
    "explanation": "Strong working bull.",
    "usage": "Strength, lunar zodiac, hard work",
    "example": "“Strong as an ox 🐂”; “Hard worker 🐂”",
    "category": "Animals",
    "related": [
      "🍁",
      "🦀",
      "🐪",
      "🕸️",
      "🐜",
      "🐤",
      "🐙",
      "💐"
    ]
  },
  {
    "unicode": "🐃",
    "name": "Water Buffalo",
    "explanation": "Large horned cattle in water.",
    "usage": "Farming, nature, strength",
    "example": "“Water buffalo 🐃”; “Wild life 🐃”",
    "category": "Animals",
    "related": [
      "🌻",
      "🐺",
      "🐘",
      "🐛",
      "🍃",
      "🐌",
      "🐴",
      "🌸"
    ]
  },
  {
    "unicode": "🐄",
    "name": "Cow",
    "explanation": "Classic farm dairy animal.",
    "usage": "Farming, milk, peaceful fields",
    "example": "“Moo! 🐄”; “On the farm 🐄”",
    "category": "Animals",
    "related": [
      "🐊",
      "🍄",
      "🐞",
      "🐽",
      "🦨",
      "🐹",
      "🐷",
      "🕷️"
    ]
  },
  {
    "unicode": "🐖",
    "name": "Pig",
    "explanation": "Friendly farm animal.",
    "usage": "Farming, food, cute pink animal",
    "example": "“Oink! 🐖”; “Farm life 🐖”",
    "category": "Animals",
    "related": [
      "🦅",
      "🐐",
      "🐫",
      "🐺",
      "🐧",
      "🦂",
      "🦃",
      "🐱"
    ]
  },
  {
    "unicode": "🐏",
    "name": "Ram",
    "explanation": "Male sheep with curved horns.",
    "usage": "Strength, determination, zodiac",
    "example": "“Head on 🐏”; “Strong ram 🐏”",
    "category": "Animals",
    "related": [
      "🐐",
      "🕊️",
      "🦒",
      "🐋",
      "🐠",
      "🌾",
      "🦍",
      "💐"
    ]
  },
  {
    "unicode": "🐑",
    "name": "Sheep",
    "explanation": "Fluffy white farm animal.",
    "usage": "Fluff, sleep, knitting",
    "example": "“Baa! 🐑”; “Soft wool 🐑”",
    "category": "Animals",
    "related": [
      "🍄",
      "🌵",
      "🦥",
      "🦬",
      "💐",
      "🐤",
      "🦘",
      "🌾"
    ]
  },
  {
    "unicode": "🐐",
    "name": "Goat",
    "explanation": "Sure-footed mountain animal.",
    "usage": "G.O.A.T., hiking, survival",
    "example": "“Greatest of all time 🐐”; “Mountain climber 🐐”",
    "category": "Animals",
    "related": [
      "🦘",
      "🦆",
      "🐢",
      "🍃",
      "🐨",
      "🌹",
      "🪸",
      "🦥"
    ]
  },
  {
    "unicode": "🎺",
    "name": "Trumpet",
    "explanation": "High pitch brass instrument.",
    "usage": "Bands, alerts, celebration",
    "example": "“Trumpet blast 🎺”; “Join the parade 🎺”",
    "category": "Activities",
    "related": [
      "🎗️",
      "🎣",
      "🏌️",
      "🥅",
      "🤿",
      "🎼",
      "🚵",
      "🏵️"
    ]
  },
  {
    "unicode": "🎭",
    "name": "Performing Arts",
    "explanation": "Comedy and tragedy masks.",
    "usage": "Theater, drama, acting",
    "example": "“Show time 🎭”; “Thespian life 🎭”",
    "category": "Activities",
    "related": [
      "🏹",
      "🏓",
      "⚽",
      "🏇",
      "🥈",
      "⚾",
      "🤽",
      "🎹"
    ]
  },
  {
    "unicode": "♈",
    "name": "Aries",
    "explanation": "The Ram zodiac sign.",
    "usage": "Horoscopes, personality, astrology",
    "example": "“Proud Aries ♈”; “Zodiac vibes ♈”",
    "category": "Symbols",
    "related": [
      "💧",
      "⬆️",
      "🚫",
      "🔛",
      "🔕",
      "✝️",
      "♉",
      "🕝"
    ]
  },
  {
    "unicode": "♉",
    "name": "Taurus",
    "explanation": "The Bull zodiac sign.",
    "usage": "Reliability, nature, astrology",
    "example": "“Taurus energy ♉”; “Stable and strong ♉”",
    "category": "Symbols",
    "related": [
      "🔜",
      "➡️",
      "☣️",
      "🟢",
      "⛔",
      "🚺",
      "✔️",
      "⏹️"
    ]
  },
  {
    "unicode": " Gemini",
    "name": "Gemini",
    "explanation": "The Twins zodiac sign.",
    "usage": "Dual nature, social, astrology",
    "example": "“Twin power ♊”; “Gemini season ♊”",
    "category": "Symbols",
    "related": [
      "🔜",
      "⏸️",
      "♐",
      "⭕",
      "🟩",
      "♻️",
      "🛑",
      "🕘"
    ]
  },
  {
    "unicode": "♋",
    "name": "Cancer",
    "explanation": "The Crab zodiac sign.",
    "usage": "Emotional, loyal, astrology",
    "example": "“Cancer moon ♋”; “Protective ♋”",
    "category": "Symbols",
    "related": [
      "🌠",
      "🕞",
      "🟦",
      "✝️",
      "🕎",
      "🔈",
      "🟩",
      "📈"
    ]
  },
  {
    "unicode": "♌",
    "name": "Leo",
    "explanation": "The Lion zodiac sign.",
    "usage": "Courage, pride, astrology",
    "example": "“King Leo ♌”; “Be confident ♌”",
    "category": "Symbols",
    "related": [
      "🎌",
      "🚻",
      "🕎",
      "🟫",
      "📅",
      "🔲",
      "🔵",
      "🏴"
    ]
  },
  {
    "unicode": "♍",
    "name": "Virgo",
    "explanation": "The Maiden zodiac sign.",
    "usage": "Detail, organized, astrology",
    "example": "“Virgo life ♍”; “Analytical ♍”",
    "category": "Symbols",
    "related": [
      "⬆️",
      "🧿",
      "6️⃣",
      "🔈",
      "❎",
      "🗃️",
      "🏴",
      "🟧"
    ]
  },
  {
    "unicode": "♎",
    "name": "Libra",
    "explanation": "The Scales zodiac sign.",
    "usage": "Balance, beauty, astrology",
    "example": "“Find balance ♎”; “Libra vibes ♎”",
    "category": "Symbols",
    "related": [
      "🏧",
      "📈",
      "🕎",
      "⚪",
      "🔊",
      "🚩",
      "🕣",
      "◀️"
    ]
  },
  {
    "unicode": "♏",
    "name": "Scorpio",
    "explanation": "The Scorpion zodiac sign.",
    "usage": "Intensity, mystery, astrology",
    "example": "“Scorpio rising ♏”; “Mysterious ♏”",
    "category": "Symbols",
    "related": [
      "📯",
      "♨️",
      "❎",
      "🚻",
      "⏫",
      "🎌",
      "🧿",
      "🔚"
    ]
  },
  {
    "unicode": "♐",
    "name": "Sagittarius",
    "explanation": "The Archer zodiac sign.",
    "usage": "Travel, growth, astrology",
    "example": "“Adventure seeker ♐”; “Sagittarius sun ♐”",
    "category": "Symbols",
    "related": [
      "3️⃣",
      "♌",
      "📯",
      "📉",
      "⚕️",
      "🔊",
      "🔕",
      "🟪"
    ]
  },
  {
    "unicode": "♑",
    "name": "Capricorn",
    "explanation": "The Goat zodiac sign.",
    "usage": "Discipline, success, astrology",
    "example": "“Working hard ♑”; “Capricorn life ♑”",
    "category": "Symbols",
    "related": [
      "♎",
      "0️⃣",
      "🕖",
      "🔊",
      "🟢",
      "⚕️",
      "⚡",
      "🔥"
    ]
  },
  {
    "unicode": "♒",
    "name": "Aquarius",
    "explanation": "The Water Bearer zodiac sign.",
    "usage": "Innovation, social causes, astrology",
    "example": "“Modern Aquarius ♒”; “Creative ♒”",
    "category": "Symbols",
    "related": [
      "⬛",
      "🟢",
      "♉",
      "🗃️",
      "🌀",
      "⬆️",
      "♈",
      "🕞"
    ]
  },
  {
    "unicode": "♓",
    "name": "Pisces",
    "explanation": "The Fish zodiac sign.",
    "usage": "Dreams, empathy, astrology",
    "example": "“Pisces dreams ♓”; “Feeling deep ♓”",
    "category": "Symbols",
    "related": [
      "🚺",
      "↘️",
      "➡️",
      "5️⃣",
      "🔳",
      "📊",
      "♎",
      "☣️"
    ]
  },
  {
    "unicode": "⚕️",
    "name": "Medical Symbol",
    "explanation": "Rod of Asclepius.",
    "usage": "Doctor, health, hospital",
    "example": "“Health check ⚕️”; “Medical aid ⚕️”",
    "category": "Symbols",
    "related": [
      "⬛",
      "♨️",
      "⏸️",
      "🚫",
      "🕐",
      "🔙",
      "🕢",
      "🗃️"
    ]
  },
  {
    "unicode": "♻️",
    "name": "Recycling Symbol",
    "explanation": "Three green arrows in a cycle.",
    "usage": "Environment, reuse, future",
    "example": "“Go green ♻️”; “Recycle today ♻️”",
    "category": "Symbols",
    "related": [
      "3️⃣",
      "♍",
      "🕉️",
      "🕘",
      "🚼",
      "🟥",
      "↗️",
      "🕗"
    ]
  },
  {
    "unicode": "⚜️",
    "name": "Fleur-de-lis",
    "explanation": "Stylized floral symbol.",
    "usage": "Heraldry, scout, French history",
    "example": "“Classic decor ⚜️”; “History ⚜️”",
    "category": "Symbols",
    "related": [
      "🕘",
      "🕦",
      "🔜",
      "♌",
      "⏪",
      "🔊",
      "🔯",
      "🕚"
    ]
  },
  {
    "unicode": "🔱",
    "name": "Trident Emblem",
    "explanation": "The three-pronged spear.",
    "usage": "Power, sea god, authority",
    "example": "“Lord of the sea 🔱”; “Powerful symbol 🔱”",
    "category": "Symbols",
    "related": [
      "✡️",
      "🏴",
      "🚮",
      "☣️",
      "📅",
      "🕢",
      "3️⃣",
      "⏪"
    ]
  },
  {
    "unicode": "📛",
    "name": "Name Badge",
    "explanation": "Red bordered name tag.",
    "usage": "Introductions, meetings, identity",
    "example": "“Hello, I am... 📛”; “Badge for the event 📛”",
    "category": "Symbols",
    "related": [
      "💧",
      "7️⃣",
      "⏸️",
      "✔️",
      "🏴",
      "🔜",
      "🕐",
      "♓"
    ]
  },
  {
    "unicode": "⭕",
    "name": "Hollow Red Circle",
    "explanation": "Large red circle.",
    "usage": "Correctness, focus, Japanese school grade",
    "example": "“Perfect score ⭕”; “Focus here ⭕”",
    "category": "Symbols",
    "related": [
      "🏳️",
      "✝️",
      "⛔",
      "📯",
      "🕐",
      "📆",
      "⬜",
      "7️⃣"
    ]
  },
  {
    "unicode": "✅",
    "name": "Check Mark Button",
    "explanation": "White check in a green box.",
    "usage": "Done, correct, success",
    "example": "“Task completed ✅”; “Approved ✅”",
    "category": "Symbols",
    "related": [
      "🕛",
      "⭕",
      "🔝",
      "▶️",
      "⏪",
      "⬛",
      "⏺️",
      "2️⃣"
    ]
  },
  {
    "unicode": "☑️",
    "name": "Check Box with Check",
    "explanation": "Simple checkbox check.",
    "usage": "Voting, lists, confirmation",
    "example": "“Choice made ☑️”; “Confirmed ☑️”",
    "category": "Symbols",
    "related": [
      "♈",
      "🟪",
      "↗️",
      "🗃️",
      "☪️",
      "🔱",
      "📛",
      "🚺"
    ]
  },
  {
    "unicode": "✔️",
    "name": "Check Mark",
    "explanation": "Simple black check mark.",
    "usage": "Success, correct, validated",
    "example": "“Verified ✔️”; “Looks good ✔️”",
    "category": "Symbols",
    "related": [
      "⚕️",
      "🏧",
      "⛔",
      "🪬",
      "💎",
      "✝️",
      "🕧",
      "♏"
    ]
  },
  {
    "unicode": "❌",
    "name": "Cross Mark",
    "explanation": "Large red X.",
    "usage": "Wrong, cancel, stop",
    "example": "“Error detected ❌”; “Order cancelled ❌”",
    "category": "Symbols",
    "related": [
      "⏹️",
      "🕤",
      "4️⃣",
      "☦️",
      "↖️",
      "🕞",
      "↙️",
      "⏸️"
    ]
  },
  {
    "unicode": "❎",
    "name": "Cross Mark Button",
    "explanation": "White cross in a green/gray box.",
    "usage": "Delete, close, wrong",
    "example": "“Close window ❎”; “Remove ❎”",
    "category": "Symbols",
    "related": [
      "⚫",
      "📊",
      "❌",
      "⬇️",
      "↙️",
      "🚯",
      "⤵️",
      "⏫"
    ]
  },
  {
    "unicode": "🚻",
    "name": "Restroom",
    "explanation": "Male and female figures on a sign.",
    "usage": "Lavatory, public service, location",
    "example": "“Restroom nearby 🚻”; “Public sign 🚻”",
    "category": "Symbols",
    "related": [
      "☣️",
      "⚡",
      "🚫",
      "🕚",
      "🔵",
      "📅",
      "🏴",
      "1️⃣"
    ]
  },
  {
    "unicode": "🚺",
    "name": "Women's Room",
    "explanation": "Female figure sign.",
    "usage": "Location, service, female",
    "example": "“Powder room 🚺”; “Ladies only 🚺”",
    "category": "Symbols",
    "related": [
      "🕖",
      "↗️",
      "🕞",
      "🕠",
      "🔔",
      "⏪",
      "🟨",
      "💎"
    ]
  },
  {
    "unicode": "🚹",
    "name": "Men's Room",
    "explanation": "Male figure sign.",
    "usage": "Location, service, male",
    "example": "“Gents room 🚹”; “Men only 🚹”",
    "category": "Symbols",
    "related": [
      "💎",
      "🏳️",
      "⬜",
      "1️⃣",
      "🔳",
      "🌈",
      "⏪",
      "🔛"
    ]
  },
  {
    "unicode": "♿",
    "name": "Wheelchair Symbol",
    "explanation": "Standard accessibility sign.",
    "usage": "Access, help, inclusion",
    "example": "“Accessible ramp ♿”; “Inclusive ♿”",
    "category": "Symbols",
    "related": [
      "↖️",
      "📉",
      "❌",
      "🕙",
      "☦️",
      "🕛",
      "♨️",
      "♒"
    ]
  },
  {
    "unicode": "🚭",
    "name": "No Smoking",
    "explanation": "Cigarette with a red slash.",
    "usage": "Public rules, health, air quality",
    "example": "“Smoke free zone 🚭”; “No smoking please 🚭”",
    "category": "Symbols",
    "related": [
      "↖️",
      "4️⃣",
      "🔱",
      "✔️",
      "⬅️",
      "🚯",
      "📇",
      "⏪"
    ]
  },
  {
    "unicode": "🚯",
    "name": "No Littering",
    "explanation": "Person throwing trash with red slash.",
    "usage": "Public property, environment, rules",
    "example": "“Keep it clean 🚯”; “Don’t litter 🚯”",
    "category": "Symbols",
    "related": [
      "🕎",
      "↙️",
      "🔔",
      "📋",
      "🕙",
      "5️⃣",
      "🔴",
      "🕣"
    ]
  },
  {
    "unicode": "🫰",
    "name": "Hand with Index Finger and Thumb Crossed",
    "explanation": "The 'finger heart' popular in K-pop.",
    "usage": "Love, appreciation, K-pop vibes",
    "example": "“Love ya 🫰”; “Finger heart 🫰”",
    "category": "Emotions",
    "related": [
      "👫",
      "👹",
      "🤮",
      "🤡",
      "🖐️",
      "🏃♂️",
      "✍️",
      "🧑‍🏫"
    ]
  },
  {
    "unicode": "🤳",
    "name": "Selfie",
    "explanation": "Hand holding a phone.",
    "usage": "Taking photos, social media, update",
    "example": "“Selfie Sunday 🤳”; “New look 🤳”",
    "category": "Emotions",
    "related": [
      "😆",
      "😴",
      "🤣",
      "🧑‍🎓",
      "👲",
      "🤛",
      "👨❤️👨",
      "🤐"
    ]
  },
  {
    "unicode": "💅",
    "name": "Nail Polish",
    "explanation": "Hand being painted.",
    "usage": "Self care, fashion, feeling fancy",
    "example": "“Nail day 💅”; “Feeling pretty 💅”",
    "category": "Emotions",
    "related": [
      "🤡",
      "😙",
      "❤️‍🩹",
      "🧑⚕️",
      "😶",
      "🧑⚖️",
      "🤤",
      "👨"
    ]
  },
  {
    "unicode": "❤️‍🩹",
    "name": "Mending Heart",
    "explanation": "Heart with a bandage.",
    "usage": "Healing, recovery, staying strong",
    "example": "“Getting better ❤️‍🩹”; “Stay strong ❤️‍🩹”",
    "category": "Emotions",
    "related": [
      "🦶",
      "👐",
      "👿",
      "🩶",
      "💙",
      "👇",
      "🏃♂️",
      "🥸"
    ]
  },
  {
    "unicode": "❤️‍🔥",
    "name": "Heart on Fire",
    "explanation": "Burning heart.",
    "usage": "Passion, intense love, burning desire",
    "example": "“Burning love ❤️‍🔥”; “Passion tonight ❤️‍🔥”",
    "category": "Emotions",
    "related": [
      "🏃",
      "👦",
      "😡",
      "👮",
      "😎",
      "🤘",
      "🧑‍🌾",
      "👱"
    ]
  },
  {
    "unicode": "🩷",
    "name": "Pink Heart",
    "explanation": "Modern flat pink heart.",
    "usage": "Love, sweetness, friendship",
    "example": "“Best friend 🩷”; “Pretty pink 🩷”",
    "category": "Emotions",
    "related": [
      "🫶",
      "👋",
      "☝️",
      "😨",
      "😻",
      "🧡",
      "😚",
      "🤓"
    ]
  },
  {
    "unicode": "🧡",
    "name": "Orange Heart",
    "explanation": "Standard orange heart.",
    "usage": "Care, friendship, warm vibes",
    "example": "“Warm hugs 🧡”; “Good friend 🧡”",
    "category": "Emotions",
    "related": [
      "😃",
      "😼",
      "😬",
      "🤧",
      "🤘",
      "🤪",
      "💙",
      "👷"
    ]
  },
  {
    "unicode": "💛",
    "name": "Yellow Heart",
    "explanation": "Standard yellow heart.",
    "usage": "Happiness, friendship, joy",
    "example": "“Always happy 💛”; “Sunny day 💛”",
    "category": "Emotions",
    "related": [
      "🥱",
      "🤭",
      "😝",
      "😜",
      "👩",
      "👍",
      "🧑⚕️",
      "😋"
    ]
  },
  {
    "unicode": "💚",
    "name": "Green Heart",
    "explanation": "Standard green heart.",
    "usage": "Nature, health, organic love",
    "example": "“Stay natural 💚”; “Healthy vibes 💚”",
    "category": "Emotions",
    "related": [
      "😻",
      "👾",
      "🤖",
      "🧑🔧",
      "🤣",
      "🏃♀️",
      "👺",
      "🤳"
    ]
  },
  {
    "unicode": "💙",
    "name": "Blue Heart",
    "explanation": "Standard blue heart.",
    "usage": "Calm, trust, ocean love",
    "example": "“Trust me 💙”; “Blue sky 💙”",
    "category": "Emotions",
    "related": [
      "🙄",
      "🤓",
      "😌",
      "🤧",
      "😡",
      "😎",
      "🤮",
      "😃"
    ]
  },
  {
    "unicode": "💜",
    "name": "Purple Heart",
    "explanation": "Standard purple heart.",
    "usage": "Luxury, compassion, royalty",
    "example": "“You’re royalty 💜”; “Compassion 💜”",
    "category": "Emotions",
    "related": [
      "😷",
      "🧑🔬",
      "😋",
      "🧑🚀",
      "🖤",
      "😃",
      "🫱",
      "🦶"
    ]
  },
  {
    "unicode": "🖤",
    "name": "Black Heart",
    "explanation": "Standard black heart.",
    "usage": "Dark aesthetic, shadow, deep love",
    "example": "“Void 🖤”; “Black style 🖤”",
    "category": "Emotions",
    "related": [
      "😽",
      "💏",
      "😑",
      "🤕",
      "☠️",
      "👬",
      "🏃♂️",
      "👌"
    ]
  },
  {
    "unicode": "🩶",
    "name": "Grey Heart",
    "explanation": "Modern grey heart.",
    "usage": "Neutrality, balance, calm",
    "example": "“Stay neutral 🩶”; “Calm 🩶”",
    "category": "Emotions",
    "related": [
      "🧑🤝🧑",
      "😺",
      "🫰",
      "😔",
      "💅",
      "🏃",
      "👻",
      "😌"
    ]
  },
  {
    "unicode": "🤍",
    "name": "White Heart",
    "explanation": "Standard white heart.",
    "usage": "Pure love, peace, clarity",
    "example": "“Pure bliss 🤍”; “Peaceful 🤍”",
    "category": "Emotions",
    "related": [
      "👉",
      "👩❤️👨",
      "👾",
      "😸",
      "🫣",
      "🤯",
      "🤤",
      "😢"
    ]
  },
  {
    "unicode": "🤎",
    "name": "Brown Heart",
    "explanation": "Standard brown heart.",
    "usage": "Comfort, nature, earthy",
    "example": "“Chocolate love 🤎”; “Earthy vibes 🤎”",
    "category": "Emotions",
    "related": [
      "😑",
      "🤠",
      "🦾",
      "🧑‍🏫",
      "👱",
      "💙",
      "🧑‍🚒",
      "👎"
    ]
  },
  {
    "unicode": "🛌",
    "name": "Person in Bed",
    "explanation": "Sleeping setup.",
    "usage": "Sleep, tired, home",
    "example": "“Bedtime 🛌”; “Finally sleeping 🛌”",
    "category": "Objects",
    "related": [
      "⛩️",
      "🗂️",
      "🚴♀️",
      "🔧",
      "💊",
      "🪓",
      "🚵♂️",
      "🎒"
    ]
  },
  {
    "unicode": "🚿",
    "name": "Shower",
    "explanation": "Running shower head.",
    "usage": "Cleanliness, routine, morning",
    "example": "“Morning shower 🚿”; “Clean up 🚿”",
    "category": "Objects",
    "related": [
      "🏋️♂️",
      "🖱️",
      "🪚",
      "📱",
      "🕌",
      "🧥",
      "🪆",
      "🪣"
    ]
  },
  {
    "unicode": "🛀",
    "name": "Person Taking Bath",
    "explanation": "Tub with bubbles.",
    "usage": "Self care, relaxation, bath",
    "example": "“Bubble bath 🛀”; “Relax 🛀”",
    "category": "Objects",
    "related": [
      "🕳️",
      "🔨",
      "🧢",
      "📻",
      "💻",
      "🗝️",
      "🏋️♀️",
      "🗞️"
    ]
  },
  {
    "unicode": "🚽",
    "name": "Toilet",
    "explanation": "Standard bathroom toilet.",
    "usage": "Service, home, quick break",
    "example": "“Need the toilet 🚽”; “Bathroom break 🚽”",
    "category": "Objects",
    "related": [
      "⏰",
      "🧽",
      "🗝️",
      "🚪",
      "📑",
      "📗",
      "🚿",
      "🏄♂️"
    ]
  },
  {
    "unicode": "🧴",
    "name": "Lotion Bottle",
    "explanation": "Pump bottle of lotion.",
    "usage": "Self care, skin, beauty",
    "example": "“Skin care 🧴”; “Stay soft 🧴”",
    "category": "Objects",
    "related": [
      "🕰️",
      "🦯",
      "👘",
      "📺",
      "🪀",
      "💻",
      "🪑",
      "🤺"
    ]
  },
  {
    "unicode": "🧹",
    "name": "Broom",
    "explanation": "Cleaning broom.",
    "usage": "Cleaning, chores, witches",
    "example": "“Sweep up 🧹”; “Chore day 🧹”",
    "category": "Objects",
    "related": [
      "🏊♀️",
      "🚵♀️",
      "🖍️",
      "🧾",
      "🛁",
      "📌",
      "🏊♂️",
      "🧯"
    ]
  },
  {
    "unicode": "🧺",
    "name": "Basket",
    "explanation": "Woven basket for laundry or storage.",
    "usage": "Laundry, storage, picnic",
    "example": "“Laundry day 🧺”; “Storage bins 🧺”",
    "category": "Objects",
    "related": [
      "🧱",
      "🏄",
      "🗞️",
      "🤽♂️",
      "🤽♀️",
      "🧫",
      "🧹",
      "📷"
    ]
  },
  {
    "unicode": "🧻",
    "name": "Roll of Paper",
    "explanation": "Toilet paper or paper towels.",
    "usage": "Household, cleaning, panic buying",
    "example": "“Grab extra paper 🧻”; “Household list 🧻”",
    "category": "Objects",
    "related": [
      "🧳",
      "🧣",
      "🔌",
      "⌛",
      "👜",
      "🪆",
      "⛪",
      "🎛️"
    ]
  },
  {
    "unicode": "🧼",
    "name": "Soap",
    "explanation": "Bar of soap with bubbles.",
    "usage": "Cleanliness, hand washing, smell good",
    "example": "“Wash your hands 🧼”; “Soap and water 🧼”",
    "category": "Objects",
    "related": [
      "📔",
      "👢",
      "🪅",
      "🚴♀️",
      "🩹",
      "💽",
      "🧪",
      "🛠️"
    ]
  },
  {
    "unicode": "🧽",
    "name": "Sponge",
    "explanation": "Cleaning sponge.",
    "usage": "Scrubbing, dishes, cleanliness",
    "example": "“Scrub away 🧽”; “Dish washing 🧽”",
    "category": "Objects",
    "related": [
      "⚙️",
      "👑",
      "🧢",
      "👡",
      "🔑",
      "🔌",
      "👒",
      "🕍"
    ]
  },
  {
    "unicode": "🪣",
    "name": "Bucket",
    "explanation": "Heeavy duty bucket.",
    "usage": "Cleaning, garden, beach",
    "example": "“Mop the floor 🪣”; “Sand castle 🪣”",
    "category": "Objects",
    "related": [
      "👖",
      "💸",
      "💽",
      "🎛️",
      "📘",
      "🗜️",
      "🪔",
      "📙"
    ]
  },
  {
    "unicode": "🪒",
    "name": "Razor",
    "explanation": "Personal grooming razor.",
    "usage": "Shaving, grooming, sharp",
    "example": "“Morning shave 🪒”; “New razor 🪒”",
    "category": "Objects",
    "related": [
      "📔",
      "👑",
      "🖥️",
      "🪓",
      "🛕",
      "🧲",
      "🔦",
      "🚿"
    ]
  },
  {
    "unicode": "🪥",
    "name": "Toothbrush",
    "explanation": "Dental hygiene brush.",
    "usage": "Healthy teeth, morning routine, smile",
    "example": "“Brush well 🪥”; “Dental check 🪥”",
    "category": "Objects",
    "related": [
      "🕳️",
      "🎓",
      "📸",
      "🧗♂️",
      "🧩",
      "📔",
      "🧫",
      "🪜"
    ]
  },
  {
    "unicode": "⛓️",
    "name": "Chains",
    "explanation": "Interlinking metal chains.",
    "usage": "Strength, bondage, linking",
    "example": "“Link them up ⛓️”; “Stronger together ⛓️”",
    "category": "Objects",
    "related": [
      "🧤",
      "🔧",
      "📐",
      "⛳",
      "👙",
      "🔑",
      "📒",
      "🪟"
    ]
  },
  {
    "unicode": "🪜",
    "name": "Ladder",
    "explanation": "Portable step ladder.",
    "usage": "Reaching higher, work, home repair",
    "example": "“Climb high 🪜”; “Reach the top 🪜”",
    "category": "Objects",
    "related": [
      "🦯",
      "📹",
      "🎞️",
      "👡",
      "🔦",
      "🧾",
      "🏊♂️",
      "🚴♀️"
    ]
  },
  {
    "unicode": "🚅",
    "name": "Bullet Train",
    "explanation": "High-speed shinkansen or bullet train.",
    "usage": "Fast travel, technology, commuting",
    "example": "“Tokyo to Osaka in hours 🚅”; “High speed travel 🚅”",
    "category": "Travel",
    "related": [
      "🏯",
      "🚦",
      "🌞",
      "✈️",
      "🏔️",
      "🏞️",
      "🚙",
      "🏎️"
    ]
  },
  {
    "unicode": "🚈",
    "name": "Light Rail",
    "explanation": "Modern city light rail or tram.",
    "usage": "City commute, public transport, green travel",
    "example": "“Take the light rail 🚈”; “City transit 🚈”",
    "category": "Travel",
    "related": [
      "🏎️",
      "🚖",
      "🚑",
      "taxi",
      "🌕",
      "⛈️",
      "🌦️",
      "🚤"
    ]
  },
  {
    "unicode": "🚉",
    "name": "Station",
    "explanation": "A train or subway station.",
    "usage": "Arrival, departure, hub",
    "example": "“Meeting at the station 🚉”; “Railway hub 🚉”",
    "category": "Travel",
    "related": [
      "🌋",
      "🚧",
      "🚡",
      "🚲",
      "🌏",
      "🌪️",
      "🚛",
      "🏔️"
    ]
  },
  {
    "unicode": "🚃",
    "name": "Railway Car",
    "explanation": "Single passenger or freight railway car.",
    "usage": "Trains, travel, industry",
    "example": "“Railway travel 🚃”; “Boxcar 🚃”",
    "category": "Travel",
    "related": [
      "🚤",
      "🏦",
      "🏜️",
      "🚟",
      "🚡",
      "☁️",
      "🌨️",
      "🚦"
    ]
  },
  {
    "unicode": "🚞",
    "name": "Mountain Railway",
    "explanation": "Train designed for steep mountain slopes.",
    "usage": "Scenic travel, mountains, adventure",
    "example": "“Mountain views 🚞”; “Steep climb 🚞”",
    "category": "Travel",
    "related": [
      "🏚️",
      "🏭",
      "🚋",
      "🚔",
      "🏘️",
      "🚲",
      "🏰",
      "🏞️"
    ]
  },
  {
    "unicode": "🚋",
    "name": "Tram Car",
    "explanation": "Streetcar or trolley.",
    "usage": "Vintage travel, city streets, tourism",
    "example": "“Ride the trolley 🚋”; “Historic streetcar 🚋”",
    "category": "Travel",
    "related": [
      "🚢",
      "🌝",
      "🏥",
      "🚉",
      "🏖️",
      "🌗",
      "🚃",
      "🌫️"
    ]
  },
  {
    "unicode": "🚍",
    "name": "Oncoming Bus",
    "explanation": "Front view of a bus.",
    "usage": "Bus station, commuting, arrival",
    "example": "“Bus arriving 🚍”; “Front of the bus 🚍”",
    "category": "Travel",
    "related": [
      "🛬",
      "🌞",
      "🌩️",
      "🚧",
      "🚦",
      "🏔️",
      "⛺",
      "🌦️"
    ]
  },
  {
    "unicode": "🚔",
    "name": "Oncoming Police Car",
    "explanation": "Front view of a police car with lights.",
    "usage": "Police presence, emergency, safety",
    "example": "“Patrol arriving 🚔”; “Police alert 🚔”",
    "category": "Travel",
    "related": [
      "🏟️",
      "🚲",
      "🌕",
      "🗾",
      "🌤️",
      "🗿",
      "🚘",
      "🏨"
    ]
  },
  {
    "unicode": "🚖",
    "name": "Oncoming Taxi",
    "explanation": "Front view of a yellow taxi.",
    "usage": "Hailing a cab, arrival, city life",
    "example": "“Taxi is here 🚖”; “Need a ride 🚖”",
    "category": "Travel",
    "related": [
      "🌎",
      "🚦",
      "🌬️",
      "🛫",
      "🌕",
      "🌤️",
      "🛼",
      "🛴"
    ]
  },
  {
    "unicode": "🚘",
    "name": "Oncoming Automobile",
    "explanation": "Front view of a car.",
    "usage": "Driving, traffic, arrival",
    "example": "“New car 🚘”; “Arrival 🚘”",
    "category": "Travel",
    "related": [
      "🚦",
      "🏖️",
      "🏡",
      "🚔",
      "🛸",
      "🏗️",
      "🏦",
      "🚓"
    ]
  },
  {
    "unicode": "🍄",
    "name": "Mushroom",
    "explanation": "Red-capped fungus.",
    "usage": "Forest, cooking, fantasy",
    "example": "“Magic forest 🍄”; “Cooking dinner 🍄”",
    "category": "Animals",
    "related": [
      "🐑",
      "🦔",
      "🐏",
      "🐃",
      "🌲",
      "🐯",
      "🦐",
      "🐦"
    ]
  },
  {
    "unicode": "🪵",
    "name": "Wood",
    "explanation": "Single log of wood.",
    "usage": "Firewood, building, nature",
    "example": "“Firewood ready 🪵”; “Natural building 🪵”",
    "category": "Animals",
    "related": [
      "🐆",
      "🦃",
      "🐶",
      "🐟",
      "🦡",
      "🦥",
      "🐑",
      "🐼"
    ]
  },
  {
    "unicode": "🐚",
    "name": "Spiral Shell",
    "explanation": "Sea shell from the beach.",
    "usage": "Ocean, collection, summer",
    "example": "“Beach find 🐚”; “Sea memories 🐚”",
    "category": "Animals",
    "related": [
      "🐻",
      "🕷️",
      "🐷",
      "🐄",
      "🐧",
      "🐆",
      "🦃",
      "🌹"
    ]
  },
  {
    "unicode": "🪸",
    "name": "Coral",
    "explanation": "Undersea coral reef.",
    "usage": "Ocean life, beauty, scuba diving",
    "example": "“Reef protection 🪸”; “Underwater beauty 🪸”",
    "category": "Animals",
    "related": [
      "🐯",
      "🐥",
      "🦀",
      "🍃",
      "🐸",
      "🐧",
      "🐄",
      "🐚"
    ]
  },
  {
    "unicode": "📂",
    "name": "Open File Folder",
    "explanation": "Folder for documents.",
    "usage": "Organization, work, filing",
    "example": "“Project files 📂”; “Organized 📂”",
    "category": "Objects",
    "related": [
      "📀",
      "🪗",
      "📸",
      "🪣",
      "👝",
      "🏄♂️",
      "🗼",
      "🚣♂️"
    ]
  },
  {
    "unicode": "📁",
    "name": "File Folder",
    "explanation": "Closed document folder.",
    "usage": "Storage, work, hierarchy",
    "example": "“Save the file 📁”; “Filing cabinet 📁”",
    "category": "Objects",
    "related": [
      "🪜",
      "⛪",
      "🪒",
      "🪕",
      "🔋",
      "🧳",
      "📘",
      "📱"
    ]
  },
  {
    "unicode": "📎",
    "name": "Paperclip",
    "explanation": "Classic metal paper clip.",
    "usage": "Office work, linking, attachments",
    "example": "“Clip them together 📎”; “Office supplies 📎”",
    "category": "Objects",
    "related": [
      "📝",
      "🕍",
      "🕰️",
      "🪀",
      "👙",
      "🧴",
      "⛓️",
      "🪅"
    ]
  },
  {
    "unicode": "📌",
    "name": "Pushpin",
    "explanation": "Classic red push pin.",
    "usage": "Reminders, maps, notice boards",
    "example": "“Pin it up 📌”; “Don’t forget 📌”",
    "category": "Objects",
    "related": [
      "🛠️",
      "🗞️",
      "🦯",
      "⌨️",
      "🧱",
      "🥾",
      "⌛",
      "📁"
    ]
  },
  {
    "unicode": "📍",
    "name": "Round Pushpin",
    "explanation": "Map marker pin.",
    "usage": "Locations, navigation, planning",
    "example": "“Meet me here 📍”; “Pinned location 📍”",
    "category": "Objects",
    "related": [
      "🛋️",
      "🏍️",
      "🚕",
      "🪟",
      "🪥",
      "🕍",
      "🪒",
      "📀"
    ]
  },
  {
    "unicode": "📏",
    "name": "Straight Ruler",
    "explanation": "Measuring ruler.",
    "usage": "Accuracy, school, metrics",
    "example": "“Measure twice 📏”; “School supplies 📏”",
    "category": "Objects",
    "related": [
      "🏌️♂️",
      "💡",
      "🪛",
      "⛪",
      "🧾",
      "trumpet",
      "🖊️",
      "🏊♀️"
    ]
  },
  {
    "unicode": "📐",
    "name": "Triangular Ruler",
    "explanation": "Geometry triangle ruler.",
    "usage": "Math, architecture, engineering",
    "example": "“Geometry class 📐”; “Drafting tools 📐”",
    "category": "Objects",
    "related": [
      "📹",
      "🪚",
      "🚪",
      "💡",
      "🔦",
      "📔",
      "💊",
      "💉"
    ]
  },
  {
    "unicode": "📚",
    "name": "Books",
    "explanation": "Stack of colorful books.",
    "usage": "Knowledge, library, studying",
    "example": "“Study session 📚”; “Library trip 📚”",
    "category": "Objects",
    "related": [
      "📌",
      "🧤",
      "📱",
      "🏄",
      "👚",
      "🔗",
      "🏋️♂️",
      "🚕"
    ]
  },
  {
    "unicode": "🖊️",
    "name": "Pen",
    "explanation": "Classic writing pen.",
    "usage": "Note taking, signing, work",
    "example": "“Sign here 🖊️”; “Ink flows 🖊️”",
    "category": "Objects",
    "related": [
      "🧫",
      "🖥️",
      "🪞",
      "💡",
      "🔭",
      "🧼",
      "📔",
      "👢"
    ]
  },
  {
    "unicode": "🖌️",
    "name": "Paintbrush",
    "explanation": "Artist's paintbrush.",
    "usage": "Art, creativity, DIY",
    "example": "“Paint the town 🖌️”; “Masterpiece 🖌️”",
    "category": "Objects",
    "related": [
      "💻",
      "⛳",
      "💡",
      "🥻",
      "👟",
      "⌛",
      "🏊♂️",
      "🔦"
    ]
  },
  {
    "unicode": "🖍️",
    "name": "Crayon",
    "explanation": "Wax drawing crayon.",
    "usage": "Kids art, coloring, childhood",
    "example": "“Coloring time 🖍️”; “Wax art 🖍️”",
    "category": "Objects",
    "related": [
      "🧳",
      "🖱️",
      "⛩️",
      "📑",
      "🪕",
      "🎸",
      "🏊♂️",
      "💡"
    ]
  },
  {
    "unicode": "📝",
    "name": "Memo",
    "explanation": "Handwritten note on paper.",
    "usage": "Reminders, tests, checklists",
    "example": "“Take notes 📝”; “Note to self 📝”",
    "category": "Objects",
    "related": [
      "⛩️",
      "🪕",
      "🛢️",
      "👞",
      "🧩",
      "🚣♀️",
      "📲",
      "🚕"
    ]
  },
  {
    "unicode": "🟥",
    "name": "Red Square",
    "explanation": "Solid red block.",
    "usage": "Warning, color, basic shape",
    "example": "“Red alert 🟥”; “Square shape 🟥”",
    "category": "Symbols",
    "related": [
      "🌠",
      "🔲",
      "🚫",
      "🔇",
      "🕚",
      "🔔",
      "6️⃣",
      "1️⃣"
    ]
  },
  {
    "unicode": "🟦",
    "name": "Blue Square",
    "explanation": "Solid blue block.",
    "usage": "Calm, tech, color",
    "example": "“Blue sky 🟦”; “Data block 🟦”",
    "category": "Symbols",
    "related": [
      "🚮",
      "☣️",
      "♓",
      "🔘",
      "⭕",
      "🔯",
      "📉",
      "🔲"
    ]
  },
  {
    "unicode": "🟧",
    "name": "Orange Square",
    "explanation": "Solid orange block.",
    "usage": "Vibrant, focus, color",
    "example": "“Bright orange 🟧”; “Build it up 🟧”",
    "category": "Symbols",
    "related": [
      "♒",
      "🟫",
      "🕟",
      "✡️",
      "🔵",
      "🔜",
      "♉",
      "⚠️"
    ]
  },
  {
    "unicode": "🟨",
    "name": "Yellow Square",
    "explanation": "Solid yellow block.",
    "usage": "Caution, bright, color",
    "example": "“Yellow zone 🟨”; “Sunshine square 🟨”",
    "category": "Symbols",
    "related": [
      "♑",
      "⛎",
      "♻️",
      "🏴",
      "🔕",
      "🕟",
      "☑️",
      "🕚"
    ]
  },
  {
    "unicode": "🟩",
    "name": "Green Square",
    "explanation": "Solid green block.",
    "usage": "Go, environment, success",
    "example": "“Green light 🟩”; “Organic 🟩”",
    "category": "Symbols",
    "related": [
      "🔱",
      "⚕️",
      "♋",
      "⏫",
      "⚠️",
      "🔳",
      "🕑",
      "6️⃣"
    ]
  },
  {
    "unicode": "🟪",
    "name": "Purple Square",
    "explanation": "Solid purple block.",
    "usage": "Royalty, luxury, mystery",
    "example": "“Purple haze 🟪”; “Midnight square 🟪”",
    "category": "Symbols",
    "related": [
      "♎",
      "🔕",
      "🚭",
      "🔵",
      "🌟",
      "♐",
      "⚡",
      "🕜"
    ]
  },
  {
    "unicode": "🟫",
    "name": "Brown Square",
    "explanation": "Solid brown block.",
    "usage": "Earthy, wood, neutral",
    "example": "“Earthy 🟫”; “Neutral block 🟫”",
    "category": "Symbols",
    "related": [
      "🕓",
      "6️⃣",
      "🗓️",
      "🛐",
      "🕞",
      "⏫",
      "♓",
      "🔲"
    ]
  },
  {
    "unicode": "⬛",
    "name": "Black Large Square",
    "explanation": "Large black architectural square.",
    "usage": "Void, dark aesthetic, structure",
    "example": "“Deep space ⬛”; “Noir ⬛”",
    "category": "Symbols",
    "related": [
      "🚩",
      "🕦",
      "🔟",
      "⚡",
      "☯️",
      "♑",
      "🗓️",
      "☣️"
    ]
  },
  {
    "unicode": "⬜",
    "name": "White Large Square",
    "explanation": "Large white architectural square.",
    "usage": "Clarity, space, minimalism",
    "example": "“Blank slate ⬜”; “Minimalist ⬜”",
    "category": "Symbols",
    "related": [
      "♉",
      "🕧",
      "📋",
      "🕐",
      "◀️",
      "⚪",
      "⤴️",
      "5️⃣"
    ]
  },
  {
    "unicode": "🔘",
    "name": "Radio Button",
    "explanation": "Selection circle in UI.",
    "usage": "Choice, settings, technical",
    "example": "“Make a selection 🔘”; “UI design 🔘”",
    "category": "Symbols",
    "related": [
      "🟥",
      "✝️",
      "🗓️",
      "📇",
      "🕔",
      "🔲",
      "2️⃣",
      "🕠"
    ]
  },
  {
    "unicode": "🔲",
    "name": "Black Square Button",
    "explanation": "Inverted square button.",
    "usage": "Controls, tech, interface",
    "example": "“Click here 🔲”; “System button 🔲”",
    "category": "Symbols",
    "related": [
      "🕑",
      "🚯",
      "🚮",
      "🚺",
      "🟢",
      "⛎",
      "✅",
      "🔱"
    ]
  },
  {
    "unicode": "🔳",
    "name": "White Square Button",
    "explanation": "Standard square button.",
    "usage": "Controls, tech, interface",
    "example": "“Push to start 🔳”; “App button 🔳”",
    "category": "Symbols",
    "related": [
      "7️⃣",
      "🚯",
      "♻️",
      "🕣",
      "♉",
      "🕓",
      "🟨",
      "↗️"
    ]
  },
  {
    "unicode": "🔴",
    "name": "Red Circle",
    "explanation": "Solid red circle.",
    "usage": "Stop, record, alert",
    "example": "“🔴 Recording...”; “Stop! 🔴”",
    "category": "Symbols",
    "related": [
      "✅",
      "🔥",
      "🔉",
      "⤴️",
      "⚡",
      "🚰",
      "🔲",
      "🚯"
    ]
  },
  {
    "unicode": "🔵",
    "name": "Blue Circle",
    "explanation": "Solid blue circle.",
    "usage": "Peace, trust, water",
    "example": "“Calm waters 🔵”; “Blue planet 🔵”",
    "category": "Symbols",
    "related": [
      "⤵️",
      "♌",
      "☑️",
      "🧿",
      "9️⃣",
      "🚻",
      "🕒",
      "☸️"
    ]
  },
  {
    "unicode": "🟢",
    "name": "Green Circle",
    "explanation": "Solid green circle.",
    "usage": "Go, success, verified",
    "example": "“Verified 🟢”; “Go ahead! 🟢”",
    "category": "Symbols",
    "related": [
      "🟨",
      "🕐",
      "⬇️",
      "♐",
      "🔜",
      "🔊",
      "⬅️",
      "5️⃣"
    ]
  },
  {
    "unicode": "🟡",
    "name": "Yellow Circle",
    "explanation": "Solid yellow circle.",
    "usage": "Caution, sunny, bright",
    "example": "“Caution 🟡”; “Sun 🟡”",
    "category": "Symbols",
    "related": [
      "⚜️",
      "☣️",
      "🚮",
      "⚕️",
      "🔉",
      "🕠",
      "🕖",
      "♏"
    ]
  },
  {
    "unicode": "⚪",
    "name": "White Circle",
    "explanation": "Hollow white circle.",
    "usage": "Peace, empty, simple",
    "example": "“Peaceful ⚪”; “Blank circle ⚪”",
    "category": "Symbols",
    "related": [
      "🌠",
      "🔇",
      "9️⃣",
      "3️⃣",
      "⚕️",
      "🎌",
      "♿",
      "⬆️"
    ]
  },
  {
    "unicode": "⚫",
    "name": "Black Circle",
    "explanation": "Solid black circle.",
    "usage": "Night, void, heavy",
    "example": "“Midnight ⚫”; “Focus on the center ⚫”",
    "category": "Symbols",
    "related": [
      "♒",
      "8️⃣",
      "0️⃣",
      "♉",
      "♎",
      "📈",
      "📆",
      "🔥"
    ]
  },
  {
    "unicode": "⬅️",
    "name": "Left Arrow",
    "explanation": "Simple arrow pointing left.",
    "usage": "Back, direction, navigation",
    "example": "“Go left ⬅️”; “Previous ⬅️”",
    "category": "Symbols",
    "related": [
      "♍",
      "🔵",
      "🔇",
      "9️⃣",
      "✝️",
      "🚫",
      "🔲",
      "📈"
    ]
  },
  {
    "unicode": "➡️",
    "name": "Right Arrow",
    "explanation": "Simple arrow pointing right.",
    "usage": "Forward, direction, next",
    "example": "“Next step ➡️”; “Go right ➡️”",
    "category": "Symbols",
    "related": [
      "⛔",
      "❌",
      "✅",
      "⚜️",
      "⭕",
      "🕖",
      "🔕",
      "⚫"
    ]
  },
  {
    "unicode": "⬆️",
    "name": "Up Arrow",
    "explanation": "Simple arrow pointing up.",
    "usage": "Upwards, growth, top",
    "example": "“Look up ⬆️”; “To the top ⬆️”",
    "category": "Symbols",
    "related": [
      "6️⃣",
      "🕗",
      "☪️",
      "🕒",
      "🕔",
      "🕣",
      "❌",
      "9️⃣"
    ]
  },
  {
    "unicode": "⬇️",
    "name": "Down Arrow",
    "explanation": "Simple arrow pointing down.",
    "usage": "Downwards, decline, bottom",
    "example": "“Go down ⬇️”; “Bottom page ⬇️”",
    "category": "Symbols",
    "related": [
      "🚭",
      "☸️",
      "🚯",
      "♻️",
      "2️⃣",
      "⚜️",
      "☦️",
      "🗃️"
    ]
  },
  {
    "unicode": "↗️",
    "name": "Up-Right Arrow",
    "explanation": "Diagonal arrow pointing up-right.",
    "usage": "Growth, direction, exit",
    "example": "“Scaling up ↗️”; “Upper right ↗️”",
    "category": "Symbols",
    "related": [
      "🔚",
      "🔯",
      "⚕️",
      "1️⃣",
      "⚪",
      "♑",
      "↘️",
      "♿"
    ]
  },
  {
    "unicode": "↘️",
    "name": "Down-Right Arrow",
    "explanation": "Diagonal arrow pointing down-right.",
    "usage": "Direction, landing, down",
    "example": "“Landing ↘️”; “Bottom right ↘️”",
    "category": "Symbols",
    "related": [
      "🟨",
      "🕞",
      "⏩",
      "🚼",
      "💧",
      "🔚",
      "♏",
      "🟧"
    ]
  },
  {
    "unicode": "↙️",
    "name": "Down-Left Arrow",
    "explanation": "Diagonal arrow pointing down-left.",
    "usage": "Direction, bottom left",
    "example": "“Exit here ↙️”; “Bottom left ↙️”",
    "category": "Symbols",
    "related": [
      "9️⃣",
      "🕔",
      "♍",
      "🔘",
      "↖️",
      "🕥",
      "🧿",
      "✅"
    ]
  },
  {
    "unicode": "↖️",
    "name": "Up-Left Arrow",
    "explanation": "Diagonal arrow pointing up-left.",
    "usage": "Direction, top left",
    "example": "“Go back up ↖️”; “Top left ↖️”",
    "category": "Symbols",
    "related": [
      "🟦",
      "📋",
      "0️⃣",
      "🕤",
      "🛐",
      "🕣",
      "♎",
      "🕐"
    ]
  },
  {
    "unicode": "⤴️",
    "name": "Right Arrow Curving Up",
    "explanation": "Curved directional arrow.",
    "usage": "Alternate route, deviation",
    "example": "“Turn up ⤴️”; “Rerouting ⤴️”",
    "category": "Symbols",
    "related": [
      "3️⃣",
      "⚪",
      "⭕",
      "🟫",
      "🕦",
      "🔊",
      "♎",
      "🚩"
    ]
  },
  {
    "unicode": "⤵️",
    "name": "Right Arrow Curving Down",
    "explanation": "Curved directional arrow.",
    "usage": "Alternate route, descent",
    "example": "“Turn down ⤵️”; “Descending ⤵️”",
    "category": "Symbols",
    "related": [
      "🔲",
      "🚭",
      "🔵",
      "⏹️",
      "⬇️",
      "🕐",
      "6️⃣",
      "☯️"
    ]
  },
  {
    "unicode": "◀️",
    "name": "Reverse Button",
    "explanation": "Left pointing triangle.",
    "usage": "Back, play reverse, direction",
    "example": "“Backwards ◀️”; “Rewind ◀️”",
    "category": "Symbols",
    "related": [
      " Gemini",
      "❌",
      "📊",
      "🔲",
      "🗃️",
      "🔥",
      "🔳",
      "🕥"
    ]
  },
  {
    "unicode": "▶️",
    "name": "Play Button",
    "explanation": "Right pointing triangle.",
    "usage": "Start, next, growth",
    "example": "“Push play ▶️”; “Moving forward ▶️”",
    "category": "Symbols",
    "related": [
      "♎",
      "➡️",
      "🕤",
      "🗄️",
      "♏",
      "♿",
      "🔊",
      "♋"
    ]
  },
  {
    "unicode": "⏩",
    "name": "Fast-Forward Button",
    "explanation": "Double right triangle.",
    "usage": "Speed up, move fast, future",
    "example": "“Skiping ahead ⏩”; “Fast forward ⏩”",
    "category": "Symbols",
    "related": [
      "☢️",
      "♑",
      "🕧",
      "🟥",
      "♉",
      "🚯",
      "🟢",
      "📉"
    ]
  },
  {
    "unicode": "⏪",
    "name": "Fast Reverse Button",
    "explanation": "Double left triangle.",
    "usage": "Move back fast, history",
    "example": "“Go back ⏪”; “Rewind fast ⏪”",
    "category": "Symbols",
    "related": [
      "♉",
      "⏺️",
      "🌟",
      "🔈",
      "⬆️",
      "📆",
      "♿",
      "🕡"
    ]
  },
  {
    "unicode": "⏫",
    "name": "Fast Up Button",
    "explanation": "Double up triangle.",
    "usage": "Go up fast, top",
    "example": "“Straight to the top ⏫”; “Ascending ⏫”",
    "category": "Symbols",
    "related": [
      "☣️",
      "☯️",
      "🕠",
      "🔚",
      "🌟",
      "♿",
      "⬇️",
      "🕙"
    ]
  },
  {
    "unicode": "⏬",
    "name": "Fast Down Button",
    "explanation": "Double down triangle.",
    "usage": "Go down fast, bottom",
    "example": "“Straight to the bottom ⏬”; “Descending ⏬”",
    "category": "Symbols",
    "related": [
      "🟥",
      "🕡",
      "📈",
      "➡️",
      "⬛",
      "5️⃣",
      "🏧",
      "♑"
    ]
  },
  {
    "unicode": "⏸️",
    "name": "Pause Button",
    "explanation": "Vertical bars.",
    "usage": "Wait, stop, interval",
    "example": "“Take a break ⏸️”; “Hold on ⏸️”",
    "category": "Symbols",
    "related": [
      "3️⃣",
      "☑️",
      "⚫",
      "☪️",
      "🕒",
      "🕐",
      "☢️",
      "🕥"
    ]
  },
  {
    "unicode": "⏹️",
    "name": "Stop Button",
    "explanation": "Square button.",
    "usage": "End, finish, stop",
    "example": "“Stop! ⏹️”; “Finish the job ⏹️”",
    "category": "Symbols",
    "related": [
      "🕢",
      "🔲",
      "7️⃣",
      "✅",
      "♿",
      "⤴️",
      "✔️",
      "♨️"
    ]
  },
  {
    "unicode": "⏺️",
    "name": "Record Button",
    "explanation": "Circle inside a square.",
    "usage": "Recording, capturing, history",
    "example": "“Recording started ⏺️”; “Capture the moment ⏺️”",
    "category": "Symbols",
    "related": [
      "🏳️",
      "📉",
      "❎",
      "4️⃣",
      "🔯",
      "🕝",
      "🔕",
      "🔝"
    ]
  },
  {
    "unicode": "🕛",
    "name": "Twelve O'clock",
    "explanation": "Clock face showing noon or midnight.",
    "usage": "Lunch time, midnight, deadline",
    "example": "“Meet at noon 🕛”; “Midnight 🕛”",
    "category": "Symbols",
    "related": [
      "🔲",
      "✔️",
      "⚡",
      "🚰",
      "🕤",
      "⏬",
      "🪬",
      "❎"
    ]
  },
  {
    "unicode": "🕒",
    "name": "Three O'clock",
    "explanation": "Clock face showing 3 PM or AM.",
    "usage": "Afternoon tea, break, time",
    "example": "“See you at three 🕒”; “Three PM 🕒”",
    "category": "Symbols",
    "related": [
      "❌",
      "🕎",
      "🚯",
      "🪬",
      "☣️",
      "🕕",
      "🔘",
      "📊"
    ]
  },
  {
    "unicode": "🕕",
    "name": "Six O'clock",
    "explanation": "Clock face showing 6 PM or AM.",
    "usage": "Dinner time, morning, finishing work",
    "example": "“Dinner at six 🕕”; “Quitting time 🕕”",
    "category": "Symbols",
    "related": [
      "♐",
      "✔️",
      "☯️",
      "↖️",
      "💧",
      "⬅️",
      "5️⃣",
      "☪️"
    ]
  },
  {
    "unicode": "🕘",
    "name": "Nine O'clock",
    "explanation": "Clock face showing 9 PM or AM.",
    "usage": "Bedtime, starting work, morning",
    "example": "“Nine AM start 🕘”; “Bedtime 🕘”",
    "category": "Symbols",
    "related": [
      "🔕",
      "🗓️",
      "🟪",
      "🔲",
      "📇",
      "🎌",
      "♍",
      "🕠"
    ]
  },
  {
    "unicode": "🕐",
    "name": "One O'clock",
    "explanation": "Clock face showing 1 PM or AM.",
    "usage": "Lunch, time",
    "example": "“One PM 🕐”; “Late night 🕐”",
    "category": "Symbols",
    "related": [
      "🕘",
      "🕒",
      "🔊",
      "♓",
      "♍",
      "🏳️",
      "📇",
      "↗️"
    ]
  },
  {
    "unicode": "🕑",
    "name": "Two O'clock",
    "explanation": "Clock face showing 2 PM or AM.",
    "usage": "Time passing",
    "example": "“See you at two 🕑”; “Almost afternoon 🕑”",
    "category": "Symbols",
    "related": [
      "9️⃣",
      "🛐",
      "🔴",
      "🕛",
      "🟢",
      "🔳",
      "📈",
      "❌"
    ]
  },
  {
    "unicode": "🕓",
    "name": "Four O'clock",
    "explanation": "Clock face showing 4 PM or AM.",
    "usage": "Time passing",
    "example": "“Four PM 🕓”; “Late afternoon 🕓”",
    "category": "Symbols",
    "related": [
      "♏",
      "⏩",
      "❎",
      "🚼",
      "📉",
      "⬜",
      "⚪",
      "⏸️"
    ]
  },
  {
    "unicode": "🕔",
    "name": "Five O'clock",
    "explanation": "Clock face showing 5 PM or AM.",
    "usage": "Happy hour, quitting time",
    "example": "“It’s five o’clock 🕔”; “Quitting time 🕔”",
    "category": "Symbols",
    "related": [
      "🚼",
      "🕖",
      "🔝",
      "♈",
      "❄️",
      "☸️",
      "🪬",
      "🕟"
    ]
  },
  {
    "unicode": "🕖",
    "name": "Seven O'clock",
    "explanation": "Clock face showing 7 PM or AM.",
    "usage": "Dinner, morning",
    "example": "“Seven PM 🕖”; “Early bird 🕖”",
    "category": "Symbols",
    "related": [
      "▶️",
      "🕕",
      "♈",
      "8️⃣",
      "☢️",
      "🔜",
      "📆",
      "🕔"
    ]
  },
  {
    "unicode": "🕗",
    "name": "Eight O'clock",
    "explanation": "Clock face showing 8 PM or AM.",
    "usage": "Breakfast, time",
    "example": "“Eight AM 🕗”; “Start of the day 🕗”",
    "category": "Symbols",
    "related": [
      "🟥",
      "🕜",
      "🏳️",
      "🟨",
      "♏",
      "♋",
      "▶️",
      "◀️"
    ]
  },
  {
    "unicode": "🕙",
    "name": "Ten O'clock",
    "explanation": "Clock face showing 10 PM or AM.",
    "usage": "Work, late night",
    "example": "“Ten PM 🕙”; “Work mode 🕙”",
    "category": "Symbols",
    "related": [
      "⏪",
      "0️⃣",
      "📆",
      "🕠",
      "📊",
      "📯",
      "🕥",
      "⤵️"
    ]
  },
  {
    "unicode": "🕚",
    "name": "Eleven O'clock",
    "explanation": "Clock face showing 11 PM or AM.",
    "usage": "Late night, deadline",
    "example": "“Almost midnight 🕚”; “Late night 🕚”",
    "category": "Symbols",
    "related": [
      "🔚",
      "🚰",
      "💎",
      "📋",
      "🕓",
      "🕠",
      "⛔",
      "↖️"
    ]
  },
  {
    "unicode": "⚠️",
    "name": "Warning",
    "explanation": "Yellow caution triangle.",
    "usage": "Danger, alert, be careful",
    "example": "“Danger ahead! ⚠️”; “Attention ⚠️”",
    "category": "Symbols",
    "related": [
      "⚕️",
      "↙️",
      "🕡",
      "7️⃣",
      "🌠",
      "☯️",
      "🟦",
      "⏸️"
    ]
  },
  {
    "unicode": "🚫",
    "name": "Prohibited",
    "explanation": "Red circle with a slash.",
    "usage": "No, stop, banned",
    "example": "“Banned 🚫”; “No entry 🚫”",
    "category": "Symbols",
    "related": [
      "7️⃣",
      "8️⃣",
      "🔝",
      "🕢",
      "♋",
      "▶️",
      "⚡",
      "🕠"
    ]
  },
  {
    "unicode": "⛔",
    "name": "No Entry",
    "explanation": "No entry traffic sign.",
    "usage": "Forbidden, stop, private",
    "example": "“Keep out ⛔”; “No access ⛔”",
    "category": "Symbols",
    "related": [
      "⏹️",
      "🟫",
      "🏳️",
      "🕤",
      "🔱",
      "⚡",
      "🕖",
      "🗓️"
    ]
  },
  {
    "unicode": "🛑",
    "name": "Stop Sign",
    "explanation": "Octagon stop sign.",
    "usage": "Stop, yield, full halt",
    "example": "“Stop here 🛑”; “Full halt 🛑”",
    "category": "Symbols",
    "related": [
      "🕉️",
      "❎",
      "5️⃣",
      "♑",
      "⚠️",
      "🕜",
      "♈",
      "📇"
    ]
  },
  {
    "unicode": "☣️",
    "name": "Biohazard",
    "explanation": "Warning of biological danger.",
    "usage": "Hazards, science, danger",
    "example": "“Stay away ☣️”; “Biohazard alert ☣️”",
    "category": "Symbols",
    "related": [
      "🕣",
      "📛",
      "🔱",
      "♒",
      "📇",
      "🕗",
      "🕒",
      "🕟"
    ]
  },
  {
    "unicode": "☢️",
    "name": "Radioactive",
    "explanation": "Warning of radiation.",
    "usage": "Danger, science, tech",
    "example": "“Danger: Radiation ☢️”; “Stay clear ☢️”",
    "category": "Symbols",
    "related": [
      "⬇️",
      "☪️",
      "🕣",
      "🕗",
      "🔜",
      "🟪",
      "📊",
      "🔯"
    ]
  },
  {
    "unicode": "♨️",
    "name": "Hot Springs",
    "explanation": "Steam or hot food sign.",
    "usage": "Hot food, spa, steamy",
    "example": "“Fresh food ♨️”; “Spa day ♨️”",
    "category": "Symbols",
    "related": [
      "⚕️",
      "🗓️",
      "⬅️",
      "♿",
      "7️⃣",
      "🔔",
      "📯",
      "🕐"
    ]
  },
  {
    "unicode": "🤌",
    "name": "Pinched Fingers",
    "explanation": "Italian-style hand gesture.",
    "usage": "Wait, why, frustration, emphasis",
    "example": "“What are you saying? 🤌”; “Ehi! 🤌”",
    "category": "Emotions",
    "related": [
      "😃",
      "🧑💻",
      "😸",
      "🤍",
      "🧕",
      "🖐️",
      "🖖",
      "🫰"
    ]
  },
  {
    "unicode": "🫵",
    "name": "Index Pointing at the Viewer",
    "explanation": "Pointing finger directed at you.",
    "usage": "You, accusation, focus",
    "example": "“It’s you 🫵”; “Focus 🫵”",
    "category": "Emotions",
    "related": [
      "🫲",
      "🤖",
      "🧑💼",
      "🥱",
      "👾",
      "🥶",
      "👩❤️👨",
      "🫠"
    ]
  },
  {
    "unicode": "🫱",
    "name": "Rightwards Hand",
    "explanation": "Open hand pointing right.",
    "usage": "Handshake attempt, direction",
    "example": "“This way 🫱”; “Give me five 🫱”",
    "category": "Emotions",
    "related": [
      "🤞",
      "👳",
      "🦲",
      "👭",
      "💏",
      "🙀",
      "👫",
      "🤖"
    ]
  },
  {
    "unicode": "🫲",
    "name": "Leftwards Hand",
    "explanation": "Open hand pointing left.",
    "usage": "Handshake attempt, direction",
    "example": "“Offer help 🫲”; “Stay left 🫲”",
    "category": "Emotions",
    "related": [
      "😈",
      "👶",
      "🙄",
      "🤖",
      "😵",
      "🧑🏫",
      "🫶",
      "🫵"
    ]
  },
  {
    "unicode": "🦕",
    "name": "Sauropod",
    "explanation": "Long-necked dinosaur like a Brachiosaurus.",
    "usage": "Nature, history, prehistoric times",
    "example": "“Giant herbivore 🦕”; “Dino lover 🦕”",
    "category": "Animals",
    "related": [
      "🌷",
      "🐰",
      "🐸",
      "🌲",
      "🦣",
      "🐢",
      "🦒",
      "🍁"
    ]
  },
  {
    "unicode": "🐜",
    "name": "Ant",
    "explanation": "Small hardworking ant.",
    "usage": "Teamwork, small things, picnic",
    "example": "“Team ant 🐜”; “Busy worker 🐜”",
    "category": "Animals",
    "related": [
      "🕸️",
      "🐢",
      "🐣",
      "🦨",
      "🦗",
      "🐪",
      "🦥",
      "🐚"
    ]
  },
  {
    "unicode": "🦗",
    "name": "Cricket",
    "explanation": "Green jumping insect.",
    "usage": "Nature, night sounds, luck",
    "example": "“Night song 🦗”; “Cricket sounds 🦗”",
    "category": "Animals",
    "related": [
      "🌷",
      "🦡",
      "🐉",
      "🦛",
      "🌱",
      "🦇",
      "🌳",
      "🐹"
    ]
  },
  {
    "unicode": "🕷️",
    "name": "Spider",
    "explanation": "Eight-legged spider.",
    "usage": "Spooky vibes, nature, cobwebs",
    "example": "“Itsy bitsy 🕷️”; “Don’t look 🕷️”",
    "category": "Animals",
    "related": [
      "🐔",
      "🐂",
      "🐠",
      "🌲",
      "🌼",
      "🦒",
      "🐆",
      "🍁"
    ]
  },
  {
    "unicode": "🕸️",
    "name": "Spider Web",
    "explanation": "Intricate spider web.",
    "usage": "Mystery, spooky, connections",
    "example": "“Web of secrets 🕸️”; “Halloween 🕸️”",
    "category": "Animals",
    "related": [
      "🦎",
      "🐵",
      "🐋",
      "🕊️",
      "🐆",
      "🌹",
      "🐦",
      "🌲"
    ]
  },
  {
    "unicode": "🦂",
    "name": "Scorpion",
    "explanation": "Stinging desert scorpion.",
    "usage": "Danger, intense, zodiac",
    "example": "“Sting like a scorpion 🦂”; “Desert life 🦂”",
    "category": "Animals",
    "related": [
      "🐡",
      "🐔",
      "🐋",
      "🐗",
      "🐦",
      "🪵",
      "🦇",
      "🦎"
    ]
  },
  {
    "unicode": "🦟",
    "name": "Mosquito",
    "explanation": "Small biting insect.",
    "usage": "Summer annoyance, health, nature",
    "example": "“Buzz off 🦟”; “Itchy bite 🦟”",
    "category": "Animals",
    "related": [
      "🐅",
      "🐄",
      "🐗",
      "🦍",
      "🦌",
      "🌵",
      "🐓",
      "🦊"
    ]
  },
  {
    "unicode": "🦠",
    "name": "Microbe",
    "explanation": "Technical microbe or germ.",
    "usage": "Science, health, invisible world",
    "example": "“Science lab 🦠”; “Stay healthy 🦠”",
    "category": "Animals",
    "related": [
      "🦚",
      "🦀",
      "🐕",
      "🐂",
      "🦃",
      "🐒",
      "🐗",
      "🐄"
    ]
  },
  {
    "unicode": "🫒",
    "name": "Olive",
    "explanation": "Single green olive.",
    "usage": "Mediterranean food, oil, health",
    "example": "“Martini olive 🫒”; “Healthy fats 🫒”",
    "category": "Food",
    "related": [
      "🥞",
      "🍏",
      "🧂",
      "☕",
      "🍣",
      "🍆",
      "🧃",
      "🥯"
    ]
  },
  {
    "unicode": "🪝",
    "name": "Hook",
    "explanation": "Strong metal hook.",
    "usage": "Fishing, hanging, utility",
    "example": "“Hooked on you 🪝”; “Industrial utility 🪝”",
    "category": "Objects",
    "related": [
      "💿",
      "🛕",
      "🪛",
      "📃",
      "⏱️",
      "🕹️",
      "🚵♀️",
      "👒"
    ]
  },
  {
    "unicode": "🧪",
    "name": "Test Tube",
    "explanation": "Scientific glass tube.",
    "usage": "Chemistry, innovation, research",
    "example": "“In the lab 🧪”; “Scientific breakthrough 🧪”",
    "category": "Objects",
    "related": [
      "🖨️",
      "📙",
      "🖥️",
      "🧢",
      "🎙️",
      "👛",
      "🚣♀️",
      "⛪"
    ]
  },
  {
    "unicode": "🧫",
    "name": "Petri Dish",
    "explanation": "Laboratory culture dish.",
    "usage": "Biology, science, growth",
    "example": "“Growing culture 🧫”; “Lab experiment 🧫”",
    "category": "Objects",
    "related": [
      "👗",
      "🪕",
      "🚕",
      "🧯",
      "📏",
      "📑",
      "📝",
      "🩺"
    ]
  },
  {
    "unicode": "🔬",
    "name": "Microscope",
    "explanation": "Scientific tool for tiny things.",
    "usage": "Research, biology, detail",
    "example": "“A closer look 🔬”; “Small details 🔬”",
    "category": "Objects",
    "related": [
      "👝",
      "📄",
      "🗝️",
      "📱",
      "🖥️",
      "⛩️",
      "🔗",
      "🖱️"
    ]
  },
  {
    "unicode": "🕳️",
    "name": "Hole",
    "explanation": "Simple black void hole.",
    "usage": "Mystery, empty space, trap",
    "example": "“Falling in 🕳️”; “Void 🕳️”",
    "category": "Objects",
    "related": [
      "🧤",
      "👢",
      "🧗♀️",
      "🎓",
      "⏰",
      "🛌",
      "🥻",
      "📘"
    ]
  },
  {
    "unicode": "💊",
    "name": "Pill",
    "explanation": "Medical capsule.",
    "usage": "Health, medicine, treatment",
    "example": "“Take your vitamins 💊”; “Medical help 💊”",
    "category": "Objects",
    "related": [
      "📕",
      "🪓",
      "🚽",
      "🧼",
      "⏳",
      "👑",
      "🪅",
      "👗"
    ]
  },
  {
    "unicode": "💉",
    "name": "Syringe",
    "explanation": "Medical injection tool.",
    "usage": "Health, vaccines, blood",
    "example": "“Stay protected 💉”; “Medical check 💉”",
    "category": "Objects",
    "related": [
      "⚖️",
      "🕌",
      "🗼",
      "⚙️",
      "🛀",
      "⏲️",
      "🎓",
      "🚵♀️"
    ]
  },
  {
    "unicode": "🩹",
    "name": "Adhesive Bandage",
    "explanation": "Plaster for small cuts.",
    "usage": "Healing, minor injury, care",
    "example": "“Fixed it 🩹”; “Minor scrape 🩹”",
    "category": "Objects",
    "related": [
      "📄",
      "🪓",
      "🖊️",
      "🧲",
      "🏮",
      "👚",
      "🤽♂️",
      "📻"
    ]
  },
  {
    "unicode": "🩺",
    "name": "Stethoscope",
    "explanation": "Doctor's tool for hearing.",
    "usage": "Health, heartbeat, medical professional",
    "example": "“Doctor check 🩺”; “Listen closely 🩺”",
    "category": "Objects",
    "related": [
      "🕌",
      "📌",
      "📍",
      "🧽",
      "🪒",
      "📑",
      "⛩️",
      "🧳"
    ]
  },
  {
    "unicode": "🛁",
    "name": "Bathtub with Bubbles",
    "explanation": "Detailed bubble bath setup.",
    "usage": "Extreme relaxation, spa vibes",
    "example": "“Spa day 🛁”; “Stress relief 🛁”",
    "category": "Objects",
    "related": [
      "📃",
      "🎓",
      "🧤",
      "🧸",
      "🥻",
      "📄",
      "🧾",
      "🪛"
    ]
  },
  {
    "unicode": "🕧",
    "name": "Twelve-Thirty",
    "explanation": "Clock face showing half-past twelve.",
    "usage": "Lunch time ending, time passing",
    "example": "“Meetings over 🕧”; “Half past twelve 🕧”",
    "category": "Symbols",
    "related": [
      "💧",
      "⚜️",
      "🕟",
      "🔕",
      "🟦",
      "🚼",
      "♋",
      "🕦"
    ]
  },
  {
    "unicode": "🕜",
    "name": "One-Thirty",
    "explanation": "Clock face showing half-past one.",
    "usage": "Afternoon start, time passing",
    "example": "“Afternoon session 🕜”; “One thirty 🕜”",
    "category": "Symbols",
    "related": [
      "🔛",
      "📅",
      "♏",
      "♌",
      "♎",
      "🚫",
      "🔴",
      "☪️"
    ]
  },
  {
    "unicode": "🕝",
    "name": "Two-Thirty",
    "explanation": "Clock face showing half-past two.",
    "usage": "Time passing",
    "example": "“School's almost out 🕝”; “Two thirty 🕝”",
    "category": "Symbols",
    "related": [
      "🕡",
      "⬜",
      "↗️",
      "🕕",
      "🛑",
      "🗓️",
      "♓",
      "3️⃣"
    ]
  },
  {
    "unicode": "🕞",
    "name": "Three-Thirty",
    "explanation": "Clock face showing half-past three.",
    "usage": "Afternoon tea, break",
    "example": "“Tea time 🕞”; “Three thirty 🕞”",
    "category": "Symbols",
    "related": [
      "☸️",
      "🏴",
      "📅",
      "🟦",
      "🟫",
      "🌀",
      "🔜",
      "🟪"
    ]
  },
  {
    "unicode": "🕟",
    "name": "Four-Thirty",
    "explanation": "Clock face showing half-past four.",
    "usage": "Work ending soon, time passing",
    "example": "“Almost done 🕟”; “Four thirty 🕟”",
    "category": "Symbols",
    "related": [
      "⬜",
      "🕤",
      "🌀",
      "🟩",
      "☪️",
      "🔜",
      "📅",
      "⬆️"
    ]
  },
  {
    "unicode": "🕠",
    "name": "Five-Thirty",
    "explanation": "Clock face showing half-past five.",
    "usage": "Commuting, dinner prep",
    "example": "“Commute time 🕠”; “Five thirty 🕠”",
    "category": "Symbols",
    "related": [
      "↘️",
      "🟦",
      "🔥",
      "🔟",
      "💎",
      "🚻",
      "☑️",
      "🕖"
    ]
  },
  {
    "unicode": "🕡",
    "name": "Six-Thirty",
    "explanation": "Clock face showing half-past six.",
    "usage": "Dinner time, evening",
    "example": "“Eat dinner 🕡”; “Six thirty 🕡”",
    "category": "Symbols",
    "related": [
      "⬆️",
      "↙️",
      "❄️",
      "7️⃣",
      "🔯",
      "♏",
      "🔕",
      "🗓️"
    ]
  },
  {
    "unicode": "🕢",
    "name": "Seven-Thirty",
    "explanation": "Clock face showing half-past seven.",
    "usage": "Evening news, relaxation",
    "example": "“Relaxing night 🕢”; “Seven thirty 🕢”",
    "category": "Symbols",
    "related": [
      "🔳",
      "🚰",
      "📅",
      "🚯",
      "↙️",
      "☪️",
      "🔲",
      "🕐"
    ]
  },
  {
    "unicode": "🕣",
    "name": "Eight-Thirty",
    "explanation": "Clock face showing half-past eight.",
    "usage": "Night time, movies",
    "example": "“Movie starting 🕣”; “Eight thirty 🕣”",
    "category": "Symbols",
    "related": [
      "🚻",
      "🔙",
      "♐",
      "🔛",
      "🚺",
      "☪️",
      "⛎",
      "⏫"
    ]
  },
  {
    "unicode": "🕤",
    "name": "Nine-Thirty",
    "explanation": "Clock face showing half-past nine.",
    "usage": "Late night, reading",
    "example": "“Reading time 🕤”; “Nine thirty 🕤”",
    "category": "Symbols",
    "related": [
      "🔙",
      "💎",
      "🔟",
      "↘️",
      "⛔",
      "🔥",
      "🚻",
      "🏴"
    ]
  },
  {
    "unicode": "🕥",
    "name": "Ten-Thirty",
    "explanation": "Clock face showing half-past ten.",
    "usage": "Bedtime approaching",
    "example": "“Getting sleepy 🕥”; “Ten thirty 🕥”",
    "category": "Symbols",
    "related": [
      "🔔",
      "6️⃣",
      "🕎",
      "🗓️",
      "🕢",
      "🕘",
      "🔕",
      "🚹"
    ]
  },
  {
    "unicode": "🕦",
    "name": "Eleven-Thirty",
    "explanation": "Clock face showing half-past eleven.",
    "usage": "Late night, midnight soon",
    "example": "“Almost midnight 🕦”; “Eleven thirty 🕦”",
    "category": "Symbols",
    "related": [
      "🔛",
      "🕝",
      "📅",
      "↙️",
      "♋",
      "📛",
      "⛎",
      "☪️"
    ]
  },
  {
    "unicode": "🏁",
    "name": "Chequered Flag",
    "explanation": "Flag used to signal race end.",
    "usage": "Victory, finishing, speed",
    "example": "“Across the line 🏁”; “Race over 🏁”",
    "category": "Activities",
    "related": [
      "⚽",
      "🥇",
      "🏑",
      "🎣",
      "🎫",
      "🏒",
      "🎖️",
      "🎗️"
    ]
  },
  {
    "unicode": "🚩",
    "name": "Triangular Flag",
    "explanation": "Marking a point or target.",
    "usage": "Goals, targets, warnings",
    "example": "“Target reached 🚩”; “Red flag 🚩”",
    "category": "Symbols",
    "related": [
      "🏧",
      "☦️",
      "◀️",
      "🕉️",
      "📉",
      "🔊",
      "⚕️",
      "📅"
    ]
  },
  {
    "unicode": "🎌",
    "name": "Crossed Flags",
    "explanation": "Celebratory crossed Japanese flags.",
    "usage": "Friendship, celebration, travel",
    "example": "“Grand opening 🎌”; “Festival 🎌”",
    "category": "Symbols",
    "related": [
      "⏺️",
      "🕤",
      "🛑",
      "🚭",
      "☪️",
      "📅",
      "💎",
      "🕜"
    ]
  },
  {
    "unicode": "🏴",
    "name": "Black Flag",
    "explanation": "Solid black flag.",
    "usage": "Pirates, protest, dark style",
    "example": "“Under the black flag 🏴”; “Deep shadow 🏴”",
    "category": "Symbols",
    "related": [
      "5️⃣",
      "🚩",
      "⚠️",
      "♿",
      "7️⃣",
      "🪬",
      "✔️",
      "🟦"
    ]
  },
  {
    "unicode": "🏳️",
    "name": "White Flag",
    "explanation": "Solid white flag.",
    "usage": "Surrender, peace, truce",
    "example": "“I surrender 🏳️”; “Truce called 🏳️”",
    "category": "Symbols",
    "related": [
      "⬛",
      "⏹️",
      "🕠",
      "🟥",
      "☯️",
      "📯",
      "🔉",
      " Gemini"
    ]
  },
  {
    "unicode": "🧶",
    "name": "Yarn",
    "explanation": "Ball of knitting wool.",
    "usage": "Hobbies, cozy, creativity",
    "example": "“Knitting night 🧶”; “Staying cozy 🧶”",
    "category": "Activities",
    "related": [
      "🥎",
      "🥇",
      "🥋",
      "🎷",
      "🎼",
      "🏇",
      "🥊",
      "🏊"
    ]
  },
  {
    "unicode": "🧵",
    "name": "Thread",
    "explanation": "Spool of sewing thread.",
    "usage": "Fixing, sewing, detail",
    "example": "“Mending clothes 🧵”; “Sewing project 🧵”",
    "category": "Activities",
    "related": [
      "🥎",
      "🎺",
      "🎣",
      "⛹️",
      "🚵",
      "🎫",
      "🤼",
      "🥉"
    ]
  },
  {
    "unicode": "🧑‍⚕️",
    "name": "Health Worker",
    "explanation": "Generic health professional or doctor.",
    "usage": "Medicine, health, care",
    "example": "“Seeing the doctor 🧑‍⚕️”; “Health check 🧑‍⚕️”",
    "category": "Emotions",
    "related": [
      "👷",
      "👍",
      "🏃",
      "👿",
      "🤘",
      "😂",
      "🧑⚕️",
      "😆"
    ]
  },
  {
    "unicode": "🧑‍🎓",
    "name": "Student",
    "explanation": "Generic student in a graduation cap.",
    "usage": "Education, school, graduation",
    "example": "“Proud student 🧑‍🎓”; “Learning every day 🧑‍🎓”",
    "category": "Emotions",
    "related": [
      "😆",
      "🧑‍💼",
      "🤖",
      "🤪",
      "💃",
      "😼",
      "🤑",
      "🧑🤝🧑"
    ]
  },
  {
    "unicode": "🧑‍🏫",
    "name": "Teacher",
    "explanation": "Generic teacher in front of a board.",
    "usage": "Education, teaching, knowledge",
    "example": "“Best teacher 🧑‍🏫”; “Back to school 🧑‍🏫”",
    "category": "Emotions",
    "related": [
      "😡",
      "🧑🚀",
      "😙",
      "🧔",
      "🧑🏫",
      "😸",
      "🧑",
      "😅"
    ]
  },
  {
    "unicode": "🧑‍⚖️",
    "name": "Judge",
    "explanation": "Generic judge with a gavel.",
    "usage": "Law, justice, court",
    "example": "“Justice is served 🧑‍⚖️”; “In court 🧑‍⚖️”",
    "category": "Emotions",
    "related": [
      "😑",
      "👹",
      "🧑🚀",
      "😉",
      "😄",
      "🙏",
      "😜",
      "🧑💼"
    ]
  },
  {
    "unicode": "🧑‍🌾",
    "name": "Farmer",
    "explanation": "Generic farmer with a pitchfork.",
    "usage": "Agriculture, food, rural life",
    "example": "“Hard at work 🧑‍🌾”; “Farm life 🧑‍🌾”",
    "category": "Emotions",
    "related": [
      "😔",
      "🤗",
      "✋",
      "😨",
      "🤤",
      "🖕",
      "🧑🏫",
      "🧑🤝🧑"
    ]
  },
  {
    "unicode": "🧑‍🍳",
    "name": "Cook",
    "explanation": "Generic chef or cook.",
    "usage": "Cooking, food, kitchen",
    "example": "“Chef’s special 🧑‍🍳”; “Dinner time 🧑‍🍳”",
    "category": "Emotions",
    "related": [
      "😿",
      "🧑🔬",
      "🤐",
      "💏",
      "😁",
      "💜",
      "💂",
      "🦲"
    ]
  },
  {
    "unicode": "🧑‍🔧",
    "name": "Mechanic",
    "explanation": "Generic repair person with a wrench.",
    "usage": "Repairs, cars, hard work",
    "example": "“Fixing the car 🧑‍🔧”; “Handyman 🧑‍🔧”",
    "category": "Emotions",
    "related": [
      "🤩",
      "🧓",
      "😄",
      "🙂",
      "🫵",
      "👩❤️👩",
      "👧",
      "🤎"
    ]
  },
  {
    "unicode": "🧑‍🏭",
    "name": "Factory Worker",
    "explanation": "Generic factory or industrial worker.",
    "usage": "Industry, manufacturing, work",
    "example": "“On the line 🧑‍🏭”; “Industrial work 🧑‍🏭”",
    "category": "Emotions",
    "related": [
      "🧑✈️",
      "💀",
      "😪",
      "🤓",
      "👪",
      "😸",
      "🤢",
      "🫵"
    ]
  },
  {
    "unicode": "🧑‍💼",
    "name": "Office Worker",
    "explanation": "Generic business professional.",
    "usage": "Work, corporate, office life",
    "example": "“Office hours 🧑‍💼”; “Corporate life 🧑‍💼”",
    "category": "Emotions",
    "related": [
      "🧑🏭",
      "🖐️",
      "🧐",
      "😨",
      "🤯",
      "👊",
      "😺",
      "👋"
    ]
  },
  {
    "unicode": "🧑‍🔬",
    "name": "Scientist",
    "explanation": "Generic scientist with a flask.",
    "usage": "Science, research, discovery",
    "example": "“In the lab 🧑‍🔬”; “New discovery 🧑‍🔬”",
    "category": "Emotions",
    "related": [
      "😎",
      "🧑‍🎨",
      "😴",
      "🏃♂️",
      "💅",
      "🤔",
      "🤌",
      "🤕"
    ]
  },
  {
    "unicode": "🧑‍💻",
    "name": "Technologist",
    "explanation": "Generic person working on a laptop.",
    "usage": "Coding, tech, remote work",
    "example": "“Coding session 🧑‍💻”; “Tech life 🧑‍💻”",
    "category": "Emotions",
    "related": [
      "💃",
      "🧎",
      "✊",
      "😙",
      "😺",
      "😭",
      "✍️",
      "💀"
    ]
  },
  {
    "unicode": "🧑‍🎤",
    "name": "Singer",
    "explanation": "Generic singer with a microphone.",
    "usage": "Music, talent, performance",
    "example": "“On stage 🧑‍🎤”; “Rock star 🧑‍🎤”",
    "category": "Emotions",
    "related": [
      "🧑‍🎓",
      "👨",
      "😺",
      "😡",
      "🥹",
      "😎",
      "🤤",
      "😹"
    ]
  },
  {
    "unicode": "🧑‍🎨",
    "name": "Artist",
    "explanation": "Generic artist with a palette.",
    "usage": "Creativity, painting, art",
    "example": "“Painting a masterpiece 🧑‍🎨”; “Creative soul 🧑‍🎨”",
    "category": "Emotions",
    "related": [
      "🤌",
      "😒",
      "🥸",
      "🤯",
      "😵💫",
      "😛",
      "🥱",
      "✋"
    ]
  },
  {
    "unicode": "🧑‍✈️",
    "name": "Pilot",
    "explanation": "Generic airplane pilot.",
    "usage": "Travel, aviation, flying",
    "example": "“Captain speaking 🧑‍✈️”; “Ready for takeoff 🧑‍✈️”",
    "category": "Emotions",
    "related": [
      "🧑🔧",
      "🤗",
      "🥹",
      "👾",
      "😌",
      "😢",
      "👳",
      "🫦"
    ]
  },
  {
    "unicode": "🧑‍🚀",
    "name": "Astronaut",
    "explanation": "Generic person in a spacesuit.",
    "usage": "Space, science, exploration",
    "example": "“Moon mission 🧑‍🚀”; “Deep space 🧑‍🚀”",
    "category": "Emotions",
    "related": [
      "👾",
      "👨",
      "🏃♂️",
      "👩❤️👩",
      "🤝",
      "🕺",
      "🧑🎨",
      "🤙"
    ]
  },
  {
    "unicode": "🧑‍🚒",
    "name": "Firefighter",
    "explanation": "Generic firefighter in gear.",
    "usage": "Brave, safety, emergency",
    "example": "“Fire brigade 🧑‍🚒”; “To the rescue 🧑‍🚒”",
    "category": "Emotions",
    "related": [
      "😋",
      "😵💫",
      "😺",
      "😘",
      "🧑‍🏫",
      "👉",
      "🧑🌾",
      "😼"
    ]
  },
  {
    "unicode": "📈",
    "name": "Chart Increasing",
    "explanation": "Graph with an upward trend.",
    "usage": "Growth, success, business",
    "example": "“Profits are up 📈”; “Going to the moon 📈”",
    "category": "Symbols",
    "related": [
      "🚯",
      "✅",
      "🔳",
      "🔕",
      "☸️",
      "↙️",
      "⬆️",
      "🟩"
    ]
  },
  {
    "unicode": "📉",
    "name": "Chart Decreasing",
    "explanation": "Graph with a downward trend.",
    "usage": "Loss, decline, cooling off",
    "example": "“Market is down 📉”; “Cooling off 📉”",
    "category": "Symbols",
    "related": [
      "⏹️",
      "▶️",
      "📯",
      "🔙",
      "🟡",
      "🕥",
      "☣️",
      "⚫"
    ]
  },
  {
    "unicode": "📊",
    "name": "Bar Chart",
    "explanation": "Simple vertical bar graph.",
    "usage": "Data, statistics, analysis",
    "example": "“Look at the stats 📊”; “Analysis complete 📊”",
    "category": "Symbols",
    "related": [
      "♓",
      "♨️",
      "⚡",
      "🚰",
      "♋",
      "🔊",
      "🔴",
      "🏴"
    ]
  },
  {
    "unicode": "📅",
    "name": "Calendar",
    "explanation": "Generic daily calendar.",
    "usage": "Dates, planning, time",
    "example": "“Save the date 📅”; “Mark your calendar 📅”",
    "category": "Symbols",
    "related": [
      "🔴",
      "🔝",
      "🔛",
      "🔉",
      "📇",
      "🕕",
      "☑️",
      "🕞"
    ]
  },
  {
    "unicode": "📆",
    "name": "Tear-off Calendar",
    "explanation": "Spiral or tear-off calendar.",
    "usage": "Events, schedule, planning",
    "example": "“Check the date 📆”; New event 📆”",
    "category": "Symbols",
    "related": [
      "🕛",
      "🚰",
      "↘️",
      "🕘",
      "🏳️",
      "🪬",
      "🕎",
      "⏬"
    ]
  },
  {
    "unicode": "🗓️",
    "name": "Spiral Calendar",
    "explanation": "Detailed spiral calendar.",
    "usage": "Planning, deadlines, time",
    "example": "“Busy month 🗓️”; “Stay organized 🗓️”",
    "category": "Symbols",
    "related": [
      "🎌",
      "♌",
      "♿",
      "🟪",
      "📅",
      "🛑",
      "4️⃣",
      "9️⃣"
    ]
  },
  {
    "unicode": "📇",
    "name": "Card Index",
    "explanation": "Professional card index or Rolodex.",
    "usage": "Contacts, networking, data",
    "example": "“My connections 📇”; “Finding contacts 📇”",
    "category": "Symbols",
    "related": [
      "🚮",
      "❌",
      "🟡",
      "🚻",
      "⚫",
      "🕐",
      "◀️",
      "🕓"
    ]
  },
  {
    "unicode": "🗃️",
    "name": "Card File Box",
    "explanation": "Storage box for index cards.",
    "usage": "Archive, organization, memory",
    "example": "“Archive files 🗃️”; “Keeping records 🗃️”",
    "category": "Symbols",
    "related": [
      "🔳",
      "🕎",
      "🔘",
      "🕜",
      "🕚",
      "🕗",
      "⚡",
      "✔️"
    ]
  },
  {
    "unicode": "🗄️",
    "name": "File Cabinet",
    "explanation": "Vertical office file cabinet.",
    "usage": "Work, corporate, structure",
    "example": "“Filing it away 🗄️”; “Office storage 🗄️”",
    "category": "Symbols",
    "related": [
      "⏩",
      "☣️",
      "🔔",
      "🕠",
      "🟡",
      "4️⃣",
      "⏪",
      "✔️"
    ]
  },
  {
    "unicode": "📋",
    "name": "Clipboard",
    "explanation": "Writing board with a clip.",
    "usage": "Lists, checking, tasks",
    "example": "“Checklist done 📋”; “Task list 📋”",
    "category": "Symbols",
    "related": [
      "🔟",
      "⬛",
      "🔲",
      "◀️",
      "🕛",
      "5️⃣",
      "⏺️",
      "☢️"
    ]
  },
  {
    "unicode": "🔚",
    "name": "End Arrow",
    "explanation": "Arrow with 'END' text.",
    "usage": "Finish, conclusion, direction",
    "example": "“At the end 🔚”; “The finish line 🔚”",
    "category": "Symbols",
    "related": [
      "⚪",
      "⬜",
      "🧿",
      "🛑",
      "7️⃣",
      "☣️",
      "🌠",
      "⬅️"
    ]
  },
  {
    "unicode": "🔙",
    "name": "Back Arrow",
    "explanation": "Arrow with 'BACK' text.",
    "usage": "Return, history, reversing",
    "example": "“Go back 🔙”; “Historical context 🔙”",
    "category": "Symbols",
    "related": [
      "🛑",
      "8️⃣",
      "⬜",
      "❄️",
      "🟦",
      "🕕",
      "↗️",
      "⬅️"
    ]
  },
  {
    "unicode": "🔛",
    "name": "On! Arrow",
    "explanation": "Two-way arrow with 'ON!' text.",
    "usage": "Ready, active, operational",
    "example": "“It’s on! 🔛”; “System active 🔛”",
    "category": "Symbols",
    "related": [
      "▶️",
      "⛎",
      "🌟",
      "1️⃣",
      "💎",
      "🔙",
      "✡️",
      "🕙"
    ]
  },
  {
    "unicode": "🔝",
    "name": "Top Arrow",
    "explanation": "Arrow with 'TOP' text.",
    "usage": "Peak, best, highest",
    "example": "“At the top 🔝”; “Best of the best 🔝”",
    "category": "Symbols",
    "related": [
      "📉",
      "🕝",
      "⚕️",
      "🟪",
      "⏺️",
      "🕠",
      "♋",
      "📆"
    ]
  },
  {
    "unicode": "🔜",
    "name": "Soon Arrow",
    "explanation": "Arrow with 'SOON' text.",
    "usage": "Future, coming, waiting",
    "example": "“Coming soon 🔜”; “Almost there 🔜”",
    "category": "Symbols",
    "related": [
      "➡️",
      "🪬",
      "🛑",
      "🚯",
      "🕧",
      "🔇",
      "🕣",
      "4️⃣"
    ]
  },
  {
    "unicode": "🔊",
    "name": "Speaker High Volume",
    "explanation": "Speaker with sound waves.",
    "usage": "Loud music, alert, noise",
    "example": "“Turn it up! 🔊”; “Loud and proud 🔊”",
    "category": "Symbols",
    "related": [
      "♎",
      " Gemini",
      "🗃️",
      "⚡",
      "↙️",
      "💧",
      "🟧",
      "8️⃣"
    ]
  },
  {
    "unicode": "🔉",
    "name": "Speaker Medium Volume",
    "explanation": "Speaker with one sound wave.",
    "usage": "Music, volume, audio",
    "example": "“Hearing clear 🔉”; “Adjusting sound 🔉”",
    "category": "Symbols",
    "related": [
      "▶️",
      "✅",
      "🔲",
      "🕎",
      "🔯",
      "8️⃣",
      "🚩",
      "↘️"
    ]
  },
  {
    "unicode": "🔈",
    "name": "Speaker Low Volume",
    "explanation": "Speaker without sound waves.",
    "usage": "Soft music, quiet, audio",
    "example": "“Stay quiet 🔈”; “Low volume 🔈”",
    "category": "Symbols",
    "related": [
      "⚜️",
      "⏸️",
      "7️⃣",
      "4️⃣",
      "🕙",
      "➡️",
      "🟫",
      "🟨"
    ]
  },
  {
    "unicode": "🔇",
    "name": "Muted Speaker",
    "explanation": "Speaker with a red slash.",
    "usage": "Silence, no sound, quiet",
    "example": "“Keep quiet 🔇”; “Muted 🔇”",
    "category": "Symbols",
    "related": [
      "♻️",
      "↘️",
      "⤵️",
      "🕦",
      "2️⃣",
      "4️⃣",
      "♑",
      "🕢"
    ]
  },
  {
    "unicode": "📯",
    "name": "Postal Horn",
    "explanation": "European style post horn.",
    "usage": "Mail, alerts, tradition",
    "example": "“The horn sounds 📯”; “Traditional alert 📯”",
    "category": "Symbols",
    "related": [
      "🔚",
      "🏴",
      "♿",
      "🟢",
      "5️⃣",
      "🌈",
      "🟡",
      " Gemini"
    ]
  },
  {
    "unicode": "🔔",
    "name": "Bell",
    "explanation": "Golden ringing bell.",
    "usage": "Alerts, notifications, sound",
    "example": "“Ding dong! 🔔”; “Notification 🔔”",
    "category": "Symbols",
    "related": [
      "🗃️",
      "🔉",
      "⚕️",
      "🏳️",
      "🔊",
      "🚼",
      "🟩",
      "🟨"
    ]
  },
  {
    "unicode": "🔕",
    "name": "Bell with Slash",
    "explanation": "No sound or notifications bell.",
    "usage": "Silence, focus, do not disturb",
    "example": "“Do not disturb 🔕”; “Silence please 🔕”",
    "category": "Symbols",
    "related": [
      "☢️",
      "📯",
      "♐",
      "☪️",
      "🕥",
      "🟩",
      "🕜",
      "🕧"
    ]
  },
  {
    "unicode": "☸️",
    "name": "Wheel of Dharma",
    "explanation": "Symbol of Buddhism.",
    "usage": "Spirituality, dharma, peace",
    "example": "“Wheel of Dharma ☸️”; “Peaceful mind ☸️”",
    "category": "Symbols",
    "related": [
      "🔊",
      "🚺",
      "🕤",
      "⚡",
      "⏹️",
      "4️⃣",
      "🕞",
      "♍"
    ]
  },
  {
    "unicode": "🕉️",
    "name": "Om",
    "explanation": "Sacred sound and spiritual symbol in Hinduism.",
    "usage": "Meditation, spirituality, yoga",
    "example": "“Om... 🕉️”; “Zen moment 🕉️”",
    "category": "Symbols",
    "related": [
      "⭕",
      "⚡",
      "🔕",
      "🚻",
      "♋",
      "☪️",
      "🟪",
      "☑️"
    ]
  },
  {
    "unicode": "✡️",
    "name": "Star of David",
    "explanation": "Symbol of Jewish identity and Judaism.",
    "usage": "Judaism, Israel, faith",
    "example": "“Star of David ✡️”; “Faith ✡️”",
    "category": "Symbols",
    "related": [
      "🗓️",
      "🔟",
      "↙️",
      "☪️",
      "🟡",
      "🕑",
      "🕦",
      "🚯"
    ]
  },
  {
    "unicode": "🔯",
    "name": "Dotted Six-Pointed Star",
    "explanation": "Unique star symbol.",
    "usage": "Spirituality, magic, star",
    "example": "“Mystic star 🔯”; “Ancient symbol 🔯”",
    "category": "Symbols",
    "related": [
      "🏧",
      "🔚",
      "📯",
      "📆",
      "2️⃣",
      "❄️",
      "🔔",
      "🕛"
    ]
  },
  {
    "unicode": "🕎",
    "name": "Menorah",
    "explanation": "Seven-branched candelabrum.",
    "usage": "Hanukkah, Judaism, light",
    "example": "“Festival of lights 🕎”; “Hanukkah 🕎”",
    "category": "Symbols",
    "related": [
      "☸️",
      "♈",
      "🔜",
      "⛔",
      "📛",
      "⚪",
      "🌟",
      "🚭"
    ]
  },
  {
    "unicode": "☯️",
    "name": "Yin Yang",
    "explanation": "Balance of opposites in Chinese philosophy.",
    "usage": "Balance, peace, harmony",
    "example": "“Finding balance ☯️”; “Harmony ☯️”",
    "category": "Symbols",
    "related": [
      "🕛",
      "🕐",
      "☑️",
      "🔝",
      "♋",
      "📅",
      "🕣",
      "🟢"
    ]
  },
  {
    "unicode": "✝️",
    "name": "Latin Cross",
    "explanation": "Symbol of Christianity.",
    "usage": "Faith, Christianity, church",
    "example": "“Blessings ✝️”; “Faith ✝️”",
    "category": "Symbols",
    "related": [
      "⏪",
      "🕓",
      "❄️",
      "☦️",
      "⚪",
      "🟧",
      "🔵",
      "🧿"
    ]
  },
  {
    "unicode": "☪️",
    "name": "Star and Crescent",
    "explanation": "Symbol of Islam.",
    "usage": "Islam, faith, tradition",
    "example": "“Ramadan Kareem ☪️”; “Faith ☪️”",
    "category": "Symbols",
    "related": [
      "📅",
      "🌈",
      "🏧",
      "🔉",
      "🕛",
      "💎",
      "↘️",
      "⏩"
    ]
  },
  {
    "unicode": "☦️",
    "name": "Orthodox Cross",
    "explanation": "Symbol of Orthodox Christianity.",
    "usage": "Faith, tradition, church",
    "example": "“Orthodox faith ☦️”; “Ancient Cross ☦️”",
    "category": "Symbols",
    "related": [
      "♿",
      "🕖",
      "🔇",
      "♓",
      "✔️",
      "🟦",
      "🕐",
      "🪬"
    ]
  },
  {
    "unicode": "🛐",
    "name": "Place of Worship",
    "explanation": "A person kneeling under a roof.",
    "usage": "Prayer, respect, location",
    "example": "“Place of prayer 🛐”; “Respectful silence 🛐”",
    "category": "Symbols",
    "related": [
      "🕒",
      "▶️",
      "🔈",
      "⬅️",
      "↗️",
      "🟦",
      "🗓️",
      "🔕"
    ]
  },
  {
    "unicode": "⛎",
    "name": "Ophiuchus",
    "explanation": "The thirteenth zodiac sign.",
    "usage": "Astrology, mystery, serpent bearer",
    "example": "“The 13th sign ⛎”; “Mysterious Ophiuchus ⛎”",
    "category": "Symbols",
    "related": [
      "📊",
      "🕔",
      "🕒",
      "⛔",
      "♉",
      "📋",
      "8️⃣",
      "🚻"
    ]
  },
  {
    "unicode": "🛶",
    "name": "Canoe",
    "explanation": "Small narrow boat.",
    "usage": "Outdoors, lake, paddling",
    "example": "“Lake day 🛶”; “Paddling away 🛶”",
    "category": "Travel",
    "related": [
      "🏔️",
      "cable",
      "🚢",
      "🚁",
      "🏟️",
      "⛈️",
      "🚗",
      "🛥️"
    ]
  },
  {
    "unicode": "🚤",
    "name": "Speedboat",
    "explanation": "Fast motor-driven boat.",
    "usage": "Summer fun, speed, ocean",
    "example": "“Fast on the water 🚤”; “Lake trip 🚤”",
    "category": "Travel",
    "related": [
      "🏨",
      "🚜",
      "🏡",
      "⛈️",
      "🚎",
      "🏣",
      "🚈",
      "🚘"
    ]
  },
  {
    "unicode": "🛥️",
    "name": "Motor Boat",
    "explanation": "Casual motor boat.",
    "usage": "Lake day, fishing, relaxing",
    "example": "“Boat trip 🛥️”; “Fishing day 🛥️”",
    "category": "Travel",
    "related": [
      "🚈",
      "🛶",
      "✈️",
      "🚗",
      "⛅",
      "🚋",
      "🚏",
      "🌎"
    ]
  },
  {
    "unicode": "⚓",
    "name": "Anchor",
    "explanation": "Strong metal anchor.",
    "usage": "Stability, ocean, navy",
    "example": "“Stay grounded ⚓”; “Nautical vibes ⚓”",
    "category": "Travel",
    "related": [
      "cable",
      "🚲",
      "🚚",
      "🌤️",
      "⛽",
      "🚏",
      "🚖",
      "🌑"
    ]
  },
  {
    "unicode": "🦬",
    "name": "Bison",
    "explanation": "Large North American bison or buffalo.",
    "usage": "Power, nature, wildlife",
    "example": "“Great plains giant 🦬”; “Wildlife 🦬”",
    "category": "Animals",
    "related": [
      "🦨",
      "🐏",
      "🐿️",
      "🦇",
      "🐣",
      "🐓",
      "🐅",
      "🐫"
    ]
  },
  {
    "unicode": "🦭",
    "name": "Seal",
    "explanation": "Sea dwelling pinniped.",
    "usage": "Cute, water life, nature",
    "example": "“Barking seal 🦭”; “Ocean cutie 🦭”",
    "category": "Animals",
    "related": [
      "🐺",
      "🐹",
      "🦮",
      "🐙",
      "🦖",
      "🦀",
      "🐯",
      "🐿️"
    ]
  },
  {
    "unicode": "🦯",
    "name": "White Cane",
    "explanation": "Cane for visually impaired people.",
    "usage": "Accessibility, independence, support",
    "example": "“Navigating safely 🦯”; “Accessibility 🦯”",
    "category": "Objects",
    "related": [
      "⚖️",
      "⛪",
      "👝",
      "🏍️",
      "👢",
      "🧗♂️",
      "🖍️",
      "📻"
    ]
  },
  {
    "unicode": "🦲",
    "name": "Bald",
    "explanation": "Human hair style: bald.",
    "usage": "Identity, fashion, looks",
    "example": "“Shaved head 🦲”; “Bold move 🦲”",
    "category": "Emotions",
    "related": [
      "🩶",
      "🫣",
      "🙀",
      "💏",
      "🕺",
      "😎",
      "🕵️",
      "🏃♀️"
    ]
  },
  {
    "unicode": "🔗",
    "name": "Link",
    "explanation": "Two metal links connected.",
    "usage": "Connections, hyper-links, strength",
    "example": "“Add a link 🔗”; “Strong connection 🔗”",
    "category": "Objects",
    "related": [
      "🪣",
      "🖍️",
      "🧦",
      "📍",
      "🏍️",
      "🚴♀️",
      "🧻",
      "🔦"
    ]
  },
  {
    "unicode": "🚬",
    "name": "Cigarette",
    "explanation": "Burning cigarette.",
    "usage": "Smoking, health warning, grit",
    "example": "“Smoke break 🚬”; “Health alert 🚬”",
    "category": "Objects",
    "related": [
      "🎒",
      "🧭",
      "🚽",
      "👝",
      "📓",
      "🧼",
      "🖱️",
      "🧴"
    ]
  },
  {
    "unicode": "⚰️",
    "name": "Coffin",
    "explanation": "Traditional burial coffin.",
    "usage": "Memory, spooky, loss",
    "example": "“Rest in peace ⚰️”; “Halloween ⚰️”",
    "category": "Objects",
    "related": [
      "⚙️",
      "🛀",
      "📝",
      "📗",
      "🗜️",
      "🕳️",
      "📓",
      "👛"
    ]
  },
  {
    "unicode": "⚱️",
    "name": "Funeral Urn",
    "explanation": "Vessel for ashes.",
    "usage": "Memory, loss, peace",
    "example": "“Fond memories ⚱️”; “Resting place ⚱️”",
    "category": "Objects",
    "related": [
      "📀",
      "💻",
      "👕",
      "👖",
      "🤽♀️",
      "💰",
      "🖍️",
      "👞"
    ]
  },
  {
    "unicode": "🪬",
    "name": "Hamsa",
    "explanation": "Hand of Fatima symbol.",
    "usage": "Protection, faith, tradition",
    "example": "“Hamsa hand 🪬”; “Protected 🪬”",
    "category": "Symbols",
    "related": [
      "🕙",
      "🟥",
      "🟩",
      "♏",
      "◀️",
      "📯",
      "1️⃣",
      "🕡"
    ]
  },
  {
    "unicode": "0️⃣",
    "name": "Keycap Digit Zero",
    "explanation": "Number zero symbol.",
    "usage": "Numbers, counting, lists",
    "example": "“Number zero 0️⃣”; “Starting point 0️⃣”",
    "category": "Symbols",
    "related": [
      "📊",
      "⬅️",
      "🕙",
      "🚺",
      "🗃️",
      "🕕",
      "🚫",
      "🎌"
    ]
  },
  {
    "unicode": "1️⃣",
    "name": "Keycap Digit One",
    "explanation": "Number one symbol.",
    "usage": "Numbers, winning, first place",
    "example": "“Number one 1️⃣”; “First place 1️⃣”",
    "category": "Symbols",
    "related": [
      "🚼",
      "🔕",
      "☪️",
      "💧",
      "🔈",
      "↗️",
      "2️⃣",
      "♎"
    ]
  },
  {
    "unicode": "2️⃣",
    "name": "Keycap Digit Two",
    "explanation": "Number two symbol.",
    "usage": "Numbers, options, second place",
    "example": "“Number two 2️⃣”; “Option two 2️⃣”",
    "category": "Symbols",
    "related": [
      "🏧",
      "⏩",
      "💧",
      "🌠",
      "✔️",
      "🔕",
      "🟪",
      "🔟"
    ]
  },
  {
    "unicode": "3️⃣",
    "name": "Keycap Digit Three",
    "explanation": "Number three symbol.",
    "usage": "Numbers, lists, third place",
    "example": "“Number three 3️⃣”; “Step three 3️⃣”",
    "category": "Symbols",
    "related": [
      "❄️",
      "🕘",
      "📊",
      "🟧",
      "🏧",
      "♎",
      "🕚",
      "☦️"
    ]
  },
  {
    "unicode": "4️⃣",
    "name": "Keycap Digit Four",
    "explanation": "Number four symbol.",
    "usage": "Numbers, counting",
    "example": "“Number four 4️⃣”; “Four items 4️⃣”",
    "category": "Symbols",
    "related": [
      "🕢",
      "♐",
      "🕔",
      "0️⃣",
      "☪️",
      "♍",
      "🟢",
      "☣️"
    ]
  },
  {
    "unicode": "5️⃣",
    "name": "Keycap Digit Five",
    "explanation": "Number five symbol.",
    "usage": "Numbers, counting, high five vibes",
    "example": "“Number five 5️⃣”; “Top five 5️⃣”",
    "category": "Symbols",
    "related": [
      "🌟",
      "⬛",
      "☸️",
      "◀️",
      "▶️",
      "🗄️",
      "⏫",
      "🔙"
    ]
  },
  {
    "unicode": "6️⃣",
    "name": "Keycap Digit Six",
    "explanation": "Number six symbol.",
    "usage": "Numbers, counting",
    "example": "“Number six 6️⃣”; “Rule six 6️⃣”",
    "category": "Symbols",
    "related": [
      "🕛",
      "🔚",
      "🕝",
      "🕖",
      "🕐",
      "♎",
      "🟫",
      "9️⃣"
    ]
  },
  {
    "unicode": "7️⃣",
    "name": "Keycap Digit Seven",
    "explanation": "Number seven symbol.",
    "usage": "Numbers, luck, counting",
    "example": "“Lucky seven 7️⃣”; “Number seven 7️⃣”",
    "category": "Symbols",
    "related": [
      "⏬",
      "🟥",
      "⬜",
      "🔵",
      "🔙",
      "❌",
      "🔘",
      " Gemini"
    ]
  },
  {
    "unicode": "8️⃣",
    "name": "Keycap Digit Eight",
    "explanation": "Number eight symbol.",
    "usage": "Numbers, counting",
    "example": "“Number eight 8️⃣”; “Eight ball 8️⃣”",
    "category": "Symbols",
    "related": [
      "💎",
      "❌",
      "✅",
      "🌀",
      "🔳",
      "🔔",
      "⏪",
      "⬛"
    ]
  },
  {
    "unicode": "9️⃣",
    "name": "Keycap Digit Nine",
    "explanation": "Number nine symbol.",
    "usage": "Numbers, counting",
    "example": "“Number nine 9️⃣”; “Final countdown 9️⃣”",
    "category": "Symbols",
    "related": [
      "🕑",
      "🚼",
      "0️⃣",
      "7️⃣",
      "⬅️",
      "🚫",
      "🗃️",
      "✔️"
    ]
  },
  {
    "unicode": "🔟",
    "name": "Keycap Digit Ten",
    "explanation": "Number ten symbol.",
    "usage": "Numbers, perfect score, top ten",
    "example": "“Perfect ten 🔟”; “Top ten 🔟”",
    "category": "Symbols",
    "related": [
      "🪬",
      "🕗",
      "🌟",
      "0️⃣",
      "🚩",
      "🔝",
      "♍",
      "🏳️"
    ]
  },
  {
    "unicode": "🏧",
    "name": "ATM Sign",
    "explanation": "Automated Teller Machine sign.",
    "usage": "Money, banking, cash",
    "example": "“Need an ATM 🏧”; “Cash machine 🏧”",
    "category": "Symbols",
    "related": [
      "🕗",
      "⬛",
      "❎",
      "⏬",
      "🕡",
      "7️⃣",
      "🕕",
      "✔️"
    ]
  },
  {
    "unicode": "🚮",
    "name": "Litter in Bin Sign",
    "explanation": "Sign for throwing trash away.",
    "usage": "Cleanliness, rules, environment",
    "example": "“Trash bin 🚮”; “Keep it clean 🚮”",
    "category": "Symbols",
    "related": [
      "🟫",
      "7️⃣",
      "🌈",
      "🕙",
      "🏴",
      "♍",
      "🔉",
      "🕧"
    ]
  },
  {
    "unicode": "🚰",
    "name": "Potable Water",
    "explanation": "Sign for drinking water.",
    "usage": "Thirst, hydration, utilities",
    "example": "“Drinking water 🚰”; “Hydration station 🚰”",
    "category": "Symbols",
    "related": [
      "9️⃣",
      "📉",
      "📆",
      "☯️",
      "⛔",
      "🕓",
      "🗃️",
      "🚼"
    ]
  },
  {
    "unicode": "🚼",
    "name": "Baby Symbol",
    "explanation": "Sign for babies or changing room.",
    "usage": "Family, baby, service",
    "example": "“Changing station 🚼”; “Baby zone 🚼”",
    "category": "Symbols",
    "related": [
      "📅",
      "🏴",
      "⏬",
      "🚩",
      "⏹️",
      "🕑",
      "📇",
      "🔉"
    ]
  }
];
