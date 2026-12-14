# Regular Grammar

A grammar has an alphabet and rules, rules are on the form of Var1 => Char.Var2
Ex.:
A => aB
B => aC
C => b

Starting at A, we get aB than expand B to aC, getting aaC, than expand C to b, getting aab

A variable can lead to more than one other variables, so many strings can be generated from a given grammar
Ex.:
A => aB
A => b
B => b

or:
A => aB|b
B => b

With this grammar we get {b, ab}