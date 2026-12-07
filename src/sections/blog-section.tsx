import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import type { PostItem } from "@/types/portfolio";

export interface BlogSectionProps {
  posts: PostItem[];
}

/**
 * Displays published blog posts from Sanity CMS.
 */
export function BlogSection({ posts }: BlogSectionProps) {
  return (
    <Section id="blog" spacing="md" bordered>
      <Container className="space-y-8">
        <div className="space-y-1.5">
          <Eyebrow>Writing</Eyebrow>
          <Heading as="h2">Blog</Heading>
        </div>

        {posts.length === 0 ? (
          <Text variant="muted">
            No posts published yet. Add posts anytime from Sanity Studio.
          </Text>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post._id} interactive>
                <CardHeader>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <CardTitle>{post.title}</CardTitle>
                    {post.publishedAt && (
                      <time
                        dateTime={post.publishedAt}
                        className="font-mono text-xs text-foreground-subtle"
                      >
                        {new Date(post.publishedAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </time>
                    )}
                  </div>
                  {post.excerpt && (
                    <CardDescription>{post.excerpt}</CardDescription>
                  )}
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
