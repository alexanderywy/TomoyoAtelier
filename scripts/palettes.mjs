// Shared roles, distinct inks. Wisteria keeps the paper close to Sakura Blossom's #FFFCFD.
export const wisteria = {
  type: 'light',
  paper: '#FDFCFF', panel: '#F8F5FC', sidebar: '#F5F0FA', bar: '#F1EBF8',
  rail: '#E9E1F3', tab: '#F1ECF7', hover: '#EAE3F3', active: '#E2D7F0',
  border: '#E1D9EC', edge: '#CABDDC', input: '#FFFDFF', line: '#F5F0FA',
  ink: '#40344F', muted: '#655975', quiet: '#756A83', lineNumber: '#8B7F9D',
  accent: '#725292', pressed: '#61417D', onAccent: '#FFFFFF', focus: '#9274B2',
  tint: '#A586CC', match: '#DFB25E', breakpoint: '#F9E4EF', execution: '#E8E4F9',
  keyword: '#904D75', fn: '#70479A', typeName: '#495C91', variable: '#40344F',
  property: '#7B4E73', parameter: '#614977', string: '#34695F', escape: '#2F6876',
  constant: '#8A542F', comment: '#736582', operator: '#705377', punctuation: '#635875',
  bad: '#A14261', warn: '#865722', good: '#356A5B', info: '#475F92', cyan: '#316772',
  debugBar: '#E4DCF3', shadow: '#3C2B561C',
  ansi: [
    '#3D334B', '#A14261', '#356A5B', '#865722', '#495C91', '#8E4D7E', '#316772', '#655975',
    '#756A83', '#AF4665', '#397669', '#935C2E', '#52669F', '#79559C', '#38717F', '#716482'
  ]
};

export const nocturne = {
  type: 'dark',
  paper: '#242334', panel: '#28273B', sidebar: '#2D2B41', bar: '#323047',
  rail: '#37334D', tab: '#2D2B40', hover: '#3B374F', active: '#494262',
  border: '#3D3953', edge: '#574F70', input: '#232133', line: '#2D2B41',
  ink: '#E4DEEE', muted: '#C2B9D4', quiet: '#ACA2BF', lineNumber: '#9489A7',
  accent: '#CEB7EB', pressed: '#E1CCF5', onAccent: '#30253F', focus: '#B29ACF',
  tint: '#B69BDC', match: '#DEBD77', breakpoint: '#483145', execution: '#3A3657',
  keyword: '#E6ABCC', fn: '#CEB7F4', typeName: '#ACBEEE', variable: '#E4DEEE',
  property: '#D9AFCD', parameter: '#D2C0E7', string: '#9DCFC0', escape: '#9CCBD5',
  constant: '#E7BC98', comment: '#AFA5C4', operator: '#D3B9DB', punctuation: '#C0B6D2',
  bad: '#F0A1B3', warn: '#E4C28E', good: '#9ACDB5', info: '#AFC4F3', cyan: '#94CBD5',
  debugBar: '#453C5A', shadow: '#0E0D1D66',
  ansi: [
    '#9E96AF', '#EBA3B6', '#9DC7B3', '#E0BF8D', '#ACBEEE', '#D5A8D3', '#94C6CF', '#DDD6EB',
    '#B3A9C5', '#F2B5C8', '#B4DBC2', '#EBD2AB', '#BED2FA', '#DEBFF0', '#ABDAE3', '#F2ECFB'
  ]
};

// Magnolia picks up the warm blush of the petals and the embroidered ribbon.
export const magnoliaDay = {
  ...wisteria,
  paper: '#FFFCFF', panel: '#FBF6FC', sidebar: '#F8F1F9', bar: '#F4ECF6',
  rail: '#EDE2F0', tab: '#F5EDF6', hover: '#EEE4F1', active: '#E8D9EC',
  border: '#E6D9E9', edge: '#D1BFD8', line: '#F8F1F9',
  accent: '#805687', pressed: '#6B436F', focus: '#A177A5', tint: '#BC91C0',
  keyword: '#944F70', fn: '#794D91', property: '#804E6D', typeName: '#545B91',
  string: '#3B685D', comment: '#77647D', debugBar: '#EDDFEF'
};

export const magnoliaNight = {
  ...nocturne,
  paper: '#282331', panel: '#2D2838', sidebar: '#322B3E', bar: '#383046',
  rail: '#3F344B', tab: '#322B3E', hover: '#44384E', active: '#52425E',
  border: '#463B50', edge: '#62516F', input: '#262030', line: '#322B3E',
  accent: '#DCBBE4', pressed: '#EAD1EE', focus: '#C69FCE', tint: '#C79FD1',
  keyword: '#E9AFC6', fn: '#D8B8EE', property: '#E3B3C9', typeName: '#B8BEED',
  string: '#A8D0BD', comment: '#B6A6BF', debugBar: '#4B3E59'
};
