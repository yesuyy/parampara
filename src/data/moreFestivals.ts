import type { Festival } from './festivals'
import { festivals as mainFestivals } from './festivals'

const additionalFestivals: Festival[] = [
  {
    id: 'janmashtami',
    name: 'Janmashtami',
    nameDevanagari: 'जन्माष्टमी',
    alternateNames: ['Krishna Jayanti', 'Gokulashtami'],
    oneLiner: 'The joyful celebration of Lord Krishna\'s birth at midnight.',
    primaryStates: ['Pan-Indian', 'Uttar Pradesh', 'Gujarat', 'Maharashtra'],
    dateRange: 'August-September',
    date2026: 'August 15, 2026',
    lunarDate: 'Ashtami of Krishna Paksha in Bhadrapada',
    image: '🦚',
    color: 'from-blue-600 to-indigo-700',

    storyFull: `The story of Krishna's birth begins with a prophecy. Kamsa, the cruel king of Mathura, learned that the eighth son of his cousin Devaki would destroy him. In fear, Kamsa imprisoned Devaki and Vasudeva, killing each of their children.

When the eighth child was born on a dark stormy night, Vasudeva's chains fell away and prison doors opened. He carried baby Krishna across the Yamuna River, where the waters parted before him. He reached Gokul and exchanged Krishna with Nanda and Yashoda's newborn daughter.

Krishna grew up in Gokul surrounded by love, his childhood filled with divine mischief—stealing butter, playing the flute, and protecting his community. Eventually, he returned to Mathura and defeated Kamsa.`,

    storyChildren: `Once upon a time, there was a mean king named Kamsa who locked up his cousin Devaki. He was scared because someone said her eighth baby would defeat him.

When baby number eight was born on a dark, stormy night, something magical happened! The baby was Lord Krishna. All the locks on the prison opened by themselves!

Krishna's father carried baby Krishna through the rain. The river parted to let him through, and a giant snake appeared like an umbrella to keep the baby dry!

Krishna grew up with kind parents named Nanda and Yashoda. Little Krishna loved to steal butter! He also played the most beautiful music on his flute.

On Janmashtami, we celebrate Krishna's birthday by singing and staying up until midnight—the exact time he was born!`,

    howWeCelebrate: `Devotees fast throughout the day, breaking their fast after midnight. Jhankis (tableaux) depicting Krishna's life are created in homes and temples.

At midnight, a small idol of baby Krishna is bathed in milk, honey, and yogurt, then dressed in new clothes. The cradle is rocked while songs are sung.

In Maharashtra, the Dahi Handi tradition features teams forming human pyramids to break pots filled with buttermilk, reenacting Krishna's butter-stealing adventures.`,

    whatKidsCanDo: [
      'Stay up until midnight for Krishna\'s birthday',
      'Dress up as baby Krishna',
      'Watch or participate in Dahi Handi',
      'Make butter as an offering',
      'Learn Krishna bhajans and songs'
    ],

    specialFoods: [
      'Makhan Mishri (fresh butter with sugar)',
      'Panjiri (sweet mixture for prasad)',
      'Kheer (rice pudding)',
      'Peda (milk sweets)'
    ],

    regionalVariations: [
      { state: 'Maharashtra', description: 'Dahi Handi with human pyramids reaching 9-10 tiers high.' },
      { state: 'Mathura & Vrindavan', description: 'The most sacred celebrations with week-long festivities.' }
    ],

    sources: ['Encyclopædia Britannica', 'ISKCON documentation']
  },

  {
    id: 'raksha-bandhan',
    name: 'Raksha Bandhan',
    nameDevanagari: 'रक्षा बंधन',
    alternateNames: ['Rakhi', 'Brother-Sister Day'],
    oneLiner: 'The sacred celebration of the bond between brothers and sisters.',
    primaryStates: ['Pan-Indian (especially North India)', 'Uttar Pradesh', 'Rajasthan'],
    dateRange: 'August',
    date2026: 'August 9, 2026',
    lunarDate: 'Purnima of Shravan',
    image: '🎀',
    color: 'from-pink-500 to-rose-500',

    storyFull: `Raksha Bandhan celebrates the protective relationship between siblings through the act of tying a thread.

One story tells of Draupadi and Krishna. When Krishna cut his finger, Draupadi immediately tore a strip from her sari and bandaged his wound. Touched by her care, Krishna promised to protect her always. Years later, when Draupadi was being disrobed, Krishna miraculously provided endless cloth.

The word "Raksha" means protection, and "Bandhan" means bond. When a sister ties the rakhi on her brother's wrist, she prays for his well-being. When a brother accepts the rakhi, he promises to protect and support his sister.`,

    storyChildren: `Raksha Bandhan is a special day for brothers and sisters! "Raksha" means protection and "Bandhan" means a bond.

Here's how it works: Sisters tie a colorful thread called a rakhi around their brother's wrist. The brother promises to always protect and help his sister. Then the brother gives his sister a gift!

There's a beautiful story: Long ago, Lord Krishna cut his finger. His friend Draupadi quickly tore a piece of her dress and wrapped it around his finger.

Krishna was so touched! He promised, "I will always protect you, just like a brother should." And he kept that promise forever.

Even if you don't have a brother or sister, you can celebrate with cousins or close friends!`,

    howWeCelebrate: `Sisters buy or make rakhis decorated with beads and colors. Brothers prepare gifts.

The sister performs a small aarti, applies a tilak on her brother's forehead, ties the rakhi on his right wrist, and feeds him sweets. The brother then gives her a gift.

When siblings live far apart, rakhis are mailed in advance so they can celebrate over video calls.`,

    whatKidsCanDo: [
      'Make handmade rakhis with craft supplies',
      'Tie rakhi on brother/cousin\'s wrist',
      'Help prepare sweets for the ceremony',
      'Video call distant siblings to celebrate'
    ],

    specialFoods: [
      'Barfi (milk-based fudge)',
      'Gulab Jamun',
      'Kheer (rice pudding)',
      'Coconut Ladoo'
    ],

    regionalVariations: [
      { state: 'Western India', description: 'Also Narali Purnima when fishermen offer coconuts to the sea.' },
      { state: 'Rajasthan', description: 'Strong traditions with elaborate celebrations and valuable gifts.' }
    ],

    sources: ['Encyclopædia Britannica', 'Ministry of Culture, Government of India']
  },

  {
    id: 'dussehra',
    name: 'Dussehra',
    nameDevanagari: 'दशहरा',
    alternateNames: ['Vijayadashami', 'Dasara'],
    oneLiner: 'The triumphant tenth day celebrating Rama\'s victory over Ravana.',
    primaryStates: ['Pan-Indian', 'Delhi', 'Karnataka', 'Himachal Pradesh'],
    dateRange: 'September-October',
    date2026: 'October 1, 2026',
    lunarDate: 'Dashami of Shukla Paksha in Ashwin',
    image: '🏹',
    color: 'from-amber-600 to-red-600',

    storyFull: `Dussehra celebrates the victory of Lord Rama over the ten-headed demon king Ravana—the climax of the epic Ramayana.

For nine nights, Rama battled Ravana's army. On the tenth day, Rama and Ravana faced each other directly. Despite his ten heads and twenty arms, Ravana fell to Rama's divine arrow containing the power of the sun, wind, and fire.

Dussehra also marks Goddess Durga's victory over Mahishasura. In Bengal, this is when Durga is bid farewell, her idols immersed in water as she returns to her husband Shiva.

Both stories share a truth: Evil cannot stand against righteousness. Good must persist through struggle before victory comes.`,

    storyChildren: `Dussehra is the day we celebrate good defeating evil!

Remember Rama, the prince who rescued his wife Sita from the demon king Ravana? Ravana had TEN HEADS! He was very powerful and very smart. But he did a bad thing when he took Sita away.

For nine days and nights, Rama and his army fought against Ravana. On the tenth day, Rama faced Ravana himself. With a special arrow powered by the sun and wind, Rama defeated Ravana once and for all!

That's why on Dussehra, we make HUGE statues of Ravana and burn them with fireworks! BOOM! The flames remind us that good will always win in the end.`,

    howWeCelebrate: `In North India, the nine nights feature Ramlila—dramatic performances of the Ramayana. On Dussehra evening, enormous effigies of Ravana are stuffed with firecrackers and set ablaze.

In Mysore, Karnataka, the Palace is illuminated with nearly 100,000 lights. The decorated royal elephant leads a grand procession through the city.

In Bengal, Dussehra is Dashami—the day Goddess Durga departs with Sindoor Khela before the idols are immersed.`,

    whatKidsCanDo: [
      'Watch Ramlila performances',
      'See the burning of Ravana effigies',
      'Visit pandals or decorated areas',
      'Participate in Ayudha Puja (worship of tools)'
    ],

    specialFoods: [
      'Jalebi (often paired with Fafda)',
      'Kheer (rice pudding)',
      'Mysore Pak (in Karnataka)',
      'Fair foods like samosa and chaat'
    ],

    regionalVariations: [
      { state: 'Delhi & North India', description: 'Massive Ravana effigy burning at Ramlila Maidan.' },
      { state: 'Mysore', description: 'Grand 10-day festival with illuminated palace and elephant procession.' },
      { state: 'Kullu', description: 'Unique week-long celebration with 200+ local deities gathering.' }
    ],

    sources: ['Encyclopædia Britannica', 'State Tourism Boards']
  },

  {
    id: 'ugadi',
    name: 'Ugadi',
    nameDevanagari: 'उगादि',
    alternateNames: ['Gudi Padwa', 'Telugu New Year'],
    oneLiner: 'The New Year festival of South India celebrating new beginnings with bitter and sweet traditions.',
    primaryStates: ['Andhra Pradesh', 'Telangana', 'Karnataka', 'Maharashtra'],
    dateRange: 'March-April',
    date2026: 'March 29, 2026',
    lunarDate: 'Chaitra Shukla Pratipada',
    image: '🌿',
    color: 'from-green-500 to-emerald-600',

    storyFull: `Ugadi marks the beginning of a new year—the moment when Brahma began the work of creation. The name comes from "Yuga" (age) and "Adi" (beginning).

The Panchanga (almanac) reading is central to Ugadi. Priests read predictions for the coming year.

In Maharashtra, the same day is Gudi Padwa. The "Gudi" is a bamboo pole topped with a copper pot, draped with silk cloth and decorated with neem leaves.

The most distinctive tradition is Ugadi Pachadi—a mixture of six tastes: sweet, sour, bitter, salty, pungent, and tangy. This represents life itself, which brings all flavors.`,

    storyChildren: `Happy New Year! Well, a special kind of New Year called Ugadi!

People noticed that in spring, trees grow new leaves and everything feels fresh. They decided THIS was the perfect time to celebrate a new year!

The most interesting part is a special dish called Ugadi Pachadi. It has SIX different tastes mixed together: sweet, sour, bitter, salty, spicy, and tangy!

Why eat something with bitter stuff? Here's the beautiful reason: Life isn't always sweet. Sometimes things are hard. But if we're ready for all the different "tastes" life brings, we can handle anything!

In Maharashtra, people put up a special flag called a Gudi—a tall stick with a pot on top, decorated with flowers.`,

    howWeCelebrate: `Houses are cleaned and decorated with fresh mango leaf garlands at the entrance. The Gudi is raised in Maharashtra at sunrise.

Morning prayers include the Panchanga Shravanam—listening to the new year's almanac reading.

The Ugadi Pachadi is prepared ceremonially. Each ingredient represents what it symbolizes. New clothes are worn, sweets are distributed, and family gatherings fill the day.`,

    whatKidsCanDo: [
      'Help hang mango leaf garlands at the door',
      'Try the Ugadi Pachadi (even the bitter part!)',
      'Wear new traditional clothes',
      'Help raise the Gudi',
      'Make New Year wishes'
    ],

    specialFoods: [
      'Ugadi Pachadi (the six-taste mixture)',
      'Bobbatlu/Puran Poli (sweet flatbread)',
      'Pulihora (tamarind rice)',
      'Shrikhand and Puri (in Maharashtra)'
    ],

    regionalVariations: [
      { state: 'Andhra Pradesh & Telangana', description: 'Focus on Ugadi Pachadi and Panchanga Shravanam.' },
      { state: 'Maharashtra', description: 'Called Gudi Padwa with the iconic Gudi flag.' }
    ],

    sources: ['Encyclopædia Britannica', 'State cultural departments']
  },

  {
    id: 'baisakhi',
    name: 'Baisakhi',
    nameDevanagari: 'बैसाखी',
    alternateNames: ['Vaisakhi', 'Khalsa Day'],
    oneLiner: 'Punjab\'s harvest festival and the sacred birthday of the Khalsa.',
    primaryStates: ['Punjab', 'Haryana'],
    dateRange: 'April 13 or 14',
    date2026: 'April 13, 2026',
    lunarDate: 'First day of Vaisakh',
    image: '🌾',
    color: 'from-orange-500 to-amber-600',

    storyFull: `Baisakhi is both a harvest festival and a sacred Sikh commemoration.

On Baisakhi 1699, Guru Gobind Singh Ji gathered thousands at Anandpur Sahib. He asked who would give their head for their faith. Five brave men volunteered one by one—the Panj Piare (Five Beloved Ones)—becoming the first members of the Khalsa.

The Guru then asked the Panj Piare to initiate HIM into the Khalsa, demonstrating that all were equal. He gave them the surname Singh (lion) for men and Kaur (princess) for women, erasing caste distinctions.

For Sikhs, Baisakhi commemorates the Khalsa's birth. For all Punjabis, it's a joyous harvest celebration.`,

    storyChildren: `Baisakhi is Punjab's happiest holiday! It's like a harvest party mixed with a very important birthday.

In Punjab, farmers grow lots of wheat. When Baisakhi comes, the wheat is ready! All that golden wheat can be collected. Time to celebrate!

But Baisakhi also has a special meaning for Sikhs. A brave teacher named Guru Gobind Singh wanted to find the most devoted followers. He asked, "Who would give their life for what they believe in?"

FIVE brave men stood up! These were the Panj Piare—the Five Beloved Ones. The Guru made them the first members of the Khalsa—a family of brave, kind people.

The Guru gave everyone the same last name so that everyone would be equal. No one was more important than anyone else!

On Baisakhi, people dance bhangra, wear bright clothes, and share langar (free food for everyone)!`,

    howWeCelebrate: `The day starts with prayers and kirtan. The Golden Temple in Amritsar sees massive gatherings.

Langar—the free community kitchen—operates at full capacity. Everyone sits together and eats the same food.

Bhangra and Gidda dancing fill the streets. Traditional food, wrestling matches, and fairs create a carnival atmosphere.`,

    whatKidsCanDo: [
      'Learn basic bhangra dance moves',
      'Wear bright orange or yellow clothes',
      'Visit a Gurdwara and experience langar',
      'Help serve food to others',
      'Try traditional Punjabi foods'
    ],

    specialFoods: [
      'Makki di Roti (corn flatbread)',
      'Sarson da Saag (mustard greens)',
      'Kadah Prasad (sweet semolina pudding)',
      'Lassi (yogurt drink)',
      'Langar food (dal, vegetables, roti)'
    ],

    regionalVariations: [
      { state: 'Amritsar & Punjab', description: 'Massive gatherings at the Golden Temple and nagar kirtans throughout Punjab.' },
      { state: 'Diaspora', description: 'Sikh communities worldwide organize parades and gurdwara programs.' }
    ],

    sources: ['Encyclopædia Britannica', 'SGPC documentation']
  },

  {
    id: 'bihu',
    name: 'Bihu',
    nameDevanagari: 'बिहू',
    alternateNames: ['Bohag Bihu', 'Assamese New Year'],
    oneLiner: 'Assam\'s vibrant festival celebrating the Assamese New Year with dance, music, and feasting.',
    primaryStates: ['Assam'],
    dateRange: 'April 14-20',
    date2026: 'April 14-20, 2026',
    lunarDate: 'First day of Bohag month',
    image: '🪘',
    color: 'from-red-500 to-orange-500',

    storyFull: `Bihu is Assam's most cherished festival, celebrating the Assamese New Year and the arrival of spring. There are actually three Bihus throughout the year, but Bohag Bihu (Rongali Bihu) in April is the grandest.

Bohag Bihu marks the beginning of the agricultural season when seeds are sown. It's a time of renewal, joy, and community celebration.

The Bihu dance is the heart of the celebration—young men and women perform energetic dances to the rhythm of the dhol (drum) and pepa (buffalo horn pipe). The dances celebrate nature, love, and the joy of life.

Traditional Bihu songs speak of love, nature, and daily life in the Assamese countryside.`,

    storyChildren: `Bihu is Assam's biggest party! It celebrates the Assamese New Year in spring when farmers start planting new crops.

The best part is the Bihu dance! Young people dance to the beat of big drums called dhol. They wear beautiful traditional clothes—women in mekhela chadors (silk dresses) and men in dhoti and gamosa (traditional scarf).

Everyone plays games, sings songs, and eats delicious food. Houses are cleaned and decorated, and people visit each other with gifts and sweets.

The songs talk about love, nature, and happiness. It's a time when everyone feels joyful and excited about the new year ahead!`,

    howWeCelebrate: `Celebrations begin with Goru Bihu (cow Bihu) when cattle are bathed and worshipped. The next day is Manuh Bihu (human Bihu) when people take ritual baths and wear new clothes.

Community Bihu dances are held in open fields, with young people performing traditional dances. Traditional games are played, and feasts are prepared with special Bihu delicacies.

Gamosa (traditional Assamese towels) are exchanged as gifts. Houses are decorated with young mango leaves.`,

    whatKidsCanDo: [
      'Learn Bihu dance steps',
      'Help decorate the house with mango leaves',
      'Wear traditional Assamese clothes',
      'Try Pitha (rice cakes) and other Bihu sweets',
      'Exchange Gamosa with family members'
    ],

    specialFoods: [
      'Pitha (rice cakes in many varieties)',
      'Laru (sweet balls)',
      'Jolpan (traditional snacks)',
      'Masor Tenga (tangy fish curry)',
      'Xaak (green leafy preparations)'
    ],

    regionalVariations: [
      { state: 'Upper Assam', description: 'More elaborate celebrations with stronger agricultural connections.' },
      { state: 'Barak Valley', description: 'Unique local traditions blending with mainstream Bihu celebrations.' }
    ],

    sources: ['Assam Tourism', 'Encyclopædia Britannica']
  }
]

const moreRegionalFestivals: Festival[] = [
  {
    id: 'makar-sankranti',
    name: 'Makar Sankranti',
    nameDevanagari: 'मकर संक्रांति',
    alternateNames: ['Sankranti', 'Uttarayan', 'Maghi'],
    oneLiner: 'The harvest festival marking the sun\'s journey northward, celebrated with kites, sesame sweets, and gratitude.',
    primaryStates: ['Maharashtra', 'Gujarat', 'Andhra Pradesh', 'Telangana', 'Karnataka', 'Rajasthan', 'Bihar', 'Uttar Pradesh'],
    dateRange: 'January 14-15',
    date2026: 'January 14, 2026',
    lunarDate: 'When sun enters Capricorn (Makara)',
    image: '🪁',
    color: 'from-sky-500 to-orange-500',

    storyFull: `Makar Sankranti celebrates the sun's northward journey (Uttarayan) - a cosmic event that marks the end of winter's darkness and the beginning of longer, warmer days. This is one of the few Hindu festivals based on the solar calendar rather than the lunar one.

The word "Sankranti" means transition or movement. When the sun moves from Sagittarius (Dhanu) to Capricorn (Makara), it begins its six-month journey northward. In Hindu cosmology, this northward path is considered auspicious - it's believed the gates of heaven open during this period.

There's a beautiful story from the Mahabharata. The great warrior Bhishma, who had the boon to choose his time of death, lay wounded on a bed of arrows. He waited for the sun to begin its northward journey before departing from this world, knowing Uttarayan was the most auspicious time to leave one's body.

Sankranti is deeply connected to harvest. Farmers celebrate the first harvest of the season - rice, sugarcane, and winter crops. The festival honors the sun god Surya, who makes all growth possible, and expresses gratitude for the earth's bounty.

The tradition of flying kites comes from the desire to be closer to the sun, to celebrate its return to strength. In Gujarat, the entire sky fills with kites of every color, and friendly battles rage across rooftops as people try to cut each other's strings.`,

    storyChildren: `Have you ever noticed how winter days are short and summer days are long? Makar Sankranti celebrates the day when the sun starts making the days longer again!

Imagine the sun is on a big journey across the sky. For half the year, it travels south, and days get shorter and colder. But on Sankranti, the sun turns around and starts traveling north! Days begin to get longer and warmer. Hooray!

Long ago, there was a very brave warrior named Bhishma. He could choose when he would go to heaven. He waited and waited until this special day when the sun turned north, because it was the most wonderful time to begin a new journey.

Farmers are especially happy on Sankranti because their crops are ready! All the rice and sugarcane they planted is now grown. Time to celebrate and say thank you to the sun for helping everything grow.

And the best part? KITES! In many places, everyone flies colorful kites on Sankranti. The sky fills with hundreds of kites - red, yellow, blue, green - all dancing in the wind. It's like the whole sky is having a party!

People also eat yummy sesame and jaggery sweets. There's a saying: "Til gul ghya, god god bola" - which means "Eat these sweets and speak sweet words!"`,

    howWeCelebrate: `Sankranti celebrations vary beautifully across India, but common threads of kites, sesame sweets, and harvest gratitude unite them all.

The morning begins with ritual baths, often in sacred rivers. Millions gather at the Ganges, Yamuna, and Godavari for holy dips. In Maharashtra and Karnataka, married women exchange haldi-kumkum (turmeric and vermillion) and gifts with other married women, strengthening community bonds.

Kite flying transforms Gujarat and Rajasthan into aerial battlegrounds. Families stock up on kites and "manja" (glass-coated string) for weeks beforehand. The competition to cut others' kites while keeping your own aloft creates day-long excitement. Rooftops become command centers, and the cry "Kai Po Che!" (I cut yours!) echoes across cities.

The exchange of til-gul (sesame-jaggery) sweets is universal. These tiny treats represent the sweetening of relationships - you offer them with wishes for good words and warm feelings in the coming year.

In Andhra Pradesh and Telangana, Sankranti is a three-day festival called Pongal-Bhogi-Sankranti, with bonfires, new clothes, and elaborate kolam designs. In Punjab, this day is Lohri, celebrated with bonfires and dancing.`,

    whatKidsCanDo: [
      'Fly kites with family and friends',
      'Help make or decorate kites',
      'Try making til-gul ladoos with an adult',
      'Share sweets with neighbors saying "Til gul ghya, god god bola"',
      'Draw colorful rangoli/kolam designs',
      'Watch the sunrise on this special day',
      'Learn to say "Happy Sankranti" in different Indian languages'
    ],

    specialFoods: [
      'Til Gul (sesame-jaggery balls) - Maharashtra',
      'Undhiyu (mixed vegetable curry) - Gujarat',
      'Chikki (sesame brittle)',
      'Puran Poli - Maharashtra',
      'Ellu Bella (sesame-coconut mix) - Karnataka',
      'Ariselu (rice and jaggery sweets) - Andhra',
      'Gajak (sesame candy) - North India',
      'Khichdi with ghee - UP/Bihar',
      'Sarson ka Saag with Makki Roti - Punjab'
    ],

    sources: ['Encyclopædia Britannica', 'State Tourism Departments']
  }
]

export const allFestivals: Festival[] = [...mainFestivals, ...additionalFestivals, ...moreRegionalFestivals]

export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh'
]

export function getFestivalsByState(state: string): Festival[] {
  return allFestivals.filter(f => 
    f.primaryStates.includes(state) || 
    f.primaryStates.includes('Pan-Indian')
  )
}

export function getUpcomingFestivals(): Festival[] {
  // In a real app, this would calculate based on actual dates
  // For now, return festivals in a logical order
  return allFestivals.slice(0, 5)
}

export function getFestivalById(id: string): Festival | undefined {
  return allFestivals.find(f => f.id === id)
}
