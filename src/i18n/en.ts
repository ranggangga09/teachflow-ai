/**
 * English UI strings: the source catalog. Its shape defines `Messages`, so
 * every other locale must provide exactly these keys (checked at compile time).
 * Placeholders use `{name}` and are filled with `format()`.
 */
export const en = {
  app: {
    name: "TeachFlow AI",
  },
  nav: {
    label: "Main navigation",
    groups: {
      workspace: "Workspace",
      setup: "Setup",
    },
    items: {
      dashboard: "Dashboard",
      tools: "Discover Tools",
      resources: "My Resources",
      aiProviders: "AI Providers",
      device: "This Device",
      settings: "Settings",
    },
  },
  pages: {
    dashboard: {
      title: "Dashboard",
      description: "Prepare teaching materials with guided tools.",
      gettingStarted: "Getting started",
      steps: {
        connect: {
          title: "Connect an AI provider",
          body: "Choose a cloud service or a model running on this computer. You decide where your content is sent.",
        },
        pickTool: {
          title: "Pick a tool",
          body: "Start from a task, such as a quiz or a lesson plan, and fill in the details step by step.",
        },
        review: {
          title: "Review and save",
          body: "Edit the result, then save it to your resources or export it.",
        },
      },
      notAvailable: "Not available yet",
    },
    tools: {
      title: "Discover Tools",
      description:
        "Guided tools for quizzes, lesson plans, rubrics and worksheets.",
      emptyTitle: "No tools yet",
      emptyBody:
        "Tools arrive once an AI provider can be connected. Each one walks you through a single teaching task.",
    },
    resources: {
      title: "My Resources",
      description: "Materials you created and saved.",
      emptyTitle: "Nothing saved yet",
      emptyBody: "Results you save from a tool appear here.",
    },
    aiProviders: {
      title: "AI Providers",
      description: "Services and local models TeachFlow AI can use.",
      emptyTitle: "No provider connected",
      emptyBody:
        "Connecting providers isn't available yet. Keys will be stored in your system's secure storage, never in plain files.",
    },
    device: {
      title: "This Device",
      description: "What this computer can run locally.",
      emptyTitle: "Device check not available yet",
      emptyBody:
        "This page will show whether local models are practical on this computer.",
    },
    settings: {
      title: "Settings",
      description: "Preferences for TeachFlow AI.",
      emptyTitle: "No settings yet",
      emptyBody: "Language and other preferences will appear here.",
    },
  },
  states: {
    loading: "Loading…",
    errorTitle: "Something went wrong",
    errorBody: "This page stopped working. Reload to try again.",
    errorDetails: "Error details",
    reload: "Reload",
  },
};

export type Messages = typeof en;
