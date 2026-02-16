export interface NumberResult {
  value: number;
  breakdown: string[];
}

export interface NumerologyResult {
  lifePath: NumberResult;
  expression: NumberResult;
  soulUrge: NumberResult;
  personality: NumberResult;
}

const PYTHAGOREAN_MAP: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

function isVowel(char: string): boolean {
  return VOWELS.has(char.toUpperCase());
}

function getLetterValue(char: string): number {
  const upper = char.toUpperCase();
  return PYTHAGOREAN_MAP[upper] || 0;
}

function reduceToSingleDigit(num: number, breakdown: string[]): number {
  let current = num;
  
  while (current > 9 && current !== 11 && current !== 22 && current !== 33) {
    const digits = current.toString().split('').map(Number);
    const sum = digits.reduce((a, b) => a + b, 0);
    breakdown.push(`${current} → ${digits.join(' + ')} = ${sum}`);
    current = sum;
  }
  
  if (current === 11 || current === 22 || current === 33) {
    breakdown.push(`Master number ${current} - reduction stops here`);
  }
  
  return current;
}

function calculateLifePath(dateString: string): NumberResult {
  const breakdown: string[] = [];
  const date = new Date(dateString);
  
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  
  breakdown.push(`Birth date: ${month}/${day}/${year}`);
  
  // Sum digits of each component
  const daySum = sumDigits(day);
  const monthSum = sumDigits(month);
  const yearSum = sumDigits(year);
  
  if (day > 9) {
    breakdown.push(`Day: ${day} → ${day.toString().split('').join(' + ')} = ${daySum}`);
  } else {
    breakdown.push(`Day: ${day}`);
  }
  
  if (month > 9) {
    breakdown.push(`Month: ${month} → ${month.toString().split('').join(' + ')} = ${monthSum}`);
  } else {
    breakdown.push(`Month: ${month}`);
  }
  
  const yearDigits = year.toString().split('').map(Number);
  breakdown.push(`Year: ${year} → ${yearDigits.join(' + ')} = ${yearSum}`);
  
  const total = daySum + monthSum + yearSum;
  breakdown.push(`Total: ${daySum} + ${monthSum} + ${yearSum} = ${total}`);
  
  const value = reduceToSingleDigit(total, breakdown);
  
  return { value, breakdown };
}

function sumDigits(num: number): number {
  let sum = 0;
  let current = num;
  while (current > 0) {
    sum += current % 10;
    current = Math.floor(current / 10);
  }
  return sum;
}

function calculateNameNumber(name: string, filterFn?: (char: string) => boolean): NumberResult {
  const breakdown: string[] = [];
  const cleanName = name.replace(/[^a-zA-Z\s]/g, '').toUpperCase();
  
  const letters = cleanName.split('').filter(char => {
    if (char === ' ') return false;
    return filterFn ? filterFn(char) : true;
  });
  
  if (letters.length === 0) {
    return { value: 0, breakdown: ['No valid letters found'] };
  }
  
  const letterValues = letters.map(char => ({
    char,
    value: getLetterValue(char),
  }));
  
  breakdown.push(`Letters: ${letterValues.map(lv => `${lv.char}=${lv.value}`).join(', ')}`);
  
  const sum = letterValues.reduce((acc, lv) => acc + lv.value, 0);
  breakdown.push(`Sum: ${letterValues.map(lv => lv.value).join(' + ')} = ${sum}`);
  
  const value = reduceToSingleDigit(sum, breakdown);
  
  return { value, breakdown };
}

export function calculateNumerology(fullName: string, birthDate: string): NumerologyResult {
  const lifePath = calculateLifePath(birthDate);
  
  const expression = calculateNameNumber(fullName);
  expression.breakdown.unshift('Expression (full name):');
  
  const soulUrge = calculateNameNumber(fullName, isVowel);
  soulUrge.breakdown.unshift('Soul Urge (vowels only):');
  
  const personality = calculateNameNumber(fullName, (char) => !isVowel(char));
  personality.breakdown.unshift('Personality (consonants only):');
  
  return {
    lifePath,
    expression,
    soulUrge,
    personality,
  };
}
