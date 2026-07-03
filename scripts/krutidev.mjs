// Kruti Dev 010 -> Unicode Devanagari converter.
// Cells that already contain Devanagari are returned unchanged (sheet is mixed).

const PAIRS = [
  // --- multi-char glyphs (must be tried before their single-char subsets) ---
  ['vks', 'ओ'], ['vkS', 'औ'], ['vkW', 'ऑ'], ['vk', 'आ'],
  ['bZ', 'ई'], [',s', 'ऐ'], [',S', 'ऐ'],
  ['{k', 'क्ष'], ['"k', 'ष'], ["'k", 'श'], ['Hk', 'भ'],
  ['/k', 'ध'], ['.k', 'ण'], ['[k', 'ख'], ['>k', 'झ'], ['?k', 'घ'], ['Fk', 'थ'],
  ['ks', 'ो'], ['kS', 'ौ'], ['iz', 'प्र'], ['Ø', 'क्र'], ['nZ', 'र्द'],
  // --- special conjunct singles ---
  ['J', 'श्र'], ['K', 'ज्ञ'], ['=', 'त्र'], ['|', 'द्य'], [')', 'द्ध'], ['«', 'त्त'],
  ['ç', 'प्र'], ['}', 'द्व'], ['æ', 'द्र'], ['Y', 'ल्'], ['è', 'ध'], ['ª', '्र'],
  ['T', 'ट्ठ'], ['+', '़'],
  ['C', 'ब्ल'], ['D', 'क्क'], ['I', 'प्त'], ['P', 'च्च'], ['R', 'त्त'], ['G', 'ङ्ग'],
  ['O', 'व्य'], ['X', 'ग्न'], ['¼', '('], ['½', ')'], ['ç', 'प्र'],
  // --- half consonants ---
  ['H', 'भ्'], ['/', 'ध्'], ['.', 'ण्'], ['[', 'ख्'], ['>', 'झ्'], ['?', 'घ्'], ['F', 'थ्'],
  ['U', 'न्'], ['L', 'स्'], ['E', 'म्'],
  // --- reph + ra-phala + halant ---
  ['Z', 'र्'], ['z', '्र'], ['~', '्'],
  // --- independent vowels ---
  ['Å', 'ऊ'], ['_', 'ऋ'], ['v', 'अ'], ['b', 'इ'], ['m', 'उ'], [',', 'ए'],
  // --- consonants ---
  ['d', 'क'], ['x', 'ग'], ['p', 'च'], ['N', 'छ'], ['t', 'ज'],
  ['V', 'ट'], ['B', 'ठ'], ['M', 'ड'], ['<', 'ढ'],
  ['r', 'त'], ['n', 'द'], ['u', 'न'], ['i', 'प'], ['Q', 'फ'], ['c', 'ब'], ['e', 'म'],
  [';', 'य'], ['j', 'र'], ['y', 'ल'], ['o', 'व'], ['l', 'स'], ['g', 'ह'],
  // --- matras ---
  ['k', 'ा'], ['f', 'ि'], ['h', 'ी'], ['q', 'ु'], ['w', 'ू'], ['`', 'ृ'],
  ['s', 'े'], ['S', 'ै'], ['a', 'ं'], ['¡', 'ँ'], ['%', 'ः'], ['W', 'ॅ'],
  // --- punctuation / misc ---
  ['@', '/'], ['&', '-'], [']', ','], ['A', '।']
]

// Longest keys first so multi-char glyphs win.
const SORTED = [...PAIRS].sort((a, b) => b[0].length - a[0].length)

const C = '[क-हक़-य़]'        // consonants (+ nukta forms)
const CLUSTER = `(?:${C}्)*${C}़?`     // (half-consonant)* base (+nukta)
const MATRAS = '[ा-ौंःँॢॣ़]*'

const I_MATRA_RE = new RegExp(`ि(${CLUSTER})`, 'g')
const REPH_RE = new RegExp(`(${CLUSTER}${MATRAS})र्`, 'g')

export function krutiToUnicode(input) {
  if (input == null) return ''
  let s = String(input)
  if (!s.trim()) return ''
  // Skip only cells that are already pure Unicode (no Kruti latin to convert).
  // Mixed cells DO get converted — existing Devanagari passes through since all
  // mapping keys are Latin/symbols.
  if (!/[A-Za-z]/.test(s)) return s.trim()

  for (const [k, v] of SORTED) s = s.split(k).join(v)

  // reorder the short-i matra (typed before its cluster) to after it
  s = s.replace(I_MATRA_RE, '$1ि')
  // reorder reph (र्) to before the consonant cluster it caps
  s = s.replace(REPH_RE, 'र्$1')

  return s.trim()
}

// ---- self-test ----
if (process.argv[1] && process.argv[1].endsWith('krutidev.mjs')) {
  const cases = [
    [';kfpdk', 'याचिका'],
    ['fo/kku lHkk lfpoky;', 'विधान सभा सचिवालय'],
    ['yksd fuekZ.k foHkkx', 'लोक निर्माण विभाग'],
    ['iapk;rh jkt foHkkx', 'पंचायती राज विभाग'],
    ['uxj fodkl foHkkx', 'नगर विकास विभाग'],
    ['ÅtkZ foHkkx', 'ऊर्जा विभाग'],
    ['jktLo foHkkx', 'राजस्व विभाग'],
    ['x`g foHkkx', 'गृह विभाग'],
    ['ifjogu foHkkx', 'परिवहन विभाग'],
    ['xzkE; fodkl foHkkx', 'ग्राम्य विकास विभाग'],
    ['vH;kosnu', 'अभ्यावेदन'],
    ["f'k{kk", 'शिक्षा'],
    ["vkokl ,oa 'kgjh fu;kstu foHkkx", 'आवास एवं शहरी नियोजन विभाग'],
    ['o"kZ', 'वर्ष'],
    ['xzkg~;', 'ग्राह्य'],
    ['fuLrkfjr', 'निस्तारित'],
    ["ek/;fed f'k{kk foHkkx", 'माध्यमिक शिक्षा विभाग'],
    ["csfld f'k{kk foHkkx", 'बेसिक शिक्षा विभाग']
  ]
  let pass = 0
  for (const [raw, exp] of cases) {
    const got = krutiToUnicode(raw)
    const ok = got === exp
    if (ok) pass++
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${JSON.stringify(raw)}\n      got: ${got}\n      exp: ${exp}`)
  }
  console.log(`\n${pass}/${cases.length} passed`)
}
