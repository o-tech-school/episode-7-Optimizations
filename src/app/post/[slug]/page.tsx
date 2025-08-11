import { Metadata } from 'next';
import React from 'react'

export async function generateMetadata({params} : {params: {slug: string}}): Promise<Metadata>{
    const {slug} = params;
    return {
        title: `${slug} || O tech`,
        description: slug,
    }
}

const PostDetailPage = () => {
  return (
    <div>PostDetailPage</div>
  )
}

export default PostDetailPage