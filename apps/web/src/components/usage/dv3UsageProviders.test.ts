// fork(ch-iwi): the Usage filter menu hides providers the DV³ allowlist blocks.
import { describe, expect, it } from "vite-plus/test";

import { dv3FilterMenuProviders } from "./dv3UsageProviders";

describe("dv3FilterMenuProviders", () => {
  it("offers only allowed providers", () => {
    expect(dv3FilterMenuProviders(new Set())).toEqual(["claude"]);
  });

  it("keeps a hidden blocked provider so it can be shown again", () => {
    expect(dv3FilterMenuProviders(new Set(["cursor"]))).toEqual(["claude", "cursor"]);
  });
});
