# R1 · Install the newest Transcript on André's Mac

**Goal:** `~/Applications/Transcript.app` is the newest GitHub release; old app copies are in the Trash; André's
library, recordings and settings are untouched.

**Gate A (before anything changes):** show André the download (name, source, size) and the exact list of copies to
Trash. Act only on his yes.

Steps after the yes:
1. Quit any running Transcript (`osascript -e 'quit app id "com.andreroxhage.transcript"'`).
2. Download the newest release `.zip` with `gh release download --repo andreroxhage/transcript --pattern '*.zip'` into
   a new empty folder in the scratchpad. Check its size against the release.
3. Move to the Trash (Finder, not `rm`): `~/Applications/Transcript.app` (0.1) and
   `/Users/Shared/Transcript-test/` (1.0.0 test copy). Keep `~/Applications/Transcript Demo/` until R7: the media and
   video units shoot from it.
4. Unzip the release into `~/Applications/Transcript.app`.
5. Never touch `~/Library/Application Support/Transcript/`, the library folder or the app's defaults.
6. First launch: macOS may ask for "Open Anyway" (the app is not notarized). André does that step himself in
   System Settings › Privacy & Security; do not strip quarantine.

**Verify:** `PlistBuddy -c 'Print CFBundleShortVersionString'` on the installed app prints the release version;
`mdfind "kMDItemCFBundleIdentifier == 'com.andreroxhage.transcript'"` lists only `~/Applications/Transcript.app`
(plus Trash); André's projects show in the app after he opens it.

**Stop:** report version, what is in the Trash, and that the Demo copy stays until R7.
