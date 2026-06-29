function detectFirstOriginalLetter(str) {
    const stringLastElementIndex = str.length - 1;
    for(let i = 0; i <= stringLastElementIndex; i++){
        if (i === 1 && str[1] !== str[0] ) {
            return str[0];
        }

        if (
            (str[i-1] !== str[i] && str[i] !== str[i+1]) || 
            i === stringLastElementIndex
        ) {
            return str[i];
        }
    }
}

console.log('first', detectFirstOriginalLetter('aabbcdde'));
console.log('second', detectFirstOriginalLetter('aabbccdee'));
console.log('third', detectFirstOriginalLetter('aabbccm'));
console.log('third', detectFirstOriginalLetter('abbccm'));