"use client";

import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent
} from "react";

import AppIcon from "@/components/AppIcon";

type AccountView =
  | "login"
  | "register"
  | "reset"
  | "profile"
  | "security";

type AccountCenterProps = {
  open: boolean;
  onClose: () => void;
};

function PasswordField({
  id,
  label,
  placeholder,
  autoComplete,
  visible,
  onToggle,
  required = true,
  minLength
}: {
  id: string;
  label: string;
  placeholder: string;
  autoComplete?: string;
  visible: boolean;
  onToggle: () => void;
  required?: boolean;
  minLength?: number;
}) {
  return (
    <label className="form-field" htmlFor={id}>
      <span className="field-label">{label}</span>

      <span className="password-input-wrap">
        <AppIcon name="lock" size={16} />

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          minLength={minLength}
        />

        <button
          type="button"
          className="password-toggle"
          aria-label={
            visible ? "Hide password" : "Show password"
          }
          onClick={onToggle}
        >
          <AppIcon
            name={visible ? "eye-off" : "eye"}
            size={17}
          />
        </button>
      </span>
    </label>
  );
}

export default function AccountCenter({
  open,
  onClose
}: AccountCenterProps) {
  const [view, setView] = useState<AccountView>("login");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const [notice, setNotice] = useState("");

  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");

  const [avatarPreview, setAvatarPreview] = useState("");

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!avatarPreview.startsWith("blob:")) return;

    return () => {
      URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  useEffect(() => {
    if (open) {
      setNotice("");
      setView("login");
    }
  }, [open]);

  if (!open) return null;

  function showNotice(message: string) {
    setNotice(message);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (view === "login") {
      showNotice(
        "Account sign-in is not connected. No credentials were sent."
      );
      return;
    }

    if (view === "register") {
      const form = new FormData(event.currentTarget);

      const password = String(
        form.get("register-password") ?? ""
      );

      const confirm = String(
        form.get("register-confirm") ?? ""
      );

      if (password !== confirm) {
        showNotice("The passwords do not match.");
        return;
      }

      showNotice(
        "Registration is not connected. No account was created and no data was sent."
      );
      return;
    }

    if (view === "reset") {
      showNotice(
        "Password recovery is not connected. No reset email was sent."
      );
      return;
    }

    if (view === "profile") {
      showNotice(
        "Profile preview updated in this screen only. Changes were not saved."
      );
      return;
    }

    if (view === "security") {
      const form = new FormData(event.currentTarget);

      const password = String(
        form.get("new-password") ?? ""
      );

      const confirm = String(
        form.get("confirm-new-password") ?? ""
      );

      if (password !== confirm) {
        showNotice("The new passwords do not match.");
        return;
      }

      showNotice(
        "Password management is not connected. No password was changed."
      );
    }
  }

  function handleAvatarChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showNotice("Please choose an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showNotice("Please choose an image smaller than 2 MB.");
      return;
    }

    const preview = URL.createObjectURL(file);

    setAvatarPreview(preview);
    setNotice("Profile image preview selected.");
  }

  function returnToLogin() {
    setView("login");
    setNotice("");
  }

  return (
    <div
      className="account-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="account-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-title"
      >
        <div className="account-visual">
          <div className="account-visual-mark">
            <span className="account-mark-circle">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 33 14 12 24 27 34 12 40 33Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                <path
                  d="M12 38h24"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </span>
          </div>

          <span className="account-overline">
            EMPIRE OF KINGS
          </span>

          <h2>
            Your identity.
            <br />
            <em>Your world.</em>
          </h2>

          <p>
            Your account and profile settings will
            belong to one consistent identity across
            the experience.
          </p>

          <div className="account-visual-footer">
            VERSION 0.0.1
          </div>
        </div>

        <div className="account-main">
          <div className="account-main-top">
            <div>
              <span className="section-eyebrow">
                ACCOUNT CENTER
              </span>

              <h3 id="account-title">
                {view === "login" && "Welcome back"}
                {view === "register" && "Create account"}
                {view === "reset" && "Recover password"}
                {view === "profile" && "Profile settings"}
                {view === "security" && "Security settings"}
              </h3>
            </div>

            <button
              type="button"
              className="icon-button account-close"
              onClick={onClose}
              aria-label="Close account center"
            >
              <AppIcon name="close" />
            </button>
          </div>

          {view === "login" && (
            <>
              <div className="account-tabs">
                <button
                  type="button"
                  className="account-tab active"
                >
                  Sign in
                </button>

                <button
                  type="button"
                  className="account-tab"
                  onClick={() => {
                    setView("register");
                    setNotice("");
                  }}
                >
                  Create account
                </button>
              </div>

              <form
                className="account-form"
                onSubmit={handleSubmit}
              >
                <label className="form-field">
                  <span className="field-label">
                    Email address
                  </span>

                  <span className="input-wrap">
                    <AppIcon name="mail" size={16} />

                    <input
                      type="email"
                      name="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      required
                    />
                  </span>
                </label>

                <PasswordField
                  id="login-password"
                  label="Password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  visible={showPassword}
                  onToggle={() =>
                    setShowPassword((value) => !value)
                  }
                />

                <div className="form-extra-row">
                  <label className="remember-option">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    className="subtle-link"
                    onClick={() => {
                      setView("reset");
                      setNotice("");
                    }}
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="primary-action full-width"
                >
                  SIGN IN
                  <AppIcon name="arrow-right" size={16} />
                </button>
              </form>

              <button
                type="button"
                className="profile-preview-link"
                onClick={() => {
                  setView("profile");
                  setNotice("");
                }}
              >
                <AppIcon name="user" size={16} />
                View profile settings interface
              </button>
            </>
          )}

          {view === "register" && (
            <>
              <div className="account-tabs">
                <button
                  type="button"
                  className="account-tab"
                  onClick={returnToLogin}
                >
                  Sign in
                </button>

                <button
                  type="button"
                  className="account-tab active"
                >
                  Create account
                </button>
              </div>

              <form
                className="account-form"
                onSubmit={handleSubmit}
              >
                <label className="form-field">
                  <span className="field-label">
                    Username
                  </span>

                  <input
                    className="plain-input"
                    name="username"
                    placeholder="Choose a username"
                    minLength={3}
                    maxLength={24}
                    autoComplete="username"
                    required
                  />
                </label>

                <label className="form-field">
                  <span className="field-label">
                    Email address
                  </span>

                  <span className="input-wrap">
                    <AppIcon name="mail" size={16} />

                    <input
                      type="email"
                      name="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      required
                    />
                  </span>
                </label>

                <PasswordField
                  id="register-password"
                  label="Password"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  visible={showPassword}
                  onToggle={() =>
                    setShowPassword((value) => !value)
                  }
                  minLength={8}
                />

                <PasswordField
                  id="register-confirm"
                  label="Confirm password"
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  visible={showConfirm}
                  onToggle={() =>
                    setShowConfirm((value) => !value)
                  }
                  minLength={8}
                />

                <button
                  type="submit"
                  className="primary-action full-width"
                >
                  CREATE ACCOUNT
                  <AppIcon name="arrow-right" size={16} />
                </button>
              </form>

              <p className="form-small-note">
                Use a unique password and keep your
                account credentials private.
              </p>
            </>
          )}

          {view === "reset" && (
            <form
              className="account-form account-reset-form"
              onSubmit={handleSubmit}
            >
              <p className="account-intro">
                Enter the email address associated
                with your account.
              </p>

              <label className="form-field">
                <span className="field-label">
                  Email address
                </span>

                <span className="input-wrap">
                  <AppIcon name="mail" size={16} />

                  <input
                    type="email"
                    name="reset-email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    required
                  />
                </span>
              </label>

              <button
                type="submit"
                className="primary-action full-width"
              >
                REQUEST PASSWORD RESET
                <AppIcon name="arrow-right" size={16} />
              </button>

              <button
                type="button"
                className="subtle-link back-link"
                onClick={returnToLogin}
              >
                Return to sign in
              </button>
            </form>
          )}

          {view === "profile" && (
            <form
              className="account-form profile-form"
              onSubmit={handleSubmit}
            >
              <div className="profile-avatar-editor">
                <div className="profile-avatar-large">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Profile preview"
                    />
                  ) : (
                    <AppIcon name="user" size={35} />
                  )}
                </div>

                <label
                  className="avatar-upload-button"
                  htmlFor="avatar-upload"
                >
                  <AppIcon name="upload" size={15} />
                  CHANGE PHOTO
                </label>

                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="visually-hidden"
                  onChange={handleAvatarChange}
                />
              </div>

              <label className="form-field">
                <span className="field-label">
                  Display name
                </span>

                <input
                  className="plain-input"
                  value={displayName}
                  onChange={(event) =>
                    setDisplayName(event.target.value)
                  }
                  placeholder="Your display name"
                  maxLength={40}
                />
              </label>

              <label className="form-field">
                <span className="field-label">
                  Username
                </span>

                <input
                  className="plain-input"
                  value={username}
                  onChange={(event) =>
                    setUsername(event.target.value)
                  }
                  placeholder="@username"
                  maxLength={24}
                />
              </label>

              <label className="form-field">
                <span className="field-label">
                  Profile description
                </span>

                <textarea
                  className="plain-textarea"
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                  placeholder="Write something about yourself..."
                  maxLength={240}
                  rows={3}
                />
              </label>

              <button
                type="submit"
                className="primary-action full-width"
              >
                PREVIEW PROFILE CHANGES
                <AppIcon name="check" size={16} />
              </button>

              <button
                type="button"
                className="subtle-link back-link"
                onClick={() => {
                  setView("security");
                  setNotice("");
                }}
              >
                <AppIcon name="lock" size={15} />
                Password and security settings
              </button>
            </form>
          )}

          {view === "security" && (
            <form
              className="account-form"
              onSubmit={handleSubmit}
            >
              <p className="account-intro">
                Password controls for your account.
              </p>

              <PasswordField
                id="current-password"
                label="Current password"
                placeholder="Current password"
                autoComplete="current-password"
                visible={showCurrent}
                onToggle={() =>
                  setShowCurrent((value) => !value)
                }
              />

              <PasswordField
                id="new-password"
                label="New password"
                placeholder="New password"
                autoComplete="new-password"
                visible={showNew}
                onToggle={() =>
                  setShowNew((value) => !value)
                }
                minLength={8}
              />

              <PasswordField
                id="confirm-new-password"
                label="Confirm new password"
                placeholder="Repeat new password"
                autoComplete="new-password"
                visible={showConfirm}
                onToggle={() =>
                  setShowConfirm((value) => !value)
                }
                minLength={8}
              />

              <button
                type="submit"
                className="primary-action full-width"
              >
                PREVIEW PASSWORD CHANGE
                <AppIcon name="key" size={16} />
              </button>

              <button
                type="button"
                className="subtle-link back-link"
                onClick={() => {
                  setView("reset");
                  setNotice("");
                }}
              >
                Reset password using email
              </button>

              <button
                type="button"
                className="subtle-link back-link"
                onClick={() => {
                  setView("profile");
                  setNotice("");
                }}
              >
                Return to profile settings
              </button>
            </form>
          )}

          {notice && (
            <div
              className="account-notice"
              role="status"
            >
              <AppIcon name="info" size={17} />
              <span>{notice}</span>
            </div>
          )}

          <div className="account-security-foot">
            <AppIcon name="shield" size={15} />

            <span>
              Account services are not connected.
              No credentials or profile changes are transmitted.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
