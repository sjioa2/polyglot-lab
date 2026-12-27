-- task_flow_db.task_flow.users definition

-- Drop table

-- DROP TABLE task_flow_db.task_flow.users;

CREATE TABLE task_flow_db.task_flow.users (
	id uniqueidentifier NOT NULL,
	email nvarchar(320) NOT NULL,
	display_name nvarchar(100) NOT NULL,
	password_hash nvarchar(512) NOT NULL,
	[role] int NOT NULL,
	status int NOT NULL,
	time_zone nvarchar(100) DEFAULT N'UTC' NOT NULL,
	locale nvarchar(35) DEFAULT N'en-US' NOT NULL,
	theme nvarchar(35) DEFAULT N'system' NOT NULL,
	email_notifications_enabled bit DEFAULT 1 NOT NULL,
	push_notifications_enabled bit DEFAULT 1 NOT NULL,
	created_at datetimeoffset NOT NULL,
	updated_at datetimeoffset NOT NULL,
	CONSTRAINT PK_users PRIMARY KEY (id),
	CONSTRAINT UQ_users_email UNIQUE (email)
);