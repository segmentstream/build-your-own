import { role, defineOntology } from "@segmentstream/ontology";

export const staffRoles = defineOntology({
  entities: [],
  roles: [
    role("sales", { description: "Sales", permissions: ["user:read"] }),
    role("team", { description: "Staff", permissions: ["app_feedback:submit"] }),
  ],
});

export const visitorRoles = defineOntology({
  entities: [],
  roles: [
    role("visitor", {description: "External reader", permissions: ["app_feedback:submit"]}),
    role("member", {description: "Staff only", permissions: ["user:read"]})
  ],
});

export const legacyRoles = defineOntology({
  entities: [],
  member: {permissions: ["user:read"]},
  roles: [role("designer", {description: "Designs campaigns", permissions: ["agent_tool:sandbox"]})],
});
