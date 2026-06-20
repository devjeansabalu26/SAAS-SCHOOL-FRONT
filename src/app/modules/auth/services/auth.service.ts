import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';

@Injectable({
  providedIn:'root'
})
export class AuthService{

    private api=inject(ApiService);

    login(data:any){
        return this.api.post('auth/login',data);
    }

    register(data:any){
        return this.api.post('auth/register',data);
    }

    forgotPassword(data:any){
    return this.api.post('auth/forgot-password',data);
    }

    verifyCode(data:any){
    return this.api.post('auth/verify-code',data);
    }

    resetPassword(data:any){
        return this.api.post('auth/reset-password',data);
    }

    refreshToken(data:any){
        return this.api.post('auth/refresh',data);
    }

    logout(){
        return this.api.post('auth/logout',{});
    }

}