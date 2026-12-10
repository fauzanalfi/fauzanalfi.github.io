import { getProjects, getPublishedPosts, postPath, projectPath } from '../utils/posts';

export async function GET() {
  const [posts, projects] = await Promise.all([getPublishedPosts(), getProjects()]);

  const payload = [
    ...posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      url: postPath(post.id),
      type: 'Post',
      tags: post.data.tags,
    })),
    ...projects.map((project) => ({
      title: project.data.title,
      description: project.data.description,
      url: projectPath(project.id),
      type: 'Project',
      tags: project.data.tags,
    })),
  ];

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
