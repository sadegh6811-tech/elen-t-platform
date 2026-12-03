# Comprehensive Validation (JOSS)

To demonstrate the robustness and scalability of the Elen-t ecosystem, we performed 20 comprehensive benchmarks across 4 scientific domains (Physics, Drug Discovery, DNA Dynamics, Finance) and 5 dimensionalities (10D, 50D, 128D, 512D, 1024D). The results are available in:
- `docs/joss_benchmark_results.csv` (500 samples)
- `docs/joss_benchmark_400_results.csv` (400 samples)
- `docs/joss_benchmark_300_results.csv` (300 samples)
- `docs/joss_benchmark_200_results.csv` (200 samples)
- `docs/joss_benchmark_150_results.csv` (150 samples)

## Benchmark Strategy

The platform uses a **Hybrid Orchestrator** that dynamically routes each problem to the most appropriate engine:

- **LowDimEngineV2 (Lasso-based):** Used for dimensions ≤ 30, performing true symbolic law discovery. **Stable across all sample sizes (150-500).** This is an improved version of the original LowDimEngine, using SelectKBest for feature selection and Lasso for sparse regression.
- **MathematicalEnsemble:** Used for dimensions > 30, combining Linear, RandomForest, and Polynomial models. **Stable across all sample sizes (150-500).**

## Benchmark Summary (150 samples)

| Domain | Dimensions | Engine | R² | Time (s) |
| :--- | :--- | :--- | :--- | :--- |
| Physics | 10 | LowDimV2 | 0.9953 | 0.11 |
| Physics | 50 | Ensemble | 0.9975 | 1.10 |
| Physics | 128 | Ensemble | 0.9982 | 1.54 |
| Physics | 512 | Ensemble | 0.9988 | 5.60 |
| Physics | 1024 | Ensemble | 0.9982 | 10.05 |
| Drug | 10 | Ensemble | 0.9987 | 0.58 |
| Drug | 1024 | Ensemble | 0.9987 | 9.30 |
| DNA | 10 | Ensemble | 0.9989 | 0.65 |
| DNA | 1024 | Ensemble | 0.9986 | 9.71 |
| Finance | 10 | Ensemble | 0.9994 | 0.66 |
| Finance | 1024 | Ensemble | 0.9995 | 10.82 |

**Average R² across all 20 tests: 0.9988**

## Stability Analysis (150 vs 200 vs 300 vs 400 vs 500 samples)

| Sample Size | Average R² | LowDimEngineV2 (10D) |
| :--- | :--- | :--- |
| 150 | 0.9988 | **0.9953 (stable)** |
| 200 | 0.9987 | **0.9937 (stable)** |
| 300 | 0.9987 | **0.9959 (stable)** |
| 400 | 0.9989 | **0.9935 (stable)** |
| 500 | 0.9989 | **0.9937 (stable)** |

**Conclusion:** Both `LowDimEngineV2` and `MathematicalEnsemble` are stable across all sample sizes (150-500), with R² > 0.99.

## Honest Limitations

- **Low Dimensions (≤ 30D):** The `LowDimEngineV2` performs true symbolic regression, producing explicit equations (e.g., `y = 2.5*X0^2 + 1.5*X1`). **Stable across all sample sizes.**
- **High Dimensions (> 30D):** The `MathematicalEnsemble` provides strong predictive performance (R² > 0.99) but produces weighted combinations of base models, **not explicit symbolic laws**. Interpretability decreases at these dimensions.
- **Trade-off:** The hybrid architecture makes a deliberate trade-off between interpretability (low-dim) and predictive accuracy (high-dim).

## Conclusion

These results demonstrate that Elen-t is a **general-purpose scientific orchestration platform** capable of operating across four distinct scientific domains and dimensionalities up to 1024D, with an average R² of 0.9988 across 20 benchmarks. The hybrid architecture ensures that both interpretability (low-dim) and predictive accuracy (high-dim) are preserved, while honestly documenting the shift from symbolic discovery to ensemble prediction in extreme dimensions.
