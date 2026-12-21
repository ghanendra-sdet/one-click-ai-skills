// Decides whether a source may be copied to this machine, from its recorded licence.
// Local copies are for the user's own use; nothing here republishes upstream content.
const COPY_OK = /^(MIT|ISC|0BSD|BSD-[234]-Clause|Apache-2\.0|MPL-2\.0|(A|L)?GPL-[23]\.0|CC0-1\.0|CC-BY(-SA)?-[34]\.0|Unlicense|Elastic-2\.0|FSL-1\.1-ALv2)$/;

export function licenceGate(license) {
  const { spdx, basis } = license;
  if (basis === 'none' || basis === 'none-at-root' || spdx === 'NONE') return { eligible: false, reason: 'No licence found, so all rights are reserved by the author' };
  if (basis === 'claimed-only') return { eligible: false, reason: 'A licence is claimed in the README but there is no licence file' };
  if (basis === 'restricted') return { eligible: false, reason: 'The licence restricts copying the content' };
  if (!spdx.split(/ (?:AND|OR) /).every((s) => COPY_OK.test(s))) return { eligible: false, reason: `Licence ${spdx} is not on the reviewed list` };
  if (basis === 'per-folder') return { eligible: true, perFolder: true, reason: 'Only folders that carry their own licence file' };
  return { eligible: true, reason: basis === 'source-available' ? `${spdx} is source-available: local use is allowed, offering it as a service is not` : `${spdx} allows copying with the licence text kept` };
}

// Identify a licence from its text. Used to notice when upstream changed it.
export function identifyLicence(text) {
  const t = text.replace(/\s+/g, ' ').slice(0, 6000);
  const rules = [
    [/Functional Source License/i, 'FSL-1.1-ALv2'], [/Elastic License 2\.0/i, 'Elastic-2.0'], [/Business Source License/i, 'BUSL-1.1'],
    [/dual-license model/i, 'MULTIPLE'], [/AFFERO GENERAL PUBLIC LICENSE/i, 'AGPL-3.0'], [/GNU LESSER GENERAL/i, 'LGPL-3.0'], [/GNU GENERAL PUBLIC LICENSE/i, 'GPL-3.0'],
    [/Mozilla Public License/i, 'MPL-2.0'], [/Apache License,? ?(Version )?2/i, 'Apache-2.0'], [/CC0 1\.0|Creative Commons Zero/i, 'CC0-1.0'],
    [/Attribution-ShareAlike 4\.0/i, 'CC-BY-SA-4.0'], [/Attribution 4\.0/i, 'CC-BY-4.0'],
    [/Permission to use, copy, modify, and\/or distribute/i, 'ISC'], [/Permission is hereby granted, free of charge/i, 'MIT'],
    [/Redistribution and use in source and binary forms/i, 'BSD-3-Clause'],
  ];
  return rules.find(([re]) => re.test(t))?.[1] ?? 'UNKNOWN';
}
