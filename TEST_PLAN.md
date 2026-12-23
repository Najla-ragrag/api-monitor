# Test Plan: API Monitor

## Scope
The runner script (run.js): file loading, variable checks and results.

## Test Cases
| ID | Case | Expected | Result |
|----|------|----------|--------|
| TC-01 | Valid collection and environment | ALL PASSED, exit code 0 | Pass |
| TC-02 | Environment file missing | "Missing variables: host", exit code 2 | Pass (message) |
| TC-03 | Collection is invalid JSON | "invalid JSON", exit code 2 | Pass (message) |
| TC-04 | Collection file missing | "file not found", exit code 2 | Not run |
| TC-05 | Valid JSON but not a collection: {} | Clear error, non-zero exit code | Not run |
