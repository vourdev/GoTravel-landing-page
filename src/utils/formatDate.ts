export default function formatDate(date: string) {
  const month = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });

  const [year, , day] = date.split("-");

  return `${month} ${day}, ${year}`;
}
