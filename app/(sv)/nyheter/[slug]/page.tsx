import { PostPage, postMeta, postParams } from "@/components/news/News";

export const revalidate = 300;

type Params = Promise<{ slug: string }>;

export const generateStaticParams = () => postParams("sv");

export async function generateMetadata({ params }: { params: Params }) {
  return postMeta("sv", (await params).slug);
}

export default async function PostRoute({ params }: { params: Params }) {
  return <PostPage lang="sv" slug={(await params).slug} />;
}
