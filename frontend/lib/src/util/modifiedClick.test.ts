/**
 * Copyright (c) Streamlit Inc. (2018-2022) Snowflake Inc. (2022-2026)
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { isModifiedClick } from "./modifiedClick"

function makeEvent(
  overrides: Partial<Parameters<typeof isModifiedClick>[0]> = {}
): Parameters<typeof isModifiedClick>[0] {
  return {
    button: 0,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    altKey: false,
    ...overrides,
  }
}

describe("isModifiedClick", () => {
  it.each([
    ["plain primary click", makeEvent()],
    ["primary click with no modifiers", makeEvent({ button: 0 })],
  ])("returns false for %s", (_name, event) => {
    expect(isModifiedClick(event)).toBe(false)
  })

  it.each([
    ["ctrl-click", makeEvent({ ctrlKey: true })],
    ["cmd-click", makeEvent({ metaKey: true })],
    ["shift-click", makeEvent({ shiftKey: true })],
    ["alt-click", makeEvent({ altKey: true })],
    ["middle click", makeEvent({ button: 1 })],
    ["secondary click", makeEvent({ button: 2 })],
  ])("returns true for %s", (_name, event) => {
    expect(isModifiedClick(event)).toBe(true)
  })
})
