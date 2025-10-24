import { generateDailyPost } from "../lib/generator";

function main() {
  const post = generateDailyPost(new Date());
  const lines = [
    `Title: ${post.title}`,
    `Hook: ${post.hook}`,
    "",
    "Description:",
    post.description,
    "",
    `CTA: ${post.cta}`,
    `Hashtags: ${post.hashtags.join(" ")}`,
    `Board Idea: ${post.boardIdea}`,
    "",
    "Talking Points:"
  ];
  for (const point of post.talkingPoints) {
    lines.push(`- ${point}`);
  }
  // eslint-disable-next-line no-console
  console.log(lines.join("\n"));
}

main();
