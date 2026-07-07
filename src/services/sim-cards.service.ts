import { NativeModules, Platform } from 'react-native';
import SimCardsManagerModule, {
  requestCellularNetworkPermission,
  type EsimConfig,
} from 'react-native-sim-cards-manager';

import type { EsimSetupInput, SimCard } from '@/types/sim-card';

export function isSimModuleAvailable() {
  return Platform.OS !== 'web' && Boolean(NativeModules.SimCardsManager);
}

export function getSimPlatformLabel() {
  if (Platform.OS === 'web') {
    return 'Web (unsupported)';
  }

  if (!isSimModuleAvailable()) {
    return `${Platform.OS} (native module not linked — use a dev build)`;
  }

  return Platform.OS;
}

function formatError(error: unknown) {
  if (error && typeof error === 'object') {
    const record = error as { message?: string; code?: string };
    const code = record.code ? ` [code ${record.code}]` : '';
    return `${record.message ?? 'Unknown error'}${code}`;
  }

  return String(error);
}

export async function fetchSimCardsWithPermission() {
  const cards = await SimCardsManagerModule.getSimCards();
  return cards as SimCard[];
}

export async function fetchSimCardsNative() {
  const cards = await SimCardsManagerModule.getSimCardsNative();
  return cards as SimCard[];
}

export async function requestSimPermissions() {
  return requestCellularNetworkPermission(async () => 'granted');
}

export async function checkEsimSupport() {
  return SimCardsManagerModule.isEsimSupported();
}

export async function setupEsimProfile(input: EsimSetupInput) {
  const config: EsimConfig = {
    address: input.address,
    confirmationCode: input.confirmationCode,
    eid: input.eid,
    iccid: input.iccid,
    matchingId: input.matchingId,
    oid: input.oid,
  };

  return SimCardsManagerModule.setupEsim(config);
}

export { formatError as formatSimError };
