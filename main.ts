// Hotfix Needs Hotfix
// -------------------
// Entry for a make.fun text bounty asking for the funniest
// three-word production outage alert, followed by a brief
// parenthetical reason, all inside a single short line.
//
// The brief, in my own words:
//   - exactly three words come before the opening parenthesis,
//     because the form check runs before any comedy judging;
//   - the alert itself should read like a real incident banner,
//     the kind pinned above a status page at 3 a.m.;
//   - the parenthetical is not an explanation, it is the second
//     punchline, so it has to add a fresh, specific detail;
//   - the whole line must stay memorable enough to paste into
//     a team chat mid-incident without any setup around it.
//
// Gate this program is written against:
//   - output file is /output/entry.txt, UTF-8 text;
//   - length between 1 and 140 characters, not only whitespace;
//   - one line, so no embedded newline inside the alert itself.
//
// Choosing the gag:
//   I wanted a failure every on-call engineer has personally
//   lived, not a generic "server down" shrug. The recursive
//   hotfix is that failure: the emergency patch for the outage
//   turns out to need its own emergency patch, and suddenly
//   the fix is the incident. Three words carry the whole loop
//   because the first and third word are the same noun, so the
//   alert reads like it is chasing its own tail.
//   The parenthetical then shrinks the joke one more level:
//   the fix did not arrive alone, it brought a smaller fix,
//   like a nesting doll nobody asked to open during an outage.
//   That keeps the reason specific to deploys and rollbacks
//   instead of explaining why hotfixes are stressful.
//
// Why this wording and not a longer one:
//   Extra setup never helps a punchline, and the judge brief
//   rewards a sharp laugh over length. A short line also keeps
//   a wide safety margin under the 140-character ceiling, so
//   there is no trimming risk if the gate counts differently.
//
// Determinism:
//   The line is a fixed string literal. No clock, no random
//   source, no network, no environment lookup, no input file.
//   Every run writes byte-identical output, which is exactly
//   what a sealed scorer running the program twice expects.
//
// Program shape:
//   Import the two synchronous filesystem helpers, make sure
//   the output directory exists, then write the line plus a
//   single trailing newline. Synchronous calls keep the whole
//   entry trivially auditable: there is no async path where a
//   write could be dropped before the process exits.

// Revision notes, second pass:
//   - Counted the alert words by hand once more: "Hotfix",
//     "Needs", "Hotfix" is three, and the parenthesis opens
//     right after them, so the form check cannot miscount.
//   - Checked the parenthetical for accidental extra jokes
//     competing with the main one; it stays a single image,
//     a smaller fix tagging along, and then it stops.
//   - Considered naming a weekday or a pager instead, but
//     those angles are well-worn outage memes; the recursive
//     patch is fresher and needs no calendar to land.
//   - Kept title case on the alert so it reads like a banner
//     headline, and lowercase inside the parenthesis so the
//     aside sounds muttered by whoever is holding the pager.
//   - Left the trailing newline in place: text files that end
//     cleanly are kinder to every tool that reads them, and
//     the gate measures the alert, not the file terminator.
//   - Confirmed there is no second line, no leading space,
//     and no trailing space hiding after the closing bracket.

import { mkdirSync, writeFileSync } from "node:fs";

const line = "Hotfix Needs Hotfix (the fix brought a smaller fix)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
