import { BaseApiClient } from '../../base.api';
import { PostPayload } from '../../models/jsonplaceholder/post.model';

export class PostsClient extends BaseApiClient {
  async getPost(postId: number) {
    return await this.get(`/posts/${postId}`);
  }

  async getPosts() {
    return await this.get('/posts');
  }
  
  async createPost(payload: PostPayload) {
    return await this.post('/posts', payload);
  }

  async updatePost(payload: any) {
    return await this.put(`/posts/${payload.id}`, payload);
  }

  async deletePost(postId: number) {
    return await this.delete(`/posts/${postId}`);
  }
}