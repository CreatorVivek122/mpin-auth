import { PostHog } from "posthog-react-native";

class AnalyticsService {
  private static instance: AnalyticsService;
  private client: PostHog | null = null;

  private constructor() {}

  public static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  public async init() {
    try {
      // In production, these would be environment variables
      const apiKey =
        process.env.EXPO_PUBLIC_POSTHOG_API_KEY || "ph_placeholder_key";
      const host =
        process.env.EXPO_PUBLIC_POSTHOG_HOST || "https://app.posthog.com";

      // PostHog v4.x initialization
      this.client = await (PostHog as any).init(apiKey, {
        host: host,
      });
      console.log("Analytics initialized successfully");
    } catch (error) {
      console.error(
        "Analytics initialization failed (service may be blocked):",
        error,
      );
      this.client = null;
    }
  }

  public track(event: string, properties?: Record<string, any>) {
    if (this.client) {
      this.client.capture(event, properties);
    } else {
      console.warn(
        `Analytics: event '${event}' skipped (client not initialized)`,
      );
    }
  }

  public identify(userId: string, properties?: Record<string, any>) {
    if (this.client) {
      this.client.identify(userId, properties);
    } else {
      console.warn(`Analytics: user identity skipped (client not initialized)`);
    }
  }

  public reset() {
    this.client?.reset();
  }
}

export const analyticsService = AnalyticsService.getInstance();
