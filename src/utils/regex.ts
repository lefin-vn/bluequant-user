export class RegexUtils {
  static fullPassword =
    /^.*(?=.{8,})((?=.*[!@#$%^&*()\-_=+{};:,<.>]){1})(?=.*\d)((?=.*[a-z]){1})((?=.*[A-Z]){1}).*$/;

  static testUrl = (urlString) => {
    const urlPattern = new RegExp(
      '^(https?:\\/\\/)?' + // validate protocol
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // validate domain name
        '((\\d{1,3}\\.){3}\\d{1,3}))' + // validate OR ip (v4) address
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // validate port and path
        '(\\?[;&a-z\\d%_.~+=-]*)?' + // validate query string
        '(\\#[-a-z\\d_]*)?$',
      'i'
    ); // validate fragment locator
    return !!urlPattern.test(urlString);
  };

  static hiddenString = (inputString: string) => {
    if (!inputString) return '';
    const totalLength = inputString.length;
    if (totalLength < 12) return inputString;
    const visibleStart = 4; // Số ký tự đầu cần giữ lại
    const visibleEnd = 4; // Số ký tự cuối cần giữ lại
    const hiddenString =
      inputString.substring(0, visibleStart) +
      '*'.repeat(totalLength - visibleStart - visibleEnd) +
      inputString.substring(totalLength - visibleEnd);
    return hiddenString;
  };
}
