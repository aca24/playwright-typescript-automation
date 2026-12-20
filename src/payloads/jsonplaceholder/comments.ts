import { Utils } from "../../utils/Utils";
import { CommentPayload } from "../../models/jsonplaceholder/comment.model";

export class CommentPayloads {
  static getRandomResource(postId: number): CommentPayload {
    return {
      name: `Name - ${Utils.generateRandomString(5)}`,
      body: `Body - ${Utils.generateRandomString(10)}`,
      email: `${Utils.generateRandomEmail()}`,
      postId,
    };
  }
}
