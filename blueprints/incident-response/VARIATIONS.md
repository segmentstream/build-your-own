# Incident response choices

## Which alerts should page someone?

**Default.** Route new episodes to a human triage queue and collapse repeats within the same service.

**Alternative.** Use a reviewed on-call rotation for urgent signals with a tested fallback if delivery fails.

Repeat this scenario with the chosen rule and record the expected difference in the project tests. Replay an old healthy event after a newer failure. Keep the incident open and preserve the escalation deadline.

## Intake

Start with one reviewed source for Signal. When two tools feed the same process, namespace `sourceKey` by origin and require a confirmed mapping before merging records. Keep ambiguous matches out of `resolveIncident`.

## Rollout

Begin with an internal preview. Run against a second system only after the owner has agreed how to compare outcomes and which system can write. Keep monitoring and reliable paging infrastructure. Drill delayed events and provider outages before relying on automation.
