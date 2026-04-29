import { useMemo, useState } from 'react';
import CreatePost from '../components/CreatePost.jsx';
import PostCard from '../components/PostCard.jsx';
import { posts as initialPosts } from '../data/dummyData.js';

function Home({ searchQuery }) {
  const [posts, setPosts] = useState(initialPosts);

  const addPost = (content) => {
    setPosts((current) => [
      {
        id: current.length + 1,
        author: 'You',
        handle: '@you',
        time: 'just now',
        content,
        image: '',
        likes: 0,
        replies: 0,
        reposts: 0,
      },
      ...current,
    ]);
  };

  const filteredPosts = useMemo(() => {
    const query = searchQuery?.trim().toLowerCase();
    if (!query) return posts;

    return posts.filter((post) => {
      return (
        post.author.toLowerCase().includes(query) ||
        post.handle.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
      );
    });
  }, [posts, searchQuery]);

  return (
    <div>
      <CreatePost onPost={addPost} />
      <section className="feed-list">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </section>
    </div>
  );
}

export default Home;
