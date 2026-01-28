import { RxCross2 } from "react-icons/rx";
import { BiLike, BiDislike } from "react-icons/bi";
import { useContext } from "react";
import { PostList } from "../store/post-list-store";
const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);
  return (
    <div classNameName="card post-card" style={{ width: "18rem" }}>
      <div classNameName="card-body">
        <h5 classNameName="card-title">{post.title}</h5>
        <span
          classNameName="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          onClick={() => deletePost(post.id)}
        >
          <RxCross2 />
        </span>

        <p>
          <BiLike />
          {post.reactions.likes}

          <BiDislike />
          {post.reactions.dislikes}
        </p>
        <p classNameName="card-text">{post.body}</p>
        {post.tags.map((tag) => (
          <span key={tag} classNameName="badge text-bg-primary hashtag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
export default Post;
