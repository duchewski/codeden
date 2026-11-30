import { READ_ALOUD_FULL_MAX_CHARS } from "@codeden/contracts";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useClient } from "@/lib/api";
import { formatCombo, shortcut } from "@/lib/shortcuts";
import { browserSttAvailability, resetBrowserSttAvailability, tts } from "@/lib/voice/engines";
import { speak, speechQueue } from "@/lib/voice/speak";
import { useTranslation } from "@/stores/locale";
import { SecretField, useSecrets } from "./secret-field";
import { LocalWhisperRows } from "./sections-voice-local";
import { Segmented, SettingRow, SettingsSection, useSettings } from "./settings-ui";
import { QuietHoursRow, ShortcutRecorder } from "./voice-controls";

const LANGUAGES = ["auto", "en-US", "en-GB", "en-ZA", "de-DE", "fr-FR", "es-ES", "nl-NL"];

/** Browser voices, refreshed when the browser finishes loading them. */
function useBrowserVoices() {
  const [voices, setVoices] = useState(() => tts.voices());
  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const load = () => setVoices(tts.voices());
    window.speechSynthesis.addEventListener("voiceschanged", load);
    load();
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);
  return voices;
}

export function VoiceSettings() {
  const client = useClient();
  const { settings, update } = useSettings();
  const { t } = useTranslation();
  const v = settings.voice;
  const browserVoices = useBrowserVoices();
  const secrets = useSecrets();
  const has = (key: string) => secrets.data?.keys.some((k) => k.key === key && k.set) ?? false;
  const cloudTts = v.readAloud.engine === "elevenlabs";
  const voices = useQuery({
    queryKey: ["eleven-voices", has("elevenlabs.apiKey")],
    queryFn: () => client.voice.voices(),
    enabled: cloudTts && has("elevenlabs.apiKey"),
    retry: false,
  });
  const voiceOptions = cloudTts
    ? (voices.data?.voices ?? []).map((vo) => ({ id: vo.id, label: vo.name }))
    : browserVoices.map((vo) => ({ id: vo.id, label: `${vo.label} (${vo.lang})` }));
  const testVoice = useMutation({
    // Plays straight away, ahead of (and stopping) any queued read-aloud.
    mutationFn: async () =>
      speechQueue.playNow({
        key: `test-${Date.now()}`,
        play: () =>
          speak(client, settings, t("voice.test.sample_sentence")).catch((e: Error) => {
            toast.error(t("voice.test.error"), { description: e.message });
          }),
      }),
  });
  const dictationKey = v.dictation.engine === "openai" ? "openai.apiKey" : "elevenlabs.apiKey";
  const browserAvailable = browserSttAvailability() === "available";

  return (
    <>
      <SettingsSection
        title={t("voice.dictation.title")}
        description={t("voice.dictation.description", {
          shortcut: formatCombo(shortcut("dictate").combo),
        })}
      >
        <SettingRow
          label={t("voice.dictation.engine.label")}
          help={
            v.dictation.engine === "browser" ? (
              browserAvailable ? (
                t("voice.dictation.engine.browser_available")
              ) : (
                <span data-testid="browser-stt-unavailable">
                  {t("voice.dictation.engine.browser_unavailable")}{" "}
                  <button
                    type="button"
                    className="text-foreground underline underline-offset-2"
                    onClick={() => update({ voice: { dictation: { engine: "local" } } })}
                  >
                    {t("voice.dictation.engine.use_local")}
                  </button>
                  {t("voice.dictation.engine.browser_unavailable_tail")}
                </span>
              )
            ) : v.dictation.engine === "local" ? (
              t("voice.dictation.engine.local_help")
            ) : has(dictationKey) ? (
              t("voice.dictation.engine.cloud_help")
            ) : (
              t("voice.dictation.engine.add_key", {
                provider: v.dictation.engine === "openai" ? "OpenAI" : "ElevenLabs",
              })
            )
          }
        >
          <Segmented
            value={v.dictation.engine}
            onChange={(engine) => {
              // Picking the browser engine again gives a remembered failure another try.
              if (engine === "browser") resetBrowserSttAvailability();
              update({ voice: { dictation: { engine } } });
            }}
            options={[
              {
                value: "browser",
                label:
                  browserAvailable || v.dictation.engine === "browser"
                    ? t("voice.dictation.engine.option.browser")
                    : t("voice.dictation.engine.option.browser_unavailable"),
              },
              { value: "local", label: t("voice.dictation.engine.option.local") },
              { value: "elevenlabs", label: t("voice.dictation.engine.option.elevenlabs") },
              { value: "openai", label: t("voice.dictation.engine.option.openai") },
            ]}
          />
        </SettingRow>
        {v.dictation.engine === "local" && <LocalWhisperRows />}
        <SettingRow
          label={t("voice.dictation.language.label")}
          help={
            v.dictation.engine === "browser"
              ? t("voice.dictation.language.browser_help")
              : t("voice.dictation.language.help")
          }
        >
          <Select
            value={v.dictation.language ?? "auto"}
            onValueChange={(language) =>
              update({ voice: { dictation: { language: language === "auto" ? null : language } } })
            }
          >
            <SelectTrigger
              size="sm"
              className="w-40"
              aria-label={t("settings.voice.dictationLanguageAria")}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((l) => (
                <SelectItem key={l} value={l}>
                  {l === "auto" ? t("voice.dictation.language.auto") : l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>
        <SettingRow
          label={t("voice.dictation.push_to_talk.label")}
          help={t("voice.dictation.push_to_talk.help", {
            mod: formatCombo("mod"),
            alt: formatCombo("alt"),
          })}
        >
          <ShortcutRecorder
            value={v.dictation.pushToTalkShortcut}
            onChange={(pushToTalkShortcut) =>
              update({ voice: { dictation: { pushToTalkShortcut } } })
            }
          />
        </SettingRow>
        {v.dictation.engine === "openai" && (
          <SettingRow
            label={t("voice.dictation.openai_key.label")}
            help={t("voice.dictation.openai_key.help")}
          >
            <SecretField
              secret="openai.apiKey"
              label={t("voice.dictation.openai_key.field_label")}
            />
          </SettingRow>
        )}
      </SettingsSection>

      <SettingsSection
        title={t("voice.read_aloud.title")}
        description={t("voice.read_aloud.description")}
      >
        <SettingRow
          label={t("voice.read_aloud.enabled.label")}
          help={t("voice.read_aloud.enabled.help")}
        >
          <Switch
            aria-label={t("settings.voice.readAloudEnabledAria")}
            checked={v.readAloud.enabled}
            onCheckedChange={(enabled) => {
              // Switching it off also stops what's playing and drops the queue.
              if (!enabled) speechQueue.clear();
              update({ voice: { readAloud: { enabled } } });
            }}
          />
        </SettingRow>
        <SettingRow
          label={t("voice.read_aloud.content.label")}
          help={
            v.readAloud.content === "summary"
              ? t("voice.read_aloud.content.summary_help")
              : t("voice.read_aloud.content.full_help", {
                  max: READ_ALOUD_FULL_MAX_CHARS.toLocaleString("en-US"),
                })
          }
        >
          <Segmented
            value={v.readAloud.content}
            onChange={(content) => update({ voice: { readAloud: { content } } })}
            options={[
              { value: "summary", label: t("voice.read_aloud.content.option.summary") },
              { value: "full", label: t("voice.read_aloud.content.option.full") },
            ]}
          />
        </SettingRow>
        <SettingRow
          label={t("voice.read_aloud.announce.label")}
          help={t("voice.read_aloud.announce.help")}
        >
          <Switch
            aria-label={t("settings.voice.announceSpeakerAria")}
            checked={v.readAloud.announceSpeaker}
            onCheckedChange={(announceSpeaker) =>
              update({ voice: { readAloud: { announceSpeaker } } })
            }
          />
        </SettingRow>
        <SettingRow label={t("voice.read_aloud.engine.label")}>
          <Segmented
            value={v.readAloud.engine}
            // Voice ids differ per engine, so switching resets the voice.
            onChange={(engine) => update({ voice: { readAloud: { engine, voice: null } } })}
            options={[
              { value: "browser", label: t("voice.read_aloud.engine.option.browser") },
              { value: "elevenlabs", label: t("voice.read_aloud.engine.option.elevenlabs") },
            ]}
          />
        </SettingRow>
        <SettingRow
          label={t("voice.read_aloud.voice.label")}
          help={
            cloudTts && !has("elevenlabs.apiKey")
              ? t("voice.read_aloud.voice.add_key")
              : voices.error
                ? voices.error.message
                : undefined
          }
        >
          <div className="flex items-center gap-2">
            <Select
              value={v.readAloud.voice ?? "default"}
              onValueChange={(voice) =>
                update({ voice: { readAloud: { voice: voice === "default" ? null : voice } } })
              }
            >
              <SelectTrigger size="sm" className="w-56" aria-label={t("settings.voice.voiceAria")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">
                  {cloudTts
                    ? t("voice.read_aloud.voice.default_cloud")
                    : t("voice.read_aloud.voice.default_system")}
                </SelectItem>
                {voiceOptions.slice(0, 60).map((vo) => (
                  <SelectItem key={vo.id} value={vo.id}>
                    {vo.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              size="sm"
              variant="outline"
              disabled={
                (cloudTts ? !has("elevenlabs.apiKey") : !tts.supported) || testVoice.isPending
              }
              onClick={() => testVoice.mutate()}
            >
              <Volume2 /> {t("voice.read_aloud.voice.test")}
            </Button>
          </div>
        </SettingRow>
        <SettingRow label={t("voice.read_aloud.only_unfocused.label")}>
          <Switch
            aria-label={t("settings.voice.onlyUnfocusedAria")}
            checked={v.readAloud.onlyWhenUnfocused}
            onCheckedChange={(onlyWhenUnfocused) =>
              update({ voice: { readAloud: { onlyWhenUnfocused } } })
            }
          />
        </SettingRow>
        <QuietHoursRow />
        <SettingRow
          label={t("voice.read_aloud.elevenlabs_key.label")}
          help={t("voice.read_aloud.elevenlabs_key.help")}
        >
          <SecretField
            secret="elevenlabs.apiKey"
            label={t("voice.read_aloud.elevenlabs_key.field_label")}
          />
        </SettingRow>
      </SettingsSection>
    </>
  );
}
