
// Problem 5: Remove Duplicates from an Array

function removeDuplicates(arr) {
    let unique = [];
    for (let num of arr) {
        if (!unique.includes(num)) {
            unique.push(num);
        }
    }
    return unique;
}


// console.log(removeDuplicates([1, 2, 3, 1, 4, 2, 4])); // Output: [1, 2, 3, 4]