/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

// Fork « factory » : les tickets sont modifiés par des agents, par l'API. Le tableau suit donc
// seul les tickets déplacés. Un ticket ouvert n'est jamais rechargé : on le lit sans être dérangé.

// Le tableau ne relit que les derniers tickets modifiés : c'est léger, donc fréquent.
export const BOARD_SYNC_INTERVAL = 5_000;

/** Vrai quand un rechargement gênerait : onglet caché, ou saisie en cours. */
export const isAutoRefreshPaused = (): boolean => {
  if (typeof document === "undefined") return true;
  if (document.visibilityState !== "visible") return true;
  const active = document.activeElement as HTMLElement | null;
  if (!active) return false;
  return active.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName);
};
