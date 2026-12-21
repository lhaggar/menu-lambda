const { CAFE_COLOUR } = require('./cafe-menu');
const { getElementText, getSection } = require('../utils');

const cafeSections = [
  {
    // During coronavirus closure, cafe breakfast appeared as a main canteen section.
    matcher: /^\s*Terrace\s+Caf[eé]\s+Breakfast/i,
    displayName: 'Terrace Café Breakfast',
    color: '#ffbf00',
  },
  {
    // During coronavirus closure, cafe lunch appeared as a main canteen section.
    matcher: /^\s*Terrace\s+Caf[eé]\s+Lunch/i,
    displayName: 'Terrace Café Lunch',
    color: CAFE_COLOUR,
  },
  {
    // On a bank holiday the cafe appeared as a main canteen section.
    matcher: /^\s*Terrace\s+Caf[eé]\s*$/i,
    displayName: 'Terrace Café',
    color: CAFE_COLOUR,
  },
];

const MAINS_SECTION = {
  matcher: /^Mains$/i,
  displayName: 'Mains',
  color: '#C41017',
};

const titleCaseMatchedTitle = line =>
  line
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*:$/, '')
    .toLowerCase()
    .replace(
      /(^|[\s/])([a-z])/g,
      (_, prefix, letter) => `${prefix}${letter.toUpperCase()}`,
    );

const dynamicTitleSection = (matcher, displayName, color) => ({
  matcher,
  // Parser prefers formatTitle(line); displayName remains fallback/label metadata.
  displayName,
  formatTitle: titleCaseMatchedTitle,
  color,
});

// Titles which will form each object. Add titles to this as appropriate.
const SECTIONS = [
  {
    matcher: /^\s*FROM\s+THE\s+OVEN\s*$/i,
    displayName: 'From the Oven',
    color: '#C41017',
  },
  MAINS_SECTION,
  {
    matcher: /^\s*HOT\s+SNACK\s*$/i,
    displayName: 'Hot Snack',
    color: '#990099',
  },
  {
    matcher: /^\s*CHEF(\\u2019|\\u2018|\\u201B|\\u2032|'|’|`|‘)?S\s+THEATRE\s*$/i,
    displayName: "Chef's Theatre",
    color: '#00BFFF',
  },
  dynamicTitleSection(
    /^\s*Street\s+Food(?:\s+(?:Pop-up|Pop\s+up))?\s*$/i,
    'Street Food',
    '#00BFFF',
  ),
  dynamicTitleSection(
    /^\s*THEATRE(?:\s+(?:BAR|STATION|COUNTER))?\s*$/i,
    'Theatre Station',
    '#3360ff',
  ),
  dynamicTitleSection(
    /^\s*(?:(?:Genuine\s+)?Chip\s+Shop|(?:L14\s+)?Chippie)\s*$/i,
    'Chip Shop',
    '#2F80C1',
  ),
  dynamicTitleSection(/^\s*TANDOORI\s+GRILL\s*$/i, 'Tandoori Grill', '#7E57C2'),
  dynamicTitleSection(
    /^\s*TANABATA\s+JAPANESE\s+SUMMER\s+FESTIVAL\s*$/i,
    'Tanabata Japanese Summer Festival',
    '#C2185B',
  ),
  dynamicTitleSection(
    /^\s*(?:P[EI]RI\s+P[EI]RI(?:\s+[A-Z]+)?|FERNANDO(?:'|’)?S)\s*$/i,
    'Piri Piri',
    '#F57C00',
  ),
  dynamicTitleSection(
    /^\s*(?:BANGING\s+BANGERS\s+BAR|BRITISH\s+BANGERS)\s*$/i,
    'Banging Bangers Bar',
    '#5a8ed5',
  ),
  dynamicTitleSection(
    /^\s*(?:(?:BIG\s+BOY|MEXICAN|VEGGIE)\s+BURRIT{1,2}O|MEXICAN|FRIDAY\s*-\s*MEX|WRAP\s+IT)\s*$/i,
    'Big Boy Burrito',
    '#795548',
  ),
  dynamicTitleSection(
    /^\s*(?:VEGGIE\s+)?LASAGN[AE]\s*$/i,
    'Lasagne',
    '#B85C38',
  ),
  dynamicTitleSection(
    /^\s*(?:VEGGIE\s+(?:TART|COBBLER)|SOMETHING\s+FLAKIE)\s*$/i,
    'Veggie Tart',
    '#008575',
  ),
  dynamicTitleSection(/^\s*POKE\s+(?:HOUSE|BOWL)\s*$/i, 'Poke', '#26286f'),
  dynamicTitleSection(
    /^\s*MEX\s+ON\s+THE\s+BEACH\s*$/i,
    'Mex on the Beach',
    '#E67E22',
  ),
  dynamicTitleSection(/^\s*LOADED\s+NACHOS\s*$/i, 'Loaded Nachos', '#E67E22'),
  dynamicTitleSection(
    /^\s*(?:MONDAY\s+CURRY\s+CLUB|CURRY\s+HOUSE)\s*$/i,
    'Monday Curry Club',
    '#F57C00',
  ),
  dynamicTitleSection(
    /^\s*BLACK\s+HISTORY\s+MONTH\s*$/i,
    'Black History Month',
    '#9C4A1A',
  ),
  dynamicTitleSection(
    /^\s*(?:JUST\s+JERK|ALTHEA(?:'|’)S\s+JERK\s+CHICKEN)\s*$/i,
    'Just Jerk',
    '#9C4A1A',
  ),
  dynamicTitleSection(
    /^\s*ALTHEA\s+QUEEN\s+OF\s+THE\s+CARNIVAL\s*$/i,
    'Althea Queen of the Carnival',
    '#9C4A1A',
  ),
  dynamicTitleSection(
    /^\s*(?:GNOCCHI\s+BAR|SUPER\s+GREEN\s+G[NH]OCCHI)\s*$/i,
    'Gnocchi Bar',
    '#C7990F',
  ),
  dynamicTitleSection(
    /^\s*DUCKING\s+DELICIOUS\s*$/i,
    'Ducking Delicious',
    '#7E57C2',
  ),
  dynamicTitleSection(
    /^\s*RAW(?:\s+SALAD)?\s+RAINBOW\s+BOWL\s*$/i,
    'Raw Rainbow Bowl',
    '#43A047',
  ),
  dynamicTitleSection(
    /^\s*THE\s+ENERGISER\s+BOWL\s*$/i,
    'The Energiser Bowl',
    '#046051',
  ),
  dynamicTitleSection(
    /^\s*FISH\s+FINGER\s+WRAP\s*$/i,
    'Fish Finger Wrap',
    '#2F80C1',
  ),
  dynamicTitleSection(
    /^\s*CRISPY\s+LIME\s+FISH\s+TACOS\s*$/i,
    'Crispy Lime Fish Tacos',
    '#E67E22',
  ),
  dynamicTitleSection(
    /^\s*(?:CAPONATA|VEGETABLE\s+RATA(?:T)?OUILLE)\s*$/i,
    'Caponata',
    '#804167',
  ),
  dynamicTitleSection(
    /^\s*CHICKEN\s+GRAINS\s*&\s*GREENS\s*$/i,
    'Chicken Grains & Greens',
    '#e48656',
  ),
  dynamicTitleSection(
    /^\s*SMOKY\s+CAULIFLOWER\s+BOWL\s*$/i,
    'Smoky Cauliflower Bowl',
    '#046051',
  ),
  dynamicTitleSection(
    /^\s*(?:FOR\s+GREEK\s+SAKE|GO\s+GREEK|GREEK\s+PORK)\s*$/i,
    'For Greek Sake',
    '#3360ff',
  ),
  dynamicTitleSection(
    /^\s*(?:THE\s+)?NIC(?:OI|OU)SE(?:\s+SALAD)?\s*$/i,
    'The Nicoise',
    '#558B2F',
  ),
  dynamicTitleSection(
    /^\s*(?:CLASSIC\s+)?COB{1,2}\s+SALAD\s*$/i,
    'Classic Cobb Salad',
    '#558B2F',
  ),
  dynamicTitleSection(
    /^\s*(?:CHEEKY|PLANT\s+BASED)\s+CHILLI\s*$/i,
    'Cheeky Chilli',
    '#ca650c',
  ),
  dynamicTitleSection(
    /^\s*CLASSIC\s+COMFORT\s*$/i,
    'Classic Comfort',
    '#5C6BC0',
  ),
  dynamicTitleSection(
    /^\s*(?:(?:VEGGIE|ASIAN)\s+NOODLE\s+BOWL|AUBERGINE\s+NOODLES)\s*$/i,
    'Noodle Bowl',
    '#008575',
  ),
  dynamicTitleSection(/^\s*RAMEN\s+BAR\s*$/i, 'Ramen Bar', '#C2185B'),
  dynamicTitleSection(
    /^\s*BRITISH\s+PICK-NIC\s*$/i,
    'British Pick-nic',
    '#9C4A1A',
  ),
  dynamicTitleSection(/^\s*BRITISH\s+ROAST\s*$/i, 'British Roast', '#9C4A1A'),
  dynamicTitleSection(
    /^\s*CHRISTMAS\s+LUNCH\s*$/i,
    'Christmas Lunch',
    '#9C4A1A',
  ),
  dynamicTitleSection(
    /^\s*(?:FRENCH|BRITISH)\s+BISTRO\s*$/i,
    'French Bistro',
    '#3360ff',
  ),
  dynamicTitleSection(
    /^\s*TURKISH\s+LAHMA(?:CUN|UNAN)\s*$/i,
    'Turkish Lahmacun',
    '#7E57C2',
  ),
  dynamicTitleSection(
    /^\s*(?:(?:CLASSIC\s+)?ITALIAN|ITALIAN\s+COMFORT)\s*$/i,
    'Italian',
    '#B85C38',
  ),
  dynamicTitleSection(
    /^\s*(?:FRIES\s+GONE\s+WILD\s*-\s*LOADED\s+FRIES|POUTINE\s+FRIES)\s*$/i,
    'Fries Gone Wild - Loaded Fries',
    '#6C8EBF',
  ),
  dynamicTitleSection(
    /^\s*CANTONESE\s+BEEF\s+CHOW\s+FUN\s*$/i,
    'Cantonese Beef Chow Fun',
    '#C2185B',
  ),
  dynamicTitleSection(
    /^\s*SWEET\s+AND\s+SOUR\s*$/i,
    'Sweet and Sour',
    '#C2185B',
  ),
  {
    matcher: /^\s*TNB\s+BOSS\s+MAN\s+CHICKEN\s+SHOP\s*$/i,
    displayName: 'TNB Boss Man Chicken Shop',
    formatTitle: line => titleCaseMatchedTitle(line).replace(/^Tnb\b/, 'TNB'),
    color: '#26A69A',
  },
  dynamicTitleSection(/^\s*FUNGI\s+FRIDAY\s*$/i, 'Fungi Friday', '#804167'),
  dynamicTitleSection(/^\s*LEBANESE\s*$/i, 'Lebanese', '#7E57C2'),
  dynamicTitleSection(/^\s*CHICKEN\s+PARM\s*$/i, 'Chicken Parm', '#B85C38'),
  {
    matcher: /^\s*(?:SUMMER|RANCH)\s+BBQ\s+SALAD\s*$/i,
    displayName: 'Summer BBQ Salad',
    formatTitle: line => titleCaseMatchedTitle(line).replace(/\bBbq\b/, 'BBQ'),
    color: '#43A047',
  },
  dynamicTitleSection(
    /^\s*(?:KATSU\s+TIME|TOFU\s+KA(?:TS|ST)U)\s*$/i,
    'Katsu Time',
    '#C2185B',
  ),
  dynamicTitleSection(/^\s*QUESADILLA\s*$/i, 'Quesadilla', '#E67E22'),
  dynamicTitleSection(
    /^\s*(?:JAPANESE|ASIAN)\s+RICE\s+BOWL\s*$/i,
    'Japanese Rice Bowl',
    '#C2185B',
  ),
  dynamicTitleSection(
    /^\s*SIZZ(?:I)?LING\s+FAJITA\s*$/i,
    'Sizzling Fajita',
    '#E67E22',
  ),
  dynamicTitleSection(
    /^\s*CHRISTIAN\s+FAULKNER(?:\s+(?:POP\s+UP|TAKEOVER))?\s*$/i,
    'Christian Faulkner Pop Up',
    '#3360ff',
  ),
  dynamicTitleSection(
    /^\s*FALAFEL\s+MEZZE\s+BOWL\s*$/i,
    'Falafel Mezze Bowl',
    '#008575',
  ),
  dynamicTitleSection(/^\s*PAELLA\s*$/i, 'Paella', '#C7990F'),
  dynamicTitleSection(
    /^\s*RIS{1,2}OTTO(?:\s+BAR)?\s*$/i,
    'Risotto Bar',
    '#C7990F',
  ),
  dynamicTitleSection(
    /^\s*(?:NORTH\s+AFRICAN|BERBA\s+BLENDS)\s*$/i,
    'North African',
    '#7E57C2',
  ),
  dynamicTitleSection(
    /^\s*NASI\s+GORENG\s+AYAM\s*$/i,
    'Nasi Goreng Ayam',
    '#C2185B',
  ),
  dynamicTitleSection(
    /^\s*YOU(?:'|’)RE\s+HAVING\s+A\s+BUBBLE\s*$/i,
    "You're Having a Bubble",
    '#008575',
  ),
  dynamicTitleSection(
    /^\s*VEGAN\s+KOREAN\s+JJAJANGMYEON\s*$/i,
    'Vegan Korean Jjajangmyeon',
    '#008554',
  ),
  dynamicTitleSection(/^\s*WOK\s+IT\s+UP\s*$/i, 'Wok It Up', '#C2185B'),
  dynamicTitleSection(/^\s*CHICKEN\s+ADOBO\s*$/i, 'Chicken Adobo', '#C2185B'),
  dynamicTitleSection(/^\s*BAO\s+BUNS\s*$/i, 'Bao Buns', '#C2185B'),
  dynamicTitleSection(
    /^\s*(?:CHICKEN\s+STEW|STEWED\s+CHICKEN)\s*$/i,
    'Chicken Stew',
    '#5C6BC0',
  ),
  dynamicTitleSection(
    /^\s*BUTTERBEAN\s+STEW\s*$/i,
    'Butterbean Stew',
    '#008575',
  ),
  dynamicTitleSection(/^\s*SESAME\s+TOFU\s*$/i, 'Sesame Tofu', '#008554'),
  dynamicTitleSection(
    /^\s*AUBERGINE\s+SCHNITZEL\s*$/i,
    'Aubergine Schnitzel',
    '#804167',
  ),
  dynamicTitleSection(/^\s*THANKSGIVING\s*$/i, 'Thanksgiving', '#9C4A1A'),
  dynamicTitleSection(
    /^\s*BEEF\s+BOURGUIGNON\s*$/i,
    'Beef Bourguignon',
    '#5C6BC0',
  ),
  dynamicTitleSection(/^\s*BEEF\s+RAG[UÙ]\s*$/i, 'Beef Ragu', '#B85C38'),
  dynamicTitleSection(/^\s*MO(?:N)?GOLIAN\s*$/i, 'Mogolian', '#C2185B'),
  {
    matcher: /^\s*IVAN\s+TISDALL-DOWNES\s+POP(?:-|\s+)UP\s*$/i,
    displayName: 'Ivan Tisdall-Downes Pop-up',
    formatTitle: line =>
      titleCaseMatchedTitle(line).replace(
        /\bTisdall-downes\b/,
        'Tisdall-Downes',
      ),
    color: '#3360ff',
  },
  dynamicTitleSection(
    /^\s*DI(?:V)?WALI\s+TAKE\s*OVER\s*$/i,
    'Diwali Take Over',
    '#F57C00',
  ),
  dynamicTitleSection(/^\s*BIG\s+DOG\s*$/i, 'Big Dog', '#5a8ed5'),
  dynamicTitleSection(
    /^\s*(?:OCTOBER|OKTOBER)\s*FEST\s*$/i,
    'October Fest',
    '#5a8ed5',
  ),
  dynamicTitleSection(/^\s*HASH\s+HUT\s*$/i, 'Hash Hut', '#795548'),
  dynamicTitleSection(
    /^\s*THE\s+BIG\s+(?:PHIILY|PHILLY)\s+MELT\s*$/i,
    'The Big Philly Melt',
    '#9C4A1A',
  ),
  dynamicTitleSection(
    /^\s*SUMMER\s+PLOUGHMAN(?:'|’)?S\s*$/i,
    'Summer Ploughmans',
    '#558B2F',
  ),
  dynamicTitleSection(/^\s*TARKA\s+DAL\s*$/i, 'Tarka Dal', '#edb715'),
  dynamicTitleSection(
    /^\s*(?:(?:street[-\s]+style|[a-z]+)\s+)?gyros\s*$/i,
    'Gyros',
    '#008C95',
  ),
  {
    matcher: /^\s*(?:KFTB|TKFB|KFCB)\s*$/i,
    displayName: 'KFTB',
    formatTitle: line => line.trim().toUpperCase(),
    color: '#26A69A',
  },
  dynamicTitleSection(
    /^\s*BRUSCHETTA(?:\s+ON\s+14)?\s*$/i,
    'Bruschetta On 14',
    '#8E7CC3',
  ),
  {
    matcher: /^\s*PIZZA\s+ON\s+14\s*$/i,
    displayName: 'Pizza on 14',
    color: '#D94F1F',
  },
  dynamicTitleSection(
    /^\s*(?:(?:(?:chef(?:'|’)?s|italian|fresh)\s+)?(?:live\s+)?pasta\s+bar|PASTA\s+MONDAY)\s*$/i,
    'Pasta Bar',
    '#c7990f',
  ),
  {
    matcher: /^\s*SOUP\s*$/i,
    displayName: 'Soup',
    color: '#e6e600',
  },
  dynamicTitleSection(
    /^\s*HEALTHY(?:\s+(?:BAR|STATION|COUNTER))?\s*$/i,
    'Healthy Station',
    '#2f8500',
  ),
  dynamicTitleSection(
    /^\s*LEBANESE(?:\s+HABIBI)?\s+SALAD\s*$/i,
    'Lebanese Salad',
    '#43A047',
  ),
  dynamicTitleSection(
    /^\s*(?:(?:[a-z0-9&'’.-]+\s+){0,4}C(?:AE|EA)S[AE]R\s+SALAD(?:\s+BAR)?|C(?:AE|EA)S[AE]R\s+BAR|SALAD\s+BAR\s+(?:[a-z0-9&'’.-]+\s+){0,4}C(?:AE|EA)S[AE]R)\s*$/i,
    'Caesar Salad',
    '#558B2F',
  ),
  dynamicTitleSection(
    /^\s*(?:(?:(?:THE|GENUINE)\s+)?SALAD\s+BAR|(?:OTTOLENGHI|ASIAN)\s+STYLE\s+SALAD\s+BAR|(?:TAPAS|THAI\s+ME\s+UP)\s+SALAD\s+BAR)\s*$/i,
    'The Salad Bar',
    '#2f8500',
  ),
  dynamicTitleSection(
    /^\s*WARM\s+CAULIFLOWER\s+C(?:AE|EA)S[AE]R\s*$/i,
    'Warm Cauliflower Caesar',
    '#607D8B',
  ),
  dynamicTitleSection(
    /^\s*ASIAN(?:\s+STYLE)?\s+NOODLE\s+SALAD\s*$/i,
    'Asian Style Noodle Salad',
    '#009688',
  ),
  dynamicTitleSection(
    /^\s*(?:VEGETARIAN(?:\s+(?:STATION|COUNTER|DELIGHT|ON\s+14))?|VEGGIE\s+OPTION)\s*$/i,
    'Vegetarian Station',
    '#008575',
  ),
  dynamicTitleSection(
    /^\s*(?:VEGGIE\s+(?:BAKE|GRATA?IN)|VEGETABLE\s+GRATIN)\s*$/i,
    'Veggie Bake',
    '#008575',
  ),
  dynamicTitleSection(/^\s*FRITTATA\s*$/i, 'Frittata', '#008575'),
  dynamicTitleSection(
    /^\s*VEGANUARY(?:\s+(?:STATION|COUNTER))?\s*$/i,
    'Veganuary',
    '#008554',
  ),
  dynamicTitleSection(
    /^\s*VEGAN(?:\s+(?:STATION|COUNTER|FRIENDLY|MONDAY|TURKISH))?\s*$/i,
    'Vegan Station',
    '#008554',
  ),
  dynamicTitleSection(
    /^\s*MUSHROOM\s+(?:STROGANOFF|STRAGNOFF)\s*$/i,
    'Mushroom Stroganoff',
    '#804167',
  ),
  dynamicTitleSection(
    /^\s*(?:(?:[a-z0-9&'’.-]+\s+){0,4}(?:SHEPHERD(?:'|’)?S?|SHEPHERDESS)|EASY\s+AS|COTTAGE|HEARTY)\s+PIE\s*$/i,
    "Shepherd's Pie",
    '#5C6BC0',
  ),
  dynamicTitleSection(
    /^\s*(?:(?:[a-z0-9&'’.-][a-z0-9&'’.\-\s]*)?BURGERS?|REMEM(?:E)?BER\s+THE\s+BURGER\s+OF\s+NOVEMBER)\s*$/i,
    'Burger',
    '#6C8EBF',
  ),
  dynamicTitleSection(
    /^\s*HOT\s+PORK\s+SANDWICH\s*$/i,
    'Hot Pork Sandwich',
    '#9C4A1A',
  ),
  {
    matcher: /^\s*SANDWICHES\s+AND\s+SALADS\s*/i,
    displayName: 'Sandwiches and Salads',
    color: '#19b7b4',
  },
  dynamicTitleSection(
    /^\s*BREAKFAST(?:\s+SPECIAL)?\s*:?\s*$/i,
    'Breakfast',
    '#ffbf00',
  ),
  {
    matcher: /^\s*LUNCH(\s+MENU)?(\s*:)?\s*$/i,
    displayName: 'Lunch',
    color: '#19b7b4',
  },
  {
    matcher: /^\s*DINNER(\s+MENU)?\s*/i,
    displayName: 'Dinner',
    color: '#9933FF',
  },
  {
    matcher: /^\s*DESSERT:?\s*$/i,
    displayName: 'Dessert',
    color: '#cc3399',
  },

  // Coronavirus lockdown options!
  {
    matcher: /^\s*LUNCH\s+(SANDWICH|SANDWICHES)\s+SELECTION\s*/i,
    displayName: 'Lunch - Sandwich Selection',
    color: '#19b7b4',
  },
  {
    matcher: /^\s*PRET\s+(SANDWICH|SANDWICHES)\s*/i,
    displayName: 'Lunch - Pret Sandwiches',
    color: '#19b7b4',
  },
  {
    matcher: /^\s*PRET\s+SALAD(\s+BOXES)?\s*/i,
    displayName: 'Lunch - Pret Salad Boxes',
    color: '#19b7b4',
  },
  {
    matcher: /^\s*(LUNCH\s+)?(SANDWICH|SANDWICHES)\s+(&|AND)\s+SALAD\s+SELECTION(\s+:)?\s*/i,
    displayName: 'Lunch - Sandwich & Salad Selection',
    color: '#19b7b4',
  },
  {
    matcher: /^\s*(LUNCH\s+)?PRET\s+(SANDWICH|SANDWICHES)\s+(&|AND)\s+SALAD\s+SELECTION\s*/i,
    displayName: 'Lunch - Pret Sandwich & Salad Selection',
    color: '#19b7b4',
  },
  {
    matcher: /^\s*PRET\s+(SNACKS)\s*/i,
    displayName: 'Lunch - Pret Snacks',
    color: '#19b7b4',
  },

  // These are separate so duplications can be filtered out of Cafe menu
  ...cafeSections,
  {
    matcher: false,
    displayName: '',
    color: '#CCCCCC',
  },
];

module.exports = {
  // These matchers will trigger a split of the line by the splitOn string,
  // used where section title and content is on one line
  PREPROCESS_SECTIONS: [
    {
      matcher: /^\s*Soup:\s*/i,
      customBehaviour: ({ line, arr, i, $, elements }) => {
        // Split Soup to own line for section matcher later.
        arr.push(...line.split(':'));

        const nextElement = elements[i + 1];
        if (!nextElement) {
          return;
        }

        const nextLine = getElementText($, nextElement);
        if (nextLine && nextLine.startsWith('£')) {
          nextElement.skip = true;
          arr.push(nextLine);
        }

        const nextElementPlus1 = elements[i + 2];
        const nextLinePlus1 =
          nextElementPlus1 && getElementText($, nextElementPlus1);
        if (!getSection(SECTIONS, nextLinePlus1)) {
          arr.push('Mains');
        }
      },
    },
    {
      matcher: /^\s*Hot\s*snack:\s*/i,
      splitOn: ':',
    },
    {
      matcher: /^\s*Selection\s*of\s*salads,\s*sandwiches,\s*baguettes\s*and\s*wraps\s*/i,
      customBehaviour: ({ line, arr }) => {
        arr.push('sandwiches and salads');
        arr.push(line);
      },
    },
    {
      matcher: /^\s*Add on:\s*/i,
      customBehaviour: ({ line, arr, i, $, elements }) => {
        if (elements.length <= i) {
          return;
        }
        const nextElement = elements[i + 1];
        const nextLine = getElementText($, nextElement);
        if (nextLine && nextLine.startsWith('£')) {
          nextElement.skip = true;
          arr.push(`${line} (${nextLine})`);
        } else {
          arr.push(line);
        }
      },
    },
  ],

  SECTIONS,

  FALLBACK_SECTION: MAINS_SECTION,

  // Any lines that match these will be excluded from the contents.
  IGNORE_LIST: [/CANTEEN\s+LUNCH/i, /daily\s+canteen\s+menu/i, /^Mains$/i],

  // Anything after this matcher (including the matching line itself) will be trimmed from the end.
  END_SECTIONS_MATCHERS: [
    /CANTEEN\s+DINNER/i,
    /18:00\s+-\s+20:00/i,
    /^\s*DINNER\s*$/i,
    /terrace\s+caf[eé]\s+dinner/i,
    /DINNER\s+MENU/,
  ],

  // Matchers to determine if a line is specifying a subsection, e.g. sides, and the name of the subsection.
  SUBSECTION_MATCHERS: [
    [/^\s*SIDE(S)?\s*:/i, 'Sides: '],
    [/^\s*add\s+on(s)?\s*:/i, 'Add on: '],
    [/^\s*EXTRA(S)?\s*:/i, 'Extras: '],
    [/^\s*Made\s+to\s+order\s+pizza\s+bar\s*:/i, 'Made to order pizza bar: '],
    [/^\s*£/, '£'], // If we have a price on a new line it's end of that item and we need to trigger a section duplication
  ],

  CAFE_SECTION_TITLES: cafeSections.map(({ displayName }) => displayName),
};
