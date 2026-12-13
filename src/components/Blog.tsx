"use client";

import Reveal from "./FadeIn";
import { blogPosts, SUBSTACK_URL } from "@/data/blog";

export default function Blog() {
  return (
    <section className="section" id="writing">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">Writing</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="h2 h2--compact" style={{ marginTop: "0.3em" }}>
            Recent writing
          </h2>
        </Reveal>

        <div style={{ marginTop: "clamp(36px, 5vh, 64px)" }}>
          {blogPosts.map((post, index) => (
            <Reveal delay={0.06 + index * 0.07} key={post.title}>
              <a
                className="writerow"
                href={post.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="writerow__n">[{String(index + 1).padStart(2, "0")}]</span>
                <span className="writerow__t">{post.title}</span>
                <span className="writerow__kind">{post.tag}</span>
                <span className="writerow__date">{post.date} ↗</span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <a
            className="nav-a"
            href={SUBSTACK_URL}
            rel="noopener noreferrer"
            target="_blank"
            style={{
              display: "inline-block",
              fontFamily: "var(--mono)",
              fontSize: 12,
              letterSpacing: "0.08em",
              marginTop: "clamp(24px, 3vh, 40px)",
              textTransform: "uppercase",
            }}
          >
            All writing on Substack ↗
          </a>
        </Reveal>
      </div>
    </section>
  );
}
