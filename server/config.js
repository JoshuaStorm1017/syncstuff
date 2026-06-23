export const APP_CONFIG = {
  "slug": "syncstuff",
  "name": "SyncStuff",
  "description": "Self-hosted data sync operations with pipelines, connectors, runs, schemas, incidents, destinations, analytics, audit history, and open exports.",
  "port": 4172,
  "dataEnv": "SYNCSTUFF_DATA",
  "dataFile": "syncstuff.json",
  "primaryCollection": "pipelines",
  "primaryLabel": "Pipeline",
  "displayDateField": "updatedAt",
  "theme": {
    "accent": "#4f46e5",
    "accentDark": "#3730a3",
    "highlight": "#0f766e",
    "danger": "#dc2626"
  },
  "workspaceFields": [
    {
      "name": "organizationName",
      "label": "Organization",
      "type": "text",
      "required": true
    },
    {
      "name": "syncPolicy",
      "label": "Sync policy",
      "type": "textarea",
      "required": true
    },
    {
      "name": "reviewCadence",
      "label": "Review cadence",
      "type": "text",
      "required": true
    },
    {
      "name": "environments",
      "label": "Environments",
      "type": "tags",
      "required": true
    },
    {
      "name": "dataStewards",
      "label": "Data stewards",
      "type": "tags",
      "required": true
    }
  ],
  "collections": [
    {
      "key": "pipelines",
      "label": "Pipelines",
      "navLabel": "Pipelines",
      "singular": "Pipeline",
      "prefix": "pipe",
      "description": "Pipeline records with connector, destination, owner, schedule, status, rows synced, and freshness.",
      "displayField": "title",
      "defaultSort": "lastSyncAt:desc",
      "filters": [
        "status",
        "schedule",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Pipeline",
          "type": "text",
          "required": true
        },
        {
          "name": "connectorId",
          "label": "Connector",
          "type": "relation",
          "collection": "connectors",
          "required": true
        },
        {
          "name": "destinationId",
          "label": "Destination",
          "type": "relation",
          "collection": "destinations",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "schedule",
          "label": "Schedule",
          "type": "select",
          "options": [
            "5 minutes",
            "Hourly",
            "Daily",
            "Manual"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Draft",
            "Active",
            "Backfilling",
            "Paused",
            "Failing",
            "Retired"
          ],
          "required": true
        },
        {
          "name": "rowsSynced",
          "label": "Rows synced",
          "type": "number",
          "required": true
        },
        {
          "name": "lastSyncAt",
          "label": "Last sync",
          "type": "date",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "connectors",
      "label": "Connectors",
      "navLabel": "Connectors",
      "singular": "Connector",
      "prefix": "conn",
      "description": "Source connectors with type, owner, status, renewal date, URI, authentication mode, and notes.",
      "displayField": "title",
      "defaultSort": "title:asc",
      "filters": [
        "status",
        "sourceType",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Connector",
          "type": "text",
          "required": true
        },
        {
          "name": "sourceType",
          "label": "Source type",
          "type": "select",
          "options": [
            "Postgres",
            "MySQL",
            "Salesforce",
            "S3",
            "REST API",
            "CSV"
          ],
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Healthy",
            "Needs review",
            "Rate limited",
            "Broken",
            "Paused"
          ],
          "required": true
        },
        {
          "name": "renewalDate",
          "label": "Renewal date",
          "type": "date",
          "required": true
        },
        {
          "name": "sourceUri",
          "label": "Source URI",
          "type": "url"
        },
        {
          "name": "authMode",
          "label": "Auth mode",
          "type": "select",
          "options": [
            "Local secret",
            "Read-only user",
            "OAuth export",
            "Static file"
          ],
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "syncRuns",
      "label": "Sync Runs",
      "navLabel": "Runs",
      "singular": "Sync Run",
      "prefix": "run",
      "description": "Run history with status, rows, duration, error summary, and notes.",
      "displayField": "title",
      "defaultSort": "startedAt:desc",
      "filters": [
        "status",
        "durationMinutes"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Run",
          "type": "text",
          "required": true
        },
        {
          "name": "pipelineId",
          "label": "Pipeline",
          "type": "relation",
          "collection": "pipelines",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Succeeded",
            "Failed",
            "Retrying",
            "Running",
            "Canceled"
          ],
          "required": true
        },
        {
          "name": "startedAt",
          "label": "Started",
          "type": "date",
          "required": true
        },
        {
          "name": "rowsSynced",
          "label": "Rows synced",
          "type": "number",
          "required": true
        },
        {
          "name": "durationMinutes",
          "label": "Duration minutes",
          "type": "number",
          "required": true
        },
        {
          "name": "errorSummary",
          "label": "Error summary",
          "type": "textarea"
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "schemas",
      "label": "Schemas",
      "navLabel": "Schemas",
      "singular": "Schema Change",
      "prefix": "sch",
      "description": "Schema changes with object name, change type, status, detected date, owner, and notes.",
      "displayField": "title",
      "defaultSort": "detectedAt:desc",
      "filters": [
        "status",
        "changeType",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Schema change",
          "type": "text",
          "required": true
        },
        {
          "name": "pipelineId",
          "label": "Pipeline",
          "type": "relation",
          "collection": "pipelines",
          "required": true
        },
        {
          "name": "objectName",
          "label": "Object",
          "type": "text",
          "required": true
        },
        {
          "name": "changeType",
          "label": "Change type",
          "type": "select",
          "options": [
            "Added column",
            "Removed column",
            "Type change",
            "New table",
            "Deleted table"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Detected",
            "Approved",
            "Applied",
            "Blocked"
          ],
          "required": true
        },
        {
          "name": "detectedAt",
          "label": "Detected",
          "type": "date",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "incidents",
      "label": "Incidents",
      "navLabel": "Incidents",
      "singular": "Incident",
      "prefix": "inc",
      "description": "Pipeline incidents with severity, status, owner, impact, and summary.",
      "displayField": "title",
      "defaultSort": "openedAt:desc",
      "filters": [
        "status",
        "severity",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Incident",
          "type": "text",
          "required": true
        },
        {
          "name": "pipelineId",
          "label": "Pipeline",
          "type": "relation",
          "collection": "pipelines",
          "required": true
        },
        {
          "name": "severity",
          "label": "Severity",
          "type": "select",
          "options": [
            "SEV1",
            "SEV2",
            "SEV3",
            "SEV4"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Open",
            "Investigating",
            "Monitoring",
            "Resolved",
            "Closed"
          ],
          "required": true
        },
        {
          "name": "openedAt",
          "label": "Opened",
          "type": "date",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "impact",
          "label": "Impact",
          "type": "textarea",
          "required": true
        },
        {
          "name": "summary",
          "label": "Summary",
          "type": "textarea",
          "required": true
        }
      ]
    },
    {
      "key": "destinations",
      "label": "Destinations",
      "navLabel": "Destinations",
      "singular": "Destination",
      "prefix": "dest",
      "description": "Destination systems with type, owner, region, status, warehouse URI, and notes.",
      "displayField": "title",
      "defaultSort": "title:asc",
      "filters": [
        "status",
        "type",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Destination",
          "type": "text",
          "required": true
        },
        {
          "name": "type",
          "label": "Type",
          "type": "select",
          "options": [
            "Snowflake",
            "BigQuery",
            "Postgres",
            "S3",
            "DuckDB"
          ],
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "region",
          "label": "Region",
          "type": "select",
          "options": [
            "US",
            "EU",
            "Global"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Ready",
            "At risk",
            "Migrating",
            "Paused"
          ],
          "required": true
        },
        {
          "name": "warehouseUri",
          "label": "Warehouse URI",
          "type": "url"
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    }
  ],
  "metrics": [
    {
      "key": "activePipelines",
      "label": "Active pipelines",
      "type": "countWhere",
      "collection": "pipelines",
      "where": {
        "status": "Active"
      },
      "helper": "Pipelines syncing on schedule"
    },
    {
      "key": "rowsSynced",
      "label": "Rows synced",
      "type": "sum",
      "collection": "syncRuns",
      "field": "rowsSynced",
      "format": "number",
      "helper": "Rows synced in recorded runs"
    },
    {
      "key": "failedRuns",
      "label": "Failed runs",
      "type": "countWhere",
      "collection": "syncRuns",
      "where": {
        "status": "Failed"
      },
      "helper": "Runs requiring attention"
    },
    {
      "key": "renewalsDue",
      "label": "Connector renewals",
      "type": "dueSoon",
      "collection": "connectors",
      "dateField": "renewalDate",
      "days": 45,
      "helper": "Connector contracts due in 45 days"
    }
  ],
  "actions": [
    {
      "key": "advancePipeline",
      "label": "Advance pipeline",
      "collection": "pipelines",
      "type": "nextOption",
      "field": "status",
      "activity": "advanced pipeline"
    },
    {
      "key": "retryRun",
      "label": "Retry run",
      "collection": "syncRuns",
      "type": "set",
      "field": "status",
      "activity": "queued sync run retry",
      "value": "Retrying"
    },
    {
      "key": "resolveIncident",
      "label": "Resolve incident",
      "collection": "incidents",
      "type": "set",
      "field": "status",
      "activity": "resolved pipeline incident",
      "value": "Resolved"
    }
  ],
  "seeds": {
    "workspace": {
      "id": "workspace_syncstuff",
      "organizationName": "Harbor Data Platform",
      "syncPolicy": "Every pipeline must connect to a connector, destination, schema review, run evidence, incident history, and exportable activity record.",
      "reviewCadence": "Daily failed-run review and weekly schema-change review",
      "environments": [
        "Production",
        "Staging",
        "Backfill"
      ],
      "dataStewards": [
        "Priya Shah",
        "Sam Holder",
        "Imani Cole"
      ],
      "updatedAt": "2026-06-21T09:00:00.000Z"
    },
    "session": {
      "userId": "usr_local",
      "userName": "Local Data Sync Admin",
      "role": "admin"
    },
    "connectors": [
      {
        "id": "conn_salesforce",
        "title": "Salesforce accounts",
        "sourceType": "Salesforce",
        "owner": "Priya Shah",
        "status": "Healthy",
        "renewalDate": "2026-07-12",
        "sourceUri": "https://salesforce.example.local",
        "authMode": "OAuth export",
        "notes": "Account and opportunity source.",
        "archivedAt": null,
        "createdAt": "2026-06-15T10:00:00.000Z",
        "updatedAt": "2026-06-21T09:00:00.000Z"
      },
      {
        "id": "conn_billing",
        "title": "Billing Postgres",
        "sourceType": "Postgres",
        "owner": "Sam Holder",
        "status": "Rate limited",
        "renewalDate": "2026-07-02",
        "sourceUri": "postgres://billing.example.local/readonly",
        "authMode": "Read-only user",
        "notes": "Read replica throttled during close.",
        "archivedAt": null,
        "createdAt": "2026-06-15T11:00:00.000Z",
        "updatedAt": "2026-06-21T08:30:00.000Z"
      },
      {
        "id": "conn_events",
        "title": "Product events S3",
        "sourceType": "S3",
        "owner": "Imani Cole",
        "status": "Healthy",
        "renewalDate": "2026-08-15",
        "sourceUri": "s3://example-product-events",
        "authMode": "Local secret",
        "notes": "Hourly product event drops.",
        "archivedAt": null,
        "createdAt": "2026-06-15T12:00:00.000Z",
        "updatedAt": "2026-06-20T12:00:00.000Z"
      }
    ],
    "destinations": [
      {
        "id": "dest_warehouse",
        "title": "Analytics warehouse",
        "type": "Snowflake",
        "owner": "Priya Shah",
        "region": "US",
        "status": "Ready",
        "warehouseUri": "https://warehouse.example.local",
        "notes": "Primary BI destination.",
        "archivedAt": null,
        "createdAt": "2026-06-15T13:00:00.000Z",
        "updatedAt": "2026-06-21T09:00:00.000Z"
      },
      {
        "id": "dest_lake",
        "title": "Event lake",
        "type": "S3",
        "owner": "Imani Cole",
        "region": "US",
        "status": "Ready",
        "warehouseUri": "s3://example-lake",
        "notes": "Raw and curated event storage.",
        "archivedAt": null,
        "createdAt": "2026-06-15T14:00:00.000Z",
        "updatedAt": "2026-06-20T14:00:00.000Z"
      },
      {
        "id": "dest_finance",
        "title": "Finance mart",
        "type": "Postgres",
        "owner": "Sam Holder",
        "region": "US",
        "status": "At risk",
        "warehouseUri": "postgres://finance.example.local/reporting",
        "notes": "Close reporting workload is elevated.",
        "archivedAt": null,
        "createdAt": "2026-06-15T15:00:00.000Z",
        "updatedAt": "2026-06-21T08:30:00.000Z"
      }
    ],
    "pipelines": [
      {
        "id": "pipe_salesforce_accounts",
        "title": "Salesforce account sync",
        "connectorId": "conn_salesforce",
        "destinationId": "dest_warehouse",
        "owner": "Priya Shah",
        "schedule": "Hourly",
        "status": "Active",
        "rowsSynced": 842000,
        "lastSyncAt": "2026-06-21",
        "notes": "Core CRM account sync for revenue reporting.",
        "archivedAt": null,
        "createdAt": "2026-06-16T10:00:00.000Z",
        "updatedAt": "2026-06-21T09:00:00.000Z"
      },
      {
        "id": "pipe_billing_invoices",
        "title": "Billing invoice sync",
        "connectorId": "conn_billing",
        "destinationId": "dest_finance",
        "owner": "Sam Holder",
        "schedule": "Hourly",
        "status": "Failing",
        "rowsSynced": 129500,
        "lastSyncAt": "2026-06-20",
        "notes": "Rate limit failures during month-end close.",
        "archivedAt": null,
        "createdAt": "2026-06-16T11:00:00.000Z",
        "updatedAt": "2026-06-21T08:30:00.000Z"
      },
      {
        "id": "pipe_product_events",
        "title": "Product event lake sync",
        "connectorId": "conn_events",
        "destinationId": "dest_lake",
        "owner": "Imani Cole",
        "schedule": "5 minutes",
        "status": "Backfilling",
        "rowsSynced": 2450000,
        "lastSyncAt": "2026-06-21",
        "notes": "Backfilling late-arriving event partition.",
        "archivedAt": null,
        "createdAt": "2026-06-16T12:00:00.000Z",
        "updatedAt": "2026-06-21T08:45:00.000Z"
      }
    ],
    "syncRuns": [
      {
        "id": "run_salesforce_ok",
        "title": "Salesforce hourly run",
        "pipelineId": "pipe_salesforce_accounts",
        "status": "Succeeded",
        "startedAt": "2026-06-21",
        "rowsSynced": 18400,
        "durationMinutes": 12,
        "errorSummary": "",
        "notes": "Healthy incremental run.",
        "archivedAt": null,
        "createdAt": "2026-06-21T08:00:00.000Z",
        "updatedAt": "2026-06-21T08:12:00.000Z"
      },
      {
        "id": "run_billing_failed",
        "title": "Billing close run",
        "pipelineId": "pipe_billing_invoices",
        "status": "Failed",
        "startedAt": "2026-06-21",
        "rowsSynced": 2600,
        "durationMinutes": 38,
        "errorSummary": "Read replica rate limit exceeded.",
        "notes": "Retry after finance batch window.",
        "archivedAt": null,
        "createdAt": "2026-06-21T07:00:00.000Z",
        "updatedAt": "2026-06-21T07:38:00.000Z"
      },
      {
        "id": "run_events_backfill",
        "title": "Event partition backfill",
        "pipelineId": "pipe_product_events",
        "status": "Running",
        "startedAt": "2026-06-21",
        "rowsSynced": 550000,
        "durationMinutes": 64,
        "errorSummary": "",
        "notes": "Backfill is processing late partition.",
        "archivedAt": null,
        "createdAt": "2026-06-21T06:30:00.000Z",
        "updatedAt": "2026-06-21T07:34:00.000Z"
      }
    ],
    "schemas": [
      {
        "id": "sch_account_owner",
        "title": "Account owner column",
        "pipelineId": "pipe_salesforce_accounts",
        "objectName": "accounts.owner_region",
        "changeType": "Added column",
        "status": "Approved",
        "detectedAt": "2026-06-20",
        "owner": "Priya Shah",
        "notes": "Approved for downstream territory dashboard.",
        "archivedAt": null,
        "createdAt": "2026-06-20T08:00:00.000Z",
        "updatedAt": "2026-06-20T09:00:00.000Z"
      },
      {
        "id": "sch_invoice_total",
        "title": "Invoice total type change",
        "pipelineId": "pipe_billing_invoices",
        "objectName": "invoices.total",
        "changeType": "Type change",
        "status": "Blocked",
        "detectedAt": "2026-06-21",
        "owner": "Sam Holder",
        "notes": "Finance mart expects numeric decimal; source emitted string.",
        "archivedAt": null,
        "createdAt": "2026-06-21T07:00:00.000Z",
        "updatedAt": "2026-06-21T08:00:00.000Z"
      },
      {
        "id": "sch_event_context",
        "title": "Event context object",
        "pipelineId": "pipe_product_events",
        "objectName": "events.context",
        "changeType": "New table",
        "status": "Detected",
        "detectedAt": "2026-06-21",
        "owner": "Imani Cole",
        "notes": "Review storage impact before applying.",
        "archivedAt": null,
        "createdAt": "2026-06-21T08:00:00.000Z",
        "updatedAt": "2026-06-21T08:30:00.000Z"
      }
    ],
    "incidents": [
      {
        "id": "inc_billing_rate",
        "title": "Billing sync rate limited",
        "pipelineId": "pipe_billing_invoices",
        "severity": "SEV2",
        "status": "Investigating",
        "openedAt": "2026-06-21",
        "owner": "Sam Holder",
        "impact": "Finance mart invoice data is delayed for month-end reports.",
        "summary": "Read replica limit blocks invoice sync during close workload.",
        "archivedAt": null,
        "createdAt": "2026-06-21T07:30:00.000Z",
        "updatedAt": "2026-06-21T08:30:00.000Z"
      },
      {
        "id": "inc_event_backfill",
        "title": "Event partition backfill",
        "pipelineId": "pipe_product_events",
        "severity": "SEV3",
        "status": "Monitoring",
        "openedAt": "2026-06-20",
        "owner": "Imani Cole",
        "impact": "Product analytics delayed for one partition.",
        "summary": "Backfill is catching up after late S3 delivery.",
        "archivedAt": null,
        "createdAt": "2026-06-20T07:30:00.000Z",
        "updatedAt": "2026-06-21T08:45:00.000Z"
      },
      {
        "id": "inc_salesforce_schema",
        "title": "Salesforce schema review",
        "pipelineId": "pipe_salesforce_accounts",
        "severity": "SEV4",
        "status": "Resolved",
        "openedAt": "2026-06-19",
        "owner": "Priya Shah",
        "impact": "No customer impact; schema review completed.",
        "summary": "New owner region column approved.",
        "archivedAt": null,
        "createdAt": "2026-06-19T07:30:00.000Z",
        "updatedAt": "2026-06-20T09:00:00.000Z"
      }
    ],
    "activity": [
      {
        "id": "act_sync_1",
        "actor": "Local Data Sync Admin",
        "action": "advanced pipeline",
        "entityType": "pipelines",
        "entityId": "pipe_product_events",
        "metadata": {
          "Pipeline": "Product event lake sync"
        },
        "createdAt": "2026-06-21T08:45:00.000Z"
      },
      {
        "id": "act_sync_2",
        "actor": "Local Data Sync Admin",
        "action": "queued sync run retry",
        "entityType": "syncRuns",
        "entityId": "run_billing_failed",
        "metadata": {
          "Run": "Billing close run"
        },
        "createdAt": "2026-06-21T08:00:00.000Z"
      }
    ]
  }
};
