DROP SCHEMA if exists eq_booking_system CASCADE;

------------------CREATION---------------------------

CREATE SCHEMA eq_booking_system;

create table eq_booking_system.employees(
  employee_id int generated always as identity primary key,
  name varchar(36) not null,
  email varchar(255) unique,
  role varchar(10) check (role in ('admin', 'user'))
);

create table eq_booking_system.categories(
  category_id int generated always as identity primary key,
  category varchar(20) unique not null
);

create table eq_booking_system.equipments(
  equipment_id int generated always as identity primary key,
  name varchar(36) not null,
  description text,
  purchase_date date not null, --YYYY-MM-DD Format
  category_id int references eq_booking_system.categories(category_id) on delete cascade
);

create table eq_booking_system.maintainance_record(
  maintainance_record_id int generated always as identity primary key,
  equipment_id int references eq_booking_system.equipments(equipment_id) on delete cascade,
  last_maintainance_date date,
  record text[]
);

create table eq_booking_system.bookings(
  booking_id int generated always as identity primary key,
  employee_id int references eq_booking_system.employees(employee_id) on delete cascade,
  equipment_id int references eq_booking_system.equipments(equipment_id) on delete cascade,
  booking_date timestamptz default now(),
  start_date date not null,
  end_date date not null 
);

create table eq_booking_system.approvals(
  approval_id int generated always as identity primary key,
  employee_id int references eq_booking_system.employees(employee_id) on delete cascade,
  booking_id int references eq_booking_system.bookings(booking_id) on delete cascade,
  comment text
);

------------------SEEDING-----------------------

INSERT INTO  eq_booking_system.employees (
  name, email, role
) VALUES ( 'benison', 'benison@example.com', 'user');

INSERT INTO eq_booking_system.employees (
  name, email, role
) VALUES ( 'aby', 'aby@example.com', 'user' );

INSERT INTO eq_booking_system.employees (
  name, email, role
) VALUES ( 'admin', 'admin@example.com', 'admin' );

INSERT INTO eq_booking_system.categories (
  category
) VALUES ( 'Category A' );

INSERT INTO eq_booking_system.categories (
  category
) VALUES ( 'Category B' );

INSERT INTO eq_booking_system.categories (
  category
) VALUES ( 'Category C' );

INSERT INTO eq_booking_system.categories (
  category
) VALUES ( 'Category D' );

INSERT INTO eq_booking_system.categories (
  category
) VALUES ( 'Category E' );

INSERT INTO eq_booking_system.equipments (
  name, description, purchase_date, category_id  
) VALUES ( 'equipment1', 'some description 1', '2026-03-21', 1 );

INSERT INTO eq_booking_system.equipments (
  name, description, purchase_date, category_id  
) VALUES ( 'equipment2', 'some description 2', '2026-05-16', 2 );

INSERT INTO eq_booking_system.equipments (
  name, description, purchase_date, category_id  
) VALUES ( 'equipment3', 'some description 3', '2025-01-23', 4 );

INSERT INTO eq_booking_system.maintainance_record (
  equipment_id, last_maintainance_date, record 
) VALUES ( 1, '2026-05-23', ARRAY['regular maintainance', 'no issues']);

INSERT INTO eq_booking_system.maintainance_record (
  equipment_id, last_maintainance_date, record
) VALUES ( 2, null, ARRAY['']);

INSERT INTO eq_booking_system.maintainance_record (
  equipment_id, last_maintainance_date, record
) VALUES ( 3, '2026-06-20', ARRAY['fixed some issue','regular maintainance', 'fixed another issue', 'regular maintainance']);

INSERT INTO eq_booking_system.bookings (
  employee_id, equipment_id, start_date, end_date
) VALUES (1,1, '2026-08-14', '2026-08-17');

INSERT INTO eq_booking_system.bookings (
  employee_id, equipment_id, start_date, end_date
) VALUES (2,2, '2026-08-22', '2026-09-11');

INSERT INTO eq_booking_system.approvals (
  employee_id, booking_id, comment
) VALUES ( 3, 1, 'some comment' );

------------------QUERYING---------------------------
begin;

select e.equipment_id, e.name, m.last_maintainance_date, m.record
from eq_booking_system.equipments as e
inner join eq_booking_system.maintainance_record as m on m.equipment_id = e.equipment_id;

savepoint initial_state;

update eq_booking_system.equipments 
set purchase_date = '2026-04-05'
where equipment_id = 4;

rollback to initial_state;

update eq_booking_system.equipments 
set purchase_date = '2026-04-05'
where equipment_id = 3;

commit;
