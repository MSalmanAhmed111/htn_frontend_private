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