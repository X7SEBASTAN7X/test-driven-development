import { describe, expect, it } from "vitest";
import {
  countPostsByAuthor,
  createPost,
  getPostsByAuthor,
  type Post,
} from "../src/posts.js";

const posts: Post[] = [
  {
    title: "First post",
    body: "First body",
    authorId: 1,
    tags: ["intro"],
  },
  {
    title: "Second post",
    body: "Second body",
    authorId: 2,
    tags: ["news"],
  },
  {
    title: "Third post",
    body: "Third body",
    authorId: 1,
    tags: ["updates"],
  },
];

describe("createPost", () => {
  it("creates a post from the supplied data", () => {
    expect(
      createPost({
        title: "A new post",
        body: "Post content",
        authorId: 3,
        tags: ["announcement"],
      })
    ).toEqual({
      title: "A new post",
      body: "Post content",
      authorId: 3,
      tags: ["announcement"],
    });
  });

  it("copies the tags array", () => {
    const tags = ["news"];
    const post = createPost({
      title: "A new post",
      body: "Post content",
      authorId: 3,
      tags,
    });

    post.tags.push("updates");

    expect(tags).toEqual(["news"]);
  });
});

describe("getPostsByAuthor", () => {
  it("returns only posts by the requested author", () => {
    expect(getPostsByAuthor(posts, 1)).toEqual([posts[0], posts[2]]);
  });

  it("returns an empty array when the author has no posts", () => {
    expect(getPostsByAuthor(posts, 3)).toEqual([]);
  });
});

describe("countPostsByAuthor", () => {
  it("counts posts by the requested author", () => {
    expect(countPostsByAuthor(posts, 1)).toBe(2);
  });

  it("returns zero when the author has no posts", () => {
    expect(countPostsByAuthor(posts, 3)).toBe(0);
  });
});