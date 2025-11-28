import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const movies = [
  {
    "id": 1,
    "nome": "A Origem",
    "genero": "Ficção Científica",
    "ano": 2010,
    "nota": 4.8,
    "poster_url": "http://www.impawards.com/2010/posters/inception.jpg"  
  },
  {
    "id": 2,
    "nome": "Matrix",
    "genero": "Ficção Científica",
    "ano": 1999,
    "nota": 4.7,
    "poster_url": "http://www.impawards.com/1999/posters/matrix_ver1_xlg.jpg"
  },
  {
    "id": 3,
    "nome": "Blade Runner 2049",
    "genero": "Ficção Científica",
    "ano": 2017,
    "nota": 4.3,
    "poster_url": "http://www.impawards.com/2017/posters/blade_runner_twenty_forty_nine.jpg"
  },
  {
    "id": 4,
    "nome": "Interestelar",
    "genero": "Ficção Científica",
    "ano": 2014,
    "nota": 4.6,
    "poster_url": "http://www.impawards.com/2014/posters/interstellar_ver2.jpg"
  },
  {
    "id": 5,
    "nome": "A Chegada",
    "genero": "Ficção Científica",
    "ano": 2016,
    "nota": 4.2,
    "poster_url": "http://www.impawards.com/2016/posters/arrival_ver3.jpg"
  },
  {
    "id": 6,
    "nome": "Ex Machina: Instinto Artificial",
    "genero": "Ficção Científica",
    "ano": 2015,
    "nota": 4.1,
    "poster_url": "http://www.impawards.com/2015/posters/ex_machina.jpg"
  },
  {
    "id": 7,
    "nome": "O Poderoso Chefão",
    "genero": "Drama",
    "ano": 1972,
    "nota": 5.0,
    "poster_url": "http://www.impawards.com/1972/posters/godfather_ver1.jpg"
  },
  {
    "id": 8,
    "nome": "A Lista de Schindler",
    "genero": "Drama",
    "ano": 1993,
    "nota": 4.9,
    "poster_url": "http://www.impawards.com/1993/posters/schindlers_list_ver2.jpg"
  },
  {
    "id": 9,
    "nome": "Forrest Gump: O Contador de Histórias",
    "genero": "Drama",
    "ano": 1994,
    "nota": 4.5,
    "poster_url": "http://www.impawards.com/1994/posters/forrest_gump.jpg"
  },
  {
    "id": 10,
    "nome": "Um Sonho de Liberdade",
    "genero": "Drama",
    "ano": 1994,
    "nota": 4.9,
    "poster_url": "http://www.impawards.com/1994/posters/shawshank_redemption_ver2.jpg"
  },
  {
    "id": 11,
    "nome": "Clube da Luta",
    "genero": "Drama",
    "ano": 1999,
    "nota": 4.4,
    "poster_url": "http://www.impawards.com/1999/posters/fight_club_ver4.jpg"
  },
  {
    "id": 12,
    "nome": "Parasita",
    "genero": "Drama",
    "ano": 2019,
    "nota": 4.8,
    "poster_url": "http://www.impawards.com/intl/south_korea/2019/posters/parasite.jpg"
  },
  {
    "id": 13,
    "nome": "Batman: O Cavaleiro das Trevas",
    "genero": "Ação",
    "ano": 2008,
    "nota": 4.9,
    "poster_url": "http://www.impawards.com/2008/posters/dark_knight_ver2.jpg"
  },
  {
    "id": 14,
    "nome": "Mad Max: Estrada da Fúria",
    "genero": "Ação",
    "ano": 2015,
    "nota": 4.5,
    "poster_url": "http://www.impawards.com/intl/australia/2015/posters/mad_max_fury_road.jpg"
  },
  {
    "id": 15,
    "nome": "John Wick: De Volta ao Jogo",
    "genero": "Ação",
    "ano": 2014,
    "nota": 4.1,
    "poster_url": "http://www.impawards.com/2014/posters/john_wick.jpg"
  },
  {
    "id": 16,
    "nome": "Duro de Matar",
    "genero": "Ação",
    "ano": 1988,
    "nota": 4.3,
    "poster_url": "http://www.impawards.com/1988/posters/die_hard.jpg"
  },
  {
    "id": 17,
    "nome": "Gladiador",
    "genero": "Ação",
    "ano": 2000,
    "nota": 4.4,
    "poster_url": "http://www.impawards.com/2000/posters/gladiator_ver2.jpg"
  },
  {
    "id": 18,
    "nome": "Os Vingadores",
    "genero": "Ação",
    "ano": 2012,
    "nota": 4.2,
    "poster_url": "http://www.impawards.com/2012/posters/avengers_ver14.jpg"
  },
  {
    "id": 19,
    "nome": "Corra!",
    "genero": "Terror",
    "ano": 2017,
    "nota": 4.3,
    "poster_url": "http://www.impawards.com/2017/posters/get_out.jpg"
  },
  {
    "id": 20,
    "nome": "Um Lugar Silencioso",
    "genero": "Terror",
    "ano": 2018,
    "nota": 4.0,
    "poster_url": "http://www.impawards.com/2018/posters/quiet_place.jpg"
  },
  {
    "id": 21,
    "nome": "Invocação do Mal",
    "genero": "Terror",
    "ano": 2013,
    "nota": 4.1,
    "poster_url": "http://www.impawards.com/2013/posters/conjuring_ver2.jpg"
  },
  {
    "id": 22,
    "nome": "Hereditário",
    "genero": "Terror",
    "ano": 2018,
    "nota": 4.0,
    "poster_url": "http://www.impawards.com/2018/posters/hereditary.jpg"
  },
  {
    "id": 23,
    "nome": "It: A Coisa",
    "genero": "Terror",
    "ano": 2017,
    "nota": 4.2,
    "poster_url": "http://www.impawards.com/2017/posters/it_ver4.jpg"
  },
  {
    "id": 24,
    "nome": "O Babadook",
    "genero": "Terror",
    "ano": 2014,
    "nota": 4.1,
    "poster_url": "http://www.impawards.com/intl/australia/2014/posters/babadook.jpg"
  },
  {
    "id": 25,
    "nome": "Toy Story",
    "genero": "Animação",
    "ano": 1995,
    "nota": 4.5,
    "poster_url": "http://www.impawards.com/1995/posters/toy_story_ver1.jpg"
  },
  {
    "id": 26,
    "nome": "A Viagem de Chihiro",
    "genero": "Animação",
    "ano": 2001,
    "nota": 4.8,
    "poster_url": "http://www.impawards.com/2002/posters/spirited_away.jpg"
  },
  {
    "id": 27,
    "nome": "Procurando Nemo",
    "genero": "Animação",
    "ano": 2003,
    "nota": 4.4,
    "poster_url": "http://www.impawards.com/2003/posters/finding_nemo_ver2.jpg"
  },
  {
    "id": 28,
    "nome": "O Rei Leão",
    "genero": "Animação",
    "ano": 1994,
    "nota": 4.7,
    "poster_url": "http://www.impawards.com/1994/posters/lion_king_ver1.jpg"
  },
  {
    "id": 29,
    "nome": "Up: Altas Aventuras",
    "genero": "Animação",
    "ano": 2009,
    "nota": 4.6,
    "poster_url": "http://www.impawards.com/2009/posters/up_ver2.jpg"
  },
  {
    "id": 30,
    "nome": "Viva: A Vida é uma Festa",
    "genero": "Animação",
    "ano": 2017,
    "nota": 4.5,
    "poster_url": "http://www.impawards.com/2017/posters/coco.jpg"
  }
]

async function main() {
  console.log('Seeding database...')
  
  for (const movie of movies) {
    await prisma.movie.create({
      data: {
        id: movie.id,
        nome: movie.nome,
        genero: movie.genero,
        ano: movie.ano,
        nota: movie.nota,
        posterUrl: movie.poster_url,
      },
    })
  }
  
  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })



