import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import BlogPostItemContainer from '@theme/BlogPostItem/Container';
import BlogPostItemHeader from '@theme/BlogPostItem/Header';
import BlogPostItemContent from '@theme/BlogPostItem/Content';
import BlogPostItemFooter from '@theme/BlogPostItem/Footer';
import type {Props} from '@theme/BlogPostItem';
import GiscusComponent from '@site/src/components/GiscusComponent';

// apply a bottom margin in list view
function useContainerClassName() {
  const {isBlogPostPage} = useBlogPost();
  return !isBlogPostPage ? 'margin-bottom--xl' : undefined;
}

export default function BlogPostItem({children, className}: Props): ReactNode {
  const {isBlogPostPage,metadata} = useBlogPost();
  const {frontMatter}=metadata;

  const giscusProps={
    repo:frontMatter.giscusRepo,
    repoId:frontMatter.giscusRepoId,
    category:frontMatter.giscusCatergory,
    categoryId:frontMatter.giscusCatergoryId,
  }

  const containerClassName = useContainerClassName();
  return (
    <BlogPostItemContainer className={clsx(containerClassName, className)}>
      <BlogPostItemHeader />
      <BlogPostItemFooter />
      <BlogPostItemContent>{children}</BlogPostItemContent>
      {/* 3. 将评论区放在正文之后，底部信息之前（或者放在 Footer 之后也可以） */}
      {isBlogPostPage &&(
        <>
          <hr/>
          <GiscusComponent {...giscusProps} />
        </>
      )}
    </BlogPostItemContainer>
  );
}
