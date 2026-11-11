function insertionSort(array) {
  for (let i = 1; i < array.length; i++) {
    let j = i;
    while (array[j - 1] > array[j] && j > 1) {
      j--;
    }
    swap(array, j - 1, j);
  }
}

function shift(array, i, j) {
  if (i <= j) return;
  const temp = array[i];
  for (let k = 0; k <= i - j - 1; k++) {
    array[i - k] = array[i - k - 1];
  }
  array[j] = temp;
}

const array = [1, 5, 3, 6, 2, 6, 8, 2];
insertionSort(array);
console.log(array);
