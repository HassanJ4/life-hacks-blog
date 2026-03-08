import db from "@/app/utils/db";

export default async function Comments({ id }) {

  const result = await db.query(
    `SELECT comments.* 
     FROM comments 
     JOIN posts ON comments.post_id = posts.id 
     WHERE comments.post_id = $1`,
    [id]
  );

  const comments = result.rows;

  return (
    <div>
      {comments.map((comment) => (
        <div key={comment.id}>
          <p>{comment.content}</p>
          <p>{comment.created_at.toString()}</p>
        </div>
      ))}
    </div>
  );
}