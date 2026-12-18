-- 1. Create the new database
CREATE DATABASE nse_options_db;

-- 2. Create the server login
CREATE LOGIN nse_options_user WITH PASSWORD = 'nseoptionsuser';


-- 3. Switch to the new database, create the user, and grant full access
USE nse_options_db;

CREATE USER nse_options_user FOR LOGIN nse_options_user;

ALTER ROLE db_owner ADD MEMBER nse_options_user;
