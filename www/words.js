// SPDX-License-Identifier: AGPL-3.0-or-later
// Sassy Scandal: 3,200 themes, a different one for every puzzle. Each line is: theme | words.
// The first 100 have a sassy title too, and are for 100 of the challenging puzzles.
// Every puzzle is built from these lists, always the same way, so puzzle 12 is the same puzzle on
// every device. Changing a list changes its puzzles: tests/test_puzzles.js notices.
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";
var THEMES = `
Barnyard Drama|farm animals|cow,pig,hen,goat,lamb,duck,horse,sheep,goose,mule,calf,llama,pony,bull,donkey,turkey,piglet,rooster,chicken,duckling,gosling,stallion,rabbit,alpaca,heifer,buffalo,peacock,sheepdog,billy goat,barn cat,honeybee,guinea hen,quail,foal,chick,bantam
Wild Thing|zoo animals|lion,bear,zebra,tiger,monkey,hippo,rhino,camel,panda,otter,koala,lemur,gorilla,giraffe,elephant,leopard,cheetah,crocodile,kangaroo,flamingo,antelope,chimpanzee,orangutan,wolf,moose,jaguar,tortoise,porcupine,hyena,meerkat,warthog,sloth,tapir,bison,alligator,ostrich
Under the Sea, Honey|ocean life|crab,clam,shark,whale,squid,coral,shrimp,seal,eel,dolphin,octopus,lobster,starfish,jellyfish,seahorse,stingray,barnacle,swordfish,manatee,narwhal,oyster,walrus,urchin,kelp,sponge,plankton,sea turtle,barracuda,anemone,tuna,conch,orca,mussel,porpoise,sea lion,clownfish
Birds of a Feather|birds|robin,eagle,crow,owl,hawk,finch,swan,dove,wren,raven,parrot,pigeon,sparrow,cardinal,bluebird,pelican,penguin,woodpecker,nightingale,hummingbird,kingfisher,falcon,heron,stork,canary,blue jay,magpie,puffin,lark,gull,toucan,chickadee,goldfinch,oriole,sandpiper,roadrunner
Bugging Out|insects and crawly things|ant,bee,fly,moth,wasp,beetle,cricket,spider,ladybug,firefly,mosquito,butterfly,dragonfly,grasshopper,caterpillar,centipede,millipede,termite,hornet,cicada,earwig,gnat,flea,tick,worm,snail,slug,mantis,bumblebee,katydid,cockroach,inchworm,aphid,silkworm,scorpion,stinkbug
Good Dog, Bad Attitude|dogs|pug,boxer,beagle,poodle,collie,husky,corgi,hound,puppy,bark,wag,bone,leash,collar,kennel,terrier,bulldog,mastiff,spaniel,greyhound,dalmatian,chihuahua,dachshund,retriever,rottweiler,sheepdog,pointer,setter,fetch,paws,guide dog,whiskers,biscuit,bloodhound,schnauzer,labrador
The Cat Is in Charge|cats|purr,meow,paw,claw,tail,kitten,tabby,calico,feline,siamese,persian,whiskers,catnip,scratch,pounce,litter,collar,yarn,nap,hiss,tomcat,tuxedo,maine coon,mouser,stretch,curious,tortoiseshell,midnight,cuddle,windowsill,velvet,prowl,tiptoe,bobcat,sphynx,independent
Fruit Salad, No Apologies|fruit|apple,pear,plum,grape,peach,lemon,lime,mango,kiwi,cherry,banana,orange,papaya,melon,fig,date,apricot,coconut,pineapple,blueberry,raspberry,strawberry,blackberry,watermelon,cranberry,nectarine,tangerine,grapefruit,pomegranate,cantaloupe,guava,berry,quince,honeydew,clementine,persimmon
Eat Your Vegetables, Sugar|vegetables|pea,corn,bean,beet,leek,kale,onion,carrot,celery,potato,radish,squash,turnip,pepper,garlic,lettuce,spinach,cabbage,broccoli,zucchini,eggplant,cucumber,asparagus,artichoke,cauliflower,parsnip,okra,yam,pumpkin,rutabaga,sweet potato,green bean,lima bean,mushroom,chard,collards
Sweet Tooth Trouble|desserts|cake,pie,fudge,cookie,tart,donut,candy,mousse,sundae,brownie,cupcake,custard,pudding,eclair,cobbler,cheesecake,gingerbread,ice cream,macaroon,shortcake,caramel,truffle,parfait,sherbet,gelato,meringue,pastry,strudel,frosting,sprinkles,whipped cream,jelly,taffy,torte,lollipop,marshmallow
Rise and Shine, Grumpy|breakfast|egg,toast,bacon,ham,milk,juice,bagel,cereal,muffin,coffee,waffle,pancake,oatmeal,sausage,omelet,yogurt,granola,biscuit,gravy,grits,syrup,butter,jam,honey,croissant,crepe,hash browns,french toast,scrambled,doughnut,cinnamon roll,jelly,tea,scone,smoothie,marmalade
Let Them Eat Lunch|lunch|soup,salad,wrap,taco,pizza,burger,chips,tuna,pickle,cheese,turkey,mustard,ketchup,sandwich,burrito,hot dog,coleslaw,crackers,lemonade,lunchbox,meatball,mayonnaise,quesadilla,submarine,cafeteria,bread,chili,apple,cookie,thermos,napkin,noodles,grilled cheese,macaroni,leftovers,egg salad
Italian with Extra Sauce|Italian food|pasta,pizza,sauce,basil,olive,penne,ziti,garlic,tomato,risotto,lasagna,ravioli,linguine,spaghetti,fettuccine,parmesan,mozzarella,meatball,cannoli,gnocchi,oregano,tiramisu,minestrone,bruschetta,salami,pesto,ricotta,gelato,calzone,rigatoni,breadstick,marinara,bread,macaroni,biscotti,provolone
Fiesta, Baby|Mexican food|taco,salsa,bean,rice,corn,nacho,chili,tamale,burrito,tortilla,quesadilla,enchilada,guacamole,avocado,jalapeno,cilantro,churro,fajita,tostada,queso,lime,cumin,onion,chimichanga,empanada,carnitas,horchata,sopapilla,habanero,chorizo,pepper,tomato,sour cream,pinata,refried beans,flan
Hot Stuff in the Kitchen|kitchen things|pot,pan,bowl,fork,spoon,knife,plate,cup,mug,oven,stove,sink,whisk,ladle,kettle,toaster,blender,spatula,skillet,colander,measuring cup,rolling pin,cutting board,can opener,microwave,dishwasher,refrigerator,cupboard,apron,timer,peeler,tongs,grater,saucepan,cookbook,pot holder
Bake Me Happy|baking|flour,sugar,egg,butter,yeast,dough,oven,salt,milk,mixer,batter,vanilla,cinnamon,frosting,kneading,cookie sheet,measure,recipe,rising,rolling pin,chocolate,baking soda,cupcake,bread,pastry,nutmeg,crust,ginger,sifter,icing,muffin,apron,spatula,parchment,buttermilk,tablespoon
Spice Up Your Life|herbs and spices|sage,mint,dill,basil,thyme,clove,cumin,salt,pepper,ginger,nutmeg,parsley,oregano,paprika,cinnamon,rosemary,turmeric,cilantro,tarragon,cardamom,coriander,marjoram,lavender,peppercorn,chives,saffron,anise,curry,allspice,bay leaf,mustard,fennel,garlic powder,cayenne,vanilla,lemongrass
Thirsty, Are We|drinks|tea,milk,water,juice,soda,cocoa,coffee,cider,punch,latte,lemonade,smoothie,milkshake,root beer,ginger ale,espresso,cappuccino,iced tea,limeade,slushie,eggnog,fizz,straw,ice,cola,mocha,hot chocolate,orange juice,cream soda,sparkling,tonic,float,seltzer,chai,buttermilk,frappe
Candy Is Dandy|candy|mint,gum,fudge,taffy,toffee,caramel,licorice,lollipop,gumdrop,jellybean,chocolate,peppermint,butterscotch,marshmallow,bubble gum,candy cane,cotton candy,rock candy,sour,sweet,chew,wrapper,nougat,truffle,praline,gummy bear,peanut brittle,sugar,jawbreaker,bonbon,drops,honeycomb,cherry,lemon drop,sticky,candy corn
Snack Attack|snacks|nuts,chips,dip,salsa,apple,raisin,cookie,pretzel,popcorn,cracker,granola,trail mix,almond,cashew,peanut,cheese,celery,hummus,yogurt,jerky,brownie,fruit cup,rice cake,cheese puffs,sunflower seeds,pistachio,olives,pickle,muffin,walnut,carrot sticks,peanut butter,banana,grapes,snack bar,popsicle
Flower Power Hour|flowers|rose,lily,iris,tulip,daisy,pansy,poppy,aster,orchid,violet,peony,zinnia,lilac,begonia,petunia,daffodil,marigold,sunflower,carnation,hyacinth,geranium,snapdragon,hydrangea,buttercup,forget me not,gardenia,lavender,bluebell,crocus,dahlia,magnolia,azalea,hibiscus,foxglove,honeysuckle,chrysanthemum
Dig It, Darling|gardening|hoe,rake,seed,soil,dirt,hose,weed,spade,plant,water,trowel,shovel,gloves,sprout,compost,mulch,garden,pruning,sprinkler,wheelbarrow,greenhouse,fertilizer,harvest,sunshine,earthworm,vegetable,flowerbed,watering can,scarecrow,trellis,seedling,bulbs,petal,roots,bloom,lawn mower
Tree Huggers Only|trees|oak,elm,ash,pine,maple,birch,cedar,willow,spruce,aspen,walnut,hickory,cypress,redwood,sequoia,magnolia,dogwood,chestnut,sycamore,eucalyptus,cottonwood,juniper,palm,beech,hemlock,leaf,bark,trunk,branch,acorn,pinecone,evergreen,mahogany,poplar,hawthorn,balsam
Stormy and Proud|weather|rain,snow,wind,hail,fog,sun,cloud,storm,sleet,frost,breeze,thunder,lightning,tornado,hurricane,blizzard,rainbow,sunshine,drizzle,humidity,forecast,temperature,barometer,snowflake,chilly,mist,flood,drought,windy,cloudy,icicle,downpour,heat wave,muggy,avalanche,thermometer
Spring Has Sprung, Finally|spring|rain,bud,nest,egg,mud,bloom,grass,puddle,tulip,bunny,chick,robin,flower,garden,umbrella,blossom,raincoat,showers,butterfly,daffodil,ladybug,baseball,cleaning,planting,sunshine,hatching,rainbow,april,picnic,green,warm,tadpole,kite,allergies,cherry blossom,seedling
Hot Days, Cold Lemonade|summer|sun,hot,pool,beach,swim,tan,sand,picnic,camp,hammock,sandals,popsicle,vacation,barbecue,lemonade,sunscreen,watermelon,fireworks,sprinkler,flip flops,sunglasses,ice cream,campfire,fireflies,swimsuit,heat,surf,shade,july,august,road trip,sunburn,baseball,bicycle,cookout,beach ball
Fall for It|autumn|leaf,rake,corn,apple,acorn,hay,cider,crisp,scarf,squash,sweater,pumpkin,harvest,bonfire,football,hayride,scarecrow,corn maze,sunflower,october,november,september,cinnamon,squirrel,orchard,flannel,chestnut,migration,golden,orange,crunch,turkey,cranberry,pumpkin pie,cool,foliage
Cold as Ice|winter|ice,snow,sled,coat,cold,boots,scarf,skate,frost,mitten,shovel,icicle,igloo,cocoa,blanket,snowman,sweater,earmuffs,snowball,fireplace,snowflake,december,january,february,hibernate,blizzard,ski,chilly,frozen,snowplow,hot chocolate,toboggan,long johns,shiver,gloves,woolen
Merry and Mischievous|Christmas|elf,star,tree,gift,bell,holly,santa,carol,angel,sleigh,ribbon,wreath,candle,reindeer,ornament,stocking,mistletoe,gingerbread,candy cane,nativity,chimney,rudolph,tinsel,presents,bethlehem,shepherds,snowman,jingle bells,north pole,fruitcake,cookies,manger,joy,garland,decorations,nutcracker
Boo to You Too|Halloween|bat,boo,witch,ghost,candy,mask,broom,spooky,pumpkin,costume,cobweb,goblin,skeleton,vampire,werewolf,cauldron,black cat,lantern,midnight,trick or treat,haunted house,scarecrow,monster,mummy,owl,moon,creepy,zombie,potion,graveyard,october,spider,cackle,frankenstein,treats,full moon
Gobble Till You Wobble|Thanksgiving|pie,corn,yam,ham,turkey,gravy,feast,family,rolls,grace,pilgrim,harvest,stuffing,cranberry,pumpkin pie,mayflower,thankful,november,cornbread,casserole,drumstick,leftovers,sweet potato,wishbone,parade,table,pecan pie,gathering,blessings,cornucopia,football,plymouth,dinner,butter,napkin,thursday
Somebunny Loves You|Easter|egg,lily,bunny,lamb,cross,chick,candy,basket,bonnet,spring,sunday,rabbit,church,jellybean,chocolate,resurrection,decorate,parade,tulips,hunting,pastel,hymn,sunrise,ham,grass,family,brunch,palm branch,good friday,egg hunt,butterfly,hallelujah,marshmallow,carrot,blossoms,sunrise service
Love Is in the Air, Duck|Valentine's Day|love,hug,kiss,rose,heart,card,cupid,candy,arrow,sweet,poem,flowers,romance,darling,chocolate,sweetheart,valentine,february,admirer,affection,bouquet,friendship,love letter,red,pink,ribbon,dinner,crush,teddy bear,honey,date,jewelry,candlelight,cuddle,adore,secret
Happy Birthday, You Old Thing|birthdays|cake,gift,wish,card,party,games,candle,bow,balloon,present,confetti,streamer,ice cream,surprise,celebrate,invitation,party hat,wrapping paper,pinata,guests,friends,singing,frosting,happy,age,year,clown,sparkler,thank you,birthday,ribbon,cupcake,decorations,laughter,family,memories
Red, White and You|Fourth of July|flag,stars,drum,july,band,red,blue,white,parade,picnic,liberty,freedom,fireworks,sparkler,barbecue,independence,patriotic,stripes,america,lemonade,hot dog,colonies,declaration,veteran,watermelon,marching,celebrate,anthem,eagle,salute,bell,summer,rocket,potato salad,apple pie,philadelphia
Drama Queens of the Stage|theater|act,play,cast,stage,actor,scene,props,script,curtain,costume,applause,audience,director,rehearsal,spotlight,backstage,understudy,musical,comedy,tragedy,drama,lines,encore,makeup,ticket,balcony,orchestra,performance,dressing room,opening night,bow,chorus,soliloquy,monologue,usher,theater
Roll the Film, Sweetie|movies|film,star,plot,scene,actor,hero,ticket,screen,popcorn,comedy,western,mystery,romance,director,producer,animation,premiere,villain,sequel,trailer,thriller,hollywood,documentary,soundtrack,adventure,blockbuster,credits,camera,action,cinema,oscar,audio description,drive in,musical,matinee,screenplay
Turn It Up, Buttercup|music|song,beat,note,tune,band,drum,piano,guitar,rhythm,melody,harmony,chorus,lyrics,concert,singer,orchestra,symphony,composer,headphones,jukebox,country,gospel,jazz,blues,rock,opera,choir,tempo,microphone,soprano,baritone,musician,radio,conductor,lullaby,chords
Toot Your Own Horn|instruments|drum,harp,flute,horn,tuba,oboe,banjo,piano,cello,viola,violin,guitar,trumpet,trombone,clarinet,saxophone,accordion,harmonica,xylophone,tambourine,mandolin,bagpipes,bassoon,ukulele,cymbals,fiddle,organ,dulcimer,keyboard,bugle,maracas,triangle,french horn,piccolo,bongos,recorder
Dance Like No One Cares|dancing|tap,jig,waltz,tango,polka,salsa,swing,disco,rumba,twist,ballet,hip hop,foxtrot,ballroom,square dance,line dance,jitterbug,charleston,partner,rhythm,twirl,spin,slippers,ballerina,leap,cha cha,two step,dance floor,choreography,flamenco,samba,bolero,mambo,dip,kick,recital
Bookworms Bite|reading and books|book,page,plot,poem,novel,story,author,title,index,cover,library,chapter,braille,fiction,mystery,romance,biography,audiobook,publisher,bookmark,bookshelf,dictionary,encyclopedia,librarian,paperback,storybook,fairy tale,narrator,character,adventure,reader,preface,atlas,diary,poetry,bestseller
Smarty Pants Academy|school|math,desk,bell,pen,book,test,class,pencil,recess,teacher,student,science,history,reading,spelling,homework,backpack,notebook,principal,chalkboard,calculator,graduation,kindergarten,classroom,cafeteria,eraser,ruler,crayon,lunch,school bus,report card,geography,playground,locker,quiz,scissors
Count on Me|numbers and math|add,sum,one,two,ten,six,four,nine,seven,eight,zero,plus,minus,eleven,twelve,twenty,hundred,thousand,million,fraction,decimal,multiply,division,subtract,geometry,algebra,equation,percent,thirteen,fourteen,angle,equal,number,addition,calculate,remainder
Get in Shape|shapes and patterns|cube,cone,oval,star,line,dot,arch,circle,square,sphere,heart,diamond,cylinder,pyramid,triangle,rectangle,pentagon,hexagon,octagon,trapezoid,parallelogram,crescent,curve,angle,corner,spiral,zigzag,stripe,plaid,polka dot,checkers,paisley,swirl,ellipse,prism,herringbone
Color Me Fabulous|colors|red,blue,pink,gold,teal,gray,green,black,white,brown,purple,orange,yellow,silver,violet,maroon,indigo,crimson,scarlet,lavender,turquoise,magenta,burgundy,chartreuse,aquamarine,periwinkle,tan,navy,coral,peach,ivory,beige,emerald,sapphire,rose gold,charcoal
Lab Coat Chic|science|atom,cell,lab,gas,acid,energy,magnet,force,beaker,gravity,biology,physics,chemistry,molecule,microscope,experiment,hypothesis,laboratory,scientist,electricity,evolution,telescope,test tube,element,proton,neutron,electron,motion,light,sound,theory,oxygen,hydrogen,mixture,data,formula
Out of This World|outer space|sun,moon,star,mars,venus,comet,orbit,earth,pluto,saturn,jupiter,mercury,neptune,uranus,galaxy,meteor,asteroid,astronaut,telescope,satellite,spaceship,milky way,black hole,constellation,astronomy,supernova,eclipse,rocket,planet,nebula,crater,cosmos,gravity,space suit,launch pad,universe
Rock Stars, Literally|rocks and gems|ruby,opal,jade,gold,onyx,coal,pearl,topaz,quartz,garnet,granite,marble,diamond,emerald,sapphire,amethyst,turquoise,limestone,sandstone,obsidian,crystal,slate,amber,agate,pebble,boulder,silver,copper,moonstone,aquamarine,geode,mineral,flint,gemstone,tiger eye,rhinestone
Dino Mite|dinosaurs and fossils|egg,bone,claw,horn,tail,teeth,fossil,extinct,jurassic,triassic,cretaceous,raptor,triceratops,stegosaurus,reptile,skeleton,predator,herbivore,carnivore,footprint,museum,ancient,giant,scales,spikes,plates,volcano,swamp,ferns,roar,dig,asteroid,pterodactyl,brontosaurus,mammoth,excavation
Take a Hike|hiking and camping|map,tent,trail,hike,camp,fire,rope,lake,woods,boots,canoe,compass,lantern,backpack,campfire,canteen,wilderness,sleeping bag,marshmallow,flashlight,mosquito,mountain,national park,walking stick,firewood,cooler,cabin,bug spray,fishing,forest,ranger,first aid kit,smores,stars,waterfall,scenery
Life Is a Beach|the beach|sand,wave,surf,tide,shell,towel,sun,pier,ocean,pail,shovel,seagull,sunburn,lifeguard,boardwalk,sand castle,sunscreen,surfboard,umbrella,swimming,flip flops,seashell,driftwood,lighthouse,beach ball,snorkel,cooler,coast,bikini,breeze,salt water,dolphin,sand dollar,seaweed,sunset,volleyball
River Deep, Mountain High|land and water|hill,lake,pond,cave,cliff,river,ocean,creek,delta,island,valley,desert,canyon,prairie,volcano,glacier,mountain,peninsula,waterfall,rainforest,plateau,swamp,marsh,beach,stream,meadow,tundra,lagoon,forest,bay,gulf,peak,continent,coastline,hot spring,grassland
Globe Trotter|countries|cuba,peru,iran,iraq,chile,china,egypt,france,greece,india,italy,japan,kenya,spain,brazil,canada,mexico,norway,sweden,turkey,germany,ireland,australia,argentina,portugal,scotland,switzerland,philippines,netherlands,south africa,new zealand,jamaica,morocco,thailand,iceland,vietnam
State Your Business|American states|ohio,utah,iowa,idaho,texas,maine,oregon,nevada,kansas,alaska,hawaii,arizona,florida,georgia,indiana,montana,vermont,wyoming,colorado,virginia,missouri,oklahoma,nebraska,kentucky,louisiana,minnesota,tennessee,california,new york,delaware,alabama,michigan,wisconsin,pennsylvania,new mexico,maryland
City Slickers|famous cities|rome,paris,tokyo,miami,cairo,london,dublin,boston,dallas,denver,athens,berlin,vienna,venice,chicago,seattle,houston,atlanta,detroit,memphis,nashville,las vegas,new orleans,los angeles,san francisco,philadelphia,barcelona,amsterdam,edinburgh,melbourne,montreal,lima,oslo,sydney,phoenix,pittsburgh
Bags Packed, Bye|travel|map,trip,bag,hotel,tour,train,plane,ticket,cruise,suitcase,passport,airport,luggage,souvenir,postcard,vacation,sightseeing,reservation,adventure,destination,passenger,itinerary,camera,taxi,guide,flight,journey,motel,packing,road trip,museum,beach,gate,customs,travel agent,backpacking
Beep Beep, Move It|cars and driving|car,tire,horn,gas,road,brake,wheel,seat,engine,bumper,mirror,trunk,radio,traffic,highway,steering wheel,windshield,headlight,dashboard,transmission,convertible,speedometer,accelerator,seat belt,parking lot,mechanic,garage,truck,sedan,muffler,license,stop sign,turn signal,battery,hood,minivan
Planes, Trains and Attitude|ways to get around|bus,car,van,jet,bike,boat,ship,taxi,truck,train,plane,ferry,subway,tractor,scooter,trolley,bicycle,airplane,motorcycle,helicopter,submarine,skateboard,ambulance,fire truck,hot air balloon,wagon,canoe,kayak,sailboat,limousine,rickshaw,horse and buggy,tram,sled,cable car,rowboat
All Aboard, Sunshine|trains|rail,track,coal,steam,bell,engine,station,whistle,caboose,boxcar,conductor,engineer,locomotive,passenger,railroad,platform,tunnel,bridge,depot,freight,ticket,diesel,cargo,sleeping car,dining car,crossing,signal,schedule,smokestack,all aboard,switch,coupling,luggage,journey,tank car,timetable
Anchors Aweigh, Sailor|boats and sailing|bow,mast,deck,sail,dock,crew,oar,stern,anchor,rudder,captain,sailor,harbor,lighthouse,compass,port,starboard,life jacket,schooner,submarine,steamboat,yacht,canoe,ferry,barge,tugboat,marina,voyage,nautical,catamaran,regatta,knots,hull,navigator,shipwreck,pontoon
Batter Up, Buttercup|baseball|bat,ball,base,mitt,out,run,glove,pitch,strike,plate,inning,umpire,catcher,pitcher,home run,shortstop,outfield,infield,dugout,bullpen,double play,grand slam,stadium,foul,bunt,steal,coach,world series,batting helmet,peanuts,hot dog,scoreboard,first base,curveball,fastball,bleachers
Touchdown, Honey|football|pass,kick,punt,down,team,coach,helmet,tackle,fumble,huddle,referee,quarterback,touchdown,linebacker,field goal,cheerleader,halftime,stadium,end zone,receiver,running back,interception,scoreboard,penalty,blitz,center,jersey,overtime,super bowl,kickoff,guard,yards,offense,defense,sideline,marching band
Good Sports Only|sports|golf,polo,judo,swim,rugby,track,soccer,hockey,tennis,boxing,karate,skiing,bowling,archery,cycling,fencing,sailing,surfing,baseball,football,wrestling,gymnastics,basketball,volleyball,badminton,goalball,beep baseball,lacrosse,softball,cricket,rowing,diving,curling,skating,ping pong,marathon
Go for the Gold|the Olympics|gold,medal,torch,rings,team,race,judge,bronze,silver,diving,hurdles,javelin,athlete,stadium,sprinter,marathon,gymnast,champion,ceremony,paralympics,competition,anthem,record,pole vault,discus,relay,victory,podium,flag,world record,bobsled,figure skating,high jump,long jump,athens,winner
Sweat Now, Brag Later|exercise and health|run,jog,walk,lift,yoga,gym,stretch,squat,plank,sweat,muscle,cardio,fitness,pushup,situp,treadmill,aerobics,vitamins,nutrition,jumping jacks,weightlifting,healthy,strength,balance,swimming,pilates,trainer,heartbeat,breathing,water,sleep,warmup,cool down,dumbbell,jump rope,exercise
Head, Shoulders, Sass and Toes|the body|arm,leg,ear,nose,chin,knee,foot,hand,elbow,ankle,wrist,mouth,finger,tongue,stomach,shoulder,eyebrow,forehead,fingernail,backbone,collarbone,heart,brain,lungs,kidney,muscle,skeleton,cheek,thumb,hip,toe,neck,eyelash,rib cage,kneecap,bloodstream
Doctor Knows Best, Maybe|doctors and nurses|pill,cast,nurse,shot,fever,cough,sling,doctor,clinic,bandage,hospital,medicine,surgeon,pharmacy,ambulance,stethoscope,thermometer,prescription,appointment,wheelchair,checkup,dentist,x ray,stitches,patient,vaccine,emergency,therapist,blood pressure,crutches,vitamin,remedy,gauze,waiting room,sneeze,specialist
Dressed to Kill Time|clothes|hat,sock,shoe,coat,belt,vest,shirt,dress,skirt,jeans,scarf,glove,jacket,sweater,pajamas,sandals,raincoat,overalls,suspenders,sweatshirt,turtleneck,tuxedo,blouse,slippers,necktie,shorts,hoodie,mittens,apron,underwear,cardigan,tank top,high heels,robe,leggings,blue jeans
Bling It On|jewelry and accessories|ring,pin,gold,gem,watch,charm,pearl,chain,brooch,silver,diamond,bracelet,necklace,earrings,pendant,cufflinks,sunglasses,handbag,tiara,locket,anklet,purse,wallet,scarf,bangle,crown,beads,wristwatch,barrette,hairpin,engagement,jewelry box,sparkle,platinum,ruby,wedding band
Hair Today, Gone Tomorrow|hair and beauty|comb,brush,curl,bangs,braid,clip,soap,lotion,shampoo,makeup,perfume,ponytail,lipstick,hairspray,mascara,manicure,pedicure,conditioner,blow dryer,nail polish,hairdresser,eye shadow,beauty salon,highlights,barber,wig,trim,rouge,powder,mirror,curling iron,moisturizer,bubble bath,pigtails,facial,bun
Sew What|sewing and crafts|pin,yarn,knit,glue,bead,thread,needle,button,fabric,quilt,crochet,thimble,scissors,zipper,pattern,stitching,embroidery,sewing machine,tape measure,patchwork,pincushion,ribbon,felt,lace,paint,clay,basket,macrame,pottery,scrapbook,bobbin,hem,wool,weaving,needlepoint,cross stitch
Paint the Town|art|paint,brush,easel,sketch,clay,draw,color,canvas,crayon,mural,pastel,pottery,drawing,artist,museum,gallery,sculpture,portrait,landscape,watercolor,masterpiece,illustration,still life,collage,charcoal,palette,statue,frame,sculptor,mosaic,ceramics,oil paint,tactile,pencil,origami,exhibit
Home Sweet Hot Mess|rooms of the house|attic,den,hall,porch,door,roof,stairs,closet,garage,kitchen,bedroom,bathroom,basement,hallway,laundry,pantry,nursery,playroom,library,living room,dining room,fireplace,balcony,foyer,patio,window,office,chimney,mudroom,sunroom,driveway,doorbell,floor,wall,staircase,guest room
Sit Down and Hush|furniture|bed,sofa,desk,lamp,chair,table,couch,bench,stool,shelf,dresser,cabinet,bookcase,recliner,ottoman,armchair,nightstand,rocking chair,coffee table,wardrobe,mattress,mirror,hutch,cradle,crib,futon,loveseat,footstool,bunk bed,china cabinet,end table,headboard,hammock,cushion,chest,grandfather clock
Clean Up Your Act|cleaning|mop,soap,broom,dust,rag,scrub,bleach,bucket,sponge,vacuum,polish,laundry,dustpan,detergent,disinfect,dishwasher,washcloth,clothesline,wash,sweep,rinse,tidy,shine,fold,iron,trash,feather duster,rubber gloves,sparkling,organize,paper towels,hamper,duster,spotless,fabric softener,garbage
Tool Time, Princess|tools|saw,nail,bolt,drill,screw,level,hammer,wrench,pliers,ladder,chisel,screwdriver,toolbox,sandpaper,tape measure,workbench,chainsaw,power drill,sawhorse,clamp,hinge,lumber,nuts,file,crowbar,paintbrush,flashlight,hacksaw,socket,mallet,tool belt,vise,duct tape,carpenter,safety goggles,plunger
Get a Job|jobs|cook,judge,pilot,nurse,baker,clerk,farmer,doctor,lawyer,plumber,teacher,dentist,engineer,mechanic,carpenter,librarian,firefighter,electrician,accountant,scientist,police officer,secretary,hairdresser,cashier,waitress,reporter,painter,tailor,barber,butcher,author,programmer,veterinarian,psychologist,chef,musician
Heroes Wear Boots|helpers and heroes|cop,medic,badge,siren,hose,rescue,nurse,brave,helmet,ladder,police,sheriff,soldier,fireman,paramedic,ambulance,firefighter,lifeguard,volunteer,coast guard,fire engine,emergency,detective,guide dog,courage,dispatcher,search party,hero,uniform,hydrant,protect,patrol,safety,first aid,marine,veteran
Who Done It, Smarty|detectives and mysteries|clue,case,alibi,motive,crook,thief,secret,police,suspect,witness,mystery,evidence,detective,footprint,fingerprint,magnifying glass,investigate,interrogate,jewel thief,private eye,disguise,sherlock,solved,puzzle,notebook,trench coat,sleuth,culprit,guilty,innocent,hideout,robbery,ransom,trail,butler,confession
Once Upon a Sass|fairy tales|elf,king,queen,fairy,witch,ogre,giant,castle,dragon,prince,princess,wizard,unicorn,mermaid,cinderella,snow white,rapunzel,glass slipper,fairy godmother,magic wand,enchanted,gingerbread man,sleeping beauty,troll,goblin,knight,potion,carriage,pumpkin,kingdom,wolf,frog prince,beanstalk,spell,wishing well,happily ever after
Knight Moves|castles and knights|king,moat,lord,lady,tower,sword,queen,armor,shield,knight,castle,throne,dungeon,jester,joust,crown,banquet,archer,drawbridge,catapult,tournament,medieval,chivalry,kingdom,coat of arms,nobleman,squire,peasant,tapestry,blacksmith,battlement,horse,banner,lance,royal,minstrel
Shiver Me Timbers|pirates|map,gold,ship,sail,hook,crew,deck,plank,parrot,anchor,captain,treasure,eye patch,cutlass,buccaneer,treasure chest,skull,island,cannon,compass,doubloon,blackbeard,jolly roger,buried,mutiny,sailor,spyglass,pirate,matey,bandanna,loot,peg leg,shipwreck,first mate,swashbuckler,ahoy
Giddy Up, Gorgeous|the old West|hat,rope,mule,boots,spurs,ranch,lasso,cowboy,saddle,saloon,sheriff,outlaw,cowgirl,bandana,stagecoach,tumbleweed,gold rush,horseshoe,chuck wagon,wagon train,cattle,rodeo,stampede,corral,bronco,frontier,pioneer,homestead,prairie,cactus,badge,campfire,cattle drive,general store,desperado,blacksmith
Circus of Sass|circus and carnival|clown,tent,lion,ride,hoop,cage,juggle,stilts,ticket,acrobat,balloon,popcorn,trapeze,elephant,ringmaster,tightrope,cotton candy,ferris wheel,roller coaster,merry go round,unicycle,cannon,magician,strongman,fire eater,big top,midway,prize,games,peanuts,bumper cars,juggler,parade,carousel,trampoline,sideshow
Game On, Loser Buys Lunch|games|chess,bingo,cards,dice,tag,pawn,jacks,darts,marbles,checkers,dominoes,hopscotch,solitaire,backgammon,hide and seek,jigsaw puzzle,word search,crossword,trivia,poker,rummy,hearts,charades,leapfrog,uno,scrabble,cribbage,tic tac toe,hangman,board game,turn,winner,tug of war,bowling,puzzle,scavenger hunt
Toy Story Time|toys|ball,doll,yoyo,kite,top,blocks,train,puppet,puzzle,wagon,marbles,slinky,robot,teddy bear,dollhouse,building blocks,rocking horse,jump rope,stuffed animal,race car,coloring book,bubbles,drum,playhouse,toy box,tricycle,pinwheel,rattle,jack in the box,whistle,crayons,trampoline,action figure,tea set,modeling clay,hula hoop
Crib Notes|babies|bib,crib,nap,doll,cry,bottle,diaper,rattle,cradle,giggle,blanket,stroller,pacifier,lullaby,high chair,rocking chair,nursery,bathtub,crawling,cuddle,teething,bedtime,newborn,car seat,booties,toddler,peekaboo,burp,coo,twins,baby food,babysitter,teddy bear,nursery rhyme,onesie,first steps
Family Reunion Survival|family|mom,dad,son,aunt,uncle,baby,niece,sister,mother,father,cousin,nephew,brother,grandma,grandpa,daughter,husband,parents,children,relatives,grandmother,grandfather,family tree,stepsister,ancestors,twins,wife,reunion,sibling,generation,grandchild,great aunt,home,love,in laws,godmother
Feelings, Nothing More Than|feelings|joy,sad,mad,glad,calm,love,hope,proud,happy,angry,brave,lonely,excited,worried,nervous,grateful,cheerful,surprised,frustrated,confident,embarrassed,disappointed,jealous,curious,thankful,peaceful,content,shy,sassy,silly,bored,scared,compassion,delighted,tender,enthusiastic
You Got This, Gorgeous|kind words|kind,smile,hope,hug,trust,honest,share,loyal,gentle,caring,helpful,thank you,patience,courage,generous,friendly,wonderful,thoughtful,encourage,compliment,forgiveness,beautiful,respect,welcome,talented,amazing,bright,faith,please,sincere,strong,believe,inspire,brilliant,cherish,kindness
Nerdy and Proud|computers|file,disk,mouse,email,icon,code,screen,laptop,folder,program,keyboard,printer,internet,password,software,hardware,download,website,screen reader,programmer,database,bluetooth,wireless,speakers,tablet,cursor,backup,upload,server,memory,browser,voice command,shortcut,desktop,linux,headset
Ring Ring, Who Is It|phones and talking|call,text,ring,dial,chat,voice,cell,phone,hello,emoji,goodbye,message,voicemail,telephone,ringtone,contacts,speaker,operator,long distance,conversation,answering machine,speakerphone,caller,charger,busy,signal,headset,gossip,switchboard,area code,party line,listen,earpiece,wrong number,hang up,phone book
Cha Ching|money and shopping|cash,coin,dime,bank,sale,cost,penny,nickel,dollar,store,wallet,price,quarter,receipt,bargain,coupon,cashier,budget,shopping cart,checkout,piggy bank,credit card,savings,interest,customer,purchase,discount,grocery,account,payment,market,change,clearance,gift card,invest,paycheck
Time Flies, Keep Up|time and the calendar|day,hour,week,year,noon,date,clock,month,minute,second,monday,friday,sunday,tuesday,thursday,saturday,wednesday,calendar,midnight,tomorrow,yesterday,afternoon,weekend,holiday,schedule,alarm clock,anniversary,century,decade,morning,evening,today,hourglass,birthday,leap year,wristwatch
Saved by the Bell, and Grace|the Bible|ark,noah,eve,adam,ruth,moses,david,jesus,mary,psalm,faith,grace,prayer,gospel,heaven,miracle,disciple,jerusalem,bethlehem,genesis,exodus,proverbs,revelation,commandments,shepherd,prophet,abraham,samson,goliath,solomon,angel,apostle,parable,good samaritan,lions den,promised land
Amen, Sister|church|hymn,pew,choir,bible,cross,bell,altar,organ,pastor,prayer,sermon,steeple,baptism,worship,offering,communion,fellowship,congregation,sunday school,hallelujah,preacher,singing,gospel,wedding,potluck,hymnal,blessing,pulpit,faith,amen,scripture,usher,ministry,stained glass,testimony,praise
Past Your Bedtime, Precious|bedtime|bed,nap,moon,yawn,dark,sleep,dream,snore,pillow,blanket,pajamas,bedtime,mattress,slippers,lullaby,night light,teddy bear,alarm clock,nightgown,midnight,toothbrush,sleepwalk,bedspread,quilt,stars,snooze,prayers,drowsy,sleepyhead,tuck in,story,bubble bath,counting sheep,tired,quiet,comforter
Listen Up, Buttercup|sounds|hum,bang,buzz,hiss,pop,ring,clap,roar,crash,click,splash,whisper,thunder,whistle,crackle,rattle,squeak,rumble,laughter,applause,footsteps,chime,sizzle,gurgle,jingle,screech,echo,snap,thump,murmur,rustle,clatter,explosion,doorbell,knock,chirping
Feel This|how things feel|soft,hard,warm,cold,wet,dry,rough,smooth,sharp,fuzzy,silky,bumpy,sticky,prickly,slippery,squishy,velvet,leather,feathery,sandpaper,scratchy,crunchy,spongy,texture,tickle,braille,fluffy,gritty,woolly,slimy,tender,hot,corduroy,steamy,lumpy,flannel
Hook, Line and Sassy|fishing|rod,net,reel,hook,bait,worm,lake,boat,cast,bass,trout,lure,line,perch,catfish,salmon,sinker,bobber,river,dock,waders,tackle box,bluegill,walleye,minnow,fishing pole,riverbank,cooler,nibble,patience,sunrise,license,ice fishing,big catch,worm bucket,tall tale
`.trim().split("\n").map(function (line) { var p = line.split("|"); return { title: p[0], topic: p[1], words: p[2].split(",") }; });
function themeList(text) { return text.trim().split("\n").map(function (line) { var p = line.split("|"); return { title: p[0], topic: p[0], words: p[1].split(",") }; }); }
var MORE_THEMES = { easy: themeList(`
Baby animals|calf,lamb,foal,chick,kitten,puppy,cub,piglet
Noises animals make|moo,oink,quack,meow,woof,neigh,roar,hoot
In the chicken coop|hen,egg,nest,roost,straw,feed,rooster,perch
In the pigpen|mud,snout,oink,trough,slop,pink,curly
Cow talk|moo,milk,udder,graze,cud,bell,pasture,barn
Goats being goats|horn,beard,bleat,climb,chew,butt,hoof
Sheep and their sweaters|wool,ewe,ram,flock,shear,fleece,bleat
The horse's house|hay,stall,oats,saddle,rein,mane,hoof
Ducks on the pond|bill,quack,swim,web,dive,bread,waddle
The dog's toy box|ball,bone,rope,stick,sock,squeak,chew
Walking the dog|leash,park,sniff,tree,treat,wag,path
What the cat knocked over|cup,vase,lamp,plant,pen,glass,book
The goldfish bowl|fish,water,gravel,flakes,bubble,plant,castle
The hamster's day|wheel,seed,tunnel,cage,nap,cheeks,nibble
The bunny hutch|hop,ears,carrot,clover,burrow,fluffy,tail
Parrot chatter|talk,perch,seed,squawk,beak,feather,cage,mimic
Turtle time|shell,slow,pond,crawl,log,hide,snap
Frog songs|croak,leap,lily,pond,toad,bog,green
Busy bees|hive,honey,sting,buzz,queen,wax,pollen
The ant picnic|crumb,line,hill,tunnel,march,sugar,carry
Spider's sewing|web,silk,spin,trap,eight,fly,corner
Butterfly garden|wing,bloom,petal,nectar,flit,cocoon,sip
The worm's world|dirt,wiggle,rain,tunnel,bait,leaf,garden
Owls at night|hoot,mouse,moon,dark,tree,wing,eyes
Bears in winter|den,sleep,fur,cub,snow,cave,snore
Foxes on the run|den,tail,sly,red,hunt,brush,kit
Squirrel's savings|acorn,nut,tree,tail,bury,climb,branch
Mouse in the house|cheese,hole,squeak,tail,crumb,wall,trap
Wolves and the moon|howl,pack,fang,night,hunt,den,pup
Deer in the meadow|fawn,doe,buck,antler,grass,leap,tail
Whale watching|boat,spout,tail,wave,blow,splash,deep
Crabs on the beach|claw,pinch,sand,shell,tide,scurry,rock
The shark's smile|fin,teeth,bite,swim,gill,jaw,reef
Penguins on ice|waddle,ice,egg,fish,slide,snow,huddle
Monkey business|swing,banana,vine,tail,climb,tease,grin
An elephant never forgets|trunk,tusk,ears,herd,peanut,gray,big
The lion's pride|mane,roar,cub,paw,hunt,king,grass
Giraffe's point of view|neck,tall,leaf,spot,tongue,tree,hoof
Camels in the desert|hump,sand,sun,oasis,spit,rider,dune
Snakes alive|hiss,scale,coil,slide,fang,shed,rattle
Pond pals|frog,duck,newt,fish,snail,turtle,swan
Backyard birds|robin,wren,finch,crow,dove,jay,lark
Birdhouse for rent|nest,egg,perch,twig,hole,roof,chirp
Things with wings|bat,bird,moth,plane,angel,fairy,bee
Things with stripes|zebra,tiger,skunk,bee,flag,tie,candy
Things that crawl|baby,ant,bug,crab,snail,spider,beetle
Big things|whale,ship,barn,moon,ocean,giant,castle
Tiny things|ant,seed,crumb,dot,pin,flea,speck
Round things|ball,coin,wheel,globe,plate,moon,button
Square things|box,tile,dice,stamp,window,napkin,toast
Long things|snake,rope,road,river,train,hose,scarf
Flat things|rug,plate,map,paper,table,coin,floor
Soft things|pillow,cotton,fur,cloud,velvet,lamb,tissue
Hard things|rock,brick,steel,bone,nail,shell,tile
Sharp things|knife,needle,thorn,pin,razor,saw,tack
Hot things|stove,sun,fire,lava,soup,iron,coffee
Cold things|ice,snow,frost,sleet,freezer,winter,north
Wet things|rain,towel,sponge,ocean,puddle,tears,dew
Slippery things|ice,soap,eel,banana,oil,mud,fish
Loud things|drum,siren,horn,thunder,alarm,shout,train
Quiet things|mouse,snow,nap,cloud,whisper,owl,candle
Shiny things|gold,star,mirror,coin,jewel,silver,chrome
Heavy things|anvil,brick,truck,safe,piano,lead,rock
Things that smell good|rose,bread,soap,coffee,pine,mint,candle
Red things|rose,cherry,brick,ruby,stop,heart,apple
Yellow things|lemon,sun,corn,taxi,butter,daisy,chick
Green things|grass,frog,lime,pea,leaf,pickle,clover
Blue things|sky,jeans,ocean,jay,ink,berry,denim
Orange things|carrot,pumpkin,fox,cone,peach,basket,tiger
White things|snow,milk,salt,cotton,paper,rice,ghost
Black things|coal,tire,night,crow,ink,olive,tar
Brown things|mud,bark,cocoa,toast,penny,bear,acorn
Pink things|pig,rose,ham,gum,shrimp,tutu,tongue
Purple things|grape,plum,lilac,violet,iris,beet,fig
Prize in the cereal box|ring,magnet,tattoo,spoon,puzzle,badge,decal,secret
Simple shapes|circle,square,oval,cube,cone,star,heart
Counting up|one,two,three,four,five,seven,eight
Counting higher|ten,eleven,twelve,twenty,thirty,forty,fifty
Coins and cash|penny,nickel,dime,dollar,bill,cent,change
Telling time|clock,hour,minute,noon,watch,hand,tick
Spring is here|rain,bud,bloom,robin,mud,nest,green
Summer fun|sun,pool,beach,camp,swim,picnic,tan
Fall leaves|rake,pile,red,gold,crisp,acorn,tree
Winter woes|snow,ice,coat,scarf,shovel,sled,cold
Rainy day gear|boots,hat,hood,coat,puddle,drip,poncho
Windy day|kite,breeze,gust,leaf,blow,chime,sail
Building a snowman|carrot,hat,scarf,coal,stick,roll,snow
Sun, moon and stars|sun,moon,star,comet,orbit,sky,glow
The little garden|seed,hoe,rake,plant,soil,water,weed
Pretty flowers|rose,daisy,tulip,lily,iris,pansy,poppy
Parts of a flower|petal,stem,root,leaf,seed,pollen,bud
Parts of a tree|trunk,bark,branch,root,leaf,twig,sap
Common trees|oak,pine,maple,elm,birch,cedar,willow
At the seashore|sand,wave,shell,crab,gull,tide,pail
Building a sandcastle|pail,shovel,moat,tower,flag,sand,wall
By the river|bank,fish,raft,rock,flow,reeds,bridge
Up the mountain|peak,climb,rock,trail,snow,goat,cliff
Deep in the cave|bat,dark,drip,torch,rock,echo,tunnel
Desert days|sand,cactus,camel,sun,dune,lizard,hot
In the jungle|vine,monkey,parrot,snake,river,tiger,fern
On the prairie|grass,bison,wind,wagon,hawk,sky,plains
The swamp|frog,moss,mud,gator,heron,log,reeds
Dirt, rocks and sand|clay,mud,gravel,stone,pebble,dust,soil
Your face|nose,eye,chin,cheek,lip,brow,mouth
Your hand|thumb,finger,palm,nail,wrist,ring,fist
Your feet|toe,heel,arch,ankle,sole,sock,shoe
Arms and legs|elbow,knee,shin,wrist,thigh,ankle,calf
Inside you|heart,lung,bone,brain,liver,blood,nerve
Hair today|curl,braid,bangs,bun,comb,brush,bow
The five senses|see,hear,smell,taste,touch,feel,sense
Happy feelings|glad,joy,merry,proud,jolly,calm,love
Grumpy feelings|mad,sad,cross,upset,bored,tired,huffy
Words that mean small|tiny,wee,mini,petite,little,teeny,short
Words that mean big|huge,giant,large,vast,jumbo,grand,mega
Words that mean fast|quick,rapid,swift,speedy,hasty,zippy,brisk
Words that mean nice|kind,sweet,good,gentle,polite,warm,lovely
Words that mean smart|clever,bright,wise,sharp,witty,brainy,quick
Ways to say yes|yep,sure,okay,fine,agreed,indeed,yeah
Ways to say hello|howdy,hey,aloha,hola,greet,wave,ciao
Ways to walk|stroll,march,strut,hike,limp,tiptoe,skip
Ways to talk|chat,mumble,yell,gossip,speak,blurt,shout
Ways to laugh|giggle,cackle,snort,howl,grin,hoot,titter
Ways to eat|munch,gobble,nibble,chew,slurp,gulp,bite
Ways to cook|bake,fry,boil,roast,grill,steam,stew
Ways to cut|slice,chop,trim,snip,carve,dice,saw
Ways to clean|wash,wipe,sweep,mop,dust,scrub,rinse
Ways to hold on|grip,grab,clutch,hug,cling,clasp,pinch
Ways to look|stare,peek,glance,gaze,peer,wink,squint
Ways to jump|leap,hop,bounce,vault,spring,skip,pounce
Ways to travel|car,bus,train,plane,ship,bike,wagon
Ways to sleep|nap,doze,snooze,rest,dream,snore,slumber
Family tree|mom,dad,aunt,uncle,niece,nephew,cousin
Grandma's house|hug,quilt,cookie,tea,rocker,photo,pie
Grandpa's garage|tools,truck,radio,saw,nail,paint,wrench
The new baby|crib,diaper,bottle,rattle,bib,coo,cradle
In the nursery rhymes|jack,jill,pail,muffet,horner,peep,bopeep
Playing house|doll,tea,broom,stove,apron,dish,bed
In the toy chest|doll,blocks,top,truck,ball,puzzle,robot
Teddy bear tea|bear,cup,cake,honey,bow,hug,spoon
On the playground|swing,slide,seesaw,ladder,rope,ball,bench
Jump rope rhymes|rope,skip,turn,count,rhyme,trip,double
Hide and seek|hide,seek,count,peek,found,closet,ready
Blowing bubbles|soap,wand,pop,float,blow,shiny,round
Flying a kite|string,tail,wind,run,sky,tangle,soar
Marbles|glass,ring,shoot,cat eye,roll,bag,thumb
Yo-yo tricks|string,loop,spin,sleep,cradle,snap,wrist
Crayon colors|red,blue,green,yellow,purple,brown,black
Arts and crafts|glue,paint,paper,yarn,tape,bead,glitter
Finger painting|smear,mess,smock,swirl,print,easel,color
Origami|fold,paper,crane,crease,swan,boat,flip
Clay time|roll,pinch,coil,mold,kiln,bowl,squish
In the backpack|book,pencil,lunch,folder,eraser,snack,ruler
On the teacher's desk|apple,bell,pen,stapler,globe,chalk,grades
The school bus|driver,seat,yellow,stop,bump,window,route
Recess|tag,swing,run,kick,slide,bell,jump
Spelling bee|letter,word,spell,stage,judge,prize,vowel
Easy math|add,minus,sum,plus,equal,count,total
The lunch box|apple,chips,juice,cookie,napkin,thermos,grapes
On the bookshelf|novel,atlas,bible,comic,diary,poems,cover
Parts of a book|page,cover,spine,title,index,author,plot
Reading braille|dot,cell,touch,finger,page,slate,stylus
Writing a letter|dear,stamp,paper,pen,sign,mail,love
In the mailbox|letter,bill,card,flag,stamp,parcel,slot
In the kitchen drawer|fork,spoon,knife,whisk,ladle,peeler,tongs
Pots and pans|skillet,wok,pot,lid,kettle,handle,boil
Setting the table|plate,fork,cup,napkin,bowl,spoon,salt
Washing dishes|suds,sponge,rinse,sink,dry,rack,scrub
In the refrigerator|milk,eggs,butter,cheese,jelly,ham,juice
In the pantry|flour,rice,beans,pasta,oats,sugar,cans
On the spice rack|salt,pepper,sage,thyme,clove,nutmeg,curry
On a sandwich|ham,cheese,turkey,mayo,tomato,bread,pickle
Peanut butter and jelly|peanut,jelly,bread,grape,spread,crust,knife
On a hot dog|bun,relish,chili,onion,kraut,cheese,ketchup
On the pizza|cheese,sauce,onion,olive,crust,bacon,basil
Taco night|shell,beef,salsa,cheese,beans,lime,onion
Soup's on|broth,noodle,bowl,ladle,tomato,bean,steam
Salad bowl|greens,radish,onion,olive,tomato,crouton,bacon
Pass the potatoes|mash,fry,bake,peel,chip,gravy,spud
Corn every way|cob,pop,chip,husk,bread,flakes,kernel
Grilled cheese lunch|butter,bread,skillet,flip,melt,soup,crisp
Bread basket|roll,rye,bagel,pita,wheat,naan,loaf
Eggs your way|fried,boiled,poach,omelet,yolk,shell,crack
The pancake stack|syrup,flip,butter,batter,stack,griddle,berry
Apple picking|ladder,basket,tree,core,cider,stem,red
Lemonade stand|lemon,sugar,ice,cup,sign,pitcher,thirst
A cup of tea|kettle,steep,honey,lemon,mug,mint,saucer
Morning coffee|bean,mug,cream,brew,sugar,roast,filter
Ice cream cone|scoop,cone,melt,drip,lick,fudge,cherry
Birthday cake|candle,wish,icing,slice,layer,plate,blow
Baking cookies|dough,oven,flour,sugar,sheet,spoon,bake
Candy jar|mint,taffy,fudge,gum,toffee,jelly,drops
Popcorn night|butter,salt,pop,bowl,movie,kernel,crunch
Nuts to you|pecan,walnut,almond,cashew,peanut,acorn,filbert
Berry good|straw,blue,black,rasp,goose,cran,elder
Sour stuff|lemon,lime,pickle,vinegar,yogurt,kraut,cherry
Things with seeds|melon,apple,grape,tomato,pepper,orange,squash
Things you peel|banana,orange,potato,onion,egg,shrimp,carrot
Living room|sofa,lamp,rug,chair,table,shelf,clock
Bedroom|bed,pillow,lamp,quilt,closet,sheet,mirror
Bathroom|tub,sink,towel,soap,mirror,comb,faucet
Bath time|duck,bubble,soap,splash,towel,suds,warm
Brushing your teeth|paste,brush,floss,rinse,spit,minty,molar
In the closet|shirt,coat,shoes,hanger,dress,belt,hat
Laundry day|wash,dry,fold,soap,hamper,iron,basket
Sock drawer|toe,heel,pair,stripe,hole,wool,ankle
In the sewing box|thread,needle,button,pin,zipper,ribbon,hook
Knitting|yarn,needle,purl,stitch,scarf,skein,cast
Up in the attic|trunk,dust,web,photo,box,hat,lamp
Down in the basement|stairs,damp,pipe,box,dark,drain,furnace
Front porch|swing,step,rocker,mat,rail,door,breeze
Backyard|grass,fence,tree,grill,swing,hose,shed
In the toolbox|hammer,saw,nail,pliers,wrench,screw,level
Parts of a house|roof,wall,door,floor,window,stairs,attic
Doors and locks|key,knob,hinge,latch,bolt,lock,chain
Lights on|lamp,bulb,switch,candle,torch,glow,lantern
Time for bed|yawn,story,pillow,prayer,pajama,dream,kiss
Chores|dust,mop,sweep,rake,dishes,trash,laundry
What to wear|shirt,pants,socks,dress,skirt,coat,tie
On your head|hat,cap,crown,hood,wig,helmet,scarf
On your feet|shoe,boot,sandal,sock,skate,clog,slipper
Jewelry box|ring,chain,watch,pin,pearl,locket,bangle
Parts of a shirt|collar,cuff,button,sleeve,pocket,hem,seam
Clothes on the line|sheet,pin,breeze,rope,shirt,basket,towel
Winter clothes|scarf,mitten,coat,boots,hat,parka,muff
Swim day|suit,towel,goggle,dive,float,splash,lane
In Grandma's purse|mint,tissue,comb,wallet,keys,pen,coupon
Makeup bag|blush,powder,liner,gloss,brush,lash,mirror
Beauty shop|curl,perm,trim,wash,dye,dryer,nails
Barber shop|shave,clip,razor,chair,comb,pole,trim
Parts of a car|tire,wheel,hood,trunk,engine,brake,horn
Going for a drive|map,road,gas,radio,turn,seat,window
At the gas station|pump,fuel,tire,oil,snack,hose,wiper
On the road signs|stop,yield,exit,slow,merge,curve,school
Riding a bike|pedal,chain,helmet,bell,wheel,seat,spoke
All aboard the train|track,whistle,engine,ticket,coal,tunnel,cars
At the airport|plane,gate,bag,ticket,pilot,runway,wing
Boats and ships|canoe,raft,ferry,yacht,kayak,barge,tug
On the sailboat|mast,sail,deck,rope,anchor,wind,keel
Trucks at work|dump,tow,mail,fire,crane,mixer,plow
Big yellow diggers|scoop,dirt,bucket,dig,arm,tracks,hole
On the farm|barn,silo,plow,field,hay,tractor,corn
Farm chores|milk,feed,plow,hoe,gather,plant,mend
Scarecrow|straw,hat,crow,field,pole,shirt,corn
Down at the barn|loft,hay,stall,rope,tack,bridle,door
At the market|cart,bread,milk,fruit,cash,list,aisle
Shopping list|eggs,bread,soap,rice,milk,tuna,butter
At the bakery|bread,roll,cake,pie,donut,muffin,tart
At the bank|cash,check,teller,vault,loan,coin,saving
At the post office|stamp,parcel,mail,letter,clerk,scale,weigh
At the library|book,shelf,quiet,card,read,desk,return
At the doctor|nurse,shot,chart,cough,scale,pulse,gown
At the dentist|tooth,drill,chair,floss,gum,filling,crown
At the vet|paw,shot,collar,pill,leash,scale,fur
At the fire station|hose,truck,ladder,pole,siren,boots,helmet
At the movies|ticket,screen,popcorn,seat,dark,aisle,actor
At the museum|bones,mummy,statue,guide,tour,armor,vase
At the circus|clown,tent,ring,lion,juggle,acrobat,stilts
At the fair|ride,prize,ticket,pony,pie,booth,tent
Clown college|nose,wig,pie,honk,shoes,juggle,funny
Magic show|wand,hat,rabbit,card,trick,cape,vanish
Puppet show|string,stage,sock,hand,voice,curtain,felt
Dance class|tap,ballet,twirl,tutu,jazz,step,bow
Little band|drum,horn,flute,bell,fiddle,banjo,piano
Singing in the choir|alto,tenor,bass,hymn,robe,solo,note
Parts of a guitar|neck,fret,string,peg,body,bridge,strap
At the piano|key,pedal,bench,note,chord,scale,tune
Shake, rattle and ring|bell,maraca,rattle,gong,chime,cymbal,drum
Lullaby|hush,sleep,rock,moon,star,cradle,softly
Campfire songs|sing,guitar,smoke,round,clap,hum,verse
Sunday school|bible,hymn,pray,verse,teach,psalm,amen
Noah's ark|boat,rain,dove,flood,pair,olive,rainbow
The first Christmas|manger,star,mary,joseph,sheep,angel,inn
David and Goliath|sling,stone,giant,harp,sheep,brave,king
Names in the Bible|ruth,adam,eve,moses,esther,peter,noah
Short books of the Bible|mark,john,luke,acts,ruth,hosea,amos
In church|pew,choir,altar,bell,prayer,hymn,cross
Angels|wings,halo,harp,robe,glow,heaven,guard
Opening presents|bow,ribbon,paper,box,tag,tear,thanks
On the Christmas tree|star,light,angel,bulb,tinsel,candy,garland
Santa's sleigh|elf,sack,toys,bells,deer,sled,chimney
Stockings by the fire|candy,coal,orange,toy,hook,nuts,mantel
Easter basket|egg,bunny,candy,grass,chick,ribbon,dye
Valentine card|heart,rose,love,cupid,candy,kiss,arrow
Trick or treat|candy,mask,ghost,witch,bat,door,spooky
Haunted house|ghost,creak,web,bat,scream,stairs,dark
Carving a pumpkin|seed,knife,scoop,grin,candle,orange,stem
Lucky shamrock|green,luck,clover,gold,leaf,irish,charm
New Year's Eve|ball,toast,horn,midnight,kiss,clock,cheer
Birthday party|cake,gift,candle,game,guest,card,clown
Wedding day|bride,groom,ring,cake,veil,dance,vows
Tea party|scone,cup,sugar,saucer,pinky,cake,cream
Picnic basket|bread,cheese,ants,fruit,jug,plate,salad
Slumber party|pillow,movie,snack,giggle,pizza,nails,secret
Pillow fight|feather,swing,laugh,duck,whack,bed,truce
Telling jokes|pun,laugh,riddle,gag,funny,punch,groan
Keeping a secret|hush,diary,lock,promise,code,key,tell
Saying sorry|hug,tears,mend,truth,regret,pardon,kind
Good manners|please,thanks,share,smile,wait,excuse,listen
Best friends|share,trust,laugh,play,care,loyal,talk
Feeling better|soup,rest,tea,hug,smile,walk,laugh
The first aid kit|gauze,tape,salve,pill,swab,splint,gloves
Ouch|cut,bruise,burn,scrape,bump,sting,sprain
On the phone|call,ring,dial,text,hello,voice,tone
Using the computer|mouse,screen,type,click,file,email,save
On the keyboard|tab,shift,space,enter,escape,arrow,home
Video games|level,score,jump,quest,boss,coin,lives
On the radio|song,news,dial,static,talk,volume,tune
Watching television|remote,show,couch,rerun,cable,news,comedy
Taking pictures|camera,smile,flash,frame,pose,album,lens
Board games|dice,card,token,spin,turn,rules,winner
Card games|deck,ace,king,deal,heart,spade,joker
Checkers|red,black,king,jump,board,crown,move
Playing chess|pawn,rook,king,queen,bishop,knight,check
Dominoes|tile,dot,blank,double,match,train,draw
Bowling night|pin,ball,lane,strike,spare,gutter,shoes
Playing baseball|bat,glove,base,pitch,catch,homer,umpire
Playing football|pass,punt,tackle,goal,helmet,kick,down
Playing basketball|hoop,dunk,pass,court,foul,guard,rebound
Playing soccer|kick,goal,net,pass,cleats,keeper,corner
Playing tennis|net,serve,racket,court,lob,match,volley
Playing golf|tee,club,green,putt,par,hole,caddie
Ice skating|blade,rink,spin,glide,lace,fall,hockey
Roller skating|wheel,rink,knee,lace,roll,skate,music
Skiing|slope,lift,pole,snow,goggle,boots,jump
Gone swimming|pool,dive,float,stroke,kick,splash,lap
Gone fishing with Grandpa|worm,hook,pole,bobber,lake,nap,bucket
Camping out|tent,fire,bug,stars,cot,lantern,hike
Roasting marshmallows|stick,fire,smores,ash,melt,toasty,burnt
Hiking boots on|trail,map,pack,boots,water,hill,snack
In the treehouse|ladder,rope,plank,club,leaf,secret,nail
Cowboys|rope,hat,horse,boots,cattle,ranch,spurs
Cowgirls|boots,fringe,rodeo,lasso,pony,brave,hat
In the old saloon|piano,cards,sheriff,stool,bottle,swing,door
Knights in armor|sword,shield,lance,horse,castle,helmet,joust
In the castle|king,moat,tower,throne,gate,wall,jester
Princess problems|crown,gown,frog,pea,castle,dragon,prince
Dragon's lair|fire,gold,cave,scale,wing,egg,tail
Three little pigs|straw,stick,brick,wolf,huff,puff,chimney
Goldilocks|bear,chair,bed,porridge,hot,cold,spoon,three
Red Riding Hood|wolf,basket,hood,path,woods,granny,teeth
Jack and the beanstalk|giant,cow,harp,goose,climb,golden,beans
Mermaid lagoon|tail,comb,pearl,shell,song,fin,coral
Pirate ship|gold,map,parrot,plank,hook,patch,flag
Buried treasure|chest,map,gold,dig,jewel,island,shovel
On the desert island|palm,raft,sand,coconut,shark,signal,hut
Robots|metal,beep,gear,bolt,wire,arm,chip
Blast off|rocket,moon,count,fuel,orbit,suit,launch
Little green aliens|ship,beam,planet,green,laser,star,saucer
Dinosaurs|bones,roar,egg,claw,fossil,horn,tail
Living in a cave|fire,club,fur,bone,hunt,paint,stone
In the igloo|ice,snow,block,fur,dome,cold,tunnel
Superheroes|cape,mask,fly,save,hero,villain,power
Detective work|clue,case,alibi,motive,suspect,print,crook
Spies|code,secret,agent,bug,spy,mask,gadget
Silly words|goofy,wacky,zany,loopy,kooky,daffy,nutty
Words that sound like noise|bang,pop,fizz,boom,crash,splat,buzz
Kitchen noises|sizzle,drip,clank,hiss,ding,bubble,crunch
City noises|honk,siren,screech,rumble,shout,beep,drill
Morning noises|alarm,birds,yawn,shower,kettle,rooster,groan
Words with double O|moon,spoon,boot,goose,roof,noodle,broom
Words with double E|tree,sheep,wheel,queen,cheese,street,green
Words that start with Q|queen,quilt,quack,quiet,quiz,quick,quarter
Words that start with K|kite,king,kitten,kettle,key,koala,kick
Words that start with J|jam,jelly,jump,jacket,juice,jungle,joke
Words that rhyme with cat|hat,bat,mat,rat,flat,chat,splat
Words that rhyme with cake|bake,lake,rake,snake,flake,shake,make
Words that rhyme with light|night,kite,bite,fright,white,right,bright
Questions, questions|who,what,where,when,why,how,which
Short names for girls|amy,emma,lucy,anna,grace,ella,ruby
Short names for boys|jack,ben,luke,sam,henry,leo,max
Famous dogs of story|lassie,toto,snoopy,pluto,benji,nana,spot
Names for a horse|blaze,star,ranger,misty,duke,daisy,rusty
Names for a cat|socks,tiger,smokey,ginger,boots,felix,fluffy
Big cities with short names|paris,rome,london,tokyo,miami,dallas,cairo
Foods from Italy|pasta,pizza,pesto,gelato,ravioli,penne,basil
Foods from Mexico|taco,salsa,tamale,corn,mole,elote,churro
Foods from Asia|rice,sushi,tofu,ramen,curry,miso,wonton
Down South cooking|grits,okra,ham,gravy,greens,pecan,catfish
Things in a desk|pen,clip,tape,stamp,ruler,paper,eraser
Things made of wood|table,chair,door,barrel,bat,pencil,fence
Things made of glass|window,bottle,jar,mirror,marble,lens,vase
Things made of paper|book,map,bag,money,kite,cup,ticket
Building with blocks|tower,stack,bridge,wall,castle,crash,corner
Things with keys|piano,door,laptop,safe,map,car,pirate
Things with strings|harp,guitar,kite,puppet,violin,tennis,yoyo
Things you open|door,jar,book,gift,can,window,letter
Things you break|egg,rules,glass,news,record,bread,ice
Things you plug in|lamp,fan,toaster,radio,phone,heater,iron
Things you ride|horse,bus,bike,wave,camel,sled,pony
Things you can fly|kite,plane,flag,drone,jet,glider,rocket
Things you collect|stamp,coin,doll,shell,rock,card,button
Things you lose|keys,glove,sock,weight,tooth,temper,phone
Things you find at yard sales|lamp,books,toys,dishes,frame,vase,chair
Things you do in the morning|wake,wash,dress,eat,brush,pray,yawn
Things that melt|ice,butter,snow,wax,cheese,candy,frost
Things that grow|plant,hair,child,tree,nail,puppy,weeds
Things that glow|ember,lamp,moon,firefly,neon,star,candle
Things that burn|wood,coal,candle,paper,toast,match,oil
Things that float|cork,boat,bubble,duck,raft,leaf,balloon
Things that sink|rock,anchor,stone,coin,brick,nail,wreck
`), medium: themeList(`
Working on a ranch|cattle,corral,brand,saddle,lasso,fence,pasture,stable,wrangler,cowhand
At the rodeo|bronco,barrel,lasso,chute,clown,arena,buckle,calf,spurs,champion
Horse colors|palomino,chestnut,sorrel,pinto,roan,dapple,black,gray,buckskin,cream
Horse breeds|mustang,arabian,morgan,shetland,friesian,paint,percheron,clydesdale,appaloosa,andalusian
Things a groom carries|brush,bucket,hoof pick,halter,bridle,blanket,sponge,comb,towel,polish
Big cats|lion,tiger,leopard,cheetah,jaguar,cougar,panther,ocelot,lynx,caracal
Small dogs|poodle,beagle,corgi,pekinese,maltese,terrier,papillon,shih tzu,pomeranian,spaniel
Hardworking dogs|herding,guide,rescue,sled,hunting,police,therapy,farm,guard,hearing
Cat words|whisker,purring,pounce,kitten,tabby,siamese,persian,calico,catnip,scratch
Animals of Australia|kangaroo,koala,wombat,platypus,dingo,wallaby,bandicoot,echidna,possum,cockatoo
Animals of Africa|elephant,giraffe,zebra,hyena,gazelle,warthog,rhino,baboon,lion,ostrich
Animals of the Arctic|walrus,caribou,narwhal,seal,puffin,arctic fox,polar bear,lemming,musk ox,beluga
Animals of the rainforest|toucan,sloth,jaguar,macaw,tapir,tree frog,monkey,anaconda,piranha,iguana
Animals with pouches or quills|hedgehog,porcupine,opossum,kangaroo,koala,wombat,echidna,wallaby,numbat,quokka
Animals of the night|raccoon,skunk,coyote,badger,firefly,hedgehog,opossum,moth,bobcat,nighthawk
Animals that dig|badger,gopher,mole,rabbit,groundhog,prairie,armadillo,aardvark,meerkat,chipmunk
Animals that swim|beaver,otter,dolphin,penguin,turtle,muskrat,manatee,walrus,seal,hippo
Reptiles|iguana,gecko,python,cobra,tortoise,lizard,skink,chameleon,viper,monitor
Fish in the lake|trout,perch,walleye,catfish,bluegill,crappie,salmon,pickerel,sturgeon,minnow
Fish in the sea|halibut,flounder,mackerel,herring,snapper,grouper,anchovy,marlin,tuna,sardine
Life in a tide pool|starfish,mussel,barnacle,urchin,anemone,limpet,seaweed,sponge,hermit,snail
Whales and their cousins|humpback,beluga,narwhal,orca,porpoise,dolphin,minke,bowhead,blue whale,pilot
Birds of prey|falcon,eagle,osprey,kestrel,buzzard,vulture,condor,harrier,hawk,screech
Songbirds|sparrow,warbler,cardinal,finch,bluebird,oriole,thrush,waxwing,chickadee,nuthatch,tanager,starling
Water birds|heron,pelican,stork,crane,flamingo,egret,loon,mallard,cormorant,swan
Animal groups|herd,flock,swarm,school,pride,litter,colony,gaggle,pack,covey
Animal homes|burrow,kennel,stable,beehive,lodge,nest,aquarium,coop,cocoon,barn
Animal dads|rooster,stallion,gander,drake,bull,stag,buck,tomcat,boar,gobbler
Creepy crawlies|centipede,beetle,earwig,scorpion,tick,termite,spider,roach,silverfish,maggot
Insects that fly|hornet,mosquito,ladybug,cicada,firefly,housefly,wasp,damsel,locust,honeybee
Life of a butterfly|hatch,larva,cocoon,antenna,wings,pupa,molt,nectar,milkweed,monarch
Inside a beehive|worker,drone,queen,pollen,honey,nectar,comb,swarm,hexagon,brood
Garden tools|trowel,shovel,rake,pruner,hose,shears,mower,spade,clippers,sprinkler
Spring flowers|daffodil,tulip,crocus,hyacinth,violet,primrose,iris,pansy,bluebell,lilac
Summer flowers|sunflower,marigold,zinnia,petunia,dahlia,begonia,geranium,hibiscus,daylily,cosmos
Wildflowers|clover,thistle,poppy,lupine,buttercup,aster,chicory,bluebell,foxglove,larkspur
House plants|cactus,fern,english ivy,spider,aloe vera,pothos,orchid,jade,rubber,begonia
Cooking herbs|basil,oregano,parsley,thyme,rosemary,cilantro,dill,mint,sage,tarragon,chives
Forest trees|hemlock,spruce,maple,birch,hickory,cedar,poplar,willow,aspen,beech
Trees with fruit or nuts|apple,pecan,walnut,orange,cherry,peach,almond,plum,olive,lemon
On the forest floor|mushroom,moss,acorn,pinecone,fern,twigs,beetle,log,leaves,chipmunk
Kinds of weather|sunny,cloudy,windy,foggy,stormy,rainy,humid,chilly,breezy,freezing
A big storm|thunder,lightning,hail,wind,siren,radar,shelter,flood,downpour,warning
Snow day|shovel,sledding,igloo,icicle,mittens,cocoa,snowball,blizzard,drift,plow
Winter sports|hockey,skiing,luge,curling,skating,bobsled,biathlon,slalom,sledding,moguls
At the beach|umbrella,lifeguard,towel,seashell,surfer,sunblock,sandal,seagull,cooler,waves
Camping gear|lantern,tent,compass,canteen,matches,hammock,cooler,sleeping,bug spray,flashlight
National parks|zion,glacier,acadia,yosemite,redwood,arches,denali,olympic,badlands,biscayne
Shapes of the land|island,canyon,valley,glacier,prairie,volcano,plateau,desert,lagoon,delta
Kinds of rocks|granite,marble,slate,quartz,basalt,pumice,obsidian,shale,flint,gneiss
Precious stones|diamond,emerald,sapphire,ruby,topaz,garnet,amethyst,opal,pearl,peridot
Metals|silver,gold,copper,iron,aluminum,nickel,zinc,platinum,lead,titanium
The planets|mercury,venus,earth,mars,jupiter,saturn,uranus,neptune,pluto,orbit
Night sky|meteor,comet,galaxy,nebula,eclipse,planet,dipper,stars,crescent,polaris
Star pictures|orion,pegasus,gemini,taurus,scorpius,cassiopeia,cygnus,draco,virgo,aquarius
Going to the moon|astronaut,apollo,rocket,crater,lander,capsule,helmet,orbit,gravity,footstep
Science lab|beaker,goggles,magnet,microbe,funnel,formula,battery,test tube,scale,burner
Simple machines|lever,pulley,wedge,screw,wheel,seesaw,axle,gear,ramp,crank
Under the microscope|cell,amoeba,bacteria,slide,lens,tissue,virus,fungus,pollen,plankton
Bones of the body|skull,spine,ribs,femur,pelvis,kneecap,clavicle,sternum,tibia,humerus
Inside the body|stomach,kidney,liver,heart,lungs,bladder,pancreas,brain,spleen,intestine
Parts of the eye|pupil,cornea,retina,eyelid,iris,lashes,lens,tear duct,sclera,socket
Parts of the ear|eardrum,cochlea,lobe,canal,hammer,anvil,stirrup,nerve,balance,hearing
Muscles at work|biceps,triceps,deltoid,hamstring,calf,glutes,quads,stretch,flex,tendon
Your skin|freckle,wrinkle,dimple,pores,mole,sweat,goosebump,sunburn,blister,rash
Catching a cold|sneeze,tissue,cough,fever,sniffle,chills,soup,lozenge,sore,stuffy
Taking care of yourself|exercise,sleep,water,stretch,vitamin,checkup,walking,laughter,relax,hygiene
In the medicine cabinet|aspirin,bandage,ointment,cotton,tweezers,floss,lotion,razor,antacid,eye drops
In the hospital|surgeon,nurse,patient,stretcher,monitor,scrubs,bandage,visitor,ward,elevator
Feelings with long names|jealous,excited,nervous,grateful,lonely,hopeful,confused,cheerful,worried,content
Brave words|courage,valiant,daring,bold,heroic,gallant,plucky,fearless,gutsy,strong
Words for pretty|gorgeous,lovely,stunning,radiant,elegant,charming,cute,dazzling,graceful,handsome
Words for funny|comical,silly,hilarious,amusing,witty,absurd,humorous,goofy,playful,jolly
Words for loud|blaring,booming,noisy,roaring,piercing,thundering,deafening,rowdy,clanging,shrill
Words for old|ancient,antique,vintage,elderly,classic,historic,aged,worn,rusty,obsolete
Words for happy|joyful,cheerful,merry,elated,gleeful,thrilled,sunny,pleased,blissful,content
Words for cold|freezing,frigid,chilly,frosty,bitter,arctic,brisk,nippy,polar,frozen
Words for tired|exhausted,sleepy,drowsy,weary,drained,beat,worn out,pooped,fatigued,listless
Words for delicious|tasty,yummy,savory,heavenly,juicy,flavor,luscious,delight,divine,zesty
Words for trouble|mischief,ruckus,pickle,jam,scrape,bother,nuisance,fiasco,mess,commotion
Sassy words|attitude,sparkle,bold,diva,fierce,fabulous,strut,cheeky,spunky,moxie
Southern sayings|yonder,reckon,fixing,howdy,holler,y'all,britches,sugar,hankering,supper
Words from a love letter|darling,forever,heart,devotion,beloved,adore,kisses,cherish,yours,treasure
Words of thanks|grateful,blessed,thankful,obliged,generous,kindness,touched,gift,humble,indebted
Kinds of hats|fedora,bonnet,beret,sombrero,derby,beanie,turban,visor,top hat,cowboy
Kinds of shoes|sneaker,sandal,loafer,slipper,moccasin,high heel,boots,clogs,oxford,stiletto
Kinds of coats|parka,raincoat,cape,jacket,blazer,poncho,trench,overcoat,cloak,tuxedo
Kinds of fabric|cotton,velvet,flannel,corduroy,denim,satin,chiffon,linen,polyester,silk
Patterns on cloth|stripes,paisley,plaid,polka dot,floral,checkers,argyle,gingham,zigzag,camo
Jewelry counter|necklace,bracelet,earring,brooch,anklet,pendant,locket,cufflink,diamond,tiara
Beauty salon day|manicure,pedicure,facial,highlights,shampoo,curlers,hair spray,polish,massage,updo
In the perfume shop|lavender,jasmine,vanilla,rose,musk,amber,citrus,sandalwood,spray,bottle
Dressed for church|necktie,gloves,bonnet,dress,suit,pearls,purse,hankie,polished,stocking
The quilting bee|patch,stitch,thread,pattern,thimble,fabric,needle,batting,scissors,border
Sewing a dress|pattern,bobbin,zipper,hemline,pins,ruffle,measure,lining,seam,button
Crochet corner|hook,doily,afghan,yarn,chain,granny,stitch,loop,blanket,tassel
Scrapbooking|photo,sticker,glue,ribbon,memory,border,caption,album,scissors,stencil
Painting a picture|canvas,easel,brush,palette,acrylic,portrait,sketch,frame,pigment,varnish
Woodworking shop|chisel,lathe,sandpaper,clamp,plank,sawdust,hammer,varnish,dowel,workbench
Pottery wheel|glaze,kiln,clay,vase,spinning,mold,ceramic,pitcher,firing,sculpt
Collecting things|stamps,coins,dolls,marbles,postcard,figurine,thimbles,teacups,comics,seashell
On the workbench|pliers,wrench,hammer,vise,socket,drill,level,toolbox,screws,washer
Fixing a leak|plumber,faucet,washer,wrench,pipe,bucket,sealant,valve,drain,plunger
Painting the house|roller,ladder,primer,brush,drop cloth,bucket,masking,trim,color,siding
Building a house|cement,lumber,brick,roofing,drywall,plaster,girder,nails,framing,shingle
Rooms of a house|kitchen,bedroom,parlor,den,pantry,nursery,basement,hallway,library,laundry
Living room furniture|recliner,sofa,ottoman,bookcase,lamp,armchair,end table,loveseat,cabinet,rocker
In the bedroom drawer|pajamas,socks,slip,t-shirt,hankies,long johns,stocking,sachet,camisole,robe
Kitchen helpers|blender,toaster,mixer,oven,microwave,crockpot,grinder,juicer,griddle,kettle
Kitchen tools|spatula,ladle,whisk,colander,grater,peeler,strainer,tongs,rolling pin,cleaver
Words in a recipe|simmer,knead,whisk,saute,drizzle,preheat,garnish,marinate,boil,fold
Baking day|flour,oven,yeast,batter,cinnamon,muffin,vanilla,dough,mixer,apron
Kinds of bread|biscuit,cornbread,sourdough,bagel,baguette,rye loaf,ciabatta,tortilla,brioche,focaccia
Kinds of pie|pumpkin,pecan,apple,cherry,coconut,rhubarb,key lime,custard,chess,peach
Kinds of cake|angel,pound,carrot,sponge,chocolate,velvet,coffee,bundt,wedding,cupcake
Kinds of cookie|oatmeal,ginger,sugar,macaroon,shortbread,snicker,molasses,fortune,wafer,biscotti
Kinds of cheese|cheddar,swiss,gouda,parmesan,ricotta,feta,brie,colby,provolone,havarti
Kinds of pasta|macaroni,linguine,ravioli,penne,lasagna,ziti,orzo,rigatoni,fusilli,noodle
Kinds of soup|chowder,gumbo,bisque,chili,lentil,minestrone,tomato,barley,onion,wonton
Kinds of candy|licorice,caramel,gumdrop,lollipop,nougat,taffy,jawbreaker,truffle,fudge,brittle
Kinds of apple|granny,gala,fuji,mcintosh,honeycrisp,braeburn,jonathan,pink lady,cortland,winesap
Kinds of pepper|cayenne,jalapeno,habanero,bell,banana,serrano,poblano,chipotle,paprika,ghost
Kinds of beans|pinto,kidney,lima,navy,garbanzo,soybean,black,fava,string,lentil
Kinds of potato|russet,mashed,baked,french fry,scalloped,hash,tater,sweet,yukon,wedge
Ice cream flavors|vanilla,chocolate,pistachio,caramel,coffee,mint chip,pecan,fudge,rocky,cherry
Milkshake bar|straw,malt,syrup,cherry,blender,whipped,vanilla,sprinkle,frosty,counter
Coffee shop|espresso,latte,mocha,barista,cream,muffin,decaf,foam,roast,cinnamon
Tea shop|chamomile,earl gray,green,jasmine,oolong,teapot,infuser,honey,peppermint,herbal
Cold drinks|lemonade,soda,iced tea,root beer,smoothie,cola,punch,ginger,cider,water
Breakfast at the diner|pancake,sausage,omelet,waffle,bacon,biscuit,hash,coffee,grits,syrup
Lunch at the diner|burger,fries,milkshake,sandwich,pickle,ketchup,onion,counter,waitress,special
Steak house|sirloin,ribeye,baked,medium,grill,rare,salad,butter,tenderloin,roll
Fish fry|catfish,tartar,hush puppy,coleslaw,lemon,batter,skillet,cornmeal,shrimp,napkin
Backyard barbecue|ribs,brisket,charcoal,sauce,coleslaw,grill,tongs,smoke,chicken,sausage
Crawfish boil|corn,potato,cajun,spice,sausage,garlic,newspaper,lemon,butter,bayou
Chili cookoff|beans,beef,pepper,cumin,onion,judge,ribbon,garlic,tomato,spicy
Church potluck|casserole,deviled,gelatin,ham loaf,pie table,rolls,green beans,macaroni,blessing,dish
Thanksgiving dinner|turkey,stuffing,gravy,cranberry,pumpkin,potatoes,rolls,thankful,family,leftover
Christmas dinner|ham,goose,eggnog,pudding,candles,chestnut,cookies,gravy,stuffing,carolers,fruitcake
Ordering Chinese food|noodle,egg roll,wonton,rice,sesame,fortune,chopsticks,dumpling,soy sauce,ginger
Ordering Mexican food|burrito,taco,enchilada,salsa,nachos,tamale,tortilla,quesadilla,cilantro,guacamole
Ordering Italian food|lasagna,pizza,gnocchi,calamari,risotto,antipasto,tiramisu,gelato,meatball,pesto
Ordering Indian food|curry,samosa,naan,chutney,masala,basmati,tandoori,lentil,cardamom,paneer
Ordering Greek food|gyro,baklava,feta,olive,souvlaki,hummus,moussaka,pita,tzatziki,lamb
Sushi bar|tuna,salmon,wasabi,seaweed,tempura,ginger,rice,cucumber,roll,chopsticks
Farm stand|tomato,squash,peaches,honey,melon,pickles,eggs,zucchini,cabbage,radish
At the supermarket|cashier,coupon,basket,aisle,checkout,produce,freezer,receipt,shopper,scale
At the car wash|bucket,sponge,soap suds,hose,vacuum,wax job,brushes,towel,bubbles,dryer,chrome
At the mall|escalator,fountain,shopping,boutique,mannequin,food,bargain,parking,kiosk,clearance
At the shoe store|laces,clerk,bootie,sandal,size,boxes,mirror,insole,heels,leather
At the hardware store|paint,hammer,plywood,bolts,ladder,screws,caulk,hinges,sander,lumber
At the flower shop|bouquet,corsage,ribbon,vase,roses,wreath,florist,greenery,lilies,orchid
At the pet store|hamster,goldfish,kitten,puppy,parakeet,aquarium,kibble,leash,gerbil,birdcage
At the bookstore|novel,mystery,magazine,cookbook,shelf,romance,poetry,cashier,author,bookmark
At the laundromat|quarters,dryer,washer,detergent,lint trap,folding,basket,magazine,bleach,hangers,softener
At the antique shop|clock,teacup,rocker,trunk,victrola,quilt,silver,doily,mirror,lantern
At the thrift store|bargain,dishes,sweater,records,toaster,frames,jeans,donate,hanger,treasure
At the county fair|carousel,corn dog,lemonade,ribbon,livestock,midway,funnel cake,tractor,prizes,quilts
At the carnival|ferris,balloon,popcorn,darts,goldfish,carousel,cotton,tickets,juggler,barker
Under the big top|trapeze,elephant,ringmaster,acrobat,tightrope,clowns,popcorn,cannon,unicycle,sawdust
At the amusement park|coaster,log ride,bumper,tickets,teacups,arcade,fountain,souvenir,pretzel,waiting
At the zoo gate|ticket,monkeys,zookeeper,stroller,exhibit,feeding,snacks,map board,aviary,petting
At the aquarium|jellyfish,shark,penguin,tunnel,seahorse,stingray,coral,diver,octopus,otter
At the airport counter|luggage,passport,boarding,ticket,security,customs,layover,carry on,terminal,delay
On the airplane|cockpit,pilot,seatbelt,window,peanuts,aisle,pillow,turbulence,landing,attendant
At the hotel|lobby,elevator,bellhop,pillow,suite,balcony,room key,checkout,breakfast,towels
On a cruise|deck chair,captain,buffet,cabin,anchor,lifeboat,island,gangway,porthole,shuffle
On the subway|platform,turnstile,tunnel,token,crowded,escalator,station,express,transfer,conductor
Road trip|highway,motel,snacks,playlist,detour,postcard,billboard,sunglasses,suitcase,gas pump
Packing a suitcase|pajamas,toothbrush,sweater,camera,socks,medicine,sandals,raincoat,charger,swimsuit
Parts of a train|caboose,engine,boxcar,dining,sleeper,coupling,whistle,piston,smokestack,tender
Parts of an airplane|propeller,rudder,fuselage,cockpit,aileron,cabin,wheels,wing flap,tail fin,engine
Parts of a ship|rudder,anchor,galley,starboard,mast,bridge,cabin,porthole,hull,propeller
Parts of a bicycle|handlebar,pedal,spokes,basket,kickstand,gears,saddle,reflector,chain,fender
Under the hood|radiator,battery,spark plug,dipstick,alternator,piston,fan belt,coolant,carburetor,filter
Learning to drive|mirror,parallel,brakes,seatbelt,signal,license,steering,parking,traffic,reverse
Classic cars|mustang,corvette,packard,chevelle,bonneville,bel air,studebaker,cadillac,impala,hudson
Emergency vehicles|ambulance,fire truck,siren,patrol,rescue,helicopter,flashing,ladder,lifeboat,stretcher
Construction site|bulldozer,crane,hard hat,backhoe,cement,scaffold,girder,excavator,jackhammer,foreman
Jobs that help people|nurse,teacher,fireman,dentist,doctor,counselor,pharmacist,caregiver,paramedic,minister
Jobs with tools|plumber,carpenter,mechanic,welder,mason,roofer,locksmith,cobbler,painter,surveyor
Jobs at a newspaper|editor,reporter,columnist,cartoonist,printer,publisher,critic,carrier,researcher,typesetter
Jobs outdoors|farmer,logger,ranger,gardener,lifeguard,fisherman,shepherd,miner,sailor,beekeeper
Jobs from long ago|blacksmith,cooper,milkman,chandler,town crier,weaver,tinker,miller,scribe,wainwright
Jobs on stage|actor,dancer,director,musician,singer,magician,stagehand,comedian,prompter,juggler
At the office|stapler,copier,cubicle,printer,meeting,keyboard,folder,calendar,paper clip,briefcase
In the courtroom|judge,lawyer,witness,verdict,gavel,evidence,jury box,bailiff,objection,defendant
Running for office|campaign,debate,ballot,speech,candidate,poster,button,slogan,election,rally
At City Hall|mayor,council,permit,clerk,ordinance,budget,meeting,license,hearing,records
The newsroom|headline,deadline,reporter,camera,anchor,weather,breaking,interview,microphone,scoop
At the television studio|camera,director,makeup,script,spotlight,audience,applause,backdrop,monitor,rehearsal
At the radio station|microphone,disc jockey,dedication,antenna,headphones,broadcast,signal,weather,request,jingle
At the recording studio|microphone,mixer,headphones,vocals,producer,playback,guitar,drummer,track,harmony
Kinds of music|country,gospel,bluegrass,reggae,classical,jazz band,hip hop,blues,ragtime,swing
Kinds of dances|waltz,tango,foxtrot,polka,jitterbug,square,charleston,cha cha,twist,hula
At the square dance|fiddle,promenade,partner,caller,do si do,allemande,petticoat,banjo,boots,corner
Country music night|guitar,fiddle,banjo,heartache,truck,cowboy,yodel,dobro,steel,honky tonk
Gospel sing|choir,hallelujah,clapping,quartet,piano,praise,harmony,tambourine,spirit,amen corner
Sounds of Motown|supremes,temptations,miracles,detroit,stevie,four tops,marvin,groove,harmony,tambourine
Women who sang|patsy,loretta,aretha,ella,dolly,billie,etta,reba,whitney,mahalia
String instruments|violin,cello,guitar,banjo,mandolin,ukulele,viola,harp,fiddle,zither
Brass instruments|trumpet,trombone,tuba,cornet,bugle,french horn,flugelhorn,euphonium,sousaphone,baritone
Woodwind instruments|clarinet,flute,oboe,bassoon,piccolo,saxophone,recorder,panpipes,ocarina,bagpipe
Things in the rhythm section|snare,cymbal,bongos,triangle,tambourine,maracas,cowbell,castanets,timpani,gong
Reading sheet music|treble,measure,quarter,sharp,natural,staff,tempo,half note,whole rest,clef
Marching band|parade,drumline,baton,trumpet,uniform,majorette,cymbals,halftime,tuba,plume
Going to the opera|soprano,tenor,curtain,aria,overture,costume,orchestra,balcony,binoculars,libretto
At the theater|curtain,usher,balcony,program,spotlight,costume,applause,encore,villain,backstage
At the ballet|slippers,pirouette,tutu,swan lake,plie,leotard,arabesque,barre,nutcracker,grace
Old movie stars|bogart,garbo,chaplin,gable,hepburn,cagney,davis,astaire,stewart,lombard
Kinds of movies|comedy,western,horror,mystery,romance,cartoon,musical,drama,thriller,adventure
Saturday cartoons|rabbit,coyote,anvil,popeye,cereal,pajamas,villain,theme song,laughing,chase
Television of the fifties|lassie,antenna,western,variety,gunsmoke,sponsor,dinner tray,dragnet,quiz show,live
Soap opera|betrayal,amnesia,wedding,villain,secret,hospital,twins,romance,scandal,jealousy
Game show night|buzzer,contestant,jackpot,host,prizes,audience,wheel,lightning,bonus,category
Kinds of books|mystery,romance,biography,western,fantasy,history,poetry,cookbook,thriller,memoir
Parts of speech|noun,verb,adjective,modifier,sentence,article,clause,subject,predicate,phrase
Punctuation party|comma,period,colon,hyphen,question,apostrophe,quote,dash,brackets,ellipsis
Writing a story|character,plot,setting,dialogue,conflict,chapter,draft,ending,villain,narrator
Writing a poem|rhyme,stanza,meter,haiku,sonnet,imagery,verse,rhythm,limerick,couplet
Agatha Christie mystery|poison,butler,alibi,inspector,clue,train,weapon,suspect,motive,parlor
Sherlock Holmes|watson,pipe,violin,moriarty,baker,deduction,london,magnifier,client,hound
Nancy Drew style|roadster,flashlight,attic,clue,secret,staircase,diary,mansion,hidden,sleuth
Tom Sawyer's world|fence,whitewash,becky,raft,cave,best friend,marbles,island,aunt polly,treasure
Little House days|prairie,wagon,fiddle,cabin,slate,bonnet,blizzard,homestead,butter,calico
The Wizard of Oz|dorothy,tornado,scarecrow,slippers,toto,emerald,tin man,lion,munchkin,kansas
Alice in Wonderland|rabbit,teapot,hatter,cheshire,queen,croquet,mushroom,dormouse,potion,flamingo
Peter Pan|wendy,pirate,tinker,crocodile,captain,lost boys,neverland,shadow,mermaid,thimble
Robin Hood|archer,forest,sheriff,outlaw,marian,friar tuck,arrow,bandit,nottingham,longbow
King Arthur's court|excalibur,merlin,lancelot,camelot,guinevere,knight,round,quest,grail,dragon
Cinderella's night|slipper,pumpkin,midnight,carriage,stepsister,prince,ballroom,godmother,cinders,mice
Snow White|apple,mirror,dwarfs,huntsman,cottage,queen,poison,prince,sleeping,forest
Rapunzel|tower,braid,witch,ladder,prince,golden,window,garden,lonely,climbing
Hansel and Gretel|crumbs,cookies,witch,forest,oven,candy,cottage,brother,pebbles,cage
Aesop's fables|tortoise,fox,lesson,crow,pitcher,lion,mouse,shepherd,moral,hare
Greek gods|zeus,apollo,athena,hermes,poseidon,artemis,hades,demeter,hera,aphrodite
Roman gods|jupiter,venus,neptune,mars,minerva,vulcan,diana,cupid,janus,bacchus
Creatures of myth|unicorn,centaur,griffin,phoenix,mermaid,dragon,cyclops,minotaur,pegasus,kraken
Tall tales|paul bunyan,babe,pecos bill,john henry,lasso,tornado,hammer,giant,blue ox,cowboy
Creation story|garden,light,darkness,waters,animals,sabbath,heaven,serpent,adam,rested
Moses and the Exodus|pharaoh,plagues,red sea,manna,basket,bush,passover,desert,staff,tablets
Joseph and his coat|brothers,dreams,egypt,pharaoh,famine,jacob,colors,prison,grain,forgive
Ruth and Naomi|gleaning,boaz,bethlehem,loyal,barley,widow,moab,harvest,daughter,kindness
Daniel in the lions' den|prayer,angel,king darius,faithful,babylon,mouths,decree,window,rescue,sealed
Jonah's fish story|nineveh,storm,sailors,swallowed,prayer,three days,vine,repent,ship,obey
Esther the queen|mordecai,banquet,persia,crown,haman,courage,scepter,people,palace,fasting
Women of the Bible|sarah,rebekah,rachel,deborah,hannah,miriam,lydia,martha,naomi,priscilla
The twelve apostles|peter,andrew,james,john,philip,thomas,matthew,simon,judas,thaddeus
Parables of Jesus|sower,lost sheep,prodigal,samaritan,mustard,talents,lamp,wedding,vineyard,pearl
Fruit of the Spirit|love,peace,patience,kindness,goodness,gentleness,faith,meekness,spirit,joyful
Armor of God|helmet,shield,sword,belt,truth,salvation,armor,gospel,faith,stand
Places in the Bible|jericho,bethlehem,nazareth,galilee,babylon,egypt,damascus,jordan,sinai,antioch
Old Testament books|genesis,exodus,psalms,proverbs,isaiah,jeremiah,daniel,judges,numbers,nehemiah
Hymn book|amazing,grace,rugged,cross,refuge,blessed,assurance,savior,glory,river
Easter morning|risen,sunrise,empty tomb,lilies,stone,angel,garden,alleluia,hope,rejoice
Nativity play|shepherd,wise men,innkeeper,donkey,angels,manger,gabriel,halo,swaddling,bethlehem
Christmas carols|silent,drummer,jingle,noel,holly,angels,merry,bells,tannenbaum,manger
Santa's reindeer|dasher,dancer,prancer,vixen,comet,cupid,donner,blitzen,rudolph,antlers
Christmas baking|candy cane,frosting,sugar,cutters,nutmeg,fruitcake,molasses,sprinkles,pecan,peppermint
Hanukkah|menorah,dreidel,candles,latkes,eight,miracle,temple,gelt,blessing,maccabee
Kwanzaa|kinara,unity,candles,harvest,purpose,creativity,mkeka,faith,seven,family
Saint Patrick's Day|shamrock,leprechaun,rainbow,parade,green,irish,corned beef,fiddle,pot of gold,limerick
Mardi Gras|beads,parade,float,king cake,mask,purple,jester,trumpet,feathers,louisiana
Mother's Day|flowers,breakfast,card,hugs,brunch,perfume,chocolate,memories,corsage,love note
Father's Day|necktie,fishing,grill,tools,hammock,golf,wallet,baseball,card,coffee mug
Memorial Day|flags,parade,soldier,wreath,honor,cemetery,bugle,poppy,picnic,remember
Graduation day|diploma,tassel,speech,gown,honors,photos,proud,march,principal,party
First day of school|backpack,teacher,nervous,friends,crayons,schedule,locker,new shoes,lunchbox,homeroom
School subjects|history,science,spelling,algebra,reading,music,geography,biology,art class,grammar
In the school cafeteria|tray,pizza,milk,lunch lady,napkin,applesauce,nuggets,cookie,table,spork
In the gym|bleachers,whistle,dodgeball,sneakers,climbing,locker,mats,coach,push ups,relay
Math class|fraction,decimal,multiply,divide,geometry,equation,percent,angle,graph,algebra
Shapes with corners|triangle,rectangle,pentagon,hexagon,octagon,diamond,pyramid,prism,rhombus,trapezoid
Measuring things|inch,yard,gallon,ounce,pound,pint,teaspoon,meter,liter,furlong
Sleepover camp|canoe,cabin,counselor,bunk bed,campfire,archery,lanyard,homesick,mess hall,whistle
Scouts|badge,campfire,uniform,knots,compass,oath,cookies,troop,canteen,honor
Summer vacation|swimming,popsicle,camping,bicycle,fireflies,sprinkler,porch,cousins,watermelon,sunburn
Playing in the park|frisbee,swings,picnic,squirrel,fountain,bench,jogging,pigeons,sandbox,trail
Backyard games|horseshoes,croquet,badminton,cornhole,tag,hopscotch,sprinkler,kickball,jump rope,frisbee
Party games|charades,musical,pinata,limbo,bingo,twister,hot potato,balloon,donkey,scavenger
Word games|crossword,hangman,riddle,anagram,puzzle,scramble,acrostic,clue,letters,rhyme
Bingo hall|dauber,caller,winner,number,free space,jackpot,card,lucky,snacks,diagonal
Poker night|bluff,ante,full house,flush,straight,chips,dealer,wager,fold,joker
At the pool table|cue stick,chalk,rack,pocket,stripes,solids,scratch,corner,break,eight ball
Bowling league|strike,spare,gutter,turkey,frame,pins,rental,trophy,team shirt,score
Baseball stadium|dugout,pitcher,outfield,umpire,home run,bleachers,hot dog,mascot,shortstop,bullpen
Football Friday|touchdown,tackle,huddle,cheers,quarter,fumble,bleachers,kickoff,referee,marching
Basketball court|rebound,dribble,free throw,hoop,layup,backboard,whistle,dunk,jump shot,bench
Hockey night|puck,goalie,penalty,slapshot,power play,face off,skates,helmet,zamboni,period
At the golf course|fairway,caddie,putter,bunker,birdie,driver,flag,sand trap,handicap,clubhouse
Gymnastics meet|vault,cartwheel,balance,tumbling,leotard,chalk,handstand,rings,somersault,landing
Track meet|hurdle,javelin,relay,sprint,baton,long jump,discus,finish,marathon,pole vault
At the swim meet|freestyle,butterfly,goggles,lane,diving,backstroke,relay,swim cap,whistle,medal
Boxing ring|gloves,knockout,corner,referee,bell,jab,footwork,champion,rounds,towel
Wrestling match|pinned,headlock,mask,referee,tag team,champion,body slam,ropes,villain,corner
Cheer squad|pompom,pyramid,megaphone,cartwheel,spirit,jump,routine,uniform,chant,captain
Working out|treadmill,dumbbell,squat,sweat,push up,stretch,aerobics,plank,jogging,water
Yoga mat|breathing,balance,stretch,cobra,downward,mountain,lotus,relax,bridge,warrior
Gone hunting for berries|bramble,bucket,thorns,stained,jam jar,ripe,blueberry,picking,cobbler,mulberry
Vegetable garden|trellis,tomato,zucchini,weeding,compost,cucumber,mulch,rows,rabbits,harvest
Harvest time|pumpkin,combine,scarecrow,corn maze,apples,wheat,hayride,silo,gourds,bounty
Dairy farm|holstein,milking,pasture,cream,jersey,butter,pail,tractor,heifer,cheese
Parts of a horse|withers,mane,muzzle,fetlock,hooves,flank,tail,hock,forelock,nostril
Riding gear|saddle,stirrup,bridle,helmet,reins,girth,chaps,blanket,spurs,halter
Ways horses move|gallop,canter,trot,walking,prance,lope,rearing,pacing,jumping,sidestep
States that start with a vowel|alabama,alaska,arizona,arkansas,idaho,illinois,indiana,iowa,ohio,oklahoma,oregon,utah
Southern states|georgia,alabama,tennessee,florida,louisiana,kentucky,arkansas,virginia,texas,carolina
Western states|montana,wyoming,nevada,utah,idaho,colorado,oregon,california,arizona,washington
Nicknames for states|sunshine,lone star,peach,garden,golden,hoosier,buckeye,volunteer,beaver,pelican
Capital cities|denver,boston,atlanta,austin,phoenix,lansing,topeka,juneau,helena,columbus
Rivers of America|ohio,missouri,hudson,colorado,potomac,arkansas,columbia,tennessee,platte,delaware
Mountains of America|rainier,whitney,rushmore,denali,ozarks,cascades,rockies,hood,shasta,smokies
Countries of Europe|france,spain,germany,italy,poland,sweden,norway,portugal,ireland,greece,austria
Countries of Africa|kenya,egypt,nigeria,ghana,morocco,ethiopia,uganda,senegal,tanzania,zimbabwe
Countries of Asia|china,japan,india,thailand,vietnam,nepal,malaysia,cambodia,mongolia,pakistan
Countries of South America|brazil,peru,chile,bolivia,colombia,ecuador,uruguay,venezuela,argentina,paraguay
Islands|hawaii,jamaica,cuba,iceland,bermuda,tahiti,fiji,madagascar,sicily,barbados
Visiting Hawaii|volcano,ukulele,pineapple,hula,surfing,luau,hibiscus,aloha,coconut,lanai
Visiting Alaska|glacier,moose,salmon,igloo,sled dog,denali,aurora,bald eagle,kayak,tundra
Visiting New York|subway,broadway,bagel,taxicab,skyline,liberty,harlem,brooklyn,pretzel,museum
Visiting New Orleans|beignet,streetcar,jazz band,bayou,gumbo,mardi gras,praline,bourbon,balcony,trumpet
Visiting Texas|armadillo,bluebonnet,longhorn,alamo,brisket,ranch,oil well,cowboy,pecan,rodeo
Visiting London|big ben,thames,tea time,palace,umbrella,abbey,tower,bridge,crumpet,telephone
Visiting Paris|eiffel,louvre,croissant,river seine,cafe,baguette,notre dame,beret,montmartre,perfume
Visiting Ireland|shamrock,castle,leprechaun,dublin,fiddle,sheep,emerald,blarney,cliffs,limerick
Visiting Mexico|sombrero,mariachi,pinata,cancun,aztec,tortilla,pyramid,plaza,cactus,guitar
Visiting Japan|kimono,sushi,cherry,bullet,samurai,tokyo,origami,temple,lantern,sumo
Visiting Egypt|pyramid,sphinx,pharaoh,nile river,mummy,camel,cairo,papyrus,temple,scarab
Visiting Italy|gondola,colosseum,venice,florence,vatican,gelato,pisa,opera,vineyard,rome
Visiting Scotland|bagpipe,tartan,kilt,castle,loch ness,haggis,highland,thistle,edinburgh,plaid
Visiting India|taj mahal,elephant,sari,curry,monsoon,tiger,ganges,bollywood,henna,spices
The first settlers|mayflower,colony,harvest,cabin,plymouth,musket,pilgrims,winter,compact,corn
The American Revolution|minuteman,tea party,musket,lantern,redcoats,liberty,yorktown,treaty,patriot,drummer
Founding the country|franklin,jefferson,congress,signers,quill pen,liberty,freedom,adams,hamilton,madison
Presidents|lincoln,washington,jefferson,roosevelt,kennedy,truman,adams,jackson,grant,carter,reagan
The White House|oval office,rose garden,president,first lady,portrait,lawn,press room,butler,china,kitchen
The Oregon Trail|wagon,oxen,river,prairie,settler,cholera,campfire,buffalo,trading,pioneer
Gold rush days|nugget,pickaxe,prospector,claim,sluice,canyon,panning,saloon,fortune,mining
The Pony Express|rider,mailbag,saddle,station,gallop,missouri,desert,sacramento,telegraph,mustang
Outlaws and sheriffs|badge,stagecoach,bandit,deputy,wanted,reward,jail cell,posse,holster,hideout
Civil War days|union,gettysburg,cannon,bugle,uniform,blockade,soldier,nurse,freedom,lincoln
The Underground Railroad|tubman,lantern,freedom,conductor,station,canada,quilt,courage,north star,hiding
Ellis Island|immigrant,steamship,inspector,liberty,luggage,doctor,harbor,passport,hopeful,family
The roaring twenties|flapper,jazz band,radio,speakeasy,bobbed hair,charleston,pearls,gangster,model t,silent
The Great Depression|breadline,dust bowl,banks,hobo,new deal,radio,soup,migrant,garden,savings
World War Two at home|rationing,victory,war bonds,rosie,factory,letters,blackout,radio,scrap,gardens
The fifties|jukebox,poodle,sock hop,hula hoop,drive in,ponytail,diner,elvis,soda shop,bobby socks
The sixties|beatles,miniskirt,peace sign,space race,woodstock,tie dye,motown,go go boots,lava lamp,hippie
The seventies|disco ball,pet rock,platforms,bell bottom,eight track,roller rink,mood ring,shag rug,polyester,afro
The eighties|cassette,leg warmer,arcade,big hair,walkman,neon,mall,break dance,video,rubik cube
The nineties|pager,grunge,dial up,beanie baby,flannel,rollerblade,scrunchie,tamagotchi,macarena,sitcom
Martin Luther King Junior|dream,march,atlanta,preacher,peaceful,equality,justice,speech,freedom,montgomery
Helen Keller|braille,water pump,sullivan,college,alabama,author,lecture,finger,courage,touch
Louis Braille|paris,raised dots,stylus,organist,france,teacher,cells,reading,awl,soldier
Tools for blind people|white cane,braille,slate,guide dog,magnifier,stylus,talking,bump dots,reader,abacus
A guide dog's day|harness,curbs,treats,traffic,loyal,stairs,forward,labrador,training,brushing
Sign language|fingers,alphabet,gesture,hands,deaf,signing,motion,interpret,express,spelling
Inventions|telephone,light bulb,radio,airplane,printing,zipper,velcro,camera,steam,telescope
Kinds of energy|solar,wind,nuclear,gasoline,steam,battery,coal,electric,water,muscle
Things that need batteries|flashlight,remote,camera,smoke alarm,hearing aid,watch,toy robot,radio,doorbell,mouse
Parts of a computer|keyboard,monitor,speaker,printer,hard drive,memory,processor,webcam,cable,router
On the internet|password,website,download,browser,search,email,streaming,podcast,blog,wireless
On a smartphone|charger,ringtone,text,camera,contacts,calendar,settings,voicemail,weather,selfie
Money words|budget,savings,interest,deposit,receipt,allowance,invest,wallet,payment,debt
At tax time|refund,income,receipts,deduction,forms,deadline,signature,dependent,audit,calculator
Buying a house|mortgage,realtor,closing,offer,inspector,deed,backyard,contract,kitchen,neighbor
Moving day|boxes,truck,tape,bubble wrap,forwarding,unpack,furniture,dolly,fragile,new key
Spring cleaning|windows,curtains,closet,vacuum,polish,cobwebs,scrubbing,garage,donate,carpet
Things in the junk drawer|batteries,rubber band,coupon,scissors,string,marker,old keys,matches,tape,screws
Things that come in pairs|scissors,earrings,twins,mittens,pants,glasses,socks,skates,dice,chopsticks
Things that come in dozens|eggs,donuts,roses,months,inches,bagels,rolls,cupcakes,oysters,jurors
Things you can fold|napkin,laundry,map,paper,umbrella,chair,blanket,towel,wallet,letter
Things you can stack|pancakes,blocks,chairs,firewood,plates,books,boxes,coins,cups,bricks
Things you can whistle for|taxi,dog,tune,referee,teapot,train,kettle,bird,coach,wind
Things you can lose at the beach|sunglasses,towel,flip flop,sandwich,key ring,bucket,watch,track,sunhat,frisbee
Things that go up and down|elevator,seesaw,yoyo,curtain,escalator,ladder,prices,zipper,tides,window
Things under the sea but not fish|submarine,shipwreck,anchor,treasure,coral,cable,diver,volcano,sponge,kelp
Things on a wall|calendar,mirror,clock,painting,wallpaper,switch,shelf,photo,outlet,thermostat
Things on a boat dock|fishing,cleat,gull,bait shop,bucket,rope,ladder,canoe,plank,barnacle
Things that make you sneeze|pepper,pollen,dust,ragweed,feathers,cat fur,perfume,cold,sunlight,mold
Things that make you smile|puppies,sunshine,babies,compliment,rainbow,chocolate,music,friends,jokes,hugs
Things that make you wait|traffic,doctor,elevator,red light,water,long line,download,christmas,bakery,airport
Things grandchildren say|cookies,story,again,please,grandma,why not,watch me,one more,hungry,love you
Things you hear in the South|porch swing,cicada,bless,banjo,rocking,hymn,screen door,thunder,bullfrog,hound
Things that are better homemade|lasagna,biscuits,quilt,jam,chicken,cookies,gravy,birthday,noodles,bread
Things old as the hills|fossil,turtle,canyon,pyramid,redwood,glacier,mammoth,ocean,dinosaur,granite
Jobs for a magician's rabbit|hopping,vanish,hiding,top hat,carrots,sniffing,wiggling,surprise,stage,nap time
Excuses, excuses|homework,traffic,headache,forgot,alarm,dog ate it,sick,flat tire,too busy,weather
Ghost story|lantern,midnight,mansion,creaking,shadow,whisper,graveyard,candle,chains,footsteps
Time travel|machine,future,past,portal,paradox,century,dinosaur,clock,history,yesterday
Kings and queens|scepter,coronation,throne,palace,crown,royal,duchess,jewels,carriage,knight
Mother Goose|humpty,bo peep,jack horner,miss muffet,old king,boy blue,spider,candlestick,contrary,pumpkin
Kinds of toys|yoyo,doll,kite,puzzle,slinky,top,train,teddy bear,blocks,puppet,wagon,marbles
Words with double letters|balloon,coffee,giraffe,pepper,mirror,rabbit,bubble,kettle,hammer,butterfly
Words with silent letters|knight,island,ghost,thumb,wrist,castle,honest,gnome,autumn,doubt
Words borrowed from French|ballet,bouquet,cafe,chef,garage,menu,souvenir,boutique,omelet,cuisine
Words borrowed from Spanish|patio,mosquito,rodeo,tornado,canyon,vanilla,plaza,ranch,bronco,siesta
Compound words|sunflower,rainbow,cupcake,football,snowman,bathtub,goldfish,popcorn,toothbrush,moonlight
Words that start with W|waffle,whisper,winter,wizard,window,walrus,whistle,wagon,welcome,wonder
Words that sound fancy|elegant,chandelier,exquisite,gourmet,velvet,majestic,splendid,opulent,regal,refined
`), challenging: themeList(`
Backstage at the opera|soprano,conductor,costume,orchestra,rehearsal,libretto,dressing room,spotlight,velvet curtain,understudy,wardrobe,greasepaint,intermission,trapdoor
Famous composers|beethoven,mozart,vivaldi,tchaikovsky,chopin,brahms,schubert,gershwin,debussy,handel,stravinsky,mendelssohn,copland,puccini
Famous painters|rembrandt,picasso,michelangelo,van gogh,matisse,vermeer,leonardo,raphael,kahlo,warhol,cassatt,renoir,cezanne,o'keeffe
Famous inventors|edison,franklin,daguerre,wright,gutenberg,goodyear,carver,marconi,morse,whitney,daimler,nobel prize,archimedes,westinghouse
Famous scientists|einstein,newton,galileo,darwin,pasteur,copernicus,marie curie,faraday,kepler,hawking,mendel,goodall,hippocrates,fleming
Famous explorers|magellan,columbus,marco polo,shackleton,amundsen,livingstone,champlain,cortez,balboa,hudson,sacagawea,lewis,clark,vespucci
Women who made history|cleopatra,joan of arc,earhart,pankhurst,nightingale,rosa parks,sojourner,stanton,tubman,anthony,sally ride,sacagawea,barton,keller
African American heroes|douglass,tubman,rosa parks,robinson,marshall,bethune,carver,hughes,armstrong,shirley,malcolm,obama,mandela,booker
Native American nations|cherokee,navajo,lakota,choctaw,seminole,apache,iroquois,comanche,shoshone,blackfeet,chickasaw,cheyenne,mohawk,seneca
Writers everyone knows|shakespeare,dickens,hemingway,mark twain,austen,tolstoy,steinbeck,faulkner,angelou,alcott,bronte,melville,hawthorne,fitzgerald
Characters from Dickens|scrooge,copperfield,tiny tim,pickwick,havisham,cratchit,nickleby,fagin,marley,dodger,little nell,micawber,estella,oliver
Shakespeare's people|hamlet,juliet,othello,macbeth,ophelia,falstaff,king lear,cordelia,prospero,portia,lysander,desdemona,miranda,benvolio
Words from Shakespeare's time|wherefore,prithee,forsooth,methinks,knave,hither,betwixt,yonder,verily,farewell,dagger,jester,tankard,sonnet
Novels to curl up with|jane eyre,frankenstein,dracula,ivanhoe,persuasion,moby dick,kidnapped,middlemarch,little women,heidi,rebecca,great gatsby,treasure,swiss family
Inside an old bookshop|cobwebs,leather,first edition,ladder,bookworm,parchment,lamplight,armchair,spectacles,manuscript,whispers,sleeping cat,dusty,cataloging
A night at the museum|sarcophagus,tapestry,dinosaur,sculpture,portrait,gallery,pottery,artifact,curator,exhibit,admission,mosaic,armor,chandelier
Ancient Egypt|pharaoh,pyramid,sphinx,hieroglyph,papyrus,mummies,obelisk,cleopatra,chariot,anubis,scarab,canopic jar,dynasty,rosetta
Ancient Greece|parthenon,philosopher,olympics,democracy,marathon,socrates,sparta,temple,amphora,sculpture,theater,acropolis,trojan,alphabet
Ancient Rome|gladiator,colosseum,aqueduct,emperor,chariot,centurion,senate,toga party,caesar,catacombs,legion,pompeii,latin,forum
The Middle Ages|cathedral,monastery,crusade,peasant,feudal,knighthood,plague,guild hall,minstrel,drawbridge,tournament,alchemist,parchment,heraldry
Life in a castle|drawbridge,dungeon,banquet,tapestry,turret,portcullis,battlement,minstrel,armory,catapult,chambermaid,goblet,stables,blacksmith
The Vikings|longship,valhalla,thor hammer,shield,runestone,plunder,berserker,norway,explorer,odin raven,leif erikson,saga teller,greenland,warrior
The Renaissance|florence,medici,sculpture,perspective,madrigal,patron,leonardo,invention,sistine,humanism,telescope,merchant,venice,masterpiece
The Industrial Revolution|factory,steam engine,locomotive,loom weaver,textile,coal mine,telegraph,invention,smokestack,assembly,child labor,railroad,cotton gin,sewing
The space race|astronaut,sputnik,mercury,apollo,countdown,splashdown,satellite,armstrong,gagarin,lunar rover,simulator,houston,weightless,capsule
Women's right to vote|suffrage,ballot,amendment,seneca falls,picket,parade,stanton,equality,convention,petition,banner,ratified,white dress,hunger
The Civil Rights movement|boycott,freedom ride,march,equality,segregation,montgomery,lunch counter,nonviolent,courage,justice,selma bridge,protest,lawsuit,voting
Inside the Constitution|amendment,preamble,congress,senate,president,judicial,liberty,ratify,article,citizen,justice,tranquility,welfare,posterity
At the Supreme Court|justice,opinion,dissent,appeal,chambers,argument,precedent,petition,attorney,marshal,majority,constitution,hearing,lifetime
Detective fiction|fingerprint,alibi,red herring,sleuth,evidence,magnifier,suspect,footprint,inspector,poisoned,locked room,confession,blackmail,stakeout
Solving a jewel theft|diamond,burglar,getaway,safecracker,necklace,alarm,security,insurance,detective,forgery,mansion,chauffeur,witness,pawnshop
A haunted mansion|apparition,cobwebs,candelabra,creaking,poltergeist,staircase,graveyard,lightning,organ music,portrait,secret door,shadows,whispers,spirits
Gothic romance|governess,moonlight,manor house,secrets,locket,thunder,candlelight,heiress,cliffside,stranger,diary page,portrait,carriage,midnight
Regency romance|duchess,ballroom,bonnet,carriage,courtship,scandal,proposal,viscount,corset,chaperone,waltzing,elopement,dance card,gentleman
Planning a wedding|invitation,bridesmaid,bouquet,caterer,tuxedo,rehearsal,honeymoon,centerpiece,photographer,reception,engagement,seamstress,veil pins,toast
Planning a family reunion|potluck,cousins,barbecue,scrapbook,matching,great aunt,horseshoes,pavilion,name tags,stories,ancestor,photograph,watermelon,hugging
Tracing the family tree|ancestor,census,genealogy,obituary,cemetery,descendant,immigrant,surname,baptism,heirloom,marriage,courthouse,photograph,homeland
Inside a jewelry workshop|goldsmith,engraving,pendant,soldering,setting,filigree,gemstone,polishing,magnifier,bracelet,platinum,tweezers,carat,clasp
Unusual gemstones|amethyst,aquamarine,turquoise,tourmaline,moonstone,carnelian,malachite,alexandrite,tanzanite,bloodstone,chalcedony,zircon,lapis,citrine
Fancy names for red|crimson,scarlet,burgundy,vermilion,maroon,cherry,raspberry,garnet,cardinal,cranberry,brick,claret,cinnabar,strawberry
Fancy names for blue|turquoise,sapphire,periwinkle,cerulean,indigo,cobalt,navy blue,azure,cornflower,aquamarine,ultramarine,denim,robin egg,midnight
Fancy names for green|emerald,chartreuse,olive,seafoam,jade stone,avocado,shamrock,forest,pistachio,celadon,hunter,moss bank,malachite,viridian
Fancy names for yellow and gold|saffron,mustard,canary,goldenrod,butterscotch,honeycomb,lemon,marigold,sunshine,amber,dandelion,daffodil,topaz,maize
Fashion of long ago|petticoat,bustle,pantaloons,bloomers,corset,waistcoat,parasol,farthingale,snuffbox,knickers,spats,crinoline,monocle,ruffles
On the fashion runway|designer,photographer,sequins,stiletto,silhouette,couture,mannequin,collection,hairstylist,runway,spotlight,accessories,fabric,applause
Inside a tailor's shop|measuring,pinstripe,alteration,cufflinks,lapel,inseam,pressing,mannequin,waistcoat,buttonhole,chalk line,thimble,scissors,tweed
Lace, trim and frills|embroidery,ruffles,fringe,sequins,tassel,rickrack,eyelet,ribbons,beading,pleats,applique,scallop,piping,crochet
Quilt patterns|log cabin,wedding ring,nine patch,lone star,flying geese,pinwheel,bear paw,dresden,sunbonnet,churn dash,friendship,basket,irish chain,crazy quilt
Knitting terms|cable stitch,casting on,ribbing,stockinette,circular,garter,purling,skein,gauge,cardigan,worsted,binding off,needles,pattern
The candle maker|beeswax,paraffin,wicking,lavender,fragrance,melting,pouring,molds,lantern,tapers,votive,eucalyptus,double boiler,jar labels
The soap maker|lavender,glycerin,peppermint,oatmeal,coconut,stirring,curing,molds,olive oil,lather,essential,goat milk,rosemary,wrapping
The glass blower|furnace,blowpipe,molten,crystal,pitcher,ornament,cooling,bubbles,stained,goblet,shaping,colored,fragile,paperweight
The clock maker|pendulum,cuckoo,mainspring,chiming,escapement,gears,hourglass,dial face,winding,tweezers,grandfather,tick tock,oiling,wristwatch
The blacksmith's forge|horseshoe,anvil,bellows,hammer,tongs,wrought iron,quenching,furnace,leather apron,nails,molten,plowshare,sparks,welding
The beekeeper's year|honeycomb,smoker,nectar,pollination,hive tool,swarming,beeswax,clover,queen cell,harvest,drones,extractor,foundation,colony
The cheese cave|parmesan,gorgonzola,camembert,roquefort,manchego,cheesecloth,rennet,curds,aging,mozzarella,gruyere,goat milk,whey,cheddar
The bread baker's morning|sourdough,kneading,baguette,proofing,starter,crusty,flour dust,brick oven,ciabatta,rising,cinnamon,rolling pin,pretzel,apron
The chocolate shop|truffle,ganache,caramel,hazelnut,praline,cocoa butter,tempering,marzipan,raspberry,bonbon,wrapper,dipping,sampler,orange peel
French pastry case|croissant,eclair,macaron,meringue,profiterole,madeleine,brioche,custard,tartlet,puff pastry,chantilly,almond,chocolate,beignet
Cooking school|julienne,saute,caramelize,blanch,emulsify,garnish,marinade,reduction,simmering,whisking,seasoning,deglaze,apron,presentation
Spices of the world|cardamom,turmeric,coriander,saffron,cinnamon,paprika,allspice,fenugreek,star anise,peppercorn,nutmeg,cumin,ginger,vanilla
Tropical fruit|pineapple,mango,papaya,passionfruit,guava,coconut,dragonfruit,lychee,starfruit,jackfruit,plantain,tamarind,banana,rambutan
Vegetables you may not know|kohlrabi,jicama,rutabaga,celeriac,daikon,romanesco,sunchoke,bok choy,salsify,chayote,fiddlehead,radicchio,endive,tomatillo
Mushroom hunting|chanterelle,morel,portobello,shiitake,truffle,oyster,porcini,toadstool,puffball,basket,identify,woodland,spores,poisonous
Cajun and Creole cooking|jambalaya,gumbo,etouffee,andouille,crawfish,beignet,muffuletta,cayenne,dirty rice,okra pod,remoulade,boudin,pralines,red beans
Soul food Sunday|collards,cornbread,catfish,macaroni,black eyed,candied yams,fried chicken,hot sauce,peach cobbler,ham hocks,biscuits,gravy,smothered,banana
Jewish deli|pastrami,matzo ball,corned beef,rye bread,bagel,knish,latkes,brisket,whitefish,pickle,rugelach,kugel,mustard,challah
German beer garden|bratwurst,pretzel,sauerkraut,schnitzel,strudel,accordion,lederhosen,mustard,potato salad,polka,oktoberfest,dumpling,dirndl,black forest
Spanish tapas|chorizo,paella,gazpacho,manchego,olives,croquettes,sangria,tortilla,anchovies,patatas,flamenco,garlic shrimp,saffron,churros
Japanese kitchen|teriyaki,tempura,edamame,wasabi,sashimi,udon noodle,miso soup,seaweed,chopsticks,ginger,bento box,matcha,soy sauce,yakitori
Thanksgiving leftovers|sandwich,casserole,turkey soup,cranberry,stuffing,gravy,tupperware,pot pie,pumpkin,reheated,midnight,refrigerator,mashed,wishbone
Hosting a dinner party|appetizer,centerpiece,candlelight,conversation,dessert,tablecloth,guest list,crystal,silverware,place cards,playlist,hostess,toasting,napkin
Afternoon tea|cucumber,scones,clotted cream,marmalade,teacup,porcelain,sandwiches,lemon slice,sugar cubes,earl grey,doilies,strawberry,pastries,tea cozy
In a wine cellar|cabernet,chardonnay,merlot,vintage,barrel,corkscrew,bouquet,grapevine,tasting,pinot noir,decanter,sommelier,riesling,fermented
Kitchen disasters|burnt toast,boilover,smoke alarm,spilled,shattered,overcooked,lumpy gravy,grease fire,soggy crust,salt shaker,undercooked,stuck lid,sticky,takeout
Foods with funny names|succotash,hushpuppy,bubble,squeak,snickerdoodle,pumpernickel,goulash,rutabaga,gobstopper,flapjack,kumquat,brunswick,shoofly pie,grunt
Diner slang and orders|sunny side,over easy,short stack,blue plate,milkshake,on the side,meatloaf,patty melt,hash browns,coffee refill,bottomless,pie case,waitress,jukebox
Orchestra seats|violinist,conductor,timpani,woodwinds,percussion,concerto,symphony,cellist,bassoon,trombone,french horn,podium,baton,overture
Italian words in music|crescendo,allegro,fortissimo,pianissimo,staccato,legato,andante,adagio,vibrato,arpeggio,cantabile,maestoso,rubato,presto
Jazz club midnight|saxophone,improvise,trumpet,smoky room,piano trio,syncopation,bass solo,scatting,blue note,ballad,spotlight,brushes,ellington,encore
Names in jazz and blues|ellington,armstrong,fitzgerald,holiday,coltrane,basie,bessie smith,gillespie,thelonious,brubeck,muddy waters,howlin wolf,lena horne,goodman
Blind musicians|ray charles,stevie wonder,doc watson,bocelli,feliciano,milsap,diane schuur,shearing,jeff healey,blind boys,art tatum,blind tom,moondog,terri gibbs
Broadway musicals|oklahoma,hamilton,chicago,wicked,carousel,evita,les miserables,pippin,hairspray,showboat,brigadoon,godspell,cabaret,camelot
Musical instruments of the world|didgeridoo,sitar,bagpipes,balalaika,djembe,koto harp,steel drum,castanets,pan flute,accordion,bouzouki,marimba,theremin,shamisen
The pipe organ|bellows,keyboard,foot pedals,pipes,stops,cathedral,postlude,organist,toccata,manuals,wind chest,hymnbook,trumpet,vibration
Dances from around the world|flamenco,samba,tarantella,bolero,mazurka,rumba,hornpipe,merengue,fandango,irish jig,paso doble,viennese,bhangra,clogging
Ballroom competition|foxtrot,quickstep,judges,sequins,partner,rumba,elegance,footwork,trophy,spray tan,posture,waltzing,number card,spotlight
Silent film days|projector,slapstick,title card,pianist,chaplin,keaton,mustache,cliffhanger,melodrama,villain,matinee,greasepaint,hollywood,nickelodeon
Making a movie|director,screenplay,cameraman,stuntman,lighting,wardrobe,boom mike,location,clapboard,producer,casting,editing,catering,premiere
Alfred Hitchcock thrillers|suspense,psycho,vertigo,birds,staircase,stranger,blonde,notorious,spellbound,rear window,shower,train,handcuffs,merry go round
Science fiction|spaceship,teleport,android,galaxy,time machine,hyperspace,mutant,telepathy,laser beam,asteroid,terraform,cyborg,wormhole,invasion
Fantasy quest|sorcerer,enchanted,prophecy,dragon,amulet,wizard,battle,goblins,fellowship,elvish,cauldron,potion,talisman,unicorn
Comic book words|superhero,sidekick,villain,secret,speech bubble,gadget,cliffhanger,mutant,disguise,collector,origin,panels,inkwell,archenemy
Old time radio shows|announcer,sponsor,detective,sound effects,lone ranger,green hornet,suspense,fibber,microphone,transistor,mystery,organ music,serial,jack benny
Audio described movies|narrator,description,headphones,dialogue,silence,gesture,scenery,listening,character,expression,costume,popcorn,timing,voice actor
At the braille press|embosser,proofreader,contraction,raised dots,bookbinder,paper roll,volumes,library,magazine,reader,transcriber,tactile,zinc plate,hymnals
Traveling with a cane|intersection,curb cut,tapping,landmark,sidewalk,directions,echoes,traffic,doorway,stairwell,confident,bus driver,platform,rolling tip
Accessible technology|screen reader,magnifier,keyboard,headphones,shortcut,voice,captions,large print,braille,contrast,switch,labeled,smartphone,speech
In the recording of an audiobook|narrator,microphone,chapter,sound booth,accent,page turn,headphones,character,whisper,engineer,retakes,publisher,throat,stopwatch
Learning a new language|vocabulary,accent,grammar,flashcards,translate,fluent,dictionary,verbs,practice,pronounce,phrase book,immersion,mistakes,conversation
Words from Greek|telephone,astronomy,democracy,biography,alphabet,chaos,photograph,marathon,philosophy,dinosaur,octopus,geography,symphony,microscope
Words from Latin|aquarium,formula,stadium,campus,animal,museum,bonus,focus,radius,momentum,agenda,veto power,circus,equator
Words from Arabic|algebra,alcove,almanac,cotton,giraffe,magazine,sugar,zero hour,zenith,sherbet,mattress,saffron,safari,admiral
Words from Native languages|moccasin,toboggan,raccoon,squash,chipmunk,pecan,hickory,caribou,opossum,tomahawk,wigwam,succotash,skunk,moose
Words with three e's or more|nineteen,sleepless,freezer,greenery,evergreen,cheesecake,beekeeper,squeegee,reference,teepee tent,referee,eyeglasses,nevertheless,veneer
Words that are fun to say|lollygag,kerfuffle,flimflam,shenanigans,bamboozle,skedaddle,fuddy duddy,gobbledygook,cantankerous,brouhaha,hullabaloo,persnickety,rigmarole,doohickey
Words for nonsense|balderdash,malarkey,poppycock,hogwash,baloney,claptrap,gibberish,hooey,tomfoolery,hokum,drivel,fiddlesticks,bunkum,piffle
Words for walking|sauntering,meander,promenade,shuffling,trudging,swagger,tiptoeing,marching,wandering,strolling,ambling,staggering,parading,traipse
Words for talking|chattering,gossiping,whispering,babbling,lecturing,muttering,announcing,debating,confessing,rambling,storytelling,bragging,stammering,declare
Words for surprise|astonished,flabbergast,bewildered,speechless,amazement,startled,dumbstruck,thunderbolt,wide eyed,stunned,shocking,gasping,unexpected,jolted
Words for stubborn|obstinate,headstrong,mulish,persistent,inflexible,tenacious,unyielding,willful,pigheaded,determined,contrary,defiant,hardheaded,rigid
Words for brave|courageous,fearless,audacious,intrepid,undaunted,heroic,lionhearted,gallant,dauntless,steadfast,valiant,plucky,resolute,spirited
Words for excellent|magnificent,splendid,outstanding,superb,marvelous,exceptional,fantastic,terrific,remarkable,wonderful,first rate,dazzling,tremendous,glorious
Words for being fancy|sophisticated,glamorous,luxurious,extravagant,opulent,ritzy,polished,stylish,high class,elegance,lavish,couture,majestic,debonair
Words for a party|celebration,shindig,jamboree,festivity,soiree,reception,gathering,hootenanny,banquet,jubilee,fiesta,hoedown,merriment,gala night
Words for a mess|clutter,shambles,hodgepodge,disarray,pigsty,chaos,jumble,tangled,topsy turvy,disorder,muddle,hurricane,catastrophe,scattered
Words for clever|ingenious,resourceful,brilliant,shrewd,inventive,astute,quick witted,cunning,perceptive,insightful,crafty,intelligent,savvy,gifted
Words for afraid|terrified,petrified,anxious,trembling,frightened,panicky,spooked,timid,alarmed,shivering,nervous,uneasy,cowering,horrified
Words for eating|devour,gobbling,nibbling,savoring,munching,feasting,swallow,chomping,slurping,digest,grazing,snacking,indulge,wolf down
Words for lazy days|lounging,daydream,hammock,dawdling,leisurely,snoozing,slouching,pajamas,procrastinate,couch potato,puttering,lollygag,porch swing,idling
Collective nouns|flamboyance,parliament,murmuration,exaltation,gaggle,pride,tower,crash,conspiracy,convocation,colony,knot of toads,troop,bouquet
Punctuation and symbols|apostrophe,semicolon,ampersand,asterisk,parentheses,ellipsis,quotation,hyphen,exclamation,bracket,underscore,period,comma splice,slash
Words on a report card|satisfactory,improvement,attendance,citizenship,excellent,effort,comments,grades,signature,participates,conference,semester,tardy,progress
In the principal's office|detention,announcement,secretary,waiting chair,permission,apology,hallway pass,discipline,telephone,intercom,parents,attendance,trophy case,clipboard
College life|dormitory,professor,roommate,scholarship,semester,textbook,lecture hall,fraternity,cafeteria,campus,thesis,homesick,finals week,laundry
High school reunion|yearbook,classmates,name tag,sweetheart,nostalgia,hairstyle,slow dance,cheerleader,valedictorian,remember,photograph,gymnasium,gossip,mascot
Science fair|hypothesis,volcano,experiment,blue ribbon,judges,poster board,conclusion,magnets,data table,procedure,crystals,battery,nervous,variable
Chemistry class|element,molecule,compound,reaction,periodic,hydrogen,oxygen,catalyst,solution,electron,beaker,neutron,isotope,acid test
Physics class|gravity,velocity,momentum,friction,magnetism,acceleration,wavelength,energy,pendulum,inertia,newton,quantum,density,pressure
Biology class|photosynthesis,ecosystem,chromosome,mitosis,organism,bacteria,evolution,membrane,nucleus,habitat,species,genetics,enzyme,classify
Geology class|tectonic,sediment,igneous,metamorphic,volcano,mineral,earthquake,fossil,erosion,stalactite,magma,limestone,continent,crystal
Weather forecast|temperature,barometer,precipitation,humidity,thunderstorm,meteorology,wind chill,cold front,satellite,forecast,pollen count,drizzle,heat index,partly cloudy
Kinds of clouds and storms|cumulus,cirrus,stratus,nimbus,tornado,hurricane,blizzard,typhoon,waterspout,monsoon,dust devil,squall,cyclone,thunderhead
Natural disasters|earthquake,tsunami,avalanche,wildfire,landslide,volcano,hurricane,evacuation,sandbags,emergency,tornado,flooding,drought,aftershock
Life in the deep sea|anglerfish,giant squid,submersible,hydrothermal,trench,luminous,darkness,jellyfish,pressure,plankton,gulper eel,tube worm,dumbo octopus,viperfish
Coral reef|clownfish,anemone,parrotfish,sea turtle,snorkel,lionfish,seahorse,barracuda,sponge,moray eel,angelfish,reef shark,lobster,starfish
Life in the rainforest canopy|orangutan,orchid,hummingbird,bromeliad,howler monkey,sloth,macaw,mahogany,humidity,tree frog,butterfly,liana vine,toucan,harpy eagle
On an African safari|elephant,binoculars,wildebeest,giraffe,savanna,land rover,leopard,waterhole,crocodile,photograph,rhinoceros,campfire,guide book,hyena
Life in the Arctic|polar bear,iceberg,caribou,northern,permafrost,narwhal,dogsled,midnight sun,husky,tundra,parka hood,arctic tern,snowshoe,ermine
Antarctic expedition|penguin,iceberg,crevasse,frostbite,shackleton,research,sledge,leopard seal,blizzard,south pole,glacier,provisions,snow goggles,albatross
Desert survival|scorpion,mirage,oasis,sandstorm,cactus,rattlesnake,dehydrated,canteen,compass,tumbleweed,roadrunner,caravan,coyote,sunstroke
Birdwatching club|binoculars,warbler,migration,field guide,plumage,woodpecker,nuthatch,birdsong,feeder,great horned,meadowlark,sighting,bluebird,kingfisher
Dinosaur names|stegosaurus,triceratops,velociraptor,brontosaurus,allosaurus,iguanodon,spinosaurus,ankylosaurus,diplodocus,apatosaurus,pteranodon,megalosaurus,raptor claw,hadrosaur
Digging for dinosaurs|excavation,fossil,skeleton,paleontology,jurassic,cretaceous,extinct,amber,footprint,sediment,chisel,museum,plaster,badlands
Extinct and endangered animals|mammoth,dodo bird,quagga,black rhino,giant panda,snow leopard,thylacine,condor,sea turtle,orangutan,mastodon,great auk,saber tooth,ivory bill
Dog show|pedigree,grooming,handler,best in show,labradoodle,ribbon,judge,pomeranian,obedience,leash,wolfhound,champion,agility,biscuit
Dog breeds with long names|rottweiler,newfoundland,weimaraner,dachshund,pomeranian,schnauzer,bloodhound,dalmatian,bullmastiff,chihuahua,wolfhound,pekingese,malamute,greyhound
Cat breeds and coats|abyssinian,siamese,persian,ragdoll,himalayan,tortoiseshell,maine coon,russian blue,manx tail,birman,burmese,scottish,bengal,sphynx
At the veterinary clinic|stethoscope,vaccination,microchip,thermometer,kennel,anesthesia,cone collar,heartworm,treats,waiting room,grooming,nervous,clipboard,parakeet
Insects up close|exoskeleton,antennae,metamorphosis,thorax,abdomen,compound eye,chrysalis,mandible,larvae,pollinate,camouflage,ladybird,beetle,nymph stage
The botanical garden|greenhouse,orchid,conservatory,hydrangea,topiary,rhododendron,fountain,butterfly,rose arbor,magnolia,wisteria,labels,bonsai,lily pond
The herb garden|lavender,rosemary,chamomile,peppermint,lemon balm,oregano,tarragon,parsley,marjoram,fennel,coriander,feverfew,stone path,echinacea
Landscaping the yard|fertilizer,hedge trimmer,lawnmower,wheelbarrow,sprinkler,flagstone,retaining,shrubbery,topsoil,blueprint,perennial,edging,mulch,pergola
Sailing around the world|navigator,sextant,hurricane,provisions,compass,equator,lighthouse,crow's nest,portside,starboard,harbor,doldrums,captain's log,trade winds
Aboard the Titanic|iceberg,lifeboat,staircase,captain,wireless,steerage,orchestra,survivor,atlantic,chandelier,southampton,watertight,luxury,stateroom
The lighthouse keeper|spiral stairs,foghorn,lantern room,shipwreck,coastline,isolation,oil lamp,seagulls,logbook,beacon,rocky shore,hurricane,polishing,windows
Submarine voyage|periscope,torpedo,ballast,hatchway,sonar ping,pressure,captain,depth gauge,bunkroom,nautilus,silence,engine room,surface,compartment
A treasure map|shipwreck,doubloons,coordinates,palm tree,buccaneer,parchment,landmark,skeleton,compass,jolly roger,mutiny,spyglass,cutlass,lagoon
The great steam trains|locomotive,caboose,boilermaker,conductor,engineer,dining car,smokestack,whistle,railroad,sleeper,signalman,trestle,roundhouse,freight
Hot air balloon ride|basket,propane,altitude,festival,sandbags,floating,countryside,landing,burner,sunrise,colorful,champagne,silent,breezes
Pioneers of flight|cockpit,parachute,kitty hawk,lindbergh,biplane,barnstorm,propeller,goggles,zeppelin,wing walker,bessie coleman,airfield,glider,daredevil,transatlantic,hangar
Long distance trucker|dispatcher,truck stop,logbook,chrome,diesel,interstate,sleeper cab,air brakes,weigh station,coffee,mileage,cargo,loading dock,tarpaulin
Motorcycle rally|handlebars,leather,sidecar,chrome,throttle,bandana,headlight,highway,saddlebag,kickstand,helmet,exhaust,thunder,tattoos
Stock car racing|speedway,pit crew,checkered,daytona,helmet,victory lap,pole position,bumper,tire change,caution,grandstand,sponsor,engine roar,burnout
Firefighters at work|extinguisher,hydrant,oxygen mask,dalmatian,ladder truck,smoke alarm,rescue,sirens,turnout gear,sprinkler,hoseline,volunteer,chimney,axe handle
In the emergency room|ambulance,stethoscope,stitches,triage,paramedic,bandage,fracture,wheelchair,monitor,x ray film,physician,waiting,gurney,insurance
At the pharmacy|prescription,antibiotic,capsule,dosage,thermometer,refill,cough syrup,vitamins,label,ointment,allergy,counter,bandages,antacid
At the eye doctor|optometrist,glasses,cornea,retina,eye chart,contact lens,prescription,glaucoma,cataract,pupil,bifocals,dilation,frames,astigmatism
Physical therapy|stretching,resistance,exercise,balance,parallel,recovery,therapist,treadmill,ice pack,strength,posture,massage,mobility,walker
The dentist's chair|toothbrush,cavity,fluoride,orthodontist,braces,enamel,wisdom tooth,novocaine,hygienist,root canal,plaque,mouthwash,denture,molars
Nurses on the night shift|stethoscope,clipboard,call button,thermometer,coffee,charting,rounds,medicine,scrubs,blanket,heartbeat,whisper,comfort,sunrise
Classroom teachers deserve a medal|patience,lesson plan,blackboard,homework,field trip,permission,grading,stickers,recess,substitute,bulletin,storytime,crayons,apples
The secretary who ran everything|shorthand,typewriter,dictation,appointment,telephone,carbon copy,calendar,stationery,filing,reception,memorandum,paper clips,organized,coffee
The farmer's almanac|planting,harvest,full moon,first frost,rainfall,livestock,home remedy,folklore,sunrise,forecast,tides table,crop report,eclipse,proverbs
Life on a cattle drive|longhorn,chuckwagon,stampede,bedroll,trail boss,campfire,lariat,river crossing,bandana,saddle sore,coyote,harmonica,wrangler,dusty
A ghost town in the West|tumbleweed,saloon,boardwalk,general store,abandoned,hitching post,jailhouse,prospector,stagecoach,mineshaft,cemetery,blacksmith,swinging,silence
In the general store|cracker,molasses,calico,peppermint,lantern oil,flour sack,ledger,licorice,postmaster,coffee mill,suspenders,pickle jar,storekeeper,checkers
The one room schoolhouse|slate,inkwell,potbelly,lunch pail,recitation,dunce cap,schoolmarm,mcguffey,woodstove,penmanship,arithmetic,bell tower,benches,spelling
Farm wives of long ago|washboard,butter churn,canning,feed sack,clothesline,rooster,quilting,cast iron,sunbonnet,root cellar,biscuits,kerosene,mending,cookstove
Canning season|mason jar,preserves,tomatoes,pressure,sterilize,peaches,pickles,headspace,chutney,sealing,green beans,labels,applesauce,vinegar
The county quilt show|blue ribbon,applique,patchwork,judges,heirloom,batting,stitches,entry form,pattern,raffle,auction,hand sewn,display,vendor
Mining for coal|canary,pickaxe,lantern,elevator,dynamite,tunnel,coal dust,union,overalls,timbers,headlamp,shovel,appalachia,cave in
Oil boom town|derrick,gusher,roughneck,wildcat,pipeline,drilling,refinery,barrels,texas tea,millionaire,geologist,boomtown,pumpjack,leases
Lumberjack camp|flapjacks,crosscut saw,timber,suspenders,log rolling,flannel,sawmill,river drive,paul bunyan,axe throwing,bunkhouse,evergreen,sharpening,whiskers
Along the Mississippi River|steamboat,paddlewheel,levee,catfish,delta blues,mark twain,riverboat,sandbar,cotton,barge,memphis,natchez,bayou,flooding
Route Sixty-Six|motor lodge,neon sign,diner,arizona,jukebox,billboard,roadside,convertible,oklahoma,postcard,souvenir,santa monica,chicago,desert
The Appalachian Trail|backpack,shelter,georgia,blue ridge,black bear,hiking pole,katahdin,blisters,switchback,wilderness,campsite,waterproof,trail mix,wildflower
Wonders of the national parks|old faithful,el capitan,grand canyon,everglades,sequoia,waterfall,hoodoos,carlsbad,park ranger,mount rainier,wildlife,geyser,campground,petrified
Famous American places|mount rushmore,golden gate,alcatraz,graceland,gettysburg,times square,hollywood,niagara,mount vernon,plymouth,disneyland,liberty bell,monticello,space needle
Visiting Washington|lincoln,monument,smithsonian,capitol,museums,cherry trees,potomac,archives,pentagon,memorial,senate,tour guide,congress,georgetown
Visiting San Francisco|cable car,alcatraz,chinatown,golden gate,sourdough,fog bank,sea lions,victorian,earthquake,trolley,lombard,pier market,ghirardelli,hillside
Visiting Chicago|skyscraper,deep dish,lake shore,wrigley,windy city,millennium,blues club,art institute,river tour,pizza,elevated,michigan,navy pier,bears
Visiting Nashville|grand ole opry,honky tonk,songwriter,hot chicken,rhinestone,broadway,recording,cowboy boots,guitar,ryman,cumberland,parthenon,hall of fame,steel
Cities of Europe|barcelona,amsterdam,copenhagen,stockholm,budapest,vienna,lisbon,prague,dublin,edinburgh,florence,brussels,warsaw,helsinki
Cities of the world|singapore,istanbul,melbourne,jerusalem,nairobi,mumbai,shanghai,bangkok,toronto,cairo,buenos aires,havana,seoul,montreal
Countries with long names|switzerland,madagascar,afghanistan,netherlands,liechtenstein,kazakhstan,bangladesh,philippines,mozambique,luxembourg,uzbekistan,mauritania,saudi arabia,new zealand
Great rivers of the world|amazon,mississippi,yangtze,danube,ganges,zambezi,euphrates,tigris,mekong,volga,rhine,congo,orinoco,murray
Great mountains of the world|everest,kilimanjaro,matterhorn,annapurna,denali,mont blanc,aconcagua,olympus,popocatepetl,rainier,ararat,vesuvius,elbrus,snowdon
Seven wonders and other marvels|taj mahal,great wall,stonehenge,machu picchu,petra,colosseum,lighthouse,colossus,pyramid,easter island,pompeii,angkor wat,parthenon,alhambra
Visiting Greece|santorini,acropolis,athens,mykonos,olive grove,whitewashed,aegean,souvlaki,ruins,fishing boat,monastery,sparta,bouzouki,crete
Visiting Spain|flamenco,barcelona,madrid,siesta,alhambra,cathedral,matador,castanets,seville,paella,guitar,tapas bar,sagrada,mosaic
Visiting the Holy Land|jerusalem,bethlehem,nazareth,galilee,western wall,olive trees,dead sea,masada,jordan river,pilgrimage,capernaum,golgotha,jericho,garden
Visiting China|mandarin,great wall,panda,forbidden city,dumpling,calligraphy,terra cotta,jade,emperor,lantern,acupuncture,shanghai,bamboo,chopsticks,dragon boat
Visiting Australia|outback,kangaroo,boomerang,opera house,sydney,surfboard,didgeridoo,uluru,billabong,great barrier,crocodile,melbourne,vegemite,tasmania
Visiting Canada|maple syrup,mounties,hockey,toronto,niagara,poutine,quebec,moose,vancouver,toboggan,loonie,lumberjack,beaver,northern
Visiting the Caribbean|steel drum,hammock,snorkeling,limbo,coconut,turquoise,palm trees,calypso,jamaica,sunscreen,catamaran,jerk chicken,barbados,reggae
Travel mix-ups|lost luggage,wrong gate,overslept,flat tire,cancelled,passport,missed train,sunburn,seasick,translation,detour,roadblock,overbooked,mosquito
Olympic summer events|gymnastics,decathlon,javelin,triathlon,swimming,equestrian,volleyball,wrestling,fencing,pole vault,canoeing,archery,badminton,marathon
Olympic winter events|figure skating,snowboard,bobsled,biathlon,ski jumping,curling,slalom,ice hockey,skeleton,freestyle,speed skate,moguls,luge track,downhill
Paralympic sports|goalball,wheelchair,tandem cycle,powerlifting,guide runner,volleyball,swimming,blind soccer,equestrian,boccia,archery,prosthetic,eyeshades,medalist
Baseball legends|babe ruth,jackie robinson,hank aaron,willie mays,mickey mantle,satchel paige,lou gehrig,clemente,yogi berra,cy young,ty cobb,joe dimaggio,ted williams,nolan ryan
Women in sports|serena,billie jean,wilma rudolph,babe didrikson,mia hamm,simone biles,nadia,annika,nancy lopez,mary lou,althea,dorothy,jackie joyner,chris evert
Figure skating night|pirouette,triple axel,sequins,zamboni,choreography,judges,toe loop,spotlight,camel spin,costume,medalist,ice dancing,partner,landing
Horse racing at Churchill Downs|kentucky derby,thoroughbred,jockey,fancy hats,mint julep,secretariat,photo finish,racetrack,stables,homestretch,winner,bugle call,silks,roses
The chess tournament|checkmate,stalemate,grandmaster,bishop,castling,en passant,opponent,queenside,strategy,sacrifice,gambit,clock timer,silence,knight fork
Martial arts|karate,black belt,taekwondo,judo throw,discipline,sparring,kung fu,jiu jitsu,balance,breaking,respect,roundhouse,self defense,samurai
Square knots and other knots|bowline,half hitch,clove hitch,sheepshank,granny,slipknot,figure eight,sheet bend,square knot,lanyard,macrame,fisherman,shoelace,splice
The garden railway|locomotive,miniature,trestle,conductor,village,station,switches,tunnel,whistle,landscape,hobbyist,controller,freight,lanterns
Ham radio operator|morse code,antenna,call sign,frequency,transmitter,static,license,emergency,shortwave,receiver,headset,log book,volume,satellite
Stamp collector's album|postmark,perforation,magnifier,watermark,commemorate,rare find,tweezers,envelope,misprint,inverted,hinges,philatelist,airmail,penny black
Coin collector's treasures|silver dollar,buffalo,wheat penny,mint mark,uncirculated,magnifier,half dollar,obverse,double eagle,indian head,engraving,proof set,rarity,sacagawea
Doll collector|porcelain,miniature,dollhouse,raggedy ann,eyelashes,petticoat,cabbage patch,bisque,rocking,wardrobe,curly hair,antique,kewpie,paper dolls
Antiques roadshow finds|porcelain,grandfather,appraisal,victorian,candlestick,tiffany lamp,provenance,heirloom,chandelier,tapestry,silverware,auction,rocking horse,armoire
Styles of furniture|chippendale,victorian,art deco,rocking chair,chaise,chifforobe,credenza,farmhouse,ottoman,armoire,wingback,sideboard,futon,hope chest
Famous buildings|empire state,taj mahal,parthenon,eiffel tower,notre dame,white house,pentagon,sydney opera,leaning tower,chrysler,big ben,guggenheim,alamo,versailles
Parts of a cathedral|stained glass,gargoyle,bell tower,buttress,altar,pulpit,steeple,confessional,candlelight,crypt,cloister,nave arch,organ pipes,vestry
Kinds of architecture|gothic,baroque,victorian,bungalow,colonial,craftsman,art deco,farmhouse,skyscraper,cottage,ranch house,modernist,romanesque,tudor
Around the Victorian house|parlor,wallpaper,gingerbread,turret,chandelier,fireplace,doorbell,velvet,staircase,sunroom,lace curtain,grandfather,settee,gaslight
Secret rooms and passages|bookcase,trapdoor,tunnel,candlestick,hidden lever,cobwebs,flashlight,blueprint,fireplace,false wall,basement,treasure,staircase,whisper
Home repairs nobody wants|clogged,leaky roof,termites,peeling,squeaky,wallpaper,mildew,gutters,caulking,dripping,insulation,water heater,plaster,septic
Remodeling the kitchen|countertop,cabinets,dishwasher,backsplash,contractor,appliances,granite,hardwood,estimate,blueprint,lighting,demolition,faucet,drawer pull
Organizing everything|labels,containers,closet,donation,clipboard,hangers,schedule,basket,alphabetize,dividers,checklist,simplify,recycling,shelves
The family budget|groceries,mortgage,utilities,insurance,savings,emergency,allowance,retirement,paycheck,spending,coupons,receipt,calculator,interest
On Wall Street|investor,stockbroker,dividend,portfolio,bull market,ticker tape,shares,merger,opening bell,commodity,nasdaq,pinstripe,inflation,mutual fund
Running a small business|customer,inventory,invoice,advertising,cash register,employee,entrepreneur,grand opening,profit,license,overhead,storefront,payroll,supplier
Writing a resume|experience,education,reference,interview,cover letter,achievement,volunteer,objective,position,leadership,promotion,salary,skills,handshake
Words in a newspaper|headline,editorial,classified,obituary,crossword,horoscope,front page,comic strip,weather,columnist,circulation,deadline,sports,advice
The advice column|heartache,neighbor,etiquette,jealousy,mother in law,anonymous,dear abby,wedding,honesty,forgive,gossip,manners,boundaries,sincerely
Good etiquette|thank you,handwritten,introduction,punctual,handshake,napkin,compliment,courtesy,invitation,table manners,listening,apology,considerate,gracious
Character counts|honesty,integrity,kindness,loyalty,patience,courage,generosity,humility,responsible,fairness,gratitude,compassion,forgiveness,diligence
Feelings with fancy names|melancholy,exuberant,nostalgic,apprehensive,contentment,bewilderment,euphoria,indignant,serenity,despair,enthusiasm,resentment,homesick,yearning
A good friendship|laughter,trustworthy,confidante,loyalty,memories,telephone,forgiving,listening,adventure,shopping,honesty,birthday,shoulder,inside joke
Single mothers are superheroes|courage,devotion,breadwinner,patience,bedtime,homework,strength,sacrifice,juggling,lunchbox,exhausted,laughter,provider,unstoppable
Grandmother's wisdom|experience,remedies,recipes,rocking chair,storyteller,heirloom,patience,biscuits,proverbs,gardening,knitting,prayers,cookie jar,laughter
Childhood memories|treehouse,lemonade,bicycle,fireflies,hide and seek,playground,lullaby,skinned knee,jump rope,sleepover,roller skate,storybook,ice cream,tooth fairy
Toys we remember|slinky,lincoln logs,play dough,etch a sketch,mister potato,view master,jacks game,pogo stick,hula hoop,marbles,tinker toy,paddle ball,rag doll,spinning top
Candy we remember|candy buttons,bubblegum,jawbreaker,licorice,wax lips,root beer,butterscotch,necco wafer,lemon drops,gobstopper,tootsie,saltwater,caramels,peppermint
Building Solomon's temple|cedar wood,craftsmen,altar,incense,curtain,cherubim,priests,sacrifice,bronze,pillars,lampstand,covenant,stonecutter,worship
Kings and prophets|solomon,hezekiah,jeremiah,nehemiah,elijah,ezekiel,josiah,isaiah,samuel,daniel,rehoboam,zechariah,malachi,habakkuk
Paul's journeys|damascus,shipwreck,corinth,ephesus,barnabas,macedonia,antioch,philippi,epistle,timothy,prison,thessalonica,missionary,silas
Miracles in the Bible|loaves,water to wine,lazarus,blind man,red sea,burning bush,walking,bartimaeus,storm calmed,healing,fiery furnace,jericho,leper,manna bread
Book of Revelation|trumpets,seven seals,horsemen,dragon,lampstand,new heaven,patmos,throne,churches,beast,armageddon,pearly,alpha,omega
Names and titles of Jesus|shepherd,savior,messiah,redeemer,emmanuel,carpenter,prince,lamb of god,counselor,teacher,bread of life,cornerstone,morning star,nazarene
Words from Psalm Twenty-Three|shepherd,pastures,still waters,restoreth,valley,shadow,comfort,table,anointing,runneth over,goodness,mercy,righteousness,dwell
Country church homecoming|potluck,covered dish,fried chicken,hymnals,steeple,baptism,revival,offering,visitor,choir robes,sunday best,preacher,fellowship,cemetery
Gospel songs we love|amazing grace,higher ground,wayfaring,assurance,jordan,rugged cross,unclouded,precious lord,beulah land,victory,gloryland,harmony,quartet,hallelujah
Night before Christmas|sugarplums,nestled,chimney,stockings,saint nick,reindeer,kerchief,clatter,shutters,rooftop,bundle,twinkle,whistle,mantel
The Nutcracker|sugarplum,mouse king,toy soldier,clara,godfather,snowflakes,waltzing,tchaikovsky,midnight,ballerina,peppermint,slipper,marzipan,sleigh
A Christmas Carol|scrooge,humbug,marley,tiny tim,cratchit,ghosts,fezziwig,lantern,chains,nephew,miserly,candlelight,christmas,turkey
Christmas around the world|father frost,la befana,poinsettia,yule log,saint lucia,pinata,christkind,mistletoe,advent,nativity,boxing day,wooden shoe,plum pudding,caroling
Wrapping presents|cellophane,ribbon,scissors,gift bag,tape dispenser,tissue paper,curling,cardboard,name tag,secret,corners,surprise,gold foil,packages
New Year's resolutions|exercise,organize,savings,healthy,reading,gratitude,journal,drink water,volunteer,promise,gym member,patience,sleep more,vegetables
Halloween costumes|scarecrow,vampire,princess,skeleton,pirate,mummy wrap,superhero,black cat,astronaut,cowgirl,werewolf,ballerina,witch hat,frankenstein
Groundhog Day and odd holidays|punxsutawney,shadow,leap year,pancake,april fools,arbor,flag day,groundhog,pi day,bosses day,wildflower,forecast,burrow,winter
Election night|ballots,precinct,candidate,concession,electoral,swing state,victory,recount,campaign,headquarters,confetti,broadcast,polling,volunteer
Jury duty|summons,waiting room,parking,instructions,foreman,deliberate,unanimous,courthouse,questions,lunch break,testimony,selected,employer,patience
Spies and secret codes|cryptogram,double agent,invisible,microfilm,disguise,briefcase,password,espionage,undercover,cipher,dead drop,decoder,surveillance,trench coat
Magic tricks revealed|sleight,levitation,disappear,handkerchief,illusion,assistant,top hat,escape,wand wave,misdirection,card trick,mirror,houdini,smoke
The puppet theater|marionette,ventriloquist,curtain,punch and judy,strings,papier mache,script,shadow,backdrop,sock puppet,miniature,stage door,velvet,costume
The traveling medicine show|snake oil,elixir,wagon,tonic bottle,testimonial,banjo player,miracle,salesman,hoax,crowd,barker,baldness,rheumatism,curtain
Carnival of oddities|mind reader,strongman,fire eater,tattoo lady,fun house,carousel,cotton candy,ferris wheel,juggler,stilt walker,calliope,bearded,sideshow,ring toss
Fortune teller's tent|crystal ball,tarot cards,palm reading,tea leaves,prediction,incense,horoscope,candles,future,velvet,mystical,bracelets,stranger,destiny
Signs of the zodiac|sagittarius,capricorn,aquarius,scorpio,gemini,cancer,taurus,pisces,virgo,libra,aries,horoscope,planets,constellation,birthday
Superstitions|lucky clover,black cat,ladder,broken mirror,horseshoe,knock on wood,friday,wishbone,spilled salt,umbrella,penny,rabbit foot,thirteen,sidewalk
Home remedies|chicken soup,honey tea,vinegar,baking soda,epsom salt,ginger root,peppermint,mustard,aloe vera,oatmeal bath,garlic,chamomile,ice pack,lemon juice
Famous monsters|frankenstein,dracula,werewolf,godzilla,king kong,mummy,bigfoot,nessie,medusa,cyclops,kraken,chupacabra,gargoyle,sasquatch,phantom
Greek myths retold|hercules,pandora,medusa,odysseus,icarus,persephone,minotaur,prometheus,narcissus,labyrinth,sirens,golden fleece,midas,trojan horse
Folk heroes and legends|paul bunyan,john henry,pecos bill,casey jones,appleseed,davy crockett,daniel boone,calamity jane,annie oakley,sasquatch,ichabod,zorro,wild bill,robin hood
The Brothers Grimm|spinning,rapunzel,cinderella,snow white,frog prince,bremen,briar rose,hansel,gretel,shoemaker,goose girl,huntsman,enchanted,spindle
Hans Christian Andersen|ugly duckling,thumbelina,snow queen,nightingale,mermaid,match girl,tin soldier,emperor,princess,denmark,red shoes,storyteller,swineherd,fir tree
Louisa May Alcott's Little Women|marmee,amy march,laurie,castle,orchard,pickle limes,theatricals,concord,professor,scarlet,gloves,piano,christmas,sisters
Anne of Green Gables|redhead,marilla,matthew,avonlea,puffed,slate,kindred,raspberry,gilbert,orphan,diana,imagination,carrots,schoolhouse
The Secret Garden|robin,mary lennox,wheelchair,yorkshire,hidden key,ivy wall,dickon,roses,moorland,cousin,manor,springtime,spade,magic
Treasure Island|long john,hispaniola,parrot,jim hawkins,stockade,mutiny,doubloons,apple barrel,captain,black spot,skeleton,map reader,billy bones,ben gunn
Around the World in Eighty Days|phileas fogg,passepartout,steamship,elephant,bombay,wager,detective,railroad,london,hong kong,snow sledge,balloon,schedule,typhoon
Journey to the center of the Earth|volcano,iceland,lidenbrock,cavern,torches,underground,mushrooms,sea monster,raft,tunnel,compass,crystals,descent,eruption
Kinds of poems|limerick,sonnet,haiku,ballad,acrostic,free verse,couplet,epic tale,elegy,villanelle,cinquain,nursery,quatrain,narrative
Parts of a letter and a story|salutation,signature,paragraph,postscript,introduction,conclusion,character,climax,dialogue,narrator,setting,flashback,epilogue,prologue
How words are built|prefix,suffix,syllable,vowel,consonant,compound,abbreviation,contraction,homophone,synonym,antonym,plural,root word,acronym
Words that end in tion|celebration,vacation,education,imagination,attention,direction,invitation,tradition,destination,fraction,lotion,conversation,collection,emotion
Words that end in ology|biology,zoology,astrology,geology,psychology,technology,apology,ecology,theology,mythology,archaeology,anthology,cardiology,sociology
Words with three syllables|banana,umbrella,tomato,elephant,energy,family,piano,volcano,hospital,potato,chocolate,tornado,dinosaur,butterfly
Words with the letter Q inside|aquarium,equator,mosquito,bouquet,antique,sequins,liquid,conquer,squirrel,technique,earthquake,mystique,acquaint,banquet
Long words for big talkers|extravaganza,onomatopoeia,encyclopedia,kaleidoscope,hypothetical,catastrophe,rambunctious,conundrum,juxtapose,magnanimous,superfluous,ostentatious,quintessence,idiosyncrasy
Words that sound like what they are|sizzle,murmur,thump,clatter,whoosh,splash,gurgle,buzzing,rustle,crackle,hiccup,crunch,screech,jingle
Podcasts and radio plays|episode,narrator,microphone,listener,cliffhanger,interview,headphones,theme music,subscribe,sponsor,storyteller,editing,season,introduction
In the wax museum|president,sculptor,lifelike,celebrity,melting,spotlight,costume,mannequin,glass eyes,monster,display,photograph,velvet rope,whisper
The escape room|padlock,countdown,teamwork,hidden key,riddle,flashlight,combination,secret door,puzzle,bookshelf,clues,cipher,magnet,celebrate
Mountain rescue|helicopter,avalanche,stretcher,snowmobile,frostbite,radio call,volunteer,lantern,harness,blanket,whistle,bloodhound,compass,cliffside
The community garden|raised bed,compost,neighbor,tomatoes,watering can,sunflower,wheelbarrow,volunteer,seedling,harvest,ladybugs,tool shed,zucchini,trellis
`).concat(THEMES) };

// 1.4: four hundred more on each level. They come after the first 400, so that those puzzles stay as they were.
var NEW_THEMES = { easy: themeList(`
A puppy's first week|whine,chew,nap,puddle,crate,lick,wiggle
A kitten's first week|mew,nap,milk,paws,climb,purr,basket
Feeding the birds|seed,suet,robin,perch,corn,jay,crumb
The pony ride|saddle,trot,mane,reins,circle,giddy,boots
Milking time|pail,stool,cow,cream,barn,dawn,bucket
Shearing day|wool,clip,lamb,fleece,pen,ewe,bag
Gathering eggs|hen,basket,nest,straw,warm,brown,peck
The barn cat's job|mouse,hunt,hay,pounce,loft,nap,rat
The rooster's alarm|crow,dawn,comb,strut,fence,loud,flap
The donkey's opinion|bray,kick,ears,stall,mule,oats,stay
Llama drama|spit,wool,neck,hum,herd,fuzzy,stare
Feeding the ducks|pond,peas,bank,paddle,quack,corn,bench
A skunk in the yard|spray,stripe,stink,tomato,porch,run,bath
Raccoon at midnight|mask,trash,paw,lid,sneak,tail,porch
A bat in the attic|flap,dusk,broom,rafter,wing,hang,screen
A snake in the grass|slide,hiss,green,garter,yikes,coil,hoe
A frog in the bathtub|hop,splash,scream,drain,towel,green,catch
Mosquito bites|itch,swat,buzz,spray,welt,red,slap
Lightning bugs|glow,jar,dusk,blink,lawn,green,catch
Ladybug luck|spots,red,wish,aphid,wing,leaf,tiny
Snail mail|slow,trail,shell,slime,leaf,rain,crawl
The inchworm|green,loop,leaf,measure,slow,twig,tiny
Cricket concert|chirp,leg,night,hearth,song,hop,warm
Moth and flame|lamp,wing,wool,flit,dust,porch,night
Tadpole to frog|egg,tail,legs,gill,pond,hop,swim
Lobster dinner|claw,butter,bib,crack,red,boil,lemon
Clam digging|sand,tide,rake,pail,shell,boots,mud
Starfish and friends|sponge,coral,urchin,clam,ray,shrimp,tide
Seagull trouble|fries,swoop,steal,beach,squawk,bread,pier
The walrus|tusk,ice,clams,blubber,herd,flop,grunt
The otter slide|river,play,fish,slide,fur,pup,wet
The beaver lodge|dam,logs,gnaw,tail,slap,creek,mud
The moose next door|antler,bog,huge,calf,road,snort,twigs
A wolf pup's lessons|howl,hunt,track,den,pack,play,snow
Tiger tales|stripe,growl,prowl,orange,jungle,claw,cub
The gorilla's family|chest,leaf,baby,troop,nest,strong,groom
Hippo in the river|mud,yawn,tusk,bath,big,snort,deep
The ostrich farm|egg,run,neck,plume,kick,fence,sand
Flamingo lawn party|pink,legs,stand,shrimp,flock,bill,lawn
The crow's treasures|shiny,ring,key,foil,nest,black,smart
The owl's reading glasses|wise,book,hoot,night,round,perch,page
Turkey trot|gobble,strut,wattle,tail,november,run,race
The peacock's pride|tail,blue,eye,fan,strut,green,show
The hummingbird feeder|sugar,red,hover,sip,tiny,fast,window
The goose chase|honk,hiss,run,flap,pond,peck,vee
The swan pond|neck,white,glide,reeds,cygnet,grace,pair
A day with a guide dog|harness,curb,treat,left,good,nap,stop
The dog's bath|suds,shake,towel,tub,wet,hose,brush
The dog's bad day|cone,vet,pill,thunder,bath,hide,whine
The dog's good day|treat,walk,ball,belly,steak,car,squirrel
The cat's nine lives|fall,leap,roof,tree,land,luck,escape
The cat's schedule|nap,eat,stare,sleep,yowl,groom,sun
Goldilocks goes camping|bear,tent,cot,stew,chair,woods,sorry
The fish that got away|huge,line,snap,story,boat,splash,arms
Rain on a tin roof|patter,sleep,drip,storm,nap,cozy,gutter
Mud pies|dirt,stir,tin,leaf,pat,squish,bake
Jumping in puddles|boots,splash,mud,giggle,rain,jump,sock
After the rain|rainbow,worm,puddle,fresh,drip,sun,steam
The first snow|flake,hush,white,mitten,tongue,school,sled
Snowball fight|throw,duck,fort,pack,cold,aim,truce
Hot cocoa time|mug,cream,stir,steam,sip,sweet,warm
Icicles on the roof|drip,sharp,melt,hang,cold,gutter,glass
The frozen pond|skate,ice,crack,slide,fish,scarf,thick
A foggy morning|mist,horn,gray,slow,damp,hide,lights
A hot afternoon|fan,shade,sweat,ice,hose,nap,lemon
The full moon|round,glow,howl,tide,silver,owl,bright
A windy clothesline|flap,sheet,pin,chase,shirt,pole,tangle
Sunrise|pink,dawn,birds,dew,gold,early,coffee
Sunset|red,orange,glow,porch,dusk,purple,sink
Planting a seed|dig,drop,cover,water,sun,sprout,wait
Weeding the garden|pull,root,hoe,glove,knees,clover,pile
Watering the plants|can,spray,drip,leaf,pot,soak,wilt
The tomato patch|vine,stake,red,ripe,worm,green,pick
The pumpkin patch|vine,orange,pick,huge,wagon,stem,seeds
The corn maze|lost,left,right,stalk,map,giggle,exit
The apple tree|branch,ladder,core,worm,swing,red,shade
The cherry tree|pit,bloom,pie,robin,red,bucket,stain
The pecan tree|shell,crack,bucket,pie,rake,squirrel,nut
The willow tree|weep,sway,creek,shade,branch,swing,green
The Christmas tree farm|pine,saw,sled,tag,rope,spruce,sap
Making a daisy chain|stem,crown,loop,white,petal,field,tie
Dandelion wishes|blow,puff,yellow,lawn,seed,wish,float
Four leaf clover hunt|luck,green,kneel,patch,find,three,press
Rose garden|thorn,bud,red,prune,petal,scent,bee
Violets by the path|purple,shy,small,shade,leaf,spring,pick
Cactus corner|spine,sand,pot,bloom,prick,green,dry
In the flowerpot|soil,root,clay,bulb,bud,worm,drain
Skipping stones|flat,toss,pond,skip,ripple,sink,wrist
Crossing the creek|rock,slip,wet,log,jump,moss,sock
On the covered bridge|creek,wood,echo,wagon,plank,kiss,red
Down a dirt road|dust,bump,truck,fence,cow,gravel,ditch
Rope swing summer|creek,splash,knot,jump,yell,tree,brave
The old swimming hole|rope,mud,cold,dive,frog,shade,rock
At the duck blind|reeds,dawn,quiet,boat,call,cold,thermos
On the hay wagon|straw,bump,sing,horse,moon,cider,itch
At the bus stop|bench,wait,rain,book,lunch,late,wave
At the train crossing|gate,lights,whistle,wait,bell,count,horn
At the toll booth|coins,lane,wave,stop,ticket,arm,dime
At the ferry dock|wave,gull,ramp,rope,car,horn,deck
At the boat ramp|truck,winch,float,rope,back,slip,lake
At the barn dance|fiddle,swing,boots,twirl,stomp,cider,hay
At the bake sale|pie,table,cookie,sign,dollar,cake,jar
At the yard sale|lamp,haggle,dime,books,early,dolls,sign
At the flea market|haggle,booth,rings,rugs,tools,jeans,deal
At the auction|bid,gavel,sold,lot,fast,paddle,yell
At the pie contest|judge,crust,apple,ribbon,fork,peach,taste
At the spelling contest|silent,vowel,mike,nerves,medal,repeat,buzzer
At the talent show|sing,stage,juggle,clap,tap,nerves,winner
At the sock hop|twist,jive,record,skirt,gym,slow,punch
At the fish market|ice,cod,shrimp,scale,crab,smell,salmon
At the cheese shop|brie,taste,wheel,knife,wax,rind,cubes
At the corner store|milk,gum,bread,penny,ice,snack,clerk
At the donut shop|glaze,dozen,jelly,box,sugar,hole,napkin
At the pizza shop|toss,dough,oven,slice,cheese,box,soda
At the soda fountain|straw,stool,fizz,float,malt,cherry,syrup
At the ice cream truck|bell,cone,chase,coins,song,swirl,drip
At the popcorn stand|salt,bag,butter,pop,kettle,scoop,warm
At the lunch counter|stool,pie,soup,grill,coffee,slaw,tip
At the juice bar|carrot,apple,kale,ginger,straw,orange,blend
At the pancake house|syrup,stack,butter,booth,grits,bacon,cream
At the nail salon|polish,file,pink,buff,soak,dry,chip
At the eye exam|chart,lens,blink,drops,light,frames,clear
At the blood drive|arm,nurse,juice,cookie,bag,pinch,type
At the food bank|cans,box,rice,share,line,thanks,bread
At the pet shelter|adopt,cage,bark,kitten,love,leash,home
At the horse show|ribbon,jump,braid,judge,canter,boots,trot
At the dog park|fetch,sniff,run,fence,bark,ball,muddy
At the skate park|ramp,board,helmet,flip,rail,knee,roll
At the ice rink|skate,slip,cocoa,rail,twirl,cold,blades
At the gym door|towel,sweat,locker,water,weight,mat,tired
At the track|lap,jog,lane,start,sprint,shoes,coach
At the ball field|chalk,mitt,bat,dust,slide,cap,inning
At the arcade|token,joystick,score,flash,claw,prize,beep
At the magic shop|cards,wand,hat,coins,trick,cape,scarf
At the costume shop|wig,mask,cape,crown,boa,fangs,hat
At the bead store|glass,string,wood,clasp,pearl,tray,red
At the yarn shop|skein,wool,soft,blue,hook,basket,needle
At the quilt shop|cotton,bolt,thread,scrap,ruler,cut,red
At the music store|drum,pick,string,reed,guitar,bow,sheet
At the record shop|vinyl,sleeve,label,needle,jazz,crate,blues
At the book fair|poster,pen,comic,eraser,pick,story,cash
At the science table|magnet,lens,rock,slime,bones,test,wires
At the craft fair|soap,quilt,jam,candle,wood,booth,doll
At the paint counter|chip,shake,gallon,stir,brush,color,tape
At the tire shop|lug,jack,tread,flat,spare,rim,air
At the car lot|test,price,shiny,trade,deal,keys,used
At the key shop|copy,brass,blank,grind,spare,lock,ring
At the shoe repair|heel,sole,glue,tack,polish,stitch,worn
At the dry cleaner|press,hanger,stain,tag,suit,steam,bag
At the photo booth|smile,flash,strip,curtain,silly,stool,pose
At the lost and found|glove,hat,phone,ring,scarf,sock,keys
At the front desk|bell,keys,clerk,pen,sign,smile,phone
At the crosswalk|wait,beep,white,walk,light,left,look
Baby's first words|mama,dada,ball,bye,dog,milk,more
Baby's lunch|peas,bib,spoon,mush,spill,pears,high
Rocking the baby|hum,chair,sleep,hush,blanket,sway,yawn
The diaper bag|wipes,bottle,snack,toy,powder,bib,cream
Loose tooth|wiggle,string,pull,fairy,pillow,apple,coin
The tooth fairy|wings,coin,pillow,night,dust,note,tiny
First haircut|snip,cape,chair,curl,brave,candy,mirror
Learning to tie shoes|loop,bunny,lace,pull,knot,bow,tight
Learning to ride a bike|wobble,push,pedal,knee,brave,steer,fall
Learning to swim|kick,float,bubble,hold,wet,paddle,breath
Learning to cook|stir,burn,pan,apron,egg,taste,smoke
Learning to whistle|lips,blow,spit,tune,wet,tongue,dog
Learning to read|sound,letter,page,finger,word,story,again
Learning to dance|step,toes,count,turn,sorry,slide,music
Show and tell|rock,frog,class,doll,turn,hold,shell
Story time|once,rug,page,voice,king,ending,hush
Nap time|mat,quilt,hush,thumb,bear,shade,snore
Snack time|juice,apple,chips,raisin,milk,cheese,share
Art time|paint,smock,glue,brush,red,paste,mess
Music time|drum,bell,sing,clap,stick,march,hum
Cleanup time|broom,bin,toys,wipe,sort,shelf,help
Picture day|comb,smile,shirt,flash,bow,blink,tie
Snow day from school|sled,sleep,cheer,cocoa,news,fort,boots
Field trip|bus,lunch,buddy,line,zoo,count,sign
The class pet|hamster,cage,feed,wheel,name,turn,turtle
The school play|lines,stage,crown,cue,tree,bow,curtain
The school nurse|cot,pass,fever,ice,bandage,call,ache
The lost homework|dog,desk,bag,oops,bus,sorry,floor
Passing notes|fold,desk,love,secret,giggle,caught,pen
Best friends forever|hug,secret,share,laugh,trade,twin,call
The new kid|shy,smile,desk,name,lunch,hello,brave
Rainy day indoors|puzzle,fort,cards,paint,movie,window,bored
Blanket fort|chair,sheet,pillow,torch,secret,snack,roof
Paper airplanes|fold,wing,throw,glide,nose,crash,loop
Lemon pie|zest,crust,tart,curd,peak,slice,yellow
Peach cobbler|crust,warm,sugar,spoon,cream,fruit,bubble
Banana bread|ripe,mash,loaf,nuts,flour,slice,butter
Banana split|scoop,cherry,nuts,boat,fudge,cream,spoon
Chicken soup|noodle,broth,carrot,salt,celery,bowl,onion
Beef stew|carrot,potato,gravy,onion,chunk,simmer,thick
Chicken and dumplings|broth,dough,drop,pepper,pot,peas,steam
Spaghetti supper|sauce,twirl,fork,cheese,slurp,garlic,meat
Macaroni and cheese|bake,elbow,cream,crust,yellow,noodle,butter
Biscuits and gravy|flour,pepper,pan,sausage,butter,warm,lard
Cornbread and beans|skillet,ham,onion,pinto,butter,meal,pone
Fried chicken|crisp,flour,wing,thigh,grease,golden,salt
Pot roast|carrot,tender,onion,gravy,oven,potato,slow
Meatloaf Monday|onion,egg,glaze,slice,pan,crumbs,beef
Fish sticks|crisp,sauce,bake,lemon,dip,tray,crunch
French toast|egg,syrup,butter,bread,dip,milk,nutmeg
Oatmeal morning|raisin,honey,spoon,steam,nuts,brown,bowl
Cold cereal|milk,flakes,bowl,prize,crunch,soggy,box
Cream of something soup|celery,tomato,onion,spoon,steam,potato,stir
Popsicle summer|stick,drip,grape,cherry,sticky,lick,cold
Sno cone stand|ice,syrup,blue,paper,melt,grape,brain
Cotton candy|pink,spin,fluffy,sugar,sticky,cone,fair
Caramel apples|stick,dip,nuts,chewy,wax,crisp,twirl
Making fudge|stir,cocoa,nuts,square,pan,beat,thick
Making jam|berry,sugar,jar,lid,boil,seal,toast
Making pickles|dill,brine,jar,garlic,crisp,salt,lid
Making butter|churn,cream,salt,pat,shake,jar,lump
Making popcorn on the stove|shake,lid,pot,oil,burn,pop,salt
Decorating cupcakes|swirl,icing,candy,pink,pipe,dust,tray
Licking the bowl|batter,spoon,finger,sweet,sister,fight,yum
Sunday dinner|roast,rolls,grace,peas,pie,china,family
Midnight snack|pie,light,fridge,tiptoe,cake,spoon,crumbs
Leftovers|lid,stew,foil,reheat,rice,bowl,again
Packing for a picnic|ants,quilt,jug,fruit,basket,chips,napkin
Hot sauce|burn,red,drop,bottle,cry,water,spicy
Too much garlic|breath,clove,mint,bread,press,stink,bulb
Chewing gum|pop,stick,mint,wad,shoe,blow,desk
Salt and pepper|shake,pinch,grind,mill,table,sneeze,dash
Tea with honey|bee,stir,mug,lemon,throat,warm,spoon
The cookie jar|lid,crumb,caught,hand,sneak,oatmeal,empty
Setting up the tent|pole,stake,flap,rope,zipper,lean,mallet
Around the campfire|smoke,log,ghost,story,spark,poke,guitar
In a sleeping bag|zip,warm,rock,snore,bug,pillow,toes
A bear in camp|growl,food,run,bell,cooler,tracks,yell
Canoe trip|paddle,tip,river,rapids,pack,rock,vest
Catching crawdads|creek,bucket,pinch,rock,string,bacon,net
Ice fishing shack|hole,auger,stove,perch,lake,cold,line
Learning to fish|worm,cast,tug,reel,hush,snag,wait
Treasure at the beach|shell,glass,coin,drift,claw,crab,bottle
Beach umbrella|shade,wind,sand,stripe,towel,pole,chase
Buried in the sand|toes,dig,pat,head,itch,laugh,tide
Riding the waves|surf,board,foam,salt,crash,crest,paddle
Pool party|splash,slide,float,towel,burger,dive,polo
Running through the sprinkler|hose,grass,cold,squeal,jump,wet,sun
Water balloon fight|fill,toss,pop,soak,hose,duck,catch
Flashlight tag|dark,beam,hide,bush,click,found,run
Red light, green light|stop,freeze,go now,caught,line,turn,start
Duck, duck, goose|tap,circle,chase,head,sit,run,laugh
Simon says|touch,nose,jump,hop,out,hands,trick
Musical chairs|stop,sit,circle,push,song,out,last
Hopscotch|chalk,stone,hop,square,toss,foot,line
Tug of war|rope,pull,mud,heels,team,lean,slip
Kickball|base,roll,kick,pitch,tag,run,foul
Dodgeball|throw,duck,catch,gym,out,ball,dive
Jacks and ball|bounce,scoop,onesie,star,metal,palm,swipe
Hula hoop contest|hips,spin,drop,waist,plastic,count,round
Ring toss|bottle,prize,throw,miss,peg,hook,win
Pin the tail on the donkey|blind,spin,tape,wall,dizzy,nose,laugh
Breaking the pinata|stick,candy,swing,blind,paper,scoop,rope
Bobbing for apples|dunk,tub,teeth,wet,hair,float,bite
Sack race|hop,burlap,trip,finish,knees,fall,grip
Egg and spoon race|drop,splat,slow,steady,walk,yolk,line
Jigsaw puzzle|edge,corner,box,piece,sky,fit,lost
Old maid|cards,pair,hand,draw,lose,giggle,deal
Go fish|card,ask,pair,pond,deal,four,draw
Solitaire|stack,king,red,black,ace,stuck,cheat
Tic tac toe|cross,nought,line,three,tie,win,corner
Magic eight ball|shake,maybe,doubt,ask,future,float,reply
Doctor kit|shot,doll,listen,patch,bag,pill,thumb
Play kitchen|plastic,pot,stove,pizza,apron,tea,bake
Dress-up box|heels,pearls,cape,crown,scarf,boots,wig
Toy soldiers|green,march,tank,line,crawl,fort,drum
Toy trains|track,loop,engine,bridge,steam,signal,coal
Toy cars|race,ramp,zoom,crash,tiny,loop,garage
Rag dolls|yarn,button,hug,stitch,apron,floppy,braid
Paper dolls|tabs,cut,dress,fold,hats,book,chain
Rocking horse|mane,wood,ride,creak,reins,gallop,paint
Jack in the box|crank,pop,spring,lid,clown,tune,scare
Rubber duck|squeak,tub,yellow,float,bill,bubble,quack
Silly putty|stretch,egg,bounce,comic,press,snap,blob
Modeling clay snakes|roll,coil,squish,green,long,pinch,tongue
Sidewalk chalk|draw,dust,rain,blue,sun,knees,smear
Coloring book|crayon,lines,page,bear,red,scribble,neat
Stickers|star,peel,gold,stick,album,smile,shiny
Secret clubhouse|knock,sign,rules,key,plank,snack,member
Invisible friend|talk,chair,blame,tea,name,secret,play
Words that rhyme with moon|soon,spoon,noon,tune,june,dune,balloon,goon
Words that rhyme with tree|bee,sea,key,knee,three,tea,ski,flea
Words that rhyme with dog|frog,hog,log,fog,jog,clog,bog
Words that rhyme with bed|red,sled,head,bread,thread,shed,fed
Words that rhyme with boat|goat,coat,note,vote,float,throat,moat
Words that rhyme with ring|king,sing,wing,swing,string,thing,bring
Words that rhyme with hen|ten,pen,men,when,den,wren,again
Words that rhyme with pig|wig,dig,fig,twig,jig,big,sprig
Words that rhyme with sun|fun,run,bun,ton,one,nun,spun
Words that rhyme with rain|train,cane,plane,brain,mane,lane,chain
Words that rhyme with nose|rose,toes,hose,bows,froze,those,close
Words that rhyme with bell|shell,well,smell,yell,spell,tell,farewell
Words that rhyme with book|cook,hook,look,brook,took,crook,shook
Words that rhyme with jump|bump,lump,pump,stump,hump,grump,dump
Words that rhyme with sock|rock,clock,lock,block,knock,dock,flock
Words that rhyme with hand|sand,band,land,grand,stand,brand,gland
Words that start with B|bubble,banjo,basket,bacon,button,bright,bounce
Words that start with C|candle,carrot,cookie,circus,cactus,crayon,cozy
Words that start with D|dragon,dimple,donut,daisy,drum,dollar,dizzy
Words that start with F|fiddle,feather,fudge,ferry,fossil,funny,flute
Words that start with G|giggle,garden,ghost,goose,gravy,guitar,globe
Words that start with H|honey,hammer,hotel,hippo,hungry,harp,hopeful
Words that start with L|lemon,ladder,lizard,lucky,lace,lion,letter
Words that start with M|muffin,magic,monkey,mitten,music,marble,maple
Words that start with N|needle,nickel,napkin,noisy,nurse,nutmeg,nest
Words that start with P|pickle,puppet,pirate,purple,penny,pretzel,plum
Words that start with R|ribbon,rocket,raisin,rabbit,river,royal,rusty
Words that start with S|sugar,spider,silver,saddle,smile,sister,snow
Words that start with T|turtle,ticket,tunnel,tulip,thumb,toast,tennis
Words with a silent K|knee,knot,knife,knock,knit,kneel,knob
Words with a silent B|lamb,crumb,comb,climb,debt,dumb,limb
Words with a silent W|write,wrap,wrong,wreath,wreck,wring,sword
Words that end in Y|happy,pony,berry,candy,sunny,city,story
Words with SH|shoe,fish,sheep,brush,shark,wish,shade
Words with TH|three,bath,thumb,tooth,mother,path,thorn
Words with double L|ball,jelly,pillow,yellow,doll,silly,valley
Words with double T|button,kitten,butter,bottle,mitten,rattle,letter
Words with double R|carrot,cherry,mirror,berry,sorry,parrot,arrow
Opposites of happy|sad,blue,glum,gloomy,upset,mad,tearful
Opposites of hot|cold,icy,cool,frosty,chilly,frozen,snowy
Opposites of fast|slow,lazy,crawl,poky,plod,snail,late
Opposites of clean|dirty,muddy,messy,grimy,dusty,greasy,soiled
Words that mean friend|pal,buddy,chum,mate,amigo,ally,crony
Words that mean walk slowly|stroll,plod,amble,mosey,trudge,dawdle,lag
Words that mean house|home,cabin,hut,villa,lodge,condo,shack
Words that mean money|cash,bucks,dough,bread,moola,coin,loot
Words that mean nonsense|bunk,hooey,bosh,tripe,rot,baloney,drivel
Words that mean good|great,super,fine,dandy,grand,swell,lovely
Words that mean look fancy|posh,ritzy,swank,dressy,snazzy,chic,classy
Words that mean boss|chief,leader,head,owner,captain,king,ruler
Words that mean fix|mend,patch,repair,sew,tape,glue,adjust
Words that mean throw|toss,fling,pitch,hurl,lob,chuck,heave
Words that mean cry|weep,sob,wail,bawl,sniff,moan,tears
Words that mean hide|cover,bury,mask,veil,cloak,secret,stash
Words that mean a lot|many,tons,heaps,plenty,loads,oodles,piles
Words that mean a little|dab,pinch,drop,speck,dash,crumb,bit
Names from the Bible for boys|noah,caleb,jacob,eli,seth,joel,aaron
Names from the Bible for girls|ruth,leah,hannah,sarah,naomi,mary,eve
Grandma names|nana,granny,mimi,gran,nonna,oma,memaw
Names for a dog|buddy,rex,rover,fido,bella,max,duke
Names for a cow|bessie,daisy,clover,elsie,molly,buttercup,rosie
Names for a doll|annie,molly,susie,betsy,polly,rose,ginger
Piggy bank savings|slot,penny,shake,cork,coins,break,dime
Counting sheep|fence,jump,sleep,wool,yawn,number,leap
Snoring|nose,loud,nudge,sleep,roll,pillow,husband
A bad dream|chase,fall,scream,wake,sweat,hug,dark
A good dream|fly,candy,smile,beach,float,prize,dance
Waking up late|alarm,rush,shoes,bus,toast,hair,sorry
Bad hair day|frizz,hat,comb,knot,gel,cowlick,spray
Getting dressed in the dark|sock,inside,shirt,shoe,zip,wrong,button
Stubbed my toe|ouch,hop,chair,yell,ice,limp,purple
Lost my glasses|head,squint,table,blurry,search,nose,found
Lost my keys|purse,coat,couch,door,again,hook,panic
Lost my remote|couch,cushion,dog,sofa,blame,search,lap
Spilled milk|oops,cry,sponge,drip,cat,floor,glass
The squeaky door|oil,hinge,creak,spooky,rust,can,push
The dripping faucet|plop,night,washer,sink,bucket,twist,drip
The flat tire|jack,spare,nail,hiss,rain,pump,lug
The broken window|ball,glass,run,crash,sorry,pay,tape
The burnt toast|scrape,black,smoke,smell,butter,pop,fan
The wobbly table|leg,napkin,fold,spill,screw,tip,shim
The jammed drawer|spoon,pull,tug,stuck,rattle,yank,swear
The messy room|socks,pile,bed,toys,shove,closet,plates
The noisy neighbors|party,thump,wall,music,dog,knock,drum
The power went out|candle,dark,match,storm,radio,hush,fridge
The circus train|lion,tent,clown,cage,track,wagon,steam
The mailman and the dog|bark,run,gate,bite,bag,treat,fence
The milkman's morning|bottle,cream,porch,clink,truck,dawn,crate
The baker's dozen|rolls,extra,twelve,box,warm,bag,flour
The barber's pole|red,white,stripe,spin,shave,razor,blue
The blacksmith's shoe|anvil,horse,hammer,iron,fire,nail,spark
The tailor's pins|cuff,hem,cushion,chalk,pant,ouch,seam
The captain's hat|ship,wheel,salute,gold,wave,beard,anchor
The queen's tea|crown,cup,scone,throne,cream,glove,pinky
The king's feast|goblet,roast,jester,crown,bread,toast,hall
The jester's jokes|bells,king,laugh,juggle,hat,trip,rhyme
The giant's kitchen|bones,huge,stew,bowl,ogre,spoon,bread
The elf's workshop|toys,hammer,paint,list,santa,bell,glue
The fairy garden|moss,wings,tiny,door,stone,lamp,dew
The gnome in the garden|beard,red,hat,stone,pipe,elf,grin
The troll bridge|goat,toll,grunt,creek,ugly,stomp,cross
The wishing well|coin,rope,bucket,echo,deep,hope,stone
The genie's lamp|rub,smoke,three,wish,brass,poof,cave
The flying carpet|rug,soar,wind,city,fringe,desert,hold
The witch's pot|stir,newt,bubble,cat,broom,spell,toad
The friendly ghost|boo,sheet,float,wall,shy,white,hello
The mummy's wrap|cloth,tomb,sand,king,moan,curse,gold
The dinosaur egg|crack,nest,big,hatch,claw,warm,baby
The moon rover|dust,wheel,crater,suit,bounce,flag,rock
The space snack|tube,float,juice,crumb,bag,dried,straw
The robot's chores|sweep,beep,fold,battery,lift,oops,whir
The time machine|dial,past,future,spin,clock,flash,lever
The pirate's parrot|squawk,gold,cracker,green,perch,eye,ship
The mermaid's comb|hair,shell,wave,pearl,rock,sing,tail
The cowboy's breakfast|beans,coffee,skillet,bacon,fire,spur,tin
The cowgirl's hat|brim,felt,band,dust,tip,wind,string
The sheriff's star|badge,jail,keys,horse,law,town,boots
`), medium: themeList(`
A farmer's alarm clock|rooster,sunrise,coffee,overalls,tractor,chores,bucket,boots,feeding,daylight
Life of a sheepdog|herding,whistle,pasture,lambs,crouch,border,circle,gate,loyal,collie
Raising chickens|incubator,chicks,brooder,pullet,feathers,coop,eggshell,scratch,roosting,bantam
Raising rabbits|hutch,lettuce,whiskers,bunnies,burrow,clover,nibbling,pellets,angora,thumper
The goat farm|cheese,billy,pasture,fence,horns,kidding,climbing,bleating,nanny,brush
The alpaca ranch|fleece,humming,shearing,halter,yarn,pasture,herd,spitting,mittens,andes
Horse in the stall|bedding,hayrack,bucket,nicker,brushing,halter,latch,fly mask,oats,blanket
A mule on the trail|stubborn,pack,canyon,hooves,saddlebag,braying,steady,switchback,guide,rope
The chicken that crossed the road|traffic,feathers,other side,farmer,squawk,truck,flapping,brave,ditch,joke
Cat on a hot tin roof|ladder,rescue,meowing,fireman,stranded,shingles,sunny,whiskers,nervous,milk
A cat in the window|sunbeam,curtain,birds,tail,perch,napping,chatter,geranium,neighbor,glass
Kitten and the yarn ball|tangled,pounce,rolling,knitting,basket,claws,unravel,playful,paws,needles
Dog on the couch|pillow,snoring,drool,forbidden,cushion,guilty,blanket,sneaky,belly rub,crumbs
Dog at the door|scratch,leash,mailman,barking,welcome,jumping,slipper,wagging,window,doorbell
The puppy class|sitting,staying,treats,clicker,leash,heeling,patience,trainer,chewing,certificate
Search and rescue dogs|scent,tracking,rubble,harness,handler,avalanche,bravery,whistle,training,vest
Sled dog race|huskies,musher,alaska,harness,frozen,trail,booties,howling,nome,blizzard
Animals that change color|chameleon,octopus,squid,flounder,ermine,snow hare,tree frog,cuttlefish,anole,seahorse
Animals with funny noses|elephant,anteater,tapir,pig,proboscis,platypus,aardvark,star mole,swordfish,camel
Animals with long ears|rabbit,donkey,basset,bloodhound,jackrabbit,fennec,elephant,mule deer,goat,spaniel
Animals with armor|armadillo,turtle,crab,lobster,pangolin,rhino,beetle,snail,crocodile,tortoise
Animals that build|beaver,spider,weaver,termite,honeybee,wasp,prairie,ant colony,robin,muskrat
Animals that sleep all winter|groundhog,chipmunk,hedgehog,bear,dormouse,bats,turtle,skunk,box turtle,ladybug
Animals that migrate|geese,monarch,salmon,whales,caribou,swallow,wildebeest,crane,warbler,sea turtle
Animals that glide or fly|bats,eagle,squirrel,owl,dragonfly,falcon,albatross,heron,ladybug,pelican
Animals in fables and proverbs|fox,tortoise,hare,lion,mouse,ant,rooster,crow,wolf,stork,donkey
Animals in the pet parade|parakeet,hamster,goldfish,rabbit,gerbil,ferret,tortoise,kitten,poodle,guinea pig
Animals you meet in the city|pigeon,squirrel,raccoon,sparrow,alley cat,poodle,cockroach,rat,seagull,falcon
Animals you meet in the desert|scorpion,coyote,tortoise,rattler,roadrunner,jackrabbit,lizard,javelina,camel,vulture
Animals you meet in the mountains|cougar,marmot,bighorn,eagle,black bear,chipmunk,elk,mule deer,porcupine,lynx
Animals you meet in the swamp|alligator,heron,bullfrog,turtle,cottonmouth,egret,crawfish,muskrat,mosquito,otter
Animals of the prairie|bison,coyote,badger,pronghorn,meadowlark,gopher,burrow owl,rattler,hawk,jackrabbit
Animals of New England|moose,lobster,chickadee,black bear,puffin,whale,porcupine,loon,beaver,chipmunk
Parrots and their kin|macaw,cockatoo,parakeet,lovebird,conure,cockatiel,budgie,african,amazon,lorikeet
Ducks and geese|mallard,pintail,canada,teal,wood duck,muscovy,gander,bufflehead,gosling,canvasback
Owls of the world|barn owl,snowy,screech,great gray,barred,horned,burrowing,elf owl,hawk owl,pygmy
Bird talk|chirping,warble,hooting,cooing,squawk,tweet,trilling,whistle,cackle,honking
Parts of a bird|feather,beak,talon,crest,wingtip,breast,tail,gizzard,plumage,throat
Parts of a fish|scales,gills,fins,tail,lateral,mouth,eyes,belly,backbone,swim bladder
Parts of an insect|antenna,thorax,abdomen,wings,mandible,six legs,stinger,feelers,eyes,shell
Parts of a flower shop order|dozen,roses,ribbon,card,vase,delivery,tissue,fern,bouquet,daisies
The butterfly house|monarch,nectar,chrysalis,swallowtail,net door,warm air,blossom,landing,wings,painted
The ant farm|tunnels,sand,queen,workers,digging,crumbs,glass,colony,carrying,busy
The worm bin|compost,peelings,newspaper,coffee,wigglers,castings,shredded,moist,garden,darkness
The snail race|slime,finish,slowpoke,shell,lettuce,cheering,chalk,circle,winner,patience
Trees in the yard|dogwood,magnolia,maple,redbud,crepe,sycamore,willow,mimosa,holly,pecan
Trees of the South|magnolia,live oak,pecan,cypress,longleaf,dogwood,palmetto,sweetgum,tupelo,mimosa
Trees of the tropics|coconut,banana,mahogany,banyan,mango,papaya,breadfruit,teak,kapok,rubber
Parts of a garden|trellis,birdbath,gate,border,pathway,bench,arbor,raised bed,fountain,hedge
A moonlit garden|jasmine,moths,silver,shadows,crickets,moonflower,fragrant,bench,quiet,owl
A rose by any name|hybrid,climbing,thorns,petals,fragrance,tea rose,pruning,bouquet,crimson,rosebud
Bulbs to plant in fall|tulip,daffodil,crocus,hyacinth,allium,snowdrop,garlic,iris,lilies,narcissus
Flowers for a wedding|orchid,peony,roses,lilac,gardenia,freesia,hydrangea,baby rose,calla lily
Flowers that smell lovely|gardenia,jasmine,lavender,lilac,hyacinth,honeysuckle,peony,freesia,magnolia,sweet pea
Flowers with people's names|dahlia,zinnia,begonia,magnolia,camellia,lobelia,gardenia,fuchsia,wisteria,poinsettia
Weeds and what they do|dandelion,crabgrass,thistle,ragweed,nettle,chickweed,bindweed,spreading,pulling,plantain
Herbs for the medicine shelf|chamomile,echinacea,mint,ginger,valerian,elderberry,yarrow,garlic,aloe,sage
Salad greens|romaine,spinach,arugula,endive,iceberg,kale,watercress,butterhead,radicchio,cabbage
Kinds of squash|zucchini,butternut,acorn,pumpkin,spaghetti,crookneck,hubbard,pattypan,delicata,kabocha
Kinds of tomato|cherry,roma,beefsteak,heirloom,grape,plum,campari,early girl,brandywine,better boy
Kinds of onion|vidalia,shallot,scallion,leek,red onion,pearl,sweet,yellow,chive,white
Kinds of lettuce and greens to wilt|collards,mustard,turnip,spinach,chard,beet tops,kale,dandelion,escarole,bok choy
Kinds of melon and berries|cantaloupe,honeydew,watermelon,casaba,cranberry,blueberry,elderberry,mulberry,gooseberry,raspberry
Kinds of orange and lemon|navel,tangerine,clementine,mandarin,blood,grapefruit,valencia,kumquat,lime,satsuma
Kinds of grape things|raisin,jelly,juice,vineyard,concord,seedless,cluster,vinegar,arbor,muscadine
Kinds of rice|basmati,jasmine,wild rice,brown,arborio,sticky,fried,pudding,pilaf,long grain
Kinds of egg dishes|omelet,frittata,quiche,poached,scrambled,benedict,deviled,souffle,custard,eggnog
Kinds of sausage|bratwurst,chorizo,salami,pepperoni,kielbasa,bologna,hot dog,andouille,italian,breakfast
Kinds of sandwich|reuben,club,grilled,tuna melt,meatball,submarine,pimento,peanut,pastrami,sloppy joe
Kinds of salad|potato,caesar,chicken,macaroni,cobb,garden,waldorf,egg salad,tuna,coleslaw
Kinds of sauce|marinara,tartar,alfredo,barbecue,pesto,gravy,ketchup,teriyaki,mustard,bechamel
Kinds of cracker and chip|saltine,graham,pretzel,tortilla,oyster,nacho,potato,cheese,matzo,rice cake
Kinds of donut|glazed,jelly,powdered,cruller,chocolate,sprinkled,frosted,cinnamon,cream,maple bar
Kinds of muffin|blueberry,bran,corn,banana,pumpkin,english,chocolate,lemon,poppy seed,cranberry
Kinds of pudding|banana,tapioca,bread,chocolate,butter,rice,vanilla,plum,pistachio,custard
Kinds of jam and jelly|grape,strawberry,apricot,fig,blackberry,peach,pepper,marmalade,raspberry,plum
Kinds of milk|buttermilk,almond,skim,coconut,whole,chocolate,soy milk,goat,powdered,condensed
Kinds of coffee|latte,espresso,mocha,drip,decaf,cappuccino,instant,iced,americano,macchiato
Kinds of sugar and sweetness|brown,powdered,honey,molasses,maple,syrup,agave,caramel,cane,stevia
Chocolate everywhere|fondue,brownie,truffle,cocoa,fudge,milk,dark,kisses,pudding,ganache
Strawberry season|shortcake,basket,jam jar,picking,whipped,sundress,stained,juicy,ripe,pie
Blueberry morning|pancake,muffin,bucket,syrup,bushes,picking,yogurt,purple,cobbler,frozen
Peanut everything|butter,brittle,cookie,boiled,shell,roasted,ballpark,jelly,sundae,circus
Cheese and crackers|cheddar,tray,grapes,pepper,knife,party,toothpick,swiss,salami,olives
Honey do list|mow lawn,fix sink,paint,garbage,light bulb,gutters,hang shelf,wash car,nap later,hammock
Cooking for one|microwave,leftover,skillet,soup,sandwich,tray,freezer,small pot,toaster,quiet
Cooking for a crowd|casserole,chafing,platters,volunteer,apron,doubled,ladle,roaster,servings,lasagna
Cooking over an open fire|skillet,coals,tripod,kettle,smoke,foil,biscuits,stew,sparks,tongs
Cooking in the slow cooker|stew,roast,chili,tender,simmer,brisket,all day,crock,lid,pulled pork
Baking with Grandma|flour,rolling,apron,cinnamon,sifter,pinch,story,cookies,sampling,love
Bread machine|paddle,yeast,crust,timer,loaf,kneading,flour,wheat,aroma,slice
The waffle iron|batter,steam,golden,crisp,syrup,squares,butter,hinge,pecans,beeping
The pressure cooker|steam,valve,beans,hissing,locking,tender,timer,stew,gasket,quick
The kitchen table|homework,bills,coffee,crumbs,talking,chairs,supper,napkins,elbows,prayer
The dinner bell|supper,hungry,porch,ringing,washing,table,hurry,cousins,gravy,blessing
The bread box|biscuits,rolls,crumbs,lid,loaf,heel,bagels,toast,muffins,mouse
The candy dish|licorice,mints,caramel,wrapper,grandma,sneaking,crystal,peppermint,coffee,lid
The lunch lady|hairnet,ladle,tray,smile,pizza,peas,apron,seconds,pudding,milk
Waiting tables|order pad,tips,apron,refill,balance,coffee,smiling,menu,sore feet,kitchen
Short order cook|griddle,spatula,hashbrown,bacon,flipping,ticket,toast,sizzling,apron,egg yolk
The ice box of long ago|ice block,tongs,drip pan,milk,wagon,sawdust,butter,melting,delivery,horse
The corner bakery at dawn|ovens,flour,rolls,warm,window,donuts,apron,trays,pastry,first
The tortilla maker|masa,press,griddle,corn,flour,warm,stack,basket,salsa,lime
The noodle shop|ramen,broth,slurp,bowl,chopstick,scallion,steam,dumpling,soy egg,spicy
The pickle barrel|brine,dill,crunchy,garlic,sour,tongs,cucumber,vinegar,store,mustard
The lemonade business|pitcher,sugar,quarters,sign,customer,ice cubes,squeeze,table,summer,profit
A pancake breakfast fundraiser|firehouse,syrup,griddle,sausage,tickets,volunteer,coffee,donation,butter,folding
A spaghetti dinner fundraiser|meatball,garlic,salad,raffle,tickets,choir trip,parmesan,plates,apron,dessert
A cake walk|music,circle,numbers,prize,frosting,winner,school,stepping,coconut,carnival
A cookie exchange|recipe,dozens,tins,snicker,sharing,ribbon,ginger,platter,neighbors,tasting
A fish sandwich stand|tartar,bread,fryer,lemon,catfish,crispy,hot sauce,pickles,paper,line
Going to the post office|package,stamps,counter,line,zip code,envelope,express,scale,mailbox,certified
Going to the bank|deposit,teller,lobby,savings,drive up,vault,checks,quarters,pen chain,withdraw
Going to the dentist|cleaning,x ray,cavity,rinse,hygienist,mirror,braces,bib,smile,polish
Going to the doctor|waiting,chart,pressure,reflexes,nurse,tongue,scale,checkup,flu shot,insurance
Going to the library|novel,audiobook,card,whisper,due date,shelves,story hour,librarian,return,quiet
Going to the laundromat at midnight|quarters,spinning,fluff,magazine,vending,sleepy,folding,lost sock,neon,warm
Going to the beauty school|shampoo,student,mannequin,scissors,curlers,practice,license,mirror,teacher,discount
Going to the zoo with Grandpa|popcorn,giraffe,bench,peanuts,monkeys,train ride,camera,naps,stories,ice cream
Going to a yard sale|bargain,lamps,records,haggle,puzzles,dishes,quarters,driveway,early,treasure
Going to a concert|tickets,encore,guitar,speakers,crowd,singing,lights,stage,balcony,clapping
Going to a wedding|present,pews,organ,bouquet,cake,dancing,rice,toast,heels,tears
Going to a funeral home|sympathy,flowers,hymn,casserole,memories,tissue,comfort,guest book,prayer,family
Going to a baby shower|diapers,games,blanket,rattle,cake,booties,guessing,stroller,ribbon,advice
Going to a birthday party|balloons,candles,presents,cupcakes,goody bag,singing,clown,hats,games,wishes
Going to a tea room|scones,teapot,gloves,lace,saucer,sugar,chatting,finger,doily,jam pot
Going to a ball game|peanuts,bleachers,foul ball,mascot,cap,anthem,hot dogs,scorecard,cheering,ticket
Going to a play|curtain,program,ushers,lobby,drama,seats,actors,applause,scenery,balcony
Going to a job interview|resume,nervous,handshake,suit,questions,shoes,early,portfolio,smile,salary
Going to an art class|sketching,charcoal,easel,still life,shading,eraser,model,apples,clay,gallery
Going to a cooking class|chopping,apron,tasting,chef hat,recipe,knife,sauce,sizzle,partner,sampling
Going to a dance recital|sequins,tutu,bobby pins,makeup,stage,tap shoes,flowers,nervous,video,bow
Going to a piano recital|sonata,bench,pedals,memorize,duet,bowing,nervous,sheet music,applause,dress
Going to band practice|trumpet,clarinet,tuning,drums,director,spit valve,scales,march,flute,folder
Going to choir practice|soprano,warm ups,hymnal,robes,harmony,tenor,piano,breathing,alto,director
Going to soccer practice|cleats,cones,shin guard,goalie,passing,water,dribble,whistle,orange,drills
Going to summer school|fraction,heat,notebook,reading,bus ride,makeup,teacher,credits,fans,quiz
Going to grandmother's by train|window,sandwich,tunnel,station,porter,waving,whistle,suitcase,cookies,platform
Going to the mountains|cabin,hiking,overlook,pine,chipmunk,stream,trail,jacket,stars,fireplace
Going to the lake|dock,canoe,sunscreen,inner tube,fishing,cooler,swimming,towels,minnow,sunset
Going to the big city|skyline,taxi,subway,crowds,museum,elevator,pigeons,theater,neon,honking
Going to the farm for a week|tractor,hayloft,chickens,milking,pond,creek,biscuits,overalls,chores,kittens
Going on a honeymoon|suitcase,beach,romance,hotel,sunset,postcard,champagne,island,dancing,rings
Going on a cruise for free|contest,winner,buffet,ocean,deck,shuffle,sunscreen,captain,island,surprise
Going on a diet|salad,celery,scale,carrots,exercise,water,grapefruit,cheating,calories,willpower
Going on a treasure hunt|clues,map,shovel,compass,riddle,chest,digging,coins,cave,skeleton
Going on strike|picket,union,signs,contract,chanting,wages,coffee,marching,boss,vote
Going back in time to school|slate,inkwell,lunch pail,bonnet,chalk,recess,woodstove,bell,ruler,penmanship
Going green|recycle,compost,solar,bicycle,reuse,garden,bamboo,rain barrel,planting,cloth bag
Going fast|rocket,cheetah,race car,jet plane,lightning,falcon,bullet,sprinter,motorcycle,greyhound
Going slow|turtle,snail,molasses,traffic,sloth,glacier,stroll,dial up,caterpillar,line
Going up|balloon,elevator,ladder,rocket,escalator,smoke,prices,kite,airplane,climber
Going down|submarine,slide,sinking,anchor,parachute,stairs,raindrop,mineshaft,diving,sunset
Going round and round|carousel,ferris,wheel,planet,record,blender,hula hoop,propeller,whirlpool,dancer
Things in a toolbox drawer at church|hymnals,candles,tape,extension,bulletin,batteries,pencils,matches,keys,crayons
Things in Grandpa's pocket|peppermint,knife,toothpick,change,hankie,watch,keys,comb,receipt,wallet
Things in Mother's apron|clothespin,tissue,thimble,recipe,button,safety pin,string,candy,pencil,coupon
Things in a magician's trunk|rabbit,wand,scarves,cards,mirrors,cape,doves,coins,top hat,smoke
Things in a detective's coat|notebook,magnifier,badge,flashlight,pencil,camera,gloves,disguise,keys,whistle
Things in a nurse's bag|bandage,gloves,scissors,tape,gauze,penlight,swabs,lotion,aspirin,watch
Things in a teacher's closet|stickers,chalk,markers,posters,paper,stapler,puzzles,scissors,snacks,sweater
Things in a cowboy's saddlebag|jerky,rope,canteen,matches,harmonica,beans,bandana,coffee,knife,letters
Things in a pirate's chest|doubloons,pearls,rubies,goblet,crown,dagger,chains,map,silver,necklace
Things in a princess's closet|slippers,gown,tiara,gloves,cloak,ribbons,jewels,fan,pearls,petticoat
Things in a clown's car|horn,balloons,clowns,pies,umbrella,wig,big shoes,bicycle,seltzer,flowers
Things in a scientist's lab coat|goggles,pencil,gloves,notebook,beaker,clipboard,magnet,stopwatch,tweezers,badge
Things in a beauty shop drawer|curlers,brushes,clips,scissors,hair net,foil,comb,bobby pins,spray,polish
Things in a fishing vest|lures,hooks,sinker,pliers,license,line,flies,bobbers,sunscreen,sandwich
Things in a hiker's pack|compass,water,trail mix,map,whistle,poncho,bandage,flashlight,matches,socks
Things in a backpack on Friday|crumpled,homework,banana,library,gym shoes,notes,lunchbox,pencils,permission,sweater
Things in a glove box|maps,napkins,flashlight,insurance,tire gauge,pencil,ketchup,gum,sunglasses,manual
Things in a hope chest|quilt,linens,lace,teacups,photos,cedar,letters,apron,doilies,baby dress
Things in a hotel drawer|bible,stationery,pen,menu,postcard,hair dryer,laundry bag,notepad,phone book,brochure
Things in a time capsule|newspaper,letter,coins,photograph,toy car,map,watch,ticket,stamps,diary
Things in a medicine chest long ago|tonic,liniment,castor oil,salve,iodine,epsom,camphor,powders,bitters,mustard
Things on a dashboard|odometer,radio,heater,clock,gas gauge,compass,vent,cup holder,hula girl,lights
Things on a charm bracelet|heart,key,horseshoe,anchor,clover,butterfly,cross,star,teapot,initial
Things on a mantel|candles,clock,stocking,photo,vase,garland,trophy,figurine,mirror,painting
Things on a nightstand|lamp,bible,glasses,water,alarm clock,tissues,novel,lotion,phone,pills
Things on a porch|rocker,swing,mat,wind chime,ferns,railing,wreath,screen,pumpkin,slippers
Things on a clothesline|sheets,overalls,towels,apron,socks,diapers,quilt,shirts,clothespin,long johns
Things on a bulletin board|thumbtack,calendar,notice,flyer,coupon,photo,schedule,menu,recipe,raffle
Things on a refrigerator door|magnets,drawing,grocery,report,school menu,photos,calendar,coupon,alphabet,postcard
Things on a farm truck|hay bales,feed sack,puppy,rope,toolbox,mud,milk cans,shovel,fence post,chickens
Things on a playground at recess|slide,monkey bar,swings,hopscotch,seesaw,kickball,benches,sandbox,jump rope,tetherball
Things on a teacher's wish list|markers,tissues,pencils,snacks,stickers,quiet,coffee,glue stick,books,patience
Things on a totem of luck|horseshoe,penny,clover,rabbit,wishbone,ladybug,dice,seven,acorn,star
Things under a big oak|acorns,shade,picnic,swing,roots,squirrel,bench,moss,leaves,mushroom
Things under a rock|beetle,worm,salamander,ants,pill bug,centipede,dirt,cricket,snake,roots
Things under a circus tent|sawdust,bleachers,lions,trapeze,clowns,popcorn,ropes,elephant,spotlight,ring
Things behind the couch|dust bunny,popcorn,pencil,cat toy,remote,sock,puzzle,penny,bookmark,candy
Things at the bottom of a purse|lint,pennies,gum,lipstick,receipts,keys,buttons,peppermint,safety pin,crumbs
Things at the bottom of the sea|wreck,anchor,treasure,crabs,sponge,volcano,cables,clams,cannon,starfish
Things at the top of a mountain|snow,flag,eagle,view,clouds,wind,cross,ice,climber,goats
Things that need a key|piano,diary,padlock,car,jail cell,safe,wind up toy,suitcase,mailbox,cabinet
Things that need water|garden,fish,puppy,flowers,rice,boat,pool,soup,ducks,sponge
Things that need patience|puzzle,knitting,fishing,toddler,traffic,sourdough,gardening,chess,waiting,tomatoes
Things that need two people|seesaw,tango,tandem,checkers,wedding,duet,sofa moving,tennis,hug,canoe
Things that need a battery charge|phone,wheelchair,scooter,tablet,laptop,drill,watch,camera,razor,speaker
Things that come in a box|cereal,crayons,tissues,chocolate,shoes,puzzle,matches,pizza,ring,jewelry
Things that come in a can|soup,beans,paint,tuna,soda,corn,peaches,hair spray,chili,sardines
Things that come in a bottle|ketchup,milk,perfume,medicine,shampoo,message,vinegar,genie,glue,lotion
Things that come in a tube|toothpaste,lipstick,ointment,glue,paint,poster,mascara,caulk,cookie,lotion
Things that come in a jar|pickles,honey,fireflies,salsa,jam,mustard,olives,cookies,baby food,cold cream
Things that come in the mail|catalog,birthday,bills,coupons,magazine,package,postcard,letters,seeds,checks
Things that come in threes|wishes,bears,pigs,stooges,strikes,wise men,tricycle,triplets,musketeers,blind mice
Things that come in sevens|dwarfs,days,seas,wonders,continents,sisters,colors,years,notes,brothers
Things that come and go|tides,trains,seasons,visitors,fashions,clouds,hiccups,birds,money,colds
Things that come back|boomerang,swallows,yoyo,echo,spring,comet,hiccups,pigeons,mullets,laundry
Things that crackle and pop|campfire,popcorn,cereal,bacon,fireworks,vinyl,static,leaves,bubble wrap,knees
Things that beep|truck,microwave,pager,scanner,monitor,smoke alarm,washer,robot,oven,game
Things that hum|fridge,bees,choir,dryer,engine,top,mosquito,happy cook,wires,heater
Things that sparkle|sequins,diamond,glitter,snow,champagne,stars,eyes,tinsel,jewelry,sparkler
Things that stretch|rubber,taffy,yoga,elastic,spandex,cats,balloon,slinky,pizza dough,truth
Things that shrink|sweater,wool,ice cube,soap,bacon,balloon,candle,pencil,grandma,spinach
Things that wiggle|worm,puppy,gelatin,loose tooth,fish,toes,tadpole,toddler,caterpillar,hula
Things that roll downhill|snowball,wagon,barrel,tire,marble,bowling,children,skateboard,boulder
Things that stick together|glue,magnets,family,tape,velcro,friends,rice,taffy,burrs,pages
Things that fade|jeans,sunset,photos,memories,curtains,flowers,echo,paint,freckles,ink
Things that fit in your hand|pebble,coin,thimble,acorn,marble,walnut,seashell,lipstick,baseball,chick
Things that fall|leaves,rain,snow,acorns,london,curtain,dominoes,humpty,temperature,stars
The pilgrims' first winter|cabin,cold,hunger,mayflower,sickness,prayer,firewood,harbor,hope,blankets
The Boston Tea Party|harbor,crates,taxes,disguise,colonists,ships,midnight,protest,king george,lantern
Paul Revere's ride|lantern,horse,midnight,steeple,redcoats,warning,lexington,galloping,silver,alarm
Betsy Ross and the flag|needle,stripes,thread,stars,scissors,thirteen,upholster,red cloth,symbol,sewing
Lewis and Clark|canoe,sacagawea,missouri,journal,buffalo,pacific,compass,mountains,trail,portage
The Alamo|crockett,mission,texas,siege,bowie,cannon,courage,travis,san antonio,walls
Riding the orphan train|station,children,brave,suitcase,farms,family,brother,sister,prairie,hopeful
The railroad across America|spikes,golden,tracks,utah,tunnels,workers,sledge,engine,dynamite,telegraph
Life on the frontier|cabin,musket,homestead,candles,quilts,corn,bears,stockade,trading,pioneer
Homesteading on the plains|sod house,prairie,blizzard,claim,plow,windmill,wagon,crops,acres,locusts
The great flood of Johnstown|dam,river,rescue,barton,valley,rain,warning,telegraph,rebuild,survivor
The Wright brothers|glider,kitty hawk,bicycle,propeller,wilbur,orville,engine,sand dunes,ohio,flight
Henry Ford's factory|assembly,model t,wheels,black,wages,detroit,engine,workers,bolts,conveyor
Rosie the Riveter|bandana,factory,welding,airplane,muscle,overalls,poster,rivets,working,victory
Women pilots of wartime|goggles,parachute,texas,cockpit,training,bombers,ferrying,scarf,leather,wings
Letters from a soldier|sweetheart,censored,trench,stationery,miss you,homesick,photo,packages,love,censor
The victory garden|tomatoes,ration,seeds,cabbage,canning,hoeing,poster,backyard,beans,neighbors
The first television in town|antenna,snowy,neighbors,knobs,wrestling,black,white,cabinet,test signal,cartoons
The party line telephone|operator,ringing,gossip,listening,switch,crank,neighbor,hang up,secrets,long short
The milk wagon days|horse,bottles,cream,clinking,porch,ice,morning,route,butter,uniform
The soda jerk|counter,sundae,malt,paper hat,cherry,phosphate,stools,jukebox,straws,whipped
The five and dime|candy,ribbon,buttons,counter,nickels,toys,lunch,perfume,thread,goldfish
The drive-in movie|speaker,popcorn,double,pajamas,blanket,cartoon,windshield,hot dogs,playground,stars
The roller rink|skates,couples,limbo,disco,organ,snack bar,rental,backwards,falling,lights
The mimeograph room|purple,ink,worksheet,drum,crank,smell,stencil,teacher,copies,handout
The typing pool|carbon,ribbon,clacking,keys,speed,eraser,margin,memo,dictation,bell
Hair styles over the years|beehive,bouffant,ponytail,mullet,pageboy,pixie,finger wave,braids,bangs,permanent
Dance crazes|macarena,twist,hustle,mashed,hokey,limbo,moonwalk,jitterbug,chicken,hand jive
Slang your mother used|groovy,far out,swell,hunky dory,nifty,keen,dreamy,square,gee whiz,peachy
Slang from the thirties|moxie,swanky,giggle,gams,dame,copacetic,hooch,jalopy,hotsy,big cheese
Old sayings about weather|red sky,sailor,lightning,halo moon,woolly,ring,crickets,thunder,cows lying,aching
Old sayings about money|penny,saved,earned,trees,fool,rich,wooden,nickel,pocket,burning
Nicknames people get|shorty,slim,red,sparky,peanut,bubba,sugar,sunshine,ace,pumpkin,stretch
Sweet things to call someone|honey,darling,sugar,sweetie,precious,angel,baby doll,dumpling,sunshine,beloved
Silly pet names|snuggles,muffin,fuzzball,waffles,noodle,pickles,biscuit,buttons,peaches,tater tot
Things a parrot might say|hello,cracker,pretty,bird,shut up,good boy,whistle,goodbye,peekaboo,love you
Things a toddler says|mine,again,potty,cookie,uh oh,carry me,puppy,juice,why,my turn,blankie
Things a grandpa says|whiskers,back then,uphill,pull finger,rascal,youngun,sonny,nickel,tarnation,nap time
Things a mother says|wash hands,bedtime,homework,be careful,sweater,manners,love you,clean room,sit still,call me
Things a coach says|hustle,defense,teamwork,run laps,focus,shake hands,good game,again,practice,water
Things a cowboy says|howdy,giddyup,partner,reckon,yonder,whoa,obliged,varmint,maam,sundown
Things a pirate says|ahoy,matey,shiver,timbers,plank,booty,landlubber,avast,scurvy,treasure
Things a ghost says|moaning,rattle,whisper,boo hoo,beware,leave,chains,creak,midnight,attic
Things a genie says|wishes,master,lamp,granted,command,smoke,carpet,forever,bottle,free me
Things a pilot says|altitude,landing,seatbelt,turbulence,weather,captain,cruising,arrival,runway,welcome
Things a waitress says|coffee,refill,special,honey,sugar,hot plate,dessert,check,ketchup,enjoy
Things a teacher says|quiet,pencils,line up,homework,listen,show work,recess,raise hand,spelling,good job
Noises in the night|creaking,owl,cricket,branches,furnace,snoring,train,coyote,dripping,footsteps
Noises on the farm|rooster,tractor,mooing,clucking,windmill,gate,hound,bleating,bell,neighing
Noises in a hospital|beeping,wheels,intercom,slippers,whisper,elevator,cart,cough,baby cry,alarm
Noises in a workshop|hammering,sawing,drilling,sanding,whistling,radio,clanging,scraping,motor,fan belt
Noises at the lake|loon,paddle,motorboat,splash,laughter,bullfrog,dock creak,waves,oars,cricket
Smells that bring memories|cinnamon,coffee,pipe smoke,cut grass,lilac,bread,crayons,perfume,leather,rainstorm
Textures to touch|velvet,sandpaper,silk,gravel,feather,burlap,marble,sponge,tree bark,corduroy
Tastes on the tongue|salty,sour,bitter,sweet,savory,spicy,smoky,tangy,buttery,minty
Shades of purple|lavender,violet,plum,grape,orchid,lilac,mauve,eggplant,indigo,amethyst
Shades of pink|coral,salmon,rose,blush,bubblegum,fuchsia,magenta,flamingo,peach,carnation
Shades of brown|chocolate,chestnut,tan,caramel,mocha,coffee,cinnamon,walnut,rust,mahogany,sienna
Shades of white and gray|ivory,cream,pearl,silver,charcoal,slate,smoke,snow,eggshell,ash,pewter
Crayon box names|periwinkle,burnt,sienna,goldenrod,tickle me,macaroni,cornflower,asparagus,brick red,sea green
Counting in Spanish|uno,cuatro,cinco,siete,ocho,nueve,diez,once,doce,trece,veinte,quince,catorce
Counting in French|quatre,cinq,sept,huit,neuf,onze,douze,treize,quinze,vingt,trente,cent
Saying hello around the world|bonjour,hola,aloha,ciao,guten tag,namaste,shalom,konnichiwa,salaam,jambo,ni hao
Saying goodbye around the world|adios,ciao,sayonara,au revoir,cheerio,farewell,godspeed,toodles,aloha,shalom
Saying thank you around the world|gracias,merci,danke,arigato,mahalo,grazie,obrigado,spasibo,asante,takk du
Family words in Spanish|madre,padre,hermano,hermana,abuela,abuelo,prima,familia,esposa,bebe
Animals in Spanish|perro,gato,caballo,vaca,pollo,conejo,pajaro,tigre,mariposa,tortuga
Foods in Spanish|queso,leche,manzana,arroz,huevo,naranja,carne,azucar,helado,sopa de
Colors in Spanish|rojo,azul,verde,amarillo,blanco,negro,morado,rosado,naranja,marron
Cities in Texas|houston,dallas,austin,el paso,lubbock,amarillo,waco,galveston,laredo,abilene
Cities in Florida|miami,orlando,tampa,key west,pensacola,naples,ocala,sarasota,daytona,lakeland
Cities in California|oakland,fresno,san diego,sacramento,malibu,pasadena,anaheim,monterey,berkeley,burbank
Cities in Tennessee|memphis,nashville,knoxville,franklin,jackson,gatlinburg,cleveland,bristol,columbia,cookeville
Cities in Georgia|atlanta,savannah,augusta,macon,athens,valdosta,albany,marietta,columbus,decatur
Cities in Ohio|cleveland,columbus,dayton,toledo,akron,cincinnati,canton,lima,sandusky,mansfield
Cities in Alabama|mobile,birmingham,huntsville,montgomery,selma,auburn,tuscumbia,florence,dothan,gadsden
Cities in Kentucky and Virginia|louisville,lexington,paducah,richmond,norfolk,roanoke,danville,frankfort,arlington,ashland
Cities in Canada|toronto,montreal,vancouver,ottawa,calgary,halifax,winnipeg,edmonton,quebec,regina
Cities in Mexico|cancun,tijuana,acapulco,oaxaca,puebla,toluca,monterrey,veracruz,merida,tulum
Cities in Italy|rome,venice,florence,naples,milan,pisa,verona,bologna,genoa,palermo
Cities in England|london,liverpool,manchester,oxford,york,bristol,leeds,brighton,bath,cambridge
Islands of Hawaii and the Pacific|maui,oahu,kauai,molokai,lanai,samoa,tonga,guam,fiji,tahiti
The Great Lakes and around them|superior,michigan,huron,erie,ontario,freighter,lighthouse,ferry,whitefish,dunes
Lakes and rivers to fish|okeechobee,champlain,cumberland,tahoe,powell,kentucky,mead,ozark,seneca,norris
Deserts of the world|sahara,mojave,gobi,sonoran,kalahari,atacama,arabian,negev,namib,patagonia
Volcanoes|vesuvius,etna,krakatoa,rainier,kilauea,fuji,pinatubo,lava,crater,eruption,ash cloud
Famous bridges|golden gate,brooklyn,london,tower,mackinac,covered,rialto,sydney,natchez,verrazano
Famous ships|mayflower,titanic,bounty,santa maria,pinta,monitor,merrimack,arizona,lusitania,nautilus
Famous horses|citation,seabiscuit,trigger,silver,man o war,mister ed,black beauty,flicka,traveller,pegasus
Famous bears|yogi,smokey,paddington,baloo,winnie,fozzie,corduroy,berenstain,teddy,gentle ben
Famous mice and rabbits|mickey,minnie,jerry,stuart,peter,velveteen,thumper,bugs,roger,speedy
Famous pigs|wilbur,babe,porky,piglet,miss piggy,arnold,napoleon,petunia,hamlet,olivia
Famous cats|garfield,felix,sylvester,heathcliff,tom,cheshire,morris,salem,puss,bagheera,aslan
Famous twins and pairs|romulus,remus,jacob,esau,romeo,juliet,laurel,hardy,batman,robin,jekyll,hyde
Famous first names in singing|elvis,cher,madonna,dolly,aretha,reba,selena,adele,whitney,shania
Famous last names in country music|cash,williams,lynn,cline,nelson,parton,jones,haggard,twitty,rogers
Songs for a road trip|highway,king,route,country,roads,wheel,truck,sweet home,alabama,freeway
Songs for children|mulberry,wheels,twinkle,itsy,spider,london,bingo,teapot,muffin man,hokey
Songs about places|georgia,tennessee,waltz,new york,kentucky,home,texas,galveston,wichita,memphis
Songs about the moon and stars|moon river,harvest,stardust,blue moon,twinkle,shine on,moondance,starlight,fly me,wish upon
Songs for a campfire sing|kumbaya,clementine,shenandoah,susanna,old joe,michael,sunshine,rounds,guitar,goodnight
Songs for church on Sunday|amazing,rugged cross,blessed,holy,victory,garden,abide,anchor,higher,jordan
Songs for Christmas Eve|silent,tidings,manger,midnight,shepherds,three kings,bells,noel,holy night,merry
Songs for a patriotic day|america,beautiful,banner,yankee,doodle,dixie,liberty,anthem,battle,hymn,taps
Playing the harmonica|reed,blues,breath,pocket,bending,campfire,cupped,train sound,chrome,tremolo
Playing the banjo|strings,bluegrass,picking,claw,hammer,drumhead,thumb,frets,strum,capo
Playing the drums|cymbal,snare,sticks,pedal,throne,rolls,solo,beat,tom tom,brushes
Playing the violin|bow,rosin,strings,chin rest,vibrato,scroll,bridge,tuning,sonata,fiddle
Playing the accordion|bellows,buttons,polka,keyboard,strap,squeeze,zydeco,waltz,reeds,oompah
Playing the autoharp and dulcimer|strings,chord bar,strum,felt,mountain,folk,picks,hymn,quill,melody
Playing bridge with friends|trump,bidding,dummy,partner,tricks,rubber,slam,suit,snacks,shuffle
Playing dominoes with Grandpa|boneyard,double,spinner,score,five,rocking,shuffle,porch,peppermint,winner
Playing marbles for keeps|shooter,cat eye,aggie,circle,knuckle,thumb,steelie,pouch,dirt,winner
Playing cornhole|beanbag,board,slide,tailgate,toss,score,partner,cooler,backyard,cheering
Playing volleyball at the beach|spike,serve,bump,towel,sunscreen,dive,rally,sunny,score
Playing miniature golf|windmill,putter,dinosaur,waterfall,pencil,score,bridge,colored,clown,tunnel
Playing pickleball|paddle,kitchen,serve,court,volley,dink shot,doubles,sneakers,net post,rally
Playing ping pong|paddle,table,spin,serve,basement,smash,bounce,net,match point,quick
Playing badminton|shuttle,racket,net,birdie,serve,backyard,smash,feathers,rally,summer
Playing horseshoes|ringer,stake,clang,leaner,pit,sand,toss,points,uncle,iced tea
Playing goalball|bells,eyeshade,diving,throw,silence,court,tape lines,block,team,floor
Playing beep baseball|beeping,buzzing,base,helmet,pitcher,spotter,blindfold,run,team,cheer
Running a race by guide rope|tether,partner,sprint,finish,trust,stride,lane,medal,training,voice
Lifting weights|barbell,bench,spotter,squat,plates,reps,curls,chalk,grip,mirror,grunting
Riding a tandem bike|captain,stoker,pedals,helmet,balance,coasting,breeze,trail,signals,two seats
Riding a city bus|driver,fare,transfer,pole,stop cord,seats,schedule,announce,aisle,umbrella
Riding an elevator|buttons,lobby,doors,music,ding,floor,basement,mirror,waiting,penthouse
Riding in a parade|convertible,waving,candy,float,banner,sash,horses,crowd,confetti,trumpet
Riding in the back of a truck|breeze,cousins,sunburn,dusty,bumping,dog,laughing,tailgate,hair,field
Riding a camel|hump,saddle,desert,swaying,guide,pyramid,kneeling,rope,scarf,spitting
Riding a roller coaster|screaming,loops,lap bar,climb,plunge,hands up,stomach,photo,tickets,dizzy
Riding a mechanical bull|bucking,saddle,rope,mattress,spinning,cowboy hat,laughing,seconds,falling,grip
Being a mail carrier|satchel,route,dogs,mailbox,rain,uniform,letters,walking,packages,truck
Being a farmer's wife|garden,canning,chickens,supper,laundry,quilts,tractor,biscuits,sunrise,children
Being a hairdresser|scissors,curlers,gossip,cape,coloring,shampoo,mirror,styling,perm rods,tips
Being a bus driver|route,mirror,steering,traffic,stops,children,brakes,schedule,horn,uniform
Being a librarian|catalog,shelving,whisper,stories,stamps,novels,research,glasses,computer,overdue
Being a piano tuner|strings,hammers,wrench,listening,pitch,octave,fork,pedals,felt,middle c
Being a beekeeper's helper|veil,smoker,gloves,honey,frames,stings,swarm,clover,jars,brave
Being a night watchman|flashlight,keys,coffee,quiet,hallway,rounds,radio,footsteps,badge,sunrise
Being a midwife|birth,towels,kettle,breathing,mother,swaddle,lantern,newborn,calm,midnight
Being a shepherd|staff,flock,pasture,wolves,lambs,hillside,sling,counting,stars,wandering
Being a sailor|anchor,knots,tattoo,hammock,deck,harbor,compass,uniform,stormy,swabbing
Being a judge at the fair|ribbons,tasting,pies,quilts,clipboard,jam,scoring,smiling,livestock,pickles
Being a stand up comic|microphone,jokes,stool,laughter,heckler,spotlight,timing,punch line,brick wall,nervous
Being a magician's helper|sequins,vanish,smiling,box,doves,sawed,curtain,scarves,secret,applause
Being a wedding singer|ballad,slow dance,tuxedo,requests,microphone,first dance,cake,toast,keyboard,polka
Being a storyteller|voices,once,pause,dragon,gesture,children,ending,whisper,hero,campfire
Being a weather reporter|radar,umbrella,storm,map,forecast,wind,camera,sunshine,warning,degrees
Being a zookeeper|feeding,keys,shovel,elephant,buckets,gloves,penguins,cleaning,boots,snakes
Being a lifeguard|whistle,tower,sunscreen,rescue,swimmer,chair,flags,float,watching,waves
Being the oldest child|babysit,bossy,chores,example,first,sharing,driving,helper,leader,blamed
Being the youngest child|spoiled,outgrown,tattle,baby,cute,tagalong,last,giggles,excuses,favorite
Being left handed|scissors,smudge,notebook,baseball,spiral,elbow,guitar,can opener,special,desk
Being a twin|matching,mixed up,sister,secrets,sharing,birthday,mirror,trading,double,brother
Being a grandmother|cookies,spoiling,photos,hugging,rocking,stories,knitting,babysit,presents,wisdom
Being blind and proud of it|braille,cane,guide dog,talent,voice,courage,listening,traveler,reader,confident
Being brave at the doctor|needle,deep breath,sticker,nurse,hold hand,bandage,lollipop,counting,mother,finished
Being kind to neighbors|casserole,shovel,borrow,wave,visiting,cookies,listening,errands,flowers,helping
Being thankful|family,health,friends,home,sunshine,prayer,food,music,laughter,mercy
Being late|excuses,traffic,running,alarm,tiptoe,apology,missed,sweating,clock,red face
Being in love|hearts,blushing,flowers,letters,holding,dancing,poetry,sighing,moonlight,kisses
Being silly on purpose|faces,giggling,wiggle,costume,dancing,pillow,jokes,cartwheel,nonsense,singing
Making a quilt|squares,batting,stitching,binding,cotton,pattern,thimble,frame,basting,corners
Making a birdhouse|hammer,nails,cedar,roof,perch,paint,sandpaper,measure,hole saw,wrens
Making a scarecrow|straw,flannel,overalls,buttons,stuffing,hat,broomstick,twine,gloves,garden
Making a scrapbook of the baby|footprint,photos,hospital,first tooth,ribbon,stickers,lock hair,bracelet,pink,caption
Making a pinata|newspaper,balloon,paste,crepe,candy,string,layers,drying,paint,scissors
Making a gingerbread house|icing,gumdrops,roof,walls,licorice,chimney,patience,candy cane,molasses,snow
Making valentines|doilies,glitter,hearts,glue stick,lace,scissors,poem,envelope,red paper,stickers
Making sausage and hash|grinder,spices,casing,onion,potato,skillet,pepper,smoke,links,sage
Making homemade ice cream|crank,rock salt,cream,vanilla,bucket,peaches,ice,paddle,frozen,sugar
Making a snow fort|blocks,shovel,tunnel,mittens,walls,packing,snowball,bucket,flag,frozen
Making a phone call long ago|rotary,operator,receiver,party line,cord,booth,dime,ringing,busy,collect
Making friends at a new church|visitor,coffee,hymnal,handshake,potluck,greeter,name tag,smiling,bible,donuts
Making wishes|candle,star,penny,wishbone,dandelion,genie,eyelash,fountain,rainbow,clover
Making music with kitchen things|spoons,pots,lids,washboard,glasses,jug,comb,bottles,whisk,bucket
Making a bed properly|corners,pillow,blanket,tucking,sheets,smooth,quilt,mattress,fluffing,spread
Making shadow puppets|hands,rabbit,wall,lamp,wolf,fingers,bird,sheet,giggles,butterfly
`), challenging: themeList(`
Long words that start with A|adventure,astonish,alphabet,ambulance,asparagus,acrobat,avalanche,architect,astronomy,anniversary,applause,artichoke,admiral,abundance
Long words that start with B|butterscotch,blanket,bicycle,backpack,bluebonnet,boulevard,brilliant,buccaneer,balcony,bracelet,barometer,binoculars,beautiful,bookkeeper
Long words that start with C|chandelier,caterpillar,cinnamon,celebration,crocodile,chimney,cucumber,calendar,compass,curiosity,cathedral,confetti,champion,clarinet
Long words that start with D|daffodil,dragonfly,dictionary,dynamite,daughter,discovery,dalmatian,diamond,delicious,dominoes,dumpling,democracy,doorbell,destiny
Long words that start with E|elephant,evergreen,envelope,enchanted,emerald,escalator,equator,energetic,earthquake,eyebrow,exercise,electricity,elegance,explorer
Long words that start with F|firefly,fountain,fantastic,flamingo,fireplace,furniture,festival,feather,friendship,forgiveness,factory,flannel,forecast,fragrance
Long words that start with G|grasshopper,gingerbread,gondola,gratitude,guitar,geography,gymnasium,glacier,grandfather,governor,generous,gazebo,gardenia,giraffe
Long words that start with H|hippopotamus,hurricane,harmonica,handkerchief,hospital,honeysuckle,hopscotch,horizon,helicopter,hollyhock,happiness,hammock,hickory,humorous
Long words that start with I|imagination,independent,invitation,icicle,island,iceberg,instrument,inventor,innocent,important,identical,ivory tower,intuition,incredible
Long words that start with J|jellyfish,jubilee,javelin,jigsaw,juggler,jasmine,jukebox,jewelry,journey,justice,jackrabbit,jambalaya,juniper,january
Long words that start with K|kangaroo,kaleidoscope,kitchen,kingdom,kindness,knapsack,kerosene,keyboard,kilometer,kingfisher,kettledrum,knowledge,kentucky,kimono
Long words that start with L|lighthouse,lavender,lemonade,laughter,ladybug,lollipop,leopard,lullaby,library,lightning,limousine,locomotive,lobster,labyrinth
Long words that start with M|marmalade,mountain,magnolia,mushroom,mystery,mermaid,moccasin,marshmallow,melody,microphone,mosquito,mandolin,museum,magnificent
Long words that start with N|nightingale,necklace,nutcracker,november,narrator,navigate,nonsense,nostalgia,newspaper,nineteen,nectarine,neighbor,noodle,nautical
Long words that start with O|octopus,orchestra,overalls,ostrich,optimist,oatmeal,obstacle,observatory,october,oxygen,opinion,orchard,original,organize
Long words that start with P|pineapple,parachute,penguin,porcupine,peppermint,pumpkin,pajamas,pyramid,promise,piccolo,paintbrush,picnic,platypus,puzzle
Long words that start with R|raspberry,rainbow,rhinoceros,rooster,restaurant,ribbon,rutabaga,railroad,recipe,remember,romance,radiator,raincoat,rebellion
Long words that start with S|strawberry,sunflower,skeleton,saxophone,submarine,squirrel,snowflake,sandwich,spaghetti,scissors,surprise,sapphire,symphony,suitcase
Long words that start with T|telescope,tambourine,thunderstorm,tangerine,treasure,trampoline,turquoise,toboggan,trombone,tomorrow,tornado,teaspoon,thimble,toothbrush
Long words that start with U and V|umbrella,universe,unicorn,ukulele,unusual,vacation,volcano,vegetable,valentine,violin,victory,vineyard,ventriloquist,velvet
Long words that start with W|watermelon,windmill,waterfall,wheelbarrow,wildflower,whirlpool,wonderful,woodpecker,windshield,wilderness,whistle,waffle,wishbone,wardrobe
Words that end in ment|excitement,apartment,government,basement,instrument,ornament,monument,agreement,argument,pavement,treatment,statement,enjoyment,regiment
Words that end in ness|happiness,kindness,darkness,goodness,sweetness,laziness,stillness,forgiveness,silliness,boldness,sadness,thickness,wilderness,likeness
Words that end in ful|beautiful,colorful,playful,cheerful,graceful,powerful,thankful,wonderful,peaceful,hopeful,careful,handful,faithful,delightful
Words that end in less|fearless,homeless,priceless,careless,endless,spotless,sleepless,harmless,tireless,wireless,restless,seamless,painless,speechless
Words that end in ship|friendship,leadership,hardship,battleship,scholarship,courtship,membership,township,ownership,starship,worship,internship,sportsmanship,kinship,steamship
Words that end in hood|childhood,motherhood,neighborhood,fatherhood,falsehood,sisterhood,brotherhood,knighthood,likelihood,adulthood,sainthood,robin hood,livelihood,boyhood
Words that end in able|comfortable,washable,lovable,vegetable,adorable,breakable,reliable,enjoyable,valuable,huggable,laughable,portable,agreeable,believable
Words that end in ing but are things|building,ceiling,pudding,clothing,lightning,dumpling,wedding,painting,evening,railing,stocking,duckling,earring,filling
Words that end in er that people are|teacher,carpenter,gardener,painter,farmer,photographer,drummer,lawyer,plumber,waiter,butcher,ranger,jeweler,manager
Words that end in ist|pianist,dentist,florist,scientist,optimist,novelist,cartoonist,violinist,tourist,chemist,organist,motorist,stylist,botanist
Words that begin with sun|sunflower,sunshine,sunburn,sunrise,sunglasses,sunbeam,sunday,sunroof,sundial,sunscreen,sunset,sunbathe,sundress,sunporch,sunlight
Words that begin with water|waterfall,watermelon,watercolor,waterproof,waterwheel,waterfront,waterlogged,watering can,water lily,water tower,water skis,watercress,waterbed,waterway,watertight
Words that begin with butter|butterfly,buttercup,butterscotch,buttermilk,butternut,butterfat,butter knife,butter dish,butterball,buttercream,butterbean,butter churn,butterfinger,butterfish
Words that begin with snow|snowflake,snowball,snowplow,snowshoe,snowstorm,snowman,snowdrift,snowfall,snowmobile,snowbird,snow angel,snowbank,snow cone,snowsuit,snow goose
Words that begin with fire|firefly,fireplace,fireworks,firehouse,fireproof,firewood,fireman,firecracker,fireside,fire drill,fire engine,firelight,firebird,fire escape
Words that begin with star|starfish,starlight,stargazer,starship,starboard,starburst,stardust,starling,startled,starving,starter,star fruit,starstruck,starchy
Words that begin with moon|moonlight,moonbeam,moonstone,moonwalk,moonflower,moonshine,moonrise,moon river,moon landing,moon pies,moonlit,moon base,moonraker,moon dust,moonscape
Words that begin with black and blue|blackbird,blueberry,blackboard,bluebell,blacksmith,bluebird,blackberry,blue jeans,blackout,bluegrass,blueprint,blacktop,blue ribbon,black bean
Words that begin with hand and foot|handshake,football,handlebar,footprint,handmade,footstool,handwriting,footnote,handcuffs,footbridge,handbag,foothill,handstand,footlights
Words that begin with over and under|overalls,underwear,overcoat,underground,overflow,undertake,overhead,underwater,overpass,underdog,overnight,underline,overboard,undercover
Words with a pet inside|catalog,dogwood,caterpillar,hot dog stand,cathedral,doghouse,category,dogmatic,caterer,bulldog,vacation,cattail,locate,watchdog
Words with a number inside|listen,canine,freight,often,tone deaf,lonesome,attention,weighty,someone,kitten,stonework,network,tentacle,everyone,phoneme
Words with a color inside|greenhouse,redwood,bluebird,evergreen,blackmail,goldfish,silverware,whitewash,pinkie,brownie,orangeade,grayling,violet sky,tangerine
Words with five vowels or more|education,equation,cauliflower,automobile,encouraging,evacuation,dialogue,cooperation,unquestioned,reputation,auctioneer,unbelievable,questionable,housekeeping
Words with a silent G or H|knight,honest,foreign,rhythm,daughter,campaign,ghostly,assign,sleigh,rhubarb,exhibit,design,neighbor,vehicle
Words with two of the same letter at the start and end|kayak,level,rotator,health,window,arena,trumpet,dreamed,excuse,throat,yesterday,roller,shoes,tablet
Words that are hard to spell|necessary,rhythm,embarrass,occurred,separate,definitely,millennium,conscience,restaurant,calendar,cemetery,mischievous,lieutenant,pharaoh
Words that are hard to say|worcester,squirrel,anemone,colonel,specific,rural,statistics,synonym,phenomenon,sixth,brewery,isthmus,cinnamon,february
Words that sound sleepy|slumber,drowsy,lullaby,dreaming,snoozing,hammock,pillow,twilight,yawning,cozy blanket,moonlight,quiet hush,murmur,nightgown
Words that sound delicious|buttery,chocolate,caramelized,cinnamon,sizzling,toasted,creamy,crunchy,honeyed,savory,simmered,velvety,succulent,frosted
Words that sound important|magnificent,official,ambassador,majesty,certified,executive,honorable,distinguished,commander,excellency,chancellor,ceremony,dignified,supreme
Words that sound spooky|shadowy,whisper,moaning,graveyard,midnight,phantom,creaking,sinister,eerie fog,haunted,skeleton,shivering,cobweb,mysterious
Words that sound like summer|sunshine,barbecue,popsicle,lemonade,barefoot,swimming,fireflies,hammock,sprinkler,watermelon,sandcastle,vacation,crickets,porch swing
Words that sound like winter|snowflake,fireplace,mittens,icicles,blizzard,toboggan,frostbite,evergreen,sleigh bells,cocoa mug,shivering,snowdrift,scarves,january
Words that sound like spring|blossom,daffodil,puddles,hatchling,showers,bumblebee,tulips,rainbow,butterfly,planting,robin song,meadow,sprouting,umbrella
Words for a good cook|recipe,measuring,tasting,seasoning,simmering,generous,patience,apron,creative,skillet,homemade,delicious,organized,leftovers
Words for a good mother|patient,comforting,nurturing,strong,protective,listening,forgiving,laughing,bedtime,sacrifice,unselfish,encouraging,gentle,cuddling
Words for a good teacher|inspiring,patient,prepared,encouraging,curious,fairness,creative,listening,knowledge,humorous,organized,caring,motivating,dedicated
Words for a true hero|courageous,selfless,humble,determined,protector,honest,fearless,rescuer,loyalty,noble,sacrifice,strength,generous,resilient
Words for a great adventure|expedition,discovery,journey,danger,treasure,courage,wilderness,compass,explorer,unknown,backpack,survival,lantern,horizon
Words for a stormy sea|tempest,lightning,thunder,whitecaps,capsize,swelling,gale force,lifeboat,tossing,foghorn,anchor,rigging,seasick,shipwreck
Words for a quiet morning|sunrise,birdsong,coffee,stillness,slippers,newspaper,dewdrops,prayer,rocking chair,golden light,stretching,breeze,journal,kettle
Words for a busy day|schedule,errands,appointment,hurrying,deadline,traffic,telephone,laundry,groceries,meeting,juggling,checklist,carpool,exhausted
Words for a broken heart|lonesome,teardrops,farewell,memories,sorrow,goodbye,aching,letters,sad songs,regretful,mending,forgotten,ice cream,photograph
Words for a fresh start|beginning,sunrise,resolution,clean slate,hopeful,courage,rebuild,tomorrow,blank page,promise,discover,renewal,confidence,first step
Words for thunder and lightning|rumbling,flashing,crackling,electric,booming,striking,brilliant,startling,bolts,downpour,rolling,windows,power outage,shelter
Words for shining|glittering,sparkling,gleaming,radiant,luminous,shimmering,twinkling,glowing,dazzling,brilliant,polished,lustrous,beaming,flickering
Words for tasting bad|disgusting,revolting,bitter,rancid,moldy,sickening,spoiled,rotten,horrible,yucky,soapy,burnt,unpleasant,stale bread
Words for being lost|wandering,confused,compass,directions,backtrack,wrong turn,unfamiliar,circling,stranded,landmarks,map reading,bewildered,detour,searching
Words for being rich|wealthy,millionaire,prosperous,affluent,fortune,loaded,inheritance,mansion,limousine,luxury,investments,diamonds,yachting,privileged
Words for being sick of something|fed up,annoyed,exasperated,irritated,frustrated,aggravated,weary,disgusted,impatient,grouchy,bothered,tiresome,complaining,enough
Words for being ready|prepared,equipped,organized,waiting,packed,rehearsed,focused,confident,stretched,willing,assembled,primed,eager,checklist
Words for being shy|bashful,timid,reserved,blushing,whispering,hesitant,quiet,modest,withdrawn,nervous,tongue tied,hiding,sheepish,wallflower
Mark Twain's Mississippi|huckleberry,steamboat,tom sawyer,hannibal,riverboat,becky thatcher,raft ride,whitewash,jumping frog,connecticut,injustice,cave lantern,samuel,missouri
Huckleberry Finn|riverboat,runaway,friendship,widow douglas,freedom,disguise,cornmeal,mississippi,feuding,thunder,campfire,island,canoe trip,conscience
Moby Dick|harpoon,white whale,captain,ishmael,queequeg,pequod,nantucket,obsession,sailors,starbuck,lantern,voyage,blubber,coffin
Jane Eyre|governess,thornfield,rochester,orphan,lowood,attic,candlelight,moorland,wedding veil,boarding,secret,proposal,gateshead,inheritance
Wuthering Heights|heathcliff,catherine,moors,revenge,yorkshire,storm,lockwood,ghostly,window,grange,passion,nelly dean,hareton,brooding
Pride and Prejudice|elizabeth,mister darcy,pemberley,netherfield,ballroom,bennet,proposal,longbourn,wickham,collins,sisters,carriage,bingley,meryton
Sense and Sensibility|elinor,marianne,dashwood,willoughby,brandon,ferrars,cottage,inheritance,heartbreak,london,devonshire,pianoforte,ringlet,secret
Oliver Twist|orphanage,fagin,pickpocket,bill sikes,gruel,workhouse,london,brownlow,dodger,nancy girl,handkerchief,more please,bumble,locket
Great Expectations|havisham,estella,convict,magwitch,blacksmith,wedding cake,joe gargery,jaggers,cobwebs,gentleman,marshes,benefactor,london,clocks
A Tale of Two Cities|guillotine,lucie,knitting,defarge,bastille,revolution,london,sydney carton,prison,shoemaker,darnay,sacrifice,paris streets,manette
David Copperfield's story|micawber,peggotty,uriah heep,aunt betsey,steerforth,yarmouth,agnes,london,boarding,schoolboy,bottles,murdstone,ham and emily,donkeys
Frankenstein's night|laboratory,lightning,creature,victor,arctic,candle,loneliness,mary shelley,mountains,experiment,villagers,geneva,electricity,sorrow
Dracula's castle|transylvania,garlic,coffin,van helsing,harker,bat wings,midnight,mirror,sharpened,carriage,wolves,whitby,castle,sunrise
Doctor Jekyll and Mister Hyde|potion,london fog,laboratory,utterson,disguise,transform,midnight,mirror,secret door,servant,stevenson,cane,confession,double life
A trip with H. G. Wells|traveller,future,morlocks,underground,lever,matches,weena,sphinx,victorian,dinner guests,crystal,darkness,century,flowers
The War of the Worlds|martians,cylinder,heat ray,tripod,london,invasion,panic,bacteria,red weed,narrator,ruins,artillery,woking,survival
Twenty Thousand Leagues Under the Sea|nautilus,captain nemo,giant squid,harpoon,submarine,aronnax,conseil,ned land,coral kingdom,atlantis,whirlpool,pearls,porthole,voyage
Robinson Crusoe|shipwreck,footprint,parrot,goatskin,island,stockade,calendar,rescue,umbrella,friday,tobacco,solitude,canoe,gunpowder
Swiss Family Robinson|shipwreck,treehouse,ostrich,pineapple,coconut,rope ladder,inventions,brothers,pirates,sugar cane,grotto,island home,turtle,telescope
Gulliver's Travels|lilliput,giants,tiny ropes,shipwreck,voyage,floating,island,emperor,horses,brobdingnag,miniature,surgeon,language,swift
The Three Musketeers|d'artagnan,athos,porthos,aramis,cardinal,richelieu,swordfight,diamonds,queen anne,milady,paris,horseback,friendship,tavern
The Count of Monte Cristo|dungeon,treasure,revenge,escape,edmond,mercedes,disguise,marseille,sailor,prisoner,abbe faria,tunnel,fortune,poison
The Hunchback of Notre Dame|quasimodo,esmeralda,cathedral,bell ringer,gargoyles,frollo,paris,sanctuary,phoebus,tambourine,goat djali,gringoire,towers,festival
Les Miserables|valjean,cosette,javert,fantine,barricade,candlesticks,bishop,gavroche,sewers,paris,bread loaf,marius,prisoner,mercy
Don Quixote|windmills,sancho panza,rocinante,armor,dulcinea,knighthood,la mancha,adventure,donkey,chivalry,spanish,barber basin,dreamer,giants
The Iliad and the Odyssey|achilles,odysseus,trojan horse,cyclops,penelope,helen,sirens,ithaca,hector,circe,sacrifice,chariot,telemachus,agamemnon
The Arabian Nights|scheherazade,aladdin,sinbad,magic lamp,ali baba,genie,forty thieves,sultan,flying carpet,bazaar,open sesame,palace,stories,merchant
Black Beauty|stable,bearing rein,ginger,merrylegs,london cab,carriage,kindness,pasture,groom,anna sewell,harness,blaze,colthood,meadow
Heidi of the Alps|grandfather,goat peter,mountain,edelweiss,clara,frankfurt,wheelchair,toasted cheese,hayloft,fir trees,homesick,swiss,snowy,wildflowers
Pollyanna's glad game|optimist,aunt polly,crutches,gladness,orphan,prisms,vermont,jimmy bean,missionary,rainbow,pendleton,attic room,smiling,ladies aid
Rebecca of Sunnybrook Farm|stagecoach,parasol,aunts,pink gingham,riverboro,poetry,schoolhouse,brick house,soap selling,emma jane,miranda,graduation,willow,maine
The Velveteen Rabbit|nursery,skin horse,stuffed,fairy tears,real love,boy's bed,scarlet fever,garden,christmas,sawdust,whiskers,bonfire,shabby,velvet
The Wind in the Willows|mister toad,badger,mole end,ratty,riverbank,motorcar,picnic,wild wood,weasels,caravan,rowboat,toad hall,washerwoman,prison
Peter Rabbit's garden|mcgregor,flopsy,mopsy,cottontail,blue jacket,radishes,lettuce,wheelbarrow,chamomile,sparrows,watering can,gooseberry,slippers,scarecrow
Winnie the Pooh's woods|honeypot,piglet,eeyore,christopher,hundred acre,tigger,balloon,kanga,poohsticks,heffalump,thistles,owl's house,rabbit,bridge
Mary Poppins comes to tea|umbrella,carpetbag,chimney,jane banks,michael,east wind,penguins,spoonful,nursery,bird woman,merry,cherry tree,tuppence,magical
The Little Prince|asteroid,baobab,rose thorns,pilot,drawing,sheep box,lamplighter,snake,fox friend,desert,sunset,volcanoes,geography,stars
The Jungle Book|mowgli,bagheera,shere khan,kipling,wolf pack,elephants,monkey people,baloo,python,panther,mongoose,rikki,cobra,law of jungle
Just So Stories|elephant's,crocodile,leopard,camel hump,rhinoceros,armadillo,kipling,alphabet,butterfly,limpopo,cat walked,whale throat,best beloved,kangaroo
Uncle Wiggily and other old friends|raggedy ann,peter pan,rabbit,mother goose,little bear,bobbsey,paddington,babar,curious,madeline,corduroy,pinocchio,clifford,frog and toad
Langston Hughes and the Harlem Renaissance|harlem,poetry,jazz rhythm,hurston,cotton club,ellington,dreams,blues,mckay,bessie smith,painters,broadway,zora neale,cullen
Poems of Emily Dickinson|amherst,hope feathers,white dress,slant,carriage,sunset,bees,solitude,envelope,clover,eternity,butterfly,dashes,nobody
Poems of Robert Frost|snowy woods,birches,mending wall,fire and ice,miles to go,apple picking,farmhouse,new england,two roads,vermont,stone fence,pasture,hired man,horse bells
Poems of Edgar Allan Poe|raven,nevermore,annabel,midnight,chamber,lenore,tapping,kingdom,bells,dreary,moonbeams,sorrow,plutonian,gothic
Poems for children by Stevenson|shadow,lamplighter,bed in summer,pirate story,windy nights,swing,counterpane,land of nod,foreign,my kingdom,railway,garden,friendly cow,travel
Longfellow's poems|hiawatha,evangeline,paul revere,village,blacksmith,midnight ride,children's,gitche gumee,wampum,chestnut,minnehaha,courtship,standish,wreck
The Book of Genesis|abraham,isaac's well,noah's ark,eden,rebekah,jacob's ladder,rainbow,creation,babel tower,serpent,joseph,egypt,covenant,benjamin
The Book of Judges|gideon,samson,deborah,delilah,jephthah,fleece,trumpets,barak,tent peg,philistine,riddle,pitchers,sisera,midianites
The life of King David|shepherd,goliath,jonathan,bathsheba,harp player,psalmist,jerusalem,absalom,bethlehem,slingshot,king saul,nathan,anointed,mephibosheth
The wisdom of Proverbs|understand,hasty words,honeycomb,knowledge,foolish,instruction,righteous,virtuous,rubies,discretion,gentle answer,diligent,correction
The Sermon on the Mount|beatitudes,peacemakers,meek,blessed,salt of earth,lampstand,sparrows,lilies,treasures,golden rule,narrow gate,sandy land,merciful,daily bread
The Lord's Prayer|hallowed,kingdom,heaven,daily bread,forgive,trespasses,temptation,deliver,glory,forever,father,power,earth,thy will
The Christmas story in Luke|caesar,bethlehem,swaddling,manger,shepherds,multitude,joseph,mary's song,elisabeth,zacharias,gabriel,good tidings,treasured,simeon
The last week of Jesus|hosanna,palm branches,upper room,gethsemane,garden,pilate,barabbas,calvary,thorn crown,thieves,tombstone,supper,washing feet,rooster crow
The early church in Acts|pentecost,upper room,tongues,stephen,damascus,barnabas,cornelius,prison,silas,lydia's house,philip,ethiopian,shipwreck,missionary
Letters of Paul|corinthians,ephesians,romans,galatians,philippians,colossians,timothy,philemon,titus,grace,charity,armor,thorn,thanksgiving
People Jesus healed|bartimaeus,jairus,centurion,paralytic,lazarus,blind man,ten lepers,withered hand,peter's wife,deaf man,nobleman,woman's hem,bethesda
Food in the Bible|cakes,honey,manna,figs,pomegranate,barley,unleavened,lentils,olives,quail,fishes,locusts,cucumbers,grapes,loaves
Animals in the Bible|donkey,locust,camel,lions,serpent,sheep,raven,sparrow,great fish,behemoth,leviathan,leopard,eagles,lambs,scapegoat
Inside a living cell|nucleus,membrane,cytoplasm,ribosome,chromosome,protein,enzyme,vacuole,chloroplast,mitosis,organelle,golgi body,cell wall,genetic
The brain and the nerves|cerebrum,cerebellum,memory,synapse,neurons,reflex,spinal cord,hemisphere,thinking,language,emotion,balance,electrical,hypothalamus
The heart and the blood|ventricle,atrium,arteries,capillary,pulse,platelets,plasma,valves,hemoglobin,circulation,oxygen,heartbeat,vessels,pressure
Breathing in and out|windpipe,bronchial,diaphragm,nostrils,oxygen,inhale,exhale,larynx,alveoli,carbon,throat,coughing,chest cavity,sneeze
What happens to your supper|stomach,intestine,esophagus,saliva,swallow,enzymes,pancreas,gallbladder,liver,chewing,nutrients,appendix,vitamins,absorption
How the eye works|retina,cornea,optic nerve,pupil,eyelashes,tears,eyelid,focus,lenses,iris color,blinking,rods and cones,nearsighted,peripheral
Louis Braille's gift|raised dots,alphabet,fingertips,six dot cell,coupvray,paris school,slate,stylus,reading,musician,organist,literacy,independence,night writing
On the operating table|surgeon,scalpel,anesthesia,sterile,gloves,forceps,recovery,sutures,incision,monitors,masked,transplant,nurse,bright lights
The old country doctor|house call,black bag,stethoscope,horse and buggy,tonic,thermometer,midnight,midwife,castor oil,poultice,quinine,bedside,splint,chickens
Great discoveries in medicine|penicillin,vaccine,insulin,anesthesia,x rays,microscope,antiseptic,transfusion,transplant,aspirin,quinine,pacemaker,vitamins,smallpox
Women who changed medicine|nightingale,barton,blackwell,curie,seacole,franklin,apgar,jemison,nursing,radium,courage,hospital,research,elizabeth
Vitamins and minerals|calcium,potassium,magnesium,iron rich,riboflavin,niacin,thiamine,biotin,folate,sodium,selenium,iodine,phosphorus,copper
The family of metals|aluminum,titanium,copper,platinum,nickel,tungsten,mercury,cobalt,bronze,pewter,chromium,uranium,stainless,magnesium
The periodic table|hydrogen,helium,lithium,carbon,nitrogen,oxygen,silicon,chlorine,calcium,krypton,iodine,xenon,element,mendeleev
Gases you can not see|hydrogen,helium,nitrogen,oxygen,methane,propane,argon,ozone,butane,ammonia,chlorine,steam,acetylene,neon sign
In the chemistry lab|beaker,test tube,bunsen,pipette,solution,reaction,catalyst,goggles,flask,molecule,acidic,precipitate,formula,crucible
How electricity works|current,voltage,circuit,battery,conductor,insulator,resistor,generator,electrons,magnet,switch,transformer,amperes,fuse box
Light and color|spectrum,prism,rainbow,reflection,refraction,ultraviolet,infrared,wavelength,shadow,mirror,photon,indigo,laser,translucent
The science of sound|vibration,echoes,decibel,amplitude,frequency,pitch,resonance,sonar,acoustics,harmonic,loudness,ultrasound,eardrum,sonic boom
Kinds of scientists|biologist,chemist,physicist,geologist,astronomer,botanist,zoologist,ecologist,geneticist,entomologist,astronaut,archaeology,pharmacist,volcanology
Great women of science|marie curie,jane goodall,carson,franklin,lovelace,anning,mitchell,hopper,johnson,hypatia,mcclintock,meitner,herschel,jemison
Inventors and their inventions|edison,bell telephone,wright,franklin,whitney,gutenberg,marconi,morse code,fulton,goodyear,ford model,eastman,singer,deere plow
Thomas Edison's workshop|phonograph,light bulb,menlo park,filament,patents,wizard,telegraph,battery,motion,new jersey,inventor,electricity,sleepless,cylinder
Benjamin Franklin's busy life|almanack,lightning,kite string,bifocals,printer,philadelphia,diplomat,stove,postmaster,ambassador,library,france,electricity,declaration
Women who flew|earhart,bessie,cochran,sally ride,jemison,quimby,ninety nines,transatlantic,aviator,cockpit,goggles,solo flight,record,parachute
Race to the South Pole|amundsen,scott,sled dogs,antarctica,blizzard,shackleton,endurance,penguins,glacier,frostbite,norwegian,crevasse,rations,tent flap
Mountain climbers|everest,hillary,tenzing,sherpa,oxygen,crampons,summit,avalanche,base camp,carabiner,ice axe,altitude,himalayas,rope team
Deep in the sea trenches|submersible,anglerfish,darkness,pressure,mariana,giant squid,vents,tube worms,viperfish,jellyfish,sonar,exploring,glowing,sediment
On the coral reef|clownfish,anemone,parrotfish,seahorse,sponges,angelfish,eel grass,lionfish,turtle,starfish,sea urchin,barrier,octopus,snorkel
Seashells in a jar|conch,cowrie,scallop,sand dollar,whelk,limpet,nautilus,abalone,periwinkle,oyster,clamshell,mussel,cockle,sundial
Snakes of every stripe|rattlesnake,copperhead,python,anaconda,king cobra,garter,cottonmouth,black mamba,boa constrictor,milk snake,viper,coral snake,sidewinder,hognose
Lizards and their cousins|chameleon,iguana,gecko,komodo,skink,gila monster,horned toad,basilisk,crocodile,alligator,anole,tortoise,salamander,tuatara
Frogs and toads|bullfrog,tadpole,tree frog,spring peeper,lily pad,croaking,poison dart,webbed feet,amphibian,leopard,toadstool,hopping,sticky tongue,pond edge
Bears of the world|grizzly,polar,panda,black bear,sun bear,sloth,kodiak,spectacled,hibernate,salmon,honeycomb,cubs at play,clawed,brown fur
Primates in the trees|chimpanzee,gorilla,orangutan,baboon,gibbon,lemur,marmoset,mandrill,howler,tamarin,spider monkey,capuchin,macaque,bonobo
Rodents and gnawers|squirrel,chipmunk,porcupine,beaver,hamster,guinea pig,gerbil,groundhog,capybara,muskrat,chinchilla,prairie dog,dormouse,lemming
Songbirds of morning|robin,meadowlark,bluebird,mockingbird,goldfinch,cardinal,nightingale,chickadee,warbler,wood thrush,oriole,sparrow,wren song,bobolink
Wading birds of the marsh|flamingo,heron,egret,sandpiper,spoonbill,ibis wing,bittern,stork,crane dance,avocet,plover,curlew,long legs,cattails
Birds that can not fly|ostrich,penguin,emu runner,kiwi bird,cassowary,rhea,kakapo,dodo bird,running,steamer duck,moa bones,feathers,flightless,takahe
Animals of long ago|mammoth,mastodon,saber tooth,giant sloth,dodo bird,trilobite,dire wolf,aurochs,quagga,fossils,cave bear,ammonite,glyptodon,extinct
Butterflies and moths|monarch,swallowtail,painted lady,luna moth,cocoon,chrysalis,caterpillar,nectar,milkweed,proboscis,viceroy,antennae,cabbage white,migration
Spiders and scorpions|tarantula,black widow,daddy longlegs,wolf spider,web spinner,jumping,orb weaver,scorpion,trapdoor,spinneret,eight legs,silk thread,arachnid,fangs
Chickens for the coop|leghorn,rhode island,plymouth,orpington,wyandotte,bantam,silkie,brahma,cochin,ameraucana,sussex,hamburg,dominique,australorp
Cows for the pasture|holstein,jersey,guernsey,hereford,black angus,brahman,longhorn,highland,ayrshire,brown swiss,limousin,charolais,shorthorn,galloway
Flowers with long names|honeysuckle,rhododendron,hydrangea,snapdragon,forget me not,delphinium,nasturtium,sweet william,geranium,gladiolus,hyacinth,carnation,narcissus,foxglove
Houseplants on the sill|philodendron,spider plant,english ivy,aloe vera,snake plant,begonia,peace lily,pothos,jade plant,ficus tree,christmas,terrarium,orchid,watering
Desert plants|saguaro,prickly pear,barrel cactus,joshua tree,ocotillo,yucca,mesquite,agave,creosote,tumbleweed,sagebrush,cholla,paloverde,century plant
Plants that can hurt you|poison ivy,oleander,hemlock,nightshade,stinging,poison oak,foxglove,thistle,jimsonweed,mistletoe,sumac leaves,castor bean,wolfsbane,ragweed
Fruits from far away|pomegranate,mangosteen,dragon fruit,passion fruit,papaya,guava,lychee,kumquat,persimmon,star fruit,jackfruit,tamarind,plantain,rambutan
Vegetables with long names|cauliflower,asparagus,artichoke,zucchini,rutabaga,kohlrabi,butternut,broccoli,radicchio,watercress,eggplant,chickpea,jerusalem,sweet potato
How a plant makes food|sunlight,chlorophyll,nutrients,glucose,stomata,sap rising,leaves,root hairs,oxygen,green color,water vapor,starch,energy,chloroplast
Inside a deep cave|stalactite,stalagmite,limestone,darkness,bat colony,helmet,dripping,cavern,flowstone,underground,passage,crystal,headlamp,echoes
When the earth shakes|earthquake,epicenter,richter,seismograph,aftershock,tectonic,fault line,tremor,tsunami,collapse,san andreas,magnitude,plates,shelter
Volcano words|eruption,magma,crater,lava flow,ashes,pompeii,vesuvius,krakatoa,caldera,dormant,pumice,sulfur,mount saint,obsidian
Kinds of clouds|cumulus,cirrus,stratus,nimbus,thunderhead,mackerel,funnel,mammatus,foggy,billowing,overcast,wispy,lenticular,rainstorm
The weather station|barometer,thermometer,wind vane,anemometer,humidity,rain gauge,forecast,radar,satellite,hygrometer,pressure,balloon,temperature,meteorology
Hurricane season|evacuation,eye of storm,category,storm surge,plywood,gulf coast,generator,sandbags,tropical,flooding,atlantic,forecaster,shelter,wind speed
Tornado alley|twister,funnel cloud,sirens,basement,oklahoma,kansas,hailstones,supercell,storm cellar,debris,watches,warnings,mattress,rotation
The water cycle|evaporation,condensation,rainfall,groundwater,runoff,vapor,clouds,aquifer,ocean,transpire,snowmelt,rivers,humidity,collection
Kinds of water on the land|lagoon,estuary,tributary,reservoir,waterfall,glacier,marshland,bayou,geyser,hot spring,creek bed,rapids,harbor,delta
Reading a map|longitude,latitude,equator,compass rose,legend,hemisphere,continent,elevation,boundary,scale,tropic line,meridian,atlas,contour
Seas of the world|caribbean,mediterranean,black sea,red sea,caspian,aegean,baltic,adriatic,arabian,coral sea,bering,sargasso,north sea,tasman
Straits and canals|panama,suez canal,gibraltar,bering,magellan,erie canal,bosporus,malacca,dardanelles,hormuz,corinth,locks,tugboats,florida
Waterfalls and wonders|niagara,victoria,angel falls,yosemite,iguazu,multnomah,mist and spray,rainbow,thundering,barrel,cliffs,cascade,viewpoint,canada side
Capitals of Asia|tokyo,beijing,bangkok,new delhi,jakarta,manila,seoul,hanoi,kathmandu,islamabad,kuala lumpur,singapore,tehran,baghdad
Capitals of Africa|nairobi,cairo,pretoria,addis ababa,khartoum,dakar,accra,tripoli,kampala,algiers,windhoek,lusaka,mogadishu,harare
Capitals of the Americas|ottawa,mexico city,havana,bogota,lima peru,santiago,caracas,buenos aires,brasilia,kingston,managua,la paz,montevideo,washington
State capitals of the East|albany,boston,hartford,providence,trenton,harrisburg,annapolis,richmond,raleigh,columbia,atlanta,tallahassee,montpelier,augusta
State capitals of the West|sacramento,salem,olympia,phoenix,santa fe,denver,cheyenne,boise,helena,honolulu,juneau,carson city,salt lake,austin
State capitals in the middle|springfield,indianapolis,columbus,lansing,madison,saint paul,des moines,topeka,lincoln,bismarck,pierre,nashville,frankfort,little rock
States with long names|massachusetts,pennsylvania,connecticut,mississippi,california,north dakota,south dakota,new hampshire,washington,louisiana,tennessee,rhode island,minnesota,west virginia
Nicknames of the states|sunshine,lone star,empire,golden gate,buckeye,hoosier,volunteer,bluegrass,show me,evergreen,beehive,peach state,magnolia,granite
Yellowstone and its geysers|old faithful,bison,grizzly,hot springs,wyoming,mud pots,park ranger,steam vents,elk herd,montana,lodgepole,boardwalk,wolf howl,roosevelt
A trip across France|eiffel tower,croissant,louvre,versailles,provence,lavender,normandy,baguette,riviera,champagne,marseille,burgundy,notre dame,cheese
A trip across Germany|bavaria,castle,black forest,pretzel,berlin,cuckoo clock,rhine river,sausage,cologne,hamburg,autobahn,frankfurt,beethoven,oktoberfest
A trip across Egypt|pyramids,sphinx,pharaoh,camel ride,nile river,cairo,hieroglyph,desert,luxor,tombs,papyrus,alexandria,cleopatra,bazaar
A trip across Brazil|amazon,carnival,samba,rio beach,toucan,soccer,rainforest,coffee,brasilia,macaw,sao paulo,piranha,portuguese,sugarloaf
A trip across Greece|acropolis,parthenon,athens,olympia,feta cheese,island,mykonos,olive grove,marble,santorini,sparta,baklava,temple,aegean
Wonders of the ancient world|pyramid,colossus,lighthouse,hanging,babylon,mausoleum,artemis,rhodes,alexandria,zeus statue,olympia,ephesus,gardens,giza plain
Heroes and monsters of myth|hercules,medusa,minotaur,perseus,pegasus,cyclops,theseus,centaur,hydra,chimera,sphinx,cerberus,jason,phoenix
Norse tales|valhalla,thor's hammer,odin king,freya,loki trick,viking,asgard,valkyrie,ragnarok,midgard,frost giant,baldur,sleipnir,rainbow
Knights of the Round Table|arthur,lancelot,guinevere,merlin,excalibur,camelot,galahad,gawain,percival,holy grail,mordred,morgan,armor,tournament
Kings and queens of England|elizabeth,victoria,henry,richard,george,william,edward,charles,james,matilda,anne boleyn,stephen,harold,tudor
Queen Victoria's England|prince albert,corset,carriage,railway,parasol,governess,gaslight,chimney,balmoral,top hat,factory,mourning,crystal,empire
Leonardo da Vinci's notebook|mona lisa,flying machine,last supper,anatomy,sketches,mirror,inventor,florence,painter,vitruvian,parachute,sculptor,bridges,engineer
The Silk Road|caravan,camels,marco polo,spices,porcelain,merchant,samarkand,persia,mongolia,desert,jade stone,bazaar,venice,cinnamon
Genghis Khan to the Great Wall|mongolia,emperor,watchtower,dynasty,horseback,stonework,beijing,warrior,fortress,invaders,ming tiles,signal fire,bricks,steppes
Vikings at sea|longship,norway,leif erikson,greenland,raiders,dragon prow,shield,iceland,helmet,rune stone,vinland,oarsmen,fjords,denmark
Pilgrims and Plymouth|mayflower,squanto,thanksgiving,corn harvest,plymouth,bradford,standish,wampanoag,winter,massasoit,compact,separatist,cape cod,settlers
Jamestown and early Virginia|pocahontas,john smith,tobacco,powhatan,james river,fortress,starving,colonists,rolfe,settlement,chesapeake,susan ship,gentlemen,supply
The thirteen colonies|virginia,maryland,georgia,delaware,new york,new jersey,carolina,connecticut,pennsylvania,massachusetts,rhode island,hampshire,plantation,harbors
Road to the Revolution|stamp act,tea party,boston,paul revere,lexington,concord,minutemen,redcoats,taxation,liberty bell,patriots,parliament,pamphlet,samuel adams
Battles of the Revolution|bunker hill,saratoga,yorktown,trenton,valley forge,brandywine,lexington,cornwallis,lafayette,musket,continental,cowpens,camden,monmouth
Signers of the Declaration|hancock,jefferson,franklin,john adams,rutledge,sherman,hopkinson,benjamin rush,livingston,witherspoon,carroll,gerry,parchment,quill pen
The War of 1812|fort mchenry,dolley,star spangled,tecumseh,lake erie,andrew jackson,new orleans,baltimore,ironsides,british,frigate,madison,canada,white house
Gold fever in California|sutter's mill,forty niner,prospector,pickaxe,san francisco,nuggets,sluice box,claim jumper,ghost town,mule train,boomtown,panning,saloon,tent city
The Alamo and Texas|davy crockett,bowie knife,travis,santa anna,san antonio,mission,san jacinto,houston,republic,goliad,lone star,volunteers,cannon,siege
Battles of the Civil War|gettysburg,antietam,vicksburg,shiloh,bull run,chickamauga,fort sumter,appomattox,atlanta,cold harbor,petersburg,wilderness,nashville,chancellor
Words of Abraham Lincoln|four score,seven years,proclamation,honest,malice,charity,dedicated,equal,railsplitter,log cabin,stovepipe,springfield,kentucky,government
Women who won the vote|suffrage,anthony,stanton,seneca falls,parade,banners,picketing,lucy stone,amendment,ballot,petition,sojourner,jailed,white dress
The home front in wartime|ration book,victory,war bonds,riveter,blackout,scrap drive,telegram,factory,blue star,gasoline,sugar stamps,knitting,volunteer,letters
Heroes of World War Two|eisenhower,churchill,patton,macarthur,normandy,paratrooper,codebreaker,navajo,tuskegee,nurses,iwo jima,midway,resistance,marshall
The march for civil rights|montgomery,rosa parks,bus boycott,selma bridge,king's dream,birmingham,sit ins,freedom,little rock,john lewis,lunch counter,equality,marching,memphis
Walking on the moon|armstrong,aldrin,collins,apollo,eagle landed,tranquility,one small step,moon rocks,houston,footprints,saturn rocket,splashdown,quarantine,crater
The years of the Cold War|berlin wall,missiles,cuba crisis,spy planes,kennedy,khrushchev,fallout,space race,sputnik,moscow,reagan,hotline,gorbachev,submarine
Native leaders to remember|sequoyah,geronimo,sitting bull,crazy horse,tecumseh,chief joseph,red cloud,osceola,cochise,pontiac,mankiller,sacagawea,black hawk,seattle
Instruments with keys|piano,organ pipes,accordion,harpsichord,synthesizer,celesta,clavichord,melodica,pianola,keyboard,calliope,harmonium,pedals,concertina
Words on a page of music|treble clef,key signature,quarter note,half rest,measure,double bar,staff lines,sharps,flats,eighth,tempo,repeat sign,ledger,chord
Nutcracker on the stage|sugar plum,mouse king,snowflakes,ballerina,clara,tchaikovsky,toy soldier,waltz,flowers,christmas,godfather,sleigh ride,dewdrop,sweets
Steps in the ballet|pirouette,arabesque,pointe shoes,barre work,leotard,jete,choreograph,tutu skirt,swan lake,rehearsal,mirror,ribbons,encore,graceful
Legends of the piano|liberace,van cliburn,ray charles,horowitz,ellington,basie,scott joplin,little richard,billy joel,elton john,stevie wonder,candelabra,ragtime,fats waller
Ladies of country music|patsy cline,loretta lynn,dolly parton,tammy wynette,reba,kitty wells,tanya tucker,emmylou,crystal gayle,barbara,june carter,connie smith,nashville,rhinestone
Men of country music|hank williams,johnny cash,george jones,merle haggard,willie nelson,marty robbins,conway twitty,charley pride,waylon,roy acuff,glen campbell,porter,ernest tubb,randy travis
Groups from the sixties|beach boys,monkees,beatles,rolling,supremes,four seasons,byrds,animals,turtles,hermits,righteous,association,lovin spoonful,shirelles
Hymns with long names|amazing grace,old rugged,blessed,assurance,great thou art,nearer my god,rock of ages,just as i am,softly,tenderly,victory,sweet by and by,faithfulness,leaning
How a pipe organ works|bellows,manuals,pedals,stops,windchest,swell box,organist,diapason,trumpet,cathedral,pipes,console,reeds,resonance
In the recording studio|microphone,headphones,mixing board,engineer,producer,vocal booth,playback,reverb,guitar amp,overdub,drum kit,session,cables,soundproof
Ways to make art by touch|sculpting,clay pot,embossing,collage,beadwork,weaving,macrame,wood carving,papier mache,knitting,origami,quilting,wax sticks,mosaic tile
At the pottery wheel|ceramics,glazing,kiln fire,spinning,earthenware,porcelain,stoneware,centering,coil pot,sponge,terracotta,pinch pot,potter,bisque
The stained glass window|lead strips,solder,cathedral,cobalt,ruby red,rose window,sunlight,pattern,cutter,copper foil,tiffany,lampshade,mosaic,chapel
Inside a great museum|exhibit,curator,sculpture,dinosaur,artifact,admission,mummy,gallery,docent,gift shop,guard,audio guide,masterpiece,smithsonian
In the darkroom|negatives,developer,enlarger,red light,tripod,shutter,aperture,film roll,camera,stop bath,tongs,exposure,portrait,thermometer
Stars of the silent screen|chaplin,keaton,valentino,mary pickford,fairbanks,lillian gish,garbo,theda bara,piano player,title card,slapstick,derby hat,cameraman,hollywood
Stars of old Hollywood|bogart,hepburn,clark gable,bette davis,cary grant,garland,crawford,jimmy,stewart,monroe,john wayne,bergman,tracy,astaire
Gone with the Wind on film|scarlett,rhett butler,tara's land,melanie,ashley,atlanta,plantation,green dress,curtains,clark gable,vivien leigh,staircase,mammy,burning
The Wizard of Oz on film|dorothy,scarecrow,tin woodman,ruby slippers,toto's basket,emerald,glinda,munchkins,tornado,kansas,cowardly,monkeys,witch,poppies
Musicals on Broadway|oklahoma,carousel,kiss me kate,south pacific,annie,my fair lady,music man,camelot,hello dolly,west side,chorus line,funny girl,brigadoon,showboat
Shakespeare's plays|hamlet,macbeth,othello,king lear,romeo,juliet,tempest,twelfth,midsummer,cleopatra,caesar,richard,merchant,verona
Romeo and Juliet in Verona|capulet,montague,balcony,friar laurence,mercutio,tybalt,nurse,poison,dagger,masquerade,moonlight,star crossed,banished,secret
Backstage at the theater|curtain,spotlight,costumes,understudy,prompter,dressing,stagehand,scenery,greasepaint,rehearsal,cue cards,trapdoor,props table,playbill
Radio's golden age|lone ranger,green hornet,shadow,jack benny,burns,gracie allen,fibber,suspense,sponsor,announcer,gunsmoke,soap opera,static,microphone
Situation comedies of the fifties|lucy ricardo,honeymooners,ozzie,harriet,beaver,father knows,bilko,topper,miss brooks,laughter,ralph,norton,desilu,chocolate
Westerns on the television|gunsmoke,bonanza,maverick,rawhide,wagon train,rifleman,big valley,cheyenne,virginian,paladin,bat masterson,cisco kid,tombstone,sugarfoot
Daytime stories on television|hospital,doctor,restless,guiding,edge of night,hourglass,another world,wedding,amnesia,secret twin,villain,cliffhanger,romance,organ music
Cartoons on Saturday morning|flintstones,jetsons,scooby,popeye,bugs bunny,road runner,yogi bear,woody,smurfs,superman,huckleberry,top cat,pajamas,cereal
Mystery shows and their sleuths|columbo,matlock,murder,jessica,perry mason,kojak,rockford,magnum,cagney,ironside,sherlock,poirot,marple,trench coat
In the crime lab|ballistics,fingerprint,microscope,toxicology,fibers,evidence,forensic,bloodstain,tweezers,handwriting,gloves,footprint,matching,laboratory
How a law is made|congress,senate,committee,debate,signature,president,majority,veto power,amendment,sponsor,hearing,lobbyist,ballot,compromise
On election day|candidate,ballot box,campaign,precinct,volunteer,debate,polling place,registered,majority,absentee,governor,sticker,landslide,concession
In the White House|oval office,rose garden,president,lincoln,east wing,press room,first lady,secretary,state dinner,egg roll,portraits,chandelier,residence,security
First ladies to remember|martha,abigail,dolley,mary todd,eleanor,mamie,jacqueline,lady bird,rosalynn,nancy,barbara,hillary,michelle,laura bush
Presidents of the early years|washington,jefferson,madison,monroe,jackson,john adams,van buren,harrison,tyler,james polk,fillmore,pierce,buchanan,lincoln
Presidents of the modern years|roosevelt,truman,eisenhower,kennedy,johnson,nixon,gerald ford,carter,reagan,clinton,obama,coolidge,hoover,william taft
Monuments in Washington|lincoln,jefferson,reflecting,potomac,obelisk,vietnam,memorial,capitol,national mall,library,arlington,iwo jima,cherry trees,smithsonian
Words on our money|legal tender,federal,reserve,treasury,note number,dollar,serial,pyramid,eagle claw,motto,secretary,signature,franklin,hamilton
At the stock exchange|investor,dividend,portfolio,broker,bull market,bear market,ticker tape,wall street,bonds,shares,trading bell,profit,commodity,retirement
Money of the world|dollar,peso coin,euro note,yen bill,pound,rupee,shekel,drachma,franc,ruble,krona,guilder,lira,dinar
Languages of the world|spanish,mandarin,portuguese,french,swahili,japanese,arabic,hebrew,russian,italian,hindi,english,german,cherokee
Religions and places of worship|synagogue,cathedral,temple,mosque,chapel,monastery,abbey,convent,shrine,tabernacle,sanctuary,steeple,pagoda,meeting
Shoes with names|moccasin,stiletto,loafers,sneakers,sandals,oxfords,galoshes,espadrille,slippers,clogs,high heels,cowboy,saddle,ballet
Fashions of a hundred years|corset,bustle,hoop skirt,petticoat,flapper,poodle skirt,miniskirt,bell bottom,leisure suit,pinafore,parasol,white gloves,girdle,bloomers
The watchmaker's bench|mainspring,pendulum,tweezers,hour hand,gearwheel,loupe,escapement,pocket watch,jewels,cuckoo,winding key,minutes,chimes,grandfather
At the blacksmith's forge|anvil,horseshoe,bellows,tongs,hammer,red hot,quench,wrought,leather apron,sparks,iron bar,furnace,nail header,wagon rim
The cooper, the miller and the wheelwright|barrel,hoops,staves,waterwheel,millstone,grist,spokes,hub and rim,wagon,carpenter,cornmeal,flour sack,chisel,apprentice
Jobs that have gone away|lamplighter,milkman,iceman,switchboard,town crier,elevator,telegraph,bootblack,chimney,stagecoach,rag picker,icebox,typesetter,pin setter
Jobs on a great ocean liner|captain,steward,engineer,purser,stoker,navigator,bellboy,musician,lookout,head chef,deckhand,radio man,stewardess,waiter
The Titanic's only voyage|iceberg,lifeboat,southampton,captain smith,carpathia,orchestra,third class,lookout,atlantic,unsinkable,telegraph,molly brown,staircase,midnight
Knots a sailor knows|bowline,square,sheepshank,clove hitch,figure eight,half hitch,sheet bend,slipknot,reef point,splice,anchor,monkey fist,rope end,lashing
Parts of a sailing ship|mainsail,rudder,mizzen,bowsprit,crows nest,rigging,topsail,foremast,keelson,porthole,quarterdeck,capstan,bulkhead,halyard
On board a submarine|periscope,torpedo,sonar,hatch,ballast,bunks,captain,submerge,nautilus,bulkhead,reactor,pressure,diving,crew mess
On the space station|astronaut,orbiting,weightless,solar panel,spacewalk,airlock,experiment,docking,oxygen,cosmonaut,treadmill,capsule,velcro,freeze dried
Out between the stars|nebula,black hole,supernova,galaxy,comet,asteroid,quasar,pulsar,meteor,stardust,light year,red giant,white dwarf,milky way
Calendar words|january,february,wednesday,leap year,equinox,solstice,fortnight,century,decade,anniversary,gregorian,midnight,thursday,season
Words in a grammar book|adjective,adverb,pronoun,preposition,conjunction,apostrophe,semicolon,predicate,contraction,paragraph,plural,possessive,quotation,interjection
Words about words|synonym,antonym,homonym,palindrome,anagram,metaphor,simile,alliteration,dictionary,thesaurus,syllable,acronym,prefix,vocabulary
Words we took from French|boulevard,ballet,bouquet,restaurant,souvenir,chauffeur,omelet,garage,chandelier,unique,mayonnaise,antique,brunette,silhouette
Words we took from German|kindergarten,pretzel,hamburger,dachshund,sauerkraut,waltz,noodle,poltergeist,strudel,pumpernickel,glockenspiel,wanderlust,bratwurst,doppelganger
The lost colony of Roanoke|croatoan,virginia dare,john white,palisade,vanished,carolina,carved tree,settlers,raleigh,supply ship,island,mystery,governor,abandoned
The Salem witch trials|accusation,puritans,bewitched,courtroom,tituba,confession,gallows,innocent,parsonage,massachusetts,hysteria,spectral,magistrate,poppet
Pirates with famous names|blackbeard,anne bonny,mary read,calico jack,captain kidd,henry morgan,bluebeard,lafitte,grace o'malley,black bart,stede bonnet,tortuga,privateer,spyglass
The great Chicago fire|o'leary's cow,lantern,firestorm,wooden,water tower,rebuilding,lake michigan,sidewalks,october,homeless,alarm bell,engine house,drought,skyscraper
The San Francisco earthquake|trembling,fault line,cable car,rubble,tent camp,firestorm,golden gate,dynamite,chinatown,victorian,april morning,soldiers,rebuilding,refugees
The Johnstown flood|pennsylvania,south fork,clara barton,reservoir,telegraph,stone bridge,rainstorm,debris,survivors,railroad,warning,washed away,cleanup,fishing club
The blizzard that stopped New York|snowdrifts,telegraph,stranded,shoveling,elevated,frozen wires,march wind,milk wagon,shopkeeper,brooklyn,subway idea,icicles,candles,frostbite
Flight of the Hindenburg|zeppelin,hydrogen,lakehurst,new jersey,announcer,passengers,mooring,germany,airship,gondola,landing crew,newsreel,atlantic,ticket
Building the Brooklyn Bridge|roebling,suspension,caisson,steel cable,east river,emily,manhattan,stone tower,walkway,elephants,engineer,fireworks,ferryboat,barnum
Building the Panama Canal|mosquitoes,yellow fever,steam shovel,gatun lake,concrete,jungle,locks,excavation,roosevelt,railroad,malaria,pacific,engineers,shortcut
Building the Hoover Dam|concrete,nevada,turbine,lake mead,boulder city,high scaler,colorado,arizona,tunnels,hard hat,hydropower,spillway,canyon walls,reservoir
Building the transcontinental railroad|golden spike,promontory,locomotive,union pacific,sledgehammer,chinese,irishmen,tunnel,crossties,sierra,telegraph,handcar,trestle,surveyor
How the Statue of Liberty came to us|bartholdi,frenchmen,copper skin,pedestal,torchlight,crates,eiffel frame,harbor,tablet,emma lazarus,sandals,pennies,unveiling,spiked crown
Through the gates of Ellis Island|immigrant,steerage,great hall,baggage,inspector,chalk mark,interpreter,ferryboat,relatives,eye exam,new name,staircase,homeland,railroad
The orphan trains|children,new york,railroad,farm family,midwest,brothers,siblings,cardboard,suitcase,adoption,lonesome,opera house,charity,new home
One room schoolhouse|slate pencil,mcguffey,potbelly,dunce cap,inkwell,hickory stick,schoolmarm,water bucket,recitation,lunch pail,coat hooks,spelling bee,outhouse,hand bell
The general store long ago|cracker barrel,penny candy,calico cloth,molasses,coffee mill,checkers,kerosene,lamp oil,pickle crock,shopkeeper,overalls,post office,seed packet,ledger book
Wash day a hundred years ago|washboard,clothesline,lye soap,wringer,rainwater,wooden tub,clothespins,bluing,flat iron,starching,boiling pot,scrubbing,monday,chapped
Cooking on a wood stove|kindling,cast iron,ash bucket,damper,stovepipe,cornbread,coffeepot,chimney,warming shelf,biscuits,firebox,matchstick,oven door,poker
Canning season in the kitchen|mason jars,pressure,paraffin,peaches,green beans,tomatoes,sterilize,dill pickles,rubber ring,ladle,cellar shelf,blanching,labels,strawberry
Soap, candles and things made at home|beeswax,tallow,lavender,wicks,candle mold,wood ashes,kettle,dipping,bayberry,stirring,scented,cheesecloth,drying rack,goat milk
Kinds of stitches|cross stitch,french knot,blanket,running,chain stitch,satin,backstitch,feather,herringbone,whipstitch,hemming,zigzag,buttonhole,lazy daisy
Yarn, hooks and needles|crochet,stockinette,afghan,granny square,knitting,merino,skein,purling,cable knit,slip stitch,tassel,baby bootie,pom pom,alpaca
Carpenter's toolbox|screwdriver,tape measure,chisel,sandpaper,clamps,hand plane,handsaw,claw hammer,level,pliers,sawhorse,drill bits,wood glue,pencil stub
Kinds of houses|bungalow,farmhouse,log cabin,mansion,duplex,igloo,houseboat,cottage,apartment,mobile home,townhouse,adobe,split level,penthouse
Parts of a house frame|rafters,foundation,drywall,insulation,shingles,plywood,wall stud,floor joist,chimney,gutters,doorframe,windowsill,crawlspace,staircase
Lights and lamps|chandelier,lava lamp,flashlight,candlestick,lantern,nightlight,spotlight,headlight,fluorescent,neon sign,porch light,oil lamp,lighthouse,chimney
Kinds of chairs|rocking,recliner,wheelchair,bean bag,barstool,high chair,armchair,adirondack,folding,throne,church pew,loveseat,booster,footstool
Kinds of doors and gates|revolving,trapdoor,screen door,drawbridge,garden gate,sliding,barn door,french door,elevator,turnstile,saloon,cellar hatch,portcullis,doggie
Kinds of bridges|suspension,covered,drawbridge,footbridge,railroad,stone arch,cantilever,rope walk,pontoon,viaduct,toll booth,trestle,swinging,truss
Kinds of carriages and wagons|stagecoach,buckboard,surrey,conestoga,hansom cab,chuckwagon,buggy,sleigh,chariot,oxcart,milk wagon,prairie,circus,fire engine
Kinds of trucks|bulldozer,pickup,dump truck,tow truck,garbage,flatbed,tanker,concrete,moving van,eighteen,snowplow,ice cream,log hauler,fire engine
Trains with names|orient express,zephyr,california,silver meteor,broadway,hogwarts,chattanooga,flying scot,super chief,wabash,sunset,empire,cannonball,hiawatha
Signs along the highway|speed limit,merge,rest area,detour,stop ahead,yield,railroad,deer cross,exit ramp,one way,work zone,mile marker,no passing,school bus
Kinds of beans and peas|garbanzo,pinto,kidney,lima bean,navy bean,black eyed,lentils,green pea,soybean,fava,butter bean,snap pea,cannellini,jelly bean
Cooking words in a fancy book|saute,marinate,caramelize,blanch,braise,simmer,garnish,julienne,poach,puree,deglaze,parboil,reduction,flambe
Supper in New Orleans|jambalaya,crawfish,beignet,gumbo,etouffee,po boy,red beans,andouille,muffuletta,praline,oyster,bread pudding,blackened,king cake
Supper in Texas|brisket,chili bowl,barbecue,kolache,cornbread,tamales,pecan pie,chicken fried,jalapeno,sausage,ranch beans,iced tea,quesadilla,smokehouse
At the Kentucky Derby|jockey,racehorse,mint julep,fancy hat,louisville,roses,winner,bluegrass,starting gate,backstretch,photo finish,trumpet,secretariat,grandstand
At the Olympic Games in summer|gymnastics,marathon,javelin,swimming,gold medal,torchbearer,pole vault,archery,fencing,hurdles,relay race,rowing,ceremony,decathlon
At the Olympic Games in winter|bobsled,figure skate,slalom,curling,luge track,ski jump,snowboard,biathlon,hockey,medalist,speed skating,lake placid,anthem,mountain
At the card table|solitaire,pinochle,bridge,canasta,cribbage,old maid,go fish,hearts,shuffle,joker,diamonds,crazy eight,dealer,euchre
Games for blind players|goalball,beep baseball,dominoes,talking dice,tandem bike,bowling rail,braille cards,showdown,audio game,tactile,blindfold,chess,bell ball,memory match
Creatures of legend|bigfoot,loch ness,unicorn,mermaid,dragon,werewolf,abominable,kraken,leprechaun,phoenix,gremlin,troll,banshee,jackalope
Ghost stories at the campfire|headless,graveyard,hitchhiker,footsteps,lantern,moaning,haunted,marshmallow,flashlight,rattling,midnight,whispering,cabin,golden arm
Unsolved mysteries|bermuda,stonehenge,roswell,bigfoot,crop circle,atlantis,mary celeste,nazca lines,treasure map,oak island,amelia,cipher,vanished,lost mine
Secret codes and spies|invisible ink,morse code,cipher,disguise,double agent,password,microfilm,telegram,enigma,code name,dead drop,briefcase,binoculars,decoder ring
Magic tricks on the stage|houdini,top hat,rabbit,handcuffs,levitate,playing card,assistant,vanishing,silk scarf,wand wave,trapdoor,illusion,curtain,sawed in half
The county fair at night|ferris wheel,corn dog,blue ribbon,tilt a whirl,cotton candy,livestock,midway,ring toss,funnel cake,goldfish,carousel,pie contest,tractor pull,string light
Rides at the amusement park|roller coaster,bumper car,log flume,carousel,haunted,turnstile,scrambler,height line,free fall,sky ride,screaming,loop the loop,go karts,ticket
Festivals around the world|oktoberfest,mardi gras,diwali,hanukkah,cinco de mayo,lantern,carnival,midsummer,ramadan,passover,chinese,bastille,powwow,songkran
The language of flowers|red rose love,innocence,lily of hope,remembrance,rosemary,violet,modesty,sunflower,loyalty,daisy chain,tulip,friendship,forget me not
The meaning of names|bright,strong,warrior,beloved,gracious,noble,victory,peaceful,gift of god,princess,lion heart,joyful,wisdom,faithful
Family tree research|ancestor,genealogy,birth record,census,gravestone,immigrant,maiden name,courthouse,photograph,great aunt,descendant,ship list,cousins,heirloom
Things in the family Bible|births,marriages,pressed flower,obituary,scripture,signature,generations,lock of hair,leather,gold edges,bookmark,baptism,telegram,handwriting
Letters in the attic trunk|envelope,postmark,handwriting,sealing wax,ribbon,sweetheart,stationery,soldier,fountain pen,perfume,yellowed,folded,censored,forever
Jewelry box treasures|brooch,cameo,locket,charm,pearls,wedding band,cufflinks,earrings,bracelet,anklet,hat pin,cocktail,velvet,class ring
Stamps, coins and other collections|philatelist,postcards,butterfly,arrowhead,thimbles,seashell,teacups,bottle cap,comic book,figurine,matchbook,baseball,buttons,album page
At the antique auction|auctioneer,bidder,highest,paddle,rolltop,porcelain,grandfather,gramophone,estate sale,appraisal,silverware,washstand,going twice,butter churn
At the county courthouse|marriage,license,deed of sale,records,clerk,property,sheriff,tax office,clock tower,jury duty,judge,cornerstone,notary,commission
At the newspaper office|headline,reporter,typewriter,deadline,editor,classified,obituary,printing,front page,cartoonist,columnist,photograph,ink stains,crossword
At the television station|anchorman,weather map,teleprompter,satellite,commercial,cameras,newsroom,sportscast,antenna,green screen,makeup,broadcast,director,test pattern
At the telephone exchange|switchboard,operator,party line,long distance,collect call,headset,busy signal,dial tone,area code,connection,directory,rotary,plugs,hello girls
At the embassy|ambassador,passport,diplomat,translator,treaty,flag pole,reception,visitor,citizen,protocol,consulate,marine guard,foreign,stamped
At the observatory|telescope,astronomer,dome opens,star chart,eclipse,lenses,comet hunter,galaxy,planetarium,mountaintop,midnight,computer,meteor,saturn
At the nuclear power plant|reactor,uranium,turbine,cooling tower,control rod,radiation,generator,steam pipe,hard hat,electricity,monitor,fission,badge,containment
At the printing press|gutenberg,typesetter,ink roller,movable,broadside,paper stock,woodcut,lithograph,pamphlet,proofread,bindery,headlines,engraving,margins
At the perfume counter|fragrance,lavender,jasmine,bergamot,sandalwood,atomizer,sample card,vanilla,rose water,gardenia,cologne,musk oil,patchouli,crystal
At the beauty school|manicure,hairspray,permanent,shampoo,eyeliner,foundation,mannequin,curling iron,highlights,lipstick,diploma,scissors,cosmetics,blow dryer
At the bridal shop|veil pins,alterations,bridesmaid,train length,satin,pearl button,lace sleeve,tiara,petticoat,seamstress,mirrors,fitting,bouquet,measuring
At the candy factory|conveyor,chocolate,wrapper,caramel,taste test,sugar vat,marshmallow,hairnet,peppermint,molds,lollipop,packaging,sprinkles,inspector
At the toy factory long ago|tin soldier,rocking horse,dollhouse,porcelain,wind up,marbles,paint pot,train set,teddy bear,sawdust,yo yo string,puzzle,wooden top,jump rope
At the cotton mill|spindle,bobbin,loom room,weaver,lint dust,shuttle,whistle blew,carding,mill village,long hours,textile,overseer,carolina,spinning
Out on the oil field|derrick,gusher,roughneck,pipeline,drill bit,barrels,wildcat,refinery,pump jack,oklahoma,crude,hard hat,spindletop,mud pit
On the cattle trail|chisholm,longhorn,stampede,chuckwagon,lariat,branding,abilene,river crossing,trail boss,bedroll,night watch,dust cloud,cowpoke,campfire
Lighthouse keeper's night|lantern room,spiral stairs,foghorn,logbook,oil lamp,shipwreck,fresnel,rocky point,storm wind,polishing,lonely,sailors,beacon,rowboat
Night shift at the hospital|nurse station,medicine cart,call button,blood pressure,coffee,sleeping,footsteps,monitor,thermometer,charting,quiet hall,wheelchair,sunrise,pillow
The midwife's bag|newborn,blankets,lantern,hot water,scissors,lullaby,scale,stethoscope,breathing,cradle,midnight ride,birth record,herbal tea,courage
The language of the heart|sweetheart,tenderness,devotion,embrace,cherish,passion,affection,longing,romance,darling,adoration,promise,whisper,forever
Words for feeling afraid|terrified,nervous,anxious,panicked,trembling,startled,worried,petrified,shaken,uneasy,spooked,dreadful,jittery,horrified
Words for feeling angry|furious,outraged,irate,steaming,livid,resentful,seething,enraged,bitter,hostile,indignant,offended,hotheaded,fuming
Words for feeling proud|accomplished,honored,triumphant,satisfied,confident,dignified,beaming,victorious,respected,achievement,standing tall,graduation,praised,medal
Words for getting along|cooperate,compromise,kindness,listening,apologize,sharing,respect,patience,teamwork,forgiveness,harmony,politeness,helpful,agreement
Words for a chatterbox|talkative,gossiping,babbling,rambling,jabbering,long winded,telephone,storyteller,nonstop,blabbing,interrupt,yakking,outspoken,motormouth
Words for a smart person|intelligent,brilliant,genius,scholarly,clever,educated,brainy,knowledge,gifted,witty,insightful,professor,bookworm,quick minded
Words for very hot and very cold|scorching,freezing,blistering,frigid,sweltering,arctic,sizzling,subzero,boiling,glacial,tropical,frosty,blazing,bitter wind
Words for loud and quiet|thunderous,whispering,deafening,silent,booming,muffled,blaring,hushed,roaring,murmuring,shrieking,soundless,clamorous,peaceful
Words for fast and slow|lightning,sluggish,speedy,creeping,rapid,leisurely,galloping,crawling,swiftly,dawdling,zooming,snail pace,hurried,plodding
Words of war and peace|armistice,treaty,ceasefire,diplomacy,neutral,surrender,alliance,battlefield,homecoming,veterans,memorial,invasion,strategy,ambassador
Learning to use a screen reader|headings,shortcut,speech rate,arrow keys,edit field,link list,punctuation,tutorial,patience,focus mode,keyboard,practice,settings,notification
The science of taste and smell|taste buds,nostril,aroma,bitter,salty,savory,tongue tip,sweetness,olfactory,flavor,memory,texture,spicy,sour lemon
The science of dreams|nightmare,eyelids,sleepwalk,subconscious,recurring,flying,remember,pillow,journal,falling,symbols,snoring,midnight,daydream
Secrets of the honest salesman|customer,handshake,bargain,catalog,guarantee,discount,samples,briefcase,quota,door to door,receipt,promise,commission,delivery
How to make a speech|microphone,audience,podium,introduce,note cards,nervous,applause,gesture,practice,eye contact,conclusion,humor,opening,clear voice
How to win a spelling bee|contestant,dictionary,definition,origin,pronounce,microphone,nervous,champion,trophy,syllables,studying,root word,judges,confidence
How to throw a garden wedding|folding chair,rose petals,guest book,violinist,caterer,punch bowl,flower girl,invitation,pathway,lanterns,butterfly,barefoot,rain plan,archway
How to run a bed and breakfast|reservation,welcome,clean linens,innkeeper,muffins,guest room,pancakes,fireplace,porch swing,towels,hospitality,checkout,brochure,coffeepot
How to train a guide dog|obedience,harness,puppy raiser,crosswalk,graduation,labrador,leading,patience,intersect,commands,rewards,stairway,partnership,traffic
A letter to my younger self|advice,believe,patience,mistakes,forgive,laughter,heartbreak,courage,growing up,dreaming,be yourself,gratitude,remember,tomorrow
What a grandmother leaves behind|recipes,quilts,photograph,wisdom,rocking chair,bible verse,laughter,apron strings,perfume,stories,teacup,traditions,garden gate,love letters
`) };

// The Hard level came with version 1.8, with 800 themes of its own.
var HARD_THEMES = themeList(`
All about Alabama|montgomery,birmingham,mobile bay,cotton,huntsville,rocket,magnolia,camellia,pecan,selma,tuscaloosa,gulf shores,catfish
All about Arizona|phoenix,tucson,saguaro,canyon,sedona,navajo,flagstaff,copper,turquoise,cactus wren,tombstone,monsoon,bolo tie
All about Arkansas|little rock,ozarks,hot springs,diamond,razorback,fort smith,fiddle,rice field,bluff,quartz,cave,duck hunt,river
All about Colorado|denver,rockies,aspen,pikes peak,skiing,columbine,boulder,mesa verde,gold mine,bighorn,gunnison,snowboard,plains
All about Connecticut|hartford,yale,mystic,submarine,nutmeg,clockmaker,lighthouse,seaport,sperm whale,charter oak,robin,oysters,mark twain
All about Delaware|dover,wilmington,blue hen,first state,rehoboth,ladybug,peach,chemical,horseshoe,swedish,log cabin,beaches,chicken
All about Florida|miami,orlando,tampa,everglades,alligator,oranges,key west,manatee,space coast,palm tree,hurricane,panther,beaches
All about Georgia|atlanta,savannah,peaches,peanuts,vidalia,macon,okefenokee,brown thrush,carter,cherokee rose,soda pop,athens,red clay
All about Idaho|boise,potatoes,star garnet,sun valley,snake river,huckleberry,salmon,sawtooth,pocatello,syringa,lava beds,bluebird,coeur d'alene
All about Illinois|chicago,springfield,lincoln,prairie,corn,deep dish,cardinal,peoria,soybean,joliet,wrigley,pumpkin,windy city
All about Indiana|speedway,hoosier,limestone,basketball,terre haute,gary,peony,fort wayne,popcorn,covered,wabash,dunes,amish
All about Iowa|des moines,cedar rapids,corn,hogs,goldfinch,wild rose,dubuque,caucus,state fair,davenport,butter cow,geode,soybean
All about Kansas|topeka,wichita,wheat,sunflower,tornado,dodge city,bison,meadowlark,prairie,abilene,cattle,railroad,flint hills
All about Kentucky|louisville,bluegrass,horses,mammoth cave,bourbon,lexington,coal,goldenrod,derby hat,burgoo,daniel boone,fort knox,dulcimer
All about Louisiana|bayou,gumbo,pelican,mardi gras,shreveport,zydeco,swamp,crawfish,cypress,baton rouge,parish,jazz,tabasco
All about Maine|lobster,lighthouse,moose,acadia,portland,blueberry,pine tree,bangor,augusta,chickadee,lumberjack,seaweed,whoopie pie
All about Maryland|baltimore,annapolis,crab cakes,chesapeake,oriole,jousting,black eyed,ocean city,bay bridge,frederick,skipjack,terrapin,anthem
All about Massachusetts|boston,cape cod,salem,cranberry,pilgrims,harvard,lexington,clam chowder,fenway,plymouth,terrier,nantucket,mayflower
All about Michigan|detroit,mackinac,great lakes,cherry,automobile,lansing,wolverine,motown,cereal,kalamazoo,sand dunes,apple,upper
All about Minnesota|saint paul,minneapolis,loon,walleye,duluth,hockey,hotdish,lakes,mayo clinic,wild rice,snowmobile,iron range,canoe
All about Mississippi|jackson,biloxi,natchez,delta blues,magnolia,cotton,catfish,vicksburg,tupelo,steamboat,riverbank,mud pie,pottery
All about Missouri|saint louis,ozarks,gateway,branson,mark twain,kansas city,barbecue,truman,hawthorn,caves,show me,bluebird,jefferson
All about Montana|big sky,billings,glacier,grizzly,ranch,bitterroot,butte,helena,missoula,sapphire,rodeo,elk herd,bison
All about Nebraska|omaha,lincoln,cornhusker,sandhills,crane,chimney rock,platte,cattle,arbor day,goldenrod,homestead,kool aid,beef
All about Nevada|las vegas,reno,casino,sagebrush,hoover dam,silver,lake mead,wild horse,bighorn,neon,desert,lake tahoe,blackjack
All about New Hampshire|granite,concord,manchester,lilac,primary,maple syrup,white birch,ski lift,lake,purple finch,portsmouth,moose,foliage
All about New Jersey|trenton,boardwalk,newark,garden,atlantic,cape may,shore,tomatoes,turnpike,saltwater,princeton,violet,goldfinch
All about New Mexico|santa fe,roswell,pueblo,chile,albuquerque,adobe,roadrunner,yucca,white sands,balloons,taos,carlsbad,turquoise
All about New York State|albany,buffalo,niagara,hudson,catskills,finger lake,adirondack,rochester,apples,syracuse,long island,bagels,maple
All about North Carolina|raleigh,charlotte,outer banks,asheville,kitty hawk,cardinal,dogwood,barbecue,smokies,hatteras,tar heel,tobacco,pottery
All about North Dakota|bismarck,fargo,badlands,bison,sunflower,wheat,roosevelt,oil rig,prairie rose,honey,minot,blizzard,durum
All about Ohio|columbus,cleveland,buckeye,cincinnati,lake erie,chili,dayton,toledo,astronaut,rock and roll,cardinal,carnation,tomato
All about Oklahoma|tulsa,sooner,red dirt,oil well,cherokee,mistletoe,tornado,will rogers,land rush,cowboy,bison,pawnee,wagon
All about Oregon|portland,salem,crater lake,beaver,douglas fir,eugene,mount hood,hazelnut,cheese,columbia,pear,rainy,fur trade
All about Pennsylvania|pittsburgh,hershey,liberty bell,amish,gettysburg,steel,pretzel,erie,groundhog,cheesesteak,scranton,quaker,firefly
All about Rhode Island|providence,newport,mansions,sailing,lighthouse,quahog,coffee milk,violet,red hen,block island,jewelry,clambake,anchor
All about South Carolina|charleston,columbia,palmetto,hilton head,myrtle,sea grass,peaches,rice,greenville,fort sumter,shag dance,tea farm,wren
All about South Dakota|rushmore,black hills,deadwood,wall drug,badlands,pierre,bison,sioux falls,crazy horse,pheasant,sturgis,corn palace,ring neck
All about Tennessee|nashville,memphis,knoxville,graceland,smokies,iris,chattanooga,dollywood,opry,moon pie,walking,volunteer,banjo
All about Utah|salt lake,arches,zion,beehive,bryce,skiing,provo,seagull,sego lily,red rock,moab,jello,hoodoos
All about Vermont|maple,montpelier,burlington,cheddar,covered,ski slope,ice cream,green hills,foliage,dairy cow,granite,red clover,sugarhouse
All about Virginia|richmond,norfolk,jamestown,dogwood,shenandoah,monticello,peanuts,ham,skyline,oysters,foxhound,arlington,roanoke
All about Washington State|seattle,olympia,rainier,apples,spokane,space needle,ferry,orca,coffee,tacoma,hops,ginger root,evergreen
All about West Virginia|charleston,coal mine,appalachia,wheeling,cardinal,black bear,john brown,harpers,railroad,new river,pepperoni,mountains,quilts
All about Wisconsin|milwaukee,cheese,madison,badger,packers,cranberry,bratwurst,dairy,green bay,kringle,dells,harley,muskie
All about Wyoming|cheyenne,jackson hole,geyser,cowboy,laramie,wild horse,bison,casper,devils tower,antelope,rodeo,indian paint,elk
A trip to Norway|oslo,fjord,viking,reindeer,bergen,salmon,troll,ski jump,midnight,lutefisk,waffles,stave church,herring
A trip to Sweden|stockholm,meatballs,pippi,midsummer,dala horse,lingonberry,sauna,ikea,moose,nobel,vasa ship,cardamom,lapland
A trip to Denmark|copenhagen,mermaid,tivoli,lego,bicycle,pastry,andersen,hamlet,windmill,viking,hygge,herring,castle
A trip to Finland|helsinki,sauna,santa,lapland,reindeer,rye bread,lakes,nokia,northern,moomin,salmon,sibelius,birch
A trip to Iceland|reykjavik,geyser,volcano,puffin,glacier,pony,wool sweater,waterfall,hot spring,saga,whale,lava,codfish
A trip to Poland|warsaw,krakow,pierogi,chopin,amber,salt mine,pope john,kielbasa,castle,polka,gdansk,white eagle,stork
A trip to Russia|moscow,kremlin,ballet,siberia,babushka,borscht,nesting,samovar,vodka,tundra,caviar,bolshoi,cathedral
A trip to Ukraine|kyiv,sunflower,wheat,pysanky,borscht,odessa,cossack,embroidery,black sea,lviv,bandura,dnipro,cathedral
A trip to Austria|vienna,mozart,alps,strudel,salzburg,waltz,edelweiss,danube,schnitzel,yodel,lipizzaner,choirboys,opera
A trip to Switzerland|geneva,matterhorn,chocolate,cheese,zurich,watch,cowbell,alphorn,fondue,banking,yodeling,skiing,pocketknife
A trip to the Netherlands|amsterdam,tulips,windmill,wooden shoe,gouda,canal,bicycle,rembrandt,van gogh,delft blue,dike,rotterdam,herring
A trip to Belgium|brussels,waffles,chocolate,bruges,lace,french fry,tintin,sprouts,antwerp,diamonds,mussels,smurfs,canals
A trip to Portugal|lisbon,porto,sardines,fado song,cork oak,tiles,algarve,vasco,custard tart,madeira,azores,rooster,surfing
A trip to Turkey the country|istanbul,ankara,kebab,bazaar,baklava,carpet,mosque,turkish,tea glass,ephesus,coffee,whirling,bosporus
A trip to Hungary|budapest,goulash,paprika,danube,puszta,spa bath,chimney cake,violin,rubik,embroidery,liszt,parliament,horsemen
A trip to the Czech Republic|prague,bohemia,crystal,dumpling,castle,puppet,clock,charles,kafka,dvorak,garnet,brewery,polka
A trip to Romania|bucharest,dracula,carpathian,black sea,painted,monastery,haystack,gymnast,bran castle,shepherd,folk dance,danube,plum
A trip to Wales|cardiff,corgi,red dragon,daffodil,leek,choir,snowdon,harp,rugby,coal mine,slate,castle,rarebit
A trip to Israel|jerusalem,tel aviv,dead sea,falafel,kibbutz,galilee,masada,hebrew,western wall,nazareth,hummus,menorah,orange
A trip to Jordan|amman,petra,bedouin,desert,camel,dead sea,wadi rum,coffee,mosaic,sandstone,aqaba,hospitality,treasury
A trip to Morocco|casablanca,marrakesh,couscous,mint tea,camel,bazaar,leather,atlas,sahara,tagine,mosaic,fez hat,lantern
A trip to Kenya|nairobi,safari,lion,maasai,giraffe,savanna,mombasa,swahili,runner,tea farm,flamingo,wildebeest,beadwork
A trip to Tanzania|serengeti,zanzibar,kilimanjaro,cloves,jane goodall,leopard,baobab,zebra,safari,crater,dodoma,elephant,tanzanite
A trip to South Africa|cape town,pretoria,mandela,diamond,penguin,kruger,ostrich,zulu,rugby,protea,table top,rooibos,gold
A trip to Ghana|accra,kente cloth,cocoa,drums,gold coast,jollof,lake volta,plantain,fishing boat,kumasi,castle,black star,adinkra
A trip to Nigeria|lagos,abuja,niger,jollof,drumming,nollywood,yoruba,cassava,talking drum,bronze,market,eagle,peanut
A trip to Ethiopia|addis ababa,coffee,injera,lalibela,nile,runner,wolf,highland,honey wine,queen,monastery,lucy,teff
A trip to Madagascar|lemur,vanilla,baobab,chameleon,rainforest,island,zebu,rice,orchid,tortoise,fossa,coral,tenrec
A trip to Peru|lima,machu picchu,llama,inca,cusco,potato,alpaca,andes,condor,nazca lines,quinoa,guinea pig,amazon
A trip to Chile|santiago,atacama,andes,easter,patagonia,penguin,copper,empanada,grapes,volcano,poncho,poet,glacier
A trip to Argentina|buenos aires,tango,gaucho,pampas,beef,patagonia,iguazu,mate tea,evita,soccer,mendoza,glacier,poncho
A trip to Colombia|bogota,coffee,emerald,cartagena,cumbia,arepa,orchid,andes,amazon,medellin,hammock,butterfly,salsa
A trip to Ecuador|quito,galapagos,equator,tortoise,banana,andes,panama hat,cocoa,volcano,iguana,roses,condor,market
A trip to Costa Rica|san jose,sloth,rainforest,volcano,toucan,coffee,zip line,butterfly,ox cart,turtle,surfing,pineapple,hot spring
A trip to Cuba|havana,cigar,mambo,sugar cane,old cars,rum,baseball,trinidad,plantain,congas,sea wall,guitar,rumba
A trip to Jamaica|kingston,reggae,jerk pork,bob marley,bobsled,beach,montego bay,blue peaks,ackee,sprinter,mango,waterfall,patois
A trip to Puerto Rico|san juan,coqui,plantain,salsa,el yunque,old fort,beaches,roasted pork,coconut,hibiscus,ponce,parrot,coffee
A trip to the Bahamas|nassau,conch,flamingo,pink sand,junkanoo,coral,swimming pig,snorkel,rum cake,pirate,yacht,breeze,turquoise
A trip to South Korea|seoul,kimchi,taekwondo,hanbok,busan,bibimbap,drama,palace,ginseng,barbecue,chopsticks,pop music,jeju island
A trip to Thailand|bangkok,elephant,pad thai,temple,monk,phuket,orchid,tuk tuk,floating,rice,siamese cat,massage,coconut
A trip to Vietnam|hanoi,saigon,noodle soup,rice paddy,cone hat,mekong,lantern,water puppet,motorbike,bamboo,silk,dragon,lotus
A trip to the Philippines|manila,coconut,jeepney,mango,tarsier,islands,coral,adobo,volcano,fiesta,lumpia,cebu,pearls
A trip to Indonesia|jakarta,bali,komodo,java,batik,sumatra,volcano,orangutan,temple,gamelan,satay,nutmeg,rice terrace
A trip to Nepal|kathmandu,everest,sherpa,yak,prayer flag,himalaya,temple,lentils,trekking,tiger,buddha,momos,monk
A trip to Mongolia|genghis,yurt,horse,gobi desert,camel,eagle hunter,steppe,wrestling,throat song,falcon,fossils,mutton,archery
A trip to New Zealand|auckland,wellington,kiwi,maori,sheep,rugby,hobbit,fjord,geyser,fern,glacier,haka,lamb
A trip to Fiji|suva,coral reef,coconut,kava,sugar cane,lagoon,canoe,firewalking,snorkel,hibiscus,bula,rugby,palm
A trip to Pakistan|karachi,lahore,islamabad,cricket,himalaya,mango,indus,biryani,kebab,painted bus,snow leopard,shawl,mosque
A trip to Iran long called Persia|tehran,carpet,saffron,pistachio,caviar,poetry,mosaic,persepolis,garden,pomegranate,kebab,rose water,desert
The life of an otter|river,slide,whiskers,playful,clams,kelp,webbed,thick fur,floating,pups,holding,burrow,swimmer
The life of a raccoon|bandit,mask,trash can,ringed tail,clever,paws,crawfish,midnight,climbing,den tree,washing,chatter,kits
The life of a skunk|stripe,spray,waddle,grubs,stinky,burrow,warning,tomato juice,foraging,bushy,kits,insects,dusk
The life of a porcupine|quills,rodent,tree bark,barbed,waddling,salt lick,gnawing,climber,lonely,whining,needles,slowly,hemlock
The life of a hedgehog|spines,rolled up,garden,snuffle,beetles,hibernate,hoglet,nocturnal,snout,slugs,leaf pile,england,prickly
The life of a beaver|lodge,dam builder,flat tail,gnawing,aspen,stream,kits,engineer,teeth,swimming,slapping,pond,branches
The life of a squirrel|acorn,bushy tail,scamper,oak tree,chatter,leaping,nest,burying,bird feeder,gray,nibble,branch,winter
The life of a rabbit|burrow,cottontail,clover,hopping,long ears,warren,nibbling,thump,twitch,litter,garden,bunny,fluffy
The life of a fox|cunning,red coat,den hole,vixen,hunting,bushy,pouncing,henhouse,kits,snowy,listening,swift,brush tail
The life of a wolf|pack,howling,alpha,tundra,den site,hunting,pups,territory,gray coat,moonlit,tracking,caribou,loyal
The life of a deer|antlers,fawn,doe,meadow,white tail,graceful,spotted,velvet,leaping,acorns,browse,alert,hooves
The life of a moose|antlers,swamp,bullwinkle,dewlap,long legs,calf,pondweed,wading,enormous,maine,willow,shaggy,bellow
The life of a buffalo|prairie,shaggy,herd,thunder,wallow,stampede,horned,plains,grazing,calves,sacred,nickel,hump
The life of a camel|hump,desert,caravan,long lashes,spitting,thirsty,wide feet,bedouin,sahara,stubborn,saddle,oasis,bactrian
The life of a giraffe|long neck,acacia,spotted,savanna,tallest,blue tongue,treetops,gallop,calf,graceful,ossicone,silent,patterned
The life of a zebra|stripes,savanna,herd,stallion,braying,grassland,mane,gallop,foal,water hole,lion,pattern,migration
The life of a hippopotamus|river,yawning,enormous,mud bath,tusks,grazing,africa,snorting,sunburn,calf,submerge,dangerous,barrel
The life of a rhinoceros|horn,armor,charging,thick skin,wallow,savanna,poacher,oxpecker,grassland,calf,nearsighted,endangered,tough
The life of a monkey|banana,swinging,grooming,treetop,chatter,long tail,playful,jungle,clever,troop,peeling,screech,acrobat
The life of a gorilla|silverback,chest beat,knuckles,rainforest,gentle,leafy nest,troop,infant,mountain,strong,bamboo,koko,sign words
The life of a panda|bamboo,china,black patch,cuddly,zookeeper,cub,chewing,thumb,snowy,sleepy,climbing,rare,rolling
The life of a koala|eucalyptus,australia,joey,sleeping,pouch,gray fur,treetop,claws,slow moving,gum leaves,fuzzy,big nose,cling
The life of a kangaroo|joey,pouch,hopping,outback,boxing,long tail,australia,leaping,mob,grassland,powerful,wallaby,jack
The life of an armadillo|armor,digging,texas,rolled,ants,burrow,highway,quadruplets,grubs,long nose,claws,night,bony plates
The life of a bat|cave,echoes,upside down,nocturnal,insects,flapping,colony,fruit,guano,belfry,flying,roosting,mosquito
The life of a mole|tunnel,digging,velvet,nearly blind,earthworm,paws,garden,burrow,underground,molehill,snout,darkness,grubs
The life of a mouse|cheese,whiskers,nibble,hole,squeak,trap,pantry,scurry,tiny,crumbs,long tail,field,quiet
The life of a sheep|fleece,lamb,shearing,pasture,bleat,ewe lamb,shepherd,flock,mutton,grazing,woolly,meadow,bellwether
The life of a pig|mud hole,snout,oinking,piglet,curly tail,slop,truffle,trotters,sty,corncob,squeal,clever,wilbur
The life of a donkey|braying,long ears,stubborn,burro,cart,nativity,pack,jenny,gray,sure footed,eeyore,hooves,loyal
The life of a turtle|shell,slowly,beach nest,pond log,basking,leathery,hatchling,ancient,snapping,swimming,box,sea grass,patient
The life of a dolphin|clicking,leaping,pod,bottlenose,playful,echoes,flipper,blowhole,surfing,clever,rescue,ocean,whistle
The life of a seal|flipper,barking,blubber,ice floe,pup,whiskers,diving,herring,basking,rocky shore,clapping,sleek,balance
The life of a shark|fins,hunter,teeth,great white,hammerhead,gills,cartilage,circling,reef,nursery,bite,ancient,ocean
The life of an octopus|tentacle,ink cloud,camouflage,eight arms,suckers,den,clever,squeeze,three hearts,crab dinner,coral,escape,jar
The life of a salmon|upstream,leaping,spawning,river,silver,hatchery,grizzly,gravel,ocean,rapids,pink,smoked,ladder
The life of a frog|lily pad,tadpole,croaking,hopping,pond,sticky,tongue,green,fly catcher,slimy,webbed,chorus,prince
The life of a snake|slither,fangs,hissing,shedding,coiled,scales,venom,rattle,burrow,forked,basking,swallow,striped
The life of an eagle|talons,soaring,nest,feathers,majestic,salmon,hooked beak,cliff,freedom,eaglet,hunting,bald,wingspan
The life of an owl|hooting,midnight,wise,barn,silent wing,mouse,talons,feathers,big eyes,pellet,perch,snowy,head turn
The life of a hummingbird|nectar,hovering,tiny,trumpet vine,feeder,ruby throat,buzzing,long bill,blossom,migrate,jewel,backwards,sugar
The life of a robin|red breast,worm,blue egg,spring,nest,lawn,singing,cheerful,fledgling,migrate,orchard,dawn,berries
The life of a crow|cawing,clever,shiny,black wing,cornfield,scarecrow,murder,tool user,roost,fable,pitcher,mischief,feather
The life of a goose|honking,flying south,gander,gosling,feathers,pond,golden egg,hissing,migrate,grazing,webbed,down,formation
The life of a duck|quacking,waddle,mallard,pond,duckling,webbed,bread crumb,feathers,diving,drake,puddle,marsh,bill
The life of a rooster|crowing,sunrise,barnyard,comb,wattle,strutting,tail feather,spurs,fence post,proud,weathervane,hens,scratching
The life of a turkey|gobble,wattle,strutting,drumstick,feathers,roost,pilgrims,snood,fan tail,wild,farmyard,jenny,cornmeal
The life of a peacock|feathers,strutting,blue,fan tail,eyespot,proud,screaming,courtyard,peahen,shimmer,crest,india,display
The life of a penguin|waddle,ice,huddle,tuxedo,antarctica,sliding,egg on feet,krill,diving,flippers,colony,emperor,chick
The life of a flamingo|pink,one leg,shrimp,lagoon,long neck,flock,feathers,mud nest,florida,wading,algae,balancing,curved
The life of a honeybee|hive,pollen,waggle,nectar,stinger,worker,queen,clover,honeycomb,buzzing,garden,wax,swarm
The life of a worm|garden,soil,wiggle,compost,fish hook,robin,rain,tunnel,castings,segment,slimy,earth,pink
The life of a dragonfly|wings,pond,shimmer,hovering,mosquito,nymph,cattail,darting,huge eyes,summer,reeds,jewel,hunter
The life of a grasshopper|leaping,meadow,green,long legs,chirping,fable,wheat,summer,wings,hopping,field,locust,chewing
The life of a seahorse|curly tail,coral,father,pouch,tiny,upright,seaweed,floating,snout,bony,drifting,armor,sea grass
The life of a polar bear|ice,white fur,seal hunt,arctic,cub,swimming,huge paws,snow den,hungry,powerful,melting,tundra,black skin
The life of a grizzly bear|salmon,claws,hump,berries,hibernate,cub,roaring,montana,den,honey,mountain,enormous,river
The life of a lion|mane,roaring,pride,savanna,cub,lioness,king,napping,golden,hunting,paws,zebra,majestic
The life of an elephant|trunk,tusks,herd,memory,peanut,ivory,africa,trumpet,gray,mud bath,wrinkles,matriarch,enormous
The life of a house cat|purring,litter box,nap,windowsill,catnip,whiskers,mouse,meow,yarn,scratching,lap,tuna,curious
The life of a hound dog|sniffing,long ears,baying,rabbit trail,porch,howling,loyal,hunting,floppy,drool,possum,bark,tracking
The story of Rosa Parks|montgomery,bus seat,seamstress,arrest,boycott,courage,alabama,church,tired feet,equality,freedom,december,medal
The story of Harriet Tubman|railroad,freedom,maryland,north star,lantern,spy,nurse,moses,night,quaker,courage,union army,ninety
The story of Frederick Douglass|speech,abolition,newspaper,freedom,maryland,lincoln,reading,escape,author,rochester,fourth,orator,sailor
The story of Molly Pitcher|cannon,monmouth,water,pitcher,battle,husband,heat,sergeant,jersey,brave,revolution,gunner,thirsty
The story of Abigail Adams|letters,ladies,quincy,president,remember,farm,boston,laundry,john,braintree,advice,white house,smallpox
The story of Dolley Madison|ice cream,turban,hostess,portrait,quaker,fire,james,parties,washington,carolina,rescue,british,drawing room
The story of Eleanor Roosevelt|first lady,hyde park,franklin,column,human rights,shy,travel,united,radio,niece,courage,miner,allenswood
The story of Jacqueline Kennedy|pillbox,pink suit,camelot,john,caroline,editor,france,horseback,gloves,tour,pearls,arlington,elegant
The story of Queen Elizabeth the Second|corgi,crown,london,throne,philip,balmoral,windsor,handbag,horses,jubilee,mechanic,charles,brooch
The story of Saint Nicholas|myra,bishop,gift,gold coins,chimney,stocking,sailors,children,santa,december,generous,secret,dowry
The story of Saint Francis|assisi,animals,birds,wolf,italy,poverty,prayer,clare,friar,peace,leper,brother sun,manger
The story of Saint Patrick|ireland,shamrock,shepherd,snakes,bishop,slave,pirates,march,dream,britain,faith,bells,escape
The story of Mother Teresa|calcutta,nun,poor,sari,albania,hospice,nobel,prayer,kindness,slums,sisters,orphan,humble
The story of Corrie ten Boom|watchmaker,haarlem,hiding place,holland,sister betsie,ravensbruck,forgive,closet,bible,speaker,family,courage,ration card
The story of Anne Frank|diary,attic,amsterdam,kitty,hiding,bookcase,margot,otto,chestnut,writing,peter,whisper,hope
The story of Florence Nightingale|lamp,nurse,crimea,owl,london,charts,hospital,soldiers,clean water,teacher,florence,letters,scutari
The story of Clara Barton|red cross,battlefield,nurse,teacher,patent,wagon,bandages,missing,maryland,flood,angel,bullet,bostonts
The story of Marie Curie|radium,poland,paris,polonium,nobel,pierre,laboratory,x ray truck,notebook,glowing,physics,daughter,chemist
The story of Albert Einstein|relativity,violin,wild hair,princeton,germany,physics,patent,genius,sailboat,equation,energy,nobel,pipe
The story of Isaac Newton|apple,gravity,prism,calculus,laws,cambridge,telescope,motion,england,plague,coins,knight,genius
The story of Galileo|telescope,jupiter,italy,moons,pendulum,pisa,tower,sun spots,trial,stars,venus,inventor,blindness
The story of the man who painted the night|vincent,sunflower,starry,ear,theo,arles,yellow,brush,holland,wheat field,cafe,letters,cypress
The story of Michelangelo|sistine,david,marble,chisel,ceiling,florence,pope,scaffold,pieta,sculptor,rome,fresco,adam
The story of Mozart|piano,austria,genius,opera,salzburg,sonata,wig,magic flute,vienna,requiem,father,symphony,figaro
The story of Beethoven|deaf,symphony,bonn,moonlight,piano,vienna,ode to joy,temper,sonata,composer,ear trumpet,ninth,elise
The story of Ray Charles|piano,georgia,blind,soul,florida,glasses,genius,raelettes,gospel,hit song,grammy,saxophone,braille
The story of Stevie Wonder|harmonica,motown,piano,superstition,detroit,sunshine,braids,little,birthday,grammy,braille,drums,wonder
The story of Louis Armstrong|trumpet,satchmo,jazz,new orleans,scat,handkerchief,cornet,wonderful,smile,chicago,gravel,parade,hello dolly
The story of Elvis Presley|graceland,memphis,tupelo,jumpsuit,hound dog,guitar,sideburns,gospel,priscilla,las vegas,cadillac,blue suede,peanut
The story of Dolly Parton|smoky,coat,jolene,butterfly,wig,rhinestone,cabin,books,banjo,porter,nine to five,tennessee,laughter
The story of Patsy Cline|crazy,virginia,country,nashville,cowgirl,walking,airplane,pieces,opry,sweet dreams,alto,fringe,decca
The story of Walt Disney|mickey,cartoon,snow white,anaheim,pencil,castle,oswald,missouri,trains,dumbo,studio,florida,imagine
The story of Charlie Chaplin|derby hat,cane,mustache,silent,london,tramp,comedy,baggy,the kid,director,waddle,modern,city lights
The story of Lucille Ball|redhead,comedy,desi,chocolate,conga,ethel,studio,new york,slapstick,cuba,vitamins,fred,giggles
The story of Mister Rogers|sweater,sneakers,trolley,neighbor,puppet,king friday,piano,kindness,pittsburgh,goldfish,minister,feelings,daniel tiger
The story of Jim Henson|muppet,kermit,puppet,big bird,piggy,felt,fozzie,sesame,green,rainbow,gonzo,labyrinth,fraggle
The story of Doctor Seuss|cat in hat,green eggs,grinch,horton,lorax,rhyme,theodor,whoville,truffula,thneeds,sam i am,cartoon,springfield
The story of Beatrix Potter|rabbit,lake,sheep farm,hedgehog,england,sketch,jemima,watercolor,mushrooms,tailor,benjamin,garden,squirrel
The story of Laura Ingalls Wilder|prairie,cabin,pa's fiddle,almanzo,mary,wisconsin,blizzard,covered,sod house,rose,missouri,dakota,teacher
The story of Mark Twain|riverboat,missouri,huck,tom,white suit,comet,humor,cigar,hannibal,hartford,nevada,lecture,frog
The story of Charles Dickens|london,scrooge,oliver,tiny tim,factory,debt,copperfield,readings,railway,novels,ghosts,fog,pip
The story of William Shakespeare|globe,stratford,hamlet,quill,sonnet,anne,london,romeo,stage,macbeth,playwright,bard,tempest
The story of Jane Austen|novels,emma,bath,england,darcy,tea table,sisters,writing desk,ballroom,letters,bonnet,hampshire,persuade
The story of Agatha Christie|mystery,poirot,marple,poison,orient,mousetrap,devon,nile,pharmacy,missing,detective,typewriter,archie
The story of Anne Sullivan|helen,teacher,water pump,perkins,braille,orphan,ireland,miracle,tewksbury,fingers,patience,college,glasses
The story of Sacagawea|shoshone,baby,lewis,clark,interpreter,river,horses,missouri,canoe,dollar coin,beaver tail,pacific,brother
The story of Pocahontas|virginia,powhatan,jamestown,john rolfe,england,matoaka,corn,tobacco,rebecca,peace,london,thomas,playful
The story of Geronimo|apache,arizona,warrior,canyon,surrender,mexico,medicine,mountains,parade,escape,family,rifle,fort sill
The story of Sitting Bull|lakota,dakota,vision,warrior,canada,bighorn,buffalo,chief,standing rock,eagle,peace pipe,custer,holy man
The story of Chief Joseph|nez perce,oregon,montana,canada,retreat,winter,surrender,horses,wallowa,peace,tired heart,speech,thunder
The story of Sequoyah|cherokee,alphabet,syllabary,talking leaf,tennessee,silver,newspaper,turban,daughter,georgia,oklahoma,symbols,pipe
The story of Amelia Earhart|pilot,kansas,atlantic,airplane,scarf,goggles,lockheed,pacific,howland,freckles,navigator,solo flight,mystery
The story of Charles Lindbergh|spirit,paris,pilot,atlantic,solo,minnesota,lucky lindy,sandwich,airmail,sleepless,parade,new york,anne
The story of Neil Armstrong|moon,apollo,ohio,pilot,small step,eagle,buzz,houston,bootprint,gemini,astronaut,quiet,hero
The story of John Glenn|orbit,friendship,ohio,marine,senator,astronaut,shuttle,mercury,annie,pilot,capsule,fireflies,parade
The story of Sally Ride|astronaut,physics,challenger,shuttle,tennis,robot arm,california,pioneer,teacher,space,houston,books,june
The story of Jacques Cousteau|diver,calypso,ocean,red cap,france,aqualung,shark,coral,camera,submarine,silent world,explorer,dolphin
The story of Jane Goodall|chimpanzee,gombe,africa,notebook,termite,tool use,forest,greybeard,london,ponytail,jubilee,patience,binoculars
The story of John Muir|yosemite,mountains,sequoia,glacier,walking,scotland,nature,beard,sierra club,alaska,journal,eyesight,wilderness
The story of Theodore Roosevelt|teddy bear,rough rider,big stick,glasses,ranch,moose,canal,parks,cuba,dakota,asthma,mustache,safari
The story of Abraham Lincoln|log cabin,honest,beard,tall hat,kentucky,mary todd,lawyer,penny,tad,illinois,emancipate,wrestler,theater
The story of George Washington|mount vernon,general,false teeth,cherry tree,martha,virginia,river,president,dollar,surveyor,valley forge,horse,farewell
The story of Thomas Jefferson|monticello,quill pen,virginia,louisiana,violin,books,inventor,president,macaroni,garden,paris,july,nickel
The story of Martin Luther|wittenberg,hammer,bible,monk,germany,hymn,pope,worms,castle,mighty,reform,katharina,thunder
The story of Billy Graham|crusade,evangelist,stadium,carolina,preacher,bible,ruth,invitation,president,radio,dairy farm,choir,wheaton
The story of Gandhi|india,salt march,peace,spinning,sandals,fasting,prayer,lawyer,glasses,cotton,walking,africa,independence
The story of Nelson Mandela|prison,president,island,freedom,africa,forgive,rugby,garden,lawyer,peace,village,nobel,patience
The story of Winston Churchill|london,cigar,victory,bulldog,speech,blitz,painter,blood,clementine,bow tie,radio,finest hour,tears
The story of Marco Polo|venice,china,kublai khan,silk,spices,camels,caravan,desert,prison,journey,jade,father,paper money
The story of Christopher Columbus|nina,pinta,santa maria,spain,isabella,genoa,island,compass,indies,october,sailor,atlantic,storms
The story of Blackbeard|pirate,smoking,carolina,cutlass,ship,revenge,teach,treasure,cannon,caribbean,fuses,ocracoke,fearsome
Words that begin with BL|blanket,blossom,blizzard,blender,blueberry,blister,blacksmith,blessing,blouse,bleachers,blunder,blink,blemish
Words that begin with BR|bracelet,broccoli,brother,bridge,breakfast,brownie,bronco,brilliant,bruise,brush,breeze,bramble,bracket
Words that begin with CH|cheese,chicken,chocolate,cheerful,chimney,chapter,charcoal,cherish,chipmunk,channel,champion,checkers,chestnut
Words that begin with CL|clover,cloud,clarinet,classroom,clatter,climate,clothespin,clumsy,clever,cluster,clinic,cleaning,clapping
Words that begin with CR|cracker,cricket,crocodile,crayon,cradle,cranberry,crescent,crystal,cruise,crumble,crooked,crutches,creamy
Words that begin with DR|dragon,drawer,dresser,driveway,dripping,drummer,dream,drought,drizzle,drama,drugstore,drifting,dreary
Words that begin with FL|flannel,flower,flamingo,flute,flashlight,flavor,floating,flicker,flounder,flurry,flyswatter,flood,fleece
Words that begin with FR|freckle,friend,frosting,freedom,french fry,fringe,frigid,fragile,freeway,freezer,fruitcake,frantic,frame
Words that begin with GL|glasses,glitter,glove,glory,glacier,glimmer,globe,glider,gloomy,glossy,glance,gleaming,glue stick
Words that begin with GR|grandma,grapefruit,gravy,grateful,grocery,griddle,graduate,green bean,grumpy,gravel,gracious,grill,grass
Words that begin with PL|plumber,planet,platter,playground,pleasant,plywood,pleated,pliers,plastic,plaza,plentiful,plunger,pluck
Words that begin with PR|pretzel,princess,present,promise,prairie,printer,practice,precious,prancing,probably,propeller,prune,proud
Words that begin with SC|scarf,scooter,school,scallop,scamper,scarlet,scissors,scrapbook,scramble,scribble,scoundrel,scientist,scold
Words that begin with SH|shampoo,shovel,sheriff,shiver,shoelace,shortcake,shutter,shelter,shadow,shrimp,shepherd,sherbet,shuffle
Words that begin with SK|skillet,skeleton,skateboard,sketch,skirt,skylight,skinny,skyscraper,skipping,skunk,skydiver,skeptic,skewer
Words that begin with SL|slipper,sleeping,slender,slapstick,slingshot,sluggish,slogan,slice,slowpoke,slush,sleigh,slam dunk,slumber
Words that begin with SM|smile,smoke,smooth,smudge,smother,smuggler,smart,smash,smitten,small talk,smorgasbord,smelling,smithy
Words that begin with SN|sneakers,sniffle,snowflake,snapshot,snoring,snuggle,sneeze,snippet,snorkel,snail,snicker,snooping,snack
Words that begin with SP|spaghetti,sparkle,spider,spinach,sprinkle,spotlight,sponge,spelling,splendid,spatula,sprout,spicy,speech
Words that begin with ST|strawberry,station,stocking,stubborn,storybook,stapler,statue,steamer,stitching,stomach,stranger,stadium,stove
Words that begin with SW|sweater,swimming,sweetheart,swallow,switch,swivel,swamp,sweeping,swindler,sword,swift,swordfish,swollen
Words that begin with THR|throne,thread,thrifty,thrill,throat,thresher,three,thriller,throng,throttle,through,thrashing,throwing
Words that begin with TR|trumpet,tractor,treasure,triangle,trolley,trophy,trouble,traffic,trampoline,truffle,travel,tribute,trousers
Words that begin with TW|twinkle,twelve,twilight,twister,twins,twenty,tweezers,tweed,twirling,twig,twosome,twice,twitch
Words that begin with WH|whistle,whisper,wheelchair,whiskers,wheat,whimper,whirlwind,whale,whittle,white lie,wharf,wholesome,whipping
Words that begin with QU|queen,quilt,quarter,quicksand,quiet,quartet,quiver,question,quill,quaint,quench,quarrel,quotation
Words that end in OW|rainbow,pillow,meadow,shadow,willow,sparrow,elbow,burrow,tomorrow,marshmallow,narrow,window,yellow
Words that end in LE|candle,puzzle,bubble,turtle,maple,pickle,thistle,bundle,giggle,saddle,needle,castle,ruffle
Words that end in ET|basket,bucket,trumpet,blanket,ticket,velvet,closet,racket,sonnet,locket,garnet,cricket,puppet
Words that end in ER around the house|shower,toaster,drawer,washer,blender,cooler,heater,dresser,sweeper,strainer,hammer,poster,planter
Words that end in O|piano,tomato,potato,banjo,volcano,buffalo,tornado,flamingo,mango,bingo,cello,domino,radio
Words that end in A|banana,pasta,gorilla,umbrella,camera,vanilla,panda,sofa,opera,lasagna,tiara,idea,pizza
Words that end in IC|magic,music,picnic,attic,traffic,garlic,comic,plastic,arctic,fabric,mosaic,clinic,panic
Words that end in OUS|famous,nervous,generous,delicious,curious,jealous,dangerous,enormous,precious,marvelous,hideous,poisonous,humorous
Words that end in ACK and OCK|backpack,haystack,shamrock,peacock,hammock,flapjack,warlock,padlock,racetrack,paddock,livestock,knapsack,hopscotch
Words that begin with rain and wind|rainbow,windmill,raincoat,windshield,raindrop,windpipe,rainfall,windbreaker,rainforest,windfall,rainstorm,windsock,windowpane
Words that begin with sea|seashell,seaweed,seafood,seahorse,seagull,sea lion,seaport,seasick,seaside,seaplane,seafarer,sea salt,sea urchin
Words that begin with day and night|daylight,nightgown,daydream,nightmare,daybreak,nightstand,daycare,nightfall,daytime,nightclub,night owl,day trip,nightlight
Words that begin with home and house|homework,housecoat,homemade,housefly,homesick,housewife,hometown,houseboat,homeland,housework,home run,houseplant,homeroom
Words that begin with book and paper|bookshelf,paperback,bookmark,paperweight,bookworm,papercut,bookcase,paper clip,bookstore,papergirl,bookkeeper,paper doll,bookend
Words that begin with head and hair|headache,hairbrush,headlight,hairpin,headband,haircut,headline,hairspray,headphones,hairnet,headboard,hairdo,headstrong
Words that begin with back|backpack,backyard,backbone,backstage,backhoe,backfire,background,backseat,backdoor,backspace,backstroke,backtrack,backhand
Words that begin with air|airplane,airport,airmail,airtight,airline,airbag,airwaves,aircraft,airship,airfield,airsick,airbrush,airlift
Words that begin with eye and ear|eyebrow,earring,eyelash,earthworm,eyelid,earmuffs,eyeglass,earache,eyesight,earphone,eyeball,earplug,eye patch
Words that begin with horse|horseshoe,horseback,horsefly,horseradish,horseplay,horsepower,horsehair,horse show,horseman,horse trailer,horse sense,horse barn,horsetail
Words that begin with dog and cat|doghouse,catnip,dogwood,catfish,dog collar,cattail,dog tag,catwalk,dogsled,catcher,dogtrot,cat burglar,dog biscuit
Words that begin with bird and fish|birdhouse,fishhook,birdbath,fishbowl,birdseed,fish tank,birdcage,fishnet,birdsong,fishpond,bird dog,fish fry,birdbrain
Words that begin with door, bed and table|doorbell,bedroom,tablecloth,doormat,bedspread,tablespoon,doorstep,bedtime,tabletop,doorway,bedbug,doorknob,bedrock
Words that begin with apple, corn and pea|applesauce,cornbread,peanut,apple pie,cornstalk,pea soup,cornmeal,apple tree,peacock,cornfield,pea pod,cornflower,apple butter
Words that begin with sweet and honey|sweetheart,honeycomb,sweet tea,honeymoon,sweet corn,honeydew,sweetgrass,honeybee,sweet pea,honeysuckle,sweetmeats,honey mustard,sweet tooth
Words that begin with up and down|upstairs,downtown,upside,downpour,upbeat,downhill,uproar,downstream,uphill,downsize,uptown,downwind,upstage
Words that begin with out and in|outfield,inside,outlaw,inchworm,outdoors,income,outlet,indoors,outfit,insight,outgrow,input,outcome
Words that begin with key, lock and ring|keyboard,locksmith,ringleader,keyhole,locker,ringmaster,keychain,ringworm,locket,keystone,ringtone,keynote,lockjaw
Words that begin with sand and stone|sandbox,stonewall,sandpaper,stonework,sandcastle,stoneware,sandwich,sandstorm,stone age,sandpiper,stone cold,sandal,sand dollar
Words that begin with gold and silver|goldfish,silverware,golden,silversmith,goldenrod,gold mine,silver fox,goldfinch,gold medal,silverfish,gold dust,gold leaf,silver screen
Words that begin with wood and tree|woodpecker,treetop,woodwork,tree frog,woodland,treehouse,woodshed,tree trunk,woodwind,tree line,woodpile,tree sap,wood stove
Words that begin with some, any and every|someone,anything,everybody,somehow,anyway,everyday,somewhere,anybody,everything,sometimes,anymore,everywhere,someday
Words that begin with super|superman,superstar,supermarket,supervisor,superpower,supernova,superb,superhero,supersonic,superhuman,superglue,superior,superwoman
Words that begin with tele and micro|telephone,microphone,television,microscope,telescope,microwave,telegram,microchip,telepathy,microbe,telegraph,microfilm,telethon
Words that begin with re|recipe,repair,remember,reward,return,rescue,reflect,record,refresh,report,remodel,replace,request
Words that begin with un|unhappy,unlock,unwrap,unpack,unusual,unfair,uncover,unlucky,untangle,unzip,unfold,unknown,untie
Words that begin with dis and mis|disappear,mistake,discover,misplace,dishonest,mischief,dislike,misspell,discount,misfit,disguise,mislead,distant
Words that begin with pre and post|preheat,postcard,preview,postpone,preschool,postage,prepare,postmark,predict,poster,prevent,postman,prefix
Words that hide the word ant|elephant,pants,giant,lantern,infant,mantle,merchant,panther,pageant,antler,santa,servant,banter
Words that hide the word art|heart,party,smart,chart,artist,cartoon,garter,quarter,martian,apart,tartan,artichoke,start
Words that hide the word ear|pearl,heart,bearded,search,weary,learn,beard,earring,gear,yearbook,earthquake,clearing,spear
Words that hide the word ring|string,spring,earring,bring,steering,wandering,herring,firing,caring,daring,fringe,syringe,offering
Words that hide the word age|garage,cabbage,village,package,message,sausage,cottage,luggage,bandage,courage,stage,wagered,savage
Words that hide the word old|folder,golden,soldier,holder,scold,marigold,household,blindfold,moldy,threshold,bolder,older,colder
Words that hide the word ten|kitten,often,listen,tennis,mitten,attend,gluten,tender,molten,potent,written,rotten,antenna
Words with a V in the middle|river,seven,cover,velvet,evening,favorite,heaven,lavender,beaver,savings,clover,oven,novel
Words with a Z in them|lizard,puzzle,pretzel,zipper,blizzard,horizon,dozen,wizard,drizzle,zebra,breeze,trapeze,gazebo
Words with an X in them|taxi,mixer,saxophone,relax,oxygen,texture,exhausted,boxing,explore,mexico,axle,waxing,sixteen
Words with a J in them|jacket,major,banjo,ninja,enjoy,jungle,project,pajamas,jigsaw,injury,jelly,object,majesty
Words with a soft C|circus,city,pencil,celery,cereal,cinema,palace,circle,celebrate,recipe,icing,lettuce,bicycle
Words with PH that sounds like F|phone,dolphin,elephant,alphabet,photo,nephew,trophy,pharmacy,graph,gopher,phantom,orphan,sapphire
Words with GH that you can hear or not|laughter,daughter,enough,naughty,tough,midnight,cough,neighbor,rough,sleigh,ghost,thought,weigh
Words with a silent letter L or T|whistle,salmon,castle,walking,listen,almond,wrestle,chalk,fasten,folks,bustle,calf,bristle
Words with two syllables and a smile|giggle,happy,sunny,tickle,cuddle,silly,jolly,merry,bubbles,cheerful,wiggle,playful,peachy
Words with four syllables|watermelon,caterpillar,television,alligator,motorcycle,macaroni,information,mozzarella,dandelion,pepperoni,escalator,avocado,supermarket
Words that are the same forward and back|kayak,level,racecar,noon,radar,civic,madam,rotor,refer,solos,stats,tenet,deed
Words that are spelled almost alike|desert,dessert,quiet,quite,angel,angle,loose,lose,breath,breathe,trail,trial,diary
Everything tomato|ketchup,salsa,marinara,vine,cherry,beefsteak,slicing,garden,juice,bisque,sauce,sun dried,roma
Everything potato|french fry,mashed,baked,chips,skins,tater tots,salad,scalloped,hash brown,russet,pancakes,gnocchi,eyes
Everything apple|cider,sauce,orchard,core,crisp,peeler,dumpling,worm,caramel,granny,strudel,butter,teacher
Everything banana|split,bread,peel,pudding,monkey,bunch,smoothie,plantain,cream pie,chips,tropical,yellow,foster
Everything strawberry|shortcake,jam,patch,sundae,daiquiri,seeds,basket,milkshake,festival,rhubarb,cream,june,chocolate
Everything lemon|lemonade,zest,meringue,sour,squeeze,wedge,drops,yellow,pledge,chicken,pucker,curd,lozenge
Everything orange the fruit|juice,peel,marmalade,florida,navel,vitamin,grove,zest,segment,mandarin,blossom,sherbet,smoothie
Everything corn|popcorn,cob,husk,bread,tortilla,chowder,silk,fritter,kernel,maze,syrup,starch,hominy
Everything chicken|nuggets,wings,drumstick,noodle soup,roasted,dumplings,coop,fried steak,pot pie,salad,feathers,casserole,gravy
Everything cheese|grated,cracker,melted,pizza,mouse,fondue,slices,holes,macaroni,burger,puffs,curds,dairy
Everything bread|slice,crust,toast,dough,yeast,loaf,crumbs,butter,bakery,sandwich,basket,kneading,stuffing
Everything milk|glass,cow,carton,shake,chocolate,mustache,cereal,dairy,bottle,creamy,cookies,powdered,calcium
Everything butter|churn,melting,toast,salted,popcorn,biscuit,knife,dish,peanut,cookies,stick,frosting,creamy
Everything salt|shaker,ocean,pretzel,pepper,preserve,cracker,grinder,mine,sprinkle,popcorn,brine,pinch,wound
Everything honey|bees,comb,sticky,biscuit,golden,jar,clover,dipper,nectar,bear,tea,hive,mustard
Everything peach|cobbler,fuzzy,georgia,pit,orchard,jam,nectarine,cream,blossom,summer,juicy,pickled,melba
Everything pumpkin|pie,patch,jack o lantern,seeds,latte,carving,vine,muffin,spice,carriage,orange,stem,october
Everything carrot|cake,rabbit,stick,juice,peeler,coin,snowman nose,roasted,garden,soup,eyesight,leafy top,orange
Everything onion|rings,tears,soup,slicing,layers,sweet,vidalia,bulb,chives,breath,scallion,powder,grilled
Everything bacon|sizzle,strip,crispy,breakfast,grease,smoked,skillet,lettuce,wrapped,maple,turkey,canadian,jam
Everything ham|glazed,sandwich,spiral,holiday,smoked,biscuit,honey,bone soup,cloves,pineapple,country,slices,swiss
Everything hamburger|bun,patty,pickles,ketchup,grill,cheese,onion,french fry,mustard,lettuce,drive in,tomato,double
Everything pizza|crust,pepperoni,mushroom,delivery,cheese,sauce,oven,slices,sausage,box,topping,anchovy,pineapple
Everything rice|steamed,pudding,wild,fried,paddy,brown,cooker,grain,chopsticks,wedding,cakes,sushi,pilaf
Everything beans|baked,chili,pinto,burrito,soup,refried,cornbread,green,kidney,jelly,sprouts,string,lima
Everything vanilla|ice cream,bean,extract,orchid,pudding,wafer,frosting,scented,custard,mexico,candle,latte,sugar
Everything coffee|beans,mug,grinder,cream,filter,roasted,morning,espresso,drip,cafe,sugar,caffeine,refill
Everything salad|lettuce,dressing,crouton,tomato,tongs,caesar,radish,cucumber,bowl,chef,tossed,vinegar,potato
Everything pie|crust,pan,meringue,slice,cherry,rolling pin,lattice,pecan,filling,bakery,custard,whipped,oven
Everything cake|layers,candles,frosting,birthday,sponge,slice,wedding,batter,sprinkles,bundt,oven,cherry top,flour
Everything cookie|dough,jar,chips,oatmeal,milk,cutter,sprinkles,sugar,baking,crumbs,monster,ginger,wafer
Everything doughnut|glazed,hole,sprinkles,jelly,coffee,police,frying,sugar,maple bar,twist,dozen,bakery,cinnamon
Everything ice cream|cone,scoop,sundae,cherry,truck,melting,vanilla,freezer,sprinkles,float,brain freeze,banana,fudge
Everything popcorn|kernel,butter,movies,salted,microwave,bucket,popping,caramel,string,fluffy,husk,skillet,kettle
Everything turkey dinner|stuffing,gravy,drumstick,roasting,basting,cranberry,leftover,wishbone,carving,yams,platter,oven bag,napping
Everything water|faucet,glass,rain,thirsty,bottle,pipe,fountain,ocean,splash,ice cube,river,hose,drip
A day with a baker|oven mitt,flour,early,dough,loaves,rolling,customers,pastry,apron,yeast,icing,counter,cinnamon
A day with a barber|clippers,razor,haircut,mirror,cape,shave,sideburns,comb,stripes,customer,mustache,scissors,talc powder
A day with a carpenter|hammer,sawdust,lumber,nails,measure,sanding,blueprint,level,chisel,ladder,workbench,hinges,clamp
A day with a cashier|register,change,barcode,coupon,receipt,groceries,bagging,dollars,customer,scanner,quarters,line up,drawer
A day with a dentist|molar,drill,cavity,floss,x ray,mouthwash,toothpaste,gums,crown,mirror,cleaning,braces,chair
A day with a farmer|tractor,rooster,chores,milking,hayloft,overalls,plowing,harvest,barn,fences,sunrise,feed sack,livestock
A day with a fisherman|nets,harbor,bait,trawler,lobster,tide,anchor,captain,catch,rubber boots,seagulls,dawn,reel
A day with a janitor|mopping,broom,bucket,keys,trash can,polish,hallway,light bulb,vacuum,dustpan,sponge,repair,windows
A day with a librarian|catalog,shelves,borrow,whisper,due date,story hour,returns,novels,computer,reading,index,volumes,braille
A day with a mail carrier|letters,packages,stamps,route,mailbox,satchel,delivery,postcard,barking dog,address,bills,weather,parcel
A day with a mechanic|wrench,engine,grease,tires,oil change,brakes,battery,garage,toolbox,spark plug,muffler,jack,radiator
A day with a nurse|bandage,pulse,thermometer,medicine,chart,clinic,scrubs,patient,injection,kindness,stitches,night shift,comfort
A day with a pharmacist|pills,bottle,label,refill,dosage,tablets,syrup,counter,vitamins,insurance,allergy,capsule,advice
A day with a pilot|cockpit,runway,takeoff,altitude,landing,clouds,radio,copilot,throttle,turbulence,wings,uniform,flight plan
A day with a plumber|pipes,leak,wrench,faucet,drain,plunger,toilet,sink,gasket,water heater,sewer,puddle,valve
A day with a police officer|badge,siren,patrol,handcuffs,radio,traffic,uniform,report,protect,ticket,flashlight,whistle,cruiser
A day with a teacher|chalk,lesson,homework,recess,grades,spelling,apple,students,eraser,reading,desk,field trip,patience
A day with a veterinarian|puppy,vaccine,kitten,leash,paws,bandage,checkup,parrot,stitches,biscuits,fleas,horse,gentle
A day with a zookeeper|feeding,elephant,cages,monkeys,buckets,penguins,lions,cleaning,visitors,hay bale,reptile,giraffe,tigers
A day with a locksmith|keys,deadbolt,locked out,safe,tumbler,picks,door knob,hinge,copies,combination,latch,security,padlock
A day with a shoemaker|leather,laces,soles,heels,stitching,hammer,polish,boots,buckle,sandals,awl,tongue,glue pot
A day with a tailor|needle,thread,hem,measure,buttons,pins,thimble,suit,fabric,lining,cuffs,scissors,zipper
A day with a ranch hand|lasso,saddle,cattle,branding,fence,bunkhouse,spurs,horses,corral,chaps,hay bales,campfire,roundup
A day with a clockmaker|gears,springs,pendulum,chimes,cuckoo,hands,winding,tweezers,tick tock,numerals,repair,watches,magnify
A day with a seamstress|bobbin,pattern,gown,hemline,lace,pincushion,ruffles,sewing,satin,thread,pleats,thimble,curtains
A day with a radio announcer|microphone,music,headphones,station,news,request,commercial,listeners,weather,on the air,records,morning,traffic
A day with an astronaut|rocket,orbit,helmet,gravity,floating,launch,capsule,moonwalk,space suit,countdown,planet,oxygen,station
A day with an electrician|wires,outlet,fuse box,switch,voltage,ladder,current,pliers,insulation,breaker,lamp,socket,copper
A day with an eye doctor|eye chart,glasses,lenses,pupil,drops,vision,frames,retina,cataract,exam,glaucoma,contacts,light
Learning to knit|needles,yarn,stitches,scarf,purl,mittens,pattern,cast on,wool,ball,dropped,sweater,rows
Learning to read braille|dots,fingertips,cells,letters,slate,stylus,touch,pages,contraction,practice,louis,raised,volumes
Learning to ride a bicycle|pedals,balance,helmet,training,wobble,handlebars,knee pads,chain,sidewalk,brakes,kickstand,scrape,proud
Learning to play the piano|scales,keys,chords,bench,practice,pedal,melody,recital,fingers,sheet music,metronome,teacher,duet
Learning to play the guitar|strum,chords,strings,picks,frets,tuning,calluses,campfire,capo,rhythm,songs,strap,practice
Learning to type|keyboard,home row,fingers,letters,space bar,shift,speed,accuracy,practice,mistakes,sentence,enter,words
Learning to sew|needle,thread,buttons,hem,pinned,patches,fabric,scissors,thimble,knots,quilt,pillow,seam
Learning to skate|blades,wobbly,rink,falling,balance,gliding,laces,mittens,helmet,railing,spinning,bruises,frozen
Learning to sing|breathe,scales,melody,choir,harmony,pitch,solo,warm up,lyrics,humming,soprano,practice,microphone
Learning to juggle|beanbags,toss,catch,circus,rhythm,practice,dropping,scarves,clowns,three balls,hands,balance,laughter
Learning to paint|brushes,easel,canvas,mixing,colors,smock,water jar,landscape,portrait,strokes,palette,messy,framed
Learning to whittle|pocketknife,pine,shavings,porch,careful,carving,whistle,figures,thumb,blade,sanding,grandpa,basswood
Learning to sail|mast,rudder,wind,knots,anchor,tiller,life jacket,tacking,harbor,capsize,ropes,captain,breeze
Learning to garden|trowel,seeds,watering,compost,weeds,sprouts,gloves,sunshine,tomatoes,mulch,worms,harvest,planting
Learning to use a cane|tapping,curb,sidewalk,corner,crossing,stairs,listen,traffic,practice,folding,landmark,confident,travel
Learning to bake bread|yeast,flour,knead,rising,oven,loaf,crust,warm water,dough,butter,buttered pan,towel,patience
Learning to make candles|wax,wick,melting,mold,scent,pouring,lavender,jars,dipping,beeswax,cooling,vanilla,thermometer
Learning to make jewelry|beads,wire,clasp,pliers,string,earrings,pearls,pendant,charms,bracelet,crystal,silver,turquoise
Learning to weave a basket|reeds,splints,soaking,handle,willow,pattern,twining,rim,sweetgrass,picnic,strands,base,patience
Learning to play the drums|sticks,cymbals,snare,rhythm,beat,bass,pedal,loud,practice,marching,solo,stool,neighbors
Learning to play the harmonica|blues,breath,reeds,pocket,train song,campfire,draw,blow,chords,cowboy,melody,holes,bending
Learning to save money|piggy bank,budget,coins,interest,goals,allowance,coupons,account,patience,spending,needs,deposit,jar
Learning to fly a kite|string,wind,tail,breezy,meadow,tangled,running,diamond,ribbons,soaring,spool,clouds,treetop
Learning to play checkers|board,red,black,jump,king me,squares,diagonal,corner,winner,captured,grandpa,moves,strategy
Feeling lonely|quiet,missing,phone call,letter,empty,window,friend,hug,visit,memories,evening,company,prayer
Feeling thankful|blessings,family,prayer,supper,health,friends,sunshine,thank you,smile,shelter,giving,kindness,count
Feeling brave|courage,lion,stand up,heart,hero,rescue,strong,bold,firm,climb,daring,fearless,honest
Feeling shy|blushing,quiet,whisper,hiding,corner,nervous,new school,looking down,gentle,smile,slowly,friend,introduce
Feeling angry|stomp,frown,red face,shout,slam,count to ten,breathe,temper,argue,sorry,forgive,calm down,clenched
Feeling excited|jumping,giggle,birthday,surprise,butterflies,cheering,present,vacation,countdown,clapping,wiggle,awake,tomorrow
Feeling proud|medal,graduate,trophy,smile,applause,finished,diploma,standing,parents,effort,certificate,ribbon,success
Feeling jealous|envy,green eyed,sister,attention,wishing,compare,new toy,pout,unfair,sharing,grateful,rival,grumble
Feeling peaceful|stream,breeze,quiet,sunset,hammock,prayer,garden,gentle,stillness,soft music,porch,resting,calm
Feeling hopeful|sunrise,tomorrow,dream,wishes,prayer,rainbow,candle,promise,seedling,believe,bright,waiting,good news
Feeling homesick|letters,mother,pillow,camp,photograph,tears,phone,cooking,bedroom,puppy,familiar,far away,counting
Feeling surprised|gasp,wide eyes,party,present,jump,shout,wow,secret,sudden,laughter,unexpected,visitor,hidden
Feeling generous|sharing,gifts,giving,donate,helping,charity,kindness,open hand,volunteer,neighbor,basket,blessing,coins
Feeling nervous|sweaty,butterflies,shaking,stage,nail biting,speech,test day,pacing,breathe,interview,stutter,dentist,worry
Feeling confused|puzzled,lost,map,question,scratch,mixed up,backwards,riddle,directions,foggy,frown,help,wondering
Feeling stubborn|mule,refuse,crossed arms,never,no way,argue,bossy,insist,heels,opinion,toddler,determined,frown
Adam and Eve|garden,serpent,apple,rib,eden,fig leaf,tempted,creation,naming,animals,cherubim,paradise,tree of life
Cain and Abel|brothers,offering,field,jealous,shepherd,farmer,keeper,lambs,wander,anger,altar,mark,firstborn
The Tower of Babel|bricks,language,confused,builders,heaven,scattered,city,nations,proud,tongues,mortar,shinar,height
Abraham and Sarah|promise,stars,isaac,laughter,tent,journey,hebron,servant,blessing,desert,covenant,altar,nations
Jacob's ladder|angels,pillow,stone,dream,heaven,bethel,esau,stew,blessing,twins,climbing,promise,night
Moses in the basket|reeds,river,pharaoh,daughter,miriam,sister,baby,hebrew,palace,floating,rescued,mother,bulrush
The burning bush|moses,sandals,holy ground,flames,shepherd,sinai,voice,staff,serpent,midian,mountain,calling,egypt
The plagues of Egypt|frogs,locusts,darkness,hail,gnats,pharaoh,boils,livestock,river,blood,flies,passover,stubborn
Crossing the Red Sea|moses,chariots,waves,dry ground,israel,pharaoh,staff,miriam,tambourine,egyptian,cloud,pillar,escape
The walls of Jericho|trumpets,joshua,marching,shout,seven,priests,rahab,scarlet,spies,tumbled,silence,victory,rams horn
Samson and Delilah|strength,haircut,pillars,lion,temple,riddle,honey,blinded,ropes,jawbone,foxes,nazirite,betrayed
The fiery furnace|shadrach,meshach,abednego,golden,statue,angel,flames,babylon,bow down,faithful,unharmed,king,hottest
Elijah and the ravens|brook,bread,drought,widow,flour,ahab,jezebel,chariot,whirlwind,mount carmel,prophet,elisha,altar
King Solomon|wisdom,temple,proverbs,sheba,gold,throne,cedar,riches,peacocks,ivory,baby,judgment,songs
The wise men|gold,myrrh,star,camels,herod,gifts,journey,east,jerusalem,treasure,worship,warned,incense
John the Baptist|locusts,honey,jordan,camel hair,river,desert,repent,prophet,elizabeth,zechariah,dove,baptize,leather
The loaves and fishes|five,baskets,hungry,crowd,thousand,lunch,leftovers,hillside,disciples,blessing,bread,sharing,boy
Walking on the water|peter,boat,storm,waves,sinking,faith,disciples,galilee,night,ghost,save me,wind,reach out
The Good Samaritan|robbers,priest,levite,donkey,bandages,inn,neighbor,jericho,oil,mercy,wounded,coins,kindness
The prodigal son|pigs,father,robe,feast,ring,brother,famine,wasted,forgiven,running,fatted calf,home,inheritance
The lost sheep|shepherd,ninety nine,flock,searching,shoulders,rejoice,wolves,hillside,found,wandered,staff,pasture,parable
Zacchaeus in the tree|sycamore,climb,jericho,tax man,short,crowd,come down,dinner,repaid,salvation,branches,half,wealthy
The blind man sees|bartimaeus,mud,siloam,wash,jericho,healed,beggar,faith,shouting,mercy,eyes,pool,believe
Mary and Martha|sister,kitchen,listening,bethany,lazarus,busy,serving,perfume,dishes,worried,better,guest,friends
The last supper|bread,wine,upper room,disciples,washing,feet,betrayal,passover,judas,basin,towel,remember,covenant
The empty tomb|stone,sunday,angel,risen,mary,garden,linen,guards,spices,peter,running,alive,earthquake
Paul and Silas in prison|singing,earthquake,chains,jailer,midnight,hymns,baptized,philippi,doors,beaten,believe,lydia,macedonia
Jazz music|saxophone,trumpet,swing,scat,bass,brushes,ragtime,club,harlem,improvise,trombone,big band,rhythm
Blues music|guitar,harmonica,sorrow,memphis,delta,slide,twelve bar,juke joint,soulful,lonesome,electric,porch,train
Country music|fiddle,banjo,nashville,twang,cowboy hat,steel guitar,boots,pickup,opry,heartbreak,truck,ballad,yodel
Bluegrass music|mandolin,fiddle,banjo,kentucky,porch,harmony,picking,pickers,festival,mountain,dobro,upright bass,fast
Rock and roll music|guitar,drums,elvis,jukebox,sock hop,electric,amplifier,twist,concert,chuck berry,dancing,leather,records
Folk music|ballad,guitar,banjo,dulcimer,story,campfire,protest,autoharp,traveling,chorus,old songs,sing along,woody
Classical music|symphony,violin,mozart,bach,conductor,concerto,cello,sonata,quartet,beethoven,flute,baton,orchestra
Disco music|glitter,dance floor,platform,mirror ball,strobe,boogie,hustle,seventies,records,fever,polyester,spinning,lights
Polka music|accordion,clarinet,dancing,tuba,beer hall,polish,hopping,wedding,skirts,lively,spinning,oompah,milwaukee
Mariachi music|trumpet,guitar,violin,sombrero,serenade,mexico,fiesta,silver,wedding,plaza,singing,guitarron,charro
Bagpipe music|kilt,scotland,drone,tartan,parade,bellows,highland,piper,marching,reeds,melody,chanter,drums
Lullaby music|cradle,hush,moonlight,rocking,sleepy,baby,twinkle,softly,mother,humming,blanket,mockingbird,dreams
The month of January|resolution,snowflakes,calendar,mittens,new year,frozen,garnet,soup,icicles,blizzard,sledding,fresh start,indoors
The month of February|valentine,groundhog,hearts,leap year,chocolate,presidents,amethyst,cupid,shortest,roses,candy,cold snap,cards
The month of March|shamrock,windy,kites,leprechaun,spring,daffodil,basketball,lion,lamb,robins,muddy,green,puddles
The month of April|showers,umbrella,easter,tulips,fool,taxes,diamond,bunny,puddles,rainbow,baseball,raincoat,sprouts
The month of May|flowers,mother,memorial,emerald,maypole,graduate,picnic,strawberry,lilacs,bees,garden,warmer,baskets
The month of June|weddings,father,roses,vacation,pearl,summer,fireflies,swimming,longest day,barefoot,lemonade,cookout,bride
The month of July|fireworks,parade,sparklers,ruby,heat wave,picnic,freedom,corn dogs,lake,flag,ice cream,sunburn,cannonball
The month of August|county fair,peaches,sunflower,heat,school bus,crickets,tomatoes,vacation,shopping,sandals,backpack,sprinkler,lazy days
The month of September|apples,school,labor day,football,sapphire,harvest,teacher,acorns,sweater,leaves,cider,pencils,equinox
The month of October|pumpkin,costume,hayride,witches,scarecrow,opal,candy corn,leaves,bonfire,maze,bats,caramel,orange
Monday troubles|alarm,coffee,sleepy,traffic,late,laundry,office,groaning,homework,meeting,grumpy,dishes,weekend over
Friday fun|paycheck,pizza,movie,dancing,weekend,bowling,popcorn,friends,football,relax,date night,stay late,laughing
Saturday chores|vacuum,cartoons,laundry,mowing,pancakes,car wash,dusting,groceries,raking,garage,windows,errands,gardening
Sunday at Grandma's|church,pot roast,hymns,rolls,porch swing,stories,cousins,apron,pie,quilts,hugs,photographs,napping
The French and Indian War|ohio,fort,british,rangers,canoe,musket,quebec,treaty,frontier,redcoats,mohawk,settlers,cannon
The Louisiana Purchase|napoleon,jefferson,france,river,acres,bargain,territory,explore,million,new orleans,treaty,prairie,map
The Transcontinental Railroad|golden spike,utah,tracks,tunnel,workers,locomotive,sledge,iron,nebraska,sierra,whistle,crossties,telegraph
Votes for women|suffrage,banner,march,ballot,susan,equality,speech,sash,amendment,stanton,parade,seneca,victory
The Dust Bowl|oklahoma,drought,black storm,farmers,dusty,topsoil,migrants,california,jalopy,wheat,plains,masks,poverty
The attack on Pearl Harbor|hawaii,battleship,sunday,arizona,december,sailors,radar,airplanes,memorial,navy,torpedo,infamy,harbor
The Berlin Wall|germany,concrete,checkpoint,guards,divided,freedom,hammers,barbed,border,families,crossing,reunited,graffiti
The sinking of the Titanic|iceberg,lifeboat,captain,orchestra,atlantic,violin,steerage,maiden,whistles,frozen,rescue,april,wireless
The moon landing|apollo,armstrong,eagle,footprint,crater,flag,astronaut,rocket,collins,houston,giant leap,lunar,countdown
The Trail of Tears|cherokee,march,oklahoma,sorrow,winter,homeland,removal,nation,georgia,blankets,courage,sequoyah,wagons
The eruption of Vesuvius|pompeii,ashes,volcano,italy,roman,smoke,buried,lava,villa,pumice,ruins,mountain,mosaic
Life on a wagon train|oxen,canvas,prairie,campfire,river,wheel,pioneer,biscuits,dusty,trail,water barrel,scout,banjo
Life in a lighthouse|lantern,keeper,spiral,foghorn,cliffs,ships,stairs,beacon,storm,gulls,lens,lonely,rocky
Life in a log cabin|hearth,logs,ax handle,candles,loft,quilts,rocker,chinking,kettle,woods,rifle,dirt floor,smoke
Life in a tepee|buffalo,poles,hides,smoke hole,plains,campfire,painted,beadwork,ponies,village,robes,stories,moccasin
Life in an igloo|ice blocks,snow,arctic,tunnel,fur parka,seal oil,dome,sled dogs,polar bear,warmth,mukluks,frozen,fishing
Life in a small apartment|elevator,neighbors,landlord,balcony,rent,stairs,mailbox,thin walls,laundry,lease,keys,hallway,radiator
Life on a houseboat|dock,river,anchor,deck chair,paddle,galley,gangplank,ducks,rocking,lantern,sunset,porthole,mooring
Life on a dairy farm|milking,heifer,silo,barn,butterfat,pasture,calves,creamery,tractor,buckets,sunrise,bales,holstein
Life in a mining camp|pickaxe,lantern,tunnel,canary,coal dust,helmet,cart,shaft,lunch pail,whistle,company,mule,timber
Life in a tree house|ladder,branches,password,club,rope,planks,secret,leaves,flashlight,comics,lookout,squirrel,bucket
A tornado warning|siren,cellar,funnel,radio,flashlight,blankets,hail,shelter,green sky,twister,batteries,basement,helmet
A hurricane watch|plywood,candles,water jugs,evacuate,storm surge,winds,radar,palm trees,sandbags,batteries,category,flooding,landfall
A power failure|candles,flashlight,darkness,batteries,matches,quiet,generator,blanket,board game,freezer,lantern,radio,neighbors
A flat tire|jack,spare,lug wrench,nail,roadside,hubcap,pump,tow truck,flares,patch,rubber,stranded,muddy
A leaky roof|bucket,shingles,drip,ladder,hammer,tar paper,ceiling,puddle,rainstorm,stain,nails,repair,gutters
A lost dog|collar,poster,reward,whistle,leash,neighbors,searching,barking,biscuits,shelter,found,paw prints,worried
A lost key|pocket,doormat,locksmith,purse,locked out,window,searching,couch,cushions,spare,keychain,retrace,jingle
A broken window|baseball,glass,sweep,apology,neighbor,allowance,hammer,putty,slugger,curtain,crash,repair,shards
A broken heart|tears,tissues,ice cream,letters,lonely,friend,songs,healing,goodbye,photograph,prayer,time heals,sigh
A bad cold|tissues,sneeze,cough drop,fever,soup,stuffy,blanket,vapor rub,thermometer,sniffles,lemon tea,headache,humidifier
A broken arm|cast,sling,x ray,signatures,hospital,plaster,doctor,itchy,tumble,healing,nurse,ladder,bones
A visit to the hospital|nurse,doctor,gown,bed rail,balloons,flowers,visitor,chart,elevator,wristband,surgery,jello,waiting room
A visit to the eye clinic|glasses,chart,drops,lenses,optician,frames,blurry,light,chin rest,letters,retina,doctor,vision test
A visit to the thrift shop|bargain,hangers,sweater,teacups,books,records,lampshade,donate,vintage,puzzles,shoes,jewelry,dressing
A visit to the barber shop|clippers,pole,razor,mirror,chair,talcum,magazine,haircut,shaving,stories,checkers,sideburns,tonic
A visit to the beauty shop|curlers,hair dryer,shampoo,perm,gossip,manicure,hairspray,mirror,magazine,trim,highlights,polish,cape
A visit to the toy store|dolls,trains,puzzles,teddy bear,kites,blocks,marbles,robots,yo yo,games,crayons,balloons,wagon
A visit to the shoe store|laces,boots,sandals,slippers,size,loafers,heels,polish,box,sneakers,foot ruler,clerk,walking
A visit to the music store|guitar,drums,records,sheet music,piano,reeds,strings,trumpet,banjo,headphones,picks,lessons,keyboard
A visit to the planetarium|dome,stars,comet,projector,planets,galaxy,meteor,telescope,night sky,rocket,saturn,eclipse,zodiac
A visit to the wax museum|statue,famous,candles,lifelike,president,movie star,costume,spooky,tickets,sculptor,mold,posing,gallery
A visit to the water park|slides,wave pool,lazy river,tubes,towels,sunscreen,lifeguard,splash,sandals,locker,snack bar,goggles,fountain
A visit to the butterfly garden|monarch,nectar,wings,milkweed,cocoon,chrysalis,flowers,net,bright,caterpillar,bench,path,swallowtail
A visit to the cave|bats,darkness,echo,lantern,crystals,dripping,stalactite,tunnel,chilly,helmet,guide,cavern,explore
A visit to the waterfall|mist,cliff,rainbow,rocks,roaring,river,trail,camera,splash,ferns,overlook,slippery,raincoat
A visit to the state capitol|dome,governor,senator,marble,flag,statue,laws,tour guide,steps,portrait,chamber,lobby,rotunda
A visit to the courthouse|judge,clerk,license,records,jury,marriage,gavel,deed,lawyer,benches,clock tower,sheriff,title
A visit to the cemetery|flowers,headstone,angel,family,memories,veterans,flags,quiet,wreath,granite,chapel,prayer,names
A visit to the observatory|telescope,dome,stars,mountain,galaxy,comet,astronomer,lens,midnight,planets,charts,nebula,eyepiece
Words about a volcano|lava,magma,eruption,crater,ash cloud,smoke,mountain,molten,dormant,island,pumice,rumble,steam
Words about an earthquake|tremor,fault,shaking,richter,aftershock,rubble,plates,crack,damage,rescue,tsunami,shelter,rattle
Words about the rain forest|toucan,vines,canopy,jaguar,orchids,humid,monkeys,river,tree frog,parrots,ferns,amazon,sloth
Words about the prairie|bison,grasses,wildflower,wind,gopher,meadowlark,plains,coyote,sod house,antelope,windmill,wheat,horizon
Words about the swamp|alligator,cypress,mud,mosquito,heron,moss,bullfrog,airboat,snakes,crawfish,murky,lily pads,turtles
Words about the tundra|frozen,caribou,moss,arctic fox,permafrost,lichen,snowy owl,musk ox,wind,treeless,wolves,ptarmigan,lemming
Words about a pond|frog,lily pad,dragonfly,ducks,cattails,tadpole,minnows,turtle,algae,heron,mud,ripples,goose
Words about a river|current,rapids,banks,bridge,canoe,delta,catfish,ferry,stones,bend,rafting,otter,stream
Words about a glacier|ice,crevasse,alaska,moraine,blue,melting,mountain,valley,frozen,fjord,slowly,iceberg,climbers
Words about an island|palm tree,lagoon,coconut,beach,castaway,hammock,volcano,ferry,sandy,shells,tropical,lighthouse,hula
Words about a mountain|summit,peak,climber,trail,snowcap,valley,goats,avalanche,cabin,altitude,cliffs,pine trees,eagle
Words about a canyon|cliffs,river,mules,colorado,echo,layers,rim,trail,sandstone,eagles,erosion,steep,sunset
Words about the sun|sunrise,eclipse,solar,rays,heat,shadow,sundial,daylight,hottest,sunburn,star,flares,energy
Words about the moon|crater,full,crescent,tides,eclipse,lunar,astronaut,harvest,werewolf,glowing,silver,phases,orbit
Words about clouds|cumulus,cirrus,stratus,fluffy,rain,thunder,shapes,shade,drifting,fog bank,silver,overcast,vapor
Words about lightning|flash,thunder,bolt,storm,electric,kite,zigzag,strike,sky,danger,rod,rumble,franklin
Words about a magnet|iron,north,south,poles,attract,repel,compass,horseshoe,metal,field,nails,fridge door,steel
Words about electricity|battery,circuit,switch,spark,wires,current,volts,outlet,edison,lightning,static,power plant,lamp
Words about the human heart|pulse,valve,beating,blood,artery,pump,chambers,doctor,chest,rhythm,exercise,muscle,veins
Words about the brain|memory,thinking,neurons,dreams,skull,nerves,learning,balance,speech,senses,emotions,cortex,signals
Words about the nose|nostril,sneeze,smell,tissue,sniff,perfume,glasses,bridge,freckles,skunk,stuffy,rudolph,pollen
Words about teeth|molar,enamel,cavity,braces,floss,chewing,smile,incisor,wisdom,toothbrush,dentist,gums,denture
Words about fossils|dinosaur,bones,amber,footprint,digging,ancient,museum,fern,trilobite,skeleton,layers,brush,extinct
Words about a microscope|lens,slide,cells,germs,focus,tiny,bacteria,science,magnify,eyepiece,specimen,light,amoeba
Words about measuring|ruler,inches,gallon,teaspoon,pound,scale,yardstick,quart,ounces,thermometer,meter,height,width
Words about a calendar|months,weekday,holiday,birthday,leap year,dates,seasons,appointment,january,reminder,pages,weekend,tomorrow
Words about a clock|hands,alarm,chimes,pendulum,minutes,cuckoo,midnight,winding,ticking,seconds,numbers,battery,wrist
Words about a mirror|reflection,glass,image,silver,frame,makeup,vanity,wall,crack,bathroom,superstition,looking,polish
Words about an umbrella|rain,handle,spokes,puddle,stormy,wind,folding,parasol,nylon,drip,inside out,stand,dry
Words about a quilt|patches,squares,thread,batting,warmth,pattern,needle,bed,grandma,stitches,scraps,calico,heirloom
Words about a suitcase|packing,handle,wheels,airport,zipper,clothes,vacation,tag,luggage,lock,travel,folded,overstuffed
Words about a ladder|rungs,climb,painter,roof,fireman,superstition,steps,lean,wooden,height,balance,light bulb,extension
Words about a typewriter|ribbon,keys,carriage,bell,letters,paper,margin,secretary,novel,office,clatter,return,ink
Words about a refrigerator|milk,magnet,leftovers,cold,freezer,butter,light,humming,eggs,shelves,ice cubes,drawer,notes
Words about a stove|burner,kettle,oven,knobs,skillet,simmer,flame,supper,griddle,timer,hot,pilot light,broiler
Words about a washing machine|soap,spin,laundry,rinse,socks,bleach,towels,lint,buttons,stains,hamper,softener,overflow
Words about a vacuum cleaner|carpet,dust,bag,hose,noisy,crumbs,attachment,cord,upright,stairs,suction,pet hair,rug
Words about a bathtub|bubbles,soap,towel,rubber duck,faucet,drain,washcloth,shampoo,soak,steam,plug,bath mat,ring
Words about a fireplace|logs,mantle,flames,ashes,chimney,poker,stockings,hearth,embers,warmth,bellows,bricks,cozy
Words about a front porch|swing,rocker,lemonade,steps,railing,neighbors,mailbox,fireflies,doormat,wicker,screen door,evening,waving
Words about a closet|hangers,shoes,coats,shelf,dresses,mothball,boxes,belts,skeleton,hatbox,sweaters,cluttered,light cord
Words about a garage|toolbox,bicycle,car,oil stain,workbench,rake,shelves,door opener,paint cans,mower,ladder,clutter,sale
Words about a basement|stairs,furnace,cobwebs,storage,damp,sump pump,laundry,boxes,dark,playroom,shelves,canned,concrete
A weekend in Chicago|deep dish,lakefront,windy,cubs,blues,elevated,skyline,hot dog,navy pier,river,museum,theater,bears
A weekend in Nashville|opry,honky tonk,guitar,hot chicken,country,songwriter,boots,banjo,studio,parthenon,fiddle,records,river
A weekend in Memphis|graceland,barbecue,beale,blues,elvis,ribs,riverboat,trolley,ducks,pyramid,soul,guitar,cotton
A weekend in San Francisco|cable car,fog,golden gate,alcatraz,sourdough,hills,bay,sea lions,chinatown,crab,trolley,harbor,painted
A weekend in Los Angeles|hollywood,freeway,palm tree,movie,beach,surfing,studio,dodgers,smog,venice,celebrity,sunshine,stars
A weekend in Las Vegas|casino,neon,fountain,poker,desert,magician,showgirl,buffet,wedding,slots,dice,jackpot,roulette
A weekend in Seattle|coffee,space needle,ferry,rain,salmon,market,monorail,sound,seafood,hiking,umbrella,clouds,grunge
A weekend in Boston|harbor,chowder,red sox,tea party,swan boat,freedom,trolley,lobster,marathon,revere,baked beans,harvard,brick
A weekend in Philadelphia|liberty,cheesesteak,bell,franklin,rocky,eagles,mint,pretzel,declaration,museum,mural,water ice,hoagies
A weekend in Miami|beach,cuban,palm tree,art deco,flamingo,dolphins,salsa,cruise,neon,mango,yacht,sunshine,lifeguard
A weekend in Orlando|theme park,castle,roller,fireworks,orange,souvenir,sunscreen,parade,monorail,hotel,alligator,tickets,lines
A weekend in Atlanta|peach,aquarium,airport,braves,king,traffic,cola,stadium,southern,waffles,dogwood,olympics,falcons
A weekend in Savannah|moss,squares,riverfront,ghosts,pralines,carriage,cobblestone,azalea,cotton,harbor,shrimp,mansion,pirates
A weekend in Charleston|battery,harbor,sweetgrass,shrimp,grits,carriage,rainbow row,piazza,fort sumter,plantation,steeple,oysters,palmetto
A weekend in San Antonio|alamo,river walk,mariachi,mission,tacos,fiesta,barge,market,spurs,pecan,missions,margarita,crockett
A weekend in Dallas|cowboys,barbecue,skyline,rodeo,stadium,cattle,boots,museum,oil,state fair,mustangs,longhorn,reunion
A weekend in Denver|mountains,mile high,broncos,skiing,brewery,altitude,mint,rockies,bison,hiking,snow,gold dome,trail
A weekend in Santa Fe|adobe,turquoise,chili,plaza,pueblo,artist,pottery,sunset,mission,silver,galleries,desert,blanket
A weekend in Honolulu|waikiki,hula,ukulele,surfing,luau,pineapple,diamond head,orchid,beach,lei,palace,outrigger,sunset
A weekend in Anchorage|moose,glacier,sled dog,salmon,northern,bears,seaplane,mountains,parka,halibut,eagles,railroad,tundra
A weekend in Detroit|motown,cars,assembly,tigers,river,factory,red wings,ford,coney dog,records,lions,skyline,engine
A weekend in Cincinnati|chili,reds,river,riverboat,bridge,bengals,pretzel,zoo,spaghetti,union,german,ballpark,seven hills
A weekend in Saint Louis|arch,cardinals,ravioli,blues,river,toasted,zoo,steamboat,botanic,museum,barbecue,gateway,custard
A weekend in Kansas City|barbecue,fountains,jazz,royals,chiefs,ribs,streetcar,brisket,museum,union,smoke,burnt ends,baseball
A weekend in Branson|music show,lake,comedy,banjo,ozarks,fiddle,theater,railway,cavern,dinner,fudge,gospel,trout
A weekend in Gatlinburg|smoky,pancakes,bears,sky lift,cabin,taffy,aquarium,hiking,moonshine,mountains,trolley,chapel,waterfall
A weekend in Salem|witches,harbor,museum,trial,lantern,cemetery,ghost,october,puritan,gables,costume,ships,hawthorne
A weekend in Toronto|hockey,tower,streetcar,maple,blue jays,ontario,skating,aquarium,castle,subway,market,islands,poutine
A weekend in Quebec|french,castle,snow,maple,poutine,carriage,walls,cathedral,cobble,river,carnival,cafe,sledding
A weekend in London|big ben,thames,palace,double deck,tower,bridge,queen,taxi,museum,fish fry,underground,guards,tea shop
A weekend in Rome|colosseum,fountain,gelato,vatican,pasta,forum,chapel,ruins,scooter,piazza,pantheon,emperor,espresso
A weekend in Venice|gondola,canal,masks,bridge,glass,pigeons,carnival,island,palace,water taxi,lagoon,square,lace
A weekend in Athens|acropolis,olives,temple,parthenon,athena,marble,marathon,feta,philosopher,columns,owl,theater,ruins
A weekend in Dublin|harp,pub,fiddle,river,guinness,castle,celtic,stew,georgian,dancing,cathedral,poets,rain
A weekend in Edinburgh|castle,bagpipe,tartan,haggis,royal mile,festival,kilt,whisky,cobbles,scones,palace,terrier,volcano
A weekend in Amsterdam|canals,bicycle,tulips,van gogh,cheese,windmill,clogs,anne frank,houseboat,bridges,pancake,diamonds,tram
A weekend in Vienna|waltz,mozart,coffee,opera,palace,pastry,danube,strudel,horses,violin,schnitzel,sausage,chocolate
A weekend in Jerusalem|temple,western wall,olives,market,church,dome,pilgrim,garden,stone,gates,synagogue,david,calvary
A weekend in Cairo|pyramids,sphinx,camel,nile,market,mummies,pharaoh,mosque,desert,falafel,museum,papyrus,spices
A weekend in Tokyo|sushi,subway,temple,neon,kimono,robots,sumo,ramen,cherry,tower,bullet train,garden,arcade
A weekend in Sydney|opera house,harbor,kangaroo,surfing,koala,ferry,bridge,beach,barbecue,cricket,aquarium,cockatoo,sunshine
A weekend in Rio|carnival,samba,beach,sugarloaf,parade,soccer,feathers,statue,coconut,drums,cable car,costume,mango
Visiting Yellowstone|geyser,bison,old faithful,hot spring,wolves,grizzly,canyon,ranger,elk,steam,waterfall,wyoming,trout
Visiting Niagara Falls|mist,raincoat,barrel,canada,rainbow,roaring,honeymoon,boat ride,border,horseshoe,thunder,bridge,overlook
Visiting Mount Rushmore|presidents,granite,lincoln,carving,dakota,jefferson,faces,monument,dynamite,black hills,roosevelt,flags,sculptor
Visiting Yosemite|half dome,waterfall,granite,sequoia,bears,climbing,meadow,valley,camping,ranger,deer,cliffs,muir
Visiting the Everglades|airboat,alligator,sawgrass,manatee,heron,panther,mangrove,mosquito,florida,egret,swamp,turtles,python
Visiting the Statue of Liberty|torch,crown,ferry,copper,harbor,france,tablet,freedom,pedestal,welcome,island,stairs,immigrants
Visiting Gettysburg|battle,lincoln,address,cannon,union,cemetery,soldiers,monument,general,confederate,pickett,field,july
Visiting Colonial Williamsburg|blacksmith,musket,wig maker,candles,governor,carriage,tavern,tricorn,fife,palace,garden,weaver,bonnets
Visiting Kennedy Space Center|rocket,shuttle,launch,astronaut,countdown,florida,apollo,moon rock,satellite,capsule,engine,museum,mission
Visiting the Smithsonian|dinosaur,diamond,museum,airplane,ruby shoes,rocket,elephant,flag,exhibit,gallery,history,fossils,portrait
The story of Johnny Cash|guitar,man in black,prison,arkansas,cotton,june,train,gospel,folsom,country,ring of fire,nashville,deep voice
The story of Loretta Lynn|coal miner,kentucky,nashville,opry,butcher,guitar,gown,daughter,country,holler,ranch,songs,tennessee
The story of Hank Williams|alabama,guitar,lonesome,opry,honky tonk,yodel,cowboy,radio,ballad,country,fiddle,jambalaya,songwriter
The story of Willie Nelson|braids,bandana,guitar,texas,outlaw,trigger,farm aid,bus,country,harmonica,crazy,road,songwriter
The story of Aretha Franklin|respect,soul,gospel,detroit,piano,queen,choir,church,preacher,voice,records,hat,memphis
The story of Ella Fitzgerald|scat,jazz,harlem,apollo,singer,swing,records,voice,basket,orchestra,ballad,virginia,first lady
The story of Louis Braille|dots,france,awl,school,paris,fingertips,organ,alphabet,leather,reading,six,teacher,blindness
The story of Andrea Bocelli|tenor,italy,opera,piano,blindness,horses,tuscany,prayer,concert,duet,lawyer,goodbye,voice
The story of Fanny Crosby|hymns,blessed,poems,blindness,rescue,assurance,teacher,harp,gospel,new york,mission,faith,verses
The story of Wilma Rudolph|sprinter,olympics,tennessee,polio,leg brace,gold medal,relay,rome,track,family,fastest,courage,coach
The story of Duke Ellington|jazz,piano,harlem,cotton club,orchestra,composer,trumpet,swing,train,washington,elegant,band leader,tuxedo
The story of Johann Sebastian Bach|organ,fugue,germany,choir,cantata,harpsichord,church,composer,leipzig,violin,children,baroque,wig
The story of Vincent van Gogh|sunflowers,starry,yellow,ear,brother,holland,bedroom,irises,brushes,letters,wheat,france,portrait
The story of Leonardo da Vinci|mona lisa,notebook,inventor,italy,florence,sketch,anatomy,backwards,flying,supper,genius,painter,smile
The story of Norman Rockwell|magazine,cover,painter,thanksgiving,scouts,soda shop,new england,humor,family,barber,easel,brushes,america
The story of Grandma Moses|painter,farm,winter,barns,snow,country,new york,embroidery,hundred,sleigh,sugaring,brushes,late start
The story of Thomas Edison|light bulb,phonograph,inventor,menlo park,electric,patent,telegraph,filament,movies,ohio,battery,workshop,curious
The story of Alexander Graham Bell|telephone,watson,scotland,deaf,wires,inventor,boston,speech,ring,patent,canada,teacher,keller
The story of Madam C. J. Walker|hair care,business,millionaire,louisiana,salon,shampoo,wealthy,charity,laundry,mansion,agents,beauty,pomade
The story of Milton Hershey|chocolate,candy bar,caramel,milk,orphans,factory,school,kisses,cocoa,street lamps,town,wrapper,lancaster
The story of Colonel Sanders|chicken,kentucky,white suit,herbs,spices,recipe,bow tie,bucket,goatee,cafe,corbin,franchise,fryer
The story of Jesse James|outlaw,train,robbery,missouri,brother,gang,bank,reward,holdup,posse,alias,frank,horseback
The story of Robert E. Lee|general,virginia,traveller,gray,surrender,college,arlington,soldier,war,horse,richmond,engineer,uniform
The story of Ulysses S. Grant|general,president,ohio,union,cigars,victory,horses,memoirs,west point,surrender,tomb,fifty,soldier
The story of John F. Kennedy|president,boston,rocking,navy,torpedo,moon,dallas,jackie,senator,peace corps,sailing,youngest,irish
The story of Franklin Roosevelt|president,new deal,polio,wheelchair,fireside,radio,eleanor,scottie dog,warm springs,war,hyde park,dime,stamps
The story of Dwight Eisenhower|general,president,kansas,highways,golf,normandy,mamie,west point,allies,army,abilene,campaign,fifties
The story of Susan B. Anthony|vote,suffrage,rochester,equality,quaker,dollar coin,speeches,arrested,teacher,petition,stanton,ballot,courage
The story of Julius Caesar|rome,brutus,ides,senate,general,toga,empire,gaul,laurel,rubicon,calendar,conquer,roman
The story of Queen Victoria|england,albert,palace,empire,mourning,crown,children,balmoral,railway,widow,jubilee,black dress,throne
The story of William Wallace|scotland,sword,stirling,freedom,kilt,bridge,highland,battle,guardian,england,tartan,knight,hero
The story of Robert Burns|poet,scotland,haggis,auld,farmer,ayrshire,red rose,mouse,ballads,tartan,supper,quill,highland
The story of Robert Frost|poet,snowy,woods,road,farm,new england,birches,mending,wall,apple,verses,teacher,pulitzer
The story of Emily Dickinson|poems,white dress,hope,amherst,garden,letters,feathers,quiet,bedroom,verses,baking,sister,dashes
The story of Louisa May Alcott|little women,concord,sisters,nurse,novel,jo march,writer,boston,quill,family,attic,plays,diary
The story of Hans Christian Andersen|mermaid,denmark,duckling,fairy tale,emperor,match girl,storybook,shoemaker,swan,tin soldier,paper cuts,thumbelina,author
The story of the Brothers Grimm|fairy tale,germany,rapunzel,gretel,jacob,wilhelm,forest,wolf,dictionary,cinderella,storybook,castle,witch
The story of Mary McLeod Bethune|teacher,florida,school,daytona,piano,pennies,sweet potato,college,advisor,cotton,faith,roosevelt,students
The story of Bessie Coleman|pilot,france,stunt,texas,chicago,license,airplane,air show,cotton,courage,goggles,loops,manicurist
The story of Harry Houdini|magician,handcuffs,escape,hungary,chains,water tank,locks,trunk,straitjacket,spirits,vanish,elephant,audience
The story of John Newton|amazing,grace,hymn,sailor,storm,slave ship,preacher,england,olney,wretch,forgiven,blind,captain
The story of Saint Valentine|hearts,rome,roses,letters,love,prison,wedding,february,priest,emperor,jailer,martyr,secret
The life of a caterpillar|leaves,cocoon,munching,butterfly,fuzzy,egg,stripes,crawling,chrysalis,branch,milkweed,wings,legs
The life of a whale|blubber,spout,ocean,song,humpback,krill,calf,migrate,fluke,baleen,orca,diving,enormous
The life of a manatee|florida,sea cow,gentle,grazing,warm spring,paddle,slow,river,calf,whiskers,boats,seagrass,round
The life of a lobster|claws,maine,butter,trap,ocean,shell,antenna,molting,buoy,rocky,tail,red,bottom
The life of an ostrich|feathers,running,egg,africa,long legs,tallest,neck,sand,fastest,savanna,eyelashes,flightless,kicking
The life of a sloth|hanging,slowly,algae,rain forest,sleepy,claws,three toes,leaves,branches,costa rica,upside,smile,canopy
Everything mushroom|pizza,toadstool,button,forest,gravy,spores,fairy ring,stuffed,soup,caps,omelet,truffle,portabella
Everything cabbage|slaw,leaves,corned beef,rolls,head,sauerkraut,garden,purple,rabbit,kimchi,patch doll,soup,shredded
Everything broccoli|cheese,florets,stalk,green,steamed,tiny trees,casserole,garden,dip,vitamin,stir fry,roasted,salad
Everything cucumber|pickles,slices,salad,vine,sandwich,garden,cool,spa eyes,green,dressing,dill,seeds,crunchy
Everything pepper|shaker,jalapeno,stuffed,grinder,bell,sneeze,hot sauce,cayenne,red,salsa,chili,black,steak
Everything cinnamon|rolls,toast,sticks,cider,apple pie,bark,candy,bun,sugar,spice,holiday,cereal,churro
Everything ginger|snaps,bread man,tea,root,spice,cookies,ale,red hair,cinnamon,house,sushi,molasses,candied
Everything coconut|palm tree,milk,cream pie,husk,tropical,oil,macaroon,island,monkey,shredded,shell,hairy,pina colada
Everything pineapple|hawaii,upside down,crown,juice,rings,tropical,pizza,prickly,ham glaze,welcome,smoothie,golden,fruit salad
Everything watermelon|seeds,slice,picnic,rind,summer,juicy,stripes,spitting,vine,thump,sweet,july,cooler
Everything cherry|pits,cobbler,sundae top,blossom,orchard,stem,cordial,washington,cola,jam,bowl,tart,pie
Everything blueberry|muffin,pancakes,maine,bush,jam,cobbler,bucket,smoothie,bears,syrup,picking,bagel,stain
Everything cranberry|sauce,bog,turkey,juice,muffin,harvest,relish,wreath,tart,november,orange,string,scone
Everything pecan|pie,praline,georgia,shell,tree,nutcracker,brittle,squirrel,roasted,texas,sticky bun,halves,toffee
Everything steak|grill,ribeye,sirloin,medium rare,baked,knife,sizzle,marinade,mushrooms,tender,potato,charcoal,sauce
Everything meatloaf|ketchup,onion,oven,slices,mashed,leftover,sandwich,crumbs,glaze,supper,ground beef,pan,gravy
Everything fish and seafood|shrimp,lobster,tartar,lemon,crab legs,scallops,oyster,fillet,hush puppy,clams,tuna,chowder,catfish
Everything barbecue|ribs,brisket,sauce,smoker,slaw,pulled pork,charcoal,hickory,tongs,picnic,baked beans,napkins,rub
Everything gravy|biscuit,giblet,ladle,flour,sausage,boat,potato,drippings,whisk,lumpy,turkey,skillet,brown
Everything noodles|ramen,lasagna,chopsticks,broth,macaroni,egg,slurp,casserole,boiling,linguine,chicken,stroganoff,pad thai
Everything oatmeal|raisin,cookies,brown sugar,bowl,breakfast,warm,honey,steel cut,banana,cinnamon,porridge,bath,lumpy
Everything jelly and jam|grape,toast,mason jar,strawberry,biscuit,pectin,peanut,spoon,canning,preserves,apricot,sticky,lids
Everything syrup|maple,pancakes,waffles,vermont,sticky,sugar,bucket,sap,pouring,bottle,tree tap,french toast,snow candy
Words that begin with AL and AM|almond,alligator,amazing,alphabet,ambulance,alarm,america,almost,amber,album,amusing,aloe,ambush
Words that begin with AN and AP|animal,apricot,anchor,apple,antique,apron,angel,appetite,answer,applause,ankle,april,anthem
Words that begin with BA|balloon,bakery,banana,basket,bathrobe,banjo,bamboo,barnyard,ballerina,badge,bagel,baggage,bacon
Words that begin with BE|beautiful,beetle,bedroom,beaver,because,begin,believe,benefit,belt,berry,behave,bench,beyond
Words that begin with BU|butterfly,bucket,buffalo,button,bubble,bumblebee,burglar,butter,bungalow,bulldog,burrito,bushel,bureau
Words that begin with CA|candle,camera,cabbage,calendar,castle,carpet,cattle,cactus,cabin,canoe,caramel,cartoon,careful
Words that begin with CO|cookie,cottage,cowboy,coffee,comet,cousin,coyote,costume,copper,collar,compass,cottonwood,coconut
Words that begin with DI|dinner,diamond,dinosaur,dictionary,dishes,diploma,direction,diary,different,dimple,diaper,diner,dizzy
Words that begin with EL and EN|elephant,elbow,engine,elevator,enjoy,electric,enough,elegant,envelope,eleven,enter,elf hat,energy
Words that begin with FA|family,farmer,fairy,falcon,fancy,father,faucet,favorite,fabric,famous,factory,faithful,fajita
Words that begin with GA|garden,garlic,galaxy,gallon,garage,gallop,gadget,garbage,gazebo,gather,garland,gamble,gable
Words that begin with HO|honey,holiday,hospital,hornet,hotel,hockey,hopeful,hobby,horizon,honest,hollow,hotcake,homely
Words that begin with LA and LE|ladder,lemon,lantern,leopard,lavender,letter,lasagna,leather,laundry,legend,lazy,lettuce,laughter
Words that begin with MA|magnet,mango,maple,marble,market,mattress,mayor,magazine,mailbox,mansion,marigold,mascara,matches
Words that begin with MO|monkey,mother,mountain,motor,moment,monster,moccasin,mosquito,molasses,monday,moose,motion,moonbeam
Words that begin with NE and NI|necklace,nickel,neighbor,nibble,needle,nineteen,nephew,ninja,network,nimble,nectar,nervous,nipped
Words that begin with PA|pancake,parade,parrot,pajamas,paper,pattern,palace,painter,parsley,passport,pasture,patient,pantry
Words that begin with PO|potato,pocket,popcorn,police,pony,poem,polite,postcard,poodle,popsicle,porcupine,pottery,powder
Words that begin with RA|rabbit,radio,raccoon,radish,raisin,ranch,ravioli,racket,random,rattle,raspberry,razor,rascal
Words that begin with SA|salad,sailor,sandwich,sapphire,sausage,satin,saddle,safety,salsa,sample,saxophone,savings,sauce
Words that begin with SU|summer,sugar,sunday,supper,suitcase,sunflower,sudden,subway,surprise,suspect,success,sushi,surgeon
Words that begin with TA and TE|table,teacher,tailor,teapot,tambourine,tennis,tadpole,temple,talent,tender,target,terrier,tackle
Words that begin with TI and TO|tiger,tomato,ticket,toaster,timber,tornado,tissue,tongue,tinsel,toffee,title,tortoise,tickle
Words that begin with VA and VE|valley,velvet,vanilla,vegetable,valentine,vehicle,vampire,veteran,vacation,verse,varnish,venture,vacuum
Words that begin with WA and WE|waffle,wedding,wagon,weather,walnut,weekend,waltz,welcome,wallet,western,walrus,wealthy,watermelon
Skiing down the mountain|slopes,poles,goggles,chair lift,powder,lodge,mittens,slalom,cocoa,boots,helmet,bunny hill,trail
Snowboarding|half pipe,goggles,board,flips,powder,jump,helmet,mountain,bindings,carving,boots,winter,tricks
Surfing the big waves|board,wax,ocean,wetsuit,wipeout,paddle,beach,curl,hawaii,balance,sunscreen,tide,hang ten
Scuba diving|tank,mask,flippers,wetsuit,coral,bubbles,regulator,shipwreck,turtle,depth,buddy,anchor,oxygen
White water rafting|paddle,rapids,helmet,river,life jacket,boulder,splash,guide,canyon,rubber,current,soaked,teamwork
Rock climbing|ropes,harness,helmet,chalk,cliff,foothold,belay,summit,boulder,grip,carabiner,ledge,muscles
Archery practice|bow,arrow,target,quiver,bullseye,aim,string,feathers,robin hood,release,straw bale,arm guard,steady
Fencing with swords|foil,mask,lunge,parry,saber,jacket,glove,duel,thrust,en garde,footwork,touch,zorro
Karate class|belt,kick,punch,sensei,bow,board,balance,stance,discipline,uniform,block,black belt,respect
Playing lacrosse|stick,net,goalie,cradle,helmet,passing,midfield,iroquois,cleats,referee,defense,gloves,scoop
Playing croquet|mallet,wicket,lawn,stake,striped,lemonade,garden,balls,flamingo,alice,roquet,white pants,turns
Playing rugby|scrum,tackle,mud,pitch,try line,kick,jersey,england,pass,bruises,oval ball,ruck,wales
Playing cricket the English way|wicket,batsman,bowler,innings,umpire,white,stumps,tea break,england,india,pitch,over,lawn
Playing polo on horseback|mallet,pony,helmet,chukker,goal,saddle,boots,prince,field,reins,gallop,team,divots
Car racing|checkered,pit stop,helmet,engine,daytona,tires,laps,speed,pace car,crew,victory,track,fuel
Horse racing|jockey,derby,saddle,bridle,roses,gallop,finish line,stable,hats,trainer,track,wager,julep
Hot air ballooning|basket,burner,float,sunrise,clouds,ropes,landing,colorful,wicker,breeze,altitude,pilot,chase crew
Jumping with a parachute|airplane,ripcord,freefall,clouds,harness,helmet,landing,goggles,brave,jump,altitude,canopy,instructor
Collecting stamps|album,tweezers,postage,foreign,rare,hinges,president,envelope,postmark,magnify,inverted,penny black,trade
Collecting coins|penny,buffalo,nickel,silver,mint,album,rare,quarter,indian head,gold,dollar,magnify,wheat
Collecting seashells|conch,scallop,beach,sand dollar,bucket,tide,cowrie,whelk,barefoot,ocean,polish,jar,spiral
Collecting dolls|porcelain,dresses,cabinet,raggedy,bonnet,baby,paper,antique,eyelashes,curls,dollhouse,shoes,stand
Collecting teapots|china,spout,handle,roses,saucer,lid,cozy,cabinet,antique,porcelain,england,silver,chipped
Collecting salt and pepper shakers|ceramic,animals,souvenir,shelf,pairs,roosters,cork,vintage,tiny holes,table,chefs,snowmen,collector
Solving a crossword|clues,pencil,eraser,across,down,squares,letters,newspaper,dictionary,sunday,answers,stumped,vowels
Solving a maze|path,dead end,corner,entrance,exit,hedge,cheese,mouse,twisting,pencil,wrong way,lost,patience
Writing a song|lyrics,chorus,melody,verse,guitar,bridge,rhyme,heartbreak,hook,piano,humming,notebook,catchy
Writing a mystery novel|suspect,butler,clue,chapter,detective,twist,alibi,villain,secret,manor,typewriter,ending,suspense
Writing in a diary|secrets,lock,feelings,dates,pages,memories,private,pencil,bedtime,dreams,key,crush,today
Putting up wallpaper|paste,roller,pattern,seams,ladder,bubbles,scissors,flowers,measure,brush,strips,crooked,bedroom
Putting up a tent|stakes,poles,canvas,ropes,mallet,tarp,zipper,instruction,campsite,flap,windy,level,frustrated
Packing for a cruise|swimsuit,sunscreen,passport,sandals,sunglasses,formal,camera,luggage,hat,ticket,shorts,tags,medicine
Packing for the hospital|robe,slippers,pajamas,toothbrush,medicine,glasses,phone,insurance,book,pillow,hairbrush,prayer,charger
Packing a picnic lunch|sandwich,basket,lemonade,blanket,napkins,fruit,chips,cookies,pickles,ants,thermos,plates,deviled egg
Waiting for the bus|bench,schedule,corner,rain,late,ticket,strangers,shelter,route,driver,curb,watching,quarters
Waiting for a phone call|ringing,pacing,doctor,news,nervous,answer,silence,friend,hopeful,receiver,voice,evening,clock
Waiting at the airport gate|boarding,delay,coffee,luggage,announce,magazine,window,runway,snacks,passport,crowded,napping,ticket
Waiting for a baby|crib,nursery,shower,names,kicking,doctor,diapers,rocking,booties,cravings,due date,midwife,joyful
Stuck in traffic|horn,red light,radio,bumper,late,highway,brakes,detour,impatient,lanes,accident,exhaust,crawling
Stuck in an elevator|buttons,alarm,strangers,floors,repairman,phone,joke,doors,cable,waiting,panic,rescue,between
Stuck in the mud|boots,tractor,tires,rope,spinning,pushing,rain,tow truck,splatter,planks,sinking,squish,filthy
Cousins at the reunion|potluck,hugging,photograph,stories,grandma,picnic,games,name tags,uncles,laughter,recipes,matching,babies
Neighbors over the fence|gossip,tomatoes,borrow,sugar,weather,waving,garden,dogs,lawnmower,friendly,recipes,tools,gate
Sisters sharing a room|bunk beds,whisper,clothes,secrets,mirror,giggle,diary,arguing,closet,pillow,hairbrush,posters,tape line
Brothers building a fort|hammer,planks,password,nails,flag,blankets,secret,snacks,flashlight,ladder,pirates,bandages,branches
Twins playing tricks|switch,identical,confused,teacher,giggle,clothes,names,mirror,pretend,guess,double,freckles,caught
Fireflies and front yards|jars,lids,dusk,barefoot,glowing,chasing,grass,crickets,laughter,mosquito,bedtime,summer,release
Old cars with fins|chrome,cadillac,convertible,drive in,tail light,whitewall,chevy,cruising,engine,dashboard,pastel,garage,polish
Old wagons and buggies|wheels,horses,reins,spokes,amish,harness,bench,canvas,axle,lantern,blacksmith,dusty,whip
Old sewing machines|treadle,bobbin,singer,needle,thread,cabinet,belt,iron,pedal,drawers,stitch,cloth,antique
Old radios|static,knobs,antenna,tubes,drama,ball game,speaker,news,mystery,cabinet,tuning,listening,comedy
Old stoves that burn wood|kindling,damper,kettle,ashes,cast iron,biscuits,chimney,warmth,matches,logs,smoke,winter,pipe
Old remedies from Grandma|honey,vinegar,ginger,mustard,garlic,tea,lemon,castor oil,salve,poultice,steam,peppermint,onion
Old tools on the wall|handsaw,hand drill,plane,sickle,chisel,mallet,level,scythe,tongs,wrench,rusty,pulley,file
Beds of every kind|bunk,cradle,hammock,canopy,feather,crib,trundle,sleigh,futon,cot,water,sofa,brass
Bells of every kind|church,cowbell,doorbell,sleigh,school,liberty,dinner,wedding,bicycle,chimes,jingle,telephone,hotel desk
Chairs of every kind|rocker,recliner,high chair,stool,bench,throne,folding,beach,wheelchair,lawn,swivel,wicker,director
Lights of every kind|lantern,candle,lamp,flashlight,neon,chandelier,spotlight,torch,headlight,night light,strobe,sparkler,lighthouse
Balls of every kind|baseball,marble,bowling,tennis,beach,golf,soccer,billiard,crystal,snowball,meatball,ping pong,cotton
Bags of every kind|purse,backpack,suitcase,grocery,sleeping,duffel,paper,tea,garbage,saddle,lunch,beanbag,tote
Bridges of every kind|covered,drawbridge,suspension,stone,railroad,golden gate,footbridge,wooden,brooklyn,london,toll,river,arches
The life of an ant|colony,queen,tunnel,picnic,crumbs,worker,antenna,marching,sandy hill,strong,sugar,pantry,line
The life of a spider|web,silk,eight legs,spinning,fly,barn,wolf,tarantula,egg sac,corner,dew drops,fangs,weaver
The life of a firefly|glowing,summer,jar,blinking,evening,meadow,beetle,wings,lantern,night,porch,signals,june
The life of a crab|pincers,sideways,shell,beach,sand,claws,tide,burrow,hermit,molting,blue,scuttle,harbor
The life of a jellyfish|sting,tentacles,ocean,drifting,umbrella,glowing,beach,floating,bell,brainless,current,plankton,squishy
The life of a cricket|chirping,wings,night,jumping,hearth,antenna,grass,song,summer,leaping,insect,fiddler,warm evening
The life of a walrus|tusks,whiskers,arctic,blubber,ice floe,clams,flippers,herd,bellow,seal,beach,mustache,swimmer
The life of a cheetah|fastest,spots,africa,sprint,cubs,gazelle,tail,savanna,hunting,purring,tear marks,grass,chase
The life of a tiger|stripes,jungle,india,roar,orange,claws,bengal,cubs,whiskers,swimming,prowl,paws,hunter
The story of Booker T. Washington|tuskegee,alabama,teacher,bricks,school,virginia,freedom,salt mines,hampton,speaker,president,education,trades
The story of George Washington Carver|peanut,alabama,soil,farmer,tuskegee,scientist,sweet potato,botany,teacher,missouri,cotton,prayer,flowers
The story of Sojourner Truth|freedom,speech,isabella,preacher,traveling,equality,michigan,new york,hymns,courage,court,lincoln,bonnet
The story of Jackie Robinson|baseball,brooklyn,dodgers,courage,second base,bat,forty two,georgia,stealing,rookie,equality,glove,hall of fame
The story of Jesse Owens|sprinter,olympics,berlin,gold medal,long jump,alabama,track,ohio,relay,fastest,hurdles,cleveland,record
The story of Babe Ruth|home run,yankees,baseball,slugger,baltimore,bambino,bat,candy bar,pitcher,sultan,red sox,stadium,orphan
The story of Muhammad Ali|boxing,butterfly,sting,champion,louisville,ring,gloves,greatest,knockout,olympics,torch,rhymes,jab
The story of Annie Oakley|trick shots,rifle,buffalo bill,wild west,ohio,target,horse,fringe,medals,sitting bull,audience,playing card,show
The story of Calamity Jane|deadwood,scout,wild bill,buckskin,stagecoach,rifle,dakota,saloon,nurse,smallpox,rider,stories,frontier
The story of Johnny Appleseed|orchard,seeds,barefoot,cider,tin pot,ohio,frontier,wander,nursery,saplings,kindness,bible,hat
The story of Daniel Boone|frontier,kentucky,rifle,trail,cumberland,wilderness,explorer,deerskin,fort,hunter,shawnee,log cabin,bear
The story of Davy Crockett|tennessee,alamo,coonskin,frontier,bear,congress,rifle,texas,hunter,tall tales,scout,crocodile,fiddle
The story of Princess Diana|wales,wedding,tiara,william,harry,charity,gown,palace,kindness,sapphire,roses,train,england
The story of Cleopatra|egypt,nile,asp,caesar,antony,barge,palace,queen,pearls,rome,pyramids,perfume,languages
The story of Joan of Arc|france,armor,banner,voices,orleans,saint,horse,soldier,peasant,courage,king,trial,sword
Knots of every kind|square,bowline,slip,granny,sailor,necktie,shoelace,hitch,noose,macrame,tangle,bow tie,overhand
Pillows of every kind|feather,throw,body,travel,velvet,satin,sofa,pincushion,foam,heart,tassels,ruffled,bolster
Clocks of every kind|cuckoo,grandfather,alarm,talking,wrist,mantel,sundial,hourglass,pocket,stopwatch,digital,tower,kitchen
Mirrors and windows|stained,glass,reflect,frame,curtain,shutter,skylight,vanity,porthole,pane,blinds,screen,sill
Ribbons and bows|satin,velvet,hair,present,spool,curling,corsage,maypole,pigtails,wreath,lace,blue prize,bonnet
Puppets on strings|marionette,stage,curtain,wooden,pinocchio,voices,costume,dancing,nose,felt,strings,laughter
Pockets full of things|lint,keys,coins,wallet,gum,pebbles,tissue,pocketknife,ticket,marbles,frog,button,candy
`);
