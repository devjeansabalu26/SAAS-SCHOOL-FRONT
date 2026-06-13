export interface Usuario {
  id: string;
  email: string;
  nombre: string;
  tenantId?: string;
  createdAt?: string;
  updatedAt?: string;
}



export interface LoginResponse{

  access_token:string;
  expires_in:string;
  refresh_token:string;
  refresh_expires_in:string;
  user:{
  id:number;
  email:string;
  nombre:string;
  };

}