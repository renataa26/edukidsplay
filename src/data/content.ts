import type { LearningItem, CategoryId } from '../types'
import { PASTEL_LETTER, NUMBER_COLORS } from '../types'

export type Lang = 'id' | 'en'

export const CATEGORIES: { id: CategoryId; title: string; subtitle: string; color: string; titleEn: string; subtitleEn: string }[] = [
  { id: 'alphabet', title: 'Mengenal Alphabet', subtitle: 'A sampai Z, ayo!', color: '#FFE08A', titleEn: 'Learn the Alphabet', subtitleEn: 'A to Z, let\'s go!' },
  { id: 'numbers', title: 'Mengenal Angka', subtitle: 'Berhitung 1 sampai 20!', color: '#A8D8E8', titleEn: 'Learn Numbers', subtitleEn: 'Count from 1 to 20!' },
  { id: 'colors', title: 'Mengenal Warna', subtitle: 'Warna-warni indah!', color: '#FFB5CC', titleEn: 'Learn Colors', subtitleEn: 'Beautiful colors!' },
  { id: 'seasons', title: 'Mengenal Musim', subtitle: 'Hujan, kemarau, dan lainnya!', color: '#B8E0E8', titleEn: 'Learn Seasons', subtitleEn: 'Rainy, dry, and more!' },
  { id: 'objects', title: 'Mengenal Barang', subtitle: 'Barang di sekitar kita!', color: '#C5B3FF', titleEn: 'Learn Objects', subtitleEn: 'Things around us!' },
  { id: 'animals', title: 'Mengenal Hewan', subtitle: 'Ayo dengar suara hewan!', color: '#FFB5CC', titleEn: 'Learn Animals', subtitleEn: 'Listen to animal sounds!' },
  { id: 'vegetables', title: 'Mengenal Sayuran', subtitle: 'Sayuran itu sehat, lho!', color: '#A8E6A3', titleEn: 'Learn Vegetables', subtitleEn: 'Vegetables are healthy!' },
  { id: 'transport', title: 'Mengenal Transportasi', subtitle: 'Darat, udara, dan air!', color: '#6CCBFF', titleEn: 'Learn Transportation', subtitleEn: 'Land, air, and water!' },
  { id: 'countries', title: 'Mengenal Negara', subtitle: 'Negara-negara di dunia!', color: '#C9E0E8', titleEn: 'Learn Countries', subtitleEn: 'Countries around the world!' },
  { id: 'body', title: 'Tubuh Manusia', subtitle: 'Kenali tubuh kita!', color: '#C5B3FF', titleEn: 'Human Body', subtitleEn: 'Know our body!' },
]

/* Nama bahasa Inggris untuk setiap item (per kategori id) */
export const ENAMES: Record<string, string> = {
  // animals
  cat: 'Cat', dog: 'Dog', cow: 'Cow', chicken: 'Chicken', duck: 'Duck', goat: 'Goat', horse: 'Horse',
  bird: 'Bird', elephant: 'Elephant', lion: 'Lion', tiger: 'Tiger', monkey: 'Monkey', rabbit: 'Rabbit',
  giraffe: 'Giraffe', zebra: 'Zebra', panda: 'Panda', frog: 'Frog', fish: 'Fish', turtle: 'Turtle',
  butterfly: 'Butterfly', penguin: 'Penguin', bee: 'Bee', sheep: 'Sheep', pig: 'Pig', duck2: 'Goose',
  rooster: 'Rooster', mouse: 'Mouse', squirrel: 'Squirrel', deer: 'Deer', camel: 'Camel', donkey: 'Donkey',
  bear: 'Bear', wolf: 'Wolf', fox: 'Fox', hippo: 'Hippopotamus', rhino: 'Rhinoceros', buffalo: 'Buffalo',
  crocodile: 'Crocodile', snake: 'Snake', lizard: 'Lizard', shark: 'Shark', octopus: 'Octopus', crab: 'Crab',
  shrimp: 'Shrimp', squid: 'Squid', jellyfish: 'Jellyfish', starfish: 'Starfish', whale: 'Whale',
  dolphin: 'Dolphin', seal: 'Seal', ostrich: 'Ostrich', eagle: 'Eagle', owl: 'Owl', parrot: 'Parrot',
  peacock: 'Peacock', bat: 'Bat', snail: 'Snail', ant: 'Ant', spider: 'Spider', mosquito: 'Mosquito',
  dragonfly: 'Dragonfly', grasshopper: 'Grasshopper', beetle: 'Beetle', hamster: 'Hamster', ferret: 'Ferret',
  hedgehog: 'Hedgehog', raccoon: 'Raccoon', sloth: 'Sloth', koala: 'Koala', kangaroo: 'Kangaroo',
  chimpanzee: 'Chimpanzee', gorilla: 'Gorilla', orangutan: 'Orangutan', hyena: 'Hyena', cheetah: 'Cheetah',
  leopard: 'Leopard', panther: 'Panther', bison: 'Bison', yak: 'Yak', llama: 'Llama', alpaca: 'Alpaca',
  goose: 'Goose', peacock2: 'Blue peacock', flamingo: 'Flamingo', stork: 'Stork',
  heron: 'Heron', swan: 'Swan', dove: 'Dove', sparrow: 'Sparrow', woodpecker: 'Woodpecker',
  frog2: 'Green frog', toad: 'Toad', salamander: 'Salamander', newt: 'Newt', chameleon: 'Chameleon',
  gecko: 'Gecko', iguana: 'Iguana', cobra: 'Cobra', alligator: 'Alligator',
  // vegetables
  carrot: 'Carrot', broccoli: 'Broccoli', spinach: 'Spinach', tomat: 'Tomato', potato: 'Potato',
  corn: 'Corn', eggplant: 'Eggplant', cucumber: 'Cucumber', cabbage: 'Cabbage', pumpkin: 'Pumpkin',
  kangkung: 'Water spinach', sawi: 'Bok choy', cauliflower: 'Cauliflower', paprika: 'Bell pepper',
  onion: 'Onion', mushroom: 'Mushroom', beans: 'Green beans', lettuce: 'Lettuce',
  bittergourd: 'Bitter melon', cassava: 'Cassava',
  // transport
  car: 'Car', bus: 'Bus', motorcycle: 'Motorcycle', bicycle: 'Bicycle', train: 'Train', truck: 'Truck',
  ambulance: 'Ambulance', plane: 'Airplane', helicopter: 'Helicopter', ship: 'Ship', boat: 'Boat',
  submarine: 'Submarine', police: 'Police car', firetruck: 'Fire truck', bajaj: 'Auto rickshaw',
  delman: 'Horse cart', tractor: 'Tractor', hotair: 'Hot air balloon', rocket: 'Rocket', ferry: 'Ferry',
  jetski: 'Jet ski', canoe: 'Canoe', tanker: 'Oil tanker', speedboat: 'Speedboat', gondola: 'Gondola',
  kayak: 'Kayak', cablecar: 'Cable car', parachute: 'Parachute', glider: 'Glider', fighterjet: 'Jet fighter',
  spaceshuttle: 'Space shuttle', jakarta: 'Commuter train', angkot: 'Minibus', taxi: 'Taxi',
  garbage: 'Garbage truck', cement: 'Mixer truck', crane: 'Crane', bulldozer: 'Bulldozer',
  excavator: 'Excavator', forklift: 'Forklift', icecream: 'Ice cream truck', towing: 'Tow truck',
  dump: 'Dump truck',
  // body & organs
  hair: 'Hair', head: 'Head', eyes: 'Eyes', ears: 'Ears', nose: 'Nose', mouth: 'Mouth',
  teeth: 'Teeth', tongue: 'Tongue', neck: 'Neck', shoulders: 'Shoulders', hands: 'Hands', fingers: 'Fingers',
  tummy: 'Tummy', knees: 'Knees', legs: 'Legs',
  brain: 'Brain', heart: 'Heart', lungs: 'Lungs', stomach: 'Stomach', intestines: 'Intestines', kidneys: 'Kidneys',
  // seasons
  hujan: 'Rainy season', kemarau: 'Dry season', semi: 'Spring', panas: 'Summer', gugur: 'Autumn', dingin: 'Winter', banjir: 'Flood season', angin: 'Windy season',
  // colors
  red: 'Red', blue: 'Blue', yellow: 'Yellow', green: 'Green', orange: 'Orange', purple: 'Purple',
  pink: 'Pink', brown: 'Brown', black: 'Black', white: 'White', gray: 'Gray', gold: 'Gold',
  // objects
  book: 'Book', pencil: 'Pencil', ruler: 'Ruler', scissors: 'Scissors', glue: 'Glue',
  backpack: 'Backpack', shoes: 'Shoes', hat: 'Hat', umbrella: 'Umbrella', clock: 'Clock',
  key: 'Key', spoon: 'Spoon', fork: 'Fork', plate: 'Plate', cup: 'Cup', lamp: 'Lamp',
  phone: 'Phone', tv: 'Television', computer: 'Computer', ball: 'Ball', guitar: 'Guitar',
  drum: 'Drum', piano: 'Piano', balloon: 'Balloon', kite: 'Kite', teddy: 'Teddy bear',
  blocks: 'Blocks', crayon: 'Crayon', paintbrush: 'Paintbrush', paper: 'Paper',
}

export function itemName(item: LearningItem, lang: Lang): string {
  if (lang === 'en') return ENAMES[item.id] ?? item.name
  return item.name
}

export function narrationFor(item: LearningItem, lang: Lang): string {
  // Langsung sebut namanya saja, tanpa kalimat pembuka.
  return itemName(item, lang)
}

export function catTitle(c: { title: string; titleEn: string }, lang: Lang): string {
  return lang === 'en' ? c.titleEn : c.title
}

export function catSubtitle(c: { subtitle: string; subtitleEn: string }, lang: Lang): string {
  return lang === 'en' ? c.subtitleEn : c.subtitle
}

export const ANIMALS: LearningItem[] = [
  { id: 'cat', name: 'Kucing', category: 'animals', narration: 'Ini kucing. Kucing berbunyi meong.', color: '#FFD6E7', sfx: 'meow' },
  { id: 'dog', name: 'Anjing', category: 'animals', narration: 'Ini anjing. Anjing berbunyi guk guk.', color: '#FFE8C7', sfx: 'woof' },
  { id: 'cow', name: 'Sapi', category: 'animals', narration: 'Ini sapi. Sapi berbunyi moo.', color: '#E8F4D9', sfx: 'moo' },
  { id: 'chicken', name: 'Ayam', category: 'animals', narration: 'Ini ayam. Ayam berbunyi petok petok.', color: '#FFF3C4', sfx: 'cluck' },
  { id: 'duck', name: 'Bebek', category: 'animals', narration: 'Ini bebek. Bebek berbunyi kwek kwek.', color: '#FFE4B5', sfx: 'quack' },
  { id: 'goat', name: 'Kambing', category: 'animals', narration: 'Ini kambing. Kambing berbunyi mbeek.', color: '#EDE4F7', sfx: 'bleat' },
  { id: 'horse', name: 'Kuda', category: 'animals', narration: 'Ini kuda. Kuda berbunyi hinn.', color: '#FFE0D1', sfx: 'neigh' },
  { id: 'bird', name: 'Burung', category: 'animals', narration: 'Ini burung. Burung berbunyi cip cip.', color: '#D6F2FF', sfx: 'chirp' },
  { id: 'elephant', name: 'Gajah', category: 'animals', narration: 'Ini gajah. Gajah berbunyi pawoo.', color: '#E4E9F2', sfx: 'elephant' },
  { id: 'lion', name: 'Singa', category: 'animals', narration: 'Ini singa. Singa berbunyi aum.', color: '#FFEBC2', sfx: 'roar' },
  { id: 'tiger', name: 'Harimau', category: 'animals', narration: 'Ini harimau. Harimau berbunyi aum.', color: '#FFE0C2', sfx: 'roar' },
  { id: 'monkey', name: 'Monyet', category: 'animals', narration: 'Ini monyet. Monyet suka makan pisang.', color: '#FFE4B5', sfx: 'chirp' },
  { id: 'rabbit', name: 'Kelinci', category: 'animals', narration: 'Ini kelinci. Kelinci punya telinga panjang.', color: '#FFE8F0', sfx: 'thump' },
  { id: 'giraffe', name: 'Jerapah', category: 'animals', narration: 'Ini jerapah. Jerapah berleher panjang.', color: '#FFF3C4', sfx: 'hum' },
  { id: 'zebra', name: 'Zebra', category: 'animals', narration: 'Ini zebra. Zebra punya belang hitam putih.', color: '#E9EDF2', sfx: 'neigh' },
  { id: 'panda', name: 'Panda', category: 'animals', narration: 'Ini panda. Panda suka makan bambu.', color: '#E8F4E4', sfx: 'grunt' },
  { id: 'frog', name: 'Katak', category: 'animals', narration: 'Ini katak. Katak berbunyi koak koak.', color: '#D9F2C8', sfx: 'ribbit' },
  { id: 'fish', name: 'Ikan', category: 'animals', narration: 'Ini ikan. Ikan berenang di air.', color: '#D6F2FF', sfx: 'pop' },
  { id: 'turtle', name: 'Kura-kura', category: 'animals', narration: 'Ini kura-kura. Kura-kura berjalan lambat.', color: '#E2F4D9', sfx: 'swish' },
  { id: 'butterfly', name: 'Kupu-kupu', category: 'animals', narration: 'Ini kupu-kupu. Kupu-kupu terbang indah.', color: '#F3E6FF', sfx: 'chirp' },
  { id: 'penguin', name: 'Pinguin', category: 'animals', narration: 'Ini pinguin. Pinguin suka berenang di air dingin.', color: '#DCEFFF', sfx: 'squawk' },
  { id: 'bee', name: 'Lebah', category: 'animals', narration: 'Ini lebah. Lebah berbunyi ng ng ng.', color: '#FFF3C4', sfx: 'buzz' },
  { id: 'sheep', name: 'Domba', category: 'animals', narration: 'Ini domba. Domba berbunyi mek mek.', color: '#F1F4F8', sfx: 'baa' },
  { id: 'pig', name: 'Babi', category: 'animals', narration: 'Ini babi. Babi berbunyi oink oink.', color: '#FFD9E5', sfx: 'oink' },
  { id: 'duck2', name: 'Angsa', category: 'animals', narration: 'Ini angsa. Angsa berbunyi kwek kwek.', color: '#E4F5F0', sfx: 'goose' },
  { id: 'rooster', name: 'Ayam Jago', category: 'animals', narration: 'Ini ayam jago. Ayam jago berbunyi kukuruyuk.', color: '#FFE8C7', sfx: 'crow' },
  { id: 'mouse', name: 'Tikus', category: 'animals', narration: 'Ini tikus. Tikus berbunyi cit cit.', color: '#EDE4F7', sfx: 'squeak' },
  { id: 'squirrel', name: 'Tupai', category: 'animals', narration: 'Ini tupai. Tupai suka makan kacang.', color: '#F7EAD2', sfx: 'squeak' },
  { id: 'deer', name: 'Rusa', category: 'animals', narration: 'Ini rusa. Rusa punya tanduk bercabang.', color: '#E8F4D9', sfx: 'grunt' },
  { id: 'camel', name: 'Unta', category: 'animals', narration: 'Ini unta. Unta punya punuk di punggung.', color: '#FFF0D4', sfx: 'camel' },
  { id: 'donkey', name: 'Keledai', category: 'animals', narration: 'Ini keledai. Keledai berbunyi eh-oh.', color: '#EFE4CC', sfx: 'donkey' },
  { id: 'bear', name: 'Beruang', category: 'animals', narration: 'Ini beruang. Beruang berbunyi aum.', color: '#E4C9A8', sfx: 'growl' },
  { id: 'wolf', name: 'Serigala', category: 'animals', narration: 'Ini serigala. Serigala melolong ke bulan.', color: '#DCE3F0', sfx: 'howl' },
  { id: 'fox', name: 'Rubah', category: 'animals', narration: 'Ini rubah. Rubah punya ekor lebat.', color: '#FFC9A3', sfx: 'squeal' },
  { id: 'hippo', name: 'Kudanil', category: 'animals', narration: 'Ini kudanil. Kudanil suka berendam di air.', color: '#C9A3C7', sfx: 'growl' },
  { id: 'rhino', name: 'Badak', category: 'animals', narration: 'Ini badak. Badak punya tanduk di hidung.', color: '#D9D0C7', sfx: 'growl' },
  { id: 'buffalo', name: 'Kerbau', category: 'animals', narration: 'Ini kerbau. Kerbau membantu petani di sawah.', color: '#D6DCE6', sfx: 'moo' },
  { id: 'crocodile', name: 'Buaya', category: 'animals', narration: 'Ini buaya. Buaya hidup di rawa.', color: '#C8E6A0', sfx: 'growl' },
  { id: 'snake', name: 'Ular', category: 'animals', narration: 'Ini ular. Ular berjalan dengan merayap.', color: '#D4ECC0', sfx: 'hiss' },
  { id: 'lizard', name: 'Kadal', category: 'animals', narration: 'Ini kadal. Kadal punya ekor panjang.', color: '#E2ECC8', sfx: 'hiss' },
  { id: 'shark', name: 'Hiu', category: 'animals', narration: 'Ini hiu. Hiu adalah ikan predator di laut.', color: '#BFE0F0', sfx: 'swish' },
  { id: 'octopus', name: 'Gurita', category: 'animals', narration: 'Ini gurita. Gurita punya delapan lengan.', color: '#E8C9D9', sfx: 'pop' },
  { id: 'crab', name: 'Kepiting', category: 'animals', narration: 'Ini kepiting. Kepiting berjalan menyamping.', color: '#FFC9B5', sfx: 'pop' },
  { id: 'shrimp', name: 'Udang', category: 'animals', narration: 'Ini udang. Udang hidup di air.', color: '#FFB89A', sfx: 'pop' },
  { id: 'squid', name: 'Cumi-cumi', category: 'animals', narration: 'Ini cumi-cumi. Cumi-cumi bisa menyemburkan tinta.', color: '#E4D9F0', sfx: 'pop' },
  { id: 'jellyfish', name: 'Ubur-ubur', category: 'animals', narration: 'Ini ubur-ubur. Ubur-ubur berenang seperti tertiup angin.', color: '#E0D4FF', sfx: 'swish' },
  { id: 'starfish', name: 'Bintang Laut', category: 'animals', narration: 'Ini bintang laut. Bintang laut berbentuk seperti bintang.', color: '#FFD4B5', sfx: 'swish' },
  { id: 'whale', name: 'Paus', category: 'animals', narration: 'Ini paus. Paus adalah hewan raksasa di laut.', color: '#B5D8E8', sfx: 'whale' },
  { id: 'dolphin', name: 'Lumba-lumba', category: 'animals', narration: 'Ini lumba-lumba. Lumba-lumba suka melompat di laut.', color: '#A8D8E8', sfx: 'dolphin' },
  { id: 'seal', name: 'Anjing Laut', category: 'animals', narration: 'Ini anjing laut. Anjing laut tinggal di pantai.', color: '#D0DCE8', sfx: 'seal' },
  { id: 'ostrich', name: 'Burung Unta', category: 'animals', narration: 'Ini burung unta. Burung unta tidak bisa terbang tapi berlari cepat.', color: '#F2E4C8', sfx: 'chirp' },
  { id: 'eagle', name: 'Elang', category: 'animals', narration: 'Ini elang. Elang terbang tinggi mencari makan.', color: '#D9C9A8', sfx: 'eagle' },
  { id: 'owl', name: 'Burung Hantu', category: 'animals', narration: 'Ini burung hantu. Burung hantu aktif di malam hari.', color: '#C9B8A0', sfx: 'owl' },
  { id: 'parrot', name: 'Burung Beo', category: 'animals', narration: 'Ini burung beo. Burung beo bisa meniru suara manusia.', color: '#A8E6A3', sfx: 'parrot' },
  { id: 'peacock', name: 'Burung Merak', category: 'animals', narration: 'Ini burung merak. Burung merak punya ekor indah.', color: '#A8C9E8', sfx: 'chirp' },
  { id: 'bat', name: 'Kelelawar', category: 'animals', narration: 'Ini kelelawar. Kelelawar tidur di siang hari.', color: '#C9C9E8', sfx: 'chirp' },
  { id: 'snail', name: 'Siput', category: 'animals', narration: 'Ini siput. Siput berjalan lambat membawa rumahnya.', color: '#E8E0C8', sfx: 'swish' },
  { id: 'ant', name: 'Semut', category: 'animals', narration: 'Ini semut. Semut bekerja bersama-sama.', color: '#E8C9B5', sfx: 'click' },
  { id: 'spider', name: 'Laba-laba', category: 'animals', narration: 'Ini laba-laba. Laba-laba membuat jaring.', color: '#D9D9E8', sfx: 'click' },
  { id: 'mosquito', name: 'Nyamuk', category: 'animals', narration: 'Ini nyamuk. Nyamuk berbunyi ng ng.', color: '#E8E0D9', sfx: 'buzz' },
  { id: 'dragonfly', name: 'Capung', category: 'animals', narration: 'Ini capung. Capung terbang di atas air.', color: '#B8E0E8', sfx: 'chirp' },
  { id: 'grasshopper', name: 'Belalang', category: 'animals', narration: 'Ini belalang. Belalang melompat jauh.', color: '#C8E68A', sfx: 'chirp' },
  { id: 'beetle', name: 'Kumbang', category: 'animals', narration: 'Ini kumbang. Kumbang punya sayap keras.', color: '#C9A3A3', sfx: 'buzz' },
  { id: 'hamster', name: 'Hamster', category: 'animals', narration: 'Ini hamster. Hamster suka menyimpan makanan di pipinya.', color: '#F2D9B8', sfx: 'squeak' },
  { id: 'ferret', name: 'Musang', category: 'animals', narration: 'Ini musang. Musang tubuhnya panjang dan lentur.', color: '#D9C9B5', sfx: 'squeak' },
  { id: 'hedgehog', name: 'Landak', category: 'animals', narration: 'Ini landak. Landak punya duri di badannya.', color: '#D9C9A8', sfx: 'grunt' },
  { id: 'raccoon', name: 'Rakun', category: 'animals', narration: 'Ini rakun. Rakun punya cermin mata hitam.', color: '#C9C9B8', sfx: 'grunt' },
  { id: 'sloth', name: 'Sloth', category: 'animals', narration: 'Ini sloth. Sloth bergerak sangat lambat.', color: '#C9B8A0', sfx: 'squeal' },
  { id: 'koala', name: 'Koala', category: 'animals', narration: 'Ini koala. Koala suka makan daun eukaliptus.', color: '#D9D9C9', sfx: 'hum' },
  { id: 'kangaroo', name: 'Kanguru', category: 'animals', narration: 'Ini kanguru. Kanguru melompat dengan kaki belakangnya.', color: '#E8C9A8', sfx: 'thump' },
  { id: 'chimpanzee', name: 'Simpanse', category: 'animals', narration: 'Ini simpanse. Simpanse mirip manusia.', color: '#B8956A', sfx: 'chirp' },
  { id: 'gorilla', name: 'Gorilla', category: 'animals', narration: 'Ini gorilla. Gorilla adalah kera besar dan kuat.', color: '#8A7A6A', sfx: 'growl' },
  { id: 'orangutan', name: 'Orang Utan', category: 'animals', narration: 'Ini orang utan. Orang utan tinggal di hutan Indonesia.', color: '#C98A5A', sfx: 'chirp' },
  { id: 'hyena', name: 'Hyena', category: 'animals', narration: 'Ini hyena. Hyena bersuara seperti tertawa.', color: '#C9B88A', sfx: 'hyena' },
  { id: 'cheetah', name: 'Cheetah', category: 'animals', narration: 'Ini cheetah. Cheetah adalah hewan darat tercepat.', color: '#FFD9A8', sfx: 'growl' },
  { id: 'leopard', name: 'Macan Tutul', category: 'animals', narration: 'Ini macan tutul. Macan tutul punya bintik hitam.', color: '#E8C98A', sfx: 'roar' },
  { id: 'panther', name: 'Panther', category: 'animals', narration: 'Ini panther. Panther berwarna hitam.', color: '#6A6A7A', sfx: 'roar' },
  { id: 'bison', name: 'Bison', category: 'animals', narration: 'Ini bison. Bison punya bulu tebal.', color: '#A88A6A', sfx: 'moo' },
  { id: 'yak', name: 'Yak', category: 'animals', narration: 'Ini yak. Yak tinggal di pegunungan dingin.', color: '#8A7A6A', sfx: 'moo' },
  { id: 'llama', name: 'Llama', category: 'animals', narration: 'Ini llama. Llama punya leher panjang.', color: '#F2E4D9', sfx: 'camel' },
  { id: 'alpaca', name: 'Alpaca', category: 'animals', narration: 'Ini alpaca. Alpaca punya bulu halus.', color: '#F2E9E0', sfx: 'camel' },
  { id: 'goose', name: 'Angsa Liar', category: 'animals', narration: 'Ini angsa liar. Angsa liar berbunyi kwek kwek keras.', color: '#E8F0E0', sfx: 'goose' },
  { id: 'peacock2', name: 'Merak Biru', category: 'animals', narration: 'Ini merak biru. Ekor merak biru berwarna-warni.', color: '#6A9FD8', sfx: 'chirp' },
  { id: 'flamingo', name: 'Flamingo', category: 'animals', narration: 'Ini flamingo. Flamingo berwarna merah muda.', color: '#FFB5CC', sfx: 'squawk' },
  { id: 'stork', name: 'Bangau', category: 'animals', narration: 'Ini bangau. Bangau berjalan di air.', color: '#E8E8F0', sfx: 'click' },
  { id: 'heron', name: 'Kuntul', category: 'animals', narration: 'Ini kuntul. Kuntul suka ikan.', color: '#F0F0E8', sfx: 'squawk' },
  { id: 'swan', name: 'Angsa Putih', category: 'animals', narration: 'Ini angsa putih. Angsa putih berenang indah.', color: '#FFFFFF', sfx: 'goose' },
  { id: 'dove', name: 'Merpati', category: 'animals', narration: 'Ini merpati. Merpati bisa pulang ke sarangnya.', color: '#D9DCE8', sfx: 'chirp' },
  { id: 'sparrow', name: 'Gereja', category: 'animals', narration: 'Ini burung gereja. Burung gereja kecil dan lincah.', color: '#C9B8A0', sfx: 'chirp' },
  { id: 'woodpecker', name: 'Burung Pelatuk', category: 'animals', narration: 'Ini burung pelatuk. Burung pelatuk mematuk pohon.', color: '#B85A4A', sfx: 'woodpecker' },
  { id: 'frog2', name: 'Katak Hijau', category: 'animals', narration: 'Ini katak hijau. Katak hijau berbunyi koak koak.', color: '#A8E68A', sfx: 'ribbit' },
  { id: 'toad', name: 'Katak Bangkong', category: 'animals', narration: 'Ini katak bangkong. Katak bangkong kulitnya kasar.', color: '#A8B87A', sfx: 'ribbit' },
  { id: 'salamander', name: 'Salamander', category: 'animals', narration: 'Ini salamander. Salamander mirip kadal tapi hidup di air.', color: '#E8A88A', sfx: 'swish' },
  { id: 'newt', name: 'Kadal Air', category: 'animals', narration: 'Ini kadal air. Kadal air hidup di kolam.', color: '#B8A88A', sfx: 'swish' },
  { id: 'chameleon', name: 'Bunglon', category: 'animals', narration: 'Ini bunglon. Bunglon bisa mengubah warna kulitnya.', color: '#A8E6A3', sfx: 'hiss' },
  { id: 'gecko', name: 'Tokek', category: 'animals', narration: 'Ini tokek. Tokek berbunyi toke toke.', color: '#C9C9A8', sfx: 'gecko' },
  { id: 'iguana', name: 'Iguana', category: 'animals', narration: 'Ini iguana. Iguana punya duri di punggung.', color: '#A8C98A', sfx: 'hiss' },
  { id: 'cobra', name: 'Kobra', category: 'animals', narration: 'Ini kobra. Kobra adalah ular berbisa.', color: '#C9B88A', sfx: 'hiss' },
  { id: 'alligator', name: 'Alligator', category: 'animals', narration: 'Ini alligator. Alligator mirip buaya.', color: '#7A9A6A', sfx: 'growl' },
]

export const VEGETABLES: LearningItem[] = [
  { id: 'carrot', name: 'Wortel', category: 'vegetables', narration: 'Ini wortel. Warnanya oranye.', color: '#FFE4B5' },
  { id: 'broccoli', name: 'Brokoli', category: 'vegetables', narration: 'Ini brokoli. Warnanya hijau.', color: '#E2F4D9' },
  { id: 'spinach', name: 'Bayam', category: 'vegetables', narration: 'Ini bayam.', color: '#E8F6DC' },
  { id: 'tomat', name: 'Tomat', category: 'vegetables', narration: 'Ini tomat. Warnanya merah.', color: '#FFDCD6' },
  { id: 'potato', name: 'Kentang', category: 'vegetables', narration: 'Ini kentang.', color: '#F7EAD2' },
  { id: 'corn', name: 'Jagung', category: 'vegetables', narration: 'Ini jagung. Warnanya kuning.', color: '#FFF3C4' },
  { id: 'eggplant', name: 'Terong', category: 'vegetables', narration: 'Ini terong. Warnanya ungu.', color: '#EDE4F7' },
  { id: 'cucumber', name: 'Mentimun', category: 'vegetables', narration: 'Ini mentimun.', color: '#E4F5E0' },
  { id: 'cabbage', name: 'Kubis', category: 'vegetables', narration: 'Ini kubis.', color: '#E9F4E3' },
  { id: 'pumpkin', name: 'Labu', category: 'vegetables', narration: 'Ini labu.', color: '#FFEBC2' },
  { id: 'kangkung', name: 'Kangkung', category: 'vegetables', narration: 'Ini kangkung.', color: '#E4F5E0' },
  { id: 'sawi', name: 'Sawi', category: 'vegetables', narration: 'Ini sawi. Warnanya hijau.', color: '#E9F6DC' },
  { id: 'cauliflower', name: 'Kembang Kol', category: 'vegetables', narration: 'Ini kembang kol. Warnanya putih.', color: '#F5F0E4' },
  { id: 'paprika', name: 'Paprika', category: 'vegetables', narration: 'Ini paprika. Warnanya merah.', color: '#FFDCD6' },
  { id: 'onion', name: 'Bawang', category: 'vegetables', narration: 'Ini bawang.', color: '#F0E4F7' },
  { id: 'mushroom', name: 'Jamur', category: 'vegetables', narration: 'Ini jamur.', color: '#F7EAD2' },
  { id: 'beans', name: 'Buncis', category: 'vegetables', narration: 'Ini buncis. Warnanya hijau.', color: '#E4F5E0' },
  { id: 'lettuce', name: 'Selada', category: 'vegetables', narration: 'Ini selada. Warnanya hijau.', color: '#E9F6DC' },
  { id: 'bittergourd', name: 'Pare', category: 'vegetables', narration: 'Ini pare.', color: '#E4F5E0' },
  { id: 'cassava', name: 'Singkong', category: 'vegetables', narration: 'Ini singkong.', color: '#F7EAD2' },
]

export const TRANSPORT: LearningItem[] = [
  { id: 'car', name: 'Mobil', category: 'transport', narration: 'Ini mobil. Mobil berjalan di jalan raya.', color: '#D6F2FF', sfx: 'car', group: 'darat' },
  { id: 'bus', name: 'Bus', category: 'transport', narration: 'Ini bus. Bus berjalan di jalan raya.', color: '#FFE8C7', sfx: 'bus', group: 'darat' },
  { id: 'motorcycle', name: 'Motor', category: 'transport', narration: 'Ini motor. Motor berjalan di jalan raya.', color: '#FFDCD6', sfx: 'motor', group: 'darat' },
  { id: 'bicycle', name: 'Sepeda', category: 'transport', narration: 'Ini sepeda. Sepeda dikayuh dengan kaki.', color: '#E2F4D9', sfx: 'bell', group: 'darat' },
  { id: 'train', name: 'Kereta Api', category: 'transport', narration: 'Ini kereta api. Kereta api berjalan di rel.', color: '#FFF3C4', sfx: 'train', group: 'darat' },
  { id: 'truck', name: 'Truk', category: 'transport', narration: 'Ini truk. Truk mengangkut barang.', color: '#E4E9F2', sfx: 'truck', group: 'darat' },
  { id: 'ambulance', name: 'Ambulans', category: 'transport', narration: 'Ini ambulans. Ambulans membawa orang sakit ke rumah sakit.', color: '#FFFFFF', sfx: 'siren', group: 'darat' },
  { id: 'plane', name: 'Pesawat', category: 'transport', narration: 'Ini pesawat. Pesawat terbang di langit.', color: '#E0F4FF', sfx: 'plane', group: 'udara' },
  { id: 'helicopter', name: 'Helikopter', category: 'transport', narration: 'Ini helikopter. Helikopter punya baling-baling.', color: '#FFE4B5', sfx: 'helicopter', group: 'udara' },
  { id: 'ship', name: 'Kapal', category: 'transport', narration: 'Ini kapal. Kapal berlayar di laut.', color: '#DCEFFF', sfx: 'horn', group: 'air' },
  { id: 'boat', name: 'Perahu', category: 'transport', narration: 'Ini perahu. Perahu berlayar di air.', color: '#E2F4E9', sfx: 'horn2', group: 'air' },
  { id: 'submarine', name: 'Kapal Selam', category: 'transport', narration: 'Ini kapal selam. Kapal selam menyelam di dalam laut.', color: '#E4E4F7', sfx: 'sonar', group: 'air' },
  { id: 'police', name: 'Mobil Polisi', category: 'transport', narration: 'Ini mobil polisi. Mobil polisi menjaga jalan raya.', color: '#DCE9F7', sfx: 'siren', group: 'darat' },
  { id: 'firetruck', name: 'Pemadam Kebakaran', category: 'transport', narration: 'Ini mobil pemadam kebakaran. Mobil ini memadamkan api.', color: '#FFDCD6', sfx: 'siren2', group: 'darat' },
  { id: 'bajaj', name: 'Bajaj', category: 'transport', narration: 'Ini bajaj. Bajaj berjalan di jalan raya.', color: '#FFE8C7', sfx: 'motor', group: 'darat' },
  { id: 'delman', name: 'Delman', category: 'transport', narration: 'Ini delman. Delman ditarik oleh kuda.', color: '#F7EAD2', sfx: 'bell', group: 'darat' },
  { id: 'tractor', name: 'Traktor', category: 'transport', narration: 'Ini traktor. Traktor bekerja di sawah.', color: '#E2F4D9', sfx: 'truck', group: 'darat' },
  { id: 'hotair', name: 'Balon Udara', category: 'transport', narration: 'Ini balon udara. Balon udara terbang tinggi di langit.', color: '#FFE0E8', sfx: 'soft', group: 'udara' },
  { id: 'rocket', name: 'Roket', category: 'transport', narration: 'Ini roket. Roket terbang ke luar angkasa.', color: '#E4E4F7', sfx: 'plane', group: 'udara' },
  { id: 'ferry', name: 'Kapal Feri', category: 'transport', narration: 'Ini kapal feri. Kapal feri mengangkut banyak penumpang.', color: '#DCEFFF', sfx: 'horn', group: 'air' },
  { id: 'jetski', name: 'Jetski', category: 'transport', narration: 'Ini jetski. Jetski melaju di atas air.', color: '#D6F2FF', sfx: 'motor', group: 'air' },
  { id: 'canoe', name: 'Sampan', category: 'transport', narration: 'Ini sampan. Sampan didayung dengan tangan.', color: '#E2F4E9', sfx: 'horn2', group: 'air' },
  { id: 'tanker', name: 'Kapal Tanker', category: 'transport', narration: 'Ini kapal tanker. Kapal tanker mengangkut minyak.', color: '#DCEFFF', sfx: 'horn', group: 'air' },
  { id: 'speedboat', name: 'Speedboat', category: 'transport', narration: 'Ini speedboat. Speedboat melaju cepat di air.', color: '#D6F2FF', sfx: 'motor', group: 'air' },
  { id: 'gondola', name: 'Gondola', category: 'transport', narration: 'Ini gondola. Gondola adalah perahu dari Italia.', color: '#F7EAD2', sfx: 'horn2', group: 'air' },
  { id: 'kayak', name: 'Kayak', category: 'transport', narration: 'Ini kayak. Kayak didayung dengan dayung ganda.', color: '#E2F4E9', sfx: 'horn2', group: 'air' },
  { id: 'cablecar', name: 'Kereta Gantung', category: 'transport', narration: 'Ini kereta gantung. Kereta gantung bergerak di atas tali.', color: '#FFE4B5', sfx: 'motor', group: 'udara' },
  { id: 'parachute', name: 'Parasut', category: 'transport', narration: 'Ini parasut. Parasut membantu melayang dari langit.', color: '#FFE0E8', sfx: 'soft', group: 'udara' },
  { id: 'glider', name: 'Pesawat Layang', category: 'transport', narration: 'Ini pesawat layang. Pesawat layang terbang tanpa mesin.', color: '#E0F4FF', sfx: 'plane', group: 'udara' },
  { id: 'fighterjet', name: 'Pesawat Jet', category: 'transport', narration: 'Ini pesawat jet. Pesawat jet terbang sangat cepat.', color: '#DCE3F0', sfx: 'jet', group: 'udara' },
  { id: 'spaceshuttle', name: 'Pesawat Ulang-alik', category: 'transport', narration: 'Ini pesawat ulang-alik. Pesawat ini terbang ke luar angkasa.', color: '#E4E4F7', sfx: 'rocket', group: 'udara' },
  { id: 'jakarta', name: 'Kereta Rel Listrik', category: 'transport', narration: 'Ini kereta rel listrik. KRL berjalan di kota besar.', color: '#FFF3C4', sfx: 'train', group: 'darat' },
  { id: 'angkot', name: 'Angkot', category: 'transport', narration: 'Ini angkot. Angkot mengantar penumpang di kota.', color: '#A8E6A3', sfx: 'car', group: 'darat' },
  { id: 'taxi', name: 'Taksi', category: 'transport', narration: 'Ini taksi. Taksi mengantar penumpang.', color: '#FFE8C7', sfx: 'car', group: 'darat' },
  { id: 'garbage', name: 'Truk Sampah', category: 'transport', narration: 'Ini truk sampah. Truk sampah membersihkan kota.', color: '#C9D9C0', sfx: 'truck', group: 'darat' },
  { id: 'cement', name: 'Truk Molen', category: 'transport', narration: 'Ini truk molen. Truk molen membawa semen.', color: '#E4E9F2', sfx: 'truck', group: 'darat' },
  { id: 'crane', name: 'Derek', category: 'transport', narration: 'Ini derek. Derek mengangkat barang berat.', color: '#FFD66B', sfx: 'truck', group: 'darat' },
  { id: 'bulldozer', name: 'Buldozer', category: 'transport', narration: 'Ini buldozer. Buldozer meratakan tanah.', color: '#FFD66B', sfx: 'truck', group: 'darat' },
  { id: 'excavator', name: 'Ekskavator', category: 'transport', narration: 'Ini ekskavator. Ekskavator menggali tanah.', color: '#FFF3C4', sfx: 'truck', group: 'darat' },
  { id: 'forklift', name: 'Forklift', category: 'transport', narration: 'Ini forklift. Forklift mengangkat barang di gudang.', color: '#FFE8C7', sfx: 'truck', group: 'darat' },
  { id: 'icecream', name: 'Truk Es Krim', category: 'transport', narration: 'Ini truk es krim. Truk es krim menjual es krim.', color: '#FFD9E5', sfx: 'bell', group: 'darat' },
  { id: 'towing', name: 'Truk Derek', category: 'transport', narration: 'Ini truk derek. Truk derek menolong mobil rusak.', color: '#DCE9F7', sfx: 'truck', group: 'darat' },
  { id: 'dump', name: 'Truk Pasir', category: 'transport', narration: 'Ini truk pasir. Truk pasir membawa pasir.', color: '#F2E4C8', sfx: 'truck', group: 'darat' },
]

export const BODY_PARTS: LearningItem[] = [
  { id: 'hair', name: 'Rambut', category: 'body', narration: 'Ini rambut.', color: '#F3E6FF' },
  { id: 'head', name: 'Kepala', category: 'body', narration: 'Ini kepala.', color: '#FFE4B5' },
  { id: 'eyes', name: 'Mata', category: 'body', narration: 'Mata membantu kita melihat.', color: '#D6F2FF' },
  { id: 'ears', name: 'Telinga', category: 'body', narration: 'Telinga membantu kita mendengar.', color: '#FFE0D1' },
  { id: 'nose', name: 'Hidung', category: 'body', narration: 'Hidung membantu kita mencium bau.', color: '#FFD6E7' },
  { id: 'mouth', name: 'Mulut', category: 'body', narration: 'Mulut membantu kita makan dan berbicara.', color: '#FFC9D6' },
  { id: 'teeth', name: 'Gigi', category: 'body', narration: 'Gigi membantu kita mengunyah.', color: '#FFFFFF' },
  { id: 'tongue', name: 'Lidah', category: 'body', narration: 'Lidah membantu kita mengecap rasa.', color: '#FFB5CC' },
  { id: 'neck', name: 'Leher', category: 'body', narration: 'Leher menghubungkan kepala dan badan.', color: '#FFE8C7' },
  { id: 'shoulders', name: 'Bahu', category: 'body', narration: 'Ini bahu.', color: '#C5B3FF' },
  { id: 'hands', name: 'Tangan', category: 'body', narration: 'Tangan membantu kita memegang.', color: '#A8E6A3' },
  { id: 'fingers', name: 'Jari', category: 'body', narration: 'Ini jari.', color: '#FFD66B' },
  { id: 'tummy', name: 'Perut', category: 'body', narration: 'Ini perut.', color: '#FFF3C4' },
  { id: 'knees', name: 'Lutut', category: 'body', narration: 'Ini lutut.', color: '#E4E9F2' },
  { id: 'legs', name: 'Kaki', category: 'body', narration: 'Kaki membantu kita berjalan.', color: '#D6F2FF' },
]

export const ORGANS: LearningItem[] = [
  { id: 'brain', name: 'Otak', category: 'organs', narration: 'Otak membantu kita berpikir.', color: '#FFD6E7' },
  { id: 'heart', name: 'Jantung', category: 'organs', narration: 'Jantung memompa darah.', color: '#FFC9D6' },
  { id: 'lungs', name: 'Paru-paru', category: 'organs', narration: 'Paru-paru membantu kita bernapas.', color: '#FFB5CC' },
  { id: 'stomach', name: 'Lambung', category: 'organs', narration: 'Lambung membantu mencerna makanan.', color: '#FFE0D1' },
  { id: 'intestines', name: 'Usus', category: 'organs', narration: 'Usus membantu menyerap nutrisi dari makanan.', color: '#FFE4B5' },
  { id: 'kidneys', name: 'Ginjal', category: 'organs', narration: 'Ginjal membantu menyaring darah.', color: '#C5B3FF' },
]

/* ---------------- Alphabet A-Z ---------------- */
const ALPHABET_WORDS: [string, string, string, string][] = [
  // huruf, kata Indonesia, kata Inggris, emoji
  ['A', 'Ayam', 'Apple', '🍎'], ['B', 'Bola', 'Ball', '⚽'], ['C', 'Cicak', 'Cat', '🐱'],
  ['D', 'Dadu', 'Drum', '🥁'], ['E', 'Es', 'Elephant', '🐘'], ['F', 'Fish', 'Fish', '🐟'],
  ['G', 'Gajah', 'Giraffe', '🦒'], ['H', 'Harimau', 'House', '🏠'], ['I', 'Ikan', 'Ice cream', '🍦'],
  ['J', 'Jamur', 'Jacket', '🧥'], ['K', 'Kucing', 'Kite', '🪁'], ['L', 'Lampu', 'Lion', '🦁'],
  ['M', 'Matahari', 'Monkey', '🐵'], ['N', 'Nanas', 'Nose', '👃'], ['O', 'Obat', 'Orange', '🍊'],
  ['P', 'Pisang', 'Penguin', '🐧'], ['Q', 'Quran', 'Queen', '👑'], ['R', 'Rumah', 'Rainbow', '🌈'],
  ['S', 'Sapi', 'Sun', '☀️'], ['T', 'Tiger', 'Tiger', '🐯'], ['U', 'Ular', 'Umbrella', '☂️'],
  ['V', 'Vas', 'Violin', '🎻'], ['W', 'Woof', 'Watermelon', '🍉'], ['X', 'Xilofon', 'X-ray', '🩻'],
  ['Y', 'Yoyo', 'Yoyo', '🪀'], ['Z', 'Zebra', 'Zebra', '🦓'],
]

export const ALPHABET: LearningItem[] = ALPHABET_WORDS.map(([letter, idWord, enWord, emoji], i) => ({
  id: `letter-${letter.toLowerCase()}`,
  name: letter,
  category: 'alphabet' as const,
  narration: `Huruf ${letter}. ${letter} seperti ${idWord}.`,
  color: PASTEL_LETTER[i % PASTEL_LETTER.length],
  sfx: 'ding',
  letter,
  word: idWord,
  emoji,
  enSay: `Letter ${letter}. ${letter} is for ${enWord}.`,
}))

/* ---------------- Angka 1-20 ---------------- */
const NUMBER_WORDS_ID = ['satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh',
  'sebelas', 'dua belas', 'tiga belas', 'empat belas', 'lima belas', 'enam belas', 'tujuh belas', 'delapan belas', 'sembilan belas', 'dua puluh']
const NUMBER_WORDS_EN = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
export const NUMBERS: LearningItem[] = Array.from({ length: 20 }, (_, i) => {
  const n = i + 1
  return {
    id: `number-${n}`,
    name: String(n),
    category: 'numbers' as const,
    narration: `Angka ${n}. ${NUMBER_WORDS_ID[i]}.`,
    color: NUMBER_COLORS[i % NUMBER_COLORS.length],
    sfx: n <= 5 ? 'ding' : 'pop',
    value: n,
    enSay: `Number ${n}. ${NUMBER_WORDS_EN[i]}.`,
  }
})

/* ---------------- Warna ---------------- */
export const COLORS: LearningItem[] = [
  { id: 'red', name: 'Merah', category: 'colors', narration: 'Ini warna merah. Merah seperti tomat dan apel.', color: '#F0524D', sfx: 'ding', enSay: 'This is red. Red like a tomato and an apple.' },
  { id: 'blue', name: 'Biru', category: 'colors', narration: 'Ini warna biru. Biru seperti langit dan laut.', color: '#6CCBFF', sfx: 'ding', enSay: 'This is blue. Blue like the sky and the sea.' },
  { id: 'yellow', name: 'Kuning', category: 'colors', narration: 'Ini warna kuning. Kuning seperti matahari dan pisang.', color: '#FFD66B', sfx: 'ding', enSay: 'This is yellow. Yellow like the sun and a banana.' },
  { id: 'green', name: 'Hijau', category: 'colors', narration: 'Ini warna hijau. Hijau seperti rumput dan daun.', color: '#7BC96F', sfx: 'ding', enSay: 'This is green. Green like grass and leaves.' },
  { id: 'orange', name: 'Oranye', category: 'colors', narration: 'Ini warna oranye. Oranye seperti jeruk dan wortel.', color: '#FF9A3D', sfx: 'ding', enSay: 'This is orange. Orange like an orange fruit and a carrot.' },
  { id: 'purple', name: 'Ungu', category: 'colors', narration: 'Ini warna ungu. Ungu seperti anggur dan terong.', color: '#A97BD8', sfx: 'ding', enSay: 'This is purple. Purple like grapes and eggplant.' },
  { id: 'pink', name: 'Merah Muda', category: 'colors', narration: 'Ini warna merah muda. Merah muda seperti bunga dan permen.', color: '#FFB5CC', sfx: 'ding', enSay: 'This is pink. Pink like flowers and candy.' },
  { id: 'brown', name: 'Cokelat', category: 'colors', narration: 'Ini warna cokelat. Cokelat seperti cokelat batang dan tanah.', color: '#A9713D', sfx: 'ding', enSay: 'This is brown. Brown like chocolate and soil.' },
  { id: 'black', name: 'Hitam', category: 'colors', narration: 'Ini warna hitam. Hitam seperti malam dan kelelawar.', color: '#4A4A5A', sfx: 'ding', enSay: 'This is black. Black like the night and a bat.' },
  { id: 'white', name: 'Putih', category: 'colors', narration: 'Ini warna putih. Putih seperti awan dan susu.', color: '#F7F7FA', sfx: 'ding', enSay: 'This is white. White like clouds and milk.' },
  { id: 'gray', name: 'Abu-abu', category: 'colors', narration: 'Ini warna abu-abu. Abu-abu seperti gajah dan batu.', color: '#B8B8C4', sfx: 'ding', enSay: 'This is gray. Gray like an elephant and a stone.' },
  { id: 'gold', name: 'Emas', category: 'colors', narration: 'Ini warna emas. Emas seperti bintang dan mahkota.', color: '#E8C46B', sfx: 'ding', enSay: 'This is gold. Gold like stars and a crown.' },
]

/* ---------------- Barang (objects) ---------------- */
export const OBJECTS: LearningItem[] = [
  { id: 'book', name: 'Buku', category: 'objects', narration: 'Ini buku. Buku untuk membaca.', color: '#FFE4B5', sfx: 'soft', enSay: 'This is a book. We read books.' },
  { id: 'pencil', name: 'Pensil', category: 'objects', narration: 'Ini pensil. Pensil untuk menulis.', color: '#FFF3C4', sfx: 'soft', enSay: 'This is a pencil. We write with a pencil.' },
  { id: 'ruler', name: 'Penggaris', category: 'objects', narration: 'Ini penggaris. Penggaris untuk mengukur.', color: '#D6F2FF', sfx: 'soft', enSay: 'This is a ruler. We measure with a ruler.' },
  { id: 'scissors', name: 'Gunting', category: 'objects', narration: 'Ini gunting. Gunting untuk memotong kertas.', color: '#FFDCD6', sfx: 'snip', enSay: 'These are scissors. We cut paper with scissors.' },
  { id: 'glue', name: 'Lem', category: 'objects', narration: 'Ini lem. Lem untuk menempel.', color: '#FFF8E7', sfx: 'soft', enSay: 'This is glue. We stick things with glue.' },
  { id: 'backpack', name: 'Tas', category: 'objects', narration: 'Ini tas. Tas untuk membawa buku ke sekolah.', color: '#FFE0D1', sfx: 'soft', enSay: 'This is a backpack. We carry books to school in it.' },
  { id: 'shoes', name: 'Sepatu', category: 'objects', narration: 'Ini sepatu. Sepatu dipakai di kaki.', color: '#E4E9F2', sfx: 'soft', enSay: 'These are shoes. We wear them on our feet.' },
  { id: 'hat', name: 'Topi', category: 'objects', narration: 'Ini topi. Topi dipakai di kepala.', color: '#FFE8C7', sfx: 'soft', enSay: 'This is a hat. We wear it on our head.' },
  { id: 'umbrella', name: 'Payung', category: 'objects', narration: 'Ini payung. Payung melindungi dari hujan.', color: '#C5B3FF', sfx: 'rain', enSay: 'This is an umbrella. It protects us from rain.' },
  { id: 'clock', name: 'Jam', category: 'objects', narration: 'Ini jam. Jam menunjukkan waktu.', color: '#FFF3C4', sfx: 'tick', enSay: 'This is a clock. It tells us the time.' },
  { id: 'key', name: 'Kunci', category: 'objects', narration: 'Ini kunci. Kunci untuk membuka pintu.', color: '#E8C46B', sfx: 'jingle', enSay: 'This is a key. We open doors with a key.' },
  { id: 'spoon', name: 'Sendok', category: 'objects', narration: 'Ini sendok. Sendok untuk makan.', color: '#E4E9F2', sfx: 'clink', enSay: 'This is a spoon. We eat with a spoon.' },
  { id: 'fork', name: 'Garpu', category: 'objects', narration: 'Ini garpu. Garpu untuk makan.', color: '#E4E9F2', sfx: 'clink', enSay: 'This is a fork. We eat with a fork.' },
  { id: 'plate', name: 'Piring', category: 'objects', narration: 'Ini piring. Piring untuk menaruh makanan.', color: '#F7F7FA', sfx: 'clink', enSay: 'This is a plate. Food is served on a plate.' },
  { id: 'cup', name: 'Cangkir', category: 'objects', narration: 'Ini cangkir. Cangkir untuk minum.', color: '#FFDCD6', sfx: 'clink', enSay: 'This is a cup. We drink from a cup.' },
  { id: 'lamp', name: 'Lampu', category: 'objects', narration: 'Ini lampu. Lampu menerangi ruangan.', color: '#FFF8D9', sfx: 'ding', enSay: 'This is a lamp. It lights up the room.' },
  { id: 'phone', name: 'Telepon', category: 'objects', narration: 'Ini telepon. Telepon untuk menelepon.', color: '#D6F2FF', sfx: 'ring', enSay: 'This is a phone. We call people with it.' },
  { id: 'tv', name: 'Televisi', category: 'objects', narration: 'Ini televisi. Televisi untuk menonton.', color: '#E4E4F7', sfx: 'soft', enSay: 'This is a television. We watch shows on it.' },
  { id: 'computer', name: 'Komputer', category: 'objects', narration: 'Ini komputer. Komputer untuk bekerja dan belajar.', color: '#DCEFFF', sfx: 'soft', enSay: 'This is a computer. We work and learn with it.' },
  { id: 'ball', name: 'Bola', category: 'objects', narration: 'Ini bola. Bola untuk bermain.', color: '#FFDCD6', sfx: 'bounce', enSay: 'This is a ball. We play with a ball.' },
  { id: 'guitar', name: 'Gitar', category: 'objects', narration: 'Ini gitar. Gitar dipetar untuk bermusik.', color: '#F2C49B', sfx: 'strum', enSay: 'This is a guitar. We strum it to make music.' },
  { id: 'drum', name: 'Drum', category: 'objects', narration: 'Ini drum. Drum dipukul untuk bermusik.', color: '#FFE0D1', sfx: 'drum', enSay: 'This is a drum. We beat it to make music.' },
  { id: 'piano', name: 'Piano', category: 'objects', narration: 'Ini piano. Piano dipain untuk bermusik.', color: '#E4E4F7', sfx: 'piano', enSay: 'This is a piano. We play it to make music.' },
  { id: 'balloon', name: 'Balon', category: 'objects', narration: 'Ini balon. Balon terbang karena diisi angin.', color: '#FFD6E7', sfx: 'pop', enSay: 'This is a balloon. It flies when filled with air.' },
  { id: 'kite', name: 'Layang-layang', category: 'objects', narration: 'Ini layang-layang. Layang-layang terbang di angin.', color: '#A8E6A3', sfx: 'soft', enSay: 'This is a kite. It flies in the wind.' },
  { id: 'teddy', name: 'Boneka Beruang', category: 'objects', narration: 'Ini boneka beruang. Boneka untuk dipeluk.', color: '#E8C46B', sfx: 'soft', enSay: 'This is a teddy bear. We hug it when we sleep.' },
  { id: 'blocks', name: 'Balok', category: 'objects', narration: 'Ini balok. Balok untuk menyusun bangunan.', color: '#FFE4B5', sfx: 'clack', enSay: 'These are blocks. We stack them to build.' },
  { id: 'crayon', name: 'Krayon', category: 'objects', narration: 'Ini krayon. Krayon untuk mewarnai.', color: '#FFB5CC', sfx: 'soft', enSay: 'These are crayons. We color with crayons.' },
  { id: 'paintbrush', name: 'Kuas', category: 'objects', narration: 'Ini kuas. Kuas untuk melukis.', color: '#C5B3FF', sfx: 'soft', enSay: 'This is a paintbrush. We paint with it.' },
  { id: 'paper', name: 'Kertas', category: 'objects', narration: 'Ini kertas. Kertas untuk menggambar.', color: '#FFFFFF', sfx: 'soft', enSay: 'This is paper. We draw on paper.' },
]


/* ---------------- Musim (seasons) ---------------- */
export const SEASONS: LearningItem[] = [
  { id: 'hujan', name: 'Musim Hujan', category: 'seasons', narration: 'Ini musim hujan. Musim hujan turun air hujan. Bawa payung, ya!', color: '#B8D8E8', sfx: 'rain', enSay: 'This is the rainy season. It rains a lot. Bring an umbrella!' },
  { id: 'kemarau', name: 'Musim Kemarau', category: 'seasons', narration: 'Ini musim kemarau. Musim kemarau panas dan jarang hujan.', color: '#FFE4B5', sfx: 'sun', enSay: 'This is the dry season. It is hot and rarely rains.' },
  { id: 'semi', name: 'Musim Semi', category: 'seasons', narration: 'Ini musim semi. Bunga-bunga bermekaran.', color: '#FFD6E7', sfx: 'chirp', enSay: 'This is spring. Flowers bloom everywhere.' },
  { id: 'panas', name: 'Musim Panas', category: 'seasons', narration: 'Ini musim panas. Matahari bersinar terang.', color: '#FFF3C4', sfx: 'sun', enSay: 'This is summer. The sun shines brightly.' },
  { id: 'gugur', name: 'Musim Gugur', category: 'seasons', narration: 'Ini musim gugur. Daun berwarna kuning dan jatuh.', color: '#FFE0C2', sfx: 'wind', enSay: 'This is autumn. Leaves turn yellow and fall.' },
  { id: 'dingin', name: 'Musim Dingin', category: 'seasons', narration: 'Ini musim dingin. Udara dingin dan bersalju.', color: '#E0EEFF', sfx: 'wind', enSay: 'This is winter. It is cold and snowy.' },
  { id: 'banjir', name: 'Musim Banjir', category: 'seasons', narration: 'Ini musim banjir. Air meluap di jalan. Hati-hati, ya!', color: '#C9E0E8', sfx: 'rain', enSay: 'This is the flood season. Water overflows. Be careful!' },
  { id: 'angin', name: 'Musim Angin', category: 'seasons', narration: 'Ini musim angin. Angin bertiup kencang.', color: '#D9F2E4', sfx: 'wind', enSay: 'This is the windy season. The wind blows strongly.' },
]

/* ---------------- Negara-negara ---------------- */
const COUNTRY_LIST: [string, string, string][] = [
  // id, nama Indonesia, nama Inggris
  ['indonesia', 'Indonesia', 'Indonesia'], ['malaysia', 'Malaysia', 'Malaysia'], ['singapura', 'Singapura', 'Singapore'],
  ['brunei', 'Brunei', 'Brunei'], ['filipina', 'Filipina', 'Philippines'], ['thailand', 'Thailand', 'Thailand'],
  ['vietnam', 'Vietnam', 'Vietnam'], ['myanmar', 'Myanmar', 'Myanmar'], ['kamboja', 'Kamboja', 'Cambodia'],
  ['laos', 'Laos', 'Laos'], ['timor-leste', 'Timor Leste', 'Timor-Leste'],
  ['india', 'India', 'India'], ['pakistan', 'Pakistan', 'Pakistan'], ['bangladesh', 'Bangladesh', 'Bangladesh'],
  ['china', 'Tiongkok', 'China'], ['jepang', 'Jepang', 'Japan'], ['korsel', 'Korea Selatan', 'South Korea'],
  ['mongolia', 'Mongolia', 'Mongolia'], ['taiwan', 'Taiwan', 'Taiwan'], ['nepal', 'Nepal', 'Nepal'],
  ['arabsaudi', 'Arab Saudi', 'Saudi Arabia'], ['turki', 'Turki', 'Turkey'], ['iran', 'Iran', 'Iran'],
  ['iraq', 'Irak', 'Iraq'], ['israel', 'Israel', 'Israel'], ['uea', 'Uni Emirat Arab', 'United Arab Emirates'],
  ['qatar', 'Qatar', 'Qatar'], ['yordania', 'Yordania', 'Jordan'], ['lebanon', 'Lebanon', 'Lebanon'],
  ['suriah', 'Suriah', 'Syria'], ['yaman', 'Yaman', 'Yemen'], ['oman', 'Oman', 'Oman'], ['kuwait', 'Kuwait', 'Kuwait'],
  ['rusia', 'Rusia', 'Russia'], ['kazakhstan', 'Kazakhstan', 'Kazakhstan'], ['uzbekistan', 'Uzbekistan', 'Uzbekistan'],
  ['inggris', 'Inggris', 'United Kingdom'], ['perancis', 'Perancis', 'France'], ['jerman', 'Jerman', 'Germany'],
  ['belanda', 'Belanda', 'Netherlands'], ['spanyol', 'Spanyol', 'Spain'], ['italia', 'Italia', 'Italy'],
  ['portugal', 'Portugal', 'Portugal'], ['yunani', 'Yunani', 'Greece'], ['swiss', 'Swiss', 'Switzerland'],
  ['austria', 'Austria', 'Austria'], ['swedia', 'Swedia', 'Sweden'], ['norwegia', 'Norwegia', 'Norway'],
  ['denmark', 'Denmark', 'Denmark'], ['finlandia', 'Finlandia', 'Finland'], ['irlandia', 'Irlandia', 'Ireland'],
  ['polandia', 'Polandia', 'Poland'], ['ukraina', 'Ukraina', 'Ukraine'], ['belgia', 'Belgia', 'Belgium'],
  ['hungaria', 'Hungaria', 'Hungary'], ['roma', 'Rumania', 'Romania'], ['bulgaria', 'Bulgaria', 'Bulgaria'],
  ['ceska', 'Ceko', 'Czechia'], ['slowakia', 'Slowakia', 'Slovakia'], ['kroatia', 'Kroatia', 'Croatia'],
  ['serbia', 'Serbia', 'Serbia'], ['albania', 'Albania', 'Albania'], ['lithuania', 'Lituania', 'Latvia'],
  ['estonia', 'Estonia', 'Estonia'], ['islandia', 'Islandia', 'Iceland'],
  ['mesir', 'Mesir', 'Egypt'], ['maroko', 'Maroko', 'Morocco'], ['aljazair', 'Aljazair', 'Algeria'],
  ['tunisia', 'Tunisia', 'Tunisia'], ['libia', 'Libia', 'Libya'], ['sudan', 'Sudan', 'Sudan'],
  ['ethiopia', 'Etiopia', 'Ethiopia'], ['kenya', 'Kenya', 'Kenya'], ['tanzania', 'Tanzania', 'Tanzania'],
  ['uganda', 'Uganda', 'Uganda'], ['nigeria', 'Nigeria', 'Nigeria'], ['ghana', 'Ghana', 'Ghana'],
  ['senegal', 'Senegal', 'Senegal'], ['afrikaselatan', 'Afrika Selatan', 'South Africa'],
  ['madagaskar', 'Madagaskar', 'Madagascar'], ['namibia', 'Namibia', 'Namibia'],
  ['kanada', 'Kanada', 'Canada'], ['as', 'Amerika Serikat', 'United States'], ['meksiko', 'Meksiko', 'Mexico'],
  ['kuba', 'Kuba', 'Cuba'], ['jamaika', 'Jamaika', 'Jamaica'], ['haiti', 'Haiti', 'Haiti'],
  ['guatemala', 'Guatemala', 'Guatemala'], ['panama', 'Panama', 'Panama'], ['costarika', 'Kosta Rika', 'Costa Rica'],
  ['brazil', 'Brasil', 'Brazil'], ['argentina', 'Argentina', 'Argentina'], ['chili', 'Chili', 'Chile'],
  ['peru', 'Peru', 'Peru'], ['kolombia', 'Kolombia', 'Colombia'], ['venezuela', 'Venezuela', 'Venezuela'],
  ['bolivia', 'Bolivia', 'Bolivia'], ['ekuador', 'Ekuador', 'Ecuador'], ['paraguay', 'Paraguay', 'Paraguay'],
  ['uruguay', 'Uruguay', 'Uruguay'], ['guyana', 'Guyana', 'Guyana'],
  ['australia', 'Australia', 'Australia'], ['selandia', 'Selandia Baru', 'New Zealand'],
  ['papua', 'Papua Nugini', 'Papua New Guinea'], ['fiji', 'Fiji', 'Fiji'],
]

export const COUNTRIES: LearningItem[] = COUNTRY_LIST.map(([id, name, en]) => ({
  id,
  name,
  category: 'countries' as const,
  narration: `Ini negara ${name}.`,
  color: PASTEL_LETTER[(name.charCodeAt(0) + name.length) % PASTEL_LETTER.length],
  sfx: 'ding',
  enSay: `This is ${en}.`,
}))

export const ALL_ITEMS: Record<CategoryId, LearningItem[]> = {
  animals: ANIMALS,
  vegetables: VEGETABLES,
  transport: TRANSPORT,
  body: BODY_PARTS,
  organs: ORGANS,
  alphabet: ALPHABET,
  numbers: NUMBERS,
  colors: COLORS,
  objects: OBJECTS,
  seasons: SEASONS,
  countries: COUNTRIES,
}

export const TRANSPORT_GROUPS: { id: string; title: string; icon: string }[] = [
  { id: 'darat', title: 'Transportasi Darat', icon: '🚗' },
  { id: 'udara', title: 'Transportasi Udara', icon: '✈️' },
  { id: 'air', title: 'Transportasi Air', icon: '🚢' },
]

/* Habitat hewan: darat, air, atau keduanya (darat & air) */
export const ANIMAL_GROUPS: { id: string; title: string; titleEn: string; icon: string }[] = [
  { id: 'darat', title: 'Hewan Darat', titleEn: 'Land Animals', icon: '🐘' },
  { id: 'air', title: 'Hewan Air', titleEn: 'Water Animals', icon: '🐟' },
  { id: 'darat-air', title: 'Hewan Darat & Air', titleEn: 'Land & Water Animals', icon: '🐸' },
]

const ANIMAL_HABITAT: Record<string, 'darat' | 'air' | 'darat-air'> = {
  // darat
  cat: 'darat', dog: 'darat', cow: 'darat', chicken: 'darat', duck: 'darat-air', goat: 'darat',
  horse: 'darat', bird: 'darat', elephant: 'darat', lion: 'darat', tiger: 'darat', monkey: 'darat',
  rabbit: 'darat', giraffe: 'darat', zebra: 'darat', panda: 'darat', butterfly: 'darat', bee: 'darat',
  sheep: 'darat', pig: 'darat', duck2: 'darat-air', rooster: 'darat', mouse: 'darat', squirrel: 'darat',
  deer: 'darat', camel: 'darat', donkey: 'darat', bear: 'darat', wolf: 'darat', fox: 'darat',
  rhino: 'darat', buffalo: 'darat-air', ostrich: 'darat', eagle: 'darat', owl: 'darat', parrot: 'darat',
  peacock: 'darat', bat: 'darat', snail: 'darat-air', ant: 'darat', spider: 'darat', mosquito: 'darat',
  dragonfly: 'darat', grasshopper: 'darat', beetle: 'darat', hamster: 'darat', ferret: 'darat',
  hedgehog: 'darat', raccoon: 'darat', sloth: 'darat', koala: 'darat', kangaroo: 'darat',
  chimpanzee: 'darat', gorilla: 'darat', orangutan: 'darat', hyena: 'darat', cheetah: 'darat',
  leopard: 'darat', panther: 'darat', bison: 'darat', yak: 'darat', llama: 'darat', alpaca: 'darat',
  goose: 'darat-air', peacock2: 'darat', flamingo: 'darat-air', stork: 'darat-air',
  heron: 'darat-air', swan: 'darat-air', dove: 'darat', sparrow: 'darat', woodpecker: 'darat',
  chameleon: 'darat', iguana: 'darat',
  // air
  fish: 'air', shark: 'air', octopus: 'air', crab: 'air', shrimp: 'air', squid: 'air',
  jellyfish: 'air', starfish: 'air', whale: 'air', dolphin: 'air', seal: 'darat-air',
  // darat & air (amfibi / hidup di keduanya)
  frog: 'darat-air', frog2: 'darat-air', toad: 'darat-air', salamander: 'darat-air',
  newt: 'darat-air', turtle: 'darat-air', crocodile: 'darat-air', snake: 'darat-air',
  lizard: 'darat', penguin: 'darat-air', hippo: 'darat-air', gecko: 'darat', cobra: 'darat',
  alligator: 'darat-air',
}

export function animalGroup(it: LearningItem): 'darat' | 'air' | 'darat-air' {
  return ANIMAL_HABITAT[it.id] ?? 'darat'
}

export const STICKERS = [
  'bear', 'star', 'flower', 'rainbow', 'butterfly', 'balloon',
  'cat', 'car', 'apple', 'sun', 'fish', 'rocket',
]
