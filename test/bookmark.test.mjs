import assert from "node:assert/strict";
import test from "node:test";
import { classifyEntry } from "../contracts/entry.ts";
import { bookmarkNotice, noticeRoute } from "../src/bookmark.ts";

test("all management bookmarks result in the same explicit sign-in action", () => {
  const expected = bookmarkNotice("management", "web");
  assert.deepEqual(expected.action, {
    href: "/admin/#/login", rel: "noreferrer", label: "进入管理端"
  });
  assert.equal(noticeRoute, "/management-entry");
  for (const path of [
    "members", "members/demo_0001", "members/demo_0001/history",
    "organizations", "verification", "statistics", "settings/self-fill"
  ]) {
    const value = classifyEntry("#/" + path + "?filter=synthetic&next=//invalid");
    const notice = bookmarkNotice(value, "web");
    assert.deepEqual(notice, expected);
    assert.doesNotMatch(JSON.stringify(notice), /demo_0001|synthetic|invalid/);
  }
});

test("demo cannot launch another application", () => {
  assert.equal(bookmarkNotice("management", "demo").action, null);
  assert.equal(bookmarkNotice("management", "invalid").action, null);
});

test("other routes keep their current behavior", () => {
  for (const hash of [
    "#/self-fill", "#/self-fill?source=code", "#/", "#/me", "#/guide", "#/receipt",
    "#/unknown", "#/members/..", "#/members/%2Fexample", "#//attacker.invalid"
  ]) assert.equal(bookmarkNotice(classifyEntry(hash), "web"), null);
});
