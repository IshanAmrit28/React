import { useContext, useRef } from "react";
import { PostList } from "../store/post-list-store";

const CreatePost = () => {
  const { addPost } = useContext(PostList);
  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const tagsElement = useRef();
  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const tags = tagsElement.current.value.split(" ");
    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    tagsElement.current.value = "";
    addPost(userId, postTitle, postBody, tags);
  };
  Element;
  return (
    <form classNameName="create-post" onSubmit={handleSubmit}>
      <div classNameName="mb-3">
        <label htmlFor="userId" classNameName="form-label">
          userId
        </label>
        <input
          type="text"
          ref={userIdElement}
          classNameName="form-control"
          id="userId"
        />
      </div>

      <div classNameName="mb-3">
        <label htmlFor="title" classNameName="form-label">
          title
        </label>
        <input
          type="text"
          ref={postTitleElement}
          classNameName="form-control"
          id="title"
        />
      </div>

      <div classNameName="mb-3">
        <label htmlFor="body" classNameName="form-label">
          Body
        </label>
        <textarea
          ref={postBodyElement}
          rows="4"
          type="text"
          classNameName="form-control"
          id="body"
        />
      </div>

      <div classNameName="mb-3">
        <label htmlFor="tags" classNameName="form-label">
          tags
        </label>
        <input
          type="text"
          ref={tagsElement}
          classNameName="form-control"
          id="tags"
        />
      </div>

      <button type="submit" classNameName="btn btn-primary">
        post
      </button>
    </form>
  );
};
export default CreatePost;
