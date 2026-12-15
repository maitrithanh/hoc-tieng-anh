export function splitExamPrompt(prompt: string) {
  const prefix = 'Đọc: “';
  const divider = '” — ';
  const boundary = prompt.lastIndexOf(divider);

  return prompt.startsWith(prefix) && boundary >= prefix.length
    ? { passage: prompt.slice(prefix.length, boundary), question: prompt.slice(boundary + divider.length) }
    : { question: prompt };
}
