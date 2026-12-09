---
title: "Implementing CP-ABE from Research Paper to Full-Stack App"
date: 2026-12-07
summary: "How I translated Bethencourt-Sahai-Waters and Lewko-Waters into Java 21, JPBC bilinear pairings, and hybrid AES encryption."
tags: [cryptography, java, spring-boot]
project: cp-abe
draft: true
---

The access policy passed. The file still wouldn’t decrypt.

I was looking at two results from the same Java request. My ciphertext-policy attribute-based encryption code said the attributes in the private key satisfied the policy. A few lines later, AES threw a `BadPaddingException`. I started comparing the bytes of the secret I had generated during encryption with the bytes I got back during decryption. Until that point, I’d been asking whether the user had the right attributes. Now I had a second question. Had the math actually recovered the same secret?

This was my first attempt at implementing a research paper. I picked _Ciphertext-Policy Attribute-Based Encryption_, by John Bethencourt, Amit Sahai, and Brent Waters, because I found the idea interesting and the work was outside my comfort zone. The cryptography was new to me, as was the stack. My way into the paper was to understand the four operations at a high level, then go back through them one at a time, translating equations into Java as I went. I used AI and online references to work through unfamiliar notation. Writing the code gave me a way to ask more precise questions of the paper. [Original paper, especially sections 3 and 4](https://web.cs.ucla.edu/~sahai/work/web/2007%20Publications/SSP2007.pdf)

Here’s the implementation in that same order, including the point where my application diverged from the construction. I used several combinations of attributes during development. I’ll use one example throughout so we can follow a single file all the way back to its original bytes. [Project repository](https://github.com/Atenamus/cp-abe)

## A file with a policy attached

Imagine a university storing a draft exam paper. The author wants anyone who holds **both** the computer science department attribute and the examiner role to be able to read it. The author can describe those conditions today without knowing the name of every examiner who might later qualify.

| Reader | Attributes issued to their private key | Intended result              |
| ------ | -------------------------------------- | ---------------------------- |
| Ananya | `department_CS`, `role_examiner`       | Recovers the file            |
| Ravi   | `department_CS`, `role_lecturer`       | Lacks the examiner attribute |
| Meera  | `department_math`, `role_examiner`     | Lacks the CS attribute       |

In a conventional web app, an endpoint might check those conditions and return the file. Once someone copies the file out of storage, that endpoint no longer mediates access to the copy. The paper asks how to carry the condition into the encrypted object itself. In CP-ABE, the encryptor puts the policy in the ciphertext. A trusted authority issues private keys containing cryptographic components for the attributes each reader holds.

That last sentence carries two assumptions. The authority must actually verify that Ananya is a CS examiner before issuing those attributes. And Ravi and Meera should gain nothing by pooling individual components from their two private keys. Their attributes collectively cover the policy, but neither was issued a qualifying key. We’ll see where the construction ties components to one issuance. The policy itself can be visible to someone holding the ciphertext. In this example even the words “CS examiner” could disclose something about the file.

[![A two-of-two access tree requires both the CS department and Examiner attributes to open the exam paper.](/blogs/cp-abe/01-exam-policy.svg)](/blogs/cp-abe/01-exam-policy.png)

_The same ciphertext can be evaluated against several independently issued private keys._

## Four operations, one shared setup

| Operation      | Inputs                                                  | Outputs                                                                                | Java entry point |
| -------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------- |
| Setup          | Pairing parameters and fresh randomness                 | Public parameters and an authority master secret                                       | `Cpabe.setup`    |
| Key generation | Public parameters, master secret, reader’s attributes   | One randomized, attribute-bearing private key                                          | `Cpabe.keygen`   |
| Encryption     | Public parameters and an access policy                  | An ABE ciphertext and, in my application, a fresh secret for the file-encryption layer | `Cpabe.encrypt`  |
| Decryption     | Public parameters, ABE ciphertext, reader’s private key | A candidate for the original secret if the access tree can be satisfied                | `Cpabe.decrypt`  |

Setup is shared infrastructure. Key generation and encryption can proceed independently after setup. An author can encrypt a file before Ananya receives her key. Her key must come from the same setup and carry qualifying attributes. Decryption brings the two paths back together. That makes it the first place where several individually plausible outputs have to agree.

The project’s React interface handles files, keys, and policies. Spring Boot coordinates uploads, storage, and responses. Underneath it, `Cpabe.java` handles the group arithmetic using the Java Pairing-Based Cryptography library (JPBC). The controller bridges the two layers by converting a mathematical object into bytes for AES. A successful HTTP request, a satisfied policy, a correctly recovered group element, and a byte-identical file are four different observations. [Core implementation](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/main/java/com/atenamus/backend/Cpabe.java) · [File controller](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/main/java/com/atenamus/backend/controller/CpabeController.java)

[![Setup supplies the public parameters for encryption and key issuance. The resulting ciphertext and private key meet at decryption.](/blogs/cp-abe/02-four-operations.svg)](/blogs/cp-abe/02-four-operations.png)

_Encryption and key issuance can happen in either order under the same setup._

## 1. Setup gives every later equation the same vocabulary

Three kinds of values appear repeatedly in the implementation. A scalar is an integer modulo a large prime; JPBC exposes the scalar field as `Zr`. Source groups hold elements such as generators and attribute components; the code uses `G1` and `G2`. A target group, `GT`, holds the result of a _pairing_. The operation we need from a pairing is bilinearity:

$$
e(g^a,(g')^b)=e(g,g')^{ab}.
$$

You can put an exponent on either input and account for it in the output. Decryption uses this identity to make independently generated terms cancel. I’ll use $g$ for the code’s `pub.g`, $g'$ for `pub.gp`, and $E=e(g,g')$ to keep the equations short. The paper presents a symmetric pairing. The implementation uses JPBC Type A symmetric parameters, with two sampled generator values. This distinction matters when mapping the paper’s $g$ to actual fields in the code.

Setup samples secret scalars $\alpha$ and $\beta$, with $\beta$ invertible wherever we divide by it. Among the public values it constructs are

$$
h=g^\beta,\qquad f=g^{1/\beta},\qquad E^\alpha=e(g,(g')^\alpha).
$$

The authority keeps $\beta$ and $(g')^\alpha$ as master secret material. The encryptor will use $h$ and $E^\alpha$; the authority will use its secret to personalize private keys. The public parameters include $f$, although the basic file round trip described here doesn’t need to consume every public field.

The paper can express $h=g^\beta$ in a few characters. In JPBC, ownership matters too. Methods such as `powZn` and `mul` mutate their receiver. The code duplicates `pub.g` before exponentiating it to produce `pub.h`. Otherwise later equations could silently receive a modified generator. An equation describes a value; a Java implementation also has to decide which object may change.

## 2. Key generation binds a reader’s attributes together

For Ananya, the authority generates one fresh scalar $r$ for her entire key, then a fresh $r_j$ for each attribute $j$. Let $H(j)$ map the attribute’s canonical string to a source-group element. Her private key contains a shared component

$$
D=(g')^{(\alpha+r)/\beta}
$$

and, for each issued attribute, the pair

$$
D_j=(g')^r H(j)^{r_j},\qquad D'_j=g^{r_j}.
$$

For the exam example there are two such pairs. The same $r$ appears in both, while each pair has its own $r_j$. A second key issued to another reader gets fresh randomness even if it contains exactly the same attribute names.

This explains why the code calls `keygen` once with the full attribute list. Later, the contribution from each matching leaf must contain the _same reader-specific_ $r$. Borrowing a component from Meera brings her key’s randomness along with it. Merely assembling the right strings from different keys doesn’t give the algebra the consistent terms it needs. This is the intuition behind collusion resistance in the paper. The security argument belongs to the construction under its assumptions; a portfolio implementation needs its own engineering review.

Attribute spelling matters before any of that math begins. The project converts expressions such as `department = CS` into tokens such as `department_CS`. The encryptor and issuer need the same representation. A case change or a change in how spaces are normalized can yield a different string and therefore a different attribute. In a deployed authority, I’d make that vocabulary explicit and version it alongside the issuer’s parameters. [Policy parser](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/main/java/com/atenamus/backend/util/PolicyParser.java)

## 3. Encryption turns an access tree into secret shares

The file author enters a policy equivalent to `department_CS and role_examiner`. My parser converts infix expressions to postfix. In this case the result is `department_CS role_examiner 2of2`. A stack-based parser reads the two leaves and combines them into a node requiring two of its two children. An OR node with two children would require one of two. Larger threshold nodes generalize the same representation.

The encryptor samples a fresh scalar $s$ for this ciphertext. Each node $x$ gets a polynomial $q_x$ of degree $k_x-1$, where $k_x$ is its threshold. At the root, $q_{root}(0)=s$. At any child, its polynomial’s constant term is the parent polynomial evaluated at the child’s position. The code numbers those positions starting at **one**. Zero is reserved for the value we want to reconstruct. The Java array storing those same children starts at **zero**. Both conventions are correct, and keeping them straight will matter during decryption.

### A two-of-two gate you can calculate by hand

Work modulo 17 for this illustration. Let the root secret be 5, and choose the degree-one polynomial $q(x)=5+3x$. Child 1 receives $q(1)=8$. Child 2 receives $q(2)=11$. Given the values at positions 1 and 2, the interpolation weights for position 0 are 2 and −1:

$$
q(0)=2q(1)-q(2)=2\cdot8-11=5\pmod{17}.
$$

One point alone is consistent with many lines and therefore many possible intercepts. Two distinct points fix the line. A one-of-two gate behaves differently: its degree-zero polynomial is constant, so either qualifying branch carries the value it needs. Real ciphertexts contain group elements derived from shares. The tiny scalars above are an arithmetic illustration; the application doesn’t write “8” and “11” into the file as readable shares.

[![Two shares at (1, 8) and (2, 11) reconstruct the root secret 5 at x = 0 modulo 17.](/blogs/cp-abe/03-two-shares.svg)](/blogs/cp-abe/03-two-shares.png)

### What actually goes into the ABE ciphertext

The application samples a random target-group element $M$. This is the secret whose serialized bytes feed file encryption. To protect $M$, the encryptor forms

$$
\widetilde C=M\,E^{\alpha s},\qquad C=h^s.
$$

For a leaf $y$ whose attribute is $j$ and whose share is $q_y(0)$, it stores

$$
C_y=g^{q_y(0)},\qquad C'_y=H(j)^{q_y(0)}.
$$

The ciphertext carries the access tree, those per-leaf components, and the two values at the top. The public value $E^\alpha$ lets anyone form the mask $(E^\alpha)^s$ when encrypting. The hard part for a reader is recovering the matching factor from the ciphertext after the encryptor’s fresh $s$ is gone. [Encryption and recursive share distribution](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/main/java/com/atenamus/backend/Cpabe.java)

This is also why the implementation uses hybrid encryption. A PDF is an arbitrary sequence of bytes. The ABE construction naturally protects a group element. My controller therefore encrypts the file bytes with AES and uses CP-ABE for the small secret at the boundary between the two systems. Adding pages to a PDF increases the symmetric-encryption work. Adding leaves to the policy increases the number of ABE components. Those are different scaling costs.

## 4. Decryption has to recover a value

Ananya supplies the encrypted file and her private key. The code first traverses the tree and marks leaves with matching attributes. A threshold node is satisfiable when enough of its children are satisfiable. For Ravi, the root of the exam policy fails at this stage. For Ananya, both leaves match, so the code can select branches for reconstruction.

There is a sound engineering reason to choose branches carefully. A one-of-two node might accept either a single matching leaf or a much larger subtree. Pairings cost work, so the implementation tries to choose a satisfying set with few leaves. Whichever branches it chooses, their _identities and positions_ must survive that optimization.

### At each leaf, the attribute-specific randomness cancels

For a selected leaf, write $u=q_y(0)$. In the symmetric pairing used here, the code’s pairing ratio reduces to

$$
F_y=\frac{e(C_y,D_j)}{e(C'_y,D'_j)}
=\frac{e(g^u,(g')^r H(j)^{r_j})}{e(H(j)^u,g^{r_j})}
=E^{ru}.
$$

The two factors involving $H(j)$ and $r_j$ cancel. What survives contains precisely the share $u$ and Ananya’s common key randomness $r$. A textual attribute match identified which components to use; this calculation produces the value her matching component contributes.

### At the root, shares combine in the exponent

For our two children, the same weights from the modulo-17 example now act as exponents. If the leaf results are $F_1=E^{r q(1)}$ and $F_2=E^{r q(2)}$, then

$$
F_{root}=F_1^2 F_2^{-1}
=E^{r(2q(1)-q(2))}=E^{rs}.
$$

This is the part of the paper that made `lagrangeCoef` and the recursive tree walk click for me as an implementation problem. We know the selected children’s positions, so we can calculate the interpolation coefficients. We can combine group elements raised to those coefficients without extracting their hidden exponents. For a nested tree, each qualifying internal node does the equivalent calculation for its own children until a value reaches the root.

One last pairing links this root result to the authority’s setup:

$$
e(C,D)=e\!\left(g^{\beta s},(g')^{(\alpha+r)/\beta}\right)=E^{(\alpha+r)s}.
$$

The recovered element is therefore

$$
M'=\frac{\widetilde C\,F_{root}}{e(C,D)}
=\frac{M\,E^{\alpha s}E^{rs}}{E^{(\alpha+r)s}}=M.
$$

Now the success condition is precise. A satisfied tree tells the program it can _attempt_ that calculation. Correct reconstruction gives $M'=M$. Compatible serialization and key derivation must then give AES the same key bytes on both sides. Finally, decryption must return the uploaded file byte for byte. Each equality is separately testable.

[![Leaf results combine with weights 2 and -1 at the root, allowing decryption to recover the group element used by the AES layer.](/blogs/cp-abe/04-reconstruction.svg)](/blogs/cp-abe/04-reconstruction.png)

_The policy check selects the work. The pairings and interpolation produce the secret._

## The exception that made me inspect both sides

On March 16, the decryption path read an encrypted payload and a serialized CP-ABE structure, restored the private key, and called `cpabe.decrypt`. On success it serialized `result.key` and supplied the bytes to AES. The code logged the key-byte length and a hash, which gave me something to compare with the encryption side. A matching length tells you very little about two secrets. A differing hash, on the other hand, immediately tells you the byte arrays differ. A direct equality check in an isolated test gives a stronger answer and avoids logging key material. [March 16 decryption implementation](https://github.com/Atenamus/cp-abe/commit/b6be38f088c2132f048f8f223e091b7ba840bda6)

What I remember is that the policy passed, AES reported a padding error, and I compared the key material across the two stages. A padding exception alone can’t tell you which earlier operation went wrong. AES sees ciphertext and a candidate key. It has no idea that a policy parser, a polynomial, or a pairing ever existed.

On March 17 I changed the file format to retain the original symmetric key material. On a successful policy check, the decrypt path passed those saved bytes to AES. The same commit changed the AES helper from deriving a key with a seeded generator to taking 16 bytes of input, padding shorter input with zeros. That history matters because two variables changed together. It records how I got past the failure, but it doesn’t isolate a single mathematical cause for the original run. [March 17 diff](https://github.com/Atenamus/cp-abe/commit/8b7af88f472365f1d3012f169b5df3eb30046a50)

There was a useful diagnostic idea inside that change: try the original secret and see whether the symmetric layer can recover the file. Today I’d do that **in memory, inside a test**. Persisting the diagnostic value in the encrypted artifact changes the security properties of every file produced that way.

### A reconstruction bug I found when revisiting the code

The historical and later versions of `pickSatisfyMinLeaves` contain a concrete indexing error. The routine computes the cost of each child as the minimum number of leaves needed to satisfy it. It then adds each child’s **cost** to a list. Its comparator and selection loop read the entries in that list as **array indexes**.

| For the exam policy   | First child | Second child |
| --------------------- | ----------: | -----------: |
| Java array index      |           0 |            1 |
| Polynomial position   |           1 |            2 |
| Minimum leaves needed |           1 |            1 |

Now trace the loop. It builds the list `[1, 1]`. When the selection code interprets those entries as Java indexes, both point at the second child. The selected polynomial positions can become `[2, 2]`. Both attributes passed the earlier policy check, yet reconstruction has lost the first child’s contribution entirely. Going back to the toy line, knowing $(2,11)$ twice does nothing to determine the intercept. [Branch-selection routine](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/main/java/com/atenamus/backend/Cpabe.java#L296-L333)

This explains a specific way the observed symptom can arise. I tested several policies, and I don’t have a preserved failing input and key pair from the original session. I can demonstrate the indexing error by tracing the source; I can’t identify it as the sole cause of that historical exception. The correction I’d make is to retain distinct child indexes, filter to satisfiable children, sort those indexes by the cost of the child they reference, and convert to one-based polynomial positions only when recording the selected branches.

[![Correct selection uses child positions 1 and 2. Selecting position 2 twice loses a distinct share.](/blogs/cp-abe/05-child-selection.svg)](/blogs/cp-abe/05-child-selection.png)

_Two leaves can have the same cost. They still represent different shares._

## What the current file format actually guarantees

An April change switched the decrypt controller back to using the element reconstructed by CP-ABE. It also fixed serialization of timestamps and key-expiry data. Meanwhile the encryption path in the reviewed revision still writes the original symmetric key material into the file. The writer’s parameter name suggests it receives an encrypted AES key; tracing the caller shows it receives a copy of the serialized original secret. Reviewing one method in isolation would miss that distinction. [April decryption diff](https://github.com/Atenamus/cp-abe/commit/cd676e62be653bd9c0a5b68215025e69546e76d1) · [Container writer](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/main/java/com/atenamus/backend/util/FileUtil.java) · [Controller that supplies the bytes](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/main/java/com/atenamus/backend/controller/CpabeController.java)

**That extra field breaks the intended confidentiality of the single-authority file format.** The current controller can follow the right decryption path while the serialized artifact still contains the material needed for symmetric decryption independently of the policy. The paper’s security argument applies to its specified ciphertext. Adding secret material to the container takes the artifact outside that argument.

The AES helper has another detail worth following all the way down the call stack. The later decryption controller sizes a buffer to 32 bytes, but the helper ultimately takes 16 bytes and initializes `AES/ECB/PKCS5Padding`. The effective key size is 128 bits. ECB also exposes repeated plaintext-block patterns and provides no authentication of the file contents. An authenticated file-encryption design would need a deliberate key derivation from the recovered secret, an authenticated mode such as AES-GCM with a unique nonce per key, and explicit handling of authentication failure. Changing the mode alone would leave the stored-secret issue intact. [AES helper](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/main/java/com/atenamus/backend/util/AESCoder.java) · [NIST specification for GCM](https://doi.org/10.6028/NIST.SP.800-38D)

[![The reviewed file stores symmetric key material beside the encrypted payload. The proposed envelope contains an ABE header, nonce, and authenticated payload.](/blogs/cp-abe/06-file-format.svg)](/blogs/cp-abe/06-file-format.png)

_Confidentiality depends on every field the writer emits._

## What I would test before trusting a revision

The repository has performance tests for the core operations. In its decryption benchmark, the code calls `decrypt` and measures execution, but the relevant path doesn’t assert equality between the reconstructed element and the original one. A benchmark can therefore report a duration for a wrong answer. I’d make the following checks prerequisites for interpreting its timings. [Performance test](https://github.com/Atenamus/cp-abe/blob/e3076e6/backend/src/test/java/com/atenamus/backend/performance/CpabePerformanceTest.java)

| Check                          | Assertion that would mean something                                                                                                                                                                 |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Single matching leaf           | An issued key for A recovers the exact original group element under policy A. This exercises the leaf pairing without interpolation.                                                                |
| Two-of-two policy              | An A+B key under A AND B selects two distinct child positions and recovers the original element. A-only and B-only keys fail.                                                                       |
| One-of-two and nested policies | Either qualifying branch under A OR B works on its own. Under (A AND B) OR C, both valid routes independently recover the same secret.                                                              |
| Two readers                    | Independently issued keys with the same authorized attributes each succeed. Combining partial attribute components from separately issued keys fails to recover the original secret in the test.    |
| Serialization boundary         | Repeat the successful cases after writing and restoring the public parameters, private key and ciphertext. Compare the recovered element and its derived file key to the originals inside the test. |
| Full file round trip           | Encrypt and decrypt a binary fixture through the normal application entry points. Compare every byte, including zero bytes. Specify and test the expected treatment of an empty file.               |
| Revised envelope               | Check the writer against an explicit field schema. Verify that a modified authenticated payload is rejected and that no field contains the original secret or derived file key.                     |

I’d fix the selection logic first and exercise it with fresh keys over repeated runs. Then I’d remove stored secret material, introduce a versioned format, and keep legacy handling explicit. Existing files containing that material would need to be treated as exposed wherever copies may already exist. Re-encrypting a controlled copy can protect the replacement; it can’t change a copy someone already holds. I’d also review how the authority approves attributes, how it protects the master secret, and where private keys and plaintext travel. In this prototype, the backend receives files and handles decryption, which puts it inside the trust boundary.

## Where single-authority CP-ABE ends

At the start, I understood setup, key generation, encryption, and decryption as four steps I needed to implement. By the time I revisited the project, I had a more useful way to read them. Setup establishes values the other operations must share. Key generation binds attributes to one issuance. Encryption distributes one ciphertext secret across positions in a policy tree. Decryption has to bring those choices back together exactly. The most instructive line in the project is the one that hands the recovered bytes to AES. At that point, every upstream equation has made a concrete promise about the value in a Java variable.

There’s one assumption in the exam example I’d change next. A university department might certify that Ananya belongs to computer science, while an independent examination board certifies her examiner role. Who issues her key when neither organization should control both attributes? I started exploring that in the repository’s multi-authority implementation, adding global setup, authority setup, issuance, and encryption. The decryption endpoint was recorded as incomplete. That deserves its own article, starting with the hardest change in the model: making credentials from independent authorities work together for one legitimate reader while keeping different readers’ credentials from being pooled. [Authority setup](https://github.com/Atenamus/cp-abe/commit/85ff696) · [Multi-authority key generation and encryption](https://github.com/Atenamus/cp-abe/commit/31666b1) · [Decryption work](https://github.com/Atenamus/cp-abe/commit/fd3df82)
