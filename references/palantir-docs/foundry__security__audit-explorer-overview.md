<!-- source: https://www.palantir.com/docs/foundry/security/audit-explorer-overview/ | fetched: 2026-12-11 -->
# [](#audit-explorer-beta)Audit Explorer \[Beta\]

Beta

Audit Explorer is in the [beta](/docs/foundry/platform-overview/development-life-cycle/) phase of development and may not be available on your enrollment. Functionality may change during active development.

Audit Explorer is a [data governance](/docs/foundry/security/data-protection-and-governance/) application for searching and reviewing [`audit.3`](/docs/foundry/security/audit-logs-overview/#audit3-logs) audit logs in Foundry. You can filter audit logs by user, event, resource, and time, and review activity over time in charts. Audit Explorer supports security investigations, compliance reviews, and oversight of how data is used in Foundry.

A privacy best practice is to search audit logs only for a defined oversight or compliance purpose, with access limited to the people who need it for that purpose. Audit logs can contain personally identifiable information, such as names and email addresses, so keep each search proportionate to the question you need to answer. Audit Explorer [records every search](#searches-are-logged), which keeps reviewers accountable for how they use audit data. Review [privacy and civil liberties in practice](/docs/foundry/privacy-civil-liberties/pcl-in-practice/) for guidance on [purpose limitation](/docs/foundry/privacy-civil-liberties/pcl-in-practice/#purpose-limitation), [access governance](/docs/foundry/privacy-civil-liberties/pcl-in-practice/#access-governance), and [accountability](/docs/foundry/privacy-civil-liberties/pcl-in-practice/#accountability). All uses of Audit Explorer must adhere to Palantir's [Acceptable Use Policy ↗](https://palantir.pactsafe.io/#ucr-985315).

![A search tab in Audit Explorer shows the sidebar, the Charts card with the Log frequency chart, and the Logs table.](/docs/resources/foundry/security/audit-explorer-explore-view.png)

_All screenshots use notional data._

## [](#how-audit-explorer-works)How Audit Explorer works

Audit Explorer reads logs from an audit table: an [Iceberg table](/docs/foundry/iceberg/overview/) that an `audit.3` [audit export](/docs/foundry/security/audit-logs-overview/#audit-export-to-foundry) writes to. To create the export, you need permission to create audit exports for the organization. The **Organization administrator** role grants this permission by default. Learn more about how to [create an audit table](/docs/foundry/security/audit-explorer-set-up/#create-an-iceberg-audit-export).

Keep the following in mind when you use Audit Explorer:

*   **Supported tables:** Audit Explorer opens only tables with the [`audit.3` schema](/docs/foundry/security/audit-logs-overview/#audit3-logs).
*   **Your own permissions:** Audit Explorer runs queries with your own permissions and does not grant additional access. You need [permission to read](/docs/foundry/iceberg/permissions/) the table and must satisfy its [markings](/docs/foundry/iceberg/markings/). If you do not have permission to read a table, Audit Explorer shows the same error as for a table with the wrong schema. To find out whether permissions or the schema caused the error, read the [error details](/docs/foundry/security/audit-explorer-set-up/#table-does-not-match-the-expected-schema).
*   **Only logs in the audit table:** Audit Explorer shows only the logs that have reached the audit table, so recent activity might not appear yet. An empty result for a recent period does not necessarily mean that no activity occurred. Learn more about how to [check data freshness](/docs/foundry/security/audit-explorer-set-up/#check-data-freshness).

## [](#key-features)Key features

*   **Search and filter:** Build a search in the sidebar. Filter by time, user, event type, category, resource, or Ontology resource, and add free-text terms. Choose event types from a curated list of recommended events. Learn more about how to [search and filter audit logs](/docs/foundry/security/audit-explorer-search/).
*   **Charts:** See when matching events occurred and which event types are most frequent. Learn more about [charts](/docs/foundry/security/audit-explorer-review-results/#charts).
*   **Logs table:** Show or hide columns, and right-click most values to include only that value, exclude it, or pivot to a new search. Right-click a **Time** value to zoom the time range around that log. Learn more about [the **Logs** table](/docs/foundry/security/audit-explorer-review-results/#logs-table).
*   **Log details:** See who did what, when, and from where, with readable summaries for events such as Ontology actions and function executions. Learn more about how to [view audit log details](/docs/foundry/security/audit-explorer-log-details/).
*   **Sessions:** List sessions to follow the sequence of a user's activity, and review [Checkpoints](/docs/foundry/checkpoints/overview/) justifications. Learn more about how to [explore user sessions](/docs/foundry/security/audit-explorer-sessions/).

## [](#access-audit-explorer)Access Audit Explorer

Open Audit Explorer from the [Applications portal](/docs/foundry/getting-started/orientation-and-nav/#applications-portal) in the workspace navigation sidebar. Search for it by name, or find it under **Security & governance**.

![The Applications portal lists Audit Explorer under Security & governance.](/docs/resources/foundry/security/audit-explorer-applications-portal.png)

If you do not see Audit Explorer, contact your platform administrator to [modify application access](/docs/foundry/administration/configure-application-access/#customize-application-access) in Control Panel. Platform administrators can also use application access to restrict Audit Explorer to the groups that need it. Application access controls only who can open Audit Explorer. In other applications, the audit table's own permissions and markings control access to it.

The first time you open Audit Explorer, you must [acknowledge the usage guidance](/docs/foundry/security/audit-explorer-set-up/#acknowledge-the-usage-guidance).

## [](#searches-are-logged)Searches are logged

Audit Explorer writes an audit log each time you run a search, so that your use of audit data is itself [auditable](/docs/foundry/privacy-civil-liberties/pcl-in-practice/#accountability). Each log uses the `dataSearch` [category](/docs/foundry/security/audit-log-categories/#available-categories) and records the following:

*   The audit table you searched
*   Your filters and free-text terms
*   The time range you chose and the time window it covered when Audit Explorer logged the search

The log does not record the SQL query, the results, which logs you viewed or opened, or whether the search completed. Each log's result is `SUCCESS`, which means that the search was logged, not that it returned results.

Audit Explorer logs a search when you do any of the following:

*   Open a table
*   Open or switch to a tab
*   Apply a filter change
*   Reset filters
*   Apply a recent search
*   Change the time range
*   Select **Refresh**

While you edit a filter, Audit Explorer does not log anything until you select **Apply**. The exception is **Free text search** in the **Add new filter** menu, which runs and logs the search as soon as you select it. Audit Explorer does not log scrolling, sorting, changing columns, loading filter value suggestions, browsing the **Select event types** dialog, reordering filters, or opening log details as separate searches.

Reviewers can find these logs by selecting **Submit Audit Explorer query** under **Access and administration** in the **Select event types** dialog, which filters on the event name `AUDIT_EXPLORER.QUERY_SUBMIT`. Filtering on the `dataSearch` category alone also matches searches in other applications. To review searches of a single audit table, also add a **Resources** filter with that table's resource identifier (RID). Learn more about [audit log searches](/docs/foundry/security/audit-explorer-log-details/#audit-log-searches).

Search logs reach your organization's audit export like other `audit.3` logs. In exported logs, the filters are a JSON value in the `requestFields.dataSearchContext` entry whose description is `auditExplorerQueryFilters`, and the searched table is in `resultFields.dataSearchResults`. The format of the JSON value may change.

![The log detail panel for an Audit Explorer search log shows the recorded Time range and Query filters.](/docs/resources/foundry/security/audit-explorer-log-detail-search-summary.png)

## [](#best-practices-and-limitations)Best practices and limitations

Searches consume Foundry [compute](/docs/foundry/sql-warehousing/compute-usage/), and some results require careful interpretation.

### [](#keep-searches-narrow)Keep searches narrow

To limit compute use, follow these practices:

*   Use the shortest time range that answers your question.
*   On large tables, avoid an empty time range, which appears as **All time**. Audit Explorer scopes filter value suggestions by the time range only, not by your other filters. With **All time**, opening the value suggestions of a filter such as **Service** reads that column across the whole table. Selecting **All event types** in the **Select event types** dialog does the same. The **Log frequency** chart also shows no bars, and the result count shows only the rows loaded so far.
*   Keep the default sort, with the newest **Time** first. Other sorts read every row in the time range that matches your filters.
*   Close Audit Explorer when you finish. While a search tab is open, Audit Explorer checks the table for its newest log every 60 seconds and each time you return to the browser window. It does this even when you are not searching.

### [](#time-zones)Time zones

Audit Explorer has no time zone setting. It handles times as follows:

*   The **Logs** table, log detail panel, charts, and time range control show formatted times in your browser's local time zone, without a time zone abbreviation. You also enter times in local time. If you select **Show raw values** on the **Time** column, it shows the stored value in Coordinated Universal Time (UTC).
*   **Log frequency** bars start on UTC boundaries, such as midnight UTC. If your browser's time zone is not UTC, bar labels might show a local time other than midnight, or the previous or next calendar day.
*   **Copy timestamp** in the **Time** cell menu copies the time in UTC, for example `2026-10-12T14:03:00.000Z`.

### [](#counts-include-duplicate-rows)Counts include duplicate rows

Audit log delivery to Foundry can create duplicate rows, and counts include them. Result counts, charts, and session **Events** counts can therefore be slightly higher than the number of unique events. Rows with the same **Log entry ID** are duplicates. For exact counts, deduplicate on [`logEntryId`](/docs/foundry/security/audit-logs-overview/#audit3-schema-reference).

### [](#limits)Limits

Limit

Value

Logs per page in the **Logs** table

100 rows

Filter value suggestions

1,000 most frequent values in the time range

**Log frequency** chart

2,000 bars

**Event types** chart

10 most frequent event names

Matches in the **User** and **Resources** filters

20 matches

**All event types** in the **Select event types** dialog

1,000 most frequent event names in the time range

Recent searches

8 per table

Sessions in a session explorer tab

1,000 most recent sessions

Query time limit

5 minutes, after which Audit Explorer cancels the query

## [](#next-steps)Next steps

*   [Set up Audit Explorer](/docs/foundry/security/audit-explorer-set-up/) to select or create an audit table.
*   Learn more about [audit logs](/docs/foundry/security/audit-logs-overview/), [audit log categories](/docs/foundry/security/audit-log-categories/), and how to [monitor audit logs](/docs/foundry/security/monitor-audit-logs/).

[←

PREVIOUSMonitor audit logs

](/docs/foundry/security/monitor-audit-logs/)

[

NEXTSet up Audit Explorer

→](/docs/foundry/security/audit-explorer-set-up/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
