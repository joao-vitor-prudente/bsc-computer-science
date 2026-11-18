function boubleSort(array) {
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length; j++) {
      if (array[j] > array[j + 1]) swap(array, j, j + 1);
    }
  }
}

function boubleSortOptimized(array) {
  let passes = 0;
  for (let i = 0; i < array.length - 1; i++) {
    passes++;
    let hasSwapped = false;
    for (let j = 0; j < array.length - i; j++) {
      if (array[j] > array[j + 1]) {
        swap(array, j, j + 1);
        hasSwapped = true;
      }
    }
    if (!hasSwapped) break;
  }
  console.log({ passes });
}

function swap(array, i, j) {
  const x = array[i];
  array[i] = array[j];
  array[j] = x;
}

const array = [1,2,3,1,4,5];
boubleSortOptimized(array);
console.log(array);
