export class HelperUtils {
  static delay = async (ms: number) =>
    await new Promise((r) => setTimeout(r, ms));
}
