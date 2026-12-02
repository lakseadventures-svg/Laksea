import Link from "next/link";
import { Fragment } from "react";
import type { Inline, Rich } from "@/lib/content/articles";

function InlineNode({ node }: { node: Inline }) {
  if (typeof node === "string") return node;
  switch (node.t) {
    case "br":
      return <br />;
    case "b":
      return <strong>{renderAll(node.c)}</strong>;
    case "i":
      return <em>{renderAll(node.c)}</em>;
    case "a": {
      if (/^https?:/.test(node.href)) {
        return (
          <a href={node.href} target="_blank" rel="noopener noreferrer">
            {renderAll(node.c)}
          </a>
        );
      }
      return <Link href={node.href}>{renderAll(node.c)}</Link>;
    }
  }
}

function renderAll(nodes: Inline[]) {
  return nodes.map((n, i) => (
    <Fragment key={i}>
      <InlineNode node={n} />
    </Fragment>
  ));
}

/** Renders article rich text (bold, italic, links, line breaks). Internal links use next/link. */
export function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return value;
  return <>{renderAll(value)}</>;
}

/** Plain-text version of rich text, for JSON-LD and search. */
export function richToPlain(value: Rich): string {
  if (typeof value === "string") return value;
  return value.map((n) => (typeof n === "string" ? n : n.t === "br" ? " " : richToPlain(n.c))).join("");
}
