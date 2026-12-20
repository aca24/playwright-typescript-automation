import { BaseApiClient } from '../../base.api';
import { CommentPayload } from '../../models/jsonplaceholder/comment.model';

export class CommentsClient extends BaseApiClient {
  async getComment(commentId: number) {
    return await this.get(`/comments/${commentId}`);
  }

  async getComments() {
    return await this.get("/comments");
  }

  async createComment(payload: CommentPayload) {
    return await this.post("/comments", payload);
  }

  async updateComment(payload: CommentPayload) {
    return await this.put(`/comments/${payload.id}`, payload);
  }

  async deleteComment(commentId: number) {
    return await this.delete(`/comments/${commentId}`);
  }
}
