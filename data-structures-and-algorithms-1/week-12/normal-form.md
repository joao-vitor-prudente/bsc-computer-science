1. Based on the following context-free grammar, draw a parse tree for this string: ‘abba’

$S \rightarrow aSA|BSa|ε \\ A \rightarrow bA|B \\ B \rightarrow aB|ε|aA$

```mermaid
flowchart TD
A(S) --> B[a]
A --> C[S]
A --> D[A]
C --> E[ε]
D --> F[b]
D --> G[A]
G --> H[b]
G --> I[A]
I --> J[B]
J --> K[a]
J --> L[B]
L --> M[ε]
```

2. Prove that the grammar in Question 1 is ambiguous. 
```mermaid
flowchart TD
A(S) --> B[a]
A --> C[S]
A --> D[A]
C --> E[ε]
D --> F[b]
D --> G[A]
G --> H[b]
G --> I[A]
I --> J[B]
J --> K[a]
J --> L[A]
L --> M[B]
M --> N[ε]
```
Also forms ABBA

3. Find a string that cannot be generated from the grammar in Question 1.

B

4. Prove that the following grammar is ambiguous:

$E \rightarrow E−E∣E/E∣a$

a-a/a

```mermaid
flowchart TD
A(E) --> B[E]
A --> C[-]
A --> D[E]
B --> E[a]
D --> F[E]
D --> G["/"]
D --> H[E]
F --> I[a]
H --> J[a]
```

```mermaid
flowchart TD
A(E) --> B[E]
A --> C["/"]
A --> D[E]
B --> F[E]
B --> G["-"]
B --> H[E]
D --> E[a]
F --> I[a]
H --> J[a]
```