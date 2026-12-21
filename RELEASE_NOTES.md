# Trail & Hearth 1.0.1 · Summit Dawn

Prepared 21 December 2026 under Adrian Symon, with creative inspiration from Altitudian.

## For players

- The Summit Dawn title shows your Wanderer, the current version and a reminder about local saves. Continue leads straight back into an existing adventure.
- A shorter welcome, responsive panels, the character creator, Mei’s conversation sheet and six Settings categories make the woodland easier to explore.
- Storybook Enrichment adds natural variation to the woodland. Low uses Clean Minimal shading. Balanced adapts graphics automatically.
- Settings → Play lets you choose Automatic, Clear, Gentle breeze, Mist or Light rain. An arrow before the weather name indicates a transition. Reduced motion keeps the lighting changes and removes decorative movement.
- Save appears just below Play in short landscape. The game asks before replacing progress and offers JSON export. A failed write leaves the saved record intact. Return to the title or Settings to export any unsaved changes.

## Save compatibility and rollback

The adventure and JSON backup remain schema 1. On the first visit, the game checks its new local record, then reads trail-hearth-save-v1 if the new record is absent. It reads trail-hearth-recovery-v1 as a fallback when no newer recovery is available. These legacy records are read-only. RC2 and earlier review keys are separate.

The new key trail-hearth-production-101 contains the active adventure and one previous adventure. Both are written in one localStorage operation. It is normal for the first successful save to require more storage than before. When switching journeys with insufficient space, export and cancel or explicitly accept losing the recovery copy. Only a successful final write changes the stored adventure. An unreadable stored record is protected. Keep a raw copy for diagnosis if offered.

A site rollback returns players to their earlier progress. Export recent progress before rollback. To bring progress back across versions, use a compatible exported backup. There is no automatic merge. Keep separate JSON backups of both branches.

## Offline hosting

The optional worker stores four assets in a directory-specific 1.0.1 cache. Existing installations check for updates when connected. A fresh installation uses Settings → Save → Prepare offline play. The worker checks the HTML release marker and closing tag, manifest identity and icon responses before activation. It preserves older caches and does not force an open tab to reload. Navigation tries the network first and falls back to the scoped cache.

Deploy all runtime files together. To roll back the site, revert the entire release, including the worker and manifest, then reopen online to update the registration. An older worker can refresh its own cached page on navigation. Keep an independent copy of the prior release. A cache is not a backup of player data.
