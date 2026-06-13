export interface MenuItem{

    id:string;

    title:string;

    icon:string;

    route?:string;

    badge?:number;

    roles?:string[];

    children?:MenuItem[];

}