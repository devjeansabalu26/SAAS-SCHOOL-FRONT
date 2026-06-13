import { MenuItem } from "../models/menu.model";

export const APP_MENU: MenuItem[]=[

{

id:'dashboard',

title:'Dashboard',

icon:'dashboard',

route:'/dashboard'

},

{

id:'academic',

title:'Académico',

icon:'school',

children:[

{

id:'students',

title:'Alumnos',

icon:'groups',

route:'/alumnos'

},

{

id:'teachers',

title:'Docentes',

icon:'person',

route:'/docentes'

},

{

id:'attendance',

title:'Asistencia',

icon:'fact_check',

route:'/asistencia'

}

]

},

{

id:'payments',

title:'Finanzas',

icon:'payments',

children:[

{

id:'income',

title:'Pagos',

icon:'paid',

route:'/pagos'

}

]

},

{

id:'reports',

title:'Reportes',

icon:'analytics',

route:'/reportes'

},

{

id:'settings',

title:'Configuración',

icon:'settings',

route:'/configuracion'

}

];