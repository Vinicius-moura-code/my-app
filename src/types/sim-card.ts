export type SimCard = {
  carrierName?: string;
  displayName?: string;
  isoCountryCode?: string;
  mobileCountryCode?: string;
  mobileNetworkCode?: string;
  isNetworkRoaming?: boolean;
  isDataRoaming?: boolean;
  simSlotIndex?: number;
  phoneNumber?: string;
  simSerialNumber?: string;
  subscriptionId?: number;
  allowsVOIP?: boolean;
};

export type SimFeedbackStatus = 'success' | 'error' | 'info';

export type SimFeedbackEntry = {
  id: string;
  status: SimFeedbackStatus;
  action: string;
  message: string;
  data?: unknown;
  timestamp: string;
};

export type EsimSetupInput = {
  address: string;
  confirmationCode?: string;
  eid?: string;
  iccid?: string;
  matchingId?: string;
  oid?: string;
};

export const ESIM_ERROR_CODES: Record<string, string> = {
  '0': 'Feature not available.',
  '1': 'Device does not support cellular plans.',
  '2': 'OS failed to add the plan.',
  '3': 'OS / permission / intent error.',
};
