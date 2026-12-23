import { WebAuthnCredential } from "@/hooks/useWebAuthn";
import { LINK_CLASS } from "@/components/styles";
import { FC } from "react";

type Props = {
  credentials: WebAuthnCredential[];
  title: string;
  onClearCredentials?: () => void;
  onDeleteCredential?: (credentialId: string) => void;
  onLoginWithCredential?: (credentialId: string) => void;
};

export const CredentialsList: FC<Props> = ({
  credentials,
  title,
  onClearCredentials,
  onDeleteCredential,
  onLoginWithCredential,
}) => {
  if (credentials.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-white">
        {title} ({credentials.length})
      </h3>
      <div className="space-y-2">
        {credentials.map((cred) => (
          <div
            key={cred.id}
            className="text-xs"
          >
            <div className="text-white">{cred.username}</div>
            <div className="text-white/60 truncate">
              ID: {cred.id.substring(0, 32)}...
            </div>
            <div className="text-white/60">
              Counter: {cred.counter} |{" "}
              {new Date(cred.timestamp).toLocaleString()}
            </div>

            <div className="flex gap-4">
              {onLoginWithCredential && (
                <button
                  onClick={() => onLoginWithCredential(cred.id)}
                  className={LINK_CLASS}
                >
                  Login
                </button>
              )}
              {onDeleteCredential && (
                <button
                  onClick={() => onDeleteCredential(cred.id)}
                  className={LINK_CLASS}
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {onClearCredentials && (
        <button
          onClick={onClearCredentials}
          className={LINK_CLASS}
        >
          🗑️ Clear All Credentials
        </button>
      )}
    </div>
  );
};
