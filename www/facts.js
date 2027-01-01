// SPDX-License-Identifier: AGPL-3.0-or-later
// Sassy Scandal: the facts and questions for the word and trivia games. All written for this app.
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
At the post office|things you mail:letter,parcel,postcard,catalog|things in the drawer:stamp,envelope,postmark,label|people who bring things:courier,mail carrier,messenger,stork|old ways to send news:telegram,carrier pigeon,smoke signal,drumbeat
In the laundry room|machines:washer,dryer,iron,steamer|stains:ketchup,grass,ink,gravy|things that clean:soap,bleach,starch,borax|things in the basket:socks,towels,pillowcase,undershirt
In the bathroom|things for teeth:toothbrush,floss,mouthwash,denture cup|things for hair:comb,shampoo,curlers,hairpin|things on the wall:mirror,towel rack,medicine cabinet,hook|ways to get clean:bath,shower,scrub,rinse
At the diner|drinks:milkshake,root beer,iced tea,lemonade|sandwiches:reuben,club,tuna melt,grilled cheese|pies:pecan,cherry,key lime,rhubarb|people:cook,waitress,dishwasher,regular
At the grocery store|aisles of food:produce,dairy,bakery,frozen|things to carry food:cart,basket,paper bag,box|ways to pay:cash,check,card,coupon|in a can:soup,beans,corn,sardines
On the porch|places to sit:rocker,swing,glider,steps|things that hang:wind chime,fern,hummingbird feeder,lantern|summer drinks:sweet tea,lemonade,cola,ice water|sounds:cricket,bullfrog,screen door,whippoorwill
In the attic|things to wear:wedding gown,uniform,fur coat,bonnet|things to play with:dollhouse,rocking horse,train set,marbles|things that hold things:trunk,hatbox,suitcase,crate|unwelcome guests:mouse,moth,spider,squirrel
Birthday party|games:musical chairs,hide and seek,pin the tail,hot potato|party food:cupcake,pizza,ice cream,candy|decorations:balloon,streamer,banner,confetti|presents:doll,puzzle,kite,bicycle
At the airport|people:pilot,flight attendant,passenger,baggage handler|parts of a plane:wing,tail,cockpit,engine|things in your bag:passport,toothbrush,pajamas,slippers|places to wait:gate,lounge,terminal,runway
Sunday morning|people:preacher,usher,organist,deacon|things in the pew:hymnal,Bible,bulletin,cushion|parts of the service:sermon,prayer,offering,benediction|after church:potluck,nap,fried chicken,handshake
In the jungle|cats:jaguar,tiger,ocelot,leopard|things that hang:vine,sloth,orchid,bat|things that bite:mosquito,piranha,viper,leech|birds:toucan,macaw,hornbill,parakeet
At the North Pole and the South Pole|animals:walrus,penguin,polar bear,narwhal|frozen things:glacier,iceberg,icicle,snowdrift|warm clothes:parka,mittens,earmuffs,long johns|ways to travel:dog sled,snowshoes,skis,icebreaker
In the desert|plants:cactus,yucca,sagebrush,aloe|animals:camel,rattlesnake,scorpion,roadrunner|deserts by name:Sahara,Gobi,Mojave,Kalahari|what you need:canteen,sunhat,compass,shade
At the pond|animals:duck,bullfrog,turtle,beaver|plants:cattail,water lily,reeds,algae|things for fishing:pole,bobber,worm,tackle box|fish:bluegill,catfish,bass,crappie
At the candy counter|chewy:taffy,caramel,gumdrop,licorice|hard:lollipop,jawbreaker,peppermint,butterscotch|chocolate:fudge,truffle,bonbon,candy bar|fruit flavors:cherry,grape,lemon,watermelon
At the ice cream shop|flavors:vanilla,strawberry,rocky road,butter pecan|toppings:sprinkles,whipped cream,hot fudge,cherry|things to eat it from:cone,bowl,dish,paper cup|other cold treats:popsicle,sherbet,frozen yogurt,snow cone
Soup of the day|vegetables:onion,celery,potato,leek|soups:chowder,gumbo,minestrone,bisque|things on the side:cracker,roll,toast,cornbread|tools:ladle,spoon,pot,blender
At the jewelry store|metals:gold,silver,platinum,titanium|stones:diamond,ruby,emerald,sapphire|for the ears and neck:earring,necklace,locket,choker|parts of a watch:dial,strap,hands,battery
At the beauty shop|haircuts:bob,pixie,mullet,crew cut|things in the drawer:scissors,razor,brush,clips|makeup:lipstick,mascara,blush,powder|hair styles:braid,ponytail,bun,curls
In the closet|shoes:sandal,sneaker,loafer,boot|coats:parka,blazer,cape,windbreaker|patterns:plaid,stripes,polka dots,paisley|things to hang on:hanger,hook,rod,peg
Words for big and small|big:giant,huge,enormous,jumbo|small:tiny,wee,little,puny|long:lengthy,endless,stretched,extended|short:brief,stubby,clipped,squat
Ways to move|on your feet:walk,skip,tiptoe,march|in the water:swim,dive,paddle,wade|like a horse:trot,gallop,canter,prance|like a bird:fly,soar,flutter,glide
Ways to talk|quietly:whisper,murmur,mumble,mutter|loudly:shout,holler,yell,bellow|happily:giggle,chuckle,cheer,sing|sadly:sob,moan,whimper,sigh
Noises around the house|made by clocks:tick,chime,cuckoo,alarm|made by water:drip,splash,gurgle,slosh|made by animals:meow,bark,chirp,squeak|made by doors:creak,slam,knock,click
Sounds on the farm|cows and sheep:moo,baa,bleat,low|birds:cluck,quack,gobble,crow|horses and donkeys:neigh,bray,whinny,nicker|pigs and dogs:oink,grunt,woof,growl
Baby animals|farm babies:calf,lamb,foal,chick|wild babies:cub,fawn,joey,leveret|pets when young:puppy,kitten,pup,bunny|water babies:tadpole,duckling,cygnet,gosling
Animal homes|made underground:burrow,tunnel,warren,den|made by birds:nest,eyrie,rookery,roost|made by people:kennel,stable,coop,aquarium|made by insects:hive,anthill,cocoon,web
Card tricks and magic|things a magician uses:wand,top hat,cape,rabbit|suits of cards:hearts,clubs,spades,diamonds|magic words:abracadabra,hocus pocus,presto,open sesame|people with power:wizard,witch,genie,fairy
Monsters and ghosts|monsters:vampire,werewolf,mummy,zombie|things in a haunted house:cobweb,creaky stairs,coffin,candle|sounds at night:howl,rattle,groan,boo|things to scare them off:garlic,silver bullet,daylight,horseshoe
Knights and castles|people:king,jester,squire,minstrel|parts of a castle:tower,moat,drawbridge,dungeon|weapons:sword,lance,bow,mace|things for dinner:roast boar,goblet,bread,mead
Pirates ahoy|things to wear:eye patch,bandana,hook,earring|things on a ship:mast,anchor,plank,crow's nest|treasure:doubloon,pearl,goblet,crown|famous pirates:Blackbeard,Captain Kidd,Anne Bonny,Calico Jack
Presidents and states|presidents:Eisenhower,Jefferson,Kennedy,Truman|states:Ohio,Texas,Maine,Utah|state capitals:Denver,Boston,Austin,Phoenix|rivers:Mississippi,Hudson,Rio Grande,Potomac
Poems and rhymes|nursery rhyme people:Jack Horner,Miss Muffet,Humpty Dumpty,Bo Peep|kinds of poems:sonnet,limerick,haiku,ode|poets:Frost,Dickinson,Poe,Whitman|parts of a poem:verse,line,rhyme,rhythm
Painting the picture|things an artist uses:easel,brush,palette,canvas|painters:Monet,Picasso,Rembrandt,Van Gogh|kinds of pictures:portrait,landscape,still life,cartoon|reds:scarlet,crimson,ruby,maroon
On stage|people:actor,understudy,director,stagehand|parts of the theater:balcony,curtain,wings,orchestra pit|kinds of plays:comedy,tragedy,musical,farce|dances:ballet,tap,jazz,waltz
Your body from top to toe|on your head:nose,chin,eyebrow,ear|on your leg:knee,ankle,shin,thigh|inside you:lung,kidney,liver,stomach|on your arm:elbow,wrist,palm,thumb
At the doctor|what hurts:backache,sore throat,earache,toothache|what you catch:flu,measles,mumps,a cold|what helps:pill,bandage,cough syrup,rest|what the doctor uses:stethoscope,tongue stick,needle,chart
Telling time|clocks:hourglass,sundial,cuckoo clock,wristwatch|parts of a day:dawn,noon,dusk,midnight|parts of a year:month,week,season,quarter|months:April,June,August,October
Shapes and numbers|shapes with corners:square,triangle,diamond,hexagon|round things:circle,ball,globe,ring|even numbers:two,four,eight,ten|odd numbers:three,five,seven,nine
Jobs in town|people who keep you safe:firefighter,sheriff,lifeguard,crossing guard|people who fix things:plumber,mechanic,electrician,roofer|people who sell food:baker,butcher,grocer,fishmonger|people who make clothes:tailor,seamstress,cobbler,milliner
Around the campfire|cowboy things:lasso,spurs,saddle,chaps|things to sing with:harmonica,guitar,banjo,fiddle|things to cook:chili,biscuits,stew,bacon|things in the sky:star,moon,owl,spark
Trees and what they give|trees:oak,maple,willow,birch|nuts:pecan,walnut,almond,cashew|tree fruits:peach,plum,cherry,pear|made of wood:barrel,paddle,cradle,fiddle
On the road|signs:stop,yield,detour,merge|kinds of cars:sedan,convertible,station wagon,limousine|parts of a car:bumper,fender,hood,tire|places to pull over:rest area,motel,gas station,diner
Breads of the world|flat breads:tortilla,pita,naan,matzo|for breakfast:bagel,croissant,English muffin,biscuit|things to spread:butter,jam,hummus,honey|grains:wheat,rye,corn,oats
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
Bees and honey|A queen bee rules the hive by giving orders.|She does not give orders. Her main job is laying eggs.|All worker bees are female.|Honeybees keep the middle of the hive warm in winter by shivering.|A honeybee has five eyes.|A single bee makes only a small part of a teaspoon of honey in its life.
Chickens and eggs|Brown eggs are healthier than white eggs.|The color comes from the kind of hen. Inside, they are about the same.|A chicken can lay an egg without a rooster.|There are more chickens than people on Earth.|A hen turns her eggs while she sits on them.|Chickens have a pecking order, and that is where we got the phrase.
Cats|Cats always land safely, no matter how far they fall.|Cats can often turn in the air, but they can still be badly hurt.|A cat cannot taste sweet things.|Most calico cats are female.|A cat uses its whiskers to feel its way.|A group of kittens born together is called a litter.
Horses|Horses can only sleep standing up.|They can doze on their feet, but they lie down for their deepest sleep.|A horse's height is measured in hands.|Horses cannot breathe through their mouths the way people do.|A horse has one toe on each foot, and the hoof is its nail.|Horse teeth keep coming in as the tops wear down.
Elephants|Elephants are afraid of mice.|There is no good proof. Elephants are startled by many quick, sudden things.|An elephant can drink with the help of its trunk.|Elephants can hear sounds too low for people.|An elephant's tusks are teeth.|The oldest female usually leads the family.
Ostriches and their cousins|An ostrich hides its head in the sand when it is scared.|It runs, or lies flat. It puts its head down to turn the eggs in its nest.|An ostrich can outrun a horse.|The emu is the second tallest bird alive.|The kiwi has nostrils at the tip of its beak.|An ostrich has only two toes on each foot.
Bears|A bear sleeps all winter without ever waking up.|Bears wake now and then, and mothers have their cubs in winter.|A newborn polar bear is smaller than most human babies.|Bears have an excellent sense of smell.|Panda bears eat mostly bamboo.|The Kodiak bear of Alaska is among the largest bears in the world.
Snakes and lizards|You can tell the age of a rattlesnake by counting its rattles.|It adds a piece each time it sheds, and pieces break off.|Snakes smell with their tongues.|Some lizards can drop their tails to escape.|Snakes do not have eyelids.|A chameleon can point its two eyes in different directions.
Sharks|Every shark must keep swimming or it will die.|Some must, but nurse sharks and others rest on the sea floor.|A shark's skeleton is made of cartilage, not bone.|Sharks lose and replace teeth all their lives.|The whale shark is the biggest fish in the sea.|Some sharks lay eggs, and some give birth to live young.
Butterflies|If you touch a butterfly's wing, it can never fly again.|The powder on the wing is tiny scales. Losing a few does not stop it, but be gentle.|A butterfly cannot fly well when its body is too cold.|A butterfly drinks through a long curled tube.|Monarch butterflies fly to Mexico for the winter.|A caterpillar changes inside a chrysalis.
Your eyes and ears|Reading in dim light will ruin your eyes.|It can tire them, but it does no lasting harm.|The smallest bones in the body are in the ear.|Your ears help you keep your balance.|Tears help keep the eyes clean.|The colored part of the eye is called the iris.
Skin and hair|Shaving makes hair grow back thicker.|It only feels that way, because the cut end is blunt.|Skin is the largest organ of the body.|Goose bumps come from tiny muscles at the roots of hairs.|Hair and nails are made of the same stuff, called keratin.|People lose dozens of hairs each day, and that is normal.
Catching a cold|Going outside with wet hair gives you a cold.|Colds come from viruses, not from wet hair.|Antibiotics do not work against a cold.|Washing your hands helps stop a cold from spreading.|A sneeze can spread tiny drops through the air.|There are many different viruses that cause colds.
Sleep|Everyone swallows eight spiders a year while sleeping.|That is a made up number. Spiders stay away from warm, breathing sleepers.|Most dreams happen in a stage of sleep when the eyes move fast.|Babies need much more sleep than grown-ups.|Some blind people dream in sounds, smells and touch.|Your body usually cools down a little when you fall asleep.
Food safety|Food that fell on the floor is safe if you pick it up within five seconds.|Germs can move to food right away.|Freezing does not kill all germs in food.|Honey is not safe for babies under one year old.|Raw flour can carry germs.|A food thermometer is the sure way to tell if meat is done.
Sweet things|Sugar makes children hyper.|Careful tests do not show it. The party itself may be the cause.|Maple syrup is made from the sap of a tree.|Brown sugar is usually white sugar with molasses in it.|It takes about forty gallons of sap to make one gallon of maple syrup.|White chocolate has cocoa butter but no cocoa powder.
Bread and pasta|Marco Polo brought pasta to Italy from China.|People in Italy were eating pasta before he came home.|Yeast is alive.|Sourdough rises without store bought yeast.|The holes in bread come from bubbles of gas.|Spaghetti means little strings.
Coffee and tea|Coffee beans are really beans.|They are the seeds of a fruit called a coffee cherry.|Black tea and green tea come from the same kind of plant.|Decaf coffee still has a little caffeine.|Tea is one of the most popular drinks in the world.|Herbal tea usually has no real tea in it.
Hot peppers|The seeds are the hottest part of a pepper.|The heat is mostly in the white ribs that hold the seeds.|Birds do not feel the burn of hot peppers.|Milk helps cool the burn better than water.|A bell pepper has no heat at all.|Peppers first grew in the Americas.
Thanksgiving dinner|Turkey makes you sleepy because it has more sleep chemicals than any other meat.|Chicken has about as much. The big meal is the likely cause.|A male turkey is called a tom.|Cranberries grow on low vines.|Abraham Lincoln called for a national Thanksgiving Day in 1863.|The wild turkey can fly.
Christmas facts|The Bible says there were three wise men.|It names three gifts, but never says how many men came.|The song Jingle Bells does not mention Christmas.|Saint Nicholas was a real bishop.|The idea of the Christmas tree came to America from Germany.|Silent Night was first sung in Austria.
Bible facts|The Bible says Eve ate an apple.|It only says fruit. The apple came from later art and stories.|The shortest verse in the King James Bible is Jesus wept.|Psalm 119 is the longest chapter in the Bible.|The book of Esther never mentions God by name.|Methuselah lived longer than anyone else in the Bible.
Presidents|George Washington had wooden teeth.|His false teeth were made of ivory, metal and real teeth, but not wood.|John Adams was the first president to live in the White House.|Theodore Roosevelt was the youngest man to become president.|Grover Cleveland served two terms that were not in a row.|Franklin Roosevelt was elected four times.
The Founding Fathers|The Declaration of Independence was signed by everyone on July 4, 1776.|Most of them signed it on August 2.|Thomas Jefferson wrote most of the Declaration.|John Adams and Thomas Jefferson died on the same day.|John Hancock's signature is the largest.|Benjamin Franklin was the oldest man to sign.
Pirates|Pirates usually made people walk the plank.|That is mostly from stories. It was very rare, if it ever was common.|Some women were pirates.|Pirate crews often voted for their captain.|Blackbeard's real name was probably Edward Teach.|Many pirate crews had written rules.
The Old West|Cowboys all wore Stetson cowboy hats.|Many wore derby hats. The derby was very popular in the West.|Many cowboys were Black or Mexican.|Camels were once tested by the United States Army in the West.|The Pony Express lasted only about a year and a half.|Annie Oakley was from Ohio.
Ancient Egypt|The pyramids were built only by slaves.|Graves and villages show that many builders were paid workers.|The Egyptians loved cats.|The Egyptians played board games.|Both men and women wore eye makeup.|Paper gets its name from papyrus.
Ancient Rome and Greece|Roman gladiators always fought to the death.|Many fights ended with both men alive. Gladiators cost a lot to train.|The Olympic Games began in Greece.|The Romans built long stone channels to carry water.|July is named for Julius Caesar.|The Romans had heated floors in some of their baths.
Castles|People in the Middle Ages all thought the world was flat.|Educated people knew it was round. The ancient Greeks had worked it out.|The place where a castle kept its prisoners is called a dungeon.|Castle stairs often curved to make them easier to defend.|A moat did not always have water in it.|Great halls were used for meals and meetings.
Mountains|Mount Everest is the tallest mountain from bottom to top.|Mauna Kea in Hawaii is taller, but most of it is under the sea.|The Himalayas are still slowly rising.|Mount Kilimanjaro is an old volcano.|The longest mountain range on Earth is under the ocean.|The Appalachians are older than the Rockies.
Deserts|The Sahara is the largest desert on Earth.|Antarctica is bigger, and it is a desert because so little snow falls there.|Some deserts are cold.|It sometimes snows in the Sahara.|Less than half of the Sahara is covered with sand dunes.|The Atacama in Chile is one of the driest places on Earth.
The oceans|Water goes down the drain the other way south of the equator.|A sink is too small for that. Its shape decides.|Most of the Earth is covered by water.|The moon helps make the tides.|The deepest place in the ocean is in the Pacific.|Sea water freezes at a lower temperature than fresh water.
The moon|There is a dark side of the moon that never gets sunlight.|There is a far side we never see, but the sun shines on it too.|Footprints on the moon can last for millions of years.|The moon is slowly moving away from Earth.|The same side of the moon always faces Earth.|The moon makes no light of its own.
The sun and stars|The sun is a yellow ball of fire.|It is not burning. It glows from nuclear reactions, and its light is really white.|The sun is a star.|More than one million Earths could fit inside the sun.|The North Star is not the brightest star in the sky.|Blue stars are hotter than red stars.
Trees|Moss only grows on the north side of a tree.|It grows wherever it is damp and shady.|A tree's rings tell its age.|Some bristlecone pines are more than four thousand years old.|Coast redwoods are the tallest trees on Earth.|Cinnamon is the bark of a tree.
Flowers|A poinsettia will kill you if you eat a leaf.|It can upset the stomach, but it is not deadly.|The red parts of a poinsettia are leaves, not petals.|Broccoli is a flower that has not opened yet.|Tulip bulbs once cost as much as a house in Holland.|A sunflower head is made of many small flowers.
Cars and trains|Henry Ford invented the car.|Karl Benz and others built cars earlier. Ford made them cheap.|Some of the first cars ran on electricity.|The first speeding tickets were for going less than twenty miles an hour.|The caboose was the last car of a freight train.|Railroads gave the United States its time zones.
Airplanes|A mobile phone can easily make an airplane crash.|No crash has been proved to come from one. The rule is there to be careful.|The Wright brothers owned a bicycle shop.|Their first flight lasted twelve seconds.|Airplane black boxes are bright orange.|Many planes are hit by lightning and land safely.
Toys|The teddy bear was named for a king called Edward.|It was named for President Theodore Roosevelt.|Play Doh was first made to clean wallpaper.|The Slinky began as a spring for a ship.|Silly Putty came from a search for a new kind of rubber.|Lego comes from Danish words that mean play well.
Movies|Vikings in the movies wear horned helmets because real Vikings did.|No horned Viking helmet has ever been found. Costume makers liked the look.|Early movies had no recorded sound.|The first Academy Awards dinner was in 1929.|Popcorn was sold outside theaters before it was sold inside.|The ruby slippers were silver in the book.
Helpers for blind people|Guide dogs know when the traffic light turns green.|The person listens to the traffic and decides. The dog watches for danger.|Braille is not a language. It is a way to write many languages.|Braille signs are found in most elevators in America.|A white cane tells others that the person may be blind.|Most blind people have some sight or can see light.
Inventions by accident|Thomas Edison invented the first light bulb ever.|Others made bulbs before him. He made one that lasted and could be sold.|Penicillin was found because of mold in a dish.|The microwave oven began with a melted candy bar.|Sticky notes came from a glue that was too weak.|The first artificial sweetener was found by a chemist who tasted something sweet on his hand.
Words and letters|The word dictionary is not in the dictionary.|Of course it is. Look under D.|The letter E is the most used letter in English.|Every vowel is in the word education.|The word set has a great many meanings.|The ampersand, the and sign, comes from the Latin word et.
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
Women who led the way|1792:Mary Wollstonecraft printed her book on the rights of women|1837:Queen Victoria came to the throne|1849:Elizabeth Blackwell became a doctor in America|1872:Victoria Woodhull ran for president|1903:Marie Curie won her first Nobel Prize|1920:American women won the right to vote|1933:Frances Perkins joined the president's cabinet|1963:Valentina Tereshkova went into space|1981:Sandra Day O'Connor joined the Supreme Court|1983:Sally Ride went into space
The story of blindness and braille|1784:The first school for the blind opened in Paris|1809:Louis Braille was born|1824:Louis Braille worked out his dots|1829:The Perkins School was founded in Massachusetts|1880:Helen Keller was born|1904:Helen Keller finished college|1929:The Seeing Eye began to train guide dogs in America|1934:Talking books began in America|1976:A reading machine that spoke was shown to the public|1990:The Americans with Disabilities Act became law
Food and drink|1767:Joseph Priestley made fizzy water|1853:A cook in New York is said to have made the first potato chips|1876:Henry Heinz began to sell ketchup|1886:Coca Cola was first sold in Atlanta|1894:Kellogg made flakes of wheat|1904:Ice cream cones were a hit at the fair in Saint Louis|1928:Sliced bread was sold in Missouri|1938:Ruth Wakefield printed her recipe for chocolate chip cookies|1955:Ray Kroc opened his first McDonald's|1967:The Big Mac was sold
Around the house|1596:John Harington described a flush toilet|1805:Oliver Evans described a machine for cooling|1846:Elias Howe patented a sewing machine|1858:John Mason patented his glass jar|1879:Thomas Edison showed his light bulb|1901:A vacuum cleaner with a motor was patented|1927:Philo Farnsworth's television sent its first picture|1947:The first microwave oven was sold|1979:The Walkman was sold|1991:The World Wide Web opened to the public
Computers and telephones|1837:Samuel Morse showed his telegraph|1876:Alexander Graham Bell patented the telephone|1946:The giant computer called ENIAC was shown|1958:The first computer chip was built|1971:The first e-mail was sent between two computers|1977:The Apple Two was sold|1981:The I B M personal computer was sold|1998:Google was founded|2001:Wikipedia began|2007:The first iPhone was sold
Kings and queens|1066:William the Conqueror took England|1215:King John sealed the Magna Carta|1509:Henry the Eighth became king|1558:Elizabeth the First became queen|1643:Louis the Fourteenth became king of France|1762:Catherine the Great took the throne of Russia|1804:Napoleon made himself emperor|1837:Victoria became queen|1917:The last czar of Russia gave up his throne|1953:Elizabeth the Second was crowned|1997:Princess Diana died
Toys and games|1843:The Mansion of Happiness was sold as a board game|1900:The first Davis Cup of tennis was played|1902:The teddy bear was born|1935:Monopoly was sold by Parker Brothers|1945:The Slinky was sold in Philadelphia|1959:The Barbie doll was shown|1974:Erno Rubik built his cube|1980:Pac Man came out in Japan|1983:People fought over Cabbage Patch Kids|1998:The Furby was sold
Ancient days|80:The Colosseum opened in Rome|105:Paper was described in China, as the story goes|313:Christians were given freedom in the Roman Empire|476:The last emperor of Rome in the West lost his throne|793:Vikings raided Lindisfarne|800:Charlemagne was crowned emperor|1000:Leif Erikson reached North America, or close to this year|1066:The Battle of Hastings was fought|1096:The First Crusade set out|1206:Genghis Khan became ruler of the Mongols
Faith through the years|1382:The first Bible in English was made by friends of John Wycliffe|1455:Gutenberg printed his Bible|1517:Martin Luther posted his ninety-five points, as the story goes|1526:Tyndale's New Testament was printed|1611:The King James Bible was printed|1738:John Wesley felt his heart strangely warmed|1779:The words of Amazing Grace were printed|1865:The Salvation Army began in London|1947:The first Dead Sea Scrolls were found|1979:Mother Teresa won the Nobel Peace Prize
`.trim().split("\n").map(function (l) { var p = l.split("|"); return { theme: p[0], events: p.slice(1).map(function (e) { var i = e.indexOf(":"); return { year: +e.slice(0, i), what: e.slice(i + 1) }; }) }; });

// ---- Passport Words: word | language | story | languages that would also be partly right, so they are never offered
var ORIGINS = `
robot|Czech|It comes from robota, hard forced work, and was made famous by a play in 1920.|Polish,Russian,Serbian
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
sofa|Arabic|It comes from suffa, a long bench.|Turkish,French,Persian
giraffe|Arabic|It comes from zarafa.|French,Italian
restaurant|French|It comes from a word for restoring. The first ones sold healthy soups.|Latin
souvenir|French|It means to remember.|Latin
dandelion|French|It means lion's tooth, because of the jagged leaves.|Latin
bouquet|French|It first meant a little clump of trees.|Latin
garage|French|It comes from a word for putting something in a safe place.|Latin
umbrella|Italian|It means little shade. The first ones kept off the sun.|Latin
broccoli|Italian|It means little sprouts.|Latin
spaghetti|Italian|It means little strings.|Latin
piano|Italian|It is short for pianoforte, which means soft and loud.|Latin
paparazzi|Italian|It comes from a photographer named Paparazzo in a film from 1960.|Latin
mosquito|Spanish|It means little fly.|Portuguese,Latin
vanilla|Spanish|It means little pod.|Latin
alligator|Spanish|It comes from el lagarto, the lizard.|Latin
patio|Spanish|It is the open yard inside a house.|Latin
rodeo|Spanish|It first meant rounding up the cattle.|Latin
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
yogurt|Turkish|It comes from a word for thickening.|Arabic,Persian,Hungarian
orangutan|Malay|It means person of the forest.|Chinese
raccoon|Powhatan|That is a Native American language of Virginia. It means the one who scratches with its hands.|Algonquian
geyser|Icelandic|It comes from Geysir, the name of a hot spring that gushes.|Norwegian,Swedish,Danish
bagel|Yiddish|It comes from a word for a ring.|German,Polish,Hebrew
klutz|Yiddish|It comes from a word for a block of wood.|German,Hebrew
ukulele|Hawaiian|It means jumping flea, perhaps because of the player's quick fingers.|Tahitian
wiki|Hawaiian|It means quick.
safari|Swahili|It means a journey.|Arabic
paprika|Hungarian|It is the spice that makes goulash red.|Serbian,Polish,Czech
coach|Hungarian|It is named after Kocs, a town that made fine carriages.|German,French
taboo|Tongan|Captain Cook heard it on the islands of Tonga in 1777.|Hawaiian,Tahitian
ballet|French|The French took it from an Italian word for a little dance.|Italian,Latin
menu|French|In French it first meant small or detailed, like a short list.|Latin
chauffeur|French|It means a person who heats. Early cars ran on steam, and somebody had to heat them.|Latin
mayonnaise|French|It may be named for Mahon, a town on the island of Menorca.|Spanish,Latin
denim|French|It comes from serge de Nimes, a cloth from the town of Nimes.|Latin
omelet|French|It goes back to a word for a thin blade or plate.|Latin
mirage|French|It comes from a word that means to look at.|Latin
pirouette|French|It means a spinning top.|Latin
silhouette|French|It is named for Etienne de Silhouette, a French minister of finance.|Latin
croissant|French|It means a crescent, like the shape of a new moon.|Latin
camouflage|French|It comes from a word for hiding or disguising.|Latin
parachute|French|It means protection against a fall.|Italian,Latin
detour|French|It means a turning away.|Latin
balcony|Italian|It comes from balcone, a platform built out from a wall.|Latin
volcano|Italian|It is named for Vulcan, the Roman god of fire.|Spanish,Latin
opera|Italian|It simply means a work.|Latin
confetti|Italian|It first meant small sweets, which were thrown at carnivals.|Latin
graffiti|Italian|It means scratches or little scribbles.|Latin
ballot|Italian|It means a little ball. People once voted by dropping balls in a box.|French,Latin
zucchini|Italian|It means little squashes.|Latin
pizza|Italian|It was written down in Italy about a thousand years ago.|Latin
influenza|Italian|It means influence. People blamed the influence of the stars.|Latin
soprano|Italian|It comes from a word for above.|Latin
studio|Italian|It means a place to study.|Latin
gondola|Italian|It comes from Venice, where the streets are water.|Latin
tornado|Spanish|It comes from tronada, a thunderstorm, mixed with a word for turning.|Portuguese,Latin
canyon|Spanish|It comes from canon, with a little wave over the N. It means a tube or a deep valley.|Latin
ranch|Spanish|It comes from rancho, a small group of huts.|Latin
tuna|Spanish|It came to English through the Spanish of California.|Arabic,Latin
armadillo|Spanish|It means little armored one.|Latin
guitar|Spanish|It came through Spanish from an old Greek word.|Greek,French,Arabic,Latin
mustang|Spanish|It comes from a word for a stray animal with no owner.|Latin
breeze|Spanish|It probably comes from briza, a northeast wind.|Portuguese,Latin
plaza|Spanish|It means an open public square.|Italian,Latin
cafeteria|Spanish|In Spanish it is a coffee shop.|Italian,Latin
stampede|Spanish|It comes from a word for a crash or an uproar.|Latin
bonanza|Spanish|It means calm weather at sea, and so good luck.|Latin
barbecue|Spanish|The Spanish heard it from the Taino people of the Caribbean.|French,Taino,Latin
hamster|German|It was named in German long before it was a pet.|Dutch
dachshund|German|It means badger dog, because it hunted badgers.|Dutch
waltz|German|It comes from a word for turning or rolling.|
delicatessen|German|It means fine things to eat.|Dutch,French
sauerkraut|German|It means sour cabbage.|Dutch
glockenspiel|German|It means bell play.|Dutch
quartz|German|Miners in Germany used the word first.|Polish,Czech,Russian
diesel|German|It is named for Rudolf Diesel, who built the engine.|
frankfurter|German|It is a sausage named for the city of Frankfurt.|
landscape|Dutch|It came into English as a painter's word.|German
sleigh|Dutch|The people of New Netherland used it, in what is now New York.|German
skipper|Dutch|It means the person in charge of a ship.|German
waffle|Dutch|It is related to a word for honeycomb.|German
easel|Dutch|It means a donkey, which also carries things patiently.|German
stoop|Dutch|It means the front steps of a house, and is still used in New York.|German
snoop|Dutch|It comes from a word for eating sweets in secret.|German
buoy|Dutch|It probably came into English from Dutch sailors.|French,German
decoy|Dutch|It probably comes from a word for a cage for ducks.|
tea|Chinese|Most names for it, like tea and chai, come from two ways to say it in China.|Dutch,Malay,Hindi
wok|Chinese|It is the Cantonese word for a cooking pan.|
kung fu|Chinese|It means skill that comes from hard work.|
tofu|Chinese|It came to English through Japanese.|Japanese
gung ho|Chinese|It comes from a name for a work group, and the United States Marines made it famous.|
sushi|Japanese|The word is about the sour rice, not about the fish.|
origami|Japanese|It means folding paper.|
haiku|Japanese|It is a short poem, often about nature.|
futon|Japanese|It is bedding that can be folded away in the morning.|
koi|Japanese|It is the word for carp.|
sudoku|Japanese|It is short for a phrase that means the numbers must be single.|
ninja|Japanese|It is made of signs for enduring and a person.|
samurai|Japanese|It comes from a word for serving.|
bungalow|Hindi|It means a house in the Bengal style.|
jungle|Hindi|It comes from a word for dry land that is not farmed.|Persian
thug|Hindi|It means a swindler or a thief.|
chutney|Hindi|It is a spicy relish made of fruit.|
veranda|Hindi|It is a porch with a roof.|Portuguese
cheetah|Hindi|It comes from a word for spotted or speckled.|
bandana|Hindi|It comes from a way of tying cloth before it is dyed.|Portuguese
loot|Hindi|It comes from a word for robbing.|
magazine|Arabic|It first meant a storehouse, and then a storehouse of stories.|French,Italian
cotton|Arabic|It came to English through Spain and France.|French,Spanish,Italian
coffee|Arabic|It came through Turkish and Dutch or Italian.|Turkish,Dutch,Italian
mattress|Arabic|It comes from a place where something is thrown down, like cushions on the floor.|Italian,French
ghoul|Arabic|It was a desert demon in old stories.|
gazelle|Arabic|It came to English through French.|French,Spanish
admiral|Arabic|It comes from amir, a commander.|French
zero|Arabic|It comes from a word for empty.|Italian,French
sugar|Arabic|The word is even older, and goes back to Sanskrit, in India.|French,Italian,Hindi,Persian
caravan|Persian|It means a group of people crossing a desert together.|French,Italian
paradise|Persian|In old Persian it was a garden with a wall around it.|Greek,French
checkmate|Persian|It comes from shah mat, which means the king is helpless.|Arabic,French
kiosk|Turkish|It was a small open garden house.|Persian,French
tulip|Turkish|It comes from the word for a turban, because of the shape.|Persian,French
baklava|Turkish|It is made of thin dough, nuts and syrup.|Greek,Arabic
alphabet|Greek|It is made of the first two letters, alpha and beta.|Latin
anthology|Greek|It means a gathering of flowers.|Latin
marathon|Greek|It is the name of a place where a battle was fought.|
comet|Greek|It means a star with long hair.|Latin,French
rhinoceros|Greek|It means nose horn.|Latin
democracy|Greek|It means rule by the people.|Latin,French
planet|Greek|It means wanderer.|Latin,French
dolphin|Greek|It is related to a word for womb.|Latin,French
chameleon|Greek|It means lion on the ground.|Latin
microscope|Greek|It is made of words for small and for looking.|Latin
gymnasium|Greek|It comes from a word for naked. That is how athletes trained.|Latin
video|Latin|It means I see.|
agenda|Latin|It means things that must be done.|
circus|Latin|It means a ring or a circle.|Greek
candle|Latin|It comes from a word for shining.|
muscle|Latin|It means little mouse, because a moving muscle looks like one.|French
salary|Latin|It is connected with the word for salt.|French
janitor|Latin|It means a doorkeeper, from the word for a door.|
submarine|Latin|It is made of words for under and sea.|
aquarium|Latin|It comes from a word for water.|
bus|Latin|It is short for omnibus, which means for everyone.|French
slalom|Norwegian|It means a sloping track.|Swedish,Danish
fjord|Norwegian|It is a long, narrow arm of the sea between cliffs.|Danish,Swedish,Icelandic
lemming|Norwegian|It is a small, furry animal of the far north.|Danish,Swedish
krill|Norwegian|It means very small fish.|Danish,Swedish
ombudsman|Swedish|It is an official who looks into complaints.|Norwegian,Danish
Lego|Danish|It is short for leg godt, which means play well.|Norwegian
hygge|Danish|It is the cozy feeling of candles, friends and a warm drink.|Norwegian
vampire|Serbian|Stories from the Balkans brought it to the rest of Europe.|German,French,Hungarian
goulash|Hungarian|It means a herdsman's meat.|German
pierogi|Polish|They are dumplings, and they are already plural.|Russian,Yiddish
mammoth|Russian|It was first used for frozen animals found in Siberia.|
tundra|Russian|The Russians took it from the Sami or their neighbors in the north.|Finnish
babushka|Russian|It means grandmother, and in English also her head scarf.|Polish
cosmonaut|Russian|It was made from Greek words for the universe and a sailor.|Greek
balalaika|Russian|It is a folk instrument with three strings and a body like a triangle.|
schlep|Yiddish|It means to drag or carry something heavy.|German
glitch|Yiddish|It probably comes from a word for a slippery place.|German
maven|Yiddish|It comes from a Hebrew word for one who understands.|Hebrew
schmooze|Yiddish|It means to chat in a friendly way.|German,Hebrew
kosher|Hebrew|It means fit or proper.|Yiddish
amen|Hebrew|It means so be it, or truly.|Greek,Latin
jubilee|Hebrew|It comes from the ram's horn that was blown to start a special year.|Latin,French
hallelujah|Hebrew|It means praise the Lord.|Greek,Latin
hula|Hawaiian|It is a dance that tells a story.|
aloha|Hawaiian|It means love, hello and goodbye.|
lanai|Hawaiian|It is a porch or a veranda.|
mahi mahi|Hawaiian|It means very strong.|
gecko|Malay|The name sounds like the call it makes.|
bamboo|Malay|It came to English through Portuguese and Dutch.|Portuguese,Dutch
amok|Malay|It means rushing around in a wild rage.|Portuguese
tattoo|Tahitian|Captain Cook's sailors brought home the word, and the pictures.|Hawaiian,Tongan
boomerang|Dharug|It comes from a language spoken near Sydney, Australia.|
kangaroo|Guugu Yimidhirr|Captain Cook's crew wrote it down in Australia in 1770.|Dharug
koala|Dharug|It comes from a language spoken near Sydney, Australia.|
moose|Algonquian|It comes from a word that means he strips off bark.|Powhatan
skunk|Algonquian|It comes from a word for an animal that sprays.|Powhatan
toboggan|Algonquian|It came through the French of Canada.|French,Powhatan
moccasin|Algonquian|It is the word for a shoe in many related languages.|Powhatan
opossum|Powhatan|It means a white animal.|Algonquian
hickory|Powhatan|It comes from the name of a milky drink made from the nuts.|Algonquian
tipi|Lakota|It means a place where people live.|
igloo|Inuit|It means a house of any kind, not only of snow.|
kayak|Inuit|It was a hunter's boat, covered with skins.|
husky|Inuit|It is a short form of an old name for the people of the Arctic.|
chili|Nahuatl|It is the Aztec name for the hot pepper.|Spanish
guacamole|Nahuatl|It means avocado sauce.|Spanish
hurricane|Taino|It comes from the name of a powerful storm in the Caribbean.|Spanish
hammock|Taino|Columbus saw people sleeping in them.|Spanish
canoe|Taino|It is one of the first American words that came to Europe.|Spanish
llama|Quechua|It is a word from the people of the Inca empire.|Spanish
jerky|Quechua|It comes from charki, dried meat.|Spanish
quinoa|Quechua|It is a seed that grows high in the Andes.|Spanish
jaguar|Tupi|It comes from a word for a beast of prey.|Portuguese,Spanish
piranha|Tupi|It means a fish with teeth, or something close to it.|Portuguese
gumbo|Bantu|It comes from a word for okra, in Africa.|French
zebra|Portuguese|It was first a name for a wild donkey in Spain and Portugal.|Italian,Spanish,Latin
flamingo|Portuguese|It probably comes from a word for flame.|Spanish,Latin
marmalade|Portuguese|It comes from marmelo, a quince.|French,Latin
cobra|Portuguese|It means a snake, and is short for snake with a hood.|Spanish,Latin
corgi|Welsh|It means dwarf dog.|
trousers|Gaelic|It comes from triubhas, close fitting breeches.|French
clan|Gaelic|It means children or family.|Latin
bog|Gaelic|It comes from a word for soft.|
leprechaun|Gaelic|It goes back to words for a small body.|
bard|Gaelic|It was a poet and singer who knew the old stories.|Welsh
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
hold your horses|wait a moment and be patient|Drivers once had to hold their horses still.
straight from the horse's mouth|from the person who really knows|A horse's teeth show its true age, whatever the seller says.
eat like a bird|eat very little|Real birds eat a great deal for their size.
eat like a horse|eat a great deal|He had four helpings of supper.
bull in a china shop|a clumsy person in a place full of delicate things|Three vases and a lamp are gone already.
the black sheep of the family|the relative who is different and causes shame|Black wool could not be dyed, so it sold for less.
let sleeping dogs lie|leave an old quarrel alone|Nobody wants to wake a grumpy dog.
curiosity killed the cat|being too nosy can get you into trouble|Some people add that satisfaction brought it back.
cat got your tongue|why are you so quiet|Usually said to a child who will not answer.
a wild goose chase|a search that has no hope of success|Shakespeare used it in Romeo and Juliet.
take the bull by the horns|face a hard problem directly|She called the landlord herself.
kill the goose that lays the golden eggs|ruin a good thing by being greedy|It comes from one of the fables of Aesop.
monkey business|silly or dishonest behavior|The substitute teacher would not allow any of it.
snug as a bug in a rug|very cozy and comfortable|Benjamin Franklin used it in a letter.
crocodile tears|pretending to be sad|People once believed crocodiles cried while they ate.
ants in your pants|unable to sit still|Every church pew has one child like this.
you can lead a horse to water, but you cannot make it drink|you can offer help, but nobody has to take it|It is one of the oldest proverbs in English.
in the doghouse|in trouble with somebody at home|He forgot the anniversary again.
make a beeline|go straight somewhere without stopping|The children did this when they saw the ice cream.
a little bird told me|I will not say who gave me this news|There is a verse like it in the book of Ecclesiastes.
the lion's share|the biggest part of something|In the old fable, the lion takes everything.
bring home the bacon|earn the money for the family|Two jobs do it better than one.
butter someone up|flatter a person to get something|She praised his cooking, and then she asked for the car.
the apple of my eye|a person I love more than anyone|It is in the Bible, and it once meant the pupil of the eye.
cool as a cucumber|very calm under pressure|The inside of a cucumber really is cooler than warm air.
in a nutshell|in very few words|The long version takes an hour.
take it with a grain of salt|do not believe all of it|Good advice for fishing stories.
put all your eggs in one basket|risk everything on a single plan|If you trip, there goes breakfast.
walk on eggshells|be very careful not to upset someone|Everybody does this when the boss is in a bad mood.
sell like hotcakes|be bought very quickly|The pies were gone by noon.
the best thing since sliced bread|a wonderful new thing|Sliced bread was first sold in 1928, in Chillicothe, Missouri.
too many cooks spoil the broth|a job goes wrong when too many people are in charge|Everyone added salt.
a bad apple|one person who is a bad influence on the rest|One rotten fruit really does make the others ripen and rot faster.
not my cup of tea|something I do not enjoy|He said this about the opera, and went fishing.
the icing on the cake|an extra good thing on top of a good thing|We won, and then it stopped raining.
go bananas|become wild with excitement or anger|The crowd did this at the last touchdown.
a tough cookie|a strong person who does not give up|Your grandmother was probably one.
food for thought|an idea worth thinking about|It has no calories.
have a lot on your plate|have too many things to do|Work, school, and now the church picnic.
sour grapes|acting as if you never wanted what you could not get|A fox in a fable could not reach them.
salt of the earth|a good, honest, humble person|It comes from the Sermon on the Mount.
the proof of the pudding is in the eating|you must try something to know if it is good|People often shorten it, and then it makes no sense.
every cloud has a silver lining|there is some good in every bad time|The poet John Milton wrote of a cloud like this in 1634.
the calm before the storm|a quiet time just before trouble|The cousins arrive at five.
save it for a rainy day|keep something until you really need it|A savings account is a good place.
come rain or shine|whatever happens|The mail carrier is a good example.
a storm in a teacup|a lot of fuss about nothing important|In America, people also say a tempest in a teapot.
face the music|accept the bad results of what you did|Nobody is sure which music it was.
out of the blue|suddenly, with no warning|An old friend called after twenty years.
chasing rainbows|going after something you can never have|You can walk all day and never reach the end of one.
take a rain check|accept the invitation at a later time|Baseball fans once got these when a game was rained out.
snowed under|having far too much work|The papers on the desk are taller than the lamp.
reach for the stars|aim for something very high and hard|Astronauts took it seriously.
head in the clouds|daydreaming and not paying attention|He put the milk in the cupboard.
keep an eye on|watch something carefully|Please do this with the cookies in the oven.
give someone the cold shoulder|be unfriendly to a person on purpose|She walked right past him.
pull someone's leg|tease or fool a person in fun|No, there is no sale on left shoes.
all thumbs|clumsy with your hands|It is hard to thread a needle this way.
all ears|ready to listen|Go on, tell me everything.
play it by ear|decide as you go along|It comes from playing music without written notes.
bite your tongue|stop yourself from saying something|A useful skill at family dinners.
see eye to eye|agree with each other|The phrase is found in the book of Isaiah.
put your foot in your mouth|say something embarrassing by mistake|She was not expecting a baby after all.
by the skin of your teeth|only just barely|It comes from the book of Job.
have a green thumb|be good at growing plants|Even her plastic fern looks healthy.
lend a hand|help someone|The neighbors did this after the storm.
get something off your chest|talk about what has been bothering you|You usually feel lighter afterward.
pay through the nose|pay much too high a price|Popcorn at the movies is a good example.
a pain in the neck|someone or something very annoying|The telephone rang during supper again.
twist someone's arm|talk a person into doing something|Well, all right, one more slice of pie.
strike while the iron is hot|act right away while you have the chance|A blacksmith can only shape hot metal.
throw a monkey wrench into the works|spoil a plan that was going well|The caterer went to the wrong town.
jack of all trades|a person who can do many kinds of work|The longer version adds, master of none.
have an ax to grind|have a secret, selfish reason|Why is he being so helpful today?
back to the drawing board|start over with a new plan|The bridge fell down in the test.
blow off steam|let out anger or extra energy|Steam engines need a valve for this.
learn the ropes|find out how a job is done|New sailors had many lines to remember.
cut corners|do a job in a cheap or careless way|The roof leaked within a week.
get down to brass tacks|begin talking about the important facts|Enough about the weather.
too many irons in the fire|busy with too many projects|A blacksmith would burn a few of them.
put your nose to the grindstone|work hard without stopping|Knife sharpeners once leaned close to the wheel.
put your cards on the table|be completely honest about your plans|No more hiding what you have.
jump the gun|start before you should|Runners do this when they are nervous.
down to the wire|undecided until the very last moment|Horse races once had a wire above the finish.
drop the ball|make a mistake by not doing your part|Nobody ordered the cake.
out of left field|strange and unexpected|He asked about penguins in the middle of the meeting.
a whole new ball game|a completely changed situation|Then the twins were born.
hit below the belt|do something cruel and unfair|Boxing does not allow it.
saved by the bell|rescued from trouble at the last second|In boxing, it ends the round.
have an ace up your sleeve|keep a secret advantage|Cheaters in card games really hid them there.
two can play at that game|I can treat you the way you treat me|He hid her shoes, so she hid his hat.
roll with the punches|adjust when hard things happen|A boxer moves back to soften the blow.
call the shots|be the one who makes the decisions|In this house, it is the cat.
cannot see the forest for the trees|so busy with details that you miss the main thing|He polished the doorknob of a burning house.
between a rock and a hard place|stuck with two bad choices|Liver, or cold liver.
leave no stone unturned|look everywhere|We still have not found the other sock.
nip it in the bud|stop a problem while it is small|Gardeners pinch off a bud before it opens.
the grass is always greener on the other side|what other people have always looks better|The neighbors think the same about yours.
the tip of the iceberg|the small part of a big problem that shows|Most of the ice is under the water.
up the creek without a paddle|in trouble with no easy way out|The car is stuck, and the phone is dead.
go with the flow|relax and accept what happens|Rivers have always done it this way.
sow your wild oats|do foolish things while you are young|Later comes the harvest.
play with fire|do something dangerous|Somebody usually gets burned.
out of the woods|past the danger|The fever broke this morning.
a needle in a haystack|something almost impossible to find|A magnet would help.
better late than never|doing something late beats not doing it at all|This is what you say when the cousin finally arrives.
two wrongs do not make a right|hurting someone back does not fix anything|Mothers have said this for a long time.
practice makes perfect|you get better by doing something again and again|The neighbors of a young trumpet player know it well.
look before you leap|think about what may happen first|The pool may be empty.
honesty is the best policy|telling the truth works out best|Benjamin Franklin and George Washington both liked this one.
beauty is in the eye of the beholder|different people find different things lovely|Somebody loves that couch.
beggars cannot be choosers|do not complain about what you get for free|The free sweater was orange.
absence makes the heart grow fonder|you love people more when they are away|It works best with in-laws.
the pen is mightier than the sword|words have more power than violence|It comes from a play written in 1839.
you reap what you sow|what you do comes back to you|It comes from the letter to the Galatians.
many hands make light work|a job is easy when everyone helps|The dishes were done in five minutes.
haste makes waste|hurrying leads to mistakes|She wore two different shoes to church.
all that glitters is not gold|something that looks fine may be worth little|Prospectors called pyrite fool's gold.
the squeaky wheel gets the grease|the one who complains gets the attention|Be polite, but be loud.
a close shave|a narrow escape from danger|The tree missed the porch by a foot.
all in the same boat|all facing the same trouble|So everybody had better row.
show your true colors|let people see what you are really like|Ships once sailed under false flags to trick others.
three sheets to the wind|very drunk|A sheet is a rope that holds a sail.
smooth sailing|easy progress with no problems|After the second act, it was.
rock the boat|cause trouble when things are calm|The meeting was almost over, until he spoke.
batten down the hatches|get ready for trouble|Sailors closed the openings in the deck before a storm.
close up shop|stop for the day, or for good|The lights go out, and the sign turns around.
armed to the teeth|carrying a great many weapons|Pirates are said to have held a knife in their mouths.
take the wind out of your sails|make you suddenly lose confidence|Somebody else had already sung that song.
sweep it under the rug|hide a problem instead of fixing it|The lump shows after a while.
hit the ceiling|become very angry|Dad saw the telephone bill.
everything but the kitchen sink|nearly everything you can think of|That is how she packs for one weekend.
a skeleton in the closet|an embarrassing family secret|Great Uncle Walter was not really in the navy.
bring the house down|make an audience clap and cheer loudly|The last song did it.
throw out the baby with the bathwater|lose something good while getting rid of the bad|It was a German proverb first.
burn your bridges|make it impossible to go back|Do not insult the boss on your last day.
if the shoe fits, wear it|if the criticism is true of you, accept it|He did not mention any names.
roll up your sleeves|get ready to work hard|Cuffs only get in the way.
at the drop of a hat|right away, without needing a reason|A hat was once dropped to start a race or a fight.
hand me downs|clothes that an older person wore before you|Ask any youngest sister.
tighten your belt|spend less money|No more eating out this month.
wear the pants in the family|be the one in charge at home|Grandma wore a dress, and did this anyway.
walk a mile in someone's shoes|try to understand another person's life|Afterward you will judge them less.
see red|become furious|Bulls do not really care about the color. They chase the movement.
green with envy|very jealous|Shakespeare called jealousy the green eyed monster.
feeling blue|sad|A whole kind of music is named for it.
a white lie|a small untruth told to be kind|Yes, Aunt Dot, I love the sweater.
tickled pink|very pleased|The roses came on a Tuesday for no reason at all.
caught red handed|found while doing something wrong|There was jam on his fingers, too.
roll out the red carpet|give a visitor a special welcome|The queen is coming, or maybe just your sister.
the golden years|the time after you retire|The knees do not always agree with the name.
it takes two to tango|both people share the blame|One person cannot have an argument alone.
on second thought|after thinking about it again|Maybe we should not paint the dog.
put two and two together|figure out the truth from what you know|There were crumbs on the floor, and the cake was gone.
at sixes and sevens|confused and in a mess|It is a very old phrase. Chaucer used something like it.
a picture is worth a thousand words|an image can explain something quickly|A good description is not bad either.
back to square one|having to begin again with nothing done|The whole cake fell on the floor.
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
person|Florence Nightingale|I was named for the city in Italy where I was born.|I was very good with numbers, and made new kinds of charts.|I kept a pet owl in my pocket.|I cared for soldiers in the Crimean War.|They called me the Lady with the Lamp.
person|Clara Barton|I was a teacher, and then a clerk in the Patent Office.|I helped find thousands of missing soldiers.|I drove wagons of supplies to the battlefields.|They called me the Angel of the Battlefield.|I started the American Red Cross.
person|Louis Braille|My father made harnesses in a village in France.|I hurt my eye with a tool when I was three.|I played the organ in Paris.|I changed a code of raised dots that was meant for soldiers.|Blind people read with the system that has my name.
person|Mother Teresa|I was born in Skopje, in what is now North Macedonia.|I taught geography in a school for girls.|I won the Nobel Peace Prize in 1979.|I wore a white sari with blue stripes.|I cared for the poor and the dying in Calcutta.
person|George Washington|I loved dogs, and gave them names like Sweet Lips.|I was a surveyor when I was young.|My home was called Mount Vernon.|I led the army across the icy Delaware River.|I was the first president of the United States.
person|Cleopatra|I spoke many languages.|I came from a Greek family, but I ruled somewhere else.|I had a son with Julius Caesar.|I loved Mark Antony.|I was the last queen of ancient Egypt.
person|Queen Victoria|My first name was really Alexandrina.|I wore black for forty years after my husband died.|My husband was named Albert.|I ruled Britain for more than sixty-three years.|A whole age of lace and parlors is named for me.
person|Sitting Bull|I was a leader of the Hunkpapa Lakota.|I had a vision of soldiers falling into our camp.|I traveled for a while with Buffalo Bill's show.|I took my people to Canada for a few years.|My people won the Battle of the Little Bighorn.
person|Ludwig van Beethoven|I was born in the city of Bonn.|I liked to count out exactly sixty beans for my coffee.|I kept writing music after I lost my hearing.|I wrote nine symphonies.|My Fifth Symphony begins with three short notes and a long one.
person|Mark Twain|I was born in the year of a famous comet, and died when it came back.|I once piloted steamboats.|My real name was Samuel Clemens.|I wore white suits, and I made people laugh.|I wrote about Tom Sawyer and Huckleberry Finn.
person|Laura Ingalls Wilder|My husband's name was Almanzo.|I was a teacher before I was sixteen.|I lived in a house dug into the bank of a creek.|I was over sixty when my first book came out.|I wrote Little House on the Prairie.
person|Elvis Presley|I had a twin brother who died at birth.|I was a truck driver in Memphis.|I loved gospel music all my life.|My home was called Graceland.|They call me the King of Rock and Roll.
place|Canada|I have more lakes than any other country.|I have two official languages.|My police once rode horses and wore red coats.|My capital is Ottawa.|My flag has a red maple leaf.
place|Mexico|My capital was built where a lake used to be.|I gave the world chocolate and vanilla.|Monarch butterflies spend the winter in my mountains.|I remember the dead with flowers and sugar skulls.|I am just south of Texas, and I love a good taco.
place|Brazil|I am named for a tree with red wood.|I am the only country in the Americas where most people speak Portuguese.|I grow more coffee than anyone.|I have won the World Cup of soccer five times.|Most of the Amazon rain forest is in me.
place|Florida|Saint Augustine is my oldest city.|I have both alligators and crocodiles.|Rockets take off from my coast.|They call me the Sunshine State.|Walt Disney World is near Orlando, in the middle of me.
place|England|A bell called Big Ben rings here.|A ring of huge stones stands on my plain.|My people drive on the left side.|Robin Hood is said to have lived in my forest.|My capital is London, and I love my tea.
place|Ireland|I have no wild snakes.|My national symbol is a harp.|Halloween grew out of one of my old festivals.|People kiss a stone here to get the gift of talking.|They call me the Emerald Isle.
place|Greece|I have thousands of islands.|My flag is blue and white.|The Olympic Games began here.|My old stories tell of Zeus and Hercules.|My capital is Athens.
place|The Netherlands|Much of my land is lower than the sea.|I have more bicycles than people.|I am famous for wooden shoes.|Windmills once pumped my water away.|My tulips bloom every spring, and my capital is Amsterdam.
place|China|I have only one official time zone, though I am very wide.|I gave the world paper, silk and fireworks.|Giant pandas live in my forests.|My new year comes with dragons and red envelopes.|A Great Wall runs across my north.
place|Kenya|My fastest runners win marathons everywhere.|People come to me to see the great migration of wildebeest.|The equator runs through me.|Swahili and English are my official languages.|My capital is Nairobi.
place|New Zealand|Women here won the vote in 1893, before any other country.|I have many more sheep than people.|The Maori people came here first.|A little bird that cannot fly is my symbol.|I am across the sea from Australia, and my people are called Kiwis.
place|Israel|People can float very easily in one of my lakes.|My language was brought back into daily use after many centuries.|My flag has a blue star.|The Sea of Galilee is in me.|Bible stories happened in Jerusalem, Nazareth and other towns here.
animal|Lion|I sleep up to twenty hours a day.|My roar can be heard five miles away.|The females in my family do most of the hunting.|I live in a pride.|My mane is magnificent, if I am a male.
animal|Wolf|I can travel thirty miles or more in a day.|I live with my family in a pack.|All dogs are my relatives.|I am the villain of Little Red Riding Hood.|I howl at night.
animal|Shark|I was around before the dinosaurs.|I have no bones.|I can sense the electricity that other animals make.|I grow new teeth all my life.|A movie called Jaws made people afraid of me.
animal|Spider|My blood is blue.|I am not an insect.|I have eight legs.|I can make silk.|I sat down beside Miss Muffet.
animal|Horse|I can sleep standing up.|My height is measured in hands.|My feet wear iron shoes.|I pulled plows and carriages for thousands of years.|I neigh, trot and gallop.
animal|Cow|I have best friends, and I miss them.|I chew my food twice.|My stomach has four parts.|I lie down a lot, but that does not really mean rain.|I say moo, and I give milk.
animal|Pig|I am one of the smartest animals on the farm.|I roll in mud because I do not sweat much.|My nose is good at finding truffles.|My babies come in big litters.|One of my kind was saved by a spider named Charlotte.
animal|Goat|The pupils of my eyes are shaped like rectangles.|I am a great climber, even in trees.|My milk makes good cheese and soap.|My babies are called kids.|Three of my kind crossed a bridge with a troll under it.
animal|Snake|I have no eyelids.|I smell with my tongue.|I shed my skin in one piece.|I swallow my dinner whole.|I talked to Eve in the garden.
animal|Turtle|My kind was here in the time of the dinosaurs.|I have no teeth.|My backbone is part of my house.|In the sea, I come back to the beach where I hatched to lay eggs.|I won a race against a hare.
animal|Parrot|I often hold my food with one foot.|I can live for fifty years or more.|I can crack nuts with my beak.|Pirates in stories keep me on a shoulder.|I can learn to say hello.
animal|Frog|I drink through my skin.|Some of my kind can freeze and thaw again.|I was a plague of Egypt.|I began life as a tadpole.|In a story, a princess kisses me.
thing|A candle|I was once made of beef fat.|I can tell time if you mark my sides.|I stand on a cake on your birthday.|I have a wick.|I am made of wax, and I give light.
thing|A lighthouse|I have a very large lens.|Somebody used to live in me and climb my stairs.|One of my kind stood at Alexandria, a wonder of the world.|I stand on a rocky coast.|I warn ships with a bright light.
thing|Lightning|I am hotter than the surface of the sun.|I can turn sand into glass.|I last less than a second.|Benjamin Franklin studied me with a kite.|Thunder always follows me.
thing|A mirror|I turn your letters around.|I was once made of polished metal.|A dentist puts a small one of me in your mouth.|A wicked queen talked to me.|Breaking me is supposed to mean seven years of bad luck.
thing|An umbrella|I was first used against the sun.|Men in England once thought I was only for ladies.|I have ribs, but no bones.|Mary Poppins flew with me.|I keep you dry in the rain.
thing|Eyeglasses|I was invented in Italy more than seven hundred years ago.|Benjamin Franklin is said to have made me do two jobs at once.|I have arms and a bridge.|I sit on your nose.|I help some people see better.
thing|Money|I have been made of shells, salt and stones.|Some people say I talk.|I do not grow on trees.|The love of me is the root of all evil, says the Bible.|You keep me in a wallet or a bank.
thing|A telephone|My first words were a call to Mister Watson.|I once had a party line.|I used to have a dial.|Alexander Graham Bell got a patent for me.|I ring, and you say hello.
thing|A train|I need two rails.|I used to burn coal and carry a fireman.|I had a caboose at the end.|The Orient Express is one of me.|I say choo choo in children's books.
thing|A sewing machine|Isaac Singer made me famous.|I have a foot, but I cannot walk.|I have a bobbin.|My needle goes up and down.|I stitch your clothes much faster than a hand can.
thing|A radio|Families sat around me in the evening.|A story on me about Martians scared people in 1938.|Presidents gave fireside chats on me.|Marconi sent early signals for me.|You tune me to hear music and news.
thing|Glass|I am made mostly from sand.|I can be blown like a bubble.|I can be recycled again and again.|Cinderella's slipper was made of me.|You look through me when you look out of a window.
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
How many bones are in one human hand, with the wrist?|27|That is more than a quarter of the bones you have, if you count both hands.|Your body
How many bones are in the human neck?|7|A giraffe has the same number. The bones are just much longer.|Your body
How many pairs of ribs do most people have?|12|Men and women have the same number.|Your body
How many baby teeth does a small child get?|20|They are smaller, and they fall out to make room.|Your body
How many chromosomes are in most human cells?|46|They come in 23 pairs, half from each parent.|Your body
How many bones does a newborn baby have, about?|300|Many of them grow together as the child grows.|Your body
How many strings does a guitar usually have?|6|Some guitars have twelve.|Music
How many lines are in a music staff?|5|The notes sit on the lines and in the spaces.|Music
How many symphonies did Beethoven finish?|9|The last one has a choir that sings the Ode to Joy.|Music
How many notes are in an octave, counting every black and white key once?|12|After those, the names start over.|Music
How many strings does a banjo with a short fifth string have?|5|The short string is played with the thumb.|Music
How many people are in an octet?|8|A quartet has half as many.|Music
How many white keys are on a full piano?|52|The black keys make up the rest of the 88.|Music
How many stars are on the American flag?|50|One for each state.|America
How many colonies became the first states?|13|Delaware was first to approve the Constitution.|America
How many amendments are in the United States Constitution?|27|The first ten are called the Bill of Rights.|America
How many amendments are in the Bill of Rights?|10|They were added in 1791.|America
How many justices sit on the United States Supreme Court?|9|The number has changed over the years.|America
How many electoral votes does a person need to become president?|270|There are 538 in all.|America
How old must a person be to become president of the United States?|35|The person must also have lived here for fourteen years.|America
How many presidents are carved on Mount Rushmore?|4|Washington, Jefferson, Theodore Roosevelt and Lincoln.|America
How many Great Lakes are there?|5|Huron, Ontario, Michigan, Erie and Superior. The first letters spell homes.|America
How many pawns are on a chess board at the start?|16|Eight for each player.|Games
How many dominoes are in a double six set?|28|The biggest one has twelve dots.|Games
How many checkers does each player start with in American checkers?|12|They sit on the dark squares.|Games
How many pins are in ten pin bowling when they are all standing?|10|Long ago, the game had nine.|Games
How many points is a perfect game of bowling?|300|It takes twelve strikes in a row.|Games
How many letter tiles are in an English Scrabble set?|100|Two of them are blank.|Games
How many cards are in each suit of a deck?|13|From the ace to the king.|Games
How many spaces are around the edge of a Monopoly board?|40|Go to jail is one of them.|Games
How many days are in a leap year?|366|The extra day is February 29.|The calendar and the clock
How many seconds are in an hour?|3600|Sixty times sixty.|The calendar and the clock
How many weeks are in a year, in full weeks?|52|One or two days are left over.|The calendar and the clock
How many years are in a century?|100|Ten decades.|The calendar and the clock
How many hours are in two full days?|48|You will sleep through about a third of them.|The calendar and the clock
How many years are in a score?|20|So four score and seven is 87.|The calendar and the clock
How many days are in a fortnight?|14|The word comes from fourteen nights.|The calendar and the clock
How many time zones does China officially use?|1|It is wide enough for about five.|The calendar and the clock
How many books are in the New Testament?|27|The Old Testament has 39 in the King James Bible.|Faith
How many Psalms are in the King James Bible?|150|The shortest one has only two verses.|Faith
How many days and nights did it rain on Noah?|40|The flood lasted much longer.|Faith
How many plagues came upon Egypt in the book of Exodus?|10|The first turned the river to blood.|Faith
How many loaves did Jesus use to feed the five thousand?|5|There were two fish as well.|Faith
How many sons did Jacob have?|12|The tribes of Israel came from them.|Faith
How many years did Methuselah live, according to Genesis?|969|He was the grandfather of Noah.|Faith
How many candles does a Hanukkah menorah hold, with the helper candle?|9|The helper candle lights the others.|Faith
How many inches are in a yard?|36|Three feet.|Measuring
How many cups are in a gallon?|16|Four quarts, with four cups in each.|Measuring
How many tablespoons are in a cup?|16|And three teaspoons are in each tablespoon.|Measuring
How many pints are in a gallon?|8|Two in every quart.|Measuring
How many eggs are in a gross of eggs?|144|A dozen dozen.|Measuring
How many centimeters are in a meter?|100|The word centi means one hundredth.|Measuring
How many acres are in a square mile?|640|A homestead of 160 acres was a quarter of that.|Measuring
How many grams are in a kilogram?|1000|That is a little more than two pounds.|Measuring
How many letters are in the English alphabet?|26|Five of them are always vowels.|Letters and dots
How many dots are in the braille letter A?|1|It is the simplest letter of all.|Letters and dots
How many letters are in the Hebrew alphabet?|22|It is read from right to left.|Letters and dots
How many syllables are in a haiku, the way children learn it in school?|17|Five, then seven, then five.|Letters and dots
How many lines are in a sonnet?|14|Shakespeare wrote 154 of these poems.|Letters and dots
How many lines are in a limerick?|5|They are usually silly.|Letters and dots
How many wives did King Henry the Eighth have?|6|Two of them lost their heads.|Kings, queens and wars
How many years did Queen Victoria reign, in full years?|63|Only Elizabeth the Second ruled Britain longer.|Kings, queens and wars
How many years did the American Civil War last, to the nearest year?|4|It went from April 1861 to the spring of 1865.|Kings, queens and wars
How old was Tutankhamun when he became king of Egypt, about?|9|He died when he was about nineteen.|Kings, queens and wars
How many planets go around our sun?|8|Pluto has been called a dwarf planet since 2006.|Space and sky
How many people have walked on the moon?|12|The last ones came home in December 1972.|Space and sky
How many Earth days does Mars take to go around the sun, about?|687|A birthday there would come almost every two years.|Space and sky
How many moons does Mars have?|2|They are named Phobos and Deimos.|Space and sky
How many stars are in the Big Dipper?|7|Two of them point to the North Star.|Space and sky
How many players from one team are on the field in American football?|11|Soccer has the same number.|Sports
How many holes are in a full round of golf?|18|A short round has nine.|Sports
How many points is a touchdown worth, without the extra kick?|6|The kick adds one.|Sports
How many innings are in a regular baseball game?|9|A tie means more.|Sports
How many players from one basketball team are on the court?|5|The game was invented with nine.|Sports
How many feet are between the bases in major league baseball?|90|First to second is just as far as third to home.|Sports
How many events are in a decathlon?|10|They take two days.|Sports
How many legs does a spider have?|8|And most have eight eyes.|Animals
How many hearts does an octopus have?|3|Two of them serve the gills.|Animals
How many eyes does a honeybee have?|5|Two are large, and three are tiny.|Animals
How many months is an elephant pregnant, about?|22|The baby weighs about two hundred pounds.|Animals
How many days does a chicken egg take to hatch?|21|The hen turns it every day.|Animals
How many toes does a cat usually have on all four feet together?|18|Five on each front foot, and four on each back foot.|Animals
How many steps are there in the Washington Monument, about?|897|Today most visitors take the elevator.|Tall places
How many feet tall is the Washington Monument, to the nearest foot?|555|It was the tallest building in the world for a few years.|Tall places
How many feet tall is the Gateway Arch in Saint Louis?|630|It is exactly as wide as it is tall.|Tall places
How many feet high is Mount Everest, about?|29032|It was measured again in 2020.|Tall places
How many feet tall is the Eiffel Tower, with its antennas, about?|1083|It was built for a fair in 1889.|Tall places
At how many degrees Fahrenheit does water freeze?|32|On the Celsius scale it is zero.|Science
How many colors are in the rainbow, as people usually count them?|7|Red, orange, yellow, green, blue, indigo and violet.|Science
How many sides does a snowflake crystal usually have?|6|Water freezes in that pattern.|Science
How many sides does an octagon have?|8|A stop sign is one.|Science
What is the atomic number of gold?|79|It means 79 protons in every atom.|Science
How many continents are there, the way American schools count them?|7|Asia is the biggest, and Australia is the smallest.|The wide world
How many countries are in South America?|12|French Guiana belongs to France, so it is not counted.|The wide world
How many dwarfs did Snow White meet?|7|The old story gave them no names. The movie did.|The wide world
How many days did Phileas Fogg have to go around the world?|80|Jules Verne wrote the book in 1872.|The wide world
How many nations share the island of Great Britain?|3|England, Scotland and Wales.|The wide world
`.trim().split("\n").map(function (l) { var p = l.split("|"); return { q: p[0], n: +p[1], more: p[2], theme: p[3] }; });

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
Animals|Which animal has a trunk?|the elephant|the giraffe|the zebra|the hippo|The trunk has tens of thousands of muscle parts.
Animals|What does a caterpillar turn into?|a butterfly or a moth|a beetle|a bee|a worm|It changes inside a chrysalis or a cocoon.
Animals|Which bird can copy human speech?|the parrot|the robin|the duck|the sparrow|Some crows can learn words too.
Food|What is a raisin?|a dried grape|a dried plum|a dried fig|a dried cherry|A dried plum is a prune.
Food|What fruit is used to make cider?|apples|oranges|pears only|peaches|It takes dozens of apples to fill a gallon jug.
Food|What vegetable makes you cry when you cut it?|the onion|the carrot|the potato|the cucumber|Cutting it lets out a gas that stings your eyes.
Earth|Which is the largest country by land?|Russia|Canada|China|Brazil|It reaches across eleven time zones.
Earth|What do we call frozen rain that falls in balls?|hail|dew|fog|frost|Some hailstones have been as big as grapefruit.
Earth|Which state is made of islands?|Hawaii|Florida|Maine|Oregon|It has eight main islands.
Science|What pulls things down to the ground?|gravity|magnetism|electricity|friction|It also holds the moon near Earth.
Science|What is ice made of?|water|salt|air|sugar|Ice floats because water gets bigger when it freezes.
Science|What do we call an animal that eats only plants?|a herbivore|a carnivore|an omnivore|a predator|Cows, rabbits and elephants are all examples.
Stories|Who ate the porridge of the three bears?|Goldilocks|Snow White|Gretel|Red Riding Hood|In an older version, the visitor was a rude old woman.
Stories|What was the house of the witch made of in Hansel and Gretel?|bread and sweets|straw|stone|glass|In the old German story it is mostly bread and cake.
Stories|Who could fly and never grew up?|Peter Pan|Robin Hood|Tom Thumb|Jack Frost|The writer gave the rights to a hospital for children.
History|What was the first name of President Lincoln?|Abraham|Andrew|Arthur|Albert|He was born in a log cabin in Kentucky.
History|Which ocean did Columbus sail across?|the Atlantic|the Pacific|the Indian|the Arctic|He was hoping to reach Asia.
History|What did people ride before there were cars?|horses|elevators|tractors|scooters with motors|New York had well over a hundred thousand of them.
Music|How many people sing a solo?|one|two|three|four|Two people sing a duet.
Music|Which instrument has black and white keys?|the piano|the trumpet|the drum|the harp|Its full name, pianoforte, means soft and loud.
Music|What do you use to play a drum set?|sticks|a bow|a reed|a mouthpiece|Brushes make a softer sound.
Sports|In which sport do you try to knock down pins?|bowling|golf|tennis|hockey|Three strikes in a row are called a turkey.
Sports|Which sport is played on ice with a puck?|hockey|baseball|volleyball|wrestling|The puck is often frozen so that it slides better.
Sports|How many points is a free throw worth in basketball?|one|two|three|four|A shot from far away is worth three.
Kitchen|What do you use to flip a pancake?|a spatula|a ladle|a whisk|a colander|Wait for the bubbles on top before you turn it.
Kitchen|What do you use to drain spaghetti?|a colander|a skillet|a grater|a teapot|Save some of the water. It helps the sauce stick.
Kitchen|Which is used to keep food cold?|a refrigerator|a toaster|an oven|a kettle|Before it, people had an icebox and an iceman.
Kitchen|What do you get when you beat cream for too long?|butter|cheese|yogurt|ice cream|That is how butter was made in a churn.
Kitchen|What is peanut butter made from?|ground peanuts|milk and peanuts|walnuts|beans and sugar|Peanuts are not really nuts. They are related to beans.
Holidays|On which holiday do people give red hearts and roses?|Valentine's Day|Labor Day|Halloween|Thanksgiving|It is on February 14.
Holidays|Which holiday is on July 4 in America?|Independence Day|Memorial Day|New Year's Day|Flag Day|John Adams said it should have bells, bonfires and fireworks.
Holidays|Which animal brings eggs at Easter?|a bunny|a turkey|a reindeer|a groundhog|In the German story it was a hare.
Holidays|What do many people eat on Thanksgiving?|turkey|lobster|pancakes|pizza|People in America eat millions of them that day.
Holidays|What is the last day of the year called?|New Year's Eve|Christmas Eve|Halloween|Groundhog Day|A ball drops in New York at midnight.
The Bible|Who was the first man?|Adam|Abel|Abraham|Aaron|His name is like the Hebrew word for the ground.
The Bible|In which town was Jesus born?|Bethlehem|Nazareth|Jericho|Cairo|The name means house of bread.
The Bible|What swallowed Jonah?|a great fish|a lion|a crocodile|an eagle|He was inside for three days and three nights.
The Bible|Who was thrown into the den of lions?|Daniel|David|Joshua|Peter|The lions did not hurt him.
The Bible|How many commandments did God give Moses on the two tablets?|ten|five|seven|twelve|They are in Exodus, and again in Deuteronomy.
Words|What is the opposite of cold?|hot|wet|slow|soft|Words like these are called antonyms.
Words|What is the last letter of the alphabet?|Z|A|X|S|The last letter in Greek is called omega.
Words|What do you put at the end of a question?|a question mark|a comma|a period|an apostrophe|In Spanish there is one at the beginning too, upside down.
Words|What do we call a word for a person, place or thing?|a noun|a verb|an adjective|a pronoun|A verb is a word for doing.
Words|How many letters are in the word seven?|five|four|six|seven|Four is the only number with as many letters as its value.
Money|How many pennies are in a dime?|ten|five|twenty|twenty-five|The dime is the smallest coin, but not the smallest in value.
Money|How many quarters make a dollar?|four|two|five|ten|That is why it is called a quarter.
Money|Whose face is on the one dollar bill?|George Washington|Benjamin Franklin|Abraham Lincoln|Thomas Jefferson|His picture comes from a painting he never saw finished.
Money|What is a nickel worth?|five cents|one cent|ten cents|fifty cents|Most of the metal in it is really copper.
Money|Where do people keep their savings?|a bank|a bakery|a library|a post box|Before banks, some people used a mattress.
Getting around|What do trains run on?|rails|tires|skis|sails|The steel wheels hardly touch them, so they roll easily.
Getting around|How many wheels does a tricycle have?|three|two|four|one|The one with a single wheel is a unicycle.
Getting around|What does a green traffic light mean?|go|stop|slow down|turn back|At a crossing, always listen for cars too.
Getting around|What do you call a boat that goes under the water?|a submarine|a ferry|a canoe|a barge|Some can stay down for months.
Getting around|Who drives a taxi?|a cab driver|a conductor|a captain|a jockey|In London, drivers must learn thousands of streets.
The body|How many fingers and thumbs do most people have in all?|ten|eight|twelve|twenty|That is why we count in tens.
The body|What do your lungs fill with?|air|blood|food|water|The left one is a little smaller, to leave room for the heart.
The body|What do you hear with?|your ears|your elbows|your tongue|your chin|They help you keep your balance as well.
The body|What is inside your skull?|your brain|your heart|your stomach|your lungs|It uses about a fifth of your energy.
The body|Where is your ankle?|between the leg and the foot|between the arm and the hand|in the neck|in the back|The one between the arm and the hand is the wrist.
Movies and television|What kind of animal is Mickey?|a mouse|a rabbit|a bear|a dog|He first talked in 1929, and his first words were about hot dogs.
Movies and television|What is the name of Dorothy's little dog?|Toto|Lassie|Benji|Snoopy|A cairn terrier named Terry played the part.
Movies and television|Which street is home to Big Bird?|Sesame Street|Main Street|Elm Street|Wall Street|He is more than eight feet tall.
Movies and television|What kind of fish is Nemo?|a clownfish|a shark|a goldfish|a tuna|They live among the stinging arms of sea anemones.
Movies and television|What does Popeye eat to become strong?|spinach|carrots|beans|oatmeal|Farmers who grew it put up a statue of him in Texas.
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
Animals|What is a group of wolves called?|a pack|a herd|a flock|a school|It is usually a family, with parents and their young.
Animals|Which animal can change its color and point its eyes two ways?|the chameleon|the hedgehog|the otter|the ferret|It changes color mostly to show its mood and to keep warm or cool.
Animals|What is a male deer with antlers called?|a buck|a ram|a stallion|a gander|He drops his antlers every year and grows new ones.
Food|What is the main ingredient in hummus?|chickpeas|lentils|peanuts|potatoes|They are also called garbanzo beans.
Food|Which nut is in a classic pesto sauce?|the pine nut|the walnut|the pecan|the peanut|Basil, garlic, cheese and olive oil go in too.
Food|Which country gave us sushi as we know it?|Japan|Thailand|India|Korea|The word is about the rice, not the fish.
Earth|Which is the longest river in Africa?|the Nile|the Congo|the Niger|the Zambezi|It flows north to the Mediterranean Sea.
Earth|Which state is the largest?|Alaska|Texas|California|Montana|It is more than twice the size of Texas.
Earth|What is the capital of Spain?|Madrid|Barcelona|Seville|Lisbon|It is close to the middle of the country.
Science|Which planet is the largest?|Jupiter|Saturn|Neptune|Earth|All the other planets would fit inside it.
Science|What is the center of an atom called?|the nucleus|the shell|the orbit|the cell|It holds the protons and the neutrons.
Science|What do bees carry from flower to flower?|pollen|nectar only|seeds|water|Without them we would have far less fruit.
Stories|Who wrote A Christmas Carol?|Charles Dickens|Mark Twain|Lewis Carroll|Jules Verne|He wrote it in about six weeks.
Stories|In which book does a girl named Scout tell the story?|To Kill a Mockingbird|Little Women|Jane Eyre|Heidi|Harper Lee wrote it in 1960.
Stories|Who asked for more in the workhouse?|Oliver Twist|Tom Sawyer|Peter Rabbit|David Copperfield|He wanted a second bowl of gruel.
History|Who gave the speech that said, I have a dream?|Martin Luther King Junior|John F Kennedy|Frederick Douglass|Malcolm X|He gave it in Washington in August 1963.
History|Which ship did the Pilgrims plan to use along with the Mayflower?|the Speedwell|the Santa Maria|the Beagle|the Victory|It leaked, so they had to leave it behind.
History|Who was president during most of World War Two?|Franklin Roosevelt|Harry Truman|Dwight Eisenhower|Herbert Hoover|He died in April 1945, and Truman took over.
Music|How many strings does a cello have?|four|five|six|eight|They are tuned eight notes below the strings of a viola.
Music|Which singer was called the Queen of Soul?|Aretha Franklin|Patsy Cline|Dolly Parton|Diana Ross|She began by singing in her father's church.
Music|What does the word piano mean when it is written in music?|soft|fast|loud|happy|Forte means loud.
Sports|How long is an Olympic swimming pool?|50 meters|25 meters|75 meters|100 meters|That is a little more than half of a football field.
Sports|Which sport uses a shuttlecock?|badminton|squash|cricket|lacrosse|The best ones are made with goose feathers.
Sports|In which city did the first modern Olympic Games take place?|Athens|Paris|London|Rome|It was in 1896.
Kitchen|What does it mean to knead dough?|press and fold it with your hands|leave it in the cold|cut it in strips|fry it in oil|It makes the bread light and stretchy.
Kitchen|Which one makes a cake rise?|baking powder|corn starch|vanilla|cream of wheat|It makes tiny bubbles of gas.
Kitchen|What is melted butter with the milk parts taken out called?|clarified butter|buttermilk|margarine|lard|Ghee, from India, is a kind of it.
Kitchen|What is a whisk for?|beating air into food|peeling fruit|measuring flour|cutting meat|Egg whites can grow to several times their size.
Kitchen|How many cups are in a pint?|two|three|four|eight|Two pints make a quart.
Holidays|Which holiday honors people who died in military service?|Memorial Day|Veterans Day|Labor Day|Flag Day|It is on the last Monday in May.
Holidays|In which month is Thanksgiving in Canada?|October|November|September|December|The harvest comes earlier in the north.
Holidays|What happens on Groundhog Day if he sees his shadow?|six more weeks of winter|an early spring|a storm|a good harvest|The most famous groundhog lives in Punxsutawney, Pennsylvania.
Holidays|What comes right before the forty days of Lent?|Mardi Gras|Easter|Palm Sunday|Advent|The name means Fat Tuesday in French.
Holidays|Which holiday celebrates the end of slavery in the United States?|Juneteenth|Kwanzaa|Labor Day|Flag Day|It remembers June 19, 1865, in Galveston, Texas.
The Bible|Who was the mother of Isaac?|Sarah|Rachel|Ruth|Hannah|She laughed when she heard she would have a baby at ninety.
The Bible|Who climbed a tree to see Jesus?|Zacchaeus|Nicodemus|Bartimaeus|Thomas|He was a rich tax collector, and he was short.
The Bible|What did Esau sell for a bowl of stew?|his birthright|his cattle|his coat|his tent|His twin brother Jacob was the cook.
The Bible|Who betrayed Jesus for thirty pieces of silver?|Judas Iscariot|Simon Peter|Pontius Pilate|Herod|He tried to give the money back.
The Bible|Which woman followed her mother-in-law to Bethlehem?|Ruth|Esther|Martha|Deborah|She became the great-grandmother of King David.
Words|What is a word that means the opposite of another called?|an antonym|a synonym|an acronym|a pronoun|Hot and cold are an example.
Words|What do we call words that sound the same but mean different things, like pair and pear?|homophones|palindromes|antonyms|prefixes|The name means same sound.
Words|What is the plural of mouse?|mice|mouses|meese|mousen|But the plural of house is houses. English is like that.
Words|What does the prefix re mean in redo?|again|not|before|under|As in rewrite, replay and refill.
Words|In the sentence, she sings loudly, what is the word loudly?|an adverb|a noun|an adjective|a verb|Many adverbs end in L Y.
Money|Who is on the American five dollar bill?|Abraham Lincoln|George Washington|Andrew Jackson|Ulysses Grant|The Lincoln Memorial is on the back.
Money|What money is used in Germany, France and Spain?|the euro|the pound|the dollar|the franc|The coins and bills came into use in 2002.
Money|What do you pay a bank for borrowing money?|interest|a tip|rent|a fine|Savings earn it, and loans cost it.
Money|What is a list of what you plan to spend called?|a budget|a receipt|a menu|an invoice|The word comes from a French word for a little bag.
Money|Who was on the American quarter in 1950?|George Washington|Benjamin Franklin|Franklin Roosevelt|Thomas Jefferson|He has been there since 1932.
Getting around|What is the left side of a horse, where you usually mount, called?|the near side|the far side|the port side|the lee side|The right side is called the off side.
Getting around|Which city has the famous cable cars on steep hills?|San Francisco|Chicago|Boston|Dallas|A moving cable under the street pulls them.
Getting around|What is the back of a ship called?|the stern|the bow|the keel|the galley|The galley is the kitchen.
Getting around|What tool tells you which way is north?|a compass|a barometer|a speedometer|a sundial|Its needle is a small magnet.
Getting around|What is the long strip where airplanes land?|a runway|a hangar|a gangway|a railway|The building where planes are kept is a hangar.
The body|What is the largest organ of the body?|the skin|the liver|the brain|the heart|The liver is the largest one inside.
The body|Which part of the eye lets the light in?|the pupil|the eyelid|the eyebrow|the tear duct|It gets bigger in the dark.
The body|What holds your bones together at a joint?|ligaments|nerves|veins|enamel|Tendons join muscles to bones.
The body|What is the hardest thing in the human body?|tooth enamel|the skull|fingernails|the shin bone|It cannot grow back, so brush your teeth.
The body|What carries messages from your brain to your body?|nerves|arteries|tendons|ribs|The fastest ones carry signals at more than two hundred miles an hour.
Movies and television|What was the name of the ranch family on Bonanza?|Cartwright|Ingalls|Ewing|Clampett|They lived at the Ponderosa.
Movies and television|Which movie has the song Over the Rainbow?|The Wizard of Oz|Mary Poppins|Grease|The King and I|It was almost cut from the movie.
Movies and television|Who played Mary Poppins in the 1964 movie?|Julie Andrews|Judy Garland|Audrey Hepburn|Doris Day|She won an Academy Award for it.
Movies and television|In which town did Sheriff Andy Taylor work?|Mayberry|Hooterville|Walnut Grove|Dodge City|He hardly ever carried a gun.
Movies and television|What does the audio describer do in a movie?|tells what can be seen|sings the songs|writes the script|sells the tickets|It lets blind people follow the story between the lines.
`, hard: `
Animals|What is a female fox called?|a vixen|a sow|a doe|a mare|The male is called a dog fox, and the young ones are kits or cubs.
Animals|Which bird can fly backwards?|the hummingbird|the robin|the crow|the seagull|It beats its wings dozens of times every second.
Animals|How many hearts does an octopus have?|three|one|two|eight|Two of them pump blood through the gills, and one serves the rest of the body.
Animals|What is a group of geese on the ground called?|a gaggle|a herd|a swarm|a litter|In the air, flying in a V, they are called a skein.
Animals|What is a baby goat called?|a kid|a lamb|a calf|a foal|That is also where the word kidding comes from, some say.
Animals|Which is the tallest bird?|the ostrich|the emu|the flamingo|the crane|It can stand about nine feet tall, and it runs faster than any other bird.
Animals|What is a beaver's home called?|a lodge|a den|a burrow|a hive|The way in is under the water, so that wolves and bears stay out.
Food|What is the main ingredient of sauerkraut?|cabbage|cucumber|turnip|lettuce|It is sliced thin, salted, and left to turn sour.
Food|Which fruit is dried to make a prune?|a plum|a grape|a fig|an apricot|Prunes come from kinds with plenty of sugar, which dry without going bad.
Food|Which country does feta cheese come from?|Greece|France|Italy|Spain|It is made mostly from the milk of sheep, and kept in salty water.
Food|What gives pumpernickel bread its flour?|rye|rice|corn|oats|This dark bread comes from Germany and is baked for many hours.
Food|Which bean is used to make most baked beans in cans?|the navy bean|the lima bean|the coffee bean|the green bean|It got its name because the American navy served it to sailors for many years.
Food|What is calamari?|squid|crab|eel|salmon|It is often cut into rings and fried.
Food|Which vegetable is the main part of borscht?|the beet|the carrot|the potato|the leek|The soup is loved in Ukraine and all over Eastern Europe.
Earth|What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth|It was built as a new city, because Sydney and Melbourne both wanted the honor.
Earth|Which desert covers much of northern Africa?|the Sahara|the Gobi|the Mojave|the Kalahari|It is about as large as the United States.
Earth|Which is the smallest continent?|Australia|Europe|Antarctica|South America|It is the only continent that is mostly one country.
Earth|Which state has the most people?|California|Texas|Florida|New York|Close to forty million people live there.
Earth|What is the highest mountain in North America?|Denali|Pikes Peak|Mount Rainier|Mount Whitney|It stands in Alaska, and its old Athabascan name means the high one, or the great one.
Earth|Which river flows through London?|the Thames|the Seine|the Danube|the Rhine|The Seine flows through Paris instead.
Earth|What is the capital of Brazil?|Brasilia|Rio de Janeiro|Sao Paulo|Lima|It was built in only a few years, and opened in 1960.
Science|Which planet is closest to the sun?|Mercury|Venus|Mars|Neptune|A year there lasts only 88 of our days.
Science|What is the study of weather called?|meteorology|geology|astronomy|biology|The name comes from a Greek word for things high in the air.
Science|What kind of scientist studies fossils?|a paleontologist|a botanist|a chemist|a psychologist|Mary Anning, who found great sea reptiles in England, was one of the first.
Science|At how many degrees Celsius does water boil at sea level?|100|32|50|212|On the Fahrenheit scale that is 212.
Science|What is the green stuff in leaves called?|chlorophyll|keratin|hemoglobin|calcium|It catches sunlight so that the plant can make its food.
Science|Who discovered penicillin?|Alexander Fleming|Louis Pasteur|Jonas Salk|Thomas Edison|In 1928 some mold got into a dish in the laboratory and killed the germs around it.
Science|What force slows things down when they rub together?|friction|magnetism|electricity|pressure|That is why your hands get warm when you rub them.
Stories|Who wrote The Adventures of Huckleberry Finn?|Mark Twain|Jack London|Herman Melville|Robert Frost|The real name of the author was Samuel Clemens.
Stories|Who wrote Treasure Island?|Robert Louis Stevenson|Jules Verne|Rudyard Kipling|Lewis Carroll|Long John Silver comes from this book.
Stories|In Shakespeare, who loved Romeo?|Juliet|Ophelia|Desdemona|Cordelia|Their two families were enemies in the city of Verona.
Stories|Who wrote The Jungle Book?|Rudyard Kipling|Mark Twain|Roald Dahl|Charles Dickens|The writer was born in India, where the stories take place.
Stories|In Little House on the Prairie, what is the name of the family dog?|Jack|Lassie|Old Yeller|Rover|He was a brindle bulldog who trotted along under the wagon.
Stories|Which girl with red braids came to live at Green Gables?|Anne Shirley|Heidi|Pippi|Pollyanna|The book was written by L M Montgomery of Canada.
Stories|Who wrote The Lion, the Witch and the Wardrobe?|C S Lewis|J R R Tolkien|Beatrix Potter|A A Milne|It was the first of seven books about Narnia.
History|Who was president during the American Civil War?|Abraham Lincoln|Andrew Jackson|Ulysses Grant|John Adams|The war lasted from 1861 to 1865.
History|Who flew alone across the Atlantic first, in 1927?|Charles Lindbergh|Amelia Earhart|Howard Hughes|Orville Wright|The flight from New York to Paris took more than 33 hours.
History|Which people built the city of Machu Picchu?|the Inca|the Aztecs|the Romans|the Vikings|It sits high in the mountains of Peru.
History|Which president bought the Louisiana Territory?|Thomas Jefferson|George Washington|James Monroe|Theodore Roosevelt|It doubled the size of the country for about fifteen million dollars.
History|Which woman guided and translated for Lewis and Clark?|Sacagawea|Pocahontas|Annie Oakley|Clara Barton|She was Shoshone, and she carried her baby son on the journey.
History|In which state did the Wright brothers make their first powered flight?|North Carolina|Ohio|Virginia|Florida|It happened near Kitty Hawk in December of 1903.
History|Which country gave the Statue of Liberty to America?|France|England|Italy|Spain|It came over the ocean in hundreds of pieces.
Music|How many keys does a full size piano have?|88|64|76|100|There are 52 white ones and 36 black ones.
Music|Which singer was known as the Man in Black?|Johnny Cash|Willie Nelson|Hank Williams|Elvis Presley|He said he wore it for the poor and for people who were forgotten.
Music|What is the smallest instrument in a string quartet?|the violin|the cello|the viola|the double bass|It also plays the highest notes, and there are two of them in the group.
Music|Who wrote the song This Land Is Your Land?|Woody Guthrie|Bob Dylan|Stephen Foster|Irving Berlin|It was written in 1940.
Music|What kind of instrument is a tuba?|brass|string|woodwind|percussion|If you straightened out all its tubes, it would be around 16 feet long or more.
Music|Which musical tells about the von Trapp family?|The Sound of Music|Oklahoma|Cats|Annie|The real family sang together and settled in Vermont.
Music|What does a conductor hold?|a baton|a bow|a mallet|a pick|Some conductors use only their hands.
Sports|How many players from one team are on a baseball field?|nine|eleven|six|seven|That counts the pitcher and the catcher.
Sports|What do bowlers call three strikes in a row?|a turkey|a spare|a split|a gutter|Long ago, bowling alleys gave real birds as prizes.
Sports|In which sport do you find a pitcher's mound?|baseball|hockey|tennis|soccer|The mound is ten inches high.
Sports|How many rings are on the Olympic flag?|five|four|six|seven|They stand for the parts of the world that came together for the games.
Sports|Which horse race is called the Run for the Roses?|the Kentucky Derby|the Preakness|the Belmont Stakes|the Grand National|The winner wears a blanket made of hundreds of roses.
Sports|What color is the belt of an expert in karate?|black|green|brown|purple|White comes first, and a black one takes years of work.
Sports|How long is a football field from goal line to goal line?|100 yards|50 yards|80 yards|150 yards|Each end zone adds ten more yards.
Kitchen|How many teaspoons are in a tablespoon?|three|two|four|six|So half a tablespoon is one and a half teaspoons.
Kitchen|How many cups are in a quart?|four|two|eight|three|And four quarts make a gallon.
Kitchen|What does it mean to saute something?|cook it quickly in a little fat|boil it for hours|freeze it|bake it in a crust|The word is French and means jumped, because the food is tossed in the pan.
Kitchen|What is a cast iron pan rubbed and baked with to season it?|oil|sugar|vinegar|flour|The heat turns it into a hard, slick coat.
Kitchen|Which herb is used most in a classic pesto?|basil|dill|sage|mint|The sauce comes from Genoa in Italy.
Kitchen|What is a double boiler good for?|melting chocolate gently|frying chicken|toasting bread|grinding coffee|Steam warms the upper pot, so nothing scorches.
Kitchen|What does it mean to marinate meat?|soak it in a seasoned liquid|pound it flat|slice it thin|dry it in the sun|Keep it in the refrigerator while it soaks.
Holidays|Which holiday falls on the first Monday of September in America?|Labor Day|Memorial Day|Veterans Day|Columbus Day|It honors working people, and many call it the end of summer.
Holidays|What day comes forty-six days before Easter?|Ash Wednesday|Palm Sunday|Good Friday|Pentecost|It is the first day of Lent.
Holidays|On which date is Veterans Day?|November 11|July 4|May 1|December 7|The fighting in World War One stopped on that day in 1918.
Holidays|Which day remembers the crucifixion of Jesus?|Good Friday|Palm Sunday|Ash Wednesday|Christmas Eve|It comes two days before Easter.
Holidays|What is Cinco de Mayo in English?|the fifth of May|the first of May|the Day of the Dead|Independence Day|It remembers a battle that Mexico won at Puebla in 1862.
Holidays|How many candles burn on the last night of Hanukkah, with the helper candle?|nine|seven|eight|twelve|There is one for each of the eight nights, and one to light the others.
Holidays|What do people do on April 1?|play tricks|plant trees|color eggs|wear green|It is April Fools' Day, and nobody is sure how it began.
The Bible|Who led the people of Israel after Moses died?|Joshua|Aaron|Samuel|Gideon|Under this leader the walls of Jericho fell.
The Bible|How many books are in the New Testament?|27|39|12|66|With the 39 books of the Old Testament, that makes 66.
The Bible|Who was the father of King Solomon?|David|Saul|Jesse|Samuel|Solomon's mother was Bathsheba.
The Bible|What was the first miracle of Jesus in the Gospel of John?|turning water into wine|walking on the sea|feeding the crowd|healing a blind man|It happened at a wedding in Cana.
The Bible|In which river was Jesus baptized?|the Jordan|the Nile|the Euphrates|the Tigris|John the Baptist did it.
The Bible|Which disciple said three times that he did not know Jesus?|Peter|Thomas|Andrew|Matthew|After the third time, a rooster crowed.
The Bible|What were the names of Noah's sons?|Shem, Ham and Japheth|Cain, Abel and Seth|James, John and Andrew|Reuben, Simeon and Levi|Their wives were on the ark as well.
Words|What do you call a word that describes a noun?|an adjective|a verb|an adverb|a pronoun|Sassy is one, and so is fabulous.
Words|What do you call two words that are made into one, like rainbow?|a compound word|a contraction|a prefix|a rhyme|Cupcake, sunflower and bedroom are some more.
Words|Which mark shows that something belongs to somebody, as in the dog's bone?|an apostrophe|a comma|a colon|a hyphen|It also stands in for missing letters, as in do not and don't.
Words|What does the Latin et cetera mean?|and the rest|for example|by the way|in the end|It is often written as etc.
Words|What do you call a poem of five lines with a funny rhyme?|a limerick|a sonnet|a haiku|a ballad|It shares its name with a city in Ireland.
Words|What do you call a book that someone writes about their own life?|an autobiography|a dictionary|an atlas|a novel|If somebody else writes it, leave off the auto.
Words|How many syllables are in the word refrigerator?|five|four|six|three|Re, frig, er, a, tor.
Money|Whose face is on the American dime?|Franklin Roosevelt|Thomas Jefferson|John Kennedy|Abraham Lincoln|He helped to start the March of Dimes against polio.
Money|What money is used in Mexico?|the peso|the real|the dollar|the lira|Several other countries use money with the same name.
Money|What money is used in England?|the pound|the euro|the franc|the crown|Scotland, Wales and Northern Ireland use it too.
Money|How many nickels make five dollars?|one hundred|fifty|twenty|five hundred|Twenty of them make one dollar.
Money|What do you call money that you pay for a home loan every month?|a mortgage payment|a tip|a refund|an allowance|Part of it pays back the loan, and part of it is interest.
Money|Who is on the twenty dollar bill that came out in 1928?|Andrew Jackson|Benjamin Franklin|George Washington|Ulysses Grant|Before that, other faces had been on it, such as Grover Cleveland.
Money|What is the money you get back when you pay too much tax?|a refund|a raise|a bonus|a fine|It is your own money coming home.
Getting around|What is the right side of a ship called?|starboard|port|bow|stern|The name comes from the steering oar, which was on that side.
Getting around|What is the front of a ship called?|the bow|the stern|the keel|the mast|It sounds like the one you take after a play.
Getting around|Which tool on a car tells how far it has gone?|the odometer|the speedometer|the radiator|the gas gauge|The speedometer tells how fast you go.
Getting around|What do you call the person who steers a gondola?|a gondolier|a conductor|a jockey|a porter|In Venice they must pass an examination.
Getting around|Which company made the Model T?|Ford|Chevrolet|Dodge|Cadillac|More than fifteen million of them were built.
Getting around|What do you call the place where trains stop to let people on?|a platform|a runway|a harbor|a hangar|Bumps along the edge warn blind travelers to stand back.
Getting around|What is a boat with two hulls called?|a catamaran|a canoe|a tugboat|a barge|The name comes from Tamil words for tied wood.
The body|How many bones does a grown person usually have?|206|100|152|312|A baby is born with more, and some of them grow together.
The body|Which is the smallest bone in the body?|the stirrup in the ear|the little toe|the kneecap|the tip of the nose|It is about as big as a grain of rice.
The body|What is the big muscle under the lungs that helps you breathe?|the diaphragm|the biceps|the calf|the hamstring|When it jumps, you get the hiccups.
The body|Which organs clean the blood and make urine?|the kidneys|the lungs|the tonsils|the intestines|Most people have two, and can live with one.
The body|What is the colored part of the eye called?|the iris|the retina|the lens|the eyelid|It is named for the Greek goddess of the rainbow.
The body|What is the medical name for the windpipe?|the trachea|the femur|the spleen|the aorta|It carries air to the lungs.
The body|What does a cardiologist take care of?|hearts|feet|skin|teeth|The word comes from the Greek kardia.
Movies and television|What is the name of the town where the Flintstones live?|Bedrock|Springfield|Mayberry|Hooterville|Their neighbors are Barney and Betty Rubble.
Movies and television|Who played Dorothy in the 1939 film The Wizard of Oz?|Judy Garland|Shirley Temple|Doris Day|Julie Andrews|She was sixteen when filming began.
Movies and television|In which state does the show Dallas take place?|Texas|Oklahoma|California|Georgia|Millions of people wanted to know who shot J R.
Movies and television|What is the name of the ranch on Dallas?|Southfork|Ponderosa|Green Acres|High Chaparral|The real ranch is near the city, and you can visit it.
Movies and television|Who was the host of The Tonight Show from 1962 to 1992?|Johnny Carson|Ed Sullivan|Bob Hope|Jack Benny|Ed McMahon said, Here's Johnny, every night.
Movies and television|Which four friends lived together in Miami in a show from 1985?|the Golden Girls|the Waltons|the Partridges|the Jetsons|They solved most things with cheesecake at the kitchen table.
Movies and television|In Gone with the Wind, what is the name of Scarlett's home?|Tara|Manderley|Graceland|Monticello|The story begins there, in Georgia.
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
Animals|What is a group of owls called?|a parliament|a murder|a gaggle|a colony|A murder is a group of crows.
Animals|Which mammal lays eggs and is covered with spines?|the echidna|the hedgehog|the porcupine|the armadillo|The platypus is the other kind of mammal that lays eggs.
Animals|What is a young swan called?|a cygnet|a gosling|an eaglet|a poult|A poult is a young turkey.
Food|Which spice comes from the stigmas of a crocus?|saffron|turmeric|paprika|cardamom|Each flower has only three of them, picked by hand.
Food|From which plant does tequila come?|the agave|the yucca|the sugar cane|the corn plant|It is related to asparagus, not to cactus.
Food|What is the chief ingredient of the Greek sauce tzatziki, besides yogurt?|cucumber|eggplant|tomato|spinach|Garlic and olive oil go in as well.
Earth|What is the capital of Turkey?|Ankara|Istanbul|Izmir|Athens|Istanbul is larger, but it is not the capital.
Earth|Which country has the most people?|India|China|the United States|Indonesia|It passed China in 2023, by the count of the United Nations.
Earth|What do we call the layer of Earth under the crust?|the mantle|the outer core|the magma belt|the inner core|It is about eighteen hundred miles thick.
Science|What is the chemical sign for iron?|F E|I R|I N|F I|It comes from the Latin word ferrum.
Science|Which scientist gave us the three laws of motion?|Isaac Newton|Galileo Galilei|Albert Einstein|Michael Faraday|He printed them in 1687.
Science|What is the change from a solid straight to a gas called?|sublimation|condensation|evaporation|fusion|Dry ice does it at room temperature.
Stories|Who wrote Pride and Prejudice?|Jane Austen|Charlotte Bronte|Emily Dickinson|George Eliot|Her name was not on the cover. It said, by the author of Sense and Sensibility.
Stories|Which poet wrote The Raven?|Edgar Allan Poe|Robert Frost|Walt Whitman|John Keats|He was paid very little for it.
Stories|Who wrote Don Quixote?|Miguel de Cervantes|Gabriel Garcia Marquez|Dante|Victor Hugo|The first part was printed in 1605.
History|Which treaty ended World War One between Germany and the Allies?|the Treaty of Versailles|the Treaty of Ghent|the Treaty of Paris of 1783|the Treaty of Tordesillas|It was signed in June 1919.
History|Who was the first woman on the United States Supreme Court?|Sandra Day O'Connor|Ruth Bader Ginsburg|Elena Kagan|Frances Perkins|She grew up on a cattle ranch in Arizona.
History|From which country did America buy the Louisiana Territory?|France|Spain|England|Mexico|It cost about fifteen million dollars in 1803.
Music|Which composer wrote The Four Seasons?|Antonio Vivaldi|Franz Schubert|Joseph Haydn|Claude Debussy|He was a priest with red hair.
Music|What does the musical word allegro mean?|fast and lively|slow and sad|very soft|getting louder|In Italian it also means cheerful.
Music|How many flats are in the key of F major?|one|none|two|three|It is B flat.
Sports|In which sport would you hear the words love and deuce?|tennis|golf|fencing|rowing|Love means zero.
Sports|Who broke the color line in major league baseball in 1947?|Jackie Robinson|Satchel Paige|Hank Aaron|Willie Mays|His number, 42, is retired by every team.
Sports|What do you call three goals by one player in one hockey game?|a hat trick|a grand slam|a triple double|a turkey|Fans throw their hats on the ice.
Kitchen|What does it mean to cook something sous vide?|sealed in a bag in warm water|fried in deep oil|baked in clay|smoked over wood|The words are French for under vacuum.
Kitchen|What is the French name for a mix of chopped onion, carrot and celery?|mirepoix|bouquet garni|julienne|ratatouille|In Louisiana, green pepper takes the place of the carrot.
Kitchen|Which part of the wheat grain is removed to make white flour?|the bran and the germ|the starch|the gluten|the yeast|Whole wheat flour keeps them.
Kitchen|At how many degrees Fahrenheit is chicken safely done?|165|125|145|212|Put the thermometer in the thickest part.
Kitchen|What acid is in vinegar?|acetic acid|citric acid|lactic acid|malic acid|Citric acid is in lemons, and lactic acid is in sour milk.
Holidays|On which date do Mexicans mark Independence Day?|September 16|May 5|July 4|November 2|May 5 remembers a battle, not independence.
Holidays|Which festival of lights is celebrated by Hindus in autumn?|Diwali|Holi|Vesak|Eid|Holi is the spring festival with colored powder.
Holidays|What is Boxing Day?|the day after Christmas|the day before Easter|the first Monday in May|New Year's Eve|It is a holiday in Britain, Canada and Australia.
Holidays|In which century did Christmas become a federal holiday in the United States?|the nineteenth|the seventeenth|the eighteenth|the twentieth|It was in 1870.
Holidays|What does the word Rosh Hashanah mean?|head of the year|day of rest|feast of lights|day of joy|It is the Jewish New Year, in the fall.
The Bible|Who was the cousin and guardian of Esther?|Mordecai|Haman|Ezra|Nehemiah|He found out about a plan to kill the king.
The Bible|What is the last book of the Old Testament in the King James Bible?|Malachi|Zechariah|Daniel|Jonah|It promises that Elijah will come.
The Bible|Which prophet went up to heaven in a whirlwind?|Elijah|Elisha|Isaiah|Jeremiah|A chariot of fire came first.
The Bible|On which island was John when he wrote Revelation?|Patmos|Crete|Malta|Cyprus|Paul was shipwrecked on Malta.
The Bible|Who was king of Babylon when the temple in Jerusalem was burned?|Nebuchadnezzar|Cyrus|Darius|Ahab|Cyrus later let the people go home.
Words|What is the study of where words come from?|etymology|entomology|phonology|ecology|Entomology is the study of insects.
Words|What is a word made of first letters, like NASA, called?|an acronym|an anagram|a palindrome|an antonym|Scuba and laser are also made this way.
Words|What do you call a part put at the end of a word, like ness in kindness?|a suffix|a prefix|a root|a syllable|A prefix goes at the beginning.
Words|Which word means fear of small, closed places?|claustrophobia|agoraphobia|acrophobia|arachnophobia|Acrophobia is the fear of heights.
Words|What is a figure of speech that compares with the word like or as?|a simile|a metaphor|a pun|an idiom|Brave as a lion is one.
Money|Which American bill shows Independence Hall on the back?|the hundred|the fifty|the twenty|the ten|Benjamin Franklin is on the front.
Money|What is a share of a company's profit paid to owners of stock called?|a dividend|a premium|a mortgage|a deposit|Not every company pays one.
Money|What do we call a general rise in prices over time?|inflation|deflation|recession|interest|A loaf of bread cost about nine cents in 1930.
Money|Which country uses the rand?|South Africa|Egypt|Poland|Brazil|It is named for a ridge where gold was found.
Money|In what year did the United States stop giving ordinary people gold for dollars?|1933|1873|1913|1971|Other governments could still trade dollars for gold until 1971.
Getting around|Which two cities did the first American railroad across the country help join by 1869, in the West and the Middle West?|Sacramento and Omaha|Denver and Chicago|Seattle and Saint Paul|Los Angeles and Dallas|The last spike was driven in Utah.
Getting around|What does a knot measure?|speed at sea|depth of water|weight of a ship|distance to shore|One knot is about 1.15 miles an hour.
Getting around|Which explorer's crew was first to sail all the way around the world?|Magellan's|Columbus's|Drake's|Cook's|He was killed on the way, and Elcano brought the ship home.
Getting around|Which canal joins the Mediterranean Sea and the Red Sea?|the Suez Canal|the Panama Canal|the Erie Canal|the Kiel Canal|It opened in 1869.
Getting around|What was the name of the Wright brothers' town in Ohio?|Dayton|Cleveland|Toledo|Akron|They flew in North Carolina because of the wind.
The body|Where in the body is the cochlea?|the inner ear|the eye|the knee|the liver|It is curled like a snail shell.
The body|Which blood type can usually be given to anyone in an emergency?|O negative|A B positive|A positive|B negative|Only about seven people in a hundred have it in America.
The body|Which vitamin do people lack when they have scurvy?|vitamin C|vitamin D|vitamin A|vitamin K|Sailors got it on long trips, until they carried lemons and limes.
The body|What is the medical name for the collarbone?|the clavicle|the scapula|the sternum|the tibia|The scapula is the shoulder blade.
The body|Which part of the brain helps most with balance?|the cerebellum|the cerebrum|the pituitary|the frontal lobe|The name means little brain.
Movies and television|Which movie was the first to win the Academy Award for best picture?|Wings|Casablanca|Gone with the Wind|Ben Hur|It was about pilots in World War One.
Movies and television|Who directed Jaws and E T?|Steven Spielberg|George Lucas|John Ford|Frank Capra|The mechanical shark was called Bruce.
Movies and television|In Casablanca, who owns the cafe?|Rick|Sam|Victor|Louis|Nobody in the movie says, play it again, Sam.
Movies and television|Which actress won four Academy Awards for best actress?|Katharine Hepburn|Meryl Streep|Bette Davis|Ingrid Bergman|She did not go to the ceremonies to pick them up.
Movies and television|Which show about the Korean War ended with one of the most watched episodes ever?|Mash|Cheers|Bonanza|Dallas|It lasted far longer than the real war.
` };
Object.keys(TRIVIA).forEach(function (k) { TRIVIA[k] = TRIVIA[k].trim().split("\n").map(function (l) { var p = l.split("|"); return { about: p[0], q: p[1], a: p[2], wrong: p.slice(3, 6), more: p[6] }; }); });

// ---- Themes for the other games. Each round of a game has its own.
function byTheme(text) { var out = {}; text.trim().split("\n").forEach(function (l) { var p = l.split(": "); p[1].split(", ").forEach(function (w) { out[w] = p[0]; }); }); return out; }
var WORD_THEME = byTheme(`
What we eat: ketchup, spaghetti, broccoli, cookie, coleslaw, smorgasbord, hamburger, pretzel, noodle, yogurt, bagel, chocolate, tomato, avocado, vanilla, paprika, menu, mayonnaise, omelet, croissant, zucchini, pizza, barbecue, delicatessen, sauerkraut, frankfurter, waffle, tea, tofu, sushi, chutney, coffee, sugar, baklava, goulash, pierogi, kosher, chili, guacamole, jerky, quinoa, gumbo, marmalade
Animals: giraffe, mosquito, alligator, coyote, poodle, dinosaur, octopus, hippopotamus, orangutan, raccoon, tuna, armadillo, mustang, stampede, hamster, dachshund, decoy, koi, cheetah, gazelle, rhinoceros, dolphin, chameleon, aquarium, lemming, krill, mammoth, mahi mahi, gecko, kangaroo, koala, moose, skunk, opossum, husky, llama, jaguar, piranha, zebra, flamingo, cobra, corgi
Around the house: sofa, umbrella, patio, garage, sauna, shampoo, pajamas, souvenir, denim, silhouette, balcony, plaza, stoop, wok, futon, bungalow, veranda, bandana, cotton, mattress, candle, hygge, lanai, moccasin, tipi, igloo, hammock, trousers
Music and fun: karaoke, piano, ukulele, emoji, karate, rodeo, ballet, pirouette, opera, confetti, guitar, waltz, glockenspiel, kung fu, origami, sudoku, checkmate, marathon, gymnasium, circus, Lego, balalaika, jubilee, hallelujah, hula, boomerang
On the go: yacht, ski, coach, safari, rucksack, astronaut, parachute, detour, gondola, sleigh, buoy, caravan, submarine, bus, slalom, cosmonaut, schlep, toboggan, kayak, canoe
Machines and school: robot, algebra, telephone, photograph, wiki, kindergarten, studio, diesel, easel, haiku, magazine, zero, alphabet, anthology, microscope, video, glitch
People we meet: tycoon, paparazzi, boss, Santa Claus, klutz, chauffeur, soprano, skipper, snoop, ninja, samurai, thug, ghoul, admiral, janitor, ombudsman, vampire, babushka, maven, clan, leprechaun, bard
Out in nature: tsunami, dandelion, galaxy, geyser, bouquet, mirage, volcano, influenza, tornado, canyon, ranch, breeze, quartz, landscape, jungle, paradise, tulip, comet, planet, fjord, tundra, bamboo, hickory, hurricane, bog
Talk of the town: restaurant, whiskey, slogan, galore, taboo, camouflage, graffiti, ballot, cafeteria, bonanza, gung ho, loot, kiosk, democracy, agenda, muscle, salary, schmooze, amen, aloha, amok, tattoo`);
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
// Newer sayings. Some have commas in them, so the line goes between them.
`
Animal sayings: hold your horses|straight from the horse's mouth|eat like a bird|eat like a horse|bull in a china shop|the black sheep of the family|let sleeping dogs lie|curiosity killed the cat|cat got your tongue|a wild goose chase|take the bull by the horns|kill the goose that lays the golden eggs|monkey business|snug as a bug in a rug|crocodile tears|ants in your pants|you can lead a horse to water, but you cannot make it drink|in the doghouse|make a beeline|a little bird told me|the lion's share
Food sayings: bring home the bacon|butter someone up|the apple of my eye|cool as a cucumber|in a nutshell|take it with a grain of salt|put all your eggs in one basket|walk on eggshells|sell like hotcakes|the best thing since sliced bread|too many cooks spoil the broth|a bad apple|not my cup of tea|the icing on the cake|go bananas|a tough cookie|food for thought|have a lot on your plate|sour grapes|salt of the earth|the proof of the pudding is in the eating
Weather and sky sayings: every cloud has a silver lining|the calm before the storm|save it for a rainy day|come rain or shine|a storm in a teacup|face the music|out of the blue|chasing rainbows|take a rain check|snowed under|reach for the stars|head in the clouds
Body sayings: keep an eye on|give someone the cold shoulder|pull someone's leg|all thumbs|all ears|play it by ear|bite your tongue|see eye to eye|put your foot in your mouth|by the skin of your teeth|have a green thumb|lend a hand|get something off your chest|pay through the nose|a pain in the neck|twist someone's arm
Sayings from work and tools: strike while the iron is hot|throw a monkey wrench into the works|jack of all trades|have an ax to grind|back to the drawing board|blow off steam|learn the ropes|cut corners|get down to brass tacks|too many irons in the fire|put your nose to the grindstone
Sports and games sayings: put your cards on the table|jump the gun|down to the wire|drop the ball|out of left field|a whole new ball game|hit below the belt|saved by the bell|have an ace up your sleeve|two can play at that game|roll with the punches|call the shots
Sayings from the outdoors: cannot see the forest for the trees|between a rock and a hard place|leave no stone unturned|nip it in the bud|the grass is always greener on the other side|the tip of the iceberg|up the creek without a paddle|go with the flow|sow your wild oats|play with fire|out of the woods|a needle in a haystack
Wise old sayings: better late than never|two wrongs do not make a right|practice makes perfect|look before you leap|honesty is the best policy|beauty is in the eye of the beholder|beggars cannot be choosers|absence makes the heart grow fonder|the pen is mightier than the sword|you reap what you sow|many hands make light work|haste makes waste|all that glitters is not gold|the squeaky wheel gets the grease
Sayings from soldiers, sailors and shops: a close shave|all in the same boat|show your true colors|three sheets to the wind|smooth sailing|rock the boat|batten down the hatches|close up shop|armed to the teeth|take the wind out of your sails
House and clothes sayings: sweep it under the rug|hit the ceiling|everything but the kitchen sink|a skeleton in the closet|bring the house down|throw out the baby with the bathwater|burn your bridges|if the shoe fits, wear it|roll up your sleeves|at the drop of a hat|hand me downs|tighten your belt|wear the pants in the family|walk a mile in someone's shoes
Color and number sayings: see red|green with envy|feeling blue|a white lie|tickled pink|caught red handed|roll out the red carpet|the golden years|it takes two to tango|on second thought|put two and two together|at sixes and sevens|a picture is worth a thousand words|back to square one
`.trim().split("\n").forEach(function (l) { var p = l.split(": "); p[1].split("|").forEach(function (s) { SAYING_THEME[s] = p[0]; }); });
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
Useful inventions: Braille, A compass, A bicycle, Paper
Healers and helpers: Florence Nightingale, Clara Barton, Louis Braille, Mother Teresa
Leaders: George Washington, Cleopatra, Queen Victoria, Sitting Bull
Artists and storytellers: Ludwig van Beethoven, Mark Twain, Laura Ingalls Wilder, Elvis Presley
The Americas: Canada, Mexico, Brazil, Florida
Old countries of Europe: England, Ireland, Greece, The Netherlands
Across the sea: China, Kenya, New Zealand, Israel
Hunters: Lion, Wolf, Shark, Spider
Farm and field: Horse, Cow, Pig, Goat
Scales, feathers and shells: Snake, Turtle, Parrot, Frog
Light and fire: A candle, A lighthouse, Lightning
In your bag and on your shelf: A mirror, An umbrella, Eyeglasses, Money, Glass
Machines that changed the world: A telephone, A train, A sewing machine, A radio`);
var NUMBER_THEMES = [["Your body", /bones|teeth/], ["Music", /piano|violin|harp/], ["America", /states|senators|Representatives|American flag/], ["Games", /cards|chess|dice/], ["The calendar and the clock", /hours are|minutes are|moon take/], ["Faith", /Bible|apostles/], ["Measuring", /feet are|ounces|teaspoons|pounds|degrees are/], ["Letters and dots", /braille|Greek/], ["Kings, queens and wars", /Elizabeth|Hundred/], ["Space and sky", /Apollo|sunlight/], ["Sports", /baseball|marathon|rings|basketball/], ["Animals", /lobster|cheetah/], ["Tall places", /Empire|Liberty/], ["Science", /periodic|liquid|boil/], ["The wide world", /United Nations|Shakespeare/]];
NUMBERS.forEach(function (n) { if (!n.theme) n.theme = (NUMBER_THEMES.filter(function (t) { return t[1].test(n.q); })[0] || [""])[0]; });
ORIGINS.forEach(function (o) { o.theme = WORD_THEME[o.word]; }); CLUES.forEach(function (c) { c.theme = CLUE_THEME[c.answer]; });
