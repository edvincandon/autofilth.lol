/** "👤 Login username" -> ["👤", "Login username"] */
export const splitEmoji = (title: string) => {
  const idx = title.indexOf(" ");
  return [title.slice(0, idx), title.slice(idx + 1)];
};
