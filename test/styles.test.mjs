import { test } from "node:test"
import assert from "node:assert/strict"
import { load, plain } from "./load.mjs"

const { DOCK_STYLES, dockLook, magnifyScale } = load("styles")
const { DOCK_OPTIONS } = load("groups")

test("every style option has a look", () => {
  assert.deepEqual(plain(Object.keys(DOCK_STYLES)).sort(), plain(DOCK_OPTIONS.style).sort())
})

test("dockLook returns each style's traits", () => {
  assert.equal(dockLook("island").fill, 1)
  assert.equal(dockLook("glass").borderColor, "accent")
  assert.ok(dockLook("glass").fill < 1)
  assert.equal(dockLook("pill").radius, "full")
  assert.equal(dockLook("pill").indicator, "dot")
  assert.equal(dockLook("flat").fullWidth, true)
  assert.equal(dockLook("flat").flush, true)
  assert.equal(dockLook("flat").edge, "top")
  assert.equal(dockLook("minimal").fill, 0)
  assert.equal(dockLook("minimal").border, 0)
})

test("dockLook falls back to island for an unknown style", () => {
  assert.equal(dockLook("neon"), dockLook("island"))
  assert.equal(dockLook(undefined), dockLook("island"))
})

test("magnifyScale peaks at the pointer", () => {
  assert.equal(magnifyScale(100, 100, 40), 1.5)
})

test("magnifyScale falls off with distance and stops at 2.5 tiles", () => {
  const near = magnifyScale(140, 100, 40)
  const far = magnifyScale(180, 100, 40)
  assert.ok(near < 1.5 && near > far && far > 1)
  assert.equal(magnifyScale(200, 100, 40), 1)
  assert.equal(magnifyScale(400, 100, 40), 1)
  assert.equal(magnifyScale(60, 100, 40), near)
})

test("magnifyScale is 1 with no pointer or no tile size", () => {
  assert.equal(magnifyScale(-1, 100, 40), 1)
  assert.equal(magnifyScale(100, 100, 0), 1)
})
