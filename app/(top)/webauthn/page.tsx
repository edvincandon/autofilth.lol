"use client";

import { CredentialsList } from "@/components/CredentialsList";
import { RadioGroup } from "@/components/RadioGroup";
import { PageLayout } from "@/components/PageLayout";
import { useWebAuthn, WebAuthnResult } from "@/hooks/useWebAuthn";
import { BUTTON_CLASS, FIELD_CLASS } from "@/components/styles";
import { HOSTS } from "@/lib/hosts";
import { useState } from "react";

type Mode = "register" | "authenticate";

const Modes: { label: string; value: Mode }[] = [
  { label: "📝 Register", value: "register" },
  { label: "🔓 Authenticate", value: "authenticate" },
];

export default function WebAuthn() {
  const [username, setUsername] = useState("");
  const [result, setResult] = useState<{ message: string; color: string }>();
  const [mode, setMode] = useState<Mode>("register");
  const [rpId, setRpId] = useState<string | undefined>(undefined);

  const webAuthn = useWebAuthn(rpId);
  const loading = webAuthn.loading;

  const execWebAuthn = async (
    operation: () => Promise<WebAuthnResult>,
    onSuccess?: () => void
  ) => {
    const response = await operation();
    setResult({
      message: response.message,
      color: response.success ? "text-emerald-300" : "text-rose-300",
    });
    if (response.success && onSuccess) onSuccess();
  };

  return (
    <PageLayout
      title="WebAuthn Test"
      description="Test WebAuthn registration and authentication"
    >
      {result && (
        <div className={`w-full max-w-xs text-center text-xs ${result.color}`}>
          {result.message}
        </div>
      )}

      <div className="w-full max-w-xs space-y-6">
        <div>
          <label className="block text-sm leading-6 text-white/80">
            RPID
          </label>
          <select
            value={rpId ?? ""}
            onChange={(e) =>
              setRpId(e.target.value === "" ? undefined : e.target.value)
            }
            className={`mt-2 ${FIELD_CLASS}`}
          >
            <option value="">current host</option>
            {HOSTS.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </div>

        <RadioGroup
          label="Mode"
          options={Modes}
          value={mode}
          onChange={setMode}
        />

        {mode === "register" ? (
          <div className="space-y-4">
            <div>
              <label
                htmlFor="username"
                className="block text-sm leading-6 text-white/80"
              >
                Username
              </label>
              <div className="mt-2">
                <input
                  type="text"
                  id="username"
                  name="username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" &&
                    username.trim() &&
                    !loading &&
                    execWebAuthn(
                      () => webAuthn.register(username),
                      () => setUsername("")
                    )
                  }
                  disabled={loading}
                  className={FIELD_CLASS}
                  placeholder="Enter username"
                  autoFocus
                />
              </div>
            </div>

            <button
              onClick={() =>
                execWebAuthn(
                  () => webAuthn.register(username),
                  () => setUsername("")
                )
              }
              disabled={!username.trim() || loading}
              className={BUTTON_CLASS}
            >
              {loading ? "🔄 Registering..." : "📝 Register WebAuthn"}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {webAuthn.credentials.length === 0 ? (
              <div className="text-center space-y-4">
                <div className="text-amber-200 text-sm">
                  ⚠️ No registered credentials found
                </div>
                <div className="text-xs text-white/60">
                  Switch to Register mode to create a credential first.
                </div>
              </div>
            ) : (
              <button
                onClick={() => execWebAuthn(() => webAuthn.authenticate())}
                disabled={loading}
                className={BUTTON_CLASS}
              >
                {loading
                  ? "🔄 Authenticating..."
                  : "🔓 Authenticate with WebAuthn"}
              </button>
            )}
          </div>
        )}

        <CredentialsList
          credentials={webAuthn.credentials}
          title="Stored Credentials"
          onClearCredentials={() => {
            webAuthn.clearAllCredentials();
            setResult({
              message: "🗑️ All credentials cleared from localStorage",
              color: "text-amber-300",
            });
          }}
          onDeleteCredential={(id) => {
            webAuthn.deleteCredential(id);
            setResult({
              message: "🗑️ Credential deleted",
              color: "text-amber-300",
            });
          }}
          onLoginWithCredential={(id) =>
            execWebAuthn(() => webAuthn.authenticate(id))
          }
        />
      </div>
    </PageLayout>
  );
}
