import { request } from '@playwright/test';

export class ApiClient {

    static async getRequest(url: string) {

        const apiContext = await request.newContext();

        return await apiContext.get(url);
    }
}