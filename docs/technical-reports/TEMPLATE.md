# [TR-000] Title

> Based on Google SRE Postmortem, PagerDuty Incident Response, and Atlassian templates.

## Metadata

| Field        | Value                |
|--------------|----------------------|
| **Date**     | YYYY-MM-DD           |
| **Severity** | SEV-1 / SEV-2 / SEV-3 / SEV-4 |
| **Status**   | Draft / In Review / Complete |
| **Author**   |                      |
| **Commit**   |                      |

## Executive Summary
2-4 sentences: What happened? How long? What was the impact? What was the root cause?

## Impact
- **User-facing impact**: What did users experience?
- **Scope**: How many users / which features were affected?
- **Duration**: How long did the impact last?

## Timeline
| Time | Event |
|------|-------|
| HH:MM | Triggering event occurred |
| HH:MM | Issue detected |
| HH:MM | Investigation started |
| HH:MM | Root cause identified |
| HH:MM | Fix deployed |
| HH:MM | Service restored |

## Root Cause Analysis
Detailed technical explanation of *why* the issue occurred.

### Trigger
The specific event or change that initiated the issue.

### Root Cause
The systemic/underlying reason the trigger led to a failure.
Use the "5 Whys" technique when applicable:
1. Why? → ...
2. Why? → ...
3. Why? → ...

### Relevant Code
```
file:line — description
```

## Detection
- How was the issue detected? (automated alert / manual testing / user report)
- Time to detect (TTD): elapsed time from trigger to detection
- Were the right signals in place?

## Resolution
- What was done to fix the issue?
- Key code changes (with diff or description)

## Lessons Learned

### What went well
- Things that reduced severity or sped up response.

### What went wrong
- Things that increased severity or slowed response.

### Where we got lucky
- Things that could have made it worse but didn't.

## Action Items

| Action | Type | Priority | Owner | Status |
|--------|------|----------|-------|--------|
| Description | Prevent/Detect/Mitigate | P0-P3 | Name | Done/TODO |

## Tags
`tag1` `tag2` `tag3`
