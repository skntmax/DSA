# PostgreSQL SQL Practice -- Window Functions and Date Queries

Examples use the `employees` table.

## 1. View all employees

```sql
SELECT *
FROM employees;
```

## 2. Aggregate window functions

Calculate department-wise salary totals, averages, and maximums without
collapsing employee rows.

```sql
SELECT
    name,
    department,
    salary,
    SUM(salary) OVER (PARTITION BY department) AS total_salary,
    AVG(salary) OVER (PARTITION BY department) AS avg_salary,
    MAX(salary) OVER (PARTITION BY department) AS max_salary
FROM employees;
```

## 3. Navigation and value window functions

```sql
SELECT
    name,
    salary,
    LAG(salary, 1) OVER (ORDER BY salary) AS previous_salary,
    LEAD(salary, 1) OVER (ORDER BY salary) AS next_salary,
    FIRST_VALUE(salary) OVER (ORDER BY salary DESC) AS highest_salary
FROM employees;
```

---

# Date Filtering and Comparison

## Q1. Get employees who joined after 1 January 2020

```sql
SELECT *
FROM employees
WHERE joining_date > DATE '2020-01-01';
```

## Q2. Get employees who joined during 2020

Using `EXTRACT()`:

```sql
SELECT *
FROM employees
WHERE EXTRACT(YEAR FROM joining_date) = 2020;
```

Using a date range (often more index-friendly):

```sql
SELECT *
FROM employees
WHERE joining_date >= DATE '2020-01-01'
  AND joining_date < DATE '2021-01-01';
```

Date format: `YYYY-MM-DD`.

## Q3. Get employees who joined in the current year

```sql
SELECT *
FROM employees
WHERE joining_date >= DATE_TRUNC('year', CURRENT_DATE)::date
  AND joining_date < (
      DATE_TRUNC('year', CURRENT_DATE) + INTERVAL '1 year'
  )::date;
```

## Q4. Get employees who joined in the last 30 days

```sql
SELECT *
FROM employees
WHERE joining_date >= CURRENT_DATE - INTERVAL '30 days'
  AND joining_date <= CURRENT_DATE;
```

## Q5. Get employees who joined in the last 6 months

```sql
SELECT *
FROM employees
WHERE joining_date >= CURRENT_DATE - INTERVAL '6 months'
  AND joining_date <= CURRENT_DATE;
```

---

# AGE() and Experience Calculations

## Q6. Calculate employee experience as an interval

```sql
SELECT
    name,
    joining_date,
    AGE(CURRENT_DATE, joining_date) AS experience
FROM employees;
```

## Q7. Calculate total experience in days

```sql
SELECT
    name,
    CURRENT_DATE - joining_date AS experience_days
FROM employees;
```

## Q8. Calculate completed experience in years

```sql
SELECT
    name,
    joining_date,
    EXTRACT(YEAR FROM AGE(CURRENT_DATE, joining_date)) AS experience_years
FROM employees;
```

## Q9. Find employees with at least 5 years of experience

Method 1: date comparison

```sql
SELECT name, joining_date
FROM employees
WHERE joining_date <= CURRENT_DATE - INTERVAL '5 years';
```

Method 2: using `AGE()` and `EXTRACT()`

```sql
SELECT *
FROM (
    SELECT
        name,
        joining_date,
        AGE(CURRENT_DATE, joining_date) AS experience,
        EXTRACT(YEAR FROM AGE(CURRENT_DATE, joining_date)) AS total_years
    FROM employees
) AS dt
WHERE dt.total_years >= 5;
```

---

# EXTRACT() and DATE_PART()

## Q10. Extract year, month, and day from joining_date

```sql
SELECT
    name,
    joining_date,
    EXTRACT(YEAR FROM joining_date) AS joining_year,
    EXTRACT(MONTH FROM joining_date) AS joining_month,
    EXTRACT(DAY FROM joining_date) AS joining_day
FROM employees;
```

`EXTRACT()` and `DATE_PART()` both retrieve a component from a date/time
value.

```sql
SELECT DATE_PART('year', joining_date) AS joining_year
FROM employees;
```

---

# DATE_TRUNC()

`DATE_TRUNC()` truncates a timestamp/date to a specified precision.

## Q11. Truncate the current timestamp

```sql
SELECT DATE_TRUNC('year', NOW());
SELECT DATE_TRUNC('month', NOW());
SELECT DATE_TRUNC('day', NOW());
SELECT DATE_TRUNC('hour', NOW());
```

## Q12. Count employees who joined each month

```sql
SELECT
    DATE_TRUNC('month', joining_date) AS joining_month,
    COUNT(*) AS total_employees
FROM employees
GROUP BY DATE_TRUNC('month', joining_date)
ORDER BY joining_month;
```

## Q13. Count employees by exact joining date

```sql
SELECT
    joining_date,
    COUNT(*) AS total_employees
FROM employees
GROUP BY joining_date
ORDER BY joining_date;
```

## Q14. Find department-wise monthly employee joining count

```sql
SELECT
    department,
    DATE_TRUNC('month', joining_date) AS joining_month,
    COUNT(*) AS total_employees
FROM employees
GROUP BY department, DATE_TRUNC('month', joining_date)
ORDER BY joining_month, department;
```

## Q15. Count employee joining by department and year

```sql
SELECT
    department,
    EXTRACT(YEAR FROM joining_date) AS joined_year,
    COUNT(*) AS total_employees
FROM employees
GROUP BY department, DATE_TRUNC('year', joining_date)
ORDER BY department, joined_year;
```

## Q16. Count employee joining by department and month number

This groups all January records together, all February records together,
and so on, across years.

```sql
SELECT
    department,
    EXTRACT(MONTH FROM joining_date) AS joined_month,
    COUNT(*) AS total_employees
FROM employees
GROUP BY department, EXTRACT(MONTH FROM joining_date)
ORDER BY department, joined_month;
```

To group by a particular month and year, use
`DATE_TRUNC('month', joining_date)` as in Q14.

---

# Quick Revision

---

Function / expression Purpose

---

`CURRENT_DATE` Returns the current date.

`NOW()` Returns the current transaction
timestamp.

`AGE(date1, date2)` Calculates an interval between
dates.

`EXTRACT(field FROM date)` Extracts a date/time component.

`DATE_PART(field, date)` Extracts a date/time component.

`DATE_TRUNC(field, date)` Truncates a date/time value to a
specified unit.

`INTERVAL '30 days'` Represents a duration.

`TO_CHAR(date, format)` Formats a date/time value as text.

`LAG()` Reads a value from a preceding row.

`LEAD()` Reads a value from a following row.

`FIRST_VALUE()` Returns the first value in a window
frame.

`SUM() OVER()` Calculates a windowed sum without
collapsing rows.

`AVG() OVER()` Calculates a windowed average
without collapsing rows.

`MAX() OVER()` Calculates a windowed maximum
without collapsing rows.

---

## Important interview notes

1.  Prefer date ranges over `EXTRACT(YEAR FROM date_column) = ...` when
    filtering a large table by year; a range can make better use of a
    regular index on the date column.
2.  Use `DATE_TRUNC('month', joining_date)` to group by calendar month
    and year together.
3.  `EXTRACT(MONTH FROM joining_date)` alone groups the same month
    across different years.
4.  `CURRENT_DATE` returns a `date` ; subtracting one date from another
    returns a number of days.
5.  `AGE()` returns an interval, not a numeric year count.
6.  Window functions retain individual rows, whereas    `GROUP BY` combines
    rows into groups.
