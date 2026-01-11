export interface Festival {
  id: string
  name: string
  nameDevanagari?: string
  alternateNames?: string[]
  oneLiner: string
  primaryStates: string[]
  dateRange: string
  date2026?: string
  lunarDate?: string
  image: string
  color: string
  storyFull: string
  storyChildren: string
  howWeCelebrate: string
  whatKidsCanDo: string[]
  specialFoods: string[]
  regionalVariations?: { state: string; description: string }[]
  deeperContext?: string
  mantras?: { text: string; meaning: string }[]
  sources: string[]
}

export const festivals: Festival[] = [
  {
    id: 'diwali',
    name: 'Diwali',
    nameDevanagari: 'दीवाली',
    alternateNames: ['Deepavali', 'Festival of Lights'],
    oneLiner: 'The festival of lights celebrating the triumph of good over evil and light over darkness.',
    primaryStates: ['Pan-Indian', 'Gujarat', 'Maharashtra', 'Uttar Pradesh', 'West Bengal'],
    dateRange: 'October-November',
    date2026: 'October 20, 2026',
    lunarDate: 'Amavasya (New Moon) of Kartik',
    image: '🪔',
    color: 'from-amber-500 to-orange-600',
    
    storyFull: `Diwali marks several sacred events depending on where in India your family comes from. The most widely celebrated story is the return of Lord Rama to Ayodhya after fourteen years of exile.

Prince Rama, the eldest son of King Dasharatha, was sent into exile due to a promise his father had made. Along with his devoted wife Sita and loyal brother Lakshmana, Rama lived in the forests for many years. During this time, the demon king Ravana kidnapped Sita and took her to Lanka.

With the help of Hanuman and an army of devoted animals, Rama waged a great battle against Ravana. After defeating the demon king and rescuing Sita, they finally returned home. The people of Ayodhya lit thousands of oil lamps (diyas) to welcome their beloved prince home on a dark new moon night.

In South India, Diwali celebrates a different story: the defeat of the demon Narakasura by Lord Krishna. In Bengal, Diwali night is dedicated to Goddess Kali. Each of these stories shares a common truth: light overcomes darkness, good overcomes evil.`,

    storyChildren: `Long, long ago, there was a prince named Rama. He was kind, brave, and loved by everyone. But one day, he had to leave his home and live in the forest for many years.

While Rama was in the forest with his wife Sita and brother Lakshmana, something terrible happened. A mean demon king named Ravana took Sita away! 

With help from his friend Hanuman, a very strong and clever monkey, Rama went to rescue Sita. After a big battle, Rama won! He defeated Ravana and brought Sita back safely.

Finally, Rama could go home. It was nighttime and very dark outside. So everyone lit little oil lamps called diyas to welcome Rama home. The whole city sparkled with thousands of tiny lights.

That's why we celebrate Diwali—we light lamps to remember that good always wins over bad!`,

    howWeCelebrate: `Diwali is celebrated over five days. Families begin preparing weeks in advance, cleaning their homes thoroughly, shopping for new clothes, and preparing sweets.

On Diwali day, homes are decorated with rangoli—beautiful patterns made on the floor using colored powders or flower petals. As evening falls, families perform Lakshmi Puja. Diyas are lit and placed throughout the home—on windowsills, doorsteps, and in every room.

The exchange of sweets and gifts with neighbors and family is central to Diwali. Children often receive new clothes and sometimes small amounts of money.`,

    whatKidsCanDo: [
      'Help make rangoli designs at the entrance of your home',
      'Light diyas (with adult supervision) and place them around the house',
      'Help distribute sweets to neighbors and friends',
      'Wear new clothes and visit relatives',
      'Make Diwali cards for grandparents or teachers',
      'Help clean and decorate the house before Diwali'
    ],

    specialFoods: [
      'Gulab Jamun (sweet milk dumplings in syrup)',
      'Kaju Katli (cashew fudge)',
      'Chakli (crispy spiral snacks)',
      'Besan Ladoo (gram flour sweets)',
      'Karanji (sweet dumplings)'
    ],

    regionalVariations: [
      { state: 'West Bengal', description: 'Diwali night is primarily Kali Puja, honoring Goddess Kali with elaborate pandals.' },
      { state: 'Gujarat', description: 'Diwali is the last day of the year. The following day is their New Year.' },
      { state: 'South India', description: 'The Narakasura story takes precedence. People wake before dawn and take an oil bath.' }
    ],

    sources: ['Encyclopædia Britannica', 'Ministry of Culture, Government of India']
  },

  {
    id: 'holi',
    name: 'Holi',
    nameDevanagari: 'होली',
    alternateNames: ['Festival of Colors', 'Phagwah'],
    oneLiner: 'The joyous festival of colors celebrating the victory of devotion and the arrival of spring.',
    primaryStates: ['Pan-Indian', 'Uttar Pradesh', 'Bihar', 'Rajasthan', 'Gujarat'],
    dateRange: 'February-March',
    date2026: 'March 10, 2026',
    lunarDate: 'Purnima (Full Moon) of Phalguna',
    image: '🎨',
    color: 'from-pink-500 to-purple-600',

    storyFull: `Holi celebrates the story of young Prahlad and his unwavering faith.

Long ago, there was a powerful demon king named Hiranyakashipu who demanded everyone worship him as a god. But his own son Prahlad was devoted to Lord Vishnu. No matter how much his father punished him, Prahlad refused to abandon his devotion.

Hiranyakashipu's sister Holika had a magical shawl that protected her from fire. The king ordered Prahlad to sit in a bonfire with Holika. But as the flames rose, the shawl flew from Holika and wrapped around Prahlad. Holika burned, and Prahlad emerged unharmed.

The night before Holi, we light bonfires called Holika Dahan to remember this story. The next day, we play with colors, celebrating the joy of spring and the victory of faith over fear.`,

    storyChildren: `There once was a boy named Prahlad who loved God very much. His father, a powerful king, wanted everyone to worship only him. But Prahlad kept praying to God no matter what.

The king made a mean plan—he told his sister Holika to sit in a big fire while holding Prahlad. Holika had a magic cape that protected her from fire, so she thought she'd be safe.

But something amazing happened! Because Prahlad was so good and faithful, the magic cape flew off Holika and wrapped around Prahlad instead. Prahlad was completely safe!

The night before Holi, we light big bonfires to remember this story. And the next day? We celebrate by throwing beautiful colors at each other and laughing with our friends!`,

    howWeCelebrate: `Holi is celebrated over two days. On the first evening, Holika Dahan, communities gather around bonfires. People circle the fire and pray for the burning away of negativity.

The next day is Rangwali Holi—the festival of colors. From early morning, people take to the streets armed with colored powders (gulal) and water balloons. Age and status dissolve; everyone is a target.

By midday, the color-play winds down. People return home for baths, then dress in fresh clothes for family gatherings.`,

    whatKidsCanDo: [
      'Play with colors (gulal) with family and friends',
      'Eat special Holi sweets like gujiya',
      'Dance to Holi songs',
      'Help make natural colors from flowers and turmeric',
      'Share colors and sweets with neighbors'
    ],

    specialFoods: [
      'Gujiya (sweet dumplings filled with khoya)',
      'Thandai (spiced milk drink)',
      'Dahi Bhalla (lentil dumplings in yogurt)',
      'Malpua (sweet pancakes)'
    ],

    regionalVariations: [
      { state: 'Mathura & Vrindavan', description: 'Holi begins weeks early, commemorating Krishna and Radha with the famous Lathmar Holi.' },
      { state: 'West Bengal', description: 'Known as Dol Jatra, a more refined celebration with white clothes and gentle colors.' }
    ],

    sources: ['Encyclopædia Britannica', 'IGNCA']
  },

  {
    id: 'navratri',
    name: 'Navratri',
    nameDevanagari: 'नवरात्रि',
    alternateNames: ['Nine Nights', 'Durga Puja'],
    oneLiner: 'Nine nights honoring the Divine Feminine, culminating in the triumph of good over evil.',
    primaryStates: ['Pan-Indian', 'Gujarat', 'West Bengal', 'Maharashtra', 'Karnataka'],
    dateRange: 'September-October',
    date2026: 'September 22 - October 1, 2026',
    lunarDate: 'Shukla Paksha of Ashwin',
    image: '🔱',
    color: 'from-red-500 to-rose-600',

    storyFull: `Navratri celebrates Shakti—the divine feminine energy. The central story is the battle between Goddess Durga and the buffalo demon Mahishasura.

Mahishasura had received a boon: no man or god could kill him. Armed with this power, he terrorized the three worlds. In desperation, the gods combined their divine energies, and from this emerged Durga—a radiant warrior goddess with ten arms.

The battle raged for nine days and nights. On the tenth day, Durga pierced Mahishasura with her trident and severed his head. This tenth day is Vijayadashami—the day of victory.

Each of the nine nights honors a different aspect of the goddess, from fierce protector to bestower of wisdom.`,

    storyChildren: `Long ago, there was a very mean buffalo demon named Mahishasura who was causing trouble everywhere. He was so powerful that even the gods couldn't stop him!

So all the gods put their powers together, and from their combined energy, a beautiful and strong goddess appeared! Her name was Durga. She had ten arms, and in each hand she held a special weapon.

For nine days and nine nights, Durga and Mahishasura fought. On the tenth day, Durga finally defeated the demon and saved everyone!

That's why we celebrate Navratri for nine nights—to remember that good always wins in the end!`,

    howWeCelebrate: `Navratri is celebrated differently across India.

In Gujarat, Navratri means garba and dandiya raas—traditional circle dances performed around a lamp. Thousands gather dressed in vibrant chaniya choli, dancing in concentric circles.

In West Bengal, these nights transform into Durga Puja. Elaborate pandals housing magnificent clay idols of Durga are constructed throughout cities.

In Karnataka and South India, Navratri involves the Golu—a display of dolls and figurines arranged on steps.`,

    whatKidsCanDo: [
      'Learn garba and dandiya dance steps',
      'Help set up the Golu doll display',
      'Dress up in traditional clothes for garba nights',
      'Visit Durga Puja pandals',
      'Learn the names of the nine forms of Durga'
    ],

    specialFoods: [
      'Sabudana Khichdi (sago with peanuts)',
      'Kuttu ki Puri (buckwheat pooris)',
      'Fruit Chaat (during fasting)',
      'Luchi and Alur Dom (in Bengal)'
    ],

    regionalVariations: [
      { state: 'Gujarat', description: 'Nine nights of community garba dancing—the largest open-air dance festival in the world.' },
      { state: 'West Bengal', description: 'Durga Puja with elaborate pandals and the emotional Sindoor Khela on Dashami.' },
      { state: 'Karnataka', description: 'Mysore Dasara features a grand procession with elephants through illuminated streets.' }
    ],

    sources: ['Encyclopædia Britannica', 'IGNCA', 'State Tourism Boards']
  },

  {
    id: 'onam',
    name: 'Onam',
    nameDevanagari: 'ओणम',
    alternateNames: ['Thiruvonam', 'Harvest Festival of Kerala'],
    oneLiner: 'Kerala\'s grand harvest festival welcoming the annual return of the beloved King Mahabali.',
    primaryStates: ['Kerala'],
    dateRange: 'August-September',
    date2026: 'September 4, 2026',
    lunarDate: 'Thiruvonam nakshatra in Chingam',
    image: '🌸',
    color: 'from-yellow-500 to-green-600',

    storyFull: `Onam tells the story of the most beloved king Kerala has ever known—Mahabali, whose reign was so perfect that even the gods grew concerned.

King Mahabali ruled with such righteousness that his kingdom knew no poverty, no crime, no inequality. The gods worried and asked Lord Vishnu for help.

Vishnu took the form of Vamana, a small Brahmin boy. He asked Mahabali for just three paces of land. As Mahabali agreed, Vamana grew enormous. His first step covered heaven, his second step covered earth. "Where shall I place my third step?"

Mahabali bowed his head. "Place it here, Lord. I have nothing left to give but myself."

Touched by this devotion, Vishnu granted Mahabali a boon: once every year, he could return to visit his beloved people. Every Onam, Keralites prepare their homes to welcome their king home.`,

    storyChildren: `A long, long time ago, Kerala had the best king ever. His name was Mahabali, and he loved his people so much that everyone was happy.

Lord Vishnu came to earth looking like a small boy named Vamana. He asked, "May I please have three steps of land?"

Mahabali said yes. But then the little boy started growing and GROWING! He became so big that his first step covered heaven, and his second step covered earth.

"Put your third step on my head," said Mahabali. "I always keep my promises."

Vishnu was so impressed! He gave Mahabali a special gift: "Once every year, you can come back to visit your people."

And that's Onam! Every year, people of Kerala make beautiful flower designs and cook a huge feast to welcome their beloved king home.`,

    howWeCelebrate: `Onam is celebrated for ten days, with main celebrations in the last four days.

The most iconic tradition is the Pookalam—an intricate carpet of flowers arranged on the ground. Starting small on the first day, it grows more elaborate each day.

Onasadya, the grand feast, is served on banana leaves with 26 or more dishes—all vegetarian.

Vallamkali, the snake boat races, are spectacular. Long boats with ornate prows are rowed by teams of over 100 rowers.`,

    whatKidsCanDo: [
      'Help create the Pookalam flower carpet each day',
      'Eat the Onasadya feast from a banana leaf',
      'Swing on the traditional Onam swing',
      'Watch boat races',
      'Wear traditional Kerala clothes'
    ],

    specialFoods: [
      'Onasadya (grand feast of 26+ dishes)',
      'Ada Pradhaman (rice ada in coconut milk)',
      'Avial (mixed vegetable curry)',
      'Banana chips and jackfruit chips',
      'Pazham Pori (banana fritters)'
    ],

    regionalVariations: [
      { state: 'Central Kerala', description: 'Known for elaborate Pookalam competitions and the Thrissur Pulikali tiger dance.' },
      { state: 'Alappuzha', description: 'The heartland of Vallamkali boat races with the famous Nehru Trophy.' }
    ],

    sources: ['Kerala Tourism Department', 'Encyclopædia Britannica']
  },

  {
    id: 'pongal',
    name: 'Pongal',
    nameDevanagari: 'पोंगल',
    alternateNames: ['Thai Pongal', 'Harvest Festival of Tamil Nadu'],
    oneLiner: 'Tamil Nadu\'s four-day harvest thanksgiving celebrating the sun, cattle, and nature\'s bounty.',
    primaryStates: ['Tamil Nadu'],
    dateRange: 'January 14-17',
    date2026: 'January 14-17, 2026',
    lunarDate: 'First day of Thai month',
    image: '☀️',
    color: 'from-orange-500 to-yellow-500',

    storyFull: `Pongal is Tamil Nadu's celebration of gratitude—to the sun, to cattle, and to nature's abundance. The word "Pongal" means "to boil over," symbolizing abundance.

The festival spans four days:

Bhogi (Day 1) marks endings and new beginnings. Families light bonfires fueled by old belongings, representing letting go of the past.

Thai Pongal (Day 2) honors the Sun God. The ritual centers on cooking Pongal—rice boiled with milk and jaggery. As the milk rises and spills over, the family cries "Pongal-o-Pongal!"

Mattu Pongal (Day 3) honors cattle. Animals are bathed, decorated with flower garlands, and fed the special Pongal dish.

Kaanum Pongal (Day 4) is for family gatherings and visits.`,

    storyChildren: `Pongal is Tamil Nadu's way of saying "thank you" to nature for giving us food! It's a four-day celebration.

On the first day, families make a big bonfire and throw in old things they don't need anymore. It's like cleaning your room, but more fun!

The second day is the most exciting! Everyone cooks a special sweet rice dish in a clay pot. When the milk boils and spills over the top, everyone shouts "Pongal-o-Pongal!" It means "We have so much good food that it's overflowing!"

The third day is for the cows and bulls! Farmers decorate their animals with pretty colors and flowers and say thank you for all their hard work.

The fourth day is for visiting family and having fun together!`,

    howWeCelebrate: `On Thai Pongal morning, families set up cooking outdoors, ideally where the first rays of sun can touch the pot. New clay pots are decorated with turmeric plants.

The key moment is the boiling over. When the milk rises, the family exclaims together and offers prayers. The first serving goes to the Sun God.

Homes display beautiful kolam patterns throughout the festival. New clothes are worn, and traditional music fills the air.`,

    whatKidsCanDo: [
      'Help cook the Pongal dish and watch for the "overflow"',
      'Shout "Pongal-o-Pongal!" when the milk boils over',
      'Learn to draw kolam designs with rice flour',
      'Help decorate cattle with flower garlands',
      'Eat Pongal on a banana leaf'
    ],

    specialFoods: [
      'Ven Pongal (savory rice with pepper and ghee)',
      'Sakkarai Pongal (sweet rice with jaggery)',
      'Vadai (savory lentil fritters)',
      'Sugar cane'
    ],

    regionalVariations: [
      { state: 'Rural Tamil Nadu', description: 'Celebrations are most authentic in villages with Jallikattu (bull-taming) events.' },
      { state: 'Andhra Pradesh', description: 'Called Makara Sankranti, with kite flying being popular.' }
    ],

    sources: ['Tamil Nadu Tourism Department', 'Encyclopædia Britannica']
  },

  {
    id: 'ganesh-chaturthi',
    name: 'Ganesh Chaturthi',
    nameDevanagari: 'गणेश चतुर्थी',
    alternateNames: ['Vinayaka Chaturthi', 'Ganpati Festival'],
    oneLiner: 'The beloved festival celebrating Lord Ganesha, remover of obstacles and god of new beginnings.',
    primaryStates: ['Maharashtra', 'Karnataka', 'Andhra Pradesh', 'Goa'],
    dateRange: 'August-September',
    date2026: 'August 26, 2026',
    lunarDate: 'Shukla Chaturthi of Bhadrapada',
    image: '🐘',
    color: 'from-orange-500 to-red-500',

    storyFull: `Ganesha, with his elephant head and portly belly, is one of the most beloved deities in the Hindu pantheon.

One day, while Shiva was away meditating, Parvati created a son from turmeric paste. She asked Ganesha to guard the entrance while she bathed. When Shiva returned and was denied entry by this unknown boy, a battle ensued, and Shiva severed the boy's head.

Parvati's grief shook the universe. Realizing his mistake, Shiva promised to restore Ganesha. He sent his followers to bring the head of the first creature they found facing north—an elephant. Shiva attached the head, bringing Ganesha back to life.

Shiva blessed his son: "You shall be worshipped first, before all other gods. You shall remove obstacles from the paths of those who seek your help."`,

    storyChildren: `Ganesha is a very special god with an elephant head. Do you know how he got it?

Goddess Parvati made a little boy out of turmeric paste and gave him life. She named him Ganesha and asked him to guard the door while she bathed.

Then Lord Shiva came home. Ganesha didn't know Shiva was his father! When Ganesha wouldn't let him in, Shiva got very angry. They had a fight, and Shiva accidentally hurt Ganesha.

Parvati was so sad. Shiva felt terrible. He found an elephant and gave its head to Ganesha. Ganesha came back to life with a cool elephant head!

Shiva blessed Ganesha: "You will be worshipped first before any other god. You will help people solve problems!"`,

    howWeCelebrate: `Ganesh Chaturthi lasts 10 days. Families install a clay Ganesha idol on a decorated platform with flowers, fruits, and incense.

In Maharashtra, especially Mumbai, the public celebration reaches extraordinary proportions. Community groups install huge idols in temporary pandals.

The festival ends with Ganesh Visarjan—the immersion of idols in water. Processions wind through streets as devotees chant "Ganpati Bappa Morya!"`,

    whatKidsCanDo: [
      'Help decorate the area where Ganesha will be placed',
      'Learn to make modak',
      'Participate in the morning and evening aarti',
      'Create drawings of Ganesha',
      'Join the visarjan procession',
      'Make an eco-friendly clay Ganesha'
    ],

    specialFoods: [
      'Modak (sweet dumplings, Ganesha\'s favorite)',
      'Puran Poli (sweet flatbread)',
      'Ladoo',
      'Ukadiche Modak (steamed modaks)'
    ],

    regionalVariations: [
      { state: 'Maharashtra', description: 'The grandest celebrations with famous public Ganpatis like Lalbaugcha Raja in Mumbai.' },
      { state: 'Karnataka', description: 'Called Gowri/Ganesha Habba, with Gowri Puja the day before.' }
    ],

    sources: ['Encyclopædia Britannica', 'Maharashtra Tourism']
  }
]
