import { useEffect, useRef, useState } from "react";
import { Page } from "../../components/layout/Page";
import { Button } from "../../components/ui/Button";
import { ErrorState } from "../../components/ui/ErrorState";
import { LoadingState } from "../../components/ui/LoadingState";
import { useMessages } from "../../i18n";
import {
  educationLevels,
  outputLanguages,
  type EducationLevel,
  type OutputLanguage,
} from "../../domain/education";
import { uiLocales, type UserPreferences } from "../../domain/preferences";
import type { AppError } from "../../domain/core/errors";
import { loadPreferences, savePreferences } from "../../lib/storage";
import styles from "./SettingsPage.module.css";

type Phase =
  "loading" | "ready" | "saving" | "saved" | "load-error" | "save-error";

export function SettingsPage() {
  const m = useMessages();
  const page = m.pages.settings;
  const labels = m.labels;

  const [phase, setPhase] = useState<Phase>("loading");
  const [prefs, setPrefs] = useState<UserPreferences | null>(null);
  const [error, setError] = useState<AppError | null>(null);
  const savedTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    let active = true;
    loadPreferences().then((result) => {
      if (!active) return;
      if (result.ok) {
        setPrefs(result.value);
        setPhase("ready");
      } else {
        setError(result.error);
        setPhase("load-error");
      }
    });
    return () => {
      active = false;
      clearTimeout(savedTimer.current);
    };
  }, []);

  const retry = async () => {
    setPhase("loading");
    setError(null);
    const result = await loadPreferences();
    if (result.ok) {
      setPrefs(result.value);
      setPhase("ready");
    } else {
      setError(result.error);
      setPhase("load-error");
    }
  };

  const save = async () => {
    if (!prefs) return;
    setPhase("saving");
    setError(null);
    const result = await savePreferences(prefs);
    if (result.ok) {
      setPhase("saved");
      clearTimeout(savedTimer.current);
      savedTimer.current = setTimeout(() => {
        setPhase((p) => (p === "saved" ? "ready" : p));
      }, 2500);
    } else {
      setError(result.error);
      setPhase("save-error");
    }
  };

  const update = <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K],
  ) => {
    setPrefs((prev) => (prev ? { ...prev, [key]: value } : prev));
    setPhase((p) => (p === "saved" || p === "save-error" ? "ready" : p));
  };

  if (phase === "loading") {
    return (
      <Page title={page.title} description={page.description}>
        <LoadingState />
      </Page>
    );
  }

  if (phase === "load-error") {
    return (
      <Page title={page.title} description={page.description}>
        <ErrorState
          title={page.loadError}
          details={error?.message}
          detailsLabel={m.states.errorDetails}
          action={<Button onClick={retry}>{page.retry}</Button>}
        />
      </Page>
    );
  }

  const p = prefs!;

  return (
    <Page title={page.title} description={page.description}>
      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <fieldset className={styles.section}>
          <legend className={styles.sectionTitle}>
            {page.sections.defaults}
          </legend>

          <div className={styles.field}>
            <label htmlFor="outputLanguage" className={styles.label}>
              {page.fields.defaultOutputLanguage.label}
            </label>
            <select
              id="outputLanguage"
              className={styles.select}
              value={p.defaultOutputLanguage}
              onChange={(e) =>
                update(
                  "defaultOutputLanguage",
                  e.target.value as OutputLanguage,
                )
              }
            >
              {outputLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {labels.outputLanguages[lang]}
                </option>
              ))}
            </select>
            <p className={styles.hint}>
              {page.fields.defaultOutputLanguage.description}
            </p>
          </div>

          <div className={styles.field}>
            <label htmlFor="educationLevel" className={styles.label}>
              {page.fields.defaultEducationLevel.label}
            </label>
            <select
              id="educationLevel"
              className={styles.select}
              value={p.defaultEducationLevel ?? ""}
              onChange={(e) =>
                update(
                  "defaultEducationLevel",
                  e.target.value === ""
                    ? null
                    : (e.target.value as EducationLevel),
                )
              }
            >
              <option value="">{page.fields.defaultEducationLevel.none}</option>
              {educationLevels.map((level) => (
                <option key={level} value={level}>
                  {labels.educationLevels[level]}
                </option>
              ))}
            </select>
            <p className={styles.hint}>
              {page.fields.defaultEducationLevel.description}
            </p>
          </div>
        </fieldset>

        <fieldset className={styles.section}>
          <legend className={styles.sectionTitle}>
            {page.sections.interface}
          </legend>

          <div className={styles.field}>
            <label htmlFor="uiLocale" className={styles.label}>
              {page.fields.uiLocale.label}
            </label>
            <select
              id="uiLocale"
              className={styles.select}
              value={p.uiLocale}
              disabled={uiLocales.length <= 1}
              onChange={(e) =>
                update("uiLocale", e.target.value as typeof p.uiLocale)
              }
            >
              {uiLocales.map((locale) => (
                <option key={locale} value={locale}>
                  {labels.outputLanguages[locale]}
                </option>
              ))}
            </select>
            <p className={styles.hint}>{page.fields.uiLocale.description}</p>
          </div>
        </fieldset>

        <div className={styles.actions}>
          <Button type="submit" variant="primary" disabled={phase === "saving"}>
            {phase === "saving" ? page.saving : page.save}
          </Button>

          {phase === "saved" && (
            <p className={styles.success} role="status">
              {page.saved}
            </p>
          )}

          {phase === "save-error" && (
            <p className={styles.saveError} role="alert">
              {page.saveError}
            </p>
          )}
        </div>
      </form>
    </Page>
  );
}
