DROP SCHEMA if exists ticket_system CASCADE;

------------------CREATION---------------------------

CREATE SCHEMA ticket_system;

create table ticket_system.customers (
    customer_id int generated always as identity primary key,
    name varchar(36) not null,
    email varchar(255) unique
);

create table ticket_system.users (
    user_id int generated always as identity primary key,
    name varchar(36) not null,
    email varchar(255) unique
);

create table ticket_system.categories (
    category_id int generated always as identity primary key,
    category varchar(36) not null
);

create table ticket_system.tickets(
    ticket_id int generated always as identity primary key,
    title varchar(255) not null,
    description text not null,
    priority varchar(10) CHECK ( priority in ('low', 'medium', 'high')),
    status varchar(10) not null,
    customer_id int references ticket_system.customers(customer_id) on DELETE cascade,
    category_id int references ticket_system.categories(category_id) on delete cascade,
    created_at timestamptz default now()
);

create table ticket_system.comments(
    comment_id int generated always as identity primary key,
    text text not null,
    author varchar(36) not null,
    ticket_id int references ticket_system.tickets(ticket_id) on delete cascade
);

create table ticket_system.assignments(
    assignement_id int generated always as identity primary key,
    ticket_id int references ticket_system.tickets(ticket_id) on delete cascade,
    user_id int references ticket_system.users(user_id) on delete cascade
);

create table ticket_system.status_history(
    status_id int generated always as identity primary key,
    ticket_id int references ticket_system.tickets(ticket_id) on delete cascade,
    previous_status_array text[],
    updated_by int references ticket_system.users(user_id) on delete cascade
);

------------------SEEDING---------------------------

INSERT INTO ticket_system.customers ("name", "email") 
VALUES ( 'benison' , 'benison@example.com' );
INSERT INTO ticket_system.customers ("name", "email") 
VALUES ( 'aby' , 'aby@example.com' );

INSERT INTO ticket_system.users ("name", "email") 
VALUES ( 'user1' , 'user1@example.com' );
INSERT INTO ticket_system.users ("name", "email") 
VALUES ( 'user2' , 'user2@example.com' );
INSERT INTO ticket_system.users ("name", "email") 
VALUES ( 'system' , 'system@example.com' );

INSERT INTO ticket_system.categories ("category")
VALUES ( 'Billing & Payments');
INSERT INTO ticket_system.categories ("category")
VALUES ( 'Technical Support & Bugs');
INSERT INTO ticket_system.categories ("category")
VALUES ( 'Account & Access Management');
INSERT INTO ticket_system.categories ("category")
VALUES ( 'General Inquiries');
INSERT INTO ticket_system.categories ("category")
VALUES ( 'Feature Requests');

INSERT INTO ticket_system.tickets ("title", "description", "priority", "status", "customer_id", "category_id")
VALUES ('Request for refund', 'I bought an plus subscription and it not to be helpful can i get request', 'high', 'pending', 1, 1);
INSERT INTO ticket_system.tickets ("title", "description", "priority", "status", "customer_id", "category_id")
VALUES ('unable to access my account - forgetten my password', 'i am unable to access my account i didnt setup f2a auth', 'medium', 'pending', 2, 3);

INSERT INTO ticket_system.comments ("text", "author", "ticket_id")
VALUES ('Hii, Benison, i am user1 who is assigned to support you with your ticket. Refund will start as soon as answer some of queries. Were you satisfied with our system? Are there any changes you would like recommend?', 'user1', 1);
INSERT INTO ticket_system.comments ("text", "author", "ticket_id")
VALUES ('The product did not meet my specific requirement', 'benison', 1);
INSERT INTO ticket_system.comments ("text", "author", "ticket_id")
VALUES ('Can you specific what were your specific requirements so we may improve the system?', 'user1', 1);
INSERT INTO ticket_system.comments ("text", "author", "ticket_id")
VALUES ('I wanted to dashboard that displayed all stats', 'benison', 1);

INSERT INTO ticket_system.comments ("text", "author", "ticket_id")
VALUES ('Thank you for the information. Refund process have been started. You will recieve refund within 2-3 days. Are there any other queries?', 'user1', 1);
INSERT INTO ticket_system.comments ("text", "author", "ticket_id")
VALUES ('No, Thank you very much', 'benison', 1);

INSERT INTO ticket_system.assignments ("ticket_id", "user_id")
VALUES (1, 1);
INSERT INTO ticket_system.assignments ("ticket_id", "user_id")
VALUES (2, 2);

INSERT INTO ticket_system.status_history ("ticket_id", "previous_status_array", "updated_by")
VALUES (1, ARRAY['assignment left', 'assigned to user1', 'issue enquired by user1', 'issue resolution process started by user1'], 1);
INSERT INTO ticket_system.status_history ("ticket_id", "previous_status_array", "updated_by")
VALUES (2, ARRAY['assignment left'], 3);
