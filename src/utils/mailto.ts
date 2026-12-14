export function mailto(recipient: string, subject: string, body?: string) {
  const singleLineSubject = subject.replace(/[\r\n]+/g, " ").trim();
  const url = `mailto:${recipient}?subject=${encodeURIComponent(singleLineSubject)}`;
  return body === undefined ? url : `${url}&body=${encodeURIComponent(body)}`;
}
