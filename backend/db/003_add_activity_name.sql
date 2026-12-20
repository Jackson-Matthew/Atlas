alter table activities
  add column name text check (char_length(name) <= 100);