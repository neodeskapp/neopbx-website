---
title: Reports and scheduled exports
description: Run call and queue reports, download a CSV or PDF and send reports by email on a schedule.
order: 11
icon: bar_chart
---

Reports turn the call journal into tables for extensions, trunks, queues, agents and ring groups. Use them to check call volumes, waiting times and answered, abandoned or callback calls.

![A report with date filters, results and export actions](shot:docs-reports)

## Run and export a report

1. Open **Reports** and choose a report and a date range. Apply the filters the report offers, such as a department, queue or extension.
2. Read the rows and the total at the end. Use **Export CSV** for a spreadsheet or **Export PDF** for a printable table.
3. To email the report regularly, select **Schedule** or open **Scheduled reports** and select **Schedule a report**. Pick recipients, the file format and a daily, weekly or monthly time. Open the schedule to see its past runs.

Scheduled reports need [mail](/docs/server/mail). A run covers the previous day, week or month in each recipient's time zone. If the owner loses access, the run skips delivery. CSV exports show up to 100,000 rows and PDF exports up to 5,000. Totals include all rows. Reports count minutes and do not price calls. The agent state report does not count busy time from calls outside the queue.

## Permissions and command line

Use `report.view` for the departments you report on, plus `audit.view` for the audit report. Managing schedules needs `report.schedule`. A schedule uses the latest editor's permissions when it runs.

Run an extension report with the [report commands](/docs/command-line/reference/reports). See [report schedules](/docs/command-line/reference/report-schedules) for automated delivery.


```bash
neopbx reports run calls_by_extension --from 2026-12-01 --to 2026-12-07
```
