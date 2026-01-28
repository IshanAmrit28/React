import { Form, redirect } from "react-router-dom";

const CreatePost = () => {
  //const { addPost } = useContext(PostList);

  return (
    <Form method="POST" classNameName="create-post">
      <div classNameName="mb-3">
        <label htmlFor="userId" classNameName="form-label">
          Enter your User Id here
        </label>
        <input
          type="text"
          name="userId"
          classNameName="form-control"
          id="userId"
          placeholder="Your User Id"
        />
      </div>

      <div classNameName="mb-3">
        <label htmlFor="title" classNameName="form-label">
          Post Title
        </label>
        <input
          type="text"
          name="title"
          classNameName="form-control"
          id="title"
          placeholder="How are you feeling today..."
        />
      </div>

      <div classNameName="mb-3">
        <label htmlFor="body" classNameName="form-label">
          Post Content
        </label>
        <textarea
          type="text"
          name="body"
          rows="4"
          classNameName="form-control"
          id="body"
          placeholder="Tell us more about it"
        />
      </div>

      <div classNameName="mb-3">
        <label htmlFor="reactions" classNameName="form-label">
          Number of reactions
        </label>
        <input
          type="text"
          name="reactions"
          classNameName="form-control"
          id="reactions"
          placeholder="How many people reacted to this post"
        />
      </div>

      <div classNameName="mb-3">
        <label htmlFor="tags" classNameName="form-label">
          Enter your hashtags here
        </label>
        <input
          type="text"
          classNameName="form-control"
          id="tags"
          name="tags"
          placeholder="Please enter tags using space"
        />
      </div>

      <button type="submit" classNameName="btn btn-primary">
        Post
      </button>
    </Form>
  );
};

export async function createPostAction(data) {
  const formData = await data.request.formData();
  const postData = Object.fromEntries(formData);
  postData.tags = postData.tags.split(" ");
  console.log(postData);

  fetch("https://dummyjson.com/posts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
  })
    .then((res) => res.json())
    .then((post) => {
      console.log(post);
    });

  return redirect("/");
}

export default CreatePost;
