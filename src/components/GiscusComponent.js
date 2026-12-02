import React from 'react';
import Giscus from '@giscus/react';
import { useColorMode } from '@docusaurus/theme-common';

export default function GiscusComponent({ 
  repo, 
  repoId, 
  category, 
  categoryId 
}) {
  const { colorMode } = useColorMode();

  // 如果没有配置 repoId（说明这篇文章没打算用项目仓库的评论），就不渲染
  if (!repoId) {
    return null; 
  }

  return (
    <Giscus
      repo={repo}
      repoId={repoId}
      category={category}
      categoryId={categoryId}
      mapping="pathname"   // 依然按博客文章路径来隔离评论
      strict="0"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme={colorMode}
      lang="zh-CN"
      loading="lazy"
    />
  );
}