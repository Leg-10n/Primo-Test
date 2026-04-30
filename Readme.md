# merge-project

Merges three integer arrays (sorted in various orders) into one ascending sorted array — **without using any built-in sort function**.

## Interface

```typescript
merge(ascendingCollection1: number[], descendingCollection: number[], ascendingCollection2: number[]): number[]
```

### Input assumptions
| Array | Order |
|---|---|
| `ascendingCollection1` | Ascending (min → max) |
| `descendingCollection` | Descending (max → min) |
| `ascendingCollection2` | Ascending (min → max) |

### Output
A single array with all elements sorted **ascending**.

---

## Algorithm

1. **Reverse-iterate** `descendingCollection` (O(n)) to get it in ascending order — no sort() needed.
2. **Two-pointer merge** `ascendingCollection1` + `ascendingCollection2` → `mergedAscendingPair`
3. **Two-pointer merge** `mergedAscendingPair` + `convertedToAscending` → final result

**Time complexity:** O(n) where n = total elements across all arrays  
**Space complexity:** O(n)

---

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Run unit tests
```bash
npm test
```

### 3. Build TypeScript
```bash
npm run build
```

---

## Project Structure

```
merge-project/
├── src/
│   ├── merge.ts         # Implementation
│   └── merge.test.ts    # Unit tests (Jest)
├── tsconfig.json
├── jest.config.json
├── package.json
└── README.md
```