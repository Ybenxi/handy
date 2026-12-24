# Handy Changelog (English)

English translation of CHANGELOG.md, used by the website. When adding a release to CHANGELOG.md, add the same entry here.

## V1.9.5 (2026-12-24)
<!-- summary: Fixed menu bar folding repeating for a long time and using CPU on macOS 27.3. -->
- Fixed: on macOS 27.3, after sleep and wake or after connecting or disconnecting a display, menu bar folding could keep repeating, use about 10% CPU and make icons in the drop-down bar slow to respond. Handy now waits for the screens to settle and folds once. macOS 27.2 and earlier are not affected.

## V1.9.4 (2026-12-22)
<!-- summary: Fixed menu bar folding on macOS 27.3, and four-finger swipes between desktops no longer open Launchpad by accident. -->
- Fixed: on macOS 27.3 menu bar folding did nothing and the bar under the double arrow was empty. The new system manages all menu bar icons itself, so the old way of folding and recognizing them stopped working. Folding, the drop-down bar and drag-to-arrange in Settings have been rebuilt for it. macOS 27.2 and earlier are not affected.
- On macOS 27.3, clicking an icon in the bar opens its menu right next to the double arrow while the icon stays folded. The bar shows app icons. The « button on the left belongs to macOS and expands sideways; Handy’s own double arrow drops the bar down.
- In the icon layout settings, Handy’s system monitor now has its own gauge icon instead of looking the same as Handy’s main icon.
- Fixed: on macOS 27.3 the double arrow could end up inside the folded area after reopening Handy. It now moves back to its place automatically.
- Fixed: swiping between desktops with four fingers could open Launchpad if your fingers drew together slightly. Handy now checks whether the fingers move toward each other or all in one direction, and only opens for a real pinch.
- Fixed: closing Launchpad could switch you to another desktop, and images pinned to all desktops could stay on just one after opening Launchpad.

## V1.9.3 (2026-12-21)
<!-- summary: Screenshots now work while Handy shows an alert, and NTFS disks eject with a single click. -->
- Fixed: while Handy showed an alert (such as an update prompt or an eject error), the screenshot shortcut showed the overlay but you could not select an area. Screenshots, pinned images and text recognition now work with an alert open.
- NTFS Read-Write: one click on Eject is now enough. Previously macOS remounted the disk read-only right after the read-write mount was removed, so you had to click again and the second click could fail. Handy now waits for the data to be written, removes that read-only mount too and retries if needed.
- NTFS Read-Write: some enclosures reappear in the list right after ejecting (already ejected and not mounted). It used to look as if the eject had not worked, and clicking again could leave a spinner running forever. Handy now shows Ejected, safe to unplug, hides the buttons and no longer treats the disk as newly plugged in.
- Fixed: uninstalling an app in Clean often left administrator-owned files in /Library (helper tools, launch daemons, logs) with a message that some items could not be moved. Handy now asks for your administrator password once, unloads the launch daemons and moves those files to the Trash, owned by you so you can empty or restore them.

## V1.9.2 (2026-12-19)
<!-- summary: New NTFS Read-Write: write to Windows-formatted USB drives and external disks on your Mac, for free, without lowering system security. -->
- New NTFS Read-Write. It is off and hidden from Settings and the menu by default: turn it on under Settings › General › Manage Features, then enable it under System › NTFS Read-Write. Plug in an NTFS USB drive or external disk, click Mount as Read-Write and enter your Mac password once. Click Eject when you are done (no password needed; ejecting in Finder works too).
- Requires the free fuse-t (free for non-commercial use, not bundled with Handy). The page shows whether it is installed and how to install it. No kernel extension and no need to lower security in Recovery.
- Optional: Mount as Read-Write when plugged in (off by default; otherwise a notification offers a Mount as Read-Write button), and Use Windows-Compatible File Names (on by default, so you cannot create names Windows cannot open).
- Disks from a hibernated Windows or with Fast Startup on stay read-only, with a hint to shut Windows down fully first. If an app is still using the disk, Handy tells you which one instead of forcing the eject. Disks stay mounted if Handy quits and are recognized the next time it starts.
- Read-write support comes from the open-source ntfs-3g (GPL-2). See About › Open Source Licenses for the license and source code.
- Fixed: the menu bar could briefly flash when clicking the menu bar folding chevron.
- Improved: clicking an icon in the folded bar now restores it to the menu bar (right above where you clicked) and opens its menu at the same time, instead of folding it away again after a few seconds.

## V1.9.1 (2026-12-17)
<!-- summary: Translate now starts with simpler, more general professional backgrounds. -->
- Translate: the default professional backgrounds are now just Finance and Banking, with more general guidance, both off by default. Use Add Background to write your own for any other field. Backgrounds you turned on or edited stay as they are.
- Fixed: importing a configuration code could turn on Translate's professional backgrounds automatically.
- Fixed: a rare crash when opening the Markdown editor.

## V1.9.0 (2026-12-17)
<!-- summary: Translate between English and Chinese, ask follow-up questions and paste screenshots for local text recognition. -->
- Enable Translate in Settings and supply an API key. Press ⌃⌥T to show or close the right-aligned window. It stays on top by default and can be unpinned.
- Paste text or drop an image. Review locally recognized text and add a question before pressing Return. The image stays on the Mac. System translation in screenshot OCR remains separate.
- Choose a direction or use automatic translation, ask follow-up questions, listen to English and combine custom professional backgrounds and preferences.
- Compare translations side by side and scroll through earlier messages. Shift-Return inserts a line break. Command-Return copies the answer and closes the window. Fixed overlapping input hints and cleaned up Markdown formatting.
- Related context lasts two hours by default. Learn commonly adopted translations locally, optionally keep history, export records and restore JSON backups.
- API keys stay in Keychain. The provider may charge for requests and receive relevant context, terminology and preferences. Remove sensitive data before sending.
- The menu bar panel uses native switches and circular icons that reflect each feature’s state. It preserves the configured order and visibility. Screenshot shortcuts remain available while the panel or translation actions are open. Fixed a crash drawing shortcut labels when a font was unavailable.

## V1.8.3 (2026-12-10)
<!-- summary: Fixes Menu Bar Folding finding no icons on macOS 27; you can now choose which items show at the bottom of the Handy menu, and “About” shows the version. -->
- Fixed: on macOS 27 Menu Bar Folding couldn't find any menu bar icons; Settings showed “0 icons in the menu bar” and the bar was empty. The new system no longer exposes menu bar icons through the old window list, so Handy now reads the system's menu bar window list instead, and if the system files every icon under Control Center, it works out the real app from the icon's position in the background.
- More detailed Menu Bar Folding info in the diagnostics package, to help with future macOS versions.
- New: Settings › General › Menu Bar Menu lets you hide “Check for Updates”, “Changelog”, “Contact Us” and “About” in the Handy menu (“Settings…” and “Quit” always stay; with Check for Updates hidden, “Update Now” still appears when a new version is out).
- “About” in the menu now shows the current version number.
- New: About › Support & Feedback › Support the Author: an optional, voluntary tip to buy the author a tea or coffee (every feature stays free either way).

## V1.8.2 (2026-12-10)
<!-- summary: Fixes Menu Bar Folding with multiple displays: the bar was wider than the screen and mixed in icons from the other display. -->
- Fixed: with two or more displays, Menu Bar Folding also counted the same icons on the other display's menu bar as folded (showing a doubled count like “31 icons folded”), so the bar from the double arrow was wider than the screen and jumbled. Only the display with the double arrow counts now: folded icons are the row pushed out right next to the divider, shown icons are the ones on that display.
- Fixed: on some Macs the bar that drops down from the double arrow was wider than the screen, showed things that weren't menu bar icons, and cut off the top of the icons. Hidden spacers from other menu bar managers (Hidden Bar, Bartender, etc.) and other windows at the same level were being treated as icons. Only normal-sized icons in the menu bar are listed now, and when the bar is too wide the scroll bar floats on top instead of pushing the icons out.
- The diagnostics package now includes Menu Bar Folding scan details (app names and positions only, no screenshots).

## V1.8.1 (2026-12-10)
<!-- summary: Fixes the Menu Bar Folding bar sometimes showing up empty or with the wrong icons. -->
- Fixed: the bar that drops down from the double arrow was sometimes empty, or showed the wrong things. Folded icons are pushed off screen, where macOS stops drawing them, so capturing them gave a blank image (and on newer systems sometimes something else). Handy now only captures icons while they are actually on screen and remembers them; icons it has never seen are captured once by briefly expanding the menu bar the first time you open the bar; if the menu bar is too crowded to capture them, the app icon or a system symbol is shown instead of an empty space. The icon layout in Settings works the same way.

## V1.8.0 (2026-12-09)
<!-- summary: New Launchpad: brings the familiar Launchpad back on macOS 26 and 27 — just pinch on the trackpad. -->
- New Launchpad (only shown on macOS 26 and later, where the system Launchpad was replaced by “Apps”): a full-screen view of all your apps that works like the Launchpad you know.
  - Pinch to open: pinch your thumb and three fingers together on the trackpad to open it, spread them to close it. It follows your fingers, and letting go halfway cancels. When Launchpad is closed, spreading shows the desktop and pinching again brings the windows back. While this is on, the system’s own pinch gesture steps aside for Handy; turning the option or the feature off, or quitting Handy, gives it back (only changed temporarily, your trackpad settings are never touched).
  - Pages: swipe left or right with two fingers, scroll the mouse wheel, press the arrow keys, or click the dots at the bottom.
  - Search: just start typing. Chinese names, full pinyin and pinyin initials all work; use the arrow keys to pick and Return to open.
  - Arrange: drag an icon to move it; hold it over another icon to make a folder (named after the app category, click the name to rename); drag an icon out of the folder panel to take it out; hold at the left or right edge to change pages.
  - Other ways to open it: in Settings › Launchpad turn on “Dock Icon” to replace the system “Apps” icon in the Dock with “Launchpad”: click once to open, again to close. Turning the feature off puts the system icon back. You can also record your own hotkey.
  - The first layout follows the old Launchpad: system apps first, utilities in an “Other” folder, the rest by name. Newly installed apps go to the end; apps that briefly disappear while updating return to their old spot.
  - Uses nothing when you’re not using it: the interface is built only when opened, and released 3 minutes after you close it.
- Launchpad: hold an icon for half a second to enter edit mode — icons jiggle and apps that can be removed show an ×. Click × to see the app and the settings, caches and other files it left behind, tick what to remove and move it all to the Trash (powered by Cleaner’s uninstaller). System apps and Handy itself have no ×. Click empty space or press Esc to finish.
- Launchpad: right-click an icon to rename it (only in Launchpad), hide it or uninstall it. Hidden apps can also be picked in Settings › Launchpad › Hidden Apps; unhiding puts them back where they were.
- Launchpad: new “Full Screen” option (on by default) covers the Dock and the menu bar while Launchpad is open.
- Launchpad: opening it no longer jumps to another desktop (it used to switch to the desktop holding Handy’s settings window).
- Launchpad: the search field now looks like the classic Launchpad one (translucent rounded box with the magnifier and “Search” centered).
- Launchpad: dragging slowly onto another icon now makes a folder (the target used to get pushed aside first); it no longer closes by itself when the menu bar or Dock shows or hides.
- Launchpad settings are simpler: the Dock icon is a switch, the hotkey has a clear button and is unset by default, and hotkeys are checked for conflicts with Handy’s other hotkeys, system shortcuts and single ⌘ shortcuts (screenshot hotkeys too). If the Launchpad Dock icon is still there after turning the feature off, clicking it opens the system “Apps” instead of doing nothing.
- Diagnostics merged: “Copy Diagnostic Info” is gone; “Export Diagnostics” now also includes the status of every feature plus Launchpad and Notch Styling details and recent logs — one file is all we need.
- Fixed: after turning off Notch Styling the menu bar stayed black. Only the current desktop used to be restored; now every desktop gets its original wallpaper back. Settings › Notch Styling adds a “Restore Original Wallpaper” button that turns it off, restores and cleans up in one go.
- Fixed: choosing an Aerial (moving) wallpaper with Notch Styling on replaced it with the default wallpaper plus a black bar. Wallpapers without an image file (Aerials, dynamic themes) are now left as they are, with a note in settings.
- Notch Styling pauses automatically while Liu Hai is running, so the two no longer fight over the wallpaper; its settings page has clearer wording.
- More accurate Launchpad pinch (tuned with real trackpad recordings): large trackpads and a big thumb contact are no longer mistaken for a palm, a thumb-and-fingers pinch is no longer taken for a four-finger swipe, and the natural spread when fingers land no longer triggers Show Desktop.

## V1.7.5 (2026-12-07)
<!-- summary: Screenshots can now be translated, and the menu bar can show CPU, memory, temperature and network speed. -->
- Screenshots can now be translated: after selecting an area, click the Translate button next to Recognize Text in the toolbar (or press ⌘T). Handy recognizes the text and translates it — Chinese into English, other languages into Chinese. It uses the system’s built-in offline translation; images and text are never uploaded.
  - Switch between “Original / Translation” at the top right of the results window; in Recognize Text results you can click “Translation” too.
  - Requires macOS 15 or later. If a language pack is missing, the results window explains it and offers a “Download Language” button; after one download it works fully offline.
- The Recognize Text, Translate, Pin to Desktop and Save to Folder buttons on the right of the screenshot toolbar can each be turned off in Settings › Screenshot › Toolbar, so you only see what you use.
- Tidier screenshot settings: all hotkeys now live on the Shortcuts tab (Capture and Capture & Recognize Text at the top), shown as input fields so it’s clear you can click to change them; the “Capture Now” button is gone.
- New defaults: no tool is selected automatically after selecting an area (the style bar no longer opens by itself), and the capture sound is off. If you changed either before, your choice is kept.
- A clearer “Fit to Window” icon in the Recognize Text window.
- Menu bar collapse adds “Monitor” (formerly the Network Speed page): show CPU usage, memory usage, CPU temperature and network speed in the menu bar — only the items you tick, combined into one item to the right of the double arrow.
  - Two styles: “Two lines” puts the name above the value; “Single line” uses larger text.
  - Click it for details on the ticked items (memory used in GB, upload and download speed, etc.) or to open Activity Monitor.
  - Unticked items are never read, and with everything off it uses no resources at all; CPU temperature is available on Apple silicon Macs.

## V1.7.3 (2026-12-07)
<!-- summary: Screenshots can now extract text, and you can move your settings to another Mac in one step. -->
- Screenshots can now recognize text: after selecting an area, click the Recognize Text button in the toolbar (or press ⌘O). A results window opens with the original screenshot on the left and the recognized text in a column on the right — edit it, copy a selection, or Copy All (⌘↩). Works with Chinese and English, entirely on your Mac; images are never uploaded.
  - There is also a “Capture & Recognize Text” hotkey (⌃⌥O by default, change or clear it in Settings › Screenshot) that shows the text right after you select an area; it is in the menu bar menu too.
  - Right-click a pinned image to recognize its text as well.
  - The results window stays pinned on top and follows you across desktops (click the pin to turn this off). Zoom the image (⌘+ / ⌘- / ⌘0 or pinch), save the screenshot (⌘S), and click Edit to change the text, which is read-only by default.
  - Layout is kept where possible: text on the same line stays together, side-by-side columns (like a sidebar and main text) are kept apart, and paragraphs are separated by a blank line.
- New “Transfer Settings” (Settings › General): click “Copy Settings Code” to turn this Mac’s settings into a short string, then click “Import Settings Code” on another Mac and paste it to get the same setup after confirming. It carries feature switches, hotkeys, menu order and each feature’s options, and downloads your typing sound automatically; system permissions must be granted again on the new Mac.
- A cleaner menu bar menu: each feature shows just its name and switch, without the long status line (hover to see it).
- Fixed the menu bar collapse arrow sometimes showing blank on macOS 14.

## V1.7.2 (2026-12-06)
<!-- summary: Faster, more reliable updates and typing-sound downloads in mainland China. -->
- Update checks, app updates and typing-sound downloads now try a server in mainland China (Tencent Cloud) first, so users there no longer see frequent update or download failures.
- If one route can’t be reached, returns an error or fails verification, Handy automatically retries over another route (GitHub) — no manual retry needed.

## V1.7.1 (2026-12-06)
<!-- summary: Fixes a crash at launch on some Macs and improves stability. -->
- Fixed Handy crashing right after launch on some Macs: with iPhone Continuity Camera or certain external cameras (fixed 60 fps only), Privacy Shield set an unsupported camera frame rate. If you turned Privacy Shield off because of this, you can turn it back on after updating.
- On new installs, Privacy Shield is now off by default: Handy no longer asks for camera access or turns on the camera at first launch. Turn it on in Settings › Privacy Shield if you want it. Existing users keep their current setting.
- On new installs, Right‑Click Menu is also off by default (still shown in Settings); turn it on in Settings › Right‑Click Menu. Existing users are not affected.
- Mouse: when the scroll target cannot be determined or the system does not allow synthetic events, smooth scrolling now falls back to normal scrolling instead of leaving the mouse unable to scroll.

## V1.7.0 (2026-12-06)
- **Keyboard · Typing Sounds** (new, off by default — turn it on in Settings › Keyboard): mechanical keyboard sounds as you type — satisfying and relaxing.
  - Handy ships with no sounds: pick one of 10 sets — EG Oreo, Cherry MX Blue / Brown / Red / Black (ABS and PBT keycaps), EG Crystal Purple and Topre Purple Hybrid — and click Download (lossless, about 0.5–1 MB each). Downloaded sets can be previewed and deleted one by one or all at once.
  - **Harder press, louder sound**: on Apple silicon MacBooks, typing on the built-in keyboard reads the chassis vibration to judge how hard you press — soft presses are quiet and muffled, hard ones loud and crisp — and calibrates itself to your recent typing. Sensitivity is adjustable, and the settings page shows your last press strength. Desktop Macs and external keyboards vary slightly with typing rhythm instead.
  - Adjustable volume, optional key-release sound and slight pitch variation; choose apps where it stays silent (meetings, recording, games).
  - It only listens to keys and never changes them; held keys don’t repeat the sound; nothing plays while you type a password.
  - Uses no resources when off; when on, audio starts only while you type (stops after 30 s) and so does the sensor (stops after 15 s). Recordings from the open-source Mechvibes project (MIT).
- **Window Switcher** (new, hidden by default — turn it on in Settings › General › Manage Features): ⌘Tab becomes Handy’s window switcher, with one thumbnail per window, so you switch windows rather than apps.
  - Hold ⌘ and press Tab to move forward, add ⇧ to go back; arrow keys and the mouse work too. Release ⌘ to switch, Esc to cancel.
  - Hover a card for four buttons in its top-left corner — purple quits the app, red closes, yellow minimizes, green goes full screen — acting on that window directly. While the switcher is open, Q quits the selected app; a hint line at the bottom of the switcher says so.
  - Windows only: windows on every desktop (including full-screen apps and other Stage Manager groups) plus minimized ones, most recently used first. Thumbnails share one height with widths following each window’s shape, titles on top. Windows on other desktops can’t be captured, so they show the app icon.
  - Thumbnails are captured only when you press ⌘Tab and released as soon as the switcher closes. Needs Accessibility and Screen Recording.
  - Turning the feature off or quitting Handy restores the system ⌘Tab immediately; it’s also handed back to the system while you type a password.
  - The settings page shows an illustration, so you can see what changes before turning it on.
- Permissions at the top of each feature page (Screen Recording, Accessibility, Camera, Full Disk Access) are now small pills under the description instead of separate rows, side by side when there are several; an orange pill means not yet granted — click it to go to General and grant it.
- Fixed the Notch settings page sometimes showing a blank preview.

## V1.6.0 (2026-12-05)
- **Network speed in the menu bar**: in Settings › Menu Bar › Network Speed, turn on “Show network speed in the menu bar” and live upload/download speeds appear to the right of the double arrow, refreshed every second. Speeds are shown as whole numbers. Choose two small lines (upload and download) or one larger line (download only); ⌘‑drag to move it, click it to open Activity Monitor. Only Wi‑Fi, Ethernet and hotspot traffic is counted, so VPN traffic isn’t counted twice.
- **Diagnostics**: a new Diagnostics group in Settings › About:
  - **Copy Diagnostic Info**: version, diagnostic ID, macOS, Mac model, chip, memory, disk, install location, enabled features and permissions — copy and paste it to us.
  - **Export Diagnostic Bundle**: diagnostic info, settings (file paths removed), the run log and recent crash reports, zipped onto your Desktop.
  - **Clear Diagnostic Data**: clears the run log only; settings and content are untouched.
  - Handy now keeps a small run log (launches, features turned on/off, update-check errors — never file names or content) to help track down individual problems.
- **Contact us** is now a single button that opens the WeChat group QR code on the website (enlarged automatically); the email address is shown next to it, so the “Email” button is gone. Also fixed the website opening at the wrong spot.
- **Anonymous usage stats**: no more first-run prompt — stats are sent with the update check by default (once a day, and whenever you check manually), with a bit more detail: Mac model, language, each feature’s settings (switches and numbers only) and how often each feature is used, so we can see which features and settings matter most. No text, file names, screenshots or screen content. Turn off “Help improve Handy” in Settings › About › Privacy; if you previously chose “Don’t Allow”, nothing is sent.
- Settings › About is reorganized into Updates, Privacy, Support and Diagnostics, with less explanatory clutter.
- **Ad Skipper**:
  - The old mode is gone. Soda Music is now a single “Soda Music / Start” row that always uses smart recognition, with short instructions at the bottom (for Soda Music phone mirroring only).
  - New **Auto Clicker** tab: up to 3 points, any of which can be switched on or off; “Read mouse in 3 s” fills a point in for you. Each point has its own “wait before clicking” time, plus a loop count (0 = loop forever). One loop = “wait → click” for each enabled point in turn — e.g. only point 1 with a 30‑second wait clicks it every 30 seconds. Points from the old mode carry over.
- **New installs hide** Ad Skipper, Viewer and Mouse by default; turn them on in Settings › General. Existing setups are unchanged.
- Cleaner › Safety rules are now plain text instead of looking like clickable rows.

## V1.5.0 (2026-12-05)
- **Cleaner · One-click emptying**: two new buttons at the top of Settings › Cleaner:
  - **Empty Trash…**: first tells you how many items are in the Trash, how big they are and how much space you’ll get back, and only deletes them permanently once you confirm (Trash folders on external drives included). Without Full Disk Access Handy can’t see sizes, so it asks Finder for the item count and lets Finder empty the Trash.
  - **Clear Clipboard…**: first shows what’s on the clipboard — some text (the first 24 characters), an image (dimensions and size) or copied files (only the copy is cleared, the files stay put); passwords copied from a password manager show only their length, never their content. Cleared once you confirm.
  - Both rows in Settings show live status (“how many items” / “what’s on the clipboard”) and “Emptied” right after you clear.

## V1.4.0 (2026-12-04)
- **Disk image download**: the website now offers Handy-1.4.0.dmg. Open it and drag Handy onto Applications — that’s the whole install, and you can eject and delete the disk image right away. In‑app updates work as before.
- **Move to Applications**: if you open Handy straight from Downloads or from the disk image, it asks once whether to move itself to Applications. Choose “Move to Applications” and Handy moves itself and relaunches, so nothing undeletable is left in Downloads; tick “Don’t ask again” to stop the prompt.
- **Website**: now at suishou.icu (the old address redirects); the install section gains uninstall instructions — how to quit and delete Handy, and where its settings, data and permissions live if you want a thorough cleanup.

## V1.3.0 (2026-12-04)
- **Feature management**: “Menu Bar Menu” in Settings › General is now “Features”, with one row per feature and two checkboxes:
  - **Show in Settings**: untick it if you don’t need a feature — it’s turned off and releases all its resources, and it disappears from the sidebar (the group heading too, when the whole group is hidden), the Resources page and the menu. Tick it again to bring it back to the sidebar; it stays off until you turn it on.
  - **Show in Menu**: whether the feature has a row in the menu bar menu; unavailable while the feature is hidden in Settings.
  - Drag to reorder; “Restore Defaults” shows every feature again in the default order. Each change is confirmed with a short note under the list instead of a dialog.
- **Contact us**: a new “Contact Us” item in the menu and a Contact section in Settings › About — email us directly, or open the website to scan the WeChat group QR code.
- **Anonymous usage stats (your choice)**: on first launch (including the first launch after upgrading) Handy asks whether you’d like to help improve it; nothing is sent unless you agree. If you do, one record a day rides along with the update check: a random install ID (generated on your Mac, unrelated to your hardware), the app version, macOS version, chip architecture and which features are enabled. No personal information, files or screen content. Turn it off anytime in Settings › About › Updates; a failed send is silent and never affects the update check.

## V1.2.0 (2026-12-04)
- **Redesigned menu bar menu**: more compact and tidier. One row per feature — small icon, name, a one‑line status and a switch on the right (click elsewhere on the row to open its settings) — followed by Settings…, Check for Updates…, Changelog, About and Quit.
- **Customizable menu**: Settings › General › “Menu Bar Menu” — choose which features appear in the menu, drag to reorder, restore defaults with one click. Unticked features stay out of the menu but work as usual in Settings.
- **Check for updates and one‑click update**: checks quietly after launch and then once a day, or manually from the menu or the About page. When a new version is out the menu row reads “New version Vx.y · Update Now”. Updating shows progress: download → verify SHA‑256 → unzip → verify code signature and bundle id → Handy quits, the app is replaced (backed up first and restored automatically on failure) → Handy reopens. Settings and system permissions are kept. With no new version, or when version info can’t be fetched, you see “You’re up to date”; only a real network failure asks you to check your connection, and automatic checks never show errors.
- **New menu bar hiding icon**: a downward double arrow while collapsed that turns into an upward double arrow when expanded.
- **Tidier About page**: “Check for Updates…” sits right next to the version number, with automatic update checks, the changelog and the website grouped below. All update settings live on this page instead of being repeated under General.
- Redesigned changelog page on the website: version timeline, overview, search, and one card per release.

## V1.1.0 (2026-12-04)
- **Markdown Quick Look in Finder**: select a .md file in Finder and press Space to see it fully rendered (headings, tables, task lists, code blocks, images from the same folder), styled like Handy’s Markdown window and following light/dark mode. You can turn it off in System Settings › General › Login Items & Extensions › Quick Look.
- Markdown split editing now shows the preview on the left and the source on the right.
- Handy can be set as the default app for .md files.

## V1.0.0 (2026-12-04)
The first public release: QuickShot, the privacy shield and Ad Killer merged into one menu bar app, plus a batch of new tools — 12 features in all, each of which can be turned on or off on its own; disabled features use no resources.
- **Screenshot**: area / window capture, annotation tools, pin to desktop, customizable shortcut.
- **Viewer**: open images with Handy by double‑clicking; browse the folder, zoom, rotate, pin, copy; supports HEIC, WebP, GIF, AVIF and more.
- **Notch**: adds a black band to the top of your wallpaper so the notch blends into the menu bar, with optional rounded corners.
- **Privacy Shield**: uses the camera to tell whether you’re looking at the screen and blurs it when you step away or someone looks over your shoulder; frames are analyzed on your Mac only, never saved or uploaded.
- **Markdown**: reading plus source editing, outline, split live preview, autosave, search, PDF export.
- **Right‑Click Menu**: in Finder, create new files (including blank Office files), copy paths, open in Terminal or an editor, cut and paste, favorite folders, show hidden files.
- **Menu Bar Hiding**: tuck away menu bar icons you rarely use and rearrange them by dragging, even around the notch.
- **Mouse**: smooth scrolling for mouse wheels and a separate scroll direction, with per‑app exceptions.
- **Ad Killer**: automatically skips splash ads in a mirrored phone screen.
- **Cleaner**: clear app caches, logs and developer caches, and fully uninstall apps with their leftovers.
- **Clean Mode**: block the keyboard and trackpad with one click so you can wipe them.
- **Settings window**: sidebar categories, a permissions overview, and a Resources page with live memory, CPU and energy use; accent color follows the system, light/dark switches automatically.

---

# History: internal development builds (folded into V1.0.0–V1.2.0 above; not shown on the website)

### Internal V1.11.1 (2026-12-04)
- **New menu bar hiding icon**: a downward double arrow while collapsed that turns into an upward double arrow when expanded (click again to collapse). The icon and wording in Settings were updated to match.
- The bottom of the menu now simply reads “About” and “Quit”.
- **Friendlier update checks**: with no new version you see “You’re up to date (Vx.y)”; if version info can’t be fetched (for example, the website hasn’t published it yet) that’s treated as “no update available” instead of showing “server returned 404”. Only a real network failure asks you to check your connection, and automatic checks never show errors.
- Settings › General › Updates: a new “Website” row opens the Handy website in your browser.
- Redesigned changelog page on the website: a sticky version timeline on the left (highlights the version you’re reading), an overview (first release, last update, number of releases), a search box (filter by version, feature or date), and one card per release with a one‑line summary, a numbered list and “Latest” / “Major” tags.

### Internal V1.11.0 (2026-12-04)
- **Redesigned menu bar menu**: more compact and tidier. One row per feature — small icon, name, a one‑line status and a switch on the right (click elsewhere on the row to open its settings) — followed by Settings…, Check for Updates…, Changelog, About and Quit. The “Quick Actions” section at the top is gone.
- **Customizable menu**: Settings › General › “Menu Bar Menu” — choose which features appear in the menu, drag to reorder, restore defaults with one click. Unticked features stay out of the menu but work as usual in Settings.
- **Check for updates and one‑click update**: checks quietly after launch and then once a day (can be turned off in Settings › General › Updates), or manually with “Check for Updates…”. When a new version is out the menu row reads “New version Vx.y · Update Now”. Updating shows progress: download → verify SHA‑256 → unzip → verify code signature and bundle id → Handy quits, the app is replaced (backed up first and restored automatically on failure) → Handy reopens. Settings and system permissions are kept.

### Internal V1.10.0 (2026-12-04)
- **Markdown Quick Look in Finder**: select a .md file in Finder and press Space to see it fully rendered (headings, tables, task lists, code blocks, images from the same folder), styled like Handy’s Markdown window and following light/dark mode. Implementation: the app bundles a sandboxed Quick Look preview extension (PlugIns/SuishouMarkdownPreview.appex) that runs the same marked parser in the system JavaScriptCore to produce HTML (Quick Look doesn’t run scripts, so rendering happens inside the extension). It is registered and enabled automatically on install. You can turn it off in System Settings › General › Login Items & Extensions › Quick Look.
- Markdown split editing is now **preview on the left, source on the right**.
- Handy is now the default app for .md files.

### Internal V1.9.0 (2026-12-04)
- **New module “Markdown”** (inspired by FloGravity’s Markdown, kept to lightweight reading + source editing): open by double‑clicking a .md file (after “Set as Default” in Settings), from “New / Open Markdown” and “Recent Markdown” in the menu bar’s Quick Actions, or by dropping a .md file onto the menu bar icon.
  - An outline on the left (click a heading to jump; the current section is highlighted while scrolling; ⌃⌘S toggles it) and three modes on the right: Read / Split (source and live preview with synced scrolling) / Source. ⌘E switches between reading and editing; double‑click text while reading to jump straight into editing at that spot.
  - GFM rendering: tables (with alignment), task lists, strikethrough, code blocks, quotes, local relative images; follows light/dark mode. As requested, no math or Mermaid.
  - Source editing: syntax coloring; Return continues “- ”, “1. ” and “> ” in lists and quotes, and Return on an empty item ends the list; ⌥⌘T aligns the table under the cursor (CJK characters count as two columns).
  - Autosave: writes back to the original file about 1 second after you stop typing (keeping its encoding); can be turned off in favor of ⌘S. New documents are saved to “~/Documents/随手 Markdown” (configurable) once they have content, named after the first line.
  - **Esc closes the window** (saving first). With text in the search field, Esc clears the search first; during IME composition Esc goes to the input method.
  - Reloads automatically when another app changes the file; follows the file when it is renamed or moved.
  - Search (⌘F; Return / ⌘G next, ⇧⌘G previous; the title bar shows “match N of M”), Export PDF (⌘P, paginated, light print style), Show in Finder, Copy Path, Open With.
  - Settings: default app for .md (Set Handy / Restore Previous), open documents in Read or Edit mode, editing layout (Split / Source), font size (S / M / L; ⌘+ ⌘− ⌘0 in the window), tabs or separate windows for new documents (system default by default), autosave, save location for new documents.
  - Resources: one WebKit rendering process per window, released on close; nothing is used while no document is open. The marked parser (MIT, about 42 KB) is bundled.
- Shell: when the module is disabled, .md / text files dropped on the menu bar icon open in TextEdit (previously they always went to Preview).

### Internal V1.8.0 (2026-12-04)
- **New module “Right‑Click Menu”** (inspired by Super Right Click, covering the common actions): right‑click in Finder; items live in a “随手” submenu by default (or can sit directly in the context menu).
  - New file: Text, Markdown, RTF, Word, Excel, PPT (blank Office files are generated by Handy itself, no Office needed; WPS and iWork open them too); add any file as “My Template”. After creating, the file is selected in Finder and renaming starts (requires Accessibility), or it can open automatically instead; duplicates get a “ 2” suffix.
  - New Folder (also available with files selected), Copy Path (full path / file name / shell‑escaped path, one per line for multiple items).
  - Open in Terminal (Terminal, iTerm2, Ghostty, Warp or Kitty), Open in Editor (VS Code, Cursor, Zed, Sublime Text and more, only those installed).
  - Cut / Paste Here (files move only when pasted); favorite folders (open with one click from the context menu and from Quick Actions in the menu bar); Copy to / Move to a favorite folder.
  - Show / hide hidden files (instant with Accessibility; otherwise applied after restarting Finder).
  - Every item can be turned off individually. The menu still shows when Handy isn’t running; choosing an item launches Handy and then runs it.
  - Implementation: the app bundles a Finder extension (PlugIns/SuishouRightClick.appex, which only draws the menu inside its sandbox); clicks are handed to Handy through a suishou:// link. The extension is enabled when the module is turned on and disabled when it is turned off.

### Internal V1.7.1 (2026-12-04)
- The long‑press time of Clean Mode’s “Exit” button in the top‑right corner is now 2 seconds instead of 1.5, so it’s harder to trigger by accident while wiping the trackpad; Settings and the exit instructions were updated to match.

### Internal V1.7.0 (2026-12-04)
- **New module “Clean Mode”** (inspired by FloGravity’s clean mode, simplified to manual entry only): the “Enter Clean Mode” button in Settings, or “Enter Clean Mode” under Quick Actions in the menu bar.
  - Every screen is covered with a dark backdrop: soft blue‑violet light drifts slowly and a light streak sweeps across every 7 seconds. In the center: a “Clean Mode” message, four keycaps for the exit shortcut (they light up when pressed), a progress bar, and an auto‑exit countdown.
  - Keyboard, clicks, right‑clicks, scroll wheel, trackpad gestures and media keys are all blocked; the pointer can still move.
  - Exit: hold ⇧⌥⌘L for 2 seconds; or hold the “Exit” button in the top‑right corner for 1.5 seconds (the only click allowed through while blocked; can be disabled in Settings); exits automatically after the set time (1 / 3 / 5 / 10 minutes, default 5); also exits on lock, sleep or user switch. If macOS disables the block midway it is re‑enabled; repeated failures within 10 seconds exit immediately.
  - Requires Accessibility; without it, entering shows a prompt to grant access. No windows, event taps or timers exist while not cleaning.
  - Listed under the “System” group in the sidebar.

### Internal V1.6.1 (2026-12-04)
- The “Resource Usage” page is now view‑only: the per‑tool switches are gone; each row shows icon, name, cost and status (Running / Disabled / Camera on). Click any row to jump to that tool’s page and enable or disable it there. Text on the General and Resource pages was updated accordingly.

### Internal V1.6.0 (2026-12-04)
- **Privacy Shield fix: stopped working after long runs, and used a lot of power.** Face detection used to be recreated every frame, forcing the system to reload the model each time. That was power‑hungry (Handy sat at 20–30% CPU when idle) and, over time, exhausted the system’s machine‑learning engine, after which Vision failed every frame: the shield kept showing “0 faces” and never blurred (other apps’ recognition failed too). The detection session is now persistent and the model loads only once.
- Added a fallback: if system face detection (Vision) keeps failing, Handy switches to Core Image’s classic face detector (which doesn’t use the ML engine and checks both eyes to judge whether you face the screen) and retries Vision every 2 minutes. If both fail it shows “Detection error” and neither judges nor blurs, so you’re never locked behind the blur. Live status shows which detector is in use.
- Disabling the shield or pausing protection releases the model and detector.
- **New “Resource Usage” page**: live memory (same measure as Activity Monitor), CPU, energy impact, wakeups per second, uptime and average CPU; below it, every tool by category with its resident cost, flagging camera use. The module switches formerly on the General page moved here.
- **The Settings window no longer stays in memory**: pages are built on first visit (disabled tools never visited aren’t built), and closing Settings releases the whole interface including images and layer buffers; it is rebuilt next time.
- Notch Hider’s settings preview now decodes a display‑sized thumbnail instead of the full 5K/6K wallpaper (saving about 30 MB) and no longer reloads it when switching back to Handy.
- **Sidebar categories** (inspired by FloGravity): General / Resource Usage, then groups for Capture & Images, Privacy, Productivity and System; the sidebar scrolls.
- The About page’s feature list is now a 4‑column grid, so it never overflows the window.

### Internal V1.4.1 (2026-12-04)
- **Accent color now follows the system (blue by default)**: the selected sidebar item, segmented controls, “Enabled” badges, sliders and buttons switched from teal to the system accent color and update immediately when you change it. The app icon is unchanged.
- **Custom‑drawn switches** (same look and size as the system switch): always shown in the accent color when on. The system switch appeared gray in inactive windows, such as the Settings window opened at launch or menu bar menus, looking as if it were off. Supports clicking, dragging the knob, animation and accessibility (VoiceOver reads it as a switch).

### Internal V1.5.0 (2026-12-04)
- **New module “Cleaner”** (inspired by Pearcleaner / Mole / AppCleaner, doing just two things):
  - Junk cleanup: scans app caches (~/Library/Caches), logs and crash reports, and developer caches (Xcode DerivedData, simulator caches, iOS device support files, npm / pip / uv / Gradle / Cargo download caches) in one click, grouped by size; checked items go to the Trash. You can also empty the Trash (permanent, confirmed separately). Caches starting with com.apple are never touched; caches of running apps and iOS device support files are unchecked by default.
  - Uninstall apps: lists third‑party apps in Applications and ~/Applications (searchable, with sizes, running apps marked). For the selected app it searches 20+ fixed locations in ~/Library and /Library by bundle id (including the app’s login items, extensions and helpers) for preferences, caches, sandbox and group containers, saved state, launch agents and helpers. Matching by name only counts exact matches in Application Support / Caches / Logs; shared vendor folders don’t count, and files belonging to another installed app are skipped. Every item can be unchecked; everything goes to the Trash along with the app. Running apps are quit first, user launch agents are unloaded before moving, and files in /Library that can’t be moved prompt for an administrator password. Apple’s built‑in apps and Handy itself can’t be uninstalled.
  - Each cache item has a one‑line explanation of what it is and what deleting it does, with a risk label: Safe / Low risk (re‑downloaded or rebuilt) / Caution / Running / Permanent. Caches of Apple system processes (GeoServices, PassKit, etc.) and items under 64 KB aren’t listed.
  - The uninstall list sorts by name or by size (disk usage); the bottom‑left shows the number of apps and total size.
  - Open it from “Uninstall App…” and “Clean Junk…” in the menu bar, the buttons in Settings, or by dropping an app onto the menu bar icon or the Cleaner window.
  - Scans only while the Cleaner window is open and releases everything on close; no resources used otherwise.
- New permission: Full Disk Access (used by Cleaner to look in the Trash and find sandboxed data; it works without it but may miss some).
- The image viewer no longer accepts dropped .app bundles (those go to Cleaner).

### Internal V1.4.0 (2026-12-04)
- **New module “Viewer”** (inspired by the viewing part of Picview, covering the essentials):
  - Opening: after Settings → Viewer → “Set as Default”, double‑clicking an image opens it in Handy (JPG, PNG, HEIC, WebP, GIF, TIFF, BMP, AVIF). Also “Open Image…” in the menu bar, dropping images or folders on the menu bar icon, or Open With → Handy (including PDF and SVG). “Restore Preview” is always available.
  - Window: opens at the image’s original size (scaled down to fit 85% of the screen), borderless with a frosted‑glass look. Traffic lights, side arrows and a bottom info bar (file name · position · pixel size · zoom) appear only when the pointer is over the window.
  - Browsing: automatically browses the images in the same folder (in Finder’s name order) with ← → / Page Up Page Down, the scroll wheel, or a two‑finger swipe; Home/End jump to first/last; the list updates as files are added or removed. The window keeps its size and images fit it (or the window can follow each image).
  - Zoom: pinch, ⌘+scroll, ↑↓, ⌘+/⌘−; double‑click toggles Fit and Actual Size; drag or two‑finger scroll when zoomed; ⌘0 fit, ⌘1 actual size; crisp pixels above 400%.
  - Long images (taller than 2.5× their width) are shown at full width from the top; GIF / APNG / animated WebP animate; transparent images show a checkerboard.
  - Actions: ⌘L/⌘R rotate (display only), ⌘D pin to desktop (using the screenshot module’s pins), ⌘C copy (a file when pasted in Finder, an image in chats), ⌘⌫ move to Trash, ⌘T keep on top, Space full screen, Esc/⌘W close; everything is also in the context menu.
  - Background decoding (huge images downsampled to 8192 px) with the two neighbors preloaded, so browsing stays smooth. Caches are released when all windows close; no resources or permissions needed otherwise.
  - When Viewer is disabled, double‑clicking images opens them in Preview.
- When launched by “Open Image”, only the viewer window opens; Settings no longer pops up.

### Internal V1.2.1 (2026-12-04)
- Notch Hider: processed wallpapers keep the original color space (P3 wallpapers no longer look slightly washed out).
- Notch Hider: wallpaper change detection now runs every 1.5 seconds instead of 4.
- Notch Hider settings gained a “Notes” section: dynamic wallpapers become static, aerial wallpapers can’t be processed, the screen flashes briefly when switching, and wallpaper rotation stops. If the current wallpaper is dynamic, the status shows “Fixed as static”.

### Internal V1.3.1 (2026-12-04)
- **Menu bar menu reorganized** into three sections:
  - Quick Actions: one‑click actions — Screenshot (with its shortcut) and Show Folded Icons; “Close All Pins” appears only when pins exist, “Unblur for 30 Seconds” only while the privacy shield is blurring; the Ad Skipper submenu stays.
  - Tools: one row per tool (colored icon + name + current status + switch) to enable / disable it right from the menu; clicking elsewhere on the row opens its settings page. The privacy shield’s switch also controls “Guard Screen”.
  - Settings… (⌘,) and Quit (⌘Q).
- Removed scattered toggles from the menu (privacy protection, mouse smoothing / reversing) and “Adjust Menu Bar Layout…”; they’re all in Settings.

### Internal V1.3.0 (2026-12-04)
- **New module “Mouse”** (replacing Mos, keeping only scrolling features):
  - Smooth scrolling: makes the mouse wheel as smooth as a trackpad; adjustable step, speed and duration (same algorithm as Mos), with one‑click reset to defaults.
  - Reverse direction: reverses scrolling for the mouse only while the trackpad keeps the system setting; vertical and horizontal smoothing and reversing can be set separately.
  - Per‑app exceptions: listed apps use their own “Smooth” and “Reverse” checkboxes instead of the global switches; Launchpad is never smoothed.
  - Only the mouse wheel is handled; trackpads and Magic Mouse pass through untouched. The frame timer stops when scrolling ends, so it uses no CPU when idle.
  - The first time it’s enabled it adopts Mos’s settings; if Mos is running it pauses automatically (to avoid double reversing / smoothing) and offers to quit Mos.
  - Requires Accessibility; disabling the module removes the event tap.
- Added “Smooth Mouse Scrolling” and “Reverse Mouse Scrolling” toggles to the menu bar menu.

### Internal V1.2.0 (2026-12-04)
- **New module “Notch Hider”** (replacing Liu Hai): adds a black band as tall as the menu bar to the top of your current wallpaper, so the menu bar turns pure black and the notch blends in.
  - Optional “Rounded Corners” (two inner corners below the band; small / medium / large) and “Only on MacBook display”.
  - Reprocesses automatically after wallpaper, Space or resolution changes; disabling the module restores the original wallpaper, while quitting Handy keeps the effect.
  - No windows, no continuous drawing, no permissions needed. The first time it’s enabled it adopts Liu Hai’s settings and uses its saved originals; if Liu Hai is running it shows a notice and offers to quit it.

### Internal V1.1.0 (2026-12-04)
- **New module “Menu Bar Folding”** (replacing Ice, keeping only folding and layout):
  - Adds a ‹ toggle and an invisible divider to the menu bar; icons left of the divider are folded off‑screen.
  - Click ‹ to show a small bar below the menu bar listing the folded icons (never hidden by the notch). Clicking an icon there temporarily returns it to the menu bar and opens it, then folds it back afterward (after 15 seconds by default, once its menu closes). Can also expand inside the menu bar instead. Right‑click ‹ for a quick menu.
  - Settings → Menu Bar Folding → Layout: two rows, “Shown in menu bar / Folded”, like Ice — drag icons to change folding and order; ⌘‑drag in the menu bar also works. The clock and Control Center are fixed by the system and can’t be moved.
  - The first time it’s enabled it adopts Ice’s divider position so previously folded icons stay folded; if Ice is running it shows a notice and offers to quit it.
  - Requires Screen Recording (to show icon images) and Accessibility (to move and click icons). Disabling the module removes the toggle and divider and shows every icon again.
- Added “Show Folded Icons” and “Adjust Menu Bar Layout…” to the menu bar menu.

### Internal V1.0.0 (2026-12-04)
- **Three in one**: QuickShot, Privacy Shield and Ad Skipper merged into a single menu bar app, “随手” (Handy; bundle id com.link.suishou), using just one menu bar icon.
- **Modular**: Screenshot, Privacy Shield and Ad Skipper are each a module with a shared interface (start/stop, menu items, settings page, required permissions); the shell handles only the menu bar, Settings window, permission overview and launch at login.
- **Module switches**: Settings → General → Modules, or the switch at the top right of each module page. Disabled modules use no resources: Screenshot unregisters its hotkey and closes pins, Privacy Shield fully releases the camera, Ad Skipper stops scanning.
- **Menu bar**: Screenshot (with its shortcut), Close All Pins; privacy protection switch + current status (“Unblur for 30 Seconds” while blurring); Ad Skipper submenu (start/stop both tasks, open panel); Settings…, Quit.
- **Settings window** in the V1.4 sidebar style:
  - General: launch at login, module overview switches, permission overview (Screen Recording / Camera / Accessibility, each with status and “Grant…”).
  - Screenshot: General / Annotation Tools / Shortcuts / Appearance / Save & Pin tabs (all of QuickShot’s settings).
  - Privacy Shield: Guard / Blur Effect / Power tabs, live status pill, face size and head angle, calibration, preview.
  - Ad Skipper: one tab per app, each with a start button and log; legacy‑mode coordinates and wait times are remembered.
  - About: new icon, version, changelog.
  - Each module page starts with a module card: icon, description, running status, required permissions and grant buttons.
- **Unified hotkeys**: all global shortcuts (the screenshot hotkey, Esc while blurred) go through one dispatcher, keyed by ID, so they never steal each other’s keys.
- **Preferences**: keys gained module prefixes (capture.* / veil.* / adkiller.* / module.*); old QuickShot and Privacy Shield settings migrate automatically on first launch.
- Opening Handy again from Launchpad or Finder brings up Settings (handy when the notch hides the menu bar icon).
- New icon: teal gradient with a 2×2 grid of white tool tiles (screenshot / privacy / ad tap / more); the menu bar icon is a four‑square grid.
- Saved screenshot file names now start with “截图” instead of “快截”; pin gesture logs moved to ~/Library/Logs/随手/.
- Ad Skipper no longer stops when its window closes; it keeps running in the background after Settings is closed and can be stopped from the menu bar.
