create table task(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title varchar,
    description varchar,
    datetime date,
    state varchar
)