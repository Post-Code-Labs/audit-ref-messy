-- "cleanup" — runs straight against prod, no transaction, no backup, no down.
-- rerunning blows up; applying it drops live data. ¯\_(ツ)_/¯
ALTER TABLE users DROP COLUMN name;
DROP TABLE sessions;
UPDATE users SET email = lower(email);
