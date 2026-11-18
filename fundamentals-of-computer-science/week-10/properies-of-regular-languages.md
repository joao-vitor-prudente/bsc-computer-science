# Properties of Regular Languages

## Closure properties
- The complement of a RL is also a RL
- The union of two RLs is also a RL
- The intersection of two RLs is also a RL
- The product of two RLs is also a RL
- The klneen star of a RL is also a RL

## Examples of Non Regular Languages
- $L=\{a^n.b^n|n\in\N\}$ - All languages where there is a number of a's followed by an equal number of b's
- $L=\{x.x|x\in\{a,b\}^*\}$ - All languages where a string is followed by it self
- $L=\{a^{n!}|n\in\N\}$ - All languages where a symbol is repeated n! times
- $L=\{x.x^R|x\in\{a,b\}^*\}$ - All palindromes
- $L=\{a^{n^2}|n\in\N\}$ - All languages where a symbol is repeated n^2 times
- $L=\{a^n|n\in\N\land n\ is\ prime\}$

By assuming a language is regular and showing that one of the closed operations on it with a known RL gives results in a known NRL, you can prove a language is not regular

## Pumping lemma
- If language is finite, it is regular
- If the input string 's' is larger than the number of states 'p', at least one state is visited more than once. This means there is tree parts x (before loop), y (loop), z (after loop)
- $s=x.y.z \land \forall i>0 x.y^i.z \in L$
- $\exists y |\ |x.y|\leq p$