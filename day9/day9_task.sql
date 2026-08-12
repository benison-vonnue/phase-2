-- Non transactional sequence

-- INSERT INTO ticket_system.assignments ("ticket_id", "user_id")
-- VALUES (2, 2);
-- update ticket_system.tickets 
-- set status = 'assigned'
-- where ticket_id = 2;
-- --------DELIBERATE ERROR----------
-- update ticket_system.tickets 
-- set priority = 'very low'
-- where ticket_id = 2;
-- ----------------------------------
-- update ticket_system.status_history 
-- set previous_status_array = array_append(previous_status_array, 'assigned to user3')
-- where ticket_id = 2;
-- INSERT INTO ticket_system.comments ("text", "author", "ticket_id")
-- VALUES ('Hii, Aby, please check you email for validation link', 'system', 2);


-- Transactional sequence

begin;

INSERT INTO ticket_system.assignments ("ticket_id", "user_id")
VALUES (2, 2);

savepoint assigned;

update ticket_system.tickets 
set status = 'assigned'
where ticket_id = 2;

savepoint ticket_status_updated;

update ticket_system.tickets 
set priority = 'very low'
where ticket_id = 2;

rollback to ticket_status_updated;

update ticket_system.status_history 
set previous_status_array = array_append(previous_status_array, 'assigned to user3')
where ticket_id = 2;

savepoint status_history_updated;

INSERT INTO ticket_system.comments ("text", "author", "ticket_id")
VALUES ('Hii, Aby, please check you email for validation link', 'system', 2);

commit;
