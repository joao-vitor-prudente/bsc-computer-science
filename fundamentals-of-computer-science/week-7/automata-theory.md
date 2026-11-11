# Automata teory

## Definitions

An alphabet is a non empty set of symbols

A sequence of symbols is a string

|s| is the length of s

$\sum^*$ is the set of all strings over $\sum$

A language is a collection of strings over an alphabet

$\sum^n$ is the set of all string |s| = n over $\sum$

## Finite automaton

have a finite set of states
have a finite alphabet
has a finite set of transitions encoded as states X aplphabet => states
has a initial state
has a set of accept states which is a subset of the states

### Example

automatic door

states = {open, closed}
initial state = closed
accept states = {closed}
alphabet = {someone at the door, nobody at the door}
transitions = {closed X someone at the door => open, open X nobody at the door => closed}