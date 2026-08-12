
-- Ticket count by status and assignee.
select status, count(*) from ticket_system.tickets group by status;

select users.name as Assignee, count(*) 
from ticket_system.assignments 
inner join ticket_system.users on users.user_id = assignments.user_id
group by users.name
order by users.name;

-- Customers with more than five open tickets.
select *
  from ticket_system.customers
  where customers.customer_id in (
    select tickets.customer_id
    from ticket_system.tickets
    group by tickets.customer_id
    having count(*) > 5
  );

-- Users with no assigned tickets.
select * 
  from ticket_system.users
  where user_id not in (
    select user_id
    from ticket_system.assignments
);

-- Oldest unresolved ticket.
select ticket_id
from ticket_system.tickets
where status = 'pending'
order by created_at;

-- Counts by category and priority.
-- used right join to get all categories from categories table and show there respective count
select categories.category, count(tickets.ticket_id)
from ticket_system.tickets 
right join ticket_system.categories on tickets.category_id = categories.category_id
group by categories.category
order by count(tickets.ticket_id) desc;


select priority, count(*)
from ticket_system.tickets
group by priority
order by array_position(ARRAY['high','medium', 'low'], priority);

