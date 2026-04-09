export default function Tag({ text, color = "purple" }) {
  const cls =
    color === "green"  ? "tag-green"  :
    color === "red"    ? "tag-red"    :
    color === "yellow" ? "tag-yellow" : "tag";
  return <span className={cls}>{text}</span>;
}
