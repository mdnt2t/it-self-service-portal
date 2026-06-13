import type { LucideIcon } from "lucide-react"
import {
  Wifi,
  ShieldCheck,
  Video,
  Laptop,
  MessageSquare,
  MonitorPlay,
  HardDrive,
  Mail,
} from "lucide-react"

export type Step = {
  title: string
  detail: string
}

export type Symptom = {
  id: string
  title: string
  summary: string
  steps: Step[]
  /** Where to point the user if all steps fail. */
  escalationHint: string
}

export type Category = {
  id: string
  name: string
  tagline: string
  icon: LucideIcon
  symptoms: Symptom[]
}

export const categories: Category[] = [
  {
    id: "vpn-network",
    name: "VPN & Network",
    tagline: "Connection drops, no internet, or VPN won't link up.",
    icon: Wifi,
    symptoms: [
      {
        id: "vpn-wont-connect",
        title: "VPN won't connect (Cisco Secure Client)",
        summary: "Cisco Secure Client fails to establish a connection.",
        escalationHint:
          "Include your office location and whether you're on home Wi-Fi, a hotspot, or a public network.",
        steps: [
          {
            title: "Confirm you have working internet first",
            detail:
              "Open a website like vercel.com in your browser without the VPN. If pages don't load, the issue is your Wi-Fi, not the VPN. Reconnect to a known network and try again.",
          },
          {
            title: "Quit and relaunch Cisco Secure Client",
            detail:
              "Right-click the Cisco Secure Client icon in the menu bar and choose Quit. Reopen it from Applications, then click Connect. A fresh launch clears most stuck sessions.",
          },
          {
            title: "Check you're not stuck on a captive portal",
            detail:
              "Hotel, cafe, and airport networks often require you to accept terms on a sign-in page before traffic flows. Open your browser, complete that page, then retry the VPN.",
          },
          {
            title: "Restart your Mac",
            detail:
              "A restart clears network adapters and background processes that can block the VPN tunnel. After it reboots, reconnect to Wi-Fi and launch Cisco Secure Client again.",
          },
        ],
      },
      {
        id: "wifi-keeps-dropping",
        title: "Wi-Fi keeps dropping",
        summary: "Your connection disconnects or slows intermittently.",
        escalationHint:
          "Note how often it drops and whether it happens on other networks too.",
        steps: [
          {
            title: "Toggle Wi-Fi off and back on",
            detail:
              "Click the Wi-Fi icon in the menu bar, turn it off, wait five seconds, and turn it back on. This forces your Mac to re-establish a clean connection to the access point.",
          },
          {
            title: "Forget and rejoin the network",
            detail:
              "Open System Settings → Wi-Fi → Details for your network, choose Forget This Network, then reconnect by selecting it again. This clears a stale or conflicting profile.",
          },
          {
            title: "Move closer to the access point",
            detail:
              "Thick walls and distance weaken the signal. If you're far from the router or a known dead zone, relocate and check whether the connection stabilizes.",
          },
        ],
      },
    ],
  },
  {
    id: "okta-signin",
    name: "Okta / MFA / Sign-in",
    tagline: "MFA prompts, sign-in loops, and account access.",
    icon: ShieldCheck,
    symptoms: [
      {
        id: "mfa-not-arriving",
        title: "MFA prompt won't arrive",
        summary: "You don't receive the Okta Verify push notification.",
        escalationHint:
          "Mention your device type and whether you recently changed phones.",
        steps: [
          {
            title: "Check your phone's signal or Wi-Fi",
            detail:
              "Push notifications need an active data connection. If you're on weak cellular or disconnected Wi-Fi, the prompt can't reach Okta Verify. Reconnect and try signing in again.",
          },
          {
            title: "Open Okta Verify and refresh",
            detail:
              "Launch the Okta Verify app directly and pull down to refresh. Sometimes the push is waiting there even when the banner didn't appear on your lock screen.",
          },
          {
            title: "Check Do Not Disturb / Focus mode",
            detail:
              "If a Focus mode is on, notifications may be silenced. Swipe into Control Center, turn off any Focus, then trigger the sign-in prompt again.",
          },
          {
            title: "Use the 6-digit code instead of push",
            detail:
              "On the sign-in screen, choose 'Enter a code' and open Okta Verify to read the rotating 6-digit code. Type it in to finish signing in without relying on push.",
          },
        ],
      },
      {
        id: "signin-loop",
        title: "Stuck in a sign-in loop",
        summary: "The login page keeps reloading without letting you in.",
        escalationHint:
          "Tell IT which app you were signing into and the browser you used.",
        steps: [
          {
            title: "Close every tab for the app",
            detail:
              "Multiple open sessions can fight each other and re-trigger login. Close all tabs for the app, then open a single fresh tab and sign in once.",
          },
          {
            title: "Clear the site's cookies",
            detail:
              "In Safari, go to Settings → Privacy → Manage Website Data, search for the app's domain, and remove it. In Chrome, use the lock icon → Cookies. Then reload and sign in.",
          },
          {
            title: "Try a private / incognito window",
            detail:
              "A private window ignores cached sessions and extensions. If sign-in works there, the loop was caused by old cookies and clearing them resolves it.",
          },
        ],
      },
      {
        id: "locked-out",
        title: "Locked out of my account",
        summary: "Too many attempts locked your Okta account.",
        escalationHint:
          "Okta self-service unlock is the fastest path — IT can verify your identity if that fails.",
        steps: [
          {
            title: "Wait a few minutes",
            detail:
              "Most lockouts are temporary and clear automatically after a short cooldown. Step away briefly, then try signing in again before anything else.",
          },
          {
            title: "Use Okta self-service unlock",
            detail:
              "On the Okta sign-in page, click 'Unlock account?' and follow the verification with Okta Verify or email. This securely unlocks you without waiting on a ticket.",
          },
        ],
      },
      {
        id: "new-phone-reenroll",
        title: "New phone — need to re-enroll MFA",
        summary: "You replaced your device and Okta Verify is gone.",
        escalationHint:
          "IT can issue a one-time reset link after verifying your identity.",
        steps: [
          {
            title: "Install Okta Verify on the new phone",
            detail:
              "Download Okta Verify from the App Store or Play Store first, so it's ready to scan an enrollment QR code in the next step.",
          },
          {
            title: "Add your account from a trusted device",
            detail:
              "If you still have a laptop with an active session, go to your Okta dashboard → Settings → Extra Verification and add Okta Verify on the new phone by scanning the QR code.",
          },
        ],
      },
    ],
  },
  {
    id: "zoom",
    name: "Zoom & Conferencing",
    tagline: "Audio, video, and joining meeting problems.",
    icon: Video,
    symptoms: [
      {
        id: "zoom-no-audio",
        title: "Zoom has no audio",
        summary: "You can't hear others or they can't hear you.",
        escalationHint:
          "Note whether it's mic, speaker, or both, and which headset you use.",
        steps: [
          {
            title: "Confirm the correct mic and speaker in Zoom",
            detail:
              "In the meeting, click the caret next to the Mute button. Make sure the right microphone and speaker are selected — not a disconnected headset or HDMI display.",
          },
          {
            title: "Check macOS output and volume",
            detail:
              "Open Control Center → Sound and confirm output points to your intended speaker or headset, with volume up. AirPods sometimes route audio away from the meeting.",
          },
          {
            title: "Check you aren't muted",
            detail:
              "Look at the bottom-left Mute button — if it shows 'Unmute' with a red slash, click it. Also check any physical mute switch on your headset.",
          },
          {
            title: "Leave and rejoin computer audio",
            detail:
              "Click the caret next to Mute → 'Leave Computer Audio', then 'Join Computer Audio' again. This re-initializes the audio device binding for the call.",
          },
          {
            title: "Quit and restart Zoom",
            detail:
              "Fully quit Zoom (right-click the Dock icon → Quit), reopen it, and rejoin the meeting. A clean restart resolves most lingering device conflicts.",
          },
        ],
      },
      {
        id: "zoom-no-video",
        title: "Camera not working in Zoom",
        summary: "Your video shows black or 'camera blocked'.",
        escalationHint:
          "Mention whether other apps can see the camera (e.g. Photo Booth).",
        steps: [
          {
            title: "Select the right camera in Zoom",
            detail:
              "Click the caret next to Start Video and pick your built-in or external camera. The wrong source can show a black frame even though the camera works.",
          },
          {
            title: "Grant Zoom camera permission",
            detail:
              "Open System Settings → Privacy & Security → Camera and make sure Zoom is toggled on. If you just enabled it, quit and reopen Zoom for the change to apply.",
          },
          {
            title: "Close other apps using the camera",
            detail:
              "Only one app can use the camera at a time. Quit Photo Booth, FaceTime, or another video app, then start your video in Zoom again.",
          },
        ],
      },
    ],
  },
  {
    id: "macos",
    name: "macOS",
    tagline: "Frozen apps, updates, and system slowdowns.",
    icon: Laptop,
    symptoms: [
      {
        id: "app-frozen",
        title: "An app is frozen",
        summary: "An application stopped responding (spinning beachball).",
        escalationHint:
          "Note the exact app name and what you were doing when it froze.",
        steps: [
          {
            title: "Force quit the app",
            detail:
              "Press Option + Command + Esc to open Force Quit, select the unresponsive app, and click Force Quit. This safely closes it without restarting your Mac.",
          },
          {
            title: "Relaunch the app",
            detail:
              "Reopen the app from Applications or the Dock. Most apps recover cleanly and reload your recent work after a force quit.",
          },
          {
            title: "Check for app updates",
            detail:
              "Open the App Store → Updates, or the app's own 'Check for Updates' menu. A known bug in an older version is a common cause of repeated freezes.",
          },
          {
            title: "Restart your Mac",
            detail:
              "If the app keeps freezing, restart from the Apple menu → Restart. This clears memory pressure and background processes that can lock up apps.",
          },
        ],
      },
      {
        id: "mac-slow",
        title: "My Mac is running slow",
        summary: "Everything feels sluggish or laggy.",
        escalationHint:
          "Mention how long it's been slow and whether it follows a specific app.",
        steps: [
          {
            title: "Check Activity Monitor for heavy apps",
            detail:
              "Open Activity Monitor (Spotlight → 'Activity Monitor'), sort by CPU and Memory, and quit any app pinning resources that you don't actively need.",
          },
          {
            title: "Close unused browser tabs",
            detail:
              "Dozens of open tabs consume significant memory. Close tabs you no longer need and restart the browser to reclaim resources.",
          },
          {
            title: "Restart your Mac",
            detail:
              "If it's been running for days, a restart clears memory and resets background services — often the quickest fix for general slowness.",
          },
        ],
      },
    ],
  },
  {
    id: "slack",
    name: "Slack",
    tagline: "Messages, notifications, and connection issues.",
    icon: MessageSquare,
    symptoms: [
      {
        id: "slack-not-connecting",
        title: "Slack won't connect",
        summary: "Slack shows 'Trouble connecting' or won't load.",
        escalationHint:
          "Mention whether the web version at slack.com also fails.",
        steps: [
          {
            title: "Check your internet connection",
            detail:
              "Open any website to confirm you're online. If you're on VPN, make sure it's connected, since some setups route Slack traffic through it.",
          },
          {
            title: "Reload Slack",
            detail:
              "Press Command + R inside Slack to reload the workspace. This re-establishes the connection without a full restart.",
          },
          {
            title: "Quit and reopen Slack",
            detail:
              "Right-click the Dock icon → Quit, then reopen Slack. A fresh launch clears a stuck connection state.",
          },
        ],
      },
      {
        id: "slack-no-notifications",
        title: "Not getting Slack notifications",
        summary: "You're missing message alerts.",
        escalationHint:
          "Note whether it affects all channels or only some.",
        steps: [
          {
            title: "Check your Slack notification preferences",
            detail:
              "Open Slack → Preferences → Notifications and confirm they aren't set to 'Nothing' and that no schedule is pausing them.",
          },
          {
            title: "Turn off pause / Do Not Disturb",
            detail:
              "Click your avatar in Slack and make sure 'Pause notifications' is off. Also check macOS Focus mode isn't silencing Slack.",
          },
          {
            title: "Allow Slack notifications in macOS",
            detail:
              "Open System Settings → Notifications → Slack and ensure 'Allow Notifications' is on with your preferred alert style.",
          },
        ],
      },
    ],
  },
  {
    id: "meeting-rooms",
    name: "Meeting Rooms / AV",
    tagline: "Displays, room controllers, and conference AV.",
    icon: MonitorPlay,
    symptoms: [
      {
        id: "room-display-blank",
        title: "Meeting room display is blank",
        summary: "The room screen shows nothing or 'No signal'.",
        escalationHint:
          "Include the room name and the exact message on screen so AV can respond fast.",
        steps: [
          {
            title: "Check the cable and selected source",
            detail:
              "Make sure the HDMI/USB-C cable is firmly seated in both your laptop and the table port. On the display or controller, confirm the correct input source is selected.",
          },
          {
            title: "Wake the room controller",
            detail:
              "Tap the touch panel on the table to wake it. If the room is asleep, the display stays blank until the controller is active. Then select 'Present' or your meeting.",
          },
          {
            title: "Reseat your laptop connection",
            detail:
              "Unplug the cable from your laptop, wait a few seconds, and plug it back in. This re-triggers display detection if the handshake failed.",
          },
        ],
      },
    ],
  },
  {
    id: "laptop-hardware",
    name: "Laptop & Hardware",
    tagline: "Battery, charging, peripherals, and devices.",
    icon: HardDrive,
    symptoms: [
      {
        id: "wont-charge",
        title: "Laptop won't charge",
        summary: "Battery isn't charging when plugged in.",
        escalationHint:
          "Note whether the charger light comes on and which port you used.",
        steps: [
          {
            title: "Try a different port and outlet",
            detail:
              "Move the charger to another USB-C port on your Mac and a known-working wall outlet. A single faulty port or outlet is a common cause.",
          },
          {
            title: "Inspect the cable and adapter",
            detail:
              "Check the cable for fraying and make sure the adapter feels firmly connected. A loose or damaged cable often charges intermittently or not at all.",
          },
          {
            title: "Restart your Mac",
            detail:
              "A restart can reset charging management. Plug in, restart from the Apple menu, and watch for the charging indicator in the menu bar.",
          },
        ],
      },
      {
        id: "external-monitor",
        title: "External monitor not detected",
        summary: "A connected display shows nothing.",
        escalationHint:
          "Mention the monitor model and the adapter or dock you're using.",
        steps: [
          {
            title: "Check the cable and input source",
            detail:
              "Confirm the cable is seated at both ends and the monitor is set to the matching input (HDMI, USB-C, DisplayPort) using its physical buttons.",
          },
          {
            title: "Detect displays in macOS",
            detail:
              "Open System Settings → Displays and hold Option to reveal 'Detect Displays', then click it. This forces macOS to re-scan for the monitor.",
          },
          {
            title: "Reconnect and restart",
            detail:
              "Unplug the monitor, restart your Mac, then reconnect it once you're back at the desktop. This clears a failed display handshake.",
          },
        ],
      },
    ],
  },
  {
    id: "email-calendar",
    name: "Email & Calendar",
    tagline: "Sending, syncing, and calendar invites.",
    icon: Mail,
    symptoms: [
      {
        id: "email-not-syncing",
        title: "Email not syncing",
        summary: "New mail isn't arriving or sending is stuck.",
        escalationHint:
          "Note your mail client (Apple Mail, Outlook, web) and any error shown.",
        steps: [
          {
            title: "Check your internet connection",
            detail:
              "Confirm you're online by loading any website. Mail can't sync without a connection, and VPN hiccups can interrupt it too.",
          },
          {
            title: "Manually refresh the mailbox",
            detail:
              "In your mail app, trigger a manual send/receive (in Apple Mail, the envelope refresh icon). This kicks off a sync if it was idle.",
          },
          {
            title: "Quit and reopen your mail app",
            detail:
              "Fully quit the app and reopen it. A restart re-authenticates your mailbox and clears a stalled sync state.",
          },
        ],
      },
      {
        id: "calendar-invite-missing",
        title: "Calendar invite not showing",
        summary: "A meeting you accepted isn't on your calendar.",
        escalationHint:
          "Include the meeting title, organizer, and date.",
        steps: [
          {
            title: "Refresh and check the right calendar",
            detail:
              "Make sure you're viewing your work calendar (not a personal one) and refresh. Invites sometimes land on a calendar that's toggled off in the sidebar.",
          },
          {
            title: "Look in your email for the invite",
            detail:
              "Search your inbox for the meeting title. If the invite is there but not on the calendar, open it and click Accept again to re-add it.",
          },
        ],
      },
    ],
  },
]

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}

export function getSymptom(
  categoryId: string,
  symptomId: string,
): { category: Category; symptom: Symptom } | undefined {
  const category = getCategory(categoryId)
  if (!category) return undefined
  const symptom = category.symptoms.find((s) => s.id === symptomId)
  if (!symptom) return undefined
  return { category, symptom }
}
