import { BaseApiClient } from '../../base.api';
import { UserPayload } from '../../models/jsonplaceholder/user.model';

export class UsersClient extends BaseApiClient {
    async getUser(userId: number) {
        return await this.get(`/users/${userId}`);
    }

    async getUsers() {
        return await this.get('/users');
    }

    async createUser(payload: UserPayload) {
        return await this.post('/users', payload);
    }

    async updateUser(payload: UserPayload) {
        return await this.put(`/users/${payload.id}`, payload);
    }

    async deleteUser(userId: number) {
        return await this.delete(`/users/${userId}`);
    }
}