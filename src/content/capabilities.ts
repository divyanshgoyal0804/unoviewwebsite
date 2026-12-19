import type { Capability, FeatureGroup } from "./types";

/**
 * The feature catalogue. Every entry traces to docs/internal/evidence-matrix.md
 * through its `evidence` id (see docs/internal/claims-map.md).
 */
export const featureGroups: FeatureGroup[] = [
  {
    id: "multi-site",
    title: "Multi-site operations",
    intro:
      "Headquarters thinks in places: the Pune showroom, the Jaipur dock, the Noida store. UNOview is organised the same way, and lets one screen draw from all of them.",
    visual: { kind: "diagram", id: "site-tree", caption: "Sites, recorders and cameras, as they are organised in UNOview" },
    href: "/features/multi-site-monitoring",
    capabilities: [
      {
        id: "site-per-branch",
        evidence: "MS-01",
        name: "One site per branch",
        does: "Set up each branch as a site. The recorders and cameras installed there, and the rules and alerts that watch them, belong to that site.",
        matters: "The business appears as the list of locations people already talk about.",
        condition:
          "A site is reached either through a branch machine or, where the central server can already reach its cameras, directly.",
        href: "/features/multi-site-monitoring",
      },
      {
        id: "cross-site-wall",
        evidence: "MS-02",
        name: "Cameras from different branches on one screen",
        does: "Choose any camera you are allowed to see, from any branch, for any tile of the wall.",
        matters: "A regional manager can check the Pune showroom door and the Noida stockroom in the same glance.",
        condition: "The camera list is sorted by name, not grouped by branch, so put the branch in each camera name.",
        href: "/features/multi-site-monitoring",
      },
      {
        id: "camera-naming",
        evidence: "MS-04",
        name: "Clear camera names",
        does: "Administrators rename cameras, for example “Pune showroom, front door”, and hide the cameras that should stay off the wall.",
        matters: "Names are what people search by, so a naming habit decides how fast anyone finds a camera.",
        href: "/features/multi-site-monitoring",
      },
      {
        id: "camera-search",
        evidence: "MS-05",
        name: "Find a camera by name",
        does: "Press Ctrl+K or Cmd+K anywhere in the app and type part of a name. The camera picker has its own filter box as well.",
        matters: "Past a handful of branches, scrolling a list is slow.",
        condition: "Search matches camera and recorder names. It does not search by branch, tag or by what appears in the picture.",
        href: "/features/multi-site-monitoring",
      },
      {
        id: "overview",
        evidence: "MS-08",
        name: "Overview",
        does: "One page shows how many cameras are answering, how many alerts are open, the latest alert pictures and a list of cameras that need attention.",
        matters: "It is where the day starts: what is up, what is not, what happened overnight.",
        condition: "The page refreshes about every 30 seconds. Branch and device counts are shown to administrators only.",
        href: "/features/device-health",
      },
    ],
  },

  {
    id: "live-viewing",
    title: "Live viewing",
    intro:
      "Live video opens in a browser tab. One camera for detail, a wall for coverage, and a way to ask for full quality only when you need it.",
    visual: { kind: "diagram", id: "live-grid", caption: "A live wall built from cameras at different sites" },
    href: "/features/live-video",
    capabilities: [
      {
        id: "layouts",
        evidence: "LV-01",
        name: "One camera, or 4, 9 or 16 at once",
        does: "Switch between a single view and a 2 by 2, 3 by 3 or 4 by 4 wall with one control.",
        matters: "A single view is for looking closely, a grid is for checking coverage, and the change takes one click.",
        condition: "The wall remembers its layout and cameras in that browser on that computer. It does not follow a person to another machine.",
        href: "/features/live-video",
      },
      {
        id: "focus-fullscreen",
        evidence: "LV-02",
        name: "Focus and full screen",
        does: "Double-click a tile to enlarge it while the other cameras stay in a strip beneath. Send one camera, or the whole wall, to full screen.",
        matters: "You can look hard at one gate without losing sight of the rest.",
        href: "/features/live-video",
      },
      {
        id: "stream-choice",
        evidence: "LV-04",
        name: "Full quality or lighter streams",
        does: "Choose Automatic, Main or Substream. A substream is the smaller second picture most cameras produce. Automatic uses the full-quality main stream for a single view and the substream for a grid.",
        matters: "A wall of sixteen stays light on the network, and a close look is still sharp.",
        condition:
          "The camera needs a second stream, otherwise the main stream is used. Cameras that send only H.265, a newer video format, may not play in some browsers. An H.264 substream avoids this.",
        href: "/features/live-video",
      },
      {
        id: "in-browser",
        evidence: "LV-05",
        name: "Live video in the browser",
        does: "Video opens in an ordinary browser tab, using WebRTC, the standard browsers use for live video. There is no plug-in or viewer program to install.",
        matters: "Anyone with an account can use any computer, or a phone.",
        condition: "Needs a current desktop or mobile browser that supports WebRTC. We confirm the browsers your team uses during setup.",
        href: "/features/live-video",
      },
      {
        id: "live-reconnect",
        evidence: "LV-06",
        name: "Tiles that say what they are doing",
        does: "Each tile shows Connecting, Live, Reconnecting or No signal. A dropped stream retries by itself, a frozen picture is detected and restarted, and a No signal tile has a Retry button.",
        matters: "A wall left up all day does not need refreshing, and a blank tile tells you why it is blank.",
        href: "/features/live-video",
      },
      {
        id: "remote-viewing",
        evidence: "LV-10",
        name: "View from anywhere",
        does: "Sign in to the central address from any network and open live video from remote branches.",
        matters: "A regional manager at an airport sees what a manager standing in the branch would see.",
        condition:
          "For a branch with a branch machine, video travels between that machine and the viewer’s browser. The viewer’s network must be able to reach it, directly or through a relay server we help you set up. The central application must be served over HTTPS.",
        href: "/features/live-video",
      },
      {
        id: "ptz",
        evidence: "LV-11",
        name: "Pan, tilt and zoom",
        does: "Move PTZ cameras (pan, tilt, zoom) from the browser with a direction pad, zoom, speed, focus and iris controls, and saved presets.",
        matters: "A gate camera can swing to the loading bay and return to a saved position in one click.",
        condition:
          "The camera must report PTZ. Only people given PTZ permission can move it, operators included. Movement stops by itself if the connection drops mid-move.",
        href: "/features/live-video",
      },
      {
        id: "phone-access",
        evidence: "DP-12",
        name: "Phone and tablet",
        does: "Use UNOview in a phone browser, or add it to the home screen. Phones open a single camera by default.",
        matters: "Managers on the road have the same cameras and alerts as the desk.",
        condition: "There is no separate mobile app.",
        href: "/features/live-video",
      },
    ],
  },

  {
    id: "connecting",
    title: "Connecting existing systems",
    intro:
      "UNOview starts with the equipment already at your sites. These are the ways it connects, and what each one asks of the equipment.",
    visual: { kind: "diagram", id: "architecture", caption: "From cameras and recorders to the browser" },
    href: "/platform/how-it-works",
    capabilities: [
      {
        id: "onvif-devices",
        evidence: "CN-01",
        name: "ONVIF cameras and recorders",
        does: "Connect cameras, NVRs and DVRs that support ONVIF, an open standard for video equipment. NVRs and DVRs are the recorders that store footage. UNOview signs in, reads the channels and streams, and pulls the camera’s standard video stream.",
        matters: "Nothing at the camera needs replacing. It needs an account for UNOview.",
        condition:
          "ONVIF is often switched off by default and has to be enabled. We confirm each model with you before rollout.",
        href: "/compatibility",
      },
      {
        id: "direct-recorders",
        evidence: "CN-02",
        name: "Recorders that do not offer ONVIF",
        does: "For some recorder families, UNOview connects directly, so live view and playback work where ONVIF is switched off or not offered.",
        matters: "Recorders bought over many years can still be joined to one system.",
        condition:
          "Which extras work, such as events, still pictures and PTZ, depends on the recorder family. We confirm this for your models.",
        href: "/compatibility",
      },
      {
        id: "discovery",
        evidence: "CN-05",
        name: "Find devices on the branch network",
        does: "Search the branch network for ONVIF devices, scan a range of addresses you enter, or add a device by its address.",
        matters: "An administrator can find and add a branch’s devices from headquarters.",
        condition: "Automatic search depends on the branch network allowing it. Where it does not, add by address.",
        href: "/compatibility",
      },
      {
        id: "channel-mapping",
        evidence: "CN-07",
        name: "Every recorder channel becomes a camera",
        does: "A recorder with sixteen channels appears as sixteen cameras, each with its own name. An administrator can point a camera at a different recorder for its footage.",
        matters: "A camera watched live from one device can be reviewed from the recorder that records it.",
        condition:
          "Matching a channel to its recording is automatic. On some recorders an administrator pins the right recording by hand.",
        href: "/compatibility",
      },
      {
        id: "branch-machine",
        evidence: "CN-08",
        name: "A small machine at each branch",
        does: "A PC at the branch runs the UNOview branch software and a local video server, and opens its own connection to headquarters. Nothing is installed on cameras or recorders.",
        matters: "There is one thing to install and watch per branch, not one per camera.",
        condition:
          "Runs on Windows 10 or 11, or on Linux, on a wired PC that stays on. Our team installs it with you today. There is no self-service installer.",
        href: "/platform/how-it-works",
      },
      {
        id: "remote-management",
        evidence: "CN-10",
        name: "Manage branch devices from headquarters",
        does: "Administrators add devices, change credentials and connection settings, and read the branch machine’s logs in the browser, with passwords removed.",
        matters: "A fault at a branch can be investigated without a site visit.",
        condition: "Administrators only. There is no remote shell onto the branch machine, by design.",
        href: "/platform/how-it-works",
      },
    ],
  },

  {
    id: "analytics",
    title: "Video analytics",
    intro:
      "Rules for people and vehicles, drawn on the camera picture. The analysis runs at the branch, and only the result goes to headquarters.",
    visual: { kind: "diagram", id: "zone-rule", caption: "A zone and a line drawn over a camera picture" },
    href: "/features/video-analytics",
    capabilities: [
      {
        id: "object-types",
        evidence: "AN-01",
        name: "People and vehicles",
        does: "Detects two kinds of object: people, and vehicles, including cars, motorcycles, buses and trucks.",
        matters: "A rule can ask for a person at the gate or a vehicle at the dock door, instead of reacting to any movement.",
        condition:
          "Accuracy depends on camera position, light and distance. Nothing else is detected: not animals, bags, number plates or colours.",
        href: "/features/video-analytics",
      },
      {
        id: "zone-rules",
        evidence: "AN-02",
        name: "Zone rules",
        does: "Draw an area on the camera picture. Alert when a person or vehicle is in it, or when one enters it.",
        matters: "The rule watches the apron in front of the dispatch door and ignores the rest of the frame.",
        condition:
          "One area or one line per rule. The area is drawn on a single reference picture, so redraw it if the camera is moved. On some recorders you draw over a live picture, on others over a plain frame.",
        href: "/features/video-analytics",
      },
      {
        id: "line-crossing",
        evidence: "AN-03",
        name: "Line crossing with direction",
        does: "Draw a line across a gate, choose any direction, A to B or B to A, and alert when a person or vehicle crosses it.",
        matters: "You can alert on trucks leaving the yard and ignore the ones arriving.",
        condition: "Direction is relative to the line as drawn on screen, shown with arrows. Each object triggers a rule once.",
        href: "/features/video-analytics",
      },
      {
        id: "dwell-time",
        evidence: "AN-04",
        name: "Dwell time",
        does: "Alert only when someone or something stays in an area longer than the time you set.",
        matters: "A rider passing the back door is routine. A person standing there for five minutes is not.",
        condition: "Loitering alerts never fire before 30 seconds, whatever is entered. The clock restarts if the object leaves the area.",
        href: "/features/video-analytics",
      },
      {
        id: "schedules",
        evidence: "AN-05",
        name: "Hours that matter",
        does: "Limit a rule to chosen days and times, including windows that run past midnight, in a time zone you choose.",
        matters: "A person at the gate at noon is routine. At midnight, it is a different story.",
        condition:
          "A schedule decides when alerts are raised. Detection keeps running outside the window. Without a time zone on the rule, the installation’s default applies.",
        href: "/features/video-analytics",
      },
      {
        id: "analysis-at-branch",
        evidence: "AN-10",
        name: "Analysis at the branch",
        does: "Video is analysed on the branch machine, beside the cameras. Only the event and one picture go to headquarters.",
        matters: "Rules do not use the branch’s internet link to carry video for analysis.",
        condition:
          "Needs the branch machine online with the analysis software installed. If its link to headquarters drops, analysis pauses until it returns, and events in that gap are not filled in afterwards. We size the machine with you.",
        href: "/features/video-analytics",
      },
      {
        id: "recorder-detection",
        evidence: "AN-11",
        name: "Use your recorder’s own detection",
        does: "If your recorder already detects motion, people, vehicles, tripwires or intrusion, UNOview turns those events into alerts.",
        matters: "Detection you have already set up on the recorder carries over.",
        condition: "Available for some recorder families, and only for events switched on in the recorder itself.",
        href: "/features/intelligent-alerts",
      },
    ],
  },

  {
    id: "alerts",
    title: "Alerts and response",
    intro: "An alert should say what happened, where, and what to do next. These are the parts that make it so.",
    visual: { kind: "diagram", id: "alert-record", caption: "One alert, with its picture and context" },
    href: "/features/intelligent-alerts",
    capabilities: [
      {
        id: "alert-picture",
        evidence: "AL-01",
        name: "A picture with every alert",
        does: "Each alert carries a still from the moment it happened. Alerts from analysis outline the detected person or vehicle.",
        matters: "Someone looking at a phone can judge whether it is real before doing anything.",
        condition: "Alerts raised by a recorder fetch their still from the recorder. If none arrives, the alert says so.",
        href: "/features/intelligent-alerts",
      },
      {
        id: "push-and-live",
        evidence: "AL-02",
        name: "Alerts on phone and browser",
        does: "Alerts pop up in the open app and arrive as push notifications on phones and desktop browsers, with the picture. Critical alerts stay on screen until dismissed.",
        matters: "The right person finds out while they are away from the screen.",
        condition:
          "Needs HTTPS. On iPhone, add UNOview to the Home Screen first. Notifications travel through the browser maker’s push service.",
        href: "/features/intelligent-alerts",
      },
      {
        id: "alert-history",
        evidence: "AL-04",
        name: "Alert history with filters",
        does: "Browse alerts newest first and filter by severity, status, camera and time.",
        matters: "On Monday morning the weekend is a list you can filter, not a story you collect by phone.",
        condition: "Alerts and their pictures are kept for 30 days by default. Administrators can change the period.",
        href: "/features/intelligent-alerts",
      },
      {
        id: "acknowledge-resolve",
        evidence: "AL-05",
        name: "Acknowledge and resolve",
        does: "Anyone who can see an alert can acknowledge it, so colleagues know someone has it, and later resolve it. Who did it and when are kept.",
        matters: "Two people do not drive to the same gate, and nobody assumes the other one is on it.",
        condition: "Acknowledging marks an alert as taken. It does not assign it to a named person.",
        href: "/features/intelligent-alerts",
      },
      {
        id: "repeat-grouping",
        evidence: "AL-07",
        name: "Repeats grouped into one alert",
        does: "A repeat of the same rule on the same camera within the wait period adds to a counter on the existing alert instead of raising a new one. The wait runs from every time up to an hour.",
        matters: "A truck reversing for ten minutes does not fill a phone.",
        condition: "Grouping is per rule and per camera.",
        href: "/features/intelligent-alerts",
      },
      {
        id: "personal-notifications",
        evidence: "AL-08",
        name: "Each person sets their own notifications",
        does: "Every user chooses a minimum severity, which sites and cameras they hear about, and quiet hours in their own time zone.",
        matters: "A night guard and a regional head do not need the same stream of interruptions.",
        condition: "In quiet hours only critical alerts are delivered. Every alert still appears in the list. Settings are per person, not per shift.",
        href: "/features/intelligent-alerts",
      },
      {
        id: "rule-management",
        evidence: "AL-12",
        name: "Rules an administrator can shape",
        does: "Administrators create, edit and switch off rules: what to detect, which cameras, which hours, how severe, how often to repeat and whether to push to phones. New sites start with rules for camera tampering, video loss and recorder storage problems.",
        matters: "Alert rules follow how each branch actually operates.",
        condition: "Deleting a rule keeps its alert history. The starter fault rules depend on recorder events, which some recorder families provide.",
        href: "/features/intelligent-alerts",
      },
    ],
  },

  {
    id: "review",
    title: "Incident review",
    intro: "Footage stays on your recorders. UNOview is how you get to the right minute of it.",
    visual: { kind: "diagram", id: "playback-timeline", caption: "Recorded segments and gaps for one camera and one day" },
    href: "/features/playback-investigations",
    capabilities: [
      {
        id: "footage-source",
        evidence: "PB-01",
        name: "Review reads from your own recorders",
        does: "UNOview does not make its own copy of recordings. When someone asks to review, it reads the footage from the recorder or camera memory card that already holds it.",
        matters: "Your storage, retention and recorder investment stay as they are. There is no new video archive to buy.",
        condition:
          "How far back you can look is set on the recorder. A camera with no recorder or card shows that recordings are not available.",
        href: "/features/playback-investigations",
      },
      {
        id: "day-timeline",
        evidence: "PB-02",
        name: "A timeline for each camera and day",
        does: "Pick a camera and a day, see when footage exists, and click to watch from that point. Zoom from a full day down to ten minutes.",
        matters: "A gap in recording shows up as a gap, so you know before you ask.",
        condition: "One camera and one day at a time.",
        href: "/features/playback-investigations",
      },
      {
        id: "playback-controls",
        evidence: "PB-03",
        name: "Playback controls",
        does: "Play and pause, jump 30 seconds either way, move with the arrow keys, and review at faster speeds.",
        matters: "A long afternoon can be scanned in minutes without losing the moment.",
        condition: "Faster speeds depend on the recorder, and some do not offer them. Starting or jumping can take a moment.",
        href: "/features/playback-investigations",
      },
      {
        id: "event-linked",
        evidence: "AL-06",
        name: "From an alert or a live tile to the recording",
        does: "View recording on an alert opens that camera’s playback starting ten seconds before the alert. A button on any live tile opens playback for that camera.",
        matters: "The useful question is rarely what the alert shows, but what led up to it.",
        condition: "The camera must have recordings UNOview can reach, and the person needs playback permission.",
        href: "/features/playback-investigations",
      },
    ],
  },

  {
    id: "reliability",
    title: "Reliability and maintenance",
    intro:
      "Cameras stop answering. These are the ways UNOview shows it, and the limits of what it can tell you.",
    visual: { kind: "diagram", id: "health-states", caption: "Device and branch states, each with a colour and a word" },
    href: "/features/device-health",
    capabilities: [
      {
        id: "device-status",
        evidence: "RL-01",
        name: "Device status",
        does: "Every device shows Online, Offline, Sign-in rejected, Error or Not checked, with a message. Status is checked about once a minute, and shown as a coloured dot and a word.",
        matters: "A camera that stopped answering is listed under Needs attention on the overview.",
        condition:
          "Faults are shown, not sent: UNOview does not send an offline notification. Status is per recorder, so one recorder going offline marks all its channels.",
        href: "/features/device-health",
      },
      {
        id: "branch-connection",
        evidence: "RL-03",
        name: "Branch connection status",
        does: "Administrators see whether each branch machine is online and when it was last seen.",
        matters: "It separates “the cameras are down” from “the branch has lost its link”.",
        condition: "Cameras at a branch whose machine is offline show as offline at the next check.",
        href: "/features/device-health",
      },
      {
        id: "auto-recovery",
        evidence: "RL-06",
        name: "Recovery without a visit",
        does: "Branch connections and streams reconnect on their own after an interruption, and a device returns to Online when it answers again.",
        matters: "A short outage does not leave someone with a restart to perform.",
        condition: "Events that occur while a branch is disconnected are not filled in afterwards.",
        href: "/features/device-health",
      },
      {
        id: "recorder-fault-alerts",
        evidence: "AL-10",
        name: "Recorder fault alerts",
        does: "Camera tampering, video loss and recorder storage problems raise alerts, with a picture where the recorder can supply one.",
        matters: "The first sign of a dead camera or a full disk is an alert, not a gap in Tuesday’s footage.",
        condition:
          "Available for some recorder families, and only for events switched on in the recorder. Storage faults go to administrators.",
        href: "/features/device-health",
      },
      {
        id: "clock-check",
        evidence: "CN-11",
        name: "Device clock check",
        does: "UNOview warns when a device’s clock is five minutes or more out.",
        matters: "Footage is searched by the device’s own time, so a wrong clock means looking at the wrong minute.",
        href: "/features/device-health",
      },
    ],
  },

  {
    id: "access",
    title: "Access and accountability",
    intro: "Who can watch what, and what is on record afterwards. These controls govern video. They do not govern doors.",
    visual: { kind: "diagram", id: "access-map", caption: "Roles and camera permissions" },
    href: "/features/access-control",
    capabilities: [
      {
        id: "three-roles",
        evidence: "AC-01",
        name: "Three roles",
        does: "Administrators set everything up. Operators watch every camera, live and recorded, and handle alerts. Viewers see only the cameras they are given.",
        matters: "The control room, the security head and a store manager each get the right amount of access.",
        condition: "The roles are fixed. Operators cannot be limited to some cameras, so give those people the viewer role.",
        href: "/features/access-control",
      },
      {
        id: "per-camera-access",
        evidence: "MS-07",
        name: "Per-camera permissions",
        does: "For each viewer, choose which cameras they may watch live, review in playback and move. Their alerts and phone notifications follow the same list.",
        matters: "A regional manager sees their stores and nothing else.",
        condition:
          "Permissions are set camera by camera. No setting grants a whole branch at once, and a new camera stays hidden from a viewer until it is granted.",
        href: "/features/access-control",
      },
      {
        id: "individual-sessions",
        evidence: "AC-03",
        name: "Individual sign-in",
        does: "Everyone signs in with their own username and password. Disabling a user, changing a role or resetting a password ends their sessions.",
        matters: "When someone leaves the business, their access can end the same day.",
        href: "/features/access-control",
      },
      {
        id: "admin-log",
        evidence: "AC-04",
        name: "Activity log for sign-ins and changes",
        does: "UNOview records sign-ins and failed sign-ins, new users and permission changes, device and rule changes, and who acknowledged or resolved an alert.",
        matters: "When a rule changed or a camera was removed, there is a record of who did it.",
        condition:
          "Watching live or recorded video is not logged. Today an administrator reads the log through the system’s interface, not on a page of the web app.",
        href: "/features/access-control",
      },
      {
        id: "short-lived-links",
        evidence: "AC-05",
        name: "Short-lived picture links",
        does: "The picture in a notification opens through a link signed for that one alert, which expires after ten minutes. Live video sessions are tied to the person who opened them.",
        matters: "A forwarded notification does not become a permanent link to a camera picture.",
        condition: "There are no shareable video links for people outside your team.",
        href: "/features/access-control",
      },
    ],
  },

  {
    id: "deployment",
    title: "Deployment and data handling",
    intro: "What runs where, what travels, and what happens when the link goes down.",
    href: "/security",
    capabilities: [
      {
        id: "on-demand-streaming",
        evidence: "DP-05",
        name: "Streams only while watched",
        does: "A camera is pulled only while someone is watching. One connection to the camera is shared by every viewer, and wall views use the lighter stream.",
        matters: "Idle cameras add no video traffic, and a busy wall does not multiply the load on a camera.",
        condition:
          "Analysis, where used, reads cameras continuously on the branch’s own network. What a branch uplink carries depends on camera settings, so we size it with you. We publish no bandwidth figures.",
        href: "/security",
      },
      {
        id: "what-travels",
        evidence: "DP-02",
        name: "Only what is needed leaves the branch",
        does: "Status, events and one picture per alert travel to headquarters. Live video travels only while someone is watching it.",
        matters: "A branch connection is not carrying every camera all day.",
        condition:
          "Applies to branches with a branch machine. A site whose cameras the central server reaches directly streams through the central video gateway.",
        href: "/platform/how-it-works",
      },
      {
        id: "outage-behaviour",
        evidence: "DP-06",
        name: "What happens in an outage",
        does: "If a branch loses its internet link, its recorders keep recording. Headquarters loses live view, playback and new alerts for that branch until the link returns, and the branch machine reconnects by itself.",
        matters: "Recording does not depend on the link, so nothing is lost from the recorder.",
        condition:
          "Events during the outage are not filled in afterwards. UNOview does not provide on-site viewing while the link is down.",
        href: "/security",
      },
      {
        id: "credential-storage",
        evidence: "DP-07",
        name: "Stored credentials are encrypted",
        does: "Camera and recorder passwords are stored encrypted, are never sent to browsers, and are hidden in logs. User passwords are stored as one-way hashes.",
        matters: "A person with a browser session cannot read a camera password out of the application.",
        condition:
          "Credentials are held centrally and passed to the branch machine when it needs to contact a device. Encryption of the database and disks belongs to how the central application is hosted.",
        href: "/security",
      },
      {
        id: "alert-retention",
        evidence: "DP-08",
        name: "Alert picture retention",
        does: "Alert pictures and event details are kept for 30 days by default. An administrator sets a different period.",
        matters: "You decide how long a picture of a person at a gate is kept.",
        condition: "Alert pictures are the only footage UNOview stores. When the period ends, the alert and its picture are deleted.",
        href: "/security",
      },
    ],
  },
];

export const capabilities: Capability[] = featureGroups.flatMap((g) => g.capabilities);

export function getCapability(id: string): Capability {
  const found = capabilities.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown capability: ${id}`);
  return found;
}
