# 22521685-BuiVoDuyVu-IE213.Q21

## Repository scope

This repository contains the submitted practical work for IE213.Q21. Each lab is kept in an independent folder and includes source code, a concise report, and structured result evidence.

## Repository structure

| Folder | Content |
|---|---|
| `Lab01/` | MongoDB CRUD operations for the `employees` collection |
| `Lab02/` | Backend initialization using Node.js, Express, MongoDB, CORS, and dotenv |
| `Lab03/` | Backend review APIs, movie detail endpoint, and rating endpoint |
| `Lab04/` | Initial ReactJS frontend, navigation bar, login state, and routing |
| `Lab05/` | React frontend connected to backend services with movie list/detail views |
| `Lab06/` | Frontend review create/update/delete flow and pagination |
| `verification/` | Deterministic verification script and consolidated verification output |

## Submission information

- Student ID: `22521685`
- Student name: `Bùi Võ Duy Vũ`
- Repository name: `22521685-BuiVoDuyVu-IE213.Q21`
- Submission tags: `lab01`, `lab02`, `lab03`, `lab04`, `lab05`, `lab06`

## Result evidence

Each lab contains a `results/` directory with two files:

| File | Purpose |
|---|---|
| `result.json` | Structured evidence generated from the submitted source code and verification checks |
| `result_listing.tex` | The same evidence formatted as a LaTeX `lstlisting` block for direct inclusion in the PDF report |

The root verification script can be executed with:

```bash
python3 verification/verify_submission.py
```

The script reads each lab result file, checks that all functional test cases pass, and runs backend syntax checks where applicable before writing `verification/verification_summary.json`.
