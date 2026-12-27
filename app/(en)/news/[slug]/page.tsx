import { PostPage, postMeta, postParams } from "@/components/news/News";

export const revalidate = 300;

type Params = Promise<{ slug: string }>;

export const generateStaticParams = () => postParams("en");

export async function generateMetadata({ params }: { params: Params }) {
  return postMeta("en", (await params).slug);
}

export default async function PostRoute({ params }: { params: Params }) {
  return <PostPage lang="en" slug={(await params).slug} />;
}
