import conf from '../conf/conf.js';
import { Client, Account, ID } from "appwrite";


export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
        // if (!conf.appwriteUrl || !conf.appwriteProjectId) {
        //     console.error('AuthService: missing Appwrite configuration. Check src/conf/conf.js and your VITE_ environment variables.');
        // }
    
    }

    async createAccount({email, password, name}) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                // call another method
                return this.login({email, password});
            } else {
               return  userAccount;
            }
        } catch (error) {
            console.error('AuthService.createAccount error', error);
            throw error;
        }
    }

    async login({email, password}) {
        try {
            return await this.account.createEmailPasswordSession(email, password);
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error", error);
            // console.log("getcurretnuseer");
            
        }

        return null;
    }

    async logout() {

        try {
            // delete current session; fallback to deleteSessions if not supported
            if (typeof this.account.deleteSession === 'function') {
                await this.account.deleteSession('current');
            } else {
                await this.account.deleteSessions();
            }
        } catch (error) {
            console.log("Appwrite service :: logout :: error", error);
        }
    }
}

const authService = new AuthService();

export default authService

