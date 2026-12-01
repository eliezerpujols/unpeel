# macOS icon mapping

The Mac app uses artwork from [Hugeicons Stroke Rounded](https://hugeicons.com/icons/stroke-rounded),
pinned to [`@hugeicons/core-free-icons@4.4.0`](https://www.npmjs.com/package/@hugeicons/core-free-icons/v/4.4.0).
The generated Swift is checked in. To regenerate it, unpack the npm archive into
a temporary directory and pass the extracted package to the generator.

```sh
work=$(mktemp -d)
npm pack @hugeicons/core-free-icons@4.4.0 --pack-destination "$work"
tar -xzf "$work/hugeicons-core-free-icons-4.4.0.tgz" -C "$work"
node scripts/generate-hugeicons.mjs "$work/package"
```

The table also serves as the generator's input. `glass` uses the titlebar and
sidebar opacity ramp on the strokes. `glass-fill` also fills the folder body
with a softer version of the same gradient. The expanded project folder fills
only the front flap to keep the open silhouette clear. This ramp reverses in
light mode, as it did before.

`filled` uses the free glyph's own shapes for the silhouette and transparent
cutouts, so filled states stay legible when the template is tinted. Numbers
select zero-based elements from the Hugeicons export. `compact` adjusts the
view box for short chevrons and small checkmarks. `bold` preserves heavier
chrome affordances.

## Former chrome and inline art

| Original | AppIcon | Hugeicons export | Treatment | Reason |
| --- | --- | --- | --- | --- |
| `ChromeIcon.folderClosed` | `folderClosed` | `Folder01Icon` | `glass-fill:0` | Closed project folder with a tinted glass body. |
| `ChromeIcon.folderOpen` | `folderOpen` | `FolderOpenIcon` | `glass-fill:0` | Angled front flap reads as an expanded project. |
| `ChromeIcon.folderSimple` | `folder` | `Folder01Icon` | `line` | Plain folder outline for child rows. |
| `ChromeIcon.branch` | `branch` | `GitForkIcon` | `line` | Fork distinguishes a worktree from a regular branch. |
| `ChromeIcon.gitBranch` | `gitBranch` | `GitBranchIcon` | `line` | Branch and commit nodes identify a Git branch. |
| `ChromeIcon.pin` | `pin` | `PinIcon` | `line` | Angled pushpin marks pinned sessions. |
| `ChromeIcon.pinSlash` | `pinSlash` | `PinOffIcon` | `line` | Slashed pushpin preserves the unpin action. |
| `ChromeIcon.paneUnpin` | `paneUnpin` | `ArrowLeftToLineIcon` | `line` | Left arrow and boundary preserve the detach direction. |
| `ChromeIcon.pushPin` | `pushPin` | `Pin02Icon` | `line` | Upright pushpin preserves the pane pin affordance. |
| `ChromeIcon.windowPin` | `pin` | `PinIcon` | `line` | Outlined angled pushpin shows Keep on Top is off. |
| `ChromeIcon.windowPinFill` | `windowPinFill` | `PinIcon` | `filled:1` | The matching silhouette fills in when Keep on Top is on. |
| `ChromeIcon.settings` | `settings` | `Settings02Icon` | `line` | Gear opens Settings. |
| `ChromeIcon.addProjectPlus` | `plusBold` | `PlusSignIcon` | `bold` | Heavier plus for the add-project button. |
| `ChromeIcon.plus` | `plus` | `PlusSignIcon` | `line` | Standard rounded plus for adding items. |
| `ChromeIcon.plusBold` | `plusBold` | `PlusSignIcon` | `bold` | Heavier plus for collapsed-sidebar controls. |
| `ChromeIcon.collapseAll` | `collapseAll` | `UnfoldLessIcon` | `line` | Inward chevrons retain the collapse motion. |
| `ChromeIcon.mobile` | `mobile` | `SmartPhone01Icon` | `line` | Phone frame marks mobile controls. |
| `ChromeIcon.sidebarToggle` | `sidebarToggle` | `SidebarLeftIcon` | `line` | The left panel marks the main sidebar. |
| `ChromeIcon.projectSidebar` | `projectSidebar` | `SidebarRightIcon` | `line` | The right panel marks the project sidebar. |
| `ChromeIcon.back` | `back` | `ArrowLeft02Icon` | `line` | Left arrow returns from Settings. |
| `ChromeIcon.bell` | `activityBell` | `Notification01Icon` | `line` | Bell marks finished sessions. |
| `ChromeIcon.orchestrator` | `orchestrator` | `HierarchySquare02Icon` | `line` | Connected square nodes represent an orchestrator. |
| `SidebarSubagentParent` | `subagents` | `HierarchyCircle01Icon` | `line` | Connected nodes mark a session row that has nested sub-agents. |
| `ChromeIcon.broadcast` | `broadcast` | `RadioTowerIcon` | `line` | Radiating signal marks remote connections. |
| `ChromeIcon.splitPanes` | `splitPanes` | `LayoutTwoColumnIcon` | `filled:0/1` | Two filled columns distinguish the split-session status mark. |
| `ChromeIcon.splitPane` | `splitPane` | `LayoutTwoColumnIcon` | `line` | Vertical divider creates side-by-side panes. |
| `ChromeIcon.splitPaneDown` | `splitPaneDown` | `LayoutTwoRowIcon` | `line` | Horizontal divider creates stacked panes. |
| `ChromeIcon.globe` | `globe` | `Globe02Icon` | `line` | Latitude and longitude lines mark local-site links. |
| `ChromeIcon.settingsAppearance` | `settingsAppearance` | `ContrastIcon` | `line` | Half-tone circle represents appearance and themes. |
| `ChromeIcon.settingsPresets` | `settingsPresets` | `InputTextIcon` | `line` | Framed text input suggests configurable command presets. |
| `ChromeIcon.quickPreset` | `cursorClick` | `MousePointerClickIcon` | `line` | Pointer and click rays suggest a one-click preset. |
| `ChromeIcon.settingsAgents` | `settingsAgents` | `SparklesIcon` | `line` | Sparkles preserve the Agents motif. |
| `ChromeIcon.settingsGit` | `settingsGit` | `GitBranchIcon` | `line` | A branch marks Git configuration. |
| `ChromeIcon.settingsPlugins` | `settingsPlugins` | `LayoutGridIcon` | `line` | Four tiles represent the plugin collection. |
| `ChromeIcon.settingsAgentAccess` | `settingsAgentAccess` | `ShieldCheckIcon` | `line` | Shield and check indicate access policy. |
| `ChromeIcon.settingsWorkspaces` | `sidebarToggle` | `SidebarLeftIcon` | `line` | Left sidebar retains the workspace-window motif. |
| `ChromeIcon.settingsRemote` | `settingsRemote` | `MonitorSmartphoneIcon` | `line` | Monitor and phone represent remote control. |
| `ChromeIcon.settingsTranscripts` | `settingsTranscripts` | `FileTextIcon` | `line` | A lined document represents transcripts. |
| `ChromeIcon.settingsNotifications` | `activityBell` | `Notification01Icon` | `line` | Bell represents notifications. |
| `ChromeIcon.settingsFeatures` | `settingsFeatures` | `FlaskConicalIcon` | `line` | Lab flask preserves the experimental-features cue. |
| `ChromeIcon.settingsMCP` | `settingsMCP` | `PlugIcon` | `line` | Plug represents connected MCP tools. |
| `ChromeIcon.settingsSessions` | `settingsSessions` | `MessagesSquareIcon` | `line` | Overlapping conversation bubbles represent sessions. |
| `ChromeIcon.settingsComputer` | `settingsComputer` | `MousePointerClickIcon` | `line` | Pointer with click rays represents computer use. |
| `ChromeIcon.settingsBrowser` | `settingsBrowser` | `Globe02Icon` | `line` | Globe represents browser use. |
| `ChromeIcon.settingsWorktrees` | `settingsWorktrees` | `GitForkIcon` | `line` | Forked nodes represent multiple worktrees. |
| `ChromeIcon.settingsAdvanced` | `settingsAdvanced` | `ComputerTerminal01Icon` | `line` | Framed terminal prompt represents advanced settings. |
| `StopActionButton.stopImage` | `stop` | `StopIcon` | `line` | Rounded stop square preserves the session action. |
| `RestartActionButton.restartImage` | `refresh` | `Refresh01Icon` | `line` | Clockwise arrow preserves the resume action. |
| `FilesAppMark` | `fileTree` | `FolderTreeIcon` | `line` | Folder hierarchy identifies Files in the Mac launcher. |
| `SideChatLauncherTile` | `sideChat` | `BubbleChatAddIcon` | `line` | Chat bubble with a plus starts a side chat about the main session. |
| `WorkspaceMenuSwatch.check` | `check` | `Tick02Icon` | `compact` | White check continues to mark the selected swatch. |
| `FolderColorMenuSwatch.check` | `check` | `Tick02Icon` | `compact` | White check continues to mark the selected swatch. |

## Former SF Symbols

| Original | AppIcon | Hugeicons export | Treatment | Reason |
| --- | --- | --- | --- | --- |
| `airplane` | `airplane` | `Airplane01Icon` | `line` | Airplane signals offline mode. |
| `antenna.radiowaves.left.and.right` | `antenna` | `RadioTowerIcon` | `line` | Radiating antenna signals remote access. |
| `app.badge` | `appBadge` | `AppWindowIcon` | `line` | Closest free match is a framed app window without a badge. |
| `archivebox` | `archive` | `ArchiveIcon` | `line` | Archive box identifies compressed files. |
| `arrow.clockwise` | `refresh` | `Refresh01Icon` | `line` | Clockwise arrow represents refresh or retry. |
| `arrow.down.doc` | `fileDownload` | `FileDownloadIcon` | `line` | Down arrow and document indicate a download. |
| `arrow.right.square` | `arrowRightSquare` | `SquareArrowRight02Icon` | `line` | Right-pointing arrow in a square preserves the transition cue. |
| `arrow.triangle.branch` | `gitBranch` | `GitBranchIcon` | `line` | Git branch marks source control app fallbacks. |
| `arrow.up` | `arrowUp` | `ArrowUp02Icon` | `line` | Up arrow navigates to the parent directory. |
| `arrow.up.forward.app` | `externalLink` | `ExternalLinkIcon` | `line` | Arrow leaving a square represents opening externally. |
| `arrow.up.left.and.arrow.down.right` | `expand` | `ArrowExpandDiagonal02Icon` | `line` | Outward northwest and southeast arrows indicate expansion. |
| `arrow.up.right` | `arrowUpRight` | `ArrowUpRight01Icon` | `line` | Northeast arrow represents the arrow markup tool. |
| `arrow.uturn.backward` | `undo` | `Undo02Icon` | `line` | Curved back arrow indicates undo. |
| `bell` | `bell` | `Notification01Icon` | `line` | Outlined bell identifies the activity list. |
| `book.closed` | `bookClosed` | `Book02Icon` | `line` | Closed book identifies the docs folder glyph. |
| `checkmark` | `check` | `Tick02Icon` | `compact` | Rounded tick marks selection and confirmation. |
| `checkmark.circle` | `checkCircle` | `CheckmarkCircle02Icon` | `line` | Outlined check circle confirms a completed setup. |
| `checkmark.circle.fill` | `checkCircleFilled` | `CheckmarkCircle02Icon` | `filled:0/1` | Filled circle and cutout check preserve selected or verified emphasis. |
| `checkmark.seal` | `checkSeal` | `CheckmarkBadge01Icon` | `line` | Check in a scalloped seal identifies license files. |
| `checkmark.seal.fill` | `checkSealFilled` | `CheckmarkBadge01Icon` | `filled:0/1` | Filled seal with a cutout check marks an active license. |
| `chevron.down` | `chevronDown` | `ArrowDown01Icon` | `compact` | Down chevron preserves disclosure direction. |
| `chevron.left` | `chevronLeft` | `ArrowLeft01Icon` | `compact` | Left chevron goes to the previous item. |
| `chevron.left.forwardslash.chevron.right` | `code` | `CodeXmlIcon` | `line` | Angle brackets and slash identify source code and editors. |
| `chevron.right` | `chevronRight` | `ArrowRight01Icon` | `compact` | Right chevron marks forward navigation or a closed disclosure. |
| `chevron.up` | `chevronUp` | `ArrowUp01Icon` | `compact` | Up chevron preserves Previous Match direction. |
| `chevron.up.chevron.down` | `chevronUpDown` | `UnfoldMoreIcon` | `compact` | Stacked chevrons distinguish a picker from disclosure menus. |
| `cloud` | `cloud` | `CloudIcon` | `line` | Outlined cloud identifies the Cloud folder glyph. |
| `crop` | `crop` | `CropIcon` | `line` | Intersecting right angles identify the crop tool. |
| `curlybraces` | `braces` | `BracesIcon` | `line` | Unframed braces identify script files. |
| `curlybraces.square` | `fileBraces` | `FileBracesIcon` | `line` | File frame and braces distinguish JSON from scripts. |
| `cursorarrow` | `cursor` | `MousePointerIcon` | `line` | Pointer silhouette identifies the computer-use ghost cursor. |
| `cursorarrow.rays` | `cursorClick` | `MousePointerClickIcon` | `line` | Pointer and rays signal active computer use. |
| `cylinder` | `database` | `DatabaseIcon` | `line` | Stacked disks identify database files. |
| `cylinder.split.1x2` | `database` | `DatabaseIcon` | `line` | Stacked disks preserve the Database folder glyph. |
| `desktopcomputer` | `desktop` | `ComputerIcon` | `line` | Standing monitor represents a desktop Mac. |
| `display` | `display` | `MonitorIcon` | `line` | Monitor represents full-screen capture. |
| `doc` | `file` | `FileEmpty01Icon` | `line` | Blank page is the generic file fallback. |
| `doc.plaintext` | `fileText` | `FileTextIcon` | `line` | Lined file represents plain text and Markdown. |
| `doc.richtext` | `filePDF` | `Pdf01Icon` | `line` | PDF document is specific to this file type. |
| `doc.text` | `fileText` | `FileTextIcon` | `line` | Lined file identifies the Document folder glyph. |
| `ellipsis` | `more` | `MoreHorizontalIcon` | `line` | Three horizontal dots indicate additional actions. |
| `exclamationmark.shield` | `shieldWarning` | `ShieldAlertIcon` | `line` | Shield and exclamation denote a trust or pairing issue. |
| `exclamationmark.triangle` | `warning` | `Alert02Icon` | `line` | Outline warning triangle signals attention. |
| `exclamationmark.triangle.fill` | `warningFilled` | `Alert02Icon` | `filled:0/1,2` | Filled triangle keeps revocation visually prominent. |
| `film` | `film` | `Film01Icon` | `line` | Filmstrip identifies video files. |
| `flask` | `flask` | `FlaskConicalIcon` | `line` | Lab flask retains the Experiments folder glyph. |
| `folder` | `folder` | `Folder01Icon` | `line` | Closed outline folder covers menus, pickers, and file rows. |
| `folder.badge.plus` | `folderAdd` | `FolderAddIcon` | `line` | Folder with plus identifies the Add Project action. |
| `folder.fill` | `folderExpanded` | `FolderOpenIcon` | `line` | Open flap distinguishes expanded file-tree folders. |
| `gearshape` | `gear` | `Settings02Icon` | `line` | Standard gear represents configuration. |
| `globe` | `globe` | `Globe02Icon` | `line` | Longitude and latitude lines represent web content. |
| `hammer.fill` | `hammer` | `HammerIcon` | `line` | Hammer preserves the Xcode fallback's build-tool cue. |
| `info.circle` | `infoCircle` | `InformationCircleIcon` | `line` | Circled information glyph presents an explanatory notice. |
| `iphone` | `phone` | `SmartPhone01Icon` | `line` | Phone outline identifies paired devices. |
| `key` | `key` | `Key01Icon` | `line` | Key identifies environment and secret files. |
| `laptopcomputer` | `laptop` | `LaptopIcon` | `line` | Laptop outline identifies MacBooks. |
| `lock` | `lock` | `LockKeyholeIcon` | `line` | Padlock denotes a private folder or lock file. |
| `lock.fill` | `lockFilled` | `LockKeyholeIcon` | `filled:1/2` | Filled padlock body preserves restricted-state emphasis. |
| `macmini` | `compactDesktop` | `HardDriveIcon` | `line` | Closest free hardware match is a low-profile enclosure. |
| `macpro.gen3` | `towerDesktop` | `ServerStack03Icon` | `line` | Closest free hardware match is a tall stack of enclosures. |
| `macstudio` | `studioDesktop` | `ServerIcon` | `line` | Closest free hardware match is a thicker stacked enclosure. |
| `macwindow` | `macWindow` | `AppWindowMacIcon` | `line` | Mac window outline represents window capture. |
| `magnifyingglass` | `search` | `Search01Icon` | `line` | Magnifier preserves search and reveal affordances. |
| `minus.circle` | `minusCircle` | `MinusSignCircleIcon` | `line` | Circled minus signals removal. |
| `paintbrush` | `paintbrush` | `PaintBrush01Icon` | `line` | Brush identifies design folders and style sheets. |
| `paperclip` | `attachment` | `AttachmentIcon` | `line` | Paperclip represents attaching a screenshot. |
| `pause.circle.fill` | `pauseCircleFilled` | `PauseCircleIcon` | `filled:0/1` | Filled circle keeps the paused computer-use state distinct. |
| `person.2` | `people` | `UserMultipleIcon` | `line` | Two people represent separated workspaces. |
| `person.crop.circle.badge.checkmark` | `personConnected` | `UserCheck01Icon` | `line` | Person and check preserve the connected-viewer meaning. |
| `photo` | `photo` | `Image01Icon` | `line` | Landscape frame identifies image files. |
| `photo.on.rectangle` | `gallery` | `ImagesIcon` | `line` | Stacked pictures represent the session gallery. |
| `plus` | `plus` | `PlusSignIcon` | `line` | Plain plus represents an add action. |
| `plus.circle` | `plusCircle` | `PlusSignCircleIcon` | `line` | Circled plus distinguishes adding a terminal tab. |
| `qrcode` | `qrCode` | `QrCodeIcon` | `line` | QR motif identifies device pairing. |
| `rectangle.dashed` | `captureArea` | `SquareDashedIcon` | `line` | Dashed selection border represents area capture. |
| `rectangle.stack.badge.plus` | `layersAdd` | `LayersPlusIcon` | `line` | Stacked layers with a plus represent a new workspace. |
| `server.rack` | `serverRack` | `ServerStack01Icon` | `line` | Rack stack identifies Hosts and server folders. |
| `shippingbox` | `package` | `PackageIcon` | `line` | Parcel box identifies packages and container build files. |
| `sparkles` | `sparkles` | `SparklesIcon` | `line` | Sparkles identify agent-powered plugin features. |
| `stop` | `stop` | `StopIcon` | `line` | Square preserves the stop action. |
| `stop.circle` | `stopCircle` | `StopCircleIcon` | `line` | Circle around the stop square identifies local-site shutdown. |
| `swift` | `swiftFile` | `FileCodeIcon` | `line` | No equivalent Swift bird in the free set. A source-code page distinguishes Swift files from generic code glyphs. |
| `tablecells` | `table` | `GridTableIcon` | `line` | Grid cells represent tables and spreadsheets. |
| `terminal` | `terminal` | `SquareTerminalIcon` | `line` | Prompt and cursor identify terminal actions and shell files. |
| `textformat` | `textFont` | `TextFontIcon` | `line` | Letterform motif identifies font files. |
| `trash` | `trash` | `Delete02Icon` | `line` | Trash can preserves destructive actions. |
| `waveform` | `waveform` | `AudioWaveformIcon` | `line` | Audio waveform identifies sound files. |
| `wifi.slash` | `wifiOff` | `WifiOff01Icon` | `line` | Slashed wireless arcs identify connection failure. |
| `xmark` | `close` | `Cancel01Icon` | `line` | Cross preserves close, clear, and cancel actions. |
| `xmark.circle.fill` | `closeCircleFilled` | `CancelCircleIcon` | `filled:0/1` | Solid circle and cutout cross retain the clear-field affordance. |

## Menu artwork

| Menu use | AppIcon | Hugeicons export | Treatment | Reason |
| --- | --- | --- | --- | --- |
| `Menu.rename` | `edit` | `PencilEdit01Icon` | `line` | Pencil identifies rename and edit actions. |
| `Menu.folderColor` | `paintBucket` | `PaintBucketIcon` | `line` | Paint bucket identifies the folder color picker. |
| `Menu.sortSessions` | `sort` | `Sorting01Icon` | `line` | Ordered lines identify the session sort submenu. |
| `Menu.recentlyUpdated` | `history` | `HistoryIcon` | `line` | Clock and arrow indicate recent activity. |
| `Menu.recentlyCreated` | `calendarAdd` | `CalendarPlusIcon` | `line` | Calendar with a plus identifies creation date. |
| `Menu.manual` | `dragOrder` | `DragDropVerticalIcon` | `line` | Vertical drag cue indicates manual ordering. |
| `Menu.moveTo` | `moveFolder` | `FolderMoveToIcon` | `line` | Folder and arrow indicate filing into another destination. |
| `Menu.markRead` | `mailOpen` | `MailOpenIcon` | `line` | Open envelope indicates read status. |
| `Menu.markUnread` | `mail` | `Mail01Icon` | `line` | Closed envelope indicates unread status. |
| `Menu.markAllRead` | `checkAll` | `TickDouble01Icon` | `line` | Double check indicates marking all items read. |
| `Menu.clearAttention` | `bellOff` | `NotificationOff01Icon` | `line` | Slashed bell clears the attention indicator. |
| `Menu.resume` | `playCircle` | `PlayCircleIcon` | `line` | Play button indicates continuing an ended session. |
| `Menu.copy` | `copy` | `Copy01Icon` | `line` | Overlapping pages indicate copying. |
| `Menu.copySessionID` | `idCard` | `IdCardIcon` | `line` | ID card identifies the session identifier. |
| `Menu.emoji` | `emoji` | `SmileIcon` | `line` | Smiling face opens the emoji picker. |
| `Menu.makePrimary` | `star` | `StarIcon` | `line` | Star identifies the primary or default choice. |
| `Menu.folders` | `folders` | `FolderLibraryIcon` | `line` | Folder library represents a project's collection of folders. |
| `Menu.hide` | `eyeOff` | `EyeOffIcon` | `line` | Slashed eye indicates hiding windows. |
| `Menu.show` | `eye` | `EyeIcon` | `line` | Open eye indicates showing windows. |
| `Menu.quit` | `exit` | `SquareArrowRightExitIcon` | `line` | Arrow leaving a square indicates exiting. |
| `Menu.equalizeSplits` | `equalize` | `SquareEqualIcon` | `line` | Equals sign indicates equal pane sizes. |
| `Menu.commandPalette` | `command` | `CommandIcon` | `line` | Command-key shape identifies the command palette. |
| `Menu.screenshot` | `camera` | `Camera01Icon` | `line` | Camera identifies screenshot capture. |
| `Menu.redo` | `redo` | `Redo02Icon` | `line` | Forward curved arrow is the counterpart to Undo. |
| `Menu.cut` | `scissors` | `ScissorsIcon` | `line` | Scissors identify Cut. |
| `Menu.paste` | `paste` | `ClipboardPasteIcon` | `line` | Clipboard identifies Paste. |
| `Menu.selectAll` | `selectAll` | `Select01Icon` | `line` | Selection corners identify Select All. |
| `Menu.minimize` | `minimize` | `MinimizeScreenIcon` | `line` | Inward movement identifies minimizing a window. |
| `Menu.bringForward` | `layers` | `Layers01Icon` | `line` | Stacked layers represent window ordering. |
| `Menu.help` | `help` | `HelpCircleIcon` | `line` | Question mark identifies documentation and help. |
| `Menu.focusRight` | `arrowRight` | `ArrowRight02Icon` | `line` | Right arrow identifies next workspace and right pane. |
| `Menu.focusDown` | `arrowDown` | `ArrowDown02Icon` | `line` | Down arrow identifies lower pane. |

### Menu coverage

The project, folder, group, and session menus use the same point-sized
templates as the terminal pane and selection menus, Files tree, gallery,
workspace picker and settings, worktrees settings, and command settings.
Shared new-session menus, Open in, screenshot capture, local sites, and the
app's menu bar use the same artwork. Sort and access choices keep their
native selection marks. Open in keeps installed app icons with Hugeicons
fallbacks, launch presets keep authored provider and plugin marks, and Folder
color keeps its swatches. Menu bar headings, separators, and section headers
follow native conventions. macOS supplies entries such as individual Services
and the Window menu's window list.

## Session icons

A session shows its agent's icon in the sidebar status slot unless the user
picks one of these (see [session icons](session-icons.md)). The wire name is
the part after `SessionIcon.`. They are friendly objects, chosen so none
reads as a status, agent or chrome glyph.

| Original | AppIcon | Hugeicons export | Treatment | Reason |
| --- | --- | --- | --- | --- |
| `SessionIcon.rocket` | `sessionRocket` | `Rocket01Icon` | `line` | Session icon "rocket". |
| `SessionIcon.leaf` | `sessionLeaf` | `Leaf01Icon` | `line` | Session icon "leaf". |
| `SessionIcon.telescope` | `sessionTelescope` | `Telescope01Icon` | `line` | Session icon "telescope". |
| `SessionIcon.atom` | `sessionAtom` | `Atom01Icon` | `line` | Session icon "atom". |
| `SessionIcon.music` | `sessionMusic` | `MusicNote01Icon` | `line` | Session icon "music". |
| `SessionIcon.coffee` | `sessionCoffee` | `Coffee02Icon` | `line` | Session icon "coffee". |
| `SessionIcon.puzzle` | `sessionPuzzle` | `PuzzleIcon` | `line` | Session icon "puzzle". |
| `SessionIcon.moon` | `sessionMoon` | `Moon02Icon` | `line` | Session icon "moon". |
| `SessionIcon.sun` | `sessionSun` | `Sun03Icon` | `line` | Session icon "sun". |
| `SessionIcon.flower` | `sessionFlower` | `FlowerIcon` | `line` | Session icon "flower". |
| `SessionIcon.tree` | `sessionTree` | `Tree01Icon` | `line` | Session icon "tree". |
| `SessionIcon.diamond` | `sessionDiamond` | `DiamondIcon` | `line` | Session icon "diamond". |
| `SessionIcon.crown` | `sessionCrown` | `CrownIcon` | `line` | Session icon "crown". |
| `SessionIcon.anchor` | `sessionAnchor` | `AnchorIcon` | `line` | Session icon "anchor". |
| `SessionIcon.compass` | `sessionCompass` | `CompassIcon` | `line` | Session icon "compass". |
| `SessionIcon.heart` | `sessionHeart` | `FavouriteIcon` | `line` | Session icon "heart". |
| `SessionIcon.umbrella` | `sessionUmbrella` | `UmbrellaIcon` | `line` | Session icon "umbrella". |
| `SessionIcon.gift` | `sessionGift` | `GiftIcon` | `line` | Session icon "gift". |
| `SessionIcon.palette` | `sessionPalette` | `PaletteIcon` | `line` | Session icon "palette". |
| `SessionIcon.pizza` | `sessionPizza` | `Pizza01Icon` | `line` | Session icon "pizza". |
| `SessionIcon.cat` | `sessionCat` | `CatIcon` | `line` | Session icon "cat". |
| `SessionIcon.fish` | `sessionFish` | `FishIcon` | `line` | Session icon "fish". |
| `SessionIcon.bird` | `sessionBird` | `BirdIcon` | `line` | Session icon "bird". |
| `SessionIcon.mountain` | `sessionMountain` | `MountainIcon` | `line` | Session icon "mountain". |
| `SessionIcon.sailboat` | `sessionSailboat` | `SailboatIcon` | `line` | Session icon "sailboat". |
| `SessionIcon.bicycle` | `sessionBicycle` | `BicycleIcon` | `line` | Session icon "bicycle". |
| `SessionIcon.trophy` | `sessionTrophy` | `Award01Icon` | `line` | Session icon "trophy". |
| `SessionIcon.lightbulb` | `sessionLightbulb` | `BulbIcon` | `line` | Session icon "lightbulb". |
| `SessionIcon.ghost` | `sessionGhost` | `GhostIcon` | `line` | Session icon "ghost". |
| `SessionIcon.cherry` | `sessionCherry` | `CherryIcon` | `line` | Session icon "cherry". |
| `SessionIcon.feather` | `sessionFeather` | `FeatherIcon` | `line` | Session icon "feather". |
| `SessionIcon.cactus` | `sessionCactus` | `CactusIcon` | `line` | Session icon "cactus". |
| `SessionIcon.lighthouse` | `sessionLighthouse` | `LighthouseIcon` | `line` | Session icon "lighthouse". |
| `SessionIcon.rainbow` | `sessionRainbow` | `RainbowIcon` | `line` | Session icon "rainbow". |
| `SessionIcon.mushroom` | `sessionMushroom` | `MushroomIcon` | `line` | Session icon "mushroom". |
| `SessionIcon.balloon` | `sessionBalloon` | `BalloonIcon` | `line` | Session icon "balloon". |
| `SessionIcon.dialog` | `sessionDialog` | `Chatting01Icon` | `line` | Session icon "dialog": two bubbles, distinct from the side-chat bubble with a plus. |

## Native controls

The macOS source has no SF Symbol exceptions.

SwiftUI menu labels use a plain template `Image` with an intrinsic size so
AppKit can extract it. The screenshot and local-site menus use 14-point
template images, and Terminal Find uses 13-point template images with
accessible button labels. The floating computer-use cursor is explicitly
composited in system orange at 18 points so it has the same tint in a
transparent, nonactivating panel. The SwiftUI computer-use pill and row
mark use the template foreground tint.
