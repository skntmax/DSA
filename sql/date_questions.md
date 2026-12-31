
select * from employees 

select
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




-- Q1. Get employees who joined after 2020. 
SELECT *
FROM employees
WHERE joining_date > DATE '2020-01-01';


-- Q2. Get employees who joined in 2020.
select * 
from employees 
where  extract(year from joining_date) = '2020'

-- YYYY-MM-DD
select * 
from employees 
where  joining_date >=  DATE '2020-01-01'
AND joining_date < DATE '2021-01-01';

-- Get employees who joined in the current year.



-- Get employees who joined in the last 30 days.

select * from employees 

select * 
from employees 
where joining_date >= CURRENT_DATE - interval '30 days'
 and  joining_date <= current_date  

 
 -- Get employees who joined in the last 6 months. 
 
 select * 
 from employees 
 where joining_date  >= CURRENT_DATE - interval '6 months'
 and joining_date  <= current_date 

-- Calculate employee experience in years .
 
 select name , joining_date , 
  AGE( CURRENT_DATE , e.joining_date ) as experience
 from employees e 
 
 
 -- Calculate total experience in days.
 
  SELECT
    name,
    CURRENT_DATE - joining_date AS experience_days
FROM employees;


-- Calculate completed experience in years. 

select  e.name , e.joining_date , 
extract(YEAR from age(current_date  , joining_date ) ) as experience_year 
from employees e 


-- Find employees with more than 5 years of experience. 
-- two ways 

SELECT name , joining_date FROM employees
WHERE joining_date <= CURRENT_DATE - INTERVAL '5 years';

select dt.*  from (
select name , joining_date , 
   age( current_date , e.joining_date) as exp_year,
   extract(year from age( current_date , e.joining_date) ) total_year 
from employees e ) dt 
where dt.total_year >= 5 
 


-- EXTRACT() and DATE_PART() 

select   name , joining_date , 
EXTRACT(year from e.joining_date) as joining_year , 
EXTRACT(day from e.joining_date) as joining_day , 
EXTRACT(month from e.joining_date) as joining_month 
from employees e  

 

-- DATE_TRUNC() – Very important 


SELECT DATE_TRUNC('year', NOW());

 SELECT DATE_TRUNC('month', NOW());

SELECT DATE_TRUNC('day', NOW());

SELECT DATE_TRUNC('hour', NOW());
 

-- Count employees who joined each month. 

select    DATE_TRUNC('month', joining_date) AS joining_month,     count(*) as total_employees 
from employees  e 
group by date_trunc('month', e.joining_date)  


select    e.joining_date  ,     count(*) as total_employees 
from employees  e 
group by e.joining_date  


--  Find department-wise monthly employee joining count. 


select department ,  date_trunc('month' , e.joining_date)   as joining_month  , 
  COUNT(*) AS total_employees 
from employees e 
group by department ,  date_trunc('month' , e.joining_date)
ORDER BY joining_month;

select * from employees 


-- year wise 
SELECT
    department,
     Extract('year' from date_trunc('year' , joining_date )  ) as joined_year ,
    COUNT(*) AS total_employees
FROM employees
GROUP BY  department ,  date_trunc('year' , joining_date )  
order by department 


-- month wise 

SELECT
    department,
     Extract('month' from date_trunc('month' , joining_date )  ) as joined_month,
    COUNT(*) AS total_employees
FROM employees
GROUP BY  department ,  date_trunc('month' , joining_date )  
order by department 







 