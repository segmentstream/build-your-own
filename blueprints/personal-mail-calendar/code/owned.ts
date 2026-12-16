// Synthetic transport test only. No live addresses or mailbox contents.
import {
  ActionRejected,
  action,
  connection,
  defineOntology,
  entity,
  p,
  role,
} from "@segmentstream/ontology";
import { Effect, Schema } from "effect";

const mail = connection("personal_mail", { owner: "user", description: "Selected mailbox." });
const calendar = connection("personal_calendar", {
  owner: "user",
  description: "Personal availability.",
});

const personalRequest = entity("personalRequest", {
  id: "ent_personal_request",
  label: "Personal request",
  plural: "Personal requests",
  title: "key",
  description: "Read-only connectivity demonstration.",
  writes: "actions",
  properties: { key: p.text({ managed: true, description: "Local reference." }) },
}).actions(() => ({
  checkAccounts: action({
    description: "Check two owned connections with a test transport.",
    input: Schema.Struct({}),
    connections: [mail, calendar],
    prepare: ({ principal }) =>
      Effect.gen(function* () {
        if (principal.kind !== "member")
          return yield* new ActionRejected({ message: "Member required." });
        const inbox = yield* mail.get("/users/me/profile");
        if (!inbox.ok) return { connected: false };
        const window = yield* calendar.post("/freeBusy", {
          json: {
            timeMin: "2030-01-01T10:00:00Z",
            timeMax: "2030-01-01T11:00:00Z",
            items: [{ id: "primary" }],
          },
        });
        // An HTTP success alone says nothing about a person's free time.
        return { connected: window.ok };
      }),
  }),
}));

export const ownedExample = defineOntology({
  entities: [personalRequest],
  connections: [mail, calendar],
  roles: [
    role("reader", {
      description: "Checks own connections.",
      permissions: ["personalRequest:checkAccounts"],
    }),
  ],
});
