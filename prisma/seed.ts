import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
async function main() {
  await prisma.breed.createMany({
    data: [
      {
        name: 'Akita',
        species: 'DOG',
      },
      {
        name: 'Alaskan Malamute',
        species: 'DOG',
      },
      {
        name: 'Australian Cattle Dog',
        species: 'DOG',
      },
      {
        name: 'Australian Kelpie',
        species: 'DOG',
      },
      {
        name: 'Australian Shepherd',
        species: 'DOG',
      },
      {
        name: 'Beagle',
        species: 'DOG',
      },
      {
        name: 'Bearded Collie',
        species: 'DOG',
      },
      {
        name: 'Bernese Mountain Dog',
        species: 'DOG',
      },
      {
        name: 'Border Collie',
        species: 'DOG',
      },
      {
        name: 'Bouvier des Flandres',
        species: 'DOG',
      },
      {
        name: 'Boxer',
        species: 'DOG',
      },
      {
        name: 'Bulldog Francês',
        species: 'DOG',
      },
      {
        name: 'Chihuahua',
        species: 'DOG',
      },
      {
        name: 'Chow Chow',
        species: 'DOG',
      },
      {
        name: 'Cocker Spaniel Inglês',
        species: 'DOG',
      },
      {
        name: 'Collie Pelo Curto',
        species: 'DOG',
      },
      {
        name: 'Collie Pelo Longo',
        species: 'DOG',
      },
      {
        name: 'Cão Lobo Tchecoslovaco',
        species: 'DOG',
      },
      {
        name: 'Dachshund (Teckel)',
        species: 'DOG',
      },
      {
        name: 'Doberman',
        species: 'DOG',
      },
      {
        name: 'Dálmata',
        species: 'DOG',
      },
      {
        name: 'Golden Retriever',
        species: 'DOG',
      },
      {
        name: 'Great Dane (Dogue Alemão)',
        species: 'DOG',
      },
      {
        name: 'Komondor',
        species: 'DOG',
      },
      {
        name: 'Kuvasz',
        species: 'DOG',
      },
      {
        name: 'Labrador Retriever',
        species: 'DOG',
      },
      {
        name: 'Lhasa Apso',
        species: 'DOG',
      },
      {
        name: 'Mudi',
        species: 'DOG',
      },
      {
        name: 'Newfoundland',
        species: 'DOG',
      },
      {
        name: 'Old English Sheepdog',
        species: 'DOG',
      },
      {
        name: 'Pastor Alemão',
        species: 'DOG',
      },
      {
        name: 'Pastor Americano Miniatura',
        species: 'DOG',
      },
      {
        name: 'Pastor Belga',
        species: 'DOG',
      },
      {
        name: 'Pastor Branco Suíço',
        species: 'DOG',
      },
      {
        name: 'Pastor Holandês',
        species: 'DOG',
      },
      {
        name: 'Pastor Maremano Abruzês',
        species: 'DOG',
      },
      {
        name: 'Pastor Polonês da Planície',
        species: 'DOG',
      },
      {
        name: 'Pastor Polonês de Tatra',
        species: 'DOG',
      },
      {
        name: 'Pastor de Beauce',
        species: 'DOG',
      },
      {
        name: 'Pastor de Brie',
        species: 'DOG',
      },
      {
        name: 'Pastor de Shetland',
        species: 'DOG',
      },
      {
        name: 'Pastor dos Pireneus de Pelo Longo',
        species: 'DOG',
      },
      {
        name: 'Pastor dos Pirineus Pelo Curto',
        species: 'DOG',
      },
      {
        name: 'Pinscher Miniatura',
        species: 'DOG',
      },
      {
        name: 'Poodle',
        species: 'DOG',
      },
      {
        name: 'Pug',
        species: 'DOG',
      },
      {
        name: 'Puli',
        species: 'DOG',
      },
      {
        name: 'Pumi',
        species: 'DOG',
      },
      {
        name: 'Rottweiler',
        species: 'DOG',
      },
      {
        name: 'SRD (Vira-lata)',
        species: 'DOG',
      },
      {
        name: 'Saint Bernard',
        species: 'DOG',
      },
      {
        name: 'Samoyed',
        species: 'DOG',
      },
      {
        name: 'Schipperke',
        species: 'DOG',
      },
      {
        name: 'Schnauzer',
        species: 'DOG',
      },
      {
        name: 'Shiba Inu',
        species: 'DOG',
      },
      {
        name: 'Shih Tzu',
        species: 'DOG',
      },
      {
        name: 'Siberian Husky',
        species: 'DOG',
      },
      {
        name: 'Spitz Alemão (Lulu da Pomerânia)',
        species: 'DOG',
      },
      {
        name: 'Welsh Corgi Cardigan',
        species: 'DOG',
      },
      {
        name: 'Welsh Corgi Pembroke',
        species: 'DOG',
      },
      {
        name: 'Yorkshire Terrier',
        species: 'DOG',
      },
      {
        name: 'Abyssinian (Abissínio)',
        species: 'CAT',
      },
      {
        name: 'American Bobtail',
        species: 'CAT',
      },
      {
        name: 'American Curl',
        species: 'CAT',
      },
      {
        name: 'American Shorthair',
        species: 'CAT',
      },
      {
        name: 'American Wirehair',
        species: 'CAT',
      },
      {
        name: 'Australian Mist',
        species: 'CAT',
      },
      {
        name: 'Balinese',
        species: 'CAT',
      },
      {
        name: 'Bengal (Gato de Bengala)',
        species: 'CAT',
      },
      {
        name: 'Birman (Sagrado da Birmânia)',
        species: 'CAT',
      },
      {
        name: 'Bombay',
        species: 'CAT',
      },
      {
        name: 'Brazilian Shorthair (Pelo Curto Brasileiro)',
        species: 'CAT',
      },
      {
        name: 'British Longhair',
        species: 'CAT',
      },
      {
        name: 'British Shorthair (Inglês de Pelo Curto)',
        species: 'CAT',
      },
      {
        name: 'Burmese (Burmês)',
        species: 'CAT',
      },
      {
        name: 'Burmilla',
        species: 'CAT',
      },
      {
        name: 'Chartreux',
        species: 'CAT',
      },
      {
        name: 'Chausie',
        species: 'CAT',
      },
      {
        name: 'Cornish Rex',
        species: 'CAT',
      },
      {
        name: 'Cymric',
        species: 'CAT',
      },
      {
        name: 'Devon Rex',
        species: 'CAT',
      },
      {
        name: 'Donskoy',
        species: 'CAT',
      },
      {
        name: 'Egyptian Mau (Mau Egípcio)',
        species: 'CAT',
      },
      {
        name: 'Exotic Shorthair (Exótico)',
        species: 'CAT',
      },
      {
        name: 'Havana Brown',
        species: 'CAT',
      },
      {
        name: 'Highlander',
        species: 'CAT',
      },
      {
        name: 'Himalayan (Himalaio)',
        species: 'CAT',
      },
      {
        name: 'Japanese Bobtail',
        species: 'CAT',
      },
      {
        name: 'Khaomanee',
        species: 'CAT',
      },
      {
        name: 'Korat',
        species: 'CAT',
      },
      {
        name: 'Kurilian Bobtail',
        species: 'CAT',
      },
      {
        name: 'LaPerm',
        species: 'CAT',
      },
      {
        name: 'Lykoi',
        species: 'CAT',
      },
      {
        name: 'Maine Coon',
        species: 'CAT',
      },
      {
        name: 'Manx',
        species: 'CAT',
      },
      {
        name: 'Minuet',
        species: 'CAT',
      },
      {
        name: 'Munchkin',
        species: 'CAT',
      },
      {
        name: 'Nebelung',
        species: 'CAT',
      },
      {
        name: 'Norwegian Forest (Bosque da Noruega)',
        species: 'CAT',
      },
      {
        name: 'Ocicat',
        species: 'CAT',
      },
      {
        name: 'Oriental Longhair',
        species: 'CAT',
      },
      {
        name: 'Oriental Shorthair',
        species: 'CAT',
      },
      {
        name: 'Persian (Persa)',
        species: 'CAT',
      },
      {
        name: 'Peterbald',
        species: 'CAT',
      },
      {
        name: 'Pixiebob',
        species: 'CAT',
      },
      {
        name: 'Ragdoll',
        species: 'CAT',
      },
      {
        name: 'Russian Blue (Azul Russo)',
        species: 'CAT',
      },
      {
        name: 'SRD (Vira-lata)',
        species: 'CAT',
      },
      {
        name: 'Savannah',
        species: 'CAT',
      },
      {
        name: 'Scottish Fold',
        species: 'CAT',
      },
      {
        name: 'Scottish Straight',
        species: 'CAT',
      },
      {
        name: 'Selkirk Rex',
        species: 'CAT',
      },
      {
        name: 'Siamese (Siamês)',
        species: 'CAT',
      },
      {
        name: 'Siberian (Siberiano)',
        species: 'CAT',
      },
      {
        name: 'Singapura',
        species: 'CAT',
      },
      {
        name: 'Snowshoe',
        species: 'CAT',
      },
      {
        name: 'Somali',
        species: 'CAT',
      },
      {
        name: 'Sphynx',
        species: 'CAT',
      },
      {
        name: 'Tonkinese',
        species: 'CAT',
      },
      {
        name: 'Turkish Angora (Angorá Turco)',
        species: 'CAT',
      },
      {
        name: 'Turkish Van',
        species: 'CAT',
      },
    ],
    skipDuplicates: true,
  });
}

main();
