select * from ticket_system.customers;
--  customer_id |  name   |        email
-- -------------+---------+---------------------
--            1 | benison | benison@example.com
--            2 | aby     | aby@example.com

select title, customer_id, status, priority from ticket_system.tickets where ticket_id = 2;
--                         title                        | customer_id | status  | priority
-- -----------------------------------------------------+-------------+---------+----------
--  unable to access my account - forgetten my password |           2 | pending | medium

UPDATE ticket_system.tickets  SET status = 'assigned'
  WHERE ticket_id = 2;
-- UPDATE 1

UPDATE ticket_system.tickets  SET status = 'complete'
  WHERE ticket_id = 1;
-- UPDATE 1

select * from ticket_system.categories limit 3;
--  category_id |          category
-- -------------+-----------------------------
--            1 | Billing & Payments
--            2 | Technical Support & Bugs
--            3 | Account & Access Management

select title, customer_id, status 
from ticket_system.tickets 
where priority = 'high';
--        title        | customer_id |  status
-- --------------------+-------------+----------
--  Request for refund |           1 | complete

select title, customer_id, status, priority 
from ticket_system.tickets order by priority desc;
--                         title                        | customer_id |  status  | priority
-- -----------------------------------------------------+-------------+----------+----------
--  unable to access my account - forgetten my password |           2 | assigned | medium
--  Request for refund                                  |           1 | complete | high

DELETE FROM ticket_system.customers
WHERE customer_id = 2;
-- DELETE 1

select title, customer_id, status, priority 
from ticket_system.tickets;
--        title        | customer_id |  status  | priority
-- --------------------+-------------+----------+----------
--  Request for refund |           1 | complete | high
