export function viewError(err: string | string[]) {
    if (Array.isArray(err)) {
        return err[0];
    } else {
        return err;
    }
}

export function capitalizeAfterSpace(text:string) {
    // Split the text into an array of words
    let words = text.split(' ');

    // Iterate through each word in the array
    for (let i = 0; i < words.length; i++) {
        // Capitalize the first letter of each word
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }

    // Join the capitalized words back into a single string
    return  words.join(' ');
}


export const formatNumberInput = (val:string) => {
    const sanitizedValue = val.replace(/[^0-9]/g, '');
    return  parseInt(sanitizedValue, 10).toLocaleString();
};

export function removeDuplicateFileExtensions(filename:string) {
    // Find the position of the last occurrence of "."
    const lastIndex = filename.lastIndexOf('.');

    // Check if there's a second occurrence of "."
    if (lastIndex !== -1 && filename.lastIndexOf('.', lastIndex - 1) !== -1) {
        // Remove the duplicate ".PDF" if found
        return filename.substring(0, lastIndex) + filename.substring(lastIndex + 4);
    }

    // If no duplicate ".PDF" found, return the original filename
    return filename;
}

export function truncateString(str:string, maxLength:number, suffix = '...') {
    if (str.length <= maxLength) {
        return str;
    }
    return str.substring(0, maxLength - suffix.length) + suffix;
}