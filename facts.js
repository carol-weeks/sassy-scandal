// SPDX-License-Identifier: AGPL-3.0-or-later
// Sassy Searches: the facts and questions for the word and trivia games. All written for this app.
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";
// ---- Break Up the Clique: theme | four groups, each with its name and four words.
var PILES = `
At the county fair|rides:carousel,Ferris wheel,bumper cars,roller coaster|fair food:corn dog,funnel cake,cotton candy,caramel apple|farm animals on show:heifer,piglet,rooster,billy goat|contests:pie eating,sack race,tug of war,arm wrestling
In the kitchen|things that cut:cleaver,peeler,grater,paring knife|things that get hot:oven,toaster,griddle,kettle|spices:cinnamon,nutmeg,paprika,cumin|things that hold food:bowl,platter,jar,lunch box
On the farm|animals in the barn:cow,horse,mule,sheep|grains:wheat,oats,barley,rye|machines:tractor,combine,baler,plow|farm buildings:silo,henhouse,stable,milking shed
At the beach|things to wear:bikini,flip flops,sunhat,goggles|creatures:crab,jellyfish,seagull,clam|toys:pail,surfboard,beach ball,frisbee|kinds of water:wave,tide,surf,foam
A trip to the zoo|big cats:lion,tiger,leopard,jaguar|birds:flamingo,ostrich,peacock,toucan|animals that climb:gorilla,lemur,koala,sloth|reptiles:crocodile,python,iguana,tortoise
In the toolbox|things that hold wood together:nail,screw,bolt,glue|things that turn:screwdriver,wrench,drill,crank|things that measure:ruler,level,tape,square|things that smooth:sandpaper,plane,file,sander
Music night|strings:violin,banjo,harp,cello|brass:trumpet,tuba,trombone,bugle|drums and shakers:bongos,maraca,snare,tambourine|kinds of songs:lullaby,hymn,ballad,anthem
Wedding day|people:bride,groom,best man,flower girl|clothes:veil,tuxedo,gown,bow tie|things to eat:cake,mints,shrimp,punch|flowers:rose,lily,orchid,baby's breath
In Grandma's sewing room|cloth:flannel,velvet,denim,corduroy|sharp things:needle,pin,scissors,seam ripper|things that close clothes:button,zipper,snap,hook|stitches and trims:hem,ruffle,lace,pleat
A day at school|subjects:history,spelling,science,algebra|people:teacher,principal,janitor,coach|things to write with:pencil,crayon,chalk,marker|rooms:library,gym,cafeteria,office
Under the sea|fish:tuna,cod,salmon,herring|shells:clam,oyster,conch,scallop|sea mammals:whale,dolphin,seal,manatee|things people left there:anchor,shipwreck,treasure,cannon
In the garden|flowers:tulip,daisy,marigold,zinnia|vegetables:carrot,lettuce,radish,beet|tools:rake,hoe,trowel,shears|visitors:bee,worm,ladybug,rabbit
Going somewhere|by air:jet,helicopter,glider,balloon|by water:canoe,ferry,raft,submarine|by rail:trolley,subway,caboose,locomotive|on two wheels:bicycle,scooter,motorcycle,moped
In the sky|planets:Mars,Venus,Saturn,Neptune|weather:cloud,thunder,rainbow,snow|birds:eagle,hawk,swallow,crow|things people fly:kite,drone,airplane,blimp
Time for breakfast|drinks:coffee,orange juice,milk,tea|meat:bacon,sausage,ham,corned beef|from the griddle:pancake,waffle,French toast,crepe|things to spread:butter,jam,honey,cream cheese
Camping trip|places to sleep:tent,cabin,hammock,sleeping bag|things that give light:lantern,campfire,flashlight,candle|night creatures:owl,raccoon,firefly,coyote|things to eat:hot dog,marshmallow,trail mix,beans
A house tour|rooms:bedroom,pantry,attic,den|things to sit on:sofa,stool,rocker,bench|floors and floor covers:carpet,tile,rug,linoleum|things on the wall:mirror,painting,clock,calendar
Dressing up|hats:fedora,bonnet,beret,derby|shoes:loafer,sandal,slipper,high heel|jewelry:necklace,bracelet,earring,brooch|for cold weather:parka,mittens,scarf,earmuffs
Stories we know|fairy tale girls:Cinderella,Rapunzel,Gretel,Snow White|scary ones:witch,ogre,giant,dragon|homes:castle,cottage,tower,cave|magic things:wand,beanstalk,glass slipper,flying carpet
In the Bible|women:Ruth,Esther,Sarah,Martha|apostles:Peter,Andrew,Thomas,Matthew|places:Jericho,Nazareth,Egypt,Babylon|books of law and song:Genesis,Exodus,Psalms,Proverbs
Christmas time|reindeer:Dasher,Prancer,Vixen,Blitzen|on the tree:tinsel,ornament,star,garland|goodies:eggnog,fruitcake,gingerbread,candy cane|in the manger scene:shepherd,wise man,donkey,angel
Out West|people:cowboy,sheriff,outlaw,blacksmith|things on a horse:saddle,bridle,stirrup,reins|animals:buffalo,coyote,rattlesnake,longhorn|plants:cactus,sagebrush,tumbleweed,yucca
At the hospital|people:nurse,surgeon,patient,visitor|tools:stethoscope,thermometer,scalpel,syringe|body parts:lung,kidney,spine,liver|things that help you heal:bandage,cast,pill,ointment
Ball game|in baseball:bunt,home run,shortstop,dugout|in football:touchdown,quarterback,fumble,field goal|in basketball:dribble,slam dunk,rebound,free throw|in tennis:racket,volley,ace,backhand
Money matters|coins:penny,nickel,dime,quarter|places to keep money:wallet,purse,safe,piggy bank|bills that come in the mail:rent,water,electric,phone|ways to get money:paycheck,prize,allowance,loan
In the forest|trees:oak,maple,birch,hickory|animals:deer,fox,squirrel,bear|things on the ground:acorn,pinecone,moss,toadstool|water:creek,pond,spring,waterfall
Around the world|countries:Brazil,Kenya,Japan,Norway|cities:Paris,Cairo,Tokyo,Chicago|rivers:Nile,Amazon,Danube,Mississippi|mountains:Everest,Kilimanjaro,Matterhorn,Rainier
Game night|board and tile games:checkers,chess,dominoes,backgammon|card games:rummy,bridge,poker,old maid|party games:charades,musical chairs,limbo,hot potato|outdoor games:croquet,horseshoes,hopscotch,tag
At the movies|kinds of movies:western,comedy,mystery,musical|snacks:popcorn,nachos,licorice,pretzel|people who make movies:director,actor,stuntman,cameraman|in the building:screen,lobby,aisle,ticket booth
How do you feel|happy:joyful,cheerful,merry,delighted|angry:furious,mad,irate,cross|afraid:scared,nervous,terrified,anxious|tired:sleepy,weary,drowsy,worn out
Puppy love|dog breeds:poodle,beagle,boxer,collie|things dogs wear:collar,leash,harness,name tag|sounds dogs make:bark,growl,whimper,howl|tricks:sit,roll over,shake hands,play dead
Rocks and riches|jewels:ruby,emerald,sapphire,diamond|metals:gold,silver,copper,iron|plain rocks:granite,slate,limestone,sandstone|places rocks come from:quarry,volcano,mine,cliff
At the bakery|breads:rye,sourdough,pumpernickel,baguette|sweets:eclair,cupcake,brownie,cookie|things in the dough:flour,yeast,sugar,salt|baker's gear:apron,rolling pin,mixer,oven mitt
Long ago|in ancient Egypt:mummy,pyramid,pharaoh,sphinx|knights and castles:moat,drawbridge,jousting,armor|pirates:treasure map,eye patch,plank,parrot|cave people:mammoth,stone axe,cave painting,spear
Four seasons|spring:tulip,umbrella,baby bird,Easter egg|summer:swimming pool,lemonade,sunburn,fireworks|fall:pumpkin,rake,football,hayride|winter:snowman,icicle,sled,hot cocoa
The color wheel|red things:cherry,stop sign,fire truck,ruby|yellow things:lemon,canary,school bus,banana|green things:lime,grass,frog,pickle|white things:snow,milk,cotton,salt
`.trim().split("\n").map(function (l) { var p = l.split("|"); return { theme: p[0], groups: p.slice(1).map(function (g) { var q = g.split(":"); return { topic: q[0], words: q[1].split(",") }; }) }; });

// ---- Spot the Fib: theme | the fib | the truth about it | four things that are true.
var FIBS = `
Storms|Lightning never strikes the same place twice.|It often does. Tall buildings get hit again and again.|Lightning hits the Empire State Building about twenty times in a usual year.|A bolt of lightning is hotter than the surface of the sun.|Thunder is the sound of air heated very fast by lightning.|The calm middle of a hurricane is called the eye.
Creatures of the night|Bats are blind.|Bats can see. Many of them also find their way by listening to echoes.|An owl cannot roll its eyes. It turns its whole head instead.|Bats are the only mammals that can truly fly.|Fireflies are beetles.|Most moths have a good sense of smell, and use their antennae for it.
Fish tales|A goldfish can only remember things for three seconds.|Goldfish can remember things for months.|Male seahorses carry the babies.|Sharks have been on Earth longer than trees.|A salmon can find its way back to the stream where it hatched.|A flounder has both eyes on one side of its head.
Your brain|People use only ten percent of their brains.|We use all of the brain, even while we sleep.|The brain itself cannot feel pain.|The left side of the brain mostly controls the right side of the body.|The brain uses about a fifth of the body's energy.|A grown-up's brain weighs about three pounds.
Seen from space|You can easily see the Great Wall of China from the moon.|From the moon you cannot see it at all.|Footprints on the moon can last for a very long time, because there is no wind.|Astronauts on the space station see many sunrises every day.|Astronauts get a little taller in space.|On the moon you would weigh about one sixth of what you weigh here.
On the ranch|Bulls get angry when they see the color red.|Bulls cannot see red well. It is the moving cape that bothers them.|Cows can have best friends.|Goats have pupils shaped like rectangles.|Horses can sleep standing up.|A baby horse can stand within a few hours of being born.
Famous rulers|Napoleon was much shorter than other men of his time.|He was about average, around five feet seven inches tall.|Cleopatra lived closer in time to the moon landing than to the building of the Great Pyramid.|Queen Victoria ruled Britain for more than sixty years.|King Tut became pharaoh when he was a child.|George Washington did not live in the White House.
Big birds|Ostriches bury their heads in the sand when they are scared.|They do not. They put their heads down to turn their eggs, or they run.|An ostrich's eye is bigger than its brain.|The ostrich can run faster than any person.|Emus cannot fly.|Flamingos get their pink color from their food.
The North and South Poles|Wild penguins live at the North Pole.|Nearly all penguins live in the southern half of the world. None live at the North Pole.|Under its fur, a polar bear has black skin.|Antarctica is the largest desert in the world.|The South Pole is colder than the North Pole.|Near the poles, the sun can stay up all night in summer.
Creepy crawlies|Spiders are insects.|Spiders are arachnids. They have eight legs, and insects have six.|Butterflies taste with their feet.|Bees can tell other bees where flowers are by dancing.|Ants can carry things many times heavier than they are.|A caterpillar has only six true legs.
Desert animals|Camels keep water in their humps.|The humps are full of fat. It is food for a long trip.|A camel can close its nostrils against the sand.|Many rattlesnakes hunt at night, when it is cooler.|The fennec fox has very large ears that help it stay cool.|Some desert mice hardly ever need to drink.
Who invented it|Thomas Edison got the first patent for the telephone.|That was Alexander Graham Bell, in 1876.|Louis Braille was a teenager when he invented braille.|Play-Doh started out as a wallpaper cleaner.|Bubble wrap was first meant to be wallpaper.|The microwave oven came out of work on radar.
Capital cities|The capital of Australia is Sydney.|The capital is Canberra.|The capital of Canada is Ottawa.|The capital of Alaska cannot be reached by road.|The capital of Kentucky is Frankfort.|The capital of Turkey is not Istanbul.
Vikings and knights|Viking warriors wore helmets with horns.|There is no proof of that. The idea became popular in the 1800s, from costumes.|Vikings reached North America before Columbus did.|Some Vikings were buried in ships.|Knights began their training as young boys.|Many castle staircases are built as spirals.
Milk and cheese|Hippopotamus milk is pink.|It is white, like other milk.|Most of a glass of milk is water.|Real mozzarella can be made from the milk of water buffalo.|Butter is made by shaking or churning cream.|The holes in Swiss cheese are made by gas bubbles.
Man's best friend|Dogs see only in black and white.|Dogs see blue and yellow.|A dog's nose print is different from every other dog's.|Dogs sweat through their paws.|Puppies are born with their eyes closed.|The basenji is a dog that hardly ever barks.
Hands and joints|Cracking your knuckles gives you arthritis.|Studies have not found that it does.|Koalas have fingerprints that look a lot like ours.|Identical twins have different fingerprints.|More than a quarter of your bones are in your hands.|Fingernails grow faster than toenails.
Whales and dolphins|Whales are fish.|Whales are mammals. They breathe air and feed their babies milk.|Dolphins sleep with half of the brain at a time.|The blue whale is the largest animal that has ever lived.|Humpback whales sing.|A killer whale is really a kind of dolphin.
Frogs and toads|You can catch warts by touching a toad.|Warts come from a virus that people pass on, not from toads.|Frogs can take in water through their skin.|Tadpoles breathe with gills.|Some frogs can freeze in winter and hop away in spring.|A frog uses its eyes to help push down its food.
Heart and blood|The blood inside your veins is blue.|Blood is always red. Veins only look blue through the skin.|An octopus has three hearts.|A shrimp carries its heart in its head.|Your heart beats about a hundred thousand times a day.|A whale's heart beats much slower than yours.
American landmarks|The Statue of Liberty was a present from England.|It was a present from France.|Mount Rushmore shows four presidents.|The Liberty Bell has a crack in it.|The Golden Gate Bridge is painted orange.|The Gateway Arch in Saint Louis is as wide as it is tall.
Art museum|Michelangelo painted the Mona Lisa.|Leonardo da Vinci painted it.|The Mona Lisa was once stolen from its museum.|Vincent van Gogh sold very few paintings while he was alive.|Claude Monet painted water lilies again and again.|Michelangelo painted the ceiling of the Sistine Chapel.
Sound and silence|In outer space you could hear an explosion far away.|Sound needs something to travel through, and space is almost empty.|Sound travels faster through water than through air.|Light travels much faster than sound.|The smallest bone in your body is inside your ear.|Dogs can hear sounds that are too high for people.
Australian animals|Koalas are bears.|Koalas are marsupials. Their babies grow in a pouch.|Wombats make droppings shaped like cubes.|The platypus lays eggs.|A group of kangaroos is called a mob.|Kangaroos have trouble walking backwards.
The seasons|Earth is closest to the sun in July.|Earth is closest to the sun in early January.|When it is summer in Canada, it is winter in Argentina.|We have seasons because Earth is tilted.|The first day of spring has about as much day as night.|Trees in the far north can keep their needles all winter.
Sky high|A penny dropped from a skyscraper could kill someone.|A penny is too light, and the air slows it down.|The Eiffel Tower gets a little taller in hot weather.|Water boils at a lower temperature on a high mountain.|The Empire State Building was built in a little more than a year.|Skyscrapers are made to sway a little in the wind.
Gum and candy|Swallowed chewing gum stays in your stomach for seven years.|It comes out in a few days, like other things you cannot digest.|Chocolate is made from beans that grow in pods on trees.|Real licorice comes from a root.|A dentist helped invent the cotton candy machine.|Your stomach makes itself a new lining every few days.
Great writers|Shakespeare wrote Don Quixote.|Miguel de Cervantes wrote it.|Mark Twain was not the writer's real name.|Mary Shelley began Frankenstein when she was a teenager.|Agatha Christie wrote dozens of mysteries.|Doctor Seuss was not a medical doctor.
Reading and writing|Braille is a language.|Braille is a code of raised dots. It can write many languages.|The dot over a small letter i is called a tittle.|Q is the only letter that is not in the name of any American state.|The word alphabet comes from the first two Greek letters.|Hebrew is read from right to left.
Nuts to that|Peanuts grow on trees.|Peanuts grow under the ground.|Peanuts are related to beans.|Almonds are seeds from a fruit like a peach.|A coconut can float across the ocean.|Squirrels do not find all the nuts they bury.
The planets|Jupiter is the smallest planet.|Jupiter is the largest planet. Mercury is the smallest.|Venus is hotter than Mercury, even though Mercury is closer to the sun.|Venus takes longer to spin around once than to travel around the sun.|Uranus spins lying on its side.|The planet Neptune was found with the help of math.
Maps and borders|The United States owns Antarctica.|Nobody does. Many countries share it under a treaty.|Alaska has a longer coastline than any other state.|Russia has eleven time zones.|Australia is wider than the moon.|The smallest country in the world is inside the city of Rome.
Masters of disguise|Chameleons change color mainly to match whatever is behind them.|They change mostly to show their mood and to control their temperature.|An octopus can change its color in less than a second.|Some harmless snakes look like dangerous ones.|The snowshoe hare turns white in winter.|A stick insect looks like a twig.
Bones|An adult human has one hundred bones.|A grown-up usually has 206.|A newborn baby has more bones than a grown-up.|A giraffe has the same number of neck bones as a person.|Sharks have no bones at all.|The longest bone in your body is in your thigh.
What is a plant|Mushrooms are plants.|Mushrooms are fungi, a group of their own.|To a plant scientist, a banana is a berry, and a strawberry is not.|Vanilla comes from an orchid.|Bamboo is a kind of grass.|Some plants catch and digest insects.
Rivers and lakes|The Amazon River is in Africa.|The Amazon is in South America. The Nile is in Africa.|The Nile flows from south to north.|The deepest lake in the world is in Russia.|Niagara Falls is shared by two countries.|Lake Superior is the largest of the Great Lakes.
Fruit basket|Oranges have always been named after their color.|It is the other way around. In English, the fruit had the name first.|Apples float because about a quarter of an apple is air.|Pizza with pineapple was invented in Canada.|Bananas give off a tiny, harmless bit of radiation.|A pumpkin is a fruit to a plant scientist.
Vegetables with a past|Eating carrots lets you see in total darkness.|Carrots have what your eyes need, but nobody can see with no light at all.|Many of the first carrots people grew were purple.|In the 1830s, tomato ketchup was sold as medicine.|Potatoes first came from South America.|Broccoli and cabbage are the same kind of plant.
Music makers|Beethoven was born deaf.|He began to lose his hearing in his twenties.|Beethoven went on writing music after he lost his hearing.|Stevie Wonder had a number one song when he was thirteen.|A piano has more than two hundred strings.|Mozart wrote music before he was ten.
Going for the gold|Olympic gold medals are solid gold.|They are mostly silver, with a thin coat of gold.|The five Olympic rings stand for five parts of the world.|Art contests were once part of the Olympic Games.|Tug of war was once an Olympic sport.|The first modern Olympic Games were held in Athens.
`.trim().split("\n").map(function (l) { var p = l.split("|"); return { theme: p[0], fib: p[1], more: p[2], truths: p.slice(3) }; });

// ---- What Came First: theme, and then year and event, year and event.
var TIMELINES = `
Up in the air|1783:Two Frenchmen flew in a hot air balloon|1903:The Wright brothers flew an airplane|1927:Charles Lindbergh flew alone across the Atlantic|1932:Amelia Earhart flew alone across the Atlantic|1937:The airship Hindenburg burned|1947:A pilot first flew faster than sound|1957:Sputnik, the first satellite, went into space|1961:Yuri Gagarin became the first person in space|1969:People walked on the moon|1981:The space shuttle flew for the first time|1990:The Hubble Space Telescope went into space
American beginnings|1492:Columbus first sailed to the Americas|1565:Saint Augustine, Florida was founded|1607:English settlers came to Jamestown|1620:The Mayflower sailed|1773:Colonists threw tea into Boston Harbor|1776:The Declaration of Independence was signed|1789:George Washington became the first president|1804:Lewis and Clark set out for the West|1848:Gold was found in California|1869:A railroad joined the east and west of the United States|1912:Arizona became a state|1959:Hawaii became a state
Doctors and medicine|1628:William Harvey explained how blood moves through the body|1796:Edward Jenner gave the first smallpox vaccination|1846:Doctors showed that ether could stop pain in surgery|1854:Florence Nightingale nursed soldiers in the Crimean War|1881:Clara Barton started the American Red Cross|1895:X rays were discovered|1928:Alexander Fleming discovered penicillin|1955:The polio vaccine was ready for everyone|1967:A human heart was transplanted for the first time|1978:The first test tube baby was born|2003:Scientists finished reading the human genome
Bright ideas|1455:Gutenberg printed his Bible|1752:Benjamin Franklin studied lightning with a kite|1793:Eli Whitney invented his cotton gin|1824:Louis Braille worked out his system of raised dots|1844:Samuel Morse sent a famous message by telegraph|1876:Alexander Graham Bell patented the telephone|1879:Edison showed a light bulb that lasted|1901:Marconi sent a radio signal across the Atlantic|1938:The ballpoint pen was patented by the Biro brothers|1973:The first call was made on a handheld cell phone|1989:The World Wide Web was proposed|2007:The first iPhone was sold
The fight for freedom|1215:King John of England put his seal on the Magna Carta|1431:Joan of Arc died|1776:The Declaration of Independence was signed|1789:The French Revolution began|1849:Harriet Tubman escaped from slavery|1863:Lincoln signed the Emancipation Proclamation|1920:Women across the United States won the right to vote|1947:India became independent|1955:Rosa Parks kept her seat on the bus|1963:Doctor King gave his I Have a Dream speech|1990:Nelson Mandela walked out of prison|1994:Nelson Mandela became president of South Africa
Buildings and bridges|1248:Work began on Cologne Cathedral|1632:Work began on the Taj Mahal|1800:John Adams moved into the White House|1883:The Brooklyn Bridge opened|1886:The Statue of Liberty was opened in New York|1889:The Eiffel Tower was finished|1914:The Panama Canal opened|1931:The Empire State Building opened|1937:The Golden Gate Bridge opened|1965:The Gateway Arch was finished|1973:The Sydney Opera House opened|2010:The Burj Khalifa in Dubai opened
Books and stories|1455:Gutenberg printed his Bible|1605:The first part of Don Quixote came out|1611:The King James Bible was printed|1719:Robinson Crusoe was published|1813:Pride and Prejudice was published|1843:A Christmas Carol was published|1865:Alice in Wonderland was published|1900:The Wonderful Wizard of Oz was published|1937:The Hobbit was published|1952:Charlotte's Web was published|1960:To Kill a Mockingbird was published|1997:The first Harry Potter book came out
Music through the years|1709:The piano was new in Italy|1741:Handel wrote Messiah|1824:Beethoven's last symphony was first played|1877:Edison recorded his own voice|1892:The Nutcracker was danced for the first time|1924:Rhapsody in Blue was first played|1948:Long playing records went on sale|1956:Elvis Presley had his first number one hit|1964:The Beatles first came to America|1981:Music television, MTV, began|1985:The Live Aid concerts were held|2001:The first iPod was sold
Sports and games|1743:Jack Broughton wrote rules for boxing|1823:Rugby was born, as the story goes, when a boy ran with the ball|1875:The first Kentucky Derby was run|1891:Basketball was invented|1896:The first modern Olympic Games were held in Athens|1903:The first World Series was played|1936:Jesse Owens won four gold medals in Berlin|1947:Jackie Robinson joined the Brooklyn Dodgers|1960:Wilma Rudolph won three gold medals in Rome|1967:The first Super Bowl was played|1980:The United States hockey team beat the Soviet Union|1996:The Olympic Games were held in Atlanta
On the move|1271:Marco Polo set out for China|1519:Magellan's ships set out to sail around the world|1620:The Mayflower sailed|1769:A steam wagon was built in France|1807:Robert Fulton's steamboat ran on the Hudson River|1869:The Suez Canal opened|1886:Karl Benz patented his motor car|1908:Henry Ford sold the first Model T|1912:The Titanic sank|1956:Work began on the Interstate highways|1976:The Concorde began carrying passengers|1994:The tunnel under the English Channel opened
Movies, radio and television|1839:The first kind of photograph was shown to the public|1888:The Kodak camera went on sale|1895:The Lumiere brothers showed movies in Paris|1920:A Pittsburgh station told election results by radio|1927:The Jazz Singer brought talking to the movies|1937:Snow White and the Seven Dwarfs opened|1939:The Wizard of Oz opened|1951:I Love Lucy began|1955:Disneyland opened in California|1969:Sesame Street began|1977:The first Star Wars movie opened|1995:Toy Story opened
The world turned upside down|1347:The Black Death reached Europe|1517:Martin Luther nailed up his ninety-five points, as the story goes|1666:The Great Fire burned London|1755:An earthquake destroyed Lisbon|1838:The Cherokee were forced west on the Trail of Tears|1871:The Great Fire burned Chicago|1906:An earthquake shook San Francisco|1914:World War One began|1929:The stock market crashed|1941:Japan attacked Pearl Harbor|1945:World War Two ended|1980:Mount Saint Helens erupted|1989:The Berlin Wall came down
`.trim().split("\n").map(function (l) { var p = l.split("|"); return { theme: p[0], events: p.slice(1).map(function (e) { var i = e.indexOf(":"); return { year: +e.slice(0, i), what: e.slice(i + 1) }; }) }; });

// ---- Passport Words: word | language | story | languages that would also be partly right, so they are never offered
var ORIGINS = `
robot|Czech|It comes from robota, hard forced work, and was made famous by a play in 1920.|Polish,Russian
kindergarten|German|It means a garden for children.|Dutch
shampoo|Hindi|It comes from a word for pressing or massaging.
pajamas|Hindi|It comes from words that mean clothing for the legs.|Persian
tsunami|Japanese|It means harbor wave.
emoji|Japanese|It means picture character. It has nothing to do with the word emotion.
karaoke|Japanese|It means empty orchestra.
karate|Japanese|It means empty hand.
tycoon|Japanese|It comes from a word for a great lord.
ketchup|Chinese|It was first the name of a fish sauce, with no tomatoes at all.|Malay
algebra|Arabic|It comes from al-jabr, putting broken parts back together.
sofa|Arabic|It comes from suffa, a long bench.|Turkish,French
giraffe|Arabic|It comes from zarafa.|French,Italian
restaurant|French|It comes from a word for restoring. The first ones sold healthy soups.
souvenir|French|It means to remember.
dandelion|French|It means lion's tooth, because of the jagged leaves.
bouquet|French|It first meant a little clump of trees.
garage|French|It comes from a word for putting something in a safe place.
umbrella|Italian|It means little shade. The first ones kept off the sun.
broccoli|Italian|It means little sprouts.
spaghetti|Italian|It means little strings.
piano|Italian|It is short for pianoforte, which means soft and loud.
paparazzi|Italian|It comes from a photographer named Paparazzo in a film from 1960.
mosquito|Spanish|It means little fly.|Portuguese
vanilla|Spanish|It means little pod.
alligator|Spanish|It comes from el lagarto, the lizard.
patio|Spanish|It is the open yard inside a house.
rodeo|Spanish|It first meant rounding up the cattle.
cookie|Dutch|It comes from koekje, little cake.|German
coleslaw|Dutch|It means cabbage salad.|German
boss|Dutch|It comes from baas, which means master.|German
Santa Claus|Dutch|It comes from Sinterklaas, a name for Saint Nicholas.|German
yacht|Dutch|It comes from a fast ship made for hunting pirates.|German
chocolate|Nahuatl|That is the language of the Aztecs, who drank it, without sugar.|Spanish
tomato|Nahuatl|That is the language of the Aztecs. They called it tomatl.|Spanish
coyote|Nahuatl|That is the language of the Aztecs. They called it coyotl.|Spanish
avocado|Nahuatl|That is the language of the Aztecs. They called it ahuacatl.|Spanish
ski|Norwegian|It comes from an old word for a split piece of wood.|Swedish,Danish,Icelandic
smorgasbord|Swedish|It means a table of open sandwiches.|Norwegian,Danish
sauna|Finnish|The country has about one sauna for every two people.|Swedish,Norwegian
hamburger|German|It is named after the city of Hamburg. There is no ham in it.
pretzel|German|It comes from a word for little arms. Look at how it is folded.|Yiddish
poodle|German|It comes from a word for splashing in water. Poodles were water dogs.|Dutch
noodle|German|It comes from Nudel.|Dutch,Yiddish
rucksack|German|It means a bag for the back.|Dutch
dinosaur|Greek|It means terrible lizard.|Latin
telephone|Greek|It means far sound.|Latin,French
octopus|Greek|It means eight feet.|Latin
astronaut|Greek|It means star sailor.|Latin
hippopotamus|Greek|It means river horse.|Latin
photograph|Greek|It means writing with light.|Latin
galaxy|Greek|It comes from the word for milk, like our Milky Way.|Latin
whiskey|Gaelic|It comes from words that mean water of life.
slogan|Gaelic|It first meant a battle cry.
galore|Gaelic|It comes from words that mean enough, or plenty.
yogurt|Turkish|It comes from a word for thickening.|Arabic,Persian
orangutan|Malay|It means person of the forest.|Chinese
raccoon|Powhatan|That is a Native American language of Virginia. It means the one who scratches with its hands.
geyser|Icelandic|It comes from Geysir, the name of a hot spring that gushes.|Norwegian,Swedish,Danish
bagel|Yiddish|It comes from a word for a ring.|German,Polish
klutz|Yiddish|It comes from a word for a block of wood.|German
ukulele|Hawaiian|It means jumping flea, perhaps because of the player's quick fingers.
wiki|Hawaiian|It means quick.
safari|Swahili|It means a journey.|Arabic
paprika|Hungarian|It is the spice that makes goulash red.|Serbian
coach|Hungarian|It is named after Kocs, a town that made fine carriages.|German,French
taboo|Tongan|Captain Cook heard it on the islands of Tonga in 1777.|Hawaiian
`.trim().split("\n").map(function (l) { var p = l.split("|"); return { word: p[0], from: p[1], story: p[2], not: (p[3] || "").split(",") }; });

// ---- Say What: saying | meaning | a little more
var SAYINGS = `
break the ice|get people talking and feeling at ease|Like a ship that breaks the ice so that others can follow.
bite the bullet|get through something hard and get it over with|You do not want to, but you go to the dentist anyway.
spill the beans|tell a secret|Oops. Now everyone knows about the surprise party.
once in a blue moon|almost never|A blue moon is a second full moon in one month. It comes about every two and a half years.
under the weather|a little sick|You have a cold, so you stay home.
a piece of cake|very easy|That test was a piece of cake.
let the cat out of the bag|give away a secret by mistake|Nobody is sure which cat, or which bag.
cost an arm and a leg|be very expensive|Have you seen the price of that car?
hit the nail on the head|say exactly the right thing|You found the real problem on the first try.
barking up the wrong tree|looking in the wrong place or blaming the wrong person|Like a hunting dog at the wrong tree, while the raccoon sits in another one.
when pigs fly|never|He will clean his room when pigs fly.
the last straw|the one small thing that is finally too much|From the straw that broke the camel's back.
burn the midnight oil|work late into the night|From the days of oil lamps.
beat around the bush|avoid saying what you really mean|Come on, just tell me.
add fuel to the fire|make a bad situation worse|They were already angry, and then you laughed.
cry over spilled milk|be upset about something that cannot be changed|What is done is done.
the early bird catches the worm|people who come first get the best chance|That is why some shoppers stand in line before the store opens.
do not count your chickens before they hatch|do not be sure of something before it happens|It comes from an old fable about a milkmaid with big dreams.
a stitch in time saves nine|fix a small problem now, before it gets big|Sew up a little hole, and it will not become a large one.
actions speak louder than words|what you do matters more than what you say|Do not just promise to help. Help.
bury the hatchet|make peace|It comes from a real peace custom of some Native American nations.
break a leg|good luck|Actors say it, because wishing good luck in a theater is said to bring bad luck.
turn over a new leaf|start fresh and do better|The leaf is the page of a book.
a wolf in sheep's clothing|a dangerous person who seems harmless|It is an old warning, found in the Bible.
steal someone's thunder|take the attention or credit away from another person|In 1709 a writer invented a thunder machine for his play, and another theater copied it.
the ball is in your court|it is your turn to decide|It comes from tennis.
throw in the towel|give up|In boxing, a helper throws a towel into the ring to stop the fight.
pass with flying colors|do very well|Ships came home from a victory with their flags, their colors, flying.
rule of thumb|a handy guide that is right most of the time|People used to measure things with a thumb.
wear your heart on your sleeve|show your feelings openly|Shakespeare used it in the play Othello.
raining cats and dogs|raining very hard|Nobody knows for sure where it comes from. Take an umbrella.
a blessing in disguise|something that seems bad but turns out good|You missed the bus, and then met your best friend.
rome was not built in a day|big things take time|Be patient with yourself.
read between the lines|understand what is meant but not said|She said she was fine, but you could tell.
have your cake and eat it too|want two things that cannot go together|Once the cake is eaten, it is gone.
feel like a fish out of water|feel out of place|The first day at a new school can be like that.
kill two birds with one stone|do two jobs with one action|You walk the dog, and mail a letter on the way.
the whole nine yards|everything, all of it|Nobody has proved where it comes from, but there are many guesses.
keep your chin up|stay hopeful in a hard time|It will get better.
make a mountain out of a molehill|treat a small problem like a huge one|It is only a tiny scratch.
go the extra mile|do more than people expect|It comes from the Bible, from the Sermon on the Mount.
a dime a dozen|very common and not worth much|Once you really could buy a dozen of some things for a dime.
cold feet|sudden fear just before something important|It can happen to a groom on the wedding day.
on cloud nine|extremely happy|She won first prize.
the elephant in the room|a big problem that nobody wants to talk about|Everyone sees it, and everyone keeps quiet.
pull yourself up by your bootstraps|get ahead by your own effort|It began as a joke about something impossible.
`.trim().split("\n").map(function (l) { return l.split("|"); });

// ---- Clue by Clue: kind | answer | five clues, from hard to easy
var CLUES = `
person|Harriet Tubman|I was born into slavery in Maryland.|A head injury gave me sudden sleeping spells all my life.|I worked as a nurse, scout and spy in the Civil War.|I went back again and again to lead people to freedom.|I was the best known conductor on the Underground Railroad.
person|Albert Einstein|I played the violin to help me think.|I once worked in a patent office in Switzerland.|I was asked to be president of Israel, and I said no.|I won the Nobel Prize in Physics in 1921.|My most famous equation is E equals M C squared.
person|Helen Keller|I rode in airplanes, and even took the controls once.|I spoke up for women's right to vote.|I lost my sight and hearing before I was two.|I wrote a book called The Story of My Life.|My teacher, Anne Sullivan, spelled words into my hand.
person|Amelia Earhart|I worked as a nurse's aide in Canada during World War One.|I had my own line of clothes.|I was born in Kansas in 1897.|In 1932 I flew across the Atlantic alone.|I disappeared in 1937 while trying to fly around the world.
person|Martin Luther King Junior|I started college when I was fifteen.|My birthday is in January.|I won the Nobel Peace Prize in 1964.|I helped lead the bus boycott in Montgomery.|I gave the speech that says I have a dream.
person|Marie Curie|I was born in Warsaw, in Poland.|I named an element after my home country.|My notebooks are still radioactive.|I won Nobel Prizes in two different sciences.|With my husband Pierre, I discovered radium.
person|Abraham Lincoln|I was a good wrestler when I was young.|I am the only president who held a patent.|I was born in a log cabin in Kentucky.|I kept papers in my tall hat.|I was president during the Civil War.
person|Ray Charles|I learned to read music in braille.|I was born in Georgia, and my state made one of my recordings its official song.|I lost my sight when I was about seven.|I mixed gospel and blues into what people call soul.|I sang Hit the Road Jack.
person|Rosa Parks|I worked as a seamstress.|I was a secretary for the N A A C P.|I later worked for a congressman in Detroit.|In 1955 I was arrested in Montgomery, Alabama.|I would not give up my seat on a bus.
person|Leonardo da Vinci|I often wrote my notes backwards, like in a mirror.|I bought caged birds to set them free.|I drew flying machines hundreds of years before airplanes.|I painted The Last Supper.|I painted the Mona Lisa.
person|Benjamin Franklin|I wrote under the name Silent Dogood when I was a teenager.|I invented swim fins as a boy.|I made a musical instrument out of glass.|I helped write the Declaration of Independence, and I invented bifocal glasses.|I am famous for flying a kite in a storm.
person|William Shakespeare|I left my wife my second best bed in my will.|I had twins named Hamnet and Judith.|I was born in Stratford upon Avon.|My plays were put on at the Globe.|I wrote Romeo and Juliet.
place|Egypt|My people were among the first to keep bees.|My old writing uses little pictures.|Most of my land is desert.|The Nile River runs through me.|The Great Pyramid and the Sphinx are here.
place|Hawaii|My alphabet has only thirteen letters, and one of them is a little break in the voice.|I was a kingdom once, with a royal palace.|I am the only American state that grows a lot of coffee.|I am made of islands built by volcanoes.|People greet you with aloha.
place|Alaska|I was sold for about two cents an acre.|My capital cannot be reached by road.|In one of my towns, the sun does not set for more than two months in summer.|I have the tallest mountain in North America.|I am the largest American state.
place|Japan|My trains are famous for being on time.|I have thousands of islands, and millions of vending machines.|People here bow to say hello.|Sumo wrestling comes from here.|My capital is Tokyo.
place|Australia|I have more camels than you would expect.|My biggest living thing is a reef.|Christmas comes in the summer here.|I am a country and a continent.|Kangaroos and koalas live here.
place|Paris|My underground train system opened in 1900.|My nickname is the City of Light.|The cathedral of Notre Dame is here.|You can see the Mona Lisa in my museum, the Louvre.|The Eiffel Tower stands here.
place|Italy|I have two tiny countries inside my borders.|I am the birthplace of the piano and of opera.|I am shaped like a boot.|The tower of Pisa leans here.|My capital is Rome.
place|Antarctica|I have no capital and no cities.|I hold most of the fresh water in the world, frozen.|Scientists live here, but nobody lives here for good.|The South Pole is here.|I am the coldest continent, and penguins love me.
place|New York City|I was the first capital of the United States under the Constitution.|I was once called New Amsterdam.|I have five boroughs.|Central Park and Broadway are here.|The Statue of Liberty stands in my harbor.
place|India|The game of chess began here.|The number zero was worked out here as a real number.|I have more people than any other country.|The Ganges River runs through me.|The Taj Mahal is here.
place|Texas|I was my own country for almost ten years.|The armadillo is one of my state mammals.|Mission Control for American astronauts is here.|The Alamo is here.|I am called the Lone Star State.
place|The Grand Canyon|Some of my rocks are almost two billion years old.|A village deep inside me gets its mail by mule.|I am about a mile deep.|The Colorado River carved me.|I am a giant hole in Arizona, and visitors cannot stop taking pictures of me.
animal|Octopus|I have blue blood.|I can squeeze through a tiny hole, because I have no bones.|I can taste with my arms.|I squirt ink when I am scared.|I have eight arms.
animal|Elephant|I can hear sounds too low for people.|I am afraid of bees.|I carry my baby for almost two years.|I am the largest animal on land.|I have a long trunk.
animal|Giraffe|I have the same number of neck bones as you do.|I sleep only a few hours a day.|My tongue is dark and very long.|I can see danger from far away.|I am the tallest animal in the world.
animal|Penguin|I can drink salt water.|Some of us give a pebble as a present.|I have wings, but I do not fly.|I slide on my belly over the ice.|I look like I am wearing a tuxedo.
animal|Bat|One of me may eat hundreds of insects in an hour.|I help plants by carrying pollen.|I find my way by listening to echoes.|I sleep hanging upside down.|I am the only mammal that can really fly.
animal|Dolphin|I sleep with half of my brain at a time.|I have a whistle that works like my name.|I breathe through a hole on top of my head.|I live in a group called a pod.|I am a clever, playful animal of the sea, and I am not a fish.
animal|Owl|I have three eyelids on each eye.|I can hear a mouse under the snow.|My feathers make almost no noise when I fly.|I can turn my head very far around.|I hoot at night.
animal|Honeybee|I do a dance to give directions.|In my whole life I make only a small part of a teaspoon.|I have five eyes.|I live with thousands of sisters and one queen.|I make honey.
animal|Camel|I can close my nostrils.|I can drink about thirty gallons of water at once.|I have very long eyelashes.|I walk easily on sand.|I have one hump, or two.
animal|Beaver|My front teeth are orange, because there is iron in them.|My teeth never stop growing.|I slap the water with my tail to warn my family.|I cut down trees.|I build dams.
animal|Cat|I cannot taste sweet things.|I sleep more than half of the day.|In old Egypt, I was honored.|I usually land on my feet.|I purr, and I chase mice.
animal|Kangaroo|My newborn baby is the size of a jellybean.|I use my tail like an extra leg.|I have trouble walking backwards.|My baby is called a joey.|I hop, and I carry my baby in a pouch.
thing|The moon|I am slowly moving away from you, about an inch and a half a year.|There are footprints on me that may last for a million years.|I have no air and no weather.|I pull on the oceans and make the tides.|I shine at night, with light from the sun.
thing|A piano|I was invented around the year 1700.|I have more than two hundred strings.|I am a string instrument and a percussion instrument at once.|I usually have three pedals.|I have 88 keys.
thing|Chocolate|I was once used as money.|I begin as a bean in a pod on a tree.|People first drank me, and I was bitter.|I am bad for dogs.|I come in bars, and as kisses on Valentine's Day.
thing|Braille|I grew out of a code for soldiers to read in the dark.|My inventor lost his sight as a child, in his father's workshop.|I am used in every part of the world.|My cell has six places.|I am a way to read with your fingers.
thing|A compass|I was first used in China.|I do not like to be near a magnet.|Sailors could not do without me.|My needle is always sure of itself.|I show you which way is north.
thing|Ice|I take up more room than what I was made from.|That is why I can break a water pipe.|I float.|Skaters need me.|I am frozen water.
thing|A bicycle|The Wright brothers built and sold me before they built airplanes.|I gave many women new freedom in the 1890s.|An early kind of me was called a boneshaker.|I have a chain and pedals.|I have two wheels.
thing|A dictionary|I am never finished.|Noah Webster worked on one of me for more than twenty years.|I am full of words, but I have no story.|I put everything in order, from A to Z.|I tell you what words mean.
thing|The sun|Eight planets go around me.|My light needs about eight minutes to reach you.|I am made mostly of hydrogen.|More than a million Earths would fit inside me.|I am the star that gives you daytime.
thing|A rainbow|No two people see exactly the same one of me.|From an airplane, I can look like a full circle.|You see me only with the sun behind you.|I need light and drops of water.|I have red on the outside and violet on the inside.
thing|A clock|My first kind used water or shadows.|I have hands, but no fingers.|I have a face, but no eyes.|I may have an alarm.|I tell you what time it is.
thing|Paper|I was invented in China about two thousand years ago.|I was once made from old rags.|Today I am made mostly from wood.|I can be recycled.|You write on me.
`.trim().split("\n").map(function (l) { var p = l.split("|"); return { kind: p[0], answer: p[1], clues: p.slice(2) }; });


// ---- Close, Honey: question | number | a little more
var NUMBERS = `
How many bones does a grown-up usually have?|206|Babies have more, and some of them grow together.
How many keys are on a full piano?|88|52 are white and 36 are black.
How many states are in the United States?|50|Hawaii was the last to join, in August 1959.
How many cards are in a deck, without the jokers?|52|One for every week of the year.
How many squares are on a chess board?|64|Eight rows of eight.
How many hours are in a week?|168|That is seven times twenty-four.
How many minutes are in a day?|1440|And how many did you spend on word searches?
How many feet are in a mile?|5280|Denver is called the Mile High City.
How many teeth does a grown-up have, with the wisdom teeth?|32|Children have 20 baby teeth.
How many books are in the King James Bible, without the Apocrypha?|66|39 in the Old Testament and 27 in the New.
How many United States senators are there?|100|Two for every state.
How many members vote in the United States House of Representatives?|435|The number has been the same for about a hundred years.
How many days does the moon take to go from one full moon to the next, to the nearest day?|30|It is really about twenty-nine and a half.
How many degrees are in a full circle?|360|The idea goes back to ancient Babylon.
At how many degrees Fahrenheit does water boil at sea level?|212|That is 100 degrees Celsius.
How many apostles did Jesus choose?|12|The names are in the Gospel of Matthew, chapter 10.
How many dots can a standard braille letter have at most?|6|Two columns of three dots.
How many letters are in the Greek alphabet?|24|It begins with alpha and ends with omega.
How many ounces are in a pound?|16|And sixteen cups make a gallon.
How many teaspoons are in a cup?|48|That is sixteen tablespoons.
How many stripes are on the American flag?|13|One for each of the first colonies.
How many years did Queen Elizabeth the Second reign, in full years?|70|She became queen in 1952.
How many days did Apollo 11 take from launch to splashdown, to the nearest day?|8|It was the first trip to land people on the moon.
How many players from one team are on the field in baseball?|9|Nine innings, too.
How many miles long is a marathon, to the nearest mile?|26|26 miles and 385 yards, to be exact.
How many pounds are in a ton in America?|2000|A small car weighs more than that.
How many strings does a violin have?|4|G, D, A and E.
How many strings does a concert harp usually have?|47|It also has seven pedals.
How many dots are on a pair of dice, all together?|42|Opposite sides of a die always add up to seven.
How many legs does a lobster have, with its claws?|10|Crabs have ten, too.
How many countries are members of the United Nations?|193|South Sudan joined last, in 2011.
How many stories tall is the Empire State Building?|102|It was the tallest building in the world for about forty years.
How many feet tall is the Statue of Liberty, from the ground to the torch?|305|The statue alone is 151 feet.
How many years were in the Hundred Years' War?|116|It should have had a better name.
How many elements are in the periodic table?|118|The newest ones are made in laboratories.
How many miles per hour does a cheetah run at top speed, about?|65|Only for a few seconds.
How many minutes does sunlight need to reach Earth, about?|8|So you see the sun as it was eight minutes ago.
How many plays did Shakespeare write, by the usual count?|37|Some people count one or two more.
How many chemical elements are liquid at normal room temperature?|2|Mercury and bromine.
How many rings are in the Olympic symbol?|5|They stand for five parts of the world.
How many feet long is a basketball court in the N B A?|94|The basket is ten feet high.
`.trim().split("\n").map(function (l) { var p = l.split("|"); return { q: p[0], n: +p[1], more: p[2] }; });

// ---- Put Your Points on It: subject | question | right answer | three wrong ones | a little more
var TRIVIA = {
easy: `
Animals|What do you call a baby cat?|a kitten|a cub|a foal|a chick|A group of kittens is called a kindle.
Animals|Which bird is a symbol of peace?|the dove|the crow|the hawk|the turkey|In the Bible, a dove brought Noah an olive leaf.
Animals|Which animal is called the king of beasts?|the lion|the bear|the wolf|the elephant|Lions do not live in the jungle. They like open grassland.
Animals|How many legs does an insect have?|six|four|eight|ten|If you count eight, it is a spider.
Food|What is guacamole made from?|avocados|peas|limes|green beans|It comes from a word for avocado sauce in the Aztec language.
Food|Which food do bees make?|honey|syrup|butter|jam|They have made it for millions of years.
Food|What is the main thing in an omelet?|eggs|flour|potatoes|rice|French cooks fold them, and Spanish ones add potatoes.
Food|Raisins are dried what?|grapes|plums|cherries|figs|Dried plums are prunes.
Earth|What is the largest ocean?|the Pacific|the Atlantic|the Indian|the Arctic|It is bigger than all the land on Earth put together.
Earth|On which continent is Kenya?|Africa|Asia|Europe|South America|The equator runs through Kenya.
Earth|What comes out of a volcano?|lava|lemonade|sand|snow|While it is still under the ground, it is called magma.
Earth|Which direction does the sun rise from?|the east|the west|the north|the south|Because Earth spins toward the east.
Science|What planet do we live on?|Earth|Mars|Venus|Saturn|It is the only planet not named after a god.
Science|What gas do we need to breathe?|oxygen|helium|neon|hydrogen|About one fifth of the air is oxygen.
Science|Which planet has the most famous rings?|Saturn|Mars|Mercury|Venus|They are made of pieces of ice and rock.
Science|What does a thermometer measure?|temperature|weight|time|distance|Galileo helped invent an early kind.
Stories|Who lost a glass slipper?|Cinderella|Snow White|Rapunzel|Goldilocks|There are hundreds of Cinderella stories around the world.
Stories|What did Jack climb?|a beanstalk|a ladder|a tower|a mountain|He traded a cow for the beans.
Stories|Whose nose grew when he told a lie?|Pinocchio|Peter Pan|Aladdin|Tom Thumb|An Italian writer, Carlo Collodi, made him up.
Stories|How many bears did Goldilocks visit?|three|two|four|seven|In the oldest printed version, the visitor was an old woman.
History|Who was the first president of the United States?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams|He did not want to be called king.
History|In what kind of ship did the Pilgrims come to America?|the Mayflower|the Titanic|the Santa Maria|the Bounty|About a hundred passengers were on board.
History|What did people use for light before electric lamps?|candles and oil lamps|flashlights|neon signs|lasers|Many people made their own candles.
History|What were the big stone tombs of Egypt called?|pyramids|castles|igloos|temples|The largest was the tallest building in the world for thousands of years.
Music|How many strings does a usual guitar have?|six|four|eight|ten|A usual bass guitar has four.
Music|What do you hit to play a drum?|the head|the reed|the bow|the string|It used to be made of animal skin.
Music|Which of these is played with a bow?|the violin|the flute|the trumpet|the piano|The bow is strung with horsehair.
Music|What do you call a group of people who sing together?|a choir|an orchestra|a team|an audience|Singing together can make hearts beat in time.
Sports|In which sport do you hit a home run?|baseball|tennis|hockey|golf|Hank Aaron hit 755 of them.
Sports|What do you use to play tennis?|a racket|a club|a bat|a paddle|The first players used the palm of the hand.
Sports|How many points is a touchdown worth, before the extra point?|six|three|seven|two|A field goal is worth three.
Sports|What color medal is for second place?|silver|gold|bronze|blue|At the first modern games, winners got silver, not gold.
Kitchen|What do you use to roll out pie dough?|a rolling pin|a whisk|a ladle|a colander|A glass bottle works too, if you are in a pinch.
Kitchen|What makes bread rise?|yeast|salt|pepper|vinegar|Yeast is alive, and it gives off tiny bubbles of gas.
Holidays|In which month is Christmas?|December|November|January|October|Many people also celebrate on Christmas Eve.
Holidays|What is carved into a lantern at Halloween?|a pumpkin|a carrot|a potato|an onion|In Ireland, people first carved turnips.
The Bible|Who built an ark?|Noah|Moses|David|Jonah|It was three hundred cubits long.
The Bible|What did David use to fight Goliath?|a sling and a stone|a sword|a spear|a bow and arrow|He picked five smooth stones, and needed only one.
Words|What is the opposite of ancient?|modern|old|dusty|wise|It is called an antonym.
Words|What do you call words that sound alike at the end?|rhymes|verbs|commas|vowels|Hardly anything rhymes with the word orange.
Money|How many pennies are in a dollar?|one hundred|ten|fifty|twelve|The dime is the smallest American coin.
Money|Whose face is on the penny?|Abraham Lincoln|Benjamin Franklin|John Kennedy|Alexander Hamilton|He has been there since 1909.
Getting around|What do you call the person who flies an airplane?|a pilot|a conductor|a sailor|a jockey|The helper is called the first officer.
Getting around|What color is the light that means stop?|red|green|blue|purple|Red has the longest waves of light we can see.
The body|What do you use to smell?|your nose|your ears|your elbows|your knees|Smell does much of the work when you taste food.
The body|What covers your whole body?|skin|hair|bone|muscle|It is your largest organ.
Movies and television|What kind of animal is Dumbo?|an elephant|a mouse|a deer|a bear|He learned to fly with his big ears.
Movies and television|What color are the bricks on the road to Oz?|yellow|red|blue|gray|Judy Garland was sixteen when she played Dorothy.
`, medium: `
Animals|Which mammal lays eggs?|the platypus|the otter|the hedgehog|the beaver|The male also has a poison spur on each back foot.
Animals|What is a group of lions called?|a pride|a herd|a pack|a flock|The lionesses do most of the hunting.
Animals|What is the largest animal that has ever lived?|the blue whale|the elephant|the giant squid|Tyrannosaurus rex|Its heart can weigh as much as a piano.
Animals|Which bird lays the largest eggs?|the ostrich|the eagle|the emu|the swan|One ostrich egg equals about two dozen chicken eggs.
Food|Which spice is the most expensive by weight?|saffron|cinnamon|black pepper|ginger|It comes from a crocus, and is picked by hand.
Food|What is tofu made from?|soybeans|rice|milk|potatoes|It was first made in China, long ago.
Food|Which country's bakers made the crescent roll that became the croissant?|Austria|Spain|England|Greece|Bakers in Vienna made a roll shaped like a crescent.
Food|What does sunshine help your skin to make?|vitamin D|vitamin C|vitamin A|vitamin K|It helps build strong bones.
Earth|What is the capital of Canada?|Ottawa|Toronto|Vancouver|Montreal|Queen Victoria chose it.
Earth|Which is the smallest country in the world?|Vatican City|Monaco|Malta|San Marino|It is smaller than many golf courses.
Earth|Which river runs through the Grand Canyon?|the Colorado|the Mississippi|the Rio Grande|the Snake|It took millions of years to cut that deep.
Earth|What line divides Earth into a northern and a southern half?|the equator|the prime meridian|the Arctic Circle|the date line|Day and night are about equal there all year.
Science|What is the hardest natural material?|diamond|iron|granite|gold|It is made of carbon, like the soot in a chimney.
Science|What do plants take in from the air to make food?|carbon dioxide|oxygen|helium|nitrogen|Then they give us oxygen. Say thank you.
Science|Which organ pumps your blood?|the heart|the liver|the lungs|the kidneys|It beats about a hundred thousand times a day.
Science|Which planet is known as the Red Planet?|Mars|Jupiter|Venus|Neptune|The red comes from rust.
Stories|Who wrote Charlotte's Web?|E B White|Roald Dahl|Beverly Cleary|Doctor Seuss|He really did watch a spider in his barn.
Stories|Who wrote Little Women?|Louisa May Alcott|Jane Austen|Emily Dickinson|Mark Twain|She based Jo on herself.
Stories|In Alice in Wonderland, which animal is always late?|the White Rabbit|the Cheshire Cat|the Dormouse|the Mock Turtle|He carries a pocket watch.
Stories|Which detective lives at 221B Baker Street?|Sherlock Holmes|Hercule Poirot|Nancy Drew|Miss Marple|People still write letters to that address.
History|Who taught Helen Keller?|Anne Sullivan|Clara Barton|Maria Montessori|Jane Addams|She had poor sight herself, and went to the Perkins School.
History|Which ship hit an iceberg in 1912?|the Titanic|the Lusitania|the Mayflower|the Bismarck|About 700 people were saved.
History|Who founded the American Red Cross?|Clara Barton|Florence Nightingale|Betsy Ross|Dolley Madison|She nursed soldiers in the Civil War.
History|Which wall came down in 1989?|the Berlin Wall|the Great Wall|Hadrian's Wall|the Western Wall|It had cut a city in two for 28 years.
Music|Which composer wrote nine famous symphonies, and became deaf?|Beethoven|Mozart|Bach|Chopin|He could not hear the applause for the last one, so a singer turned him around.
Music|How many lines are on a music staff?|five|four|six|eight|And there are four spaces between them.
Music|Who is called the King of Rock and Roll?|Elvis Presley|Chuck Berry|Buddy Holly|Johnny Cash|He also won three Grammy Awards, all for gospel music.
Music|Which instrument has black and white keys and pipes?|the organ|the harp|the accordion|the xylophone|A big one can have thousands of pipes.
Sports|Which sport uses a ball that rings, for blind athletes?|goalball|volleyball|lacrosse|rugby|All the players wear eyeshades, and the crowd has to be quiet.
Sports|How many players from one team are on a basketball court?|five|six|seven|nine|The first basket was a peach basket.
Sports|In golf, what is one stroke under par called?|a birdie|an eagle|a bogey|a mulligan|Two under is an eagle.
Sports|In which country did the Olympic Games begin?|Greece|Italy|France|Egypt|The first known winner was a cook.
Kitchen|What do you call cooking food slowly in water just below boiling?|simmering|broiling|searing|whipping|Soup likes it low and slow.
Kitchen|How many tablespoons are in a quarter cup?|four|two|six|eight|And three teaspoons make one tablespoon.
Holidays|Which holiday has a candle holder called a menorah?|Hanukkah|Easter|Labor Day|Mardi Gras|It is lit for eight nights.
Holidays|Who is Saint Patrick's Day named after?|the patron saint of Ireland|a king of Scotland|a famous baker|a Roman soldier|He was probably born in Britain, not in Ireland.
The Bible|Who was swallowed by a great fish?|Jonah|Daniel|Peter|Samson|He was inside it for three days and three nights.
The Bible|What is the first book of the New Testament?|Matthew|Genesis|Acts|John|Matthew was a tax collector.
Words|What do you call a word that reads the same backwards?|a palindrome|a synonym|an acronym|a pronoun|Like racecar, level and noon.
Words|What do you call two words with nearly the same meaning?|synonyms|antonyms|vowels|prefixes|Big and large, for example.
Money|Which American bill has Benjamin Franklin on it?|the hundred|the one|the five|the twenty|He was never president.
Money|What money do people use in Japan?|the yen|the peso|the euro|the pound|The word means round.
Getting around|What is the left side of a ship called?|port|starboard|stern|bow|Port and left both have four letters. That is how to remember it.
Getting around|Which city has water taxis and gondolas?|Venice|Madrid|Denver|Berlin|It is built on more than a hundred small islands.
The body|What is the longest bone in the body?|the thigh bone|the collarbone|the shinbone|the jawbone|Its other name is the femur.
The body|Which part of the blood carries oxygen?|the red blood cells|the white blood cells|the platelets|the plasma|There are trillions of them in you.
Movies and television|Which family lives in Springfield in a long running cartoon?|the Simpsons|the Flintstones|the Jetsons|the Addamses|The show began in 1989.
Movies and television|Who played Lucy Ricardo?|Lucille Ball|Carol Burnett|Mary Tyler Moore|Betty White|She was also the first woman to run a big television studio.
`, challenging: `
Animals|What is a baby kangaroo called?|a joey|a kit|a pup|a leveret|A leveret is a young hare.
Animals|Which animal has the longest pregnancy of any living mammal?|the elephant|the blue whale|the giraffe|the camel|It lasts about twenty-two months.
Animals|What is the study of birds called?|ornithology|entomology|herpetology|ichthyology|Entomology is for insects, and herpetology is for reptiles.
Animals|How many chambers does the stomach of a cow have?|four|two|three|six|The cow brings food back up to chew it again. Charming.
Food|Which nut is used to make marzipan?|the almond|the walnut|the cashew|the hazelnut|Mixed with sugar, it can be shaped like tiny fruit.
Food|Which grain is used to make real sake?|rice|barley|corn|wheat|It is a drink from Japan.
Food|What gives beets their deep red color?|betalain|chlorophyll|carotene|caffeine|Carotene is what makes carrots orange.
Food|Which fruit has the scientific name Malus domestica?|the apple|the pear|the peach|the plum|There are thousands of kinds.
Earth|Which is the longest mountain chain on land?|the Andes|the Rockies|the Himalayas|the Alps|It runs down the whole west side of South America.
Earth|Which is the deepest lake in the world?|Lake Baikal|Lake Superior|Lake Victoria|Loch Ness|It is in Russia, and holds about a fifth of the fresh water on the surface of Earth.
Earth|What is the capital of New Zealand?|Wellington|Auckland|Christchurch|Hamilton|It is called Windy Wellington.
Earth|Which two countries share the island of Hispaniola?|Haiti and the Dominican Republic|Cuba and Jamaica|Fiji and Tonga|Spain and Portugal|Columbus landed there in 1492.
Science|What is the chemical symbol for gold?|A U|G O|A G|G D|It is short for the Latin word aurum. A G is silver.
Science|Which blood cells fight infection?|white blood cells|red blood cells|platelets|nerve cells|Platelets help stop bleeding.
Science|What is the most common gas in the air?|nitrogen|oxygen|carbon dioxide|argon|It is about 78 percent of the air.
Science|Who worked out how things are passed down in families by growing peas?|Gregor Mendel|Louis Pasteur|Charles Darwin|Robert Hooke|He was a monk, with a very large garden.
Stories|Who wrote Frankenstein?|Mary Shelley|Bram Stoker|Edgar Allan Poe|Jane Austen|She began it when she was eighteen.
Stories|Who wrote Their Eyes Were Watching God?|Zora Neale Hurston|Toni Morrison|Maya Angelou|Alice Walker|She also collected folk tales in the South.
Stories|Which captain hunts the white whale, Moby Dick?|Captain Ahab|Captain Hook|Captain Nemo|Captain Flint|The book sold badly while its writer, Herman Melville, was alive.
Stories|Which Greek poet, said to be blind, told of the Trojan War?|Homer|Sophocles|Plato|Aesop|His poems are the Iliad and the Odyssey.
History|In what year did women across the United States win the right to vote?|1920|1865|1902|1945|It was the Nineteenth Amendment.
History|Who was the first woman to win a Nobel Prize?|Marie Curie|Jane Addams|Mother Teresa|Ada Lovelace|And then she won another one.
History|Which empire did Genghis Khan found?|the Mongol Empire|the Ottoman Empire|the Roman Empire|the Persian Empire|It became the largest empire joined by land.
History|Who led the Cherokee people as Principal Chief from 1985 to 1995?|Wilma Mankiller|Sacagawea|Pocahontas|Maria Tallchief|She was the first woman elected to that office.
Music|What does the word forte mean in music?|loud|soft|fast|slow|Piano means soft.
Music|Which woodwind family does the oboe belong to?|double reeds|single reeds|flutes|brass|The oboe gives the note that the orchestra tunes to.
Music|Who wrote the music for The Nutcracker?|Tchaikovsky|Mozart|Vivaldi|Gershwin|He did not think much of it himself.
Music|Which American wrote Rhapsody in Blue?|George Gershwin|Aaron Copland|Duke Ellington|Scott Joplin|He said the idea came to him on a noisy train.
Sports|In which sport is there a pommel horse?|gymnastics|riding|polo|fencing|Soldiers once used one to practice getting on a horse.
Sports|What is the distance of an Olympic marathon?|26.2 miles|20 miles|24.5 miles|30 miles|The length was set at the London games of 1908.
Sports|Which American athlete won four gold medals in Berlin in 1936?|Jesse Owens|Jackie Robinson|Joe Louis|Jim Thorpe|He also broke several world records in less than an hour, a year before.
Sports|In chess, which piece can jump over others?|the knight|the bishop|the rook|the queen|It moves in the shape of an L.
Kitchen|What is the French name for a mixture of butter and flour that thickens sauce?|roux|ganache|consomme|aspic|Gumbo often starts with a dark one.
Kitchen|Which part of the plant is cinnamon?|the bark|the root|the seed|the flower|It curls up when it dries.
Holidays|In which country did the Christmas tree become a custom first?|Germany|Mexico|Japan|Egypt|Queen Victoria's husband helped make it popular in Britain.
Holidays|Which holiday did Maulana Karenga begin in 1966?|Kwanzaa|Juneteenth|Earth Day|Diwali|It lasts seven days, with a principle for each one.
The Bible|Which judge of Israel was a woman?|Deborah|Delilah|Jezebel|Bathsheba|She held court under a palm tree.
The Bible|What was the apostle Paul's trade?|tent making|fishing|carpentry|tax collecting|He worked at it with Aquila and Priscilla.
Words|What do you call a word like buzz, that sounds like what it means?|onomatopoeia|a metaphor|an oxymoron|a spoonerism|It comes from Greek words for making names.
Words|What is a group of crows called?|a murder|a parliament|a gaggle|a pride|A parliament is a group of owls.
Money|Who was the first secretary of the treasury of the United States?|Alexander Hamilton|Thomas Jefferson|John Jay|Aaron Burr|He is on the ten dollar bill.
Money|Which country first used paper money?|China|England|Spain|Peru|Marco Polo wrote home about it.
Getting around|What is the busiest canal between the Atlantic and the Pacific?|the Panama Canal|the Suez Canal|the Erie Canal|the Grand Canal|Ships are lifted up and let down by locks.
Getting around|What tool did sailors use to measure the height of the sun and stars?|a sextant|a barometer|a stethoscope|a metronome|Its name comes from a sixth of a circle.
The body|Which organ makes insulin?|the pancreas|the spleen|the kidney|the gallbladder|Insulin lets sugar from your blood into your cells.
The body|What is the medical name for the kneecap?|the patella|the sternum|the scapula|the tibia|Babies are born with a soft one.
Movies and television|Which film was the first full length cartoon from Walt Disney?|Snow White and the Seven Dwarfs|Bambi|Cinderella|Pinocchio|People said nobody would sit through it. They were wrong.
Movies and television|Who directed the movie Psycho?|Alfred Hitchcock|Orson Welles|John Ford|Frank Capra|He liked to appear for a moment in his own movies.
` };
Object.keys(TRIVIA).forEach(function (k) { TRIVIA[k] = TRIVIA[k].trim().split("\n").map(function (l) { var p = l.split("|"); return { about: p[0], q: p[1], a: p[2], wrong: p.slice(3, 6), more: p[6] }; }); });

// ---- Themes for the other games. Each round of a game has its own.
function byTheme(text) { var out = {}; text.trim().split("\n").forEach(function (l) { var p = l.split(": "); p[1].split(", ").forEach(function (w) { out[w] = p[0]; }); }); return out; }
var WORD_THEME = byTheme(`
What we eat: ketchup, spaghetti, broccoli, cookie, coleslaw, smorgasbord, hamburger, pretzel, noodle, yogurt, bagel, chocolate, tomato, avocado, vanilla, paprika
Animals: giraffe, mosquito, alligator, coyote, poodle, dinosaur, octopus, hippopotamus, orangutan, raccoon
Around the house: sofa, umbrella, patio, garage, sauna, shampoo, pajamas, souvenir
Music and fun: karaoke, piano, ukulele, emoji, karate, rodeo
On the go: yacht, ski, coach, safari, rucksack, astronaut
Machines and school: robot, algebra, telephone, photograph, wiki, kindergarten
People we meet: tycoon, paparazzi, boss, Santa Claus, klutz
Out in nature: tsunami, dandelion, galaxy, geyser, bouquet
Talk of the town: restaurant, whiskey, slogan, galore, taboo`);
var SAYING_THEME = byTheme(`
Animal sayings: let the cat out of the bag, barking up the wrong tree, when pigs fly, the last straw, the early bird catches the worm, do not count your chickens before they hatch, a wolf in sheep's clothing, feel like a fish out of water, kill two birds with one stone, the elephant in the room
Food sayings: spill the beans, a piece of cake, cry over spilled milk, have your cake and eat it too
Weather and sky sayings: break the ice, once in a blue moon, under the weather, steal someone's thunder, raining cats and dogs, on cloud nine
Body sayings: cost an arm and a leg, break a leg, rule of thumb, wear your heart on your sleeve, keep your chin up, cold feet
Sayings from work and tools: hit the nail on the head, burn the midnight oil, a stitch in time saves nine, bury the hatchet, pull yourself up by your bootstraps
Sports and games sayings: the ball is in your court, throw in the towel, go the extra mile, the whole nine yards
Sayings from the outdoors: beat around the bush, add fuel to the fire, turn over a new leaf, make a mountain out of a molehill
Wise old sayings: actions speak louder than words, rome was not built in a day, read between the lines, a blessing in disguise
Sayings from soldiers, sailors and shops: bite the bullet, pass with flying colors, a dime a dozen`);
var CLUE_THEME = byTheme(`
Heroes of freedom: Harriet Tubman, Martin Luther King Junior, Abraham Lincoln, Rosa Parks
Bright minds: Albert Einstein, Marie Curie, Leonardo da Vinci, Benjamin Franklin
They never gave up: Helen Keller, Amelia Earhart, Ray Charles, William Shakespeare
Far corners of the world: Hawaii, Alaska, Japan, Australia, Antarctica, The Grand Canyon
Places with a past: Egypt, Paris, Italy, New York City, India, Texas
Big and wild: Elephant, Giraffe, Penguin, Dolphin, Camel, Kangaroo
Small and clever: Octopus, Bat, Owl, Honeybee, Beaver, Cat
Sky and weather: The moon, The sun, A rainbow, Ice
Around the house: A piano, Chocolate, A clock, A dictionary
Useful inventions: Braille, A compass, A bicycle, Paper`);
var NUMBER_THEMES = [["Your body", /bones|teeth/], ["Music", /piano|violin|harp/], ["America", /states|senators|Representatives|American flag/], ["Games", /cards|chess|dice/], ["The calendar and the clock", /hours are|minutes are|moon take/], ["Faith", /Bible|apostles/], ["Measuring", /feet are|ounces|teaspoons|pounds|degrees are/], ["Letters and dots", /braille|Greek/], ["Kings, queens and wars", /Elizabeth|Hundred/], ["Space and sky", /Apollo|sunlight/], ["Sports", /baseball|marathon|rings|basketball/], ["Animals", /lobster|cheetah/], ["Tall places", /Empire|Liberty/], ["Science", /periodic|liquid|boil/], ["The wide world", /United Nations|Shakespeare/]];
NUMBERS.forEach(function (n) { n.theme = (NUMBER_THEMES.filter(function (t) { return t[1].test(n.q); })[0] || [""])[0]; });
ORIGINS.forEach(function (o) { o.theme = WORD_THEME[o.word]; }); CLUES.forEach(function (c) { c.theme = CLUE_THEME[c.answer]; });
