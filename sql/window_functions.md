# PostgreSQL (PGSQL) Employee SQL Practice

This file contains the table setup and corrected PostgreSQL queries
using the original table and column names:

-   Table: `employees`
-   Employee name: `name`
-   Department: `department`
-   Salary: `salary`

## 1. Create table

``` sql
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    department VARCHAR(50),
    salary INT,
    joining_date DATE,
    details JSONB
);
```

## 2. Insert sample records

``` sql
INSERT INTO employees
    (name, department, salary, joining_date, details)
VALUES
    ('Alice', 'Engineering', 90000, '2020-01-15',
     '{"skills":["SQL","Python"],"experience":3}'),
    ('Bob', 'Engineering', 85000, '2019-03-20',
     '{"skills":["Java","AWS"],"experience":4}'),
    ('Charlie', 'HR', 60000, '2021-07-10',
     '{"skills":["Communication"],"experience":2}'),
    ('David', 'Finance', 75000, '2020-11-05',
     '{"skills":["Excel","Reporting"],"experience":5}'),
    ('Eve', 'Engineering', 95000, '2018-05-12',
     '{"skills":["Golang","System Design"],"experience":6}');
```

## 3. Display all employees

``` sql
SELECT *
FROM employees;
```

## 4. Highest-paid employee in each department

`ROW_NUMBER()` assigns a unique row number within each department,
starting with the highest salary.

``` sql
SELECT
    x.name,
    x.salary,
    x.department
FROM (
    SELECT
        e.*,
        ROW_NUMBER() OVER (
            PARTITION BY e.department
            ORDER BY e.salary DESC
        ) AS rn
    FROM employees e
) x
WHERE x.rn = 1;
```

## 5. Maximum salary in each department

This version uses `MAX()` as a window function and returns every
employee whose salary equals the department maximum.

``` sql
SELECT
    x.name,
    x.salary,
    x.department
FROM (
    SELECT
        e.*,
        MAX(e.salary) OVER (
            PARTITION BY e.department
        ) AS max_salary
    FROM employees e
) x
WHERE x.salary = x.max_salary;
```

Alternatively, use `ROW_NUMBER()` when you want exactly one employee per
department, even if multiple employees tie for the highest salary. Add a
tie-breaker such as `ORDER BY e.salary DESC, e.id` for deterministic
results.

## 6. Minimum salary in each department

Use `MIN()`, not `MAX()`, to calculate the minimum salary.

``` sql
SELECT
    x.name,
    x.salary,
    x.department
FROM (
    SELECT
        e.*,
        MIN(e.salary) OVER (
            PARTITION BY e.department
        ) AS min_salary
    FROM employees e
) x
WHERE x.salary = x.min_salary;
```

## 7. Second-highest salary in each department

`DENSE_RANK()` gives the same rank to tied salaries and does not skip
the next rank. This returns all employees earning the second-highest
distinct salary in each department.

``` sql
SELECT
    x.name,
    x.salary,
    x.department
FROM (
    SELECT
        e.*,
        DENSE_RANK() OVER (
            PARTITION BY e.department
            ORDER BY e.salary DESC
        ) AS salary_rank
    FROM employees e
) x
WHERE x.salary_rank = 2;
```

If you specifically want SQL `RANK()` behavior, replace `DENSE_RANK()`
with `RANK()`. `RANK()` can skip rank numbers after ties.

## 8. Second-lowest salary in each department

``` sql
SELECT
    x.name,
    x.salary,
    x.department
FROM (
    SELECT
        e.*,
        DENSE_RANK() OVER (
            PARTITION BY e.department
            ORDER BY e.salary ASC
        ) AS salary_rank
    FROM employees e
) x
WHERE x.salary_rank = 2;
```

## 9. Department-wise total salary

``` sql
SELECT
    e.department,
    SUM(e.salary) AS total_salary
FROM employees e
GROUP BY e.department;
```

## 10. Department-wise total salary with HAVING

`WHERE` filters individual rows before grouping. `HAVING` filters groups
after aggregation.

``` sql
SELECT
    e.department,
    SUM(e.salary) AS total_salary
FROM employees e
WHERE e.salary > 3000
GROUP BY e.department
HAVING SUM(e.salary) > 10000;
```

## 11. Useful window-function revision

  -----------------------------------------------------------------------
  Function                            Purpose
  ----------------------------------- -----------------------------------
  `ROW_NUMBER()`                      Assigns a unique sequential number
                                      to each row in a partition.

  `RANK()`                            Gives tied rows the same rank and
                                      skips subsequent rank numbers.

  `DENSE_RANK()`                      Gives tied rows the same rank
                                      without skipping subsequent rank
                                      numbers.

  `MAX() OVER()`                      Calculates the maximum value while
                                      retaining individual rows.

  `MIN() OVER()`                      Calculates the minimum value while
                                      retaining individual rows.
  -----------------------------------------------------------------------

### Important distinction

<!-- For salaries `95000, 90000, 90000, 85000`:

    Salary   ROW_NUMBER (one possible ordering)   RANK   DENSE_RANK
  -------- ------------------------------------ ------ ------------
     95000                                    1      1            1
     90000                                    2      2            2
     90000                                    3      2            2
     85000                                    4      4            3

**Interview tip:** Use `ROW_NUMBER()` when you need exactly one row per
group. Use `DENSE_RANK()` when you need the Nth distinct salary and want
to include ties.



Function	Purpose
ROW_NUMBER()	Assigns a unique sequential number to each row.
RANK()	Assigns the same rank to ties, skipping subsequent ranks.
DENSE_RANK()	Assigns the same rank to ties without skipping ranks.
NTILE(n)	Divides rows into approximately equal groups or buckets.
<!-- MAX()	Finds maximum value. -->
```

SELECT
    name,
    department,
    salary,
    ROW_NUMBER() OVER (
        PARTITION BY department ORDER BY salary DESC
    ) AS row_num,
    RANK() OVER (
        PARTITION BY department ORDER BY salary DESC
    ) AS rank_num,
    DENSE_RANK() OVER (
        PARTITION BY department ORDER BY salary DESC
    ) AS dense_rank_num,
    NTILE(2) OVER (
        PARTITION BY department ORDER BY salary DESC
    ) AS bucket
FROM employees;

``` 


<!-- 2. Aggregate Window Functions
These are regular aggregate functions used with OVER().
Function	Purpose
SUM()	Calculates running or partition-wise total.
AVG()	Calculates average.
COUNT()	Counts rows.
MIN()	Finds minimum value.
MAX()	Finds maximum value. -->

```
SELECT
    name,
    department,
    salary,

    SUM(salary) OVER (
        PARTITION BY department
    ) AS total_salary,

    AVG(salary) OVER (
        PARTITION BY department
    ) AS avg_salary,

    MAX(salary) OVER (
        PARTITION BY department
    ) AS max_salary

FROM employees;
``` 
<!-- 3. Value Window Functions
Function	Purpose
LAG()	Gets the value from a previous row.
LEAD()	Gets the value from a following row.
FIRST_VALUE()	Gets the first value in a window frame.
LAST_VALUE()	Gets the last value in a window frame.
NTH_VALUE()	Gets the Nth value in a window frame. -->

```
SELECT
    name,
    salary,

    LAG(salary, 1) OVER (
        ORDER BY salary
    ) AS previous_salary,

    LEAD(salary, 1) OVER (
        ORDER BY salary
    ) AS next_salary,

    FIRST_VALUE(salary) OVER (
        ORDER BY salary DESC
    ) AS highest_salary

FROM employees;
``` 


<!-- 4. Statistical Window Functions
PostgreSQL also provides statistical functions that can be used with OVER().
Function	Purpose
PERCENT_RANK()	Relative rank of a row, from 0 to 1.
CUME_DIST()	Cumulative distribution of a row.
PERCENTILE_CONT()	Continuous percentile calculation.
PERCENTILE_DISC()	Discrete percentile calculation. -->

```
SELECT
    name,
    salary,

    PERCENT_RANK() OVER (
        ORDER BY salary
    ) AS percent_rank,

    CUME_DIST() OVER (
        ORDER BY salary
    ) AS cumulative_distribution

FROM employees;
``` 