export function add(numbers: string): number {
  if (!numbers) return 0;

  let delimiter = /,|\n/;
  let numbersString = numbers;

  if (numbers.startsWith('//')) {
    const delimiterEndIndex = numbers.indexOf('\n');
    if (delimiterEndIndex === -1) {
      throw new Error('Invalid custom delimiter format');
    }
    const customDelimiter = numbers.substring(2, delimiterEndIndex);
    delimiter = new RegExp(escapeRegExp(customDelimiter));
    numbersString = numbers.substring(delimiterEndIndex + 1);
  }

  const numberArray = numbersString.split(delimiter)
    .map(num => num.trim())
    .filter(num => num !== '')
    .map(num => parseInt(num, 10));
  
  // Checking for negative numbers
  const negativeNumbers = numberArray.filter(num => num < 0);
  if (negativeNumbers.length > 0) {
    throw new Error(`negative numbers not allowed: ${negativeNumbers.join(',')}`);
  }

  //  ignoring greater than 1000 number
  return numberArray.reduce((sum, num) => {
    return num <= 1000 ? sum + num : sum;
  }, 0);
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}