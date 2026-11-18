function insertionSort(array) {
  for (let i = 1; i < array.length; i++) {
    for (let j = i; j > 0 && array[j] < array[j - 1]; j--) {
      swap(array, j, j - 1);
    }
  }
  return array;
}

function swap(array, index1, index2) {
  var x = array[index2];
  array[index2] = array[index1];
  array[index1] = x;
  return array;
}

function shift(array, index1, index2) {
  if (index1 < index2) {
    return array;
  }
  var x = array[index1];
  for (var i = index1; i >= index2 + 1; i--) {
    array[i] = array[i - 1];
  }
  array[index2] = x;
  return array;
}

const array=[2,3,4,1,5]
shift(array,5-1,3-1)
shift(array,3-1,1-1)
console.log(array)
