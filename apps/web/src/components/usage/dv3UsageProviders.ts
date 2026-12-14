// fork(ch-iwi): the Usage filter menu hides providers the DV³ allowlist blocks.
import { isProviderDriverAllowed, type UsageProviderKind } from "@t3tools/contracts";

import { PROVIDER_ORDER, PROVIDER_PRESENTATION } from "./usageProviders";

/** Providers the filter menu offers: the allowed ones, plus hidden ones so they can be shown again. */
export function dv3FilterMenuProviders(
  hiddenProviders: ReadonlySet<UsageProviderKind>,
): readonly UsageProviderKind[] {
  return PROVIDER_ORDER.filter(
    (provider) =>
      isProviderDriverAllowed(PROVIDER_PRESENTATION[provider].driverKind) ||
      hiddenProviders.has(provider),
  );
}
