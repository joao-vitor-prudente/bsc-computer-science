# Midterm Coursework

## Question 1

#### 1.A. Let S mean "the service is available", A mean "the API is running" and D mean "the database is running". Express "The service is available if and only if both the API and the database are running" in propositional logic.

$S \iff A \land D$

#### 1.B. A developer argues: "If a user has administrator access, the user can edit settings. This user can edit settings; therefore, this user has administrator access." Determine whether the reasoning is logically valid. Use propositional symbols and a counterexample or truth values to justify your answer.

$$
\text{Let }A=\text{has administrator access}\\
\text{Let }S=\text{can edit settings} \\
\text{prove that } (A \implies S) \text{ and } (S \implies A) \text{ have equivalent truth tables}
$$

| A   | S   | $A \implies S$ | $S \implies A$ |
| --- | --- | -------------- | -------------- |
| T   | T   | T              | T              |
| T   | F   | F              | T              |
| F   | T   | T              | F              |
| F   | F   | T              | T              |

$$
\text{The tables are not equal, therefore the reasoning is not logically valid}
$$

#### 1.C. Translate into first-order logic: "Every course has at least one enrolled student who has submitted every assignment belonging to that course." Define the predicates and domains used.

$$
\forall c \in Courses,\ \exists s \in Students \mid
\left(
enrolled(s,c) \land
\forall a \in Assignments,\
\left(belongsTo(a,c) \rightarrow submitted(s,a)\right)
\right)
$$

## Question 2

#### 2.A. Using a direct proof, show that the sum of the squares of any two odd integers leaves a remainder of 2 when divided by 8.

$$
\text{Show that: }(2a+1)^2+(2b+1)^2=8c+2\\
4a^2+4a+1+4b^2+4b+1=8c+2\\
4(a^2+a+b^2+b)=8c\\
a^2+a+b^2+b=2c\\
$$

$$
lemma: even(n)=true \implies even(n^2)=true\\
proof: (2a)^2=4a^2=2b\\
$$

$$
lemma: odd(n)=true \implies odd(n^2)=true\\
proof: (2a+1)^2 = 4a^2+4a+1 = 2(2a^2+2a)+1 = 2b+1\\
$$

| $a$ | $b$ | $a^2$ | $b^2$ | $a^2+a+b^2+b$ |
| --- | --- | ----- | ----- | ------------- |
| E   | E   | E     | E     | E             |
| E   | O   | E     | O     | E             |
| O   | E   | O     | E     | E             |
| O   | O   | O     | O     | E             |

$$
\therefore a^2+a+b^2+b=2c\\\
\therefore (2a+1)^2+(2b+1)^2=8c+2
$$

#### 2.B. Disprove the statement "For every integer n, if n2 is divisible by 4, then n is divisible by 4." Give a counterexample and explain why it works.

$$
\text{Let }n=2, n^2=4\\
4 \mid 4 \land 2\nmid 4\\
\therefore n=2 \text{ is a counter example}
$$

#### 2.C. Prove by contradiction that there is no smallest positive rational number.

$$
\text{Assume } \frac{a}{b} \text{ to be the smallest positive rational number} \\
\frac{a}{b+1} < \frac{a}{b} \\
\therefore \frac{a}{b} \text{ is not the smallest positive rational number (contradiction)}\\
\therefore \nexists n \in \mathbb{Q}^+ \mid \forall k \in \mathbb{Q}^+, n < k
$$

## Question 3

#### 3.A. A seven-character code uses only A, B, C, and D. Exactly two characters must be A, and they must not be adjacent. How many codes are possible? Explain your counting approach.

$\text{Possibilities for invalid positions of A's: } 6\\$
$\text{Total Possibilities for positions of A's: } \binom{7}{2} = 21\\$
$\text{Possibilities for valid positions: } 21-6=15\\$
$\text{Possibilities for other numbers: } 3^5=243\\$
$\text{All possibilities: } 243*21=5103\\$

#### 3.B. In a group of 120 students, 55 study Python, 46 study Java, and 38 study C++. 18 study both Python and Java, 15 study both Python and C++, and 12 study both Java and C++; 6 study all three. How many students study none of languages? Use the inclusion–exclusion principle and show your calculations.

$$
\mid P \mid = 50\\
\mid J \mid = 46\\
\mid C \mid = 38\\
\mid P \cap J \mid = 18\\
\mid P \cap C \mid = 15\\
\mid J \cap C \mid = 12\\
\mid P \cap J \cap C\mid = 6\\
\mid P \cup J \cup C\mid = 50+46+38-18-15-12+6=95\\
\text{Answer: }120-95=25
$$

## Question 4

#### 4.A. Consider the DFA below. Its initial state is q₀, and its only accepting state is q₂. State the language it accepts, and determine whether it accepts each string 1100, 0011, and 1010. Explain your reasoning.

| State | Input 0 | Input 1 |
| ----- | ------- | ------- |
| q₀    | q₁      | q₀      |
| q₁    | q₁      | q₂      |
| q₂    | q₂      | q₂      |

$$
\text{After reaching }q_2\text{, cannot get out}\\
\text{To reach }q_2\text{ must reach }q_1\text{, then any number of 0, followed by 1}\\
\text{To reach }q_1\text{, any number of 1, followed by a 0}\\
L=1*.0.0*.1.{0,1}*\\
1100= q_0 \to q_0 \to q_0 \to q_1 \to q_1 = rejected \\
0011= q_0 \to q_1 \to q_1 \to q_2 \to q_2 = accepted \\
1010= q_0 \to q_0 \to q_1 \to q_2 \to q_2 = accepted \\
$$

#### 4.B. Construct a complete DFA over {0,1} that accepts all binary strings containing exactly two occurrences of 1. Give its transition table or state diagram, identify the initial and accepting states, and explain the purpose of any dead state.

| State | Input 0 | Input 1 |
| ----- | ------- | ------- |
| $q_0$ | $q_0$   | $q_1$   |
| $q_1$ | $q_1$   | $q_2$   |
| $q_2$ | $q_2$   | $q_3$   |
| $q_3$ | $q_3$   | $q_3$   |

$F=q_2$

$$
\text{when it finds the first 1 it goes from } q_0 \text{ to } q_1\\
\text{when it finds the second 1 it goes from } q_1 \text{ to } q_2\\
\text{when it finds the third 1 it goes from } q_2 \text{ to } q_3\\
$$

#### 4.C. Use the pumping lemma to prove that 𝐿 = {0n1m| n > m ≥ 0} is not regular. State the pumping conditions and explain why your argument covers every permitted decomposition.

$$
s=0^{p+1}.1^p \\
|xy| \leq p \implies  |xy|=0^n \land y = 0^k \mid 1 \leq k \leq p  \\
\therefore x=0^a, y=0^k, z=0^{p+1-a-k}.1^p \\
\text{Assume } i=0\\
\therefore xz = 0^a.0^{p+1-a-k}.1^p = 0^{p+1-k}.1^p \in L\\
k \geq 1 \implies p+1-k \leq p \text{ causing a contradiction}\\
\text{Therefore L cannot be regular}
$$

## Question 5

#### 5.A. Write a regular expression for all binary strings that begin with 1 and end with 0. Explain briefly why strings of length less than two are excluded.

$$
1.\{0,1\}^*.0 \\
\text{The first symbol must be 1}\\
\text{Followed by any combination of 1's and 0's}\\
\text{Followed by a 0}\\
\text{Since the first 1 and the last 0 are fixed, there cannot be any string shorter than 2 symbols}\\
$$

#### 5.B. Are the regular expressions (a + b) _ ab and (a + b) _ a(a + b) equivalent? Prove your answer or give a string that distinguishes them, explaining which language(s) contain it.

$$
\{a,b\}^*.a.b \text{ Captures any string that ends in 'ab'}\\
\{a,b\}^*.a.\{a,b\} \text{ Captures any string that ends in either 'aa' or 'ab'}
$$

#### 5.C. Prove that the union of any two regular languages is regular. You may use regular expressions or an automata-based argument.

$$
\text{Let } N_1=(Q_1,\Sigma,\delta_1,q_1,F_1) \text{ be an NFA for the regular language } L_1\\
\text{Let } N_2=(Q_2,\Sigma,\delta_2,q_2,F_2) \text{ be an NFA for the regular language } L_2\\
\text{We can define } N=(Q,\Sigma,\delta,q_0,F) \text{ where:}\\
Q=Q_1\cup Q_2\cup\{q_0\}\\
F=F_1\cup F_2\\
\text{The transition function preserves the transitions for both } N_1 \text{ and } N_2 \text{ and adds the following:}\\
q_0\xrightarrow{\varepsilon}\{q_1,q_2\}\\
\text{This transition makes it so the NFA can choose at the start to use either } \delta_1 \text{ or } \delta_2\\
\therefore L(N)=L(N_1)\cup L(N_2)
$$

## Question 6

#### 6.A. Strong induction: Prove that every integer n ≥ 8 can be written as 3a + 5b for some non-negative integers a and b. Explain the base cases and why they are sufficient for the induction step.

| base         | general                                       | domain covered                            |
| ------------ | --------------------------------------------- | ----------------------------------------- |
| $8=3*1+5*1$  | $8n = 3*n+5*n, \forall n \in \mathbb{N}$      | $\{n\in\mathbb{N}\mid n\equiv 0\pmod 8\}$ |
| $9=3*3+5*0$  | $9n = 3*3*n+5*0*n, \forall n \in \mathbb{N}$  | $\{n\in\mathbb{N}\mid n\equiv 1\pmod 8\}$ |
| $10=3*0+5*2$ | $10n = 3*0*n+5*2*n, \forall n \in \mathbb{N}$ | $\{n\in\mathbb{N}\mid n\equiv 2\pmod 8\}$ |
| $11=3*2+5*1$ | $11n = 3*2*n+5*1*n, \forall n \in \mathbb{N}$ | $\{n\in\mathbb{N}\mid n\equiv 3\pmod 8\}$ |
| $12=3*4+5*0$ | $12n = 3*4*n+5*0*n, \forall n \in \mathbb{N}$ | $\{n\in\mathbb{N}\mid n\equiv 4\pmod 8\}$ |
| $13=3*1+5*2$ | $13n = 3*1*n+5*2*n, \forall n \in \mathbb{N}$ | $\{n\in\mathbb{N}\mid n\equiv 5\pmod 8\}$ |
| $14=3*3+5*1$ | $14n = 3*3*n+5*1*n, \forall n \in \mathbb{N}$ | $\{n\in\mathbb{N}\mid n\equiv 6\pmod 8\}$ |
| $15=3*0+5*3$ | $15n = 3*0*n+5*3*n, \forall n \in \mathbb{N}$ | $\{n\in\mathbb{N}\mid n\equiv 7\pmod 8\}$ |

$$
\{n\in\mathbb{N}\mid n\equiv 0\pmod 8\}\cup\\
\{n\in\mathbb{N}\mid n\equiv 1\pmod 8\}\cup\\
\{n\in\mathbb{N}\mid n\equiv 2\pmod 8\}\cup\\
\{n\in\mathbb{N}\mid n\equiv 3\pmod 8\}\cup\\
\{n\in\mathbb{N}\mid n\equiv 4\pmod 8\}\cup\\
\{n\in\mathbb{N}\mid n\equiv 5\pmod 8\}\cup\\
\{n\in\mathbb{N}\mid n\equiv 6\pmod 8\}\cup\\
\{n\in\mathbb{N}\mid n\equiv 7\pmod 8\}=\mathbb{N}\\
\therefore \forall n>8 \in \mathbb{N}, n=3a+5b \mid a,b \in \mathbb{N}
$$

#### 6.B. Access-code counting: An eight-character code begins with an uppercase English letter. Each of the remaining seven characters may be an uppercase letter or a digit. How many such codes contain at least one digit? Explain why your counting method does not double-count codes.

$$
|Uppercase Chars| = 26\\
|digits| = 10\\
\text{All codes: } 26*(26+10)^7\\
\text{Codes that do not contain any digits: } 26^8\\
\text{Codes that contain at least one digit: } 26*(26+10)^7-26^8=26(36^7-26^7)
$$

#### 6.C. Consider the following DFA below has initial state 𝑞0 and accepting states 𝑞1 and 𝑞3. Using DFA minimization, identify the equivalent states and justify your reasoning. Construct the minimal DFA and explain why no further states can be merged. Finally, describe the language recognized by the resulting DFA

| State | Input 0 | Input 1 |
| ----- | ------- | ------- |
| $q_0$ | $q_1$   | $q_2$   |
| $q_1$ | $q_1$   | $q_2$   |
| $q_2$ | $q_3$   | $q_2$   |
| $q_3$ | $q_1$   | $q_2$   |

$$
\text{0 Equivalence: } \{q_0, q_2\}, \{q_1, q_3\}\\
\text{1 Equivalence: } \{q_0, q_2\}, \{q_1, q_3\}\\
$$

When two consecutive equivalences are true, by induction, the n'th equivalence is also true.

Since there is a single final state and a single non final state, no further states can be merged.

$$
DFA=(Q,\Sigma,\delta,q_{02},F)\\
Q=\{q_{02}, q_{13}\}\\
F=\{q_{13}\}\\
$$

| State    | Input 0  | Input 1  |
| -------- | -------- | -------- |
| $q_{02}$ | $q_{13}$ | $q_{02}$ |
| $q_{13}$ | $q_{13}$ | $q_{02}$ |

$$
L=\text{Strings ending in zero}
$$

#### 6.D. Evaluate a claim: A student says that (0 + 1)_00(0 + 1)_ describes all binary strings containing exactly two 0s. Explain why the claim is incorrect using two different counterexamples: one string wrongly included and one string wrongly excluded. Give a correct regular expression and explain why it works.

$$
R_1=\{0,1\}^*.0.0.\{0,1\}^*\\
L(R_1)=\text{All strings that contain '00' somewhere}\\
010 \notin L(R_1)\\
000 \in L(R_1)\\
R=1^*.0.1^*.0.1^*\\
L(R)=\text{All strings that contain exactly two 0's}
$$
