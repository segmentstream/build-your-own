import { expect, test } from "vitest";
import { ticketState } from "./ticket-state";

test("two reporters on one release retain independent outcomes", () => {
  const tickets = ["first", "second"].map((reporter) => ({
    reporter,
    issue: "sample-issue",
    state: ticketState("open", "verified"),
  }));
  tickets[0].state = ticketState(tickets[0].state, "confirmed");
  tickets[1].state = ticketState(tickets[1].state, "failed");
  expect(tickets.map(({ state }) => state)).toEqual(["closed", "open"]);
});

test("linking preserves the queue", () => {
  expect(ticketState("open", "linked")).toEqual("open");
});

test("confirmation needs verification", () => {
  expect(ticketState("open", "confirmed")).toEqual("open");
});

test("a release needs a retest", () => {
  expect(ticketState("open", "verified")).toEqual("checking");
});

test("reporter confirms the fix", () => {
  expect(ticketState("checking", "confirmed")).toEqual("closed");
});

test("a regression reopens a ticket", () => {
  expect(ticketState("closed", "failed")).toEqual("open");
});
