/**
 * @typedef {Object} Interval
 * @property {number} from Inclusive starting index.
 * @property {number} to Exclusive ending index.
 */

/**
 * @typedef {Object} BaseToken
 * @property {Interval} characterInterval
 * @property {string} kind
 */

/**
 * @typedef {BaseToken} WordToken
 * @property {"word"} kind
 * @property {string} value
 */

/**
 * @typedef {BaseToken} WhitespaceToken
 * @property {"whitespace"} kind
 * @property {string} value
 */

/**
 * @typedef {BaseToken} PunctuationToken
 * @property {"punctuation"} kind
 * @property {string} value
 * @property {boolean} isSentenceEnding
 */

/** @typedef {WordToken | WhitespaceToken | PunctuationToken} Token */

/**
 * @typedef {Object} BaseDiagnostic
 * @property {Interval} tokenInterval
 * @property {string} kind
 */

/**
 * @typedef {BaseDiagnostic} SentenceTooLong
 * @property {"sentence_too_long"} kind
 * @property {number} sentenceLength
 */

/**
 * @typedef {BaseDiagnostic} Alliteration
 * @property {"alliteration"} kind
 * @property {Array<string>} suggestions
 */

/**
 * @typedef {BaseDiagnostic} Repetition
 * @property {"repetition"} kind
 * @property {Array<string>} suggestions
 */

/** @typedef {SentenceTooLong | Alliteration | Repetition} Diagnostic */

/**
 * Tokenizes text into words, whitespace and punctuation.
 *
 * @param {string} text The text to tokenize.
 * @returns {Array<Token>} The resulting tokens, with their character intervals.
 * @remarks The implementation of this function is outside of the scope of this assignment. It would consist of treversing the text character by character and using advanced language-specific processing capabilities to detect the end of a current token or the start of the next one (which in turn would also mean the end of the current one). The iteration would have to keep track of the current token to aggregate its value and the index of the character at the start of the token.
 * @remarks This should be in a different module and would have an external dependency on a linguistic library.
 */
function tokenizeText(text) {
  throw new Error("not implemented");
}

/**
 * Provides all diagnostics for a sequence of tokens.
 *
 * @param {Array<Token>} tokens The tokens to analyse.
 * @returns {Array<Diagnostic>} The resulting diagnostics sorted by starting token position.
 *
 * @example
 * const tokens = tokenizeText("This is an example.");
 * const diagnostics = provideDiagnostics(tokens);
 */
function provideDiagnostics(tokens) {
  const diagnostics = [];

  diagnostics.push(...provideSentenceLengthDiagnostics(tokens, 20));
  diagnostics.push(...provideRepetitionDiagnostics(tokens));
  diagnostics.push(...provideAlliterationDiagnostics(tokens));

  return sortDiagnostics(diagnostics);
}

/**
 * Identifies sentences exceeding the maximum allowed word count.
 *
 * @param {Array<Token>} tokens The tokens to analyse.
 * @param {number} maxSentenceLength The maximum number of words allowed per sentence.
 * @returns {Array<SentenceTooLong>} Diagnostics for sentences exceeding the limit.
 */
function provideSentenceLengthDiagnostics(tokens, maxSentenceLength) {
  const diagnostics = [];

  let startOfSentenceIndex = 0;
  let currentSentenceWordCount = 0;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (token.kind === "word") currentSentenceWordCount++;

    if (token.kind === "punctuation" && token.isSentenceEnding) {
      if (currentSentenceWordCount > maxSentenceLength) {
        diagnostics.push({
          kind: "sentence_too_long",
          sentenceLength: currentSentenceWordCount,
          tokenInterval: { from: startOfSentenceIndex, to: i + 1 },
        });
      }

      currentSentenceWordCount = 0;
      startOfSentenceIndex = i + 1;
    }
  }

  // if last sentence does not end with ponctuation
  if (currentSentenceWordCount > maxSentenceLength) {
    diagnostics.push({
      kind: "sentence_too_long",
      sentenceLength: currentSentenceWordCount,
      tokenInterval: { from: startOfSentenceIndex, to: tokens.length },
    });
  }

  return diagnostics;
}

/**
 * Identifies repeated words and provides synonyms as suggestions.
 *
 * @param {Array<Token>} tokens The tokens to analyse.
 * @returns {Array<Repetition>} Diagnostics for repeated words.
 */
function provideRepetitionDiagnostics(tokens) {
  const diagnostics = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.kind !== "word" || shouldAllowRepetition(token.value)) continue;
    for (let j = i + 1; j < tokens.length; j++) {
      const other = tokens[j];
      if (other.kind !== "word" || other.value !== token.value) continue;
      diagnostics.push({
        kind: "repetition",
        tokenInterval: { from: j, to: j + 1 },
        suggestions: provideSynonyms(token.value),
      });
    }
  }

  return diagnostics;
}

/**
 * Determines whether a word should be excluded from repetition diagnostics.
 *
 * @param {string} word The word to evaluate.
 * @returns {boolean} Whether repetition of the word should be allowed.
 * @remarks This implementation is outside of the scope of this assignment. It would consist of having a database with a table a table for words like "the", "to", "a", "in", etc. then querying the database for the existence of a given word.
 * @remarks This maybe should be an exernal dependency
 */
function shouldAllowRepetition(word) {
  throw new Error("not implemented");
}

/**
 * Provides synonyms for a given word.
 *
 * @param {string} word The word for which to find synonyms.
 * @returns {Array<string>} A list of suggested synonyms.
 * @remarks This implementation is outside of the scope of this assignment. It would consist of having a database with a table for words and a many to many relationship of words with itself, representing the synonym relations, then querying the database for the synonyms of the given word.
 * @remarks This should be an exernal dependency
 */
function provideSynonyms(word) {
  throw new Error("not implemented");
}

/**
 * Identifies consecutive words with matching initial phonemes.
 *
 * @param {Array<Token>} tokens The tokens to analyse.
 * @returns {Array<Alliteration>} Diagnostics for detected alliterations.
 */
function provideAlliterationDiagnostics(tokens) {
  const diagnostics = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.kind !== "word") continue;
    let otherIndex = i + 1;
    while (otherIndex < tokens.length && tokens[otherIndex].kind !== "word") {
      otherIndex++;
    }
    if (otherIndex >= tokens.length || tokens[otherIndex].kind !== "word") continue;
    const other = tokens[otherIndex];
    const tokenInitialPhoneme = extractInitialPhoneme(convertToIPA(token.value));
    const otherInitialPhoneme = extractInitialPhoneme(convertToIPA(other.value));
    if (tokenInitialPhoneme !== otherInitialPhoneme) continue;
    diagnostics.push({
      kind: "alliteration",
      tokenInterval: { from: otherIndex, to: otherIndex + 1 },
      suggestions: provideSynonyms(other.value),
    });
  }

  return diagnostics;
}

/**
 * Extracts the initial phoneme from an IPA transcription.
 *
 * @param {string} ipa The IPA transcription.
 * @returns {string} The initial phoneme.
 * @remakrs This implementation is outside of the scope of this assignment. It would consist of tokenizing the IPA representation based on the rules of the International Phonetic Alphabet to get the delimitations of each phoneme.
 * @remarks This should be an exernal dependency
 */
function extractInitialPhoneme(ipa) {
  throw new Error("not implemented");
}

/**
 * Converts a word into its IPA phonetic transcription.
 *
 * @param {string} word The word to transcribe.
 * @returns {string} The IPA transcription.
 * @remarks This implementation is outside of the scope of this assignment. It would consist of having a database of translations to map each word to its translation, then querying the translation for the given word.
 * @remarks This should be an exernal dependency
 */
function convertToIPA(word) {
  throw new Error("not implemented");
}

/**
 * Sorts diagnostics by their starting token index.
 *
 * @param {Array<Diagnostic>} diagnostics The diagnostics to sort.
 * @returns {Array<Diagnostic>} The sorted diagnostics.
 * @remarks Uses insertion sort.
 */
function sortDiagnostics(diagnostics) {
  for (let i = 1; i < diagnostics.length; i++) {
    for (let j = i; j > 0 && diagnostics[j].tokenInterval.from < diagnostics[j - 1].tokenInterval.from; j--) {
      swap(diagnostics, j, j - 1);
    }
  }

  return diagnostics;
}

/**
 * Swaps two elements in an array.
 *
 * @template T
 * @param {Array<T>} array The array containing the elements.
 * @param {number} index1 The index of the first element.
 * @param {number} index2 The index of the second element.
 * @returns {Array<T>} The modified array.
 */
function swap(array, index1, index2) {
  const x = array[index2];
  array[index2] = array[index1];
  array[index1] = x;

  return array;
}
