---
title: "Implementing CP-ABE from Research Paper to Full-Stack App"
date: 2026-12-07
summary: "How I translated Bethencourt–Sahai–Waters and Lewko–Waters into Java 21, JPBC bilinear pairings, and hybrid AES encryption."
tags: [cryptography, java, spring-boot]
project: cp-abe
draft: false
---

<!-- Change `draft: true` to `draft: false` above when you're ready to publish. -->

In conventional encryption, sharing a file means encrypting it for specific recipients' public keys or trusting a server to enforce an access-control list. Ciphertext-Policy Attribute-Based Encryption (CP-ABE) bakes the access policy directly into the ciphertext.

## Why CP-ABE?

Add your motivation and plain-English explanation here.

## From math to Java (JPBC)

Walk through `setup`, `keygen`, `encrypt`, `decrypt`, and hybrid AES envelope encryption.

```java
// Paste or explain relevant snippets from Cpabe.java here
```

## Multi-Authority ABE extension

Cover `GlobalParameters`, `AuthorityPublicKey`, and `T(attribute)` mapping.
