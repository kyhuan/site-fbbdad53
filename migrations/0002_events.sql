-- Anonymous aggregate events (page_view, task_start, task_complete,
-- task_error, tool_job): counts only, no identifiers.
CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  attempt_id TEXT,
  props TEXT,
  path TEXT,
  created_at TEXT NOT NULL
);
