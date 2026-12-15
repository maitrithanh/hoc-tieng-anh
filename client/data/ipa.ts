export const ipaGroups = [
  {
    id: "vowels",
    title: "Nguyên âm đơn",
    sounds: [
      ["ɪ", "lip", "lɪp"], ["iː", "leaf", "liːf"], ["e", "neck", "nek"], ["æ", "bag", "bæɡ"],
      ["ɒ", "rock", "rɒk"], ["ɔː", "dawn", "dɔːn"], ["ʌ", "luck", "lʌk"], ["ɑː", "arm", "ɑːm"],
      ["ʊ", "took", "tʊk"], ["uː", "boot", "buːt"], ["ɜː", "turn", "tɜːn"], ["ə", "supply", "səˈplaɪ"],
    ],
  },
  {
    id: "diphthongs",
    title: "Nguyên âm đôi",
    sounds: [
      ["eɪ", "gate", "ɡeɪt"], ["aɪ", "kite", "kaɪt"], ["ɔɪ", "soil", "sɔɪl"], ["əʊ", "rope", "rəʊp"],
      ["aʊ", "shout", "ʃaʊt"], ["ɪə", "near", "nɪə"], ["eə", "bare", "beə"], ["ʊə", "pure", "pjʊə"],
    ],
  },
  {
    id: "consonants",
    title: "Phụ âm",
    sounds: [
      ["p", "pack", "pæk"], ["b", "bat", "bæt"], ["t", "ten", "ten"], ["d", "desk", "desk"],
      ["k", "cold", "kəʊld"], ["ɡ", "gift", "ɡɪft"], ["f", "fast", "fɑːst"], ["v", "vet", "vet"],
      ["θ", "thin", "θɪn"], ["ð", "then", "ðen"], ["s", "seal", "siːl"], ["z", "zone", "zəʊn"],
      ["ʃ", "shell", "ʃel"], ["ʒ", "vision", "ˈvɪʒən"], ["h", "hat", "hæt"], ["tʃ", "chop", "tʃɒp"],
      ["dʒ", "jam", "dʒæm"], ["m", "map", "mæp"], ["n", "net", "net"], ["ŋ", "sing", "sɪŋ"],
      ["l", "light", "laɪt"], ["r", "red", "red"], ["j", "yard", "jɑːd"], ["w", "wet", "wet"],
    ],
  },
] as const;

export const ipaListeningPairs = [
  { words: [["ship", "ʃɪp"], ["sheep", "ʃiːp"]], answer: 1, focus: ["ɪ", "iː"] },
  { words: [["full", "fʊl"], ["fool", "fuːl"]], answer: 0, focus: ["ʊ", "uː"] },
  { words: [["pen", "pen"], ["pan", "pæn"]], answer: 1, focus: ["e", "æ"] },
  { words: [["luck", "lʌk"], ["lock", "lɒk"]], answer: 0, focus: ["ʌ", "ɒ"] },
  { words: [["tin", "tɪn"], ["thin", "θɪn"]], answer: 1, focus: ["t", "θ"] },
  { words: [["rice", "raɪs"], ["lice", "laɪs"]], answer: 0, focus: ["r", "l"] },
  { words: [["sip", "sɪp"], ["zip", "zɪp"]], answer: 1, focus: ["s", "z"] },
  { words: [["chin", "tʃɪn"], ["shin", "ʃɪn"]], answer: 0, focus: ["tʃ", "ʃ"] },
] as const;
