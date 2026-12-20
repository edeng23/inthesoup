export interface Movie {
  title: string
  year: string
  posterUrl: string
  date: string // Specific date for the screening
}

export interface MonthlyMovies {
  [key: string]: Movie[] // Key is in the format "YYYY-MM"
}

export const moviesData: MonthlyMovies = {
  "2024-06": [
    {
      title: "Paris, Texas",
      year: "1984",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BNTFjZDAyOGEtYmM5Mi00MGY4LTg3NDAtNTkwMzQ4OTcwZGJlXkEyXkFqcGc@._V1_.jpg",
      date: "2024-06-17",
    },
    {
      title: "Box of Moonlight",
      year: "1996",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BZjJjYWIyNTYtOGU3Yy00MzJmLThhMDUtODU5OTBjOGJhMDFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      date: "2024-06-24",
    },
  ],
  "2024-07": [
    {
      title: "Dogleg",
      year: "2023",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMGM4NjhjN2UtMjEzNC00NTcxLWI0YjQtZjYyMWExNjVlZjdkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      date: "2024-07-09",
    },
    {
      title: "There Will Be Blood",
      year: "2007",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMjAxODQ4MDU5NV5BMl5BanBnXkFtZTcwMDU4MjU1MQ@@._V1_FMjpg_UX1000_.jpg",
      date: "2024-07-16",
    },
    {
      title: "Hearts of Darkness: A Filmmaker's Apocalypse",
      year: "1991",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/9/2/6/7/49267-hearts-of-darkness-a-filmmaker-s-apocalypse-0-600-0-900-crop.jpg?v=5b73dec0f7",
      date: "2024-07-23",
    },
    {
      title: "Wild at Heart",
      year: "1990",
    posterUrl: "https://filmartgallery.com/cdn/shop/products/Wild-at-Heart-Vintage-Movie-Poster-Original.jpg?v=1738904883",
      date: "2024-07-31",
    },

  ],
  "2024-08": [
    {
      title: "Memories of Murder",
      year: "2003",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BYmRjOWE5NmMtYTdkYS00ODFlLWJiMTMtYzE2NDZlZjlkZDQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg?height=500&width=350",
      date: "2024-08-06",
    },
    {
      title: "All the President's Men",
      year: "1976",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BZGQzMzcwMDYtMmNjNS00YzZlLTg2MjUtNTE0MThlNTFjMDQ0XkEyXkFqcGc@._V1_.jpg?height=500&width=350",
      date: "2024-08-21",
    },
    {
      title: "Short Cuts",
      year: "1993",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BYThkMTY5ZTgtYzc0Yy00MTZiLWE5YjUtMDAwM2E4Yjg5MmM5XkEyXkFqcGc@._V1_.jpg?height=500&width=350",
      date: "2024-08-27",
    },

  ],
  "2024-09": [
    {
      title: "Big Trouble in Little China",
      year: "1986",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/8/1/3/9/48139-big-trouble-in-little-china-0-600-0-900-crop.jpg?v=d798423eb0",
      date: "2024-09-03",
    },
    {
      title: "Videodrome",
      year: "1983",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BOTI0NDVlMjMtNWI5Yi00ZWM0LTg4NWUtNGRkYjU5NTBkZjVkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg?height=500&width=350",
      date: "2024-09-10",
    },
    {
      title: "A Woman Under the Influence",
      year: "1974",
      posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz1eClQTlPjqudQmIOSIkHJMi9KfGRrNQzWQ&s?height=500&width=350",
      date: "2024-09-17",
    },
    {
      title: "Kinds of Kindness",
      year: "2024",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMjZmZGY1MzMtNDVkNi00NjE2LTlkMzMtMmUzNWExY2ExZWI2XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg?height=500&width=350",
      date: "2024-09-24",
    },
  ],
  "2024-10": [
    {
      title: "Comfortably Numb",
      year: "1991",
      posterUrl: "https://www.edb.co.il/photos/3401991_poster02.poster.jpg?height=500&width=350",
      date: "2024-10-01",
    },
    {
      title: "Fitzcarraldo",
      year: "1982",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BYzJjNTRkNjUtZGE4MC00YmRlLWI0ODYtMzJjNGZkYWMzNTJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg?height=500&width=350",
      date: "2024-10-08",
    },
    {
      title: "Sexy Beast",
      year: "2000",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/0i/uu/90/yq/t1nDiWheu0HlOZA8thaESVCXpHr-0-600-0-900-crop.jpg?v=e8429aa8b3",
      date: "2024-10-15",
    },
    {
      title: "La Haine",
      year: "1995",
      posterUrl: "https://cdn.posteritati.com/posters/000/000/063/268/la-haine-md-web.jpg?height=500&width=350",
      date: "2024-10-22",
    },
    {
      title: "Nashville",
      year: "1975",
      posterUrl: "https://m.media-amazon.com/images/I/618WL2nqYjL._AC_UF894,1000_QL80_.jpg?height=500&width=350",
      date: "2024-10-29",
    },

  ],
  "2024-11": [
    {
      title: "Sympathy for Lady Vengeance",
      year: "2005",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMDQ4MDM4YjEtN2E3Yy00NDJjLTgzNWUtN2M4ZTVkMGEzMzhiXkEyXkFqcGc@._V1_.jpg?height=500&width=350",
      date: "2024-11-12",
    },
    {
      title: "M*A*S*H",
      year: "1970",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/5/1/4/7/3/51473-m-a-s-h-0-600-0-900-crop.jpg?v=058a166ea1",
      date: "2024-11-10",
    },
    {
      title: "El Sur",
      year: "1983",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/1/7/3/7/1/17371-el-sur-0-600-0-900-crop.jpg?v=3ab10d4979",
      date: "2024-11-19",
    },
    {
      title: "The State of Things",
      year: "1982",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMTQyMzE4MjgwMV5BMl5BanBnXkFtZTgwOTEyMzkwMzE@._V1_FMjpg_UX1000_.jpg?height=500&width=350",
      date: "2024-11-26",
    },
  ],
  "2024-12": [
    {
      title: "The Searchers",
      year: "1956",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/9/8/5/8/49858-the-searchers-0-600-0-900-crop.jpg?v=51443f7735",
      date: "2024-12-03",
    },
    {
      title: "Santa Sangre",
      year: "1989",
      posterUrl: "https://m.media-amazon.com/images/I/81f4KiF2YrL._AC_UF894,1000_QL80_.jpg?height=500&width=350",
      date: "2024-12-10",
    },
  ],
  "2025-01": [
    {
      title: "Stranger Than Paradise",
      year: "1984",
      posterUrl: "https://s3.amazonaws.com/criterion-production/films/7da214a5a5d94a222785c8dd5c257e57/85da9M3NwHvtnIvj6oK2ovJjtYOTX8_original.jpg?height=500&width=350",
      date: "2025-01-07",
    },
    {
      title: "Boogie Nights",
      year: "1997",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BOTFmZmE4OTMtNDYxNi00MmZmLThlYjktMmExMzMwY2YzOTFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      date: "2025-01-14",
    },
    {
      title: "The Player",
      year: "1992",
      posterUrl: "https://s3.amazonaws.com/criterion-production/films/0766da8ab2f5ffe38ca8fd231325b8f5/kAANocS3Pmyr9DXkivKYnVP0FH1Yjm_large.jpg?height=500&width=350",
      date: "2025-01-21",
    },
    {
      title: "All That Jazz",
      year: "1979",
      posterUrl: "https://s3.amazonaws.com/criterion-production/films/8ee8b30fd8b04c0925a571a6aa83551b/AMKYaHIhWGuRsN3wZvDOZojSyG2ZaD_original.jpg?height=500&width=350",
      date: "2025-01-28",
    },
  ],
  "2025-02": [
    {
      title: "The Killing of a Chinese Bookie",
      year: "1976",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/3/0/7/0/3/30703-the-killing-of-a-chinese-bookie-0-600-0-900-crop.jpg?v=6346bd7e14",
      date: "2025-02-04",
    },
    {
      title: "Wings of Desire",
      year: "1987",
      posterUrl: "https://dhftlfjula7qg.cloudfront.net/images/event/WING.jpg?height=500&width=350",
      date: "2025-02-11",
    },
    {
      title: "Buffalo '66",
      year: "1998",
      posterUrl: "https://moviesplusmadness.wordpress.com/wp-content/uploads/2015/01/buffalo-66-original.jpg?w=1172&h=1690?height=500&width=350",
      date: "2025-02-18",
    },
    {
      title: "Dirty Harry",
      year: "1971",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMzdhMTM2YTItOWU2YS00MTM0LTgyNDYtMDM1OWM3NzkzNTM2XkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_.jpg?height=500&width=350",
      date: "2025-02-25",
    },
  ],
  "2025-03": [
    {
      title: "Daddy Longlegs",
      year: "2009",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMjc0MDM2MDI4MF5BMl5BanBnXkFtZTgwMzk0ODM0NDE@._V1_.jpg?height=500&width=350",
      date: "2025-03-04",
    },
    {
      title: "O' Lucky Man",
      year: "1973",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMDkxZDQ4M2MtYTA0OC00YjE1LWEwZTMtNzA3ZGZiZTExNWJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg?height=500&width=350",
      date: "2025-03-11",
    },
    {
      title: "They Shoot Horses, Don't They?",
      year: "1969",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMjUwNmFmMzQtNzAzOS00N2M4LWJlMzktYjZmZmY2MDliZTZhXkEyXkFqcGc@._V1_.jpg?height=500&width=350",
      date: "2025-03-18",
    },
    {
      title: "Fallen Angels",
      year: "1995",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMTc3NzI0MzQ3M15BMl5BanBnXkFtZTcwMzA0MDMzNA@@._V1_.jpg?height=500&width=350",
      date: "2025-03-25",
    },
  ],
  "2025-04": [
    {
      title: "3 Colours: Blue", 
      year: "1993",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BNWMxNWE2NGYtMzYwOS00NmJhLTgwNjAtNGM3ODIwNjU5MTZiXkEyXkFqcGc@._V1_.jpg",
      date: "2025-04-02",
    },
    {
      title: "Red Desert",
      year: "1964",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BOGI2YzgyNjgtNDcxZi00ZTVjLThhMDAtMTdlYTBlNmIxYzExXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      date: "2025-04-08",
    },
    {
      title: "True Romance",
      year: "1993",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BYzQ5OGMwMDAtMzcyOS00YTA4LWEwM2MtOTA1MDZjZGEyYmI1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      date: "2025-04-15",
    },
    {
     title: "Round About Midnight", 
     year: "1999",
     posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJPDY_FLTUfQqpk6NMRWGjGILf518BV4IO_Q&s",
     date: "2025-04-22",
    },
  ],
  "2025-05": [
    {
      title: "Shadows in Paradise",
      year: "1996",
      posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTOU2itUMlsTTWssoxhNcv8DnuVmZkK1BDYA&s",
      date: "2025-05-06",
    },
    {
      title: "The Fall",
      year: "2006",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/2/8/2/2/42822-the-fall-0-600-0-900-crop.jpg?v=21978da70d",
      date: "2025-05-13",
    },
    {
      title: "Tokyo!",
      year: "2008",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/7/4/9/0/47490-tokyo--0-600-0-900-crop.jpg?v=b8dc5a85a3",
      date: "2025-05-20",
    }
  ],
  "2025-06": [
    {
      title: "Khrustalyov, My Car!",
      year: "1998",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/8/2/1/9/5/82195-khrustalyov-my-car--0-1000-0-1500-crop.jpg?v=e2264cf194",
      date: "2025-06-03",
    },
    {
      title: "In the Soup",
      year: "1992",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMTU0NjMxMjkzNl5BMl5BanBnXkFtZTcwMjIxNDYyMQ@@._V1_.jpg",
      date: "2025-06-09",
    }
  ],
  "2025-07": [
    {
      title: "The Night of the Hunter",
      year: "1955",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/9/8/6/0/49860-the-night-of-the-hunter-0-600-0-900-crop.jpg?v=23fb657323",
      date: "2025-07-01",
    },
    {
      title: "The Discreet Charm of the Bourgeoisie",
      year: "1972",
      posterUrl: "https://s3.amazonaws.com/criterion-production/films/ec5399163d6dca9c04ee961a15f1c863/JegycjW6BfTUczUHnh51sLyJCVKQoy_large.jpg",
      date: "2025-07-08",
    },
    {
      title: "Taste of Cherry",
      year: "1997",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/3/2/3/4/5/32345-taste-of-cherry-0-1000-0-1500-crop.jpg?v=64fada0a9a",
      date: "2025-07-15",
    },
    {
      title: "Buena Vista Social Club",
      year: "1999",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/5/0/1/6/45016-buena-vista-social-club-0-1000-0-1500-crop.jpg?v=77243f7059",
      date: "2025-07-22",
    },
    {
      title: "Yi Yi",
      year: "2000",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/7s/h0/6e/0f/hhsYCYVPy1V0eTjkGNGdvpDO2qk-0-1000-0-1500-crop.jpg?v=f8d5b0fe80",
      date: "2025-07-29",
    },
  ],
  "2025-08": [
    {
      title: "High Hopes",
      year: "1988",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMzMxMGZlMDEtNTVmNC00NzQxLWE4MzUtOWI2NTJhZWE0OTYyXkEyXkFqcGc@._V1_.jpg",
      date: "2025-08-05",
    },
    {
      title: "A Serious Man",
      year: "2009",
      posterUrl: "https://m.media-amazon.com/images/S/pv-target-images/8d534c8df82625436ca55e79acb54779ecfecf121e7e2896b475efa13d5e3cfc.jpg",
      date: "2025-08-12",
    },
    {
      title: "Dogville",
      year: "2003",
      posterUrl: "https://m.media-amazon.com/images/I/51WfVYSFq5L._UF894,1000_QL80_.jpg",
      date: "2025-08-19",
    },
    {
      title: "Come and See",
      year: "1985",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BNDlkZmVkZDAtZGFmMS00OWIzLWJkY2YtNWE5NjNhNjhiZGE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      date: "2025-08-27",
    },
  ],
  "2025-09": [
    {
      title: "Still Walking",
      year: "2008",
      posterUrl: "https://i.pinimg.com/736x/ed/76/c1/ed76c17de9aa1fd350c5e7ece27c3026.jpg",
      date: "2025-09-09",
    },
    {
      title: "I'm Still Here",
      year: "2024",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/9/0/1/6/7/1/901671-im-still-here-2024-0-600-0-900-crop.jpg?v=62be7ea503",
      date: "2025-09-16",
    },
  ],
  "2025-10": [
    {
      title: "Don't Look Now",
      year: "1973",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/b1/xg/44/w1/mK1SxllUiyAjtugZg3M64e2CTu3-0-600-0-900-crop.jpg?v=caa512b778",
      date: "2025-10-08",
    },
    {
      title: "The Dead Zone",
      year: "1983",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/5/3/9/8/45398-the-dead-zone-0-600-0-900-crop.jpg?v=cf22060b20",
      date: "2025-10-14",
    },
  ],
  "2025-11": [
    {
      title: "Arizona Dream",
      year: "1993",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/5/6/5/9/45659-arizona-dream-0-600-0-900-crop.jpg?v=9b4ed3cc60",
      date: "2025-11-04",
    },
    {
      title: "Fireworks",
      year: "1997",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/n0/te/h9/v7/55EBBrHskI3WzmAwGJwGXiSoHBH-0-600-0-900-crop.jpg?v=c32f2fc0dd",
      date: "2025-11-11",
    },
    {
      title: "The Man Who Fell to Earth",
      year: "1976",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/5/1/1/7/8/51178-the-man-who-fell-to-earth-0-600-0-900-crop.jpg?v=10276eb0e2",
      date: "2025-11-18",
    },
    {
      title: "The Celebration",
      year: "1998",
      posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsRZ0cUdtIN3dujanpbZEswKGEcTuQDNaO4H9udC4NokqYK76W3hrYfPcadsjGsDaezopw&s=10",
      date: "2025-11-25",
    },
  ],
  "2025-12": [
    {
      title: "Night on Earth",
      year: "1991",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/5/1/7/2/3/51723-night-on-earth-0-600-0-900-crop.jpg?v=b2c1cfb249",
      date: "2025-12-01",
    },
    {
      title: "Didi",
      year: "2024",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/1/0/4/5/1/1/5/1045115-didi--0-600-0-900-crop.jpg?v=e65b2443a7",
      date: "2025-12-08",
    },
    {
      title: "Close Up",
      year: "1990",
      posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9kye1OBy2rWZgHGdNgl88HS04JRR-pX2L_Q&s",
      date: "2025-12-15",
    },
    {
      title: "The Search for One-eye Jimmy",
      year: "1994",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BNGVhNGNhNzMtN2Y4NS00NGM1LTliMzAtY2M1MzQ0MzcyYWNlXkEyXkFqcGc@._V1_.jpg",
      date: "2025-12-22",
    },
    {
      title: "It's Such a Beautiful Day",
      year: "2012",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/on/mj/ou/k4/such%20a%20beautiful-0-600-0-900-crop.jpg?v=70d7c20455",
      date: "2025-12-29",
    },
  ],
  "2026-01": [
    {
      title: "Aftersun",
      year: "2022",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/8/6/8/5/5/8/868558-aftersun-0-230-0-345-crop.jpg?v=5ce2118fca",
      date: "2026-01-06",
    },
    {
      title: "A Scene at the Sea",
      year: "1991",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/3/7/2/9/3/37293-a-scene-at-the-sea-0-230-0-345-crop.jpg?v=4cbfded7f6",
      date: "2026-01-13",
    },
    {
      title: "The Hawks and the Sparrows",
      year: "1966",
      posterUrl: "https://images.mubicdn.net/images/film/2204/cache-35617-1745490517/image-w1280.jpg?size=800x",
      date: "2026-01-20",
    },
    {
      title: "Werckmeister Harmonies",
      year: "2000",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/3/7/5/0/7/37507-werckmeister-harmonies-0-230-0-345-crop.jpg?v=a3115c9fcb",
      date: "2026-01-27",
    },
  ],
  "2026-02": [
    {
      title: "Gummo",
      year: "1997",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/ax/63/ma/r8/54rpZVaJ2PJ9SrqFAYqxY2YAdRB-0-230-0-345-crop.jpg?v=c3d50845ae",
      date: "2026-02-03",
    },
    {
      title: "Day for Night",
      year: "1973",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/5/0/8/6/9/50869-day-for-night-0-230-0-345-crop.jpg?v=2330f1bf19",
      date: "2026-02-10",
    },
    {
      title: "Hard Eight",
      year: "1996",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/7/9/1/3/47913-hard-eight-0-230-0-345-crop.jpg?v=d5198f6351",
      date: "2026-02-17",
    },
    {
      title: "McCabe & Mrs. Miller",
      year: "1971",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/3/3/2/1/1/33211-mccabe-mrs-miller-0-230-0-345-crop.jpg",
      date: "2026-02-24",
    },
  ],
  "2026-05": [
    {
      title: "Dead Ringers",
      year: "1988",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/o5/f8/9s/nn/4Dq2qYkyJeJGw0mfhQVXgI2pMYx-0-230-0-345-crop.jpg?v=7265fa979c",
      date: "2026-05-05",
    },
    {
      title: "Songs from the Second Floor",
      year: "2000",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/vf/f8/qt/by/vBNHPEVXMeDmhRiqTW17TTEkX62-0-230-0-345-crop.jpg?v=94eda98672",
      date: "2026-05-12",
    },
    {
      title: "Blood Simple",
      year: "1984",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/b7/yw/x0/25/blood%20simple-0-230-0-345-crop.jpg?v=5be2a698f3",
      date: "2026-05-19",
    },
  ],
  "2026-06": [
    {
      title: "Dodes'ka-den",
      year: "1970",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/2/9/9/5/5/29955-dodes-ka-den-0-230-0-345-crop.jpg?v=004c685be0",
      date: "2026-06-02",
    },
    {
      title: "Pom Poko",
      year: "1994",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/2/4/7/8/42478-pom-poko-0-230-0-345-crop.jpg?v=887706ae4b",
      date: "2026-06-09",
    },
    {
      title: "Army of Shadows",
      year: "1969",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/2/4/1/6/42416-army-of-shadows-0-230-0-345-crop.jpg?v=2eee689db8",
      date: "2026-06-23",
    },
    {
      title: "Sentimental Value",
      year: "2025",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/9/9/6/7/8/8/996788-sentimental-value-0-230-0-345-crop.jpg?v=08a3943c9e",
      date: "2026-06-30",
    },
  ],
  "2026-07": [
    {
      title: "Like Father, Like Son",
      year: "2013",
      posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Pigv2yXve6PLEYltq3wxbvn1ofq8bTzQRIk5G7cGq6A_V5INMn_KxFw&s=10",
      date: "2026-07-07",
    },
    {
      title: "Face/Off",
      year: "1997",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/5/1/3/9/8/51398-face-off-0-600-0-900-crop.jpg?v=d5e85f6afa",
      date: "2026-07-14",
    },
    {
      title: "3 Women",
      year: "1977",
      posterUrl: "https://cdn.posteritati.com/posters/000/000/073/789/3-women-md-web.jpg",
      date: "2026-07-28",
    },
  ],
  "2026-08": [
    {
      title: "Time of the Gypsies",
      year: "1988",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BOTRkOTAzMzQtN2JjYi00YmQzLTg1YTYtMzk0ZWQ5N2Q3MDIzXkEyXkFqcGc@._V1_.jpg",
      date: "2026-08-04",
    },
    {
      title: "Straight Time",
      year: "1978",
      posterUrl: "https://www.originalfilmart.com/cdn/shop/products/italian_straight_time_original_film_art_spo_5000x.jpg?v=1551805814",
      date: "2026-08-18",
    },
    {
      title: "Chungking Express",
      year: "1994",
      posterUrl: "https://cdn.posteritati.com/posters/000/000/069/955/chungking-express-md-web.jpg",
      date: "2026-08-25",
    },
  ],
  "2026-09": [
    {
      title: "3 Colours: Red",
      year: "1994",
      posterUrl: "https://m.media-amazon.com/images/M/MV5BMTQ0YTQyYzItNGEzMi00NmI4LWJkOTMtOWMyMjAwMWEzYTZhXkEyXkFqcGc@._V1_.jpg",
      date: "2026-09-01",
    },
    {
      title: "Meantime",
      year: "1983",
      posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8UsqCaUm3EWfjd3d0rpkP-H9pA3rO0WpJIvniw2077752ieQHOi9QIHR9&s=10",
      date: "2026-09-07",
    },
    {
      title: "Girlfriends",
      year: "1978",
      posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrHIXy8t4c4MiPXlHdirVLtWnc5nMcM-Fy6dAbYion1qV5K2D5RYnSuTXwg4ObFtbAK1Be42i-wVcYuYxFiYAMsGLxZxbKSmGiK2Q1RoM&s=10",
      date: "2026-09-14",
    },
    {
      title: "Portrait of a Lady on Fire",
      year: "2019",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/6/0/8/3/0/460830-portrait-of-a-lady-on-fire-0-1000-0-1500-crop.jpg?v=79b0f67aa9",
      date: "2026-09-30",
    },
  ],
  "2026-10": [
    {
      title: "Network",
      year: "1976",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/lr/v7/b3/mr/2W1xPQldNjJmFgqLllpUi6XRRCs-0-600-0-900-crop.jpg?v=1aff06d731",
      date: "2026-10-05",
    },
    {
      title: "My Son, My Son, What Have Ye Done",
      year: "2009",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/2/1/1/3/6/21136-my-son-my-son-what-have-ye-done-0-600-0-900-crop.jpg?v=03eac04cd0",
      date: "2026-10-12",
    },
    {
      title: "First Reformed",
      year: "2017",
      posterUrl: "https://a.ltrbxd.com/resized/sm/upload/25/z1/3z/xn/8HKA3Hwf8jQWy8TCYWr7C8Wft23-0-600-0-900-crop.jpg?v=79051e4cf2",
      date: "2026-10-19",
    },
  ],
  "2026-11": [
    {
      title: "Coffee and Cigarettes",
      year: "2003",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/5/1/2/6/9/51269-coffee-and-cigarettes-0-600-0-900-crop.jpg?v=b4120db348",
      date: "2026-11-02",
    },
    {
      title: "Cure",
      year: "1997",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/2/8/1/9/5/28195-cure-0-600-0-900-crop.jpg?v=74a48c4849",
      date: "2026-11-16",
    },
    {
      title: "California Split",
      year: "1974",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/3/0/6/9/9/30699-california-split-0-600-0-900-crop.jpg?v=1bbc00d2e6",
      date: "2026-11-23",
    },
    {
      title: "You Can See Everything",
      year: "2026",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/1/6/2/9/4/4/3/1629443-you-can-see-everything-0-600-0-900-crop.jpg?v=84f6724d74",
      date: "2026-11-30",
    },
  ],
  "2026-12": [
    {
      title: "Heartworn Highways",
      year: "1976",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/6/2/9/5/4/62954-heartworn-highways-0-600-0-900-crop.jpg?v=b0fd79c6c6",
      date: "2026-12-14",
    },
    {
      title: "First Cow",
      year: "2019",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/4/8/7/1/3/5/487135-first-cow-0-600-0-900-crop.jpg?v=e04cb2aaa3",
      date: "2026-12-21",
    },
    {
      title: "Mikey and Nicky",
      year: "1976",
      posterUrl: "https://a.ltrbxd.com/resized/film-poster/7/2/1/1/7211-mikey-and-nicky-0-600-0-900-crop.jpg?v=2473a05d8b",
      date: "2026-12-27",
    },
  ],
}
