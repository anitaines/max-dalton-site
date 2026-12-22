// Data
const works = [
  {
    name: 'monet',
    hero: 'monet_main', //.jpg || .webp
    description: '',
    title: 'Claude Monet painting at Giverny',
    info: ['From the book "Painters of the 20th Century Painting in Their Studios".'],
    additionalImages: [
      {
        name: 'monet_det1', //.jpg || .webp
        description: '',
      },
      {
        name: 'monet_det2', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'guggenheim',
    hero: 'guggenheim_main', //.jpg || .webp
    description: '',
    title: 'The Guggenheim Museum',
    info: ['Poster designed for Frank Lloyd Wright: Timeless, a traveling pop-up art exhibition featuring the architecture of Frank Lloyd Wright. Taliesin West (Scottsdale, AZ), Hashimoto Contemporary (New York City) and Taliesin (Spring Green, WI).'],
    additionalImages: [
      {
        name: 'guggenheim_det1', //.jpg || .webp
        description: '',
      },
      {
        name: 'guggenheim_det2', //.jpg || .webp
        description: '',
      },
      {
        name: 'guggenheim_det3', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'gb-hotel',
    hero: 'gb_hotel_det1', //.jpg || .webp
    description: '',
    title: 'The Grand Budapest Hotel Book',
    info: ['The Wes Anderson Collection:', 'The Grand Budapest Hotel.', 'Abrams Books, 2015.'],
    additionalImages: [
        {
          name: 'gb_hotel_det2', //.jpg || .webp
          description: '',
        },
        {
          name: 'gb_hotel_det3', //.jpg || .webp
          description: '',
        },
        {
          name: 'gb_hotel_det4', //.jpg || .webp
          description: '',
        }
    ]
  },
  {
    name: 'french-dispatch',
    hero: 'tfd_det_1', //.jpg || .webp
    description: '',
    title: 'The French Dispatch Book',
    info: ['The Wes Anderson Collection:', 'The French Dispatch.', 'Abrams Books, 2023.'],
    additionalImages: [
      {
        name: 'tfd_det_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'tfd_det_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'tfd_det_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'tfd_det_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'tfd_det_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'tfd_det_7', //.jpg || .webp
        description: '',
      },
      {
        name: 'tfd_det_8', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'asteroid-city',
    hero: 'asteroid_city_det_1', //.jpg || .webp
    description: '',
    title: 'Asteroid City Book',
    info: ['The Wes Anderson Collection:', 'Asteroid City.', 'Abrams Books, 2025.'],
    additionalImages: [
      {
        name: 'asteroid_city_det_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'asteroid_city_det_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'asteroid_city_det_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'asteroid_city_det_5', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'murder-club',
    hero: 'murder_club', //.jpg || .webp
    description: '',
    title: 'The Literary Detectives\' Murder Club',
    info: ['A 1000-piece whodunnit jigsaw puzzle.', 'Thames & Hudson, 2026.'],
    additionalImages: [
      {
        name: 'murder_club_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'murder_club_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'murder_club_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'murder_club_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'murder_club_5', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'sex-pistols',
    hero: 'pistols', //.jpg || .webp
    description: 'Never Mind the Bollocks - The Sex Pistols',
    title: 'The fake record cover collection',
    info: ['Featured in the solo show "MAXTAPE", July 8th - 30th, 2017 at SPOKE NYC.'],
    additionalImages: [
      {
        name: 'smiths', //.jpg || .webp
        description: 'Meat is Murder - The Smiths',
      },
      {
        name: 'monk', //.jpg || .webp
        description: 'Monk\'s Dream - The Thelonious Monk Quartet',
      },
      {
        name: 'theband', //.jpg || .webp
        description: 'Music from Big Pink - The Band',
      },
      {
        name: 'mingus1', //.jpg || .webp
        description: '',
      },
      {
        name: 'mingus2', //.jpg || .webp
        description: 'Ah Um - Charles Mingus',
      },
      {
        name: 'let_it_bleed', //.jpg || .webp
        description: 'Let it Bleed - The Rolling Stones',
      },
      {
        name: 'caravan', //.jpg || .webp
        description: 'Caravan - Art Blakey & The Jazz Messengers',
      },
      {
        name: 'rooftop', //.jpg || .webp
        description: 'On the Rooftop - The Beatles',
      },
      {
        name: 'bird', //.jpg || .webp
        description: 'On 52nd street - Charlie Parker',
      },
      {
        name: 'london_calling', //.jpg || .webp
        description: 'London Calling - The Clash',
      },
      {
        name: 'coltrane', //.jpg || .webp
        description: 'Ascension - John Coltrane',
      },
      {
        name: 'miles', //.jpg || .webp
        description: 'Miles Smiles - Miles Davis',
      },
      {
        name: 'dex', //.jpg || .webp
        description: 'Take the A train - Dexter Gordon',
      },
    ]
  },
  {
    name: 'the-vvitch',
    hero: 'vvitch0', //.jpg || .webp
    description: '',
    title: 'The Vvitch, A New-England Folktale',
    info: ['Poster inspired by the film by Robert Eggers.', 'All illustrations were individually hand-carved on wood, hand-printed and digitised to create the poster.'],
    additionalImages: [
      {
        name: 'vvitch1', //.jpg || .webp
        description: '',
      },
      {
        name: 'vvitch2', //.jpg || .webp
        description: '',
      },
      {
        name: 'vvitch3', //.jpg || .webp
        description: '',
      },
      {
        name: 'vvitch4', //.jpg || .webp
        description: '',
      },
      {
        name: 'vvitch5', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'doctor-who',
    hero: 'doctor_who', //.jpg || .webp
    description: '',
    title: 'Tardis',
    info: ['Inspired by the British TV show Doctor Who and Saul Bass\'s picture book Henri\'s Walk to Paris.', 'Originally featured in the solo show A Match Made in Space, May 4-5, 2019, at SPOKE Art in San Francisco.'],
    additionalImages: []
  },
  {
    name: 'the-birds',
    hero: 'the_birds', //.jpg || .webp
    description: '',
    title: 'The Birds',
    info: ['Poster inspired by the 1963 film by Alfred Hitchcock.'],
    additionalImages: []
  },
  {
    name: 'paris-sketch-1',
    hero: 'paris_sketch_1', //.jpg || .webp
    description: '',
    title: 'Paris',
    info: ['A series of watercolours made on a sketchbook during a trip to Paris.'],
    additionalImages: [
      {
        name: 'paris_sketch_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_7', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'paris-sketch-2',
    hero: 'paris_sketch_3', //.jpg || .webp
    description: '',
    title: 'Paris',
    info: ['A series of watercolours made on a sketchbook during a trip to Paris.'],
    additionalImages: [
      {
        name: 'paris_sketch_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_7', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'paris-sketch-3',
    hero: 'paris_sketch_5', //.jpg || .webp
    description: '',
    title: 'Paris',
    info: ['A series of watercolours made on a sketchbook during a trip to Paris.'],
    additionalImages: [
      {
        name: 'paris_sketch_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'paris_sketch_7', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'hemingway-paris',
    hero: 'hemingway_paris_0', //.jpg || .webp
    description: '',
    title: 'Hemingway\'s Paris',
    info: ['A 1000-piece jigsaw puzzle.', 'Featuring the 1920s Hemingway\'s Paris, home to some of the most influential artists and writers of the twentieth century.', 'Thames & Hudson, 2025.'],
    additionalImages: [
      {
        name: 'hemingway_paris_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_7', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_8', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_9', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_10', //.jpg || .webp
        description: '',
      },
      {
        name: 'hemingway_paris_11', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'more-paris',
    hero: 'more_paris_sketch_1', //.jpg || .webp
    description: '',
    title: 'Paris',
    info: ['More watercolours made on a sketchbook during a trip to Paris.'],
    additionalImages: [
      {
        name: 'more_paris_sketch_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_7', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_8', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_9', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_10', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_12', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_13', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_15', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_16', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'hard-bop-times',
    hero: 'hard_bop_times_0', //.jpg || .webp
    description: '',
    title: 'Hard Bop Times',
    info: ['A poster featuring 35 of the most influential musicians of the Jazz movement.'],
    additionalImages: [
      {
        name: 'hard_bop_times_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'hard_bop_times_2', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'the-new-yorker-josh-thomas',
    hero: 'the_new_yorker_josh_thomas_1', //.jpg || .webp
    description: '',
    title: 'The New Yorker',
    info: ['Illustration for The New Yorker Magazine (2021).'],
    additionalImages: [
      {
        name: 'the_new_yorker_josh_thomas_2', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'sister-rosetta',
    hero: 'sister_rosetta', //.jpg || .webp
    description: '',
    title: 'Sister Rosetta Tharpe',
    info: [],
    additionalImages: []
  },
  {
    name: 'pete',
    hero: 'townshend', //.jpg || .webp
    description: '',
    title: 'Musicians',
    info: ['A series of pen and ink drawings featuring musicians of all times (2017).'],
    additionalImages: [
      {
        name: 'zappa', //.jpg || .webp
        description: '',
      },
      {
        name: 'sid', //.jpg || .webp
        description: '',
      },
      {
        name: 'ramone', //.jpg || .webp
        description: '',
      },
      {
        name: 'minnie', //.jpg || .webp
        description: '',
      },
      {
        name: 'hank', //.jpg || .webp
        description: '',
      },
      {
        name: 'dylan', //.jpg || .webp
        description: '',
      },
      {
        name: 'django', //.jpg || .webp
        description: '',
      },
      {
        name: 'cash', //.jpg || .webp
        description: '',
      },
      {
        name: 'billie', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'hendrix',
    hero: 'hendrix_1', //.jpg || .webp
    description: '',
    title: 'The Jimi Hendrix Experience',
    info: ['A portrait of Jimi Hendrix in an imaginary room filled with the guitars and equipment he used throughout his short but remarkable career.'],
    additionalImages: [
      {
        name: 'hendrix_det_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'hendrix_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'hendrix_3', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'belafonte',
    hero: 'belafonte1', //.jpg || .webp
    description: '',
    title: 'The Belafonte',
    info: ['An illustration inspired by Wes Anderson\'s 2004 film The Life Aquatic with Steve Zissou.', 'Featured in The Wes Anderson Collection book (Abrams, 2013).'],
    additionalImages: [
      {
        name: 'belafonte-det1', //.jpg || .webp
        description: '',
      },
      {
        name: 'belafonte-det2', //.jpg || .webp
        description: '',
      },
      {
        name: 'belafonte-det3', //.jpg || .webp
        description: '',
      },
      {
        name: 'belafonte-det4', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'jaws',
    hero: 'jaws_1', //.jpg || .webp
    description: '',
    title: 'You\'re gonna need a bigger boat',
    info: ['Inspired by Steven Spielberg\'s 1975 film Jaws.', 'Part of a series of movie quotes illustrations originally featured in the solo show On A Mission From God, Spoke Art San Francisco, 2015.'],
    additionalImages: [
      {
        name: 'jaws_det_1', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'wes-anderson-cards',
    hero: 'wes_anderson_cards_0', //.jpg || .webp
    description: '',
    title: 'Wes Anderson\'s Playing Cards',
    info: [],
    additionalImages: [
      {
        name: 'wes_anderson_cards_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'wes_anderson_cards_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'wes_anderson_cards_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'wes_anderson_cards_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'wes_anderson_cards_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'wes_anderson_cards_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'wes_anderson_cards_7', //.jpg || .webp
        description: '',
      },
      {
        name: 'wes_anderson_cards_8', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: '111-archer-avenue',
    hero: '111_archer_avenue_1', //.jpg || .webp
    description: '',
    title: '111 Archer Avenue',
    info: ['An illustration inspired by Wes Anderson\'s 2001 film The Royal Tenenbaums.', 'Featured in The Wes Anderson Collection book (Abrams, 2013).'],
    additionalImages: [
      {
        name: '111_archer_avenue_det1', //.jpg || .webp
        description: '',
      },
      {
        name: '111_archer_avenue_det2', //.jpg || .webp
        description: '',
      },
      {
        name: '111_archer_avenue_det3', //.jpg || .webp
        description: '',
      },
      {
        name: '111_archer_avenue_det4', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'viewmaxter',
    hero: 'viewmaxter_det_1', //.jpg || .webp
    description: '',
    title: 'View-Max-Ter',
    info: ['The View-Max-Ter is a retro 3D viewer.', 'Throughout the years Max has created different reels including Sci-Fi movies, E.T., Wes Anderson, Frank Lloyd Wright and Twin Peaks.'],
    additionalImages: [
      {
        name: 'viewmaxter_det_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'et-viewmaxter', //.jpg || .webp
        description: '',
      },
      {
        name: 'FLW-viewmaxter', //.jpg || .webp
        description: '',
      },
      {
        name: 'lynch-viewmaxter', //.jpg || .webp
        description: '',
      },
      {
        name: 'scifi-viewmaxter', //.jpg || .webp
        description: '',
      },
      {
        name: 'wa-viewmaxter', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'ferris-bueller',
    hero: 'ferris_bueller_1', //.jpg || .webp
    description: '',
    title: 'Ferris Bueller\'s Day Off Board Game',
    info: ['A playable poster created in 2010 for a group show at Gallery 1988, Los Angeles.'],
    additionalImages: [
      {
        name: 'ferris_bueller_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'ferris_bueller_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'ferris_bueller_4', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'mr-rogers',
    hero: 'mr_rogers_1', //.jpg || .webp
    description: '',
    title: 'Mister Rogers\' Neighbourhood',
    info: ['A book, an activity journal and a set of cards published by Clarkson Potter in 2019.'],
    additionalImages: [
      {
        name: 'mr_rogers_2', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'no-direction-home',
    hero: 'no_direction_home_0', //.jpg || .webp
    description: '',
    title: 'No Direction Home',
    info: ['A poster inspired by the origins of Bob Dylan.'],
    additionalImages: [
      {
        name: 'no_direction_home_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'no_direction_home_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'no_direction_home_3', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'ten-great-years',
    hero: 'ten_great_years_1', //.jpg || .webp
    description: '',
    title: 'Ten Great Years',
    info: ['Featuring the different looks throughout The Beatles career.'],
    additionalImages: [
      {
        name: 'ten_great_years_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'ten_great_years_3', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'all-of-them-witches',
    hero: 'all_of_them_witches_1', //.jpg || .webp
    description: '',
    title: 'All Of Them Witches',
    info: ['Inspired by Roman Polanski\'s 1968 film Rosemary\'s Baby.'],
    additionalImages: [
      {
        name: 'all_of_them_witches_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'all_of_them_witches_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'all_of_them_witches_4', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'emily-dickinson',
    hero: 'emily_dickinson_6', //.jpg || .webp
    description: '',
    title: 'Emily Dickinson Gift Collection',
    info: ['A library kit, a journal and stationery set.', 'Hachette Book Group, 2026.'],
    additionalImages: [
      {
        name: 'emily_dickinson_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'emily_dickinson_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'emily_dickinson_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'emily_dickinson_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'emily_dickinson_2', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'painters-studios',
    hero: 'painters_studios_1', //.jpg || .webp
    description: '',
    title: 'Painters of the 20th Century Painting in Their Studios',
    info: ['A 96-page book illustrating the studios of 30 of the most renowned painters of the 20th century, with wonderful texts by Edel Cassidy.', 'Paragon Books.'],
    additionalImages: [
      {
        name: 'painters_studios_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_7', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_8', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_9', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_10', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_11', //.jpg || .webp
        description: '',
      },
      {
        name: 'painters_studios_12', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'coltrane',
    hero: 'coltrane', //.jpg || .webp
    description: 'Ascension - John Coltrane',
    title: 'The fake record cover collection',
    info: ['Featured in the solo show "MAXTAPE", July 8th - 30th, 2017 at SPOKE NYC.'],
    additionalImages: [
      {
        name: 'smiths', //.jpg || .webp
        description: 'Meat is Murder - The Smiths',
      },
      {
        name: 'monk', //.jpg || .webp
        description: 'Monk\'s Dream - The Thelonious Monk Quartet',
      },
      {
        name: 'theband', //.jpg || .webp
        description: 'Music from Big Pink - The Band',
      },
      {
        name: 'mingus1', //.jpg || .webp
        description: '',
      },
      {
        name: 'mingus2', //.jpg || .webp
        description: 'Ah Um - Charles Mingus',
      },
      {
        name: 'let_it_bleed', //.jpg || .webp
        description: 'Let it Bleed - The Rolling Stones',
      },
      {
        name: 'caravan', //.jpg || .webp
        description: 'Caravan - Art Blakey & The Jazz Messengers',
      },
      {
        name: 'rooftop', //.jpg || .webp
        description: 'On the Rooftop - The Beatles',
      },
      {
        name: 'bird', //.jpg || .webp
        description: 'On 52nd street - Charlie Parker',
      },
      {
        name: 'london_calling', //.jpg || .webp
        description: 'London Calling - The Clash',
      },
      {
        name: 'miles', //.jpg || .webp
        description: 'Miles Smiles - Miles Davis',
      },
      {
        name: 'dex', //.jpg || .webp
        description: 'Take the A train - Dexter Gordon',
      },
      {
        name: 'pistols', //.jpg || .webp
        description: 'Never Mind the Bollocks - The Sex Pistols',
      },
    ]
  },
  {
    name: 'dexter-gordon',
    hero: 'dex', //.jpg || .webp
    description: 'Take the A train - Dexter Gordon',
    title: 'The fake record cover collection',
    info: ['Featured in the solo show "MAXTAPE", July 8th - 30th, 2017 at SPOKE NYC.'],
    additionalImages: [
      {
        name: 'smiths', //.jpg || .webp
        description: 'Meat is Murder - The Smiths',
      },
      {
        name: 'monk', //.jpg || .webp
        description: 'Monk\'s Dream - The Thelonious Monk Quartet',
      },
      {
        name: 'theband', //.jpg || .webp
        description: 'Music from Big Pink - The Band',
      },
      {
        name: 'mingus1', //.jpg || .webp
        description: '',
      },
      {
        name: 'mingus2', //.jpg || .webp
        description: 'Ah Um - Charles Mingus',
      },
      {
        name: 'let_it_bleed', //.jpg || .webp
        description: 'Let it Bleed - The Rolling Stones',
      },
      {
        name: 'caravan', //.jpg || .webp
        description: 'Caravan - Art Blakey & The Jazz Messengers',
      },
      {
        name: 'rooftop', //.jpg || .webp
        description: 'On the Rooftop - The Beatles',
      },
      {
        name: 'bird', //.jpg || .webp
        description: 'On 52nd street - Charlie Parker',
      },
      {
        name: 'london_calling', //.jpg || .webp
        description: 'London Calling - The Clash',
      },
      {
        name: 'miles', //.jpg || .webp
        description: 'Miles Smiles - Miles Davis',
      },
      {
        name: 'coltrane', //.jpg || .webp
        description: 'Ascension - John Coltrane',
      },
      {
        name: 'pistols', //.jpg || .webp
        description: 'Never Mind the Bollocks - The Sex Pistols',
      },
    ]
  },
  {
    name: 'fair-and-square',
    hero: 'fair_and_square_0', //.jpg || .webp
    description: '',
    title: 'Fair & Square',
    info: ['Branding illustrations for Fair & Square crackers available in 4 different flavours.'],
    additionalImages: [
      {
        name: 'fair_and_square_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'fair_and_square_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'fair_and_square_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'fair_and_square_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'fair_and_square_5', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'bff',
    hero: 'bff_0', //.jpg || .webp
    description: '',
    title: 'Best Friends Forever',
    info: ['A poster inspired by the most famous friendships in film.'],
    additionalImages: [
      {
        name: 'bff_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'bff_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'bff_3', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'johnny',
    hero: 'ramone', //.jpg || .webp
    description: '',
    title: 'Musicians',
    info: ['A series of pen and ink drawings featuring musicians of all times (2017).'],
    additionalImages: [
      {
        name: 'zappa', //.jpg || .webp
        description: '',
      },
      {
        name: 'sid', //.jpg || .webp
        description: '',
      },
      {
        name: 'townshend', //.jpg || .webp
        description: '',
      },
      {
        name: 'minnie', //.jpg || .webp
        description: '',
      },
      {
        name: 'hank', //.jpg || .webp
        description: '',
      },
      {
        name: 'dylan', //.jpg || .webp
        description: '',
      },
      {
        name: 'django', //.jpg || .webp
        description: '',
      },
      {
        name: 'cash', //.jpg || .webp
        description: '',
      },
      {
        name: 'billie', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'craft-boss',
    hero: 'craft_boss_0', //.jpg || .webp
    description: '',
    title: 'Craft Boss',
    info: ['Illustrations for the 2024 advertising campaign of the popular Japanese beverage Craft Boss.'],
    additionalImages: [
      {
        name: 'cityscape1', //.jpg || .webp
        description: '',
      },
      {
        name: 'cityscape2', //.jpg || .webp
        description: '',
      },
      {
        name: 'cityscape3', //.jpg || .webp
        description: '',
      },
      {
        name: 'characters', //.jpg || .webp
        description: '',
      },{
        name: 'shinagawa-st', //.jpg || .webp
        description: '',
      },{
        name: 'book', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'godzilla',
    hero: 'godzilla_0', //.jpg || .webp
    description: '',
    title: 'Godzilla',
    info: ['Poster inspired by Ishiro Honda\'s 1954 film.'],
    additionalImages: []
  },
  {
    name: 'the-new-yorker',
    hero: 'the_new_yorker_moma', //.jpg || .webp
    description: '',
    title: 'The New Yorker',
    info: ['Diverse illustrations for The New Yorker magazine.'],
    additionalImages: [
      {
        name: 'the_new_yorker_fall_previews_2019_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'the_new_yorker_fall_previews_2019_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'the_new_yorker_fall_previews_2019_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'the_new_yorker_magic_flute-2019', //.jpg || .webp
        description: '',
      },
      {
        name: 'the_new_yorker_dracula_frank_2019', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'new-york',
    hero: 'new_york_1', //.jpg || .webp
    description: '',
    title: 'New York',
    info: ['A New York map for a journal by the stationery company Monoblock.'],
    additionalImages: [
      {
        name: 'new_york_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'new_york_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'new_york_4', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'space-odyssey',
    hero: 'space_odyssey_1', //.jpg || .webp
    description: '',
    title: '2001',
    info: ['A 3D poster inspired by Stanley Kubrick\'s 1968 film 2001: A Space Odyssey.', 'The original prints were sold with additional 3D glasses by Spoke Art Gallery.'],
    additionalImages: [
      {
        name: 'space_odyssey_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'space_odyssey_3', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'sci-fi',
    hero: '2001', //.jpg || .webp
    description: '',
    title: 'Sci-Fi',
    info: ['A series of characters inspired by sci-fi movies of all times.', 'They were part of the solo show A Match Made in Space, Spoke Art San Francisco, 2019.'],
    additionalImages: [
      {
        name: 'the_fly', //.jpg || .webp
        description: '',
      },
      {
        name: 'star_trek', //.jpg || .webp
        description: '',
      },
      {
        name: 'plan_9', //.jpg || .webp
        description: '',
      },
      {
        name: 'mars_attacks', //.jpg || .webp
        description: '',
      },
      {
        name: 'blade_runner', //.jpg || .webp
        description: '',
      },
      {
        name: 'alien', //.jpg || .webp
        description: '',
      },
      {
        name: 'a_clockwork_orange', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'star-wars',
    hero: 'star_wars_0', //.jpg || .webp
    description: '',
    title: 'Star Wars',
    info: ['Poster inspired by the first three original films of the Star Wars saga.'],
    additionalImages: [
      {
        name: 'star_wars_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'star_wars_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'star_wars_3', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'romeo-and-juliet',
    hero: 'romeo_and_juliet_1', //.jpg || .webp
    description: '',
    title: 'Frank Lloyd Wright',
    info: ['Poster inspired by the Romeo and Juliet windmill by architect Frank Lloyd Wright.', 'Designed for Frank Lloyd Wright: Timeless, a traveling pop-up art exhibition featuring the architecture of Frank Lloyd Wright.', 'Taliesin West (Scottsdale, AZ), Hashimoto Contemporary (New York City) and Taliesin (Spring Green, WI).'],
    additionalImages: []
  },
  {
    name: 'pulp-fiction',
    hero: 'pulp_fiction_1', //.jpg || .webp
    description: '',
    title: 'Pulp Fiction',
    info: ['Poster inspired by Quentin Tarantino\'s 1994 film Pulp Fiction.'],
    additionalImages: [
      {
        name: 'pulp_fiction_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'pulp_fiction_3', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'hugo',
    hero: 'hugo_1', //.jpg || .webp
    description: '',
    title: 'Hugo',
    info: ['Poster inspired by Martin Scorsese\'s 2011 film Hugo.'],
    additionalImages: [
      {
        name: 'hugo_2', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'double-threat',
    hero: 'double_threat_0', //.jpg || .webp
    description: '',
    title: 'Double Threat',
    info: ['Promotional poster designed for Jeff Goodman\'s theatre play Double Threat.'],
    additionalImages: []
  },
  {
    name: 'mingus',
    hero: 'mingus_1', //.jpg || .webp
    description: '',
    title: 'Charles Mingus',
    info: ['Illustration celebrating an anniversary of Charles Mingus performing at the Berliner Philharmonie.'],
    additionalImages: [
      {
        name: 'mingus_2', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'christmas-card',
    hero: 'christmas_card_0', //.jpg || .webp
    description: '',
    title: 'Xmas',
    info: ['A Christmas card in pen and ink.'],
    additionalImages: []
  },
  {
    name: 'more-paris-2',
    hero: 'more_paris_sketch_7', //.jpg || .webp
    description: '',
    title: 'Paris',
    info: ['More watercolours made on a sketchbook during a trip to Paris.'],
    additionalImages: [
      {
        name: 'more_paris_sketch_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_1', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_8', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_9', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_10', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_12', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_13', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_15', //.jpg || .webp
        description: '',
      },
      {
        name: 'more_paris_sketch_16', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'extreme-opposites-cover',
    hero: 'extreme_opposites_1', //.jpg || .webp
    description: '',
    title: 'Extreme Opposites',
    info: ['Book published by David R. Godine in 2013.'],
    additionalImages: [
      {
        name: 'extreme_opposites_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_7', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'extreme-opposites-too-noisy',
    hero: 'extreme_opposites_2', //.jpg || .webp
    description: '',
    title: 'Extreme Opposites',
    info: ['Book published by David R. Godine in 2013.'],
    additionalImages: [
      {
        name: 'extreme_opposites_3', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_7', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_1', //.jpg || .webp
        description: '',
      }
    ]
  },
  {
    name: 'extreme-opposites-too-quiet',
    hero: 'extreme_opposites_3', //.jpg || .webp
    description: '',
    title: 'Extreme Opposites',
    info: ['Book published by David R. Godine in 2013.'],
    additionalImages: [
      {
        name: 'extreme_opposites_2', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_4', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_5', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_6', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_7', //.jpg || .webp
        description: '',
      },
      {
        name: 'extreme_opposites_1', //.jpg || .webp
        description: '',
      },
    ]
  }
];


// Function definitions
const loadContentFromUrl = () => {
    let hash = window.location.hash;

    if (hash != ''){
        hash = hash.replace('#', '');

        let workSelected = works.find(obj => obj.name === hash);

        if (!workSelected) {
            console.error('Work not found:', hash);
            return;
        }

        loadContent(workSelected);
    }
}

const checkUrlAndCloseWindow = () => {
    let hash = window.location.hash;
    if (hash == ''){
        closeAndResetWindow();
    }
}

const fetchAndLoadWork = (event) => {
    let workSelected = event.currentTarget.getAttribute('data-work');

    workSelected = works.find(obj => obj.name === workSelected);

    loadContent(workSelected);
}

const removeKeyboardFocus = () => {
    const galleryImages = document.querySelectorAll(".main-works .row .col");
    galleryImages.forEach((image) => {
        image.setAttribute("tabindex", "-1");
    });
}

const generateInfoParagraphs = (work) => {
    let info = '';
    for (let i = 0; i < work.info.length; i++) {
        info += '<p>' + work.info[i] + '</p>';
    }

    return info;
}

const generateImage = (work, name, description) => {
    return `
        <div class="image">
            <picture>
                <source srcset="images/media-works/content/${name}.webp" type="image/webp">
                <source srcset="images/media-works/content/${name}.jpg" type="image/jpeg">
                <img src="images/media-works/content/${name}.jpg" alt="${work.title} illustration">
            </picture>
            ${description ? `<p class="description">${description}</p>` : ''}
        </div>
    `;
}

const generateImages = (work) => {
    let images = generateImage(work, work.hero, work.description);

    for (let i = 0; i < work.additionalImages.length; i++) {
        images += generateImage(work, work.additionalImages[i].name, work.additionalImages[i].description);
    }

    return images;
}

const generateContent = (work, paragraphsInfo, images) => {
    let content = `
        <div class="content-container">

          <div class="pre-loader-content">
            <div class="loader">
                <svg viewBox="25 25 50 50">
                <circle cx="50" cy="50" r="20"></circle>
                </svg>
            </div>
          </div>

          <div class="content" style="display:none;">

              <div class="button-container">
                  <button type="button" class="back">
                      <img src="icons/cheveron-left.svg" alt="Left arrow icon.">
                      <span class="boldify">Back to Work</span>
                  </button>
              </div>

              <div class="info-container">
                  <div class="info text">
                      <h2 class="title">${work.title}</h2>
                      ${paragraphsInfo}
                  </div>
              </div>

              <div class="image-container">
                  ${images}

                  <div class="button-container bottom">
                      <button type="button" class="back">
                          <span class="">Back to Work</span>
                      </button>
                  </div>
              </div>
          </div>

        </div>
    `;

    return content;
}

const turnOffContentPreloader = () => {
    setTimeout(() => {

        document.querySelector(".pre-loader-content").style.display = "none";

        document.querySelector(".content").style.display = "flex";

    }, 500);
}

const closeAndResetWindow = () => {
    let contentContainer = document.querySelector(".content-container");

    if (!contentContainer) return;

    document.querySelector("html").style.overflowY = "scroll";

    contentContainer.remove();

    document.onkeydown = null;

    window.history.replaceState({}, '', 'work.html');

    let galleryImages = document.querySelectorAll(".main-works .row .col");
    galleryImages.forEach((image) => {
        image.removeAttribute("tabindex");
    });
}

const loadContent = (work) => {

    removeKeyboardFocus();

    const info = generateInfoParagraphs(work);

    const images = generateImages(work);

    const content = generateContent(work, info, images);

    const mainWorks = document.querySelector(".main-works");
    mainWorks.insertAdjacentHTML('beforeend', content);

    // Avoid main gallery to scroll in the background
    document.querySelector("html").style.overflowY = "hidden";

    turnOffContentPreloader();

    // Add content functionalities:

    // Close window by clicking outside the content container
    const contentContainer = document.querySelector(".content-container");

    contentContainer.addEventListener('click', (event) => {
        if (event.target.matches(".content-container")){
            closeAndResetWindow();
        }
    });

    // Close window by clicking back icon
    const close = document.querySelector(".button-container button");
    close.addEventListener('click', closeAndResetWindow);

    const bottomClose = document.querySelector(".button-container.bottom button");
    bottomClose.addEventListener('click', closeAndResetWindow);

    // Key events
    document.onkeydown = (e) => {
        if (e.key === 'Escape'){
            closeAndResetWindow();
        }
    }
}


// Code execution

window.addEventListener('load', () => {
  loadContentFromUrl();
});

window.addEventListener('hashchange', () => {
    // In case back button is clicked
    checkUrlAndCloseWindow();
});

const galleryImages = document.querySelectorAll(".main-works .row .col");

galleryImages.forEach((image) => {
    image.addEventListener("click", fetchAndLoadWork);
});
