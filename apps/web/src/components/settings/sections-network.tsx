import type { NetworkAddress, NetworkStatus, RemoteDevice } from "@codeden/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, LogOut, Monitor, Smartphone, Wifi } from "lucide-react";
import { toast } from "sonner";
import { QrCode } from "@/components/common/qr-code";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useClient } from "@/lib/api";
import { copyWithFeedback } from "@/lib/copy";
import { ago } from "@/lib/format";
import { cn } from "@/lib/utils";
import { t, useTranslation } from "@/stores/locale";
import { NETWORK_KEY, NetworkPassword } from "./network-password";
import { SettingRow, SettingsSection } from "./settings-ui";

/** "iPhone · Safari" from a user agent; good enough to tell your devices apart. */
export function deviceName(userAgent: string): string {
  const ua = userAgent.toLowerCase();
  const device = ua.includes("iphone")
    ? "iPhone"
    : ua.includes("ipad")
      ? "iPad"
      : ua.includes("android")
        ? ua.includes("mobile")
          ? "Android phone"
          : "Android tablet"
        : ua.includes("mac os")
          ? "Mac"
          : ua.includes("windows")
            ? "Windows"
            : ua.includes("linux")
              ? "Linux"
              : t("network.device.unknown");
  const browser = ua.includes("edg/")
    ? "Edge"
    : ua.includes("firefox") || ua.includes("fxios")
      ? "Firefox"
      : ua.includes("chrome") || ua.includes("crios")
        ? "Chrome"
        : ua.includes("safari")
          ? "Safari"
          : null;
  return browser ? `${device} · ${browser}` : device;
}

function AddressCard({ address, live }: { address: NetworkAddress; live: boolean }) {
  const { t } = useTranslation();
  const KIND_LABEL: Record<NetworkAddress["kind"], string> = {
    local: t("network.kind.local"),
    lan: t("network.kind.lan"),
    vpn: t("network.kind.vpn"),
  };
  const scannable = address.kind !== "local";
  return (
    <div
      className={cn("flex items-center gap-4 px-4 py-3.5", !live && "opacity-60")}
      data-testid="network-address"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13.5px] font-medium">{address.label}</span>
          {address.kind !== "local" && (
            <span className="rounded border border-border px-1.5 py-px text-3xs text-muted-foreground">
              {KIND_LABEL[address.kind]}
            </span>
          )}
        </div>
        <button
          type="button"
          className="mt-1 flex max-w-full items-center gap-1.5 font-mono text-[12.5px] text-muted-foreground hover:text-foreground pointer-coarse:min-h-10"
          onClick={() => void copyWithFeedback(address.url, t("network.addresses.copied"))}
          title={t("network.addresses.copy_title")}
        >
          <span className="truncate">{address.url}</span>
          <Copy className="size-3 shrink-0" />
        </button>
        {address.kind === "local" && (
          <p className="mt-1 text-2xs text-muted-foreground">{t("network.addresses.local_only")}</p>
        )}
      </div>
      {scannable && (
        <QrCode
          value={address.url}
          label={t("network.addresses.qr_label", { url: address.url })}
          className="size-28 shrink-0 p-1 sm:size-32"
        />
      )}
    </div>
  );
}

function DeviceRow({
  device,
  onSignOut,
  pending,
}: {
  device: RemoteDevice;
  onSignOut: () => void;
  pending: boolean;
}) {
  const { t } = useTranslation();
  const mobile = /iphone|ipad|android/i.test(device.label);
  const Icon = mobile ? Smartphone : Monitor;
  return (
    <div className="flex items-center gap-3 px-4 py-3" data-testid="network-device">
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13.5px] font-medium" title={device.label}>
          {deviceName(device.label)}
          {device.current && (
            <span className="ml-2 text-2xs text-primary">{t("network.devices.this_device")}</span>
          )}
        </div>
        <div className="truncate text-2xs text-muted-foreground">
          {device.address ?? t("network.devices.unknown_address")}
          {device.addressViaProxy && device.address ? t("network.devices.reported_by_proxy") : ""}
          {" · "}
          {t("network.devices.seen")}
          {ago(device.lastSeenAt)}
          {t("network.devices.signed_in")}
          {ago(device.createdAt)}
        </div>
      </div>
      <Button size="sm" variant="outline" onClick={onSignOut} disabled={pending}>
        <LogOut /> {t("network.devices.sign_out")}
      </Button>
    </div>
  );
}

/**
 * Settings › Network access (§15.1): open CodeDen from a phone or tablet on the same network
 * or over your own VPN. Changing it is for this computer only; remote devices see it read-only.
 */
export function NetworkSettings() {
  const { t } = useTranslation();
  const client = useClient();
  const queryClient = useQueryClient();
  const { data: status, error } = useQuery({
    queryKey: NETWORK_KEY,
    queryFn: () => client.network.status(),
    refetchInterval: 15_000,
  });
  const apply = (next: NetworkStatus) => queryClient.setQueryData(NETWORK_KEY, next);
  const toggle = useMutation({
    mutationFn: (enabled: boolean) => client.network.setEnabled(enabled),
    onSuccess: (next) => {
      apply(next);
      toast.success(next.enabled ? t("network.toggle.on_toast") : t("network.toggle.off_toast"));
    },
    onError: (e) => toast.error(t("network.toggle.error"), { description: e.message }),
  });
  const loopback = useMutation({
    mutationFn: (loopbackOnly: boolean) => client.network.setLoopbackOnly(loopbackOnly),
    onSuccess: apply,
    onError: (e) => toast.error(t("network.toggle.error"), { description: e.message }),
  });
  const signOut = useMutation({
    mutationFn: (id: string | null) =>
      id ? client.network.signOutDevice(id) : client.network.signOutAll(),
    onSuccess: apply,
    onError: (e) => toast.error(t("network.devices.sign_out_error"), { description: e.message }),
  });

  if (error) {
    return (
      <SettingsSection title={t("network.section.title")}>
        <p className="p-4 text-[13px] text-muted-foreground">{t("network.unsupported")}</p>
      </SettingsSection>
    );
  }
  if (!status) return null;
  const remote = status.remote;
  const addresses = status.enabled ? status.addresses : status.candidates;

  return (
    <div data-testid="network-settings">
      <SettingsSection
        title={t("network.section.title")}
        description={t("network.section.description")}
      >
        <SettingRow
          label={t("network.allow.label")}
          help={
            remote
              ? t("network.remote_help")
              : status.enabled
                ? t("network.allow.help_on")
                : status.passwordSet
                  ? t("network.allow.help_local")
                  : t("network.allow.help_no_password")
          }
        >
          <Switch
            aria-label={t("network.allow.label")}
            data-testid="network-toggle"
            checked={status.enabled}
            disabled={remote || !status.passwordSet || toggle.isPending || loopback.isPending}
            onCheckedChange={(enabled) => toggle.mutate(enabled)}
          />
        </SettingRow>
        <SettingRow
          label={t("network.loopback.label")}
          help={remote ? t("network.remote_help") : t("network.loopback.help")}
        >
          <Switch
            aria-label={t("network.loopback.label")}
            data-testid="network-loopback-only"
            checked={status.loopbackOnly}
            disabled={remote || loopback.isPending || toggle.isPending}
            onCheckedChange={(on) => loopback.mutate(on)}
          />
        </SettingRow>
        {!remote && (
          <SettingRow
            label={t("network.password.label")}
            stacked
            help={
              status.passwordSetAt
                ? t("network.password.help_set", { when: ago(status.passwordSetAt) })
                : t("network.password.help_unset")
            }
          >
            <NetworkPassword passwordSet={status.passwordSet} />
          </SettingRow>
        )}
      </SettingsSection>

      <SettingsSection
        title={t("network.addresses.title")}
        description={
          status.enabled ? t("network.addresses.help_on") : t("network.addresses.help_off")
        }
      >
        {addresses.map((a) => (
          <AddressCard key={a.url} address={a} live={status.enabled || a.kind === "local"} />
        ))}
        {status.candidates.length === 1 && (
          <p className="flex items-center gap-2 px-4 py-3 text-2xs text-muted-foreground">
            <Wifi className="size-3.5" /> {t("network.addresses.no_network")}
          </p>
        )}
        <p className="px-4 py-3 text-2xs leading-relaxed text-muted-foreground">
          {t("network.addresses.footnote")}
        </p>
      </SettingsSection>

      <SettingsSection
        title={t("network.trusted.title")}
        description={t("network.trusted.description")}
      >
        {status.trustedOrigins.length === 0 ? (
          <p className="px-4 py-3.5 text-[13px] text-muted-foreground">
            {t("network.trusted.empty", {
              command: "codeden network origin add https://<host>",
            })}
          </p>
        ) : (
          status.trustedOrigins.map((origin) => (
            <p
              key={origin}
              className="px-4 py-3 font-mono text-[12.5px] text-muted-foreground"
              data-testid="network-trusted-origin"
            >
              {origin}
            </p>
          ))
        )}
      </SettingsSection>

      <SettingsSection
        title={t("network.devices.title")}
        description={t("network.devices.description")}
      >
        {status.devices.length === 0 ? (
          <p className="px-4 py-3.5 text-[13px] text-muted-foreground">
            {t("network.devices.empty")}
          </p>
        ) : (
          <>
            {status.devices.map((d) => (
              <DeviceRow
                key={d.id}
                device={d}
                pending={signOut.isPending}
                onSignOut={() => signOut.mutate(d.id)}
              />
            ))}
            <div className="flex justify-end px-4 py-3">
              <Button
                size="sm"
                variant="destructive"
                onClick={() => signOut.mutate(null)}
                disabled={signOut.isPending}
              >
                <LogOut /> {t("network.devices.sign_out_all")}
              </Button>
            </div>
          </>
        )}
      </SettingsSection>
    </div>
  );
}
