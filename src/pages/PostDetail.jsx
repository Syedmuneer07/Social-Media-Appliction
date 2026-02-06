import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostDetail() {
  const { id } = useParams();
  const { posts } = useSelector(state => state);

  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p className="status">Select a post</p>;

  return (
    <div className="detail">
      <h2>Details Page For Post With ID ${post.id}</h2>

      <img
        src={`https://picsum.photos/300/200?random=${post.id}`}
        alt="post"
      />

      <p><b>User Id :</b> {post.userId}</p>
      <p><b>Title :</b> {post.title}</p>
      <p><b>Body :</b> {post.body}</p>
    </div>
  );
}
