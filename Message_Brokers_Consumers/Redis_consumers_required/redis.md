Consumers Required

=
Incoming Jobs/sec
/
Jobs processed per worker/sec

        Queue receives:
        500 jobs/sec

        Worker Processing:
        25 jobs/sec

        Need:

        500 / 25

        = 20 workers

Quick interview revision
Strategy Read behaviour Write behaviour
Cache-Aside App checks cache App updates DB/cache
Read-Through Cache loads missing data Depends on write policy
Write-Through Read from cache Cache + DB synchronously
Write-Behind Read from cache Cache first, DB asynchronously
Read-Around DB on cache miss Usually DB directly
Refresh-Ahead Cache proactively refreshed Background refresh
