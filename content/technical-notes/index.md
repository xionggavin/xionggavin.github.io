---
created: 2026-02-02
modified: 2026-12-19
title: Technical Notes
---

A curated archive of 114 self-contained mathematical derivations, theorem proofs, and algorithmic designs.

[[#Linear Algebra & Matrix Theory|Linear Algebra]] · [[#Real Analysis|Real Analysis]] · [[#Ordinary Differential Equations|ODEs]] · [[#Algorithms & Data Structures|Algorithms]] · [[#Measure Theory|Measure Theory]] · [[#Probability|Probability]]

### Linear Algebra & Matrix Theory

- [[technical-notes/006-matrix-pencils-invertibility|Non-invertibility of 2x2 Matrix Pencils]]
- [[technical-notes/008-transpose-operator-diagonalizability|Diagonalizability of the Transpose Map across Field Characteristics]]
- [[technical-notes/009-invariance-characteristic-polynomial|Invariance of Characteristic Polynomials Under Conjugation]]
- [[technical-notes/010-eigenvalues-polynomials|Eigenvalues of Polynomials]]
- [[technical-notes/011-invariance-eigenspaces-transposition|Invariance of Eigenspaces Under Transposition]]
- [[technical-notes/015-matrix-dual-basis|Invertibility of the Linear Functionals of a Dual Basis]]
- [[technical-notes/016-diagonalizable-reflection|Diagonalizability of Reflection]]
- [[technical-notes/037-cyclic-subspace-basis-polynomials|Basis and Polynomials of a Cyclic Subspace]]
- [[technical-notes/038-invariant-subspaces-cayley-hamilton|T-Invariant Subspaces and Cayley-Hamilton Theorem via Cyclic Subspaces]]
- [[technical-notes/039-simultaneous-diagonalization-commuting-operators|Simultaneous Diagonalization of Commuting Linear Transformations]]
- [[technical-notes/040-minimal-polynomial-invertible-operators|Minimal Polynomial of Invertible Linear Transformations and Inverses]]
- [[technical-notes/041-jordan-form-transpose-field-2|Jordan Canonical Form of the Transpose Map over Finite Fields]]
- [[technical-notes/042-matrix-conjugacy-classes-splitting-polynomials|Enumerating Conjugacy Classes via Splitting Characteristic Polynomials]]
- [[technical-notes/043-jordan-canonical-form-4x4-matrix|Computing the Jordan Canonical Form and Modal Matrix of a 4x4 Matrix]]
- [[technical-notes/044-frobenius-inner-product|Frobenius Inner Product on Matrix Spaces]]
- [[technical-notes/045-parallelogram-law-polarization|Parallelogram Law and Polarization Identity]]
- [[technical-notes/046-orthogonal-projection-orthonormal-basis|Orthogonal Projection Operators via Orthonormal Bases]]
- [[technical-notes/047-best-approximation-theorem|Best Approximation Theorem for Orthogonal Projections]]
- [[technical-notes/048-riesz-representation-isomorphism|Riesz Representation Theorem and Dual Space Isomorphisms]]
- [[technical-notes/049-computing-riesz-representatives|Computing Riesz Representatives on Polynomial Spaces]]
- [[technical-notes/050-algebraic-properties-adjoints|Algebraic Properties of Adjoint Operators]]
- [[technical-notes/051-self-adjoint-operators-isometries|Self-Adjoint Operators and Characterization of Isometries]]

---

### Real Analysis

- [[technical-notes/012-fixed-points-compact-spaces|Fixed Points on Compact Spaces]]
- [[technical-notes/013-matrix-geometric-series|Geometric Series with Matrix Norm]]
- [[technical-notes/014-extension-closure|Cauchy Sequences and Functions on the Closure]]
- [[technical-notes/023-completeness-normed-series|Completeness of Normed Vector Spaces via Absolutely Converging Series]]
- [[technical-notes/024-cauchy-condensation-betrands|Cauchy Condensation Test and Generalized Bertrand Series]]
- [[technical-notes/025-betrand-convergence|Bertrand's Convergence Test and Telescoping Series Bounds]]
- [[technical-notes/026-holder-sequence-spaces|Hölder's Inequality for Sequence Spaces and Absolute Convergence]]
- [[technical-notes/027-abels-theorem-power-series|Summation by Parts and Abel's Theorem for Power Series]]
- [[technical-notes/028-riemann-stieltjes-additivity|Domain Additivity of Riemann-Stieltjes Integrals]]
- [[technical-notes/029-riemann-stieltjes-step-functions|Riemann-Stieltjes Integration Against Step Functions]]
- [[technical-notes/030-reduction-to-riemann-integrals|Reduction of Riemann-Stieltjes Integrals to Riemann Integrals]]
- [[technical-notes/031-riemann-stieltjes-jump-discontinuities|Evaluation of Riemann-Stieltjes Integrals with Infinite Jump Discontinuities]]
- [[technical-notes/032-holders-inequality-riemann-stieltjes|Hölder's Inequality for Riemann-Stieltjes Integrals]]
- [[technical-notes/033-proving-convexity-taylors-theorem|Proving Convexity of Functions Using Taylor's Theorem]]
- [[technical-notes/034-binomial-series-taylor-remainder|Binomial Series Convergence via Taylor's Integral Remainder]]
- [[technical-notes/035-integral-comparison-bertrand-series|Integral Comparison Test for the Bertrand Series]]
- [[technical-notes/036-riemann-zeta-integral-representations|Integral Representations of the Riemann Zeta Function]]

---

### Ordinary Differential Equations

- [[technical-notes/001-picard-iterations|Picard Iteration and the Cauchy-Lipschitz Theorem]]
- [[technical-notes/002-maximal-interval|Maximal Interval of Existence for Ordinary Differential Equations]]
- [[technical-notes/017-homogenous-linear-system|Homogeneous First-Order Linear Systems]]
- [[technical-notes/018-defective-linear-system|Homogeneous Defective First-Order Linear Systems]]
- [[technical-notes/019-non-exact-equations|Solving Non-Exact Differential Equations]]
- [[technical-notes/020-first-linear-ode-bounded|Solving First-Order Linear Equations]]

---

### Algorithms & Data Structures

- [[technical-notes/003-sweepline-algorithm-circles|Overlap Detection with Sweep Line Algorithm]]
- [[technical-notes/004-red-black-tree-construction|Linear-Time Red-Black Tree Construction from Sorted List]]
- [[technical-notes/005-red-black-tree-bounds|Upper Bounds on Red Nodes in a Red-Black Tree]]
- [[technical-notes/007-tournament-trees-non-lazy|Non-Lazy Deletion in Tournament Trees]]
- [[technical-notes/021-amortized-analysis-dequeue|Designing Deque for O(1) Amortized Time]]
- [[technical-notes/022-huffman-tree-optimality|Proving Optimality and Designing Huffman Encoding Algorithm]]
- [[technical-notes/052-the-cut-lemma|The Cut Lemma]]
- [[technical-notes/053-max-flow-min-cut-theorem|Max-Flow Min-Cut Theorem]]
- [[technical-notes/054-bottleneck-augmenting-path-counterexample|Non-Monotonicity of Bottleneck Capacities in Greedy Flow]]
- [[technical-notes/055-halls-marriage-theorem|Hall's Marriage Theorem via Max-Flow Min-Cut]]
- [[technical-notes/089-ford-fulkerson-irrational-capacities|Ford-Fulkerson Non-Termination and Suboptimal Limit with Irrational Capacities]]
- [[technical-notes/090-max-flow-min-cut-shortest-path-bounds|Upper Bounds on Max Flow and Min Cut via Shortest Path Distance]]
- [[technical-notes/091-ford-fulkerson-minimum-backward-arcs|Ford-Fulkerson with Minimum Backward Arcs: O(mn) Iterations and O(m²n) Runtime]]
- [[technical-notes/092-primal-dual-symmetric-linear-programs|Characterization of Primal-Dual Symmetric Linear Programs]]
- [[technical-notes/093-infeasible-simplex-dictionary-duality|Detecting an Infeasible Simplex Dictionary via Strong Duality]]
- [[technical-notes/094-bipartite-vertex-cover-lp-integrality|Integrality of the Vertex Cover LP Relaxation on Bipartite Graphs]]
- [[technical-notes/095-np-completeness-directed-feedback-vertex-set|NP-Completeness of Directed Feedback Vertex Set via Vertex Cover]]
- [[technical-notes/096-np-completeness-new-set|NP-Completeness of the New Set Problem via Vertex Cover]]
- [[technical-notes/097-local-search-maximum-matching-approximation|1/2-Approximation Guarantee for Local Search Maximum Matching]]
- [[technical-notes/098-local-search-partition-approximation|2-Approximation Guarantee for Local Search Partition]]
- [[technical-notes/099-inapproximability-minimum-leaf-spanning-tree|Inapproximability of Minimum Leaf Spanning Tree (3/2 Lower Bound)]]
- [[technical-notes/100-metric-tsp-nearest-insertion-2-approximation|2-Approximation Guarantee for Nearest Insertion in Metric TSP]]
- [[technical-notes/101-merge-hull-algorithm|MergeHull: Divide-and-Conquer Convex Hull]]

---

### Measure Theory

- [[technical-notes/056-counting-measure-not-sigma-finite|Countable Additivity and Non-σ-Finiteness of Counting Measure]]
- [[technical-notes/057-countable-cocountable-sigma-algebra|Countable-Cocountable Sigma-Algebra and Measure]]
- [[technical-notes/058-trace-sigma-algebra-generators|Trace Sigma-Algebra and Generation Commutativity]]
- [[technical-notes/059-measure-continuity-empty-set|Continuity from Above at the Empty Set]]
- [[technical-notes/060-dirac-measure-countable-additivity|Dirac Measure and Counterexamples to Countable Additivity]]
- [[technical-notes/066-lebesgue-measurability-open-approximation|Characterization of Lebesgue Measurability via Open Approximation]]
- [[technical-notes/067-lebesgue-measure-scaling-property|Scaling Property of Lebesgue Outer Measure and Measurability]]
- [[technical-notes/068-borel-cantelli-lemma|The Borel-Cantelli Lemma]]
- [[technical-notes/069-classical-cantor-set-properties|Topological and Sumset Properties of the Classical Cantor Set]]
- [[technical-notes/070-fat-cantor-set-properties|Properties of the Fat Cantor (Smith-Volterra-Cantor) Set]]
- [[technical-notes/071-vitali-set-outer-measure-non-additivity|Measurable Subsets of the Vitali Set and Outer Measure Non-Additivity]]
- [[technical-notes/072-preimage-sigma-algebra-generators|Preimage Sigma-Algebras and Generation Commutativity]]
- [[technical-notes/073-non-measurable-composition-continuous|Non-Measurable Composition of a Measurable and Continuous Function]]
- [[technical-notes/074-ae-convergence-borel-cantelli|Almost Everywhere Convergence via Borel-Cantelli and Null-Set Modification]]
- [[technical-notes/075-equivalent-formulation-ae-convergence|Equivalent Formulation of Almost Everywhere Convergence]]
- [[technical-notes/076-ae-convergent-subseries-egorov|Almost Everywhere Convergent Subseries via Egorov's Theorem]]
- [[technical-notes/077-convergence-in-measure-and-ae|Relationship Between Convergence in Measure and Almost Everywhere Convergence]]
- [[technical-notes/078-translation-continuity-in-measure-lusin|Continuity of Translation in Measure via Regularity and Lusin's Theorem]]
- [[technical-notes/079-ae-approximation-continuous-functions|Approximation of Measurable Functions Almost Everywhere by Continuous Functions]]
- [[technical-notes/080-fat-cantor-indicator-not-ae-continuous|Indicator of the Fat Cantor Set Is Not Continuous Almost Everywhere]]
- [[technical-notes/081-term-by-term-integration-mct-dct|Term-by-Term Lebesgue Integration of Series via MCT and DCT]]
- [[technical-notes/082-scheffes-lemma-lp-convergence|Scheffé's Lemma for Lp Convergence]]
- [[technical-notes/083-scheffes-lemma-convergence-in-measure|Scheffé's Lemma Under Convergence in Measure]]
- [[technical-notes/084-lebesgue-integral-limits-dct-counterexample|Limits of Lebesgue Integrals via DCT and Failure Without Domination]]
- [[technical-notes/085-lp-lq-duality-norm-characterization|Duality Characterization of Lp Norms]]
- [[technical-notes/086-l-infinity-holder-minkowski-norm|Hölder's and Minkowski's Inequalities for L∞ and Norm Verification]]
- [[technical-notes/087-completeness-of-l-infinity|Completeness of L∞(R)]]
- [[technical-notes/088-l1-l-infinity-duality-characterization|Duality Characterization Between L1 and L∞]]

---

### Probability

- [[technical-notes/061-hat-problem-exact-matches|Asymptotic Probability of Exact Matches in the Hat Problem]]
- [[technical-notes/062-hat-problem-derangements-inclusion-exclusion|Derangement Probability in the Hat Problem via Inclusion-Exclusion]]
- [[technical-notes/063-distribution-measure-probability-axioms|Verifying Probability Axioms for the Distribution of a Random Variable]]
- [[technical-notes/064-hat-problem-expected-matches|Expected Number of Matches in the Hat Problem]]
- [[technical-notes/065-mixed-random-variable-cdf-lotus|CDF and Expectation of a Mixed Random Variable via LOTUS]]
- [[technical-notes/102-secretary-problem|The Secretary Problem: Optimal Stopping Strategy and 1/e Limit]]
- [[technical-notes/103-binomial-parity-probability|Parity Probability of a Binomial Random Variable]]
- [[technical-notes/104-poisson-factorial-moments|Factorial Moments and Third Moment of a Poisson Distribution]]
- [[technical-notes/105-uniform-cdf-limit-distribution|Non-Existence of a Limit in Distribution for Discrete Uniform Random Variables]]
- [[technical-notes/106-laplace-mgf-moments|Moment Generating Function and Moments of the Laplace Distribution]]
- [[technical-notes/107-log-normal-pdf-moments|Probability Density Function and Moments of the Log-Normal Distribution]]
- [[technical-notes/108-sine-uniform-transformation-pdf|Probability Density Function of sin(X) for a Uniform Random Variable]]
- [[technical-notes/109-mixed-random-variable-mgf|Moment Generating Function of a Mixed Random Variable]]
- [[technical-notes/110-joint-gaussian-marginals-independence|Joint Density Normalization, Marginals, and Non-Independence via Completing the Square]]
- [[technical-notes/111-beta-gamma-algebra|Beta-Gamma Algebra via Change of Variables]]
- [[technical-notes/112-distinct-die-faces-mean-variance|Mean and Variance of Distinct Outcomes in Four Fair Die Rolls]]
- [[technical-notes/113-chi-squared-mean-variance-mgf|Mean, Variance, and Moment Generating Function of the Chi-Squared Distribution]]
- [[technical-notes/114-exchangeability-latin-squares|Exchangeability Counterexample via Latin Squares and Support-Size-2 Characterization]]