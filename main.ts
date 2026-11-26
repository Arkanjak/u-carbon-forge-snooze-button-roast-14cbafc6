import { mkdirSync, writeFileSync } from "node:fs";

// One line, one breath: the snooze buys nine minutes, the wall collects.
const line =
  "My alarm clock rang at 6 AM on Saturday, so I hit snooze — nine minutes later it met the wall, the only appointment it ever kept.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
