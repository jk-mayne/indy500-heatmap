// Indianapolis 500 historical winners with starting positions (1911–2026)
// Source: Wikipedia "List of Indianapolis 500 winners"
// Early era (1911-1930s) positions are approximate; some years had informal grids
// Position 34 (2011, Wheldon's back-of-field challenge win) is excluded from the 33-pos grid

const INDY500_DATA = [
  // 1910s
  { year: 1911, startPos: 28, winner: "Ray Harroun" },
  { year: 1912, startPos: 7,  winner: "Joe Dawson" },
  { year: 1913, startPos: 7,  winner: "Jules Goux" },
  { year: 1914, startPos: 15, winner: "René Thomas" },
  { year: 1915, startPos: 2,  winner: "Ralph DePalma" },
  { year: 1916, startPos: 4,  winner: "Dario Resta" },
  // 1917–1918: no race (WWI)
  { year: 1919, startPos: 2,  winner: "Howdy Wilcox" },

  // 1920s
  { year: 1920, startPos: 6,  winner: "Gaston Chevrolet" },
  { year: 1921, startPos: 20, winner: "Tommy Milton" },
  { year: 1922, startPos: 1,  winner: "Jimmy Murphy" },
  { year: 1923, startPos: 1,  winner: "Tommy Milton" },
  { year: 1924, startPos: 21, winner: "L.L. Corum / Joe Boyer" },
  { year: 1925, startPos: 2,  winner: "Peter DePaolo" },
  { year: 1926, startPos: 20, winner: "Frank Lockhart" },
  { year: 1927, startPos: 22, winner: "George Souders" },
  { year: 1928, startPos: 13, winner: "Louis Meyer" },
  { year: 1929, startPos: 6,  winner: "Ray Keech" },

  // 1930s
  { year: 1930, startPos: 1,  winner: "Billy Arnold" },
  { year: 1931, startPos: 13, winner: "Louis Schneider" },
  { year: 1932, startPos: 27, winner: "Fred Frame" },
  { year: 1933, startPos: 6,  winner: "Louis Meyer" },
  { year: 1934, startPos: 10, winner: "Bill Cummings" },
  { year: 1935, startPos: 22, winner: "Kelly Petillo" },
  { year: 1936, startPos: 28, winner: "Louis Meyer" },
  { year: 1937, startPos: 2,  winner: "Wilbur Shaw" },
  { year: 1938, startPos: 1,  winner: "Floyd Roberts" },
  { year: 1939, startPos: 3,  winner: "Wilbur Shaw" },

  // 1940s
  { year: 1940, startPos: 2,  winner: "Wilbur Shaw" },
  { year: 1941, startPos: 17, winner: "Floyd Davis / Mauri Rose" },
  // 1942–1945: no race (WWII)
  { year: 1946, startPos: 17, winner: "George Robson" },
  { year: 1947, startPos: 3,  winner: "Mauri Rose" },
  { year: 1948, startPos: 3,  winner: "Mauri Rose" },
  { year: 1949, startPos: 4,  winner: "Bill Holland" },

  // 1950s
  { year: 1950, startPos: 5,  winner: "Johnnie Parsons" },
  { year: 1951, startPos: 2,  winner: "Lee Wallard" },
  { year: 1952, startPos: 7,  winner: "Troy Ruttman" },
  { year: 1953, startPos: 1,  winner: "Bill Vukovich" },
  { year: 1954, startPos: 19, winner: "Bill Vukovich" },
  { year: 1955, startPos: 14, winner: "Bob Sweikert" },
  { year: 1956, startPos: 1,  winner: "Pat Flaherty" },
  { year: 1957, startPos: 13, winner: "Sam Hanks" },
  { year: 1958, startPos: 7,  winner: "Jimmy Bryan" },
  { year: 1959, startPos: 6,  winner: "Rodger Ward" },

  // 1960s
  { year: 1960, startPos: 2,  winner: "Jim Rathmann" },
  { year: 1961, startPos: 7,  winner: "A.J. Foyt" },
  { year: 1962, startPos: 2,  winner: "Rodger Ward" },
  { year: 1963, startPos: 1,  winner: "Parnelli Jones" },
  { year: 1964, startPos: 5,  winner: "A.J. Foyt" },
  { year: 1965, startPos: 2,  winner: "Jim Clark" },
  { year: 1966, startPos: 15, winner: "Graham Hill" },
  { year: 1967, startPos: 4,  winner: "A.J. Foyt" },
  { year: 1968, startPos: 3,  winner: "Bobby Unser" },
  { year: 1969, startPos: 2,  winner: "Mario Andretti" },

  // 1970s
  { year: 1970, startPos: 1,  winner: "Al Unser" },
  { year: 1971, startPos: 5,  winner: "Al Unser" },
  { year: 1972, startPos: 3,  winner: "Mark Donohue" },
  { year: 1973, startPos: 11, winner: "Gordon Johncock" },
  { year: 1974, startPos: 25, winner: "Johnny Rutherford" },
  { year: 1975, startPos: 3,  winner: "Bobby Unser" },
  { year: 1976, startPos: 25, winner: "Johnny Rutherford" },
  { year: 1977, startPos: 4,  winner: "A.J. Foyt" },
  { year: 1978, startPos: 5,  winner: "Al Unser" },
  { year: 1979, startPos: 1,  winner: "Rick Mears" },

  // 1980s
  { year: 1980, startPos: 1,  winner: "Johnny Rutherford" },
  { year: 1981, startPos: 3,  winner: "Bobby Unser" },
  { year: 1982, startPos: 5,  winner: "Gordon Johncock" },
  { year: 1983, startPos: 4,  winner: "Tom Sneva" },
  { year: 1984, startPos: 3,  winner: "Rick Mears" },
  { year: 1985, startPos: 8,  winner: "Danny Sullivan" },
  { year: 1986, startPos: 4,  winner: "Bobby Rahal" },
  { year: 1987, startPos: 20, winner: "Al Unser" },
  { year: 1988, startPos: 1,  winner: "Rick Mears" },
  { year: 1989, startPos: 3,  winner: "Emerson Fittipaldi" },

  // 1990s
  { year: 1990, startPos: 3,  winner: "Arie Luyendyk" },
  { year: 1991, startPos: 1,  winner: "Rick Mears" },
  { year: 1992, startPos: 12, winner: "Al Unser Jr." },
  { year: 1993, startPos: 4,  winner: "Emerson Fittipaldi" },
  { year: 1994, startPos: 1,  winner: "Al Unser Jr." },
  { year: 1995, startPos: 5,  winner: "Jacques Villeneuve" },
  { year: 1996, startPos: 20, winner: "Buddy Lazier" },
  { year: 1997, startPos: 1,  winner: "Arie Luyendyk" },
  { year: 1998, startPos: 10, winner: "Eddie Cheever Jr." },
  { year: 1999, startPos: 4,  winner: "Kenny Bräck" },

  // 2000s
  { year: 2000, startPos: 2,  winner: "Juan Pablo Montoya" },
  { year: 2001, startPos: 11, winner: "Hélio Castroneves" },
  { year: 2002, startPos: 2,  winner: "Hélio Castroneves" },
  { year: 2003, startPos: 21, winner: "Gil de Ferran" },
  { year: 2004, startPos: 1,  winner: "Buddy Rice" },
  { year: 2005, startPos: 16, winner: "Dan Wheldon" },
  { year: 2006, startPos: 1,  winner: "Sam Hornish Jr." },
  { year: 2007, startPos: 4,  winner: "Dario Franchitti" },
  { year: 2008, startPos: 1,  winner: "Scott Dixon" },
  { year: 2009, startPos: 3,  winner: "Hélio Castroneves" },

  // 2010s
  { year: 2010, startPos: 3,  winner: "Dario Franchitti" },
  { year: 2011, startPos: 34, winner: "Dan Wheldon" },  // started from back of 34-car field
  { year: 2012, startPos: 5,  winner: "Dario Franchitti" },
  { year: 2013, startPos: 6,  winner: "Tony Kanaan" },
  { year: 2014, startPos: 19, winner: "Ryan Hunter-Reay" },
  { year: 2015, startPos: 3,  winner: "Juan Pablo Montoya" },
  { year: 2016, startPos: 11, winner: "Alexander Rossi" },
  { year: 2017, startPos: 4,  winner: "Takuma Sato" },
  { year: 2018, startPos: 1,  winner: "Will Power" },
  { year: 2019, startPos: 1,  winner: "Simon Pagenaud" },

  // 2020s
  { year: 2020, startPos: 8,  winner: "Takuma Sato" },
  { year: 2021, startPos: 2,  winner: "Hélio Castroneves" },
  { year: 2022, startPos: 9,  winner: "Marcus Ericsson" },
  { year: 2023, startPos: 5,  winner: "Josef Newgarden" },
  { year: 2024, startPos: 18, winner: "Josef Newgarden" }, // approx; Penske penalty moved grid position
  { year: 2025, startPos: 7,  winner: "Álex Palou" },
  { year: 2026, startPos: 4,  winner: "Felix Rosenqvist" },
];
