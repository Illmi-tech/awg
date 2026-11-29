CREATE TABLE IF NOT EXISTS enquiries (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name text NOT NULL,
  organisation text NOT NULL,
  job_title text,
  email text NOT NULL,
  telephone text,
  service text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  timeline text,
  heard_about text,
  created_at timestamptz NOT NULL DEFAULT now()
);
