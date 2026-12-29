# Assignment

## Essence

Transform the text into a list of tokens, than for each kind of diagnostic, iterate through those tokens creating a diagnostic any time its condition is met. Then concatenate all diagnostics and sort them.

## Non-technical explanation

Firstly tokenize the text. This would consist of iterating through the characters of the text, keeping track of an array of tokens, the start of the current token and its accumulated value and checking for the its end to append it to the array of tokens and initialyzing the next token. The tokens may be a word, whitespace or punctuation.

After that, provide diagnostics based on the tokens array. This would consist of gathering each different type of diagnostic separately, than concatenating each diagnostic array and returning it sorted based on the start token of the diagnostic.

For sentence length diagnostics, iterate through the tokens keeping track of the start of the current sentence and the word count of the current sentence. On each word token the count is increaced. On each ponctuation that ends a sentence a diagnostic is appended if the count excedes the maximum and the count is reset.

For word repetition diagnostics, iterate through tokens, skipping non word tokens and word tokens that should allow repetition. For each token, iterate through all the tokens after it. A diagnostic is appended if it finds any equal to that token.

For alliteration diagnostics, iterate through the tokens. For each word token it searches for the next word token and compares their inital phonemes. A diagnostic is appended if their inital phonemes are equal.

## Data structures

A dynamic array was used for the collection of tokens and diagnostics, since, for both cases, the collection needed to change size while being dynamically created, and iterated through. A doubly linked list could also be used for both cases, since its cheaper to append items in a list than a dynamic array, however, the lack of locality of data makes iterating through lists slow in modern CPUs compared to arrays.

For tokens i used a discriminated union, having the kind of token as a discriminator and relevant member speicifc fields atached to each union member. The same goes for diagnostics. This data structure was chosen to make invalid states unrepresentable. Eg.: a word token with isSentenceEnding=true or a repetition diagnostic with sentenceLength=10.

## Improvements

1. The current algorithm for repeated words is O(n^2). By keeping a hashset of seen words makes the algorithm O(n), since lookup in a hashset is constant time.

2. In the algorithm for alliterations, keeping track of last seen word instead of searching for the next one would improve performance from O(n+n*m) which is equal to O(n*m) asymptotic behaviour, where m is the mean number of non word tokens between each word token, to O(n). However in a real life scenario, m would usually be a bit larger than 1 so it wouldn't make much difference. The greater improvement of this improvement would be in the simplicity of the algorithm.

3. Implementing the first and second improvements would make all tree diagnostic providers have the same structure (a simple loop that keeps track of some variables), meaning all should merge into a single loop, improving performance and simplifying the code
