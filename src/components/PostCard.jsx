import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="post-card">
      <img
        src={`https://picsum.photos/300/200?random=${post.id}`}
        alt="post"
      />

      <div className="card-content">
        <p>User ID: {post.userId}</p>
        <p>Title : {post.title.slice(0, 25)}...</p>
        <p>Body : {post.body.slice(0, 60)}...</p>

        <Link to={`/item/${post.id}`} className="read-more">
          Read More ... 
        </Link>
      </div>
    </div>
  );
}
