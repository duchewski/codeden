import type { TranslationData } from "../locale";

/** English source strings. Every new key must be added here first. */
export const en: TranslationData = {
  // Settings section titles
  "settings.section.appearance": "Appearance",
  "settings.section.followups": "Follow-up prompts",
  "settings.section.agent_sessions": "Agent sessions",
  "settings.section.background_work": "Background work",
  "settings.section.worktrees": "Worktrees",
  "settings.section.providers": "Installed providers",
  "settings.section.defaults_per_role": "Defaults per role",
  "settings.section.autonomy": "Default permissions",
  "settings.section.utility_model": "Utility model",
  "settings.section.language": "Language",
  "settings.section.updates": "Updates",

  // Theme options
  "theme.dark": "Dark",
  "theme.light": "Light",
  "theme.system": "System",
  "theme.help": "Dark is the default; light mirrors it.",

  // General settings
  "followups.show_help": "Suggested next prompts appear as chips when a turn completes.",
  "agent_sessions.help": "What CodeDen does by itself to keep agent sessions going.",
  "worktrees.help":
    "Archiving a session removes its worktree unless it has uncommitted changes. Branches and checkpoints are kept, and a cleaned-up worktree is recreated when you message the session again.",
  "updates.help": "How CodeDen checks for and installs new versions.",
  "language.help": "Choose your preferred UI language.",
  "language.title": "Language",
  "language.label": "UI Language",
  "language.help_text": "Choose your preferred interface language.",
  "general.theme": "Theme",
  "general.show_followups": "Show follow-up chips",
  "general.send_on_click": "Send on click",
  "general.send_on_click_help": "Off: a click fills the composer so you can edit first.",
  "general.pr_feedback": "Pass on pull request feedback",
  "general.retry_failures": "Retry after passing failures",
  "general.automations": "Automations",
  "general.automations_help": "Master switch. Each automation is still off until you enable it.",
  "general.kill_switch": "Global factory kill switch",
  "general.kill_switch_on": "On: no project's factory loop runs.",
  "general.kill_switch_off": "Stops every project's factory loop and all factory sessions at once.",
  "general.clean_worktrees": "Clean up inactive worktrees",
  "general.clean_worktrees_help":
    "Skips sessions with an open pull request and worktrees with uncommitted changes.",
  "general.inactive_for": "Inactive for",
  "general.inactive_help": "Days without activity before cleanup.",
  "general.days": "days",

  // Providers
  "providers.roles.orchestrator.label": "Orchestrator",
  "providers.roles.orchestrator.help": "Your front door across projects.",
  "providers.roles.pm.label": "Project managers",
  "providers.roles.pm.help": "Triage, planning and follow-up per project.",
  "providers.roles.agent.label": "Agent sessions",
  "providers.roles.agent.help": "Default for new coding sessions.",
  "providers.installed.title": "Installed providers",
  "providers.installed.description": "Detected on this machine and reused with their own logins.",
  "providers.installed.summary": "{models} models · {capabilities} capabilities",
  "providers.installed.ready": "Ready",
  "providers.defaults.title": "Defaults per role",
  "providers.defaults.description":
    "Each role can run on any provider. Changing the provider of the orchestrator or of project managers starts a fresh conversation for them on their next message.",
  "providers.defaults.auto_placeholder": "Auto",
  "providers.defaults.auto_footer": "Auto: the first ready provider and its default model",
  "providers.auto_switch.label": "Switch provider automatically when a limit is hit",
  "providers.auto_switch.help":
    "When the orchestrator's or a project manager's provider reaches its usage limit, CodeDen moves them to another ready provider, sends your message again and says so in their chat and the inbox. They move back once the limit has reset. Off: the turn fails and waits for you.",

  // Autonomy
  "autonomy.default_permissions.title": "Default permissions",
  "autonomy.default_permissions.description":
    "From Read-only to Full, mapped onto each provider's native enforcement. Override per project, per session and per automation.",
  "autonomy.default_permissions.recommended": "recommended",
  "autonomy.risky_actions.label": "Risky actions",
  "autonomy.risky_actions.help":
    "Writes outside the worktree, force pushes, deleting branches, global installs, unlisted network hosts and secrets access always go to your inbox in Auto.",
  "autonomy.risky_actions.always_ask": "Always ask",

  // Utility model
  "utility.section.title": "Utility model",
  "utility.section.description":
    "One small, cheap model for side jobs. Runs through an installed provider, no extra API key. It also writes read-aloud TL;DRs, chosen in Voice.",
  "utility.model.label": "Model",
  "utility.model.auto_placeholder": "Auto (smallest available)",
  "utility.model.auto_footer": "Auto: the smallest available model",
  "utility.jobs.followups.label": "Follow-up suggestions",
  "utility.jobs.followups.help": "When the agent didn't suggest any itself.",
  "utility.jobs.sessionTitles.label": "Session titles",
  "utility.jobs.sessionTitles.help": "Short titles from the first message.",
  "utility.jobs.noticeSummaries.label": "Notice summaries",
  "utility.jobs.noticeSummaries.help": "One-line summaries in PM wake-ups.",
  "utility.jobs.handoffSummaries.label": "Handoff summaries",
  "utility.jobs.handoffSummaries.help":
    "What a session did, in the brief of a handoff. Off: its last reply.",

  // GitHub
  "github.section.title": "GitHub",
  "github.section.description":
    "Issues, pull requests, checks and evidence use the token from the GitHub CLI (`gh auth token`), read at runtime and never stored.",
  "github.connection.label": "Connection",
  "github.connection.signed_in": "Signed in{login} via {source}.",
  "github.connection.source.keychain": "the OS keychain",
  "github.connection.source.cli": "the GitHub CLI",
  "github.connection.checking": "Checking…",
  "github.connection.connected": "Connected",
  "github.connection.not_connected": "Not connected",
  "github.connection.recheck": "Re-check",
  "github.projects.no_remote": "No GitHub remote",
  "github.projects.issue_pr_flow": "Issue and PR flow",
  "github.projects.local_only": "Local only",

  // Voice
  "voice.test.sample_sentence": "The checkout flake is fixed and verified with fifty green runs.",
  "voice.test.error": "Couldn't play the voice",
  "voice.dictation.title": "Dictation",
  "voice.dictation.description":
    "Speech to text in the composer. Toggle with {shortcut}, or hold a push-to-talk shortcut.",
  "voice.dictation.engine.label": "Engine",
  "voice.dictation.engine.browser_available": "The browser engine works in Chrome and Edge.",
  "voice.dictation.engine.browser_unavailable": "Speech recognition isn't available here.",
  "voice.dictation.engine.use_local": "Use Local (Whisper)",
  "voice.dictation.engine.browser_unavailable_tail":
    ", which runs on this machine, or a cloud engine.",
  "voice.dictation.engine.local_help":
    "Runs Whisper on this machine through the CodeDen server; audio never leaves it.",
  "voice.dictation.engine.cloud_help":
    "Transcribes each phrase through the CodeDen server as you pause, so text appears while you speak.",
  "voice.dictation.engine.add_key": "Add the {provider} key below to use this engine.",
  "voice.dictation.engine.option.browser": "Browser",
  "voice.dictation.engine.option.browser_unavailable": "Browser (unavailable)",
  "voice.dictation.engine.option.local": "Local (Whisper)",
  "voice.dictation.engine.option.elevenlabs": "ElevenLabs",
  "voice.dictation.engine.option.openai": "OpenAI",
  "voice.dictation.language.label": "Language",
  "voice.dictation.language.browser_help": "Leave on auto to follow the browser language.",
  "voice.dictation.language.help":
    "Auto detects the spoken language. English-only Whisper models always use English.",
  "voice.dictation.language.auto": "Auto",
  "voice.dictation.push_to_talk.label": "Push-to-talk",
  "voice.dictation.push_to_talk.help":
    "Hold to dictate, release to stop. Click, then press a key with {mod} or {alt} (or an F key).",
  "voice.dictation.openai_key.label": "OpenAI API key",
  "voice.dictation.openai_key.help": "Shared with OpenAI Images. Stored in the OS keychain.",
  "voice.dictation.openai_key.field_label": "OpenAI key",
  "voice.read_aloud.title": "Read aloud",
  "voice.read_aloud.description":
    "Speaks an agent's final message when any session finishes a turn, with code and markdown stripped.",
  "voice.read_aloud.enabled.label": "Read final messages aloud",
  "voice.read_aloud.enabled.help":
    "Messages play one after another; switching this off stops the current one. Mute single sessions from their Details tab.",
  "voice.read_aloud.content.label": "What to read",
  "voice.read_aloud.content.summary_help":
    "A one or two sentence TL;DR from the utility model: what was done and whether it needs you.",
  "voice.read_aloud.content.full_help":
    "The whole final message, up to {max} characters (about five minutes).",
  "voice.read_aloud.content.option.summary": "TL;DR",
  "voice.read_aloud.content.option.full": "Full message",
  "voice.read_aloud.announce.label": "Say who's speaking",
  "voice.read_aloud.announce.help":
    "Starts each message with who it's from, such as the project manager or a session's title.",
  "voice.read_aloud.engine.label": "Engine",
  "voice.read_aloud.engine.option.browser": "Browser (free)",
  "voice.read_aloud.engine.option.elevenlabs": "ElevenLabs",
  "voice.read_aloud.voice.label": "Voice",
  "voice.read_aloud.voice.add_key": "Add your ElevenLabs key below to load its voices.",
  "voice.read_aloud.voice.default_cloud": "Default voice",
  "voice.read_aloud.voice.default_system": "System default",
  "voice.read_aloud.voice.test": "Test",
  "voice.read_aloud.only_unfocused.label": "Only when the tab isn't focused",
  "voice.read_aloud.elevenlabs_key.label": "ElevenLabs API key",
  "voice.read_aloud.elevenlabs_key.help":
    "Optional, for ElevenLabs voices and dictation. Stored in the OS keychain.",
  "voice.read_aloud.elevenlabs_key.field_label": "ElevenLabs key",

  // Image generation
  "images.section.title": "Image generation",
  "images.section.description":
    "Every agent gets one generate_image tool, routed to the engine you pick here.",
  "images.engines.active": "active",
  "images.engines.ready": "Ready",
  "images.engines.unavailable": "Unavailable",
  "images.engines.checking": "Checking engines…",
  "images.engine.label": "Engine",
  "images.engine.agents_use": "Agents use {engine}.",
  "images.engine.no_engine": "No engine is available, so the tool is hidden from agents.",
  "images.engine.auto_help":
    "Auto uses Codex when it's signed in. None hides the tool from agents.",
  "images.engine.global_select_label": "Global image engine",
  "images.default_size.label": "Default size",
  "images.default_size.option.square": "Square",
  "images.default_size.option.landscape": "Landscape",
  "images.default_size.option.portrait": "Portrait",
  "images.quality.label": "Quality",
  "images.quality.option.auto": "Auto",
  "images.quality.option.low": "Low",
  "images.quality.option.medium": "Medium",
  "images.quality.option.high": "High",
  "images.daily_cap.label": "Daily cap",
  "images.daily_cap.help": "Maximum images per day across all agents. 0 turns generation off.",
  "images.daily_cap.help_with_usage": "{total} generated today · 0 turns generation off.",
  "images.daily_cap.aria_label": "Daily image cap",
  "images.gemini_key.label": "Gemini API key",
  "images.gemini_key.help": "For Gemini image models. Stored in the OS keychain.",
  "images.gemini_key.field_label": "Gemini key",
  "images.openai_key.label": "OpenAI API key",
  "images.openai_key.help": "For OpenAI Images (also used for OpenAI dictation).",
  "images.openai_key.field_label": "OpenAI key",
  "images.test.label": "Test the active engine",
  "images.test.help": "Generates one small image. It counts toward today's cap.",
  "images.override.title": "Per-project override",
  "images.override.description":
    "A project can use its own engine and cap; unset fields follow the global settings.",
  "images.override.project.label": "Project",
  "images.override.project.choose": "Choose a project",
  "images.override.engine.label": "Engine for this project",
  "images.override.engine.select_label": "Project image engine",
  "images.override.daily_cap.label": "Project daily cap",
  "images.override.daily_cap.help": "Effective cap: {cap} · {used} today",
  "images.override.daily_cap.placeholder": "global",
  "images.override.remove.label": "Remove the override",
  "images.override.remove.button": "Use global settings",

  // Notifications
  "notifications.section.title": "Notifications",
  "notifications.section.description": "How CodeDen tells you something is waiting.",
  "notifications.toasts.label": "Toasts",
  "notifications.toasts.help":
    "In-app toasts for new inbox items in the categories below. Several at once become one toast.",
  "notifications.categories.label": "Notify me about",
  "notifications.categories.help":
    "For toasts and desktop notifications. Approvals and questions always notify; everything still lands in the inbox.",
  "notifications.categories.needs_you.label": "Needs you",
  "notifications.categories.needs_you.help":
    "PRs only a person can merge, factory decisions it flagged for you, conflicts, budget alerts.",
  "notifications.categories.failure.label": "Failures",
  "notifications.categories.failure.help":
    "Your sessions' failed runs, a paused factory loop, a regression, a worktree that couldn't be removed.",
  "notifications.categories.factory.label": "Factory activity",
  "notifications.categories.factory.help":
    "What the factory handles itself: its decisions, the PRs it reviews and merges, its sessions' failures, the daily digest.",
  "notifications.categories.automation.label": "Automations",
  "notifications.categories.automation.help": "Automation results and triage decisions.",
  "notifications.sound.label": "Sound when an agent needs you",
  "notifications.sound.help":
    "A short chime when an approval or a question arrives, even in the background.",
  "notifications.sound.test": "Test",
  "notifications.browser.label_system": "System notifications",
  "notifications.browser.label_browser": "Browser notifications",
  "notifications.browser.blocked": "Blocked in your browser settings.",
  "notifications.browser.help_system": "Shown when the CodeDen window isn't focused.",
  "notifications.browser.help_browser": "Shown when the CodeDen tab isn't focused.",
  "notifications.browser.allow": "Allow",
  "notifications.test.label": "Send a test notification",
  "notifications.test.toast_title": "Approval needed",
  "notifications.test.toast_description": "Force push to codeden/fix-checkout-flake",
  "notifications.test.button": "Test",

  // Network access
  "network.kind.local": "This computer",
  "network.kind.lan": "Local network",
  "network.kind.vpn": "VPN",
  "network.device.unknown": "Device",
  "network.addresses.copied": "Address copied",
  "network.addresses.copy_title": "Copy address",
  "network.addresses.local_only": "Only works on this computer.",
  "network.addresses.qr_label": "QR code for {url}",
  "network.devices.this_device": "This device",
  "network.devices.unknown_address": "Unknown address",
  "network.devices.reported_by_proxy": " (reported by proxy)",
  "network.devices.seen": "seen ",
  "network.devices.signed_in": " · signed in ",
  "network.devices.sign_out": "Sign out",
  "network.devices.sign_out_all": "Sign out all",
  "network.devices.empty": "No devices signed in.",
  "network.devices.sign_out_error": "Not signed out",
  "network.toggle.on_toast": "Network access is on",
  "network.toggle.off_toast": "Network access is off",
  "network.toggle.error": "Network access not changed",
  "network.section.title": "Network access",
  "network.section.description":
    "Open CodeDen from your phone or tablet on the same Wi-Fi, or from anywhere over your own VPN such as Tailscale. Off by default.",
  "network.unsupported":
    "This CodeDen server doesn't offer network access yet. Update CodeDen to use it.",
  "network.remote_help": "Change this on the computer running CodeDen.",
  "network.allow.label": "Allow network access",
  "network.allow.help_on":
    "Devices on your network can open CodeDen after signing in with the password.",
  "network.allow.help_local": "CodeDen only answers on this computer (127.0.0.1).",
  "network.allow.help_no_password": "Set a password below first.",
  "network.loopback.label": "Listen on this computer only",
  "network.loopback.help":
    "Keep CodeDen on 127.0.0.1 while access is on, so a proxy on this computer (Tailscale Serve) is the only way in.",
  "network.password.label": "Password",
  "network.password.help_set": "Set {when}. Phones and tablets sign in with it once.",
  "network.password.help_unset":
    "Phones and tablets sign in with it once. CodeDen stores only a scrambled copy.",
  "network.addresses.title": "Addresses",
  "network.addresses.help_on":
    "Scan a code with your phone's camera, or type the address into its browser.",
  "network.addresses.help_off": "Where CodeDen will answer once network access is on.",
  "network.addresses.no_network": "This computer isn't on a network right now.",
  "network.addresses.footnote":
    "Away from home, use your own VPN (Tailscale, WireGuard): its address shows up here and needs nothing else. These are plain http addresses, so phones won't allow notifications or the microphone on them. Tip: open CodeDen on your phone and use Add to Home Screen.",
  "network.trusted.title": "Trusted origins",
  "network.trusted.description":
    "HTTPS addresses of a reverse proxy on this computer, such as Tailscale Serve. Phones get notifications and dictation there.",
  "network.trusted.empty": "None. Add one with {command} on this computer.",
  "network.devices.title": "Signed-in devices",
  "network.devices.description":
    "Each device stays signed in for 90 days, or until you sign it out.",

  // Desktop app
  "desktop.section.title": "App",
  "desktop.section.description": "How CodeDen behaves as an app on this computer.",
  "desktop.login.label": "Open at login",
  "desktop.login.help":
    "Start CodeDen in the tray when you log in, so agents and automations are ready.",
  "desktop.login.unavailable": "Not available for this kind of install.",
  "desktop.tray.label": "Keep running in the tray",
  "desktop.tray.help":
    "Closing the window leaves CodeDen in the tray (menu bar on macOS). Quit from its menu.",
  "desktop.keep_awake.label": "Keep the computer awake",
  "desktop.keep_awake.help":
    "Prevent sleep while an agent is running. The display can still turn off.",
  "desktop.native_browser.label": "Native browser",
  "desktop.native_browser.help":
    "Show session browsers as real browser views in the panel: native scrolling, text selection and DevTools. Off uses the streamed view. Applies to browsers opened from now on.",

  // About and settings navigation
  "about.section.title": "About",
  "about.description":
    "A local-first harness for coding agents. Open source under the MIT license. No accounts, no telemetry.",
  "about.mock_mode": "Running against the built-in mock server.",
  "settingsNav.general": "General",
  "settingsNav.providers": "Providers",
  "settingsNav.autonomy": "Autonomy",
  "settingsNav.github": "GitHub",
  "settingsNav.voice": "Voice",
  "settingsNav.images": "Image generation",
  "settingsNav.utility": "Utility model",
  "settingsNav.notifications": "Notifications",
  "settingsNav.network": "Network access",
  "settingsNav.desktop": "App",
  "settingsNav.shortcuts": "Keyboard shortcuts",
  "settingsNav.about": "About",
  "settingsNav.page_title": "Settings",
  "settingsNav.section_picker_aria": "Settings section",
  "settingsNav.agent_configuration": "Agent configuration",
  "settingsNav.first_run_setup": "First-run setup",
};
